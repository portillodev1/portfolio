import { expect, test, type Page } from '@playwright/test';
import content from '../../src/content/content.json' with { type: 'json' };

const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };
const ICON_SIGNATURE: Record<string, string> = {
  'arrow-right': 'points="12 5 19 12 12 19"',
  download: 'points="7 10 12 15 17 10"',
};

const hero = (page: Page) => page.locator('section.hero');

async function open(page: Page, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport);
  await page.goto('/');
  // Espera a entrada (se houver) terminar antes de medir.
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
  );
}

test.describe('hero: conteúdo', () => {
  test('mostra a Tag de disponibilidade (HERO-01)', async ({ page }) => {
    await open(page, DESKTOP);
    const tag = hero(page).getByText(content.pessoa.disponibilidade);
    await expect(tag).toBeVisible();
    await expect(tag).toHaveClass(/\bavailability\b/);
  });

  test('tem um único h1 com o texto de hero.h1 (HERO-02)', async ({ page }) => {
    await open(page, DESKTOP);
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveCount(1);
    const text = await h1.innerText();
    expect(text.replace(/\s+/g, ' ').trim()).toBe(content.hero.h1);
  });

  test('em 1440px o h1 ocupa 2 linhas e a segunda começa em "desenvolvedor" (HERO-03)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const h1 = page.getByRole('heading', { level: 1 });
    expect((await h1.boundingBox())?.height).toBe(136);
    const lines = (await h1.innerText()).split('\n').map((l) => l.trim());
    expect(lines).toEqual(['Gabriel Portillo,', 'desenvolvedor back-end .NET']);
  });

  test('mostra o posicionamento com no máximo 640px de largura (HERO-05)', async ({ page }) => {
    await open(page, DESKTOP);
    const text = hero(page).getByText(content.hero.posicionamento);
    await expect(text).toBeVisible();
    expect((await text.boundingBox())!.width).toBeLessThanOrEqual(640);
  });

  test('renderiza um botão por ação, na ordem, com href, variante, ícone e download (HERO-06)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const links = hero(page).locator('a.button');
    await expect(links).toHaveCount(content.hero.acoes.length);
    for (const [i, acao] of content.hero.acoes.entries()) {
      const link = links.nth(i);
      await expect(link).toHaveAccessibleName(acao.label);
      await expect(link).toHaveAttribute('href', acao.href);
      await expect(link).toHaveClass(new RegExp(`\\b${acao.estilo}\\b`));
      expect(await link.locator('svg').innerHTML()).toContain(ICON_SIGNATURE[acao.icone!]);
      if (acao.download) await expect(link).toHaveAttribute('download');
      else await expect(link).not.toHaveAttribute('download');
    }
  });

  test('abaixo de 1024px os botões ocupam a largura total do conteúdo (HERO-07)', async ({
    page,
  }) => {
    await open(page, MOBILE);
    const contentWidth = MOBILE.width - 2 * 20;
    for (const link of await hero(page).locator('a.button').all()) {
      expect(Math.round((await link.boundingBox())!.width)).toBe(contentWidth);
    }
  });
});

test('mostra as 3 métricas na ordem valor, descrição e fonte, com −90% em U+2212 (HERO-08, HERO-10)', async ({
  page,
}) => {
  await open(page, DESKTOP);
  const items = hero(page).getByRole('listitem');
  await expect(items).toHaveText([
    /^\s*\+30%\s*na taxa de compras no primeiro mês\s*Blip\s*$/,
    /^\s*\u221290%\s*no tempo de leitura de dados\s*Bellosoft\s*$/,
    /^\s*\+70%\s*na taxa de conclusão de tarefas por sprint\s*Motorola Solutions\s*$/,
  ]);
});

