import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Bandeau de réassurance : paiement sécurisé et moyens de paiement acceptés. */
@Component({
  selector: 'app-pay-badges',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="secure">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
      Paiement sécurisé par Stripe. Vos données bancaires ne passent jamais par notre site.
    </p>
    <ul class="methods" aria-label="Moyens de paiement acceptés">
      <li>Visa</li>
      <li>Mastercard</li>
      <li>CB</li>
      <li>Apple Pay</li>
      <li>Google Pay</li>
    </ul>
  `,
  styles: `
    :host { display: grid; gap: 0.7rem; }
    .secure { display: flex; gap: 0.5rem; align-items: flex-start; font-size: 0.8rem; line-height: 1.45; opacity: 0.85; svg { flex: none; margin-top: 0.1rem; } }
    .methods { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .methods li {
      padding: 0.25rem 0.65rem;
      border-radius: 0.4rem;
      border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.02em;
      opacity: 0.85;
    }
  `,
})
export class PayBadges {}
