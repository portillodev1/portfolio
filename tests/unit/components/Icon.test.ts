import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Icon from '../../../src/components/Icon.astro';

const names = [
  'arrow-right',
  'arrow-up-right',
  'download',
  'mail',
  'sun',
  'moon',
  'menu',
  'x',
] as const;

const svgOf = (html: string) => {
  const svg = html.match(/<svg\b[^>]*>/)?.[0];
  if (!svg) throw new Error(`sem <svg> em: ${html}`);
  return svg;
};

describe('Icon', () => {
  it.each(names)(
    'renderiza "%s" como SVG 20×20, stroke 1.75, currentColor e aria-hidden (UI-01)',
    async (name) => {
      const container = await AstroContainer.create();
      const html = await container.renderToString(Icon, { props: { name } });
      const svg = svgOf(html);
      expect(svg).toContain('width="20"');
      expect(svg).toContain('height="20"');
      expect(svg).toContain('stroke-width="1.75"');
      expect(svg).toContain('stroke="currentColor"');
      expect(svg).toContain('aria-hidden="true"');
      expect(html).toMatch(/<svg\b[^>]*>\s*<(path|line|polyline|circle)\b/);
    },
  );

  it('desenha um traçado diferente para cada nome (UI-01)', async () => {
    const container = await AstroContainer.create();
    const bodies = await Promise.all(
      names.map(async (name) => {
        const html = await container.renderToString(Icon, { props: { name } });
        return html.slice(html.indexOf('>', html.indexOf('<svg')) + 1, html.indexOf('</svg>'));
      }),
    );
    expect(new Set(bodies).size).toBe(names.length);
  });
});
