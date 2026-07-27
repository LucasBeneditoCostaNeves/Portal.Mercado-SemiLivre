## ADDED Requirements

### Requirement: Edição dos dados do produto
A página `/fornecedor/produtos/[id]` SHALL disponibilizar um formulário para editar os dados do produto (no mínimo o título), persistindo as alterações via Server Action que chama o endpoint `PATCH /product/:id` do backend. Após salvar, a página MUST refletir os novos valores (revalidação de cache).

#### Scenario: Editar título do produto
- **WHEN** o fornecedor altera o título do produto e confirma o salvamento
- **THEN** a Server Action envia a atualização ao backend e a página exibe o novo título após revalidar

#### Scenario: Validação de dados do produto
- **WHEN** o fornecedor submete o formulário de produto com título vazio
- **THEN** a Server Action rejeita a submissão e retorna a mensagem de erro do campo, sem chamar o backend

### Requirement: Edição dos dados das variações
Cada variação exibida na página do produto SHALL oferecer edição dos campos título, descrição, preço, estoque (quantidade) e percentual de desconto, persistindo via Server Action que chama o endpoint de atualização de variação do backend. Após salvar, a variação MUST refletir os novos valores.

#### Scenario: Editar campos de uma variação
- **WHEN** o fornecedor altera preço e estoque de uma variação e confirma
- **THEN** a Server Action atualiza a variação no backend e a página exibe os novos valores após revalidar

#### Scenario: Validação dos campos da variação
- **WHEN** o fornecedor informa um preço negativo ou estoque inválido
- **THEN** a Server Action rejeita a submissão e retorna erros de campo, sem persistir

### Requirement: Endpoint de atualização de variação no backend
O backend SHALL expor uma rota autenticada `PATCH /product-variation/:id`, restrita ao fornecedor dono do produto, que atualiza os campos editáveis de uma variação (título, descrição, preço, quantidade, desconto, status). A rota MUST validar o corpo com schema e rejeitar campos não permitidos.

#### Scenario: Fornecedor dono atualiza variação
- **WHEN** o fornecedor dono envia `PATCH /product-variation/:id` com campos válidos
- **THEN** a variação é atualizada e a resposta confirma o sucesso

#### Scenario: Fornecedor não dono é bloqueado
- **WHEN** um fornecedor que não é dono do produto tenta atualizar a variação
- **THEN** a requisição é rejeitada por autorização

#### Scenario: Corpo inválido é rejeitado
- **WHEN** o corpo contém um campo desconhecido ou valor inválido
- **THEN** a requisição é rejeitada pela validação de schema antes de qualquer persistência
