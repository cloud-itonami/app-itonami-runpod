import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerModelArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeParamsBillion: {
      displayName: 'ActiveParamsBillion';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    imageDigest: {
      displayName: 'ImageDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    modelAlias: {
      displayName: 'ModelAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantizationFormat: {
      displayName: 'QuantizationFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalParamsBillion: {
      displayName: 'TotalParamsBillion';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vramGb: {
      displayName: 'VramGb';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Registers a new Ollama model artifact with quantization metadata, VRAM footprint, and container image digest.
   */
  export interface Params {
    readonly activeParamsBillion?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly imageDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly modelAlias: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantizationFormat: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalParamsBillion: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vramGb?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Ollama model artifact with quantization metadata, VRAM footprint, and container image digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerModelArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerModelArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Ollama model artifact with quantization metadata, VRAM footprint, and container image digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [activeParamsBillion]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [imageDigest]
 * @param {ActionParam.PrimitiveType<"string">} modelAlias
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} quantizationFormat
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} totalParamsBillion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [vramGb]
 */
export interface registerModelArtifact extends ActionDefinition<registerModelArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerModelArtifact';
    description: 'Registers a new Ollama model artifact with quantization metadata, VRAM footprint, and container image digest.';
    displayName: 'Register Model Artifact';
    modifiedEntities: {
      OllamaModelArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: registerModelArtifact.ParamsDefinition;
    rid: 'ri.action.register-model-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-model-artifact';

    signatures: registerModelArtifact.Signatures;
  };
  apiName: 'registerModelArtifact';
  type: 'action';
  unsanitizedApiName: 'register-model-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerModelArtifact: registerModelArtifact = {
  apiName: 'registerModelArtifact',
  type: 'action',
  unsanitizedApiName: 'register-model-artifact',
  osdkMetadata: $osdkMetadata,
};
