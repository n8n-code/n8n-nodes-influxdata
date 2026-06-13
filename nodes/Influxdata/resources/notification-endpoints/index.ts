import type { INodeProperties } from 'n8n-workflow';

export const notificationEndpointsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					]
				}
			},
			"options": [
				{
					"name": "Get Notification Endpoints",
					"value": "Get Notification Endpoints",
					"action": "List all notification endpoints",
					"description": "List all notification endpoints",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notificationEndpoints"
						}
					}
				},
				{
					"name": "Create Notification Endpoint",
					"value": "Create Notification Endpoint",
					"action": "Add a notification endpoint",
					"description": "Add a notification endpoint",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/notificationEndpoints"
						}
					}
				},
				{
					"name": "Delete Notification Endpoints ID",
					"value": "Delete Notification Endpoints ID",
					"action": "Delete a notification endpoint",
					"description": "Delete a notification endpoint",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/notificationEndpoints/{{$parameter[\"endpointID\"]}}"
						}
					}
				},
				{
					"name": "Get Notification Endpoints ID",
					"value": "Get Notification Endpoints ID",
					"action": "Retrieve a notification endpoint",
					"description": "Retrieve a notification endpoint",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notificationEndpoints/{{$parameter[\"endpointID\"]}}"
						}
					}
				},
				{
					"name": "Patch Notification Endpoints ID",
					"value": "Patch Notification Endpoints ID",
					"action": "Update a notification endpoint",
					"description": "Update a notification endpoint",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/notificationEndpoints/{{$parameter[\"endpointID\"]}}"
						}
					}
				},
				{
					"name": "Put Notification Endpoints ID",
					"value": "Put Notification Endpoints ID",
					"action": "Update a notification endpoint",
					"description": "Update a notification endpoint",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/notificationEndpoints/{{$parameter[\"endpointID\"]}}"
						}
					}
				},
				{
					"name": "Get Notification Endpoints ID Labels",
					"value": "Get Notification Endpoints ID Labels",
					"action": "List all labels for a notification endpoint",
					"description": "List all labels for a notification endpoint",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notificationEndpoints/{{$parameter[\"endpointID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Notification Endpoint ID Labels",
					"value": "Post Notification Endpoint ID Labels",
					"action": "Add a label to a notification endpoint",
					"description": "Add a label to a notification endpoint",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/notificationEndpoints/{{$parameter[\"endpointID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Notification Endpoints ID Labels ID",
					"value": "Delete Notification Endpoints ID Labels ID",
					"action": "Delete a label from a notification endpoint",
					"description": "Delete a label from a notification endpoint",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/notificationEndpoints/{{$parameter[\"endpointID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /notificationEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints"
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
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints"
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
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints"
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
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "Only show notification endpoints that belong to specific organization ID.",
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
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints"
					]
				}
			}
		},
		{
			"displayName": "POST /notificationEndpoints",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Create Notification Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /notificationEndpoints<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Create Notification Endpoint"
					]
				}
			}
		},
		{
			"displayName": "DELETE /notificationEndpoints/{endpointID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Delete Notification Endpoints ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Delete Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointID",
			"required": true,
			"description": "The notification endpoint ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Delete Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "GET /notificationEndpoints/{endpointID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointID",
			"required": true,
			"description": "The notification endpoint ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /notificationEndpoints/{endpointID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Patch Notification Endpoints ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Patch Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointID",
			"required": true,
			"description": "The notification endpoint ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Patch Notification Endpoints ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Patch Notification Endpoints ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Patch Notification Endpoints ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Patch Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /notificationEndpoints/{endpointID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Put Notification Endpoints ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Put Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointID",
			"required": true,
			"description": "The notification endpoint ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Put Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /notificationEndpoints/{endpointID}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Put Notification Endpoints ID"
					]
				}
			}
		},
		{
			"displayName": "GET /notificationEndpoints/{endpointID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints ID Labels"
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
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointID",
			"required": true,
			"description": "The notification endpoint ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Get Notification Endpoints ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /notificationEndpoints/{endpointID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Post Notification Endpoint ID Labels"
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
						"Notification Endpoints"
					],
					"operation": [
						"Post Notification Endpoint ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointID",
			"required": true,
			"description": "The notification endpoint ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Post Notification Endpoint ID Labels"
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
						"Notification Endpoints"
					],
					"operation": [
						"Post Notification Endpoint ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /notificationEndpoints/{endpointID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Delete Notification Endpoints ID Labels ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Delete Notification Endpoints ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Endpoint ID",
			"name": "endpointID",
			"required": true,
			"description": "The notification endpoint ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Notification Endpoints"
					],
					"operation": [
						"Delete Notification Endpoints ID Labels ID"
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
						"Notification Endpoints"
					],
					"operation": [
						"Delete Notification Endpoints ID Labels ID"
					]
				}
			}
		},
];
