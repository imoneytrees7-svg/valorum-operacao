# Revisão dos Termos de Uso e da Política de Privacidade para venda por assinatura

- Produto: PRODUTO_001_valorum · Tarefa: T-0032 · Departamento: Qualidade
- Autor: Revisor de Conformidade BR · Revisor previsto: Verificador de Conformidade Legal · Data: 2026-12-22 · Versão: v2 (correções R1 a R3 e recomendações a a e da 1ª revisão)
- Documento revisado: rascunho do humano de 21/12/2026 (docx "Termos de Uso e Política de Privacidade"), lido a partir do texto extraído. O docx **não foi alterado** e **nada dele foi enviado a serviço externo**.
- Comparado com: `06_MARKETING/landing/privacidade.html` e a página `/privacidade` no ar (leitura em 2026-12-22, sem login), `06_MARKETING/MAPA_DE_AFIRMACOES.md`, `04_PRODUCAO/E2EE_SINCRONIZACAO.md` §6, `02_VALIDACAO/VALIDACAO.md`, `DIRETORIA/DECISOES.md` (D-013).

> **Isto não é parecer jurídico.** O texto aponta riscos e lacunas e propõe redações para discussão. Tudo marcado **[PARA ADVOGADO]** é decisão jurídica e precisa de validação profissional antes de publicar ou cobrar. As "sugestões de redação" são rascunhos, não cláusulas validadas.

## Fontes legais usadas (acesso em 2026-12-22)
| Sigla | Norma | URL oficial |
|---|---|---|
| CDC | Lei 8.078/1990 (texto compilado) | https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm |
| D7962 | Decreto 7.962/2013 (comércio eletrônico) | https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm |
| D11034 | Decreto 11.034/2022 (SAC) — **revogado** pelo Decreto 13.135/2026, segundo a própria página do Planalto | https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/decreto/D11034.htm |
| D13135 | Decreto 13.135, de 09/10/2026 (novo SAC), publicado no DOU de 13/10/2026, em vigor desde 02/11/2026; revoga o Decreto 11.034/2022 no art. 24 (confirmado no Planalto pelo Verificador de Conformidade Legal na 1ª revisão) | https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/decreto/d13135.htm |
| LGPD | Lei 13.709/2018 | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm |
| MCI | Lei 12.965/2014 (Marco Civil da Internet) | https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm |
| ANPD-2 | Resolução CD/ANPD nº 2/2022 (agentes de pequeno porte; art. 11 dispensa o encarregado, mas exige canal com o titular) | https://www.gov.br/anpd (texto consultado em cópia oficial: https://www.gov.br/palmares/pt-br/midias/arquivos-menu-acesso-a-informacao/legislacao/resolucao-cd-anpd-n2-2022.pdf) |
| BCB-402 | Resolução BCB nº 402/2024 (Pix Automático; o pagador pode cancelar a autorização a qualquer momento) | https://www.bcb.gov.br/content/estabilidadefinanceira/pix/guia_pix_automatico.pdf |
| CPC | Lei 13.105/2015, art. 63 (eleição de foro) | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm |

Conferidos por leitura direta nesta data: CDC arts. 6º III e IV, 25, 39 III e V, 46, 49, 51 I, IV, X, XI, XIII, 54 §§ 2º a 4º, 101 I; D7962 arts. 2º, 4º e 5º; D11034 arts. 1º, 2º e 14; D13135 arts. 1º, 12, 13, 20, 21 e 25. Os demais dispositivos (LGPD, MCI, CPC, ANPD, BCB) são citados de memória ou por resumo de busca e estão marcados **[conferir no texto oficial]** onde o detalhe importa.

Observação de vigência: [DADO OBSERVADO] a página do Planalto indica que o Decreto 11.034/2022 foi revogado pelo Decreto 13.135/2026. Pelo art. 1º do D13135, ele se aplica a produtos e serviços regulados pelo Poder Executivo federal e a serviços financeiros digitais sob regulação do Banco Central. [HIPÓTESE] Um app de controle financeiro que não movimenta dinheiro provavelmente **não** está no alcance direto; a plataforma de pagamento pode estar. Uso o D13135 como **referência de boa prática** para cancelamento. **[PARA ADVOGADO]** confirmar se a Valorum fica fora do alcance.

---

## 1. Resumo em 5 linhas
1. **O docx serve de base, mas só para uso gratuito por convite.** É um texto bem estruturado (SaaS, isenção de consultoria, LGPD, modo offline), e a Política já está quase toda no ar.
2. **Não tem nada de assinatura:** preço, renovação, reajuste, cancelamento, arrependimento, reembolso, inadimplência e plataforma de pagamento estão ausentes (CDC arts. 6º III, 31, 46, 49; D7962 arts. 2º, 4º, 5º).
3. **Tem cláusulas de risco** em contrato de adesão: isenção por falha da própria infraestrutura (5.2 "c"), aceite tácito de mudanças (7.1), licença "revogável" e suspensão unilateral (1.2, 6.2) e foro de eleição (7.3) (CDC arts. 25, 51 I, XI e XIII).
4. **A Política não descreve a nuvem como ela é hoje:** cópia cifrada no aparelho, com caminho técnico até a chave (I4), e dados irrecuperáveis sem a senha e o código de recuperação; também omite a consulta à B3, Google Fonts/cdnjs e os dados de cobrança.
5. **Impede cobrar hoje:** Termos não publicados e sem aceite ativo; endereço físico ausente (D7962 art. 2º II, D-013); cláusulas de assinatura inexistentes; Política sem pagamento; pendências já registradas (SEC-02, checklist do Supabase, enquadramento CVM da linha 3 do mapa) — **REPROVADO para cobrança até decisão humana e revisão de advogado.**

