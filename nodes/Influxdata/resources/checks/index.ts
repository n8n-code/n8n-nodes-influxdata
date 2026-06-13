import type { INodeProperties } from 'n8n-workflow';

export const checksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					]
				}
			},
			"options": [
				{
					"name": "Get Checks",
					"value": "Get Checks",
					"action": "List all checks",
					"description": "List all checks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/checks"
						}
					}
				},
				{
					"name": "Create Check",
					"value": "Create Check",
					"action": "Add new check",
					"description": "Add new check",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/checks"
						}
					}
				},
				{
					"name": "Delete Checks ID",
					"value": "Delete Checks ID",
					"action": "Delete a check",
					"description": "Delete a check",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/checks/{{$parameter[\"checkID\"]}}"
						}
					}
				},
				{
					"name": "Get Checks ID",
					"value": "Get Checks ID",
					"action": "Retrieve a check",
					"description": "Retrieve a check",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/checks/{{$parameter[\"checkID\"]}}"
						}
					}
				},
				{
					"name": "Patch Checks ID",
					"value": "Patch Checks ID",
					"action": "Update a check",
					"description": "Update a check",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/checks/{{$parameter[\"checkID\"]}}"
						}
					}
				},
				{
					"name": "Put Checks ID",
					"value": "Put Checks ID",
					"action": "Update a check",
					"description": "Update a check",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/checks/{{$parameter[\"checkID\"]}}"
						}
					}
				},
				{
					"name": "Get Checks ID Labels",
					"value": "Get Checks ID Labels",
					"action": "List all labels for a check",
					"description": "List all labels for a check",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/checks/{{$parameter[\"checkID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Checks ID Labels",
					"value": "Post Checks ID Labels",
					"action": "Add a label to a check",
					"description": "Add a label to a check",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/checks/{{$parameter[\"checkID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Checks ID Labels ID",
					"value": "Delete Checks ID Labels ID",
					"action": "Delete label from a check",
					"description": "Delete label from a check",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/checks/{{$parameter[\"checkID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Get Checks ID Query",
					"value": "Get Checks ID Query",
					"action": "Retrieve a check query",
					"description": "Retrieve a check query",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/checks/{{$parameter[\"checkID\"]}}/query"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Checks"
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
						"Checks"
					],
					"operation": [
						"Get Checks"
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
						"Checks"
					],
					"operation": [
						"Get Checks"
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
						"Checks"
					],
					"operation": [
						"Get Checks"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "Only show checks that belong to a specific organization ID.",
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
						"Checks"
					],
					"operation": [
						"Get Checks"
					]
				}
			}
		},
		{
			"displayName": "POST /checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Create Check"
					]
				}
			}
		},
		{
			"displayName": "POST /checks<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Create Check"
					]
				}
			}
		},
		{
			"displayName": "DELETE /checks/{checkID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Delete Checks ID"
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
						"Checks"
					],
					"operation": [
						"Delete Checks ID"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Delete Checks ID"
					]
				}
			}
		},
		{
			"displayName": "GET /checks/{checkID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Checks ID"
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
						"Checks"
					],
					"operation": [
						"Get Checks ID"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Checks ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /checks/{checkID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Patch Checks ID"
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
						"Checks"
					],
					"operation": [
						"Patch Checks ID"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Patch Checks ID"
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
						"Checks"
					],
					"operation": [
						"Patch Checks ID"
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
						"Checks"
					],
					"operation": [
						"Patch Checks ID"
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
						"Checks"
					],
					"operation": [
						"Patch Checks ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /checks/{checkID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Put Checks ID"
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
						"Checks"
					],
					"operation": [
						"Put Checks ID"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Put Checks ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /checks/{checkID}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Put Checks ID"
					]
				}
			}
		},
		{
			"displayName": "GET /checks/{checkID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Checks ID Labels"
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
						"Checks"
					],
					"operation": [
						"Get Checks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Checks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /checks/{checkID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Post Checks ID Labels"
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
						"Checks"
					],
					"operation": [
						"Post Checks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Post Checks ID Labels"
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
						"Checks"
					],
					"operation": [
						"Post Checks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /checks/{checkID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Delete Checks ID Labels ID"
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
						"Checks"
					],
					"operation": [
						"Delete Checks ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Delete Checks ID Labels ID"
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
						"Checks"
					],
					"operation": [
						"Delete Checks ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "GET /checks/{checkID}/query",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Checks ID Query"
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
						"Checks"
					],
					"operation": [
						"Get Checks ID Query"
					]
				}
			}
		},
		{
			"displayName": "Check ID",
			"name": "checkID",
			"required": true,
			"description": "The check ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Checks"
					],
					"operation": [
						"Get Checks ID Query"
					]
				}
			}
		},
];
