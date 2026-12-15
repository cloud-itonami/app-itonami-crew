import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStcwExpiry {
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
    hasseiKaijo: {
      displayName: 'HasseiKaijo';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    seafarerId: {
      displayName: 'SeafarerId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shikoKigen: {
      displayName: 'ShikoKigen';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shoShuBango: {
      displayName: 'ShoShuBango';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shusshinKuni: {
      displayName: 'ShusshinKuni';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stcwShuRui: {
      displayName: 'StcwShuRui';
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
   * Check certificate validity against current date and flag any approaching or past expiry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasseiKaijo: ActionParam.PrimitiveType<'timestamp'>;

    readonly seafarerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shikoKigen?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shoShuBango: ActionParam.PrimitiveType<'string'>;

    readonly shusshinKuni?: ActionParam.PrimitiveType<'string'> | null;

    readonly stcwShuRui: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Check certificate validity against current date and flag any approaching or past expiry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStcwExpiry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStcwExpiry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Check certificate validity against current date and flag any approaching or past expiry.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} hasseiKaijo
 * @param {ActionParam.PrimitiveType<"string">} [seafarerId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shikoKigen]
 * @param {ActionParam.PrimitiveType<"string">} shoShuBango
 * @param {ActionParam.PrimitiveType<"string">} [shusshinKuni]
 * @param {ActionParam.PrimitiveType<"string">} stcwShuRui
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStcwExpiry extends ActionDefinition<verifyStcwExpiry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStcwExpiry';
    description: 'Check certificate validity against current date and flag any approaching or past expiry.';
    displayName: 'Verify STCW Expiry';
    modifiedEntities: {
      StcwCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStcwExpiry.ParamsDefinition;
    rid: 'ri.action.verify-stcw-expiry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-stcw-expiry';

    signatures: verifyStcwExpiry.Signatures;
  };
  apiName: 'verifyStcwExpiry';
  type: 'action';
  unsanitizedApiName: 'verify-stcw-expiry';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStcwExpiry: verifyStcwExpiry = {
  apiName: 'verifyStcwExpiry',
  type: 'action',
  unsanitizedApiName: 'verify-stcw-expiry',
  osdkMetadata: $osdkMetadata,
};
