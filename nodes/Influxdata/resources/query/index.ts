import type { INodeProperties } from 'n8n-workflow';

export const queryDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					]
				}
			},
			"options": [
				{
					"name": "Post Query",
					"value": "Post Query",
					"action": "Query InfluxDB",
					"description": "Query InfluxDB",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/query"
						}
					}
				},
				{
					"name": "Post Query Analyze",
					"value": "Post Query Analyze",
					"action": "Analyze an InfluxQL or Flux query",
					"description": "Analyze an InfluxQL or Flux query",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/query/analyze"
						}
					}
				},
				{
					"name": "Post Query Ast",
					"value": "Post Query Ast",
					"action": "Generate an Abstract Syntax Tree (AST) from a query",
					"description": "Analyzes flux query and generates a query specification.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/query/ast"
						}
					}
				},
				{
					"name": "Get Query Suggestions",
					"value": "Get Query Suggestions",
					"action": "Retrieve query suggestions",
					"description": "Retrieve query suggestions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/query/suggestions"
						}
					}
				},
				{
					"name": "Get Query Suggestions Name",
					"value": "Get Query Suggestions Name",
					"action": "Retrieve query suggestions for a branching suggestion",
					"description": "Retrieve query suggestions for a branching suggestion",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/query/suggestions/{{$parameter[\"name\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /query",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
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
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Accept Encoding",
			"name": "Accept-Encoding",
			"description": "The Accept-Encoding request HTTP header advertises which content encoding, usually a compression algorithm, the client is able to understand.",
			"default": "identity",
			"type": "options",
			"options": [
				{
					"name": "Gzip",
					"value": "gzip"
				},
				{
					"name": "Identity",
					"value": "identity"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Accept-Encoding": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"default": "application/json",
			"type": "options",
			"options": [
				{
					"name": "Application JSON",
					"value": "application/json"
				},
				{
					"name": "Application Vnd Flux",
					"value": "application/vnd.flux"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "Specifies the name of the organization executing the query. Takes either the ID or Name interchangeably. If both `orgID` and `org` are specified, `org` takes precedence.",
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
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Specifies the ID of the organization executing the query. If both `orgID` and `org` are specified, `org` takes precedence.",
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
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Dialect",
			"name": "dialect",
			"type": "json",
			"default": "{\n  \"annotations\": [\n    null\n  ],\n  \"commentPrefix\": \"#\",\n  \"dateTimeFormat\": \"RFC3339\",\n  \"delimiter\": \",\",\n  \"header\": true\n}",
			"description": "Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions",
			"routing": {
				"send": {
					"property": "dialect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Extern",
			"name": "extern",
			"type": "json",
			"default": "{\n  \"body\": [\n    {}\n  ],\n  \"imports\": [\n    {\n      \"as\": {\n        \"type\": {}\n      },\n      \"path\": {\n        \"type\": {}\n      },\n      \"type\": {}\n    }\n  ],\n  \"package\": {\n    \"name\": {},\n    \"type\": {}\n  },\n  \"type\": {}\n}",
			"description": "Represents a source from a single file",
			"routing": {
				"send": {
					"property": "extern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Now",
			"name": "now",
			"type": "string",
			"default": "",
			"description": "Specifies the time that should be reported as \"now\" in the query. Default is the server's now time.",
			"routing": {
				"send": {
					"property": "now",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Params",
			"name": "params",
			"type": "json",
			"default": "{}",
			"description": "Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n",
			"routing": {
				"send": {
					"property": "params",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query",
			"name": "query",
			"type": "string",
			"default": "",
			"description": "Query script to execute.",
			"routing": {
				"send": {
					"property": "query",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "flux",
			"description": "The type of query. Must be \"flux\".",
			"options": [
				{
					"name": "Flux",
					"value": "flux"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query"
					]
				}
			}
		},
		{
			"displayName": "POST /query/analyze",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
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
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"default": "application/json",
			"type": "options",
			"options": [
				{
					"name": "Application JSON",
					"value": "application/json"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"displayName": "Dialect",
			"name": "dialect",
			"type": "json",
			"default": "{\n  \"annotations\": [\n    null\n  ],\n  \"commentPrefix\": \"#\",\n  \"dateTimeFormat\": \"RFC3339\",\n  \"delimiter\": \",\",\n  \"header\": true\n}",
			"description": "Dialect are options to change the default CSV output format; https://www.w3.org/TR/2015/REC-tabular-metadata-20151217/#dialect-descriptions",
			"routing": {
				"send": {
					"property": "dialect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"displayName": "Extern",
			"name": "extern",
			"type": "json",
			"default": "{\n  \"body\": [\n    {}\n  ],\n  \"imports\": [\n    {\n      \"as\": {\n        \"type\": {}\n      },\n      \"path\": {\n        \"type\": {}\n      },\n      \"type\": {}\n    }\n  ],\n  \"package\": {\n    \"name\": {},\n    \"type\": {}\n  },\n  \"type\": {}\n}",
			"description": "Represents a source from a single file",
			"routing": {
				"send": {
					"property": "extern",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"displayName": "Now",
			"name": "now",
			"type": "string",
			"default": "",
			"description": "Specifies the time that should be reported as \"now\" in the query. Default is the server's now time.",
			"routing": {
				"send": {
					"property": "now",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"displayName": "Params",
			"name": "params",
			"type": "json",
			"default": "{}",
			"description": "Enumeration of key/value pairs that respresent parameters to be injected into query (can only specify either this field or extern and not both)\n",
			"routing": {
				"send": {
					"property": "params",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query",
			"name": "query",
			"type": "string",
			"default": "",
			"description": "Query script to execute.",
			"routing": {
				"send": {
					"property": "query",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "flux",
			"description": "The type of query. Must be \"flux\".",
			"options": [
				{
					"name": "Flux",
					"value": "flux"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Analyze"
					]
				}
			}
		},
		{
			"displayName": "POST /query/ast",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Ast"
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
						"Query"
					],
					"operation": [
						"Post Query Ast"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"default": "application/json",
			"type": "options",
			"options": [
				{
					"name": "Application JSON",
					"value": "application/json"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Ast"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Query",
			"name": "query",
			"type": "string",
			"default": "",
			"description": "Flux query script to be analyzed",
			"routing": {
				"send": {
					"property": "query",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Post Query Ast"
					]
				}
			}
		},
		{
			"displayName": "GET /query/suggestions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Get Query Suggestions"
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
						"Query"
					],
					"operation": [
						"Get Query Suggestions"
					]
				}
			}
		},
		{
			"displayName": "GET /query/suggestions/{name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Get Query Suggestions Name"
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
						"Query"
					],
					"operation": [
						"Get Query Suggestions Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "The name of the branching suggestion.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Query"
					],
					"operation": [
						"Get Query Suggestions Name"
					]
				}
			}
		},
];
