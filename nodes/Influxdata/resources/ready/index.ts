import type { INodeProperties } from 'n8n-workflow';

export const readyDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Ready"
					]
				}
			},
			"options": [
				{
					"name": "Get Ready",
					"value": "Get Ready",
					"action": "Get the readiness of an instance at startup",
					"description": "Get the readiness of an instance at startup",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ready"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /ready",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ready"
					],
					"operation": [
						"Get Ready"
					]
				}
			}
		},
		{
			"displayName": "Zap Trace Span",
			"name": "Zap-Trace-Span",
			"description": "OpenTracing span context",
			"default": {
				"baggage": {
					"key": "value"
				},
				"span_id": "1",
				"trace_id": "1"
			},
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Zap-Trace-Span": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ready"
					],
					"operation": [
						"Get Ready"
					]
				}
			}
		},
];
