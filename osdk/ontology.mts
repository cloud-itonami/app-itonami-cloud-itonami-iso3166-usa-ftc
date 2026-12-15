import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-ftc under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegulatoryCitation = defineObject({
  apiName: "RegulatoryCitation",
  displayName: "Regulatory Citation",
  pluralDisplayName: "Regulatory Citations",
  description: "A single cited FTC regulation or CFR part confirmed against the official eCFR versioner API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cfrChapter: str(),
    cfrSubchapter: str(),
    cfrPart: str(),
    topicCategory: str(),
    officialUrl: str(),
    verifiedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific regulatory obligation derived from one or more citations that an operator must satisfy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    description: str(),
    severityLevel: str(),
    applicableProcurementType: str(),
    deadlineDays: int(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementScreening = defineObject({
  apiName: "ProcurementScreening",
  displayName: "Procurement Screening",
  pluralDisplayName: "Procurement Screenings",
  description: "An antitrust or competition risk screening event performed for a specific multi-bid public contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractIdentifier: str(),
    bidderCount: int(),
    estimatedContractValueUsd: dbl(),
    screeningDate: ts(),
    riskScore: dbl(),
    requiresHsrFiling: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvertisingDisclosure = defineObject({
  apiName: "AdvertisingDisclosure",
  displayName: "Advertising Disclosure",
  pluralDisplayName: "Advertising Disclosures",
  description: "A required advertising or promotional disclosure artifact under FTC Parts 233, 255, 260, 323, 461, or 464.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureType: str(),
    applicableCfrPart: str(),
    requiredLanguage: str(),
    isPublished: bool(),
    publicationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "An independent operator or business entity navigating FTC compliance for public procurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    iso3166CountryCode: str(),
    registrationDate: ts(),
    activeScreeningCount: int(),
    isComplianceVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record documenting a compliance action or state change.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionPerformed: str(),
    actorIdentifier: str(),
    timestamp: ts(),
    isImmutable: bool(),
    citationReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCitesRegulation = defineLink({
  apiName: "citesRegulation",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "citedRegulations",
      displayName: "citedRegulations",
      pluralDisplayName: "citedRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryCitation,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTriggersScreening = defineLink({
  apiName: "triggersScreening",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementScreening,
    metadata: {
      apiName: "triggeringObligation",
      displayName: "triggeringObligation",
      pluralDisplayName: "triggeringObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatesScreening = defineLink({
  apiName: "operatesScreening",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementScreening,
    metadata: {
      apiName: "operatingOperator",
      displayName: "operatingOperator",
      pluralDisplayName: "operatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresDisclosure = defineLink({
  apiName: "requiresDisclosure",
  one: {
    object: objRegulatoryCitation,
    metadata: {
      apiName: "requiredDisclosures",
      displayName: "requiredDisclosures",
      pluralDisplayName: "requiredDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvertisingDisclosure,
    metadata: {
      apiName: "citingRegulation",
      displayName: "citingRegulation",
      pluralDisplayName: "citingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordsAudit = defineLink({
  apiName: "recordsAudit",
  one: {
    object: objProcurementScreening,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "screening",
      displayName: "screening",
      pluralDisplayName: "screening",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCitationAgainstEcfr = defineCreateObjectAction({
  objectType: objRegulatoryCitation,
  apiName: "verify-citation-against-ecfr",
  displayName: "Verify Citation Against eCFR",
  description: "Re-validates a regulatory citation against the official eCFR versioner API and updates the verifiedDate field.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cfrChapter: reqStr(),
    cfrSubchapter: reqStr(),
    cfrPart: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateAntitrustScreening = defineCreateObjectAction({
  objectType: objProcurementScreening,
  apiName: "initiate-antitrust-screening",
  displayName: "Initiate Antitrust Screening",
  description: "Creates a new procurement screening record for a multi-bid public contract and computes initial risk score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractIdentifier: reqStr(),
    bidderCount: reqInt(),
    estimatedContractValueUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishAdvertisingDisclosure = defineCreateObjectAction({
  objectType: objAdvertisingDisclosure,
  apiName: "publish-advertising-disclosure",
  displayName: "Publish Advertising Disclosure",
  description: "Marks an advertising disclosure as published and records the publication date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureType: reqStr(),
    applicableCfrPart: reqStr(),
    requiredLanguage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable to prevent post-hoc modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionPerformed: reqStr(),
    actorIdentifier: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmOperatorCompliance = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "confirm-operator-compliance",
  displayName: "Confirm Operator Compliance",
  description: "Verifies that all mandatory obligations for an operator have been satisfied and sets isComplianceVerified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    iso3166CountryCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
