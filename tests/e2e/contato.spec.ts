import { expect, test, type Locator, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const { contato, pessoa, ui } = content;
const DESKTOP = { width: 1440, height: 900 };
const SMALL_DESKTOP = { width: 1024, height: 800 };
const TABLET = { width: 1023, height: 800 };
const MOBILE = { width: 390, height: 844 };
const MAILTO = `mailto:${pessoa.email}`;

const section = (page: Page) => page.locator('section#contato');
const email = (page: Page) => section(page).getByRole('link', { name: pessoa.email, exact: true });
const links = (page: Page) => section(page).getByRole('list').getByRole('link');
const external = (label: string) => `${label} ${ui.nova_aba}`;

async function open(page: Page, viewport = DESKTOP) {
  await page.setViewportSize(viewport);
  await page.goto('/');
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
  );
}

type Box = { x: number; y: number; width: number; height: number };
const box = async (locator: Locator): Promise<Box> => (await locator.boundingBox())!;
const bottom = (b: Box) => b.y + b.height;
const right = (b: Box) => b.x + b.width;

const typography = (locator: Locator) =>
  locator.evaluate((el) => {
    const { fontFamily, fontWeight, fontSize, lineHeight, letterSpacing } = getComputedStyle(el);
    return { fontFamily, fontWeight, fontSize, lineHeight, letterSpacing };
  });

/** Tipografia de uma classe de texto do tokens.css, para comparar com a do elemento. */
async function classTypography(page: Page, name: string) {
  await page.evaluate((name) => {
    const probe = document.createElement('div');
    probe.id = 'probe';
    probe.className = name;
    document.body.append(probe);
  }, name);
  const style = await typography(page.locator('#probe'));
  await page.evaluate(() => document.querySelector('#probe')!.remove());
  return style;
}

