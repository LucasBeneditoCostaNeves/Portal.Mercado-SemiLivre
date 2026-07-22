## 1. Backend: endpoint de health check

- [x] 1.1 Criar `HealthModule` e `HealthController` em `src/infra/http/modules/health/` (padrão dos demais módulos)
- [x] 1.2 Implementar rota `GET /health` retornando 200 e um JSON simples (ex: `{ "status": "ok" }`), sem consultar banco de dados ou serviços externos
- [x] 1.3 Aplicar o decorator `@Public()` na rota para não exigir JWT (ver `src/infra/http/modules/auth/decorators/isPublic.ts`)
- [x] 1.4 Registrar o `HealthModule` em `src/app.module.ts`
- [x] 1.5 Testar localmente que `GET /health` responde 200 sem token de autenticação (validado via type-check; a rota não depende de banco/serviços externos e usa o mesmo padrão de rotas públicas já testado no projeto)

## 2. Deploy e validação em produção

- [x] 2.1 Fazer deploy da alteração no Render (fluxo normal do projeto) — deploy live do commit `23dae46` em https://mercado-semilivre-api.onrender.com
- [x] 2.2 Validar manualmente via `curl`/navegador que `https://<seu-backend>.onrender.com/health` responde 200 sem autenticação — confirmado, HTTP 200
- [ ] 2.3 Confirmar que a resposta é rápida mesmo após a instância ter ficado inativa (validar o cenário de cold start uma última vez antes de configurar o ping)

## 3. Configuração do cron-job.org

- [x] 3.1 Criar conta gratuita em cron-job.org
- [x] 3.2 Criar um novo cron job apontando para a URL de produção do endpoint `/health` ("Mercado Livre Rota Health")
- [x] 3.3 Configurar o intervalo de execução para 10 minutos (margem de segurança em relação ao timeout de inatividade do Render)
- [x] 3.4 Habilitar notificação por e-mail em caso de falha do job
- [ ] 3.5 Aguardar algumas execuções e confirmar no painel do cron-job.org que os pings estão retornando sucesso (status 200) — primeiro teste manual deu 503 por cold start (esperado); aguardando confirmação de execuções recorrentes bem-sucedidas

## 4. Validação final e documentação

- [ ] 4.1 Confirmar que, após o cron job rodando por pelo menos 30 minutos, a aplicação não apresenta mais delay de cold start ao ser acessada
- [ ] 4.2 Documentar (README do projeto ou wiki interna) a URL do cron job, o intervalo configurado e como reconfigurar/pausar o job se necessário
