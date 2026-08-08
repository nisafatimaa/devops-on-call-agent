export const devOpsOpenApiSpec = {
  openapi: '3.0.0',
  info: {
    title: 'DevOps Platform API',
    version: '1.0.0',
    description: 'Internal DevOps platform for deployments, scaling, and incident management',
  },
  servers: [
    {
      url: 'http://localhost:4000',
      description: 'DevOps Platform API',
    },
  ],
  paths: {
    '/api/services': {
      get: {
        summary: 'List all services',
        description: 'Retrieve a list of all deployed services with their status',
        operationId: 'listServices',
        tags: ['services', 'read-only'],
        responses: {
          '200': {
            description: 'List of services',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      name: { type: 'string' },
                      status: { type: 'string' },
                      replicas: { type: 'integer' },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/services/{serviceId}/status': {
      get: {
        summary: 'Get service status',
        description: 'Retrieve detailed status information for a specific service',
        operationId: 'getServiceStatus',
        tags: ['services', 'read-only'],
        parameters: [
          {
            name: 'serviceId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Service identifier',
          },
        ],
        responses: {
          '200': {
            description: 'Service status',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    name: { type: 'string' },
                    status: { type: 'string' },
                    health: { type: 'string' },
                    uptime: { type: 'number' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/services/{serviceId}/logs': {
      get: {
        summary: 'Get service logs',
        description: 'Retrieve recent logs for a specific service',
        operationId: 'getServiceLogs',
        tags: ['services', 'read-only'],
        parameters: [
          {
            name: 'serviceId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Service identifier',
          },
          {
            name: 'lines',
            in: 'query',
            schema: { type: 'integer', default: 100 },
            description: 'Number of log lines to retrieve',
          },
        ],
        responses: {
          '200': {
            description: 'Service logs',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    logs: { type: 'array', items: { type: 'string' } },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/services/{serviceId}/metrics': {
      get: {
        summary: 'Get service metrics',
        description: 'Retrieve performance metrics for a specific service',
        operationId: 'getServiceMetrics',
        tags: ['services', 'read-only'],
        parameters: [
          {
            name: 'serviceId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Service identifier',
          },
        ],
        responses: {
          '200': {
            description: 'Service metrics',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    cpu: { type: 'number' },
                    memory: { type: 'number' },
                    requests: { type: 'integer' },
                    errors: { type: 'integer' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/services/{serviceId}/restart': {
      post: {
        summary: 'Restart service',
        description: 'Restart a specific service (requires approval)',
        operationId: 'restartService',
        tags: ['services', 'write', 'approval-required'],
        parameters: [
          {
            name: 'serviceId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Service identifier',
          },
        ],
        responses: {
          '200': {
            description: 'Service restarted',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    status: { type: 'string' },
                    restartedAt: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/services/{serviceId}/scale': {
      post: {
        summary: 'Scale service',
        description: 'Scale a service up or down (requires approval)',
        operationId: 'scaleService',
        tags: ['services', 'write', 'approval-required'],
        parameters: [
          {
            name: 'serviceId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Service identifier',
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  replicas: { type: 'integer' },
                },
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Service scaled',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    replicas: { type: 'integer' },
                    scaledAt: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/deployments': {
      post: {
        summary: 'Create deployment',
        description: 'Deploy a new version of a service (requires approval)',
        operationId: 'createDeployment',
        tags: ['deployments', 'write', 'approval-required'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  serviceId: { type: 'string' },
                  version: { type: 'string' },
                  image: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Deployment created',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    serviceId: { type: 'string' },
                    version: { type: 'string' },
                    status: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/deployments/{deploymentId}/rollback': {
      post: {
        summary: 'Rollback deployment',
        description: 'Rollback a deployment to previous version (requires approval)',
        operationId: 'rollbackDeployment',
        tags: ['deployments', 'write', 'approval-required'],
        parameters: [
          {
            name: 'deploymentId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Deployment identifier',
          },
        ],
        responses: {
          '200': {
            description: 'Deployment rolled back',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    status: { type: 'string' },
                    rolledBackAt: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/incidents': {
      get: {
        summary: 'List incidents',
        description: 'Retrieve list of active and resolved incidents',
        operationId: 'listIncidents',
        tags: ['incidents', 'read-only'],
        responses: {
          '200': {
            description: 'List of incidents',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: { type: 'string' },
                      severity: { type: 'string' },
                      status: { type: 'string' },
                      description: { type: 'string' },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/incidents/{incidentId}': {
      delete: {
        summary: 'Delete incident',
        description: 'Delete an incident record (denied by default)',
        operationId: 'deleteIncident',
        tags: ['incidents', 'destructive', 'denied'],
        parameters: [
          {
            name: 'incidentId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Incident identifier',
          },
        ],
        responses: {
          '204': {
            description: 'Incident deleted',
          },
        },
      },
    },
    '/api/admin/services/{serviceId}': {
      delete: {
        summary: 'Delete service (admin)',
        description: 'Permanently delete a service (denied by default)',
        operationId: 'deleteService',
        tags: ['admin', 'destructive', 'denied'],
        parameters: [
          {
            name: 'serviceId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            description: 'Service identifier',
          },
        ],
        responses: {
          '204': {
            description: 'Service deleted',
          },
        },
      },
    },
    '/api/internal/config': {
      get: {
        summary: 'Get internal config',
        description: 'Retrieve internal configuration (denied by default)',
        operationId: 'getInternalConfig',
        tags: ['internal', 'denied'],
        responses: {
          '200': {
            description: 'Internal configuration',
          },
        },
      },
    },
  },
};
