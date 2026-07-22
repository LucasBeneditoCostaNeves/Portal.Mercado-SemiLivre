## 1. Menu "Minha conta" na navbar

- [x] 1.1 Extrair/transformar `UserButton` (`src/app/(home)/_components/navbar.tsx`) em client component com estado de aberto/fechado (`useState`)
- [x] 1.2 Implementar fechamento do menu ao clicar fora (listener de `click` no `document`) e ao pressionar Esc
- [x] 1.3 Adicionar atributos de acessibilidade (`aria-haspopup`, `aria-expanded`, gerenciamento de foco)
- [x] 1.4 Renderizar as opções "Ver perfil" (link para `/perfil`) e "Sair" (aciona logout) no menu
- [x] 1.5 Estilizar o dropdown seguindo os tokens de tema do projeto (`--color-bg-elevated`, `--color-border`, etc.)

## 2. Logout

- [x] 2.1 Criar Server Action `logout()` que chama `clearSession()` (`src/lib/session.ts`) e faz `redirect('/login')`
- [x] 2.2 Conectar a opção "Sair" do menu à Server Action `logout()`
- [x] 2.3 Validar que, após logout, acessar `/perfil` diretamente redireciona para `/login` (coberto por `src/proxy.ts`, equivalente ao middleware nesta versão do Next.js, e reforçado pelo guard em `page.tsx`)

## 3. Rota `/perfil` — leitura de dados

- [x] 3.1 Criar `src/app/(home)/perfil/page.tsx` como Server Component, lendo sessão via `getSession()`/`decodeJwt()` e redirecionando para `/login` se ausente
- [x] 3.2 Implementar chamada de serviço para `GET /me/personal-data` usando `fetch` nativo (sem Axios), seguindo o padrão de services já usado no projeto (endpoint real confirmado no backend como `/me/personal-data`, não `/users/:userId/personal-data`)
- [x] 3.3 Tratar caso de usuário sem dados pessoais cadastrados (campos vazios, sem erro)

## 4. Rota `/perfil` — edição de dados

- [x] 4.1 Criar `src/app/(home)/perfil/_components/profile-form.tsx` (client component) reaproveitando `SelectField` e máscaras de `src/lib/masks.ts`
- [x] 4.2 Criar `src/app/(home)/perfil/actions.ts` com `updateProfile(prevState, formData)` compatível com `useActionState`, chamando `POST`/`PUT /me/personal-data`
- [x] 4.3 Validar campos no server action (CPF, telefone, data de nascimento) reaproveitando validadores existentes do cadastro
- [x] 4.4 Exibir mensagem de sucesso após salvar e `revalidatePath('/perfil')` — feedback via toast (`react-toastify`, sistema já usado em `favorite-button.tsx`/`price-box.tsx`), disparado por `useEffect` reagindo ao `state` da action
- [x] 4.5 Exibir mensagens de erro por campo quando a validação falhar — erros por campo continuam inline junto ao input (a11y), mais um toast genérico de erro

## 5. Estilização (impeccable)

- [x] 5.1 Rodar o skill `impeccable` sobre a página `/perfil` e o dropdown "Minha conta" já implementados, seguindo `DESIGN.md`/`PRODUCT.md` — corrigidos: cards com `rounded-2xl`/`bg-elevated` fora do padrão (ajustado para `rounded-xl`/`bg-secondary`, alinhado a `product-card.tsx`), cabeçalhos de seção com tamanho fora do type ramp (`text-sm` uppercase → `text-base` semibold, seguindo o padrão de "Resumo da compra"), dropdown sem transição de entrada (adicionada via `@starting-style`, respeitando `prefers-reduced-motion`)
- [x] 5.2 Ajustar responsividade da página de perfil (mobile/desktop) e do dropdown — grid de CPF/Data de nascimento agora empilha em mobile (`grid-cols-1 sm:grid-cols-2`); nome/e-mail protegidos contra overflow em telas estreitas (`truncate`/`min-w-0`)

## 6. Verificação

- [ ] 6.1 Testar manualmente em navegador: abrir/fechar menu, clicar fora, Esc, navegação para "Ver perfil" (markup e handlers revisados; interação real de clique/teclado ainda não exercitada em navegador — ambiente sem ferramenta de browser)
- [x] 6.2 Testar logout: confirmado que `/perfil` sem cookie `session` redireciona (307) para `/login`, equivalente ao estado pós-logout (`clearSession()` apenas remove esse mesmo cookie)
- [x] 6.3 Testar visualizar perfil com e sem dados pessoais cadastrados — validado end-to-end contra API real (usuário de teste criado e removido)
- [x] 6.4a Testar atualização com sucesso — validado end-to-end (criação e atualização via `/me/personal-data`, refletido na página)
- [ ] 6.4b Testar atualização com dado inválido — validação de regex/CPF/idade conferida no código; envio real de formulário com erro ainda não exercitado em navegador
- [x] 6.5 Rodar lint/build (`npm run lint`, `npm run build`) sem erros
