# Análise do ano (T-0053)

Branch `empresarial-simples` do app, commit 94386f9. **Nada publicado.**

## O que o humano pediu
Uma opção de análise de todos os meses do ano, no mês de dezembro, com um motor que mostre os principais gargalos. A base é o prompt do "Auditor Financeiro Sênior" com a metáfora do balde. Escopo escolhido pelo humano: **Pessoal e Empresarial**.

## Como fica para quem usa
- Ao abrir **dezembro**, na aba Pessoal ou na Empresarial, aparece um cartão fechado: "Análise do ano — Ver análise". Nos outros meses ele não aparece.
- Aberto, o cartão mostra, nesta ordem:
  1. **Diagnóstico geral do balde**: se o nível da água subiu, ficou parado ou baixou, com os números.
  2. **Os 4 pilares**, cada um com uma etiqueta (Bom, Atenção, Gargalo ou Sem dados), um resumo e os indicadores.
  3. **Principais acertos** (até 5).
  4. **Principais gargalos** (até 5), ordenados pelo impacto estimado em R$.
  5. **Plano de ação**, separado por pilar.
  6. Três avisos: a análise roda no aparelho; juros, multas e tarifas são encontrados pelo nome do item; e é um diagnóstico, não recomendação de investimento.
- O cálculo só acontece quando a pessoa abre o cartão.

## O motor (src/lib/analiseAnual.ts)
São regras fixas, sem IA. Rodam no aparelho com os números já decifrados e nada sai dele, então combinam com a criptografia de ponta (E2EE).

| Pilar | Pessoal | Empresarial |
|---|---|---|
| 1. Tampar os buracos | Itens com nome de juros, multa, tarifa, anuidade, IOF, rotativo ou cheque especial; gasto real acima do previsto; taxas nas movimentações de investimento; assinaturas, encontradas pelo nome | Contas a pagar com nome de juros, multa ou tarifa; produtos vendidos abaixo do custo; o que ficou a receber no último mês |
| 2. Fechar os ralos | Custo fixo do primeiro ao último mês; fixos + parcelas sobre a renda (referência: 50%); meses no vermelho; maiores gastos; saídas crescendo mais que a renda | Custo fixo do primeiro ao último mês; custo fixo sobre a receita (referência: 40%); maiores contas |
| 3. Abrir a torneira principal | Renda do ano; variação entre a 1ª e a 2ª metade dos meses; constância; peso da maior fonte (alerta a partir de 80%) | Receita dos produtos (ou as entradas, se não houver produtos); variação; constância; peso do maior produto (alerta a partir de 70%) |
| 4. Torneiras automáticas | Aportes registrados e a taxa de aporte (meta do app: 35%); patrimônio registrado do início ao fim; proventos | Reserva de caixa em meses de custo fixo, pelo mesmo critério do modo simples. **Investimentos: "não registrados nesta aba"**, como o humano escolheu |

- **Nível da água**:
  - Pessoal: renda menos saídas no ano. "Parado" quando a diferença fica dentro de 2% da renda.
  - Empresarial: dinheiro disponível do primeiro ao último mês preenchido.
- **Impacto em R$**: o valor que o próprio número mostra.
  - Exemplo: se o custo fixo subiu R$ 300 por mês, o impacto é R$ 3.600 no ano.
  - Uma variação entre metades vale a diferença das médias vezes o número de meses de cada metade.
- **Sem dados**:
  - Mês sem nada lançado não entra na conta.
  - Ano vazio mostra "Sem dados para analisar".
  - Pilar sem base mostra "Sem dados".
  - Indicador sem base mostra "—".
- **Ordem dos meses**: o motor ordena os meses pelo calendário, sem depender da ordem em que chegam.

