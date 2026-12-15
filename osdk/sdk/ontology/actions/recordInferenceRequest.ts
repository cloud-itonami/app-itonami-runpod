import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordInferenceRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    inputTokenCount: {
      displayName: 'InputTokenCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    modelAliasUsed: {
      displayName: 'ModelAliasUsed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputTokenCount: {
      displayName: 'OutputTokenCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    requestId: {
      displayName: 'RequestId';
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
    workerColdStart: {
      displayName: 'WorkerColdStart';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Logs a completed inference request with token counts, latency, and cold-start status for observability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputTokenCount: ActionParam.PrimitiveType<'integer'>;

    readonly latencyMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly modelAliasUsed: ActionParam.PrimitiveType<'string'>;

    readonly outputTokenCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerColdStart?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed inference request with token counts, latency, and cold-start status for observability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordInferenceRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordInferenceRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed inference request with token counts, latency, and cold-start status for observability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} inputTokenCount
 * @param {ActionParam.PrimitiveType<"integer">} [latencyMs]
 * @param {ActionParam.PrimitiveType<"string">} modelAliasUsed
 * @param {ActionParam.PrimitiveType<"integer">} [outputTokenCount]
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [workerColdStart]
 */
export interface recordInferenceRequest extends ActionDefinition<recordInferenceRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordInferenceRequest';
    description: 'Logs a completed inference request with token counts, latency, and cold-start status for observability.';
    displayName: 'Record Inference Request';
    modifiedEntities: {
      InferenceRequestLog: {
        created: true;
        modified: false;
      };
    };
    parameters: recordInferenceRequest.ParamsDefinition;
    rid: 'ri.action.record-inference-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-inference-request';

    signatures: recordInferenceRequest.Signatures;
  };
  apiName: 'recordInferenceRequest';
  type: 'action';
  unsanitizedApiName: 'record-inference-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordInferenceRequest: recordInferenceRequest = {
  apiName: 'recordInferenceRequest',
  type: 'action',
  unsanitizedApiName: 'record-inference-request',
  osdkMetadata: $osdkMetadata,
};
