# Vídeo de campanha da Valorum (T-0047)

Pedido do humano (23/12/2026): "MATERIAL 2 — VÍDEO DE CAMPANHA DA VALORUM (SALVO NO COMPUTADOR)", de 20 a 25 s, 1080p a 60 fps, com transições próprias.

## Arquivo
- **Vídeo:** `C:\Users\User\Documents\VALORUM\videos\valorum-campanha-v1.mp4`. H.264, 1920×1080, 60 fps, 1.500 quadros, 25,0 s, 9,1 MB, sem áudio. O arquivo fica fora do git por ser binário.
- **Projeto:** `06_MARKETING/video-campanha/`. `cena.html` tem a animação inteira, `render.mjs` faz a gravação e `assets/` tem o símbolo oficial, as fontes Cinzel e Manrope e a licença OFL.
- **Gravar de novo:** `node render.mjs <saida.mp4>`, em cerca de 2 min. Usa o Playwright já instalado na worktree `candidata`, o Edge do Windows e o ffmpeg. Nada foi instalado. Para gravar só alguns quadros e conferir: `node render.mjs <pasta> --quadros 1.6,10.5`.

**Nada foi publicado nem enviado.** Usar o vídeo em post ou anúncio exige outro pedido de aprovação. O tráfego pago continua em stand-by.

## Roteiro
| Tempo | Cena | Transição/efeito |
|---|---|---|
| 0–3 s | Partículas douradas convergem sobre linhas de perspectiva. Surge o símbolo com brilho metálico e reflexo de lente. | Convergência de partículas, linhas desenhadas, flare |
| 3–6 s | Tela dividida: à esquerda o símbolo no navy, à direita "VALORUM", "Controle financeiro e patrimonial" e "Pessoal, visual e sem planilha." | Metades entram em sentidos opostos e o texto sobe por máscara vertical |
| 6–9 s | Paleta: Navy #0C1A2E, Navy profundo #16294A, Ouro #C9A35A, Champanhe #E8D8B2, com textura escovada | Persianas diagonais douradas e navy, colunas subindo |
| 9–14 s | "Patrimônio registrado", contador até R$ 482.950,00 com selo **"Valor ilustrativo"** e gráfico dourado se desenhando. Três cartões em 3D: "Cifrado no aparelho", "Funciona sem internet", "12 meses na mesma visão" | Persianas, contador, linha desenhada, cartões com inclinação e flutuação |
| 14–18 s | Mosaico 3×3 com telas reais do app (dados fictícios): Visão geral, Patrimônio e Consolidado (Planejador, Meses e Auditoria saíram na 2ª rodada, porque mostravam "Yield anual esperado 10%" e a meta de 35%, pontos pendentes nas linhas 3 e 4). Nota "Telas do app com dados fictícios" | Afastamento de câmera com profundidade de campo |
| 18–21 s | "Organize." (claro sobre navy), "Acompanhe." (navy sobre ouro), "Planeje." (ouro sobre navy) | Círculo que se expande com distorção líquida |
| 21–25 s | Símbolo, "VALORUM", "Seu patrimônio à vista, mês a mês." e "valorumdash.com.br" | Raios convergindo, o nome se abrindo e esmaecimento no fim |

## De onde vem cada texto (MAPA_DE_AFIRMACOES)
| Texto no vídeo | Linha do mapa |
|---|---|
| "Controle financeiro e patrimonial" / "Pessoal, visual e sem planilha." | 1 (OK) |
| "Cifrado no aparelho" / "A cópia local é cifrada com chave derivada da sua senha." | 25 (OK, revisar no lançamento) |
| "Funciona sem internet" / "Depois do primeiro acesso no aparelho." | 21 |
| "12 meses na mesma visão" / "Renda, gastos, patrimônio e saldo de cada mês." | 12 (OK) |
| "Seu patrimônio à vista, mês a mês." | I1 (OK) |
| "Organize." "Acompanhe." "Planeje." | Verbos ligados a recursos existentes: lançamentos (11, 18), consolidado (12), projeção mês a mês com o seu cenário (16) e evolução patrimonial (13). Registrar os três verbos no mapa antes do uso comercial |
| R$ 482.950,00 | Número de exemplo, com selo "Valor ilustrativo" na tela |

