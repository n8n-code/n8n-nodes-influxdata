import type { INodeProperties } from 'n8n-workflow';

export const telegrafsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					]
				}
			},
			"options": [
				{
					"name": "Get Telegrafs",
					"value": "Get Telegrafs",
					"action": "List all Telegraf configurations",
					"description": "List all Telegraf configurations",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/telegrafs"
						}
					}
				},
				{
					"name": "Post Telegrafs",
					"value": "Post Telegrafs",
					"action": "Create a Telegraf configuration",
					"description": "Create a Telegraf configuration",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/telegrafs"
						}
					}
				},
				{
					"name": "Delete Telegrafs ID",
					"value": "Delete Telegrafs ID",
					"action": "Delete a Telegraf configuration",
					"description": "Delete a Telegraf configuration",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}"
						}
					}
				},
				{
					"name": "Get Telegrafs ID",
					"value": "Get Telegrafs ID",
					"action": "Retrieve a Telegraf configuration",
					"description": "Retrieve a Telegraf configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}"
						}
					}
				},
				{
					"name": "Put Telegrafs ID",
					"value": "Put Telegrafs ID",
					"action": "Update a Telegraf configuration",
					"description": "Update a Telegraf configuration",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}"
						}
					}
				},
				{
					"name": "Get Telegrafs ID Labels",
					"value": "Get Telegrafs ID Labels",
					"action": "List all labels for a Telegraf config",
					"description": "List all labels for a Telegraf config",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Telegrafs ID Labels",
					"value": "Post Telegrafs ID Labels",
					"action": "Add a label to a Telegraf config",
					"description": "Add a label to a Telegraf config",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Telegrafs ID Labels ID",
					"value": "Delete Telegrafs ID Labels ID",
					"action": "Delete a label from a Telegraf config",
					"description": "Delete a label from a Telegraf config",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Get Telegrafs ID Members",
					"value": "Get Telegrafs ID Members",
					"action": "List all users with member privileges for a Telegraf config",
					"description": "List all users with member privileges for a Telegraf config",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/members"
						}
					}
				},
				{
					"name": "Post Telegrafs ID Members",
					"value": "Post Telegrafs ID Members",
					"action": "Add a member to a Telegraf config",
					"description": "Add a member to a Telegraf config",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/members"
						}
					}
				},
				{
					"name": "Delete Telegrafs ID Members ID",
					"value": "Delete Telegrafs ID Members ID",
					"action": "Remove a member from a Telegraf config",
					"description": "Remove a member from a Telegraf config",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/members/{{$parameter[\"userID\"]}}"
						}
					}
				},
				{
					"name": "Get Telegrafs ID Owners",
					"value": "Get Telegrafs ID Owners",
					"action": "List all owners of a Telegraf configuration",
					"description": "List all owners of a Telegraf configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/owners"
						}
					}
				},
				{
					"name": "Post Telegrafs ID Owners",
					"value": "Post Telegrafs ID Owners",
					"action": "Add an owner to a Telegraf configuration",
					"description": "Add an owner to a Telegraf configuration",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/owners"
						}
					}
				},
				{
					"name": "Delete Telegrafs ID Owners ID",
					"value": "Delete Telegrafs ID Owners ID",
					"action": "Remove an owner from a Telegraf config",
					"description": "Remove an owner from a Telegraf config",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/telegrafs/{{$parameter[\"telegrafID\"]}}/owners/{{$parameter[\"userID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /telegrafs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs"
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
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "The organization ID the Telegraf config belongs to.",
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
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs"
					]
				}
			}
		},
		{
			"displayName": "POST /telegrafs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "config",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"buckets\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "orgID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /telegrafs/{telegrafID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID"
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
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf configuration ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "GET /telegrafs/{telegrafID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID"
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
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf configuration ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"default": "application/toml",
			"type": "options",
			"options": [
				{
					"name": "Application Toml",
					"value": "application/toml"
				},
				{
					"name": "Application JSON",
					"value": "application/json"
				},
				{
					"name": "Application Octet Stream",
					"value": "application/octet-stream"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /telegrafs/{telegrafID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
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
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "config",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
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
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"buckets\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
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
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "orgID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Put Telegrafs ID"
					]
				}
			}
		},
		{
			"displayName": "GET /telegrafs/{telegrafID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Labels"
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
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /telegrafs/{telegrafID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Labels"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Labels"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /telegrafs/{telegrafID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Labels ID"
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
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Label ID",
			"name": "labelID",
			"required": true,
			"description": "The label ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "GET /telegrafs/{telegrafID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Members"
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
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Members"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Members"
					]
				}
			}
		},
		{
			"displayName": "POST /telegrafs/{telegrafID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Members"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Members"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Members"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Members"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /telegrafs/{telegrafID}/members/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Members ID"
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
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Members ID"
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
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "GET /telegrafs/{telegrafID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Owners"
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
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf configuration ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Get Telegrafs ID Owners"
					]
				}
			}
		},
		{
			"displayName": "POST /telegrafs/{telegrafID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Owners"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf configuration ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Owners"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Owners"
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
						"Telegrafs"
					],
					"operation": [
						"Post Telegrafs ID Owners"
					]
				}
			}
		},
		{
			"displayName": "DELETE /telegrafs/{telegrafID}/owners/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Owners ID"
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
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Owners ID"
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
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "Telegraf ID",
			"name": "telegrafID",
			"required": true,
			"description": "The Telegraf config ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Telegrafs"
					],
					"operation": [
						"Delete Telegrafs ID Owners ID"
					]
				}
			}
		},
];
