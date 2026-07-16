## Context

A página de detalhe de produto (`/produto/[id]`) é hoje majoritariamente Server Components: `page.tsx` busca o produto via `getProductDetail(id)` e renderiza `ProductGallery`, `ProductInfo`, `PriceBox` (único Client Component do bloco superior, por causa do `useTransition`/`onClick`), `ProductInfoCards` e `ProductSpecs` (Server Component puro, apenas exibe uma tabela).

Dois problemas P0 foram identificados na crítica de design (`/impeccable critique`, 2026-07-15):
1. `PriceBox` recebe `variationId={product.variations[0]?.id ?? ''}` fixo (`page.tsx:117`) — não há forma de o usuário escolher outra variação, mesmo que `ProductSpecs` exiba várias com preços/estoques diferentes.
2. O botão "Comprar agora" (`price-box.tsx:73-78`) não tem `onClick` — é puramente decorativo.

O fluxo de checkout já existe e é usado pelo carrinho: `cart-summary.tsx` chama `router.push('/checkout/endereco?itens=' + ids.join(','))`, onde `itens` é uma lista de `CartItem.id` (não de `productVariationId`). A action `addToCart` (`carrinho/actions.ts`) já chama `POST /cart/items`, que — confirmado no backend (`Mercado-SemiLivre.api`, NestJS + Prisma) — retorna o `CartItem` criado/atualizado incluindo seu `id`, mas a action hoje descarta essa resposta e retorna apenas `{ success: true }`.

## Goals / Non-Goals

**Goals:**
- Permitir que o usuário escolha, na tabela de especificações, qual variação do produto está comprando, e que essa escolha atualize o price box (preço, parcelamento, `variationId`).
- Tornar "Comprar agora" funcional: adiciona a variação selecionada ao carrinho e leva o usuário direto para `/checkout/endereco`, sem passar pela tela de carrinho.
- Manter `page.tsx` como Server Component; introduzir o mínimo de client-side necessário.

**Non-Goals:**
- Não implementar as opções de entrega "Receber em casa / Retirar na loja" (bloco hoje comentado em `price-box.tsx`) — está fora de escopo e será removido como código morto, não reativado.
- Não mudar o contrato da API de carrinho (`POST /cart/items` já devolve o que precisamos).
- Não resolver os problemas P1 de cor/paleta (badge OFERTA, estrelas, frete grátis) encontrados na mesma crítica — tratados em mudança separada.
- Não implementar seleção de variação por atributos (cor/tamanho em grade) — a UI atual é uma lista simples de variações e continuará sendo; só ganha estado "selecionada".

## Decisions

### 1. Estado de variação selecionada vive em um novo Client Component wrapper, não em `page.tsx`
`page.tsx` continua Server Component (busca de dados, metadata, favoritos). Um novo componente `ProductPurchasePanel` (Client Component) envolve `PriceBox` + `ProductSpecs` e guarda `selectedVariationId` via `useState`, inicializado com a primeira variação em estoque (fallback: `variations[0]`). `ProductSpecs` passa a receber `selectedVariationId` e `onSelect` como props em vez de ser standalone.

**Alternativa considerada**: subir o estado para a própria `page.tsx` via um `<script>`/query param. Rejeitada — obrigaria a página inteira a virar Client Component ou a fazer round-trip de navegação a cada seleção, contra o princípio do projeto de Server Components por padrão (`AGENTS.md`).

### 2. `ProductSpecs` vira Client Component
Hoje é Server Component puro. Passa a receber `onSelect` (função) como prop, o que exige `'use client'`. O ganho (interatividade real, consistente com o resto do app) supera o custo (um componente a mais no bundle do cliente); a tabela em si é pequena.

### 3. `addToCart` passa a retornar o `id` do item
`authenticatedFetch<CartItemResponse>('/cart/items', ...)` já teria o corpo da resposta disponível; a mudança é capturar o retorno em vez de descartá-lo e incluir `data.id` no retorno da action: `{ success: true, cartItemId: string }`. Isso não muda a API, só para de jogar fora informação que ela já devolve.

### 4. "Comprar agora" chama `addToCart` e navega com `useRouter().push`
Reaproveita a mesma action `addToCart` usada por "Adicionar ao carrinho" (mesmo endpoint, mesmo contrato) — sem duplicar lógica de servidor. Em caso de sucesso, `router.push('/checkout/endereco?itens=' + cartItemId)`; em caso de erro, mostra o mesmo padrão de toast já usado por "Adicionar ao carrinho".

**Alternativa considerada**: criar uma action separada `buyNow` que adiciona ao carrinho e retorna direto uma URL de redirect (redirect no servidor). Rejeitada por ora — exigiria lidar com `redirect()` dentro de uma Server Action chamada de dentro de um `useTransition`, o que é mais frágil hoje do que compor `addToCart` + `router.push` no client, e não há outro consumidor que precise dessa duplicação.

### 5. Remoção do bloco morto de entrega em `price-box.tsx`
O JSX comentado (linhas 81-112) e o estado `delivery`/`setDelivery` não usado são removidos nesta mudança, já que tocamos o arquivo diretamente para o fix do botão — deixá-los ali depois de editar o resto do componente aumentaria a distância entre o que o spec descreve e o que existe.

## Risks / Trade-offs

- **[Risco] Produto sem nenhuma variação em estoque** → `selectedVariationId` cai no fallback `variations[0]?.id ?? ''`; "Comprar agora" e "Adicionar ao carrinho" ficam desabilitados quando não há `variationId` válido (mesmo comportamento de guarda que já existe implicitamente hoje).
- **[Risco] `ProductSpecs` virar Client Component muda o boundary de renderização** → o conteúdo em si (título/preço/estoque por variação) já vem todo do fetch inicial da página; não há novo fetch no cliente, só interatividade, então o impacto de performance é mínimo.
- **[Trade-off] Reaproveitar `addToCart` para "Comprar agora" acopla os dois CTAs à mesma action** → aceitável: ambos os botões já fazem semanticamente a mesma operação de carrinho; a diferença é só o que acontece depois (ficar na página vs. navegar).

## Open Questions

- Quando não há variação em estoque, "Comprar agora" deve ficar desabilitado com texto explicativo ("Sem estoque") ou oculto? (assumindo desabilitado, a confirmar durante implementação/QA visual)
