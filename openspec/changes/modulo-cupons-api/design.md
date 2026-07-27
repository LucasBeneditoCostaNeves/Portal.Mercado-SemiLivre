## Context

O frontend (`coupon.service.ts`, `src/types/coupon.ts`, telas `fornecedor/cupons` e `admin/cupons`, `CouponField` no carrinho) já define o contrato completo esperado da API — isso não é uma tela nova, é fechar um backend que nunca existiu atrás de uma tela já pronta. O contrato do frontend é a fonte da verdade para os nomes de campo; a API deve se adequar a ele, não o contrário.

A base já tem dois padrões de módulo coexistindo (visto ao implementar `area-do-fornecedor`): Clean Architecture pesado (entidade + use case + repository, usado em `product`) e um padrão leve (`.service.ts` com Prisma direto + exceptions nativas do Nest, usado em `favorites`, `cart`, `productQuestion`). Cupom é um domínio de complexidade média (regras de prioridade e limites, mas sem necessidade de trocar de implementação de banco) — o padrão leve é suficiente e mais rápido de entregar.

## Goals / Non-Goals

**Goals:**
- Fechar o contrato exato que o frontend já espera (`Coupon`, `CouponValidateRequest/Response`, `CouponUsage` em `src/types/coupon.ts`), sem exigir nenhuma mudança de tela.
- Ownership real: fornecedor nunca cria cupom `global` nem cupom em produto de outro fornecedor; `createdById`/`sellerId` sempre vêm do usuário autenticado, nunca do body.
- Prioridade determinística entre cupons aplicáveis (`product` > `seller` > `global`).
- Registrar uso (`CouponUsage`) apenas quando o pedido é de fato criado/pago, não na validação (que é só uma prévia).

**Non-Goals:**
- Múltiplos cupons por carrinho (v1 do frontend já assume um só — `CouponField`/`cart-summary.tsx` só guardam um `AppliedCoupon`).
- Cupons automáticos/sem código (tipo "desconto progressivo"). Fora do escopo definido pelo frontend existente.
- Reescrever telas do Portal — só o payload de checkout ganha um campo novo (ver Decisions).

## Decisions

**D1 — Padrão leve (`.service.ts` + Prisma direto), não Clean Architecture pesado.**
Consistente com o precedente já estabelecido em `favorites`/`cart`/`productQuestion` nesta mesma base para domínios que não exigem troca de implementação de persistência. Reduz tempo de entrega sem violar nenhuma convenção real do projeto (as duas abordagens já coexistem).

**D2 — Ownership e escopo aplicados no service, guard só resolve "é fornecedor/admin?".**
`SellerProfileGuard` (já existe, criado em `area-do-fornecedor`) autoriza fornecedores; `AdminProfileGuard` (já existe) autoriza admins. A regra "fornecedor não pode criar escopo global" e "fornecedor só cria cupom `product` em produto próprio" é responsabilidade do `CouponService`, não do guard — mesma separação já usada em `ProductForbiddenError`/ownership de produto.

**D3 — `createdById`, `createdByRole` e `sellerId` (quando escopo `seller`) nunca vêm do body.**
O `CreateCouponBodyDto` aceita esses campos por compatibilidade com o payload que o frontend já envia (evita quebrar `parseFormData` no Portal), mas o `CouponController` os ignora e monta esses três campos a partir do `CurrentUser` + do guard que autorizou a rota (`/coupons` para fornecedor vs `/admin/coupons`... — ver D4). Mesmo padrão de "ignorar client input para campos de posse" já aplicado em `CreateProductUseCase`.

**D4 — Uma única rota `/coupons`, não `/coupons` + `/admin/coupons` separadas.**
O frontend já chama `/coupons` tanto do painel de fornecedor quanto do admin (mesmo `coupon.service.ts`). Em vez de duas rotas, o `CouponController` fica atrás do guard JWT padrão (autenticado) e decide o comportamento por `profileId`: se for admin, aceita qualquer escopo e não força `sellerId`; se for fornecedor (`SELLER_PROFILE_ID`), força escopo `seller`/`product` e ownership do produto; qualquer outro profile recebe 403. Evita duplicar rota para o mesmo contrato de dados.

**D5 — Prioridade de cupom resolvida no momento da validação, não armazenada.**
`POST /coupons/validate` busca todos os cupons ativos aplicáveis ao carrinho (por código informado — o frontend só valida um código por vez, então na prática a "prioridade" relevante é: o código informado pelo usuário é válido para o carrinho ou não; a hierarquia `product > seller > global` importa quando o mesmo item teria mais de um cupom candidato em cenários futuros de auto-aplicação, fora do escopo v1). Para v1, a validação é: cupom existe, está ativo, dentro da janela de validade, não excedeu limites, e — se escopo `product`/`seller` — pelo menos um item do carrinho pertence ao produto/fornecedor do cupom (caso contrário, erro "cupom não aplicável a nenhum item do carrinho").

**D6 — `CouponUsage` gravado na conclusão do pedido, exigindo um campo novo no checkout.**
`OrderModule`/`createCheckoutSessionUseCase` (ou equivalente) precisa aceitar `couponCode` opcional e, ao confirmar o pagamento (mesmo webhook/fluxo que já marca o pedido como `PAID`), chamar `CouponService.registerUsage(couponCode, userId, orderId, discountApplied)`. Esse é o único ponto de integração fora do módulo `coupon` em si.

## Risks / Trade-offs

- **[Risco] Condição de corrida em `usageLimit`.** Duas requisições simultâneas de checkout com o mesmo cupom quase no limite podem ambas passar da checagem de limite antes de qualquer uma gravar o uso. → **Mitigação**: gravar `CouponUsage` dentro de uma transação Prisma que reconta os usos e rejeita se o limite já foi atingido no momento do commit, não confiar só na checagem prévia da validação.
- **[Risco] Código de cupom case-sensitivity/espaços.** Frontend já normaliza (`.toUpperCase().trim()`) no client antes de enviar — a API deve repetir essa normalização no server (nunca confiar só no client) para evitar cupons duplicados por variação de case.
- **[Trade-off] Registro de uso depende de tocar o fluxo de checkout existente**, que este change não teria motivo de tocar de outra forma. Se o webhook de pagamento falhar depois de confirmar o pedido mas antes de registrar o uso, o cupom fica "usável de novo" para aquele pedido — aceitável para v1 (mesmo risco que outros sistemas de cupom simples têm), não é um caso crítico de consistência financeira aqui.
- **[Risco] Cupom `product`/`seller` de produto excluído.** `Product.onDelete: Cascade` não cobre `Coupon` (relação seria opcional/por id solto, não FK obrigatória, já que cupom `global` não tem produto). Cupom apontando para produto/variação removida deve simplesmente nunca mais casar com nenhum item de carrinho — não precisa de cascade nem de limpeza ativa.

## Migration Plan

1. Criar migration Prisma para `Coupon` e `CouponUsage`.
2. Deploy do módulo `coupon` na API — não quebra nada existente (rota nova).
3. Deploy do campo `couponCode` opcional no checkout do Portal — opcional significa que o fluxo de pagamento sem cupom continua idêntico ao de hoje; só ativa o registro de uso quando o carrinho de fato tinha um cupom aplicado.
4. Nenhum dado a migrar (feature nova, sem cupons pré-existentes).
