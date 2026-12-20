# Briefing — Landing page da Valorum (T-0017)

Pedido do humano em 2026-12-19. A estrutura, o ritmo e as transições vêm do prompt dele (Parte 2). A identidade visual vem da tela de login (`referencia-tela-login.png`) e do código do app.

**Ordem de precedência:**
1. As regras inegociáveis da operação (Parte 1).
2. O prompt do humano.

Onde o prompt pede algo que as regras proíbem, mantenha a **forma** (seção, layout, animação) e troque o **conteúdo** por algo verdadeiro, como descrito na Parte 1.

---

## Parte 1 — Ajustes obrigatórios (regras da operação)

A Valorum é um app de controle financeiro e patrimonial pessoal. **Não** é banco, **não** emite cartão, **não** faz transações nem investe pelo cliente. O acesso é individual, por convite. Fatos do produto: `OPERACAO/DIRETORIA/ANALISE_VALORUM.md`, `04_PRODUCAO/BASE_TECNICA.md` e `02_VALIDACAO/VALIDACAO.md`.

| Pedido no prompt | Problema | Faça assim |
|---|---|---|
| Headline "PROTEJA E MULTIPLIQUE SEU PATRIMÔNIO" | É promessa de enriquecimento (proibida). | Use uma headline de organização e visão, sem promessa de ganho. Exemplo: "SEU PATRIMÔNIO / À VISTA, MÊS A MÊS". |
| "Clientes Ativos 95K+", avatares | O número é inventado e não há base de clientes comprovada. | No lugar do contador, ponto dourado pulsante + "Acesso por convite", mantendo a mesma posição e animação. Sem avatares de pessoas. Se quiser preencher, use 4 círculos com ícones dos módulos. |
| Cartões com a marca Valorum (dourado, platina, navy) | Sugere que a Valorum emite cartões (imagem enganosa). | Mantenha o fan-out 3D, mas use três **telas/painéis do app** (visão do mês, patrimônio, cartões). Também pode usar três cartões **genéricos, sem a marca Valorum**, rotulados como "seus cartões, organizados" (módulo Cartões). O mesmo vale para a seção Benefícios. |
| Métricas 500k / 98% / 24K | São inventadas. | Mantenha o grid assimétrico de 3 cards com fatos verificáveis do produto. Exemplos: "12 meses lado a lado", "Funciona sem internet" e "Cópia local criptografada". Nada de porcentagem de satisfação. |
| "Transações seguras", "Integração financeira em tempo real", "Monitoramento em tempo real", "Parceiros", logos de meios de pagamento | São recursos e parceiros inexistentes. | Funcionalidades 01–04 só com o que o app faz: meses e lançamentos, patrimônio e investimentos, cartões e compras parceladas, planejamento e checklist. A seção de parceiros vira "Privacidade / Seus dados, sua chave", com o bento grid de 4 blocos sobre privacidade e funcionamento offline. Sem logos de terceiros. |
| Card flutuante com "67% Concluído / 14% Pendente / 19% Cancelado" e pessoas | Dados de exemplo podem parecer reais. | Pode manter como **mockup de interface**, com rótulo pequeno "Exemplo ilustrativo". Use lançamentos de uma pessoa (ex.: "Aluguel", "Mercado", "Fatura cartão"), não nomes de clientes. |
| "EXPERIÊNCIA INTERNACIONAL" | Recurso inexistente. | Troque por um benefício real, por exemplo "SEM PLANILHA, SEM FÓRMULA": visual para quem não gosta de planilha. Esse é o público do produto. |
| Depoimentos | Não existem depoimentos reais (proibido inventar). | Mantenha o layout (aspas grandes, texto grande, setas ← →), mas como **"Perguntas frequentes"** ou **"Por que a Valorum"**, com as respostas no lugar das citações. Sem nome, cargo nem foto de pessoa. |
| CTA "COMEÇAR AGORA", "VAMOS TRABALHAR JUNTOS" | O preço ainda não foi definido (aguarda aprovação A-0002) e não há checkout. | CTA principal: "SOLICITAR CONVITE". Secundário: "ENTRAR", que aponta para https://www.valorumdash.com.br. Não mostre preço, plano, "grátis" nem garantia. |
| Criptografia de ponta a ponta na nuvem | Existe só na versão nova, ainda **não lançada**. | Pode citar "cópia local criptografada" e "acesso individual", que estão na produção. "Sincronização criptografada de ponta a ponta" só pode aparecer com a nota "na nova versão". Registre no LANDING_PAGE.md que essa afirmação depende do lançamento. |
| Footer "© 2026 Valorum", colunas de links | Links para páginas inexistentes. | As colunas podem existir, com âncoras internas da própria página. Termos de uso e Política de privacidade ficam como texto sem link e são listados como pendência. Sem ícones de redes sociais que não existam. |

