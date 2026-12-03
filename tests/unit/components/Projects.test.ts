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

  it('renderiza um card por projeto, na ordem do JSON, com h3 projeto-N e links descritos pelo próprio h3 (PROJ-03, PROJ-12)', async () => {
    const base = content.projetos.itens[0]!;
    const nomes = ['Primeiro projeto', 'Segundo projeto', 'Terceiro projeto'];
    const itens = nomes.map((nome) => ({ ...base, nome, demo: 'https://example.com/demo' }));
    const html = await render({ projetos: { ...content.projetos, itens } });
    const articles = html.split(/<article\b/).slice(1);
    expect(articles).toHaveLength(3);
    articles.forEach((article, i) => {
      const h3 = /<h3\b[^>]*\sid="([^"]+)"[^>]*>\s*([^<]*?)\s*<\/h3>/.exec(article);
      expect(h3?.[1]).toBe(`projeto-${i + 1}`);
      expect(h3?.[2]).toBe(nomes[i]);
      const describedBy = [...article.matchAll(/<a\b[^>]*\saria-describedby="([^"]+)"/g)].map(
        (m) => m[1],
      );
      expect(describedBy).toEqual([`projeto-${i + 1}`, `projeto-${i + 1}`]);
    });
  });
});
