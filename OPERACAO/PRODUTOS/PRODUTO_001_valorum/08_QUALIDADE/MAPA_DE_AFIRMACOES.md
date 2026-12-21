# Mapa de afirmações da landing page da Valorum
- Produto: PRODUTO_001_valorum · Fase: — · Tarefa: T-0019
- Autor: Designer de UI · Data: 2026-12-21 · Versão: v1
- Página: `06_MARKETING/landing/index.html` (versão pública proposta, ainda **não publicada**)

> Toda afirmação da página entra aqui. Sem linha neste mapa, a afirmação não pode ser publicada.
> As Regras §1 e a F06 do `ops.mjs` citam `06_MARKETING/MAPA_DE_AFIRMACOES.md`. A T-0019 pediu este arquivo em `08_QUALIDADE/`. A Diretoria decide qual caminho fica valendo.

## Como ler
- **Site no ar:** [DADO OBSERVADO] em 2026-12-21, `https://www.valorumdash.com.br` serve o arquivo `index-CKHwEiBq.js`, o mesmo nome da cópia em `referencia-producao/`. As colunas abaixo citam esse arquivo como **bundle**. A leitura foi por busca de texto e código, sem entrar no app.
- **Versão nova:** branch `integracao` (9793d8a), testada com 135/135, **não lançada** (`INTEGRACAO.md`).
- **OK:** vale no site no ar. **OK, revisar no lançamento:** vale hoje, mas muda com a versão nova. **PENDENTE:** depende do humano.

## Afirmações sobre o que a Valorum é
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 1 | App de controle financeiro e patrimonial pessoal, visual e sem planilha | Hero, Sobre, meta description | ANALISE_VALORUM §1; BASE_TECNICA §4.1 | Sim | Sim | OK |
| 2 | Não é banco nem instituição financeira, não guarda nem movimenta dinheiro, não emite cartão, não faz transações | Sobre, pergunta 1, rodapé | ANALISE §1; bundle (cartão: "Dados de controle informados por você"; planejador: "Não registra compras ou movimentações reais") | Sim | Sim | OK |
| 3 | Não administra recursos nem faz recomendação de investimento | Sobre, pergunta 2, rodapé | Bundle: "O simulador não escolhe investimentos nem promete rentabilidade." O planejador mostra alocação simulada e preço de referência por DY | Sim | Sim | OK como descrição do produto. **O enquadramento na CVM depende de advogado** |
| 4 | O planejador é uma simulação com os números que você informa e não garante resultado | Pergunta 2, item 02 | Bundle: "Simulação independente. Não registra compras ou movimentações reais." | Sim | Sim (PARIDADE_B item 12) | OK |
| 5 | Não pede a senha do banco; nada é puxado da conta bancária; você registra | Sobre, Privacidade, item 02 | BASE_TECNICA §3 (entradas por formulário e backup, sem integração bancária) | Sim | Sim | OK |

## Acesso e preço
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 6 | Acesso individual, por convite; cada pedido é analisado antes da liberação | Hero, Privacidade, pergunta 5 | ANALISE §1; bundle (`valorum_access_requests`, "Pedido enviado. Aguarde a confirmação.") | Sim | Sim | OK. Rever se a liberação automática for adotada (parecer T-0017, item 13) |
| 7 | Para pedir: "Solicitar convite", cadastro, confirmação do e-mail, entrar, "Solicitar acesso" | Etapas 1 e 2, pergunta 5, rodapé | Bundle: "Cadastrar e confirmar e-mail"; "Depois entre e clique em Solicitar acesso." | Sim | Sim (`AccessGate.tsx`) | OK |
| 8 | Depois de aprovado, você escolhe o nome de usuário | Etapa 2 | Bundle: "Escolha seu nome de usuário". A senha é criada no cadastro, e a v2 dizia o contrário | Sim | Sim | OK |
| 9 | Conta liberada com e-mail confirmado | Privacidade | BASE_TECNICA §3.3 item 5 | Sim | Sim | OK |
| 10 | O preço ainda não foi definido; pedir convite não gera cobrança | Pergunta 6 | ANALISE §1 (não há cobrança); A-0002 sem decisão | Sim | Sim | OK. Rever quando houver preço |

