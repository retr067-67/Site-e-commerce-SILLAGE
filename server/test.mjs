import assert from 'node:assert/strict';
import { createApp } from './index.mjs';

// Faux Stripe : on vérifie ce que NOTRE serveur lui envoie, sans appeler le vrai Stripe.
const calls = [];
const fakeStripe = {
  checkout: { sessions: { create: async (p) => (calls.push(p), { url: 'https://checkout.stripe.test/s' }) } },
};

async function run(stripe, fn) {
  const app = createApp({ stripe, siteUrl: 'https://exemple.fr' });
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try { await fn(base); } finally { server.close(); }
}
const post = (base, cart, extra = {}) =>
  fetch(`${base}/api/checkout`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cart, ...extra }) });

await run(fakeStripe, async (base) => {
  // 1. Panier valide : le prix vient du catalogue, jamais du navigateur
  let r = await post(base, [{ slug: 'mayara-mystical', ml: 50, qty: 1, price: 0.01 }], { total: 1 });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).url, 'https://checkout.stripe.test/s');
  const p = calls.at(-1);
  assert.equal(p.line_items[0].price_data.unit_amount, 3900);
  assert.equal(p.line_items[0].quantity, 1);
  assert.equal(p.shipping_options[0].shipping_rate_data.fixed_amount.amount, 490);
  assert.equal(p.success_url, 'https://exemple.fr/commande/merci?session_id={CHECKOUT_SESSION_ID}');

  // 2. Livraison offerte à partir du seuil (2 x 39 = 78 >= 60 donc offerte)
  r = await post(base, [{ slug: 'mayara-mystical', ml: 50, qty: 2 }]);
  assert.equal(calls.at(-1).shipping_options[0].shipping_rate_data.fixed_amount.amount, 0);

  // 3. Entrées invalides refusées
  for (const bad of [
    [], 'x', [{ slug: 'inconnu', ml: 50, qty: 1 }], [{ slug: 'griotte', ml: 75, qty: 1 }],
    [{ slug: 'griotte', ml: 50, qty: 0 }], [{ slug: 'griotte', ml: 50, qty: 99 }], [{ slug: 'griotte', ml: 50, qty: 1.5 }],
  ]) {
    r = await post(base, bad);
    assert.equal(r.status, 400, JSON.stringify(bad));
  }
});

await run(null, async (base) => {
  const r = await post(base, [{ slug: 'griotte', ml: 50, qty: 1 }]);
  assert.equal(r.status, 503); // Stripe non configuré : message clair, pas de plantage
});

console.log('Tests du serveur de paiement : OK');
