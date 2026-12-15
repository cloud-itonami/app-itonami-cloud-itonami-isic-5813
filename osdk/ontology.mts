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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5813 under ADR-2608130100 and ADR-0093.",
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

export const objPublicationMasthead = defineObject({
  apiName: "PublicationMasthead",
  displayName: "Publication Masthead",
  pluralDisplayName: "Publication Mastheads",
  description: "A registered newspaper, journal, or periodical masthead that serves as the anchor entity for all publishing operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mastheadName: str(),
    issnCode: str(),
    isicClassification: str(),
    registrationDate: ts(),
    verificationStatus: bool(),
    circulationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionRecord = defineObject({
  apiName: "ProductionRecord",
  displayName: "Production Record",
  pluralDisplayName: "Production Records",
  description: "A logged record of a production operation tied to a specific publication masthead.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    editionNumber: int(),
    printRunQuantity: int(),
    productionDate: ts(),
    approvalGated: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionSchedule = defineObject({
  apiName: "DistributionSchedule",
  displayName: "Distribution Schedule",
  pluralDisplayName: "Distribution Schedules",
  description: "A coordinated distribution plan for delivering a publication issue to distribution points.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    distributionPointName: str(),
    scheduledDeliveryDate: ts(),
    quantityAllocated: int(),
    routeCode: str(),
    deliveryConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentConcernFlag = defineObject({
  apiName: "ContentConcernFlag",
  displayName: "Content Concern Flag",
  pluralDisplayName: "Content Concern Flags",
  description: "A flag raised against editorial content requiring review or escalation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernCategory: str(),
    severityLevel: int(),
    flaggedDate: ts(),
    resolved: bool(),
    flaggingActorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A structured decision record produced by the pressops governor after evaluating a proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    confidenceScore: dbl(),
    governorPhase: int(),
    decisionTimestamp: ts(),
    auditLedgerEntry: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "A definition of a staged rollout phase governing which operations are permitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    allowedOperations: str(),
    isActive: bool(),
    activationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMastheadProductionRecords = defineLink({
  apiName: "mastheadProductionRecords",
  one: {
    object: objPublicationMasthead,
    metadata: {
      apiName: "productionRecords",
      displayName: "productionRecords",
      pluralDisplayName: "productionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRecord,
    metadata: {
      apiName: "masthead",
      displayName: "masthead",
      pluralDisplayName: "masthead",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMastheadDistributionSchedules = defineLink({
  apiName: "mastheadDistributionSchedules",
  one: {
    object: objPublicationMasthead,
    metadata: {
      apiName: "distributionSchedules",
      displayName: "distributionSchedules",
      pluralDisplayName: "distributionSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionSchedule,
    metadata: {
      apiName: "masthead",
      displayName: "masthead",
      pluralDisplayName: "masthead",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductionRecordConcernFlags = defineLink({
  apiName: "productionRecordConcernFlags",
  one: {
    object: objProductionRecord,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentConcernFlag,
    metadata: {
      apiName: "productionRecord",
      displayName: "productionRecord",
      pluralDisplayName: "productionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionForRecord = defineLink({
  apiName: "governorDecisionForRecord",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decidedRecord",
      displayName: "decidedRecord",
      pluralDisplayName: "decidedRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRecord,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRolloutPhaseGovernsDecisions = defineLink({
  apiName: "rolloutPhaseGovernsDecisions",
  one: {
    object: objRolloutPhase,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionRecord = defineCreateObjectAction({
  objectType: objProductionRecord,
  apiName: "log-production-record",
  displayName: "Log Production Record",
  description: "Create a new production record entry for a publication masthead, gated by governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    editionNumber: reqInt(),
    printRunQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleDistributionOperation = defineCreateObjectAction({
  objectType: objDistributionSchedule,
  apiName: "schedule-distribution-operation",
  displayName: "Schedule Distribution Operation",
  description: "Propose a new distribution schedule for a publication issue to a designated distribution point.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    distributionPointName: reqStr(),
    scheduledDeliveryDate: reqTs(),
    quantityAllocated: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagContentConcern = defineCreateObjectAction({
  objectType: objContentConcernFlag,
  apiName: "flag-content-concern",
  displayName: "Flag Content Concern",
  description: "Raise a content concern flag against a production record for editorial review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernCategory: reqStr(),
    severityLevel: reqInt(),
    flaggedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Commit a governor decision (commit, hold, or escalate) against a production record proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    confidenceScore: reqDbl(),
    governorPhase: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "activate-rollout-phase",
  displayName: "Activate Rollout Phase",
  description: "Transition the system to a new rollout phase, updating which operations are permitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    allowedOperations: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
