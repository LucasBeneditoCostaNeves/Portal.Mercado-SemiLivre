## ADDED Requirements

### Requirement: Cliente pergunta sobre um produto
O sistema SHALL permitir que um usuário autenticado envie uma pergunta pública associada a um produto, a partir da página de detalhe do produto. Usuário não autenticado SHALL ser impedido de enviar pergunta e direcionado a fazer login.

#### Scenario: Cliente logado envia pergunta
- **WHEN** um usuário autenticado escreve uma pergunta e a envia na página de um produto
- **THEN** a pergunta é registrada vinculada ao produto e ao usuário, com status "sem resposta"

#### Scenario: Visitante não logado não consegue perguntar
- **WHEN** um visitante sem sessão tenta enviar uma pergunta na página do produto
- **THEN** o sistema não registra a pergunta e solicita que o visitante faça login primeiro

### Requirement: Exibição pública de perguntas e respostas
O sistema SHALL exibir, na página de detalhe do produto, a lista de perguntas já respondidas, cada uma com o texto da pergunta e da resposta, visível a qualquer visitante independentemente de autenticação. Perguntas sem resposta SHALL ficar visíveis apenas ao próprio autor e ao fornecedor.

#### Scenario: Visitante vê perguntas respondidas
- **WHEN** um visitante qualquer acessa a página de um produto que tem perguntas já respondidas
- **THEN** essas perguntas e suas respostas são exibidas na seção de perguntas e respostas

#### Scenario: Pergunta sem resposta não aparece para outros visitantes
- **WHEN** um produto tem uma pergunta ainda sem resposta feita por outro usuário
- **THEN** essa pergunta não é exibida na seção pública para visitantes que não são o autor nem o fornecedor do produto

### Requirement: Painel de solicitações do fornecedor
O sistema SHALL exibir em `/fornecedor/solicitacoes` a lista de perguntas feitas nos produtos do fornecedor autenticado, permitindo filtrar por pendentes e respondidas.

#### Scenario: Fornecedor vê apenas solicitações dos próprios produtos
- **WHEN** um fornecedor autenticado acessa `/fornecedor/solicitacoes`
- **THEN** a lista exibe somente perguntas de produtos cujo `seller_user_id` é o dele

#### Scenario: Filtro de pendentes mostra apenas perguntas sem resposta
- **WHEN** o fornecedor aplica o filtro "pendentes" em `/fornecedor/solicitacoes`
- **THEN** apenas perguntas ainda sem resposta são exibidas

### Requirement: Fornecedor responde uma solicitação
O sistema SHALL permitir que o fornecedor responda, a partir de `/fornecedor/solicitacoes`, uma pergunta feita em um produto de sua titularidade. Após respondida, a pergunta e a resposta SHALL passar a ser públicas na página do produto.

#### Scenario: Resposta a pergunta de produto próprio
- **WHEN** o fornecedor responde uma pergunta feita em um produto seu
- **THEN** a resposta é salva, a pergunta passa a status "respondida" e passa a aparecer publicamente na página do produto

#### Scenario: Fornecedor não pode responder pergunta de produto de outro fornecedor
- **WHEN** um fornecedor tenta responder uma pergunta feita em um produto que não é seu
- **THEN** a API rejeita a ação e nenhuma resposta é registrada
