# Valorum — Instagram: plano de métricas orgânicas

> Tarefa: T-0027 · Departamento: DADOS · Responsável: Repórter de Analytics · Criado em 2026-12-22
> Planilha de acompanhamento: `10_RESULTADOS/instagram_acompanhamento.csv`

## 0. Ponto de partida

| Item | Situação |
|---|---|
| Seguidores, alcance, visualizações, interações | **N/D**: o perfil ainda não tem nenhum dado registrado |
| Fonte das métricas | Instagram Insights (exige conta **profissional**: Criador ou Empresa), lido e copiado à mão pelo humano |
| Integração automática / API | **Não existe** e não será criada sem aprovação |
| Ferramenta de análise no site (www.valorumdash.com.br) | **Não existe hoje** [DADO OBSERVADO, segundo o contexto da tarefa] |
| Pedidos de convite | Contados no **painel admin** do Valorum (total; sem a origem) |
| Tráfego pago | Em stand-by: este plano mede só o orgânico |

Como abrir a planilha: o arquivo usa vírgula como separador. No Google Planilhas, use Arquivo → Importar. No Excel em português, um duplo clique pode jogar tudo numa coluna só; nesse caso use Dados → De Texto/CSV e escolha "vírgula" como delimitador. Em `nao_seguidores_pct`, anote o número como aparece na tela (ex.: 37 para 37%).

Regra deste documento: só entra na planilha o número lido no Insights ou no painel admin, com data e fonte. Sem número = **N/D**. Nada de estimativa preenchida como se fosse real.

---

## 1. Quais métricas acompanhar e por quê

| Métrica | Coluna no CSV | Por que importa | Tipo |
|---|---|---|---|
| Seguidores ganhos | `seguidores_ganhos` | Mostra se o perfil está crescendo. Sozinha engana, porque pode subir sem gerar interesse real | resultado |
| Alcance (contas alcançadas) | `alcance` | Quantas **pessoas diferentes** viram o post. É a base para comparar os outros números | distribuição |
| % de não seguidores alcançados | `nao_seguidores_pct` | Mede o crescimento orgânico de verdade: o post chegou a quem ainda não segue? | distribuição |
| Visualizações | `visualizacoes` | Quantas vezes o conteúdo foi exibido, contando repetições. Pelo que sei, hoje é a métrica principal do Insights [NÃO CONFERIDO no app] | distribuição |
| Curtidas | `curtidas` | Sinal fraco e rápido de aprovação. Serve como contexto | interação |
| Comentários | `comentarios` | Mostra conversa e dúvida. Os comentários também servem de fonte de pautas | interação |
| **Salvamentos** | `salvamentos` | Mostra que o conteúdo foi útil e a pessoa quer voltar. Para conteúdo educativo de finanças deve ser o sinal mais forte [HIPÓTESE, a validar com a linha de base] | interação forte |
| **Compartilhamentos** | `compartilhamentos` | A pessoa mandou para alguém, e isso leva o post a quem não segue | interação forte |
| Visitas ao perfil | `visitas_perfil` | O post deixou curiosidade sobre a marca | intenção |
| Cliques no link da bio | `cliques_link` | É a ponte entre o Instagram e o site | intenção |
| Pedidos de convite vindos do Instagram | (relatório semanal) | É o objetivo do negócio. **Hoje não dá para medir com certeza** (ver 1.1) | negócio |

### 1.1 Como medir pedidos de convite vindos do Instagram sem ferramenta paga

1. **Link com parâmetro UTM na bio:** `https://www.valorumdash.com.br/?utm_source=instagram&utm_medium=bio`. Nos stories com link, use `utm_medium=story` e, se quiser, `&utm_campaign=<tema>`.
   - **Limitação:** o UTM só marca o link. Quem lê esse parâmetro é uma ferramenta de análise no site, e **o site não tem nenhuma hoje**. O UTM pode ser colocado já, sem custo e sem risco, mas **só vai gerar dado se o humano aprovar no futuro** alguma ferramenta de análise (gratuita ou não). Essa aprovação passa pelo protocolo de aprovação, porque mexe no site em produção e envolve LGPD (aviso de cookies/privacidade).
   - Colocar o link na bio é alteração do perfil público. Quem decide é o humano.
2. **O que dá para medir hoje, sem nada novo:**
   - `cliques_link`: os toques no link da bio, que aparecem no Insights (seção 2).
   - Total de pedidos de acesso no **painel admin**, anotado uma vez por semana.
   - Comparação **[HIPÓTESE]**: se os pedidos sobem nas semanas em que os cliques no link sobem, isso sugere relação, mas **não prova** que vieram do Instagram. No relatório isso deve aparecer como hipótese e nunca como resultado.
3. **Opção futura, que depende de aprovação:** incluir no formulário de convite uma pergunta opcional "Como conheceu a Valorum?". Dá a origem declarada pela própria pessoa, sem ferramenta paga, mas muda o sistema em produção e o tratamento de dados, então precisa de aprovação e de revisão LGPD.

---

## 2. Onde encontrar cada número no Instagram Insights

