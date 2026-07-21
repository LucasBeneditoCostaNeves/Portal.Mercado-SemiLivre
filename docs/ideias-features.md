# Ideias de Features — Backlog

Status atual do projeto: auth, home, busca, categorias, produto + avaliações, carrinho, checkout + endereço, favoritos, histórico, cupons, dark mode já implementados. Em andamento: `user-profile-page`, `keep-backend-warm`.

## Storefront (prioridade alta)

- **Pedidos / rastreamento** — página "Meus Pedidos" com status (processando/enviado/entregue). Falta fechar o pós-compra, já que hoje só existe histórico de navegação/compra sem tracking.
- **Avaliação pós-compra** — fluxo para o comprador avaliar produto/vendedor depois que o pedido chega. Fecha o loop com o sistema de avaliações do produto já existente.
- **Chat comprador-vendedor** — perguntas antes da compra, recurso clássico do Mercado Livre.
- **Comparador de produtos** — selecionar 2-3 itens e comparar lado a lado.

## Fornecedor

- **Dashboard de vendas** — métricas de vendas, produtos mais vendidos. Precisa manter a energia consumer da marca, não virar tabela genérica de SaaS.
- **Gestão de estoque/anúncios** — CRUD de produtos pelo próprio fornecedor.

## Admin

- **Moderação de anúncios/avaliações** — aprovar/reportar conteúdo.

## Transversal

- **Notificações** — sino na navbar (pedido enviado, cupom expirando, resposta de pergunta).
- **Sistema de frete calculado por CEP** — reforça fidelidade ao Mercado Livre.
