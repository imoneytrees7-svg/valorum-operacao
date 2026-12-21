# Landing page da Valorum — rascunho privado
- Produto: PRODUTO_001_valorum · Tarefa: T-0017 · Departamento: MARKETING
- Autor: Designer de UI · Data: 2026-12-19 · Versão: v1
- Arquivo: `06_MARKETING/landing/index.html` (um arquivo autocontido, 86.103 bytes)
- Entradas: `06_MARKETING/BRIEFING_LANDING.md` (Parte 1 = regras; Parte 2 = prompt do humano), `referencia-tela-login.png`, `DIRETORIA/ANALISE_VALORUM.md`, `04_PRODUCAO/BASE_TECNICA.md`, `02_VALIDACAO/VALIDACAO.md`, `valorum-app/src/index.css` e `valorum-app/public/brand/`.

> Situação: **rascunho para o humano ver**. Não foi publicado nem implantado. Antes de qualquer publicação pública, passa pelo Revisor de Conformidade BR e pelas pendências listadas no fim.

## 1. Identidade aplicada

| Elemento | Valor usado | Origem |
|---|---|---|
| Fundo escuro | `#08172b` (navy do app), com gradiente até `#0c1d35` e glow radial dourado e azul no hero | `index.css` (`--valorum-navy`) + prompt (gradiente radial sutil) |
| Cards escuros | `#12233d`, borda `rgba(255,255,255,.09)` ou dourada `rgba(199,170,112,.5)` no estado ativo | Prompt (`#141E30`) ajustado ao navy do app |
| Dourado principal | `#c7aa70` (app), com gradiente `#dcc28c → #c7aa70 → #b9995e` nos botões, como o botão "Entrar" da tela de login | `index.css` (`--valorum-gold`) + captura. O `#D4A853` do prompt foi trocado pelo dourado real do app |
| Dourado para texto em fundo claro | `#8a6a2b` | O `#B88933` do prompt tem 3,15:1 sobre branco (reprova AA para texto pequeno). `#8a6a2b` dá 5,03:1 no branco e 4,60:1 no cinza gelo |
| Fundos claros | `#ffffff` e `#f3f5f8`, alternados | Prompt |
| Textos | `#f8fafc` / `#94a3b8` no escuro; `#08172b` / `#475569` no claro; navy sobre dourado | Prompt |
| Wordmark | "VALORUM" em Libre Baskerville, tracking .16em, dourado | `index.css` usa Baskerville; Libre Baskerville é a versão do Google Fonts, com Baskerville e Georgia de fallback |
| Emblema | PNG `public/brand/email-symbol.png` (6 KB, fundo transparente) embutido uma única vez como data: URI no CSS (`.emblem`) | `symbol.svg`/`lockup.svg` são máscaras com JPEG/PNG de 85–180 KB embutidos; o PNG de 6 KB é o mesmo desenho, bem mais leve |
| Títulos | Space Grotesk 700, caixa alta, tracking -0,02em, entrelinha 0,98 | Prompt |
| Corpo | Inter 400/500/600 | Prompt |
| CTA | Pílula dourada com texto navy + círculo satélite com seta ↗; no hover, faixa de brilho metálico e seta gira 45° | Prompt |

## 2. Seções e o que cada uma mostra

