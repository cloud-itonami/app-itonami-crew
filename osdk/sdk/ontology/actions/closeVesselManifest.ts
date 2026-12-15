import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeVesselManifest {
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
    saiinSuu: {
      displayName: 'SaiinSuu';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    shakkoKaitou: {
      displayName: 'ShakkoKaitou';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shomeiKubun: {
      displayName: 'ShomeiKubun';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shukkoKaijo: {
      displayName: 'ShukkoKaijo';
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
    voyageId: {
      displayName: 'VoyageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Finalize a voyage manifest by recording arrival time and confirming item counts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly funeId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly saiinSuu: ActionParam.PrimitiveType<'integer'>;

    readonly shakkoKaitou?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shomeiKubun?: ActionParam.PrimitiveType<'string'> | null;

    readonly shukkoKaijo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize a voyage manifest by recording arrival time and confirming item counts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeVesselManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeVesselManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize a voyage manifest by recording arrival time and confirming item counts.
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
 * @param {ActionParam.PrimitiveType<"integer">} saiinSuu
 * @param {ActionParam.PrimitiveType<"timestamp">} [shakkoKaitou]
 * @param {ActionParam.PrimitiveType<"string">} [shomeiKubun]
 * @param {ActionParam.PrimitiveType<"timestamp">} [shukkoKaijo]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voyageId
 */
export interface closeVesselManifest extends ActionDefinition<closeVesselManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeVesselManifest';
    description: 'Finalize a voyage manifest by recording arrival time and confirming item counts.';
    displayName: 'Close Vessel Manifest';
    modifiedEntities: {
      VesselManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: closeVesselManifest.ParamsDefinition;
    rid: 'ri.action.close-vessel-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-vessel-manifest';

    signatures: closeVesselManifest.Signatures;
  };
  apiName: 'closeVesselManifest';
  type: 'action';
  unsanitizedApiName: 'close-vessel-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeVesselManifest: closeVesselManifest = {
  apiName: 'closeVesselManifest',
  type: 'action',
  unsanitizedApiName: 'close-vessel-manifest',
  osdkMetadata: $osdkMetadata,
};
