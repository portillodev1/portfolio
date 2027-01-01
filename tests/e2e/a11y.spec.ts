import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const { ui, pessoa } = content;
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

async function axeViolations(page: Page, include?: string) {
  // Analisa o estado que o leitor vê: depois que a entrada animada termina.
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
  );
  const builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']);
  const results = await (include ? builder.include(include) : builder).analyze();
  return results.violations.map(
    (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`,
  );
}

// Toda seção nova da Home entra aqui automaticamente (a página inteira é analisada).
for (const colorScheme of ['light', 'dark'] as const) {
  test(`zero violações axe WCAG A/AA no tema ${colorScheme} (BOOT-14)`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    expect(await axeViolations(page)).toEqual([]);
  });

  for (const viewport of [DESKTOP, MOBILE]) {
    test(`zero violações axe WCAG A/AA em ${viewport.width}px no tema ${colorScheme} (UI-24)`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme });
      await page.goto('/');
      expect(await axeViolations(page)).toEqual([]);
    });
  }

  for (const viewport of [DESKTOP, MOBILE]) {
    test(`zero violações axe na seção Sobre em ${viewport.width}px no tema ${colorScheme} (SOBRE-17)`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme });
      await page.goto('/');
      await expect(page.locator('section#sobre')).toBeVisible();
      expect(await axeViolations(page, '#sobre')).toEqual([]);
    });
  }

  for (const viewport of [DESKTOP, MOBILE]) {
    test(`zero violações axe na seção Experiência em ${viewport.width}px no tema ${colorScheme} (EXP-26)`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme });
      await page.goto('/');
      await expect(page.locator('section#experiencia')).toBeVisible();
      expect(await axeViolations(page, '#experiencia')).toEqual([]);
    });
  }

  for (const viewport of [DESKTOP, MOBILE]) {
    test(`zero violações axe na seção Projetos em ${viewport.width}px no tema ${colorScheme} (PROJ-26)`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme });
      await page.goto('/');
      await expect(page.locator('section#projetos')).toBeVisible();
      expect(await axeViolations(page, '#projetos')).toEqual([]);
    });
  }

  for (const viewport of [DESKTOP, MOBILE]) {
    test(`zero violações axe na seção Contato em ${viewport.width}px no tema ${colorScheme} (CONT-19)`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme });
      await page.goto('/');
      await expect(page.locator('section#contato')).toBeVisible();
      expect(await axeViolations(page, '#contato')).toEqual([]);
    });
  }

  test(`zero violações axe WCAG A/AA em 390px com o menu aberto no tema ${colorScheme} (UI-24)`, async ({
    page,
  }) => {
    await page.setViewportSize(MOBILE);
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    await page.locator('button[aria-controls="menu-mobile"]').click();
    const cv = page.locator('#menu-mobile').getByRole('link', { name: ui.cv_longo });
    await expect(cv).toBeVisible();
    // Espera o fim da cascata de abertura para o axe medir o contraste final.
    await expect
      .poll(() => cv.evaluate((el) => getComputedStyle(el.parentElement ?? el).opacity))
      .toBe('1');
    expect(await axeViolations(page)).toEqual([]);
  });
}

test('ordem de foco no desktop: pular, wordmark, 4 links, tema e "Baixar CV" (UI-22)', async ({
  page,
}) => {
  await page.setViewportSize(DESKTOP);
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');

  const expected = [
    ui.pular,
    pessoa.wordmark,
    ...ui.nav.map((item) => item.label),
    ui.tema_escuro,
    ui.cv_curto,
  ];
  for (const name of expected) {
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveAccessibleName(name);
  }
});

for (const viewport of [MOBILE, DESKTOP]) {
  test(`todo link e botão do header e do footer tem alvo ≥ 44×44px em ${viewport.width}px (UI-23)`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');

    const targets = page.locator('header a, header button, footer a, footer button');
    const small: string[] = [];
    let checked = 0;
    for (const target of await targets.all()) {
      if (!(await target.isVisible())) continue;
      checked += 1;
      const box = await target.boundingBox();
      if (!box || box.width < 44 || box.height < 44) {
        const name = (await target.getAttribute('aria-label')) ?? (await target.innerText());
        small.push(`${name.trim()}: ${box?.width ?? 0}×${box?.height ?? 0}`);
      }
    }
    expect(checked).toBeGreaterThan(0);
    expect(small).toEqual([]);
  });
}

test('todo link do menu mobile aberto tem alvo ≥ 44×44px em 390px (UI-23)', async ({ page }) => {
  await page.setViewportSize(MOBILE);
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  const panel = page.locator('#menu-mobile');
  await expect(panel).toBeVisible();

  const targets = await panel.locator('a, button').all();
  const small: string[] = [];
  for (const target of targets) {
    const box = await target.boundingBox();
    if (!box || box.width < 44 || box.height < 44) {
      small.push(`${(await target.innerText()).trim()}: ${box?.width ?? 0}×${box?.height ?? 0}`);
    }
  }
  expect(targets).toHaveLength(5);
  expect(small).toEqual([]);
});

test('depois de "Baixar CV" da nav, o foco vai para "Ver experiência" e "Baixar CV (PDF)" do hero (HERO-11)', async ({
  page,
}) => {
  await page.setViewportSize(DESKTOP);
  await page.goto('/');
  await page.getByRole('banner').getByRole('link', { name: 'Baixar CV', exact: true }).focus();

  for (const name of ['Ver experiência', 'Baixar CV (PDF)']) {
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toHaveAccessibleName(name);
    await expect(page.locator('section.hero').locator(':focus')).toHaveCount(1);
  }
});

for (const viewport of [MOBILE, DESKTOP]) {
  test(`todo link e botão do hero tem alvo ≥ 44×44px em ${viewport.width}px (HERO-19)`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    await page.evaluate(() =>
      Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
    );

    const targets = await page.locator('section.hero').locator('a, button').all();
    const small: string[] = [];
    for (const target of targets) {
      const box = await target.boundingBox();
      if (!box || box.width < 44 || box.height < 44) {
        small.push(`${(await target.innerText()).trim()}: ${box?.width ?? 0}×${box?.height ?? 0}`);
      }
    }
    expect(targets).toHaveLength(2);
    expect(small).toEqual([]);
  });
}
