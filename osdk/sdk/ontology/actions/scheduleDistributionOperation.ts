import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleDistributionOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryConfirmed: {
      displayName: 'DeliveryConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    distributionPointName: {
      displayName: 'DistributionPointName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    quantityAllocated: {
      displayName: 'QuantityAllocated';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    routeCode: {
      displayName: 'RouteCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledDeliveryDate: {
      displayName: 'ScheduledDeliveryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Propose a new distribution schedule for a publication issue to a designated distribution point.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly distributionPointName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantityAllocated: ActionParam.PrimitiveType<'integer'>;

    readonly routeCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledDeliveryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a new distribution schedule for a publication issue to a designated distribution point.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleDistributionOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleDistributionOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a new distribution schedule for a publication issue to a designated distribution point.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [deliveryConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} distributionPointName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} quantityAllocated
 * @param {ActionParam.PrimitiveType<"string">} [routeCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDeliveryDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleDistributionOperation extends ActionDefinition<scheduleDistributionOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleDistributionOperation';
    description: 'Propose a new distribution schedule for a publication issue to a designated distribution point.';
    displayName: 'Schedule Distribution Operation';
    modifiedEntities: {
      DistributionSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleDistributionOperation.ParamsDefinition;
    rid: 'ri.action.schedule-distribution-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-distribution-operation';

    signatures: scheduleDistributionOperation.Signatures;
  };
  apiName: 'scheduleDistributionOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-distribution-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleDistributionOperation: scheduleDistributionOperation = {
  apiName: 'scheduleDistributionOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-distribution-operation',
  osdkMetadata: $osdkMetadata,
};
