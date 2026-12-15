import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCrewChange {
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
    funeId: {
      displayName: 'FuneId';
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
    kakuninStatus: {
      displayName: 'KakuninStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    koukaiMachi: {
      displayName: 'KoukaiMachi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    koukaiShutsugou: {
      displayName: 'KoukaiShutsugou';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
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
    yoteiKaisuu: {
      displayName: 'YoteiKaisuu';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Create or modify a crew-change schedule entry with port, timing, and personnel counts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly funeId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kakuninStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly koukaiMachi: ActionParam.PrimitiveType<'timestamp'>;

    readonly koukaiShutsugou: ActionParam.PrimitiveType<'timestamp'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yoteiKaisuu?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or modify a crew-change schedule entry with port, timing, and personnel counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCrewChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCrewChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or modify a crew-change schedule entry with port, timing, and personnel counts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} funeId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [kakuninStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} koukaiMachi
 * @param {ActionParam.PrimitiveType<"timestamp">} koukaiShutsugou
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [yoteiKaisuu]
 */
export interface scheduleCrewChange extends ActionDefinition<scheduleCrewChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCrewChange';
    description: 'Create or modify a crew-change schedule entry with port, timing, and personnel counts.';
    displayName: 'Schedule Crew Change';
    modifiedEntities: {
      CrewChangeSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCrewChange.ParamsDefinition;
    rid: 'ri.action.schedule-crew-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-crew-change';

    signatures: scheduleCrewChange.Signatures;
  };
  apiName: 'scheduleCrewChange';
  type: 'action';
  unsanitizedApiName: 'schedule-crew-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCrewChange: scheduleCrewChange = {
  apiName: 'scheduleCrewChange',
  type: 'action',
  unsanitizedApiName: 'schedule-crew-change',
  osdkMetadata: $osdkMetadata,
};