| # | Seção | Fundo | Conteúdo e interação |
|---|---|---|---|
| A | Header | transparente → navy translúcido ao rolar | Emblema + VALORUM + "GESTÃO FINANCEIRA E PATRIMONIAL"; links Funcionalidades, Benefícios, Privacidade, Perguntas; "Entrar ↗" para https://www.valorumdash.com.br. Abaixo de 900px, botão "Menu" (aria-expanded, fecha com Esc) |
| B | Hero | navy com glow radial | Headline "SEU PATRIMÔNIO / À VISTA, MÊS A MÊS"; subtítulo; CTA "Solicitar convite"; ponto dourado pulsante + "Acesso por convite" + 4 círculos com ícones dos módulos. Centro: fan-out 3D de 3 painéis do app (Visão do mês, Patrimônio, Cartões), feitos em HTML/CSS/SVG, com o rótulo "Exemplo ilustrativo de telas do app"; abrem mais no hover. Direita: 2 estrelas de 4 pontas e 3 etapas ligadas por linhas anguladas (↗ Solicite o convite, → Ative sua conta, ↘ Acompanhe mês a mês). Ao carregar: fade-up da headline, painéis sobem e abrem em leque, estrelas com scale-in, etapas em pop-in escalonado |
| C | Sobre | branco | "SOBRE A VALORUM / CONHEÇA A VALORUM" + parágrafo do que a Valorum é e não é. Grid 50/25/25: card dourado "12 meses lado a lado" (com barras decorativas J–D), card navy "Funciona sem internet", card gelo "Cópia local criptografada". Entrada em cascata |
| D | Funcionalidades | cinza gelo | "O MÊS E O PATRIMÔNIO NA MESMA PLATAFORMA". Lista 01–04 (Meses e lançamentos; Patrimônio e investimentos; Cartões e compras parceladas; Planejamento e checklist). Hover (desktop) ou clique/toque: a linha vira navy com borda dourada, o círculo fica dourado com a seta girando, e surge o card flutuante com barra segmentada, legenda e lista com ícone, nome, data e badge (dourado = Pago/Recebido/Feito; navy = Pendente/Previsto/A fazer), rotulado "Exemplo ilustrativo". Setas ↑ ↓ navegam. No celular vira acordeão |
| E | Benefícios | branco | 3 dots verticais (role=tablist; ativo dourado com anel externo; setas e Home/End) + composição de 2 peças em pé que trocam com rotação: (1) duas telas do app, (2) dois cartões genéricos sem marca ("Seu cartão"), (3) tela de cofre bloqueado + arquivo de backup. Direita: "SEM PLANILHA, SEM FÓRMULA" / "SEUS CARTÕES, ORGANIZADOS" / "PRIVADO POR PADRÃO", 3 itens com ícones em círculos gelo, CTA dourado |
| F | Privacidade | navy | "PRIVACIDADE / SEUS DADOS, SUA CHAVE". Bento: coluna com "256 bits" (AES-GCM, PBKDF2 600 mil iterações) e a nota "Na nova versão: sincronização com a nuvem criptografada de ponta a ponta"; grade 2×2 alternando dourado e navy com borda dourada (Sem senha do banco, Funciona offline, Backup protegido, Acesso individual), scale leve no hover; chamada "QUER ORGANIZAR O SEU PATRIMÔNIO?" + pílula gelo "Solicitar convite" |
| G | Perguntas frequentes | cinza gelo | Eyebrow dourado escuro + aspas douradas grandes; pergunta em caixa alta e resposta em texto grande navy; rodapé com emblema + "Valorum" e botões ← → (fade/slide), contador 01/06, setas do teclado. 6 perguntas: é banco?, senha do banco?, sem internet?, como ter acesso?, quanto custa?, dados protegidos? |
| H | Footer (opção B) | navy | Wordmark "valorum" gigante em 3D extrudado dourado (10 camadas de text-shadow + sombra), sobrepondo a transição gelo → navy e subindo com o scroll; "ASSUMA O CONTROLE DO SEU FUTURO PATRIMONIAL"; formulário "Solicitar convite" (não envia nada); 4 colunas (Soluções, Empresa, Recursos, Suporte) com âncoras internas; termos e privacidade como texto "(em preparação)"; "© 2026 Valorum · Não é banco nem instituição financeira." Sem ícones de redes sociais |

## 3. Pedido do prompt → como foi atendido

