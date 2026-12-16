import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    idleTimeoutSeconds: {
      displayName: 'IdleTimeoutSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runpodEndpointId: {
      displayName: 'RunpodEndpointId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scalerType: {
      displayName: 'ScalerType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    templateId: {
      displayName: 'TemplateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    workersMax: {
      displayName: 'WorkersMax';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    workersMin: {
      displayName: 'WorkersMin';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Deactivates an inference endpoint by setting workers to zero and blocking new requests.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly idleTimeoutSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runpodEndpointId: ActionParam.PrimitiveType<'string'>;

    readonly scalerType: ActionParam.PrimitiveType<'string'>;

    readonly templateId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workersMax?: ActionParam.PrimitiveType<'integer'> | null;

    readonly workersMin?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates an inference endpoint by setting workers to zero and blocking new requests.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivates an inference endpoint by setting workers to zero and blocking new requests.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [idleTimeoutSeconds]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} runpodEndpointId
 * @param {ActionParam.PrimitiveType<"string">} scalerType
 * @param {ActionParam.PrimitiveType<"string">} templateId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [workersMax]
 * @param {ActionParam.PrimitiveType<"integer">} [workersMin]
 */
export interface deactivateEndpoint extends ActionDefinition<deactivateEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateEndpoint';
    description: 'Deactivates an inference endpoint by setting workers to zero and blocking new requests.';
    displayName: 'Deactivate Endpoint';
    modifiedEntities: {
      InferenceEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateEndpoint.ParamsDefinition;
    rid: 'ri.action.deactivate-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-endpoint';

    signatures: deactivateEndpoint.Signatures;
  };
  apiName: 'deactivateEndpoint';
  type: 'action';
  unsanitizedApiName: 'deactivate-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateEndpoint: deactivateEndpoint = {
  apiName: 'deactivateEndpoint',
  type: 'action',
  unsanitizedApiName: 'deactivate-endpoint',
  osdkMetadata: $osdkMetadata,
};
