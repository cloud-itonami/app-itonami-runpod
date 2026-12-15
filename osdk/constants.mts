export const REPO_FULL_NAME = "cloud-itonami/app-itonami-runpod" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-runpod-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.runpodinferencegateway" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRunpod" as const;
export const ONTOLOGY_DISPLAY_NAME = "RunPod Serverless Inference Gateway" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing RunPod serverless GPU inference endpoints, Ollama model artifacts, and Cloudflare Worker gateway routing for the Itonami LLM platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/runpod-inference-gateway-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InferenceEndpoint": "entityId",
  "OllamaModelArtifact": "entityId",
  "GatewayWorkerRoute": "entityId",
  "InferenceRequestLog": "entityId",
  "EndpointProvisioningRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-inference-endpoint": {
    "objectType": "InferenceEndpoint",
    "primaryKey": "entityId"
  },
  "register-model-artifact": {
    "objectType": "OllamaModelArtifact",
    "primaryKey": "entityId"
  },
  "deploy-gateway-worker-route": {
    "objectType": "GatewayWorkerRoute",
    "primaryKey": "entityId"
  },
  "deactivate-endpoint": {
    "objectType": "InferenceEndpoint",
    "primaryKey": "entityId"
  },
  "record-inference-request": {
    "objectType": "InferenceRequestLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
