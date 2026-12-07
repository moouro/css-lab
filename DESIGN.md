# DESIGN.md — Padrão de Design Engineering (CSS Lab)

Regras concretas de UI, motion, mobile-native e texto para o **CSS Lab** (`https://css.mouro.dev`).
Antes de criar ou alterar qualquer componente visual, consulte este arquivo e `design-system/css-lab/MASTER.md`.

---

## Surfaces & Depth

- **Identidade:** Workspace 2-Pane estilo app nativo (referência Super Notes / macOS) — hierarquia física em **3 níveis de superfície fosca**:
  - **Escuro:** Canvas `#141619`, Sidebar elevada `#1b1e23`, Card ativo / Hover `#252931`, Popover `#20242c`.
  - **Claro:** Canvas `#fcfcfb`, Sidebar elevada `#f3f3f1`, Card ativo / Hover `#e8e8e4`, Popover `#ffffff`.
- **Bordas & Raios:** bordas hairline (`rgb(24 24 27 / 0.09)` no claro / `rgb(255 255 255 / 0.08)` no escuro); raios `6px` (chips, botões pequenos), `12px` (cards, inputs, popovers, FAQ), `16px` (painéis largos, modais).
- **Layout 2-Pane + TOC largo:** Sidebar esquerda fixa (`17.5rem`, recolhível nos guias com persistência em `localStorage`) com filtro rápido inline + Canvas de leitura amplo com barra superior (`Recolher sidebar` + menu popover nativo `•••`) e breadcrumb discreto na base; TOC à direita visível apenas em `> 1280px`.
- **Acessibilidade de materiais (`apple-design`):** `@media (prefers-reduced-transparency: reduce)` remove blur e eleva a opacidade do header.
- **Contenção de scroll:** toda região rolável interna (`.home-sidebar`, `.sidebar-scroll-area`, `.toc-sticky`, `.mobile-collection-content`, `.mobile-drawer`, `#pagefind-container`) usa `overscroll-behavior: contain`.

## Color & Theme

- **Paridade Light/Dark nativa:** tokens em `src/styles/tokens.css` usando `light-dark()`.
- **Acento único (CSS oficial):** `rebeccapurple` (`#663399` no claro / `#a78bfa` no escuro) em emblema, grupos da sidebar, underline da aba ativa, foco e scroll-spy.
- **Chrome do navegador:** `<meta name="theme-color">` com pares separados para `(prefers-color-scheme: light)` (`#fcfcfb`) e `(prefers-color-scheme: dark)` (`#141619`).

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
