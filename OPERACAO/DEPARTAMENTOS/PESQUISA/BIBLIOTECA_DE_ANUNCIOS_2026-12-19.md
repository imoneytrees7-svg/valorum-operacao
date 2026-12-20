# Produtos low ticket com sinais indiretos: amostra da Biblioteca de Anúncios da Meta e marketplace Hotmart
**Subtítulo:** amostra de cerca de 25 cartões por busca, coletada pela Diretoria em 19/12/2026, e avaliações acumuladas no marketplace Hotmart, que medem demanda histórica. Nada aqui é venda comprovada.

- Tarefa: T-0012 · Decisão: D-010 · Departamento: PESQUISA
- Autor: Pesquisador de Tendências · Revisor: Verificador de Realidade (pendente)
- Data: 2026-12-19 (acesso a todas as fontes em 19/12/2026)
- Versão: v2 (rodada 2; o que mudou está na seção H)

> **Como ler este relatório**
> 1. **Biblioteca de Anúncios da Meta:** o Pesquisador não conseguiu abri-la (HTTP 403, seção A.1). A **Diretoria** abriu a Biblioteca no navegador, sem login, e gravou os dados brutos em `OPERACAO/DEPARTAMENTOS/PESQUISA/dados/BIBLIOTECA_BRUTO_2026-12-19.md`: 10 buscas (7 iniciais e 3 dos recortes do Top 3), de 22 a 30 cartões cada, só anúncios **ativos** no Brasil, na ordem que a Meta aplica por padrão (`total_impressions`). É uma **amostra**, não o universo: as buscas exibem de ~1.100 a ~40.000 resultados.
> 2. **Dias no ar e nº de variações são indicadores indiretos.** Mostram que o anunciante continua pagando pelo anúncio. Não provam venda, lucro nem retorno.
> 3. **Marketplace Hotmart:** o nº de avaliações é acumulado e não tem data. Mede **demanda histórica**, não desempenho atual.
> 4. Etiquetas: **[DADO OBSERVADO]** (fonte e data), **[INDICADOR INDIRETO]** (o que o dado sugere), **[HIPÓTESE]** (inferência sem fonte), **N/D** (não disponível). Nenhum item tem [RESULTADO COMPROVADO].

---

## A. Método e limitações de acesso