---

## 2. Campos "PREENCHER" a completar
Sem colar dados do humano. "Política no ar" indica se o campo já foi preenchido na página publicada.

| # | Onde no docx | Campo | Política no ar |
|---|---|---|---|
| P1 | Termos, preâmbulo | Razão social completa | Preenchido |
| P2 | Termos, preâmbulo | CNPJ | Preenchido |
| P3 | Termos, preâmbulo | Endereço da sede (cidade/UF, CEP) | **Ausente** (D-013). Obrigatório em página de venda: D7962 art. 2º II |
| P4 | Termos 2.4 | Canal de contato para credenciais comprometidas | — (Termos não publicados). O docx sugere uma caixa com o domínio do site; a política no ar usa outra caixa. **Confirmar que a caixa escolhida existe e é monitorada** |
| P5 | Termos 7.3 | Comarca do foro | — (ver item 4.4: recomendo trocar a cláusula) |
| P6 | Termos e Política, cabeçalho | Data "Última atualização" (entre colchetes) | Preenchido (21/12/2026). Atualizar na nova versão |
| P7 | Política §1 | Razão social e CNPJ da controladora | Preenchido |
| P8 | Política §1 | Sede | **Ausente** (linha retirada, D-013) |
| P9 | Política §1 | Encarregado (DPO): nome ou setor | Preenchido como "atendimento pelo canal abaixo". Ver lacuna L13 |
| P10 | Política §1, §7, §10 | Canal do titular (e-mail de privacidade) | Preenchido com outra caixa. Usar **o mesmo** canal nos três pontos e nos Termos |
| P11 | Política §10 | Comarca do foro | Preenchido. Ver item 4.4 |

Campos que **faltam** no docx e terão de existir: preço e periodicidade de cada plano; nome da plataforma de pagamento; prazos de tolerância na inadimplência e de guarda após cancelamento; regra de reajuste; duração do teste grátis (se houver).

---

## 3. Lacunas para venda por assinatura

> **Aviso — cláusulas que dependem de função no app.** Os trechos marcados **[DEPENDE DE IMPLEMENTAÇÃO]** descrevem funções que **não existem hoje** no app nem no site: área "Minha assinatura", botão de cancelar, e-mails automáticos de aviso e confirmação, regras de acesso durante a suspensão e registro da versão aceita dos Termos. **Nenhum desses trechos pode ser publicado antes de a função existir e ser testada.** Publicar a promessa sem a função seria afirmar funcionalidade inexistente (Regras §1; CDC art. 37 §1º). Até lá, usar a alternativa indicada em cada trecho (ex.: pedido pelo canal de atendimento) ou retirar o trecho.

Risco: **alto** = impede cobrar ou expõe a sanção/nulidade provável; **médio** = gera conflito ou reclamação previsível; **baixo** = melhoria.

### L1. Preço e forma de pagamento — risco ALTO
- **Base:** CDC art. 6º III (informação adequada e clara), art. 31 (oferta com preço e condições), art. 46 (cláusula que o consumidor não pôde conhecer não o obriga); D7962 art. 2º IV e V (despesas adicionais; condições integrais, modalidades de pagamento) e art. 4º I (sumário do contrato antes da contratação).
- **Lacuna:** o docx não tem cláusula de preço nem de meios de pagamento.
- **Sugestão de redação:**
  > **Cláusula X — Planos, preço e pagamento.** X.1. O acesso pago à Plataforma é oferecido nos planos descritos na página de assinatura, com o preço total, a periodicidade da cobrança (mensal ou anual) e os meios de pagamento aceitos informados antes da contratação. Não há taxas adicionais além das indicadas nessa página. X.2. O pagamento é processado pela plataforma de pagamento indicada na página de assinatura ("Plataforma de Pagamento"), que atua como terceira. A VALORUM não recebe nem armazena o número completo do cartão. X.3. **[DEPENDE DE IMPLEMENTAÇÃO]** O preço vigente, a data da próxima cobrança e o histórico de pagamentos ficam disponíveis na área "Minha assinatura" [ou: são informados por e-mail a cada cobrança]. X.4. Pagamento por Pix Automático depende de autorização dada pelo USUÁRIO no aplicativo da sua instituição financeira, que pode ser cancelada por ele a qualquer momento nesse aplicativo; cancelar a autorização interrompe as cobranças futuras, e o acesso segue as regras da Cláusula [Cancelamento].
- Nota: [DADO OBSERVADO] o mapa de afirmações (linha 10) e a landing dizem que "o preço ainda não foi definido" e que pedir convite não gera cobrança. Ao cobrar, essas frases saem e o mapa precisa ser atualizado.

