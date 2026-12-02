import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import TitleLines from '../../../src/components/TitleLines.astro';

async function render(text: string) {
  const container = await AstroContainer.create();
  return container.renderToString(TitleLines, { props: { text } });
}

describe('TitleLines', () => {
  it('sem vírgula renderiza o texto sem <br> (HERO-04)', async () => {
    const html = await render('Gabriel Portillo desenvolvedor back-end .NET');
    expect(html).not.toContain('<br');
    expect(html).toContain('Gabriel Portillo desenvolvedor back-end .NET');
  });

  it('com vírgula renderiza um único <br> logo depois da primeira vírgula (HERO-04)', async () => {
    const html = await render('Gabriel Portillo, desenvolvedor back-end .NET');
    expect(html.match(/<br\s*\/?>/g)).toHaveLength(1);
    expect(html).toMatch(/Gabriel Portillo,\s*<br\s*\/?>\s*desenvolvedor back-end \.NET/);
  });
});
