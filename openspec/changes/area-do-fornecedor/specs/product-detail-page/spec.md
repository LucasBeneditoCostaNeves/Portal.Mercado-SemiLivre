## ADDED Requirements

### Requirement: Seção de perguntas e respostas do produto
A página de detalhe de produto SHALL exibir, abaixo da seção de avaliações, uma seção de perguntas e respostas listando as perguntas já respondidas do produto e, para usuários autenticados, um formulário para enviar uma nova pergunta.

#### Scenario: Produto com perguntas respondidas exibe a lista
- **WHEN** a página de um produto com perguntas já respondidas é renderizada
- **THEN** a seção de perguntas e respostas exibe cada pergunta com sua respectiva resposta

#### Scenario: Produto sem perguntas respondidas exibe estado vazio
- **WHEN** a página de um produto sem nenhuma pergunta respondida é renderizada
- **THEN** a seção exibe uma mensagem de estado vazio, mantendo o formulário de nova pergunta visível para usuários autenticados

#### Scenario: Usuário autenticado vê o formulário de nova pergunta
- **WHEN** um usuário autenticado acessa a página de um produto
- **THEN** o formulário para enviar uma nova pergunta é exibido na seção

#### Scenario: Usuário não autenticado vê CTA de login no lugar do formulário
- **WHEN** um visitante sem sessão acessa a página de um produto
- **THEN** no lugar do formulário de pergunta, o sistema exibe uma chamada para login
