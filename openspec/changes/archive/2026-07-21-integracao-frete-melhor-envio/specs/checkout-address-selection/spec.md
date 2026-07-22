## MODIFIED Requirements

### Requirement: Navegação entre steps
A página SHALL permitir ao usuário avançar para o próximo step ou retornar ao carrinho.

#### Scenario: Avançar com endereço selecionado
- **WHEN** o usuário possui um endereço selecionado e clica em "Continuar"
- **THEN** o sistema navega para o próximo step do checkout (`/checkout/frete`) passando o ID e o CEP do endereço selecionado via `searchParams`

#### Scenario: Retornar ao carrinho
- **WHEN** o usuário clica em "Voltar ao carrinho"
- **THEN** o sistema navega para `/carrinho`

---

### Requirement: Indicador de progresso do checkout
A página SHALL exibir um indicador visual do step atual dentro do fluxo de checkout.

#### Scenario: Step 2 ativo no indicador
- **WHEN** o usuário acessa `/checkout/endereco`
- **THEN** o indicador de steps mostra "Endereço" como step atual, dentro de um fluxo de 4 steps (Carrinho, Endereço, Frete, Pagamento), com "Carrinho" como step anterior (concluído)