### L2. Renovação automática e aviso — risco ALTO
- **Base:** CDC art. 6º III, art. 46, art. 54 §4º (cláusula que limita direito deve ser destacada); D7962 art. 4º I (sumário destacando cláusulas que limitam direitos). [HIPÓTESE] Cobrança renovada sem informação clara prévia pode ser tratada como prática abusiva (CDC art. 39 III e V) **[PARA ADVOGADO]**.
- **Lacuna:** não há cláusula de renovação.
- **Sugestão de redação (destacada no texto):**
  > **X.5. Renovação automática.** **[DEPENDE DE IMPLEMENTAÇÃO]** (aviso por e-mail) A assinatura é renovada automaticamente ao fim de cada período (mês ou ano), pelo mesmo preço vigente, salvo cancelamento antes da data de renovação. No plano anual, a VALORUM enviará aviso ao e-mail cadastrado com pelo menos [7] dias de antecedência da renovação, informando a data e o valor da cobrança e como cancelar.

### L3. Reajuste — risco ALTO
- **Base:** CDC art. 51 X (nula a cláusula que permita variação unilateral de preço) e XIII (modificação unilateral após a celebração); art. 6º III.
- **Lacuna:** não há regra; a cláusula 7.1 (mudança por aviso e aceite tácito) poderia ser lida como autorização para mudar o preço, o que agrava o risco.
- **Sugestão de redação:**
  > **X.6. Reajuste.** O preço poderá ser reajustado no máximo uma vez a cada 12 meses, pela variação do [IPCA/IBGE] acumulada no período [ou: mediante aviso de novo preço]. O novo preço será comunicado por e-mail e na Plataforma com pelo menos [30] dias de antecedência e só valerá a partir da renovação seguinte ao aviso. Se não concordar, o USUÁRIO pode cancelar antes da renovação, sem multa, mantendo o acesso até o fim do período já pago.
- **[PARA ADVOGADO]:** se reajuste por "novo preço com aviso e direito de cancelar" (sem índice) é aceitável frente ao art. 51 X.

### L4. Teste grátis (se houver) — risco MÉDIO (ALTO se pedir cartão no início)
- **Base:** CDC art. 6º III, art. 31, art. 39 III (serviço sem solicitação prévia) e V; art. 37 §1º (publicidade enganosa, inclusive por omissão). Decisão da oferta está na T-0034; a VALIDACAO §"Condições" sugere 7 dias sem cartão (hipótese).
- **Sugestão de redação:**
  > **X.7. Período de teste.** Quando oferecido, o teste gratuito dura [7] dias corridos a partir da ativação. [Se não pedir cartão:] Ao fim do teste não há cobrança automática; para continuar, o USUÁRIO escolhe um plano. [Se pedir cartão:] A primeira cobrança, no valor de R$ [__], ocorrerá em [data exibida no checkout], salvo cancelamento antes dessa data. A VALORUM avisará por e-mail [2] dias antes do fim do teste.
- **Recomendação:** teste **sem cartão** elimina a maior parte do risco e simplifica a questão do arrependimento (L6).

### L5. Cancelamento online fácil e seu efeito — risco ALTO
- **Base:** CDC art. 51 XI (cancelamento unilateral só para o fornecedor é nulo); D7962 art. 4º V (atendimento eletrônico que permita cancelamento) e VI (confirmar o recebimento pelo mesmo meio), parágrafo único (resposta em até 5 dias); referência de boa prática: D13135 art. 20 §1º I e II (cancelamento pelo mesmo meio da contratação, efeitos imediatos) e art. 13 §1º I, aplicável a setores regulados.
- **Lacuna:** a cláusula 6.3 fala em "solicitar o encerramento da conta", não em cancelar a assinatura, e não diz por onde, nem o efeito.
- **Sugestão de redação:**
  > **Cláusula Y — Cancelamento.** Y.1. **[DEPENDE DE IMPLEMENTAÇÃO]** (botão na área "Minha assinatura" e confirmação automática; até existir, só pelo canal de atendimento, com confirmação manual) O USUÁRIO pode cancelar a assinatura a qualquer momento, sem multa e sem precisar justificar, pela própria Plataforma (menu "Minha assinatura" > "Cancelar") ou pelo canal de atendimento [e-mail]. A VALORUM enviará confirmação imediata do cancelamento por e-mail. Y.2. O cancelamento interrompe de imediato as cobranças futuras. O acesso pago continua até o fim do período já pago, sem reembolso proporcional desse período, salvo no exercício do direito de arrependimento (Cláusula Z) [ou: salvo no plano anual, em que o valor proporcional aos meses inteiros não usados será devolvido — decisão do humano]. Y.3. Cancelar a assinatura não apaga a conta. Os dados seguem a Cláusula [Dados após o fim da assinatura].
- **[PARA ADVOGADO]:** se reter o valor do plano **anual** cancelado no início sem devolução proporcional é válido (risco de desvantagem exagerada, art. 51 IV e §1º).

### L6. Arrependimento de 7 dias e reembolso — risco ALTO
- **Base:** CDC art. 49 ("no prazo de 7 dias a contar de sua assinatura ou do ato de recebimento do produto ou serviço") e parágrafo único (valores pagos devolvidos de imediato, monetariamente atualizados); D7962 art. 5º (meios claros; mesma ferramenta da contratação; estorno comunicado à administradora do cartão; confirmação imediata). VALIDACAO H-003: termo inicial pendente.
- **Lacuna:** ausente no docx.
- **Sugestão de redação:**
  > **Cláusula Z — Direito de arrependimento.** Z.1. O USUÁRIO pode desistir da assinatura em até 7 (sete) dias contados da [primeira cobrança paga] **[PARA ADVOGADO: termo inicial]**, pelo mesmo meio usado na contratação ou pelo canal de atendimento, sem justificativa. Z.2. O valor pago será devolvido integralmente, pelo mesmo meio de pagamento: no cartão, a VALORUM solicitará à Plataforma de Pagamento o cancelamento ou o estorno na fatura; no Pix, a devolução será feita em até [__] dias úteis. Z.3. **[DEPENDE DE IMPLEMENTAÇÃO]** (confirmação automática; até existir, confirmação manual pelo canal) A VALORUM confirmará por e-mail o recebimento do pedido de desistência.
