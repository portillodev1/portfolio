import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import IconButton from '../../../src/components/IconButton.astro';

async function render(props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(IconButton, { props });
}

const openTag = (html: string) => {
  const tag = html.match(/<button\b[^>]*>/)?.[0];
  if (!tag) throw new Error(`sem <button> em: ${html}`);
  return tag;
};

describe('IconButton', () => {
  it('é um <button type="button"> com nome acessível igual ao label (UI-05)', async () => {
    const html = await render({ label: 'Abrir menu', icon: 'menu' });
    const tag = openTag(html);
    expect(tag).toContain('type="button"');
    expect(tag).toContain('aria-label="Abrir menu"');
  });

  it('mostra o ícone e, com iconAlt, também o ícone alternativo, ambos aria-hidden (UI-05)', async () => {
    const single = await render({ label: 'Abrir menu', icon: 'menu' });
    expect(single.match(/<svg\b[^>]*aria-hidden="true"/g)).toHaveLength(1);
    const pair = await render({ label: 'Abrir menu', icon: 'menu', iconAlt: 'x' });
    expect(pair.match(/<svg\b[^>]*aria-hidden="true"/g)).toHaveLength(2);
  });

  it('repassa id, aria-*, data-* e class para o botão (UI-05)', async () => {
    const tag = openTag(
      await render({
        label: 'Abrir menu',
        icon: 'menu',
        iconAlt: 'x',
        id: 'menu-toggle',
        'aria-expanded': 'false',
        'aria-controls': 'menu-mobile',
        'aria-pressed': 'false',
        'data-open-label': 'Abrir menu',
        class: 'js-only',
      }),
    );
    expect(tag).toContain('id="menu-toggle"');
    expect(tag).toContain('aria-expanded="false"');
    expect(tag).toContain('aria-controls="menu-mobile"');
    expect(tag).toContain('aria-pressed="false"');
    expect(tag).toContain('data-open-label="Abrir menu"');
    expect(tag).toMatch(/class="[^"]*\bjs-only\b/);
  });
});
