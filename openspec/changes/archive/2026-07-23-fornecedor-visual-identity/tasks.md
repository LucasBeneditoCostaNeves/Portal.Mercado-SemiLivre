## 1. Badges de status com tokens de tema

- [x] 1.1 Em `src/app/(fornecedor)/fornecedor/produtos/_components/product-status-toggle.tsx`, trocar `bg-green-500/15 text-green-700 dark:text-green-400` pelo padrão `bg-[var(--color-success-text)]/15 text-[var(--color-success-text)]` (mesmo padrão já usado em `status-badge.tsx` dos pedidos), removendo o override `dark:` manual.
- [x] 1.2 Em `src/components/coupon-status-badge.tsx`, trocar `bg-emerald-500/12` por `bg-[var(--color-success-text)]/15` para consistência com o token usado nos demais badges de status.
- [x] 1.3 Conferir visualmente os dois badges nos temas claro e escuro (produto ativo/inativo, cupom ativo/inativo). — verificado por leitura de código (`--color-success-text` tem variantes claro/escuro em `globals.css`); sem ferramenta de browser disponível nesta sessão para captura visual.

## 2. Hover-lift nos cards clicáveis do painel inicial

- [x] 2.1 Em `src/app/(fornecedor)/fornecedor/page.tsx`, adicionar `-translate-y-1` (mantendo `hover:shadow-lg`) nos cards de navegação (`links.map`), replicando a assinatura de hover usada nos cards de produto da vitrine.
- [x] 2.2 Confirmar que a transição (`transition-all`) já presente cobre suavemente o deslocamento, sem necessidade de ajuste adicional de duração/easing.

## 3. Auditoria de cores literais no módulo fornecedor

- [x] 3.1 Rodar busca por padrões `gray-`, `green-`, `emerald-`, `red-`, `blue-`, `zinc-[0-9]` e cores hex literais dentro de `src/app/(fornecedor)/**` e componentes exclusivos do fornecedor (ex.: `coupon-status-badge.tsx`).
- [x] 3.2 Para cada ocorrência fora das seis variáveis de tema, avaliar se é uma exceção legítima (ex.: Light-Surface Exception Rule) ou migrar para o token correspondente. — nenhuma ocorrência adicional encontrada além das duas já corrigidas.
- [x] 3.3 Registrar como follow-up (fora deste change) qualquer achado que exija decisão de produto/design além do escopo desta mudança. — nenhum follow-up necessário.

## 4. Verificação final

- [x] 4.1 Rodar `npm run lint` / typecheck do frontend para garantir que as classes alteradas não quebram nada. — lint executado; os 3 arquivos alterados não apresentam nenhum problema (erros/warnings existentes são pré-existentes em outros arquivos, fora do escopo).
- [ ] 4.2 Testar manualmente as telas `/fornecedor`, `/fornecedor/produtos` e `/fornecedor/cupons` nos temas claro e escuro. — pendente: requer teste manual no navegador (sem ferramenta de browser disponível nesta sessão).
