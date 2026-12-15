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
  description: "Common governed interface for cloud-itonami/app-itonami-telecom under ADR-2608130100 and ADR-0093.",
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

export const objSubscriber = defineObject({
  apiName: "Subscriber",
  displayName: "Subscriber",
  pluralDisplayName: "Subscribers",
  description: "An individual or entity contracted for telecommunications services under eTOM Customer Management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    registrationTimestamp: ts(),
    piiHash: str(),
    creditScore: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimCard = defineObject({
  apiName: "SimCard",
  displayName: "SIM Card",
  pluralDisplayName: "SIM Cards",
  description: "A physical or eSIM card issued to a subscriber for network authentication and service access.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iccid: str(),
    imsi: str(),
    activationTimestamp: ts(),
    msisdn: str(),
    isActivated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceOrder = defineObject({
  apiName: "ServiceOrder",
  displayName: "Service Order",
  pluralDisplayName: "Service Orders",
  description: "A provisioning order that tracks the lifecycle of a service request from submission to completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderType: str(),
    requestedService: str(),
    submittedTimestamp: ts(),
    completedTimestamp: ts(),
    priority: int(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkResource = defineObject({
  apiName: "NetworkResource",
  displayName: "Network Resource",
  pluralDisplayName: "Network Resources",
  description: "A physical or logical network resource such as RAN equipment, spectrum allocation, or inventory item.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceType: str(),
    locationCode: str(),
    capacityUnits: int(),
    allocatedUnits: int(),
    commissionedTimestamp: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningTask = defineObject({
  apiName: "ProvisioningTask",
  displayName: "Provisioning Task",
  pluralDisplayName: "Provisioning Tasks",
  description: "A discrete unit of work within the provisioning pipeline, corresponding to one of the eight eTOM task types.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskType: str(),
    status: str(),
    startedTimestamp: ts(),
    finishedTimestamp: ts(),
    retryCount: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyRecord = defineObject({
  apiName: "CustodyRecord",
  displayName: "Custody Record",
  pluralDisplayName: "Custody Records",
  description: "An immutable record of data provenance and custody chain for migration and compliance verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepository: str(),
    sourceCommit: str(),
    extractionTimestamp: ts(),
    verifiedTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkServiceOrderForSubscriber = defineLink({
  apiName: "serviceOrderForSubscriber",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "serviceOrders",
      displayName: "serviceOrders",
      pluralDisplayName: "serviceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubscriber,
    metadata: {
      apiName: "subscriber",
      displayName: "subscriber",
      pluralDisplayName: "subscriber",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceOrderRequiresResource = defineLink({
  apiName: "serviceOrderRequiresResource",
  one: {
    object: objServiceOrder,
    metadata: {
      apiName: "requiredResources",
      displayName: "requiredResources",
      pluralDisplayName: "requiredResources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkResource,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvisioningTaskBelongsToOrder = defineLink({
  apiName: "provisioningTaskBelongsToOrder",
  one: {
    object: objProvisioningTask,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceOrder,
    metadata: {
      apiName: "serviceOrder",
      displayName: "serviceOrder",
      pluralDisplayName: "serviceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustodyRecordCoversArtifact = defineLink({
  apiName: "custodyRecordCoversArtifact",
  one: {
    object: objCustodyRecord,
    metadata: {
      apiName: "coveredTasks",
      displayName: "coveredTasks",
      pluralDisplayName: "coveredTasks",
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

export const actionOnboardSubscriber = defineCreateObjectAction({
  objectType: objSubscriber,
  apiName: "onboard-subscriber",
  displayName: "Onboard Subscriber",
  description: "Creates a new subscriber record with PII hashing and credit evaluation, initiating the eTOM Customer Management onboarding flow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Activates a SIM card by binding it to a subscriber, assigning MSISDN, and triggering network registration.",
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

export const actionSubmitServiceOrder = defineCreateObjectAction({
  objectType: objServiceOrder,
  apiName: "submit-service-order",
  displayName: "Submit Service Order",
  description: "Creates a new service order for a subscriber, validating eligibility and allocating initial network resources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    requestedService: reqStr(),
    submittedTimestamp: reqTs(),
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
  description: "Reserves capacity on a network resource for a pending service order, updating allocation counts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resourceType: reqStr(),
    locationCode: reqStr(),
    capacityUnits: reqInt(),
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
  description: "Marks a provisioning task as completed, records the finish timestamp, and advances the parent service order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskType: reqStr(),
    status: reqStr(),
    startedTimestamp: reqTs(),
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
  description: "Runs custody verification against the source repository commit to confirm data provenance integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepository: reqStr(),
    sourceCommit: reqStr(),
    extractionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
