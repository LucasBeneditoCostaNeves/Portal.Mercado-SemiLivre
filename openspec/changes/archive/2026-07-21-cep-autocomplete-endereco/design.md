## Context

`add-address-modal.tsx` e `edit-address-modal.tsx` são Client Components com formulário controlado (`useState`) e mesma estrutura de campos (`cep`, `street`, `number`, `complement`, `city`, `state`), duplicada entre os dois arquivos. O CEP já é mascarado no client via `maskCep` (`src/lib/masks.ts`). O projeto usa `fetch` nativo para chamadas HTTP (nunca Axios, ver convenção do projeto) e organiza chamadas externas em `src/services/*.service.ts`.

## Goals / Non-Goals

**Goals:**
- Buscar Logradouro, Cidade e Estado automaticamente quando o usuário terminar de digitar um CEP válido (8 dígitos).
- Manter Número e Complemento sempre como preenchimento manual.
- Permitir que o usuário sobrescreva manualmente qualquer campo autopreenchido.
- Tratar CEP inexistente ou falha de rede sem travar o formulário.
- Reaproveitar a mesma lógica de busca entre os dois modais (novo e editar endereço).

**Non-Goals:**
- Cálculo de frete por CEP (feature separada, fora de escopo aqui).
- Validação server-side do CEP/endereço no backend (`actions.ts` não muda).
- Autocomplete de endereço por digitação livre (busca por rua/cidade) — apenas busca direta por CEP.

## Decisions

- **Provedor de CEP: ViaCEP (`https://viacep.com.br/ws/{cep}/json/`)**
  Escolhido por ser gratuito, sem necessidade de API key, alta disponibilidade e resposta simples em JSON. Alternativa considerada: BrasilAPI — também viável, mas ViaCEP é o padrão de mercado mais usado em clones do Mercado Livre e retorna os campos necessários (`logradouro`, `localidade`, `uf`) diretamente.

- **Camada de serviço dedicada `src/services/cep.service.ts`**
  Segue a convenção Clean Architecture do projeto (lógica de acesso a dados fora dos componentes). Expõe uma função `getAddressByCep(cep: string): Promise<CepResult>` usando `fetch` nativo. Retorna um tipo discriminado (`{ found: true, ...campos } | { found: false }`) em vez de lançar exceção para "CEP não encontrado", já que esse é um fluxo esperado, não um erro excepcional. Falhas de rede/HTTP continuam lançando erro, tratado no componente.

- **Hook compartilhado `useCepLookup`**
  Em vez de duplicar a lógica de busca/estado (`loading`, `error`) em cada modal, criar um hook `src/hooks/use-cep-lookup.ts` que recebe um callback `onFound(data)` e expõe `{ lookup, loading, error }`. Os dois modais chamam `lookup(cep)` e usam o callback para popular `street`, `city`, `state` via `setForm`. Isso evita duplicar a chamada HTTP e o estado de loading/erro entre `add-address-modal.tsx` e `edit-address-modal.tsx`, sem forçar uma refatoração maior dos dois componentes (que já compartilham bastante estrutura, mas essa unificação fica fora de escopo).

- **Gatilho da busca: quando o CEP atinge 8 dígitos (não em `onBlur`)**
  Dispara a busca assim que a máscara detecta 8 dígitos digitados/colados, dando feedback mais rápido que esperar o campo perder foco. Debounce leve (300ms) para evitar disparo duplicado durante colagem/digitação rápida.

- **Campos autopreenchidos continuam editáveis**
  Não usar `readOnly`/`disabled` em Logradouro, Cidade e Estado — a API pode retornar dados incompletos (CEPs de área rural, por exemplo, às vezes vêm sem logradouro), então o usuário deve poder corrigir manualmente.

## Risks / Trade-offs

- [ViaCEP fora do ar ou lento] → Timeout curto (ex: 5s) no `fetch`; em caso de falha, exibir mensagem "Não foi possível buscar o CEP, preencha manualmente" e liberar os campos para digitação, sem bloquear o formulário.
- [CEP não encontrado] → Exibir erro inline no campo CEP ("CEP não encontrado") e manter os demais campos vazios e editáveis.
- [Divergência de UF retornada vs. campo `maxLength=2` já existente] → ViaCEP retorna `uf` já em 2 letras maiúsculas, compatível com o campo atual sem transformação extra.
- [Duplicação de lógica entre os dois modais] → Mitigado pelo hook `useCepLookup` compartilhado.

## Migration Plan

Mudança aditiva e client-side apenas; não requer migração de dados nem alteração de contrato de API backend. Deploy direto, sem flag de feature necessária dado o escopo pequeno e isolado.
