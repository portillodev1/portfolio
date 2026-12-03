import { expect, test, type Locator, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };
import type { Content } from '../../src/lib/content';

// O tipo do schema evita a união de literais que o import do JSON produz.
const { experiencia, ui } = content as unknown as Content;
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

const section = (page: Page) => page.locator('section#experiencia');
const articles = (page: Page) => section(page).getByRole('article');
const article = (page: Page, empresa: string) =>
  articles(page).filter({ has: page.getByRole('heading', { level: 3, name: empresa }) });

/** Ordem da spec (EXP-12): com métrica primeiro, cada grupo na ordem do JSON. */
const ordered = <T extends { metrica: string | null }>(items: T[]) => [
  ...items.filter((item) => item.metrica),
  ...items.filter((item) => !item.metrica),
];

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

for (const viewport of [MOBILE, DESKTOP]) {
  test.describe(`experiência: seção e empresas em ${viewport.width}px`, () => {
    test('é a seção logo depois de Sobre no main, rotulada pelo próprio h2 (EXP-01)', async ({
      page,
    }) => {
      await open(page, viewport);
      const next = await page.evaluate(
        () => document.querySelector('main > section#sobre')?.nextElementSibling?.id,
      );
      expect(next).toBe('experiencia');
      const h2Id = await section(page).getByRole('heading', { level: 2 }).getAttribute('id');
      expect(h2Id).toBeTruthy();
      await expect(section(page)).toHaveAttribute('aria-labelledby', h2Id!);
    });

    test('mostra rótulo, h2 e descrição do SectionHeader (EXP-02)', async ({ page }) => {
      await open(page, viewport);
      await expect(section(page).getByRole('heading', { level: 2 })).toBeVisible();
      await expect(section(page).getByRole('heading', { level: 2 })).toHaveText(experiencia.titulo);
      await expect(section(page).getByText(experiencia.rotulo, { exact: true })).toBeVisible();
      await expect(section(page).getByText(experiencia.descricao, { exact: true })).toBeVisible();
    });

    test('tem um article por empresa, na ordem do JSON, com h3 .t-display-m (EXP-03)', async ({
      page,
    }) => {
      await open(page, viewport);
      await expect(articles(page)).toHaveCount(experiencia.empresas.length);
      const h3 = articles(page).getByRole('heading', { level: 3 });
      await expect(h3).toHaveText(experiencia.empresas.map((e) => e.empresa));
      for (const heading of await h3.all()) {
        await expect(heading).toBeVisible();
        await expect(heading).toHaveClass(/\bt-display-m\b/);
      }
    });

    test('mostra cargo, "periodo · modelo" em text-secondary e as datas em <time> (EXP-04..06)', async ({
      page,
    }) => {
      await open(page, viewport);
      const secondary = await tokenColor(page, '--color-text-secondary');
      for (const empresa of experiencia.empresas) {
        const entry = article(page, empresa.empresa);
        await expect(entry.getByText(empresa.cargo, { exact: true })).toBeVisible();
        await expect(entry.getByText(empresa.cargo, { exact: true })).toHaveClass(/\bt-body-m\b/);
        const linha = entry.locator('.t-caption');
        await expect(linha).toBeVisible();
        await expect(linha).toHaveText(`${empresa.periodo} · ${empresa.modelo}`);
        expect(await color(linha)).toBe(secondary);
        const [inicio, fim] = empresa.periodo.split(' – ');
        await expect(linha.locator('time')).toHaveText([inicio!, fim!]);
        for (const time of await linha.locator('time').all()) await expect(time).toBeVisible();
      }
      const motorola = article(page, 'Motorola Solutions').locator('time');
      await expect(motorola.nth(0)).toHaveAttribute('datetime', '2026-01');
      await expect(motorola.nth(1)).toHaveAttribute('datetime', '2026-10');
    });

    test('mostra o contexto em .t-body-s text-secondary e some quando é null (EXP-08, EXP-09)', async ({
      page,
    }) => {
      await open(page, viewport);
      const secondary = await tokenColor(page, '--color-text-secondary');
      for (const empresa of experiencia.empresas) {
        const header = article(page, empresa.empresa).locator('header');
        if (empresa.contexto) {
          const contexto = header.getByText(empresa.contexto, { exact: true });
          await expect(contexto).toBeVisible();
          await expect(contexto).toHaveClass(/\bt-body-s\b/);
          expect(await color(contexto)).toBe(secondary);
        } else {
          await expect(header.locator('.t-body-s')).toHaveCount(0);
        }
      }
      expect(experiencia.empresas.some((e) => e.contexto === null)).toBe(true);
    });

    test('mostra "Também" depois das entregas, em .t-body-s text-secondary (EXP-10)', async ({
      page,
    }) => {
      await open(page, viewport);
      const secondary = await tokenColor(page, '--color-text-secondary');
      for (const empresa of experiencia.empresas.filter((e) => e.tambem)) {
        const entry = article(page, empresa.empresa);
        const tambem = entry.getByText(empresa.tambem!, { exact: true });
        await expect(tambem).toBeVisible();
        await expect(tambem).toHaveClass(/\bt-body-s\b/);
        expect(await color(tambem)).toBe(secondary);
        const after = await tambem.evaluate((el) => {
          const list = el.closest('article')!.querySelector('ul')!;
          return Boolean(list.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
        });
        expect(after).toBe(true);
      }
    });
  });
}

for (const viewport of [MOBILE, DESKTOP]) {
  test.describe(`experiência: entregas em ${viewport.width}px`, () => {
    test('lista as entregas com métrica primeiro e o resto na ordem do JSON (EXP-12)', async ({
      page,
    }) => {
      await open(page, viewport);
      for (const empresa of experiencia.empresas) {
        const items = article(page, empresa.empresa).getByRole('list').getByRole('listitem');
        await expect(items.getByRole('heading', { level: 4 })).toHaveText(
          ordered(empresa.entregas).map((e) => e.titulo),
        );
      }
    });

    test('mostra a métrica em text-accent ou a ordem com 2 dígitos em text-secondary (EXP-13, EXP-14)', async ({
      page,
    }) => {
      await open(page, viewport);
      const accent = await tokenColor(page, '--color-text-accent');
      const secondary = await tokenColor(page, '--color-text-secondary');
      for (const empresa of experiencia.empresas) {
        const items = article(page, empresa.empresa).getByRole('listitem');
        for (const [i, entrega] of ordered(empresa.entregas).entries()) {
          const number = items.nth(i).locator('.number');
          await expect(number).toBeVisible();
          if (entrega.metrica) {
            await expect(number).toHaveText(entrega.metrica);
            await expect(number).toHaveClass(/\bt-metric\b/);
            expect(await color(number)).toBe(accent);
          } else {
            await expect(number).toHaveText(String(i + 1).padStart(2, '0'));
            await expect(number).toHaveClass(/\bt-label\b/);
            expect(await color(number)).toBe(secondary);
          }
        }
      }
    });

    test('cada entrega tem h4 .t-heading e o dl Problema, O que fiz, Resultado (EXP-15..17)', async ({
      page,
    }) => {
      await open(page, viewport);
      const secondary = await tokenColor(page, '--color-text-secondary');
      for (const empresa of experiencia.empresas) {
        const items = article(page, empresa.empresa).getByRole('listitem');
        for (const [i, entrega] of ordered(empresa.entregas).entries()) {
          const item = items.nth(i);
          const h4 = item.getByRole('heading', { level: 4 });
          await expect(h4).toBeVisible();
          await expect(h4).toHaveText(entrega.titulo);
          await expect(h4).toHaveClass(/\bt-heading\b/);
          const pairs = [
            [ui.entrega.problema, entrega.problema],
            [ui.entrega.acao, entrega.acao],
            [ui.entrega.resultado, entrega.resultado],
          ].filter(([, texto]) => texto !== null);
          await expect(item.locator('dt')).toHaveText(pairs.map(([rotulo]) => rotulo!));
          await expect(item.locator('dd')).toHaveText(pairs.map(([, texto]) => texto!));
          for (const dt of await item.locator('dt').all()) {
            await expect(dt).toBeVisible();
            await expect(dt).toHaveClass(/\bt-label\b/);
            expect(await color(dt)).toBe(secondary);
          }
          for (const dd of await item.locator('dd').all()) {
            await expect(dd).toBeVisible();
            await expect(dd).toHaveClass(/\bt-body-m\b/);
          }
        }
      }
      const semProblema = experiencia.empresas
        .flatMap((e) => e.entregas)
        .filter((e) => !e.problema);
      expect(semProblema.length).toBeGreaterThan(0);
    });
  });
}

for (const viewport of [MOBILE, DESKTOP]) {
  test.describe(`experiência: qualidade em ${viewport.width}px`, () => {
    test('tem 1 h2, um h3 por empresa e um h4 por entrega dentro da sua empresa (EXP-25)', async ({
      page,
    }) => {
      await open(page, viewport);
      await expect(section(page).getByRole('heading', { level: 2 })).toHaveCount(1);
      await expect(section(page).getByRole('heading', { level: 3 })).toHaveCount(
        experiencia.empresas.length,
      );
      const total = experiencia.empresas.reduce((sum, e) => sum + e.entregas.length, 0);
      await expect(section(page).getByRole('heading', { level: 4 })).toHaveCount(total);
      for (const empresa of experiencia.empresas) {
        await expect(article(page, empresa.empresa).getByRole('heading', { level: 4 })).toHaveCount(
          empresa.entregas.length,
        );
      }
    });
  });
}

const TABLET = { width: 1023, height: 900 };
const SMALL_DESKTOP = { width: 1024, height: 900 };

type Box = { x: number; y: number; width: number; height: number };
const box = async (locator: Locator): Promise<Box> => (await locator.boundingBox())!;
const bottom = (b: Box) => b.y + b.height;
const right = (b: Box) => b.x + b.width;

function border(locator: Locator) {
  return locator.evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      width: style.borderTopWidth,
      style: style.borderTopStyle,
      color: style.borderTopColor,
    };
  });
}

