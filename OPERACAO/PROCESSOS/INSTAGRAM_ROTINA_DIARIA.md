# Rotina diária do Instagram da Valorum (crescimento orgânico)

> Processo da operação para o perfil da Valorum no Instagram, **antes de qualquer tráfego pago** (paid-media segue em stand-by).
> Não substitui `DIRETORIA/REGRAS_OPERACIONAIS.md`: em caso de conflito, as regras prevalecem.
> Como rodar: na sessão do Claude Code, digite **`/instagram-dia semana`** (produção da semana seguinte, o modo padrão) ou **`/instagram-dia`** (conferência do dia).

## Modo padrão: produzir por semana, conferir por dia

Pedir aprovação todo dia custa mais tempo do humano e cria 7 pontos de atraso por semana. Por isso:
- **Toda quinta-feira** a operação produz a **semana seguinte inteira** (segunda a domingo): pesquisa, textos, imagens, revisão, pasta de postagem e **um único pedido de aprovação**. Fica um prazo de 3 dias (sexta a domingo) para o humano aprovar antes da segunda.
- **Todo dia** roda só a conferência curta (seção "O dia, passo a passo — conferência diária"): fonte ainda atual, assunto urgente, registro do que foi postado.
- O modo diário completo (produzir e aprovar só um dia) continua valendo para exceções: peça trocada, assunto urgente, semana atrasada.

## Quem faz o quê

| Etapa | Quem | Departamento | Tempo do humano |
|---|---|---|---|
| 1. Pesquisa | Pesquisador de Tendências | PESQUISA | — |
| 2. Pauta e textos | Estrategista de Redes Sociais (apoio: Curador de Instagram) | MARKETING | — |
| 3. Imagens e pasta de postagem | Diretoria (`gerar-pecas.mjs`, `exportar-dias.mjs`) | DESIGN | — |
| 4. Revisão de conformidade | Revisor de Conformidade BR | QUALIDADE | — |
| 5. Aprovação | **Humano** | — | 15 a 20 min por semana (um pedido) |
| 6. Postagem | **Humano** (no app do Instagram ou no agendador gratuito da Meta) | — | cerca de 10 min por dia (feed + stories); menos se agendar a semana |
| 7. Números | **Humano** anota; Repórter de Analytics analisa | DADOS | 2 a 5 min por dia + 15 min na segunda |

Total estimado para o humano: **cerca de 1h30 a 2h por semana** [HIPÓTESE, a conferir nas 2 primeiras semanas]. Para reduzir: postar os stories do dia de uma vez (em vez de 2 ou 3 horários) ou agendar a semana pelo Meta Business Suite.

Ninguém além do humano publica, responde comentários em nome da marca ou envia mensagens. A operação **não tem acesso** à conta do Instagram e não cria nenhuma conta, app ou ferramenta.

## Arquivos

```
OPERACAO/PRODUTOS/PRODUTO_001_valorum/
  01_PESQUISA/INSTAGRAM_PESQUISA_NICHO.md        base da pesquisa (assuntos, perfis, riscos, ideias)
  06_MARKETING/instagram/
    ESTRATEGIA_INSTAGRAM.md                      bio, pilares, frequência (§5), calendário (§6)
    PECAS.md                                     como montar uma peça e tabela "Peças prontas" (revisão/aprovação/postado)
    DIARIO.md                                    uma linha por dia: pauta, revisão, aprovação, postagem
    diario/AAAA-MM-DD.md                         pesquisa, pauta e revisão (no modo semana: data da segunda)
    pecas/AAAA-MM-DD-<formato>-<tema>.json       texto de cada peça (slides, legenda, hashtags, fontes)
    gerar-pecas.mjs                              gera as imagens e a galeria
    exportar-dias.mjs                            monta a pasta de postagem manual
    saida/<id>/NN.png + legenda.txt              imagens prontas
    saida/index.html                             galeria para revisar tudo de uma vez
  10_RESULTADOS/INSTAGRAM_METRICAS.md            o que medir e como
  10_RESULTADOS/instagram_acompanhamento.csv     números de cada post

C:\Users\User\Documents\VALORUM\Instagram Valorum\   pasta do humano (gerada por exportar-dias.mjs)
  CALENDARIO.txt                                 todas as datas, horários e a situação de cada peça
  AAAA-MM-DD (dia)\NN - hora - formato - tema\   imagens na ordem 01, 02...
  AAAA-MM-DD (dia)\LEGENDAS.txt                  legendas do dia para copiar e colar, adesivos e situação
  00 - Perfil\BIO E PERFIL.txt                   bio, foto e capas de destaque
```

