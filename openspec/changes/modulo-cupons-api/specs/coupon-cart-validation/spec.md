## ADDED Requirements

### Requirement: Validação de código de cupom
O sistema SHALL expor `POST /coupons/validate` recebendo `{ code, cartItemIds }` e retornando o desconto calculado quando o cupom for aplicável, ou um erro descritivo quando não for. O código SHALL ser normalizado (maiúsculas, sem espaços nas pontas) no servidor antes da busca, independente de normalização já feita pelo client.

#### Scenario: Cupom válido aplicável ao carrinho
- **WHEN** o usuário informa um código de cupom ativo, dentro da validade, aplicável a pelo menos um item do carrinho
- **THEN** a API retorna `{ couponId, code, discountAmount, appliedToItemIds }` com o desconto calculado

#### Scenario: Cupom inexistente
- **WHEN** o usuário informa um código que não corresponde a nenhum cupom
- **THEN** a API retorna erro "Cupom não encontrado"

#### Scenario: Cupom inativo ou fora da validade
- **WHEN** o cupom existe mas está com `isActive: false` ou fora da janela `startsAt`/`expiresAt`
- **THEN** a API retorna erro indicando que o cupom não está disponível

#### Scenario: Cupom sem nenhum item aplicável no carrinho
- **WHEN** o cupom tem escopo `seller`/`product` e nenhum item do carrinho pertence ao fornecedor/produto do cupom
- **THEN** a API retorna erro "Cupom não aplicável aos itens deste carrinho"

### Requirement: Limites de uso respeitados na validação
O sistema SHALL rejeitar cupons que já atingiram `usageLimit` (total) ou `usageLimitPerUser` (para o usuário autenticado atual), contando `CouponUsage` existentes.

#### Scenario: Limite total de usos atingido
- **WHEN** o cupom tem `usageLimit` definido e o número de `CouponUsage` já registrados é igual ou maior
- **THEN** a validação retorna erro "Cupom esgotado"

#### Scenario: Limite por usuário atingido
- **WHEN** o usuário autenticado já usou este cupom `usageLimitPerUser` vezes
- **THEN** a validação retorna erro "Você já utilizou este cupom"

### Requirement: Cálculo de desconto respeita valor mínimo e teto
O sistema SHALL rejeitar cupons cujo `minOrderValue` não seja atingido pelo subtotal dos itens aplicáveis, e SHALL limitar o desconto calculado a `maxDiscountValue` quando o cupom for do tipo percentual e esse campo estiver definido.

#### Scenario: Subtotal abaixo do valor mínimo
- **WHEN** o subtotal dos itens aplicáveis é menor que `minOrderValue` do cupom
- **THEN** a validação retorna erro "Valor mínimo do pedido não atingido"

#### Scenario: Desconto percentual limitado pelo teto
- **WHEN** o cupom é percentual, o valor calculado excede `maxDiscountValue`, e `maxDiscountValue` está definido
- **THEN** `discountAmount` retornado é igual a `maxDiscountValue`