| Pedido no prompt | Como foi atendido / o que foi trocado e por quê (Parte 1) |
|---|---|
| Paleta Midnight Navy & Champagne Gold | Atendido com os valores reais do app (`#08172b`, `#c7aa70`), que batem com a tela de login. `#B88933` escurecido para `#8a6a2b` por contraste AA |
| Wordmark serifado + emblema + subtítulo com tracking largo | Atendido (Libre Baskerville + emblema PNG do app) |
| Títulos Space Grotesk caixa alta; corpo Inter | Atendido |
| CTA pílula dourada + círculo ↗ com brilho e rotação no hover | Atendido |
| Header com 4 links (Soluções, Funcionalidades, Benefícios, Parceiros) | Trocado por Funcionalidades, Benefícios, Privacidade, Perguntas: são as seções reais. "Parceiros" não existe (Parte 1) |
| Headline "PROTEJA E MULTIPLIQUE SEU PATRIMÔNIO" | Trocada por "SEU PATRIMÔNIO / À VISTA, MÊS A MÊS": promessa de multiplicar é promessa de enriquecimento (proibida) |
| "Clientes Ativos 95K+" com avatares | Trocado por ponto dourado pulsante + "Acesso por convite" + 4 círculos com ícones dos módulos, na mesma posição e com a mesma animação. Número inventado e sem avatares de pessoas |
| 3 cartões Valorum (dourado, platina, navy) em fan-out 3D | Mantido o fan-out 3D com 3 **painéis do app** (Visão do mês, Patrimônio, Cartões), rotulados "Exemplo ilustrativo". Cartões com a marca sugeririam que a Valorum emite cartão |
| Etapas Diagnóstico / Estruturação / Gestão contínua | Trocadas pelo fluxo real: solicitar convite → ativar a conta (nome de usuário e senha) → acompanhar mês a mês |
| Métricas 500k / 98% / 24K | Trocadas por fatos do produto: "12 meses lado a lado", "Funciona sem internet", "Cópia local criptografada". Sem porcentagens |
| Título "PLATAFORMA COMPLETA PARA SEU PATRIMÔNIO" | Trocado por "O MÊS E O PATRIMÔNIO NA MESMA PLATAFORMA": "completa" é afirmação sem como comprovar |
| Funcionalidades (transações seguras, integração em tempo real, monitoramento) | Trocadas pelos 4 módulos reais: meses e lançamentos, patrimônio e investimentos, cartões e parcelas, planejamento e checklist |
| Card flutuante com 67% / 14% / 19% e pessoas | Mantido como mockup: barra segmentada sem porcentagens, lançamentos de uma pessoa (Aluguel, Mercado, Fatura do cartão etc.), rótulo "Exemplo ilustrativo". Badges dourado/navy como pedido |
| Benefícios com 2 cartões Valorum e "EXPERIÊNCIA INTERNACIONAL" | Três slides com benefícios reais; o slide de cartões usa cartões genéricos "Seu cartão", sem marca, com rótulo "cartões genéricos, sem marca". "Experiência internacional" não existe e virou "SEM PLANILHA, SEM FÓRMULA" |
| Parceiros: 98%, logos de meios de pagamento, "VAMOS TRABALHAR JUNTOS" | Virou "Privacidade / Seus dados, sua chave" com o mesmo bento (coluna com destaque grande + 2×2 + chamada com pílula branca). Sem logos de terceiros nem porcentagem; CTA "Solicitar convite" |
| Depoimentos com avatar, nome e cargo | Viraram "Perguntas frequentes" no mesmo layout (aspas, texto grande, setas ← →). Sem nome, cargo ou foto de pessoa |
| CTA "COMEÇAR AGORA" | Trocado por "SOLICITAR CONVITE"; "ENTRAR" leva a https://www.valorumdash.com.br. Sem preço, plano, "grátis" ou garantia |
| Footer 3D, opção A ou B | Opção B (navy com wordmark dourado), como pedido pela Diretoria |
| Ícones sociais e links do footer | Sem redes sociais (não existem perfis confirmados); links são âncoras internas; Termos e Política de privacidade como texto "(em preparação)" |
| Formulário | Não existia no prompt; foi incluído para o CTA ter destino. O envio é bloqueado (preventDefault) e a mensagem diz "Pedido não enviado: esta é uma página de demonstração" e aponta a opção "Solicitar convite" da tela de entrada do app. Nada é guardado |
| React / Next.js + Tailwind + Framer Motion | Adaptado: um `index.html` com CSS próprio e GSAP 3.12.5 + ScrollTrigger (cdnjs), porque instalar pacotes exige aprovação. Tailwind CDN não foi usado (CSS escrito à mão é menor e não depende de compilação no navegador). Port para Next.js fica pendente |

## 4. Afirmações comerciais da página e fonte interna

