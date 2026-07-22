## Context

O projeto (Next.js, App Router, Server Components por padrão) usa hoje SVGs inline em componentes de UI (`navbar`, `favorite-button`, `search-form`, `theme-toggle`, formulários de login/cadastro, checkout). Não há dependência de ícones instalada. O design system define paleta clara/escura via seis CSS custom properties de tema (`--color-bg-*`, `--color-border`, `--color-text-*`) e um único accent (`#FFE600`), com navy (`#2D3277`) como cor secundária — os ícones devem herdar cor via `currentColor`/tokens, nunca hex fixo.

## Goals / Non-Goals

**Goals:**
- Padronizar ícones de UI com uma única biblioteca, leve e tree-shakeable, compatível com Server Components (a maioria dos ícones não precisa de `"use client"`).
- Criar um wrapper único de import (`src/components/ui/icons.ts` ou similar) para desacoplar o app da lib específica.
- Substituir SVGs inline repetidos por componentes da lib, preservando comportamento (estados hover, preenchido/vazio, tamanho, cor por tema).
- Preencher ícones ausentes em pontos identificados (ex.: ações do `product-card`, itens do `checkout-stepper`).

**Non-Goals:**
- Não mexer em logos/marcas (`mercadolivre-logo.tsx`, `google-icon.tsx`) — continuam SVG custom.
- Não introduzir sistema de ícones customizado/sprite próprio.
- Não alterar comportamento funcional dos componentes, apenas a apresentação visual do ícone.

## Decisions

- **Biblioteca: `lucide-react`** em vez de `react-icons` ou `@heroicons/react`.
  - Por quê: estilo outline consistente com o visual "flat-at-rest, lift-on-hover" do DESIGN.md, tree-shaking nativo (import nomeado por ícone), API simples (`size`, `strokeWidth`, `className`/`color`), sem dependência de Tailwind (o projeto não usa Tailwind — heroicons pressupõe isso com mais força).
  - Alternativas consideradas: `react-icons` (bundle maior, mistura estilos de várias fontes, menos consistência visual), `@heroicons/react` (bom, mas conjunto menor de ícones e acoplado à convenção Tailwind).
- **Wrapper de acesso único**: criar `src/components/ui/icon.tsx` (ou reexport em `src/components/ui/icons.ts`) que re-exporta os ícones usados no projeto a partir de `lucide-react`. Componentes de app importam desse arquivo, não diretamente de `lucide-react`.
  - Por quê: centraliza a superfície de troca de lib (alinhado a DIP do AGENTS.md) e facilita auditoria de quais ícones estão em uso.
- **Server vs Client Components**: ícones de `lucide-react` são Server Component-safe por padrão (não usam hooks). Só herdam `"use client"` se o componente pai já for client (ex.: `favorite-button`, `theme-toggle`, `search-form` que têm interatividade). Não forçar `"use client"` extra.
- **Cor/tamanho**: ícones usam `className="..."` com classes que resolvem para as custom properties de tema (ex. `text-[color:var(--color-text-secondary)]`) ou herdam `currentColor` do elemento pai — nunca hex literal.

## Risks / Trade-offs

- [Divergência visual durante a transição, com alguns SVGs antigos e alguns ícones novos coexistindo] → Migrar todos os pontos identificados na mesma mudança, revisão visual final cobre os componentes afetados.
- [Ícone da lib não ter exatamente o mesmo desenho do SVG customizado atual (ex. olho de senha, seta de dropdown)] → Escolher o ícone mais próximo semanticamente da lib; pequenas diferenças de traço são aceitáveis dado o objetivo de padronização.
- [Tree-shaking falhar e aumentar bundle] → Usar apenas imports nomeados (`import { Heart } from "lucide-react"`) via o wrapper, nunca `import * as Icons`.

## Migration Plan

1. Instalar `lucide-react`.
2. Criar wrapper de ícones.
3. Migrar componente a componente (navbar → favorite-button → search-form → theme-toggle → login/cadastro → checkout), validando visualmente em light e dark mode.
4. Adicionar ícones nos pontos identificados como faltantes.
5. Rodar lint/typecheck e revisão visual manual (não há rollback especial — é reversível via git revert caso necessário).
