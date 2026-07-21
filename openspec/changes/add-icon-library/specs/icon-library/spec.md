## ADDED Requirements

### Requirement: Biblioteca de ícones padronizada
O sistema SHALL usar `lucide-react` como única biblioteca de ícones de UI, acessada exclusivamente através de um módulo wrapper interno, nunca importada diretamente da lib nos componentes de página/feature.

#### Scenario: Componente de UI precisa de um ícone
- **WHEN** um componente precisa renderizar um ícone de interface (ação, estado, navegação)
- **THEN** o ícone é importado do wrapper interno de ícones do projeto, que reexporta o ícone correspondente de `lucide-react`

#### Scenario: Logos e marcas não são afetados
- **WHEN** um componente renderiza um logo de marca (ex.: logo do Mercado Livre, ícone do Google)
- **THEN** o componente continua usando seu próprio SVG customizado, sem passar pelo wrapper de ícones

### Requirement: Ícones adaptáveis ao tema
Todo ícone renderizado pelo wrapper SHALL herdar cor a partir dos tokens de tema do projeto (`--color-text-primary`, `--color-text-secondary` ou `currentColor`), nunca um valor hex literal fixo.

#### Scenario: Alternância entre tema claro e escuro
- **WHEN** o usuário alterna entre light mode e dark mode pela navbar
- **THEN** todos os ícones migrados para `lucide-react` atualizam sua cor automaticamente, sem necessidade de lógica condicional por tema no componente

### Requirement: Substituição dos SVGs inline existentes
Os componentes que hoje usam SVG inline para ícones de UI (navbar, favorite-button, search-form, theme-toggle, login-form, password-field, address-card, preferences-form, marketing-panel) SHALL ser migrados para usar ícones do wrapper `lucide-react`, preservando o comportamento visual e funcional existente (estados de hover, preenchido/vazio, tamanho).

#### Scenario: Botão de favoritar produto
- **WHEN** o usuário visualiza um produto não favoritado e depois clica para favoritar
- **THEN** o ícone de coração alterna entre contorno e preenchido usando o componente de ícone da lib, mantendo a mesma transição visual de antes

### Requirement: Preenchimento de ícones faltantes
O sistema SHALL adicionar ícones da biblioteca nos pontos de UI que hoje não possuem afordance visual de ícone, incluindo ações do card de produto e itens do stepper de checkout.

#### Scenario: Card de produto sem ícone de ação
- **WHEN** o usuário visualiza um card de produto na home ou em listagens
- **THEN** as ações disponíveis no card (ex.: favoritar) exibem um ícone consistente com o restante do sistema

#### Scenario: Etapas do checkout sem indicador visual
- **WHEN** o usuário navega pelo stepper de checkout
- **THEN** cada etapa exibe um ícone apropriado (ex.: concluída, atual, pendente) usando a biblioteca padronizada
