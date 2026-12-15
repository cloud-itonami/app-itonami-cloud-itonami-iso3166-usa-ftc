import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateAntitrustScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bidderCount: {
      displayName: 'BidderCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    contractIdentifier: {
      displayName: 'ContractIdentifier';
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
    estimatedContractValueUsd: {
      displayName: 'EstimatedContractValueUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    requiresHsrFiling: {
      displayName: 'RequiresHsrFiling';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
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
  };

  /**
   * Creates a new procurement screening record for a multi-bid public contract and computes initial risk score.
   */
  export interface Params {
    readonly bidderCount: ActionParam.PrimitiveType<'integer'>;

    readonly contractIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedContractValueUsd: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresHsrFiling?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly screeningDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new procurement screening record for a multi-bid public contract and computes initial risk score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateAntitrustScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateAntitrustScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new procurement screening record for a multi-bid public contract and computes initial risk score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} bidderCount
 * @param {ActionParam.PrimitiveType<"string">} contractIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedContractValueUsd
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHsrFiling]
 * @param {ActionParam.PrimitiveType<"double">} [riskScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateAntitrustScreening extends ActionDefinition<initiateAntitrustScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateAntitrustScreening';
    description: 'Creates a new procurement screening record for a multi-bid public contract and computes initial risk score.';
    displayName: 'Initiate Antitrust Screening';
    modifiedEntities: {
      ProcurementScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateAntitrustScreening.ParamsDefinition;
    rid: 'ri.action.initiate-antitrust-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-antitrust-screening';

    signatures: initiateAntitrustScreening.Signatures;
  };
  apiName: 'initiateAntitrustScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-antitrust-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateAntitrustScreening: initiateAntitrustScreening = {
  apiName: 'initiateAntitrustScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-antitrust-screening',
  osdkMetadata: $osdkMetadata,
};
