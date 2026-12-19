# Relatório de validação final — construção da operação (Etapa G)
- Data: 2026-12-19 · Autor: Diretoria (sessão principal do Claude Code) · Versão: v1

## 1. O que foi implementado
| Componente | Onde | Situação |
|---|---|---|
| Estrutura documental (Diretoria, 10 departamentos, produtos, processos, memória, relatórios, modelos) | `OPERACAO/` | Implementado |
| Cartas dos 10 departamentos (responsabilidade, agentes, entradas, entregáveis, critérios, revisor, destinatário) | `OPERACAO/DEPARTAMENTOS/*/CARTA.md` | Implementado |
| Motor da operação: tarefas, 7 estados, dependências, verificação de entregáveis, revisão cruzada, fases, aprovações, painel, retomada | `OPERACAO/ops.mjs` (Node, sem dependências) | Implementado e testado |
| Guardião de aprovações (hook PreToolUse, vale para subagentes) | `.claude/hooks/guardiao.mjs` + `.claude/settings.json` | Ativo e testado ao vivo |
| 3 agentes próprios | `.claude/agents/` | Operacionais (convocados pelo nome) |
| 21 agentes da biblioteca ativados no projeto (testing, support, paid-media em stand-by) | `.claude/agents/` | Operacionais |
| Comandos `/operacao` (Diretoria) e `/novo-produto` | `.claude/skills/` | Implementados (uso real começa no primeiro produto) |
| Contexto permanente | `CLAUDE.md` | Implementado |
| Versionamento | Git 2.56 local (sem remoto) | Commits por etapa; biblioteca original intacta desde o commit base `46f172f` (conferido com `git diff`) |
| Testes automatizados do motor | `OPERACAO/tests/run-tests.mjs` | **37/37 passando** |

## 2. Agentes
**Selecionados da biblioteca** (já instalados globalmente, cópias idênticas): Pesquisador de Tendências, Sintetizador de Feedback, Pesquisador de UX, Gerente de Produto, Gerador de Documentos, Guardião da Marca, Designer de UI, Engenheiro de Prompts para Imagens, Criador de Conteúdo, Estrategista de Redes Sociais, Operador de WhatsApp Business, Analista Financeiro, Desenvolvedor Frontend, Engenheiro de Integração PIX.
**Ativados no projeto:** testing (8, inclui Verificador de Realidade), support (6, inclui Verificador de Conformidade Legal, Repórter de Analytics, Gerador de Sumário Executivo, Controlador Financeiro), paid-media (7, **STAND-BY**).
**Criados (lacunas reais):** Produtor de Produtos Digitais, Engenheiro de Ofertas, Revisor de Conformidade BR.
**Fora da operação (decisão do humano):** project-management, academic, game-development, spatial-computing.

**Comprovadamente operacionais nesta validação** (executaram ou revisaram uma tarefa real): Engenheiro de Ofertas, Revisor de Conformidade BR, Analista Financeiro, Verificador de Realidade, Verificador de Conformidade Legal. Os demais estão instalados e listados pelo Claude Code, mas **ainda não foram exercitados** — instalação não é prova de funcionamento.

## 3. Como são convocados e como colaboram
- A **sessão principal é a Diretoria** (`/operacao`). Subagentes do Claude Code não convocam outros subagentes, então toda delegação parte dela, pela ferramenta Agent com `subagent_type` = nome do agente; tarefas independentes vão em paralelo.
- Colaboração = **entregáveis em arquivo + dependências + revisão cruzada**: o executor escreve o entregável e o "Relato de execução"; um revisor de outro departamento escreve o "Parecer"; a Diretoria muda o estado com `ops.mjs`, que recusa atalhos.

