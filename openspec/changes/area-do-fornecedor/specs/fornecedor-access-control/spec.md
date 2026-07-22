## ADDED Requirements

### Requirement: Profile de fornecedor na API
O sistema SHALL possuir um `Profile` de fornecedor semeado na base de dados, com seu id exposto via variável de ambiente (`SELLER_PROFILE_ID`), seguindo o mesmo padrão já usado pelo profile de admin.

#### Scenario: Profile de fornecedor existe após seed
- **WHEN** o script de seed da API é executado
- **THEN** um `Profile` de fornecedor existe na base e seu id corresponde ao valor de `SELLER_PROFILE_ID`

### Requirement: Guard de autorização de fornecedor na API
O sistema SHALL expor um guard (`SellerProfileGuard`) que autoriza a requisição somente quando `profileId` do usuário autenticado for igual a `SELLER_PROFILE_ID`. O guard SHALL ser fail-secure: se `SELLER_PROFILE_ID` não estiver configurado, toda requisição protegida por ele SHALL ser negada.

#### Scenario: Usuário fornecedor acessa endpoint protegido
- **WHEN** um usuário autenticado com `profileId` igual a `SELLER_PROFILE_ID` chama um endpoint protegido pelo `SellerProfileGuard`
- **THEN** a requisição é autorizada

#### Scenario: Usuário não fornecedor é bloqueado
- **WHEN** um usuário autenticado com `profileId` diferente de `SELLER_PROFILE_ID` chama um endpoint protegido pelo `SellerProfileGuard`
- **THEN** a API retorna 403 e nenhuma ação é executada

#### Scenario: Variável de ambiente ausente bloqueia todo acesso
- **WHEN** `SELLER_PROFILE_ID` não está configurado no ambiente
- **THEN** toda requisição a um endpoint protegido pelo `SellerProfileGuard` é negada com 403

### Requirement: Gate de rota de fornecedor no Portal
O sistema SHALL redirecionar para a home qualquer usuário que acessar uma rota sob `/fornecedor` sem estar autenticado com o profile de fornecedor. A checagem SHALL ser feita a partir do `profileId` presente no JWT decodificado no `layout.tsx` do route group `(fornecedor)`, não a partir de um campo `role`.

#### Scenario: Usuário fornecedor acessa a área normalmente
- **WHEN** um usuário autenticado com `profileId` de fornecedor acessa qualquer rota sob `/fornecedor`
- **THEN** a página é renderizada normalmente

#### Scenario: Usuário sem profile de fornecedor é redirecionado
- **WHEN** um usuário autenticado com `profileId` diferente do de fornecedor acessa qualquer rota sob `/fornecedor`
- **THEN** o sistema redireciona para `/`

#### Scenario: Usuário não autenticado é redirecionado
- **WHEN** um visitante sem sessão acessa qualquer rota sob `/fornecedor`
- **THEN** o sistema redireciona para `/`

### Requirement: Ownership de produto na API
O sistema SHALL garantir que um fornecedor só crie ou modifique produtos e variações vinculados ao seu próprio `seller_user_id`. Na criação, o `seller_user_id` SHALL ser definido a partir do usuário autenticado, ignorando qualquer valor enviado no corpo da requisição. Em atualização e exclusão, a API SHALL verificar que o `seller_user_id` do produto é igual ao do usuário autenticado antes de aplicar a mudança.

#### Scenario: Criação de produto usa o fornecedor autenticado
- **WHEN** um fornecedor autenticado envia `POST /product` (mesmo que informe `seller_user_id` de outro fornecedor no corpo)
- **THEN** o produto criado tem `seller_user_id` igual ao id do fornecedor autenticado

#### Scenario: Fornecedor edita produto próprio
- **WHEN** um fornecedor autenticado envia `PATCH /product/:id` para um produto cujo `seller_user_id` é o dele
- **THEN** a atualização é aplicada normalmente

#### Scenario: Fornecedor não pode editar produto de outro fornecedor
- **WHEN** um fornecedor autenticado envia `PATCH /product/:id` ou `DELETE /product/:id` para um produto cujo `seller_user_id` pertence a outro fornecedor
- **THEN** a API retorna 403 e nenhuma alteração é feita
