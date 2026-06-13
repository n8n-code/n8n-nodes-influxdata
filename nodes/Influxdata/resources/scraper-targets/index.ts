import type { INodeProperties } from 'n8n-workflow';

export const scraperTargetsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					]
				}
			},
			"options": [
				{
					"name": "Get Scrapers",
					"value": "Get Scrapers",
					"action": "List all scraper targets",
					"description": "List all scraper targets",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scrapers"
						}
					}
				},
				{
					"name": "Post Scrapers",
					"value": "Post Scrapers",
					"action": "Create a scraper target",
					"description": "Create a scraper target",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/scrapers"
						}
					}
				},
				{
					"name": "Delete Scrapers ID",
					"value": "Delete Scrapers ID",
					"action": "Delete a scraper target",
					"description": "Delete a scraper target",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}"
						}
					}
				},
				{
					"name": "Get Scrapers ID",
					"value": "Get Scrapers ID",
					"action": "Retrieve a scraper target",
					"description": "Retrieve a scraper target",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}"
						}
					}
				},
				{
					"name": "Patch Scrapers ID",
					"value": "Patch Scrapers ID",
					"action": "Update a scraper target",
					"description": "Update a scraper target",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}"
						}
					}
				},
				{
					"name": "Get Scrapers ID Labels",
					"value": "Get Scrapers ID Labels",
					"action": "List all labels for a scraper target",
					"description": "List all labels for a scraper target",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Scrapers ID Labels",
					"value": "Post Scrapers ID Labels",
					"action": "Add a label to a scraper target",
					"description": "Add a label to a scraper target",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Scrapers ID Labels ID",
					"value": "Delete Scrapers ID Labels ID",
					"action": "Delete a label from a scraper target",
					"description": "Delete a label from a scraper target",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Get Scrapers ID Members",
					"value": "Get Scrapers ID Members",
					"action": "List all users with member privileges for a scraper target",
					"description": "List all users with member privileges for a scraper target",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/members"
						}
					}
				},
				{
					"name": "Post Scrapers ID Members",
					"value": "Post Scrapers ID Members",
					"action": "Add a member to a scraper target",
					"description": "Add a member to a scraper target",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/members"
						}
					}
				},
				{
					"name": "Delete Scrapers ID Members ID",
					"value": "Delete Scrapers ID Members ID",
					"action": "Remove a member from a scraper target",
					"description": "Remove a member from a scraper target",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/members/{{$parameter[\"userID\"]}}"
						}
					}
				},
				{
					"name": "Get Scrapers ID Owners",
					"value": "Get Scrapers ID Owners",
					"action": "List all owners of a scraper target",
					"description": "List all owners of a scraper target",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/owners"
						}
					}
				},
				{
					"name": "Post Scrapers ID Owners",
					"value": "Post Scrapers ID Owners",
					"action": "Add an owner to a scraper target",
					"description": "Add an owner to a scraper target",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/owners"
						}
					}
				},
				{
					"name": "Delete Scrapers ID Owners ID",
					"value": "Delete Scrapers ID Owners ID",
					"action": "Remove an owner from a scraper target",
					"description": "Remove an owner from a scraper target",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/scrapers/{{$parameter[\"scraperTargetID\"]}}/owners/{{$parameter[\"userID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /scrapers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers"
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "Specifies the name of the scraper target.",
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "List of scraper target IDs to return. If both `id` and `owner` are specified, only `id` is used.",
			"default": "[\n  null\n]",
			"type": "json",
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "Specifies the organization ID of the scraper target.",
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Org",
			"name": "org",
			"description": "Specifies the organization name of the scraper target.",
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers"
					]
				}
			}
		},
		{
			"displayName": "POST /scrapers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Allow Insecure",
			"name": "allowInsecure",
			"type": "boolean",
			"default": false,
			"description": "Skip TLS verification on endpoint.",
			"routing": {
				"send": {
					"property": "allowInsecure",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"type": "string",
			"default": "",
			"description": "The ID of the bucket to write to.",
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the scraper target.",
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "prometheus",
			"description": "The type of the metrics to be parsed.",
			"options": [
				{
					"name": "Prometheus",
					"value": "prometheus"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "http://localhost:9090/metrics",
			"description": "The URL of the metrics endpoint.",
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers"
					]
				}
			}
		},
		{
			"displayName": "DELETE /scrapers/{scraperTargetID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID"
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
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The identifier of the scraper target.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "GET /scrapers/{scraperTargetID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID"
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The identifier of the scraper target.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /scrapers/{scraperTargetID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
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
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The identifier of the scraper target.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Allow Insecure",
			"name": "allowInsecure",
			"type": "boolean",
			"default": false,
			"description": "Skip TLS verification on endpoint.",
			"routing": {
				"send": {
					"property": "allowInsecure",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Bucket ID",
			"name": "bucketID",
			"type": "string",
			"default": "",
			"description": "The ID of the bucket to write to.",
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
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the scraper target.",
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
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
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
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "prometheus",
			"description": "The type of the metrics to be parsed.",
			"options": [
				{
					"name": "Prometheus",
					"value": "prometheus"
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
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "http://localhost:9090/metrics",
			"description": "The URL of the metrics endpoint.",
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
						"Scraper Targets"
					],
					"operation": [
						"Patch Scrapers ID"
					]
				}
			}
		},
		{
			"displayName": "GET /scrapers/{scraperTargetID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Labels"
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /scrapers/{scraperTargetID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Labels"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Labels"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /scrapers/{scraperTargetID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Labels ID"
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
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Labels ID"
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
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "GET /scrapers/{scraperTargetID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Members"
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Members"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Members"
					]
				}
			}
		},
		{
			"displayName": "POST /scrapers/{scraperTargetID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Members"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Members"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Members"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Members"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /scrapers/{scraperTargetID}/members/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Members ID"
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
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userID",
			"required": true,
			"description": "The ID of member to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "GET /scrapers/{scraperTargetID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Owners"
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
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Get Scrapers ID Owners"
					]
				}
			}
		},
		{
			"displayName": "POST /scrapers/{scraperTargetID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Owners"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Owners"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Owners"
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
						"Scraper Targets"
					],
					"operation": [
						"Post Scrapers ID Owners"
					]
				}
			}
		},
		{
			"displayName": "DELETE /scrapers/{scraperTargetID}/owners/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Owners ID"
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
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "userID",
			"required": true,
			"description": "The ID of owner to remove.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "Scraper Target ID",
			"name": "scraperTargetID",
			"required": true,
			"description": "The scraper target ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Scraper Targets"
					],
					"operation": [
						"Delete Scrapers ID Owners ID"
					]
				}
			}
		},
];
