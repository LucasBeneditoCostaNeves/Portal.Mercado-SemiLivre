## Context

O módulo do fornecedor já usa o shell (`SellerShell`/`PageHeader`) e a navbar (`SellerNavbar`) padrão, e a maioria das telas segue os tokens de tema do `DESIGN.md`. Dois pontos pontuais escapam do padrão:
- `ProductStatusToggle` e `CouponStatusBadge` usam cores literais do Tailwind (`green-500`, `green-700`, `emerald-500`) com um override manual `dark:text-green-400`, em vez dos tokens de tema.
- Os cards de navegação do painel inicial (`/fornecedor`) usam `hover:shadow-lg` sem o `-translate-y-1` que é a assinatura de "isto é clicável" no restante do produto (ex.: cards de produto da vitrine).

Não há spec existente cobrindo o módulo fornecedor em `openspec/specs/`, então este change introduz a primeira capability para ele.

## Goals / Non-Goals

**Goals:**
- Badges de status "Ativo/Inativo" no fornecedor usam exclusivamente os tokens de tema (`--color-success-text` e equivalente de fundo), com paridade automática entre os temas claro/escuro, sem overrides `dark:` manuais.
- Cards clicáveis do painel inicial do fornecedor aplicam o hover-lift (`shadow-lg` + `-translate-y-1`) já usado nos cards de produto da vitrine.
- Nenhuma cor literal (hex ou classe Tailwind de cor fixa) remanescente nos componentes do módulo fornecedor fora das seis variáveis de tema.

**Non-Goals:**
- Não reabre a padronização de navbar/shell/layout entre páginas do fornecedor (já implementada).
- Não altera comportamento funcional, dados ou contratos de API — é uma mudança puramente de apresentação (classes CSS/Tailwind).
- Não introduz um novo token de cor de sucesso no `DESIGN.md`; reaproveita o token de sucesso já existente (`--color-success-text` e seu par de fundo), definindo-o se ainda não existir formalmente.

## Decisions

- **Reaproveitar o token de sucesso existente** (`--color-success-text`, já usado em `StatusBadge` de pedidos) em vez de criar um token novo, para manter a paleta de status enxuta e consistente com o "Named Rules" do `DESIGN.md` (nenhuma cor literal fora dos tokens).
  - Alternativa considerada: manter `green-*`/`emerald-*` do Tailwind por serem "próximas" do trust-green — rejeitada por perpetuar a inconsistência entre temas e por já existir um token equivalente em uso no mesmo módulo.
- **Aplicar o hover-lift apenas aos cards clicáveis** (links de navegação), não às KPI cards de vendas (que não são clicáveis) — mantendo a regra do `DESIGN.md` de que elevação é feedback de intenção, não decoração.
- **Auditoria via grep** por padrões de cor literal (`gray-`, `green-`, `emerald-`, hex literais) restrita a `src/app/(fornecedor)/**` e componentes compartilhados usados só por ele (`coupon-status-badge.tsx`), em vez de uma varredura no repo inteiro — escopo do change é só o módulo fornecedor.

## Risks / Trade-offs

- [Trocar a cor do badge pode mudar sutilmente o tom percebido de "Ativo" em relação ao verde atual] → Usar o mesmo token já validado visualmente em `StatusBadge` (pedidos), que já convive com o resto do produto.
- [Auditoria de cores literais pode encontrar mais ocorrências do que o previsto, expandindo o escopo] → Limitar a mudança aos arquivos citados na Impact do proposal; qualquer achado fora desses arquivos é registrado como follow-up, não bloqueia este change.
