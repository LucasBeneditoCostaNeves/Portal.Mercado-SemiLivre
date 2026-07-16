## MODIFIED Requirements

### Requirement: Navbar renderizada no topo da home
A página home SHALL renderizar uma Navbar fixa no topo com fundo `--color-brand` (`#FFE600`), contendo: logo à esquerda, barra de busca centralizada (full-width) como `<form>` funcional com `action="/buscar"` e `method="GET"`, ações de usuário à direita (Entrar → `/login`, Solicitações, Favoritos, Carrinho com badge) e `ThemeToggle`. O `<input>` de busca SHALL ter `name="q"`, `required`, `role="search"` no form e `aria-label="Buscar produtos"`. Quando o usuário está na página `/buscar`, o input SHALL aparecer preenchido com o valor atual de `q`. Os badges de Carrinho e Favoritos SHALL distinguir visualmente "vazio" (sem badge) de "falha ao carregar" (indicador de erro discreto com `aria-label` explicando a falha), nunca tratando um erro de rede como se o carrinho ou os favoritos estivessem vazios.

#### Scenario: Logo leva para a home
- **WHEN** o usuário clica no logo na Navbar
- **THEN** o sistema navega para `/`

#### Scenario: Botão Entrar leva para login
- **WHEN** o usuário clica em "Entrar" na Navbar
- **THEN** o sistema navega para `/login`

#### Scenario: Barra de busca visível em mobile
- **WHEN** a viewport tem menos de 1024px de largura
- **THEN** a barra de busca ocupa a largura completa abaixo do logo e ações

#### Scenario: Submissão da busca pelo Enter
- **WHEN** o usuário digita um termo no input e pressiona Enter
- **THEN** o sistema navega para `/buscar?q={termo}`

#### Scenario: Submissão da busca pelo botão de lupa
- **WHEN** o usuário digita um termo e clica no botão de lupa
- **THEN** o sistema navega para `/buscar?q={termo}`

#### Scenario: Input preenchido na página de busca
- **WHEN** o usuário está em `/buscar?q=notebook`
- **THEN** o input de busca da Navbar exibe "notebook" pré-preenchido

#### Scenario: Funciona sem JavaScript
- **WHEN** o JavaScript está desabilitado no browser
- **THEN** o formulário ainda submete via GET nativo do browser para `/buscar?q={termo}`

#### Scenario: Falha ao carregar o carrinho exibe indicador de erro
- **WHEN** a busca do carrinho do usuário falha (erro de rede ou da API)
- **THEN** o ícone de Carrinho exibe um indicador de erro discreto com `aria-label` informando a falha, em vez de nenhum badge

#### Scenario: Falha ao carregar favoritos não é tratada como carrinho/favoritos vazios
- **WHEN** a busca dos favoritos do usuário falha (erro de rede ou da API)
- **THEN** o sistema não trata essa falha como "usuário sem favoritos" nos componentes que dependem desse dado

### Requirement: Footer com copyright e links institucionais
A página SHALL renderizar um footer com fundo `--color-brand-dark` contendo copyright à esquerda e links (Privacidade, Termos, Ajuda, Vender) à direita. O texto de copyright SHALL usar o nome de marca correto do produto ("Mercado Semilivre"), nunca o nome do concorrente que serviu de referência ("Mercado Livre"). Cada link institucional SHALL navegar para uma página real (não `href="#"`): `/privacidade`, `/termos`, `/ajuda` e `/vender`. A página `/ajuda` SHALL conter conteúdo real de perguntas frequentes (não um placeholder genérico de "em breve"); as demais páginas institucionais SHALL exibir texto de título e descrição específico de cada uma, não uma frase genérica reaproveitada entre elas.

#### Scenario: Footer visível em todas as viewports
- **WHEN** o usuário rola até o final da página
- **THEN** o footer é exibido com copyright e links visíveis

#### Scenario: Copyright usa o nome de marca correto
- **WHEN** o footer é renderizado
- **THEN** o texto de copyright contém "Mercado Semilivre", não "Mercado Livre"

#### Scenario: Link de Ajuda leva a uma página com conteúdo real
- **WHEN** o usuário clica em "Ajuda" no footer
- **THEN** o sistema navega para `/ajuda`, que exibe uma lista de perguntas frequentes com respostas, não apenas um aviso de "página em preparação"

#### Scenario: Páginas institucionais têm copy diferenciada
- **WHEN** o usuário visita `/privacidade`, `/termos` ou `/vender`
- **THEN** cada página exibe um título e uma descrição específicos do seu assunto, não a mesma frase genérica repetida nas três

## ADDED Requirements

### Requirement: Navbar exibe rótulo da conta mesmo quando o usuário está logado
Quando o usuário está autenticado, a Navbar SHALL exibir o texto "Minha conta" ao lado do círculo com a inicial do nome do usuário, em vez de ocultar o rótulo textual.

#### Scenario: Rótulo visível para usuário logado
- **WHEN** o usuário está autenticado e a Navbar é renderizada
- **THEN** o texto "Minha conta" aparece ao lado do círculo com a inicial, independentemente de o usuário ter um nome cadastrado

### Requirement: Feedback de busca abaixo do mínimo de caracteres
Quando o usuário tenta submeter uma busca com menos de 2 caracteres, o sistema SHALL exibir um texto de ajuda visível indicando o mínimo de caracteres necessário, em vez de ignorar a submissão silenciosamente.

#### Scenario: Submissão com termo curto exibe mensagem
- **WHEN** o usuário digita um termo com menos de 2 caracteres e tenta submeter a busca
- **THEN** o sistema exibe um texto de ajuda abaixo do campo informando o mínimo de caracteres, e não navega para `/buscar`

#### Scenario: Mensagem desaparece ao corrigir o termo
- **WHEN** o usuário completa o termo para 2 ou mais caracteres
- **THEN** o texto de ajuda deixa de ser exibido e a busca pode ser submetida normalmente
