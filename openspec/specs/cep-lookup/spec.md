## Purpose

Especifica o comportamento de busca automática de endereço a partir de um CEP informado em formulários de endereço, incluindo consulta à API pública de CEP, feedback de carregamento e tratamento de erros (CEP não encontrado ou falha na consulta).

---

## Requirements

### Requirement: Busca automática de endereço por CEP
O sistema SHALL consultar uma API pública de CEP e preencher automaticamente Logradouro, Cidade e Estado assim que o usuário informar um CEP válido de 8 dígitos em um formulário de endereço.

#### Scenario: CEP válido encontrado
- **WHEN** o usuário digita ou cola um CEP com 8 dígitos válidos em um campo de CEP
- **THEN** o sistema consulta a API de CEP e preenche automaticamente os campos Logradouro, Cidade e Estado com os dados retornados

#### Scenario: Campos autopreenchidos permanecem editáveis
- **WHEN** os campos Logradouro, Cidade e Estado são preenchidos automaticamente a partir do CEP
- **THEN** o usuário pode editar manualmente qualquer um desses campos

#### Scenario: Número e Complemento nunca são autopreenchidos
- **WHEN** uma busca de CEP é concluída com sucesso
- **THEN** os campos Número e Complemento permanecem inalterados, exigindo preenchimento manual do usuário

---

### Requirement: Feedback de carregamento durante a busca
O sistema SHALL exibir um indicador de carregamento enquanto a consulta de CEP está em andamento.

#### Scenario: Consulta em andamento
- **WHEN** a busca por CEP é disparada
- **THEN** o sistema exibe um indicador visual de carregamento até a resposta da API ser recebida ou falhar

---

### Requirement: Tratamento de CEP não encontrado
O sistema SHALL informar ao usuário quando o CEP informado não for encontrado, sem bloquear o preenchimento manual do formulário.

#### Scenario: CEP inexistente
- **WHEN** o usuário informa um CEP com 8 dígitos que não corresponde a nenhum endereço válido
- **THEN** o sistema exibe uma mensagem de erro no campo CEP e mantém os demais campos vazios e editáveis

---

### Requirement: Tratamento de falha na consulta
O sistema SHALL informar ao usuário quando a consulta ao serviço de CEP falhar por motivo de rede ou indisponibilidade, permitindo preenchimento manual do endereço.

#### Scenario: Falha de rede ou timeout na consulta
- **WHEN** a chamada à API de CEP falha ou excede o tempo limite
- **THEN** o sistema exibe uma mensagem informando que não foi possível buscar o CEP automaticamente e libera todos os campos do formulário para preenchimento manual
