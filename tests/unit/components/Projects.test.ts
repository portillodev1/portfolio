import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Projects from '../../../src/components/Projects.astro';
import { content } from '../../../src/lib/content';

async function render(props: Record<string, unknown> = {}) {
  const container = await AstroContainer.create();
  return container.renderToString(Projects, { props });
}

describe('Projects', () => {
  it('não renderiza a seção quando não há projetos (PROJ-13)', async () => {
    const html = await render({ projetos: { ...content.projetos, itens: [] } });
    expect(html).not.toMatch(/<section\b/);
    expect(html).not.toContain('id="projetos"');
    expect(html.trim()).toBe('');
  });

  it('renderiza section#projetos quando há projetos (PROJ-13)', async () => {
    const html = await render();
    expect(html).toMatch(/<section\b[^>]*\sid="projetos"/);
  });
});
