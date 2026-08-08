# HazelJS DevOps On-Call Agent with Skillgate

A HazelJS Skillgate demo showcasing a governed DevOps on-call agent with automatic OpenAPI classification, approval workflows, and safety defaults.

It demonstrates:

- **Skillgate**: Automatic OpenAPI spec parsing and classification into read/write/denied operations
- **Safety defaults**: Read-only operations (GET status/logs/metrics) require no approval
- **Approval gating**: Write operations (restart/scale/rollback) require human approval
- **Denial by default**: DELETE and admin/internal routes are blocked unless explicitly opted in
- **Tool count guardrails**: Warns past 12 tools, fails past 24 tools to prevent tool explosion
- **SSRF protection**: Safe base URL validation for external API calls

## Run

```bash
npm install
npm run build
npm run dev
```

The app listens on `http://localhost:3000` by default.

## Try It

```bash
curl -s -X POST http://localhost:3000/devops/on-call \
  -H 'content-type: application/json' \
  -d '{"message":"Check the status of the production service","userId":"on-call-engineer-1"}'
```

```bash
curl -s -X POST http://localhost:3000/devops/on-call \
  -H 'content-type: application/json' \
  -d '{"message":"Restart the production service","userId":"on-call-engineer-1"}'
```

```bash
curl -s http://localhost:3000/devops/skillgate/report
```

Open the inspector:

```txt
http://localhost:3000/__hazel
```

## Skillgate Classification

The DevOps API OpenAPI spec is automatically classified:

- **Read-only (no approval)**: GET /api/services, GET /api/services/{id}/status, GET /api/services/{id}/logs, GET /api/services/{id}/metrics, GET /api/incidents
- **Write (approval required)**: POST /api/services/{id}/restart, POST /api/services/{id}/scale, POST /api/deployments, POST /api/deployments/{id}/rollback
- **Denied (blocked)**: DELETE /api/incidents/{id}, DELETE /api/admin/services/{id}, GET /api/internal/config

## Standout Moment

The standout feature is the human approval pause for dangerous operations. When the agent tries to restart production, it pauses for a human yes/no confirmation. This pause survives server restarts, ensuring safety even across system failures.

## HazelJS Packages Used

- `@hazeljs/agent` ^2.0.1 - Agent runtime with tools and Skillgate integration
- `@hazeljs/ai` ^2.0.1 - AI integration module
- `@hazeljs/cache` ^2.0.1 - Caching layer
- `@hazeljs/config` ^2.0.1 - Configuration management
- `@hazeljs/core` ^2.0.1 - Core framework with DI and routing
- `@hazeljs/eval` ^2.0.1 - Evaluation toolkit
- `@hazeljs/guardrails` ^2.0.1 - Content safety and PII handling
- `@hazeljs/inspector` ^2.0.1 - Runtime inspector and DevTools
- `@hazeljs/mcp` ^2.0.1 - Model Context Protocol integration
- `@hazeljs/observability` ^2.0.1 - OpenTelemetry observability
- `@hazeljs/prompts` ^2.0.1 - Prompt engineering utilities
- `@hazeljs/resilience` ^2.0.1 - Resilience patterns (retry, circuit breaker)
- `@hazeljs/skillgate` ^2.0.1 - OpenAPI to governed agent skills
- `@hazeljs/swagger` ^2.0.1 - OpenAPI document generation

## License

Apache-2.0
