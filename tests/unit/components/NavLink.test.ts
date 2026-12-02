import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import NavLink from '../../../src/components/NavLink.astro';

async function render(props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(NavLink, { props });
}

const openTag = (html: string) => {
  const tag = html.match(/<a\b[^>]*>/)?.[0];
  if (!tag) throw new Error(`sem <a> em: ${html}`);
  return tag;
};

describe('NavLink', () => {
  it('renderiza um link com o href e o label recebidos (UI-08)', async () => {
    const html = await render({ label: 'Experiência', href: '#experiencia' });
    expect(openTag(html)).toContain('href="#experiencia"');
    expect(html).toMatch(/<a\b[^>]*>\s*Experiência\s*<\/a>/);
  });

  it('tem aria-current="true" quando recebe current (UI-08)', async () => {
    const html = await render({ label: 'Sobre', href: '#sobre', current: true });
    expect(openTag(html)).toContain('aria-current="true"');
  });

  it('não tem aria-current sem current (UI-08)', async () => {
    const html = await render({ label: 'Sobre', href: '#sobre' });
    expect(openTag(html)).not.toContain('aria-current');
  });
});
