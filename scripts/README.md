# Azure Monitor setup

[setup-monitoring.sh](setup-monitoring.sh) deploys the [monitoring template](../infra/monitoring.bicep) to an existing resource group. It creates a dashboard and alert rules for request failures, slow responses and function errors.

Set these environment variables explicitly to override the development defaults.

| Variable | Value |
| --- | --- |
| `RESOURCE_GROUP` | Resource group containing the application |
| `APP_INSIGHTS_NAME` | Existing Application Insights resource name |
| `FUNCTION_APP_NAME` | Existing Azure Function App name |
| `ALERT_EMAIL` | Optional address for notifications. Leave empty to skip email action group creation. |

Check the active subscription with `az account show` before running `bash scripts/setup-monitoring.sh` from the repository root. The script applies changes immediately and prints the configured email address to the terminal.

After deployment, list the metric alerts with `az monitor metrics alert list --resource-group "$RESOURCE_GROUP" --output table`.
