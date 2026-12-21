# Correções do teste funcional do Valorum (T-0022)

- **Executor:** Desenvolvedor Frontend. **Data:** 2026-12-21.
- **Worktree:** `C:\Users\User\Documents\VALORUM\worktrees\correcoes`, branch `correcoes`, a partir de `integracao` (9793d8a).
- **HEAD final:** `71947d16f636e3eedbfefa24c0a4fe805e26a519` (71947d1), `git status` limpo.
- Sem push, merge, deploy, instalação de pacotes nem acesso ao Supabase ou a outra API real.

## Resultados no HEAD final [RESULTADO COMPROVADO]

| Verificação | Antes (9793d8a) | Depois (71947d1) |
|---|---|---|
| `npm run typecheck` | não refeito | sem erros |
| `npm test` | 135/135 | **150/150** (121 sem DOM, 28 com DOM, 1 com ponte nativa simulada), nenhum pulado |
| Roteiro em navegador (Edge, servidor simulado) | 86 OK e 5 falhas, sem a suíte "Digitacao" (dado do TESTE_FUNCIONAL.md) | **100 OK e 0 falhas, em 2 rodadas** (32,5 s e 34,5 s) |

- São 15 testes novos. Cada defeito tem ao menos um que falha com o código anterior do arquivo corrigido e passa depois.
- O roteiro não foi editado pelo executor. A coordenação acrescentou a suíte "Digitacao" e uma pausa em "Sem cartao", por isso o total mudou.

## O que mudou

| # | Commit | Arquivo:linha | Mudança | Teste |
|---|---|---|---|---|
| F1 | 69287b9 | `src/mobile/NativeStatus.tsx:8` | Só repassa `online`/`offline` à janela no aplicativo nativo. Na web, o aviso continua mudando pelo próprio plugin. | `tests/rede-web.test.tsx`, `tests/rede-nativa.test.tsx` |
| F2 | 6ab8486 | `src/App.tsx:195` (`submitQuick`) | Valida o cartão com `cardsForMonth` do mês da compra e não grava `creditCards`. | `tests/correcoes.test.tsx` (3 testes F2) |
| F3 | 9085a6f | `src/lib/cards.ts:118-133` | `cardPurchase` só é marcado se a linha tiver `cardId`. | `tests/cards.test.ts` (2 testes F3) |
| F4 | 7077f1a | `src/components/MonthView.tsx:89-93` | Editar Compras parceladas não grava mais `creditCards`. | `tests/correcoes.test.tsx` (2 testes F4) |
| F5 | c59e8b2 | `src/App.tsx:186` e `:268`; `src/offline/useOffline.ts:37` | Aviso e "Revisar" dependem também de `rollback`. | `tests/accessgate.test.tsx` (T-0022 F5) |
| F6 | 71947d1 | `src/offline/useOffline.ts:5` e `:64`; `src/App.tsx:93` (`saveMonth`) e `:213` (`undoQuick`) | A edição aparece na hora e a próxima parte dela. | `tests/correcoes.test.tsx` (4 testes F6) |
| Extra | cbc9161 | `src/lib/b3.ts:47-66` | O prazo de 10 s da B3 cobre a obtenção do token. | `tests/patrimonio.test.ts` (T-0022) |

## Decisões e comportamento

### F1. Laço ao mudar a conexão
- O teste nativo usa uma ponte Android simulada (`tests/setup/nativo.mjs`): a mudança do plugin chega ao aviso e ao `useOffline`. Esse teste também passa no código anterior, porque só protege o comportamento que já existia.
- **Não verificado:** aparelho Android ou iPhone real.

### F2. Compra rápida em outro mês
- Se o cartão está pausado ou não existe no mês da compra, o app **recusa**, por exemplo: `O cartão "Principal" está pausado em Novembro de 2027. Nada foi registrado: escolha outra data ou outro cartão.` A janela fica aberta com tudo o que foi digitado.
- **Consequência:** não dá mais para lançar compra com data anterior ao mês em que o cartão foi cadastrado. Antes dava, porque a lista era copiada para aquele mês.
- **Limite mantido:** a janela lista os cartões do mês de referência. Um cartão que só existe no mês da data não aparece; é preciso trocar o mês de referência.

