import type { INodeProperties } from 'n8n-workflow';

export const notificationRulesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					]
				}
			},
			"options": [
				{
					"name": "Get Notification Rules",
					"value": "Get Notification Rules",
					"action": "List all notification rules",
					"description": "List all notification rules",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notificationRules"
						}
					}
				},
				{
					"name": "Create Notification Rule",
					"value": "Create Notification Rule",
					"action": "Add a notification rule",
					"description": "Add a notification rule",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/notificationRules"
						}
					}
				},
				{
					"name": "Delete Notification Rules ID",
					"value": "Delete Notification Rules ID",
					"action": "Delete a notification rule",
					"description": "Delete a notification rule",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}"
						}
					}
				},
				{
					"name": "Get Notification Rules ID",
					"value": "Get Notification Rules ID",
					"action": "Retrieve a notification rule",
					"description": "Retrieve a notification rule",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}"
						}
					}
				},
				{
					"name": "Patch Notification Rules ID",
					"value": "Patch Notification Rules ID",
					"action": "Update a notification rule",
					"description": "Update a notification rule",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}"
						}
					}
				},
				{
					"name": "Put Notification Rules ID",
					"value": "Put Notification Rules ID",
					"action": "Update a notification rule",
					"description": "Update a notification rule",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}"
						}
					}
				},
				{
					"name": "Get Notification Rules ID Labels",
					"value": "Get Notification Rules ID Labels",
					"action": "List all labels for a notification rule",
					"description": "List all labels for a notification rule",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Notification Rule ID Labels",
					"value": "Post Notification Rule ID Labels",
					"action": "Add a label to a notification rule",
					"description": "Add a label to a notification rule",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Notification Rules ID Labels ID",
					"value": "Delete Notification Rules ID Labels ID",
					"action": "Delete label from a notification rule",
					"description": "Delete label from a notification rule",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/notificationRules/{{$parameter[\"ruleID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /notificationRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules"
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
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "Only show notification rules that belong to a specific organization ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "orgID",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"description": "Only show notifications that belong to the specific check ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "checkID",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules"
					]
				}
			}
		},
		{
			"displayName": "Tag",
			"name": "tag",
			"description": "Only return notification rules that \"would match\" statuses which contain the tag key value pairs provided.",
			"default": "env:prod",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tag",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /notificationRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Create Notification Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /notificationRules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Create Notification Rule"
					]
				}
			}
		},
		{
			"displayName": "DELETE /notificationRules/{ruleID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Delete Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Delete Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Delete Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "GET /notificationRules/{ruleID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /notificationRules/{ruleID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Patch Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Patch Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Patch Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Patch Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Patch Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "Inactive",
					"value": "inactive"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Patch Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /notificationRules/{ruleID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Put Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Put Notification Rules ID"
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
						"Notification Rules"
					],
					"operation": [
						"Put Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /notificationRules/{ruleID}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Put Notification Rules ID"
					]
				}
			}
		},
		{
			"displayName": "GET /notificationRules/{ruleID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules ID Labels"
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
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules ID Labels"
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
						"Notification Rules"
					],
					"operation": [
						"Get Notification Rules ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /notificationRules/{ruleID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Post Notification Rule ID Labels"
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
						"Notification Rules"
					],
					"operation": [
						"Post Notification Rule ID Labels"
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
						"Notification Rules"
					],
					"operation": [
						"Post Notification Rule ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Label ID",
			"name": "labelID",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "labelID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Post Notification Rule ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /notificationRules/{ruleID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Delete Notification Rules ID Labels ID"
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
						"Notification Rules"
					],
					"operation": [
						"Delete Notification Rules ID Labels ID"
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
						"Notification Rules"
					],
					"operation": [
						"Delete Notification Rules ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Label ID",
			"name": "labelID",
			"required": true,
			"description": "The ID of the label to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Rules"
					],
					"operation": [
						"Delete Notification Rules ID Labels ID"
					]
				}
			}
		},
];
