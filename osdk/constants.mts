export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5813" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-581-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic5813periodicalpublishing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5813" as const;
export const ONTOLOGY_DISPLAY_NAME = "Periodical Publishing Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for newspaper, journal, and periodical publishing back-office coordination governed by a structured proposal-advise-govern-decide pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-5813-periodical-publishing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PublicationMasthead": "entityId",
  "ProductionRecord": "entityId",
  "DistributionSchedule": "entityId",
  "ContentConcernFlag": "entityId",
  "GovernorDecision": "entityId",
  "RolloutPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-record": {
    "objectType": "ProductionRecord",
    "primaryKey": "entityId"
  },
  "schedule-distribution-operation": {
    "objectType": "DistributionSchedule",
    "primaryKey": "entityId"
  },
  "flag-content-concern": {
    "objectType": "ContentConcernFlag",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