Outras regras:
- Nada de escassez, urgência falsa ou "vagas limitadas".
- Cite limitações quando fizer sentido (ex.: "acesso por convite").

---

## Parte 2 — Prompt do humano (íntegra)

Crie uma landing page moderna, sofisticada e de alto impacto visual para a **Valorum** (*Gestão Financeira e Patrimonial*), mantendo fielmente a estrutura de seções, o ritmo de scroll, as microinterações e as transições do layout de referência, mas adaptando toda a identidade visual para a paleta **Midnight Navy & Champagne Gold** da Valorum.

### 1. IDENTIDADE VISUAL & DESIGN SYSTEM (PALETA VALORUM)
- **Paleta de cores** (baseada na interface da Valorum; valores hex aproximados da captura):
  - **Fundo principal escuro (Midnight Navy):** azul-marinho profundo com leve gradiente radial sutil (aprox. `#0B1320` a `#101B2E`), substituindo o preto puro nas seções escuras.
  - **Superfícies / cards escuros:** azul-ardósia escuro (`#141E30`) com borda sutil (`1px solid rgba(255, 255, 255, 0.08)`), ou dourada no estado ativo (`rgba(212, 168, 83, 0.45)`).
  - **Cor primária (destaque / ação / marca):** dourado champagne / âmbar metálico (aprox. `#D4A853` / `#C99E4C`) no lugar do laranja vibrante. Usado em botões CTA, badges, métricas de destaque, ícones, estrelas e no wordmark 3D do rodapé.
  - **Fundos claros (contraste):** branco puro (`#FFFFFF`) e cinza gelo frio (`#F3F5F8`) alternados entre seções, para manter respiro visual e legibilidade.
  - **Textos:**
    - Sobre fundos escuros: branco (`#F8FAFC`) para títulos; cinza-azulado claro (`#94A3B8`) para subtítulos e labels secundários.
    - Sobre fundos claros: azul-marinho escuro (`#0B1320`) para títulos; cinza grafite (`#475569`) para descrições.
    - Sobre botões dourados: azul-marinho escuro (`#0B1320`), para máximo contraste e elegância (como no botão "Entrar").
- **Tipografia:**
  - **Logo / marca:** serifada clássica e elegante para o wordmark **VALORUM**, com o emblema geométrico de coroa/escudo dourado acima, e o subtítulo `GESTÃO FINANCEIRA E PATRIMONIAL` em sans-serif limpa com tracking largo.
  - **Títulos / display:** sans-serif geométrica de alto impacto em caixa alta, com tracking apertado e entrelinha compacta (ex.: *Space Grotesk*, *Syne* ou *Plus Jakarta Sans* Bold).
  - **Corpo e UI:** sans-serif limpa e legível (ex.: *Inter* ou *Plus Jakarta Sans*).
- **Botões (CTAs) padrão:** formato pílula (`rounded-full`) ou cantos suavemente arredondados (10px–12px), em dourado champagne (`#D4A853`) com texto escuro (`#0B1320`). À direita, um botão circular satélite com seta diagonal (`↗`). No hover: brilho metálico sutil e rotação ou deslocamento da seta.
- **Estilo dos cartões / mockups:** cartões físicos/virtuais **Valorum** com acabamentos premium: **dourado champagne escovado** (topo), **prata/platina metálico** (meio) e **Midnight Navy fosco** (base), exibindo o emblema da Valorum, chip EMV dourado e símbolo contactless. → Ver ajuste na Parte 1.

### 2. ESTRUTURA DAS SEÇÕES, FUNCIONALIDADES E TRANSIÇÕES

**A. Header / barra de navegação** (sobre o hero Midnight Navy)
- Esquerda: emblema dourado da Valorum + wordmark `VALORUM`.
- Centro: 4 links de navegação. Os do prompt (`Soluções`, `Funcionalidades`, `Benefícios`, `Parceiros`) devem ser adaptados às seções reais.
- Direita: link `Entrar ↗`.

**B. Seção 1 — Hero** (fundo `#0B1320` com glow radial sutil)
- Topo: headline gigante em 2 linhas, caixa alta.
- Esquerda: subtítulo curto + CTA dourado com círculo satélite (`↗`). Embaixo, à esquerda: ponto dourado pulsante + indicador. → Ver Parte 1.
- Centro: pilha com 3 cartões entrando de baixo para cima e rotacionando em leque (fan-out 3D). → Ver Parte 1.
- Direita:
  - 2 estrelas de 4 pontas (sparkles) dourado champagne, com animação pop-in.
  - Lista vertical de 3 etapas conectadas por linhas finas anguladas e setas (`↗`, `→`, `↘`). As etapas do prompt são *Diagnóstico patrimonial*, *Estruturação da conta* e *Gestão contínua Valorum*; adapte ao fluxo real: solicitar convite → ativar a conta → acompanhar mês a mês.
