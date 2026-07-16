## Why

A crítica de design da página de produto (`/impeccable critique produto/[id]`, 2026-07-15) encontrou dois problemas **P0** que bloqueiam a tarefa principal da página — comprar o produto: (1) o botão "Comprar agora" não tem nenhuma ação associada, é um botão morto; (2) a tabela de variações exibe preços e estoques diferentes por variação, mas o price box sempre usa a primeira variação (`variations[0]`), sem qualquer forma de o usuário escolher qual variação está comprando. Juntos, esses dois problemas significam que o fluxo de compra da PDP (product detail page) não funciona corretamente para produtos com mais de uma variação, e não funciona de forma alguma para a compra direta ("buy now").

## What Changes

- Tornar as linhas de `ProductSpecs` selecionáveis (radio/botão), com uma variação pré-selecionada por padrão (a primeira ativa/em estoque).
- Levantar o estado de variação selecionada para um Client Component pai que envolve `PriceBox` e `ProductSpecs`, já que a página em si é Server Component.
- Atualizar `PriceBox` para refletir preço, parcelamento e `variationId` da variação selecionada (hoje recebe apenas a variação fixa `variations[0]`).
- Implementar o `onClick` do botão "Comprar agora": adiciona a variação selecionada ao carrinho e redireciona diretamente para `/checkout/endereco?itens=<id-do-cart-item>`, pulando a tela de carrinho — o comportamento clássico de "buy now" em e-commerce.
- Ajustar a server action `addToCart` (`src/app/(home)/carrinho/actions.ts`) para devolver o `id` do `CartItem` criado/atualizado pela API (`POST /cart/items` já retorna esse campo — ver spec `cart-api`; hoje a action descarta a resposta).
- Remover o bloco de opções de entrega (Envio/Retirar) comentado e o estado morto associado (`delivery`/`setDelivery`) em `price-box.tsx`, já que não está implementado e não faz parte deste escopo.

## Capabilities

### New Capabilities
_Nenhuma — a mudança estende comportamento de uma capability já existente._

### Modified Capabilities
- `product-detail-page`: o requirement "Price box com CTAs" ganha comportamento de seleção de variação (nova interação, ligada à tabela de especificações) e o botão "Comprar agora" passa a ter comportamento funcional definido (hoje o spec já descreve o botão existindo, mas não define nenhum comportamento ao clicar). O requirement "Tabela de especificações" passa a descrever linhas selecionáveis em vez de apenas informativas.

## Impact

- **Frontend** (`Portal.Mercado-SemiLivre`, único repo com permissão de edição nesta mudança):
  - `src/app/(home)/produto/[id]/page.tsx` — passa a envolver `PriceBox`/`ProductSpecs` em um novo Client Component de estado compartilhado.
  - `src/app/(home)/produto/[id]/_components/price-box.tsx` — novo `onClick` em "Comprar agora", recebe variação selecionada via props, remove bloco morto de entrega.
  - `src/app/(home)/produto/[id]/_components/product-specs.tsx` — vira (ou ganha uma variante) Client Component para suportar seleção.
  - `src/app/(home)/carrinho/actions.ts` — `addToCart` passa a retornar o `id` do item criado.
- **Backend** (`Mercado-SemiLivre.api`): nenhuma mudança necessária — `POST /cart/items` já retorna o `CartItem` criado com `id` conforme spec `cart-api` existente; esta mudança é puramente de consumo no frontend.
- Nenhuma migração de banco de dados, nenhuma mudança de contrato de API pública.
