import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Button from '../../../src/components/Button.astro';

type Props = Record<string, unknown>;

async function render(props: Props) {
  const container = await AstroContainer.create();
  return container.renderToString(Button, { props });
}

const openTag = (html: string) => {
  const tag = html.match(/<a\b[^>]*>/)?.[0];
  if (!tag) throw new Error(`sem <a> em: ${html}`);
  return tag;
};

const base = { variant: 'primary', label: 'Ver experiência', href: '#experiencia' };

describe('Button', () => {
  it.each(['primary', 'secondary', 'ghost'])(
    'renderiza a variante %s como <a> com o href e o label recebidos (UI-02)',
    async (variant) => {
      const html = await render({ ...base, variant });
      expect(openTag(html)).toContain('href="#experiencia"');
      expect(html).toMatch(/<a\b[^>]*>[\s\S]*Ver experiência[\s\S]*<\/a>/);
      expect(html).not.toContain('<button');
    },
  );

  it('coloca o ícone depois do texto quando há icon (UI-02)', async () => {
    const html = await render({ ...base, icon: 'arrow-right' });
    const svg = html.indexOf('<svg');
    expect(svg).toBeGreaterThan(html.indexOf('Ver experiência'));
    expect(svg).toBeLessThan(html.indexOf('</a>'));
  });

  it('não renderiza ícone quando não há icon (UI-02)', async () => {
    expect(await render(base)).not.toContain('<svg');
  });

  it('abre em nova aba com rel="noopener" e o aviso visualmente oculto quando é externo (UI-03)', async () => {
    const html = await render({
      ...base,
      variant: 'ghost',
      label: 'GitHub',
      href: 'https://github.com/portillodev1',
      external: true,
    });
    const tag = openTag(html);
    expect(tag).toContain('target="_blank"');
    expect(tag).toContain('rel="noopener"');
    expect(html).toMatch(
      /<span class="visually-hidden"[^>]*>\s*\(abre em nova aba\)\s*<\/span>[\s\S]*<\/a>/,
    );
  });

  it('não abre em nova aba nem tem o aviso quando não é externo (UI-03)', async () => {
    const html = await render(base);
    expect(openTag(html)).not.toContain('target=');
    expect(html).not.toContain('(abre em nova aba)');
  });

  it('tem o atributo download quando download está ativo (UI-04)', async () => {
    const html = await render({
      ...base,
      variant: 'secondary',
      label: 'Baixar CV (PDF)',
      href: '/cv-gabriel-portillo.pdf',
      icon: 'download',
      download: true,
    });
    expect(openTag(html)).toMatch(/\sdownload(=""|\s|>)/);
  });

  it('não tem o atributo download quando download não está ativo (UI-04)', async () => {
    expect(openTag(await render(base))).not.toMatch(/\sdownload/);
  });

  it('aponta aria-describedby para o id recebido em describedBy (base do PROJ-12)', async () => {
    const html = await render({ ...base, variant: 'ghost', describedBy: 'projeto-1' });
    expect(openTag(html)).toContain('aria-describedby="projeto-1"');
  });

  it('não tem aria-describedby quando não há describedBy (base do PROJ-12)', async () => {
    expect(openTag(await render(base))).not.toContain('aria-describedby');
  });
});
