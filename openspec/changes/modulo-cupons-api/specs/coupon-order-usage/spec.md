## ADDED Requirements

### Requirement: Checkout aceita código de cupom opcional
O sistema SHALL aceitar um campo `couponCode` opcional em `POST /orders/checkout-session`. Quando presente, o cupom SHALL ser revalidado no servidor (mesma lógica de `coupon-cart-validation`) antes de prosseguir com o checkout.

#### Scenario: Checkout sem cupom continua idêntico ao fluxo atual
- **WHEN** `couponCode` não é enviado
- **THEN** o checkout segue exatamente como antes desta mudança, sem nenhum cupom envolvido

#### Scenario: Checkout com cupom inválido é rejeitado
- **WHEN** `couponCode` é enviado mas não passa na revalidação (esgotado, expirado, não aplicável)
- **THEN** a criação da sessão de checkout falha com erro descritivo, antes de qualquer cobrança

### Requirement: Registro de uso na conclusão do pedido
O sistema SHALL registrar um `CouponUsage` (cupom, usuário, pedido, desconto aplicado) somente quando o pedido associado é efetivamente confirmado como pago, não no momento da validação nem da criação da sessão de checkout.

#### Scenario: Pedido pago com cupom registra o uso
- **WHEN** o webhook de pagamento confirma um pedido que tinha `couponCode` aplicado
- **THEN** um `CouponUsage` é criado vinculado ao cupom, ao usuário e ao pedido, com o `discountApplied` correspondente

#### Scenario: Pedido cancelado ou falho não registra uso
- **WHEN** o pedido com cupom aplicado não chega a ser confirmado como pago (falha ou cancelamento)
- **THEN** nenhum `CouponUsage` é criado para esse cupom

#### Scenario: Limite reavaliado no momento do registro
- **WHEN** o cupom atingiu `usageLimit` entre a validação e a confirmação do pagamento (corrida entre checkouts concorrentes)
- **THEN** o registro de uso falha e não excede o limite configurado
