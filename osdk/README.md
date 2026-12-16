<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-runpod — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-runpod-v1`
- **Display Name**: RunPod Inference Gateway Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `runpodInferenceGatewayToRepositoryAnchor` -> `gov.RepositoryAnchor`, `runpodInferenceGatewayToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `OllamaModelArtifact` (PK: `entityId`) — A registered Ollama model artifact with quantization metadata, VRAM footprint, and container image digest binding.
- `InferenceEndpoint` (PK: `entityId`) — A RunPod serverless GPU inference endpoint with scaler configuration and worker pool bounds.
- `GatewayWorkerRoute` (PK: `entityId`) — A Cloudflare Worker route binding that proxies inference requests to the RunPod endpoint.
- `InferenceRequestLog` (PK: `entityId`) — An individual inference request record captured by the gateway for observability and audit.
- `EndpointProvisioningRecord` (PK: `entityId`) — An audit record of endpoint provisioning lifecycle events including validation digest binding.
