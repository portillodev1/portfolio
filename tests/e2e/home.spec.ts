import { expect, test } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const LIGHT_BG = 'rgb(247, 249, 248)';
const DARK_BG = 'rgb(13, 23, 22)';

const bodyBackground = (page: import('@playwright/test').Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test.describe('home (esqueleto)', () => {
  test('responde 200 com lang pt-BR e um único h1 vindo do content.json (BOOT-01)', async ({
    page,
  }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(content.hero.h1);
  });

  test('aplica tokens.css: fundo claro no tema claro (BOOT-04)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    expect(await bodyBackground(page)).toBe(LIGHT_BG);
  });

  test('aplica o tema salvo antes do DOMContentLoaded (BOOT-10)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.addInitScript(() => {
      localStorage.setItem('theme', 'dark');
      document.addEventListener('DOMContentLoaded', () => {
        (window as unknown as { themeAtDcl?: string }).themeAtDcl =
          document.documentElement.dataset.theme;
      });
    });
    await page.goto('/');
    const themeAtDcl = await page.evaluate(
      () => (window as unknown as { themeAtDcl?: string }).themeAtDcl,
    );
    expect(themeAtDcl).toBe('dark');
    expect(await bodyBackground(page)).toBe(DARK_BG);
  });

  test('segue o sistema escuro quando não há tema salvo (BOOT-11)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme');
    expect(await bodyBackground(page)).toBe(DARK_BG);
  });

  test('ignora valor inválido de tema salvo (BOOT-12)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.addInitScript(() => localStorage.setItem('theme', 'roxo'));
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme');
    expect(await bodyBackground(page)).toBe(LIGHT_BG);
  });

  test('o primeiro foco é o link de pular para o main (BOOT-13)', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toHaveAccessibleName('Pular para o conteúdo');
    await expect(focused).toHaveAttribute('href', '#conteudo');
    await expect(page.locator('main#conteudo')).toHaveCount(1);
  });

  test('o PDF do "Baixar CV" responde 200 como application/pdf', async ({ request }) => {
    const response = await request.get(content.pessoa.cv_pdf);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });
});
