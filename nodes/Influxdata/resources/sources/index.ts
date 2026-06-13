import type { INodeProperties } from 'n8n-workflow';

export const sourcesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					]
				}
			},
			"options": [
				{
					"name": "Get Sources",
					"value": "Get Sources",
					"action": "List all sources",
					"description": "List all sources",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sources"
						}
					}
				},
				{
					"name": "Post Sources",
					"value": "Post Sources",
					"action": "Create a source",
					"description": "Create a source",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sources"
						}
					}
				},
				{
					"name": "Delete Sources ID",
					"value": "Delete Sources ID",
					"action": "Delete a source",
					"description": "Delete a source",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/sources/{{$parameter[\"sourceID\"]}}"
						}
					}
				},
				{
					"name": "Get Sources ID",
					"value": "Get Sources ID",
					"action": "Retrieve a source",
					"description": "Retrieve a source",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sources/{{$parameter[\"sourceID\"]}}"
						}
					}
				},
				{
					"name": "Patch Sources ID",
					"value": "Patch Sources ID",
					"action": "Update a Source",
					"description": "Update a Source",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/sources/{{$parameter[\"sourceID\"]}}"
						}
					}
				},
				{
					"name": "Get Sources ID Buckets",
					"value": "Get Sources ID Buckets",
					"action": "Get buckets in a source",
					"description": "Get buckets in a source",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sources/{{$parameter[\"sourceID\"]}}/buckets"
						}
					}
				},
				{
					"name": "Get Sources ID Health",
					"value": "Get Sources ID Health",
					"action": "Get the health of a source",
					"description": "Get the health of a source",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sources/{{$parameter[\"sourceID\"]}}/health"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Get Sources"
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
						"Sources"
					],
					"operation": [
						"Get Sources"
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
						"Sources"
					],
					"operation": [
						"Get Sources"
					]
				}
			}
		},
		{
			"displayName": "POST /sources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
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
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Default",
			"name": "default",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "default",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Default RP",
			"name": "defaultRP",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "defaultRP",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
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
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Insecure Skip Verify",
			"name": "insecureSkipVerify",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "insecureSkipVerify",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Languages",
			"name": "languages",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "languages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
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
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Meta URL",
			"name": "metaUrl",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "metaUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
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
						"Sources"
					],
					"operation": [
						"Post Sources"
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
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Shared Secret",
			"name": "sharedSecret",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sharedSecret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Telegraf",
			"name": "telegraf",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "telegraf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "v1",
			"options": [
				{
					"name": "v1",
					"value": "v1"
				},
				{
					"name": "v2",
					"value": "v2"
				},
				{
					"name": "Self",
					"value": "self"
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
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Post Sources"
					]
				}
			}
		},
		{
			"displayName": "DELETE /sources/{sourceID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Delete Sources ID"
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
						"Sources"
					],
					"operation": [
						"Delete Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Source ID",
			"name": "sourceID",
			"required": true,
			"description": "The source ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Delete Sources ID"
					]
				}
			}
		},
		{
			"displayName": "GET /sources/{sourceID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Get Sources ID"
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
						"Sources"
					],
					"operation": [
						"Get Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Source ID",
			"name": "sourceID",
			"required": true,
			"description": "The source ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Get Sources ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /sources/{sourceID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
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
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Source ID",
			"name": "sourceID",
			"required": true,
			"description": "The source ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Default",
			"name": "default",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "default",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Default RP",
			"name": "defaultRP",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "defaultRP",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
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
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Insecure Skip Verify",
			"name": "insecureSkipVerify",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "insecureSkipVerify",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Languages",
			"name": "languages",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "languages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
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
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Meta URL",
			"name": "metaUrl",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "metaUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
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
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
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
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Shared Secret",
			"name": "sharedSecret",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sharedSecret",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Telegraf",
			"name": "telegraf",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "telegraf",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "v1",
			"options": [
				{
					"name": "v1",
					"value": "v1"
				},
				{
					"name": "v2",
					"value": "v2"
				},
				{
					"name": "Self",
					"value": "self"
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
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Patch Sources ID"
					]
				}
			}
		},
		{
			"displayName": "GET /sources/{sourceID}/buckets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Get Sources ID Buckets"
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
						"Sources"
					],
					"operation": [
						"Get Sources ID Buckets"
					]
				}
			}
		},
		{
			"displayName": "Source ID",
			"name": "sourceID",
			"required": true,
			"description": "The source ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Get Sources ID Buckets"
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
						"Sources"
					],
					"operation": [
						"Get Sources ID Buckets"
					]
				}
			}
		},
		{
			"displayName": "GET /sources/{sourceID}/health",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Get Sources ID Health"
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
						"Sources"
					],
					"operation": [
						"Get Sources ID Health"
					]
				}
			}
		},
		{
			"displayName": "Source ID",
			"name": "sourceID",
			"required": true,
			"description": "The source ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sources"
					],
					"operation": [
						"Get Sources ID Health"
					]
				}
			}
		},
];
