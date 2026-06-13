import type { INodeProperties } from 'n8n-workflow';

export const templatesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					]
				}
			},
			"options": [
				{
					"name": "Get Documents Templates",
					"value": "Get Documents Templates",
					"action": "List all templates",
					"description": "List all templates",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/templates"
						}
					}
				},
				{
					"name": "Post Documents Templates",
					"value": "Post Documents Templates",
					"action": "Create a template",
					"description": "Create a template",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/documents/templates"
						}
					}
				},
				{
					"name": "Delete Documents Templates ID",
					"value": "Delete Documents Templates ID",
					"action": "Delete a template",
					"description": "Delete a template",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/documents/templates/{{$parameter[\"templateID\"]}}"
						}
					}
				},
				{
					"name": "Get Documents Templates ID",
					"value": "Get Documents Templates ID",
					"action": "Retrieve a template",
					"description": "Retrieve a template",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/templates/{{$parameter[\"templateID\"]}}"
						}
					}
				},
				{
					"name": "Put Documents Templates ID",
					"value": "Put Documents Templates ID",
					"action": "Update a template",
					"description": "Update a template",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/documents/templates/{{$parameter[\"templateID\"]}}"
						}
					}
				},
				{
					"name": "Get Documents Templates ID Labels",
					"value": "Get Documents Templates ID Labels",
					"action": "List all labels for a template",
					"description": "List all labels for a template",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/documents/templates/{{$parameter[\"templateID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Documents Templates ID Labels",
					"value": "Post Documents Templates ID Labels",
					"action": "Add a label to a template",
					"description": "Add a label to a template",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/documents/templates/{{$parameter[\"templateID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Documents Templates ID Labels ID",
					"value": "Delete Documents Templates ID Labels ID",
					"action": "Delete a label from a template",
					"description": "Delete a label from a template",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/documents/templates/{{$parameter[\"templateID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /documents/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get Documents Templates"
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
						"Templates"
					],
					"operation": [
						"Get Documents Templates"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "Specifies the name of the organization of the template.",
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
						"Templates"
					],
					"operation": [
						"Get Documents Templates"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Specifies the organization ID of the template.",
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
						"Templates"
					],
					"operation": [
						"Get Documents Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /documents/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Post Documents Templates"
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
						"Templates"
					],
					"operation": [
						"Post Documents Templates"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "content",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Post Documents Templates"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "An array of label IDs to be added as labels to the document.",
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
						"Templates"
					],
					"operation": [
						"Post Documents Templates"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Meta",
			"name": "meta",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "meta",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Post Documents Templates"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"type": "string",
			"default": "",
			"description": "The organization Name. Specify either `orgID` or `org`.",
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
						"Templates"
					],
					"operation": [
						"Post Documents Templates"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"type": "string",
			"default": "",
			"description": "The organization Name. Specify either `orgID` or `org`.",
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
						"Templates"
					],
					"operation": [
						"Post Documents Templates"
					]
				}
			}
		},
		{
			"displayName": "DELETE /documents/templates/{templateID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Delete Documents Templates ID"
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
						"Templates"
					],
					"operation": [
						"Delete Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateID",
			"required": true,
			"description": "The template ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Delete Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "GET /documents/templates/{templateID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get Documents Templates ID"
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
						"Templates"
					],
					"operation": [
						"Get Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateID",
			"required": true,
			"description": "The template ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "PUT /documents/templates/{templateID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Put Documents Templates ID"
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
						"Templates"
					],
					"operation": [
						"Put Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateID",
			"required": true,
			"description": "The template ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Put Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "Content",
			"name": "content",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Put Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "Meta",
			"name": "meta",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "meta",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Put Documents Templates ID"
					]
				}
			}
		},
		{
			"displayName": "GET /documents/templates/{templateID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get Documents Templates ID Labels"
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
						"Templates"
					],
					"operation": [
						"Get Documents Templates ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateID",
			"required": true,
			"description": "The template ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Get Documents Templates ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /documents/templates/{templateID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Post Documents Templates ID Labels"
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
						"Templates"
					],
					"operation": [
						"Post Documents Templates ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateID",
			"required": true,
			"description": "The template ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Post Documents Templates ID Labels"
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
						"Templates"
					],
					"operation": [
						"Post Documents Templates ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /documents/templates/{templateID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Delete Documents Templates ID Labels ID"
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
						"Templates"
					],
					"operation": [
						"Delete Documents Templates ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateID",
			"required": true,
			"description": "The template ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"Delete Documents Templates ID Labels ID"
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
						"Templates"
					],
					"operation": [
						"Delete Documents Templates ID Labels ID"
					]
				}
			}
		},
];
