## Why

O Mercado SemiLivre precisa de um sistema de cupons de desconto para aumentar conversão e permitir que fornecedores e admins criem promoções direcionadas. Sem cupons, a plataforma não oferece mecanismos de incentivo à compra, perdendo para marketplaces concorrentes que já possuem esse recurso.

## What Changes

- Fornecedores podem criar cupons com escopo **todos os seus produtos** ou **produto específico**
- Admins podem criar cupons com escopo **global** (todos os produtos da plataforma) ou **produto específico** (qualquer seller)
- Cupons de admin têm prioridade hierárquica sobre cupons de fornecedor — somente o de maior prioridade é aplicado por item
- Compradores podem inserir um código de cupom no carrinho e visualizar o desconto antes do checkout
- Apenas um cupom por carrinho (v1)
- Cupons suportam: desconto percentual ou valor fixo, valor mínimo de pedido, teto de desconto, limite de usos total e por usuário, janela de datas de validade

## Capabilities

### New Capabilities

- `coupon-management`: CRUD de cupons para admins e fornecedores, com escopos `global`, `seller` e `product`, hierarquia de prioridade, limites de uso e validade
- `coupon-cart-apply`: Aplicação de cupom no carrinho pelo comprador — validação, pré-visualização do desconto e registro do uso ao finalizar pedido

### Modified Capabilities

- `cart-page`: Campo de cupom adicionado ao resumo do carrinho; desconto refletido no total

## Impact

- **API** (`Mercado-SemiLivre.api`): novas tabelas `coupons` e `coupon_usages`; endpoints `/coupons` (CRUD) e `/coupons/validate`
- **Portal** (`Portal.Mercado-SemiLivre`): página de carrinho recebe campo de cupom; painéis de fornecedor e admin recebem seção de gestão de cupons
- **Tipos**: novos types `Coupon`, `CouponUsage`, `CouponValidateResponse` em `src/types/`
- **Services**: novo `coupon.service.ts` para comunicação com a API de cupons
