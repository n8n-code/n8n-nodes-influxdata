import type { INodeProperties } from 'n8n-workflow';

export const variablesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					]
				}
			},
			"options": [
				{
					"name": "Get Variables",
					"value": "Get Variables",
					"action": "List all variables",
					"description": "List all variables",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/variables"
						}
					}
				},
				{
					"name": "Post Variables",
					"value": "Post Variables",
					"action": "Create a variable",
					"description": "Create a variable",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/variables"
						}
					}
				},
				{
					"name": "Delete Variables ID",
					"value": "Delete Variables ID",
					"action": "Delete a variable",
					"description": "Delete a variable",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/variables/{{$parameter[\"variableID\"]}}"
						}
					}
				},
				{
					"name": "Get Variables ID",
					"value": "Get Variables ID",
					"action": "Retrieve a variable",
					"description": "Retrieve a variable",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/variables/{{$parameter[\"variableID\"]}}"
						}
					}
				},
				{
					"name": "Patch Variables ID",
					"value": "Patch Variables ID",
					"action": "Update a variable",
					"description": "Update a variable",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/variables/{{$parameter[\"variableID\"]}}"
						}
					}
				},
				{
					"name": "Put Variables ID",
					"value": "Put Variables ID",
					"action": "Replace a variable",
					"description": "Replace a variable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/variables/{{$parameter[\"variableID\"]}}"
						}
					}
				},
				{
					"name": "Get Variables ID Labels",
					"value": "Get Variables ID Labels",
					"action": "List all labels for a variable",
					"description": "List all labels for a variable",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/variables/{{$parameter[\"variableID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Variables ID Labels",
					"value": "Post Variables ID Labels",
					"action": "Add a label to a variable",
					"description": "Add a label to a variable",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/variables/{{$parameter[\"variableID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Variables ID Labels ID",
					"value": "Delete Variables ID Labels ID",
					"action": "Delete a label from a variable",
					"description": "Delete a label from a variable",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/variables/{{$parameter[\"variableID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /variables",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Get Variables"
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
						"Variables"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "The name of the organization.",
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
						"Variables"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "The organization ID.",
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
						"Variables"
					],
					"operation": [
						"Get Variables"
					]
				}
			}
		},
		{
			"displayName": "POST /variables",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables"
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
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arguments",
			"name": "arguments",
			"type": "json",
			"default": "{\n  \"values\": {}\n}",
			"routing": {
				"send": {
					"property": "arguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "createdAt",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "createdAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables"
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
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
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
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  {\n    \"properties\": {\n      \"color\": \"ffb3b3\",\n      \"description\": \"this is a description\"\n    }\n  }\n]",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"displayName": "Links",
			"name": "links",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "links",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables"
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
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"required": true,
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
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"displayName": "Selected",
			"name": "selected",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "selected",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updatedAt",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "updatedAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables"
					]
				}
			}
		},
		{
			"displayName": "DELETE /variables/{variableID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Delete Variables ID"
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
						"Variables"
					],
					"operation": [
						"Delete Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Variable ID",
			"name": "variableID",
			"required": true,
			"description": "The variable ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Delete Variables ID"
					]
				}
			}
		},
		{
			"displayName": "GET /variables/{variableID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Get Variables ID"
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
						"Variables"
					],
					"operation": [
						"Get Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Variable ID",
			"name": "variableID",
			"required": true,
			"description": "The variable ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Get Variables ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /variables/{variableID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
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
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Variable ID",
			"name": "variableID",
			"required": true,
			"description": "The variable ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arguments",
			"name": "arguments",
			"type": "json",
			"default": "{\n  \"values\": {}\n}",
			"routing": {
				"send": {
					"property": "arguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "createdAt",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "createdAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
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
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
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
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  {\n    \"properties\": {\n      \"color\": \"ffb3b3\",\n      \"description\": \"this is a description\"\n    }\n  }\n]",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Links",
			"name": "links",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "links",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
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
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"required": true,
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
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Selected",
			"name": "selected",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "selected",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updatedAt",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "updatedAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Patch Variables ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /variables/{variableID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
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
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Variable ID",
			"name": "variableID",
			"required": true,
			"description": "The variable ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Arguments",
			"name": "arguments",
			"type": "json",
			"default": "{\n  \"values\": {}\n}",
			"routing": {
				"send": {
					"property": "arguments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "createdAt",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "createdAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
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
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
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
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  {\n    \"properties\": {\n      \"color\": \"ffb3b3\",\n      \"description\": \"this is a description\"\n    }\n  }\n]",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Links",
			"name": "links",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "links",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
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
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"required": true,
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
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Selected",
			"name": "selected",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "selected",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updatedAt",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "updatedAt",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Put Variables ID"
					]
				}
			}
		},
		{
			"displayName": "GET /variables/{variableID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Get Variables ID Labels"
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
						"Variables"
					],
					"operation": [
						"Get Variables ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Variable ID",
			"name": "variableID",
			"required": true,
			"description": "The variable ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Get Variables ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /variables/{variableID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables ID Labels"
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
						"Variables"
					],
					"operation": [
						"Post Variables ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Variable ID",
			"name": "variableID",
			"required": true,
			"description": "The variable ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Post Variables ID Labels"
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
						"Variables"
					],
					"operation": [
						"Post Variables ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /variables/{variableID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Delete Variables ID Labels ID"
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
						"Variables"
					],
					"operation": [
						"Delete Variables ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Variable ID",
			"name": "variableID",
			"required": true,
			"description": "The variable ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Delete Variables ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Label ID",
			"name": "labelID",
			"required": true,
			"description": "The label ID to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Variables"
					],
					"operation": [
						"Delete Variables ID Labels ID"
					]
				}
			}
		},
];