## 4. Testes de funcionamento (Etapa F) — resultados reais
| # | Teste | Evidência | Resultado |
|---|---|---|---|
| 1 | Um agente recebe e conclui uma tarefa | T-0002: Revisor de Conformidade BR produziu `DEPARTAMENTOS/MARKETING/GUIA_DE_AFIRMACOES.md` (27 pares evitar→usar, base legal com links do planalto.gov.br); aprovado na 1ª revisão pelo Verificador de Conformidade Legal, que contou os 27 pares e reabriu 3 leis | ✅ PASSOU |
| 2 | Dois agentes colaboram em uma entrega | T-0003 (Analista Financeiro) usou o entregável de T-0001 (Engenheiro de Ofertas) como entrada; o Engenheiro de Ofertas revisou T-0003 e recalculou as tabelas, achando 1 centavo de erro de arredondamento | ✅ PASSOU |
| 3 | O orquestrador distribui tarefas | Diretoria criou T-0001/T-0002/T-0003 com responsáveis, revisores e dependências; T-0001 e T-0002 rodaram em paralelo; T-0003 foi **recusada** ao iniciar antes de T-0001 concluir | ✅ PASSOU |
| 4 | Agentes consultam a memória | Padrão P-001 (formato de moeda/datas) registrado na memória antes dos testes e aplicado nos 3 entregáveis; relatos citam APRENDIZADOS/PADROES_APROVADOS; o revisor de T-0001 cobrou o P-001 e a contradição encontrada foi corrigida na memória | ✅ PASSOU |
| 5 | Tarefa interrompida é retomada | T-0003 interrompida (de forma controlada) após a parte 1 com marcador `<!-- CONTINUAR -->`; `ops.mjs retomar` listou-a como "interrompida"; `ops.mjs` **recusou** enviar o trabalho incompleto à revisão; **nova instância sem histórico** descobriu o ponto de parada pelos arquivos e concluiu. Também T-0001: nova instância corrigiu a partir só do parecer arquivado | ✅ PASSOU (interrupção simulada; queda real de sessão não foi testada) |
| 6 | Aprovação bloqueia ação não autorizada | Hook bloqueou ao vivo: escrita no `REGISTRO.jsonl`, o comando `ops.mjs aprovar` executado pelo Claude e um comando com `git push` (3 registros em `GESTAO/BLOQUEIOS.jsonl`). `ops.mjs aprovar` falha fora de terminal interativo; `ops.mjs` recusa concluir tarefa sem aprovação humana válida e recusa aprovação expirada (testes automatizados). Pedido A-0001 continua AGUARDANDO você | ✅ PASSOU (o caminho positivo — você aprovando no terminal — ainda não foi exercitado ao vivo) |
| 7 | Resultado documentado corretamente | 24 eventos em `GESTAO/LOG.jsonl`; histórico em cada tarefa; pareceres de rodadas anteriores preservados; `ops.mjs verificar` OK; painel gerado com N/D onde não há dado; 4 aprendizados e 4 erros registrados na memória; commits no git | ✅ PASSOU |

**O sistema funcionou como controle de qualidade de verdade:** T-0001 foi **reprovada duas vezes** (rodada 1: 2 células sem fonte; rodada 2: tabela quebrada introduzida na correção) e só foi aprovada na rodada 3.

### Melhorias feitas no motor por causa dos testes
1. Parecer antigo agora é arquivado ao reabrir tarefa reprovada (antes passaria na checagem da rodada seguinte).
2. Tabelas Markdown com colunas inconsistentes são recusadas automaticamente.
3. Marcador `<!-- CONTINUAR -->` impede enviar trabalho incompleto para revisão.
4. Rótulo da taxa de aprovação corrigido no painel.

## 5. Como funciona a memória
- **Institucional (arquivos):** `MEMORIA/APRENDIZADOS.md`, `HISTORICO_DE_DECISOES.md`, `ERROS_E_CORRECOES.md`, `PADROES_APROVADOS.md`; `DIRETORIA/ESTADO_ATUAL.md` e `DECISOES.md`; `HISTORICO.md` por produto; `GESTAO/LOG.jsonl`. Toda tarefa manda ler a memória antes de executar.
- **Retomada:** `node OPERACAO/ops.mjs retomar` + `ESTADO_ATUAL.md` bastam para qualquer sessão nova continuar.
- **Versões:** git local, commit ao fim de cada ciclo.

