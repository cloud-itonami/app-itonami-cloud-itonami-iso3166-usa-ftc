import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishAdvertisingDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableCfrPart: {
      displayName: 'ApplicableCfrPart';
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
    disclosureType: {
      displayName: 'DisclosureType';
      multiplicity: false;
      nullable: false;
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiredLanguage: {
      displayName: 'RequiredLanguage';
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
   * Marks an advertising disclosure as published and records the publication date.
   */
  export interface Params {
    readonly applicableCfrPart: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiredLanguage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an advertising disclosure as published and records the publication date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishAdvertisingDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishAdvertisingDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an advertising disclosure as published and records the publication date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableCfrPart
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosureType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"string">} requiredLanguage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishAdvertisingDisclosure extends ActionDefinition<publishAdvertisingDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishAdvertisingDisclosure';
    description: 'Marks an advertising disclosure as published and records the publication date.';
    displayName: 'Publish Advertising Disclosure';
    modifiedEntities: {
      AdvertisingDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: publishAdvertisingDisclosure.ParamsDefinition;
    rid: 'ri.action.publish-advertising-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-advertising-disclosure';

    signatures: publishAdvertisingDisclosure.Signatures;
  };
  apiName: 'publishAdvertisingDisclosure';
  type: 'action';
  unsanitizedApiName: 'publish-advertising-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishAdvertisingDisclosure: publishAdvertisingDisclosure = {
  apiName: 'publishAdvertisingDisclosure',
  type: 'action',
  unsanitizedApiName: 'publish-advertising-disclosure',
  osdkMetadata: $osdkMetadata,
};
