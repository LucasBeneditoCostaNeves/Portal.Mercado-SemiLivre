## 1. Configuração e credenciais

- [ ] 1.1 Criar conta de desenvolvedor/aplicação no sandbox da Melhor Envio e obter token de teste (ação manual do usuário — fora do alcance da implementação automatizada)
- [x] 1.2 Adicionar `MELHOR_ENVIO_TOKEN`, `MELHOR_ENVIO_BASE_URL` e `SHIPPING_ORIGIN_CEP` ao `.env.example` e `.env` do backend
- [x] 1.3 Documentar no README/CLAUDE.md do backend o pré-requisito de conta Melhor Envio (sandbox vs produção)

## 2. Backend: entidades e contrato

- [x] 2.1 Criar tipos `ShippingQuote`/`ShippingPackage`/`ShippingQuoteInput` (transportadora, serviço, prazo em dias, valor) — `src/infra/http/modules/shipping/shipping.types.ts` (seguindo o padrão dos módulos HTTP mais recentes como `cart`/`favorites`, em vez do padrão `entities` mais antigo do `address`)
- [x] 2.2 Criar `ShippingGateway.ts` (abstract class com `calculate(input): Promise<ShippingQuote[]>`) — `src/infra/http/modules/shipping/gateway/ShippingGateway.ts`
- [x] 2.3 Definir DTOs de request/response do endpoint `POST /shipping/quote` (zod + `nestjs-zod`) — `src/infra/http/modules/shipping/schemas/shipping.schemas.ts` e `dto/shipping.dto.ts`

## 3. Backend: integração com Melhor Envio

- [x] 3.1 Implementar `MelhorEnvioShippingGateway` usando `fetch` nativo, montando o payload de pacotes com peso/dimensões padrão por item
- [x] 3.2 Mapear a resposta da Melhor Envio para `ShippingQuote[]`, ordenando por valor crescente
- [x] 3.3 Tratar erros de rede/timeout/5xx lançando `ShippingQuoteUnavailableError`
- [x] 3.4 Implementar circuit-breaker simples (3 falhas seguidas → bloqueia novas chamadas por 1 minuto)
- [x] 3.5 Escrever testes unitários do gateway com mocks de resposta da Melhor Envio (sucesso, erro, timeout) — 5 testes, todos passando

## 4. Backend: cache e use case

- [x] 4.1 Implementar cache em memória por `${destinationCep}:${hash(items)}` com TTL de 10 minutos
- [x] 4.2 Criar `ShippingService.quote` orquestrando validação de CEP/itens, cache e chamada ao gateway (validação em nível de DTO via zod; orquestração no service)
- [x] 4.3 Escrever testes do use case (cache hit, cache expirado, circuit-breaker) — 3 testes, todos passando

## 5. Backend: endpoint HTTP

- [x] 5.1 Criar controller `POST /shipping/quote` validando CEP (8 dígitos) e itens não vazios (HTTP 400 caso inválido, via `ZodValidationPipe`)
- [x] 5.2 Mapear `ShippingQuoteUnavailableError` para HTTP 503 com mensagem genérica (`DomainExcepionFilter`)
- [x] 5.3 Registrar `ShippingModule` no módulo raiz da aplicação
- [ ] 5.4 Escrever teste e2e do endpoint — não há precedente de testes e2e por módulo neste repo (apenas `test/app.e2e-spec.ts` genérico); cobertura ficou concentrada em testes unitários do gateway e do service (3.5, 4.3). Considerar adicionar se o projeto adotar e2e por módulo no futuro.

## 6. Frontend: client de API

- [x] 6.1 Criar função de client (fetch nativo) para `POST /shipping/quote` — `src/services/shipping.service.ts`
- [x] 6.2 Tipar a resposta (transportadora, serviço, prazo, valor) — `src/types/shipping.ts`

## 7. Frontend: página `/checkout/frete`

- [x] 7.1 Criar rota `app/(checkout)/checkout/frete` como Server Component, redirecionando não autenticados para `/login`
- [x] 7.2 Redirecionar para `/checkout/endereco` se não houver endereço/CEP nos `searchParams`
- [x] 7.3 Buscar cotação no carregamento da página e renderizar lista de opções (transportadora, serviço, prazo, valor)
- [x] 7.4 Implementar estado vazio (nenhuma opção) com CTA para voltar ao endereço
- [x] 7.5 Implementar estado de erro com botão "Tentar novamente"
- [x] 7.6 Implementar seleção de opção (client component) com botão "Continuar" desabilitado até haver seleção
- [x] 7.7 Implementar navegação: "Continuar" → `/checkout/pagamento` passando opção de frete via `searchParams`; "Voltar" → `/checkout/endereco`

## 8. Frontend: indicador de progresso e integração com endereço

- [x] 8.1 Atualizar componente de indicador de progresso do checkout incluindo o step "Frete" entre Endereço e Pagamento
- [x] 8.2 Atualizar `/checkout/endereco` para navegar para `/checkout/frete` (em vez de `/checkout/pagamento`) passando CEP do endereço selecionado
- [ ] 8.3 Atualizar resumo/total exibido em `/checkout/pagamento` para somar o valor do frete escolhido — a rota `/checkout/pagamento` ainda não existe no projeto (faz parte da change `stripe-checkout-integration`, ainda não iniciada). A página `/checkout/frete` já repassa `shippingCarrier`/`shippingService`/`shippingDeliveryDays`/`shippingPrice` via `searchParams`, prontos para serem consumidos quando essa rota for implementada.

## 9. Validação end-to-end

- [ ] 9.1 Rodar o fluxo completo manualmente no sandbox (carrinho → endereço → frete → pagamento) e confirmar valores exibidos — requer token real de sandbox da Melhor Envio (task 1.1) e a rota `/checkout/pagamento` (fora de escopo desta change)
- [x] 9.2 Confirmar que o token da Melhor Envio não aparece em nenhuma resposta HTTP — token só é lido de `process.env` dentro do gateway backend, nunca incluído no corpo da resposta nem enviado ao frontend
- [x] 9.3 Rodar suíte de testes do backend (`npm test`) — testes novos (8) passam; typecheck do backend e do frontend sem erros introduzidos por esta change
