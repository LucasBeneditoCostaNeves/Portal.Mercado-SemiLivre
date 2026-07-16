## Purpose

Especifica o comportamento e a estrutura visual da página inicial (home) do Portal Mercado Semi-Livre, incluindo Navbar, Subnav, Hero Banner, seções de produtos e footer.

---

## Requirements

### Requirement: Navbar inclui ThemeToggle
A `Navbar` da home page SHALL renderizar o `ThemeToggle` no grupo de ações do usuário, ao lado dos ícones de Pedidos e Carrinho, no canto direito.

#### Scenario: ThemeToggle visível na Navbar
- **WHEN** o usuário acessa a home page
- **THEN** o `ThemeToggle` é exibido na Navbar ao lado das ações de usuário, visível em todas as viewports

---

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

---

### Requirement: Subnav com categorias de navegação rápida
Abaixo da Navbar, a página SHALL renderizar uma Subnav com fundo `--color-brand-dark` contendo links de categorias em scroll horizontal: Ofertas do dia, Supermercado, Moda, Eletrônicos, Celulares, Casa e jardim, Esportes, Automotivo, Saúde e beleza, Brinquedos. O texto dos links SHALL usar `--color-text-primary` invertido (branco em dark, branco em light sobre fundo escuro azul).

#### Scenario: Scroll horizontal em mobile
- **WHEN** a viewport tem menos de 640px de largura
- **THEN** a Subnav permite scroll horizontal sem quebrar o layout

---

### Requirement: Hero Banner com campanha e estatísticas
A página SHALL renderizar um Hero Banner com fundo `--color-brand-dark` e bordas arredondadas, contendo: badge de campanha, título, subtítulo, botão CTA (fundo `--color-brand`) e 3 stat cards.

#### Scenario: Layout em desktop
- **WHEN** a viewport tem 1024px ou mais
- **THEN** o conteúdo textual fica à esquerda e os stat cards à direita em linha

#### Scenario: Layout em mobile
- **WHEN** a viewport tem menos de 1024px
- **THEN** os stat cards são renderizados abaixo do conteúdo textual, em linha horizontal

---

### Requirement: Seção de Departamentos com grid responsivo
A página SHALL renderizar uma seção "Departamentos" com header (título + link "Ver todos") e um grid de 6 cards de categoria em desktop, cada um com ícone Tabler circular (#FFE600) e label. Cada card de departamento SHALL ser um `<Link>` navegando para `/c/{department.id}`, tornando os departamentos clicáveis e indexáveis.

#### Scenario: Grid em desktop
- **WHEN** a viewport tem 1024px ou mais
- **THEN** as 6 categorias são exibidas em grid de 6 colunas

#### Scenario: Grid em mobile
- **WHEN** a viewport tem menos de 640px
- **THEN** as 6 categorias são exibidas em grid de 2 colunas (3 linhas)

#### Scenario: Card de departamento navega para página de categoria
- **WHEN** o usuário clica em um card de departamento (ex: "Laptops")
- **THEN** o sistema navega para `/c/{department.id}` daquele departamento

#### Scenario: Card é um link semântico
- **WHEN** o HTML da página é inspecionado
- **THEN** cada card de departamento é um elemento `<a>` (via Next.js `<Link>`), não um `<button>`

---

### Requirement: Seção Mais Vendidos com product cards
A página SHALL renderizar uma seção "Mais vendidos" com 4 ProductCards em grid, usando dados mockados tipados com badge "OFERTA" ou "NOVO".

#### Scenario: Grid em desktop
- **WHEN** a viewport tem 1024px ou mais
- **THEN** os 4 cards são exibidos em grid de 4 colunas

#### Scenario: Grid em mobile
- **WHEN** a viewport tem menos de 1024px
- **THEN** os cards são exibidos em grid de 2 colunas

---

### Requirement: Faixa promocional com dois cards
A página SHALL renderizar uma faixa com dois cards lado a lado: card com fundo `--color-brand` (Mercado Pago) e card com fundo `--color-brand-dark` (Entrega Full), cada um com ícones, título, descrição e botão CTA.

#### Scenario: Layout responsivo
- **WHEN** a viewport tem menos de 640px
- **THEN** os dois cards são empilhados verticalmente (1 coluna)

---

### Requirement: Seção Recomendados com product cards
A página SHALL renderizar uma seção "Recomendados para você" com 4 ProductCards em grid usando dados mockados tipados, sem badge de destaque.

#### Scenario: Grid consistente com Mais Vendidos
- **WHEN** a página é renderizada
- **THEN** o grid de Recomendados usa o mesmo layout responsivo da seção Mais Vendidos

---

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

---

### Requirement: Página adapta cores ao tema ativo
Todos os elementos da home que não usam as cores de marca fixas (`--color-brand`, `--color-brand-dark`) SHALL usar os tokens de tema (`--color-bg-primary`, `--color-bg-secondary`, `--color-text-primary`, `--color-text-secondary`, `--color-border`, `--color-surface-card`), adaptando visualmente ao dark ou light mode conforme a preferência do usuário.

#### Scenario: Fundo da página em dark mode
- **WHEN** o tema ativo é `dark`
- **THEN** o fundo principal da página usa `--color-bg-primary` (`#18181b`)

#### Scenario: Fundo da página em light mode
- **WHEN** o tema ativo é `light`
- **THEN** o fundo principal da página usa `--color-bg-primary` (`#ffffff`)

#### Scenario: Product cards adaptam ao tema
- **WHEN** o tema muda de dark para light
- **THEN** os `ProductCard`s atualizam fundo e texto conforme os tokens de tema, sem reload

---

### Requirement: Página implementada como Server Component
A `src/app/page.tsx` SHALL ser um Server Component (sem `"use client"`), composta de sub-componentes também Server Components sempre que possível.

#### Scenario: Sem hidratação desnecessária
- **WHEN** a página é carregada
- **THEN** nenhum componente de apresentação estática dispara `"use client"` desnecessariamente

---

### Requirement: Navbar exibe rótulo da conta mesmo quando o usuário está logado
Quando o usuário está autenticado, a Navbar SHALL exibir o texto "Minha conta" ao lado do círculo com a inicial do nome do usuário, em vez de ocultar o rótulo textual.

#### Scenario: Rótulo visível para usuário logado
- **WHEN** o usuário está autenticado e a Navbar é renderizada
- **THEN** o texto "Minha conta" aparece ao lado do círculo com a inicial, independentemente de o usuário ter um nome cadastrado

---

### Requirement: Feedback de busca abaixo do mínimo de caracteres
Quando o usuário tenta submeter uma busca com menos de 2 caracteres, o sistema SHALL exibir um texto de ajuda visível indicando o mínimo de caracteres necessário, em vez de ignorar a submissão silenciosamente.

#### Scenario: Submissão com termo curto exibe mensagem
- **WHEN** o usuário digita um termo com menos de 2 caracteres e tenta submeter a busca
- **THEN** o sistema exibe um texto de ajuda abaixo do campo informando o mínimo de caracteres, e não navega para `/buscar`

#### Scenario: Mensagem desaparece ao corrigir o termo
- **WHEN** o usuário completa o termo para 2 ou mais caracteres
- **THEN** o texto de ajuda deixa de ser exibido e a busca pode ser submetida normalmente
