---
name: novo-produto
description: Abre um novo projeto de produto digital na operação — cria a pasta PRODUTOS/PRODUTO_NNN, registra a oportunidade e monta as tarefas das fases F01 (Descoberta) e F02 (Validação) com responsáveis e revisores. Use quando o usuário quiser começar um produto, investigar um nicho ou tema.
---

# Novo produto

Argumento: tema, nicho ou ideia (ex.: "planilhas de finanças para casais").

1. Siga a seção 1 de `/operacao` (regras, estado, `rotina status`, `retomar`).
2. **Regra WIP = 1:** verifique se já existe produto `EM_ANDAMENTO`. Se existir, **não** crie outro produto (registre em `OPORTUNIDADES.md`). Um segundo produto em paralelo só é aceito com aprovação humana registrada (`--permitir-paralelo A-xxxx`). Se não houver produto ativo, apresente o Top 3 do ranking e peça aprovação humana antes de iniciar.
3. Defina um slug curto (`a-z0-9-`) e rode `node OPERACAO/ops.mjs novo-produto <slug> "<título provisório>"`.
3. Registre a linha em `OPERACAO/DEPARTAMENTOS/PESQUISA/OPORTUNIDADES.md` (`| O-xxx | data | tema | (a pesquisar) | EM VALIDAÇÃO | PRODUTO_NNN |`).
4. Crie as tarefas:
   - F01: responsável **Pesquisador de Tendências**, revisor **Verificador de Realidade**, entregável `OPERACAO/PRODUTOS/<P>/01_PESQUISA/RELATORIO_DE_OPORTUNIDADES.md` (modelo `TEMPLATES/PESQUISA_DE_MERCADO.md`).
   - F01 (paralela, opcional): **Sintetizador de Feedback** → `01_PESQUISA/VOZ_DO_CONSUMIDOR.md`, revisor **Verificador de Realidade**.
   - F02: responsável **Pesquisador de Tendências**, revisor **Gerente de Produto**, entregável `02_VALIDACAO/VALIDACAO.md`, `--depende-de` as tarefas F01, `--aprovacao-humana` (seguir para F03 é decisão do humano).
5. Execute pelo ciclo de `/operacao` seção 3.
6. Ao final de F02, apresente ao humano a recomendação (SEGUIR/AJUSTAR/DESCARTAR) com evidências, o pedido de aprovação e **pare**.
