export const REPO_FULL_NAME = "cloud-itonami/app-itonami-crew" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-crew-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.maritimecrewoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCrew" as const;
export const ONTOLOGY_DISPLAY_NAME = "Crew & STCW Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for seafarer registries, STCW certificate tracking, safe-manning evidence, vessel manifests, and crew-change scheduling within the Cloud Itonami maritime-operations actor." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "maritimeCrewOperationsToRepositoryAnchor",
    "fromObject": "SeafarerRegistry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "maritimeCrewOperationsToCanonicalParent",
    "fromObject": "SeafarerRegistry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/maritime-crew-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeafarerRegistry": "entityId",
  "StcwCertificate": "entityId",
  "SafeManningEvidence": "entityId",
  "VesselManifest": "entityId",
  "CrewChangeSchedule": "entityId",
  "MurakumoCell": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-seafarer": {
    "objectType": "SeafarerRegistry",
    "primaryKey": "entityId"
  },
  "verify-stcw-expiry": {
    "objectType": "StcwCertificate",
    "primaryKey": "entityId"
  },
  "attest-safe-manning": {
    "objectType": "SafeManningEvidence",
    "primaryKey": "entityId"
  },
  "close-vessel-manifest": {
    "objectType": "VesselManifest",
    "primaryKey": "entityId"
  },
  "schedule-crew-change": {
    "objectType": "CrewChangeSchedule",
    "primaryKey": "entityId"
  },
  "execute-murakumo-cell": {
    "objectType": "MurakumoCell",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
