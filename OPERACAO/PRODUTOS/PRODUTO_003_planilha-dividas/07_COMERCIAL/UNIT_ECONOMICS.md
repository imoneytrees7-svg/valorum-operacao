# Unit economics: Cabe no Mês
- Produto: PRODUTO_003_planilha-dividas · Fase: F06 · Tarefa: T-0042
- Autor: Engenheiro de Ofertas · Data: 2026-12-23 · Versão: v1

> Contas por venda, não previsão de vendas nem de faturamento. Fórmulas de `MODELO_UNIT_ECONOMICS.md` (v2), sem arredondar no meio. O script está no fim.
> **[DADO OBSERVADO]** = lido na página oficial, por ferramenta que extrai trechos. **N/D** = sem dado.

## 1. Resposta curta (Kiwify, venda pelo CNPJ)

| | R$ 29,90 (sem cupom) | R$ 19,90 (com cupom) |
|---|---|---|
| Taxa da plataforma | R$ 5,18 (17,3%) | R$ 4,28 (21,5%) |
| **Líquido por venda, antes de imposto e reembolso** | **R$ 24,72** | **R$ 15,62** |
| Custo máximo de aquisição, sem imposto nem reembolso | R$ 24,72 | R$ 15,62 |
| Custo máximo no pior cenário da seção 4 | R$ 18,08 | R$ 11,28 |
| **Vendas para cobrir cada R$ 100,00 gastos** | **5 (até 6)** | **7 (até 9)** |

O custo máximo é o ponto de lucro zero, não uma meta. A tarifa de saque (R$ 3,67 por pedido) fica fora da conta por venda.

## 2. Taxas conferidas (acesso em 23/12/2026)

