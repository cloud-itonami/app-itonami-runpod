export const REPO_FULL_NAME = "cloud-itonami/app-itonami-runpod" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-runpod-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.runpodinferencegateway" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRunpod" as const;
export const ONTOLOGY_DISPLAY_NAME = "RunPod Inference Gateway Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for RunPod serverless GPU inference gateway operations covering Ollama model artifacts, inference endpoints, gateway worker routes, and inference request telemetry." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "runpodInferenceGatewayToRepositoryAnchor",
    "fromObject": "OllamaModelArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "runpodInferenceGatewayToCanonicalParent",
    "fromObject": "OllamaModelArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/runpod-inference-gateway-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OllamaModelArtifact": "entityId",
  "InferenceEndpoint": "entityId",
  "GatewayWorkerRoute": "entityId",
  "InferenceRequestLog": "entityId",
  "EndpointProvisioningRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-model-artifact": {
    "objectType": "OllamaModelArtifact",
    "primaryKey": "entityId"
  },
  "provision-inference-endpoint": {
    "objectType": "InferenceEndpoint",
    "primaryKey": "entityId"
  },
  "deploy-gateway-worker-route": {
    "objectType": "GatewayWorkerRoute",
    "primaryKey": "entityId"
  },
  "record-inference-request": {
    "objectType": "InferenceRequestLog",
    "primaryKey": "entityId"
  },
  "deactivate-endpoint": {
    "objectType": "InferenceEndpoint",
    "primaryKey": "entityId"
  },
  "validate-provisioning-digest": {
    "objectType": "EndpointProvisioningRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
