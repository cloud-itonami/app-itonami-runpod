import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOllamaModelArtifact = defineObject({
  apiName: "OllamaModelArtifact",
  displayName: "Ollama Model Artifact",
  pluralDisplayName: "Ollama Model Artifacts",
  description: "A registered Ollama model artifact with quantization metadata, VRAM footprint, and container image digest binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelAlias: str(),
    quantizationFormat: str(),
    totalParamsBillion: dbl(),
    activeParamsBillion: dbl(),
    vramGb: dbl(),
    imageDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceEndpoint = defineObject({
  apiName: "InferenceEndpoint",
  displayName: "Inference Endpoint",
  pluralDisplayName: "Inference Endpoints",
  description: "A RunPod serverless GPU inference endpoint with scaler configuration and worker pool bounds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runpodEndpointId: str(),
    templateId: str(),
    scalerType: str(),
    workersMin: int(),
    workersMax: int(),
    idleTimeoutSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGatewayWorkerRoute = defineObject({
  apiName: "GatewayWorkerRoute",
  displayName: "Gateway Worker Route",
  pluralDisplayName: "Gateway Worker Routes",
  description: "A Cloudflare Worker route binding that proxies inference requests to the RunPod endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePattern: str(),
    workerVersion: str(),
    deployedVersionId: str(),
    passThroughEnabled: bool(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceRequestLog = defineObject({
  apiName: "InferenceRequestLog",
  displayName: "Inference Request Log",
  pluralDisplayName: "Inference Request Logs",
  description: "An individual inference request record captured by the gateway for observability and audit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestId: str(),
    modelAliasUsed: str(),
    latencyMs: dbl(),
    tokenCount: int(),
    success: bool(),
    recordedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEndpointProvisioningRecord = defineObject({
  apiName: "EndpointProvisioningRecord",
  displayName: "Endpoint Provisioning Record",
  pluralDisplayName: "Endpoint Provisioning Records",
  description: "An audit record of endpoint provisioning lifecycle events including validation digest binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisioningStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServesModelArtifact = defineLink({
  apiName: "servesModelArtifact",
  one: {
    object: objInferenceEndpoint,
    metadata: {
      apiName: "servedEndpoints",
      displayName: "servedEndpoints",
      pluralDisplayName: "servedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOllamaModelArtifact,
    metadata: {
      apiName: "servingEndpoint",
      displayName: "servingEndpoint",
      pluralDisplayName: "servingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutesToEndpoint = defineLink({
  apiName: "routesToEndpoint",
  one: {
    object: objGatewayWorkerRoute,
    metadata: {
      apiName: "routedEndpoints",
      displayName: "routedEndpoints",
      pluralDisplayName: "routedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceEndpoint,
    metadata: {
      apiName: "routingRoute",
      displayName: "routingRoute",
      pluralDisplayName: "routingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLogsRequest = defineLink({
  apiName: "logsRequest",
  one: {
    object: objInferenceEndpoint,
    metadata: {
      apiName: "requestLogs",
      displayName: "requestLogs",
      pluralDisplayName: "requestLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceRequestLog,
    metadata: {
      apiName: "loggedEndpoint",
      displayName: "loggedEndpoint",
      pluralDisplayName: "loggedEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvisionsEndpoint = defineLink({
  apiName: "provisionsEndpoint",
  one: {
    object: objEndpointProvisioningRecord,
    metadata: {
      apiName: "provisionedEndpoints",
      displayName: "provisionedEndpoints",
      pluralDisplayName: "provisionedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceEndpoint,
    metadata: {
      apiName: "provisioningRecord",
      displayName: "provisioningRecord",
      pluralDisplayName: "provisioningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesModel = defineLink({
  apiName: "referencesModel",
  one: {
    object: objInferenceRequestLog,
    metadata: {
      apiName: "referencingLogs",
      displayName: "referencingLogs",
      pluralDisplayName: "referencingLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOllamaModelArtifact,
    metadata: {
      apiName: "referencedModel",
      displayName: "referencedModel",
      pluralDisplayName: "referencedModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "runpodInferenceGatewayToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "runpodInferenceGatewayGovernedRecords",
      displayName: "runpodInferenceGatewayGovernedRecords",
      pluralDisplayName: "runpodInferenceGatewayGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOllamaModelArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "runpodInferenceGatewayToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "runpodInferenceGatewayDomainItems",
      displayName: "runpodInferenceGatewayDomainItems",
      pluralDisplayName: "runpodInferenceGatewayDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOllamaModelArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterModelArtifact = defineCreateObjectAction({
  objectType: objOllamaModelArtifact,
  apiName: "register-model-artifact",
  displayName: "Register Model Artifact",
  description: "Registers a new Ollama model artifact with quantization metadata, VRAM footprint, and container image digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelAlias: reqStr(),
    quantizationFormat: reqStr(),
    totalParamsBillion: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionInferenceEndpoint = defineCreateObjectAction({
  objectType: objInferenceEndpoint,
  apiName: "provision-inference-endpoint",
  displayName: "Provision Inference Endpoint",
  description: "Provisions a new RunPod serverless GPU endpoint with scaler configuration and worker pool bounds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runpodEndpointId: reqStr(),
    templateId: reqStr(),
    scalerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployGatewayWorkerRoute = defineCreateObjectAction({
  objectType: objGatewayWorkerRoute,
  apiName: "deploy-gateway-worker-route",
  displayName: "Deploy Gateway Worker Route",
  description: "Deploys a Cloudflare Worker route binding that proxies inference requests to the target endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePattern: reqStr(),
    workerVersion: reqStr(),
    deployedVersionId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInferenceRequest = defineCreateObjectAction({
  objectType: objInferenceRequestLog,
  apiName: "record-inference-request",
  displayName: "Record Inference Request",
  description: "Records an inference request log entry with latency, token count, and success status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestId: reqStr(),
    modelAliasUsed: reqStr(),
    latencyMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateEndpoint = defineCreateObjectAction({
  objectType: objInferenceEndpoint,
  apiName: "deactivate-endpoint",
  displayName: "Deactivate Endpoint",
  description: "Deactivates an inference endpoint by setting workers to zero and blocking new requests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runpodEndpointId: reqStr(),
    templateId: reqStr(),
    scalerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateProvisioningDigest = defineCreateObjectAction({
  objectType: objEndpointProvisioningRecord,
  apiName: "validate-provisioning-digest",
  displayName: "Validate Provisioning Digest",
  description: "Validates the SHA-256 provisioning digest to bind VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    provisioningStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
