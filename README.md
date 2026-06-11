# @n8n-dev/n8n-nodes-influxdata

![influxdata Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-influxdata.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-influxdata)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing influxdata API integrations by hand.**

Every time you connect n8n to influxdata, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to influxdata took 5 minutes, not half a day?**

This node gives you **30+ resources** out of the box: **Routes**, **Authorizations**, **Buckets**, **Checks**, **Dashboards**, and 25 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-influxdata
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-influxdata`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **influxdata API** → paste your API key
3. Drag the **influxdata** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Routes</b> (1 operations)</summary>

- Get List all top level routes

</details>

<details>
<summary><b>Authorizations</b> (5 operations)</summary>

- Get List all authorizations
- Post Create an authorization
- Delete an authorization
- Get Retrieve an authorization
- Patch Update an authorization to be active or inactive

</details>

<details>
<summary><b>Buckets</b> (15 operations)</summary>

- Get List all buckets
- Post Create a bucket
- Delete a bucket
- Get Retrieve a bucket
- Patch Update a bucket
- Get List all labels for a bucket
- Post Add a label to a bucket
- Delete a label from a bucket
- Get List all users with member privileges for a bucket
- Post Add a member to a bucket
- Delete Remove a member from a bucket
- Get List all owners of a bucket
- Post Add an owner to a bucket
- Delete Remove an owner from a bucket
- Get buckets in a source

</details>

<details>
<summary><b>Checks</b> (10 operations)</summary>

- Get List all checks
- Post Add new check
- Delete a check
- Get Retrieve a check
- Patch Update a check
- Put Update a check
- Get List all labels for a check
- Post Add a label to a check
- Delete label from a check
- Get Retrieve a check query

</details>

<details>
<summary><b>Dashboards</b> (20 operations)</summary>

- Get List all dashboards
- Post Create a dashboard
- Delete a dashboard
- Get Retrieve a Dashboard
- Patch Update a dashboard
- Post Create a dashboard cell
- Put Replace cells in a dashboard
- Delete a dashboard cell
- Patch Update the non positional information related to a cell
- Get Retrieve the view for a cell
- Patch Update the view for a cell
- Get List all labels for a dashboard
- Post Add a label to a dashboard
- Delete a label from a dashboard
- Get List all dashboard members
- Post Add a member to a dashboard
- Delete Remove a member from a dashboard
- Get List all dashboard owners
- Post Add an owner to a dashboard
- Delete Remove an owner from a dashboard

</details>

<details>
<summary><b>Cells</b> (6 operations)</summary>

- Post Create a dashboard cell
- Put Replace cells in a dashboard
- Delete a dashboard cell
- Patch Update the non positional information related to a cell
- Get Retrieve the view for a cell
- Patch Update the view for a cell

</details>

<details>
<summary><b>Views</b> (2 operations)</summary>

- Get Retrieve the view for a cell
- Patch Update the view for a cell

</details>

<details>
<summary><b>DBR Ps</b> (5 operations)</summary>

- Get List all database retention policy mappings
- Post Add a database retention policy mapping
- Delete a database retention policy
- Get Retrieve a database retention policy mapping
- Patch Update a database retention policy mapping

</details>

<details>
<summary><b>Delete</b> (1 operations)</summary>

- Post Delete time series data from InfluxDB

</details>

<details>
<summary><b>Templates</b> (8 operations)</summary>

- Get List all templates
- Post Create a template
- Delete a template
- Get Retrieve a template
- Put Update a template
- Get List all labels for a template
- Post Add a label to a template
- Delete a label from a template

</details>

<details>
<summary><b>Users</b> (9 operations)</summary>

- Get Return the feature flags for the currently authenticated user
- Get Retrieve the currently authenticated user
- Put Update a password
- Get List all users
- Post Create a user
- Delete a user
- Get Retrieve a user
- Patch Update a user
- Post Update a password

</details>

<details>
<summary><b>Health</b> (1 operations)</summary>

- Get the health of an instance

</details>

<details>
<summary><b>Labels</b> (5 operations)</summary>

- Get List all labels
- Post Create a label
- Delete a label
- Get Retrieve a label
- Patch Update a label

</details>

<details>
<summary><b>Notification Endpoints</b> (9 operations)</summary>

- Get List all notification endpoints
- Post Add a notification endpoint
- Delete a notification endpoint
- Get Retrieve a notification endpoint
- Patch Update a notification endpoint
- Put Update a notification endpoint
- Get List all labels for a notification endpoint
- Post Add a label to a notification endpoint
- Delete a label from a notification endpoint

</details>

<details>
<summary><b>Notification Rules</b> (9 operations)</summary>

- Get List all notification rules
- Post Add a notification rule
- Delete a notification rule
- Get Retrieve a notification rule
- Patch Update a notification rule
- Put Update a notification rule
- Get List all labels for a notification rule
- Post Add a label to a notification rule
- Delete label from a notification rule

</details>

<details>
<summary><b>Rules</b> (1 operations)</summary>

- Get Retrieve a notification rule query

</details>

<details>
<summary><b>Organizations</b> (14 operations)</summary>

- Get List all organizations
- Post Create an organization
- Delete an organization
- Get Retrieve an organization
- Patch Update an organization
- Get List all members of an organization
- Post Add a member to an organization
- Delete Remove a member from an organization
- Get List all owners of an organization
- Post Add an owner to an organization
- Delete Remove an owner from an organization
- Get List all secret keys for an organization
- Patch Update secrets in an organization
- Post Delete secrets from an organization

</details>

<details>
<summary><b>Secrets</b> (3 operations)</summary>

- Get List all secret keys for an organization
- Patch Update secrets in an organization
- Post Delete secrets from an organization

</details>

<details>
<summary><b>Query</b> (5 operations)</summary>

- Post Query InfluxDB
- Post Analyze an InfluxQL or Flux query
- Post Generate an Abstract Syntax Tree AST from a query
- Get Retrieve query suggestions
- Get Retrieve query suggestions for a branching suggestion

</details>

<details>
<summary><b>Ready</b> (1 operations)</summary>

- Get the readiness of an instance at startup

</details>

<details>
<summary><b>Scraper Targets</b> (14 operations)</summary>

- Get List all scraper targets
- Post Create a scraper target
- Delete a scraper target
- Get Retrieve a scraper target
- Patch Update a scraper target
- Get List all labels for a scraper target
- Post Add a label to a scraper target
- Delete a label from a scraper target
- Get List all users with member privileges for a scraper target
- Post Add a member to a scraper target
- Delete Remove a member from a scraper target
- Get List all owners of a scraper target
- Post Add an owner to a scraper target
- Delete Remove an owner from a scraper target

</details>

<details>
<summary><b>Setup</b> (2 operations)</summary>

- Get Check if database has default user org bucket
- Post Set up initial user org and bucket

</details>

<details>
<summary><b>Sources</b> (7 operations)</summary>

- Get List all sources
- Post Create a source
- Delete a source
- Get Retrieve a source
- Patch Update a Source
- Get buckets in a source
- Get the health of a source

</details>

<details>
<summary><b>Influx DB Templates</b> (8 operations)</summary>

- Get List all installed InfluxDB templates
- Post Create a new stack
- Delete a stack and associated resources
- Get Retrieve a stack
- Patch Update an InfluxDB Stack
- Post Uninstall an InfluxDB Stack
- Post Apply or dry run an InfluxDB Template
- Post Export a new Influx Template

</details>

<details>
<summary><b>Tasks</b> (21 operations)</summary>

- Get List all tasks
- Post Create a new task
- Delete a task
- Get Retrieve a task
- Patch Update a task
- Get List all labels for a task
- Post Add a label to a task
- Delete a label from a task
- Get Retrieve all logs for a task
- Get List all task members
- Post Add a member to a task
- Delete Remove a member from a task
- Get List all owners of a task
- Post Add an owner to a task
- Delete Remove an owner from a task
- Get List runs for a task
- Post Manually start a task run overriding the current schedule
- Delete Cancel a running task
- Get Retrieve a single run for a task
- Get Retrieve all logs for a run
- Post Retry a task run

</details>

<details>
<summary><b>Telegraf Plugins</b> (1 operations)</summary>

- Get List all Telegraf plugins

</details>

<details>
<summary><b>Telegrafs</b> (14 operations)</summary>

- Get List all Telegraf configurations
- Post Create a Telegraf configuration
- Delete a Telegraf configuration
- Get Retrieve a Telegraf configuration
- Put Update a Telegraf configuration
- Get List all labels for a Telegraf config
- Post Add a label to a Telegraf config
- Delete a label from a Telegraf config
- Get List all users with member privileges for a Telegraf config
- Post Add a member to a Telegraf config
- Delete Remove a member from a Telegraf config
- Get List all owners of a Telegraf configuration
- Post Add an owner to a Telegraf configuration
- Delete Remove an owner from a Telegraf config

</details>

<details>
<summary><b>Variables</b> (9 operations)</summary>

- Get List all variables
- Post Create a variable
- Delete a variable
- Get Retrieve a variable
- Patch Update a variable
- Put Replace a variable
- Get List all labels for a variable
- Post Add a label to a variable
- Delete a label from a variable

</details>

<details>
<summary><b>Write</b> (1 operations)</summary>

- Post Write time series data into InfluxDB

</details>

<details>
<summary><b>Default</b> (2 operations)</summary>

- Post Exchange basic auth credentials for session
- Post Expire the current session

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from influxdata docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official influxdata OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **influxdata** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the influxdata API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
