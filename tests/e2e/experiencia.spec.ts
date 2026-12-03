import { expect, test, type Locator, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };
import type { Content } from '../../src/lib/content';

// O tipo do schema evita a união de literais que o import do JSON produz.
const { experiencia, ui } = content as unknown as Content;
const DESKTOP = { width: 1440, height: 900 };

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

test.describe('experiência: seção e empresas', () => {
  test('é a seção logo depois de Sobre no main, rotulada pelo próprio h2 (EXP-01)', async ({
    page,
  }) => {
    await open(page);
    const next = await page.evaluate(
      () => document.querySelector('main > section#sobre')?.nextElementSibling?.id,
    );
    expect(next).toBe('experiencia');
    const h2Id = await section(page).getByRole('heading', { level: 2 }).getAttribute('id');
    expect(h2Id).toBeTruthy();
    await expect(section(page)).toHaveAttribute('aria-labelledby', h2Id!);
  });

  test('mostra rótulo, h2 e descrição do SectionHeader (EXP-02)', async ({ page }) => {
    await open(page);
    await expect(section(page).getByRole('heading', { level: 2 })).toHaveText(experiencia.titulo);
    await expect(section(page).getByText(experiencia.rotulo, { exact: true })).toBeVisible();
    await expect(section(page).getByText(experiencia.descricao, { exact: true })).toBeVisible();
  });

  test('tem um article por empresa, na ordem do JSON, com h3 .t-display-m (EXP-03)', async ({
    page,
  }) => {
    await open(page);
    await expect(articles(page)).toHaveCount(experiencia.empresas.length);
    const h3 = articles(page).getByRole('heading', { level: 3 });
    await expect(h3).toHaveText(experiencia.empresas.map((e) => e.empresa));
    for (const heading of await h3.all()) await expect(heading).toHaveClass(/\bt-display-m\b/);
  });

  test('mostra cargo, "periodo · modelo" em text-secondary e as datas em <time> (EXP-04..06)', async ({
    page,
  }) => {
    await open(page);
    const secondary = await tokenColor(page, '--color-text-secondary');
    for (const empresa of experiencia.empresas) {
      const entry = article(page, empresa.empresa);
      await expect(entry.getByText(empresa.cargo, { exact: true })).toHaveClass(/\bt-body-m\b/);
      const linha = entry.locator('.t-caption');
      await expect(linha).toHaveText(`${empresa.periodo} · ${empresa.modelo}`);
      expect(await color(linha)).toBe(secondary);
      const [inicio, fim] = empresa.periodo.split(' – ');
      await expect(linha.locator('time')).toHaveText([inicio!, fim!]);
    }
    const motorola = article(page, 'Motorola Solutions').locator('time');
    await expect(motorola.nth(0)).toHaveAttribute('datetime', '2026-01');
    await expect(motorola.nth(1)).toHaveAttribute('datetime', '2026-10');
  });

  test('mostra o contexto em .t-body-s text-secondary e some quando é null (EXP-08, EXP-09)', async ({
    page,
  }) => {
    await open(page);
    const secondary = await tokenColor(page, '--color-text-secondary');
    for (const empresa of experiencia.empresas) {
      const header = article(page, empresa.empresa).locator('header');
      if (empresa.contexto) {
        const contexto = header.getByText(empresa.contexto, { exact: true });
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
    await open(page);
    const secondary = await tokenColor(page, '--color-text-secondary');
    for (const empresa of experiencia.empresas.filter((e) => e.tambem)) {
      const entry = article(page, empresa.empresa);
      const tambem = entry.getByText(empresa.tambem!, { exact: true });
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

test.describe('experiência: entregas', () => {
  test('lista as entregas com métrica primeiro e o resto na ordem do JSON (EXP-12)', async ({
    page,
  }) => {
    await open(page);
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
    await open(page);
    const accent = await tokenColor(page, '--color-text-accent');
    const secondary = await tokenColor(page, '--color-text-secondary');
    for (const empresa of experiencia.empresas) {
      const items = article(page, empresa.empresa).getByRole('listitem');
      for (const [i, entrega] of ordered(empresa.entregas).entries()) {
        const number = items.nth(i).locator('.number');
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
    await open(page);
    const secondary = await tokenColor(page, '--color-text-secondary');
    for (const empresa of experiencia.empresas) {
      const items = article(page, empresa.empresa).getByRole('listitem');
      for (const [i, entrega] of ordered(empresa.entregas).entries()) {
        const item = items.nth(i);
        const h4 = item.getByRole('heading', { level: 4 });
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
          await expect(dt).toHaveClass(/\bt-label\b/);
          expect(await color(dt)).toBe(secondary);
        }
        for (const dd of await item.locator('dd').all())
          await expect(dd).toHaveClass(/\bt-body-m\b/);
      }
    }
    const semProblema = experiencia.empresas.flatMap((e) => e.entregas).filter((e) => !e.problema);
    expect(semProblema.length).toBeGreaterThan(0);
  });
});

test.describe('experiência: qualidade', () => {
  test('tem 1 h2, um h3 por empresa e um h4 por entrega dentro da sua empresa (EXP-25)', async ({
    page,
  }) => {
    await open(page);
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
