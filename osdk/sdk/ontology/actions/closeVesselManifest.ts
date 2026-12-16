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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    closedAt: {
      displayName: 'ClosedAt';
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
    departurePort: {
      displayName: 'DeparturePort';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    destinationPort: {
      displayName: 'DestinationPort';
      multiplicity: false;
      nullable: true;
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
    manifestClosed: {
      displayName: 'ManifestClosed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    vesselImoNumber: {
      displayName: 'VesselImoNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voyageNumber: {
      displayName: 'VoyageNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Close an open vessel manifest, recording the closure timestamp and final status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departurePort: ActionParam.PrimitiveType<'string'>;

    readonly destinationPort?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestClosed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vesselImoNumber: ActionParam.PrimitiveType<'string'>;

    readonly voyageNumber: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Close an open vessel manifest, recording the closure timestamp and final status.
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
 * Close an open vessel manifest, recording the closure timestamp and final status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departurePort
 * @param {ActionParam.PrimitiveType<"string">} [destinationPort]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [manifestClosed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vesselImoNumber
 * @param {ActionParam.PrimitiveType<"string">} voyageNumber
 */
export interface closeVesselManifest extends ActionDefinition<closeVesselManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeVesselManifest';
    description: 'Close an open vessel manifest, recording the closure timestamp and final status.';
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
