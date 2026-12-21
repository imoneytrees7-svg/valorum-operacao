# Teste com servidor real

2026-12-21T23:08:50.604Z · 11 OK, 1 falharam, 0 não executados

- OK — Primeiro login cria a chave e mostra o código de recuperação
- OK — Registrar receita e despesa e sincronizar
- OK — Na nuvem, todos os registros estão cifrados: 1 registros
- OK — Segundo aparelho entra com a mesma senha e vê os dados
- OK — Despesa feita no segundo aparelho chega ao primeiro
- OK — Sem internet: guarda no aparelho e envia ao voltar
- OK — Edição ao mesmo tempo vira conflito e nada se perde calado
- OK — Sair e entrar de novo mantém os dados
- FALHOU — Cotações da B3 respondem: page.waitForResponse: Timeout 30000ms exceeded while waiting for event "response"
- OK — Nada legível saiu do aparelho: 7 envios
- OK — Nenhuma chamada fora da lista permitida
- OK — Sem erro de JavaScript

## Respostas do servidor
- POST /auth/v1/token 200: 3
- GET /auth/v1/user 200: 15
- GET /rest/v1/valorum_profiles 200: 3
- GET /rest/v1/valorum_documents 200: 94
- PUT /auth/v1/user 200: 2
- POST /rest/v1/valorum_documents 201: 1
- PATCH /rest/v1/valorum_documents 200: 3
- POST /functions/v1/valorum-b3 net::ERR_ABORTED: 1

## Chamadas bloqueadas
- nenhuma
