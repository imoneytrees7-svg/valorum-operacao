# Oferta: Cabe no Mês
- Produto: PRODUTO_003_planilha-dividas · Fase: F06 · Tarefa: T-0042
- Autor: Engenheiro de Ofertas · Data: 2026-12-23 · Versão: v1

> Preparação, sem autorização para publicar, criar contas ou gastar. Fontes abertas em 23/12/2026, por ferramenta que extrai trechos. **[DADO OBSERVADO]** = está na fonte; **[HIPÓTESE]** = interpretação nossa; **N/D** = sem dado. `{chaves}` = falta preencher.

## 1. Resposta curta

| Tema | Decisão ou recomendação |
|---|---|
| Preço | R$ 29,90 sem cupom; R$ 19,90 com cupom de cadastro (D-016) |
| Plataforma | **Kiwify**, com conta no CNPJ antes da primeira venda. Ticto é a reserva |
| Vendedor | CNPJ da Valorum (D-018) |
| Order bump e upsell | **Nenhum agora** |
| E-mail e cupom | MailerLite, plano grátis |
| Contar visitas | Cloudflare Web Analytics, grátis e sem cookies |
| Recuperação de compra | Não ligar no lançamento |

**Conferir antes de tudo: o nome registrado no CNPJ.** Registramos "68.288.824 VALORUM DASH". Esse começo com o número do CNPJ é o padrão do MEI, mas no MEI o número vem seguido do **nome da pessoa**, e o MEI não pode trocá-lo ([gov.br](https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/perguntas-frequentes)). Abra o Cartão CNPJ e veja o campo "Nome empresarial":
- **Só VALORUM DASH:** o plano atende ao pedido de não mostrar o nome.
- **Tem o seu nome:** ele aparecerá no checkout da Kiwify e deve constar na página de venda. Trocar de plataforma não resolve. O caminho é perguntar ao contador sobre outro tipo de empresa. Custo: N/D.

## 2. O que a pessoa recebe
- Planilha em branco em `.xlsx`, com 5 abas e sem macros: Comece aqui, Meu mês, Minhas dívidas, Comparar propostas e Acompanhamento.
- Planilha de exemplo, com dados fictícios.
- Guia rápido em PDF, de até 4 páginas.

É a mesma entrega nos dois preços. **A produção ainda não terminou:** conferir esta lista nos arquivos finais antes de publicar.

**Texto principal:**
> **Cabe no Mês**
> Liste suas dívidas, veja quanto sobra no mês e compare propostas de acordo com as contas que você informar.

**Argumentos, cada um ligado a uma entrega:**

| Argumento | Onde está |
|---|---|
| Veja quanto sobra depois das contas essenciais | Meu mês |
| Compare até 3 propostas para uma dívida e veja se a parcela cabe na sobra | Comparar propostas |
| Funciona mesmo sem saber os juros, com menos informações no resultado | Minhas dívidas |
| Registre pagamentos no mesmo arquivo | Acompanhamento |

**Não dizer:** "única", "limpe seu nome", "saia das dívidas" ou "funciona no celular" antes do teste. Comparar propostas já existe de graça; o valor está em reunir tudo no mesmo arquivo.

## 3. Preço e cupom