- **[PARA ADVOGADO]:** (a) termo inicial (H-003): contratação, primeira cobrança após teste, ou liberação do acesso; (b) se cada **renovação** reabre o prazo de 7 dias; (c) se o teste grátis seguido de cobrança altera a contagem. Posição conservadora para discussão: contar da primeira cobrança paga e devolver 100%.

### L7. Inadimplência, suspensão e prazo para exportar/apagar dados — risco ALTO
- **Base:** CDC art. 6º III, art. 51 IV (desvantagem exagerada); LGPD art. 18 II e V (acesso e portabilidade), art. 16 (término do tratamento); MCI art. 7º X (exclusão definitiva ao término da relação, a requerimento, ressalvada a guarda obrigatória).
- **Lacuna:** o docx prevê suspensão só por violação/fraude (6.2) e não trata de falta de pagamento nem do destino dos dados.
- **Fato técnico relevante:** [DADO OBSERVADO] o app exporta backup cifrado ou legível pelo próprio usuário (MAPA linha 28; BASE_TECNICA §1). Com a sincronização cifrada no aparelho, a exportação útil depende do **usuário** entrar com a senha. Por isso a suspensão **não deve bloquear o login e a exportação**.
- **Sugestão de redação:**
  > **Cláusula W — Falta de pagamento.** W.1. **[DEPENDE DE IMPLEMENTAÇÃO]** Se uma cobrança não for aprovada, a VALORUM avisará por e-mail e tentará nova cobrança por até [__] dias. W.2. **[DEPENDE DE IMPLEMENTAÇÃO]** (acesso de leitura e exportação durante a suspensão) Persistindo a falta de pagamento, a assinatura será suspensa: o USUÁRIO continua podendo entrar, consultar e **exportar** seus dados, mas não poderá [editar/sincronizar] até regularizar. W.3. Após [90] dias de suspensão, a conta poderá ser encerrada, com aviso por e-mail pelo menos [15] dias antes, e os dados da nuvem serão eliminados conforme a Política de Privacidade. A cópia local que estiver no aparelho do USUÁRIO não é apagada pela VALORUM.

### L8. O que acontece com os dados ao cancelar — risco ALTO
- **Base:** LGPD arts. 9º (informação sobre forma e duração do tratamento), 15 e 16 (término e conservação; art. 16 vale para todos os dados ao fim do tratamento), 18 VI (só para dados tratados com base no consentimento); MCI art. 7º X e art. 15 (guarda de registros de acesso por 6 meses pelo provedor de aplicação); obrigação fiscal sobre registros de cobrança **[PARA CONTADOR]**.
- **Lacuna:** Política 6.3 é genérica ("pelo período necessário"); não há prazos.
- **Sugestão de redação (Termos + Política):**
  > **Dados após o fim da assinatura.** Depois do cancelamento, a conta passa para [modo leitura/gratuito] e os dados da nuvem ficam guardados por [__] dias para que o USUÁRIO possa reativar ou exportar. Passado esse prazo, ou antes, se o USUÁRIO pedir a exclusão da conta, os dados financeiros da nuvem são eliminados em até [30] dias. Ficam guardados apenas: (a) registros de acesso, por 6 meses (Marco Civil, art. 15); (b) registros de pagamento e notas fiscais, pelo prazo exigido pela legislação fiscal; (c) o necessário para exercício de direitos em processo. A cópia local no aparelho é controlada pelo USUÁRIO e pode ser apagada por ele limpando os dados do navegador.
- **[N/D]** Não localizei na documentação técnica uma função de **excluir conta** pelo próprio usuário. Se não existir, a exclusão será por pedido ao canal, e o prazo precisa ser cumprido manualmente.

### L9. Plataforma de pagamento como terceira/operadora na Política — risco ALTO
- **Base:** LGPD arts. 9º V (informação sobre uso compartilhado), 5º VI e VII, 37 a 39 (controlador e operador), 33 (transferência internacional, se houver); D7962 art. 4º VII (mecanismos de segurança para pagamento).
- **Lacuna:** a Política §5.2 lista só infraestrutura e autoridades. [HIPÓTESE] Plataformas de pagamento costumam atuar como **controladoras independentes** em parte do tratamento (antifraude, prevenção à lavagem de dinheiro, obrigações próprias), e não só como operadoras **[PARA ADVOGADO]** — conferir nos termos da plataforma escolhida (T-0033).
- **Sugestão de redação (Política, nova alínea em 5.2):**
  > c) **Plataforma de pagamento** [nome], que recebe os dados necessários para processar a assinatura (nome, e-mail, CPF [se exigido], dados do cartão ou autorização Pix) e trata esses dados também conforme a política de privacidade dela, disponível em [link], inclusive para prevenção a fraudes e cumprimento de obrigações legais próprias.

