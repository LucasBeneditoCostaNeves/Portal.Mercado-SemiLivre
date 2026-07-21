## Why

O backend (Mercado-SemiLivre.api) está hospedado no plano free do Render, que suspende (spin down) a instância após ~15 minutos sem tráfego. Quando alguém acessa a aplicação depois de um período de inatividade, o primeiro request demora 30s-60s para responder enquanto o Render reinicia o serviço. Isso é inaceitável em momentos de teste/demonstração, onde a expectativa é que tudo responda instantaneamente.

## What Changes

- Criar um endpoint de health check público e leve (`GET /health`) no backend, que responde rapidamente sem tocar em banco de dados ou dependências externas.
- Configurar um job no cron-job.org para chamar esse endpoint a cada 10-14 minutos, mantendo a instância do Render sempre "quente" e evitando o cold start.
- Documentar o processo de configuração do cron-job.org (URL, intervalo, alertas) para que outra pessoa do time consiga reconfigurar se necessário.

## Capabilities

### New Capabilities
- `backend-health-check`: endpoint HTTP leve que reporta que a aplicação está no ar, usado tanto para o ping de keep-alive quanto para monitoramento básico de disponibilidade.

### Modified Capabilities
(nenhuma capability existente muda de comportamento)

## Impact

- **Afetado**: `Mercado-SemiLivre.api` — novo controller/route de health check.
- **Não afetado**: banco de dados, autenticação, demais módulos de negócio.
- **Externo**: dependência de um serviço terceiro gratuito (cron-job.org) para agendamento do ping; não requer credenciais nem afeta o deploy do Vercel/Render.
- **Custo**: zero — solução usa apenas recursos gratuitos (cron-job.org + endpoint simples).
