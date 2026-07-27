## ADDED Requirements

### Requirement: Página "Meus Pedidos" do cliente

O sistema SHALL prover a rota `/pedidos`, autenticada, listando os pedidos do usuário do mais recente para o mais antigo. Cada pedido SHALL exibir seus itens e, para cada item, um stepper com as etapas do fluxo (pendente → em produção → enviado → recebido) destacando a etapa atual, além das datas de cada atualização registrada. A página SHALL seguir o sistema de design do projeto (tema claro/escuro, tokens adaptáveis, sem cinza literal).

#### Scenario: Cliente acompanha o status
- **WHEN** um cliente autenticado acessa `/pedidos`
- **THEN** vê seus pedidos com o stepper de cada item na etapa atual e as datas de cada transição já ocorrida

#### Scenario: Estado vazio
- **WHEN** o cliente ainda não fez nenhum pedido
- **THEN** a página mostra um estado vazio com chamada para explorar o catálogo

#### Scenario: Acesso não autenticado
- **WHEN** um usuário não autenticado acessa `/pedidos`
- **THEN** é redirecionado para o login

### Requirement: Cliente confirma o recebimento pela interface

A página SHALL oferecer uma ação para o cliente confirmar o recebimento de um item, disponível apenas quando o item estiver em `SHIPPED`. A ação SHALL usar Server Action que chama o endpoint de confirmação e revalida a página. Após a confirmação, o item exibe a etapa `RECEIVED` e a ação desaparece.

#### Scenario: Confirmar recebimento de item enviado
- **WHEN** o cliente clica em "Confirmar recebimento" de um item em `SHIPPED`
- **THEN** o item passa a `RECEIVED`, a página é revalidada e a ação some

#### Scenario: Ação indisponível antes do envio
- **WHEN** um item ainda não está em `SHIPPED`
- **THEN** nenhuma ação de confirmação de recebimento é exibida para esse item

### Requirement: Navbar aponta para Meus Pedidos

O link hoje rotulado "Ajuda" na navbar SHALL passar a levar o usuário a `/pedidos`, com rótulo condizente ("Meus Pedidos" ou "Pedidos"). O acesso ao pós-compra SHALL ficar disponível a partir da navegação principal.

#### Scenario: Navegação pela navbar
- **WHEN** o usuário clica no item da navbar que antes era "Ajuda"
- **THEN** é levado para `/pedidos`
