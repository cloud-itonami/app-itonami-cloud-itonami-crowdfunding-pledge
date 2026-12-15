import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace cancelPledge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backerId: {
      displayName: 'BackerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    committedAmount: {
      displayName: 'CommittedAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    committedAt: {
      displayName: 'CommittedAt';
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
    isCancelled: {
      displayName: 'IsCancelled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rewardTierId: {
      displayName: 'RewardTierId';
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
   * Exercises the backer's right to withdraw their commitment. Auto-committable at phase 3; platform-initiated cancellations require governor approval.
   */
  export interface Params {
    readonly backerId: ActionParam.PrimitiveType<'string'>;

    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly committedAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly committedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCancelled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rewardTierId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Exercises the backer's right to withdraw their commitment. Auto-committable at phase 3; platform-initiated cancellations require governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: cancelPledge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<cancelPledge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Exercises the backer's right to withdraw their commitment. Auto-committable at phase 3; platform-initiated cancellations require governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backerId
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"double">} [committedAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [committedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCancelled]
 * @param {ActionParam.PrimitiveType<"string">} rewardTierId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface cancelPledge extends ActionDefinition<cancelPledge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'cancelPledge';
    description: "Exercises the backer's right to withdraw their commitment. Auto-committable at phase 3; platform-initiated cancellations require governor approval.";
    displayName: 'Cancel Pledge';
    modifiedEntities: {
      PledgeCommitment: {
        created: true;
        modified: false;
      };
    };
    parameters: cancelPledge.ParamsDefinition;
    rid: 'ri.action.cancel-pledge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cancel-pledge';

    signatures: cancelPledge.Signatures;
  };
  apiName: 'cancelPledge';
  type: 'action';
  unsanitizedApiName: 'cancel-pledge';
  osdkMetadata: typeof $osdkMetadata;
}

export const cancelPledge: cancelPledge = {
  apiName: 'cancelPledge',
  type: 'action',
  unsanitizedApiName: 'cancel-pledge',
  osdkMetadata: $osdkMetadata,
};
