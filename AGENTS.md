# AGENTS.md — Diretrizes de Desenvolvimento (Portfólio Tormyze)

Siga estritamente todas as regras abaixo em qualquer geração, edição ou refatoração de código neste repositório:

---

## 1. Design System & Tipografia (Estrito)
- **NÃO altere `app/globals.css` nem `app/layout.tsx`** e **NÃO invente cores, fontes ou estilos fora do definido abaixo**.
- **Paleta Oficial (Tokens CSS & Classes Tailwind) definida em `app/globals.css`:**
  - `--bg-canvas` (`#F8FAFC` / `bg-canvas`): Fundo principal da página, Hero, Sobre e Contato.
  - `--bg-surface` (`#FFFFFF` / `bg-surface`): Superfície de cards e badges.
  - `--bg-dark` (`#0F172A` / `bg-dark` / `text-dark`): Tipografia principal, card escuro do Bento Grid e card final de Contato.
  - `--brand-primary` (`#2563EB` / `bg-royal` / `text-royal`): Seção Projetos, card central do Bento Grid, botões primários e cubos principais.
  - `--brand-support` (`#0691D4` / `bg-support` / `text-support`): Acentos HUD, ponto luminoso de status e cubos secundários.
  - `--brand-green` (`#19D700` / `bg-green` / `text-green`): Acentos e ações em verde.
- **Tipografia Oficial (configurada em `app/layout.tsx`):**
  - `font-display` (`--font-space-grotesk`, weights `600`, `700`): Títulos (`H1`, `H2`, `H3`), métricas grandes e nomes de projetos.
  - `font-sans` (`--font-inter`, weights `400`, `500`, `600`): Corpo de texto, descrições, botões e textos gerais.
  - `font-mono` (`--font-jetbrains-mono`, weights `500`, `600`): Badges HUD, tags técnicas e labels de código.
  - *(Nota: `geist` existe apenas como variável base do shadcn/ui — não use como fonte principal do portfólio).*

---

## 2. Classes Tailwind & Zero Valores Hard-Coded
- Escreva **todos os estilos diretamente em `className`** usando utilitários padrão do Tailwind CSS e os tokens semânticos acima (`bg-canvas`, `bg-surface`, `bg-dark`, `bg-royal`, `text-support`, `font-display`, `font-sans`, `font-mono`, `.bg-grid-radial`).
- **NÃO use valores hard-coded** de cores (ex: `bg-[#2563EB]`, `text-[#0F172A]`), fontes inline (`style={{ fontFamily: ... }}`) ou medidas arbitrárias desnecessárias quando houver equivalente nativo no Tailwind, como espaçamentos e posição.

---

## 3. Dependências & Bibliotecas
- **NÃO instale nenhuma biblioteca ou componente `shadcn/ui` antes de me perguntar e explicar claramente o motivo** da necessidade.

---

## 4. Localização de Novos Arquivos & Componentes
- **Sempre me pergunte onde salvar novos componentes ou arquivos** caso o caminho exato não tenha sido informado no prompt.

---

## 5. Código Limpo, Responsivo & Fiel ao Design
- Escreva código enxuto, legível, semântico e totalmente responsivo (mobile-first até desktop `max-w-[1200px]`).
- **NÃO invente** seções, textos, copy, animações ou elementos visuais que não estejam explicitamente estipulados no prompt ou no design do Figma.
- Mantenha componentes estáticos como **Server Components** por padrão; adicione `'use client'` apenas onde houver interatividade real (estado ou eventos).
- Toda seção deve ser full-width (w-full) com um container interno centralizado para manter todas as seções alinhadas verticalmente (estipulado no componente `layout/Container.tsx`).

---

## 6. Arquitetura de Pastas (Obrigatória)
Manteremos a estrutura básica do projeto abaixo:

```
portfolio/                 # Raiz do projeto
├── app/                   # Rotas do Next.js (layout.tsx, page.tsx, globals.css)
├── components/            # Peças pequenas (VoxelCube.tsx, ui/button.tsx)
├── layout/                # Estrutura global (Header.tsx, Footer.tsx)
├── sections/              # Seções da Home (Hero.tsx, ProjectsSection.tsx, AboutBento.tsx, ContactCTA.tsx)
├── lib/                   # Utilitários (utils.ts do shadcn)
└── public/                # Imagens e assets (public/images/...)
```

Caso seja necessário criar novos arquivos e você recomende criar/editar novas pastas para eles fora dessa arquitetura (ex: `types/` para interfaces TypeScript, `data/` para dados de API, etc), me pergunte e me explique o motivo antes de criá-las.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
