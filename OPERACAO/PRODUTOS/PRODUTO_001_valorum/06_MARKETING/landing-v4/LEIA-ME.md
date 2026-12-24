# Página de vendas v4: página atual com a movimentação do vídeo (T-0049)

Em 24/12/2026 o titular pediu: "troque a movimentação da página atual que está no ar para a movimentação do vídeo incluindo os botões com as animações, e deixe 1 tela azul e outra tela branca e vá alternando conforme a página é rolada para baixo. Ao finalizar me dê uma amostra em vídeo".

**Situação: cópia local, não publicada.** O site no ar e `../landing/index.html` não mudaram.

## Arquivos
| O quê | Caminho |
|---|---|
| Página v4 | `landing-v4/index.html`, uma cópia de `landing/index.html` com outro CSS e outro script |
| Rolagem suave | `landing-v4/lenis.min.js` (Lenis 1.3.32, MIT) |
| Gravador da amostra | `landing-v4/gravar.mjs` |
| Amostra em vídeo | `C:\Users\User\Documents\VALORUM\videos\valorum-pagina-atual-movimento-v4.mp4` |

Para ver no computador, abra `index.html` no navegador. Ele precisa de internet, porque o GSAP e as fontes vêm do cdnjs e do Google Fonts, como no site no ar.

## O que mudou em relação à página no ar
**Textos, links, estrutura e informações legais: nada mudou.** Conferido por comparação do texto visível das duas páginas: só o conteúdo do CSS e do script difere.

**Cores das seções**, alternando azul e branco: abertura azul, Sobre branca, Funcionalidades azul (antes gelo), Benefícios branca, Privacidade azul, Perguntas branca (antes gelo), rodapé azul.
- Em Funcionalidades, agora azul, o item ativo fica dourado com texto azul, como no vídeo.

**Movimentação**, a mesma do protótipo T-0048:
- **Rolagem e parallax.**
  - Rolagem suave com inércia (Lenis, `lerp 0.08`), ligada ao relógio do GSAP.
  - Links do menu com rolagem suave.
  - Barra de progresso dourada na base do cabeçalho.
- **Abertura.**
  - O título entra palavra por palavra.
  - As telas sobem com mola.
  - A linha do gráfico de patrimônio se desenha.
  - Parallax em camadas: o brilho anda a 0,2x e as telas a 1,2x, inclinando conforme a rolagem.
- **Troca de seção.**
  - Cada seção sobe como uma cortina arredondada (`clip-path`) por cima do fim da anterior. A anterior recua para 96% e escurece para 75%.
  - Para isso as seções se sobrepõem em 110 px. O espaçamento interno foi aumentado na mesma medida, então o conteúdo não se aproxima.
- **Botões.**
  - Todos os "Solicitar convite" são magnéticos e seguem o cursor com mola; o círculo da seta vai junto e cresce.
  - Brilho metálico periódico em todos eles.
  - "Entrar" e as setas das perguntas também são magnéticos.
- **Cartões.** Os cartões de Sobre e Privacidade, as etapas e as telas da abertura sobem com mola no hover.
- **Funcionalidades.** O destaque dourado desliza com mola até o item ativo. O cartão de exemplo entra subindo e desfocado, e as linhas dele entram uma a uma.
- **Benefícios.** Ao trocar, os textos entram deslizando e as telas sobem com mola.
- **Perguntas.** A resposta nova sobe com desfoque.
- **Desenhos.** As barras dos 12 meses crescem com a rolagem.
- **Mantido da página atual:** a revelação dos blocos (`data-reveal`), a profundidade (`data-depth`) e a animação da logo no rodapé.

Quem pede menos movimento no sistema (`prefers-reduced-motion`) recebe a página sem nenhuma dessas animações, como hoje.

## Correção depois do parecer
- Achado 1 do parecer: o rótulo "Exemplo ilustrativo" dos cartões de Funcionalidades ficou com pouco contraste na seção azul. Corrigido no CSS (volta à cor escura no cartão branco). O vídeo de amostra foi gravado antes dessa correção.

## Antes de publicar (se o titular aprovar)
1. **`09_LANCAMENTO/montar-site.mjs`.** Apontar para `landing-v4/index.html` e copiar `lenis.min.js` para a raiz do site. A regra de segurança atual já permite scripts do próprio site.
2. **Celular.** A sobreposição das seções e as molas foram conferidas só em 1920×1080. Conferir em 390 px e em 768 px.
3. **Revisões.** Nova revisão do Revisor de Conformidade BR e teste `09_LANCAMENTO/teste-site.mjs`.
4. **Aprovação.** Um pedido de aprovação próprio para publicar.

O subtítulo "Gestão financeira e patrimonial" continua na página, como está no ar; ele depende do advogado (CVM). Esta tarefa não mexeu em texto.
