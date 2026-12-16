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

export const objSubscriber = defineObject({
  apiName: "Subscriber",
  displayName: "Subscriber",
  pluralDisplayName: "Subscribers",
  description: "A telecom subscriber registered in the eTOM Customer domain, representing an individual or entity with active service entitlements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    msisdn: str(),
    iccid: str(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    planTier: str(),
    creditBalance: dbl(),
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

export const objSimCard = defineObject({
  apiName: "SimCard",
  displayName: "SIM Card",
  pluralDisplayName: "SIM Cards",
  description: "A physical or eSIM card managed through the telecom provisioning pipeline, tracked from allocation through activation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iccid: str(),
    imsi: str(),
    activationTimestamp: ts(),
    isActive: bool(),
    batchId: str(),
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

export const objNetworkResource = defineObject({
  apiName: "NetworkResource",
  displayName: "Network Resource",
  pluralDisplayName: "Network Resources",
  description: "A network resource (RAN element, spectrum allocation, or inventory item) managed under the Phase 2 resource domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceType: str(),
    capacityUnits: int(),
    allocatedUnits: int(),
    lastAllocationTimestamp: ts(),
    isOperational: bool(),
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

export const objServiceOrder = defineObject({
  apiName: "ServiceOrder",
  displayName: "Service Order",
  pluralDisplayName: "Service Orders",
  description: "A service order representing a customer request for telecom service activation, modification, or termination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderType: str(),
    requestedTimestamp: ts(),
    completionTimestamp: ts(),
    isFulfilled: bool(),
    priorityLevel: int(),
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

export const objProvisioningTask = defineObject({
  apiName: "ProvisioningTask",
  displayName: "Provisioning Task",
  pluralDisplayName: "Provisioning Tasks",
  description: "A discrete provisioning task executed by the Python worker, corresponding to one of the 8 eTOM task types.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    startedTimestamp: ts(),
    completedTimestamp: ts(),
    isCompleted: bool(),
    retryCount: int(),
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

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "An immutable custody chain entry recording the provenance and transfer of a telecom artifact between systems.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceSystem: str(),
    targetSystem: str(),
    transferTimestamp: ts(),
    isVerified: bool(),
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

export const linkSubscriberHasSimCard = defineLink({
  apiName: "subscriberHasSimCard",
  one: {
    object: objSubscriber,
    metadata: {
      apiName: "simCards",
      displayName: "simCards",
      pluralDisplayName: "simCards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimCard,
    metadata: {
      apiName: "subscriber",
      displayName: "subscriber",
      pluralDisplayName: "subscriber",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceOrderTriggersProvisioning = defineLink({
  apiName: "serviceOrderTriggersProvisioning",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "provisioningTasks",
      displayName: "provisioningTasks",
      pluralDisplayName: "provisioningTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisioningTask,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvisioningTaskAllocatesResource = defineLink({
  apiName: "provisioningTaskAllocatesResource",
  one: {
    object: objProvisioningTask,
    metadata: {
      apiName: "allocatedResources",
      displayName: "allocatedResources",
      pluralDisplayName: "allocatedResources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkResource,
    metadata: {
      apiName: "provisioningTask",
      displayName: "provisioningTask",
      pluralDisplayName: "provisioningTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustodyRecordTracksArtifact = defineLink({
  apiName: "custodyRecordTracksArtifact",
  one: {
    object: objCustodyRecord,
    metadata: {
      apiName: "trackedTasks",
      displayName: "trackedTasks",
      pluralDisplayName: "trackedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisioningTask,
    metadata: {
      apiName: "custodyRecord",
      displayName: "custodyRecord",
      pluralDisplayName: "custodyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimCardAssignedToResource = defineLink({
  apiName: "simCardAssignedToResource",
  one: {
    object: objSimCard,
    metadata: {
      apiName: "assignedResources",
      displayName: "assignedResources",
      pluralDisplayName: "assignedResources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkResource,
    metadata: {
      apiName: "simCard",
      displayName: "simCard",
      pluralDisplayName: "simCard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "telecomProvisioningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "telecomProvisioningGovernedRecords",
      displayName: "telecomProvisioningGovernedRecords",
      pluralDisplayName: "telecomProvisioningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubscriber,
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
  apiName: "telecomProvisioningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "telecomProvisioningDomainItems",
      displayName: "telecomProvisioningDomainItems",
      pluralDisplayName: "telecomProvisioningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubscriber,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOnboardSubscriber = defineCreateObjectAction({
  objectType: objSubscriber,
  apiName: "onboard-subscriber",
  displayName: "Onboard Subscriber",
  description: "Registers a new subscriber in the telecom system, creating the subscriber record and triggering SIM card allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    msisdn: reqStr(),
    iccid: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitServiceOrder = defineCreateObjectAction({
  objectType: objServiceOrder,
  apiName: "submit-service-order",
  displayName: "Submit Service Order",
  description: "Creates a new service order for activation, modification, or termination of telecom services.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    requestedTimestamp: reqTs(),
    completionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateNetworkResource = defineCreateObjectAction({
  objectType: objNetworkResource,
  apiName: "allocate-network-resource",
  displayName: "Allocate Network Resource",
  description: "Allocates capacity from a network resource to fulfill a provisioning requirement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceType: reqStr(),
    capacityUnits: reqInt(),
    allocatedUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteProvisioningTask = defineCreateObjectAction({
  objectType: objProvisioningTask,
  apiName: "complete-provisioning-task",
  displayName: "Complete Provisioning Task",
  description: "Marks a provisioning task as completed and records the execution outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    startedTimestamp: reqTs(),
    completedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCustodyChain = defineCreateObjectAction({
  objectType: objCustodyRecord,
  apiName: "verify-custody-chain",
  displayName: "Verify Custody Chain",
  description: "Validates the integrity of a custody chain by checking the validation digest against the source and target systems.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceSystem: reqStr(),
    targetSystem: reqStr(),
    transferTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSimCard = defineCreateObjectAction({
  objectType: objSimCard,
  apiName: "activate-sim-card",
  displayName: "Activate SIM Card",
  description: "Activates a SIM card and binds it to a subscriber record for service delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iccid: reqStr(),
    imsi: reqStr(),
    activationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