### L10. Dados de cobrança tratados e quem guarda o cartão — risco ALTO
- **Base:** LGPD arts. 6º III (necessidade), 7º V (execução de contrato) e II (obrigação legal, ex.: fiscal), 9º, 46; D7962 art. 4º VII.
- **Lacuna:** a Política §2 não tem categoria "dados de pagamento"; a tabela de bases legais (§3) não cobre cobrança nem emissão de nota.
- **Sugestão de redação (Política, novo 2.4 e nova linha em §3):**
  > **2.4. Dados de assinatura e pagamento:** plano contratado, datas e valores de cobrança, situação do pagamento, identificador da assinatura na Plataforma de Pagamento e, quando exigido para pagamento ou emissão de nota, nome e CPF. **A VALORUM não recebe nem armazena o número completo do cartão, o código de segurança ou a senha bancária**: esses dados são informados diretamente na página da Plataforma de Pagamento, que pode guardar o cartão de forma tokenizada para as renovações.
  >
  > §3, nova linha: *Cobrança da assinatura, emissão de comprovantes/notas e atendimento a pedidos de reembolso* → execução de contrato (art. 7º, V) e cumprimento de obrigação legal ou regulatória (art. 7º, II).
- **Requisito técnico (para a operação):** o checkout deve ser hospedado pela plataforma (página ou componente dela), para que nenhum dado de cartão passe pelo servidor da Valorum. Confirmar na T-0033.

### L11. Criptografia no aparelho e perda de senha = dados irrecuperáveis — risco ALTO
- **Base:** CDC art. 6º III, art. 31 e art. 37 §1º (omissão de dado essencial); LGPD arts. 6º VI (transparência) e 9º; Regras §1 ("omitir limitações relevantes" é proibido).
- **Lacuna:** o docx e a Política falam só de "criptografia local no modo offline" (Termos cl. 3; Política §4 e §6.1). Não dizem que a cópia da nuvem é cifrada no aparelho, **nem** que perder senha e código de recuperação torna os dados da nuvem irrecuperáveis, **nem** o limite I4. Para um serviço pago, isso afeta diretamente o que o consumidor compra.
- **Fato técnico e redação já aprovada:** [DADO OBSERVADO] MAPA linhas 27 e 27b, landing no ar: *"Na nuvem: a cópia sincronizada fica vinculada à sua conta, e quem opera o serviço tem acesso técnico a ela. Guarde o código de recuperação que o app mostra no primeiro acesso à versão atual: se você perder a senha e também esse código, os dados da nuvem não poderão ser recuperados."* E2EE_SINCRONIZACAO §6.2 proíbe dizer que "a Valorum não consegue ler seus dados" enquanto I4 existir.
- **Inconsistência adicional:** Termos 3.1 e Política 4.1 tratam a cópia local como opcional ("quando o USUÁRIO opta pela utilização do acesso offline"). [DADO OBSERVADO] BASE_TECNICA §1: os dados ficam num cofre IndexedDB cifrado no aparelho e são sincronizados com o Supabase; a cópia local é o funcionamento normal, não uma opção. Corrigir.
- **Sugestão de redação (Termos, nova 3.4, em destaque; e Política, novo §4.3):**
  > **3.4. AVISO IMPORTANTE — perda de senha.** Os dados financeiros são cifrados no seu aparelho antes de serem enviados para a nuvem. A chave que abre esses dados é protegida pela sua senha e por um código de recuperação que o app mostra no primeiro acesso à versão atual. **Se você perder a senha e também o código de recuperação, os dados da nuvem não poderão ser recuperados**, nem pela VALORUM, e a assinatura não dá direito a essa recuperação. Guarde o código em local seguro e exporte backups periodicamente.
  >
  > **Política 4.3.** Para sincronizar, a cópia vai para a nuvem vinculada à sua conta. O servidor vê informações técnicas (sua conta, quais meses têm registros, quando foram alterados e o tamanho aproximado). Hoje a mesma senha que protege a chave é usada para entrar na conta e passa pelo serviço de login, e quem opera o serviço tem acesso técnico à cópia sincronizada.
- **Condição de uso (obrigatória):** as redações 3.4 e 4.3 acima descrevem a criptografia da nuvem e **só podem ser usadas** quando todas as condições do E2EE_SINCRONIZACAO §6.1 forem verdadeiras: (a) versão nova no ar na web e no mobile, com as antigas bloqueadas; (b) SEC-02 corrigida; (c) testes em staging (§5.3) aprovados; (d) texto aprovado pelo Revisor de Conformidade BR. A linha 27 do MAPA_DE_AFIRMACOES registra que a comunicação da criptografia na nuvem espera a SEC-02. **Até lá, Termos e Política usam só a redação das linhas 27 e 27b do mapa:** "Na nuvem: a cópia sincronizada fica vinculada à sua conta, e quem opera o serviço tem acesso técnico a ela. Guarde o código de recuperação que o app mostra no primeiro acesso à versão atual: se você perder a senha e também esse código, os dados da nuvem não poderão ser recuperados." O aviso de irrecuperabilidade é obrigatório nas duas fases.
- **Atenção:** a frase "nem pela VALORUM" precisa de checagem: ela é verdadeira quanto a **recuperar** sem senha e código (E2EE_SINCRONIZACAO §6.1, segundo bloco), mas não pode ser lida como "a Valorum não consegue ler". Se houver dúvida, retirar "nem pela VALORUM". Redação final: Marketing + Revisor de Conformidade BR, com o mapa atualizado.

