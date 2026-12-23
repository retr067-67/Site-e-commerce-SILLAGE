import fs from 'node:fs';

/** Même catalogue que le site : le serveur recalcule TOUS les prix lui-même. */
export const catalog = JSON.parse(
  fs.readFileSync(new URL('../src/app/data/catalog.json', import.meta.url), 'utf8'),
);

export class CartError extends Error {}

const MAX_LINES = 20;
const MAX_QTY = 10;

/** Vérifie le panier envoyé par le navigateur et le transforme en lignes fiables. */
export function validateCart(cart) {
  if (!Array.isArray(cart) || cart.length === 0 || cart.length > MAX_LINES) {
    throw new CartError('Panier invalide.');
  }
  return cart.map((line) => {
    const product = catalog.products[line?.slug];
    const size = product?.sizes.find((s) => s.ml === line?.ml);
    const qty = line?.qty;
    if (!product || !size) throw new CartError('Produit inconnu.');
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) throw new CartError('Quantité invalide.');
    return { slug: line.slug, name: product.name, ml: size.ml, qty, cents: Math.round(size.price * 100) };
  });
}

export function shippingFor(subtotalCents) {
  const free = subtotalCents >= catalog.shipping.freeFrom * 100;
  return { free, cents: free ? 0 : Math.round(catalog.shipping.fee * 100) };
}

/** Construit la session Stripe Checkout (mode paiement unique). */
export function buildSessionParams(cart, siteUrl) {
  const lines = validateCart(cart);
  const subtotal = lines.reduce((n, l) => n + l.cents * l.qty, 0);
  const shipping = shippingFor(subtotal);

  return {
    mode: 'payment',
    locale: 'fr',
    line_items: lines.map((l) => ({
      quantity: l.qty,
      price_data: {
        currency: 'eur',
        unit_amount: l.cents,
        product_data: { name: `${l.name}, ${l.ml} ml`, metadata: { slug: l.slug, ml: String(l.ml) } },
      },
    })),
    shipping_address_collection: { allowed_countries: catalog.shipping.countries },
    shipping_options: [
      {
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: shipping.free ? 'Livraison offerte' : 'Livraison standard',
          fixed_amount: { amount: shipping.cents, currency: 'eur' },
          delivery_estimate: {
            minimum: { unit: 'business_day', value: 2 },
            maximum: { unit: 'business_day', value: 5 },
          },
        },
      },
    ],
    phone_number_collection: { enabled: true },
    allow_promotion_codes: true,
    metadata: { cart: lines.map((l) => `${l.slug}:${l.ml}:${l.qty}`).join(',').slice(0, 480) },
    success_url: `${siteUrl}/commande/merci?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/?paiement=annule`,
  };
}
