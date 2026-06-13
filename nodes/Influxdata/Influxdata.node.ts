import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { routesDescription } from './resources/routes';
import { authorizationsDescription } from './resources/authorizations';
import { bucketsDescription } from './resources/buckets';
import { checksDescription } from './resources/checks';
import { dashboardsDescription } from './resources/dashboards';
import { cellsDescription } from './resources/cells';
import { viewsDescription } from './resources/views';
import { dbrPsDescription } from './resources/dbr-ps';
import { deleteDescription } from './resources/delete';
import { templatesDescription } from './resources/templates';
import { usersDescription } from './resources/users';
import { healthDescription } from './resources/health';
import { labelsDescription } from './resources/labels';
import { notificationEndpointsDescription } from './resources/notification-endpoints';
import { notificationRulesDescription } from './resources/notification-rules';
import { rulesDescription } from './resources/rules';
import { organizationsDescription } from './resources/organizations';
import { secretsDescription } from './resources/secrets';
import { queryDescription } from './resources/query';
import { readyDescription } from './resources/ready';
import { scraperTargetsDescription } from './resources/scraper-targets';
import { setupDescription } from './resources/setup';
import { sourcesDescription } from './resources/sources';
import { influxDbTemplatesDescription } from './resources/influx-db-templates';
import { tasksDescription } from './resources/tasks';
import { telegrafPluginsDescription } from './resources/telegraf-plugins';
import { telegrafsDescription } from './resources/telegrafs';
import { variablesDescription } from './resources/variables';
import { writeDescription } from './resources/write';
import { defaultDescription } from './resources/default';

export class Influxdata implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Influxdata',
                name: 'N8nDevInfluxdata',
                icon: { light: 'file:./influxdata.png', dark: 'file:./influxdata.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Authentication',
                defaults: { name: 'Influxdata' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevInfluxdataApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Routes",
					"value": "Routes",
					"description": ""
				},
				{
					"name": "Authorizations",
					"value": "Authorizations",
					"description": ""
				},
				{
					"name": "Buckets",
					"value": "Buckets",
					"description": ""
				},
				{
					"name": "Checks",
					"value": "Checks",
					"description": ""
				},
				{
					"name": "Dashboards",
					"value": "Dashboards",
					"description": ""
				},
				{
					"name": "Cells",
					"value": "Cells",
					"description": ""
				},
				{
					"name": "Views",
					"value": "Views",
					"description": ""
				},
				{
					"name": "DBR Ps",
					"value": "DBR Ps",
					"description": ""
				},
				{
					"name": "Delete",
					"value": "Delete",
					"description": ""
				},
				{
					"name": "Templates",
					"value": "Templates",
					"description": ""
				},
				{
					"name": "Users",
					"value": "Users",
					"description": ""
				},
				{
					"name": "Health",
					"value": "Health",
					"description": ""
				},
				{
					"name": "Labels",
					"value": "Labels",
					"description": ""
				},
				{
					"name": "Notification Endpoints",
					"value": "Notification Endpoints",
					"description": ""
				},
				{
					"name": "Notification Rules",
					"value": "Notification Rules",
					"description": ""
				},
				{
					"name": "Rules",
					"value": "Rules",
					"description": ""
				},
				{
					"name": "Organizations",
					"value": "Organizations",
					"description": ""
				},
				{
					"name": "Secrets",
					"value": "Secrets",
					"description": ""
				},
				{
					"name": "Query",
					"value": "Query",
					"description": ""
				},
				{
					"name": "Ready",
					"value": "Ready",
					"description": ""
				},
				{
					"name": "Scraper Targets",
					"value": "Scraper Targets",
					"description": ""
				},
				{
					"name": "Setup",
					"value": "Setup",
					"description": ""
				},
				{
					"name": "Sources",
					"value": "Sources",
					"description": ""
				},
				{
					"name": "Influx DB Templates",
					"value": "Influx DB Templates",
					"description": ""
				},
				{
					"name": "Tasks",
					"value": "Tasks",
					"description": ""
				},
				{
					"name": "Telegraf Plugins",
					"value": "Telegraf Plugins",
					"description": ""
				},
				{
					"name": "Telegrafs",
					"value": "Telegrafs",
					"description": ""
				},
				{
					"name": "Variables",
					"value": "Variables",
					"description": ""
				},
				{
					"name": "Write",
					"value": "Write",
					"description": ""
				},
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...routesDescription,
		...authorizationsDescription,
		...bucketsDescription,
		...checksDescription,
		...dashboardsDescription,
		...cellsDescription,
		...viewsDescription,
		...dbrPsDescription,
		...deleteDescription,
		...templatesDescription,
		...usersDescription,
		...healthDescription,
		...labelsDescription,
		...notificationEndpointsDescription,
		...notificationRulesDescription,
		...rulesDescription,
		...organizationsDescription,
		...secretsDescription,
		...queryDescription,
		...readyDescription,
		...scraperTargetsDescription,
		...setupDescription,
		...sourcesDescription,
		...influxDbTemplatesDescription,
		...tasksDescription,
		...telegrafPluginsDescription,
		...telegrafsDescription,
		...variablesDescription,
		...writeDescription,
		...defaultDescription
                ],
        };
}
