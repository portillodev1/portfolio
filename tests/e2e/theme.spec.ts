import { expect, test, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const { tema_escuro, tema_claro } = content.ui;

const themeButton = (page: Page) => page.getByRole('button', { name: /^Ativar modo/ });
const savedTheme = (page: Page) => page.evaluate(() => localStorage.getItem('theme'));

test.describe('botão de tema', () => {
  test('no tema claro, o clique ativa o escuro e salva a escolha (UI-10)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const button = themeButton(page);
    await expect(button).toHaveAccessibleName(tema_escuro);
    await expect(button).toHaveAttribute('aria-pressed', 'false');

    await button.click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await savedTheme(page)).toBe('dark');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(button).toHaveAccessibleName(tema_claro);
  });

  test('no tema escuro, o clique ativa o claro e salva a escolha (UI-11)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const button = themeButton(page);
    await expect(button).toHaveAccessibleName(tema_claro);
    await expect(button).toHaveAttribute('aria-pressed', 'true');

    await button.click();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await savedTheme(page)).toBe('light');
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await expect(button).toHaveAccessibleName(tema_escuro);
  });

  test('mantém o tema escolhido depois de recarregar (UI-12)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await themeButton(page).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.reload();

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(themeButton(page)).toHaveAttribute('aria-pressed', 'true');
    await expect(themeButton(page)).toHaveAccessibleName(tema_claro);
  });
});

test.describe('botão de tema sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('não fica visível (UI-13)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator(`button[aria-label="${tema_escuro}"]`)).toHaveCount(1);
    await expect(page.locator(`button[aria-label="${tema_escuro}"]`)).toBeHidden();
  });
});
