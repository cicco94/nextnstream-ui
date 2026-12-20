import { Component, input } from '@angular/core';

/**
 * The NextNStream card: white surface, light border, rounded corners.
 * <nns-card>…</nns-card>, or on a link: <a nnsCard href="…">…</a> (it lights up on hover).
 * tone="muted" uses the page background, for cards inside a card.
 * The page can still add its own layout (display: flex, gap…) to the element.
 */
@Component({
  selector: 'nns-card, [nnsCard]',
  template: '<ng-content />',
  host: { class: 'nns-card', '[class.nns-card-muted]': "tone() === 'muted'" },
  styles: `
    :host {
      display: block;
      padding: 20px 22px;
      border-radius: var(--nns-radius, 14px);
      background: var(--nns-surface, #fff);
      border: 1px solid var(--nns-border, #e5e7eb);
    }
    :host(.nns-card-muted) { padding: 14px 16px; border-radius: 12px; background: var(--nns-bg, #f5f5f7); }
    :host(a) { color: inherit; text-decoration: none; }
    :host(a:hover) { border-color: var(--nns-primary, #6d28d9); }
    @media (max-width: 600px) {
      :host { padding: 16px; }
    }
  `,
})
export class NnsCardComponent {
  readonly tone = input<'surface' | 'muted'>('surface');
}
