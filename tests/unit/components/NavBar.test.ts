import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import NavBar from '../../../src/components/NavBar.astro';
import { content } from '../../../src/lib/content';

async function render(props: Record<string, unknown> = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(NavBar, { props });
}

/** hrefs dos links de cada `nav`, na ordem do HTML (desktop, depois menu mobile). */
function navHrefs(html: string) {
  return [...html.matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/g)].map(([, inner]) =>
    [...inner!.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map(([, href]) => href),
  );
}

const semProjetos = { ...content.projetos, itens: [] };

describe('NavBar', () => {
  it('sem projetos, nenhuma das duas navs tem link para #projetos (PROJ-14)', async () => {
    const navs = navHrefs(await render({ projetos: semProjetos }));
    expect(navs).toHaveLength(2);
    for (const hrefs of navs) {
      expect(hrefs).toEqual(['#sobre', '#experiencia', '#contato']);
    }
  });

  it('com projetos, as duas navs têm o link para #projetos (PROJ-14)', async () => {
    const navs = navHrefs(await render());
    expect(navs).toHaveLength(2);
    for (const hrefs of navs) {
      expect(hrefs).toEqual(['#sobre', '#experiencia', '#projetos', '#contato']);
    }
  });
});
