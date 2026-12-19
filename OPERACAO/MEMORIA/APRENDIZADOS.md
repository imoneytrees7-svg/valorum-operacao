# Aprendizados

> O que funcionou e o que não funcionou, com evidência. Consultar antes de iniciar tarefas.
> Formato: data · contexto (produto/tarefa) · aprendizado · evidência · tipo [DADO OBSERVADO]/[HIPÓTESE]/[RESULTADO COMPROVADO]

- 19/12/2026 · T-0001 · O revisor que reabre as fontes encontra erros que o executor não vê: 2 células marcadas como dado observado não estavam na fonte (Lastlink "sem área de membros", Hotmart "12x"). · Evidência: parecer rodada 1 de T-0001 · [RESULTADO COMPROVADO]
  → Ao escrever briefings de revisão, exigir que o revisor reabra pelo menos 3 fontes citadas.
- 19/12/2026 · T-0002 · Contagem automática por padrão de texto (linhas com "→") deu 6; o revisor contou 27 pares em tabela. · Evidência: parecer de T-0002 · [RESULTADO COMPROVADO]
  → A Diretoria não deve tirar conclusões sobre um entregável por heurística de texto; abrir o arquivo ou delegar a contagem ao revisor.
- 19/12/2026 · T-0002 · O site do CONAR recusou acesso automatizado (HTTP 429). · [DADO OBSERVADO]
  → Referências ao Código CONAR exigem conferência humana ou nova tentativa; manter como [HIPÓTESE] até lá. **Reconfirmado em T-0004** (mais 2 tentativas, HTTP 429): o acesso automatizado ao CONAR não é viável; conferência deve ser humana.
- 19/12/2026 · T-0004 · O executor corrigiu o rótulo de um critério escrito pela Diretoria (LGPD art. 8º §4º = finalidade determinada; destaque do consentimento = art. 8º §1º e art. 9º §3º), e o revisor confirmou na lei. · Evidência: pareceres de T-0004 · [RESULTADO COMPROVADO]
  → Ao escrever critérios jurídicos, a Diretoria descreve o objetivo ("consentimento específico e destacado") e deixa a citação exata para o agente conferir na fonte.
- 19/12/2026 · T-0005 · Recalcular por script com tipo decimal e arredondar só na exibição encontrou 2 erros de centavo que passaram despercebidos na v1 (R$ 14,83→14,82; R$ 1,36→1,37). · [RESULTADO COMPROVADO]
  → Padrão para qualquer entregável numérico: cálculo por script, sem arredondamento intermediário, e revisor recalcula de forma independente.
- 19/12/2026 · Plataformas · Taxas confirmadas em páginas oficiais: Ticto e Lastlink 6,99% + R$ 2,49; Kiwify 8,99% + R$ 2,49; Hotmart 9,9% + R$ 2,49 (todas sem mensalidade). · Fonte: OPERACAO/DEPARTAMENTOS/COMERCIAL/PLATAFORMAS_DE_CHECKOUT.md · [DADO OBSERVADO] — reconferir antes de usar (taxas mudam).
- 19/12/2026 · PRODUTO_001_valorum (T-0006 e T-0007) · Na rodada 1, a reabertura direta das fontes pelo `Verificador de Realidade` pegou erros que mudam posicionamento: `Mobills Free R$ 0` + integração no anual `R$ 99,90`, atribuição trocada `Organizze` vs `Minhas Economias`, citação truncada omitindo `"Até que tenhamos o open banking,"` e base incorreta dos `16%`. · Evidência: pareceres arquivados de `T-0006` e `T-0007` · [RESULTADO COMPROVADO]
  → Nunca aceitar pesquisa ou citação sem reabertura direta das fontes primárias pelo revisor.
- 19/12/2026 · PRODUTO_001_valorum (T-0008 e T-0009) · A leitura direta do código encontrou conflito crítico entre copy pretendida e arquitetura real: `src/offline/sync.ts:11,15,33` envia `payload` em JSON legível ao Supabase, invalidando a promessa `"nem nós vemos seus números"`. · Evidência: `BASE_TECNICA.md` e `AUDITORIA_SEGURANCA.md` (`SEC-01`) · [RESULTADO COMPROVADO]
  → Sempre auditar o fluxo de dados (local × nuvem) antes de aprovar qualquer argumento de privacidade em Marketing.