## Funcionalidades
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 11 | Receitas, custos fixos, custos variáveis e compras parceladas, com previsto e real | Item 01 | BASE_TECNICA §4.1; bundle ("Custo variável", "Custo fixo", colunas "Previsto", "Real" e "Pago") | Sim | Sim | OK |
| 12 | 12 meses na mesma visão: o consolidado reúne renda, gastos, patrimônio e saldo de cada mês em uma tabela | Sobre, Benefícios 1, etapa 3 | Bundle, função `Fw` ("Consolidado dos meses", tabela "Evolução Mensal") | Sim | Sim (`DashboardAnual.tsx`) | OK |
| 13 | Ações, FIIs e renda fixa, evolução patrimonial, proventos, simulador de renda e aportes | Item 02, hero, rodapé | Bundle ("Evolução patrimonial registrada", "Proventos e alertas", "Planejador de renda e aportes") | Sim | Sim (PARIDADE_B, 18 itens feitos) | OK. **Condição:** não trocar o site no ar por uma versão sem este módulo enquanto a página estiver publicada |
| 14 | Cadastro de cartões, compras parceladas e parcelas nos meses seguintes | Item 03, Benefícios 2, hero, rodapé | Bundle ("Registrar compra no cartão", "Parcelas restantes, incluindo este mês") | Sim | Sim (PARIDADE_C, 16 itens feitos) | OK, com a mesma condição do 13 |
| 15 | O app pede só os quatro últimos dígitos do cartão | Benefícios 2 | Bundle: "Somente os quatro últimos dígitos são armazenados."; PARIDADE_C itens 2 e 7 | Sim | Sim | OK |
| 16 | Projeção mês a mês com o cenário que você define | Item 04 | Bundle: "Projeção mensal • seu cenário" | Sim | Sim (`FinancialForecast.tsx`) | OK |
| 17 | Checklist do mês com três perguntas de hábito | Item 04 e mockup | Bundle, bloco "Regras de Ouro Comportamentais". O mockup usa as três perguntas reais | Sim | Sim (`Checklist.tsx`) | OK |
| 18 | Lançamento com valor, descrição, data e categoria; o app faz as contas | Benefícios 1 | Bundle, formulário "Registrar despesa" | Sim | Sim | OK |
| 19 | Gráficos prontos: distribuição da renda e sobra do mês | Benefícios 1 | Bundle ("Distribuição da renda mensal", "Sobra do mês") | Sim | Sim | OK |
| 20 | Esconder os totais com um toque; campos de edição continuam visíveis | Benefícios 3 | Bundle ("Ocultar valores"); PARIDADE_A item 4 (limitação M1) | Sim | Sim | OK |

## Funcionamento offline, nuvem e segurança
| # | Afirmação | Onde | Fonte | Site no ar | Versão nova | Status |
|---|---|---|---|---|---|---|
| 21 | Funciona sem internet depois do primeiro acesso no aparelho | Sobre, Privacidade, pergunta 4 | Bundle: "Disponível após o primeiro login neste dispositivo."; `sw.js` do site no ar | Sim | Sim | OK |
| 22 | Com a sincronização automática ligada, as alterações são enviadas quando a conexão volta | Sobre, pergunta 4 | BASE_TECNICA §3.3 item 10 | Sim | Sim | OK |
| 23 | A sincronização automática vem ligada e pode ser desligada | Privacidade, pergunta 7 | Bundle: `localStorage.getItem("valorum-auto-"+…)!=="false"` e a opção "Sincronização automática" | Sim | Sim (`useOffline.ts:14`) | OK |
| 24 | Limpar o navegador apaga a cópia do aparelho; exporte um backup antes | Privacidade, pergunta 4 | Bundle: "Exporte backups antes de limpar os dados do navegador ou trocar de dispositivo."; ANALISE §3 item 6 | Sim | Sim | OK |
| 25 | Cópia local cifrada, chave derivada da senha, AES-GCM de 256 bits, PBKDF2 com 600 mil iterações, chave só na memória | Sobre, Benefícios 3, Privacidade, pergunta 7 | Bundle (`AES-GCM`, `6e5`); BASE_TECNICA §3.3 item 7 | Sim | Sim | OK. Ver a ressalva da senha abaixo |
| 26 | A proteção depende da senha; use uma que você não usa em outros serviços | Privacidade | E2EE_SINCRONIZACAO §6.1 (nota N4) | Sim | Sim | OK |
| 27 | **A cópia na nuvem não tem criptografia de ponta a ponta, e quem opera o serviço tem acesso técnico a ela** | Sobre, Benefícios 3, Privacidade (2 vezes), pergunta 7 | BASE_TECNICA §3.4; bundle (`payload:i` enviado em `JSON.stringify` para `valorum_documents`); VALIDACAO R1 | Sim | **Não.** Na versão nova o conteúdo dos meses vai cifrado, com a lacuna I4 aberta | **OK, revisar no lançamento** (nova revisão do texto, sem trocar antes) |
| 28 | Backup exportado e importado com senha de 12 a 128 caracteres | Benefícios 3, Privacidade | Bundle: "Use uma senha de backup de 12 a 128 caracteres." Existe também a "Exportação legível (avançado)", com aviso próprio no app | Sim | Sim (`backupCrypto.ts`) | OK |

