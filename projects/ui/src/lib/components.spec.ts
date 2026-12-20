import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NnsButtonComponent, NnsCardComponent, NnsEyebrowComponent, NnsGridComponent } from '../public-api';

@Component({
  imports: [NnsCardComponent, NnsEyebrowComponent, NnsButtonComponent, NnsGridComponent],
  template: `
    <nns-grid min="200px" gap="10px">
      <nns-card id="card" class="mine"><h2 nnsEyebrow>Email</h2>text</nns-card>
      <a nnsCard tone="muted" id="link" href="/x">link</a>
    </nns-grid>
    <button nnsButton id="primary" class="extra">Go</button>
    <a nnsButton="secondary" id="secondary" href="/docs">Docs</a>
    <button nnsButton="ghost" id="ghost">Copy</button>
  `,
})
class Prova {}

describe('nextnstream-ui components', () => {
  async function render(): Promise<HTMLElement> {
    await TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] }).compileComponents();
    const fixture = TestBed.createComponent(Prova);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('cards: surface by default, muted on request, also on links, keeping the page classes', async () => {
    const el = await render();
    expect(el.querySelector('#card')!.className).toContain('nns-card');
    expect(el.querySelector('#card')!.classList).toContain('mine');
    expect(el.querySelector('#card')!.classList).not.toContain('nns-card-muted');
    expect(el.querySelector('#link')!.classList).toContain('nns-card-muted');
    expect(el.querySelector('#card h2')!.classList).toContain('nns-eyebrow');
  });

  it('buttons: primary when no variant is given, secondary and ghost on request', async () => {
    const el = await render();
    expect(el.querySelector('#primary')!.classList).toContain('nns-button-primary');
    expect(el.querySelector('#primary')!.classList).toContain('extra');
    expect(el.querySelector('#secondary')!.classList).toContain('nns-button-secondary');
    expect(el.querySelector('#ghost')!.classList).toContain('nns-button-ghost');
  });

  it('grid: column width and gap come from the inputs', async () => {
    const grid = (await render()).querySelector<HTMLElement>('nns-grid')!;
    expect(grid.style.getPropertyValue('--nns-grid-min')).toBe('200px');
    expect(grid.style.getPropertyValue('--nns-grid-gap')).toBe('10px');
  });
});
