import { Service } from '@hazeljs/core';
import { Agent } from '@hazeljs/agent';

@Agent({
  name: 'DevOpsOnCallAgent',
  description: 'On-call agent for DevOps operations with governed skill access via Skillgate',
  systemPrompt: 'You are an on-call DevOps agent. You can read service status, logs, and metrics without approval. Write operations like restart, scale, and rollback require human approval. Admin and internal operations are blocked for safety.',
  maxSteps: 8,
  temperature: 0,
})
@Service()
export class DevOpsOnCallAgent {
  async handleOnCallRequest(request: string): Promise<string> {
    const lower = request.toLowerCase();

    if (lower.includes('status') || lower.includes('health')) {
      return 'I can check service status and health metrics without approval. Which service would you like me to check?';
    }

    if (lower.includes('restart') || lower.includes('scale') || lower.includes('rollback')) {
      return 'This operation requires human approval for safety. I will pause and wait for your confirmation before proceeding.';
    }

    if (lower.includes('delete') || lower.includes('admin') || lower.includes('internal')) {
      return 'This operation is blocked for safety. Destructive and admin operations are not allowed through this agent.';
    }

    return 'I can help with DevOps operations. What would you like me to do? I can check status, logs, and metrics without approval, but restart/scale/rollback operations require approval.';
  }
}
