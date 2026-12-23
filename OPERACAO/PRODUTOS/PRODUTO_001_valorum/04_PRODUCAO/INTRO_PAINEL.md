# Intro animada na entrada do painel (T-0046)

Pedido do humano (23/12/2026): "MATERIAL 1 — INTRO COM MOTION PARA O SITE (ÁREA LOGADA DO DASHBOARD)", com duração de 2,0 a 2,6 s, `prefers-reduced-motion` respeitado, uma vez por sessão e sem bloquear o uso.

## Onde está
- Branch `candidata`, worktree `C:\Users\User\Documents\VALORUM\worktrees\candidata`, commits `532427e` e `cba993e` (pular no clique, achado 1 da revisão).
- `src/components/shell/IntroPainel.tsx`: componente e regra `deveMostrarIntro`.
- `src/components/shell/intro.css`: animação, só CSS.
- `src/App.tsx`: 1 import, 1 estado e 1 linha antes de `.v-sheet`.
- `src/styles/index.ts`: importa o CSS.
- `tests/intro.test.tsx`: 5 testes, registrados em `scripts/test.mjs`.

**Nada foi publicado.** O site no ar não mudou. Publicar a `candidata` exige outro pedido de aprovação.

## Como funciona
| Tempo | O que acontece |
|---|---|
| 0–0,6 s | Grade fina dourada surge no fundo navy (o mesmo fundo da tela de carregamento, sem emenda). |
| 0,1–0,9 s | O símbolo real (`/brand/symbol.svg`) é revelado de baixo para cima e um brilho metálico passa por ele, recortado pelo próprio símbolo. |
| 0,55–1,5 s | "VALORUM" em Cinzel se abre do centro com o espaçamento fechando. "GESTÃO FINANCEIRA E PATRIMONIAL" com o espaçamento abrindo. |
| 1,05–1,8 s | Barra fina dourada completa e "Abrindo seu painel…". |
| 1,75–2,4 s | A marca sobe e encolhe e a cortina se abre para cima (`clip-path`, `cubic-bezier(.22,1,.36,1)`). Os blocos do painel entram em cascata. |

- **Quando aparece:** só depois do cofre aberto e do painel pronto (`state.ready`), na primeira entrada da sessão (`sessionStorage` `valorum-intro-vista`). Bloquear e desbloquear na mesma aba não repete.
- **Pular:** qualquer tecla, clique ou toque encerra na hora. Ao pular, a cascata dos blocos é cancelada e eles aparecem direto.
- **Movimento reduzido:** não aparece. O CSS também esconde a intro e a cascata nesse modo. Sem `matchMedia` ou sem `sessionStorage` (ou se derem erro), também não aparece.
- **Acessibilidade:** `aria-hidden="true"`, porque é só decoração e não tem conteúdo nem foco.
- **Peso:** nenhuma dependência nova. Só anima `transform`, `opacity` e `clip-path`, e reaproveita o símbolo já em cache.

## Diferenças em relação ao texto do pedido (e por quê)
1. **Sem traço desenhado da logo (`stroke-dashoffset`).** O símbolo oficial é uma imagem recortada por máscara, não tem traços vetoriais. Redesenhar a logo em vetor seria alterar a marca. No lugar do traço, a logo é revelada e um brilho passa por ela.
2. **Texto "Abrindo seu painel…" em vez de "Sincronizando cópia local criptografada...".** A intro não sincroniza nada. O texto sugerido diria algo que não está acontecendo.
3. **Cores e fontes do app** (`--v-navy #0C1A2E`, `--v-gold #C9A35A`, Cinzel e Manrope), e não as aproximações do pedido (`#0B1320`, `#D4A853`, Plus Jakarta Sans/Inter). As do pedido vieram de captura de tela, segundo o BRIEFING_LANDING. Usar as do app mantém a intro igual ao resto do painel.

## Verificação
- `npm test`: 175 de 175 (170 anteriores + 5 novos). `tsc --noEmit`: sem erro.
- Quadros capturados no Edge (Playwright) em 0,25, 0,7, 1,15, 1,5, 2,0 e 2,25 s: grade, revelação da logo, nome, barra, cortina subindo e painel em cascata, como descrito acima.

## Versão 2 (23/12/2026, pedido do humano)
Pedido: "tire essas linhas quadradas do fundo, quero algo mais cinemático, deixe somente Valorum Controle financeiro".
- **Saiu:** a grade, a barra de progresso, "Abrindo seu painel…" e "GESTÃO FINANCEIRA E PATRIMONIAL".
- **Ficou na tela:** o símbolo, "VALORUM" e "CONTROLE FINANCEIRO".
- **O que deixa mais cinematográfico:**
  - vinheta escura nas bordas;
  - brilho dourado que se abre atrás da marca;
  - feixe de luz horizontal;
  - símbolo e nome saindo do desfoque;
  - aproximação lenta da câmera;
  - saída atravessando a marca (escala 2,4 com desfoque), enquanto o fundo se dissolve sobre o painel.
- **Mantido:** duração de 2,4 s, uma vez por sessão, pular no clique ou com tecla, sem animação com "reduzir movimento".
- **Commit:** `candidata` (v2). `npm test` sem falha e `tsc` sem erro.
- **Prévia:** `C:\Users\User\Documents\VALORUM\videos\previa-intro-painel.mp4`.
- **Revisão:** a v2 mudou depois da revisão da T-0046. Antes de publicar, ela precisa de nova conferência do Revisor de Código.

## Decisão do humano (23/12/2026): não usar
Pedido do humano: "Não gostei, esperava mais, não insira no site".
- **Retirada da `candidata`:** commit `0a55b3d`, que reverte `532427e`, `cba993e` e `2229f5d`. A `candidata` ficou idêntica a `ecb8615`. Depois disso: `npm test` sem falha (170 testes) e `tsc` sem erro.
- **Código guardado:** branch `intro-painel-arquivo` (`2229f5d`), para uma nova versão caso o humano queira.
- **O que fica fora de qualquer publicação:** a intro (v1 e v2).
