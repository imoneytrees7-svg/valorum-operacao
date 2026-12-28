# Preparação da publicação: Análise do ano em linguagem simples (T-0056)

Em 28/12/2026 o titular achou confusa a linguagem da Análise do ano. Ele pediu um texto simples e direto, usando a metáfora do balde só como base de raciocínio. A T-0055 reescreveu os textos, e o Revisor de Conformidade BR os revisou.

**Situação:** o pacote está pronto e testado. **Nada foi publicado.** Para publicar, falta o titular aprovar o pedido **A-0021** e rodar o script de publicação no terminal dele.

## Pacote
`C:\Users\User\Documents\VALORUM\publicar\site-aac01bc`

| Parte | Em relação ao que está no ar (site-2a2e7e0, publicado com o A-0020) |
|---|---|
| App (`/login`) | **Só o texto da Análise do ano muda.** São 2 commits sobre o 2a2e7e0: 5a7d108 (texto simples) e aac01bc (ajustes da conformidade). As contas não mudam |
| Página de vendas, `landing.js`, `entrada.js`, `lenis.min.js`, política, manifesto e `config.json` | Iguais, byte a byte |
| Banco de dados e formato dos dados salvos | Sem mudança |

## Conferências
- `teste-site.mjs`: **13 de 13 OK**.
- App: typecheck OK; `npm test` 197/197. Dois testes cobrem o texto:
  - um barra as palavras da metáfora (balde, torneira, ralo, água, vazamento) no texto visível;
  - outro confere que, sem saldo de conta, o resumo empresarial não fala de caixa.
- O pacote contém "Você recebeu" e não contém "balde".
- A saída completa foi conferida no Edge com um ano fictício, nas abas Pessoal e Empresarial.

## Como publicar (o titular, depois de aprovar o pedido)
1. Aprovar o pedido A-0021 no próprio terminal, como nos pedidos anteriores, digitando APROVO.
2. Rodar `node OPERACAO/PRODUTOS/PRODUTO_001_valorum/09_LANCAMENTO/publicar.mjs`.

O script só aceita o pacote site-aac01bc com o pedido A-0021, e esse pedido só com esse pacote.

**Para voltar atrás:** o pacote site-2a2e7e0, que está no ar agora, continua guardado. Republicá-lo exige um novo pedido.

## Depois do parecer (Verificador de Realidade: aprovado com ressalvas)
- **Ressalva 1, telas:** as capturas da Análise do ano com o texto final foram feitas com dados fictícios, em 1440 px e 390 px, nas abas Pessoal e Empresarial, sem erros de página. Estão em `04_PRODUCAO/capturas-analise-anual/`.
- **Ressalva 2, etiqueta "Problema" e título "Principais gargalos":** os dois ficam como estão. "Gargalos" é a palavra que o titular usou no pedido.
- **Ressalva 3, o `sw.js` também muda:** isso é esperado. Ele é o cache do próprio app.
