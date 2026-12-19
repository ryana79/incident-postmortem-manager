# Kubernetes API deployment

The [Kustomize configuration](kustomization.yaml) groups the API workload, configuration, Service and Ingress in the `postmortem` namespace. The Service forwards requests to port 7071. The Deployment starts with two replicas and includes a horizontal autoscaler that uses CPU and memory metrics.

## Review the manifests locally

From the repository root, run `kubectl kustomize k8s/` to render the manifests without applying them. The output includes the Secret, so keep it out of shared logs.

Before deploying to a cluster:

- Replace the literal `${ACR_NAME}` in [deployment.yaml](deployment.yaml) with the registry name and select a published image tag. Kustomize does not expand shell variables automatically.
- Check the example hostname and TLS configuration in [ingress.yaml](ingress.yaml).
- Supply the values for `postmortem-secrets` through your deployment environment. Keep credentials out of version control.
- Confirm the cluster provides resource metrics for the autoscaler and that the probes can reach `/api/incidents`.
