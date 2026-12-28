# Página de Planos (T-0057, decisão D-028)

**Situação:** cópia local, **não publicada**. O site no ar não mudou. Publicar a página e os preços exige um pedido de aprovação próprio, depois da revisão de conformidade.

## O que foi pedido
O titular mandou a imagem de referência e o prompt "Planos, Entitlements & Polimento de Produto" (28/12/2026), com 3 planos no Pessoal e 3 no Empresarial, preços nos ciclos mensal, semestral e anual, e o item "Planos" com o selo "Em breve" no menu da página inicial.

Respostas do titular às perguntas da Diretoria:
- **Semestral:** entra.
- **Bloqueio por plano:** só quando a cobrança for ligada.
- **Recursos que o app não tem:** aparecem com a etiqueta "Em breve".

## Arquivos
| O quê | Caminho |
|---|---|
| Página `/planos` | `06_MARKETING/landing-v4/planos.html` |
| Script e configuração (`PLANOS_CONFIG`: planos, preços e recursos) | `06_MARKETING/landing-v4/planos.js` |
| Item "Planos" com o selo "Em breve" no menu | `06_MARKETING/landing-v4/index.html`: um link e o CSS do selo |
| Montagem do site | `09_LANCAMENTO/montar-site.mjs`: copia `planos.html` e `planos.js`, cria a rota `/planos` e aplica a mesma regra de segurança da página de vendas |
| Capturas | `04_PRODUCAO/capturas-planos/` |

## Como a página ficou
- **Cores e cabeçalho:** os da página de vendas (navy `#08172b` e dourado `#c7aa70`, as cores do app). Os códigos do prompt (`#0B1320` e `#D4A853`) são parecidos, mas a identidade já publicada prevalece.
- **Abas Pessoal e Empresarial:**
  - a pílula dourada desliza ao trocar de aba;
  - o endereço guarda a escolha (`/planos?tab=empresarial`);
  - dá para usar com as setas do teclado, como manda o padrão de abas acessíveis.
- **Barra de ciclo:** Mensal, Semestral e Anual.
  - Os preços mudam com uma contagem numérica, que é desligada para quem pede menos movimento no sistema.
  - Selos: "Cópia local criptografada", "Online e offline" e "Cancele quando quiser".
  - À direita: "Economize até X% no anual/semestral", calculado a partir dos preços e arredondado para baixo, para nunca anunciar mais do que o real.
- **Cartões:** 3 colunas.
  - O do meio (Patrimônio Pro e Corporate) tem borda dourada e a etiqueta **"Recomendado"**. O prompt dizia "Mais escolhido", mas ainda não há clientes que provem a frase.
  - Cada cartão mostra o preço por mês. No semestral e no anual aparecem também o valor mensal riscado, o total do período e o desconto.
  - No celular, os cartões ficam em uma coluna, com o recomendado primeiro.
- **Botão de cada plano:** "Solicitar convite", que leva ao app, com a nota "Assinaturas em breve. Hoje o acesso é por convite."
- **Recursos:** marcados com ✓ (já funciona), ✕ (não incluído) ou relógio com "Em breve" (ainda não existe). O rodapé explica o "Em breve".
- **As contagens da imagem de referência (11K+, 78K+) não entram,** porque seriam números inventados.

## Recursos conferidos no código (28/12/2026)
- **Já existem, marcados ✓:**
  - visão geral e meses com previsto e real; cartões e compras parceladas;
  - funcionamento sem internet com cópia cifrada;
  - patrimônio com ações, FIIs, renda fixa, proventos e alertas;
  - termômetro de saúde; auditoria e projeções com inflação; planejador;
  - Empresarial: modo simples e avançado, contas a pagar e a receber, contas bancárias, projeção de 7, 15 e 30 dias, custo fixo e runway, CAC, LTV, ROAS, margem por produto e simulador;
  - importação CSV/OFX e exportação CSV/PDF, construídas na T-0059.
- **Ainda não existem, marcados "Em breve":** vários cenários de projeção patrimonial, suporte prioritário, várias unidades ou CNPJs, vários usuários com níveis de permissão e histórico auditável.
- **Ficaram fora da lista:** "Auditoria de Maturidade" (não há tela com esse nome) e "Contas Bancárias PJ", que virou "Contas bancárias da empresa".

## Verificação
- **Navegador (Edge), 1440 e 390 px:**
  - as abas funcionam com clique e com o teclado;
  - os preços e as etiquetas mudam a cada ciclo;
  - não há rolagem lateral nem erros de página. O único 404 é o ícone da aba, que no site de verdade vem do app.
- **Sem JavaScript:** a página mostra um aviso no lugar dos cartões.
- **Menu da página inicial (901, 1000, 1180 e 1440 px):** fica em uma linha, sem invadir o botão Entrar. A 1000 px o selo quebrava; isso foi corrigido.

## Pontos para o Revisor de Conformidade
1. **Preços e descontos:**
   - os percentuais são calculados e arredondados para baixo;
   - o total do período é mostrado;
   - as regras de cancelamento do anual e do semestral (D-021) não aparecem na página.
2. **"Cancele quando quiser":** a D-021 diz que, no anual cancelado, o acesso vai até o fim do período, sem devolução proporcional.
3. **"Recomendado"** no plano do meio.
4. **Itens "Em breve"** numa página com preços.
5. **"Solicitar convite"** como botão de uma página de preços com a assinatura ainda fechada.

## Ajustes depois do parecer (28/12/2026)
Parecer do Revisor de Conformidade BR em `GESTAO/TAREFAS/T-0057.md`. Decisões do titular na D-029.
- **Bloqueante 1 (cancelamento):** o selo virou "Sem fidelidade". A nota diz: renovação automática com aviso, cancelar a renovação sem multa, no semestral e no anual acesso até o fim do período pago sem devolução proporcional, e desistência em 7 dias com todo o valor de volta. Semestral = anual (D-029). A redação ainda vai para o advogado.
- **Bloqueante 2 (Enterprise e Private):** os dois aparecem "Em breve", sem preço, com "Avise-me" (mailto). Não entram no cálculo do "Economize até".
- **Bloqueante 3 (importar e exportar):** mantidos com ✓ porque o app novo já os tem (b844e1d). **Condição:** a página só vai ao ar no mesmo pacote do app novo ou depois dele (mapa, linhas P5 e P6).
- **Bloqueante 4 (Planejador):** saiu como diferencial pago.
- **Bloqueante 5 (rodapé):** **continua aberto.** O titular ou o advogado precisa decidir o endereço físico e o link dos Termos de Uso.
- **Recomendados:** valor cobrado de uma vez em texto ("Cobrança única de R$ 924 a cada 12 meses. No plano mensal: R$ 97/mês."), sem preço riscado; "podem mudar até lá; vale o preço mostrado no momento da contratação"; Pessoal no nível Patrimônio Pro em todos os cartões; "impressão ou PDF pelo navegador"; "Histórico de alterações"; Essencial com "Auditoria e projeções"; Corporate com "Vários usuários"; afirmações P1 a P11 no `MAPA_DE_AFIRMACOES.md`.
- **Conferência:** Edge em 1440 e 390 px, sem rolagem lateral e sem erro de script (só o 404 do favicon, servido pelo app no site real); abas pelo teclado funcionam; sem JavaScript aparece o aviso.
