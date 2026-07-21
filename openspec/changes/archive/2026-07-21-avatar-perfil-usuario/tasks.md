## 1. Tipos e contrato

- [x] 1.1 Criar `src/types/user.ts` com o tipo consolidado de usuário incluindo `avatarUrl?: string`
- [x] 1.2 Definir/confirmar contrato do endpoint com o backend: `POST /me/avatar` (multipart/form-data, retorna `{ avatarUrl: string }`) e `DELETE /me/avatar`

## 2. Service de avatar (frontend)

- [x] 2.1 Criar `src/services/avatar.service.ts` com `uploadAvatar(file: File, token: string)` usando `fetch` com `FormData` (sem definir `Content-Type` manualmente)
- [x] 2.2 Adicionar `removeAvatar(token: string)` em `avatar.service.ts` para o fluxo de remoção
- [x] 2.3 Tratar erros de rede/resposta não-OK e propagar mensagens de erro tipadas

## 3. Validação client-side

- [x] 3.1 Criar utilitário de validação de arquivo (tipo `image/jpeg`, `image/png`, `image/webp`; tamanho máx. 5MB)
- [x] 3.2 Escrever mensagens de erro para tipo inválido e tamanho excedido

## 4. UI — componente de avatar

- [x] 4.1 Criar componente `avatar-upload.tsx` (Client Component) com input de arquivo estilizado, preview circular e botão de remover
- [x] 4.2 Implementar preview otimista com `URL.createObjectURL` e revogação (`URL.revokeObjectURL`) ao desmontar/trocar arquivo
- [x] 4.3 Estados de loading (enviando), sucesso e erro (com reversão do preview) no componente
- [x] 4.4 Integrar `avatar-upload.tsx` em `src/app/(home)/perfil/_components/profile-form.tsx`

## 5. Server Action

- [x] 5.1 Criar `updateAvatar` (Server Action) em `src/app/(home)/perfil/actions.ts` que recebe o `File`, chama `avatar.service.ts` e retorna o novo `avatarUrl` ou erro
- [x] 5.2 Criar `deleteAvatar` (Server Action) equivalente para remoção
- [x] 5.3 Revalidar dados do usuário na página de perfil após sucesso (`revalidatePath` ou equivalente)

## 6. Exibição do avatar em outros pontos

- [x] 6.1 Atualizar componente de navbar/header que hoje exibe placeholder de usuário para usar `avatarUrl` quando disponível
- [x] 6.2 Garantir fallback consistente (placeholder atual) quando `avatarUrl` for `undefined`

## 7. Configuração

- [x] 7.1 Atualizar `next.config` (`images.remotePatterns`) com o domínio de storage do avatar assim que definido pelo backend

## 8. Validação e testes

- [x] 8.1 Testar fluxo completo: upload, preview, persistência, reload da página mantendo o avatar
- [ ] 8.2 Testar rejeição de arquivo inválido (tipo e tamanho)
- [ ] 8.3 Testar remoção de avatar e retorno ao placeholder
- [ ] 8.4 Testar cenário de falha de rede/API e reversão do preview
- [x] 8.5 Rodar Prettier/lint no código gerado antes de finalizar
