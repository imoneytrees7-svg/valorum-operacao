# Protótipo de movimento da página de vendas (T-0048)

Pedido do humano em 24/12/2026: testar uma camada de movimento na página de vendas com Framer Motion, GSAP (ScrollTrigger) e Lenis. Antes de qualquer ativação, entregar um vídeo de simulação para ele decidir.

**Situação: só teste local.** Nada foi publicado. O site no ar e a página aprovada (`landing/index.html`) não foram alterados.

## Onde está
| O quê | Caminho |
|---|---|
| Vídeo de simulação | `C:\Users\User\Documents\VALORUM\videos\valorum-landing-movimento-simulacao.mp4` |
| Código do protótipo | `06_MARKETING/landing-movimento/` (`src/App.jsx`, `src/styles.css`) |
| Gravador do vídeo | `06_MARKETING/landing-movimento/gravar.mjs` |

Para abrir o protótipo no computador, rode na pasta `landing-movimento`: `npx vite`. Depois abra o endereço que aparecer (http://localhost:5173).

Para gravar o vídeo de novo: `npx vite build`, depois `node gravar.mjs <saida.mp4>`.

As bibliotecas foram instaladas só dentro dessa pasta (`node_modules`). Essa pasta não vai para o git.

## O que cada biblioteca faz
| Camada | Biblioteca | Onde aparece |
|---|---|---|
| Rolagem suave com inércia | Lenis 1.3 (`lerp 0.08`, `smoothWheel`), ligado ao relógio do GSAP (`gsap.ticker`, `lagSmoothing(0)`), com `ScrollTrigger.update` a cada rolagem | Página inteira |
| Parallax em camadas | GSAP 3.15 + ScrollTrigger (`scrub`) | Abertura: brilhos a 0,2x, texto a 1x, telas a 1,2x com rotação ligada à rolagem. Gráfico da seção Sobre a 1,12x |
| Transição entre seções | GSAP | Cortina com `clip-path` na seção que entra. Recuo da que sai (`scale` 1→0,96, `opacity` 1→0,75). Títulos e cartões sobem com a rolagem |
| Desenho ligado à rolagem | GSAP (`stroke-dashoffset`) | Linhas do gráfico e barras dos 12 meses |
| Microinterações | Framer Motion 15 | Botão magnético com círculo ↗ (mola 140/18). Elevação dos cartões. Lista 01–04 com inversão de cor (`layoutId`) e cartão flutuante (`AnimatePresence`). Carrossel de benefícios. Acordeão das perguntas. Entrada palavra a palavra do título |
| Animações próprias | CSS/SVG | Brilho metálico no botão e no emblema. Pulso no indicador. Anel do emblema desenhado. Brilhos que "respiram" |

Também foram cumpridos estes requisitos:
- Quem pede menos movimento no sistema (`prefers-reduced-motion`) recebe a página sem Lenis e sem a coreografia de rolagem; o Framer Motion também reduz o movimento.
- As animações usam só `transform`, `opacity` e `clip-path`.

## Textos e afirmações
- Todos os textos vêm da página de vendas aprovada e no ar (T-0019 e A-0009). Nenhuma afirmação nova foi escrita.
- Os rótulos novos são só estes: "Etapas", "Role", "Acesso offline", "Gráfico ilustrativo; valores fictícios" e "Protótipo local de movimento · não publicado · valores fictícios".
- "Acesso offline" é o nome que a própria página aprovada usa.
- Os valores das telas são os mesmos da página aprovada e aparecem com "Representação ilustrativa das telas; valores fictícios".
- O gráfico de linha da seção Sobre é decorativo e tem o rótulo "Gráfico ilustrativo; valores fictícios".

## Diferenças em relação ao pedido, e por quê
1. **Subtítulo da marca.** O pedido usa "Gestão Financeira e Patrimonial". O protótipo usa "Controle financeiro e patrimonial". "Gestão" está pendente de avaliação do advogado por risco CVM (ver MAPA_DE_AFIRMACOES e VIDEO_CAMPANHA).
2. **Cores.** São as do pedido (#0B1320, #0E1726, #141E30, #D4A853, #C99E4C, #F8FAFC, #94A3B8, #F3F5F8). Elas diferem pouco da página no ar (#08172B, #12233D, #C7AA70). Se o visual for aprovado, decidir qual paleta vale.
3. **Fontes.**
   - Marca: Cinzel, a mesma do app (arquivo local, licença OFL).
   - Títulos: Plus Jakarta Sans. Textos e números: Inter (pacotes `@fontsource`, licença OFL).
   - Hoje a página no ar usa Libre Baskerville, Space Grotesk e Inter, do Google Fonts.
4. **Emblema.** O arquivo do símbolo é uma imagem, não um desenho vetorial, então não dá para traçá-lo. O que é desenhado é o anel em volta; o símbolo surge com abertura circular e recebe um brilho metálico.
5. **Vídeo.**
   - A página foi gravada com o relógio controlado quadro a quadro, por isso o vídeo sai liso a 60 fps independentemente da velocidade do PC.
   - A rolagem vem de eventos reais de roda do mouse, e a inércia mostrada é a do Lenis.
   - O círculo dourado é um cursor desenhado só para a gravação, porque a captura de tela não mostra o ponteiro.
   - No navegador de verdade, a fluidez depende do aparelho.

## Se o humano aprovar o visual, falta antes de ir ao ar
1. **Portar para a página real.** A página no ar é um HTML estático, e o protótipo é React. O `montar-site.mjs` passaria a compilar o protótipo (ou a página seria reescrita sem React, com GSAP e Lenis apenas).
2. **Rever a regra de segurança (CSP) da página de vendas.** Hoje ela aceita scripts só do próprio site e do cdnjs. As fontes passariam a ser servidas pelo próprio site.
3. **Peso.** O protótipo carrega cerca de 165 KB de JavaScript comprimido. A página atual carrega só o GSAP. Medir o tempo de carregamento no celular.
4. **Celular.** O protótipo foi feito e conferido em 1920×1080. A versão para celular (menu, grades em uma coluna, telas da abertura) ainda não existe.
5. **Rodapé legal e gráficos (parecer T-0048).** Trazer da página aprovada: identificação do fornecedor, link da Política de privacidade, o aviso "Não é banco… não faz recomendação de investimento" e a nota sobre terceiros que recebem o IP. Pôr rótulo de ilustrativo nas barras dos 12 meses e usar séries com altos e baixos, não só subindo.
6. **Revisão.** Uma nova revisão do Revisor de Conformidade BR sobre a página final, com os textos e os rótulos.
7. **Aprovação.** Um pedido de aprovação próprio para publicar, citando o pacote exato.

## Conferência
- `npx vite build`: sem erros.
- Página carregada no Edge (Playwright): sem erro de script. O único aviso é um 404 do `favicon.ico`, que o protótipo não tem.
- Duas passadas de prévia (1 quadro por segundo) foram conferidas antes da gravação final.
- Ajustes feitos depois da prévia:
  - enquadramento das seções;
  - carrossel sem sobreposição de texto;
  - barra do topo mais opaca sobre a seção clara;
  - subtítulo da abertura sem palavra sozinha na última linha.
