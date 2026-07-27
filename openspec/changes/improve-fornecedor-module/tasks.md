## 1. Backend — atualização de variação

- [x] 1.1 Criar `updateProductVariationBodySchema` (Zod, `.strict()`, campos `title`/`description`/`price`/`quantity`/`discountPercentage`/`status` opcionais) e `updateProductVariationParamsSchema` em `productVariation/schemas`
- [x] 1.2 Criar `UpdateProductVariationBodyDto` e `UpdateProductVariationParamsDto` em `productVariation/dtos`
- [x] 1.3 Implementar `UpdateProductVariationUseCase` com checagem de propriedade (a variação pertence a um produto do `sellerId` autenticado); rejeitar quando não for dono
- [x] 1.4 Adicionar rota `@Patch('/:id')` no `productVariation.controller.ts` chamando o use case com `@CurrentUser()`
- [x] 1.5 Registrar o use case no `productVariation.module.ts`
- [ ] 1.6 (Opcional) Ampliar `updateProductBodySchema` do módulo `product` se campos além de `title` forem confirmados

## 2. Front — serviço e tipos

- [x] 2.1 Adicionar `UpdateProductVariationData` e ajustar `UpdateProductData` em `src/types/product-management.ts`
- [x] 2.2 Adicionar `updateProductVariation(id, data, token)` (PATCH) em `src/services/product-management.service.ts`

## 3. Front — shell e navbar do fornecedor

- [x] 3.1 Criar `SellerNavbar` (client) em `src/app/(fornecedor)/_components/` com âncoras+ícones (Painel, Produtos, Vendas, Cupons, Solicitações), item ativo via `usePathname`, link para a loja `/` e ação de logout
- [x] 3.2 Tornar a `SellerNavbar` responsiva (menu compacto em `< md`)
- [x] 3.3 Criar `SellerShell` e `PageHeader` (server) com largura máxima, paddings e cabeçalho padrão
- [x] 3.4 Injetar `SellerNavbar` + `SellerShell` no `(fornecedor)/layout.tsx` após o guard de sessão/perfil

## 4. Front — padronização das páginas do fornecedor

- [x] 4.1 Migrar `/fornecedor` (page.tsx) para o shell, removendo wrapper próprio e usando `PageHeader`
- [x] 4.2 Migrar `/fornecedor/produtos` (lista + `novo`) para o shell
- [x] 4.3 Migrar `/fornecedor/vendas` para o shell/navbar (sem alterar KPIs/seletor/estado vazio)
- [x] 4.4 Migrar `/fornecedor/cupons` (lista + `novo` + `[id]`) para o shell
- [x] 4.5 Migrar `/fornecedor/solicitacoes` para o shell
- [ ] 4.6 Validar visualmente todas as rotas do fornecedor em tema claro e escuro

## 5. Front — edição de produto e variações

- [x] 5.1 Criar `updateProductAction` (validação de título) em `produtos/actions.ts` com `revalidatePath`
- [x] 5.2 Criar formulário de edição dos dados do produto em `produtos/_components/`
- [x] 5.3 Criar `updateVariationAction` (mesmas validações de preço/estoque/título/descrição) em `produtos/actions.ts`
- [x] 5.4 Criar formulário/modo de edição por variação em `produtos/_components/` (reusando `fieldClass` e o padrão de `AddVariationForm`)
- [x] 5.5 Integrar os formulários de edição na página `produtos/[id]/page.tsx`

## 6. Front — reformulação da página /vender

- [x] 6.1 Converter `vender/page.tsx` para layout de duas colunas espelhando `/login`, com formulário à esquerda e painel de descrição à direita (`aside` oculto em `< lg`)
- [x] 6.2 Criar o painel de descrição/marketing de fornecedor (análogo a `LoginMarketingPanel`) com copy voltada ao fornecedor
- [x] 6.3 Manter `SellerAuthTabs` e `ThemeToggle` funcionando dentro do novo layout

## 7. Front — âncora "Vender" no login

- [x] 7.1 Adicionar `Link` discreto para `/vender` na página `/login` (hierarquia visual secundária)

## 8. Verificação

- [ ] 8.1 Testar edição de variação end-to-end (dono atualiza; não-dono é bloqueado; corpo inválido rejeitado)
- [ ] 8.2 Testar edição de produto end-to-end (título atualizado e refletido após revalidar)
- [x] 8.3 Rodar Prettier em todo o código alterado e conferir consistência visual entre as páginas do fornecedor
