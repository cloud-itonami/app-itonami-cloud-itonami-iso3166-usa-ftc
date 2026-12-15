import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmOperatorCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeScreeningCount: {
      displayName: 'ActiveScreeningCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isComplianceVerified: {
      displayName: 'IsComplianceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166CountryCode: {
      displayName: 'Iso3166CountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Verifies that all mandatory obligations for an operator have been satisfied and sets isComplianceVerified to true.
   */
  export interface Params {
    readonly activeScreeningCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166CountryCode: ActionParam.PrimitiveType<'string'>;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that all mandatory obligations for an operator have been satisfied and sets isComplianceVerified to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmOperatorCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmOperatorCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that all mandatory obligations for an operator have been satisfied and sets isComplianceVerified to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeScreeningCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplianceVerified]
 * @param {ActionParam.PrimitiveType<"string">} iso3166CountryCode
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmOperatorCompliance extends ActionDefinition<confirmOperatorCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmOperatorCompliance';
    description: 'Verifies that all mandatory obligations for an operator have been satisfied and sets isComplianceVerified to true.';
    displayName: 'Confirm Operator Compliance';
    modifiedEntities: {
      OperatorProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmOperatorCompliance.ParamsDefinition;
    rid: 'ri.action.confirm-operator-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-operator-compliance';

    signatures: confirmOperatorCompliance.Signatures;
  };
  apiName: 'confirmOperatorCompliance';
  type: 'action';
  unsanitizedApiName: 'confirm-operator-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmOperatorCompliance: confirmOperatorCompliance = {
  apiName: 'confirmOperatorCompliance',
  type: 'action',
  unsanitizedApiName: 'confirm-operator-compliance',
  osdkMetadata: $osdkMetadata,
};
