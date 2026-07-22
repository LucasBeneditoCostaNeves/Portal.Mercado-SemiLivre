## ADDED Requirements

### Requirement: Fornecedor cria cupom de escopo próprio
O sistema SHALL permitir que um fornecedor autenticado crie um cupom com escopo `seller` (todos os produtos dele) ou `product` (um produto específico que pertença a ele). `createdById`, `createdByRole` e `sellerId` SHALL ser derivados do usuário autenticado, ignorando qualquer valor equivalente enviado no corpo da requisição.

#### Scenario: Fornecedor cria cupom de escopo seller
- **WHEN** um fornecedor autenticado envia `POST /coupons` com `scope: "seller"` e dados válidos
- **THEN** o cupom é criado com `sellerId` igual ao id do fornecedor autenticado e `createdByRole: "seller"`

#### Scenario: Fornecedor cria cupom de escopo product em produto próprio
- **WHEN** um fornecedor autenticado envia `POST /coupons` com `scope: "product"` e `productId` de um produto que pertence a ele
- **THEN** o cupom é criado normalmente

#### Scenario: Fornecedor não pode criar cupom em produto de outro fornecedor
- **WHEN** um fornecedor autenticado envia `POST /coupons` com `scope: "product"` e `productId` de um produto de outro fornecedor
- **THEN** a API retorna 403 e nenhum cupom é criado

#### Scenario: Fornecedor não pode criar cupom global
- **WHEN** um fornecedor autenticado envia `POST /coupons` com `scope: "global"`
- **THEN** a API retorna 403 e nenhum cupom é criado

### Requirement: Admin cria cupom de qualquer escopo
O sistema SHALL permitir que um admin autenticado crie cupom com escopo `global`, `seller` (de qualquer fornecedor) ou `product` (de qualquer fornecedor).

#### Scenario: Admin cria cupom global
- **WHEN** um admin autenticado envia `POST /coupons` com `scope: "global"`
- **THEN** o cupom é criado com `createdByRole: "admin"` e sem `sellerId`

#### Scenario: Admin cria cupom de produto de qualquer fornecedor
- **WHEN** um admin autenticado envia `POST /coupons` com `scope: "product"` e `productId` de um produto de qualquer fornecedor
- **THEN** o cupom é criado normalmente, sem checagem de posse do produto

### Requirement: Usuário não fornecedor e não admin não pode criar cupom
O sistema SHALL negar a criação de cupons a qualquer usuário autenticado que não seja fornecedor nem admin.

#### Scenario: Cliente comum tenta criar cupom
- **WHEN** um usuário autenticado sem profile de fornecedor ou admin envia `POST /coupons`
- **THEN** a API retorna 403 e nenhum cupom é criado

### Requirement: Listagem de cupons com filtros
O sistema SHALL permitir listar cupons via `GET /coupons`, filtrando por `scope`, `sellerId` e `isActive` via query string. Fornecedor autenticado SHALL ver apenas cupons próprios (`sellerId` igual ao seu id ou cupons `product` de produtos próprios), independente do filtro informado.

#### Scenario: Fornecedor lista só os próprios cupons
- **WHEN** um fornecedor autenticado chama `GET /coupons` sem filtro
- **THEN** a resposta contém apenas cupons criados por ele

#### Scenario: Admin lista cupons com filtro de escopo
- **WHEN** um admin autenticado chama `GET /coupons?scope=global`
- **THEN** a resposta contém apenas cupons com `scope: "global"`

### Requirement: Edição e desativação de cupom
O sistema SHALL permitir `PATCH /coupons/:id`, restrito ao criador do cupom (fornecedor dono ou qualquer admin). Fornecedor não pode alterar um cupom para escopo `global` nem para um `productId` que não seja dele.

#### Scenario: Fornecedor desativa cupom próprio
- **WHEN** o fornecedor dono do cupom envia `PATCH /coupons/:id` com `{ isActive: false }`
- **THEN** o cupom é atualizado e deixa de ser aplicável em validações futuras

#### Scenario: Fornecedor não edita cupom de outro fornecedor
- **WHEN** um fornecedor autenticado envia `PATCH /coupons/:id` para um cupom criado por outro fornecedor
- **THEN** a API retorna 403 e nenhuma alteração é feita

#### Scenario: Admin edita qualquer cupom
- **WHEN** um admin autenticado envia `PATCH /coupons/:id` para um cupom de qualquer fornecedor
- **THEN** a atualização é aplicada normalmente
