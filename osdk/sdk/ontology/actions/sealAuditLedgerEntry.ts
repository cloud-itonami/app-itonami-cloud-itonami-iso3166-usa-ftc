import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealAuditLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionPerformed: {
      displayName: 'ActionPerformed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorIdentifier: {
      displayName: 'ActorIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citationReference: {
      displayName: 'CitationReference';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    timestamp: {
      displayName: 'Timestamp';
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
   * Marks an audit ledger entry as immutable to prevent post-hoc modification.
   */
  export interface Params {
    readonly actionPerformed: ActionParam.PrimitiveType<'string'>;

    readonly actorIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly citationReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly timestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an audit ledger entry as immutable to prevent post-hoc modification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealAuditLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealAuditLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an audit ledger entry as immutable to prevent post-hoc modification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionPerformed
 * @param {ActionParam.PrimitiveType<"string">} actorIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [citationReference]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} timestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealAuditLedgerEntry extends ActionDefinition<sealAuditLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealAuditLedgerEntry';
    description: 'Marks an audit ledger entry as immutable to prevent post-hoc modification.';
    displayName: 'Seal Audit Ledger Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: sealAuditLedgerEntry.ParamsDefinition;
    rid: 'ri.action.seal-audit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-audit-ledger-entry';

    signatures: sealAuditLedgerEntry.Signatures;
  };
  apiName: 'sealAuditLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'seal-audit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealAuditLedgerEntry: sealAuditLedgerEntry = {
  apiName: 'sealAuditLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'seal-audit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
