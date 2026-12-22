# Rotina diária do Instagram da Valorum (crescimento orgânico)

> Processo da operação para o perfil da Valorum no Instagram, **antes de qualquer tráfego pago** (paid-media segue em stand-by).
> Não substitui `DIRETORIA/REGRAS_OPERACIONAIS.md`: em caso de conflito, as regras prevalecem.
> Como rodar: na sessão do Claude Code, digite **`/instagram-dia`**.

## Quem faz o quê

| Etapa | Quem | Departamento | Tempo do humano |
|---|---|---|---|
| 1. Pesquisa do dia | Pesquisador de Tendências | PESQUISA | — |
| 2. Pauta e textos | Estrategista de Redes Sociais (apoio: Curador de Instagram) | MARKETING | — |
| 3. Geração das imagens | Diretoria (`gerar-pecas.mjs`) | DESIGN | — |
| 4. Revisão de conformidade | Revisor de Conformidade BR | QUALIDADE | — |
| 5. Aprovação | **Humano** | — | 5 min |
| 6. Postagem | **Humano** (no app do Instagram ou no agendador gratuito da Meta) | — | 10 min |
| 7. Números | **Humano** anota; Repórter de Analytics analisa | DADOS | 2 min por dia, 15 min por semana |

Ninguém além do humano publica, responde comentários em nome da marca ou envia mensagens. A operação **não tem acesso** à conta do Instagram e não cria nenhuma conta, app ou ferramenta.

## Arquivos

```
OPERACAO/PRODUTOS/PRODUTO_001_valorum/
  01_PESQUISA/INSTAGRAM_PESQUISA_NICHO.md        base da pesquisa (assuntos, perfis, riscos, ideias)
  06_MARKETING/instagram/
    ESTRATEGIA_INSTAGRAM.md                      bio, pilares, frequência, calendário
    PECAS.md                                     como montar uma peça e lista das peças prontas
    DIARIO.md                                    uma linha por dia: pauta, revisão, aprovação, postagem
    diario/AAAA-MM-DD.md                         pesquisa e pauta do dia
    pecas/AAAA-MM-DD-<formato>-<tema>.json       texto de cada peça (slides, legenda, hashtags, fontes)
    gerar-pecas.mjs                              gera as imagens e a galeria
    saida/<id>/NN.png + legenda.txt              imagens prontas para postar
    saida/index.html                             galeria para revisar tudo de uma vez
  10_RESULTADOS/INSTAGRAM_METRICAS.md            o que medir e como
  10_RESULTADOS/instagram_acompanhamento.csv     números de cada post
```

## O dia, passo a passo

### 1. Pesquisa (Pesquisador de Tendências)
- Ler a pesquisa base, a estratégia e o `DIARIO.md` dos últimos 14 dias (não repetir tema).
- Buscar na web: notícias de finanças pessoais do dia ou da semana (endividamento, juros do cartão, datas como 13º, IR, volta às aulas, IPVA/IPTU), assuntos em alta e dúvidas recorrentes do público.
- Salvar em `diario/AAAA-MM-DD.md`, seção **Pesquisa**: 3 temas, cada um com a fonte (link e data) e o ângulo para a Valorum.
- Dado sem fonte não entra. Número que não foi conferido na fonte vira N/D.

### 2. Pauta e textos (Estrategista de Redes Sociais)
- Seguir o calendário da estratégia: **4 peças de feed por semana** (carrossel ou post) e **stories todos os dias** (2 a 4 por dia). Em dia sem feed, só stories.
- Escrever o JSON de cada peça em `pecas/` (modelo em `PECAS.md`), com a legenda, até 5 hashtags (limite atual do Instagram) e as fontes.
- Registrar em `diario/AAAA-MM-DD.md`, seção **Pauta**.

**Regras de texto (sempre):**
- Educar primeiro. O app aparece no fim, como uma forma de fazer, nunca como promessa.
- Sem promessa de economia, de enriquecimento ou de "sair das dívidas".
- Sem recomendação de investimento: nada de "compre", "melhor ação", "carteira recomendada" ou preço-alvo. Investimentos só como conceito ("o que é", "como acompanhar").
- Sem depoimento, cliente, seguidor, número de usuários ou resultado inventado. Valores de exemplo sempre marcados como "exemplo".
- Sem urgência ou escassez falsa. "Acesso por convite" é um fato e pode aparecer; "últimas vagas", não.
- Sobre a Valorum, só o que está no `06_MARKETING/MAPA_DE_AFIRMACOES.md` com status OK. Afirmação nova precisa de linha nova no mapa e do OK do revisor.
- **Criptografia:** valem as frases aprovadas na página (cópia do aparelho criptografada com a senha; aviso do código de recuperação). É proibido "ponta a ponta", "nem nós vemos", "100% seguro" e "auditado" (`04_PRODUCAO/E2EE_SINCRONIZACAO.md` §6.2).
- Imagem de tela do app só com valores de exemplo e o rótulo "Tela do app com valores de exemplo".

