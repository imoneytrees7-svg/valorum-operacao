# Dados brutos — Biblioteca de Anúncios da Meta (coleta da Diretoria)
- Coletado por: Diretoria, no navegador embutido (sem login) · Data: 19/12/2026 · Para: T-0012 rodada 2

## Método
- Filtros: país Brasil, todos os anúncios, **somente ativos**, todas as mídias. A Meta ordenou os resultados por `sort_data[mode]=total_impressions` (decrescente), ordenação padrão aplicada pelo próprio site à busca por palavra-chave. [DADO OBSERVADO] na URL de cada busca.
- Por busca, a página carregou de 22 a 30 cartões (a rolagem não trouxe mais). Os totais (~N resultados) são os exibidos pela Meta.
- Campos extraídos do texto da página: ID da biblioteca, data de início, dias no ar até 19/12/2026, nº de anúncios que usam o mesmo criativo e texto ("variações"), anunciante, domínio do link quando aparece no cartão, preços citados no texto, início do texto.
- Link de cada anúncio: `https://www.facebook.com/ads/library/?id=<ID>`.
- **Limites:** dias no ar e nº de variações são **indicadores indiretos** (anunciante continua pagando), não provam venda. A ordem por impressões é estimativa da Meta. Anúncios em espanhol/inglês e grandes marcas foram descartados abaixo. Um ID longo foi suprimido pela ferramenta na coleta e não aparece.