## A semana, passo a passo (quinta-feira)

### 1. Pesquisa (Pesquisador de Tendências)
- Ler a pesquisa base, a estratégia (pauta da semana no §6) e o `DIARIO.md` dos últimos 14 dias (não repetir tema).
- Buscar na web: notícias de finanças pessoais da semana (endividamento, juros do cartão, datas como 13º, IR, volta às aulas, IPVA/IPTU), assuntos em alta e dúvidas recorrentes do público.
- **Conferir de novo toda fonte da pauta**: se saiu um número mais novo (ex.: Peic do mês seguinte, nova série do Banco Central), usar o novo com o mês de referência.
- Salvar em `diario/AAAA-MM-DD.md`, seção **Pesquisa**: os temas, cada um com a fonte (link e data de acesso) e o ângulo para a Valorum.
- Dado sem fonte não entra. Número que não foi conferido na fonte vira N/D (e o card sai só com o conceito).

### 2. Pauta e textos (Estrategista de Redes Sociais)
- Seguir o calendário da estratégia (§5 e §6): **4 peças de feed por semana** (quase todas carrossel, nos dias previstos no calendário) e **stories todos os dias** (2 a 4 telas por dia, com enquete ou caixinha em pelo menos 4 dias). Em dia sem feed, só stories.
- Reels: só a partir da semana 3 e só se o humano gravar a tela do app com valores de exemplo; o gerador faz só imagens.
- Escrever o JSON de cada peça em `pecas/` (modelo em `PECAS.md`), com a legenda (com uma pergunta no fim), **3 a 5 hashtags** (limite atual do Instagram: 5) e as fontes.
- Registrar em `diario/AAAA-MM-DD.md`, seção **Pauta**, e acrescentar as peças na tabela "Peças prontas" do `PECAS.md`.

**Regras de formato (sempre):** cards alternando escuro e claro (branco) dentro de cada peça; o **último card de toda peça é um CTA para o link na bio** (no story, com adesivo de link). Detalhes em `PECAS.md`.

**Regras de texto (sempre):**
- Educar primeiro. O app aparece no fim, como uma forma de fazer, nunca como promessa.
- Sem promessa de economia, de enriquecimento ou de "sair das dívidas".
- Sem recomendação de investimento: nada de "compre", "melhor ação", "carteira recomendada" ou preço-alvo. Investimentos só como conceito ("o que é", "como acompanhar").
- Sem depoimento, cliente, seguidor, número de usuários ou resultado inventado. Valores de exemplo sempre marcados como "exemplo".
- Sem urgência ou escassez falsa. "Acesso por convite" é um fato e pode aparecer; "últimas vagas", não.
- Sobre a Valorum, só o que está no `06_MARKETING/MAPA_DE_AFIRMACOES.md` com status OK. Afirmação nova precisa de linha nova no mapa e do OK do revisor.
- **Criptografia:** valem as frases aprovadas na página (cópia do aparelho criptografada com a senha; aviso do código de recuperação). É proibido "ponta a ponta", "nem nós vemos", "100% seguro" e "auditado" (`04_PRODUCAO/E2EE_SINCRONIZACAO.md` §6.2).
- Imagem de tela do app só com valores de exemplo e o rótulo "Tela do app com valores de exemplo".

