<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-crew — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-crew-v1`
- **Display Name**: Crew & STCW Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `maritimeCrewOperationsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `maritimeCrewOperationsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SeafarerRegistry` (PK: `entityId`) — Canonical record of a registered seafarer including identity, rank, and home port.
- `StcwCertificate` (PK: `entityId`) — STCW (Standards of Training, Certification and Watchkeeping) certificate issued to a seafarer.
- `SafeManningEvidence` (PK: `entityId`) — Evidence artifact attesting that a vessel meets safe-manning requirements for a given voyage.
- `VesselManifest` (PK: `entityId`) — Manifest record for a vessel voyage including cargo, crew complement, and regulatory status.
- `CrewChangeSchedule` (PK: `entityId`) — Scheduled crew-change plan coordinating seafarer rotations between vessels and ports.
- `MurakumoCell` (PK: `entityId`) — Executable boundary cell in the Murakumo runtime that declares collections, gates, and effects for crew operations.
