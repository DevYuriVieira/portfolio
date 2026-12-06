import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ModalA11yDirective } from './modal-a11y.directive';

@Component({
  standalone: true,
  imports: [ModalA11yDirective],
  template: `
    <button type="button" id="trigger-btn" (click)="openOuter.set(true)">Open</button>

    @if (openOuter()) {
      <div id="outer-modal" appModalA11y>
        <button type="button" id="outer-first">Outer First</button>
        <button type="button" id="outer-zoom" (click)="openInner.set(true)">Outer Zoom</button>

        @if (openInner()) {
          <div id="inner-modal" appModalA11y>
            <button type="button" id="inner-close" (click)="openInner.set(false)">Close Zoom</button>
            <button type="button" id="inner-extra">Extra</button>
          </div>
        }
      </div>
    }
  `,
})
class TestStackedModalsHost {
  readonly openOuter = signal(false);
  readonly openInner = signal(false);
}

describe('ModalA11yDirective', () => {
  let fixture: ComponentFixture<TestStackedModalsHost>;
  let host: TestStackedModalsHost;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestStackedModalsHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestStackedModalsHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should isolate focus trap to top stacked modal and restore trigger focus on close', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const triggerBtn = compiled.querySelector('#trigger-btn') as HTMLButtonElement;
    triggerBtn.focus();

    host.openOuter.set(true);
    fixture.detectChanges();
    await Promise.resolve();

    const outerZoom = compiled.querySelector('#outer-zoom') as HTMLButtonElement;
    outerZoom.focus();
    expect(document.activeElement).toBe(outerZoom);

    host.openInner.set(true);
    fixture.detectChanges();
    await Promise.resolve();

    const innerClose = compiled.querySelector('#inner-close') as HTMLButtonElement;
    const innerExtra = compiled.querySelector('#inner-extra') as HTMLButtonElement;
    expect(document.activeElement).toBe(innerClose);

    innerExtra.focus();
    const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    document.dispatchEvent(tabEvent);
    expect(document.activeElement).toBe(innerClose);

    const shiftTabEvent = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(shiftTabEvent);
    expect(document.activeElement).toBe(innerExtra);

    host.openInner.set(false);
    fixture.detectChanges();
    await Promise.resolve();
    expect(document.activeElement).toBe(outerZoom);

    host.openOuter.set(false);
    fixture.detectChanges();
    await Promise.resolve();
    expect(document.activeElement).toBe(triggerBtn);
  });
});
