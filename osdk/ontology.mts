import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeafarerRegistry = defineObject({
  apiName: "SeafarerRegistry",
  displayName: "Seafarer Registry",
  pluralDisplayName: "Seafarer Registrys",
  description: "Canonical record of a registered seafarer including identity, rank, and home port.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fullLegalName: str(),
    nationalityCode: str(),
    rank: str(),
    homePort: str(),
    enrollmentDate: ts(),
    activeDuty: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStcwCertificate = defineObject({
  apiName: "StcwCertificate",
  displayName: "STCW Certificate",
  pluralDisplayName: "STCW Certificates",
  description: "STCW (Standards of Training, Certification and Watchkeeping) certificate issued to a seafarer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    competencyLevel: str(),
    issueDate: ts(),
    expiryDate: ts(),
    renewalRequired: bool(),
    issuingAuthority: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafeManningEvidence = defineObject({
  apiName: "SafeManningEvidence",
  displayName: "Safe Manning Evidence",
  pluralDisplayName: "Safe Manning Evidences",
  description: "Evidence artifact attesting that a vessel meets safe-manning requirements for a given voyage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voyageId: str(),
    requiredCrewCount: int(),
    actualCrewCount: int(),
    attestedAt: ts(),
    compliant: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselManifest = defineObject({
  apiName: "VesselManifest",
  displayName: "Vessel Manifest",
  pluralDisplayName: "Vessel Manifests",
  description: "Manifest record for a vessel voyage including cargo, crew complement, and regulatory status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vesselImoNumber: str(),
    voyageNumber: str(),
    departurePort: str(),
    destinationPort: str(),
    manifestClosed: bool(),
    closedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewChangeSchedule = defineObject({
  apiName: "CrewChangeSchedule",
  displayName: "Crew Change Schedule",
  pluralDisplayName: "Crew Change Schedules",
  description: "Scheduled crew-change plan coordinating seafarer rotations between vessels and ports.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledDate: ts(),
    vesselImoNumber: str(),
    portOfChange: str(),
    crewCountOutgoing: int(),
    crewCountIncoming: int(),
    scheduleStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoCell = defineObject({
  apiName: "MurakumoCell",
  displayName: "Murakumo Cell",
  pluralDisplayName: "Murakumo Cells",
  description: "Executable boundary cell in the Murakumo runtime that declares collections, gates, and effects for crew operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellIndex: int(),
    murakumoNode: str(),
    gateCount: int(),
    gatesSatisfied: bool(),
    effectsPlanned: bool(),
    lastExecutedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSeafarerHoldsCertificate = defineLink({
  apiName: "seafarerHoldsCertificate",
  one: {
    object: objSeafarerRegistry,
    metadata: {
      apiName: "certificates",
      displayName: "certificates",
      pluralDisplayName: "certificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStcwCertificate,
    metadata: {
      apiName: "holder",
      displayName: "holder",
      pluralDisplayName: "holder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCertificateSupportsEvidence = defineLink({
  apiName: "certificateSupportsEvidence",
  one: {
    object: objStcwCertificate,
    metadata: {
      apiName: "supportingCertificates",
      displayName: "supportingCertificates",
      pluralDisplayName: "supportingCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafeManningEvidence,
    metadata: {
      apiName: "evidence",
      displayName: "evidence",
      pluralDisplayName: "evidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceCoversManifest = defineLink({
  apiName: "evidenceCoversManifest",
  one: {
    object: objSafeManningEvidence,
    metadata: {
      apiName: "coveredManifests",
      displayName: "coveredManifests",
      pluralDisplayName: "coveredManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselManifest,
    metadata: {
      apiName: "evidence",
      displayName: "evidence",
      pluralDisplayName: "evidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestSchedulesChange = defineLink({
  apiName: "manifestSchedulesChange",
  one: {
    object: objVesselManifest,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewChangeSchedule,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleAssignsSeafarer = defineLink({
  apiName: "scheduleAssignsSeafarer",
  one: {
    object: objCrewChangeSchedule,
    metadata: {
      apiName: "assignedSeafarers",
      displayName: "assignedSeafarers",
      pluralDisplayName: "assignedSeafarers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeafarerRegistry,
    metadata: {
      apiName: "schedule",
      displayName: "schedule",
      pluralDisplayName: "schedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "maritimeCrewOperationsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "maritimeCrewOperationsGovernedRecords",
      displayName: "maritimeCrewOperationsGovernedRecords",
      pluralDisplayName: "maritimeCrewOperationsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeafarerRegistry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "maritimeCrewOperationsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "maritimeCrewOperationsDomainItems",
      displayName: "maritimeCrewOperationsDomainItems",
      pluralDisplayName: "maritimeCrewOperationsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeafarerRegistry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSeafarer = defineCreateObjectAction({
  objectType: objSeafarerRegistry,
  apiName: "register-seafarer",
  displayName: "Register Seafarer",
  description: "Enroll a new seafarer into the registry with identity, rank, and home port details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fullLegalName: reqStr(),
    nationalityCode: reqStr(),
    rank: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStcwExpiry = defineCreateObjectAction({
  objectType: objStcwCertificate,
  apiName: "verify-stcw-expiry",
  displayName: "Verify STCW Expiry",
  description: "Check whether a certificate is expired or approaching expiry and flag for renewal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    competencyLevel: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestSafeManning = defineCreateObjectAction({
  objectType: objSafeManningEvidence,
  apiName: "attest-safe-manning",
  displayName: "Attest Safe Manning",
  description: "Create or update safe-manning evidence for a voyage, validating crew count against requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voyageId: reqStr(),
    requiredCrewCount: reqInt(),
    actualCrewCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseVesselManifest = defineCreateObjectAction({
  objectType: objVesselManifest,
  apiName: "close-vessel-manifest",
  displayName: "Close Vessel Manifest",
  description: "Close an open vessel manifest, recording the closure timestamp and final status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vesselImoNumber: reqStr(),
    voyageNumber: reqStr(),
    departurePort: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCrewChange = defineCreateObjectAction({
  objectType: objCrewChangeSchedule,
  apiName: "schedule-crew-change",
  displayName: "Schedule Crew Change",
  description: "Create a new crew-change schedule linking outgoing and incoming seafarers to a vessel and port.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledDate: reqTs(),
    vesselImoNumber: reqStr(),
    portOfChange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMurakumoCell = defineCreateObjectAction({
  objectType: objMurakumoCell,
  apiName: "execute-murakumo-cell",
  displayName: "Execute Murakumo Cell",
  description: "Attempt to execute a Murakumo cell; blocked if any required gate is unattested.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellIndex: reqInt(),
    murakumoNode: reqStr(),
    gateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
