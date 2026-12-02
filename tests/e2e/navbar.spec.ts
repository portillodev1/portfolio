import { expect, test, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const { ui, pessoa } = content;
const [sobre, experiencia] = ui.nav.map((item) => item.label) as [string, string];
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

const banner = (page: Page) => page.getByRole('banner');
const menuButton = (page: Page) => page.locator('button[aria-controls="menu-mobile"]');
const panel = (page: Page) => page.locator('#menu-mobile');

test.describe('NavBar no desktop (1440px)', () => {
  test.use({ viewport: DESKTOP });

  test('mostra wordmark, os 4 links em nav "Principal", tema e "Baixar CV", sem menu (UI-14)', async ({
    page,
  }) => {
    await page.goto('/');
    const header = banner(page);

    const wordmark = header.getByRole('link', { name: pessoa.wordmark, exact: true });
    await expect(wordmark).toBeVisible();
    await expect(wordmark).toHaveAttribute('href', '/');

    const nav = header.getByRole('navigation', { name: ui.nav_rotulo });
    await expect(nav).toHaveCount(1);
    await expect(nav).toBeVisible();
    for (const { label, href } of ui.nav) {
      const link = nav.getByRole('link', { name: label, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', href);
    }

    await expect(header.getByRole('button', { name: ui.tema_escuro })).toBeVisible();

    const cv = header.getByRole('link', { name: ui.cv_curto, exact: true });
    await expect(cv).toBeVisible();
    await expect(cv).toHaveAttribute('href', pessoa.cv_pdf);
    await expect(cv).toHaveAttribute('download');

    await expect(menuButton(page)).toBeHidden();
  });

  test('continua com o topo em 0 depois de rolar 800px (UI-20)', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const filler = document.createElement('div');
      filler.style.height = '3000px';
      document.querySelector('main')?.append(filler);
    });
    await page.evaluate(() => window.scrollTo(0, 800));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(800);
    expect((await banner(page).boundingBox())?.y).toBe(0);
  });
});

test.describe('NavBar no mobile (390px)', () => {
  test.use({ viewport: MOBILE });

  test('mostra wordmark, tema e menu fechado, sem os 4 links (UI-15)', async ({ page }) => {
    await page.goto('/');
    const header = banner(page);

    await expect(header.getByRole('link', { name: pessoa.wordmark, exact: true })).toBeVisible();
    await expect(header.getByRole('button', { name: ui.tema_escuro })).toBeVisible();

    const menu = menuButton(page);
    await expect(menu).toBeVisible();
    await expect(menu).toHaveAccessibleName(ui.menu_abrir);
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toHaveAttribute('aria-controls', 'menu-mobile');

    for (const { label } of ui.nav) {
      await expect(page.getByRole('link', { name: label, exact: true })).toHaveCount(0);
    }
  });

  test('abrir o menu mostra os 4 links e "Baixar CV (PDF)" (UI-16)', async ({ page }) => {
    await page.goto('/');
    await menuButton(page).click();

    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'true');
    await expect(menuButton(page)).toHaveAccessibleName(ui.menu_fechar);

    const nav = panel(page).getByRole('navigation', { name: ui.nav_rotulo });
    for (const { label, href } of ui.nav) {
      const link = nav.getByRole('link', { name: label, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', href);
    }
    const cv = panel(page).getByRole('link', { name: ui.cv_longo, exact: true });
    await expect(cv).toBeVisible();
    await expect(cv).toHaveAttribute('href', pessoa.cv_pdf);
    await expect(cv).toHaveAttribute('download');
  });

  test('Esc fecha o menu e devolve o foco ao botão de menu (UI-17)', async ({ page }) => {
    await page.goto('/');
    await menuButton(page).click();
    await expect(panel(page).getByRole('link', { name: sobre })).toBeVisible();
    await panel(page).getByRole('link', { name: sobre }).focus();

    await page.keyboard.press('Escape');

    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton(page)).toHaveAccessibleName(ui.menu_abrir);
    await expect(menuButton(page)).toBeFocused();
    await expect(page.getByRole('link', { name: sobre, exact: true })).toHaveCount(0);
  });

  test('ativar um link do painel fecha o menu (UI-18)', async ({ page }) => {
    await page.goto('/');
    await menuButton(page).click();

    await panel(page).getByRole('link', { name: experiencia, exact: true }).click();

    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByRole('link', { name: experiencia, exact: true })).toHaveCount(0);
  });

  test('continua com o topo em 0 depois de rolar 800px (UI-20)', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const filler = document.createElement('div');
      filler.style.height = '3000px';
      document.querySelector('main')?.append(filler);
    });
    await page.evaluate(() => window.scrollTo(0, 800));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(800);
    expect((await banner(page).boundingBox())?.y).toBe(0);
  });

  test('com movimento reduzido, o painel aberto tem transform none (UI-26)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await menuButton(page).click();

    const transform = () => panel(page).evaluate((el) => getComputedStyle(el).transform);
    expect(await transform()).toBe('none');
    await expect(panel(page).getByRole('link', { name: ui.cv_longo })).toBeVisible();
    expect(await transform()).toBe('none');
  });
});

test.describe('NavBar no mobile sem JavaScript', () => {
  test.use({ viewport: MOBILE, javaScriptEnabled: false });

  test('mostra os 4 links (UI-19)', async ({ page }) => {
    await page.goto('/');
    for (const { label, href } of ui.nav) {
      const link = page.getByRole('link', { name: label, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', href);
    }
  });
});
