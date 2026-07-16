## 1. Rodapé: nome de marca e destinos reais

- [x] 1.1 Corrigir o texto de copyright em `home-footer.tsx` de "Mercado Livre" para "Mercado Semilivre"
- [x] 1.2 Escrever o conteúdo real de FAQ para `/ajuda` (perguntas frequentes sobre frete, trocas, pagamento e conta) e substituir o `ComingSoonPage` genérico
- [x] 1.3 Diferenciar o texto de título/descrição de `/privacidade`, `/termos` e `/vender` para que cada uma tenha copy específica (mantendo o padrão visual de placeholder "em breve")

## 2. Navbar: erro de carrinho e favoritos

- [x] 2.1 Atualizar `CartBadge` (`navbar.tsx`) para distinguir "carrinho vazio" de "falha ao carregar o carrinho", exibindo um indicador de erro discreto com `aria-label` no segundo caso
- [x] 2.2 Atualizar a leitura de `getFavoritesMap` na home para não tratar falha de rede como "sem favoritos" nos componentes que dependem desse dado
- [x] 2.3 Verificar contraste e tamanho do indicador de erro (usar `--color-danger-text`) contra o fundo `--color-brand` da navbar — calculado e trocado para um vermelho fixo (`#B91C1C`, 5.1:1), já que a navbar é sempre amarela independente do tema

## 3. Navbar: rótulo "Minha conta"

- [x] 3.1 Remover a condicional que oculta o texto "Minha conta" em `UserButton` (`navbar.tsx`) quando o usuário está logado

## 4. Busca: feedback de mínimo de caracteres

- [x] 4.1 Adicionar estado local em `search-form.tsx` para exibir texto de ajuda quando a submissão ocorre com menos de 2 caracteres
- [x] 4.2 Garantir que o texto de ajuda desaparece assim que o termo atinge 2+ caracteres

## 5. Verificação

- [x] 5.1 Rodar `tsc --noEmit` e confirmar ausência de erros de tipo
- [x] 5.2 Verificar visualmente (ou via curl/HTML) que `/ajuda`, `/privacidade`, `/termos` e `/vender` renderizam conteúdo distinto entre si
- [x] 5.3 Confirmar que o rodapé exibe "Mercado Semilivre" no HTML renderizado
- [x] 5.4 Rodar `/impeccable critique home` novamente e comparar com a nota anterior (28/40) — nova nota: 31/40, zero P0/P1 restantes
