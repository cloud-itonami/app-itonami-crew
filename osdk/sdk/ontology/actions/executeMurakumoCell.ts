import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeMurakumoCell {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellIndex: {
      displayName: 'CellIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectsPlanned: {
      displayName: 'EffectsPlanned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    gateCount: {
      displayName: 'GateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gatesSatisfied: {
      displayName: 'GatesSatisfied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastExecutedAt: {
      displayName: 'LastExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    murakumoNode: {
      displayName: 'MurakumoNode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Attempt to execute a Murakumo cell; blocked if any required gate is unattested.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellIndex: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectsPlanned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCount: ActionParam.PrimitiveType<'integer'>;

    readonly gatesSatisfied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastExecutedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly murakumoNode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attempt to execute a Murakumo cell; blocked if any required gate is unattested.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeMurakumoCell.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeMurakumoCell.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attempt to execute a Murakumo cell; blocked if any required gate is unattested.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} cellIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [effectsPlanned]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} gateCount
 * @param {ActionParam.PrimitiveType<"boolean">} [gatesSatisfied]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastExecutedAt]
 * @param {ActionParam.PrimitiveType<"string">} murakumoNode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMurakumoCell extends ActionDefinition<executeMurakumoCell.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMurakumoCell';
    description: 'Attempt to execute a Murakumo cell; blocked if any required gate is unattested.';
    displayName: 'Execute Murakumo Cell';
    modifiedEntities: {
      MurakumoCell: {
        created: true;
        modified: false;
      };
    };
    parameters: executeMurakumoCell.ParamsDefinition;
    rid: 'ri.action.execute-murakumo-cell';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-murakumo-cell';

    signatures: executeMurakumoCell.Signatures;
  };
  apiName: 'executeMurakumoCell';
  type: 'action';
  unsanitizedApiName: 'execute-murakumo-cell';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeMurakumoCell: executeMurakumoCell = {
  apiName: 'executeMurakumoCell',
  type: 'action',
  unsanitizedApiName: 'execute-murakumo-cell',
  osdkMetadata: $osdkMetadata,
};
