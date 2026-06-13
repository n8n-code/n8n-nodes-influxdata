import type { INodeProperties } from 'n8n-workflow';

export const viewsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Views"
					]
				}
			},
			"options": [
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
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
						"Views"
					],
					"operation": [
						"Patch Dashboards ID Cells ID View"
					]
				}
			}
		},
];
