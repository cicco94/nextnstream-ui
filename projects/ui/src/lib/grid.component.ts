import { Component, input } from '@angular/core';

/**
 * Responsive grid of cards: as many columns as fit, each at least `min` wide (one column on phones).
 * <nns-grid min="280px">…cards…</nns-grid>
 */
@Component({
  selector: 'nns-grid',
  template: '<ng-content />',
  host: { class: 'nns-grid', '[style.--nns-grid-min]': 'min()', '[style.--nns-grid-gap]': 'gap()' },
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--nns-grid-min)), 1fr));
      gap: var(--nns-grid-gap);
    }
  `,
})
export class NnsGridComponent {
  readonly min = input('280px');
  readonly gap = input('16px');
}