## Cuidados
- **CVM**: o plano fala só de hábito, como "separar X por mês logo que a renda entrar" ou "reinvestir os proventos que entrarem". Não cita produto, ativo nem classe de investimento. Um teste confere que o texto não contém "tesouro", "CDB", "ações", "FII", "renda fixa", "compre" ou "invista em".
- **Privacidade**: o modo de ocultar valores do app continua valendo, porque os valores do texto usam a mesma formatação, que mostra "R$ ••••••".
- **Limite conhecido**: juros, multas e assinaturas só são encontrados quando o nome do item deixa claro, por exemplo "Juros do cartão". Um item chamado "Banco" não é reconhecido. O aviso na tela diz isso.

## Verificação
- typecheck OK; `npm test` 185/185, dos quais 9 são testes novos em `tests/analise-anual.test.ts`:
  - ano vazio;
  - ordem dos meses;
  - juros e gasto acima do previsto, com o valor;
  - mês no vermelho e custo fixo subindo;
  - fonte única e ano sem investimentos;
  - aportes e taxas;
  - nenhuma palavra de recomendação de investimento;
  - empresarial com caixa caindo, reserva curta e multa;
  - produto com prejuízo.
- `npm run build` OK.
- No Edge, com um ano fictício (agosto a dezembro de 2026):
  - claro e escuro em 1440 px, e 390 px no celular, sem erros de página;
  - o cartão não aparece em novembro (pessoal) nem em outubro (empresarial);
  - os números conferem com os dados fictícios: no pessoal, entraram R$ 33.100, saíram R$ 28.730 e sobraram R$ 4.370; no empresarial, o caixa foi de R$ 31.000 para R$ 25.250.
- No celular, os valores dos indicadores quebravam no meio ("R$ 180,0 / 0"). Corrigido antes do commit.

## Também no mesmo branch
Os ajustes do parecer da T-0052 (commit 0c2bbe1) estão em CORRECOES_EMPRESARIAL_AVANCADO.md.

## Parecer de conformidade (Revisor de Conformidade BR)

**Veredito: PRECISA DE AJUSTES**

Revisado em 28/12/2026. Li todas as strings de `src/lib/analiseAnual.ts` (linhas 117 a 403) e de `src/components/AnaliseAnual.tsx`, e as duas telas (`an-pessoal.png` e `an-empresarial.png`). Não alterei código nem outros arquivos. Isto não é parecer jurídico: aponto riscos e proponho textos. O enquadramento na CVM depende de advogado.

### Resumo em linguagem simples
- **O que está bom:** o texto fala dos números do próprio usuário, não cita produto, ativo, ticker nem classe de investimento. Não aparece "auditor", "auditoria" nem "auditado". Não há promessa de enriquecimento. As partes sobre juros, multas, assinaturas e custo fixo são organização financeira comum.
- **O que precisa mudar:** o pilar 4 do Pessoal ("Instalar torneiras automáticas", com a pergunta "Investimentos e renda passiva"). Ali o app diz quanto investir por mês, mandar reinvestir proventos, mede o usuário contra uma "meta do app" de 35% e marca o resultado como "Gargalo", com um "impacto" em reais. Lidos juntos, esses textos parecem uma orientação de investimento personalizada, gerada por um produto pago, todo ano. A meta de 35% é a mesma da **linha 3 do MAPA_DE_AFIRMACOES, que está PENDENTE de advogado**.
- **O aviso do rodapé não resolve sozinho.** A pesquisa da operação (INSTAGRAM_PESQUISA_NICHO.md, F41/F42, Ofício Circular CVM/SIN 13/2020) registra que frases como "não é recomendação" não bastam para afastar a caracterização. O que conta é o conteúdo. Por isso a correção precisa ser no texto do pilar 4, não só no rodapé.

### Tabela de frases

