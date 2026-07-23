## ADDED Requirements

### Requirement: Navbar dedicada da área do fornecedor
O layout do grupo `(fornecedor)` SHALL renderizar uma navbar própria em todas as páginas sob `/fornecedor`, com identidade visual alinhada aos tokens de tema do projeto (não a aparência genérica de SaaS). A navbar MUST conter a marca/logo do painel do fornecedor e um conjunto de âncoras de navegação com ícones (`lucide-react`) para as áreas do fornecedor.

#### Scenario: Navbar presente em todas as páginas do fornecedor
- **WHEN** um fornecedor autenticado acessa qualquer rota sob `/fornecedor`
- **THEN** a navbar do fornecedor é exibida no topo da página

#### Scenario: Âncoras de navegação com ícones
- **WHEN** a navbar é renderizada
- **THEN** ela exibe âncoras com ícone e rótulo para Painel (`/fornecedor`), Produtos (`/fornecedor/produtos`), Vendas (`/fornecedor/vendas`), Cupons (`/fornecedor/cupons`) e Solicitações (`/fornecedor/solicitacoes`)

### Requirement: Indicação de item ativo
A navbar SHALL destacar visualmente a âncora correspondente à rota atual, usando o acento da marca (`--color-brand` / `--color-brand-dark`).

#### Scenario: Rota atual destacada
- **WHEN** o fornecedor está em `/fornecedor/produtos`
- **THEN** a âncora "Produtos" aparece com o estado ativo destacado e as demais em estado normal

### Requirement: Acesso à loja pública e logout
A navbar SHALL oferecer um link para retornar à loja pública (`/`) e uma ação de logout que encerra a sessão do fornecedor.

#### Scenario: Voltar para a loja
- **WHEN** o fornecedor clica no link de acesso à loja
- **THEN** ele é navegado para a home pública `/`

#### Scenario: Logout do fornecedor
- **WHEN** o fornecedor aciona a ação de sair
- **THEN** a sessão é encerrada e ele é redirecionado para fora da área do fornecedor

### Requirement: Navbar responsiva
A navbar SHALL se adaptar a viewports menores, colapsando as âncoras em um menu acessível por toque sem quebrar o layout.

#### Scenario: Navegação em mobile
- **WHEN** o fornecedor acessa a área em viewport `< md`
- **THEN** as âncoras ficam acessíveis por um menu compacto sem transbordar horizontalmente
