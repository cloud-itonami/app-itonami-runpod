import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InferenceEndpoint } from './InferenceEndpoint.js';
import type { GatewayWorkerRoute } from './GatewayWorkerRoute.js';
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

export namespace OllamaModelArtifact {
  export type PropertyKeys =
    | 'activeParamsBillion'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'imageDigest'
    | 'modelTag'
    | 'quantizationFormat'
    | 'totalParamsBillion'
    | 'updatedAt'
    | 'validationDigest'
    | 'vramGb';

  export interface Links {
    readonly hostingEndpoint: $SingleLinkAccessor<InferenceEndpoint>;
    readonly servingRoute: $SingleLinkAccessor<GatewayWorkerRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveParamsBillion'
     */
    readonly activeParamsBillion: $PropType['double'] | undefined;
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
     *   display name: 'ImageDigest'
     */
    readonly imageDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelTag'
     */
    readonly modelTag: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantizationFormat'
     */
    readonly quantizationFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalParamsBillion'
     */
    readonly totalParamsBillion: $PropType['double'] | undefined;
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
     *   display name: 'VramGb'
     */
    readonly vramGb: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OllamaModelArtifact, OllamaModelArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OllamaModelArtifact.Props = keyof OllamaModelArtifact.Props,
  > = $Osdk.Instance<OllamaModelArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OllamaModelArtifact.Props = keyof OllamaModelArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OllamaModelArtifact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OllamaModelArtifact';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OllamaModelArtifact.ObjectSet;
    props: OllamaModelArtifact.Props;
    linksType: OllamaModelArtifact.Links;
    strictProps: OllamaModelArtifact.StrictProps;
    requiredProps: 'entityId';
    apiName: 'OllamaModelArtifact';
    description: 'A quantized LLM model artifact hosted on the inference endpoint via Ollama.';
    displayName: 'Ollama Model Artifact';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      hostingEndpoint: $ObjectMetadata.Link<InferenceEndpoint, false>;
      servingRoute: $ObjectMetadata.Link<GatewayWorkerRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveParamsBillion'
       */
      activeParamsBillion: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ImageDigest'
       */
      imageDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelTag'
       */
      modelTag: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantizationFormat'
       */
      quantizationFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalParamsBillion'
       */
      totalParamsBillion: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'VramGb'
       */
      vramGb: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.OllamaModelArtifact';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const OllamaModelArtifact = {
  type: 'object',
  apiName: 'OllamaModelArtifact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OllamaModelArtifact',
  },
} satisfies OllamaModelArtifact & { internalDoNotUseMetadata: { rid: string } } as OllamaModelArtifact;
