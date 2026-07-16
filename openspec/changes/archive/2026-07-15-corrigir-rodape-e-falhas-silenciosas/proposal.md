## Why

A recritique de `/impeccable critique home` (nota 28/40, subindo de 18/40 após a rodada anterior de correções) encontrou cinco problemas restantes na home page: um erro de marca no rodapé, páginas institucionais que são todas o mesmo placeholder, duas falhas silenciosas (carrinho/favoritos e busca) que deixam o usuário sem feedback, e um rótulo de navegação que some quando o usuário está logado. Nenhum é um bloqueio de uso, mas todos corroem a confiança do comprador ou a usabilidade em momentos de dúvida — exatamente o tipo de detalhe que o PRODUCT.md aponta como o diferencial deste projeto ("craft is the point").

## What Changes

- Corrige o texto de copyright do footer de "Mercado Livre" para "Mercado Semilivre" (`home-footer.tsx`).
- Substitui o placeholder genérico de `/ajuda` por uma página de FAQ com conteúdo real (perguntas frequentes estáticas cobrindo frete, trocas, pagamento e conta). `/privacidade`, `/termos` e `/vender` continuam como "em breve", mas com copy diferenciada por página em vez do texto reaproveitado.
- `CartBadge` e a busca de favoritos na navbar passam a distinguir "vazio" de "falha ao carregar": em caso de erro, exibem um estado de erro discreto (ícone de alerta) em vez de simplesmente não renderizar nada.
- O campo de busca (`search-form.tsx`) ganha feedback visível quando o termo tem menos de 2 caracteres na submissão (texto auxiliar), em vez de simplesmente não fazer nada.
- `UserButton` volta a exibir o texto "Minha conta" mesmo quando o usuário está logado, ao lado do círculo com a inicial, em vez de ocultar o rótulo.

## Capabilities

### New Capabilities

(nenhuma — todas as mudanças são refinamentos de comportamento já especificado)

### Modified Capabilities

- `home-page`: os requisitos de Footer e Navbar mudam — copyright com o nome de marca correto, links institucionais com conteúdo real ou copy diferenciada, badge de carrinho/favoritos com estado de erro visível, feedback de busca abaixo do mínimo de caracteres, e rótulo "Minha conta" sempre visível.

## Impact

- `src/app/(home)/_components/home-footer.tsx`
- `src/app/ajuda/page.tsx` (conteúdo real de FAQ), `src/app/privacidade/page.tsx`, `src/app/termos/page.tsx`, `src/app/vender/page.tsx` (copy diferenciada)
- `src/app/(home)/_components/navbar.tsx` (`CartBadge`, `UserButton`)
- `src/app/(home)/_components/search-form.tsx`
- `openspec/specs/home-page/spec.md` (delta spec para os requisitos de Footer e Navbar)

Sem mudanças de API, banco de dados ou dependências novas. Nenhuma mudança é breaking — todos os comportamentos existentes continuam funcionando, apenas ganham os estados que faltavam.
