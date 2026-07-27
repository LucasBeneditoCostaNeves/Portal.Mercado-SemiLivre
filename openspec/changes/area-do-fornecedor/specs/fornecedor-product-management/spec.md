## ADDED Requirements

### Requirement: Listagem de produtos do fornecedor
O sistema SHALL exibir em `/fornecedor/produtos` a lista de produtos pertencentes ao fornecedor autenticado, com título, status (ativo/inativo), preço e estoque agregado das variações.

#### Scenario: Fornecedor visualiza apenas os próprios produtos
- **WHEN** um fornecedor autenticado acessa `/fornecedor/produtos`
- **THEN** a lista exibe somente produtos cujo `seller_user_id` é o dele

#### Scenario: Fornecedor sem produtos vê estado vazio
- **WHEN** um fornecedor autenticado sem nenhum produto cadastrado acessa `/fornecedor/produtos`
- **THEN** o sistema exibe um estado vazio convidando a criar o primeiro anúncio

### Requirement: Criação de produto pelo fornecedor
O sistema SHALL permitir que o fornecedor crie um novo produto em `/fornecedor/produtos/novo`, informando dados básicos (título, categoria, marca, garantia) e ao menos uma variação (título da variação, preço, estoque, desconto opcional, imagens). O produto criado SHALL ficar com status ativo e visível na loja imediatamente, sem etapa de aprovação.

#### Scenario: Criação com dados válidos publica o produto
- **WHEN** o fornecedor preenche dados básicos e ao menos uma variação válida e envia o formulário
- **THEN** o produto é criado com status ativo e passa a aparecer na busca e na página de categoria correspondente, sem necessidade de aprovação por um admin

#### Scenario: Criação sem nenhuma variação é bloqueada
- **WHEN** o fornecedor tenta enviar o formulário de criação sem nenhuma variação preenchida
- **THEN** o sistema exibe erro de validação e o produto não é criado

### Requirement: Edição de produto e variações pelo fornecedor
O sistema SHALL permitir que o fornecedor edite, em `/fornecedor/produtos/:id`, os dados básicos do produto e de suas variações (preço, estoque, imagens, desconto), restrito a produtos de sua própria titularidade.

#### Scenario: Edição de variação existente atualiza preço e estoque
- **WHEN** o fornecedor altera preço e estoque de uma variação de um produto próprio e salva
- **THEN** os novos valores passam a ser exibidos na página do produto na loja

#### Scenario: Fornecedor não acessa edição de produto de outro fornecedor
- **WHEN** um fornecedor tenta acessar `/fornecedor/produtos/:id` de um produto que não é seu
- **THEN** o sistema nega o acesso (404 ou redirecionamento)

### Requirement: Ativação, desativação e exclusão de produto
O sistema SHALL permitir que o fornecedor ative, desative ou exclua um produto próprio a partir da listagem `/fornecedor/produtos`. Produto desativado SHALL deixar de aparecer na busca e nas páginas de categoria, mas SHALL permanecer acessível para o próprio fornecedor.

#### Scenario: Desativar produto remove da vitrine pública
- **WHEN** o fornecedor desativa um produto próprio
- **THEN** o produto deixa de aparecer em busca e listagens de categoria, mas continua visível em `/fornecedor/produtos`

#### Scenario: Excluir produto remove definitivamente
- **WHEN** o fornecedor confirma a exclusão de um produto próprio
- **THEN** o produto e suas variações deixam de existir e não aparecem mais em nenhuma listagem, pública ou do painel de fornecedor
