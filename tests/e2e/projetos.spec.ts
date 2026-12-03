import { expect, test, type Locator, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };
import type { Content } from '../../src/lib/content';

// O tipo do schema evita a união de literais que o import do JSON produz.
const { projetos, ui } = content as unknown as Content;
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

const section = (page: Page) => page.locator('section#projetos');
const cards = (page: Page) => section(page).getByRole('article');
const card = (page: Page, nome: string) =>
  cards(page).filter({ has: page.getByRole('heading', { level: 3, name: nome }) });

async function open(page: Page, viewport = DESKTOP) {
  await page.setViewportSize(viewport);
  await page.goto('/');
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
  );
}

/** Cor calculada de um token de cor, para comparar com a cor do elemento. */
function tokenColor(page: Page, token: string) {
  return page.evaluate((name) => {
    const probe = document.createElement('div');
    probe.style.color = `var(${name})`;
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  }, token);
}

const color = (locator: Locator) => locator.evaluate((el) => getComputedStyle(el).color);
const githubName = `${ui.projeto.github} ${ui.nova_aba}`;

for (const viewport of [MOBILE, DESKTOP]) {
  test.describe(`projetos: seção e card em ${viewport.width}px`, () => {
    test('é a seção logo depois de Experiência no main, rotulada pelo próprio h2 (PROJ-01)', async ({
      page,
    }) => {
      await open(page, viewport);
      const next = await page.evaluate(
        () => document.querySelector('main > section#experiencia')?.nextElementSibling?.id,
      );
      expect(next).toBe('projetos');
      const h2Id = await section(page).getByRole('heading', { level: 2 }).getAttribute('id');
      expect(h2Id).toBeTruthy();
      await expect(section(page)).toHaveAttribute('aria-labelledby', h2Id!);
    });

    test('mostra rótulo, h2 e descrição do SectionHeader (PROJ-02)', async ({ page }) => {
      await open(page, viewport);
      const h2 = section(page).getByRole('heading', { level: 2 });
      await expect(h2).toBeVisible();
      await expect(h2).toHaveText(projetos.titulo);
      await expect(section(page).getByText(projetos.rotulo, { exact: true })).toBeVisible();
      await expect(section(page).getByText(projetos.descricao, { exact: true })).toBeVisible();
    });

    test('tem um article por projeto, na ordem do JSON, com h3 .t-display-m (PROJ-03)', async ({
      page,
    }) => {
      await open(page, viewport);
      await expect(cards(page)).toHaveCount(projetos.itens.length);
      const h3 = cards(page).getByRole('heading', { level: 3 });
      await expect(h3).toHaveText(projetos.itens.map((p) => p.nome));
      for (const heading of await h3.all()) {
        await expect(heading).toBeVisible();
        await expect(heading).toHaveClass(/\bt-display-m\b/);
      }
    });

    test('mostra a Tag status como primeiro elemento do card, antes do h3 (PROJ-04)', async ({
      page,
    }) => {
      await open(page, viewport);
      const comStatus = projetos.itens.filter((p) => p.status);
      expect(comStatus.length).toBeGreaterThan(0);
      for (const projeto of comStatus) {
        const first = card(page, projeto.nome).locator(':scope > :first-child');
        await expect(first).toBeVisible();
        await expect(first).toHaveClass(/\bstatus\b/);
        await expect(first).toHaveText(projeto.status!);
      }
    });

    test('mostra a descrição em .t-body-m text-secondary depois do h3 (PROJ-06)', async ({
      page,
    }) => {
      await open(page, viewport);
      const secondary = await tokenColor(page, '--color-text-secondary');
      for (const projeto of projetos.itens) {
        const descricao = card(page, projeto.nome).getByText(projeto.descricao, { exact: true });
        await expect(descricao).toBeVisible();
        await expect(descricao).toHaveClass(/\bt-body-m\b/);
        expect(await color(descricao)).toBe(secondary);
        const after = await descricao.evaluate((el) => {
          const h3 = el.closest('article')!.querySelector('h3')!;
          return Boolean(h3.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
        });
        expect(after).toBe(true);
      }
    });

    test('lista a stack na ordem do JSON, com 8px de gap e quebra de linha (PROJ-07)', async ({
      page,
    }) => {
      await open(page, viewport);
      for (const projeto of projetos.itens) {
        const list = card(page, projeto.nome).getByRole('list');
        const items = list.getByRole('listitem');
        await expect(items).toHaveText(projeto.stack);
        for (const item of await items.all()) await expect(item).toBeVisible();
        const style = await list.evaluate((el) => {
          const s = getComputedStyle(el);
          return { rowGap: s.rowGap, columnGap: s.columnGap, wrap: s.flexWrap };
        });
        expect(style).toEqual({ rowGap: '8px', columnGap: '8px', wrap: 'wrap' });
      }
    });

    test('tem o link do GitHub, externo, descrito pelo h3 (PROJ-09, PROJ-12)', async ({ page }) => {
      await open(page, viewport);
      for (const projeto of projetos.itens) {
        const link = card(page, projeto.nome).getByRole('link', { name: githubName, exact: true });
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute('href', projeto.github);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener');
        await expect(link).toHaveAccessibleDescription(projeto.nome);
      }
    });

    test('sem demo, o card não tem o link "Ver demo" (PROJ-11)', async ({ page }) => {
      await open(page, viewport);
      const semDemo = projetos.itens.filter((p) => p.demo === null);
      expect(semDemo.length).toBeGreaterThan(0);
      for (const projeto of semDemo) {
        const links = card(page, projeto.nome).getByRole('link');
        await expect(links).toHaveCount(1);
        await expect(links.getByText(ui.projeto.demo)).toHaveCount(0);
      }
    });

    test('tem 1 h2 e um h3 por projeto, cada um dentro do seu article (PROJ-25)', async ({
      page,
    }) => {
      await open(page, viewport);
      await expect(section(page).getByRole('heading', { level: 2 })).toHaveCount(1);
      await expect(section(page).getByRole('heading', { level: 3 })).toHaveCount(
        projetos.itens.length,
      );
      for (const projeto of projetos.itens) {
        const h3 = card(page, projeto.nome).getByRole('heading', { level: 3 });
        await expect(h3).toHaveCount(1);
        await expect(h3).toHaveText(projeto.nome);
      }
    });
  });
}
