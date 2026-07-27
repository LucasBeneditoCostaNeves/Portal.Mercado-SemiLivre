## 1. API — Profile e guard de fornecedor

- [x] 1.1 Adicionar `Profile` "fornecedor" ao `prisma/seed.ts`, com id lido de `SELLER_PROFILE_ID`
- [x] 1.2 Adicionar `SELLER_PROFILE_ID` ao `.env.example`
- [x] 1.3 Criar `SellerProfileGuard` (`src/infra/http/modules/auth/guards/sellerProfile.guard.ts`), espelhando `AdminProfileGuard`: compara `request.user.profileId` com `process.env.SELLER_PROFILE_ID`, nega (403) se a env var não estiver setada
- [x] 1.4 Aplicar `SellerProfileGuard` nos endpoints de criação/edição/exclusão de produto (Q&A fica registrado no grupo 3, ainda não implementado)

## 2. API — Ownership de produto

- [x] 2.1 No `CreateProductUseCase`, ignorar `seller_user_id` do body e usar sempre o `sub` do usuário autenticado
- [x] 2.2 No `UpdateProductUseCase`, validar que `product.seller_user_id === user.sub` antes de aplicar a mudança; retornar 403 caso contrário
- [x] 2.3 Criar `DeleteProductUseCase` + endpoint `DELETE /product/:id` com a mesma checagem de ownership do item 2.2
- [x] 2.4 Repetir a checagem de ownership no `ProductVariationController` (`POST /productVariation` agora valida que `product_id` pertence ao fornecedor autenticado)
- [x] 2.5 `PATCH /product/:id` com `status: false` já reaproveita a checagem de ownership de 2.2 (não precisou de endpoint separado)

## 3. API — Perguntas de produto (Q&A)

- [x] 3.1 Criar model Prisma `ProductQuestion` (`product_id`, `buyer_user_id`, `question`, `answer` opcional, `answeredAt` opcional, `createdAt`)
- [x] 3.2 Criar migration para a nova tabela (`20260722190127_add_product_question_and_variation_fields`, aplicada no banco local)
- [x] 3.3 Criar módulo `productQuestion`. Desvio do plano original: em vez do padrão Clean Architecture pesado (entidade + use cases), usei o padrão mais leve já existente no próprio backend para features recentes (`favorites`, `cart`, `order`: `.service.ts` com Prisma direto) — mais rápido e já é um padrão aceito no código.
- [x] 3.4 Criar endpoint `POST /product/:id/questions` (autenticado) — grava pergunta vinculada a `product_id` e `buyer_user_id = user.id`
- [x] 3.5 Endpoint público de perguntas. Desvio do plano original: em vez de "autenticação opcional" numa única rota (o `JwtAuthGuard` do projeto não suporta isso — `@Public()` pula a autenticação por completo, sem popular `request.user`), implementei duas rotas: `GET /product/:id/questions` (`@Public()`, só respondidas) + `GET /product/:id/questions/mine` (autenticado, perguntas do próprio usuário, respondidas ou não). O Portal deve chamar as duas e combinar no Grupo 8.
- [x] 3.6 Criar endpoint `GET /fornecedor/questions` (protegido por `SellerProfileGuard`) — lista perguntas de produtos do fornecedor autenticado, com filtro `?status=pending|answered`
- [x] 3.7 Criar endpoint `PATCH /product-questions/:id/answer` (protegido por `SellerProfileGuard`) — valida ownership antes de salvar a resposta

### 3a. API — Gaps descobertos durante a implementação (fora do plano original)

- [x] 3a.1 `Product.brand_id`/`thumbnail`/`warrantyInformation` eram colunas obrigatórias no banco nunca usadas pelo `CreateProductUseCase`/schema — criação de produto quebrava sempre. Adicionados à entidade, schema Zod, use case, mapper e view model.
- [x] 3a.2 `ProductVariation.discountPercentage` era obrigatório no banco mas ausente do use case/schema de criação de variação — mesmo problema, corrigido.
- [x] 3a.3 Não existia endpoint de marca (`Brand` não tinha módulo HTTP) apesar de ser FK obrigatória de produto. Criado módulo `brand` mínimo (`GET/POST /brand`, padrão leve tipo `favorites`).
- [x] 3a.4 Não existia upload de imagem de produto (só de avatar de usuário). Estendida a infra de upload (multer) para variações: `POST /productVariation/:id/images` (multipart, até 8 arquivos) e `DELETE /productVariation/images/:imageId`, ambos com checagem de ownership via o produto da variação.

