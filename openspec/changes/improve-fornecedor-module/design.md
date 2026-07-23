## Context

O módulo do fornecedor vive sob o grupo de rotas `src/app/(fornecedor)`, cujo `layout.tsx` hoje faz apenas o guard de sessão/perfil e renderiza `children` diretamente — não há navbar nem shell visual. Cada página (`page.tsx`, `produtos`, `vendas`, `cupons`, `solicitacoes`) define seu próprio wrapper (`min-h-screen`, `max-w-*`, paddings), o que gera inconsistência de largura e espaçamento. A autenticação de venda vive fora do grupo, em `src/app/vender`, com layout de coluna única centralizada, enquanto o login de usuário (`src/app/login`) usa um split-screen de duas colunas.

A edição de produto em `/fornecedor/produtos/[id]` só cobre imagens (thumbnail, imagens de variação) e adição de variação. O backend (`Mercado-SemiLivre.api`) expõe `PATCH /product/:id` restrito a `title` e `status` (`updateProductBodySchema`), e o módulo `productVariation` **não possui rota de atualização** — apenas `Get`, `Post`, `Post /:id/images` e `Delete /images/:imageId`.

Mutações no projeto seguem o padrão de Server Actions + `useActionState` + `authenticatedFetch`, com `revalidatePath`. HTTP usa `fetch` nativo (sem Axios). Cores devem sair dos tokens de tema; nunca hex de cinza literal.

## Goals / Non-Goals

**Goals:**
- Reformular `/vender` no padrão de duas colunas do login, com formulário à esquerda e descrição à direita, com copy de fornecedor.
- Introduzir uma navbar do fornecedor e um shell/container padrão aplicados via o `layout.tsx` do grupo `(fornecedor)`, para coesão entre todas as páginas.
- Permitir editar dados do produto (título) e das variações (título, descrição, preço, estoque, desconto) na página do produto, incluindo o endpoint de atualização de variação no backend.
- Adicionar uma âncora discreta "Vender" na página de login do usuário.

**Non-Goals:**
- Não redesenhar as métricas/KPIs do dashboard de vendas (apenas envolvê-lo no shell/navbar).
- Não alterar o fluxo de autenticação/permissões além de adicionar a rota de update de variação.
- Não implementar edição de imagens além do que já existe.
- Não criar sistema de design novo — reusar tokens e padrões existentes.

## Decisions

- **Navbar + shell no `layout.tsx` do grupo, não por página.** O guard atual permanece; após ele, o layout passa a envolver `children` com `<SellerNavbar />` + um `<SellerShell>` (container com `max-w`, paddings e slot de cabeçalho). Alternativa considerada: cada página importar o shell. Rejeitada por repetição (DRY) e por ser a fonte atual da inconsistência. Consequência: cada `page.tsx` do fornecedor deve **remover** seu wrapper `min-h-screen/max-w-*` próprio e passar a usar `<PageHeader>` do shell.

- **Componentes de shell reutilizáveis em `(fornecedor)/_components/`.** `SellerNavbar` (client, precisa de `usePathname` para item ativo) e `SellerShell` + `PageHeader` (server, apenas layout). Mantém a separação UI/estado e evita marcar todo o shell como client.

- **`/vender` reaproveita a estrutura do `/login`.** Espelhar `login/page.tsx` invertendo a ordem: `<main>` do formulário à esquerda (`lg:order-first`) e `<aside>` de descrição à direita. Reusar `SellerAuthTabs` existente dentro da coluna do formulário; criar um painel de marketing de fornecedor análogo ao `LoginMarketingPanel`. Alternativa: extrair um componente genérico compartilhado entre login e vender. Rejeitada agora por acoplar dois fluxos com copy e ordem distintas — preferir duplicação controlada e evoluir para abstração só se surgir um terceiro caso.

- **Edição de produto via `PATCH /product/:id` ampliado.** Requisito mínimo (título) já é suportado. Se forem incluídos mais campos editáveis (garantia/categoria/marca), ampliar `updateProductBodySchema` no backend e `UpdateProductData` no front de forma incremental. Decisão de escopo: começar por `title` para não bloquear o front no backend.

- **Novo endpoint `PATCH /product-variation/:id` no backend.** Espelhar o padrão de `UpdateProductUseCase`: controller com `@Patch('/:id')`, DTO Zod `updateProductVariationBodySchema` (`title`, `description`, `price`, `quantity`, `discountPercentage`, `status` — todos opcionais, `.strict()`), e checagem de propriedade (fornecedor dono do produto da variação) no use case. No front, adicionar `updateProductVariation()` em `product-management.service.ts` e a action `updateVariationAction`.

- **Edição inline por variação, reutilizando o estilo de `AddVariationForm`.** Cada variação ganha um modo de edição (toggle) com os mesmos campos e `fieldClass` já usados, mantendo consistência visual e de validação (mesmas regras: preço/estoque não-negativos, título ≥ 5, descrição ≥ 10).

- **Âncora "Vender" no login como link secundário.** Adicionar em `login-form.tsx` (ou rodapé do `page.tsx`) um `Link` para `/vender` com hierarquia visual secundária (texto pequeno, cor `--color-text-secondary`), sem competir com "Entrar"/"Criar conta".

## Risks / Trade-offs

- **Remoção dos wrappers próprios pode quebrar espaçamentos pontuais** → migrar página a página e validar visualmente cada rota do fornecedor após adotar o shell.
- **Novo endpoint de variação sem checagem de propriedade abriria brecha de autorização** → o use case MUST validar que a variação pertence a um produto do `sellerId` autenticado antes de persistir; cobrir com os cenários de spec (dono vs. não-dono).
- **Duplicação entre `/login` e `/vender`** → aceita conscientemente; documentada como ponto de futura abstração se surgir um terceiro layout de auth.
- **`SellerNavbar` como client component** → manter o componente enxuto (somente navegação/estado ativo); o restante do shell permanece server para não inflar o bundle.
- **Mudança no backend exige deploy coordenado** → o front de edição de variação depende do endpoint; entregar backend antes (ou atrás de tratamento de erro amigável) para não expor ação quebrada.

## Migration Plan

1. Backend: adicionar `updateProductVariationBodySchema`, DTO, rota `PATCH /product-variation/:id` e use case com checagem de propriedade; testar dono/não-dono/corpo inválido.
2. Front (serviço/tipos): adicionar `updateProductVariation()` e `updateProduct` ampliado + tipos.
3. Front (shell): criar `SellerNavbar`, `SellerShell`, `PageHeader`; injetar no `(fornecedor)/layout.tsx`.
4. Front (páginas): migrar cada página do fornecedor para o shell, removendo wrappers próprios.
5. Front (`/vender`): inverter layout para duas colunas com formulário à esquerda e painel de fornecedor à direita.
6. Front (edição): formulários de edição de produto e de variação na página do produto + actions.
7. Front (login): âncora "Vender".
8. Rollback: as mudanças são aditivas e por página; reverter o commit restaura o layout anterior. O endpoint novo é retrocompatível (nenhum consumidor existente depende dele).

## Open Questions

- Quais campos do produto além de `title` devem ser editáveis nesta entrega (garantia? categoria? marca?)? Começaremos por `title`; ampliar mediante confirmação.
- A navbar do fornecedor deve substituir totalmente a navbar pública nessas rotas ou coexistir? Assumido: navbar dedicada do fornecedor substitui a pública dentro de `/fornecedor`.
