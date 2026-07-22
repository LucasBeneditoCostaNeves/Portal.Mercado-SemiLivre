## 1. Serviço de CEP

- [x] 1.1 Criar `src/types/cep.ts` com o tipo `CepResult` (`{ found: true; street: string; neighborhood: string; city: string; state: string } | { found: false }`)
- [x] 1.2 Criar `src/services/cep.service.ts` com `getAddressByCep(cep: string): Promise<CepResult>`, usando `fetch` nativo contra `https://viacep.com.br/ws/{cep}/json/`, timeout de 5s e tratamento do campo `erro` retornado pela API para CEP inexistente

## 2. Hook de busca compartilhado

- [x] 2.1 Criar `src/hooks/use-cep-lookup.ts` expondo `{ lookup(cep: string, onFound: (data) => void), loading, error }`
- [x] 2.2 Implementar debounce de 300ms e disparo automático apenas quando o CEP (sem máscara) atingir 8 dígitos
- [x] 2.3 Mapear estados de erro do hook para as mensagens "CEP não encontrado" e "Não foi possível buscar o CEP, preencha manualmente"

## 3. Integração no modal de novo endereço

- [x] 3.1 Em `add-address-modal.tsx`, usar `useCepLookup` para disparar a busca a partir do `handleChange` do campo CEP
- [x] 3.2 Preencher `street`, `city`, `state` no `form` quando `onFound` for chamado, mantendo `number` e `complement` intactos
- [x] 3.3 Exibir indicador de carregamento junto ao campo CEP enquanto `loading` for `true`
- [x] 3.4 Exibir mensagem de erro do hook no `Field` de CEP quando `error` estiver presente

## 4. Integração no modal de edição de endereço

- [x] 4.1 Repetir a integração 3.1–3.4 em `edit-address-modal.tsx`, preservando o preenchimento inicial do formulário a partir do endereço existente (a busca só deve disparar por nova digitação do usuário, não ao abrir o modal com dados já carregados)

## 5. Verificação

- [ ] 5.1 Testar manualmente: CEP válido preenche logradouro/cidade/estado nos dois modais
- [ ] 5.2 Testar manualmente: CEP inexistente exibe erro e mantém campos editáveis
- [ ] 5.3 Testar manualmente: falha simulada de rede exibe mensagem de fallback e não bloqueia o formulário
- [ ] 5.4 Testar manualmente: edição manual dos campos autopreenchidos funciona normalmente
- [x] 5.5 Rodar lint/typecheck do projeto
