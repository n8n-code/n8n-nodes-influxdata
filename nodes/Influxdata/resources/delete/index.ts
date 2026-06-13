import type { INodeProperties } from 'n8n-workflow';

export const deleteDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Delete"
					]
				}
			},
			"options": [
				{
					"name": "Post Delete",
					"value": "Post Delete",
					"action": "Delete time series data from InfluxDB",
					"description": "Delete time series data from InfluxDB",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/delete"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Delete"
					],
					"operation": [
						"Post Delete"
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
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "Specifies the organization to delete data from.",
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
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
		{
			"displayName": "Bucket",
			"name": "bucket",
			"description": "Specifies the bucket to delete data from.",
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
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Specifies the organization ID of the resource.",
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
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"description": "Specifies the bucket ID to delete data from.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "bucketID",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
		{
			"displayName": "Predicate",
			"name": "predicate",
			"type": "string",
			"default": "tag1=\"value1\" and (tag2=\"value2\" and tag3!=\"value3\")",
			"description": "InfluxQL-like delete statement",
			"routing": {
				"send": {
					"property": "predicate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start",
			"name": "start",
			"type": "string",
			"default": "",
			"description": "RFC3339Nano",
			"routing": {
				"send": {
					"property": "start",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Stop",
			"name": "stop",
			"type": "string",
			"default": "",
			"description": "RFC3339Nano",
			"routing": {
				"send": {
					"property": "stop",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Delete"
					],
					"operation": [
						"Post Delete"
					]
				}
			}
		},
];
