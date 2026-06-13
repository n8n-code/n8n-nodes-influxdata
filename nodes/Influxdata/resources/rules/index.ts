import type { INodeProperties } from 'n8n-workflow';

export const rulesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					]
				}
			},
			"options": [
				{
					"name": "Get Notification Rules ID Query",
					"value": "Get Notification Rules ID Query",
					"action": "Retrieve a notification rule query",
					"description": "Retrieve a notification rule query",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}/query"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /notificationRules/{ruleID}/query",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					],
					"operation": [
						"Get Notification Rules ID Query"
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
						"Rules"
					],
					"operation": [
						"Get Notification Rules ID Query"
					]
				}
			}
		},
		{
			"displayName": "Rule ID",
			"name": "ruleID",
			"required": true,
			"description": "The notification rule ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Rules"
					],
					"operation": [
						"Get Notification Rules ID Query"
					]
				}
			}
		},
];
