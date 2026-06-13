import type { INodeProperties } from 'n8n-workflow';

export const setupDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					]
				}
			},
			"options": [
				{
					"name": "Get Setup",
					"value": "Get Setup",
					"action": "Check if database has default user, org, bucket",
					"description": "Returns `true` if no default user, organization, or bucket has been created.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup"
						}
					}
				},
				{
					"name": "Post Setup",
					"value": "Post Setup",
					"action": "Set up initial user, org and bucket",
					"description": "Post an onboarding request to set up initial user, org and bucket.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Get Setup"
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
						"Setup"
					],
					"operation": [
						"Get Setup"
					]
				}
			}
		},
		{
			"displayName": "POST /setup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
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
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Bucket",
			"name": "bucket",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "bucket",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Org",
			"name": "org",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "org",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
		{
			"displayName": "Retention Period Hrs",
			"name": "retentionPeriodHrs",
			"type": "number",
			"default": 0,
			"description": "Retention period *in nanoseconds* for the new bucket. This key's name has been misleading since OSS 2.0 GA, please transition to use `retentionPeriodSeconds`\n",
			"routing": {
				"send": {
					"property": "retentionPeriodHrs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
		{
			"displayName": "Retention Period Seconds",
			"name": "retentionPeriodSeconds",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "retentionPeriodSeconds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"type": "string",
			"default": "",
			"description": "Authentication token to set on the initial user. If not specified, the server will generate a token.\n",
			"routing": {
				"send": {
					"property": "token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Setup"
					],
					"operation": [
						"Post Setup"
					]
				}
			}
		},
];
