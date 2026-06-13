import type { INodeProperties } from 'n8n-workflow';

export const dashboardsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					]
				}
			},
			"options": [
				{
					"name": "Get Dashboards",
					"value": "Get Dashboards",
					"action": "List all dashboards",
					"description": "List all dashboards",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dashboards"
						}
					}
				},
				{
					"name": "Post Dashboards",
					"value": "Post Dashboards",
					"action": "Create a dashboard",
					"description": "Create a dashboard",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/dashboards"
						}
					}
				},
				{
					"name": "Delete Dashboards ID",
					"value": "Delete Dashboards ID",
					"action": "Delete a dashboard",
					"description": "Delete a dashboard",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}"
						}
					}
				},
				{
					"name": "Get Dashboards ID",
					"value": "Get Dashboards ID",
					"action": "Retrieve a Dashboard",
					"description": "Retrieve a Dashboard",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}"
						}
					}
				},
				{
					"name": "Patch Dashboards ID",
					"value": "Patch Dashboards ID",
					"action": "Update a dashboard",
					"description": "Update a dashboard",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}"
						}
					}
				},
				{
					"name": "Post Dashboards ID Cells",
					"value": "Post Dashboards ID Cells",
					"action": "Create a dashboard cell",
					"description": "Create a dashboard cell",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/cells"
						}
					}
				},
				{
					"name": "Put Dashboards ID Cells",
					"value": "Put Dashboards ID Cells",
					"action": "Replace cells in a dashboard",
					"description": "Replaces all cells in a dashboard. This is used primarily to update the positional information of all cells.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/cells"
						}
					}
				},
				{
					"name": "Delete Dashboards ID Cells ID",
					"value": "Delete Dashboards ID Cells ID",
					"action": "Delete a dashboard cell",
					"description": "Delete a dashboard cell",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/cells/{{$parameter[\"cellID\"]}}"
						}
					}
				},
				{
					"name": "Patch Dashboards ID Cells ID",
					"value": "Patch Dashboards ID Cells ID",
					"action": "Update the non-positional information related to a cell",
					"description": "Updates the non positional information related to a cell. Updates to a single cell's positional data could cause grid conflicts.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/cells/{{$parameter[\"cellID\"]}}"
						}
					}
				},
				{
					"name": "Get Dashboards ID Cells ID View",
					"value": "Get Dashboards ID Cells ID View",
					"action": "Retrieve the view for a cell",
					"description": "Retrieve the view for a cell",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/cells/{{$parameter[\"cellID\"]}}/view"
						}
					}
				},
				{
					"name": "Patch Dashboards ID Cells ID View",
					"value": "Patch Dashboards ID Cells ID View",
					"action": "Update the view for a cell",
					"description": "Update the view for a cell",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/cells/{{$parameter[\"cellID\"]}}/view"
						}
					}
				},
				{
					"name": "Get Dashboards ID Labels",
					"value": "Get Dashboards ID Labels",
					"action": "List all labels for a dashboard",
					"description": "List all labels for a dashboard",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/labels"
						}
					}
				},
				{
					"name": "Post Dashboards ID Labels",
					"value": "Post Dashboards ID Labels",
					"action": "Add a label to a dashboard",
					"description": "Add a label to a dashboard",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/labels"
						}
					}
				},
				{
					"name": "Delete Dashboards ID Labels ID",
					"value": "Delete Dashboards ID Labels ID",
					"action": "Delete a label from a dashboard",
					"description": "Delete a label from a dashboard",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/labels/{{$parameter[\"labelID\"]}}"
						}
					}
				},
				{
					"name": "Get Dashboards ID Members",
					"value": "Get Dashboards ID Members",
					"action": "List all dashboard members",
					"description": "List all dashboard members",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/members"
						}
					}
				},
				{
					"name": "Post Dashboards ID Members",
					"value": "Post Dashboards ID Members",
					"action": "Add a member to a dashboard",
					"description": "Add a member to a dashboard",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/members"
						}
					}
				},
				{
					"name": "Delete Dashboards ID Members ID",
					"value": "Delete Dashboards ID Members ID",
					"action": "Remove a member from a dashboard",
					"description": "Remove a member from a dashboard",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/members/{{$parameter[\"userID\"]}}"
						}
					}
				},
				{
					"name": "Get Dashboards ID Owners",
					"value": "Get Dashboards ID Owners",
					"action": "List all dashboard owners",
					"description": "List all dashboard owners",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/owners"
						}
					}
				},
				{
					"name": "Post Dashboards ID Owners",
					"value": "Post Dashboards ID Owners",
					"action": "Add an owner to a dashboard",
					"description": "Add an owner to a dashboard",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/owners"
						}
					}
				},
				{
					"name": "Delete Dashboards ID Owners ID",
					"value": "Delete Dashboards ID Owners ID",
					"action": "Remove an owner from a dashboard",
					"description": "Remove an owner from a dashboard",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/dashboards/{{$parameter[\"dashboardID\"]}}/owners/{{$parameter[\"userID\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /dashboards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Descending",
			"name": "descending",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "descending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "A user identifier. Returns only dashboards where this user has the `owner` role.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "sortBy",
			"description": "The column to sort by.",
			"default": "ID",
			"type": "options",
			"options": [
				{
					"name": "ID",
					"value": "ID"
				},
				{
					"name": "Created At",
					"value": "CreatedAt"
				},
				{
					"name": "Updated At",
					"value": "UpdatedAt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sortBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "A list of dashboard identifiers. Returns only the listed dashboards. If both `id` and `owner` are specified, only `id` is used.",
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"description": "The identifier of the organization.",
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards"
					]
				}
			}
		},
		{
			"displayName": "POST /dashboards",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The user-facing description of the dashboard.",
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards"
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
			"description": "The user-facing name of the dashboard.",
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards"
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
			"description": "The ID of the organization that owns the dashboard.",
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards"
					]
				}
			}
		},
		{
			"displayName": "DELETE /dashboards/{dashboardID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "GET /dashboards/{dashboardID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "Include",
			"name": "include",
			"description": "Includes the cell view properties in the response if set to `properties`",
			"default": "properties",
			"type": "options",
			"options": [
				{
					"name": "Properties",
					"value": "properties"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "include",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /dashboards/{dashboardID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID"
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "Cells",
			"name": "cells",
			"type": "json",
			"default": "{\n  \"properties\": {\n    \"axes\": {\n      \"x\": {\n        \"bounds\": [\n          null\n        ]\n      },\n      \"y\": {}\n    },\n    \"colors\": [\n      {}\n    ],\n    \"decimalPlaces\": {},\n    \"generateXAxisTicks\": [\n      null\n    ],\n    \"generateYAxisTicks\": [\n      null\n    ],\n    \"queries\": [\n      {\n        \"builderConfig\": {\n          \"aggregateWindow\": {},\n          \"buckets\": [\n            null\n          ],\n          \"functions\": [\n            {}\n          ],\n          \"tags\": [\n            {\n              \"values\": [\n                null\n              ]\n            }\n          ]\n        }\n      }\n    ],\n    \"staticLegend\": {}\n  }\n}",
			"description": "optional, when provided will replace all existing cells with the cells provided",
			"routing": {
				"send": {
					"property": "cells",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "optional, when provided will replace the description",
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "optional, when provided will replace the name",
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID"
					]
				}
			}
		},
		{
			"displayName": "POST /dashboards/{dashboardID}/cells",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "H",
			"name": "h",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "h",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "Using View",
			"name": "usingView",
			"type": "string",
			"default": "",
			"description": "Makes a copy of the provided view.",
			"routing": {
				"send": {
					"property": "usingView",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "W",
			"name": "w",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "w",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "X",
			"name": "x",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "x",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "Y",
			"name": "y",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "y",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "PUT /dashboards/{dashboardID}/cells",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Put Dashboards ID Cells"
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
						"Dashboards"
					],
					"operation": [
						"Put Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Put Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"links\": {}\n}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Put Dashboards ID Cells"
					]
				}
			}
		},
		{
			"displayName": "DELETE /dashboards/{dashboardID}/cells/{cellID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Cells ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "Cell ID",
			"name": "cellID",
			"required": true,
			"description": "The ID of the cell to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "PATCH /dashboards/{dashboardID}/cells/{cellID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "Cell ID",
			"name": "cellID",
			"required": true,
			"description": "The ID of the cell to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "H",
			"name": "h",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "h",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "W",
			"name": "w",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "w",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "X",
			"name": "x",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "x",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "Y",
			"name": "y",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "y",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID"
					]
				}
			}
		},
		{
			"displayName": "GET /dashboards/{dashboardID}/cells/{cellID}/view",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Cells ID View"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Cells ID View"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Cells ID View"
					]
				}
			}
		},
		{
			"displayName": "Cell ID",
			"name": "cellID",
			"required": true,
			"description": "The cell ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Cells ID View"
					]
				}
			}
		},
		{
			"displayName": "PATCH /dashboards/{dashboardID}/cells/{cellID}/view",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The ID of the dashboard to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
					]
				}
			}
		},
		{
			"displayName": "Cell ID",
			"name": "cellID",
			"required": true,
			"description": "The ID of the cell to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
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
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Properties",
			"name": "properties",
			"type": "string",
			"default": {
				"axes": {
					"x": {
						"bounds": [
							null
						]
					},
					"y": {}
				},
				"colors": [
					{}
				],
				"decimalPlaces": {},
				"generateXAxisTicks": [
					null
				],
				"generateYAxisTicks": [
					null
				],
				"queries": [
					{
						"builderConfig": {
							"aggregateWindow": {},
							"buckets": [
								null
							],
							"functions": [
								{}
							],
							"tags": [
								{
									"values": [
										null
									]
								}
							]
						}
					}
				],
				"staticLegend": {}
			},
			"routing": {
				"send": {
					"property": "properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
					]
				}
			}
		},
		{
			"displayName": "GET /dashboards/{dashboardID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Labels"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Labels"
					]
				}
			}
		},
		{
			"displayName": "POST /dashboards/{dashboardID}/labels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Labels"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Labels"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Labels"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Labels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /dashboards/{dashboardID}/labels/{labelID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Labels ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Labels ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Labels ID"
					]
				}
			}
		},
		{
			"displayName": "GET /dashboards/{dashboardID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Members"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Members"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Members"
					]
				}
			}
		},
		{
			"displayName": "POST /dashboards/{dashboardID}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Members"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Members"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Members"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Members"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /dashboards/{dashboardID}/members/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Members ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Members ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Members ID"
					]
				}
			}
		},
		{
			"displayName": "GET /dashboards/{dashboardID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Owners"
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
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Get Dashboards ID Owners"
					]
				}
			}
		},
		{
			"displayName": "POST /dashboards/{dashboardID}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Owners"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Owners"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Owners"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Owners"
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
						"Dashboards"
					],
					"operation": [
						"Post Dashboards ID Owners"
					]
				}
			}
		},
		{
			"displayName": "DELETE /dashboards/{dashboardID}/owners/{userID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Owners ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Owners ID"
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
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Owners ID"
					]
				}
			}
		},
		{
			"displayName": "Dashboard ID",
			"name": "dashboardID",
			"required": true,
			"description": "The dashboard ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Dashboards"
					],
					"operation": [
						"Delete Dashboards ID Owners ID"
					]
				}
			}
		},
];
