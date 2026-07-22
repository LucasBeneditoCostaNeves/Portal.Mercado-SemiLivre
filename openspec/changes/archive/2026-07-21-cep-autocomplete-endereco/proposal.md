## Why

Hoje o usuário precisa digitar manualmente logradouro, cidade e estado ao cadastrar um endereço, o que gera atrito, erros de digitação e diverge da experiência do Mercado Livre real, onde o CEP autocompleta esses campos. Integrar uma API pública de CEP (ViaCEP) resolve isso com baixo custo de implementação.

## What Changes

- Criar um serviço de consulta de CEP (`cep.service.ts`) que busca dados de endereço via API pública (ViaCEP) a partir de um CEP de 8 dígitos.
- Ao completar a digitação do CEP (8 dígitos) nos formulários de endereço, disparar a busca automaticamente e preencher Logradouro, Cidade e Estado.
- Número e Complemento continuam sendo preenchidos manualmente pelo usuário.
- Exibir estado de carregamento (ex: "Buscando CEP...") enquanto a consulta está em andamento.
- Exibir mensagem de erro no campo CEP quando o CEP não for encontrado ou a consulta falhar, sem bloquear o preenchimento manual dos demais campos.
- Permitir que o usuário edite manualmente os campos autopreenchidos, caso a API retorne dado incorreto ou incompleto.
- Aplicar a integração em `add-address-modal.tsx` (novo endereço) e `edit-address-modal.tsx` (editar endereço).

## Capabilities

### New Capabilities
- `cep-lookup`: consulta de endereço por CEP via API externa e autopreenchimento de campos nos formulários de endereço (novo e edição).

### Modified Capabilities
- `checkout-address-selection`: o cenário "Campos obrigatórios do formulário de endereço" passa a incluir o comportamento de autopreenchimento via CEP (logradouro, cidade e estado preenchidos automaticamente, permanecendo editáveis).

## Impact

- Novo arquivo `src/services/cep.service.ts` (chamada à API pública de CEP via `fetch`, sem client Axios, conforme convenção do projeto).
- `src/app/(checkout)/checkout/endereco/_components/add-address-modal.tsx`: dispara busca de CEP no `onChange`/`onBlur` do campo CEP e preenche os demais campos.
- `src/app/(checkout)/checkout/endereco/_components/edit-address-modal.tsx`: mesmo comportamento, preservando a edição de endereço existente.
- Nenhuma mudança de API backend necessária — a integração é apenas com a API pública externa de CEP, consumida do client.
- Sem impacto em `actions.ts` ou nos tipos de `Address`/`CreateAddressPayload` (estrutura de campos já existente é suficiente).
