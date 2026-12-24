# Preparação da publicação da página de vendas v4 (T-0050)

Em 24/12/2026 o titular aprovou o visual da v4 (T-0049) e escreveu: "Aprovo, pode preparar a publicação".

**Situação:** o pacote está pronto e testado. **Nada foi publicado.** Publicar depende do pedido de aprovação e de o titular rodar o script de publicação no terminal dele.

## Pacote
`C:\Users\User\Documents\VALORUM\publicar\site-ecb8615-v4`

| Parte | Origem | Em relação ao que está no ar (site-ecb8615-v2) |
|---|---|---|
| Página de vendas (`/`) | `06_MARKETING/landing-v4/index.html` | Muda: movimentação nova e seções alternando azul e branco. Textos, links e informações legais iguais |
| `/lenis.min.js` | `06_MARKETING/landing-v4/lenis.min.js` (Lenis 1.3.32, MIT) | Novo. Servido pelo próprio site |
| App (`/login`) | worktree `candidata`, commit 0a55b3d, com código idêntico ao ecb8615 (`git diff ecb8615 HEAD` vazio) | Igual: `login.html`, a lista de `assets/` e `config.json` são idênticos aos do pacote no ar |
| Política (`/privacidade`) | `06_MARKETING/landing/privacidade.html` | Igual |
| Regras de segurança e cabeçalhos | `config.json` | Iguais. A página de vendas já permitia scripts do próprio site |

Montado com:
`node 09_LANCAMENTO/montar-site.mjs <candidata> <saída> 06_MARKETING/landing-v4`

O `montar-site.mjs` passou a aceitar a pasta da página de vendas; sem ela, continua usando `06_MARKETING/landing`. Ele também copia para a raiz do site os scripts locais da página.

## Conferências
1. **Teste do site** (`teste-site.mjs`): **13 de 13 OK**.
   - Incluída uma verificação nova: a rolagem suave carrega do próprio site.
   - As demais continuam: links para /login, convite e confirmação de e-mail na raiz, política, 404, app sem internet, nenhum bloqueio da regra de segurança e nenhum acesso externo além de cdnjs e Google Fonts.
2. **Celular e tablet** (390×844 e 768×1024), percorrendo a página inteira:
   - nada passa da largura da tela;
   - nenhum erro de script;
   - as cores alternam;
   - o rodapé legal aparece inteiro.
3. **Parecer T-0049, achado 1** (contraste do rótulo "Exemplo ilustrativo" na seção azul): corrigido antes de montar o pacote.

## Como publicar (o titular, depois de aprovar o pedido)
Com o pedido aprovado, rode no seu terminal:

    node OPERACAO/PRODUTOS/PRODUTO_001_valorum/09_LANCAMENTO/publicar.mjs

ou dê dois cliques em `09_LANCAMENTO/publicar.cmd`.

O script segue estes passos:
1. Confere se o pedido está aprovado e se o pacote é o autorizado.
2. Pergunta se as tabelas do banco foram exportadas.
3. Faz o login na Vercel.
4. Gera uma prévia.
5. Só põe no ar depois que você digitar PUBLICAR.

Se for preciso voltar à versão anterior, o pacote `site-ecb8615-v2` continua guardado. Republicá-lo pede um novo pedido de aprovação, porque a validade do A-0009 acabou.
