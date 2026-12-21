# Teste com servidor real

2026-12-21T23:17:23.979Z · 1 OK, 1 falharam, 10 não executados

- OK — Login com a chave já existente
- FALHOU — Registrar receita e despesa e sincronizar: locator.waitFor: Timeout 15000ms exceeded.
- NAO EXECUTADO — Na nuvem, todos os registros estão cifrados
- NAO EXECUTADO — Segundo aparelho entra com a mesma senha e vê os dados
- NAO EXECUTADO — Despesa feita no segundo aparelho chega ao primeiro
- NAO EXECUTADO — Sem internet: guarda no aparelho e envia ao voltar
- NAO EXECUTADO — Edição ao mesmo tempo vira conflito e nada se perde calado
- NAO EXECUTADO — Sair e entrar de novo mantém os dados
- NAO EXECUTADO — Cotações da B3 respondem
- NAO EXECUTADO — Nada legível saiu do aparelho
- NAO EXECUTADO — Nenhuma chamada fora da lista permitida
- NAO EXECUTADO — Sem erro de JavaScript

## Respostas do servidor
- POST /auth/v1/token 200: 1
- GET /auth/v1/user 200: 2
- GET /rest/v1/valorum_profiles 200: 1
- GET /rest/v1/valorum_documents 200: 8

## Chamadas bloqueadas
- nenhuma
