import type { INodeProperties } from 'n8n-workflow';

export const tasksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					]
				}
			},
			"options": [
				{
					"name": "Get Tasks",
					"value": "Get Tasks",
					"action": "List all tasks",
					"description": "List all tasks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks"
						}
					}
				},
				{
					"name": "Post Tasks",
					"value": "Post Tasks",
					"action": "Create a new task",
					"description": "Create a new task",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks"
						}
					}
				},
				{
					"name": "Delete Tasks ID",
					"value": "Delete Tasks ID",
					"action": "Delete a task",
					"description": "Deletes a task and all associated records",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}"
						}
					}
				},
				{
					"name": "Get Tasks ID",
					"value": "Get Tasks ID",
					"action": "Retrieve a task",
					"description": "Retrieve a task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}"
						}
					}
				},
				{
					"name": "Patch Tasks ID",
					"value": "Patch Tasks ID",
					"action": "Update a task",
					"description": "Update a task. This will cancel all queued runs.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}"
						}
					}
				},
				{
					"name": "Get Tasks ID Labels",
					"value": "Get Tasks ID Labels",
					"action": "List all labels for a task",
					"description": "List all labels for a task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Tasks ID Labels",
					"value": "Post Tasks ID Labels",
					"action": "Add a label to a task",
					"description": "Add a label to a task",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Tasks ID Labels ID",
					"value": "Delete Tasks ID Labels ID",
					"action": "Delete a label from a task",
					"description": "Delete a label from a task",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Get Tasks ID Logs",
					"value": "Get Tasks ID Logs",
					"action": "Retrieve all logs for a task",
					"description": "Retrieve all logs for a task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/logs"
						}
					}
				},
				{
					"name": "Get Tasks ID Members",
					"value": "Get Tasks ID Members",
					"action": "List all task members",
					"description": "List all task members",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/members"
						}
					}
				},
				{
					"name": "Post Tasks ID Members",
					"value": "Post Tasks ID Members",
					"action": "Add a member to a task",
					"description": "Add a member to a task",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/members"
						}
					}
				},
				{
					"name": "Delete Tasks ID Members ID",
					"value": "Delete Tasks ID Members ID",
					"action": "Remove a member from a task",
					"description": "Remove a member from a task",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/members/{{$parameter[\"userID\"]}}"
						}
					}
				},
				{
					"name": "Get Tasks ID Owners",
					"value": "Get Tasks ID Owners",
					"action": "List all owners of a task",
					"description": "List all owners of a task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/owners"
						}
					}
				},
				{
					"name": "Post Tasks ID Owners",
					"value": "Post Tasks ID Owners",
					"action": "Add an owner to a task",
					"description": "Add an owner to a task",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/owners"
						}
					}
				},
				{
					"name": "Delete Tasks ID Owners ID",
					"value": "Delete Tasks ID Owners ID",
					"action": "Remove an owner from a task",
					"description": "Remove an owner from a task",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/owners/{{$parameter[\"userID\"]}}"
						}
					}
				},
				{
					"name": "Get Tasks ID Runs",
					"value": "Get Tasks ID Runs",
					"action": "List runs for a task",
					"description": "List runs for a task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/runs"
						}
					}
				},
				{
					"name": "Post Tasks ID Runs",
					"value": "Post Tasks ID Runs",
					"action": "Manually start a task run, overriding the current schedule",
					"description": "Manually start a task run, overriding the current schedule",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/runs"
						}
					}
				},
				{
					"name": "Delete Tasks ID Runs ID",
					"value": "Delete Tasks ID Runs ID",
					"action": "Cancel a running task",
					"description": "Cancel a running task",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/runs/{{$parameter[\"runID\"]}}"
						}
					}
				},
				{
					"name": "Get Tasks ID Runs ID",
					"value": "Get Tasks ID Runs ID",
					"action": "Retrieve a single run for a task",
					"description": "Retrieve a single run for a task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/runs/{{$parameter[\"runID\"]}}"
						}
					}
				},
				{
					"name": "Get Tasks ID Runs ID Logs",
					"value": "Get Tasks ID Runs ID Logs",
					"action": "Retrieve all logs for a run",
					"description": "Retrieve all logs for a run",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/runs/{{$parameter[\"runID\"]}}/logs"
						}
					}
				},
				{
					"name": "Post Tasks ID Runs ID Retry",
					"value": "Post Tasks ID Runs ID Retry",
					"action": "Retry a task run",
					"description": "Retry a task run",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tasks/{{$parameter[\"taskID\"]}}/runs/{{$parameter[\"runID\"]}}/retry"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Returns task with a specific name.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"description": "Return tasks after a specified ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "after",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"description": "Filter tasks to a specific user ID.",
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
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "Filter tasks to a specific organization name.",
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
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Filter tasks to a specific organization ID.",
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
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Filter tasks by a status--\"inactive\" or \"active\".",
			"default": "active",
			"type": "options",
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
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The number of tasks to return",
			"default": 100,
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
						"Tasks"
					],
					"operation": [
						"Get Tasks"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional description of the task.",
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
						"Tasks"
					],
					"operation": [
						"Post Tasks"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Flux",
			"name": "flux",
			"type": "string",
			"default": "",
			"description": "The Flux script to run for this task.",
			"routing": {
				"send": {
					"property": "flux",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"type": "string",
			"default": "",
			"description": "The name of the organization that owns this Task.",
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
						"Tasks"
					],
					"operation": [
						"Post Tasks"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"type": "string",
			"default": "",
			"description": "The ID of the organization that owns this Task.",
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
						"Tasks"
					],
					"operation": [
						"Post Tasks"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tasks/{taskID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The ID of the task to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /tasks/{taskID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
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
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Cron",
			"name": "cron",
			"type": "string",
			"default": "",
			"description": "Override the 'cron' option in the flux script.",
			"routing": {
				"send": {
					"property": "cron",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "An optional description of the task.",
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
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Every",
			"name": "every",
			"type": "string",
			"default": "",
			"description": "Override the 'every' option in the flux script.",
			"routing": {
				"send": {
					"property": "every",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Flux",
			"name": "flux",
			"type": "string",
			"default": "",
			"description": "The Flux script to run for this task.",
			"routing": {
				"send": {
					"property": "flux",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Override the 'name' option in the flux script.",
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
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"type": "string",
			"default": "",
			"description": "Override the 'offset' option in the flux script.",
			"routing": {
				"send": {
					"property": "offset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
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
						"Tasks"
					],
					"operation": [
						"Patch Tasks ID"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Labels"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks/{taskID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Labels"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Labels"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tasks/{taskID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Labels ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Labels ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Logs"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Logs"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Logs"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Members"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Members"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Members"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks/{taskID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Members"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Members"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Members"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Members"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tasks/{taskID}/members/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Members ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Members ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Owners"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Owners"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks/{taskID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Owners"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Owners"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Owners"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Owners"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tasks/{taskID}/owners/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Owners ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Owners ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}/runs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The ID of the task to get runs for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"description": "Returns runs after a specific ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "after",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "The number of runs to return",
			"default": 100,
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "After Time",
			"name": "afterTime",
			"description": "Filter runs to those scheduled after this time, RFC3339",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "afterTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "Before Time",
			"name": "beforeTime",
			"description": "Filter runs to those scheduled before this time, RFC3339",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "beforeTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks/{taskID}/runs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "Scheduled For",
			"name": "scheduledFor",
			"type": "string",
			"default": "",
			"description": "Time used for run's \"now\" option, RFC3339.  Default is the server's now time.",
			"routing": {
				"send": {
					"property": "scheduledFor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tasks/{taskID}/runs/{runID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Runs ID"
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
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Runs ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Runs ID"
					]
				}
			}
		},
		{
			"displayName": "Run ID",
			"name": "runID",
			"required": true,
			"description": "The run ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Delete Tasks ID Runs ID"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}/runs/{runID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID"
					]
				}
			}
		},
		{
			"displayName": "Run ID",
			"name": "runID",
			"required": true,
			"description": "The run ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID"
					]
				}
			}
		},
		{
			"displayName": "GET /tasks/{taskID}/runs/{runID}/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID Logs"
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
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID Logs"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "ID of task to get logs for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID Logs"
					]
				}
			}
		},
		{
			"displayName": "Run ID",
			"name": "runID",
			"required": true,
			"description": "ID of run to get logs for.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Get Tasks ID Runs ID Logs"
					]
				}
			}
		},
		{
			"displayName": "POST /tasks/{taskID}/runs/{runID}/retry",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs ID Retry"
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
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs ID Retry"
					]
				}
			}
		},
		{
			"displayName": "Task ID",
			"name": "taskID",
			"required": true,
			"description": "The task ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs ID Retry"
					]
				}
			}
		},
		{
			"displayName": "Run ID",
			"name": "runID",
			"required": true,
			"description": "The run ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tasks"
					],
					"operation": [
						"Post Tasks ID Runs ID Retry"
					]
				}
			}
		},
];
