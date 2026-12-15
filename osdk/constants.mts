export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-crowdfunding-pledge" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-crowdfun-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.crowdfundingpledgeintake" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCrowdfundingPl" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pledge Intake & Backer Rights Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for crowdfunding pledge authorization, backer rights, campaign lifecycle, and audit governance — structurally excluding any payment rail." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/crowdfunding-pledge-intake-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PledgeCommitment": "entityId",
  "Campaign": "entityId",
  "RewardTier": "entityId",
  "Backer": "entityId",
  "AuditLedgerEntry": "entityId",
  "PhaseGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "commit-pledge": {
    "objectType": "PledgeCommitment",
    "primaryKey": "entityId"
  },
  "cancel-pledge": {
    "objectType": "PledgeCommitment",
    "primaryKey": "entityId"
  },
  "advance-phase-gate": {
    "objectType": "PhaseGate",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-backer": {
    "objectType": "Backer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
