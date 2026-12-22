# Peças do Instagram da Valorum

Como montar uma peça (post, carrossel, story) e lista das peças prontas.
Processo completo: `OPERACAO/PROCESSOS/INSTAGRAM_ROTINA_DIARIA.md`.

## Como gerar

```
cd OPERACAO/PRODUTOS/PRODUTO_001_valorum/06_MARKETING/instagram
node gerar-pecas.mjs                      # todas as peças de pecas/
node gerar-pecas.mjs pecas/<arquivo>.json # só uma
```
- Saída: `saida/<id>/01.png, 02.png…` e `saida/<id>/legenda.txt` (legenda + hashtags, pronta para colar).
- Galeria para revisar tudo: abrir `saida/index.html` no navegador.
- Requisitos: Node e o Edge do Windows; usa o Playwright já instalado no app (`C:\Users\User\Documents\VALORUM\worktrees\candidata`, ou a variável `VALORUM_APP`). As fontes vêm do Google Fonts, então a primeira geração precisa de internet.

## Tamanhos

| formato | tamanho | uso |
|---|---|---|
| `post` | 1080×1350 (4:5) | 1 imagem no feed |
| `carrossel` | 1080×1350 (4:5) | 2 a 10 imagens no feed |
| `story` | 1080×1920 (9:16) | stories; topo e base ficam livres para a interface e os adesivos |
| `perfil` | 1080×1080 | foto do perfil (o Instagram corta em círculo) |
| `destaque` | 1080×1920 | capas dos destaques (o Instagram mostra o círculo central) |

## Identidade visual
- Cores da marca (as mesmas da página de vendas): azul-marinho `#08172b`, superfície `#12233d`, dourado `#c7aa70` / `#dcc28c`; tema claro com papel `#f6f4ef` e dourado escuro `#8a6a2b`.
- Fontes: Libre Baskerville (títulos), Inter (texto), Space Grotesk (números e rótulos).
- Logo dourado da Valorum no topo, `valorumdash.com.br` no rodapé, contador `1/6` no carrossel, "arraste →" na capa do carrossel.
- **Cards alternados (pedido do humano, 22/12/2026):** dentro de cada peça os cards alternam entre escuro (azul-marinho) e claro (branco, com moldura dourada, brilho dourado, barras e botão azul-marinho). O campo `tema` da peça define o primeiro card; o gerador alterna os seguintes. `"alternar": false` desliga, e `tema` num slide força aquele card.
- **Último card = CTA para o link na bio (obrigatório):** todo post, carrossel e story termina com um slide `cta` cuja `acao` leva ao link na bio (ex.: "Solicitar convite · link na bio"). O gerador recusa a peça se não for assim. No story, o último card também recebe o adesivo de link (descrever em `story_adesivo`).

## Modelo do arquivo JSON (`pecas/AAAA-MM-DD-<formato>-<tema>.json`)

```json
{
  "id": "2027-01-04-carrossel-parcelas",
  "formato": "carrossel",
  "tema": "escuro",
  "pilar": "Cartão e parcelas",
  "horario_sugerido": "2027-01-04 12:00",
  "slides": [
    {"tipo": "capa", "chamada": "Cartão de crédito", "titulo": "Parcelou em 10x?\n**Ele volta todo mês.**", "sub": "Texto de apoio curto."},
    {"tipo": "texto", "num": "01", "titulo": "Título do passo", "texto": "Explicação em até 3 linhas."},
    {"tipo": "lista", "titulo": "Três passos", "itens": ["Item 1", "Item 2", "Item 3"]},
    {"tipo": "dado", "chamada": "Dado do mês", "numero": "81,8%", "texto": "das famílias ...", "fonte": "CNC, Peic novembro/2026"},
    {"tipo": "tela", "titulo": "Assim aparece no app", "imagem": "telas/arquivo.png", "rotulo": "Tela do app com valores de exemplo"},
    {"tipo": "cta", "titulo": "Quer ver isso no seu mês?", "texto": "...", "acao": "Solicitar convite · link na bio", "aviso": "Acesso por convite."}
  ],
  "legenda": "Texto da legenda...",
  "hashtags": ["financaspessoais", "organizacaofinanceira"],
  "fontes": ["https://... (acesso em 22/12/2026)"],
  "story_adesivo": "Story 2: enquete 'Você sabe quanto já gastou no cartão este mês?' Sim / Não"
}
```

**Modelo visual v2 (22/12/2026, a partir das 4 referências enviadas pelo humano):** título forte em Space Grotesk com destaque em itálico serifado dourado; ícone dentro de círculo; passos numerados com barra dourada; ilustração do assunto (desenhada em código, `arte/ilustracoes.mjs`, sem imagens de terceiros) com halo e anéis dourados; faixa de dica na base; selo de rótulo e contador no topo; listras douradas nos cards brancos; capas de destaque com círculo azul-marinho e miolo claro.