| # | Frase atual (onde) | Risco | Motivo | Frase sugerida |
|---|---|---|---|---|
| 1 | "Reinvestir os proventos que entrarem (R$ X no ano que passou)." (plano, pilar 4 Pessoal, linha 239) | **Alto** | Proventos vêm de ações, FIIs e outros valores mobiliários. "Reinvestir" é uma instrução direta sobre o que fazer com esse dinheiro, baseada nos dados da pessoa. É o ponto mais perto de "aconselhamento" na Res. CVM 19/2021 | Tirar do plano. Se quiser manter algo: "Os proventos registrados somaram R$ X no ano. Registre no Patrimônio o destino que você der a eles." |
| 2 | "Separar R$ X por mês (35% da renda média) logo que a renda entrar, antes dos gastos." (plano, pilar 4 Pessoal, linha 238) | **Médio** | Guardar parte da renda é educação financeira e não fala de ativo. Mas a frase está no pilar "Investimentos", dá um valor em reais calculado para a pessoa e usa a meta de 35% (linha 3 do mapa, PENDENTE) | "Definir quanto guardar por mês e separar logo que a renda entrar, antes dos gastos. Como referência, o app usa 35% da renda (seria R$ X), mas o valor é escolha sua." O ideal é deixar a meta ser definida pelo usuário |
| 3 | "Os aportes registrados somaram R$ X, Y% da renda (a meta do app é 35%)." e "Taxa de aporte (meta do app: 35%)" (resumo e indicador, linhas 189 e 192) | **Médio** | "Meta do app" faz parecer que o Valorum fixou quanto a pessoa deve investir. É a mesma afirmação da linha 3 do mapa, ainda sem parecer de advogado | "Os aportes registrados somaram R$ X, Y% da renda." Indicador: "Taxa de aporte (referência usada pelo app: 35%)" ou "(sua meta: Z%)" quando houver meta do usuário |
| 4 | Etiquetas "Gargalo" / "Atenção" / "Bom" no pilar "Investimentos e renda passiva" (componente, linhas 7 a 12; regra na linha 188) | **Médio** | Classificar como "Gargalo" quem investiu menos de 10% da renda é um juízo sobre a decisão de investir de cada pessoa. Com cor vermelha e no mesmo nível dos juros, soa como conselho | No pilar 4 Pessoal, trocar por rótulos descritivos: "Abaixo da referência" / "Perto da referência" / "Na referência", sem vermelho. Ou não mostrar etiqueta nesse pilar |
| 5 | Gargalo "Os aportes ficaram em 5% da renda; faltaram R$ 9.985,00 para a meta de 35%." com "Impacto estimado: R$ 9.985,00" (linha 220) | **Médio** | Põe "não investir" como o maior gargalo do ano, acima de juros e de meses no vermelho, e trata como perda um dinheiro que não foi perdido | Tirar dos "Principais gargalos". Se ficar, sem impacto em R$ e com o texto: "Os aportes registrados foram 5% da renda; a referência do app é 35%." |
| 6 | Gargalo "Nenhuma torneira automática instalada: não há investimentos registrados no Patrimônio." com impacto = 35% da renda (linha 221) | **Médio** | Mesmo problema do item 5. Além disso, pode ser só falta de registro, não falta de investimento | "Não há investimentos registrados no Patrimônio." Sem impacto em R$. Plano: manter só "Registrar no Patrimônio o que já está guardado" (linha 240, que está boa) |
| 7 | Pergunta do pilar: "Investimentos e renda passiva" (linha 187) | **Baixo a médio** | "Renda passiva" está na lista de termos proibidos da operação na comunicação (promessa). Dentro do app é rótulo, mas reforça o tom de investimento | "Patrimônio e proventos registrados" |
| 8 | "Impacto estimado: R$ X" em todos os gargalos (componente, linha 124) | **Médio** | Parece economia ou ganho que a pessoa terá se seguir o plano. Alguns valores não são perda: a reserva que falta (R$ 13.950,00) e o excesso sobre 40% (R$ 12.200,00) são diferenças para uma referência. Itens também se repetem (custo fixo subiu e custo fixo sobre a receita contam o mesmo dinheiro), então somá-los engana | "Valor envolvido: R$ X" e uma nota: "Valores calculados a partir dos seus registros; mostram o tamanho de cada ponto, não uma economia garantida. Alguns se sobrepõem." |
| 9 | "Diagnóstico geral do balde" e "É um diagnóstico dos seus registros…" | **Baixo** | "Diagnóstico" é aceitável, desde que venha qualificado como "dos seus registros", como já está. Não usar "auditoria", "auditado" nem "Auditor Financeiro Sênior" (nome do prompt de origem) em nenhuma tela | Manter |
| 10 | "Plano de ação" (título, componente, linha 91) | **Baixo a médio** | Lista de ordens no imperativo, gerada para a pessoa, soa como conselho profissional | "Pontos para revisar" ou manter "Plano de ação" com a linha: "Sugestões automáticas, geradas por regras fixas a partir dos seus registros. Avalie o que faz sentido para você." |
| 11 | "Fixos + parcelas sobre a renda (referência: até 50%)", "Custo fixo sobre a receita (referência: até 40%)", "referência: 4 meses" | **Baixo a médio** | São regras práticas genéricas apresentadas como norma. Não há fonte no mapa. Para empresas, o custo fixo aceitável varia muito por setor | "(referência geral usada pelo app: até 50%)". No Empresarial, acrescentar à nota: "As referências são gerais e variam conforme o tipo de negócio." |
| 12 | "…mais do que a renda: o padrão de vida subiu." (gargalo, linha 216) | **Baixo** | Conclusão sobre a vida da pessoa que o número não prova (pode ser um gasto pontual) | "…mais do que a renda." |
| 13 | "Reduzir custos fixos e parcelas para até 50% da renda (hoje Y%); evitar parcelas novas até lá." (linha 232) | **Baixo** | Orientação de crédito genérica, dentro de educação financeira | Pode manter. Opcional: "considerar evitar parcelas novas até lá." |
| 14 | "Criar uma segunda fonte de renda…" (linha 234) | **Baixo** | Sugestão genérica, sem promessa | Manter. Opcional: "Avaliar uma segunda fonte de renda…" |
| 15 | Empresarial: "Renegociar \"X\", a maior conta do ano (R$ Y)." (linha 374) | **Baixo a médio** | A maior conta pode ser um imposto (ex.: "Impostos (DAS)"). "Renegociar imposto" vira orientação tributária ou pode ser impossível. Também é uma ordem sem saber se o contrato permite | "Rever \"X\", a maior conta do ano (R$ Y)." (igual ao Pessoal) |
| 16 | Empresarial: "Cobrar o que está em aberto: R$ X a receber no último mês." (linha 372) | **Baixo** | Valor "em aberto" pode ainda estar no prazo. Não é problema regulatório; é precisão | "Acompanhar o que está em aberto: R$ X a receber no último mês." |
| 17 | Empresarial: "Rever preço ou custo de \"X\", vendido abaixo do custo." e "Eliminar \"Multa…\" (pagar em dia ou renegociar)" | **Baixo** | Organização financeira do negócio. Não é atividade regulada | Manter |
| 18 | Empresarial: "Baixar o custo fixo para até 40% da receita (hoje 71%)." (linha 376) | **Baixo a médio** | Ver item 11: referência genérica dada como alvo | "Avaliar como aproximar o custo fixo da referência geral de 40% da receita (hoje 71%)." |
| 19 | Empresarial: "Reduzir a dependência de \"X\": desenvolver outro produto ou serviço." | **Baixo** | Gestão empresarial genérica | Manter |
| 20 | Empresarial: pilar 4 "Reserva de caixa da empresa" e "Separar uma parte fixa de cada recebimento para a reserva da empresa…" | **Baixo** | Reserva de caixa é organização financeira e não fala de investimento. A frase "A aba Empresarial não registra investimentos" está correta | Manter |
| 21 | Notas do rodapé (linhas 397 a 403) | **Médio** | As três notas estão certas, mas faltam pontos (ver abaixo). E pelo Ofício CVM/SIN 13/2020, a nota não neutraliza os itens 1 a 6 | Ver texto proposto abaixo |

