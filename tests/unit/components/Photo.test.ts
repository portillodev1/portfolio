import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Photo from '../../../src/components/Photo.astro';

async function render(props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(Photo, { props });
}

const alt = 'Gabriel Portillo dos Santos';

describe('Photo', () => {
  it('sem src renderiza um bloco decorativo aria-hidden e nenhum <img> (HERO-12)', async () => {
    const html = await render({ alt, width: 320, height: 400 });
    expect(html).not.toContain('<img');
    expect(html).toMatch(/<div\b[^>]*aria-hidden="true"/);
    expect(html).not.toContain(alt);
  });

  it('com src renderiza <img> com alt, loading eager, width e height (HERO-13)', async () => {
    const html = await render({ src: '/foto.webp', alt, width: 320, height: 400 });
    const img = html.match(/<img\b[^>]*>/)?.[0] ?? '';
    expect(img).toContain('src="/foto.webp"');
    expect(img).toContain(`alt="${alt}"`);
    expect(img).toContain('loading="eager"');
    expect(img).toContain('width="320"');
    expect(img).toContain('height="400"');
    expect(html).not.toMatch(/aria-hidden="true"/);
  });
});
