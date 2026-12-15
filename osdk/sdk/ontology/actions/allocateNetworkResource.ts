import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateNetworkResource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedUnits: {
      displayName: 'AllocatedUnits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    capacityUnits: {
      displayName: 'CapacityUnits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    commissionedTimestamp: {
      displayName: 'CommissionedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    locationCode: {
      displayName: 'LocationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resourceType: {
      displayName: 'ResourceType';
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
   * Reserves capacity on a network resource for a pending service order, updating allocation counts.
   */
  export interface Params {
    readonly allocatedUnits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly capacityUnits: ActionParam.PrimitiveType<'integer'>;

    readonly commissionedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly locationCode: ActionParam.PrimitiveType<'string'>;

    readonly resourceType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reserves capacity on a network resource for a pending service order, updating allocation counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateNetworkResource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateNetworkResource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reserves capacity on a network resource for a pending service order, updating allocation counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [allocatedUnits]
 * @param {ActionParam.PrimitiveType<"integer">} capacityUnits
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"string">} locationCode
 * @param {ActionParam.PrimitiveType<"string">} resourceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateNetworkResource extends ActionDefinition<allocateNetworkResource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateNetworkResource';
    description: 'Reserves capacity on a network resource for a pending service order, updating allocation counts.';
    displayName: 'Allocate Network Resource';
    modifiedEntities: {
      NetworkResource: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateNetworkResource.ParamsDefinition;
    rid: 'ri.action.allocate-network-resource';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-network-resource';

    signatures: allocateNetworkResource.Signatures;
  };
  apiName: 'allocateNetworkResource';
  type: 'action';
  unsanitizedApiName: 'allocate-network-resource';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateNetworkResource: allocateNetworkResource = {
  apiName: 'allocateNetworkResource',
  type: 'action',
  unsanitizedApiName: 'allocate-network-resource',
  osdkMetadata: $osdkMetadata,
};
