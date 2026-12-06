import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LocalClockService, formatBrazilLocalTime } from './local-clock.service';

describe('LocalClockService', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      providers: [LocalClockService],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('should format Brazil UTC-3 local time appropriately for each supported language', () => {
    const sampleDate = new Date('2026-12-06T18:30:00Z');
    expect(formatBrazilLocalTime(sampleDate, 'pt-BR')).toContain('BRT (UTC-3)');
    expect(formatBrazilLocalTime(sampleDate, 'en')).toContain('(UTC-3)');
    expect(formatBrazilLocalTime(sampleDate, 'es')).toContain('(UTC-3)');
  });

  it('should update now signal every 30s and pause when document becomes hidden', () => {
    const service = TestBed.inject(LocalClockService);
    const initialTime = service.now().getTime();

    vi.advanceTimersByTime(30_000);
    expect(service.now().getTime()).toBeGreaterThanOrEqual(initialTime + 30_000);

    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));

    const pausedTime = service.now().getTime();
    vi.advanceTimersByTime(60_000);
    expect(service.now().getTime()).toBe(pausedTime);

    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
    expect(service.now().getTime()).toBeGreaterThan(pausedTime);
  });
});
