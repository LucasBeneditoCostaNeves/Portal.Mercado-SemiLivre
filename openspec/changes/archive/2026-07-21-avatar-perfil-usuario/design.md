## Context

A tela de editar perfil (`src/app/(home)/perfil/`) segue o padrão: `page.tsx` (Server Component) → `profile-form.tsx` (Client Component com `useActionState`) → Server Action em `actions.ts` → service (`personal-data.service.ts`) usando `authenticatedFetch` (wrapper de `fetch`, JSON apenas). Não existe hoje nenhum fluxo de upload de arquivo no frontend nem endpoint de avatar no backend (`Mercado-SemiLivre.api`). O tipo de usuário está fragmentado entre `auth.service.ts` e `personal-data.ts`, sem campo de imagem.

## Goals / Non-Goals

**Goals:**
- Permitir que o usuário envie, substitua e remova uma foto de perfil pela tela de editar perfil.
- Validar tipo e tamanho do arquivo no client antes do envio, com feedback de erro claro.
- Exibir preview imediato (otimista) e persistir a URL retornada pela API.
- Manter o padrão arquitetural do projeto: Server Component para a página, Client Component só onde há interatividade, lógica de upload isolada em `avatar.service.ts`, mutação via Server Action.

**Non-Goals:**
- Edição de imagem (crop, zoom, filtros) — fica para uma iteração futura.
- Upload de múltiplas imagens ou galeria de avatares.
- Definir a infraestrutura de storage definitiva do backend (S3, Azure Blob, disco local) — este design assume um endpoint HTTP que recebe `multipart/form-data` e devolve uma URL pública; a escolha de storage é decisão do time de backend, fora do escopo deste change frontend-first.

## Decisions

1. **Upload via `multipart/form-data` direto para a API, não via Server Action com `FormData` streaming.**
   O Server Action (`updateAvatar` em `actions.ts`) recebe o `File` do client, repassa para `avatar.service.ts`, que monta o `FormData` e chama `fetch` (sem `Content-Type` manual, deixando o browser/runtime definir o boundary). Alternativa considerada: enviar base64 em JSON — rejeitada por aumentar ~33% o payload e degradar em uploads maiores.

2. **Novo `avatar.service.ts` ao invés de estender `personal-data.service.ts`.**
   `personal-data.service.ts` é JSON-only via `authenticatedFetch<T>`. Upload de arquivo tem semântica diferente (multipart, sem `JSON.stringify`), então isolar em um service próprio respeita Single Responsibility e evita branching dentro do wrapper genérico.

3. **Tipo `avatarUrl?: string` adicionado a um novo `src/types/user.ts` (não em `personal-data.ts`).**
   `PersonalData` representa dados de CPF/telefone/gênero (domínio de cadastro), enquanto avatar é atributo de identidade do usuário — mais próximo do que hoje vive em `auth.service.ts`. Criar `user.ts` como o tipo consolidado de usuário evita acoplar avatar a um domínio que não é o seu.

4. **Validação client-side antes do envio: tipos `image/jpeg`, `image/png`, `image/webp`, tamanho máx. 5MB.**
   Evita round-trip desnecessário para arquivos claramente inválidos. A API deve revalidar o mesmo (nunca confiar só no client), mas essa validação de backend está fora do escopo deste change frontend.

5. **Preview otimista com `URL.createObjectURL` local, substituído pela URL real após confirmação do server action.**
   Dá feedback instantâneo sem esperar round-trip; em caso de erro, reverte para o avatar anterior e exibe mensagem.

6. **Atualizar `next.config` `images.remotePatterns` para o domínio de storage do avatar.**
   Necessário para usar `next/image` com otimização; domínio exato depende da decisão de storage do backend (Open Question).

## Risks / Trade-offs

- [Risco] Backend ainda não expõe endpoint de avatar → bloqueia entrega ponta a ponta. **Mitigação**: implementar frontend com o contrato definido aqui (`POST /me/avatar` multipart, retorna `{ avatarUrl: string }`; `DELETE /me/avatar` para remoção) e coordenar com o time de backend antes de iniciar `tasks.md`.
- [Risco] Upload de arquivos grandes sem compressão client-side pode gerar payloads pesados. **Mitigação**: limite de 5MB no client + orientação futura de compressão/resize (fora do escopo inicial).
- [Trade-off] Preview otimista pode divergir da imagem final se a API redimensionar/reprocessar. **Mitigação**: sempre substituir o objectURL pela URL definitiva assim que a resposta chegar.

## Migration Plan

- Feature aditiva, sem dado existente para migrar. Deploy direto: frontend + endpoint novo no backend, sem impacto em usuários que não interagirem com o novo campo (avatar permanece opcional/placeholder).
- Rollback: remover o bloco de upload da UI e reverter `next.config`; nenhum dado precisa ser desfeito pois `avatarUrl` é opcional.

## Open Questions

- Onde as imagens de avatar serão armazenadas no backend (disco local da API, S3, Azure Blob, Cloudinary)? Define o domínio a whitelisted em `next.config`.
- Existe algum limite de tamanho/dimensão já usado em outro upload de imagem do ecossistema (ex.: produto, fornecedor) que devemos replicar para consistência?
- O endpoint de avatar será versionado junto com `/me/personal-data` ou como recurso independente (`/me/avatar`)?
