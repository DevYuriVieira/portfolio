import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ModalA11yDirective } from './modal-a11y.directive';

@Component({
  standalone: true,
  imports: [ModalA11yDirective],
  template: `
    <button id="triggerBtn" type="button">Open</button>
    @if (open()) {
      <div id="dialogBox" role="dialog" aria-modal="true" appModalA11y>
        <button id="firstBtn" type="button">First</button>
        <button id="lastBtn" type="button">Last</button>
      </div>
    }
  `,
})
class HostTestComponent {
  readonly open = signal(false);
}

describe('ModalA11yDirective', () => {
  it('should lock body scroll, focus first control, trap Tab wrap-around, and restore focus on destroy', async () => {
    await TestBed.configureTestingModule({
      imports: [HostTestComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(HostTestComponent);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('#triggerBtn') as HTMLButtonElement;
    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    fixture.componentInstance.open.set(true);
    fixture.detectChanges();
    await Promise.resolve();

    const firstBtn = fixture.nativeElement.querySelector('#firstBtn') as HTMLButtonElement;
    const lastBtn = fixture.nativeElement.querySelector('#lastBtn') as HTMLButtonElement;

    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).toBe(firstBtn);

    lastBtn.focus();
    const forwardTab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    document.dispatchEvent(forwardTab);
    expect(forwardTab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(firstBtn);

    const backwardTab = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(backwardTab);
    expect(backwardTab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(lastBtn);

    fixture.componentInstance.open.set(false);
    fixture.detectChanges();
    await Promise.resolve();

    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(trigger);
  });
});
