import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeProvisioningTask {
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
    finishedTimestamp: {
      displayName: 'FinishedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    startedTimestamp: {
      displayName: 'StartedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskType: {
      displayName: 'TaskType';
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
  };

  /**
   * Marks a provisioning task as completed, records the finish timestamp, and advances the parent service order.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finishedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly startedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a provisioning task as completed, records the finish timestamp, and advances the parent service order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeProvisioningTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeProvisioningTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a provisioning task as completed, records the finish timestamp, and advances the parent service order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [finishedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeProvisioningTask extends ActionDefinition<completeProvisioningTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeProvisioningTask';
    description: 'Marks a provisioning task as completed, records the finish timestamp, and advances the parent service order.';
    displayName: 'Complete Provisioning Task';
    modifiedEntities: {
      ProvisioningTask: {
        created: true;
        modified: false;
      };
    };
    parameters: completeProvisioningTask.ParamsDefinition;
    rid: 'ri.action.complete-provisioning-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-provisioning-task';

    signatures: completeProvisioningTask.Signatures;
  };
  apiName: 'completeProvisioningTask';
  type: 'action';
  unsanitizedApiName: 'complete-provisioning-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeProvisioningTask: completeProvisioningTask = {
  apiName: 'completeProvisioningTask',
  type: 'action',
  unsanitizedApiName: 'complete-provisioning-task',
  osdkMetadata: $osdkMetadata,
};
