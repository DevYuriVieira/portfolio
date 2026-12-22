import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const hydrateDeferredSections = async (page: import('@playwright/test').Page): Promise<void> => {
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('portfolio:hydrate-sections')));
};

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
      const parsed = JSON.parse(content) as { '@graph'?: Array<{ '@type'?: string; name?: string }> };
      expect(Array.isArray(parsed['@graph'])).toBe(true);
      expect(parsed['@graph']!.length).toBeGreaterThanOrEqual(12);
      expect(parsed['@graph']!.some((node) => node['@type'] === 'Person' && node.name?.includes('Yuri Vieira'))).toBe(true);
    });

    test('should serve LLM manifests, SEO files, and all 6 CV PDFs with HTTP 200', async ({ request }) => {
      test.skip(!process.env['PLAYWRIGHT_PROD_DIST'], 'Static asset contract runs against production dist');

      const llmsRes = await request.get('/llms.txt');
      expect(llmsRes.ok()).toBe(true);
      const llmsText = await llmsRes.text();
      expect(llmsText.startsWith('# ')).toBe(true);
      expect(llmsText).toContain('## Optional');
      expect(llmsText).not.toContain('\u2014');

      const llmsFullRes = await request.get('/llms-full.txt');
      expect(llmsFullRes.ok()).toBe(true);
      const llmsFullText = await llmsFullRes.text();
      expect(llmsFullText).toContain('1,952+');
      expect(llmsFullText).not.toContain('\u2014');

      for (const seoPath of ['/robots.txt', '/sitemap.xml']) {
        const res = await request.get(seoPath);
        expect(res.ok(), `Expected ${seoPath} to return 200`).toBe(true);
      }

      const cvPaths = [
        '/assets/cv-yuri-vieira-teixeira-pt.pdf',
        '/assets/cv-yuri-vieira-teixeira-en.pdf',
        '/assets/cv-yuri-vieira-teixeira-backend-pt.pdf',
        '/assets/cv-yuri-vieira-teixeira-backend-en.pdf',
        '/assets/cv-yuri-vieira-teixeira-frontend-pt.pdf',
        '/assets/cv-yuri-vieira-teixeira-frontend-en.pdf',
      ];
      for (const pdfPath of cvPaths) {
        const res = await request.get(pdfPath);
        expect(res.ok(), `Expected ${pdfPath} to return 200`).toBe(true);
        const bytes = await res.body();
        expect(bytes.subarray(0, 4).toString('ascii')).toBe('%PDF');
      }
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
    test('should render hero availability pill, metrics, name, and CV split dropdown', async ({ page }) => {
      const statusPill = page.locator('#top .hero__status-pill');
      await expect(statusPill).toBeVisible();
      await expect(statusPill).toContainText(/Horário Comercial|Business Hours/i);

      const heroName = page.locator('#top .hero__name');
      await expect(heroName).toHaveText(/Yuri Vieira/i);

      const metrics = page.locator('#top .hero__metrics');
      await expect(metrics).toContainText('1.950+');

      const projectsCta = page.locator('#top .hero__actions app-button button');
      await expect(projectsCta).toBeVisible();

      const cvLink = page.locator('#top .hero__actions a.hero__cv-main-btn');
      await expect(cvLink).toBeVisible();
      await expect(cvLink).toHaveAttribute('target', '_blank');
      await expect(cvLink).toHaveAttribute('href', /\.pdf/i);

      const cvTrigger = page.locator('#top .hero__cv-trigger-btn');
      await cvTrigger.click();
      const menuItems = page.locator('#top .hero__cv-menu-item');
      await expect(menuItems).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        await expect(menuItems.nth(i)).toHaveAttribute('href', /\.pdf$/i);
        await expect(menuItems.nth(i)).toHaveAttribute('rel', /noopener/);
      }
      await page.keyboard.press('Escape');
      await expect(page.locator('#top .hero__cv-menu')).toHaveCount(0);
    });
  });

  test.describe('4. Projects Section & Confidential Case Study', () => {
    test('should handle progressive project expansion and collapse (7 -> 9 -> Total -> 7)', async ({ page }) => {
      await hydrateDeferredSections(page);
      const projectsSection = page.locator('app-projects #projects');
      await expect(projectsSection).toBeAttached({ timeout: 10000 });
      await projectsSection.scrollIntoViewIfNeeded();

      const projectCards = page.locator('#projects .projects__card');
      await expect(projectCards).toHaveCount(7);

      const expandButton = page.locator('#projects .projects__actions button');
      await expect(expandButton).toBeVisible();

      await expandButton.click();
      await expect(projectCards).toHaveCount(9);

      await expandButton.click();
      const allCount = await projectCards.count();
      expect(allCount).toBeGreaterThan(9);

      await expandButton.click();
      await expect(projectCards).toHaveCount(7);
    });

    test('should render ZEISS confidential project card with lock badge and NDA disclaimer', async ({ page }) => {
      await hydrateDeferredSections(page);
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
      await hydrateDeferredSections(page);
      const projectsSection = page.locator('app-projects #projects');
      await expect(projectsSection).toBeAttached({ timeout: 10000 });
      await projectsSection.scrollIntoViewIfNeeded();

      const fullstackFilter = page.locator('#projects .projects__filter-btn').nth(1);
      await fullstackFilter.click();
      await expect(page.locator('#projects .projects__card')).toHaveCount(4);

      const backendFilter = page.locator('#projects .projects__filter-btn').nth(2);
      await backendFilter.click();
      await expect(page.locator('#projects .projects__card')).toHaveCount(7);

      await page.goto('/projects/ledgerpulse?lang=en', { waitUntil: 'domcontentloaded' });
      const lpModal = page.locator('app-case-study-modal .case-modal');
      await expect(lpModal).toBeVisible({ timeout: 10000 });
      await expect(lpModal.locator('.case-modal__title')).toContainText('LedgerPulse');

      await page.goto('/projects/skybook?lang=en', { waitUntil: 'domcontentloaded' });
      const skyModal = page.locator('app-case-study-modal .case-modal');
      await expect(skyModal).toBeVisible({ timeout: 10000 });
      await expect(skyModal.locator('.case-modal__title')).toContainText('Skybook');

      await page.goto('/projects/gatesight?lang=en', { waitUntil: 'domcontentloaded' });
      const gateModal = page.locator('app-case-study-modal .case-modal');
      await expect(gateModal).toBeVisible({ timeout: 10000 });
      await expect(gateModal.locator('.case-modal__title')).toContainText('GateSight');

      await page.goto('/projects/fleetops-api?lang=en', { waitUntil: 'domcontentloaded' });
      const modal = page.locator('app-case-study-modal .case-modal');
      await expect(modal).toBeVisible({ timeout: 10000 });
      await expect(modal.locator('.case-modal__title')).toContainText('FleetOps API');
    });

    test('should sync browser Back button (popstate) when opening a case study modal', async ({ page }) => {
      await hydrateDeferredSections(page);
      const projectsSection = page.locator('app-projects #projects');
      await expect(projectsSection).toBeAttached({ timeout: 10000 });
      await projectsSection.scrollIntoViewIfNeeded();

      const firstCaseTrigger = page.locator('#projects .projects__case-summary').first();
      await expect(firstCaseTrigger).toBeVisible();
      await firstCaseTrigger.click();

      const modal = page.locator('app-case-study-modal .case-modal');
      await expect(modal).toBeVisible({ timeout: 10000 });
      expect(page.url()).toContain('/projects/');

      await page.goBack();
      await expect(modal).toHaveCount(0);
      expect(page.url()).not.toContain('/projects/');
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

      const certCards = page.locator('app-experience .experience__cert-card');
      await expect(certCards).toHaveCount(6);
      const certBadges = page.locator('app-experience .experience__cert-badge');
      await expect(certBadges).toHaveCount(6);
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
      await hydrateDeferredSections(page);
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
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(page.url()).origin });

      await hydrateDeferredSections(page);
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
      await hydrateDeferredSections(page);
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

  test.describe('9. Command Palette (Ctrl+K), ADRs & Footer LLM Discovery', () => {
    test('should open ADR modal via Command Palette and expose llms.txt link in footer', async ({ page }) => {
      const cmdBtn = page.locator('header .header__cmd-btn');
      await expect(cmdBtn).toBeVisible({ timeout: 10000 });
      await cmdBtn.click();

      const paletteInput = page.locator('app-command-palette input.cmd-input');
      await expect(paletteInput).toBeVisible({ timeout: 5000 });

      await paletteInput.fill('ADR');
      await page.keyboard.press('Enter');

      const adrModal = page.locator('app-adr-modal [role="dialog"]');
      await expect(adrModal).toBeVisible({ timeout: 10000 });
      await expect(adrModal).toContainText('ADR-001');
      await expect(adrModal).toContainText('ADR-006');

      await page.keyboard.press('Escape');
      await expect(adrModal).toHaveCount(0);

      const llmsFooterLink = page.locator('footer .footer__llms-link');
      await llmsFooterLink.scrollIntoViewIfNeeded();
      await expect(llmsFooterLink).toBeVisible();
      await expect(llmsFooterLink).toHaveAttribute('href', '/llms.txt');
      await expect(llmsFooterLink).toHaveAttribute('rel', /noopener/);
    });
  });

});
