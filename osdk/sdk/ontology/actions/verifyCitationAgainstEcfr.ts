import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCitationAgainstEcfr {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cfrChapter: {
      displayName: 'CfrChapter';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrPart: {
      displayName: 'CfrPart';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrSubchapter: {
      displayName: 'CfrSubchapter';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    officialUrl: {
      displayName: 'OfficialUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    topicCategory: {
      displayName: 'TopicCategory';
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
    verifiedDate: {
      displayName: 'VerifiedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Re-validates a regulatory citation against the official eCFR versioner API and updates the verifiedDate field.
   */
  export interface Params {
    readonly cfrChapter: ActionParam.PrimitiveType<'string'>;

    readonly cfrPart: ActionParam.PrimitiveType<'string'>;

    readonly cfrSubchapter: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly officialUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly topicCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-validates a regulatory citation against the official eCFR versioner API and updates the verifiedDate field.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCitationAgainstEcfr.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCitationAgainstEcfr.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-validates a regulatory citation against the official eCFR versioner API and updates the verifiedDate field.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cfrChapter
 * @param {ActionParam.PrimitiveType<"string">} cfrPart
 * @param {ActionParam.PrimitiveType<"string">} cfrSubchapter
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [officialUrl]
 * @param {ActionParam.PrimitiveType<"string">} [topicCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedDate]
 */
export interface verifyCitationAgainstEcfr extends ActionDefinition<verifyCitationAgainstEcfr.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCitationAgainstEcfr';
    description: 'Re-validates a regulatory citation against the official eCFR versioner API and updates the verifiedDate field.';
    displayName: 'Verify Citation Against eCFR';
    modifiedEntities: {
      RegulatoryCitation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCitationAgainstEcfr.ParamsDefinition;
    rid: 'ri.action.verify-citation-against-ecfr';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-citation-against-ecfr';

    signatures: verifyCitationAgainstEcfr.Signatures;
  };
  apiName: 'verifyCitationAgainstEcfr';
  type: 'action';
  unsanitizedApiName: 'verify-citation-against-ecfr';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCitationAgainstEcfr: verifyCitationAgainstEcfr = {
  apiName: 'verifyCitationAgainstEcfr',
  type: 'action',
  unsanitizedApiName: 'verify-citation-against-ecfr',
  osdkMetadata: $osdkMetadata,
};
