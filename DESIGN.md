# DESIGN.md — Padrão de Design Engineering (CSS Lab)

Regras concretas de UI, motion, mobile-native e texto para o **CSS Lab** (`https://css.mouro.dev`).
Antes de criar ou alterar qualquer componente visual, consulte este arquivo e `design-system/css-lab/MASTER.md`.

---

## Surfaces & Depth

- **Identidade:** Plataforma de estudos com superfícies foscas em camadas (referência visual de superfícies: Woday / Monera) e workspace 2-Pane nos guias — hierarquia física em **3 níveis**:
  - **Claro (padrão estrito):** Base recuada `--color-shell-bg` (`#f3f3f1`), Folha principal `--color-sheet-bg` / `--color-bg` (`#fcfcfb`), Card elevado `--color-surface` (`#ffffff`), Card ativo / Hover `#e8e8e4`, Popover `#ffffff`.
  - **Escuro (apenas via alternador):** Base recuada `--color-shell-bg` (`#101215`), Folha principal `--color-sheet-bg` / `--color-bg` (`#141619`), Card elevado / Sidebar guias `#1b1e23`, Card ativo / Hover `#252931`, Popover `#20242c`.
- **Bordas & Raios:** bordas hairline (`rgb(24 24 27 / 0.09)` no claro / `rgb(255 255 255 / 0.08)` no escuro); raios `6px` (chips, botões pequenos), `12px` (cards, inputs, popovers, FAQ), `16px` (folha principal, painéis largos, modais).
- **Layout 2-Pane + TOC largo:** Nos guias (`DocLayout`), sidebar esquerda fixa (`17.5rem`, recolhível com persistência em `localStorage`) com filtro rápido inline + Canvas amplo com barra superior (`Recolher sidebar` + popover `•••`) e TOC à direita em `> 1280px`.
- **Dashboard da Home:** Sidebar calma sobre a base recuada (`--color-shell-bg`, grupos em *sentence case*, item ativo com pílula `--color-surface-active` e ponto circular `rebeccapurple`) + folha principal elevada (`--color-sheet-bg`, `border-radius: 16px`, borda hairline `1px`), faixa de visão geral com 4 KPIs reais em `tabular-nums`, cartões persistentes *"Continuar estudando"* e *"Guias salvos"* com estados vazios honestos, grade `3×3` dos 9 pilares com progresso real contínuo e `HeroLabDemo`/FAQ integrados sem *eyebrows* acima de títulos.
- **Acessibilidade de materiais:** `@media (prefers-reduced-transparency: reduce)` remove blur e eleva a opacidade do header (`--color-header-bg` em `0.98`).
- **Contenção de scroll:** toda região rolável interna (`.home-sidebar`, `.sidebar-scroll-area`, `.toc-sticky`, `.mobile-collection-content`, `.mobile-drawer`, `#pagefind-container`) usa `overscroll-behavior: contain`.

## Color & Theme

- **Claro como padrão estrito:** `color-scheme: light` na raiz e `<meta name="color-scheme" content="light" />`; modo escuro (`#141619`) ativado apenas pelo alternador (`localStorage: css-lab-theme`), nunca automaticamente via `prefers-color-scheme`. Paridade nativa preservada via `light-dark()` em `src/styles/tokens.css`.
- **Acento único (CSS oficial):** `rebeccapurple` (`#663399` no claro / `#a78bfa` no escuro) em emblema, estados ativos, barras de progresso, CTA primário, foco, `caret-color` e scroll-spy. Sem segundo acento vivo.
- **Chrome do navegador:** `<meta name="theme-color" content="#fcfcfb">` dinâmico atualizado pelo script anti-FOUC e por `ThemeToggle.astro` (`#fcfcfb` no claro / `#141619` no escuro).

## Typography & Iconography

- **Fontes 100% self-hosted:** `IBM Plex Sans` (400–700) para interface/leitura e `JetBrains Mono` (variable) para código e metadados. Nunca adicionar CDNs externos (mantém CSP `font-src 'self' data:;`).
- **Ícones:** apenas SVG inline centralizado em `src/components/ui/UiIcon.astro` (`stroke-width="1.75"`, `aria-hidden="true"`). Sem emojis na UI.

## Motion

- **Curvas (`src/styles/tokens.css`):**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` para entradas, hovers e respostas diretas.
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` para drawers e sheets.
  - Nunca usar `ease-in` em controles de UI (passa sensação lenta).
- **Durações:** `--duration-fast: 150ms`, `--duration-normal: 200ms`, `--duration-slow: 320ms`. Transições de UI ficam abaixo de `300ms`.
- **Origem e escala:** popovers e dropdowns (`.dropdown-menu`) animam a partir do gatilho (`transform-origin: top left`, `scale(0.96) translateY(-4px)` -> `scale(1) translateY(0)` em `180ms`). Nunca animar a partir de `scale(0)`.
- **Mobile Drawer (`@starting-style`):** `.mobile-drawer` entra e sai com `translateX(100%)` -> `translateX(0)` em `320ms var(--ease-drawer)` (`transition-behavior: allow-discrete`), sem JavaScript de animação.
- **Feedback tátil:** controles clicáveis (`button:not(:disabled):active`, `[role="button"]:active`) respondem com `transform: scale(0.97)` em `120ms`. Botão de copiar código anima a troca de ícone (`scale(0.75)` -> `1` em `160ms var(--ease-out)`).
- **Propriedades explícitas:** nunca usar `transition: all`. Animar apenas propriedades específicas (`opacity`, `transform`, `color`, `background-color`, `border-color`, `box-shadow`).
- **Ações disparadas por teclado nunca animam:** `CommandPalette.astro` (`⌘K` / `/`) abre e fecha instantaneamente, sem atraso de transição.

## Mobile-Native

- **Viewport:** `width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content`.
- **Safe areas:** `.site-header` usa `padding-block-start: env(safe-area-inset-top, 0px)` e `.mobile-drawer-content` respeita `env(safe-area-inset-bottom)`.
- **Piso de toque (`src/styles/global.css`):**
  - `-webkit-tap-highlight-color: transparent` e `-webkit-text-size-adjust: 100%` em `html`.
  - `touch-action: manipulation` em `button, a, [role="button"]`.
  - `user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;` em botões.
  - `@media (pointer: coarse) { input, textarea, select { font-size: 16px; } }` para evitar zoom automático no iOS.
- **Hover isolado:** toda regra `:hover` fica dentro de `@media (hover: hover) and (pointer: fine)` para eliminar *sticky hover* em telas touch.

## Copy & Autoria

- **Tom:** técnico, direto, escrito de desenvolvedor para desenvolvedor (`human-writing`). Preferir dados concretos (ex.: "9 pilares · 13 primitivas · 88 guias") a adjetivos vazios ("robusto", "inovador", "em milissegundos").
- **Posicionamento:** referência pública de CSS moderno que também funciona como vitrine técnica do autor.
- **Assinatura discreta:** link `mouro.dev ↗` apenas no rodapé (`Footer.astro`) e no rodapé do menu mobile (`Header.astro`), mantendo a barra superior limpa.
