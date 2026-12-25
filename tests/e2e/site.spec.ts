import AxeBuilder from '@axe-core/playwright';
import { expect, test as base } from '@playwright/test';
import { existsSync } from 'node:fs';

const repositories = [
  {
    name: 'sample-repository',
    description: 'Response used only in tests',
    language: 'PHP',
    stargazers_count: 0,
    html_url: 'https://github.com/patelprince6375/sample-repository',
    pushed_at: '2026-01-02T00:00:00Z',
  },
];

/** Every test uses a stubbed GitHub response and fails on console errors or other origins. */
const test = base.extend<{ guard: undefined }>({
  guard: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error' && !message.text().startsWith('Failed to load resource')) {
          problems.push(message.text());
        }
      });
      page.on('request', (request) => {
        const url = new URL(request.url());
        const allowed = ['localhost', 'api.github.com'].includes(url.hostname);
        if (!allowed && url.protocol.startsWith('http')) problems.push(`Request to ${url.href}`);
      });
      await page.route('https://api.github.com/**', (route) =>
        route.fulfill({ json: repositories }),
      );
      await use(undefined);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

const pages = [
  ['home', ''],
  ['project', 'projects/multi-tenant-saas-crm/'],
  ['product', 'products/mark-jobs/'],
  ['case study', 'case-studies/mysql-query-optimization/'],
  ['not found', 'missing-page/'],
] as const;

for (const scheme of ['dark', 'light'] as const) {
  for (const [name, path] of pages) {
    test(`${name} page in ${scheme} theme is accessible and fits the screen`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
      await expect(page.locator('h1')).toHaveCount(1);
      if (name === 'home') await expect(page.getByText('sample-repository')).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`)).toEqual([]);
    });
  }
}

test('navigation reaches every section', async ({ page, isMobile, viewport }) => {
  await page.goto('');
  const usesDrawer = isMobile || (viewport?.width ?? 0) < 1024;
  for (const [label, id] of [
    ['Skills', 'skills'],
    ['Case studies', 'case-studies'],
    ['Contact', 'contact'],
  ] as const) {
    if (usesDrawer) await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('navigation').getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id} h2`)).toBeInViewport();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
});

test('mobile drawer closes with Escape and returns focus', async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 0) >= 1024, 'The drawer exists only on small screens');
  await page.goto('');
  const open = page.getByRole('button', { name: 'Open menu' });
  await open.click();
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(open).toBeFocused();
});

test('keyboard users can skip to the content', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('theme choice survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  await page.getByRole('button', { name: 'Switch between light and dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('project filter and detail page work', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Redis' }).click();
  const projects = page.locator('#projects');
  await expect(projects.getByRole('article')).toHaveCount(1);
  await projects.getByRole('link', { name: 'Multi-Tenant SaaS CRM' }).click();
  await expect(page).toHaveURL(/projects\/multi-tenant-saas-crm\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Multi-Tenant SaaS CRM');
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.getByRole('link', { name: 'All projects' }).click();
  await expect(page.locator('#projects h2')).toBeInViewport();
});

test('GitHub failure shows fallback projects and a working retry', async ({ page }) => {
  await page.route('https://api.github.com/**', (route) => route.fulfill({ status: 500 }));
  await page.goto('');
  const section = page.locator('#github');
  await expect(section.getByText('GitHub could not be reached.')).toBeVisible();
  await expect(section.getByRole('article')).toHaveCount(3);
  await page.unroute('https://api.github.com/**');
  await page.route('https://api.github.com/**', (route) => route.fulfill({ json: repositories }));
  await section.getByRole('button', { name: 'Try again' }).click();
  await expect(section.getByText('sample-repository')).toBeVisible();
});

test('unknown addresses under known folders return the 404 page once', async ({ page }) => {
  const response = await page.goto('projects/does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
  await page.getByRole('link', { name: 'Go to the home page' }).click();
  await expect(page.locator('h1')).toHaveText('Er. Prince Patel');
});

test('CV button matches whether a CV exists, and downloads it', async ({ page }) => {
  await page.goto('');
  const button = page.locator('main').getByRole('link', { name: 'Download CV' });
  if (!existsSync('dist/documents/prince-patel-cv.pdf')) {
    await expect(button).toHaveCount(0);
    return;
  }
  const download = page.waitForEvent('download');
  await button.first().click();
  expect((await download).suggestedFilename()).toBe('Prince-Patel-CV.pdf');
});

test.describe('with animations on', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('changing page is instant, while links within the page scroll smoothly', async ({
    page,
  }) => {
    /** Scroll position in the first frame that shows the given heading. */
    const positionWhenShown = async (heading: string) => {
      const position = await page.waitForFunction(
        (text) => document.querySelector('h1')?.textContent === text && { y: scrollY },
        heading,
      );
      return ((await position.jsonValue()) as { y: number }).y;
    };

    await page.goto('');
    await expect(page.getByText('sample-repository')).toBeAttached();
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');

    const link = page.locator('#projects').getByRole('link', { name: 'Multi-Tenant SaaS CRM' });
    await link.evaluate((element) => {
      element.scrollIntoView({ behavior: 'instant', block: 'center' });
    });
    const before = await page.evaluate(() => scrollY);
    await link.click();
    expect(await positionWhenShown('Multi-Tenant SaaS CRM')).toBe(0);

    await page.goBack();
    expect(Math.abs((await positionWhenShown('Er. Prince Patel')) - before)).toBeLessThan(5);
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  });
});

test('the navigation fits at the width where it first appears', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto('');
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
