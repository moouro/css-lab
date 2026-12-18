# DESIGN.md — CSS Lab

Direção de design deste site e da família de trilhas de estudo da qual ele faz parte. Este arquivo é a autoridade de direção visual, componentes e acessibilidade. Skills executam dentro dele; nenhuma skill redefine o que está aqui.

## Família e identidade

Três trilhas irmãs compartilham o mesmo esqueleto: rail lateral, seletor de trilha, busca com Ctrl/⌘K, progresso salvo no navegador, backup secundário e os mesmos neutros. O que muda entre elas é a paleta semântica, que nomeia o papel de cada tecnologia, não a cor do logo:

- **HTML — argila, estrutura.**
- **CSS — violeta, composição.** Acento `rebeccapurple` `#663399` no tema claro e `#a78bfa` no tema escuro.
- **JS — ciano elétrico, execução.**

O acento aparece só em ação principal, estado ativo, progresso, foco e identidade da trilha. Números, breadcrumbs, selos decorativos e metadados ficam em neutros. Status usa cor própria de status, nunca o acento.

## Estrutura

- Rail lateral é o esqueleto: identidade da trilha, seletor HTML/CSS/JS, busca, os pilares com progresso, referência e, no rodapé, tema e backup. Não existe header superior competindo com o rail.
- Home é um painel de estudo, não uma landing: continuar de onde parou com progresso real, números reais do navegador, pilares com progresso por pilar, guias salvos e recentes. Sem gamificação inventada; estado vazio honesto.
- Guia tem coluna de leitura com largura estável do início ao fim e sumário fixo (sticky) que não some na rolagem. Em páginas que não são guia, o sumário se chama pelo que é: nesta página, seções da folha, perguntas.
- Backup do progresso é secundário: botões discretos, sem cor de destaque, nunca competindo com o conteúdo.

## Temas

Claro é o padrão. Escuro existe por alternador persistido e nunca entra sozinho pela preferência do sistema. Os dois temas usam os mesmos neutros da família; o acento clareia no escuro para manter contraste. Sem flash de tema errado ao recarregar.

## Componentes de ensino

- **Playground:** código e preview lado a lado no desktop, empilhados no celular, sem rolagem horizontal permanente e sem linha cortada.
- **Comparativo:** jeito comum contra jeito moderno, com cor de status nos cabeçalhos e nota de impacto curta.
- **Suporte nos navegadores:** selo de status e versões mínimas por navegador, legível sem depender só de cor. Recurso que ainda não é Baseline entra marcado como chegando agora, com fallback.
- **Marcar como dominado:** ação clara no fim da leitura, com estado pressionado acessível e navegação anterior/próxima.
- Código longo quebra linha ou rola de forma discreta dentro do painel; a página nunca rola na horizontal.

## Acessibilidade como critério de aprovação

Uma tela só está pronta quando passa nisto:

- Link de salto para o conteúdo como primeiro foco, foco visível em tudo que é interativo.
- Teclado completo: busca abre com Ctrl/⌘K, Esc fecha e devolve o foco, acordeões e pilares operam por teclado, sair de diálogo ou popover devolve o foco para lugar previsível e visível.
- Contraste de texto comum e pequeno confortável nos dois temas, medido, não estimado.
- Nome acessível em todo controle; texto visível e aria-labels em português natural.
- Movimento respeita `prefers-reduced-motion`; entrada e saída de diálogo e popover sem prender foco.
- Larguras 360, 390, 768 e 1280 sem rolagem horizontal da página e sem conteúdo cortado.

## Texto

Português direto e prático, escrito para quem está aprendendo. Termos técnicos consagrados ficam em inglês quando são o nome da coisa, com explicação natural ao redor. Nome de seção em português: folha de consulta, perguntas frequentes, projetos. Todo texto visível novo ou alterado passa pela revisão de escrita humanizada antes de entrar. Texto de guia só muda com aprovação explícita do conteúdo.

## Uma autoridade por decisão

- Direção visual e componentes: este arquivo.
- Revisão crítica: impeccable, só apontando desvio desta direção.
- Movimento e interação: emil-design-eng e animate, apenas onde houver transição ou estado.
- Acessibilidade e padrões web: modern-web-guidance e web-design-guidelines.
- Responsivo: mobile-native e break-ui.
- Texto: human-writing.
- Medição no navegador: Chrome DevTools. Documentação de API: Context7, só em dúvida real.
- Proibidas: ui-ux-pro-max e qualquer skill de direção visual não listada aqui. Se uma delas for acionada, a orientação dela é ignorada.

## Preservação

URLs, conteúdo aprovado, progresso salvo, guias salvos e recentes não mudam em etapa de design. Expansão de conteúdo entra dentro dos pilares existentes, com suporte de navegador honesto e fallback quando o recurso ainda não é Baseline.
