import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagContentConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernCategory: {
      displayName: 'ConcernCategory';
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
    flaggedDate: {
      displayName: 'FlaggedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    flaggingActorId: {
      displayName: 'FlaggingActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Raise a content concern flag against a production record for editorial review.
   */
  export interface Params {
    readonly concernCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly flaggingActorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raise a content concern flag against a production record for editorial review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagContentConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagContentConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raise a content concern flag against a production record for editorial review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} flaggedDate
 * @param {ActionParam.PrimitiveType<"string">} [flaggingActorId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagContentConcern extends ActionDefinition<flagContentConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagContentConcern';
    description: 'Raise a content concern flag against a production record for editorial review.';
    displayName: 'Flag Content Concern';
    modifiedEntities: {
      ContentConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagContentConcern.ParamsDefinition;
    rid: 'ri.action.flag-content-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-content-concern';

    signatures: flagContentConcern.Signatures;
  };
  apiName: 'flagContentConcern';
  type: 'action';
  unsanitizedApiName: 'flag-content-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagContentConcern: flagContentConcern = {
  apiName: 'flagContentConcern',
  type: 'action',
  unsanitizedApiName: 'flag-content-concern',
  osdkMetadata: $osdkMetadata,
};