### L12. Canal de atendimento — risco MÉDIO
- **Base:** D7962 art. 2º II (endereço físico e eletrônico), art. 4º V e VI e parágrafo único (atendimento eletrônico eficaz; confirmação imediata; resposta em até 5 dias); referência: D13135 art. 21 (7 dias corridos; 48 horas para cobrança indevida), se aplicável **[PARA ADVOGADO]**.
- **Lacuna:** o docx só tem canal para credenciais (2.4) e para privacidade; não há canal de atendimento comercial (cobrança, reembolso, cancelamento).
- **Sugestão de redação:**
  > **Atendimento.** Dúvidas, reclamações, pedidos de cancelamento, desistência ou reembolso podem ser feitos pelo e-mail [__] [e pelo formulário na Plataforma]. A VALORUM confirma o recebimento automaticamente e responde em até 5 (cinco) dias. Endereço para correspondência: [endereço físico].

### L13. Encarregado e incidentes — risco BAIXO a MÉDIO
- **Base:** LGPD art. 41; ANPD-2 art. 11 (agente de pequeno porte pode não indicar encarregado, mas deve manter canal com o titular; exceção para tratamento de alto risco, art. 3º) **[conferir no texto oficial]**; LGPD art. 48 e a regulamentação da ANPD sobre comunicação de incidentes, que fixa prazo em dias úteis **[conferir no texto oficial]**.
- **Ponto:** dados financeiros pessoais em volume e sistemas novos podem aproximar o caso de "alto risco" **[PARA ADVOGADO]**. A Política diz "prazo razoável" para comunicar incidente; trocar pela referência ao prazo regulamentar.
- **Sugestão:** "Encarregado: [nome ou função]. Contato: [canal]." e "A VALORUM comunicará à ANPD e aos titulares afetados no prazo previsto na regulamentação da ANPD."

### L14. Aceite ativo e cópia do contrato — risco ALTO
- **Base:** CDC art. 46 (sem oportunidade de conhecimento prévio, não obriga), art. 54 §§ 3º e 4º (termos claros, caracteres legíveis, destaque para limitações); D7962 art. 4º I (sumário antes da contratação), III (confirmar aceitação) e IV (contrato em meio que permita conservação, imediatamente após a contratação).
- **Lacuna:** o preâmbulo usa aceite por uso ("ao realizar o cadastro... ou acessar a Plataforma por qualquer meio"). Para cobrança, isso é frágil.
- **Sugestão:** no checkout, caixa **não marcada** "Li e aceito os Termos de Uso e a Política de Privacidade" com links; resumo da assinatura (preço, periodicidade, renovação, como cancelar, 7 dias) logo acima do botão de pagar; e-mail de confirmação com o resumo e link/PDF da versão aceita; registro da versão aceita, data e hora **[DEPENDE DE IMPLEMENTAÇÃO]**. Nenhuma dessas peças existe hoje; a caixa de aceite e o registro precisam ser implementados e testados antes da primeira cobrança.

### L15. Outros pontos de informação — risco MÉDIO
| Ponto | Base | Sugestão |
|---|---|---|
| Consulta à B3: o app envia código e classe do ativo a uma função do servidor (MAPA linha 5) | LGPD art. 9º | Citar na Política, §2 ou §5 |
| Google Fonts e cdnjs recebem o IP de quem visita a página (MAPA linha 30; D-013) | LGPD art. 9º V; art. 33 | Citar na Política, §5 e §8 |
| Transferência internacional (provedor de nuvem): região do servidor **N/D** | LGPD art. 33 e regulamentação da ANPD sobre cláusulas-padrão **[conferir no texto oficial]** | Confirmar a região; nomear os provedores ou as categorias e o mecanismo usado **[PARA ADVOGADO]** |
| Idade mínima / capacidade para contratar | Código Civil arts. 3º a 5º; LGPD art. 14 | "A assinatura é destinada a maiores de 18 anos" |
| Enquadramento CVM do planejador ("quantidade a comprar", meta de 35%) | MAPA linhas 3 e 4 (pendentes de advogado); Termos 1.3 | A cláusula 1.3 ajuda, mas não resolve o que a tela mostra. Cobrar por um recurso com esse enquadramento em aberto aumenta o risco **[PARA ADVOGADO]** |
| Lei 14.181/2021 (superendividamento) | CDC arts. 54-A a 54-G | [HIPÓTESE] Baixa pertinência: a Valorum não concede crédito. Só passa a importar se houver parcelamento do plano anual com juros. Evitar expressões como "saia das dívidas" na oferta |
| Enquadramento tributário e emissão de nota da receita de assinatura | Legislação fiscal | **[PARA CONTADOR]** confirmar se o enquadramento e a atividade registrada do CNPJ permitem essa receita e como emitir comprovante/nota |

---

## 4. Cláusulas do docx com risco

### 4.1. Cláusula 5.2 "c" — isenção por ataques à infraestrutura da própria Valorum — risco ALTO
- **Texto:** "danos oriundos de falhas de segurança no dispositivo local do USUÁRIO ou de ataques de malware externos à infraestrutura da VALORUM".
- **Problema:** a primeira parte (aparelho do usuário) é defensável; a segunda isenta o fornecedor por falha de segurança **do seu próprio serviço**. Base: CDC art. 25 (vedada cláusula que exonere ou atenue a obrigação de indenizar), art. 51 I (nula a que exonere responsabilidade por vícios), art. 14 (responsabilidade do fornecedor de serviço) **[conferir no texto oficial]**; LGPD arts. 42 a 44 (responsabilidade do controlador quando não fornece a segurança esperada) e art. 46.
- **Sugestão:**
  > c) danos decorrentes de falhas de segurança no dispositivo do USUÁRIO, do compartilhamento de credenciais pelo USUÁRIO ou da perda da senha e do código de recuperação, ressalvadas as hipóteses em que a VALORUM tenha deixado de adotar as medidas de segurança que dela se podia esperar.
