# ROADMAP

Uma feature por vez, cada uma com `spec.md` em `.specs/features/<slug>/`. Design de cada
parte em `docs/design/` (abra só o arquivo da feature).

| # | Feature (slug) | Entrega | Design | Status |
|---|---|---|---|---|
| F0 | `bootstrap` | Esqueleto Astro + Node, tokens, schema de conteúdo, health, gates, CI | — | Concluída (validada) |
| F1 | `fundacao-ui` | Ícones Feather, Button, IconButton, NavLink, Tag, SectionHeader; NavBar com tema e menu mobile; Footer | `components-actions.md`, `components-blocks.md` | Concluída (validada) |
| F2 | `hero` | Selo de disponibilidade, h1, posicionamento, CTAs, 3 métricas, foto (placeholder), entrada em cascata | `sections-theme-motion.md` | Concluída (validada) |
| F3 | `sobre` | Bio, formação, stack em 2 grupos | `sections-theme-motion.md` | Concluída (validada) |
| F4 | `experiencia` | ExperienceEntry e DeliveryItem para N empresas e N entregas | `components-blocks.md` | Concluída (validada) |
| F5 | `projetos` | ProjectCard e grade para 0..N projetos | `components-blocks.md` | Concluída (validada) |
| F6 | `contato` | E-mail, botões de contato | `sections-theme-motion.md` | Concluída (validada) |
| F7 | `polimento` | NavLink ativo no scroll, reveal das seções, reduced motion, sem JS, SEO (meta, OG, sitemap), orçamento de performance | `sections-theme-motion.md`, `content-a11y.md` | Pendente |
| F8 | `publicacao` | Host e domínio (ADR), PDF final do CV, foto, deploy | `content-a11y.md` | Bloqueada: pendências do dono |

## Pendências do dono (bloqueiam F8, não as outras)
- Domínio e URL final.
- Nome final do PDF do CV (hoje `cv_pdf` é provisório).
- Foto 4:5, mínimo 640×800px, WebP ou AVIF.
- Versão em inglês: fora do escopo atual.