function padding(locator: Locator) {
  return locator.evaluate((el) => {
    const style = getComputedStyle(el);
    return { top: style.paddingTop, bottom: style.paddingBottom };
  });
}

const firstArticle = (page: Page) => articles(page).first();

test.describe('experiência: layout', () => {
  for (const viewport of [SMALL_DESKTOP, DESKTOP]) {
    test(`em ${viewport.width}px o cabeçalho tem 320px e as entregas ficam a 64px, lado a lado (EXP-18)`, async ({
      page,
    }) => {
      await open(page, viewport);
      for (const entry of await articles(page).all()) {
        const head = await box(entry.locator('header'));
        const list = await box(entry.getByRole('list'));
        expect(head.width).toBe(320);
        expect(list.x - right(head)).toBe(64);
        expect(list.y).toBe(head.y);
      }
    });

    test(`em ${viewport.width}px o número ocupa 176px a 32px do conteúdo (EXP-21)`, async ({
      page,
    }) => {
      await open(page, viewport);
      for (const item of await section(page).getByRole('listitem').all()) {
        const number = await box(item.locator('.number'));
        const content = await box(item.getByRole('heading', { level: 4 }).locator('xpath=..'));
        expect(number.width).toBe(176);
        expect(content.x - right(number)).toBe(32);
        expect(content.y).toBe(number.y);
      }
    });

    test(`em ${viewport.width}px cada dt mede 112px com o dd ao lado a 16px (EXP-22)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const dts = await section(page).locator('dt').all();
      expect(dts.length).toBeGreaterThan(0);
      for (const dt of dts) {
        const term = await box(dt);
        const desc = await box(dt.locator('xpath=following-sibling::dd[1]'));
        expect(term.width).toBe(112);
        expect(desc.x - right(term)).toBe(16);
        expect(desc.y).toBe(term.y);
      }
    });
  }

  for (const viewport of [MOBILE, TABLET]) {
    test(`em ${viewport.width}px cabeçalho e entregas ficam numa coluna, a 24px (EXP-18)`, async ({
      page,
    }) => {
      await open(page, viewport);
      for (const entry of await articles(page).all()) {
        const head = await box(entry.locator('header'));
        const list = await box(entry.getByRole('list'));
        expect(list.x).toBe(head.x);
        expect(list.y - bottom(head)).toBe(24);
      }
    });

    test(`em ${viewport.width}px número e conteúdo ficam empilhados a 16px (EXP-21)`, async ({
      page,
    }) => {
      await open(page, viewport);
      for (const item of await section(page).getByRole('listitem').all()) {
        const number = await box(item.locator('.number'));
        const content = await box(item.getByRole('heading', { level: 4 }).locator('xpath=..'));
        expect(content.x).toBe(number.x);
        expect(content.y - bottom(number)).toBe(16);
      }
    });

    test(`em ${viewport.width}px o dd fica abaixo do dt a 4px (EXP-22)`, async ({ page }) => {
      await open(page, viewport);
      const dts = await section(page).locator('dt').all();
      expect(dts.length).toBeGreaterThan(0);
      for (const dt of dts) {
        const term = await box(dt);
        const desc = await box(dt.locator('xpath=following-sibling::dd[1]'));
        expect(desc.x).toBe(term.x);
        expect(desc.y - bottom(term)).toBe(4);
      }
    });
  }

  for (const [viewport, top, gap] of [
    [DESKTOP, '40px', 64],
    [MOBILE, '32px', 40],
  ] as const) {
    test(`em ${viewport.width}px o article tem borda border-strong, padding-top ${top} e fica a ${gap}px do próximo (EXP-19)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const strong = await tokenColor(page, '--color-border-strong');
      const all = await articles(page).all();
      for (const entry of all) {
        expect(await border(entry)).toEqual({ width: '1px', style: 'solid', color: strong });
        expect((await padding(entry)).top).toBe(top);
      }
      for (let i = 1; i < all.length; i += 1) {
        expect((await box(all[i]!)).y - bottom(await box(all[i - 1]!))).toBe(gap);
      }
    });
  }

  for (const [viewport, pad] of [
    [DESKTOP, '32px'],
    [MOBILE, '24px'],
  ] as const) {
    test(`em ${viewport.width}px a entrega tem borda border-default e padding vertical de ${pad} (EXP-20)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const color = await tokenColor(page, '--color-border-default');
      for (const item of await section(page).getByRole('listitem').all()) {
        expect(await border(item)).toEqual({ width: '1px', style: 'solid', color });
        expect(await padding(item)).toEqual({ top: pad, bottom: pad });
      }
    });
  }

  for (const [viewport, pad, gap] of [
    [DESKTOP, '128px', 64],
    [MOBILE, '80px', 40],
  ] as const) {
    test(`em ${viewport.width}px a seção tem padding de ${pad} e o cabeçalho fica a ${gap}px das empresas (EXP-23)`, async ({
      page,
    }) => {
      await open(page, viewport);
      expect(await padding(section(page))).toEqual({ top: pad, bottom: pad });
      const header = await box(
        section(page).getByRole('heading', { level: 2 }).locator('xpath=..'),
      );
      expect((await box(firstArticle(page))).y - bottom(header)).toBe(gap);
    });
  }

  test('em 390px a página não tem rolagem horizontal (EXP-24)', async ({ page }) => {
    await open(page, MOBILE);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
  });
});

test.describe('experiência: cabeçalho e borda', () => {
  for (const viewport of [MOBILE, DESKTOP]) {
    test(`em ${viewport.width}px os itens do cabeçalho da empresa ficam a 8px (EXP-28)`, async ({
      page,
    }) => {
      await open(page, viewport);
      for (const entry of await articles(page).all()) {
        const gaps = await entry.locator('header').evaluate((el) => {
          const rects = [...el.children].map((child) => child.getBoundingClientRect());
          return rects.slice(1).map((rect, i) => rect.top - rects[i]!.bottom);
        });
        expect(gaps.length).toBeGreaterThanOrEqual(2);
        expect(gaps).toEqual(gaps.map(() => 8));
      }
    });
  }

  for (const viewport of [MOBILE, DESKTOP]) {
    test(`em ${viewport.width}px a seção não tem borda superior (EXP-29)`, async ({ page }) => {
      await open(page, viewport);
      expect(await border(section(page))).toMatchObject({ width: '0px' });
    });
  }
});
