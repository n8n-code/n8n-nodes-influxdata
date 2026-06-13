import type { INodeProperties } from 'n8n-workflow';

export const organizationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					]
				}
			},
			"options": [
				{
					"name": "Get Orgs",
					"value": "Get Orgs",
					"action": "List all organizations",
					"description": "List all organizations",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orgs"
						}
					}
				},
				{
					"name": "Post Orgs",
					"value": "Post Orgs",
					"action": "Create an organization",
					"description": "Create an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orgs"
						}
					}
				},
				{
					"name": "Delete Orgs ID",
					"value": "Delete Orgs ID",
					"action": "Delete an organization",
					"description": "Delete an organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}"
						}
					}
				},
				{
					"name": "Get Orgs ID",
					"value": "Get Orgs ID",
					"action": "Retrieve an organization",
					"description": "Retrieve an organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}"
						}
					}
				},
				{
					"name": "Patch Orgs ID",
					"value": "Patch Orgs ID",
					"action": "Update an organization",
					"description": "Update an organization",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}"
						}
					}
				},
				{
					"name": "Get Orgs ID Members",
					"value": "Get Orgs ID Members",
					"action": "List all members of an organization",
					"description": "List all members of an organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/members"
						}
					}
				},
				{
					"name": "Post Orgs ID Members",
					"value": "Post Orgs ID Members",
					"action": "Add a member to an organization",
					"description": "Add a member to an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/members"
						}
					}
				},
				{
					"name": "Delete Orgs ID Members ID",
					"value": "Delete Orgs ID Members ID",
					"action": "Remove a member from an organization",
					"description": "Remove a member from an organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/members/{{$parameter[\"userID\"]}}"
						}
					}
				},
				{
					"name": "Get Orgs ID Owners",
					"value": "Get Orgs ID Owners",
					"action": "List all owners of an organization",
					"description": "List all owners of an organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/owners"
						}
					}
				},
				{
					"name": "Post Orgs ID Owners",
					"value": "Post Orgs ID Owners",
					"action": "Add an owner to an organization",
					"description": "Add an owner to an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/owners"
						}
					}
				},
				{
					"name": "Delete Orgs ID Owners ID",
					"value": "Delete Orgs ID Owners ID",
					"action": "Remove an owner from an organization",
					"description": "Remove an owner from an organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/orgs/{{$parameter[\"orgID\"]}}/owners/{{$parameter[\"userID\"]}}"
						}
					}
				},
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
			"displayName": "GET /orgs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Get Orgs"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs"
					]
				}
			}
		},
		{
			"displayName": "Descending",
			"name": "descending",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "descending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Get Orgs"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "Filter organizations to a specific organization name.",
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
						"Organizations"
					],
					"operation": [
						"Get Orgs"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Filter organizations to a specific organization ID.",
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
						"Organizations"
					],
					"operation": [
						"Get Orgs"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userID",
			"description": "Filter organizations to a specific user ID.",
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
						"Organizations"
					],
					"operation": [
						"Get Orgs"
					]
				}
			}
		},
		{
			"displayName": "POST /orgs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Post Orgs"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs"
					]
				}
			}
		},
		{
			"required": true,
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
						"Organizations"
					],
					"operation": [
						"Post Orgs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /orgs/{orgID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID"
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
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "The ID of the organization to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "GET /orgs/{orgID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Get Orgs ID"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "The ID of the organization to get.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Get Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /orgs/{orgID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Patch Orgs ID"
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
						"Organizations"
					],
					"operation": [
						"Patch Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "The ID of the organization to get.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Patch Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "New description to set on the organization",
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
						"Organizations"
					],
					"operation": [
						"Patch Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "New name to set on the organization",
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
						"Organizations"
					],
					"operation": [
						"Patch Orgs ID"
					]
				}
			}
		},
		{
			"displayName": "GET /orgs/{orgID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Get Orgs ID Members"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs ID Members"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs ID Members"
					]
				}
			}
		},
		{
			"displayName": "POST /orgs/{orgID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Members"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Members"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Members"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Members"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /orgs/{orgID}/members/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Members ID"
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
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userID",
			"required": true,
			"description": "The ID of the member to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Members ID"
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
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "GET /orgs/{orgID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Get Orgs ID Owners"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs ID Owners"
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
						"Organizations"
					],
					"operation": [
						"Get Orgs ID Owners"
					]
				}
			}
		},
		{
			"displayName": "POST /orgs/{orgID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Owners"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Owners"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Owners"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Owners"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Owners"
					]
				}
			}
		},
		{
			"displayName": "DELETE /orgs/{orgID}/owners/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Owners ID"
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
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userID",
			"required": true,
			"description": "The ID of the owner to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Owners ID"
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
						"Organizations"
					],
					"operation": [
						"Delete Orgs ID Owners ID"
					]
				}
			}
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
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
						"Organizations"
					],
					"operation": [
						"Post Orgs ID Secrets"
					]
				}
			}
		},
];
