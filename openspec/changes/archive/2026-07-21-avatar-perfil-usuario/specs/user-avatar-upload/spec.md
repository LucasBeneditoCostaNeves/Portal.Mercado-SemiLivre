## ADDED Requirements

### Requirement: Upload de imagem de perfil
O sistema SHALL permitir que o usuário autenticado envie uma imagem para ser usada como avatar de perfil a partir da tela de editar perfil.

#### Scenario: Upload bem-sucedido
- **WHEN** o usuário seleciona um arquivo de imagem válido (JPEG, PNG ou WEBP, até 5MB) no campo de avatar da tela de editar perfil
- **THEN** o sistema exibe um preview imediato da imagem, envia o arquivo para o servidor e, após confirmação, persiste a URL do avatar associada ao usuário

#### Scenario: Arquivo com tipo inválido
- **WHEN** o usuário seleciona um arquivo que não é JPEG, PNG ou WEBP
- **THEN** o sistema rejeita o arquivo antes do envio e exibe uma mensagem de erro informando os formatos aceitos

#### Scenario: Arquivo maior que o limite permitido
- **WHEN** o usuário seleciona uma imagem maior que 5MB
- **THEN** o sistema rejeita o arquivo antes do envio e exibe uma mensagem de erro informando o tamanho máximo permitido

#### Scenario: Falha no envio ao servidor
- **WHEN** o upload da imagem falha (erro de rede ou erro retornado pela API)
- **THEN** o sistema reverte o preview para o avatar anterior (ou placeholder) e exibe uma mensagem de erro ao usuário

### Requirement: Remoção de imagem de perfil
O sistema SHALL permitir que o usuário remova a imagem de perfil atualmente definida, voltando ao estado sem avatar (placeholder).

#### Scenario: Remoção bem-sucedida
- **WHEN** o usuário aciona a opção de remover o avatar existente
- **THEN** o sistema remove a imagem do usuário no servidor e passa a exibir o placeholder padrão

### Requirement: Exibição do avatar do usuário
O sistema SHALL exibir a imagem de perfil do usuário, quando existente, nos pontos da interface que hoje mostram um placeholder de usuário (ex.: tela de editar perfil e navbar).

#### Scenario: Usuário com avatar definido
- **WHEN** um usuário com `avatarUrl` definido acessa qualquer tela que exiba seu avatar
- **THEN** o sistema exibe a imagem do usuário no lugar do placeholder

#### Scenario: Usuário sem avatar definido
- **WHEN** um usuário sem `avatarUrl` acessa qualquer tela que exiba seu avatar
- **THEN** o sistema exibe o placeholder padrão (iniciais ou ícone genérico), como ocorre hoje