| Afirmação na página | Fonte | Depende da nova versão? |
|---|---|---|
| App de controle financeiro e patrimonial pessoal; não é banco, não guarda dinheiro, não emite cartão, não faz transações | BRIEFING Parte 1; ANALISE §1 (não há cobrança, transação ou integração bancária) | Não |
| Não pede a senha do banco; nada é puxado da conta bancária; você registra | BASE_TECNICA §3 (entradas = formulários, backup JSON; sem integração bancária); VALIDACAO §4 ("sem senha do banco") | Não |
| Acesso individual, por convite; cada pedido é analisado antes da liberação | ANALISE §1 (convite/aprovação manual); BASE_TECNICA §3.3 itens 1, 5 e 6; tela de login ("Acesso individual") | Não |
| Conta liberada com e-mail confirmado | BASE_TECNICA §3.3 item 5 (`email_confirmed_at`) | Não |
| Ativação: escolher nome de usuário e senha | BASE_TECNICA §3.3 itens 2 e 5 (`updateUser({password})`, `valorum_activate`) | Não |
| Pedir acesso na tela de entrada ("Solicitar convite") | BASE_TECNICA §3.3 item 1 (modo `request`); tela de login | Não |
| Funciona sem internet depois do primeiro acesso no aparelho; sincroniza quando a conexão volta | BASE_TECNICA §3.3 itens 7 e 10 (modo offline com cofre local; sync quando a conexão volta) e §4.2; tela de login ("Acesso offline") | Não |
| Cópia local criptografada, chave derivada da senha | BASE_TECNICA §3.3 item 7 (AES-GCM 256, PBKDF2-SHA-256 600.000 iterações); ANALISE §1; tela de login | Não |
| "256 bits", "PBKDF2, 600 mil iterações", chave só na memória enquanto o app está aberto | BASE_TECNICA §3.3 item 7 (chave "só em memória") | Não |
| Backup protegido, exportar e importar cópia cifrada, senha de backup de 12 a 128 caracteres | BASE_TECNICA resumo ("backup cifrado ou legível"); ANALISE §1; `valorum-app/src/offline` (mensagem "Use uma senha de backup de 12 a 128 caracteres.") | Não |
| **Sincronização com a nuvem criptografada de ponta a ponta** | D-009 / T-0011 (E2EE implementado na versão nova). Na produção atual o payload sincronizado é JSON legível (BASE_TECNICA §3.4; VALIDACAO R1) | **Sim.** Aparece sempre com "na nova versão" (bento de Privacidade e pergunta 6). Se a página for ao ar antes do lançamento, manter a ressalva; se o lançamento não acontecer, retirar |
| 12 meses lado a lado / painel anual | BASE_TECNICA §3.2 (`DashboardAnual`) e §4.1 ("Meses do ano", "Consolidado dos meses") | Não |
| Receitas e despesas por categoria, previsto e realizado, saldo anterior transportado | ANALISE §3 item 7 ("Meses" previsto × real); BASE_TECNICA §4.1 (lançamento com categoria, "Transportar o último saldo anterior") | Só existem na produção (25/10), não na base local; a nova versão precisa manter |
| Ações, FIIs, renda fixa, evolução patrimonial, proventos, planejador de renda e aportes | BASE_TECNICA §4.1 (módulo Patrimônio da produção) | Idem: produção, não na base local |
| Cadastro de cartões, compras parceladas, valor da parcela, parcelas nos meses seguintes | BASE_TECNICA §4.1 (Cartões da produção) e §3.2 (`installments.ts`) | Idem |
| Projeções do ano e checklist mensal | BASE_TECNICA §3.2 (`FinancialForecast`, `Checklist`) | Não |
| Distribuição da renda e sobra do mês; gráficos prontos | BASE_TECNICA §4.1 ("Distribuição da renda mensal", "Sobra do mês"); §3.2 (`MonthPieChart`) | Produção |
| Ocultar valores | BASE_TECNICA §4.1 ("Ocultar valores") | Produção |
| O preço ainda não foi definido; pedir convite não gera cobrança | ANALISE §1 (sem cobrança); A-0002 pendente | Não. Atualizar quando o preço for aprovado |

Valores dentro dos mockups (R$ 1.350, R$ 84.200, 48%/32%/20%, parcelas 3/10 etc.) são exemplos de interface, não resultados nem números da empresa, e estão rotulados "Exemplo ilustrativo".

Não aparecem na página: número de clientes, depoimentos, parceiros, porcentagem de satisfação, escassez, urgência, "grátis", garantia, preço, promessa de ganho e a frase "nem nós vemos seus números".

## 5. Bibliotecas e recursos externos

| Recurso | Versão / origem | Uso |
|---|---|---|
| GSAP | 3.12.5, `cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js` | Timeline do hero, parallax |
| ScrollTrigger | 3.12.5, mesmo caminho | Revelação em cascata (`batch`) e subida do wordmark 3D |
| Google Fonts | Inter, Libre Baskerville, Space Grotesk via `fonts.googleapis.com` | Tipografia |
| Emblema | PNG do app em data: URI (1 ocorrência) | Header, perguntas, rodapé |

Sem fetch, sem imagens remotas, sem service worker, sem alert. Único link externo: `https://www.valorumdash.com.br` (3 ocorrências). Se o GSAP não carregar, a página fica inteira visível e estática (o conteúdo só é escondido para animar quando o GSAP está presente). O script principal fica no fim do body, envolto em `{ }`. Há também o script padrão de restauração de campos do ambiente de prévia (`claude.hot`), que só repõe o e-mail digitado se a prévia recarregar.

## 6. Testes feitos (2026-12-19)

Feitos com Microsoft Edge headless (playwright-core da cópia `valorum-app`, sem instalar nada), abrindo o arquivo local.

