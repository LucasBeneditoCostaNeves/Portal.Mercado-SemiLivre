## Why

Hoje o checkout do Portal Mercado SemiLivre não calcula frete real: não há cotação de valor nem prazo de entrega antes da finalização da compra, o que é um dos pilares da experiência de um marketplace como o Mercado Livre. A API oficial dos Correios (SIGEP Web / API REST) exige contrato comercial e cartão de postagem, inviável para o escopo deste projeto. A **Melhor Envio** oferece uma API REST gratuita (ambiente sandbox + tier gratuito) que cota múltiplas transportadoras (Correios, Jadlog, Azul Cargo) sem necessidade de contrato direto, tornando viável reproduzir essa funcionalidade fielmente.

## What Changes

- Adicionar integração com a API da Melhor Envio para cotação de frete (`POST /api/v2/me/shipment/calculate`) a partir do CEP de destino e dos itens do carrinho (peso, dimensões, valor declarado).
- Novo step no fluxo de checkout (`/checkout/frete`, entre `/checkout/endereco` e `/checkout/pagamento`) para o usuário escolher entre as opções de transportadora/prazo/valor retornadas.
- Novo endpoint no backend (`POST /shipping/quote`) que atua como proxy autenticado para a API da Melhor Envio, evitando expor o token no client.
- Cache de cotações por combinação (CEP origem + CEP destino + assinatura do carrinho) com TTL curto, para reduzir chamadas repetidas à API externa.
- Persistir a opção de frete escolhida (transportadora, prazo, valor) associada ao pedido, para exibição no resumo e no histórico.
- Tratamento de indisponibilidade da API externa: fallback com mensagem de erro amigável e opção de tentar novamente, sem bloquear permanentemente o checkout.
- **Fora de escopo nesta fase**: geração de etiqueta de postagem e rastreamento pós-compra (ficam para uma fase futura, quando o fluxo de pedidos/admin de envio existir).

## Capabilities

### New Capabilities
- `shipping-quote-api`: endpoint backend que consulta a Melhor Envio e retorna opções de frete normalizadas (transportadora, serviço, prazo em dias úteis, valor) para um CEP de destino e um conjunto de itens.
- `checkout-shipping-selection`: página `/checkout/frete`, exibindo as opções cotadas, permitindo seleção de uma delas e avançando para o pagamento com o valor de frete somado ao total.

### Modified Capabilities
- `checkout-address-selection`: ao avançar do endereço, o destino passa a navegar para `/checkout/frete` (em vez de ir direto para `/checkout/pagamento`), passando o CEP selecionado.

## Impact

- **Frontend**: nova rota `/checkout/frete`, novo componente de indicador de progresso (3 steps: Carrinho → Endereço → Frete → Pagamento, ajustar de 3 para 4), client de API para o novo endpoint de cotação.
- **Backend**: novo módulo `shipping` (Clean Architecture: entity, repository/gateway para Melhor Envio, use case `quoteShippingUseCase`, controller), variável de ambiente `MELHOR_ENVIO_TOKEN` e `MELHOR_ENVIO_BASE_URL` (sandbox vs produção), CEP de origem configurável (endereço do "vendedor"/depósito).
- **Dependências**: nenhuma lib nova obrigatória no backend além do `fetch` nativo do Node (conforme preferência já registrada de não usar Axios); pode requerer tipos TypeScript para a resposta da Melhor Envio.
- **Terceiros**: conta gratuita na Melhor Envio (sandbox para desenvolvimento, produção depois exige CNPJ/CPF verificado — a documentar como pré-requisito operacional, não técnico).
