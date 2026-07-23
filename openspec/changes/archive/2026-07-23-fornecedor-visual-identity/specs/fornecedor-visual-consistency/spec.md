## ADDED Requirements

### Requirement: Status badges use theme tokens
Os indicadores de status "Ativo/Inativo" no módulo fornecedor (badge de produto e badge de cupom) SHALL usar exclusivamente as variáveis de tema do design system para cor de texto e de fundo, sem classes de cor Tailwind literais (ex.: `green-500`, `emerald-500`) nem overrides `dark:` manuais.

#### Scenario: Badge de produto ativo em tema claro
- **WHEN** um produto está ativo e o tema claro está selecionado
- **THEN** o badge "Ativo" usa o token de sucesso do tema (mesmo token usado no badge de status de pedidos) para texto e fundo, sem nenhuma classe `green-*`/`emerald-*` literal

#### Scenario: Badge de produto ativo em tema escuro
- **WHEN** um produto está ativo e o tema escuro está selecionado
- **THEN** o badge "Ativo" exibe automaticamente a variante escura do token de sucesso, sem depender de uma classe `dark:` codificada manualmente no componente

#### Scenario: Badge de cupom ativo
- **WHEN** um cupom está ativo, em qualquer tema
- **THEN** o badge de status do cupom usa o mesmo token de sucesso do tema (não `emerald-500` literal), consistente com o badge de produto

### Requirement: Clickable cards use the hover-lift signature
Os cards de navegação clicáveis do painel inicial do fornecedor (`/fornecedor`) SHALL aplicar a assinatura visual de "hover lift" (sombra elevada combinada com deslocamento vertical para cima) ao passar o mouse, consistente com o mesmo padrão usado nos cards de produto da vitrine.

#### Scenario: Hover em card de navegação do painel
- **WHEN** o usuário passa o mouse sobre um dos cards de navegação do painel inicial do fornecedor (ex.: "Meus Produtos", "Minhas Vendas")
- **THEN** o card exibe sombra elevada e um deslocamento vertical para cima (lift), igual ao comportamento de hover dos cards de produto da vitrine

#### Scenario: Cards não clicáveis não recebem o lift
- **WHEN** o usuário passa o mouse sobre um card não clicável do módulo fornecedor (ex.: um KPI card do dashboard de vendas)
- **THEN** o card não aplica o hover-lift, pois não representa uma ação clicável
