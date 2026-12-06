import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

let openModalCount = 0;
let savedBodyOverflow = '';
const activeModalStack: HTMLElement[] = [];

@Directive({
  selector: '[appModalA11y]',
  standalone: true,
})
export class ModalA11yDirective implements AfterViewInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);

  private previousActiveElement: HTMLElement | null = null;
  private didLockScroll = false;

  private readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab') return;

    const host = this.elementRef.nativeElement;
    if (!host.isConnected) return;

    const topHost = activeModalStack[activeModalStack.length - 1];
    if (topHost && topHost !== host) {
      return;
    }

    const cmdBackdrop = document.querySelector<HTMLElement>('.cmd-backdrop');
    if (cmdBackdrop && !host.contains(cmdBackdrop) && host !== cmdBackdrop) {
      return;
    }

    const focusables = this.getFocusableElements(host);
    if (focusables.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (event.shiftKey) {
      if (!active || active === first || !host.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (!active || active === last || !host.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  };

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || typeof document === 'undefined') {
      return;
    }

    this.previousActiveElement = document.activeElement as HTMLElement | null;
    activeModalStack.push(this.elementRef.nativeElement);

    if (openModalCount === 0) {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    openModalCount++;
    this.didLockScroll = true;

    document.addEventListener('keydown', this.onKeydown, true);

    queueMicrotask(() => {
      const host = this.elementRef.nativeElement;
      if (!host.isConnected) return;
      if (host.contains(document.activeElement) && document.activeElement !== document.body) {
        return;
      }
      const focusables = this.getFocusableElements(host);
      focusables[0]?.focus();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId) || typeof document === 'undefined') {
      return;
    }

    document.removeEventListener('keydown', this.onKeydown, true);

    const host = this.elementRef.nativeElement;
    const idx = activeModalStack.lastIndexOf(host);
    if (idx !== -1) {
      activeModalStack.splice(idx, 1);
    }

    if (this.didLockScroll) {
      openModalCount = Math.max(0, openModalCount - 1);
      if (openModalCount === 0) {
        document.body.style.overflow = savedBodyOverflow;
      }
      this.didLockScroll = false;
    }

    const prev = this.previousActiveElement;
    if (prev && prev.isConnected && typeof prev.focus === 'function') {
      queueMicrotask(() => prev.focus());
    }
  }

  private getFocusableElements(container: HTMLElement): HTMLElement[] {
    return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true'
    );
  }
}
