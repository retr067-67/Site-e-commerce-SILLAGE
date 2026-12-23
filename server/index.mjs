import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import Stripe from 'stripe';
import { CartError, buildSessionParams } from './checkout.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));

/** Petit limiteur de débit en mémoire : évite qu'un robot ne spamme la création de paiements. */
function rateLimit({ windowMs, max }) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip;
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    if (recent.length > max) return res.status(429).json({ error: 'Trop de tentatives, réessayez dans une minute.' });
    next();
  };
}

export function createApp({ stripe, siteUrl, webhookSecret, ordersFile, staticDir } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
    });
    next();
  });

  // Le webhook a besoin du corps brut pour vérifier la signature Stripe.
  app.post('/api/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    if (!stripe || !webhookSecret) return res.status(503).end();
    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, req.get('stripe-signature'), webhookSecret);
    } catch {
      return res.status(400).send('Signature invalide');
    }
    if (event.type === 'checkout.session.completed') {
      const s = event.data.object;
      const order = {
        at: new Date().toISOString(),
        id: s.id,
        email: s.customer_details?.email,
        name: s.customer_details?.name,
        phone: s.customer_details?.phone,
        total: s.amount_total / 100,
        shipping: s.shipping_cost?.amount_total / 100,
        address: s.collected_information?.shipping_details?.address ?? s.shipping_details?.address,
        cart: s.metadata?.cart,
      };
      // Étape suivante : envoyer ton propre email de confirmation / prévenir ton téléphone ici.
      if (ordersFile) fs.appendFileSync(ordersFile, JSON.stringify(order) + '\n');
      console.log('Commande payée :', order.id, order.total, '€');
    }
    res.json({ received: true });
  });

  app.use(express.json({ limit: '10kb' }));

  app.post('/api/checkout', rateLimit({ windowMs: 60_000, max: 20 }), async (req, res) => {
    if (!stripe) return res.status(503).json({ error: "Le paiement n'est pas encore configuré." });
    try {
      const params = buildSessionParams(req.body?.cart, siteUrl);
      const session = await stripe.checkout.sessions.create(params);
      res.json({ url: session.url });
    } catch (err) {
      if (err instanceof CartError) return res.status(400).json({ error: err.message });
      console.error('Erreur Stripe :', err.message);
      res.status(502).json({ error: 'Impossible de démarrer le paiement pour le moment.' });
    }
  });

  app.get('/api/session', async (req, res) => {
    const id = String(req.query.id ?? '');
    if (!stripe || !/^cs_[A-Za-z0-9_]+$/.test(id)) return res.status(400).json({ error: 'Session invalide.' });
    try {
      const s = await stripe.checkout.sessions.retrieve(id);
      if (s.payment_status !== 'paid') return res.status(402).json({ error: 'Paiement non confirmé.' });
      res.json({ email: s.customer_details?.email ?? null, total: s.amount_total / 100, ref: s.id.slice(-8).toUpperCase() });
    } catch {
      res.status(404).json({ error: 'Commande introuvable.' });
    }
  });

  // En production, le même serveur peut servir le site compilé (npm run build).
  if (staticDir && fs.existsSync(staticDir)) {
    app.use(express.static(staticDir, { index: false, maxAge: '1h' }));
    app.get(/^(?!\/api\/).*/, (_req, res) => res.sendFile(path.join(staticDir, 'index.html')));
  }

  return app;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const key = process.env.STRIPE_SECRET_KEY;
  const stripe = key && !key.includes('xxx') ? new Stripe(key) : null;
  if (!stripe) console.warn("STRIPE_SECRET_KEY manquante : le paiement est désactivé (voir README).");
  const app = createApp({
    stripe,
    siteUrl: process.env.SITE_URL ?? 'http://localhost:4200',
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
    ordersFile: path.join(here, 'orders.jsonl'),
    staticDir: path.join(here, '..', 'dist', 'sillage', 'browser'),
  });
  const port = Number(process.env.PORT ?? 4242);
  app.listen(port, () => console.log(`API de paiement sur http://localhost:${port}`));
}