### Respostas às perguntas
1. **CVM.** O maior risco está em "Reinvestir os proventos" (alto) e no conjunto do pilar 4 Pessoal: valor mensal a separar, "meta do app 35%", etiqueta "Gargalo" e impacto em R$ (médio). Nenhum texto cita ativo ou produto, o que ajuda. A meta de 35% é a linha 3 do mapa, ainda pendente de advogado, então o advogado deve ver também esta tela.
2. **CDC e promessa.** Não há promessa de resultado explícita. O "Impacto estimado" pode ser lido como economia garantida e deve virar "Valor envolvido" com explicação (art. 6º, III e art. 31: informação clara). "Diagnóstico" é aceitável qualificado como "dos seus registros". "Auditado/auditoria" não aparece aqui e não deve aparecer.
3. **Empresarial.** Os textos sobre renegociar, cobrar e rever preço **não passam** do limite de organização financeira. Só ajustar "Renegociar" para "Rever" (pode cair em imposto) e "Cobrar" para "Acompanhar".
4. **Notas.** Não bastam. Proposta de rodapé (5 linhas):
   - "Análise feita no seu aparelho com os números registrados em X de Y meses; nada é enviado para fora."
   - "Juros, multas, tarifas e assinaturas são encontrados pelo nome que você deu a cada item." (manter)
   - "As referências (como 50%, 40%, 35% e 4 meses) são gerais e fixas no app; não levam em conta a sua situação completa." **(novo)**
   - "Os valores em reais mostram o tamanho de cada ponto nos seus registros; não são economia nem resultado garantido." **(novo)**
   - "É um resumo automático dos seus registros. Não é consultoria financeira, contábil ou de investimentos, nem recomendação de investimento." **(ajustado)**

