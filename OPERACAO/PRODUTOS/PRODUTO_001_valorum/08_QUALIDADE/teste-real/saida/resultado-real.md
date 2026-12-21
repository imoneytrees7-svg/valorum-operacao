# Teste com servidor real

2026-12-21T23:21:28.669Z · 11 OK, 1 falharam, 0 não executados

- OK — Login com a chave já existente
- OK — Registrar receita e despesa e sincronizar
- OK — Na nuvem, todos os registros estão cifrados: 1 registros
- OK — Segundo aparelho entra com a mesma senha e vê os dados
- OK — Despesa feita no segundo aparelho chega ao primeiro
- OK — Sem internet: guarda no aparelho e envia ao voltar
- OK — Edição ao mesmo tempo vira conflito e nada se perde calado
- OK — Sair e entrar de novo mantém os dados
- FALHOU — Cotações da B3 respondem: resposta 503 em 5.7 s; tela: B3 indisponível no momento.
- OK — Nada legível saiu do aparelho: 5 envios
- OK — Nenhuma chamada fora da lista permitida
- OK — Sem erro de JavaScript

## Respostas do servidor
- POST /auth/v1/token 200: 3
- GET /auth/v1/user 200: 14
- GET /rest/v1/valorum_profiles 200: 3
- GET /rest/v1/valorum_documents 200: 93
- PATCH /rest/v1/valorum_documents 200: 4
- POST /functions/v1/valorum-b3 503: 1

## Chamadas bloqueadas
- nenhuma
