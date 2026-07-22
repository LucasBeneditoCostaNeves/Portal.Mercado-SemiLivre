## MODIFIED Requirements

### Requirement: Adição de novo endereço via modal
A página SHALL permitir que o usuário adicione um novo endereço sem sair do fluxo de checkout.

#### Scenario: Abertura do modal de novo endereço
- **WHEN** o usuário clica no botão "Adicionar novo endereço"
- **THEN** um modal é exibido com o formulário de cadastro de endereço

#### Scenario: Campos obrigatórios do formulário de endereço
- **WHEN** o modal de novo endereço é exibido
- **THEN** o formulário contém os campos: CEP (com máscara), logradouro, número, complemento (opcional), cidade e estado

#### Scenario: Autopreenchimento de endereço a partir do CEP
- **WHEN** o usuário informa um CEP válido de 8 dígitos no formulário de novo endereço
- **THEN** os campos logradouro, cidade e estado são preenchidos automaticamente, permanecendo editáveis, enquanto número e complemento continuam manuais

#### Scenario: Submissão bem-sucedida de novo endereço
- **WHEN** o usuário preenche todos os campos obrigatórios e submete o formulário
- **THEN** o endereço é salvo via API, o modal é fechado, a lista de endereços é atualizada e o novo endereço é pré-selecionado automaticamente

#### Scenario: Submissão com campos obrigatórios vazios
- **WHEN** o usuário tenta submeter o formulário com campos obrigatórios em branco
- **THEN** erros de validação são exibidos por campo e o endereço não é enviado para a API

#### Scenario: Fechamento do modal sem salvar
- **WHEN** o usuário fecha o modal sem submeter o formulário
- **THEN** o modal é fechado sem alterações na lista de endereços