## Sobre a própria página
| # | Afirmação | Fonte | Status |
|---|---|---|---|
| 29 | Esta página não pede seu e-mail, não tem formulário nem ferramenta de análise | `index.html`: 0 `form`, 0 `input`, 0 `fetch`, 0 script de medição (busca em 2026-12-21) | OK. Rever se a hospedagem ligar alguma medição |
| 30 | Carrega Google Fonts e cdnjs, que recebem o IP de quem visita | Teste no Edge: `fonts.googleapis.com`, `fonts.gstatic.com` e `cdnjs.cloudflare.com` são os únicos hosts chamados | OK |
| 31 | Identificação do fornecedor, Termos de uso e Política de privacidade | Não existem | **PENDENTE.** Bloqueia a publicação |
| 32 | Valores dos mockups (R$ 1.350, R$ 84.200, 48%/32%/20%, parcelas) | Fictícios, rotulados "Representação ilustrativa" ou "Exemplo ilustrativo". Os painéis são desenhos, não capturas | OK |
| 33 | "Assuma o controle do seu futuro patrimonial" | Frase aspiracional do pedido do humano. Aceita no parecer T-0017, item 16 | OK |

## Afirmações retiradas ou ajustadas
| Original (v2) | Motivo | Agora |
|---|---|---|
| "Na nova versão: sincronização com a nuvem criptografada de ponta a ponta" (e na pergunta 6) | Recurso não lançado e com lacuna I4 | Retirada. No lugar, a situação do site no ar (linha 27) |
| "Seus dados, sua chave"; "Privado por padrão" | Sugeriam que só o usuário lê os dados | "No seu aparelho, cifrado por senha"; "Cópia local cifrada com a sua senha" |
| "Saldo anterior transportado para o mês seguinte", no item Meses | O recurso é do módulo de investimentos | Retirada |
| "12 meses lado a lado" | O consolidado é uma tabela, com um mês por linha | "12 meses na mesma visão" |
| "Escolha seu nome de usuário e sua senha", na etapa 2 | A senha é criada no cadastro | Etapas reescritas conforme o app |
| "Esconda os números da tela" | Os campos de edição continuam visíveis | Limitação dita no texto |
| Mockups: checklist, "Aporte em renda fixa · Previsto", "Tipo: Custo variável" e gráfico por moradia e mercado | Mostravam telas que o app não tem | Rótulos reais do app |

## Limitações
- O bundle é código compilado. A leitura confirma que textos e funções existem, não que cada fluxo funciona. Não entrei no app.
- **Ressalva da senha:** o cadastro no site no ar aceita só senhas de 6 a 8 caracteres (SEC-02), e a branch `integracao` mantém esse limite. O destaque "256 bits" está correto sobre a cifra, mas uma senha curta é o ponto fraco. O revisor deve decidir se o destaque continua.
- **Defeitos conhecidos em cartões e parcelas (linha 14):** `TESTE_FUNCIONAL.md` achou na versão nova os defeitos F2 (compra em outro mês troca a lista de cartões), F3 (parcela sem cartão nasce paga) e F4 (cartões novos não aparecem em meses seguintes). `INTEGRACAO.md` diz que esses comportamentos vêm da produção, então [HIPÓTESE] também ocorrem no site no ar. Os recursos existem e a página não promete exatidão, mas o ideal é corrigir antes de divulgar.
- Este mapa não é parecer jurídico.

## Próximos passos
1. Revisão pelo Revisor de Conformidade BR.
2. Preencher a linha 31 com dados do humano e textos validados por advogado.
3. No dia do lançamento da versão nova, rever as linhas 13, 14, 25 e 27.
