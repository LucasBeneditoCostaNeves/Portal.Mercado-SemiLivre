## Why

O frontend do sistema de cupons já está pronto e em produção visual (`coupon.service.ts`, telas `fornecedor/cupons` e `admin/cupons`, campo de cupom no carrinho), mas o backend nunca foi implementado — `POST /coupons` retorna 404 na API. Hoje é literalmente impossível criar um cupom; a funcionalidade é uma casca vazia. Esse gap já estava documentado como pendência no change `sistema-de-cupons` original e foi confirmado ao vivo por um usuário tentando criar um cupom.

## What Changes

- Novo módulo `coupon` na API: tabelas `Coupon` e `CouponUsage`, CRUD de cupons (`POST/GET/PATCH/DELETE /coupons`) e validação (`POST /coupons/validate`).
- Fornecedores só criam/editam cupons com escopo `seller` (todos os próprios produtos) ou `product` (produto específico, desde que o produto seja deles); nunca escopo `global`.
- Admins criam cupons com qualquer escopo, incluindo `global` (toda a plataforma) e `product` para produto de qualquer fornecedor.
- `createdById`/`sellerId`/`createdByRole` do cupom são sempre derivados do usuário autenticado no servidor — nunca confiados do corpo da requisição, mesmo que o frontend já os envie (mesmo padrão de ownership já aplicado em produtos nesta base).
- Hierarquia de prioridade na validação: cupom de escopo mais específico (`product` > `seller` > `global`) vence quando mais de um cupom seria aplicável; apenas um cupom por carrinho.
- `POST /coupons/validate` verifica: cupom ativo, dentro da janela `startsAt`/`expiresAt`, limite de uso total e por usuário não excedido, valor mínimo do pedido, e retorna o desconto calculado (respeitando `maxDiscountValue` quando percentual).
- Registro de uso (`CouponUsage`) só é gravado quando o pedido é efetivamente concluído — não na validação. **Isso exige um ponto de integração novo**: hoje `createCheckoutSession` não recebe nenhum dado de cupom; será preciso adicionar `couponCode` opcional ao payload de checkout e persistir o desconto aplicado no pedido.

## Capabilities

### New Capabilities

- `coupon-management`: CRUD de cupons para admins e fornecedores, com escopos `global`, `seller` e `product`, ownership por role, limites de uso e janela de validade
- `coupon-cart-validation`: validação de cupom (`POST /coupons/validate`) com hierarquia de prioridade, limites e cálculo de desconto
- `coupon-order-usage`: registro de uso do cupom (`CouponUsage`) ao concluir um pedido, vinculado ao fluxo de checkout existente

### Modified Capabilities

- Nenhuma capability do Portal muda de requisito (o frontend já existe e já está correto); o impacto no Portal é limitado a **um único payload novo** (`couponCode` no checkout), descrito em Impact.

## Impact

- **API** (`Mercado-SemiLivre.api`): novo módulo `coupon` (padrão leve `.service.ts` + Prisma direto, mesmo usado em `favorites`/`productQuestion`); novas tabelas `Coupon` e `CouponUsage`; nova migration.
- **Portal** (`Portal.Mercado-SemiLivre`): nenhuma tela nova — `coupon.service.ts` e as telas de fornecedor/admin já chamam os endpoints certos. Único ajuste: `createCheckoutSession`/`OrderModule` precisam aceitar e repassar `couponCode` para a API gravar o `CouponUsage` na conclusão do pedido.
- **Sem impacto** no change `area-do-fornecedor` recém-implementado — módulos independentes, só compartilham o padrão de guards (`SellerProfileGuard`/`AdminProfileGuard`) já existente.