test.describe('hero: layout', () => {
  test('em 1440px as 3 métricas ficam na mesma linha com larguras iguais (HERO-09)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const boxes = await Promise.all(
      (await hero(page).getByRole('listitem').all()).map((li) => li.boundingBox()),
    );
    expect(boxes).toHaveLength(3);
    expect(new Set(boxes.map((b) => Math.round(b!.y))).size).toBe(1);
    expect(new Set(boxes.map((b) => Math.round(b!.width))).size).toBe(1);
  });

  test('em 390px as métricas ficam empilhadas (HERO-09)', async ({ page }) => {
    await open(page, MOBILE);
    const ys = await Promise.all(
      (await hero(page).getByRole('listitem').all()).map(async (li) => (await li.boundingBox())!.y),
    );
    expect(ys).toHaveLength(3);
    expect(ys[1]).toBeGreaterThan(ys[0]!);
    expect(ys[2]).toBeGreaterThan(ys[1]!);
  });

  test('em 1440px a foto mede 320×400, fica à direita do texto e com a base alinhada (HERO-14)', async ({
    page,
  }) => {
    await open(page, DESKTOP);
    const photo = (await hero(page).locator('.photo').boundingBox())!;
    const actions = (await hero(page).locator('a.button').last().boundingBox())!;
    const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
    expect([photo.width, photo.height]).toEqual([320, 400]);
    expect(photo.x).toBeGreaterThan(h1.x + h1.width);
    expect(Math.abs(photo.y + photo.height - (actions.y + actions.height))).toBeLessThanOrEqual(1);
  });

  test('em 390px a foto mede 96×120 e fica acima da Tag (HERO-14)', async ({ page }) => {
    await open(page, MOBILE);
    const photo = (await hero(page).locator('.photo').boundingBox())!;
    const tag = (await hero(page).getByText(content.pessoa.disponibilidade).boundingBox())!;
    expect([photo.width, photo.height]).toEqual([96, 120]);
    expect(photo.y + photo.height).toBeLessThanOrEqual(tag.y);
  });
});

// Ordem e atrasos do handoff (Movimento › Hero): selo, h1, texto, botões, métricas.
const ENTER_DELAYS = [0, 40, 90, 130, 180];

type EnterInfo = { delay: number; duration: number; keyframes: Keyframe[]; opacity: string };

async function enterInfo(page: Page): Promise<EnterInfo[]> {
  return page.locator('section.hero [data-enter]').evaluateAll((els) =>
    els.map((el) => {
      const [anim] = el.getAnimations();
      const timing = anim?.effect?.getTiming();
      return {
        delay: Number(timing?.delay ?? -1),
        duration: Number(timing?.duration ?? -1),
        keyframes: (anim?.effect as KeyframeEffect | undefined)?.getKeyframes() ?? [],
        opacity: getComputedStyle(el).opacity,
      };
    }),
  );
}

test.describe('hero: entrada', () => {
  test('com JS anima opacity e translateY(8px) em 400ms, em cascata (HERO-15)', async ({
    page,
  }) => {
    await page.goto('/');
    const info = await enterInfo(page);
    expect(info.map((i) => i.delay)).toEqual(ENTER_DELAYS);
    for (const { duration, keyframes } of info) {
      expect(duration).toBe(400);
      expect(keyframes[0]).toMatchObject({ opacity: '0' });
      expect(String(keyframes[0]?.transform)).toMatch(/translateY\((8px|0\.5rem)\)/);
    }
  });

  test('com reduced motion anima só opacity, sem transform (HERO-16)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const info = await enterInfo(page);
    expect(info).toHaveLength(ENTER_DELAYS.length);
    for (const { keyframes } of info) {
      expect(keyframes.length).toBeGreaterThan(0);
      expect(keyframes.every((k) => !('transform' in k))).toBe(true);
      expect(keyframes[0]).toMatchObject({ opacity: '0' });
    }
  });

  test('ao terminar a entrada, todos os elementos ficam com opacity 1 (HERO-18)', async ({
    page,
  }) => {
    await page.goto('/');
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
    const info = await enterInfo(page);
    expect(info.map((i) => i.opacity)).toEqual(ENTER_DELAYS.map(() => '1'));
  });

  test.describe('sem JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('não anima e mostra tudo com opacity 1 (HERO-17)', async ({ page }) => {
      await page.goto('/');
      const info = await enterInfo(page);
      expect(info).toHaveLength(ENTER_DELAYS.length);
      for (const { duration, opacity } of info) {
        expect(duration).toBe(-1);
        expect(opacity).toBe('1');
      }
    });
  });
});
