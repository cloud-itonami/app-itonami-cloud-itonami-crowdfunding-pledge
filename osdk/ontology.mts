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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-crowdfunding-pledge under ADR-2608130100 and ADR-0093.",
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

export const objPledgeCommitment = defineObject({
  apiName: "PledgeCommitment",
  displayName: "Pledge Commitment",
  pluralDisplayName: "Pledge Commitments",
  description: "An authorization record: the backer commits to a reward tier but no charge occurs at this stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backerId: str(),
    campaignId: str(),
    rewardTierId: str(),
    committedAmount: dbl(),
    committedAt: ts(),
    isCancelled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaign = defineObject({
  apiName: "Campaign",
  displayName: "Campaign",
  pluralDisplayName: "Campaigns",
  description: "A crowdfunding campaign with lifecycle phases, funding goal, and deadline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    fundingGoal: dbl(),
    currentTotal: dbl(),
    deadline: ts(),
    phase: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardTier = defineObject({
  apiName: "RewardTier",
  displayName: "Reward Tier",
  pluralDisplayName: "Reward Tiers",
  description: "A selectable reward level within a campaign, defining what the backer receives.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    tierName: str(),
    tierPrice: dbl(),
    rewardDescription: str(),
    maxBackers: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBacker = defineObject({
  apiName: "Backer",
  displayName: "Backer",
  pluralDisplayName: "Backers",
  description: "An individual or entity who has committed to at least one campaign.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backerName: str(),
    registeredAt: ts(),
    totalPledged: dbl(),
    totalCancelled: dbl(),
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
  description: "An append-only record of a governed action, ensuring traceability and transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    targetEntityId: str(),
    actorId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhaseGate = defineObject({
  apiName: "PhaseGate",
  displayName: "Phase Gate",
  pluralDisplayName: "Phase Gates",
  description: "A lifecycle gate controlling transitions between campaign phases (0→3), enforced by the governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    fromPhase: int(),
    toPhase: int(),
    isPassed: bool(),
    passedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignPledges = defineLink({
  apiName: "campaignPledges",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "pledges",
      displayName: "pledges",
      pluralDisplayName: "pledges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPledgeCommitment,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignRewardTiers = defineLink({
  apiName: "campaignRewardTiers",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "rewardTiers",
      displayName: "rewardTiers",
      pluralDisplayName: "rewardTiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardTier,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBackerPledges = defineLink({
  apiName: "backerPledges",
  one: {
    object: objBacker,
    metadata: {
      apiName: "pledges",
      displayName: "pledges",
      pluralDisplayName: "pledges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPledgeCommitment,
    metadata: {
      apiName: "backer",
      displayName: "backer",
      pluralDisplayName: "backer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPledgeAuditEntries = defineLink({
  apiName: "pledgeAuditEntries",
  one: {
    object: objPledgeCommitment,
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
      apiName: "pledge",
      displayName: "pledge",
      pluralDisplayName: "pledge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignPhaseGates = defineLink({
  apiName: "campaignPhaseGates",
  one: {
    object: objCampaign,
    metadata: {
      apiName: "phaseGates",
      displayName: "phaseGates",
      pluralDisplayName: "phaseGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhaseGate,
    metadata: {
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCommitPledge = defineCreateObjectAction({
  objectType: objPledgeCommitment,
  apiName: "commit-pledge",
  displayName: "Commit Pledge",
  description: "Records a backer's authorization commitment to a campaign reward tier. No payment is processed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backerId: reqStr(),
    campaignId: reqStr(),
    rewardTierId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCancelPledge = defineCreateObjectAction({
  objectType: objPledgeCommitment,
  apiName: "cancel-pledge",
  displayName: "Cancel Pledge",
  description: "Exercises the backer's right to withdraw their commitment. Auto-committable at phase 3; platform-initiated cancellations require governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backerId: reqStr(),
    campaignId: reqStr(),
    rewardTierId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvancePhaseGate = defineCreateObjectAction({
  objectType: objPhaseGate,
  apiName: "advance-phase-gate",
  displayName: "Advance Phase Gate",
  description: "Evaluates and passes a phase gate transition (0→1, 1→2, 2→3) based on governor rules and campaign state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    fromPhase: reqInt(),
    toPhase: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governed action for transparency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    targetEntityId: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterBacker = defineCreateObjectAction({
  objectType: objBacker,
  apiName: "register-backer",
  displayName: "Register Backer",
  description: "Creates a new backer identity record in the ontology, establishing the backer's right to participate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backerName: reqStr(),
    registeredAt: reqTs(),
    totalPledged: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
