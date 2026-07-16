---
target: home
total_score: 31
p0_count: 0
p1_count: 0
timestamp: 2026-07-15T23-08-27Z
slug: src-app-page-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector/evidence sub-agent)

**3ª rodada** — 18/40 (Poor) → 28/40 (Good) → agora.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | Cart/favorites load failures now surfaced; `FavoriteButton` add/remove failures still só logam no console |
| 2 | Match System / Real World | 3/4 | Ícone de "Solicitações" na navbar leva para `/ajuda` — nome não bate com o destino |
| 3 | User Control and Freedom | 3/4 | Sem armadilhas; páginas coming-soon oferecem pouco além de voltar pela navbar |
| 4 | Consistency and Standards | 3/4 | Todos os itens de nav têm ícone+rótulo, exceto o de "Solicitações" |
| 5 | Error Prevention | 3/4 | Busca com mínimo de 2 caracteres, sem ações destrutivas na página |
| 6 | Recognition Rather Than Recall | 3/4 | Histórico de busca, ícones rotulados (exceto o já citado) |
| 7 | Flexibility and Efficiency | 3/4 | Padrão adequado para o registro de storefront |
| 8 | Aesthetic and Minimalist Design | 4/4 | Grid denso, uma cor de destaque, zero ruído decorativo |
| 9 | Error Recovery | 3/4 | Mensagem de busca curta é clara e bem posicionada; falha ao favoritar ainda não tem feedback |
| 10 | Help and Documentation | 3/4 | `/ajuda` agora é FAQ real e específica — grande avanço |
| **Total** | | **31/40** | **Boa** — subiu de 28/40. Zero P0/P1 restantes |

## Veredito anti-slop

**Não é AI slop.** Sistema de tokens consistente, uma cor de destaque usada com disciplina, cópia específica em vez de genérica. O conteúdo novo (FAQ, páginas institucionais diferenciadas, estados de erro) é exatamente o tipo de detalhe que um clone raso pularia.

**Scan determinístico**: exit code 2, 12 findings — 1 `gray-on-color`, 11 `design-system-font-size`. Mesmos falsos positivos já resolvidos nas rodadas anteriores (zinc-900 sobre amarelo = Signage Ink documentado; 9-11px dentro da faixa documentada em prosa do DESIGN.md). Nenhum finding novo genuíno.

**Evidência de navegador**: indisponível (mesma limitação de sessão).

## O que está funcionando

1. **`/ajuda` agora é conteúdo real** — 6 perguntas específicas (frete, troca em 7 dias corridos, formas de pagamento incluindo Pix, redefinição de senha) que parecem escritas por alguém que pensou no que um comprador de verdade perguntaria.
2. **Distinção vazio/falha implementada corretamente** — `getFavoritesMapWithStatus` é aditiva (não quebra os outros dois callers de `getFavoritesMap`), e o badge do carrinho mostra um estado de erro visível em vez de simplesmente sumir.
3. **Mensagem de busca curta bem executada** — posicionada certo, `role="alert"`, `aria-describedby`/`aria-invalid`, some sozinha ao digitar 2+ caracteres.

## Problemas restantes (nenhum P0/P1)

**[P2] Falha ao favoritar/desfavoritar é invisível para o usuário** — `favorite-button.tsx` reverte a UI otimista silenciosamente no catch, só loga no console. É o único ponto da varredura de erros desta rodada que não ganhou o mesmo tratamento dos irmãos (badge do carrinho, mapa de favoritos). Sugestão: reaproveitar o padrão `LoadErrorToast` já criado. → `/impeccable harden`

**[P3] Ícone de nav sem rótulo visível e com nome que não bate com o destino** — o ícone que leva para `/ajuda` tem `aria-label="Solicitações"`, não "Ajuda", e é o único item da navbar sem legenda visível. → `/impeccable clarify`

**[P3] Home sem `<h1>` na página** — vai direto de `Navbar` para o `HeroBanner` (`h2`), sem heading de nível 1 em lugar nenhum. → `/impeccable harden`

## Personas

**Jordan**: tudo bem, exceto o ícone sem legenda de "Solicitações"/Ajuda.
**Riley**: testou falha de carrinho e de favoritos — ambos tratados; falha ao favoritar em si (clique único) ainda reverte silenciosamente.
**Sam**: anéis de foco presentes e consistentes em tudo verificado; o mismatch de aria-label é o único ponto de atrito.
**Renata (projeto-específico, cética do clone fiel)**: Privacidade/Termos ainda são placeholders — honestos, bem escritos, mas ainda placeholders — o único ponto onde "clone fiel" cede para "projeto de portfólio", o que é razoável dado o próprio PRODUCT.md.

## Observações menores

- `hero-banner.tsx` ainda mistura `#FFE600` hardcoded com `var(--color-brand)` no mesmo arquivo — inconsistência pré-existente, não nova.
- Sem `prefers-reduced-motion` em `globals.css` — baixo risco (só transições curtas de hover), mas vale uma linha.
