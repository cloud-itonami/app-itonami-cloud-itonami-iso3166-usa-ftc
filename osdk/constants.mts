export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-ftc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ftccompetitionadvertisingcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaFtc" as const;
export const ONTOLOGY_DISPLAY_NAME = "FTC Competition & Advertising Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Federal Trade Commission antitrust, advertising, and consumer-protection regulatory requirements for multi-bid public procurement compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ftc-competition-advertising-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryCitation": "entityId",
  "ComplianceObligation": "entityId",
  "ProcurementScreening": "entityId",
  "AdvertisingDisclosure": "entityId",
  "OperatorProfile": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-citation-against-ecfr": {
    "objectType": "RegulatoryCitation",
    "primaryKey": "entityId"
  },
  "initiate-antitrust-screening": {
    "objectType": "ProcurementScreening",
    "primaryKey": "entityId"
  },
  "publish-advertising-disclosure": {
    "objectType": "AdvertisingDisclosure",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "confirm-operator-compliance": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
