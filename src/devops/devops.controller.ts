import { Body, Controller, Get, Post } from '@hazeljs/core';
import { AgentService, ToolRegistry } from '@hazeljs/agent';
import type { AgentExecutionResult } from '@hazeljs/agent';
import { DevOpsOnCallAgent } from '../agents/on-call-agent';
import { createDevOpsSkillgate } from '../skillgate/skillgate-config';

interface DevOpsRequestBody {
  message: string;
  userId?: string;
  sessionId?: string;
}

@Controller('devops')
export class DevOpsController {
  private skillgateConfigured = false;
  private toolRegistry = new ToolRegistry();

  constructor(private readonly agentService: AgentService) {}

  @Post('on-call')
  async onCall(@Body() body: DevOpsRequestBody) {
    this.ensureSkillgateConfigured();
    const result = await this.agentService.execute('DevOpsOnCallAgent', body.message, {
      sessionId: body.sessionId,
      userId: body.userId,
      enableMemory: true,
      toolRegistry: this.toolRegistry,
      metadata: {
        channel: 'api',
        demo: 'devops-on-call-agent',
      },
    });

    return this.formatExecution(result);
  }

  @Get('skillgate/report')
  async skillgateReport() {
    const skillgate = createDevOpsSkillgate();
    return skillgate.report();
  }

  @Get('skillgate/skills')
  async skillgateSkills() {
    const skillgate = createDevOpsSkillgate();
    return skillgate.list();
  }

  private formatExecution(result: AgentExecutionResult) {
    return {
      executionId: result.executionId,
      agentId: result.agentId,
      state: result.state,
      response: result.response,
      error: result.error?.message,
      duration: result.duration,
      steps: result.steps.map((step) => ({
        step: step.stepNumber,
        state: step.state,
        action: step.action?.type,
        tool: step.action?.toolName ?? null,
        toolInput: step.action?.toolInput ?? null,
        toolOutput: step.result?.output ?? null,
        error: step.error?.message ?? step.result?.error ?? null,
        duration: step.duration ?? null,
      })),
    };
  }

  private ensureSkillgateConfigured() {
    if (this.skillgateConfigured) {
      return;
    }

    const runtime = this.agentService.getRuntime();
    const skillgate = createDevOpsSkillgate();
    skillgate.register(this.toolRegistry, 'DevOpsOnCallAgent');

    const registeredAgents = new Set(runtime.getAgents());
    if (!registeredAgents.has('DevOpsOnCallAgent')) {
      runtime.registerAgent(DevOpsOnCallAgent);
    }

    runtime.registerAgentInstance('DevOpsOnCallAgent', new DevOpsOnCallAgent());
    this.skillgateConfigured = true;
  }
}
