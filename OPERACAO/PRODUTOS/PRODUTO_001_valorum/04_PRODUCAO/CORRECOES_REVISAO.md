# Correções das revisões T-0022 e T-0023 (T-0025)

- **Data:** 2026-12-21. **Executor:** Diretoria. **Branch:** `planejador`, commit 0d72c93. Sem merge, push nem deploy.

## 1. Perda de dados entre aparelhos (IMPORTANTE)
- **Problema:** a sincronização guarda no cofre a versão de outro aparelho, mas a tela só relê no fim. Uma edição nesse intervalo partia da versão antiga e apagava a outra na nuvem, sem aviso.
- **Correção:** cada registro conta quantas vezes a nuvem trocou seu conteúdo (`received`, em `src/offline/store.ts`). A gravação informa o contador que a tela mostrava; se mudou, vira conflito e as duas versões ficam guardadas. Vale também para "Desfazer".
- **Além do protótipo do revisor:** cobre o mês que ainda não existia no aparelho (primeira sincronização de um aparelho novo), a escolha de uma versão em conflito e a reconciliação; e não cria conflito quando a edição é igual à da nuvem.
- **Prova:** 3 testes em `tests/core.test.ts` e a suíte de navegador "Editar sincronizando": falha na versão anterior e passa na corrigida.
- **Compatibilidade:** cofres antigos não têm o contador e valem como 0. Ele fica só no aparelho e não vai para a nuvem.

## 2. Cartões
- Lista `[]` gravada conta como "sem lista" (`cardsForMonth`): os cartões voltam a aparecer nesses meses, sem alterar dados. O app não tem exclusão de cartão.
- Associar compra na tela Cartões não grava mais a lista herdada. Dois testes de `cards.test.ts` que fixavam o comportamento antigo foram atualizados.

## 3. Planejador
- Mês só com renda e parcela projetada não paga sai da média e é informado.
- Textos próprios para meta já alcançada, déficit e falta de sobra; "Meses analisados (2 de 3)"; yield mínimo de 0,01%; resultado anunciado ao leitor de tela.

## 4. Testes
- A trava simulada agora faz fila, como a do navegador, para eliminar a intermitência do teste F5.

## Resultados [RESULTADO COMPROVADO]
- Typecheck sem erro; 162/162 testes; navegador: 115 verificações, 0 falhas.

## Fica para depois
- Agrupar gravações: cada tecla ainda regrava o cofre inteiro.
- Definir a partir de qual corte o planejador deve destacar outra saída (hoje, acima de 100% dos gastos).

## Itens menores do parecer, corrigidos na branch candidata
- Restaurar pelo Histórico confere a versão da tela; importar backup soma ao contador e avisa as outras abas; mês vazio na nuvem não gera conflito.
- Resultado da candidata: 163/163 testes e 115 verificações no navegador, 0 falhas.
