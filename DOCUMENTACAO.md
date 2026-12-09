# Documentação Técnica do Projeto — CSS Lab

**Produção:** <https://css.mouro.dev>  
**Repositório:** `moouro/css-lab` (branch `main`, commits assinados via SSH Ed25519)  
**Último commit publicado:** `ea4d294`

---

## 1. Visão Geral

O **CSS Lab** é uma plataforma estática de estudo e consulta rápida de CSS moderno e composição de layout, estruturada como um **workspace de leitura em 2 painéis** sem frameworks de runtime no cliente (sem React). Faz parte da trilha web integrada com os guias de **HTML** (<https://html.mouro.dev>) e **JavaScript** (<https://js.mouro.dev>).

Atualmente o build gera **101 páginas estáticas**, com **90 páginas** (`4.249` palavras) indexadas na busca local via Pagefind.

---

## 2. Stack e Infraestrutura

- **Framework:** Astro `7.4.12` (`output: "static"` SSG) com transições SPA via `<ClientRouter />`.
- **Estilização:** Tailwind CSS v4 (`@tailwindcss/vite`) com Cascade Layers (`@layer theme, base, primitives, components, utilities`), design tokens com `light-dark()` e as 13 primitivas do *Every Layout*.
- **Tipografia (100% self-hosted):** `@fontsource/ibm-plex-sans` (400–700) e `@fontsource-variable/jetbrains-mono`.
- **Busca Estática:** Pagefind `1.6.0` (`pt-br`), executado no `postbuild` e copiado para `public/pagefind`.
- **Deploy & Hospedagem:** Cloudflare Workers Static Assets (`wrangler.jsonc`), domínio customizado `css.mouro.dev`, com `404-page` e `auto-trailing-slash`.
- **Segurança & Cache (`public/_headers` e `src/layouts/BaseLayout.astro`):**
  - CSP estrito com `font-src 'self' data:;`, `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' data: https://static.cloudflareinsights.com;`, `object-src 'none'`, `frame-ancestors 'none'`.
  - Cache imutável de 1 ano para `/_astro/*` e revalidação de 1 hora para `/pagefind/*`.
  - Zero tracking de terceiros e zero CDNs externos.

---

## 3. Evolução da Arquitetura e Interface

### 3.1. Identidade Visual & Ergonomia (3 Superfícies + `rebeccapurple`)
- **Paleta ergonômica (`src/styles/tokens.css`):** evita `#000000` e `#ffffff` puros para reduzir fadiga visual em leitura longa:
  - **Modo Escuro:** Canvas `#141619`, Sidebar elevada `#1b1e23`, Card ativo / Hover `#252931`, Popover `#20242c`, texto principal `#eceef2`.
  - **Modo Claro:** Canvas `#fcfcfb`, Sidebar elevada `#f3f3f1`, Card ativo / Hover `#e8e8e4`, Popover `#ffffff`, texto principal `#18181b`.
- **Acento oficial do CSS:** `rebeccapurple` (`#663399` no claro / `#a78bfa` no escuro), usado no emblema quadrado `CSS`, no seletor de trilha ativo, nos grupos da sidebar, no underline da subnav, no foco e no scroll-spy.
- **Documentação viva de design:** regras consolidadas em [`DESIGN.md`](DESIGN.md) e [`GEMINI.md`](GEMINI.md).

### 3.2. Header em 2 Faixas & Navegação Cross-Track (`src/components/global/Header.astro`)
- **Faixa 1 (Topo):** emblema `CSS` + marca `CSS Lab`, seletor segmentado de trilha `[HTML | CSS | JS]` apontando para `html.mouro.dev`, `css.mouro.dev` (`aria-current="page"`) e `js.mouro.dev`, botão centralizado de busca rápida (`⌘K` / `/`), alternador de tema (`ThemeToggle.astro`) e link do GitHub em formato icon-only.
- **Faixa 2 (Subnav horizontal):** abas diretas sem dropdowns (*Documentação*, *Laboratórios*, *Componentes*, *Snippets*, *Cheatsheets*, *Projetos* e *FAQ*), com scroll horizontal interno no mobile.
- **Menu Mobile (`<dialog closedby="any">`):** drawer com animação nativa via `@starting-style` e curva `--ease-drawer`, seção **Trilha Web**, links para `/projetos` e `/faq`, e rodapé com link discreto para `mouro.dev`.

### 3.3. Workspace 2-Pane nos Guias (`src/layouts/DocLayout.astro`)
- **Painel 1 (Sidebar elevada, `17.5rem`):** filtro rápido inline (`#doc-sidebar-filter`, insensível a acentos, com estado vazio), lista numerada em card arredondado no item ativo, `#tags` e utilitários (*Projetos*, *FAQ*, *Atalhos ⌘K*).
- **Painel 2 (Canvas de leitura):**
  - Barra superior com botão **Recolher/Expandir sidebar** (`#doc-sidebar-toggle`, persistido em `localStorage`) e menu popover nativo `•••` (`popover="auto"`, posicionado via `@supports (position-area: block-end)`) com ações para *Marcar como Dominado*, *Salvar nos Favoritos*, *Copiar link da página* e *Imprimir / Salvar PDF*.
  - **Sumário lateral direito ("Nesta página"):** exibido em telas largas (`> 1280px`), com Scroll-Spy via `scroll-target-group: auto` (`:is(:target-current, .target-current)`) e fallback `IntersectionObserver` + `rAF`, sem salto involuntário de rolagem.
  - **Paginação sequencial** (*Anterior / Próximo Guia*) e barra discreta de breadcrumb na base.

### 3.4. Home Docs-First & Demo ao Vivo (`src/pages/index.astro`, `src/components/home/HeroLabDemo.astro`)
- Sidebar elevada fixa à esquerda com filtro rápido inline (`#home-sidebar-filter`).
- Hero editorial alinhado à esquerda com CTA **Começar pelos fundamentos** (`/flexbox-lab/fundamentals`) e gatilho de busca.
- Seções dinâmicas alimentadas por `localStorage`: **Continuar estudando** (`css-lab-recent`), **Guias salvos** (`css-lab-bookmarks`) e barra de progresso por pilar (`css-lab-mastered`).
- **Cards dos 9 Pilares** em 2 colunas hairline + **HeroLabDemo** (teste interativo de `@container` com presets `300px`, `460px` e `100%`) + **FAQ resumido** + **Lista das 13 Primitivas**.

---

## 4. Conteúdo, Páginas e Recursos Implementados

### 4.1. Os 9 Hubs de Documentação (`src/pages/*/index.astro` + `src/styles/hubs.css`)
- `/every-layout` — 13 primitivas de layout intrínseco
- `/css-moderno` — 11 tópicos (Nesting, Cascade Layers, `:has()`, Container Queries, `light-dark()`, etc.)
- `/grid-lab` — 7 tópicos (de `minmax()`/`auto-fill` a `subgrid`)
- `/flexbox-lab` — 6 tópicos (fundamentos, `flex-shorthand`, alinhamento e padrões)
- `/container-query-lab` — 5 tópicos (`size`, `style`, unidades `cqi/cqw` e padrões reais)
- `/components` — 10 guias com HTML semântico (`<dialog>`, `<details>`, `popover`)
- `/snippets` — 25 receitas copiáveis organizadas por categoria
- `/cheatsheets` — 6 guias condensados prontos para leitura e impressão A4
- `/design-tokens` — 5 guias de arquitetura de tokens

### 4.2. Novas Páginas da Trilha (`src/pages/projetos.astro` e `src/pages/faq.astro`)
- **`/projetos`:**
  - Card destacado **Projeto Contínuo — Etapa 2 de 3: Arquitetura Visual CSS** para estilizar o *Gerenciador de Leituras* iniciado em `https://html.mouro.dev/projetos`, com avanço para `https://js.mouro.dev/projetos`.
  - **5 desafios práticos sem frameworks pesados:** Dashboard Bento com `subgrid` e `auto-fill`; Card modular com `@container`; Sistema de tokens em `oklch()` com `light-dark()`; Formulário resiliente com `:has()` e `:user-invalid`; Layout editorial com primitivas do *Every Layout*.
- **`/faq`:**
  - Página estruturada respondendo **Por que dominar CSS moderno na era da IA?** em 3 blocos com accordions `<details>` acessíveis (`::details-content`): quebras comuns de CSS gerado às cegas (`position: absolute`, alturas fixas, breakpoints arbitrários), diferença entre colar snippets e dominar cascata/layout, e depuração prática no DevTools.

### 4.3. Recursos Transversais de UX
- **Busca Global (`src/components/global/CommandPalette.astro`):** atalho `⌘K` / `Ctrl+K` / `/`, modal `<dialog>` sem atraso de animação, carregamento sob demanda do Pagefind e filtro por seção.
- **Copiar Código Global (`src/components/ui/CodeCopyEnhancer.astro`):** injeta botão de cópia (`command="--copy"` + fallback `click`) e status `role="status"` em todos os blocos `<pre>`.
- **Playgrounds Interativos (`src/components/content/Playground.astro`):** controle de largura (`320px`, `640px`, `100%`), `resize: horizontal` e leitura ao vivo em `px` via `ResizeObserver`.
- **Inspetor de Layout (`src/components/ui/LayoutInspector.astro`):** atalho `Shift+L` para visualizar contornos das primitivas na tela.
- **Mobile-Native (`src/styles/global.css`):** `touch-action: manipulation`, prevenção de zoom em inputs no iOS (`16px` em `pointer: coarse`), `safe-area-inset-*`, `overscroll-behavior: contain` e `:hover` isolado dentro de `@media (hover: hover) and (pointer: fine)`.

---

## 5. Skills Aplicadas

- **Design & Motion:** `emil-design-eng`, `apple-design`, `improve-animations`, `remove-animations`, `mobile-native`, `break-ui`, `learn-taste`, `ui-styling`, `ui-ux-pro-max`.
- **Plataforma Web & Conteúdo:** `modern-web-guidance` (`copy-button`, `scrollspy`, `accordion`, `navbar`, `viewport-aware-dropdowns`), `human-writing`.
- **Validação & Deploy:** `chrome-devtools` (auditorias Desktop `1440×900` / `1280×800` e Mobile `375×812`) e `cloudflare`.

---

## 6. Histórico Recente de Commits (`main`)

| Commit | Resumo |
| --- | --- |
| `ea4d294` | Workspace 2-pane estilo Super Notes com 3 superfícies foscas, filtro inline e popover nativo `•••` |
| `5291503` | Seletor de trilha `[HTML \| CSS \| JS]` no header e criação das páginas `/projetos` e `/faq` |
| `0ef53a3` | Redesign Docs-First ergonômico com `rebeccapurple`, Header em 2 faixas e sidebar na Home |
| `15a0590` | Home de documentação guiada, revisão `/human-writing` nos 9 Hubs e ajuste de CSP para `ClientRouter` |
| `770897b` | Diretrizes `emil-design-eng`, `mobile-native`, `HeroLabDemo.astro` e criação do `DESIGN.md` |
| `bbf6006` | Correção de scroll no TOC (`keepTocLinkVisible`) e renderização de objetos no `Checklist.astro` |
| `01d5b98` | Criação do `GEMINI.md` (memória técnica permanente) |
| `9f7e18b` | Scroll-spy no TOC lateral direito com `scroll-target-group: auto` e fallback |
| `c43f378` | Fase 2 Mintlify Docs, `hubs.css` unificado, `MasteryButton` e `Continuar estudando` |
| `2e2bf76` | Botão global de copiar código (`CodeCopyEnhancer`) e atalho `/` na busca |
| `2d09995` | Correções de auditoria ao vivo (CSP de fontes, `PropsTable`, `ThemeToggle`, `Pagefind` ignore) |
