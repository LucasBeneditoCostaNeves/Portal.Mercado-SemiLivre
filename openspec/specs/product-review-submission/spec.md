# product-review-submission

## Purpose

Definir o fluxo pelo qual um comprador envia uma avaliação (nota e comentário) para um item de pedido elegível, e como essa avaliação passa a ficar visível no produto correspondente.

## Requirements

### Requirement: Formulário de avaliação para item recebido
O sistema SHALL exibir uma ação "Avaliar produto" em cada item de pedido elegível (ver `order-review-eligibility`) na página `/pedidos`, que abre um formulário com campo de nota (1 a 5 estrelas, obrigatório) e campo de comentário em texto livre (opcional).

#### Scenario: Ação "Avaliar produto" visível em item elegível
- **WHEN** o comprador acessa `/pedidos` e possui um item com `fulfillmentStatus === 'RECEIVED'` ainda não avaliado
- **THEN** o botão "Avaliar produto" é exibido junto ao item

#### Scenario: Abrir formulário exibe seletor de estrelas e campo de comentário
- **WHEN** o comprador clica em "Avaliar produto"
- **THEN** um modal é aberto com um seletor de 1 a 5 estrelas e um campo de texto opcional para comentário

#### Scenario: Envio sem selecionar nota é bloqueado
- **WHEN** o comprador tenta enviar o formulário sem selecionar nenhuma estrela
- **THEN** o sistema impede o envio e exibe uma mensagem indicando que a nota é obrigatória

#### Scenario: Envio apenas com nota, sem comentário, é aceito
- **WHEN** o comprador seleciona uma nota e deixa o campo de comentário vazio
- **THEN** o sistema aceita e envia a avaliação normalmente

---

### Requirement: Submissão da avaliação
O sistema SHALL enviar a avaliação preenchida para o backend associada ao item de pedido específico, através de uma Server Action que autentica a requisição com a sessão do usuário.

#### Scenario: Submissão bem-sucedida atualiza o item sem recarregar a página
- **WHEN** o comprador envia uma avaliação válida para um item elegível
- **THEN** a avaliação é persistida, o modal é fechado e o item passa a exibir o estado "Avaliado" com a nota enviada, sem exigir reload manual da página

#### Scenario: Submissão para item não elegível é rejeitada
- **WHEN** uma submissão é feita para um item cujo `fulfillmentStatus` não é `RECEIVED` ou que já foi avaliado
- **THEN** o sistema rejeita a submissão e o formulário exibe uma mensagem de erro, sem criar a avaliação

#### Scenario: Falha de rede ou do servidor exibe erro sem perder os dados digitados
- **WHEN** a submissão falha por erro de rede ou resposta de erro do servidor
- **THEN** o formulário permanece aberto com a nota e o comentário preenchidos, exibindo uma mensagem de erro

#### Scenario: Usuário não autenticado é redirecionado ao tentar avaliar
- **WHEN** a sessão do usuário expirou e ele tenta enviar uma avaliação
- **THEN** o sistema redireciona para a página de login em vez de processar a submissão

---

### Requirement: Visibilidade da avaliação enviada no produto
O sistema SHALL fazer com que uma avaliação enviada por este fluxo passe a ser retornada pelo endpoint de leitura de avaliações do produto correspondente, sem necessidade de nenhuma ação adicional do comprador.

#### Scenario: Avaliação enviada aparece na página do produto
- **WHEN** o comprador envia uma avaliação com sucesso para uma variação de produto
- **THEN** uma consulta subsequente às avaliações daquele produto inclui a nova avaliação, respeitando a janela normal de cache do endpoint de leitura