| Plataforma | Taxa por venda | Tarifa de saque | Taxa em caso de reembolso | Fonte |
|---|---|---|---|---|
| **Kiwify** | 8,99% + R$ 2,49 | R$ 3,67 por pedido | Devolvida ao vendedor. Reembolso de boleto custa R$ 3,67 | [Taxas](https://ajuda.kiwify.com.br/pt-br/article/quais-sao-as-taxas-da-plataforma-1ems3wq/) · [Reembolso](https://ajuda.kiwify.com.br/pt-br/article/como-reembolsar-a-compra-de-um-cliente-1j71zt7/) |
| Ticto | 6,99% + R$ 2,49 | R$ 9,60 abaixo de R$ 100,00; R$ 4,80 acima. Mínimo de R$ 50,00 | Devolvida com abatimento; valor N/D | [Taxas](https://help.ticto.com.br/sou-produtor/saques-minha-carteira/taxas.md) · [Página inicial](https://ticto.com.br/) |
| Hotmart | 9,9% + R$ 2,49 | R$ 1,99, visto só no resultado da busca | N/D | [Taxas](https://hotmart.com/pt-br/taxa-hotmart) |

**Divergências nas próprias fontes:**
- **Ticto:** os [Termos de Uso](https://help.ticto.com.br/sobre-a-ticto/termos-e-politicas/termos-de-uso) falam em tarifa inicial de 9,9% + R$ 2,49. Usei os 6,99% das páginas de preço. Com 9,9%, o líquido iguala o da Hotmart.
- **Hotmart:** a mesma página mostra parte fixa de R$ 2,49 e de R$ 1. Usei R$ 2,49, que está na tabela e nas perguntas frequentes.
- **Ticto, campanha para produtos de até R$ 50,00:** pode isentar os 6,99%, mediante negociação. Não considerada. O repasse dos R$ 2,49 ao comprador deve ficar **desligado**, porque mudaria o preço anunciado.

## 3. Líquido por plataforma (sem imposto, reembolso ou saque)

| Plataforma | Taxa em R$ 29,90 | Líquido | Taxa em R$ 19,90 | Líquido |
|---|---|---|---|---|
| Ticto | R$ 4,58 | R$ 25,32 | R$ 3,88 | R$ 16,02 |
| **Kiwify** | R$ 5,18 | R$ 24,72 | R$ 4,28 | R$ 15,62 |
| Hotmart | R$ 5,45 | R$ 24,45 | R$ 4,46 | R$ 15,44 |

**Depois de um único saque**, a vantagem da Ticto some nas primeiras vendas com cupom:

| Vendas a R$ 19,90 | Kiwify | Ticto |
|---|---|---|
| 1 | R$ 11,95 | Abaixo do mínimo de saque |
| 4 | R$ 58,81 | R$ 54,48 |
| 5 | R$ 74,43 | R$ 70,49 |
| 7 | R$ 105,68 | R$ 107,33 |

São exemplos de conta, não estimativa de vendas. A diferença de taxa é pequena demais para decidir a plataforma.

## 4. Imposto e reembolso

**Todos os percentuais abaixo são [HIPÓTESE] e precisam de contador.**
- **0%:** se a empresa for MEI, o imposto é um valor fixo por mês. Em 2026, são R$ 86,05 para serviços e R$ 82,05 para comércio ([gov.br](https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/perguntas-frequentes)) [DADO OBSERVADO]. Só conta como custo deste produto se passar a existir por causa dele.
- **6% e 15,5%:** faixas de exemplo do modelo da operação. A página da lei abriu, mas a leitura não chegou às tabelas de alíquotas; não foram reconferidas.
- **Venda no CPF:** outra tributação. Alíquota N/D.
- **Reembolso de 0%, 5% e 10%:** faixa de teste. Não temos histórico.

Margem por venda na Kiwify, que é também o **custo máximo de aquisição**:

| Imposto | Reembolso | R$ 29,90 | Vendas por R$ 100,00 | R$ 19,90 | Vendas por R$ 100,00 |
|---|---|---|---|---|---|
| 0% | 0% | R$ 24,72 | 5 | R$ 15,62 | 7 |
| 0% | 5% | R$ 23,49 | 5 | R$ 14,84 | 7 |
| 0% | 10% | R$ 22,25 | 5 | R$ 14,06 | 8 |
| 6% | 0% | R$ 22,93 | 5 | R$ 14,43 | 7 |
| 6% | 5% | R$ 21,78 | 5 | R$ 13,71 | 8 |
| 6% | 10% | R$ 20,64 | 5 | R$ 12,98 | 8 |
| 15,5% | 0% | R$ 20,09 | 5 | R$ 12,54 | 8 |
| 15,5% | 5% | R$ 19,08 | 6 | R$ 11,91 | 9 |
| 15,5% | 10% | R$ 18,08 | 6 | R$ 11,28 | 9 |

O modelo supõe imposto sobre o preço cheio, taxa devolvida no reembolso e nenhum imposto sobre venda devolvida. O reembolso por boleto acrescenta R$ 3,67 e está fora da tabela.

**Num reembolso,** a pessoa recebe tudo o que pagou: R$ 29,90 ou R$ 19,90. O líquido daquela venda vai a zero, ou a R$ 3,67 negativos no boleto.

## 5. Custos

| Custo | Valor | Situação |
|---|---|---|
| Produção | N/D | `LANCAMENTOS.csv` só tem o cabeçalho |
| Entrega por venda | R$ 0,00 | Área de membros sem custo na Kiwify |
| E-mail e contagem de visitas | R$ 0,00 | Só dentro dos limites grátis (ver `OFERTA.md`) |
| Hospedagem da página | N/D | Depende do plano atual da Vercel |
| Endereço, contador e INPI | N/D | Nada contratado; exige aprovação |

**Se for preciso contratar um endereço**, vendas por mês só para pagá-lo, com 5% de reembolso e imposto de 0% a 15,5% [HIPÓTESE]:

| Opção | Custo por mês | A R$ 29,90 | A R$ 19,90 |
|---|---|---|---|
| Endereço comercial | R$ 29,90 (plano anual, R$ 358,80) | 2 | 3 |
| Endereço fiscal | R$ 80,00 | 4 a 5 | 6 a 7 |

Preços de uma única empresa, a [Company Hero](https://www.companyhero.com/escritorio-virtual), em 23/12/2026. É exemplo de custo, não recomendação de fornecedor.

## 6. Quando o dinheiro fica disponível (Kiwify)
- Pix e boleto: 2 dias corridos. Cartão: 15 dias ([fonte](https://ajuda.kiwify.com.br/pt-br/article/em-quanto-tempo-as-vendas-sao-liberadas-para-saque-152ll49/)).
- **Há uma reserva:** o maior valor entre 4% dos últimos 30 dias e a maior venda dos últimos 14 dias ([fonte](https://ajuda.kiwify.com.br/pt-br/article/como-funciona-a-reserva-de-seguranca-do-saldo-frnn6u/)). [HIPÓTESE] Com poucas vendas, o valor da primeira pode ficar preso por cerca de 14 dias.
- Juntar vendas antes de sacar dilui os R$ 3,67.

## 7. Limitações
- As taxas podem mudar: reconferir na semana da publicação e no painel da conta.
- Contestação de cartão, nota fiscal e antecipação não entraram.
- Não há meta, taxa de conversão nem projeção de faturamento.

## 8. Script das contas
```python
from decimal import Decimal as D, ROUND_CEILING
taxas = {"Kiwify": D("0.0899"), "Ticto": D("0.0699"), "Hotmart": D("0.099")}
for nome, t in taxas.items():
    for p in (D("29.90"), D("19.90")):
        print(nome, p, "liquido", p - (p*t + D("2.49")))
for i in (D("0"), D("0.06"), D("0.155")):
    for r in (D("0"), D("0.05"), D("0.10")):
        for p in (D("29.90"), D("19.90")):
            mc = (1-r) * (p - (p*taxas["Kiwify"] + D("2.49")) - p*i)
            print(i, r, p, "margem", mc,
                  "vendas/R$100", (100/mc).to_integral_value(ROUND_CEILING))
```
