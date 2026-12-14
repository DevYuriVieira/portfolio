import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Yuri Vieira Portfolio - Comprehensive E2E Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/?lang=pt-BR');
  });

  test.describe('1. SEO Metadata, Open Graph & Structured Data', () => {
    test('should have correct page title and canonical URL', async ({ page }) => {
      await expect(page).toHaveTitle(/Yuri Vieira | Engenheiro de Software | Full Stack Developer/);

      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveAttribute('href', 'https://devyurivieira.vercel.app/');
    });

    test('should have essential Open Graph and Twitter card meta tags', async ({ page }) => {
      const ogTitle = page.locator('meta[property="og:title"]');
      await expect(ogTitle).toHaveAttribute('content', /Yuri Vieira/);

      const ogUrl = page.locator('meta[property="og:url"]');
      await expect(ogUrl).toHaveAttribute('content', 'https://devyurivieira.vercel.app/');

      const ogImage = page.locator('meta[property="og:image"]');
      await expect(ogImage).toHaveAttribute('content', 'https://devyurivieira.vercel.app/og-image.png');

      const ogImageType = page.locator('meta[property="og:image:type"]');
      await expect(ogImageType).toHaveAttribute('content', 'image/png');

      const twitterCard = page.locator('meta[name="twitter:card"]');
      await expect(twitterCard).toHaveAttribute('content', 'summary_large_image');
    });

    test('should inject valid JSON-LD structured data', async ({ page }) => {
      const jsonLd = page.locator('script[type="application/ld+json"]');
      await expect(jsonLd).toBeAttached();
      const content = await jsonLd.innerText();
      expect(content).toContain('Yuri Vieira');
      expect(content).toContain('https://devyurivieira.vercel.app/');
    });

    test('should serve pre-rendered project Open Graph metadata on direct HTTP requests', async ({ request }) => {
      test.skip(!process.env['PLAYWRIGHT_PROD_DIST'], 'Pre-rendered OG HTML runs against production dist');
      const res = await request.get('/projects/ledgerpulse');
      expect(res.ok()).toBe(true);
      const html = await res.text();
      expect(html).toContain('<title>LedgerPulse');
      expect(html).toContain('https://devyurivieira.vercel.app/projects/ledgerpulse');
      expect(html).toContain('https://devyurivieira.vercel.app/assets/projects/ledgerpulse-console.webp');
    });
  });

  test.describe('2. Accessibility & Global Navigation', () => {
    test('should render accessible skip link pointing to main content', async ({ page }) => {
      const skipLink = page.locator('a.skip-link');
      await expect(skipLink).toBeAttached();
      await expect(skipLink).toHaveAttribute('href', '#main-content');
    });

    test('should render header with brand logo and navigation links', async ({ page }) => {
      const brandLogo = page.locator('header .header__brand');
      await expect(brandLogo).toBeVisible();

      const navLinks = page.locator('header .header__nav-link');
      const count = await navLinks.count();
      expect(count).toBeGreaterThanOrEqual(4);
    });

    test('should attach all key portfolio section containers', async ({ page }) => {
      const sections = ['top', 'about', 'skills', 'experience', 'ai-experience', 'projects', 'contact'];

      for (const sectionId of sections) {
        const section = page.locator(`#${sectionId}`);
        await expect(section).toBeAttached();
      }
    });

    test('should pass automated WCAG 2.1 Level A & AA accessibility audit', async ({ page }) => {
      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });

    test('should maintain WCAG compliance across Portuguese, English, and Spanish languages', async ({ page }) => {
      const languageSelectors = [
        '.header__lang-btn[aria-label="Português (Brasil)"]',
        '.header__lang-btn[aria-label="English (US)"]',
        '.header__lang-btn[aria-label="Español"]',
      ];

      for (const selector of languageSelectors) {
        const btn = page.locator(selector);
        await expect(btn).toBeVisible();
        await btn.click();
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa'])
          .analyze();
        expect(results.violations).toEqual([]);
      }
    });
  });

  test.describe('3. Hero Section Actions', () => {
    test('should render hero eyebrow, name and action buttons', async ({ page }) => {
      const heroName = page.locator('#top .hero__name');
      await expect(heroName).toHaveText(/Yuri Vieira/i);

      const projectsCta = page.locator('#top .hero__actions app-button button');
      await expect(projectsCta).toBeVisible();

      const cvLink = page.locator('#top .hero__actions a.hero__cv-main-btn');
      await expect(cvLink).toBeVisible();
      await expect(cvLink).toHaveAttribute('target', '_blank');
      await expect(cvLink).toHaveAttribute('href', /\.pdf/i);
    });
  });

  test.describe('4. Projects Section & Confidential Case Study', () => {
    test('should handle progressive project expansion and collapse (5 -> 8 -> Total -> 5)', async ({ page }) => {
      const projectsSection = page.locator('app-projects #projects');
      await expect(projectsSection).toBeAttached({ timeout: 10000 });
      await projectsSection.scrollIntoViewIfNeeded();

      const projectCards = page.locator('#projects .projects__card');
      await expect(projectCards).toHaveCount(5);

      const expandButton = page.locator('#projects .projects__actions button');
      await expect(expandButton).toBeVisible();

      await expandButton.click();
      await expect(projectCards).toHaveCount(8);

      await expandButton.click();
      const allCount = await projectCards.count();
      expect(allCount).toBeGreaterThan(8);

      await expandButton.click();
      await expect(projectCards).toHaveCount(5);
    });

    test('should render ZEISS confidential project card with lock badge and NDA disclaimer', async ({ page }) => {
      const projectsSection = page.locator('app-projects #projects');
      await expect(projectsSection).toBeAttached({ timeout: 10000 });
      await projectsSection.scrollIntoViewIfNeeded();

      const confidentialCard = page.locator('.projects__card--confidential');
      await expect(confidentialCard).toBeVisible();

      const lockBadge = confidentialCard.locator('.projects__badge--confidential');
      await expect(lockBadge).toBeVisible();
      await expect(lockBadge).toHaveText(/🔒|Confidencial|Confidential/i);

      const ndaText = confidentialCard.locator('.projects__confidential-text');
      await expect(ndaText).toHaveText(/NDA|Serratec/i);
    });

    test('should filter projects by engineering track and support direct case-study deep links', async ({ page }) => {
      const projectsSection = page.locator('app-projects #projects');
      await expect(projectsSection).toBeAttached({ timeout: 10000 });
      await projectsSection.scrollIntoViewIfNeeded();

      const fullstackFilter = page.locator('#projects .projects__filter-btn').nth(1);
      await fullstackFilter.click();
      await expect(page.locator('#projects .projects__card')).toHaveCount(4);

      const backendFilter = page.locator('#projects .projects__filter-btn').nth(2);
      await backendFilter.click();
      await expect(page.locator('#projects .projects__card')).toHaveCount(7);

      await page.goto('/projects/ledgerpulse?lang=en');
      const lpModal = page.locator('app-case-study-modal .case-modal');
      await expect(lpModal).toBeVisible({ timeout: 10000 });
      await expect(lpModal.locator('.case-modal__title')).toContainText('LedgerPulse');

      await page.goto('/projects/skybook?lang=en');
      const skyModal = page.locator('app-case-study-modal .case-modal');
      await expect(skyModal).toBeVisible({ timeout: 10000 });
      await expect(skyModal.locator('.case-modal__title')).toContainText('Skybook');

      await page.goto('/projects/gatesight?lang=en');
      const gateModal = page.locator('app-case-study-modal .case-modal');
      await expect(gateModal).toBeVisible({ timeout: 10000 });
      await expect(gateModal.locator('.case-modal__title')).toContainText('GateSight');

      await page.goto('/projects/fleetops-api?lang=en');
      const modal = page.locator('app-case-study-modal .case-modal');
      await expect(modal).toBeVisible({ timeout: 10000 });
      await expect(modal.locator('.case-modal__title')).toContainText('FleetOps API');
    });
  });

  test.describe('5. Skills, Experience & About Sections', () => {
    test('should render skills categories and tag cloud items', async ({ page }) => {
      await expect(page.locator('#skills')).toBeAttached();
      await page.evaluate(() => document.getElementById('skills')?.scrollIntoView({ behavior: 'instant' }));

      const skillCards = page.locator('#skills .skills__card');
      await expect(skillCards.first()).toBeVisible({ timeout: 10000 });
      const cardCount = await skillCards.count();
      expect(cardCount).toBeGreaterThanOrEqual(3);

      const skillItems = page.locator('#skills .skills__item');
      const itemCount = await skillItems.count();
      expect(itemCount).toBeGreaterThan(10);
    });

    test('should render experience focus cards and timeline milestones', async ({ page }) => {
      await expect(page.locator('#experience')).toBeAttached();
      await page.evaluate(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'instant' }));

      const focusCards = page.locator('app-experience #experience .experience__focus-card');
      await expect(focusCards.first()).toBeAttached({ timeout: 10000 });
      await focusCards.first().scrollIntoViewIfNeeded();
      await expect(focusCards.first()).toBeVisible({ timeout: 10000 });
      const count = await focusCards.count();
      expect(count).toBeGreaterThanOrEqual(4);
    });

    test('should render engineering principles in about section', async ({ page }) => {
      await expect(page.locator('#about')).toBeAttached();
      await page.evaluate(() => document.getElementById('about')?.scrollIntoView({ behavior: 'instant' }));

      const principles = page.locator('#about .about__principle-card');
      await expect(principles.first()).toBeVisible({ timeout: 10000 });
      const count = await principles.count();
      expect(count).toBeGreaterThanOrEqual(3);
    });
  });

  test.describe('6. AI Experience Section & Interactive Controls', () => {
    test('should render AI manifesto, feature cards and zoom toolbar (on desktop)', async ({ page, isMobile }) => {
      const aiSection = page.locator('app-ai-experience #ai-experience');
      await expect(aiSection).toBeAttached({ timeout: 10000 });

      const badge = page.locator('#ai-experience .ai__badge');
      await badge.scrollIntoViewIfNeeded();
      await expect(badge).toBeVisible({ timeout: 10000 });

      const featureCards = page.locator('#ai-experience .ai__feature-card');
      const count = await featureCards.count();
      expect(count).toBeGreaterThanOrEqual(3);

      if (!isMobile) {
        const zoomToolbar = page.locator('#ai-experience .ai__zoom-toolbar');
        await zoomToolbar.scrollIntoViewIfNeeded();
        await expect(zoomToolbar).toBeVisible();

        const zoomButtons = zoomToolbar.locator('button');
        const btnCount = await zoomButtons.count();
        expect(btnCount).toBeGreaterThanOrEqual(3);
      }
    });
  });

  test.describe('7. Contact Section & Interaction Flow', () => {
    test('should handle copy email action with visual state feedback', async ({ page, context }) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://localhost:4200' });

      const contactSection = page.locator('app-contact #contact');
      await expect(contactSection).toBeAttached({ timeout: 10000 });
      await contactSection.scrollIntoViewIfNeeded();

      const copyBtnHost = page.locator('#contact app-button').nth(1);
      const copyButton = copyBtnHost.locator('button');
      await expect(copyButton).toBeVisible();

      await copyButton.click({ force: true });
      await expect(copyButton).toHaveText(/Copiado|Copied/i);
    });

    test('should render direct send email action button', async ({ page }) => {
      const contactSection = page.locator('app-contact #contact');
      await expect(contactSection).toBeAttached({ timeout: 10000 });
      await contactSection.scrollIntoViewIfNeeded();

      const sendBtn = page.locator('#contact app-button').nth(0).locator('a, button');
      await expect(sendBtn).toBeVisible();
    });
  });

  test.describe('8. Internationalization (i18n)', () => {
    test('should toggle interface language between Portuguese, English, and Spanish', async ({ page }) => {
      const ptBtn = page.locator('.header__lang-btn[aria-label="Português (Brasil)"]');
      const enBtn = page.locator('.header__lang-btn[aria-label="English (US)"]');
      const esBtn = page.locator('.header__lang-btn[aria-label="Español"]');
      const heroPrimaryCta = page.locator('.hero__actions app-button').first();

      await expect(enBtn).toBeVisible();
      await enBtn.click();
      await expect(enBtn).toHaveAttribute('aria-pressed', 'true');
      await expect(heroPrimaryCta).toContainText(/View projects/i);

      await esBtn.click();
      await expect(esBtn).toHaveAttribute('aria-pressed', 'true');
      await expect(heroPrimaryCta).toContainText(/Ver proyectos/i);

      await ptBtn.click();
      await expect(ptBtn).toHaveAttribute('aria-pressed', 'true');
      await expect(heroPrimaryCta).toContainText(/Ver projetos/i);
    });

    test('should update document metadata after switching language', async ({ page }) => {
      await page.locator('.header__lang-btn[aria-label="English (US)"]').click();

      await expect(page).toHaveTitle(/Software Engineer/);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
        'content',
        /Software Engineer/,
      );
    });
  });

});
