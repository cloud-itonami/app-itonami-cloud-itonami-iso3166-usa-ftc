import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceObligation } from './ComplianceObligation.js';
import type { AdvertisingDisclosure } from './AdvertisingDisclosure.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RegulatoryCitation {
  export type PropertyKeys =
    | 'cfrChapter'
    | 'cfrPart'
    | 'cfrSubchapter'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'officialUrl'
    | 'topicCategory'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedDate';

  export interface Links {
    readonly obligations: $SingleLinkAccessor<ComplianceObligation>;
    readonly requiredDisclosures: AdvertisingDisclosure.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CfrChapter'
     */
    readonly cfrChapter: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CfrPart'
     */
    readonly cfrPart: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CfrSubchapter'
     */
    readonly cfrSubchapter: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialUrl'
     */
    readonly officialUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TopicCategory'
     */
    readonly topicCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedDate'
     */
    readonly verifiedDate: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatoryCitation, RegulatoryCitation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryCitation.Props = keyof RegulatoryCitation.Props,
  > = $Osdk.Instance<RegulatoryCitation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryCitation.Props = keyof RegulatoryCitation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryCitation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryCitation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryCitation.ObjectSet;
    props: RegulatoryCitation.Props;
    linksType: RegulatoryCitation.Links;
    strictProps: RegulatoryCitation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RegulatoryCitation';
    description: 'A single cited FTC regulation or CFR part confirmed against the official eCFR versioner API.';
    displayName: 'Regulatory Citation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      obligations: $ObjectMetadata.Link<ComplianceObligation, false>;
      requiredDisclosures: $ObjectMetadata.Link<AdvertisingDisclosure, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CfrChapter'
       */
      cfrChapter: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrPart'
       */
      cfrPart: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrSubchapter'
       */
      cfrSubchapter: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialUrl'
       */
      officialUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TopicCategory'
       */
      topicCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedDate'
       */
      verifiedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.RegulatoryCitation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryCitation = {
  type: 'object',
  apiName: 'RegulatoryCitation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryCitation',
  },
} satisfies RegulatoryCitation & { internalDoNotUseMetadata: { rid: string } } as RegulatoryCitation;
