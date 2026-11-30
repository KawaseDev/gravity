// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (14_terminal_settings_onboarding)
 * Description: Terminal store, settings modal, onboarding UI
 * Top-level functions: 351 | JSX elements: 1520 | Exports: 194 | Imports from 13 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  codeiumCommonPb,
  clone,
  create,
  useAgentManagerServices,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  analyticsEvents,
  uiErrorIds,
  Emitter3,
  parseUri,
  metaKey,
  isWeb,
  isNotFoundRpcError,
  normalizeUriKey,
  toJson,
  tryToFileUri,
} from "./04_protobuf_xstate_diff";
import {
  isPlainObject4,
  SHIFTED_KEY_MAP,
  getNormalizedBindingKey,
  resolveKeybindingModifiers,
  normalizeKeybindings,
  formatKeybinding,
  COMMAND_IDS,
  SIDEBAR_SELECT_ITEM_COMMANDS,
  BASE_COMMAND_METADATA,
  asWorkspaceUri,
  asWorkspaceUri2,
  useFeatureManager,
  parseJson,
  useLatestRef4,
  runtimeHosts,
  usePersistentState,
  ResourceSchema,
  matchesRuntimeHost,
  ResourcesSchema,
  isPwaRuntimeHost,
  ProjectSettingsSchema,
  ProjectSchema,
  HOST_SETTINGS_SCREENS,
  joinClassNames,
  DEFAULT_PROJECT_4K_MODE_COPY,
  normalizeModeCopyEntry,
  normalizeKeyEventCode,
  isKeybindingAllowed,
  UserConfigSchema,
  splitKeybindingSegments,
  PluginUserConfigSchema,
  getMendelStringProvider,
  isRemoteCustomizations,
  CascadePluginRemoteConfigTemplateSchema,
  PermissionGrantsSchema,
  isRemoteControl,
  connectErrorFrom,
  PluginSchema,
  UpdateCustomizationRequestSchema,
  JetboxWriteStateRequestSchema,
  PluginMcpUserConfigSchema,
  ObservableState,
  isMicrophonePolicyAllowed,
  DEFAULT_FEATURE_ENV_OVERRIDE,
  parseValidatedJson,
  isMicrophoneEnabledByQuery,
  serializeJsonState,
} from "./05_connectrpc_services";
import {
  selectSidebarProjectSections,
  formatQuotaBucket,
  ScreenReaderOnly,
  sanitizeUrl,
  initialTrajectorySummariesState,
  selectTrajectorySummaries,
  selectCurrentAuthState,
  setScriptSrc,
  selectSidebarProjectIds,
  resultEqualityCheck,
  useSidebarProjectLabel,
  useDispatch,
  useExtensionBridgeClient,
  useSelector,
  useObservableSelector,
  formatErrorMessage,
  locationAssign,
  useStoreState,
  useObservableState,
  SettingsContext,
  useSettingsState,
  useShowNotification,
  usePrefValue,
  usePrefValueStrict,
  useSettingsFeature,
  announceToScreenReader,
  selectIsBattleMode,
  skipToken,
  useCloudCodeService,
  usePrefersReducedMotion,
  useProjectManagementService,
  AgentWindowConfigurationContext,
  selectAgentScriptItem,
  isDev,
  getOsName,
} from "./06_redux_settings_zod";
import {
  SymbolIcon,
  getUnsupportedFileMessage,
  isUnsupportedRemoteFile,
  escapeRegExp,
  trustedResourceUrl,
} from "./07_icons_and_svg_primitives";
import {
  selectGeneralAdvancedExpanded,
  useStableCallback,
  applyCreditsUpdate,
  groupItemsByConversation,
  useListRunningItemsQuery,
  formatProjectResourceLabel,
  LoadingSpinner,
  PortalContainerProvider,
  GoogleGLogo,
  LogoComponent5,
  syncVoiceChimeVolume,
  getProjectResourceKey,
  useWindowFocused,
  showQuickPickAction,
  getConversationSelectedModel,
  upsertProjectResource,
  selectModelContextWindow,
  hasDuplicateProjectName,
  setOpen,
  activeTriggerProps,
  AgentServiceContext,
  useAnalyticsService,
  useRecordError,
  useMergedRefs,
  useRenderElement,
  subscribeVoiceTransport,
  stateAttributesMapping9,
  requestVoiceRecordings,
  setActiveScreen,
  navigateToProjectScreen,
  setSelectedCustomizationAuthority,
  selectActiveSettingsScreen,
  createChangeEventDetails,
  navigateToWorkspaceScreen,
  isWindows3,
  selectSettingsWorkspaceUri,
  setVoiceInputDevice,
  isMacintosh2,
  selectSettingsProjectId,
  setGeneralAdvancedExpanded,
  formatDuration,
  selectSettingsContextProjectId,
  selectSettingsNavigationTimestamp,
  useIsoLayoutEffect,
  selectCustomModelsState,
  getWindow,
  selectCreditsState,
  initialState6,
  uriFrom,
  selectBackgroundTaskCountIndex,
  usePortalContainer,
  selectVisibleModelConfigs,
  customModelsUpdated,
  selectModelCatalog,
  useGetMcpServerStatesQuery,
  voiceSessionSnapshot,
  resolveSelectedModelConfig,
  refreshMcpServerStates,
  selectOrchestratorModel,
  runningItemsApi,
  extractResourceFolderUris,
  useVoiceSession,
  useButton,
  uriFromFilePath,
  selectUserStatus,
  joinPath,
  getNormalizedFolderUri,
  voiceAudioPlayer,
  useBaseUiId,
  getProjectResourceLocation,
  useAgentServiceContext,
  getProjectFolderUris,
  removeProjectResource,
  getFolderUrisFromResources,
  contains,
  removeGoogle3ProjectResources,
  isUserFileResource,
  pluginConnectionsApi,
  getNormalizedFolderUris,
  selectLoadedProjectTimestamps,
  refreshPluginAuthProviders,
  resolvePathToFileUri,
  getWorkspaceDisplayName,
} from "./08_ui_primitives_floating_date";
import {
  MenuPortal,
  useButtonBaseProps,
  useValueChanged,
  Button,
  MenuTrigger,
  useBuildBindings,
  MenuPositioner,
  ContextMenu,
  LinkWrapper,
  MenuRadioGroup,
  MenuRadioItemIndicator,
  MenuRadioItem,
  MenuRoot,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  CompositeItem,
  ModalTitle,
  CompactTooltipBaseUi,
  Separator,
  ModalShell,
  Modal,
  hasHttpProtocol,
  setUrlSearchParam,
  MenuCheckboxItemIndicator,
  useOpenChangeComplete,
  HoverOverlay,
  useTransitionStatus,
  HoverOverlayTrigger,
  HoverOverlayPortal,
  HoverOverlayPositioner,
  useLinkOpenPolicy,
  MenuCheckboxItem,
  HoverOverlayPopup,
  usePreviewLinkClickHandler,
  MenuGroupLabel,
  Checkbox,
  MenuGroup,
  TruncatedPath,
  MenuItem,
  useScrollOverflow,
  MenuPopup,
  useControlled,
  useOptionalConversationAgentScript,
  style8,
  visuallyHiddenInput,
} from "./09_agent_state_and_modals";
import {
  useLogSettingChanged,
  useLogEvent,
  useLogClickEvent,
  createHubDefaultAgentSpec,
  DEFAULT_PERMISSION_PRESETS,
  useStableUuid,
  toAgentPermissionPresetEnum,
  permissionPresets,
  isSandboxPermissionPreset,
  formatAutoExecutionPolicyLabel,
  mapAutoExecutionToPreset,
  permissionPresetV2,
  useSandboxSupport,
  permissionPresetToSettings,
  usePermissionPresets,
  useOpenUrlHandlers,
  isAutoExecOptionAllowed,
  extractMcpAllowlistIds,
  clampFileAccessPolicy,
  AgentWindowConfigContext,
  useAdminSettingsPolicy,
  isFileAccessPolicyAllowed,
  clampAutoExecutionPolicy,
  useAgentWindowConfig,
  useOpenPluginPage,
  useSandboxHiddenPresetNotice,
} from "./10_window_render_artifacts";
import {
  useIsMobileLayout,
  BottomSheet,
  PopoverItem,
  Popover,
  PopoverTrigger2,
  PopoverContent,
  useConversationBackendType,
} from "./11_tanstack_dnd_browser_history";
import {
  useCurrentProjectId,
  useOpenConversation,
  useIsAuxPaneRedesignEnabled,
  orSharedEmptyArray,
  useUpdateSearchParams,
  useJsonStableMemo,
  useIsTouchInput,
} from "./12_comments_find_editor";
import {
  stringifyValue,
  ApplicationSettingsPage,
  AppearanceSettingsPage,
  SettingsErrorCard,
  SearchInput,
  BrowserSettingsPage,
  BypassSettingsPage,
  ConsoleTelemetrySection,
  AccountSettingsNavItem,
  CollapsibleSettingsSection,
  CustomFlagsSection,
  FeatureEnvironmentOverrideSection,
  AccountSettingsPage,
  PrefToggleSettingRow,
  VoiceModeSection,
  useCopyToClipboard,
  useIsSettingVisible,
  useSettingsScreens,
  CommandSetupScriptInput,
  SettingsPageLayout,
  getSettingsScreenLabel,
  useRegisterFieldControl,
  SettingsCard,
  SelectDropdown,
  FormContext,
  SettingsRow,
  SettingsDropdownRow,
  SettingsSection,
  CompositeRoot,
  SettingsCardContent,
  ToggleSwitch,
  SettingItem,
  SettingsScreenSections,
  usePermissionGrantItems,
  PermissionGrantsEditor,
  useCascadeAutoExecutionPolicy,
  stateAttributesMapping7,
  useFieldRootContext,
  isWebviewBrowserSubagentEnabled,
  useLabelableContext,
  useLabelableId,
  defaultSettingsRegistry,
  useDebouncedInputSave,
  useBrowserSettingsVisibility,
  CompactSettingsLayoutContext,
  getVisibleSettingsScreens,
} from "./13_dev_controls_and_flags";
import { createTerminalProcess, listTerminalProcesses } from "./16_customizations_fastpick_sidebar";
export let CustomizationTokenBars;
export let ButtonLink;
export let TerminalStoreContext;
export let InteractiveFolderPickerContextProvider;
export let QuickInputBoxContext;
export let RadioGroup;
export let ProvideFeedbackSettingsScreen;
export let McpTemplateList;
export let ResourceIcon;
export let RadioRoot;
export let ProjectFolderList;
export let SplitPane;
export let OverlayScrollbar;
export let SettingsView;
export let InlineEditableTitle;
export let CloudResourceDisclosureModal;
export let useCustomizationScopes;
export let QuickInputBoxContextProvider;
export let TerminalStoreProvider;
export let ScrollAnchorPreserver;
export let useConversationTerminals;
export let useConversationActiveTerminalId;
export let useQuickInputHelpers;
export let useProjectTerminals;
export let OrchestratorPickerRows;
export let AddProjectFolderButton;
export let useIsTerminalWorkspaceLoaded;
export let useSidecarViews;
export let useIsConversationTerminalsLoaded;
export let UnavailableFoldersProvider;
export let useProjectActiveTerminalId;
export let usePushCustomModelsUpdate;
export let useConversationTerminalScope;
export let getSidecarProjectId;
export let useProjectUnavailableFolders;
export let useLoadAndWatchTerminals;
export let useMcpConfigFile;
export let useCurrentProjectResources;
export let useSyncProjectUnavailableFolders;
export let DismissibleErrorBanner;
export let useProjectConversationCounts;
export let useMcpOAuthHandlers;
export let useMcpServerActions;
export let SettingsModalProvider;
export let useOnShowSettingsModal;
export let McpConfigModal;
export let DeleteProjectModal;
export let useOnHideSettingsModal;
export let DiagnosticsServiceProvider;
export let DiagnosticsServiceContext;
export let useProject4kCustomFlags;
export let useListTerminals;
export let modelEffortMetadataCache;
export let useViewActiveTerminalId;
export let buildModelEffortIndex;
export let useTerminalSplitGroups;
export let useAvailableMcpServers;
export let getModelEffortGroup;
export let useVisibleSettingsScreens;
export let resolveGroupDefaultEffort;
export let getModelDisplayAndEffort;
export let useSelectedModelConfig;
export let useCascadeConfig;
export let useAutoScroll;
export let CAUTION_DISPLAY_LABELS;
export let useInteractiveFolderPicker;
export let useQuickInputBox;
export let useSettingsModal;
export let useTerminalStore;
let useDiagnosticsService;
let FieldsetRootContext;
let VoiceSettingsSection;
let EMPTY_PLUGIN_IDS;
let nextScrollbarElementId;
let VIEWPORT_COLLISION_BOUNDARY;
let EXCLUDED_STEP_SHORTCUT_COMMANDS;
let SHORTCUT_SETTINGS_ENTRIES;
let useCallback;
let SUBMENU_COLLISION_AVOIDANCE;
let SHORTCUT_CATEGORY_LABELS;
let ORB_BLOB_ELLIPSES;
let useMemo;
let CustomizationTokenSummary;
let CustomizationTokenPanel;
let InterfaceLayoutSelector;
let AgentHooksConfigEditor;
let ConditionalTabs;
let CustomizationsSettingsContent;
let CustomizationsSettingsPage;
let AddResourceMenuItem;
let ResourceProviderPickerView;
let ProjectSettingsNavItem;
let SettingsSidebar;
let AddResourceMenu;
let ProjectFolderRow;
let ResourceRowContainer;
let PluginNameBadge;
let CustomizationScopeBadge;
let MobileSettingsView;
let ProjectCustomizationsContent;
let CustomizationListItem;
let AgentCustomizationListItem;
let PluginListItem;
let OverridingProjectsMenu;
let CitcWorkspaceTypeSetting;
let GroupedCustomizationList;
let SettingOverridesDescription;
let WorkspaceCustomizationsView;
let SecurityPresetDescription;
let WorkspaceSettingsContent;
let PermissionPresetDescription;
let CloudResourceDisclosureNotice;
let WorkspaceSettingsPage;
let SUBMENU_COLLISION_PADDING;
let GESTURE_SHORTCUT_ENTRIES;
let AgentPermissionsSettings;
let SettingsNavItem;
let OverlayRadioGroupContext;
let TerminalStore;
let GESTURE_MODIFIER_ALIASES;
let NEW_CONVERSATION_DEFAULTS;
let CustomizationItemRow;
let IDLE_PANEL_TRANSITION;
let orbGrainCanvas;
let nextQuickPickId;
let normalizedRgbToCss;
let VOICE_PRESETS;
let LAYOUT_TRANSITION_PROP_REGEX;
let DEFAULT_TOKEN_BASE_STATE;
let PERMISSION_MODE_METADATA;
let PLUGIN_AUTH_TYPE_LABELS;
let POSITION_TRANSITION_PROP_REGEX;
let AddResourcePopover;
let EMPTY_TERMINAL_LIST;
let transitionListeners;
let OrchestratorModelPicker;
let NORMALIZED_ORB_PALETTES;
let strokeDasharray2;
let GeneralSettingsPage;
let scrollbarTransitionRefCount;
let UnavailableFoldersContext;
let OrchestratorSettingsSection;
let BuildWithGooglePluginsPanel;
let TrackedToggleSettingRow;
let renderMcpStatusDot;
let InstalledMcpServerList;
let SECRET_PARAM_REDACT_REGEX;
let DEFAULT_MICROPHONE_OPTION;
let scrollbarTrackToViewport;
let PATH_ARG_REDACT_REGEX;
let EMPTY_MCP_SERVER_STATES;
let scrollbarHideCallbacks;
let AGENT_ID_REDACT_REGEX;
let useApplyCreditsUpdate;
let EMPTY_RUNNING_ITEMS;
let InstalledMcpServersSection;
let REDACTED_DIAGNOSTIC_KEYS;
let ModelsSettingsPage;
let useSyncSettingsUnavailableFolders;
let BEARER_TOKEN_REDACT_REGEX;
let EMAIL_REDACT_REGEX;
let NotificationsSettingsPage;
let HOOK_EVENT_TYPES;
let viewportResizeObservers;
let HOME_DIR_REDACT_REGEX;
let IP_ADDRESS_REDACT_REGEX;
let SettingsModalContext;
let countTruncatedTokenItems;
let EMPTY_UPLOADING_FILE_IDS;
let TOKEN_CHART_COLORS;
let HOOK_MATCHER_PRESETS;
let useProjectResources;
let filterNonSystemTokenGroups;
let SegmentedTokenBar;
let HOOK_EVENT_LABELS;
let useEffect;
let CustomizationTokenBreakdown;
let HOOK_EVENT_DESCRIPTIONS;
let scrollbarElementIds;
let useState;
let FEEDBACK_CATEGORY_LABELS;
let RadioGroupContext;
let THINKING_EFFORT_LABELS;
let EMPTY_PLUGIN_AUTH_PROVIDERS;
let viewportScrollStates;
let FEEDBACK_CATEGORY_GUIDES;
let modifierKeys;
let parseModelEffortInfo;
let useProject4kModeCopy;
let EMPTY_REMOTE_PLUGINS;
let viewportScrollLeftMap;
let FEEDBACK_CATEGORY_PLACEHOLDERS;
let FEEDBACK_CATEGORIES;
let RadioRootContext;
let DEPOT_USERS_PARENT_DIRS;
let normalizeGoLinkUrl;
let overlayScrollbarsClassRefCount;
let getOrderedEfforts;
let SECURITY_PRESETS_V1;
let googlePickerLoadPromise;
let FloatingOverlayScrollbar;
let EMPTY_ID_SET;
let stateAttributesMapping6;
let OS_SECURITY_PRESETS;
let THINKING_EFFORT_ORDER;
let FieldItemContext;
let MODEL_EFFORT_OVERRIDES;
let MODEL_EFFORT_LABEL_REGEX;
let useCustomizationMutations;
let lastScrollInput;
let parseModelEffortFromLabel;
let useGlobalPlugins;
let cloudPermissionStores;
let at;
let modelEffortOrderCache;
let KEYBINDING_SCHEME_OPTIONS;
let sharedNavItems;
let isPointerDown;
let MODEL_EFFORT_SUFFIX_REGEX;
let useSettingsNavigationItems;
let BROWSER_RESERVED_SHORTCUTS;
let EMPTY_CUSTOMIZATION_SCOPES;
let scrollAnchorAdjustments;
let EMPTY_SCOPES_PROVIDER;
let EMPTY_MODEL_ROLES_CONFIG;
let compareCustomizations;
let EMPTY_SIDECAR_VIEW_LIST;
let pendingProgrammaticScrolls;
let useWorkspaceCustomizations;
let EMPTY_EXTENSIBILITY_SIDECARS;
let MenuPaddingContext;
let EMPTY_SIDECAR_PROJECT_IDS;
let activeElementTransitions;
let ROLE_MODEL_EFFORT_RANK;
let EMPTY_MODIFIERS;
let MenuSearchContext;
let cleanupTransitionListeners;
let MODIFIER_AND_LOCK_KEYS;
let SETTING_OVERRIDE_PREDICATES;
let CLOUD_DISCLOSURE_STEPS;
let splitRootSizeSheetCache;
let DropdownMenuContext;
let useGoogle3ForkType;
let viewportScrollbarOrientations;
let useUnavailableFolders;
let MenuSubmenuContext;
let SCROLL_INPUT_EVENTS;
let VERTICAL_SCROLL_KEYS;
let HORIZONTAL_SCROLL_KEYS;
let scrollInputTrackerRefCount;
let READONLY_SHORTCUT_REASONS;
let InteractiveFolderPickerContext;
function getWorkspaceUriQueryParam() {
  var searchParams = new URLSearchParams(window.location.search);
  return searchParams.get("workspaceUri") ?? searchParams.get("ws") ?? "";
}
function getWorkspaceFolderName(item) {
  item = item.replace(/^file:\/\//, "");
  var segments = item.split("/").filter(Boolean);
  return segments[segments.length - 1] ?? item;
}
function updateWorkspaceUriLocation(workspaceUri) {
  var url = new URL(window.location.href);
  if (workspaceUri) {
    url.searchParams.set("workspaceUri", workspaceUri);
  } else {
    url.searchParams.delete("workspaceUri");
  }
  url.searchParams.delete("ws");
  locationAssign(window.location, url.toString());
}
function WorkspaceUriSwitcherSection() {
  var featureManager = useFeatureManager(),
    projectManagementService = useProjectManagementService(),
    recentWorkspacesFeature = featureManager.get("recentWorkspacesFeature"),
    observableState = useObservableState(projectManagementService.projectsStateProvider),
    observableState2 = useObservableState(recentWorkspacesFeature?.recentWorkspacesProvider);
  React.useEffect(() => {
    recentWorkspacesFeature?.recentWorkspacesProvider.recompute?.();
  }, [recentWorkspacesFeature]);
  featureManager = featureManager.get("currentWorkspace")?.workspaceUri ?? undefined;
  projectManagementService = React.useMemo(getWorkspaceUriQueryParam, []);
  var [value, setValue] = React.useState(projectManagementService),
    [isDropdownOpen, setIsDropdownOpen] = React.useState(false),
    [highlightedIndex, setHighlightedIndex] = React.useState(0),
    ref = React.useRef(null),
    workspaceUris = React.useMemo(() => {
      var set = new Set();
      for (let recentWorkspace of observableState2 ?? []) set.add(recentWorkspace.uri);
      for (let projectEntry of observableState ?? []) {
        for (let folderUri of getProjectFolderUris(projectEntry.project)) set.add(folderUri);
        for (let environment of projectEntry.project?.environments?.environments ?? [])
          for (let envFolderUri of getFolderUrisFromResources(
            environment.resources?.resources ?? []
          ))
            set.add(envFolderUri);
      }
      return Array.from(set).sort();
    }, [observableState, observableState2]),
    trimmedValue = value.trim(),
    filteredUris = React.useMemo(() => {
      var lowerQuery = trimmedValue.toLowerCase();
      return !lowerQuery || workspaceUris.includes(trimmedValue)
        ? workspaceUris
        : workspaceUris.filter((item) => item.toLowerCase().includes(lowerQuery));
    }, [workspaceUris, trimmedValue]);
  React.useEffect(() => {
    setHighlightedIndex((prevIndex) => Math.min(prevIndex, Math.max(0, filteredUris.length - 1)));
  }, [filteredUris.length]);
  React.useEffect(() => {
    if (isDropdownOpen) {
      var handleMouseDown = (mouseEvent) => {
        if (ref.current && !ref.current.contains(mouseEvent.target)) {
          setIsDropdownOpen(false);
        }
      };
      document.addEventListener("mousedown", handleMouseDown);
      return () => {
        document.removeEventListener("mousedown", handleMouseDown);
      };
    }
  }, [isDropdownOpen]);
  return (
    <div className="flex flex-col gap-4">
      <div className="font-medium">Workspace URI Switcher</div>
      <SettingsCard>
        <SettingsRow
          label="Workspace URI query parameter"
          description="Sets the `workspaceUri` URL parameter and reloads, repointing the active workspace. Pick a folder from an existing project or enter a custom URI (e.g. file:///path/to/workspace)."
        />
        <div ref={ref} className="flex flex-col gap-2 px-3 pb-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={value}
              placeholder="Select or enter a workspace URI"
              aria-label="Workspace URI to switch to"
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
              onFocus={() => {
                setIsDropdownOpen(true);
              }}
              onClick={() => {
                setIsDropdownOpen(true);
              }}
              onChange={(event) => {
                setValue(event.target.value);
                setIsDropdownOpen(true);
              }}
              onKeyDown={(event) => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();
                  if (isDropdownOpen) {
                    setHighlightedIndex((prevIndex) =>
                      Math.min(prevIndex + 1, Math.max(0, filteredUris.length - 1))
                    );
                  } else {
                    setIsDropdownOpen(true);
                  }
                } else {
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setHighlightedIndex((prevIndex) => Math.max(prevIndex - 1, 0));
                  } else {
                    if (event.key === "Escape") {
                      setIsDropdownOpen(false);
                    } else {
                      if (event.key === "Enter") {
                        if (isDropdownOpen && filteredUris[highlightedIndex] !== undefined) {
                          setValue(filteredUris[highlightedIndex]);
                          setIsDropdownOpen(false);
                        } else {
                          if (trimmedValue) {
                            updateWorkspaceUriLocation(trimmedValue);
                          }
                        }
                      }
                    }
                  }
                }
              }}
              className="flex-1 min-w-0 h-7 px-2 bg-secondary text-foreground rounded-md border border-border outline-none placeholder:text-muted-foreground"
            />
            <Button
              variant="outline"
              size="sm"
              disabled={!trimmedValue || trimmedValue === projectManagementService}
              onClick={() => {
                updateWorkspaceUriLocation(trimmedValue);
              }}
            >
              Apply
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!projectManagementService}
              onClick={() => {
                updateWorkspaceUriLocation(null);
              }}
            >
              Clear
            </Button>
          </div>
          {isDropdownOpen && (
            <div
              role="listbox"
              aria-label="Workspace folder suggestions"
              className={`overflow-y-auto border border-border rounded-md bg-card flex flex-col gap-0.5 p-1 ${filteredUris.length > 0 ? "h-48" : ""}`}
            >
              {filteredUris.map((item, index) => {
                var isHighlighted = index === highlightedIndex;
                return (
                  <div
                    key={item}
                    role="option"
                    aria-selected={isHighlighted}
                    className={`px-2.5 py-1.5 rounded cursor-pointer text-sm flex items-baseline gap-2 min-w-0 shrink-0 ${isHighlighted ? "bg-secondary" : "hover:bg-secondary"}`}
                    onMouseEnter={() => {
                      setHighlightedIndex(index);
                    }}
                    onMouseDown={(event) => {
                      event.preventDefault();
                    }}
                    onClick={() => {
                      setValue(item);
                      setIsDropdownOpen(false);
                    }}
                  >
                    <span className="shrink-0 font-medium text-foreground">
                      {getWorkspaceFolderName(item)}
                    </span>
                    <span className="truncate text-muted-foreground">
                      {item.replace(/^file:\/\//, "")}
                    </span>
                  </div>
                );
              })}
              {filteredUris.length === 0 && (
                <div className="text-sm text-muted-foreground p-2">
                  No matching project folders. Apply to use the custom URI.
                </div>
              )}
            </div>
          )}
        </div>
      </SettingsCard>
      <div className="text-sm text-muted-foreground">
        {"Current parameter: "}
        <b>{projectManagementService || "(not set)"}</b>
        {". Active workspace URI: "}
        <b>{featureManager ?? "(none)"}</b>. Applying or clearing reloads the window. Suggestions
        come from your recent workspaces and the folders of your existing projects and their
        environments
        {observableState === undefined && observableState2 === undefined
          ? " (still loading\u2026)"
          : ""}
        .
      </div>
    </div>
  );
}
function getDeveloperModeConfig() {
  var featureManager = useFeatureManager(),
    developerMode = featureManager.get("developerMode");
  featureManager = featureManager.getBaseline("developerMode");
  return featureManager?.enabled && !developerMode?.enabled
    ? featureManager
    : (developerMode ?? null);
}
function DeveloperSettingsPage() {
  var developerModeConfig = getDeveloperModeConfig(),
    [featureEnvOverride] = usePersistentState(
      "jetski.developer.featureEnvironmentOverride",
      serializeJsonState,
      parseJson,
      DEFAULT_FEATURE_ENV_OVERRIDE
    ),
    enableVoiceRelay = useFeatureManager().get("inputComponent")?.enableVoiceRelay ?? false;
  featureEnvOverride =
    (developerModeConfig?.workspaceUriSwitcher ?? false) &&
    featureEnvOverride.enabled &&
    featureEnvOverride.host !== undefined &&
    matchesRuntimeHost(runtimeHosts.Extension, featureEnvOverride.host);
  return (
    <SettingsPageLayout
      title="Developer"
      description="Developer-only tools. These settings do not affect other users."
    >
      <div className="flex flex-col gap-6">
        {developerModeConfig?.runtimeEnvironmentOverride && <FeatureEnvironmentOverrideSection />}
        {featureEnvOverride && <WorkspaceUriSwitcherSection />}
        {developerModeConfig?.consoleTelemetry && (
          <ConsoleTelemetrySection provider={developerModeConfig.consoleTelemetry} />
        )}
        {enableVoiceRelay && <VoiceModeSection />}
        {developerModeConfig?.featureFlagOverrides && <CustomFlagsSection />}
      </div>
      <div className="hidden" data-screen="Developer" />
    </SettingsPageLayout>
  );
}
function redactDiagnosticString(text, basePath) {
  text = text.replace(SECRET_PARAM_REDACT_REGEX, "$1[REDACTED]");
  text = text.replace(BEARER_TOKEN_REDACT_REGEX, "Bearer [REDACTED]");
  text = text.replace(PATH_ARG_REDACT_REGEX, "$1[REDACTED]");
  text = text.replace(AGENT_ID_REDACT_REGEX, "$1[REDACTED]");
  if ((basePath = basePath?.replace(/[\\/]+$/, ""))) {
    basePath = new Set([basePath, basePath.replace(/\\/g, "/"), basePath.replace(/\//g, "\\")]);
    for (let pathVariant of basePath)
      text = text.replace(new RegExp(escapeRegExp(pathVariant), "gi"), "~");
  }
  text = text.replace(HOME_DIR_REDACT_REGEX, "~");
  text = text.replace(EMAIL_REDACT_REGEX, "[REDACTED]");
  return (text = text.replace(IP_ADDRESS_REDACT_REGEX, (ipAddress) =>
    ipAddress.startsWith("127.") || ipAddress.startsWith("0.0.0.0") ? ipAddress : "[REDACTED]"
  ));
}
function redactDiagnosticData(data, basePath) {
  if (typeof data === "string") return redactDiagnosticString(data, basePath);
  if (Array.isArray(data)) return data.map((item) => redactDiagnosticData(item, basePath));
  if (data !== null && typeof data === "object") {
    let result = {};
    for (let [key, value] of Object.entries(data)) {
      data = key;
      let entryValue = value,
        redactedKey = redactDiagnosticString(data, basePath);
      if (REDACTED_DIAGNOSTIC_KEYS.has(data) && typeof entryValue === "string") {
        result[redactedKey] = entryValue ? "[REDACTED]" : "";
      } else {
        result[redactedKey] = redactDiagnosticData(entryValue, basePath);
      }
    }
    return result;
  }
  return data;
}
function validateMinLengthText(text, minLength) {
  text = text.trim();
  return text.length === 0
    ? {
        valid: false,
        problem: "empty",
      }
    : text.length < minLength
      ? {
          valid: false,
          problem: "too-short",
        }
      : {
          valid: true,
        };
}
export function isModifiedClickEvent(event) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}
function buildGroupedModelEffortIndex(options, groupKey) {
  var metadata = {
      byOption: new WeakMap(),
      byModelId: new Map(),
      groupsByKey: new Map(),
      groupsByDisplayName: new Map(),
      firstOptionByLabel: new Map(),
    },
    byEffort = false,
    map = new Map();
  for (var option of options) {
    if (!option.isCustom) {
      if (option.modelId) {
        byEffort = true;
        if (!(option.disabled || map.has(option.modelId))) map.set(option.modelId, option);
      }
      if (!(!option.label || option.disabled || metadata.firstOptionByLabel.has(option.label)))
        metadata.firstOptionByLabel.set(option.label, option);
    }
  }
  if (byEffort || !options.some((item) => !item.isCustom)) {
    options = new Map();
    for (let [rawGroupKey, modelConfig] of Object.entries(groupKey)) {
      groupKey = rawGroupKey;
      var displayName = modelConfig,
        supportedThinkingLevels = displayName?.supportedThinkingLevels;
      if (!groupKey || !supportedThinkingLevels?.length) continue;
      byEffort = new Map();
      option = [];
      var labels = new Map();
      let modelIdEntries = [];
      for (let thinkingLevel of supportedThinkingLevels) {
        supportedThinkingLevels = thinkingLevel?.thinkingSuffix;
        if (!supportedThinkingLevels || labels.has(supportedThinkingLevels)) continue;
        labels.set(
          supportedThinkingLevels,
          thinkingLevel.thinkingDisplayName ||
            (Object.hasOwn(THINKING_EFFORT_LABELS, supportedThinkingLevels)
              ? THINKING_EFFORT_LABELS[supportedThinkingLevels]
              : undefined) ||
            supportedThinkingLevels
        );
        var modelId = `${groupKey}-${supportedThinkingLevels}`;
        modelIdEntries.push([modelId, supportedThinkingLevels]);
        if ((modelId = map.get(modelId)) && !modelId.disabled) {
          byEffort.set(supportedThinkingLevels, modelId);
          option.push(supportedThinkingLevels);
        }
      }
      if (byEffort.size === 0) continue;
      supportedThinkingLevels = byEffort.get(option[0]);
      displayName =
        displayName.displayName ||
        (supportedThinkingLevels
          ? (parseModelEffortFromLabel(supportedThinkingLevels.label)?.base ??
            supportedThinkingLevels.label)
          : "") ||
        groupKey;
      options.set(groupKey, byEffort);
      modelEffortOrderCache.set(byEffort, option);
      metadata.groupsByKey.set(groupKey, {
        displayName: displayName,
        byEffort: byEffort,
        labels: labels,
      });
      metadata.groupsByDisplayName.set(
        displayName,
        metadata.groupsByDisplayName.has(displayName) ? null : groupKey
      );
      for (let [entryModelId, entryEffort] of modelIdEntries) {
        option = entryModelId;
        labels = entryEffort;
        if (!metadata.byModelId.has(option))
          metadata.byModelId.set(option, {
            groupKey: groupKey,
            effort: labels,
          });
      }
      for (let [effort, effortOption] of byEffort)
        metadata.byOption.set(effortOption, {
          groupKey: groupKey,
          effort: effort,
        });
    }
    modelEffortMetadataCache.set(options, metadata);
    return options;
  }
}
function lookupGroupedModelEntry(metadata, option) {
  if (!option.isCustom) {
    var canonicalOption = metadata.firstOptionByLabel.get(option.label) ?? option;
    return (
      metadata.byOption.get(canonicalOption) ??
      (canonicalOption.modelId ? metadata.byModelId.get(canonicalOption.modelId) : undefined) ??
      (option.modelId ? metadata.byModelId.get(option.modelId) : undefined)
    );
  }
}
export function getModelEffortGroupKey(option, effortIndex) {
  if (!option.isCustom) {
    var metadata = modelEffortMetadataCache.get(effortIndex);
    return metadata
      ? (option = lookupGroupedModelEntry(metadata, option)) &&
        (effortIndex.get(option.groupKey)?.size ?? 0) >= 2
        ? option.groupKey
        : undefined
      : (option = parseModelEffortInfo(option)) && (effortIndex.get(option.base)?.size ?? 0) >= 2
        ? option.base
        : undefined;
  }
}
export function getEffortLabel(effort, effortIndex, option) {
  if ((effortIndex = modelEffortMetadataCache.get(effortIndex)))
    if (
      (option = (option = lookupGroupedModelEntry(effortIndex, option))
        ? effortIndex.groupsByKey.get(option.groupKey)?.labels.get(effort)
        : undefined)
    )
      return option;
  return (
    (Object.hasOwn(THINKING_EFFORT_LABELS, effort) ? THINKING_EFFORT_LABELS[effort] : undefined) ??
    effort
  );
}
export function isOrchestratorModelId(modelId) {
  return modelId
    ? modelId === "gemini-pro-coordinator" ||
        modelId === "gemini-pro-orchestrator" ||
        modelId.startsWith("gemini-pro-orchestrator-")
    : false;
}
export function isOrchestratorModelOption(option) {
  return isOrchestratorModelId(option?.modelId);
}
function splitModelNameAndEffort(effortLabel, effortIndex) {
  var { name: name, effort: effort } = getModelDisplayAndEffort(effortLabel, effortIndex);
  if (effort)
    return {
      name: name,
      effortLabel: getEffortLabel(effort, effortIndex, effortLabel),
    };
  var groupedEntry,
    metadata = modelEffortMetadataCache.get(effortIndex);
  metadata = (groupedEntry = metadata ? lookupGroupedModelEntry(metadata, effortLabel) : undefined)
    ? metadata?.groupsByKey.get(groupedEntry.groupKey)
    : undefined;
  if (
    (groupedEntry =
      groupedEntry && metadata
        ? {
            name: metadata.displayName,
            effort: groupedEntry.effort,
          }
        : undefined)
  )
    return {
      name: groupedEntry.name,
      effortLabel: getEffortLabel(groupedEntry.effort, effortIndex, effortLabel),
    };
  groupedEntry = parseModelEffortInfo(effortLabel);
  metadata =
    (effortLabel.modelId ? MODEL_EFFORT_SUFFIX_REGEX.exec(effortLabel.modelId)?.[1] : undefined) ??
    groupedEntry?.effort;
  if (!metadata)
    return {
      name: name,
    };
  effortLabel = getEffortLabel(metadata, effortIndex, effortLabel);
  if ((effortIndex = groupedEntry?.base) != null) var name2 = effortIndex;
  else
    a: {
      effortIndex = name.toLowerCase();
      groupedEntry = effortLabel.toLowerCase();
      for (name2 of [`(${groupedEntry})`, groupedEntry])
        if (effortIndex.endsWith(` ${name2}`)) {
          name2 = name.slice(0, name.length - name2.length).trimEnd();
          break a;
        }
      name2 = name;
    }
  return {
    name: name2,
    effortLabel: effortLabel,
  };
}
export function formatModelWithEffort(option, orchestratorPlannerIndex) {
  var { name: name, effortLabel: effortLabel } = splitModelNameAndEffort(
    option,
    orchestratorPlannerIndex
  );
  return effortLabel ? `${name} ${effortLabel}` : name;
}
function findEnabledOrchestratorOption(selector) {
  return selector.find((item) => !item.disabled && isOrchestratorModelOption(item));
}
export function selectDefaultRoleModel(
  options,
  role,
  orchestratorModelRoles = EMPTY_MODEL_ROLES_CONFIG
) {
  var getEffortRank = (option) =>
    ROLE_MODEL_EFFORT_RANK.indexOf(
      (option.modelId ? MODEL_EFFORT_SUFFIX_REGEX.exec(option.modelId)?.[1] : undefined) ??
        parseModelEffortInfo(option)?.effort ??
        ""
    );
  for (let modelId of role === "orchestrator"
    ? orchestratorModelRoles.orchestrators
    : orchestratorModelRoles.executors) {
    role = options.filter(
      (item) =>
        item.modelId !== undefined &&
        item.modelId.replace(MODEL_EFFORT_SUFFIX_REGEX, "") === modelId
    );
    if (role.length > 0)
      return role.reduce((acc, item) => (getEffortRank(item) > getEffortRank(acc) ? item : acc));
  }
}
function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
export function filterRoleModels(options, role, orchestratorModelRoles = EMPTY_MODEL_ROLES_CONFIG) {
  var set = new Set(
    role === "orchestrator"
      ? orchestratorModelRoles.orchestrators
      : orchestratorModelRoles.executors
  );
  return options.filter(
    (item) =>
      !item.disabled &&
      !item.isCustom &&
      item.value !== codeiumCommonPb.Model.UNSPECIFIED &&
      !isOrchestratorModelOption(item) &&
      item.modelId !== undefined &&
      set.has(item.modelId.replace(MODEL_EFFORT_SUFFIX_REGEX, ""))
  );
}
export function resolveValidModelOrUnspecified(model, options) {
  return options.some((item) => item.value === model) ? model : codeiumCommonPb.Model.UNSPECIFIED;
}
export function buildModelSelectorRows(group, effortIndex = buildModelEffortIndex([...group])) {
  var rows = [],
    set = new Set();
  for (let option of group) {
    group = getModelEffortGroup(option, effortIndex);
    if (!group) {
      rows.push({
        kind: "model",
        option: option,
      });
      continue;
    }
    let groupKey = getModelEffortGroupKey(option, effortIndex) ?? group.base;
    if (!set.has(groupKey)) {
      set.add(groupKey);
      rows.push({
        kind: "family",
        group: group,
        groupKey: groupKey,
      });
    }
  }
  return rows;
}
export function dedupeOrchestratorModelOptions(options) {
  var orchestratorOption =
      options.find((item) => isOrchestratorModelOption(item) && !item.disabled) ??
      options.find((item) => isOrchestratorModelOption(item)),
    addedOrchestrator = false,
    result = [];
  for (let option of options) {
    if (isOrchestratorModelOption(option)) {
      if (!addedOrchestrator && orchestratorOption) {
        addedOrchestrator = true;
        result.push(orchestratorOption);
      }
    } else result.push(option);
  }
  return result;
}
export function useOrchestratorModelRoles(enabled = true) {
  var provider = React.useMemo(() => {
      if (enabled)
        try {
          return getMendelStringProvider("orchestrator-model-roles");
        } catch {}
    }, [enabled]),
    observableState = useObservableState(provider);
  return React.useMemo(() => {
    a: if (observableState) {
      try {
        var parsedConfig = JSON.parse(observableState);
      } catch {
        parsedConfig = EMPTY_MODEL_ROLES_CONFIG;
        break a;
      }
      var { orchestrators: orchestrators, executors: executors } = parsedConfig ?? {};
      parsedConfig =
        isStringArray(orchestrators) && isStringArray(executors)
          ? {
              orchestrators: orchestrators,
              executors: executors,
            }
          : EMPTY_MODEL_ROLES_CONFIG;
    } else parsedConfig = EMPTY_MODEL_ROLES_CONFIG;
    return parsedConfig;
  }, [observableState]);
}
function useMenuSearchContext() {
  return React.useContext(MenuSearchContext);
}
function useMenuSearch({
  open: open,
  searchQuery: searchQuery,
  onSearchQueryChange: onSearchQueryChange,
}) {
  var [hasSearch, setHasSearch] = React.useState(false),
    [internalQuery, setInternalQuery] = React.useState(""),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    isControlled = searchQuery !== undefined,
    current = isControlled ? searchQuery : internalQuery,
    setSearchQuery = React.useCallback(
      (nextQuery) => {
        if (!isControlled) {
          setInternalQuery(nextQuery);
        }
        onSearchQueryChange?.(nextQuery);
        if (ref.current) {
          ref.current.scrollTop = 0;
        }
      },
      [isControlled, onSearchQueryChange]
    ),
    [prevOpen, setPrevOpen] = React.useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (!open) {
      setInternalQuery("");
      onSearchQueryChange?.("");
    }
  }
  var ref3 = React.useRef(null);
  React.useEffect(() => {
    if (!open) {
      ref3.current?.removeAttribute("data-highlighted");
      ref3.current = null;
      if (ref.current) {
        ref.current.scrollTop = 0;
      }
    }
  }, [open]);
  var registerSearchInput = React.useCallback((inputNode) => {
      setHasSearch(inputNode !== null);
      if (!inputNode) {
        ref3.current?.removeAttribute("data-highlighted");
        ref3.current = null;
      }
    }, []),
    ref4 = React.useRef(current);
  ref4.current = current;
  var setListNode = React.useCallback((current) => {
      ref.current = current;
    }, []),
    setPopupNode = React.useCallback((current) => {
      ref2.current = current;
    }, []),
    getEnabledMenuItems = React.useCallback(() => {
      var containerNode =
        ref4.current.trim().length > 0
          ? (ref.current ?? ref2.current)
          : (ref2.current ?? ref.current);
      if (!containerNode) return [];
      var parentMenu = containerNode.closest('[role="menu"]');
      return Array.from(
        containerNode.querySelectorAll(
          '[role="menuitem"]:not([aria-disabled="true"]):not([disabled]), [role="menuitemcheckbox"]:not([aria-disabled="true"]):not([disabled]), [role="menuitemradio"]:not([aria-disabled="true"]):not([disabled])'
        )
      ).filter((item) =>
        (parentMenu && item.closest('[role="menu"]') !== parentMenu) ||
        item.closest("[inert]") ||
        item.style.display === "none" ||
        item.hidden
          ? false
          : item.offsetParent !== null || item.getClientRects().length > 0
      );
    }, []),
    updateHighlight = React.useCallback(
      (targetIndex) => {
        ref3.current?.removeAttribute("data-highlighted");
        var enabledMenuItems = getEnabledMenuItems();
        ref3.current =
          targetIndex !== null && targetIndex >= 0 && targetIndex < enabledMenuItems.length
            ? enabledMenuItems[targetIndex]
            : null;
        enabledMenuItems.forEach((item, index) => {
          if (index === targetIndex) {
            item.setAttribute("data-highlighted", "");
          } else {
            item.removeAttribute("data-highlighted");
          }
        });
      },
      [getEnabledMenuItems]
    ),
    navigate = React.useCallback(
      (getNextIndex) => {
        var enabledMenuItems = getEnabledMenuItems(),
          highlightedItem = ref3.current;
        highlightedItem?.removeAttribute("data-highlighted");
        if (enabledMenuItems.length === 0) ref3.current = null;
        else {
          highlightedItem = highlightedItem ? enabledMenuItems.indexOf(highlightedItem) : -1;
          getNextIndex = getNextIndex(highlightedItem >= 0 ? highlightedItem : null);
          var nextIndex =
            getNextIndex < 0
              ? enabledMenuItems.length - 1
              : getNextIndex >= enabledMenuItems.length
                ? 0
                : getNextIndex;
          ref3.current = enabledMenuItems[nextIndex] ?? null;
          enabledMenuItems.forEach((item, index) => {
            if (index === nextIndex) {
              item.setAttribute("data-highlighted", "");
              item.scrollIntoView({
                block: "nearest",
              });
            } else {
              item.removeAttribute("data-highlighted");
            }
          });
        }
      },
      [getEnabledMenuItems]
    );
  return React.useMemo(
    () => ({
      hasSearch: hasSearch,
      registerSearchInput: registerSearchInput,
      searchQuery: current,
      setSearchQuery: setSearchQuery,
      get activeIndex() {
        var activeItem = ref3.current;
        if (!activeItem) return null;
        activeItem = getEnabledMenuItems().indexOf(activeItem);
        return activeItem >= 0 ? activeItem : null;
      },
      navigate: navigate,
      get listNode() {
        return ref.current;
      },
      setListNode: setListNode,
      get popupNode() {
        return ref2.current;
      },
      setPopupNode: setPopupNode,
      getEnabledMenuItems: getEnabledMenuItems,
      updateHighlight: updateHighlight,
    }),
    [
      hasSearch,
      registerSearchInput,
      current,
      setSearchQuery,
      navigate,
      setListNode,
      setPopupNode,
      getEnabledMenuItems,
      updateHighlight,
    ]
  );
}
function useSlidingPanelStack(isOpen) {
  var [path, setPath] = React.useState([]),
    [exiting, setExiting] = React.useState([]),
    [host, setHost] = React.useState(null),
    [activeHeight, setActiveHeight] = React.useState(undefined),
    push = React.useCallback((panelId) => {
      setPath((prevPath) => [...prevPath, panelId]);
      setExiting((prevExiting) => prevExiting.filter((item) => item !== panelId));
    }, []),
    pop = React.useCallback(() => {
      setPath((prevPath) => {
        if (prevPath.length === 0) return prevPath;
        var topPanelId = prevPath[prevPath.length - 1];
        setExiting((prevExiting) =>
          prevExiting.includes(topPanelId) ? prevExiting : [...prevExiting, topPanelId]
        );
        return prevPath.slice(0, -1);
      });
    }, []),
    onExited = React.useCallback((panelId) => {
      setExiting((prevExiting) => prevExiting.filter((item) => item !== panelId));
    }, []);
  React.useEffect(() => {
    if (!isOpen) {
      setPath([]);
      setExiting([]);
    }
  }, [isOpen]);
  return React.useMemo(
    () => ({
      path: path,
      exiting: exiting,
      push: push,
      pop: pop,
      onExited: onExited,
      host: host,
      setHost: setHost,
      activeHeight: activeHeight,
      setActiveHeight: setActiveHeight,
    }),
    [path, exiting, push, pop, onExited, host, activeHeight]
  );
}
function SlidingPanelBackHeader({ title: title, onBack: onBack }) {
  return (
    <div className="sticky top-0 z-10 flex items-center gap-1 border-b border-border bg-background px-1 py-1">
      <Button type="button" variant="ghost" size="icon" aria-label="Back" onClick={onBack}>
        <SymbolIcon name="chevron_left" size={20} />
      </Button>
      <span className="flex items-center gap-1.5 truncate font-medium text-secondary-foreground">
        {title}
      </span>
    </div>
  );
}
function SlidingPanel({
  offset: offset,
  active: active,
  depth: depth,
  exiting = false,
  header: header,
  footer: footer,
  onExited: onExited,
  setActiveHeight: setActiveHeight,
  panelRef: panelRef,
  pad = true,
  children: children,
}) {
  var ref3 = React.useRef(null),
    ref2 = React.useCallback(
      (current) => {
        ref3.current = current;
        panelRef?.(current);
      },
      [panelRef]
    ),
    ref = React.useRef(null),
    {
      scrollRef: scrollRef,
      scrollElement: scrollElement,
      overflow: overflow,
      onScroll: onScroll,
    } = useScrollOverflow(),
    ref4 = React.useRef(onExited);
  ref4.current = onExited;
  var [entered, setEntered] = React.useState(depth === 0);
  React.useLayoutEffect(() => {
    if (!entered && !exiting) {
      var innerRafId = 0,
        outerRafId = requestAnimationFrame(() => {
          innerRafId = requestAnimationFrame(() => {
            setEntered(true);
          });
        });
      return () => {
        cancelAnimationFrame(outerRafId);
        cancelAnimationFrame(innerRafId);
      };
    }
  }, [entered, exiting]);
  React.useLayoutEffect(() => {
    if (active && setActiveHeight) {
      var contentElement = ref.current;
      if (contentElement) {
        setActiveHeight(contentElement.scrollHeight);
        var resizeObserver = new ResizeObserver(() => {
          setActiveHeight(contentElement.scrollHeight);
        });
        resizeObserver.observe(contentElement);
        return () => {
          resizeObserver.disconnect();
        };
      }
    }
  }, [active, setActiveHeight]);
  React.useEffect(() => {
    var panelElement = ref3.current;
    if (panelElement) {
      panelElement.inert = !active;
      if (active && scrollElement) {
        scrollElement.scrollTop = 0;
      }
    }
  }, [active, scrollElement]);
  React.useEffect(() => {
    if (exiting) {
      var timeoutId = setTimeout(() => {
        ref4.current?.();
      }, 400);
      return () => clearTimeout(timeoutId);
    }
  }, [exiting]);
  offset = entered || exiting ? offset : offset + 1;
  return (
    <div
      ref={ref2}
      onTransitionEnd={
        exiting
          ? (event) => {
              if (event.target === event.currentTarget && event.propertyName === "transform") {
                ref4.current?.();
              }
            }
          : undefined
      }
      className={joinClassNames(
        "absolute inset-x-0 top-0 flex flex-col",
        "transition-transform duration-300 ease-expo-out motion-reduce:transition-none",
        active ? "bottom-0" : "pointer-events-none"
      )}
      style={{
        transform: `translateX(${offset * 100}%)`,
      }}
    >
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className={active ? "flex-1 overflow-y-auto overscroll-contain" : "overflow-hidden"}
        style={{
          maskImage:
            overflow.top && overflow.bottom
              ? "linear-gradient(to bottom, transparent, black 12px, black calc(100% - 12px), transparent)"
              : overflow.top
                ? "linear-gradient(to bottom, transparent, black 12px)"
                : overflow.bottom
                  ? "linear-gradient(to bottom, black calc(100% - 12px), transparent)"
                  : undefined,
        }}
      >
        <div ref={ref}>
          {header}
          <div className={joinClassNames("flex flex-col", pad ? "gap-px p-1" : "")}>{children}</div>
        </div>
      </div>
      {footer}
    </div>
  );
}
function MenuCheckIcon({ size: size, className: className }) {
  return (
    <span className={joinClassNames("ml-auto flex shrink-0 pl-1", className)}>
      <SymbolIcon name="check" size={size} />
    </span>
  );
}
function getSubmenuAlignOffset({ side: side, anchor: anchor }) {
  return side === "top" || side === "bottom" ? anchor.width : -5;
}
function DropdownMenuItemActionButton({ action: action }) {
  var context = React.useContext(DropdownMenuContext);
  return (
    <button
      type="button"
      tabIndex={-1}
      data-testid={action.testId}
      aria-label={action.label}
      title={action.label}
      onClick={(event) => {
        event.stopPropagation();
        action.onClick();
        context?.setIsOpen(false);
      }}
      className={joinClassNames(
        "text-muted-foreground hover:text-foreground transition-colors bg-transparent border-none p-0 outline-none flex items-center justify-center shrink-0 cursor-pointer",
        (action.showOnHover ?? true) &&
          "opacity-0 group-hover:opacity-100 group-data-[highlighted]:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 focus-visible:opacity-100"
      )}
    >
      {action.icon}
    </button>
  );
}
function MenuItemTrailingSlot({
  size: size,
  trailing: trailing,
  selected: selected,
  reserveSelectionSlot = !!selected,
}) {
  return trailing || reserveSelectionSlot ? (
    <span className="ml-auto flex shrink-0 items-center gap-2">
      {trailing}
      {reserveSelectionSlot && (
        <span
          className="flex shrink-0 items-center justify-center"
          style={{
            width: size,
            height: size,
          }}
        >
          {selected && <SymbolIcon name="check" size={size} data-testid="menu-item-check" />}
        </span>
      )}
    </span>
  ) : null;
}
function getMenuItemHoverHandlers({
  disabled: disabled,
  ctx: ctx,
  searchCtx: searchCtx,
  preventBaseUI = false,
  managedHighlight = false,
}) {
  var hasSearch = searchCtx?.hasSearch ?? false;
  return {
    onMouseMove: (event) => {
      if (!(
        disabled ||
        ctx?.ownsHighlight ||
        hasSearch ||
        !document.hasFocus() ||
        document.activeElement === event.currentTarget
      )) {
        event.currentTarget.focus({
          preventScroll: true,
        });
      }
    },
    onMouseEnter: (event) => {
      if (hasSearch) {
        if (preventBaseUI) {
          event.preventBaseUIHandler?.();
        }
        event = (searchCtx?.getEnabledMenuItems() ?? []).indexOf(event.currentTarget);
        if (event !== -1 && event !== searchCtx?.activeIndex) {
          searchCtx?.updateHighlight(event);
        }
      } else {
        if (ctx?.ownsHighlight && !managedHighlight) {
          if (preventBaseUI) {
            event.preventBaseUIHandler?.();
          }
          ctx.onHighlightExit?.();
        }
      }
    },
  };
}
export function DropdownMenu({
  children: children,
  open: value,
  onOpenChange: onOpenChange,
  ownsHighlight = false,
  onHighlightExit: onHighlightExit,
  searchQuery: searchQuery,
  onSearchQueryChange: onSearchQueryChange,
}) {
  var isMobile = useIsMobileLayout(),
    [internalOpen, setInternalOpen] = React.useState(false),
    isControlled = value !== undefined,
    open = isControlled ? value : internalOpen,
    slidingPanelStack = useSlidingPanelStack(open),
    [hasSubmenu, setHasSubmenu] = React.useState(false),
    markHasSubmenu = React.useCallback(() => {
      setHasSubmenu(true);
    }, []);
  value = useMenuSearch({
    open: open,
    searchQuery: searchQuery,
    onSearchQueryChange: onSearchQueryChange,
  });
  var ownsHighlight2 = ownsHighlight || value.hasSearch,
    setIsOpen = React.useCallback(
      (nextOpen) => {
        if (!isControlled) {
          setInternalOpen(nextOpen);
        }
        onOpenChange?.(nextOpen);
      },
      [isControlled, onOpenChange]
    ),
    updateHighlight = value.updateHighlight,
    hasSearch = value.hasSearch,
    onHighlightExit2 = React.useCallback(() => {
      if (onHighlightExit) {
        onHighlightExit();
      } else {
        if (hasSearch) {
          updateHighlight(null);
        }
      }
    }, [onHighlightExit, hasSearch, updateHighlight]);
  ownsHighlight = React.useMemo(
    () => ({
      isMobile: isMobile,
      open: open,
      setIsOpen: setIsOpen,
      ownsHighlight: ownsHighlight2,
      onHighlightExit: onHighlightExit2,
      hasSubmenu: hasSubmenu,
      markHasSubmenu: markHasSubmenu,
      ...slidingPanelStack,
    }),
    [
      isMobile,
      open,
      setIsOpen,
      ownsHighlight2,
      onHighlightExit2,
      hasSubmenu,
      markHasSubmenu,
      slidingPanelStack,
    ]
  );
  return isMobile ? (
    <DropdownMenuContext.Provider value={ownsHighlight}>
      <MenuSubmenuContext.Provider value={null}>
        <MenuSearchContext.Provider value={value}>{children}</MenuSearchContext.Provider>
      </MenuSubmenuContext.Provider>
    </DropdownMenuContext.Provider>
  ) : (
    <DropdownMenuContext.Provider value={ownsHighlight}>
      <MenuSubmenuContext.Provider value={null}>
        <MenuSearchContext.Provider value={value}>
          <MenuRoot open={open} onOpenChange={setIsOpen} highlightItemOnHover={!ownsHighlight2}>
            {children}
          </MenuRoot>
        </MenuSearchContext.Provider>
      </MenuSubmenuContext.Provider>
    </DropdownMenuContext.Provider>
  );
}
export function DropdownMenuTrigger({
  asChild: asChild,
  children: children,
  openOnHover: openOnHover,
  delay: delay,
  closeDelay: closeDelay,
}) {
  var context = React.useContext(DropdownMenuContext);
  if (context?.isMobile) {
    if (asChild) {
      let child = React.Children.only(children);
      return React.cloneElement(child, {
        onClick: (event) => {
          child.props.onClick?.(event);
          context.setIsOpen(true);
        },
      });
    }
    return (
      <button
        type="button"
        onClick={() => {
          context.setIsOpen(true);
        }}
      >
        {children}
      </button>
    );
  }
  return (
    <MenuTrigger
      data-no-drag=""
      openOnHover={openOnHover}
      delay={delay}
      closeDelay={closeDelay}
      render={asChild ? children : undefined}
    >
      {asChild ? undefined : children}
    </MenuTrigger>
  );
}
export function DropdownMenuContent({
  children: children,
  className: className,
  side = "bottom",
  align = "end",
  offset: offset,
  alignOffset: alignOffset,
  finalFocus: finalFocus,
  keepMounted = false,
  pad = true,
  anchor: anchor,
  collisionBoundary: collisionBoundary,
  "aria-describedby": ariaDescribedBy,
  ...restProps
}) {
  var context = React.useContext(DropdownMenuContext),
    menuSearchContext = useMenuSearchContext(),
    context2 = React.useContext(MenuSubmenuContext),
    isSubmenu = !!context2,
    activeSearchContext = isSubmenu ? (context2?.search ?? null) : menuSearchContext,
    container = usePortalContainer(),
    value = React.useMemo(
      () => ({
        pad: pad,
      }),
      [pad]
    ),
    hasSearch = context2?.search.hasSearch ?? false,
    updateHighlight = context2?.search.updateHighlight,
    hasSubmenu = context2?.hasSubmenu ?? false,
    markHasSubmenu = context2?.markHasSubmenu,
    effectiveHasSubmenu = isSubmenu ? hasSubmenu : (context?.hasSubmenu ?? false),
    value2 = React.useMemo(
      () =>
        context
          ? {
              ...context,
              hasSubmenu: hasSubmenu,
              markHasSubmenu: markHasSubmenu ?? context.markHasSubmenu,
              ownsHighlight: hasSearch,
              onHighlightExit: hasSearch ? () => updateHighlight?.(null) : undefined,
            }
          : null,
      [context, hasSubmenu, markHasSubmenu, hasSearch, updateHighlight]
    );
  if (context?.isMobile) {
    container = context.path.length;
    if (context2) {
      if (!context.host) return null;
      let id = context2.id;
      keepMounted = context2.depth;
      finalFocus = context2.title;
      restProps = context.path.includes(id);
      className = context.exiting.includes(id);
      return restProps || className
        ? ReactDOM.createPortal(
            <MenuPaddingContext.Provider value={value}>
              <DropdownMenuContext.Provider value={value2}>
                <MenuSearchContext.Provider value={context2?.search ?? null}>
                  <SlidingPanel
                    offset={keepMounted - container}
                    active={restProps && context.path[container - 1] === id}
                    depth={keepMounted}
                    exiting={className}
                    pad={pad}
                    panelRef={context2.search.setPopupNode}
                    onExited={() => {
                      context.onExited(id);
                    }}
                    setActiveHeight={context.setActiveHeight}
                    header={<SlidingPanelBackHeader title={finalFocus} onBack={context.pop} />}
                  >
                    {children}
                  </SlidingPanel>
                </MenuSearchContext.Provider>
              </DropdownMenuContext.Provider>
            </MenuPaddingContext.Provider>,
            context.host
          )
        : null;
    }
    return (
      <BottomSheet
        open={context.open}
        onOpenChange={context.setIsOpen}
        keepMounted={keepMounted}
        finalFocus={finalFocus}
        maxHeight="85dvh"
      >
        <div
          {...restProps}
          ref={context.setHost}
          className="relative overflow-hidden transition-[height] duration-300 ease-expo-out motion-reduce:transition-none"
          style={{
            height: context.activeHeight,
            maxHeight: "80dvh",
          }}
        >
          <SlidingPanel
            offset={-container}
            active={container === 0}
            depth={0}
            pad={pad}
            panelRef={menuSearchContext?.setPopupNode}
            setActiveHeight={context.setActiveHeight}
          >
            <MenuPaddingContext.Provider value={value}>{children}</MenuPaddingContext.Provider>
          </SlidingPanel>
        </div>
      </BottomSheet>
    );
  }
  menuSearchContext = (side === "left" || side === "right") && align === "start";
  var handleMouseOver = (event) => {
    if (activeSearchContext?.hasSearch) {
      var target = event.target;
      if (
        target !== event.currentTarget &&
        target !== activeSearchContext.listNode &&
        target !== activeSearchContext.popupNode &&
        (event = target.closest(
          '[role="menuitem"]:not([aria-disabled="true"]):not([disabled]), [role="menuitemcheckbox"]:not([aria-disabled="true"]):not([disabled]), [role="menuitemradio"]:not([aria-disabled="true"]):not([disabled])'
        ))
      ) {
        event = activeSearchContext.getEnabledMenuItems().indexOf(event);
        if (event !== -1 && event !== activeSearchContext.activeIndex) {
          activeSearchContext.updateHighlight(event);
        }
      }
    }
  };
  children = (
    <MenuPositioner
      anchor={anchor}
      positionMethod={isSubmenu ? "fixed" : undefined}
      collisionBoundary={collisionBoundary === "viewport" ? VIEWPORT_COLLISION_BOUNDARY : undefined}
      collisionPadding={
        isSubmenu ||
        context?.hasSubmenu !== true ||
        align !== "start" ||
        (side !== "top" && side !== "bottom")
          ? undefined
          : SUBMENU_COLLISION_PADDING
      }
      collisionAvoidance={isSubmenu ? SUBMENU_COLLISION_AVOIDANCE : undefined}
      sideOffset={offset ?? (menuSearchContext && !isSubmenu ? 0 : 4)}
      alignOffset={alignOffset ?? (isSubmenu ? getSubmenuAlignOffset : menuSearchContext ? -5 : 0)}
      side={side}
      align={align}
      className="z-[6000]"
    >
      <MenuPopup
        {...restProps}
        ref={activeSearchContext?.setPopupNode}
        aria-describedby={ariaDescribedBy}
        finalFocus={isSubmenu ? undefined : finalFocus}
        onClick={(clickEvent) => void clickEvent.stopPropagation()}
        onContextMenu={(contextMenuEvent) => {
          contextMenuEvent.preventDefault();
          contextMenuEvent.stopPropagation();
        }}
        onMouseOver={handleMouseOver}
        onMouseMove={handleMouseOver}
        onMouseLeave={() => {
          if (activeSearchContext?.hasSearch) {
            activeSearchContext.updateHighlight(null);
          }
        }}
        className={joinClassNames(
          "agy-overlay surface-glass bg-card text-foreground rounded-[10px] border border-border shadow-md outline-none no-focus-ring min-w-[160px] scrollbar-none flex flex-col animate-slideIn origin-[var(--transform-origin)]",
          !effectiveHasSubmenu && "overflow-y-auto",
          !effectiveHasSubmenu &&
            !className?.includes("max-h-") &&
            "max-h-[min(var(--available-height,calc(100dvh-16px)),calc(100dvh-16px))]",
          pad ? "p-1 gap-px" : "p-0",
          className
        )}
      >
        <MenuPaddingContext.Provider value={value}>
          {isSubmenu ? (
            <DropdownMenuContext.Provider value={value2}>
              <MenuSearchContext.Provider value={context2?.search ?? null}>
                {children}
              </MenuSearchContext.Provider>
            </DropdownMenuContext.Provider>
          ) : (
            children
          )}
        </MenuPaddingContext.Provider>
      </MenuPopup>
    </MenuPositioner>
  );
  return context2 ? (
    context2.open ? (
      children
    ) : null
  ) : (
    <MenuPortal container={container} keepMounted={keepMounted}>
      {children}
    </MenuPortal>
  );
}
export function DropdownMenuItem({
  children: children,
  size = "default",
  icon: icon,
  description: description,
  onClick: onClick,
  disabled = false,
  selected: selected,
  highlighted: highlighted,
  action: action,
  className: className,
  ...restProps
}) {
  var ctx = React.useContext(DropdownMenuContext),
    searchCtx = useMenuSearchContext(),
    hasSearch = searchCtx?.hasSearch ?? false,
    managedHighlight = (!!ctx?.ownsHighlight && highlighted !== undefined) || hasSearch;
  searchCtx = getMenuItemHoverHandlers({
    disabled: disabled,
    ctx: ctx,
    searchCtx: searchCtx,
    managedHighlight: managedHighlight,
  });
  action = action ? <DropdownMenuItemActionButton action={action} /> : undefined;
  children =
    description !== undefined ? (
      <span className="flex min-w-0 flex-col">
        <span className="truncate">{children}</span>
        <span className="truncate text-sm text-muted-foreground">{description}</span>
      </span>
    ) : (
      children
    );
  icon =
    icon !== undefined ? (
      <span data-icon="" className="flex shrink-0 items-center justify-center">
        {icon}
      </span>
    ) : null;
  return ctx?.isMobile ? (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        ctx.setIsOpen(false);
      }}
      className={joinClassNames(
        "agy-overlay-item group w-full px-2 py-2.5 min-h-11 text-left outline-none no-focus-ring select-none flex items-center rounded-lg cursor-pointer disabled:cursor-not-allowed text-secondary-foreground",
        selected ? "disabled:opacity-75" : "disabled:opacity-50",
        size === "lg" ? "gap-1.5" : "gap-2",
        (selected || highlighted) && "text-foreground",
        highlighted && "bg-secondary",
        hasSearch && "data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
        className
      )}
      {...restProps}
    >
      {icon}
      {children}
      <MenuItemTrailingSlot
        size={18}
        trailing={action}
        selected={selected}
        reserveSelectionSlot={size === "lg" ? selected !== undefined : !!selected}
      />
    </button>
  ) : (
    <MenuItem
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        onClick?.(clickEvent);
      }}
      {...searchCtx}
      disabled={disabled}
      className={joinClassNames(
        "agy-overlay-item group w-full pr-2 pl-2 [&:has(>svg:first-child)]:pl-1.5 [&:has(>[data-icon]:first-child)]:pl-1.5 [&:has(>.material-symbols-outlined:first-child)]:pl-1.5 text-left text-compact cursor-pointer data-[disabled]:cursor-not-allowed outline-none no-focus-ring transition-colors select-none flex items-center rounded-md",
        selected ? "data-[disabled]:opacity-75" : "data-[disabled]:opacity-50",
        size === "lg" ? "py-1.5 gap-1.5" : "py-1 gap-1.5",
        !managedHighlight &&
          !disabled &&
          "focus:bg-secondary focus:text-foreground data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
        ctx?.ownsHighlight &&
          !managedHighlight &&
          !disabled &&
          "hover:bg-secondary hover:text-foreground",
        selected || highlighted ? "text-foreground" : "text-secondary-foreground",
        highlighted && "bg-secondary",
        hasSearch && "data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
        className
      )}
      {...restProps}
    >
      {icon}
      {children}
      <MenuItemTrailingSlot
        size={size === "lg" ? 16 : 14}
        trailing={action}
        selected={selected}
        reserveSelectionSlot={size === "lg" ? selected !== undefined : !!selected}
      />
    </MenuItem>
  );
}
export function OverlayMenuCheckboxItem({
  checked: checked,
  onCheckedChange: onCheckedChange,
  children: children,
  className: className,
  onClick: onClick,
  disabled = false,
  closeOnClick = false,
  ...restProps
}) {
  var context = React.useContext(DropdownMenuContext);
  return context?.isMobile ? (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        onCheckedChange(!checked);
        if (closeOnClick) {
          context.setIsOpen(false);
        }
      }}
      className={joinClassNames(
        "agy-overlay-item group w-full px-2 py-2.5 min-h-11 text-left outline-none no-focus-ring select-none flex items-center rounded-lg cursor-pointer disabled:cursor-not-allowed text-secondary-foreground disabled:opacity-50 gap-2",
        "justify-between",
        className
      )}
      {...restProps}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center">
        {checked && <SymbolIcon name="check" size={18} className="shrink-0" />}
      </span>
    </button>
  ) : (
    <MenuCheckboxItem
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      closeOnClick={closeOnClick}
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        onClick?.(clickEvent);
      }}
      onMouseMove={(mouseEvent) => {
        if (!(
          disabled ||
          context?.ownsHighlight ||
          !document.hasFocus() ||
          document.activeElement === mouseEvent.currentTarget
        )) {
          mouseEvent.currentTarget.focus({
            preventScroll: true,
          });
        }
      }}
      className={joinClassNames(
        "agy-overlay-item group w-full pr-2 pl-2 [&:has(>svg:first-child)]:pl-1.5 [&:has(>[data-icon]:first-child)]:pl-1.5 [&:has(>.material-symbols-outlined:first-child)]:pl-1.5 text-left text-compact cursor-pointer data-[disabled]:cursor-not-allowed outline-none no-focus-ring transition-colors select-none flex items-center rounded-md data-[disabled]:opacity-50 py-1 gap-1.5",
        !disabled &&
          "focus:bg-secondary focus:text-foreground data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
        "text-secondary-foreground justify-between",
        "data-[checked]:text-foreground",
        className
      )}
      {...restProps}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <span className="ml-4 flex h-3.5 w-3.5 shrink-0 items-center justify-center">
        <MenuCheckboxItemIndicator className="flex">
          <SymbolIcon name="check" size={14} className="shrink-0" />
        </MenuCheckboxItemIndicator>
      </span>
    </MenuCheckboxItem>
  );
}
export function DropdownMenuRadioGroup({
  value: value,
  onValueChange: onValueChange,
  children: children,
  className: className,
  ...restProps
}) {
  var context = React.useContext(DropdownMenuContext),
    value2 = React.useMemo(
      () => ({
        value: value,
        onValueChange: onValueChange,
      }),
      [value, onValueChange]
    );
  return context?.isMobile ? (
    <OverlayRadioGroupContext.Provider value={value2}>
      <div className={joinClassNames("flex flex-col gap-px", className)} {...restProps}>
        {children}
      </div>
    </OverlayRadioGroupContext.Provider>
  ) : (
    <MenuRadioGroup
      value={value}
      onValueChange={onValueChange}
      className={joinClassNames("flex flex-col gap-px", className)}
      {...restProps}
    >
      {children}
    </MenuRadioGroup>
  );
}
export function OverlayMenuRadioItem({
  value: value,
  children: children,
  description: description,
  className: className,
  onClick: onClick,
  disabled = false,
  closeOnClick = false,
  ...restProps
}) {
  var context = React.useContext(DropdownMenuContext),
    context2 = React.useContext(OverlayRadioGroupContext);
  children = description ? (
    <span className="flex min-w-0 flex-col">
      <span className="truncate">{children}</span>
      <span className="whitespace-normal text-sm text-muted-foreground">{description}</span>
    </span>
  ) : (
    <span className="min-w-0 truncate">{children}</span>
  );
  if (context?.isMobile) {
    let isSelected = context2?.value === value;
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={(event) => {
          onClick?.(event);
          context2?.onValueChange(value);
          if (closeOnClick) {
            context.setIsOpen(false);
          }
        }}
        className={joinClassNames(
          "agy-overlay-item group w-full px-2 py-2.5 min-h-11 text-left outline-none no-focus-ring select-none flex items-center rounded-lg cursor-pointer disabled:cursor-not-allowed text-secondary-foreground disabled:opacity-50 gap-2",
          "justify-between",
          !!description && "items-start",
          isSelected && "text-foreground",
          className
        )}
        {...restProps}
      >
        {children}
        {isSelected && <SymbolIcon name="check" size={18} className="shrink-0" />}
      </button>
    );
  }
  return (
    <MenuRadioItem
      value={value}
      disabled={disabled}
      closeOnClick={closeOnClick}
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        onClick?.(clickEvent);
      }}
      className={joinClassNames(
        "agy-overlay-item group w-full pr-2 pl-2 [&:has(>svg:first-child)]:pl-1.5 [&:has(>[data-icon]:first-child)]:pl-1.5 [&:has(>.material-symbols-outlined:first-child)]:pl-1.5 text-left text-compact cursor-pointer data-[disabled]:cursor-not-allowed outline-none no-focus-ring transition-colors select-none flex items-center rounded-md data-[disabled]:opacity-50 py-1 gap-1.5 focus:bg-secondary focus:text-foreground data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
        "text-secondary-foreground justify-between",
        "data-[checked]:text-foreground",
        !!description && "items-start",
        className
      )}
      {...restProps}
    >
      {children}
      <MenuRadioItemIndicator>
        <SymbolIcon name="check" size={14} className="shrink-0" />
      </MenuRadioItemIndicator>
    </MenuRadioItem>
  );
}
export function MenuSeparator({ className: className }) {
  var context = React.useContext(DropdownMenuContext),
    context2 = React.useContext(MenuPaddingContext);
  className = joinClassNames("h-px bg-border my-1", context2.pad && "-mx-1", className);
  return context?.isMobile ? <div className={className} /> : <Separator className={className} />;
}
export function DropdownMenuGroup({ children: children, className: className, ...restProps }) {
  var context = React.useContext(DropdownMenuContext),
    context2 = React.useContext(MenuPaddingContext);
  className = joinClassNames("flex flex-col gap-px", !context2.pad && "p-1", className);
  return context?.isMobile ? (
    <div className={className} {...restProps}>
      {children}
    </div>
  ) : (
    <MenuGroup className={className} {...restProps}>
      {children}
    </MenuGroup>
  );
}
export function OverlayMenuGroupLabel({ children: children, className: className, ...restProps }) {
  return React.useContext(DropdownMenuContext)?.isMobile ? (
    <div
      className={joinClassNames(
        "text-sm p-2 pb-1 text-muted-foreground font-medium select-none",
        className
      )}
      {...restProps}
    >
      {children}
    </div>
  ) : (
    <MenuGroupLabel
      className={joinClassNames(
        "text-sm px-2 pb-1 text-muted-foreground font-medium select-none",
        className
      )}
      {...restProps}
    >
      {children}
    </MenuGroupLabel>
  );
}
export function OverlayMenuSubmenu({
  children: children,
  title: title,
  searchQuery: searchQuery,
  onSearchQueryChange: onSearchQueryChange,
  onOpenChange: onOpenChange,
}) {
  var context = React.useContext(DropdownMenuContext),
    menuSearchContext = useMenuSearchContext(),
    parentSubmenuContext = React.useContext(MenuSubmenuContext),
    id = React.useId(),
    [open, setOpen] = React.useState(false),
    [hasSubmenu, setHasSubmenu] = React.useState(false),
    markHasSubmenu = React.useCallback(() => {
      setHasSubmenu(true);
    }, []),
    depth = parentSubmenuContext?.depth ?? 0,
    parentMarkHasSubmenu = parentSubmenuContext
      ? parentSubmenuContext.markHasSubmenu
      : context?.markHasSubmenu;
  React.useLayoutEffect(() => {
    parentMarkHasSubmenu?.();
  }, [parentMarkHasSubmenu]);
  var current =
      (parentSubmenuContext = context?.isMobile ?? false) && (context?.path.includes(id) ?? false),
    ref = React.useRef(current);
  React.useEffect(() => {
    if (ref.current !== current) {
      ref.current = current;
      onOpenChange?.(current);
    }
  }, [current, onOpenChange]);
  var search = useMenuSearch({
    open: parentSubmenuContext ? current : open,
    searchQuery: searchQuery,
    onSearchQueryChange: onSearchQueryChange,
  });
  searchQuery = React.useMemo(
    () => ({
      id: id,
      depth: depth + 1,
      title: title,
      open: open,
      hasSubmenu: hasSubmenu,
      markHasSubmenu: markHasSubmenu,
      search: search,
    }),
    [id, depth, title, open, hasSubmenu, markHasSubmenu, search]
  );
  return (
    <MenuSubmenuContext.Provider value={searchQuery}>
      {context?.isMobile ? (
        children
      ) : (
        <MenuSubmenuRoot
          highlightItemOnHover={!search.hasSearch}
          onOpenChange={(nextOpen) => {
            setOpen(nextOpen);
            onOpenChange?.(nextOpen);
            if (!nextOpen && menuSearchContext?.hasSearch) {
              nextOpen = menuSearchContext
                .getEnabledMenuItems()
                .findIndex((item) => item.matches(":hover"));
              if (nextOpen !== -1) {
                menuSearchContext.updateHighlight(nextOpen);
              }
            }
          }}
        >
          {children}
        </MenuSubmenuRoot>
      )}
    </MenuSubmenuContext.Provider>
  );
}
export function OverlayMenuSubmenuTrigger({
  children: children,
  className: className,
  onDesktopClick: onDesktopClick,
  disabled = false,
  selected = false,
  ...restProps
}) {
  var ctx = React.useContext(DropdownMenuContext),
    ref = React.useRef(false),
    searchCtx = useMenuSearchContext(),
    hasSearch = searchCtx?.hasSearch ?? false,
    context = React.useContext(MenuSubmenuContext),
    menuItemHoverHandlers = getMenuItemHoverHandlers({
      disabled: disabled,
      ctx: ctx,
      searchCtx: searchCtx,
      preventBaseUI: true,
    });
  return ctx?.isMobile && context ? (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        ctx.push(context.id);
      }}
      className={joinClassNames(
        "agy-overlay-item group w-full px-2 py-2.5 min-h-11 text-left outline-none no-focus-ring select-none flex items-center rounded-lg cursor-pointer disabled:cursor-not-allowed text-secondary-foreground disabled:opacity-50 gap-2",
        "justify-between",
        className
      )}
      {...restProps}
    >
      <span className="flex min-w-0 items-center gap-1.5 truncate">{children}</span>
      {selected && <MenuCheckIcon size={18} />}
      <SymbolIcon name="chevron_right" size={18} className="shrink-0 opacity-50" />
    </button>
  ) : (
    <MenuSubmenuTrigger
      disabled={disabled}
      onPointerDown={(pointerEvent) => {
        ref.current = pointerEvent.pointerType === "touch";
      }}
      onPointerCancel={() => {
        ref.current = false;
      }}
      onKeyDown={() => {
        ref.current = false;
      }}
      onClick={(clickEvent) => {
        clickEvent.stopPropagation();
        clickEvent = ref.current;
        ref.current = false;
        if (!clickEvent) {
          onDesktopClick?.();
        }
      }}
      {...menuItemHoverHandlers}
      onMouseLeave={(mouseEvent) => {
        if (hasSearch) {
          mouseEvent = mouseEvent.relatedTarget;
          var targetMenu = mouseEvent?.closest?.('[role="menu"]');
          targetMenu = !!targetMenu && targetMenu !== searchCtx?.popupNode;
          if (!(
            mouseEvent?.closest?.(
              '[role="menuitem"]:not([aria-disabled="true"]):not([disabled]), [role="menuitemcheckbox"]:not([aria-disabled="true"]):not([disabled]), [role="menuitemradio"]:not([aria-disabled="true"]):not([disabled])'
            ) ||
            targetMenu ||
            context?.open
          )) {
            searchCtx?.updateHighlight(null);
          }
        }
      }}
      className={joinClassNames(
        "agy-overlay-item group w-full pr-2 pl-2 [&:has(>svg:first-child)]:pl-1.5 [&:has(>[data-icon]:first-child)]:pl-1.5 [&:has(>.material-symbols-outlined:first-child)]:pl-1.5 text-left text-compact cursor-pointer data-[disabled]:cursor-not-allowed outline-none no-focus-ring transition-colors select-none flex items-center rounded-md data-[disabled]:opacity-50 py-1 gap-1.5",
        !hasSearch &&
          !disabled &&
          "focus:bg-secondary focus:text-foreground data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
        ctx?.ownsHighlight && !hasSearch && !disabled && "hover:bg-secondary hover:text-foreground",
        hasSearch && "data-[highlighted]:bg-secondary data-[highlighted]:text-foreground",
        "[&:has(>span:first-child>svg:first-child)]:pl-1.5 [&:has(>span:first-child>[data-icon]:first-child)]:pl-1.5 [&:has(>span:first-child>.material-symbols-outlined:first-child)]:pl-1.5",
        "group",
        selected ? "text-foreground" : "text-secondary-foreground",
        "justify-between",
        className
      )}
      {...restProps}
    >
      <span className="flex items-center gap-1.5 min-w-0 flex-1 truncate">{children}</span>
      {selected && (
        <MenuCheckIcon
          size={14}
          className={joinClassNames(
            "can-hover:group-hover:hidden can-hover:group-data-[highlighted]:hidden",
            !hasSearch && "can-hover:group-focus:hidden"
          )}
        />
      )}
      <span
        className={joinClassNames(
          "flex shrink-0 pl-1 opacity-50",
          selected &&
            joinClassNames(
              "can-hover:hidden can-hover:group-hover:flex can-hover:group-data-[highlighted]:flex",
              !hasSearch && "can-hover:group-focus:flex"
            )
        )}
      >
        <SymbolIcon name="chevron_right" size={14} />
      </span>
    </MenuSubmenuTrigger>
  );
}
export function MenuSearchInput({
  placeholder = "Search...",
  autoFocus: autoFocus,
  className: className,
  containerClassName: containerClassName,
  "data-testid": testId = "menu-search",
  ...restProps
}) {
  var menuSearchContext = useMenuSearchContext(),
    context = React.useContext(MenuPaddingContext),
    isTouchInput = useIsTouchInput(),
    searchQuery = menuSearchContext?.searchQuery ?? "",
    ref2 = React.useRef(null),
    registerSearchInput = menuSearchContext?.registerSearchInput,
    ref = React.useCallback(
      (current) => {
        ref2.current = current;
        registerSearchInput?.(current);
      },
      [registerSearchInput]
    ),
    shouldAutoFocus = autoFocus ?? !isTouchInput;
  React.useEffect(() => {
    if (shouldAutoFocus) {
      var animationFrameId = requestAnimationFrame(() => {
        if (document.hasFocus()) {
          ref2.current?.focus();
        }
      });
      return () => {
        cancelAnimationFrame(animationFrameId);
      };
    }
  }, [shouldAutoFocus]);
  return (
    <div
      data-testid={testId}
      className={joinClassNames(
        "flex items-center gap-1.5 pl-2.5 pr-3 py-1.5 border-b border-border outline-none no-focus-ring shrink-0",
        context.pad && "-mx-1 -mt-1",
        containerClassName
      )}
    >
      <SymbolIcon name="search" size={16} className="text-muted-foreground shrink-0 w-4 h-4" />
      <input
        ref={ref}
        type="text"
        value={searchQuery}
        onChange={(event) => {
          menuSearchContext?.setSearchQuery(event.target.value);
          menuSearchContext?.updateHighlight(null);
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape" && event.key !== "Tab") {
            event.stopPropagation();
            var enabledMenuItems = menuSearchContext?.getEnabledMenuItems() ?? [];
            if (enabledMenuItems.length !== 0) {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                menuSearchContext?.navigate((prevIndex) =>
                  prevIndex === null || prevIndex >= enabledMenuItems.length - 1 ? 0 : prevIndex + 1
                );
              } else {
                if (event.key === "ArrowUp") {
                  event.preventDefault();
                  menuSearchContext?.navigate((currentIndex) =>
                    currentIndex === null || currentIndex <= 0
                      ? enabledMenuItems.length - 1
                      : currentIndex - 1
                  );
                } else {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    event = menuSearchContext?.activeIndex;
                    if (event !== null && event !== undefined && enabledMenuItems[event]) {
                      enabledMenuItems[event].click();
                    } else {
                      if (event === null && searchQuery.trim().length > 0) {
                        enabledMenuItems[0]?.click();
                      }
                    }
                  }
                }
              }
            }
          }
        }}
        placeholder={placeholder}
        aria-label={placeholder}
        className={joinClassNames(
          "w-full bg-transparent !border-none !outline-none text-compact focus:!outline-none no-focus-ring shadow-none placeholder:text-muted-foreground py-0.5",
          className
        )}
        style={{
          border: "none",
          borderWidth: 0,
          borderColor: "transparent",
          outline: "none",
          boxShadow: "none",
          WebkitAppearance: "none",
          appearance: "none",
        }}
        {...restProps}
      />
    </div>
  );
}
export function FilterableMenuList({
  children: children,
  className: className,
  emptyMessage = "No matching items",
  filter = true,
  freezeHeightOnFilter = true,
  freezeWidthOnFilter = true,
  fade = true,
  style: style,
  onScroll: onScroll,
  ...restProps
}) {
  var ref = useMenuSearchContext(),
    context = React.useContext(MenuPaddingContext),
    ref2 = React.useRef(null),
    [frozenHeight, setFrozenHeight] = React.useState(null),
    [frozenWidth, setFrozenWidth] = React.useState(null),
    [hasVisibleItems, setHasVisibleItems] = React.useState(true),
    {
      scrollRef: scrollRef,
      overflow: overflow,
      hasOverflow: hasOverflow,
      onScroll: onScroll2,
    } = useScrollOverflow({
      direction: "vertical",
    }),
    searchQuery = ref?.searchQuery ?? "";
  React.useLayoutEffect(() => {
    if (ref2.current) {
      if (filter) {
        let normalizedQuery = searchQuery.trim().toLowerCase(),
          parentMenu = ref2.current.closest('[role="menu"]'),
          menuItems = Array.from(
            ref2.current.querySelectorAll(
              '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]'
            )
          ).filter(
            (item) =>
              !(
                (parentMenu && item.closest('[role="menu"]') !== parentMenu) ||
                item.closest("[inert]")
              )
          );
        if (menuItems.length === 0) {
          setHasVisibleItems(false);
          return;
        }
        let visibleCount = 0;
        menuItems.forEach((item) => {
          if (normalizedQuery) {
            let matchesQuery = (item.textContent?.toLowerCase() ?? "").includes(normalizedQuery);
            item.style.display = matchesQuery ? "" : "none";
            if (matchesQuery) {
              visibleCount++;
            }
          } else {
            item.style.display = "";
            visibleCount++;
          }
        });
        setHasVisibleItems(visibleCount > 0);
      }
      if (!searchQuery.trim()) {
        if (freezeHeightOnFilter) {
          setFrozenHeight(ref2.current.offsetHeight);
        }
        if (freezeWidthOnFilter) {
          setFrozenWidth(ref2.current.offsetWidth);
        }
      }
    }
  }, [freezeHeightOnFilter, freezeWidthOnFilter, searchQuery, filter, children]);
  var isEmpty = !hasVisibleItems || React.Children.count(children) === 0,
    setListNode = ref?.setListNode;
  ref = React.useCallback(
    (current) => {
      ref2.current = current;
      setListNode?.(current);
      scrollRef(current);
    },
    [setListNode, scrollRef]
  );
  var handleScroll = React.useCallback(
      (event) => {
        onScroll?.(event);
        if (fade) {
          onScroll2();
        }
      },
      [onScroll, fade, onScroll2]
    ),
    maskImage =
      fade && hasOverflow
        ? overflow.top && overflow.bottom
          ? "linear-gradient(to bottom, transparent, black 12px, black calc(100% - 12px), transparent)"
          : overflow.top
            ? "linear-gradient(to bottom, transparent, black 12px)"
            : overflow.bottom
              ? "linear-gradient(to bottom, black calc(100% - 12px), transparent)"
              : undefined
        : undefined;
  return (
    <div
      ref={ref}
      onScroll={handleScroll}
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        maskImage: maskImage,
        WebkitMaskImage: maskImage,
        minHeight:
          freezeHeightOnFilter && searchQuery.trim() ? (frozenHeight ?? undefined) : undefined,
        minWidth:
          freezeWidthOnFilter && searchQuery.trim() ? (frozenWidth ?? undefined) : undefined,
        ...style,
      }}
      className={joinClassNames(
        "max-h-64 overflow-y-auto flex flex-col gap-px scrollbar-none",
        context.pad ? "-mx-1 px-1" : "p-1",
        className
      )}
      {...restProps}
    >
      {children}
      {isEmpty && searchQuery.trim().length > 0 && (
        <div className="flex items-center justify-center py-4 px-2 text-sm text-muted-foreground select-none">
          {emptyMessage}
        </div>
      )}
    </div>
  );
}
export function useCloseDropdownMenu() {
  var setIsOpen = React.useContext(DropdownMenuContext)?.setIsOpen;
  return React.useCallback(() => {
    setIsOpen?.(false);
  }, [setIsOpen]);
}
export function QuotaProgressCircle({
  remainingFraction: remainingFraction,
  disabled: disabled,
  className: className,
}) {
  if (disabled) return null;
  disabled =
    remainingFraction !== undefined && remainingFraction < 0.1
      ? "stroke-red-500 dark:stroke-red-600"
      : remainingFraction !== undefined && remainingFraction < 0.25
        ? "stroke-yellow-500 dark:stroke-yellow-600"
        : "stroke-green-500 dark:stroke-green-600";
  var strokeDashoffset =
    remainingFraction !== undefined
      ? strokeDasharray2 - remainingFraction * strokeDasharray2
      : strokeDasharray2;
  return (
    <div
      className={joinClassNames(
        "relative rounded-full bg-muted/20 dark:bg-muted/10 flex items-center justify-center flex-shrink-0",
        className
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        shapeRendering="geometricPrecision"
        className="w-full h-full transform -rotate-90"
      >
        <circle
          cx="16"
          cy="16"
          r={13}
          fill="transparent"
          stroke="currentColor"
          strokeOpacity="0.4"
          className="text-muted-foreground"
          strokeWidth="3"
        />
        {remainingFraction !== undefined && (
          <circle
            data-testid="quota-progress-circle"
            cx="16"
            cy="16"
            r={13}
            fill="transparent"
            className={disabled}
            strokeWidth="4"
            strokeDasharray={strokeDasharray2}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="butt"
          />
        )}
      </svg>
    </div>
  );
}
function ModelQuotaBucketRow({
  label: label,
  remainingFraction: remainingFraction,
  refreshText: refreshText,
  disabled: disabled,
}) {
  return (
    <SettingsRow
      label={<span className={disabled ? "text-secondary-foreground" : ""}>{label}</span>}
      description={refreshText}
      rightElement={
        <div className="flex flex-row items-center gap-3 flex-shrink-0 w-24 justify-end">
          <span
            className={`font-semibold text-foreground text-right ${disabled || remainingFraction === undefined ? "invisible" : ""}`}
          >
            {remainingFraction !== undefined ? `${Math.round(remainingFraction * 100)}%` : "0%"}
          </span>
          <div className="relative w-8 h-8 flex-shrink-0">
            <QuotaProgressCircle
              remainingFraction={remainingFraction}
              disabled={disabled}
              className="w-full h-full"
            />
          </div>
        </div>
      }
    />
  );
}
function ModelQuotaGroupSection({ group: group }) {
  var id = React.useId(),
    buckets = group.buckets && group.buckets.length > 0;
  return (
    <SettingsSection
      title={
        <div className="flex items-center gap-1.5">
          <span>{group.displayName}</span>
          {group.description && buckets && (
            <>
              <span
                data-tooltip-id={id}
                className="cursor-pointer select-none inline-flex items-center"
              >
                <SymbolIcon
                  name="info"
                  className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground transition-colors"
                />
              </span>
              <CompactTooltipBaseUi id={id}>{group.description}</CompactTooltipBaseUi>
            </>
          )}
        </div>
      }
    >
      <SettingsCard>
        {!buckets && group.description && (
          <SettingsRow
            label={<span className="text-secondary-foreground">{group.description}</span>}
          />
        )}
        {buckets &&
          group.buckets.map((bucket, index) => {
            if (!bucket.displayName) return null;
            var formattedBucket = formatQuotaBucket(bucket);
            return (
              <ModelQuotaBucketRow
                key={bucket.bucketId || index}
                label={bucket.displayName}
                remainingFraction={formattedBucket.remainingFraction}
                refreshText={formattedBucket.refreshText}
                disabled={formattedBucket.disabled}
              />
            );
          })}
      </SettingsCard>
    </SettingsSection>
  );
}
function AgentSoundVolumeRow() {
  var settingsState = useSettingsState(),
    value2 = usePrefValue("agentSoundVolume") ?? 100,
    saveVolume = React.useCallback(
      (volume) => {
        settingsState.setPrefValue("agentSoundVolume", volume);
      },
      [settingsState]
    ),
    {
      value: value,
      setValue: setValue,
      save: save,
      onFocus: onFocus,
      onBlur: onBlur,
    } = useDebouncedInputSave(String(value2), saveVolume);
  value2 = Number(value);
  return (
    <SettingsRow
      label="Volume"
      description="Set the volume of agent sounds."
      rightElement={
        <div className="flex items-center gap-3">
          <input
            aria-label="Chime volume"
            type="range"
            min="0"
            max="100"
            value={value2}
            onChange={(event) => {
              setValue(event.target.value);
              save(Number(event.target.value));
            }}
            onFocus={onFocus}
            onBlur={onBlur}
            className={
              "appearance-none cursor-pointer max-w-[120px] h-1.5 rounded-full outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
            }
            style={{
              background: `linear-gradient(to right, var(--primary) ${value2}%, var(--secondary) ${value2}%)`,
            }}
          />
          <span className="text-sm w-8 font-medium">{value2}%</span>
        </div>
      }
    />
  );
}
export function resolveTerminalGroupKey(terminal, terminalSplitGroups) {
  return (
    terminalSplitGroups?.get(terminal.terminalId) ?? terminal.splitGroupId ?? terminal.terminalId
  );
}
export function getSplitGroupTerminals(terminalId, terminals, terminalSplitGroups) {
  var terminal = terminals.find((item) => item.terminalId === terminalId),
    groupKey = terminal ? resolveTerminalGroupKey(terminal, terminalSplitGroups) : terminalId;
  return terminals.filter(
    (item) => resolveTerminalGroupKey(item, terminalSplitGroups) === groupKey
  );
}
export function buildTerminalSplitGroups(terminals, terminalSplitGroups) {
  var map = new Map();
  for (let terminal of terminals) {
    terminals = resolveTerminalGroupKey(terminal, terminalSplitGroups);
    let groupMembers = map.get(terminals);
    if (groupMembers) {
      groupMembers.push(terminal);
    } else {
      map.set(terminals, [terminal]);
    }
  }
  terminalSplitGroups = Array.from(map.entries(), ([key, members]) => {
    members.sort((leftTerminal, rightTerminal) =>
      leftTerminal.terminalId < rightTerminal.terminalId ? -1 : 1
    );
    var createdAt = Number.POSITIVE_INFINITY;
    for (let member of members)
      createdAt = Math.min(createdAt, member.createdAtMs ?? Number.POSITIVE_INFINITY);
    return {
      key: key,
      members: members,
      createdAt: createdAt,
    };
  });
  terminalSplitGroups.sort((leftGroup, rightGroup) =>
    leftGroup.createdAt !== rightGroup.createdAt
      ? leftGroup.createdAt - rightGroup.createdAt
      : leftGroup.members[0].terminalId < rightGroup.members[0].terminalId
        ? -1
        : 1
  );
  return terminalSplitGroups.map(({ key: key, members: members }) => {
    var anchorTerminal = members[0];
    return {
      groupKey: key,
      anchorId: anchorTerminal.terminalId,
      ownerConversationId: anchorTerminal.conversationId ?? "",
      title: anchorTerminal.title || "Terminal",
      memberIds: members.map((item) => item.terminalId),
    };
  });
}
export async function loadScopedTerminals({
  store: store,
  conversationId: conversationId,
  envKey: envKey,
}) {
  let [convProcs, stamped] = await Promise.all([
    conversationId ? loadConversationTerminals(store, conversationId) : Promise.resolve([]),
    envKey ? loadWorkspaceTerminals(store, envKey) : Promise.resolve([]),
  ]);
  return {
    convProcs: convProcs,
    stamped: stamped,
  };
}
export function resolveActiveTerminalGroup(groups, activeTerminalId) {
  return (
    groups.find((item) => !!activeTerminalId && item.memberIds.includes(activeTerminalId)) ??
    groups[0]
  );
}
export function getTerminalSplitGroups(groups, terminalScope, activeGroup) {
  terminalScope = getScopedTerminals(groups, terminalScope);
  groups = buildTerminalSplitGroups(terminalScope, groups.splitGroupProvider.getState());
  activeGroup = resolveActiveTerminalGroup(groups, activeGroup);
  return {
    groups: groups,
    activeGroup: activeGroup,
  };
}
export function loadConversationTerminals(terminalStore, conversationId) {
  if (conversationId === "" || terminalStore.loadedConversations.has(conversationId))
    return Promise.resolve(getConversationTerminals(terminalStore, conversationId));
  var backend = terminalStore.backend;
  if (!backend) return Promise.resolve(getConversationTerminals(terminalStore, conversationId));
  var inFlightLoad = terminalStore.inFlightConversationLoads.get(conversationId);
  if (inFlightLoad) return inFlightLoad;
  inFlightLoad = (async () => {
    let processes = await listTerminalProcesses(
      backend,
      conversationId,
      undefined,
      undefined,
      terminalStore.heldProcess
    );
    if (terminalStore.loadedConversations.has(conversationId)) {
      disposeUnreferencedTerminals(terminalStore, processes);
      return getConversationTerminals(terminalStore, conversationId);
    }
    let set = new Set(processes.map((item) => item.terminalId)),
      mergedTerminals = [
        ...processes,
        ...getConversationTerminals(terminalStore, conversationId).filter(
          (item) => !set.has(item.terminalId)
        ),
      ];
    syncConversationTerminals(terminalStore, conversationId, mergedTerminals);
    return getConversationTerminals(terminalStore, conversationId);
  })().finally(() => {
    terminalStore.inFlightConversationLoads.delete(conversationId);
  });
  terminalStore.inFlightConversationLoads.set(conversationId, inFlightLoad);
  return inFlightLoad;
}
function loadWorkspaceTerminals(terminalStore, workspaceUri) {
  var uriKey = normalizeUriKey(workspaceUri),
    inFlightLoad = terminalStore.inFlightWorkspaceLoads.get(uriKey);
  if (inFlightLoad) return inFlightLoad;
  var backend = terminalStore.backend;
  if (!backend) return Promise.resolve(getWorkspaceListTerminals(terminalStore, workspaceUri));
  var syncOptions = {
    sinceSeq: terminalStore.mutationSeq,
  };
  inFlightLoad = (async () => {
    let processes = await listTerminalProcesses(
        backend,
        undefined,
        undefined,
        workspaceUri,
        terminalStore.heldProcess
      ),
      workspaceTerminals = processes.filter((item) => !!item.workspaceUri),
      nonWorkspaceTerminals = processes.filter((item) => !item.workspaceUri);
    syncWorkspaceTerminals(terminalStore, workspaceUri, workspaceTerminals, syncOptions);
    if (nonWorkspaceTerminals.length > 0) {
      disposeUnreferencedTerminals(terminalStore, nonWorkspaceTerminals);
    }
    return getWorkspaceListTerminals(terminalStore, workspaceUri);
  })().finally(() => {
    terminalStore.inFlightWorkspaceLoads.delete(uriKey);
  });
  terminalStore.inFlightWorkspaceLoads.set(uriKey, inFlightLoad);
  return inFlightLoad;
}
export function getScopedTerminals(
  terminalStore,
  { conversationId: conversationId, envKey: envKey }
) {
  conversationId =
    terminalStore.listTerminalProviders.get(`conv:${conversationId}`)?.getState() ?? [];
  return envKey
    ? [
        ...(terminalStore.listTerminalProviders.get(normalizeUriKey(envKey))?.getState() ?? []),
        ...conversationId,
      ]
    : conversationId;
}
function collectStoreTerminals(terminalStore) {
  var set = new Set(),
    collectFromProvider = (provider) => {
      for (let terminal of provider.getState()) set.add(terminal);
    };
  terminalStore.terminalProviders.forEach(collectFromProvider);
  terminalStore.listTerminalProviders.forEach(collectFromProvider);
  return set;
}
export function registerTerminalFocusHandler(context, terminalId, focusHandler) {
  context.focusHandlers.set(terminalId, focusHandler);
  return () => {
    if (context.focusHandlers.get(terminalId) === focusHandler) {
      context.focusHandlers.delete(terminalId);
    }
  };
}
function disposeUnreferencedTerminals(terminalStore, candidates) {
  var referencedTerminals = collectStoreTerminals(terminalStore);
  for (let terminal of new Set(candidates)) {
    if (!referencedTerminals.has(terminal)) {
      if (terminalStore.processesById.get(terminal.terminalId) === terminal) {
        terminalStore.processesById.delete(terminal.terminalId);
        removeTerminalFromSplitGroup(terminalStore, terminal.terminalId);
      }
      terminal.dispose();
    }
  }
}
function markConversationTerminalsLoaded(terminalStore, conversationId) {
  terminalStore.loadedConversations.add(conversationId);
  terminalStore.isConversationLoadedProviders.get(conversationId)?.setState(true);
}
function syncProjectTerminals(terminalStore, terminals) {
  var map = new Map();
  reconcileTerminalProcesses(terminalStore, terminals).forEach((item) => {
    var conversationId = item.conversationId ? item.conversationId : "",
      conversationTerminals = map.get(conversationId) ?? [];
    map.set(conversationId, [...conversationTerminals, item]);
  });
  var previousTerminals = [];
  map.forEach((item, index) => {
    index = getOrCreateTerminalProvider(terminalStore, index);
    previousTerminals.push(...index.getState());
    index.setState(item);
  });
  syncProjectTerminalProviders(terminalStore);
  disposeUnreferencedTerminals(terminalStore, [...previousTerminals, ...terminals]);
  syncTerminalSubscriptions(terminalStore);
}
function registerTerminalSplitGroups(terminalStore, terminals) {
  var map = new Map();
  for (var item of terminals) {
    if (item.splitGroupId) map.set(item.splitGroupId, (map.get(item.splitGroupId) ?? 0) + 1);
  }
  item = terminalStore.splitGroupProvider.getState();
  var nextSplitGroups = null;
  for (let terminal of terminals) {
    if (!(
      !terminal.splitGroupId ||
      (map.get(terminal.splitGroupId) ?? 0) < 2 ||
      item.has(terminal.terminalId)
    )) {
      nextSplitGroups = nextSplitGroups ?? new Map(item);
      nextSplitGroups.set(terminal.terminalId, terminal.splitGroupId);
    }
  }
  if (nextSplitGroups) {
    terminalStore.splitGroupProvider.setState(nextSplitGroups);
  }
}
export function hydrateProjectTerminals(terminalStore, projectId, terminals, conversationId) {
  if (terminalStore.loadedProjects.has(projectId)) {
    disposeUnreferencedTerminals(terminalStore, terminals);
  } else {
    terminalStore.loadedProjects.add(projectId);
    markConversationTerminalsLoaded(terminalStore, conversationId);
    terminals.forEach((item) => {
      markConversationTerminalsLoaded(
        terminalStore,
        item.conversationId ? item.conversationId : ""
      );
    });
    syncProjectTerminals(terminalStore, terminals);
    registerTerminalSplitGroups(terminalStore, terminals);
  }
}
export function isTerminalScopeLoaded(terminalStore, scope, conversationId, effectiveProjectId) {
  effectiveProjectId = effectiveProjectId ?? "";
  return scope === "project"
    ? terminalStore.loadedProjects.has(effectiveProjectId)
    : effectiveProjectId
      ? terminalStore.loadedProjects.has(effectiveProjectId)
      : terminalStore.loadedConversations.has(conversationId);
}
export function getPendingCreateProvider(terminalStore, conversationId, c) {
  conversationId = `${c}:${conversationId}`;
  c = terminalStore.pendingCreateProviders.get(conversationId);
  if (!c) {
    c = new ObservableState(false);
    terminalStore.pendingCreateProviders.set(conversationId, c);
  }
  return c;
}
export function getConversationTerminals(terminalStore, conversationId) {
  return terminalStore.terminalProviders.get(conversationId)?.getState() ?? [];
}
function getOrCreateTerminalListProvider(terminalStore, listKey) {
  var provider = terminalStore.listTerminalProviders.get(listKey);
  if (!provider) {
    provider = new ObservableState([]);
    terminalStore.listTerminalProviders.set(listKey, provider);
  }
  return provider;
}
function reconcileTerminalProcesses(terminalStore, processes) {
  return processes.map((item) => {
    {
      let existingProcess = terminalStore.processesById.get(item.terminalId);
      if (existingProcess && !existingProcess.disposed) {
        item = existingProcess;
      } else {
        terminalStore.processesById.set(item.terminalId, item);
      }
    }
    return item;
  });
}
function setConversationTerminals(terminalStore, conversationId, terminals) {
  getOrCreateTerminalProvider(terminalStore, conversationId).setState(terminals);
  syncProjectTerminalProviders(terminalStore);
  syncTerminalSubscriptions(terminalStore);
}
export function syncConversationTerminals(terminalStore, conversationId, terminals) {
  markConversationTerminalsLoaded(terminalStore, conversationId);
  var conversationTerminals = getConversationTerminals(terminalStore, conversationId),
    listProvider = getOrCreateTerminalListProvider(terminalStore, `conv:${conversationId}`),
    state = listProvider.getState(),
    reconciledTerminals = reconcileTerminalProcesses(terminalStore, terminals),
    nonWorkspaceTerminals = reconciledTerminals.filter((item) => !item.workspaceUri);
  listProvider.setState(nonWorkspaceTerminals);
  for (let terminal of reconciledTerminals) {
    if (!terminal.workspaceUri) continue;
    listProvider = normalizeUriKey(terminal.workspaceUri);
    if (terminalStore.loadedWorkspaces.has(listProvider)) continue;
    listProvider = getOrCreateTerminalListProvider(terminalStore, listProvider);
    nonWorkspaceTerminals = listProvider.getState();
    if (!nonWorkspaceTerminals.some((item) => item.terminalId === terminal.terminalId)) {
      listProvider.setState([...nonWorkspaceTerminals, terminal]);
    }
  }
  setConversationTerminals(terminalStore, conversationId, reconciledTerminals);
  registerTerminalSplitGroups(terminalStore, reconciledTerminals);
  disposeUnreferencedTerminals(terminalStore, [...conversationTerminals, ...state, ...terminals]);
}
function removeTerminalFromSplitGroup(terminalStore, terminalId) {
  var splitGroups = terminalStore.splitGroupProvider.getState(),
    splitGroupId = splitGroups.get(terminalId);
  if (splitGroupId) {
    splitGroups = new Map(splitGroups);
    splitGroups.delete(terminalId);
    terminalStore.paneSizesByGroup.delete(splitGroupId);
    terminalStore.splitGroupProvider.setState(splitGroups);
  }
}
function getWorkspaceListTerminals(terminalStore, workspaceUri) {
  return terminalStore.listTerminalProviders.get(normalizeUriKey(workspaceUri))?.getState() ?? [];
}
function syncTerminalSubscriptions(terminalStore) {
  var set = new Set();
  for (var providerMap of [
    terminalStore.terminalProviders,
    terminalStore.listTerminalProviders,
    terminalStore.projectTerminalProviders,
  ])
    providerMap.forEach((item) => {
      for (let terminal of item.getState()) set.add(terminal);
    });
  terminalStore.procSubscriptions.forEach((procSubscription, index) => {
    if (!set.has(index)) {
      procSubscription.forEach((item) => {
        item.dispose();
      });
      terminalStore.procSubscriptions.delete(index);
    }
  });
  for (let terminalProcess of set) {
    if (terminalStore.procSubscriptions.has(terminalProcess)) continue;
    providerMap = () => {
      notifyTerminalUpdated(terminalStore, terminalProcess);
    };
    providerMap = [
      terminalProcess.onTitleChanged(providerMap),
      terminalProcess.onCwdChanged(providerMap),
      terminalProcess.onExit((exitCode) => {
        terminalStore.logEvent?.(analyticsEvents.TERMINAL_PROCESS_EXITED, {
          extra: {
            conversationId: terminalProcess.conversationId ?? "",
            terminalId: terminalProcess.terminalId,
            exitCode: String(exitCode),
          },
        });
        if (exitCode !== 0) {
          terminalStore.recordError?.(
            uiErrorIds.TERMINAL_PROCESS_EXIT_ERROR,
            Error(
              `Terminal process ${terminalProcess.terminalId} exited with non-zero code ${exitCode}`
            )
          );
        }
        if (terminalStore.removeOnExit && exitCode !== 124) {
          removeTerminalFromStore(terminalStore, terminalProcess.terminalId);
        } else {
          notifyTerminalUpdated(terminalStore, terminalProcess);
        }
      }),
    ];
    let latencySubscription = terminalProcess.onInputLatency?.((latencyMs) => {
      if (!(Math.random() > 0.1)) {
        terminalStore.logEvent?.(analyticsEvents.TERMINAL_TYPING_LATENCY, {
          extra: {
            conversationId: terminalProcess.conversationId ?? "",
            terminalId: terminalProcess.terminalId,
            latency_ms: latencyMs.toFixed(2),
          },
        });
      }
    });
    if (latencySubscription) {
      providerMap.push(latencySubscription);
    }
    terminalStore.procSubscriptions.set(terminalProcess, providerMap);
  }
}
function syncWorkspaceTerminals(terminalStore, workspaceUri, terminals, options) {
  var uriKey = normalizeUriKey(workspaceUri);
  terminalStore.loadedWorkspaces.add(uriKey);
  terminalStore.isWorkspaceLoadedProviders.get(uriKey)?.setState(true);
  workspaceUri = getWorkspaceListTerminals(terminalStore, workspaceUri);
  var reconciledTerminals = reconcileTerminalProcesses(terminalStore, terminals);
  if (options) {
    let map = new Map();
    for (var terminal of reconciledTerminals) {
      reconciledTerminals = options.sinceSeq;
      var removedSeq = terminalStore.removedTerminalSeqs.get(terminal.terminalId);
      if (!(removedSeq !== undefined && removedSeq > reconciledTerminals)) {
        map.set(terminal.terminalId, terminal);
      }
    }
    for (let existingTerminal of workspaceUri) {
      a: {
        reconciledTerminals = terminalStore;
        removedSeq = existingTerminal.terminalId;
        var sinceSeq = options.sinceSeq;
        terminal = reconciledTerminals.createdTerminalSeqs.get(removedSeq);
        if (terminal === undefined || terminal <= sinceSeq) {
          terminal = false;
          break a;
        }
        reconciledTerminals = reconciledTerminals.removedTerminalSeqs.get(removedSeq);
        terminal = reconciledTerminals === undefined || reconciledTerminals < terminal;
      }
      if (terminal) {
        if (!map.has(existingTerminal.terminalId)) {
          map.set(existingTerminal.terminalId, existingTerminal);
        }
      }
    }
    reconciledTerminals = [...map.values()];
  }
  getOrCreateTerminalListProvider(terminalStore, uriKey).setState(reconciledTerminals);
  registerTerminalSplitGroups(terminalStore, reconciledTerminals);
  disposeUnreferencedTerminals(terminalStore, [...workspaceUri, ...terminals]);
  syncTerminalSubscriptions(terminalStore);
}
function ensureWorkspaceFocusListener(terminalStore) {
  if (!(terminalStore.focusListenerInstalled || typeof window === "undefined")) {
    terminalStore.focusListenerInstalled = true;
    terminalStore.focusListener = () => {
      var lastFocusRefreshMs = Date.now();
      if (
        !(lastFocusRefreshMs - terminalStore.lastFocusRefreshMs < 1e3) &&
        ((terminalStore.lastFocusRefreshMs = lastFocusRefreshMs), terminalStore.backend)
      )
        for (let { uri: uri } of terminalStore.watchedWorkspaces.values())
          loadWorkspaceTerminals(terminalStore, uri).catch((error) => {
            terminalStore.onLoadError?.(error);
          });
    };
    window.addEventListener("focus", terminalStore.focusListener);
  }
}
function setTerminalStoreCallbacks(current, callbacks) {
  current.logEvent = callbacks.logEvent;
  current.recordError = callbacks.recordError;
}
export function ensureWorkspaceTerminalsLoaded(terminalStore, workspaceUri) {
  return workspaceUri
    ? terminalStore.loadedWorkspaces.has(normalizeUriKey(workspaceUri))
      ? Promise.resolve(getWorkspaceListTerminals(terminalStore, workspaceUri))
      : loadWorkspaceTerminals(terminalStore, workspaceUri)
    : Promise.resolve([]);
}
function loadConversationAndWorkspaceTerminals(context, conversationId, workspaceUri) {
  if (context.backend) {
    Promise.all([
      loadConversationTerminals(context, conversationId),
      ensureWorkspaceTerminalsLoaded(context, workspaceUri),
    ]).catch((error) => {
      context.onLoadError?.(error);
    });
  }
}
function watchWorkspaceTerminals(context, uri) {
  var uriKey = normalizeUriKey(uri),
    watchEntry = context.watchedWorkspaces.get(uriKey);
  if (watchEntry) {
    watchEntry.refs += 1;
  } else {
    context.watchedWorkspaces.set(uriKey, {
      uri: uri,
      refs: 1,
    });
  }
  ensureWorkspaceFocusListener(context);
  return () => {
    var currentEntry = context.watchedWorkspaces.get(uriKey);
    if (currentEntry) {
      if (currentEntry.refs <= 1) {
        context.watchedWorkspaces.delete(uriKey);
      } else {
        --currentEntry.refs;
      }
    }
  };
}
function getOrCreateTerminalProvider(terminalStore, conversationId) {
  var provider = terminalStore.terminalProviders.get(conversationId);
  if (!provider) {
    provider = new ObservableState([]);
    terminalStore.terminalProviders.set(conversationId, provider);
  }
  return provider;
}
function syncProjectTerminalProviders(terminalStore) {
  var map = new Map();
  terminalStore.terminalProviders.forEach((terminalProvider) => {
    terminalProvider.getState().forEach((item) => {
      var projectId = item.projectId ?? "",
        projectTerminals = map.get(projectId) ?? [];
      map.set(projectId, [...projectTerminals, item]);
    });
  });
  map.forEach((item, index) => {
    getOrCreateProjectTerminalProvider(terminalStore, index).setState(item);
  });
  terminalStore.projectTerminalProviders.forEach((projectTerminalProvider, index) => {
    if (!map.has(index) && projectTerminalProvider.getState().length > 0) {
      projectTerminalProvider.setState([]);
    }
  });
}
function linkTerminalSplitGroup(terminalStore, splitFromTerminalId, terminalId, splitGroupId) {
  var map = new Map(terminalStore.splitGroupProvider.getState());
  splitGroupId = map.get(splitFromTerminalId) ?? splitGroupId ?? `split-${splitFromTerminalId}`;
  map.set(splitFromTerminalId, splitGroupId);
  map.set(terminalId, splitGroupId);
  terminalStore.paneSizesByGroup.delete(splitGroupId);
  terminalStore.splitGroupProvider.setState(map);
}
function registerCreatedTerminal(terminalStore, conversationId, terminalProcess, viewId) {
  terminalStore.createdTerminalSeqs.set(terminalProcess.terminalId, ++terminalStore.mutationSeq);
  for (
    terminalStore.removedTerminalSeqs.delete(terminalProcess.terminalId);
    terminalStore.createdTerminalSeqs.size > 64;
  ) {
    var oldestTerminalId = terminalStore.createdTerminalSeqs.keys().next().value;
    terminalStore.createdTerminalSeqs.delete(oldestTerminalId);
  }
  terminalStore.processesById.set(terminalProcess.terminalId, terminalProcess);
  oldestTerminalId = getConversationTerminals(terminalStore, conversationId);
  setConversationTerminals(terminalStore, conversationId, [...oldestTerminalId, terminalProcess]);
  terminalStore.setActiveTerminalId(conversationId, terminalProcess.terminalId);
  setProjectActiveTerminalId(
    terminalStore,
    terminalProcess.projectId ?? "",
    terminalProcess.terminalId
  );
  if (viewId) {
    setViewActiveTerminalId(terminalStore, viewId, terminalProcess.terminalId);
  }
  conversationId = terminalStore.listKey(terminalProcess, conversationId);
  terminalStore = getOrCreateTerminalListProvider(terminalStore, conversationId);
  if (!terminalStore.getState().some((item) => item.terminalId === terminalProcess.terminalId)) {
    terminalStore.setState([...terminalStore.getState(), terminalProcess]);
  }
}
export function setProjectActiveTerminalId(terminalStore, projectId, terminalId) {
  getOrCreateProjectActiveIdProvider(terminalStore, projectId).setState(terminalId);
}
export function setViewActiveTerminalId(terminalStore, viewId, terminalId) {
  getOrCreateViewActiveIdProvider(terminalStore, viewId).setState(terminalId);
}
function restoreTerminalToStore(terminalStore, conversationId, terminalProcess, splitGroupId) {
  terminalStore.removedTerminalSeqs.delete(terminalProcess.terminalId);
  terminalStore.processesById.set(terminalProcess.terminalId, terminalProcess);
  var conversationTerminals = getConversationTerminals(terminalStore, conversationId);
  if (!conversationTerminals.some((item) => item.terminalId === terminalProcess.terminalId)) {
    setConversationTerminals(terminalStore, conversationId, [
      ...conversationTerminals,
      terminalProcess,
    ]);
  }
  conversationId = terminalStore.listKey(terminalProcess, conversationId);
  conversationId = getOrCreateTerminalListProvider(terminalStore, conversationId);
  if (!conversationId.getState().some((item) => item.terminalId === terminalProcess.terminalId)) {
    conversationId.setState([...conversationId.getState(), terminalProcess]);
    syncTerminalSubscriptions(terminalStore);
  }
  if (splitGroupId) {
    conversationId = new Map(terminalStore.splitGroupProvider.getState());
    conversationId.set(terminalProcess.terminalId, splitGroupId);
    terminalStore.splitGroupProvider.setState(conversationId);
  }
}
export function getProjectTerminals(terminalStore, projectId) {
  return terminalStore.projectTerminalProviders.get(projectId)?.getState() ?? [];
}
function getSplitGroupTerminalIds(terminalStore, terminalId) {
  terminalStore = terminalStore.splitGroupProvider.getState();
  var splitGroupId = terminalStore.get(terminalId);
  return splitGroupId
    ? [...terminalStore.entries()]
        .filter(([, entryGroupId]) => entryGroupId === splitGroupId)
        .map(([memberId]) => memberId)
    : [];
}
function removeTerminalFromStore(terminalStore, terminalId) {
  for (
    terminalStore.removedTerminalSeqs.set(terminalId, ++terminalStore.mutationSeq);
    terminalStore.removedTerminalSeqs.size > 64;
  ) {
    let value = terminalStore.removedTerminalSeqs.keys().next().value;
    terminalStore.removedTerminalSeqs.delete(value);
  }
  var state = terminalStore.splitGroupProvider.getState(),
    splitGroupId = state.get(terminalId),
    siblingTerminalId,
    findSplitSiblingId = (terminals) => {
      if (splitGroupId !== undefined)
        for (let p = terminals.length - 1; p >= 0; p--)
          if (state.get(terminals[p].terminalId) === splitGroupId) return terminals[p].terminalId;
    },
    pickFallbackTerminalId = (candidates) => {
      var siblingId = findSplitSiblingId(candidates);
      return siblingId !== undefined
        ? ((siblingTerminalId ??= siblingId), siblingId)
        : candidates.length > 0
          ? candidates[candidates.length - 1].terminalId
          : null;
    };
  terminalStore.terminalProviders.forEach((terminalProvider) => {
    var convTerminals = terminalProvider.getState();
    if (convTerminals.some((item) => item.terminalId === terminalId)) {
      convTerminals = convTerminals.filter((item) => item.terminalId !== terminalId);
      terminalProvider.setState(convTerminals);
      siblingTerminalId ??= findSplitSiblingId(convTerminals);
    }
  });
  terminalStore.projectTerminalProviders.forEach((projectTerminalProvider) => {
    var projectTerminals = projectTerminalProvider.getState();
    if (projectTerminals.some((item) => item.terminalId === terminalId)) {
      projectTerminals = projectTerminals.filter((item) => item.terminalId !== terminalId);
      projectTerminalProvider.setState(projectTerminals);
    }
  });
  var fallbackTerminalId = null,
    set = new Set();
  terminalStore.listTerminalProviders.forEach((listTerminalProvider) => {
    var listTerminals = listTerminalProvider.getState();
    if (listTerminals.some((item) => item.terminalId === terminalId)) {
      listTerminals = listTerminals.filter((item) => item.terminalId !== terminalId);
      listTerminalProvider.setState(listTerminals);
      siblingTerminalId ??= findSplitSiblingId(listTerminals);
      if (fallbackTerminalId === null && listTerminals.length > 0) {
        fallbackTerminalId = listTerminals[listTerminals.length - 1].terminalId;
      }
      for (let entry of listTerminals) set.add(entry.terminalId);
    } else for (let terminal of listTerminals) set.add(terminal.terminalId);
  });
  terminalStore.activeIdProviders.forEach((activeIdProvider, index) => {
    if (activeIdProvider.getState() === terminalId) {
      activeIdProvider.setState(
        siblingTerminalId ??
          pickFallbackTerminalId(getConversationTerminals(terminalStore, index)) ??
          fallbackTerminalId ??
          null
      );
    }
  });
  terminalStore.projectActiveTerminalIdProviders.forEach(
    (projectActiveTerminalIdProvider, index) => {
      if (projectActiveTerminalIdProvider.getState() === terminalId) {
        index = getProjectTerminals(terminalStore, index);
        projectActiveTerminalIdProvider.setState(pickFallbackTerminalId(index));
      }
    }
  );
  var nextViewTerminalId =
    getSplitGroupTerminalIds(terminalStore, terminalId).find((item) => set.has(item)) ??
    fallbackTerminalId;
  terminalStore.activeIdByView.forEach((item) => {
    if (item.getState() === terminalId) {
      item.setState(nextViewTerminalId);
    }
  });
  removeTerminalFromSplitGroup(terminalStore, terminalId);
  syncTerminalSubscriptions(terminalStore);
  terminalStore.terminalRemovedEvents.fire(terminalId);
}
export function closeTerminalProcess(terminalStore, terminalId) {
  var terminalProcess = [...collectStoreTerminals(terminalStore)].find(
      (item) => item.terminalId === terminalId
    ),
    conversationId = terminalProcess?.conversationId ?? "",
    splitGroupId =
      terminalStore.splitGroupProvider.getState().get(terminalId) ?? terminalProcess?.splitGroupId;
  terminalStore.backend?.deleteProcess(terminalId).catch((error) => {
    if (terminalProcess) {
      restoreTerminalToStore(terminalStore, conversationId, terminalProcess, splitGroupId);
    }
    terminalStore.recordError?.(uiErrorIds.TERMINAL_DELETE_FAILED, error);
  });
  removeTerminalFromStore(terminalStore, terminalId);
  terminalStore.logEvent?.(analyticsEvents.TERMINAL_CLOSED, {
    extra: {
      conversationId: conversationId,
      terminalId: terminalId,
    },
  });
}
export async function closeTerminalGroup(terminalStore, scope, targetId) {
  try {
    await loadConversationTerminals(terminalStore, scope.conversationId);
  } catch (error) {
    undefined;
    terminalStore.onLoadError?.(error);
  }
  let splitGroupTerminals = getSplitGroupTerminals(
    targetId,
    getScopedTerminals(terminalStore, scope),
    terminalStore.splitGroupProvider.getState()
  );
  if (!(splitGroupTerminals.length !== 0 || targetId.startsWith("split-"))) {
    closeTerminalProcess(terminalStore, targetId);
  }
  for (let { terminalId: terminalId } of splitGroupTerminals)
    closeTerminalProcess(terminalStore, terminalId);
}
function getOrCreateActiveIdProvider(terminalStore, conversationId) {
  var provider = terminalStore.activeIdProviders.get(conversationId);
  if (!provider) {
    provider = new ObservableState(null);
    terminalStore.activeIdProviders.set(conversationId, provider);
  }
  return provider;
}
function getOrCreateProjectTerminalProvider(terminalStore, projectId) {
  var provider = terminalStore.projectTerminalProviders.get(projectId);
  if (!provider) {
    let terminals = [];
    terminalStore.terminalProviders.forEach((terminalProvider) => {
      terminalProvider.getState().forEach((item) => {
        if (item.projectId === projectId) {
          terminals.push(item);
        }
      });
    });
    provider = new ObservableState(terminals);
    terminalStore.projectTerminalProviders.set(projectId, provider);
  }
  return provider;
}
function getOrCreateProjectActiveIdProvider(terminalStore, projectId) {
  var provider = terminalStore.projectActiveTerminalIdProviders.get(projectId);
  if (!provider) {
    provider = new ObservableState(null);
    terminalStore.projectActiveTerminalIdProviders.set(projectId, provider);
  }
  return provider;
}
function getOrCreateScopeProvider(terminalStore, conversationId) {
  var provider = terminalStore.conversationScopeProviders.get(conversationId);
  if (!provider) {
    provider = new ObservableState("project");
    terminalStore.conversationScopeProviders.set(conversationId, provider);
  }
  return provider;
}
function notifyTerminalUpdated(terminalStore, terminal) {
  var notifyProvider = (provider) => {
    var state = provider.getState();
    if (state.includes(terminal)) {
      provider.setState([...state]);
    }
  };
  terminalStore.terminalProviders.forEach(notifyProvider);
  terminalStore.listTerminalProviders.forEach(notifyProvider);
  terminalStore.projectTerminalProviders.forEach(notifyProvider);
}
function getOrCreateViewActiveIdProvider(terminalStore, viewId) {
  var provider = terminalStore.activeIdByView.get(viewId);
  if (!provider) {
    provider = new ObservableState(null);
    terminalStore.activeIdByView.set(viewId, provider);
  }
  return provider;
}
export function useInterval(callback, delay) {
  var latestRef4 = useLatestRef4(callback);
  React.useEffect(() => {
    function tick() {
      latestRef4.current();
    }
    if (delay !== null) {
      let intervalId = setInterval(tick, delay);
      return () => clearInterval(intervalId);
    }
  }, [delay, latestRef4]);
}
function useRunningItems() {
  var {
      listBackgroundTasks: listBackgroundTasks,
      listTerminals: listTerminals,
      cancelCascadeSteps: cancelCascadeSteps,
      closeTerminal: closeTerminal,
    } = useAgentServiceContext(),
    terminalStore = useTerminalStore(),
    recordError = useRecordError(),
    dispatch = useDispatch(),
    {
      data = EMPTY_RUNNING_ITEMS,
      error: error,
      isError: isError,
      isLoading: isLoading,
      fulfilledTimeStamp = 0,
    } = useListRunningItemsQuery(
      listBackgroundTasks && listTerminals
        ? {
            listBackgroundTasks: listBackgroundTasks,
            listTerminals: listTerminals,
            recordError: recordError,
          }
        : skipToken
    ),
    refresh = React.useCallback(() => {
      dispatch(runningItemsApi.util.invalidateTags(["RunningItems"]));
    }, [dispatch]),
    windowFocused = useWindowFocused(),
    stopStatus = useSelector(selectBackgroundTaskCountIndex),
    ref = React.useRef(false);
  React.useEffect(() => {
    if (ref.current) {
      if (windowFocused) {
        refresh();
      }
    } else {
      ref.current = true;
    }
  }, [windowFocused, stopStatus, refresh]);
  var [stoppingTimestamps, setStoppingTimestamps] = React.useState(new Map());
  stopStatus = React.useMemo(() => {
    var map = new Map();
    for (let entry of data) {
      let stoppedAt = stoppingTimestamps.get(entry.key);
      if (stoppedAt !== undefined) {
        map.set(entry.key, fulfilledTimeStamp - stoppedAt >= 1e4 ? "stillRunning" : "stopping");
      }
    }
    return map;
  }, [data, stoppingTimestamps, fulfilledTimeStamp]);
  var stop = [...stopStatus.values()].includes("stopping");
  useInterval(refresh, stop && !isError ? 2e3 : null);
  var stopTasks = React.useCallback(
      async (tasks) => {
        let map = new Map();
        for (let task of tasks)
          map.set(task.conversationId, [...(map.get(task.conversationId) ?? []), task]);
        let results = await Promise.allSettled(
          [...map].map(([conversationId, conversationTasks]) =>
            cancelCascadeSteps(
              conversationId,
              conversationTasks.map((item) => item.stepIndex)
            )
          )
        );
        return [...map.values()].flatMap((item, index) => {
          index = results[index];
          if (index.status === "fulfilled")
            return item.map((item) => ({
              key: item.key,
              error: "",
            }));
          recordError(uiErrorIds.RUNNING_ITEMS_STOP_FAILED, index.reason);
          var error = formatErrorMessage(index.reason);
          return item.map((item) => ({
            key: item.key,
            error: error,
          }));
        });
      },
      [cancelCascadeSteps, recordError]
    ),
    stopTerminal = React.useCallback(
      async (terminal) => {
        try {
          await closeTerminal?.({
            terminalId: terminal.id,
            force: true,
          });
        } catch (error) {
          undefined;
          if (!isNotFoundRpcError(error)) {
            recordError(uiErrorIds.TERMINAL_DELETE_FAILED, error);
            return {
              key: terminal.key,
              error: formatErrorMessage(error),
            };
          }
        }
        removeTerminalFromStore(terminalStore, terminal.id);
        return {
          key: terminal.key,
          error: "",
        };
      },
      [closeTerminal, terminalStore, recordError]
    );
  stop = React.useCallback(
    async (itemsToStop) => {
      let tasks = itemsToStop.filter((item) => item.kind === "task"),
        terminals = itemsToStop.filter((item) => item.kind === "terminal"),
        [taskResults, terminalResults] = await Promise.all([
          stopTasks(tasks),
          Promise.all(terminals.map(stopTerminal)),
        ]),
        stoppedTaskKeys = taskResults.filter((item) => !item.error).map((item) => item.key);
      if (stoppedTaskKeys.length > 0) {
        let now = Date.now();
        setStoppingTimestamps((prev) => {
          prev = new Map(prev);
          for (let key of stoppedTaskKeys) prev.set(key, now);
          return prev;
        });
      }
      refresh();
      return [...taskResults, ...terminalResults];
    },
    [stopTasks, stopTerminal, refresh]
  );
  return {
    items: data,
    isLoading: isLoading,
    error: error && "message" in error ? error.message : undefined,
    stopStatus: stopStatus,
    refresh: refresh,
    stop: stop,
  };
}
function formatPluralCount(count, singular = "item") {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}
function formatRunningItemLabel(item) {
  if (item.kind === "terminal") {
    let cwd = item.cwd ?? (item.pid !== undefined ? `pid ${item.pid}` : "");
    return cwd ? `${item.title} (${cwd})` : item.title;
  }
  return item.title;
}
function RunningItemsSettingsPage({ onOpenConversation: onOpenConversation }) {
  var {
      items: items,
      isLoading: isLoading,
      error: error,
      stopStatus: stopStatus,
      refresh: refresh,
      stop: stop,
    } = useRunningItems(),
    conversationIds = React.useMemo(
      () => [...new Set(items.flatMap((item) => item.conversationId ?? []))],
      [items]
    ),
    selector = useSelector((state) => {
      state = state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
      var summaries = {};
      for (let conversationId of conversationIds) {
        let summary = state[conversationId]?.summary;
        if (summary !== undefined) {
          summaries[conversationId] = summary;
        }
      }
      return summaries;
    }, resultEqualityCheck),
    groups = React.useMemo(() => groupItemsByConversation(items, selector), [items, selector]),
    [selected, setSelected] = React.useState(new Set()),
    [pendingStopItems, setPendingStopItems] = React.useState(null),
    [disabled, setDisabled] = React.useState(false),
    [stopError, setStopError] = React.useState(),
    ref = React.useRef(null),
    [restoreFocus, setRestoreFocus] = React.useState(false),
    logClickEvent = useLogClickEvent(),
    selectedItems = items.filter((item) => selected.has(item.key)),
    handleToggle = (keys, checked) => {
      setSelected((prev) => {
        prev = new Set(prev);
        for (let key of keys) {
          if (checked) prev.add(key);
          else prev.delete(key);
        }
        return prev;
      });
    },
    handleStop = (targetItems) => {
      setRestoreFocus(false);
      setPendingStopItems(targetItems);
    },
    handleConfirmStop = async () => {
      if (pendingStopItems) {
        logClickEvent(analyticsEvents.RUNNING_STOP, "running_stop_button");
        setDisabled(true);
        try {
          let results = await stop(pendingStopItems);
          setRestoreFocus(true);
          let failedResults = results.filter((item) => item.error),
            set = new Set(failedResults.map((item) => item.key));
          setStopError(
            failedResults.length > 0
              ? `${formatPluralCount(failedResults.length)} could not be stopped: ${failedResults[0].error}`
              : undefined
          );
          let succeededItems = pendingStopItems.filter((item) => !set.has(item.key));
          if (failedResults.length === 0) {
            let length = succeededItems.filter((item) => item.kind === "task").length,
              terminalCount = succeededItems.length - length;
            announceToScreenReader(
              [
                length > 0 ? `Stopping ${formatPluralCount(length, "task")}` : "",
                terminalCount > 0 ? `Closed ${formatPluralCount(terminalCount, "terminal")}` : "",
              ]
                .filter(Boolean)
                .join(". ")
            );
          }
          let set2 = new Set(succeededItems.map((item) => item.key));
          setSelected((prev) => new Set([...prev].filter((item) => !set2.has(item))));
        } finally {
          undefined;
          setDisabled(false);
          setPendingStopItems((prev) => (prev === pendingStopItems ? null : prev));
        }
      }
    },
    errorMessages = [error, stopError].filter((item) => !!item);
  return (
    <SettingsPageLayout
      title={
        <span ref={ref} tabIndex={-1} className="outline-none" data-testid="running-heading">
          Running (Dev only)
        </span>
      }
      description="Background tasks and terminals agents left running, across all conversations."
      headerRight={
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Refresh"
          tooltip="Refresh"
          onClick={() => {
            setStopError(undefined);
            refresh();
          }}
        >
          <SymbolIcon name="refresh" size={16} />
        </Button>
      }
    >
      <div className="flex flex-col gap-3" data-testid="running-page">
        {selectedItems.length > 0 && (
          <div
            className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-1.5"
            data-testid="running-selection-bar"
          >
            <span className="text-foreground">
              {selectedItems.length}
              {" selected"}
            </span>
            <div className="flex-1" />
            <Button
              size="xs"
              variant="outline"
              aria-label={`Stop ${selectedItems.length} selected`}
              onClick={() => {
                setRestoreFocus(false);
                setPendingStopItems(selectedItems);
              }}
              data-testid="running-selection-stop"
            >
              Stop
            </Button>
            <Button
              size="xs"
              variant="ghost"
              onClick={() => {
                setSelected(new Set());
                ref.current?.focus();
              }}
            >
              Clear
            </Button>
          </div>
        )}
        {errorMessages.length > 0 && (
          <div role="alert" className="flex flex-col text-error px-1" data-testid="running-status">
            {errorMessages.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner />
          </div>
        ) : groups.length === 0 ? (
          !error && (
            <div
              className="flex flex-col items-center gap-2 py-16 text-muted-foreground"
              data-testid="running-empty"
            >
              <SymbolIcon name="progress_activity" size={32} />
              <span>Nothing is running right now</span>
            </div>
          )
        ) : (
          groups.map((group) => (
            <RunningGroup
              key={group.key}
              group={group}
              selected={selected}
              stopStatus={stopStatus}
              onToggle={handleToggle}
              onStop={handleStop}
              onOpenConversation={onOpenConversation}
            />
          ))
        )}
      </div>
      <Modal
        isOpen={pendingStopItems !== null}
        onClose={() => {
          setPendingStopItems(null);
        }}
        title={`Stop ${formatPluralCount(pendingStopItems?.length ?? 0)}?`}
        finalFocus={restoreFocus ? ref : undefined}
        className="rounded-md max-w-md"
      >
        <div className="flex flex-col gap-4">
          <ul className="m-0 pl-5 text-foreground opacity-80">
            {(pendingStopItems ?? []).slice(0, 5).map((item) => (
              <li key={item.key} className="truncate">
                {item.title}
              </li>
            ))}
            {(pendingStopItems?.length ?? 0) > 5 && (
              <li>
                {"and "}
                {(pendingStopItems?.length ?? 0) - 5}
                {" more"}
              </li>
            )}
          </ul>
          <p className="m-0 text-muted-foreground">
            Running processes are killed. This cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <Button
              size="md"
              variant="secondary"
              onClick={() => {
                setPendingStopItems(null);
              }}
            >
              Cancel
            </Button>
            <Button
              size="md"
              variant="destructive"
              disabled={disabled}
              onClick={() => {
                handleConfirmStop();
              }}
              data-testid="running-confirm-stop"
            >
              Stop
            </Button>
          </div>
        </div>
      </Modal>
    </SettingsPageLayout>
  );
}
function RunningGroup({
  group: group,
  selected: selected,
  stopStatus: stopStatus,
  onToggle: onToggle,
  onStop: onStop,
  onOpenConversation: onOpenConversation,
}) {
  var itemKeys = group.items.map((item) => item.key),
    conversationId = group.conversationId;
  return (
    <section className="flex flex-col" aria-label={group.title} data-testid="running-group">
      <div className="flex items-center gap-2 px-2 py-1 text-sm text-muted-foreground">
        <Checkbox
          checked={itemKeys.every((item) => selected.has(item))}
          onChange={(checked) => {
            onToggle(itemKeys, checked);
          }}
          label={
            <ScreenReaderOnly>
              {"Select all in "}
              {group.title}
            </ScreenReaderOnly>
          }
        />
        {conversationId ? (
          <button
            className="truncate bg-transparent border-none p-0 text-sm font-medium text-secondary-foreground hover:text-foreground hover:underline"
            onClick={() => {
              onOpenConversation(conversationId);
            }}
          >
            {group.title}
          </button>
        ) : (
          <span className="truncate font-medium">{group.title}</span>
        )}
        <span>
          {"\u00b7 "}
          {group.items.length}
        </span>
      </div>
      <div className="flex flex-col rounded-lg border border-border bg-card divide-y divide-border">
        {group.items.map((item) => (
          <RunningRow
            key={item.key}
            item={item}
            status={stopStatus.get(item.key)}
            checked={selected.has(item.key)}
            onToggle={(checked) => {
              onToggle([item.key], checked);
            }}
            onStop={() => {
              onStop([item]);
            }}
          />
        ))}
      </div>
    </section>
  );
}
function RunningRow({
  item: item,
  status: status,
  checked: checked,
  onToggle: onToggle,
  onStop: onStop,
}) {
  var duration =
    item.startedAtMs === undefined ? "" : formatDuration(Date.now() - item.startedAtMs);
  return (
    <div className="group flex items-center gap-3 px-3 py-2 min-h-11" data-testid="running-row">
      <div className="flex shrink-0" data-testid="running-row-select">
        <Checkbox
          checked={checked}
          onChange={onToggle}
          label={
            <ScreenReaderOnly>
              {"Select "}
              {formatRunningItemLabel(item)}
            </ScreenReaderOnly>
          }
        />
      </div>
      <SymbolIcon
        name={item.kind === "terminal" ? "terminal" : "progress_activity"}
        size={16}
        className="shrink-0 text-muted-foreground"
      />
      <div className="flex flex-col min-w-0 flex-1">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-foreground truncate">{item.title}</span>
          {item.kind === "task" && item.isDaemon && <RunningItemBadge>daemon</RunningItemBadge>}
          {item.kind === "terminal" && item.pid !== undefined && (
            <RunningItemBadge>
              {"pid "}
              {item.pid}
            </RunningItemBadge>
          )}
          {status === "stopping" && <RunningItemBadge>{"Stopping\u2026"}</RunningItemBadge>}
          {status === "stillRunning" && <RunningItemBadge>Still running</RunningItemBadge>}
        </div>
        {item.kind === "terminal" && item.cwd && (
          <TruncatedPath path={item.cwd} className="text-sm text-muted-foreground truncate" />
        )}
      </div>
      {duration && <span className="text-sm text-muted-foreground shrink-0">{duration}</span>}
      <Button
        variant="ghost"
        size="icon"
        className="shrink-0"
        aria-label={`Stop ${formatRunningItemLabel(item)}`}
        tooltip="Stop"
        disabled={status === "stopping"}
        onClick={onStop}
        data-testid="running-row-stop"
      >
        <SymbolIcon name="stop_circle" size={16} />
      </Button>
    </div>
  );
}
function RunningItemBadge({ children: children }) {
  return (
    <span className="shrink-0 rounded border border-border px-1 text-sm text-muted-foreground">
      {children}
    </span>
  );
}
function RunningItemsSettingsScreen() {
  var enabled = useFeatureManager().get("runningItems")?.enabled ?? false,
    openConversation = useOpenConversation(),
    context = React.useContext(SettingsModalContext),
    handleOpenConversation = React.useCallback(
      (conversationId) => {
        openConversation(conversationId);
        context?.triggerHideSettingsModal();
      },
      [openConversation, context]
    );
  return enabled ? <RunningItemsSettingsPage onOpenConversation={handleOpenConversation} /> : null;
}
function useRadioRootContext() {
  var context = React.useContext(RadioRootContext);
  if (context === undefined)
    throw Error(
      "Base UI: RadioRootContext is missing. Radio parts must be placed within <Radio.Root>."
    );
  return context;
}
function useAssociatedLabelId(ariaLabelledBy, labelId, ref3, enabled = true, state2) {
  var [associatedLabelId, setAssociatedLabelId] = React.useState(),
    id = useBaseUiId(state2 ? `${state2}-label` : undefined);
  state2 = ariaLabelledBy ?? labelId ?? associatedLabelId;
  useIsoLayoutEffect(() => {
    if (ariaLabelledBy || labelId || !enabled) var labelOrId = undefined;
    else {
      b: if ((labelOrId = ref3.current)) {
        var parentOrId = labelOrId.parentElement;
        if (parentOrId && parentOrId.tagName === "LABEL") labelOrId = parentOrId;
        else {
          if ((parentOrId = labelOrId.id)) {
            let nextElementSibling = labelOrId.nextElementSibling;
            if (nextElementSibling && nextElementSibling.htmlFor === parentOrId) {
              labelOrId = nextElementSibling;
              break b;
            }
          }
          labelOrId = (labelOrId = labelOrId.labels) && labelOrId[0];
        }
      } else labelOrId = undefined;
      if (labelOrId) {
        if (!labelOrId.id && id) {
          labelOrId.id = id;
        }
        labelOrId = labelOrId.id || undefined;
      } else {
        labelOrId = undefined;
      }
    }
    if (associatedLabelId !== labelOrId) {
      setAssociatedLabelId(labelOrId);
    }
  });
  return state2;
}
function isRpcNotFoundOrUnimplemented(error) {
  error = connectErrorFrom(error).code;
  return error === 5 || error === 12;
}
function HostManagedShortcutsScreen({ isMac: isMac, isActive = true }) {
  var baseId = React.useId(),
    extensionBridgeClient = useExtensionBridgeClient(),
    recordError = useRecordError(),
    [value, setValue] = React.useState("vscode"),
    [isSupported, setIsSupported] = React.useState(true);
  React.useEffect(() => {
    if (isActive) {
      var isMounted = true;
      extensionBridgeClient
        ?.getKeybindingScheme({})
        .then((result) => {
          if (isMounted) {
            setIsSupported(true);
            result = result?.scheme;
            if (!(result !== "agy" && result !== "vscode")) {
              setValue(result);
            }
          }
        })
        .catch((error) => {
          if (isRpcNotFoundOrUnimplemented(error)) {
            if (isMounted) {
              setIsSupported(false);
            }
          } else {
            recordError(uiErrorIds.USER_SETTINGS_FETCH_FAILED, error);
          }
        });
      return () => {
        isMounted = false;
      };
    }
  }, [extensionBridgeClient, isActive, recordError]);
  var handleSchemeChange = React.useCallback(
      (scheme) => {
        setValue(scheme);
        extensionBridgeClient
          ?.setKeybindingScheme({
            scheme: scheme,
          })
          .catch((error) => {
            setValue(value);
            if (isRpcNotFoundOrUnimplemented(error)) {
              setIsSupported(false);
            } else {
              recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
            }
          });
      },
      [extensionBridgeClient, recordError, value]
    ),
    handleClick = React.useCallback(() => {
      extensionBridgeClient?.openKeyboardShortcuts({}).catch((error) => {
        if (isRpcNotFoundOrUnimplemented(error)) {
          setIsSupported(false);
        } else {
          recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
        }
      });
    }, [extensionBridgeClient, recordError]);
  return (
    <SettingsPageLayout
      title="Shortcuts"
      description="Manage your keybinding scheme and customize shortcuts in VS Code."
    >
      <div className="flex-1 min-h-0 overflow-y-auto space-y-6">
        <SettingsSection
          title="Keybinding Scheme"
          subtitle="Choose between non-colliding VS Code defaults or standalone Antigravity chords."
        >
          <RadioGroup
            aria-label="Keybinding Scheme"
            value={value}
            disabled={!isSupported}
            onValueChange={(nextValue) => {
              handleSchemeChange(nextValue === "agy" ? "agy" : "vscode");
            }}
            className="grid grid-cols-1 gap-3"
          >
            {KEYBINDING_SCHEME_OPTIONS.map((item) => {
              var isSelected = value === item.value,
                id = `${baseId}-scheme-${item.value}-desc`;
              return (
                <RadioRoot
                  key={item.value}
                  value={item.value}
                  disabled={!isSupported}
                  aria-label={item.label}
                  aria-describedby={id}
                  data-testid={`scheme-option-${item.value}`}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-colors ${isSupported ? "cursor-pointer" : "cursor-not-allowed opacity-60"} ${isSelected ? "border-primary bg-primary/5" : "border-border bg-transparent hover:bg-secondary/40"}`}
                >
                  <div
                    aria-hidden="true"
                    className="mt-0.5 flex items-center justify-center shrink-0"
                  >
                    <SymbolIcon
                      name={isSelected ? "check_circle" : "circle"}
                      size={18}
                      className={isSelected ? "text-primary" : "text-muted-foreground"}
                    />
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                      {item.recommended && (
                        <span className="text-[10px] font-semibold leading-none bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded-full border border-border">
                          Recommended
                        </span>
                      )}
                    </div>
                    <span id={id} className="text-xs text-muted-foreground leading-relaxed">
                      {item.description(isMac)}
                    </span>
                  </div>
                </RadioRoot>
              );
            })}
          </RadioGroup>
        </SettingsSection>
        <SettingsSection
          title="Customize Shortcuts"
          subtitle="All active Antigravity shortcuts and user keybinding overrides are managed directly by VS Code."
        >
          <SettingsCard>
            <div className="p-4 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-sm font-medium text-foreground">
                  VS Code Keyboard Shortcuts
                </span>
                <span className="text-xs text-muted-foreground leading-relaxed">
                  {"Inspect live bindings or record custom key chords filtered to"}{" "}
                  <code className="px-1 py-0.5 rounded bg-secondary text-foreground font-mono text-[11px]">
                    antigravity.
                  </code>{" "}
                  {"commands."}
                </span>
              </div>
              <Button
                variant="primary"
                size="sm"
                disabled={!isSupported}
                onClick={handleClick}
                data-testid="open-vscode-keybindings-btn"
                className="shrink-0"
              >
                <span className="flex items-center gap-1.5">
                  <span>Open Keyboard Shortcuts</span>
                  <span aria-hidden="true" className="inline-flex">
                    <SymbolIcon name="open_in_new" size={14} />
                  </span>
                </span>
              </Button>
            </div>
          </SettingsCard>
        </SettingsSection>
      </div>
    </SettingsPageLayout>
  );
}
function serializeKeybinding(binding, isMac = metaKey) {
  isMac = resolveKeybindingModifiers(binding, isMac);
  var parts = [];
  if (isMac.meta) {
    parts.push("meta");
  }
  if (isMac.ctrl) {
    parts.push("ctrl");
  }
  if (isMac.alt) {
    parts.push("alt");
  }
  if (isMac.shift) {
    parts.push("shift");
  }
  parts.push(getNormalizedBindingKey(binding));
  return parts.join("+");
}
function areKeybindingsEqual(binding, binding2, isMac = metaKey) {
  return getNormalizedBindingKey(binding)
    ? serializeKeybinding(binding, isMac) === serializeKeybinding(binding2, isMac)
    : false;
}
function isBrowserReservedShortcut(binding, isWebPlatform = isWeb) {
  return isWebPlatform ? BROWSER_RESERVED_SHORTCUTS.has(serializeKeybinding(binding, true)) : false;
}
function getBrowserReservedShortcutWarning(binding, isWebPlatform = isWeb) {
  if (isBrowserReservedShortcut(binding, isWebPlatform))
    return "This shortcut is reserved by browser tabs and may not trigger in Web mode. It works in the Desktop Hub or installed PWA.";
}
function formatApplicableKeybinding(bindingEntry, isWebPlatform, isMac) {
  return isKeybindingAllowed(bindingEntry, isWebPlatform, isMac) &&
    getNormalizedBindingKey(bindingEntry.binding)
    ? serializeKeybinding(bindingEntry.binding, isMac)
    : null;
}
function matchesDefaultKeybinding(command, serializedBinding, isWebPlatform, isMac) {
  return command.defaultBindings
    ? command.defaultBindings.some(
        (defaultBinding) =>
          formatApplicableKeybinding(defaultBinding, isWebPlatform, isMac) === serializedBinding
      )
    : command.isCustomized !== false
      ? false
      : normalizeKeybindings(command.metadata.keybindings).some(
          (item) => formatApplicableKeybinding(item, isWebPlatform, isMac) === serializedBinding
        );
}
function findKeybindingConflicts(
  targetBinding,
  commandId,
  allCommands,
  isWebPlatform = isWeb,
  isMac = metaKey
) {
  targetBinding = formatApplicableKeybinding(targetBinding, isWebPlatform, isMac);
  if (!targetBinding) return [];
  var matchesCurrentDefault = allCommands.find((item) => item.commandId === commandId);
  matchesCurrentDefault =
    matchesCurrentDefault !== undefined &&
    matchesDefaultKeybinding(matchesCurrentDefault, targetBinding, isWebPlatform, isMac);
  var conflicts = [];
  for (let command of allCommands)
    if (!(
      command.commandId === commandId ||
      (matchesCurrentDefault &&
        matchesDefaultKeybinding(command, targetBinding, isWebPlatform, isMac))
    ))
      for (let binding of normalizeKeybindings(command.metadata.keybindings))
        if (formatApplicableKeybinding(binding, isWebPlatform, isMac) === targetBinding) {
          conflicts.push({
            commandId: command.commandId,
            label: command.metadata.label,
            binding: binding,
            readOnly: command.readOnly,
            readOnlyReason: command.readOnlyReason,
          });
          break;
        }
  return conflicts;
}
function buildKeybindingConflictsMap(conflictEntries, isWebPlatform = isWeb, isMac = metaKey) {
  var bindingsMap = new Map();
  for (var command of conflictEntries)
    for (var binding of normalizeKeybindings(command.metadata.keybindings)) {
      conflictEntries = formatApplicableKeybinding(binding, isWebPlatform, isMac);
      if (!conflictEntries) continue;
      let entries = bindingsMap.get(conflictEntries);
      if (entries) {
        entries.push({
          command: command,
          binding: binding,
        });
      } else {
        bindingsMap.set(conflictEntries, [
          {
            command: command,
            binding: binding,
          },
        ]);
      }
    }
  command = new Map();
  for (let [serializedBinding, bindingEntries] of bindingsMap.entries()) {
    bindingsMap = serializedBinding;
    binding = bindingEntries;
    if (!(binding.length < 2))
      for (let entry of binding)
        for (let otherEntry of binding) {
          if (entry.command.commandId === otherEntry.command.commandId) continue;
          if (
            matchesDefaultKeybinding(entry.command, bindingsMap, isWebPlatform, isMac) &&
            matchesDefaultKeybinding(otherEntry.command, bindingsMap, isWebPlatform, isMac)
          )
            continue;
          conflictEntries = command.get(entry.command.commandId) ?? [];
          if (!conflictEntries.some((item) => item.commandId === otherEntry.command.commandId)) {
            command.set(entry.command.commandId, [
              ...conflictEntries,
              {
                commandId: otherEntry.command.commandId,
                label: otherEntry.command.metadata.label,
                binding: otherEntry.binding,
                readOnly: otherEntry.command.readOnly,
                readOnlyReason: otherEntry.command.readOnlyReason,
              },
            ]);
          }
        }
  }
  return command;
}
function extractKeyEventModifiers(event, isMac) {
  return {
    mod: isMac ? event.metaKey : event.ctrlKey,
    ctrl: isMac ? event.ctrlKey : false,
    alt: event.altKey,
    shift: event.shiftKey,
  };
}
function InlineKeybindingRecorder({
  commandId: commandId,
  commandLabel: commandLabel,
  initialBinding: initialBinding,
  allCommands: allCommands,
  isWebPlatform = isWeb,
  isMac = metaKey,
  onSave: onSave,
  onCancel: onCancel,
  onConflictChange: onConflictChange,
}) {
  var [recordedBinding, setRecordedBinding] = React.useState(initialBinding ?? null),
    [activeModifiers, setActiveModifiers] = React.useState(EMPTY_MODIFIERS),
    ref = React.useRef(null),
    ref2 = React.useRef({
      recordedBinding: recordedBinding,
      initialBinding: initialBinding,
      commandId: commandId,
      allCommands: allCommands,
      isWebPlatform: isWebPlatform,
      isMac: isMac,
      onSave: onSave,
      onCancel: onCancel,
      onConflictChange: onConflictChange,
    });
  React.useEffect(() => {
    ref2.current = {
      recordedBinding: recordedBinding,
      initialBinding: initialBinding,
      commandId: commandId,
      allCommands: allCommands,
      isWebPlatform: isWebPlatform,
      isMac: isMac,
      onSave: onSave,
      onCancel: onCancel,
      onConflictChange: onConflictChange,
    };
  });
  React.useEffect(() => {
    if (document.hasFocus()) {
      ref.current?.focus();
    }
  }, []);
  var conflictMessage = React.useMemo(() => {
    if (
      !recordedBinding ||
      (initialBinding &&
        areKeybindingsEqual(recordedBinding.binding, initialBinding.binding, isMac))
    )
      return null;
    var conflicts = findKeybindingConflicts(
      recordedBinding,
      commandId,
      allCommands,
      isWebPlatform,
      isMac
    );
    if (conflicts.length > 0) {
      var editableConflicts = conflicts.filter((item) => !item.readOnly),
        readOnlyConflicts = conflicts.filter((item) => item.readOnly);
      conflicts = [];
      if (editableConflicts.length > 0) {
        conflicts.push(
          readOnlyConflicts.length === 0
            ? `Conflicts with "${editableConflicts.map((item) => item.label).join(", ")}" (press Enter to replace)`
            : `Conflicts with "${editableConflicts.map((item) => item.label).join(", ")}"`
        );
      }
      if (readOnlyConflicts.length > 0) {
        editableConflicts = new Map();
        for (var conflict of readOnlyConflicts) {
          readOnlyConflicts = conflict.readOnlyReason ?? "managed by application menu";
          let labels = editableConflicts.get(readOnlyConflicts);
          if (labels) {
            labels.push(conflict.label);
          } else {
            editableConflicts.set(readOnlyConflicts, [conflict.label]);
          }
        }
        for (let [reason, conflictLabels] of editableConflicts) {
          conflict = reason;
          conflicts.push(`Conflicts with "${conflictLabels.join(", ")}" (${conflict})`);
        }
      }
      return conflicts.join("; ");
    }
    return getBrowserReservedShortcutWarning(recordedBinding.binding, isWebPlatform) ?? null;
  }, [recordedBinding, initialBinding, commandId, allCommands, isWebPlatform, isMac]);
  React.useEffect(() => {
    onConflictChange?.(conflictMessage);
  }, [conflictMessage, onConflictChange]);
  React.useEffect(
    () => () => {
      ref2.current.onConflictChange?.(null);
    },
    []
  );
  var handleKeyDown = React.useCallback((recordedBinding) => {
      var key = recordedBinding.key;
      if (
        key !== "Tab" ||
        recordedBinding.metaKey ||
        recordedBinding.ctrlKey ||
        recordedBinding.altKey
      ) {
        recordedBinding.preventDefault();
        recordedBinding.stopPropagation();
        recordedBinding.stopImmediatePropagation();
        var latestOrCancel = ref2.current,
          bindingOrModifiers = latestOrCancel.recordedBinding,
          initialBinding = latestOrCancel.initialBinding,
          commandId = latestOrCancel.commandId,
          allCommands = latestOrCancel.allCommands,
          isWebPlatform = latestOrCancel.isWebPlatform,
          isMacOrKey = latestOrCancel.isMac,
          onSaveOrIsFKey = latestOrCancel.onSave;
        latestOrCancel = latestOrCancel.onCancel;
        if (!(
          key !== "Escape" ||
          recordedBinding.metaKey ||
          recordedBinding.ctrlKey ||
          recordedBinding.altKey ||
          recordedBinding.shiftKey
        ))
          latestOrCancel();
        else if (!(
          key !== "Enter" ||
          recordedBinding.metaKey ||
          recordedBinding.ctrlKey ||
          recordedBinding.altKey ||
          recordedBinding.shiftKey
        )) {
          if (bindingOrModifiers) {
            if (
              initialBinding &&
              areKeybindingsEqual(bindingOrModifiers.binding, initialBinding.binding, isMacOrKey)
            )
              latestOrCancel();
            else {
              recordedBinding = findKeybindingConflicts(
                bindingOrModifiers,
                commandId,
                allCommands,
                isWebPlatform,
                isMacOrKey
              );
              if (!recordedBinding.some((item) => item.readOnly))
                onSaveOrIsFKey(
                  bindingOrModifiers,
                  recordedBinding.map((item) => item.commandId)
                );
            }
          }
        } else if (isMacOrKey || !recordedBinding.metaKey) {
          bindingOrModifiers = extractKeyEventModifiers(recordedBinding, isMacOrKey);
          setActiveModifiers(bindingOrModifiers);
          if (
            !MODIFIER_AND_LOCK_KEYS.has(key) &&
            !recordedBinding.getModifierState?.("AltGraph") &&
            ((onSaveOrIsFKey = /^F(?:[1-9]|1[0-9]|2[0-4])$/.test(key)),
            bindingOrModifiers.mod ||
              bindingOrModifiers.ctrl ||
              bindingOrModifiers.alt ||
              onSaveOrIsFKey)
          ) {
            isMacOrKey =
              (!isMacOrKey || /^[a-z]$/i.test(key) || (!bindingOrModifiers.alt && key !== "Dead")
                ? undefined
                : normalizeKeyEventCode(recordedBinding.code)) ??
              (bindingOrModifiers.shift ? SHIFTED_KEY_MAP[key] : undefined);
            if (key !== "Dead" || isMacOrKey) {
              key =
                isMacOrKey ?? (key === " " ? "Space" : key.length === 1 ? key.toUpperCase() : key);
              recordedBinding = {
                binding: {
                  ...(bindingOrModifiers.mod
                    ? {
                        mod: true,
                      }
                    : {}),
                  ...(bindingOrModifiers.ctrl
                    ? {
                        ctrl: true,
                      }
                    : {}),
                  ...(bindingOrModifiers.alt
                    ? {
                        alt: true,
                      }
                    : {}),
                  ...(bindingOrModifiers.shift
                    ? {
                        shift: true,
                      }
                    : {}),
                  key: key,
                  ...(recordedBinding.code
                    ? {
                        code: recordedBinding.code,
                      }
                    : {}),
                },
              };
              setRecordedBinding(recordedBinding);
              ref2.current.recordedBinding = recordedBinding;
              setActiveModifiers(EMPTY_MODIFIERS);
            }
          }
        }
      } else ref2.current.onCancel();
    }, []),
    handleKeyUp = React.useCallback((event) => {
      var modifiers = extractKeyEventModifiers(event, ref2.current.isMac);
      setActiveModifiers((prev) =>
        prev.mod || prev.ctrl || prev.alt || prev.shift
          ? {
              mod: prev.mod && modifiers.mod,
              ctrl: prev.ctrl && modifiers.ctrl,
              alt: prev.alt && modifiers.alt,
              shift: prev.shift && modifiers.shift,
            }
          : prev
      );
    }, []);
  React.useEffect(() => {
    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("keyup", handleKeyUp, true);
    var isPointerDown = false,
      handlePointerDown = () => {
        isPointerDown = true;
      },
      handlePointerUp = () => {
        isPointerDown = false;
      },
      handleClick = (event) => {
        isPointerDown = false;
        if (ref.current && event.target instanceof Node && !ref.current.contains(event.target))
          ref2.current.onCancel();
      },
      handleFocusIn = (event) => {
        if (
          !isPointerDown &&
          ref.current &&
          event.target instanceof Node &&
          !ref.current.contains(event.target)
        )
          ref2.current.onCancel();
      },
      handleBlur = () => {
        isPointerDown = false;
        setActiveModifiers(EMPTY_MODIFIERS);
      };
    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("pointerup", handlePointerUp, true);
    window.addEventListener("pointercancel", handlePointerUp, true);
    window.addEventListener("click", handleClick, true);
    window.addEventListener("focusin", handleFocusIn, true);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("keyup", handleKeyUp, true);
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("pointerup", handlePointerUp, true);
      window.removeEventListener("pointercancel", handlePointerUp, true);
      window.removeEventListener("click", handleClick, true);
      window.removeEventListener("focusin", handleFocusIn, true);
      window.removeEventListener("blur", handleBlur);
    };
  }, [handleKeyDown, handleKeyUp]);
  var hasModOrFormatted =
      activeModifiers.mod || (activeModifiers.ctrl && isMac) || activeModifiers.alt,
    modifierLabels = [];
  if (activeModifiers.mod) {
    modifierLabels.push(isMac ? "\u2318" : "Ctrl");
  }
  if (activeModifiers.ctrl && isMac) {
    modifierLabels.push("\u2303");
  }
  if (activeModifiers.alt) {
    modifierLabels.push(isMac ? "\u2325" : "Alt");
  }
  if (hasModOrFormatted && activeModifiers.shift) {
    modifierLabels.push(isMac ? "\u21e7" : "Shift");
  }
  hasModOrFormatted = recordedBinding
    ? formatKeybinding(recordedBinding.binding, isMac ? "darwin" : "linux")
    : null;
  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="region"
      aria-label={`Recording shortcut for ${commandLabel}. Press keys to bind, Enter to save, Escape to cancel.`}
      data-testid="inline-keybinding-recorder"
      className="relative inline-flex items-center gap-1 pl-2 pr-0.5 h-6 rounded-md bg-muted border border-transparent text-foreground animate-in fade-in duration-100 outline-none"
    >
      <div
        aria-hidden
        className="absolute -inset-px rounded-md border !border-muted-foreground animate-pulse-strong pointer-events-none"
      />
      <div aria-live="polite" className="flex items-center gap-0.5 select-none">
        {modifierLabels.length > 0 ? (
          <>
            {modifierLabels.map((item, index) => (
              <span key={index} className="text-sm font-medium text-foreground">
                {item}
                <span className="text-muted-foreground mx-0.5">+</span>
              </span>
            ))}
            <span className="text-sm font-medium text-foreground">...</span>
          </>
        ) : hasModOrFormatted ? (
          splitKeybindingSegments(hasModOrFormatted).map((item, index, segments) => (
            <span key={index} className="text-sm font-medium text-foreground">
              {item}
              {index < segments.length - 1 && (
                <span className="text-muted-foreground mx-0.5">+</span>
              )}
            </span>
          ))
        ) : (
          <span className="text-sm text-muted-foreground italic">Press keys...</span>
        )}
      </div>
      <Button
        variant="ghost"
        size="custom"
        tooltip="Stop Editing"
        aria-label="Cancel recording"
        onClick={onCancel}
        className="p-0.5 rounded text-muted-foreground hover:text-foreground"
      >
        <SymbolIcon name="close" size={13} />
      </Button>
    </div>
  );
}
function KeybindingSegments({ segments: segments }) {
  return (
    <>
      {segments.map((item, index) => (
        <span key={index} className="text-sm">
          {item}
          {index < segments.length - 1 && <span className="text-muted-foreground mx-0.5">+</span>}
        </span>
      ))}
    </>
  );
}
function KeybindingBadge({ segments: segments, ariaLabel: ariaLabel, tooltip: tooltip }) {
  var id = React.useId();
  return (
    <>
      <span
        aria-label={ariaLabel}
        data-tooltip-id={tooltip ? id : undefined}
        className="inline-flex items-center gap-1 rounded-md border border-border px-2 h-6 font-normal text-foreground"
      >
        <KeybindingSegments segments={segments} />
      </span>
      {tooltip && (
        <CompactTooltipBaseUi id={id} place="top">
          {tooltip}
        </CompactTooltipBaseUi>
      )}
    </>
  );
}
function ShortcutCommandRow({
  commandId: commandId,
  label: label,
  description: description,
  bindings: bindings,
  isCustomized: isCustomized,
  conflicts = [],
  allCommands: allCommands,
  isMac = metaKey,
  isWebPlatform = isWeb,
  activeEditingIndex: activeEditingIndex,
  onStartEditing: onStartEditing,
  onCancelEditing: onCancelEditing,
  onSaveBinding: onSaveBinding,
  onRemoveBinding: onRemoveBinding,
  onResetToDefault: onResetToDefault,
  readOnly = false,
  alignWithEditableRows = false,
}) {
  var [editingConflict, handleConflictChange] = React.useState(null),
    ref = React.useRef(null),
    ref3 = React.useRef(new Map()),
    ref2 = React.useRef(null),
    ref4 = React.useRef(activeEditingIndex);
  React.useEffect(() => {
    var prevEditingIndex = ref4.current;
    ref4.current = activeEditingIndex;
    if (prevEditingIndex !== null && activeEditingIndex === null && document.hasFocus()) {
      var activeElement = document.activeElement;
      if (
        !activeElement ||
        activeElement === document.body ||
        ref.current?.contains(activeElement)
      ) {
        prevEditingIndex =
          typeof prevEditingIndex === "number"
            ? Math.min(prevEditingIndex, bindings.length - 1)
            : bindings.length - 1;
        (prevEditingIndex >= 0 ? ref3.current.get(prevEditingIndex) : ref2.current)?.focus();
      }
    }
  }, [activeEditingIndex, bindings.length]);
  conflicts = (conflicts =
    activeEditingIndex !== null
      ? editingConflict
      : !readOnly && conflicts.length > 0
        ? `Conflict: also assigned to ${conflicts.map((item) => item.label).join(", ")}`
        : null) ? (
    <div
      role="status"
      aria-live="polite"
      className="mt-1 flex items-center gap-1 text-[11px] text-amber-500/90 font-normal select-none animate-in fade-in duration-100"
    >
      <SymbolIcon name="warning" size={13} className="shrink-0" />
      <span>{conflicts}</span>
    </div>
  ) : undefined;
  var renderRecorder = (bindingIndex, initialBinding) => (
      <InlineKeybindingRecorder
        commandId={commandId}
        commandLabel={label}
        initialBinding={initialBinding}
        allCommands={allCommands}
        isWebPlatform={isWebPlatform}
        isMac={isMac}
        onSave={(newBinding, conflictCommandIds) =>
          onSaveBinding(newBinding, bindingIndex, conflictCommandIds)
        }
        onCancel={onCancelEditing}
        onConflictChange={handleConflictChange}
      />
    ),
    rightElement = (
      <div className="flex items-center gap-1.5 shrink-0 min-h-7">
        <div className="flex flex-col items-end gap-1.5">
          {bindings.map((item, index) => {
            var isEditing = activeEditingIndex === index,
              formattedBinding = formatKeybinding(item.binding, isMac ? "darwin" : "linux"),
              segments = splitKeybindingSegments(formattedBinding),
              items = [
                {
                  id: "edit",
                  label: "Edit Shortcut",
                  icon: <SymbolIcon name="edit" size={15} />,
                  onClick: () => onStartEditing(index),
                },
                {
                  id: "add",
                  label: "Add Shortcut",
                  icon: <SymbolIcon name="add" size={15} />,
                  onClick: () => onStartEditing("new"),
                },
                {
                  id: "remove",
                  label: "Remove Shortcut",
                  destructive: true,
                  icon: <SymbolIcon name="delete" size={15} />,
                  onClick: () => onRemoveBinding(index),
                },
              ];
            if (isCustomized) {
              items.push({
                id: "reset",
                label: "Reset to Default",
                icon: <SymbolIcon name="undo" size={15} />,
                onClick: onResetToDefault,
              });
            }
            return readOnly ? (
              <div key={index} className="flex items-center gap-1">
                <KeybindingBadge
                  segments={segments}
                  ariaLabel={`Shortcut ${formattedBinding} for ${label}`}
                  tooltip={alignWithEditableRows ? "Managed by application menu" : undefined}
                />
                {alignWithEditableRows && <span aria-hidden="true" className="w-6 shrink-0" />}
              </div>
            ) : (
              <div key={index} className="flex items-center gap-1">
                {isEditing ? (
                  renderRecorder(index, item)
                ) : (
                  <ContextMenu items={items} className="flex">
                    <Button
                      ref={(buttonEl) => {
                        if (buttonEl) {
                          ref3.current.set(index, buttonEl);
                        } else {
                          ref3.current.delete(index);
                        }
                      }}
                      variant="outline"
                      size="xs"
                      tooltip="Edit Shortcut"
                      aria-label={`Shortcut ${formattedBinding} for ${label}`}
                      onClick={() => onStartEditing(index)}
                      className="font-normal cursor-pointer gap-1 px-2 text-foreground"
                    >
                      <KeybindingSegments segments={segments} />
                    </Button>
                  </ContextMenu>
                )}
                {!isEditing && (
                  <Button
                    variant="ghost"
                    size="icon"
                    tooltip="Remove Shortcut"
                    aria-label={`Remove shortcut ${formattedBinding} for ${label}`}
                    onClick={() => onRemoveBinding(index)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <SymbolIcon name="delete" size={15} />
                  </Button>
                )}
              </div>
            );
          })}
          {!readOnly && activeEditingIndex === "new" && renderRecorder("new")}
        </div>
        {!readOnly && activeEditingIndex !== "new" && (
          <Button
            ref={ref2}
            variant="ghost"
            size="icon"
            tooltip="Add Shortcut"
            aria-label={`Add shortcut for ${label}`}
            onClick={() => onStartEditing("new")}
            className="text-muted-foreground hover:text-foreground can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity"
          >
            <SymbolIcon name="add" size={16} />
          </Button>
        )}
        {readOnly && alignWithEditableRows && <span aria-hidden="true" className="w-6 shrink-0" />}
      </div>
    );
  return (
    <div
      ref={ref}
      data-testid={`shortcut-row-${commandId}`}
      className="group w-full hover:bg-muted/20 transition-colors"
    >
      <SettingsRow
        label={
          <span className="inline-flex items-center gap-1.5">
            <span>{label}</span>
            {!readOnly && isCustomized && (
              <Button
                variant="ghost"
                size="icon"
                tooltip="Reset to Default"
                aria-label={`Reset ${label} to default`}
                onClick={onResetToDefault}
                className="text-muted-foreground hover:text-foreground"
              >
                <SymbolIcon name="undo" size={15} />
              </Button>
            )}
          </span>
        }
        description={description}
        rightElement={rightElement}
        extraContent={conflicts}
      />
    </div>
  );
}
function GestureShortcutRow({
  id: id,
  label: label,
  gestures: gestures,
  alignWithEditableRows = false,
}) {
  var spacer = alignWithEditableRows ? <span aria-hidden="true" className="w-6 shrink-0" /> : null;
  return (
    <div
      data-testid={`shortcut-row-${id}`}
      className="group w-full hover:bg-muted/20 transition-colors"
    >
      <SettingsRow
        label={label}
        rightElement={
          <div className="flex items-center gap-1.5 shrink-0 min-h-7">
            <div className="flex flex-col items-end gap-1.5">
              {gestures.map((segments) => {
                var gestureText = segments.join("+");
                return (
                  <div key={gestureText} className="flex items-center gap-1">
                    <KeybindingBadge
                      segments={segments}
                      ariaLabel={`Shortcut ${gestureText} for ${label}`}
                    />
                    {spacer}
                  </div>
                );
              })}
            </div>
            {spacer}
          </div>
        }
      />
    </div>
  );
}
function buildGestureSearchText(gestures) {
  return gestures
    .flatMap(([modifier, ...restParts]) =>
      [modifier, ...(GESTURE_MODIFIER_ALIASES[modifier] ?? [])].flatMap((item) => {
        item = [item, ...restParts];
        return [item.join("+"), item.join(" + "), item.join(" ")];
      })
    )
    .join(" ")
    .toLowerCase();
}
function ShortcutsSettingsScreen({ isActive = true } = {}) {
  var managerOrOs = useFeatureManager(),
    shortcutsScreen = managerOrOs.get("settings")?.shortcutsScreen;
  managerOrOs = managerOrOs.runtimeEnvironment?.os ?? (metaKey ? "darwin" : "linux");
  var isMac = managerOrOs === "darwin";
  return shortcutsScreen === "hostManaged" ? (
    <HostManagedShortcutsScreen isMac={isMac} isActive={isActive} />
  ) : (
    <BuiltInShortcutsScreen isMac={isMac} os={managerOrOs} />
  );
}
function BuiltInShortcutsScreen({ isMac: isMac, os: os }) {
  var { logEvent: logEvent } = useLogEvent(),
    featureManager = useFeatureManager(),
    f = featureManager.runtimeEnvironment?.host,
    isWebPlatform = f ? matchesRuntimeHost(runtimeHosts.Web, f) && !isPwaRuntimeHost(f) : isWeb,
    handleClick = featureManager.get("streamingAudioFeature"),
    codeSearchFeature = featureManager.get("codeSearchFeature"),
    terminalFeature = featureManager.get("terminalFeature"),
    keybindingsFeature = featureManager.get("keybindings"),
    enabled = keybindingsFeature?.enabled ?? true,
    customizationEnabled = (keybindingsFeature?.customizationEnabled ?? false) && enabled,
    isDesktopWebPlatform =
      f !== undefined && matchesRuntimeHost(runtimeHosts.Web.Desktop, f) && !isPwaRuntimeHost(f),
    observableState = useObservableState(handleClick?.enabled) ?? false;
  f = featureManager.get("extensibility");
  var observableState2 = useObservableState(f?.enabled) ?? false,
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled();
  f = featureManager.get("conversationView");
  var conversationNavigatorEnabled = f?.conversationNavigatorEnabled ?? false,
    sideQuestionSelectionEnabled =
      isAuxPaneRedesignEnabled &&
      (featureManager.get("sideQuestionRework")?.enabled ?? false) &&
      !!featureManager.get("sideQuestionFeature") &&
      (f?.quoteSelectionEnabled ?? false),
    enabled2 = featureManager.get("conversationArchiving")?.enabled ?? true,
    enabled3 = featureManager.get("splitView")?.enabled ?? true,
    isMicrophoneEnabled =
      isMicrophoneEnabledByQuery() &&
      isMicrophonePolicyAllowed() &&
      (featureManager.get("inputComponent")?.enableMicrophone ?? true),
    enableVoiceRelay =
      (featureManager.get("inputComponent")?.enableVoiceRelay ?? false) &&
      (isRemoteControl() || isMicrophoneEnabled),
    ciderDeepLinkConfig = featureManager.get("ciderDeepLinkConfig"),
    isConvoPickerV2Enabled = !(
      !featureManager.get("codeSearchPalette")?.enabled ||
      codeSearchFeature == null ||
      !featureManager.get("conversationSearchV2")?.enabled
    ),
    hideWorkspaceSelector =
      featureManager.get("projectsCustomizations")?.hideWorkspaceSelector ?? false,
    worktrees = featureManager.get("vcsWorkspaceCreation")?.worktrees ?? false,
    excludedCommandIds = React.useMemo(() => {
      var set = new Set([
        "stopVoiceRecording",
        "conversationView.unpinConversation",
        "insertQuoteSelection",
        "mentionSelection",
        "selectAllInView",
        ...EXCLUDED_STEP_SHORTCUT_COMMANDS,
      ]);
      if (!isConvoPickerV2Enabled) {
        set.add("openConvoPickerV2");
      }
      if (hideWorkspaceSelector) {
        set.add("toggleProjectSelector");
      }
      if (!worktrees) {
        set.add("toggleEnvironmentSelector");
      }
      if (!isAuxPaneRedesignEnabled) {
        set.add("toggleOverviewPanel");
        set.add("openNewAuxTab");
        set.add("reopenClosedAuxTab");
      }
      if (!conversationNavigatorEnabled) {
        set.add("conversationView.jumpToPreviousTurn");
        set.add("conversationView.jumpToNextTurn");
      }
      if (!sideQuestionSelectionEnabled) {
        set.add("insertSideQuestionSelection");
      }
      if (!enabled2) {
        set.add("conversationView.archiveConversation");
      }
      if (!terminalFeature) {
        set.add("toggleBottomPane");
        set.add("createSplitTerminal");
        set.add("openNewTerminalTab");
        set.add("terminal.sendSelectionToAgent");
        set.add("terminalSelectAll");
      }
      if (!enabled3) {
        set.add("splitConvoHorizontal");
        set.add("splitConvoVertical");
        set.add("equalizeSplitPanes");
      }
      if (!codeSearchFeature) {
        set.add("codeSearch");
        set.add("insertCodeSearchSelection");
      }
      set.add("openWorkspaceSelector");
      if (!ciderDeepLinkConfig) {
        set.add("openInCider");
      }
      if (isMicrophoneEnabled) {
        if (observableState) {
          set.add("startVoiceRecording");
        } else {
          set.add("toggleVoiceRecording");
        }
      } else {
        set.add("startVoiceRecording");
        set.add("toggleVoiceRecording");
      }
      if (!observableState2) {
        set.add("openScheduledTasks");
      }
      if (!enableVoiceRelay) {
        set.add("toggleVoiceMute");
        set.add("toggleVoiceAgentMute");
      }
      return set;
    }, [
      isAuxPaneRedesignEnabled,
      conversationNavigatorEnabled,
      sideQuestionSelectionEnabled,
      enabled2,
      terminalFeature,
      enabled3,
      codeSearchFeature,
      isConvoPickerV2Enabled,
      hideWorkspaceSelector,
      worktrees,
      isMicrophoneEnabled,
      ciderDeepLinkConfig,
      observableState,
      observableState2,
      enableVoiceRelay,
    ]),
    [query, setQuery] = React.useState(""),
    [editingBinding, setEditingBinding] = React.useState(null),
    {
      resolvedEntries: resolvedEntries,
      conflictEntries: conflictEntries,
      conflictsMap: conflictsMap,
      customizedCount: customizedCount,
    } = React.useMemo(() => {
      if (!enabled)
        return {
          resolvedEntries: [],
          conflictEntries: [],
          conflictsMap: new Map(),
          customizedCount: 0,
        };
      var keybindings = featureManager?.keybindings,
        resolveCommandEntry = (commandId, label) => {
          var readOnlyReason = READONLY_SHORTCUT_REASONS.get(commandId),
            isReadOnly = readOnlyReason !== undefined,
            isCustomized = keybindings
              ? keybindings.get(commandId)
              : BASE_COMMAND_METADATA[commandId];
          if (!isCustomized) return null;
          var defaultMetadata = keybindings?.getDefault
            ? keybindings.getDefault(commandId)
            : BASE_COMMAND_METADATA[commandId];
          isCustomized = isReadOnly ? (defaultMetadata ?? isCustomized) : isCustomized;
          label =
            label ?? (isCustomized.label || BASE_COMMAND_METADATA[commandId]?.label || commandId);
          label =
            label !== isCustomized.label
              ? {
                  ...isCustomized,
                  label: label,
                }
              : isCustomized;
          isCustomized = !isReadOnly && (keybindings?.isCustomized?.(commandId) ?? false);
          return {
            commandId: commandId,
            metadata: label,
            defaultBindings: normalizeKeybindings(defaultMetadata?.keybindings),
            isCustomized: isCustomized,
            readOnly: isReadOnly || undefined,
            readOnlyReason: readOnlyReason,
          };
        },
        resolvedEntries = SHORTCUT_SETTINGS_ENTRIES.flatMap((item) => {
          if (excludedCommandIds.has(item.commandId)) return [];
          var resolved = resolveCommandEntry(item.commandId, item.overrides?.label);
          if (!resolved) return [];
          var bindings = normalizeKeybindings(resolved.metadata.keybindings);
          return customizationEnabled || bindings.length !== 0
            ? [
                {
                  ...resolved,
                  category: item.category,
                  label: resolved.metadata.label ?? item.commandId,
                  description: item.description,
                  bindings: bindings,
                },
              ]
            : [];
        }),
        set = new Set(resolvedEntries.map((item) => item.commandId)),
        conflictEntries = [...resolvedEntries];
      for (let commandId of Object.values(COMMAND_IDS)) {
        if (set.has(commandId) || excludedCommandIds.has(commandId)) continue;
        let entry = resolveCommandEntry(commandId);
        if (
          entry &&
          (normalizeKeybindings(entry.metadata.keybindings).length !== 0 || entry.isCustomized)
        ) {
          conflictEntries.push(entry);
        }
      }
      return {
        resolvedEntries: resolvedEntries,
        conflictEntries: conflictEntries,
        conflictsMap: buildKeybindingConflictsMap(conflictEntries, isWebPlatform, isMac),
        customizedCount: conflictEntries.filter((item) => !item.readOnly && item.isCustomized)
          .length,
      };
    }, [customizationEnabled, excludedCommandIds, featureManager, isMac, isWebPlatform, enabled]),
    resolvedGestures = React.useMemo(
      () =>
        enabled && isDesktopWebPlatform
          ? GESTURE_SHORTCUT_ENTRIES.map(({ gesturesFor: gesturesFor, ...rest }) => ({
              ...rest,
              gestures: gesturesFor(isMac),
            }))
          : [],
      [isMac, enabled, isDesktopWebPlatform]
    );
  f = React.useMemo(() => {
    var normalizedQuery = query.trim().toLowerCase(),
      compactQuery = normalizedQuery.replace(/\s*\+\s*/g, "+").replace(/\s+/g, "+"),
      filteredEntries = normalizedQuery
        ? resolvedEntries.filter((item) => {
            var categoryLabel = (SHORTCUT_CATEGORY_LABELS[item.category] ?? "").toLowerCase();
            return item.label.toLowerCase().includes(normalizedQuery) ||
              categoryLabel.includes(normalizedQuery)
              ? true
              : item.bindings.some((binding) => {
                  var formattedBinding = formatKeybinding(binding.binding, os),
                    bindingSegments = splitKeybindingSegments(formattedBinding),
                    keybindingModifiers = resolveKeybindingModifiers(binding.binding, isMac),
                    modifierAliases = [];
                  if (keybindingModifiers.meta) {
                    modifierAliases.push("cmd", "command", "meta", "\u2318");
                  }
                  if (keybindingModifiers.ctrl) {
                    modifierAliases.push("ctrl", "control", "\u2303");
                  }
                  if (keybindingModifiers.alt) {
                    modifierAliases.push("alt", "opt", "option", "\u2325");
                  }
                  if (keybindingModifiers.shift) {
                    modifierAliases.push("shift", "\u21e7");
                  }
                  var normalizedBindingKey = getNormalizedBindingKey(binding.binding);
                  binding = [
                    formattedBinding,
                    bindingSegments.join("+"),
                    bindingSegments.join(" + "),
                    bindingSegments.join(" "),
                    binding.binding.key ?? "",
                    binding.binding.code ?? "",
                    normalizedBindingKey,
                    ...modifierAliases,
                    ...modifierAliases.map((item) => `${item}+${normalizedBindingKey}`),
                  ]
                    .join(" ")
                    .toLowerCase();
                  return binding.includes(normalizedQuery) || binding.includes(compactQuery);
                });
          })
        : resolvedEntries,
      filteredGestures = normalizedQuery
        ? resolvedGestures.filter((item) => {
            var categoryLabel = (SHORTCUT_CATEGORY_LABELS[item.category] ?? "").toLowerCase(),
              gestureSearchText = buildGestureSearchText(item.gestures);
            return (
              item.label.toLowerCase().includes(normalizedQuery) ||
              categoryLabel.includes(normalizedQuery) ||
              gestureSearchText.includes(normalizedQuery) ||
              gestureSearchText.includes(compactQuery)
            );
          })
        : resolvedGestures;
    return ["navigation", "conversation", "layout"]
      .map((item) => ({
        title: SHORTCUT_CATEGORY_LABELS[item] ?? item,
        items: filteredEntries.filter((item2) => item2.category === item),
        gestures: filteredGestures.filter((item2) => item2.category === item),
      }))
      .filter((item) => item.items.length > 0 || item.gestures.length > 0);
  }, [resolvedGestures, isMac, os, resolvedEntries, query]);
  var getCommandBindings = React.useCallback(
      (commandId) => {
        commandId = featureManager?.keybindings?.get(commandId) ?? BASE_COMMAND_METADATA[commandId];
        return [...normalizeKeybindings(commandId?.keybindings)];
      },
      [featureManager]
    ),
    handleSaveBinding = React.useCallback(
      (command_id, newBinding, bindingIndex, conflictingCommandIds) => {
        var bindings = getCommandBindings(command_id),
          index = bindings.findIndex((item) =>
            areKeybindingsEqual(item.binding, newBinding.binding, isMac)
          ),
          targetIndex =
            typeof bindingIndex === "number" && bindingIndex < bindings.length
              ? bindingIndex
              : index !== -1
                ? index
                : bindings.length;
        bindings[targetIndex] = newBinding;
        bindings = bindings.filter(
          (item, index) =>
            index === targetIndex || !areKeybindingsEqual(item.binding, newBinding.binding, isMac)
        );
        bindings = {
          [command_id]: {
            bindings: bindings,
          },
        };
        for (let conflictCommandId of conflictingCommandIds ?? [])
          bindings[conflictCommandId] = {
            bindings: getCommandBindings(conflictCommandId).filter(
              (item) => !areKeybindingsEqual(item.binding, newBinding.binding, isMac)
            ),
          };
        featureManager?.keybindings?.saveBindings?.(bindings);
        logEvent(analyticsEvents.SHORTCUT_CUSTOMIZE, {
          extra: {
            action: bindingIndex === "new" ? "add" : "edit",
            command_id: command_id,
            replaced_conflict: String((conflictingCommandIds?.length ?? 0) > 0),
          },
        });
        setEditingBinding(null);
      },
      [featureManager, getCommandBindings, isMac, logEvent]
    ),
    handleRemoveBinding = React.useCallback(
      (command_id, bindingIndex) => {
        var bindings = getCommandBindings(command_id).filter(
          (item, index) => index !== bindingIndex
        );
        featureManager?.keybindings?.saveBindings?.({
          [command_id]: {
            bindings: bindings,
          },
        });
        logEvent(analyticsEvents.SHORTCUT_CUSTOMIZE, {
          extra: {
            action: "remove",
            command_id: command_id,
          },
        });
        setEditingBinding(null);
      },
      [featureManager, getCommandBindings, logEvent]
    ),
    handleResetBinding = React.useCallback(
      (command_id) => {
        featureManager?.keybindings?.resetBinding?.(command_id);
        logEvent(analyticsEvents.SHORTCUT_CUSTOMIZE, {
          extra: {
            action: "reset",
            command_id: command_id,
          },
        });
        setEditingBinding(null);
      },
      [featureManager, logEvent]
    );
  handleClick = React.useCallback(() => {
    featureManager?.keybindings?.resetAllBindings?.();
    logEvent(analyticsEvents.SHORTCUT_CUSTOMIZE, {
      extra: {
        action: "reset_all",
      },
    });
    setEditingBinding(null);
  }, [featureManager, logEvent]);
  return (
    <SettingsPageLayout
      title="Shortcuts"
      description="Keyboard shortcuts for quick navigation and control."
    >
      <div className="flex flex-col gap-4 flex-1 min-h-0">
        <div className="flex items-center gap-2 shrink-0 pt-1">
          <SearchInput
            query={query}
            onQueryChange={(nextQuery) => {
              setQuery(nextQuery);
              setEditingBinding(null);
            }}
          />
          {customizationEnabled && customizedCount > 0 && (
            <Button
              variant="muted"
              size="custom"
              onClick={handleClick}
              tooltip="Reset All to Defaults"
              aria-label="Reset all shortcuts to defaults"
              className="h-8 w-8 rounded-lg shrink-0"
            >
              <SymbolIcon name="undo" size={16} />
            </Button>
          )}
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto pr-1">
          {f.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
              <SymbolIcon name="search" size={32} className="opacity-40 mb-2" />
              <span>No keyboard shortcuts found matching your filter.</span>
            </div>
          ) : (
            <div className="space-y-6 pb-6">
              {f.map((item) => (
                <SettingsSection key={item.title} title={item.title}>
                  <SettingsCard>
                    {item.items.map((item) => (
                      <ShortcutCommandRow
                        key={item.commandId}
                        commandId={item.commandId}
                        label={item.label}
                        description={item.description}
                        bindings={item.bindings}
                        isCustomized={!!item.isCustomized}
                        conflicts={conflictsMap.get(item.commandId) ?? []}
                        allCommands={conflictEntries}
                        isMac={isMac}
                        isWebPlatform={isWebPlatform}
                        activeEditingIndex={
                          editingBinding?.commandId === item.commandId
                            ? editingBinding.bindingIndex
                            : null
                        }
                        onStartEditing={(bindingIndex) =>
                          setEditingBinding({
                            commandId: item.commandId,
                            bindingIndex: bindingIndex,
                          })
                        }
                        onCancelEditing={() => setEditingBinding(null)}
                        onSaveBinding={(newBinding, bindingIndex, conflictingCommandIds) =>
                          handleSaveBinding(
                            item.commandId,
                            newBinding,
                            bindingIndex,
                            conflictingCommandIds
                          )
                        }
                        onRemoveBinding={(bindingIndex) =>
                          handleRemoveBinding(item.commandId, bindingIndex)
                        }
                        onResetToDefault={() => handleResetBinding(item.commandId)}
                        readOnly={!customizationEnabled || !!item.readOnly}
                        alignWithEditableRows={customizationEnabled && !!item.readOnly}
                      />
                    ))}
                    {item.gestures.map((gesture) => (
                      <GestureShortcutRow
                        key={gesture.id}
                        id={gesture.id}
                        label={gesture.label}
                        gestures={gesture.gestures}
                        alignWithEditableRows={customizationEnabled}
                      />
                    ))}
                  </SettingsCard>
                </SettingsSection>
              ))}
            </div>
          )}
        </div>
      </div>
    </SettingsPageLayout>
  );
}
export function useCustomizationTokenBase(cascadeConfig, workspaceUris2) {
  var { getTokenBase: getTokenBase } = useAgentServiceContext(),
    workspaceUris = useJsonStableMemo(workspaceUris2),
    [tokenBaseState, setTokenBaseState] = React.useState(DEFAULT_TOKEN_BASE_STATE);
  React.useEffect(() => {
    if (cascadeConfig && getTokenBase) {
      var abortController = new AbortController();
      (async () => {
        setTokenBaseState((prev) => ({
          ...prev,
          isLoading: prev.customizationTokenBase === undefined,
          error: undefined,
        }));
        try {
          let tokenBase = await getTokenBase(
              {
                cascadeConfig: cascadeConfig,
                workspaceUris: workspaceUris,
              },
              {
                signal: abortController.signal,
              }
            ),
            isRulesOverBudget = tokenBase.remainingRulesBudget < 0,
            isCustomizationsOverBudget = tokenBase.remainingBudget < 0;
          setTokenBaseState({
            customizationTokenBase: tokenBase.customizationTokenBase,
            truncatedCustomizationTokenBase: tokenBase.truncatedCustomizationTokenBase,
            customizationBudget: tokenBase.customizationBudget,
            remainingBudget: tokenBase.remainingBudget,
            rulesBudget: tokenBase.rulesBudget,
            remainingRulesBudget: tokenBase.remainingRulesBudget,
            isOverBudget: isRulesOverBudget || isCustomizationsOverBudget,
            isRulesOverBudget: isRulesOverBudget,
            isCustomizationsOverBudget: isCustomizationsOverBudget,
            isLoading: false,
            error: undefined,
          });
        } catch (error) {
          undefined;
          if (!abortController.signal.aborted) {
            setTokenBaseState((prev) => ({
              ...prev,
              isLoading: false,
              error: formatErrorMessage(error),
            }));
          }
        }
      })();
      return () => {
        abortController.abort();
      };
    }
    setTokenBaseState(DEFAULT_TOKEN_BASE_STATE);
  }, [cascadeConfig, getTokenBase, workspaceUris]);
  return tokenBaseState;
}
export function hasContextWindowOptions(modelConfigs) {
  return modelConfigs.some((item) => !!item?.contextWindowOptions?.length);
}
export function findContextWindowOption(modelConfig, optionName) {
  if (optionName !== undefined)
    return modelConfig?.contextWindowOptions?.find(
      (contextWindowOption) => contextWindowOption.name === optionName
    );
}
function useEmptyContribVariant() {
  return "";
}
function useHubDefaultAgentSpec(autonomousMode) {
  var { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
    contribVariant = (
      useBuildBindings()?.debugTools?.useContribVariant ?? useEmptyContribVariant
    )();
  return React.useMemo(
    () => createHubDefaultAgentSpec(isGoogleInternal, autonomousMode, contribVariant),
    [isGoogleInternal, autonomousMode, contribVariant]
  );
}
function hasCustomAgentScriptSource(agentScript) {
  return !!agentScript?.source?.case && agentScript.source.case !== "commandSpec";
}
function useActiveAgentScript(conversationId) {
  var selector = useSelector(selectAgentScriptItem),
    optionalConversationAgentScript = useOptionalConversationAgentScript(conversationId);
  return conversationId ? optionalConversationAgentScript : selector;
}
export function useAgentExecutionConfig({
  conversationId: conversationId,
  cascadeConfig: cascadeConfig,
  autonomousMode: autonomousMode,
}) {
  var hubDefaultAgentSpec = useHubDefaultAgentSpec(autonomousMode),
    agentScript = useActiveAgentScript(conversationId);
  return React.useMemo(
    () => ({
      agentScript: agentScript,
      conversationId: conversationId,
      cascadeConfig: cascadeConfig,
      customAgentSpec: hasCustomAgentScriptSource(agentScript) ? undefined : hubDefaultAgentSpec,
    }),
    [hubDefaultAgentSpec, cascadeConfig, conversationId, agentScript]
  );
}
export function useSelectedContextWindow(conversationId, fallbackConversationId) {
  var enabled = useFeatureManager().get("contextWindowSelector")?.enabled,
    hasContextWindowBinding = useBuildBindings()?.contextWindow !== undefined,
    selector = useSelector(
      React.useCallback(
        (state) => selectModelContextWindow(state, conversationId, fallbackConversationId),
        [conversationId, fallbackConversationId]
      )
    );
  if (enabled && hasContextWindowBinding) return selector ?? "Default";
}
function resolveOrchestratorModels(
  planModel,
  {
    planner: planner,
    executor: executor,
    defaultPlanner = codeiumCommonPb.Model.UNSPECIFIED,
    defaultExecutor = codeiumCommonPb.Model.UNSPECIFIED,
  }
) {
  if (
    isOrchestratorModelId(planModel) &&
    ((planModel = planner !== codeiumCommonPb.Model.UNSPECIFIED ? planner : defaultPlanner),
    (executor = executor !== codeiumCommonPb.Model.UNSPECIFIED ? executor : defaultExecutor),
    planModel !== codeiumCommonPb.Model.UNSPECIFIED &&
      executor !== codeiumCommonPb.Model.UNSPECIFIED &&
      planModel !== executor)
  )
    return {
      planModel: planModel,
      executionModel: executor,
    };
}
export function useIsRemoteConversation(conversationId) {
  var conversationBackendType = useConversationBackendType(conversationId, undefined, false);
  return (
    conversationId !== undefined && (conversationBackendType === 2 || conversationBackendType === 3)
  );
}
function useOrchestratorModels(conversationId, orchestratorModels = true) {
  var modelId = useSelectedModelConfig(conversationId)?.modelId,
    d = useFeatureManager().settings?.isVisible("orchestratorModel") ?? false,
    isOrchestratorCandidate = orchestratorModels && d && isOrchestratorModelId(modelId);
  orchestratorModels = useIsRemoteConversation(
    isOrchestratorCandidate ? conversationId : undefined
  );
  d = useSelector(
    (state) =>
      isOrchestratorCandidate &&
      conversationId !== undefined &&
      selectIsBattleMode(state, conversationId)
  );
  var activeAgentScript = useActiveAgentScript(
      isOrchestratorCandidate ? conversationId : undefined
    ),
    isOrchestratorEnabled =
      isOrchestratorCandidate &&
      !orchestratorModels &&
      !d &&
      !hasCustomAgentScriptSource(activeAgentScript),
    selector = useSelector((state) =>
      isOrchestratorEnabled
        ? selectOrchestratorModel(state, conversationId)
        : codeiumCommonPb.Model.UNSPECIFIED
    ),
    prefValue =
      usePrefValue("orchestratorModel", isOrchestratorEnabled) ?? codeiumCommonPb.Model.UNSPECIFIED,
    prefValue2 =
      usePrefValue("orchestratorExecutorModel", isOrchestratorEnabled) ??
      codeiumCommonPb.Model.UNSPECIFIED,
    selector2 = useSelector(selectVisibleModelConfigs),
    orchestratorModelRoles = useOrchestratorModelRoles();
  orchestratorModels = React.useMemo(() => {
    if (isOrchestratorEnabled) {
      var orchestratorRoleModels = filterRoleModels(
        selector2,
        "orchestrator",
        orchestratorModelRoles
      );
      let executorRoleModels = filterRoleModels(selector2, "executor", orchestratorModelRoles),
        validModelOrUnspecified = resolveValidModelOrUnspecified(selector, orchestratorRoleModels);
      orchestratorRoleModels = {
        planner:
          validModelOrUnspecified !== codeiumCommonPb.Model.UNSPECIFIED
            ? validModelOrUnspecified
            : resolveValidModelOrUnspecified(prefValue, orchestratorRoleModels),
        executor: resolveValidModelOrUnspecified(prefValue2, executorRoleModels),
        defaultPlanner: selectDefaultRoleModel(
          orchestratorRoleModels,
          "orchestrator",
          orchestratorModelRoles
        )?.value,
        defaultExecutor: selectDefaultRoleModel(
          executorRoleModels,
          "executor",
          orchestratorModelRoles
        )?.value,
      };
      orchestratorRoleModels = resolveOrchestratorModels(modelId, orchestratorRoleModels);
    } else orchestratorRoleModels = undefined;
    return orchestratorRoleModels;
  }, [
    isOrchestratorEnabled,
    modelId,
    selector2,
    selector,
    prefValue,
    prefValue2,
    orchestratorModelRoles,
  ]);
  var planModel = orchestratorModels?.planModel,
    executionModel = orchestratorModels?.executionModel;
  return React.useMemo(
    () =>
      planModel !== undefined && executionModel !== undefined
        ? {
            planModel: planModel,
            executionModel: executionModel,
          }
        : undefined,
    [planModel, executionModel]
  );
}
export function getCatalogEntryId(catalogEntry) {
  return catalogEntry?.id ?? "";
}
export function isSkillCatalogEntry(catalogEntry) {
  return catalogEntry?.kind?.case === "skill";
}
export function matchesMarketplacePlugin(installedFrom, marketplacePlugin) {
  return installedFrom && marketplacePlugin?.id
    ? installedFrom.id === marketplacePlugin.id &&
        installedFrom.marketplace === marketplacePlugin.marketplace
    : false;
}
export function isBuiltinPluginPath(path) {
  return !!path && path.includes("/builtin/plugins/");
}
export function safeDecodeURIComponent2(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
export function fileUriToPath(path) {
  if (!path) return "";
  var strippedPath = path.replace(/^file:\/\//, "");
  return strippedPath === path ? path : safeDecodeURIComponent2(strippedPath);
}
export function formatGeminiDisplayPath(path) {
  path = fileUriToPath(path);
  if (!path) return "";
  var geminiDirIndex = path.lastIndexOf("/.gemini/");
  return geminiDirIndex === -1 ? path : `~${path.substring(geminiDirIndex)}`;
}
export function getPosixBasename(filePath) {
  return filePath ? filePath.replace(/\/+$/, "").split("/").pop() || "" : "";
}
export function getGoogle3DepotPath(catalogEntry) {
  return catalogEntry?.source?.source.case === "google3"
    ? catalogEntry.source.source.value.depotPath
    : "";
}
function getDepotPathCautionEntries(depotPath) {
  if (!depotPath) return [];
  depotPath = depotPath.replace(/^(?:\/\/depot\/|\/depot\/|\/+)/, "").replace(/\/+$/, "");
  if (!depotPath) return [];
  var segments = depotPath.split("/");
  depotPath = segments[0] === "google3" ? segments[1] : segments[0];
  var folder = segments.find(
    (item, index) => DEPOT_USERS_PARENT_DIRS.has(item) && segments[index + 1] === "users"
  );
  folder = segments.includes("experimental")
    ? "experimental/"
    : folder
      ? `${folder}/users/`
      : undefined;
  var entries = [];
  if (depotPath === "prototypes") {
    entries.push({
      caution: "prototype",
      folder: "prototypes/",
    });
  }
  if (folder) {
    entries.push({
      caution: "experimental",
      folder: folder,
    });
  }
  if (depotPath === "third_party") {
    entries.push({
      caution: "third-party",
      folder: "third_party/",
    });
  }
  return entries;
}
export function getDepotPathCautions(depotPath) {
  return getDepotPathCautionEntries(depotPath).map(({ caution: caution }) => caution);
}
function getCautionDisplayLabel(caution) {
  return CAUTION_DISPLAY_LABELS[caution];
}
export function formatDepotCautionMessage(depotPath, itemKind) {
  depotPath = getDepotPathCautionEntries(depotPath).map(({ folder: folder }) => folder);
  return depotPath.length === 0
    ? ""
    : `This ${itemKind}'s source is in ${depotPath.length <= 1 ? depotPath.join("") : `${depotPath.slice(0, -1).join(", ")} and ${depotPath[depotPath.length - 1]}`}, which can have looser review standards than standard Google code. Review its contents before installing.`;
}
export function formatBundleCautionMessage(cautionItems) {
  if (cautionItems.length === 0) return "";
  cautionItems = cautionItems.map(
    ({ name: name, cautions: cautions }) =>
      `${name} (${cautions.map(getCautionDisplayLabel).join(", ")})`
  );
  return `${cautionItems.length <= 2 ? cautionItems.join(" and ") : `${cautionItems.slice(0, -1).join(", ")}, and ${cautionItems[cautionItems.length - 1]}`} may have looser code review. Review ${cautionItems.length === 1 ? "its" : "their"} contents before adding the bundle.`;
}
export function getPluginId(plugin) {
  return safeDecodeURIComponent2(getPosixBasename(plugin?.path));
}
export function findInstalledPluginBySource(source, installedPlugins) {
  return installedPlugins.find((item) => matchesMarketplacePlugin(item.installedFrom, source));
}
export function findPluginById(pluginId, plugins) {
  if (pluginId) return plugins.find((item) => getPluginId(item) === pluginId);
}
export function isPluginBundle(item) {
  return (item?.bundleMembers.length ?? 0) > 0 && !!item?.installedFrom?.version;
}
export function parseSshRemoteHostname(authority) {
  if (authority.startsWith("ssh-remote+"))
    try {
      var hexPayload = authority.substring(11);
      authority = "";
      for (let d = 0; d < hexPayload.length; d += 2)
        authority += String.fromCharCode(parseInt(hexPayload.substring(d, d + 2), 16));
      let parsed = JSON.parse(authority);
      if (typeof parsed?.hostName === "string") return parsed.hostName;
    } catch {}
}
function formatRemoteAuthorityLabel(authority) {
  if (!authority) return "";
  if ((authority = parseSshRemoteHostname(authority))) return `SSH: ${authority}`;
  throw Error("Unable to parse authority");
}
function partitionCustomizationsByScope(items) {
  var globalItems = [],
    workspace = [];
  for (let item of items) (item.isGlobal ? globalItems : workspace).push(item);
  return {
    global: globalItems,
    workspace: workspace,
  };
}
export function normalizeOrbPalette({ deep: deep, core: core, glint: glint }) {
  var normalizeRgb = ([f, g, h]) => [f / 255, g / 255, h / 255];
  return {
    deep: normalizeRgb(deep),
    core: normalizeRgb(core),
    glint: normalizeRgb(glint),
  };
}
function createWebglOrbRenderer(canvas) {
  var b = null;
  try {
    b = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
  } catch {
    return null;
  }
  if (!b) return null;
  var gl = b;
  b = (shaderType, source) => {
    shaderType = gl.createShader(shaderType);
    if (!shaderType) return null;
    gl.shaderSource(shaderType, source);
    gl.compileShader(shaderType);
    if (gl.getShaderParameter(shaderType, gl.COMPILE_STATUS)) return shaderType;
    gl.deleteShader(shaderType);
    return null;
  };
  var vertexShader = b(
      gl.VERTEX_SHADER,
      "\nattribute vec2 p;\nvoid main() { gl_Position = vec4(p, 0., 1.); }\n"
    ),
    fragmentShader = b(
      gl.FRAGMENT_SHADER,
      "\nprecision highp float;\nuniform vec2 uRes;\nuniform float uDpr, uTime, uLevel, uActivity, uDark, uSeed;\nuniform vec3 uDeep, uCore, uGlint;\n\nfloat hash(vec2 p) {\n  p = fract(p * vec2(123.34, 456.21));\n  p += dot(p, p + 45.32);\n  return fract(p.x * p.y);\n}\nfloat noise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  vec2 u = f * f * (3. - 2. * f);\n  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),\n             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);\n}\nfloat fbm(vec2 p) {\n  float v = 0., a = .5;\n  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= .5; }\n  return v;\n}\n\n// Four-stop ramp built from the voice palette. Dark: tinted black to glint.\n// Light: tinted white through the core and back to a pale highlight.\nvec3 ramp(float t) {\n  vec3 w = vec3(1.);\n  vec3 d0 = uDeep * .22, d1 = uDeep, d2 = uCore, d3 = mix(uGlint, w, .3);\n  vec3 l0 = mix(uGlint, w, .82), l1 = mix(uCore, w, .45), l2 = uCore,\n       l3 = mix(uGlint, w, .55);\n  vec3 c0 = mix(l0, d0, uDark), c1 = mix(l1, d1, uDark),\n       c2 = mix(l2, d2, uDark), c3 = mix(l3, d3, uDark);\n  return t < .4 ? mix(c0, c1, t / .4)\n       : t < .78 ? mix(c1, c2, (t - .4) / .38)\n       : mix(c2, c3, (t - .78) / .22);\n}\n\n// The original picker shape: five soft ellipses drifting around the centre\n// (same offsets, sizes, orbits and spin as the Canvas 2D orb), summed into\n// one light field.\nfloat blob(vec2 px, vec2 c, float spread, float size, float seed, float t,\n           float k, vec4 b) {\n  vec2 at = c + vec2(b.x + sin(t * (.5 + k * .13) + k + seed) * .08,\n                     -(b.y + cos(t * (.45 + k * .11) + k * 2. + seed) * .08)) *\n      spread;\n  float ang = -(t * .2 * (mod(k, 2.) > .5 ? 1. : -1.) + k + seed);\n  vec2 d = px - at;\n  d = vec2(cos(ang) * d.x - sin(ang) * d.y, sin(ang) * d.x + cos(ang) * d.y);\n  // A solid ellipse under a blur of ~22% of the radius, like the 2D orb.\n  float e = length(d / (b.zw * size));\n  return smoothstep(1.55, .45, e);\n}\n\nvoid main() {\n  float t = uTime;\n  vec2 px = gl_FragCoord.xy / uDpr;\n  vec2 res = uRes / uDpr;\n  vec2 c = res * .5 + vec2(0., -sin(t * 1.2) * res.x * .012);\n  float radius = min(res.x, res.y) * .32 * (1. + uLevel * .22);\n  float spread = radius * (1. + uLevel * .5);\n  float size = radius * (1. + uLevel * .3);\n\n  // A little warp so the blobs read as cloud, not flat ellipses.\n  vec2 w = px / radius;\n  float drift = t * (.05 + .07 * uActivity);\n  vec2 q = px + radius * .14 * (vec2(fbm(w * 1.4 + vec2(drift, 0.)),\n                                     fbm(w * 1.4 + vec2(4.7, -drift))) - .5);\n\n  float f = blob(q, c, spread, size, uSeed, t, 0., vec4(-.3, -.12, .42, .3)) +\n            blob(q, c, spread, size, uSeed, t, 1., vec4(.3, -.18, .4, .34)) +\n            blob(q, c, spread, size, uSeed, t, 2., vec4(-.1, .28, .46, .32)) +\n            blob(q, c, spread, size, uSeed, t, 3., vec4(.24, .24, .34, .3)) +\n            blob(q, c, spread, size, uSeed, t, 4., vec4(0., -.05, .3, .3));\n  float n = fbm(w * 1.8 + t * .05);\n  // Overlaps saturate softly instead of blowing out to white.\n  float field = (1. - exp(-f * (.75 + .5 * n) * .9)) * .92 + .08 * uLevel * n;\n  vec3 col = ramp(field);\n\n  // Halftone dots in perspective (as in the Live chat glow), riding a swell\n  // where the light is brightest.\n  vec2 uv = gl_FragCoord.xy / uRes;\n  float persp = 1. / (.55 + uv.y);\n  vec2 g = vec2((px.x - res.x * .5) * persp, res.y * log(.55 + uv.y));\n  g.y += 6. * sin(g.x * .025 + t * .4) + 2. * sin(g.x * .06 - t * .3);\n  vec2 cell = fract(g / 7.) - .5;\n  float band = smoothstep(.4, .6, field) * smoothstep(.95, .72, field);\n  // Kept faint: a texture inside the light, not a pattern on top of it.\n  float mask = band * mix(.45, .8, uActivity);\n  float r = .07 + .15 * mask;\n  float dotA = smoothstep(r, r - .05, length(cell)) * mask;\n  col = mix(col, mix(vec3(1.), mix(uGlint, vec3(1.), .5), uDark),\n            dotA * mix(.32, .24, uDark));\n\n  // Film grain.\n  col += (hash(px + fract(t * 7.) * 91.) - .5) * mix(.045, .07, uDark);\n\n  // The original radial falloff: solid at the centre, .7 at 40%, gone at\n  // 1.25x the radius.\n  float rr = length(px - c) / (radius * 1.25);\n  float fall = rr < .4 ? mix(1., .7, rr / .4) : mix(.7, 0., clamp((rr - .4) / .6, 0., 1.));\n  float a = clamp(f * .8, 0., 1.) * fall;\n  gl_FragColor = vec4(col * a, a);\n}\n"
    ),
    program = gl.createProgram();
  b = () => {
    if (program) {
      gl.deleteProgram(program);
    }
    if (vertexShader) {
      gl.deleteShader(vertexShader);
    }
    if (fragmentShader) {
      gl.deleteShader(fragmentShader);
    }
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  };
  if (!vertexShader || !fragmentShader || !program) return b();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return b();
  gl.useProgram(program);
  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  b = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(b);
  gl.vertexAttribPointer(b, 2, gl.FLOAT, false, 0, 0);
  var uniformLocation = gl.getUniformLocation(program, "uRes"),
    uniformLocation2 = gl.getUniformLocation(program, "uDpr"),
    uniformLocation3 = gl.getUniformLocation(program, "uTime"),
    uniformLocation4 = gl.getUniformLocation(program, "uLevel"),
    uniformLocation5 = gl.getUniformLocation(program, "uActivity"),
    uniformLocation6 = gl.getUniformLocation(program, "uDark"),
    uniformLocation7 = gl.getUniformLocation(program, "uSeed"),
    uniformLocation8 = gl.getUniformLocation(program, "uDeep"),
    uniformLocation9 = gl.getUniformLocation(program, "uCore"),
    glintUniformLocation = gl.getUniformLocation(program, "uGlint");
  return {
    draw({
      time: time,
      seed: seed,
      level: level,
      activity: activity,
      palette: palette,
      dark: dark,
    }) {
      if (!gl.isContextLost() && canvas.clientWidth) {
        var dpr = Math.min(2, window.devicePixelRatio || 1),
          width = Math.round(canvas.clientWidth * dpr),
          height = Math.round(canvas.clientHeight * dpr);
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        gl.viewport(0, 0, width, height);
        gl.uniform2f(uniformLocation, width, height);
        gl.uniform1f(uniformLocation2, dpr);
        gl.uniform1f(uniformLocation3, time);
        gl.uniform1f(uniformLocation4, level);
        gl.uniform1f(uniformLocation5, activity);
        gl.uniform1f(uniformLocation6, dark ? 1 : 0);
        gl.uniform1f(uniformLocation7, seed);
        gl.uniform3fv(uniformLocation8, palette.deep);
        gl.uniform3fv(uniformLocation9, palette.core);
        gl.uniform3fv(glintUniformLocation, palette.glint);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
function getOrbGrainCanvas() {
  if (orbGrainCanvas) return orbGrainCanvas;
  orbGrainCanvas = document.createElement("canvas");
  orbGrainCanvas.width = orbGrainCanvas.height = 128;
  var context = orbGrainCanvas.getContext("2d");
  if (context) {
    let imageData = context.createImageData(128, 128);
    for (let c = 0; c < imageData.data.length; c += 4) {
      imageData.data[c] = imageData.data[c + 1] = imageData.data[c + 2] = Math.random() * 255;
      imageData.data[c + 3] = 22;
    }
    context.putImageData(imageData, 0, 0);
  }
  return orbGrainCanvas;
}
function drawCanvas2dOrb(ctx, width, height, time, fillStyle, seed, palette) {
  var blobColors = [
      normalizedRgbToCss(palette.deep),
      normalizedRgbToCss(palette.core),
      normalizedRgbToCss(palette.glint),
      normalizedRgbToCss(palette.deep),
      normalizedRgbToCss(palette.core),
    ],
    centerX = width / 2,
    centerY = height / 2 + Math.sin(time * 1.2) * width * 0.012;
  palette = Math.min(width, height) * 0.32 * (1 + fillStyle * 0.22);
  var spread = palette * (1 + fillStyle * 0.5),
    size = palette * (1 + fillStyle * 0.3);
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.filter = `blur(${Math.max(1, Math.floor(palette * 0.22))}px)`;
  ORB_BLOB_ELLIPSES.forEach(([offsetX, offsetY, radiusX, radiusY], index) => {
    ctx.fillStyle = blobColors[index];
    ctx.beginPath();
    ctx.ellipse(
      centerX + (offsetX + Math.sin(time * (0.5 + index * 0.13) + index + seed) * 0.08) * spread,
      centerY +
        (offsetY + Math.cos(time * (0.45 + index * 0.11) + index * 2 + seed) * 0.08) * spread,
      radiusX * size,
      radiusY * size,
      time * 0.2 * (index % 2 ? 1 : -1) + index + seed,
      0,
      Math.PI * 2
    );
    ctx.fill();
  });
  ctx.filter = "none";
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "destination-in";
  fillStyle = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, palette * 1.25);
  fillStyle.addColorStop(0, "#000");
  fillStyle.addColorStop(0.4, "rgba(0,0,0,.7)");
  fillStyle.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = fillStyle;
  ctx.fillRect(0, 0, width, height);
  if ((fillStyle = ctx.createPattern(getOrbGrainCanvas(), "repeat"))) {
    ctx.globalCompositeOperation = "source-atop";
    ctx.fillStyle = fillStyle;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.restore();
}
export function getVoicePalette(prefValue) {
  return (
    VOICE_PRESETS.find((item) => item.name === prefValue) ??
    VOICE_PRESETS.find((item) => item.name === "Fola")
  ).palette;
}
export function isValidVoiceName(voiceName) {
  return VOICE_PRESETS.some((item) => item.name === voiceName);
}
function getVoicePreviewUrl(voicePreviews, name, sampleIndex) {
  return `${voicePreviews}/${name.toLowerCase()}_${(sampleIndex % 3) + 1}.mp3`;
}
function isDarkThemeActive() {
  return (
    document.body.classList.contains("dark") || document.documentElement.classList.contains("dark")
  );
}
function useDarkThemeRef() {
  var ref = React.useRef(true);
  React.useLayoutEffect(() => {
    ref.current = isDarkThemeActive();
    var mutationObserver = new MutationObserver(() => {
        ref.current = isDarkThemeActive();
      }),
      observerOptions = {
        attributes: true,
        attributeFilter: ["class"],
      };
    mutationObserver.observe(document.body, observerOptions);
    mutationObserver.observe(document.documentElement, observerOptions);
    return () => {
      mutationObserver.disconnect();
    };
  }, []);
  return ref;
}
function VoicePickerNavButton({ direction: direction, disabled: disabled, onClick: onClick }) {
  direction = direction === -1;
  return (
    <button
      type="button"
      aria-label={direction ? "Previous voice" : "Next voice"}
      aria-disabled={disabled}
      data-testid={direction ? "voice-picker-prev" : "voice-picker-next"}
      onClick={() => {
        if (!disabled) {
          onClick();
        }
      }}
      className={joinClassNames(
        "absolute top-1/2 -translate-y-1/2 z-10 grid place-items-center w-10 h-10 rounded-full bg-transparent border-none outline-none cursor-pointer text-muted-foreground transition-colors duration-150 hover:bg-foreground/5 hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-primary aria-disabled:opacity-40 aria-disabled:cursor-default aria-disabled:hover:bg-transparent aria-disabled:hover:text-muted-foreground",
        direction ? "left-[calc(50%-176px)]" : "right-[calc(50%-176px)]"
      )}
    >
      <SymbolIcon
        name={direction ? "chevron_left" : "chevron_right"}
        size={28}
        className="w-7 h-7"
      />
    </button>
  );
}
function VoicePicker({
  onClose: onClose,
  onUse: onUse,
  initialVoice: initialVoice,
  showSubtitle: showSubtitle,
}) {
  var openSettings = useSettingsFeature().useOpenSettings(),
    product = React.useContext(AgentWindowConfigContext)?.product,
    voicePreviews = product?.soundFiles?.voicePreviews,
    prefValue = usePrefValue("voiceVolume") ?? 100,
    [selectedIndex, setSelectedIndex] = React.useState(() =>
      Math.max(
        0,
        VOICE_PRESETS.findIndex((item) => item.name === initialVoice)
      )
    ),
    [slideDirection, setSlideDirection] = React.useState(0),
    ref3 = React.useRef(null);
  if (ref3.current === null) {
    ref3.current = VOICE_PRESETS.map(() => Math.floor(Math.random() * 3));
  }
  var ref4 = React.useRef(null),
    ref5 = React.useRef({
      seed: 0,
      target: 0,
    }),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref6 = React.useRef(0),
    stopPreview = () => {
      var audioState = ref4.current;
      if (audioState) {
        audioState.request++;
        audioState.source?.stop();
        audioState.source = undefined;
      }
    },
    playPreview = React.useCallback(
      (voiceIndex) => {
        window.clearTimeout(ref6.current);
        var sampleCounters = ref3.current;
        if (voicePreviews && sampleCounters) {
          var ctx = ref4.current;
          if (!ctx) {
            ctx = new AudioContext();
            let analyser = ctx.createAnalyser();
            analyser.fftSize = 256;
            let gain = ctx.createGain();
            analyser.connect(gain);
            gain.connect(ctx.destination);
            ctx = ref4.current = {
              ctx: ctx,
              analyser: analyser,
              gain: gain,
              request: 0,
            };
          }
          var audioState = ctx,
            requestId = ++audioState.request;
          audioState.source?.stop();
          audioState.source = undefined;
          audioState.gain.gain.value = prefValue / 100;
          audioState.ctx.resume();
          fetch(
            getVoicePreviewUrl(
              voicePreviews,
              VOICE_PRESETS[voiceIndex].name,
              sampleCounters[voiceIndex]++
            )
          )
            .then((result) => {
              if (!result.ok) throw Error(`HTTP ${result.status} for ${result.url}`);
              return result.arrayBuffer();
            })
            .then((result) => audioState.ctx.decodeAudioData(result))
            .then((buffer) => {
              if (requestId === audioState.request) {
                var bufferSource = audioState.ctx.createBufferSource();
                bufferSource.buffer = buffer;
                bufferSource.connect(audioState.analyser);
                bufferSource.onended = () => {
                  if (audioState.source === bufferSource) {
                    audioState.source = undefined;
                  }
                };
                audioState.source = bufferSource;
                bufferSource.start();
              }
            })
            .catch((error) => {
              console.warn("Voice preview failed to play:", error);
            });
        }
      },
      [voicePreviews, prefValue]
    ),
    latestRef4 = useLatestRef4(playPreview),
    latestRef42 = useLatestRef4(selectedIndex),
    darkThemeRef = useDarkThemeRef();
  React.useEffect(() => {
    ref6.current = window.setTimeout(() => {
      latestRef4.current(latestRef42.current);
    }, 250);
    return () => {
      window.clearTimeout(ref6.current);
    };
  }, [latestRef42, latestRef4]);
  React.useEffect(
    () => () => {
      ref4.current?.ctx.close();
    },
    []
  );
  React.useEffect(() => {
    var canvas = ref.current;
    if (canvas) {
      var uint8Array = new Uint8Array(256),
        palette = normalizeOrbPalette(VOICE_PRESETS[latestRef42.current].palette),
        webglRenderer = createWebglOrbRenderer(canvas),
        ctx2d = null;
      if (!webglRenderer && ((ctx2d = canvas.getContext("2d")), !ctx2d)) {
        let current = canvas.cloneNode(false);
        canvas.replaceWith(current);
        canvas = ref.current = current;
        ctx2d = canvas.getContext("2d");
      }
      var activeCanvas = canvas,
        level = 0,
        activity = 0,
        lastTimestamp = 0,
        rafId = 0,
        renderFrame = (timestamp) => {
          rafId = requestAnimationFrame(renderFrame);
          if (activeCanvas.clientWidth) {
            var dt = lastTimestamp ? Math.min(0.1, (timestamp - lastTimestamp) / 1e3) : 0;
            lastTimestamp = timestamp;
            var Y = ref4.current,
              ca = 0;
            if (Y?.source) {
              Y.analyser.getByteTimeDomainData(uint8Array);
              ca = 0;
              for (var V of uint8Array) {
                var U = (V - 128) / 128;
                ca += U * U;
              }
              ca = Math.min(1, Math.sqrt(ca / uint8Array.length) * 4.5);
            }
            V = (timeConstant) => 1 - Math.exp(-dt / timeConstant);
            level += (ca - level) * V(ca > level ? 0.08 : 0.25);
            activity += ((Y?.source ? 1 : 0) - activity) * V(0.5);
            Y = ref5.current;
            Y.seed += (Y.target - Y.seed) * V(0.25);
            ca = NORMALIZED_ORB_PALETTES[latestRef42.current];
            var blendFactor = V(0.35);
            V = (currentColor, targetColor) => {
              for (let channel = 0; channel < 3; channel++)
                currentColor[channel] +=
                  (targetColor[channel] - currentColor[channel]) * blendFactor;
            };
            V(palette.deep, ca.deep);
            V(palette.core, ca.core);
            V(palette.glint, ca.glint);
            if (webglRenderer)
              webglRenderer.draw({
                time: timestamp / 1e3,
                seed: Y.seed,
                level: level,
                activity: activity,
                palette: palette,
                dark: darkThemeRef.current,
              });
            else if (ctx2d) {
              V = activeCanvas.clientWidth;
              ca = activeCanvas.clientHeight;
              U = window.devicePixelRatio || 1;
              var width = Math.round(V * U),
                height = Math.round(ca * U);
              if (activeCanvas.width !== width || activeCanvas.height !== height) {
                activeCanvas.width = width;
                activeCanvas.height = height;
              }
              ctx2d.setTransform(U, 0, 0, U, 0, 0);
              drawCanvas2dOrb(ctx2d, V, ca, timestamp / 1e3, level, Y.seed, palette);
            }
          }
        };
      rafId = requestAnimationFrame(renderFrame);
      return () => {
        cancelAnimationFrame(rafId);
        webglRenderer?.dispose();
        webglRenderer = null;
      };
    }
  }, [latestRef42, darkThemeRef]);
  React.useLayoutEffect(() => {
    if (slideDirection && ref2.current?.animate) {
      ref2.current.animate(
        [
          {
            transform: `translateX(${slideDirection * 40}px)`,
            opacity: 0,
          },
          {
            transform: "translateX(0)",
            opacity: 1,
          },
        ],
        {
          duration: 320,
          easing: "cubic-bezier(.2,.8,.2,1)",
        }
      );
    }
  }, [slideDirection, selectedIndex]);
  var selectVoice = (nextIndex) => {
      if (!(nextIndex === selectedIndex || nextIndex < 0 || nextIndex >= VOICE_PRESETS.length)) {
        setSelectedIndex(nextIndex);
        setSlideDirection(nextIndex > selectedIndex ? 1 : -1);
        ref5.current.target += 1.7;
        playPreview(nextIndex);
      }
    },
    selectedVoice = VOICE_PRESETS[selectedIndex],
    handleClick = () => {
      stopPreview();
      onUse(selectedVoice.name);
    };
  return (
    <ModalShell.Popup
      data-testid="voice-picker"
      style={{
        "--voice-accent": selectedVoice.palette.core.join(","),
      }}
      className="relative w-[420px] max-w-full overflow-hidden rounded-[20px] border border-border bg-card shadow-lg outline-none select-none animate-modalScaleIn"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          selectVoice(selectedIndex + 1);
        } else {
          if (event.key === "ArrowLeft") {
            selectVoice(selectedIndex + -1);
          } else {
            if (!(event.key !== "Enter" || event.target.closest("button"))) {
              handleClick();
            }
          }
        }
      }}
    >
      <style>
        {
          '\n.voice-picker-dot > span {\n  width: 6px;\n  background: var(--color-muted-foreground);\n  opacity: .35;\n  transition: width 280ms cubic-bezier(.2,0,0,1), opacity 160ms, background-color 280ms;\n}\n.voice-picker-dot:hover > span { opacity: .7; }\n.voice-picker-dot[aria-current="true"] > span {\n  width: 18px;\n  opacity: 1;\n  background: rgb(var(--voice-accent));\n  box-shadow: 0 0 8px rgba(var(--voice-accent), .55);\n}\n@media (prefers-reduced-motion: reduce) {\n  .voice-picker-dot > span { transition: none; }\n}'
        }
      </style>
      <button
        type="button"
        aria-label="Close"
        data-testid="voice-picker-close"
        onClick={() => {
          stopPreview();
          onClose();
        }}
        className="absolute top-3 right-3 z-20 grid place-items-center w-7 h-7 rounded-lg text-muted-foreground hover:bg-foreground/5 hover:text-foreground cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <SymbolIcon name="close" size={16} />
      </button>
      <div className="px-6 pt-[22px] text-center">
        <ModalTitle className="text-lg font-semibold text-foreground">{`Choose ${product?.isGoogleInternal === false ? "Antigravity" : "Jetski"}'s Voice`}</ModalTitle>
        {showSubtitle && (
          <div className="mt-1 text-sm text-muted-foreground">
            {product?.isGoogleInternal === false && "Powered by Gemini Live \u00b7 "}
            {"You can change this in"}{" "}
            <button
              type="button"
              data-testid="voice-picker-settings-link"
              onClick={() => {
                stopPreview();
                onClose();
                openSettings({
                  targetScreen: "General",
                  targetSection: "voice",
                });
              }}
              className="p-0 bg-transparent border-none text-sm text-muted-foreground underline cursor-pointer hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Settings
            </button>{" "}
            {"later."}
          </div>
        )}
      </div>
      <div className="relative">
        <canvas ref={ref} aria-hidden="true" className="block w-full h-[230px]" />
        <VoicePickerNavButton
          direction={-1}
          disabled={selectedIndex === 0}
          onClick={() => {
            selectVoice(selectedIndex + -1);
          }}
        />
        <VoicePickerNavButton
          direction={1}
          disabled={selectedIndex === VOICE_PRESETS.length - 1}
          onClick={() => {
            selectVoice(selectedIndex + 1);
          }}
        />
      </div>
      <div className="h-[50px] overflow-hidden text-center">
        <div ref={ref2} aria-live="polite">
          <div data-testid="voice-picker-name" className="text-2xl font-semibold text-foreground">
            {selectedVoice.name}
          </div>
          <div className="text-sm text-muted-foreground">{selectedVoice.tone}</div>
        </div>
      </div>
      <div role="group" aria-label="Voices" className="flex items-center justify-center pt-1">
        {VOICE_PRESETS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-label={`${item.name}, voice ${index + 1} of ${VOICE_PRESETS.length}`}
            aria-current={index === selectedIndex}
            data-testid={`voice-picker-dot-${index}`}
            onClick={() => {
              selectVoice(index);
            }}
            className="voice-picker-dot grid place-items-center h-4 px-[3px] bg-transparent border-none cursor-pointer outline-none rounded-full focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="block h-1.5 rounded-full" />
          </button>
        ))}
      </div>
      <div className="p-4">
        <button
          type="button"
          data-autofocus="true"
          data-testid="voice-picker-use"
          onClick={handleClick}
          className="w-full h-10 rounded-xl border-none cursor-pointer text-compact font-semibold text-white bg-[#007acc] hover:bg-[#0a8ae0] outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          {"Use "}
          {selectedVoice.name}
        </button>
      </div>
    </ModalShell.Popup>
  );
}
export function VoicePickerModal({ isOpen: isOpen, showSubtitle = true, ...pickerProps }) {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={pickerProps.onClose}
      dismissOnOutsideInteraction={false}
      backdropClassName=""
    >
      <div
        className={joinClassNames(
          "absolute inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] animate-modalFadeIn",
          "z-[5000]"
        )}
      >
        <VoicePicker {...pickerProps} showSubtitle={showSubtitle} />
      </div>
    </ModalShell>
  );
}
function dedupeDeviceLabels(devices) {
  var map = new Map();
  return devices.map((item) => {
    var count = (map.get(item.label) ?? 0) + 1;
    map.set(item.label, count);
    return count === 1
      ? item
      : {
          ...item,
          label: `${item.label} (${count})`,
        };
  });
}
function useAudioInputDevices() {
  var [microphones, setMicrophones] = React.useState([]),
    refresh = React.useCallback(async () => {
      let mediaDevices = navigator.mediaDevices;
      if (mediaDevices?.enumerateDevices) {
        var devices = await mediaDevices.enumerateDevices().catch(() => []);
        setMicrophones(
          devices
            .filter(
              (item) => item.kind === "audioinput" && item.label && item.deviceId !== "default"
            )
            .map((item) => ({
              id: item.deviceId,
              label: item.label,
            }))
        );
      }
    }, []);
  React.useEffect(() => {
    var mediaDevices = navigator.mediaDevices,
      handleDeviceChange = () => {
        refresh();
      };
    refresh();
    mediaDevices?.addEventListener?.("devicechange", handleDeviceChange);
    return () => {
      mediaDevices?.removeEventListener?.("devicechange", handleDeviceChange);
    };
  }, [refresh]);
  return {
    microphones: microphones,
    refresh: refresh,
  };
}
function VoiceSettingsRow() {
  var settingsState = useSettingsState(),
    isGoogleInternal =
      React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true,
    initialVoice = usePrefValue("voiceName"),
    [isOpen, setIsOpen] = React.useState(false);
  initialVoice = isValidVoiceName(initialVoice) ? initialVoice : undefined;
  return (
    <SettingsRow
      label="Voice"
      description={
        isGoogleInternal
          ? "The voice Jetski speaks with."
          : "The voice used in Voice mode. Powered by Gemini Live."
      }
      rightElement={
        <div className="flex items-center gap-3">
          <span data-testid="voice-settings-name" className="text-muted-foreground">
            {initialVoice || "Not set"}
          </span>
          <Button
            variant="secondary"
            size="sm"
            data-testid="voice-settings-change"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            Change
          </Button>
          <VoicePickerModal
            isOpen={isOpen}
            showSubtitle={false}
            initialVoice={initialVoice}
            onClose={() => {
              setIsOpen(false);
            }}
            onUse={(voiceName) => {
              setIsOpen(false);
              settingsState.setPrefValue("voiceName", voiceName);
            }}
          />
        </div>
      }
    />
  );
}
function MicrophoneSettingsRow() {
  var settingsState = useSettingsState(),
    prefValue = usePrefValue("voiceInputDeviceId") ?? "",
    { microphones: microphones, refresh: refresh } = useAudioInputDevices(),
    ref = React.useRef(false),
    requestMicrophonePermission = () => {
      var mediaDevices = navigator.mediaDevices;
      if (!(microphones.length > 0 || ref.current || !mediaDevices?.getUserMedia)) {
        ref.current = true;
        mediaDevices
          .getUserMedia({
            audio: true,
          })
          .then(
            (result) => {
              result.getTracks().forEach((item) => {
                item.stop();
              });
              return refresh();
            },
            () => {}
          );
      }
    },
    options = dedupeDeviceLabels([DEFAULT_MICROPHONE_OPTION, ...microphones]),
    selectedOption = options.find((item) => item.id === prefValue) ?? DEFAULT_MICROPHONE_OPTION;
  return (
    <SettingsRow
      label="Microphone"
      description="Input device for voice mode and dictation."
      labelId="voice-microphone-label"
      descriptionId="voice-microphone-description"
      rightElement={
        <div
          data-testid="voice-settings-mic"
          onPointerDown={(event) => {
            if (!(event.button !== 0 || event.ctrlKey)) {
              requestMicrophonePermission();
            }
          }}
          onKeyDown={(event) => {
            if (!(
              event.key !== "Enter" &&
              event.key !== " " &&
              event.key !== "ArrowDown" &&
              event.key !== "ArrowUp"
            )) {
              requestMicrophonePermission();
            }
          }}
        >
          <SelectDropdown
            wide
            triggerClassName="max-w-[240px] normal-case"
            value={selectedOption.label}
            options={options}
            displayResolver={(option) => option.label}
            onSelect={(option) => {
              settingsState.setPrefValue("voiceInputDeviceId", option.id);
              setVoiceInputDevice(option.id);
            }}
            ariaLabelledBy="voice-microphone-label"
            ariaDescribedBy="voice-microphone-description"
          />
        </div>
      }
    />
  );
}
function SaveAudioRecordingsRow() {
  var [checked, setChecked] = usePersistentState(
    "jetski.voice.record_audio",
    String,
    (rawValue) => rawValue === "true",
    false
  );
  return (
    <>
      <SettingsRow
        label="Save audio recordings"
        description="Only stored on your machine."
        labelId="voice-record-audio-label"
        rightElement={
          <ToggleSwitch
            data-testid="voice-settings-record-audio"
            checked={checked}
            onCheckedChange={(nextChecked) => {
              setChecked(nextChecked || undefined);
            }}
            aria-labelledby="voice-record-audio-label"
          />
        }
      />
      {checked && <VoiceRecordingsRow />}
    </>
  );
}
function formatPluralLabel(count, singular) {
  return `${count} ${singular}${count === 1 ? "" : "s"}`;
}
function formatRecordingsDescription({ bytes: bytes, count: count }) {
  return bytes === 0
    ? "No recordings"
    : `${formatPluralLabel(count, "call")} \u00b7 ${`${(bytes / 1e6).toFixed(1)} MB`}`;
}
function formatDeletedRecordingsText({ bytes: bytes, count: count }) {
  return `Deleted ${formatPluralLabel(count, "recording")} (${`${(bytes / 1e6).toFixed(1)} MB`})`;
}
function VoiceRecordingsRow() {
  var showNotification = useShowNotification(),
    [recordingsInfo, setRecordingsInfo] = React.useState(null),
    [isOpen, setIsOpen] = React.useState(false),
    refreshRecordings = React.useCallback(async () => {
      setRecordingsInfo(await requestVoiceRecordings("/voice/recordings").catch(() => null));
    }, []);
  React.useEffect(() => {
    refreshRecordings();
  }, [refreshRecordings]);
  var handleDeleteRecordings = async () => {
    setIsOpen(false);
    try {
      let deleteResult = await requestVoiceRecordings("/voice/recordings/delete", {
        method: "POST",
      });
      showNotification({
        tag: "voice-recordings-deleted",
        title: formatDeletedRecordingsText(deleteResult),
      });
    } catch (error) {
      undefined;
      showNotification({
        tag: "error",
        title: `Failed to delete recordings: ${formatErrorMessage(error)}`,
      });
    }
    await refreshRecordings();
  };
  return recordingsInfo ? (
    <>
      <SettingsRow
        data-testid="voice-settings-recordings"
        label="Recordings"
        description={formatRecordingsDescription(recordingsInfo)}
        rightElement={
          <Button
            size="sm"
            variant="secondary"
            disabled={recordingsInfo.bytes === 0}
            data-testid="voice-settings-delete-recordings"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            Delete all
          </Button>
        }
      />
      <Modal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        title="Delete all recordings?"
        className="max-w-md"
      >
        <div data-testid="voice-delete-recordings-modal">
          <p className="leading-relaxed text-secondary-foreground mb-4">{`This deletes ${formatPluralLabel(recordingsInfo.count, "call recording")} (${`${(recordingsInfo.bytes / 1e6).toFixed(1)} MB`}) from your machine. You can't undo this.`}</p>
          <div className="flex justify-end gap-3">
            <Button
              size="md"
              variant="secondary"
              data-autofocus="true"
              data-testid="voice-delete-recordings-cancel"
              onClick={() => {
                setIsOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              size="md"
              variant="destructive"
              data-testid="voice-delete-recordings-confirm"
              onClick={() => {
                handleDeleteRecordings();
              }}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </>
  ) : null;
}
function VoiceVolumeSettingsRow() {
  var settingsState = useSettingsState(),
    isGoogleInternal =
      React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true,
    value2 = usePrefValue("voiceVolume") ?? 100,
    saveVoiceVolume = React.useCallback(
      (volume) => {
        settingsState.setPrefValue("voiceVolume", volume);
      },
      [settingsState]
    ),
    {
      value: value,
      setValue: setValue,
      save: save,
      onFocus: onFocus,
      onBlur: onBlur,
    } = useDebouncedInputSave(String(value2), saveVoiceVolume);
  value2 = Number(value);
  return (
    <SettingsRow
      label="Volume"
      description={
        isGoogleInternal ? "How loud Jetski's voice is." : "How loud Antigravity's voice is."
      }
      rightElement={
        <div className="flex items-center gap-3">
          <input
            aria-label="Voice volume"
            type="range"
            min="0"
            max="100"
            value={value2}
            onChange={(event) => {
              setValue(event.target.value);
              save(Number(event.target.value));
              __S.aA = Number(event.target.value) / 100;
              syncVoiceChimeVolume();
              voiceAudioPlayer?.setVolume(voiceSessionSnapshot.agentMuted ? 0 : __S.aA);
            }}
            onFocus={onFocus}
            onBlur={onBlur}
            className={
              "appearance-none cursor-pointer max-w-[120px] h-1.5 rounded-full outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
            }
            style={{
              background: `linear-gradient(to right, var(--primary) ${value2}%, var(--secondary) ${value2}%)`,
            }}
          />
          <span className="text-sm w-8 font-medium">{value2}%</span>
        </div>
      }
    />
  );
}
function getVoiceTransportSnapshot() {
  return false;
}
function resolveSecurityPresetV1(sandboxMode, autoExecutionPolicy, fileAccessPolicy, presetKeys) {
  if (
    sandboxMode === undefined &&
    autoExecutionPolicy === codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED &&
    fileAccessPolicy === codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
  )
    return "use_global";
  for (let presetKey of presetKeys)
    if (
      (presetKeys = SECURITY_PRESETS_V1[presetKey]) &&
      presetKeys.sandboxMode === sandboxMode &&
      presetKeys.terminal === autoExecutionPolicy &&
      presetKeys.fileAccess === fileAccessPolicy
    )
      return presetKey;
  return "custom";
}
function securityPresetV1(settings) {
  return (
    resolveSecurityPresetV1(
      settings?.sandboxMode,
      settings?.autoExecutionPolicy ?? codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED,
      settings?.fileAccessPolicy ?? codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED,
      []
    ) !== "use_global"
  );
}
export function hasSecurityPresetV1Override(settings) {
  return securityPresetV1(settings);
}
function createCloudPermissionStore() {
  var cloudGrants = create(codeiumCommonPb.PermissionGrantsConfigSchema, {});
  return {
    snapshot: {
      cloudPreset: "turbo",
      cloudGrants: cloudGrants,
      cloudGrantsLoaded: false,
    },
    confirmedPreset: "turbo",
    confirmedGrants: cloudGrants,
    fetchedAtMs: 0,
    presetWriteSeq: 0,
    grantsWriteSeq: 0,
    presetWritesInFlight: 0,
    grantsWritesInFlight: 0,
    listeners: new Set(),
  };
}
function updatePermissionStoreSnapshot(store, patch) {
  store.snapshot = {
    ...store.snapshot,
    ...patch,
  };
  for (let listener of store.listeners) listener();
}
function fetchCloudPermissionSettings(store, getPermissionSettings, onError) {
  if (!(store.inFlight || Date.now() - store.fetchedAtMs < 2e3)) {
    var presetWriteSeq = store.presetWriteSeq,
      grantsWriteSeq = store.grantsWriteSeq,
      hadPresetWritesInFlight = store.presetWritesInFlight > 0,
      hadGrantsWritesInFlight = store.grantsWritesInFlight > 0;
    store.inFlight = getPermissionSettings()
      .then((result) => {
        store.fetchedAtMs = Date.now();
        var isPresetStale = hadPresetWritesInFlight || store.presetWriteSeq !== presetWriteSeq,
          isGrantsStale = hadGrantsWritesInFlight || store.grantsWriteSeq !== grantsWriteSeq;
        if (!isPresetStale) {
          a: switch (result.globalPreset) {
            case codeiumCommonPb.AgentPermissionPreset.REQUEST_REVIEW:
              var confirmedPreset = "request_review";
              break a;
            case codeiumCommonPb.AgentPermissionPreset.DEFAULT:
            case codeiumCommonPb.AgentPermissionPreset.VETTED:
            case codeiumCommonPb.AgentPermissionPreset.AUTO:
              confirmedPreset = "default";
              break a;
            default:
              confirmedPreset = "turbo";
          }
          store.confirmedPreset = confirmedPreset;
        }
        if (!isGrantsStale) {
          store.confirmedGrants =
            result.globalGrants ?? create(codeiumCommonPb.PermissionGrantsConfigSchema, {});
        }
        updatePermissionStoreSnapshot(store, {
          cloudPreset: isPresetStale ? store.snapshot.cloudPreset : store.confirmedPreset,
          cloudGrants: isGrantsStale ? store.snapshot.cloudGrants : store.confirmedGrants,
          cloudGrantsLoaded: true,
        });
      })
      .catch(onError)
      .finally(() => {
        store.inFlight = undefined;
      });
  }
}
export function useCloudPermissionSettings(enabled) {
  var {
      getPermissionSettings: getPermissionSettings,
      updatePermissionSettings: updatePermissionSettings,
    } = useAgentServiceContext(),
    recordError = useRecordError(),
    showNotification = useShowNotification(),
    [fallbackStore] = React.useState(createCloudPermissionStore),
    store = React.useMemo(() => {
      if (getPermissionSettings) {
        var resolvedStore = cloudPermissionStores.get(getPermissionSettings);
        if (!resolvedStore) {
          resolvedStore = createCloudPermissionStore();
          cloudPermissionStores.set(getPermissionSettings, resolvedStore);
        }
      } else resolvedStore = fallbackStore;
      return resolvedStore;
    }, [getPermissionSettings, fallbackStore]),
    selectCloudPreset = React.useCallback(
      (listener) => {
        store.listeners.add(listener);
        return () => {
          store.listeners.delete(listener);
        };
      },
      [store]
    ),
    updateCloudGrants = React.useCallback(() => store.snapshot, [store]),
    {
      cloudPreset: cloudPreset,
      cloudGrants: cloudGrants,
      cloudGrantsLoaded: cloudGrantsLoaded,
    } = React.useSyncExternalStore(selectCloudPreset, updateCloudGrants),
    windowFocused = useWindowFocused();
  React.useEffect(() => {
    if (enabled && getPermissionSettings) {
      if (!(!windowFocused && store.fetchedAtMs > 0)) {
        fetchCloudPermissionSettings(store, getPermissionSettings, (fetchError) => {
          recordError(uiErrorIds.USER_SETTINGS_FETCH_FAILED, fetchError);
        });
      }
    }
  }, [enabled, store, getPermissionSettings, windowFocused, recordError]);
  selectCloudPreset = React.useCallback(
    (cloudPreset) => {
      var presetWriteSeq = ++store.presetWriteSeq;
      updatePermissionStoreSnapshot(store, {
        cloudPreset: cloudPreset,
      });
      if (updatePermissionSettings) {
        store.presetWritesInFlight++;
        updatePermissionSettings({
          preset: toAgentPermissionPresetEnum(cloudPreset),
        })
          .then(() => {
            if (store.presetWriteSeq === presetWriteSeq) {
              store.confirmedPreset = cloudPreset;
            }
          })
          .catch((error) => {
            if (store.presetWriteSeq === presetWriteSeq) {
              updatePermissionStoreSnapshot(store, {
                cloudPreset: store.confirmedPreset,
              });
            }
            recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
            showNotification({
              title: `Failed to save cloud permission settings: ${formatErrorMessage(error)}`,
              tag: "cloud-permissions-preset-save-error",
            });
          })
          .finally(() => {
            store.presetWritesInFlight--;
          });
      }
    },
    [showNotification, store, recordError, updatePermissionSettings]
  );
  updateCloudGrants = React.useCallback(
    (cloudGrants) => {
      if (store.snapshot.cloudGrantsLoaded) {
        var grantsWriteSeq = ++store.grantsWriteSeq;
        updatePermissionStoreSnapshot(store, {
          cloudGrants: cloudGrants,
        });
        if (updatePermissionSettings) {
          store.grantsWritesInFlight++;
          updatePermissionSettings({
            grants: cloudGrants,
          })
            .then(() => {
              if (store.grantsWriteSeq === grantsWriteSeq) {
                store.confirmedGrants = cloudGrants;
              }
            })
            .catch((error) => {
              if (store.grantsWriteSeq === grantsWriteSeq) {
                updatePermissionStoreSnapshot(store, {
                  cloudGrants: store.confirmedGrants,
                });
              }
              recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
              showNotification({
                title: `Failed to save cloud permission settings: ${formatErrorMessage(error)}`,
                tag: "cloud-permissions-grants-save-error",
              });
            })
            .finally(() => {
              store.grantsWritesInFlight--;
            });
        }
      }
    },
    [showNotification, store, recordError, updatePermissionSettings]
  );
  return {
    cloudPreset: cloudPreset,
    cloudGrants: cloudGrants,
    cloudGrantsLoaded: cloudGrantsLoaded,
    selectCloudPreset: selectCloudPreset,
    updateCloudGrants: updateCloudGrants,
  };
}
function useOsSecurityConfig() {
  var osType = React.useMemo(() => getOsName(), []),
    osConfig = React.useMemo(() => OS_SECURITY_PRESETS[osType], [osType]),
    osTypeGroup = React.useMemo(
      () => (osType === "macos" || osType === "linux" ? "macos_linux" : "windows"),
      [osType]
    );
  return {
    osType: osType,
    osConfig: osConfig,
    osTypeGroup: osTypeGroup,
  };
}
export function findSidecarEntry(entries, urlOrPath) {
  return urlOrPath.startsWith("sidecar/")
    ? entries.find((item) => `sidecar/${item.sidecarId}:${item.path}` === urlOrPath)
    : entries.find((item) => item.url === urlOrPath);
}
export function getSidecarTabTitle(content, sidecarEntries) {
  if (content.type === "sidecarView" && content.sidecarView) {
    content = content.sidecarView;
    var sidecarId = content.sidecarId,
      path = content.path;
    return sidecarEntries.find((item) => item.sidecarId === sidecarId && item.path === path)?.title;
  }
}
export function useExtensibilitySidecars() {
  var extensibilityFeature = useFeatureManager().get("extensibility"),
    observableState = useObservableState(extensibilityFeature?.showDeclaredPermissions) ?? false,
    observableState2 = useObservableState(extensibilityFeature?.provider),
    observableState3 = useObservableState(extensibilityFeature?.enabled) ?? true;
  extensibilityFeature = useObservableState(extensibilityFeature?.connectionStatusProvider) ?? true;
  return {
    sidecars: React.useMemo(
      () =>
        observableState && observableState2
          ? observableState2.filter((item) => (item.userConfig?.schemaVersion ?? 0) >= 1)
          : EMPTY_EXTENSIBILITY_SIDECARS,
      [observableState, observableState2]
    ),
    loaded:
      !observableState || !observableState3 || extensibilityFeature || !!observableState2?.length,
  };
}
export function useOwningSidecar(projectId) {
  var { sidecars: sidecars } = useExtensibilitySidecars(),
    owningSidecar = React.useMemo(() => {
      if (projectId && sidecars.length)
        return sidecars.find((item) => getSidecarProjectId(item.userConfig) === projectId);
    }, [projectId, sidecars]);
  return {
    owningSidecar: owningSidecar,
    owningSidecarName: owningSidecar?.config?.displayName || owningSidecar?.sidecarId,
  };
}
function useExtensibilitySidecarProjectIds() {
  var { sidecars: sidecars } = useExtensibilitySidecars();
  return React.useMemo(() => {
    var set = new Set();
    for (let sidecar of sidecars) {
      let sidecarProjectId = getSidecarProjectId(sidecar.userConfig);
      if (sidecarProjectId) {
        set.add(sidecarProjectId);
      }
    }
    return set.size ? set : EMPTY_SIDECAR_PROJECT_IDS;
  }, [sidecars]);
}
function useOverridingProjects(setting) {
  var projectManagementService = useProjectManagementService(),
    observableState = useObservableState(projectManagementService.projectsStateProvider),
    extensibilitySidecarProjectIds = useExtensibilitySidecarProjectIds(),
    permissionsV2InEffect = useAdminSettingsPolicy().permissionsV2InEffect ?? false;
  return React.useMemo(() => {
    var overridePredicate = SETTING_OVERRIDE_PREDICATES[setting];
    return (observableState ?? [])
      .map((item) => item.project)
      .filter(
        (item) =>
          !item.isWorkspaceOnly &&
          !item.archived &&
          (!permissionsV2InEffect || extensibilitySidecarProjectIds.has(item.id)) &&
          overridePredicate(item.settings)
      );
  }, [observableState, setting, extensibilitySidecarProjectIds, permissionsV2InEffect]);
}
function getPrivateResourceOwner(resources, resourceIds) {
  if (resources.some((item) => item.isPrivate !== undefined)) {
    resources = new Map(resources.map((item) => [item.resourceId.toLowerCase(), item]));
    for (let resourceId of resourceIds) {
      resourceIds = resources.get(resourceId.toLowerCase());
      if (!resourceIds || resourceIds.isPrivate) return resourceId.split("/")[0];
    }
  }
}
function normalizeProviderType(providerType) {
  return providerType === "drive" || providerType === "gdrive" || providerType.startsWith("drive/")
    ? "gdrive"
    : providerType === "git" || providerType === "github" || providerType.startsWith("github/")
      ? "github"
      : providerType.split("/")[0];
}
function createResourceCallbacks(service, openPluginPage) {
  var listResourceProviders = service.listResourceProviders,
    listAvailableResources = service.listAvailableResources,
    listRemotePlugins = service.listRemotePlugins;
  if (!listResourceProviders || !listAvailableResources || !listRemotePlugins) return {};
  var map = new Map(),
    map2 = new Map(),
    refreshRemotePlugins = async () => {
      let { plugins: plugins } = await listRemotePlugins({
        backend: 2,
      });
      map.clear();
      map2.clear();
      for (let {
        pluginId: pluginId,
        authorizeUri: authorizeUri,
        connectUri: connectUri,
      } of plugins) {
        if (authorizeUri && sanitizeUrl(authorizeUri).toString() === authorizeUri) {
          map.set(pluginId, authorizeUri);
          map2.set(pluginId, connectUri);
        }
      }
    };
  refreshRemotePlugins().catch(() => {});
  return {
    listResourceProviders: async () => {
      let { providers: providers } = await listResourceProviders({
        backend: 2,
      });
      return providers.map(({ type: type, displayName: displayName, iconUrl: iconUrl }) => ({
        type: type,
        displayName: displayName,
        iconUrl: iconUrl,
      }));
    },
    listAvailableResources: async (resourceType) => {
      let { resources: resources } = await listAvailableResources({
        backend: 2,
        type: resourceType === "drive" ? "drive/recent" : resourceType,
      });
      return resources.map((item) => ({
        type: item.type || resourceType,
        resourceId: item.resourceId,
        displayName: item.displayName,
        url: item.url,
        iconUrl: item.iconUrl,
        isPrivate: item.isPrivate,
        ...(item.defaultBranch
          ? {
              defaultBranch: item.defaultBranch,
            }
          : {}),
      }));
    },
    connectResourceProvider: async (providerType) => {
      let pluginId = normalizeProviderType(providerType),
        authorizeUri = map.get(pluginId);
      if (authorizeUri) {
        openPluginPage(pluginId, authorizeUri, map2.get(pluginId));
        await refreshRemotePlugins();
      } else {
        await refreshRemotePlugins();
        var refreshedAuthorizeUri = map.get(pluginId);
        if (!refreshedAuthorizeUri)
          throw Error(`OAuth sign-in URL is not available for provider: ${providerType}`);
        openPluginPage(pluginId, refreshedAuthorizeUri, map2.get(pluginId));
      }
    },
    getResourceProviderOAuthToken: async (type) => {
      let { oauthAccessToken: oauthAccessToken, oauthClientId: oauthClientId } =
        await listAvailableResources({
          backend: 2,
          type: type,
        });
      return {
        accessToken: oauthAccessToken,
        clientId: oauthClientId,
      };
    },
  };
}
function useResourceProviders(listResourceProviders) {
  var [providers, setProviders] = React.useState([]);
  React.useEffect(() => {
    if (listResourceProviders) {
      var cancelled = false;
      (async () => {
        let fetchedProviders = [];
        try {
          fetchedProviders = (await listResourceProviders()) ?? [];
        } catch {}
        if (!cancelled) {
          setProviders(fetchedProviders);
        }
      })();
      return () => {
        cancelled = true;
      };
    }
    setProviders([]);
  }, [listResourceProviders]);
  return providers;
}
export function useResourceCallbacks(enabled = true) {
  var latestRef4 = useLatestRef4(useOpenPluginPage()),
    context = React.useContext(AgentServiceContext),
    listResourceProviders = enabled ? context?.listResourceProviders : undefined,
    listAvailableResources = enabled ? context?.listAvailableResources : undefined,
    listRemotePlugins = enabled ? context?.listRemotePlugins : undefined;
  return React.useMemo(
    () =>
      createResourceCallbacks(
        {
          listResourceProviders: listResourceProviders,
          listAvailableResources: listAvailableResources,
          listRemotePlugins: listRemotePlugins,
        },
        (pluginId, authorizeUri, connectUri) => {
          latestRef4.current(pluginId, authorizeUri, connectUri);
        }
      ),
    [latestRef4, listResourceProviders, listAvailableResources, listRemotePlugins]
  );
}
function normalizePermissionRules(rules) {
  var set = new Set(),
    normalizedRules = [];
  for (let rule of rules ?? []) {
    rules =
      rule.startsWith("unsandboxed(") && rule.endsWith(")") ? `command${rule.slice(11)}` : rule;
    if (!set.has(rules)) {
      set.add(rules);
      normalizedRules.push(rules);
    }
  }
  return normalizedRules;
}
function displayResolver(option) {
  switch (option) {
    case "newWorkspace":
      return "New Workspace";
    case "noProject":
      return "No Project";
    case "lastWorkspace":
      return "Last Workspace";
  }
}
function resolveOptionToDescription(option) {
  switch (option) {
    case "newWorkspace":
      return "Create a new workspace from your first message.";
    case "noProject":
      return "Start without a workspace, for general questions.";
    case "lastWorkspace":
      return "Reuse your last workspace.";
  }
}
function deserializeNewConversationDefault(value) {
  return NEW_CONVERSATION_DEFAULTS.includes(value) ? value : "newWorkspace";
}
function serializeNewConversationDefault(value) {
  return value;
}
export function useNewConversationDefault() {
  return usePersistentState(
    "newConversationDefault",
    serializeNewConversationDefault,
    deserializeNewConversationDefault,
    "newWorkspace"
  );
}
export function getOAuthFlowMode(runtimeEnvironment) {
  runtimeEnvironment = runtimeEnvironment?.host;
  return runtimeEnvironment !== undefined &&
    (matchesRuntimeHost(runtimeHosts.Web, runtimeEnvironment) ||
      matchesRuntimeHost(runtimeHosts.Extension.Cider, runtimeEnvironment))
    ? 2
    : 1;
}
export function useMcpServerStates() {
  var {
      getMcpServerStates: getMcpServerStates,
      refreshMcpServers: refreshMcpServers,
      subscribeToMcpServerStates: subscribeToMcpServerStates,
    } = useAgentServiceContext(),
    recordError = useRecordError(),
    dispatch = useDispatch(),
    queryDeps = React.useMemo(
      () => ({
        getMcpServerStates: getMcpServerStates,
        subscribeToMcpServerStates: subscribeToMcpServerStates,
        recordError: recordError,
      }),
      [getMcpServerStates, subscribeToMcpServerStates, recordError]
    ),
    { data: data } = useGetMcpServerStatesQuery(queryDeps),
    states = data?.states ?? EMPTY_MCP_SERVER_STATES,
    isInitialized = data?.isInitialized ?? false,
    isStreamed = data?.isStreamed ?? !!subscribeToMcpServerStates,
    refresh = React.useCallback(
      async (shallow, serverName) => {
        await refreshMcpServers({
          shallow: shallow,
          serverName: serverName,
        });
        if (!isStreamed) {
          await refreshMcpServerStates(queryDeps, dispatch);
        }
      },
      [refreshMcpServers, isStreamed, queryDeps, dispatch]
    );
  return React.useMemo(
    () => ({
      states: states,
      isInitialized: isInitialized,
      refresh: refresh,
    }),
    [states, isInitialized, refresh]
  );
}
function isValidHookSpec(hookSpec) {
  if (
    !isPlainObject4(hookSpec) ||
    (hookSpec.enabled !== undefined && typeof hookSpec.enabled !== "boolean")
  )
    return false;
  var eventTypes = ["PreToolUse", "PostToolUse", "PreInvocation", "PostInvocation", "Stop"];
  for (let eventType of eventTypes) {
    eventTypes = hookSpec[eventType];
    if (eventTypes !== undefined) {
      if (!Array.isArray(eventTypes)) return false;
      for (let handler of eventTypes) {
        a: if (
          !isPlainObject4(handler) ||
          (handler.matcher !== undefined && typeof handler.matcher !== "string") ||
          !Array.isArray(handler.hooks)
        )
          eventTypes = false;
        else {
          for (let hook of handler.hooks) {
            eventTypes = hook;
            if (
              !isPlainObject4(eventTypes) ||
              typeof eventTypes.command !== "string" ||
              (eventTypes.type !== undefined && typeof eventTypes.type !== "string") ||
              (eventTypes.timeout !== undefined && typeof eventTypes.timeout !== "number")
            ) {
              eventTypes = false;
              break a;
            }
          }
          eventTypes = true;
        }
        if (!eventTypes) return false;
      }
    }
  }
  return true;
}
function isValidHooksConfig(hooksConfig) {
  if (!isPlainObject4(hooksConfig)) return false;
  for (let hookName of Object.keys(hooksConfig))
    if (!isValidHookSpec(hooksConfig[hookName])) return false;
  return true;
}
function mapHookEventHandlers(hookSpec, mapper) {
  var result = {
    ...hookSpec,
  };
  for (let eventType of HOOK_EVENT_TYPES) {
    let handlers = hookSpec[eventType];
    if (handlers) {
      result[eventType] = handlers.map(mapper);
    }
  }
  return result;
}
function assignHookHandlerIds(handler, generateId) {
  return {
    ...handler,
    id: generateId(),
    hooks: handler.hooks.map((hook) => ({
      ...hook,
      id: generateId(),
    })),
  };
}
function hydrateHooksConfigIds(data, generateId) {
  return Object.fromEntries(
    Object.entries(data).map(([hookName, hookSpec]) => [
      hookName,
      mapHookEventHandlers(hookSpec, (handler) => assignHookHandlerIds(handler, generateId)),
    ])
  );
}
function stripHooksConfigIds(hooksConfig) {
  return Object.fromEntries(
    Object.entries(hooksConfig).map(([hookName, hookSpec]) => [
      hookName,
      mapHookEventHandlers(hookSpec, ({ id: id, hooks: hooks, ...handlerRest }) => ({
        ...handlerRest,
        hooks: hooks.map(({ id: id, ...hookRest }) => hookRest),
      })),
    ])
  );
}
function ActionsDropdownMenu({ actions: actions }) {
  var [isOpen, setIsOpen] = React.useState(false),
    ref = React.useRef(null);
  React.useEffect(() => {
    var handleMouseDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        className="p-1 hover:bg-muted rounded transition-colors cursor-pointer"
        title="Options"
      >
        <SymbolIcon name="more_vert" className="w-4 h-4 text-foreground/60" />
      </button>
      {isOpen && (
        <div className="surface-opaque absolute right-0 mt-1 z-10 min-w-[140px] bg-background border border-border rounded-md shadow-lg p-1">
          {actions.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                item.onClick();
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm whitespace-nowrap hover:bg-muted transition-colors text-left cursor-pointer ${item.destructive ? "text-red-500 hover:text-red-600" : "text-foreground/80 hover:text-foreground"}`}
            >
              <SymbolIcon name={item.icon} className="w-3.5 h-3.5" />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function HookCommandCard({ hook: hook, onUpdate: onUpdate, onDelete: onDelete }) {
  var [isEditing, setIsEditing] = React.useState(!hook.command),
    [draftHook, setDraftHook] = React.useState({
      ...hook,
    }),
    [errors, setErrors] = React.useState({});
  return isEditing ? (
    <div className="border border-border p-3 rounded-md shadow-xs space-y-2">
      <div className="flex justify-start gap-4 flex-wrap items-center text-sm">
        <div className="flex items-center gap-1">
          <span className="text-foreground/60">Timeout:</span>
          <input
            type="number"
            value={draftHook.timeout !== undefined ? draftHook.timeout : 30}
            onChange={(event) =>
              setDraftHook({
                ...draftHook,
                timeout: parseInt(event.target.value, 10) || 0,
              })
            }
            className="p-0.5 border rounded w-12 text-sm text-foreground text-center bg-muted"
          />
          <span className="text-foreground/60">s</span>
          {errors.timeout && <span className="text-sm text-red-500 ml-1">{errors.timeout}</span>}
        </div>
      </div>
      <div className="text-sm flex flex-col gap-1">
        <strong className="text-foreground/80">Command:</strong>
        <input
          type="text"
          value={draftHook.command || ""}
          onChange={(event) =>
            setDraftHook({
              ...draftHook,
              command: event.target.value,
            })
          }
          className="p-1 border rounded text-sm flex-grow focus:outline-none focus:ring-1 focus:ring-primary text-foreground bg-muted"
        />
        {errors.command && <span className="text-sm text-red-500">{errors.command}</span>}
      </div>
      <div className="flex gap-2 justify-end">
        <Button
          variant="primary"
          size="xs"
          onClick={() => {
            var validationErrors = {};
            if (!draftHook.command.trim()) {
              validationErrors.command = "Command is required";
            }
            if (
              draftHook.timeout !== undefined &&
              (isNaN(draftHook.timeout) || draftHook.timeout < 0)
            ) {
              validationErrors.timeout = "Must be positive";
            }
            setErrors(validationErrors);
            if (Object.keys(validationErrors).length === 0) {
              onUpdate(draftHook);
              setIsEditing(false);
            }
          }}
        >
          Save
        </Button>
        <Button
          variant="muted"
          size="xs"
          onClick={() => {
            setDraftHook({
              ...hook,
            });
            setErrors({});
            setIsEditing(false);
          }}
        >
          Cancel
        </Button>
      </div>
    </div>
  ) : (
    <div className="border border-border p-3 rounded-md shadow-xs flex justify-between items-start">
      <div className="flex-grow">
        <div className="mb-1">
          <code className="bg-muted/10 p-0.5 rounded text-sm text-foreground/80">
            {hook.command}
          </code>
        </div>
        <div className="flex justify-start gap-4 flex-wrap items-center text-sm text-foreground/60">
          <div>
            <span className="text-foreground/40">Timeout:</span>{" "}
            {hook.timeout !== undefined ? hook.timeout : 30}s
          </div>
        </div>
      </div>
      <ActionsDropdownMenu
        actions={[
          {
            label: "Edit",
            icon: "edit",
            onClick: () => setIsEditing(true),
          },
          {
            label: "Delete",
            icon: "delete",
            onClick: onDelete,
            destructive: true,
          },
        ]}
      />
    </div>
  );
}
function HookConfigCard({
  hookName: hookName,
  hookSpec: hookSpec,
  toggleEnabled: toggleEnabled,
  deleteHook: deleteHook,
  updateMatcher: updateMatcher,
  addEventHandler: addEventHandler,
  addHookToHandler: addHookToHandler,
  deleteHandler: deleteHandler,
  updateHookObject: updateHookObject,
  deleteHookCard: deleteHookCard,
}) {
  var [activeEventType, setActiveEventType] = React.useState("PreToolUse"),
    [isAddingHandler, setIsAddingHandler] = React.useState(false),
    [matcher, setMatcher] = React.useState("*"),
    [command, setCommand] = React.useState(""),
    [timeout, setTimeout2] = React.useState(30),
    id = React.useId(),
    handleClick = () => {
      if (command.trim()) {
        addEventHandler(hookName, activeEventType, {
          matcher: matcher,
          hooks: [
            {
              type: "command",
              command: command,
              timeout: timeout,
            },
          ],
        });
        setMatcher("*");
        setCommand("");
        setTimeout2(30);
        setIsAddingHandler(false);
      } else {
        alert("Command is required");
      }
    },
    hasHandlers = hookSpec[activeEventType] && hookSpec[activeEventType].length > 0;
  return (
    <div className="border border-border p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-center">
        <h3 id={id} className="text-lg font-semibold text-foreground">
          {hookName}
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-foreground/60">
            <ToggleSwitch
              checked={hookSpec.enabled !== false}
              onCheckedChange={() => toggleEnabled(hookName)}
              aria-labelledby={id}
            />
          </div>
          <ActionsDropdownMenu
            actions={[
              {
                label: "Delete Hook",
                icon: "delete",
                onClick: () => deleteHook(hookName),
                destructive: true,
              },
            ]}
          />
        </div>
      </div>
      <div className="inline-flex h-10 items-center justify-center rounded-md bg-muted/10 p-1 text-foreground/60 mt-4 w-full">
        {HOOK_EVENT_TYPES.map((item) => {
          var hookCount = (hookSpec[item] || []).reduce(
              (acc, item) => acc + (item.hooks ? item.hooks.length : 0),
              0
            ),
            isActive = activeEventType === item;
          return (
            <button
              key={item}
              onClick={() => {
                setActiveEventType(item);
              }}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 font-medium transition-all cursor-pointer flex-1 ${isActive ? "bg-background text-foreground shadow-sm" : "hover:text-foreground"}`}
            >
              <span>{HOOK_EVENT_LABELS[item]}</span>
              {hookCount > 0 && (
                <span
                  className={`ml-1.5 inline-flex items-center justify-center w-5 h-5 text-sm font-bold rounded-full ${isActive ? "bg-primary text-primary-foreground" : "bg-muted/20 text-foreground/60"}`}
                >
                  {hookCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="text-sm text-foreground/60 mt-2 px-1">
        {HOOK_EVENT_DESCRIPTIONS[activeEventType]}
      </div>
      <div className="mt-4">
        {hasHandlers ? (
          <div className="space-y-4">
            {hookSpec[activeEventType].map((item, index) => {
              var matcherPreset = HOOK_MATCHER_PRESETS.find(
                (item2) => item2.value === (item.matcher || "*")
              );
              return (
                <div key={item.id} className="bg-muted/5 border border-border p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-sm text-foreground/40">Handler #{index + 1}</div>
                    <ActionsDropdownMenu
                      actions={[
                        {
                          label: "Add Hook Card",
                          icon: "add",
                          onClick: () => addHookToHandler(hookName, activeEventType, index),
                        },
                        {
                          label: "Delete Handler",
                          icon: "delete",
                          onClick: () => deleteHandler(hookName, activeEventType, index),
                          destructive: true,
                        },
                      ]}
                    />
                  </div>
                  <div className="mb-3 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <strong className="text-foreground/80 font-medium">Matcher:</strong>
                      <select
                        value={item.matcher || "*"}
                        onChange={(event) =>
                          updateMatcher(hookName, activeEventType, index, event.target.value)
                        }
                        className="p-1 border rounded-md bg-muted text-foreground"
                      >
                        {HOOK_MATCHER_PRESETS.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {matcherPreset && (
                      <div className="text-sm text-foreground/60">{matcherPreset.description}</div>
                    )}
                  </div>
                  <div className="space-y-2">
                    {item.hooks.map((hook, index2) => (
                      <HookCommandCard
                        key={hook.id}
                        hook={hook}
                        onUpdate={(updatedHook) =>
                          updateHookObject(hookName, activeEventType, index, index2, updatedHook)
                        }
                        onDelete={() => deleteHookCard(hookName, activeEventType, index, index2)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : isAddingHandler ? null : (
          <div className="text-foreground/60 p-4 border border-dashed border-border rounded-lg flex justify-between items-center gap-3">
            <span>
              {"No handlers configured for "}
              {HOOK_EVENT_LABELS[activeEventType]}.
            </span>
            <Button
              variant="secondary"
              size="xs"
              onClick={() => {
                setIsAddingHandler(true);
              }}
            >
              Add Handler
            </Button>
          </div>
        )}
        {isAddingHandler && (
          <div className="mt-4 border border-dashed border-border p-4 rounded-lg">
            <h4 className="font-semibold mb-3 text-foreground/80">
              {"Add New Handler to "}
              {HOOK_EVENT_LABELS[activeEventType]}
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex gap-2 items-center">
                  <label className="w-16 font-medium text-foreground/60">Matcher:</label>
                  <select
                    value={matcher}
                    onChange={(event) => setMatcher(event.target.value)}
                    className="p-1.5 border rounded-md text-foreground bg-muted"
                  >
                    {HOOK_MATCHER_PRESETS.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-sm text-foreground/40 ml-18">
                  {HOOK_MATCHER_PRESETS.find((item) => item.value === matcher)?.description}
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <label className="w-16 font-medium text-foreground/60">Command:</label>
                <input
                  type="text"
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  placeholder="./script.sh"
                  className="p-1.5 border rounded-md flex-grow focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-muted"
                />
              </div>
              <div className="flex gap-6 items-center flex-wrap">
                <div className="flex gap-2 items-center">
                  <label className="font-normal text-foreground/60">Timeout:</label>
                  <input
                    type="number"
                    value={timeout}
                    onChange={(event) => setTimeout2(parseInt(event.target.value, 10) || 0)}
                    className="p-1.5 border rounded-md w-16 text-foreground text-center bg-muted"
                  />
                  <span className="text-foreground/60">s</span>
                </div>
              </div>
              <div className="flex gap-2 mt-2 justify-end">
                <Button variant="primary" size="xs" onClick={handleClick}>
                  Add Handler
                </Button>
                <Button
                  variant="muted"
                  size="xs"
                  onClick={() => {
                    setIsAddingHandler(false);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
        {hasHandlers && !isAddingHandler && (
          <Button
            variant="secondary"
            size="xs"
            onClick={() => {
              setIsAddingHandler(true);
            }}
            className="mt-4"
          >
            Add Handler
          </Button>
        )}
      </div>
    </div>
  );
}
function getVisibleHostScreen(a, settings, screen) {
  return settings.isScreenVisible(screen) ? a.hostScreens?.[screen] : undefined;
}
function JetskiChatSettingsScreen() {
  var JetskiChatScreen = useBuildBindings()?.internalModalsOnboarding?.JetskiChatScreen;
  return JetskiChatScreen ? React.createElement(JetskiChatScreen, null) : null;
}
function HostSettingsScreen({ screen: screen }) {
  screen = getVisibleHostScreen(useSettingsFeature(), useFeatureManager().settings, screen);
  var navigation = useSelector(selectSettingsNavigationTimestamp);
  return screen
    ? React.createElement(screen, {
        navigation: navigation,
      })
    : null;
}
function renderSettingsScreen(screen, isActive = true) {
  if (HOST_SETTINGS_SCREENS.includes(screen)) return <HostSettingsScreen screen={screen} />;
  switch (screen) {
    case "Account":
      return <AccountSettingsPage isActive={isActive} />;
    case "General":
      return <GeneralSettingsPage isActive />;
    case "Appearance":
      return <AppearanceSettingsPage />;
    case "Notifications":
      return <NotificationsSettingsPage />;
    case "Customizations":
      return <CustomizationsSettingsPage />;
    case "Browser":
      return <BrowserSettingsPage />;
    case "Bypass":
      return <BypassSettingsPage />;
    case "App":
      return <ApplicationSettingsPage />;
    case "Shortcuts":
      return <ShortcutsSettingsScreen />;
    case "Models":
      return <ModelsSettingsPage isActive />;
    case "Developer":
      return <DeveloperSettingsPage />;
    case "Running":
      return <RunningItemsSettingsScreen />;
    case "Jetski Chat":
      return <JetskiChatSettingsScreen />;
    case "Provide Feedback":
      return <ProvideFeedbackSettingsScreen />;
    default:
      return null;
  }
}
function CompactSettingsNavItem({ text: text, label: label, onClick: onClick }) {
  return (
    <button
      type="button"
      data-testid={`settings-nav-item-${text}`}
      className={joinClassNames(
        "flex items-center gap-1.5 group mx-1 px-3 py-2.5 rounded-lg cursor-pointer",
        "border-none bg-transparent text-left outline-none transition-colors",
        "hover:bg-sidebar-muted"
      )}
      onClick={onClick}
    >
      <span className="flex-1 truncate text-foreground select-none">{label ?? text}</span>
      <SymbolIcon name="chevron_right" size={20} className="text-muted-foreground" />
    </button>
  );
}
function CompactSettingsNavHeader({ text: text }) {
  return (
    <div className="px-4 pt-3 pb-1">
      <h2 className="m-0 text-sm font-medium text-muted-foreground select-none">{text}</h2>
    </div>
  );
}
function SlidingPanelBackHeader2({ onBack: onBack }) {
  return (
    <div className="sticky top-0 z-10 flex items-center border-b border-border bg-background px-1 py-1">
      <Button type="button" variant="ghost" size="md" aria-label="Back" onClick={onBack}>
        <SymbolIcon name="chevron_left" size={20} />
        Back
      </Button>
    </div>
  );
}
function useSettingsBreadcrumb() {
  var selector = useSelector(selectActiveSettingsScreen),
    selector2 = useSelector(selectSettingsWorkspaceUri),
    projectId = useSelector(selectSettingsContextProjectId),
    selector3 = useSelector(selectSettingsProjectId);
  projectId = selector3 || projectId;
  var sidebarProjectLabel = useSidebarProjectLabel(projectId ? projectId : undefined) ?? "Project";
  return selector2
    ? ["Workspaces", getWorkspaceDisplayName(selector2)]
    : projectId && projectId !== "outside-of-project"
      ? ["Projects", sidebarProjectLabel]
      : selector3 === "outside-of-project"
        ? ["Not in Project", "Conversations"]
        : ["Settings", getSettingsScreenLabel(selector)];
}
function extractMcpVariables(variables, variables2) {
  variables = (variables.variables ?? []).map((item) => ({
    name: item.name,
    title: item.title || item.name,
    description: item.description || undefined,
    link: item.link || undefined,
  }));
  var initialValues = {};
  if (variables2)
    for (let variable of variables) {
      if (variables2[variable.name] !== undefined)
        initialValues[variable.name] = variables2[variable.name];
    }
  return {
    variables: variables,
    initialValues: initialValues,
  };
}
export function getPluginMcpVariableSpecs(plugin) {
  var specs = [],
    mcpUserConfig = plugin.userConfig?.mcp;
  for (let serverSpec of plugin.mcpServers ?? []) {
    let { variables: variables, initialValues: initialValues } = extractMcpVariables(
      serverSpec,
      mcpUserConfig?.[serverSpec.serverName]?.variables
    );
    if (variables.length > 0) {
      specs.push({
        serverName: serverSpec.serverName,
        variables: variables,
        initialValues: Object.keys(initialValues).length > 0 ? initialValues : undefined,
      });
    }
  }
  return specs;
}
export function hasMissingMcpVariables(spec) {
  return spec.variables.some((variable) => !spec.initialValues?.[variable.name]?.trim());
}
export function createPluginMcpVarsRequest(pluginName, serverName, variables) {
  return create(JetboxWriteStateRequestSchema, {
    userConfig: create(UserConfigSchema, {
      plugins: {
        [pluginName]: create(PluginUserConfigSchema, {
          mcp: {
            [serverName]: create(PluginMcpUserConfigSchema, {
              variables: variables,
            }),
          },
        }),
      },
    }),
  });
}
export function usesHeaderVariableAuth(spec) {
  return !spec || spec.pluginAuthProvider || (spec.variables?.length ?? 0) === 0
    ? false
    : Object.keys(spec.headers ?? {}).some((item) => item.toLowerCase() === "authorization");
}
export function isOAuthMcpServerSpec(spec) {
  return (
    !!spec?.serverUrl &&
    !spec.pluginAuthProvider &&
    spec.authProviderType !== cortexPb.McpAuthProviderType.GOOGLE_CREDENTIALS &&
    !usesHeaderVariableAuth(spec)
  );
}
function filterPluginMcpStates(states, name) {
  return name ? states.filter((item) => item.spec?.pluginName === name) : [];
}
function filterStandaloneMcpStates(states) {
  return states.filter((item) => !!item.spec && !item.spec.pluginName);
}
export function needsMcpServerAuth(serverState) {
  return (
    !!serverState.authUrl && !serverState.hasAuthToken && !usesHeaderVariableAuth(serverState.spec)
  );
}
export function excludeMcpServersNeedingAuth(serverStates) {
  return serverStates.filter((item) => !needsMcpServerAuth(item));
}
export function filterMissingMcpSpecs(specs, serverStates) {
  var set = new Set(
    serverStates.map((item) => item.spec?.serverName).filter((item) => item !== undefined)
  );
  return (specs ?? []).filter((item) => !set.has(item.serverName));
}
function requiresMcpServerAuth(spec) {
  return isOAuthMcpServerSpec(spec) || !!spec?.pluginAuthProvider;
}
export function getPluginReadyStatus(plugin, serverStates, serversNeedingSetup) {
  if (!plugin || plugin.disabled) return "ready";
  if (plugin.authRequired && !plugin.isAuthenticated) return "signInRequired";
  serverStates = filterPluginMcpStates(serverStates, plugin.name);
  if (
    serverStates.some(
      (item) =>
        !serversNeedingSetup?.has(item.spec?.serverName ?? "") &&
        (needsMcpServerAuth(item) || item.needsPluginSignIn)
    )
  )
    return "signInRequired";
  plugin = (plugin.mcpServers ?? []).filter(requiresMcpServerAuth);
  return filterMissingMcpSpecs(plugin, serverStates).length > 0 ||
    serverStates.some(
      (item) =>
        requiresMcpServerAuth(item.spec) &&
        item.status === cortexPb.McpServerStatus.PENDING &&
        !item.authUrl
    )
    ? "starting"
    : "ready";
}
export function getPluginHealth(plugin, serverStates, needsSignIn = false, failedServerCount) {
  if (plugin && !plugin.disabled && !plugin.forceDisabled) {
    var pluginServerStates = filterPluginMcpStates(serverStates, plugin.name),
      serversNeedingSetup =
        failedServerCount ??
        new Set(
          getPluginMcpVariableSpecs(plugin)
            .filter(hasMissingMcpVariables)
            .map((item) => item.serverName)
        );
    failedServerCount = pluginServerStates.filter(
      (item) =>
        item.status === cortexPb.McpServerStatus.ERROR &&
        !needsMcpServerAuth(item) &&
        !item.needsPluginSignIn &&
        !serversNeedingSetup.has(item.spec?.serverName ?? "")
    ).length;
    serverStates = getPluginReadyStatus(plugin, serverStates, serversNeedingSetup);
    return {
      health:
        needsSignIn || serverStates === "signInRequired"
          ? "signInRequired"
          : failedServerCount > 0
            ? "error"
            : serversNeedingSetup.size > 0
              ? "setupRequired"
              : serverStates === "starting" ||
                  pluginServerStates.some(
                    (item) => item.status === cortexPb.McpServerStatus.PENDING
                  ) ||
                  filterMissingMcpSpecs(plugin.mcpServers, pluginServerStates).length > 0
                ? "starting"
                : "ready",
      failedServerCount: failedServerCount,
    };
  }
}
export function useMcpServerRows(options) {
  var { states: states, isInitialized: isInitialized, refresh: refresh } = useMcpServerStates(),
    hasPluginFilter = options !== undefined,
    pluginName = options?.pluginName ?? "";
  return {
    rows: React.useMemo(
      () =>
        hasPluginFilter
          ? filterPluginMcpStates(states, pluginName)
          : filterStandaloneMcpStates(states),
      [states, hasPluginFilter, pluginName]
    ),
    isInitialized: isInitialized,
    refresh: refresh,
  };
}
export function usePluginsRequiringMcpAuth() {
  var { states: states } = useMcpServerStates();
  return React.useMemo(() => {
    var set = new Set();
    for (let serverState of states) {
      let pluginName = serverState.spec?.pluginName;
      if (pluginName && needsMcpServerAuth(serverState)) {
        set.add(pluginName);
      }
    }
    return set;
  }, [states]);
}
function formatCredentialStorageNote(refreshCount, hasLocalCredentials) {
  var cloudProviders = refreshCount
    .filter((item) => item.keptOnServer)
    .map((item) => item.provider);
  if (cloudProviders.length === 0)
    return "Credentials stay on this machine and are only sent to the domains listed.";
  refreshCount = hasLocalCredentials || refreshCount.some((item) => !item.keptOnServer);
  return [
    `Sign-ins to ${cloudProviders.join(", ")} are kept in the cloud with your account.`,
    ...(refreshCount ? ["Other credentials stay on this machine."] : []),
    "Credentials are only sent to the domains listed.",
  ].join(" ");
}
function omitObjectKey(obj, key) {
  if (!(key in obj)) return obj;
  obj = {
    ...obj,
  };
  delete obj[key];
  return obj;
}
function formatPluginProviderKey(provider) {
  return `${provider.plugin}/${provider.provider}`;
}
function getPluginProviderAccounts(provider) {
  if (provider.accounts.length > 0) {
    let hasDefault = provider.accounts.some((account) => account.isDefault);
    return provider.accounts.map((account, index) => ({
      accountId: account.accountId,
      alias: account.alias,
      identity: account.identity,
      label: account.label,
      needsAuth: account.needsAuth,
      isDefault: hasDefault ? account.isDefault : index === 0,
    }));
  }
  return provider.connected
    ? [
        {
          accountId: "",
          alias: provider.identity || "default",
          identity: provider.identity,
          label: "",
          needsAuth: provider.needsAuth,
          isDefault: true,
        },
      ]
    : [];
}
export function needsPluginProviderAuth(provider) {
  var pluginProviderAccounts = getPluginProviderAccounts(provider);
  return pluginProviderAccounts.length === 0
    ? !provider.optional
    : pluginProviderAccounts.some((item) => item.needsAuth);
}
function buildPluginAccountsMap(providers, plugin) {
  var map = new Map();
  for (let provider of providers) {
    if (provider.plugin !== plugin) continue;
    providers = getPluginProviderAccounts(provider);
    if (providers.length !== 0) {
      map.set(
        provider.provider,
        providers.map((item) => ({
          accountId: item.accountId,
          label: item.identity || item.alias,
          isDefault: item.isDefault,
        }))
      );
    }
  }
  return map;
}
export function isEnabledOAuthMcpServer(serverState) {
  return (
    isOAuthMcpServerSpec(serverState.spec) &&
    serverState.status !== cortexPb.McpServerStatus.DISABLED_BY_ADMIN
  );
}
function getUrlHostname3(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}
function getProviderMcpServerNames(mcpServers, provider) {
  return mcpServers
    .filter((item) => item.pluginAuthProvider === provider)
    .map((item) => item.originalServerName || item.serverName);
}
function formatAuthUsageTargets(cliTargets, mcpTargets) {
  return [
    ...cliTargets.map((item) => `${item} (CLI)`),
    ...mcpTargets.map((item) => `${item} (MCP)`),
  ].join(", ");
}
function toMcpOAuthServerRow(serverState) {
  var spec = serverState.spec,
    hasAuthToken = serverState.hasAuthToken,
    signInRequired = !!serverState.authUrl && !hasAuthToken,
    scopes = [];
  if (signInRequired)
    try {
      scopes = (new URL(serverState.authUrl).searchParams.get("scope") ?? "")
        .split(" ")
        .filter(Boolean);
    } catch {}
  return {
    serverName: spec?.serverName ?? "",
    displayName: spec?.originalServerName || spec?.serverName || "",
    domain: getUrlHostname3(spec?.serverUrl ?? ""),
    scopes: scopes,
    connected: hasAuthToken,
    signInRequired: signInRequired,
    checking:
      !hasAuthToken &&
      !serverState.authUrl &&
      serverState.status === cortexPb.McpServerStatus.PENDING,
    pluginDisabled: false,
    error:
      serverState.status !== cortexPb.McpServerStatus.ERROR || signInRequired
        ? ""
        : serverState.error,
  };
}
export function PluginAccountsSection({
  pluginDir: plugin,
  pluginEnabled = true,
  shown = true,
  refreshCount = 0,
  hasMcpServers = false,
  pluginName: pluginName,
  mcpServers: mcpServers,
  autoSignIn = false,
  onAutoSignInSettled: onAutoSignInSettled,
  onStatusChange: onStatusChange,
  onAuthChange: onAuthChange,
}) {
  var {
      listPluginAuthProviders: listPluginAuthProviders,
      signInPluginAuthProvider: signInPluginAuthProvider,
      signOutPluginAuthProvider: signOutPluginAuthProvider,
      startPluginAuthSignIn: startPluginAuthSignIn,
      setDefaultPluginAuthAccount: setDefaultPluginAuthAccount,
      setPluginAuthAccountLabel: setPluginAuthAccountLabel,
    } = useAgentServiceContext(),
    { runtimeEnvironment: runtimeEnvironment } = useFeatureManager(),
    { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
    enabled = useFeatureManager().get("mcpPluginAuth")?.enabled ?? false,
    { rows: rows, refresh: refresh } = useMcpServerRows({
      pluginName: pluginName,
    }),
    [providersState, setProvidersState] = React.useState({
      request: 0,
      providers: [],
    }),
    providers = providersState.providers,
    [errorMessage, onError] = React.useState(null),
    [busyKey, setBusyKey] = React.useState(null),
    [signingOutKey, setSigningOutKey] = React.useState(null),
    [pendingSignIns, setPendingSignIns] = React.useState({}),
    [authInputs, setAuthInputs] = React.useState({}),
    [addingAccount, setAddingAccount] = React.useState({}),
    [labelDrafts, setLabelDrafts] = React.useState({}),
    clearLabelDraft = React.useCallback((providerKey, accountId) => {
      setLabelDrafts((prev) => {
        var { [`${providerKey}#${accountId}`]: removed, ...rest } = prev;
        return rest;
      });
    }, []),
    [authCodePrompts, setAuthCodePrompts] = React.useState({}),
    [pendingMcpSignIns, setPendingMcpSignIns] = React.useState({}),
    {
      handleStartSignIn: handleStartSignIn,
      handleSubmitAuthCode: handleSubmitAuthCode,
      handleDisconnect: handleDisconnect,
    } = useMcpOAuthHandlers({
      onRefresh: refresh,
      onError: onError,
    });
  pluginName = React.useMemo(() => {
    if (!enabled) return [];
    var liveRows = (mcpServers?.live ?? true) ? rows : [],
      specStatus = mcpServers?.specStatus ?? "starting",
      missingRows = filterMissingMcpSpecs(mcpServers?.specs, liveRows)
        .filter(isOAuthMcpServerSpec)
        .map((item) =>
          specStatus !== "starting" && specStatus !== "disabled"
            ? null
            : {
                serverName: item.serverName,
                displayName: item.originalServerName || item.serverName,
                domain: getUrlHostname3(item.serverUrl),
                scopes: [],
                connected: false,
                signInRequired: false,
                checking: specStatus === "starting",
                pluginDisabled: specStatus === "disabled",
                error: "",
              }
        )
        .filter((item) => item !== null);
    return [...liveRows.filter(isEnabledOAuthMcpServer).map(toMcpOAuthServerRow), ...missingRows];
  }, [rows, enabled, mcpServers]);
  var authUrlsByServer = React.useMemo(
      () => new Map(rows.map((item) => [item.spec?.serverName ?? "", item.authUrl])),
      [rows]
    ),
    ref = React.useRef(0),
    currentRef = React.useRef(0),
    commitProviders = React.useCallback((request, providers) => {
      if (!(request <= currentRef.current)) {
        currentRef.current = request;
        setProvidersState({
          request: request,
          providers: providers,
        });
      }
    }, []),
    ref2 = React.useRef(false),
    ref3 = React.useRef(0),
    buildListRequest = React.useCallback(
      (current) => {
        if (!ref2.current)
          return {
            plugin: plugin,
          };
        ref3.current = current;
        return {
          plugin: plugin,
          syncRemoteSignIns: true,
        };
      },
      [plugin]
    ),
    clearSyncIfLatest = React.useCallback((requestId) => {
      if (requestId === ref3.current) {
        ref2.current = false;
      }
    }, []),
    refreshProviders = React.useCallback(async () => {
      if (listPluginAuthProviders) {
        var requestId = ++ref.current,
          response = await listPluginAuthProviders(buildListRequest(requestId));
        clearSyncIfLatest(requestId);
        commitProviders(requestId, response.providers);
      }
    }, [listPluginAuthProviders, buildListRequest, clearSyncIfLatest, commitProviders]),
    mcpAuthRowsKey = rows
      .filter((item) => !!item.spec?.pluginAuthProvider)
      .map((item) => `${item.spec?.serverName ?? ""}:${item.status}:${item.error}`)
      .join("\n"),
    pluginStateKey = `${plugin}:${pluginEnabled}`,
    [loadedStateKey, setLoadedStateKey] = React.useState(undefined),
    ref4 = React.useRef(0),
    undefinedRef = React.useRef(undefined);
  React.useEffect(() => {
    if (listPluginAuthProviders) {
      var current = shown ? plugin : undefined;
      if (current !== undefinedRef.current) {
        undefinedRef.current = current;
        if (current !== undefined) {
          ref2.current = true;
        }
      }
      var current2 = ++ref.current;
      ref4.current = current2;
      listPluginAuthProviders(buildListRequest(current2)).then(
        (result) => {
          clearSyncIfLatest(current2);
          commitProviders(current2, result.providers);
          if (current2 === ref4.current) {
            setLoadedStateKey(pluginStateKey);
          }
        },
        (error) => {
          if (current2 === ref4.current) {
            onError(formatErrorMessage(error));
            setLoadedStateKey(pluginStateKey);
          }
        }
      );
    }
  }, [
    listPluginAuthProviders,
    buildListRequest,
    clearSyncIfLatest,
    commitProviders,
    plugin,
    shown,
    mcpAuthRowsKey,
    refreshCount,
    pluginStateKey,
  ]);
  var hasPendingSignIns = Object.keys(pendingSignIns).length > 0;
  React.useEffect(() => {
    if (hasPendingSignIns) {
      var intervalId = setInterval(() => {
        refreshProviders().catch(() => {});
      }, 2e3);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, [hasPendingSignIns, refreshProviders]);
  React.useEffect(() => {
    if (hasPendingSignIns || shown) {
      var syncOnFocus = () => {
          ref2.current = true;
          refreshProviders().catch(() => {});
        },
        handleVisibilityChange = () => {
          if (document.visibilityState === "visible") {
            syncOnFocus();
          }
        };
      window.addEventListener("focus", syncOnFocus);
      document.addEventListener("visibilitychange", handleVisibilityChange);
      return () => {
        window.removeEventListener("focus", syncOnFocus);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    }
  }, [hasPendingSignIns, shown, refreshProviders]);
  var ref5 = React.useRef(onAuthChange);
  ref5.current = onAuthChange;
  var ref6 = React.useRef(false),
    request = providersState.request;
  React.useEffect(() => {
    setPendingSignIns((prev) => {
      var settledKeys = providers
        .filter((item) => {
          var pendingEntry = prev[formatPluginProviderKey(item)];
          return pendingEntry === undefined || request <= pendingEntry.listsThrough
            ? false
            : item.signInPending
              ? pendingEntry.accountId !== "" &&
                getPluginProviderAccounts(item).some(
                  (item) => item.accountId === pendingEntry.accountId && !item.needsAuth
                )
              : true;
        })
        .map(formatPluginProviderKey);
      if (settledKeys.length === 0) return prev;
      var next = {
        ...prev,
      };
      for (let key of settledKeys) delete next[key];
      return next;
    });
  }, [providers, request]);
  React.useEffect(() => {
    if (Object.keys(pendingSignIns).length > 0) {
      ref6.current = true;
    } else {
      if (ref6.current) {
        ref6.current = false;
        ref5.current?.();
      }
    }
  }, [pendingSignIns]);
  var handleStartProviderSignIn = React.useCallback(
      async (provider, request = {}) => {
        if (startPluginAuthSignIn) {
          var providerKey = formatPluginProviderKey(provider);
          setBusyKey(providerKey);
          onError(null);
          try {
            let mode = getOAuthFlowMode(runtimeEnvironment),
              result = await startPluginAuthSignIn({
                plugin: provider.plugin,
                provider: provider.provider,
                accountId: request.accountId,
                addAccount: request.addAccount,
                mode: mode,
              }),
              pendingEntry = {
                url: result.authUrl,
                accountId: result.accountId,
                request: request,
                listsThrough: ref.current,
              };
            if ((result.mode !== 0 ? result.mode : mode) === 2) {
              setPendingSignIns((prev) => omitObjectKey(prev, providerKey));
              setAuthCodePrompts((prev) => ({
                ...prev,
                [providerKey]: pendingEntry,
              }));
            } else {
              setAuthCodePrompts((prev) => omitObjectKey(prev, providerKey));
              currentRef.current = ref.current;
              setPendingSignIns((prev) => ({
                ...prev,
                [providerKey]: pendingEntry,
              }));
            }
            openUrlInSystemBrowser(result.authUrl);
          } catch (error) {
            undefined;
            onError(formatErrorMessage(error));
          } finally {
            setBusyKey(null);
          }
        }
      },
      [startPluginAuthSignIn, runtimeEnvironment, openUrlInSystemBrowser]
    ),
    handleSignInWithSecret = React.useCallback(
      async (provider, secret, options = {}) => {
        if (signInPluginAuthProvider && secret) {
          var providerKey = formatPluginProviderKey(provider);
          setBusyKey(providerKey);
          onError(null);
          try {
            await signInPluginAuthProvider({
              plugin: provider.plugin,
              provider: provider.provider,
              secret: secret,
              accountId: options.accountId,
              addAccount: options.addAccount,
            });
            setAuthInputs((prev) => ({
              ...prev,
              [options.secretKey ?? providerKey]: "",
            }));
            setAddingAccount((prev) => ({
              ...prev,
              [providerKey]: false,
            }));
            setAuthCodePrompts((prev) => {
              prev = {
                ...prev,
              };
              delete prev[providerKey];
              return prev;
            });
            await refreshProviders();
            ref5.current?.();
          } catch (error) {
            undefined;
            onError(formatErrorMessage(error));
          } finally {
            setBusyKey(null);
          }
        }
      },
      [signInPluginAuthProvider, refreshProviders]
    ),
    handleSignOutProvider = React.useCallback(
      async (provider, accountId) => {
        if (signOutPluginAuthProvider) {
          var providerKey = formatPluginProviderKey(provider);
          setBusyKey(providerKey);
          setSigningOutKey(`${providerKey}#${accountId}`);
          onError(null);
          try {
            await signOutPluginAuthProvider({
              plugin: provider.plugin,
              provider: provider.provider,
              accountId: accountId,
            });
            clearLabelDraft(providerKey, accountId);
            await refreshProviders();
            ref5.current?.();
          } catch (error) {
            undefined;
            onError(formatErrorMessage(error));
          } finally {
            setBusyKey(null);
            setSigningOutKey(null);
          }
        }
      },
      [signOutPluginAuthProvider, refreshProviders, clearLabelDraft]
    ),
    handleSetDefaultAccount = React.useCallback(
      async (provider, accountId) => {
        if (setDefaultPluginAuthAccount) {
          setBusyKey(formatPluginProviderKey(provider));
          onError(null);
          try {
            await setDefaultPluginAuthAccount({
              plugin: provider.plugin,
              provider: provider.provider,
              accountId: accountId,
            });
            await refreshProviders();
            ref5.current?.();
          } catch (error) {
            undefined;
            onError(formatErrorMessage(error));
          } finally {
            setBusyKey(null);
          }
        }
      },
      [setDefaultPluginAuthAccount, refreshProviders]
    ),
    handleSetAccountLabel = React.useCallback(
      async (provider, accountId, label) => {
        if (setPluginAuthAccountLabel) {
          var providerKey = formatPluginProviderKey(provider);
          setBusyKey(providerKey);
          onError(null);
          try {
            await setPluginAuthAccountLabel({
              plugin: provider.plugin,
              provider: provider.provider,
              accountId: accountId,
              label: label,
            });
            clearLabelDraft(providerKey, accountId);
            await refreshProviders();
          } catch (error) {
            undefined;
            onError(formatErrorMessage(error));
          } finally {
            setBusyKey(null);
          }
        }
      },
      [setPluginAuthAccountLabel, refreshProviders, clearLabelDraft]
    ),
    handleStartMcpSignIn = React.useCallback(
      async (mcpServerName, options = {}) => {
        let url = authUrlsByServer.get(mcpServerName);
        if (url) {
          var serverKey = `/mcp/${mcpServerName}`;
          onError(null);
          setBusyKey(serverKey);
          try {
            let isBrowserFlow = (await handleStartSignIn(mcpServerName, url, options)) === 1;
            setPendingMcpSignIns((prev) => {
              prev = {
                ...prev,
              };
              if (isBrowserFlow) {
                prev[serverKey] = url;
              } else {
                delete prev[serverKey];
              }
              return prev;
            });
            setAuthCodePrompts((prev) => {
              prev = {
                ...prev,
              };
              if (isBrowserFlow) {
                delete prev[serverKey];
              } else {
                prev[serverKey] = {
                  url: url,
                  accountId: "",
                  request: {},
                  listsThrough: ref.current,
                };
              }
              return prev;
            });
          } finally {
            undefined;
            setBusyKey(null);
          }
        }
      },
      [authUrlsByServer, handleStartSignIn]
    ),
    handleSubmitMcpAuthCode = React.useCallback(
      async (mcpServerName, rawCode) => {
        let trimmedCode = rawCode.trim();
        if (trimmedCode) {
          var serverKey = `/mcp/${mcpServerName}`;
          setBusyKey(serverKey);
          onError(null);
          try {
            if (await handleSubmitAuthCode(mcpServerName, trimmedCode)) {
              setAuthInputs((prev) => ({
                ...prev,
                [serverKey]: "",
              }));
            }
          } finally {
            undefined;
            setBusyKey(null);
          }
        }
      },
      [handleSubmitAuthCode]
    ),
    db = React.useCallback(
      async (mcpServerName) => {
        let serverKey = `/mcp/${mcpServerName}`;
        setBusyKey(serverKey);
        setSigningOutKey(serverKey);
        onError(null);
        try {
          await handleDisconnect(mcpServerName);
          setPendingMcpSignIns((prev) => {
            prev = {
              ...prev,
            };
            delete prev[serverKey];
            return prev;
          });
          setAuthCodePrompts((prev) => {
            prev = {
              ...prev,
            };
            delete prev[serverKey];
            return prev;
          });
        } finally {
          undefined;
          setBusyKey(null);
          setSigningOutKey(null);
        }
      },
      [handleDisconnect]
    );
  refreshCount = providers.filter((item) => item.plugin === plugin);
  var visible = refreshCount.length + pluginName.length > 0 || !!errorMessage,
    needsSignIn =
      refreshCount.some(needsPluginProviderAuth) || pluginName.some((item) => item.signInRequired),
    providerAccounts = React.useMemo(
      () => buildPluginAccountsMap(providers, plugin),
      [providers, plugin]
    );
  React.useEffect(() => {
    onStatusChange?.({
      visible: visible,
      needsSignIn: needsSignIn,
      providerAccounts: providerAccounts,
    });
  }, [onStatusChange, visible, needsSignIn, providerAccounts]);
  var ref7 = React.useRef(false),
    settleAutoSignIn = React.useCallback(
      (didStart) => {
        if (!ref7.current) {
          ref7.current = true;
          onAutoSignInSettled?.(didStart);
        }
      },
      [onAutoSignInSettled]
    );
  React.useEffect(() => {
    if (autoSignIn) {
      ref7.current = false;
    }
  }, [autoSignIn]);
  React.useEffect(() => {
    if (autoSignIn) {
      var timeoutId = setTimeout(() => {
        settleAutoSignIn(false);
      }, 15e3);
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [autoSignIn, settleAutoSignIn]);
  var providersLoaded = !listPluginAuthProviders || loadedStateKey === pluginStateKey,
    providerNeedingAuth = refreshCount.find(needsPluginProviderAuth),
    serverName = pluginName.find((item) => item.signInRequired)?.serverName,
    hasCheckingMcp = pluginName.some((item) => item.checking);
  React.useEffect(() => {
    if (autoSignIn && pluginEnabled && providersLoaded && !ref7.current)
      if (providerNeedingAuth) {
        if (providerNeedingAuth.type === "oauth2") {
          let accountNeedingAuth = getPluginProviderAccounts(providerNeedingAuth).find(
            (item) => item.needsAuth
          );
          handleStartProviderSignIn(
            providerNeedingAuth,
            accountNeedingAuth
              ? {
                  accountId: accountNeedingAuth.accountId,
                }
              : {}
          );
        }
        settleAutoSignIn(true);
      } else if (serverName) {
        handleStartMcpSignIn(serverName);
        settleAutoSignIn(true);
      } else if (!hasCheckingMcp) settleAutoSignIn(false);
  }, [
    autoSignIn,
    pluginEnabled,
    providersLoaded,
    providerNeedingAuth,
    serverName,
    hasCheckingMcp,
    handleStartProviderSignIn,
    handleStartMcpSignIn,
    settleAutoSignIn,
  ]);
  return visible ? (
    <section aria-label="Accounts">
      <p className="text-sm text-muted-foreground">
        {"Services this plugin connects to on your behalf."}{" "}
        {formatCredentialStorageNote(refreshCount, pluginName.length > 0)}
        {hasMcpServers && " If you add multiple accounts, MCP servers use the one marked Default."}
      </p>
      {!pluginEnabled && (
        <p className="mt-1 text-sm text-muted-foreground">
          Enable this plugin to manage its accounts.
        </p>
      )}
      {errorMessage && (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {errorMessage}
        </p>
      )}
      <div className="mt-4 space-y-2">
        {refreshCount.map((item) => {
          var providerKey = formatPluginProviderKey(item),
            disabled = busyKey === providerKey,
            pendingSignIn = pendingSignIns[providerKey],
            authCodePrompt = authCodePrompts[providerKey],
            isOAuth = item.type === "oauth2",
            pluginProviderAccounts = getPluginProviderAccounts(item),
            hasAccounts = pluginProviderAccounts.length > 0;
          return (
            <div key={providerKey} className="rounded-md border border-border/60 p-3 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-foreground">{item.provider}</span>
                    <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                      {PLUGIN_AUTH_TYPE_LABELS[item.type] ?? item.type}
                    </span>
                    {hasAccounts && !pluginProviderAccounts.some((item) => item.needsAuth) && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-green-500">
                        {pluginProviderAccounts.length > 1
                          ? `${pluginProviderAccounts.length} accounts`
                          : "Connected"}
                      </span>
                    )}
                  </div>
                  <PluginAuthUsedForText
                    label={formatAuthUsageTargets(
                      item.clis,
                      enabled
                        ? getProviderMcpServerNames(mcpServers?.specs ?? [], item.provider)
                        : []
                    )}
                  />
                  {item.description && (
                    <p className="mt-1 text-sm text-muted-foreground whitespace-pre-line">
                      {item.description}
                    </p>
                  )}
                  {item.setupInstructions && (
                    <p className="mt-1 text-sm text-muted-foreground whitespace-pre-line">
                      {item.setupInstructions}
                    </p>
                  )}
                  {item.setupUrl && (
                    <p className="mt-1 text-sm">
                      <GetApiKeyLink href={item.setupUrl} />
                    </p>
                  )}
                  <p className="mt-1 truncate text-sm text-muted-foreground">
                    {"Domains: "}
                    {item.domains.join(", ")}
                  </p>
                  {isOAuth && <PluginAuthScopesList scopes={item.scopes} />}
                  {pendingSignIn && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {"Waiting for you to finish signing in\u2026"}{" "}
                      <RestartSignInButton
                        disabled={disabled || !pluginEnabled || !startPluginAuthSignIn}
                        onRestart={() => {
                          handleStartProviderSignIn(item, pendingSignIn.request);
                        }}
                      />
                    </p>
                  )}
                  {item.lastSignInError && !pendingSignIn && !authCodePrompt && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {"Sign-in failed: "}
                      {item.lastSignInError}
                    </p>
                  )}
                  {authCodePrompt && (
                    <AuthCodePrompt
                      disabled={disabled || !pluginEnabled || !startPluginAuthSignIn}
                      onRestart={() => {
                        handleStartProviderSignIn(item, authCodePrompt.request);
                      }}
                    />
                  )}
                </div>
                {authCodePrompt && (
                  <AuthCodeInput
                    label={item.provider}
                    value={authInputs[providerKey] ?? ""}
                    disabled={disabled || !signInPluginAuthProvider}
                    onChange={(value) => {
                      setAuthInputs((prev) => ({
                        ...prev,
                        [providerKey]: value,
                      }));
                    }}
                    onSubmit={() => {
                      handleSignInWithSecret(
                        item,
                        authInputs[providerKey] ?? "",
                        authCodePrompt.accountId
                          ? {
                              accountId: authCodePrompt.accountId,
                            }
                          : {}
                      );
                    }}
                  />
                )}
                {!hasAccounts &&
                  (isOAuth ? (
                    !pendingSignIn &&
                    !authCodePrompt && (
                      <Button
                        size="xs"
                        variant="primary"
                        disabled={disabled || !pluginEnabled || !startPluginAuthSignIn}
                        onClick={() => {
                          handleStartProviderSignIn(item);
                        }}
                      >
                        Sign in
                      </Button>
                    )
                  ) : (
                    <PluginAuthSecretInput
                      providerType={item.type}
                      ariaLabel={`Secret for ${item.provider}`}
                      submitLabel="Sign in"
                      value={authInputs[providerKey] ?? ""}
                      disabled={disabled || !pluginEnabled}
                      submitDisabled={!signInPluginAuthProvider}
                      onChange={(value) => {
                        setAuthInputs((prev) => ({
                          ...prev,
                          [providerKey]: value,
                        }));
                      }}
                      onSubmit={() => {
                        handleSignInWithSecret(item, authInputs[providerKey] ?? "");
                      }}
                    />
                  ))}
              </div>
              {hasAccounts && (
                <ul className="space-y-1.5" aria-label="Signed-in accounts">
                  {pluginProviderAccounts.map((item2) => (
                    <li
                      key={item2.accountId || "default"}
                      className="flex flex-wrap items-center gap-2 rounded bg-muted/40 px-2 py-1.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm text-foreground">
                            {item2.identity || item2.alias}
                          </span>
                          {item2.label && (
                            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-foreground">
                              {item2.label}
                            </span>
                          )}
                          {item2.isDefault && pluginProviderAccounts.length > 1 && (
                            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                              Default
                            </span>
                          )}
                          {item2.needsAuth && (
                            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-amber-500">
                              Needs re-auth
                            </span>
                          )}
                        </div>
                      </div>
                      {item2.needsAuth && isOAuth && (
                        <Button
                          size="xs"
                          variant="primary"
                          disabled={disabled || !pluginEnabled || !startPluginAuthSignIn}
                          onClick={() => {
                            handleStartProviderSignIn(item, {
                              accountId: item2.accountId,
                            });
                          }}
                        >
                          Reconnect
                        </Button>
                      )}
                      {item2.needsAuth && !isOAuth && (
                        <PluginAuthSecretInput
                          providerType={item.type}
                          keyPlaceholder="Paste new key"
                          ariaLabel={`New secret for ${item2.identity || item2.alias}`}
                          submitLabel="Update"
                          value={authInputs[`${providerKey}#${item2.accountId}`] ?? ""}
                          disabled={disabled || !pluginEnabled}
                          submitDisabled={!signInPluginAuthProvider}
                          onChange={(value) => {
                            setAuthInputs((prev) => ({
                              ...prev,
                              [`${providerKey}#${item2.accountId}`]: value,
                            }));
                          }}
                          onSubmit={() => {
                            var secretKey = `${providerKey}#${item2.accountId}`;
                            handleSignInWithSecret(item, authInputs[secretKey] ?? "", {
                              accountId: item2.accountId,
                              secretKey: secretKey,
                            });
                          }}
                        />
                      )}
                      {!item2.isDefault &&
                        item2.accountId !== "" &&
                        setDefaultPluginAuthAccount !== undefined && (
                          <Button
                            size="xs"
                            variant="outline"
                            disabled={disabled}
                            aria-label={`Make ${item2.identity || item2.alias} the default ${item.provider} account`}
                            onClick={() => {
                              handleSetDefaultAccount(item, item2.accountId);
                            }}
                          >
                            Make default
                          </Button>
                        )}
                      {item2.accountId !== "" &&
                        setPluginAuthAccountLabel !== undefined &&
                        (labelDrafts[`${providerKey}#${item2.accountId}`] !== undefined ? (
                          <AccountLabelEditor
                            account={item2.identity || item2.alias}
                            value={labelDrafts[`${providerKey}#${item2.accountId}`]}
                            disabled={disabled || !pluginEnabled}
                            onChange={(value) => {
                              setLabelDrafts((prev) => ({
                                ...prev,
                                [`${providerKey}#${item2.accountId}`]: value,
                              }));
                            }}
                            onSubmit={() => {
                              handleSetAccountLabel(
                                item,
                                item2.accountId,
                                labelDrafts[`${providerKey}#${item2.accountId}`] ?? ""
                              );
                            }}
                            onCancel={() => {
                              clearLabelDraft(providerKey, item2.accountId);
                            }}
                          />
                        ) : (
                          <Button
                            size="xs"
                            variant="outline"
                            disabled={disabled || !pluginEnabled}
                            aria-label={`${item2.label ? "Rename" : "Add label for"} ${item2.identity || item2.alias}`}
                            onClick={() => {
                              setLabelDrafts((prev) => ({
                                ...prev,
                                [`${providerKey}#${item2.accountId}`]: item2.label,
                              }));
                            }}
                          >
                            {item2.label ? "Rename" : "Add label"}
                          </Button>
                        ))}
                      <Button
                        size="xs"
                        variant="outline"
                        disabled={disabled || !pluginEnabled || !signOutPluginAuthProvider}
                        aria-busy={signingOutKey === `${providerKey}#${item2.accountId}`}
                        icon={
                          signingOutKey === `${providerKey}#${item2.accountId}` ? (
                            <LoadingSpinner size={12} />
                          ) : undefined
                        }
                        onClick={() => {
                          handleSignOutProvider(item, item2.accountId);
                        }}
                      >
                        {signingOutKey === `${providerKey}#${item2.accountId}`
                          ? "Signing out\u2026"
                          : "Sign out"}
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              {hasAccounts &&
                (isOAuth ? (
                  <Button
                    size="xs"
                    variant="outline"
                    disabled={disabled || !pluginEnabled || !startPluginAuthSignIn}
                    onClick={() => {
                      handleStartProviderSignIn(item, {
                        addAccount: true,
                      });
                    }}
                  >
                    Add account
                  </Button>
                ) : addingAccount[providerKey] ? (
                  <PluginAuthSecretInput
                    providerType={item.type}
                    ariaLabel={`Secret for a new ${item.provider} account`}
                    submitLabel="Add"
                    value={authInputs[providerKey] ?? ""}
                    disabled={disabled || !pluginEnabled}
                    submitDisabled={!signInPluginAuthProvider}
                    onChange={(value) => {
                      setAuthInputs((prev) => ({
                        ...prev,
                        [providerKey]: value,
                      }));
                    }}
                    onSubmit={() => {
                      handleSignInWithSecret(item, authInputs[providerKey] ?? "", {
                        addAccount: true,
                      });
                    }}
                  >
                    <Button
                      size="xs"
                      variant="outline"
                      disabled={disabled || !pluginEnabled}
                      onClick={() => {
                        setAddingAccount((prev) => ({
                          ...prev,
                          [providerKey]: false,
                        }));
                        setAuthInputs((prev) => ({
                          ...prev,
                          [providerKey]: "",
                        }));
                      }}
                    >
                      Cancel
                    </Button>
                  </PluginAuthSecretInput>
                ) : (
                  <Button
                    size="xs"
                    variant="outline"
                    disabled={disabled || !pluginEnabled || !signInPluginAuthProvider}
                    onClick={() => {
                      setAddingAccount((prev) => ({
                        ...prev,
                        [providerKey]: true,
                      }));
                    }}
                  >
                    Add account
                  </Button>
                ))}
            </div>
          );
        })}
        {pluginName.map((item) => {
          var serverKey = `/mcp/${item.serverName}`,
            disabled = busyKey === serverKey,
            authCodePrompt = authCodePrompts[serverKey];
          authCodePrompt =
            item.signInRequired &&
            authCodePrompt &&
            authCodePrompt.url === authUrlsByServer.get(item.serverName)
              ? authCodePrompt
              : undefined;
          var signInRequired =
              item.signInRequired &&
              !authCodePrompt &&
              pendingMcpSignIns[serverKey] === authUrlsByServer.get(item.serverName),
            noSignInNeeded =
              !item.connected &&
              !item.checking &&
              !item.pluginDisabled &&
              !item.signInRequired &&
              !item.error;
          return (
            <div key={serverKey} className="rounded-md border border-border/60 p-3 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-foreground">{item.displayName}</span>
                    <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                      {PLUGIN_AUTH_TYPE_LABELS.oauth2}
                    </span>
                    {item.connected && !item.error && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-green-500">
                        Connected
                      </span>
                    )}
                    {noSignInNeeded && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                        No sign-in needed
                      </span>
                    )}
                  </div>
                  <PluginAuthUsedForText label={formatAuthUsageTargets([], [item.displayName])} />
                  {item.domain && (
                    <p className="mt-1 truncate text-sm text-muted-foreground">
                      {"Domains: "}
                      {item.domain}
                    </p>
                  )}
                  <PluginAuthScopesList scopes={item.scopes} />
                  {item.error && <p className="mt-1 text-sm text-red-500">{item.error}</p>}
                  {item.pluginDisabled && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      Enable the plugin to sign in.
                    </p>
                  )}
                  {authCodePrompt && (
                    <AuthCodePrompt
                      disabled={disabled}
                      onRestart={() => {
                        handleStartMcpSignIn(item.serverName);
                      }}
                    />
                  )}
                  {signInRequired && (
                    <p
                      data-testid="mcp-browser-sign-in"
                      className="mt-1 text-sm text-muted-foreground"
                    >
                      <span role="status">Finish signing in in your browser.</span>{" "}
                      <Button
                        variant="link"
                        size="custom"
                        className="text-sm"
                        disabled={disabled}
                        onClick={() => {
                          handleStartMcpSignIn(item.serverName, {
                            paste: true,
                          });
                        }}
                      >
                        Paste a code instead
                      </Button>
                    </p>
                  )}
                </div>
                {authCodePrompt && (
                  <AuthCodeInput
                    label={item.displayName}
                    value={authInputs[serverKey] ?? ""}
                    disabled={disabled}
                    onChange={(value) => {
                      setAuthInputs((prev) => ({
                        ...prev,
                        [serverKey]: value,
                      }));
                    }}
                    onSubmit={() => {
                      handleSubmitMcpAuthCode(item.serverName, authInputs[serverKey] ?? "");
                    }}
                  />
                )}
                {item.checking && (
                  <div
                    className="flex items-center gap-1.5 text-sm text-muted-foreground"
                    role="status"
                  >
                    <LoadingSpinner size={14} />
                    {"Checking\u2026"}
                  </div>
                )}
                {item.signInRequired && !authCodePrompt && (
                  <Button
                    size="xs"
                    variant="primary"
                    disabled={disabled}
                    onClick={() => {
                      handleStartMcpSignIn(item.serverName);
                    }}
                  >
                    {signInRequired ? "Restart sign-in" : "Sign in"}
                  </Button>
                )}
                {item.connected && (
                  <Button
                    size="xs"
                    variant="outline"
                    disabled={disabled}
                    aria-busy={signingOutKey === serverKey}
                    icon={signingOutKey === serverKey ? <LoadingSpinner size={12} /> : undefined}
                    onClick={() => {
                      db(item.serverName);
                    }}
                  >
                    {signingOutKey === serverKey ? "Signing out\u2026" : "Sign out"}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  ) : null;
}
function PluginAuthUsedForText({ label: label }) {
  return label ? (
    <p className="mt-1 truncate text-sm text-muted-foreground">
      {"Used for: "}
      {label}
    </p>
  ) : null;
}
function GetApiKeyLink({ href: href }) {
  var { resolveLinkOpenTarget: resolveLinkOpenTarget, openUrlInBrowserPane: openUrlInBrowserPane } =
    useLinkOpenPolicy();
  return (
    <LinkWrapper href={href} as="span">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          if (!event.defaultPrevented) {
            if (
              resolveLinkOpenTarget(href, {
                event: event,
              }) === "preview" &&
              openUrlInBrowserPane &&
              openUrlInBrowserPane(href) !== false
            ) {
              event.preventDefault();
            }
          }
        }}
        className="text-link hover:underline inline-flex items-center gap-1"
      >
        <span>Get API key</span>
        <SymbolIcon name="open_in_new" size={13} className="shrink-0 text-muted-foreground" />
      </a>
    </LinkWrapper>
  );
}
function PluginAuthScopesList({ scopes: scopes }) {
  return scopes.length === 0 ? null : (
    <div className="mt-0.5 text-sm text-muted-foreground">
      Scopes:
      <ul className="ml-3">
        {scopes.map((item) => (
          <li key={item} className="break-all">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
function PluginAuthSecretInput({
  providerType: providerType,
  keyPlaceholder = "Paste key",
  ariaLabel: ariaLabel,
  submitLabel: submitLabel,
  value: value,
  disabled: disabled,
  submitDisabled = false,
  onChange: onChange,
  onSubmit: onSubmit,
  children: children,
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="password"
        disabled={disabled}
        value={value}
        placeholder={providerType === "basic" ? "username:password" : keyPlaceholder}
        aria-label={ariaLabel}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        className="h-6 w-40 rounded-md border border-border bg-transparent px-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      <Button
        size="xs"
        variant="primary"
        disabled={disabled || submitDisabled || !value}
        onClick={onSubmit}
      >
        {submitLabel}
      </Button>
      {children}
    </div>
  );
}
function AccountLabelEditor({
  account: account,
  value: value,
  disabled: disabled,
  onChange: onChange,
  onSubmit: onSubmit,
  onCancel: onCancel,
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={value}
        maxLength={40}
        placeholder="e.g. work"
        aria-label={`Label for ${account}`}
        disabled={disabled}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onSubmit();
          }
          if (event.key === "Escape") {
            event.stopPropagation();
            onCancel();
          }
        }}
        className="h-6 w-32 rounded-md border border-border bg-transparent px-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      <Button size="xs" variant="primary" disabled={disabled} onClick={onSubmit}>
        Save
      </Button>
      <Button size="xs" variant="outline" disabled={disabled} onClick={onCancel}>
        Cancel
      </Button>
    </div>
  );
}
function AuthCodePrompt({ disabled: disabled, onRestart: onRestart }) {
  return (
    <p className="mt-1 text-sm text-muted-foreground">
      {"Paste the code shown after you sign in."}{" "}
      <RestartSignInButton disabled={disabled} onRestart={onRestart} />
    </p>
  );
}
function RestartSignInButton({ disabled: disabled, onRestart: onRestart }) {
  return (
    <Button
      variant="link"
      size="custom"
      className="text-sm"
      disabled={disabled}
      onClick={onRestart}
    >
      Restart sign-in
    </Button>
  );
}
function AuthCodeInput({
  label: label,
  value: value,
  disabled: disabled,
  onChange: onChange,
  onSubmit: onSubmit,
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={value}
        disabled={disabled}
        placeholder="Paste code"
        aria-label={`Authorization code for ${label}`}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        onKeyDown={(event) => {
          if (!(event.key !== "Enter" || event.nativeEvent.isComposing || disabled || !value)) {
            event.preventDefault();
            onSubmit();
          }
        }}
        className="h-7 w-40 rounded-md border border-border bg-transparent px-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary"
      />
      <Button size="sm" variant="primary" disabled={disabled || !value} onClick={onSubmit}>
        Submit
      </Button>
    </div>
  );
}
export function findMatchingRemotePlugin(remotePlugins, pluginIds, authProviders) {
  var set = new Set(authProviders.map((item) => item.remotePluginId).filter((item) => item !== ""));
  if ((authProviders = remotePlugins.find((item) => set.has(item.pluginId)))) return authProviders;
  var set2 = new Set(pluginIds.filter((item) => item !== ""));
  if (set2.size !== 0)
    return (
      remotePlugins.find((item) => set2.has(item.pluginId)) ??
      remotePlugins.find((item) => item.displayName !== "" && set2.has(item.displayName))
    );
}
function summarizeLocalPluginAuth(providers) {
  var provider = providers.filter((item) => item.type === "oauth2");
  provider = provider.find(needsPluginProviderAuth) ?? provider[0];
  return {
    connected: !providers.some(needsPluginProviderAuth),
    provider: provider,
    keptOnServer: providers.some((item) => item.keptOnServer),
  };
}
export function normalizeRemotePlugin(remotePlugin) {
  var activeConnections = remotePlugin.connections.filter((connection) => connection.state === 1);
  return {
    pluginId: remotePlugin.pluginId,
    displayName: remotePlugin.displayName || remotePlugin.pluginId,
    description: remotePlugin.description,
    logoUri: remotePlugin.logoUri,
    connected: !remotePlugin.authRequired || activeConnections.length > 0,
    account: activeConnections[0]?.account || undefined,
    authorizeUri: remotePlugin.authorizeUri,
    connectUri: remotePlugin.connectUri,
  };
}
export function usePluginConnections({ pluginDir: pluginDir, pluginIds = EMPTY_PLUGIN_IDS }) {
  var {
      listPluginAuthProviders: listPluginAuthProviders,
      listRemotePlugins: listRemotePlugins,
      disconnectRemotePlugin: disconnectRemotePlugin,
    } = useAgentServiceContext(),
    recordError = useRecordError(),
    dispatch = useDispatch(),
    localProviders = useFeatureManager().get("customizations"),
    local = !isRemoteCustomizations(localProviders) && !!pluginDir,
    plugin = local ? pluginDir : undefined,
    remoteEnabled = (localProviders?.pluginSources ?? "local") !== "local",
    key = `${plugin ?? ""}\n${pluginIds.join("\n")}`,
    [disconnectError, setDisconnectError] = React.useState();
  pluginDir = disconnectError && disconnectError.key === key ? disconnectError.message : undefined;
  var localQueryArg = React.useMemo(
      () =>
        plugin && listPluginAuthProviders
          ? {
              listPluginAuthProviders: listPluginAuthProviders,
              plugin: plugin,
              recordError: recordError,
            }
          : undefined,
      [plugin, listPluginAuthProviders, recordError]
    ),
    remoteQueryArg = React.useMemo(
      () =>
        remoteEnabled && listRemotePlugins
          ? {
              listRemotePlugins: listRemotePlugins,
              recordError: recordError,
            }
          : undefined,
      [remoteEnabled, listRemotePlugins, recordError]
    ),
    localProvidersQuery = pluginConnectionsApi.useListPluginAuthProvidersQuery(
      localQueryArg ?? skipToken,
      {
        refetchOnMountOrArgChange: true,
      }
    ),
    refetch2 = pluginConnectionsApi.useListRemotePluginsQuery(remoteQueryArg ?? skipToken, {
      refetchOnMountOrArgChange: true,
    });
  localProviders = localQueryArg
    ? (localProvidersQuery.currentData ??
      (localProvidersQuery.isError ? EMPTY_PLUGIN_AUTH_PROVIDERS : undefined))
    : EMPTY_PLUGIN_AUTH_PROVIDERS;
  var remotePlugins = remoteQueryArg
    ? (refetch2.currentData ?? (refetch2.isError ? EMPTY_REMOTE_PLUGINS : undefined))
    : EMPTY_REMOTE_PLUGINS;
  localProvidersQuery =
    (localProvidersQuery =
      (localQueryArg && localProvidersQuery.isError ? localProvidersQuery.error : undefined) ??
      (remoteQueryArg && refetch2.isError ? refetch2.error : undefined)) &&
    formatErrorMessage(localProvidersQuery);
  var refetch = refetch2.refetch;
  refetch2 = React.useCallback(async () => {
    setDisconnectError(undefined);
    await Promise.all([
      localQueryArg && refreshPluginAuthProviders(localQueryArg, dispatch),
      remoteQueryArg && refetch(),
    ]);
  }, [localQueryArg, remoteQueryArg, refetch, dispatch]);
  local = local && localProviders ? summarizeLocalPluginAuth(localProviders) : undefined;
  pluginIds = (pluginIds =
    remoteEnabled && remotePlugins && localProviders
      ? findMatchingRemotePlugin(remotePlugins, pluginIds, localProviders)
      : undefined)
    ? normalizeRemotePlugin(pluginIds)
    : undefined;
  var openPluginPage = useOpenPluginPage(),
    pluginId = pluginIds?.pluginId,
    authorizeUri = pluginIds?.authorizeUri,
    connectUri = pluginIds?.connectUri,
    signInCloud = React.useCallback(() => {
      if (pluginId && authorizeUri) {
        openPluginPage(pluginId, authorizeUri, connectUri);
      }
    }, [pluginId, authorizeUri, connectUri, openPluginPage]),
    [triggerDisconnect] = pluginConnectionsApi.useDisconnectRemotePluginMutation(),
    account = pluginIds?.account ?? "",
    disconnectCloud = React.useCallback(async () => {
      if (pluginId && disconnectRemotePlugin) {
        setDisconnectError(undefined);
        var { error: error } = await triggerDisconnect({
          disconnectRemotePlugin: disconnectRemotePlugin,
          pluginId: pluginId,
          account: account,
          recordError: recordError,
        });
        if (error) {
          setDisconnectError({
            key: key,
            message: formatErrorMessage(error),
          });
        }
      }
    }, [pluginId, account, disconnectRemotePlugin, triggerDisconnect, recordError, key]);
  return {
    local: local,
    cloud: pluginIds,
    loaded: localProviders !== undefined && remotePlugins !== undefined,
    error: pluginDir ?? localProvidersQuery,
    signInCloud: signInCloud,
    disconnectCloud: disconnectCloud,
    refetch: refetch2,
  };
}
export function PluginConnectionsSection({
  name: name,
  pluginDir: pluginDir,
  onCloudDisconnect: onCloudDisconnect,
}) {
  var {
    local: local,
    cloud: cloud,
    error: error,
    signInCloud: signInCloud,
    disconnectCloud: disconnectCloud,
  } = usePluginConnections({
    pluginDir: pluginDir,
  });
  return !cloud || local?.keptOnServer ? null : (
    <section aria-label="Connections" className="flex flex-col gap-2">
      <h2 className="text-muted-foreground m-0">Connections</h2>
      <div className="agy-card rounded-xl border border-border/60 overflow-hidden">
        <PluginConnectionCloud
          name={name}
          connected={cloud.connected}
          account={cloud.account}
          onSignIn={cloud.authorizeUri ? signInCloud : undefined}
          onDisconnect={async () => {
            await disconnectCloud();
            onCloudDisconnect?.();
          }}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive m-0">
          {error}
        </p>
      )}
    </section>
  );
}
export function PluginConnectionCloud({
  name: name,
  connected: connected,
  account: account,
  onSignIn: onSignIn,
  onDisconnect: onDisconnect,
}) {
  account = connected ? account || "Signed in" : "Not connected";
  return (
    <div
      className="flex flex-wrap items-center gap-3 p-3 text-foreground"
      data-testid="plugin-connection-cloud"
    >
      <SymbolIcon name="cloud" size={20} className="text-muted-foreground flex-shrink-0" />
      <div className="min-w-[10rem] flex-1 overflow-hidden">
        <div>Remote</div>
        <div className="truncate text-sm text-muted-foreground" title={account}>
          {account}
        </div>
      </div>
      <div className="flex-shrink-0">
        {connected ? (
          <RemoteConnectionMenu label={`${name} (Remote)`} onDisconnect={onDisconnect} />
        ) : (
          <Button
            size="sm"
            variant="secondary"
            disabled={!onSignIn}
            aria-label={`Sign in to ${name} remotely`}
            onClick={onSignIn}
          >
            Sign in
          </Button>
        )}
      </div>
    </div>
  );
}
function RemoteConnectionMenu({ label: label, onDisconnect: onDisconnect }) {
  var [disabled, setDisabled] = React.useState(false),
    ref = React.useRef(false);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-lg" disabled={disabled} aria-label={`More for ${label}`}>
          <SymbolIcon name="more_vert" size={18} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          disabled={disabled}
          onClick={() => {
            if (!ref.current) {
              var result = onDisconnect();
              if (result) {
                ref.current = true;
                setDisabled(true);
                Promise.resolve(result).finally(() => {
                  ref.current = false;
                  setDisabled(false);
                });
              }
            }
          }}
        >
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function toRemotePluginProto(remotePlugin) {
  return create(PluginSchema, {
    name: remotePlugin.pluginId,
    displayName: remotePlugin.displayName,
    description: remotePlugin.description,
    logo: remotePlugin.logoUri,
    version: remotePlugin.version,
    authRequired: remotePlugin.authRequired,
    authorizeUri: remotePlugin.authorizeUri,
    connectUri: remotePlugin.connectUri,
    isAuthenticated: remotePlugin.connections.some((connection) => connection.state === 1),
    accounts: remotePlugin.connections
      .filter(
        (connection) => !!connection.account || connection.state === 1 || connection.state === 2
      )
      .map((item) => ({
        account: item.account,
        isAuthenticated: item.state === 1,
      })),
  });
}
export function useRemotePlugins() {
  var { listRemotePlugins: listRemotePlugins, disconnectRemotePlugin: disconnectRemotePlugin } =
      useAgentServiceContext(),
    recordError = useRecordError(),
    queryArg = React.useMemo(
      () =>
        listRemotePlugins
          ? {
              listRemotePlugins: listRemotePlugins,
              recordError: recordError,
            }
          : undefined,
      [listRemotePlugins, recordError]
    ),
    {
      data: data,
      error: error,
      isError: isError,
      isFetching: isFetching,
      requestId: requestId,
      refetch: refetch,
    } = pluginConnectionsApi.useListRemotePluginsQuery(queryArg ?? skipToken, {
      refetchOnMountOrArgChange: true,
    }),
    plugins = React.useMemo(() => data?.map(toRemotePluginProto), [data]),
    [dismissedRequestId, setDismissedRequestId] = React.useState(),
    loadError =
      isError && requestId !== dismissedRequestId
        ? `Couldn't load apps: ${formatErrorMessage(error)}`
        : undefined,
    [disconnectError, setDisconnectError] = React.useState();
  if (disconnectError && !isFetching && requestId !== disconnectError.requestId) {
    setDisconnectError(undefined);
  }
  var latestRef4 = useLatestRef4(requestId),
    refetch2 = React.useCallback(async () => {
      if (queryArg) {
        await refetch();
      }
    }, [queryArg, refetch]),
    [triggerDisconnect] = pluginConnectionsApi.useDisconnectRemotePluginMutation(),
    disconnect = React.useCallback(
      async (pluginId, account) => {
        if (disconnectRemotePlugin) {
          setDisconnectError(undefined);
          if (isError) {
            setDismissedRequestId(requestId);
          }
          var { error: error } = await triggerDisconnect({
            disconnectRemotePlugin: disconnectRemotePlugin,
            pluginId: pluginId,
            account: account,
            recordError: recordError,
          });
          if (error) {
            setDisconnectError({
              message: `Couldn't disconnect ${account || pluginId}: ${formatErrorMessage(error)}`,
              requestId: latestRef4.current,
            });
          }
        }
      },
      [disconnectRemotePlugin, triggerDisconnect, recordError, isError, requestId, latestRef4]
    ),
    dismissError = React.useCallback(() => {
      setDisconnectError(undefined);
      if (isError) {
        setDismissedRequestId(requestId);
      }
    }, [isError, requestId]);
  return {
    plugins: plugins,
    error: disconnectError?.message ?? loadError,
    dismissError: dismissError,
    refetch: refetch2,
    disconnect: disconnect,
  };
}
function loadGooglePickerApi() {
  var win = window;
  return win.google?.picker
    ? Promise.resolve(win.google.picker)
    : googlePickerLoadPromise
      ? googlePickerLoadPromise
      : (googlePickerLoadPromise = new Promise((resolve, reject) => {
          var initPicker = () => {
            if (win.google?.picker) {
              resolve(win.google.picker);
            } else {
              if (win.gapi) {
                win.gapi.load("picker", {
                  callback: () => {
                    if (win.google?.picker) {
                      resolve(win.google.picker);
                    } else {
                      googlePickerLoadPromise = null;
                      reject(Error("Google Picker API failed to initialize"));
                    }
                  },
                  onerror: () => {
                    googlePickerLoadPromise = null;
                    reject(Error("Failed to load Google Picker module"));
                  },
                });
              } else {
                googlePickerLoadPromise = null;
                reject(Error("Google API client (gapi) failed to initialize"));
              }
            }
          };
          if (win.gapi) initPicker();
          else {
            var element = document.createElement("script");
            setScriptSrc(element, trustedResourceUrl`https://apis.google.com/js/api.js`);
            element.async = true;
            element.onload = () => {
              initPicker();
            };
            element.onerror = () => {
              googlePickerLoadPromise = null;
              reject(Error("Failed to load https://apis.google.com/js/api.js"));
            };
            document.head.appendChild(element);
          }
        }));
}
function injectGooglePickerStyles() {
  if (
    typeof document !== "undefined" &&
    !document.getElementById("google-picker-z-index-override")
  ) {
    var element = document.createElement("style");
    element.id = "google-picker-z-index-override";
    element.textContent =
      "\n    .picker-dialog-bg {\n      z-index: 6000 !important;\n    }\n    .picker-dialog,\n    .picker-dialog-frame,\n    div.picker-dialog {\n      z-index: 6001 !important;\n    }\n  ";
    document.head.appendChild(element);
  }
}
function mapPickerDocToResource(doc) {
  var providerType = "drive/file",
    fallbackUrl = `https://drive.google.com/file/d/${doc.id}/view`,
    productLogo = "drive";
  switch (doc.mimeType) {
    case "application/vnd.google-apps.document":
      providerType = "drive/docs";
      fallbackUrl = `https://docs.google.com/document/d/${doc.id}/edit`;
      productLogo = "docs";
      break;
    case "application/vnd.google-apps.spreadsheet":
      providerType = "drive/sheets";
      fallbackUrl = `https://docs.google.com/spreadsheets/d/${doc.id}/edit`;
      productLogo = "sheets";
      break;
    case "application/vnd.google-apps.presentation":
      providerType = "drive/slides";
      fallbackUrl = `https://docs.google.com/presentation/d/${doc.id}/edit`;
      productLogo = "slides";
      break;
    case "application/vnd.google-apps.folder":
      providerType = "drive/folder";
      fallbackUrl = `https://drive.google.com/drive/folders/${doc.id}`;
  }
  return {
    resource: {
      type: 4,
      providerType: providerType,
      resourceId: doc.id,
      displayName: doc.name || doc.id,
      url: doc.url || fallbackUrl,
      iconUrl: `https://www.gstatic.com/images/branding/productlogos/${productLogo}_2026/v2/web/192px.svg`,
    },
  };
}
function useGoogleDrivePicker({ onAddFolder: onAddFolder, onClose: onClose }) {
  var {
      getResourceProviderOAuthToken: getResourceProviderOAuthToken,
      connectResourceProvider: connectResourceProvider,
    } = useResourceCallbacks(),
    recordError = useRecordError(),
    [viewMode, setViewMode2] = React.useState("menu"),
    [isDriveLoading, setIsDriveLoading] = React.useState(false),
    ref = React.useRef(0);
  React.useEffect(
    () => () => {
      ref.current += 1;
    },
    []
  );
  var setViewMode = React.useCallback((nextMode) => {
    ref.current += 1;
    setIsDriveLoading(false);
    setViewMode2(nextMode);
  }, []);
  return {
    viewMode: viewMode,
    setViewMode: setViewMode,
    isDriveLoading: isDriveLoading,
    handleOpenGoogleDrive: async () => {
      if (!isDriveLoading)
        if (getResourceProviderOAuthToken) {
          var requestId = ++ref.current;
          setIsDriveLoading(true);
          var accessToken = "",
            clientId = "";
          try {
            let resourceProviderOAuthToken = await getResourceProviderOAuthToken("drive");
            if (ref.current !== requestId) return;
            accessToken = resourceProviderOAuthToken.accessToken;
            clientId = resourceProviderOAuthToken.clientId ?? "";
          } catch {
            if (ref.current === requestId) {
              setIsDriveLoading(false);
              setViewMode2("drive-connect");
            }
            return;
          }
          if (accessToken)
            try {
              let googlePickerApi = await loadGooglePickerApi();
              if (ref.current === requestId) {
                var docsView = new googlePickerApi.DocsView(googlePickerApi.ViewId.DOCS)
                    .setIncludeFolders(true)
                    .setSelectFolderEnabled(true),
                  pickerBuilder = new googlePickerApi.PickerBuilder()
                    .addView(docsView)
                    .setOAuthToken(accessToken)
                    .setTitle("Select Google Drive files or folders"),
                  appId = clientId.split("-")[0] ?? "";
                if (appId) {
                  pickerBuilder.setAppId(appId);
                }
                if (googlePickerApi.Feature.MULTISELECT_ENABLED) {
                  pickerBuilder.enableFeature(googlePickerApi.Feature.MULTISELECT_ENABLED);
                }
                if (googlePickerApi.Feature.SUPPORT_DRIVES) {
                  pickerBuilder.enableFeature(googlePickerApi.Feature.SUPPORT_DRIVES);
                }
                pickerBuilder.setCallback((pickerData) => {
                  if (
                    pickerData.action === googlePickerApi.Action.PICKED &&
                    pickerData.docs?.length
                  ) {
                    pickerData = pickerData.docs.map(mapPickerDocToResource);
                    onAddFolder(pickerData);
                  }
                });
                injectGooglePickerStyles();
                pickerBuilder.build().setVisible(true);
                onClose?.();
                setViewMode2("menu");
              }
            } catch (error) {
              undefined;
              recordError(uiErrorIds.DRIVE_PICKER_OPEN_FAILED, error);
              if (ref.current === requestId) {
                setViewMode2("drive-connect");
              }
            } finally {
              if (ref.current === requestId) {
                setIsDriveLoading(false);
              }
            }
          else {
            setIsDriveLoading(false);
            setViewMode2("drive-connect");
          }
        } else setViewMode("drive-connect");
    },
    canConnect: !!connectResourceProvider,
  };
}
export function toGithubResourceUri(resourceId) {
  return `github://${resourceId.replace(/^\/+|\/+$/g, "")}`;
}
export function parseGithubFolderUri(folderUri) {
  if (folderUri?.startsWith("github://")) {
    folderUri = folderUri.slice(9).replace(/^\/+|\/+$/g, "");
    return folderUri.includes("/") ? folderUri : undefined;
  }
}
export function isGithubRepoResource(resource) {
  return (
    resource.type === 4 && resource.providerType === "github/repo" && !!resource.resourceId?.trim()
  );
}
export function normalizeRepoSlug(slug) {
  return slug
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();
}
export function getRemoteGithubRepos(slug) {
  var repos = [],
    set = new Set();
  for (let resource of slug?.projectResources?.resources ?? [])
    if (
      resource.type.case === "remoteResource" &&
      resource.type.value.type === "github/repo" &&
      resource.type.value.resourceId?.trim()
    ) {
      slug = resource.type.value.resourceId.trim();
      var defaultBranch = normalizeRepoSlug(slug);
      if (!defaultBranch || set.has(defaultBranch)) continue;
      set.add(defaultBranch);
      defaultBranch = resource.type.value.defaultBranch?.trim() || undefined;
      repos.push(
        defaultBranch
          ? {
              slug: slug,
              defaultBranch: defaultBranch,
            }
          : {
              slug: slug,
            }
      );
    }
  return repos;
}
export function getProjectGithubRepos(project, repoInfos) {
  var remoteRepos = getRemoteGithubRepos(project);
  if (remoteRepos.length > 0) return remoteRepos;
  var slug = project?.projectResources?.resources ?? [];
  if (slug.length === 0) return [];
  project = [];
  remoteRepos = new Set();
  for (let resource of slug) {
    slug =
      resource.type.case === "gitFolder"
        ? resource.type.value.folderUri
        : resource.type.case === "folderUri"
          ? resource.type.value
          : undefined;
    if (!slug) continue;
    slug = repoInfos?.[normalizeUriKey(slug)]?.githubRepo?.trim();
    if (!slug) continue;
    let normalizedSlug = normalizeRepoSlug(slug);
    if (normalizedSlug && !remoteRepos.has(normalizedSlug)) {
      remoteRepos.add(normalizedSlug);
      project.push({
        slug: slug,
      });
    }
  }
  return project;
}
export function getCanonicalRepoKey(repos) {
  if (repos && repos.length !== 0) {
    var set = new Set();
    for (let repo of repos) {
      if ((repos = normalizeRepoSlug(typeof repo === "string" ? repo : repo.slug))) set.add(repos);
    }
    if (set.size !== 0) return [...set].sort().join("+");
  }
}
export function hasNonGithubProjectResources(project, repoInfos) {
  if (!project || project.backendType === 2) return false;
  for (let resource of project.projectResources?.resources ?? []) {
    if (resource.type.case === "google3") return true;
    project =
      resource.type.case === "gitFolder"
        ? resource.type.value.folderUri
        : resource.type.case === "folderUri"
          ? resource.type.value
          : undefined;
    if (!project) {
      if (resource.type.case === "folderUri") return true;
      continue;
    }
    project = normalizeUriKey(project);
    let repoInfo = repoInfos?.[project];
    if (!repoInfo?.githubRepo || !normalizeRepoSlug(repoInfo.githubRepo))
      if (resource.type.case === "folderUri" || (repoInfos && project in repoInfos)) return true;
  }
  return false;
}
export function findBestProjectForRepo(projects, repos, backendType, repoInfos, projectScores) {
  repos = getCanonicalRepoKey(repos);
  if (projects && repos) {
    backendType = backendType === 2;
    var bestActiveScore = -Infinity,
      bestArchivedScore = -Infinity;
    for (let entry of projects) {
      projects = entry.project.backendType;
      if (backendType) {
        if (projects !== 2) continue;
      } else if (projects !== 1 && projects !== 0 && projects !== undefined) continue;
      projects = backendType
        ? getCanonicalRepoKey(getRemoteGithubRepos(entry.project))
        : getCanonicalRepoKey(getProjectGithubRepos(entry.project, repoInfos));
      if (!projects || projects !== repos) continue;
      projects = entry.project.id;
      var scores = projectScores;
      projects = scores
        ? Object.prototype.hasOwnProperty.call(scores, projects)
          ? scores[projects]
          : -Infinity
        : 0;
      if (!entry.project.archived) {
        if (projects > bestActiveScore || !bestActive) {
          var bestActive = entry;
          bestActiveScore = projects;
        }
      } else if (projects > bestArchivedScore || !bestArchived) {
        var bestArchived = entry;
        bestArchivedScore = projects;
      }
    }
    return bestActive ?? bestArchived;
  }
}
function clearPointerDownState() {
  if (isPointerDown) {
    at = performance.now();
    isPointerDown = false;
  }
}
function handleScrollInputEvent(event) {
  var hasHorizontal = true,
    hasVertical = true;
  switch (event.type) {
    case "pointerup":
    case "pointercancel":
    case "contextmenu":
    case "dragstart":
      clearPointerDownState();
      return;
    case "keydown":
      hasVertical = event.key;
      var source = event.target;
      if (
        source instanceof HTMLElement &&
        (source.isContentEditable ||
          source.tagName === "INPUT" ||
          source.tagName === "TEXTAREA" ||
          source.tagName === "SELECT")
      )
        return;
      source = "key";
      hasHorizontal = HORIZONTAL_SCROLL_KEYS.has(hasVertical);
      hasVertical = VERTICAL_SCROLL_KEYS.has(hasVertical);
      break;
    case "wheel":
      if (event.ctrlKey) return;
      source = "wheel";
      hasHorizontal = event.deltaX !== 0 || (event.shiftKey && event.deltaY !== 0);
      hasVertical = event.deltaY !== 0 && !event.shiftKey;
      break;
    case "pointerdown":
      source = "pointer";
      isPointerDown = true;
      break;
    default:
      source = "touch";
  }
  if (hasHorizontal || hasVertical) {
    at = performance.now();
    lastScrollInput = {
      source: source,
      x: hasHorizontal,
      y: hasVertical,
      at: at,
      target: event.target,
    };
  }
}
function getActiveScrollInput() {
  return !lastScrollInput ||
    ((!isPointerDown || lastScrollInput.source !== "pointer") && performance.now() - at > 1e3)
    ? null
    : lastScrollInput;
}
function registerScrollInputTracker() {
  if (typeof document === "undefined") return () => {};
  if (scrollInputTrackerRefCount++ === 0) {
    for (let eventType of SCROLL_INPUT_EVENTS)
      document.addEventListener(eventType, handleScrollInputEvent, {
        capture: true,
        passive: true,
      });
    window.addEventListener("blur", clearPointerDownState);
  }
  var cleanedUp = false;
  return () => {
    if (!cleanedUp && ((cleanedUp = true), --scrollInputTrackerRefCount === 0)) {
      lastScrollInput = null;
      at = -Infinity;
      isPointerDown = false;
      for (let eventName of SCROLL_INPUT_EVENTS)
        document.removeEventListener(eventName, handleScrollInputEvent, {
          capture: true,
        });
      window.removeEventListener("blur", clearPointerDownState);
    }
  };
}
function createScrollMetricState() {
  return {
    pos: null,
    scrollLength: -1,
    clientLength: -1,
    dimsSkipAt: -Infinity,
  };
}
function detectUserScrollChange(scrollInput, prev, pos, scrollLength, clientLength, now) {
  scrollInput = scrollInput.source === "pointer" || scrollInput.source === "touch";
  var dimsSkipAt = prev.dimsSkipAt,
    isUserScroll = prev.pos === null ? !scrollInput : Math.abs(pos - prev.pos) >= 0.5;
  if (
    scrollInput &&
    prev.scrollLength >= 0 &&
    (scrollLength !== prev.scrollLength || clientLength !== prev.clientLength)
  ) {
    dimsSkipAt = now;
    if (now - prev.dimsSkipAt > 250) {
      isUserScroll = false;
    }
  }
  return {
    isUserScroll: isUserScroll,
    next: {
      pos: pos,
      scrollLength: scrollLength,
      clientLength: clientLength,
      dimsSkipAt: dimsSkipAt,
    },
  };
}
function consumeScrollAnchorAdjust(viewport) {
  var adjustment = scrollAnchorAdjustments.get(viewport);
  if (!adjustment) return false;
  if (
    performance.now() - adjustment.markedAt <= 250 &&
    Math.abs(viewport.scrollTop - adjustment.targetTop) <= 2
  ) {
    queueMicrotask(() => {
      if (scrollAnchorAdjustments.get(viewport) === adjustment) {
        scrollAnchorAdjustments.delete(viewport);
      }
    });
    return true;
  }
  scrollAnchorAdjustments.delete(viewport);
  return false;
}
function resetScrollClampState(clampState) {
  clampState.clampedDelta = 0;
  clampState.clampedAtScrollTop = null;
  if (clampState.listeningViewport) {
    clampState.listeningViewport.removeEventListener("scroll", clampState.handleViewportScroll);
    clampState.listeningViewport = null;
  }
}
function isProgrammaticAutoScroll(viewport) {
  var pendingScroll = pendingProgrammaticScrolls.get(viewport);
  if (!pendingScroll) return false;
  var minTop = getActiveScrollInput();
  if (
    minTop &&
    minTop.at > pendingScroll.markedAt &&
    (!(minTop.target instanceof Node) || viewport.contains(minTop.target))
  ) {
    pendingProgrammaticScrolls.delete(viewport);
    return false;
  }
  minTop = viewport.scrollTop;
  if (!pendingScroll.smooth) {
    if (Math.abs(minTop - pendingScroll.targetTop) <= 2) {
      queueMicrotask(() => {
        if (pendingProgrammaticScrolls.get(viewport) === pendingScroll) {
          pendingProgrammaticScrolls.delete(viewport);
        }
      });
      return true;
    }
    pendingProgrammaticScrolls.delete(viewport);
    return false;
  }
  if (minTop >= pendingScroll.minTop - 1 && minTop <= pendingScroll.targetTop + 2) {
    pendingScroll.minTop = minTop;
    if (Math.abs(minTop - pendingScroll.targetTop) <= 2)
      queueMicrotask(() => {
        if (pendingProgrammaticScrolls.get(viewport) === pendingScroll) {
          pendingProgrammaticScrolls.delete(viewport);
        }
      });
    return true;
  }
  pendingProgrammaticScrolls.delete(viewport);
  return false;
}
function pruneActiveElementTransitions(now) {
  for (let [el, transitions] of activeElementTransitions) {
    let element = el,
      propExpiries = transitions;
    if (element.isConnected) {
      for (let [prop, expiresAt] of propExpiries) {
        let propName = prop;
        if (expiresAt <= now) {
          propExpiries.delete(propName);
        }
      }
      if (propExpiries.size === 0) {
        activeElementTransitions.delete(element);
      }
    } else activeElementTransitions.delete(element);
  }
}
function registerTransitionTracker() {
  if (typeof document === "undefined") return () => {};
  scrollbarTransitionRefCount += 1;
  if (!cleanupTransitionListeners) {
    let onTransitionStart = (event) => {
        var targetEl = event.target;
        if (
          targetEl instanceof HTMLElement &&
          ((event = event.propertyName),
          (LAYOUT_TRANSITION_PROP_REGEX.test(event) ||
            POSITION_TRANSITION_PROP_REGEX.test(event)) &&
            !targetEl.closest("[data-overlay-scrollbar-track]"))
        ) {
          var now = performance.now();
          pruneActiveElementTransitions(now);
          var activeProps = activeElementTransitions.get(targetEl);
          if (!activeProps) {
            activeProps = new Map();
            activeElementTransitions.set(targetEl, activeProps);
          }
          targetEl = !activeProps.has(event);
          activeProps.set(event, now + 750);
          if (targetEl) for (let listener of transitionListeners) listener();
        }
      },
      onTransitionEnd = (transitionEvent) => {
        var target = transitionEvent.target;
        if (target instanceof HTMLElement) {
          var elementTransitions = activeElementTransitions.get(target);
          if (elementTransitions) {
            elementTransitions.delete(transitionEvent.propertyName);
            if (elementTransitions.size === 0) {
              activeElementTransitions.delete(target);
            }
          }
        }
      };
    document.addEventListener("transitionrun", onTransitionStart, {
      capture: true,
      passive: true,
    });
    document.addEventListener("transitionstart", onTransitionStart, {
      capture: true,
      passive: true,
    });
    document.addEventListener("transitionend", onTransitionEnd, {
      capture: true,
      passive: true,
    });
    document.addEventListener("transitioncancel", onTransitionEnd, {
      capture: true,
      passive: true,
    });
    cleanupTransitionListeners = () => {
      document.removeEventListener("transitionrun", onTransitionStart, {
        capture: true,
      });
      document.removeEventListener("transitionstart", onTransitionStart, {
        capture: true,
      });
      document.removeEventListener("transitionend", onTransitionEnd, {
        capture: true,
      });
      document.removeEventListener("transitioncancel", onTransitionEnd, {
        capture: true,
      });
      activeElementTransitions.clear();
    };
  }
  var disposed = false;
  return () => {
    if (!disposed) {
      disposed = true;
      scrollbarTransitionRefCount = Math.max(0, scrollbarTransitionRefCount - 1);
      if (scrollbarTransitionRefCount === 0 && cleanupTransitionListeners) {
        cleanupTransitionListeners();
        cleanupTransitionListeners = null;
      }
    }
  };
}
function subscribeTransitionChanges(listener) {
  transitionListeners.add(listener);
  return () => {
    transitionListeners.delete(listener);
  };
}
function isScrollbarViewportOccluded(viewport) {
  if (!viewport.isConnected) return true;
  if (activeElementTransitions.size === 0) return false;
  pruneActiveElementTransitions(performance.now());
  for (let [el, propsMap] of activeElementTransitions) {
    var transitionEl = el;
    let activeProps = propsMap;
    if (viewport.contains(transitionEl) && transitionEl !== viewport) continue;
    if (transitionEl.contains(viewport)) return true;
    var c = transitionEl.parentElement;
    if (!c || c === document.body || c === document.documentElement || !c.contains(viewport))
      continue;
    c = false;
    for (let propName of activeProps.keys())
      if (LAYOUT_TRANSITION_PROP_REGEX.test(propName)) {
        c = true;
        break;
      }
    if (!c) continue;
    transitionEl = window.getComputedStyle(transitionEl).position;
    if (transitionEl !== "absolute" && transitionEl !== "fixed") return true;
  }
  return false;
}
function syncViewportScrollMetrics(viewport, isHorizontal, metrics) {
  metrics.pos = isHorizontal ? viewport.scrollLeft : viewport.scrollTop;
  metrics.scrollLength = isHorizontal ? viewport.scrollWidth : viewport.scrollHeight;
  metrics.clientLength = isHorizontal ? viewport.clientWidth : viewport.clientHeight;
  metrics.dimsSkipAt = -Infinity;
}
function isTargetInViewportOrScrollbar(viewport, relatedTarget) {
  if (!(relatedTarget instanceof Element)) return false;
  if (viewport.contains(relatedTarget)) return true;
  relatedTarget = relatedTarget.closest("[data-overlay-scrollbar-track]");
  return !!relatedTarget && scrollbarTrackToViewport.get(relatedTarget) === viewport;
}
function hasManagedScrollbar(viewport, orientation) {
  viewport = viewportScrollbarOrientations.get(viewport);
  return !!viewport && (!orientation || viewport.has(orientation));
}
function registerManagedScrollbar(viewport, orientation) {
  var orientations = viewportScrollbarOrientations.get(viewport);
  if (!orientations) {
    orientations = new Set();
    viewportScrollbarOrientations.set(viewport, orientations);
  }
  orientations.add(orientation);
}
function unregisterManagedScrollbar(viewport, orientation) {
  var orientations = viewportScrollbarOrientations.get(viewport);
  if (orientations) {
    orientations.delete(orientation);
    if (orientations.size === 0) {
      viewportScrollbarOrientations.delete(viewport);
    }
  }
}
function createViewportResizeWatcher(viewport) {
  var listeners = new Set(),
    notifyListeners = () => {
      for (let listener of listeners) listener();
    },
    resizeObserver = new ResizeObserver(notifyListeners),
    set = new Set(),
    mutationObserver = new MutationObserver(() => {
      syncObservedElements();
      notifyListeners();
    }),
    syncObservedElements = () => {
      mutationObserver.disconnect();
      var set2 = new Set([viewport]),
        current = viewport;
      for (var depth = 0; depth < 4; depth++) {
        mutationObserver.observe(current, {
          childList: true,
        });
        current = current.children;
        if (current.length > 8) {
          depth = [...Array.from(current).slice(0, 4), ...Array.from(current).slice(-4)];
          for (let sampledChild of depth) set2.add(sampledChild);
          break;
        }
        for (let child of Array.from(current)) set2.add(child);
        if (current.length !== 1) break;
        current = current[0];
        if (hasManagedScrollbar(current)) break;
      }
      for (let prevEl of set) {
        if (!set2.has(prevEl)) {
          resizeObserver.unobserve(prevEl);
          set.delete(prevEl);
        }
      }
      for (let nextEl of set2) {
        if (!set.has(nextEl)) {
          resizeObserver.observe(nextEl);
          set.add(nextEl);
        }
      }
    };
  syncObservedElements();
  return {
    listeners: listeners,
    disconnect: () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    },
  };
}
function observeViewportResize(viewport, contentEl, onResize) {
  if (contentEl) {
    let resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(viewport);
    resizeObserver.observe(contentEl);
    return () => {
      resizeObserver.disconnect();
    };
  }
  contentEl = viewportResizeObservers.get(viewport);
  if (!contentEl) {
    contentEl = createViewportResizeWatcher(viewport);
    viewportResizeObservers.set(viewport, contentEl);
  }
  var watcher = contentEl;
  watcher.listeners.add(onResize);
  return () => {
    watcher.listeners.delete(onResize);
    if (watcher.listeners.size === 0) {
      watcher.disconnect();
      viewportResizeObservers.delete(viewport);
    }
  };
}
function getScrollTimelineConstructor() {
  var ScrollTimeline = globalThis.ScrollTimeline;
  return typeof ScrollTimeline === "function" ? ScrollTimeline : null;
}
function buildThumbScrollKeyframes(isHorizontal, maxThumbOffset) {
  return isHorizontal
    ? [
        {
          transform: "translate(0px, 0px)",
        },
        {
          transform: `translate(${maxThumbOffset}px, 0px)`,
        },
      ]
    : [
        {
          transform: "translate(0px, 0px)",
        },
        {
          transform: `translate(0px, ${maxThumbOffset}px)`,
        },
      ];
}
function useOverlayScrollbar(viewportRef, onPointerEnter) {
  var {
      orientation: orientation,
      contentRef: contentRef,
      hideDelayMs = 700,
      floating: floating,
    } = onPointerEnter,
    isHorizontal = orientation === "horizontal",
    isFloating = floating !== undefined;
  onPointerEnter = floating?.hoveredOnMount ?? false;
  var onAfterHide = floating?.onAfterHide,
    [usesScrollTimeline] = React.useState(
      () => !isFloating && getScrollTimelineConstructor() !== null
    ),
    trackRef = React.useRef(null),
    thumbRef = React.useRef(null),
    ref = React.useRef(isFloating),
    ref2 = React.useRef(onPointerEnter),
    ref3 = React.useRef(false),
    ref4 = React.useRef(false),
    ref5 = React.useRef(null),
    ref6 = React.useRef(null),
    ref7 = React.useRef(onAfterHide),
    ref8 = React.useRef(null),
    [scrollMetrics] = React.useState(createScrollMetricState),
    ref9 = React.useRef(-Infinity),
    scrollAnimationRef = React.useRef(null),
    sourceRef = React.useRef(null),
    maxThumbOffsetRef = React.useRef(0),
    thumbMetricsRef = React.useRef({
      maxScrollPos: 1,
      maxThumbOffset: 0,
      thumbSize: 28,
    }),
    trackRectRef = React.useRef(null);
  React.useLayoutEffect(() => {
    ref7.current = onAfterHide;
  }, [onAfterHide]);
  var syncTrackStyles = React.useCallback(() => {
      var height = trackRef.current,
        thumb = thumbRef.current,
        isVisible = ref.current,
        hovered = ref3.current,
        dragging = ref4.current,
        isExpanded = hovered || dragging;
      if (height) {
        let visible = isVisible ? "true" : "false";
        hovered = hovered ? "true" : "false";
        dragging = dragging ? "true" : "false";
        let expanded = isExpanded ? "true" : "false",
          opacity = isVisible ? "1" : "0",
          pointerEvents = isVisible ? "auto" : "none";
        if (height.dataset.visible !== visible) {
          height.dataset.visible = visible;
        }
        if (height.dataset.hovered !== hovered) {
          height.dataset.hovered = hovered;
        }
        if (height.dataset.dragging !== dragging) {
          height.dataset.dragging = dragging;
        }
        if (height.dataset.expanded !== expanded) {
          height.dataset.expanded = expanded;
        }
        if (height.style.opacity !== opacity) {
          height.style.opacity = opacity;
        }
        if (height.style.pointerEvents !== pointerEvents) {
          height.style.pointerEvents = pointerEvents;
        }
        if (isVisible && height.style.transition) {
          height.style.transition = "";
        }
      }
      if (thumb) {
        height = isExpanded ? "10px" : "6px";
        if (isHorizontal) {
          if (thumb.style.height !== height) {
            thumb.style.height = height;
          }
        } else {
          if (thumb.style.width !== height) {
            thumb.style.width = height;
          }
        }
      }
    }, [isHorizontal]),
    cancelScrollAnimation = React.useCallback(() => {
      scrollAnimationRef.current?.cancel();
      scrollAnimationRef.current = null;
      sourceRef.current = null;
    }, []),
    ensureScrollAnimation = React.useCallback(() => {
      var source = viewportRef.current,
        thumb = thumbRef.current,
        scrollTimelineConstructor = getScrollTimelineConstructor();
      if (
        usesScrollTimeline &&
        source &&
        thumb &&
        scrollTimelineConstructor &&
        (!scrollAnimationRef.current || sourceRef.current !== source)
      ) {
        cancelScrollAnimation();
        var maxThumbOffset = thumbMetricsRef.current.maxThumbOffset;
        scrollAnimationRef.current = thumb.animate(
          buildThumbScrollKeyframes(isHorizontal, maxThumbOffset),
          {
            timeline: new scrollTimelineConstructor({
              source: source,
              axis: isHorizontal ? "x" : "y",
            }),
            fill: "both",
            easing: "linear",
          }
        );
        sourceRef.current = source;
        maxThumbOffsetRef.current = maxThumbOffset;
      }
    }, [viewportRef, usesScrollTimeline, isHorizontal, cancelScrollAnimation]),
    clearHideTimer = React.useCallback(() => {
      if (ref5.current !== null) {
        clearTimeout(ref5.current);
        ref5.current = null;
      }
    }, []),
    clearAfterHideTimer = React.useCallback(() => {
      if (ref6.current !== null) {
        clearTimeout(ref6.current);
        ref6.current = null;
      }
    }, []),
    scheduleAfterHide = React.useCallback(() => {
      if (ref7.current || scrollAnimationRef.current) {
        clearAfterHideTimer();
        ref6.current = setTimeout(() => {
          ref6.current = null;
          if (!ref.current) {
            cancelScrollAnimation();
            ref7.current?.();
          }
        }, 150);
      }
    }, [clearAfterHideTimer, cancelScrollAnimation]),
    isInteracting = React.useCallback(() => ref2.current || ref3.current || ref4.current, []),
    hideScrollbar = React.useCallback(() => {
      clearHideTimer();
      ref.current = false;
      var viewport = viewportRef.current;
      if (viewport) {
        scrollMetrics.pos = isHorizontal ? viewport.scrollLeft : viewport.scrollTop;
      }
      syncTrackStyles();
      scheduleAfterHide();
    }, [
      clearHideTimer,
      viewportRef,
      isHorizontal,
      scrollMetrics,
      syncTrackStyles,
      scheduleAfterHide,
    ]),
    scheduleHide = React.useCallback(() => {
      var scheduleNextCheck = () => {
        clearHideTimer();
        var elapsedMs = Date.now() - ref9.current;
        ref5.current = setTimeout(
          () => {
            ref5.current = null;
            var viewport = viewportRef.current;
            if (viewport && viewport.isConnected) {
              if (Date.now() - ref9.current < hideDelayMs) {
                scheduleNextCheck();
              } else {
                if (isInteracting()) {
                  if (ref.current) {
                    scheduleNextCheck();
                  }
                } else {
                  hideScrollbar();
                }
              }
            } else {
              ref2.current = false;
              ref3.current = false;
              hideScrollbar();
            }
          },
          elapsedMs > 0 && elapsedMs < hideDelayMs ? hideDelayMs - elapsedMs : hideDelayMs
        );
      };
      scheduleNextCheck();
    }, [clearHideTimer, hideDelayMs, viewportRef, isInteracting, hideScrollbar]),
    deactivateScrollbar = React.useCallback(() => {
      if (ref.current || ref3.current || ref4.current) {
        clearHideTimer();
        ref.current = false;
        ref3.current = false;
        ref4.current = false;
        syncTrackStyles();
        scheduleAfterHide();
      }
    }, [clearHideTimer, syncTrackStyles, scheduleAfterHide]),
    forceHideScrollbar = React.useCallback(() => {
      var wasVisible = ref.current || ref6.current !== null;
      if (wasVisible || ref2.current || ref3.current || ref4.current) {
        clearHideTimer();
        clearAfterHideTimer();
        ref.current = false;
        ref2.current = false;
        ref3.current = false;
        ref4.current = false;
        ref8.current = null;
        if (wasVisible && trackRef.current) trackRef.current.style.transition = "none";
        if ((wasVisible = viewportRef.current))
          syncViewportScrollMetrics(wasVisible, isHorizontal, scrollMetrics);
        syncTrackStyles();
        cancelScrollAnimation();
        ref7.current?.();
      }
    }, [
      clearHideTimer,
      clearAfterHideTimer,
      viewportRef,
      isHorizontal,
      scrollMetrics,
      syncTrackStyles,
      cancelScrollAnimation,
    ]),
    updateScrollbarLayout = React.useCallback(
      (applyTransform = !usesScrollTimeline || !scrollAnimationRef.current) => {
        var left = viewportRef.current;
        if (!left || (isFloating && !left.isConnected)) {
          deactivateScrollbar();
          if (!(!isFloating || (left && left.isConnected))) {
            clearAfterHideTimer();
            ref7.current?.();
          }
          return false;
        }
        if (isScrollbarViewportOccluded(left)) {
          forceHideScrollbar();
          return false;
        }
        var pos = isHorizontal ? left.scrollLeft : left.scrollTop,
          maxScrollPos = isHorizontal ? left.scrollWidth : left.scrollHeight,
          maxThumbOffset = isHorizontal ? left.clientWidth : left.clientHeight;
        scrollMetrics.pos = pos;
        scrollMetrics.scrollLength = maxScrollPos;
        scrollMetrics.clientLength = maxThumbOffset;
        if (!(maxThumbOffset > 0 && maxScrollPos > maxThumbOffset + 1)) {
          deactivateScrollbar();
          return false;
        }
        var thumbSize = trackRef.current;
        if (isFloating && thumbSize) {
          var length = left.getBoundingClientRect();
          if (isHorizontal) {
            var top = length.top + left.clientTop + (left.clientHeight || length.height) - 2 - 12;
            left = length.left + left.clientLeft + 2;
          } else {
            var prevRect = left.clientWidth || length.width;
            top = length.top + left.clientTop + 2;
            left = length.left + left.clientLeft + prevRect - 2 - 12;
          }
          length = Math.max(0, maxThumbOffset - 4);
          prevRect = trackRectRef.current;
          if (!(
            prevRect &&
            prevRect.top === top &&
            prevRect.left === left &&
            prevRect.length === length
          )) {
            trackRectRef.current = {
              top: top,
              left: left,
              length: length,
            };
            thumbSize.style.top = `${top}px`;
            thumbSize.style.left = `${left}px`;
            if (isHorizontal) {
              thumbSize.style.width = `${length}px`;
            } else {
              thumbSize.style.height = `${length}px`;
            }
          }
        }
        top = Math.max(0, maxThumbOffset - 4);
        thumbSize = Math.min(
          top,
          Math.max(28, Math.round(maxScrollPos > 0 ? (maxThumbOffset / maxScrollPos) * top : 0))
        );
        maxScrollPos = Math.max(1, maxScrollPos - maxThumbOffset);
        maxThumbOffset = Math.max(0, top - thumbSize);
        pos = Math.round(Math.min(1, Math.max(0, pos / maxScrollPos)) * maxThumbOffset);
        thumbMetricsRef.current = {
          maxScrollPos: maxScrollPos,
          maxThumbOffset: maxThumbOffset,
          thumbSize: thumbSize,
        };
        if (
          (maxScrollPos = scrollAnimationRef.current) &&
          maxThumbOffsetRef.current !== maxThumbOffset
        ) {
          maxScrollPos.effect?.setKeyframes(
            buildThumbScrollKeyframes(isHorizontal, maxThumbOffset)
          );
          maxThumbOffsetRef.current = maxThumbOffset;
        }
        if ((maxScrollPos = thumbRef.current)) {
          maxThumbOffset = `${thumbSize}px`;
          if (isHorizontal) {
            if (maxScrollPos.style.width !== maxThumbOffset)
              maxScrollPos.style.width = maxThumbOffset;
          } else if (maxScrollPos.style.height !== maxThumbOffset)
            maxScrollPos.style.height = maxThumbOffset;
          pos = isHorizontal ? `translate(${pos}px, 0px)` : `translate(0px, ${pos}px)`;
          if (applyTransform && maxScrollPos.style.transform !== pos)
            maxScrollPos.style.transform = pos;
        }
        return true;
      },
      [
        viewportRef,
        isFloating,
        isHorizontal,
        usesScrollTimeline,
        scrollMetrics,
        deactivateScrollbar,
        forceHideScrollbar,
        clearAfterHideTimer,
      ]
    ),
    showScrollbar = React.useCallback(() => {
      if (!updateScrollbarLayout(true)) return false;
      ensureScrollAnimation();
      clearAfterHideTimer();
      clearHideTimer();
      ref.current = true;
      syncTrackStyles();
      scheduleHide();
      return true;
    }, [
      updateScrollbarLayout,
      ensureScrollAnimation,
      clearAfterHideTimer,
      clearHideTimer,
      syncTrackStyles,
      scheduleHide,
    ]),
    showOnScroll = React.useCallback(() => {
      if (showScrollbar()) {
        ref9.current = Date.now();
        if (!isInteracting()) {
          scheduleHide();
        }
      }
    }, [showScrollbar, isInteracting, scheduleHide]),
    requestHide = React.useCallback(() => {
      ref2.current = false;
      if (!(ref3.current || ref4.current || !ref.current)) {
        if (Date.now() - ref9.current < hideDelayMs) {
          scheduleHide();
        } else {
          hideScrollbar();
        }
      }
    }, [hideDelayMs, scheduleHide, hideScrollbar]),
    triggerViewportHide = React.useCallback(() => {
      var hideCallbacks = viewportRef.current;
      if ((hideCallbacks = hideCallbacks ? scrollbarHideCallbacks.get(hideCallbacks) : undefined))
        for (let hideCallback of hideCallbacks) hideCallback();
      else requestHide();
    }, [viewportRef, requestHide]);
  React.useLayoutEffect(() => {
    syncTrackStyles();
    if (ref.current) {
      updateScrollbarLayout();
    }
  }, [syncTrackStyles, updateScrollbarLayout]);
  React.useEffect(() => {
    if (ref.current) {
      scheduleHide();
    }
  }, [scheduleHide]);
  React.useEffect(() => registerScrollInputTracker(), []);
  React.useLayoutEffect(() => {
    var viewport = viewportRef.current;
    if (viewport && !isFloating) {
      registerManagedScrollbar(viewport, orientation);
      return () => {
        unregisterManagedScrollbar(viewport, orientation);
      };
    }
  }, [viewportRef, isFloating, orientation]);
  React.useEffect(() => {
    var viewport = viewportRef.current;
    if (viewport) {
      if (!isFloating) {
        registerManagedScrollbar(viewport, orientation);
      }
      var track = trackRef.current;
      if (track) {
        scrollbarTrackToViewport.set(track, viewport);
      }
      var viewportHideCallbacks = scrollbarHideCallbacks.get(viewport);
      if (!viewportHideCallbacks) {
        viewportHideCallbacks = new Set();
        scrollbarHideCallbacks.set(viewport, viewportHideCallbacks);
      }
      viewportHideCallbacks.add(requestHide);
      var axis = isHorizontal ? "x" : "y";
      syncViewportScrollMetrics(viewport, isHorizontal, scrollMetrics);
      var unobserveResize = observeViewportResize(viewport, contentRef?.current ?? null, () => {
          if (ref.current || ref2.current || ref3.current) {
            let isCurrentlyVisible = ref.current;
            if ((!ref2.current && !ref3.current) || isCurrentlyVisible) {
              if (updateScrollbarLayout(!isCurrentlyVisible || !usesScrollTimeline)) {
                ensureScrollAnimation();
              }
            } else {
              showScrollbar();
            }
          }
        }),
        unregisterTransitions = registerTransitionTracker(),
        unsubscribeTransitions = subscribeTransitionChanges(() => {
          if (isScrollbarViewportOccluded(viewport)) {
            forceHideScrollbar();
          }
        }),
        handleViewportEnter = (enterEvent) => {
          if (!(
            enterEvent.pointerType === "touch" ||
            isScrollbarViewportOccluded(viewport) ||
            (ref2.current && ref.current && ref6.current === null)
          )) {
            ref2.current = true;
            showScrollbar();
          }
        },
        handleViewportOver = (overEvent) => {
          if (!(ref2.current && ref6.current === null)) {
            handleViewportEnter(overEvent);
          }
        },
        handleViewportLeave = (leaveEvent) => {
          if (leaveEvent.pointerType !== "touch") {
            var track = trackRef.current;
            if (
              leaveEvent.relatedTarget instanceof Node &&
              track &&
              track.contains(leaveEvent.relatedTarget)
            ) {
              ref2.current = false;
              ref3.current = true;
              syncTrackStyles();
            } else {
              if (
                !isScrollbarViewportOccluded(viewport) &&
                isTargetInViewportOrScrollbar(viewport, leaveEvent.relatedTarget)
              ) {
                ref2.current = true;
              } else {
                requestHide();
              }
            }
          }
        };
      viewport.addEventListener("pointerenter", handleViewportEnter, {
        passive: true,
      });
      viewport.addEventListener("pointerover", handleViewportOver, {
        passive: true,
      });
      viewport.addEventListener("pointerleave", handleViewportLeave, {
        passive: true,
      });
      var handleViewportScroll = () => {
        if (ref.current) {
          if (!usesScrollTimeline) {
            updateScrollbarLayout();
          }
          var activeScrollInput = getActiveScrollInput();
          if (!(
            (activeScrollInput && !activeScrollInput[axis]) ||
            (!isHorizontal && isProgrammaticAutoScroll(viewport))
          )) {
            ref9.current = Date.now();
          }
        } else {
          activeScrollInput = getActiveScrollInput();
          if (!activeScrollInput?.[axis] || (!isHorizontal && isProgrammaticAutoScroll(viewport)))
            scrollMetrics.pos = null;
          else if (isScrollbarViewportOccluded(viewport))
            syncViewportScrollMetrics(viewport, isHorizontal, scrollMetrics);
          else {
            var { isUserScroll: isUserScroll, next: next } = detectUserScrollChange(
              activeScrollInput,
              scrollMetrics,
              isHorizontal ? viewport.scrollLeft : viewport.scrollTop,
              isHorizontal ? viewport.scrollWidth : viewport.scrollHeight,
              isHorizontal ? viewport.clientWidth : viewport.clientHeight,
              performance.now()
            );
            Object.assign(scrollMetrics, next);
            if (isUserScroll) {
              showOnScroll();
            }
          }
        }
      };
      viewport.addEventListener("scroll", handleViewportScroll, {
        passive: true,
      });
      var handleTrackWheel = (wheelEvent) => {
        if (!wheelEvent.ctrlKey) {
          var canScrollY = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
          canScrollY =
            wheelEvent.deltaY !== 0 &&
            ((wheelEvent.deltaY < 0 && viewport.scrollTop > 0) ||
              (wheelEvent.deltaY > 0 && viewport.scrollTop < canScrollY));
          var canScrollX = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
          canScrollX =
            wheelEvent.deltaX !== 0 &&
            ((wheelEvent.deltaX < 0 && viewport.scrollLeft > 0) ||
              (wheelEvent.deltaX > 0 && viewport.scrollLeft < canScrollX));
          if (canScrollY || canScrollX) {
            wheelEvent.preventDefault();
            if (canScrollY) viewport.scrollTop += wheelEvent.deltaY;
            if (canScrollX) viewport.scrollLeft += wheelEvent.deltaX;
          }
        }
      };
      track?.addEventListener("wheel", handleTrackWheel, {
        passive: false,
      });
      var handleDocumentScroll = (scrollEvent) => {
          if (!(
            scrollEvent.target === viewport ||
            !ref.current ||
            (scrollEvent.target instanceof Node && !scrollEvent.target.contains(viewport))
          )) {
            if (
              ref4.current ||
              ref3.current ||
              !(Date.now() - ref9.current >= hideDelayMs) ||
              getActiveScrollInput() === null ||
              (scrollEvent.target instanceof HTMLElement &&
                isProgrammaticAutoScroll(scrollEvent.target))
            ) {
              updateScrollbarLayout();
            } else {
              ref2.current = false;
              hideScrollbar();
            }
          }
        },
        handleWindowResize = () => {
          if (ref.current) {
            updateScrollbarLayout();
          }
        };
      if (isFloating) {
        document.addEventListener("scroll", handleDocumentScroll, {
          capture: true,
          passive: true,
        });
        window.addEventListener("resize", handleWindowResize, {
          passive: true,
        });
      }
      if (ref.current && updateScrollbarLayout(true)) {
        ensureScrollAnimation();
        ref9.current = Date.now();
        scheduleHide();
      }
      return () => {
        if (!isFloating) {
          unregisterManagedScrollbar(viewport, orientation);
        }
        if (track) {
          scrollbarTrackToViewport.delete(track);
        }
        viewportHideCallbacks.delete(requestHide);
        if (viewportHideCallbacks.size === 0) {
          scrollbarHideCallbacks.delete(viewport);
        }
        viewport.removeEventListener("scroll", handleViewportScroll);
        viewport.removeEventListener("pointerenter", handleViewportEnter);
        viewport.removeEventListener("pointerover", handleViewportOver);
        viewport.removeEventListener("pointerleave", handleViewportLeave);
        track?.removeEventListener("wheel", handleTrackWheel);
        if (isFloating) {
          document.removeEventListener("scroll", handleDocumentScroll, {
            capture: true,
          });
          window.removeEventListener("resize", handleWindowResize);
        }
        unsubscribeTransitions();
        unregisterTransitions();
        unobserveResize();
        clearHideTimer();
        clearAfterHideTimer();
        cancelScrollAnimation();
      };
    }
  }, [
    viewportRef,
    contentRef,
    isFloating,
    orientation,
    isHorizontal,
    hideDelayMs,
    usesScrollTimeline,
    scrollMetrics,
    updateScrollbarLayout,
    syncTrackStyles,
    showScrollbar,
    ensureScrollAnimation,
    cancelScrollAnimation,
    showOnScroll,
    requestHide,
    scheduleHide,
    hideScrollbar,
    forceHideScrollbar,
    isInteracting,
    clearHideTimer,
    clearAfterHideTimer,
  ]);
  onPointerEnter = React.useCallback(
    (event) => {
      if (event.pointerType !== "touch" && showScrollbar()) {
        ref2.current = false;
        ref3.current = true;
        syncTrackStyles();
      }
    },
    [showScrollbar, syncTrackStyles]
  );
  var onPointerLeave = React.useCallback(
      (current) => {
        if (current.pointerType !== "touch") {
          ref3.current = false;
          var viewport = viewportRef.current;
          current =
            !!viewport &&
            !isScrollbarViewportOccluded(viewport) &&
            isTargetInViewportOrScrollbar(viewport, current.relatedTarget);
          ref2.current = current;
          syncTrackStyles();
          if (!current) {
            triggerViewportHide();
          }
        }
      },
      [viewportRef, syncTrackStyles, triggerViewportHide]
    ),
    onPointerDown = React.useCallback(
      (event) => {
        if (event.button === 0 && ref.current) {
          var viewport = viewportRef.current;
          if (viewport && updateScrollbarLayout(true)) {
            ensureScrollAnimation();
            event.preventDefault();
            event.stopPropagation();
            if (document.hasFocus() && !viewport.contains(document.activeElement)) {
              viewport.focus({
                preventScroll: true,
              });
            }
            var startCoord = isHorizontal ? event.clientX : event.clientY;
            if (event.target === event.currentTarget) {
              var scrollLeft = event.currentTarget.getBoundingClientRect();
              scrollLeft = startCoord - (isHorizontal ? scrollLeft.left : scrollLeft.top);
              var thumbMetrics = thumbMetricsRef.current;
              let maxScrollPos = thumbMetrics.maxScrollPos,
                maxThumbOffset = thumbMetrics.maxThumbOffset;
              thumbMetrics = thumbMetrics.thumbSize;
              if (maxThumbOffset > 0) {
                scrollLeft =
                  (Math.min(maxThumbOffset, Math.max(0, scrollLeft - thumbMetrics / 2)) /
                    maxThumbOffset) *
                  maxScrollPos;
                if (isHorizontal) {
                  viewport.scrollLeft = scrollLeft;
                } else {
                  viewport.scrollTop = scrollLeft;
                }
                scrollMetrics.pos = isHorizontal ? viewport.scrollLeft : viewport.scrollTop;
                updateScrollbarLayout(true);
              }
            }
            try {
              event.currentTarget.setPointerCapture(event.pointerId);
            } catch {}
            clearAfterHideTimer();
            clearHideTimer();
            ref9.current = Date.now();
            ref4.current = true;
            ref8.current = {
              startCoord: startCoord,
              startScrollPos: isHorizontal ? viewport.scrollLeft : viewport.scrollTop,
            };
            syncTrackStyles();
          }
        }
      },
      [
        viewportRef,
        isHorizontal,
        scrollMetrics,
        updateScrollbarLayout,
        ensureScrollAnimation,
        clearAfterHideTimer,
        clearHideTimer,
        syncTrackStyles,
      ]
    ),
    onPointerMove = React.useCallback(
      (scrollLeft) => {
        if (ref4.current && ref8.current) {
          var viewport = viewportRef.current;
          if (viewport) {
            var metrics = thumbMetricsRef.current,
              maxThumbOffset = metrics.maxThumbOffset;
            if (!(maxThumbOffset <= 0)) {
              scrollLeft =
                ref8.current.startScrollPos +
                (((isHorizontal ? scrollLeft.clientX : scrollLeft.clientY) -
                  ref8.current.startCoord) /
                  maxThumbOffset) *
                  metrics.maxScrollPos;
              if (isHorizontal) {
                viewport.scrollLeft = scrollLeft;
              } else {
                viewport.scrollTop = scrollLeft;
              }
              ref9.current = Date.now();
              if (!usesScrollTimeline) {
                updateScrollbarLayout();
              }
            }
          }
        }
      },
      [viewportRef, isHorizontal, usesScrollTimeline, updateScrollbarLayout]
    ),
    finishDrag = React.useCallback(() => {
      if (ref4.current) {
        ref4.current = false;
        ref8.current = null;
        ref9.current = Date.now();
        syncTrackStyles();
        if (!isInteracting() && ref.current) {
          scheduleHide();
        }
      }
    }, [syncTrackStyles, isInteracting, scheduleHide]),
    onPointerUp = React.useCallback(
      (event) => {
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
        finishDrag();
      },
      [finishDrag]
    ),
    onPointerCancel = React.useCallback(
      (event) => {
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
        ref3.current = false;
        if (ref4.current) {
          finishDrag();
        } else {
          syncTrackStyles();
          triggerViewportHide();
        }
      },
      [finishDrag, syncTrackStyles, triggerViewportHide]
    ),
    onLostPointerCapture = React.useCallback(() => {
      if (ref4.current) {
        ref3.current = false;
        finishDrag();
      }
    }, [finishDrag]),
    onClick = React.useCallback((event) => {
      event.stopPropagation();
    }, []);
  return {
    trackRef: trackRef,
    thumbRef: thumbRef,
    trackProps: {
      onPointerEnter: onPointerEnter,
      onPointerLeave: onPointerLeave,
      onPointerDown: onPointerDown,
      onPointerMove: onPointerMove,
      onPointerUp: onPointerUp,
      onPointerCancel: onPointerCancel,
      onLostPointerCapture: onLostPointerCapture,
      onClick: onClick,
    },
  };
}
function getOrCreateViewportScrollState(viewport) {
  var scrollState = viewportScrollStates.get(viewport);
  if (!scrollState) {
    scrollState = {
      x: createScrollMetricState(),
      y: createScrollMetricState(),
    };
    viewportScrollStates.set(viewport, scrollState);
  }
  return scrollState;
}
export function OverlayScrollbarsManager({ hideDelayMs: hideDelayMs } = {}) {
  var [current, setCurrent] = React.useState([]),
    ref = React.useRef(new Map()),
    onMount = React.useCallback((el, orientation) => {
      if ((el = ref.current.get(el))) {
        el.orientations.delete(orientation);
        if (el.orientations.size === 0) el.cleanup();
      }
    }, []);
  React.useLayoutEffect(() => {
    if (typeof document !== "undefined") {
      overlayScrollbarsClassRefCount += 1;
      document.documentElement.classList.add("overlay-scrollbars");
      return () => {
        overlayScrollbarsClassRefCount = Math.max(0, overlayScrollbarsClassRefCount - 1);
        if (overlayScrollbarsClassRefCount === 0) {
          document.documentElement.classList.remove("overlay-scrollbars");
        }
      };
    }
  }, []);
  var onDismiss = React.useCallback((el, orientation) => {
      if (el.isConnected)
        if (hasManagedScrollbar(el)) {
          if (orientation === "horizontal") viewportScrollLeftMap.set(el, el.scrollLeft);
        } else {
          let orCreateViewportScrollState = getOrCreateViewportScrollState(el),
            isHorizontal = orientation === "horizontal";
          syncViewportScrollMetrics(
            el,
            isHorizontal,
            isHorizontal ? orCreateViewportScrollState.x : orCreateViewportScrollState.y
          );
        }
      setCurrent((prev) =>
        prev.some((item) => item.el === el && item.orientation === orientation)
          ? prev.filter((item) => !(item.el === el && item.orientation === orientation))
          : prev
      );
    }, []),
    ref2 = React.useRef(current);
  React.useLayoutEffect(() => {
    ref2.current = current;
  }, [current]);
  React.useEffect(() => {
    if (typeof document !== "undefined") {
      var isScrollbarActive = (targetEl, targetOrientation) =>
          ref2.current.some(
            (item) => item.el === targetEl && item.orientation === targetOrientation
          ),
        activateScrollbars = (el, requestedOrientations, hoveredOnMount = false) => {
          var hoverEntries = ref.current,
            newOrientations = requestedOrientations.filter((item) => !isScrollbarActive(el, item));
          if (hoveredOnMount && newOrientations.length > 0) {
            let existingEntry = hoverEntries.get(el);
            existingEntry?.cleanup();
            let orientations = new Set([
                ...(existingEntry?.orientations ?? []),
                ...newOrientations,
              ]),
              cleanup = () => {
                el.removeEventListener("pointerleave", handlePointerLeave);
                hoverEntries.delete(el);
              },
              handlePointerLeave = (event) => {
                if (!(
                  event.pointerType === "touch" ||
                  isTargetInViewportOrScrollbar(el, event.relatedTarget)
                )) {
                  cleanup();
                  setCurrent((prev) =>
                    prev.some((item) => item.el === el && orientations.has(item.orientation))
                      ? prev.filter(
                          (item) => !(item.el === el && orientations.has(item.orientation))
                        )
                      : prev
                  );
                }
              };
            hoverEntries.set(el, {
              orientations: orientations,
              cleanup: cleanup,
            });
            el.addEventListener("pointerleave", handlePointerLeave, {
              passive: true,
            });
          }
          setCurrent((prevItems) => {
            for (var nextItems of prevItems) {
              if (!nextItems.el.isConnected) hoverEntries.get(nextItems.el)?.cleanup();
            }
            nextItems = prevItems.filter((item) => item.el.isConnected);
            var changed = nextItems.length !== prevItems.length;
            for (let orientation of requestedOrientations) {
              let index = nextItems.findIndex(
                (item) => item.el === el && item.orientation === orientation
              );
              if (index === -1) {
                nextItems = [
                  ...nextItems,
                  {
                    el: el,
                    orientation: orientation,
                    hoveredOnMount: hoveredOnMount,
                  },
                ];
                changed = true;
              } else {
                if (hoveredOnMount && !nextItems[index].hoveredOnMount) {
                  nextItems = nextItems.map((item, index2) =>
                    index2 === index
                      ? {
                          ...item,
                          hoveredOnMount: true,
                        }
                      : item
                  );
                  changed = true;
                }
              }
            }
            return changed ? nextItems : prevItems;
          });
        },
        handleDocumentScroll = (event) => {
          event = event.target;
          if (event instanceof HTMLElement)
            if (hasManagedScrollbar(event)) {
              if (
                !hasManagedScrollbar(event, "horizontal") &&
                !isScrollbarActive(event, "horizontal") &&
                getActiveScrollInput()?.x
              ) {
                var w = event.scrollLeft,
                  x = viewportScrollLeftMap.get(event) ?? 0;
                viewportScrollLeftMap.set(event, w);
                if (
                  Math.abs(w - x) >= 0.5 &&
                  event.scrollWidth > event.clientWidth + 1 &&
                  !isScrollbarViewportOccluded(event) &&
                  !/^(hidden|clip)$/.test(window.getComputedStyle(event).overflowX)
                ) {
                  activateScrollbars(event, ["horizontal"]);
                }
              }
            } else {
              w = getActiveScrollInput();
              var y = !!w?.y && !isScrollbarActive(event, "vertical"),
                z = !!w?.x && !isScrollbarActive(event, "horizontal");
              if (y && isProgrammaticAutoScroll(event)) {
                y = false;
              }
              x = getOrCreateViewportScrollState(event);
              if (!y) {
                x.y.pos = null;
              }
              if (!z) {
                x.x.pos = null;
              }
              if (
                w &&
                (y || z) &&
                !event.classList.contains("scrollbar-none") &&
                !event.closest(
                  ".monaco-editor, .xterm, .md-table-scroll, [data-overlay-scrollbar-track]"
                )
              )
                if (isScrollbarViewportOccluded(event)) {
                  if (y) syncViewportScrollMetrics(event, false, x.y);
                  if (z) syncViewportScrollMetrics(event, true, x.x);
                } else {
                  var now = performance.now(),
                    orientationsToShow = [],
                    computedStyle = null,
                    hasOverflow = (scrollLength, clientLength) =>
                      clientLength > 0 && scrollLength > clientLength + 1;
                  if (y) {
                    y = event.scrollHeight;
                    let clientHeight = event.clientHeight,
                      { isUserScroll: isUserScroll, next: next } = detectUserScrollChange(
                        w,
                        x.y,
                        event.scrollTop,
                        y,
                        clientHeight,
                        now
                      );
                    x.y = next;
                    if (isUserScroll && hasOverflow(y, clientHeight)) {
                      computedStyle = window.getComputedStyle(event);
                      if (
                        computedStyle.overflowY !== "hidden" &&
                        computedStyle.overflowY !== "clip"
                      ) {
                        orientationsToShow.push("vertical");
                      }
                    }
                  }
                  if (z) {
                    z = event.scrollWidth;
                    y = event.clientWidth;
                    let { isUserScroll: isUserScroll, next: next } = detectUserScrollChange(
                      w,
                      x.x,
                      event.scrollLeft,
                      z,
                      y,
                      now
                    );
                    x.x = next;
                    if (isUserScroll && hasOverflow(z, y)) {
                      computedStyle = computedStyle ?? window.getComputedStyle(event);
                      if (
                        computedStyle.overflowX !== "hidden" &&
                        computedStyle.overflowX !== "clip"
                      ) {
                        orientationsToShow.push("horizontal");
                      }
                    }
                  }
                  if (orientationsToShow.length !== 0) {
                    activateScrollbars(event, orientationsToShow);
                  }
                }
            }
        },
        unregisterTransitions = registerTransitionTracker(),
        unregisterScrollInput = registerScrollInputTracker();
      document.addEventListener("scroll", handleDocumentScroll, {
        capture: true,
        passive: true,
      });
      var isScrollableOverflow = (overflow) =>
          overflow === "auto" || overflow === "scroll" || overflow === "overlay",
        handlePointerOver = (event) => {
          if (event.pointerType !== "touch") {
            for (
              var el = event.target instanceof Element ? event.target : null;
              el && !(el instanceof HTMLElement);
            )
              el = el.parentElement;
            if (
              el &&
              !el.closest(
                ".monaco-editor, .xterm, .md-table-scroll, [data-overlay-scrollbar-track], textarea"
              )
            )
              for (
                event = event.relatedTarget instanceof Node ? event.relatedTarget : null;
                el &&
                el !== document.body &&
                el !== document.documentElement &&
                !el.classList.contains("scrollbar-none");
              ) {
                var checkVertical = !hasManagedScrollbar(el, "vertical"),
                  y = !hasManagedScrollbar(el, "horizontal");
                if (!checkVertical && !y) break;
                var z = window.getComputedStyle(el);
                checkVertical = checkVertical && isScrollableOverflow(z.overflowY);
                z = y && isScrollableOverflow(z.overflowX);
                if (checkVertical || z) {
                  y = checkVertical && el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 1;
                  z = z && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1;
                  if (y || z) {
                    if (isScrollbarViewportOccluded(el)) break;
                    event = [];
                    if (y && !isScrollbarActive(el, "vertical")) {
                      event.push("vertical");
                    }
                    if (z && !isScrollbarActive(el, "horizontal")) {
                      event.push("horizontal");
                    }
                    if (event.length > 0) {
                      activateScrollbars(el, event, true);
                    }
                    break;
                  }
                }
                if (hasManagedScrollbar(el) || (event && el.contains(event))) break;
                el = el.parentElement;
              }
          }
        };
      document.addEventListener("pointerover", handlePointerOver, {
        capture: true,
        passive: true,
      });
      var hoverMap = ref.current;
      return () => {
        for (let entry of hoverMap.values()) entry.cleanup();
        unregisterTransitions();
        unregisterScrollInput();
        document.removeEventListener("scroll", handleDocumentScroll, {
          capture: true,
        });
        document.removeEventListener("pointerover", handlePointerOver, {
          capture: true,
        });
      };
    }
  }, []);
  return current.length !== 0 && typeof document !== "undefined" && document.body ? (
    <>
      {ReactDOM.createPortal(
        <>
          {current.map((item) => {
            var createElement = React.createElement,
              el = item.el,
              elementId = scrollbarElementIds.get(el);
            if (elementId === undefined) {
              elementId = nextScrollbarElementId++;
              scrollbarElementIds.set(el, elementId);
            }
            return createElement.call(React, FloatingOverlayScrollbar, {
              key: `${elementId}-${item.orientation}`,
              target: item.el,
              orientation: item.orientation,
              hideDelayMs: hideDelayMs,
              hoveredOnMount: item.hoveredOnMount,
              onMount: onMount,
              onDismiss: onDismiss,
            });
          })}
        </>,
        document.body
      )}
    </>
  ) : null;
}
function UploadFileIcon({ className: className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={16}
      height={16}
      viewBox="0 -960 960 960"
      fill="currentColor"
      className={className}
    >
      <path d="M440-200h80v-167l64 64 56-57-160-160-160 160 56 57 64-64v167ZM240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80H240Zm280-520v-200H240v640h480v-440H520ZM240-800v200-200 640-640Z" />
    </svg>
  );
}
function NotConnectedBadge() {
  return <span className="text-sm text-muted-foreground">Not connected</span>;
}
function getDisconnectedPluginIds(plugins) {
  return new Set(
    (plugins ?? [])
      .filter(
        (item) =>
          item.authRequired && !item.connections?.some((connection) => connection.state === 1)
      )
      .map((item) => item.pluginId)
  );
}
function ProjectResourceLink({ href: href, children: children }) {
  var handleClick = usePreviewLinkClickHandler(href);
  return (
    <LinkWrapper href={href} as="span" className="flex min-w-0">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="resource-link"
        onClick={handleClick}
        className="flex min-w-0 hover:underline"
      >
        {children}
      </a>
    </LinkWrapper>
  );
}
function DisconnectedPluginRows({ resources: resources }) {
  var { plugins: plugins } = useRemotePlugins(),
    { connectResourceProvider: connectResourceProvider } = useResourceCallbacks(),
    recordError = useRecordError();
  if (!plugins || !connectResourceProvider) return null;
  var map = new Map();
  for (let { resource: resource } of resources) {
    if (resource.type === 4)
      map.set(normalizeProviderType(resource.providerType), resource.providerType);
  }
  return (
    <>
      {plugins.map((item) => {
        var providerType = map.get(item.name);
        if (!providerType || !item.authRequired || item.isAuthenticated || !item.authorizeUri)
          return null;
        var displayName = item.displayName || item.name;
        return (
          <ResourceRowContainer
            key={item.name}
            icon={<ResourceIcon iconUrl={item.logo} />}
            action={
              <Button
                size="xs"
                variant="secondary"
                aria-label={`Connect ${displayName}`}
                data-testid={`resource-connect-${item.name}`}
                onClick={() => {
                  connectResourceProvider(providerType).catch((error) => {
                    recordError(uiErrorIds.PLUGIN_OPEN_PAGE_FAILED, error);
                  });
                }}
              >
                Connect
              </Button>
            }
          >
            <span>{displayName}</span>
            <span className="text-sm text-muted-foreground">Not connected</span>
          </ResourceRowContainer>
        );
      })}
    </>
  );
}
function isSearchParamEnabled(paramName) {
  if (typeof window === "undefined") return false;
  paramName = new URLSearchParams(window.location.search).get(paramName);
  return paramName === "1" || paramName === "true";
}
function noopUnsubscribe3() {}
export function useCloudResourceDisclosure(enabled) {
  var storageService = useAgentManagerServices()?.core.storageService,
    [resetDisclosure] = React.useState(() => isSearchParamEnabled("resetDisclosure")),
    [showDisclosure] = React.useState(() => isSearchParamEnabled("showDisclosure"));
  React.useEffect(() => {
    if (
      resetDisclosure &&
      (storageService && storageService?.remove("jetski.onboarding.cloudResourceDisclosureSeen"),
      typeof window !== "undefined")
    ) {
      var searchParams = new URLSearchParams(window.location.search);
      if (searchParams.has("resetDisclosure")) {
        searchParams.delete("resetDisclosure");
        searchParams = searchParams.toString();
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${searchParams ? `?${searchParams}` : ""}${window.location.hash}`
        );
      }
    }
  }, [resetDisclosure, storageService]);
  var [isDismissed, setIsDismissed] = React.useState(false),
    [isManualOpen, setIsManualOpen] = React.useState(() => enabled && showDisclosure),
    [isPendingOpen, setIsPendingOpen] = React.useState(false),
    open = React.useCallback(
      (onStoreChange) =>
        storageService?.onDidChange((changes) => {
          if (changes["jetski.onboarding.cloudResourceDisclosureSeen"] === "true") {
            setIsDismissed(true);
            setIsManualOpen(false);
            setIsPendingOpen(false);
          }
          onStoreChange();
        }) ?? noopUnsubscribe3,
      [storageService]
    ),
    hasSeenDisclosure = React.useSyncExternalStore(
      open,
      () => storageService?.get("jetski.onboarding.cloudResourceDisclosureSeen") === "true"
    );
  open = React.useCallback(() => {
    setIsManualOpen(true);
  }, []);
  var dismiss = React.useCallback(() => {
      setIsDismissed(true);
      setIsManualOpen(false);
      setIsPendingOpen(false);
      storageService?.store("jetski.onboarding.cloudResourceDisclosureSeen", "true");
    }, [storageService]),
    notifyResourceAdded = React.useCallback(() => {
      if (enabled) {
        if (!((!storageService && !resetDisclosure) || hasSeenDisclosure || isDismissed)) {
          setIsPendingOpen(true);
        }
      }
    }, [enabled, storageService, resetDisclosure, hasSeenDisclosure, isDismissed]);
  return {
    isOpen: isManualOpen || (isPendingOpen && !hasSeenDisclosure && !isDismissed),
    open: open,
    dismiss: dismiss,
    notifyResourceAdded: notifyResourceAdded,
  };
}
function useQuickPick() {
  var dispatch = useDispatch();
  return {
    show: React.useCallback(
      (items, options) => {
        var activeQuickPick = __S.Kz;
        if (activeQuickPick) {
          activeQuickPick.resolve(undefined);
          __S.Kz = undefined;
        }
        return new Promise((resolve) => {
          var id = `qp-${nextQuickPickId++}`;
          __S.Kz = {
            id: id,
            resolve: resolve,
          };
          dispatch(
            showQuickPickAction({
              id: id,
              items: items,
              options: options,
            })
          );
        });
      },
      [dispatch]
    ),
  };
}
export function useSelectedEnvironmentId(projectId) {
  var selector = useSelector((state) =>
    projectId ? state.newConvoResourceSelector.selectedEnvironmentByProject[projectId] : undefined
  );
  return selector?.type === "environment" ? selector.id : undefined;
}
export function useIsMagicWorkspaceSelected(a) {
  var magicWorkspaceEnabled =
      useFeatureManager().get("projectsCustomizations")?.magicWorkspaceEnabled ?? false,
    selector = useSelector(
      (state) => state.newConvoResourceSelector?.isMagicWorkspaceSelected ?? false
    );
  return magicWorkspaceEnabled ? !a && selector : false;
}
export function useInlineRename(value, onRename) {
  var [isEditing, setIsEditing] = React.useState(false),
    [editValue, setEditValue] = React.useState(value),
    inputRef = React.useRef(null),
    ref = React.useRef(null),
    ref2 = React.useRef(false),
    ref3 = React.useRef(editValue);
  ref3.current = editValue;
  var ref4 = React.useRef(isEditing);
  ref4.current = isEditing;
  if (!(
    ref.current === null ||
    (value !== ref.current && value !== ref.current.replace(/\s+/g, " ").trim())
  )) {
    ref.current = null;
  }
  if (!(isEditing || editValue === value || ref.current !== null)) {
    setEditValue(value);
  }
  var startEditing = React.useCallback(() => {
      ref2.current = false;
      setEditValue(ref.current ?? value);
      setIsEditing(true);
      requestAnimationFrame(() => inputRef.current?.select());
    }, [value]),
    handleBlur = React.useCallback(async () => {
      if (ref2.current) ref2.current = false;
      else {
        setIsEditing(false);
        var prevValue = ref.current ?? value,
          current = ref3.current.trim();
        if (current && current !== prevValue) {
          ref.current = current;
          setEditValue(current);
          try {
            await onRename(current);
          } catch {
            undefined;
            if (ref.current === current) {
              ref.current = null;
              if (!ref4.current) {
                setEditValue(value);
              }
            }
          }
        } else setEditValue(prevValue);
      }
    }, [value, onRename]),
    cancelEditing = React.useCallback(() => {
      ref2.current = true;
      setEditValue(ref.current ?? value);
      setIsEditing(false);
    }, [value]),
    handleKeyDown = React.useCallback(
      (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          handleBlur();
        }
        if (event.key === "Escape") {
          event.preventDefault();
          cancelEditing();
        }
      },
      [handleBlur, cancelEditing]
    );
  return {
    isEditing: isEditing,
    editValue: editValue,
    inputRef: inputRef,
    startEditing: startEditing,
    setEditValue: setEditValue,
    handleKeyDown: handleKeyDown,
    handleBlur: handleBlur,
  };
}
function formatProjectConversationCounts({
  activeCount: activeCount,
  archivedCount: archivedCount,
}) {
  var parts = [];
  if (activeCount > 0) {
    parts.push(activeCount === 1 ? "1 active conversation" : `${activeCount} active conversations`);
  }
  if (archivedCount > 0) {
    parts.push(
      archivedCount === 1 ? "1 archived conversation" : `${archivedCount} archived conversations`
    );
  }
  return parts.join(" and ");
}
function getResourceDedupeKey(item) {
  return item.type.case === "google3" ? "google3" : (getProjectResourceKey(item) ?? "");
}
export function useProjectTerminology() {
  var renameProjectsToWorkspaces =
    useFeatureManager().get("projectsCustomizations")?.renameProjectsToWorkspaces ?? false;
  return React.useMemo(
    () =>
      renameProjectsToWorkspaces
        ? {
            lowercase: "workspace",
            lowercasePlural: "workspaces",
            capitalized: "Workspace",
          }
        : {
            lowercase: "project",
            lowercasePlural: "projects",
            capitalized: "Project",
          },
    [renameProjectsToWorkspaces]
  );
}
function isCloudProjectContext(a, selectedProject, projects) {
  return selectedProject
    ? selectedProject.project.backendType === 2
    : a && projects.some((item) => item.project.backendType === 2);
}
function buildAutoExecutionSettingsPatch(autoExecutionPolicy, sandboxSupported, settings) {
  return {
    ...settings,
    autoExecutionPolicy: autoExecutionPolicy,
    permissionPreset: mapAutoExecutionToPreset(autoExecutionPolicy, sandboxSupported),
  };
}
function shouldShowOutsideProjectNav(selectedProject, projects, c) {
  return c || (projects.length > 0 && !isCloudProjectContext(true, selectedProject, projects));
}
function ProjectSettingsPage() {
  var projectId = useSelector(selectSettingsContextProjectId),
    selector = useSelector(selectSettingsNavigationTimestamp),
    showNotification = useShowNotification(),
    recordError = useRecordError(),
    { logEvent: logEvent } = useLogEvent(),
    [activeSubview, handleActiveSubviewChange] = useState("main");
  useEffect(() => {
    if (selector > 0) {
      handleActiveSubviewChange("main");
    }
  }, [selector, handleActiveSubviewChange]);
  useSyncSettingsUnavailableFolders();
  var projectUnavailableFolders = useProjectUnavailableFolders(projectId),
    isOutsideOfProject = projectId === "outside-of-project",
    projectManagementService = useProjectManagementService(),
    handleConfirm = useSettingsFeature(),
    { owningSidecar: owningSidecar, owningSidecarName: owningSidecarName } =
      useOwningSidecar(projectId),
    observableState = useObservableState(projectManagementService.projectsStateProvider),
    projects = useMemo(() => observableState || [], [observableState]),
    closeSettings = handleConfirm.useCloseSettings(),
    [isOpen, setIsOpen] = useState(false),
    [settingsExpanded, setSettingsExpanded] = useState(false),
    projectTerminology = useProjectTerminology();
  handleConfirm = useCallback(async () => {
    if (projectId)
      try {
        await projectManagementService.deleteProject(projectId);
        setIsOpen(false);
        closeSettings();
      } catch (error) {
        undefined;
        recordError(uiErrorIds.PROJECT_DELETE_FAILED, error);
        showNotification({
          title: `Failed to delete ${projectTerminology.lowercase}: ${formatErrorMessage(error)}`,
          tag: "project-delete-error",
        });
      }
  }, [
    projectId,
    projectManagementService,
    closeSettings,
    showNotification,
    recordError,
    projectTerminology,
  ]);
  var formattedConversationCounts = projectId
      ? projectManagementService.getProjectStateProvider(projectId)
      : undefined,
    observableState2 = useObservableState(formattedConversationCounts),
    { activeCount: activeCount, archivedCount: archivedCount } =
      useProjectConversationCounts(projectId);
  formattedConversationCounts = useMemo(
    () =>
      formatProjectConversationCounts({
        activeCount: activeCount,
        archivedCount: archivedCount,
      }),
    [activeCount, archivedCount]
  );
  var sidebarProjectLabel = useSidebarProjectLabel(projectId ? projectId : undefined),
    folders = useCallback(
      async (newName) => {
        if (observableState2 && newName !== sidebarProjectLabel && newName.trim() !== "") {
          var name = newName.trim();
          if (hasDuplicateProjectName(projects, name, projectId)) {
            showNotification({
              title: `Duplicate ${projectTerminology.lowercase} name`,
              tag: "project-rename-error",
            });
            throw Error("Duplicate project name");
          }
          try {
            await projectManagementService.updateProject({
              ...observableState2.project,
              name: name,
            });
          } catch (error) {
            undefined;
            recordError(uiErrorIds.PROJECT_RENAME_FAILED, error);
            showNotification({
              title: `Failed to save project: ${formatErrorMessage(error)}`,
              tag: "project-update-error",
            });
            throw error;
          }
        }
      },
      [
        sidebarProjectLabel,
        observableState2,
        projectManagementService,
        projects,
        projectId,
        showNotification,
        recordError,
        projectTerminology.lowercase,
      ]
    ),
    {
      isEditing: isEditing,
      editValue: editValue,
      inputRef: inputRef,
      startEditing: startEditing,
      setEditValue: setEditValue,
      handleKeyDown: handleKeyDown,
      handleBlur: handleBlur,
    } = useInlineRename(sidebarProjectLabel ?? "", folders),
    description = useMemo(() => {
      if (!isEditing) return false;
      var trimmedName = editValue.trim();
      return trimmedName === "" || trimmedName === (sidebarProjectLabel ?? "")
        ? false
        : hasDuplicateProjectName(projects, trimmedName, projectId);
    }, [isEditing, editValue, sidebarProjectLabel, projects, projectId]),
    {
      handleRemoveFolder: handleRemoveFolder,
      isGoogle3Selected: isGoogle3Selected,
      removeGoogle3: removeGoogle3,
      save: save,
      resources: resources,
      uploadingFileIds: uploadingFileIds,
      searchWorkspaceUris: searchWorkspaceUris,
    } = useProjectResources(projectId || "", projectManagementService);
  folders = useMemo(() => {
    var folderItems = [];
    if (isGoogle3Selected) {
      folderItems.push({
        resource: {
          type: 2,
        },
      });
    }
    for (let resource of resources)
      if (resource.type.case === "gitFolder") {
        var uri = resource.type.value;
        let uri2 = getNormalizedFolderUri(resource) || uri.folderUri || "";
        folderItems.push({
          resource: {
            type: 1,
            uri: uri2,
          },
          defaultBranch: uri.defaultBranch || "",
        });
      } else if (resource.type.case === "remoteResource") {
        uri = resource.type.value;
        folderItems.push({
          resource: {
            type: 4,
            providerType: uri.type,
            resourceId: uri.resourceId,
            displayName: uri.displayName || uri.resourceId,
            url: uri.url || undefined,
            iconUrl: uri.iconUrl || undefined,
          },
        });
      } else if (resource.type.case === "folderUri") {
        uri = getNormalizedFolderUri(resource) || resource.type.value || "";
        folderItems.push({
          resource: {
            type: 0,
            uri: uri,
          },
        });
      }
    return folderItems;
  }, [resources, isGoogle3Selected]);
  var handleAddFolder = useCallback(
      async (folderInput, hb) => {
        if (typeof folderInput === "string") {
          hb = (parseError) => {
            recordError(uiErrorIds.PROJECT_URI_PARSE_FAILED, parseError);
            showNotification({
              title: `Cannot add folder: "${folderInput}" is not a valid folder location.`,
              tag: "folder-add-parse-error",
            });
          };
          let folderUri;
          try {
            folderUri = resolvePathToFileUri(folderInput);
          } catch (error) {
            hb(error);
            return;
          }
          if (folderUri)
            if (tryToFileUri(folderUri) !== undefined)
              try {
                let folder = await projectManagementService.resolveFolder(folderUri);
                if (folder) {
                  var resources2 = create(ResourceSchema, {
                      type:
                        folder.type === 1
                          ? {
                              case: "gitFolder",
                              value: {
                                folderUri: folderUri,
                                defaultBranch: "",
                              },
                            }
                          : {
                              case: "folderUri",
                              value: folderUri,
                            },
                    }),
                    resources3 = upsertProjectResource(resources, resources2);
                  await save({
                    resources: resources3,
                  });
                  logEvent(analyticsEvents.PROJECT_FOLDER_ADDED, {
                    extra: {
                      num_workspaces: String(resources3.length),
                    },
                  });
                }
              } catch (error) {
                undefined;
                console.error("Failed to resolve folder", folderUri, error);
                showNotification({
                  title: `Failed to resolve folder: ${folderUri} (${formatErrorMessage(error)})`,
                  tag: "folder-resolve-error",
                });
              }
            else hb(Error(`Cannot add folder with unparseable URI: ${folderUri}`));
        } else {
          let folderInputs = Array.isArray(folderInput) ? folderInput : [folderInput];
          resources2 = resources;
          for (let folderUri of folderInputs)
            if (typeof folderUri === "string")
              try {
                let folder = await projectManagementService.resolveFolder(folderUri);
                if (folder) {
                  resources2 = upsertProjectResource(
                    resources2,
                    create(ResourceSchema, {
                      type:
                        folder.type === 1
                          ? {
                              case: "gitFolder",
                              value: {
                                folderUri: folderUri,
                                defaultBranch: "",
                              },
                            }
                          : {
                              case: "folderUri",
                              value: folderUri,
                            },
                    })
                  );
                }
              } catch (error) {
                undefined;
                recordError(uiErrorIds.PROJECT_URI_PARSE_FAILED, error);
                console.error("Failed to resolve folder", folderUri, error);
              }
            else if (folderUri.resource.type === 4)
              resources2 = upsertProjectResource(
                resources2,
                create(ResourceSchema, {
                  type: {
                    case: "remoteResource",
                    value: {
                      type: folderUri.resource.providerType,
                      resourceId: folderUri.resource.resourceId,
                      displayName: folderUri.resource.displayName,
                      url: folderUri.resource.url || "",
                      iconUrl: folderUri.resource.iconUrl || "",
                    },
                  },
                })
              );
            else if (folderUri.resource.type === 1)
              resources2 = upsertProjectResource(
                resources2,
                create(ResourceSchema, {
                  type: {
                    case: "gitFolder",
                    value: {
                      folderUri: folderUri.resource.uri,
                      defaultBranch:
                        "defaultBranch" in folderUri ? folderUri.defaultBranch || "" : "",
                    },
                  },
                })
              );
            else if ("uri" in folderUri.resource)
              resources2 = upsertProjectResource(
                resources2,
                create(ResourceSchema, {
                  type: {
                    case: "folderUri",
                    value: folderUri.resource.uri,
                  },
                })
              );
          if (resources2 !== resources || (hb && hb.length > 0)) {
            await save(
              {
                resources: resources2,
              },
              hb
            );
            logEvent(analyticsEvents.PROJECT_FOLDER_ADDED, {
              extra: {
                num_workspaces: String(resources2.length),
              },
            });
          }
        }
      },
      [logEvent, projectManagementService, resources, save, showNotification, recordError]
    ),
    [value, setValue] = useState("all"),
    activeUris = useMemo(() => {
      if (value === "all") return searchWorkspaceUris.map(asWorkspaceUri2);
      var matchedUri = searchWorkspaceUris.find(
        (item) => (getWorkspaceDisplayName(item) || "Workspace") === value
      );
      return matchedUri ? [matchedUri] : [];
    }, [value, searchWorkspaceUris]),
    updateProjectSettings = useCallback(
      async (settingsPatch) => {
        if (!observableState2) return false;
        try {
          let updatedProject = create(ProjectSchema, observableState2.project),
            settings = create(ProjectSettingsSchema, observableState2.project.settings);
          Object.assign(settings, settingsPatch);
          updatedProject.settings = settings;
          await projectManagementService.updateProject(updatedProject);
          return true;
        } catch (error) {
          undefined;
          recordError(uiErrorIds.PROJECT_SETTINGS_SAVE_FAILED, error);
          showNotification({
            title: `Failed to save project settings: ${formatErrorMessage(error)}`,
            tag: "project-settings-save-error",
          });
          return false;
        }
      },
      [observableState2, projectManagementService, showNotification, recordError]
    ),
    { sandboxSupported: sandboxSupported } = useSandboxSupport(),
    {
      outsideWorkspaceFileAccessPolicy: outsideWorkspaceFileAccessPolicy,
      isSettingOptionAllowed: isSettingOptionAllowed,
      permissionsV2InEffect: permissionsV2InEffect,
    } = useAdminSettingsPolicy(),
    autoExecutionPolicy = useMemo(
      () =>
        observableState2?.project?.settings?.autoExecutionPolicy ??
        codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED,
      [observableState2]
    ),
    handleAutoExecutionPolicyChange = useCallback(
      (policy) => {
        updateProjectSettings(buildAutoExecutionSettingsPatch(policy, sandboxSupported));
      },
      [updateProjectSettings, sandboxSupported]
    ),
    emptyGrants = useMemo(() => create(codeiumCommonPb.PermissionGrantsConfigSchema, {}), []),
    grants = useMemo(
      () => observableState2?.project?.permissionGrants?.permissionGrants || emptyGrants,
      [observableState2, emptyGrants]
    ),
    handleChangeGrants = useCallback(
      async (permissionGrants) => {
        if (observableState2)
          try {
            let nextProject = create(ProjectSchema, observableState2.project);
            nextProject.permissionGrants = create(PermissionGrantsSchema, {
              permissionGrants: permissionGrants,
            });
            await projectManagementService.updateProject(nextProject);
          } catch (error) {
            undefined;
            recordError(uiErrorIds.PROJECT_PERMISSIONS_SAVE_FAILED, error);
            showNotification({
              title: `Failed to save project permissions: ${formatErrorMessage(error)}`,
              tag: "project-permissions-save-error",
            });
          }
      },
      [observableState2, projectManagementService, showNotification, recordError]
    ),
    nonWorkspaceFileAccessPolicy = useMemo(
      () =>
        observableState2?.project?.settings?.fileAccessPolicy ??
        codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED,
      [observableState2]
    ),
    sandboxMode = useMemo(
      () => observableState2?.project?.settings?.sandboxMode,
      [observableState2]
    ),
    handleNonWorkspaceFileAccessPolicyChange = useCallback(
      (fileAccessPolicy) => {
        updateProjectSettings({
          fileAccessPolicy: fileAccessPolicy,
        });
      },
      [updateProjectSettings]
    ),
    handleSandboxModeChange = useCallback(
      (sandboxMode) => {
        updateProjectSettings({
          sandboxMode: sandboxMode,
        });
      },
      [updateProjectSettings]
    ),
    value2 = useMemo(
      () => observableState2?.project?.settings?.shellSetupScript ?? "",
      [observableState2]
    ),
    handleSave = useCallback(
      (shellSetupScript) =>
        updateProjectSettings({
          shellSetupScript: shellSetupScript,
        }),
      [updateProjectSettings]
    ),
    featureManager = useFeatureManager(),
    isCloudProject = observableState2?.project.backendType === 2,
    resourceCallbacks = useResourceCallbacks(isCloudProject),
    supportsResources = isCloudProject && !!resourceCallbacks.listAvailableResources,
    worktrees = featureManager.get("vcsWorkspaceCreation")?.worktrees ?? false,
    commandSetupScriptConfig = featureManager.get("commandSetupScript"),
    showPermissionsText = permissionsV2InEffect ?? false,
    showCommandSetupScript =
      (isOutsideOfProject || observableState2 != null) &&
      ((commandSetupScriptConfig?.enabled ?? false) || (isCloudProject && !isOutsideOfProject)),
    collapseAdvancedSettings =
      featureManager.get("projectsCustomizations")?.collapseAdvancedSettings ?? false;
  featureManager = useBuildBindings()?.workspaces?.Google3DeprecationBanner;
  var showDeprecationBanner = useFeatureManager().get("projectV5Migration")?.enabled ?? false,
    hideSettingsForBanner =
      (showDeprecationBanner =
        !!featureManager && showDeprecationBanner && !isOutsideOfProject && isGoogle3Selected) &&
      !settingsExpanded,
    db = useCallback(() => {
      setSettingsExpanded(true);
    }, []),
    handleSecurityPresetChange = useCallback(
      async (sandboxMode, executionPolicy, fileAccessPolicy) => {
        await updateProjectSettings(
          buildAutoExecutionSettingsPatch(executionPolicy, sandboxSupported, {
            sandboxMode: sandboxMode,
            fileAccessPolicy: fileAccessPolicy,
          })
        );
      },
      [updateProjectSettings, sandboxSupported]
    ),
    { projectPreset: projectPreset } = usePermissionPresets({
      projectSettings: observableState2?.project?.settings,
      isCloudProject: isCloudProject,
    }),
    handlePermissionPresetChange = useCallback(
      (preset) => {
        if (preset === "use_global" || isSettingOptionAllowed("permissionPreset", preset)) {
          var presetSettings = permissionPresetToSettings(preset, sandboxSupported);
          if (preset !== "use_global" && presetSettings.fileAccessPolicy != null) {
            presetSettings.fileAccessPolicy = clampFileAccessPolicy(
              presetSettings.fileAccessPolicy,
              outsideWorkspaceFileAccessPolicy
            );
          }
          updateProjectSettings(presetSettings);
        }
      },
      [
        updateProjectSettings,
        sandboxSupported,
        isSettingOptionAllowed,
        outsideWorkspaceFileAccessPolicy,
      ]
    );
  if (!projectId)
    return (
      <div className="p-6 text-muted-foreground">
        No project selected or project management not available.
      </div>
    );
  handleAutoExecutionPolicyChange = (
    <AgentPermissionsSettings
      key={projectId}
      plain
      scope="project"
      sandboxMode={sandboxMode}
      onSandboxModeChange={handleSandboxModeChange}
      autoExecutionPolicy={autoExecutionPolicy}
      onAutoExecutionPolicyChange={handleAutoExecutionPolicyChange}
      grants={grants}
      onChangeGrants={handleChangeGrants}
      nonWorkspaceFileAccessPolicy={nonWorkspaceFileAccessPolicy}
      onNonWorkspaceFileAccessPolicyChange={handleNonWorkspaceFileAccessPolicyChange}
      onSecurityPresetChange={handleSecurityPresetChange}
      permissionPreset={projectPreset}
      onPermissionPresetChange={handlePermissionPresetChange}
      activeSubview={activeSubview}
      onActiveSubviewChange={handleActiveSubviewChange}
    />
  );
  if (activeSubview !== "main") return handleAutoExecutionPolicyChange;
  autoExecutionPolicy = isOutsideOfProject ? (
    "Conversations"
  ) : (
    <div className="flex items-center gap-2 h-7">
      <InlineEditableTitle
        isEditing={isEditing}
        editValue={editValue}
        inputRef={inputRef}
        setEditValue={setEditValue}
        handleKeyDown={handleKeyDown}
        handleBlur={handleBlur}
        inputClassName="!text-xl !font-medium w-full"
        spanClassName="text-xl font-medium truncate"
        onDoubleClickSpan={startEditing}
      />
      {!isEditing && (
        <button
          onClick={startEditing}
          className="text-muted-foreground hover:text-foreground transition-colors border-none bg-transparent cursor-pointer p-0.5 flex items-center justify-center rounded-md"
          aria-label={`Edit ${projectTerminology.lowercase} name`}
        >
          <SymbolIcon name="edit" size={16} />
        </button>
      )}
    </div>
  );
  showPermissionsText = !showPermissionsText || owningSidecar != null;
  description = isOutsideOfProject ? (
    showPermissionsText ? (
      `Agent settings and permissions for conversations outside of ${projectTerminology.lowercasePlural}.`
    ) : (
      `Settings for conversations outside of ${projectTerminology.lowercasePlural}.`
    )
  ) : description ? (
    <span className="text-red-500">
      {"A "}
      {projectTerminology.lowercase}
      {" with this name already exists."}
    </span>
  ) : showPermissionsText ? (
    `Manage ${projectTerminology.lowercase} ${supportsResources ? "resources" : "folders"}, agent settings, and permissions.`
  ) : (
    `Manage ${projectTerminology.lowercase} ${supportsResources ? "resources" : "folders"} and settings.`
  );
  activeUris = (
    <>
      {handleAutoExecutionPolicyChange}
      {!isCloudProjectContext(isOutsideOfProject, observableState2, projects) && (
        <SettingsSection
          title="Customizations"
          headerRight={
            searchWorkspaceUris.length > 1 && (
              <select
                data-testid="project-customizations-workspace-filter"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                className="bg-transparent border border-border rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 w-[150px]"
              >
                <option value="all">All Workspaces</option>
                {searchWorkspaceUris.map((item) => {
                  var value = getWorkspaceDisplayName(item) || "Workspace";
                  return (
                    <option key={item} value={value}>
                      {value}
                    </option>
                  );
                })}
              </select>
            )
          }
        >
          <ProjectCustomizationsContent activeUris={activeUris} />
        </SettingsSection>
      )}
      {showCommandSetupScript && (
        <SettingsSection title={isCloudProject ? "Environment" : "Terminal"}>
          <SettingsCard>
            <CommandSetupScriptInput
              key={projectId}
              label={isCloudProject ? "Setup script" : "Command setup script"}
              description={
                isCloudProject
                  ? "A bash script run in your cloud environment after cloning repositories (or configure interactively in chat with /env-setup)."
                  : "A shell setup script run before every command the agent executes in this project. Overrides the global script."
              }
              learnMoreUrl={isCloudProject ? undefined : commandSetupScriptConfig?.docsUrl}
              placeholder={
                isCloudProject
                  ? "example:\nnpm ci && npm run build"
                  : "example:\nsource ~/.jetski_shell_setup"
              }
              value={value2}
              onSave={handleSave}
              rows={4}
              disableValidation={isCloudProject}
            />
          </SettingsCard>
        </SettingsSection>
      )}
    </>
  );
  isOutsideOfProject = (
    <>
      {!isOutsideOfProject && (
        <SettingsSection title={supportsResources ? "Resources" : "Folders"}>
          <SettingsCard>
            {folders.length === 0 && (
              <div className="text-sm text-muted-foreground text-center py-4 select-none">
                {supportsResources ? "No resources added yet." : "No folders added yet."}
              </div>
            )}
            {folders.map((folder, index) => {
              var isUnavailable = "uri" in folder.resource ? folder.resource.uri : "";
              isUnavailable = isUnavailable
                ? projectUnavailableFolders.includes(isUnavailable)
                : false;
              var isLoading =
                isUserFileResource(folder.resource) &&
                "resourceId" in folder.resource &&
                !!folder.resource.resourceId &&
                uploadingFileIds.has(folder.resource.resourceId);
              return (
                <ProjectFolderRow
                  key={index}
                  folder={folder}
                  isUnavailable={isUnavailable}
                  isLoading={isLoading}
                  onDelete={() => {
                    if (folder.resource.type === 2) {
                      removeGoogle3();
                    } else {
                      if (folder.resource.type === 4) {
                        handleRemoveFolder(
                          `${folder.resource.providerType}:${folder.resource.resourceId}`
                        );
                      } else {
                        if (
                          isUserFileResource(folder.resource) &&
                          "resourceId" in folder.resource &&
                          folder.resource.resourceId
                        ) {
                          handleRemoveFolder(`user/file:${folder.resource.resourceId}`);
                        } else {
                          if ("uri" in folder.resource && folder.resource.uri) {
                            handleRemoveFolder(folder.resource.uri);
                          }
                        }
                      }
                    }
                  }}
                />
              );
            })}
            {isCloudProject && <DisconnectedPluginRows resources={folders} />}
            <div className="flex border-t border-border">
              <AddProjectFolderButton
                folders={folders}
                onAddFolder={handleAddFolder}
                isCloudProject={isCloudProject}
                resourceCallbacks={resourceCallbacks}
              />
            </div>
          </SettingsCard>
        </SettingsSection>
      )}
      {!isOutsideOfProject && isGoogle3Selected && worktrees && (
        <SettingsSection title="Google3 Configuration">
          <SettingsCard>
            <CitcWorkspaceTypeSetting projectId={projectId} />
          </SettingsCard>
        </SettingsSection>
      )}
      {!collapseAdvancedSettings && activeUris}
      {!isOutsideOfProject && (
        <SettingsSection title="Danger Zone">
          <SettingsCard>
            <SettingsRow
              label={`Delete ${projectTerminology.lowercase}`}
              description={
                owningSidecar ? (
                  <span>
                    {"This "}
                    {projectTerminology.lowercase}
                    {" is managed by the"} <strong>{owningSidecarName}</strong>
                    {" automation and can only be deleted by deleting that automation."}
                  </span>
                ) : (
                  <span>
                    {"Permanently delete"}{" "}
                    <strong>{sidebarProjectLabel || `this ${projectTerminology.lowercase}`}</strong>
                    {formattedConversationCounts && (
                      <>
                        {" including "}
                        <strong>{formattedConversationCounts}</strong>
                      </>
                    )}
                    .
                  </span>
                )
              }
              rightElement={
                <button
                  data-testid="delete-project-button"
                  disabled={!!owningSidecar}
                  onClick={() => setIsOpen(true)}
                  className={`px-3 py-1.5 text-white text-sm font-medium rounded-md transition-colors ${owningSidecar ? "bg-red-300 dark:bg-red-900/50 cursor-not-allowed opacity-60" : "bg-red-500 hover:bg-red-600"}`}
                >
                  {"Delete "}
                  {projectTerminology.capitalized}
                </button>
              }
            />
          </SettingsCard>
        </SettingsSection>
      )}
      {collapseAdvancedSettings && (
        <CollapsibleSettingsSection>{activeUris}</CollapsibleSettingsSection>
      )}
    </>
  );
  return (
    <SettingsPageLayout scrollable title={autoExecutionPolicy} description={description}>
      {showDeprecationBanner &&
        featureManager &&
        React.createElement(featureManager, {
          settingsExpanded: settingsExpanded,
          onShowSettings: db,
        })}
      {!hideSettingsForBanner && isOutsideOfProject}
      <DeleteProjectModal
        isOpen={isOpen}
        projectName={sidebarProjectLabel ?? ""}
        onClose={() => setIsOpen(false)}
        onConfirm={handleConfirm}
        activeConversationCount={activeCount}
        archivedConversationCount={archivedCount}
      />
    </SettingsPageLayout>
  );
}
function SettingsVersionBadge({ versionInfo: versionInfo }) {
  var { copied: copied, copy: copy } = useCopyToClipboard(),
    versionLabel = `${versionInfo.version} \u00b7 ${versionInfo.track}`,
    copyLabel = copied ? "Copied version details" : "Copy version details";
  return (
    <div className="group relative flex items-center mx-2">
      <HoverOverlay mode="popover">
        <HoverOverlayTrigger asChild>
          <button
            type="button"
            aria-label={`Version ${versionLabel}`}
            data-testid="settings-app-version-caption"
            className="flex items-center w-full pl-2 pr-8 can-hover:pr-2 can-hover:group-hover:pr-8 can-hover:group-focus-within:pr-8 py-1 rounded-lg text-left text-muted-foreground hover:bg-sidebar-muted hover:text-foreground aria-expanded:bg-sidebar-muted aria-expanded:text-foreground transition-all cursor-pointer border-none bg-transparent outline-none"
          >
            <span className="truncate select-none">{versionLabel}</span>
          </button>
        </HoverOverlayTrigger>
        <HoverOverlayPortal>
          <HoverOverlayPositioner side="top" align="start" sideOffset={6}>
            <HoverOverlayPopup size="sm" className="!w-max max-w-80 !py-1.5 !px-3">
              <div
                data-testid="settings-app-version-card"
                className="text-sm text-muted-foreground whitespace-pre-line select-text"
              >
                <span data-testid="settings-app-version-details">{versionInfo.details}</span>
              </div>
            </HoverOverlayPopup>
          </HoverOverlayPositioner>
        </HoverOverlayPortal>
      </HoverOverlay>
      <button
        type="button"
        aria-label={copyLabel}
        data-testid="settings-app-version-copy"
        onClick={() => {
          copy(versionInfo.details);
        }}
        className={joinClassNames(
          "absolute right-1 flex items-center justify-center w-6 h-6 rounded-md text-muted-foreground hover:bg-sidebar-secondary hover:text-foreground cursor-pointer border-none bg-transparent",
          "can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity"
        )}
      >
        <SymbolIcon name={copied ? "check" : "content_copy"} size={14} />
      </button>
    </div>
  );
}
export function useSidecarProjectIds() {
  var projectManagementService = useProjectManagementService(),
    observableState = useObservableState(projectManagementService.projectsStateProvider),
    extensibilitySidecarProjectIds = useExtensibilitySidecarProjectIds();
  return React.useMemo(() => {
    var set = new Set(extensibilitySidecarProjectIds);
    for (let projectState of observableState ?? []) {
      if (projectState.project.sidecar) set.add(projectState.project.id);
    }
    return set.size ? set : EMPTY_ID_SET;
  }, [observableState, extensibilitySidecarProjectIds]);
}
export function useEmptySidecarProjectIds() {
  var sidecarProjectIds = useSidecarProjectIds(),
    selector = useSelector(selectLoadedProjectTimestamps);
  return React.useMemo(() => {
    if (!selector) return EMPTY_ID_SET;
    var set = new Set();
    for (let projectId of sidecarProjectIds) {
      if (!(projectId in selector)) set.add(projectId);
    }
    return set.size ? set : EMPTY_ID_SET;
  }, [sidecarProjectIds, selector]);
}
export function useArchivedProjectIds() {
  var projectManagementService = useProjectManagementService(),
    observableState = useObservableState(projectManagementService.projectsStateProvider),
    projects = React.useMemo(() => observableState ?? [], [observableState]);
  return React.useMemo(
    () => new Set(projects.filter((item) => item.project.archived).map((item) => item.project.id)),
    [projects]
  );
}
function filterVisibleProjectIds(
  projectIds,
  archivedProjectIds,
  emptySidecarProjectIds,
  selector4
) {
  return projectIds.filter(
    (item) =>
      !archivedProjectIds.has(item) && (item === selector4 || !emptySidecarProjectIds.has(item))
  );
}
function SettingsMobileDrawerHeader() {
  var isDrawerOpen = useSelector(selectActiveSettingsScreen),
    breadcrumbs = useSelector(selectSettingsWorkspaceUri),
    selector = useSelector(selectSettingsProjectId),
    routeKey = JSON.stringify([isDrawerOpen, breadcrumbs, selector]),
    [openRouteKey, setOpenRouteKey] = React.useState(null);
  isDrawerOpen = openRouteKey === routeKey;
  breadcrumbs = useSettingsBreadcrumb();
  return (
    <>
      <div className="h-12 w-full bg-background flex items-center px-16 shrink-0 z-20">
        <div className="flex items-center gap-1.5 select-none">
          {breadcrumbs.map((item, index, array) => (
            <React.Fragment key={item}>
              <span className="text-sm font-medium text-muted-foreground">{item}</span>
              {index < array.length - 1 && (
                <SymbolIcon
                  name="chevron_right"
                  size={14}
                  className="text-muted-foreground/60 shrink-0"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <button
        onClick={() => {
          setOpenRouteKey(routeKey);
        }}
        className="absolute top-2 left-4 z-30 p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Open settings menu"
      >
        <SymbolIcon name="menu" size={20} />
      </button>
      {isDrawerOpen && (
        <>
          <div
            className="absolute inset-0 bg-black/45 z-40 transition-opacity animate-in fade-in"
            onClick={() => {
              setOpenRouteKey(null);
            }}
          />
          <div className="surface-opaque absolute left-0 top-0 bottom-0 w-[240px] bg-sidebar z-50 shadow-2xl flex flex-col animate-in slide-in-from-left duration-200">
            <div className="flex justify-end items-center px-4 py-2">
              <button
                onClick={() => {
                  setOpenRouteKey(null);
                }}
                className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
              >
                <SymbolIcon name="close" size={16} />
              </button>
            </div>
            <div className="flex-1 overflow-hidden min-h-0">
              <SettingsSidebar />
            </div>
          </div>
        </>
      )}
    </>
  );
}
function getRunningAncestorAnimations(element) {
  return (document.getAnimations?.() ?? []).filter((item) => {
    var target = item.effect?.target;
    return (
      item.playState === "running" &&
      target instanceof Element &&
      target !== element &&
      target.contains(element) &&
      Number.isFinite(item.effect?.getComputedTiming().endTime)
    );
  });
}
function scrollAndHighlightSection(targetSection) {
  var elementById = document.getElementById(targetSection);
  if (!elementById) return () => {};
  var prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    parentElement = elementById.parentElement ?? elementById,
    scrollToSection = () => {
      parentElement.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    };
  scrollToSection();
  var offsetTop = parentElement.offsetTop,
    handleScrollEnd = () => {
      if (parentElement.offsetTop !== offsetTop) {
        scrollToSection();
      }
    };
  document.addEventListener("scrollend", handleScrollEnd, {
    capture: true,
    once: true,
  });
  var transition = elementById.style.transition,
    borderRadius = elementById.style.borderRadius;
  elementById.style.borderRadius = "8px";
  if (!prefersReducedMotion) {
    elementById.style.transition = "box-shadow 300ms ease";
  }
  elementById.style.boxShadow =
    "0 0 0 1px var(--focus-ring-offset-color, var(--border)), 0 0 0 3px var(--focus-ring-color, var(--border))";
  var restoreStyles = () => {
      elementById.style.transition = transition;
      elementById.style.borderRadius = borderRadius;
    },
    restoreTimerId = 0,
    highlightTimerId = window.setTimeout(() => {
      elementById.style.boxShadow = "";
      restoreTimerId = window.setTimeout(restoreStyles, prefersReducedMotion ? 0 : 300);
    }, 3e3);
  return () => {
    document.removeEventListener("scrollend", handleScrollEnd, {
      capture: true,
    });
    window.clearTimeout(highlightTimerId);
    if (restoreTimerId) {
      window.clearTimeout(restoreTimerId);
    }
    elementById.style.boxShadow = "";
    restoreStyles();
  };
}
function useScrollToSettingsSection(targetSection) {
  var updateSearchParams = useUpdateSearchParams(),
    undefinedRef = React.useRef(undefined);
  React.useEffect(() => {
    if (targetSection) {
      var rafId = 0,
        cancelled = false,
        deadline = Date.now() + 5e3,
        clearSectionParam = () => {
          updateSearchParams(
            (prevParams) => {
              var { settingsSection: settingsSection, ...restParams } = prevParams;
              return restParams;
            },
            {
              replace: true,
            }
          );
        },
        tryScroll = () => {
          if (!cancelled) {
            var sectionElement = document.getElementById(targetSection);
            if (
              sectionElement &&
              (sectionElement.checkVisibility?.() ?? sectionElement.offsetParent !== null)
            ) {
              sectionElement = getRunningAncestorAnimations(sectionElement);
              if (sectionElement.length > 0) {
                Promise.all(sectionElement.map((item) => item.finished.catch(() => {}))).then(
                  tryScroll
                );
              } else {
                undefinedRef.current?.();
                undefinedRef.current = scrollAndHighlightSection(targetSection);
                clearSectionParam();
              }
            } else {
              if (Date.now() < deadline) {
                rafId = requestAnimationFrame(tryScroll);
              }
            }
          }
        };
      tryScroll();
      return () => {
        cancelled = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
      };
    }
  }, [targetSection, updateSearchParams]);
  React.useEffect(() => () => undefinedRef.current?.(), []);
}
function ensureSplitRootSizeProperty(ownerDocument) {
  var defaultView = ownerDocument.defaultView;
  if (
    defaultView &&
    typeof defaultView.CSSStyleSheet === "function" &&
    Array.isArray(ownerDocument.adoptedStyleSheets)
  ) {
    var styleSheet = splitRootSizeSheetCache.get(ownerDocument);
    if (!styleSheet) {
      styleSheet = new defaultView.CSSStyleSheet();
      styleSheet.replaceSync('@property --split-root-size { syntax: "*"; inherits: false; }');
      splitRootSizeSheetCache.set(ownerDocument, styleSheet);
    }
    if (!ownerDocument.adoptedStyleSheets.includes(styleSheet)) {
      ownerDocument.adoptedStyleSheets = [...ownerDocument.adoptedStyleSheets, styleSheet];
    }
  }
}
function measureSplitRootSize(element, measureWidth) {
  var clientSize = measureWidth ? element.clientWidth : element.clientHeight;
  element = element.getBoundingClientRect();
  measureWidth = measureWidth ? element.width : element.height;
  return clientSize > 0 && Math.abs(measureWidth - clientSize) < 1
    ? measureWidth
    : clientSize > 0
      ? clientSize
      : measureWidth;
}
function useSplitRootSizeVar(ref4, styleRef, measureWidth, enabled) {
  React.useLayoutEffect(() => {
    var rootElement = ref4.current,
      cssRule = styleRef.current?.sheet?.cssRules[0];
    if (enabled && rootElement && cssRule instanceof CSSStyleRule) {
      ensureSplitRootSizeProperty(rootElement.ownerDocument);
      var style = cssRule.style,
        setSizeVar = (size) => {
          size = size > 0 ? `${size}px` : "";
          if (style.getPropertyValue("--split-root-size") !== size) {
            if (size) {
              style.setProperty("--split-root-size", size);
            } else {
              style.removeProperty("--split-root-size");
            }
          }
        };
      setSizeVar(measureSplitRootSize(rootElement, measureWidth));
      if (typeof ResizeObserver !== "undefined") {
        var resizeObserver = new ResizeObserver(([entry]) => {
          if (entry) {
            setSizeVar(measureWidth ? entry.contentRect.width : entry.contentRect.height);
          }
        });
        resizeObserver.observe(rootElement);
        return () => {
          resizeObserver.disconnect();
        };
      }
    }
  }, [ref4, styleRef, measureWidth, enabled]);
}
function formatCssClampedSize(
  size,
  marginLeft,
  maxSize,
  minFillSize,
  rootSize = "100%",
  borderOffset = 0
) {
  var hasMinSize = marginLeft !== undefined && marginLeft > 0,
    hasMaxSize = maxSize !== undefined;
  borderOffset = borderOffset > 0 ? ` - ${borderOffset}px` : "";
  minFillSize =
    minFillSize !== undefined && minFillSize > 0
      ? `calc(${rootSize} - ${minFillSize}px${borderOffset})`
      : hasMinSize || hasMaxSize
        ? borderOffset
          ? `calc(${rootSize}${borderOffset})`
          : rootSize
        : undefined;
  maxSize = hasMaxSize ? `min(${maxSize}px, ${minFillSize})` : minFillSize;
  return hasMinSize && maxSize
    ? `min(max(${marginLeft}px, ${size}), ${maxSize})`
    : hasMinSize
      ? `max(${marginLeft}px, ${size})`
      : maxSize
        ? `min(${size}, ${maxSize})`
        : size;
}
function computeSplitPaneStyles(
  second,
  width,
  transition,
  marginLeft,
  maxSize,
  minFillSize,
  isOverlay,
  effectiveMaximized,
  first,
  hideSashLine,
  height,
  kind = null,
  isThreeLayerSlideActive = false
) {
  var isForFirst = width.for === "first",
    isCollapsed = width.size <= 0;
  if (isOverlay) {
    marginLeft = formatCssClampedSize(
      width.unit === "%" ? `${width.size}%` : `${width.size}px`,
      marginLeft,
      maxSize,
      minFillSize,
      "100%",
      first ? 1 : 0
    );
    width = isCollapsed ? 0 : effectiveMaximized ? "100%" : marginLeft;
    height = isCollapsed ? "100%" : `calc(100% - ${marginLeft}${first ? " - 1px" : ""})`;
    marginLeft =
      isForFirst && !isCollapsed ? (first ? `calc(${marginLeft} + 1px)` : marginLeft) : undefined;
    first = {
      position: "absolute",
      boxSizing: "content-box",
      ...(second
        ? {
            top: 0,
            bottom: 0,
            [isForFirst ? "left" : "right"]: 0,
            width: width,
          }
        : {
            left: 0,
            right: 0,
            [isForFirst ? "top" : "bottom"]: 0,
            height: width,
          }),
      ...(first
        ? {
            [second
              ? isForFirst
                ? "borderRight"
                : "borderLeft"
              : isForFirst
                ? "borderBottom"
                : "borderTop"]: hideSashLine
              ? isThreeLayerSlideActive
                ? "1px solid var(--shell-canvas, var(--background))"
                : "1px solid transparent"
              : "1px solid var(--border)",
          }
        : {}),
      zIndex: 10,
      flexShrink: 0,
      overflow: "hidden",
      visibility: isCollapsed ? "hidden" : undefined,
      transition: transition
        ? isCollapsed
          ? "width 500ms var(--ease-expo-out), height 500ms var(--ease-expo-out), visibility 500ms step-end"
          : "width 500ms var(--ease-expo-out), height 500ms var(--ease-expo-out)"
        : undefined,
    };
    second = {
      position: "relative",
      zIndex: 0,
      pointerEvents: effectiveMaximized ? "none" : undefined,
      flexGrow: 0,
      flexShrink: 0,
      ...(second
        ? {
            width: height,
            marginLeft: marginLeft,
            minWidth: minFillSize ?? 0,
          }
        : {
            height: height,
            marginTop: marginLeft,
            minHeight: minFillSize ?? 0,
          }),
      transition: transition
        ? kind !== null && isThreeLayerSlideActive
          ? isCollapsed
            ? "clip-path 500ms var(--ease-expo-out)"
            : effectiveMaximized
              ? "width 500ms var(--ease-expo-out), height 500ms var(--ease-expo-out), clip-path 500ms var(--ease-expo-out), visibility 500ms step-end"
              : "width 500ms var(--ease-expo-out), height 500ms var(--ease-expo-out), clip-path 500ms var(--ease-expo-out)"
          : "width 500ms var(--ease-expo-out), height 500ms var(--ease-expo-out)"
        : undefined,
    };
  } else {
    effectiveMaximized = isCollapsed
      ? 0
      : formatCssClampedSize(
          width.unit === "%" ? `${width.size}%` : `${width.size}px`,
          marginLeft,
          maxSize,
          minFillSize,
          "100%",
          first ? 1 : 0
        );
    isCollapsed = isCollapsed && height !== "open";
    transition = transition
      ? isCollapsed
        ? `width 500ms var(--ease-expo-out), height 500ms var(--ease-expo-out), visibility ${height === "closed" ? "var(--peek-exit)" : "500ms"} step-end`
        : "width 500ms var(--ease-expo-out), height 500ms var(--ease-expo-out)"
      : undefined;
    first = {
      position: "relative",
      width: second ? effectiveMaximized : undefined,
      height: second ? undefined : effectiveMaximized,
      flexShrink: 0,
      overflow: height === undefined ? "hidden" : undefined,
      visibility: isCollapsed ? "hidden" : undefined,
      transition: transition,
    };
    second = {
      position: "relative",
      flexGrow: 1,
      flexBasis: 0,
      minWidth: second ? (minFillSize ?? 0) : undefined,
      minHeight: second ? undefined : (minFillSize ?? 0),
      transition: transition,
    };
  }
  return isForFirst
    ? {
        first: first,
        second: second,
      }
    : {
        first: second,
        second: first,
      };
}
export function __initModule() {
  SECRET_PARAM_REDACT_REGEX =
    /((?:--?)?\b(?:csrf[_-]?token|access[_-]?token|refresh[_-]?token|id[_-]?token|token|api[_-]?key|key|password|passwd|secret|cookie)\s*[=:]\s*)[^\s&"']+/gi;
  PATH_ARG_REDACT_REGEX = /(--?(?:add[_-]dir|workspace|cwd|project)\s*[=:]\s*)[^\s"']+/gi;
  AGENT_ID_REDACT_REGEX =
    /((?:--?)?\b(?:trajectory[_-]?id|cascade[_-]?id|google[_-]?agent[_-]?id)\s*[=:]\s*)[^\s&"',}]+/gi;
  REDACTED_DIAGNOSTIC_KEYS = new Set(["trajectoryId", "cascadeId", "googleAgentId", "summary"]);
  BEARER_TOKEN_REDACT_REGEX = /\bBearer\s+[A-Za-z0-9\-._~+/]+=*/gi;
  EMAIL_REDACT_REGEX = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
  HOME_DIR_REDACT_REGEX =
    /(?:[A-Za-z](?::|%3A)[\\/]Users|\/Users|\/home|\/usr\/local\/google\/home)[\\/][^\\/:\s'"]+/gi;
  IP_ADDRESS_REDACT_REGEX = /\b(\d{1,3})(?:\.\d{1,3}){3}(?::\d+)?\b/g;
  DiagnosticsServiceContext = React.createContext(null);
  DiagnosticsServiceProvider = ({ diagnosticsService: diagnosticsService, children: children }) => (
    <DiagnosticsServiceContext.Provider value={diagnosticsService}>
      {children}
    </DiagnosticsServiceContext.Provider>
  );
  useDiagnosticsService = () => {
    var context = React.useContext(DiagnosticsServiceContext);
    if (!context) throw Error("No diagnostics main service found");
    return context;
  };
  FEEDBACK_CATEGORY_LABELS = {
    "bug-report": "Bug Report",
    "feature-request": "Feature Request",
    "auth-and-billing": "Auth and Billing",
    "remote-control-issue": "Remote Control Issue",
    "general-feedback": "General Feedback",
  };
  FEEDBACK_CATEGORY_GUIDES = {
    "bug-report": (
      <>
        Please describe the issue in detail. The more actionable your feedback, the quicker our team
        can address your request. Some helpful information includes:
        <ul className="list-disc pl-5 mt-1 space-y-0.5">
          <li>Steps to reproduce the issue</li>
          <li>Expected behavior</li>
          <li>Actual behavior</li>
          <li>Any error messages</li>
          <li>Any relevant information</li>
        </ul>
      </>
    ),
    "feature-request": (
      <>
        {
          "Please describe the feature you'd like to see. The more detailed the requirements, the easier it will be for our team to incorporate your ideas. Some helpful information includes:"
        }
        <ul className="list-disc pl-5 mt-1 space-y-0.5">
          <li>What is missing in your workflow</li>
          <li>What you would like to see to address this gap in your workflow</li>
          <li>How this feature would help you and other users</li>
        </ul>
      </>
    ),
    "auth-and-billing": (
      <>
        Please describe your auth or billing issue. More details will help our support team resolve
        your issue quicker. Some helpful information includes:
        <ul className="list-disc pl-5 mt-1 space-y-0.5">
          <li>What quota or feature is being incorrectly limited</li>
          <li>What functionality you expect your account tier to have available that is missing</li>
          <li>Any error messages seen when trying to log in</li>
        </ul>
      </>
    ),
    "remote-control-issue": (
      <>
        Use this form if you cannot connect to Remote Control. If your instance is already connected
        and you are experiencing issues in the browser, report directly from the Remote Control web
        page so that relevant logs are included. Some helpful information includes:
        <ul className="list-disc pl-5 mt-1 space-y-0.5">
          <li>Whether it never connects or is intermittent/flaky</li>
          <li>Did restarting the desktop app help?</li>
        </ul>
      </>
    ),
    "general-feedback": "For any feedback that does not fit into the above categories.",
  };
  FEEDBACK_CATEGORY_PLACEHOLDERS = {
    "bug-report": "Describe the bug you encountered...",
    "feature-request": "Describe the feature you would like to see...",
    "auth-and-billing": "Describe your auth or billing issue...",
    "remote-control-issue": "Describe your Remote Control issue...",
    "general-feedback": "Enter your feedback here...",
  };
  FEEDBACK_CATEGORIES = Object.keys(FEEDBACK_CATEGORY_LABELS);
  ProvideFeedbackSettingsScreen = React.memo(function () {
    var selector = useSelector(selectUserStatus),
      diagnosticsService = useDiagnosticsService(),
      recordError = useRecordError(),
      id = useStableUuid(),
      id2 = useStableUuid(),
      id3 = useStableUuid(),
      id4 = useStableUuid(),
      [value, setValue] = React.useState(""),
      [value2, setValue2] = React.useState(""),
      [bucket, setBucket] = React.useState(FEEDBACK_CATEGORIES[0]),
      [checked, handleChange] = React.useState(true),
      [isSubmitting, setIsSubmitting] = React.useState(false),
      [disabled, setDisabled] = React.useState(true),
      [submitStatus, setSubmitStatus] = React.useState({
        type: "",
        message: "",
      }),
      [screenshot, setScreenshot] = React.useState(),
      ref = React.useRef(null),
      ideVersion = useAgentWindowConfig().product,
      isGoogleInternal = !!ideVersion.isGoogleInternal,
      descriptionHint = useFeatureManager().get("feedback"),
      listnrProductId = descriptionHint?.listnrProductId ?? "5372208",
      ideName = descriptionHint?.ideName ?? ideVersion.applicationName;
    ideVersion = ideVersion.version || "unknown";
    descriptionHint = descriptionHint?.getMetadata?.();
    var productVersion = descriptionHint?.productVersion ?? ideVersion,
      fields = descriptionHint?.fields ?? {},
      metadataFields = {
        ideVersion: ideVersion,
        ...fields,
      },
      isFormValid = validateMinLengthText(value, 10);
    descriptionHint =
      isFormValid.problem === "too-short"
        ? "Please provide a more detailed description (at least 10 characters)."
        : undefined;
    var handleChange2 = bucket === "bug-report",
      handleClick = validateMinLengthText(value2, 5);
    ideVersion = handleChange2
      ? handleClick.problem === "too-short"
        ? "Please provide more detailed steps to reproduce (at least 5 characters)."
        : undefined
      : undefined;
    isFormValid = isFormValid.valid && (!handleChange2 || handleClick.valid);
    handleChange2 = (event) => {
      setValue2(event.target.value);
    };
    handleClick = () => {
      setScreenshot(undefined);
      if (ref.current) {
        ref.current.value = "";
      }
    };
    var buildProductSpecificData = () => {
        var productData = [];
        productData.push({
          key: "ideName",
          value: ideName,
          type: 1,
        });
        for (let [key, value] of Object.entries(metadataFields))
          productData.push({
            key: key,
            value: value,
            type: 1,
          });
        productData.push({
          key: "feedbackType",
          value: FEEDBACK_CATEGORY_LABELS[bucket],
          type: 1,
        });
        productData.push({
          key: "userEmail",
          value: checked ? selector.email : "",
          type: 1,
        });
        return productData;
      },
      compressDiagnostics = async (diagnostics) => {
        let binaryData;
        if (disabled && diagnostics)
          try {
            try {
              let parsedDiagnostics = JSON.parse(diagnostics);
              var redactedDiagnostics = JSON.stringify(redactDiagnosticData(parsedDiagnostics));
            } catch {
              redactedDiagnostics = redactDiagnosticString(diagnostics);
            }
            diagnostics = redactedDiagnostics;
            var encoded = new TextEncoder().encode(diagnostics),
              compressedStream = new Blob([encoded])
                .stream()
                .pipeThrough(new CompressionStream("gzip"));
            let response = new Response(compressedStream),
              compressedBuffer = await response.arrayBuffer(),
              uint8Array = new Uint8Array(compressedBuffer);
            encoded = "";
            for (
              compressedStream = 0;
              compressedStream < uint8Array.length;
              compressedStream += 32768
            )
              encoded += String.fromCharCode(
                ...uint8Array.subarray(
                  compressedStream,
                  Math.min(compressedStream + 32768, uint8Array.length)
                )
              );
            binaryData = [
              {
                name: "diagnostics.json.gz",
                mimeType: "application/gzip",
                data: btoa(encoded),
              },
            ];
          } catch (error) {
            undefined;
            console.warn("Failed to compress diagnostics logs for feedback:", error);
          }
        return binaryData;
      };
    return (
      <SettingsPageLayout title={getSettingsScreenLabel("Provide Feedback")}>
        {isGoogleInternal && (
          <a
            href="https://chat.google.com/room/AAQAN-vNGWg"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="feedback-chat-space-card"
            className="flex items-center justify-between px-3 py-2 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors group cursor-pointer text-foreground no-underline mb-2"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex items-center justify-center w-7 h-7 rounded-md bg-secondary text-secondary-foreground shrink-0">
                <SymbolIcon name="chat" size={16} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-medium truncate">Join the Google Chat space</span>
                <span className="text-sm text-secondary-foreground truncate">
                  Ask questions, report issues, and discuss features
                </span>
              </div>
            </div>
            <SymbolIcon
              name="open_in_new"
              size={14}
              className="text-secondary-foreground group-hover:text-foreground shrink-0 ml-2"
            />
          </a>
        )}
        <div className="space-y-3">
          <label className="block font-medium opacity-70">Feedback Type</label>
          <div className="flex flex-col gap-2">
            {FEEDBACK_CATEGORIES.map((value) => (
              <label key={value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="feedbackType"
                  value={value}
                  checked={bucket === value}
                  onChange={() => {
                    setBucket(value);
                  }}
                  className="w-4 h-4 text-primary border-border focus:ring-primary bg-transparent"
                />
                <span className={bucket === value ? "opacity-100 font-medium" : "opacity-80"}>
                  {FEEDBACK_CATEGORY_LABELS[value]}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <label className="block font-medium opacity-70">Description</label>
          <div className="opacity-70 mb-2">{FEEDBACK_CATEGORY_GUIDES[bucket]}</div>
          <div className="relative">
            <textarea
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
              }}
              placeholder={FEEDBACK_CATEGORY_PLACEHOLDERS[bucket]}
              aria-invalid={descriptionHint !== undefined}
              aria-describedby={descriptionHint ? id3 : undefined}
              className={`w-full h-48 p-3 rounded-md bg-muted text-foreground border focus:outline-none focus:ring-1 resize-none ${descriptionHint ? "border-warning focus:border-warning focus:ring-warning" : "focus:border-primary focus:ring-primary"}`}
            />
          </div>
          {descriptionHint && (
            <p
              id={id3}
              data-testid="feedback-description-hint"
              className="flex items-center gap-1.5 text-warning"
            >
              <SymbolIcon name="warning" className="w-4 h-4 flex-shrink-0 text-warning" />
              {descriptionHint}
            </p>
          )}
        </div>
        {bucket === "bug-report" && (
          <div className="space-y-2 animate-fade-in">
            <label className="block font-medium opacity-70">Steps to Reproduce</label>
            <div className="relative">
              <textarea
                value={value2}
                onChange={handleChange2}
                placeholder="Please list the steps to reproduce the issue"
                aria-invalid={ideVersion !== undefined}
                aria-describedby={ideVersion ? id4 : undefined}
                className={`w-full h-32 p-3 rounded-md bg-muted text-foreground border focus:outline-none focus:ring-1 resize-none ${ideVersion ? "border-warning focus:border-warning focus:ring-warning" : "focus:border-primary focus:ring-primary"}`}
              />
            </div>
            {ideVersion && (
              <p
                id={id4}
                data-testid="feedback-steps-hint"
                className="flex items-center gap-1.5 text-warning"
              >
                <SymbolIcon name="warning" className="w-4 h-4 flex-shrink-0 text-warning" />
                {ideVersion}
              </p>
            )}
          </div>
        )}
        <div className="space-y-2">
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              var file = event.target.files?.[0];
              if (file) {
                var fileReader = new FileReader();
                fileReader.onload = () => {
                  var base64Content = fileReader.result.split(",")[1],
                    image = new Image();
                  image.onload = () => {
                    setScreenshot({
                      mimeType: file.type,
                      base64Content: base64Content,
                      dimensions: {
                        width: image.width,
                        height: image.height,
                      },
                      fileName: file.name,
                      fileSize: file.size,
                    });
                  };
                  image.src = fileReader.result;
                };
                fileReader.readAsDataURL(file);
              }
            }}
            ref={ref}
            className="hidden"
          />
          {screenshot ? (
            <>
              <div
                data-tooltip-id={screenshot.fileSize > 1e7 ? id2 : undefined}
                className={`flex items-center gap-2 p-2 rounded-md bg-muted border ${screenshot.fileSize > 1e7 ? "border-red-500" : "border-border"}`}
              >
                <SymbolIcon name="attach_file" className="w-4 h-4 opacity-70 flex-shrink-0" />
                <span className="truncate flex-1 opacity-90">{screenshot.fileName}</span>
                {screenshot.fileSize > 1e7 && (
                  <SymbolIcon name="error" className="w-4 h-4 text-red-500 flex-shrink-0" />
                )}
                <button
                  type="button"
                  onClick={handleClick}
                  className="opacity-50 hover:opacity-100 flex-shrink-0"
                >
                  <SymbolIcon name="close" className="w-4 h-4" />
                </button>
              </div>
              {screenshot.fileSize > 1e7 && (
                <CompactTooltipBaseUi id={id2} place="bottom" noArrow>
                  Screenshot must be under 10 MB
                </CompactTooltipBaseUi>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={() => ref.current?.click()}
              className="flex items-center gap-2 opacity-70 hover:opacity-100 cursor-pointer"
            >
              <SymbolIcon name="attach_file" className="w-4 h-4" />
              <span>Attach a screenshot (optional)</span>
            </button>
          )}
        </div>
        <div className="space-y-2">
          <Checkbox
            label="Attach Antigravity server logs"
            checked={disabled}
            onChange={(shouldAttach) => {
              setDisabled(shouldAttach);
              if (shouldAttach) {
                handleChange(true);
              }
            }}
          />
          {selector.email && (
            <>
              <div data-tooltip-id={disabled ? id : undefined}>
                <Checkbox
                  label={"Send feedback as " + selector.email}
                  checked={checked}
                  onChange={handleChange}
                  disabled={disabled}
                />
              </div>
              {disabled && (
                <CompactTooltipBaseUi id={id} place="right" noArrow>
                  Attaching logs requires an email address
                </CompactTooltipBaseUi>
              )}
            </>
          )}
        </div>
        <div className="space-y-3">
          <Button
            variant="primary"
            size="sm"
            onClick={async () => {
              setSubmitStatus({
                type: "",
                message: "",
              });
              setIsSubmitting(true);
              try {
                let description = value;
                description += `\n\nIDE Name: ${ideName}`;
                for (let [fieldKey, fieldValue] of Object.entries(fields))
                  description += `\n${fieldKey}: ${fieldValue}`;
                description += `\nIs Google User Reported: ${selector.email.endsWith("@google.com")}`;
                if (bucket === "bug-report" && value2) {
                  description += `\n\nSteps to Reproduce:\n${value2}`;
                }
                let diagnostics;
                if (disabled) {
                  diagnostics = await diagnosticsService.getDiagnostics();
                  try {
                    let parsedDiagnostics = JSON.parse(diagnostics);
                    description += `\n\nTotal Active Workspace Windows: ${Object.keys(parsedDiagnostics).length}`;
                  } catch (error) {
                    recordError(uiErrorIds.FEEDBACK_SUBMIT_FAILED, error);
                  }
                }
                let payload = {
                    feedback: {
                      productId: listnrProductId,
                      bucket: bucket,
                      commonData: {
                        description: description,
                        productVersion: productVersion,
                        productSpecificData: buildProductSpecificData(),
                        productSpecificBinaryData: await compressDiagnostics(diagnostics),
                        userEmail: checked ? selector.email : "",
                      },
                      webData: {
                        navigator: {
                          userAgent: navigator.userAgent,
                        },
                        url: location.href,
                      },
                      screenshot: screenshot
                        ? {
                            mimeType: screenshot.mimeType,
                            dimensions: screenshot.dimensions,
                            base64Content: screenshot.base64Content,
                          }
                        : undefined,
                    },
                  },
                  response = await fetch(
                    `https://feedback-pa.googleapis.com/v1/feedback/products/${listnrProductId}/web:submit?key=AIzaSyCNwssj18yx5z0YgvDoBCiewnY_xSXyaWk`,
                    {
                      method: "POST",
                      body: JSON.stringify(payload),
                      headers: {
                        "Content-Type": "application/json",
                        "X-Goog-Api-Key": "AIzaSyCNwssj18yx5z0YgvDoBCiewnY_xSXyaWk",
                      },
                    }
                  );
                if (response.ok) {
                  setSubmitStatus({
                    type: "success",
                    message: "Thank you! Your feedback has been submitted successfully.",
                  });
                  setValue("");
                  setValue2("");
                  setScreenshot(undefined);
                  if (ref.current) ref.current.value = "";
                  setTimeout(
                    () =>
                      setSubmitStatus({
                        type: "",
                        message: "",
                      }),
                    5e3
                  );
                } else {
                  let errorText = await response.text();
                  recordError(
                    uiErrorIds.FEEDBACK_SUBMIT_FAILED,
                    Error(`Failed to submit feedback to Listnr: ${response.status} ${errorText}`)
                  );
                  setSubmitStatus({
                    type: "error",
                    message: "An error occurred while submitting your feedback. Please try again.",
                  });
                  setTimeout(
                    () =>
                      setSubmitStatus({
                        type: "",
                        message: "",
                      }),
                    7e3
                  );
                }
                setIsSubmitting(false);
              } catch (error) {
                undefined;
                recordError(uiErrorIds.FEEDBACK_SUBMIT_FAILED, error);
                setSubmitStatus({
                  type: "error",
                  message: "An error occurred while submitting your feedback. Please try again.",
                });
                setTimeout(
                  () =>
                    setSubmitStatus({
                      type: "",
                      message: "",
                    }),
                  7e3
                );
                setIsSubmitting(false);
              }
            }}
            disabled={
              !isFormValid ||
              (screenshot !== undefined && screenshot.fileSize > 1e7) ||
              isSubmitting
            }
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <LoadingSpinner size={16} />
                <span>Submitting...</span>
              </div>
            ) : (
              "Submit"
            )}
          </Button>
          {!disabled && (
            <p className="italic opacity-70">
              We recommend attaching logs. Attaching logs will help the Antigravity team act on and
              prioritize your feedback.
            </p>
          )}
          <p className="opacity-70">
            {"Visit"}{" "}
            <a
              href="https://support.google.com/legal/troubleshooter/1114905?hl=en#ts=1115658"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hover:underline"
            >
              Legal Help
            </a>{" "}
            {"to ask for content changes for legal reasons."}
          </p>
          {submitStatus.message && submitStatus.type === "success" && (
            <div className="p-3 rounded-md bg-card border border-border flex items-center gap-2 animate-fade-in">
              <SymbolIcon name="check" className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-500" />
              <p className="text-foreground">{submitStatus.message}</p>
            </div>
          )}
          {submitStatus.message && submitStatus.type === "error" && (
            <div className="p-3 rounded-md bg-card border border-red-500 flex items-center gap-2 animate-fade-in">
              <SymbolIcon name="close" className="w-5 h-5 flex-shrink-0 text-red-500" />
              <p className="text-foreground">{submitStatus.message}</p>
            </div>
          )}
        </div>
      </SettingsPageLayout>
    );
  });
  ButtonLink = React.forwardRef(
    (
      {
        variant = "secondary",
        size = "sm",
        icon: icon,
        tooltip: tooltip,
        className: className,
        children: children,
        href: href,
        onActivate: onActivate,
        onClick: onClick,
        "aria-label": ariaLabel,
        ...restProps
      },
      ref
    ) => {
      var {
        combinedClassName: combinedClassName,
        inner: inner,
        tooltipNode: tooltipNode,
        tooltipId: tooltipId,
        hasTooltip: hasTooltip,
        computedAriaLabel: computedAriaLabel,
      } = useButtonBaseProps({
        variant: variant,
        size: size,
        icon: icon,
        tooltip: tooltip,
        className: className,
        children: children,
        "aria-label": ariaLabel,
      });
      return (
        <>
          <a
            ref={ref}
            href={href}
            className={combinedClassName}
            aria-label={computedAriaLabel}
            data-tooltip-id={hasTooltip ? tooltipId : undefined}
            onClick={(event) => {
              onClick?.(event);
              if (onActivate && !isModifiedClickEvent(event)) {
                event.preventDefault();
                onActivate();
              }
            }}
            {...restProps}
          >
            {inner}
          </a>
          {tooltipNode}
        </>
      );
    }
  );
  ButtonLink.displayName = "ButtonLink";
  THINKING_EFFORT_ORDER = ["low", "medium", "high", "xhigh", "max"];
  THINKING_EFFORT_LABELS = {
    low: "Low",
    medium: "Medium",
    high: "High",
    xhigh: "Extra",
    max: "Max",
  };
  MODEL_EFFORT_OVERRIDES = new Map();
  MODEL_EFFORT_LABEL_REGEX = /^(.*?)\s*\((low|medium|high|xhigh|max)(?:\s+thinking)?\)\s*$/i;
  parseModelEffortFromLabel = (label) => {
    if ((label = MODEL_EFFORT_LABEL_REGEX.exec(label)))
      return {
        base: label[1].trim(),
        effort: label[2].toLowerCase(),
      };
  };
  parseModelEffortInfo = (option) => {
    if (!option.isCustom)
      return MODEL_EFFORT_OVERRIDES.get(option.value) ?? parseModelEffortFromLabel(option.label);
  };
  modelEffortMetadataCache = new WeakMap();
  modelEffortOrderCache = new WeakMap();
  buildModelEffortIndex = (models, groupedModels) => {
    if (models.length === 0) return new Map();
    if (
      groupedModels &&
      Object.keys(groupedModels).length > 0 &&
      (groupedModels = buildGroupedModelEffortIndex(models, groupedModels))
    )
      return groupedModels;
    groupedModels = new Map();
    for (let option of models) {
      models = parseModelEffortInfo(option);
      if (!models) continue;
      let byEffort = groupedModels.get(models.base);
      if (!byEffort) {
        byEffort = new Map();
        groupedModels.set(models.base, byEffort);
      }
      if (!byEffort.has(models.effort)) {
        byEffort.set(models.effort, option);
      }
    }
    return groupedModels;
  };
  getOrderedEfforts = (byEffort) => {
    var cachedOrder = byEffort ? modelEffortOrderCache.get(byEffort) : undefined;
    return cachedOrder
      ? [...cachedOrder]
      : byEffort
        ? THINKING_EFFORT_ORDER.filter((item) => byEffort.has(item))
        : [];
  };
  getModelEffortGroup = (option, byEffort) => {
    var metadata = modelEffortMetadataCache.get(byEffort);
    if (metadata) {
      byEffort = (byEffort = lookupGroupedModelEntry(metadata, option))
        ? metadata.groupsByKey.get(byEffort.groupKey)
        : undefined;
      return !byEffort || byEffort.byEffort.size < 2
        ? undefined
        : {
            base: byEffort.displayName,
            efforts: getOrderedEfforts(byEffort.byEffort),
            byEffort: byEffort.byEffort,
          };
    }
    if (
      (metadata = parseModelEffortInfo(option)) &&
      (byEffort = byEffort.get(metadata.base)) &&
      !(byEffort.size < 2)
    )
      return {
        base: metadata.base,
        efforts: getOrderedEfforts(byEffort),
        byEffort: byEffort,
      };
  };
  resolveGroupDefaultEffort = (index, selected, groupKey) => {
    var metadata = modelEffortMetadataCache.get(index);
    if (metadata) {
      index = (groupKey = metadata.groupsByKey.has(groupKey)
        ? groupKey
        : (metadata.groupsByDisplayName.get(groupKey) ?? undefined))
        ? index.get(groupKey)
        : undefined;
      if (!groupKey || !index) return;
      selected = selected ? lookupGroupedModelEntry(metadata, selected) : undefined;
      return selected?.groupKey === groupKey && index.has(selected.effort)
        ? selected.effort
        : index.has("medium")
          ? "medium"
          : getOrderedEfforts(index)[0];
    }
    if ((metadata = index.get(groupKey)))
      return selected && ((selected = parseModelEffortInfo(selected)), selected?.base === groupKey)
        ? selected.effort
        : metadata.has("medium")
          ? "medium"
          : getOrderedEfforts(metadata)[0];
  };
  getModelDisplayAndEffort = (option, index) => {
    var metadata = modelEffortMetadataCache.get(index);
    if (metadata) {
      metadata = (index = lookupGroupedModelEntry(metadata, option))
        ? metadata.groupsByKey.get(index.groupKey)
        : undefined;
      return index && metadata && metadata.byEffort.size >= 2
        ? {
            name: metadata.displayName,
            effort: index.effort,
          }
        : {
            name: option.label,
          };
    }
    index = (metadata = getModelEffortGroup(option, index))
      ? parseModelEffortInfo(option)
      : undefined;
    return metadata && index
      ? {
          name: metadata.base,
          effort: index.effort,
        }
      : {
          name: option.label,
        };
  };
  ROLE_MODEL_EFFORT_RANK = ["low", "medium", "high", "xhigh", "max"];
  EMPTY_MODEL_ROLES_CONFIG = {
    orchestrators: [],
    executors: [],
  };
  MODEL_EFFORT_SUFFIX_REGEX = /-(low|medium|high|xhigh|max)$/;
  MenuPaddingContext = React.createContext({
    pad: true,
  });
  MenuSearchContext = React.createContext(null);
  VIEWPORT_COLLISION_BOUNDARY = [];
  SUBMENU_COLLISION_AVOIDANCE = {
    side: "flip",
    align: "shift",
    fallbackAxisSide: "end",
  };
  SUBMENU_COLLISION_PADDING = {
    top: 5,
    right: 120,
    bottom: 5,
    left: 5,
  };
  DropdownMenuContext = React.createContext(null);
  MenuSubmenuContext = React.createContext(null);
  OverlayRadioGroupContext = React.createContext(null);
  OrchestratorPickerRows = ({
    rows: rows,
    index: index,
    selected: selected,
    onPick: onPick,
    submenuCollisionBoundary: submenuCollisionBoundary,
  }) => {
    var closeDropdownMenu = useCloseDropdownMenu(),
      selectedGroupKey = selected
        ? (getModelEffortGroupKey(selected, index) ?? getModelEffortGroup(selected, index)?.base)
        : undefined;
    return (
      <>
        {rows.map((item) => {
          if (item.kind === "model")
            return (
              <DropdownMenuItem
                key={item.option.value}
                data-testid="orchestrator-picker-row"
                data-model-label={item.option.label}
                selected={item.option.value === selected?.value}
                onClick={() => {
                  onPick(item.option);
                  closeDropdownMenu();
                }}
              >
                <span className="truncate">{item.option.label}</span>
              </DropdownMenuItem>
            );
          var group = item.group,
            groupKey = item.groupKey,
            selected2 = selectedGroupKey === groupKey,
            groupDefaultEffort =
              resolveGroupDefaultEffort(index, selected, groupKey) ?? group.efforts[0],
            formatEffortLabel = (effort) => {
              var option = group.byEffort.get(effort);
              return option ? getEffortLabel(effort, index, option) : effort;
            };
          return (
            <OverlayMenuSubmenu key={groupKey} title={group.base}>
              <OverlayMenuSubmenuTrigger
                selected={selected2}
                data-testid="orchestrator-picker-row"
                data-model-base={group.base}
                onDesktopClick={() => {
                  var option = group.byEffort.get(groupDefaultEffort);
                  if (option) {
                    onPick(option);
                    closeDropdownMenu();
                  }
                }}
              >
                <span className="truncate text-left">{group.base}</span>
                <span className="shrink-0 opacity-70">{formatEffortLabel(groupDefaultEffort)}</span>
              </OverlayMenuSubmenuTrigger>
              <DropdownMenuContent
                side="right"
                align="start"
                collisionBoundary={submenuCollisionBoundary}
                className="min-w-40"
              >
                <DropdownMenuRadioGroup
                  value={selected2 ? groupDefaultEffort : ""}
                  onValueChange={(effort) => {
                    if ((effort = group.byEffort.get(effort))) {
                      onPick(effort);
                      closeDropdownMenu();
                    }
                  }}
                >
                  {group.efforts.map((value) => (
                    <OverlayMenuRadioItem key={value} value={value}>
                      <span data-testid="orchestrator-picker-effort" data-effort={value}>
                        {formatEffortLabel(value)}
                      </span>
                    </OverlayMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </OverlayMenuSubmenu>
          );
        })}
      </>
    );
  };
  OrchestratorModelPicker = ({
    label: label,
    description: description,
    candidates: candidates,
    groupedModels: groupedModels,
    defaultModel: defaultModel,
    value: value,
    onChange: onChange,
    testId: testId,
  }) => {
    var id = useStableUuid(),
      labelId = `orchestrator-picker-label-${id}`,
      descriptionId = `orchestrator-picker-description-${id}`;
    id = `orchestrator-picker-value-${id}`;
    var index = React.useMemo(
        () => buildModelEffortIndex([...candidates], groupedModels),
        [candidates, groupedModels]
      ),
      rows = React.useMemo(() => buildModelSelectorRows(candidates, index), [candidates, index]),
      selected =
        (value !== codeiumCommonPb.Model.UNSPECIFIED
          ? candidates.find((item) => item.value === value)
          : undefined) ?? defaultModel,
      { name: name, effortLabel: effortLabel } = selected
        ? splitModelNameAndEffort(selected, index)
        : {
            name: "Default",
            effortLabel: undefined,
          };
    return (
      <SettingsRow
        data-testid={testId}
        label={label}
        description={description}
        labelId={labelId}
        descriptionId={descriptionId}
        rightElement={
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-labelledby={`${labelId} ${id}`}
                aria-describedby={descriptionId}
                className="agy-select-trigger appearance-none px-2 py-1 bg-secondary text-secondary-foreground hover:text-foreground rounded-md border-none cursor-pointer flex shrink-0 items-center gap-1 justify-between whitespace-nowrap min-w-[140px] max-w-[260px]"
              >
                <span id={id} className="flex min-w-0 items-center gap-1">
                  <span className="min-w-0 truncate">{name}</span>
                  {effortLabel && (
                    <>
                      {" "}
                      <span className="shrink-0 opacity-70">{effortLabel}</span>
                    </>
                  )}
                </span>
                <SymbolIcon
                  name="keyboard_arrow_down"
                  className="w-3 h-3 shrink-0 opacity-70 ml-auto"
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="bottom"
              align="end"
              className="min-w-56 max-w-80 !w-max p-1 max-h-[min(var(--available-height,calc(100dvh-16px)),calc(100dvh-16px))]"
            >
              <div className="flex flex-col min-h-0 gap-px overflow-y-auto overscroll-y-none scrollbar-none">
                <OrchestratorPickerRows
                  rows={rows}
                  index={index}
                  selected={selected}
                  onPick={(option) => {
                    onChange(
                      option.value === defaultModel?.value
                        ? codeiumCommonPb.Model.UNSPECIFIED
                        : option.value
                    );
                  }}
                />
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        }
      />
    );
  };
  OrchestratorSettingsSection = () => {
    var value = useIsSettingVisible(),
      selector = useSelector(selectVisibleModelConfigs),
      groupedModels = useSelector(
        (state) => state.userStatus?.cascadeModelConfigData?.groupedModels
      ),
      isEnabled =
        findEnabledOrchestratorOption(selector) !== undefined &&
        value("orchestratorModel") &&
        value("orchestratorExecutorModel"),
      orchestratorModelRoles = useOrchestratorModelRoles(isEnabled);
    value = usePrefValue("orchestratorModel", isEnabled) ?? codeiumCommonPb.Model.UNSPECIFIED;
    var value2 =
        usePrefValue("orchestratorExecutorModel", isEnabled) ?? codeiumCommonPb.Model.UNSPECIFIED,
      candidates = React.useMemo(
        () => (isEnabled ? filterRoleModels(selector, "orchestrator", orchestratorModelRoles) : []),
        [isEnabled, selector, orchestratorModelRoles]
      ),
      candidates2 = React.useMemo(
        () => (isEnabled ? filterRoleModels(selector, "executor", orchestratorModelRoles) : []),
        [isEnabled, selector, orchestratorModelRoles]
      ),
      context = React.useContext(SettingsContext),
      handleChange = React.useCallback(
        (model) => {
          context?.getState().setPrefValue("orchestratorModel", model);
        },
        [context]
      ),
      handleChange2 = React.useCallback(
        (model) => {
          context?.getState().setPrefValue("orchestratorExecutorModel", model);
        },
        [context]
      );
    return isEnabled && candidates.length !== 0 && candidates2.length !== 0 ? (
      <SettingsSection
        title="Orchestrator Settings"
        subtitle="Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens."
      >
        <SettingsCard>
          <OrchestratorModelPicker
            testId="orchestrator-model"
            label="Orchestrator Model"
            description="Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu."
            candidates={candidates}
            groupedModels={groupedModels}
            defaultModel={selectDefaultRoleModel(
              candidates,
              "orchestrator",
              orchestratorModelRoles
            )}
            value={value}
            onChange={handleChange}
          />
          <OrchestratorModelPicker
            testId="orchestrator-executor-model"
            label="Executor Model"
            description="Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model."
            candidates={candidates2}
            groupedModels={groupedModels}
            defaultModel={selectDefaultRoleModel(candidates2, "executor", orchestratorModelRoles)}
            value={value2}
            onChange={handleChange2}
          />
        </SettingsCard>
      </SettingsSection>
    ) : null;
  };
  TrackedToggleSettingRow = ({
    label: label,
    description: description,
    isSwitchOn: isSwitchOn,
    pushUpdate: pushUpdate,
    disabled = false,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      labelId = `provider-switch-label-${useStableUuid()}`,
      handleCheckedChange = React.useCallback(
        async (checked) => {
          logEvent("SETTING_CHANGED", {
            extra: {
              setting: label,
              value: String(checked),
            },
          });
          pushUpdate(checked);
        },
        [pushUpdate, logEvent, label]
      );
    return (
      <SettingsRow
        label={label}
        labelId={labelId}
        description={description}
        rightElement={
          <ToggleSwitch
            checked={isSwitchOn}
            onCheckedChange={handleCheckedChange}
            disabled={disabled}
            aria-labelledby={labelId}
          />
        }
      />
    );
  };
  strokeDasharray2 = 2 * Math.PI * 13;
  useApplyCreditsUpdate = () => {
    var dispatch = useDispatch(),
      context = React.useContext(SettingsContext);
    return React.useCallback(
      (update) => {
        dispatch(applyCreditsUpdate(update));
        if (update.type === "setUseAICredits") {
          context?.getState().setPrefValue("useAICredits", update.useAICredits);
        }
      },
      [dispatch, context]
    );
  };
  const ONE_MILLION_COMPACTION_PRESETS = [500000, 700000, 800000, 850000, 900000];
  const SMALL_MODEL_COMPACTION_PRESETS = [64000, 100000, 128000, 160000, 180000, 256000, 500000];
  const formatCompactCompactionTokens = (n) => {
    var value = Number(n);
    if (!Number.isFinite(value) || value <= 0) return "0";
    if (value < 1000) return String(Math.round(value));
    if (value < 10000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    if (value < 999500) return `${Math.round(value / 1000)}k`;
    var millions = value / 1000000;
    var rounded = Math.round(millions * 10) / 10;
    return `${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)}M`;
  };
  const formatExactTokenCount = (n) => {
    var value = Number(n);
    if (!Number.isFinite(value) || value <= 0) return "0";
    return Math.round(value).toLocaleString("en-US");
  };
  const parseCompactionThresholdInput = (raw, maxContextTokens) => {
    var cleaned = String(raw ?? "")
      .trim()
      .replace(/[,_\s]+/g, "");
    if (!cleaned) {
      return { kind: "reset", tokens: 0 };
    }
    var match = /^(\d+(?:\.\d+)?)(k|m)?$/i.exec(cleaned);
    if (!match) {
      return { kind: "invalid", tokens: 0 };
    }
    var num = Number(match[1]);
    if (!Number.isFinite(num) || num <= 0) {
      return { kind: "invalid", tokens: 0 };
    }
    var suffix = (match[2] || "").toLowerCase();
    var mult = suffix === "m" ? 1000000 : suffix === "k" ? 1000 : 1;
    var tokens = Math.round(num * mult);
    if (tokens < 1000) {
      return { kind: "invalid", tokens: 0 };
    }
    if (maxContextTokens > 0 && tokens > maxContextTokens) {
      tokens = maxContextTokens;
    }
    return { kind: "value", tokens: tokens };
  };
  const getCompactionDropdownPresets = (model) => {
    var maxCtx = Number(model?.maxContextTokens ?? 0);
    var defaultTh = Number(model?.defaultCompactionThreshold ?? 0);
    if (maxCtx >= 1000000) {
      return ONE_MILLION_COMPACTION_PRESETS;
    }
    return SMALL_MODEL_COMPACTION_PRESETS.filter(
      (preset) => preset < maxCtx && preset !== defaultTh
    );
  };
  const ModelCompactionRow = ({ model: model, onChangeThreshold: onChangeThreshold }) => {
    var maxCtx = Number(model?.maxContextTokens ?? 0),
      maxOut = Number(model?.maxOutputTokens ?? 0),
      defaultTh = Number(model?.defaultCompactionThreshold ?? 0),
      customTh = Number(model?.customCompactionThreshold ?? 0),
      effectiveTh = Number(model?.effectiveCompactionThreshold ?? defaultTh),
      presets = React.useMemo(() => getCompactionDropdownPresets(model), [model]),
      isPresetMatch = customTh > 0 && presets.includes(customTh),
      selectValue = customTh <= 0 ? "default" : isPresetMatch ? String(customTh) : "custom",
      dropdownOptions = React.useMemo(() => {
        var opts = ["default", ...presets.map((p) => String(p))];
        if (!isPresetMatch && customTh > 0) {
          opts.push("custom");
        }
        return opts;
      }, [presets, isPresetMatch, customTh]),
      resolveDropdownLabel = React.useCallback(
        (opt) => {
          if (opt === "default") {
            return `Default (${formatCompactCompactionTokens(defaultTh)})`;
          }
          if (opt === "custom") {
            return `Custom (${formatCompactCompactionTokens(customTh)})`;
          }
          return formatCompactCompactionTokens(Number(opt));
        },
        [defaultTh, customTh]
      ),
      [draft, setDraft] = React.useState(customTh > 0 ? String(customTh) : ""),
      [invalid, setInvalid] = React.useState(false);

    React.useEffect(() => {
      setDraft(customTh > 0 ? String(customTh) : "");
      setInvalid(false);
    }, [customTh, model?.modelId]);

    var commitDraft = React.useCallback(() => {
      var parsed = parseCompactionThresholdInput(draft, maxCtx);
      if (parsed.kind === "invalid") {
        setInvalid(true);
        return;
      }
      setInvalid(false);
      if (parsed.kind === "reset") {
        if (customTh > 0) {
          onChangeThreshold(model.modelId, 0);
        } else {
          setDraft("");
        }
        return;
      }
      if (parsed.tokens !== customTh) {
        onChangeThreshold(model.modelId, parsed.tokens);
      } else {
        setDraft(String(parsed.tokens));
      }
    }, [draft, maxCtx, customTh, model?.modelId, onChangeThreshold]);

    return (
      <div
        data-testid={`model-compaction-row-${model.modelId}`}
        className="py-2.5 px-3 w-full bg-transparent flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="min-w-0 flex-1 flex flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-sm font-medium text-foreground truncate">
              {model.displayName || model.modelId}
            </span>
            {model.isInternal && (
              <span className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-secondary text-muted-foreground border border-border">
                Internal
              </span>
            )}
            {customTh > 0 && (
              <span className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-primary/15 text-primary border border-primary/30">
                Custom
              </span>
            )}
          </div>
          <div
            className="text-[11px] font-mono text-muted-foreground break-all select-all"
            title={
              Array.isArray(model.variantModelIds) && model.variantModelIds.length > 1
                ? `Applies to all thinking levels: ${model.variantModelIds.join(", ")}`
                : undefined
            }
          >
            {model.modelId}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground mt-0.5">
            <span>
              {"Max context: "}
              <span className="text-foreground font-medium">
                {formatCompactCompactionTokens(maxCtx)}
              </span>
              {maxCtx > 0 && (
                <span className="opacity-70">{` (${formatExactTokenCount(maxCtx)})`}</span>
              )}
            </span>
            <span>
              {"Max output: "}
              <span className="text-foreground font-medium">
                {formatCompactCompactionTokens(maxOut)}
              </span>
              {maxOut > 0 && (
                <span className="opacity-70">{` (${formatExactTokenCount(maxOut)})`}</span>
              )}
            </span>
            <span>
              {"Auto-compact: "}
              <span
                className={
                  customTh > 0 ? "text-primary font-medium" : "text-foreground font-medium"
                }
              >
                {formatCompactCompactionTokens(effectiveTh)}
              </span>
              {customTh > 0 && (
                <span className="opacity-70">
                  {` (default ${formatCompactCompactionTokens(defaultTh)})`}
                </span>
              )}
            </span>
          </div>
        </div>
        <div className="shrink-0 flex flex-wrap items-center gap-1.5 sm:justify-end">
          <SelectDropdown
            nativeOnMobile
            value={resolveDropdownLabel(selectValue)}
            options={dropdownOptions}
            displayResolver={resolveDropdownLabel}
            onSelect={(next) => {
              if (next === "default") {
                onChangeThreshold(model.modelId, 0);
                return;
              }
              if (next === "custom") return;
              var numeric = Number(next);
              if (Number.isFinite(numeric) && numeric > 0) {
                onChangeThreshold(model.modelId, numeric);
              }
            }}
            triggerClassName="normal-case h-7 min-w-[136px] text-xs py-0.5"
          />
          <input
            type="text"
            inputMode="text"
            aria-label={`Custom auto-compaction threshold for ${model.modelId}`}
            placeholder={`Custom (e.g. ${maxCtx >= 1000000 ? "600k" : formatCompactCompactionTokens(defaultTh)})`}
            title={`Enter a custom token threshold (e.g. 600000 or 600k, max ${formatExactTokenCount(maxCtx)}). Clear to reset to default.`}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (invalid) setInvalid(false);
            }}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.currentTarget.blur();
              } else if (e.key === "Escape") {
                setDraft(customTh > 0 ? String(customTh) : "");
                setInvalid(false);
                e.currentTarget.blur();
              }
            }}
            className={joinClassNames(
              "h-7 w-[124px] rounded-md border bg-transparent px-2 text-xs font-mono text-foreground placeholder:text-muted-foreground/70 outline-none focus:border-primary",
              invalid ? "border-red-500 focus:border-red-500" : "border-border"
            )}
          />
          {customTh > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
              onClick={() => onChangeThreshold(model.modelId, 0)}
              title="Reset to model default threshold"
            >
              Reset
            </Button>
          )}
        </div>
      </div>
    );
  };
  const ModelCompactionSettingsSection = () => {
    var settingsState = useSettingsState(),
      compactionState = usePrefValueStrict("modelCompactionSettings"),
      models = Array.isArray(compactionState?.models) ? compactionState.models : [],
      isLoading = Boolean(compactionState?.loading) && models.length === 0,
      [query, setQuery] = React.useState(""),
      [showInternal, setShowInternal] = React.useState(true),
      internalCount = React.useMemo(
        () => models.filter((m) => Boolean(m?.isInternal)).length,
        [models]
      ),
      customCount = React.useMemo(
        () => models.filter((m) => Number(m?.customCompactionThreshold ?? 0) > 0).length,
        [models]
      ),
      filteredModels = React.useMemo(() => {
        var needle = query.trim().toLowerCase();
        return models.filter((m) => {
          if (!m) return false;
          if (!showInternal && m.isInternal) return false;
          if (!needle) return true;
          return (
            String(m.displayName ?? "").toLowerCase().includes(needle) ||
            String(m.modelId ?? "").toLowerCase().includes(needle) ||
            String(m.modelEnum ?? "").toLowerCase().includes(needle) ||
            (Array.isArray(m.variantModelIds) &&
              m.variantModelIds.some((vid) => String(vid ?? "").toLowerCase().includes(needle)))
          );
        });
      }, [models, query, showInternal]),
      handleChangeThreshold = React.useCallback(
        (modelId, threshold) => {
          settingsState.setPrefValue("modelCompactionSettings", {
            modelId: modelId,
            threshold: threshold,
          });
        },
        [settingsState]
      );

    return (
      <SettingsSection
        title="Available Models & Auto-Compaction"
        subtitle="Inspect each model's internal ID, max context, max output, and customize its auto-compaction threshold (also used by the chat context ring)."
        count={filteredModels.length}
      >
        <SettingsCard>
          <div className="py-2 px-3 flex flex-wrap items-center justify-between gap-2 bg-transparent">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter models by name or internal ID..."
              aria-label="Filter available models"
              className="h-7 flex-1 min-w-[180px] rounded-md border border-border bg-transparent px-2.5 text-xs text-foreground placeholder:text-muted-foreground/70 outline-none focus:border-primary"
            />
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {customCount > 0 && (
                <span className="rounded px-1.5 py-0.5 text-[11px] font-medium bg-primary/15 text-primary border border-primary/30">
                  {`${customCount} custom`}
                </span>
              )}
              {internalCount > 0 && (
                <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showInternal}
                    onChange={(e) => setShowInternal(e.target.checked)}
                    className="accent-primary cursor-pointer"
                  />
                  <span>{`Show internal (${internalCount})`}</span>
                </label>
              )}
            </div>
          </div>
          {isLoading ? (
            <div className="flex items-center justify-center py-8 w-full bg-transparent">
              <LoadingSpinner className="h-6 w-6 text-muted-foreground" />
            </div>
          ) : filteredModels.length === 0 ? (
            <div className="text-secondary-foreground text-sm py-4 px-3">
              {models.length === 0
                ? "No available models loaded yet. Sign in or click Refresh above."
                : "No models match your filter."}
            </div>
          ) : (
            filteredModels.map((model) => (
              <ModelCompactionRow
                key={model.modelId}
                model={model}
                onChangeThreshold={handleChangeThreshold}
              />
            ))
          )}
        </SettingsCard>
      </SettingsSection>
    );
  };
  ModelsSettingsPage = ({ isActive: isActive }) => {
    var recordError = useRecordError(),
      settingsState = useSettingsState(),
      selector = useSelector(selectUserStatus),
      cloudCodeService = useCloudCodeService(),
      ref = React.useRef(0),
      nameShort = useAgentWindowConfig().product.nameShort,
      authState = useSelector(selectCurrentAuthState),
      isGcpTos = authState?.context.isGcpTos ?? false;
    authState = authState?.state ?? "signedOut";
    var userTierDescription = selector && selector.userTier?.description,
      upgradeSubscriptionText = selector?.userTier?.upgradeSubscriptionText || "";
    if (!defaultSettingsRegistry.get("useAICredits")) throw Error("useAICreditsConfig not found");
    var [quotaGroups, setQuotaGroups] = React.useState(undefined),
      [subtitle, setSubtitle] = React.useState(undefined),
      fetchQuotaAndCredits = React.useCallback(
        (forceRefresh) => {
          cloudCodeService
            .retrieveUserQuotaSummary?.(forceRefresh)
            ?.then((result) => {
              setQuotaGroups(result.response?.groups || []);
              setSubtitle(result.response?.description);
            })
            .catch((error) => {
              recordError(uiErrorIds.USER_QUOTA_FETCH_FAILED, error);
            });
          cloudCodeService.loadCodeAssist(forceRefresh).catch((error) => {
            recordError(uiErrorIds.CREDITS_FETCH_FAILED, error);
          });
        },
        [cloudCodeService, recordError]
      ),
      refreshData = React.useCallback(
        (forceRefresh) => {
          var current = Date.now();
          if (isActive && (forceRefresh || current - ref.current > 5e3)) {
            ref.current = current;
            if (forceRefresh) {
              setQuotaGroups(undefined);
            }
            fetchQuotaAndCredits(forceRefresh);
            settingsState.setPrefValue("modelCompactionSettings", {
              type: "refresh",
              forceRefresh: Boolean(forceRefresh),
            });
          }
        },
        [isActive, fetchQuotaAndCredits, settingsState]
      ),
      handleClick = React.useCallback(() => {
        refreshData(true);
      }, [refreshData]);
    React.useEffect(() => {
      if (isActive) {
        refreshData(false);
      }
    }, [isActive, refreshData]);
    var { useAICredits: useAICredits, availableCredits: availableCredits } =
        useSelector(selectCreditsState),
      isSettingVisible = useIsSettingVisible(),
      applyCreditsUpdate = useApplyCreditsUpdate(),
      pushUpdate = React.useMemo(
        () => (useAICredits) =>
          applyCreditsUpdate({
            type: "setUseAICredits",
            useAICredits: useAICredits,
          }),
        [applyCreditsUpdate]
      ),
      renderQuotaSection = () => {
        switch (true) {
          case quotaGroups === undefined:
            return (
              <SettingsSection title="Model Quota" subtitle={subtitle}>
                <SettingsCard>
                  <div className="flex items-center justify-center py-8 w-full bg-transparent">
                    <LoadingSpinner className="h-6 w-6 text-muted-foreground" />
                  </div>
                </SettingsCard>
              </SettingsSection>
            );
          case quotaGroups && quotaGroups.length === 0:
            return (
              <SettingsSection title="Model Quota" subtitle={subtitle}>
                <SettingsCard>
                  <div className="text-secondary-foreground py-2 px-3">
                    No quota information available.
                  </div>
                </SettingsCard>
              </SettingsSection>
            );
          default:
            return quotaGroups.map((group, index) => (
              <ModelQuotaGroupSection key={group.displayName || index} group={group} />
            ));
        }
      };
    return (
      <SettingsPageLayout
        title={
          <div className="flex items-center gap-1.5">
            <span>{"Models & Usage"}</span>
            <Button
              variant="ghost"
              size="icon-lg"
              onClick={handleClick}
              disabled={quotaGroups === undefined}
              title="Refresh quota and credits data"
              aria-label="Refresh quota and credits data"
            >
              <SymbolIcon
                name="refresh"
                size={20}
                className={quotaGroups === undefined ? "animate-spin" : ""}
              />
            </Button>
          </div>
        }
        description="Manage your model quota and credits."
      >
        {authState === "signedIn" && userTierDescription && (
          <SettingsSection title="Plan">
            <SettingsCard>
              <SettingsRow
                label={
                  <div className="font-medium">
                    {"Your Plan: "}
                    {userTierDescription}
                  </div>
                }
                description={upgradeSubscriptionText}
                rightElement={
                  selector?.userTier?.upgradeSubscriptionUri && (
                    <a
                      href={setUrlSearchParam(
                        selector.userTier.upgradeSubscriptionUri,
                        "utm_campaign",
                        "ARGON_MODELS_PAGE"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="select-none rounded px-3 py-1 font-medium transition-colors cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      {selector.userTier.upgradeButtonText || "Upgrade"}
                    </a>
                  )
                }
              />
            </SettingsCard>
          </SettingsSection>
        )}
        {availableCredits !== undefined && isSettingVisible("useAICredits") && (
          <SettingsSection title="Model Credits">
            <SettingsCard>
              <TrackedToggleSettingRow
                label="Enable AI Credit Overages"
                description={`When toggled on, ${nameShort} will use your AI credits to fulfill model requests once you're out of model quota. ${nameShort} will always use your model quota first before using AI credits.`}
                isSwitchOn={useAICredits}
                pushUpdate={pushUpdate}
              />
              {useAICredits && (
                <SettingsRow
                  label={`Available AI Credits: ${availableCredits ?? "0"}`}
                  rightElement={
                    <div className="flex gap-2 bg-transparent">
                      <ButtonLink
                        variant="secondary"
                        size="sm"
                        href={`https://antigravity.google/g1-activity?utm_source=antigravity&utm_medium=web&utm_campaign=argon_settings_page_ai_credits_activity_page${selector?.email ? `&email=${encodeURIComponent(selector.email)}` : ""}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        See Activity
                      </ButtonLink>
                      <ButtonLink
                        variant="primary"
                        size="sm"
                        href={`https://antigravity.google/g1-credits?utm_source=antigravity&utm_medium=web&utm_campaign=argon_settings_page_add_credits${selector?.email ? `&email=${encodeURIComponent(selector.email)}` : ""}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get More AI Credits
                      </ButtonLink>
                    </div>
                  }
                />
              )}
            </SettingsCard>
          </SettingsSection>
        )}
        <OrchestratorSettingsSection />
        {isGcpTos ? (
          <SettingsSection title="Model Quota" subtitle={subtitle}>
            <SettingsCard>
              <div className="text-secondary-foreground py-2 px-3">
                {"For Antigravity Business consumption options, see"}{" "}
                <a
                  href="https://antigravity.google/docs/enterprise"
                  className="text-link hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  documentation
                </a>
                .
              </div>
            </SettingsCard>
          </SettingsSection>
        ) : (
          <div className="flex flex-col gap-4">{renderQuotaSection()}</div>
        )}
        <ModelCompactionSettingsSection />
      </SettingsPageLayout>
    );
  };
  NotificationsSettingsPage = () => {
    var showNotifications = useFeatureManager().get("notificationsSettings") ?? false,
      isSettingVisible = useIsSettingVisible();
    if (!showNotifications) return null;
    showNotifications = isSettingVisible("enableNotificationsForSpecialEvents");
    var showSounds = isSettingVisible("enableSoundsForSpecialEvents");
    isSettingVisible = isSettingVisible("agentSoundVolume");
    return (
      <SettingsPageLayout title="Notifications" description="Manage your notification preferences.">
        {showNotifications && (
          <SettingsSection title="General">
            <SettingsCard>
              <SettingItem settingKey="enableNotificationsForSpecialEvents" />
            </SettingsCard>
          </SettingsSection>
        )}
        {(showSounds || isSettingVisible) && (
          <SettingsSection title="Sound">
            <SettingsCard>
              <SettingItem settingKey="enableSoundsForSpecialEvents" />
              {isSettingVisible && <AgentSoundVolumeRow />}
            </SettingsCard>
          </SettingsSection>
        )}
      </SettingsPageLayout>
    );
  };
  TerminalStore = class {
    constructor(options) {
      this.terminalProviders = new Map();
      this.activeIdProviders = new Map();
      this.projectTerminalProviders = new Map();
      this.projectActiveTerminalIdProviders = new Map();
      this.listTerminalProviders = new Map();
      this.activeIdByView = new Map();
      this.inFlightWorkspaceLoads = new Map();
      this.isWorkspaceLoadedProviders = new Map();
      this.loadedWorkspaces = new Set();
      this.watchedWorkspaces = new Map();
      this.inFlightConversationLoads = new Map();
      this.backendProvider = new ObservableState();
      this.focusListenerInstalled = false;
      this.lastFocusRefreshMs = 0;
      this.conversationScopeProviders = new Map();
      this.loadedProjects = new Set();
      this.isConversationLoadedProviders = new Map();
      this.loadedConversations = new Set();
      this.autoCreatedScopes = new Set();
      this.pendingCreateProviders = new Map();
      this.processesById = new Map();
      this.removedTerminalSeqs = new Map();
      this.createdTerminalSeqs = new Map();
      this.mutationSeq = 0;
      this.procSubscriptions = new Map();
      this.splitGroupProvider = new ObservableState(new Map());
      this.paneSizesByGroup = new Map();
      this.createTerminalEvents = new Emitter3();
      this.terminalRemovedEvents = new Emitter3();
      this.focusHandlers = new Map();
      this.heldProcess = (terminalId) => {
        if ((terminalId = this.processesById.get(terminalId)) && !terminalId.disposed)
          return collectStoreTerminals(this).has(terminalId) ? terminalId : undefined;
      };
      this.removeOnExit = options?.removeOnExit ?? false;
    }
    focus(terminalId) {
      terminalId = this.focusHandlers.get(terminalId);
      terminalId?.();
      return terminalId !== undefined;
    }
    getIsConversationLoadedProvider(conversationId) {
      conversationId = conversationId ?? "";
      var provider = this.isConversationLoadedProviders.get(conversationId);
      if (!provider) {
        provider = new ObservableState(
          !conversationId || this.loadedConversations.has(conversationId)
        );
        this.isConversationLoadedProviders.set(conversationId, provider);
      }
      return provider;
    }
    listKey(target, fallbackConversationId) {
      return target.workspaceUri
        ? normalizeUriKey(target.workspaceUri)
        : `conv:${target.conversationId ?? fallbackConversationId ?? ""}`;
    }
    setBackend(backend) {
      if (this.backend !== backend) {
        this.backend = backend;
        this.backendProvider.setState(backend);
        ensureWorkspaceFocusListener(this);
      }
    }
    getBackendProvider() {
      return this.backendProvider;
    }
    dispose() {
      if (this.focusListener && typeof window !== "undefined") {
        window.removeEventListener("focus", this.focusListener);
        this.focusListener = undefined;
        this.focusListenerInstalled = false;
      }
    }
    getIsWorkspaceLoadedProvider(workspaceUri) {
      var uriKey = workspaceUri ? normalizeUriKey(workspaceUri) : "",
        provider = this.isWorkspaceLoadedProviders.get(uriKey);
      if (!provider) {
        provider = new ObservableState(
          workspaceUri ? this.loadedWorkspaces.has(normalizeUriKey(workspaceUri)) : true
        );
        this.isWorkspaceLoadedProviders.set(uriKey, provider);
      }
      return provider;
    }
    async createTerminal(options, viewKey) {
      let backend = this.backend,
        conversationId = options.conversationId ?? "",
        mode = options.splitFromTerminalId ? "split" : "new";
      if (
        !backend ||
        (this.pendingCreateProviders.get(`${mode}:${conversationId}`)?.getState() ?? false)
      )
        return null;
      getPendingCreateProvider(this, conversationId, mode).setState(true);
      try {
        let terminalProcess = await createTerminalProcess(backend, options),
          splitFromTerminalId = options.splitFromTerminalId;
        if (
          splitFromTerminalId &&
          splitFromTerminalId !== terminalProcess.terminalId &&
          [...collectStoreTerminals(this)].some((item) => item.terminalId === splitFromTerminalId)
        ) {
          linkTerminalSplitGroup(
            this,
            splitFromTerminalId,
            terminalProcess.terminalId,
            terminalProcess.splitGroupId
          );
        }
        registerCreatedTerminal(this, conversationId, terminalProcess, viewKey);
        this.logEvent?.(analyticsEvents.TERMINAL_CREATED, {
          extra: {
            conversationId: conversationId,
            terminalId: terminalProcess.terminalId,
          },
        });
        return terminalProcess;
      } catch (error) {
        undefined;
        this.recordError?.(uiErrorIds.TERMINAL_CREATE_FAILED, error);
        this.onCreateError?.(error);
        return null;
      } finally {
        getPendingCreateProvider(this, conversationId, mode).setState(false);
      }
    }
    split(scope, group, { activate = true } = {}) {
      var viewActiveTerminalId = this.getViewActiveTerminalId(scope.viewKey),
        targetTerminalId =
          viewActiveTerminalId && group.memberIds.includes(viewActiveTerminalId)
            ? viewActiveTerminalId
            : group.anchorId;
      return (group = getScopedTerminals(this, scope).find(
        (item) => item.terminalId === targetTerminalId
      ))
        ? this.splitTerminal(group, activate ? scope.viewKey : undefined)
        : Promise.resolve(null);
    }
    splitTerminal(terminal, viewKey) {
      return this.createTerminal(
        {
          conversationId: terminal.conversationId,
          projectId: terminal.projectId,
          workspaceUri: terminal.workspaceUri,
          splitFromTerminalId: terminal.terminalId,
        },
        viewKey
      );
    }
    getSplitGroupProvider() {
      return this.splitGroupProvider;
    }
    getTerminalGroupKey(terminalId) {
      return (
        this.splitGroupProvider.getState().get(terminalId) ??
        this.processesById.get(terminalId)?.splitGroupId ??
        terminalId
      );
    }
    setActiveTerminalId(conversationId, terminalId) {
      getOrCreateActiveIdProvider(this, conversationId).setState(terminalId);
    }
    getScope(conversationId) {
      return this.conversationScopeProviders.get(conversationId)?.getState() ?? "project";
    }
    setScope(conversationId, scope) {
      getOrCreateScopeProvider(this, conversationId).setState(scope);
    }
    getViewActiveTerminalId(viewKey) {
      return this.activeIdByView.get(viewKey)?.getState() ?? null;
    }
    migrateViewActiveTerminalId(fromViewKey, toViewKey) {
      fromViewKey = this.activeIdByView.get(fromViewKey);
      var state = fromViewKey?.getState() ?? null;
      if (state !== null) {
        setViewActiveTerminalId(this, toViewKey, state);
        fromViewKey?.setState(null);
      }
    }
  };
  TerminalStoreContext = React.createContext(null);
  TerminalStoreProvider = ({
    children: children,
    removeOnExit = false,
    backend: backend,
    onLoadError: onLoadError,
    onCreateError: onCreateError,
    logEvent: logEvent,
    recordError: recordError,
  }) => {
    var ref = React.useRef();
    if (!ref.current) {
      ref.current = new TerminalStore({
        removeOnExit: removeOnExit,
      });
      if (backend) {
        ref.current.setBackend(backend);
      }
    }
    ref.current.removeOnExit = removeOnExit;
    ref.current.onLoadError = onLoadError;
    ref.current.onCreateError = onCreateError;
    setTerminalStoreCallbacks(ref.current, {
      logEvent: logEvent,
      recordError: recordError,
    });
    React.useEffect(() => {
      var store = ref.current;
      if (store && backend) {
        store.setBackend(backend);
      }
    }, [backend]);
    React.useEffect(() => {
      var store = ref.current;
      if (store) {
        if (store.backend) ensureWorkspaceFocusListener(store);
        return () => {
          store.dispose();
        };
      }
    }, []);
    return (
      <TerminalStoreContext.Provider value={ref.current}>{children}</TerminalStoreContext.Provider>
    );
  };
  useTerminalStore = () => {
    var context = React.useContext(TerminalStoreContext);
    if (!context) throw Error("useTerminalStore must be used within a TerminalStoreProvider");
    return context;
  };
  useConversationTerminals = (conversationId) => {
    var terminalStore = useTerminalStore(),
      provider = React.useMemo(
        () =>
          conversationId !== undefined && conversationId !== null
            ? getOrCreateTerminalProvider(terminalStore, conversationId)
            : undefined,
        [terminalStore, conversationId]
      );
    return useObservableState(provider) ?? [];
  };
  useConversationActiveTerminalId = (conversationId) => {
    var terminalStore = useTerminalStore(),
      provider = React.useMemo(
        () =>
          conversationId !== undefined && conversationId !== null
            ? getOrCreateActiveIdProvider(terminalStore, conversationId)
            : undefined,
        [terminalStore, conversationId]
      );
    return useObservableState(provider) ?? null;
  };
  useProjectTerminals = (projectId) => {
    var terminalStore = useTerminalStore(),
      provider = React.useMemo(
        () =>
          projectId !== undefined && projectId !== null
            ? getOrCreateProjectTerminalProvider(terminalStore, projectId)
            : undefined,
        [terminalStore, projectId]
      );
    return useObservableState(provider) ?? [];
  };
  EMPTY_TERMINAL_LIST = [];
  useListTerminals = (options) => {
    var context = React.useContext(TerminalStoreContext),
      conversationId = options?.conversationId,
      envKey = options?.envKey,
      convKey = conversationId !== undefined ? `conv:${conversationId}` : undefined;
    options = React.useMemo(
      () => (context && convKey ? getOrCreateTerminalListProvider(context, convKey) : undefined),
      [context, convKey]
    );
    var normalizedEnvKey = envKey && context ? normalizeUriKey(envKey) : undefined;
    conversationId = React.useMemo(
      () =>
        context && normalizedEnvKey
          ? getOrCreateTerminalListProvider(context, normalizedEnvKey)
          : undefined,
      [context, normalizedEnvKey]
    );
    var observableState = useObservableState(options) ?? EMPTY_TERMINAL_LIST,
      observableState2 = useObservableState(conversationId) ?? EMPTY_TERMINAL_LIST;
    return React.useMemo(
      () => (envKey ? [...observableState2, ...observableState] : observableState),
      [envKey, observableState2, observableState]
    );
  };
  useViewActiveTerminalId = (viewKey) => {
    var context = React.useContext(TerminalStoreContext),
      provider = React.useMemo(
        () =>
          context && viewKey !== undefined
            ? getOrCreateViewActiveIdProvider(context, viewKey)
            : undefined,
        [context, viewKey]
      );
    return useObservableState(provider) ?? null;
  };
  useIsTerminalWorkspaceLoaded = (workspaceUri) => {
    var context = React.useContext(TerminalStoreContext),
      provider = React.useMemo(
        () => context?.getIsWorkspaceLoadedProvider(workspaceUri),
        [context, workspaceUri]
      );
    return useObservableState(provider) ?? false;
  };
  useIsConversationTerminalsLoaded = (conversationId) => {
    var context = React.useContext(TerminalStoreContext),
      provider = React.useMemo(
        () => context?.getIsConversationLoadedProvider(conversationId),
        [context, conversationId]
      );
    return useObservableState(provider) ?? false;
  };
  useProjectActiveTerminalId = (projectId) => {
    var terminalStore = useTerminalStore(),
      provider = React.useMemo(
        () =>
          projectId !== undefined && projectId !== null
            ? getOrCreateProjectActiveIdProvider(terminalStore, projectId)
            : undefined,
        [terminalStore, projectId]
      );
    return useObservableState(provider) ?? null;
  };
  useConversationTerminalScope = (conversationId) => {
    var terminalStore = useTerminalStore(),
      provider = React.useMemo(
        () =>
          conversationId !== undefined && conversationId !== null
            ? getOrCreateScopeProvider(terminalStore, conversationId)
            : undefined,
        [terminalStore, conversationId]
      );
    return useObservableState(provider) ?? "project";
  };
  useTerminalSplitGroups = () => {
    var terminalStore = useTerminalStore(),
      splitGroupProvider = React.useMemo(() => terminalStore.splitGroupProvider, [terminalStore]);
    return useStoreState(splitGroupProvider);
  };
  useLoadAndWatchTerminals = (conversationId, workspaceUri, enabled = true) => {
    var context = React.useContext(TerminalStoreContext),
      backendProvider = React.useMemo(() => context?.getBackendProvider(), [context]),
      observableState = useObservableState(backendProvider);
    React.useEffect(() => {
      if (enabled && context && observableState && conversationId !== undefined) {
        loadConversationAndWorkspaceTerminals(context, conversationId, workspaceUri);
      }
    }, [enabled, context, observableState, conversationId, workspaceUri]);
    React.useEffect(() => {
      if (enabled && context && conversationId !== undefined && workspaceUri)
        return watchWorkspaceTerminals(context, workspaceUri);
    }, [enabled, context, conversationId, workspaceUri]);
  };
  EMPTY_RUNNING_ITEMS = [];
  SettingsModalContext = React.createContext(null);
  SettingsModalProvider = ({ children: children }) => {
    var showEmitter = React.useMemo(() => new Emitter3(), []),
      hideEmitter = React.useMemo(() => new Emitter3(), []),
      value = React.useMemo(
        () => ({
          onShowSettingsModal: showEmitter.event,
          triggerShowSettingsModal: (options = {}) => showEmitter.fire(options),
          onHideSettingsModal: hideEmitter.event,
          triggerHideSettingsModal: () => hideEmitter.fire(),
        }),
        [showEmitter, hideEmitter]
      );
    return <SettingsModalContext.Provider value={value}>{children}</SettingsModalContext.Provider>;
  };
  useSettingsModal = () => {
    var context = React.useContext(SettingsModalContext);
    if (!context) throw Error("useSettingsModal must be used within a SettingsModalProvider");
    return context;
  };
  useOnShowSettingsModal = (callback) => {
    var { onShowSettingsModal: onShowSettingsModal } = useSettingsModal();
    React.useEffect(() => {
      var disposable = onShowSettingsModal(callback);
      return () => disposable.dispose();
    }, [onShowSettingsModal, callback]);
  };
  useOnHideSettingsModal = (callback) => {
    var { onHideSettingsModal: onHideSettingsModal } = useSettingsModal();
    React.useEffect(() => {
      var disposable = onHideSettingsModal(callback);
      return () => disposable.dispose();
    }, [onHideSettingsModal, callback]);
  };
  ("use client");
  FieldsetRootContext = React.createContext({
    legendId: undefined,
    setLegendId: () => {},
    disabled: undefined,
  });
  ("use client");
  RadioGroupContext = React.createContext(undefined);
  ("use client");
  modifierKeys = ["Shift"];
  RadioGroup = React.forwardRef(function (labelId, forwardedRef) {
    function setInputRef(current) {
      var cleanup = undefined;
      if (inputRef) {
        if (typeof inputRef === "function") {
          cleanup = inputRef(current);
        } else {
          inputRef.current = current;
        }
      }
      ref.current = current;
      validation.inputRef.current = current;
      return cleanup;
    }
    var {
        render: render,
        className: className,
        disabled: disabled,
        readOnly: readOnly,
        required: required,
        onValueChange: onValueChange,
        value: value,
        defaultValue: defaultValue,
        form: form,
        name: name,
        inputRef: inputRef,
        id: id,
        style: style,
        ...otherProps
      } = labelId,
      {
        setTouched: setTouched,
        setFocused: setFocused,
        shouldValidateOnChange: shouldValidateOnChange,
        validationMode: validationMode,
        name: name2,
        disabled: disabled2,
        state: state,
        validation: validation,
        setDirty: setDirty,
        setFilled: setFilled,
        validityData: validityData,
      } = useFieldRootContext();
    ({ labelId: labelId } = useLabelableContext());
    var { clearErrors: clearErrors } = React.useContext(FormContext),
      state2 = React.useContext(FieldsetRootContext),
      disabled3 = disabled2 || disabled,
      name3 = name2 ?? name,
      value2 = useBaseUiId(id),
      [checkedValue, setCheckedValueState] = useControlled({
        controlled: value,
        default: defaultValue,
        name: "RadioGroup",
        state: "value",
      }),
      [touched, setTouched2] = React.useState(false),
      setCheckedValue = useStableCallback((newValue, eventDetails) => {
        onValueChange?.(newValue, eventDetails);
        if (!eventDetails.isCanceled) {
          setCheckedValueState(newValue);
        }
      }),
      ref2 = React.useRef(null),
      ref = React.useRef(null),
      ref3 = React.useRef(null),
      registerControlRef = useStableCallback((current, ignore = false) => {
        if (current) {
          if (ignore) {
            if (ref2.current === current) {
              ref2.current = null;
            }
          } else {
            if (ref2.current == null) {
              ref2.current = current;
            }
          }
        }
      }),
      registerInputRef = useStableCallback((current) => {
        if (current && !current.disabled) {
          if (!ref3.current) {
            ref3.current = current;
          }
          var currentInput = ref.current;
          if (current.checked || currentInput == null || currentInput.disabled)
            return setInputRef(current);
        }
      });
    useRegisterFieldControl(ref2, value2, checkedValue ?? null);
    useValueChanged(checkedValue, () => {
      clearErrors(name3);
      setDirty(checkedValue !== validityData.initialValue);
      setFilled(checkedValue != null);
      if (shouldValidateOnChange()) {
        validation.commit(checkedValue);
      } else {
        validation.commit(checkedValue, true);
      }
      var firstInput = ref3.current;
      if (checkedValue == null && firstInput && !firstInput.disabled) {
        setInputRef(firstInput);
      }
    });
    labelId = otherProps["aria-labelledby"] ?? labelId ?? state2?.legendId;
    state2 = {
      ...state,
      disabled: disabled3 ?? false,
      required: required ?? false,
      readOnly: readOnly ?? false,
    };
    value2 = React.useMemo(
      () => ({
        ...state,
        checkedValue: checkedValue,
        disabled: disabled3,
        form: form,
        validation: validation,
        name: name3,
        readOnly: readOnly,
        registerControlRef: registerControlRef,
        registerInputRef: registerInputRef,
        required: required,
        setCheckedValue: setCheckedValue,
        setTouched: setTouched2,
        touched: touched,
      }),
      [
        checkedValue,
        disabled3,
        form,
        validation,
        state,
        name3,
        readOnly,
        registerControlRef,
        registerInputRef,
        required,
        setCheckedValue,
        setTouched2,
        touched,
      ]
    );
    return (
      <RadioGroupContext.Provider value={value2}>
        <CompositeRoot
          render={render}
          className={className}
          style={style}
          state={state2}
          props={[
            {
              role: "radiogroup",
              "aria-required": required || undefined,
              "aria-disabled": disabled3 || undefined,
              "aria-readonly": readOnly || undefined,
              "aria-labelledby": labelId,
              onFocus() {
                setFocused(true);
              },
              onBlur(event) {
                if (!contains(event.currentTarget, event.relatedTarget)) {
                  setTouched(true);
                  setFocused(false);
                  if (validationMode === "onBlur") {
                    validation.commit(checkedValue);
                  }
                }
              },
              onKeyDownCapture(event) {
                if (event.key.startsWith("Arrow")) {
                  setTouched(true);
                  setTouched2(true);
                  setFocused(true);
                }
              },
            },
            validation.getValidationProps,
            otherProps,
          ]}
          refs={[forwardedRef]}
          stateAttributesMapping={stateAttributesMapping7}
          enableHomeAndEndKeys={false}
          modifierKeys={modifierKeys}
        />
      </RadioGroupContext.Provider>
    );
  });
  ("use client");
  RadioRootContext = React.createContext(undefined);
  stateAttributesMapping6 = {
    checked(checked) {
      return checked
        ? {
            ["data-checked"]: "",
          }
        : {
            ["data-unchecked"]: "",
          };
    },
    ...stateAttributesMapping9,
    ...stateAttributesMapping7,
  };
  ("use client");
  React.forwardRef(function (componentProps, forwardedRef) {
    var {
        render: render,
        className: className,
        style: style,
        keepMounted = false,
        ...props
      } = componentProps,
      ref = useRadioRootContext(),
      checked = ref.checked,
      {
        mounted: mounted,
        transitionStatus: transitionStatus,
        setMounted: setMounted,
      } = useTransitionStatus(checked),
      state = {
        ...ref,
        transitionStatus: transitionStatus,
      };
    ref = React.useRef(null);
    var shouldRender = keepMounted || mounted;
    componentProps = useRenderElement("span", componentProps, {
      ref: [forwardedRef, ref],
      state: state,
      props: props,
      stateAttributesMapping: stateAttributesMapping6,
    });
    useOpenChangeComplete({
      open: checked,
      ref: ref,
      onComplete() {
        if (!checked) {
          setMounted(false);
        }
      },
    });
    return shouldRender ? componentProps : null;
  });
  ("use client");
  FieldItemContext = React.createContext({
    disabled: false,
  });
  ("use client");
  ("use client");
  RadioRoot = React.forwardRef(function (componentProps, ref) {
    var {
        render: render,
        className: className,
        disabled: disabled2 = false,
        readOnly: readOnly2 = false,
        required: required2 = false,
        "aria-labelledby": ariaLabelledBy,
        value: value,
        inputRef: inputRef,
        nativeButton = false,
        id: id,
        style: style,
        ...otherProps
      } = componentProps,
      radioGroupContext = React.useContext(RadioGroupContext),
      {
        disabled: disabled3,
        readOnly: readOnly3,
        required: required3,
        form: form,
        checkedValue: checkedValue,
        touched = false,
        validation: validation,
        name: name,
      } = radioGroupContext ?? {},
      setCheckedValue = radioGroupContext?.setCheckedValue ?? setOpen,
      setTouched2 = radioGroupContext?.setTouched ?? setOpen,
      registerControlRef = radioGroupContext?.registerControlRef ?? setOpen,
      registerInputRef = radioGroupContext?.registerInputRef ?? setOpen,
      {
        setDirty: setDirty,
        validityData: validityData,
        setTouched: setTouched,
        setFilled: setFilled,
        state: state,
        disabled: disabled4,
      } = useFieldRootContext(),
      props = React.useContext(FieldItemContext),
      { labelId: labelId, getDescriptionProps: getDescriptionProps } = useLabelableContext(),
      disabled = disabled4 || props.disabled || disabled3 || disabled2,
      readOnly = readOnly3 || readOnly2,
      required = required3 || required2,
      checked = radioGroupContext ? checkedValue === value : value === "",
      controlRef = React.useRef(null),
      ref3 = React.useRef(null);
    props = useStableCallback((element) => {
      if (element) {
        registerControlRef(element, disabled);
      }
    });
    var ref2 = useMergedRefs(inputRef, ref3, registerInputRef);
    useIsoLayoutEffect(() => {
      if (ref3.current?.checked) {
        setFilled(true);
      }
    }, [setFilled]);
    useIsoLayoutEffect(() => {
      if (ref3.current) {
        if (disabled && checked) {
          registerInputRef(null);
        } else {
          if (controlRef.current) {
            registerControlRef(controlRef.current, disabled);
          }
          registerInputRef(ref3.current);
        }
      }
    }, [checked, disabled, registerControlRef, registerInputRef]);
    var radioProps = useBaseUiId(),
      labelableId = useLabelableId({
        id: id,
        implicit: false,
        controlRef: controlRef,
      }),
      state2 = nativeButton ? undefined : labelableId,
      associatedLabelId = useAssociatedLabelId(
        ariaLabelledBy,
        labelId,
        ref3,
        !nativeButton,
        state2
      );
    radioProps = {
      role: "radio",
      "aria-checked": checked,
      "aria-required": required || undefined,
      "aria-readonly": readOnly || undefined,
      "aria-labelledby": associatedLabelId,
      ["data-composite-item-active"]: checked ? "" : undefined,
      id: nativeButton ? labelableId : radioProps,
      onKeyDown(event) {
        if (event.key === "Enter") {
          event.preventDefault();
        }
      },
      onClick(event) {
        if (!(event.defaultPrevented || disabled || readOnly)) {
          event.preventDefault();
          var inputElement = ref3.current;
          if (inputElement) {
            inputElement.dispatchEvent(
              new (getWindow(inputElement).PointerEvent)("click", {
                bubbles: true,
                shiftKey: event.shiftKey,
                ctrlKey: event.ctrlKey,
                altKey: event.altKey,
                metaKey: event.metaKey,
              })
            );
          }
        }
      },
      onFocus(event) {
        if (!(event.defaultPrevented || disabled || readOnly || !touched)) {
          ref3.current?.click();
          setTouched2(false);
        }
      },
    };
    var { getButtonProps: getButtonProps, buttonRef: buttonRef } = useButton({
      disabled: disabled,
      native: nativeButton,
    });
    ref2 = {
      type: "radio",
      ref: ref2,
      form: form,
      id: state2,
      name: name,
      tabIndex: -1,
      style: name ? visuallyHiddenInput : style8,
      "aria-hidden": true,
      ...(value !== undefined
        ? {
            value: stringifyValue(value),
          }
        : activeTriggerProps),
      disabled: disabled,
      checked: checked,
      required: required,
      readOnly: readOnly,
      onChange(event) {
        if (!(event.nativeEvent.defaultPrevented || disabled || readOnly || value === undefined)) {
          event = createChangeEventDetails("none", event.nativeEvent);
          if (!event.isCanceled) {
            setTouched(true);
            setDirty(value !== validityData.initialValue);
            setFilled(true);
            setCheckedValue(value, event);
          }
        }
      },
      onFocus() {
        controlRef.current?.focus();
      },
    };
    state2 = React.useMemo(
      () => ({
        ...state,
        required: required,
        disabled: disabled,
        readOnly: readOnly,
        checked: checked,
      }),
      [state, disabled, readOnly, checked, required]
    );
    radioGroupContext = radioGroupContext !== undefined;
    ref = [ref, controlRef, buttonRef, props];
    props = [
      radioProps,
      getDescriptionProps,
      validation?.getValidationProps ?? activeTriggerProps,
      otherProps,
      getButtonProps,
    ];
    componentProps = useRenderElement("span", componentProps, {
      enabled: !radioGroupContext,
      state: state2,
      ref: ref,
      props: props,
      stateAttributesMapping: stateAttributesMapping6,
    });
    return (
      <RadioRootContext.Provider value={state2}>
        {radioGroupContext ? (
          <CompositeItem
            tag="span"
            render={render}
            className={className}
            style={style}
            state={state2}
            refs={ref}
            props={props}
            stateAttributesMapping={stateAttributesMapping6}
          />
        ) : (
          componentProps
        )}
        <input {...ref2} suppressHydrationWarning />
      </RadioRootContext.Provider>
    );
  });
  KEYBINDING_SCHEME_OPTIONS = [
    {
      value: "vscode",
      label: "VS Code Default",
      recommended: true,
      description: (isMac) =>
        `Honors standard VS Code shortcuts without collisions (e.g. ${isMac ? "\u2318L Focus Input, \u2318\u21e7L New Conversation, \u2318\u21e7A Picker, \u2318\u21e7, Settings" : "Ctrl+L Focus Input, Ctrl+Shift+L New Conversation, Ctrl+Shift+A Picker, Ctrl+Shift+, Settings"}).`,
    },
    {
      value: "agy",
      label: "Antigravity (AGY) Style",
      description: (isMac) =>
        `Uses standalone Antigravity chords (e.g. ${isMac ? "\u2318I Focus Input, \u2318\u21e7O New Conversation, \u2318K Picker in chat, \u2318, Settings, \u2318[/] History). Replaces Go to Symbol (\u2318\u21e7O) and Trigger Suggest (\u2318I), and rebinds VS Code Settings to \u2318\u2325,." : "Ctrl+I Focus Input, Ctrl+Shift+O New Conversation, Ctrl+K Picker in chat, Ctrl+, Settings, Ctrl+[/] History). Replaces Go to Symbol (Ctrl+Shift+O) and Trigger Suggest (Ctrl+I), and rebinds VS Code Settings to Ctrl+Alt+,."}`,
    },
  ];
  BROWSER_RESERVED_SHORTCUTS = new Set(
    "meta+w meta+t meta+n meta+shift+t meta+shift+n meta+shift+w meta+d meta+l meta+r meta+shift+r meta+tab meta+shift+tab ctrl+tab ctrl+shift+tab meta+1 meta+2 meta+3 meta+4 meta+5 meta+6 meta+7 meta+8 meta+9".split(
      " "
    )
  );
  EMPTY_MODIFIERS = {
    mod: false,
    ctrl: false,
    alt: false,
    shift: false,
  };
  MODIFIER_AND_LOCK_KEYS = new Set(
    "Meta Control Alt Shift AltGraph CapsLock NumLock ScrollLock Process Unidentified".split(" ")
  );
  READONLY_SHORTCUT_REASONS = new Map([
    ["zoomIn", "managed by application menu"],
    ["zoomOut", "managed by application menu"],
    ["zoomReset", "managed by application menu"],
    ...SIDEBAR_SELECT_ITEM_COMMANDS.map((item) => [item, "reserved for sidebar switching"]),
  ]);
  EXCLUDED_STEP_SHORTCUT_COMMANDS = ["acceptAgentStep", "rejectAgentStep"];
  SHORTCUT_SETTINGS_ENTRIES = [
    {
      commandId: "openConvoPicker",
      category: "navigation",
    },
    {
      commandId: "openConvoPickerV2",
      category: "navigation",
    },
    {
      commandId: "openCommandPalette",
      category: "navigation",
      overrides: {
        label: "Open File Search",
      },
    },
    {
      commandId: "openCommandPaletteWithPrefix",
      category: "navigation",
    },
    {
      commandId: "openNewConversation",
      category: "navigation",
    },
    {
      commandId: "openNewWindow",
      category: "navigation",
    },
    {
      commandId: "closeTab",
      category: "navigation",
    },
    {
      commandId: "openWorkspaceSelector",
      category: "navigation",
    },
    {
      commandId: "openInCider",
      category: "navigation",
    },
    {
      commandId: "goBack",
      category: "navigation",
    },
    {
      commandId: "goForward",
      category: "navigation",
    },
    {
      commandId: "openScheduledTasks",
      category: "navigation",
    },
    {
      commandId: "openNewAuxTab",
      category: "navigation",
    },
    {
      commandId: "reopenClosedAuxTab",
      category: "navigation",
    },
    {
      commandId: "conversation.selectPrevious",
      category: "navigation",
    },
    {
      commandId: "conversation.selectNext",
      category: "navigation",
    },
    {
      commandId: "conversation.moveUp",
      category: "navigation",
    },
    {
      commandId: "conversation.moveDown",
      category: "navigation",
    },
    {
      commandId: "auxPane.selectPreviousTab",
      category: "navigation",
    },
    {
      commandId: "auxPane.selectNextTab",
      category: "navigation",
    },
    {
      commandId: "openShortcutsOverlay",
      category: "navigation",
    },
    {
      commandId: "settings.open",
      category: "navigation",
    },
    {
      commandId: "focusInput",
      category: "conversation",
    },
    {
      commandId: "submitPrompt",
      category: "conversation",
      description: "Enter always submits. This adds a second shortcut.",
    },
    {
      commandId: "conversationView.jumpToPreviousTurn",
      category: "conversation",
    },
    {
      commandId: "conversationView.jumpToNextTurn",
      category: "conversation",
    },
    {
      commandId: "cancelInvocation",
      category: "conversation",
    },
    {
      commandId: "toggleModelSelector",
      category: "conversation",
    },
    {
      commandId: "toggleProjectSelector",
      category: "conversation",
    },
    {
      commandId: "toggleEnvironmentSelector",
      category: "conversation",
    },
    {
      commandId: "startVoiceRecording",
      category: "conversation",
    },
    {
      commandId: "toggleVoiceRecording",
      category: "conversation",
    },
    {
      commandId: "toggleVoiceMute",
      category: "conversation",
    },
    {
      commandId: "toggleVoiceAgentMute",
      category: "conversation",
    },
    {
      commandId: "conversationView.findInConversation",
      category: "conversation",
    },
    {
      commandId: "findInPane",
      category: "conversation",
    },
    {
      commandId: "codeSearch",
      category: "conversation",
    },
    {
      commandId: "insertMentionSelection",
      category: "conversation",
      overrides: {
        label: "Add to Chat/Quote",
      },
    },
    {
      commandId: "artifactStartComment",
      category: "conversation",
    },
    {
      commandId: "insertSideQuestionSelection",
      category: "conversation",
    },
    {
      commandId: "insertCodeSearchSelection",
      category: "conversation",
    },
    {
      commandId: "splitConvoHorizontal",
      category: "conversation",
    },
    {
      commandId: "splitConvoVertical",
      category: "conversation",
    },
    {
      commandId: "conversationView.pinConversation",
      category: "conversation",
      overrides: {
        label: "Pin / Unpin Conversation",
      },
    },
    {
      commandId: "conversationView.archiveConversation",
      category: "conversation",
    },
    {
      commandId: "sidebar.toggleSidebar",
      category: "layout",
    },
    {
      commandId: "toggleAuxPane",
      category: "layout",
    },
    {
      commandId: "toggleMaximizeAuxPane",
      category: "layout",
    },
    {
      commandId: "toggleOverviewPanel",
      category: "layout",
    },
    {
      commandId: "toggleBottomPane",
      category: "layout",
    },
    {
      commandId: "createSplitTerminal",
      category: "layout",
    },
    {
      commandId: "openNewTerminalTab",
      category: "layout",
    },
    {
      commandId: "terminal.sendSelectionToAgent",
      category: "layout",
    },
    {
      commandId: "terminalSelectAll",
      category: "layout",
      overrides: {
        label: "Terminal: Select All",
      },
    },
    {
      commandId: "zoomIn",
      category: "layout",
    },
    {
      commandId: "zoomOut",
      category: "layout",
    },
    {
      commandId: "zoomReset",
      category: "layout",
    },
  ];
  SHORTCUT_CATEGORY_LABELS = {
    navigation: "Navigation",
    conversation: "Conversation",
    layout: "Layout Controls",
  };
  GESTURE_SHORTCUT_ENTRIES = [
    {
      id: "conversation.openInNewTab",
      category: "navigation",
      label: "Open Conversation in New Tab",
      gesturesFor: (isMac) => [[isMac ? "\u2318" : "Ctrl", "Click"], ["Middle Click"]],
    },
  ];
  GESTURE_MODIFIER_ALIASES = {
    "\u2318": ["cmd", "command", "meta"],
    Ctrl: ["control"],
  };
  DEFAULT_TOKEN_BASE_STATE = {
    customizationTokenBase: undefined,
    truncatedCustomizationTokenBase: undefined,
    customizationBudget: 0,
    remainingBudget: 0,
    rulesBudget: 0,
    remainingRulesBudget: 0,
    isOverBudget: false,
    isRulesOverBudget: false,
    isCustomizationsOverBudget: false,
    isLoading: false,
    error: undefined,
  };
  usePushCustomModelsUpdate = () => {
    var dispatch = useDispatch();
    return React.useCallback(
      (customModels) => {
        dispatch(customModelsUpdated(customModels));
      },
      [dispatch]
    );
  };
  useSelectedModelConfig = (a, b) =>
    useSelector(
      React.useCallback(
        (state) => {
          var modelSelection = state.modelSelection ?? initialState6;
          state = selectModelCatalog(state);
          return resolveSelectedModelConfig(
            state,
            getConversationSelectedModel(modelSelection, a, b) ?? modelSelection.default
          );
        },
        [a, b]
      )
    );
  useCascadeConfig = (a, { orchestratorModels = true } = {}) => {
    var autoExecutionPolicy = useCascadeAutoExecutionPolicy(),
      useAiCredits = usePrefValueStrict("useAICredits"),
      selectedModelConfig = useSelectedModelConfig(a),
      selectedContextWindow = useSelectedContextWindow(a),
      selector = useSelector(selectCustomModelsState),
      orchestratorModels2 = useOrchestratorModels(a, orchestratorModels),
      modelAlias = selectedModelConfig?.modelAlias,
      value = selectedModelConfig?.value,
      label = selectedModelConfig?.label,
      isCustom = selectedModelConfig?.isCustom,
      name = findContextWindowOption(selectedModelConfig, selectedContextWindow)?.name,
      modelOrAlias = React.useMemo(() => {
        if (modelAlias)
          return create(codeiumCommonPb.ModelOrAliasSchema, {
            choice: {
              case: "alias",
              value: modelAlias,
            },
          });
        if (value !== undefined)
          return create(codeiumCommonPb.ModelOrAliasSchema, {
            choice: {
              case: "model",
              value: value,
            },
          });
      }, [modelAlias, value]),
      customModelInfoOverride = React.useMemo(() => {
        if (isCustom && label) {
          var customModelInfo = selector?.customModels ? selector.customModels[label] : undefined;
          return customModelInfo;
        }
      }, [isCustom, label, selector]);
    a = useFeatureManager();
    var enableBrowserSubagentWebview =
      a.runtimeEnvironment?.areCustomFlagsLoaded === false
        ? undefined
        : isWebviewBrowserSubagentEnabled(a) || a.get("browserSubagentGlicHost")?.enabled === true;
    return React.useMemo(() => {
      if (modelOrAlias)
        return create(cortexPb.CascadeConfigSchema, {
          plannerConfig: create(cortexPb.CascadePlannerConfigSchema, {
            supportsLatexRendering: true,
            toolConfig: create(cortexPb.CascadeToolConfigSchema, {
              runCommand: create(cortexPb.RunCommandToolConfigSchema, {
                autoCommandConfig: create(cortexPb.AutoCommandConfigSchema, {
                  autoExecutionPolicy: autoExecutionPolicy,
                }),
              }),
              antigravityBrowser:
                enableBrowserSubagentWebview === false
                  ? create(cortexPb.AntigravityBrowserToolConfigSchema, {
                      enableBrowserSubagentWebview: false,
                    })
                  : undefined,
            }),
            planModel:
              orchestratorModels2?.planModel ??
              (modelOrAlias.choice?.case === "model" ? modelOrAlias.choice.value : undefined),
            planExecuteConfig: orchestratorModels2
              ? create(cortexPb.PlanExecuteConfigSchema, {
                  executionModel: orchestratorModels2.executionModel,
                })
              : undefined,
            customModelInfoOverride: customModelInfoOverride,
            useAiCredits: useAiCredits,
          }),
          conversationHistoryConfig: create(cortexPb.ConversationHistoryConfigSchema, {}),
          checkpointConfig: name
            ? create(cortexPb.CheckpointConfigSchema, {
                contextWindow: name,
              })
            : undefined,
        });
    }, [
      modelOrAlias,
      autoExecutionPolicy,
      customModelInfoOverride,
      useAiCredits,
      name,
      enableBrowserSubagentWebview,
      orchestratorModels2,
    ]);
  };
  countTruncatedTokenItems = (truncatedGroup) =>
    truncatedGroup
      ? truncatedGroup.type === cortexPb.TokenType.MCP_TOOLS
        ? truncatedGroup.children.reduce(
            (acc, item) => acc + (item.children.length > 0 ? item.children.length : 1),
            0
          )
        : truncatedGroup.children.length
      : 0;
  TOKEN_CHART_COLORS =
    "var(--chart-blue, #4e9de0);var(--chart-green, #388a34);var(--chart-purple, #9b59b6);var(--chart-yellow, #b5a642);var(--chart-orange, #d68c45);var(--chart-red, #e51400);#2ec4b6;#e07b53;#7eb8da;#c77dba;#8db255;#d4a03c".split(
      ";"
    );
  filterNonSystemTokenGroups = (groups) =>
    groups.filter((item) => item.source !== cortexPb.TokenSource.SYSTEM);
  SegmentedTokenBar = ({ segments: segments, pct: pct, heightClass = "h-2" }) => (
    <div className={`w-full ${heightClass} rounded-full bg-muted overflow-hidden flex`}>
      {segments.map((item, index) => (
        <div
          key={index}
          className={`${heightClass} transition-all duration-500`}
          style={{
            width: `${Math.min(pct(item.tokens), 100)}%`,
            backgroundColor: item.color,
          }}
          title={`${item.label}: ${item.tokens.toLocaleString()} tokens`}
        />
      ))}
    </div>
  );
  CustomizationTokenBreakdown = ({
    segments: segments,
    groups: groups,
    truncatedGroups: truncatedGroups,
    showPct = true,
    hideBreakdownForGroups = ["System Prompt"],
  }) => {
    var baseId = React.useId(),
      [expandedGroups, setExpandedGroups] = React.useState(new Set()),
      [expandedChildren, setExpandedChildren] = React.useState(new Set()),
      toggleGroup = (index) => {
        setExpandedGroups((prev) => {
          prev = new Set(prev);
          if (prev.has(index)) {
            prev.delete(index);
          } else {
            prev.add(index);
          }
          return prev;
        });
      },
      toggleChild = (childKey) => {
        setExpandedChildren((prev) => {
          prev = new Set(prev);
          if (prev.has(childKey)) {
            prev.delete(childKey);
          } else {
            prev.add(childKey);
          }
          return prev;
        });
      },
      nonEmptyGroups = groups.filter((item) => item.numTokens > 0),
      map = new Map();
    for (let truncatedGroup of truncatedGroups ?? []) map.set(truncatedGroup.type, truncatedGroup);
    return (
      <div className="flex flex-col gap-1">
        {segments.map((item, index) => {
          var group = nonEmptyGroups[index],
            truncatedInfo = group ? map.get(group.type) : undefined,
            map2 = new Map();
          for (var showBreakdown of truncatedInfo?.children ?? [])
            map2.set(showBreakdown.name, showBreakdown);
          var sortedChildren = group?.children && group.children.length > 0;
          showBreakdown = sortedChildren && !hideBreakdownForGroups.includes(item.label);
          var isExpanded = expandedGroups.has(index);
          sortedChildren = sortedChildren
            ? group.children
                .filter((item) => item.numTokens > 0)
                .sort((childA, childB) => childB.numTokens - childA.numTokens)
            : [];
          var truncatedCount = countTruncatedTokenItems(truncatedInfo);
          truncatedInfo =
            truncatedCount > 0
              ? group?.type === cortexPb.TokenType.RULES
                ? `${truncatedCount} demoted`
                : `${truncatedCount} excluded`
              : undefined;
          truncatedCount =
            truncatedCount > 0
              ? group?.type === cortexPb.TokenType.RULES
                ? `${truncatedCount} ${truncatedCount === 1 ? "rule" : "rules"} exceeded the rules budget and ${truncatedCount === 1 ? "was" : "were"} demoted from full inline content to a file-path pointer.`
                : `${truncatedCount} ${truncatedCount === 1 ? "item" : "items"} in ${item.label} exceeded the customization budget and ${truncatedCount === 1 ? "was" : "were"} excluded from context.`
              : undefined;
          var id = `${baseId}-cat-${index}`;
          return (
            <div key={index} className="flex flex-col">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />
                  <span className="text-secondary-foreground">{item.label}</span>
                  <span className="tabular-nums text-muted-foreground">
                    ({item.tokens.toLocaleString()}
                    {" tokens)"}
                    {showPct ? ` ${item.pctValue.toFixed(1)}%` : ""}
                  </span>
                  {truncatedInfo && (
                    <>
                      <span
                        className="inline-flex items-center gap-1 text-muted-foreground"
                        data-tooltip-id={id}
                      >
                        <SymbolIcon
                          name="warning"
                          className="w-3.5 h-3.5 shrink-0"
                          style={{
                            color: "var(--chart-yellow, #b5a642)",
                          }}
                        />
                        <span>{truncatedInfo}</span>
                      </span>
                      <CompactTooltipBaseUi id={id} place="top" delayShow={200}>
                        <div className="max-w-xs whitespace-normal break-words leading-snug">
                          {truncatedCount}
                        </div>
                      </CompactTooltipBaseUi>
                    </>
                  )}
                </div>
                {showBreakdown && (
                  <Button
                    variant="link"
                    size="sm"
                    className="hover:text-foreground duration-150"
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleGroup(index);
                    }}
                  >
                    {isExpanded
                      ? "Hide breakdown"
                      : `Show ${sortedChildren.length} breakdown${sortedChildren.length === 1 ? "" : "s"}`}
                  </Button>
                )}
              </div>
              {isExpanded && sortedChildren.length > 0 && (
                <div className="flex flex-col gap-0.5 ml-4 mt-1 mb-1">
                  {sortedChildren.map((item2, index2) => {
                    var childKey = `${index}-${index2}`,
                      id = `${baseId}-child-${index}-${index2}`,
                      children = item2.children && item2.children.length > 0,
                      isChildExpanded = expandedChildren.has(childKey),
                      sortedTools = children
                        ? item2.children
                            .filter((item) => item.numTokens > 0)
                            .sort((toolA, toolB) => toolB.numTokens - toolA.numTokens)
                        : [],
                      truncatedChild = map2.get(item2.name),
                      isRules = group?.type === cortexPb.TokenType.RULES,
                      isMcpTools = group?.type === cortexPb.TokenType.MCP_TOOLS,
                      set = new Set(truncatedChild?.children.map((item) => item.name) ?? []),
                      formattedTokens = item2.numTokens.toLocaleString();
                    if (truncatedChild)
                      if (isRules) {
                        var statusLabel = "Demoted";
                        var tooltipText = `Exceeded the rules token budget. Full rule content (${item2.numTokens.toLocaleString()} tokens) was replaced with a lightweight file-path pointer in context.`;
                      } else if (isMcpTools && children) {
                        isRules = Math.max(0, item2.numTokens - truncatedChild.numTokens);
                        statusLabel =
                          isRules === 0
                            ? "Excluded"
                            : `${set.size} ${set.size === 1 ? "tool" : "tools"} excluded`;
                        tooltipText =
                          isRules === 0
                            ? `All tools in this MCP server (${item2.numTokens.toLocaleString()} tokens) exceeded the customization budget and were excluded from context.`
                            : `${set.size} ${set.size === 1 ? "tool" : "tools"} in this MCP server (${truncatedChild.numTokens.toLocaleString()} tokens) exceeded the customization budget and were excluded from context.`;
                      } else {
                        statusLabel = "Excluded";
                        tooltipText = `Exceeded the customization token budget (${item2.numTokens.toLocaleString()} tokens) and was excluded from context.`;
                      }
                    return (
                      <div key={index2} className="flex flex-col">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2 min-w-0">
                            <div
                              className="w-1.5 h-1.5 rounded-full shrink-0 opacity-60"
                              style={{
                                backgroundColor: item.color,
                              }}
                            />
                            <span className="text-secondary-foreground truncate">{item2.name}</span>
                            {statusLabel && (
                              <span
                                className="inline-flex items-center gap-1 text-muted-foreground shrink-0"
                                data-tooltip-id={id}
                              >
                                <SymbolIcon
                                  name="warning"
                                  className="w-3.5 h-3.5 shrink-0"
                                  style={{
                                    color: "var(--chart-yellow, #b5a642)",
                                  }}
                                />
                                <span>{statusLabel}</span>
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {children && (
                              <Button
                                variant="link"
                                size="sm"
                                className="text-placeholder hover:text-foreground duration-150"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  toggleChild(childKey);
                                }}
                              >
                                {isChildExpanded ? "Hide tools" : `${sortedTools.length} tools`}
                              </Button>
                            )}
                            <span className="tabular-nums text-muted-foreground">
                              {formattedTokens}
                            </span>
                          </div>
                        </div>
                        {tooltipText && (
                          <CompactTooltipBaseUi id={id} place="top" delayShow={200}>
                            <div className="max-w-xs whitespace-normal break-words leading-snug">
                              {tooltipText}
                            </div>
                          </CompactTooltipBaseUi>
                        )}
                        {isChildExpanded && sortedTools.length > 0 && (
                          <div className="flex flex-col gap-0.5 ml-4 mt-0.5 mb-0.5">
                            {sortedTools.map((item, index3) => {
                              var isExcluded = set.has(item.name),
                                id = `${baseId}-tool-${index}-${index2}-${index3}`,
                                toolTooltipText = isExcluded
                                  ? `Exceeded the customization token budget (${item.numTokens.toLocaleString()} tokens) and was excluded from context.`
                                  : undefined;
                              return (
                                <div
                                  key={index3}
                                  className="flex items-center justify-between text-sm"
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <div className="w-1 h-1 rounded-full shrink-0 bg-muted" />
                                    <span className="text-muted-foreground truncate">
                                      {item.name}
                                    </span>
                                    {isExcluded && (
                                      <span
                                        className="inline-flex items-center gap-1 text-muted-foreground shrink-0"
                                        data-tooltip-id={id}
                                      >
                                        <SymbolIcon
                                          name="warning"
                                          className="w-3 h-3 shrink-0"
                                          style={{
                                            color: "var(--chart-yellow, #b5a642)",
                                          }}
                                        />
                                        <span>Excluded</span>
                                      </span>
                                    )}
                                  </div>
                                  <span className="tabular-nums text-placeholder shrink-0">
                                    {item.numTokens.toLocaleString()}
                                  </span>
                                  {toolTooltipText && (
                                    <CompactTooltipBaseUi id={id} place="top" delayShow={200}>
                                      <div className="max-w-xs whitespace-normal break-words leading-snug">
                                        {toolTooltipText}
                                      </div>
                                    </CompactTooltipBaseUi>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };
  CustomizationTokenBars = ({
    tokenBase: tokenBase,
    truncatedTokenBase: truncatedTokenBase,
    rulesBudget: rulesBudget,
    customizationBudget: customizationBudget,
  }) => {
    var nonRulesGroups = filterNonSystemTokenGroups(tokenBase.groups).filter(
      (item) => item.numTokens > 0
    );
    tokenBase = nonRulesGroups.filter((item) => item.type === cortexPb.TokenType.RULES);
    nonRulesGroups = nonRulesGroups.filter((item) => item.type !== cortexPb.TokenType.RULES);
    var groups = [...tokenBase, ...nonRulesGroups];
    if (groups.length === 0) return null;
    var getRulesPct = (tokens) => (rulesBudget > 0 ? (tokens / rulesBudget) * 100 : 0),
      getCustomizationPct = (tokens) =>
        customizationBudget > 0 ? (tokens / customizationBudget) * 100 : 0,
      segments = groups.map((item, index) => ({
        label: item.name,
        tokens: item.numTokens,
        color: TOKEN_CHART_COLORS[index % TOKEN_CHART_COLORS.length],
        pctValue:
          item.type === cortexPb.TokenType.RULES
            ? rulesBudget > 0
              ? (item.numTokens / rulesBudget) * 100
              : 0
            : customizationBudget > 0
              ? (item.numTokens / customizationBudget) * 100
              : 0,
      })),
      segments2 = segments.slice(0, tokenBase.length),
      segments3 = segments.slice(tokenBase.length),
      rulesTokens = segments2.reduce((acc, item) => acc + item.tokens, 0),
      customizationTokens = segments3.reduce((acc, item) => acc + item.tokens, 0);
    return (
      <div className="flex flex-col gap-3">
        {tokenBase.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-secondary-foreground">Rules</span>
              <span className="tabular-nums text-muted-foreground">
                {rulesTokens.toLocaleString()}
                {" / "}
                {rulesBudget.toLocaleString()}
                {" tokens ("}
                {(rulesBudget > 0 ? (rulesTokens / rulesBudget) * 100 : 0).toFixed(1)}%)
              </span>
            </div>
            <SegmentedTokenBar segments={segments2} pct={getRulesPct} />
          </div>
        )}
        {nonRulesGroups.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-secondary-foreground">
                {tokenBase.length > 0 ? "Other Customizations" : "Customizations"}
              </span>
              <span className="tabular-nums text-muted-foreground">
                {customizationTokens.toLocaleString()}
                {" / "}
                {customizationBudget.toLocaleString()} {"tokens ("}
                {(customizationBudget > 0
                  ? (customizationTokens / customizationBudget) * 100
                  : 0
                ).toFixed(1)}
                %)
              </span>
            </div>
            <SegmentedTokenBar segments={segments3} pct={getCustomizationPct} />
          </div>
        )}
        <CustomizationTokenBreakdown
          segments={segments}
          groups={groups}
          truncatedGroups={truncatedTokenBase?.groups}
        />
      </div>
    );
  };
  CustomizationTokenSummary = ({
    tokenBase: tokenBase,
    truncatedTokenBase: truncatedTokenBase,
    rulesBudget: rulesBudget,
    customizationBudget: customizationBudget,
    isRulesOverBudget: isRulesOverBudget,
    isCustomizationsOverBudget: isCustomizationsOverBudget,
  }) => {
    var totalTokens = filterNonSystemTokenGroups(tokenBase.groups).reduce(
        (acc, item) => acc + item.numTokens,
        0
      ),
      hasTruncatedTokens = (truncatedTokenBase?.totalTokens ?? 0) > 0,
      warningMessage =
        "Customization token budget exceeded. Large customizations are excluded from context.";
    if (isRulesOverBudget && isCustomizationsOverBudget) {
      warningMessage =
        "Rules and customization token budgets exceeded. Large rules are demoted to path pointers and large customizations are excluded from context.";
    } else {
      if (isRulesOverBudget) {
        warningMessage = "Rules token budget exceeded. Large rules are demoted to path pointers.";
      }
    }
    return (
      <div>
        <div className="flex flex-col gap-2">
          <p className="text-muted-foreground">
            The breakdown below shows token usage from customizations like rules, skills, and MCP.
            If a budget is exceeded, large rules are demoted to path pointers and large
            customizations are excluded automatically.
          </p>
          {hasTruncatedTokens ? (
            <div className="flex items-center gap-2 rounded border border-border bg-secondary/40 px-2.5 py-2 text-sm text-secondary-foreground">
              <SymbolIcon
                name="warning"
                className="w-4 h-4 shrink-0"
                style={{
                  color: "var(--chart-yellow, #b5a642)",
                }}
              />
              <span>{warningMessage}</span>
            </div>
          ) : totalTokens === 0 ? (
            <p className="text-muted-foreground">There are no customizations enabled.</p>
          ) : null}
        </div>
        {totalTokens > 0 && (
          <div className="mt-4">
            <CustomizationTokenBars
              tokenBase={tokenBase}
              truncatedTokenBase={truncatedTokenBase}
              rulesBudget={rulesBudget}
              customizationBudget={customizationBudget}
            />
          </div>
        )}
      </div>
    );
  };
  CustomizationTokenPanel = ({ workspaceUris: workspaceUris }) => {
    var cascadeConfig = useCascadeConfig(),
      {
        customizationTokenBase: customizationTokenBase,
        truncatedCustomizationTokenBase: truncatedCustomizationTokenBase,
        rulesBudget: rulesBudget,
        customizationBudget: customizationBudget,
        isRulesOverBudget: isRulesOverBudget,
        isCustomizationsOverBudget: isCustomizationsOverBudget,
        isLoading: isLoading,
        error: error,
      } = useCustomizationTokenBase(cascadeConfig, workspaceUris);
    return (
      <SettingsCardContent>
        {isLoading && (
          <div className="flex items-center gap-2 py-2 text-muted-foreground">
            <LoadingSpinner className="w-3.5 h-3.5" />
            Loading token usage...
          </div>
        )}
        {error && !isLoading && (
          <div className="flex items-center gap-2 text-red-500 py-2">
            <SymbolIcon name="error" className="w-3.5 h-3.5 shrink-0" />
            {error}
          </div>
        )}
        {!isLoading && !error && customizationTokenBase && (
          <CustomizationTokenSummary
            tokenBase={customizationTokenBase}
            truncatedTokenBase={truncatedCustomizationTokenBase}
            rulesBudget={rulesBudget}
            customizationBudget={customizationBudget}
            isRulesOverBudget={isRulesOverBudget}
            isCustomizationsOverBudget={isCustomizationsOverBudget}
          />
        )}
        {!isLoading && !error && !customizationTokenBase && (
          <div className="text-muted-foreground py-2">No token data available.</div>
        )}
      </SettingsCardContent>
    );
  };
  CAUTION_DISPLAY_LABELS = {
    prototype: "Prototype",
    experimental: "Experimental",
    "third-party": "Third-party",
  };
  DEPOT_USERS_PARENT_DIRS = new Set(["config", "configs", "company"]);
  useCustomizationMutations = () => {
    var { updateCustomization: updateCustomization, jetboxWriteState: jetboxWriteState } =
        useAgentServiceContext(),
      toggleAgent = React.useCallback(
        async (agentCustomization, enabled) => {
          if (!agentCustomization.agent) return "Agent data is not available";
          try {
            let value = clone(cortexPb.AgentScriptItemSchema, agentCustomization.agent);
            value.disabled = !enabled;
            await updateCustomization(
              create(UpdateCustomizationRequestSchema, {
                path: agentCustomization.path,
                operation: 3,
                customization: {
                  case: "agent",
                  value: value,
                },
              })
            );
            return null;
          } catch (error) {
            undefined;
            console.error("Failed to update agent:", error);
            return `Failed to update agent: ${error}`;
          }
        },
        [updateCustomization]
      ),
      deleteAgent = React.useCallback(
        async (agentCustomization) => {
          if (!agentCustomization.agent) return "Agent data is not available";
          try {
            await updateCustomization(
              create(UpdateCustomizationRequestSchema, {
                path: agentCustomization.path,
                operation: 2,
                customization: {
                  case: "agent",
                  value: agentCustomization.agent,
                },
              })
            );
            return null;
          } catch (error) {
            undefined;
            console.error("Failed to remove agent:", error);
            return `Failed to remove agent: ${error}`;
          }
        },
        [updateCustomization]
      ),
      deletePlugin = React.useCallback(
        async (plugin) => {
          try {
            let value = create(cortexPb.PluginItemSchema, {
              name: plugin.name,
              description: plugin.description,
            });
            await updateCustomization(
              create(UpdateCustomizationRequestSchema, {
                path: plugin.path,
                operation: 2,
                customization: {
                  case: "plugin",
                  value: value,
                },
              })
            );
            return null;
          } catch (error) {
            undefined;
            console.error("Failed to remove plugin:", error);
            return `Failed to remove plugin: ${error}`;
          }
        },
        [updateCustomization]
      ),
      togglePlugin = React.useCallback(
        async (plugin, enabled) => {
          let pluginId = getPluginId(plugin);
          if (!pluginId) return "Failed to determine plugin ID";
          if (!jetboxWriteState) return "jetboxWriteState is not available";
          try {
            await jetboxWriteState(
              create(JetboxWriteStateRequestSchema, {
                userConfig: create(UserConfigSchema, {
                  plugins: {
                    [pluginId]: create(PluginUserConfigSchema, {
                      enabled: enabled,
                    }),
                  },
                }),
              })
            );
            return null;
          } catch (error) {
            undefined;
            console.error("Failed to toggle plugin:", error);
            return `Failed to toggle plugin: ${error}`;
          }
        },
        [jetboxWriteState]
      );
    return React.useMemo(
      () => ({
        deleteAgent: deleteAgent,
        toggleAgent: toggleAgent,
        deletePlugin: deletePlugin,
        togglePlugin: togglePlugin,
      }),
      [deleteAgent, toggleAgent, deletePlugin, togglePlugin]
    );
  };
  useGlobalPlugins = () => {
    var { getAllPlugins: getAllPlugins } = useAgentServiceContext(),
      [plugins, setPlugins] = React.useState([]),
      [isLoading, setIsLoading] = React.useState(true),
      [error, setError] = React.useState(null),
      [isRefreshing, setIsRefreshing] = React.useState(false),
      loadPlugins = React.useCallback(
        async (showLoading = true) => {
          try {
            if (showLoading) {
              setIsLoading(true);
            }
            setError(null);
            let globalPlugins = ((await getAllPlugins()).plugins || []).filter(
              (item) => item.isGlobal
            );
            setPlugins(globalPlugins);
          } catch {
            undefined;
            setError("Failed to load plugins");
          } finally {
            if (showLoading) {
              setIsLoading(false);
            }
          }
        },
        [getAllPlugins]
      );
    React.useEffect(() => {
      loadPlugins();
    }, [loadPlugins]);
    var handleRefresh = React.useCallback(async () => {
      setIsRefreshing(true);
      try {
        await loadPlugins(false);
      } finally {
        undefined;
        setIsRefreshing(false);
      }
    }, [loadPlugins]);
    return {
      plugins: plugins,
      isLoading: isLoading,
      error: error,
      isRefreshing: isRefreshing,
      handleRefresh: handleRefresh,
    };
  };
  EMPTY_CUSTOMIZATION_SCOPES = [];
  EMPTY_SCOPES_PROVIDER = {
    getState: () => EMPTY_CUSTOMIZATION_SCOPES,
    onDidChange: () => ({
      dispose: () => {},
    }),
  };
  useCustomizationScopes = () => {
    var product = useAgentWindowConfig().product,
      setSelectedAuthority = useFeatureManager().get("customizationScopesFeature"),
      storeState = useStoreState(setSelectedAuthority?.scopesProvider ?? EMPTY_SCOPES_PROVIDER),
      authorities = React.useMemo(() => {
        var authorityList = [];
        for (let scope of storeState) {
          var homeUri = uriFromFilePath(scope.homeDir);
          let baseUri = scope.authority
            ? uriFrom({
                scheme: "vscode-remote",
                authority: scope.authority,
                path: homeUri.path,
              })
            : homeUri;
          homeUri = authorityList;
          var push = homeUri.push,
            authority = scope.authority;
          if (scope.authority) {
            a: {
              try {
                var remoteLabel = formatRemoteAuthorityLabel(scope.authority);
                break a;
              } catch (error) {}
              remoteLabel = "[Remote]";
            }
            var displayName = remoteLabel || "Local";
          } else displayName = "Local";
          push.call(homeUri, {
            authority: authority,
            displayName: displayName,
            geminiDir: joinPath(baseUri, ".gemini", product.applicationName),
            configDir: joinPath(baseUri, ".gemini", product.configDirName || "config"),
            workspaces: [],
          });
        }
        authorityList.sort((scopeA, scopeB) =>
          scopeA.authority === "" && scopeB.authority !== ""
            ? -1
            : scopeA.authority !== "" && scopeB.authority === ""
              ? 1
              : scopeA.displayName.localeCompare(scopeB.displayName)
        );
        return authorityList;
      }, [storeState, product.applicationName, product.configDirName]),
      dispatch = useDispatch(),
      selector = useSelector((state) => state.settingsScreen?.selectedAuthority ?? ""),
      selectedAuthority = React.useMemo(
        () =>
          authorities.length === 0
            ? ""
            : authorities.find((item) => item.authority === selector)
              ? selector
              : authorities[0].authority,
        [authorities, selector]
      );
    setSelectedAuthority = React.useCallback(
      (authority) => {
        dispatch(setSelectedCustomizationAuthority(authority));
        updateSelectedWorkspaceUri(undefined);
      },
      [dispatch]
    );
    var selectedScope = React.useMemo(
        () => authorities.find((item) => item.authority === selectedAuthority),
        [authorities, selectedAuthority]
      ),
      [selectedWorkspaceUri, setSelectedWorkspaceUri2] = React.useState(),
      updateSelectedWorkspaceUri = setSelectedWorkspaceUri2,
      setSelectedWorkspaceUri = React.useCallback((workspaceUri) => {
        updateSelectedWorkspaceUri(workspaceUri);
      }, []);
    return {
      authorities: authorities,
      selectedAuthority: selectedAuthority,
      setSelectedAuthority: setSelectedAuthority,
      selectedGeminiDir: selectedScope?.geminiDir,
      selectedConfigDir: selectedScope?.configDir,
      selectedWorkspaces: selectedScope?.workspaces ?? [],
      selectedWorkspaceUri: selectedWorkspaceUri,
      setSelectedWorkspaceUri: setSelectedWorkspaceUri,
    };
  };
  compareCustomizations = (itemA, itemB) =>
    itemA.isGlobal && !itemB.isGlobal
      ? -1
      : !itemA.isGlobal && itemB.isGlobal
        ? 1
        : itemA.name.localeCompare(itemB.name);
  useWorkspaceCustomizations = (workspaceUris) => {
    var {
        getAllSkills: getAllSkills,
        getAllRules: getAllRules,
        getAgentScripts: getAgentScripts,
      } = useAgentServiceContext(),
      { authorities: authorities } = useCustomizationScopes(),
      [data, setData] = React.useState({
        skills: [],
        rules: [],
        agents: [],
      }),
      [isLoading, setIsLoading] = React.useState(true),
      [isRefreshing, setIsRefreshing] = React.useState(false),
      [error, setError] = React.useState(null),
      ref = React.useRef(false),
      serializedWorkspaceUris = React.useMemo(() => JSON.stringify(workspaceUris), [workspaceUris]),
      workspaceNameByPath = React.useMemo(() => {
        var map = new Map(),
          getPathname = (uri) => {
            try {
              return new URL(uri).pathname;
            } catch {
              return uri;
            }
          };
        for (var workspaceUri of workspaceUris) {
          let pathname = getPathname(workspaceUri);
          if (!map.has(pathname)) {
            map.set(pathname, getWorkspaceDisplayName(workspaceUri));
          }
        }
        for (let scope of authorities)
          for (let workspace of scope.workspaces) {
            workspaceUri = getPathname(workspace.uri);
            map.set(workspaceUri, workspace.name);
          }
        return map;
      }, [workspaceUris, authorities]),
      findWorkspaceName = React.useCallback(
        (itemPath) => {
          var pathname = itemPath;
          try {
            pathname = new URL(itemPath).pathname;
          } catch {}
          itemPath = 0;
          for (let [entryPath, entryName] of workspaceNameByPath.entries()) {
            let workspacePath = entryPath,
              workspaceName = entryName;
            if (pathname.startsWith(workspacePath) && workspacePath.length > itemPath) {
              var matchedName = workspaceName;
              itemPath = workspacePath.length;
            }
          }
          return matchedName;
        },
        [workspaceNameByPath]
      ),
      refresh = React.useCallback(async () => {
        let parsedWorkspaceUris = JSON.parse(serializedWorkspaceUris);
        if (ref.current) {
          setIsRefreshing(true);
        } else {
          setIsLoading(true);
        }
        setError(null);
        try {
          let [rawSkills, rawRules, agentScriptsResult] = await Promise.all([
              getAllSkills(parsedWorkspaceUris).catch(() => []),
              getAllRules(parsedWorkspaceUris).catch(() => []),
              getAgentScripts(parsedWorkspaceUris).catch(() => ({
                agentScripts: [],
                agentCustomizations: [],
              })),
            ]),
            skills = rawSkills.map((item) => {
              var workspaceName = findWorkspaceName(item.path);
              return {
                name: item.name || item.path.split("/").pop() || "Unnamed",
                path: item.path,
                isGlobal: workspaceName
                  ? false
                  : item.scope
                    ? item.scope.scope.case === "globalScope"
                    : true,
                description: item.description,
                workspaceName: workspaceName,
                pluginName: item.pluginName,
              };
            }),
            rules = rawRules.map((item) => {
              var workspaceName;
              if (item.scope?.scope.case === "projectScope") {
                var absolutePath = item.scope.scope.value;
                for (var name of absolutePath.baseDirUris || [])
                  if ((workspaceName = findWorkspaceName(name))) break;
              } else if (item.scope?.scope.case === "localScope") {
                name = item.scope.scope.value;
                for (absolutePath of name.baseDirUris || [])
                  if ((workspaceName = findWorkspaceName(absolutePath))) break;
              }
              workspaceName ||= findWorkspaceName(item.absolutePath || item.memoryId);
              name = item.title || item.memoryId || "Unnamed rule";
              var description;
              absolutePath = item.absolutePath;
              if (item.scope?.scope.case === "projectScope") {
                description = item.scope.scope.value.description || undefined;
              }
              if (!description && item.memory.case === "textMemory") {
                let content = item.memory.value.content;
                if (content) {
                  description = content.length > 120 ? content.slice(0, 120) + "\u2026" : content;
                }
              }
              return {
                name: name,
                path: absolutePath || item.memoryId,
                isGlobal: item.scope ? item.scope.scope.case === "globalScope" : true,
                description: description,
                workspaceName: workspaceName,
              };
            }),
            agents = (agentScriptsResult.agentCustomizations || []).map((agentCustomization) => {
              var workspaceName = findWorkspaceName(agentCustomization.path);
              return {
                name:
                  agentCustomization.agent?.name ||
                  agentCustomization.path.split("/").pop() ||
                  "Unnamed",
                path: agentCustomization.path,
                isGlobal: agentCustomization.isGlobal,
                description: agentCustomization.agent?.description || undefined,
                disabled: agentCustomization.agent?.disabled ?? false,
                agentCustomization: agentCustomization,
                workspaceName: workspaceName,
              };
            });
          setData({
            skills: skills.sort(compareCustomizations),
            rules: rules.sort(compareCustomizations),
            agents: agents.sort(compareCustomizations),
          });
        } catch (error) {
          undefined;
          setError(formatErrorMessage(error));
        } finally {
          setIsLoading(false);
          setIsRefreshing(false);
          ref.current = true;
        }
      }, [serializedWorkspaceUris, getAllSkills, getAllRules, getAgentScripts, findWorkspaceName]);
    React.useEffect(() => {
      refresh();
    }, [refresh]);
    return {
      data: data,
      isLoading: isLoading,
      isRefreshing: isRefreshing,
      error: error,
      refresh: refresh,
    };
  };
  CustomizationItemRow = ({
    name: name,
    path: path,
    onCopyPath: onCopyPath,
    description: description,
    badge: badge,
    disabled = false,
    adminDisabled = false,
    disabledReason: disabledReason,
    toggleTooltip: toggleTooltip,
    isLast = false,
    onDelete: onDelete,
    deleteTitle = "Delete",
    onToggle: onToggle,
    toggleChecked: toggleChecked,
    toggleDisabled = false,
    expandableContent: expandableContent,
    actions: actions,
  }) => {
    var hasActions = actions || onDelete || onToggle,
      [copied, setCopied] = React.useState(false),
      id = React.useId(),
      id2 = `${id}-name`,
      id3 = `${id}-copy`;
    id = `${id}-delete`;
    var handleClick = React.useCallback(() => {
      if (path) {
        if (onCopyPath) {
          onCopyPath(path);
        } else {
          navigator.clipboard.writeText(path);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2e3);
      }
    }, [path, onCopyPath]);
    return (
      <div
        className={`group flex items-start justify-between gap-3 px-3 py-2 border-border ${isLast ? "" : "border-b"}`}
      >
        <div className="flex flex-col gap-0.5 min-w-0 flex-1 space-y-0">
          <div className="flex items-center gap-2">
            <span
              className={`font-medium truncate ${adminDisabled ? "text-muted-foreground opacity-60" : disabled ? "line-through opacity-40" : ""}`}
              data-tooltip-id={id2}
            >
              {name}
            </span>
            {(disabledReason || path) && (
              <CompactTooltipBaseUi id={id2} delayShow={200} className="max-w-[400px] break-all">
                <span className="break-all block">{disabledReason || path}</span>
              </CompactTooltipBaseUi>
            )}
            {badge}
          </div>
          {description && (
            <div className="text-sm text-muted-foreground line-clamp-2 mt-1">{description}</div>
          )}
          {expandableContent}
        </div>
        {(hasActions || path) && (
          <div className="flex items-center gap-3 shrink-0 mt-1 relative">
            <div className="flex items-center gap-0.5">
              {actions}
              {!actions && path && (
                <>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={handleClick}
                    aria-label="Copy path"
                    className="rounded opacity-20 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 hover:!text-foreground"
                    data-tooltip-id={id3}
                  >
                    {copied ? (
                      <SymbolIcon name="check" className="w-4 h-4 text-green-500" />
                    ) : (
                      <SymbolIcon name="content_copy" className="w-4 h-4" />
                    )}
                  </Button>
                  <CompactTooltipBaseUi id={id3} delayShow={200}>
                    Copy Path
                  </CompactTooltipBaseUi>
                </>
              )}
              {!actions && onDelete && (
                <>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={onDelete}
                    aria-label={deleteTitle}
                    className="rounded opacity-20 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 hover:!text-foreground"
                    data-tooltip-id={id}
                  >
                    <SymbolIcon name="delete" className="w-4 h-4" />
                  </Button>
                  <CompactTooltipBaseUi id={id} delayShow={200}>
                    {deleteTitle}
                  </CompactTooltipBaseUi>
                </>
              )}
            </div>
            {onToggle && toggleChecked !== undefined && (
              <ToggleSwitch
                checked={toggleChecked}
                onCheckedChange={onToggle}
                disabled={toggleDisabled}
                tooltip={toggleTooltip ?? (toggleDisabled ? disabledReason : undefined)}
                aria-label={`Toggle ${name}`}
              />
            )}
            {copied && (
              <div className="absolute top-full right-0 mt-1 bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap shadow-md z-50 pointer-events-none">
                Path copied!
              </div>
            )}
          </div>
        )}
      </div>
    );
  };
  PluginNameBadge = ({ pluginName: pluginName }) => (
    <span className="text-[10px] px-1.5 py-0.5 rounded shrink-0 bg-purple-500/10 text-purple-400">
      {"Plugin: "}
      {pluginName}
    </span>
  );
  CustomizationScopeBadge = ({ isGlobal: isGlobal, workspaceName: workspaceName }) => (
    <span
      className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${isGlobal ? "bg-blue-500/10 text-blue-400" : "bg-green-500/10 text-green-400"}`}
    >
      {isGlobal
        ? "Global"
        : workspaceName
          ? workspaceName.length > 15
            ? workspaceName.substring(0, 15) + "\u2026"
            : workspaceName
          : "Workspace"}
    </span>
  );
  CustomizationListItem = ({
    item: item,
    onCopyPath: onCopyPath,
    isLast: isLast,
    showBadge = true,
  }) => (
    <CustomizationItemRow
      name={item.name}
      path={item.path}
      onCopyPath={onCopyPath}
      description={item.description}
      badge={
        <div className="flex gap-1 items-center">
          {(showBadge || item.isGlobal) && (
            <CustomizationScopeBadge isGlobal={item.isGlobal} workspaceName={item.workspaceName} />
          )}
          {item.pluginName && <PluginNameBadge pluginName={item.pluginName} />}
        </div>
      }
      isLast={isLast}
    />
  );
  AgentCustomizationListItem = ({
    item: item,
    onToggleAgent: onToggleAgent,
    onDeleteAgent: onDeleteAgent,
    onCopyPath: onCopyPath,
    isLast: isLast,
    showBadge = true,
  }) => {
    var agentCustomization = item.agentCustomization,
      isBuiltin = item.path.includes("/builtin/");
    return (
      <CustomizationItemRow
        name={item.name}
        path={item.path}
        onCopyPath={onCopyPath}
        description={item.description}
        badge={
          <div className="flex gap-1 items-center">
            {(showBadge || item.isGlobal) && (
              <CustomizationScopeBadge
                isGlobal={item.isGlobal}
                workspaceName={item.workspaceName}
              />
            )}
            {item.pluginName && <PluginNameBadge pluginName={item.pluginName} />}
          </div>
        }
        disabled={item.disabled}
        isLast={isLast}
        onDelete={
          !isBuiltin && onDeleteAgent && agentCustomization
            ? () => {
                onDeleteAgent(agentCustomization);
              }
            : undefined
        }
        deleteTitle="Delete agent"
        onToggle={
          onToggleAgent && agentCustomization
            ? (enabled) => onToggleAgent(agentCustomization, enabled)
            : undefined
        }
        toggleChecked={!item.disabled}
      />
    );
  };
  PluginListItem = ({
    plugin: plugin,
    onTogglePlugin: onTogglePlugin,
    onDeletePlugin: onDeletePlugin,
    onCopyPath: onCopyPath,
    isLast: isLast,
  }) => {
    var isBuiltin = plugin.path?.includes("/builtin/") ?? false;
    return (
      <CustomizationItemRow
        name={plugin.displayName || plugin.name}
        path={plugin.path}
        onCopyPath={onCopyPath}
        description={plugin.description}
        badge={
          <div className="flex gap-1 items-center">
            <CustomizationScopeBadge isGlobal={plugin.isGlobal} />
          </div>
        }
        disabled={plugin.disabled}
        isLast={isLast}
        onDelete={!isBuiltin && onDeletePlugin ? () => onDeletePlugin(plugin) : undefined}
        deleteTitle="Delete plugin"
        onToggle={onTogglePlugin ? (enabled) => onTogglePlugin(plugin, enabled) : undefined}
        toggleChecked={!plugin.disabled}
      />
    );
  };
  GroupedCustomizationList = ({ items: items, renderItem: renderItem }) => {
    var { global: globalItems, workspace: workspace } = partitionCustomizationsByScope(items),
      sortedItems = [...globalItems, ...workspace];
    return sortedItems.length === 0 ? null : (
      <div className="border border-border rounded-xl overflow-hidden">
        {sortedItems.map((item, index) => renderItem(item, index === sortedItems.length - 1))}
      </div>
    );
  };
  WorkspaceCustomizationsView = ({
    workspaceUris: workspaceUris,
    onToggleAgent: onToggleAgent,
    onDeleteAgent: onDeleteAgent,
    plugins: plugins,
    onRefreshPlugins: onRefreshPlugins,
    onTogglePlugin: onTogglePlugin,
    onDeletePlugin: onDeletePlugin,
    scrollable = true,
    showGlobalOnly = false,
  }) => {
    var {
        data: data,
        isLoading: isLoading,
        error: error,
        refresh: refresh,
      } = useWorkspaceCustomizations(workspaceUris),
      copyFilePathFeature = useFeatureManager().get("copyFilePath"),
      handleCopyPath = React.useCallback(
        (filePath) => {
          copyFilePathFeature?.copy?.(undefined, filePath);
        },
        [copyFilePathFeature]
      ),
      items = showGlobalOnly ? data.skills.filter((skill) => skill.isGlobal) : data.skills,
      items2 = showGlobalOnly ? data.rules.filter((rule) => rule.isGlobal) : data.rules,
      items3 = showGlobalOnly ? data.agents.filter((agent) => agent.isGlobal) : data.agents,
      filteredPlugins = showGlobalOnly
        ? (plugins ?? []).filter((item) => item.isGlobal)
        : (plugins ?? []);
    plugins = items.length + items2.length + items3.length + filteredPlugins.length;
    var showBadge = workspaceUris.length > 1,
      handleToggleAgent = React.useCallback(
        async (G, H) => {
          await onToggleAgent?.(G, H);
          refresh();
        },
        [onToggleAgent, refresh]
      ),
      handleDeleteAgent = React.useCallback(
        async (G) => {
          await onDeleteAgent?.(G);
          refresh();
        },
        [onDeleteAgent, refresh]
      ),
      handleTogglePlugin = React.useCallback(
        async (G, H) => {
          let toggleResult = await onTogglePlugin?.(G, H);
          await onRefreshPlugins?.();
          return toggleResult ?? null;
        },
        [onTogglePlugin, onRefreshPlugins]
      ),
      handleDeletePlugin = React.useCallback(
        async (G) => {
          let deleteResult = await onDeletePlugin?.(G);
          await onRefreshPlugins?.();
          return deleteResult ?? null;
        },
        [onDeletePlugin, onRefreshPlugins]
      );
    return isLoading ? (
      <div className="flex items-center gap-2 py-4 opacity-60">
        <LoadingSpinner className="w-4 h-4" />
        Loading workspace customizations...
      </div>
    ) : error ? (
      <div className="flex items-center gap-2 text-red-400 py-2">
        <SymbolIcon name="error" className="w-4 h-4 shrink-0" />
        {error}
      </div>
    ) : plugins === 0 ? null : (
      <div
        data-testid="workspace-customizations-view"
        className={`flex flex-col gap-6 ${scrollable ? "overflow-y-auto max-h-[400px]" : ""}`}
      >
        {items.length > 0 && (
          <SettingsSection title="Skills" count={items.length} collapsible>
            <GroupedCustomizationList
              items={items}
              renderItem={(item, isLast) => (
                <CustomizationListItem
                  key={item.path}
                  item={item}
                  onCopyPath={handleCopyPath}
                  isLast={isLast}
                  showBadge={showBadge}
                />
              )}
            />
          </SettingsSection>
        )}
        {items2.length > 0 && (
          <SettingsSection title="Rules" count={items2.length} collapsible>
            <GroupedCustomizationList
              items={items2}
              renderItem={(item, isLast) => (
                <CustomizationListItem
                  key={item.path}
                  item={item}
                  onCopyPath={handleCopyPath}
                  isLast={isLast}
                  showBadge={showBadge}
                />
              )}
            />
          </SettingsSection>
        )}
        {filteredPlugins.length > 0 && (
          <SettingsSection title="Plugins" count={filteredPlugins.length} collapsible>
            <div className="border border-border rounded-xl overflow-hidden">
              {filteredPlugins.map((plugin, index) => (
                <PluginListItem
                  key={plugin.name}
                  plugin={plugin}
                  onTogglePlugin={handleTogglePlugin}
                  onDeletePlugin={handleDeletePlugin}
                  onCopyPath={handleCopyPath}
                  isLast={index === filteredPlugins.length - 1}
                />
              ))}
            </div>
          </SettingsSection>
        )}
        {items3.length > 0 && (
          <SettingsSection title="Custom Agents" count={items3.length} collapsible>
            <GroupedCustomizationList
              items={items3}
              renderItem={(item, isLast) => (
                <AgentCustomizationListItem
                  key={item.path}
                  item={item}
                  onToggleAgent={handleToggleAgent}
                  onDeleteAgent={handleDeleteAgent}
                  onCopyPath={handleCopyPath}
                  isLast={isLast}
                  showBadge={showBadge}
                />
              )}
            />
          </SettingsSection>
        )}
      </div>
    );
  };
  WorkspaceSettingsPage = () => {
    var workspaceUri = useSelector(selectSettingsWorkspaceUri),
      { authorities: authorities } = useCustomizationScopes(),
      workspaceAuthority = React.useMemo(
        () => (workspaceUri ? parseUri(workspaceUri).authority : ""),
        [workspaceUri]
      ),
      workspaceName = React.useMemo(() => {
        for (let authority of authorities) {
          let matchedWorkspace = authority.workspaces.find(
            (workspace) => workspace.uri === workspaceUri
          );
          if (matchedWorkspace) return matchedWorkspace.name;
        }
        return workspaceUri ? getWorkspaceDisplayName(workspaceUri) : "Workspace";
      }, [authorities, workspaceUri]),
      hasAuthority = React.useMemo(
        () => authorities.some((item) => item.authority === workspaceAuthority),
        [authorities, workspaceAuthority]
      );
    return workspaceUri ? (
      hasAuthority ? (
        <div className="p-6 space-y-6 max-w-3xl">
          <div className="mb-2">
            <h2 className="text-xl font-medium">{workspaceName}</h2>
          </div>
          <WorkspaceSettingsContent
            key={workspaceUri}
            workspaceUri={workspaceUri}
            workspaceName={workspaceName}
          />
        </div>
      ) : (
        <div className="p-6 max-w-3xl">
          <div className="flex items-center gap-2 text-muted-foreground">
            <SymbolIcon name="cached" className="w-3.5 h-3.5 text-muted-foreground animate-spin" />
            Connecting to language server...
          </div>
        </div>
      )
    ) : null;
  };
  WorkspaceSettingsContent = ({ workspaceUri: workspaceUri, workspaceName: workspaceName }) => {
    var {
        toggleAgent: toggleAgent,
        deleteAgent: deleteAgent,
        deletePlugin: deletePlugin,
        togglePlugin: togglePlugin,
      } = useCustomizationMutations(),
      { plugins: plugins, handleRefresh: handleRefresh } = useGlobalPlugins(),
      handleToggleAgent = React.useCallback(
        async (n, p) => {
          let toggleError = await toggleAgent(n, p);
          if (toggleError) {
            console.error("Failed to toggle agent:", toggleError);
          }
        },
        [toggleAgent]
      ),
      handleDeleteAgent = React.useCallback(
        async (n) => {
          let deleteError = await deleteAgent(n);
          if (deleteError) {
            console.error("Failed to delete agent:", deleteError);
          }
        },
        [deleteAgent]
      );
    return (
      <SettingsPageLayout
        title={workspaceName ?? "Workspace Settings"}
        description="Configure workspace-specific permissions, resources, and customizations."
      >
        <CustomizationTokenPanel workspaceUris={[workspaceUri]} />
        <WorkspaceCustomizationsView
          workspaceUris={[workspaceUri]}
          onToggleAgent={handleToggleAgent}
          onDeleteAgent={handleDeleteAgent}
          plugins={plugins}
          onRefreshPlugins={handleRefresh}
          onTogglePlugin={togglePlugin}
          onDeletePlugin={deletePlugin}
          scrollable={false}
        />
      </SettingsPageLayout>
    );
  };
  ORB_BLOB_ELLIPSES = [
    [-0.3, -0.12, 0.42, 0.3],
    [0.3, -0.18, 0.4, 0.34],
    [-0.1, 0.28, 0.46, 0.32],
    [0.24, 0.24, 0.34, 0.3],
    [0, -0.05, 0.3, 0.3],
  ];
  orbGrainCanvas = null;
  normalizedRgbToCss = ([red, green, blue]) =>
    `rgb(${Math.round(red * 255)},${Math.round(green * 255)},${Math.round(blue * 255)})`;
  VOICE_PRESETS = [
    {
      name: "Fola",
      tone: "Clear and friendly",
      palette: {
        deep: [30, 46, 108],
        core: [104, 142, 228],
        glint: [206, 222, 250],
      },
    },
    {
      name: "Arlo",
      tone: "Confident and clear",
      palette: {
        deep: [92, 60, 28],
        core: [228, 180, 104],
        glint: [248, 228, 188],
      },
    },
    {
      name: "Cleo",
      tone: "Warm and engaging",
      palette: {
        deep: [80, 36, 78],
        core: [200, 126, 192],
        glint: [240, 208, 236],
      },
    },
    {
      name: "Finn",
      tone: "Warm and approachable",
      palette: {
        deep: [28, 72, 68],
        core: [104, 176, 162],
        glint: [200, 236, 226],
      },
    },
    {
      name: "Gero",
      tone: "Clear and friendly",
      palette: {
        deep: [94, 48, 46],
        core: [226, 146, 128],
        glint: [248, 212, 200],
      },
    },
    {
      name: "Lora",
      tone: "Clear and friendly",
      palette: {
        deep: [26, 68, 94],
        core: [114, 182, 220],
        glint: [208, 236, 248],
      },
    },
    {
      name: "Neno",
      tone: "Deep and velvety",
      palette: {
        deep: [42, 64, 38],
        core: [140, 178, 116],
        glint: [216, 234, 200],
      },
    },
    {
      name: "Olin",
      tone: "Light and precise",
      palette: {
        deep: [58, 48, 104],
        core: [158, 142, 226],
        glint: [224, 218, 250],
      },
    },
    {
      name: "Tari",
      tone: "Confident and clear",
      palette: {
        deep: [76, 72, 28],
        core: [196, 190, 96],
        glint: [238, 236, 196],
      },
    },
  ];
  NORMALIZED_ORB_PALETTES = VOICE_PRESETS.map((item) => normalizeOrbPalette(item.palette));
  DEFAULT_MICROPHONE_OPTION = {
    id: "",
    label: "System default",
  };
  VoiceSettingsSection = () => {
    var { isAvailable: isAvailable } = useVoiceSession(),
      voiceTransport = React.useSyncExternalStore(
        subscribeVoiceTransport,
        getVoiceTransportSnapshot,
        getVoiceTransportSnapshot
      ),
      isGoogleInternal =
        React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true,
      d = useFeatureManager(),
      f = useIsSettingVisible(),
      showVoiceSettings = isAvailable && f("voiceName");
    d =
      isMicrophoneEnabledByQuery() &&
      isMicrophonePolicyAllowed() &&
      f("voiceInputDeviceId") &&
      (isAvailable || (d.get("inputComponent")?.enableMicrophone ?? true));
    f = isAvailable && f("voiceVolume");
    return showVoiceSettings || d || f ? (
      <SettingsSection title={isGoogleInternal ? "Voice" : "Voice mode"} id="voice">
        <SettingsCard>
          {showVoiceSettings && <VoiceSettingsRow />}
          {d && <MicrophoneSettingsRow />}
          {f && <VoiceVolumeSettingsRow />}
          {isGoogleInternal && isAvailable && !voiceTransport && d && <SaveAudioRecordingsRow />}
        </SettingsCard>
      </SettingsSection>
    ) : null;
  };
  useProject4kCustomFlags = (settingsObservable) => {
    var selectorOptions = React.useMemo(
      () => ({
        selector: (settingsState) =>
          settingsState.getPrefValue("project4kMode") === 2 ? ["project-4k"] : [],
        equalityFn: equalityFn,
      }),
      []
    );
    return useObservableSelector(settingsObservable, selectorOptions);
  };
  useProject4kModeCopy = () => {
    var stringProvider = React.useMemo(() => {
        try {
          return getMendelStringProvider("project-4k-mode-copy");
        } catch {}
      }, []),
      observableState = useObservableState(stringProvider);
    return React.useMemo(() => {
      if (observableState?.trim())
        try {
          let parsed = JSON.parse(observableState);
          var modeCopy =
            !parsed || typeof parsed !== "object" || Array.isArray(parsed)
              ? DEFAULT_PROJECT_4K_MODE_COPY
              : {
                  project4k: normalizeModeCopyEntry(
                    parsed.project4k,
                    DEFAULT_PROJECT_4K_MODE_COPY.project4k
                  ),
                  default: normalizeModeCopyEntry(
                    parsed["default"],
                    DEFAULT_PROJECT_4K_MODE_COPY.default
                  ),
                };
        } catch {
          modeCopy = DEFAULT_PROJECT_4K_MODE_COPY;
        }
      else modeCopy = DEFAULT_PROJECT_4K_MODE_COPY;
      return modeCopy;
    }, [observableState]);
  };
  InterfaceLayoutSelector = () => {
    var baseId = React.useId(),
      id = React.useId(),
      c = useProject4kModeCopy(),
      d = usePrefValueStrict("project4kMode"),
      settingsState = useSettingsState(),
      { logEvent: logEvent } = useLogEvent(),
      {
        isSettingDisabled: isSettingDisabled,
        getSettingDisabledReason: getSettingDisabledReason,
        getEffectiveSettingValue: getEffectiveSettingValue,
      } = useAdminSettingsPolicy(),
      value = getEffectiveSettingValue("project4kMode", d) === 2 ? 2 : 1,
      disabled = isSettingDisabled("project4kMode");
    d = disabled ? getSettingDisabledReason("project4kMode") : undefined;
    c = [
      {
        value: 2,
        slug: "non-technical",
        label: c.project4k.title,
        description: c.project4k.description,
        icon: "work",
      },
      {
        value: 1,
        slug: "developer",
        label: c.default.title,
        description: c.default.description,
        icon: "handyman",
      },
    ];
    return (
      <RadioGroup
        render={<div id="project4kMode" />}
        data-tooltip-id={d ? id : undefined}
        aria-label="Interface Layout"
        disabled={disabled}
        value={value}
        onValueChange={(newValue) => {
          if (newValue !== value) {
            logEvent("SETTING_CHANGED", {
              extra: {
                setting: "Project 4K",
                value: newValue === 2 ? "Project 4K" : "Default",
              },
            });
            settingsState.setPrefValue("project4kMode", newValue);
          }
        }}
        className="grid grid-cols-2 gap-3"
      >
        {c.map((item) => {
          var id = `${baseId}-mode-description-${item.slug}`;
          return (
            <RadioRoot
              key={item.value}
              value={item.value}
              disabled={disabled}
              aria-label={item.label}
              aria-describedby={id}
              data-testid={`mode-option-${item.slug}`}
              className={`flex flex-col p-3.5 rounded-xl border text-left select-none cursor-pointer data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed transition-all duration-150 ${item.value === value ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-border bg-transparent hover:bg-secondary/60 data-[disabled]:hover:bg-transparent"}`}
            >
              <div className="text-foreground flex items-center">
                <SymbolIcon name={item.icon} size={18} />
              </div>
              <div className="mt-2">
                <span className="font-medium text-foreground leading-normal">{item.label}</span>
              </div>
              <div id={id} className="text-sm text-muted-foreground mt-0.5 leading-snug">
                {item.description}
              </div>
            </RadioRoot>
          );
        })}
        {d && (
          <CompactTooltipBaseUi id={id} place="top">
            {d}
          </CompactTooltipBaseUi>
        )}
      </RadioGroup>
    );
  };
  ConditionalTabs = ({
    tabs: tabs,
    selectedId: selectedId,
    onSelect: onSelect,
    children: children,
  }) =>
    tabs.length <= 1 ? (
      <>{children}</>
    ) : (
      <div className="space-y-6">
        <div className="flex gap-1">
          {tabs.map((item) => (
            <div
              key={item.id}
              role="button"
              className={joinClassNames(
                "flex items-center gap-2 group px-2 py-1 rounded-md cursor-pointer transition-all hover:bg-secondary",
                selectedId === item.id ? "bg-secondary" : ""
              )}
              onClick={() => onSelect(item.id)}
            >
              <span
                className={joinClassNames(
                  "transition-opacity select-none",
                  selectedId === item.id ? "opacity-100" : "opacity-50 group-hover:opacity-100"
                )}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <div>{children}</div>
      </div>
    );
  SECURITY_PRESETS_V1 = {
    default_unix: {
      slug: "default_unix",
      sandboxMode: false,
      terminal: codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
      fileAccess: codeiumCommonPb.AgentSettingPolicy.ASK,
    },
    full_machine_unix: {
      slug: "full_machine_unix",
      sandboxMode: false,
      terminal: codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
      fileAccess: codeiumCommonPb.AgentSettingPolicy.ALLOW,
    },
    unrestricted_unix: {
      slug: "unrestricted_unix",
      sandboxMode: false,
      terminal: codeiumCommonPb.CascadeCommandsAutoExecution.EAGER,
      fileAccess: codeiumCommonPb.AgentSettingPolicy.ALLOW,
    },
    default_windows: {
      slug: "default_windows",
      sandboxMode: false,
      terminal: codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
      fileAccess: codeiumCommonPb.AgentSettingPolicy.ASK,
    },
    full_machine_windows: {
      slug: "full_machine_windows",
      sandboxMode: false,
      terminal: codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
      fileAccess: codeiumCommonPb.AgentSettingPolicy.ALLOW,
    },
    unrestricted_windows: {
      slug: "unrestricted_windows",
      sandboxMode: false,
      terminal: codeiumCommonPb.CascadeCommandsAutoExecution.EAGER,
      fileAccess: codeiumCommonPb.AgentSettingPolicy.ALLOW,
    },
  };
  PERMISSION_MODE_METADATA = {
    macos_linux: {
      default_unix: {
        displayName: "Default",
        shortDisplayName: "Default",
        shortDescription:
          "Requires manual review for all terminal commands and file accesses outside of the working folders.",
        longDescription:
          "Useful for typical development with an emphasis on security. It prioritizes safety over speed by requiring manual approval for all terminal commands and files outside the project directory.",
        iconName: "shield_lock",
      },
      full_machine_unix: {
        displayName: "Full machine",
        shortDisplayName: "Machine",
        shortDescription:
          "All terminal commands require review. The agent can read or write to any file in the machine.",
        longDescription:
          "Useful for tasks that require file access across your full machine. The agent has full read and write access to all local files, but all proposed terminal commands require manual review and approval before running.",
        iconName: "laptop_shield",
      },
      unrestricted_unix: {
        displayName: "Turbo mode",
        shortDisplayName: "Turbo",
        shortDescription: "Disables all safety barriers for maximal iteration velocity.",
        longDescription:
          "A high-risk mode that disables all safety barriers. The agent operates with full system access, auto-executes all terminal commands, and reads or writes to all local files without review prompts.",
        iconName: "gpp_maybe",
      },
    },
    windows: {
      default_windows: {
        displayName: "Default",
        shortDisplayName: "Default",
        shortDescription:
          "Requires manual review for all terminal commands and file accesses outside of the working folders.",
        longDescription:
          "Useful for typical development with an emphasis on security. It prioritizes safety over speed by requiring manual approval for all terminal commands and files outside the project directory.",
        iconName: "shield_lock",
      },
      full_machine_windows: {
        displayName: "Full machine",
        shortDisplayName: "Machine",
        shortDescription:
          "All terminal commands require review. The agent can read or write to any file in the machine.",
        longDescription:
          "Useful for tasks that require file access across your full machine. The agent has full read and write access to all local files, but all proposed terminal commands require manual review and approval before running.",
        iconName: "laptop_shield",
      },
      unrestricted_windows: {
        displayName: "Turbo mode",
        shortDisplayName: "Turbo",
        shortDescription: "Disables all safety barriers for maximal iteration velocity.",
        longDescription:
          "A high-risk mode that disables all safety barriers. The agent operates with full system access, auto-executes all terminal commands, and reads or writes to all local files without review prompts.",
        iconName: "gpp_maybe",
      },
    },
  };
  OS_SECURITY_PRESETS = {
    macos: {
      presets: ["default_unix", "full_machine_unix", "unrestricted_unix"],
      defaultPreset: "default_unix",
    },
    linux: {
      presets: ["default_unix", "full_machine_unix", "unrestricted_unix"],
      defaultPreset: "default_unix",
    },
    windows: {
      presets: ["default_windows", "full_machine_windows", "unrestricted_windows"],
      defaultPreset: "default_windows",
    },
  };
  cloudPermissionStores = new WeakMap();
  EMPTY_SIDECAR_VIEW_LIST = [];
  useSidecarViews = () => {
    var extensibilityFeature = useFeatureManager().get("extensibility"),
      observableState = useObservableState(extensibilityFeature?.provider),
      resolveSidecarUrl = extensibilityFeature?.resolveSidecarUrl;
    return React.useMemo(
      () =>
        resolveSidecarUrl && observableState
          ? observableState
              .filter((item) => !!item.config?.uiConfig && !!item.baseUrl)
              .flatMap((item) => {
                var uiConfig = item.config?.uiConfig;
                return uiConfig
                  ? uiConfig.views.map((view) => ({
                      sidecarId: item.sidecarId,
                      title: view.title || uiConfig.displayName || item.sidecarId,
                      path: view.path,
                      url: resolveSidecarUrl(item.baseUrl, view.path),
                      status: item.status,
                      entrypoint: view.entrypoint,
                      titleBarStyle: view.titleBarStyle,
                      fileExtensions: (view.fileExtensions ?? []).map((item) => item.toLowerCase()),
                      urlSchemes: view.urlSchemes ?? [],
                      lastError: item.lastError,
                      userConfig: item.userConfig,
                    }))
                  : [];
              })
          : EMPTY_SIDECAR_VIEW_LIST,
      [observableState, resolveSidecarUrl]
    );
  };
  getSidecarProjectId = (sidecar) =>
    sidecar?.projectScope?.case === "projectId" ? sidecar.projectScope.value : undefined;
  EMPTY_EXTENSIBILITY_SIDECARS = [];
  EMPTY_SIDECAR_PROJECT_IDS = new Set();
  SETTING_OVERRIDE_PREDICATES = {
    securityPresetV1: securityPresetV1,
    permissionPresetV2: permissionPresetV2,
  };
  OverridingProjectsMenu = ({ projects: projects, setting: setting, testId: testId }) => {
    var dispatch = useDispatch(),
      { logEvent: logEvent } = useLogEvent(),
      handleOpenProject = React.useCallback(
        (projectId, form) => {
          logEvent(analyticsEvents.SETTING_OVERRIDE_OPEN, {
            extra: {
              setting: setting,
              form: form,
              overridingProjects: String(projects.length),
            },
          });
          dispatch(
            navigateToProjectScreen({
              projectId: projectId,
            })
          );
        },
        [dispatch, logEvent, setting, projects.length]
      );
    if (projects.length === 0) return null;
    var firstProject = projects[0],
      name = firstProject.name || "Untitled project";
    return (
      <span className="inline-block">
        {"Modified in"}{" "}
        {projects.length === 1 ? (
          <button
            type="button"
            data-testid={testId}
            className="hover:underline cursor-pointer bg-transparent border-none p-0"
            onClick={() => {
              handleOpenProject(firstProject.id, "link");
            }}
          >
            {name}
          </button>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                data-testid={testId}
                className="group inline-flex items-center gap-0.5 align-baseline cursor-pointer bg-transparent border-none p-0"
              >
                <span className="group-hover:underline">
                  {projects.length}
                  {" projects"}
                </span>
                <SymbolIcon name="keyboard_arrow_down" size={14} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className="max-h-48 overflow-y-auto overscroll-contain"
            >
              {projects.map((item) => (
                <DropdownMenuItem
                  key={item.id}
                  onClick={() => {
                    handleOpenProject(item.id, "menu");
                  }}
                >
                  <span className="truncate">{item.name || "Untitled project"}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </span>
    );
  };
  SettingOverridesDescription = ({
    description: description,
    setting: setting,
    testId: testId,
  }) => {
    var projects = useOverridingProjects(setting);
    return (
      <span>
        {description}{" "}
        <OverridingProjectsMenu projects={projects} setting={setting} testId={testId} />
      </span>
    );
  };
  SecurityPresetDescription = () => (
    <SettingOverridesDescription
      description="Controls the actions the agent can take."
      setting="securityPresetV1"
      testId="security-preset-overrides-trigger"
    />
  );
  PermissionPresetDescription = () => (
    <SettingOverridesDescription
      description="Controls the actions the agent can take."
      setting="permissionPresetV2"
      testId="permission-preset-overrides-trigger"
    />
  );
  AgentPermissionsSettings = ({
    sandboxMode: sandboxMode,
    onSandboxModeChange: onSandboxModeChange,
    autoExecutionPolicy: autoExecutionPolicy,
    onAutoExecutionPolicyChange: onAutoExecutionPolicyChange,
    grants: grants2,
    onChangeGrants: onChangeGrants,
    nonWorkspaceFileAccessPolicy: nonWorkspaceFileAccessPolicy,
    onNonWorkspaceFileAccessPolicyChange: onNonWorkspaceFileAccessPolicyChange,
    plain: plain,
    scope: scope,
    onSecurityPresetChange: onSecurityPresetChange,
    activeSubview: activeSubview,
    onActiveSubviewChange: onActiveSubviewChange,
    permissionPreset: permissionPreset,
    onPermissionPresetChange: onPermissionPresetChange,
    splitGlobalDetails: splitGlobalDetails,
    renderGlobalLayout: renderGlobalLayout,
  }) => {
    var dispatch = useDispatch(),
      agentWindowConfig = useAgentWindowConfig(),
      isGoogleInternal = agentWindowConfig.product.isGoogleInternal,
      agcisPoliciesUrl = useBuildBindings()?.corpHost?.agcisPoliciesUrl,
      selector = useSelector(selectSettingsContextProjectId),
      isGlobal = scope ? scope === "global" : !plain,
      { owningSidecar: owningSidecar, owningSidecarName: owningSidecarName } = useOwningSidecar(
        isGlobal ? undefined : selector
      ),
      hasOwningSidecar = owningSidecar != null,
      scopePhrase =
        selector === "outside-of-project" ? "in these conversations" : "in this project",
      featureManager = useFeatureManager(),
      githubSettings = featureManager.get("githubSettings"),
      GithubComponent = githubSettings?.githubComponent,
      {
        adminControlsApplicable: adminControlsApplicable,
        sandboxSupported: sandboxSupported,
        sandboxModeRequired: sandboxModeRequired,
        terminalCommandAutoExecutionPolicy: terminalCommandAutoExecutionPolicy,
        outsideWorkspaceFileAccessPolicy: outsideWorkspaceFileAccessPolicy,
        isSettingOptionAllowed: isSettingOptionAllowed,
        getSettingDisabledReason: getSettingDisabledReason,
        getEffectiveSettingValue: getEffectiveSettingValue,
        fetchStatus: fetchStatus,
        permissionsV2InEffect: permissionsV2InEffect,
      } = useAdminSettingsPolicy(),
      isSandboxAvailable =
        React.useContext(AgentWindowConfigurationContext)?.sandboxAvailable !== false,
      { sandboxSupported: sandboxSupported2 } = useSandboxSupport(),
      isSandboxSupported = sandboxSupported ?? sandboxSupported2,
      adminSettingsPolicy = useAdminSettingsPolicy({
        ignoreLocalSandbox: true,
      }),
      tooltip = getSettingDisabledReason("permissionPreset"),
      disabled2 = tooltip !== undefined,
      isOptionDisabled = React.useCallback(
        (option) => !isSettingOptionAllowed("permissionPreset", option),
        [isSettingOptionAllowed]
      ),
      getOptionTooltip = React.useCallback(
        (option) => getSettingDisabledReason("permissionPreset", option),
        [getSettingDisabledReason]
      ),
      getEffectivePreset = React.useCallback(
        (preset) => getEffectiveSettingValue("permissionPreset", preset),
        [getEffectiveSettingValue]
      ),
      logSettingChanged = useLogSettingChanged(),
      createGrantChangeLogger = React.useCallback(
        (tab, field) => (action, ee, Dd) => {
          logSettingChanged(
            field,
            action === "removed" ? "removed" : `${action} ${Dd}`,
            "permission grants changed",
            {
              tab: tab,
              field: field,
              action: action,
            }
          );
        },
        [logSettingChanged]
      ),
      noop = React.useCallback(() => {}, []),
      username = React.useContext(AgentWindowConfigurationContext)?.username,
      identityType = React.useMemo(
        () =>
          username
            ? username.startsWith("corpagent-")
              ? "personal"
              : username.startsWith("groupagent-") ||
                  username.startsWith("shared-") ||
                  username.startsWith("shared_")
                ? "team"
                : "human"
            : "human",
        [username]
      ),
      enabled = (featureManager?.get("agcisNotice")?.enabled ?? false) && identityType !== "human",
      projectManagementService = useProjectManagementService(),
      isCloudEnabled = !!useObservableState(projectManagementService?.cloudEnabledProvider),
      [isAdvancedExpanded, setIsAdvancedExpanded] = React.useState(false),
      [selectedId, setSelectedId] = React.useState("local"),
      tabs = [
        {
          id: "local",
          label: "This Computer",
        },
        {
          id: "cloud",
          label: "Remote",
        },
      ],
      {
        cloudPreset: cloudPreset,
        cloudGrants: cloudGrants,
        cloudGrantsLoaded: cloudGrantsLoaded,
        selectCloudPreset: selectCloudPreset,
        updateCloudGrants: updateCloudGrants,
      } = useCloudPermissionSettings(isCloudEnabled && isGlobal),
      projectStateProvider =
        !isGlobal && selector
          ? projectManagementService.getProjectStateProvider(selector)
          : undefined,
      isCloudProject = useObservableState(projectStateProvider)?.project.backendType === 2,
      showMcpServers =
        (featureManager.get("customizations")?.showMcpServers ?? true) && !isCloudProject,
      shouldSplitGlobalDetails = isGlobal && (splitGlobalDetails ?? !!renderGlobalLayout),
      isPermissionsV2 = permissionsV2InEffect ?? false,
      grants3 = React.useMemo(() => {
        if (isPermissionsV2) {
          var normalizedGrants = clone(codeiumCommonPb.PermissionGrantsConfigSchema, grants2);
          normalizedGrants.allow = normalizePermissionRules(grants2.allow);
          normalizedGrants.ask = normalizePermissionRules(grants2.ask);
          normalizedGrants.deny = normalizePermissionRules(grants2.deny);
        } else normalizedGrants = grants2;
        return normalizedGrants;
      }, [isPermissionsV2, grants2]),
      [db, setDb] = React.useState("main"),
      rawSubview = activeSubview ?? db,
      effectiveSubview = isPermissionsV2 && rawSubview === "unsandboxed" ? "command" : rawSubview,
      setSubview = onActiveSubviewChange ?? setDb,
      [prevSubview, setPrevSubview] = React.useState(effectiveSubview);
    if (effectiveSubview !== prevSubview) {
      setPrevSubview(effectiveSubview);
      if (effectiveSubview === "main") {
        setSelectedId("local");
      }
    }
    var isCloudTab =
        effectiveSubview !== "main" && isCloudEnabled && isGlobal && selectedId === "cloud",
      grants = isCloudTab ? cloudGrants : grants3,
      handleChangeGrants = isCloudTab ? updateCloudGrants : onChangeGrants,
      disabled = isCloudTab && !cloudGrantsLoaded,
      { items: items } = usePermissionGrantItems("read_file", grants, noop),
      { items: items2 } = usePermissionGrantItems("write_file", grants, noop),
      { items: items3 } = usePermissionGrantItems("read_url", grants, noop),
      { items: items4 } = usePermissionGrantItems("command", grants, noop),
      { items: items5 } = usePermissionGrantItems("unsandboxed", grants, noop),
      { items: items6 } = usePermissionGrantItems("mcp", grants, noop),
      fileGrantCount = items.length + items2.length,
      length = items3.length,
      length2 = items4.length,
      length3 = items5.length,
      length4 = items6.length,
      handleClick = React.useCallback(() => {
        dispatch(setActiveScreen("General"));
      }, [dispatch]),
      selector2 = useSelector(selectSettingsNavigationTimestamp);
    React.useEffect(() => {
      if (selector2 > 0 && !onActiveSubviewChange) {
        setSubview("main");
      }
    }, [selector2, onActiveSubviewChange, setSubview]);
    var { osConfig: osConfig, osTypeGroup: osTypeGroup } = useOsSecurityConfig(),
      effectiveSandboxMode =
        sandboxMode === undefined ? undefined : isSandboxSupported && sandboxMode,
      effectiveAutoExecutionPolicy =
        isSandboxSupported ||
        (autoExecutionPolicy !== codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
          autoExecutionPolicy !== codeiumCommonPb.CascadeCommandsAutoExecution.AUTO)
          ? autoExecutionPolicy
          : codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
      resolvedSecurityPreset = React.useMemo(
        () =>
          resolveSecurityPresetV1(
            effectiveSandboxMode,
            effectiveAutoExecutionPolicy,
            nonWorkspaceFileAccessPolicy ?? codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED,
            osConfig.presets
          ),
        [
          effectiveSandboxMode,
          effectiveAutoExecutionPolicy,
          nonWorkspaceFileAccessPolicy,
          osConfig.presets,
        ]
      ),
      showPermissionSettings = !isPermissionsV2 || isGlobal || hasOwningSidecar,
      [selectedSecurityPreset, setSelectedSecurityPreset] = React.useState(null),
      securityPreset = selectedSecurityPreset ?? resolvedSecurityPreset,
      effectiveSecurityPreset = adminControlsApplicable ? "custom" : securityPreset,
      presetDisplayName = React.useMemo(
        () =>
          securityPreset === "use_global"
            ? "Inherit Global"
            : securityPreset === "custom"
              ? "Custom"
              : (PERMISSION_MODE_METADATA[osTypeGroup][securityPreset]?.displayName ?? "Custom"),
        [securityPreset, osTypeGroup]
      ),
      presetLongDescription = React.useMemo(
        () =>
          securityPreset === "use_global"
            ? `Inherits your Global Permissions when working ${scopePhrase}.`
            : securityPreset === "custom"
              ? "Manually customize individual settings."
              : (PERMISSION_MODE_METADATA[osTypeGroup][securityPreset]?.longDescription ?? ""),
        [securityPreset, osTypeGroup, scopePhrase]
      ),
      description3 = React.useMemo(
        () => (
          <span className="flex flex-col gap-1">
            {isGlobal ? <SecurityPresetDescription /> : "Controls the actions the agent can take."}
            {effectiveSecurityPreset !== "custom" && (
              <span className="flex items-center gap-1 mt-0.5">
                <span>
                  {"Learn more about"} <span className="font-semibold">{presetDisplayName}</span>
                </span>
                <span
                  data-tooltip-id="preset-learn-more-tooltip"
                  className="cursor-pointer inline-flex items-center text-muted-foreground hover:text-foreground"
                >
                  <SymbolIcon name="info" className="w-3.5 h-3.5" />
                </span>
                <CompactTooltipBaseUi id="preset-learn-more-tooltip" place="right">
                  <span className="max-w-[300px] block whitespace-normal">
                    {presetLongDescription}
                  </span>
                </CompactTooltipBaseUi>
              </span>
            )}
          </span>
        ),
        [isGlobal, effectiveSecurityPreset, presetDisplayName, presetLongDescription]
      ),
      handleSecurityPresetChange = React.useCallback(
        (preset) => {
          setSelectedSecurityPreset(preset);
          if (preset === "use_global") {
            setLocalSandboxMode(undefined);
            setLocalAutoExecutionPolicy(codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED);
            setLocalFileAccessPolicy(codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED);
            if (onSecurityPresetChange) {
              onSecurityPresetChange(
                undefined,
                codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED,
                codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
              );
            } else {
              onSandboxModeChange(undefined);
              onAutoExecutionPolicyChange(codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED);
              onNonWorkspaceFileAccessPolicyChange?.(
                codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
              );
            }
          } else {
            if (preset !== "custom" && (preset = SECURITY_PRESETS_V1[preset])) {
              setLocalSandboxMode(preset.sandboxMode);
              setLocalAutoExecutionPolicy(preset.terminal);
              setLocalFileAccessPolicy(preset.fileAccess);
              if (onSecurityPresetChange) {
                onSecurityPresetChange(preset.sandboxMode, preset.terminal, preset.fileAccess);
              } else {
                onSandboxModeChange(preset.sandboxMode);
                onAutoExecutionPolicyChange(preset.terminal);
                onNonWorkspaceFileAccessPolicyChange?.(preset.fileAccess);
              }
            }
          }
        },
        [
          onSandboxModeChange,
          onAutoExecutionPolicyChange,
          onNonWorkspaceFileAccessPolicyChange,
          onSecurityPresetChange,
        ]
      ),
      [localFileAccessPolicy, setLocalFileAccessPolicyRaw] = React.useState(
        nonWorkspaceFileAccessPolicy ?? codeiumCommonPb.AgentSettingPolicy.ASK
      ),
      setLocalFileAccessPolicy = setLocalFileAccessPolicyRaw,
      [prevFileAccessPolicy, setPrevFileAccessPolicy] = React.useState(
        nonWorkspaceFileAccessPolicy
      );
    if (nonWorkspaceFileAccessPolicy !== prevFileAccessPolicy) {
      setPrevFileAccessPolicy(nonWorkspaceFileAccessPolicy);
      setLocalFileAccessPolicy(
        nonWorkspaceFileAccessPolicy ?? codeiumCommonPb.AgentSettingPolicy.ASK
      );
    }
    var [localAutoExecutionPolicy, setLocalAutoExecPolicyRaw] = React.useState(
        autoExecutionPolicy ?? codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED
      ),
      setLocalAutoExecutionPolicy = setLocalAutoExecPolicyRaw,
      [prevAutoExecutionPolicy, setPrevAutoExecutionPolicy] = React.useState(autoExecutionPolicy);
    if (autoExecutionPolicy !== prevAutoExecutionPolicy) {
      setPrevAutoExecutionPolicy(autoExecutionPolicy);
      setLocalAutoExecutionPolicy(
        autoExecutionPolicy ?? codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED
      );
    }
    var clampedFileAccessPolicy = React.useMemo(
        () => clampFileAccessPolicy(localFileAccessPolicy, outsideWorkspaceFileAccessPolicy),
        [localFileAccessPolicy, outsideWorkspaceFileAccessPolicy]
      ),
      clampedAutoExecutionPolicy = React.useMemo(
        () =>
          clampAutoExecutionPolicy(
            localAutoExecutionPolicy,
            terminalCommandAutoExecutionPolicy,
            isSandboxSupported
          ),
        [localAutoExecutionPolicy, terminalCommandAutoExecutionPolicy, isSandboxSupported]
      ),
      [localSandboxMode, setLocalSandboxModeRaw] = React.useState(sandboxMode),
      setLocalSandboxMode = setLocalSandboxModeRaw,
      [prevSandboxMode, setPrevSandboxMode] = React.useState(sandboxMode);
    if (sandboxMode !== prevSandboxMode) {
      setPrevSandboxMode(sandboxMode);
      setLocalSandboxMode(sandboxMode);
    }
    var isTurboPreset = showPermissionSettings && permissionPreset === "turbo",
      showGithubSettings =
        githubSettings != null && !isTurboPreset && !isGlobal && selector !== "outside-of-project",
      {
        globalPreset: globalPreset,
        presetOptions: presetOptions,
        projectPresetOptions: projectPresetOptions,
        sandboxHiddenPresets: sandboxHiddenPresets,
      } = usePermissionPresets({
        isCloudProject: isCloudProject,
      }),
      labelId = React.useId(),
      sandboxHiddenPresetNotice = useSandboxHiddenPresetNotice(sandboxHiddenPresets),
      description = (
        <>
          {isGlobal ? <PermissionPresetDescription /> : "Controls the actions the agent can take."}
          {sandboxHiddenPresetNotice && <span className="block">{sandboxHiddenPresetNotice}</span>}
        </>
      ),
      globalPermissionsNote = (
        <>
          {"Also includes"}{" "}
          <span
            onClick={handleClick}
            className="text-link hover:underline cursor-pointer font-medium"
          >
            Global Permissions
          </span>{" "}
          {"when working "}
          {scopePhrase}
          {"."}{" "}
          {agentWindowConfig.product.customLinks.docsPermissions && (
            <>
              <a
                href={agentWindowConfig.product.customLinks.docsPermissions}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link hover:underline cursor-pointer font-medium"
              >
                Learn more
              </a>
              .
            </>
          )}
        </>
      ),
      subtitle = owningSidecar ? (
        <span>
          {"This project was created for"}{" "}
          {owningSidecarName ? (
            <>
              {"the "}
              <strong>{owningSidecarName}</strong>
            </>
          ) : (
            "an"
          )}{" "}
          {"automation. "}
          {globalPermissionsNote}
        </span>
      ) : (
        <span>{globalPermissionsNote}</span>
      ),
      filePermissionsEditor = (
        <>
          <PermissionGrantsEditor
            key={`read_file-${isCloudTab ? "cloud" : "local"}`}
            action="read_file"
            label="File reads"
            description="Allow/deny agent read access to specific files or directories."
            grants={grants}
            onChangeGrants={handleChangeGrants}
            disabled={disabled}
            onItemChange={createGrantChangeLogger("File Permissions", "File Reads")}
            placeholder="e.g., /path/to/file"
            borderless
          />
          <PermissionGrantsEditor
            key={`write_file-${isCloudTab ? "cloud" : "local"}`}
            action="write_file"
            label="File writes"
            description="Allow/deny agent write access to specific files or directories."
            grants={grants}
            onChangeGrants={handleChangeGrants}
            disabled={disabled}
            onItemChange={createGrantChangeLogger("File Permissions", "File Writes")}
            placeholder="e.g., /path/to/file"
            borderless
          />
        </>
      ),
      networkPermissionsEditor = (
        <PermissionGrantsEditor
          key={isCloudTab ? "cloud" : "local"}
          action="read_url"
          label="Read URLs"
          description="Allow/deny agent read access to specific URLs or domains."
          grants={grants}
          onChangeGrants={handleChangeGrants}
          disabled={disabled}
          onItemChange={createGrantChangeLogger("Network Permissions", "Read URLs")}
          placeholder="e.g., https://example.com"
          borderless
        />
      ),
      commandPermissionsEditor = (
        <PermissionGrantsEditor
          key={isCloudTab ? "cloud" : "local"}
          action="command"
          label="Terminal commands"
          description="Allow/deny specific terminal commands."
          grants={grants}
          onChangeGrants={handleChangeGrants}
          disabled={disabled}
          onItemChange={createGrantChangeLogger(
            "Terminal & Tooling Permissions",
            "Terminal Commands"
          )}
          placeholder="e.g., npm test"
          borderless
        />
      ),
      unsandboxedPermissionsEditor = (
        <PermissionGrantsEditor
          key={isCloudTab ? "cloud" : "local"}
          action="unsandboxed"
          label="Commands outside sandbox"
          description="Allow/deny agent command execution outside the sandbox."
          grants={grants}
          onChangeGrants={handleChangeGrants}
          disabled={disabled}
          onItemChange={createGrantChangeLogger(
            "Terminal & Tooling Permissions",
            "Commands Outside Sandbox"
          )}
          placeholder="e.g., curl"
          borderless
        />
      ),
      mcpPermissionsEditor = (
        <PermissionGrantsEditor
          action="mcp"
          label="MCP tools"
          description="External tools the agent can call via Model Context Protocol."
          grants={grants3}
          onChangeGrants={onChangeGrants}
          onItemChange={createGrantChangeLogger("Terminal & Tooling Permissions", "MCP Tools")}
          placeholder="Enter tool name or server..."
          borderless
        />
      ),
      fileAccessRow = (
        <SettingsRow
          label="File access rules"
          badge={fileGrantCount > 0 ? fileGrantCount : undefined}
          description="Configure allowed and denied paths for file reads and writes."
          rightElement={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSubview("file");
              }}
            >
              Open
            </Button>
          }
        />
      ),
      networkAccessRow = (
        <SettingsRow
          label="Network access rules"
          badge={length > 0 ? length : undefined}
          description="Configure allowed and denied URLs for reading."
          rightElement={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSubview("network");
              }}
            >
              Open
            </Button>
          }
        />
      ),
      commandPermissionsRow = (
        <SettingsRow
          data-testid="command-permissions-row"
          label="Terminal commands"
          badge={length2 > 0 ? length2 : undefined}
          description="Configure allowed terminal commands."
          rightElement={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSubview("command");
              }}
            >
              Open
            </Button>
          }
        />
      ),
      unsandboxedCommandsRow = (
        <SettingsRow
          label="Commands outside sandbox"
          badge={length3 > 0 ? length3 : undefined}
          description="Configure allowed commands outside the sandbox."
          rightElement={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSubview("unsandboxed");
              }}
            >
              Open
            </Button>
          }
        />
      ),
      mcpToolsRow = (
        <SettingsRow
          label="MCP tools"
          badge={length4 > 0 ? length4 : undefined}
          description="Configure external tools via Model Context Protocol."
          rightElement={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSubview("mcp");
              }}
            >
              Open
            </Button>
          }
        />
      ),
      githubRow = (
        <SettingsRow
          label="GitHub"
          description="Configure GitHub access policies."
          rightElement={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSubview("github");
              }}
            >
              Open
            </Button>
          }
        />
      ),
      showMcpInTools = showMcpServers && !isCloudTab,
      toolPermissionsCount = fileGrantCount + length2 + (showMcpInTools ? length4 : 0),
      description2 = showMcpInTools
        ? "Modify permissions for file, terminal, and MCP tools."
        : "Modify permissions for file and terminal tools.",
      handleCloudPresetChange = React.useCallback(
        (preset) => {
          logSettingChanged("Cloud Permissions", preset, "cloud permission preset value");
          selectCloudPreset(preset);
        },
        [logSettingChanged, selectCloudPreset]
      ),
      toolPermissionsRow = (
        <SettingsRow
          data-testid="tool-permissions-row"
          label="Tool permissions"
          badge={toolPermissionsCount > 0 ? toolPermissionsCount : undefined}
          description={description2}
          rightElement={
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                setSubview("tools");
              }}
            >
              Open
            </Button>
          }
        />
      ),
      parentSubview = isGlobal ? "tools" : "main",
      wrapWithCloudTabs = (children) =>
        isCloudEnabled && isGlobal ? (
          <ConditionalTabs
            tabs={tabs}
            selectedId={selectedId}
            onSelect={(tabId) => {
              setSelectedId(tabId);
            }}
          >
            {children}
          </ConditionalTabs>
        ) : (
          children
        );
    if (permissionsV2InEffect === undefined && fetchStatus === "loading") return null;
    if (effectiveSubview === "tools")
      return (
        <SettingsPageLayout
          title="Tool Permissions"
          description={description2}
          onBack={() => {
            setSubview("main");
          }}
        >
          {wrapWithCloudTabs(
            <SettingsCard>
              {fileAccessRow}
              {commandPermissionsRow}
              {showMcpInTools ? mcpToolsRow : null}
            </SettingsCard>
          )}
        </SettingsPageLayout>
      );
    if (effectiveSubview === "file")
      return (
        <SettingsPageLayout
          title="File Permissions"
          onBack={() => {
            setSubview(parentSubview);
          }}
        >
          {wrapWithCloudTabs(<SettingsCard>{filePermissionsEditor}</SettingsCard>)}
        </SettingsPageLayout>
      );
    if (effectiveSubview === "network")
      return (
        <SettingsPageLayout
          title="Network Permissions"
          onBack={() => {
            setSubview("main");
          }}
        >
          {wrapWithCloudTabs(<SettingsCard>{networkPermissionsEditor}</SettingsCard>)}
        </SettingsPageLayout>
      );
    if (effectiveSubview === "command")
      return (
        <SettingsPageLayout
          title="Terminal Commands"
          onBack={() => {
            setSubview(parentSubview);
          }}
        >
          {wrapWithCloudTabs(<SettingsCard>{commandPermissionsEditor}</SettingsCard>)}
        </SettingsPageLayout>
      );
    if (effectiveSubview === "unsandboxed")
      return (
        <SettingsPageLayout
          title="Commands Outside Sandbox"
          onBack={() => {
            setSubview("main");
          }}
        >
          <SettingsCard>{unsandboxedPermissionsEditor}</SettingsCard>
        </SettingsPageLayout>
      );
    if (effectiveSubview === "mcp" && showMcpServers)
      return (
        <SettingsPageLayout
          title="MCP Tools"
          onBack={() => {
            setSubview(parentSubview);
          }}
        >
          <SettingsCard>{mcpPermissionsEditor}</SettingsCard>
        </SettingsPageLayout>
      );
    if (effectiveSubview === "github" && GithubComponent)
      return (
        <GithubComponent
          grants={grants3}
          onChangeGrants={onChangeGrants}
          onBack={() => {
            setSubview("main");
          }}
        />
      );
    var customSecurityControls = effectiveSecurityPreset === "custom" && (
        <>
          <SettingsDropdownRow
            label="Outside of folders file access policy"
            description="Configures how the agent tries to access files outside of its working folders."
            value={
              clampedFileAccessPolicy === codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
                ? "Inherit Global"
                : clampedFileAccessPolicy === codeiumCommonPb.AgentSettingPolicy.ALLOW
                  ? "Allow"
                  : clampedFileAccessPolicy === codeiumCommonPb.AgentSettingPolicy.DENY
                    ? "Deny"
                    : "Always Ask"
            }
            options={[
              ...(scope === "project" ? [codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED] : []),
              codeiumCommonPb.AgentSettingPolicy.ASK,
              codeiumCommonPb.AgentSettingPolicy.ALLOW,
              codeiumCommonPb.AgentSettingPolicy.DENY,
            ]}
            isOptionDisabled={(policy) =>
              !isFileAccessPolicyAllowed(policy, outsideWorkspaceFileAccessPolicy, scope)
            }
            getOptionTooltip={(policy) =>
              isFileAccessPolicyAllowed(policy, outsideWorkspaceFileAccessPolicy, scope)
                ? undefined
                : "Disabled by organization policy"
            }
            displayResolver={(policy) =>
              policy === codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
                ? "Inherit Global"
                : policy === codeiumCommonPb.AgentSettingPolicy.ALLOW
                  ? "Allow"
                  : policy === codeiumCommonPb.AgentSettingPolicy.DENY
                    ? "Deny"
                    : "Always Ask"
            }
            onSelect={(policy) => {
              logSettingChanged(
                "Outside of folders file access policy",
                policy === codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
                  ? "Inherit Global"
                  : policy === codeiumCommonPb.AgentSettingPolicy.ALLOW
                    ? "Allow"
                    : policy === codeiumCommonPb.AgentSettingPolicy.DENY
                      ? "Deny"
                      : "Always Ask",
                "file access policy value"
              );
              setLocalFileAccessPolicy(policy);
              onNonWorkspaceFileAccessPolicyChange?.(policy);
            }}
            wide
          />
          <SettingsDropdownRow
            label="Terminal command auto execution"
            description="Controls whether terminal commands require your approval before running."
            value={
              clampedAutoExecutionPolicy ===
              codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED
                ? "Inherit Global"
                : formatAutoExecutionPolicyLabel(
                    isSandboxSupported ||
                      (clampedAutoExecutionPolicy !==
                        codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
                        clampedAutoExecutionPolicy !==
                          codeiumCommonPb.CascadeCommandsAutoExecution.AUTO)
                      ? clampedAutoExecutionPolicy
                      : codeiumCommonPb.CascadeCommandsAutoExecution.OFF
                  )
            }
            options={[
              ...(scope === "project"
                ? [codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED]
                : []),
              codeiumCommonPb.CascadeCommandsAutoExecution.OFF,
              codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX,
              codeiumCommonPb.CascadeCommandsAutoExecution.EAGER,
            ].filter(
              (item) =>
                (!isGoogleInternal && isSandboxAvailable) ||
                item !== codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX
            )}
            isOptionDisabled={(policy) =>
              !isAutoExecOptionAllowed(
                policy,
                terminalCommandAutoExecutionPolicy,
                scope,
                isSandboxSupported
              )
            }
            getOptionTooltip={(policy) =>
              isSandboxSupported ||
              policy !== codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX
                ? isAutoExecOptionAllowed(
                    policy,
                    terminalCommandAutoExecutionPolicy,
                    scope,
                    isSandboxSupported
                  )
                  ? undefined
                  : "Disabled by organization policy"
                : "Terminal sandbox is not supported in this environment"
            }
            displayResolver={(policy) =>
              policy === codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED
                ? "Inherit Global"
                : policy === codeiumCommonPb.CascadeCommandsAutoExecution.EAGER
                  ? "Always Proceed"
                  : policy === codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX
                    ? "Proceed in Sandbox"
                    : "Require Review"
            }
            onSelect={(policy) => {
              logSettingChanged(
                "Terminal Command Auto Execution",
                policy === codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED
                  ? "Inherit Global"
                  : policy === codeiumCommonPb.CascadeCommandsAutoExecution.EAGER
                    ? "Always Proceed"
                    : policy === codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX
                      ? "Proceed in Sandbox"
                      : "Require Review",
                "terminal auto execution policy value"
              );
              setLocalAutoExecutionPolicy(policy);
              onAutoExecutionPolicyChange(policy);
            }}
            wide
          />
          {!isGoogleInternal &&
            isSandboxAvailable &&
            (scope === "project" ? (
              <SettingsDropdownRow
                nativeOnMobile
                label="Enable sandbox mode"
                description="Restricts agent tools to a secure, isolated local sandbox."
                disabled={!isSandboxSupported || sandboxModeRequired}
                tooltip={
                  isSandboxSupported
                    ? sandboxModeRequired
                      ? "managed by your organization"
                      : undefined
                    : "Terminal sandbox is not supported in this environment"
                }
                value={
                  isSandboxSupported
                    ? sandboxModeRequired
                      ? "Enabled"
                      : localSandboxMode === undefined
                        ? "Inherit Global"
                        : localSandboxMode
                          ? "Enabled"
                          : "Disabled"
                    : "Disabled"
                }
                options={[undefined, true, false]}
                displayResolver={(option) =>
                  option === undefined ? "Inherit Global" : option === true ? "Enabled" : "Disabled"
                }
                onSelect={(value) => {
                  logSettingChanged(
                    "Enable Sandbox Mode",
                    value === undefined ? "Inherit Global" : String(value),
                    "sandbox mode value"
                  );
                  setLocalSandboxMode(value);
                  onSandboxModeChange(value);
                }}
                wide
              />
            ) : (
              <SettingsRow
                label="Enable sandbox mode"
                labelId={labelId}
                description="Restricts agent tools to a secure, isolated local sandbox."
                rightElement={
                  <ToggleSwitch
                    checked={
                      isSandboxSupported
                        ? sandboxModeRequired
                          ? true
                          : (localSandboxMode ?? false)
                        : false
                    }
                    disabled={!isSandboxSupported || sandboxModeRequired}
                    tooltip={
                      isSandboxSupported
                        ? sandboxModeRequired
                          ? "managed by your organization"
                          : undefined
                        : "Terminal sandbox is not supported in this environment"
                    }
                    aria-labelledby={labelId}
                    onCheckedChange={(checked) => {
                      logSettingChanged(
                        "Enable Sandbox Mode",
                        String(checked),
                        "sandbox mode boolean value"
                      );
                      setLocalSandboxMode(checked);
                      onSandboxModeChange(checked);
                    }}
                  />
                }
              />
            ))}
        </>
      ),
      renderSecurityPresetSection = () => (
        <SettingsSection title={isGlobal ? "Global Permissions" : "Agent Settings"}>
          <SettingsCard>
            <SettingsDropdownRow
              nativeOnMobile
              label="Security preset"
              description={description3}
              disabled={adminControlsApplicable}
              tooltip={adminControlsApplicable ? "managed by your organization" : undefined}
              value={
                effectiveSecurityPreset === "use_global"
                  ? "Inherit Global"
                  : effectiveSecurityPreset === "custom"
                    ? "Custom"
                    : (PERMISSION_MODE_METADATA[osTypeGroup][effectiveSecurityPreset]
                        ?.displayName ?? "Custom")
              }
              options={[
                ...(scope === "project" ? ["use_global"] : []),
                ...osConfig.presets,
                "custom",
              ]}
              displayResolver={(preset) =>
                preset === "use_global"
                  ? "Inherit Global"
                  : preset === "custom"
                    ? "Custom"
                    : (PERMISSION_MODE_METADATA[osTypeGroup][preset]?.displayName ?? "Custom")
              }
              resolveOptionToDescription={(preset) =>
                preset === "use_global"
                  ? `Inherits your Global Permissions when working ${scopePhrase}.`
                  : preset === "custom"
                    ? "Manually customize individual settings."
                    : PERMISSION_MODE_METADATA[osTypeGroup][preset]?.shortDescription
              }
              onSelect={(preset) => {
                logSettingChanged("Security Preset", preset, "security preset value");
                handleSecurityPresetChange(preset);
              }}
              wide
            />
            {!shouldSplitGlobalDetails && customSecurityControls}
            {isGlobal && !shouldSplitGlobalDetails && toolPermissionsRow}
          </SettingsCard>
          {enabled && (
            <div
              data-identity-type={identityType}
              className="text-sm text-muted-foreground mt-2 px-1"
            >
              {
                "Your agent\u2019s ability to execute commands is also controlled by enterprise security policies."
              }
              {agcisPoliciesUrl && (
                <>
                  {" "}
                  <a
                    href={agcisPoliciesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link hover:underline cursor-pointer font-medium"
                  >
                    Learn more
                  </a>
                  .
                </>
              )}
            </div>
          )}
        </SettingsSection>
      ),
      summary = isPermissionsV2 ? (
        <SettingsSection
          title={isCloudEnabled ? "Permissions" : "Global Permissions"}
          subtitle={
            <span>
              {isCloudEnabled
                ? "Configure what the agent can do in local and remote conversations."
                : "Configure global allowed and denied resource permissions."}{" "}
              {agentWindowConfig.product.customLinks.docsPermissions && (
                <>
                  <a
                    href={agentWindowConfig.product.customLinks.docsPermissions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link hover:underline cursor-pointer font-medium"
                  >
                    Learn more
                  </a>
                  .
                </>
              )}
            </span>
          }
        >
          <SettingsCard>
            <SettingsDropdownRow
              nativeOnMobile
              label={isCloudEnabled ? "This computer" : "Permission preset"}
              description={description}
              disabled={disabled2}
              tooltip={tooltip}
              value={
                permissionPresets[
                  getEffectivePreset(
                    permissionPreset && permissionPreset !== "use_global"
                      ? permissionPreset
                      : globalPreset
                  )
                ]?.label ?? permissionPresets[getEffectivePreset(globalPreset)].label
              }
              options={presetOptions}
              isOptionDisabled={isOptionDisabled}
              getOptionTooltip={getOptionTooltip}
              displayResolver={(preset) => permissionPresets[preset]?.label ?? preset}
              resolveOptionToDescription={(preset) => permissionPresets[preset]?.description ?? ""}
              onSelect={(preset) => {
                logSettingChanged("Permission Preset", preset, "permission preset value");
                onPermissionPresetChange?.(preset);
              }}
              wide
            />
            {isCloudEnabled && (
              <SettingsDropdownRow
                nativeOnMobile
                label="Remote"
                description="Controls permissions for remote conversations."
                disabled={disabled2}
                tooltip={tooltip}
                value={
                  permissionPresets[
                    adminSettingsPolicy.getEffectiveSettingValue("permissionPreset", cloudPreset)
                  ]?.label ?? "Turbo"
                }
                options={[...DEFAULT_PERMISSION_PRESETS]}
                isOptionDisabled={(preset) =>
                  !adminSettingsPolicy.isSettingOptionAllowed("permissionPreset", preset)
                }
                getOptionTooltip={(preset) =>
                  adminSettingsPolicy.getSettingDisabledReason("permissionPreset", preset)
                }
                displayResolver={(preset) => permissionPresets[preset]?.label ?? preset}
                resolveOptionToDescription={(preset) =>
                  permissionPresets[preset]?.description ?? ""
                }
                onSelect={(preset) => {
                  handleCloudPresetChange(preset);
                }}
                wide
              />
            )}
            {isCloudEnabled ? (
              <>
                <button
                  type="button"
                  data-testid="permissions-advanced-toggle"
                  aria-expanded={isAdvancedExpanded}
                  onClick={() => {
                    setIsAdvancedExpanded((prev) => !prev);
                  }}
                  className="py-2 px-3 flex items-center gap-1 w-full text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer outline-none bg-transparent border-none text-left"
                >
                  <span>Advanced</span>
                  <SymbolIcon
                    name="chevron_right"
                    size={14}
                    className={joinClassNames(
                      "transition-transform",
                      isAdvancedExpanded ? "rotate-90" : ""
                    )}
                  />
                </button>
                {isAdvancedExpanded && (
                  <>
                    {toolPermissionsRow}
                    {networkAccessRow}
                  </>
                )}
              </>
            ) : shouldSplitGlobalDetails ? null : (
              <>
                {toolPermissionsRow}
                {networkAccessRow}
              </>
            )}
          </SettingsCard>
        </SettingsSection>
      ) : (
        renderSecurityPresetSection()
      ),
      content = isGlobal ? (
        <div className="flex flex-col gap-8 w-full bg-transparent">
          {summary}
          {!isPermissionsV2 && !shouldSplitGlobalDetails && (
            <>
              <SettingsSection title="Network Permissions">
                <SettingsCard>{networkAccessRow}</SettingsCard>
              </SettingsSection>
              {!isGoogleInternal && (
                <SettingsSection title={"Terminal & Tooling Permissions"}>
                  <SettingsCard>{unsandboxedCommandsRow}</SettingsCard>
                </SettingsSection>
              )}
            </>
          )}
        </div>
      ) : !isPermissionsV2 || showPermissionSettings || showGithubSettings ? (
        <div className="flex flex-col gap-8 w-full bg-transparent">
          {isPermissionsV2 ? (
            <>
              {(showPermissionSettings || showGithubSettings) && (
                <SettingsSection title="Permission Settings" subtitle={subtitle}>
                  <SettingsCard>
                    {showPermissionSettings && (
                      <SettingsDropdownRow
                        nativeOnMobile
                        label="Permission preset"
                        description={description}
                        disabled={disabled2}
                        tooltip={tooltip}
                        value={
                          permissionPreset !== "use_global" && permissionPreset
                            ? (permissionPresets[getEffectivePreset(permissionPreset)]?.label ??
                              permissionPreset)
                            : "Inherit Global"
                        }
                        options={projectPresetOptions}
                        isOptionDisabled={isOptionDisabled}
                        getOptionTooltip={getOptionTooltip}
                        displayResolver={(preset) =>
                          preset === "use_global"
                            ? "Inherit Global"
                            : (permissionPresets[preset]?.label ?? preset)
                        }
                        resolveOptionToDescription={(preset) =>
                          preset === "use_global"
                            ? `Inherits your Global Permissions when working ${scopePhrase}.`
                            : (permissionPresets[preset]?.description ?? "")
                        }
                        onSelect={(preset) => {
                          logSettingChanged("Permission Preset", preset, "permission preset value");
                          onPermissionPresetChange?.(preset);
                        }}
                        wide
                      />
                    )}
                    {showPermissionSettings && (
                      <>
                        {fileAccessRow}
                        {networkAccessRow}
                        {commandPermissionsRow}
                        {showMcpServers ? mcpToolsRow : null}
                      </>
                    )}
                    {showGithubSettings ? githubRow : null}
                  </SettingsCard>
                </SettingsSection>
              )}
            </>
          ) : (
            <>
              {renderSecurityPresetSection()}
              <SettingsSection title="Local Permissions" subtitle={subtitle}>
                <SettingsCard>
                  {fileAccessRow}
                  {networkAccessRow}
                  {commandPermissionsRow}
                  {!isGoogleInternal && unsandboxedCommandsRow}
                  {showMcpServers ? mcpToolsRow : null}
                  {showGithubSettings ? githubRow : null}
                </SettingsCard>
              </SettingsSection>
            </>
          )}
        </div>
      ) : null;
    if (isGlobal && renderGlobalLayout) {
      let details = shouldSplitGlobalDetails ? (
        isPermissionsV2 ? (
          isCloudEnabled ? null : (
            <SettingsSection title="Permission Details">
              <SettingsCard>
                {toolPermissionsRow}
                {networkAccessRow}
              </SettingsCard>
            </SettingsSection>
          )
        ) : (
          <SettingsSection title="Permission Details">
            <SettingsCard>
              {customSecurityControls}
              {toolPermissionsRow}
              {networkAccessRow}
              {!isGoogleInternal && unsandboxedCommandsRow}
            </SettingsCard>
          </SettingsSection>
        )
      ) : null;
      return renderGlobalLayout({
        summary: summary,
        details: details,
        content: content,
      });
    }
    return isGlobal && !plain ? (
      <SettingsPageLayout
        title={isCloudEnabled ? "Permissions" : "Global Permissions"}
        description={
          <span>
            {isCloudEnabled
              ? "Configure what the agent can do in local and remote conversations."
              : "Configure global allowed and denied resource permissions."}{" "}
            {agentWindowConfig.product.customLinks.docsPermissions && (
              <>
                <a
                  href={agentWindowConfig.product.customLinks.docsPermissions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link hover:underline cursor-pointer font-medium"
                >
                  Learn more
                </a>
                .
              </>
            )}
          </span>
        }
      >
        {content}
      </SettingsPageLayout>
    ) : (
      content
    );
  };
  NEW_CONVERSATION_DEFAULTS = ["newWorkspace", "noProject", "lastWorkspace"];
  GeneralSettingsPage = ({ targetSection: targetSection, isActive: isActive } = {}) => {
    var { logEvent: logEvent } = useLogEvent(),
      ref = React.useRef(false);
    React.useEffect(() => {
      if (isActive && !ref.current) {
        ref.current = true;
        logEvent(analyticsEvents.GENERAL_SETTINGS_PAGE_VIEW, {});
      } else {
        if (!isActive) {
          ref.current = false;
        }
      }
    }, [isActive, logEvent]);
    var explicitPreset = useFeatureManager(),
      isSettingVisible = useIsSettingVisible(),
      {
        outsideWorkspaceFileAccessPolicy: outsideWorkspaceFileAccessPolicy,
        isSettingOptionAllowed: isSettingOptionAllowed,
      } = useAdminSettingsPolicy(),
      customFlags = explicitPreset.runtimeEnvironment.customFlags ?? [],
      magicWorkspaceEnabled = explicitPreset.get("projectsCustomizations"),
      [newConversationDefault, setNewConversationDefault] = useNewConversationDefault();
    magicWorkspaceEnabled = !!magicWorkspaceEnabled?.magicWorkspaceEnabled;
    var labsFeatures = explicitPreset.labs?.getLabsFeatures;
    labsFeatures =
      explicitPreset.get("labs") && labsFeatures
        ? labsFeatures().filter(
            (item) =>
              (!item.visibilityCustomFlag || customFlags.includes(item.visibilityCustomFlag)) &&
              (item.developerSeeded || isSettingVisible(item.settingKey))
          )
        : [];
    var showShellSetupScript = isSettingVisible("shellSetupScript"),
      visibleWorkspaceSettings = [
        "magicWorkspaceVcs",
        "magicWorkspaceCogRepo",
        "magicWorkspaceCogBranch",
        "syncJjWorkspaceToHead",
      ].filter(isSettingVisible),
      showWorkspaceSettings = visibleWorkspaceSettings.length > 0,
      showBestOfN = ["bestOfNFullVcsClone", "bestOfNGitFullClone"].some(isSettingVisible),
      showLabs = !!explicitPreset.get("labs") && labsFeatures.length > 0,
      hasAdvancedSections =
        showShellSetupScript ||
        showWorkspaceSettings ||
        magicWorkspaceEnabled ||
        showBestOfN ||
        showLabs,
      grants = usePrefValueStrict("permissionGrantsGlobal"),
      settingsState = useSettingsState(),
      prefValueStrict = usePrefValueStrict("enableTerminalSandbox"),
      autoExecutionPolicy = useCascadeAutoExecutionPolicy(),
      prefValueStrict2 = usePrefValueStrict("nonWorkspaceFileAccessPolicy"),
      splitGlobalDetails = !!explicitPreset.get("settings")?.collapseAdvancedGeneralSettings,
      showInterfaceLayout = isSettingVisible("project4kMode"),
      [activeSubview, handleActiveSubviewChange] = React.useState("main"),
      selector = useSelector(selectSettingsNavigationTimestamp),
      isTargetInAdvanced =
        targetSection === "best-of-n" ||
        targetSection === "workspace-creation" ||
        targetSection === "labs" ||
        (splitGlobalDetails && targetSection === "agent-permissions"),
      expanded = useSelector(selectGeneralAdvancedExpanded) ?? !splitGlobalDetails,
      dispatch = useDispatch(),
      handleExpandedChange = React.useCallback(
        (isExpanded) => dispatch(setGeneralAdvancedExpanded(isExpanded)),
        [dispatch]
      ),
      undefinedRef = React.useRef(undefined);
    React.useEffect(() => {
      if (undefinedRef.current !== targetSection) {
        undefinedRef.current = targetSection;
        if (isTargetInAdvanced && !expanded) {
          dispatch(setGeneralAdvancedExpanded(true));
        }
      }
    }, [isTargetInAdvanced, expanded, targetSection, dispatch]);
    React.useEffect(() => {
      if (selector > 0) {
        handleActiveSubviewChange("main");
      }
    }, [selector]);
    var { sandboxSupported: sandboxSupported } = useSandboxSupport();
    explicitPreset = usePrefValueStrict("permissionPreset");
    var { globalPreset: globalPreset } = usePermissionPresets({
        explicitPreset: explicitPreset,
        autoExecutionPolicy: autoExecutionPolicy,
      }),
      handlePermissionPresetChange = React.useCallback(
        async (preset) => {
          if (
            (sandboxSupported || !isSandboxPermissionPreset(preset)) &&
            isSettingOptionAllowed("permissionPreset", preset)
          ) {
            var presetConfig = permissionPresets[preset];
            if (presetConfig) {
              let nextPrefValues = {
                  ...presetConfig.prefValues,
                },
                nonWorkspaceFileAccessPolicy = nextPrefValues.nonWorkspaceFileAccessPolicy;
              if (nonWorkspaceFileAccessPolicy != null) {
                nextPrefValues.nonWorkspaceFileAccessPolicy = clampFileAccessPolicy(
                  nonWorkspaceFileAccessPolicy,
                  outsideWorkspaceFileAccessPolicy
                );
              }
              await settingsState.setPrefValues(nextPrefValues);
            }
          }
        },
        [sandboxSupported, isSettingOptionAllowed, outsideWorkspaceFileAccessPolicy, settingsState]
      );
    explicitPreset = magicWorkspaceEnabled && (
      <div data-testid="new-conversation-default-setting">
        <SettingsDropdownRow
          label="New conversation button"
          description="Which workspace the New Conversation button and keyboard shortcut start you in."
          value={displayResolver(newConversationDefault)}
          options={[...NEW_CONVERSATION_DEFAULTS]}
          displayResolver={displayResolver}
          resolveOptionToDescription={resolveOptionToDescription}
          onSelect={(option) => {
            logEvent("SETTING_CHANGED", {
              extra: {
                setting: "New Conversation Button",
                value: displayResolver(option),
              },
            });
            setNewConversationDefault(option);
          }}
        />
      </div>
    );
    var advancedSections = hasAdvancedSections ? (
      <div className="space-y-4">
        {showShellSetupScript && (
          <SettingsSection title="Terminal">
            <SettingsCard>
              <SettingItem settingKey="shellSetupScript" />
            </SettingsCard>
          </SettingsSection>
        )}
        {(showWorkspaceSettings || magicWorkspaceEnabled) && (
          <SettingsSection title="Workspaces" id="workspace-creation">
            <SettingsCard>
              {explicitPreset}
              {visibleWorkspaceSettings.map((settingKey) => (
                <SettingItem key={settingKey} settingKey={settingKey} />
              ))}
            </SettingsCard>
          </SettingsSection>
        )}
        {showBestOfN && (
          <SettingsSection title="Best of N" id="best-of-n">
            <SettingsCard>
              <SettingItem settingKey="bestOfNFullVcsClone" />
              <SettingItem settingKey="bestOfNGitFullClone" />
            </SettingsCard>
          </SettingsSection>
        )}
        {showLabs && (
          <SettingsSection
            title="Labs"
            id="labs"
            subtitle="Try out early-stage features before they ship. These may be changed or removed at any time. These features are experimental, and we make no guarantees about performance or functionality."
          >
            <SettingsCard>
              {labsFeatures.map((item) => (
                <PrefToggleSettingRow
                  key={item.featureName}
                  settingKey={item.settingKey}
                  label={`${item.label} (experimental)`}
                  description={item.description}
                  data-testid={`labs-switch-${item.featureName}`}
                />
              ))}
            </SettingsCard>
          </SettingsSection>
        )}
      </div>
    ) : null;
    return ((renderGlobalLayout) => (
      <AgentPermissionsSettings
        sandboxMode={prefValueStrict ?? false}
        onSandboxModeChange={(enabled) => {
          settingsState.setPrefValue("enableTerminalSandbox", enabled);
        }}
        autoExecutionPolicy={autoExecutionPolicy}
        onAutoExecutionPolicyChange={(cascadeAutoExecutionPolicy) => {
          settingsState.setPrefValues({
            cascadeAutoExecutionPolicy: cascadeAutoExecutionPolicy,
            permissionPreset: mapAutoExecutionToPreset(
              cascadeAutoExecutionPolicy,
              sandboxSupported
            ),
          });
        }}
        grants={grants}
        onChangeGrants={(nextGrants) => {
          settingsState.setPrefValue("permissionGrantsGlobal", nextGrants);
        }}
        nonWorkspaceFileAccessPolicy={
          prefValueStrict2 === codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED ||
          prefValueStrict2 === undefined
            ? codeiumCommonPb.AgentSettingPolicy.ASK
            : prefValueStrict2
        }
        onNonWorkspaceFileAccessPolicyChange={(policy) => {
          settingsState.setPrefValue("nonWorkspaceFileAccessPolicy", policy);
        }}
        permissionPreset={globalPreset}
        onPermissionPresetChange={handlePermissionPresetChange}
        plain
        scope="global"
        activeSubview={activeSubview}
        onActiveSubviewChange={handleActiveSubviewChange}
        splitGlobalDetails={splitGlobalDetails}
        renderGlobalLayout={renderGlobalLayout}
      />
    ))(({ summary: summary, details: details, content: content }) => (
      <SettingsPageLayout
        title="General"
        description="Configure agent execution, queued message delivery, and permissions."
      >
        <div className="space-y-6">
          {showInterfaceLayout && (
            <SettingsSection title="Interface Layout">
              <InterfaceLayoutSelector />
            </SettingsSection>
          )}
          {splitGlobalDetails ? (
            <>
              <div id="agent-permissions">{summary}</div>
              <SettingsScreenSections screen="General" />
              <VoiceSettingsSection />
              {(!!details || hasAdvancedSections) && (
                <CollapsibleSettingsSection
                  expanded={expanded}
                  onExpandedChange={handleExpandedChange}
                >
                  <div className="space-y-6">
                    {details}
                    {advancedSections}
                  </div>
                </CollapsibleSettingsSection>
              )}
            </>
          ) : (
            <>
              <div id="agent-permissions">{content}</div>
              <SettingsScreenSections screen="General" />
              <VoiceSettingsSection />
              {hasAdvancedSections && (
                <CollapsibleSettingsSection
                  expanded={expanded}
                  onExpandedChange={handleExpandedChange}
                >
                  <div className="space-y-6">{advancedSections}</div>
                </CollapsibleSettingsSection>
              )}
            </>
          )}
        </div>
      </SettingsPageLayout>
    ));
  };
  DismissibleErrorBanner = ({ title: title, message: message, onDismiss: onDismiss }) => (
    <div className="border border-border rounded p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span className="font-medium text-red-500">{title}</span>
          <span className="opacity-80">{message}</span>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-0.5 hover:bg-secondary rounded transition-colors flex-shrink-0"
            aria-label="Dismiss error"
          >
            <SymbolIcon name="close" className="w-3 h-3 opacity-60" />
          </button>
        )}
      </div>
    </div>
  );
  BuildWithGooglePluginsPanel = () => {
    var {
        product: { nameShort: nameShort },
      } = useAgentWindowConfig(),
      {
        getBuildWithGooglePlugins: getBuildWithGooglePlugins,
        getAllPlugins: getAllPlugins,
        downloadBuildWithGooglePlugin: downloadBuildWithGooglePlugin,
        deletePlugin: deletePlugin,
      } = useAgentServiceContext(),
      [plugins, setPlugins] = React.useState([]),
      [installedPluginUids, setInstalledPluginUids] = React.useState(new Set()),
      [disabled, setDisabled] = React.useState(true),
      [message, setMessage] = React.useState(null),
      [pendingPluginUids, setPendingPluginUids] = React.useState(new Set()),
      { logEvent: logEvent } = useLogEvent(),
      handleClick = React.useCallback(async () => {
        if (getBuildWithGooglePlugins && downloadBuildWithGooglePlugin && deletePlugin) {
          setDisabled(true);
          setMessage(null);
          try {
            let [bwgPluginsResponse, allPluginsResponse] = await Promise.all([
              getBuildWithGooglePlugins(),
              getAllPlugins(),
            ]);
            setPlugins(bwgPluginsResponse.plugins);
            let set = new Set();
            for (let installedPlugin of allPluginsResponse.plugins)
              for (let bwgPlugin of bwgPluginsResponse.plugins) {
                let uid = bwgPlugin.plugin?.uid;
                if (!uid) continue;
                let pluginPathSuffix = `/plugins/${uid}`;
                if (
                  installedPlugin.path.endsWith(pluginPathSuffix) ||
                  installedPlugin.path.endsWith(pluginPathSuffix + "/")
                ) {
                  set.add(uid);
                }
              }
            setInstalledPluginUids(set);
          } catch (error) {
            undefined;
            setMessage(formatErrorMessage(error));
          } finally {
            setDisabled(false);
          }
        } else {
          setMessage("Plugin operations are not supported in this environment.");
          setDisabled(false);
        }
      }, [getBuildWithGooglePlugins, getAllPlugins, downloadBuildWithGooglePlugin, deletePlugin]);
    React.useEffect(() => {
      handleClick();
    }, [handleClick]);
    var handleDownload = async (uid) => {
        setPendingPluginUids((prev) => new Set(prev).add(uid));
        setMessage(null);
        try {
          await downloadBuildWithGooglePlugin({
            uid: uid,
          });
          logEvent("settings_bwg_plugin_install", {
            extra: {
              pluginUid: uid,
            },
          });
          await handleClick();
        } catch (error) {
          undefined;
          setMessage(formatErrorMessage(error));
        } finally {
          setPendingPluginUids((prev) => {
            prev = new Set(prev);
            prev.delete(uid);
            return prev;
          });
        }
      },
      handleDelete = async (pluginId) => {
        setPendingPluginUids((prev) => new Set(prev).add(pluginId));
        setMessage(null);
        try {
          await deletePlugin({
            pluginId: pluginId,
          });
          logEvent("settings_bwg_plugin_delete", {
            extra: {
              pluginUid: pluginId,
            },
          });
          await handleClick();
        } catch (error) {
          undefined;
          setMessage(formatErrorMessage(error));
        } finally {
          setPendingPluginUids((prev) => {
            prev = new Set(prev);
            prev.delete(pluginId);
            return prev;
          });
        }
      };
    return disabled && plugins.length === 0 ? (
      <div className="p-6 max-w-3xl">
        <div className="flex items-center gap-2 text-muted-foreground">
          <SymbolIcon name="cached" className="w-3.5 h-3.5 text-muted-foreground animate-spin" />
          Loading plugins...
        </div>
      </div>
    ) : (
      <div className="space-y-6">
        <SettingsSection
          title={`Build with ${nameShort} Plugins`}
          headerRight={
            <Button
              variant="secondary"
              size="xs"
              onClick={handleClick}
              disabled={disabled}
              className="flex items-center whitespace-nowrap bg-muted hover:bg-secondary border border-border"
            >
              {disabled ? "Refreshing..." : "Refresh"}
              <SymbolIcon
                name="cached"
                className={`w-3 h-3 ml-1 ${disabled ? "animate-spin" : ""}`}
              />
            </Button>
          }
        >
          <p className="text-muted-foreground mb-4">
            {"Plugins are packaged collections of skills and MCPs to help the Agent in "}
            {nameShort}
            {
              " work with Google developer products. You can always change your choices in Settings."
            }
          </p>
          {message && (
            <div className="mb-2">
              <DismissibleErrorBanner
                title="Plugin Operation Error:"
                message={message}
                onDismiss={() => {
                  setMessage(null);
                }}
              />
            </div>
          )}
          <SettingsCardContent>
            {plugins.length !== 0 || disabled ? (
              <div className="space-y-2 p-2">
                {plugins.map((item) => {
                  var uid = item.plugin?.uid;
                  if (!uid) return null;
                  var isInstalled = installedPluginUids.has(uid),
                    disabled = pendingPluginUids.has(uid);
                  return (
                    <div
                      key={uid}
                      className="flex items-center justify-between p-3 border border-border rounded bg-card"
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{item.plugin?.name || uid}</span>
                        <span className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                          {item.plugin?.description || "No description available."}
                        </span>
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        {isInstalled ? (
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled={disabled}
                            onClick={() => handleDelete(uid)}
                            className="text-red-500 hover:bg-red-500/10 border-red-500/20"
                          >
                            {disabled ? "Deleting..." : "Delete"}
                          </Button>
                        ) : (
                          <Button
                            variant="primary"
                            size="sm"
                            disabled={disabled}
                            onClick={() => handleDownload(uid)}
                          >
                            {disabled ? "Downloading..." : "Download"}
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-4 gap-1">
                <div className="font-medium">No Plugins Available</div>
                <div className="text-muted-foreground text-center">
                  {"There are currently no Build with "}
                  {nameShort}
                  {" plugins available."}
                </div>
              </div>
            )}
          </SettingsCardContent>
        </SettingsSection>
      </div>
    );
  };
  renderMcpStatusDot = (serverStatus) => {
    switch (serverStatus) {
      case cortexPb.McpServerStatus.READY:
        return <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-green-500" />;
      case cortexPb.McpServerStatus.PENDING:
        return (
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-yellow-500 animate-pulse" />
        );
      case cortexPb.McpServerStatus.ERROR:
        return <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-red-500" />;
      default:
        return <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gray-500" />;
    }
  };
  InstalledMcpServerList = ({
    mcpStates: mcpStates,
    expandedServers: expandedServers,
    onExpandedChange: onExpandedChange,
    onToggle: onToggle,
    onDelete: onDelete,
    onToolToggle: onToolToggle,
    onAuthorize: onAuthorize,
    onSubmitAuthCode: onSubmitAuthCode,
    onDisconnect: onDisconnect,
    allowedServerNames: allowedServerNames,
  }) => {
    var [authCodes, setAuthCodes] = React.useState({}),
      [pendingAuthServers, setPendingAuthServers] = React.useState(new Set());
    if (mcpStates.length === 0) return null;
    var handleSubmitAuthCode = (serverName) => {
      var authCode = authCodes[serverName]?.trim();
      if (authCode) {
        onSubmitAuthCode?.(serverName, authCode);
        setAuthCodes((prev) => ({
          ...prev,
          [serverName]: "",
        }));
        setPendingAuthServers((prev) => {
          prev = new Set(prev);
          prev.delete(serverName);
          return prev;
        });
      }
    };
    return (
      <div className="agy-card border border-border rounded-xl overflow-hidden divide-y divide-default">
        {mcpStates.map((item, isLast) => {
          var serverName = item.spec?.serverName || "Unknown Server",
            isAllowed =
              (!allowedServerNames || allowedServerNames.includes(serverName)) &&
              item.status !== cortexPb.McpServerStatus.DISABLED_BY_ADMIN,
            isEnabled = !item.spec?.disabled && isAllowed,
            expandableContent = expandedServers.has(serverName),
            disabledTools = item.spec?.disabledTools || [],
            enabledToolCount = item.tools.length - disabledTools.length;
          isLast = isLast === mcpStates.length - 1;
          expandableContent = isAllowed ? (
            <>
              {pendingAuthServers.has(serverName) && (
                <div className="flex items-center gap-1.5 mt-1 w-full">
                  <input
                    type="text"
                    placeholder="Paste auth code"
                    aria-label={`Auth code for ${serverName}`}
                    value={authCodes[serverName] || ""}
                    onChange={(event) => {
                      var value = event.target.value;
                      setAuthCodes((prev) => ({
                        ...prev,
                        [serverName]: value,
                      }));
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        handleSubmitAuthCode(serverName);
                      }
                    }}
                    className="text-foreground placeholder:text-placeholder focus:outline-none transition-all border bg-muted"
                    style={{
                      fontSize: "12px",
                      borderRadius: "4px",
                      padding: "4px 8px",
                      flex: 1,
                    }}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => handleSubmitAuthCode(serverName)}
                    disabled={!authCodes[serverName]?.trim()}
                    className="text-sm px-2 py-1 rounded border bg-muted hover:bg-secondary transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                  >
                    Submit
                  </button>
                </div>
              )}
              {item.tools.length > 0 && (
                <button
                  type="button"
                  aria-expanded={expandableContent}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    event = new Set(expandedServers);
                    if (event.has(serverName)) {
                      event.delete(serverName);
                    } else {
                      event.add(serverName);
                    }
                    onExpandedChange(event);
                  }}
                  className="flex items-center gap-1 text-sm text-secondary-foreground hover:text-foreground transition-opacity cursor-pointer"
                >
                  {expandableContent ? (
                    <SymbolIcon name="keyboard_arrow_down" className="w-3 h-3" />
                  ) : (
                    <SymbolIcon name="chevron_right" className="w-3 h-3" />
                  )}
                  {isEnabled
                    ? `${enabledToolCount} tool${enabledToolCount !== 1 ? "s" : ""} enabled`
                    : `${item.tools.length} tool${item.tools.length !== 1 ? "s" : ""} disabled`}
                </button>
              )}
              {item.error && (
                <div className="text-sm text-red-500 break-words">
                  {"Error: "}
                  {item.error}
                </div>
              )}
              {expandableContent && item.tools.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {item.tools.map((tool) => {
                    var isToolEnabled = !disabledTools.includes(tool.name);
                    if (!onToolToggle)
                      return (
                        <span
                          key={tool.name}
                          className={`
                          px-2 py-1 rounded border
                          ${isToolEnabled && isEnabled ? "border-border bg-muted" : "border-border bg-transparent text-muted-foreground"}
                        `}
                          style={{
                            fontSize: "10px",
                          }}
                        >
                          {tool.name}
                        </span>
                      );
                    var tooltipText = isAllowed
                        ? isToolEnabled
                          ? "Click to disable tool"
                          : "Click to enable tool"
                        : "Blocked by organization policy",
                      id = `tool-${serverName}-${tool.name}`;
                    return (
                      <span key={tool.name} data-tooltip-id={id}>
                        <button
                          type="button"
                          aria-label={`${isToolEnabled ? "Disable" : "Enable"} ${tool.name} tool for ${serverName}`}
                          aria-pressed={isToolEnabled}
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            if (isAllowed) {
                              onToolToggle(serverName, tool.name, !isToolEnabled);
                            }
                          }}
                          disabled={!isEnabled}
                          className={`
                          px-2 py-1 rounded border transition-all cursor-pointer
                          ${isToolEnabled && isEnabled ? "border-border bg-muted hover:bg-secondary hover:border-border" : "border-border bg-transparent text-muted-foreground"}
                          ${isEnabled ? "" : "cursor-not-allowed"}
                        `}
                          style={{
                            fontSize: "10px",
                          }}
                        >
                          {tool.name}
                        </button>
                        <CompactTooltipBaseUi id={id}>{tooltipText}</CompactTooltipBaseUi>
                      </span>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <SymbolIcon name="lock" className="w-3.5 h-3.5" />
              Blocked by organization policy
            </div>
          );
          return (
            <CustomizationItemRow
              key={serverName}
              name={serverName}
              disabled={!isEnabled && isAllowed}
              adminDisabled={!isAllowed}
              disabledReason={isAllowed ? undefined : "Blocked by organization policy"}
              toggleTooltip={isAllowed ? undefined : "Blocked by organization policy"}
              badge={
                <div className="flex gap-1 items-center">
                  {item.spec?.pluginName && <PluginNameBadge pluginName={item.spec.pluginName} />}
                  {renderMcpStatusDot(
                    isAllowed ? item.status : cortexPb.McpServerStatus.DISABLED_BY_ADMIN
                  )}
                  {item.authUrl && isAllowed && (
                    <button
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        onAuthorize?.(item.authUrl);
                        setPendingAuthServers((prev) => {
                          prev = new Set(prev);
                          prev.add(serverName);
                          return prev;
                        });
                      }}
                      className="flex items-center gap-1.5 text-sm px-2 py-1 rounded border bg-muted hover:bg-secondary hover:border-border transition-all cursor-pointer"
                    >
                      <SymbolIcon name="open_in_new" className="w-3 h-3" />
                      Authenticate
                    </button>
                  )}
                  {item.hasAuthToken && isAllowed && (
                    <button
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        if (window.confirm("Sign out of this server?")) {
                          onDisconnect?.(serverName);
                        }
                      }}
                      className="flex items-center gap-1.5 text-sm px-2 py-1 rounded border bg-muted hover:bg-secondary hover:border-border transition-all cursor-pointer"
                    >
                      Sign out
                    </button>
                  )}
                </div>
              }
              isLast={isLast}
              onDelete={onDelete ? () => onDelete(serverName) : undefined}
              deleteTitle="Delete server"
              onToggle={
                onToggle
                  ? () => {
                      if (isAllowed) {
                        onToggle(serverName, !isEnabled);
                      }
                    }
                  : undefined
              }
              toggleChecked={isAllowed ? isEnabled : false}
              toggleDisabled={!isAllowed}
              expandableContent={expandableContent}
            />
          );
        })}
      </div>
    );
  };
  useMcpConfigFile = ({ configDir: configDir }) => {
    var mcpConfigFileUri = React.useMemo(() => {
        if (configDir) return joinPath(configDir, "mcp_config.json").toString();
      }, [configDir]),
      electronNativeFeature = useFeatureManager().get("electronNativeFeature"),
      { readFile: readFile, writeFile: writeFile } = useAgentServiceContext(),
      readMcpConfig = React.useCallback(
        async (uri, defaultIfMissing = false) => {
          try {
            let file = await readFile({
              uri: uri,
            });
            if (file?.content?.length > 0) {
              let text = new TextDecoder().decode(file.content);
              if (text.trim()) return JSON.parse(text);
            }
            return defaultIfMissing
              ? {
                  mcpServers: {},
                }
              : null;
          } catch {
            undefined;
            return defaultIfMissing
              ? {
                  mcpServers: {},
                }
              : null;
          }
        },
        [readFile]
      ),
      writeMcpConfig = React.useCallback(
        async (uri, config) => {
          let jsonString = JSON.stringify(config, null, 2),
            content = new TextEncoder().encode(jsonString);
          try {
            await writeFile({
              uri: uri,
              content: content,
              overwrite: true,
            });
            return null;
          } catch (error) {
            undefined;
            return `Failed to write MCP config: ${error.message || "Unknown error"}`;
          }
        },
        [writeFile]
      ),
      openConfigFile = React.useCallback(async () => {
        if (!mcpConfigFileUri) return "Could not determine MCP config file path";
        if (!electronNativeFeature?.revealInFilePicker)
          return "No method available to open MCP config file";
        try {
          await electronNativeFeature.revealInFilePicker(mcpConfigFileUri);
          return null;
        } catch {
          undefined;
          return "Failed to open MCP config file";
        }
      }, [mcpConfigFileUri, electronNativeFeature]);
    return {
      mcpConfigFileUri: mcpConfigFileUri,
      readMcpConfig: readMcpConfig,
      writeMcpConfig: writeMcpConfig,
      openConfigFile: electronNativeFeature?.revealInFilePicker ? openConfigFile : undefined,
    };
  };
  useMcpOAuthHandlers = ({ onRefresh: onRefresh, onError: onError }) => {
    var recordError = useRecordError(),
      {
        completeMcpOAuth: completeMcpOAuth,
        disconnectMcpOAuth: disconnectMcpOAuth,
        startMcpOAuthSignIn: startMcpOAuthSignIn,
      } = useAgentServiceContext(),
      handleStartSignIn = useFeatureManager(),
      runtimeEnvironment = handleStartSignIn.runtimeEnvironment,
      enabled = handleStartSignIn.get("mcpOAuthRedirect")?.enabled ?? false,
      { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers();
    handleStartSignIn = React.useCallback(
      async (serverName, authUrl, options = {}) => {
        if (
          !options.paste &&
          enabled &&
          startMcpOAuthSignIn !== undefined &&
          getOAuthFlowMode(runtimeEnvironment) === 1
        )
          try {
            let signInResult = await startMcpOAuthSignIn({
              serverName: serverName,
              mode: 1,
            });
            openUrlInSystemBrowser(signInResult.authUrl);
            return signInResult.mode === 1 ? 1 : 2;
          } catch (error) {
            undefined;
            recordError(uiErrorIds.MCP_SERVER_AUTH_FAILED, error);
          }
        openUrlInSystemBrowser(authUrl);
        return 2;
      },
      [startMcpOAuthSignIn, runtimeEnvironment, enabled, openUrlInSystemBrowser, recordError]
    );
    var handleSubmitAuthCode = React.useCallback(
        async (serverName, authCode) => {
          try {
            await completeMcpOAuth(serverName, authCode);
          } catch (error) {
            recordError(uiErrorIds.MCP_SERVER_AUTH_FAILED, error);
            let errorMessage = formatErrorMessage(error);
            onError(`Error submitting auth code: ${errorMessage}`);
            return false;
          }
          try {
            await onRefresh(false, serverName);
          } catch {}
          return true;
        },
        [completeMcpOAuth, onRefresh, onError, recordError]
      ),
      handleDisconnect = React.useCallback(
        async (serverName, t) => {
          try {
            await disconnectMcpOAuth(serverName, t);
            try {
              await onRefresh(false, serverName);
            } catch {}
          } catch (error) {
            recordError(uiErrorIds.MCP_SERVER_DISCONNECT_FAILED, error);
            let errorMessage = formatErrorMessage(error);
            onError(`Error disconnecting MCP server: ${errorMessage}`);
          }
        },
        [disconnectMcpOAuth, onRefresh, onError, recordError]
      );
    return {
      handleAuthorize: openUrlInSystemBrowser,
      handleStartSignIn: handleStartSignIn,
      handleSubmitAuthCode: handleSubmitAuthCode,
      handleDisconnect: handleDisconnect,
    };
  };
  useMcpServerActions = ({ mcpConfig: mcpConfig, mcpTemplates = [], onRefresh: onRefresh }) => {
    var recordError = useRecordError(),
      { toggleMcpServer: toggleMcpServer } = useAgentServiceContext(),
      mcpConfigFileUri = mcpConfig.mcpConfigFileUri,
      readMcpConfig = mcpConfig.readMcpConfig,
      writeMcpConfig = mcpConfig.writeMcpConfig,
      [installError, setInstallError] = React.useState(null),
      [installingMcpId, setInstallingMcpId] = React.useState(null),
      [operationError, onError] = React.useState(null),
      [configModalState, setConfigModalState] = React.useState(null),
      finishInstall = React.useCallback((errorMessage) => {
        setInstallError(errorMessage);
        setInstallingMcpId(null);
      }, []),
      substituteVariables = (templateStr, variables) => {
        var result = templateStr;
        Object.keys(variables).forEach((item) => {
          result = result.replace(new RegExp(item, "g"), variables[item] || "");
        });
        return result;
      },
      buildServerConfig = React.useCallback((commandSpec, variables = {}) => {
        var serverConfig = {};
        if (commandSpec.template?.command) {
          serverConfig.command = substituteVariables(commandSpec.template.command, variables);
        }
        if (commandSpec.template?.args && commandSpec.template.args.length > 0) {
          serverConfig.args = commandSpec.template.args.map((arg) =>
            typeof arg === "string" ? substituteVariables(arg, variables) : arg
          );
        }
        if (commandSpec.template?.env && Object.keys(commandSpec.template.env).length > 0) {
          let env = {};
          Object.keys(commandSpec.template.env).forEach((item) => {
            var envValue = commandSpec.template?.env?.[item];
            if (typeof envValue === "string") {
              env[item] = substituteVariables(envValue, variables);
            }
          });
          serverConfig.env = env;
        }
        return serverConfig;
      }, []),
      saveServerToConfig = React.useCallback(
        async (serverId, serverConfig) => {
          if (!mcpConfigFileUri)
            return "Could not determine MCP config file path. Please check your home directory settings.";
          try {
            let mcpConfig = await readMcpConfig(mcpConfigFileUri, true);
            if (!mcpConfig.mcpServers) {
              mcpConfig.mcpServers = {};
            }
            mcpConfig.mcpServers[serverId] = serverConfig;
            let writeError = await writeMcpConfig(mcpConfigFileUri, mcpConfig);
            return writeError ? writeError : null;
          } catch (error) {
            undefined;
            recordError(uiErrorIds.MCP_SERVER_INSTALL_FAILED, error);
            return `Error installing MCP server: ${formatErrorMessage(error)}`;
          }
        },
        [mcpConfigFileUri, readMcpConfig, writeMcpConfig, recordError]
      ),
      refreshAfterInstall = React.useCallback(
        async (serverId) => {
          try {
            await onRefresh(false, serverId);
            return null;
          } catch (error) {
            undefined;
            recordError(uiErrorIds.MCP_SERVER_INSTALL_FAILED, error);
            return `Added MCP server "${serverId}", but it failed to start: ${formatErrorMessage(error)}`;
          }
        },
        [onRefresh, recordError]
      );
    mcpConfig = React.useCallback(
      async (mcpId) => {
        setInstallError(null);
        setInstallingMcpId(mcpId);
        let template2 = mcpTemplates.find((item) => item.id === mcpId);
        if (template2) {
          if (template2.configuration.case === "remote") {
            let template = template2.configuration.value.template;
            if (template) {
              var P = await saveServerToConfig(
                mcpId,
                toJson(CascadePluginRemoteConfigTemplateSchema, template)
              );
              if (P) {
                finishInstall(P);
              } else {
                finishInstall(await refreshAfterInstall(mcpId));
              }
            } else finishInstall(`MCP server "${mcpId}" does not have a remote configuration.`);
          } else if (template2.configuration.case !== "local")
            finishInstall(`MCP server "${mcpId}" does not have a supported configuration.`);
          else {
            var commands = template2.configuration.value.commands;
            if (commands && Object.keys(commands).length !== 0) {
              P = ["npx", "uvx", "docker"];
              var commandKey = Object.keys(commands)[0];
              for (let preferredKey of P)
                if (commands[preferredKey]) {
                  commandKey = preferredKey;
                  break;
                }
              var command = commands[commandKey];
              if (command) {
                if ((command.variables || []).length > 0) {
                  setConfigModalState({
                    template: template2,
                    command: command,
                  });
                  setInstallingMcpId(null);
                } else {
                  var serverConfig = buildServerConfig(command),
                    saveError = await saveServerToConfig(mcpId, serverConfig);
                  if (saveError) {
                    finishInstall(saveError);
                  } else {
                    finishInstall(await refreshAfterInstall(mcpId));
                  }
                }
              } else finishInstall(`No installation command found for MCP server "${mcpId}".`);
            } else finishInstall(`MCP server "${mcpId}" does not have any installation commands.`);
          }
        } else finishInstall(`MCP server "${mcpId}" not found in the store.`);
      },
      [mcpTemplates, buildServerConfig, saveServerToConfig, refreshAfterInstall, finishInstall]
    );
    var handleToggle = React.useCallback(
        async (serverName, enabled) => {
          try {
            await toggleMcpServer({
              serverName: serverName,
              enabled: enabled,
            });
          } catch (error) {
            recordError(uiErrorIds.MCP_SERVER_TOGGLE_FAILED, error);
            let errorMessage = formatErrorMessage(error);
            onError(`Error toggling MCP server: ${errorMessage}`);
          }
        },
        [toggleMcpServer, recordError]
      ),
      handleDelete = React.useCallback(
        async (serverName) => {
          if (mcpConfigFileUri)
            try {
              let mcpConfig = await readMcpConfig(mcpConfigFileUri);
              if (mcpConfig) {
                if (mcpConfig.mcpServers?.[serverName]) {
                  delete mcpConfig.mcpServers[serverName];
                  var writeError = await writeMcpConfig(mcpConfigFileUri, mcpConfig);
                  if (writeError) {
                    recordError(uiErrorIds.MCP_SERVER_DELETE_FAILED, Error(writeError));
                    onError(writeError);
                  } else
                    try {
                      await onRefresh(false, serverName);
                    } catch {}
                } else onError(`Server "${serverName}" not found in config`);
              } else onError("Could not read MCP config file");
            } catch (error) {
              recordError(uiErrorIds.MCP_SERVER_DELETE_FAILED, error);
              let errorMessage = formatErrorMessage(error);
              onError(`Error deleting MCP server: ${errorMessage}`);
            }
          else onError("Could not determine MCP config file path");
        },
        [mcpConfigFileUri, onRefresh, readMcpConfig, writeMcpConfig, recordError]
      ),
      handleRestart = React.useCallback(
        async (serverName) => {
          onError(null);
          try {
            await onRefresh(false, serverName);
          } catch (error) {
            recordError(uiErrorIds.MCP_SERVER_RESTART_FAILED, error);
            let errorMessage = formatErrorMessage(error);
            onError(`Error restarting MCP server: ${errorMessage}`);
          }
        },
        [onRefresh, recordError]
      ),
      handleToolToggle = React.useCallback(
        async (serverName, toolName, enabled) => {
          if (mcpConfigFileUri)
            try {
              let mcpConfig = await readMcpConfig(mcpConfigFileUri);
              if (mcpConfig) {
                if (mcpConfig.mcpServers?.[serverName]) {
                  var serverConfig = mcpConfig.mcpServers[serverName],
                    disabledTools = serverConfig.disabledTools || [];
                  if (enabled) {
                    disabledTools = disabledTools.filter((item) => item !== toolName);
                  } else {
                    if (!disabledTools.includes(toolName)) {
                      disabledTools.push(toolName);
                    }
                  }
                  if (disabledTools.length > 0) {
                    serverConfig.disabledTools = disabledTools;
                  } else {
                    delete serverConfig.disabledTools;
                  }
                  var writeError = await writeMcpConfig(mcpConfigFileUri, mcpConfig);
                  if (writeError) {
                    recordError(uiErrorIds.MCP_SERVER_TOOL_TOGGLE_FAILED, Error(writeError));
                    onError(writeError);
                  } else {
                    await onRefresh(true, serverName);
                  }
                } else onError(`Server "${serverName}" not found in config`);
              } else onError("Could not read MCP config file");
            } catch (error) {
              recordError(uiErrorIds.MCP_SERVER_TOOL_TOGGLE_FAILED, error);
              let errorMessage = formatErrorMessage(error);
              onError(`Error toggling tool: ${errorMessage}`);
            }
          else onError("Could not determine MCP config file path");
        },
        [mcpConfigFileUri, onRefresh, readMcpConfig, writeMcpConfig, recordError]
      ),
      handleConfigSave = React.useCallback(
        async (variableValues) => {
          if (configModalState) {
            var command = configModalState.command,
              id = configModalState.template.id;
            setInstallingMcpId(id);
            var serverConfig = buildServerConfig(command, variableValues),
              writeError = await saveServerToConfig(id, serverConfig);
            if (writeError) setInstallError(writeError);
            else {
              var startError = await refreshAfterInstall(id);
              if (startError) {
                setInstallError(startError);
              }
            }
            setInstallingMcpId(null);
            setConfigModalState(null);
          }
        },
        [configModalState, refreshAfterInstall, buildServerConfig, saveServerToConfig]
      ),
      {
        handleAuthorize: handleAuthorize,
        handleStartSignIn: handleStartSignIn,
        handleSubmitAuthCode: handleSubmitAuthCode,
        handleDisconnect: handleDisconnect,
      } = useMcpOAuthHandlers({
        onRefresh: onRefresh,
        onError: onError,
      });
    return {
      installError: installError,
      setInstallError: setInstallError,
      installingMcpId: installingMcpId,
      operationError: operationError,
      setOperationError: onError,
      configModalState: configModalState,
      setConfigModalState: setConfigModalState,
      handleInstall: mcpConfig,
      handleToggle: handleToggle,
      handleDelete: handleDelete,
      handleRestart: handleRestart,
      handleToolToggle: handleToolToggle,
      handleConfigSave: handleConfigSave,
      handleAuthorize: handleAuthorize,
      handleStartSignIn: handleStartSignIn,
      handleSubmitAuthCode: handleSubmitAuthCode,
      handleDisconnect: handleDisconnect,
    };
  };
  EMPTY_MCP_SERVER_STATES = [];
  InstalledMcpServersSection = ({ configDir: configDir, onAddMcpClick: onAddMcpClick }) => {
    var mcpConfig = useMcpConfigFile({
        configDir: configDir,
      }),
      { states: states, isInitialized: isInitialized, refresh: refresh } = useMcpServerStates(),
      [disabled, setDisabled] = React.useState(false),
      [expandedServers, handleExpandedChange] = React.useState(new Set()),
      {
        operationError: operationError,
        setOperationError: setOperationError,
        handleToggle: handleToggle,
        handleDelete: handleDelete,
        handleToolToggle: handleToolToggle,
        handleAuthorize: handleAuthorize,
        handleSubmitAuthCode: handleSubmitAuthCode,
        handleDisconnect: handleDisconnect,
      } = useMcpServerActions({
        mcpConfig: mcpConfig,
        onRefresh: refresh,
      }),
      {
        adminControlsApplicable: adminControlsApplicable,
        mcpDisabled: mcpDisabled,
        adminControls: adminControls,
      } = useAdminSettingsPolicy(),
      isMcpDisabledByAdmin = adminControlsApplicable && mcpDisabled;
    configDir = React.useMemo(
      () =>
        extractMcpAllowlistIds(
          adminControlsApplicable && !isMcpDisabledByAdmin
            ? adminControls?.mcpControls?.mcpAllowlist
            : undefined
        ),
      [adminControlsApplicable, isMcpDisabledByAdmin, adminControls]
    );
    var handleClick = React.useCallback(async () => {
        setOperationError(null);
        setDisabled(true);
        try {
          await refresh();
        } catch (error) {
          undefined;
          setOperationError(`Error refreshing MCP servers: ${formatErrorMessage(error)}`);
        } finally {
          setDisabled(false);
        }
      }, [refresh, setOperationError]),
      handleClick2 = async () => {
        let errorMessage = await mcpConfig.openConfigFile?.();
        if (errorMessage) {
          setOperationError(errorMessage);
        }
      };
    return isMcpDisabledByAdmin ? (
      <SettingsSection title="MCP Servers">
        <SettingsCard>
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <div className="p-3 rounded-full bg-muted">
              <SymbolIcon name="lock" className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="font-medium">MCP Servers Disabled</div>
              <div className="text-muted-foreground text-center max-w-xs">
                Your administrator has disabled MCP servers for this workspace.
              </div>
            </div>
          </div>
        </SettingsCard>
      </SettingsSection>
    ) : (
      <SettingsSection
        title="Installed MCP Servers"
        headerRight={
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClick}
              disabled={disabled}
              title="Refresh MCP servers"
              aria-label="Refresh MCP servers"
            >
              {disabled ? <LoadingSpinner size={14} /> : <SymbolIcon name="cached" size={14} />}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              data-testid="add-mcp-button"
              onClick={onAddMcpClick}
              className="flex items-center gap-1 whitespace-nowrap"
            >
              Add MCP
              <SymbolIcon name="add" size={14} />
            </Button>
            {mcpConfig.openConfigFile && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleClick2}
                className="whitespace-nowrap"
              >
                Open MCP Config
              </Button>
            )}
          </div>
        }
      >
        {operationError && (
          <div className="mb-2">
            <DismissibleErrorBanner
              title="MCP Configuration Error:"
              message={operationError}
              onDismiss={() => {
                setOperationError(null);
              }}
            />
          </div>
        )}
        {!isInitialized && (
          <SettingsCard>
            <SettingsCardContent>
              <div className="flex items-center justify-center py-8 gap-2 text-muted-foreground">
                <LoadingSpinner size={16} />
                <span>Loading MCP servers...</span>
              </div>
            </SettingsCardContent>
          </SettingsCard>
        )}
        {isInitialized && states.length === 0 && (
          <SettingsCard>
            <SettingsCardContent>
              <div className="flex flex-col items-center justify-center py-8 gap-1 text-center">
                <div className="font-medium">No MCP servers installed</div>
                <div className="text-muted-foreground max-w-sm">
                  {mcpConfig.openConfigFile
                    ? "Use Add MCP to browse the store, or add a custom server via the MCP config."
                    : "Use Add MCP to browse the store."}
                </div>
              </div>
            </SettingsCardContent>
          </SettingsCard>
        )}
        {isInitialized && states.length > 0 && (
          <InstalledMcpServerList
            mcpStates={states}
            expandedServers={expandedServers}
            onExpandedChange={handleExpandedChange}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onToolToggle={handleToolToggle}
            onAuthorize={handleAuthorize}
            onSubmitAuthCode={handleSubmitAuthCode}
            onDisconnect={handleDisconnect}
            allowedServerNames={configDir}
          />
        )}
        {configDir && (
          <div className="mt-4">
            <SettingsCard>
              <SettingsCardContent>
                <div className="flex flex-col gap-3">
                  <div className="font-medium text-foreground flex items-center gap-1.5">
                    <SymbolIcon name="lock" size={14} />
                    {" Organization MCP Allowlist (Read-Only)"}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {"These MCP allowlist rules are enforced by your organization's administrator."}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {configDir.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-sm font-mono rounded-md bg-muted text-foreground border border-border/50 flex items-center gap-1.5"
                      >
                        <SymbolIcon name="check_circle" size={12} className="text-green-500" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </SettingsCardContent>
            </SettingsCard>
          </div>
        )}
      </SettingsSection>
    );
  };
  HOOK_EVENT_TYPES = ["PreToolUse", "PostToolUse", "PreInvocation", "PostInvocation", "Stop"];
  HOOK_EVENT_LABELS = {
    PreToolUse: "Pre Tool Use",
    PostToolUse: "Post Tool Use",
    PreInvocation: "Pre Invocation",
    PostInvocation: "Post Invocation",
    Stop: "Stop",
  };
  HOOK_MATCHER_PRESETS = [
    {
      value: "*",
      label: "All tools (*)",
      description: "Hook will trigger if any tool is executed.",
    },
    {
      value: "run_command",
      label: "run_command",
      description: "Hook will only trigger if the tool name matches run_command.",
    },
    {
      value: "run_command|view_file",
      label: "run_command or view_file",
      description: "Hook will only trigger if the tool name matches run_command or view_file.",
    },
    {
      value: "browser_.*",
      label: "Browser tools (browser_.*)",
      description: "Hook will only trigger if the tool name starts with browser_.",
    },
  ];
  HOOK_EVENT_DESCRIPTIONS = {
    PreToolUse: "Fires before a tool step executes.",
    PostToolUse: "Fires after a tool step completes.",
    PreInvocation: "Fires before the model is called.",
    PostInvocation: "Fires after tool calls finish.",
    Stop: "Fires when the execution loop terminates.",
  };
  AgentHooksConfigEditor = ({ geminiDir: geminiDir }) => {
    var [hooksConfig, setHooksConfig] = React.useState({}),
      [value, setValue] = React.useState(""),
      [isAddingHook, setIsAddingHook] = React.useState(false),
      [disabled, setDisabled] = React.useState(false),
      [errorMessage, setErrorMessage] = React.useState(null),
      [isLoading, setIsLoading] = React.useState(false),
      { readFile: readFile, writeFile: writeFile } = useAgentServiceContext(),
      ref = React.useRef(0),
      getNextId = React.useCallback(() => ref.current++, []),
      uri = React.useMemo(() => {
        if (geminiDir) return joinPath(geminiDir, "hooks.json").toString();
      }, [geminiDir]),
      loadHooksConfig = React.useCallback(async () => {
        if (uri) {
          setIsLoading(true);
          setErrorMessage(null);
          try {
            let file = await readFile({
                uri: uri,
              }),
              jsonText = new TextDecoder("utf-8").decode(file.content),
              validatedJson = parseValidatedJson(jsonText, isValidHooksConfig);
            setHooksConfig(
              validatedJson.success ? hydrateHooksConfigIds(validatedJson.data, getNextId) : {}
            );
          } catch (error) {
            let errorText = String(error).toLowerCase();
            if (errorText.includes("not found") || errorText.includes("no such file")) {
              setHooksConfig({});
            } else {
              setErrorMessage("Failed to load hooks.json: " + error);
              console.error("Failed to read hooks.json:", error);
            }
          } finally {
            setIsLoading(false);
          }
        }
      }, [uri, readFile, getNextId]);
    React.useEffect(() => {
      loadHooksConfig();
    }, [loadHooksConfig]);
    var handleClick = React.useCallback(async () => {
        if (uri) {
          setDisabled(true);
          setErrorMessage(null);
          try {
            let jsonString = JSON.stringify(stripHooksConfigIds(hooksConfig), null, 2),
              content = new TextEncoder().encode(jsonString);
            await writeFile({
              uri: uri,
              content: content,
              overwrite: true,
            });
            await loadHooksConfig();
            alert("Configuration saved successfully!");
          } catch (error) {
            undefined;
            setErrorMessage("Failed to save hooks.json: " + error);
            console.error("Failed to write hooks.json:", error);
          } finally {
            setDisabled(false);
          }
        }
      }, [uri, writeFile, loadHooksConfig, hooksConfig]),
      toggleEnabled = (hookName) => {
        setHooksConfig((prev) => {
          var hookSpec = prev[hookName];
          return {
            ...prev,
            [hookName]: {
              ...hookSpec,
              enabled: hookSpec.enabled === false,
            },
          };
        });
      },
      handleClick2 = () => {
        if (value.trim()) {
          if (hooksConfig[value]) {
            alert("Hook with this name already exists");
          } else {
            setHooksConfig((prev) => ({
              ...prev,
              [value]: {
                enabled: true,
              },
            }));
            setValue("");
            setIsAddingHook(false);
          }
        }
      },
      deleteHook = (hookName) => {
        if (window.confirm(`Are you sure you want to delete the hook "${hookName}"?`)) {
          setHooksConfig((prev) => {
            prev = {
              ...prev,
            };
            delete prev[hookName];
            return prev;
          });
        }
      },
      updateMatcher = (hookName, eventName, handlerIndex, matcher) => {
        setHooksConfig((prev) => {
          var hookSpec = {
              ...prev[hookName],
            },
            handlers = [...hookSpec[eventName]];
          handlers[handlerIndex] = {
            ...handlers[handlerIndex],
            matcher: matcher,
          };
          hookSpec[eventName] = handlers;
          return {
            ...prev,
            [hookName]: hookSpec,
          };
        });
      },
      addEventHandler = (hookName, eventName, handler) => {
        setHooksConfig((prev) => {
          var hookSpec = {
            ...prev[hookName],
          };
          hookSpec[eventName] = [
            ...(hookSpec[eventName] || []),
            assignHookHandlerIds(handler, getNextId),
          ];
          return {
            ...prev,
            [hookName]: hookSpec,
          };
        });
      },
      addHookToHandler = (hookName, eventName, handlerIndex) => {
        setHooksConfig((prev) => {
          var hookSpec = {
              ...prev[hookName],
            },
            handlers = [...hookSpec[eventName]],
            hooks = [
              ...handlers[handlerIndex].hooks,
              {
                type: "command",
                command: "",
                timeout: 30,
                id: getNextId(),
              },
            ];
          handlers[handlerIndex] = {
            ...handlers[handlerIndex],
            hooks: hooks,
          };
          hookSpec[eventName] = handlers;
          return {
            ...prev,
            [hookName]: hookSpec,
          };
        });
      },
      deleteHandler = (hookName, eventName, handlerIndex) => {
        if (window.confirm("Are you sure you want to delete this handler?")) {
          setHooksConfig((prev) => {
            var hookSpec = {
                ...prev[hookName],
              },
              handlers = [...hookSpec[eventName]];
            handlers.splice(handlerIndex, 1);
            if (handlers.length === 0) {
              delete hookSpec[eventName];
            } else {
              hookSpec[eventName] = handlers;
            }
            return {
              ...prev,
              [hookName]: hookSpec,
            };
          });
        }
      },
      updateHookObject = (hookName, eventName, handlerIndex, hookIndex, hookObject) => {
        setHooksConfig((prev) => {
          var hookSpec = {
              ...prev[hookName],
            },
            handlers = [...hookSpec[eventName]],
            hooks = [...handlers[handlerIndex].hooks];
          hooks[hookIndex] = {
            ...hookObject,
            id: hooks[hookIndex].id,
          };
          handlers[handlerIndex] = {
            ...handlers[handlerIndex],
            hooks: hooks,
          };
          hookSpec[eventName] = handlers;
          return {
            ...prev,
            [hookName]: hookSpec,
          };
        });
      },
      deleteHookCard = (hookName, eventName, handlerIndex, hookIndex) => {
        if (window.confirm("Are you sure you want to delete this hook card?")) {
          setHooksConfig((prev) => {
            var hookSpec = {
                ...prev[hookName],
              },
              handlers = [...hookSpec[eventName]],
              hooks = [...handlers[handlerIndex].hooks];
            hooks.splice(hookIndex, 1);
            handlers[handlerIndex] = {
              ...handlers[handlerIndex],
              hooks: hooks,
            };
            hookSpec[eventName] = handlers;
            return {
              ...prev,
              [hookName]: hookSpec,
            };
          });
        }
      };
    return isLoading ? (
      <div className="flex items-center justify-center py-4 gap-2">
        <LoadingSpinner className="w-4 h-4 text-muted-foreground" />
        <span className="text-muted-foreground">Loading hooks...</span>
      </div>
    ) : (
      <div className="p-8 font-sans text-left text-foreground min-h-screen">
        {errorMessage && (
          <div className="border border-red-500/20 rounded p-4 bg-red-500/5 text-red-500 mb-4">
            {errorMessage}
          </div>
        )}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-foreground">Agent Hooks Configuration</h2>
          {!isAddingHook && (
            <Button
              variant="secondary"
              size="xs"
              onClick={() => {
                setIsAddingHook(true);
              }}
            >
              + Add Hook
            </Button>
          )}
        </div>
        {isAddingHook && (
          <div className="mb-6 border border-dashed border-border p-4 rounded-lg flex gap-3 items-center">
            <input
              type="text"
              placeholder="New hook name"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              className="p-2.5 border rounded-md flex-grow focus:outline-none focus:ring-1 focus:ring-primary bg-muted text-foreground"
            />
            <Button variant="primary" size="sm" onClick={handleClick2}>
              Add
            </Button>
            <Button
              variant="muted"
              size="sm"
              onClick={() => {
                setIsAddingHook(false);
                setValue("");
              }}
            >
              Cancel
            </Button>
          </div>
        )}
        <div className="flex flex-col gap-6">
          {Object.entries(hooksConfig).map(([hookName, hookSpec]) => (
            <HookConfigCard
              key={hookName}
              hookName={hookName}
              hookSpec={hookSpec}
              toggleEnabled={toggleEnabled}
              deleteHook={deleteHook}
              updateMatcher={updateMatcher}
              addEventHandler={addEventHandler}
              addHookToHandler={addHookToHandler}
              deleteHandler={deleteHandler}
              updateHookObject={updateHookObject}
              deleteHookCard={deleteHookCard}
            />
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <Button variant="primary" size="xs" onClick={handleClick} disabled={disabled}>
            {disabled ? "Saving..." : "Save Configuration"}
          </Button>
        </div>
      </div>
    );
  };
  McpConfigModal = ({
    template: template,
    command: command,
    title: title,
    description: description,
    variables: variables,
    initialValues: initialValues,
    confirmLabel = "Install",
    disableUntilChanged = false,
    isOpen: isOpen,
    onClose: onClose,
    onSave: onSave,
  }) => {
    var recordError = useRecordError(),
      resolvedVariables = React.useMemo(
        () =>
          variables
            ? variables
            : (command?.variables || []).map((item) => ({
                name: item.name,
                title: item.title,
                description: item.description,
                link: item.link,
              })),
        [variables, command?.variables]
      );
    template = title || (template ? `Configure ${template.title}` : "Configure MCP Server");
    description =
      description || "Enter the required configuration values to install this MCP server.";
    var [values, setValues] = React.useState(() => {
        var initValues = {
          ...initialValues,
        };
        resolvedVariables.forEach((item) => {
          if (initValues[item.name] === undefined) {
            initValues[item.name] = "";
          }
        });
        return initValues;
      }),
      [disabled, setDisabled] = React.useState(false),
      [errorMessage, setErrorMessage] = React.useState(null),
      isUnchanged = resolvedVariables.every(
        (item) => (values[item.name] ?? "") === (initialValues?.[item.name] ?? "")
      ),
      handleValueChange = React.useCallback(
        (variableName, value) => {
          setValues((prev) => ({
            ...prev,
            [variableName]: value,
          }));
          if (errorMessage) {
            setErrorMessage(null);
          }
        },
        [errorMessage]
      );
    title = React.useCallback(async () => {
      if (!disableUntilChanged || !isUnchanged) {
        var missingVariables = resolvedVariables.filter((item) => !values[item.name]?.trim());
        if (missingVariables.length > 0)
          setErrorMessage(
            `Please fill in all required fields: ${missingVariables.map((item) => item.title).join(", ")}`
          );
        else {
          setDisabled(true);
          setErrorMessage(null);
          try {
            await onSave(values);
            onClose();
          } catch (error) {
            recordError(uiErrorIds.MCP_SERVER_CONFIG_SAVE_FAILED, error);
            let formattedError = formatErrorMessage(error);
            setErrorMessage(`Failed to save configuration: ${formattedError}`);
            setDisabled(false);
          }
        }
      }
    }, [resolvedVariables, values, disableUntilChanged, isUnchanged, onSave, onClose, recordError]);
    var handleClose = React.useCallback(() => {
      if (!disabled) {
        onClose();
      }
    }, [disabled, onClose]);
    return isOpen ? (
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        onSubmit={title}
        title={template}
        className="max-w-[640px] rounded-xl bg-background"
        innerContentClassName="px-1 -mx-1"
      >
        <div className="flex flex-col gap-4" data-testid="mcp-config-modal">
          <div className="text-secondary-foreground text-sm select-none">{description}</div>
          {errorMessage && (
            <div className="text-sm text-red-500 bg-red-500/10 p-2 rounded">{errorMessage}</div>
          )}
          <div className="flex flex-col gap-3 max-h-96 overflow-y-auto p-1.5 -my-1.5">
            {resolvedVariables.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-1"
                data-testid="mcp-config-variable"
                data-variable-name={item.name}
              >
                <div className="flex items-center gap-1">
                  <label
                    htmlFor={`mcp-var-${item.name}`}
                    className="text-sm font-semibold text-foreground"
                  >
                    {item.title}
                  </label>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:opacity-80 transition-all"
                      title="Learn more"
                    >
                      <SymbolIcon name="open_in_new" className="w-3 h-3" />
                    </a>
                  )}
                </div>
                {item.description && (
                  <span className="text-sm text-muted-foreground">{item.description}</span>
                )}
                <input
                  id={`mcp-var-${item.name}`}
                  type="text"
                  data-testid="mcp-config-variable-input"
                  value={values[item.name] || ""}
                  placeholder={item.title}
                  onChange={(event) => handleValueChange(item.name, event.currentTarget.value)}
                  disabled={disabled}
                  className="w-full rounded-lg border border-border bg-transparent px-2.5 h-8 text-foreground placeholder:text-placeholder focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50"
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-3 mt-4">
            <Button size="md" variant="muted" onClick={handleClose} disabled={disabled}>
              Cancel
            </Button>
            <Button
              size="md"
              variant="primary"
              onClick={title}
              disabled={disabled || (disableUntilChanged && isUnchanged)}
              data-testid="mcp-config-confirm"
              className="flex items-center gap-1"
            >
              {disabled ? (
                <>
                  <LoadingSpinner className="w-3 h-3" />
                  {confirmLabel === "Enable"
                    ? "Enabling..."
                    : confirmLabel === "Install"
                      ? "Installing..."
                      : "Saving..."}
                </>
              ) : (
                confirmLabel
              )}
            </Button>
          </div>
        </div>
      </Modal>
    ) : null;
  };
  normalizeGoLinkUrl = (url) => (url.startsWith("go/") ? `http://${url}` : url);
  McpTemplateList = ({
    mcpTemplates: mcpTemplates,
    installedMcpIds: installedMcpIds,
    installingMcpId: installingMcpId,
    onInstall: onInstall,
  }) =>
    mcpTemplates.length === 0 ? null : (
      <div className="border border-border rounded divide-y divide-border">
        {mcpTemplates.map((item) => {
          var isInstalled = installedMcpIds.has(item.id);
          return (
            <div key={item.id} className="p-4 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center">
                  {item.link ? (
                    <a
                      href={normalizeGoLinkUrl(item.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-medium truncate hover:underline inline-flex items-center"
                    >
                      {item.title}
                      {(item.trustLevel === "official" || item.trustLevel === "verified") && (
                        <span className="text-sm text-muted-foreground ml-1">by Google</span>
                      )}
                      <SymbolIcon
                        name="open_in_new"
                        className="w-3 h-3 ml-1 hidden group-hover:inline opacity-60"
                      />
                    </a>
                  ) : (
                    <span className="font-medium truncate inline-flex items-center">
                      {item.title}
                      {(item.trustLevel === "official" || item.trustLevel === "verified") && (
                        <span className="text-sm text-muted-foreground ml-1">by Google</span>
                      )}
                    </span>
                  )}
                </div>
                <div className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {item.description}
                </div>
              </div>
              <div className="flex-shrink-0">
                {isInstalled ? (
                  <button
                    className="flex items-center gap-1 px-2 py-1 text-sm border border-current rounded disabled:opacity-50 text-muted-foreground cursor-not-allowed"
                    disabled
                  >
                    Installed
                  </button>
                ) : installingMcpId === item.id ? (
                  <button
                    className="flex items-center gap-1 px-2 py-1 text-sm bg-blue-500/50 text-white rounded cursor-not-allowed"
                    disabled
                  >
                    <LoadingSpinner className="w-3 h-3" />
                    Installing
                  </button>
                ) : (
                  <button
                    className="flex items-center gap-1 px-2 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => {
                      onInstall?.(item.id);
                    }}
                    disabled={installingMcpId !== null && installingMcpId !== undefined}
                  >
                    <SymbolIcon name="add" className="w-3 h-3" />
                    Add
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  useAvailableMcpServers = (mcpServerStates) => {
    var { getAvailableCascadePlugins: getAvailableCascadePlugins } = useAgentServiceContext(),
      [searchQuery, setSearchQuery] = React.useState(""),
      [mcpTemplates, setMcpTemplates] = React.useState([]),
      [storeLoading, setStoreLoading] = React.useState(false),
      [isSearchExpanded, setIsSearchExpanded] = React.useState(false),
      searchInputRef = React.useRef(null),
      ref = React.useRef(null),
      fetchMcpServers = React.useCallback(
        async (searchQuery) => {
          try {
            setStoreLoading(true);
            let availableCascadePlugins = await getAvailableCascadePlugins({
              os: isWindows3 ? "windows" : isMacintosh2 ? "darwin" : "linux",
              searchQuery: searchQuery,
            });
            setMcpTemplates(availableCascadePlugins.plugins);
          } catch (error) {
            undefined;
            console.error("Failed to fetch available MCP servers:", error);
            setMcpTemplates([]);
          } finally {
            setStoreLoading(false);
          }
        },
        [getAvailableCascadePlugins]
      );
    React.useEffect(() => {
      if (ref.current) {
        clearTimeout(ref.current);
      }
      ref.current = setTimeout(() => {
        fetchMcpServers(searchQuery);
      }, 300);
      return () => {
        if (ref.current) {
          clearTimeout(ref.current);
        }
      };
    }, [searchQuery, fetchMcpServers]);
    var installedMcpIds = React.useMemo(
      () => new Set(mcpServerStates.map((item) => item.spec?.serverName).filter((item) => !!item)),
      [mcpServerStates]
    );
    return {
      searchQuery: searchQuery,
      setSearchQuery: setSearchQuery,
      mcpTemplates: mcpTemplates,
      storeLoading: storeLoading,
      isSearchExpanded: isSearchExpanded,
      setIsSearchExpanded: setIsSearchExpanded,
      searchInputRef: searchInputRef,
      installedMcpIds: installedMcpIds,
    };
  };
  CustomizationsSettingsPage = () => {
    var {
        authorities: authorities,
        selectedAuthority: selectedAuthority,
        setSelectedAuthority: setSelectedAuthority,
        selectedGeminiDir: selectedGeminiDir,
        selectedConfigDir: selectedConfigDir,
      } = useCustomizationScopes(),
      showHeadCustomizationsInMainScreen =
        useFeatureManager().get("projectsCustomizations")?.showHeadCustomizationsInMainScreen ??
        false,
      workspaceUris = React.useMemo(
        () => (showHeadCustomizationsInMainScreen ? ["file:///google/src/files/head/depot/"] : []),
        [showHeadCustomizationsInMainScreen]
      );
    return authorities.length === 0 ? (
      <SettingsPageLayout title="Customizations">
        <div className="flex items-center gap-2 text-muted-foreground">
          <LoadingSpinner size={14} className="text-muted-foreground" />
          Connecting to language server...
        </div>
      </SettingsPageLayout>
    ) : (
      <CustomizationsSettingsContent
        key={selectedAuthority}
        geminiDir={selectedGeminiDir}
        configDir={selectedConfigDir}
        workspaceUris={workspaceUris}
        tabs={authorities.map((item) => ({
          id: item.authority,
          label: item.displayName,
        }))}
        selectedAuthority={selectedAuthority}
        onSelectAuthority={setSelectedAuthority}
      />
    );
  };
  CustomizationsSettingsContent = ({
    geminiDir: geminiDir,
    configDir: configDir,
    workspaceUris: workspaceUris,
    tabs: tabs,
    selectedAuthority: selectedAuthority,
    onSelectAuthority: onSelectAuthority,
  }) => {
    var { toggleAgent: toggleAgent, deleteAgent: deleteAgent } = useCustomizationMutations(),
      recordError = useRecordError(),
      handleToggleAgent = React.useCallback(
        async (X, W) => {
          let toggleError = await toggleAgent(X, W);
          if (toggleError) {
            recordError(uiErrorIds.AGENT_TOGGLE_FAILED, toggleError);
          }
        },
        [toggleAgent, recordError]
      ),
      handleDeleteAgent = React.useCallback(
        async (X) => {
          let deleteError = await deleteAgent(X);
          if (deleteError) {
            recordError(uiErrorIds.AGENT_DELETE_FAILED, deleteError);
          }
        },
        [deleteAgent, recordError]
      ),
      customizationsScreen = useSettingsScreens().get("Customizations"),
      enableBuildWithGooglePlugins = useFeatureManager().get("enableBuildWithGooglePlugins"),
      isSettingVisible = useIsSettingVisible(),
      visibleSettings = React.useMemo(
        () =>
          customizationsScreen
            ? new Set(
                customizationsScreen.sections
                  .flatMap((section) => section.settings)
                  .filter(isSettingVisible)
              )
            : new Set(),
        [customizationsScreen, isSettingVisible]
      ),
      isMcpSettingVisible = React.useMemo(
        () => visibleSettings.has("antigravity.customization.mcp"),
        [visibleSettings]
      ),
      customLinks = useAgentWindowConfig().product?.customLinks,
      ref = useMcpConfigFile({
        configDir: configDir,
      }),
      { states: states, refresh: refresh } = useMcpServerStates(),
      {
        searchQuery: searchQuery,
        setSearchQuery: setSearchQuery,
        mcpTemplates: mcpTemplates,
        storeLoading: storeLoading,
        installedMcpIds: installedMcpIds,
      } = useAvailableMcpServers(states),
      {
        installError: installError,
        setInstallError: setInstallError,
        installingMcpId: installingMcpId,
        configModalState: configModalState,
        setConfigModalState: setConfigModalState,
        handleInstall: handleInstall,
        handleConfigSave: handleConfigSave,
      } = useMcpServerActions({
        mcpConfig: ref,
        mcpTemplates: mcpTemplates,
        onRefresh: refresh,
      }),
      [activeView, setActiveView] = React.useState("main");
    ref = React.useCallback((element) => {
      for (element = element?.parentElement; element; element = element.parentElement) {
        if (element.scrollTop) element.scrollTop = 0;
      }
    }, []);
    var handleBack = () => {
        setActiveView("main");
      },
      mcpConfigModal = configModalState && (
        <McpConfigModal
          template={configModalState.template}
          command={configModalState.command}
          isOpen
          onClose={() => setConfigModalState(null)}
          onSave={handleConfigSave}
        />
      );
    return activeView === "add_mcp" ? (
      <div key="add_mcp" ref={ref}>
        <SettingsPageLayout title="Add MCP Servers" onBack={handleBack}>
          <div
            className="agy-card flex flex-col border border-border rounded-xl overflow-hidden"
            data-testid="add-mcp-screen"
          >
            <div className="p-3 border-b border-border">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search MCP servers by name"
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                  }}
                  className="w-full h-8 px-3 pr-8 box-border !bg-muted !border !border-border rounded !shadow-none outline-none focus:!outline-none focus:!ring-0 placeholder:text-placeholder text-sm"
                />
                {searchQuery ? (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                    }}
                    className="absolute right-2 inset-y-0 flex items-center justify-center hover:bg-secondary rounded transition-colors"
                    aria-label="Clear search"
                  >
                    <SymbolIcon name="close" className="w-4 h-4 text-muted-foreground" />
                  </button>
                ) : (
                  <div className="absolute right-2 inset-y-0 flex items-center justify-center pointer-events-none">
                    <SymbolIcon name="search" className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>
            <div className="p-4 overflow-y-auto space-y-2">
              {installError && (
                <div className="mb-2">
                  <DismissibleErrorBanner
                    title="MCP Install Error:"
                    message={installError}
                    onDismiss={() => {
                      setInstallError(null);
                    }}
                  />
                </div>
              )}
              <McpTemplateList
                mcpTemplates={mcpTemplates}
                installedMcpIds={installedMcpIds}
                installingMcpId={installingMcpId}
                onInstall={handleInstall}
              />
              {!storeLoading && mcpTemplates.length === 0 && searchQuery && (
                <div className="py-8 text-muted-foreground text-center">
                  {'No MCP servers found for "'}
                  {searchQuery}
                  {'"'}
                </div>
              )}
              {!storeLoading && mcpTemplates.length === 0 && !searchQuery && (
                <div className="py-8 text-muted-foreground text-center">
                  Search for MCP servers to add to your configuration
                </div>
              )}
            </div>
          </div>
          {mcpConfigModal}
        </SettingsPageLayout>
      </div>
    ) : activeView === "hooks" ? (
      <div key="hooks" ref={ref}>
        <SettingsPageLayout title="Manage Hooks" onBack={handleBack}>
          <AgentHooksConfigEditor geminiDir={geminiDir} />
        </SettingsPageLayout>
      </div>
    ) : activeView === "bwg_plugins" ? (
      <div key="bwg_plugins" ref={ref}>
        <SettingsPageLayout title="Build With Google Plugins" onBack={handleBack}>
          <BuildWithGooglePluginsPanel />
        </SettingsPageLayout>
      </div>
    ) : (
      <div key="main" ref={ref}>
        <SettingsPageLayout
          title="Customizations"
          description={
            <span>
              Configure default behaviors, skills, and MCP servers.
              {customLinks?.docsCustomizations && (
                <>
                  {" "}
                  <a
                    href={customLinks.docsCustomizations}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link hover:underline"
                  >
                    Learn more
                  </a>
                  .
                </>
              )}
            </span>
          }
        >
          <ConditionalTabs tabs={tabs} selectedId={selectedAuthority} onSelect={onSelectAuthority}>
            <div className="space-y-6">
              {isSettingVisible("includeJetskiDefaultCustomizations") && (
                <SettingsSection title="Default Customizations">
                  <SettingsCard>
                    <PrefToggleSettingRow
                      settingKey="includeJetskiDefaultCustomizations"
                      label="Include Jetski Default Customizations"
                      description="When enabled, the agent will include default customizations, including default skills."
                    />
                  </SettingsCard>
                </SettingsSection>
              )}
              <SettingsSection title="Token Usage">
                <SettingsCard>
                  <CustomizationTokenPanel workspaceUris={workspaceUris} />
                </SettingsCard>
              </SettingsSection>
              <WorkspaceCustomizationsView
                workspaceUris={workspaceUris}
                scrollable={false}
                showGlobalOnly
                onToggleAgent={handleToggleAgent}
                onDeleteAgent={handleDeleteAgent}
              />
              {isMcpSettingVisible && (
                <InstalledMcpServersSection
                  configDir={configDir}
                  onAddMcpClick={() => setActiveView("add_mcp")}
                />
              )}
              {enableBuildWithGooglePlugins && (
                <SettingsSection title="Plugins">
                  <SettingsCard>
                    <SettingsRow
                      label="Build With Google Plugins"
                      description="Browse and enable plugins from the Build With Google catalog."
                      rightElement={
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setActiveView("bwg_plugins");
                          }}
                        >
                          Customize
                        </Button>
                      }
                    />
                  </SettingsCard>
                </SettingsSection>
              )}
              {isDev && (
                <SettingsSection title="Hooks">
                  <SettingsCard>
                    <SettingsRow
                      label="Manage Hooks"
                      description="Configure hooks that run on agent lifecycle events."
                      rightElement={
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setActiveView("hooks");
                          }}
                        >
                          Customize
                        </Button>
                      }
                    />
                  </SettingsCard>
                </SettingsSection>
              )}
            </div>
          </ConditionalTabs>
          {mcpConfigModal}
        </SettingsPageLayout>
      </div>
    );
  };
  useVisibleSettingsScreens = () => {
    var featureManager = useFeatureManager(),
      notificationsSettingsEnabled = featureManager.get("notificationsSettings") ?? false,
      developerModeConfig = getDeveloperModeConfig(),
      hasJetskiChatScreen = !!useBuildBindings()?.internalModalsOnboarding?.JetskiChatScreen,
      { showBrowserSettingsScreen: showBrowserSettingsScreen } = useBrowserSettingsVisibility(),
      settingsFeature = useSettingsFeature(),
      jsonStableMemo = useJsonStableMemo(
        HOST_SETTINGS_SCREENS.filter(
          (item) => !!getVisibleHostScreen(settingsFeature, featureManager.settings, item)
        )
      ),
      baseVisibleScreens = React.useMemo(
        () =>
          getVisibleSettingsScreens(
            (screen) => featureManager.settings.isScreenVisible(screen),
            jsonStableMemo
          ),
        [featureManager, jsonStableMemo]
      );
    return React.useMemo(() => {
      var filteredScreens = baseVisibleScreens;
      if (!showBrowserSettingsScreen) {
        filteredScreens = filteredScreens.filter((item) => item !== "Browser");
      }
      if (!notificationsSettingsEnabled) {
        filteredScreens = filteredScreens.filter((item) => item !== "Notifications");
      }
      if (featureManager.get("settings")?.shortcutsScreen === "hidden") {
        filteredScreens = filteredScreens.filter((item) => item !== "Shortcuts");
      }
      if (!developerModeConfig?.enabled) {
        filteredScreens = filteredScreens.filter((item) => item !== "Developer");
      }
      if (!featureManager.get("runningItems")?.enabled) {
        filteredScreens = filteredScreens.filter((item) => item !== "Running");
      }
      if (!hasJetskiChatScreen) {
        filteredScreens = filteredScreens.filter((item) => item !== "Jetski Chat");
      }
      if (featureManager.get("plugins")) {
        filteredScreens = filteredScreens.filter((item) => item !== "Customizations");
      }
      return filteredScreens;
    }, [
      baseVisibleScreens,
      featureManager,
      notificationsSettingsEnabled,
      developerModeConfig,
      showBrowserSettingsScreen,
      hasJetskiChatScreen,
    ]);
  };
  sharedNavItems = ["Account"];
  useSettingsNavigationItems = () => {
    var { authorities: authorities } = useCustomizationScopes(),
      workspaces = React.useMemo(() => {
        var workspaceList = [];
        for (let scope of authorities)
          for (let workspace of scope.workspaces)
            workspaceList.push({
              ...workspace,
              authority: scope.authority,
            });
        return workspaceList;
      }, [authorities]),
      visibleSettingsScreens = useVisibleSettingsScreens(),
      globalScreens = React.useMemo(
        () => visibleSettingsScreens.filter((item) => item !== "Provide Feedback"),
        [visibleSettingsScreens]
      );
    return {
      sharedNavItems: sharedNavItems,
      globalScreens: globalScreens,
      workspaces: workspaces,
      showWorkspacesSection: workspaces.length > 0,
    };
  };
  MobileSettingsView = () => {
    var dispatch = useDispatch(),
      {
        sharedNavItems: sharedNavItems,
        globalScreens: globalScreens,
        workspaces: workspaces,
        showWorkspacesSection: showWorkspacesSection,
      } = useSettingsNavigationItems();
    var navItems = [
      ...sharedNavItems.filter((item) => item !== "Account"),
      ...globalScreens,
    ];
    var slidingPanelStack = useSlidingPanelStack(true),
      length = slidingPanelStack.path.length,
      active = length === 0,
      activeScreen = slidingPanelStack.path[0] ?? slidingPanelStack.exiting[0],
      isWorkspaceScreen = activeScreen?.startsWith("workspace:");
    return (
      <div ref={slidingPanelStack.setHost} className="relative h-full w-full overflow-hidden">
        <SlidingPanel
          offset={-length}
          active={active}
          depth={0}
          footer={
            sharedNavItems.includes("Account") ? (
              <div className="flex flex-col border-t border-border p-1">
                <AccountSettingsNavItem
                  showChevron
                  className="mx-1 px-3 py-2.5"
                  onClick={() => {
                    dispatch(setActiveScreen("Account"));
                    slidingPanelStack.push("Account");
                  }}
                />
              </div>
            ) : undefined
          }
        >
          <CompactSettingsNavHeader text="Settings" />
          {navItems.map((text) => (
            <CompactSettingsNavItem
              key={text}
              text={text}
              label={getSettingsScreenLabel(text)}
              onClick={() => {
                dispatch(setActiveScreen(text));
                slidingPanelStack.push(text);
              }}
            />
          ))}
          {showWorkspacesSection && (
            <>
              <CompactSettingsNavHeader text="Workspaces" />
              {workspaces.map((item) => (
                <CompactSettingsNavItem
                  key={item.uri}
                  text={item.name}
                  onClick={() => {
                    var uri = item.uri;
                    dispatch(
                      navigateToWorkspaceScreen({
                        workspaceUri: uri,
                      })
                    );
                    slidingPanelStack.push(`workspace:${uri}`);
                  }}
                />
              ))}
            </>
          )}
        </SlidingPanel>
        {activeScreen && (
          <SlidingPanel
            offset={1 - length}
            active={length === 1}
            depth={1}
            exiting={slidingPanelStack.exiting.includes(activeScreen)}
            onExited={() => {
              slidingPanelStack.onExited(activeScreen);
            }}
            header={<SlidingPanelBackHeader2 onBack={slidingPanelStack.pop} />}
          >
            <CompactSettingsLayoutContext.Provider value>
              {isWorkspaceScreen ? (
                <WorkspaceSettingsPage />
              ) : (
                renderSettingsScreen(activeScreen, length === 1)
              )}
            </CompactSettingsLayoutContext.Provider>
          </SlidingPanel>
        )}
      </div>
    );
  };
  useGoogle3ForkType = ({ projectId: projectId }) => {
    var showNotification = useShowNotification(),
      projectManagementService = useProjectManagementService(),
      setForkType = React.useMemo(
        () => (projectId ? projectManagementService.getProjectStateProvider(projectId) : undefined),
        [projectId, projectManagementService]
      ),
      observableState = useObservableState(setForkType),
      projectForkType = React.useMemo(() => {
        if (observableState) {
          let google3Resource = (observableState.project?.projectResources?.resources ?? []).find(
            (item) => item.type?.case === "google3"
          );
          if (google3Resource && google3Resource.type.case === "google3")
            return google3Resource.type.value.forkType;
        }
        return 0;
      }, [observableState]),
      [prevForkType, setPrevForkType] = React.useState(projectForkType),
      [forkType, setForkType2] = React.useState(projectForkType);
    if (projectForkType !== prevForkType) {
      setPrevForkType(projectForkType);
      setForkType2(projectForkType);
    }
    var recordError = useRecordError();
    setForkType = React.useCallback(
      async (forkType) => {
        setForkType2(forkType);
        try {
          if (projectId && observableState?.project) {
            let resources = (observableState.project.projectResources?.resources ?? []).map(
                (item) =>
                  item.type.case === "google3"
                    ? create(ResourceSchema, {
                        type: {
                          case: "google3",
                          value: {
                            ...item.type.value,
                            forkType: forkType,
                          },
                        },
                      })
                    : item
              ),
              updatedProject = create(ProjectSchema, {
                ...observableState.project,
                projectResources: create(ResourcesSchema, {
                  resources: resources,
                }),
              });
            await projectManagementService.updateProject(updatedProject);
          }
        } catch (error) {
          undefined;
          setForkType2(projectForkType);
          recordError(uiErrorIds.PROJECT_GOOGLE3_CONFIG_SAVE_FAILED, error);
          showNotification({
            title: `Failed to save project Google3 configuration: ${formatErrorMessage(error)}`,
            tag: "project-forktype-save-error",
          });
        }
      },
      [
        projectId,
        projectManagementService,
        observableState,
        projectForkType,
        showNotification,
        recordError,
      ]
    );
    return {
      forkType: forkType,
      setForkType: setForkType,
    };
  };
  CitcWorkspaceTypeSetting = ({ projectId: projectId }) => {
    var { forkType: forkType, setForkType: setForkType } = useGoogle3ForkType({
      projectId: projectId,
    });
    projectId = React.useMemo(() => {
      switch (forkType) {
        case 1:
          return "Piper";
        case 2:
          return "JJ";
        default:
          return "Fig";
      }
    }, [forkType]);
    return (
      <SettingsDropdownRow
        nativeOnMobile
        label="CitC workspace type"
        description="Select the workspace type that will be used for new conversations started with the New Workspace option."
        value={projectId}
        options={[3, 1, 2]}
        displayResolver={(option) => (option === 1 ? "Piper" : option === 2 ? "JJ" : "Fig")}
        onSelect={(selectedForkType) => void setForkType(selectedForkType)}
        wide
      />
    );
  };
  PLUGIN_AUTH_TYPE_LABELS = {
    oauth2: "OAuth",
    api_key: "API key",
    basic: "Basic auth",
  };
  EMPTY_PLUGIN_IDS = [];
  EMPTY_PLUGIN_AUTH_PROVIDERS = [];
  EMPTY_REMOTE_PLUGINS = [];
  googlePickerLoadPromise = null;
  SCROLL_INPUT_EVENTS =
    "wheel pointerdown pointerup pointercancel contextmenu dragstart touchstart touchmove keydown".split(
      " "
    );
  VERTICAL_SCROLL_KEYS = new Set("ArrowUp;ArrowDown;PageUp;PageDown;Home;End; ".split(";"));
  HORIZONTAL_SCROLL_KEYS = new Set(["ArrowLeft", "ArrowRight"]);
  lastScrollInput = null;
  at = -Infinity;
  isPointerDown = false;
  scrollInputTrackerRefCount = 0;
  scrollAnchorAdjustments = new WeakMap();
  ScrollAnchorPreserver = class extends React.Component {
    constructor() {
      super(...arguments);
      this.clampedDelta = 0;
      this.listeningViewport = this.clampedAtScrollTop = null;
      this.handleViewportScroll = () => {
        var listeningViewport = this.listeningViewport;
        if (
          !listeningViewport ||
          this.clampedAtScrollTop === null ||
          Math.abs(listeningViewport.scrollTop - this.clampedAtScrollTop) > 1
        ) {
          resetScrollClampState(this);
        }
      };
    }
    componentWillUnmount() {
      var viewport = this.props.viewportRef.current;
      if (viewport) {
        scrollAnchorAdjustments.delete(viewport);
      }
      resetScrollClampState(this);
    }
    getSnapshotBeforeUpdate(prevProps) {
      var props = this.props,
        anchorKey = props.anchorKey,
        getAnchorCandidates = props.getAnchorCandidates,
        getAnchorId = props.getAnchorId,
        shouldYield = props.shouldYield,
        viewport = props.viewportRef.current;
      if (prevProps.anchorKey === anchorKey) return null;
      if (props.disabled || !viewport || shouldYield?.()) {
        resetScrollClampState(this);
        return null;
      }
      if (
        anchorKey > prevProps.anchorKey ||
        (this.clampedAtScrollTop !== null &&
          Math.abs(viewport.scrollTop - this.clampedAtScrollTop) > 1)
      ) {
        resetScrollClampState(this);
      }
      anchorKey = getAnchorCandidates();
      viewport = viewport.getBoundingClientRect().top;
      prevProps = [];
      props = true;
      for (let element of anchorKey) {
        let {
          top: top,
          bottom: bottom,
          width: width,
          height: height,
        } = element.getBoundingClientRect();
        if (width === 0 && height === 0) continue;
        anchorKey = {
          element: element,
          id: getAnchorId?.(element) ?? null,
          offset: top - viewport,
        };
        getAnchorCandidates = props;
        props = false;
        if (bottom <= viewport) var lastAboveAnchor = anchorKey;
        else if (getAnchorCandidates) var firstVisibleAnchor = anchorKey;
        else {
          prevProps.push(anchorKey);
          if (prevProps.length === 3) break;
        }
      }
      if (firstVisibleAnchor) {
        prevProps.push(firstVisibleAnchor);
      }
      if (prevProps.length === 0 && lastAboveAnchor) {
        prevProps.push(lastAboveAnchor);
      }
      return prevProps;
    }
    componentDidUpdate(listeningViewport, getAnchorCandidates, element) {
      if ((listeningViewport = this.props.viewportRef.current) && element && element.length !== 0) {
        a: {
          getAnchorCandidates = this.props.getAnchorCandidates;
          var getAnchorId = this.props.getAnchorId;
          for (var anchor of element) {
            if (anchor.element.isConnected) {
              var matchedAnchor = {
                anchor: anchor,
                element: anchor.element,
              };
              break a;
            }
            if (anchor.id !== null && getAnchorId) {
              if (!matchedAnchor) {
                matchedAnchor = new Map();
                for (var scrollTop of getAnchorCandidates()) {
                  element = getAnchorId(scrollTop);
                  if (element === null || matchedAnchor.has(element)) continue;
                  let { width: width, height: height } = scrollTop.getBoundingClientRect();
                  if (!(width === 0 && height === 0)) {
                    matchedAnchor.set(element, scrollTop);
                  }
                }
              }
              if ((element = matchedAnchor.get(anchor.id))) {
                matchedAnchor = {
                  anchor: anchor,
                  element: element,
                };
                break a;
              }
            }
          }
          matchedAnchor = null;
        }
        if (matchedAnchor) {
          anchor =
            matchedAnchor.element.getBoundingClientRect().top -
            listeningViewport.getBoundingClientRect().top -
            matchedAnchor.anchor.offset;
          matchedAnchor = listeningViewport.scrollTop;
          anchor = matchedAnchor + anchor + this.clampedDelta;
          scrollTop = Math.max(0, anchor);
          if (Math.abs(scrollTop - matchedAnchor) >= 0.5) {
            listeningViewport.scrollTop = scrollTop;
          }
          scrollTop = listeningViewport.scrollTop;
          if (scrollTop !== matchedAnchor) {
            scrollAnchorAdjustments.set(listeningViewport, {
              targetTop: scrollTop,
              markedAt: performance.now(),
            });
          }
          if (anchor < -0.5) {
            this.clampedDelta = anchor - scrollTop;
            this.clampedAtScrollTop = scrollTop;
            if (this.listeningViewport !== listeningViewport) {
              if (this.listeningViewport) {
                this.listeningViewport.removeEventListener("scroll", this.handleViewportScroll);
              }
              listeningViewport.addEventListener("scroll", this.handleViewportScroll, {
                passive: true,
              });
              this.listeningViewport = listeningViewport;
            }
          } else {
            resetScrollClampState(this);
          }
        } else {
          resetScrollClampState(this);
        }
      }
    }
    render() {
      return this.props.children;
    }
  };
  pendingProgrammaticScrolls = new WeakMap();
  useAutoScroll = ({
    threshold = 25,
    smoothScroll = false,
    contentChangeDetector: contentChangeDetector,
    disabled = false,
    onAutoScrollChange: onAutoScrollChange,
    showScrollToBottomButton = false,
    scrollToBottomThreshold = 100,
    getDistanceFromBottom: getDistanceFromBottom,
    followDisabled = false,
  } = {}) => {
    var viewportRef = React.useRef(null),
      contentRef = React.useRef(null),
      ref = React.useRef(true),
      scrollTopRef = React.useRef(0),
      ref2 = React.useRef(0),
      [showScrollButton, setShowScrollButton] = React.useState(false),
      ref3 = React.useRef(onAutoScrollChange);
    ref3.current = onAutoScrollChange;
    var ref4 = React.useRef(getDistanceFromBottom);
    ref4.current = getDistanceFromBottom;
    var ref5 = React.useRef(followDisabled);
    ref5.current = followDisabled;
    var updateOverflowAnchor = React.useCallback(() => {
        var viewport = viewportRef.current;
        if (viewport) {
          viewport.style.overflowAnchor = ref.current && !ref5.current ? "none" : "auto";
        }
      }, []),
      isFollowing = React.useCallback(() => ref.current && !ref5.current, []),
      scrollToBottom = React.useCallback(
        (targetTop = false) => {
          var viewport = viewportRef.current;
          if (viewport) {
            var minTop = Math.min(scrollTopRef.current, viewport.scrollTop);
            if (smoothScroll) {
              viewport.scrollTo({
                top: viewport.scrollHeight,
                behavior: "smooth",
              });
            } else {
              viewport.scrollTo({
                top: viewport.scrollHeight,
                behavior: "instant",
              });
            }
            var current = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
            if (viewport.scrollTop > scrollTopRef.current) {
              scrollTopRef.current = viewport.scrollTop;
            }
            if (current > ref2.current) {
              ref2.current = current;
            }
            if (targetTop) {
              targetTop = viewport.scrollTop !== minTop ? viewport.scrollTop : current;
              if (targetTop > minTop + 0.5) {
                pendingProgrammaticScrolls.set(viewport, {
                  minTop: minTop,
                  targetTop: targetTop,
                  smooth: smoothScroll,
                  markedAt: performance.now(),
                });
              }
            }
          }
        },
        [smoothScroll]
      ),
      updateScrollButton = React.useCallback(
        (scrollTopOverride) => {
          if (showScrollToBottomButton) {
            var viewport = viewportRef.current;
            if (viewport)
              if (ref.current) setShowScrollButton(false);
              else {
                var shouldShowButton =
                  (ref4.current
                    ? ref4.current(viewport)
                    : viewport.scrollHeight -
                      viewport.clientHeight -
                      (scrollTopOverride ?? viewport.scrollTop)) > scrollToBottomThreshold;
                setShowScrollButton((prev) =>
                  prev === shouldShowButton ? prev : shouldShowButton
                );
              }
          }
        },
        [showScrollToBottomButton, scrollToBottomThreshold]
      );
    React.useEffect(() => {
      if (!disabled) {
        var viewport = viewportRef.current;
        if (viewport) {
          var handleScroll = () => {
            var viewport = viewportRef.current;
            if (viewport) {
              var scrollTop = viewport.scrollTop,
                current = Math.max(0, viewport.scrollHeight - viewport.clientHeight),
                isNearBottom = current - scrollTop <= threshold,
                isAtShrunkBottom = current < ref2.current && scrollTop >= current - 1,
                scrollDelta = scrollTop - scrollTopRef.current,
                anchorAdjusted = consumeScrollAnchorAdjust(viewport),
                isAnchorOrGrowthScroll = current - ref2.current;
              isAnchorOrGrowthScroll =
                anchorAdjusted ||
                (scrollDelta > 0 &&
                  isAnchorOrGrowthScroll > 0 &&
                  scrollDelta <= isAnchorOrGrowthScroll + 1);
              var wasFollowing = ref.current;
              if (scrollDelta < 0 && !isAtShrunkBottom && !anchorAdjusted) {
                ref.current = false;
                pendingProgrammaticScrolls.delete(viewport);
              } else {
                if (scrollDelta > 0 && isNearBottom && !ref5.current && !isAnchorOrGrowthScroll) {
                  ref.current = true;
                }
              }
              if (wasFollowing !== ref.current) {
                updateOverflowAnchor();
                ref3.current?.(ref.current);
              }
              updateScrollButton(scrollTop);
              scrollTopRef.current = scrollTop;
              ref2.current = current;
            }
          };
          viewport.addEventListener("scroll", handleScroll, {
            passive: true,
          });
          return () => {
            viewport.removeEventListener("scroll", handleScroll);
          };
        }
      }
    }, [threshold, disabled, updateScrollButton, updateOverflowAnchor]);
    React.useEffect(() => {
      if (!disabled) {
        var viewport = viewportRef.current,
          content = contentRef.current;
        if (content) {
          var resizeObserver = new ResizeObserver(() => {
            if (isFollowing()) {
              scrollToBottom(true);
            } else {
              if (viewport && viewport.scrollTop === scrollTopRef.current) {
                ref2.current = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
              }
              updateScrollButton();
            }
          });
          resizeObserver.observe(content);
          if (viewport) {
            resizeObserver.observe(viewport);
          }
          return () => {
            resizeObserver.disconnect();
          };
        }
      }
    }, [scrollToBottom, isFollowing, disabled, updateScrollButton]);
    React.useLayoutEffect(() => {
      if (!disabled) {
        updateOverflowAnchor();
        if (isFollowing()) {
          scrollToBottom(true);
        } else {
          updateScrollButton();
        }
      }
    }, [
      contentChangeDetector,
      followDisabled,
      scrollToBottom,
      isFollowing,
      disabled,
      updateScrollButton,
      updateOverflowAnchor,
    ]);
    contentChangeDetector = React.useCallback(() => {
      if (viewportRef.current) {
        pendingProgrammaticScrolls.delete(viewportRef.current);
      }
      setShowScrollButton(false);
      var prevFollowing = ref.current;
      ref.current = true;
      if (!prevFollowing) {
        updateOverflowAnchor();
        ref3.current?.(true);
      }
      if (!ref5.current) {
        scrollToBottom();
      }
    }, [scrollToBottom, updateOverflowAnchor]);
    onAutoScrollChange = React.useCallback(() => {
      if (viewportRef.current) {
        pendingProgrammaticScrolls.delete(viewportRef.current);
      }
      if (ref.current) {
        ref.current = false;
        updateOverflowAnchor();
        ref3.current?.(false);
      }
    }, [updateOverflowAnchor]);
    return {
      viewportRef: viewportRef,
      contentRef: contentRef,
      forceScrollToBottom: contentChangeDetector,
      stopAutoScroll: onAutoScrollChange,
      isFollowing: isFollowing,
      showScrollButton: showScrollButton,
    };
  };
  LAYOUT_TRANSITION_PROP_REGEX =
    /^(?:(?:min-|max-)?(?:width|height)|flex(?:-(?:basis|grow|shrink))?|grid-template-(?:columns|rows)|margin(?:-.+)?|padding(?:-.+)?)$/;
  POSITION_TRANSITION_PROP_REGEX =
    /^(?:transform|translate|scale|left|right|top|bottom|inset(?:-.+)?|visibility)$/;
  activeElementTransitions = new Map();
  transitionListeners = new Set();
  scrollbarTransitionRefCount = 0;
  cleanupTransitionListeners = null;
  viewportScrollbarOrientations = new WeakMap();
  scrollbarTrackToViewport = new WeakMap();
  scrollbarHideCallbacks = new WeakMap();
  viewportResizeObservers = new WeakMap();
  scrollbarElementIds = new WeakMap();
  nextScrollbarElementId = 1;
  viewportScrollStates = new WeakMap();
  viewportScrollLeftMap = new WeakMap();
  overlayScrollbarsClassRefCount = 0;
  OverlayScrollbar = React.memo(function ({
    viewportRef: viewportRef,
    orientation = "vertical",
    hideDelayMs: hideDelayMs,
    floating: floating,
    contentRef: contentRef,
    style: style,
  }) {
    var isHorizontal = orientation === "horizontal",
      isFloating = floating !== undefined,
      {
        trackRef: trackRef,
        thumbRef: thumbRef,
        trackProps: trackProps,
      } = useOverlayScrollbar(viewportRef, {
        orientation: orientation,
        contentRef: contentRef,
        hideDelayMs: hideDelayMs,
        floating: floating,
      });
    return (
      <div
        ref={trackRef}
        data-testid="overlay-scrollbar"
        data-overlay-scrollbar-track=""
        data-orientation={orientation}
        data-visible={isFloating ? "true" : "false"}
        data-hovered="false"
        data-dragging="false"
        data-expanded="false"
        data-screenshot-volatile=""
        aria-hidden="true"
        className={
          isFloating
            ? isHorizontal
              ? "group fixed h-3 z-50 flex items-end select-none touch-none transition-opacity duration-150 ease-out motion-reduce:transition-none"
              : "group fixed w-3 z-50 flex justify-end select-none touch-none transition-opacity duration-150 ease-out motion-reduce:transition-none"
            : isHorizontal
              ? "group absolute bottom-0.5 left-0.5 right-0.5 h-3 z-30 flex items-end select-none touch-none transition-opacity duration-150 ease-out motion-reduce:transition-none"
              : "group absolute top-0.5 bottom-0.5 right-0.5 w-3 z-30 flex justify-end select-none touch-none transition-opacity duration-150 ease-out motion-reduce:transition-none"
        }
        style={{
          opacity: isFloating ? 1 : 0,
          pointerEvents: isFloating ? "auto" : "none",
          ...style,
        }}
        {...trackProps}
      >
        <div
          ref={thumbRef}
          data-testid="overlay-scrollbar-thumb"
          className={
            isHorizontal
              ? "rounded-full bg-[rgba(128,128,128,0.38)] group-data-[expanded=true]:bg-[rgba(128,128,128,0.62)] forced-colors:bg-[CanvasText] forced-colors:[forced-color-adjust:none] transition-[height,background-color] duration-150 ease-out motion-reduce:transition-none"
              : "rounded-full bg-[rgba(128,128,128,0.38)] group-data-[expanded=true]:bg-[rgba(128,128,128,0.62)] forced-colors:bg-[CanvasText] forced-colors:[forced-color-adjust:none] transition-[width,background-color] duration-150 ease-out motion-reduce:transition-none"
          }
          style={
            isHorizontal
              ? {
                  height: "6px",
                }
              : {
                  width: "6px",
                }
          }
        />
      </div>
    );
  });
  FloatingOverlayScrollbar = React.memo(function ({
    target: target,
    orientation: orientation,
    hideDelayMs: hideDelayMs,
    hoveredOnMount: hoveredOnMount,
    onMount: onMount,
    onDismiss: onDismiss,
  }) {
    var viewportRef = React.useRef(target);
    React.useLayoutEffect(() => {
      viewportRef.current = target;
    }, [target]);
    React.useEffect(() => {
      onMount(target, orientation);
    }, [onMount, target, orientation]);
    var onAfterHide = React.useCallback(() => {
        onDismiss(target, orientation);
      }, [onDismiss, target, orientation]),
      floating = React.useMemo(
        () => ({
          hoveredOnMount: hoveredOnMount,
          onAfterHide: onAfterHide,
        }),
        [hoveredOnMount, onAfterHide]
      ),
      zIndex = React.useMemo(() => {
        for (
          var element = target, maxZIndex = 50;
          element && element !== document.body && element !== document.documentElement;
        ) {
          var computedZIndex = window.getComputedStyle(element).zIndex;
          if (computedZIndex && computedZIndex !== "auto") {
            computedZIndex = parseInt(computedZIndex, 10);
            if (!isNaN(computedZIndex) && computedZIndex > maxZIndex) {
              maxZIndex = computedZIndex;
            }
          }
          element = element.parentElement;
        }
        return maxZIndex + 1;
      }, [target]);
    return (
      <OverlayScrollbar
        viewportRef={viewportRef}
        orientation={orientation}
        hideDelayMs={hideDelayMs}
        floating={floating}
        style={{
          zIndex: zIndex,
        }}
      />
    );
  });
  ResourceIcon = ({ iconUrl: iconUrl, className = "w-4 h-4" }) =>
    iconUrl ? (
      <img src={iconUrl} alt="" className={`${className} shrink-0 object-contain`} />
    ) : (
      <SymbolIcon name="folder_code" size={16} className="shrink-0 text-muted-foreground" />
    );
  AddResourceMenuItem = ({
    icon: icon,
    label: label,
    subtitle: subtitle,
    showChevron: showChevron,
    trailing: trailing,
    onClick: onClick,
    infoTooltip: infoTooltip,
  }) => {
    icon = typeof icon === "string" ? <SymbolIcon name={icon} size={16} /> : icon;
    return (
      <PopoverItem
        onClick={onClick}
        icon={icon}
        subtitle={subtitle}
        tooltipText={infoTooltip}
        tooltipPlace="right"
        className="h-9 pl-2 pr-1.5 justify-between font-normal"
        trailing={
          trailing ??
          (showChevron && (
            <SymbolIcon name="chevron_right" size={16} className="text-muted-foreground" />
          ))
        }
      >
        {label}
      </PopoverItem>
    );
  };
  ResourceProviderPickerView = ({
    displayName: displayName,
    isLoading: isLoading,
    needsConnect: needsConnect,
    canConnect: canConnect,
    onBack: onBack,
    onRefresh: onRefresh,
    onConnect: onConnect,
    testId: testId,
    backButtonTestId: backButtonTestId,
    connectButtonTestId: connectButtonTestId,
    retryButtonTestId: retryButtonTestId,
    children: children,
  }) => {
    React.useEffect(() => {
      if (!isLoading) {
        var handleVisibilityChange = () => {
          if (document.visibilityState === "visible") {
            onRefresh();
          }
        };
        window.addEventListener("focus", onRefresh);
        document.addEventListener("visibilitychange", handleVisibilityChange);
        return () => {
          window.removeEventListener("focus", onRefresh);
          document.removeEventListener("visibilitychange", handleVisibilityChange);
        };
      }
    }, [isLoading, onRefresh]);
    return (
      <div className="flex flex-col p-2 gap-2 w-full max-h-96" data-testid={testId}>
        <div className="flex items-center justify-between gap-1 pb-1 border-b border-border">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid={backButtonTestId}
            className="h-6 w-6"
            tooltip="Back"
            aria-label="Back"
          >
            <SymbolIcon name="arrow_back" size={16} />
          </Button>
          <span className="text-sm font-medium flex-1 text-center">
            {"Add "}
            {displayName}
            {" resources"}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onRefresh}
            disabled={isLoading}
            className="h-6 w-6"
            tooltip="Refresh"
            aria-label="Refresh"
          >
            <SymbolIcon name="refresh" size={16} className={isLoading ? "animate-spin" : ""} />
          </Button>
        </div>
        {isLoading ? (
          <div className="flex items-center justify-center py-6 text-sm text-muted-foreground">
            <LoadingSpinner size={16} className="mr-1.5" />
            Loading resources...
          </div>
        ) : needsConnect ? (
          <div className="flex flex-col items-center gap-2 py-2 text-center">
            <span className="text-sm text-muted-foreground">
              {"Connect your account to browse "}
              {displayName}.
            </span>
            <div className="flex items-center gap-2">
              {canConnect && (
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  data-testid={connectButtonTestId}
                  onClick={onConnect}
                  className="text-sm h-7 px-2.5"
                >
                  Connect
                </Button>
              )}
              <Button
                type="button"
                variant="secondary"
                size="sm"
                data-testid={retryButtonTestId}
                onClick={onRefresh}
                className="text-sm h-7 px-2.5"
              >
                Retry
              </Button>
            </div>
          </div>
        ) : (
          children
        )}
      </div>
    );
  };
  AddResourceMenu = ({
    onAddFolder: onAddFolder,
    onClose: onClose,
    folders: folders,
    providers: providers,
  }) => {
    var ref = React.useRef(null),
      viewportRef = React.useRef(null),
      id = React.useId(),
      listRemotePlugins = React.useContext(AgentServiceContext)?.listRemotePlugins,
      {
        listAvailableResources: listAvailableResources,
        connectResourceProvider: connectResourceProvider,
      } = useResourceCallbacks(),
      canListResources = !!listAvailableResources,
      handleConnectProvider = React.useCallback(
        async (providerType) => {
          if (connectResourceProvider)
            try {
              await connectResourceProvider(providerType);
            } catch {}
        },
        [connectResourceProvider]
      ),
      [selectedProvider, setSelectedProvider] = React.useState(null),
      googleDrivePicker = useGoogleDrivePicker({
        onAddFolder: onAddFolder,
        onClose: onClose,
      });
    onClose = useFeatureManager();
    var { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      hasRemoteCustomizations = isRemoteCustomizations(onClose.get("customizations")),
      [viewMode, setViewMode] = React.useState("menu"),
      [uploadError, setUploadError] = React.useState(null),
      recordError = useRecordError(),
      [disconnectedPlugins, setDisconnectedPlugins] = React.useState(() => new Set()),
      isMenuView = viewMode === "menu" && googleDrivePicker.viewMode === "menu";
    React.useEffect(() => {
      if (isMenuView && listRemotePlugins) {
        var cancelled = false;
        listRemotePlugins({
          backend: 2,
        }).then(
          (result) => {
            if (!cancelled) {
              setDisconnectedPlugins(getDisconnectedPluginIds(result?.plugins));
            }
          },
          (error) => {
            recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
          }
        );
        return () => {
          cancelled = true;
        };
      }
    }, [isMenuView, listRemotePlugins, recordError]);
    var [availableResources, setAvailableResources] = React.useState([]),
      [isLoading, setIsLoading] = React.useState(false),
      [resourceError, setResourceError] = React.useState(null),
      [value, setValue] = React.useState(""),
      [selectedResourceIds, setSelectedResourceIds] = React.useState(() => new Set()),
      ref2 = React.useRef(0),
      cancelResourceFetch = React.useCallback(() => {
        ref2.current += 1;
        setIsLoading(false);
      }, []),
      existingResourceIds = React.useMemo(() => {
        var set = new Set();
        for (let folder of folders) {
          if (
            folder.resource.type === 4 &&
            selectedProvider &&
            folder.resource.providerType.split("/")[0] === selectedProvider.type.split("/")[0]
          )
            set.add(folder.resource.resourceId);
        }
        return set;
      }, [folders, selectedProvider]),
      privateResourceOwner = React.useMemo(
        () =>
          getPrivateResourceOwner(availableResources, [
            ...existingResourceIds,
            ...selectedResourceIds,
          ]),
        [availableResources, existingResourceIds, selectedResourceIds]
      ),
      privateOwnerMessage =
        privateResourceOwner === undefined
          ? undefined
          : `A project's private resources must all belong to one owner (${privateResourceOwner}).`,
      fetchProviderResources = React.useCallback(
        async (providerType) => {
          if (listAvailableResources) {
            var requestId = ++ref2.current;
            setIsLoading(true);
            setResourceError(null);
            try {
              if (listRemotePlugins) {
                let pluginsResponse = await listRemotePlugins({
                  backend: 2,
                });
                if (requestId !== ref2.current) return;
                let disconnectedPluginIds = getDisconnectedPluginIds(pluginsResponse?.plugins);
                setDisconnectedPlugins(disconnectedPluginIds);
                if (disconnectedPluginIds.has(normalizeProviderType(providerType))) {
                  setAvailableResources([]);
                  setResourceError("not connected");
                  return;
                }
              }
              let resources = await listAvailableResources(providerType);
              if (requestId === ref2.current) {
                setAvailableResources(resources);
              }
            } catch (error) {
              undefined;
              if (requestId === ref2.current) {
                setResourceError(
                  error instanceof Error ? error.message : "Failed to load resources"
                );
              }
            } finally {
              if (requestId === ref2.current) {
                setIsLoading(false);
              }
            }
          }
        },
        [listAvailableResources, listRemotePlugins]
      ),
      handleSelectProvider = React.useCallback(
        (provider) => {
          setSelectedProvider(provider);
          setViewMode("provider");
          setSelectedResourceIds(new Set());
          setValue("");
          if (disconnectedPlugins.has(normalizeProviderType(provider.type))) {
            cancelResourceFetch();
            setAvailableResources([]);
            setResourceError("not connected");
            handleConnectProvider(provider.type);
          } else {
            fetchProviderResources(provider.type);
          }
        },
        [cancelResourceFetch, handleConnectProvider, fetchProviderResources, disconnectedPlugins]
      ),
      toggleResourceSelection = React.useCallback((resourceId) => {
        setSelectedResourceIds((prev) => {
          prev = new Set(prev);
          if (prev.has(resourceId)) {
            prev.delete(resourceId);
          } else {
            prev.add(resourceId);
          }
          return prev;
        });
      }, []);
    onClose = React.useCallback(() => {
      var selectedResources = availableResources.filter((item) =>
        selectedResourceIds.has(item.resourceId)
      );
      if (selectedResources.length !== 0) {
        selectedResources = selectedResources.map((item) => ({
          resource: {
            type: 4,
            providerType: item.type,
            resourceId: item.resourceId,
            displayName: item.displayName || item.resourceId,
            url: item.url || undefined,
            iconUrl: item.iconUrl || undefined,
          },
        }));
        onAddFolder(selectedResources);
        setViewMode("menu");
      }
    }, [availableResources, onAddFolder, selectedResourceIds]);
    var filteredResources = React.useMemo(() => {
      var filterQuery = value.trim().toLowerCase();
      return filterQuery
        ? availableResources.filter(
            (item) =>
              item.displayName.toLowerCase().includes(filterQuery) ||
              item.resourceId.toLowerCase().includes(filterQuery)
          )
        : availableResources;
    }, [availableResources, value]);
    if (viewMode === "provider" && selectedProvider)
      return (
        <ResourceProviderPickerView
          displayName={selectedProvider.displayName}
          isLoading={isLoading}
          needsConnect={!!resourceError}
          canConnect={!!connectResourceProvider}
          onBack={() => {
            cancelResourceFetch();
            setViewMode("menu");
          }}
          onRefresh={() => void fetchProviderResources(selectedProvider.type)}
          onConnect={() => {
            handleConnectProvider(selectedProvider.type);
          }}
          backButtonTestId="provider-picker-back-button"
          connectButtonTestId={`connect-${selectedProvider.type.split("/")[0]}-button`}
        >
          <input
            type="text"
            data-testid="provider-resource-filter"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
            }}
            placeholder="Filter resources..."
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
            className="w-full px-2 py-1 text-sm pointer-coarse:text-[16px] rounded border border-border bg-background focus:outline-none"
          />
          <div className="relative">
            <div
              ref={viewportRef}
              data-testid="provider-resource-list"
              className="max-h-48 overflow-y-auto flex flex-col divide-y divide-border border border-border rounded bg-background"
            >
              {filteredResources.length === 0 ? (
                <div className="text-sm text-muted-foreground py-3 text-center">
                  No matching resources found.
                </div>
              ) : (
                filteredResources.map((item) => {
                  var disabled = existingResourceIds.has(item.resourceId),
                    checked = disabled || selectedResourceIds.has(item.resourceId),
                    isOwnerMismatch =
                      !checked &&
                      item.isPrivate === true &&
                      privateResourceOwner !== undefined &&
                      item.resourceId.split("/")[0].toLowerCase() !==
                        privateResourceOwner.toLowerCase();
                  disabled = disabled || isOwnerMismatch;
                  return (
                    <label
                      key={item.resourceId}
                      data-testid={`github-repo-option-${item.resourceId}`}
                      data-tooltip-id={isOwnerMismatch ? id : undefined}
                      className={`flex items-center gap-2 px-2 py-1.5 text-sm select-none ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:bg-secondary/50"}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={disabled}
                        onChange={() => {
                          toggleResourceSelection(item.resourceId);
                        }}
                        className="rounded border-border"
                      />
                      <ResourceIcon iconUrl={item.iconUrl} className="w-3.5 h-3.5" />
                      <span className="truncate flex-1">{item.displayName || item.resourceId}</span>
                      {isOwnerMismatch && <span className="sr-only">{privateOwnerMessage}</span>}
                    </label>
                  );
                })
              )}
            </div>
            <OverlayScrollbar viewportRef={viewportRef} />
            <CompactTooltipBaseUi id={id} place="right" className="max-w-[250px] whitespace-normal">
              {privateOwnerMessage}
            </CompactTooltipBaseUi>
          </div>
          <div className="flex justify-between items-center gap-2">
            {selectedProvider.type.split("/")[0] === "github" ? (
              <button
                type="button"
                data-testid="configure-github-app-button"
                onClick={() => {
                  openUrlInSystemBrowser(
                    "https://github.com/apps/antigravity-for-github/installations/new"
                  );
                }}
                className="min-w-0 text-sm text-muted-foreground hover:text-foreground underline-offset-2 hover:underline text-left truncate"
              >
                Missing a repository? Configure on GitHub
              </button>
            ) : (
              <span />
            )}
            <Button
              type="button"
              variant="primary"
              size="sm"
              data-testid="confirm-add-github-repos"
              disabled={selectedResourceIds.size === 0}
              onClick={onClose}
              className="text-sm h-7 px-2.5 shrink-0"
            >
              {selectedResourceIds.size > 0 ? `Add (${selectedResourceIds.size})` : "Add"}
            </Button>
          </div>
        </ResourceProviderPickerView>
      );
    if (googleDrivePicker.viewMode === "drive-connect")
      return (
        <ResourceProviderPickerView
          displayName="Google Drive"
          isLoading={googleDrivePicker.isDriveLoading}
          needsConnect
          canConnect={googleDrivePicker.canConnect}
          onBack={() => {
            googleDrivePicker.setViewMode("menu");
          }}
          onRefresh={() => void googleDrivePicker.handleOpenGoogleDrive()}
          onConnect={() => {
            handleConnectProvider("drive");
          }}
          testId="google-drive-connect-view"
          backButtonTestId="google-drive-back-btn"
          connectButtonTestId="connect-google-drive-btn"
          retryButtonTestId="retry-google-drive-btn"
        />
      );
    viewportRef = disconnectedPlugins.has(normalizeProviderType("drive"));
    var trailing;
    if (googleDrivePicker.isDriveLoading) {
      trailing = <LoadingSpinner size={14} />;
    } else {
      if (viewportRef) {
        trailing = <NotConnectedBadge />;
      }
    }
    return (
      <div
        className="flex flex-col p-0 gap-0 w-full bg-muted divide-y divide-border"
        data-testid="add-resource-menu"
      >
        {hasRemoteCustomizations && (
          <AddResourceMenuItem
            icon={<LogoComponent5 size={16} className="shrink-0" />}
            label="Google Drive"
            trailing={trailing}
            onClick={
              viewportRef
                ? () => {
                    googleDrivePicker.setViewMode("drive-connect");
                    handleConnectProvider("drive");
                  }
                : googleDrivePicker.handleOpenGoogleDrive
            }
          />
        )}
        <div className="relative">
          <AddResourceMenuItem
            icon={
              <UploadFileIcon className="text-secondary-foreground group-hover:text-foreground transition-colors" />
            }
            label="Upload Files"
            onClick={() => {
              ref.current?.click();
            }}
          />
          <input
            ref={ref}
            type="file"
            multiple
            data-testid="upload-project-files-input"
            tabIndex={-1}
            aria-hidden="true"
            className="sr-only pointer-events-none"
            onChange={(event) => {
              var files = Array.from(event.target.files ?? []);
              if (files.length !== 0) {
                setUploadError(null);
                var unsupportedFile = files.find((item) => isUnsupportedRemoteFile(item));
                if (unsupportedFile)
                  setUploadError(getUnsupportedFileMessage(unsupportedFile.name));
                else {
                  unsupportedFile = [];
                  for (let file of files) {
                    let arrayBufferPromise = file.arrayBuffer();
                    arrayBufferPromise.catch(() => {});
                    Object.defineProperty(file, "arrayBuffer", {
                      value: () => arrayBufferPromise,
                      configurable: true,
                    });
                    unsupportedFile.push({
                      resource: {
                        type: 4,
                        providerType: "user/file",
                        resourceId: file.name,
                        displayName: file.name,
                      },
                    });
                  }
                  onAddFolder(unsupportedFile, files);
                }
                event.target.value = "";
              }
            }}
          />
          {uploadError && (
            <div
              className="px-3 py-1.5 text-sm text-destructive"
              role="alert"
              data-testid="upload-project-files-error"
            >
              {uploadError}
            </div>
          )}
        </div>
        {canListResources &&
          providers
            .filter((item) => !hasRemoteCustomizations || item.type !== "drive")
            .map((item) => (
              <AddResourceMenuItem
                key={item.type}
                icon={<ResourceIcon iconUrl={item.iconUrl} className="w-4 h-4" />}
                label={item.displayName}
                showChevron
                trailing={
                  disconnectedPlugins.has(normalizeProviderType(item.type)) ? (
                    <NotConnectedBadge />
                  ) : undefined
                }
                onClick={() => {
                  handleSelectProvider(item);
                }}
              />
            ))}
      </div>
    );
  };
  ProjectFolderList = ({ folders: folders, onDeleteFolder: onDeleteFolder, addon: addon }) =>
    folders.length !== 0 || addon ? (
      <div className="flex flex-col min-h-9 border rounded-lg overflow-hidden divide-y divide-border">
        {folders.map((folder, index) => (
          <ProjectFolderRow key={index} folder={folder} onDelete={() => onDeleteFolder(index)} />
        ))}
        {addon}
      </div>
    ) : null;
  ProjectFolderRow = ({
    folder: folder,
    onDelete: onDelete,
    isUnavailable = false,
    isLoading = false,
  }) => {
    var isGoogle3 = folder.resource.type === 2,
      g = folder.resource.type === 4,
      src = "iconUrl" in folder.resource ? folder.resource.iconUrl : undefined,
      isUserFile = isUserFileResource(folder.resource),
      id = React.useId(),
      id2 = React.useId(),
      projectResourceLocation = getProjectResourceLocation(folder.resource),
      resourceLabel = formatProjectResourceLabel(folder.resource),
      showTooltipLabel = g && resourceLabel !== projectResourceLocation,
      href = folder.resource.type === 4 ? folder.resource.url : undefined;
    href = href && hasHttpProtocol(href) ? href : undefined;
    folder = "uri" in folder.resource ? folder.resource.uri : undefined;
    folder = !!folder && tryToFileUri(folder) === undefined;
    var id3 = React.useId(),
      id4 = React.useId(),
      labelElement = (
        <span
          data-tooltip-id={id2}
          className={joinClassNames("truncate", isUnavailable && "line-through opacity-70")}
        >
          {resourceLabel}
        </span>
      );
    return (
      <ResourceRowContainer
        onDelete={isLoading ? undefined : onDelete}
        icon={
          isLoading ? (
            <LoadingSpinner
              size={16}
              className="text-muted-foreground shrink-0"
              data-testid="resource-uploading-spinner"
            />
          ) : isGoogle3 ? (
            <div className="w-4 h-4 p-0.5 flex items-center justify-center">
              <GoogleGLogo size={12} />
            </div>
          ) : src ? (
            <img src={src} alt="" className="w-4 h-4 shrink-0 object-contain" />
          ) : isUserFile ? (
            <SymbolIcon name="description" size={16} className="text-muted-foreground" />
          ) : g ? (
            <SymbolIcon name="folder_code" size={16} />
          ) : (
            <SymbolIcon name="folder" size={16} />
          )
        }
        className={isUnavailable || folder ? "text-warning-foreground" : ""}
      >
        <div className="flex items-center gap-1.5 bg-transparent min-w-0">
          {href ? (
            <ProjectResourceLink href={href}>{labelElement}</ProjectResourceLink>
          ) : (
            labelElement
          )}
          {projectResourceLocation && (
            <CompactTooltipBaseUi id={id2}>
              {showTooltipLabel && <div>{resourceLabel}</div>}
              <div>{projectResourceLocation}</div>
            </CompactTooltipBaseUi>
          )}
          {isUnavailable && (
            <>
              <div data-tooltip-id={id3} className="flex items-center justify-center shrink-0">
                <SymbolIcon name="warning" size={16} className="text-warning" />
              </div>
              <CompactTooltipBaseUi id={id3} content="Folder doesn't exist" />
            </>
          )}
          {folder && (
            <>
              <div data-tooltip-id={id4} className="flex items-center justify-center shrink-0">
                <SymbolIcon name="warning" size={16} className="text-warning" />
              </div>
              <CompactTooltipBaseUi id={id4} content="Cannot parse folder URI." />
            </>
          )}
          {isGoogle3 && (
            <>
              <div
                data-tooltip-id={id}
                className="flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-help"
              >
                <SymbolIcon name="info" size={16} />
              </div>
              <CompactTooltipBaseUi
                id={id}
                content="Work in Google3. Create conversations in new and existing workspaces."
              />
            </>
          )}
        </div>
      </ResourceRowContainer>
    );
  };
  ResourceRowContainer = ({
    children: children,
    className: className,
    onDelete: onDelete,
    icon: icon,
    action: action,
  }) => (
    <div
      className={joinClassNames(
        "flex items-center justify-between gap-1.5 pl-2 pr-1.5 h-9 select-none w-full",
        className
      )}
    >
      <div className="flex items-center gap-1.5 min-w-0">
        {icon && <div className="flex shrink-0">{icon}</div>}
        {children}
      </div>
      {action && <div className="ml-auto flex items-center shrink-0">{action}</div>}
      {onDelete && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Remove resource"
          onClick={onDelete}
          className="flex items-center justify-center h-6 w-6 shrink-0 text-muted-foreground hover:text-foreground"
        >
          <SymbolIcon name="close" size={14} />
        </Button>
      )}
    </div>
  );
  ProjectCustomizationsContent = ({ activeUris: activeUris }) => {
    var selector = useSelector(selectSettingsContextProjectId),
      {
        toggleAgent: toggleAgent,
        deletePlugin: deletePlugin,
        togglePlugin: togglePlugin,
      } = useCustomizationMutations(),
      { plugins: plugins, handleRefresh: handleRefresh } = useGlobalPlugins(),
      handleToggleAgent = React.useCallback(
        async (l, m) => {
          let error = await toggleAgent(l, m);
          if (error) {
            console.error("Failed to toggle agent:", error);
          }
        },
        [toggleAgent]
      );
    return selector ? (
      <div className="flex flex-col gap-1 w-full" data-testid="project-customizations-content">
        <div className="space-y-6">
          <SettingsCard>
            <CustomizationTokenPanel workspaceUris={activeUris} />
          </SettingsCard>
          <WorkspaceCustomizationsView
            workspaceUris={activeUris}
            scrollable={false}
            onToggleAgent={handleToggleAgent}
            plugins={plugins}
            onRefreshPlugins={handleRefresh}
            onTogglePlugin={togglePlugin}
            onDeletePlugin={deletePlugin}
          />
        </div>
      </div>
    ) : (
      <div>No project selected</div>
    );
  };
  CLOUD_DISCLOSURE_STEPS = [
    {
      id: "storage",
      title: "Stored and mounted in your cloud environment",
      description:
        "Uploaded project files and in-chat attachments are stored on Google servers and mounted into your cloud sandbox so your agent can read and work with them.",
    },
    {
      id: "resources",
      title: "Connected Google Drive and GitHub resources",
      description:
        "Files, folders, and repositories you connect are accessible to your agent in this project, including during background or scheduled runs.",
    },
    {
      id: "control",
      title: "Manage and delete your data anytime",
      description:
        "Remove individual uploaded files or connected resources in Project Settings, or delete a project or conversation to remove its stored files.",
    },
  ];
  CloudResourceDisclosureModal = ({ onDismiss: onDismiss }) => {
    var { logEvent: logEvent } = useLogEvent();
    React.useEffect(() => {
      logEvent(analyticsEvents.CLOUD_RESOURCE_DISCLOSURE_SHOWN);
    }, [logEvent]);
    var handleClose = () => {
      logEvent(analyticsEvents.CLOUD_RESOURCE_DISCLOSURE_DISMISSED);
      onDismiss();
    };
    return (
      <PortalContainerProvider containerRef={undefined}>
        <Modal
          isOpen
          onClose={handleClose}
          onSubmit={handleClose}
          title="Files and resources in cloud workspaces"
          className="w-[560px] max-w-[560px]"
          scrollToBottomOnOpen={false}
        >
          <div data-testid="cloud-resource-disclosure-modal">
            <p className="text-secondary-foreground mb-4">
              {
                "Here's how uploaded files, attachments, and connected resources work in your cloud environment"
              }
            </p>
            <ol className="flex flex-col gap-3 list-none p-0 m-0 mb-4">
              {CLOUD_DISCLOSURE_STEPS.map((item, index) => (
                <li
                  key={item.id}
                  data-testid={`cloud-resource-disclosure-step-${item.id}`}
                  className="flex items-start gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-muted text-muted-foreground text-sm font-medium"
                  >
                    {index + 1}
                  </span>
                  <span className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-medium text-foreground">{item.title}</span>
                    <span className="text-secondary-foreground">{item.description}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p
              data-testid="cloud-resource-disclosure-terms"
              className="text-sm text-secondary-foreground rounded-md bg-muted px-3 py-2 mb-4 leading-relaxed"
            >
              {
                "Avoid uploading highly sensitive data and verify actions taken by your agent. Make sure you have the"
              }{" "}
              <a
                href="https://policies.google.com/terms#toc-relationship"
                className="text-link hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                necessary rights
              </a>{" "}
              {
                "to any content or files that you upload, including content of minors. Don't generate content that infringes on others' rights, including content that deceives, harasses, or harms. When using Antigravity, you must comply with Google's"
              }{" "}
              <a
                href="https://policies.google.com/terms/generative-ai/use-policy"
                className="text-link hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Prohibited Use Policy
              </a>
              {". Your use is subject to the"}{" "}
              <a
                href="https://antigravity.google/terms"
                className="text-link hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Google Antigravity Terms of Service
              </a>{" "}
              {"and"}{" "}
              <a
                href="https://policies.google.com/privacy"
                className="text-link hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Google Privacy Policy
              </a>
              .
            </p>
            <div className="flex justify-end gap-3">
              <Button
                size="md"
                variant="primary"
                data-testid="cloud-resource-disclosure-acknowledge"
                data-autofocus="true"
                onClick={handleClose}
              >
                Got it
              </Button>
            </div>
          </div>
        </Modal>
      </PortalContainerProvider>
    );
  };
  CloudResourceDisclosureNotice = ({ onLearnMore: onLearnMore }) => (
    <div
      data-testid="cloud-resource-disclosure-notice"
      className="flex flex-wrap items-center justify-between gap-1 border-t border-border bg-muted/30 px-2.5 py-1.5 text-sm text-muted-foreground"
    >
      <span>Uploaded files and connected resources are mounted in your cloud environment.</span>
      <button
        type="button"
        data-testid="cloud-resource-disclosure-learn-more"
        onClick={onLearnMore}
        className="cursor-pointer bg-transparent border-none p-0 text-sm font-medium text-link hover:underline"
      >
        Learn more
      </button>
    </div>
  );
  InteractiveFolderPickerContext = React.createContext(null);
  InteractiveFolderPickerContextProvider = ({ children: children }) => {
    var [activeFolderPicker, setActiveFolderPicker] = React.useState(null),
      show = React.useCallback(
        (options) =>
          new Promise((resolve) => {
            setActiveFolderPicker({
              options: options,
              resolve: resolve,
            });
          }),
        []
      ),
      value = React.useMemo(
        () => ({
          show: show,
          activeFolderPicker: activeFolderPicker,
          setActiveFolderPicker: setActiveFolderPicker,
        }),
        [show, activeFolderPicker, setActiveFolderPicker]
      );
    return (
      <InteractiveFolderPickerContext.Provider value={value}>
        {children}
      </InteractiveFolderPickerContext.Provider>
    );
  };
  useInteractiveFolderPicker = () => {
    var context = React.useContext(InteractiveFolderPickerContext);
    if (!context)
      throw Error(
        "useInteractiveFolderPicker must be used within InteractiveFolderPickerContextProvider"
      );
    return context;
  };
  QuickInputBoxContext = React.createContext(null);
  QuickInputBoxContextProvider = ({ children: children }) => {
    var [activeQuickInputBox, setActiveQuickInputBox] = React.useState(null),
      show = React.useCallback(
        (options) =>
          new Promise((resolve) => {
            setActiveQuickInputBox({
              options: options,
              resolve: resolve,
            });
          }),
        []
      ),
      cancel = React.useCallback(() => {
        if (activeQuickInputBox) {
          activeQuickInputBox.resolve(undefined);
          setActiveQuickInputBox(null);
        }
      }, [activeQuickInputBox]),
      value = React.useMemo(
        () => ({
          show: show,
          cancel: cancel,
          activeQuickInputBox: activeQuickInputBox,
          setActiveQuickInputBox: setActiveQuickInputBox,
        }),
        [show, cancel, activeQuickInputBox, setActiveQuickInputBox]
      );
    return <QuickInputBoxContext.Provider value={value}>{children}</QuickInputBoxContext.Provider>;
  };
  useQuickInputBox = () => {
    var context = React.useContext(QuickInputBoxContext);
    if (!context) throw Error("useQuickInputBox must be used within QuickInputBoxContextProvider");
    return context;
  };
  nextQuickPickId = 0;
  useQuickInputHelpers = () => {
    var { show: show } = useQuickInputBox(),
      { show: showInteractiveFolderPicker } = useInteractiveFolderPicker(),
      { show: showQuickPick } = useQuickPick(),
      recordError = useRecordError();
    return React.useMemo(
      () => ({
        showQuickInputBox: show,
        showInteractiveFolderPicker: showInteractiveFolderPicker,
        showQuickPick: showQuickPick,
        recordError: recordError,
      }),
      [show, showInteractiveFolderPicker, showQuickPick, recordError]
    );
  };
  AddProjectFolderButton = ({
    folders: folders,
    onAddFolder: onAddFolder,
    isCloudProject: isCloudProject,
    resourceCallbacks: resourceCallbacks,
  }) => {
    var showCloudResourceDisclosure = useFeatureManager(),
      addFolderFeature = showCloudResourceDisclosure
        .get("addWorkspaceFeatures")
        ?.find((item) => item.id === "add-folder"),
      buttonLabel = isCloudProject && !!resourceCallbacks.listAvailableResources;
    resourceCallbacks = useResourceProviders(resourceCallbacks.listResourceProviders);
    showCloudResourceDisclosure =
      isCloudProject &&
      (showCloudResourceDisclosure.get("projectsCustomizations")?.showCloudResourceDisclosure ??
        buttonLabel);
    buttonLabel = buttonLabel ? "Add Resource" : "Add Folder";
    var quickInputHelpers = useQuickInputHelpers(),
      { logEvent: logEvent } = useLogEvent(),
      {
        isOpen: isOpen,
        open: open,
        dismiss: dismiss,
        notifyResourceAdded: notifyResourceAdded,
      } = useCloudResourceDisclosure(showCloudResourceDisclosure),
      handleClick = React.useCallback(async () => {
        logEvent(analyticsEvents.PROJECT_ADD_FOLDER_CLICK);
        if (addFolderFeature) {
          let workspaceResult = await addFolderFeature.addWorkspace(quickInputHelpers);
          if (workspaceResult && workspaceResult.workspaceUri) {
            onAddFolder(workspaceResult.workspaceUri);
          }
        }
      }, [addFolderFeature, quickInputHelpers, logEvent, onAddFolder]),
      [open2, setOpen2] = React.useState(false);
    if (!isCloudProject && open2) {
      setOpen2(false);
    }
    var handleOpenChange = React.useCallback(
        (nextOpen) => {
          if (nextOpen) {
            logEvent(analyticsEvents.PROJECT_ADD_FOLDER_CLICK);
          }
          setOpen2(nextOpen);
        },
        [logEvent]
      ),
      handleAddFolder = React.useCallback(
        (uri, z) => {
          onAddFolder(uri, z);
          setOpen2(false);
          notifyResourceAdded();
        },
        [onAddFolder, notifyResourceAdded]
      );
    return (
      <div className="flex flex-col w-full">
        <div className="flex w-full">
          {isCloudProject ? (
            <AddResourcePopover
              open={open2}
              onOpenChange={handleOpenChange}
              trigger={
                <Button
                  size="md"
                  variant="secondary"
                  data-testid="project-add-folder-button"
                  className="!h-9 w-full !rounded-none"
                >
                  <SymbolIcon name="add" size={16} />
                  <span>{buttonLabel}</span>
                </Button>
              }
              onAddFolder={handleAddFolder}
              folders={folders}
              providers={resourceCallbacks}
            />
          ) : (
            <Button
              size="md"
              variant="secondary"
              data-testid="project-add-folder-button"
              onClick={handleClick}
              className="!h-9 w-full !rounded-none"
            >
              <SymbolIcon name="add" size={16} />
              <span>{buttonLabel}</span>
            </Button>
          )}
        </div>
        {showCloudResourceDisclosure && <CloudResourceDisclosureNotice onLearnMore={open} />}
        {showCloudResourceDisclosure && isOpen && (
          <CloudResourceDisclosureModal onDismiss={dismiss} />
        )}
      </div>
    );
  };
  AddResourcePopover = ({
    trigger: trigger,
    onAddFolder: onAddFolder,
    folders: folders,
    providers: providers,
    open: open,
    onOpenChange: onOpenChange,
    className: className,
  }) => (
    <Popover
      open={open}
      onOpenChange={onOpenChange}
      placement="bottom-start"
      matchTriggerWidth
      openOnMouseDown
    >
      <PopoverTrigger2 asChild>{trigger}</PopoverTrigger2>
      <PopoverContent
        matchTriggerWidth
        className={`border border-border rounded-lg shadow-lg bg-card overflow-hidden ${className || ""}`}
      >
        <div
          className="w-full"
          onPointerDown={(event) => {
            event.stopPropagation();
          }}
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          <AddResourceMenu
            onAddFolder={onAddFolder}
            onClose={
              onOpenChange
                ? () => {
                    onOpenChange(false);
                  }
                : undefined
            }
            folders={folders}
            providers={providers}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
  InlineEditableTitle = ({
    isEditing: isEditing,
    editValue: editValue,
    inputRef: inputRef,
    setEditValue: setEditValue,
    handleKeyDown: handleKeyDown,
    handleBlur: handleBlur,
    inputClassName: inputClassName,
    inputStyle: inputStyle,
    spanClassName: spanClassName,
    onDoubleClickSpan: onDoubleClickSpan,
    "aria-label": ariaLabel,
    ...restProps
  }) =>
    isEditing ? (
      <input
        ref={inputRef}
        value={editValue}
        aria-label={ariaLabel ?? "Edit title"}
        onChange={(event) => setEditValue(event.target.value)}
        onKeyDown={(event) => {
          event.stopPropagation();
          handleKeyDown(event);
        }}
        onBlur={handleBlur}
        onClick={(event) => event.stopPropagation()}
        onDoubleClick={(event) => event.stopPropagation()}
        className={joinClassNames(
          "bg-transparent outline-none border-none ring-0 shadow-none p-0 no-focus-ring",
          "focus:ring-0 focus:shadow-none focus:border-transparent",
          inputClassName
        )}
        style={inputStyle}
        maxLength={70}
        autoFocus
        onFocus={(event) => event.target.select()}
        data-testid="inline-edit-input"
      />
    ) : (
      <span
        onDoubleClick={onDoubleClickSpan}
        className={joinClassNames("truncate inline-block", spanClassName)}
        data-testid={restProps["data-testid"]}
      >
        {editValue}
      </span>
    );
  UnavailableFoldersContext = React.createContext(undefined);
  UnavailableFoldersProvider = ({ children: children }) => {
    var [unavailableResources, setUnavailableResources2] = React.useState({}),
      setUnavailableResources = React.useCallback((projectId, environmentId, folderUris) => {
        var environmentKey = environmentId ?? "";
        setUnavailableResources2((prev) => ({
          ...prev,
          [projectId]: {
            ...(prev[projectId] ?? {}),
            [environmentKey]: folderUris,
          },
        }));
      }, []);
    return (
      <UnavailableFoldersContext.Provider
        value={{
          unavailableResources: unavailableResources,
          setUnavailableResources: setUnavailableResources,
        }}
      >
        {children}
      </UnavailableFoldersContext.Provider>
    );
  };
  useUnavailableFolders = () => {
    var context = React.useContext(UnavailableFoldersContext);
    if (!context)
      throw Error("useUnavailableFolders must be used within an UnavailableFoldersProvider");
    return context;
  };
  useProjectUnavailableFolders = (projectId, environmentId) => {
    var { unavailableResources: unavailableResources } = useUnavailableFolders();
    return projectId
      ? (projectId = unavailableResources[projectId])
        ? (projectId[environmentId ?? ""] ?? [])
        : []
      : [];
  };
  useCurrentProjectResources = () => {
    var projectManagementService = useProjectManagementService(),
      currentProjectId = useCurrentProjectId(),
      projectId = React.useMemo(() => {
        if (currentProjectId) return currentProjectId;
      }, [currentProjectId]),
      projectStateProvider = React.useMemo(
        () => (projectId ? projectManagementService.getProjectStateProvider(projectId) : undefined),
        [projectId, projectManagementService]
      ),
      observableState = useObservableState(projectStateProvider),
      selectedEnvironmentId = useSelectedEnvironmentId(projectId);
    return React.useMemo(
      () =>
        observableState?.project
          ? selectedEnvironmentId
            ? (observableState.project.environments?.environments?.find(
                (environment) => environment.id === selectedEnvironmentId
              )?.resources?.resources ?? [])
            : (observableState.project.projectResources?.resources ?? [])
          : [],
      [observableState, selectedEnvironmentId]
    );
  };
  useSyncProjectUnavailableFolders = () => {
    var { setUnavailableResources: setUnavailableResources } = useUnavailableFolders(),
      projectManagementService = useProjectManagementService(),
      currentProjectId = useCurrentProjectId(),
      selector = useSelector(selectSidebarProjectIds),
      projectId = React.useMemo(
        () =>
          currentProjectId && selector.includes(currentProjectId) ? currentProjectId : undefined,
        [currentProjectId, selector]
      ),
      selectedEnvironmentId = useSelectedEnvironmentId(projectId),
      currentProjectResources = useCurrentProjectResources(),
      folderUris = React.useMemo(
        () => getFolderUrisFromResources(currentProjectResources),
        [currentProjectResources]
      );
    React.useEffect(() => {
      if (projectId && folderUris.length !== 0) {
        (async () => {
          let unavailableUris = [];
          for (let folderUri of folderUris)
            try {
              if (!(await projectManagementService.statFolder(folderUri))) {
                unavailableUris.push(folderUri);
              }
            } catch (error) {}
          setUnavailableResources(projectId, selectedEnvironmentId, unavailableUris);
        })();
      }
    }, [
      projectId,
      selectedEnvironmentId,
      folderUris,
      setUnavailableResources,
      projectManagementService,
    ]);
  };
  useSyncSettingsUnavailableFolders = () => {
    var { setUnavailableResources: setUnavailableResources } = useUnavailableFolders(),
      projectManagementService = useProjectManagementService(),
      selector = useSelector(selectSettingsContextProjectId),
      projectStateProvider = React.useMemo(
        () => (selector ? projectManagementService.getProjectStateProvider(selector) : undefined),
        [selector, projectManagementService]
      ),
      observableState = useObservableState(projectStateProvider),
      resources = React.useMemo(
        () => observableState?.project?.projectResources?.resources ?? [],
        [observableState]
      ),
      folderUris = React.useMemo(() => getFolderUrisFromResources(resources), [resources]);
    React.useEffect(() => {
      if (selector && folderUris.length !== 0) {
        (async () => {
          let unavailableUris = [];
          for (let folderUri of folderUris)
            try {
              if (!(await projectManagementService.statFolder(folderUri))) {
                unavailableUris.push(folderUri);
              }
            } catch (error) {}
          setUnavailableResources(selector, undefined, unavailableUris);
        })();
      }
    }, [selector, folderUris, setUnavailableResources, projectManagementService]);
  };
  useProjectConversationCounts = (projectId) => {
    var selector = useSelector(
        React.useCallback(
          (state) =>
            orSharedEmptyArray(
              projectId
                ? selectSidebarProjectSections(state).findLast((item) => item.id === projectId)
                    ?.conversationIds
                : undefined
            ),
          [projectId]
        ),
        equalityFn
      ),
      selector2 = useSelector(selectTrajectorySummaries);
    return React.useMemo(() => {
      var activeCount = 0,
        archivedCount = 0;
      for (let conversationId of selector) {
        if (selector2[conversationId]?.annotations?.archived) archivedCount++;
        else activeCount++;
      }
      return {
        activeCount: activeCount,
        archivedCount: archivedCount,
      };
    }, [selector, selector2]);
  };
  EMPTY_UPLOADING_FILE_IDS = new Set();
  useProjectResources = (projectId, projectManagementService) => {
    var uploadingFileIds = React.useMemo(
        () => projectManagementService?.getProjectStateProvider(projectId),
        [projectManagementService, projectId]
      ),
      observableState = useObservableState(uploadingFileIds),
      showNotification = useShowNotification(),
      recordError = useRecordError(),
      { logEvent: logEvent } = useLogEvent(),
      ref = React.useRef(0),
      [pendingUpdates, setPendingUpdates] = React.useState(null),
      persistedResources = React.useMemo(
        () => observableState?.project?.projectResources?.resources || [],
        [observableState?.project?.projectResources?.resources]
      ),
      resources = React.useMemo(() => {
        if (
          !pendingUpdates ||
          pendingUpdates.projectId !== projectId ||
          pendingUpdates.entries.length === 0
        )
          return persistedResources;
        var mergedResources = persistedResources;
        for (let entry of pendingUpdates.entries) {
          if (entry.removedKeys.size > 0) {
            mergedResources = mergedResources.filter(
              (item) => !entry.removedKeys.has(getResourceDedupeKey(item))
            );
          }
          for (let resource of entry.addedOrUpdated)
            mergedResources = upsertProjectResource(mergedResources, resource);
        }
        return mergedResources;
      }, [pendingUpdates, projectId, persistedResources]);
    uploadingFileIds = React.useMemo(() => {
      if (
        !pendingUpdates ||
        pendingUpdates.projectId !== projectId ||
        pendingUpdates.entries.length === 0
      )
        return EMPTY_UPLOADING_FILE_IDS;
      var set = new Set();
      for (let entry of pendingUpdates.entries) for (let fileId of entry.fileIds) set.add(fileId);
      return set.size > 0 ? set : EMPTY_UPLOADING_FILE_IDS;
    }, [pendingUpdates, projectId]);
    var isGoogle3Selected = React.useMemo(
        () => resources.some((item) => item.type.case === "google3"),
        [resources]
      ),
      folders = React.useMemo(
        () => getNormalizedFolderUris(resources).map(asWorkspaceUri),
        [resources]
      ),
      searchWorkspaceUris = React.useMemo(
        () => extractResourceFolderUris(resources, recordError),
        [resources, recordError]
      ),
      updateProject = React.useCallback(
        async (project, files) => {
          try {
            await projectManagementService?.updateProject(create(ProjectSchema, project), files);
          } catch (error) {
            undefined;
            recordError(uiErrorIds.PROJECT_FORM_SAVE_FAILED, error);
            showNotification({
              title: `Failed to save project: ${formatErrorMessage(error)}`,
              tag: "project-update-error",
            });
          }
        },
        [projectManagementService, showNotification, recordError]
      ),
      save = React.useCallback(
        async (updates = {}, files) => {
          if (observableState?.project) {
            var resources2 = updates.resources !== undefined ? updates.resources : resources,
              id = ++ref.current,
              map = new Map(resources.map((item) => [getResourceDedupeKey(item), item])),
              set = new Set(resources2.map(getResourceDedupeKey)),
              removedKeys = new Set(
                [...map.keys()].filter((item) => item.length > 0 && !set.has(item))
              ),
              addedOrUpdated = resources2.filter((item) => {
                var resourceDedupeKey = getResourceDedupeKey(item);
                return !resourceDedupeKey || map.get(resourceDedupeKey) !== item;
              }),
              fileIds = (files ?? []).map((item) => item.name).filter((item) => item.length > 0),
              pendingEntry = {
                id: id,
                addedOrUpdated: addedOrUpdated,
                removedKeys: removedKeys,
                fileIds: fileIds,
              };
            setPendingUpdates((prev) => ({
              projectId: projectId,
              entries: [...(prev?.projectId === projectId ? prev.entries : []), pendingEntry],
            }));
            var updatedProject = create(ProjectSchema, {
              ...observableState.project,
              projectResources: create(ResourcesSchema, {
                resources: resources2,
              }),
            });
            try {
              await updateProject(updatedProject, files);
            } finally {
              undefined;
              setPendingUpdates((entries) => {
                if (!entries || entries.projectId !== projectId) return null;
                entries = entries.entries.filter((entry) => entry.id !== id);
                return entries.length > 0
                  ? {
                      projectId: projectId,
                      entries: entries,
                    }
                  : null;
              });
            }
          }
        },
        [observableState, projectId, resources, updateProject]
      ),
      handleRemoveFolder = React.useCallback(
        async (z) => {
          if (observableState) {
            var resources2 = removeProjectResource(resources, z);
            await save({
              resources: resources2,
            });
            logEvent(analyticsEvents.PROJECT_FOLDER_REMOVED, {
              extra: {
                num_workspaces: String(resources2.length),
              },
            });
          }
        },
        [logEvent, observableState, resources, save]
      ),
      removeGoogle3 = React.useCallback(async () => {
        let resources2 = removeGoogle3ProjectResources(resources);
        await save({
          resources: resources2,
        });
        logEvent(analyticsEvents.PROJECT_FOLDER_REMOVED, {
          extra: {
            num_workspaces: String(resources2.length),
          },
        });
      }, [logEvent, resources, save]);
    return {
      folders: folders,
      searchWorkspaceUris: searchWorkspaceUris,
      handleRemoveFolder: handleRemoveFolder,
      isGoogle3Selected: isGoogle3Selected,
      removeGoogle3: removeGoogle3,
      save: save,
      resources: resources,
      uploadingFileIds: uploadingFileIds,
    };
  };
  DeleteProjectModal = ({
    isOpen: isOpen,
    projectName: projectName,
    onClose: onClose,
    onConfirm: onConfirm,
    activeConversationCount: activeConversationCount,
    archivedConversationCount: archivedConversationCount,
  }) => {
    var projectTerminology = useProjectTerminology(),
      { logEvent: logEvent } = useLogEvent(),
      handleSubmit = React.useCallback(() => {
        logEvent(analyticsEvents.PROJECT_DELETE_CONFIRM);
        onConfirm();
      }, [logEvent, onConfirm]),
      handleClose = React.useCallback(() => {
        logEvent(analyticsEvents.PROJECT_DELETE_CANCEL);
        onClose();
      }, [logEvent, onClose]),
      conversationCountText = React.useMemo(
        () =>
          formatProjectConversationCounts({
            activeCount: activeConversationCount,
            archivedCount: archivedConversationCount,
          }),
        [activeConversationCount, archivedConversationCount]
      );
    return (
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        onSubmit={handleSubmit}
        title={`Delete ${projectTerminology.capitalized}`}
        className="rounded-md max-w-md"
      >
        <div>
          <p className="text-foreground opacity-80 leading-relaxed mb-3">
            {"Are you sure you want to delete the "}
            {projectTerminology.lowercase} <strong>{projectName}</strong>?
          </p>
          {conversationCountText && (
            <p className="text-foreground opacity-80 leading-relaxed mb-4">
              {"This will permanently delete "}
              <strong>{conversationCountText}</strong> {"within it."}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button size="md" variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button size="md" variant="destructive" onClick={handleSubmit} data-autofocus="true">
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    );
  };
  useCallback = React.useCallback;
  useEffect = React.useEffect;
  useMemo = React.useMemo;
  useState = React.useState;
  EMPTY_ID_SET = new Set();
  SettingsSidebar = React.memo(function () {
    var versionInfo = useFeatureManager(),
      hideProjects = !!versionInfo.get("settings")?.hideProjects,
      selector = useSelector(selectActiveSettingsScreen),
      selector2 = useSelector(selectSettingsWorkspaceUri),
      projectManagementService = useProjectManagementService(),
      {
        sharedNavItems: sharedNavItems,
        globalScreens: globalScreens,
        workspaces: workspaces,
        showWorkspacesSection: showWorkspacesSection,
      } = useSettingsNavigationItems(),
      selector3 = useSelector(selectSidebarProjectIds),
      observableState = useObservableState(projectManagementService.projectsStateProvider),
      archivedProjectIds = useArchivedProjectIds(),
      showOutsideProjectNav = useObservableState(
        React.useMemo(
          () => projectManagementService.getProjectStateProvider("outside-of-project"),
          [projectManagementService]
        )
      );
    showOutsideProjectNav = shouldShowOutsideProjectNav(
      showOutsideProjectNav,
      observableState ?? [],
      versionInfo.get("commandSetupScript")?.enabled ?? false
    );
    var selector4 = useSelector(selectSettingsContextProjectId),
      selector5 = useSelector(selectSettingsProjectId),
      [showAllProjects, setShowAllProjects] = React.useState(false),
      [isOpen, setIsOpen] = React.useState(false),
      DebugBundleModal = useBuildBindings()?.debugTools?.DebugBundleModal,
      showFeedbackScreen = versionInfo.settings.isScreenVisible("Provide Feedback"),
      showDebugBundle = versionInfo.get("debugBundle")?.enabled ?? false,
      context = React.useContext(AgentServiceContext),
      id = !!context?.createDebugBundle && !!context?.uploadToDrive;
    showDebugBundle = showDebugBundle && id && !!DebugBundleModal;
    id = useStableUuid();
    var nonWorkspaceProjectIds = React.useMemo(() => {
        if (!observableState) return selector3;
        var set = new Set(
          observableState
            .filter((item) => item.project?.isWorkspaceOnly)
            .map((item) => item.project.id)
        );
        return selector3.filter((item) => !set.has(item));
      }, [selector3, observableState]),
      emptySidecarProjectIds = useEmptySidecarProjectIds(),
      visibleProjectIds = React.useMemo(
        () =>
          filterVisibleProjectIds(
            nonWorkspaceProjectIds,
            archivedProjectIds,
            emptySidecarProjectIds,
            selector4
          ),
        [nonWorkspaceProjectIds, archivedProjectIds, emptySidecarProjectIds, selector4]
      ),
      displayedProjectIds = React.useMemo(() => {
        if (showAllProjects || visibleProjectIds.length <= 3) return visibleProjectIds;
        var slicedProjectIds = visibleProjectIds.slice(0, 3);
        if (selector4) {
          let contextProjectId = visibleProjectIds.find((item) => item === selector4);
          if (contextProjectId && !slicedProjectIds.includes(contextProjectId))
            return [...slicedProjectIds, contextProjectId];
        }
        return slicedProjectIds;
      }, [visibleProjectIds, showAllProjects, selector4]),
      showAccountNav = sharedNavItems.includes("Account");
    versionInfo = versionInfo.get("jetboxVersionInfo");
    var dispatch = useDispatch(),
      noWorkspaceSelected = !selector2;
    return (
      <div className="h-full w-full flex flex-col bg-sidebar" data-testid="settings-sidebar">
        <div className="flex-1 flex flex-col gap-1 py-3 overflow-y-auto">
          <div className="px-4">
            <h1 className="m-0 text-sm font-medium text-muted-foreground select-none">Settings</h1>
          </div>
          <div className="flex flex-col gap-0.5">
            {globalScreens.map((text) => (
              <SettingsNavItem
                key={text}
                text={text}
                label={getSettingsScreenLabel(text)}
                onClick={() => {
                  dispatch(setActiveScreen(text));
                }}
                isActive={noWorkspaceSelected && selector === text}
              />
            ))}
          </div>
          {showWorkspacesSection && (
            <>
              <div className="px-4 mt-2">
                <h2 className="m-0 text-sm font-medium text-muted-foreground select-none">
                  Workspaces
                </h2>
              </div>
              <div className="flex flex-col gap-0.5">
                {workspaces.map((item) => (
                  <SettingsNavItem
                    key={item.uri}
                    text={item.name}
                    onClick={() => {
                      dispatch(
                        navigateToWorkspaceScreen({
                          workspaceUri: item.uri,
                        })
                      );
                    }}
                    isActive={selector2 === item.uri}
                  />
                ))}
              </div>
            </>
          )}
          {!hideProjects && visibleProjectIds.length > 0 && (
            <>
              <div className="px-4 mt-2">
                <h2 className="m-0 text-sm font-medium text-muted-foreground select-none">
                  Projects
                </h2>
              </div>
              <div className="flex flex-col gap-0.5">
                {displayedProjectIds.map((projectId) => (
                  <ProjectSettingsNavItem key={projectId} projectId={projectId} />
                ))}
                {visibleProjectIds.length > 3 && (
                  <button
                    type="button"
                    className="text-sm text-muted-foreground hover:text-foreground mx-4 py-1 cursor-pointer border-none bg-transparent text-left transition-colors select-none hover:underline font-medium outline-none"
                    onClick={() => {
                      setShowAllProjects(!showAllProjects);
                    }}
                  >
                    {showAllProjects ? "Show Less" : "Show All"}
                  </button>
                )}
              </div>
            </>
          )}
          {showOutsideProjectNav && (
            <>
              <div className="px-4 mt-2">
                <h2 className="m-0 text-sm font-medium text-muted-foreground select-none">
                  Not in Project
                </h2>
              </div>
              <div className="flex flex-col gap-0.5">
                <SettingsNavItem
                  text="Conversations"
                  onClick={() => {
                    dispatch(
                      navigateToProjectScreen({
                        projectId: "outside-of-project",
                      })
                    );
                  }}
                  isActive={selector5 === "outside-of-project"}
                />
              </div>
            </>
          )}
          <div className="flex-1" />
          {versionInfo && <SettingsVersionBadge versionInfo={versionInfo} />}
        </div>
        {showAccountNav && (
          <div className="flex flex-col border-t border-solid border-sidebar-border py-2">
            <AccountSettingsNavItem
              isActive={noWorkspaceSelected && selector === "Account"}
              onClick={() => {
                dispatch(setActiveScreen("Account"));
              }}
            />
          </div>
        )}
        {showDebugBundle &&
          isOpen &&
          context &&
          DebugBundleModal &&
          React.createElement(DebugBundleModal, {
            isOpen: isOpen,
            onClose: () => {
              setIsOpen(false);
            },
          })}
      </div>
    );
  });
  SettingsNavItem = ({
    text: text,
    label: label,
    onClick: onClick,
    isActive: isActive,
    rightAction: rightAction,
    className: className,
  }) => (
    <div className={joinClassNames("relative group/nav-item mx-2", className)}>
      <button
        type="button"
        data-testid={`settings-nav-item-${text}`}
        className={joinClassNames(
          "flex items-center gap-1.5 w-full px-2 py-1 rounded-lg cursor-pointer border-none text-left transition-all outline-none",
          rightAction ? "pr-8" : "",
          isActive ? "bg-sidebar-secondary" : "hover:bg-sidebar-muted"
        )}
        onClick={onClick}
      >
        <span
          className={joinClassNames(
            "transition-colors select-none truncate flex-1",
            isActive
              ? "text-foreground"
              : "text-secondary-foreground group-hover/nav-item:text-foreground"
          )}
        >
          {label ?? text}
        </span>
      </button>
      {rightAction && (
        <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
          {rightAction}
        </div>
      )}
    </div>
  );
  ProjectSettingsNavItem = ({ projectId: projectId }) => {
    var sidebarProjectLabel = useSidebarProjectLabel(projectId),
      isActive = useSelector(selectSettingsProjectId),
      projectStateProvider = useProjectManagementService(),
      dispatch = useDispatch();
    isActive = isActive === projectId;
    projectStateProvider = projectId
      ? projectStateProvider.getProjectStateProvider(projectId)
      : undefined;
    return useObservableState(projectStateProvider)?.project?.isWorkspaceOnly ? null : (
      <SettingsNavItem
        text={sidebarProjectLabel ?? "Project"}
        onClick={() => {
          if (projectId) {
            dispatch(
              navigateToProjectScreen({
                projectId: projectId,
              })
            );
          }
        }}
        isActive={isActive}
      />
    );
  };
  SplitPane = React.forwardRef(
    (
      {
        axis: axis,
        sizingStrategy: sizingStrategy,
        first: first,
        second: second,
        animate: animate,
        isMaximized: isMaximized,
        isFocusable: isFocusable,
        onClick: onClick,
        minSize: minSize,
        maxSize: maxSize,
        minFillSize: minFillSize,
        sash: sash,
        testId: testId,
        hideSashLine = false,
        peek: peek,
        peekSize: peekSize,
        threeLayerSlide = false,
      },
      currentRef
    ) => {
      var isHorizontal = axis === 0;
      axis = sizingStrategy.for === "first";
      var isOpen = usePrefersReducedMotion(),
        effectiveMaximized =
          typeof document !== "undefined" &&
          document.body?.getAttribute("data-has-browser-hole") === "true",
        hasThreeLayerBrowserHole =
          threeLayerSlide &&
          effectiveMaximized &&
          document.body?.getAttribute("data-has-three-layer-browser-hole") === "true",
        shouldAnimate =
          !!animate &&
          !isOpen &&
          !(effectiveMaximized && !hasThreeLayerBrowserHole) &&
          peek !== "vanished";
      isOpen = sizingStrategy.size > 0;
      effectiveMaximized = !(!isMaximized || !isOpen);
      isMaximized = shouldAnimate && peek === undefined;
      var [panelTransition, setPanelTransition] = React.useState(IDLE_PANEL_TRANSITION),
        [prevState, setPrevState] = React.useState({
          isOpen: isOpen,
          effectiveMaximized: effectiveMaximized,
        }),
        wasMaximizedOnClose = panelTransition;
      if (isOpen !== prevState.isOpen || effectiveMaximized !== prevState.effectiveMaximized) {
        setPrevState({
          isOpen: isOpen,
          effectiveMaximized: effectiveMaximized,
        });
        var wasMaximizedThreeLayerOnClose =
          prevState.effectiveMaximized ||
          panelTransition.kind === "restoring" ||
          panelTransition.wasMaximizedOnClose;
        wasMaximizedOnClose = !isOpen && wasMaximizedThreeLayerOnClose;
        wasMaximizedOnClose = isMaximized
          ? {
              kind: isOpen
                ? effectiveMaximized
                  ? "maximizing"
                  : wasMaximizedThreeLayerOnClose
                    ? "restoring"
                    : "opening"
                : "closing",
              wasMaximizedOnClose: wasMaximizedOnClose,
              wasMaximizedThreeLayerOnClose: wasMaximizedOnClose && hasThreeLayerBrowserHole,
            }
          : IDLE_PANEL_TRANSITION;
        setPanelTransition(wasMaximizedOnClose);
      } else if (!(wasMaximizedOnClose.kind === null || isMaximized)) {
        wasMaximizedOnClose = IDLE_PANEL_TRANSITION;
        setPanelTransition(IDLE_PANEL_TRANSITION);
      }
      var kind = wasMaximizedOnClose.kind;
      wasMaximizedThreeLayerOnClose = wasMaximizedOnClose.wasMaximizedThreeLayerOnClose;
      var isOverlay =
          effectiveMaximized || kind === "restoring" || wasMaximizedOnClose.wasMaximizedOnClose,
        isThreeLayerSlideActive = hasThreeLayerBrowserHole || wasMaximizedThreeLayerOnClose;
      isMaximized = effectiveMaximized ? "true" : undefined;
      var ref2 = React.useRef(null),
        ref3 = React.useRef({
          kind: kind,
          isOverlay: isOverlay,
        });
      React.useLayoutEffect(() => {
        var prevTransition = ref3.current;
        ref3.current = {
          kind: kind,
          isOverlay: isOverlay,
        };
        var paneElement = ref2.current;
        if (
          paneElement &&
          isThreeLayerSlideActive &&
          kind === "maximizing" &&
          prevTransition.kind === null &&
          !prevTransition.isOverlay
        ) {
          paneElement.style.clipPath = "inset(0% 0% 0% 0%)";
          paneElement.ownerDocument.defaultView?.getComputedStyle(paneElement).clipPath;
          paneElement.style.clipPath = "";
        }
      }, [kind, isOverlay, isThreeLayerSlideActive]);
      React.useEffect(() => {
        if (panelTransition.kind !== null) {
          var timeoutId = setTimeout(() => {
            setPanelTransition(IDLE_PANEL_TRANSITION);
          }, 550);
          return () => {
            clearTimeout(timeoutId);
          };
        }
      }, [panelTransition.kind, isOpen, effectiveMaximized]);
      wasMaximizedOnClose = sizingStrategy.size;
      var effectiveSize = wasMaximizedOnClose > 0 ? wasMaximizedOnClose : peekSize,
        [lastSize, setLastSize] = React.useState(
          () => effectiveSize ?? (sizingStrategy.unit === "%" ? 40 : 300)
        );
      if (effectiveSize && effectiveSize !== lastSize) {
        setLastSize(effectiveSize);
      }
      var ref4 = React.useRef(null),
        ref = React.useRef(null);
      peekSize = React.useCallback(
        (current) => {
          ref4.current = current;
          if (typeof currentRef === "function") {
            currentRef(current);
          } else {
            if (currentRef) {
              currentRef.current = current;
            }
          }
        },
        [currentRef]
      );
      var splitSizedId = React.useId(),
        needsRootSizeVar =
          sizingStrategy.unit === "%" ||
          minSize !== undefined ||
          maxSize !== undefined ||
          minFillSize !== undefined ||
          (hasThreeLayerBrowserHole && effectiveMaximized) ||
          wasMaximizedThreeLayerOnClose;
      useSplitRootSizeVar(ref4, ref, isHorizontal, needsRootSizeVar);
      var clampedSize = formatCssClampedSize(
        sizingStrategy.unit === "%"
          ? `calc(var(--split-root-size, 100%) * ${lastSize} / 100)`
          : `${lastSize}px`,
        minSize,
        maxSize,
        minFillSize,
        "var(--split-root-size, 100%)",
        sash ? 1 : 0
      );
      minSize = computeSplitPaneStyles(
        isHorizontal,
        sizingStrategy,
        shouldAnimate,
        minSize,
        maxSize,
        minFillSize,
        isOverlay,
        effectiveMaximized,
        !!sash,
        hideSashLine,
        peek,
        kind,
        isThreeLayerSlideActive
      );
      maxSize = (event) => {
        if (!(
          panelTransition.kind === null ||
          event.target !== event.currentTarget ||
          (event.propertyName !== "width" && event.propertyName !== "height")
        )) {
          setPanelTransition(IDLE_PANEL_TRANSITION);
        }
      };
      var width =
          isOverlay && sizingStrategy.size > 0
            ? "100%"
            : wasMaximizedThreeLayerOnClose
              ? "var(--split-root-size, 100%)"
              : clampedSize,
        hasPeek = peek !== undefined;
      minFillSize = axis ? hasPeek || (isOpen && kind === null) : !hasPeek;
      var isPeekClosed = sizingStrategy.size <= 0 && peek !== "open",
        slideEdge = isHorizontal
          ? minFillSize
            ? "left"
            : "right"
          : minFillSize
            ? "top"
            : "bottom";
      minFillSize = (paneContent) => (
        <div
          data-split-sized={needsRootSizeVar ? splitSizedId : undefined}
          style={
            animate
              ? {
                  position: "absolute",
                  ...(isHorizontal
                    ? {
                        width: width,
                        height: "100%",
                        top: 0,
                      }
                    : {
                        height: width,
                        width: "100%",
                        left: 0,
                      }),
                  [slideEdge]: hasPeek && isPeekClosed ? `calc(-1 * ${clampedSize})` : 0,
                  ...(hasPeek && {
                    pointerEvents: peek === "open" ? "none" : undefined,
                    transition: shouldAnimate
                      ? peek === "open"
                        ? `${slideEdge} var(--peek-enter) var(--ease-cubic-out)`
                        : peek === "closed"
                          ? `${slideEdge} var(--peek-exit) cubic-bezier(0.4, 0, 1, 1)`
                          : `${slideEdge} 500ms var(--ease-expo-out)`
                      : undefined,
                  }),
                  zIndex: 10,
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: isHorizontal ? "row" : "column",
                }
              : {
                  display: "flex",
                  flexDirection: isHorizontal ? "row" : "column",
                  width: "100%",
                  height: "100%",
                }
          }
          className="h-full w-full"
        >
          {paneContent}
          {needsRootSizeVar && (
            <style
              ref={ref}
            >{`[data-split-sized="${splitSizedId.replace(/["\\]/g, "\\$&")}"] {}`}</style>
          )}
        </div>
      );
      hasThreeLayerBrowserHole = !isOverlay && sizingStrategy.size > 0;
      isOpen = isHorizontal ? (axis ? "left" : "right") : axis ? "top" : "bottom";
      return (
        <div
          ref={peekSize}
          data-split-root="true"
          data-split-transition={kind ?? undefined}
          data-split-three-layer-slide={threeLayerSlide ? "true" : undefined}
          data-testid={testId}
          className={joinClassNames(
            "relative flex w-full h-full outline-none",
            isHorizontal ? "" : "flex-col"
          )}
          tabIndex={isFocusable ? 0 : undefined}
          onClick={onClick}
        >
          <div
            ref={axis ? undefined : ref2}
            style={minSize.first}
            className="flex"
            data-split-overlaid={axis ? undefined : isMaximized}
            data-split-fill-edge={axis ? undefined : isOpen}
            onTransitionEnd={axis ? maxSize : undefined}
          >
            {axis ? minFillSize(first) : first}
          </div>
          {sash && (
            <div
              data-split-sash="true"
              className={joinClassNames(
                "flex-shrink-0 relative z-30",
                hideSashLine ? "bg-transparent" : "bg-border",
                isHorizontal
                  ? hasThreeLayerBrowserHole
                    ? "w-[1px] h-full"
                    : "w-0 h-full"
                  : hasThreeLayerBrowserHole
                    ? "h-[1px] w-full"
                    : "h-0 w-full"
              )}
              style={
                isOverlay
                  ? {
                      visibility: "hidden",
                    }
                  : undefined
              }
            >
              {sizingStrategy.size > 0 && sash}
            </div>
          )}
          <div
            ref={axis ? ref2 : undefined}
            style={minSize.second}
            data-split-overlaid={axis ? isMaximized : undefined}
            data-split-fill-edge={axis ? isOpen : undefined}
            onTransitionEnd={axis ? undefined : maxSize}
          >
            {axis ? second : minFillSize(second)}
          </div>
        </div>
      );
    }
  );
  IDLE_PANEL_TRANSITION = {
    kind: null,
    wasMaximizedOnClose: false,
    wasMaximizedThreeLayerOnClose: false,
  };
  splitRootSizeSheetCache = new WeakMap();
  SettingsView = ({ targetSection: targetSection } = {}) => {
    useScrollToSettingsSection(targetSection);
    var dispatch = useDispatch(),
      screen = useSelector(selectActiveSettingsScreen),
      selector = useSelector(selectSettingsWorkspaceUri),
      selector2 = useSelector(selectSettingsContextProjectId),
      JetskiChatScreen = useBuildBindings()?.internalModalsOnboarding?.JetskiChatScreen,
      modalFullScreen = useFeatureManager(),
      showFeedbackScreen = modalFullScreen.settings.isScreenVisible("Provide Feedback"),
      showJetskiChatScreen = modalFullScreen.settings.isScreenVisible("Jetski Chat"),
      { showBrowserSettingsScreen: showBrowserSettingsScreen } = useBrowserSettingsVisibility(),
      navigation = useSettingsFeature(),
      hostScreen = HOST_SETTINGS_SCREENS.includes(screen)
        ? getVisibleHostScreen(navigation, modalFullScreen.settings, screen)
        : undefined;
    navigation = useSelector(selectSettingsNavigationTimestamp);
    modalFullScreen = modalFullScreen.get("settingsNavigation")?.modalFullScreen === true;
    React.useEffect(() => {
      if (!(showFeedbackScreen || screen !== "Provide Feedback")) {
        dispatch(setActiveScreen("Account"));
      }
    }, [dispatch, showFeedbackScreen, screen]);
    React.useEffect(() => {
      if (!(showBrowserSettingsScreen || screen !== "Browser")) {
        dispatch(setActiveScreen("General"));
      }
    }, [dispatch, showBrowserSettingsScreen, screen]);
    React.useEffect(() => {
      if (!((showJetskiChatScreen && JetskiChatScreen) || screen !== "Jetski Chat")) {
        dispatch(setActiveScreen("General"));
      }
    }, [dispatch, showJetskiChatScreen, JetskiChatScreen, screen]);
    React.useEffect(() => {
      if (!hostScreen && HOST_SETTINGS_SCREENS.includes(screen)) {
        dispatch(setActiveScreen("General"));
      }
    }, [dispatch, hostScreen, screen]);
    var { scrollRef: scrollRef, overflow: overflow, onScroll: onScroll } = useScrollOverflow(),
      viewportRef = React.useRef(null),
      ref = React.useCallback(
        (current) => {
          viewportRef.current = current;
          scrollRef(current);
        },
        [scrollRef]
      ),
      analyticsService = useAnalyticsService();
    React.useEffect(() => {
      analyticsService.fireEvent("settings_page_viewed", {
        extra: {
          screen: screen,
        },
      });
    }, [analyticsService, screen]);
    return useIsMobileLayout() ? (
      <MobileSettingsView />
    ) : (
      <div className="relative w-full h-full flex flex-col overflow-hidden">
        {modalFullScreen && <SettingsMobileDrawerHeader />}
        <div className="flex-1 min-h-0 w-full relative">
          <SplitPane
            axis={0}
            sizingStrategy={{
              size: modalFullScreen ? 0 : 200,
              for: "first",
            }}
            first={!modalFullScreen && <SettingsSidebar />}
            second={
              <div className="relative w-full h-full min-h-0 flex-grow flex flex-col">
                <div
                  ref={ref}
                  onScroll={onScroll}
                  className="flex w-full h-full overflow-auto min-h-0"
                  style={{
                    maskImage:
                      overflow.top && overflow.bottom
                        ? "linear-gradient(to bottom, transparent, black 8px, black calc(100% - 8px), transparent)"
                        : overflow.top
                          ? "linear-gradient(to bottom, transparent, black 8px)"
                          : overflow.bottom
                            ? "linear-gradient(to bottom, black calc(100% - 8px), transparent)"
                            : undefined,
                  }}
                >
                  <div className="grow w-full">
                    <SettingsErrorCard />
                    {selector ? (
                      <WorkspaceSettingsPage />
                    ) : (
                      <>
                        {selector2 && (
                          <div
                            style={{
                              display:
                                screen === "Project General" ||
                                screen === "Project Folders" ||
                                screen === "Project Agent"
                                  ? "block"
                                  : "none",
                            }}
                          >
                            <ProjectSettingsPage />
                          </div>
                        )}
                        <div
                          style={{
                            display: screen === "Account" ? "block" : "none",
                          }}
                        >
                          <AccountSettingsPage isActive={screen === "Account"} />
                        </div>
                        <div
                          style={{
                            display: screen === "General" ? "block" : "none",
                          }}
                        >
                          <GeneralSettingsPage
                            targetSection={targetSection}
                            isActive={screen === "General"}
                          />
                        </div>
                        <div
                          style={{
                            display: screen === "Appearance" ? "block" : "none",
                          }}
                        >
                          <AppearanceSettingsPage />
                        </div>
                        {hostScreen &&
                          React.createElement(hostScreen, {
                            key: screen,
                            navigation: navigation,
                          })}
                        {showJetskiChatScreen && JetskiChatScreen && (
                          <div
                            style={{
                              display: screen === "Jetski Chat" ? "block" : "none",
                            }}
                          >
                            {React.createElement(JetskiChatScreen, null)}
                          </div>
                        )}
                        <div
                          style={{
                            display: screen === "Notifications" ? "block" : "none",
                          }}
                        >
                          <NotificationsSettingsPage />
                        </div>
                        <div
                          style={{
                            display: screen === "Customizations" ? "block" : "none",
                          }}
                        >
                          <CustomizationsSettingsPage />
                        </div>
                        {showBrowserSettingsScreen && (
                          <div
                            style={{
                              display: screen === "Browser" ? "block" : "none",
                            }}
                          >
                            <BrowserSettingsPage />
                          </div>
                        )}
                        <div
                          style={{
                            display: screen === "Bypass" ? "block" : "none",
                          }}
                        >
                          <BypassSettingsPage />
                        </div>
                        <div
                          style={{
                            display: screen === "App" ? "block" : "none",
                          }}
                        >
                          <ApplicationSettingsPage />
                        </div>
                        {showFeedbackScreen && (
                          <div
                            style={{
                              display: screen === "Provide Feedback" ? "block" : "none",
                            }}
                          >
                            <ProvideFeedbackSettingsScreen />
                          </div>
                        )}
                        <div
                          style={{
                            display: screen === "Shortcuts" ? "block" : "none",
                          }}
                        >
                          <ShortcutsSettingsScreen isActive={screen === "Shortcuts"} />
                        </div>
                        <div
                          style={{
                            display: screen === "Models" ? "block" : "none",
                          }}
                        >
                          <ModelsSettingsPage isActive={screen === "Models"} />
                        </div>
                        <div
                          style={{
                            display: screen === "Developer" ? "block" : "none",
                          }}
                        >
                          <DeveloperSettingsPage />
                        </div>
                        {screen === "Running" && <RunningItemsSettingsScreen />}
                      </>
                    )}
                  </div>
                </div>
                <OverlayScrollbar viewportRef={viewportRef} />
              </div>
            }
          />
        </div>
      </div>
    );
  };
}