| Teste | Resultado |
|---|---|
| Largura sem estouro (`scrollWidth = innerWidth`) | OK em 360, 414, 768, 1024, 1280, 1440 e 1920 px. Na primeira rodada, 360px estourava (wordmark 3D com mínimo de 84px e slides de perguntas deslocados); corrigido com `clamp(64px, 20vw, 290px)`, `overflow-x: clip` no footer e `overflow: hidden` no palco das perguntas |
| Erros de JavaScript | Nenhum em todas as larguras |
| Interações | Clique em 03 abre o card (aria-expanded=true); dot 2 troca o slide e o painel; → nas perguntas vai para 02/06; envio do formulário mostra "Pedido não enviado: esta é uma página de demonstração…" e nada sai da página |
| Alvos de toque | Todos os links, botões e campos com 44px ou mais (marca e link "Entrar" do formulário corrigidos para 44px) |
| Movimento reduzido | Com `prefers-reduced-motion: reduce`, o GSAP não roda e o CSS zera animações e transições (inclusive o pulso); a página fica completa e estática (conferido em 1440px) |
| Foco visível | Contorno 2px dourado claro nas seções escuras e dourado escuro (`#8a6a2b`) nas claras; link "Pular para o conteúdo" |
| Contraste (WCAG 2.x) | Navy sobre dourado 8,06:1 (gradiente: 6,66 a 10,39); dourado sobre navy 8,06:1 e sobre card 7,06:1; `#8a6a2b` sobre branco 5,03:1 e sobre gelo 4,60:1; `#94a3b8` sobre navy 7,01:1 e sobre card 6,14:1; `#475569` sobre branco 7,58:1 e sobre gelo 6,94:1; texto `#1f2a37` no card dourado 6,52:1; links do rodapé 12,11:1; placeholder 5,46:1. Todos AA |
| Capturas conferidas | Página inteira em 1280 e 360 px; hero, benefícios e rodapé em 360 px |

Não testado: leitor de tela real, Safari/iOS e Firefox, e o ambiente de prévia com CSP (a Diretoria publica).

## 7. Pendências

1. **Port para Next.js + Tailwind + Framer Motion**: depende de aprovar a instalação de pacotes. A estrutura (tokens, seções, estados) já está pronta para virar componentes.
2. **Termos de uso e Política de privacidade**: não existem; aparecem como texto "(em preparação)". Obrigatórios antes de coletar e-mail de verdade (LGPD) e antes de vender (CDC).
3. **Preço**: aguarda A-0002. A página diz que o preço não foi definido; atualizar a pergunta "Quanto custa?" quando houver decisão.
4. **Afirmação de E2EE**: só com "na nova versão" até o lançamento da versão com D-009. Revisar no dia do lançamento.
5. **Formulário de convite**: hoje não envia nada. Ligar ao fluxo real (`valorum_access_requests` ou link para a tela de entrada) exige decisão e revisão de LGPD.
6. **Recursos da produção (25/10)**: Patrimônio, Cartões, ocultar valores e lançamento rápido estão na produção mas não na base local. Se a nova versão sair da base local sem esses módulos, as seções 02/03 e os benefícios precisam ser revistos.
7. **Revisão de conformidade (Revisor de Conformidade BR)** antes de qualquer publicação pública: CDC, LGPD, CONAR e a coerência das afirmações da seção 4.

## Revisão v2 (T-0020)

Pedido do humano, de 2026-12-19, com as capturas `ajuste-anexo1-hero.png`, `ajuste-anexo2-beneficios.png` e `ajuste-anexo3-rodape.png`. Conteúdo e afirmações não mudaram: nenhum texto novo, número, promessa ou depoimento. A única mudança de texto é a `meta claude:search`, que deixou de citar o "valorum em 3D". As seções 2 a 5 acima continuam valendo, com as substituições abaixo.

