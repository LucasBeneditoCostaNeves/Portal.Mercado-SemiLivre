## Purpose

Especifica a página `/checkout/frete` (Step 3 do fluxo de checkout), incluindo controle de acesso, exibição das opções de frete cotadas via Melhor Envio, seleção de uma opção, indicador de progresso do checkout e navegação entre steps.

---

## Requirements

### Requirement: Acesso autenticado à página de seleção de frete
A página `/checkout/frete` SHALL redirecionar usuários não autenticados para `/login` antes de renderizar qualquer conteúdo, e SHALL exigir que um endereço já tenha sido selecionado no step anterior.

#### Scenario: Usuário não autenticado é redirecionado
- **WHEN** um usuário sem sessão válida acessa `/checkout/frete`
- **THEN** o sistema redireciona para `/login`

#### Scenario: Acesso sem endereço selecionado
- **WHEN** um usuário autenticado acessa `/checkout/frete` sem ter selecionado um endereço no step anterior
- **THEN** o sistema redireciona para `/checkout/endereco`

---

### Requirement: Exibição das opções de frete cotadas
A página SHALL exibir as opções de frete retornadas pelo endpoint de cotação, para o CEP do endereço selecionado.

#### Scenario: Cotação carregada com sucesso
- **WHEN** a página carrega e a cotação retorna ao menos uma opção
- **THEN** cada opção é exibida com transportadora, serviço, prazo estimado em dias úteis e valor

#### Scenario: Nenhuma opção disponível
- **WHEN** a cotação retorna uma lista vazia de opções para o CEP informado
- **THEN** a página exibe uma mensagem informando que não há opções de frete disponíveis para o endereço e oferece a opção de voltar ao step de endereço

#### Scenario: Falha na cotação
- **WHEN** o endpoint de cotação retorna erro (ex.: indisponibilidade da Melhor Envio)
- **THEN** a página exibe uma mensagem de erro amigável com um botão "Tentar novamente"

---

### Requirement: Seleção de opção de frete
A página SHALL permitir que o usuário selecione exatamente uma opção de frete entre as cotadas.

#### Scenario: Seleção de uma opção
- **WHEN** o usuário clica em uma opção de frete
- **THEN** a opção é marcada como selecionada e as demais são desmarcadas

#### Scenario: Nenhuma opção selecionada bloqueia avanço
- **WHEN** o usuário tenta prosseguir sem selecionar nenhuma opção de frete
- **THEN** o botão de continuar permanece desabilitado e nenhuma navegação ocorre

---

### Requirement: Indicador de progresso do checkout com 4 steps
A página SHALL exibir um indicador visual do step atual, refletindo os 4 steps do checkout (Carrinho, Endereço, Frete, Pagamento).

#### Scenario: Step 3 ativo no indicador
- **WHEN** o usuário acessa `/checkout/frete`
- **THEN** o indicador de steps mostra "Frete" como step atual, com "Carrinho" e "Endereço" como concluídos

---

### Requirement: Navegação entre steps de frete
A página SHALL permitir ao usuário avançar para o pagamento com a opção de frete escolhida ou retornar ao step de endereço.

#### Scenario: Avançar com frete selecionado
- **WHEN** o usuário possui uma opção de frete selecionada e clica em "Continuar"
- **THEN** o sistema navega para `/checkout/pagamento`, passando a opção de frete escolhida (transportadora, prazo, valor) via `searchParams`, e o valor do frete passa a compor o total do pedido

#### Scenario: Retornar ao endereço
- **WHEN** o usuário clica em "Voltar"
- **THEN** o sistema navega para `/checkout/endereco`
