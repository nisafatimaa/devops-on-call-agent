import { Skillgate } from '@hazeljs/skillgate';
import { devOpsOpenApiSpec } from '../devops-api/openapi-spec';

export function createDevOpsSkillgate(): Skillgate {
  return Skillgate.fromOpenApi(devOpsOpenApiSpec, {
    agentName: 'devops-on-call',
    invoke: {
      baseUrl: process.env.DEVOPS_API_BASE_URL || 'http://localhost:4000',
      headers: {
        'Authorization': 'Bearer ${DEVOPS_API_TOKEN}',
        'Content-Type': 'application/json',
      },
      ssrfProtection: false,
    },
    include: {
      mode: 'opt-in',
      tags: ['services', 'deployments', 'incidents'],
    },
    warnAbove: 12,
    maxTools: 24,
    strictDescriptions: true,
  });
}
