import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-runpod under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objInferenceEndpoint = defineObject({
  apiName: "InferenceEndpoint",
  displayName: "RunPod Inference Endpoint",
  pluralDisplayName: "RunPod Inference Endpoints",
  description: "A RunPod serverless GPU endpoint that serves LLM inference requests via the Ollama engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointId: str(),
    templateId: str(),
    workersMin: int(),
    workersMax: int(),
    idleTimeoutSeconds: int(),
    scalerType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOllamaModelArtifact = defineObject({
  apiName: "OllamaModelArtifact",
  displayName: "Ollama Model Artifact",
  pluralDisplayName: "Ollama Model Artifacts",
  description: "A quantized LLM model artifact hosted on the inference endpoint via Ollama.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelTag: str(),
    quantizationFormat: str(),
    totalParamsBillion: dbl(),
    activeParamsBillion: dbl(),
    vramGb: dbl(),
    imageDigest: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGatewayWorkerRoute = defineObject({
  apiName: "GatewayWorkerRoute",
  displayName: "Cloudflare Worker Gateway Route",
  pluralDisplayName: "Cloudflare Worker Gateway Routes",
  description: "A Cloudflare Worker route definition that proxies requests to the inference endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePattern: str(),
    workerVersion: str(),
    workerVersionId: str(),
    isCanonicalGateway: bool(),
    murakumoRouteEnabled: bool(),
    murakumoPassThrough: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceRequestLog = defineObject({
  apiName: "InferenceRequestLog",
  displayName: "Inference Request Log",
  pluralDisplayName: "Inference Request Logs",
  description: "A log entry capturing a single LLM inference request routed through the gateway.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestId: str(),
    modelAliasUsed: str(),
    inputTokenCount: int(),
    outputTokenCount: int(),
    latencyMs: int(),
    workerColdStart: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEndpointProvisioningRecord = defineObject({
  apiName: "EndpointProvisioningRecord",
  displayName: "Endpoint Provisioning Record",
  pluralDisplayName: "Endpoint Provisioning Records",
  description: "A record tracking the lifecycle of endpoint provisioning from template to active state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisioningState: str(),
    buildDurationSeconds: int(),
    gpuPriAssigned: bool(),
    dockerfileDigest: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostsModelArtifact = defineLink({
  apiName: "hostsModelArtifact",
  one: {
    object: objInferenceEndpoint,
    metadata: {
      apiName: "hostedModels",
      displayName: "hostedModels",
      pluralDisplayName: "hostedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOllamaModelArtifact,
    metadata: {
      apiName: "hostingEndpoint",
      displayName: "hostingEndpoint",
      pluralDisplayName: "hostingEndpoint",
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
      apiName: "targetEndpoints",
      displayName: "targetEndpoints",
      pluralDisplayName: "targetEndpoints",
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

export const linkLogsInferenceRequest = defineLink({
  apiName: "logsInferenceRequest",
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

export const linkServesModelViaRoute = defineLink({
  apiName: "servesModelViaRoute",
  one: {
    object: objGatewayWorkerRoute,
    metadata: {
      apiName: "servedModels",
      displayName: "servedModels",
      pluralDisplayName: "servedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOllamaModelArtifact,
    metadata: {
      apiName: "servingRoute",
      displayName: "servingRoute",
      pluralDisplayName: "servingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionInferenceEndpoint = defineCreateObjectAction({
  objectType: objInferenceEndpoint,
  apiName: "provision-inference-endpoint",
  displayName: "Provision Inference Endpoint",
  description: "Creates and provisions a new RunPod serverless inference endpoint from a template, assigning GPU resources and configuring auto-scaling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointId: reqStr(),
    templateId: reqStr(),
    workersMin: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterModelArtifact = defineCreateObjectAction({
  objectType: objOllamaModelArtifact,
  apiName: "register-model-artifact",
  displayName: "Register Model Artifact",
  description: "Registers a quantized Ollama model artifact with metadata including parameter counts, VRAM usage, and public aliases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelTag: reqStr(),
    quantizationFormat: reqStr(),
    totalParamsBillion: reqDbl(),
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
  description: "Deploys a new version of the Cloudflare Worker gateway route, updating version metadata and route patterns.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePattern: reqStr(),
    workerVersion: reqStr(),
    workerVersionId: reqStr(),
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
  displayName: "Deactivate Inference Endpoint",
  description: "Sets the inference endpoint to inactive state, draining existing workers and preventing new requests from being routed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointId: reqStr(),
    templateId: reqStr(),
    workersMin: reqInt(),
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
  description: "Logs a completed inference request with token counts, latency, and cold-start status for observability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestId: reqStr(),
    modelAliasUsed: reqStr(),
    inputTokenCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
