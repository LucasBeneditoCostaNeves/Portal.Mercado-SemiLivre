## Why

Hoje "fornecedor" não existe como conceito real no sistema: o backend não emite `role`/`sellerId` no JWT (só `profileId`), não há guard de ownership nos endpoints de produto, e o Portal só tem uma tela de fornecedor (cupons) protegida por um `layout.tsx` que checa um campo (`role`) que a API nunca envia — ou seja, o gate de acesso atual está quebrado. Não há também nenhum jeito de um usuário virar fornecedor, nem de gerenciar seus próprios anúncios, nem de responder dúvidas de clientes sobre seus produtos. Sem isso, o painel de fornecedor não sai do estágio de protótipo de cupons.

## What Changes

- Nova rota pública `/vender` com fluxo de **criar conta** ou **entrar** dedicado a fornecedores — contas criadas por essa tela recebem o profile "fornecedor"; contas já fornecedoras conseguem logar pela mesma tela.
- Modelo de autorização de fornecedor real: profile "fornecedor" seedado na API, guard de acesso equivalente ao `AdminProfileGuard` existente, e correção do gate `(fornecedor)/layout.tsx` do Portal para checar o profile real em vez do campo `role` inexistente. **BREAKING**: o contrato hoje assumido pelo Portal (`payload.role === 'seller'`, `payload.sellerId`) muda para se basear em `profileId`.
- Usuário autenticado sem profile de fornecedor que tentar acessar qualquer rota `/fornecedor/*` é redirecionado para a home.
- CRUD completo de produtos/anúncios pelo próprio fornecedor: criar, editar, ativar/desativar e excluir produtos e suas variações (preço, estoque, imagens, desconto). Sem etapa de moderação — produto publicado fica visível na loja imediatamente. Ownership aplicado na API: um fornecedor só cria/edita produtos vinculados ao seu próprio `seller_user_id`.
- Q&A público de produto (estilo Mercado Livre): cliente logado pergunta na página do produto; pergunta e resposta ficam visíveis para qualquer visitante da página; fornecedor vê e responde as perguntas dos seus produtos em uma nova seção "Solicitações" do painel.

## Capabilities

### New Capabilities

- `fornecedor-onboarding`: cadastro e login dedicados a fornecedores na rota `/vender`, atribuindo o profile de fornecedor às contas criadas por ali
- `fornecedor-access-control`: profile de fornecedor no backend, guard de autorização por profile (API) e gate de rota por profile no Portal, incluindo redirecionamento de não-fornecedores para a home
- `fornecedor-product-management`: CRUD completo de produtos e variações (preço, estoque, imagens) pelo próprio fornecedor, com checagem de ownership na API
- `product-questions`: perguntas públicas de clientes sobre produtos e respostas do fornecedor, incluindo a listagem "Solicitações" no painel de fornecedor

### Modified Capabilities

- `product-detail-page`: adiciona seção pública de perguntas e respostas do produto, com formulário de nova pergunta para clientes logados

## Impact

- **API** (`Mercado-SemiLivre.api`): novo `Profile` "fornecedor" (seed) + `SellerProfileGuard` (mesmo padrão fail-secure do `AdminProfileGuard`, comparando `profileId` do JWT); guard de ownership em `ProductController`/`ProductVariationController` (create força `seller_user_id` do usuário logado, update/delete exigem posse); nova tabela/módulo `ProductQuestion` (`product_id`, `buyer_user_id`, pergunta, resposta opcional, timestamps) e endpoints `POST /product/:id/questions`, `GET /product/:id/questions`, `PATCH /product-questions/:id/answer`.
- **Portal** (`Portal.Mercado-SemiLivre`): página `/vender` deixa de ser `ComingSoonPage` e ganha formulário de cadastro/login; `(fornecedor)/layout.tsx` corrigido para checar `profileId`; novas rotas `fornecedor/produtos` (lista, novo, editar) e `fornecedor/solicitacoes` (lista, responder), seguindo o mesmo padrão visual das telas de cupom já existentes; página de produto ganha seção de perguntas e respostas.
- **Tipos**: novos types `Product` (mutável), `ProductVariationInput`, `ProductQuestion` em `src/types/`; ajuste de `JwtPayload` (`src/lib/jwt.ts`) para refletir o payload real (`profileId`, sem `role`/`sellerId`).
- **Services**: novo `product-management.service.ts` e `product-question.service.ts`; `user.service.ts`/`auth.service.ts` ganham suporte a cadastro com profile de fornecedor.
