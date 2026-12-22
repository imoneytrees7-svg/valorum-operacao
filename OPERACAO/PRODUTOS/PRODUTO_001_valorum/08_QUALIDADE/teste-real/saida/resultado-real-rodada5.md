# Teste com servidor real

2026-12-22T01:22:45.837Z · 12 OK, 1 falharam, 0 não executados

- OK — Primeiro login cria a chave e mostra o código de recuperação
- OK — Dados do site atual foram migrados: aparecem e ficam cifrados na nuvem: 1 registro(s) sem cifra migrados, MigracaoTeste visível
- OK — Registrar receita e despesa e sincronizar
- OK — Na nuvem, todos os registros estão cifrados: 1 registros
- OK — Segundo aparelho entra com a mesma senha e vê os dados
- OK — Despesa feita no segundo aparelho chega ao primeiro
- OK — Sem internet: guarda no aparelho e envia ao voltar
- OK — Edição ao mesmo tempo vira conflito e nada se perde calado
- OK — Sair e entrar de novo mantém os dados
- FALHOU — Cotações da B3 respondem: resposta 503 em 13.4 s; tela: B3 indisponível no momento.
- OK — Nada legível saiu do aparelho: 8 envios
- OK — Nenhuma chamada fora da lista permitida
- OK — Sem erro de JavaScript

## Respostas do servidor
- POST /auth/v1/token 200: 3
- GET /auth/v1/user 200: 16
- GET /rest/v1/valorum_profiles 200: 3
- GET /rest/v1/valorum_documents 200: 102
- PUT /auth/v1/user 200: 2
- PATCH /rest/v1/valorum_documents 200: 5
- POST /functions/v1/valorum-b3 503: 1

## Chamadas bloqueadas
- nenhuma
