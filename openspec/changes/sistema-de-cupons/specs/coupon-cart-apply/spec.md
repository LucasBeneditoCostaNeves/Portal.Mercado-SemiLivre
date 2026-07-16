## ADDED Requirements

### Requirement: Comprador insere código de cupom no carrinho
O sistema SHALL permitir que o comprador insira um código de cupom no carrinho e visualize o desconto antes de finalizar a compra.

#### Scenario: Cupom válido é aplicado e desconto exibido
- **WHEN** comprador insere um código válido e clica em "Aplicar"
- **THEN** o sistema valida o cupom, exibe o valor descontado no resumo do carrinho e atualiza o total

#### Scenario: Cupom inválido exibe mensagem de erro
- **WHEN** comprador insere código inexistente
- **THEN** o sistema exibe mensagem "Cupom não encontrado" e não altera o total

#### Scenario: Cupom expirado exibe erro específico
- **WHEN** comprador insere código de cupom com `expires_at` no passado
- **THEN** o sistema exibe mensagem "Cupom expirado"

#### Scenario: Cupom esgotado exibe erro específico
- **WHEN** comprador insere código de cupom com `used_count >= usage_limit`
- **THEN** o sistema exibe mensagem "Cupom esgotado"

#### Scenario: Valor mínimo não atingido exibe erro com diferença
- **WHEN** comprador insere cupom com `min_order_value` maior que o subtotal dos itens elegíveis
- **THEN** o sistema exibe "Valor mínimo de R$ X,XX não atingido. Faltam R$ Y,YY"

---

### Requirement: Apenas um cupom por carrinho
O sistema SHALL permitir no máximo um cupom aplicado por carrinho ao mesmo tempo.

#### Scenario: Novo cupom substitui o anterior
- **WHEN** comprador já tem um cupom aplicado e insere um novo código
- **THEN** o sistema substitui o cupom anterior pelo novo e recalcula o desconto

#### Scenario: Comprador pode remover o cupom aplicado
- **WHEN** comprador clica em "Remover" ao lado do cupom aplicado
- **THEN** o cupom é removido e o total volta ao valor sem desconto

---

### Requirement: Hierarquia de prioridade aplicada pelo backend
O sistema SHALL aplicar somente o cupom de maior prioridade quando múltiplos cupons são elegíveis para um item, na ordem: Admin Global > Admin por Produto > Fornecedor Global > Fornecedor por Produto.

#### Scenario: Cupom de admin prevalece sobre cupom de seller
- **WHEN** existe cupom de admin global ativo e o comprador aplica cupom de seller para o mesmo produto
- **THEN** o backend aplica o desconto do cupom de admin e ignora o do seller

#### Scenario: Desconto é calculado pelo backend
- **WHEN** comprador aplica qualquer cupom válido
- **THEN** o portal exibe o valor de desconto retornado pela API, sem recalcular no frontend

---

### Requirement: Uso do cupom registrado ao finalizar pedido
O sistema SHALL registrar o uso do cupom em `coupon_usages` e incrementar `used_count` atomicamente ao confirmar o pedido.

#### Scenario: Uso registrado após checkout bem-sucedido
- **WHEN** comprador finaliza o pedido com cupom aplicado
- **THEN** o sistema cria registro em `coupon_usages` com `coupon_id`, `user_id`, `order_id` e `discount_applied`

#### Scenario: `used_count` não é incrementado se pedido falha
- **WHEN** o pagamento no checkout falha após validação do cupom
- **THEN** nenhum registro é criado em `coupon_usages` e `used_count` permanece inalterado
