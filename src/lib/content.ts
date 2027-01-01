import { z } from 'zod';
import raw from '../content/content.json';

// Schema estrito de src/content/content.json (ADR-0002). Campo novo no JSON exige
// atualizar este schema; campo desconhecido ou fora do tipo derruba o build.

const text = z.string().min(1);
const optionalText = text.nullable();
const icon = z.enum(['arrow-right', 'arrow-up-right', 'download', 'mail']);

const action = z.strictObject({
  label: text,
  href: text,
  estilo: z.enum(['primary', 'secondary', 'ghost']),
  icone: icon.optional(),
  download: z.boolean().optional(),
});

const delivery = z.strictObject({
  metrica: optionalText,
  titulo: text,
  problema: optionalText,
  acao: text,
  resultado: text,
});

const company = z.strictObject({
  empresa: text,
  cargo: text,
  periodo: text,
  modelo: text,
  contexto: optionalText,
  entregas: z.array(delivery).min(1),
  tambem: optionalText,
});

const project = z.strictObject({
  nome: text,
  status: optionalText,
  descricao: text,
  stack: z.array(text),
  github: z.url(),
  demo: z.url().nullable(),
});

const section = { rotulo: text, titulo: text };

export const contentSchema = z.strictObject({
  _fonte: text,
  pessoa: z.strictObject({
    nome: text,
    wordmark: text,
    cargo: text,
    local: text,
    disponibilidade: text,
    email: z.email(),
    linkedin: z.url(),
    github: z.url(),
    cv_pdf: z.string().startsWith('/'),
    foto_alt: text,
  }),
  hero: z.strictObject({
    h1: text,
    posicionamento: text,
    acoes: z.array(action).min(1),
    destaques: z.array(z.strictObject({ valor: text, descricao: text, fonte: text })).min(1),
  }),
  sobre: z.strictObject({
    ...section,
    bio: text,
    formacao: z.array(z.strictObject({ curso: text, quando: text })).min(1),
    stack: z
      .record(text, z.array(text).min(1))
      .refine((grupos) => Object.keys(grupos).length > 0, 'precisa de ao menos 1 grupo'),
  }),
  experiencia: z.strictObject({
    ...section,
    descricao: text,
    empresas: z.array(company).min(1),
  }),
  projetos: z.strictObject({ ...section, descricao: text, itens: z.array(project) }),
  contato: z.strictObject({ ...section, descricao: text }),
  rodape: z.strictObject({ assinatura: text }),
  ui: z.strictObject({
    pular: text,
    nav_rotulo: text,
    nav: z.array(z.strictObject({ label: text, href: text })).min(1),
    cv_curto: text,
    cv_longo: text,
    tema_escuro: text,
    tema_claro: text,
    menu_abrir: text,
    menu_fechar: text,
    nova_aba: text,
    rodape: z.strictObject({ github: text, linkedin: text, email: text }),
    entrega: z.strictObject({ problema: text, acao: text, resultado: text }),
    projeto: z.strictObject({ github: text, demo: text }),
    contato: z.strictObject({ email: text }),
  }),
});

export type Content = z.infer<typeof contentSchema>;

/** Valida o conteúdo; lança erro com o caminho de cada campo inválido. */
export function parseContent(input: unknown): Content {
  const result = contentSchema.safeParse(input);
  if (result.success) return result.data;
  const problems = result.error.issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join('.') : '(raiz)';
    return `  - ${path}: ${issue.message}`;
  });
  throw new Error(`content.json inválido:\n${problems.join('\n')}`);
}

export const content: Content = parseContent(raw);
