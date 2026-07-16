## Context

O portal já possui `cart.service.ts`, `cart-page`, e tipos em `src/types/cart.ts`. A API backend (`Mercado-SemiLivre.api`) é consumida via `src/lib/http-client.ts` usando fetch nativo. A autenticação é gerenciada por `src/lib/session.ts`. Não há nenhum mecanismo de desconto hoje — o preço exibido no carrinho é o preço bruto da variação.

O painel de fornecedor e o painel admin ainda não existem no portal; a gestão de cupons será as primeiras páginas desses painéis.

## Goals / Non-Goals

**Goals:**
- Novo service `coupon.service.ts` para CRUD e validação de cupons
- Novos types `Coupon`, `CouponScope`, `CouponValidateRequest`, `CouponValidateResponse`
- Campo de cupom no carrinho com feedback de erro/sucesso e desconto pré-visualizado
- Server Actions para aplicar e remover cupom do carrinho
- Página de gestão de cupons para fornecedor (`/fornecedor/cupons`)
- Página de gestão de cupons para admin (`/admin/cupons`)
- Hierarquia de prioridade aplicada pelo backend; o portal apenas exibe o resultado

**Non-Goals:**
- Acúmulo de múltiplos cupons por carrinho (v1)
- Badge "CUPOM DISPONÍVEL" no ProductCard (v2)
- Notificações push/email para compradores
- Lógica de prioridade no frontend — o backend retorna o desconto já calculado

## Decisions

### 1. Cupom armazenado em cookie de sessão do carrinho

**Decisão:** O cupom aplicado é salvo no mesmo cookie/state do carrinho (lado do cliente ou server session), não em banco por sessão.

**Rationale:** O carrinho atual não persiste no backend — é estado local. Manter o cupom junto ao carrinho evita inconsistência. A validação definitiva ocorre no checkout, onde o backend confirma elegibilidade antes de registrar o uso.

**Alternativa descartada:** Salvar `pending_coupon_id` em banco por sessão exigiria infraestrutura de sessão server-side que ainda não existe.

### 2. Validação via Server Action, não Route Handler

**Decisão:** `actions.ts` do carrinho ganha `applyCouponAction` e `removeCouponAction` como Server Actions.

**Rationale:** Consistente com o padrão já usado em `src/app/(home)/carrinho/actions.ts`. Evita criar API route para dado que só o próprio app consome.

### 3. Estado do cupom em `useCart` / context

**Decisão:** O estado `appliedCoupon` (código + valor descontado) vive no mesmo contexto/hook que gerencia o carrinho.

**Rationale:** Desconto e itens precisam ser calculados juntos para exibir o total correto. Separar em contextos distintos criaria prop-drilling ou sincronização frágil.

### 4. Painel de fornecedor e admin como route groups separados

**Decisão:** `src/app/(fornecedor)/` e `src/app/(admin)/` como route groups, com layout próprio e guard de role.

**Rationale:** Isola as rotas protegidas por role sem poluir o layout público. Escalável para adicionar outras páginas de painel no futuro.

### 5. Types da API de cupons em `src/types/coupon.ts`

**Decisão:** Novo arquivo dedicado, não expandir `cart.ts`.

**Rationale:** Cupom é um domínio próprio que será usado em carrinho, painel de fornecedor e painel admin. Manter separado evita acoplamento desnecessário.

## Risks / Trade-offs

- **Race condition em `used_count`**: incremento não-atômico pode permitir uso além do limite. → Mitigação: backend deve usar transação com `SELECT FOR UPDATE` ou incremento atômico; o portal apenas exibe erro retornado pela API.
- **Cupom expirado entre pré-visualização e checkout**: o usuário vê desconto mas ao finalizar o cupom já expirou. → Mitigação: validação final obrigatória no checkout; exibir aviso de que o desconto será confirmado ao finalizar.
- **Painel de fornecedor/admin sem autenticação de role no frontend**: redirecionamento incorreto expõe UI. → Mitigação: middleware Next.js verifica role no token de sessão antes de renderizar as rotas `(fornecedor)` e `(admin)`.
- **API de cupons ainda não existe**: o portal será implementado contra mocks/contratos, com integração real quando a API estiver pronta. → Usar `mock-coupons.ts` pattern consistente com `mock-products.ts`.

## Open Questions

- A API de cupons já tem endpoints definidos ou o portal precisa definir o contrato primeiro?
- O campo `seller_id` na sessão autenticada é acessível via `getSession()` para pré-filtrar cupons do fornecedor?
- O checkout atual (stripe-checkout-integration) já tem payload definido? O campo `couponCode` precisa ser adicionado coordenadamente.
