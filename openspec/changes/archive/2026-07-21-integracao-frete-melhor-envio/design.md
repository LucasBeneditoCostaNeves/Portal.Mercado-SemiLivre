## Context

O backend (`Mercado-SemiLivre.api`, NestJS) já segue Clean Architecture com o padrão `entity` + `repository` (abstract class/interface) + `useCase` por módulo (ver `src/modules/address`). Não existe hoje módulo de `cart`/`order` no backend — o carrinho e o fluxo de checkout (`stripe-checkout-integration`, ainda em andamento) vivem majoritariamente no frontend. Isso significa que a integração de frete precisa funcionar de forma desacoplada de um módulo de pedidos que ainda não existe: a cotação é stateless (CEP origem + CEP destino + itens → opções de frete) e a persistência da opção escolhida deve se acoplar ao que o fluxo de checkout já usa (searchParams entre steps), sem depender de um `Order` entity que ainda não foi desenhado.

O frontend (Next.js) usa Server Components por padrão e Server Actions para mutações, com fetch nativo para chamar o backend (não Axios — preferência já registrada). O checkout atual tem indicador de progresso com 3 steps (Carrinho → Endereço → Pagamento).

A Melhor Envio expõe uma API REST (`https://sandbox.melhorenvio.com.br` em dev, `https://melhorenvio.com.br` em produção) autenticada por Bearer token de aplicação, com endpoint `POST /api/v2/me/shipment/calculate` que aceita CEP origem/destino e um array de pacotes (peso, dimensões, valor) e retorna uma lista de cotações por transportadora/serviço.

## Goals / Non-Goals

**Goals:**
- Cotar frete real (múltiplas transportadoras) a partir do carrinho e do CEP de destino selecionado no checkout.
- Manter o token da Melhor Envio apenas no backend (nunca exposto ao client).
- Degradar graciosamente quando a API externa estiver indisponível ou fora de cota gratuita.
- Manter o padrão arquitetural existente (entity/repository/useCase) para o novo módulo `shipping`.

**Non-Goals:**
- Gerar etiqueta de postagem, comprar frete ou rastrear encomendas (requer o fluxo de pedidos, fora de escopo aqui).
- Suportar múltiplos depósitos/CEPs de origem por vendedor (o projeto tem um único "vendedor" simulado; CEP de origem é uma constante de configuração).
- Calcular peso/dimensões reais dos produtos automaticamente a partir de atributos não existentes — assume-se um valor padrão por item (ou por categoria) quando o produto não tiver peso/dimensões cadastrados.

## Decisions

**1. Proxy backend em vez de chamar a Melhor Envio direto do client**
O client Next.js nunca deve conter o token da Melhor Envio. O backend expõe `POST /shipping/quote` que recebe `{ destinationCep, items[] }`, monta o payload da Melhor Envio (com o CEP de origem fixo via env var) e repassa a resposta normalizada. Alternativa considerada: Server Action no Next.js chamando a Melhor Envio direto (token em env do frontend) — rejeitada porque foge do padrão de Server Actions apenas para orquestração e duplica lógica de negócio que deveria estar no backend (regra do projeto: lógica de negócio em Services/Use Cases, não em componentes).

**2. Módulo `shipping` no backend seguindo o padrão entity/repository/useCase**
- `entities/ShippingQuote.ts`: representa uma opção cotada (transportadora, serviço, prazo em dias, valor).
- `repositories/ShippingGateway.ts`: abstract class com `abstract calculate(input): Promise<ShippingQuote[]>` — nome "Gateway" em vez de "Repository" porque não persiste dados, apenas integra com serviço externo (mantém a convenção do projeto mas sinaliza a natureza diferente).
- `repositories/MelhorEnvioShippingGateway.ts`: implementação concreta usando `fetch` nativo.
- `useCases/quoteShippingUseCase/quoteShippingUseCase.ts`: orquestra a chamada, aplica cache e trata erros.
- Isso permite trocar de provedor de frete (ex.: Frenet, SuperFrete) no futuro apenas implementando outro `ShippingGateway`, sem tocar no use case ou controller (Dependency Inversion).

**3. Peso/dimensões dos itens**
Produtos hoje não têm campos de peso/dimensões (a confirmar contra `catalog-products-api`). Decisão: usar um pacote-padrão fixo por item (ex.: 300g, 16x11x2cm — envelope pequeno, valores mínimos aceitos pela Melhor Envio) multiplicado pela quantidade, exceto para itens com peso já cadastrado. Alternativa (calcular dimensões reais) fica como Open Question — depende de dado que pode não existir no catálogo.

**4. Cache de cotações**
Cache em memória (mesmo padrão de `AddressRepositoryInMemory` já usado no projeto para dev) com chave `${destinationCep}:${hash(items)}` e TTL de 10 minutos, evitando estourar o limite de requisições gratuitas da Melhor Envio durante navegação/retorno no checkout. Alternativa (cache em banco) rejeitada por ser dado transiente sem valor de persistência longa.

**5. Novo step de checkout `/checkout/frete`**
Inserido entre endereço e pagamento porque a Melhor Envio precisa do CEP de destino (já coletado no step anterior) antes de cotar, e o valor do frete precisa estar disponível antes do resumo de pagamento. O indicador de progresso passa de 3 para 4 steps.

**6. Tratamento de erro/indisponibilidade**
Se a chamada à Melhor Envio falhar (timeout, 5xx, rate limit), o use case retorna um erro de domínio específico (`ShippingQuoteUnavailableError`); o controller mapeia para HTTP 503; o frontend exibe estado de erro com botão "Tentar novamente" na página `/checkout/frete`, sem travar o restante do checkout (usuário pode voltar ao endereço ou tentar de novo).

## Risks / Trade-offs

- **[Risk]** Limite de requisições gratuitas da Melhor Envio pode ser atingido em picos de tráfego → **Mitigação**: cache de 10 min por CEP+carrinho, e circuit-breaker simples (se 3 falhas seguidas, retorna erro imediato sem nova chamada por 1 min).
- **[Risk]** Ambiente sandbox da Melhor Envio pode ter dados/transportadoras diferentes do ambiente de produção → **Mitigação**: variável `MELHOR_ENVIO_BASE_URL` documentada no `.env.example`, sandbox usado em dev/staging.
- **[Risk]** Falta de peso/dimensões reais no catálogo gera cotações pouco realistas → **Mitigação**: pacote-padrão documentado como limitação conhecida no proposal; abre-se Open Question para uma fase futura de cadastro de peso por produto.
- **[Trade-off]** Cache em memória não sobrevive a restart/múltiplas instâncias do backend → aceitável para o escopo atual (mesma limitação já aceita em `AddressRepositoryInMemory`); se o projeto migrar para múltiplas instâncias, precisará de cache distribuído (Redis), fora de escopo aqui.

## Open Questions

- Produtos deveriam ganhar campos `weight`/`dimensions` no catálogo agora, ou o pacote-padrão é aceitável para esta fase? (Assumindo pacote-padrão por ora.)
- O CEP de origem (depósito/vendedor) deve ser uma env var fixa ou configurável via painel admin/fornecedor no futuro? (Assumindo env var fixa nesta fase.)
