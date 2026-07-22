## Purpose

Especifica o endpoint de backend de cotação de frete, integrado à API da Melhor Envio, incluindo validação de entrada, cache de cotações, tratamento de indisponibilidade e proteção do token de autenticação.

---

## Requirements

### Requirement: Cotação de frete via Melhor Envio
O backend SHALL expor um endpoint `POST /shipping/quote` que recebe um CEP de destino e uma lista de itens do carrinho, e retorna as opções de frete disponíveis (transportadora, serviço, prazo em dias úteis e valor), consultando a API da Melhor Envio.

#### Scenario: Cotação bem-sucedida
- **WHEN** o endpoint recebe um CEP de destino válido e ao menos um item com quantidade
- **THEN** o sistema monta o payload de pacotes (peso/dimensões padrão por item), consulta a Melhor Envio e retorna uma lista de opções ordenadas por valor crescente

#### Scenario: CEP de destino inválido
- **WHEN** o endpoint recebe um CEP que não possui 8 dígitos numéricos
- **THEN** o sistema retorna erro de validação HTTP 400 sem chamar a Melhor Envio

#### Scenario: Carrinho vazio
- **WHEN** o endpoint recebe uma lista de itens vazia
- **THEN** o sistema retorna erro de validação HTTP 400 sem chamar a Melhor Envio

---

### Requirement: Cache de cotações
O sistema SHALL reutilizar cotações recentes para a mesma combinação de CEP de destino e conteúdo do carrinho, evitando chamadas repetidas à Melhor Envio dentro de uma janela de 10 minutos.

#### Scenario: Cotação repetida dentro do TTL
- **WHEN** uma cotação é solicitada com o mesmo CEP de destino e mesmos itens de uma cotação feita há menos de 10 minutos
- **THEN** o sistema retorna o resultado em cache sem chamar novamente a Melhor Envio

#### Scenario: Cotação expirada
- **WHEN** uma cotação é solicitada com o mesmo CEP de destino e itens de uma cotação feita há mais de 10 minutos
- **THEN** o sistema descarta o cache e consulta a Melhor Envio novamente

---

### Requirement: Indisponibilidade da API externa
O sistema SHALL retornar um erro tratável quando a Melhor Envio estiver indisponível, sem expor detalhes internos da integração.

#### Scenario: Timeout ou erro 5xx da Melhor Envio
- **WHEN** a chamada à Melhor Envio falha por timeout ou retorna erro 5xx
- **THEN** o endpoint retorna HTTP 503 com uma mensagem genérica indicando indisponibilidade temporária do cálculo de frete

#### Scenario: Circuit-breaker após falhas consecutivas
- **WHEN** ocorrem 3 falhas consecutivas na chamada à Melhor Envio
- **THEN** o sistema para de chamar a API externa por 1 minuto e retorna HTTP 503 imediatamente para novas solicitações nesse intervalo

---

### Requirement: Token da Melhor Envio protegido no backend
O token de autenticação da Melhor Envio SHALL ser armazenado apenas em variável de ambiente do backend, nunca exposto em respostas de API ou código client-side.

#### Scenario: Resposta da API não vaza credenciais
- **WHEN** o endpoint `POST /shipping/quote` retorna uma resposta, com sucesso ou erro
- **THEN** o corpo da resposta não contém o token de autenticação da Melhor Envio nem a URL base autenticada
