import { expect, test, type Locator, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };
import type { Content } from '../../src/lib/content';

// O tipo do schema evita a união de literais que o import do JSON produz.
const { projetos, ui } = content as unknown as Content;
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };
/** Celular com toque: a mídia `(hover: hover) and (pointer: fine)` não casa. */
const MOBILE_TOUCH = { viewport: MOBILE, hasTouch: true, isMobile: true };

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

const TABLET = { width: 1023, height: 900 };
const SMALL_DESKTOP = { width: 1024, height: 900 };

type Box = { x: number; y: number; width: number; height: number };
const box = async (locator: Locator): Promise<Box> => (await locator.boundingBox())!;
const bottom = (b: Box) => b.y + b.height;
const right = (b: Box) => b.x + b.width;

/**
 * Completa a grade com cópias do card real até `total` cards (o content.json tem menos de 3 projetos).
 * `longer` repete a descrição da cópia nesse índice, para deixá-la mais alta que as outras.
 */
function fillCards(page: Page, total: number, longer?: number) {
  return page.evaluate(
    ({ total, longer }) => {
      const first = document.querySelector('section#projetos article')!;
      const grid = first.parentElement!;
      while (grid.children.length < total) grid.append(first.cloneNode(true));
      if (longer !== undefined) {
        const p = grid.children[longer]!.querySelector('p')!;
        p.textContent = `${p.textContent} `.repeat(6);
      }
    },
    { total, longer },
  );
}

/**
 * Respiro entre a stack e os links: 20px. Em 3 colunas o card mais curto da linha estica e os links
 * descem até o padding de baixo (AC 22), então só o mais alto fica com 20px exatos.
 */
function expectLinksGaps(gaps: number[], viewport: { width: number }) {
  if (viewport.width < 1024) expect(gaps).toEqual(gaps.map(() => 20));
  else expect(Math.min(...gaps)).toBe(20);
}