### A.1 O que foi tentado e o resultado
| # | Método | URL / consulta | Resultado | Situação |
|---|---|---|---|---|
| 1 | Biblioteca de Anúncios direta pelo Pesquisador, busca "planilha" (BR, ativos) | https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=BR&q=planilha&search_type=keyword_unordered&media_type=all | HTTP 403 Forbidden | FALHOU |
| 2 | Idem, busca "pay.kiwify" | https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=BR&q=pay.kiwify&search_type=keyword_unordered | HTTP 403 Forbidden | FALHOU |
| 3 | Página inicial da Biblioteca | https://www.facebook.com/ads/library/ | HTTP 403 Forbidden | FALHOU |
| 4 | Versão mobile, busca "ebook" | https://m.facebook.com/ads/library/?...&q=ebook | Redireciona (302) para a www, que devolve 403 | FALHOU |
| 5 | Serviço intermediário de renderização | — | Bloqueado pela checagem automática de permissões; não contornado | NÃO EXECUTADO |
| 6 | **Coleta da Diretoria no navegador (sem login)** | 10 buscas listadas em A.2 | 66 linhas de anúncios relevantes nas buscas 1 a 7, mais 20 linhas e notas nas buscas 8 a 10 (seção "Complemento"), gravadas em `dados/BIBLIOTECA_BRUTO_2026-12-19.md` | **FUNCIONOU (fonte principal de sinal de anúncio)** |
| 7 | Agregadores de "ofertas escaladas" | https://escalalow.com.br/ · https://github.com/LucasRobs/lowticketswiki | EscalaLow exige conta (não criada); lowticketswiki desatualizado (14/11/2026) | PARCIAL (1 item de terceiro, item 18 da tabela C) |
| 8 | Buscas no marketplace Hotmart | https://hotmart.com/pt-br/marketplace/produtos?q=... (A.3) | Lista nome, produtor, nota e nº de avaliações (sem preço) | FUNCIONOU |
| 9 | Checkout Hotmart pelo código | https://pay.hotmart.com/{código} | Preço à vista, parcelamento, bump | FUNCIONOU |
| 10 | Página oficial da ANBIMA (contexto do #2) | https://www.anbima.com.br/pt_br/noticias/equivalencia-entre-certificacoes-o-que-muda-com-a-chegada-das-novas-cpa-c-pro-r-e-c-pro-i.htm | Notícia de 13/11/2025 aberta | FUNCIONOU |

### A.2 Buscas na Biblioteca de Anúncios (coletadas pela Diretoria em 19/12/2026)
Filtros: Brasil, todos os anúncios, somente ativos, todas as mídias. [DADO OBSERVADO, arquivo de dados brutos]
| # | Busca (`q=`) | Tipo | Total exibido pela Meta | Uso neste relatório |
|---|---|---|---|---|
| 1 | `pay.hotmart.com` | palavra-chave | ~4.300 | sim |
| 2 | `pay.kiwify.com.br` | palavra-chave | ~11.000 | sim |
| 3 | `"R$ 19,90"` | frase exata | ~28.000 | descartada (grandes marcas) |
| 4 | `"acesso imediato"` | frase exata | ~40.000 | sim |
| 5 | `atividades alfabetização` | palavra-chave | ~3.300 | sim |
| 6 | `pack canva` | palavra-chave | ~1.100 | sim |
| 7 | `mapas mentais` | palavra-chave | ~7.000 | sim |
| 8 | `posts para contadores` | palavra-chave | ~24.000 (ampla: traz software, cursos e escritórios) | sim (recorte do #3) |
| 9 | `CPA ANBIMA` | palavra-chave | ~220 | sim (recorte do #1) |
| 10 | `ar condicionado defeitos` | palavra-chave | ~330 | sim (recorte do #2) |

As buscas 8 a 10 foram feitas pela Diretoria depois da primeira versão da rodada 2, com o mesmo método (25 a 30 cartões lidos por busca), para medir o recorte de cada candidato do Top 3.

### A.3 Buscas no marketplace Hotmart (todas em 19/12/2026)
| Rodada | Busca | URL |
|---|---|---|
| 1 | atividades alfabetização (refeita na rodada 2) | https://hotmart.com/pt-br/marketplace/produtos?q=atividades%20alfabetiza%C3%A7%C3%A3o |
| 1 | pack canva | https://hotmart.com/pt-br/marketplace/produtos?q=pack%20canva |
| 1 | devocional | https://hotmart.com/pt-br/marketplace/produtos?q=devocional |
| 1 | mapas mentais concursos | https://hotmart.com/pt-br/marketplace/produtos?q=mapas%20mentais%20concursos |
| 1 | receitas croche | https://hotmart.com/pt-br/marketplace/produtos?q=receitas%20croche |
| 1 | planilha financeira | https://hotmart.com/pt-br/marketplace/produtos?q=planilha%20financeira |
| 2 | consciência fonológica | https://hotmart.com/pt-br/marketplace/produtos?q=consci%C3%AAncia%20fonol%C3%B3gica |
| 2 | pack canva contador | https://hotmart.com/pt-br/marketplace/produtos?q=pack%20canva%20contador |
| 2 | pack canva igreja | https://hotmart.com/pt-br/marketplace/produtos?q=pack%20canva%20igreja |
| 2 | pack posts estética | https://hotmart.com/pt-br/marketplace/produtos?q=pack%20posts%20est%C3%A9tica |
| 2 | resumo cpa | https://hotmart.com/pt-br/marketplace/produtos?q=resumo%20cpa |
| 2 | cpa 20 mapas mentais | https://hotmart.com/pt-br/marketplace/produtos?q=cpa%2020%20mapas%20mentais |
| 2 | reforma tributária | https://hotmart.com/pt-br/marketplace/produtos?q=reforma%20tribut%C3%A1ria |
| 2 | mapas mentais reforma tributária | https://hotmart.com/pt-br/marketplace/produtos?q=mapas%20mentais%20reforma%20tribut%C3%A1ria |
| 2 | ar condicionado defeitos | https://hotmart.com/pt-br/marketplace/produtos?q=ar%20condicionado%20defeitos |
| 2 | manual eletricista residencial | https://hotmart.com/pt-br/marketplace/produtos?q=manual%20eletricista%20residencial |
| 2 | figurinhas stories | https://hotmart.com/pt-br/marketplace/produtos?q=figurinhas%20stories |

Cada busca mostrou de 24 a 25 cartões e o botão "Mostrar mais produtos"; o total de resultados não aparece. [DADO OBSERVADO]

### A.4 Critérios de corte
- Preço à vista até R$ 97,00; entrega simples (PDF, imprimível, template), sem servidor.
- Fora do Top 3 por regra de risco: saúde, nutrição, estética, renda/dinheiro (GUIA_DE_AFIRMACOES §6, itens 1 e 2) e público infantil quando houver alternativa (GUIA §6, item 8). Aparecem só como referência de mercado.

### A.5 Limitações que mudam a leitura
1. **Amostra pequena da Biblioteca:** 22 a 30 cartões por busca, de totais de ~1.100 a ~40.000. Anunciantes fora desses cartões não foram vistos.
2. **Ordem por impressões é estimativa da Meta**, e "dias no ar" conta só o anúncio ativo (um anunciante pode trocar de anúncio e "zerar" a contagem).
3. **Preço do anúncio ≠ preço do checkout:** o preço vem do texto do anúncio quando aparece; na maioria das linhas é N/D.
4. **Avaliação Hotmart não é venda** e não tem data. Exemplo: "ALFABETINHO 2021".
5. **Checkout padrão ≠ link de oferta do anúncio.** Nenhum order bump apareceu nos 23 checkouts padrão abertos (16 na rodada 1, 7 na rodada 2). Pode haver bump só nos links usados nos anúncios. [HIPÓTESE]
6. **Kiwify, Cakto, Perfect Pay e Eduzz** só aparecem pelo domínio no anúncio; não têm avaliação pública.

---

## B. Produtos com sinal na Biblioteca de Anúncios (amostra da Diretoria, 19/12/2026)

Fonte de todas as linhas: `dados/BIBLIOTECA_BRUTO_2026-12-19.md`, coletado pela Diretoria em 19/12/2026. Link de cada anúncio: `https://www.facebook.com/ads/library/?id=<ID>`. "Dias" = dias no ar até 19/12/2026; "Var." = nº de anúncios que usam o mesmo criativo e texto. **Dias e variações são [INDICADOR INDIRETO]: o anunciante continua pagando; não é venda comprovada.** Preço e formato vêm do texto do cartão; "—" = não aparece no cartão (N/D).

| # | Produto (resumo do cartão) | Anunciante | ID (link) | Busca | Início | Dias | Var. | Domínio / checkout | Preço no texto | Padrão |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | "Manuscrito Gramatical", esquemas de português | Professor Jotta Rocha | [1429268641552534](https://www.facebook.com/ads/library/?id=1429268641552534) · [1478462030685721](https://www.facebook.com/ads/library/?id=1478462030685721) | 7 | 07/07/2025 · 26/04/2026 | 530 · 237 | 1 · 1 | instagram.com · jottarocha.com | — | Material visual de estudo |
| 2 | Mapas mentais de português | Ya Resumos | [616818978121956](https://www.facebook.com/ads/library/?id=616818978121956) | 7 | 10/07/2025 | 527 | 1 | instagram.com | — | Material visual de estudo |
| 3 | "Drive SST" com +90 mil arquivos de segurança do trabalho | Segurança dos Trabalhos | [1319063129938201](https://www.facebook.com/ads/library/?id=1319063129938201) | 1 | 30/09/2025 | 445 | 1 | pay.hotmart.com | R$ 25,00 | Biblioteca técnica |
| 4 | Assinatura de materiais pedagógicos | Pedagoteca App | [1392138012261189](https://www.facebook.com/ads/library/?id=1392138012261189) | 5 | 14/12/2025 | 370 | 1 | brasil.pedagoteca.io | — | Infantil / pedagógico |
| 5 | Material de alfabetização | Marcela - Atividades Educativas | [2091308781605005](https://www.facebook.com/ads/library/?id=2091308781605005) | 5 | 14/01/2026 | 339 | 1 | — | — | Infantil |
| 6 | Método para ensinar o bebê a dormir | Sosseguinho | [911051598194719](https://www.facebook.com/ads/library/?id=911051598194719) | 4 | 11/02/2026 | 311 | 1 | sono.sosseguinho.com.br | R$ 17 | Saúde + infantil (fora) |
| 7 | Catecismo ilustrado | Manual do Sucesso | [27274144372180687](https://www.facebook.com/ads/library/?id=27274144372180687) | 7 | 13/05/2026 | 220 | 1 | mapadocatecismo.com.br | — | Material visual (religioso) |
| 8 | Raciocínio lógico ilustrado | Raciocinei | [976677321638298](https://www.facebook.com/ads/library/?id=976677321638298) | 7 | 14/05/2026 | 219 | 1 | raciocinei.com | — | Material visual de estudo |
| 9 | Mapa mental de 107 páginas para CPA e de 68 páginas para C-PRO R | Meu Certificado (bancários) | [4650038995268165](https://www.facebook.com/ads/library/?id=4650038995268165) · [1510583480280746](https://www.facebook.com/ads/library/?id=1510583480280746) · [3955530024749618](https://www.facebook.com/ads/library/?id=3955530024749618) | 1 | 27/05/2026 · 17/06/2026 · 27/05/2026 | 206 · 185 · 206 | 1 · 1 · 2 | pay.hotmart.com | — | Material visual (certificação) |
| 10 | Coleção de caligrafia cursiva, 1º ao 6º ano | Atividades Cursiva | [1821569958804498](https://www.facebook.com/ads/library/?id=1821569958804498) · [1689170069064910](https://www.facebook.com/ads/library/?id=1689170069064910) · [1342240868018557](https://www.facebook.com/ads/library/?id=1342240868018557) | 5 | 29/05/2026 · 29/05/2026 · 27/06/2026 | 204 · 204 · 175 | 3 · 4 · 1 | atividadescursiva.com.br | — | Infantil |
| 11 | Kit +120 modelos de documentos psicológicos | ElloCursos Psicologia | [1636544074114993](https://www.facebook.com/ads/library/?id=1636544074114993) | 4 | 12/06/2026 | 190 | 1 | plataforma.ellocursos.com.br | — | Modelos para profissão regulamentada |
| 12 | Pack de figurinhas para Stories | Carla Figurinhas | [1337087735211383](https://www.facebook.com/ads/library/?id=1337087735211383) · [1748273329548863](https://www.facebook.com/ads/library/?id=1748273329548863) · [1245811691956102](https://www.facebook.com/ads/library/?id=1245811691956102) · [933238926107955](https://www.facebook.com/ads/library/?id=933238926107955) | 4 | 10/07/2026 a 29/09/2026 | 162 · 131 · 130 · 81 | 1 cada | — | R$ 5,99 | Figurinhas (8 anúncios distintos nos 29 cartões; 4 IDs registrados) |
| 13 | Pack de posts para agendamento via WhatsApp | Fast Pack Design | [1573960104259443](https://www.facebook.com/ads/library/?id=1573960104259443) | 6 | 18/07/2026 | 154 | 1 | fastpackdesigner.com.br | — | Pack para profissional |
| 14 | Material visual sobre a Reforma Tributária (IBS/CBS) | Educa Visual Digital | [1687814129827094](https://www.facebook.com/ads/library/?id=1687814129827094) · [1437663341531051](https://www.facebook.com/ads/library/?id=1437663341531051) | 7 | 01/09/2026 · 29/07/2026 | 109 · 143 | **16** · 5 | — | — | Material visual de estudo |
| 15 | 120 projetos de área gourmet | Ricardo Martins | [1081218824465980](https://www.facebook.com/ads/library/?id=1081218824465980) | 4 | 01/08/2026 | 140 | 1 | 120projetosgourmet.com | R$ 10 | Biblioteca técnica |
| 16 | +120 diagnósticos para ar-condicionado split (biblioteca de defeitos) | Roberto Felício | [894339216656253](https://www.facebook.com/ads/library/?id=894339216656253) | 4 | 11/08/2026 | 130 | 1 | — | — | Biblioteca técnica |
| 17 | Assinatura vitalícia de materiais para concursos e OAB | Decorando a Lei Seca | [1443473504285803](https://www.facebook.com/ads/library/?id=1443473504285803) | 7 | 15/08/2026 | 126 | 6 (vários anúncios com 5 a 9) | — | — | Material de estudo (assinatura) |
| 18 | Desafio de 30 dias de conteúdo para afiliados de "achadinhos" | Brenda Costa | [1804745407194576](https://www.facebook.com/ads/library/?id=1804745407194576) | 2 | 20/08/2026 | 121 | 1 | pay.kiwify.com.br | R$ 27 | Renda (fora: GUIA §6, item 2) |
| 19 | Manual prático do eletricista residencial | Packs & Moldes Pro | [1019061117614993](https://www.facebook.com/ads/library/?id=1019061117614993) | 4 | 26/08/2026 | 115 | 2 | — | — | Biblioteca técnica |
| 20 | 10 projetos / 22 moldes de artesanato | Hellena Cometti | [1494316206069895](https://www.facebook.com/ads/library/?id=1494316206069895) | 2 | 01/09/2026 | 109 | 1 | pay.kiwify.com.br | R$ 67 | Artesanato |
| 21 | +10.000 atividades infantis | Clube das Atividades | [1066171379650996](https://www.facebook.com/ads/library/?id=1066171379650996) | 4 | 13/09/2026 | 97 | 1 | atividadesinfantis.com.br | R$ 10 | Infantil |
| 22 | Material para o PSS SEDUC-SP (estudo com IA) | Comunidade Marco Bugni | [1044891468585327](https://www.facebook.com/ads/library/?id=1044891468585327) | 1 | 19/09/2026 | 91 | 1 | pay.hotmart.com | R$ 27,90 | Material de estudo |
| 23 | +300 cards ilustrados de legislação da EBSERH | Concurso Ebserh / HU Brasil | [1625207679347761](https://www.facebook.com/ads/library/?id=1625207679347761) | 4 | 24/09/2026 | 86 | 1 | ebserh.aprovaresumos.com | — | Material visual de estudo |
| 24 | 100 moldes de embalagens para cosméticos e personalizados | Mundo Das Artesã | [1616755323583609](https://www.facebook.com/ads/library/?id=1616755323583609) | 6 | 02/10/2026 | 78 | 1 | packoficial.com | R$ 17,90 | Moldes (artesanato) |
| 25 | +400 posts para profissionais da estética | Lohanna Design | [2462044927937780](https://www.facebook.com/ads/library/?id=2462044927937780) | 6 | 14/10/2026 | 66 | 1 | estetica.designprofissional.com.br | — | Pack para profissional |
| 26 | +2.500 artes editáveis no Canva para igrejas | designerdamissao | [1147009011190365](https://www.facebook.com/ads/library/?id=1147009011190365) | 6 | 16/10/2026 | 64 | 1 | designerdamissao.com | — | Pack para nicho |
| 27 | Apostila com 763 atividades (2 a 4 anos) | Lição Kids | [2917517831962889](https://www.facebook.com/ads/library/?id=2917517831962889) · [2174292853477559](https://www.facebook.com/ads/library/?id=2174292853477559) | 5 | 14/10/2026 · 17/11/2026 | 66 · 32 | 1 · 2 | licaokids.com.br | R$ 5 | Infantil |
| 28 | "Mega drive pedagógico 2026" com +8.000 arquivos | Prof. Jaci Recursos Pedagógicos | [1170908245265856](https://www.facebook.com/ads/library/?id=1170908245265856) | 5 | 29/10/2026 | 51 | 1 | — | R$ 4,99 ("de R$ 49,99") | Infantil / pedagógico |
| 29 | Pack +120 posts estilo Pinterest | Gabriela Mendes | [1756547328786739](https://www.facebook.com/ads/library/?id=1756547328786739) | 6 | 29/10/2026 | 51 | 1 | packpostsemalta.lovable.app | R$ 18,99 | Pack genérico |
| 30 | Raciocínio lógico para concursos | RLM - Os Aprovados | [1169270365575723](https://www.facebook.com/ads/library/?id=1169270365575723) | 7 | 09/11/2026 | 40 | 1 | 50-raciocinio-logico.com | R$ 3,90 | Material de estudo |
| 31 | Pack Beauty Viral: 200 posts para studios de beleza | Bianca Pimentel | [1522482316607476](https://www.facebook.com/ads/library/?id=1522482316607476) | 6 | 04/12/2026 | 15 | 1 | packbeauty.com | — | Pack para profissional |
| 32 | Figurinhas para Stories | Figurinhas para Stories | [943006598779226](https://www.facebook.com/ads/library/?id=943006598779226) | 6 | 04/12/2026 | 15 | 1 | seuperfilnadaobvio.com.br | R$ 6,90 | Figurinhas |
| 33 | Atividades de rimas, sílabas e fonemas (**consciência fonológica**) | Mariane Assis | [1895769118516494](https://www.facebook.com/ads/library/?id=1895769118516494) | 5 | 05/12/2026 | 14 | 1 | go.marianeassisdias.com.br | R$ 10,00 | Infantil |
| 34 | "+120 Diagnósticos para Ar-Condicionado Split" (mesmo produto do item 16), outro anunciante | Felipe Almeida | [954540324388191](https://www.facebook.com/ads/library/?id=954540324388191) · [1100288792859194](https://www.facebook.com/ads/library/?id=1100288792859194) · [1859873258481251](https://www.facebook.com/ads/library/?id=1859873258481251) · [959916756793850](https://www.facebook.com/ads/library/?id=959916756793850) · [1013876011742234](https://www.facebook.com/ads/library/?id=1013876011742234) · [1413985890465318](https://www.facebook.com/ads/library/?id=1413985890465318) · [1120753007409549](https://www.facebook.com/ads/library/?id=1120753007409549) · [1743019556797347](https://www.facebook.com/ads/library/?id=1743019556797347) · [2307358733377082](https://www.facebook.com/ads/library/?id=2307358733377082) | 10 | 29/09/2026 a 27/11/2026 | 81 a 22 | 1 cada | — | — | Biblioteca técnica (com o item 16: **10 anúncios, 2 anunciantes**) |
| 35 | Material CPA "atualizado edital 2026" e método/curso CPA (mesmo anunciante do item 9) | Meu Certificado | [2955565131464760](https://www.facebook.com/ads/library/?id=2955565131464760) · [4277974282476314](https://www.facebook.com/ads/library/?id=4277974282476314) · [1946692316721190](https://www.facebook.com/ads/library/?id=1946692316721190) · [1921750105398230](https://www.facebook.com/ads/library/?id=1921750105398230) | 9 | 05/10/2026 · 24/03/2026 · 24/03/2026 · 25/03/2026 | 75 · 270 · 270 · 269 | 4 · 2 · 2 · 2 | meucertificadocursos.com (1º) | "R$ 54" no texto, com 12x (total N/D) | Material de estudo (certificação) |
| 36 | "CPA em 14 dias" | Prof. Renan Duarte | [1631359832050673](https://www.facebook.com/ads/library/?id=1631359832050673) (+3 anúncios do mesmo, 64 a 66 dias) | 9 | 18/10/2026 | 62 | 1 | retornointerno.com.br | — | Curso (certificação) |
| 37 | Curso CPA/C-PRO R/C-PRO I "barato" | Lucas Brito | [2491790244666383](https://www.facebook.com/ads/library/?id=2491790244666383) (+2 anúncios) | 9 | 02/10/2026 | 78 | 1 | britofinancas.com | — | Curso (certificação) |
| 38 | Transição para as novas certificações | ANBIMA (oficial) | [1566153421487097](https://www.facebook.com/ads/library/?id=1566153421487097) | 9 | 06/10/2026 | 74 | 2 | anbimaedu.com.br | — | Conteúdo oficial |

Observação: as linhas 1 a 33 cobrem 43 das 66 linhas das buscas 1 a 7 dos dados brutos; as linhas 34 a 38 vêm das buscas 9 e 10. As 23 linhas restantes (outros anúncios de alfabetização, curso de botox, conteúdo religioso, unhas, videoclipes, conservas, resumos Banestes, teologia etc.) foram lidas e não mudam os padrões abaixo. Um deles, "+5.000 videoclipes" (ID 962906113438168, 155 dias, 3 variações), tem possível risco de direitos autorais e não serve de referência.

### B.1 Leituras da Diretoria, validadas pelo Pesquisador
| Leitura da Diretoria | Validação | Resultado |
|---|---|---|
| Alfabetização/atividades infantis está saturada, R$ 4,99 a R$ 10, com consciência fonológica a R$ 10 | A busca 5 trouxe **16 anúncios de 13 anunciantes** só desse nicho, mais 1 na busca 4 (Clube das Atividades). Os 4 preços visíveis são R$ 4,99, R$ 5, R$ 10 e R$ 10. Consciência fonológica a R$ 10, iniciado em 05/12/2026 (14 dias). Dias no ar: 14 a 370. [DADO OBSERVADO] | **Confirmada.** Na Hotmart, a busca "consciência fonológica" mostra 11 materiais específicos com avaliações (seção E.4). |
| Packs para nicho profissional (beleza, estética, igrejas, embalagens), R$ 6,90 a R$ 18,99 | Os 4 packs **para profissional** da busca 6 (Pack Beauty, Lohanna, designerdamissao, Fast Pack) **não mostram preço** no cartão. R$ 6,90 é de figurinhas, R$ 17,90 de moldes de embalagens e R$ 18,99 de um pack genérico estilo Pinterest. [DADO OBSERVADO] | **Parcialmente confirmada:** o padrão existe (4 anunciantes, 15 a 154 dias), mas a faixa de preço não é dos packs para profissional. Preço desses packs: N/D. |
| Material visual de estudo com anunciantes antigos (até 530 dias) e um com 16 variações | Jotta Rocha 530 e 237 dias; Ya Resumos 527; Educa Visual com 16 e 5 variações; Meu Certificado com 3 anúncios de 185 a 206 dias. [DADO OBSERVADO] | **Confirmada.** É o padrão com anúncios mais antigos da amostra. O Prof. Jotta Rocha também tem 163 avaliações na Hotmart (item 12 da tabela C). |
| Bibliotecas técnicas para profissões manuais, R$ 10 a R$ 25, 115 a 445 dias | SST 445 dias, R$ 25; área gourmet 140 dias, R$ 10; ar-condicionado 130 dias, preço N/D; eletricista 115 dias e 2 variações, preço N/D. [DADO OBSERVADO] | **Confirmada**, com ressalva: só 2 dos 4 mostram preço. |
| Pack de figurinhas R$ 5,99 com 8 anúncios paralelos | 4 IDs registrados (81 a 162 dias) e a nota de "8 anúncios distintos nos 29 cartões". Outro anunciante a R$ 6,90. [DADO OBSERVADO] | **Confirmada.** Margem e saturação na Hotmart tiram do Top 3 (seção E.4). |
| Método de sono do bebê R$ 17, 311 dias | ID 911051598194719, iniciado em 11/02/2026. [DADO OBSERVADO] | **Confirmada**, mas fica fora: saúde e público infantil (GUIA §6, itens 1 e 8). |

---

## C. Produtos do marketplace Hotmart (tabela da rodada 1, mantida)

Sinal = avaliações acumuladas, sem data: **demanda histórica**, não desempenho atual em anúncios.

| # | Nicho | Produto (produtor) | Formato | Preço à vista | Checkout | Página / checkout | Sinal | Acesso | Etiqueta |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Alfabetização infantil (pais) | ALFABETINHO: Atividades para Alfabetização 2021 (ALFABETINHO) | Atividades imprimíveis ("+700 atividades") | R$ 37,00 (até 4x com acréscimo) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/700-atividades-infantis-para-baixar/E45582433H · https://pay.hotmart.com/E45582433H | Nota 4,5 com **368 avaliações**. Sem bump | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 2 | Alfabetização infantil | ABC KIDS: Atividades para Alfabetização | Material digital por e-mail, "mais de 2000 atividades" + 5 bônus | R$ 57,00 (até 6x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/abc-kids-atividades-para-alfabetizacao/G43556890R · https://pay.hotmart.com/G43556890R | Nota 4,5 com **312 avaliações**. Sem bump | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 3 | Alfabetização infantil | CANTINHO DA PEDAGOGIA: Atividades para Alfabetização | "+670 atividades" | R$ 19,90 (até 2x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/cantinho-da-pedagogia-atividades-para-alfabetizacao/L76739325U · https://pay.hotmart.com/L76739325U | Nota 4,8 com **170 avaliações**. Sem bump | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 4 | Pré-alfabetização | Kit Pré-Alfabetização Lúdica, Pré 1 ao 1º ano | PDF, 359 págs., 14 apostilas | "$19,90" na página (checkout não aberto) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/kit-pre-alfabetizacao-ludica-pre-1-ao-1-ano-do-fundametal-1/X91916842W | Avaliações N/D | 19/12/2026 | [DADO OBSERVADO] preço · sinal N/D |
| 5 | Marketing para advogados | Pack Canva Direito Previdenciário (Advogar Eficaz) | Templates Canva: 88 posts + 3 carrosséis | R$ 30,00 (até 3x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/pack-canva-direito-previdenciario/L83783963R · https://pay.hotmart.com/L83783963R | Nota 4,8 com **373 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 6 | Marketing para advogados | Pack Canva Direito BPC/LOAS (Advogar Eficaz) | Templates Canva | R$ 30,00 | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/pack-canva-direito-bpc-loas/D87303007R · https://pay.hotmart.com/D87303007R | Nota 4,9 com **164 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 7 | Marketing para advogados | Pack Canva Advogados (Advogar Eficaz) | Templates Canva (pacote geral) | R$ 97,00 (até 3x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/pack-canva-advogados/U82425252K · https://pay.hotmart.com/U82425252K | Nota 4,8 com **175 avaliações** (família de 11 packs: seção D.1) | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 8 | Marketing para profissionais | Canva Pack Profissões (marketplace: Gabriela Pereira; checkout: "In Transformação Digital") | "500 templates editáveis" + curso express | R$ 97,00 (até 10x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/canva-pack-profissoes-de-500-templates-editaveis-no-canva-curso-express-canva-bonus-exclusivos/R53178873V · https://pay.hotmart.com/R53178873V | Nota 4,7 com **60 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 9 | Cristão / infantil | Devocional infantil (Mariana ARZ) | "+100 devocionais" + kit de atividades | R$ 10,00 | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/devocional-infantil/N79945542X · https://pay.hotmart.com/N79945542X | Nota 4,4 com **251 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 10 | Cristão / mães | Devocional "Uma mãe que ensina é uma mãe discipuladora" (Mariana ARZ) | E-book | R$ 10,00 | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/e-book-mae-discipuladora/M89532425U · https://pay.hotmart.com/M89532425U | Nota 4,5 com **44 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 11 | Concurso (pedagogia) | Mapas Mentais de Pedagogia + 7 Bônus (INFINITY EDU. & TEC) | PDF | R$ 29,90 (até 4x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/mapas-mentais-pedagogia-pdf/X95192612A · https://pay.hotmart.com/X95192612A | Nota 4,5 com **151 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 12 | Concurso (português) | Mapas do Jotta (Prof. Jotta Rocha) | Mapas mentais | R$ 87,00 (até 10x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/mapas-mentais-de-portugues-mapas-do-jotta/A59656763M · https://pay.hotmart.com/A59656763M | Nota 4,4 com **163 avaliações**; o mesmo produtor anuncia há 530 dias (tabela B, item 1) | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 13 | Receitas (vegana) | Larica Vegana: 46 receitas veganas | E-book | R$ 44,90 (até 6x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/larica-vegana-46-receitas-veganas-2/C24742604T · https://pay.hotmart.com/C24742604T | Nota 4,9 com **333 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 14 | Receitas fit (saúde: fora) | 400 Receitas Fit com Cardápios (Camila Monteiro) | E-book + cardápios | R$ 50,00 (até 5x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/400-receitas-fit-com-cardapios-ebook-bonus/D5973673M · https://pay.hotmart.com/D5973673M | Nota 4,5 com **2.410 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 15 | Confeitaria | Receitas de bolos para ocasiões especiais, Vol. 1 (Camila Dutra) | E-book | R$ 97,00 (até 12x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/receitas-de-bolos-para-ocasioes-especiais/W16946609W · https://pay.hotmart.com/W16946609W | Nota 4,9 com **217 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 16 | Finanças pessoais (dinheiro: fora) | Planilha financeira (Nicolly de Oliveira Mello) | Planilha | R$ 24,97 (até 2x) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/planilha-financeira-controle-seus-gastos/P93123180B · https://pay.hotmart.com/P93123180B | Nota **3,9** com **161 avaliações** | 19/12/2026 | [DADO OBSERVADO] · [INDICADOR INDIRETO] |
| 17 | Receitas regionais | 50 Receitas de Cuscuz (Márcio) | E-book | R$ 14,00 na página, com "de R$ 97,00" | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/50-receitas-de-cuzcuz/I105733536F | Avaliações N/D | 19/12/2026 | [DADO OBSERVADO] preço · sinal N/D |
| 18 | Professoras de dança | 250 Dinâmicas de Ballet (dado de terceiro) | N/D | 10 (campo do terceiro; não conferido) | Payt (segundo o terceiro) | https://dinamicadeballet.netlify.app/ · https://raw.githubusercontent.com/LucasRobs/lowticketswiki/main/dashboard/data/painel.json | Segundo o terceiro: `dias_no_ar` 9, visto em 06/09/2026. Não verificado | 19/12/2026 | [INDICADOR INDIRETO de terceiro, não verificado] |

**Produtos novos da rodada 2 (concorrentes diretos do Top 3; checkout aberto em 19/12/2026):**
| # | Nicho | Produto (produtor) | Formato | Preço à vista | Checkout | Página / checkout | Sinal | Acesso | Etiqueta |
|---|---|---|---|---|---|---|---|---|---|
| 19 | Marketing para contadores | Pack Canva Contador (Studio Ana Castro \| Design) | Checkout só mostra título e mockup; formato N/D | R$ 9,90 (parcelado "com acréscimo"; nº de parcelas N/D) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/pack-canva-contabilidade/S71745027F · https://pay.hotmart.com/S71745027F | Sem nota nem avaliações. Sem bump | 19/12/2026 | [DADO OBSERVADO] · sinal N/D |
| 20 | Certificação ANBIMA | Mapa Mental CPA Anbima: Resumos Visuais + Simulado (Rafael Nogueira Fonseca) | "Resumos visuais + simulado" (só pelo título) | R$ 27,00 | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/mapas-mentais-para-concurso-100-resumos-visuais/P107442903T · https://pay.hotmart.com/P107442903T | Sem avaliações. Bump N/D | 19/12/2026 | [DADO OBSERVADO] · sinal N/D |
| 21 | Ar-condicionado | + 60 Defeitos Ar-condicionado Split (Digital Services) | Formato N/D (checkout só tem título) | R$ 17,90 (ou 2x de R$ 9,42) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/100-defeitos-ar-condicionado-split/X106875451M · https://pay.hotmart.com/X106875451M | Sem avaliações | 19/12/2026 | [DADO OBSERVADO] · sinal N/D |
| 22 | Ar-condicionado | +50 DEFEITOS DE AR-CONDICIONADO (Educação Exemplar) | Formato N/D | R$ 37,90 (12x de R$ 3,92) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/50-defeitos-de-ar-condicionado/E107568822Y · https://pay.hotmart.com/E107568822Y | Sem avaliações | 19/12/2026 | [DADO OBSERVADO] · sinal N/D |
| 23 | Ar-condicionado | Código de Erros: Análises de Defeitos de Ar Condicionado (M TECH ELETRIC) | Formato N/D ("Código de erros - Split System") | R$ 39,97 (até 5x, total R$ 44,25) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/codigo-de-erros-analises-de-defeitos-de-ar-condicionado/C101294418R · https://pay.hotmart.com/C101294418R | Sem avaliações | 19/12/2026 | [DADO OBSERVADO] · sinal N/D |
| 24 | Reforma Tributária | Mapas Mentais - Reforma tributária na prática (Fernanda Bottega) | Formato N/D | R$ 9,99 | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/mapas-mentais-reforma-tributaria-na-pratica/U108767085D · https://pay.hotmart.com/U108767085D | Sem avaliações | 19/12/2026 | [DADO OBSERVADO] · sinal N/D |
| 25 | Reforma Tributária | Reforma Tributária na Prática: Implantação + Modelos + Mapas Mentais (RTPrática) | Formato N/D | R$ 94,50 (até 12x, total R$ 117,24) | Hotmart | https://hotmart.com/pt-br/marketplace/produtos/reforma-tributaria-na-pratica-guia-de-implantacao-e-modelos-editaveis-e-mapas-mentais/R103352514H · https://pay.hotmart.com/R103352514H | Sem avaliações | 19/12/2026 | [DADO OBSERVADO] · sinal N/D |

**Totais:** 38 linhas (produtos ou famílias de anúncio) na tabela B, sendo 33 das buscas 1 a 7 e 5 das buscas 9 e 10, e 25 na tabela C. Nenhum com venda comprovada.

---

## D. Padrões observados

### D.1 Nichos (contagens corrigidas na rodada 2)
- **Alfabetização infantil, marketplace:** a busca "atividades alfabetização" mostrou **24 cartões** na 1ª página. Pelo nome, **19 são kits ou materiais**, **4 são cursos ou formações** (Neurociência e Alfabetização 531; Curso Avançado de Alfabetização 202; Curso Alfabetização, Métodos para Alfabetizar 122; FAE 70) e 1 é ambíguo ("Módulo de Alfabetização", de um curso de hebraico). **5 passam de 150 avaliações: 3 kits** (368, 312, 170) **e 2 cursos** (531, 202). [DADO OBSERVADO, busca refeita em 19/12/2026] O revisor contou ~7 cursos na rodada 1 olhando também a descrição; pelo nome a contagem é 4.
- **Alfabetização infantil, anúncios:** 16 anúncios de 13 anunciantes na busca 5, de R$ 4,99 a R$ 10 quando o preço aparece (B.1). Leitura: demanda recorrente **e** saturação nos dois canais. [INDICADOR INDIRETO]
- **Família de produtos do líder (alfabetização):** ALFABETINHO tem a versão 2021 (368 avaliações), a versão sem ano (98) e "Consciência Fonológica" (104). [DADO OBSERVADO] É a mesma escada do Advogar Eficaz.
- **Templates Canva por profissão e subárea:** o Advogar Eficaz tem **11 packs** na 1ª página de "pack canva", que somam **1.396 avaliações** (Previdenciário 373, Trabalhista 187, Advogados 175, BPC/LOAS 164, Família 148, Sucessório 129, Consumidor 84, Criminal 54, Bancário 44, Imobiliário 24, Golpes 14). [DADO OBSERVADO, contagem do parecer da rodada 1 conferida contra a busca "pack canva contador", que mostra os mesmos 8 primeiros] Leitura: fatiar por subárea funciona como escada. [INDICADOR INDIRETO] Outros packs por nicho com avaliações: Canva para confeitaria 193, Pack Canva para Nutricionista 28, Pack Canva Bronzeamento 17. [DADO OBSERVADO]
- **Packs para profissional, anúncios:** 4 anunciantes (beleza, estética, igrejas, agendamento por WhatsApp), de 15 a 154 dias, preço N/D. [DADO OBSERVADO]
- **Material visual de estudo:** é o padrão com anúncios mais antigos (530 e 527 dias) e a maior contagem de variações (16). [DADO OBSERVADO] Na Hotmart, mapas mentais com 151 e 163 avaliações. [DADO OBSERVADO]
- **Bibliotecas técnicas para profissões manuais:** 4 anúncios, de 115 a 445 dias (B.1). Na Hotmart, cursos dessas profissões têm avaliações (eletricista 249; refrigeração residencial 342; ar-condicionado 190 e 150), e os **e-books de consulta não têm nenhuma**. [DADO OBSERVADO]
- **Clones sem avaliação:** "Manual do Eletricista Residencial" (e variações do título) aparece em **11 cartões** de produtores diferentes; 10 sem avaliação e 1 com nota 3,0 e 2 avaliações. Na busca "reforma tributária", **nenhum dos 24 cartões** tem avaliação, e vários repetem o mesmo título. Na busca "figurinhas stories", só 3 dos 24 têm avaliação. [DADO OBSERVADO] Leitura: quando uma oferta escala em anúncio, aparecem cópias no marketplace. [HIPÓTESE]

### D.2 Faixas de preço
| Fonte | Faixa | Exemplos |
|---|---|---|
| Anúncios (preço no texto) | R$ 3,90–R$ 10,00 | raciocínio lógico 3,90; drive pedagógico 4,99; 763 atividades 5; figurinhas 5,99 e 6,90; atividades 10; área gourmet 10 |
| Anúncios | R$ 17,00–R$ 27,90 | sono do bebê 17; moldes 17,90; pack Pinterest 18,99; SST 25; achadinhos 27; PSS SEDUC 27,90 |
| Checkout Hotmart | R$ 9,90–R$ 14,00 | Pack Canva Contador 9,90; mapas Reforma 9,99; devocionais 10; cuscuz 14 |
| Checkout Hotmart | R$ 17,90–R$ 30,00 | 60 defeitos 17,90; Cantinho 19,90; mapas CPA 27; packs por subárea 30; mapas pedagogia 29,90 |
| Checkout Hotmart | R$ 37,00–R$ 57,00 | Alfabetinho 37; 50 defeitos 37,90; código de erros 39,97; ABC Kids 57 |
| Checkout Hotmart | R$ 87,00–R$ 97,00 | Mapas do Jotta 87; packs completos 97; Reforma na Prática 94,50 |
Leitura: nos anúncios, a porta de entrada é mais barata (até R$ 10) do que no marketplace. [INDICADOR INDIRETO; amostra pequena]

### D.3 Ganchos
- Quantidade como promessa: "+90 mil arquivos", "+10.000 atividades", "+2.500 artes", "+120 diagnósticos", "+300 cards". [DADO OBSERVADO]
- "De/por" com âncora alta: "de R$ 49,99" por R$ 4,99 (tabela B, item 28) e cuscuz "de R$ 97,00" por R$ 14,00. Para nós é **proibido** sem histórico real de preço (GUIA, categoria E, par 12).
- Recorte de público estreito: "bancários", "EBSERH", "PSS SEDUC-SP", "studios de beleza", "igrejas". [DADO OBSERVADO]

### D.4 Order bumps
- Nenhum nos 23 checkouts padrão abertos. [DADO OBSERVADO] Pode haver bump só nos links de oferta. [HIPÓTESE]

---

## E. Top 3 para nós

Critérios: (1) sinal indireto em **duas fontes** (anúncio ativo + marketplace); (2) recorte buscado e concorrência direta mapeada; (3) faixa R$ 9,90–R$ 47; (4) custo e prazo de produção; (5) risco regulatório; (6) espaço para diferencial real.

Valores líquidos calculados com as taxas de `MEMORIA/APRENDIZADOS.md` (Hotmart 9,9% + R$ 2,49; Kiwify 8,99% + R$ 2,49), que **precisam ser reconferidas**.

### E.0 Reavaliação após as buscas dos recortes (buscas 8 a 10, Diretoria, 19/12/2026)
A primeira versão da rodada 2 punha o pack para contadores em 1º. As 3 buscas dos recortes, feitas pela Diretoria, mudaram a ordem:
| Candidato | Sinal na Biblioteca **no recorte** | Concorrência no recorte | Efeito |
|---|---|---|---|
| Pack Canva para escritório contábil | Busca 8 (`posts para contadores`, ~24.000): **nenhum pack de posts ou templates para contadores** nos 30 cartões; só softwares, cursos e escritórios. [DADO OBSERVADO] | Hotmart: 1 pack sem avaliação | **Cai de #1 para #3.** O público é alvo de anunciantes, mas não há sinal do produto. Ausência na amostra não é ausência no mercado. |
| Resumos visuais para a nova CPA ANBIMA | Busca 9 (`CPA ANBIMA`, ~220): **vários anunciantes ativos**, a maioria de cursos; Meu Certificado com 5 anúncios (até 270 dias, até 4 variações); a própria ANBIMA anuncia a transição. [DADO OBSERVADO] | Material visual barato: 1 anunciante principal (Meu Certificado) e 1 produto Hotmart sem avaliação | **Sobe para #1.** Demanda ativa e recente, com espaço no formato barato. |
| Guia de defeitos de ar-condicionado split | Busca 10 (`ar condicionado defeitos`, ~330): **um só produto, "+120 Diagnósticos", com 10 anúncios ativos de 2 anunciantes**, de 22 a 130 dias. É o sinal de escala mais forte da coleta. [DADO OBSERVADO] | Concorrente direto forte já estabelecido, mais 3 cópias na Hotmart sem avaliação | **Fica em #2.** Demanda forte, mas concorrente forte e sem diferencial real ao nosso alcance (ver abaixo). |

### #1: Resumos visuais (mapas mentais) para a nova certificação CPA da ANBIMA
- **Sinais:**
  - Anúncios, busca do recorte (busca 9, `CPA ANBIMA`, ~220 resultados): 10 linhas registradas de 6 anunciantes, de 11 a 270 dias. Meu Certificado tem 5 anúncios nessa busca (75 a 270 dias; até 4 variações; um deles diz "atualizado edital 2026") e, somando a busca 1, **7 IDs distintos**, entre mapas mentais (107 págs. para CPA, 68 para C-PRO R) e um método/curso com "R$ 54" no texto (com menção a 12x; total N/D). A maioria dos outros anunciantes vende curso. A ANBIMA anuncia a transição (anbimaedu.com.br, 74 dias). [DADO OBSERVADO + INDICADOR INDIRETO]
  - Padrão "material visual de estudo": os anúncios mais antigos da amostra (530 dias) e 16 variações. [DADO OBSERVADO]
  - Marketplace: treinamentos para os exames antigos com avaliações (CPA 10 com 374; CPA 20 com 94, ambos de Julia Cassol Borges). [DADO OBSERVADO; demanda histórica]
  - Gatilho: a ANBIMA trocou CPA-10, CPA-20 e CEA por CPA, C-Pro R e C-Pro I, que valem a partir de 2026 (notícia de 13/11/2025). [DADO OBSERVADO, https://www.anbima.com.br/pt_br/noticias/equivalencia-entre-certificacoes-o-que-muda-com-a-chegada-das-novas-cpa-c-pro-r-e-c-pro-i.htm] Leitura: material com o nome antigo envelhece, e quem estuda para o exame novo procura material novo. [HIPÓTESE]
- **Busca do recorte exato:** Hotmart `resumo cpa` (https://hotmart.com/pt-br/marketplace/produtos?q=resumo%20cpa) e `cpa 20 mapas mentais` (https://hotmart.com/pt-br/marketplace/produtos?q=cpa%2020%20mapas%20mentais), 19/12/2026: **1 material visual para a nova CPA** (Rafael Nogueira), 3 resumos com nome de exame antigo e cursos. Biblioteca: busca 9 (`CPA ANBIMA`), feita pela Diretoria em 19/12/2026 (dados brutos, seção "Complemento").
- **Concorrentes diretos e próximos:**
| Concorrente | Fonte | Preço | Formato | Sinal | Principal fraqueza |
|---|---|---|---|---|---|
| Meu Certificado (mapas CPA e C-PRO R; método CPA) | Biblioteca, IDs 4650038995268165 · 1510583480280746 · 3955530024749618 · 2955565131464760 · 4277974282476314 · 1946692316721190 · 1921750105398230 | Mapas: N/D; método: "R$ 54" no texto, com 12x (total N/D) | Mapa mental em PDF (107 e 68 págs.) e método/curso | 7 IDs, 75 a 270 dias, até 4 variações | É o concorrente mais forte do formato. Fraqueza não observável sem abrir a página de vendas (não aberta). N/D |
| Prof. Renan Duarte, "CPA em 14 dias" | Biblioteca, ID 1631359832050673 (+3 anúncios, 64 a 66 dias) | N/D | Curso (pelo resumo) | 4 anúncios, 62 a 66 dias | Promessa de prazo no título; para nós, frase de resultado proibida (GUIA, categoria B). [DADO OBSERVADO quanto ao texto] |
| Lucas Brito, curso CPA/C-PRO R/C-PRO I "barato" | Biblioteca, ID 2491790244666383 (+2 anúncios) | N/D | Curso | 3 anúncios, 78 dias | Formato curso: compete em preço, não no formato de revisão rápida. [HIPÓTESE pelo resumo] |
| ANBIMA (oficial), transição de certificações | Biblioteca, ID 1566153421487097 | N/D | Conteúdo oficial (anbimaedu.com.br) | 74 dias, 2 variações | Não é concorrente comercial, mas pode oferecer material oficial que reduz a procura por resumo pago. [HIPÓTESE: conferir] |
| Mapa Mental CPA Anbima (Rafael Nogueira Fonseca) | https://pay.hotmart.com/P107442903T | R$ 27,00 | "Resumos visuais + simulado" | 0 avaliações | Checkout não descreve o conteúdo nem diz se cobre o programa de 2026. [DADO OBSERVADO] |
| Resumo CPA-20 - ANBIMA 2024 (André Pirini Spadaro) | https://hotmart.com/pt-br/marketplace/produtos/resumo-cpa-20-anbima-2024/N92020373V | N/D (checkout não aberto) | Resumo | Sem avaliações | Título traz um exame substituído em 2026. [DADO OBSERVADO + fonte ANBIMA] |
| RESUMO CPA-20 DA APROVAÇÃO (Francisco M. B. de Alencar) | https://hotmart.com/pt-br/marketplace/produtos/cpa-20-resumo-da-aprovacao/G86327193Y | N/D | Resumo | Sem avaliações | Exame antigo e título que sugere aprovação (para nós, proibido: GUIA, par 5). [DADO OBSERVADO] |
| Treinamento para CPA 10 (Julia Cassol Borges) | https://hotmart.com/pt-br/marketplace/produtos/turma-cpa-10/T8168664D | N/D | Curso | 4,9 / 374 | Formato curso (mais caro e longo, [HIPÓTESE]); nome do exame antigo. [DADO OBSERVADO] |
- **Produto que faríamos:** mapas mentais em PDF que seguem o programa oficial da nova CPA, com o número do tópico do programa em cada mapa e a data da versão do programa usada. [HIPÓTESE de produto]
- **Diferencial possível:** rastreabilidade (cada mapa cita o item do programa oficial, com data da versão); os concorrentes abertos não descrevem isso. O nome correto do exame de 2026 **não** é diferencial: o líder (Meu Certificado) e os demais anunciantes já usam CPA/C-PRO R e "edital 2026"; só vale contra os resumos antigos da Hotmart. [HIPÓTESE] (correção do parecer da rodada 2)
- **Preço sugerido:** R$ 24,90 (líquido Hotmart ≈ R$ 19,95; Kiwify ≈ R$ 20,17). [HIPÓTESE]
- **Custo e prazo:** R$ 0 em caixa; 6 a 10 dias, porque exige conferência item a item contra o programa oficial. [HIPÓTESE]
- **Riscos:**
  - Tema de investimentos: o GUIA §6, item 2 manda escalar tema financeiro. É material de estudo, não oferta de investimento, mas a decisão é humana: **consulta recomendada ao Revisor de Conformidade BR**.
  - Uso do nome e da sigla da ANBIMA no título: **consulta recomendada ao Revisor de Conformidade BR** (marca de terceiro).
  - Promessa proibida: "passe na CPA" (GUIA, par 5).
  - Programa da prova pode mudar; exige data de versão, sem prometer atualizações futuras (GUIA §6, item 6).
  - A ANBIMA pode oferecer material oficial gratuito. [HIPÓTESE: conferir]
  - Concorrente forte no formato (Meu Certificado, 7 IDs, até 270 dias) e muitos cursos disputando o mesmo público.
- **Motivos para NÃO seguir:** no formato barato há um anunciante estabelecido; as avaliações do marketplace são de exames que deixaram de existir; conteúdo técnico exige revisor com a certificação; sem tráfego pago (stand-by) a disputa com quem anuncia é desigual. [HIPÓTESE quanto ao efeito]

### #2: Guia de consulta de defeitos e códigos de erro para técnico de ar-condicionado split
- **Sinais:**
  - Anúncios, busca do recorte (busca 10, `ar condicionado defeitos`, ~330 resultados): **o mesmo produto, "+120 Diagnósticos para Ar-Condicionado Split" (um defeito por página), tem 10 anúncios ativos de 2 anunciantes**: Roberto Felício (1 anúncio, 130 dias) e Felipe Almeida (9 anúncios, de 22 a 81 dias, iniciados entre 29/09 e 27/11/2026). Os outros cartões são cursos presenciais de refrigeração, serviços locais e vagas. [DADO OBSERVADO] Leitura: anúncios novos entrando ao longo de 2 meses, possivelmente de produtor + afiliado ou parceiro. [HIPÓTESE]
  - Padrão de bibliotecas técnicas com SST (445 dias, R$ 25), área gourmet (140 dias, R$ 10) e eletricista (115 dias, 2 variações). [DADO OBSERVADO + INDICADOR INDIRETO]
  - Marketplace: público com demanda histórica em cursos (Vivendo de Ar Condicionado 190; Curso Profissionalizante de Ar Condicionado Split 150; Método Prático 89; Mecânico em Refrigeração Residencial 342). [DADO OBSERVADO]
  - Três e-books de defeitos novos, sem avaliação, entre R$ 17,90 e R$ 39,97. [DADO OBSERVADO] Leitura: outros produtores enxergaram a mesma oferta. [HIPÓTESE]
- **Busca do recorte exato:** Hotmart `ar condicionado defeitos` (https://hotmart.com/pt-br/marketplace/produtos?q=ar%20condicionado%20defeitos), 19/12/2026: 24 cartões, **3 guias de defeitos/códigos de erro**, os demais são cursos. Biblioteca: busca 10 (`ar condicionado defeitos`), feita pela Diretoria em 19/12/2026 (dados brutos, seção "Complemento"); a busca 4 já tinha trazido o anúncio de Roberto Felício.
- **Concorrentes diretos e próximos:**
| Concorrente | Fonte | Preço | Formato | Sinal | Principal fraqueza |
|---|---|---|---|---|---|
| "+120 Diagnósticos para Ar-Condicionado Split" (Roberto Felício e Felipe Almeida) | Biblioteca, IDs 894339216656253 · 954540324388191 · 1100288792859194 · 1859873258481251 · 959916756793850 · 1013876011742234 · 1413985890465318 · 1120753007409549 · 1743019556797347 · 2307358733377082 | N/D | Biblioteca de defeitos, um defeito por página | **10 anúncios ativos, 2 anunciantes, 22 a 130 dias** | É o concorrente mais forte da coleta inteira. Preço e checkout não aparecem nos cartões; fraqueza de conteúdo não observável sem abrir a página de vendas. N/D |
| + 60 Defeitos Ar-condicionado Split (Digital Services) | https://pay.hotmart.com/X106875451M | R$ 17,90 | N/D | 0 avaliações | Checkout só tem o título; autor sem identificação técnica. [DADO OBSERVADO] |
| +50 DEFEITOS DE AR-CONDICIONADO (Educação Exemplar) | https://pay.hotmart.com/E107568822Y | R$ 37,90 | N/D | 0 avaliações | Menos itens que o anúncio de referência (50 contra 120) por preço maior; sem descrição. [DADO OBSERVADO] |
| Código de Erros (M TECH ELETRIC) | https://pay.hotmart.com/C101294418R | R$ 39,97 | N/D ("Split System") | 0 avaliações | Sem descrição de marcas e modelos cobertos. [DADO OBSERVADO] |
| Vivendo de Ar Condicionado (polo norte cursos) | https://hotmart.com/pt-br/marketplace/produtos/vivendo-de-ar-condicionado/O47369867R | N/D | Curso | 4,7 / 190 | Formato curso, não consulta rápida em campo. [HIPÓTESE pelo título] |
- **Produto que faríamos:** guia em PDF pesquisável, organizado por sintoma e por marca, com tabela de códigos de erro e a fonte de cada código (manual do fabricante, com modelo e ano). [HIPÓTESE de produto]
- **Diferencial possível, avaliado contra o líder (+120 Diagnósticos):** [HIPÓTESE em todos os itens]
  - *Fonte por código* (manual do fabricante, modelo e ano): só vale se o líder não fizer isso, e a página dele não foi aberta. Não dá para afirmar que é diferencial.
  - *Recorte mais estreito* que o líder (por exemplo, só inverter ou só as marcas mais instaladas, com índice por código de erro para consulta em campo): é o diferencial mais plausível, mas diminui o mercado.
  - *Autoria de um técnico identificado e verificável*: é o que daria credibilidade real, e a operação **não tem** esse técnico.
  - Conclusão: hoje **não há diferencial real ao nosso alcance** contra um líder com 10 anúncios ativos. Sem um técnico parceiro e sem tráfego pago (stand-by), entraríamos como mais uma cópia, igual às 3 que já estão na Hotmart sem avaliação.
- **Preço sugerido:** R$ 19,90 (líquido Hotmart ≈ R$ 15,44; Kiwify ≈ R$ 15,62). [HIPÓTESE]
- **Custo e prazo:** R$ 0 em caixa; 6 a 10 dias + revisão obrigatória de um técnico de refrigeração. [HIPÓTESE]
- **Riscos:**
  - Erro técnico pode causar dano a equipamento ou acidente (eletricidade, gás refrigerante). A operação **não tem** técnico; sem revisor humano qualificado, não produzir.
  - Texto e tabelas de manuais de fabricante e marcas (Lei 9.610/98): **consulta recomendada ao Revisor de Conformidade BR** sobre o que pode ser citado.
  - Responsabilidade por instrução técnica e normas de segurança (por exemplo, NR-10 para eletricidade): **consulta recomendada ao Revisor de Conformidade BR**. [HIPÓTESE quanto à norma aplicável]
  - Onda de clones (ver D.1, eletricista) pode derrubar o preço.
  - Concorrente direto forte (10 anúncios ativos) e cópias já no marketplace.
- **Motivos para NÃO seguir:** maior risco técnico do Top 3; depende de um especialista que a operação não tem; o líder está estabelecido e escalando; não temos diferencial real demonstrável.
- **Por que ainda é #2:** é a demanda mais claramente sustentada por anúncios em toda a coleta. Se a operação conseguir um técnico de refrigeração identificado como autor ou revisor, o candidato pode subir. [HIPÓTESE]

### #3: Pack de templates Canva para escritório contábil, fatiado por tema, com calendário de obrigações (era o #1 da primeira versão da rodada 2)
- **Sinais:**
  - Anúncios, busca do recorte (busca 8, `posts para contadores`, ~24.000 resultados): **nenhum pack de posts ou templates para contadores** nos 30 cartões. Aparecem softwares para escritórios contábeis, cursos para contadores (um deles com 347 dias no ar) e escritórios anunciando para clientes. [DADO OBSERVADO] Leitura: há anunciantes pagando para alcançar contadores, mas **não há sinal do produto** na amostra. [INDICADOR INDIRETO]
  - Padrão (outras profissões): 4 anunciantes de packs para profissional ativos de 15 a 154 dias (tabela B, itens 13, 25, 26 e 31). [DADO OBSERVADO + INDICADOR INDIRETO]
  - Marketplace: família de 11 packs do Advogar Eficaz com 1.396 avaliações; confeitaria 193. [DADO OBSERVADO; demanda histórica]
- **Busca do recorte exato:** Hotmart `pack canva contador` (https://hotmart.com/pt-br/marketplace/produtos?q=pack%20canva%20contador), 19/12/2026: 24 cartões, **1 pack para contador**; os demais são de advocacia, cursos de Canva e outros nichos. Biblioteca: busca 8, sem nenhum anúncio do recorte.
- **Concorrentes diretos e próximos:**
| Concorrente | Fonte | Preço | Formato | Sinal | Principal fraqueza |
|---|---|---|---|---|---|
| Pack Canva Contador (Studio Ana Castro) | https://pay.hotmart.com/S71745027F | R$ 9,90 | Checkout só tem título e mockup | 0 avaliações; nenhum anúncio na busca 8 | Não descreve o conteúdo no checkout (nº de artes e formato N/D) e não tem prova social. [DADO OBSERVADO] |
| Canva Pack Profissões (Gabriela Pereira) | https://pay.hotmart.com/R53178873V | R$ 97,00 | 500 templates para várias profissões + curso | 4,7 / 60 | Genérico: não é feito para uma profissão; preço no teto da faixa; o nome do produtor diverge entre marketplace e checkout. [DADO OBSERVADO] |
| Família Advogar Eficaz (referência de formato, outra profissão) | https://pay.hotmart.com/L83783963R | R$ 30,00 por subárea; R$ 97,00 completo | 88 posts + 3 carrosséis (Previdenciário) | 11 packs, 1.396 avaliações | Só advocacia. Para nós a fraqueza é a prova: o sinal forte é de um produtor numa profissão. [DADO OBSERVADO] |
| Lohanna Design, +400 posts estética | Biblioteca, ID 2462044927937780 | N/D | Pack de posts | 66 dias, 1 variação | Outra profissão (estética); preço não aparece no anúncio. [DADO OBSERVADO] |
| Fast Pack Design, posts para agendamento | Biblioteca, ID 1573960104259443 | N/D | Pack de posts | 154 dias, 1 variação | Genérico (agendamento por WhatsApp), sem conteúdo técnico de uma profissão. [HIPÓTESE pelo resumo do cartão] |
- **Produto que faríamos:** 60 templates editáveis no Canva para um tema (por exemplo, "MEI e Simples Nacional") + calendário de 12 meses que liga cada post a uma data do calendário fiscal público, com legenda-modelo. [HIPÓTESE de produto]
- **Diferencial possível:** posts presos ao calendário fiscal do ano, com data de conferência de cada prazo; o concorrente direto não descreve o conteúdo. [HIPÓTESE]
- **Preço sugerido:** R$ 27,00 por tema (líquido Hotmart ≈ R$ 21,84; Kiwify ≈ R$ 22,08). [HIPÓTESE]
- **Custo e prazo:** R$ 0 com Canva gratuito; 4 a 6 dias + revisão de um contador. [HIPÓTESE]
- **Riscos:**
  - **Sem sinal de demanda do recorte em nenhuma das duas fontes.**
  - Licença do Canva para revender templates e usar elementos Pro: **consulta recomendada ao Revisor de Conformidade BR**.
  - Regras de publicidade do conselho de contabilidade (CFC/CRC): **consulta recomendada ao Revisor de Conformidade BR**.
  - Prazo fiscal errado expõe o cliente: cada data precisa de fonte oficial e data de conferência.
  - Concorrente a R$ 9,90 puxa o preço para baixo.
- **Motivos para NÃO seguir:** a ausência de concorrentes, na Hotmart e nos anúncios, pode ser falta de demanda; o sinal forte é de outra profissão (advocacia).
- **Por que ainda está no Top 3:** é o de menor risco e menor custo de produção, e o padrão "pack por profissão" tem sinal nas duas fontes. Só vale como teste barato, sem previsão de demanda.
- **Alternativa de recorte com sinal de anúncio:** igrejas. Há anúncio ativo (designerdamissao, +2.500 artes, 64 dias) e, na Hotmart, só 1 pack sem avaliação (`pack canva igreja`, "PACK CANVA IGREJA", Universo das Packs). [DADO OBSERVADO] Fraqueza para nós: comunicação religiosa pede legitimidade na comunidade.

### E.4 Rebaixados ou fora do Top 3 (com motivo)
| Candidato | Sinais | Por que saiu |
|---|---|---|
| Alfabetização / consciência fonológica (era o #1 da rodada 1) | Anúncios: 16 anúncios de 13 anunciantes na busca 5, R$ 4,99 a R$ 10; consciência fonológica a R$ 10 (ID 1895769118516494). Hotmart `consciência fonológica` (https://hotmart.com/pt-br/marketplace/produtos?q=consci%C3%AAncia%20fonol%C3%B3gica): 11 materiais específicos com avaliações, entre eles Corujinha Fonológica (4,7/221), ALFABETINHO Consciência Fonológica (4,5/104), Guia Prático (33), A Casa que Rimava (31), Turminha (30); mais 8 sem avaliação; e o curso de Carla Silva (573). [DADO OBSERVADO] | O recorte proposto já existe nas duas fontes, inclusive do líder (família ALFABETINHO 368 + 98 + 104). Os preços dos anúncios (até R$ 10) deixam pouca margem. Público infantil exige decisão humana (GUIA §6, item 8). **Rebaixado.** |
| Figurinhas para Stories | Carla Figurinhas com 8 anúncios, até 162 dias, R$ 5,99; outro anunciante a R$ 6,90. Hotmart `figurinhas stories`: 21 dos 24 cartões sem avaliação. [DADO OBSERVADO] | Líquido a R$ 5,99 na Hotmart ≈ R$ 2,91: só funciona com volume de tráfego pago, que está em stand-by. Barreira de entrada mínima e marketplace cheio de cópias. |
| Material visual da Reforma Tributária | Educa Visual com 16 e 5 variações (109 e 143 dias). Hotmart: 24 cartões, nenhum com avaliação; mapas a R$ 9,99 e pacote a R$ 94,50. [DADO OBSERVADO] | Sinal de anúncio forte, mas marketplace cheio de produtos sem avaliação e lei em transição: alto custo de atualização. Pode virar fatia do #3 (público contador) no futuro; a busca 8 mostrou uma pós-graduação em Reforma Tributária anunciando para contadores. [HIPÓTESE quanto ao uso] |
| Manual do eletricista residencial | Anúncio de 115 dias com 2 variações. Hotmart: 11 cartões de "manual do eletricista", 10 sem avaliação. [DADO OBSERVADO] | Clonagem já instalada; risco de segurança elétrica. |
| Método de sono do bebê | 311 dias, R$ 17. [DADO OBSERVADO] | Saúde e público infantil (GUIA §6, itens 1 e 8). |
| Kit de documentos para psicólogos | 190 dias. [DADO OBSERVADO] | Profissão regulamentada com regras próprias de documentos; precisaria de psicólogo revisor. |
| Devocional cristão infantil | Hotmart 251 avaliações a R$ 10,00. [DADO OBSERVADO] | Margem baixa (≈ R$ 6,52 líquido), legitimidade religiosa, versões da Bíblia com direitos autorais (consulta recomendada ao Revisor de Conformidade BR). |

---

## F. Recomendação final

**Ranking (após as buscas 8 a 10):** #1 Resumos visuais para a nova CPA ANBIMA · #2 Guia de defeitos de ar-condicionado split · #3 Pack Canva para escritório contábil.

| # | Sinal na Biblioteca no recorte | Motivo | Principal risco | Diferencial possível | Preço sugerido [HIPÓTESE] |
|---|---|---|---|---|---|
| 1 | Busca 9: 5 anunciantes comerciais + a própria ANBIMA (11 a 270 dias), a maioria de cursos; Meu Certificado com 7 IDs no total | Demanda ativa e recente (troca de exame em 2026); no formato barato há 1 anunciante principal e 1 produto Hotmart sem avaliação | Tema financeiro (GUIA §6, item 2) e marca ANBIMA; conteúdo exige revisor certificado; concorrente estabelecido | Cada mapa ligado ao item do programa oficial de 2026, com data da versão | R$ 24,90 |
| 2 | Busca 10: 1 produto com 10 anúncios ativos de 2 anunciantes (22 a 130 dias), o sinal de escala mais forte da coleta | Demanda mais clara de toda a coleta | Erro técnico perigoso; líder forte; nenhum diferencial real sem um técnico identificado | Recorte mais estreito (inverter ou marcas mais instaladas, índice por código), com autoria técnica identificada | R$ 19,90 |
| 3 | Busca 8: nenhum anúncio do recorte | Menor risco e custo; o padrão "pack por profissão" tem sinal em outras profissões | Sem sinal de demanda do recorte; licença do Canva | Posts presos ao calendário fiscal, com data de conferência | R$ 27,00 |

**Recomendação:** levar o **#1 (resumos visuais para a nova CPA)** à Diretoria como candidato a 1º produto, com duas condições antes de abrir:
1. **Decisão humana sobre WIP = 1 (D-010 e D-007).** O Valorum (`PRODUTO_001_valorum`) segue ativo. Abrir o novo produto exige aprovação humana registrada com `--permitir-paralelo <A-xxxx>` **ou** a pausa formal do Valorum. Nenhum agente pode decidir isso.
2. **Consulta ao Revisor de Conformidade BR** sobre o tema financeiro (GUIA §6, item 2), o uso do nome e da sigla da ANBIMA e a citação do programa oficial. Se o #2 ou o #3 forem escolhidos: manuais de fabricante e normas de segurança (Lei 9.610/98, incluindo o art. 8º), termos do Canva e regras do CFC/CRC.

Na F02, antes de produzir o #1: abrir a página de vendas do Meu Certificado para comparar conteúdo e preço, e conferir se a ANBIMA oferece material oficial gratuito. Se o material oficial cobrir o mesmo formato, o #1 perde força.

O #1 só deve ir à produção com um revisor humano identificado que tenha a certificação CPA (revisor N/D hoje: a definir pelo humano na F02); a F02 também deve conferir os "Cursos online gratuitos" do site da ANBIMA. O #2 só deve ser considerado se houver um técnico de refrigeração identificado para ser autor ou revisor. O #3 serve como teste barato, sem previsão de demanda.

Lembrete: esta recomendação mede **sinais indiretos** (anúncio ativo, dias no ar, variações e avaliações acumuladas). Não mede venda nem desempenho financeiro de ninguém.

---

## G. Fontes (todas acessadas em 19/12/2026)
- **Biblioteca de Anúncios da Meta:** dados brutos coletados pela Diretoria em 19/12/2026, `OPERACAO/DEPARTAMENTOS/PESQUISA/dados/BIBLIOTECA_BRUTO_2026-12-19.md`; links `https://www.facebook.com/ads/library/?id=<ID>` na tabela B. Tentativas diretas do Pesquisador (HTTP 403) na tabela A.1.
- **Marketplace Hotmart:** 17 buscas da tabela A.3 e páginas de produto das tabelas C e E.
- **Checkouts Hotmart (23: 16 da rodada 1 e 7 da rodada 2):** `https://pay.hotmart.com/{E45582433H, G43556890R, L76739325U, L83783963R, D87303007R, U82425252K, R53178873V, N79945542X, M89532425U, X95192612A, A59656763M, C24742604T, D5973673M, W16946609W, P93123180B, O3508107S, S71745027F, P107442903T, X106875451M, E107568822Y, C101294418R, U108767085D, R103352514H}` (O3508107S foi aberto na rodada 1 e não entrou na tabela).
- **ANBIMA:** https://www.anbima.com.br/pt_br/noticias/equivalencia-entre-certificacoes-o-que-muda-com-a-chegada-das-novas-cpa-c-pro-r-e-c-pro-i.htm (notícia de 13/11/2025).
- **Terceiros (rodada 1):** https://escalalow.com.br/ · https://github.com/LucasRobs/lowticketswiki · https://raw.githubusercontent.com/LucasRobs/lowticketswiki/main/dashboard/data/painel.json · https://lowstack.app/guias/como-minerar-ofertas-low-ticket · https://dinamicadeballet.netlify.app/
- **Internos:** `DIRETORIA/DECISOES.md` (D-007, D-010), `MEMORIA/APRENDIZADOS.md` (taxas), `DEPARTAMENTOS/MARKETING/GUIA_DE_AFIRMACOES.md` (§6), parecer da rodada 1 em `GESTAO/TAREFAS/T-0012.md`.

---

## H. O que mudou da v1 para a v2
| Pendência do parecer | O que mudou | Onde |
|---|---|---|
| BLOQUEANTE 1: Top 3 sem busca do recorte | Top 3 refeito. Cada candidato tem a busca do recorte na Hotmart, o que há nos dados da Biblioteca e a tabela de concorrentes com preço, formato, sinal e fraqueza. Alfabetização/consciência fonológica **rebaixada** | E, E.4 |
| BLOQUEANTE 2: contagens erradas | "3 acima de 150" → 5 (3 kits + 2 cursos); "24 concorrentes" → 19 kits, 4 cursos e 1 ambíguo; "8 packs, 1.314" → 11 packs, 1.396 | D.1; o texto antigo de motivos e recomendação foi substituído |
| IMPORTANTE 1: título induz a "anúncios" | Título e subtítulo dizem as duas fontes e o tipo de sinal; quadro "Como ler"; mesmo caminho de arquivo | Topo, F |
| IMPORTANTE 2: fraqueza dos concorrentes | Coluna "Principal fraqueza" nas tabelas do Top 3 | E |
| SUGESTÃO 1: família do líder | ALFABETINHO (368 + 98 + 104) e Advogar Eficaz (11 packs) | D.1, E.4 |
| SUGESTÃO 2: pontos jurídicos "não conferidos" | Viraram "consulta recomendada ao Revisor de Conformidade BR" | E, F |
| Pedido da Diretoria | Nova tabela B com 33 produtos com sinal na Biblioteca, e validação das leituras da Diretoria | B, B.1 |
| Buscas 8 a 10 da Diretoria (recortes do Top 3) | Sinal de anúncio de cada candidato atualizado; tabela B ganhou as linhas 34 a 38; **ordem refeita**: CPA sobe para #1, ar-condicionado fica em #2 (demanda forte, mas líder com 10 anúncios e sem diferencial real ao nosso alcance), pack para contador cai para #3 (nenhum anúncio do recorte); condição "3 buscas da Diretoria" retirada da recomendação | A.2, B, E.0, E, F |
