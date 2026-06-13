import type { INodeProperties } from 'n8n-workflow';

export const influxDbTemplatesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					]
				}
			},
			"options": [
				{
					"name": "List Stacks",
					"value": "List Stacks",
					"action": "List all installed InfluxDB templates",
					"description": "List all installed InfluxDB templates",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/stacks"
						}
					}
				},
				{
					"name": "Create Stack",
					"value": "Create Stack",
					"action": "Create a new stack",
					"description": "Create a new stack",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/stacks"
						}
					}
				},
				{
					"name": "Delete Stack",
					"value": "Delete Stack",
					"action": "Delete a stack and associated resources",
					"description": "Delete a stack and associated resources",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/stacks/{{$parameter[\"stack_id\"]}}"
						}
					}
				},
				{
					"name": "Read Stack",
					"value": "Read Stack",
					"action": "Retrieve a stack",
					"description": "Retrieve a stack",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/stacks/{{$parameter[\"stack_id\"]}}"
						}
					}
				},
				{
					"name": "Update Stack",
					"value": "Update Stack",
					"action": "Update an InfluxDB Stack",
					"description": "Update an InfluxDB Stack",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/stacks/{{$parameter[\"stack_id\"]}}"
						}
					}
				},
				{
					"name": "Uninstall Stack",
					"value": "Uninstall Stack",
					"action": "Uninstall an InfluxDB Stack",
					"description": "Uninstall an InfluxDB Stack",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/stacks/{{$parameter[\"stack_id\"]}}/uninstall"
						}
					}
				},
				{
					"name": "Apply Template",
					"value": "Apply Template",
					"action": "Apply or dry-run an InfluxDB Template",
					"description": "Apply or dry-run an InfluxDB Template",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/templates/apply"
						}
					}
				},
				{
					"name": "Export Template",
					"value": "Export Template",
					"action": "Export a new Influx Template",
					"description": "Export a new Influx Template",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/templates/export"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /stacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
			"description": "The organization id of the stacks",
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
						"Influx DB Templates"
					],
					"operation": [
						"List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "A collection of names to filter the list by.",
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
						"Influx DB Templates"
					],
					"operation": [
						"List Stacks"
					]
				}
			}
		},
		{
			"displayName": "Stack ID",
			"name": "stackID",
			"description": "A collection of stackIDs to filter the list by.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "stackID",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"List Stacks"
					]
				}
			}
		},
		{
			"displayName": "POST /stacks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Create Stack"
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
						"Influx DB Templates"
					],
					"operation": [
						"Create Stack"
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
						"Influx DB Templates"
					],
					"operation": [
						"Create Stack"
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
						"Influx DB Templates"
					],
					"operation": [
						"Create Stack"
					]
				}
			}
		},
		{
			"displayName": "Urls",
			"name": "urls",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "urls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Create Stack"
					]
				}
			}
		},
		{
			"displayName": "DELETE /stacks/{stack_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack ID",
			"name": "stack_id",
			"required": true,
			"description": "Theidentifier of the stack.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "Org ID",
			"name": "orgID",
			"required": true,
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
						"Influx DB Templates"
					],
					"operation": [
						"Delete Stack"
					]
				}
			}
		},
		{
			"displayName": "GET /stacks/{stack_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Read Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack ID",
			"name": "stack_id",
			"required": true,
			"description": "Theidentifier of the stack.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Read Stack"
					]
				}
			}
		},
		{
			"displayName": "PATCH /stacks/{stack_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack ID",
			"name": "stack_id",
			"required": true,
			"description": "Theidentifier of the stack.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Additional Resources",
			"name": "additionalResources",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "additionalResources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Update Stack"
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
						"Influx DB Templates"
					],
					"operation": [
						"Update Stack"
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
						"Influx DB Templates"
					],
					"operation": [
						"Update Stack"
					]
				}
			}
		},
		{
			"displayName": "Template UR Ls",
			"name": "templateURLs",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "templateURLs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Update Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /stacks/{stack_id}/uninstall",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Uninstall Stack"
					]
				}
			}
		},
		{
			"displayName": "Stack ID",
			"name": "stack_id",
			"required": true,
			"description": "The stack id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Uninstall Stack"
					]
				}
			}
		},
		{
			"displayName": "POST /templates/apply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Actions",
			"name": "actions",
			"type": "json",
			"default": "[\n  {\n    \"properties\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Dry Run",
			"name": "dryRun",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "dryRun",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Env Refs",
			"name": "envRefs",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "envRefs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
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
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Remotes",
			"name": "remotes",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "remotes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Secrets",
			"name": "secrets",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "secrets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Stack ID",
			"name": "stackID",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "stackID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Template",
			"name": "template",
			"type": "json",
			"default": "{\n  \"contents\": [\n    {\n      \"meta\": {}\n    }\n  ],\n  \"sources\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "template",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "Templates",
			"name": "templates",
			"type": "json",
			"default": "[\n  {\n    \"contents\": [\n      {\n        \"meta\": {}\n      }\n    ],\n    \"sources\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "templates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Apply Template"
					]
				}
			}
		},
		{
			"displayName": "POST /templates/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Export Template"
					]
				}
			}
		},
		{
			"displayName": "Org I Ds",
			"name": "orgIDs",
			"type": "json",
			"default": "[\n  {\n    \"resourceFilters\": {\n      \"byLabel\": [\n        null\n      ],\n      \"byResourceKind\": [\n        null\n      ]\n    }\n  }\n]",
			"routing": {
				"send": {
					"property": "orgIDs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Export Template"
					]
				}
			}
		},
		{
			"displayName": "Resources",
			"name": "resources",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Export Template"
					]
				}
			}
		},
		{
			"displayName": "Stack ID",
			"name": "stackID",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "stackID",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Influx DB Templates"
					],
					"operation": [
						"Export Template"
					]
				}
			}
		},
];