test.describe('contato: conteúdo', () => {
  test('é a seção logo depois de Projetos e a última do main, rotulada pelo próprio h2 (CONT-01)', async ({
    page,
  }) => {
    await open(page);
    const ids = await page.evaluate(() => [
      document.querySelector('main > section#projetos')?.nextElementSibling?.id,
      document.querySelector('main')?.lastElementChild?.id,
    ]);
    expect(ids).toEqual(['contato', 'contato']);
    const h2Id = await section(page).getByRole('heading', { level: 2 }).getAttribute('id');
    expect(h2Id).toBeTruthy();
    await expect(section(page)).toHaveAttribute('aria-labelledby', h2Id!);
  });

  test('mostra rótulo, h2 e descrição do SectionHeader (CONT-02)', async ({ page }) => {
    await open(page);
    const h2 = section(page).getByRole('heading', { level: 2 });
    await expect(h2).toBeVisible();
    await expect(h2).toHaveText(contato.titulo);
    await expect(section(page).getByText(contato.rotulo, { exact: true })).toBeVisible();
    await expect(section(page).getByText(contato.descricao, { exact: true })).toBeVisible();
  });

  test('mostra o e-mail completo num link mailto:, sem nova aba (CONT-03)', async ({ page }) => {
    await open(page);
    await expect(email(page)).toBeVisible();
    await expect(email(page)).toHaveAttribute('href', MAILTO);
    await expect(email(page)).not.toHaveAttribute('target');
  });

  test('lista "Enviar e-mail" Primary, LinkedIn e GitHub Ghost, nessa ordem e com ícone (CONT-04)', async ({
    page,
  }) => {
    await open(page);
    const names = ['Enviar e-mail', external(ui.rodape.linkedin), external(ui.rodape.github)];
    const variants = [/\bprimary\b/, /\bghost\b/, /\bghost\b/];
    await expect(links(page)).toHaveCount(3);
    for (const [i, name] of names.entries()) {
      const link = links(page).nth(i);
      await expect(link).toBeVisible();
      await expect(link).toHaveAccessibleName(name);
      await expect(link).toHaveClass(variants[i]!);
    }
    // Envelope do Feather no primeiro; seta nos outros dois.
    await expect(links(page).nth(0).locator('svg polyline')).toHaveAttribute(
      'points',
      '22,6 12,13 2,6',
    );
    for (const i of [1, 2]) {
      await expect(links(page).nth(i).locator('svg polyline')).toHaveAttribute(
        'points',
        '7 7 17 7 17 17',
      );
    }
  });

  test('"Enviar e-mail" abre mailto:, sem nova aba (CONT-05)', async ({ page }) => {
    await open(page);
    const link = links(page).nth(0);
    await expect(link).toHaveAttribute('href', MAILTO);
    await expect(link).not.toHaveAttribute('target');
  });

  test('LinkedIn e GitHub abrem o perfil em nova aba, com aviso oculto (CONT-06)', async ({
    page,
  }) => {
    await open(page);
    for (const [label, href] of [
      [ui.rodape.linkedin, pessoa.linkedin],
      [ui.rodape.github, pessoa.github],
    ] as const) {
      const link = section(page).getByRole('link', { name: external(label), exact: true });
      await expect(link).toHaveAttribute('href', href);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener');
      await expect(link.locator('.visually-hidden')).toHaveText(ui.nova_aba);
    }
  });

  for (const viewport of [DESKTOP, MOBILE]) {
    test(`em ${viewport.width}px o link "Contato" da nav leva à seção com o h2 abaixo do header (CONT-07)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const header = page.getByRole('banner');
      if (viewport === MOBILE) await header.getByRole('button', { name: ui.menu_abrir }).click();
      await header.getByRole('link', { name: 'Contato', exact: true }).click();
      await expect(page).toHaveURL(/#contato$/);
      const h2 = section(page).getByRole('heading', { level: 2 });
      await expect(h2).toBeInViewport();
      await expect.poll(async () => (await box(h2)).y >= bottom(await box(header))).toBe(true);
    });
  }

  test('não tem link de telefone (CONT-09)', async ({ page }) => {
    await open(page);
    await expect(section(page).getByRole('link')).toHaveCount(4);
    await expect(section(page).locator('a[href^="tel:"]')).toHaveCount(0);
  });

  test('tem exatamente um h2 e nenhum h3 (CONT-18)', async ({ page }) => {
    await open(page);
    await expect(section(page).getByRole('heading', { level: 2 })).toHaveCount(1);
    await expect(section(page).getByRole('heading', { level: 3 })).toHaveCount(0);
  });
});

test.describe('contato: layout', () => {
  for (const [viewport, name] of [
    [DESKTOP, 't-display-m'],
    [SMALL_DESKTOP, 't-display-m'],
    [TABLET, 't-heading'],
    [MOBILE, 't-heading'],
  ] as const) {
    test(`em ${viewport.width}px o e-mail tem a tipografia de .${name} em text-primary (CONT-10, CONT-11)`, async ({
      page,
    }) => {
      await open(page, viewport);
      expect(await typography(email(page))).toEqual(await classTypography(page, name));
      const primary = await page.evaluate(() => {
        const probe = document.createElement('div');
        probe.style.color = 'var(--color-text-primary)';
        document.body.append(probe);
        const color = getComputedStyle(probe).color;
        probe.remove();
        return color;
      });
      await expect(email(page)).toHaveCSS('color', primary);
    });
  }

  for (const viewport of [DESKTOP, SMALL_DESKTOP]) {
    test(`em ${viewport.width}px os 3 links ficam em linha, a 24px (CONT-12)`, async ({ page }) => {
      await open(page, viewport);
      const [mail, linkedin, github] = await Promise.all((await links(page).all()).map(box));
      expect(linkedin!.y).toBe(mail!.y);
      expect(github!.y).toBe(mail!.y);
      expect(linkedin!.x - right(mail!)).toBeCloseTo(24, 1);
      expect(github!.x - right(linkedin!)).toBeCloseTo(24, 1);
    });
  }

  for (const viewport of [TABLET, MOBILE]) {
    test(`em ${viewport.width}px os 3 links ficam empilhados a 8px, com "Enviar e-mail" na largura do conteúdo (CONT-13)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const content = await box(section(page));
      const [mail, linkedin, github] = await Promise.all((await links(page).all()).map(box));
      expect(mail!.x).toBe(content.x);
      expect(mail!.width).toBe(content.width);
      expect(linkedin!.x).toBe(content.x);
      expect(github!.x).toBe(content.x);
      expect(linkedin!.y - bottom(mail!)).toBeCloseTo(8, 1);
      expect(github!.y - bottom(linkedin!)).toBeCloseTo(8, 1);
    });
  }

  for (const [viewport, pad, gap] of [
    [DESKTOP, '128px', 64],
    [MOBILE, '80px', 40],
  ] as const) {
    test(`em ${viewport.width}px os blocos ficam a ${gap}px e a seção tem padding de ${pad}, sem borda superior (CONT-14, CONT-15)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const header = await box(
        section(page).getByRole('heading', { level: 2 }).locator('xpath=..'),
      );
      const address = await box(email(page));
      const list = await box(section(page).getByRole('list'));
      expect(address.y - bottom(header)).toBeCloseTo(gap, 1);
      expect(list.y - bottom(address)).toBeCloseTo(gap, 1);
      const style = await section(page).evaluate((el) => {
        const s = getComputedStyle(el);
        return { top: s.paddingTop, bottom: s.paddingBottom, border: s.borderTopWidth };
      });
      expect(style).toEqual({ top: pad, bottom: pad, border: '0px' });
    });
  }

  for (const viewport of [MOBILE, DESKTOP]) {
    test(`em ${viewport.width}px todo link da seção tem alvo ≥ 44×44px (CONT-16)`, async ({
      page,
    }) => {
      await open(page, viewport);
      const targets = await section(page).getByRole('link').all();
      expect(targets).toHaveLength(4);
      for (const target of targets) {
        const { width, height } = await box(target);
        expect(width).toBeGreaterThanOrEqual(44);
        expect(height).toBeGreaterThanOrEqual(44);
      }
    });
  }

  test('em 390px a página não tem rolagem horizontal (CONT-17)', async ({ page }) => {
    await open(page, MOBILE);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
  });
});

test.describe('contato: sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('mostra o e-mail e os 3 links (CONT-20)', async ({ page }) => {
    await page.goto('/');
    await expect(email(page)).toBeVisible();
    await expect(links(page)).toHaveCount(3);
    for (const link of await links(page).all()) await expect(link).toBeVisible();
  });
});
