## ADDED Requirements

### Requirement: Adoção do shell e navbar padrão do fornecedor
A página `/fornecedor/vendas` SHALL renderizar seu conteúdo dentro do shell visual padrão do fornecedor e sob a navbar do fornecedor, alinhando largura de container, paddings e cabeçalho de página aos demais fluxos do fornecedor, sem alterar as métricas, KPIs, seletor de período nem o estado vazio já especificados.

#### Scenario: Vendas usa o container padrão
- **WHEN** o fornecedor acessa `/fornecedor/vendas`
- **THEN** a página aparece com a mesma navbar, largura máxima e paddings das demais páginas do fornecedor

#### Scenario: Cabeçalho consistente na página de vendas
- **WHEN** a página de vendas é renderizada
- **THEN** seu título usa o componente de cabeçalho padrão do fornecedor, mantendo os KPIs e o seletor de período inalterados
