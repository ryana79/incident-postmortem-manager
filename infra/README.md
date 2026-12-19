# Azure infrastructure

The API can run on Azure Functions or in a Kubernetes cluster. Choose the deployment path before provisioning resources.

| Entry point | What it defines |
| --- | --- |
| [main.bicep](main.bicep) | Function App, hosting plan, storage, Application Insights and a Cosmos DB container for incidents |
| [terraform/main.tf](terraform/main.tf) | An alternative Terraform deployment of the serverless stack, including a static web app and Log Analytics |
| [aks.bicep](aks.bicep) | AKS cluster, container registry, registry pull permissions and Log Analytics |
| [monitoring.bicep](monitoring.bicep) | Dashboard and alerts for an existing Function App and Application Insights resource |

Use one infrastructure tool to manage each resource. The Bicep and Terraform configurations overlap, and Terraform tracks its own state.

For the cluster deployment, review the [Kubernetes manifests](../k8s/README.md) before deploying the API. For Azure Functions, see the [monitoring setup](../scripts/README.md) for the resource names and alert settings.