**Tipos de slide:** `capa` (título grande; `numero` opcional gigante ao lado), `passo` (ícone + "1. título" + texto + ilustração + dica), `texto` (igual ao passo, sem número), `lista` (até 5 itens numerados), `dado` (número grande + fonte obrigatória), `tela` (captura do app com valores de exemplo), `cta` (ilustração + título + botão "… link na bio" + "Siga a Valorum" + "Salve este post").

**Campos visuais de cada slide:** `ilustracao` (cartao, calendario, carro, casa, mochila, moedas, cofrinho, carteira, prancheta, celular, grafico, cadeado, escudo, convite, alvo, recibo, lupa, balanca, presente, relogio, calculadora, lampada, ano, pergunta), `icone` (carteira, cartao, calendario, alvo, grafico, cadeado, lista, lupa, moeda, casa, carro, escola, relogio, lampada, convite, check, olho, salvar, pessoa, presente, balanca, calculadora, pergunta, enquete), `dica` + `dica_icone` (faixa na base). Na peça: `rotulo` (selo no topo, normalmente o pilar). Quando o @ do perfil estiver confirmado, crie `marca.json` com `{"arroba": "@..."}` e o CTA passa a dizer "Siga @...".

**Destaques no texto:** `**trecho**` fica dourado; `__trecho__` fica em itálico serifado dourado; `\n` quebra a linha.

**Regras:**
- Capa com no máximo ~8 palavras no título. Texto de slide com no máximo 3 linhas.
- Todo slide `dado` leva `fonte`. Valor de exemplo leva a palavra "exemplo".
- Até 5 hashtags por post (limite atual do Instagram, ver pesquisa).
- Se a geração avisar "texto reduzido", encurte.
- Story que pede enquete, pergunta ou link: escreva em `story_adesivo`. O adesivo é colocado pelo humano no próprio Instagram.

## Peças prontas

| id | formato | pilar | revisão | aprovação | postado |
|---|---|---|---|---|---|
| 00-destaques | destaque | — | — | A-0012 + A-0013 (22/12, até 03/01) | — |
| 00-perfil | perfil | — | — | A-0012 + A-0013 (22/12, até 03/01) | — |
| 2026-12-23-story-boas-vindas | story | Por dentro da Valorum | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| 2026-12-24-carrossel-contas-de-janeiro | carrossel | Calendário do bolso | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| 2026-12-24-story-13-salario | story | Calendário do bolso | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| 2026-12-25-story-previsto-real | story | Mês sob controle | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| 2026-12-26-carrossel-custo-do-mes | carrossel | Reserva e patrimônio (conceitos) | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| 2026-12-26-story-custo-do-mes | story | Reserva e patrimônio (conceitos) | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| 2026-12-27-story-caixinha | story | Cartão, parcelas e dívidas | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| 2026-12-28-carrossel-retrospectiva-2026 | carrossel | Mês sob controle | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| 2026-12-28-story-retrospectiva | story | Mês sob controle | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| 2026-12-29-story-gastos-de-festa | story | Mês sob controle | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| 2026-12-30-carrossel-gastos-pequenos | carrossel | Mês sob controle | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| 2026-12-30-story-gastos-pequenos | story | Mês sob controle | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| 2026-12-31-carrossel-metas-2027 | carrossel | Mês sob controle | APROVADO (T-0028; v2 em T-0029, 22/12) | A-0012 + A-0013 (22/12, até 03/01) | — |
| 2026-12-31-story-virada | story | Mês sob controle | APROVADO (T-0028; v2 em T-0029, 22/12) | A-0012 + A-0013 (22/12, até 03/01) | — |
| 2027-01-01-story-ano-novo | story | Mês sob controle | APROVADO (T-0028; v2 em T-0029, 22/12) | A-0012 + A-0013 (22/12, até 03/01) | — |
| 2027-01-02-carrossel-datas-do-mes | carrossel | Calendário do bolso | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| 2027-01-02-story-datas-do-mes | story | Calendário do bolso | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| 2027-01-03-story-olhar-a-semana | story | Mês sob controle | APROVADO (T-0031, 22/12) | pendente (A-0014) | — |
| fixado-1-o-que-e | carrossel | Por dentro da Valorum | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| fixado-2-convite | carrossel | Por dentro da Valorum | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |
| fixado-3-o-que-nao-faz | carrossel | Por dentro da Valorum | APROVADO (T-0028; v2 em T-0029, 22/12); nova data em T-0031 | pendente (A-0014) | — |

Início antecipado (pedido do humano, 22/12): a semana 1 começa em 23/12; as peças sem data fixa foram para 23 a 27/12 (arquivos renomeados; só o selo da capa de contas-de-janeiro mudou para "Janeiro vem aí") e entraram 8 peças novas de 28/12 a 03/01 (T-0031). Metas, virada e ano-novo ficaram nos dias originais.

Pedidos da semana 1 e do perfil: A-0010 (versão 1) e A-0011 (cards alternados) foram superados; **A-0012** (modelo visual v2) e **A-0013** (@valorumdash no CTA) aprovados em 22/12, válidos até 03/01/2027.