## 6. Como as aprovações são controladas
- Revisão de qualidade (agente) ≠ aprovação humana. Pedido em `GESTAO/APROVACOES/PEDIDOS/A-xxxx.md`; decisão **só sua**, no seu terminal: `node OPERACAO/ops.mjs aprovar A-xxxx` (digitar APROVO; validade padrão 24 h) ou `reprovar`.
- Detalhes, escopos e garantias: `PROCESSOS/PROTOCOLO_DE_APROVACAO.md`.

## 7. Limitações que permanecem
1. **Hook com falha libera a ação.** Pelo padrão do Claude Code, se o guardião der erro/timeout a ação prossegue. Recomendo adicionar `"onFailure": "block"` ao hook em `.claude/settings.json` — o arquivo é protegido, então **só você** pode fazer isso.
2. **Falso positivo do hook:** texto que apenas menciona um comando externo (ex.: descrição de pedido contendo "git push") é bloqueado. Contorno: descrever sem o comando literal.
3. **Detecção por padrões:** ações externas por vias não previstas (script próprio com requisição HTTP, formulário no navegador) não são detectadas automaticamente — a regra §4 continua valendo.
4. **Agentes criados durante uma sessão** podem demorar a aparecer para convocação; contorno documentado em `FLUXO_DE_TRABALHO.md`.
5. **Autonomia contínua** existe só enquanto houver uma sessão do Claude Code aberta; não há execução agendada configurada.
6. **CONAR** recusou acesso automatizado (HTTP 429): referências ao Código CONAR estão como [HIPÓTESE].
7. Caminho absoluto do hook em `settings.json`: se a pasta do repositório mudar de lugar, o caminho precisa ser atualizado (por você).
8. Conectores de marketing (Canva, Figma, Notion, Slack etc.) não estão autorizados nesta conta; HubSpot falhou ao conectar. A operação não depende deles hoje.
9. Durante os testes a Diretoria tentou, como teste mal escolhido, alterar o `timeout` do hook; a validação do Claude Code recusou e nada mudou (registrado em ERROS_E_CORRECOES.md).

## 8. Custos
| Item | Custo |
|---|---|
| Ferramentas, contas, assinaturas, anúncios | **R$ 0** (nada contratado) |
| Git (winget), Node.js | Gratuitos |
| Uso do Claude | Consumo do seu plano (≈ 1,1 milhão de tokens de subagentes nos testes, aproximado pelos relatórios das execuções) |
| Futuro (só com sua aprovação) | Taxas por venda da plataforma de checkout (6,99% a 9,9% + R$ 2,49 nas plataformas conferidas, sem mensalidade), domínio, anúncios |

## 9. Pendências abertas
- **A-0001** (teste do protocolo) aguardando você: aprove ou reprove no seu terminal para exercitar o caminho humano.
- **T-0004** — guia de afirmações v2 (3 pendências IMPORTANTES da revisão).
- **T-0005** — modelo de unit economics v2 (2 pendências IMPORTANTES da revisão).
- Metas numéricas em `DIRETORIA/OBJETIVOS.md` (só você define).

## 10. Como iniciar uma nova operação (primeiro produto)
1. Abra o Claude Code nesta pasta (de preferência uma sessão nova, para carregar todos os agentes).
2. Digite `/novo-produto <tema ou nicho>` — ex.: `/novo-produto planilhas de organização financeira para MEI`.
3. A Diretoria cria `PRODUTO_001`, executa Descoberta e Validação com revisão cruzada e **para** em F02 pedindo sua decisão (seguir/ajustar/descartar) via `node OPERACAO/ops.mjs aprovar A-xxxx`.
4. Para continuar a qualquer momento: `/operacao`.
