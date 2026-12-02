import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Footer from '../../../src/components/Footer.astro';
import content from '../../../src/content/content.json' with { type: 'json' };

const { pessoa, rodape, ui } = content;

async function render() {
  const container = await AstroContainer.create();
  return container.renderToString(Footer);
}

/** Tag de abertura do <a> cujo conteúdo traz o rótulo exato. */
function linkTag(html: string, label: string) {
  const anchors = html.match(/<a\b[^>]*>[\s\S]*?<\/a>/g) ?? [];
  const anchor = anchors.find((a) => new RegExp(`<span[^>]*>${label}</span>`).test(a));
  if (!anchor) throw new Error(`sem link "${label}" em: ${html}`);
  return anchor.match(/<a\b[^>]*>/)?.[0] ?? '';
}

describe('Footer', () => {
  it('é um <footer> com a assinatura do rodapé (UI-21)', async () => {
    const html = await render();
    expect(html).toMatch(/<footer\b/);
    expect(html).toContain(rodape.assinatura);
  });

  it('GitHub e LinkedIn apontam para o perfil e abrem em nova aba (UI-21)', async () => {
    const html = await render();
    const github = linkTag(html, ui.rodape.github);
    expect(github).toContain(`href="${pessoa.github}"`);
    expect(github).toContain('target="_blank"');
    expect(github).toContain('rel="noopener"');

    const linkedin = linkTag(html, ui.rodape.linkedin);
    expect(linkedin).toContain(`href="${pessoa.linkedin}"`);
    expect(linkedin).toContain('target="_blank"');
    expect(linkedin).toContain('rel="noopener"');
  });

  it('E-mail aponta para mailto: do e-mail, sem nova aba (UI-21)', async () => {
    const html = await render();
    const email = linkTag(html, ui.rodape.email);
    expect(email).toContain(`href="mailto:${pessoa.email}"`);
    expect(email).not.toContain('target=');
  });
});
