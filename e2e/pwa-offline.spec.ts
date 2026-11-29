import { test, expect } from '@playwright/test';

test.describe('Non-Functional & Resilience Testing: PWA & Offline Experience', () => {

  test('should provide valid PWA manifest, icons, and theme metadata', async ({ page, request }) => {
    await page.goto('/');

    const manifestLink = page.locator('link[rel="manifest"]');
    await expect(manifestLink).toHaveAttribute('href', /manifest\.webmanifest/i);

    const manifestRes = await request.get('/manifest.webmanifest');
    expect(manifestRes.ok()).toBe(true);
    const manifestJson = await manifestRes.json();
    expect(manifestJson.name).toContain('Yuri Vieira');
    expect(manifestJson.display).toBe('standalone');
    expect(Array.isArray(manifestJson.icons)).toBe(true);
    expect(manifestJson.icons.length).toBeGreaterThanOrEqual(2);

    const themeColor = page.locator('meta[name="theme-color"]');
    await expect(themeColor).toBeAttached();
  });

  test('should remain functional and interactive when network is disconnected (Offline Mode)', async ({ page, context }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const heroTitle = page.locator('#top .hero__name');
    await expect(heroTitle).toBeVisible();

    await context.setOffline(true);

    const aboutLink = page.locator('header a[href="#about"]');
    if (await aboutLink.isVisible()) {
      await aboutLink.click();
      await page.waitForTimeout(600);
      const aboutSection = page.locator('#about');
      await expect(aboutSection).toBeInViewport();
    }

    const collapsedSwitcher = page.locator('.header__lang-switcher--collapsed');
    if (await collapsedSwitcher.isVisible()) {
      await collapsedSwitcher.click();
      const menuBtn = page.locator('.header__lang-menu-item', { hasText: 'English (US)' });
      await menuBtn.click();
      await expect(page.locator('#about')).toBeVisible();
    } else {
      const langBtn = page.locator('.header__lang-btn:not(.header__lang-btn--hidden)[aria-label="English (US)"]');
      if (await langBtn.isVisible()) {
        await langBtn.click();
        await expect(page.locator('#about')).toBeVisible();
      }
    }

    await context.setOffline(false);
  });

  test('should handle seamless online reconnection', async ({ page, context }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    await context.setOffline(true);
    await page.waitForTimeout(200);
    await context.setOffline(false);

    const topSection = page.locator('#top');
    await expect(topSection).toBeAttached();
  });

});
