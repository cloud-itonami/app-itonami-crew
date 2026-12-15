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
    cellName: {
      displayName: 'CellName';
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
    gateCount: {
      displayName: 'GateCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    gatesAttested: {
      displayName: 'GatesAttested';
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
    murakumoNode: {
      displayName: 'MurakumoNode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedEffects: {
      displayName: 'PlannedEffects';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    shoshoCollection: {
      displayName: 'ShoshoCollection';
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
   * Evaluate cell gates and, if all attested, plan and execute the cell's effects.
   */
  export interface Params {
    readonly cellName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly gatesAttested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly murakumoNode: ActionParam.PrimitiveType<'string'>;

    readonly plannedEffects?: ActionParam.PrimitiveType<'integer'> | null;

    readonly shoshoCollection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate cell gates and, if all attested, plan and execute the cell's effects.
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
 * Evaluate cell gates and, if all attested, plan and execute the cell's effects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [gateCount]
 * @param {ActionParam.PrimitiveType<"boolean">} [gatesAttested]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} murakumoNode
 * @param {ActionParam.PrimitiveType<"integer">} [plannedEffects]
 * @param {ActionParam.PrimitiveType<"string">} shoshoCollection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMurakumoCell extends ActionDefinition<executeMurakumoCell.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMurakumoCell';
    description: "Evaluate cell gates and, if all attested, plan and execute the cell's effects.";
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
