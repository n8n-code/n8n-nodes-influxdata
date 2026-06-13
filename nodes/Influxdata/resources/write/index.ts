import type { INodeProperties } from 'n8n-workflow';

export const writeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					]
				}
			},
			"options": [
				{
					"name": "Post Write",
					"value": "Post Write",
					"action": "Write time series data into InfluxDB",
					"description": "Write time series data into InfluxDB",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/write"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /write",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					],
					"operation": [
						"Post Write"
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
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Content Encoding",
			"name": "Content-Encoding",
			"description": "When present, its value indicates to the database that compression is applied to the line-protocol body.",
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
						"Content-Encoding": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"description": "Content-Type is used to indicate the format of the data sent to the server.",
			"default": "text/plain; charset=utf-8",
			"type": "options",
			"options": [
				{
					"name": "Text Plain",
					"value": "text/plain"
				},
				{
					"name": "Text Plain Charset Utf 8",
					"value": "text/plain; charset=utf-8"
				},
				{
					"name": "Application Vnd Influx Arrow",
					"value": "application/vnd.influx.arrow"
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
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Content Length",
			"name": "Content-Length",
			"description": "Content-Length is an entity header is indicating the size of the entity-body, in bytes, sent to the database. If the length is greater than the database max body configuration option, a 413 response is sent.",
			"default": 0,
			"type": "number",
			"routing": {
				"request": {
					"headers": {
						"Content-Length": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"description": "Specifies the return content format.",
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
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"required": true,
			"description": "Specifies the destination organization for writes. Takes either the ID or Name interchangeably. If both `orgID` and `org` are specified, `org` takes precedence.",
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
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Specifies the ID of the destination organization for writes. If both `orgID` and `org` are specified, `org` takes precedence.",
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
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Bucket",
			"name": "bucket",
			"required": true,
			"description": "The destination bucket for writes.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "bucket",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "Precision",
			"name": "precision",
			"description": "The precision for the unix timestamps within the body line-protocol.",
			"default": "ms",
			"type": "options",
			"options": [
				{
					"name": "Ms",
					"value": "ms"
				},
				{
					"name": "S",
					"value": "s"
				},
				{
					"name": "Us",
					"value": "us"
				},
				{
					"name": "Ns",
					"value": "ns"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "precision",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
		{
			"displayName": "POST /write<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Write"
					],
					"operation": [
						"Post Write"
					]
				}
			}
		},
];
