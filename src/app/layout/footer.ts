import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SHOW_REVIEWS } from '../data/perfumes';
import { SHOP } from '../data/shop';
import { PayBadges } from '../shared/pay-badges';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, PayBadges],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly done = signal(false);
  protected readonly showReviews = SHOW_REVIEWS;
  protected readonly shop = SHOP;

  protected submit(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    // Étape suivante : brancher un vrai service d'envoi d'emails.
    this.done.set(true);
  }
}
