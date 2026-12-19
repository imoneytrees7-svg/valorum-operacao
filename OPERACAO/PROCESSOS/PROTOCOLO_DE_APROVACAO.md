# Protocolo de aprovação

## Dois tipos de aprovação
| Tipo | Quem | Como | Onde fica |
|---|---|---|---|
| **Revisão de qualidade** | Agente revisor (outro departamento) | Parecer na tarefa + `tarefa estado T-x APROVADO --por "<revisor>"` | Arquivo da tarefa + `GESTAO/LOG.jsonl` |
| **Aprovação humana** | Somente o humano | `node OPERACAO/ops.mjs aprovar A-xxxx` no terminal dele, digitando `APROVO` | `GESTAO/APROVACOES/REGISTRO.jsonl` |

Aprovação de revisão **nunca** substitui aprovação humana.

## O que exige aprovação humana
Publicar campanhas ou materiais comerciais · gastar/investir/alterar orçamento · contratar, comprar, assinar, criar contas · deploy ou alteração em produção · acessar/compartilhar dados sensíveis · decisões com consequência jurídica · enviar mensagens a terceiros · seguir com um produto após a validação (F02→F03) · ativar o departamento de Tráfego.

Cada aprovação vale **somente para a ação descrita no pedido**. Aprovar pesquisa ≠ aprovar publicação. Aprovar produto ≠ autorizar anúncio.

## Passo a passo
1. A Diretoria cria o pedido:
   `node OPERACAO/ops.mjs aprovacao pedir --acao "Publicar página de vendas do PRODUTO_001 em <domínio>" --tarefa T-0012 --escopo bash`
   (ou, para tarefa marcada com `--aprovacao-humana`, `tarefa estado T-x AGUARDANDO_APROVACAO --acao ".." --escopo ..`)
2. A Diretoria avisa o humano no chat, com o ID, o que será feito, custos e riscos — e **para**.
3. O humano decide **no próprio terminal**:
   `node OPERACAO/ops.mjs aprovar A-0003` (validade padrão 24 h; `--validade 72` para mudar) ou `node OPERACAO/ops.mjs reprovar A-0003 --nota "motivo"`
4. A Diretoria confere: `node OPERACAO/ops.mjs aprovacao status A-0003` (código de saída 0 = aprovado e válido).
5. Executa **somente** a ação aprovada. Comandos externos levam a marca `APROVACAO=A-0003` (ex.: `APROVACAO=A-0003 git push`); ferramentas MCP só passam se o escopo aprovado for o nome exato da ferramenta.

## Escopo técnico
- `nenhum` — só registro de decisão (ex.: seguir com o produto).
- `bash` — libera comandos externos marcados com `APROVACAO=A-xxxx`.
- `mcp__<servidor>__<ferramenta>` — libera essa ferramenta MCP enquanto a aprovação for válida.

## Garantias técnicas (implementadas)
- Hook `.claude/hooks/guardiao.mjs` (PreToolUse, vale para subagentes) bloqueia: escrita no `REGISTRO.jsonl`, nas regras, nos hooks e nas configurações; o comando `ops.mjs aprovar/reprovar`; comandos externos (git push, deploy, npm publish, curl/HTTP de escrita, scp/rsync, envio de e-mail, instalações) sem aprovação válida; ferramentas MCP de envio/publicação/anúncio/pagamento sem aprovação válida. Cada bloqueio é registrado em `GESTAO/BLOQUEIOS.jsonl`.
- `ops.mjs aprovar` exige terminal interativo e a digitação de `APROVO`; o terminal do Claude não é interativo, então o comando falha mesmo se o hook fosse contornado.
- `ops.mjs` recusa concluir tarefa com aprovação humana pendente.

## Limites conhecidos
- O hook reconhece padrões de comando; uma ação externa por uma via não prevista (ex.: script próprio que faz requisição HTTP, ou envio de formulário pelo navegador) não é detectada automaticamente. Por isso a regra §4 continua valendo independentemente do bloqueio técnico.
- O humano com acesso ao repositório pode editar qualquer arquivo — o registro é uma trilha de auditoria, não um cofre.