## Diferenças em relação ao texto do pedido (e por quê)
1. **"Multiplique." virou "Planeje.".** "Multiplique" sugere ganho de dinheiro, e o app não administra recursos nem promete rentabilidade (linhas 3 e 4 do mapa).
2. **"Proteja." virou "Acompanhe."**, e **"Acesso Individual Seguro" saiu**. Promessas absolutas de segurança não têm linha OK no mapa. "Acesso por convite" vai mudar quando a cobrança abrir.
3. **"Seu patrimônio em total controle, online ou offline." virou "Seu patrimônio à vista, mês a mês."** (I1). "Total controle" é exagero, e "offline" tem limites (linhas 21 e 22).
4. **"Cópia Local Criptografada" virou "Cifrado no aparelho"**, como no site, e **"Funcionamento Online e Offline" virou "Funciona sem internet, depois do primeiro acesso no aparelho"**, com a condição da linha 21.
5. **O valor de R$ 482.950,00 mostra "Valor ilustrativo"** para não parecer resultado de cliente.
6. **Paleta com as cores do app** (#0C1A2E, #16294A, #C9A35A, #E8D8B2), não as aproximações do pedido (#0B1320, #141E30, #D4A853). Os códigos mostrados na tela precisam ser os verdadeiros.
7. **Sem traço desenhado da logo.** O símbolo oficial é imagem e não tem vetor. A logo é revelada com brilho.
8. **A tela de Cartões ficou fora do mosaico.** A captura `cartoes.png` ainda tem revisão pendente (ESTADO_ATUAL).
9. **Sem música.** Nenhuma trilha licenciada estava disponível. Se for usar uma trilha, ela precisa de licença de uso comercial.

## Verificação
- `ffprobe`: h264, 1920×1080, 60/1, 1.500 quadros, 25,000000 s.
- Quadros tirados do próprio mp4 (n = 150, 360, 700, 1000, 1150, 1260, 1400, 1490): todas as cenas aparecem na ordem do roteiro.
- Telas do mosaico: capturas de `05_IDENTIDADE_VISUAL/app-visual-producao/` (conta de teste "ana"). Conferida a da Visão geral, com dados marcados como fictícios ("Salário fictício", "Mercado fictício"). As outras cinco (Patrimônio, Auditoria, Meses, Consolidado, Planejador) ficam para a revisão conferir.

## 2ª rodada (correções do parecer da 1ª)
1. Média: "Gestão financeira e patrimonial" saiu da cena 2. No lugar ficou "Controle financeiro e patrimonial" (linha 1). "Gestão patrimonial" pode ser lida como atividade regulada pela CVM (linha 3, pendente de advogado). O mesmo subtítulo existe na logo e na tela de carregamento do app. Isso fica registrado para o humano e o advogado decidirem, fora desta tarefa.
2. Baixa: o mosaico agora usa só Visão geral, Patrimônio e Consolidado.
3. Baixa: o selo "Valor ilustrativo" passou de 22 px para 34 px.
4. Baixa: o verbo "Planeje." agora se apoia nas linhas 16 e 13, não mais na 4.
5. Baixa: fontes, símbolo e vídeo registrados em `08_QUALIDADE/LICENCAS.md`.
6–7. Baixa: os limites do modo sem internet e da senha (linhas 22, 24 e 26) e a linha 2 ("não é banco") precisam ir na legenda ou na página de destino quando o vídeo for usado. A política de serviços financeiros da Meta precisa ser conferida na data da campanha. As duas coisas ficam para o pedido de uso.
- O vídeo foi gravado de novo no mesmo caminho (`valorum-campanha-v1.mp4`).
