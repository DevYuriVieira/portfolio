import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { CountUpDirective } from './count-up.directive';

@Component({
  standalone: true,
  imports: [CountUpDirective],
  template: `<span [appCountUp]="label()">{{ label() }}</span>`,
})
class CountUpHostComponent {
  readonly label = signal('2.100+');
}

describe('CountUpDirective', () => {
  it('should render exact initial text and update synchronously on language/input change', async () => {
    await TestBed.configureTestingModule({
      imports: [CountUpHostComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(CountUpHostComponent);
    fixture.detectChanges();

    const span = fixture.nativeElement.querySelector('span') as HTMLElement;
    expect(span.textContent?.trim()).toBe('2.100+');

    fixture.componentInstance.label.set('2,100+');
    fixture.detectChanges();
    expect(span.textContent?.trim()).toBe('2,100+');
  });
});