> **Aviso:** a Meta muda nomes e caminhos do Insights com frequência. Os nomes abaixo são os que conheço da versão em português do app. **Não tenho certeza de que estão idênticos hoje.** Se o nome na tela for diferente, anote o nome que aparece na coluna `observacao` e avise para atualizarmos este guia. As métricas do Insights também costumam ficar disponíveis só por um período limitado. Por isso a coleta é feita todo dia e não "quando der".

Pré-requisito: perfil convertido em **conta profissional**. Pelo que sei, o Insights só conta a partir da conversão e não mostra dado anterior [NÃO CONFERIDO].

### 2.1 Por post (feed, carrossel, reels)
1. Abra o post no app.
2. Toque em **"Ver insights"** (ou "Ver estatísticas"), embaixo da imagem/vídeo.
3. Copie:
   - **Visualizações** → `visualizacoes`. Na mesma tela costuma aparecer a divisão **Seguidores / Não seguidores** em %. Se houver, anote o % de não seguidores em `nao_seguidores_pct`.
   - **Contas alcançadas** → `alcance` (às vezes aparece dentro de "Visualizações" ou "Alcance").
   - **Interações**: curtidas → `curtidas`, comentários → `comentarios`, **salvamentos** → `salvamentos`, **compartilhamentos** → `compartilhamentos`.
   - **Atividade do perfil**: **Visitas ao perfil** → `visitas_perfil`; **Seguidores** (seguidores ganhos com o post) → `seguidores_ganhos`; **Toques em links externos** (nome incerto) → `cliques_link`, se aparecer por post.
   - Se o % de não seguidores aparecer só para visualizações e não para alcance, anote assim mesmo e escreva em `observacao`: "% de não seguidores sobre visualizações".

### 2.2 Stories
1. Abra o story (enquanto está no ar ou em **Arquivo** → Stories).
2. Deslize para cima ou toque em **"Atividade"/"Insights"**.
3. Copie visualizações, contas alcançadas, respostas (vão em `comentarios`, explicando em `observacao`), compartilhamentos, visitas ao perfil, **toques no link** (se o story tiver figurinha de link) e "avançar/voltar/sair", se quiser (vão em `observacao`).
4. Anote **até o dia seguinte**. O story some em 24 h e não tenho certeza de por quanto tempo os números ficam disponíveis depois disso.

### 2.3 Visão geral da conta (semanal)
1. Perfil → menu (☰) ou botão **"Painel profissional"** → **"Insights"** (ou "Estatísticas").
2. Escolha o período **"Últimos 7 dias"**.
3. Copie: **Visualizações**, **Contas alcançadas**, **Interações** / **Contas com engajamento**, **Seguidores** (ganhos/perdidos, saldo), **Visitas ao perfil** e **Toques em links externos** (dentro de "Atividade do perfil"; nome incerto).
4. Esses totais vão no relatório semanal, e não em linhas da planilha de posts.

### 2.4 Pedidos de convite
- Painel admin do Valorum → total de pedidos de acesso na semana. Anote no relatório semanal com a fonte "painel admin".

---

## 3. Rotina

### 3.1 Todo dia: cerca de 2 a 5 minutos
1. Abra os insights dos posts e stories das **últimas 24 a 48 h**.
2. Preencha **uma linha por post** no CSV. Se o post já tem linha, atualize os números e a `data_coleta`. Depois da coleta do 7º dia (ver 3.2), **não atualize mais** a linha daquele post: ela fica como o número oficial para comparação.
3. Campo sem número na tela → `N/D` (nunca zero, a menos que a tela mostre zero).
4. `fonte` = `Instagram Insights` · `data_coleta` = data de hoje (AAAA-MM-DD).
5. Algo estranho (post derrubado, erro, nome de métrica diferente) → escreva em `observacao`.

> Os números de um post continuam crescendo nos primeiros dias. Para comparar posts entre si de forma justa, use a coleta feita **7 dias depois da publicação** (ou a mais próxima disso). Se houver mais de uma coleta, a análise semanal usa a mais próxima do 7º dia.

### 3.2 Toda semana: análise de 20 a 30 minutos (sugestão: segunda-feira)
1. Para cada post que completou cerca de 7 dias desde a publicação, abra o Insights dele e **atualize a linha no CSV** com os números de hoje (essa é a coleta do 7º dia). Use só esses posts na análise.
2. Para cada post calcule a **taxa de valor**:

   **taxa_valor = (salvamentos + compartilhamentos) ÷ alcance**

   Se `alcance` estiver N/D ou for 0, a taxa_valor do post fica N/D e o post sai da comparação.

   Por que essa conta: salvar e compartilhar mostram utilidade real e espalham o conteúdo para fora da base de seguidores. Dividir pelo alcance deixa justa a comparação entre um post que chegou a muita gente e um que chegou a pouca.
