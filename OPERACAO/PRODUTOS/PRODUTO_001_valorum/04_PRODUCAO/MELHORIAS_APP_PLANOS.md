# Melhorias do app para os planos (T-0059, decisão D-028)

**Situação:** branch `empresarial-simples`, commit `10d51e7`. Não publicado.

## 4.1 Conta zerada: primeiros passos e dados de exemplo
- **Quando aparece:** quando nenhum mês tem valor previsto ou real, a aba Pessoal mostra o aviso "Comece em 3 passos" (`lib/exemplo.ts`, `contaSemLancamentos`).
- **Os 3 passos:** registrar o que recebe, lançar os custos fixos e cadastrar os cartões.
- **Botões:**
  - "Abrir o mês";
  - "Explorar com dados de exemplo";
  - "Dispensar", que fica gravado neste aparelho, para esta conta.
- **Modo de exemplo:**
  - substitui os meses **só na tela**, com valores fictícios iguais para todo mundo;
  - qualquer gravação é recusada com a mensagem "Você está vendo dados de exemplo: nada é salvo…", e a importação fica desativada;
  - "Sair do exemplo" volta ao estado anterior;
  - nada vai para o aparelho nem para a nuvem.

## 4.2 Anúncios opcionais no modo simples (Empresarial)
- **Antes:** o modo simples já escondia CAC, LTV e ROAS, que só apareciam no avançado.
- **Agora:** o modo simples tem a opção **"Minha empresa roda anúncios pagos"**. Ela começa desmarcada e fica gravada no aparelho, como a escolha do modo.
- **Marcada:** mostra os campos de verba, CAC, LTV e ROAS, o gráfico "CAC vs. LTV" e a tabela "Resultado dos anúncios".

## 4.3 Importação e exportação
- **Importar extrato:** botão na barra do mês pessoal (`components/MesFerramentas.tsx`, `lib/extrato.ts`).
  - **Formatos:**
    - CSV com `;`, `,` ou tabulação, com ou sem cabeçalho;
    - valores como `1.234,56`, `-10.00`, `(10,00)` e `10,00-`;
    - datas `dd/mm/aaaa`, `aaaa-mm-dd` e `aaaammdd`;
    - OFX SGML e XML (`DTPOSTED`, `TRNAMT`, `MEMO` ou `NAME`).
  - **Como funciona:**
    - o arquivo é lido no aparelho, com limite de 5 MB;
    - a **prévia** lista os lançamentos do mês aberto e diz quantos são de outros meses, quantos já estavam no mês e quantas linhas não deu para ler;
    - nada é gravado antes de "Importar".
  - **Onde os itens entram:** entradas em Entradas e saídas em Custos variáveis, com o valor no "real" e a data guardada. A pessoa pode mover ou apagar depois.
  - **Repetidos:** importar o mesmo extrato de novo não duplica nada (mesma data, descrição e valor).
- **Exportar planilha (CSV):** existe no mês pessoal e no da empresa (`lib/exportar.ts`).
  - O arquivo usa `;`, vírgula decimal e BOM, então abre no Excel em português com acentos.
  - É gerado e baixado no aparelho.
- **Imprimir ou salvar em PDF:** usa a impressão do navegador. Na impressão somem o cabeçalho, as barras, o rodapé e os avisos, e fica só o conteúdo do mês.
- **Trava por plano:** a pedido do prompt, a importação e a exportação respeitariam o plano. Como a regra por nível de plano ainda não existe (ver REGRA_DE_ACESSO_POR_PLANO.md) e a cobrança está desligada, hoje elas ficam liberadas para todos.

## Verificação
- `npx tsc --noEmit -p tsconfig.app.json`: OK.
- `npm test`: 215 de 215 testes passaram; 18 deles são novos (`tests/entitlements.test.ts` e `tests/extrato-exportar.test.ts`).
- `npm run build`: OK.
- **Navegador (Edge) com a página de teste local e dados fictícios:**
  - **Conta zerada:** o aviso aparece, o modo de exemplo mostra os valores, a importação fica desativada no exemplo, "Sair do exemplo" volta aos 3 passos, e o tema escuro foi conferido.
  - **Conta com dados:** o aviso não aparece.
  - **Importação:** um CSV com 3 linhas, sendo 1 de outro mês, deu uma prévia de 2. A importação gravou os 2 (conferido na planilha exportada), e a segunda importação trouxe 0, porque os 2 já estavam no mês.
  - **Exportação:** baixou `valorum-dezembro-de-2026.csv` e `valorum-dezembro-de-2026-empresa.csv`.
  - **Impressão:** só o conteúdo do mês.
  - **Anúncios no Empresarial (modo simples):** CAC e LTV não aparecem antes de marcar a opção e aparecem depois.
  - **Celular (390 px):** sem rolagem lateral. Nenhum erro de página em todo o roteiro.
- **Capturas:** `04_PRODUCAO/capturas-planos/` (arquivos 1 a 8).

## O que não foi visto em tela
O cadeado do Empresarial e a janela "Ambiente Empresarial" só aparecem com a cobrança ligada. A regra foi testada pela função (`entitlements.test.ts`), e a tela correspondente não foi desenhada no navegador.

## Ajustes depois do parecer (28/12/2026)
Parecer do Revisor de Código em `GESTAO/TAREFAS/T-0059.md` (PRECISA DE AJUSTES). Commit b844e1d, 222/222 testes, tsc e build OK.
- **Bloqueante 1:** a planilha neutraliza fórmulas, com apóstrofo antes de `= + - @`, tab e CR. Teste: `=HYPERLINK`, `+1`, `-2`, `@SUM`. Números negativos continuam números.
- **Bloqueante 2:** uma guarda única (`noExemplo`) cobre checklist, Empresarial e "Criar calendário", que fica desativado. Com o exemplo ligado, "Dados e sincronização" mostra só o aviso, sem Restaurar nem backup. "Sair do exemplo" limpa o aviso de erro.
- **Recomendados 3 a 7:**
  - linhas de saldo ficam de fora;
  - a coluna D/C define o sinal;
  - a descrição não pega mais "Data Lançamento";
  - o OFX lê milhar com vírgula decimal;
  - o arquivo é lido em UTF-8 estrito ou em Windows-1252;
  - a prévia permite desmarcar itens.
- **Recomendado 8:** no app instalado, o CSV sai pelo compartilhar (`exportarTexto`) e o botão de imprimir não aparece.
- **Opcionais feitos:**
  - data impossível é recusada;
  - "1.234" é lido como 1234;
  - o mesmo arquivo pode ser escolhido de novo.
- **Opcionais não feitos:** repetido movido ou renomeado; aviso flutuante e tema escuro na impressão; escolha de anúncios por conta.
- **Conferido no navegador** (harness, Edge):
  - com o exemplo, "Criar calendário" fica desativado e a janela de dados mostra só o aviso;
  - um extrato em Windows-1252 com saldo, D/C e uma fórmula mostrou 3 itens. Um foi desmarcado e 2 foram importados: Farmácia como saída, com o acento certo, e "Pix =HYPERLINK" exportado como texto;
  - nenhum erro de página.
- Captura: `capturas-planos/9-previa-desmarcar.png`.
