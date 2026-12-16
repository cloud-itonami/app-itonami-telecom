<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-telecom — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-telecom-v1`
- **Display Name**: Telecom Service Provisioning Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `telecomProvisioningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `telecomProvisioningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Subscriber` (PK: `entityId`) — A telecom subscriber registered in the eTOM Customer domain, representing an individual or entity with active service entitlements.
- `SimCard` (PK: `entityId`) — A physical or eSIM card managed through the telecom provisioning pipeline, tracked from allocation through activation.
- `NetworkResource` (PK: `entityId`) — A network resource (RAN element, spectrum allocation, or inventory item) managed under the Phase 2 resource domain.
- `ServiceOrder` (PK: `entityId`) — A service order representing a customer request for telecom service activation, modification, or termination.
- `ProvisioningTask` (PK: `entityId`) — A discrete provisioning task executed by the Python worker, corresponding to one of the 8 eTOM task types.
- `CustodyRecord` (PK: `entityId`) — An immutable custody chain entry recording the provenance and transfer of a telecom artifact between systems.
