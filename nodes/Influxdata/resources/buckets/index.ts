import type { INodeProperties } from 'n8n-workflow';

export const bucketsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					]
				}
			},
			"options": [
				{
					"name": "Get Buckets",
					"value": "Get Buckets",
					"action": "List all buckets",
					"description": "List all buckets",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/buckets"
						}
					}
				},
				{
					"name": "Post Buckets",
					"value": "Post Buckets",
					"action": "Create a bucket",
					"description": "Create a bucket",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/buckets"
						}
					}
				},
				{
					"name": "Delete Buckets ID",
					"value": "Delete Buckets ID",
					"action": "Delete a bucket",
					"description": "Delete a bucket",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}"
						}
					}
				},
				{
					"name": "Get Buckets ID",
					"value": "Get Buckets ID",
					"action": "Retrieve a bucket",
					"description": "Retrieve a bucket",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}"
						}
					}
				},
				{
					"name": "Patch Buckets ID",
					"value": "Patch Buckets ID",
					"action": "Update a bucket",
					"description": "Update a bucket",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}"
						}
					}
				},
				{
					"name": "Get Buckets ID Labels",
					"value": "Get Buckets ID Labels",
					"action": "List all labels for a bucket",
					"description": "List all labels for a bucket",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Buckets ID Labels",
					"value": "Post Buckets ID Labels",
					"action": "Add a label to a bucket",
					"description": "Add a label to a bucket",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Buckets ID Labels ID",
					"value": "Delete Buckets ID Labels ID",
					"action": "Delete a label from a bucket",
					"description": "Delete a label from a bucket",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Get Buckets ID Members",
					"value": "Get Buckets ID Members",
					"action": "List all users with member privileges for a bucket",
					"description": "List all users with member privileges for a bucket",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/members"
						}
					}
				},
				{
					"name": "Post Buckets ID Members",
					"value": "Post Buckets ID Members",
					"action": "Add a member to a bucket",
					"description": "Add a member to a bucket",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/members"
						}
					}
				},
				{
					"name": "Delete Buckets ID Members ID",
					"value": "Delete Buckets ID Members ID",
					"action": "Remove a member from a bucket",
					"description": "Remove a member from a bucket",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/members/{{$parameter[\"userID\"]}}"
						}
					}
				},
				{
					"name": "Get Buckets ID Owners",
					"value": "Get Buckets ID Owners",
					"action": "List all owners of a bucket",
					"description": "List all owners of a bucket",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/owners"
						}
					}
				},
				{
					"name": "Post Buckets ID Owners",
					"value": "Post Buckets ID Owners",
					"action": "Add an owner to a bucket",
					"description": "Add an owner to a bucket",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/owners"
						}
					}
				},
				{
					"name": "Delete Buckets ID Owners ID",
					"value": "Delete Buckets ID Owners ID",
					"action": "Remove an owner from a bucket",
					"description": "Remove an owner from a bucket",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/buckets/{{$parameter[\"bucketID\"]}}/owners/{{$parameter[\"userID\"]}}"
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
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /buckets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets"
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
						"Buckets"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"default": 20,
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
						"Buckets"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "After",
			"name": "after",
			"description": "The last resource ID from which to seek from (but not including). This is to be used instead of `offset`.\n",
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
						"Buckets"
					],
					"operation": [
						"Get Buckets"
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
						"Buckets"
					],
					"operation": [
						"Get Buckets"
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
						"Buckets"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Only returns buckets with a specific name.",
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
						"Buckets"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "Only returns buckets with a specific ID.",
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
						"Buckets"
					],
					"operation": [
						"Get Buckets"
					]
				}
			}
		},
		{
			"displayName": "POST /buckets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Retention Rules",
			"name": "retentionRules",
			"type": "json",
			"default": "[\n  {\n    \"everySeconds\": 86400,\n    \"type\": \"expire\"\n  }\n]",
			"description": "Rules to expire or retain data.  No rules means data never expires.",
			"routing": {
				"send": {
					"property": "retentionRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets"
					]
				}
			}
		},
		{
			"displayName": "Rp",
			"name": "rp",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "rp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets"
					]
				}
			}
		},
		{
			"displayName": "Schema Type",
			"name": "schemaType",
			"type": "options",
			"default": "implicit",
			"options": [
				{
					"name": "Implicit",
					"value": "implicit"
				},
				{
					"name": "Explicit",
					"value": "explicit"
				}
			],
			"routing": {
				"send": {
					"property": "schemaType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets"
					]
				}
			}
		},
		{
			"displayName": "DELETE /buckets/{bucketID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID"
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
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The ID of the bucket to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID"
					]
				}
			}
		},
		{
			"displayName": "GET /buckets/{bucketID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID"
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
						"Buckets"
					],
					"operation": [
						"Get Buckets ID"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /buckets/{bucketID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Patch Buckets ID"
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
						"Buckets"
					],
					"operation": [
						"Patch Buckets ID"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Patch Buckets ID"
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
						"Buckets"
					],
					"operation": [
						"Patch Buckets ID"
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
						"Buckets"
					],
					"operation": [
						"Patch Buckets ID"
					]
				}
			}
		},
		{
			"displayName": "Retention Rules",
			"name": "retentionRules",
			"type": "json",
			"default": "[\n  {\n    \"everySeconds\": 86400,\n    \"type\": \"expire\"\n  }\n]",
			"description": "Updates to rules to expire or retain data. No rules means no updates.",
			"routing": {
				"send": {
					"property": "retentionRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Patch Buckets ID"
					]
				}
			}
		},
		{
			"displayName": "GET /buckets/{bucketID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Labels"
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
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /buckets/{bucketID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Labels"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Labels"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /buckets/{bucketID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Labels ID"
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
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Labels ID"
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
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "GET /buckets/{bucketID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Members"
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
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Members"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Members"
					]
				}
			}
		},
		{
			"displayName": "POST /buckets/{bucketID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Members"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Members"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Members"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Members"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /buckets/{bucketID}/members/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Members ID"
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
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Members ID"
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
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "GET /buckets/{bucketID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Owners"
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
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Get Buckets ID Owners"
					]
				}
			}
		},
		{
			"displayName": "POST /buckets/{bucketID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Owners"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Owners"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Owners"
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
						"Buckets"
					],
					"operation": [
						"Post Buckets ID Owners"
					]
				}
			}
		},
		{
			"displayName": "DELETE /buckets/{bucketID}/owners/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Owners ID"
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
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Owners ID"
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
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"required": true,
			"description": "The bucket ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Buckets"
					],
					"operation": [
						"Delete Buckets ID Owners ID"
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
						"Buckets"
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
						"Buckets"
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
						"Buckets"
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
						"Buckets"
					],
					"operation": [
						"Get Sources ID Buckets"
					]
				}
			}
		},
];