- Retirar "ataques de malware externos à infraestrutura da VALORUM". O caput "na extensão máxima permitida pela legislação" não salva a cláusula perante o CDC.

### 4.2. Cláusula 5.2 "a" e 5.1 — limitação geral — risco MÉDIO
- "Lucros cessantes" e "perdas patrimoniais" decorrentes de decisões do usuário: coerente com a natureza informativa (1.3), mas, por ser limitação de direito, deve estar **destacada** (CDC art. 54 §4º). Em 5.1, "sem garantir disponibilidade ininterrupta" é aceitável; para serviço pago, recomendo acrescentar: "Interrupções prolongadas por causa atribuível à VALORUM [acima de __ dias seguidos] darão direito a [crédito proporcional / cancelamento sem ônus]" (CDC art. 20, vício do serviço **[conferir no texto oficial]**).

### 4.3. Cláusula 7.1 — aceite tácito de alterações — risco ALTO
- **Problema:** CDC art. 51 XIII (modificação unilateral do conteúdo ou qualidade após a celebração) e X (variação de preço). Em contrato pago, "continuar usando" não substitui concordância com mudança relevante.
- **Sugestão:**
  > 7.1. A VALORUM poderá atualizar estes Termos para adequação legal, regulatória ou operacional, com aviso pela Plataforma e por e-mail pelo menos [30] dias antes da vigência. Alterações que reduzam funcionalidades contratadas, criem obrigações ou alterem preço só valerão a partir da renovação seguinte, e o USUÁRIO que não concordar poderá cancelar sem multa, com acesso até o fim do período pago [e reembolso proporcional, se o plano for anual]. Mudanças relevantes exigirão novo aceite expresso na Plataforma.

### 4.4. Cláusula 7.3 (e Política §10) — foro de eleição com "renúncia expressa" — risco MÉDIO
- **Problema:** em contrato de adesão de consumo, o CDC garante ao consumidor propor no seu domicílio a ação de responsabilidade civil do fornecedor (art. 101 I); para os demais litígios, a proteção vem da regra geral contra cláusulas abusivas, e a cláusula de foro que dificulte a defesa do consumidor pode ser declarada ineficaz (CDC art. 51 IV; CPC art. 63 §3º **[conferir no texto oficial]**). A ressalva final do docx reduz o risco, mas "único competente... com renúncia expressa a qualquer outro" contradiz a ressalva e confunde.
- **Sugestão:**
  > 7.3. Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro do domicílio do USUÁRIO consumidor para resolver eventuais conflitos.
- A Política no ar já tem foro preenchido com ressalva ao consumidor; alinhar com a mesma redação.

### 4.5. Cláusulas 1.2 e 6.2 — licença "revogável" e suspensão unilateral — risco ALTO (para assinantes)
- **Problema:** CDC art. 51 XI (cancelamento unilateral só para o fornecedor) e IV. Para um assinante pago, revogar ou suspender sem regra de devolução é desvantagem exagerada.
- **Sugestão:** em 1.2, trocar "revogável" por "válida enquanto a conta estiver ativa e a assinatura em dia, nos termos destes Termos". Em 6.2, acrescentar: "Fora dos casos de violação destes Termos ou de fraude, se a VALORUM encerrar o serviço ou a conta do USUÁRIO, devolverá o valor proporcional ao período pago e não usado e avisará com pelo menos [30] dias de antecedência, garantindo o prazo para exportar os dados."

### 4.6. Cláusula 3.3 — perda de dados offline "sem qualquer responsabilidade" — risco BAIXO a MÉDIO
- O aviso é verdadeiro e útil (MAPA linha 24), mas a formulação absoluta pode esbarrar no art. 25 do CDC. **Sugestão:** manter como **aviso** ("o que não foi sincronizado existe só no aparelho; limpar o navegador apaga essa cópia; exporte um backup") e trocar "não cabendo à VALORUM qualquer responsabilidade" por "a VALORUM não tem como recuperar dados que nunca foram sincronizados".

### 4.7. Preâmbulo e 2.1 — aceite por uso e acesso "a critério exclusivo" — risco MÉDIO
- Ver L14 (aceite ativo). Em 2.1, "aprovação... a critério exclusivo da VALORUM" serve para o convite gratuito; para venda aberta, recusa de venda a quem paga pode configurar prática abusiva (CDC art. 39 IX **[conferir no texto oficial]**). **Sugestão:** se a venda for aberta, descrever critérios objetivos (ex.: e-mail confirmado, maior de 18 anos).

---

## 5. Diferenças entre o docx e a Política no ar
[DADO OBSERVADO] Comparei o texto extraído do docx com `06_MARKETING/landing/privacidade.html` e com a página `/privacidade` lida em 2026-12-22 (sem login). A página no ar e o arquivo local coincidem nos pontos conferidos (títulos 1 a 10, data, rótulos do §1, ausência de "Sede", foro preenchido).

