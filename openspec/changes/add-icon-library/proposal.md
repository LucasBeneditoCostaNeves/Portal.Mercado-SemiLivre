## Why

O projeto atualmente usa SVGs desenhados à mão, inline, espalhados por vários componentes (navbar, favoritos, busca, checkout, login, cadastro, theme toggle). Isso gera inconsistência visual entre ícones, duplicação de código e falta de ícones em lugares que hoje ficam sem afordance visual (ex.: ações de card de produto, filtros, stepper de checkout). Uma biblioteca de ícones padronizada resolve isso com um único vocabulário visual, tree-shaking, e velocidade para preencher os gaps.

## What Changes

- Instalar `lucide-react` como biblioteca de ícones do projeto (ícones outline, combina com o visual flat-at-rest do design system).
- Criar um ponto único de acesso a ícones (re-export/wrapper) para permitir troca de biblioteca futura sem tocar em todos os componentes.
- Substituir os SVGs inline existentes (navbar, favorite-button, search-form, theme-toggle, login-form, password-field, address-card, preferences-form, marketing-panel) pelos ícones equivalentes da lib, mantendo tamanho/cor via `--color-text-primary`/`--color-text-secondary` e a lógica de estado (ex.: favorito preenchido vs. contorno) intacta.
- Adicionar ícones onde hoje faltam (sem afordance visual), como ações de produto no `product-card`, itens do `checkout-stepper`, e outros pontos identificados durante a implementação.
- Não alterar o `mercadolivre-logo.tsx` e `google-icon.tsx` (são marcas/logos, não ícones de UI, devem continuar como SVG próprio).

## Capabilities

### New Capabilities
- `icon-library`: padronização de ícones de UI via `lucide-react`, incluindo o wrapper de acesso e as regras de uso (tamanho, cor via tokens de tema, substituição de SVGs inline).

### Modified Capabilities
<!-- nenhuma requisito de spec existente muda; os componentes afetados (home-page, login-page, cadastro-wizard, etc.) têm apenas troca de implementação visual, não de comportamento -->

## Impact

- **Dependência nova**: `lucide-react` adicionada ao `package.json`.
- **Componentes afetados**: `navbar.tsx`, `favorite-button.tsx`, `search-form.tsx`, `theme-toggle.tsx`, `login-form.tsx`, `password-field.tsx`, `address-card.tsx`, `preferences-form.tsx`, `marketing-panel.tsx`, `checkout-stepper.tsx`, `product-card.tsx`, e outros pontos com ícones faltantes.
- **Sem impacto em API/backend.**
- **Sem breaking changes** de comportamento — troca é puramente de apresentação dos ícones.
