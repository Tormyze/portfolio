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