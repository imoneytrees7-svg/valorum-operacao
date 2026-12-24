# Licenças da landing page da Valorum
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0019
- Autor: Designer de UI · Data: 2026-12-21 · Versão: v1
- Escopo: `06_MARKETING/landing/index.html`. Não cobre as dependências do app.

## Fontes
| Item | Versão | Licença | Titular (texto da licença) | Fonte oficial, aberta em 2026-12-21 | Situação |
|---|---|---|---|---|---|
| Inter (400, 500, 600) | Servida pelo Google Fonts, sem versão fixa | SIL Open Font License 1.1 | Copyright 2020 The Inter Project Authors | https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt | Confirmada |
| Libre Baskerville (400, 700) | Idem | SIL Open Font License 1.1 | Copyright 2012 The Libre Baskerville Project Authors, com nome reservado "Libre Baskerville" | https://raw.githubusercontent.com/google/fonts/main/ofl/librebaskerville/OFL.txt | Confirmada |
| Space Grotesk (500, 600, 700) | Idem | SIL Open Font License 1.1 | Copyright 2020 The Space Grotesk Project Authors | https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/OFL.txt | Confirmada |

Se as fontes forem hospedadas junto com o site, o arquivo `OFL.txt` de cada uma vai junto.

## Bibliotecas
| Item | Versão | Licença | Origem | Situação |
|---|---|---|---|---|
| GSAP | 3.13.0 (era 3.12.5) | GSAP Standard License, em vigor desde 30/04/2025 | `cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js`, com SRI sha512 | Confirmada: o cabeçalho do arquivo aponta para https://gsap.com/standard-license. A página da licença (https://gsap.com/community/standard-license/) permite uso em qualquer site e diz que o uso comercial está coberto |
| ScrollTrigger | 3.13.0 (era 3.12.5) | Idem | `cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js`, com SRI sha512 | Confirmada, igual ao GSAP |
| Protótipo de movimento (T-0048, só local): framer-motion 15.0.3, lenis 1.3.32, gsap 3.15.1, react 18.3.1 | Ver item | framer-motion, lenis e react: MIT; gsap: GSAP Standard License | npm, instalados só em `06_MARKETING/landing-movimento/node_modules` | Licenças lidas no package.json de cada pacote. Não estão no site no ar |
| Lenis 1.3.32 da página v4 (T-0049, só local) | 1.3.32 | MIT | `06_MARKETING/landing-v4/lenis.min.js`, copiado do pacote npm; ao publicar, servir do próprio domínio | Licença lida no package.json. Não está no site no ar |

- Uso proibido por essa licença: ferramentas visuais de criar animação sem código que concorram com a Webflow. Não é o caso da página.
- A página da licença não diz se a 3.12.5 está coberta. Por isso troquei para a 3.13.0.

## Imagens e desenhos
| Item | Origem | Licença | Situação |
|---|---|---|---|
| Emblema e logo Valorum (SVG no cabeçalho, nas perguntas e no rodapé) | Vetor redesenhado na T-0020 a partir de `valorum-app/public/brand/symbol.svg` | Marca do humano, segundo a operação | **Não confirmada.** Não há documento de autoria ou cessão do desenho nem registro no INPI nos arquivos |
| Ícones de interface (sprite SVG, 20 símbolos `i-*`) | Escritos dentro da página na T-0017. A origem não foi registrada na época | — | **Não confirmada.** Comparei cada traço com o `lucide-react` 0.344.0: só o sinal de "certo" do `i-shield` é igual ao de um ícone Lucide |
| Painéis, celulares, cartões e gráficos | HTML e CSS desenhados para a página, com valores fictícios | Criação da operação | Sem material de terceiros identificado |
| Fotos | Nenhuma | — | Não se aplica |
| Fontes Cinzel e Manrope (vídeo de campanha, T-0047) | `06_MARKETING/video-campanha/assets/`, copiadas do app | SIL Open Font License 1.1 (`assets/OFL.txt`) | Uso comercial permitido. A licença acompanha os arquivos |
| Símbolo Valorum no vídeo e na intro do painel (T-0046/T-0047) | `public/brand/symbol.svg` do app, sem alteração | Marca do humano | Mesma pendência do emblema acima (autoria/INPI) |
| Vídeo `valorum-campanha-v1.mp4` | Gerado pela operação a partir de `cena.html`, sem música nem imagens de terceiros | Criação da operação | Sem material de terceiros |
| Fontes Plus Jakarta Sans, Inter e Cinzel do protótipo de movimento (T-0048) | Pacotes npm (Cinzel: `landing-movimento/public/fonts/`, cópia do app, com OFL.txt) `@fontsource-variable/plus-jakarta-sans` e `@fontsource-variable/inter` | SIL Open Font License 1.1 | Uso comercial permitido |
| Vídeo `valorum-landing-movimento-simulacao.mp4` (T-0048) | Gravação do protótipo local pela operação, sem música nem imagens de terceiros | Criação da operação | Sem material de terceiros. O símbolo tem a mesma pendência do emblema |

## Limitações
- Li as páginas de licença com uma ferramenta que resume o conteúdo. O humano ou o advogado deve abrir os links antes da publicação.
- Não consultei o INPI.

## Próximos passos
1. O humano confirma quem criou o emblema e se há cessão de direitos.
2. Fazer busca de anterioridade da marca "Valorum" no INPI, com um profissional.
3. Se quiser eliminar a dúvida dos ícones, trocar o sprite por um conjunto com licença registrada.
