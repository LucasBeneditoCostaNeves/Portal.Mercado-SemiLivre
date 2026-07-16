## 1. Server action de carrinho

- [x] 1.1 Ajustar `addToCart` em `src/app/(home)/carrinho/actions.ts` para capturar o corpo da resposta de `POST /cart/items` e retornar `{ success: true, cartItemId: string }` em vez de descartar a resposta.
- [x] 1.2 Conferir/ajustar o tipo de retorno de `addToCart` nos demais chamadores existentes (ex.: onde já é usado no carrinho) para garantir que o campo novo não quebra nenhum consumo atual.

## 2. Estado compartilhado de variação selecionada

- [x] 2.1 Criar `ProductPurchasePanel` (Client Component) em `src/app/(home)/produto/[id]/_components/product-purchase-panel.tsx`, recebendo a lista de variações e os demais dados necessários ao `PriceBox` (preço base, parcelamento, frete grátis, productId).
- [x] 2.2 Implementar `useState<string>` para `selectedVariationId`, inicializado com a primeira variação com `quantity > 0` (fallback: `variations[0]?.id ?? ''` se nenhuma tiver estoque).
- [x] 2.3 Atualizar `page.tsx` para renderizar `ProductPurchasePanel` no lugar da renderização direta de `PriceBox`, passando `product.variations` e os campos hoje passados a `PriceBox`.

## 3. Tabela de especificações selecionável

- [x] 3.1 Converter `product-specs.tsx` em Client Component (`'use client'`), consumindo `selectedVariationId`/`selectVariation` via `useSelectedVariation()` do `ProductPurchasePanel`.
- [x] 3.2 Tornar cada linha clicável (`<button>` por linha, com `aria-pressed` conforme seleção) e adicionar indicação visual distinta para a linha selecionada, usando os tokens de cor do design system (nunca hex literal).
- [x] 3.3 Linhas com `quantity === 0` não disparam a seleção ao clicar e comunicam visualmente indisponibilidade (opacidade reduzida + `cursor-not-allowed`), sem impedir a leitura da informação.
- [x] 3.4 Garantir navegação por teclado (Tab entre linhas, Enter/Espaço para selecionar) — resolvido nativamente ao usar `<button>` em vez de `<div>`.

## 4. Price box reativo à variação selecionada

- [x] 4.1 Atualizar `PriceBox` para receber a variação selecionada (preço, parcelamento, `variationId`) via `useSelectedVariation()` do `ProductPurchasePanel`, em vez de props fixas calculadas em `page.tsx`.
- [x] 4.2 Remover o bloco de opções de entrega comentado (linhas 81-112 atuais) e o estado `delivery`/`setDelivery` não utilizado.
- [x] 4.3 Desabilitar "Adicionar ao carrinho" e "Comprar agora" quando não houver `variationId` válido selecionado.

## 5. Botão "Comprar agora" funcional

- [x] 5.1 Implementar `onClick` em "Comprar agora": chama `addToCart(selectedVariationId, 1)`.
- [x] 5.2 Em caso de sucesso, redirecionar com `useRouter().push('/checkout/endereco?itens=' + cartItemId)`.
- [x] 5.3 Em caso de erro, exibir toast de erro (mesmo padrão usado por "Adicionar ao carrinho") e permanecer na página, sem navegar.
- [x] 5.4 Adicionar estado de carregamento visual no botão "Comprar agora" ("Processando...") — usa um `useTransition` próprio (`isBuyingNow`), separado do de "Adicionar ao carrinho", para que os dois rótulos não se confundam.

## 6. Verificação

- [x] 6.1 ⚠️ Não foi possível testar interativamente (sem ferramenta de automação de navegador nesta sessão). Verificado que os dados semeados hoje têm **apenas 1 variação por produto** (confirmado via `GET /catalog/products/:id` contra o backend local) — não há produto real no banco atual para exercitar múltiplas variações lado a lado. A lógica em si (`ProductPurchasePanel`/`ProductSpecs`) é genérica para N variações e foi validada via SSR: o preço exibido bate com a variação selecionada por padrão (`R$ 49,99` para "Calvin Klein CK One", linha com `aria-pressed="true"`).
- [ ] 6.2 Não testado interativamente (requer sessão autenticada + clique real). Verificado por leitura de código: `handleBuyNow` chama `addToCart` e usa `result.cartItemId` (agora devolvido pela action) para `router.push`. Recomendo QA manual no navegador antes de mergear.
- [ ] 6.3 Não testado interativamente. Verificado por leitura de código: caminho de erro cai em `toast.error(...)` e faz `return` antes do `router.push`, então não navega.
- [ ] 6.4 Não testado interativamente (não há produto sem estoque nos dados atuais para reproduzir). Verificado por leitura de código: `isDisabled` cobre `!selectedVariationId`, que só fica vazio quando não há nenhuma variação (`pickInitialVariationId` cai para `''` só se `variations` estiver vazio).
- [x] 6.5 Resolvido por construção: linhas da tabela usam `<button>` nativo (Tab e Enter/Espaço funcionam sem handlers customizados); não testado com leitor de tela real nesta sessão.
- [x] 6.6 `npx tsc --noEmit` limpo; `npm run lint` sem novos erros/warnings nos arquivos tocados (os 150 problemas reportados são todos pré-existentes em outros arquivos, confirmado por grep no output do lint pelos nomes dos arquivos desta mudança).
