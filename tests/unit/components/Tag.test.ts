import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Tag from '../../../src/components/Tag.astro';

async function render(props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(Tag, { props });
}

describe('Tag', () => {
  it('renderiza a variante stack com o label e sem ponto decorativo (UI-06)', async () => {
    const html = await render({ variant: 'stack', label: 'C#' });
    expect(html).toContain('C#');
    expect(html).not.toContain('aria-hidden');
  });

  it.each([
    ['status', 'Em produção'],
    ['availability', 'Disponível · remoto ou híbrido em SP'],
  ])(
    'renderiza a variante %s com o label e um ponto decorativo aria-hidden antes do texto (UI-06)',
    async (variant, label) => {
      const html = await render({ variant, label });
      const dot = html.search(/<span\b[^>]*aria-hidden="true"[^>]*>\s*<\/span>/);
      expect(dot).toBeGreaterThan(-1);
      expect(html.indexOf(label)).toBeGreaterThan(dot);
      expect(html.match(/aria-hidden="true"/g)).toHaveLength(1);
    },
  );

  it('dá a cada variante um estilo próprio (UI-06)', async () => {
    const classes = await Promise.all(
      ['stack', 'status', 'availability'].map(async (variant) => {
        const html = await render({ variant, label: 'x' });
        return html.match(/<span\b[^>]*class="([^"]*)"/)?.[1];
      }),
    );
    expect(new Set(classes).size).toBe(3);
  });
});
