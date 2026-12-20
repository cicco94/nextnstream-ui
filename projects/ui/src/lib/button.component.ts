import { Component, computed, input } from '@angular/core';

export type NnsButtonVariant = 'primary' | 'secondary' | 'ghost';

/**
 * NextNStream buttons, on a <button> or on a link:
 * <button nnsButton>Submit</button> (primary), <a nnsButton="secondary" href="…">Docs</a>,
 * <button nnsButton="ghost">Copy</button> (small, for secondary actions inside a card).
 */
@Component({
  selector: 'button[nnsButton], a[nnsButton]',
  template: '<ng-content />',
  host: {
    class: 'nns-button',
    '[class.nns-button-primary]': "variante() === 'primary'",
    '[class.nns-button-secondary]': "variante() === 'secondary'",
    '[class.nns-button-ghost]': "variante() === 'ghost'",
  },
  styles: `
    :host {
      display: inline-block;
      padding: 9px 16px;
      border-radius: var(--nns-radius-sm, 8px);
      border: 1px solid transparent;
      font: inherit;
      font-weight: 600;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
    }
    :host(.nns-button-primary) { color: #fff; background: var(--nns-primary, #6d28d9); }
    :host(.nns-button-primary:hover) { background: var(--nns-primary-dark, #4c1d95); }
    :host(.nns-button-secondary) { color: var(--nns-primary, #6d28d9); background: transparent; border-color: var(--nns-primary, #6d28d9); }
    :host(.nns-button-ghost) {
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 400;
      color: inherit;
      background: var(--nns-bg, #f5f5f7);
      border-color: var(--nns-border, #e5e7eb);
    }
    :host(:disabled) { opacity: 0.6; cursor: default; }
  `,
})
export class NnsButtonComponent {
  /** Empty (just "nnsButton") means primary */
  readonly nnsButton = input<NnsButtonVariant | ''>('');
  protected readonly variante = computed(() => this.nnsButton() || 'primary');
}
