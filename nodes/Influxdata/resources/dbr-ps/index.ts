import type { INodeProperties } from 'n8n-workflow';

export const dbrPsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					]
				}
			},
			"options": [
				{
					"name": "Get DBR Ps",
					"value": "Get DBR Ps",
					"action": "List all database retention policy mappings",
					"description": "List all database retention policy mappings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dbrps"
						}
					}
				},
				{
					"name": "Post DBRP",
					"value": "Post DBRP",
					"action": "Add a database retention policy mapping",
					"description": "Add a database retention policy mapping",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/dbrps"
						}
					}
				},
				{
					"name": "Delete DBRPID",
					"value": "Delete DBRPID",
					"action": "Delete a database retention policy",
					"description": "Delete a database retention policy",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/dbrps/{{$parameter[\"dbrpID\"]}}"
						}
					}
				},
				{
					"name": "Get DBR Ps ID",
					"value": "Get DBR Ps ID",
					"action": "Retrieve a database retention policy mapping",
					"description": "Retrieve a database retention policy mapping",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dbrps/{{$parameter[\"dbrpID\"]}}"
						}
					}
				},
				{
					"name": "Patch DBRPID",
					"value": "Patch DBRPID",
					"action": "Update a database retention policy mapping",
					"description": "Update a database retention policy mapping",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/dbrps/{{$parameter[\"dbrpID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /dbrps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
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
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "Specifies the organization ID to filter on",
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
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "Specifies the mapping ID to filter on",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"description": "Specifies the bucket ID to filter on",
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
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
					]
				}
			}
		},
		{
			"displayName": "Default",
			"name": "default",
			"description": "Specifies filtering on default",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "default",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
					]
				}
			}
		},
		{
			"displayName": "DB",
			"name": "db",
			"description": "Specifies the database to filter on",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "db",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
					]
				}
			}
		},
		{
			"displayName": "Rp",
			"name": "rp",
			"description": "Specifies the retention policy to filter on",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rp",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps"
					]
				}
			}
		},
		{
			"displayName": "POST /dbrps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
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
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"type": "string",
			"default": "",
			"description": "the bucket ID used as target for the translation.",
			"routing": {
				"send": {
					"property": "bucketID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"type": "string",
			"default": "",
			"description": "InfluxDB v1 database",
			"routing": {
				"send": {
					"property": "database",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "Default",
			"name": "default",
			"type": "boolean",
			"default": true,
			"description": "Specify if this mapping represents the default retention policy for the database specificed.",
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
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "the mapping identifier",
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
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "Links",
			"name": "links",
			"type": "json",
			"default": "{\n  \"prev\": {},\n  \"self\": {}\n}",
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
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"type": "string",
			"default": "",
			"description": "the organization that owns this mapping.",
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
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"type": "string",
			"default": "",
			"description": "the organization ID that owns this mapping.",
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
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "Retention Policy",
			"name": "retention_policy",
			"type": "string",
			"default": "",
			"description": "InfluxDB v1 retention policy",
			"routing": {
				"send": {
					"property": "retention_policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Post DBRP"
					]
				}
			}
		},
		{
			"displayName": "DELETE /dbrps/{dbrpID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Delete DBRPID"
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
						"DBR Ps"
					],
					"operation": [
						"Delete DBRPID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "Specifies the organization ID of the mapping",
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
						"DBR Ps"
					],
					"operation": [
						"Delete DBRPID"
					]
				}
			}
		},
		{
			"displayName": "Dbrp ID",
			"name": "dbrpID",
			"required": true,
			"description": "The database retention policy mapping",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Delete DBRPID"
					]
				}
			}
		},
		{
			"displayName": "GET /dbrps/{dbrpID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps ID"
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
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps ID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "Specifies the organization ID of the mapping",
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
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps ID"
					]
				}
			}
		},
		{
			"displayName": "Dbrp ID",
			"name": "dbrpID",
			"required": true,
			"description": "The database retention policy mapping ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Get DBR Ps ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /dbrps/{dbrpID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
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
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "Specifies the organization ID of the mapping",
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
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
					]
				}
			}
		},
		{
			"displayName": "Dbrp ID",
			"name": "dbrpID",
			"required": true,
			"description": "The database retention policy mapping.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"type": "string",
			"default": "",
			"description": "InfluxDB v1 database",
			"routing": {
				"send": {
					"property": "database",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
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
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
					]
				}
			}
		},
		{
			"displayName": "Links",
			"name": "links",
			"type": "json",
			"default": "{\n  \"prev\": {},\n  \"self\": {}\n}",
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
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
					]
				}
			}
		},
		{
			"displayName": "Retention Policy",
			"name": "retention_policy",
			"type": "string",
			"default": "",
			"description": "InfluxDB v1 retention policy",
			"routing": {
				"send": {
					"property": "retention_policy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"DBR Ps"
					],
					"operation": [
						"Patch DBRPID"
					]
				}
			}
		},
];
