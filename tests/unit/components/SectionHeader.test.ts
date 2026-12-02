import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SectionHeader from '../../../src/components/SectionHeader.astro';

async function render(props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(SectionHeader, { props });
}

const base = { label: '01 · Sobre', title: 'Sobre mim' };

describe('SectionHeader', () => {
  it('renderiza o rótulo como texto, não como título (UI-07)', async () => {
    const html = await render(base);
    expect(html).toMatch(/<(p|span)\b[^>]*>\s*01 · Sobre\s*<\/\1>/);
    expect(html).not.toMatch(/<h[1-6]\b[^>]*>[^<]*01 · Sobre/);
  });

  it('renderiza o título como h2, com o id quando recebido (UI-07)', async () => {
    const html = await render({ ...base, id: 'sobre-titulo' });
    expect(html).toMatch(/<h2\b[^>]*\bid="sobre-titulo"[^>]*>\s*Sobre mim\s*<\/h2>/);
    expect(html.match(/<h[1-6]\b/g)).toEqual(['<h2']);
  });

  it('renderiza a descrição quando ela é passada (UI-07)', async () => {
    const html = await render({ ...base, description: 'Quem sou e com o que trabalho.' });
    expect(html).toMatch(/<p\b[^>]*>\s*Quem sou e com o que trabalho\.\s*<\/p>/);
  });

  it('não renderiza descrição quando ela não é passada (UI-07)', async () => {
    const html = await render(base);
    const text = html.replace(/<[^>]+>/g, '').replace(/\s+/g, '');
    expect(text).toBe('01·SobreSobremim');
    expect(html).not.toMatch(/<p\b[^>]*>\s*<\/p>/);
  });
});
