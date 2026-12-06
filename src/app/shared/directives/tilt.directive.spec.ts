import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { TiltDirective } from './tilt.directive';

@Component({
  standalone: true,
  imports: [TiltDirective],
  template: `<div appTilt [tiltMax]="4" class="tilt-host">Card</div>`,
})
class TiltHostComponent {}

describe('TiltDirective', () => {
  it('should attach has-tilt class on host element', async () => {
    await TestBed.configureTestingModule({
      imports: [TiltHostComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(TiltHostComponent);
    fixture.detectChanges();

    const hostEl = fixture.nativeElement.querySelector('.tilt-host') as HTMLElement;
    expect(hostEl.classList.contains('has-tilt')).toBe(true);
  });
});