### O que mudou
| Pedido | Como foi atendido |
|---|---|
| Parallax em todos os movimentos, nos dois sentidos | Todas as animações de rolagem passaram a usar `ScrollTrigger` com `scrub` (0,7 a 1,2). Saiu o `batch` com `once: true`. Cada `[data-reveal]` entra ao descer e sai ao subir. `data-reveal="N"` muda o deslocamento (40 a 136 px), e assim cards da mesma linha andam em velocidades diferentes. `[data-depth="N"]` faz um parallax contínuo de +N a −N px em: barras dos 12 meses, palco dos celulares em Benefícios, "256 bits" e aspas das Perguntas. |
| Camadas no hero | A entrada no carregamento continua nos elementos internos. O parallax de saída fica nos contêineres e se desfaz ao voltar ao topo. As velocidades são: glow de fundo (+140 px, mais lento), título (−90 px e opacidade até 0,25), texto e CTA (−60 px), etapas (−100 px), mockups (−150 px, mais rápido) e estrelas girando. O glow virou a camada `.hero-glow`. |
| 60 fps | Só `transform` e `opacity`. O hover dos cards Sobre e Privacidade passou a usar as propriedades `translate`/`scale`, para não disputar o `transform` com o GSAP. `.feat.on` recebeu `z-index: 2`, assim o popup fica acima dos vizinhos que têm transform. |
| Movimento reduzido | Nada é criado: 0 ScrollTriggers e todos os elementos visíveis e parados (testado). |
| Hero (anexo 1) | Título com 2 linhas na mesma margem, sem recuo: "SEU PATRIMÔNIO À VISTA," / "MÊS A MÊS". O tamanho agora é `clamp(30px, min(5.4vw, 9.6vh), 96px)`, limitado também pela altura. Padding e margem do hero foram reduzidos. Em 1440×800: título 112–266 px, CTA até 546 px, topo dos mockups em 293 px. Em 1280×720: CTA até 517 px, mockups a partir de 264 px. |
| Quebra após a vírgula (anexo 2) | `<br>` depois da vírgula em todos os títulos que têm vírgula: hero, "SEM PLANILHA, / SEM FÓRMULA", "SEUS CARTÕES, / ORGANIZADOS" e "SEUS DADOS, / SUA CHAVE". Os outros títulos não têm vírgula. `text-wrap: balance` em `.display` evita palavra órfã. Em 360 px o hero fica "SEU PATRIMÔNIO / À VISTA, / MÊS A MÊS", e a regra se mantém. |
| Título do rodapé cortado (anexo 3) | O corte vinha do wordmark com `margin-top` negativo e da altura de linha 0,98. Com a logo nova não há sobreposição, e `.display` passou a `line-height: 1.02`. O título aparece inteiro em todas as larguras. |
| Logo no lugar do "valorum" 3D (anexo 3) | Lockup em SVG inline, centralizado: emblema de coroa, wordmark VALORUM em Libre Baskerville com tracking 0,2em, e GESTÃO FINANCEIRA E PATRIMONIAL entre dois filetes dourados. Dourado champagne em gradiente metálico (`#f4e6c2` → `#a88b52`), brilho radial suave atrás e um reflexo diagonal que corre sobre emblema e wordmark (clip-path) conforme a rolagem. Entra com parallax: sobe, vai de escala 0,9 a 1 e o subtítulo chega depois. Tudo reverte ao subir. No celular o subtítulo cresce para ficar legível e os filetes somem. |
| Emblema vetorial | Redesenhado como path SVG a partir de `public/brand/symbol.svg` (raster de 1864×1312 renderizado no Edge e medido linha a linha). Na comparação pixel a pixel com o original, a diferença XOR é de 2,1% da área, quase toda no antialiasing das bordas. O mesmo path substituiu o PNG de 6 KB no header, nas Perguntas e no rodapé, então o emblema fica nítido em qualquer tamanho. |
| Peso | 83 KB, abaixo de 86 KB na v1 (limite: 400 KB). Nenhum raster embutido. |

### Testes v2 (Edge headless, playwright-core do valorum-app, 2026-12-20)
| Teste | Resultado |
|---|---|
| Erros de JS ou console | Nenhum em 360×760, 768×1000, 1280×720 e 1440×800 |
| Largura (`scrollWidth = innerWidth`) | OK nas 4 larguras. Os únicos elementos além da borda são os slides inativos das Perguntas e o painel lateral do leque em 768, que ficam dentro de contêineres com `overflow: hidden` |
| Primeira dobra | Em 1440×800 e 1280×720, título, subtítulo, CTA e topo dos mockups cabem na primeira tela. Em 360 e 768, as linhas do título ficam alinhadas na mesma margem esquerda |
| Rolagem para baixo e depois para cima | No meio da página: título do hero em y −90 e opacidade 0,25, mockups em −150 e itens revelados em y 0 e opacidade 1. Ao voltar ao topo, todos retornam ao estado inicial (título e mockups em y 0, itens abaixo da dobra em y +N e opacidade 0). No fim da página, os itens do rodapé ficam com opacidade 1 |
| Movimento reduzido | 0 ScrollTriggers; nenhum elemento oculto ou deslocado |
| Screenshots | `landing-v2-hero.png`, `landing-v2-beneficios.png` e `landing-v2-rodape.png` (1440×800), conferidos visualmente |
| Correção pós-revisão (2026-12-20) | **Estrelas do hero:** depois de rolar e voltar ao topo, ficavam em −120° e davam um giro brusco no 1º scroll. Agora o giro do scroll fica no wrapper `.spark` (`fromTo` de 0° a 180°) e a entrada no `.spark-in` interno. Teste em 1440×800 e 360: começam em 0°, estão em 12,8° (1440) e 7,5° (360) com 60 px de rolagem e voltam a 0° no topo, sem erros de JS. **Também:** saiu o `content:""` de `.foot-glow`. O subtítulo do lockup no celular agora tem ~11,4 px (era ~9 px). O título do rodapé ganhou `padding-block: .16em`, e o texto cabe na caixa nas duas larguras (antes passava 8 px). |

