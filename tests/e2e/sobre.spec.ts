import { expect, test, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const { sobre } = content;
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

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

type Box = { x: number; y: number; width: number; height: number };
const box = async (locator: ReturnType<Page['locator']>): Promise<Box> =>
  (await locator.boundingBox())!;

/** Coluna da bio e da formação, e coluna dos grupos da stack. */
function columns(page: Page) {
  const intro = section(page).getByText(sobre.bio, { exact: true }).locator('xpath=..');
  const stack = section(page).locator('[id^="stack-"]').first().locator('xpath=../..');
  return { intro, stack };
}

test.describe('sobre: layout', () => {
  for (const width of [1024, 1440]) {
    test(`em ${width}px as duas colunas ficam lado a lado, a 64px (SOBRE-09)`, async ({ page }) => {
      await open(page, { width, height: 900 });
      const { intro, stack } = columns(page);
      const a = await box(intro);
      const b = await box(stack);
      expect(b.y).toBe(a.y);
      expect(b.x - (a.x + a.width)).toBe(64);
    });
  }

  test('em 1440px a formação fica 32px abaixo da bio e os grupos a 40px (SOBRE-10)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const bio = await box(section(page).getByText(sobre.bio, { exact: true }));
    const formacao = await box(
      section(page)
        .getByRole('list')
        .filter({ has: page.getByText(sobre.formacao[0]!.curso, { exact: true }) }),
    );
    expect(formacao.y - (bio.y + bio.height)).toBe(32);

    const groups = section(page).locator('[id^="stack-"]');
    expect(await groups.count()).toBeGreaterThan(1);
    for (let i = 1; i < (await groups.count()); i += 1) {
      const prev = await box(groups.nth(i - 1).locator('xpath=..'));
      const next = await box(groups.nth(i).locator('xpath=..'));
      expect(next.y - (prev.y + prev.height)).toBe(40);
    }
  });

  for (const viewport of [MOBILE, { width: 1023, height: 900 }]) {
    test(`em ${viewport.width}px a stack fica abaixo da formação, a 40px, na mesma coluna (SOBRE-11)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const { intro, stack } = columns(page);
      const a = await box(intro);
      const b = await box(stack);
      expect(b.x).toBe(a.x);
      expect(b.y - (a.y + a.height)).toBe(40);
    });
  }

  test('as tags ficam a 8px umas das outras e quebram linha (SOBRE-12)', async ({ page }) => {
    await open(page, MOBILE);
    const group = Object.keys(sobre.stack)[0]!;
    const items = section(page)
      .getByRole('list', { name: group, exact: true })
      .getByRole('listitem');
    const boxes = await Promise.all((await items.all()).map((item) => box(item)));
    const rows = new Set(boxes.map((b) => Math.round(b.y)));
    expect(rows.size).toBeGreaterThan(1);
    for (let i = 1; i < boxes.length; i += 1) {
      const prev = boxes[i - 1]!;
      const next = boxes[i]!;
      if (Math.round(next.y) === Math.round(prev.y)) {
        expect(next.x - (prev.x + prev.width)).toBe(8);
      } else {
        expect(next.y - (prev.y + prev.height)).toBe(8);
      }
    }
  });

  test('tem borda superior de 1px na cor --color-border-default (SOBRE-13)', async ({ page }) => {
    await open(page, DESKTOP);
    const border = await section(page).evaluate((el) => {
      const probe = document.createElement('div');
      probe.style.color = 'var(--color-border-default)';
      document.body.append(probe);
      const expected = getComputedStyle(probe).color;
      probe.remove();
      const style = getComputedStyle(el);
      return {
        width: style.borderTopWidth,
        style: style.borderTopStyle,
        color: style.borderTopColor,
        expected,
      };
    });
    expect(border.width).toBe('1px');
    expect(border.style).toBe('solid');
    expect(border.color).toBe(border.expected);
  });

  test('em 390px a página não tem rolagem horizontal (SOBRE-14)', async ({ page }) => {
    await open(page, MOBILE);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
  });
});

/** Cor calculada de um token de cor, para comparar com `getComputedStyle`. */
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

test.describe('sobre: medidas e tipografia', () => {
  for (const width of [1024, 1440]) {
    test(`em ${width}px a coluna de bio e formação mede 560px (SOBRE-18)`, async ({ page }) => {
      await open(page, { width, height: 900 });
      expect((await box(columns(page).intro)).width).toBe(560);
    });
  }

  for (const [viewport, padding] of [
    [DESKTOP, '128px'],
    [MOBILE, '80px'],
  ] as const) {
    test(`em ${viewport.width}px a seção tem padding vertical de ${padding} (SOBRE-19)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const { top, bottom } = await section(page).evaluate((el) => {
        const style = getComputedStyle(el);
        return { top: style.paddingTop, bottom: style.paddingBottom };
      });
      expect(top).toBe(padding);
      expect(bottom).toBe(padding);
    });
  }

  test('o curso usa .t-body-m em text-primary e o quando .t-caption em text-secondary (SOBRE-20)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const primary = await tokenColor(page, '--color-text-primary');
    const secondary = await tokenColor(page, '--color-text-secondary');
    expect(primary).not.toBe(secondary);

    for (const entry of sobre.formacao) {
      const curso = section(page).getByText(entry.curso, { exact: true });
      const quando = section(page).getByText(entry.quando, { exact: true });
      await expect(curso).toHaveClass(/\bt-body-m\b/);
      await expect(quando).toHaveClass(/\bt-caption\b/);
      await expect(curso).toHaveCSS('color', primary);
      await expect(quando).toHaveCSS('color', secondary);
    }
  });
});
