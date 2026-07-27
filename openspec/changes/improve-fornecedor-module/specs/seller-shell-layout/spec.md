## ADDED Requirements

### Requirement: Shell visual padrão do fornecedor
O grupo `(fornecedor)` SHALL fornecer um container/shell reutilizável que padroniza largura máxima, paddings horizontais e verticais e espaçamento entre seções para todas as páginas do fornecedor. Todas as páginas sob `/fornecedor` MUST renderizar seu conteúdo dentro desse shell em vez de definirem larguras e paddings próprios divergentes.

#### Scenario: Largura e paddings consistentes
- **WHEN** o fornecedor navega entre `/fornecedor`, `/fornecedor/produtos`, `/fornecedor/vendas`, `/fornecedor/cupons` e `/fornecedor/solicitacoes`
- **THEN** todas as páginas apresentam a mesma largura máxima de conteúdo e os mesmos paddings de container

### Requirement: Cabeçalho de página padronizado
O shell SHALL expor um componente de cabeçalho de página com título e área opcional de ações, aplicado de forma consistente em todas as páginas do fornecedor.

#### Scenario: Cabeçalho consistente
- **WHEN** uma página do fornecedor é renderizada
- **THEN** seu título e ações usam o mesmo componente de cabeçalho, com a mesma tipografia e espaçamento

### Requirement: Superfícies e tipografia via tokens de tema
As páginas do fornecedor SHALL usar exclusivamente os tokens de tema (`--color-bg-*`, `--color-surface-*`, `--color-border`, `--color-text-*`, `--color-brand*`) para cores de superfície, borda e texto, garantindo adaptação a tema claro/escuro e coesão entre páginas.

#### Scenario: Adaptação ao tema
- **WHEN** o fornecedor alterna entre tema claro e escuro
- **THEN** todas as páginas do fornecedor adaptam superfícies, bordas e textos sem cores fixas divergentes