## Versão pública (T-0019)

Autor: Designer de UI, 2026-12-21. Base: parecer da T-0017.

**Situação: os arquivos estão prontos para revisão, e a página ainda NÃO pode ser publicada.** Dos 6 bloqueantes, 5 foram tratados e o **5 continua ABERTO** (fornecedor, termos e política). Publicar também exige nova revisão de conformidade e aprovação humana.

- Página: `landing/index.html` (86.169 bytes). Versão anterior: `arquivo/index-v2-previa.html`, idêntica à v2 e fora da pasta da página.
- Fontes de cada afirmação: `06_MARKETING/MAPA_DE_AFIRMACOES.md`. Licenças: `08_QUALIDADE/LICENCAS.md`.
- As seções 2 a 7 acima descrevem as versões anteriores. Onde divergirem, vale esta seção.

### Parecer da T-0017, item a item
| Item | O que foi feito | Situação |
|---|---|---|
| **Bloqueante 1:** omissão sobre a nuvem | A página diz, em Sobre, Benefícios, Privacidade e Perguntas, que a cópia na nuvem não tem criptografia de ponta a ponta. Em Privacidade e Perguntas, diz também que quem opera o serviço tem acesso técnico a ela. Os títulos "Seus dados, sua chave" e "Privado por padrão" passaram a falar só da cópia local | Resolvido, a confirmar na revisão |
| **Bloqueante 2:** promessa de criptografia "na nova versão" | As duas frases saíram. A página não cita recurso futuro | Resolvido, a confirmar na revisão |
| **Bloqueante 3:** Patrimônio e Cartões | Os dois módulos existem no site no ar (o arquivo servido em 2026-12-21 tem o mesmo nome do analisado) e na branch `integracao` (T-0015, T-0016, T-0021) | Resolvido **com condição**: não trocar o site no ar por uma versão sem esses módulos |
| **Bloqueante 4:** formulário | Formulário e código de envio retirados. Os CTAs abrem `https://www.valorumdash.com.br`, com a orientação de escolher "Solicitar convite" | Resolvido na página. O cadastro do **app** continua pedindo e-mail sem política de privacidade (ver bloqueante 5) |
| **Bloqueante 5:** termos, política e fornecedor | Só o lugar foi criado: bloco "Informações legais" no rodapé, com três quadros marcados "Pendente" (`data-pendente`). Nenhum dado foi inventado | **ABERTO:** depende do humano e de advogado |
| **Bloqueante 6:** mapa e licenças | O mapa está em `06_MARKETING/` e as licenças em `08_QUALIDADE/` | Resolvido. A autoria do emblema e a origem dos ícones estão como "não confirmada" |
| **Importante 7:** saldo transportado | Frase retirada do item Meses | Resolvido |
| **Importante 8:** offline e perda de dados | A página avisa que limpar o navegador apaga a cópia e pede backup antes. Na rodada 2, passou a dizer que quem abriu pelo Acesso offline precisa entrar de novo com internet para sincronizar | Resolvido, a confirmar na revisão |
| **Importante 9:** terceiros recebem o IP | Uma frase no rodapé informa. Os scripts ganharam SRI. Google Fonts e cdnjs continuam, como a tarefa permitiu | **Parcial:** falta constar na política, ou hospedar fontes e scripts junto com o site |
| **Importante 10:** licença do GSAP | Atualizado para 3.13.0, com a licença registrada | Resolvido |
| **Importante 11:** script `claude.hot` | Retirado | Resolvido |
| **Importante 12:** confusão com atividade regulada | "Não administra recursos nem faz recomendação de investimento" em Sobre, no rodapé e em uma pergunta nova. "Planejador" virou "simulador" no item 02 | Texto resolvido. **O enquadramento na CVM depende de advogado** |
| **Importante 13:** "cada pedido é analisado" | Continua verdadeiro | Rever se o acesso passar a ser automático |
| **Menores 14 e 15:** mockups | Rótulo "Representação ilustrativa" no hero e em Benefícios. Checklist, lançamento, gráfico e proventos usam textos reais do app | Resolvido |
| **Menor 16:** "Assuma o controle…" | Mantido: é texto do humano e o parecer aceita | Sem mudança |
| **Menor 17:** marca | Nada a fazer na página | **ABERTO:** busca no INPI |
| **Menor 18:** anúncios | Tráfego em stand-by | Não se aplica agora |

