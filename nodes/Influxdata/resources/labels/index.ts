import type { INodeProperties } from 'n8n-workflow';

export const labelsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					]
				}
			},
			"options": [
				{
					"name": "Get Labels",
					"value": "Get Labels",
					"action": "List all labels",
					"description": "List all labels",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/labels"
						}
					}
				},
				{
					"name": "Post Labels",
					"value": "Post Labels",
					"action": "Create a label",
					"description": "Create a label",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/labels"
						}
					}
				},
				{
					"name": "Delete Labels ID",
					"value": "Delete Labels ID",
					"action": "Delete a label",
					"description": "Delete a label",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Get Labels ID",
					"value": "Get Labels ID",
					"action": "Retrieve a label",
					"description": "Retrieve a label",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Patch Labels ID",
					"value": "Patch Labels ID",
					"action": "Update a label",
					"description": "Update a label",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Labels"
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
						"Labels"
					],
					"operation": [
						"Get Labels"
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
						"Labels"
					],
					"operation": [
						"Get Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Post Labels"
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
						"Labels"
					],
					"operation": [
						"Post Labels"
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
						"Labels"
					],
					"operation": [
						"Post Labels"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "{\n  \"color\": \"ffb3b3\",\n  \"description\": \"this is a description\"\n}",
			"description": "Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Post Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Delete Labels ID"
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
						"Labels"
					],
					"operation": [
						"Delete Labels ID"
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
						"Labels"
					],
					"operation": [
						"Delete Labels ID"
					]
				}
			}
		},
		{
			"displayName": "GET /labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Labels ID"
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
						"Labels"
					],
					"operation": [
						"Get Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Label ID",
			"name": "labelID",
			"required": true,
			"description": "The ID of the label to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Get Labels ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Patch Labels ID"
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
						"Labels"
					],
					"operation": [
						"Patch Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Label ID",
			"name": "labelID",
			"required": true,
			"description": "The ID of the label to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Patch Labels ID"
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
						"Labels"
					],
					"operation": [
						"Patch Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Properties",
			"name": "properties",
			"type": "json",
			"default": "{\n  \"color\": \"ffb3b3\",\n  \"description\": \"this is a description\"\n}",
			"description": "Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.",
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Labels"
					],
					"operation": [
						"Patch Labels ID"
					]
				}
			}
		},
];
