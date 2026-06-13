import type { INodeProperties } from 'n8n-workflow';

export const secretsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					]
				}
			},
			"options": [
				{
					"name": "Get Orgs ID Secrets",
					"value": "Get Orgs ID Secrets",
					"action": "List all secret keys for an organization",
					"description": "List all secret keys for an organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/secrets"
						}
					}
				},
				{
					"name": "Patch Orgs ID Secrets",
					"value": "Patch Orgs ID Secrets",
					"action": "Update secrets in an organization",
					"description": "Update secrets in an organization",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/secrets"
						}
					}
				},
				{
					"name": "Post Orgs ID Secrets",
					"value": "Post Orgs ID Secrets",
					"action": "Delete secrets from an organization",
					"description": "Delete secrets from an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/secrets/delete"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /orgs/{orgID}/secrets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Get Orgs ID Secrets"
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
						"Secrets"
					],
					"operation": [
						"Get Orgs ID Secrets"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "The organization ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Get Orgs ID Secrets"
					]
				}
			}
		},
		{
			"displayName": "PATCH /orgs/{orgID}/secrets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Patch Orgs ID Secrets"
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
						"Secrets"
					],
					"operation": [
						"Patch Orgs ID Secrets"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "The organization ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Patch Orgs ID Secrets"
					]
				}
			}
		},
		{
			"displayName": "PATCH /orgs/{orgID}/secrets<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Patch Orgs ID Secrets"
					]
				}
			}
		},
		{
			"displayName": "POST /orgs/{orgID}/secrets/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Post Orgs ID Secrets"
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
						"Secrets"
					],
					"operation": [
						"Post Orgs ID Secrets"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "The organization ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Post Orgs ID Secrets"
					]
				}
			}
		},
		{
			"displayName": "Secrets",
			"name": "secrets",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "secrets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Secrets"
					],
					"operation": [
						"Post Orgs ID Secrets"
					]
				}
			}
		},
];
