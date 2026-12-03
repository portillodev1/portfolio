import { expect, test, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const { sobre } = content;
const DESKTOP = { width: 1440, height: 900 };

const section = (page: Page) => page.locator('section#sobre');

async function open(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport);
  await page.goto('/');
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
  );
}

test.describe('sobre: conteúdo', () => {
  test('é a seção logo depois do hero no main, rotulada pelo próprio h2 (SOBRE-01)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    await expect(section(page)).toHaveCount(1);
    const order = await page.evaluate(() =>
      [...document.querySelectorAll('main > *')].map((el) => el.id || el.className),
    );
    const hero = order.findIndex((name) => name.split(' ').includes('hero'));
    expect(hero).toBeGreaterThan(-1);
    expect(order[hero + 1]).toBe('sobre');

    const h2Id = await section(page).getByRole('heading', { level: 2 }).getAttribute('id');
    expect(h2Id).toBeTruthy();
    await expect(section(page)).toHaveAttribute('aria-labelledby', h2Id!);
    await expect(page.getByRole('region', { name: sobre.titulo })).toHaveAttribute('id', 'sobre');
  });

  test('mostra rótulo e h2 do SectionHeader, sem descrição (SOBRE-02)', async ({ page }) => {
    await open(page, DESKTOP);
    const h2 = section(page).getByRole('heading', { level: 2 });
    await expect(h2).toHaveText(sobre.titulo);
    const header = h2.locator('xpath=..');
    await expect(header.getByText(sobre.rotulo, { exact: true })).toBeVisible();
    expect(await header.evaluate((el) => el.children.length)).toBe(2);
  });

  test('mostra a bio em .t-body-l com no máximo 560px de largura (SOBRE-03)', async ({ page }) => {
    await open(page, DESKTOP);
    const bio = section(page).getByText(sobre.bio, { exact: true });
    await expect(bio).toBeVisible();
    await expect(bio).toHaveClass(/\bt-body-l\b/);
    expect((await bio.boundingBox())!.width).toBeLessThanOrEqual(560);
  });

  test('mostra a formação como lista, na ordem, com curso e depois quando (SOBRE-04)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const list = section(page)
      .getByRole('list')
      .filter({ has: page.getByText(sobre.formacao[0]!.curso, { exact: true }) });
    await expect(list).toHaveCount(1);
    const items = list.getByRole('listitem');
    await expect(items).toHaveCount(sobre.formacao.length);
    for (const [i, entry] of sobre.formacao.entries()) {
      const lines = (await items.nth(i).innerText()).split('\n').map((line) => line.trim());
      expect(lines.filter(Boolean)).toEqual([entry.curso, entry.quando]);
    }
  });

  test('renderiza um grupo por chave da stack, na ordem, com rótulo em .t-label (SOBRE-05)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const groups = Object.keys(sobre.stack);
    const labels = section(page).locator('[id^="stack-"]');
    await expect(labels).toHaveText(groups);
    for (const label of await labels.all()) {
      await expect(label).toHaveClass(/\bt-label\b/);
    }
  });

  test('cada grupo lista uma Tag stack por item, na ordem, rotulada pelo grupo (SOBRE-06)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    for (const [group, items] of Object.entries(sobre.stack)) {
      const list = section(page).getByRole('list', { name: group, exact: true });
      await expect(list).toHaveCount(1);
      const labelId = await list.getAttribute('aria-labelledby');
      await expect(section(page).locator(`[id="${labelId}"]`)).toHaveText(group);
      const tags = list.getByRole('listitem').locator('.tag');
      await expect(tags).toHaveText(items);
      for (const tag of await tags.all()) {
        await expect(tag).toHaveClass(/\bstack\b/);
      }
    }
  });

  test('o link "Sobre" da nav leva à seção com o h2 abaixo do header (SOBRE-08)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    await page.getByRole('banner').getByRole('link', { name: 'Sobre', exact: true }).click();
    await expect(page).toHaveURL(/#sobre$/);
    const h2 = section(page).getByRole('heading', { level: 2 });
    await expect(h2).toBeInViewport();
    await expect
      .poll(async () => {
        const header = (await page.getByRole('banner').boundingBox())!;
        const title = (await h2.boundingBox())!;
        return title.y >= header.y + header.height;
      })
      .toBe(true);
  });
});

test.describe('sobre: qualidade', () => {
  test('tem exatamente um h2 e nenhum h3 (SOBRE-15)', async ({ page }) => {
    await open(page, DESKTOP);
    await expect(section(page).getByRole('heading', { level: 2 })).toHaveCount(1);
    await expect(section(page).getByRole('heading', { level: 3 })).toHaveCount(0);
  });

  test('não tem elemento focável (SOBRE-16)', async ({ page }) => {
    await open(page, DESKTOP);
    const focusable = section(page).locator(
      'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    await expect(focusable).toHaveCount(0);
  });
});