### F3. Real repetido em parcela sem cartão
- Com cartão, a marca é aplicada com Real maior que zero, em qualquer ordem de preenchimento. Zerar o Real no cartão mantém a marca, como antes. Tirar o cartão tira a marca.
- Editar uma cópia continua gravando `installmentGenerated: false`.
- **Mudança de borda:** escolher um cartão em Meses numa linha antiga que já tinha Real, mas não tinha marca, agora marca a compra. Antes dependia da ordem.
- **Associação pela tela Cartões:** não marca. Uma compra digitada sem cartão e associada por lá leva o valor para Previsto nos meses seguintes, sem repetir o Real.
- **Linhas antigas marcadas sem cartão:** nada é alterado, e o Real **continua se repetindo** até a pessoa mudar o Real ou o cartão da linha original. Se um mês seguinte já foi gravado com a cópia, o Real daquela cópia permanece e precisa ser corrigido à mão nesse mês.
- **Teste existente ajustado:** `patchCardInstallment(row,{real:50})` esperava a marca numa linha sem cartão, que é o próprio defeito. A verificação passou a usar uma linha com cartão, e entraram outras três.

### F4. Lista de cartões presa no mês
- Mês com lista própria mantém a lista. Mês sem lista continua herdando.
- **Meses que já têm `[]` gravado:** continuam sem mostrar os cartões de meses anteriores, e os meses seguintes herdam esse vazio. A compra rápida com data nesses meses passa a ser recusada (F2). Listas não vazias já copiadas também continuam fixas.
- **Proposta para decisão, não aplicada:** tratar `[]` como "sem lista" ao ler, em `cardsForMonth`. O app não tem opção de excluir cartão, então um `[]` só nasce desse defeito ou de dado importado. Não altera dados gravados, mas exige mudar um teste que hoje fixa o comportamento contrário.

### F5. Aviso de versão antiga
- Se houver outro erro ao mesmo tempo, os dois textos aparecem.
- **Segundo caminho encontrado:** uma falha de rede numa nova sincronização também apagava a pendência. Agora ela só sai com uma sincronização completa ou com a escolha da pessoa.

### F6. Letras e valores perdidos na digitação rápida
- **Causa confirmada:** cada tecla montava o mês a partir do último valor gravado, e a gravação é assíncrona.
- **Correção:** `save` guarda na hora um rascunho por tabela e mês, e a tela usa o registro do cofre com o rascunho por cima. Isso cobre teclas seguidas e também campos e blocos diferentes do mesmo mês.
- **Gravação:** continua uma por edição, na ordem, pela trava do cofre. O rascunho sai quando termina a gravação mais recente do mês.
- **Falha ao gravar:** é avisada e a tela volta ao último valor gravado. Se já havia uma edição mais nova na fila, ela contém a anterior; se for gravada, nada se perde e o aviso sai.
- **Sincronização, conflito e saída:** a sincronização só envia o que está no cofre. O bloqueio por conflito e o aviso ao sair com gravação pendente foram mantidos.
- **Também corrigido:** uma leitura antiga do cofre que termina atrasada não substitui mais uma nova, e "Desfazer" não apaga edições do mesmo mês ainda em gravação.
- **Formulários com botão Salvar** (compra rápida, Cartões, Patrimônio) continuam mostrando o valor só depois de gravado. A primeira versão da correção mudava isso, e dois testes de `shell` acusaram. O commit final já traz o ajuste.

| Onde mais havia o padrão | Situação |
|---|---|
| Regras de Ouro (checklist) | Tinha o defeito com cliques seguidos. Corrigido e testado. |
| Empresarial: contas, a receber, a pagar, custos, produtos | Tinha o defeito. Corrigido pelo mesmo ponto; testado em contas. |
| Empresarial: indicadores | Mesmo padrão e mesma correção; sem teste próprio. |
| Patrimônio, planejador, simulador e janelas de cadastro | Não tinham: os campos ficam no próprio formulário até salvar. |

## Pendências
1. **Edição durante a sincronização (herdado, achado por leitura, não reproduzido):** a tela só relê o cofre no fim da sincronização. Se outro aparelho mudou o mês e a pessoa edita nesse intervalo, a edição pode sobrescrever a mudança recebida sem virar conflito. Sugestão: tarefa própria antes do lançamento.
2. **Associar uma compra na tela Cartões ainda grava a lista herdada** (`associateInstallment`, `src/lib/cards.ts`). É a mesma causa do F4 em outro ponto, fora do escopo pedido.
3. **Fila em aparelho lento:** cada tecla ainda regrava o cofre inteiro. Se o sistema encerrar o aplicativo no celular com a fila cheia, as últimas teclas podem se perder. Agrupar gravações resolveria, mas muda o histórico.
4. **Decisões humanas:** leitura de `[]` (F4) e o que fazer com linhas antigas marcadas sem cartão (F3).
5. **Versão web em produção:** se usar a mesma conta, continua gravando do jeito antigo (F2, F3 e F4) até ser atualizada.
6. **Não testado:** Supabase real, aparelho real e outros navegadores.
