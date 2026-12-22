# Teste funcional do Valorum em navegador

- **Data:** 2026-12-21. **Versão testada:** branch `integracao`, commit 9793d8a.
- **Como:** build do app aberto no Edge real (sem janela), com servidor Supabase e consulta B3 simulados. Nenhum acesso à produção.
- **Roteiro:** `teste-funcional/run.mjs` (instruções de uso no topo do arquivo; cerca de 35 s).

## Resultado [RESULTADO COMPROVADO]
Primeira rodada completa: 86 verificações passaram e 5 falharam (F1 a F5). Depois foi acrescentada a suíte `Digitacao`, que encontrou o F6. As falhas são defeitos do app. A rodada completa já com a suíte nova será feita sobre a versão corrigida (T-0022).

| # | Defeito | O que a pessoa vê | Onde |
|---|---|---|---|
| F1 | Laço infinito ao cair ou voltar a internet, na versão web | Erro interno `Maximum call stack size exceeded`. Edição offline e envio ao reconectar funcionaram apesar do erro. | `src/mobile/NativeStatus.tsx:5`: ao receber a mudança de rede, dispara `online`/`offline` na janela, o mesmo evento que o plugin escuta na web |
| F2 | Compra rápida no cartão com data em outro mês troca a lista de cartões daquele mês | Limite de novembro volta de R$ 9.000 para o de outubro | `submitQuick`, em `src/App.tsx` |
| F3 | Parcela sem cartão já nasce paga nos meses seguintes | Real de R$ 100 em outubro se repete em novembro, e as saídas ficam infladas | `src/components/BudgetBlock.tsx` e `patchCardInstallment`, em `src/lib/cards.ts` |
| F4 | Editar parcelas antes de ter cartão esconde cartões cadastrados depois | Cartão criado em outubro não aparece em novembro | `src/components/MonthView.tsx` grava `creditCards: []` |
| F5 | Aviso de versão antiga na nuvem some depois de salvar outro lançamento | A pendência continua, mas sem o botão "Revisar" (testado com a sincronização automática desligada) | `src/App.tsx` e `save`, em `src/offline/useOffline.ts` |
| F6 | Digitar rápido perde letras e valores na tabela do mês | "Supermercado do bairro" virou "Supo" (teclas sem pausa); Previsto 150 e Real 75, digitados sem pausa, ficaram vazio e 5. Com 30 ms por tecla falhou em 1 de 2 rodadas; com 60 ms ou mais não falhou, nem com o processador simulado 4x mais lento a 100 ms. | Cada tecla parte dos dados do último desenho da tela, que só muda depois da gravação no cofre (`BudgetBlock`, `MonthView`, `saveMonth`, `useOffline.save`) |

## O que funcionou
- **Acesso:** login, senha errada recusada, código de recuperação, acesso offline.
- **Uso diário:** receitas, despesas, saldo, desfazer, notificações, ocultar valores, busca, marcar como pago, editar, consolidado, auditoria, ambiente empresarial, novo calendário.
- **Cartões:** cadastro, parcelas entre meses, uso do limite, mesma compra em dois cartões, pausar, dia inválido recusado.
- **Patrimônio:** ações, FIIs, renda fixa, total, caixa, compra, venda acima da posição recusada, compra acima do caixa recusada, provento sem duplicar, planejador, evolução, transportar e zerar saldo, falha da B3.
- **Dois aparelhos:** dados iguais, edição nos dois sentidos, edição offline, conflito sem perda, versão antiga e texto claro recusados.
- **Backup:** exportar cifrado, senha errada recusada, restaurar, arquivo inválido recusado.
- **Celular:** cinco seções sem rolagem lateral em 360, 390 e 768 px (tamanho de tela simulado).
- **Privacidade:** nada legível nas gravações enviadas ao servidor simulado nas suítes que conferem isso.

## O que não foi testado
- Supabase real, função `valorum-b3` real, aparelho Android ou iPhone, service worker (instalação e cache da versão web) e outros navegadores.
- A versão publicada em produção, que é outro código.

## Teste com o servidor real (21/12/2026, A-0004, conta de teste)
- Rodada 1 (commit a4ba0b3, rodada pelo humano): 11 de 12 OK. Login, chave de criptografia, registros cifrados na nuvem, dois aparelhos, uso sem internet, conflito e novo login funcionaram com o Supabase real. Nenhuma chamada saiu da lista permitida.
- Falha: a consulta à B3 foi cancelada pelo prazo de 10 s da versão nova. Medido sem login: a liberação de acesso (CORS) e a checagem de sessão respondem em menos de 0,3 s, então a demora está na busca autenticada na B3.
- Correção (ba97dd5): prazo de 30 s. 163 testes; navegador 137 de 137 (Digitação repetida sozinha, porque falhou só ao rodar junto com outra carga). O roteiro agora registra o tempo da função.
- Rodada 2 (ba97dd5): parou no 2º passo por erro do roteiro. O navegador novo lançou antes de baixar os dados da rodada 1, e o app pediu para resolver o conflito em vez de sobrescrever a nuvem (proteção da T-0025). Nada foi enviado. O roteiro passou a esperar a primeira sincronização.
- Rodada 3 (ba97dd5): 11 de 12 OK, agora com conta que já tinha chave e dados (aparelho novo, dois aparelhos, sem internet, conflito, novo login).
- B3: a função valorum-b3 do servidor respondeu 503 em 5,7 s. O app mostrou "B3 indisponível no momento." sem travar. É falha da função no servidor, que é a mesma usada pelo site no ar; na rodada 1 ela passou de 10 s. O código da função não está disponível (N/D), então a causa não foi investigada.
- Relatórios: `teste-real/saida/`.

### Rodadas 4 e 5 (21/12, pacote do site completo, app em /login)
- **Rodada 4 (2ª conta):** 11 de 12. A conta chegou sem dados do site atual na nuvem (a receita MigracaoTeste não subiu), então a migração não foi conferida. O teste passou a parar antes de cifrar quando a MigracaoTeste não está na nuvem.
- **Rodada 5 (3ª conta):** 12 de 13. **Migração conferida no servidor real:** o registro sem cifra gravado pelo site atual apareceu na versão nova (MigracaoTeste visível) e ficou cifrado na nuvem. Única falha: função valorum-b3 do servidor respondeu 503 em 13,4 s (problema do servidor, também afeta o site atual; o app mostra "B3 indisponível no momento.").
- Condição (1) de D-012 cumprida. Resultados: `teste-real/saida/resultado-real-rodada4.md` e `-rodada5.md`.