## 4. Portal — Corrigir contrato de JWT existente (pré-requisito, BREAKING)

- [x] 4.1 Atualizar `JwtPayload` em `src/lib/jwt.ts` para refletir o payload real (`sub`, `email`, `name`, `createdAt`, `profileId`), removendo `role`/`sellerId`
- [x] 4.2 Corrigir `src/app/(fornecedor)/layout.tsx` para checar `payload?.profileId !== process.env.SELLER_PROFILE_ID` (em vez de `role`)
- [x] 4.3 Corrigir `src/app/(admin)/layout.tsx` para checar `payload?.profileId !== process.env.ADMIN_PROFILE_ID` (em vez de `role`)
- [x] 4.4 Corrigir `src/app/(fornecedor)/fornecedor/cupons/actions.ts` para usar `payload?.sub` como identificador do vendedor em vez de `payload?.sellerId` (encontrado um quarto uso do mesmo bug em `fornecedor/cupons/page.tsx`, também corrigido)
- [x] 4.5 Adicionar `SELLER_PROFILE_ID`/`ADMIN_PROFILE_ID` ao `.env.example` do Portal

## 5. Portal — Onboarding em /vender

- [x] 5.1 Substituir o `ComingSoonPage` de `src/app/vender/page.tsx` por uma página com abas "Criar conta" e "Entrar" (`seller-auth-tabs.tsx`)
- [x] 5.2 `registerAsSeller` em `vender/actions.ts` reaproveita `authService.register`, passando `SELLER_PROFILE_ID`
- [x] 5.3 `loginAsSeller` reaproveita `authService.login`; decodifica o JWT e redireciona para `/fornecedor` se `profileId` bater com `SELLER_PROFILE_ID`. Desvio do plano: em vez de redirecionar para `/` com uma mensagem "flash" (exigiria infra nova de toast pós-redirect), a conta não-fornecedora permanece na própria página `/vender` com o erro exibido inline — sessão é criada normalmente, mensagem é comunicada imediatamente, só não há redirect físico para `/`.
- [x] 5.4 Erro de e-mail duplicado tratado com a mesma lógica de `/cadastro` (checa `ApiError` 409/400)

## 6. Portal — Gestão de produtos do fornecedor

- [x] 6.1 Criados tipos `SellerProduct`, `CreateProductData`, `SellerProductVariation`, `ProductVariationImage`, `Brand`, `ProductCategory` em `src/types/product-management.ts`
- [x] 6.2 Criado `product-management.service.ts` com `listSellerProducts`, `createProduct`, `updateProduct`, `deleteProduct`, `uploadProductThumbnail`, `createProductVariation`, `uploadVariationImages`, `removeVariationImage`, `listBrands`, `createBrand`, `listProductCategories`, `listProductVariations`
- [x] 6.3 Criado `fornecedor/produtos/page.tsx` — listagem com thumbnail, título, toggle de status e exclusão, padrão visual de `fornecedor/cupons`
- [x] 6.4 Criado `fornecedor/produtos/novo/page.tsx` — formulário de dados básicos + primeira variação (preço, estoque, desconto). Desvio do plano: imagens não entram nesse formulário (API exige `thumbnail` não-vazio na criação e o upload de imagem só existe vinculado a um id já existente — chicken-and-egg). Fluxo real: cria produto com thumbnail placeholder → redireciona para a tela de edição → lá sim envia capa e imagens de variação.
- [x] 6.5 Criado `fornecedor/produtos/[id]/page.tsx` — upload de capa, lista de variações com imagens, formulário de nova variação; usa `notFound()` se o produto não pertencer ao fornecedor (filtra pela lista já escopada por ownership no backend)
- [x] 6.6 Ativar/desativar (`ProductStatusToggle`) e excluir (`ProductDeleteButton`, com `confirm()`) implementados na listagem

## 7. Portal — Solicitações do fornecedor

- [x] 7.1 Criados tipos `ProductQuestion`/`SellerProductQuestion` em `src/types/product-question.ts`
- [x] 7.2 Criado `product-question.service.ts` com `listSellerQuestions`, `answerQuestion`, `askQuestion`, `listAnsweredQuestions`, `listMyQuestions`
- [x] 7.3 Criado `fornecedor/solicitacoes/page.tsx` — lista com abas Todas/Pendentes/Respondidas via `?status=`, padrão visual das telas de fornecedor existentes
- [x] 7.4 Resposta inline na própria listagem (`AnswerForm`), sem navegação extra

## 8. Portal — Q&A na página de produto

