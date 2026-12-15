import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCustodyChain {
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
    extractionTimestamp: {
      displayName: 'ExtractionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceCommit: {
      displayName: 'SourceCommit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRepository: {
      displayName: 'SourceRepository';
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
    verifiedTimestamp: {
      displayName: 'VerifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Runs custody verification against the source repository commit to confirm data provenance integrity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceCommit: ActionParam.PrimitiveType<'string'>;

    readonly sourceRepository: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs custody verification against the source repository commit to confirm data provenance integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCustodyChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCustodyChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs custody verification against the source repository commit to confirm data provenance integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} extractionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} sourceCommit
 * @param {ActionParam.PrimitiveType<"string">} sourceRepository
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedTimestamp]
 */
export interface verifyCustodyChain extends ActionDefinition<verifyCustodyChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCustodyChain';
    description: 'Runs custody verification against the source repository commit to confirm data provenance integrity.';
    displayName: 'Verify Custody Chain';
    modifiedEntities: {
      CustodyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCustodyChain.ParamsDefinition;
    rid: 'ri.action.verify-custody-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-custody-chain';

    signatures: verifyCustodyChain.Signatures;
  };
  apiName: 'verifyCustodyChain';
  type: 'action';
  unsanitizedApiName: 'verify-custody-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCustodyChain: verifyCustodyChain = {
  apiName: 'verifyCustodyChain',
  type: 'action',
  unsanitizedApiName: 'verify-custody-chain',
  osdkMetadata: $osdkMetadata,
};
