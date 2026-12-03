import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ProjectCard from '../../../src/components/ProjectCard.astro';

async function render(projeto: Record<string, unknown>, index = 0) {
  const container = await AstroContainer.create();
  return container.renderToString(ProjectCard, { props: { projeto, index } });
}

const strip = (html: string) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Elementos `tag` com atributos, classes e texto, na ordem do HTML. */
function elements(html: string, tag: string) {
  return [...html.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`, 'g'))].map(
    ({ 1: attrs, 2: inner, index }) => ({
      attrs: attrs!,
      classes: (attrs!.match(/class="([^"]*)"/)?.[1] ?? '').split(/\s+/),
      text: strip(inner!),
      inner: inner!,
      at: index!,
    }),
  );
}

const attr = (attrs: string, name: string) => attrs.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

// Traçado do ícone arrow-up-right (Feather).
const ARROW_UP_RIGHT = 'points="7 7 17 7 17 17"';

const base = {
  nome: 'payments',
  status: 'Em desenvolvimento',
  descricao: 'Gateway de pagamentos orientado a eventos em .NET.',
  stack: ['C#', '.NET 10', 'Kafka'],
  github: 'https://github.com/portillodev1/payments',
  demo: 'https://payments.example.dev',
};

describe('ProjectCard', () => {
  it('é um article com um único h3 .t-display-m com o nome (PROJ-03)', async () => {
    const html = await render(base);
    expect(html).toMatch(/^\s*<article\b/);
    expect(html.match(/<h3\b/g)).toHaveLength(1);
    const [h3] = elements(html, 'h3');
    expect(h3!.text).toBe('payments');
    expect(h3!.classes).toContain('t-display-m');
  });

  it('mostra a Tag status com o texto de status antes do h3 (PROJ-04)', async () => {
    const html = await render(base);
    const tag = elements(html, 'span').find((el) => el.classes.includes('tag'));
    expect(tag!.classes).toContain('status');
    // A Tag é o primeiro elemento do card e o único texto antes do h3.
    expect(strip(html.slice(0, tag!.at))).toBe('');
    expect(strip(html.slice(tag!.at, html.indexOf('<h3')))).toBe('Em desenvolvimento');
  });

  it('não tem Tag status quando status é null (PROJ-05)', async () => {
    const html = await render({ ...base, status: null });
    const tags = elements(html, 'span').filter((el) => el.classes.includes('tag'));
    expect(tags.some((el) => el.classes.includes('status'))).toBe(false);
    expect(html).not.toContain('Em desenvolvimento');
  });

  it('mostra a descrição em .t-body-m depois do h3 (PROJ-06)', async () => {
    const html = await render(base);
    const descricao = elements(html, 'p').find((el) => el.text === base.descricao);
    expect(descricao?.classes).toContain('t-body-m');
    expect(descricao!.at).toBeGreaterThan(html.indexOf('</h3>'));
  });

  it('lista a stack num ul, um li com Tag stack por item, na ordem do JSON, depois da descrição (PROJ-07)', async () => {
    const html = await render(base);
    const uls = elements(html, 'ul');
    expect(uls).toHaveLength(1);
    const items = elements(uls[0]!.inner, 'li');
    expect(items.map((li) => li.text)).toEqual(['C#', '.NET 10', 'Kafka']);
    for (const li of items) {
      const [tag] = elements(li.inner, 'span');
      expect(tag!.classes).toEqual(expect.arrayContaining(['tag', 'stack']));
    }
    expect(uls[0]!.at).toBeGreaterThan(html.indexOf(base.descricao));
  });

  it('não tem ul de stack quando stack é vazio (PROJ-08)', async () => {
    const html = await render({ ...base, stack: [] });
    expect(html).not.toMatch(/<ul\b/);
  });

  it('tem o link Ghost do GitHub, externo, com seta e aviso de nova aba, depois da stack (PROJ-09)', async () => {
    const html = await render(base);
    const [github] = elements(html, 'a');
    expect(strip(github!.inner)).toBe('Ver código no GitHub (abre em nova aba)');
    expect(attr(github!.attrs, 'href')).toBe(base.github);
    expect(github!.classes).toContain('ghost');
    expect(attr(github!.attrs, 'target')).toBe('_blank');
    expect(attr(github!.attrs, 'rel')).toBe('noopener');
    expect(github!.inner).toMatch(/<span class="visually-hidden"[^>]*>\s*\(abre em nova aba\)/);
    expect(github!.inner).toContain(ARROW_UP_RIGHT);
    expect(github!.at).toBeGreaterThan(html.indexOf('</ul>'));
  });

  it('tem o link Ghost de demo depois do GitHub, com os mesmos atributos (PROJ-10)', async () => {
    const html = await render(base);
    const links = elements(html, 'a');
    expect(links).toHaveLength(2);
    const demo = links[1]!;
    expect(strip(demo.inner)).toBe('Ver demo (abre em nova aba)');
    expect(attr(demo.attrs, 'href')).toBe(base.demo);
    expect(demo.classes).toContain('ghost');
    expect(attr(demo.attrs, 'target')).toBe('_blank');
    expect(attr(demo.attrs, 'rel')).toBe('noopener');
    expect(demo.inner).toMatch(/<span class="visually-hidden"[^>]*>\s*\(abre em nova aba\)/);
    expect(demo.inner).toContain(ARROW_UP_RIGHT);
  });

  it('não tem o link de demo quando demo é null (PROJ-11)', async () => {
    const html = await render({ ...base, demo: null });
    const links = elements(html, 'a');
    expect(links).toHaveLength(1);
    expect(attr(links[0]!.attrs, 'href')).toBe(base.github);
    expect(html).not.toContain('Ver demo');
  });

  it.each([
    [0, 'projeto-1'],
    [2, 'projeto-3'],
  ])(
    'com index %i, o h3 tem id "%s" e os dois links apontam aria-describedby para ele (PROJ-12)',
    async (index, id) => {
      const html = await render(base, index);
      const [h3] = elements(html, 'h3');
      expect(attr(h3!.attrs, 'id')).toBe(id);
      const links = elements(html, 'a');
      expect(links.map((a) => attr(a.attrs, 'aria-describedby'))).toEqual([id, id]);
    },
  );
});
