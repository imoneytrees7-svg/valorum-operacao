# T-0024: visual do site no ar trazido para o código

- Worktree: `C:\Users\User\Documents\VALORUM\worktrees\visual-producao`, branch `visual-producao`, sobre `planejador` (96b81d7).
- HEAD: `0dcdda0` (4 commits: 08dc934, 1e01220, ba487e6, 0dcdda0). Nada foi enviado, mesclado ou publicado.
- Referência: CSS e JS do site no ar em `C:\Users\User\Documents\VALORUM\referencia-producao`.

## O que foi portado
| Parte | Onde ficou |
|---|---|
| Cores, raios, sombras e fontes-base | `src/styles/base.css`, `src/styles/fontes.css` |
| Conteúdo comum: blocos do mês, tabelas, indicadores, ajustes de contraste | `src/styles/conteudo.css` |
| Cabeçalho, menu, barra de contexto, janelas, Visão geral, rodapé | `src/components/shell/shell.css` |
| Patrimônio e planejador novo | `src/components/patrimonio/patrimonio.css` |
| Cartões | `src/components/cards/cards.css` |
| Entrada, fundo animado, administração e telas de criptografia | `src/auth/acesso.css`, `src/auth/AuthShell.tsx` |
| Ordem única de carregamento do CSS | `src/styles/index.ts` |

O CSS da produção tinha duas camadas de regras sobrepostas. Só o resultado final foi levado, sem colar o arquivo minificado e sem repetir utilitários do Tailwind. Ícones e a cor da linha do gráfico da Auditoria seguem o site no ar. Regras de negócio não mudaram.

Textos: três ajustes, todos iguais ao site no ar: a legenda do gráfico da Auditoria (agora "Dourado: seu cenário", porque a linha passou de verde a dourada), a linha "Cópia local criptografada · Acesso individual" no rodapé da entrada e os espaços do número do cartão.

`src/components/BrandLogo.tsx` foi removido porque a entrada passou a usar a marca do site no ar e ele ficou sem uso. Restam regras antigas sem efeito em `src/index.css` (`.valorum-masthead`, `.valorum-login-logo`).

O planejador (T-0023), o código de recuperação e a reconciliação não existem no site no ar. Mantiveram função e textos e receberam o mesmo estilo.

## Fontes e licenças
| Fonte | Pesos | Origem do arquivo | Licença |
|---|---|---|---|
| Manrope 4.504 | 300, 400, 500, 600, 700 | `/fonts/` do próprio site no ar | SIL OFL 1.1, declarada dentro do arquivo (2019, The Manrope Project Authors) |
| Cinzel 2.000 | 500, 600, 700 | `/fonts/` do próprio site no ar | SIL OFL 1.1, declarada dentro do arquivo (2020, The Cinzel Project Authors) |

Os oito arquivos ficam em `src/assets/fonts` e são servidos pelo próprio app. O script `build-sw.mjs` inclui tudo de `/assets` na cópia offline; isso foi lido no script, não testado offline.

**Pendência:** o texto da OFL em `public/fonts/OFL.txt` foi redigido a partir do modelo conhecido, não copiado do arquivo oficial. Conferir com https://openfontlicense.org antes de publicar.

## Resultados (código do commit 0dcdda0)
| Verificação | Resultado |
|---|---|
| `npm run typecheck` | passou |
| `npm test` | 157 de 157 (128 + 28 + 1) |
| Build do Vite | passou |
| Roteiro no navegador (`08_QUALIDADE/teste-funcional/run.mjs`) | 110 OK, 0 falharam, 0 não executados |
| Rolagem lateral em 360, 390 e 768 px | nenhuma (dentro do roteiro) |
| Captura de 21 telas em 1440 e 390 px, rede externa bloqueada | sem erro de JavaScript e sem acesso externo |
| Auditoria própria de contraste (4,5:1) e toque (44 px) nessas telas | nenhuma falha |
| Estilos computados, site no ar x novo, 1440 px | 3.646 elementos casados, 57 tipos de diferença |
| Estilos computados, site no ar x novo, 390 px | 3.515 elementos casados, 92 tipos de diferença |

