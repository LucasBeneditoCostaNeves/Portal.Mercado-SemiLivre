## ADDED Requirements

### Requirement: Fornecedor cria cupom com escopo de produto ou portfólio
O sistema SHALL permitir que um fornecedor autenticado crie cupons com escopo `product` (produto específico) ou `seller` (todos os seus produtos).

#### Scenario: Fornecedor cria cupom de produto específico
- **WHEN** fornecedor preenche o formulário com escopo `product`, seleciona um produto do seu portfólio e submete
- **THEN** o sistema cria o cupom vinculado ao `productId` escolhido e ao `sellerId` do fornecedor

#### Scenario: Fornecedor cria cupom para todos os seus produtos
- **WHEN** fornecedor preenche o formulário com escopo `seller` e submete
- **THEN** o sistema cria o cupom vinculado ao `sellerId` do fornecedor, sem `productId`

#### Scenario: Fornecedor não pode criar cupom global
- **WHEN** fornecedor tenta criar cupom com escopo `global`
- **THEN** a API retorna erro 403 e o formulário não oferece essa opção

---

### Requirement: Admin cria cupom com escopo global ou de produto específico
O sistema SHALL permitir que um admin autenticado crie cupons com escopo `global` (todos os produtos da plataforma) ou `product` (produto específico de qualquer seller).

#### Scenario: Admin cria cupom global
- **WHEN** admin preenche o formulário com escopo `global` e submete
- **THEN** o sistema cria o cupom sem `sellerId` nem `productId`, aplicável a qualquer produto

#### Scenario: Admin cria cupom para produto específico
- **WHEN** admin preenche o formulário com escopo `product`, busca e seleciona um produto (de qualquer seller) e submete
- **THEN** o sistema cria o cupom vinculado ao `productId` escolhido

---

### Requirement: Cupom tem código único na plataforma
O sistema SHALL rejeitar a criação de cupom com código já existente (case-insensitive).

#### Scenario: Código duplicado é rejeitado
- **WHEN** fornecedor ou admin tenta criar cupom com código já cadastrado
- **THEN** a API retorna erro 409 e o formulário exibe mensagem "Código já em uso"

---

### Requirement: Configuração de validade e limites de uso
O sistema SHALL suportar as seguintes configurações opcionais no cupom: `starts_at`, `expires_at`, `usage_limit` (total), `usage_limit_per_user`, `min_order_value`, `max_discount_value`.

#### Scenario: Cupom sem data de expiração é criado sem `expires_at`
- **WHEN** o usuário não preenche data de expiração
- **THEN** o cupom é criado com `expires_at: null` e é válido indefinidamente (até ser desativado)

#### Scenario: Cupom com limite de usos total
- **WHEN** `usage_limit` é preenchido e `used_count >= usage_limit`
- **THEN** a validação do cupom retorna erro "Cupom esgotado"

---

### Requirement: Fornecedor lista e gerencia seus próprios cupons
O sistema SHALL exibir ao fornecedor apenas os cupons criados por ele, com opções de editar e desativar.

#### Scenario: Listagem filtrada por seller
- **WHEN** fornecedor acessa `/fornecedor/cupons`
- **THEN** a página exibe somente cupons onde `seller_id` corresponde ao fornecedor autenticado

#### Scenario: Fornecedor desativa cupom
- **WHEN** fornecedor clica em "Desativar" em um cupom ativo
- **THEN** o sistema atualiza `is_active: false` e o cupom não aparece mais como válido para compradores

---

### Requirement: Admin lista e gerencia todos os cupons
O sistema SHALL permitir que admin visualize e gerencie todos os cupons da plataforma, com filtros por escopo e seller.

#### Scenario: Admin vê todos os cupons
- **WHEN** admin acessa `/admin/cupons`
- **THEN** a página lista cupons de todos os sellers e cupons globais

#### Scenario: Admin desativa cupom de fornecedor
- **WHEN** admin desativa um cupom de escopo `seller` ou `product`
- **THEN** o cupom é desativado independente de quem o criou
