import type { INodeProperties } from 'n8n-workflow';

export const authorizationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					]
				}
			},
			"options": [
				{
					"name": "Get Authorizations",
					"value": "Get Authorizations",
					"action": "List all authorizations",
					"description": "List all authorizations",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/authorizations"
						}
					}
				},
				{
					"name": "Post Authorizations",
					"value": "Post Authorizations",
					"action": "Create an authorization",
					"description": "Create an authorization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/authorizations"
						}
					}
				},
				{
					"name": "Delete Authorizations ID",
					"value": "Delete Authorizations ID",
					"action": "Delete an authorization",
					"description": "Delete an authorization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/authorizations/{{$parameter[\"authID\"]}}"
						}
					}
				},
				{
					"name": "Get Authorizations ID",
					"value": "Get Authorizations ID",
					"action": "Retrieve an authorization",
					"description": "Retrieve an authorization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/authorizations/{{$parameter[\"authID\"]}}"
						}
					}
				},
				{
					"name": "Patch Authorizations ID",
					"value": "Patch Authorizations ID",
					"action": "Update an authorization to be active or inactive",
					"description": "Update an authorization to be active or inactive",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/authorizations/{{$parameter[\"authID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /authorizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Get Authorizations"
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
						"Authorizations"
					],
					"operation": [
						"Get Authorizations"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userID",
			"description": "Only show authorizations that belong to a user ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "userID",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Get Authorizations"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"description": "Only show authorizations that belong to a user name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Get Authorizations"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Only show authorizations that belong to an organization ID.",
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
						"Authorizations"
					],
					"operation": [
						"Get Authorizations"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "Only show authorizations that belong to a organization name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "org",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Get Authorizations"
					]
				}
			}
		},
		{
			"displayName": "POST /authorizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Post Authorizations"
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
						"Authorizations"
					],
					"operation": [
						"Post Authorizations"
					]
				}
			}
		},
		{
			"displayName": "POST /authorizations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Post Authorizations"
					]
				}
			}
		},
		{
			"displayName": "DELETE /authorizations/{authID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Delete Authorizations ID"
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
						"Authorizations"
					],
					"operation": [
						"Delete Authorizations ID"
					]
				}
			}
		},
		{
			"displayName": "Auth ID",
			"name": "authID",
			"required": true,
			"description": "The ID of the authorization to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Delete Authorizations ID"
					]
				}
			}
		},
		{
			"displayName": "GET /authorizations/{authID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Get Authorizations ID"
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
						"Authorizations"
					],
					"operation": [
						"Get Authorizations ID"
					]
				}
			}
		},
		{
			"displayName": "Auth ID",
			"name": "authID",
			"required": true,
			"description": "The ID of the authorization to get.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Get Authorizations ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /authorizations/{authID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Patch Authorizations ID"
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
						"Authorizations"
					],
					"operation": [
						"Patch Authorizations ID"
					]
				}
			}
		},
		{
			"displayName": "Auth ID",
			"name": "authID",
			"required": true,
			"description": "The ID of the authorization to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Authorizations"
					],
					"operation": [
						"Patch Authorizations ID"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A description of the token.",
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
						"Authorizations"
					],
					"operation": [
						"Patch Authorizations ID"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "active",
			"description": "If inactive the token is inactive and requests using the token will be rejected.",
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
						"Authorizations"
					],
					"operation": [
						"Patch Authorizations ID"
					]
				}
			}
		},
];