## Buscas e totais
| # | Busca (URL `q=`) | Tipo | Total exibido |
|---|---|---|---|
| 1 | `pay.hotmart.com` | palavra-chave | ~4.300 |
| 2 | `pay.kiwify.com.br` | palavra-chave | ~11.000 |
| 3 | `"R$ 19,90"` | frase exata | ~28.000 (dominada por grandes marcas: Audible, McDonald's, KFC, Globoplay — descartada) |
| 4 | `"acesso imediato"` | frase exata | ~40.000 |
| 5 | `atividades alfabetização` | palavra-chave | ~3.300 |
| 6 | `pack canva` | palavra-chave | ~1.100 |
| 7 | `mapas mentais` | palavra-chave | ~7.000 |

## Anúncios relevantes (produtos digitais, PT-BR)
| Busca | ID | Início | Dias | Variações | Anunciante | Domínio | Preço no texto | Produto (resumo) |
|---|---|---|---|---|---|---|---|---|
| 1 | 2648363948864720 | 22/02/2026 | 300 | 1 | Dra Elaine Marques | pay.hotmart.com | R$ 197 → R$ 26 | Curso online "Botox sem medo de errar" |
| 1 | 1047571364552006 | 31/08/2026 | 110 | 1 | 365 Hábitos Simples e Poderosos | pay.hotmart.com | — | E-book/guia de hábitos |
| 1 | 4650038995268165 | 27/05/2026 | 206 | 1 | Meu Certificado (bancários) | pay.hotmart.com | — | Mapa mental de 107 páginas para CPA |
| 1 | 1510583480280746 | 17/06/2026 | 185 | 1 | Meu Certificado (bancários) | pay.hotmart.com | — | Mesmo produto CPA, outro anúncio |
| 1 | 3955530024749618 | 27/05/2026 | 206 | 2 | Meu Certificado (bancários) | — | — | Mapa mental de 68 páginas para C-PRO R |
| 1 | 1044891468585327 | 19/09/2026 | 91 | 1 | Comunidade Marco Bugni | pay.hotmart.com | R$ 27,90 | Material para PSS SEDUC-SP (estudo com IA) |
| 1 | 1319063129938201 | 30/09/2025 | 445 | 1 | Segurança dos Trabalhos | pay.hotmart.com | R$ 25,00 | "Drive SST" com +90 mil arquivos de segurança do trabalho |
| 1 | 1289286879448064 | 24/07/2025 | 513 | 2 | Segurança dos Trabalhos | — | — | Gestão de segurança do trabalho (vídeo) |
| 1 | 1157558899614380 | 25/09/2025 | 450 | 1 | Bispo Jonh Kennedy | pay.hotmart.com | — | Conteúdo religioso ("5 armas espirituais") |
| 1 | 1991435244890296 | 12/09/2026 | 98 | 1 | Atleta dos Concursos | pay.hotmart.com | — | Informativos do STF e STJ em mapas mentais |
| 1 | 1623741879292316 | 19/09/2026 | 91 | 2 | Primeiro Amigo | — | R$ 69,90 | Combo de projetos natalinos (artesanato) |
| 2 | 1804745407194576 | 20/08/2026 | 121 | 1 | Brenda Costa | pay.kiwify.com.br | R$ 27 | Desafio 30 dias de conteúdo para afiliados de "achadinhos" |
| 2 | 1494316206069895 | 01/09/2026 | 109 | 1 | Hellena Cometti | pay.kiwify.com.br | R$ 67 | 10 projetos / 22 moldes de artesanato que vendem o ano todo |
| 2 | 1037962265331538 | 29/05/2026 | 204 | 1 | Tamara Costa | pay.kiwify.com.br | — | Sistema de gestão de escritório "sem mensalidade" ("adeus às planilhas") |
| 2 | 1572880194880749 | 16/10/2026 | 64 | 1 | Agroeuri.oficial | pay.kiwify.com.br | — | Manutenção de roçadeira/motosserra |
| 2 | 936575479202370 | 26/04/2026 | 237 | 1 | Pr Jhon Shackson | pay.kiwify.com.br | — | Estudo bíblico |
| 2 | 1321564646611189 | 15/05/2026 | 218 | 3 | Michaelle Almeida Nails | — | — | Método de unhas (molde F1) |
| 4 | 911051598194719 | 11/02/2026 | 311 | 1 | Sosseguinho | sono.sosseguinho.com.br | R$ 17 | Método para ensinar o bebê a dormir |
| 4 | 1636544074114993 | 12/06/2026 | 190 | 1 | ElloCursos Psicologia | plataforma.ellocursos.com.br | — | Kit +120 modelos de documentos psicológicos |
| 4 | 933238926107955 | 29/09/2026 | 81 | 1 | Carla Figurinhas | — | R$ 5,99 | Pack de figurinhas para Stories |
| 4 | 1337087735211383 | 10/07/2026 | 162 | 1 | Carla Figurinhas | — | R$ 5,99 | Mesmo pack (outro anúncio) |
| 4 | 1748273329548863 | 10/08/2026 | 131 | 1 | Carla Figurinhas | — | R$ 5,99 | Mesmo pack (outro anúncio) |
| 4 | 1245811691956102 | 11/08/2026 | 130 | 1 | Carla Figurinhas | — | R$ 5,99 | Mesmo pack (outro anúncio; ao todo 8 anúncios distintos desse anunciante nos 29 cartões) |
| 4 | 1066171379650996 | 13/09/2026 | 97 | 1 | Clube das Atividades | atividadesinfantis.com.br | R$ 10 | +10.000 atividades infantis |
| 4 | 1625207679347761 | 24/09/2026 | 86 | 1 | Concurso Ebserh / HU Brasil | ebserh.aprovaresumos.com | — | +300 cards ilustrados de legislação da EBSERH |
| 4 | 1407719990900998 | 09/10/2026 | 71 | 1 | Fluente com Legenda | mapa.fluentecomlegenda.com | — | +300 mapas mentais imprimíveis de inglês |
| 4 | 894339216656253 | 11/08/2026 | 130 | 1 | Roberto Felício | — | — | +120 diagnósticos para ar-condicionado split (biblioteca de defeitos) |
| 4 | 1081218824465980 | 01/08/2026 | 140 | 1 | Ricardo Martins | 120projetosgourmet.com | R$ 10 | 120 projetos de área gourmet |
| 4 | 1019061117614993 | 26/08/2026 | 115 | 2 | Packs & Moldes Pro | — | — | Manual prático do eletricista residencial |
| 4 | 962906113438168 | 17/07/2026 | 155 | 3 | Super Hits | — | — | +5.000 videoclipes (pacote de mídia — possível risco de direitos autorais) |
| 4 | 988198276934933 | 23/05/2026 | 210 | 1 | Laura Rodrigues | api.whatsapp.com | — | Conservas caseiras (videoaulas + PDFs) |
| 4 | 1359415509405347 | 16/10/2026 | 64 | 1 | Felipe Resumão | feliperesumao.com | R$ 79 / R$ 19,90 | Resumos para concurso Banestes |
| 5 | 2917517831962889 | 14/10/2026 | 66 | 1 | Lição Kids | licaokids.com.br | — | Apostila com 763 atividades (2 a 4 anos) |
| 5 | 2174292853477559 | 17/11/2026 | 32 | 2 | Lição Kids | — | R$ 5 | Mesmo combo de 763 atividades por R$ 5 |
| 5 | 1297852502547188 | 16/05/2026 | 217 | 1 | Turminha Alfa Kids | — | — | Material de alfabetização para pais |
| 5 | 1342240868018557 | 27/06/2026 | 175 | 1 | Atividades Cursiva | atividadescursiva.com.br | — | Caligrafia cursiva |
| 5 | 1821569958804498 | 29/05/2026 | 204 | 3 | Atividades Cursiva | — | — | Coleção de caligrafia do 1º ao 6º ano |
| 5 | 1689170069064910 | 29/05/2026 | 204 | 4 | Atividades Cursiva | — | — | Mesma coleção (outro anúncio) |
| 5 | 2091308781605005 | 14/01/2026 | 339 | 1 | Marcela - Atividades Educativas | — | — | Material de alfabetização com 42 (itens) |
| 5 | 1837587297211191 | 07/08/2026 | 134 | 1 | Atividades Educacionais | livro-da-leitura-completo.lovable.app | — | "Kit da família" de alfabetização |
| 5 | 1057910043352440 | 29/07/2026 | 143 | 1 | Sala de Saberes | saladesaberes.com.br | — | Caderno de leitura 1º ano |
| 5 | 1392138012261189 | 14/12/2025 | 370 | 1 | Pedagoteca App | brasil.pedagoteca.io | — | Assinatura de materiais pedagógicos ("Netflix pedagógica") |
| 5 | 791470237326221 | 29/06/2026 | 173 | 1 | Atividades Tia Sônia | api.whatsapp.com | — | Carnê da leitura silábica |
| 5 | 1030363946619821 | 17/07/2026 | 155 | 5 | Kit Educação Kids | — | — | Kit de leitura infantil |
| 5 | 969530496219821 | 25/10/2026 | 55 | 1 | Mundo do Aprendizado | mundodoaprendizado.com | — | Material de leitura para professoras |
| 5 | 957753104022018 | 04/09/2026 | 106 | 1 | Alfabetizando Baixinhos | ofertas.alfabetizandobaixinhos.com.br | — | Apostila "Ortografando" para professoras |
| 5 | 1170908245265856 | 29/10/2026 | 51 | 1 | Prof. Jaci Recursos Pedagógicos | — | R$ 4,99 (de R$ 49,99) | "Mega drive pedagógico 2026" com +8.000 arquivos |
| 5 | 1895769118516494 | 05/12/2026 | 14 | 1 | Mariane Assis | go.marianeassisdias.com.br | R$ 10,00 | Atividades de consciência de rimas, sílabas e fonemas (**consciência fonológica**) |
| 6 | 1522482316607476 | 04/12/2026 | 15 | 1 | Bianca Pimentel | packbeauty.com | — | Pack Beauty Viral: 200 posts para studios de beleza |
| 6 | 943006598779226 | 04/12/2026 | 15 | 1 | Figurinhas para Stories | seuperfilnadaobvio.com.br | R$ 6,90 | Figurinhas para Stories |
| 6 | 1756547328786739 | 29/10/2026 | 51 | 1 | Gabriela Mendes | packpostsemalta.lovable.app | R$ 18,99 | Pack +120 posts estilo Pinterest |
| 6 | 1616755323583609 | 02/10/2026 | 78 | 1 | Mundo Das Artesã | packoficial.com | R$ 17,90 | 100 moldes de embalagens para cosméticos/personalizados |
| 6 | 1147009011190365 | 16/10/2026 | 64 | 1 | designerdamissao | designerdamissao.com | — | +2.500 artes editáveis no Canva para igrejas |
| 6 | 2462044927937780 | 14/10/2026 | 66 | 1 | Lohanna Design | estetica.designprofissional.com.br | — | +400 posts para profissionais da estética |
| 6 | 1573960104259443 | 18/07/2026 | 154 | 1 | Fast Pack Design | fastpackdesigner.com.br | — | Pack de posts para agendamento via WhatsApp |
| 7 | 1429268641552534 | 07/07/2025 | 530 | 1 | Professor Jotta Rocha | instagram.com | — | "Manuscrito Gramatical" (esquemas de português) |
| 7 | 1478462030685721 | 26/04/2026 | 237 | 1 | Professor Jotta Rocha | jottarocha.com | — | Mesmo produto |
| 7 | 27274144372180687 | 13/05/2026 | 220 | 1 | Manual do Sucesso | mapadocatecismo.com.br | — | Catecismo ilustrado |
| 7 | 1687814129827094 | 01/09/2026 | 109 | 16 | Educa Visual Digital | — | — | Material visual sobre Reforma Tributária (IBS/CBS) |
| 7 | 1437663341531051 | 29/07/2026 | 143 | 5 | Educa Visual Digital | — | — | Mesmo produto |
| 7 | 976677321638298 | 14/05/2026 | 219 | 1 | Raciocinei | raciocinei.com | — | Raciocínio lógico ilustrado |
| 7 | 1595094725341447 | 01/08/2026 | 140 | 2 | Supermapas | — | — | Mapas de português |
| 7 | 616818978121956 | 10/07/2025 | 527 | 1 | Ya Resumos | instagram.com | — | Mapas mentais de português |
| 7 | 2247429282717823 | 03/09/2026 | 107 | 1 | Teologia Católica | — | R$ 19,90 | Curso com 8 áreas da teologia católica |
| 7 | 1169270365575723 | 09/11/2026 | 40 | 1 | RLM - Os Aprovados | 50-raciocinio-logico.com | R$ 3,90 | Raciocínio lógico para concursos |
| 7 | 1443473504285803 | 15/08/2026 | 126 | 6 | Decorando a Lei Seca | — | — | Assinatura vitalícia de materiais para concursos/OAB (vários anúncios, 5 a 9 variações) |

## Leituras rápidas da Diretoria (a validar pelo executor)
- **Alfabetização/atividades infantis está saturada em anúncios ativos**, com preços de R$ 4,99 a R$ 10 e já existe anúncio de **consciência fonológica** a R$ 10 (busca 5). Confirma o BLOQUEANTE 1 do parecer da rodada 1.
- **Packs de conteúdo para um nicho profissional** (beleza, estética, igrejas, embalagens artesanais) aparecem com vários anunciantes; R$ 6,90 a R$ 18,99.
- **Material visual de estudo** (mapas mentais, cards ilustrados) tem anunciantes antigos (até 530 dias) e um com 16 variações (Reforma Tributária).
- **Bibliotecas técnicas de consulta para profissões manuais** (ar-condicionado, eletricista, segurança do trabalho, área gourmet) aparecem com R$ 10 a R$ 25 e de 115 a 445 dias no ar.

## Complemento — buscas dos recortes do Top 3 da rodada 2 (Diretoria, 19/12/2026)
Mesmo método (ativos, Brasil, ordem por impressões da Meta; 25 a 30 cartões lidos por busca).

| # | Busca (`q=`) | Total exibido |
|---|---|---|
| 8 | `posts para contadores` | ~24.000 (busca ampla; a palavra "contadores" traz software, cursos e escritórios) |
| 9 | `CPA ANBIMA` | ~220 |
| 10 | `ar condicionado defeitos` | ~330 |

### Busca 8 — recorte "pack de posts para contador"
- [DADO OBSERVADO] Nos 30 cartões lidos, **nenhum anúncio de pack de posts/templates para contadores**. Aparecem softwares para escritórios contábeis (Olist, Emitte, IOB/GM2, HubStrom, Softcom), cursos para contadores (Professor Fellipe Guerra, 06/01/2026, 347 dias; Contadora Viviane Araújo; BSSP pós em Reforma Tributária) e escritórios anunciando para clientes.
- Leitura: público com anunciantes pagando para alcançá-lo, mas **sem sinal de produto do recorte** na amostra. Ausência na amostra ≠ ausência no mercado.

### Busca 9 — recorte "material de estudo para a nova CPA ANBIMA"
| ID | Início | Dias | Variações | Anunciante | Domínio | Preço no texto | Produto (resumo) |
|---|---|---|---|---|---|---|---|
| 4650038995268165 | 27/05/2026 | 206 | 1 | Meu Certificado | pay.hotmart.com | — | Mapa mental de 107 páginas para CPA |
| 2955565131464760 | 05/10/2026 | 75 | 4 | Meu Certificado | meucertificadocursos.com | — | Material CPA "atualizado edital 2026" |
| 4277974282476314 | 24/03/2026 | 270 | 2 | Meu Certificado | — | R$ 54 (parcela de 12x no texto) | Método/curso CPA |
| 1946692316721190 | 24/03/2026 | 270 | 2 | Meu Certificado | — | R$ 54 | Mesmo |
| 1921750105398230 | 25/03/2026 | 269 | 2 | Meu Certificado | — | R$ 54 | Mesmo |
| 1631359832050673 | 18/10/2026 | 62 | 1 | Prof. Renan Duarte | retornointerno.com.br | — | "CPA em 14 dias" (+3 anúncios do mesmo, 64–66 dias) |
| 2491790244666383 | 02/10/2026 | 78 | 1 | Lucas Brito | britofinancas.com | — | Curso CPA/C-PRO R/C-PRO I "barato" (+2 anúncios) |
| 1129163563359839 | 17/11/2026 | 32 | 1 | Prof. Lucas Silva | link.professorlucassilva.com.br | — | C-PRO R (+1 anúncio C-PRO I) |
| 2219486168987452 | 08/12/2026 | 11 | 5 | Marcos Maluf | — | R$ 1.597 → 12x R$ 116,70 | Preparação C-Pro I |
| 1566153421487097 | 06/10/2026 | 74 | 2 | ANBIMA (oficial) | anbimaedu.com.br | — | Transição para as novas certificações |
- Leitura: demanda ativa e recente (transição de certificações), **concorrência de vários anunciantes**, maioria cursos; material visual barato tem 1 anunciante principal (Meu Certificado).

### Busca 10 — recorte "guia de defeitos de ar-condicionado split"
| ID | Início | Dias | Variações | Anunciante | Produto |
|---|---|---|---|---|---|
| 894339216656253 | 11/08/2026 | 130 | 1 | Roberto Felício | "+120 Diagnósticos para Ar-Condicionado Split" (biblioteca com um defeito por página) |
| 954540324388191 | 29/09/2026 | 81 | 1 | Felipe Almeida | Mesmo produto (mesmo texto) |
| 1100288792859194 | 26/10/2026 | 54 | 1 | Felipe Almeida | Mesmo |
| 1859873258481251 | 30/10/2026 | 50 | 1 | Felipe Almeida | Mesmo |
| 959916756793850 | 30/10/2026 | 50 | 1 | Felipe Almeida | Mesmo |
| 1013876011742234 | 03/11/2026 | 46 | 1 | Felipe Almeida | Mesmo |
| 1413985890465318 | 09/11/2026 | 40 | 1 | Felipe Almeida | Mesmo |
| 1120753007409549 | 09/11/2026 | 40 | 1 | Felipe Almeida | Mesmo |
| 1743019556797347 | 12/11/2026 | 37 | 1 | Felipe Almeida | Mesmo |
| 2307358733377082 | 27/11/2026 | 22 | 1 | Felipe Almeida | Mesmo |
- [DADO OBSERVADO] **Um único produto com 10 anúncios ativos de 2 anunciantes** (provável produtor + afiliado ou parceiro [HIPÓTESE]), lançados entre 11/08 e 27/11/2026 e ainda ativos. É o sinal de escala mais forte da coleta inteira, e ao mesmo tempo um **concorrente direto já estabelecido** no recorte.
- Demais cartões: cursos presenciais de refrigeração, serviços locais e vagas — confirmam profissão com demanda.