- [x] 8.1 Seção `ProductQuestionsSection` adicionada em `produto/[id]/page.tsx` abaixo das avaliações, com `<Suspense>` e `QuestionsSectionSkeleton`
- [x] 8.2 Formulário (`AskQuestionForm`) para usuário autenticado; CTA de login para visitante sem sessão
- [x] 8.3 `askQuestionAction` em `produto/[id]/actions.ts` chama `POST /product/:id/questions`
- [x] 8.4 Estado vazio ("Nenhuma pergunta ainda...") quando não há perguntas respondidas nem próprias

## 9. Verificação

- [x] 9.1 Testado via API + Portal com sessão real: registro de fornecedor, login, criação de produto+variação, upload de capa e de imagens de variação, exclusão com cascade — tudo verificado ponta a ponta contra o banco local
- [x] 9.2 Testado: sem sessão → 307 para `/login`; com sessão de fornecedor real → 200 e lista renderiza. Cliente comum tentando criar produto → 403 do `SellerProfileGuard`
- [x] 9.3 Testado via script: fornecedor B recebe 403 ao tentar `PATCH`/`DELETE` produto de A e ao tentar responder pergunta de produto de A; listagem de produtos de B não inclui produtos de A
- [x] 9.4 Testado ponta a ponta: comprador pergunta → some da listagem pública enquanto pendente → fornecedor A vê em `/fornecedor/solicitacoes`, fornecedor B não vê → A responde → pergunta+resposta aparecem em `/produto/[id]` para visitante anônimo (confirmado via HTML renderizado)
- [x] 9.5 `tsc --noEmit` limpo nos dois repos; `eslint src` no Portal sem nenhum erro/warning nos arquivos novos (erros pré-existentes em arquivos não tocados, não corrigidos por estarem fora de escopo); testes automatizados (`*.spec.ts`) da API têm 3 arquivos com falhas pré-existentes (usam `name`/`lastName` desatualizados), não relacionadas a este change

### Bugs reais encontrados e corrigidos após a verificação (incluindo com o usuário)

- `VariationImages` recebia `resolveUrl={resolveMediaUrl}` como prop de um Server Component — React Server Components não permite passar funções comuns (não-`'use server'`) de servidor para client component, causando erro 500 em `/fornecedor/produtos/[id]`. Corrigido importando `resolveMediaUrl` diretamente dentro do client component (é uma função pura baseada em `NEXT_PUBLIC_API_URL`, segura no client). Esse bug só apareceu testando a página de verdade com uma sessão real — nem `tsc` nem `eslint` o pegaram.
- `/fornecedor` (raiz) não tinha `page.tsx` — só `/fornecedor/produtos`, `/fornecedor/solicitacoes` e `/fornecedor/cupons` existiam. Como `loginAsSeller` redireciona para `/fornecedor` após login, a rota ficava em branco/404. Criado `fornecedor/page.tsx` como hub com cards para as três seções. Reportado pelo usuário testando o fluxo real de login.
- Imagens de produto enviadas via upload real (`/uploads/products/...`, caminho relativo à API) apareciam quebradas na vitrine (card de produto, galeria, busca, favoritos, carrinho, pedido) porque esses componentes sempre assumiram URLs já absolutas (dados seedados vêm de `cdn.dummyjson.com`). Duas causas encadeadas, corrigidas em sequência:
  1. `imageUrl`/`images`/`thumbnail`/`productThumbnail` não eram normalizados para URL absoluta — corrigido com `resolveMediaUrl` na origem, em `catalog.service.ts`, `favorites.service.ts`, `cart.service.ts` e `checkout.service.ts` (mesmo padrão já usado no avatar de usuário).
  2. Mesmo com URL absoluta, o otimizador de imagem do `next/image` retornava 400 (`"url" parameter is not allowed`) para qualquer host que resolvesse para IP privado — e `localhost` sempre resolve para `127.0.0.1`. É uma proteção anti-SSRF desta versão do Next.js, então nunca funcionaria em dev local via `localhost`. Corrigido adicionando a prop `unoptimized` em todo `<Image>` que renderiza imagem vinda da nossa própria API (`product-card.tsx`, `product-gallery.tsx`, `favorites-list.tsx`, `cart-item-card.tsx`) — o mesmo padrão que o avatar de usuário já usava, e que eu já tinha usado nos componentes novos do fornecedor.
  Reportado pelo usuário com screenshot mostrando os ícones de imagem quebrada; diagnosticado lendo `node_modules/next/dist/server/image-optimizer.js` diretamente (esta versão do Next.js tem mudanças que não estão no material de treinamento, conforme já avisado no `AGENTS.md` do projeto).
