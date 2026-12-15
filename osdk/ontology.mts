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
  description: "Common governed interface for cloud-itonami/app-itonami-crew under ADR-2608130100 and ADR-0093.",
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

export const objSeafarerRegistry = defineObject({
  apiName: "SeafarerRegistry",
  displayName: "Seafarer Registry",
  pluralDisplayName: "Seafarer Registrys",
  description: "Canonical record of a registered seafarer including identity, rank, and active vessel assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fullShimei: str(),
    kaiinKubetsu: str(),
    shusshinKuni: str(),
    torokushaBango: str(),
    activeVesselId: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStcwCertificate = defineObject({
  apiName: "StcwCertificate",
  displayName: "STCW Certificate",
  pluralDisplayName: "STCW Certificates",
  description: "Record of a seafarer's STCW competency certificate with validity tracking and expiry gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shoShuBango: str(),
    stcwShuRui: str(),
    hasseiKaijo: ts(),
    shikoKigen: ts(),
    shusshinKuni: str(),
    seafarerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafeManningEvidence = defineObject({
  apiName: "SafeManningEvidence",
  displayName: "Safe Manning Evidence",
  pluralDisplayName: "Safe Manning Evidences",
  description: "Evidence record demonstrating compliance with safe-manning requirements for a vessel at a given point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    funeId: str(),
    shomeiBiki: int(),
    shomeiKaisai: ts(),
    gokakuStatus: bool(),
    shouSaishaShu: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewChangeSchedule = defineObject({
  apiName: "CrewChangeSchedule",
  displayName: "Crew Change Schedule",
  pluralDisplayName: "Crew Change Schedules",
  description: "Scheduled crew rotation or vessel change event with timing, port, and personnel assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    funeId: str(),
    koukaiMachi: ts(),
    koukaiShutsugou: ts(),
    yoteiKaisuu: int(),
    kakuninStatus: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselManifest = defineObject({
  apiName: "VesselManifest",
  displayName: "Vessel Manifest",
  pluralDisplayName: "Vessel Manifests",
  description: "Cargo or personnel manifest record associated with a vessel voyage or port call.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    funeId: str(),
    voyageId: str(),
    saiinSuu: int(),
    shukkoKaijo: ts(),
    shakkoKaitou: ts(),
    shomeiKubun: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoCell = defineObject({
  apiName: "MurakumoCell",
  displayName: "Murakumo Cell",
  pluralDisplayName: "Murakumo Cells",
  description: "Executable boundary cell in the murakumo node graph that declares collections, gates, and planned effects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellName: str(),
    shoshoCollection: str(),
    murakumoNode: str(),
    gateCount: int(),
    gatesAttested: bool(),
    plannedEffects: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkVesselHasSafeManning = defineLink({
  apiName: "vesselHasSafeManning",
  one: {
    object: objVesselManifest,
    metadata: {
      apiName: "safeManningRecords",
      displayName: "safeManningRecords",
      pluralDisplayName: "safeManningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafeManningEvidence,
    metadata: {
      apiName: "vesselManifest",
      displayName: "vesselManifest",
      pluralDisplayName: "vesselManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewChangeForVessel = defineLink({
  apiName: "crewChangeForVessel",
  one: {
    object: objCrewChangeSchedule,
    metadata: {
      apiName: "crewChanges",
      displayName: "crewChanges",
      pluralDisplayName: "crewChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselManifest,
    metadata: {
      apiName: "vessel",
      displayName: "vessel",
      pluralDisplayName: "vessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMurakumoCellGatesSafeManning = defineLink({
  apiName: "murakumoCellGatesSafeManning",
  one: {
    object: objMurakumoCell,
    metadata: {
      apiName: "gatedEvidence",
      displayName: "gatedEvidence",
      pluralDisplayName: "gatedEvidence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafeManningEvidence,
    metadata: {
      apiName: "gatingCell",
      displayName: "gatingCell",
      pluralDisplayName: "gatingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeafarerAssignedToVoyage = defineLink({
  apiName: "seafarerAssignedToVoyage",
  one: {
    object: objSeafarerRegistry,
    metadata: {
      apiName: "voyageAssignments",
      displayName: "voyageAssignments",
      pluralDisplayName: "voyageAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselManifest,
    metadata: {
      apiName: "seafarer",
      displayName: "seafarer",
      pluralDisplayName: "seafarer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSeafarer = defineCreateObjectAction({
  objectType: objSeafarerRegistry,
  apiName: "register-seafarer",
  displayName: "Register Seafarer",
  description: "Create or update a seafarer registry entry with identity, rank, and certification references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fullShimei: reqStr(),
    kaiinKubetsu: reqStr(),
    shusshinKuni: reqStr(),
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
  description: "Check certificate validity against current date and flag any approaching or past expiry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shoShuBango: reqStr(),
    stcwShuRui: reqStr(),
    hasseiKaijo: reqTs(),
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
  description: "Record or update safe-manning evidence for a vessel, validating gate requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    funeId: reqStr(),
    shomeiBiki: reqInt(),
    shomeiKaisai: reqTs(),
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
  description: "Create or modify a crew-change schedule entry with port, timing, and personnel counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    funeId: reqStr(),
    koukaiMachi: reqTs(),
    koukaiShutsugou: reqTs(),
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
  description: "Evaluate cell gates and, if all attested, plan and execute the cell's effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellName: reqStr(),
    shoshoCollection: reqStr(),
    murakumoNode: reqStr(),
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
  description: "Finalize a voyage manifest by recording arrival time and confirming item counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    funeId: reqStr(),
    voyageId: reqStr(),
    saiinSuu: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
