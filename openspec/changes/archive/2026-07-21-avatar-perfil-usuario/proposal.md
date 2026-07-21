## Why

Hoje a tela de editar perfil (`/perfil`) não permite que o usuário personalize sua conta com uma foto — o avatar aparece como iniciais/placeholder em toda a aplicação (navbar, avaliações, etc.). Adicionar upload de imagem de perfil aumenta a percepção de identidade e completude do perfil, aproximando a experiência da de um marketplace real (Mercado Livre permite foto de perfil).

## What Changes

- Adicionar campo de upload de imagem de perfil (avatar) na tela de editar perfil (`src/app/(home)/perfil/_components/profile-form.tsx`).
- Novo componente de UI para seleção/preview/remoção da imagem (input de arquivo com preview circular, estado de loading e erro).
- Validação client-side de tipo de arquivo (JPEG/PNG/WEBP) e tamanho máximo (ex.: 5MB) antes do envio.
- Novo `avatar.service.ts` para enviar a imagem via `multipart/form-data` para a API (endpoint novo, já que não existe endpoint de upload de avatar hoje).
- Extensão do tipo de usuário para incluir `avatarUrl` (não existe hoje um `User` type consolidado — o dado vive espalhado entre `auth.service.ts` e `personal-data.ts`; este change formaliza um campo de avatar acessível pelo app).
- Atualização de `next.config` (`images.remotePatterns`) para permitir o domínio de armazenamento das imagens de avatar.
- Propagação do avatar para os pontos onde hoje há placeholder de usuário (ex.: navbar), quando a imagem existir.
- **BREAKING**: nenhuma — funcionalidade aditiva; usuários sem avatar continuam vendo o placeholder atual.

## Capabilities

### New Capabilities
- `user-avatar-upload`: upload, validação, preview e remoção de imagem de perfil do usuário na tela de editar perfil, incluindo o serviço de comunicação com a API e exibição do avatar salvo.

### Modified Capabilities
(nenhuma capability existente com spec formal cobre a tela de perfil hoje — não há requisitos publicados sendo alterados)

## Impact

- **Frontend**: `src/app/(home)/perfil/_components/profile-form.tsx`, `src/app/(home)/perfil/actions.ts`, novo `src/services/avatar.service.ts`, novo tipo em `src/types/` (ex.: `user.ts` ou extensão de `personal-data.ts`), `next.config` (remotePatterns), possíveis pontos de exibição de avatar (navbar/header).
- **Backend (`Mercado-SemiLivre.api`)**: novo endpoint de upload de avatar (ex.: `POST /me/avatar`) e armazenamento/servimento da imagem — hoje não existe nenhuma rota ou storage de imagem de usuário; este change assume que o endpoint precisará ser criado (fora do escopo deste change se o time de backend tratar separadamente — a decidir em design.md).
- **Infra**: definição de onde as imagens serão armazenadas (storage local da API vs. serviço externo tipo S3/Cloudinary) — detalhado em design.md.
