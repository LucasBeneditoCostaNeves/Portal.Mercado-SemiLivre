## Why

O módulo do fornecedor já adota o shell e a navbar padrão (`SellerShell`/`PageHeader`/`SellerNavbar`) e a maioria das telas segue o vocabulário de cards, tabelas e estados vazios do design system. Porém alguns componentes de status (badge "Ativo/Inativo" de produto e de cupom) escapam da paleta com cores literais do Tailwind (`green-500`, `green-700`, `emerald-500`) e um override manual `dark:text-green-400`, violando a regra de usar sempre os tokens de tema — o que quebra a paridade entre os temas claro/escuro. Além disso, os cards clicáveis do painel inicial do fornecedor (`/fornecedor`) usam apenas `hover:shadow-lg`, sem o lift (`-translate-y-1`) que é a assinatura visual de "isto é clicável" definida no `DESIGN.md`, deixando essa tela com uma sensação mais estática que o resto do produto.

## What Changes

- **Tokens de status**: substituir as cores literais dos badges "Ativo/Inativo" (`ProductStatusToggle`, `CouponStatusBadge`) pelos tokens de tema já usados no badge de pedidos (`StatusBadge`), reaproveitando `--color-success-text` e um token de fundo de sucesso equivalente, eliminando overrides `dark:` manuais.
- **Assinatura de hover nos cards clicáveis**: aplicar `shadow-lg` + `-translate-y-1` (o "hover lift") aos cards de navegação do painel inicial do fornecedor (`/fornecedor`), alinhando-os à mesma assinatura de interação usada nos cards de produto da vitrine.
- **Auditoria de cores literais**: varrer os componentes do módulo fornecedor por qualquer outro uso de cor hexadecimal ou classe Tailwind de cor fixa (`gray-*`, `green-*`, `emerald-*`, etc.) fora das seis variáveis de tema e migrar para os tokens correspondentes.

## Capabilities

### New Capabilities
- `fornecedor-visual-consistency`: garante que todos os indicadores de status e cards interativos do módulo fornecedor usem exclusivamente os tokens de tema definidos em `DESIGN.md` (incluindo paridade light/dark) e a assinatura de hover-lift nos elementos clicáveis.

### Modified Capabilities
(nenhuma — não há spec existente cobrindo o módulo fornecedor; ver capacidade nova acima)

## Impact

- **Frontend (`Portal.Mercado-SemiLivre`)**:
  - `src/app/(fornecedor)/fornecedor/produtos/_components/product-status-toggle.tsx`
  - `src/components/coupon-status-badge.tsx`
  - `src/app/(fornecedor)/fornecedor/page.tsx` (cards de navegação do painel inicial)
  - Possíveis ajustes pontuais em outros componentes do módulo fornecedor encontrados na auditoria de cores literais.
- **Sem mudanças de backend, API ou schema.** Mudança puramente visual/CSS, sem impacto em contratos de dados.