### 3.1 Por que estes preços
- [DADO OBSERVADO] A pesquisa encontrou 7 preços, de R$ 3,90 a R$ 47,90, com mediana de R$ 29,99.
- **R$ 19,90 tem sustentação razoável. R$ 29,90, fraca:** uma rival com aba de dívidas custa [R$ 14,90](https://editorajm.com.br/planilha-controle-financeiro/), embora não funcione no celular nem no Google Planilhas.
- O público tem pouco dinheiro. Se alguém paga, e em qual preço, segue [HIPÓTESE].
- Sobram R$ 24,72 e R$ 15,62 por venda, antes de imposto e reembolso (`UNIT_ECONOMICS.md`).

### 3.2 Texto da página
> **R$ 29,90**, pagamento único.
> **Com cupom de cadastro: R$ 19,90** (R$ 10,00 de desconto). Deixe seu e-mail e enviamos o cupom, válido até {DD/MM/AAAA}.
>
> [Comprar por R$ 29,90] [Receber o cupom]

Se houver parcelamento, escrever perto do preço: "No cartão, parcelar tem acréscimo de 3,49% ao mês, mostrado antes de pagar." Esse acréscimo é pago pelo comprador ([Kiwify](https://ajuda.kiwify.com.br/pt-br/article/como-funciona-o-parcelamento-no-checkout-1um5p52/)). Mais simples: pedir pagamento só à vista. O artigo não mostra como desligar o parcelamento.

### 3.3 Regras do cupom
1. Vale só para esta planilha, até a data informada. A Kiwify pede início e fim.
2. A data é real: aparece na página e no e-mail. Se mudar, atualizar os dois. Sugestão: 90 dias, sem contador nem "últimas horas".
3. Só o e-mail é obrigatório. Nome é opcional. Aceitar ofertas do Valorum **não** é condição.
4. O código vai apenas por e-mail e não entra no link público.
5. R$ 29,90 fica à venda sem cadastro durante toda a oferta.
6. Não prometer "um uso por pessoa": o artigo da Kiwify não mostra esse limite.
7. Nunca escrever "de R$ 29,90 por R$ 19,90".

### 3.4 Atenção: o cupom da Kiwify é em porcentagem
O [artigo](https://ajuda.kiwify.com.br/pt-br/article/cupons-de-desconto-l808xv/) aceita de 1% a 95% e não diz se há casas decimais. Isso muda o preço final:

| Desconto | Preço |
|---|---|
| 33% | R$ 20,03 |
| **33,44% ou 33,45%** | **R$ 19,90** |
| 34% | R$ 19,73 |

**Teste obrigatório:** cadastrar 33,44% e conferir R$ 19,90 no checkout. Se não aceitar, criar uma [segunda oferta](https://ajuda.kiwify.com.br/pt-br/article/o-que-e-e-como-criar-uma-oferta-1v4f33b/) de R$ 19,90, com link próprio enviado por e-mail. Nesse caso, trocar "cupom" por "link com desconto de cadastro" em todos os textos, com o seu aval.

## 4. Reembolso
> **Você tem 7 dias para desistir.** O prazo conta da compra ou do recebimento do acesso, o que ocorrer por último. Escreva para valorumdash@gmail.com. Se preferir, ou se não respondermos, use reembolso.kiwify.com.br. Não precisa explicar o motivo. Devolvemos todo o valor que você pagou.

- O link da Kiwify vale por 7 dias da compra ([fonte](https://ajuda.kiwify.com.br/pt-br/article/como-faco-para-pedir-o-reembolso-de-um-produto-que-comprei-1kfom3h/)). Se o acesso atrasar, o reembolso é feito por nós, no painel.
- Conferir os pedidos todo dia útil. Sem promessa de resultado.

## 5. Order bump e upsell: não agora
- Não existe complemento pronto e útil sozinho. Criar um só para aumentar o valor é proibido.
- Dificulta saber se a planilha, por si, interessa.
- O público tem pouco dinheiro.

Reavaliar só depois de vendas reais e de pedidos espontâneos de compradores.

## 6. Plataformas

### 6.1 O que o comprador vê sobre o vendedor

| Onde | Kiwify | Ticto | Hotmart |
|---|---|---|---|
| Checkout | **Razão social** no CNPJ, ou nome completo no CPF. Não pode ser trocada por nome comercial ([K1]) | **Nome público**, editável; pode aparecer conforme a configuração ([T1]) | N/D |
| E-mail de compra | Nome da empresa ([K1]) e contato do produtor ([K2]); campos exatos N/D | "Dados de contato do Produtor" ([T2]); campos exatos N/D | N/D |
| Fatura do cartão | "Kiwify" ([K3]) | "TICTO" ([T3]); há também um prefixo editável ([T4]) | Nome editável, até 22 caracteres ([H1], só na busca) |
| Área de membros | Nome de exibição e e-mail de suporte, escolhidos por nós ([K4]) | N/D | Nome público editável, na página do produto (só na busca) |
| Endereço do vendedor | Não citado nas páginas lidas | Não citado nas páginas lidas | N/D |
| Recebedor no Pix | N/D | N/D | N/D |

**Só o nome comercial?** No checkout, a Ticto parece permitir; a Kiwify não. Mas isso não basta: a página precisa mostrar **nome empresarial e CNPJ** de qualquer forma (Decreto 7.962/2013, art. 2º, I). Por isso a exibição não decide a plataforma; o nome registrado no CNPJ, sim. A nota fiscal e a consulta pública do CNPJ também podem mostrar dados da empresa.

### 6.2 Comparação

| Critério | Kiwify | Ticto | Hotmart |
|---|---|---|---|
| CNPJ | Aceita. A mudança de CPF para CNPJ é **irreversível** ([K5]) | Aceita, com documentos da empresa e do sócio ([T5]) | Regras iguais para CPF e CNPJ (só na busca) |
| Taxa | 8,99% + R$ 2,49 | 6,99% + R$ 2,49; os termos citam 9,9% | 9,9% + R$ 2,49; a página também mostra R$ 1 |
| Cupom | Só porcentagem | Porcentagem ou **valor fixo**, até 90% ([T6]) | Porcentagem (só na busca) |
| Entrega do arquivo | Área de membros grátis; até 10 anexos de 100 MB por conteúdo ([K6]). `.xlsx` não é citado: **testar** | Anexos listados: PDF, imagens e EPUB, **sem `.xlsx`** ([T7]) | N/D |
| Liberação do dinheiro | Pix e boleto 2 dias; cartão 15 dias | Pix no dia; boleto 2 dias; cartão 30 dias na ajuda ou "até 2 dias" na página inicial | 30 dias; antecipação paga |
| Saque | R$ 3,67, sem limite | R$ 9,60 abaixo de R$ 100,00; mínimo R$ 50,00 | R$ 1,99 (só na busca) |
| Tema dívidas | Proíbe prometer "limpar nome sujo no Serasa e similares" e conteúdo com link externo ([K7]) | Nada específico; veda produtos financeiros e promessa de ganho fácil ([T8]) | Nada específico; veda promessa de lucro garantido e omissão de contato obrigatório ([H2]) |

**Outras lojas da pesquisa:** Mercado Livre e Etsy recusaram a leitura. A Professorlândia é voltada a materiais para professores e não combina com o produto. Da Eduzz, as taxas são N/D no nosso mapa. Nenhuma foi avaliada para esta venda.

### 6.3 Recomendação: Kiwify
1. Entrega arquivos em "diversos formatos" pela área de membros, segundo a busca na ajuda oficial. Na Ticto, a planilha não aparece entre os anexos aceitos.
2. Devolve a taxa quando há reembolso e tem saque mais barato para poucas vendas.
3. As fontes de taxa e prazo são coerentes. As da Ticto se contradizem.

**O preço dessa escolha:** R$ 0,60 a menos por venda de R$ 29,90 e R$ 0,40 na de R$ 19,90, em relação à Ticto; cupom em porcentagem; razão social fixa.

**Mudar para a Ticto se** a Kiwify recusar o `.xlsx` ou o produto, e a Ticto confirmar por escrito o anexo e a taxa.

**CPF, só como referência:** a Kiwify aceita, mas mostraria o nome completo do titular no checkout; não atende à D-018.

### 6.4 Configuração, depois da aprovação
- [ ] Passar a conta para CNPJ **antes** de abrir o checkout. Em conta CPF, aparece o nome completo.
- [ ] Nome de exibição "Valorum" e suporte valorumdash@gmail.com. Em branco, a Kiwify usa o nome da empresa e o e-mail da conta.
- [ ] Duas compras de teste, a R$ 29,90 e R$ 19,90. Fotografar checkout, e-mail, Pix, fatura e área de membros. **Se surgir nome, CPF ou e-mail pessoal, não publicar.**
- [ ] Anexar os 3 arquivos e baixar em computador e celular.
- [ ] Não preencher pixel. Manter desligado o Agente Recuperador, que chama o cliente pelo WhatsApp ([fonte](https://ajuda.kiwify.com.br/pt-br/article/como-ativar-o-agente-recuperador-de-vendas-no-meu-produto-1x6xse1/)).
- [ ] Perguntar à Kiwify sobre links externos no arquivo. Até a resposta, nenhum link.

As compras de teste e a conta exigem aprovação registrada.

## 7. Endereço: ainda bloqueia a publicação
O Decreto 7.962/2013, art. 2º, II pede endereço físico e eletrônico na página ([lei](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm)). O e-mail sozinho não basta.

| Opção | Custo | Cuidado |
|---|---|---|
| Endereço já registrado no CNPJ | R$ 0,00 | Se for a sua casa, ela fica exposta na página |
| Endereço comercial contratado | R$ 29,90 por mês no plano anual (R$ 358,80), na [Company Hero](https://www.companyhero.com/escritorio-virtual) | Confirmar por escrito o uso em página de venda e o repasse de correspondência |
| Endereço fiscal contratado | R$ 80,00 por mês, mesma fonte | Pode exigir mudar o cadastro do CNPJ; contador e prefeitura confirmam |
| Caixa Postal dos Correios | R$ 186,80 por ano, lido só no resultado da busca em [correios.com.br](https://www.correios.com.br/receber/encomenda/saiba-mais-nacional); a página não abriu | [HIPÓTESE] Pode não valer como endereço físico. Consultar advogado |

**Sugestão:** se o endereço do CNPJ não for residencial, usar esse. Se for, pedir ao contador e ao advogado que confirmem um endereço comercial. Nunca usar endereço de terceiros sem autorização.

Rodapé da página:
> {Nome empresarial igual ao Cartão CNPJ} · CNPJ 68.288.824/0001-42 · {endereço} · valorumdash@gmail.com

## 8. Captura do e-mail e envio do cupom
**Duas ferramentas novas, além da Kiwify:** MailerLite e Cloudflare. Ambas exigem conta e aprovação.

O plano grátis do MailerLite permite 250 contatos, 2.500 e-mails por mês, 3 automações e 3 formulários ([preços](https://www.mailerlite.com/pricing)). Os e-mails levam a marca do MailerLite. É suficiente para os primeiros 200 visitantes. O Brevo não mostrou limites na página lida: N/D.

1. A página própria recebe o formulário do MailerLite, com e-mail, nome opcional e uma caixa **desmarcada** para o Valorum.
2. **Automação 1, todos:** envia o cupom, com o texto 5.4 de `REGRAS_CAPTURA_PLANILHA_DIVIDAS.md`.
3. **Automação 2, só quem marcou a caixa:** envia o pedido de confirmação (texto 5.5).
4. **Automação 3, quem clicou em confirmar:** move a pessoa para o grupo "Valorum confirmado". Só esse grupo recebe ofertas.

**Cuidados:**
- A confirmação automática do formulário vem ligada ([fonte](https://www.mailerlite.com/help/how-to-use-double-opt-in-when-collecting-subscribers)). Desligar, para o cupom não depender dela. A confirmação do Valorum é a da automação 2.
- Testar se a caixa cria o grupo e se o clique move o contato no plano grátis. A ajuda descreve os dois recursos, mas não confirma o plano.
- Conferir se ficam gravados a data, o texto e a versão do aceite. Se não, manter registro à parte.
- Ao chegar a 200 contatos, revisar o limite. Não contratar plano sem aprovação.
- Citar as ferramentas e o envio de dados ao exterior na política de privacidade.

**Hospedagem:** o plano grátis da Vercel é só para uso pessoal ou não comercial ([termos](https://vercel.com/legal/terms), seção 4). Uma página que vende não cabe nele. Conferir o plano atual do site; se for o grátis, usar outra hospedagem gratuita que permita venda, a verificar pela Tecnologia.

## 9. Contar visitas sem pixel da Meta
Usar o **Cloudflare Web Analytics**: grátis, sem cookies e sem identificar a pessoa ([fonte](https://www.cloudflare.com/web-analytics/)).

| O que contar | Onde |
|---|---|
| Visitas à página | Cloudflare, "Visits" |
| Cadastros | MailerLite |
| Vendas a R$ 29,90 e a R$ 19,90 | Kiwify |
| Reembolsos | Kiwify |

- **Limite:** "Visits" conta entradas vindas de outro site ou de link direto, não pessoas ([definição](https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/)). A mesma pessoa pode contar duas vezes. Por isso, a regra abaixo usa **200 visitas**.
- Anotar os números toda segunda-feira e descontar nossos testes.
- Nos links divulgados, identificar só o canal, nunca a pessoa.
- Ajustar o item 8 da política de privacidade, que hoje só prevê o estritamente necessário.

## 10. Recuperação de compra

**No lançamento, não enviar.** Quem abandona o checkout não autorizou contato. E a caixa atual autoriza conteúdos e ofertas **do Valorum**, não lembrete da planilha. O consentimento vale para a finalidade informada (LGPD, art. 8º, §4º).

**O que já ajuda sem novo contato:** o e-mail do cupom traz o botão de compra, a validade e o atendimento. Quem escrever pedindo ajuda recebe resposta.

**Para usar no futuro**, criar outra caixa desmarcada e opcional, com revisão de Conformidade:
> [ ] Quero receber um lembrete por e-mail antes de o cupom vencer.

Uma única mensagem, só para quem marcou e ainda não comprou:
> **Assunto:** Seu cupom vale até {DD/MM}
>
> Olá{, nome}! Você pediu este lembrete.
>
> O cupom {CÓDIGO} vale até {DD/MM/AAAA}. Com ele, a planilha sai por R$ 19,90. Sem cupom, R$ 29,90.
>
> [Usar meu cupom]
>
> Este é o único lembrete. Se não quiser mais, não precisa fazer nada.
> [Cancelar lembrete] · [Política de Privacidade] · {rodapé da seção 7}

Sem WhatsApp, SMS, desconto extra ou a palavra "dívida" no assunto.

## 11. Quando parar
Limites da `VALIDACAO.md`, agora com a forma de contar. **[HIPÓTESE], a confirmar por você antes do lançamento.**

| Situação | O que fazer |
|---|---|
| Erro de cálculo confirmado | Suspender a venda, corrigir e avisar compradores |
| Dado pessoal do vendedor visível ou R$ 29,90 fora do ar | Pausar até corrigir |
| 200 visitas, sem cadastro nem compra | Parar e propor descarte |
| 200 visitas, com cadastro e sem compra | Rever oferta e preço uma vez, por mais 200 visitas. Sem compra, descartar |
| 30 dias e menos de 200 visitas | Falta alcance. Não concluir nada sobre a demanda |
| Uma compra de desconhecido, sem reembolso após 7 dias | Continuar e ouvir o comprador. Ainda não prova demanda ampla |
| 30 dias ou 50 vendas, com quase ninguém pagando R$ 29,90 | Revisar o preço sem cupom |

Se 1,5% das visitas comprassem, a chance de zero compra em 200 seria de cerca de 5%. A taxa é suposição, não previsão.

## 12. O que falta
**De você:**
1. Conferir o nome empresarial no Cartão CNPJ.
2. Informar o endereço que pode ser publicado.
3. Aprovar as contas na Kiwify, no MailerLite e na Cloudflare.
4. Confirmar os limites da seção 11.

**Do contador:** se o CNPJ cobre a venda de planilhas, qual o imposto e como emitir nota. A Kiwify deixa a nota ao comprador por conta do vendedor ([termos](https://kiwify.com.br/termos-de-uso/), 9.7).

**Da equipe:** trocar o rodapé e a identificação dos textos da T-0039 pelo nome exato do Cartão CNPJ.

## 13. Fontes e limitações
| Cód. | Página |
|---|---|
| K1 | https://ajuda.kiwify.com.br/pt-br/article/como-alterar-o-nome-do-vendedor-no-e-mail-de-acesso-1gecsvq/ |
| K2 | https://ajuda.kiwify.com.br/pt-br/article/como-entrar-em-contato-com-o-produtor-1qoi7wc/ |
| K3 | https://ajuda.kiwify.com.br/pt-br/article/como-faco-para-pedir-o-reembolso-de-um-produto-que-comprei-1kfom3h/ |
| K4 | https://ajuda.kiwify.com.br/pt-br/article/como-preencher-a-secao-suporte-ao-cliente-ao-criar-um-produto-1qe5rxs/ |
| K5 | https://ajuda.kiwify.com.br/pt-br/article/como-alterar-minha-conta-para-cnpj-1a0i1fp/ |
| K6 | https://ajuda.kiwify.com.br/pt-br/article/como-anexar-arquivos-1ivx4yd/ |
| K7 | https://kiwify.com.br/politica-de-conteudo/ (10/08/2026) |
| T1 | https://help.ticto.com.br/sou-produtor/conta-e-cadastro/como-alterar-o-nome-da-minha-conta-na-ticto.md |
| T2 | https://help.ticto.com.br/comprei-pela-ticto/reembolsos-e-suporte/como-contatar-o-vendedor-produtor.md |
| T3 | https://help.ticto.com.br/sobre-a-ticto/termos-e-politicas/termo-geral-de-compra-da-ticto |
| T4 | https://help.ticto.com.br/sou-produtor/meus-produtos/produtor/como-cadastrar-um-novo-produto.md |
| T5 | https://help.ticto.com.br/sou-produtor/primeiros-passos/envie-seus-documentos-apos-a-primeira-venda.md |
| T6 | https://help.ticto.com.br/sou-produtor/meus-produtos/produtor/gerenciamento-e-acoes-em-produtos/cupons.md |
| T7 | https://help.ticto.com.br/sou-produtor/area-de-membros-mozart/meus-conteudos/adicionar-aulas.md |
| T8 | https://help.ticto.com.br/sobre-a-ticto/termos-e-politicas/politica-de-produtos-proibidos.md |
| H1 | https://help.hotmart.com/pt-br/article/360041594231 (a página não mostrou o texto) |
| H2 | https://hotmart.com/pt-br/legal/politicas-de-uso (20/03/2026) |

Taxas, prazos e saques: fontes em `UNIT_ECONOMICS.md`.

- **"Só na busca"** = visto no resumo da busca; a página da Hotmart não mostrou o texto. Não usar como certeza.
- Nenhuma conta foi aberta: checkout, e-mails e Pix reais não foram vistos.
- O CNPJ não foi consultado em site externo; a dúvida sobre o nome vem dos nossos registros e da regra do MEI.
- Este documento não é parecer jurídico nem contábil.

## Nota da Diretoria (23/12/2026, após o parecer da T-0042)
- **Pergunta ao humano antes de abrir ou mudar a conta da Kiwify para CNPJ (mudança irreversível):** se o seu nome constar no campo "Nome empresarial" do Cartão CNPJ, você aceita que ele apareça ou prefere esperar a orientação do contador?
- **A Kiwify é recomendação provisória:** falta comprovar que aceita entregar arquivo `.xlsx`. Se recusar, conferir primeiro a Hotmart e depois a Ticto.
