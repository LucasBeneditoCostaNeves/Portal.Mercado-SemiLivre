## Context

O backend `Mercado-SemiLivre.api` (NestJS) roda no plano free do Render, que suspende a instância após períodos de inatividade. Ele aplica um `JwtAuthGuard` global via `APP_GUARD` (`src/app.module.ts`), então qualquer rota nova é protegida por padrão a menos que seja marcada como pública através do decorator já existente `@Public()` (`src/infra/http/modules/auth/decorators/isPublic.ts`), usado hoje em rotas como `catalog`, `seed`, `user` e `auth`.

Não existe hoje nenhum endpoint de health check no projeto (não há `app.controller.ts` em `src/`).

## Goals / Non-Goals

**Goals:**
- Expor `GET /health` público, rápido e sem dependência de banco de dados.
- Configurar um ping externo gratuito (cron-job.org) com intervalo menor que o timeout de inatividade do Render (que é de ~15 min), evitando o cold start.
- Deixar a configuração documentada e fácil de reproduzir/ajustar por outra pessoa do time.

**Non-Goals:**
- Não substitui um plano pago do Render — é um contorno (workaround) para o plano free, com limitações conhecidas (ver Riscos).
- Não implementa monitoramento/observabilidade completo (APM, alerting avançado) — apenas o mínimo necessário para saber se o ping falhou.
- Não cobre keep-alive do frontend na Vercel (Vercel não tem esse problema de cold start para SSR/edge da mesma forma).

## Decisions

1. **Endpoint dedicado `GET /health` em um novo `HealthModule`**, em vez de reaproveitar uma rota existente.
   - Alternativa considerada: usar uma rota já pública (ex: `GET /catalog`) para o ping. Rejeitada porque acopla o keep-alive a uma rota de negócio (mudanças futuras nela quebrariam o ping) e pode ter custo maior (acessa banco/serviços).
   - O endpoint de health deve responder sem tocar o `DatabaseModule`, mantendo o ping barato e resiliente mesmo se o banco estiver com problema.

2. **Marcar a rota com `@Public()`** para não exigir JWT, já que o serviço de cron externo não tem como autenticar.

3. **Agendamento via cron-job.org (free tier)**, batendo em `https://<seu-backend>.onrender.com/health` a cada 10 minutos (margem de segurança em relação ao timeout de ~15 min do Render).
   - Alternativa considerada: GitHub Actions com `schedule` (cron). Rejeitada por simplicidade agora — cron-job.org é mais simples de configurar e monitorar via painel, sem precisar de um repositório dedicado ou consumir minutos de Actions. Pode ser revisitado se cron-job.org se mostrar não confiável.

## Risks / Trade-offs

- **[Risco]** Cron-job.org é um serviço de terceiros gratuito — pode ficar fora do ar ou atrasar pings.
  → **Mitigação**: configurar alerta por e-mail no próprio cron-job.org para falhas consecutivas, e documentar como reconfigurar rapidamente.
- **[Risco]** Manter a instância sempre ativa consome as horas gratuitas mensais do Render (750h/mês no free tier), o que pode não ser suficiente se houver múltiplos serviços free na mesma conta.
  → **Mitigação**: documentar esse limite no README do change; se necessário, avaliar upgrade para plano pago.
- **[Risco]** Ping "artificial" mascara problemas reais de performance de cold start, mas não é solução definitiva para tráfego real de usuários vindo de fora do horário do ping.
  → **Mitigação**: aceitável para o caso de uso (demonstrações/testes), documentado como limitação conhecida no proposal.

## Migration Plan

1. Implementar `HealthModule` + `HealthController` com rota `GET /health` pública.
2. Deploy no Render (fluxo normal de deploy já existente).
3. Validar manualmente que a rota responde 200 sem autenticação.
4. Criar conta/job no cron-job.org apontando para a URL de produção do endpoint.
5. Validar no painel do cron-job.org que os pings estão sendo executados com sucesso.

Rollback: remover o job no cron-job.org (não afeta o backend) e/ou reverter o commit do `HealthModule` caso necessário — nenhuma migração de dado envolvida.

## Open Questions

- Qual o intervalo ideal de ping (10 min vs 14 min) considerando o limite exato de inatividade do plano atual do Render? (assumir 10 min como margem segura até confirmação)