### 3. Geração das imagens (Diretoria)
```
cd OPERACAO/PRODUTOS/PRODUTO_001_valorum/06_MARKETING/instagram
node gerar-pecas.mjs pecas/AAAA-MM-DD-*.json
```
- Abrir as imagens e conferir: texto inteiro (sem cortes), legível, ortografia, rótulos de exemplo.
- Se aparecer `AVISO ... texto reduzido`, encurtar o texto e gerar de novo.

### 4. Revisão (Revisor de Conformidade BR)
- Revisar as imagens e as legendas do dia contra as regras acima e o mapa de afirmações.
- Parecer em `diario/AAAA-MM-DD.md`, seção **Revisão**: APROVADO ou REPROVADO, com o motivo.
- Reprovado volta para o passo 2. Nada segue para o humano sem esse OK.

### 5. Aprovação (humano)
- A Diretoria abre um pedido com a lista exata das peças:
  `node OPERACAO/ops.mjs aprovacao pedir --acao "publicar no Instagram da Valorum as peças <ids>" --escopo nenhum`
- O humano abre `saida/index.html`, confere e, se concordar, roda no próprio terminal:
  `node OPERACAO/ops.mjs aprovar A-xxxx`
- A aprovação vale só para as peças listadas. Para economizar tempo, a semana pode ser aprovada de uma vez (peças de segunda a domingo num único pedido, com `--validade 168`). Peça nova ou alterada precisa de outro pedido.

### 6. Postagem (humano)
- Postar no horário do calendário. A legenda está pronta em `saida/<id>/legenda.txt`.
- Carrossel: as imagens na ordem 01, 02, 03… Story: uma por vez. Onde o JSON pedir enquete ou caixa de pergunta, usar o adesivo do próprio Instagram.
- Link da bio: `https://www.valorumdash.com.br`.
- Depois de postar, avisar a sessão ("postei") ou marcar no `DIARIO.md` a data e a hora.
- Opção sem custo para postar menos vezes: agendar a semana inteira pelo Meta Business Suite (agendador gratuito da Meta). Usar só se o humano quiser. A operação não acessa a ferramenta.

### 7. Números (humano + Repórter de Analytics)
- Todo dia (2 min): copiar do Instagram Insights os números dos posts com 7 dias para `instagram_acompanhamento.csv`, como descrito em `10_RESULTADOS/INSTAGRAM_METRICAS.md`. Campo que não aparece = N/D, nunca zero.
- Toda segunda: o Repórter de Analytics compara formatos e pilares e escreve o resumo semanal. A estratégia da semana seguinte usa esse resumo.
- Sem metas nas primeiras 4 semanas: elas formam a linha de base.

## Ritmo
- **Diário:** pesquisa e stories; peça de feed nos 4 dias da semana previstos no calendário.
- **Semanal (segunda):** relatório de números, calendário da semana, pedido de aprovação da semana se o humano preferir.
- **Mensal:** revisar pilares, bio e destaques; registrar aprendizados em `MEMORIA/APRENDIZADOS.md`.
- **Quando parar e chamar o humano:** comentário ou mensagem com reclamação, pedido de suporte ou dúvida jurídica; qualquer assunto que envolva dados pessoais; tema regulatório incerto (investimentos, crédito); qualquer pedido de anúncio ou impulsionamento — o botão "Turbinar" é tráfego pago e precisa de decisão e aprovação próprias.

## Gatilho para começar o tráfego pago
Fica a critério do humano. Sugestão: só depois de 4 semanas de linha de base, com o preço definido e com uma forma de medir os pedidos de convite que vêm do Instagram (hoje o site não tem medição; ver `INSTAGRAM_METRICAS.md`).

## Automação futura (cada item depende de aprovação)
- **Rodar a rotina sozinha todo dia num horário fixo:** dá para agendar no Agendador de Tarefas do Windows um comando que abre o Claude Code e executa `/instagram-dia`. Isso altera a configuração do computador e precisa de autorização.
- **Postagem automática:** exigiria conectar a conta profissional à API da Meta (app de desenvolvedor e token de acesso). Isso é criar conta e dar acesso a terceiros, então só com aprovação explícita. Até lá, a postagem é manual.