### 3. Imagens e pasta de postagem (Diretoria)
```
cd OPERACAO/PRODUTOS/PRODUTO_001_valorum/06_MARKETING/instagram
node gerar-pecas.mjs pecas/AAAA-MM-DD-*.json      (um comando por dia da semana, ou sem argumento para todas)
node exportar-dias.mjs
```
- Abrir as imagens e conferir: texto inteiro (sem cortes), legível, ortografia, rótulos de exemplo.
- Se aparecer `AVISO ... texto reduzido`, encurtar o texto e gerar de novo.
- `exportar-dias.mjs` monta a pasta `Documentos\VALORUM\Instagram Valorum`. Ele exige imagens de **todas** as peças de `pecas/`: se der "Sem imagens para <id>", gere essa peça antes. Enquanto a coluna "aprovação" do `PECAS.md` estiver vazia, o `LEGENDAS.txt` mostra "AGUARDANDO APROVAÇÃO — não postar ainda".

### 4. Revisão (Revisor de Conformidade BR)
- Revisar as imagens e as legendas da semana contra as regras acima e o mapa de afirmações.
- Parecer em `diario/AAAA-MM-DD.md`, seção **Revisão**, e na seção "Parecer da revisão" da tarefa: APROVADO ou REPROVADO por peça, com o motivo. Atualizar a coluna "revisão" do `PECAS.md`.
- Reprovado volta para o passo 2. Nada segue para o humano sem esse OK.

### 5. Aprovação (humano)
- A Diretoria abre **um pedido para a semana**, ligado à tarefa, com a lista exata das peças:
  `node OPERACAO/ops.mjs tarefa estado T-xxxx AGUARDANDO_APROVACAO --acao "Humano publica manualmente no Instagram da Valorum, de <segunda> a <domingo>, as peças <ids>. Sem impulsionamento nem gasto." --escopo nenhum`
- O humano abre `saida/index.html` (ou a pasta `Instagram Valorum`), confere e, se concordar, roda no próprio terminal:
  `node OPERACAO/ops.mjs aprovar A-xxxx --validade 240`
  (sem `--validade`, a aprovação vence em 24 h; 240 h cobrem de quinta até o domingo seguinte, quando a tarefa é concluída.)
- A aprovação vale só para as peças listadas. Peça nova ou alterada precisa de outro pedido.
- Depois da aprovação, a Diretoria confere com `node OPERACAO/ops.mjs aprovacao status A-xxxx`, preenche a coluna "aprovação" do `PECAS.md` com o número do pedido e roda `node exportar-dias.mjs` de novo, para o `LEGENDAS.txt` mostrar "aprovado".

### 6. Postagem (humano)
- Postar no horário do `CALENDARIO.txt`. A legenda está pronta no `LEGENDAS.txt` da pasta do dia (também em `saida/<id>/legenda.txt`).
- Só postar peça com "Situação: aprovado" no `LEGENDAS.txt`.
- Carrossel: as imagens na ordem 01, 02, 03… Story: uma por vez. Onde o `LEGENDAS.txt` indicar enquete ou caixinha de pergunta, usar o adesivo do próprio Instagram.
- Link da bio: `https://www.valorumdash.com.br`.
- Depois de postar, avisar a sessão ("postei <dia>") ou marcar no `DIARIO.md` a data e a hora.
- Opção sem custo para postar menos vezes: agendar a semana inteira pelo Meta Business Suite (agendador gratuito da Meta). Usar só se o humano quiser. A operação não acessa a ferramenta.

### 7. Números (humano + Repórter de Analytics)
- Todo dia (2 a 5 min): copiar do Instagram Insights os números dos posts e stories das últimas 24 a 48 h para `instagram_acompanhamento.csv`, como descrito em `10_RESULTADOS/INSTAGRAM_METRICAS.md` §3 (o story some em 24 h; o número oficial do post é o do 7º dia). Campo que não aparece = N/D, nunca zero.
- Toda segunda: o Repórter de Analytics compara formatos e pilares e escreve o resumo semanal. A produção de quinta usa esse resumo.
- Sem metas nas primeiras 4 semanas: elas formam a linha de base.

