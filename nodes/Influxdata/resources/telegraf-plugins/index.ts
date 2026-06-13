import type { INodeProperties } from 'n8n-workflow';

export const telegrafPluginsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Telegraf Plugins"
					]
				}
			},
			"options": [
				{
					"name": "Get Telegraf Plugins",
					"value": "Get Telegraf Plugins",
					"action": "List all Telegraf plugins",
					"description": "List all Telegraf plugins",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/telegraf/plugins"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /telegraf/plugins",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegraf Plugins"
					],
					"operation": [
						"Get Telegraf Plugins"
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
						"Telegraf Plugins"
					],
					"operation": [
						"Get Telegraf Plugins"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "The type of plugin desired.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegraf Plugins"
					],
					"operation": [
						"Get Telegraf Plugins"
					]
				}
			}
		},
];