### Outros erros corrigidos
- As etapas diziam que a senha era escolhida depois da aprovação. No app ela é criada no cadastro, e o pedido só é enviado ao clicar em "Solicitar acesso".
- "12 meses lado a lado" virou "12 meses na mesma visão": o consolidado é uma tabela com um mês por linha.
- "Ocultar valores" agora diz que os campos de edição continuam visíveis.
- "Cópia local criptografada" quebrava no meio da palavra em 1280 px. O título do card virou "Cópia local cifrada".

### O que o humano precisa fornecer
1. Nome empresarial ou nome completo do responsável, e CNPJ ou CPF.
2. Endereço físico e contato eletrônico.
3. Quem responde pelos dados pessoais (encarregado ou canal de contato da LGPD).
4. Região e plano do Supabase e prazo de guarda de dados e backups, para a política.
5. Quem criou o emblema e se há cessão de direitos.
6. Onde a página será hospedada (ver abaixo).

### O que depende de advogado
1. Termos de uso e Política de privacidade, cobrindo conta, dados financeiros sincronizados, Supabase, Google e Cloudflare, transferência internacional, retenção e direitos do titular.
2. Se "gestão patrimonial" e o simulador de aportes se aproximam de atividade regulada pela CVM, e qual aviso usar.
3. Marca "Valorum" no INPI.
4. O texto que explica a diferença entre a cópia local e a da nuvem.

### Antes de publicar
- **Hospedagem:** em 2026-12-21 o site no ar envia uma CSP que só aceita scripts e fontes do próprio domínio (`script-src 'self'; font-src 'self'`). No mesmo projeto, esta página perderia o script embutido, o GSAP e as fontes. É preciso outro endereço, uma CSP própria ou hospedar os arquivos e separar o script.
- **Links legais no app:** termos e política também precisam aparecer no cadastro do app, onde os dados são coletados de fato.
- **Trava:** enquanto `grep data-pendente landing/index.html` encontrar algo, a página não está pronta.
- **Lançamento da versão nova:** rever o texto sobre a nuvem no mesmo dia (linha 27 do mapa).

### Testes (Edge headless, 2026-12-21)
| Teste | Resultado |
|---|---|
| Erros de JS, console ou requisição | 0 em 360, 768, 1280 e 1440 px, e em 1440 px com movimento reduzido |
| Estouro de largura | 0 nas quatro larguras. Nenhum título, texto ou link cortado |
| Parallax | 42 ScrollTriggers, todos com `scrub`. As 7 camadas medidas no hero e no rodapé mudam ao descer e voltam ao valor inicial no topo |
| Movimento reduzido | 0 ScrollTriggers |
| Primeira dobra | Título e CTA na primeira tela nas quatro larguras |
| Interações | Itens 02 a 04, aba 3 de Benefícios e navegação até a pergunta 07/07 |
| Integridade (SRI) | Os dois scripts carregam com o hash |
| Áreas de toque | 44 px ou mais, exceto o link "Entenda a diferença", que fica dentro de uma frase |
| Contraste | Os textos novos usam só pares de cor já medidos na seção 6 (mínimo 4,60:1). Não refiz a medição |
| Duração | 24 s, com as larguras em paralelo |

Capturas: `landing-v3-privacidade.png` e `landing-v3-informacoes-legais.png`. Não testado: leitor de tela, Safari, Firefox e celular real.

### Rodada 2 (2026-12-21): correções C1 a C4 do parecer da T-0019
| Item | O que mudou |
|---|---|
| **C1:** envio ao reconectar | Card "Funciona sem internet" e pergunta 4 usam o texto proposto pelo revisor. A mesma ressalva entrou em dois lugares de Privacidade: na nota da nuvem e no card "Funciona offline" |
| **C2:** destaque "256 bits" | Virou "Cifrado no aparelho". O número ficou só no corpo do texto, junto do limite de 6 a 8 caracteres. O limite também entrou na pergunta 7 |
| **C3:** planejador e auditoria | Linhas 3 e 4 do mapa citam os itens apontados e estão "PENDENTE de advogado para publicação" |
| **C4:** mapa completo | Afirmações ausentes incluídas (linhas 5, 14, 27, 32 e 34). "Você registra tudo à mão" foi trocado, e "Você informa os dados", no item 02, também |

A publicação continua bloqueada pelos itens P1 a P7 do parecer, menos o P5, resolvido com a mudança da v2 para `arquivo/`.

**Testes (Edge headless, 23 s):** 360, 768 e 1440 px, mais 1440 px com movimento reduzido. 0 erros de JS, 0 estouro de largura, 42 animações com `scrub`, e as 7 camadas medidas voltam ao valor inicial ao subir. Com movimento reduzido, 0 animações.