## O dia, passo a passo — conferência diária (`/instagram-dia`, cerca de 5 min da operação)
1. Ver no `DIARIO.md` e no `CALENDARIO.txt` o que está previsto para hoje e se está aprovado.
2. Para peças de hoje e de amanhã com número (slide `dado`): conferir se a fonte ainda é a mais recente. Se mudou, ver "Pontos de falha".
3. Olhar notícias do dia: só se houver assunto urgente e pertinente, produzir uma peça extra no modo diário completo (passos 1 a 5 só para ela).
4. Registrar no `DIARIO.md` o que o humano avisou que postou e o que não foi postado.

## Pontos de falha e o que fazer

| O que aconteceu | O que fazer |
|---|---|
| **Fonte desatualizada** (saiu número novo, link fora do ar) | Não postar a peça com o número velho. Atualizar o JSON, gerar a imagem, revisar de novo e abrir **pedido novo só para essa peça**. Se não der tempo, postar a versão só com o conceito (que também passa por revisão e pedido) ou pular a peça. |
| **Peça reprovada pelo revisor** | Volta ao passo 2. Na 2ª reprovação seguida, trocar por uma pauta guardada (ESTRATEGIA §6, "Pautas guardadas") e registrar o motivo em `MEMORIA/ERROS_E_CORRECOES.md`. |
| **Humano não aprovou a tempo** | Nada é postado sem aprovação, nem story. A Diretoria lembra o humano uma vez, em linguagem simples, com o comando. Peça com data (IPVA, virada do ano) que perdeu a data é descartada; peça sem data vai para a próxima semana, num pedido novo. Nunca presumir aprovação. |
| **Humano reprovou o pedido** | Ler a nota, corrigir só as peças apontadas, revisar e abrir pedido novo. |
| **Dia sem postagem** | Registrar "não postado" no `DIARIO.md`. Não postar em dobro no dia seguinte; a peça de feed perdida vai para o próximo dia sem feed, se ainda fizer sentido, dentro da validade da aprovação. |
| **Validade da aprovação venceu** antes de concluir a tarefa | A tarefa não fecha (`ops.mjs` recusa). Abrir pedido novo para o que falta postar. |
| **Gerador falhou** (sem internet, Edge ou Playwright) | Ver requisitos em `PECAS.md`. Sem imagem, não há peça: avisar o humano e seguir com as peças que já existem. |
| **Comentário com reclamação, suporte, dados pessoais ou dúvida jurídica** | Ver "Quando parar e chamar o humano". |

## Ritmo
- **Diário:** conferência curta, postagem (humano) e números (humano). Peça de feed nos 4 dias da semana previstos no calendário; stories todo dia.
- **Semanal:** segunda, relatório de números; quinta, produção e pedido de aprovação da semana seguinte.
- **Mensal:** revisar pilares, bio e destaques; registrar aprendizados em `MEMORIA/APRENDIZADOS.md`.
- **Quando parar e chamar o humano:** comentário ou mensagem com reclamação, pedido de suporte ou dúvida jurídica; qualquer assunto que envolva dados pessoais; tema regulatório incerto (investimentos, crédito); qualquer pedido de anúncio ou impulsionamento — o botão "Turbinar" é tráfego pago e precisa de decisão e aprovação próprias.

## Gatilho para começar o tráfego pago
Fica a critério do humano. Sugestão: só depois de 4 semanas de linha de base, com o preço definido e com uma forma de medir os pedidos de convite que vêm do Instagram (hoje o site não tem medição; ver `INSTAGRAM_METRICAS.md`).

## Automação futura (cada item depende de aprovação)
- **Rodar a rotina sozinha num horário fixo:** dá para agendar no Agendador de Tarefas do Windows um comando que abre o Claude Code e executa `/instagram-dia`. Isso altera a configuração do computador e precisa de autorização.
- **Postagem automática:** exigiria conectar a conta profissional à API da Meta (app de desenvolvedor e token de acesso). Isso é criar conta e dar acesso a terceiros, então só com aprovação explícita. Até lá, a postagem é manual.
