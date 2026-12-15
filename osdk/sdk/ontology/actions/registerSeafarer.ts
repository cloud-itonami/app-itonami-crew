import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSeafarer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeVesselId: {
      displayName: 'ActiveVesselId';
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
    fullShimei: {
      displayName: 'FullShimei';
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
    kaiinKubetsu: {
      displayName: 'KaiinKubetsu';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shusshinKuni: {
      displayName: 'ShusshinKuni';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    torokushaBango: {
      displayName: 'TorokushaBango';
      multiplicity: false;
      nullable: true;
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
   * Create or update a seafarer registry entry with identity, rank, and certification references.
   */
  export interface Params {
    readonly activeVesselId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullShimei: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kaiinKubetsu: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shusshinKuni: ActionParam.PrimitiveType<'string'>;

    readonly torokushaBango?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a seafarer registry entry with identity, rank, and certification references.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSeafarer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSeafarer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a seafarer registry entry with identity, rank, and certification references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [activeVesselId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fullShimei
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} kaiinKubetsu
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} shusshinKuni
 * @param {ActionParam.PrimitiveType<"string">} [torokushaBango]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSeafarer extends ActionDefinition<registerSeafarer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSeafarer';
    description: 'Create or update a seafarer registry entry with identity, rank, and certification references.';
    displayName: 'Register Seafarer';
    modifiedEntities: {
      SeafarerRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSeafarer.ParamsDefinition;
    rid: 'ri.action.register-seafarer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-seafarer';

    signatures: registerSeafarer.Signatures;
  };
  apiName: 'registerSeafarer';
  type: 'action';
  unsanitizedApiName: 'register-seafarer';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSeafarer: registerSeafarer = {
  apiName: 'registerSeafarer',
  type: 'action',
  unsanitizedApiName: 'register-seafarer',
  osdkMetadata: $osdkMetadata,
};
