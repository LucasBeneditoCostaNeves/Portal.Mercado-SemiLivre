## Why

O módulo do fornecedor cresceu por incrementos (área do fornecedor, cupons, Q&A, dashboard de vendas) e hoje apresenta inconsistências de experiência: a tela de login de venda não segue o mesmo padrão visual da tela de login do usuário, não existe uma navbar própria do fornecedor para navegar entre as áreas, a página de produto só permite editar imagens (não os dados do produto nem das variações) e cada página do fornecedor adota larguras/paddings/estilos próprios, quebrando a coesão. Além disso, o usuário comum não tem um caminho visível para virar vendedor. Este change padroniza e completa o módulo do fornecedor como uma experiência coesa e de primeira classe.

## What Changes

- **Login de venda (`/vender`)**: reformular para o mesmo padrão de duas colunas do login de usuário (`/login`), com o **formulário à esquerda** e o **painel de descrição/marketing à direita** (invertido em relação ao login de usuário), usando textos/frases voltados ao fornecedor.
- **Navbar do fornecedor**: adicionar uma navbar dedicada no layout `(fornecedor)` com âncoras para as áreas do fornecedor (Painel, Produtos, Vendas, Cupons, Solicitações) e ícones próprios, além de acesso à loja pública e logout.
- **Edição de produto e variações**: adicionar campos editáveis na página do produto (`/fornecedor/produtos/[id]`) para alterar dados do produto (ex.: título) e dados das variações (título, descrição, preço, estoque, desconto), além da edição de imagens já existente. **BREAKING** (backend): o endpoint de variação ganha capacidade de atualização e o de produto amplia os campos editáveis.
- **Padronização visual entre páginas do fornecedor**: definir um container/shell padrão (largura máxima, paddings, cabeçalho de página, tokens de tipografia e superfície) e aplicá-lo em todas as páginas do fornecedor, eliminando estilos divergentes página a página.
- **Âncora "Vender"**: adicionar um link simples e discreto na tela de login do usuário comum (`/login`) que leva para `/vender`.

## Capabilities

### New Capabilities
- `seller-auth-page`: reformulação da página `/vender` no padrão de duas colunas do login, com formulário à esquerda, painel de descrição à direita e copy de fornecedor.
- `seller-navbar`: navbar dedicada da área do fornecedor — âncoras de navegação, ícones, item ativo, acesso à loja e logout, responsiva.
- `seller-shell-layout`: shell/container visual padrão compartilhado por todas as páginas do fornecedor (largura, paddings, cabeçalho de página, superfícies e tipografia consistentes).
- `product-management-edit`: edição dos dados do produto e das variações na página do produto do fornecedor (campos de texto/número e persistência via server actions), incluindo o endpoint de atualização de variação no backend.

### Modified Capabilities
- `login-page`: adicionar âncora discreta "Vender no Mercado Semilivre" apontando para `/vender`.
- `seller-sales-dashboard`: ajustar o dashboard de vendas para consumir o shell/navbar padrão do fornecedor (alinhamento de container e cabeçalho).

## Impact

- **Frontend (`Portal.Mercado-SemiLivre`)**:
  - `src/app/vender/page.tsx` e `_components/*` (layout de duas colunas + copy de fornecedor).
  - `src/app/(fornecedor)/layout.tsx` (injeção da navbar e do shell) e novos componentes de navbar/shell.
  - `src/app/(fornecedor)/fornecedor/**` (todas as páginas passam a usar o shell padrão).
  - `src/app/(fornecedor)/fornecedor/produtos/[id]/page.tsx`, novos formulários de edição em `_components/`, novas server actions em `produtos/actions.ts`.
  - `src/app/login/page.tsx` / `_components/login-form.tsx` (âncora "Vender").
  - `src/services/product-management.service.ts` e `src/types/product-management.ts` (novos métodos/tipos de update de produto e variação).
- **Backend (`Mercado-SemiLivre.api`)**:
  - `product` module: ampliar `updateProductBodySchema` para os campos editáveis desejados.
  - `productVariation` module: adicionar rota/use case `PATCH /product-variation/:id` para atualização de variação (não existe hoje).
- **Sem novas dependências.** Reaproveita tokens de tema/design existentes e o padrão de server actions já usado no módulo.
