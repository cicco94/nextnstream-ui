import { Component } from '@angular/core';

/**
 * The small uppercase label above a title or a value: <span nnsEyebrow>Email</span>, <h4 nnsEyebrow>Stack</h4>.
 * The colour can be changed by the page (e.g. a brand colour), the rest stays the same everywhere.
 */
@Component({
  selector: '[nnsEyebrow]',
  template: '<ng-content />',
  host: { class: 'nns-eyebrow' },
  styles: `
    :host {
      margin: 0;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1px;
      text-transform: uppercase;
      color: var(--nns-muted, #6b7280);
    }
  `,
})
export class NnsEyebrowComponent {}