### Pendências classificadas
- **BLOQUEANTE**
  - B1. `analiseAnual.ts` linha 239: tirar "Reinvestir os proventos…" ou trocar pelo texto do item 1.
  - B2. Pilar 4 Pessoal (linhas 187 a 192, 206, 220, 221, 238): aplicar os itens 2 a 7 (sem "meta do app", sem "Gargalo" vermelho, sem impacto em R$ para aportes, sem "renda passiva").
  - B3. Não publicar o pilar 4 Pessoal com a meta de 35% antes da decisão do advogado sobre a linha 3 do mapa.
- **IMPORTANTE**
  - I1. Trocar "Impacto estimado" por "Valor envolvido" e acrescentar a nota explicativa (item 8).
  - I2. Ampliar as notas do rodapé (item 21).
  - I3. Empresarial linha 374: "Renegociar" → "Rever" (item 15).
  - I4. Atualizar o teste "nenhuma palavra de recomendação" em `tests/analise-anual.test.ts` para também barrar "reinvest", "renda passiva", "meta do app" e "auditor".
- **SUGESTÃO**
  - S1. Itens 10 a 14, 16 e 18 (tom menos imperativo e referências apresentadas como gerais).
  - S2. Fora do escopo desta tarefa, mas visto na pesquisa (ESTRATEGIA_INSTAGRAM.md, linha 295): o app já tem telas chamadas "Auditoria financeira" e "Pergunte ao planejador", ligadas à mesma meta de 35%. Levar ao mesmo advogado.

### Risco jurídico para avaliação humana
- **CVM (Res. CVM 19/2021, consultoria de valores mobiliários):** um app pago, que todo ano gera para cada usuário, com os dados dele, quanto aportar e o que fazer com os proventos, pode ser lido como aconselhamento personalizado automatizado. Com os ajustes B1 e B2 o risco cai bastante, mas **o advogado precisa avaliar a meta de 35% (linha 3 do mapa) e o pilar 4 Pessoal** antes de este recurso ir ao ar. Até essa decisão, o pilar 4 Pessoal fica **REPROVADO** para publicação; o resto da análise (pilares 1 a 3 e todo o Empresarial) pode seguir depois dos ajustes IMPORTANTES.
- O subtítulo "Gestão financeira e patrimonial", que já aguarda o advogado, pesa junto com este pilar. Vale levar os dois na mesma consulta.

