## Context

O conceito de "fornecedor" hoje não existe de forma consistente em nenhuma das duas camadas:

- **API** (`Mercado-SemiLivre.api`): o JWT emitido no login só carrega `{ sub, email, name, createdAt, profileId }`. Não há `role` nem `sellerId`. O único guard de autorização por perfil existente é o `AdminProfileGuard`, que compara `profileId` com `ADMIN_PROFILE_ID`. Não existe um profile de fornecedor seedado, nem guard equivalente, nem checagem de ownership em `ProductController`/`ProductVariationController` — qualquer usuário autenticado pode criar ou editar produto de qualquer `seller_user_id`.
- **Portal**: `(fornecedor)/layout.tsx` decodifica o JWT e checa `payload?.role !== 'seller'`, redirecionando para `/` caso contrário — mas como a API nunca emite `role`, essa checagem hoje é sempre verdadeira (todo usuário autenticado é bloqueado). O mesmo padrão quebrado existe em `(admin)/layout.tsx`. Além disso, `fornecedor/cupons/actions.ts` já lê `payload?.sellerId` do JWT para escopar cupons ao vendedor — campo que também nunca é emitido.

Este design cobre como fechar essas duas lacunas de forma consistente, e como construir CRUD de produto e Q&A de produto sobre essa base corrigida. É um change cross-repo (Portal + API) com mudança de contrato de autenticação, por isso justifica um design doc antes da implementação.

## Goals / Non-Goals

**Goals:**
- Definir um modelo de autorização de fornecedor real e consistente entre API e Portal, sem depender de campos que a API nunca emite.
- Definir como o CRUD de produto aplica ownership de forma centralizada (não espalhada em cada endpoint).
- Definir o modelo mínimo de dados e endpoints para perguntas públicas de produto.
- Manter fornecedor e admin usando o mesmo vocabulário visual do storefront (`DESIGN.md`), sem introduzir um layout "admin/dashboard".

**Non-Goals:**
- Fluxo de upgrade de uma conta cliente existente para fornecedor (onboarding é só via `/vender`, criando conta nova ou logando com conta já-fornecedora, por decisão de produto).
- Moderação de anúncios (fila de aprovação) — decisão de produto foi publicar imediatamente.
- Notificação em tempo real de nova pergunta para o fornecedor (fica para a feature de "Notificações" já listada no backlog).
- Denúncia/moderação de conteúdo de perguntas.

## Decisions

**D1 — Identidade de fornecedor é o `sub` (user id) do JWT, não um claim `sellerId` separado.**
No modelo de dados, `Product.seller_user_id` já referencia `User.id` diretamente — não existe uma entidade "Seller" distinta de "User". Introduzir um claim `sellerId` no JWT seria redundante e criaria uma segunda fonte de verdade para a mesma informação. Toda a lógica de ownership (produtos, perguntas, e a correção de `fornecedor/cupons/actions.ts`) usa `payload.sub`.
_Alternativa considerada_: manter/adicionar `sellerId` no JWT como o frontend hoje assume. Rejeitada por duplicar `sub` sem necessidade e por exigir uma migração de payload maior do que o necessário.

**D2 — Profile de fornecedor via seed + `SELLER_PROFILE_ID`, mesmo padrão do `ADMIN_PROFILE_ID`.**
Reaproveita o padrão já validado (`AdminProfileGuard`) em vez de introduzir um enum `role` novo no `User`. Minimiza o diff e mantém os dois perfis privilegiados (admin, fornecedor) com o mesmo mecanismo.
_Alternativa considerada_: campo `role` enum em `User`. Rejeitada por exigir migration em `User` e por divergir do padrão já existente para admin, criando dois mecanismos de autorização em paralelo.

**D3 — `SellerProfileGuard` fail-secure, espelhando `AdminProfileGuard`.**
Se `SELLER_PROFILE_ID` não estiver configurado, o guard nega por padrão. Mesma postura de segurança do guard de admin já documentado em `openspec/specs` da API.

**D4 — Ownership de produto validado no use case, não só no guard/controller.**
Seguindo Clean Architecture (`AGENTS.md`: lógica de negócio em use cases), a checagem "este produto pertence a este fornecedor?" fica no `UpdateProductUseCase`/`DeleteProductUseCase`/`AnswerProductQuestionUseCase`, não espalhada em múltiplos controllers. O guard resolve "é fornecedor?"; o use case resolve "é dono deste recurso?".

