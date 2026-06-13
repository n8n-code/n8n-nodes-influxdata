import type { INodeProperties } from 'n8n-workflow';

export const cellsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Cells"
					]
				}
			},
			"options": [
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
				}
			],
			"default": ""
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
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
						"Cells"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
					]
				}
			}
		},
];