## Ajustes feitos pela Diretoria depois do parecer de conformidade (app: commit a418a64)
- **B1:** a frase "Reinvestir os proventos" foi retirada.
- **B2/B3:** o pilar 4 Pessoal agora só descreve os registros. Ele se chama "Patrimônio e proventos registrados" e leva a etiqueta neutra "Registros", em cinza. Não usa mais a meta de 35%, não tem nota vermelha e não gera gargalo nem plano de "separar X por mês". O plano desse pilar só pede para continuar registrando no Patrimônio.
  - A meta de 35% **não é usada na Análise do ano**. As telas antigas "Auditoria financeira" e "Pergunte ao planejador" ficam para a consulta ao advogado, junto com o subtítulo.
- "Impacto estimado" passou a ser **"Valor envolvido"**, em cinza.
- No Empresarial, "Renegociar", "Eliminar" e "Cobrar" viraram **"Rever"** e **"Acompanhar"**. No Pessoal, "Cortar ou renegociar" virou "Rever".
- O rodapé ganhou duas notas: as referências são gerais e fixas no app, e os valores em R$ não são economia garantida e podem se sobrepor. A última nota passou a ser: "não é consultoria financeira, contábil ou de investimentos".
- O teste agora barra também "reinvest", "renda passiva", "meta do app", "auditor" e "35%".
- typecheck OK; 185/185 testes; tela conferida sem erros de página.

## Correções depois do parecer de código (app: commit 807a5b7)
| Achado | Correção |
|---|---|
| 1. Dezembro com só uma conta a pagar virava "caixa zerado" | O primeiro e o último mês do caixa passam a ser os meses **com saldo informado**. O "a receber em aberto" continua sendo o do último mês registrado. |
| 2. Um aporte num mês sem renda nem gasto era ignorado | Os aportes contam em qualquer mês do ano. |
| 3. Juros acima do previsto eram contados duas vezes | Itens de juros, multa ou tarifa saem da conta do "gasto acima do previsto". |
| 4. Um mês com produtos fazia sumir a receita dos outros meses | Cada mês usa a receita dos produtos, ou as entradas quando não há produtos. O texto diz "receita registrada" quando os dois tipos se misturam. O peso do maior produto é calculado sobre a receita dos produtos. |
| Selo "Bom" com renda zero | O pilar dos ralos fica "Sem dados". |
| Impacto ×12 a partir de um mês só | O valor envolvido passa a ser a soma do que o custo fixo ficou acima (ou abaixo) do primeiro mês, mês a mês. Um aumento de R$ 600 só em dezembro conta R$ 600. |
| Caixa negativo mostrava "-0,2 meses" | A reserva mínima mostrada é 0. Se o último mês com caixa não tem custo fixo, vale o último custo fixo informado. |
| Meses futuros só com parcelas projetadas contavam como registrados | Esses meses não contam. |
| Gargalos repetidos no top 5 | Mantidos por ora: tratam do mesmo pilar, mas por ângulos diferentes (aumento e peso sobre a renda). |

typecheck OK; `npm test` 194/194, com 9 testes novos para esses casos, inclusive a chave antiga "dezembro". Tela conferida sem erros de página.

## Ressalva da segunda rodada (app: commit 2a2e7e0)
- Quando a fonte da receita muda no ano (entradas em uns meses, produtos em outros), o app deixa de comparar as metades do ano e de medir a constância: mostra "—". Antes, isso gerava uma queda falsa, por exemplo "faturamento caiu 70%".
- No custo fixo, o texto omite "(R$ X a mais no período)" quando esse valor é zero.
- `npm test` 195/195, com mais 1 teste para esse caso; typecheck OK.