| # | Ponto | Docx (21/12) | Política no ar |
|---|---|---|---|
| D1 | Razão social e CNPJ | (a preencher) | Preenchidos |
| D2 | Sede | (a preencher) | **Linha removida** (D-013) |
| D3 | Encarregado (DPO) | (a preencher: nome ou setor) | "atendimento pelo canal abaixo" |
| D4 | Canal do titular | Sugestão de caixa com o domínio do site | Outra caixa, de provedor de e-mail gratuito |
| D5 | Foro | (a preencher) | Preenchido, com ressalva ao consumidor |
| D6 | Formatação dos títulos | Caixa alta | Só a inicial maiúscula |
| D7 | Conteúdo dos §§ 2 a 9 | — | **Idêntico** ao docx. Portanto as lacunas L8 a L11, L13 e L15 valem **também para a página que já está no ar** |
| D8 | Termos de Uso | Existem no docx | **Não publicados** (D-013) |

Pontos que **nenhuma** das duas versões cobre: pagamento/cobrança, plataforma de pagamento, consulta à B3, Google Fonts/cdnjs, criptografia da cópia na nuvem, limite I4, código de recuperação e irrecuperabilidade. A D-013 já registrava como pendente "citar a criptografia de ponta a ponta da nova versão e os serviços Google Fonts e cdnjs".

Observação: a Política no ar foi enviada pelo humano como "versão temporária" (comentário no HTML). Ela já se refere à "relação contratual" e à "execução de contrato", mas os Termos não estão no ar. **[PARA ADVOGADO]** se publicar a Política sem os Termos traz algum problema adicional.

---

## 6. Quem decide o quê

### O humano decide
1. Preço, planos (mensal/anual), plataforma de pagamento e meios (cartão, Pix Automático) — T-0033 e T-0034.
2. Se haverá teste grátis e se ele pedirá cartão (recomendação: sem cartão).
3. Regra de cancelamento do plano anual (acesso até o fim do período ou devolução proporcional).
4. Prazos: tolerância na inadimplência, guarda após cancelamento, aviso de renovação e de reajuste.
5. Endereço físico a publicar e caixa de e-mail oficial única (atendimento e privacidade).
6. Se indica encarregado nominal ou mantém canal (ANPD-2).
7. Contratar advogado (e contador) antes de cobrar — exige aprovação registrada (Regras §3 e §4).

### O advogado decide [PARA ADVOGADO]
1. Termo inicial do arrependimento (H-003), efeito nas renovações e no teste grátis.
2. Validade da retenção do valor do plano anual após cancelamento e da regra de reajuste.
3. Redação final das cláusulas de limitação de responsabilidade (5.1, 5.2), suspensão (6.2), alterações (7.1) e foro (7.3).
4. Papel da plataforma de pagamento (operadora ou controladora independente) e transferência internacional.
5. Se o tratamento é de "alto risco" para fins da ANPD-2 e o prazo de comunicação de incidente.
6. Enquadramento CVM do planejador (MAPA linhas 3 e 4) antes de cobrar por ele.
7. Se a Valorum está fora do alcance do Decreto 13.135/2026.
8. **[PARA CONTADOR]** enquadramento tributário e emissão de comprovante/nota.

### A operação faz (sem aprovação extra, dentro do repositório)
1. Consolidar uma versão de trabalho dos Termos + Política com as sugestões acima, marcada "rascunho para advogado" (nova tarefa; não altera o docx do humano).
2. Atualizar o `MAPA_DE_AFIRMACOES.md` quando houver preço (linha 10) e quando a redação de criptografia da Política for definida (linhas 27 e 27b).
3. Especificar no app: caixa de aceite não marcada, resumo antes do pagamento, e-mail de confirmação com a versão aceita, botão "Cancelar assinatura" na área da conta, botão de desistência nos 7 dias, aviso de renovação anual e manutenção do login e da exportação durante a suspensão (exige tarefa de engenharia; deploy só com aprovação).
4. Verificar se existe exclusão de conta pelo usuário (N/D hoje) e, se não, prever o fluxo.
5. Conferir na plataforma escolhida (T-0033): checkout hospedado por ela, tokenização do cartão, estorno pela API, cancelamento de Pix Automático e notificações (webhook).
6. Lembrar os pré-requisitos já registrados antes de qualquer cobrança: SEC-02 (senha 6 a 8), checklist do Supabase (AUDITORIA_SEGURANCA §3) e separação de segredos (E2EE R1) se a oferta destacar a criptografia.

---

## Parecer do autor (para a Diretoria)
**Para cobrar: REPROVADO até decisão humana e revisão de advogado.** O docx é uma boa base para o uso gratuito e já sustenta a Política no ar, mas não contém as cláusulas de assinatura e tem quatro cláusulas que um contrato de adesão pago não deve manter como estão (5.2 "c", 7.1, 1.2/6.2, 7.3). Os riscos jurídicos listados em §6 ("O advogado decide") exigem profissional.

## Limitações desta revisão
- Li o texto extraído do docx, não o arquivo Word (formatação, destaques e notas de rodapé não conferidos).
- Dispositivos marcados **[conferir no texto oficial]** foram citados de memória ou por resumo de busca.
- Não entrei no app; os fatos técnicos vêm da documentação da operação (MAPA, BASE_TECNICA, E2EE_SINCRONIZACAO).
- Pesquisa na web feita só com termos genéricos; nenhum dado do humano ou trecho do docx foi enviado.
