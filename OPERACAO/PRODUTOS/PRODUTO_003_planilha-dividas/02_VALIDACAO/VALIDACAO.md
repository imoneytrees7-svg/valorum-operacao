# Validação de produto
- Produto: PRODUTO_003_planilha-dividas · Fase: F02 · Tarefa: T-0040
- Autor: Gerente de Produto · Data: 23/12/2026 · Versão: v1

> Base: `01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md` (T-0038), parecer da T-0038 e `REGRAS_CAPTURA_PLANILHA_DIVIDAS.md` (T-0039). Fontes externas acessadas em 23/12/2026. N/D = sem dado.

## 1. Oportunidade avaliada
Planilha para listar dívidas, ver quanto sobra no mês e comparar propostas de acordo com essa sobra. Preço: R$ 29,90 sem cupom e R$ 19,90 com cupom de cadastro (D-016). O humano já escolheu o produto e autorizou a produção (`A-0016`). Esta validação define o tamanho da aposta e quando parar.

## 2. Critérios
| Critério | Evidência | Nota 1–5 | Observação |
|---|---|---|---|
| Demanda | [DADO OBSERVADO] 84,6 milhões de inadimplentes em outubro de 2026 ([Serasa](https://www.serasa.com.br/imprensa/inadimplencia-cresce-outubro-ritmo-alta-desacelera-serasa/)) | 2 | Mede o problema, não a compra. Dos 8 concorrentes só de dívidas, um tem avaliação visível: [nota 3,0, 2 avaliações](https://hotmart.com/pt-br/marketplace/produtos/planilha-de-controle-parcelamento-de-dividas/X67590523B) |
| Disposição a pagar | [DADO OBSERVADO] Preços pedidos vão de R$ 3,90 a R$ 47,90 (relatório, seção 6) | 2 | R$ 19,90 tem sustentação razoável; R$ 29,90, fraca. Preço pedido não prova venda |
| Concorrência | [DADO OBSERVADO] Ordem de quitação e comparação de acordo já existem de graça ([Calculadora Brasil](https://calculadorabrasil.com.br/negociar-dividas/)) | 2 | Uma [rival paga](https://hotmart.com/pt-br/marketplace/produtos/planilha-dividas-quitadas-bonus-super-oferta/Y82898721Y) também simula propostas |
| Diferenciação | [HIPÓTESE] Vale pagar para ter sobra do mês, propostas e pagamentos no mesmo arquivo | 3 | Nunca dizer "única" |
| Viabilidade de produção | 5 abas, fórmulas comuns, sem macros | 4 | Falta testar nos programas reais |
| Risco jurídico e de plataforma | Regras da T-0039 | 2 | Falta o endereço do fornecedor: bloqueia a publicação, não a produção |
| Custo para validar | Sem compra prevista na produção | 4 | Sem anúncio, o alcance é N/D |

As notas são julgamento do autor.

## 3. Sinais a favor
- [DADO OBSERVADO] 83% dos contratantes do Crédito do Trabalhador não sabiam os juros que pagavam ([Abefin, 2025, 800 entrevistados](https://abefin.org.br/pesquisa-revela-que-83-dos-trabalhadores-desconhecem-os-juros-da-propria-divida/)). Isso apoia uma comparação que funcione sem a taxa.
- [DADO OBSERVADO] Em grupos do Banco Central (2014), participantes citaram planilha de orçamento e cautela ao aceitar renegociação ([PDF](https://www.bcb.gov.br/pec/appron/apres/pesquisa_endividamento.pdf)). O estudo é antigo e não generalizável.
- [DADO OBSERVADO] Planilhas de controle financeiro geral mostram mais avaliações, até [161](https://hotmart.com/pt-br/marketplace/produtos/planilha-financeira-controle-seus-gastos/P93123180B). O sinal é do formato, não do recorte de dívidas.

## 4. Motivos contra
1. Quase não há sinal de compra em produtos só de dívidas.
2. As opções grátis são boas, e algumas nem pedem cadastro.
3. O público tem pouco dinheiro: comprar a planilha compete com pagar a dívida.
4. Um erro de fórmula pode prejudicar alguém vulnerável.
5. Não temos público próprio, anúncio nem prova social.
6. Quem baixar pode querer que alguém negocie por ela. A planilha não faz isso.

## 5. O que segue sem prova
| Ponto | Situação | Como descobrir |
|---|---|---|
| Alguém paga por este recorte | [HIPÓTESE] | Primeira compra real |
| R$ 29,90 é aceito sem cupom | [HIPÓTESE] | Vendas em cada preço |
| Janeiro ajuda a vender | [HIPÓTESE] | Visitas e compras por semana |
| Comparar com a sobra pesa na compra | [HIPÓTESE] | Pergunta opcional ao comprador, sem pedir valores nem credores |
| Funciona bem no celular | N/D | Teste no arquivo final |
| Interesse da lista no Valorum | N/D | Aceites na caixa opcional |

Nenhuma entrevista com comprador foi feita.

## 6. Riscos
| Risco | Probabilidade | Impacto | Mitigação |
|---|---|---|---|
| Ninguém comprar | Alta | Médio | Produto pequeno e regra de parada |
| Cálculo errado | Média | Alto | Casos de teste do brief, refeitos por outro agente |
| A pessoa ler o resultado como conselho | Média | Alto | Mostrar contas, nunca "aceite" ou "recuse" |
| Assumir parcela com o mês negativo | Média | Alto | Aviso claro e canais gratuitos |
| Link externo barrado pela Kiwify | Média | Médio | Nenhum link no arquivo até confirmação por escrito |
| Fórmula ou lista falhar no Google Planilhas ou no celular | Média | Alto | Só anunciar o que foi testado |

## 7. Quando parar
Limites propostos **[HIPÓTESE]**, a confirmar pelo humano antes do lançamento:

| Situação | Decisão |
|---|---|
| Algum caso de teste falha | Não publicar |
| 200 visitantes sem compra nem cadastro | Parar e propor descarte |
| 200 visitantes com cadastro, mas sem compra | Parar de ampliar; rever oferta e preço uma vez, por mais 200 visitantes. Sem compra, descartar |
| 30 dias no ar e menos de 200 visitantes | O problema é alcance: não concluir nada sobre a demanda; decidir se vale outro canal |
| Erro de cálculo relatado e confirmado | Suspender a venda, corrigir e avisar compradores |

**Por que 200:** se 1,5% dos visitantes comprassem, a chance de nenhuma compra em 200 visitas seria de cerca de 5%. A taxa de 1,5% é suposição, não previsão.

Contar visitas sem pixel da Meta e sem contradizer a política de privacidade. A forma de medir é N/D e precisa ser definida antes do lançamento.

## 8. Recomendação
**AJUSTAR e seguir com a versão mínima.** A escolha do humano está mantida, com 5 abas em vez de 6, sem bônus. Não ampliar antes da primeira venda real.

Confiança: média na utilidade, baixa na demanda paga. Uma compra de desconhecido muda essa leitura; 200 visitas sem interesse também.

> Esta validação não autoriza publicar, coletar dados, gastar ou enviar e-mails.

## Limitações
- As fontes de mercado foram lidas nas tarefas anteriores e não reabertas aqui.
- Os 7 preços da amostra não bastam para definir preço.

## Próximos passos
1. Verificador de Realidade: revisar este arquivo e o brief.
2. Produtor: montar a planilha conforme `03_PLANEJAMENTO/PRODUCT_BRIEF.md`.
3. Humano: informar o endereço do fornecedor e confirmar os limites da seção 7.
