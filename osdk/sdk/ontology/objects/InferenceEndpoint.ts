import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OllamaModelArtifact } from './OllamaModelArtifact.js';
import type { GatewayWorkerRoute } from './GatewayWorkerRoute.js';
import type { InferenceRequestLog } from './InferenceRequestLog.js';
import type { EndpointProvisioningRecord } from './EndpointProvisioningRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace InferenceEndpoint {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'idleTimeoutSeconds'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'runpodEndpointId'
    | 'scalerType'
    | 'templateId'
    | 'updatedAt'
    | 'validationDigest'
    | 'workersMax'
    | 'workersMin';

  export interface Links {
    readonly provisioningRecord: $SingleLinkAccessor<EndpointProvisioningRecord>;
    readonly requestLogs: InferenceRequestLog.ObjectSet;
    readonly routingRoute: $SingleLinkAccessor<GatewayWorkerRoute>;
    readonly servedEndpoints: OllamaModelArtifact.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdleTimeoutSeconds'
     */
    readonly idleTimeoutSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunpodEndpointId'
     */
    readonly runpodEndpointId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScalerType'
     */
    readonly scalerType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemplateId'
     */
    readonly templateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkersMax'
     */
    readonly workersMax: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkersMin'
     */
    readonly workersMin: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<InferenceEndpoint, InferenceEndpoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InferenceEndpoint.Props = keyof InferenceEndpoint.Props,
  > = $Osdk.Instance<InferenceEndpoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InferenceEndpoint.Props = keyof InferenceEndpoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InferenceEndpoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InferenceEndpoint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InferenceEndpoint.ObjectSet;
    props: InferenceEndpoint.Props;
    linksType: InferenceEndpoint.Links;
    strictProps: InferenceEndpoint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InferenceEndpoint';
    description: 'A RunPod serverless GPU inference endpoint with scaler configuration and worker pool bounds.';
    displayName: 'Inference Endpoint';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      provisioningRecord: $ObjectMetadata.Link<EndpointProvisioningRecord, false>;
      requestLogs: $ObjectMetadata.Link<InferenceRequestLog, true>;
      routingRoute: $ObjectMetadata.Link<GatewayWorkerRoute, false>;
      servedEndpoints: $ObjectMetadata.Link<OllamaModelArtifact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdleTimeoutSeconds'
       */
      idleTimeoutSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunpodEndpointId'
       */
      runpodEndpointId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScalerType'
       */
      scalerType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemplateId'
       */
      templateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkersMax'
       */
      workersMax: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkersMin'
       */
      workersMin: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.InferenceEndpoint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InferenceEndpoint = {
  type: 'object',
  apiName: 'InferenceEndpoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InferenceEndpoint',
  },
} satisfies InferenceEndpoint & { internalDoNotUseMetadata: { rid: string } } as InferenceEndpoint;
