import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRecord } from './ProductionRecord.js';
import type { DistributionSchedule } from './DistributionSchedule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PublicationMasthead {
  export type PropertyKeys =
    | 'circulationCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicClassification'
    | 'issnCode'
    | 'mastheadName'
    | 'registrationDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly distributionSchedules: DistributionSchedule.ObjectSet;
    readonly productionRecords: ProductionRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CirculationCount'
     */
    readonly circulationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicClassification'
     */
    readonly isicClassification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssnCode'
     */
    readonly issnCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MastheadName'
     */
    readonly mastheadName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PublicationMasthead, PublicationMasthead.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicationMasthead.Props = keyof PublicationMasthead.Props,
  > = $Osdk.Instance<PublicationMasthead, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicationMasthead.Props = keyof PublicationMasthead.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PublicationMasthead extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PublicationMasthead';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PublicationMasthead.ObjectSet;
    props: PublicationMasthead.Props;
    linksType: PublicationMasthead.Links;
    strictProps: PublicationMasthead.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PublicationMasthead';
    description: 'A registered newspaper, journal, or periodical masthead that serves as the anchor entity for all publishing operations.';
    displayName: 'Publication Masthead';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      distributionSchedules: $ObjectMetadata.Link<DistributionSchedule, true>;
      productionRecords: $ObjectMetadata.Link<ProductionRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CirculationCount'
       */
      circulationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicClassification'
       */
      isicClassification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssnCode'
       */
      issnCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MastheadName'
       */
      mastheadName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.PublicationMasthead';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PublicationMasthead = {
  type: 'object',
  apiName: 'PublicationMasthead',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PublicationMasthead',
  },
} satisfies PublicationMasthead & { internalDoNotUseMetadata: { rid: string } } as PublicationMasthead;