Limites: a auditoria de contraste não mede texto sobre degradê nem botão desabilitado. As diferenças de estilo vêm sobretudo de cor de contraste, alvos de toque e estrutura equivalente (por exemplo, `gap` no lugar de margem); não foram revisadas uma a uma depois da última mudança.

A inspeção visual achou e corrigiu: valor "R$ 0,00" partido em duas linhas na Auditoria (celular), espaços do número do cartão e ícones dos indicadores do consolidado abaixo do rótulo (celular).

## Diferenças que restam em relação ao site no ar
1. **Contraste:** alguns cinzas, laranjas, verdes e vermelhos estão mais escuros. No site no ar ficam abaixo de 4,5:1 (por exemplo, 4,33 no cinza e 3,2 no laranja).
2. **Celular:** alvos de 44 px, caixas de seleção de 24 px e número do sino em 11 px (no ar, 8 px). Algumas telas ficam poucos pixels mais altas.
3. **"Gerenciar investimentos" no Consolidado:** tem borda; no ar é texto puro.
4. **Mensagens de erro do Patrimônio:** têm fundo próprio.
5. **Telas que só existem aqui:** planejador novo e telas de criptografia.

Iguais ao site no ar e mantidos: ícone pequeno ao lado de "Visão patrimonial" no celular e ícone quase invisível no cartão "Patrimônio investido" do mês.

## Não testado
- Aplicativo em aparelho Android ou iOS, Safari e Firefox (tudo foi feito no Edge).
- Tela de reconciliação em captura (só a do código de recuperação foi capturada).
- Leitor de tela e Lighthouse: N/D. As oito fontes TTF somam cerca de 613 KB sem compressão; WOFF2 reduziria, mas exige ferramenta que não está instalada.

## Capturas
Em `05_IDENTIDADE_VISUAL/app-visual-producao/`: 9 telas em 1440 e 390 px, com dados fictícios, e 2 comparações lado a lado (à esquerda o site no ar, à direita o novo).

## Junção na branch candidata (2026-12-21, Diretoria)
- `visual-producao` (0dcdda0) e `planejador` (0d72c93) juntas na branch `candidata`, sem conflito de merge.
- Em 360 px: "Patrimônio" partido no menu e valores de milhão partidos no planejador, corrigidos; o roteiro agora verifica isso.
- `public/fonts/OFL.txt`: texto da licença trocado pelo oficial do repositório google/fonts, mantendo os avisos de autoria dos arquivos usados. Pendência encerrada.


## Rodada 2 (21/12/2026, Diretoria, branch candidata, commit a4ba0b3)
- Item 1 (texto partido): quebra global trocada para `break-word`; botão "Revisar", valores do Termômetro e selos dos Faróis não quebram mais.
- Item 2 (rótulo "Valor"): tabela sem cabeçalho fica sem rótulo.
- Itens 3 e 4: ícones de enviar e da lixeira centrados. Item 6: código de recuperação quebra só no hífen.
- Itens 5 e 7: não alterados.
- Defeito a mais, achado no teste: no celular, o aviso "Despesa registrada / Desfazer" cobria o botão "Salvar lançamento" do lançamento seguinte. O aviso agora fica atrás da janela aberta.
- Teste novo "Textos no celular": procura palavra ou valor partido e rolagem lateral em 7 telas, em 390 e 360 px. As checagens do aviso e do código falham no build antigo e passam no novo; as demais telas não chegaram a rodar no antigo, porque o aviso cobria o botão.
- Resultado: tipos sem erro; 163 de 163 testes automáticos; 137 de 137 checagens no navegador. O script passou a rodar no máximo 6 roteiros por vez, porque 12 entradas simultâneas estouravam o tempo de espera.
- Imagens: `08_QUALIDADE/evidencias-visual/rodada2/`.