3. Agrupe por **formato** (feed, carrossel, reels) e por **pilar** e veja a **mediana** da taxa_valor de cada grupo. **Stories ficam numa comparação separada, só entre stories**, porque, pelo que sei, não mostram salvamentos [NÃO CONFERIDO] e a conta não é comparável com a do feed. A mediana é melhor que a média porque um post fora da curva não distorce o resultado.
4. Olhe também a **mediana de `nao_seguidores_pct`** por grupo, para ver o que traz gente nova.
5. Anote os totais da conta (seção 2.3) e os pedidos de convite do painel admin.

### 3.3 Como decidir o que repetir
- **Mínimo de amostra:** só compare grupos com **pelo menos 3 posts cada**. Com menos que isso, o resultado é [HIPÓTESE] e não vale como conclusão.
- **Durante a linha de base (semanas 1 a 4, seção 4):** só anote o que a regra indicaria, sem mudar a estratégia. As decisões abaixo valem a partir da semana 5.
- A mediana de cada grupo é calculada com os posts acumulados até aquela semana (não só os da semana), para chegar mais rápido aos 3 posts por grupo.
- **Repetir / aumentar:** formato ou pilar com mediana de taxa_valor **acima da mediana geral** do perfil em **2 semanas seguidas**.
- **Ajustar** (gancho, capa, tema): grupo abaixo da mediana geral em 2 semanas seguidas. Mude **uma coisa de cada vez** para saber o que fez diferença.
- **Pausar:** grupo abaixo da mediana geral por 4 semanas, mesmo depois dos ajustes.
- **Desempate:** em taxa_valor parecida, fica o que tem maior `nao_seguidores_pct`, porque cresce o perfil.
- Toda decisão vai no relatório com a evidência (os números) e o rótulo [DADO OBSERVADO] ou [HIPÓTESE].
- Com poucos posts por semana, as diferenças podem ser acaso. Por isso a regra pede repetição em semanas seguidas, e não reação a um único post.

---

## 4. Metas: só depois de 4 semanas de linha de base

Hoje **não há meta**, e não haverá meta inventada. Não existe nenhum dado do perfil, e qualquer número escolhido agora seria chute.

**Critério proposto:**
1. **Semanas 1 a 4 = linha de base.** Postar no ritmo planejado, coletar todo dia e não mudar a estratégia por causa de um post isolado.
2. Ao fim da semana 4, calcular para o perfil: a mediana semanal de seguidores ganhos, a mediana de alcance por post, a mediana de taxa_valor e a mediana de `nao_seguidores_pct`.
3. **Primeira meta = melhorar a própria linha de base**, por exemplo "taxa_valor mediana acima da linha de base nas semanas 5 a 8". O percentual de melhoria é **decidido pelo humano** olhando os números reais. Este plano não fixa esse valor.
4. A meta é revista a cada 4 semanas. Toda meta registrada leva a data e os números da linha de base em que foi baseada.
5. Benchmarks de mercado ("taxa de engajamento média do setor") **não** são usados como meta sem fonte verificável registrada.

Por que 4 semanas: é o mínimo para juntar alguns posts de cada formato, diluir a variação de dia da semana e de um post fora da curva, e ter uma base real para comparar.

---

## 5. Modelo de relatório semanal (curto)

```markdown
# Instagram Valorum — Semana de AAAA-MM-DD a AAAA-MM-DD
Coletado por: ______ · Data da coleta: AAAA-MM-DD · Fonte: Instagram Insights (+ painel admin)
Semana nº __ (linha de base: semanas 1–4)

## Números da conta (últimos 7 dias, Insights)  [DADO OBSERVADO]
| Métrica | Esta semana | Semana anterior |
|---|---|---|
| Seguidores (saldo) | N/D | N/D |
| Contas alcançadas | N/D | N/D |
| Visualizações | N/D | N/D |
| Visitas ao perfil | N/D | N/D |
| Toques no link da bio | N/D | N/D |
| Pedidos de convite (painel admin, total; origem não medida) | N/D | N/D |

## Posts da semana: taxa_valor = (salvamentos + compartilhamentos) ÷ alcance
| Grupo | Nº de posts | Mediana taxa_valor | Mediana % não seguidores |
|---|---|---|---|
| Carrossel | | | |
| Reels | | | |
| Feed | | | |
| Story | | | |
| Pilar: ______ | | | |

Melhor post: ______ (por quê, em números) · Pior post: ______

## Leitura
- [DADO OBSERVADO] ...
- [HIPÓTESE] ... (o que achamos que explica; como vamos testar)

## Decisão para a próxima semana
- Repetir: ...  · Ajustar (1 mudança): ...  · Pausar: ...

## Problemas de coleta
- (dados faltando, nome de métrica diferente, etc.) ou "nenhum"
```

---

## 6. Limitações conhecidas
- Os números dependem de cópia manual, então pode haver erro de digitação. Na revisão semanal, confira os valores que parecerem fora da curva contra a tela do Insights.
- Os nomes e caminhos do Insights podem estar diferentes dos descritos aqui (seção 2).
- A origem dos pedidos de convite **não é medida** hoje. Qualquer ligação entre Instagram e pedidos é [HIPÓTESE] até existir medição aprovada.
- O Insights só registra a partir da conversão para conta profissional.
- Este documento não cria contas, não publica nada e não contrata ferramentas.
