## Context

Todos os cinco itens vêm da recritique da home page (`/impeccable critique home`, nota 28/40) e são refinamentos pontuais de componentes já existentes — não há mudança de arquitetura, API ou modelo de dados. `CartBadge` e a busca de favoritos já usam `try/catch` ao redor de chamadas de serviço (`getCart`, `getFavoritesMap`); hoje qualquer erro (rede, 500, timeout) é tratado exatamente como "carrinho vazio" porque o `catch` apenas retorna `null`/`{}`. `search-form.tsx` já valida `term.length < 2` antes de navegar, só falta expor isso ao usuário. `UserButton` já calcula `name`/`initial`; só a expressão `{name ? '' : 'Minha conta'}` precisa mudar.

## Goals / Non-Goals

**Goals:**
- Cada correção deve ser visível e testável sem introduzir estado global novo ou dependências.
- Erros de rede devem ficar diferenciáveis de estados vazios legítimos, sem qualquer chamada de API adicional.
- O conteúdo de `/ajuda` deve ser estático (sem CMS, sem nova tabela) e fácil de expandir depois.

**Non-Goals:**
- Não é objetivo criar um sistema de conteúdo/CMS para as páginas institucionais — `/privacidade`, `/termos` e `/vender` continuam como placeholders, só com copy diferenciada.
- Não é objetivo mudar o contrato de `getCart`/`searchProducts`, nem o de `getFavoritesMap` (usado por `buscar` e `/c/[categoryId]`, fora do escopo desta mudança) — o tratamento de erro fica no componente que já os chama, ou em uma função nova e aditiva quando o contrato existente não permite sinalizar falha (ver Decisions).
- Não é objetivo adicionar telemetria/logging de erros nesta mudança.

## Decisions

**Erro de carrinho: estado de erro local no componente, não um novo status de serviço.**
`CartBadge` (Server Component) continua em `try/catch`, mas em vez de silenciosamente retornar `null` no `catch`, renderiza um pequeno indicador de erro (ponto de alerta sobre o ícone de carrinho, com `aria-label` explicando "Não foi possível carregar o carrinho"). Alternativa considerada: propagar o erro para um Error Boundary da navbar inteira — rejeitada porque quebraria a navbar inteira por uma falha isolada de um único ícone. A cor do indicador usa um vermelho fixo (`#B91C1C`), não o token adaptativo `--color-danger-text`: a navbar tem fundo amarelo fixo (`--color-brand`) independentemente do tema, e o valor de dark mode do token (`#F87171`) cai para ~2.2:1 de contraste contra o amarelo, abaixo do mínimo de 3:1 — o mesmo raciocínio já documentado em DESIGN.md para os tokens fixos "Signage Ink"/"Pure White" usados em elementos sobre a superfície amarela.

**Erro de favoritos: função aditiva no serviço, não mudança do `getFavoritesMap` existente.**
`getFavoritesMap` já engole erros internamente (`.catch(() => null)`) e é usado por três páginas (`/`, `/buscar`, `/c/[categoryId]`) que assumem que ele nunca rejeita. Mudar esse comportamento arriscaria quebrar as outras duas páginas, fora do escopo desta mudança. Em vez disso, a home passa a usar uma nova função aditiva `getFavoritesMapWithStatus(token)`, que retorna `{ map, failed }` sem alterar `getFavoritesMap` nem seus outros usos. Quando `failed` é `true`, a home dispara um toast não bloqueante ("Não foi possível carregar seus favoritos") via `react-toastify` (já usado no projeto) em vez de marcar individualmente cada coração de produto como "erro" — evita poluir visualmente um grid denso de cards por uma falha de um dado secundário.

**Feedback de busca abaixo do mínimo: texto auxiliar inline, não um toast.**
Ao tentar submeter com menos de 2 caracteres, `search-form.tsx` mostra um texto de ajuda abaixo do campo ("Digite pelo menos 2 caracteres") em vez de deixar o clique não fazer nada. Alternativa considerada: `toast.error` (biblioteca já usada no projeto) — rejeitada porque um toast é um exagero para uma validação de campo simples, e o padrão do projeto (`FormField`/`SelectField`) já usa texto de erro inline abaixo do campo.

**Conteúdo de `/ajuda`: array estático de perguntas frequentes no próprio arquivo da página.**
Sem necessidade de buscar de uma API — é conteúdo institucional que muda raramente. Um array de `{ pergunta, resposta }` renderizado como uma lista de accordion simples (reaproveitando o padrão visual de cards já estabelecido: `bg-[var(--color-surface-card)]`, `border`, `rounded-xl`). `/privacidade`, `/termos`, `/vender` continuam usando `ComingSoonPage`, mas cada uma recebe título/descrição específicos (sem reaproveitar a mesma frase genérica).

**"Minha conta" sempre visível: remove a condicional, não introduz um novo componente.**
Troca `{name ? '' : 'Minha conta'}` por sempre renderizar "Minha conta", independentemente de haver `name`. O círculo com a inicial continua aparecendo ao lado — a mudança é puramente textual.

## Risks / Trade-offs

- [Risco] O indicador de erro no `CartBadge`/favoritos pode ficar visualmente ambíguo em um ícone pequeno (16-20px) → Mitigação: usar `aria-label` explícito para leitores de tela e uma cor de alerta (`--color-danger-text`, já criado na correção anterior) que se distinga do badge numérico normal.
- [Risco] O texto de ajuda da busca pode ser perdido se o usuário submeter e navegar rápido → Mitigação: o texto aparece imediatamente no mesmo render (sem round-trip), então fica visível antes de qualquer navegação ocorrer (a navegação só acontece quando `term.length >= 2`).
- [Trade-off] A FAQ estática de `/ajuda` não é dinâmica nem pesquisável — aceitável para o escopo desta correção; um sistema de ajuda mais robusto fica para uma mudança futura, citado como possibilidade em `openspec/changes` mas não implementado aqui.

## Migration Plan

Mudança puramente de frontend, sem estado persistido nem migração de dados. Deploy é o build normal do Next.js; não há rollback especial além de reverter os arquivos alterados.

## Open Questions

- O conteúdo real das perguntas frequentes de `/ajuda` (texto exato de cada resposta) precisa ser escrito durante a implementação — não há uma fonte de verdade existente no projeto para essas respostas. Serão redigidas com base no que já está documentado no PRD/fluxos existentes (frete, trocas, pagamento, conta).