test.describe('projetos: layout', () => {
  test('em 1440px os cards medem 384px, em 3 colunas a 24px, a partir da borda do conteúdo (PROJ-18)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    await fillCards(page, 3);
    const content = await box(section(page));
    const all = await Promise.all((await cards(page).all()).map(box));
    expect(all).toHaveLength(3);
    expect(all[0]!.x).toBe(content.x);
    for (const card of all) {
      expect(card.width).toBe(384);
      expect(card.y).toBe(all[0]!.y);
    }
    expect(all[1]!.x - right(all[0]!)).toBe(24);
    expect(all[2]!.x - right(all[1]!)).toBe(24);
  });

  test('em 1024px os cards ficam em 3 colunas iguais a 24px, ocupando a largura do conteúdo (PROJ-18)', async ({
    page,
  }) => {
    await open(page, SMALL_DESKTOP);
    await fillCards(page, 3);
    const content = await box(section(page));
    const all = await Promise.all((await cards(page).all()).map(box));
    expect(all[0]!.x).toBe(content.x);
    for (const card of all) {
      expect(card.width).toBeCloseTo((content.width - 48) / 3, 0);
      expect(card.y).toBe(all[0]!.y);
    }
    expect(all[1]!.x - right(all[0]!)).toBeCloseTo(24, 0);
    expect(all[2]!.x - right(all[1]!)).toBeCloseTo(24, 0);
    expect(right(all[2]!)).toBeCloseTo(right(content), 0);
  });

  test('em 1440px, com 4 projetos, o 4º card começa a 2ª linha na 1ª coluna, 24px abaixo (PROJ-19)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    await fillCards(page, 4);
    const all = await Promise.all((await cards(page).all()).map(box));
    expect(all[3]!.x).toBe(all[0]!.x);
    expect(all[3]!.y - Math.max(...all.slice(0, 3).map(bottom))).toBe(24);
  });

  for (const viewport of [MOBILE, TABLET]) {
    test(`em ${viewport.width}px cada card tem a largura do conteúdo e fica 24px acima do próximo (PROJ-20)`, async ({
      page,
    }) => {
      await open(page, viewport);
      await fillCards(page, 2);
      const content = await box(section(page));
      const [first, second] = await Promise.all((await cards(page).all()).map(box));
      for (const card of [first!, second!]) {
        expect(card.x).toBe(content.x);
        expect(card.width).toBe(content.width);
      }
      expect(second!.y - bottom(first!)).toBe(24);
    });
  }

  for (const viewport of [MOBILE, DESKTOP]) {
    test(`em ${viewport.width}px o card tem padding de 32px, 20px entre os filhos, borda border-default, raio md e fundo bg-page (PROJ-21)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const borderColor = await tokenColor(page, '--color-border-default');
      const tokens = await page.evaluate(() => {
        const probe = document.createElement('div');
        probe.style.borderRadius = 'var(--radius-md)';
        probe.style.backgroundColor = 'var(--color-bg-page)';
        document.body.append(probe);
        const s = getComputedStyle(probe);
        const out = { radius: s.borderTopLeftRadius, background: s.backgroundColor };
        probe.remove();
        return out;
      });
      const linksGaps: number[] = [];
      for (const item of await cards(page).all()) {
        const style = await item.evaluate((el) => {
          const s = getComputedStyle(el);
          return {
            padding: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft],
            borderWidth: [
              s.borderTopWidth,
              s.borderRightWidth,
              s.borderBottomWidth,
              s.borderLeftWidth,
            ],
            borderStyle: s.borderTopStyle,
            borderColor: s.borderTopColor,
            radius: s.borderTopLeftRadius,
            background: s.backgroundColor,
          };
        });
        expect(style).toEqual({
          padding: ['32px', '32px', '32px', '32px'],
          borderWidth: ['1px', '1px', '1px', '1px'],
          borderStyle: 'solid',
          borderColor,
          radius: tokens.radius,
          background: tokens.background,
        });
        expect(tokens.radius).toBe('4px');
        const gaps = await item.evaluate((el) => {
          const rects = [...el.children].map((child) => child.getBoundingClientRect());
          return rects.slice(1).map((rect, i) => Math.round(rect.top - rects[i]!.bottom));
        });
        expect(gaps.length).toBeGreaterThan(2);
        linksGaps.push(gaps.pop()!);
        expect(gaps).toEqual(gaps.map(() => 20));
      }
      expectLinksGaps(linksGaps, viewport);
    });
  }

  for (const viewport of [MOBILE, DESKTOP]) {
    test(`em ${viewport.width}px os links ficam em linha a 24px, com quebra, depois da stack (PROJ-22)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const linksGaps: number[] = [];
      for (const item of await cards(page).all()) {
        const links = item.getByRole('link').first().locator('xpath=..');
        const style = await links.evaluate((el) => {
          const s = getComputedStyle(el);
          return {
            display: s.display,
            direction: s.flexDirection,
            gap: s.columnGap,
            wrap: s.flexWrap,
          };
        });
        expect(style).toEqual({ display: 'flex', direction: 'row', gap: '24px', wrap: 'wrap' });
        linksGaps.push((await box(links)).y - bottom(await box(item.getByRole('list'))));
        expect(bottom(await box(item)) - bottom(await box(links))).toBe(33); // padding + borda
      }
      expectLinksGaps(linksGaps, viewport);
    });
  }

  test('em 1440px os links encostam no padding de baixo mesmo quando outro card da linha é mais alto (PROJ-22)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    await fillCards(page, 3, 1);
    const all = await cards(page).all();
    const heights = new Set<number>();
    for (const item of all) {
      const card = await box(item);
      heights.add(card.height);
      const links = await box(item.getByRole('link').first().locator('xpath=..'));
      expect(bottom(card) - bottom(links)).toBe(33); // padding de 32px + borda de 1px
    }
    expect(heights.size).toBe(1);
  });

  for (const [viewport, pad, gap] of [
    [DESKTOP, '128px', 64],
    [MOBILE, '80px', 40],
  ] as const) {
    test(`em ${viewport.width}px a seção tem padding de ${pad}, cabeçalho a ${gap}px do 1º card e nenhuma borda superior (PROJ-23)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const style = await section(page).evaluate((el) => {
        const s = getComputedStyle(el);
        return { top: s.paddingTop, bottom: s.paddingBottom, border: s.borderTopWidth };
      });
      expect(style).toEqual({ top: pad, bottom: pad, border: '0px' });
      const header = await box(
        section(page).getByRole('heading', { level: 2 }).locator('xpath=..'),
      );
      expect((await box(cards(page).first())).y - bottom(header)).toBe(gap);
    });
  }

  test('em 390px a página não tem rolagem horizontal (PROJ-24)', async ({ page }) => {
    await open(page, MOBILE);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
  });
});

/** Elemento sob o ponto central de `locator`, como o navegador decide o alvo do clique. */
async function hitAt(locator: Locator) {
  await locator.scrollIntoViewIfNeeded();
  return locator.evaluateHandle((el) => {
    const r = el.getBoundingClientRect();
    return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)!;
  });
}

/** Acrescenta ao card um link de demo, cópia do link do GitHub (o content.json não tem demo). */
function addDemo(page: Page) {
  return page.evaluate(
    ({ demo }) => {
      const github = document.querySelector('section#projetos article a')!;
      const link = github.cloneNode(true) as HTMLAnchorElement;
      link.href = 'https://example.com/demo';
      link.querySelector('span')!.textContent = demo;
      github.parentElement!.append(link);
    },
    { demo: ui.projeto.demo },
  );
}

test.describe('projetos: card clicável', () => {
  for (const viewport of [MOBILE, DESKTOP]) {
    test(`em ${viewport.width}px o centro da descrição cai no link do GitHub (PROJ-16)`, async ({
      page,
    }) => {
      await open(page, viewport);
      for (const projeto of projetos.itens) {
        const item = card(page, projeto.nome);
        const descricao = item.getByText(projeto.descricao, { exact: true });
        const github = item.getByRole('link', { name: githubName, exact: true });
        const hit = await hitAt(descricao);
        expect(await github.evaluate((el, target) => el === target, hit)).toBe(true);
      }
    });

    test(`em ${viewport.width}px o centro do link de demo cai no próprio link de demo (PROJ-17)`, async ({
      page,
    }) => {
      await open(page, viewport);
      await addDemo(page);
      const demo = cards(page)
        .first()
        .getByRole('link', { name: `${ui.projeto.demo} ${ui.nova_aba}`, exact: true });
      await expect(demo).toBeVisible();
      const hit = await hitAt(demo);
      expect(await demo.evaluate((el, target) => el.contains(target), hit)).toBe(true);
    });
  }
});

/** Espera as transições em curso terminarem (estado final, rules/tests.md). */
const settle = (page: Page) =>
  page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
  );

/** Duração e curva da transição de `property` no elemento. */
function transitionOf(locator: Locator, property: string) {
  return locator.evaluate((el, prop) => {
    const s = getComputedStyle(el);
    const props = s.transitionProperty.split(', ');
    const pick = (list: string) => {
      const values = list.split(/,\s*(?![^(]*\))/);
      return values[props.indexOf(prop) % values.length];
    };
    return { duration: pick(s.transitionDuration), easing: pick(s.transitionTimingFunction) };
  }, property);
}

const transformOf = (locator: Locator) => locator.evaluate((el) => getComputedStyle(el).transform);
const borderOf = (locator: Locator) =>
  locator.evaluate((el) => getComputedStyle(el).borderTopColor);
const icons = (item: Locator) => item.getByRole('link').locator('svg');

test.describe('projetos: hover e press do card', () => {
  test('em hover o card tem borda e h3 accent e sobe 2px, em 200ms ease-out (PROJ-27)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const item = cards(page).first();
    const h3 = item.getByRole('heading', { level: 3 });
    const easeOut = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.style.transitionTimingFunction = 'var(--ease-out)';
      document.body.append(probe);
      const value = getComputedStyle(probe).transitionTimingFunction;
      probe.remove();
      return value;
    });
    for (const property of ['transform', 'border-color']) {
      expect(await transitionOf(item, property)).toEqual({ duration: '0.2s', easing: easeOut });
    }
    expect(await transitionOf(h3, 'color')).toEqual({ duration: '0.2s', easing: easeOut });

    await item.hover();
    await settle(page);
    expect(await borderOf(item)).toBe(await tokenColor(page, '--color-border-accent'));
    expect(await color(h3)).toBe(await tokenColor(page, '--color-text-accent'));
    expect(await transformOf(item)).toBe('matrix(1, 0, 0, 1, 0, -2)');
  });

  test('em hover a seta dos links vai 2px para a direita e 2px para cima (PROJ-28)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    await addDemo(page);
    const item = cards(page).first();
    await expect(icons(item)).toHaveCount(2);
    for (const icon of await icons(item).all()) expect(await transformOf(icon)).toBe('none');
    await item.hover();
    await settle(page);
    for (const icon of await icons(item).all()) {
      expect(await transformOf(icon)).toBe('matrix(1, 0, 0, 1, 2, -2)');
    }
  });

  test('sem hover fino (toque), passar o ponteiro não muda o card (PROJ-27)', async ({
    browser,
  }) => {
    const context = await browser.newContext({ ...MOBILE_TOUCH });
    const page = await context.newPage();
    await open(page, MOBILE);
    expect(
      await page.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches),
    ).toBe(false);
    const item = cards(page).first();
    const h3 = item.getByRole('heading', { level: 3 });
    await item.hover();
    await settle(page);
    expect(await borderOf(item)).toBe(await tokenColor(page, '--color-border-default'));
    expect(await color(h3)).toBe(await tokenColor(page, '--color-text-primary'));
    expect(await transformOf(item)).toBe('none');
    for (const icon of await icons(item).all()) expect(await transformOf(icon)).toBe('none');
    await context.close();
  });

  test('com movimento reduzido o hover muda só as cores, sem transform (PROJ-29)', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, DESKTOP);
    const item = cards(page).first();
    const h3 = item.getByRole('heading', { level: 3 });
    await item.hover();
    await settle(page);
    expect(await borderOf(item)).toBe(await tokenColor(page, '--color-border-accent'));
    expect(await color(h3)).toBe(await tokenColor(page, '--color-text-accent'));
    expect(await transformOf(item)).toBe('none');
    for (const icon of await icons(item).all()) expect(await transformOf(icon)).toBe('none');
  });

  test('pressionado, o card fica em translateY(0) scale(0.99), em 120ms ease-out (PROJ-30)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const item = cards(page).first();
    await item.hover();
    await settle(page);
    await page.mouse.down();
    const press = await transitionOf(item, 'transform');
    await settle(page);
    const transform = await transformOf(item);
    // Solta fora do card: o clique não abre o GitHub (sem rede externa).
    await page.mouse.move(1, 1);
    await page.mouse.up();
    const easeOut = await transitionOf(item, 'border-color');
    expect(press).toEqual({ duration: '0.12s', easing: easeOut.easing });
    expect(transform).toBe('matrix(0.99, 0, 0, 0.99, 0, 0)');
  });
});
