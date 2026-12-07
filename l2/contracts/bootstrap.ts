/// <mls fileReference="_102029_/l2/contracts/bootstrap.ts" enhancement="_blank" />

import type { ProjectNavigationEntry, ProjectPageHelpStep } from '/_102029_/l2/runtimeConfigTypes.js';

export type MasterFrontendShellMode = 'spa' | 'pwa';

export type MasterFrontendDeviceKind = 'desktop' | 'mobile';

export type MasterFrontendAsideMode = 'inline' | 'drawer' | 'fullscreen';

export type Platform = "web" | "mobile";

export type ISkillConfig = "layer1" | "layer2" | "layer3" | "layer4" | "contract" | "architecture" | "definition";

export type PathConfig = {
  sharedPath: string
  sharedSkill: string
}

export type ISkill = Partial<Record<ISkillConfig, {skillPath:string[]}>>

export type IPaths = Partial<Record<Platform, PathConfig>>

export interface IGenomeConfig {
  device: MasterFrontendDeviceKind,
  designSystem: string,
  layout: string,
}

export interface MasterFrontendRegionVisibility {
  header: boolean;
  aside: boolean;
  content: boolean;
}

export type MasterFrontendRegionName = 'header' | 'aside' | 'content';

export interface MasterFrontendLayoutConfig {
  regions: {
    desktop: MasterFrontendRegionVisibility;
    mobile: MasterFrontendRegionVisibility;
  };
  asideMode: {
    desktop: MasterFrontendAsideMode;
    mobile: MasterFrontendAsideMode;
  };
  asideSize?: {
    desktopWidthPx?: number;
    drawerWidthPx?: number;
  };
}

export interface MasterFrontendRegionRendererConfig {
  entrypoint: string;
  tag: string;
}

export interface MasterFrontendDynamicRegionConfig {
  renderer: MasterFrontendRegionRendererConfig;
  widthPx?: number;
  /** Fixed header band height. Equal values across profiles = no layout shift on switch. */
  heightPx?: number;
  source?: string;
  switchWithoutRouteReload?: boolean;
  props?: Record<string, unknown>;
  brand?: Record<string, unknown>;
  component?: string;
  appsMenuSource?: string;
  [key: string]: unknown;
}

export interface MasterFrontendShellRegionProfiles {
  activeProfile: string;
  switchWithoutRouteReload?: boolean;
  profiles: Record<string, MasterFrontendDynamicRegionConfig>;
}

export interface MasterFrontendClientShellConfig {
  mode: MasterFrontendShellMode;
  activeProfile?: string;
  runtimeControls?: Record<string, string>;
  regions: {
    header?: MasterFrontendShellRegionProfiles;
    aside?: MasterFrontendShellRegionProfiles;
  };
}

export type MasterFrontendRouteMatchMode = 'exact' | 'prefix';

export interface MasterFrontendRouteDefinition {
  path: string;
  entrypoint: string;
  tag: string;
  title: string;
  aliases?: string[];
  loadingKey?: string;
  preload?: boolean;
  matchMode?: MasterFrontendRouteMatchMode;
  /** Title per module language, keyed by language code. The L2 writes it, the runtime only reads it. */
  titles?: Record<string, string>;
  help?: ProjectPageHelpStep[];
}

export interface MasterFrontendModuleFrontendDefinition {
  pageTitle?: string;
  device?: MasterFrontendDeviceKind;
  navigation?: ProjectNavigationEntry[];
  routes: MasterFrontendRouteDefinition[];
  headerRenderer?: MasterFrontendRegionRendererConfig;
  asideRenderer?: MasterFrontendRegionRendererConfig;
}

export interface MasterFrontendModuleShellPreferences {
  layout?: Partial<MasterFrontendLayoutConfig>;
}

export interface MasterFrontendBootConfig {
  projectId: string;
  /**
   * The environment mode the SERVER resolved for this project (`production | homologation | development |
   * presentation`). The client only displays it; it never decides it. Absent on a runtime older than the
   * modes.
   */
  appEnv?: string;
  moduleId: string;
  basePath: string;
  shellMode: MasterFrontendShellMode;
  device: MasterFrontendDeviceKind;
  languages?: string[];
  designSystem?: string;
  designSystems?: string[];
  routes: MasterFrontendRouteDefinition[];
  headerEntrypoint?: string;
  headerTag?: string;
  asideEntrypoint?: string;
  asideTag?: string;
  pageTitle?: string;
  navigation?: ProjectNavigationEntry[];
  moduleLinks?: ProjectNavigationEntry[];
  layout: MasterFrontendLayoutConfig;
  clientShell?: MasterFrontendClientShellConfig;
  /** Present only when server onboarding is enabled. Paths belong to the client module, not the page being served. */
  onboarding?: {
    entryPath: string;
    moduleBasePath: string;
  };
}

export type MasterFrontendInteractionMode = 'blocking' | 'silent';
export type MasterFrontendBusyPhase = 'idle' | 'subtle' | 'dimmed';

export interface MasterFrontendNormalizedError {
  code: string;
  message: string;
  details?: unknown;
}

export interface MasterFrontendBlockingErrorState {
  title: string;
  error: MasterFrontendNormalizedError;
  canRetry: boolean;
}

export interface MasterFrontendInteractionState {
  busy: boolean;
  busyPhase: MasterFrontendBusyPhase;
  busyLabel?: string;
  clearContentWhileBusy: boolean;
  blockingError?: MasterFrontendBlockingErrorState;
}

declare global {
  interface Window {
    collabMasterFrontendShellControls?: {
      toggleAside: () => void;
      openAside: () => void;
      closeAside: () => void;
      setHeaderRenderer: (renderer: MasterFrontendRegionRendererConfig, props?: Record<string, unknown>) => Promise<void>;
      setAsideRenderer: (renderer: MasterFrontendRegionRendererConfig, props?: Record<string, unknown>) => Promise<void>;
      setShellProfile: (profileName: string) => Promise<void>;
    };
    /** Unified nav3 (runtime): content-region tabs hosting arbitrary elements. */
    collabRuntimeNav3?: {
      openTab: (tab: { id: string; title: string; element: unknown; closable?: boolean }) => void;
      closeTab: (id: string) => void;
      activateTab: (id: string) => void;
      listTabs: () => string[];
      /** Id of the tab the bar is showing (`app` or `mod-<basePath>`). */
      activeTab: () => string;
      /**
       * The element hosted by the tab on screen (an HTMLElement; typed unknown like `openTab`): the app region host
       * for `app`, the element given to `openTab` otherwise. Null while it is not rendered yet. A change of tab is
       * announced on window as `collab-nav3-tab-change`.
       */
      activeTabElement?: () => unknown;
      togglePin: (id: string) => void;
      isPinned: (id: string) => boolean;
    };
  }

  interface Window {
    collabBoot?: MasterFrontendBootConfig;
    collabRouteChunkCache?: Set<string>;
    collabRouteChunkPromises?: Map<string, Promise<unknown>>;
    collabMasterFrontendInteractionState?: MasterFrontendInteractionState;
    isTraceLazy?: boolean;
  }
}