- Transições on load: fade-up rápido na headline, scale-in nas estrelas, fan-out 3D nos cartões, staggered pop-in nos itens.

**C. Seção 2 — Sobre & métricas** (fundo `#FFFFFF`)
- Topo: eyebrow `SOBRE NÓS` + título `CONHEÇA A VALORUM` à esquerda; parágrafo institucional à direita.
- Corpo: grid assimétrico de 3 cards, com entrada em cascata (fade-in + slide-up):
  1. card dourado, ~50% da largura;
  2. card Midnight Navy, ~25%;
  3. card cinza gelo, ~25%.
- Cada card tem ícone em círculo e um destaque grande. → Ver Parte 1 para o conteúdo.

**D. Seção 3 — Funcionalidades interativas** (fundo `#F3F5F8`)
- Topo: eyebrow `FUNCIONALIDADES` + título `PLATAFORMA COMPLETA PARA SEU PATRIMÔNIO` à esquerda; texto à direita.
- Corpo: lista interativa estilo acordeão/hover, com 4 itens (`01` a `04`) separados por linhas sutis. → Ver Parte 1 para os itens.
- Ao passar o mouse ou clicar em um item:
  - a linha inverte para fundo Midnight Navy com texto branco e borda sutil dourada;
  - o botão circular à direita fica dourado, com a seta `↗` em `#0B1320`;
  - surge um card flutuante sobreposto com animação pop-up/slide, contendo:
    - barra de progresso segmentada horizontal;
    - lista com ícone, nome, data e badge em pílula (`SUCESSO` dourado com texto escuro; `PENDENTE` navy com texto branco). → Ver Parte 1 para o conteúdo do card.

**E. Seção 4 — Benefícios & carrossel** (fundo `#FFFFFF`)
- Esquerda: paginação vertical (3 dots; o ativo é dourado, com anel externo) + composição de 2 peças em pé.
- Direita: eyebrow `BENEFÍCIOS` + título + 3 itens com ícones em círculos cinza-gelo + botão CTA dourado com círculo `↗`.
- Transição: troca suave de slide e rotação ao clicar nos dots.

**F. Seção 5** (fundo `#0B1320`)
- Topo: eyebrow + título à esquerda; texto à direita. → Ver Parte 1: vira Privacidade.
- Bento grid assimétrico:
  - coluna esquerda com ícone em círculo e um destaque grande;
  - grade 2×2 de blocos quadrados grandes, dourados ou `#141E30` com borda dourada, com leve scale no hover;
  - canto inferior direito: chamada em caixa alta + botão pílula branco/gelo com texto Midnight Navy.

**G. Seção 6** (fundo `#F3F5F8`)
- Topo: eyebrow dourado escuro (`#B88933`, para boa leitura no fundo claro) à esquerda; ícone grande de aspas douradas à direita.
- Centro: texto grande em negrito, cor `#0B1320`.
- Rodapé: 2 botões circulares (← →) para navegar, com transição fade/slide. → Ver Parte 1: vira Perguntas frequentes.

**H. Seção 7 — Footer com tipografia 3D gigante**
- Wordmark gigante **`valorum`** em 3D extrudado dourado champagne, emergindo na transição entre a seção clara e o footer.
  - Opção A: fundo do footer dourado, com textos e ícones navy e botão pílula branco.
  - Opção B: fundo do footer navy, com o wordmark 3D dourado, textos brancos e CTA dourado.
- Conteúdo:
  - chamada `ASSUMA O CONTROLE DO SEU FUTURO PATRIMONIAL`;
  - CTA;
  - 4 colunas de links;
  - barra de copyright `© 2026 Valorum`. → Ver Parte 1 para links e redes.

### 3. REQUISITOS TÉCNICOS
- O prompt pede React/Next.js + Tailwind + Framer Motion (ou GSAP ScrollTrigger), com animações a 60fps.
- Contraste WCAG AA, principalmente em texto escuro sobre dourado e dourado sobre navy.
- Responsivo para desktop, tablet e mobile.

**Adaptação técnica da Diretoria:** a instalação de pacotes está bloqueada sem aprovação, então esta rodada entrega um único `index.html` autocontido. Ele usa Tailwind por CDN (cdn.tailwindcss.com) e GSAP + ScrollTrigger por cdnjs.cloudflare.com (versões fixas), ou CSS/JS puro. Isso permite publicar como página privada para o humano ver. Portar para Next.js fica como pendência, porque exige aprovar a instalação.