**D5 — `/vender` reaproveita o fluxo de cadastro/login existente, parametrizando o profile.**
Em vez de construir uma stack de autenticação paralela, `/vender` reusa os mesmos componentes/actions de `/cadastro` e `/login`, passando `SELLER_PROFILE_ID` em vez de `USER_PROFILE_ID` na chamada de registro. Minimiza duplicação (`DRY`) e mantém um único `authService`.

**D6 — `GET /product/:id/questions` aceita autenticação opcional para incluir a pergunta pendente do próprio autor.**
A rota é pública (retorna perguntas respondidas para qualquer visitante), mas se houver um JWT válido na requisição, a resposta também inclui as perguntas pendentes feitas por esse usuário — assim o autor continua vendo sua própria pergunta "aguardando resposta" mesmo depois de recarregar a página, sem expor perguntas pendentes de terceiros.
_Alternativa considerada_: exibir a pergunta recém-enviada só de forma otimista no client (sem persistir a visibilidade após reload). Rejeitada por contradizer o requisito de spec de que o autor sempre veja sua própria pergunta.

**D7 — Sem fila de moderação (confirmado com o usuário).**
Produto entra com `status: true` e fica visível imediatamente. Trade-off aceito conscientemente — ver Risks.

**D8 — Telas de fornecedor reaproveitam os componentes do storefront.**
`fornecedor/produtos` e `fornecedor/solicitacoes` seguem exatamente o padrão visual já usado em `fornecedor/cupons` (mesmos cards, botões, badges, `rounded-xl`, flat-at-rest). Nenhum componente novo de "tabela admin" é introduzido.

## Risks / Trade-offs

- **[Risco] `POST /users` (cadastro público) aceita `profileId` vindo do corpo da requisição, controlado pelo client.** Hoje isso já é verdade para o cadastro padrão; com um profile de fornecedor valioso (concede poder de criar produtos reais na loja), o incentivo a abusar disso aumenta — qualquer chamada direta à API (fora do fluxo `/vender`) pode se autoatribuir `profileId` de fornecedor. → **Mitigação recomendada**: a API deve validar, no `CreateUserUseCase`, que o `profileId` recebido em cadastro público pertence a uma allow-list de profiles autoatribuíveis (cliente, fornecedor), nunca admin. Isso deveria ser corrigido independente deste change, mas fica mais urgente com ele.
- **[Risco] BREAKING change no contrato de JWT assumido pelo frontend.** Qualquer código que hoje leia `payload?.role` ou `payload?.sellerId` (identificados: `(fornecedor)/layout.tsx`, `(admin)/layout.tsx`, `fornecedor/cupons/actions.ts`) precisa ser migrado para `profileId`/`sub` na mesma leva, senão fica inconsistente. → **Mitigação**: tasks.md inclui a correção desses três pontos explicitamente, não só os novos.
- **[Risco] Publicação sem moderação permite anúncio impróprio ficar ao vivo imediatamente.** → **Mitigação**: aceito como trade-off de v1 por decisão do usuário; "Moderação de anúncios" já é item de backlog do admin em `docs/ideias-features.md` para uma v2.
- **[Trade-off] `DELETE` de produto/variação pode não existir ainda na API** (`ProductController` hoje só tem `POST`/`GET`/`PATCH`). Este change precisa adicionar o endpoint de exclusão (ou usar `PATCH` com `status: false` para "desativar" e um `DELETE` novo só para exclusão definitiva).

## Migration Plan

1. API: rodar seed do profile de fornecedor e configurar `SELLER_PROFILE_ID` em todos os ambientes (dev, staging, produção) antes de habilitar qualquer guard que dependa dela.
2. API: deploy do `SellerProfileGuard`, ownership em produto, e módulo de perguntas — não há dado existente de fornecedor para migrar (feature nova).
3. Portal: deploy das correções de `(fornecedor)/layout.tsx`, `(admin)/layout.tsx` e `fornecedor/cupons/actions.ts` para o novo contrato (`profileId`/`sub`), junto com as novas telas — o gate atual já bloqueia 100% dos acessos, então não há regressão possível em produção, apenas destravamento.
4. Rollback: como não há dado migrado, rollback é reverter o deploy de cada repo independentemente; nenhuma migration de banco precisa ser revertida além do seed do novo profile (idempotente).

## Open Questions

- Deve haver algum limite de perguntas por produto/por usuário (rate limiting) para evitar spam? Não definido — sugestão: tratar como hardening posterior, fora do escopo inicial.
- O `CreateUserUseCase` deve ganhar a allow-list de profiles autoatribuíveis (Risco acima) como parte deste change ou como um change de segurança separado? Recomendo change separado, dado que afeta o cadastro padrão de cliente também, não só fornecedor — mas deve ser sinalizado ao time.
