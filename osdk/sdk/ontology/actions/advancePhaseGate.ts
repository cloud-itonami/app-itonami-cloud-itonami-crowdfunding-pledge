import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advancePhaseGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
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
    fromPhase: {
      displayName: 'FromPhase';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passedAt: {
      displayName: 'PassedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    toPhase: {
      displayName: 'ToPhase';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Evaluates and passes a phase gate transition (0→1, 1→2, 2→3) based on governor rules and campaign state.
   */
  export interface Params {
    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromPhase: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly toPhase: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates and passes a phase gate transition (0→1, 1→2, 2→3) based on governor rules and campaign state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advancePhaseGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advancePhaseGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates and passes a phase gate transition (0→1, 1→2, 2→3) based on governor rules and campaign state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fromPhase
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [passedAt]
 * @param {ActionParam.PrimitiveType<"integer">} toPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advancePhaseGate extends ActionDefinition<advancePhaseGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advancePhaseGate';
    description: 'Evaluates and passes a phase gate transition (0→1, 1→2, 2→3) based on governor rules and campaign state.';
    displayName: 'Advance Phase Gate';
    modifiedEntities: {
      PhaseGate: {
        created: true;
        modified: false;
      };
    };
    parameters: advancePhaseGate.ParamsDefinition;
    rid: 'ri.action.advance-phase-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-phase-gate';

    signatures: advancePhaseGate.Signatures;
  };
  apiName: 'advancePhaseGate';
  type: 'action';
  unsanitizedApiName: 'advance-phase-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const advancePhaseGate: advancePhaseGate = {
  apiName: 'advancePhaseGate',
  type: 'action',
  unsanitizedApiName: 'advance-phase-gate',
  osdkMetadata: $osdkMetadata,
};
