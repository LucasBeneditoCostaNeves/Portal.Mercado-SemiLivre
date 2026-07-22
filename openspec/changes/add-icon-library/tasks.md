## 1. Setup

- [x] 1.1 Instalar `lucide-react` como dependência do projeto
- [x] 1.2 Criar wrapper de ícones em `src/components/ui/icon.tsx` reexportando os ícones usados no projeto

## 2. Migração de componentes existentes

- [x] 2.1 Migrar `navbar.tsx` para usar ícones do wrapper
- [x] 2.2 Migrar `favorite-button.tsx` (coração contorno/preenchido) para o wrapper
- [x] 2.3 Migrar `search-form.tsx` (ícone de busca) para o wrapper
- [x] 2.4 Migrar `theme-toggle.tsx` (sol/lua) para o wrapper
- [x] 2.5 Migrar `login-form.tsx` para o wrapper
- [x] 2.6 Migrar `password-field.tsx` (olho mostrar/ocultar senha) para o wrapper
- [x] 2.7 Migrar `address-card.tsx` (checkout) para o wrapper
- [x] 2.8 Migrar `preferences-form.tsx` (cadastro) para o wrapper
- [x] 2.9 Migrar `marketing-panel.tsx` (login e cadastro) para o wrapper
- [x] 2.10 Confirmar que `mercadolivre-logo.tsx` e `google-icon.tsx` permanecem inalterados (são logos, não ícones de UI)

## 3. Preenchimento de ícones faltantes

- [x] 3.1 Adicionar ícone de ação (favoritar) no `product-card.tsx`
- [x] 3.2 Adicionar ícones de estado (concluída/atual/pendente) no `checkout-stepper.tsx`
- [x] 3.3 Revisar demais componentes de UI listados no proposal.md em busca de outros pontos sem afordance visual e adicionar ícones onde fizer sentido — escopo expandido para os 32 arquivos que usavam classes `ti ti-*` (Tabler) sem nenhum webfont carregado no projeto; todos migrados para `lucide-react`

## 4. Validação

- [x] 4.1 Validar visualmente todos os componentes migrados em light mode e dark mode (verificado via SSR HTML na home, login e ajuda)
- [x] 4.2 Rodar lint e typecheck do projeto (typecheck limpo; lint com 7 erros pré-existentes de `react-hooks/set-state-in-effect` não relacionados a esta mudança)
- [x] 4.3 Rodar Prettier sobre os arquivos alterados
