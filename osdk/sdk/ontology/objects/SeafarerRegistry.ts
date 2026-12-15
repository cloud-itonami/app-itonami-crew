import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StcwCertificate } from './StcwCertificate.js';
import type { VesselManifest } from './VesselManifest.js';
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

export namespace SeafarerRegistry {
  export type PropertyKeys =
    | 'activeVesselId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fullShimei'
    | 'governanceStatus'
    | 'kaiinKubetsu'
    | 'lastUpdated'
    | 'shusshinKuni'
    | 'torokushaBango'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificates: StcwCertificate.ObjectSet;
    readonly voyageAssignments: VesselManifest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveVesselId'
     */
    readonly activeVesselId: $PropType['string'] | undefined;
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
     *   display name: 'FullShimei'
     */
    readonly fullShimei: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KaiinKubetsu'
     */
    readonly kaiinKubetsu: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShusshinKuni'
     */
    readonly shusshinKuni: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TorokushaBango'
     */
    readonly torokushaBango: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SeafarerRegistry, SeafarerRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeafarerRegistry.Props = keyof SeafarerRegistry.Props,
  > = $Osdk.Instance<SeafarerRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SeafarerRegistry.Props = keyof SeafarerRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SeafarerRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SeafarerRegistry';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SeafarerRegistry.ObjectSet;
    props: SeafarerRegistry.Props;
    linksType: SeafarerRegistry.Links;
    strictProps: SeafarerRegistry.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SeafarerRegistry';
    description: 'Canonical record of a registered seafarer including identity, rank, and active vessel assignments.';
    displayName: 'Seafarer Registry';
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
      certificates: $ObjectMetadata.Link<StcwCertificate, true>;
      voyageAssignments: $ObjectMetadata.Link<VesselManifest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveVesselId'
       */
      activeVesselId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FullShimei'
       */
      fullShimei: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KaiinKubetsu'
       */
      kaiinKubetsu: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShusshinKuni'
       */
      shusshinKuni: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TorokushaBango'
       */
      torokushaBango: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.SeafarerRegistry';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SeafarerRegistry = {
  type: 'object',
  apiName: 'SeafarerRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SeafarerRegistry',
  },
} satisfies SeafarerRegistry & { internalDoNotUseMetadata: { rid: string } } as SeafarerRegistry;
