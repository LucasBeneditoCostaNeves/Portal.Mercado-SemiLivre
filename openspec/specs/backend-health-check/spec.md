# backend-health-check Specification

## Purpose
TBD - created by archiving change keep-backend-warm. Update Purpose after archive.
## Requirements
### Requirement: Health check endpoint
The system SHALL expose a public `GET /health` endpoint that returns a 200 response quickly, without depending on database connections or other external services, so it can be used both for uptime monitoring and for keep-alive pings.

#### Scenario: Successful health check
- **WHEN** a client sends `GET /health`
- **THEN** the system responds with HTTP 200 and a small JSON body (e.g. `{ "status": "ok" }`) in under 1 second, without requiring authentication

#### Scenario: Health check does not depend on the database
- **WHEN** the database is temporarily unreachable
- **THEN** `GET /health` still responds with HTTP 200, since the endpoint only confirms the application process is running

### Requirement: Scheduled keep-alive ping
The system SHALL be kept from entering an idle/suspended state on the hosting provider by an external scheduled job that periodically calls the health check endpoint at an interval shorter than the provider's inactivity timeout.

#### Scenario: Periodic ping keeps the instance warm
- **WHEN** the external scheduler (cron-job.org) triggers on its configured interval
- **THEN** it sends `GET /health` to the deployed backend URL, and the response resets the hosting provider's inactivity timer

#### Scenario: Ping failure is observable
- **WHEN** a scheduled ping fails or times out
- **THEN** the scheduling service SHALL be configured to notify (e.g. via email) so the failure can be investigated before it affects real users

