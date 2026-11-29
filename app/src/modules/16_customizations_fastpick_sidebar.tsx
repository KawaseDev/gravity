// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (16_customizations_fastpick_sidebar)
 * Description: Customizations store, FastPick command palette, sidebar
 * Top-level functions: 460 | JSX elements: 284 | Exports: 328 | Imports from 15 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  normalizeSliceRange,
  codeiumCommonPb,
  file_google_protobuf_any,
  clone,
  toBinary,
  enumDesc,
  identity,
  create,
  fromBinary,
  fileDesc,
  messageDesc,
  BinaryReader,
  useAgentManagerServices,
  useAgentManagerServicesContext,
  useToolkitServicesContext,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  findTurnIndexForStep,
  fileDiffUrisSelector,
  selectCostSummary,
  isAgentStateRunning,
  COMMAND_ANALYTICS_EVENT_MAP,
  selector5,
  uuidGlobalRegex,
  selector2,
  BRAIN_DIR_PATH_SEGMENTS,
  getEffectiveStepCase,
  artifactSnapshotsSelector,
  analyticsEvents,
  isPlannerResponseError,
  uiErrorIds,
  markPerfEvent,
  generateUuid,
  Emitter3,
  parseUri,
  geminiCoderTrajectoryPb,
  isWindowsPlatform,
  anyPack,
  anyUnpack,
  timestampFromDate,
  WINDOWS_INVALID_FILE_CHARS,
  UNIX_INVALID_FILE_CHARS,
  WINDOWS_FORBIDDEN_NAMES,
  selector4,
  timestampDate,
  selector9,
  timestampMs,
  UriUtils,
  platformBasename,
  selectTerminationReason,
  equals,
  selector6,
  normalizeUri2,
  tryNormalizeUri,
  selectLastStepError,
  areUrisEqual,
  normalizeUriKey,
  toFileUri,
  tryToFileUri,
  matchUriAuthority,
  jetskiCortexPb,
} from "./04_protobuf_xstate_diff";
import {
  CustomThemeSeedsSchema,
  isDefaultGroupByNone,
  isPlainObject4,
  CONTRAST_SURFACE_PRESETS,
  PluginFacetSchema,
  isPlaceholderCascadeId,
  SkillFacetSchema,
  MarketplaceCustomizationSchema,
  WatchVersionControlStateRequestSchema,
  asWorkspaceUri,
  DARK_SEMANTIC_COLORS,
  prefixParentBaseUrl,
  DARK_CHART_COLORS,
  useFeatureManager,
  LIGHT_SEMANTIC_COLORS,
  LIGHT_CHART_COLORS,
  useLatestRef4,
  ATOM_ONE_LIGHT_THEME,
  runtimeHosts,
  usePersistentState,
  ATOM_ONE_DARK_THEME,
  ResourceSchema,
  matchesRuntimeHost,
  isPwaRuntimeHost,
  ProjectSchema,
  options3,
  consumeStreamWithRetry,
  useVisualViewportHeight,
  stringifyWithBigInt,
  joinClassNames,
  AgentBrowserWireResponseSchema,
  deriveOwnedStateProvider,
  observableState3,
  getHostTheme,
  subscribeHostTheme,
  matchesCommandKeybinding,
  formatCommandKeybinding,
  UserConfigSchema,
  InteractionSchema,
  NUXInteractionSchema,
  PluginUserConfigSchema,
  findErrorInfoDetails,
  GitFolderSchema,
  HandleScreenRecordingRequestSchema,
  Code,
  GetAgentScriptsResponseSchema,
  connectErrorFrom,
  ConnectError,
  VcsWorkspaceStateSchema,
  prefixRemoteControlPath,
  parseSchemeHandlerTarget,
  PluginSchema,
  JetboxWriteStateRequestSchema,
  createClient,
  FileSystemError,
  ObservableState,
  parseValidatedJson,
} from "./05_connectrpc_services";
import {
  selectSidebarProjectSections,
  selectActiveOrParentCascadeId,
  selectIsSideBarOpen,
  $getRoot,
  getTabConversationId,
  setAgentScriptItem,
  selectIsConversationCreating,
  setAgentCustomizationPath,
  isCoordinatorSummary,
  setCrossWindowBrowserOwner,
  selectAgentCustomizationPath,
  slice,
  clearCrossWindowBrowserOwners,
  $getSelection,
  sanitizeUrl,
  unregisterStartingConversation,
  setActiveTab,
  createAsyncThunk,
  setBottomPanelOpen,
  selectInheritedBrowserTabs,
  clearPaneData,
  initialState2,
  map2,
  selectIsBottomPanelOpen,
  editFileComment,
  isPersistentTab,
  createPanelScope,
  selectConversationProjectMap,
  getRpcValidationUrl,
  requestSidePanelFocus,
  isBrowserSubagent,
  isInsufficientCreditsError,
  applyStreamBatch,
  resolveRootConversationId,
  getSidePanelPane,
  selectVisibleProjectConversations,
  setLinkHrefAndRel,
  getRpcAppealErrorInfo,
  applyOptimisticAnnotation,
  getPanelScopeKey,
  extractRpcUiMessage,
  initialTrajectorySummariesState,
  useOnboardingProvider,
  restoreCommentsState,
  windowOpen,
  selectCrossWindowBrowserOwner,
  getTrajectorySummary,
  selectCurrentAuthState,
  setSidePanelOpen,
  clearContent,
  setContent2,
  reopenClosedTab,
  setElementPrefixedAttribute,
  setActiveTab2,
  openNewTabView,
  ReactReduxContext,
  selectSidebarProjectEntries,
  tabIdPrefixes,
  selectConversationWorkspaceUri,
  useStore,
  useSidebarProjectLabel,
  getRootSidePanelBrowserTabs,
  selectStartingConversationIds,
  useDispatch,
  useExtensionBridgeClient,
  reviewChanges,
  isStartingConvoFailedOrCancelled,
  selectSidePanelFileUris,
  useSelector,
  useExtensionRouter,
  stripErrorId,
  selectDeleteOnCancel,
  useObservableSelector,
  formatErrorMessage,
  getTerminalTabId,
  useStoreState,
  parseTerminalTabId,
  useObservableState,
  tabId,
  SettingsContext,
  selectIsConversationPaneOpen,
  openUrlInNewTab,
  getSideQuestionDraftScope,
  selectIsSidePanelOpen,
  hasSideQuestionAnnotations,
  registerStartingConversation,
  useShowNotification,
  markStartingConversationSendingInitial,
  setSidePanelMaximized,
  usePrefValue,
  failStartingConversation,
  usePrefValueStrict,
  useSettingsFeature,
  announceToScreenReader,
  skipToken,
  selectSidePanelV2FileUris,
  announceScreenReaderThrottled,
  isAuxTabContentDisabled,
  selectIsSidePanelMaximized,
  setSelectedEnvironment,
  FileSystemProvidersContext,
  setMagicWorkspaceSelected,
  applyOptimisticAnnotationBatch,
  useProjectManagementService,
  sortTabsByOrder,
  setPseudoProjectPayload,
  settleOptimisticAnnotationBatch,
  parseEditorState,
  AgentWindowConfigurationContext,
  resolveActiveTab,
  setPseudoProjectSelected,
  dropOptimisticAnnotationBatch,
  useNuxesProvider,
  addFileComment,
  setLastSelectedProject,
  rollbackAnnotationBatch,
  useNuxesState,
  deleteFileComment,
  getSidePanelV2Pane,
  applyOptimisticDelete,
  getTrajectoryWorkspaceUris,
  selectAgentScriptItem,
  rollbackDelete,
  getAllTextNodes,
  setIsOpenInternal,
  clearContent2,
  toggleIsOpenInternal,
  applyOptimisticLastUserInputTime,
} from "./06_redux_settings_zod";
import {
  ensureMinVideoDuration,
  $createParagraphNode,
  SymbolIcon,
  $createTextNode,
  parseLineRangeFragment,
  createVideoThumbnailDataUrl,
  tokenizeScopeItemLinks,
  isTextFileType,
  isBinaryOrArchiveMime,
  mediaFileMap,
  isRemoteArtifactUri,
  getFilePath,
  safeAttrPrefix,
  trustedResourceUrl,
} from "./07_icons_and_svg_primitives";
import {
  vcsDropInSettled,
  getWorkspaceLabel,
  getProjectResourceLabel,
  vcsDropInResolutionCleared,
  unregisterEphemeralFork,
  useResolveProjectResourcesQuery,
  LoadingSpinner,
  Icon,
  ContextMenuPopupProvider,
  SymbolOrTerminalIcon,
  toProjectResource,
  EphemeralForkAbortedError,
  api3,
  api4,
  fetchWithStaleCheck,
  api5,
  selectVcsActionInProgress,
  useWindowFocused,
  equalizePaneSizes,
  selectIsVcsActionInProgress,
  onUnexpectedError,
  selectVcsSubscriptions,
  registerEphemeralFork,
  $createContextScopeMentionNode,
  hasDuplicateProjectName,
  subscribeWindowFocus,
  BugIndicatingError,
  vcsApi,
  getVcsWorkspaceKey,
  projectsApi,
  FunctionDisposable,
  errorHandlerOnUnexpectedError,
  chunksToEditorStateJson,
  selectVcsResolvedState,
  serializeChunksForEditor,
  AgentServiceContext,
  useAnalyticsService,
  useRecordError,
  distinct,
  clearLexicalEditor,
  focusEditorWithoutScroll,
  openSshConnectDialog,
  selectHasPendingCreationEnv,
  closeSshConnectDialog,
  assertFn,
  sshConnectStarted,
  DisposableNone2,
  acquireMicrophoneStream,
  sshConnectProgressed,
  DisposableStore,
  clearInputDraftAndScope,
  sshConnectSettled,
  showSshConnectFailure,
  selectSshConnectDialog,
  timestampToMillis,
  isNative,
  action7,
  setStep,
  action8,
  setSelectedFolders,
  splitPane,
  action9,
  setIsOpen,
  closePane,
  reset,
  conversationCleared,
  usePortalContainer,
  useLazyGetAgentScriptsQuery,
  closeWithProject,
  pathDirname2,
  setBackend,
  setReturnProject,
  Emitter,
  parseUri2,
  RemoteAuthorities,
  selectIsProjectEnvironmentArchived,
  getContentVersionKey,
  extractResourceFolderUris,
  getNextReadyNux,
  useRemoteCapacityError,
  selectUserStatus,
  joinPath,
  getNormalizedFolderUri,
  vcsStateReceived,
  getTopActiveModal,
  isDriveOrUserFileResource2,
  relativePath,
  vcsStateUnsupported,
  hasBlockingModalOpen,
  useAgentServiceContext,
  vcsSubscribe,
  commandPluginApi,
  useModalStackEntry,
  vcsUnsubscribe,
  basename2,
  vcsActionStarted,
  interceptOverlayDismiss,
  vcsActionFinished,
  resolveFinalFocusTarget,
  getNormalizedFolderUris,
  vcsDropInRequested,
  resolvePathToFileUri,
} from "./08_ui_primitives_floating_date";
import {
  useButtonBaseProps,
  extractBrainCascadeId,
  Button,
  useBuildBindings,
  LinkWrapper,
  DialogBackdrop,
  DialogViewport,
  CompactTooltipBaseUi,
  DialogPopup,
  initImageDragTracking,
  DialogPortal,
  isDraggedImageInsideContainer,
  DialogRoot,
  useCortexStepHandler,
  Modal,
  useConversationId,
  isPlainLeftClick,
  toLegacyContextMenuItems,
  useArtifactFileAccessMode,
  setUrlSearchParam,
  extractDraggedImageFile,
  useConversationLocation,
  useFileIconUri,
  EMPTY_ARTIFACT_REF,
  resolveLinkOpenPolicy,
  useLinkOpenPolicy,
  isEditableElement,
  ModalCloseButton,
  isInsideAriaModal,
  isBinaryAttachmentFile,
  Checkbox,
  FuzzyMatchHighlight,
  useScrollOverflow,
  createArtifactRef,
  normalizeContextMenuItems,
  classifyArtifactUri,
  useOptionalTrajectoryProjectId,
  copyTextToClipboard,
  useGetAgentState,
  getArtifactIconName,
  isBookmarkUrlUri,
  collectDroppedDirectoriesToZip,
  linkOpenGeneration,
  getImageDragKind,
  zipDirectoryEntry,
  nextLinkOpenGeneration,
  zipDirectoryFileList,
  useAgentScriptConfigModal,
  useAgentStateProvider,
  useGetAgentStateProvider,
  loadBookmarkUrl,
  getSnapshotBookmarkUrl,
  hasUriListDataTransfer,
  findArtifactSnapshot,
  hasLocalFileUriInDrop,
  buildArtifactUrl,
  countUnhandledDroppedFiles,
} from "./09_agent_state_and_modals";
import {
  useLogEvent,
  getOrCreateHubWindowId,
  ScopeItemMetadataContext,
  useOptimisticTrajectory,
  OptimisticTrajectoryProvider,
  parseCustomViewInputs,
  URI_SCHEME_REGEX2,
  UrlPolicyCurrentUrlError,
  serializeUrlPolicy,
  setNativeWebviewWebMcpEnabled,
  hasIsolatedWorldSupport,
  getWcvBrowserBridge,
  findPooledWebviewById,
  splitHeadAndTail,
  getWebviewPool,
  parseUriWithGroupKey,
  stripMarketplaceItemPrefix,
  generateUuid2,
  parseBrowserPoolKey,
  buildDefaultAgentTabId,
  AgentBrowserError,
  permissionPresetV2,
  classifyLinkTarget,
  useOpenUrlHandlers,
  formatCatalogItemId,
  useAdminSettingsPolicy,
  WebviewTabAdapter,
  InputBoxContext,
  getAgentBrowserNavBridge,
  useAgentWindowConfig,
  waitForWebContentsReady,
  getBrowserPoolKey,
  useLogPaletteEvent,
} from "./10_window_render_artifacts";
import {
  BrowserAgentManager,
  useCommandsService,
  useCommandHandler,
  listConversationBrowserTabs,
  activeBrowserAgentManager,
  useIsMobileLayout,
  dispatchAgentBrowserRequest,
  setActiveBrowserAgentManager,
  useIsSplitViewEnabled,
  resolveConversationId,
  useRouter,
  useConversationCapabilities,
  createPageAgentClient,
  isKeybindingCommandId,
  useCommandMetadata,
} from "./11_tanstack_dnd_browser_history";
import {
  toHttpOrigin,
  useIsSidecarsOpen,
  useAnyCascadeRunning,
  useIsFeedbackOpen,
  useCloseFeedback,
  useBattleModeInfo,
  resetContextProviderCaches,
  useCurrentProjectId,
  raceWithAbortSignal,
  useGetEffectiveProjectId,
  useLeaveConversation,
  useOpenConversation,
  useTrajectoryProjectId,
  useNavigateToCustomView,
  useGetTabSearchParam,
  useBattleId,
  useGetBattleId,
  useNavigateBack,
  useNavigateForward,
  useTabSearchParam,
  scoreItemFuzzy,
  retainDeviceChooserListener,
  useSetTabSearchParam,
  useRouterState,
  dispatchAuxPaneContent,
  useIsAuxPaneRedesignEnabled,
  prepareQuery,
  usePanelScope,
  useGetPanelScope,
  useNavigate,
  InputRegistryContext,
  useViewportBreakpoint,
  useRegisterInputSurface,
  useJsonStableMemo,
  useNavigateToSidecars,
  useHasMicrophone,
  compressImageToInlineData,
  useGetFocusedCascadeId,
  useActiveCascadeId,
  useGetActiveCascadeId,
  useIsSidePanelPopover,
  _equalityComparator,
  useIsTouchInput,
} from "./12_comments_find_editor";
import {
  getParentConversationId,
  ComboboxEmpty,
  ComboboxGroupLabel,
  ComboboxGroup,
  ComboboxInput,
  ComboboxList,
  ComboboxInputGroup,
  ComboboxItem,
  useCopyToClipboard,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  AutocompleteRoot,
  isWebviewWebmcpEnabled,
  isGoogleAuthUrl,
  getAuxPaneTabCapabilities,
  useResolvedPanelScope,
  useOpenAuxTab,
  useBrowserPane2,
  getPanelScopeKey2,
  getCachedWebviewFavicon,
  isWebviewBrowserSubagentEnabled,
  subscribeFaviconUpdates,
  resolveRootCascadeId,
  ensureFaviconUpdateListener,
} from "./13_dev_controls_and_flags";
import {
  TerminalStoreContext,
  findPluginById,
  ProvideFeedbackSettingsScreen,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  OverlayMenuGroupLabel,
  useQuickInputHelpers,
  useNewConversationDefault,
  useSidecarViews,
  resolveTerminalGroupKey,
  loadConversationTerminals,
  getSidecarTabTitle,
  getTerminalSplitGroups,
  useLoadAndWatchTerminals,
  useOwningSidecar,
  getConversationTerminals,
  getPendingCreateProvider,
  buildTerminalSplitGroups,
  loadScopedTerminals,
  getProjectTerminals,
  DiagnosticsServiceContext,
  closeTerminalGroup,
  useListTerminals,
  matchesMarketplacePlugin,
  hasSecurityPresetV1Override,
  isOrchestratorModelId,
  getCatalogEntryId,
  ensureWorkspaceTerminalsLoaded,
  isSkillCatalogEntry,
  fileUriToPath,
  useInteractiveFolderPicker,
  useSettingsModal,
  useTerminalStore,
  useIsMagicWorkspaceSelected,
  getPluginId,
} from "./14_terminal_settings_onboarding";
import {
  IRenderService,
  toRgbString,
  CharacterJoinerService,
  OscLinkProvider,
  DecorationService,
  updateColumnSelectClass,
  bindTerminalMouseEvents,
  serviceDesc,
  proposeDimensions,
  FitAddon,
  C0Codes,
  getSourceStepIndex,
  DomRenderer,
  ICharSizeService,
  CharSizeService,
  IMouseService,
  colorChannels,
  ISelectionService,
  ICharacterJoinerService,
  CoreBrowserService,
  color,
  ILinkProviderService,
  LinkProviderService,
  MouseService,
  browser,
  ICoreBrowserService,
  IThemeService,
  IDecorationService,
  RenderService,
  DEFAULT_ATTR_DATA,
  toDisposable,
  Disposable2,
  MutableDisposable,
  VsEvent,
  SelectionService,
  Emitter2,
  Viewport,
  AccessibilityManager,
  BufferDecorationRenderer,
  addDisposableListener,
  pasteToTerminal,
  OverviewRulerRenderer,
  ThemeService,
  moveTextAreaUnderMouseCursor,
  Linkifier2,
  C1_ESCAPED,
  CompositionHelper,
  CoreTerminal,
  CellData,
  KEYCODE_KEY_MAPPINGS,
} from "./15_xterm_terminal_engine";
import { getActiveCommandMetadata } from "./24_voice_dock_and_hub_chrome";
export let useVcsUiStrategy;
export let CommandPaletteProviders;
export let useOnlineStatus;
export let useIsMendelExperimentEnabled;
export let parseQuotaLimitMessage;
export let SettingsSyncedStateProvider;
export let useMendelIntParam;
export let getModelQuotaError;
export let FastPickModal;
export let useAudioRecorder;
export let useOpenProjectSettings;
export let useThemeMode;
export let StatusBarComponentProvider;
export let FocusInputCommandHandler;
export let NavigationCommandHandlers;
export let ClearNotificationsOnFocus;
export let NewTerminalTabCommandHandler;
export let VcsPrimaryAction;
export let OpenSettingsCommandHandler;
export let VcsDropInHost;
export let VcsStateWatchers;
export let SplitTerminalCommandHandler;
export let TrajectoryMigrationModal;
export let HomeDirProvider;
export let ConversationRouteSync;
export let ExtensionConversationsSync;
export let FileThemeIcon;
export let PluginDeepLinkHandler;
export let ToggleBottomPaneCommandHandler;
export let ExternalLinkConfirmDialog;
export let AiStudioProjectImportModal;
export let TerminalStyles;
export let SidebarOpenContextProvider;
export let AgentScriptConfigModalHost;
export let ToggleSidebarCommandHandler;
export let scorer;
export let useCacheBustedImageUrl;
export let useUpdateThemeMode;
export let style3;
export let useIsConversationStarting;
export let useCustomThemeSeeds;
export let useUpdateCustomThemeSeeds;
export let useSidebarGroupBy;
export let useMediaDragAndDrop;
export let FileUploadInput;
export let ExternalOpenProvider;
export let options8;
export let useFileUploadDialog;
export let useIsSidePanelOpen;
export let useMagicWorkspaceVcsPref;
export let VcsCommitMessageModal;
export let ConversationCommandHandlers;
export let useAutomationsNavigation;
export let useIsSidebarModal;
export let useMediaArtifactUploads;
export let EMPTY_DIFF_STATS;
export let useAutomationsNavigation2;
export let FastPickSessionContext;
export let ScheduledTasksCommandHandler;
export let activeThemePresets;
export let useInputBoxNotification;
export let DEFAULT_SIDEBAR_SECTION_DISPLAY;
export let matchesWordQuery;
export let useCascadeNuxActions;
export let useScreenRecordingCapture;
export let isCodeLikeQuery;
export let useActiveNux;
export let useDesktopWindowDragStyle;
export let useConversationProjectLabel;
export let NuxCard;
export let terminalCapabilities;
export let useSearchWorkspaceUris;
export let createArtifactRef2;
export let useArtifactRef;
export let FAST_PICK_COMMAND_IDS;
export let LEGACY_LIGHT_THEME_SEEDS;
export let useArtifactIconName;
export let RegisterInputSurface;
export let InteractiveFolderPickerHost;
export let LEGACY_DARK_THEME_SEEDS;
export let useCascadeRunStatus2;
export let FuzzyItemScorer;
export let defaults;
export let useIsAgentRunning;
export let MermaidDiagramProvider;
export let defaults2;
export let useMermaidDiagramComponent;
export let useVcsUiStrategies;
export let DEFAULT_THEME_NAMES;
export let useTerminationReason;
export let useCreateProject;
export let useArtifactSnapshots;
export let useStatusBarComponent;
export let useSelectProject;
export let useVcsActionProgress;
export let useTrajectoryId2;
export let useStartScratchProjectFlow;
export let useIsOnboardingComplete;
export let useOpenExistingProjectFlow;
export let MANAGER_OPEN_NUX_TRIGGERS;
export let useOpenQuickCitcFlow;
export let useSetNuxTriggers;
export let useGoToNewConversation;
export let useCostSummary;
export let useStartQuickCogSelection;
export let asyncThunk;
export let HomeDirContext;
export let useStartQuickAbfsSelection;
export let asyncThunk2;
export let useVcsSubscription;
export let MANAGER_CONVO_NUX_TRIGGERS;
export let useConversationProjectId;
export let COORDINATOR_COLOR_OPTIONS;
export let nuxTriggerByContentType;
export let useSaveNewProject;
export let themePresetChangeListeners;
export let useGroupedStepTurns;
export let useSingletonOrEmptyArray;
export let useCurrentWorkspaceUri;
export let useGetRevertPreviews;
export let useRecentFilePickerItems;
export let useWorkspaceFolderUris;
export let safeWindow;
export let useRevertPreviewState;
export let useResolveProjectFolder;
export let REMOTE_AGENT_ERROR_INFO;
export let useWorkspaceFileSearch;
export let useRevertToStep;
export let useStartOsFolderPicker;
export let useBrowserLinkTarget;
export let useArtifactsDir;
export let feature5;
export let useSidebarOpenContext;
export let useOpenLink;
export let config2;
export let useWindowDragDropTarget;
export let CanPinWorkspaceContext;
export let useWorkspaceFolderUris2;
export let useTrajectoryExecutionInfo;
export let fastPickModes;
export let useDragEndDropFallback;
export let useAgentConversationId;
export let useIsArtifactUri;
export let useAgentScripts;
export let useCloseAuxPaneTab;
export let useNavigateHome;
export let useExtensionFileDiffs;
export let getModelQuotaWarning;
let StatusBarComponentContext;
let DEFAULT_PROJECT_ENVIRONMENT;
let LIGHT_SELECTION_ALPHAS;
let handlePointerDown;
let DEFAULT_ACTUATOR_LOGGER;
let CONFIRM_REQUIRED_SCHEMES;
let FastPickProvider;
let fontLoadRequestId;
let ObserverNodeWithElement;
let AgentBrowserUrlPolicyGate;
let DEGRADED_REASON_CODES;
let INVALID_SSH_HOST_NAMES;
let useFastPickCollapsedGroups;
let VcsWorkspaceDropIn;
let VcsStateWatcher;
let BattleViewedSync;
let SIDEBAR_EMPTY_REASON_LABELS;
let executor;
let TRAILING_SLASH_REGEX;
let useLegacyContextMenuPopup;
let RETRYABLE_RPC_ERROR_CODES;
let FastPickItemsContext;
let equalityFn2;
let THEME_PRESET_PALETTES;
let emptyHiddenConfigHosts;
let classifyCortexError;
let URI_SCHEME_REGEX3;
let FastPickItemsProvider;
let darkOnyxShellMixPercents;
let buildQuotaExceededNotice;
let fallbackRequestExternalOpen;
let FastPickItemIconButtons;
let lightOnyxShellMixPercents;
let BrowserTerminal;
let BrowserActuatorHandler;
let file_third_party_jetski_actuator_pb_actuator;
let getQuotaExceededNoticeId;
let ExternalOpenContext;
let FastPickItem;
let lightOnyxFrameMixPercents;
let useReusedEnvironmentId;
let ObserverNode;
let AddonManager;
let InFlightActuatorRequest;
let allowedSchemes;
let FulfillRequestSchema;
let buildInsufficientCreditsNotice;
let FastPickGroupBarrier;
let DARK_FOREGROUND_MIX_PERCENTS;
let ALLOWED_DOM_ATTR_PREFIXES;
let BufferLineApiView;
let DEFAULT_URL_POLICY;
let ActuatorLimitError;
let HUB_ERROR_CODE_REGEX;
let buildCortexErrorNotice;
let useOnDidRequestExternalOpen;
let FastPickGroup;
let LIGHT_FOREGROUND_MIX_PERCENTS;
let BufferApiView;
let useCortexErrorNotice;
let FastPickList;
let lightOnyxSelectedColors;
let BufferNamespaceApi;
let useModelQuotaErrorNotice;
let FastPickInputBox;
let THEME_FONTS_STYLESHEET_URL;
let LIGHT_ONYX_SURFACE_TOKENS;
let WindowManager2;
let PromptLatencyTracker;
let ParserApi;
let BROWSER_ADAPTER_GATE_MODES;
let file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload;
let useNoSelectedModelNotice;
let FastPick;
let INTER_FONT_FAMILY_NAMES;
let DARK_ONYX_SURFACE_TOKENS;
let DEFAULT_PROJECTS_FILTER_BY;
let isStandalone2;
let PromptLatencyTrackerContext;
let UnicodeApi;
let mendelFlagsPromise;
let PAGE_AGENT_GATE_MODES;
let GOOGLE_SANS_FONT_FAMILY_NAMES;
let ONYX_SURFACE_TOKEN_KEYS;
let EMPTY_PROJECTS_FILTER_KEYS;
let READONLY_OPTIONS;
let mendelFlagsFetchedAt;
let workspaceUrisSelector;
let INTER_FONT_FACES;
let normalizeHexColor;
let Terminal;
let useMendelFlag;
let epoch;
let EMPTY_WORKSPACE_SCOPE;
let GOOGLE_SANS_FLEX_FONT_FACES;
let VSCODE_CHART_COLOR_NAMES;
let KeyCodeStrMap2;
let selectedTypeface;
let VCS_OPERATION_LABELS;
let TerminalSurfaceContext;
let LIGHT_DIFF_INSERTED_LINE_BG;
let uiMap2;
let activeStorageService;
let WINDOW_DRAG_STYLE;
let WEBVIEW_TEARDOWN_EVENTS;
let ensureTrailingPathSeparator;
let fontLinkLoadStateMap;
let LIGHT_DIFF_REMOVED_LINE_BG;
let userSettingsUSMap2;
let themeStorageRefCount;
let extractPathBasename;
let LIGHT_DIFF_INSERTED_TEXT_BG;
let userSettingsGeneralMap2;
let typefaceChangeListeners;
let getParentDirectoryPath;
let LIGHT_DIFF_REMOVED_TEXT_BG;
let scanCodeStrToInt;
let lastAppliedThemeArgs;
let createFolderPickerScorer;
let DARK_DIFF_INSERTED_LINE_BG;
let scanCodeLowerCaseStrToInt;
let ForkFailureError;
let InteractiveFolderPicker;
let DARK_DIFF_REMOVED_LINE_BG;
let keyCodeMappings;
let CommandsPaletteProvider;
let DARK_DIFF_INSERTED_TEXT_BG;
let seenKeyCode;
let fontSize;
let MermaidDiagramComponentContext;
let warnedMissingNavIpc;
let SCRATCH_NAME_ADJECTIVES;
let selectedEnvironment;
let RESET_ONBOARDING_COMMAND;
let DARK_DIFF_REMOVED_TEXT_BG;
let seenScanCode;
let getRelativeLuminance2;
let SCRATCH_NAME_SCIENTISTS;
let useVcsDropIn;
let COPY_ENVIRONMENT;
let RESET_NUX_COMMAND;
let debugNameCounts;
let useTotalStepsLength;
let CLOUD_ENVIRONMENT;
let FilesPaletteProvider;
let DARK_SELECTION_ALPHAS;
let debugNameCache;
let CustomizationsStore;
let INITIAL_COMMENTS_STATE_JSON;
let CustomizationsStoreContext;
let THEME_PRESET_TOKEN_MAPPINGS;
let ownerNameCache;
let installedPluginsSelector;
let useVcsActions;
let activeThemeContrast;
let ownerNameCounts;
let isTrajectoryEmptySelector;
let DEFAULT_ACTUATOR_BACKOFF;
let asyncThunk3;
let darkOnyxCardMixPercents;
let ANNOTATION_ACTION_VERBS;
let darkOnyxFrameMixPercents;
let _derivedOpts;
let useLastStepError;
let ExponentialBackoff;
let deepLinkStateCache;
let selectTrajectoryWorkspaceUris;
let darkOnyxWellMixPercents;
let recomputeInitiallyAndOnChange;
let ACTUATOR_REASON_REGEX;
let EMPTY_WORKSPACE_SCOPE2;
let darkOnyxRaisedMixPercents;
let keepObserved;
let cancelInvocationSuppressors;
let darkOnyxSelectedMixPercents;
let useOsColorScheme;
let ConvenienceObservable;
let darkOnyxKeyMixPercents;
let BaseObservable;
let EMPTY_SUB_CONVERSATION_IDS2;
let useGetIsSidePanelOpen;
let SubscribeRequestSchema;
let ActuatorRegistration;
let VCS_TELEMETRY_FIELDS;
let themeStorageSubscription;
let DEFAULT_PINNED_AUX_TABS;
let UpdateRequestSchema;
let ANTIGRAVITY_PROTOCOL_REGEX;
let useArtifactPickerItems;
let themeProviderMountCount;
let TransactionImpl;
let TurnKeyRegistry;
let BlobSchema;
let ActuatorClient;
let MARKETPLACE_NAME_REGEX;
let EMPTY_SINGLETON_ARRAY;
let EMPTY_SPLIT_GROUPS_MAP;
let ActuatorErrorSchema;
let CUSTOMIZATION_ITEM_ID_REGEX;
let emptyPinnedWorkspaceRowOrder;
let observableFromEvent;
let ReportStatusRequestSchema;
let MARKETPLACE_ROOT_TARGET;
let EMPTY_TERMINAL_TABS;
let Observer;
let ActuatorStatusReportSchema;
let WINDOWS_DRIVE_PATH_REGEX2;
let globalTransaction;
let ActuatorStatus;
let NUMERIC_ID_REGEX2;
let noopExternalStoreSubscribe;
let Derived;
let userAgent4;
let ActuatorService;
let BrowserHelloSchema;
let DebugNameData;
let dropGuardListenerCount;
let ACTUATOR_TYPE_REGEX;
let BrowserExecutorSchema;
let DEEP_LINK_OPEN_HOSTS;
let ACTUATOR_ID_REGEX;
let BrowserRequestSchema;
let EMPTY_PINNED_AUX_TABS;
let ObservableValue;
let textEncoder2;
let BrowserResultSchema;
let id2;
let KeepAliveObserver;
let useFastPickContext;
let useFastPickItemsContext;
let useSettingsSyncedState;
let BROWSER_SURFACE_ID_REGEX;
let useLocalBrainDirPath;
let noopAuxDashboardSubscribe;
let getWindow3;
let w_;
let VSCODE_REMOTE_URI_REGEX;
let SidebarOpenContext;
let DomListener2;
let useCascadeTerminationError;
let ExtensionFileDiff;
let LSTerminalProcess;
let formatQuotaExhaustedMessage;
let SYSTEM_DEFAULT_APP_HANDLER;
let fontFamily;
let useCloseActiveAuxTab;
let LSTerminalBackend;
let noExternalHandlerResult;
let FastPickContext;
let SettingsSyncedStateContext;
let hostFontFamilyOverride;
let observerDom;
export function getTerminalBufferLine(buffer, index) {
  if ((buffer = buffer.JSC$13652__buffer.lines.get(index))) return new BufferLineApiView(buffer);
}
function normalizeCssColorToHex(color) {
  color = color.trim();
  if (color.startsWith("#"))
    return color.length === 4
      ? `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`
      : color.length === 5
        ? `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}${color[4]}${color[4]}`
        : color;
  var matches = color.match(/[\d.]+/g);
  if (!matches || matches.length < 3) return color;
  var [red, green, blue, alpha] = matches.map(Number);
  color = `#${(16777216 + (red << 16) + (green << 8) + blue).toString(16).slice(1)}`;
  return alpha !== undefined && alpha < 1
    ? ((matches = Math.round(alpha * 255)
        .toString(16)
        .padStart(2, "0")),
      `${color}${matches}`)
    : color;
}
function getCssColorHex(propertyName, fallback) {
  try {
    let value = getComputedStyle(document.documentElement).getPropertyValue(propertyName).trim();
    return value ? normalizeCssColorToHex(value) : fallback;
  } catch {
    return fallback;
  }
}
function getTerminalThemeColors() {
  var foreground = getCssColorHex("--foreground", "#333333"),
    background = getCssColorHex("--background", "#FFFFFE"),
    selectionBackground = getCssColorHex(
      "--selection",
      getCssColorHex("--editor-selection-background", "#00000040")
    );
  return {
    foreground: foreground,
    background: background,
    cursor: foreground,
    cursorAccent: background,
    selectionBackground: selectionBackground,
  };
}
export function isLastTrajectoryStep(state, stepIndex) {
  state = selector5(state);
  return stepIndex >= 0 && state !== undefined && stepIndex === state - 1;
}
export function useIsTrajectoryEmpty() {
  var {
    cascadeContext: {
      state: { agentStateProvider: agentStateProvider },
    },
  } = useCortexStepHandler();
  return useObservableSelector(agentStateProvider, isTrajectoryEmptySelector);
}
export function useCancelInvocationSuppressor(suppressor, enabled = true) {
  var latestRef4 = useLatestRef4(suppressor);
  React.useEffect(() => {
    if (enabled) {
      var suppressorFn = (f) => latestRef4.current(f);
      cancelInvocationSuppressors.add(suppressorFn);
      return () => {
        cancelInvocationSuppressors.delete(suppressorFn);
      };
    }
  }, [enabled, latestRef4]);
}
export function getStepsIndexRange(steps) {
  var startIndex = steps[0]?.metadata;
  startIndex = startIndex ? getSourceStepIndex(startIndex) : -1;
  return {
    startIndex: startIndex,
    endIndexExclusive: startIndex + steps.length,
  };
}
export function groupStepsIntoTurns(allSteps, options = {}) {
  var { keyRegistry: keyRegistry, containsLastStep = true } = options;
  if (allSteps.length === 0) return [];
  var turns = [],
    steps = [];
  options = () => {
    if (steps.length > 0) {
      var indexRange = getStepsIndexRange(steps),
        fallbackKey =
          indexRange.startIndex >= 0
            ? `${steps[0]?.metadata?.sourceTrajectoryStepInfo?.trajectoryId}-${indexRange.startIndex}`
            : "initial";
      if (keyRegistry && indexRange.startIndex >= 0)
        try {
          var key = getOrMergeRangeKey(keyRegistry, indexRange);
        } catch {
          key = fallbackKey;
        }
      else key = fallbackKey;
      for (indexRange = steps.length - 1; indexRange >= 0; indexRange--)
        if (steps[indexRange].status === cortexPb.CortexStepStatus.CLEARED) {
          var lastClearedStepIdx = indexRange;
          break;
        }
      turns.push({
        steps: steps,
        key: key,
        isLatest: false,
        lastClearedStepIdx: lastClearedStepIdx,
      });
      steps = [];
    }
  };
  for (let step of allSteps) {
    if (step.step.case === "userInput" && steps.length > 0) options();
    steps.push(step);
  }
  options();
  if ((allSteps = turns[turns.length - 1])) allSteps.isLatest = containsLastStep;
  return turns;
}
function getOrMergeRangeKey(keyRegistry, range) {
  var firstOverlapIndex = -1,
    lastOverlapIndex = -1,
    startIndex = range.startIndex,
    endIndexExclusive = range.endIndexExclusive;
  for (let k = 0; k < keyRegistry.entries.length; k++) {
    let existingEntry = keyRegistry.entries[k];
    if (existingEntry.range.startIndex >= range.endIndexExclusive) break;
    if (!(existingEntry.range.endIndexExclusive <= range.startIndex)) {
      if (firstOverlapIndex === -1) {
        firstOverlapIndex = k;
        var key = existingEntry.key;
      } else if (existingEntry.key !== key)
        throw Error(
          `Cannot merge subrange [${range.startIndex}, ${range.endIndexExclusive}) with overlapping ranges that have different keys: ${key}, ${existingEntry.key}`
        );
      lastOverlapIndex = k;
      startIndex = Math.min(startIndex, existingEntry.range.startIndex);
      endIndexExclusive = Math.max(endIndexExclusive, existingEntry.range.endIndexExclusive);
    }
  }
  if (firstOverlapIndex === -1) {
    key = keyRegistry._generateKey();
    firstOverlapIndex = keyRegistry.entries.findIndex(
      (entry) => entry.range.startIndex > range.startIndex
    );
    keyRegistry.entries.splice(
      firstOverlapIndex === -1 ? keyRegistry.entries.length : firstOverlapIndex,
      0,
      {
        range: {
          ...range,
        },
        key: key,
      }
    );
    return key;
  }
  keyRegistry.entries.splice(firstOverlapIndex, lastOverlapIndex - firstOverlapIndex + 1, {
    range: {
      startIndex: startIndex,
      endIndexExclusive: endIndexExclusive,
    },
    key: key,
  });
  return key;
}
function getEditorTextContent(editor) {
  return editor.getEditorState().read(() => $getRoot().getTextContent());
}
function preventWindowFileDrop(event) {
  if (!(
    event.defaultPrevented ||
    (event.target instanceof HTMLInputElement && event.target.type === "file") ||
    !event.dataTransfer?.types?.includes("Files")
  )) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "none";
  }
}
function keepDropGuardListenerLast(event) {
  if (event.eventPhase !== Event.AT_TARGET) {
    window.removeEventListener(event.type, preventWindowFileDrop);
    window.addEventListener(event.type, preventWindowFileDrop);
  }
}
function acquireWindowDropGuard() {
  if (dropGuardListenerCount++ === 0) {
    window.addEventListener("dragover", keepDropGuardListenerLast, true);
    window.addEventListener("dragover", preventWindowFileDrop);
    window.addEventListener("drop", keepDropGuardListenerLast, true);
    window.addEventListener("drop", preventWindowFileDrop);
  }
  var isActive = true;
  return () => {
    if (isActive) {
      isActive = false;
      if (--dropGuardListenerCount === 0) {
        window.removeEventListener("dragover", keepDropGuardListenerLast, true);
        window.removeEventListener("dragover", preventWindowFileDrop);
        window.removeEventListener("drop", keepDropGuardListenerLast, true);
        window.removeEventListener("drop", preventWindowFileDrop);
      }
    }
  };
}
export function isDropPointInsideElement(event, current, options) {
  if (!current || event.dataTransfer?.dropEffect === "none") return false;
  var bounds = options?.bounds !== undefined ? options.bounds : current.getBoundingClientRect();
  if (
    !bounds ||
    event.clientX < bounds.left ||
    event.clientX > bounds.left + bounds.width ||
    event.clientY < bounds.top ||
    event.clientY > bounds.top + bounds.height
  )
    return false;
  options = options?.ignoreOccluderEl;
  bounds = options?.style.pointerEvents;
  if (options) {
    options.style.pointerEvents = "none";
  }
  var elementAtPoint = null;
  try {
    elementAtPoint = document.elementFromPoint(event.clientX, event.clientY);
  } finally {
    if (options) {
      options.style.pointerEvents = bounds ?? "";
    }
  }
  return !elementAtPoint || current.contains(elementAtPoint);
}
export function useConversationWorkspaceUri(conversationId) {
  return useSelector((state) => selectConversationWorkspaceUri(state, conversationId));
}
export function useConversationWorkspaceUris(subConversationIds) {
  return useSelector((state) => {
    var uris = {};
    for (let conversationId of subConversationIds)
      uris[conversationId] = selectConversationWorkspaceUri(state, conversationId);
    return uris;
  }, equalityFn);
}
function matchMediaDropScope(event, scopeEl) {
  return (scopeEl = scopeEl?.closest("[data-media-drop-scope]") ?? null)
    ? {
        matched: event.target instanceof Node && scopeEl.contains(event.target),
        scopeEl: scopeEl,
      }
    : {
        matched: !(
          event.target instanceof Element
            ? event.target
            : event.target instanceof Node
              ? event.target.parentElement
              : null
        )?.closest("[data-media-drop-scope]"),
        scopeEl: null,
      };
}
function getMediaDropTintRect(scopeEl) {
  if (
    scopeEl &&
    !(
      scopeEl.getAttribute("data-media-drop-scope") !== "subpane" &&
      document.querySelectorAll('[data-media-drop-scope]:not([data-media-drop-scope="subpane"])')
        .length <= 1
    )
  ) {
    var { top: top, left: left, width: width, height: height } = scopeEl.getBoundingClientRect();
    return {
      top: top,
      left: left,
      width: width,
      height: height,
    };
  }
}
function isRetryableUploadError(error) {
  return (
    error instanceof TypeError ||
    (error instanceof ConnectError && (error.code === 14 || error.code === 2))
  );
}
export function useResolveProjectResources(data) {
  var id = data?.project?.id,
    resources = data?.project?.projectResources?.resources;
  data = React.useMemo(
    () =>
      id
        ? {
            projectId: id,
            rawResources: resources ?? [],
          }
        : skipToken,
    [id, resources]
  );
  ({ data: data } = useResolveProjectResourcesQuery(data));
  return data;
}
export function ProvideFeedbackModal() {
  var isFeedbackOpen = useIsFeedbackOpen(),
    handleClose = useCloseFeedback(),
    isScreenVisible = useFeatureManager().settings.isScreenVisible("Provide Feedback");
  React.useEffect(() => {
    if (isFeedbackOpen && !isScreenVisible) {
      handleClose();
    }
  }, [isFeedbackOpen, isScreenVisible, handleClose]);
  return (
    <Modal
      isOpen={isFeedbackOpen && isScreenVisible}
      onClose={handleClose}
      positioning="fixed"
      className="max-w-2xl max-h-[80vh] !p-0"
    >
      <div
        className="relative"
        style={{
          WebkitAppRegion: "no-drag",
        }}
      >
        <ModalCloseButton
          onClick={handleClose}
          autoFocus
          data-autofocus="true"
          className="absolute right-4 top-5 z-30 no-focus-ring"
        />
        <ProvideFeedbackSettingsScreen />
      </div>
    </Modal>
  );
}
export function waitForStoreCondition(
  store,
  predicate,
  timeoutMs,
  timeoutPredicate,
  initialTimeoutMs
) {
  return predicate(store.getState())
    ? Promise.resolve(true)
    : new Promise((resolve) => {
        var timeoutId,
          hasStartedTimer = timeoutPredicate === undefined,
          unsubscribe = () => {},
          scheduleTimeout = (delayMs) => {
            clearTimeout(timeoutId);
            if (delayMs !== undefined) {
              timeoutId = setTimeout(() => {
                clearTimeout(timeoutId);
                unsubscribe();
                resolve(false);
              }, delayMs);
            }
          };
        unsubscribe = store.subscribe(() => {
          var state = store.getState();
          if (predicate(state)) {
            clearTimeout(timeoutId);
            unsubscribe();
            resolve(true);
          } else {
            if (!hasStartedTimer && timeoutPredicate(state)) {
              hasStartedTimer = true;
              scheduleTimeout(timeoutMs);
            }
          }
        });
        if (hasStartedTimer || timeoutPredicate(store.getState())) {
          hasStartedTimer = true;
          scheduleTimeout(timeoutMs);
        } else {
          scheduleTimeout(initialTimeoutMs);
        }
      });
}
export function useAwaitConversationCondition(predicate) {
  var store = useStore(),
    recordError = useRecordError();
  return React.useCallback(
    async (conversationId) => {
      let failedOrCancelled = false,
        confirmed = await waitForStoreCondition(
          store,
          (state) => {
            failedOrCancelled ||= isStartingConvoFailedOrCancelled(state, conversationId);
            return failedOrCancelled || !predicate(state, conversationId);
          },
          6e4,
          (state) => !selectHasPendingCreationEnv(state, conversationId),
          9e5
        );
      if (failedOrCancelled) return false;
      if (!confirmed) {
        let timeoutMs = selectHasPendingCreationEnv(store.getState(), conversationId) ? 9e5 : 6e4;
        recordError(
          uiErrorIds.CONVERSATION_START_CONFIRMATION_TIMED_OUT,
          Error(
            `Conversation ${conversationId} was not confirmed within ${timeoutMs}ms; proceeding without the gate.`
          )
        );
      }
      return true;
    },
    [store, recordError, predicate]
  );
}
export function AgentOptimisticTrajectoryProvider({ children: children }) {
  var getAgentStateProvider = useGetAgentStateProvider(),
    getTrueState = React.useCallback(
      (d) => {
        d = getAgentStateProvider(d);
        return deriveOwnedStateProvider(d, (agentState) => ({
          agentState: agentState,
        }));
      },
      [getAgentStateProvider]
    );
  return (
    <OptimisticTrajectoryProvider getTrueState={getTrueState}>
      {children}
    </OptimisticTrajectoryProvider>
  );
}
function computeBackoffDelayMs(attempt, opts, random = Math.random) {
  attempt = Math.min(opts.maxMs, opts.initialMs * 2 ** Math.min(Math.max(0, attempt), 30));
  var jitterAmount = attempt * opts.jitter;
  random = attempt - jitterAmount + random() * 2 * jitterAmount;
  return Math.round(Math.min(opts.maxMs, Math.max(0, random)));
}
function extractActuatorErrorReason(error) {
  for (let detail of error.details) {
    var errorDetail = detail;
    if (errorDetail.type === "google.rpc.ErrorInfo" && errorDetail.value) {
      a: {
        try {
          let binaryReader = new BinaryReader(errorDetail.value);
          for (; binaryReader.pos < binaryReader.len;) {
            let [fieldNumber, wireType] = binaryReader.tag();
            if (fieldNumber === 1 && wireType === 2) {
              var reason = binaryReader.string();
              break a;
            }
            binaryReader.skip(wireType);
          }
        } catch {}
        reason = "";
      }
      if ((errorDetail = reason)) return errorDetail;
    }
  }
  return ACTUATOR_REASON_REGEX.exec(error.rawMessage)?.[0] ?? "";
}
function classifyActuatorStreamError(error, options) {
  if (error === undefined)
    return {
      action: "retry",
      state: "backoff",
      delayMs: options.backoff.next(),
      reason: "stream closed by server",
    };
  error = connectErrorFrom(error);
  var reason = extractActuatorErrorReason(error);
  return error.code === 12
    ? {
        action: "retry",
        state: "unimplemented",
        delayMs: options.unimplementedRetryMs,
        reason: "ActuatorService unimplemented",
      }
    : reason === "ACTUATOR_REPLACED"
      ? {
          action: "stop",
          reason: reason,
        }
      : reason === "ACTUATOR_TYPE_UNAVAILABLE" || reason === "ACTUATOR_PROTOCOL_MISMATCH"
        ? {
            action: "retry",
            state: "backoff",
            delayMs: options.typeUnavailableRetryMs,
            reason: reason,
          }
        : {
            action: "retry",
            state: "backoff",
            delayMs: options.backoff.next(),
            reason: reason || error.message,
          };
}
function sleepWithAbort(delayMs, signal) {
  return new Promise((resolve) => {
    if (signal?.aborted) resolve();
    else {
      var onDone = () => {
          clearTimeout(timeoutId);
          signal?.removeEventListener("abort", onDone);
          resolve();
        },
        timeoutId = setTimeout(onDone, Math.max(0, delayMs));
      signal?.addEventListener("abort", onDone, {
        once: true,
      });
    }
  });
}
function truncateUtf8Bytes(text, maxBytes) {
  var bytes = textEncoder2.encode(text);
  if (bytes.length <= maxBytes) return text;
  for (text = Math.max(0, maxBytes); text > 0 && (bytes[text] & 192) === 128;) text--;
  return new TextDecoder().decode(bytes.subarray(0, text));
}
function validateActuatorType(actuatorType) {
  if (!ACTUATOR_TYPE_REGEX.test(actuatorType))
    throw new ActuatorLimitError(`invalid actuator type "${actuatorType}"`);
}
function validateActuatorId(actuatorId) {
  if (!ACTUATOR_ID_REGEX.test(actuatorId))
    throw new ActuatorLimitError(`invalid actuator_id "${actuatorId}"`);
}
function getPositiveOrDefault(value, fallback) {
  return value && value > 0 ? value : fallback;
}
function validateActuatorHelloSize(length, limits) {
  limits = getPositiveOrDefault(limits?.maxHelloBytes, 65536);
  if (length > limits) throw new ActuatorLimitError(`hello is ${length} B, max ${limits} B`);
}
function checkActuatorFulfillLimits(request, limits, length) {
  if (limits) {
    if (request.outcome.case === "payload") {
      var d = request.outcome.value.value.length;
      if (limits.maxPayloadBytes > 0 && d > limits.maxPayloadBytes)
        return `payload is ${d} B, max ${limits.maxPayloadBytes} B`;
    }
    if (limits.maxBlobs > 0 && request.blobs.length > limits.maxBlobs)
      return `${request.blobs.length} blobs, max ${limits.maxBlobs}`;
    for (let blob of request.blobs) {
      if (limits.maxBlobBytes > 0 && blob.data.length > limits.maxBlobBytes)
        return `blob "${blob.name}" is ${blob.data.length} B, max ${limits.maxBlobBytes} B`;
      if (limits.blobMimeTypes.length > 0 && !limits.blobMimeTypes.includes(blob.mimeType))
        return `blob "${blob.name}" has MIME type "${blob.mimeType}", allowed: ${limits.blobMimeTypes.join(", ")}`;
      d = limits.maxBlobDimensionPx;
      if (d > 0 && (blob.widthPx > d || blob.heightPx > d))
        return `blob "${blob.name}" is ${blob.widthPx}x${blob.heightPx} px, max ${d} px`;
    }
    if (
      limits.maxFulfillBytes > 0 &&
      ((request = length ?? toBinary(FulfillRequestSchema, request).length),
      request > limits.maxFulfillBytes)
    )
      return `fulfill is ${request} B, max ${limits.maxFulfillBytes} B`;
  }
}
function generateClientInstanceUuid() {
  var uuid = globalThis.crypto?.randomUUID?.();
  if (uuid) return uuid;
  uuid = Array.from(
    {
      length: 32,
    },
    () => Math.floor(Math.random() * 16).toString(16)
  ).join("");
  return `${uuid.slice(0, 8)}-${uuid.slice(8, 12)}-4${uuid.slice(13, 16)}-a${uuid.slice(17, 20)}-${uuid.slice(20, 32)}`;
}
function validateActuatorClientString(fieldName, value) {
  value = textEncoder2.encode(value).length;
  if (value > 64) throw new ActuatorLimitError(`${fieldName} is ${value} bytes; the limit is 64`);
}
function stringifyError(error) {
  return error instanceof Error ? error.message : String(error);
}
function computeRequestDeadlineMs(request, clockSkewMs = 0) {
  request = Number(request.deadlineUnixMs);
  return request > 0 ? request - clockSkewMs : Date.now() + 12e4;
}
function createActuatorErrorOutcome(code, message) {
  return {
    case: "error",
    value: create(ActuatorErrorSchema, {
      code: code,
      message: message,
    }),
  };
}
function getActuatorStatusCategory(status) {
  switch (status) {
    case 1:
    case 2:
      return "health";
    case 3:
    case 4:
    case 5:
      return "control";
  }
}
function isPauseActuatorStatus(status) {
  return status === 3 || status === 4;
}
function flushAckWaiters(registration) {
  var ackWaiters = registration.ackWaiters;
  registration.ackWaiters = [];
  for (let waiter of ackWaiters) waiter();
}
function startActuatorSubscribeLoop(registration) {
  if (registration.looping) {
    registration.restartLoop = true;
  } else {
    registration.looping = true;
    registration.restartLoop = false;
    runActuatorSubscribeLoop(registration).finally(() => {
      registration.looping = false;
      if (registration.restartLoop && registration.active && registration.host.running) {
        startActuatorSubscribeLoop(registration);
      } else {
        if (!registration.active) {
          registration.stateValue = "stopped";
        }
      }
    });
  }
}
function clearFulfilledRequests(registration) {
  for (let { evict: evict } of registration.fulfilled.values()) clearTimeout(evict);
  registration.fulfilled.clear();
}
function shutdownActuatorRegistration(registration) {
  if (registration.shutdownPromise) return registration.shutdownPromise;
  registration.active = false;
  registration.shuttingDown = true;
  var generation = ++registration.generation,
    shutdownPromise = performActuatorShutdown(registration, generation).finally(() => {
      if (registration.shutdownPromise === shutdownPromise) {
        registration.shutdownPromise = undefined;
      }
    });
  return (registration.shutdownPromise = shutdownPromise);
}
async function performActuatorShutdown(registration, generation) {
  if (
    (!registration.sessionToken &&
      registration.awaitingAck &&
      (await Promise.race([
        new Promise((resolve) => {
          registration.ackWaiters.push(resolve);
        }),
        sleepWithAbort(2e3),
      ]),
      registration.generation !== generation)) ||
    (registration.sessionToken &&
      (await enqueueActuatorStatusReport(
        registration,
        buildActuatorStatusReport(registration, {
          status: 6,
        }),
        false,
        registration.sessionToken
      ),
      registration.generation !== generation))
  )
    return;
  registration.streamAbort?.abort();
  registration.wake?.abort();
  registration.stateValue = "stopped";
  resolvePendingUpdateWaiters(registration);
}
function enqueueActuatorStatusReport(registration, report, replay = false, token) {
  return new Promise((done) => {
    done = {
      report: report,
      replay: replay,
      token: token,
      done: done,
    };
    if (replay) registration.statusJobs.push(done);
    else {
      let index = registration.statusJobs.findIndex((statusJob) => statusJob.replay);
      if (index < 0) {
        registration.statusJobs.push(done);
      } else {
        registration.statusJobs.splice(index, 0, done);
      }
    }
    pumpActuatorStatusQueue(registration);
  });
}
function buildActuatorStatusReport(registration, statusUpdate) {
  var lastObservedMs = Math,
    max = lastObservedMs.max;
  var nowMs =
    (nowMs = globalThis.performance) && typeof nowMs.now === "function" && nowMs.timeOrigin > 0
      ? Math.floor(nowMs.timeOrigin + nowMs.now())
      : Date.now();
  lastObservedMs = max.call(lastObservedMs, nowMs, registration.lastObservedMs + 1);
  registration.lastObservedMs = lastObservedMs;
  return create(ActuatorStatusReportSchema, {
    status: statusUpdate.status,
    rootConversationId: statusUpdate.rootConversationId ?? "",
    degradedReason: statusUpdate.degradedReason ?? 0,
    detail: truncateUtf8Bytes(
      statusUpdate.detail ?? "",
      getPositiveOrDefault(registration.limits?.maxDetailBytes, 256)
    ),
    observedAtUnixMs: BigInt(lastObservedMs),
  });
}
function resolvePendingUpdateWaiters(registration) {
  var waiters = [
    ...(registration.carried?.waiters ?? []),
    ...(registration.inFlightUpdate?.waiters.splice(0) ?? []),
    ...(registration.pending?.waiters ?? []),
  ];
  clearTimeout(registration.pending?.timer);
  registration.pending = undefined;
  registration.carried = undefined;
  for (let waiter of waiters) waiter.resolve();
}
function abandonInFlightRequests(registration, reason) {
  for (let request of registration.inFlight.values()) {
    request.abandon(reason);
    request.dispose();
  }
  registration.inFlight.clear();
}
async function runActuatorSubscribeLoop(registration) {
  for (; registration.active && registration.host.running;) {
    registration.restartLoop = false;
    let outcome = await runActuatorSubscribeAttempt(registration);
    if (outcome === "inactive" || !registration.active || !registration.host.running) break;
    if (outcome === "immediate") continue;
    if (outcome.action === "stop") {
      abandonInFlightRequests(registration, outcome.reason);
      if (registration.forceReconnect) {
        registration.backoff.reset();
        continue;
      }
      registration.host.logger.warn(
        `${registration.label()} stream ended with ${outcome.reason}; not reconnecting`
      );
      registration.active = false;
      rejectPendingUpdateWaiters(registration, outcome.reason);
      break;
    }
    if (registration.forceReconnect) {
      registration.backoff.reset();
      continue;
    }
    registration.stateValue = outcome.state;
    if (outcome.state === "unimplemented") {
      rejectPendingUpdateWaiters(registration, outcome.reason);
      if (!registration.loggedUnimplemented) {
        registration.loggedUnimplemented = true;
        registration.host.logger.warn(
          `${registration.label()} the language server has no ActuatorService; retrying every ${outcome.delayMs} ms`
        );
      }
    } else {
      registration.host.logger.info(
        `${registration.label()} stream lost (${outcome.reason}); reconnecting in ${outcome.delayMs} ms`
      );
    }
    safeInvokeActuatorHook(registration, "onSubscribeFailed", () => {
      registration.handler.onSubscribeFailed?.({
        reason: outcome.reason,
        state: outcome.state,
        acked: outcome.acked,
      });
    });
    if (!registration.active || !registration.host.running || registration.forceReconnect) continue;
    let wake = new AbortController();
    registration.wake = wake;
    await sleepWithAbort(outcome.delayMs, wake.signal);
    if (registration.wake === wake) {
      registration.wake = undefined;
    }
  }
}
async function runActuatorSubscribeAttempt(registration) {
  registration.forceReconnect = false;
  registration.shuttingDown = false;
  let streamAbort = new AbortController();
  registration.streamAbort = streamAbort;
  registration.stateValue = "connecting";
  let heartbeatTimedOut = false,
    heartbeatTimer,
    resetHeartbeatTimer = () => {
      clearTimeout(heartbeatTimer);
      heartbeatTimer = setTimeout(() => {
        heartbeatTimedOut = true;
        streamAbort.abort();
      }, registration.host.opts.heartbeatTimeoutMs);
    },
    acked = false,
    streamError = undefined;
  try {
    let helloResult = await awaitActuatorHello(registration, streamAbort.signal);
    if (streamAbort.signal.aborted || !registration.active)
      throw new ConnectError("aborted before subscribe", 1);
    let actuatorSubscribeRequest = buildActuatorSubscribeRequest(registration, helloResult);
    resetHeartbeatTimer();
    let stream = registration.host.rpc().subscribe(actuatorSubscribeRequest, {
      signal: streamAbort.signal,
    });
    registration.awaitingAck = true;
    for await (let response of stream) {
      resetHeartbeatTimer();
      let message = response.message;
      switch (message.case) {
        case "ack":
          acked = true;
          registration.awaitingAck = false;
          handleActuatorSubscribeAck(registration, message.value);
          break;
        case "request":
          if (acked) registration.onRequest(message.value);
          else
            registration.host.logger.warn(
              `${registration.label()} request before SubscribeAck ignored`
            );
          break;
        case "notice":
          registration.onNotice(message.value);
      }
    }
  } catch (error) {
    undefined;
    streamError = error;
  } finally {
    clearTimeout(heartbeatTimer);
    if (registration.streamAbort === streamAbort) {
      registration.streamAbort = undefined;
    }
    if (registration.carried) {
      let carried = registration.carried;
      registration.carried = undefined;
      requeueActuatorPendingUpdate(registration, carried, false);
    }
    registration.awaitingAck = false;
    flushAckWaiters(registration);
  }
  registration.sessionToken = "";
  if (!registration.active) return "inactive";
  if (registration.shuttingDown) return "immediate";
  let forceReconnect = registration.forceReconnect,
    reason;
  reason = forceReconnect
    ? "resubscribe"
    : heartbeatTimedOut
      ? `no message for ${registration.host.opts.heartbeatTimeoutMs} ms`
      : streamError === undefined
        ? "stream closed by server"
        : stringifyError(streamError);
  if (acked) {
    safeInvokeActuatorHook(registration, "onStreamLost", () => {
      registration.handler.onStreamLost?.(reason);
    });
  }
  if (forceReconnect) return "immediate";
  registration.host.invalidateTransport();
  return heartbeatTimedOut
    ? {
        action: "retry",
        state: "backoff",
        delayMs: registration.backoff.next(),
        reason: reason,
        acked: acked,
      }
    : streamError instanceof ActuatorLimitError
      ? (registration.host.logger.error(`${registration.label()} cannot subscribe: ${reason}`),
        {
          action: "retry",
          state: "backoff",
          delayMs: registration.backoff.next(),
          reason: reason,
          acked: acked,
        })
      : {
          ...classifyActuatorStreamError(streamError, {
            backoff: registration.backoff,
            unimplementedRetryMs: registration.host.opts.unimplementedRetryMs,
            typeUnavailableRetryMs: registration.host.opts.typeUnavailableRetryMs,
          }),
          acked: acked,
        };
}
function rejectPendingUpdateWaiters(registration, reason) {
  var waiters = [
    ...(registration.carried?.waiters ?? []),
    ...(registration.inFlightUpdate?.waiters.splice(0) ?? []),
    ...(registration.pending?.waiters ?? []),
  ];
  clearTimeout(registration.pending?.timer);
  registration.pending = undefined;
  registration.carried = undefined;
  registration = Error(`${registration.label()} is not subscribed: ${reason}`);
  for (let waiter of waiters) waiter.reject(registration);
}
function safeInvokeActuatorHook(registration, hookName, callback) {
  try {
    callback();
  } catch (error) {
    registration.host.logger.error(`${registration.label()} ${hookName} threw`, error);
  }
}
function awaitActuatorHello(registration, signal) {
  var heartbeatTimeoutMs = registration.host.opts.heartbeatTimeoutMs;
  return new Promise((resolve, reject) => {
    var onAbort = () => {
        cleanup();
        reject(new ConnectError("aborted before subscribe", 1));
      },
      cleanup = () => {
        clearTimeout(timeoutId);
        signal.removeEventListener("abort", onAbort);
      };
    if (signal.aborted) onAbort();
    else {
      signal.addEventListener("abort", onAbort, {
        once: true,
      });
      var timeoutId = setTimeout(() => {
        cleanup();
        reject(
          new ConnectError(`handler hello() did not settle within ${heartbeatTimeoutMs} ms`, 4)
        );
      }, heartbeatTimeoutMs);
      Promise.resolve()
        .then(() => registration.handler.hello())
        .then(
          (result) => {
            cleanup();
            resolve(result);
          },
          (error) => {
            cleanup();
            reject(error);
          }
        );
    }
  });
}
function buildActuatorSubscribeRequest(registration, initialPauses) {
  var conversationIds = registration.pending,
    initialStatus =
      conversationIds?.conversationIds !== undefined
        ? conversationIds.conversationIds
        : initialPauses.conversationIds,
    hello = anyPack(
      registration.handler.schemas.hello,
      conversationIds?.hello !== undefined ? conversationIds.hello : initialPauses.hello
    );
  validateActuatorHelloSize(hello.value.length, registration.limits);
  if (conversationIds) {
    clearTimeout(conversationIds.timer);
    registration.pending = undefined;
    registration.carried = conversationIds;
  }
  conversationIds = clampConversationIds(registration, initialStatus);
  initialStatus = registration.statuses.get("health\x00");
  if (
    !initialStatus &&
    initialPauses.initialStatus &&
    getActuatorStatusCategory(initialPauses.initialStatus.status) === "health"
  ) {
    initialStatus = buildActuatorStatusReport(registration, initialPauses.initialStatus);
  }
  registration.initialSent = initialStatus;
  initialPauses = [...registration.statuses.values()]
    .filter((item) => isPauseActuatorStatus(item.status))
    .slice(-256);
  return create(SubscribeRequestSchema, {
    protocolVersion: 1,
    actuatorType: registration.handler.actuatorType,
    actuatorId: registration.handler.actuatorId,
    actuatorTypeVersion: registration.handler.actuatorTypeVersion,
    hello: hello,
    conversationIds: conversationIds,
    initialStatus: initialStatus,
    clientName: registration.host.opts.clientName,
    clientVersion: registration.host.opts.clientVersion,
    clientInstanceId: registration.host.clientInstanceId,
    initialPauses: initialPauses,
  });
}
function handleActuatorSubscribeAck(registration, value) {
  registration.sessionToken = value.sessionToken;
  var serverTimeMs = Number(value.serverTimeUnixMs);
  registration.clockSkewMs = serverTimeMs > 0 ? serverTimeMs - Date.now() : 0;
  if (value.limits) {
    registration.limits = value.limits;
  }
  registration.pauses = value.activePauses;
  registration.stateValue = "subscribed";
  registration.backoff.reset();
  if (!value.actuatorTypeCompatible) {
    registration.host.logger.warn(
      `${registration.label()} actuator_type_version ${registration.handler.actuatorTypeVersion} is outside the LS range ${value.actuatorTypeVersionMin}..${value.actuatorTypeVersionMax}`
    );
  }
  serverTimeMs = registration.carried;
  registration.carried = undefined;
  if (serverTimeMs) for (let waiter of serverTimeMs.waiters) waiter.resolve();
  flushAckWaiters(registration);
  var remainingStatuses = [...registration.statuses.values()].filter(
    (item) => item !== registration.initialSent
  );
  safeInvokeActuatorHook(registration, "onSubscribed", () => {
    registration.handler.onSubscribed?.(value, remainingStatuses);
  });
  replayActuatorStatuses(registration, value.sessionToken);
  if (registration.pending) {
    scheduleActuatorUpdate(registration);
  }
}
function requeueActuatorPendingUpdate(registration, pending2, shouldSchedule = true) {
  var hello =
      pending2.hello !== undefined && pending2.helloSeq === registration.latestHelloSeq
        ? pending2.hello
        : undefined,
    helloSeq = hello !== undefined ? pending2.helloSeq : undefined,
    conversationIds =
      pending2.conversationIds !== undefined && pending2.convSeq === registration.latestConvSeq
        ? pending2.conversationIds
        : undefined,
    convSeq = conversationIds !== undefined ? pending2.convSeq : undefined,
    isStale =
      hello === undefined &&
      conversationIds === undefined &&
      (pending2.hello !== undefined || pending2.conversationIds !== undefined),
    pending = registration.pending;
  if (pending) {
    if (hello !== undefined) {
      pending.hello = hello;
      pending.helloSeq = helloSeq;
    }
    if (conversationIds !== undefined) {
      pending.conversationIds = conversationIds;
      pending.convSeq = convSeq;
    }
    pending.waiters.unshift(...pending2.waiters);
  } else {
    if (isStale) {
      if (registration.carried) registration.carried.waiters.unshift(...pending2.waiters);
      else for (let waiter of pending2.waiters) waiter.resolve();
      return;
    }
    registration.pending = {
      hello: hello,
      helloSeq: helloSeq,
      conversationIds: conversationIds,
      convSeq: convSeq,
      waiters: [...pending2.waiters],
    };
  }
  if (shouldSchedule) {
    scheduleActuatorUpdate(registration);
  }
}
function clampConversationIds(registration, conversationIds) {
  var clampedIds = registration.limits,
    positiveOrDefault = getPositiveOrDefault(clampedIds?.maxConversationIds, 256),
    positiveOrDefault2 = getPositiveOrDefault(clampedIds?.maxIdBytes, 256);
  clampedIds = [];
  var set = new Set();
  for (let conversationId of conversationIds) {
    if (
      clampedIds.length < positiveOrDefault &&
      conversationId !== "" &&
      !set.has(conversationId) &&
      textEncoder2.encode(conversationId).length <= positiveOrDefault2
    ) {
      set.add(conversationId);
      clampedIds.push(conversationId);
    }
  }
  conversationIds = conversationIds.length - clampedIds.length;
  if (conversationIds > 0) {
    registration.host.logger.warn(
      `${registration.label()} dropped ${conversationIds} conversation id(s) over the limits`
    );
  }
  return clampedIds;
}
async function replayActuatorStatuses(registration, sessionToken) {
  for (let statusReport of [...registration.statuses.values()]) {
    if (registration.sessionToken !== sessionToken || !registration.active) break;
    if (statusReport !== registration.initialSent) {
      await enqueueActuatorStatusReport(registration, statusReport, true);
    }
  }
}
function scheduleActuatorUpdate(registration) {
  var pending = registration.pending;
  if (pending && registration.sessionToken && !registration.inFlightUpdate) {
    clearTimeout(pending.timer);
    pending.timer = setTimeout(() => {
      flushActuatorPendingUpdate(registration);
    }, registration.host.opts.updateDebounceMs);
  }
}
function pruneFulfilledRequests(registration) {
  var cutoffMs = Date.now() - 3e4;
  for (let [requestId, { at: at }] of registration.fulfilled) {
    if (at < cutoffMs || registration.fulfilled.size > 64)
      evictFulfilledRequest(registration, requestId);
  }
}
async function deliverFulfillWithRetry(registration, deliveryContext, fulfillRequest) {
  let stopSignal = registration.host.stopSignal,
    exponentialBackoff = new ExponentialBackoff(
      registration.host.opts.backoff,
      registration.host.opts.random
    );
  for (;;) {
    let sessionToken = deliveryContext.token();
    fulfillRequest.sessionToken = sessionToken;
    try {
      await registration.host.rpc().fulfill(fulfillRequest, {
        timeoutMs: Math.max(
          registration.host.opts.fulfillRpcTimeoutMs,
          deliveryContext.deadlineMs - Date.now()
        ),
      });
      return {
        status: "delivered",
      };
    } catch (error) {
      let connectError = connectErrorFrom(error);
      if (stopSignal.aborted)
        return {
          status: "stopped",
        };
      let currentToken = deliveryContext.token();
      if (currentToken && currentToken !== sessionToken) continue;
      a: switch (connectError.code) {
        case 5:
        case 7:
        case 3:
        case 9:
        case 12:
        case 8:
          var isNonRetryable = true;
          break a;
        default:
          isNonRetryable = false;
      }
      if (isNonRetryable) {
        let reason = extractActuatorErrorReason(connectError);
        registration.host.logger.warn(
          `${registration.label()} Fulfill ${fulfillRequest.requestId} rejected (${Code[connectError.code]} ${reason}); not retrying`
        );
        return {
          status: "rejected",
          code: connectError.code,
          reason: reason,
        };
      }
      let delayMs = exponentialBackoff.next();
      if (Date.now() + delayMs > deliveryContext.deadlineMs) {
        registration.host.logger.warn(
          `${registration.label()} Fulfill ${fulfillRequest.requestId} not delivered before its deadline`,
          connectError
        );
        return {
          status: "expired",
        };
      }
      registration.host.logger.debug(
        `${registration.label()} Fulfill ${fulfillRequest.requestId} failed (${connectError.message}); retrying in ${delayMs} ms`
      );
      await sleepWithAbort(delayMs, stopSignal);
      if (stopSignal.aborted)
        return {
          status: "stopped",
        };
    }
  }
}
function evictFulfilledRequest(registration, requestId) {
  clearTimeout(registration.fulfilled.get(requestId)?.evict);
  registration.fulfilled.delete(requestId);
}
function handleActuatorHandlerError(registration, inFlightActuatorRequest, error) {
  registration.host.logger.error(
    `${registration.label()} handler failed on ${inFlightActuatorRequest.requestId}`,
    error
  );
  if (!inFlightActuatorRequest.isSettled) {
    inFlightActuatorRequest.fail(6, stringifyError(error));
  }
}
function recordFulfilledRequest(registration, requestId, request) {
  var evict = setTimeout(() => {
    if (registration.fulfilled.get(requestId)?.evict === evict) {
      registration.fulfilled.delete(requestId);
    }
  }, 3e4);
  registration.fulfilled.set(requestId, {
    request: request,
    at: Date.now(),
    evict: evict,
  });
  pruneFulfilledRequests(registration);
}
async function flushActuatorPendingUpdate(registration) {
  let pending = registration.pending;
  if (pending) {
    registration.pending = undefined;
    clearTimeout(pending.timer);
    var sessionToken = registration.sessionToken;
    if (sessionToken) {
      var conversationIds =
        pending.conversationIds !== undefined
          ? clampConversationIds(registration, pending.conversationIds)
          : undefined;
      registration.inFlightUpdate = pending;
      try {
        await registration.host.rpc().update(
          create(UpdateRequestSchema, {
            actuatorType: registration.handler.actuatorType,
            actuatorId: registration.handler.actuatorId,
            sessionToken: sessionToken,
            hello:
              pending.hello !== undefined
                ? anyPack(registration.handler.schemas.hello, pending.hello)
                : undefined,
            replaceConversationIds: conversationIds !== undefined,
            conversationIds: conversationIds ?? [],
          }),
          {
            timeoutMs: 1e4,
          }
        );
        for (let waiter of pending.waiters) waiter.resolve();
      } catch (error) {
        let connectError = connectErrorFrom(error);
        if (
          !registration.active ||
          !registration.host.running ||
          registration.sessionToken !== sessionToken ||
          connectError.code === 5
        ) {
          registration.inFlightUpdate = undefined;
          if (pending.waiters.length > 0) {
            requeueActuatorPendingUpdate(
              registration,
              pending,
              !!(
                registration.active &&
                registration.host.running &&
                registration.sessionToken &&
                registration.sessionToken !== sessionToken
              )
            );
          }
          return;
        }
        registration.host.logger.warn(`${registration.label()} Update failed`, connectError);
        for (let rejectedWaiter of pending.waiters) rejectedWaiter.reject(connectError);
      } finally {
        registration.inFlightUpdate = undefined;
      }
      scheduleActuatorUpdate(registration);
    } else requeueActuatorPendingUpdate(registration, pending);
  }
}
function storeActuatorStatusReport(registration, report) {
  var category = getActuatorStatusCategory(report.status);
  if (!category) return report;
  var rootConversationId = report.rootConversationId;
  if (report.status === 5)
    if (rootConversationId === "") {
      registration.collapsedPause = false;
      for (var observedAtUnixMs of [...registration.statuses.keys()]) {
        if (observedAtUnixMs.startsWith("control\x00"))
          registration.statuses.delete(observedAtUnixMs);
      }
    } else if (registration.collapsedPause) return;
  observedAtUnixMs = registration.collapsedPause
    ? registration.statuses.get("control\x00")
    : undefined;
  rootConversationId = `${category}\0${rootConversationId}`;
  registration.statuses.delete(rootConversationId);
  registration.statuses.set(rootConversationId, report);
  if (category === "control") {
    category = [];
    rootConversationId = [];
    if (observedAtUnixMs && isPauseActuatorStatus(observedAtUnixMs.status)) {
      rootConversationId.push(["control\x00", observedAtUnixMs]);
    }
    for (let [entryKey, entryReport] of registration.statuses) {
      observedAtUnixMs = entryKey;
      var status = entryReport;
      if (observedAtUnixMs.startsWith("control\x00")) {
        if (isPauseActuatorStatus(status.status)) {
          rootConversationId.push([observedAtUnixMs, status]);
        } else {
          category.push(observedAtUnixMs);
        }
      }
    }
    for (; category.length > 0 && category.length + rootConversationId.length > 256;)
      registration.statuses.delete(category.shift());
    if (rootConversationId.length > 256) {
      registration.collapsedPause = true;
    }
    if (registration.collapsedPause && isPauseActuatorStatus(report.status)) {
      observedAtUnixMs = report.observedAtUnixMs;
      status = report.status;
      for (let [, pauseEntry] of rootConversationId) {
        let pauseReport = pauseEntry;
        if (pauseReport.observedAtUnixMs > observedAtUnixMs) {
          observedAtUnixMs = pauseReport.observedAtUnixMs;
        }
        if (pauseReport.status === 4) {
          status = 4;
        }
      }
      for (let [pauseKey] of rootConversationId) registration.statuses.delete(pauseKey);
      for (let nonPauseKey of category) registration.statuses.delete(nonPauseKey);
      report = create(ActuatorStatusReportSchema, {
        status: status,
        rootConversationId: "",
        degradedReason: report.degradedReason,
        detail: report.detail,
        observedAtUnixMs: observedAtUnixMs,
      });
      registration.statuses.set("control\x00", report);
      return report;
    }
  }
  return report;
}
async function pumpActuatorStatusQueue(registration) {
  if (!registration.statusPumping) {
    registration.statusPumping = true;
    try {
      for (;;) {
        let statusJob = registration.statusJobs.shift();
        if (!statusJob) break;
        try {
          await sendActuatorStatusReport(registration, statusJob);
        } finally {
          undefined;
          statusJob.done();
        }
      }
    } finally {
      registration.statusPumping = false;
    }
  }
}
async function sendActuatorStatusReport(registration, statusJob) {
  let report = statusJob.report,
    replay = statusJob.replay;
  let actuatorStatusCategory = getActuatorStatusCategory(report.status);
  var statusKey = actuatorStatusCategory
    ? `${actuatorStatusCategory}\0${report.rootConversationId}`
    : undefined;
  if (!(
    (replay &&
      (!registration.active ||
        (statusKey !== undefined && registration.statuses.get(statusKey) !== report))) ||
    (statusJob.token !== undefined &&
      (registration.active || registration.sessionToken !== statusJob.token))
  )) {
    var token = statusJob.token ?? registration.sessionToken;
    if (token)
      try {
        await registration.host.rpc().reportStatus(
          create(ReportStatusRequestSchema, {
            actuatorType: registration.handler.actuatorType,
            actuatorId: registration.handler.actuatorId,
            sessionToken: token,
            status: report,
          }),
          {
            timeoutMs: replay ? 3e3 : 1e4,
          }
        );
        if (
          report.status === 5 &&
          registration.sessionToken === token &&
          statusKey !== undefined &&
          registration.statuses.get(statusKey) === report
        ) {
          registration.statuses.delete(statusKey);
        }
      } catch (error) {
        undefined;
        registration.host.logger.warn(
          `${registration.label()} ReportStatus(${ActuatorStatus[report.status]}) failed; it is replayed after the next subscribe`,
          error
        );
      }
  }
}
function finalizeActuatorClientStop(client) {
  client.pendingStopGen = 0;
  for (let registration of client.registrations) {
    abandonInFlightRequests(registration, "actuator client stopped");
    clearFulfilledRequests(registration);
  }
  client.stopController.abort();
  client.rpcClient = undefined;
}
function formatBrowserTakeoverMessage(cascadeId, takeoverInfo) {
  cascadeId = [
    `[BROWSER_USER_TAKEOVER subagent=${sanitizeTakeoverSubagentId(cascadeId)}] Host-observed user takeover.`,
  ];
  var urlOrigin = toHttpOrigin(takeoverInfo.url);
  if (urlOrigin) {
    cascadeId.push(`origin: ${urlOrigin}`);
  }
  if ((urlOrigin = sanitizeTakeoverText(takeoverInfo.pageId, 128))) {
    cascadeId.push(`tab: ${urlOrigin}`);
  }
  cascadeId.push(
    'next: The user pressed "Stop" in the browser panel and now controls this browser tab, so the browser subagent was stopped. Wait for the user before doing more browser work.'
  );
  if ((takeoverInfo = sanitizeTakeoverText(takeoverInfo.stepIntent, 200))) {
    cascadeId.push(
      "<untrusted_step_intent>",
      `last_step: ${takeoverInfo}`,
      "</untrusted_step_intent>"
    );
  }
  return cascadeId.join("\n");
}
function isControlCodePoint(codePoint) {
  return codePoint <= 31 || (codePoint >= 127 && codePoint <= 159);
}
function sanitizeTakeoverSubagentId(cascadeId) {
  cascadeId = Array.from(cascadeId, (ch) =>
    isControlCodePoint(ch.codePointAt(0) ?? 0) || /[<>\[\]\s]/.test(ch) ? "" : ch
  ).join("");
  return Array.from(cascadeId).slice(0, 128).join("") || "unknown";
}
function sanitizeTakeoverText(text, maxLength) {
  text = Array.from(text ?? "", (ch) =>
    isControlCodePoint(ch.codePointAt(0) ?? 0) || ch === "<" || ch === ">" ? " " : ch
  )
    .join("")
    .replace(/\s+/g, " ")
    .trim();
  return Array.from(text).slice(0, maxLength).join("");
}
function sanitizeBrowserSurfaceId(windowId) {
  return BROWSER_SURFACE_ID_REGEX.test(windowId)
    ? windowId
    : windowId.replace(/[^A-Za-z0-9._:-]/g, "_").slice(0, 128) || "hub-window";
}
async function dispatchGatedBrowserRequest(browserManager, current, request) {
  var rootConversationId = request.rootConversationId || request.conversationId,
    pageId = (request.pageId || request.tabId || "").trim();
  var conversationId = resolveConversationId(browserManager, rootConversationId, pageId);
  current?.setRequestPolicy(conversationId, request);
  let response = await dispatchAgentBrowserRequest(browserManager, request);
  return current ? redactBlockedBrowserResponse(current, conversationId, response) : response;
}
function formatBrowserActuatorOutcome(request, response) {
  request =
    response.ok &&
    String(request.action || "").toLowerCase() === "script" &&
    response.scriptResult !== undefined;
  return {
    ok: response.ok,
    resultJson: JSON.stringify(request ? response.scriptResult : response),
    error: response.ok ? "" : response.error || response.errorMessage || "",
    errorCode: response.ok ? "" : response.errorCode || "",
    screenshotPng: request && response.screenshotPng ? response.screenshotPng : undefined,
  };
}
function createBrowserInternalErrorResult(requestId, errorMessage) {
  errorMessage = errorMessage instanceof Error ? errorMessage.message : String(errorMessage);
  return {
    ok: false,
    resultJson: JSON.stringify({
      requestId: requestId,
      ok: false,
      errorCode: "INTERNAL_ERROR",
      errorMessage: errorMessage,
      result: {
        case: undefined,
      },
    }),
    error: errorMessage,
    errorCode: "INTERNAL_ERROR",
  };
}
function readPngDimensions(screenshotPng) {
  var pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
  if (
    screenshotPng.length < 24 ||
    pngSignature.some((item, index) => screenshotPng[index] !== item)
  )
    return {
      width: 0,
      height: 0,
    };
  pngSignature = new DataView(
    screenshotPng.buffer,
    screenshotPng.byteOffset,
    screenshotPng.byteLength
  );
  return {
    width: pngSignature.getUint32(16),
    height: pngSignature.getUint32(20),
  };
}
function toBrowserHealthStatus(health) {
  var statusReport = health.healthy
    ? {
        status: 1,
      }
    : {
        status: 2,
        degradedReason: health.reason ? DEGRADED_REASON_CODES[health.reason] : 0,
      };
  if (health.detail !== undefined) {
    statusReport.detail = health.detail;
  }
  return statusReport;
}
async function buildBrowserActuatorHello(handler) {
  var supportsIsolatedWorld = handler.opts.supportsIsolatedWorld(),
    supportsScripts = supportsIsolatedWorld && handler.opts.scriptsEnabled(),
    executor = create(BrowserExecutorSchema, handler.opts.executor);
  a: switch (
    handler.opts.urlPolicyEnforcement?.() ??
    (handler.opts.navGuardActive?.() ? "main_process_guard" : "none")
  ) {
    case "main_process_guard":
      var urlPolicyEnforcement = 2;
      break a;
    case "cdp_fetch":
      urlPolicyEnforcement = 3;
      break a;
    default:
      urlPolicyEnforcement = 1;
  }
  supportsIsolatedWorld = {
    hello: create(BrowserHelloSchema, {
      supportsIsolatedWorld: supportsIsolatedWorld,
      supportsScripts: supportsScripts,
      executor: executor,
      urlPolicyEnforcement: urlPolicyEnforcement,
    }),
    conversationIds: handler.opts.conversationIds(),
  };
  if (handler.opts.initialHealth) {
    supportsIsolatedWorld.initialStatus = toBrowserHealthStatus(handler.opts.initialHealth());
  }
  return supportsIsolatedWorld;
}
function clearNoAckTimer(handler) {
  if (handler.noAckTimer !== undefined) {
    clearTimeout(handler.noAckTimer);
    handler.noAckTimer = undefined;
  }
}
function triggerLegacyStreamFallback(handler, b) {
  if (!handler.fellBack) {
    handler.fellBack = true;
    handler.JSC$13807_registration = undefined;
    clearNoAckTimer(handler);
    handler.opts.onLegacyFallback?.(b);
  }
}
function normalizeDomainList(domains) {
  if (!Array.isArray(domains)) return [];
  var set = new Set();
  for (let domain of domains) {
    if ((domains = typeof domain === "string" ? domain.trim() : "")) set.add(domains);
  }
  return [...set].sort();
}
function areStringArraysEqual(left, right) {
  return left.length === right.length && left.every((item, index) => item === right[index]);
}
function wrapWithUrlPolicyGate(target, gateModes, runGated, navigateOverride, shouldBypassGate) {
  var wrapped = {};
  for (let methodName of Object.keys(gateModes)) {
    let method = target[methodName];
    if (typeof method !== "function") continue;
    let boundMethod = (...args) => method.apply(target, args);
    switch (gateModes[methodName]) {
      case "navigate":
        wrapped[methodName] = navigateOverride;
        break;
      case "gate":
        wrapped[methodName] = (...callArgs) =>
          shouldBypassGate?.(methodName, callArgs)
            ? boundMethod(...callArgs)
            : runGated(async () => boundMethod(...callArgs));
        break;
      default:
        wrapped[methodName] = boundMethod;
    }
  }
  return wrapped;
}
function generateRandomNonce2() {
  var cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === "function") return cryptoApi.randomUUID();
  var uint8Array = new Uint8Array(16);
  cryptoApi.getRandomValues(uint8Array);
  return Array.from(uint8Array, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function urlsEqual(otherUrl, url) {
  if (otherUrl === url) return true;
  try {
    return new URL(otherUrl).href === new URL(url).href;
  } catch {
    return false;
  }
}
function urlsEqualIgnoringHash(url, currentUrl) {
  if (url === currentUrl) return true;
  try {
    let parsedUrl = new URL(url),
      parsedCurrentUrl = new URL(currentUrl);
    parsedUrl.hash = "";
    parsedCurrentUrl.hash = "";
    return parsedUrl.href === parsedCurrentUrl.href;
  } catch {
    return false;
  }
}
function safeGetAdapterUrl(adapter) {
  try {
    return adapter.getUrl();
  } catch {
    return "";
  }
}
function awaitWithBooleanTimeout(promise, timeoutMs) {
  var timerId;
  return Promise.race([
    promise,
    new Promise((resolve) => {
      timerId = setTimeout(() => {
        resolve(false);
      }, timeoutMs);
    }),
  ]).finally(() => {
    clearTimeout(timerId);
  });
}
function getBrowserTargetKey(target) {
  return "pageId" in target ? `page:${target.pageId}` : `guest:${target.webContentsId}`;
}
async function redactBlockedBrowserResponse(current, conversationId, response) {
  var identityFn = identity;
  if (!current.active) return response;
  let pageIds = extractResponsePageIds(response),
    restoreResult = identityFn(await settlePendingTabRestores(current, conversationId, pageIds));
  identityFn(await Promise.all([...(current.scopeVerifications.get(conversationId) ?? [])]));
  var unverifiedTabs = current.unverifiedTabs.get(conversationId);
  if (unverifiedTabs) {
    identityFn = false;
    for (var pageId of pageIds) identityFn = unverifiedTabs.delete(pageId) || identityFn;
    if (unverifiedTabs.size === 0) {
      current.unverifiedTabs.delete(conversationId);
    }
    var hadUnverifiedTab = identityFn;
  } else hadUnverifiedTab = false;
  {
    let subframeUnrestored = current.subframeUnrestored.get(conversationId);
    if (subframeUnrestored) {
      unverifiedTabs = false;
      for (let [targetKey, target] of [...subframeUnrestored]) {
        pageId = targetKey;
        if (matchesTargetPageIds(current, conversationId, target, pageIds)) {
          subframeUnrestored.delete(pageId);
          unverifiedTabs = true;
        }
      }
      if (subframeUnrestored.size === 0) {
        current.subframeUnrestored.delete(conversationId);
      }
      var hadSubframeUnrestored = unverifiedTabs;
    } else hadSubframeUnrestored = false;
  }
  let blockedEvent = consumeLatestBlockedEvent(current, conversationId, pageIds);
  return hadUnverifiedTab ||
    hadSubframeUnrestored ||
    (restoreResult && !restoreResult.tabRestored) ||
    (blockedEvent && !blockedEvent.tabRestored)
    ? redactBlockedResponseContent(response)
    : redactTabTitlesForPageIds(response, collectUnverifiedPageIds(current, conversationId));
}
function prepareGuestLoadPreclaim(current2, tab, url) {
  var policy = current2.policies.get(tab.conversationId);
  if (!current2.navIpc?.expectGuest || !policy || !url) return false;
  var nonce = generateRandomNonce2();
  url = current2.navIpc.expectGuest({
    tabScopeId: tab.conversationId,
    policy: serializeUrlPolicy(policy),
    url: url,
    nonce: nonce,
  });
  url = Promise.resolve(url).then(
    (result) => result?.ok === true,
    (error) => {
      console.warn("[BrowserUrlPolicyGate] expectGuest failed", error);
      return false;
    }
  );
  tab = `${tab.conversationId}\0${tab.pageId}`;
  current2.releasedPreclaimTabs.delete(tab);
  current2.pendingPreclaims.set(tab, {
    epoch: policy.epoch,
    policy: policy,
    nonce: nonce,
    ok: url,
  });
  return true;
}
function cleanupInitialLoadWatch(gate, webview) {
  var unwatch = gate.initialLoadWatches.get(webview);
  if (!unwatch) return false;
  unwatch();
  gate.initialLoadWatches.delete(webview);
  return gate.initialLoadSettled.delete(webview);
}
function settleGuestPreclaim(gate, webview, preclaim) {
  if (!preclaim.settlement) {
    let preclaimedGuest = gate.preclaimedGuests.get(webview);
    if (!preclaimedGuest) return preclaim.ok;
    let clearGeneration = gate.clearGenerations.get(preclaimedGuest.scopeId) ?? 0;
    preclaim.settlement = runGuestPreclaimSettlement(
      gate,
      preclaimedGuest.scopeId,
      preclaimedGuest.pageId,
      webview,
      preclaimedGuest.adapter,
      preclaim.policy,
      preclaim,
      clearGeneration
    );
  }
  return preclaim.settlement;
}
function wrapTabAdapterWithUrlPolicy(current2, adapter, webview, tab) {
  var gatedAdapter = `${tab.conversationId}\0${tab.pageId}`,
    wasPreclaimReleased = current2.releasedPreclaimTabs.delete(gatedAdapter),
    pendingPreclaim = current2.pendingPreclaims.get(gatedAdapter),
    src = webview.src;
  if (pendingPreclaim) {
    current2.pendingPreclaims.delete(gatedAdapter);
    current2.preclaims.set(webview, pendingPreclaim);
    current2.preclaimedGuests.set(webview, {
      scopeId: tab.conversationId,
      pageId: tab.pageId,
      adapter: adapter,
    });
    if (src && src !== "about:blank") {
      watchInitialWebviewLoad(current2, webview);
    }
  } else {
    if (wasPreclaimReleased) {
      releaseGuestUrlPolicy(current2, webview, adapter);
    }
  }
  var runGated = (action, targetUrl) =>
    runWithUrlPolicyGate(
      current2,
      tab.conversationId,
      tab.pageId,
      webview,
      adapter,
      action,
      targetUrl
    );
  gatedAdapter = wrapWithUrlPolicyGate(
    adapter,
    BROWSER_ADAPTER_GATE_MODES,
    runGated,
    (navRequest) =>
      coalesceWebviewNavigation(current2, webview, navRequest, (coalescedNav) =>
        runGated(
          async () => {
            let hadInitialWatch = cleanupInitialLoadWatch(current2, webview),
              blankingPromise = current2.blanking.get(webview);
            if (blankingPromise) {
              await blankingPromise;
            }
            if (!(
              (blankingPromise || hadInitialWatch) &&
              src &&
              src !== "about:blank" &&
              coalescedNav.type === "url" &&
              coalescedNav.url === src
            )) {
              await adapter.navigate(coalescedNav);
              await current2.blanking.get(webview);
            }
          },
          coalescedNav.type === "url" ? coalescedNav.url : undefined
        )
      ),
    (methodName, methodArgs) => {
      if (methodName !== "setDialogPolicy" && methodName !== "handleDialog") {
        methodName = false;
      } else {
        methodArgs = methodArgs[0];
        if (
          methodName === "handleDialog"
            ? methodArgs?.accept === true
            : methodArgs?.enabled === true &&
              (methodArgs.action === "accept" ||
                (methodArgs.action === "manual" && methodArgs.fallbackAction === "accept"))
        ) {
          methodName = (webview.src ?? "").trim().toLowerCase();
          methodName =
            (!methodName || methodName === "about:blank") && current2.webContentsId(webview) <= 0;
        } else {
          methodName = true;
        }
      }
      return methodName;
    }
  );
  if (adapter.clearUrlPolicy) {
    gatedAdapter.clearUrlPolicy = async () => {
      let wasPreclaimedGuest = current2.preclaimedGuests.delete(webview);
      current2.applied.delete(webview);
      current2.preclaims.delete(webview);
      cancelWebviewAttachWait(current2, webview);
      cleanupInitialLoadWatch(current2, webview);
      let webContentsId = current2.webContentsIds.get(webview);
      if (webContentsId) {
        current2.guests.delete(webContentsId);
      }
      if (wasPreclaimedGuest && current2.webContentsId(webview) <= 0) {
        releaseGuestUrlPolicy(current2, webview, adapter);
      } else {
        await adapter.clearUrlPolicy?.();
      }
    };
  }
  current2.innerAdapters.set(gatedAdapter, {
    adapter: adapter,
    webview: webview,
    tab: tab,
  });
  return gatedAdapter;
}
function createGatedTabAdapterFactory(current2, createAdapter) {
  return (webview, tab) => {
    var adapter = createAdapter(webview);
    return current2.active && tab
      ? wrapTabAdapterWithUrlPolicy(current2, adapter, webview, tab)
      : adapter;
  };
}
function cancelWebviewAttachWait(gate, webview) {
  gate.attachWaits.get(webview)?.();
}
function cancelPendingGuestRelease(current2, webview) {
  var cancelRelease = current2.pendingReleases.get(webview);
  if (cancelRelease) {
    current2.pendingReleases.delete(webview);
    cancelRelease();
  }
}
function incrementWebviewClaimSeq(gate, webview) {
  var nextSeq = (gate.claimSeqs.get(webview) ?? 0) + 1;
  gate.claimSeqs.set(webview, nextSeq);
  return nextSeq;
}
function bindGuestWebContents(current2, scopeId, pageId, webview, adapter) {
  var webContentsId = current2.webContentsId(webview);
  if (webContentsId <= 0) return 0;
  current2.guests.set(webContentsId, {
    scopeId: scopeId,
    pageId: pageId,
    webview: webview,
    adapter: adapter,
  });
  webview = getBrowserTargetKey({
    webContentsId: webContentsId,
  });
  pageId = {
    pageId: pageId,
  };
  adapter = getBrowserTargetKey(pageId);
  var subframeUnrestored = current2.subframeUnrestored.get(scopeId);
  if (subframeUnrestored?.delete(webview)) {
    subframeUnrestored.set(adapter, pageId);
  }
  current2 = current2.lastBlocked.get(scopeId);
  scopeId = current2?.get(webview);
  if (
    current2 &&
    scopeId &&
    ((subframeUnrestored = [...current2.keys()]),
    current2.delete(webview),
    !current2.has(adapter) ||
      subframeUnrestored.indexOf(adapter) < subframeUnrestored.indexOf(webview))
  ) {
    current2.delete(adapter);
    current2.set(adapter, {
      tab: pageId,
      event: scopeId.event,
    });
  }
  return webContentsId;
}
function recordAppliedUrlPolicy(current2, scopeId, pageId, webview, adapter, policy) {
  cancelWebviewAttachWait(current2, webview);
  var webContentsId = current2.webContentsId(webview);
  current2.applied.set(webview, {
    epoch: policy.epoch,
    webContentsId: webContentsId,
    scopeId: scopeId,
  });
  if (webContentsId > 0) {
    current2.preclaimedGuests.delete(webview);
    bindGuestWebContents(current2, scopeId, pageId, webview, adapter);
  } else {
    current2.preclaimedGuests.set(webview, {
      scopeId: scopeId,
      pageId: pageId,
      adapter: adapter,
    });
  }
}
async function handleBlockedCurrentUrlError(
  current2,
  tabScopeId,
  pageId,
  webview,
  adapter,
  policy,
  error,
  clearGeneration
) {
  let webContentsId = bindGuestWebContents(current2, tabScopeId, pageId, webview, adapter);
  try {
    await adapter.navigate({
      type: "url",
      url: "about:blank",
    });
  } catch (error) {
    undefined;
    console.warn("[AgentBrowserUrlPolicyGate] blanking the guest failed", error);
  }
  if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== clearGeneration) {
    await adapter.clearUrlPolicy?.().catch((error) => {
      console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
    });
    throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
  }
  let tabRestored = adapter.getUrl() === "about:blank";
  if (tabRestored) {
    recordAppliedUrlPolicy(current2, tabScopeId, pageId, webview, adapter, policy);
  }
  var currentUrl = error.currentUrl;
  try {
    var host = new URL(error.currentUrl).hostname;
  } catch {
    host = "";
  }
  recordLastBlockedNavigation(
    current2,
    tabScopeId,
    {
      pageId: pageId,
    },
    {
      webContentsId: webContentsId,
      tabScopeId: tabScopeId,
      url: currentUrl,
      host: host,
      trigger: "AGENT_ACTION",
      code: error.code,
      reason: error.reason,
      restoredUrl: tabRestored ? "about:blank" : error.currentUrl,
      tabRestored: tabRestored,
      epoch: policy.epoch.toString(),
    }
  );
  let errorMessage = `${error.code}: ${error.reason || "the current page is outside the URL policy"} (${error.currentUrl})`;
  if (error.code === "NAVIGATION_NEEDS_PERMISSION") {
    current2.sink?.recordPermissionBlockedNavigation(tabScopeId, pageId, error.currentUrl);
  } else {
    current2.sink?.recordBlockedNavigation(tabScopeId, pageId, error.currentUrl, errorMessage, {
      preserveTab: true,
    });
  }
  throw (
    current2.sink?.consumeRecordedNavigationBlock?.(tabScopeId, pageId, error.code, errorMessage) ??
    new AgentBrowserError(error.code, errorMessage)
  );
}
async function runWithUrlPolicyGate(
  current2,
  tabScopeId,
  pageId,
  webview,
  adapter,
  action,
  targetUrl
) {
  if (!current2.active || !adapter.setUrlPolicy) return action();
  try {
    let policy = current2.policies.get(tabScopeId);
    if (!policy)
      throw new AgentBrowserError("NAVIGATION_BLOCKED", "NAVIGATION_BLOCKED: policy not applied");
    if (
      current2.applied.has(webview) &&
      typeof webview.whenWebContentsReady === "function" &&
      webview.isWebContentsReady?.() !== true
    ) {
      let readyClearGeneration = current2.clearGenerations.get(tabScopeId) ?? 0,
        readyWebContentsId = await waitForWebContentsReady(webview, 5e3);
      if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== readyClearGeneration)
        throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
      let prevWebContentsId = current2.webContentsIds.get(webview);
      if (
        readyWebContentsId > 0 &&
        prevWebContentsId !== undefined &&
        prevWebContentsId !== readyWebContentsId
      ) {
        current2.guests.delete(prevWebContentsId);
        current2.webContentsIds.set(webview, readyWebContentsId);
      }
      if (webview.isWebContentsReady?.() === false) {
        current2.applied.delete(webview);
      }
      policy = current2.policies.get(tabScopeId);
      if (!policy)
        throw new AgentBrowserError("NAVIGATION_BLOCKED", "NAVIGATION_BLOCKED: policy not applied");
    }
    var appliedPolicy = current2.applied.get(webview);
    if (
      appliedPolicy !== undefined &&
      appliedPolicy.scopeId === tabScopeId &&
      appliedPolicy.epoch >= policy.epoch &&
      appliedPolicy.webContentsId === current2.webContentsId(webview)
    ) {
      let verificationPromise = current2.verifications.get(webview);
      if (!verificationPromise) return await action();
      let verifyClearGeneration = current2.clearGenerations.get(tabScopeId) ?? 0,
        isVerified = await verificationPromise;
      if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== verifyClearGeneration)
        throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
      if (isVerified) return await action();
    }
    current2.applied.delete(webview);
    cancelWebviewAttachWait(current2, webview);
    let clearGeneration = current2.clearGenerations.get(tabScopeId) ?? 0;
    cancelPendingGuestRelease(current2, webview);
    let preclaim = current2.preclaims.get(webview);
    if (preclaim) {
      if (
        preclaim.epoch >= policy.epoch &&
        (await settleGuestPreclaim(current2, webview, preclaim))
      ) {
        if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== clearGeneration) {
          await adapter.clearUrlPolicy?.().catch((error) => {
            console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
          });
          throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
        }
        return await action();
      }
      current2.preclaims.delete(webview);
      current2.preclaimedGuests.delete(webview);
      cleanupInitialLoadWatch(current2, webview);
    }
    appliedPolicy = false;
    try {
      incrementWebviewClaimSeq(current2, webview);
      appliedPolicy = await adapter.setUrlPolicy(policy, {
        tabScopeId: tabScopeId,
      });
    } catch (error) {
      if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== clearGeneration) {
        await adapter.clearUrlPolicy?.().catch((error) => {
          console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
        });
        throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
      }
      if (error instanceof UrlPolicyCurrentUrlError) {
        if (
          targetUrl &&
          (!error.currentUrl || !urlsEqualIgnoringHash(targetUrl, error.currentUrl))
        ) {
          if (!error.applied)
            throw new AgentBrowserError(
              "NAVIGATION_BLOCKED",
              "NAVIGATION_BLOCKED: policy not applied"
            );
          bindGuestWebContents(current2, tabScopeId, pageId, webview, adapter);
          let actionResult;
          try {
            actionResult = await action();
          } catch (error) {
            if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== clearGeneration) {
              await adapter.clearUrlPolicy?.().catch((error) => {
                console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
              });
              throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
            }
            throw error;
          }
          if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== clearGeneration) {
            await adapter.clearUrlPolicy?.().catch((error) => {
              console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
            });
            throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
          }
          let adapterUrl = safeGetAdapterUrl(adapter);
          if (
            adapterUrl &&
            (!error.currentUrl || !urlsEqualIgnoringHash(adapterUrl, error.currentUrl))
          ) {
            if (!current2.restores.get(tabScopeId)?.has(webview))
              recordAppliedUrlPolicy(current2, tabScopeId, pageId, webview, adapter, policy);
            return actionResult;
          }
        }
        await handleBlockedCurrentUrlError(
          current2,
          tabScopeId,
          pageId,
          webview,
          adapter,
          policy,
          error,
          clearGeneration
        );
      }
      throw new AgentBrowserError(
        "NAVIGATION_BLOCKED",
        `NAVIGATION_BLOCKED: policy not applied (${error instanceof Error ? error.message : String(error)})`
      );
    }
    if ((current2.clearGenerations.get(tabScopeId) ?? 0) !== clearGeneration) {
      await adapter.clearUrlPolicy?.().catch((error) => {
        console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
      });
      throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
    }
    if (!appliedPolicy)
      throw new AgentBrowserError("NAVIGATION_BLOCKED", "NAVIGATION_BLOCKED: policy not applied");
    recordAppliedUrlPolicy(current2, tabScopeId, pageId, webview, adapter, policy);
    return await action();
  } finally {
    undefined;
    cleanupInitialLoadWatch(current2, webview);
  }
}
function releaseGuestUrlPolicy(current2, webview, adapter) {
  cancelPendingGuestRelease(current2, webview);
  var clearPolicy = () => {
    adapter.clearUrlPolicy?.().catch((error) => {
      console.warn("[BrowserUrlPolicyGate] clearPolicy failed", error);
    });
  };
  if (current2.webContentsId(webview) > 0) clearPolicy();
  else {
    var onDidAttach = () => {
      current2.pendingReleases.delete(webview);
      webview.removeEventListener?.("did-attach", onDidAttach);
      clearPolicy();
    };
    current2.pendingReleases.set(webview, () => {
      webview.removeEventListener?.("did-attach", onDidAttach);
    });
    webview.addEventListener?.("did-attach", onDidAttach);
  }
}
function consumeLastBlockedEvents(current, conversationId, targetPageIds) {
  var blockedMap = current.lastBlocked.get(conversationId);
  if (!blockedMap) return [];
  var events = [];
  for (let [targetKey, { tab: tab, event: event }] of [...blockedMap]) {
    if (matchesTargetPageIds(current, conversationId, tab, targetPageIds)) {
      blockedMap.delete(targetKey);
      events.push(event);
    }
  }
  if (blockedMap.size === 0) {
    current.lastBlocked.delete(conversationId);
  }
  return events;
}
function consumeLatestBlockedEvent(current, conversationId, targetPageIds) {
  current = consumeLastBlockedEvents(current, conversationId, targetPageIds);
  conversationId = current.filter((item) => !item.tabRestored);
  return conversationId[conversationId.length - 1] ?? current[current.length - 1];
}
function matchesTargetPageIds(current, conversationId, target, targetPageIds) {
  if (!targetPageIds) return true;
  if ("pageId" in target) return targetPageIds.includes(target.pageId);
  current = current.guests.get(target.webContentsId);
  return current?.scopeId === conversationId && targetPageIds.includes(current.pageId);
}
async function settlePendingTabRestore(current, tabRestored, item) {
  let didRestore = await awaitWithBooleanTimeout(item.done, 5e3),
    scopeRestores = current.restores.get(tabRestored);
  if (scopeRestores?.get(item.webview) === item) {
    scopeRestores.delete(item.webview);
    if (scopeRestores.size === 0) {
      current.restores.delete(tabRestored);
    }
  }
  if ((current.clearGenerations.get(tabRestored) ?? 0) === item.generation) {
    if (didRestore && urlsEqual(safeGetAdapterUrl(item.adapter), item.url))
      return {
        tabRestored: true,
        restoredUrl: item.url,
      };
    await awaitWithBooleanTimeout(
      item.adapter
        .navigate({
          type: "url",
          url: "about:blank",
        })
        .then(
          () => true,
          (error) => {
            console.warn("[AgentBrowserUrlPolicyGate] blanking the guest failed", error);
            return false;
          }
        ),
      2e3
    );
    if ((current.clearGenerations.get(tabRestored) ?? 0) === item.generation) {
      var currentUrl = safeGetAdapterUrl(item.adapter);
      if (!(tabRestored = currentUrl === "about:blank")) {
        current.applied.delete(item.webview);
      }
      return {
        tabRestored: tabRestored,
        restoredUrl: tabRestored ? "about:blank" : currentUrl,
      };
    }
  }
}
async function settlePendingTabRestores(current, conversationId, targetPageIds) {
  let pendingRestores = [...(current.restores.get(conversationId)?.values() ?? [])].filter(
    (item) => !targetPageIds || targetPageIds.includes(item.pageId)
  );
  if (pendingRestores.length !== 0) {
    var results = await Promise.all(
        pendingRestores.map((item) => settlePendingTabRestore(current, conversationId, item))
      ),
      summary;
    for (let result of results) {
      if (result) {
        if (summary && result.tabRestored) {
          if (summary.tabRestored) summary = result;
        } else summary = result;
      }
    }
    return summary;
  }
}
function collectUnverifiedPageIds(current, conversationId) {
  var set = new Set(current.unverifiedTabs.get(conversationId)),
    addTargetPageId = (target) => {
      if (
        (target =
          "pageId" in target ? target.pageId : current.guests.get(target.webContentsId)?.pageId)
      ) {
        set.add(target);
      }
    };
  for (let { tab: tab, event: event } of current.lastBlocked.get(conversationId)?.values() ?? []) {
    if (!event.tabRestored) addTargetPageId(tab);
  }
  for (let unrestoredTarget of current.subframeUnrestored.get(conversationId)?.values() ?? [])
    addTargetPageId(unrestoredTarget);
  for (let restoreEntry of current.restores.get(conversationId)?.values() ?? [])
    set.add(restoreEntry.pageId);
  return set;
}
async function runGuestPreclaimSettlement(
  gate,
  scopeId,
  pageId,
  webview,
  adapter,
  policy,
  preclaim,
  clearGeneration
) {
  let ok = await preclaim.ok,
    isCurrentPreclaim = gate.preclaims.get(webview) === preclaim;
  if (isCurrentPreclaim) {
    gate.preclaims.delete(webview);
  }
  if ((gate.clearGenerations.get(scopeId) ?? 0) !== clearGeneration)
    throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
  if (!isCurrentPreclaim) {
    cleanupInitialLoadWatch(gate, webview);
    throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
  }
  if (!ok) {
    gate.preclaimedGuests.delete(webview);
    cleanupInitialLoadWatch(gate, webview);
    return false;
  }
  let epoch = policy.epoch;
  cancelWebviewAttachWait(gate, webview);
  let claimSeq = incrementWebviewClaimSeq(gate, webview);
  gate.applied.set(webview, {
    epoch: epoch,
    webContentsId: gate.webContentsId(webview),
    scopeId: scopeId,
  });
  let verifyAttachedGuest = async (webContentsId) => {
      if (
        gate.applied.get(webview)?.epoch !== epoch ||
        (gate.clearGenerations.get(scopeId) ?? 0) !== clearGeneration
      )
        return false;
      gate.preclaimedGuests.delete(webview);
      gate.applied.set(webview, {
        epoch: epoch,
        webContentsId: webContentsId,
        scopeId: scopeId,
      });
      gate.guests.set(webContentsId, {
        scopeId: scopeId,
        pageId: pageId,
        webview: webview,
        adapter: adapter,
      });
      let verifyPromise = verifyPreclaimedGuestPolicy(gate, webContentsId, scopeId, policy);
      gate.verifications.set(webview, verifyPromise);
      let scopeVerifySet = gate.scopeVerifications.get(scopeId);
      if (!scopeVerifySet) {
        scopeVerifySet = new Set();
        gate.scopeVerifications.set(scopeId, scopeVerifySet);
      }
      scopeVerifySet.add(verifyPromise);
      let isVerified = await verifyPromise;
      scopeVerifySet.delete(verifyPromise);
      if (scopeVerifySet.size === 0) {
        gate.scopeVerifications.delete(scopeId);
      }
      if (gate.verifications.get(webview) === verifyPromise) {
        gate.verifications.delete(webview);
      }
      if ((gate.clearGenerations.get(scopeId) ?? 0) !== clearGeneration) {
        if ((gate.claimSeqs.get(webview) ?? 0) === claimSeq)
          await adapter.clearUrlPolicy?.().catch((error) => {
            console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
          });
        throw new AgentBrowserError("USER_TAKEOVER", "USER_TAKEOVER");
      }
      if (!isVerified) {
        let appliedEntry = gate.applied.get(webview);
        if (appliedEntry?.epoch === epoch && appliedEntry.webContentsId === webContentsId) {
          gate.applied.delete(webview);
        }
        if ((gate.clearGenerations.get(scopeId) ?? 0) === clearGeneration) {
          let unverifiedSet = gate.unverifiedTabs.get(scopeId);
          if (!unverifiedSet) {
            unverifiedSet = new Set();
            gate.unverifiedTabs.set(scopeId, unverifiedSet);
          }
          unverifiedSet.add(pageId);
        }
      }
      return isVerified;
    },
    currentWebContentsId = gate.webContentsId(webview);
  if (currentWebContentsId > 0) return verifyAttachedGuest(currentWebContentsId);
  let promise = new Promise((resolve) => {
    var finishAttachWait = (settled) => {
        clearTimeout(attachTimeoutId);
        webview.removeEventListener?.("did-attach", onDidAttach);
        if (gate.attachWaits.get(webview) === onAttachTimeout) {
          gate.attachWaits.delete(webview);
        }
        resolve(settled);
      },
      onAttachTimeout = () => {
        var appliedPolicy = gate.applied.get(webview);
        if (appliedPolicy?.epoch === epoch && appliedPolicy.webContentsId <= 0) {
          gate.applied.delete(webview);
        }
        if (gate.verifications.get(webview) === promise) {
          gate.verifications.delete(webview);
        }
        finishAttachWait(false);
      },
      onDidAttach = () => {
        var attachedWebContentsId = gate.webContentsId(webview);
        if (attachedWebContentsId > 0) {
          finishAttachWait(verifyAttachedGuest(attachedWebContentsId));
        } else {
          onAttachTimeout();
        }
      },
      attachTimeoutId = setTimeout(onAttachTimeout, 5e3);
    gate.attachWaits.set(webview, onAttachTimeout);
    webview.addEventListener?.("did-attach", onDidAttach);
  });
  gate.verifications.set(webview, promise);
  preclaim = () => {
    if (gate.verifications.get(webview) === promise) {
      gate.verifications.delete(webview);
    }
  };
  promise.then(preclaim, preclaim);
  return true;
}
async function verifyPreclaimedGuestPolicy(gate, webContentsId, tabScopeId, policy) {
  let navIpc = gate.navIpc;
  if (!navIpc) return true;
  try {
    let result = await navIpc.setPolicy({
      webContentsId: webContentsId,
      tabScopeId: tabScopeId,
      policy: serializeUrlPolicy(policy),
    });
    return result?.alreadyManaged === false
      ? (console.warn(
          `[BrowserUrlPolicyGate] preclaim=unverified wc=${webContentsId}: main had not claimed the guest at creation`
        ),
        false)
      : result?.applied === false
        ? (console.warn(
            `[BrowserUrlPolicyGate] preclaim=unverified wc=${webContentsId}: main holds a newer epoch`
          ),
          false)
        : result?.currentUrlAllowed === false
          ? (console.warn(
              `[BrowserUrlPolicyGate] preclaim=unverified wc=${webContentsId}: the current page is forbidden`
            ),
            false)
          : true;
  } catch (error) {
    undefined;
    console.warn("[BrowserUrlPolicyGate] preclaim verify failed", error);
    return false;
  }
}
function recordLastBlockedNavigation(gate, scopeId, tab, event) {
  var blockedMap = gate.lastBlocked.get(scopeId);
  if (!blockedMap) {
    blockedMap = new Map();
    gate.lastBlocked.set(scopeId, blockedMap);
  }
  gate = getBrowserTargetKey(tab);
  blockedMap.delete(gate);
  blockedMap.set(gate, {
    tab: tab,
    event: event,
  });
}
function watchInitialWebviewLoad(current2, webview) {
  current2.initialLoadWatches.get(webview)?.();
  var onDidNavigate = (event) => {
    if (event?.isMainFrame !== false) {
      current2.initialLoadSettled.add(webview);
      webview.removeEventListener?.("did-navigate", onDidNavigate);
    }
  };
  webview.addEventListener?.("did-navigate", onDidNavigate);
  current2.initialLoadWatches.set(webview, () => {
    webview.removeEventListener?.("did-navigate", onDidNavigate);
  });
}
function coalesceWebviewNavigation(current2, webview, navRequest, done) {
  if (navRequest.type !== "url" || !navRequest.url) return done(navRequest);
  var pendingNav = current2.pendingNavigations.get(webview);
  if (pendingNav?.url !== navRequest.url) {
    var controller = new AbortController();
    if (navRequest.signal?.aborted) {
      controller.abort(navRequest.signal.reason);
    }
    done = done({
      ...navRequest,
      signal: controller.signal,
    });
    let newPendingNav = {
      url: navRequest.url,
      done: done,
      controller: controller,
    };
    pendingNav = newPendingNav;
    if (!controller.signal.aborted) {
      current2.pendingNavigations.set(webview, newPendingNav);
    }
    controller = () => {
      if (current2.pendingNavigations.get(webview) === newPendingNav) {
        current2.pendingNavigations.delete(webview);
      }
    };
    done.then(controller, controller);
  }
  if (navRequest.signal) {
    let activePendingNav = pendingNav,
      signal = navRequest.signal,
      onAbort = () => {
        if (current2.pendingNavigations.get(webview) === activePendingNav) {
          current2.pendingNavigations.delete(webview);
        }
        activePendingNav.controller.abort(signal.reason);
      };
    if (signal.aborted) {
      onAbort();
    } else {
      signal.addEventListener("abort", onAbort, {
        once: true,
      });
      navRequest = () => {
        signal.removeEventListener("abort", onAbort);
      };
      activePendingNav.done.then(navRequest, navRequest);
    }
  }
  return pendingNav.done;
}
function createGatedPageAgentFactory(current2) {
  return (adapter) => {
    var innerEntry = current2.innerAdapters.get(adapter);
    if (!innerEntry) return createPageAgentClient(adapter);
    adapter = createPageAgentClient(innerEntry.adapter);
    return wrapWithUrlPolicyGate(adapter, PAGE_AGENT_GATE_MODES, (action) =>
      runWithUrlPolicyGate(
        current2,
        innerEntry.tab.conversationId,
        innerEntry.tab.pageId,
        innerEntry.webview,
        innerEntry.adapter,
        action
      )
    );
  };
}
function watchWebviewLifecycle(gate, webview) {
  if (!gate.lifecycleWatched.has(webview)) {
    gate.lifecycleWatched.add(webview);
    var resetWebviewState = (isTeardown) => {
      var oldWebContentsId = gate.webContentsIds.get(webview);
      if (oldWebContentsId) {
        gate.guests.delete(oldWebContentsId);
      }
      gate.webContentsIds.delete(webview);
      gate.applied.delete(webview);
      gate.preclaims.delete(webview);
      gate.preclaimedGuests.delete(webview);
      if (isTeardown) {
        cancelWebviewAttachWait(gate, webview);
      }
      cleanupInitialLoadWatch(gate, webview);
    };
    for (let eventName of WEBVIEW_TEARDOWN_EVENTS)
      webview.addEventListener?.(eventName, () => {
        resetWebviewState(true);
      });
    webview.addEventListener?.("did-attach", () => {
      var knownWebContentsId = gate.webContentsIds.get(webview);
      if (!(knownWebContentsId === undefined || knownWebContentsId <= 0)) {
        var attachedWebContentsId = 0;
        try {
          let webContentsId = webview.getWebContentsId?.();
          attachedWebContentsId = typeof webContentsId === "number" ? webContentsId : 0;
        } catch {
          attachedWebContentsId = 0;
        }
        if (attachedWebContentsId > 0 && attachedWebContentsId !== knownWebContentsId) {
          resetWebviewState(false);
          gate.webContentsIds.set(webview, attachedWebContentsId);
        }
      }
    });
  }
}
function findPreclaimedGuest(gate, webContentsId) {
  if (!(webContentsId <= 0))
    for (let [entryWebview, entryGuest] of gate.preclaimedGuests) {
      let webview = entryWebview,
        guestInfo = entryGuest;
      if (gate.webContentsId(webview) === webContentsId)
        return {
          ...guestInfo,
          webview: webview,
        };
    }
}
function blankGuestWebview(gate, scopeId, guest) {
  var webview = guest.webview,
    adapter = guest.adapter,
    promise = new Promise((resolve) => {
      var settled = false,
        finish = (success) => {
          if (!settled) {
            settled = true;
            clearTimeout(timeoutId);
            webview.removeEventListener?.("did-navigate", checkBlankUrl);
            webview.removeEventListener?.("did-stop-loading", checkBlankUrl);
            resolve(success);
          }
        },
        checkBlankUrl = () => {
          if (safeGetAdapterUrl(adapter) === "about:blank") {
            finish(true);
          }
        };
      webview.addEventListener?.("did-navigate", checkBlankUrl);
      webview.addEventListener?.("did-stop-loading", checkBlankUrl);
      var timeoutId = setTimeout(() => {
        finish(false);
      }, 2e3);
      adapter
        .navigate({
          type: "url",
          url: "about:blank",
        })
        .then(checkBlankUrl, (error) => {
          console.warn("[AgentBrowserUrlPolicyGate] blanking the guest failed", error);
          finish(false);
        });
    });
  gate.blanking.set(webview, promise);
  promise.then((result) => {
    if (result && gate.initialLoadWatches.has(webview)) {
      gate.initialLoadSettled.add(webview);
    }
    if (gate.blanking.get(webview) === promise) {
      gate.blanking.delete(webview);
    }
  });
  recordPendingTabRestore(gate, scopeId, guest, "about:blank", promise);
}
function recordPendingTabRestore(gate, scopeId, guest, url, done) {
  var scopeRestores = gate.restores.get(scopeId);
  if (!scopeRestores) {
    scopeRestores = new Map();
    gate.restores.set(scopeId, scopeRestores);
  }
  scopeRestores.set(guest.webview, {
    done: done,
    webview: guest.webview,
    adapter: guest.adapter,
    url: url,
    generation: gate.clearGenerations.get(scopeId) ?? 0,
    pageId: guest.pageId,
  });
}
function extractResponsePageIds(response) {
  return [
    response.pageId,
    response.tabId,
    response.result?.case === "tab" ? response.result.value.pageId : undefined,
  ].filter((item) => !!item);
}
function redactTabTitlesForPageIds(response, pageIds) {
  var hasMatchingTab = (tabs) => tabs?.some((item) => pageIds.has(item.pageId)) ?? false;
  if (!(
    hasMatchingTab(response.tabs) ||
    (response.result?.case === "tab" && hasMatchingTab(response.result.value.pages))
  ))
    return response;
  hasMatchingTab = (tab) =>
    pageIds.has(tab.pageId)
      ? {
          ...tab,
          title: "",
        }
      : tab;
  return {
    ...response,
    tabs: response.tabs?.map(hasMatchingTab),
    result:
      response.result?.case === "tab"
        ? {
            case: "tab",
            value: {
              ...response.result.value,
              pages: response.result.value.pages.map(hasMatchingTab),
            },
          }
        : response.result,
  };
}
function redactBlockedResponseContent(response) {
  return {
    ...response,
    title: "",
    tabs: response.tabs?.map((tab) => ({
      ...tab,
      title: "",
    })),
    screenshot: undefined,
    snapshot: undefined,
    screenshotPng: undefined,
    scriptValue: undefined,
    scriptHasValue: response.scriptHasValue === undefined ? undefined : false,
    scriptResult: response.scriptResult && {
      ...response.scriptResult,
      value: undefined,
      title: undefined,
      snapshot: {},
      screenshots: undefined,
    },
    result: redactBlockedResultOneof(response.result),
  };
}
function redactBlockedResultOneof(result) {
  switch (result?.case) {
    case "tab":
      return {
        case: "tab",
        value: {
          ...result.value,
          title: "",
          pages: result.value.pages.map((page) => ({
            ...page,
            title: "",
          })),
        },
      };
    case "page":
      return {
        case: "page",
        value: {
          ...result.value,
          value: undefined,
        },
      };
    case "input":
      return {
        case: "input",
        value: {
          ...result.value,
          title: "",
        },
      };
    case "capture":
      return {
        case: "capture",
        value: {
          ...result.value,
          title: "",
        },
      };
    case "nav":
      return {
        case: "nav",
        value: {
          ...result.value,
          title: "",
        },
      };
    default:
      return result;
  }
}
function registerBrowserActuator(options) {
  var driver = options.driver,
    browserActuatorHandler = new BrowserActuatorHandler({
      actuatorId: driver.surfaceId,
      executor: options.executor,
      supportsIsolatedWorld: () => driver.supportsEvalIsolated === true,
      scriptsEnabled: options.scriptsEnabled ?? (() => true),
      urlPolicyEnforcement: () => driver.urlPolicyEnforcement ?? "none",
      conversationIds: options.conversationIds,
      initialHealth: options.initialHealth,
      runAction: options.runAction,
      onActivePauses: options.onActivePauses,
      onLeaseStatus: options.onLeaseStatus,
      onStreamLost: options.onStreamLost,
      onLegacyFallback: options.onLegacyFallback,
    });
  browserActuatorHandler.register(options.client);
  return {
    reportTakeover: (d, f) => {
      browserActuatorHandler.onUserTakeoverChanged(d, f);
    },
    readvertise: () => {
      browserActuatorHandler.readvertise();
    },
    refreshHello: () => {
      browserActuatorHandler.refreshHello();
    },
    armNoAckFallback: (d) => {
      browserActuatorHandler.armNoAckFallback(d);
    },
    reportHealth: (health) => {
      browserActuatorHandler.reportHealth(health);
    },
    dispose: () => {
      browserActuatorHandler.dispose();
    },
  };
}
export function hasIsolatedWorldSupport2() {
  return typeof window === "undefined" ? false : hasIsolatedWorldSupport(window);
}
function getActiveConvoCascadeId(state) {
  state = state?.conversation?.convoState;
  if (state?.type === "active") return state.cascadeId;
  if (state?.type === "subagent") return state.childConversationId;
}
function selectActiveRootConversationIds(state) {
  if (!state) return [];
  var set = new Set(),
    addRootCascadeId = (cascadeId) => {
      if (
        cascadeId &&
        cascadeId !== "global" &&
        cascadeId !== "home" &&
        (cascadeId = resolveRootCascadeId(state, cascadeId)) &&
        cascadeId !== "global" &&
        cascadeId !== "home"
      ) {
        set.add(cascadeId);
      }
    };
  addRootCascadeId(getActiveConvoCascadeId(state));
  var convoState = state.conversation?.convoState;
  if (convoState?.type === "subagent" && convoState.parentConversationId) {
    addRootCascadeId(convoState.parentConversationId);
  }
  return Array.from(set).sort();
}
function resolvePanelScope(cascadeId) {
  return cascadeId && cascadeId !== "global" && cascadeId !== "home"
    ? {
        kind: "cascadeId",
        cascadeId: cascadeId,
      }
    : {
        kind: "home",
      };
}
function clearUrlPolicyScopeIfIdle(current, b, current2, scopeId) {
  if (current && b) {
    var conversationId = resolveConversationId(b, scopeId);
    if (
      ![...current2.values()].some(
        (item) => resolveConversationId(b, item.scopeId) === conversationId
      )
    ) {
      current.clearScope(conversationId);
    }
  }
}
export function AgentBrowserListener() {
  var current = useFeatureManager(),
    b = React.useContext(AgentServiceContext),
    subscribeToAgentBrowserRequests = b?.subscribeToAgentBrowserRequests,
    updateAgentBrowserSubscription = b?.updateAgentBrowserSubscription,
    fulfillAgentBrowserRequest = b?.fulfillAgentBrowserRequest,
    actuatorTransportFactory = b?.actuatorTransportFactory,
    current2 = b?.cancelCascadeInvocation,
    ref = React.useRef(current2);
  ref.current = current2;
  var sendAgentMessage = b?.sendAgentMessage,
    ref2 = React.useRef(sendAgentMessage);
  React.useEffect(() => {
    ref2.current = sendAgentMessage;
  }, [sendAgentMessage]);
  b = current.get("browserSubagentWebview") === true;
  var current3 = current.get("browserSubagentWebviewUx") === true,
    ref3 = React.useRef(current3);
  ref3.current = current3;
  var current4 = b && current.get("browserSubagentWebviewScript")?.enabled === true,
    ref4 = React.useRef(current4);
  ref4.current = current4;
  var ref5 = React.useRef(false);
  ref5.current = current.get("browserSubagentUrlBinding") === true;
  var ref6 = React.useRef(false);
  ref6.current = current.get("browserSubagentInlinePdf") === true;
  var isWebviewSubagentEnabled = isWebviewBrowserSubagentEnabled(current),
    store = useStore();
  b = useSelector(selectUserStatus);
  var current5 = useIsAuxPaneRedesignEnabled();
  current2 = useSetTabSearchParam();
  var ref7 = React.useRef("");
  if (isWebviewSubagentEnabled && !ref7.current) {
    ref7.current = getOrCreateHubWindowId();
  }
  var windowId = ref7.current,
    ref8 = React.useRef(new Set()),
    selector = useSelector((state) =>
      isWebviewSubagentEnabled ? selectActiveRootConversationIds(state).join("\x00") : ""
    ),
    current6 = React.useMemo(() => (selector ? selector.split("\x00") : []), [selector]),
    ref9 = React.useRef(current6);
  ref9.current = current6;
  React.useEffect(() => {
    if (isWebviewSubagentEnabled)
      for (let rootConversationId of current6) {
        if (rootConversationId) ref8.current.add(rootConversationId);
      }
  }, [isWebviewSubagentEnabled, current6]);
  var displayedRootConversationIdRef = React.useRef(null),
    supportsScriptsRef = React.useRef(null),
    driverRunsRef = React.useRef(new Map()),
    undefinedRef2 = React.useRef(undefined),
    undefinedRef = React.useRef(undefined),
    N = React.useRef(null),
    currentRef2 = React.useRef(null),
    prevStatusesRef = React.useRef(new Map()),
    crossWindowOwnersRef = React.useRef(new Map()),
    currentRef3 = React.useRef(() => {});
  React.useEffect(() => {
    if (isWebviewSubagentEnabled) {
      var driverRuns = driverRunsRef.current,
        prevStatuses = prevStatusesRef.current,
        crossWindowOwners = crossWindowOwnersRef.current,
        clearRunIdleTimer = (runState) => {
          if (runState.idleSettleTimer !== undefined) {
            clearTimeout(runState.idleSettleTimer);
            runState.idleSettleTimer = undefined;
          }
        },
        clearOwnerIdleTimer = (ownerState) => {
          if (ownerState.idleSettleTimer !== undefined) {
            clearTimeout(ownerState.idleSettleTimer);
            ownerState.idleSettleTimer = undefined;
          }
        },
        finishDriverRun = (cascadeId, runState) => {
          clearRunIdleTimer(runState);
          driverRunsRef.current.delete(cascadeId);
          var browserManager = activeBrowserAgentManager;
          browserManager?.setDriverRunning?.(runState.scopeId, false, cascadeId);
          browserManager?.finishAgentCursor(runState.scopeId, cascadeId);
          browserManager?.releaseConversationTabs(runState.scopeId, cascadeId);
          clearUrlPolicyScopeIfIdle(
            undefinedRef2.current,
            browserManager,
            driverRunsRef.current,
            runState.scopeId
          );
        },
        current = () => {
          var summaries = store.getState().trajectorySummaries?.summaries;
          if (summaries) {
            var Aa = activeBrowserAgentManager;
            for (let [cascadeId, summary] of Object.entries(summaries)) {
              var ya = cascadeId,
                Da = summary?.status,
                Sa = prevStatuses.get(ya);
              if (Da !== undefined) {
                prevStatuses.set(ya, Da);
                if (
                  Sa === cortexPb.CascadeRunStatus.IDLE &&
                  Da !== cortexPb.CascadeRunStatus.IDLE
                ) {
                  Aa?.clearStoppedCascade(ya);
                }
              }
            }
          }
          var activeRuns = driverRunsRef.current;
          Aa = store.getState().sidePanelV2?.crossWindowBrowserOwners;
          ya = !!(ref3.current && Aa && Object.keys(Aa).length > 0);
          if (crossWindowOwners.size > 0)
            for (let [rootConversationId, ownerState] of [...crossWindowOwners.entries()]) {
              Da = rootConversationId;
              Sa = ownerState;
              let ownerInfo = ya ? Aa?.[Da] : undefined;
              if (!(ownerInfo?.active && ownerInfo.ownerCascadeId)) {
                clearOwnerIdleTimer(Sa);
                crossWindowOwners.delete(Da);
              }
            }
          if (activeRuns.size !== 0 || ya) {
            for (let [entryCascadeId, entryRunState] of [...activeRuns.entries()]) {
              let cascadeId = entryCascadeId,
                runState = entryRunState;
              Da = summaries?.[cascadeId]?.status;
              if (Da !== undefined && Da !== cortexPb.CascadeRunStatus.IDLE) {
                runState.seenRunning = true;
                clearRunIdleTimer(runState);
                activeBrowserAgentManager?.setDriverRunning?.(runState.scopeId, true, cascadeId);
              } else {
                if (runState.inFlight > 0) {
                  clearRunIdleTimer(runState);
                } else {
                  if (runState.seenRunning) {
                    finishDriverRun(cascadeId, runState);
                  } else {
                    if (runState.idleSettleTimer === undefined) {
                      runState.idleSettleTimer = setTimeout(() => {
                        runState.idleSettleTimer = undefined;
                        if (!(activeRuns.get(cascadeId) !== runState || runState.inFlight > 0)) {
                          var status =
                            store.getState().trajectorySummaries?.summaries?.[cascadeId]?.status;
                          if (!(
                            status !== undefined && status !== cortexPb.CascadeRunStatus.IDLE
                          )) {
                            finishDriverRun(cascadeId, runState);
                          }
                        }
                      }, 3e3);
                    }
                  }
                }
              }
            }
            if (ya && Aa)
              for (let [ownerKey, ownerEntry] of Object.entries(Aa)) {
                let rootConversationId = ownerKey;
                Aa = ownerEntry;
                let ownerCascadeId = Aa.ownerCascadeId;
                if (!Aa.active || !ownerCascadeId) continue;
                Aa = crossWindowOwners.get(rootConversationId);
                ya = summaries?.[ownerCascadeId]?.status;
                if (!(Aa && Aa.ownerCascadeId === ownerCascadeId)) {
                  if (Aa) {
                    clearOwnerIdleTimer(Aa);
                  }
                  Aa = {
                    ownerCascadeId: ownerCascadeId,
                    seenRunning: ya !== undefined && ya !== cortexPb.CascadeRunStatus.IDLE,
                  };
                  crossWindowOwners.set(rootConversationId, Aa);
                }
                if (ya !== undefined && ya !== cortexPb.CascadeRunStatus.IDLE) {
                  Aa.seenRunning = true;
                  clearOwnerIdleTimer(Aa);
                } else if (Aa.seenRunning) {
                  clearOwnerIdleTimer(Aa);
                  crossWindowOwners.delete(rootConversationId);
                  store.dispatch(
                    setCrossWindowBrowserOwner({
                      rootConversationId: rootConversationId,
                      status: undefined,
                    })
                  );
                } else if (Aa.idleSettleTimer === undefined) {
                  let ownerState = Aa;
                  Aa.idleSettleTimer = setTimeout(() => {
                    ownerState.idleSettleTimer = undefined;
                    if (
                      crossWindowOwners.get(rootConversationId) === ownerState &&
                      selectCrossWindowBrowserOwner(store.getState(), rootConversationId)
                        ?.ownerCascadeId === ownerCascadeId
                    ) {
                      var status =
                        store.getState().trajectorySummaries?.summaries?.[ownerCascadeId]?.status;
                      if (status === undefined || status === cortexPb.CascadeRunStatus.IDLE) {
                        crossWindowOwners.delete(rootConversationId);
                        store.dispatch(
                          setCrossWindowBrowserOwner({
                            rootConversationId: rootConversationId,
                            status: undefined,
                          })
                        );
                      }
                    }
                  }, 3e3);
                }
              }
          }
        };
      currentRef3.current = current;
      var unsubscribe = store.subscribe(current);
      return () => {
        currentRef3.current = () => {};
        unsubscribe();
        var browserManager = activeBrowserAgentManager;
        for (let [entryCascadeId, entryRunState] of driverRuns.entries()) {
          let cascadeId = entryCascadeId,
            runState = entryRunState;
          clearRunIdleTimer(runState);
          browserManager?.setDriverRunning?.(runState.scopeId, false, cascadeId);
        }
        driverRuns.clear();
        prevStatuses.clear();
        for (let ownerState of crossWindowOwners.values()) clearOwnerIdleTimer(ownerState);
        crossWindowOwners.clear();
      };
    }
  }, [isWebviewSubagentEnabled, store]);
  var isUnmountedRef = React.useRef(false);
  React.useEffect(() => {
    isUnmountedRef.current = false;
    return () => {
      isUnmountedRef.current = true;
    };
  }, []);
  var emailRef = React.useRef(b?.email);
  emailRef.current = b?.email;
  var current5Ref = React.useRef(current5);
  current5Ref.current = current5;
  var current2Ref = React.useRef(current2);
  current2Ref.current = current2;
  b = current.get("electronNativeFeature");
  var onWebviewOpenNewTab = b?.onWebviewOpenNewTab,
    onWebviewDeviceChooserEvent = b?.onWebviewDeviceChooserEvent,
    respondWebviewDeviceChooser = b?.respondWebviewDeviceChooser,
    onWebviewFaviconUpdated =
      b?.onWebviewFaviconUpdated ??
      (typeof window !== "undefined" ? window.electronNative?.onWebviewFaviconUpdated : undefined),
    allowPopupsRef = React.useRef(!!onWebviewOpenNewTab);
  allowPopupsRef.current = !!onWebviewOpenNewTab;
  var currentRef = React.useRef(current);
  currentRef.current = current;
  React.useEffect(
    () =>
      isWebviewSubagentEnabled && onWebviewDeviceChooserEvent && respondWebviewDeviceChooser
        ? retainDeviceChooserListener(onWebviewDeviceChooserEvent, respondWebviewDeviceChooser)
        : undefined,
    [isWebviewSubagentEnabled, onWebviewDeviceChooserEvent, respondWebviewDeviceChooser]
  );
  React.useEffect(() => {
    if (isWebviewSubagentEnabled && onWebviewFaviconUpdated) {
      ensureFaviconUpdateListener(onWebviewFaviconUpdated);
      return subscribeFaviconUpdates((panelScope, pageOrigin, faviconDataUrl2) => {
        if ((pageOrigin = toHttpOrigin(pageOrigin))) {
          var browserPoolKey = parseBrowserPoolKey(panelScope);
          if (browserPoolKey) {
            var ua = store.getState();
            panelScope =
              browserPoolKey.scopeId &&
              browserPoolKey.scopeId !== "global" &&
              browserPoolKey.scopeId !== "home"
                ? resolveRootCascadeId(ua, browserPoolKey.scopeId)
                : browserPoolKey.scopeId === "home"
                  ? "home"
                  : "global";
            panelScope = resolvePanelScope(panelScope);
            if (
              (ua = current5Ref.current
                ? getSidePanelV2Pane(ua.sidePanelV2, panelScope)
                : getSidePanelPane(ua.sidePanel, panelScope)) &&
              (ua = ua.tabs.find((tab) =>
                tab.content.type !== "customView" ||
                tab.content.customView.customPaneKey !== "browser"
                  ? false
                  : (parseCustomViewInputs(tab.content.customView.serializedInputs).tabId ??
                      tab.id) === browserPoolKey.tabId
              )) &&
              ua.content.type === "customView"
            ) {
              var customViewInputs = parseCustomViewInputs(ua.content.customView.serializedInputs);
              if (
                toHttpOrigin(customViewInputs.initialUrl) === pageOrigin &&
                ((faviconDataUrl2 = faviconDataUrl2 || undefined),
                (customViewInputs.faviconDataUrl || undefined) !== faviconDataUrl2)
              ) {
                var { faviconDataUrl: faviconDataUrl, ...restInputs } = customViewInputs;
                dispatchAuxPaneContent(store.dispatch, current5Ref.current, {
                  panelScope: panelScope,
                  tabId: ua.id,
                  keepOpen: true,
                  background: true,
                  content: {
                    type: "customView",
                    customView: {
                      customPaneKey: "browser",
                      serializedInputs: JSON.stringify(
                        faviconDataUrl2
                          ? {
                              ...restInputs,
                              faviconDataUrl: faviconDataUrl2,
                            }
                          : restInputs
                      ),
                    },
                  },
                });
              }
            }
          }
        }
      });
    }
  }, [isWebviewSubagentEnabled, onWebviewFaviconUpdated, store]);
  var wcvBrowser = b?.wcvBrowser ?? getWcvBrowserBridge(),
    isWebviewUxEnabled = current.get("browserSubagentWebviewUx") === true,
    defaultUseWcvBrowser = !(!isWebviewUxEnabled || !wcvBrowser),
    defaultUseWcvBrowserRef = React.useRef(defaultUseWcvBrowser);
  defaultUseWcvBrowserRef.current = defaultUseWcvBrowser;
  var current7 = isWebviewWebmcpEnabled(current, defaultUseWcvBrowser),
    current7Ref = React.useRef(current7);
  React.useLayoutEffect(() => {
    current7Ref.current = current7;
    setNativeWebviewWebMcpEnabled(current7);
  }, [current7]);
  React.useEffect(() => {
    var webviewPool = getWebviewPool();
    webviewPool.defaultUseWcvBrowser = defaultUseWcvBrowser;
    webviewPool.defaultWcvBridge = defaultUseWcvBrowser ? wcvBrowser : undefined;
    if (wcvBrowser && typeof window !== "undefined") {
      window.nativeStorage?.updateItems?.({
        browserSubagentWebviewUx: isWebviewUxEnabled ? "true" : "false",
      });
    }
  }, [isWebviewUxEnabled, defaultUseWcvBrowser, wcvBrowser]);
  var currentRef4 = React.useRef(null);
  if (isWebviewSubagentEnabled && !currentRef4.current) {
    let isActiveAgentTab = (conversationId, activeTabId, ...panes) => {
        if (!activeTabId || activeTabId === "overview") return false;
        for (let pane of panes)
          if ((panes = pane?.tabs.find((tab) => tab.id === activeTabId))) {
            if (
              panes.content.type !== "customView" ||
              panes.content.customView.customPaneKey !== "browser"
            )
              break;
            if (!parseCustomViewInputs(panes.content.customView.serializedInputs).agentTabId) break;
            return !currentRef4.current?.getTabStatus(conversationId, activeTabId)?.pausedByUser;
          }
        return false;
      },
      current2 = (current = getAgentBrowserNavBridge())
        ? new AgentBrowserUrlPolicyGate(current)
        : undefined;
    undefinedRef2.current = current2;
    current = new BrowserAgentManager({
      pool: getWebviewPool(),
      paneHost: {
        getUserEmail: () => emailRef.current,
        allowPopups: () => allowPopupsRef.current,
        isUxEnabled: () => ref3.current,
        useWcvBrowser: () => defaultUseWcvBrowserRef.current,
        getDefaultConversationId: () => {
          var state = store.getState(),
            activeConvoCascadeId = getActiveConvoCascadeId(state);
          return activeConvoCascadeId
            ? resolveRootCascadeId(state, activeConvoCascadeId)
            : "global";
        },
        resolveScopeId: (scopeId) => {
          var state = store.getState();
          return scopeId && scopeId !== "global" && scopeId !== "home"
            ? resolveRootCascadeId(state, scopeId)
            : (scopeId = getActiveConvoCascadeId(state))
              ? resolveRootCascadeId(state, scopeId)
              : "global";
        },
        listTabs: (conversationId) => {
          var ta = store.getState();
          conversationId = resolveRootCascadeId(ta, conversationId);
          var ua = resolvePanelScope(conversationId),
            wa = current5Ref.current
              ? getSidePanelV2Pane(ta.sidePanelV2, ua)
              : getSidePanelPane(ta.sidePanel, ua);
          if (!wa) return [];
          var isSidePanelOpen = selectIsSidePanelOpen(ta, ua),
            tabId = getActiveConvoCascadeId(ta),
            active =
              !!tabId &&
              tabId !== conversationId &&
              resolveRootCascadeId(ta, tabId) === conversationId &&
              isBrowserSubagent(ta, tabId);
          ua = wa.activeTabId;
          if (active && tabId) {
            tabId = {
              kind: "cascadeId",
              cascadeId: tabId,
            };
            if (selectIsSidePanelOpen(ta, tabId)) {
              ua = (
                current5Ref.current
                  ? getSidePanelV2Pane(ta.sidePanelV2, tabId)
                  : getSidePanelPane(ta.sidePanel, tabId)
              )?.activeTabId;
              isSidePanelOpen = true;
            }
          }
          ta = [];
          for (let tab of wa.tabs)
            if (
              tab.content.type === "customView" &&
              tab.content.customView.customPaneKey === "browser"
            ) {
              wa = parseCustomViewInputs(tab.content.customView.serializedInputs);
              tabId = wa.tabId ?? tab.id;
              active = ua === tab.id || ua === tabId;
              if (!ref3.current && tabId.startsWith("browser__") && !wa.agentTabId) continue;
              let isAgentOwned =
                !!wa.agentTabId || !!currentRef4.current?.isTabManaged(conversationId, tabId);
              ta.push({
                tabId: tabId,
                agentTabId: wa.agentTabId,
                url: wa.initialUrl ?? "",
                title: wa.pageTitle ?? "",
                active: active,
                agentOwned: ref3.current ? isAgentOwned : undefined,
                userViewing: ref3.current ? isSidePanelOpen && active : undefined,
                openerOrigin: !ref3.current || isAgentOwned ? wa.openerOrigin : undefined,
                faviconDataUrl: ref3.current && isAgentOwned ? wa.faviconDataUrl : undefined,
              });
            }
          return ta;
        },
        shouldForegroundAgentTab: (conversationId, targetTabId) => {
          var ua = store.getState();
          conversationId = resolveRootCascadeId(ua, conversationId);
          var wa = resolvePanelScope(conversationId),
            ea = selectIsSidePanelOpen(ua, wa);
          wa = current5Ref.current
            ? getSidePanelV2Pane(ua.sidePanelV2, wa)
            : getSidePanelPane(ua.sidePanel, wa);
          var isRootViewingAgentTab = ea && isActiveAgentTab(conversationId, wa?.activeTabId, wa),
            cascadeId = getActiveConvoCascadeId(ua),
            isBrowserSubagentActive =
              !!cascadeId &&
              cascadeId !== conversationId &&
              resolveRootCascadeId(ua, cascadeId) === conversationId &&
              isBrowserSubagent(ua, cascadeId),
            ya = false,
            isSubagentPanelOpen = false;
          if (
            (isBrowserSubagentActive &&
              cascadeId &&
              ((ya = {
                kind: "cascadeId",
                cascadeId: cascadeId,
              }),
              (isSubagentPanelOpen = selectIsSidePanelOpen(ua, ya)),
              (ya = current5Ref.current
                ? getSidePanelV2Pane(ua.sidePanelV2, ya)
                : getSidePanelPane(ua.sidePanel, ya)),
              (ua = ya?.activeTabId),
              (ya = isSubagentPanelOpen && isActiveAgentTab(conversationId, ua, ya, wa)),
              isSubagentPanelOpen && ua && ua !== "overview" && ua !== targetTabId && !ya)) ||
            ((!isBrowserSubagentActive || !isSubagentPanelOpen) &&
              ea &&
              wa?.activeTabId &&
              wa.activeTabId !== "overview" &&
              wa.activeTabId !== targetTabId &&
              !isRootViewingAgentTab)
          )
            return false;
          targetTabId = isBrowserSubagentActive
            ? isSubagentPanelOpen
              ? ya
              : isRootViewingAgentTab
            : isRootViewingAgentTab;
          return !(
            typeof document !== "undefined" &&
            (conversationId = document.activeElement) &&
            ((ua = conversationId.tagName.toLowerCase()),
            (ea = ua === "input" || ua === "textarea" || conversationId.isContentEditable),
            ((ua =
              ua === "webview" ||
              !!conversationId.closest(
                '[data-testid="webview-browser-pane"], [data-testid="builtin-browser-pane"], [data-side-panel-open="true"]'
              )) &&
              (!targetTabId || ea)) ||
              !(
                !document.querySelector('[data-testid="conversation-view"]') ||
                conversationId === document.body ||
                conversationId === document.documentElement ||
                conversationId.closest('[data-testid="conversation-view"]') ||
                (targetTabId && ua)
              ))
          );
        },
        openOrSelectTab: ({
          conversationId: conversationId,
          tabId: tabId,
          url: url,
          title: title,
          background: background,
          agentOwned: agentOwned,
          clearOpenerOrigin: clearOpenerOrigin,
          openerOrigin: openerOrigin,
        }) => {
          var ya = store.getState(),
            Da = resolveRootCascadeId(ya, conversationId);
          if (Da && Da !== "global" && Da !== "home") {
            ref8.current.add(Da);
          }
          var panelScope = resolvePanelScope(Da),
            cascadeId = getActiveConvoCascadeId(ya),
            isBrowserSubagentActive =
              !!cascadeId &&
              cascadeId !== Da &&
              resolveRootCascadeId(ya, cascadeId) === Da &&
              isBrowserSubagent(ya, cascadeId),
            sidePanelPane = current5Ref.current
              ? getSidePanelV2Pane(store.getState().sidePanelV2, panelScope)
              : getSidePanelPane(store.getState().sidePanel, panelScope),
            activeTabId = sidePanelPane?.activeTabId,
            Qa = sidePanelPane?.tabs.find((db) => db.id === tabId);
          conversationId = !!Qa;
          Qa =
            Qa?.content.type === "customView" ? Qa.content.customView.serializedInputs : undefined;
          var customViewInputs = parseCustomViewInputs(Qa);
          agentOwned =
            ref3.current &&
            (agentOwned === false || (conversationId && !customViewInputs.agentTabId));
          var faviconDataUrl = toHttpOrigin(customViewInputs.initialUrl);
          faviconDataUrl =
            customViewInputs.initialUrl === url ||
            (faviconDataUrl !== undefined && faviconDataUrl === toHttpOrigin(url));
          var pooledWebview = getWebviewPool().get(getBrowserPoolKey(Da, tabId));
          faviconDataUrl = getCachedWebviewFavicon(
            pooledWebview,
            url,
            customViewInputs.faviconDataUrl && faviconDataUrl
              ? customViewInputs.faviconDataUrl
              : undefined
          );
          url = JSON.stringify({
            tabId: tabId,
            agentTabId: agentOwned ? undefined : tabId,
            scopeId: Da !== "global" ? Da : undefined,
            initialUrl: url,
            entryUrl: url,
            pageTitle:
              title ||
              (customViewInputs.initialUrl === url ? customViewInputs.pageTitle : undefined) ||
              undefined,
            openerOrigin: clearOpenerOrigin
              ? undefined
              : (openerOrigin ?? customViewInputs.openerOrigin),
            faviconDataUrl: faviconDataUrl,
          });
          ya = selectIsSidePanelOpen(ya, panelScope);
          ya =
            isBrowserSubagentActive &&
            ref3.current &&
            ya &&
            !!activeTabId &&
            activeTabId !== "overview" &&
            activeTabId !== tabId &&
            !isActiveAgentTab(Da, activeTabId, sidePanelPane);
          if ((Da = !conversationId || !background || Qa !== url)) {
            dispatchAuxPaneContent(store.dispatch, current5Ref.current, {
              panelScope: panelScope,
              tabId: tabId,
              keepOpen: true,
              background: background || ya,
              content: {
                type: "customView",
                customView: {
                  customPaneKey: "browser",
                  serializedInputs: url,
                },
              },
            });
          }
          if (!(background && !selectIsSidePanelOpen(store.getState(), panelScope))) {
            store.dispatch(
              setSidePanelOpen({
                panelScope: panelScope,
                isOpen: true,
              })
            );
          }
          if (ya || (background && (ref3.current || activeTabId !== "overview") && activeTabId)) {
            if (Da && activeTabId !== tabId) {
              if (current5Ref.current) {
                store.dispatch(
                  setActiveTab({
                    panelScope: panelScope,
                    tabId: activeTabId,
                  })
                );
              } else {
                store.dispatch(
                  setActiveTab2({
                    panelScope: panelScope,
                    tabId: activeTabId,
                  })
                );
              }
            }
          } else {
            if (current5Ref.current) {
              store.dispatch(
                setActiveTab({
                  panelScope: panelScope,
                  tabId: tabId,
                })
              );
            } else {
              store.dispatch(
                setActiveTab2({
                  panelScope: panelScope,
                  tabId: tabId,
                })
              );
            }
            if (panelScope.kind === "cascadeId" && panelScope.cascadeId === cascadeId) {
              current2Ref.current(tabId);
            }
          }
          if (isBrowserSubagentActive && cascadeId) {
            panelScope = {
              kind: "cascadeId",
              cascadeId: cascadeId,
            };
            cascadeId = current5Ref.current
              ? getSidePanelV2Pane(store.getState().sidePanelV2, panelScope)
              : getSidePanelPane(store.getState().sidePanel, panelScope);
            if (!(background && !selectIsSidePanelOpen(store.getState(), panelScope))) {
              store.dispatch(
                setSidePanelOpen({
                  panelScope: panelScope,
                  isOpen: true,
                })
              );
            }
            if (!(
              background &&
              (ref3.current || (conversationId && cascadeId?.activeTabId !== "overview")) &&
              cascadeId?.activeTabId
            )) {
              if (current5Ref.current) {
                store.dispatch(
                  setActiveTab({
                    panelScope: panelScope,
                    tabId: tabId,
                  })
                );
              } else {
                store.dispatch(
                  setActiveTab2({
                    panelScope: panelScope,
                    tabId: tabId,
                  })
                );
              }
              current2Ref.current(tabId);
            }
          }
        },
        closeTab: (panelScope, tabId) => {
          var state = store.getState();
          panelScope = resolveRootCascadeId(state, panelScope);
          panelScope = resolvePanelScope(panelScope);
          if (current5Ref.current) {
            store.dispatch(
              clearContent({
                panelScope: panelScope,
                tabId: tabId,
                recordClosed: false,
              })
            );
          } else {
            store.dispatch(
              clearContent2({
                panelScope: panelScope,
                tabId: tabId,
              })
            );
          }
        },
        disownAgentTab: (panelScope, targetTabId) => {
          var ua = store.getState();
          panelScope = resolveRootCascadeId(ua, panelScope);
          panelScope = resolvePanelScope(panelScope);
          var tabId = current5Ref.current
            ? getSidePanelV2Pane(ua.sidePanelV2, panelScope)
            : getSidePanelPane(ua.sidePanel, panelScope);
          if (
            (ua = tabId?.tabs.find((tab) =>
              tab.content.type !== "customView" ||
              tab.content.customView.customPaneKey !== "browser"
                ? false
                : (parseCustomViewInputs(tab.content.customView.serializedInputs).tabId ??
                    tab.id) === targetTabId
            )) &&
            ua.content.type === "customView"
          ) {
            var customViewInputs = parseCustomViewInputs(ua.content.customView.serializedInputs);
            if (customViewInputs.agentTabId) {
              customViewInputs = {
                ...customViewInputs,
                agentTabId: undefined,
                openerOrigin: undefined,
              };
              delete customViewInputs.agentTabId;
              delete customViewInputs.openerOrigin;
              tabId = tabId?.activeTabId;
              var isActiveTab = tabId === ua.id || tabId === targetTabId;
              dispatchAuxPaneContent(store.dispatch, current5Ref.current, {
                panelScope: panelScope,
                tabId: ua.id,
                keepOpen: true,
                background: !isActiveTab,
                content: {
                  type: "customView",
                  customView: {
                    customPaneKey: "browser",
                    serializedInputs: JSON.stringify(customViewInputs),
                  },
                },
              });
              if (!isActiveTab && tabId && tabId !== targetTabId) {
                if (current5Ref.current) {
                  store.dispatch(
                    setActiveTab({
                      panelScope: panelScope,
                      tabId: tabId,
                    })
                  );
                } else {
                  store.dispatch(
                    setActiveTab2({
                      panelScope: panelScope,
                      tabId: tabId,
                    })
                  );
                }
              }
            }
          }
        },
        openExternalUrl: (url) => {
          var windowNavFeature = currentRef.current.get("windowNavigationFeature");
          if (windowNavFeature) {
            windowNavFeature.openExternalUrl(url);
          } else {
            openUrlInNewTab(url);
          }
        },
        stopAgentBrowser: (conversationId, recipient, takeoverReason) => {
          var state = store.getState(),
            trimmedScopeId =
              (conversationId = (conversationId || "").trim()) &&
              conversationId !== "global" &&
              conversationId !== "home"
                ? conversationId
                : "",
            rootCascadeId = trimmedScopeId ? resolveRootCascadeId(state, trimmedScopeId) : "",
            set = new Set();
          conversationId = (targetId) => {
            if (
              (targetId = (targetId || "").trim()) &&
              targetId !== "global" &&
              targetId !== "home"
            ) {
              set.add(targetId);
            }
          };
          if (
            (recipient = (recipient || "").trim()) &&
            recipient !== "global" &&
            recipient !== "home"
          )
            conversationId(recipient);
          else
            for (let [entryCascadeId, entryRunState] of driverRunsRef.current.entries()) {
              var Aa = entryCascadeId,
                ya = entryRunState;
              if (
                (rootCascadeId && ya.scopeId === rootCascadeId) ||
                (trimmedScopeId && ya.scopeId === trimmedScopeId)
              ) {
                conversationId(Aa);
              }
            }
          conversationId = new Set();
          if (!(recipient || (!rootCascadeId && !trimmedScopeId))) {
            conversationId.add(rootCascadeId || trimmedScopeId);
          }
          recipient = (targetCascadeId) => {
            var parentId = getParentConversationId(state, targetCascadeId);
            return parentId
              ? parentId
              : state?.trajectorySummaries?.summaries?.[targetCascadeId]?.trajectoryMetadata !==
                  undefined
                ? ""
                : (parentId =
                      driverRunsRef.current.get(targetCascadeId)?.scopeId ||
                      rootCascadeId ||
                      trimmedScopeId) &&
                    parentId !== "global" &&
                    parentId !== "home" &&
                    parentId !== targetCascadeId
                  ? parentId
                  : "";
          };
          for (var Da of [...set])
            for (Aa = new Set([Da]), ya = recipient(Da); ya && !Aa.has(ya);) {
              Aa.add(ya);
              if ((driverRunsRef.current.get(ya)?.inFlight ?? 0) === 0) set.delete(ya);
              ya = recipient(ya);
            }
          Da = !(!takeoverReason || set.size !== 1);
          for (let cascadeId of set) {
            recipient = getParentConversationId(state, cascadeId);
            if ((Aa = driverRunsRef.current.get(cascadeId))) {
              Aa.cancelled = true;
              Aa.inFlight = 0;
              if (Aa.idleSettleTimer !== undefined) {
                clearTimeout(Aa.idleSettleTimer);
                Aa.idleSettleTimer = undefined;
              }
              driverRunsRef.current.delete(cascadeId);
              currentRef4.current?.setDriverRunning(Aa.scopeId, false, cascadeId);
              conversationId.add(Aa.scopeId);
            }
            let cancelCascade = (notifyParent) => {
              ref
                .current?.(
                  notifyParent === false
                    ? {
                        cascadeId: cascadeId,
                        notifyParent: false,
                      }
                    : {
                        cascadeId: cascadeId,
                      }
                )
                ?.catch(() => {});
            };
            Aa = ref2.current;
            if (!(Da && takeoverReason && recipient && Aa)) {
              cancelCascade();
              continue;
            }
            let timeoutId;
            Promise.race([
              Aa({
                recipient: recipient,
                content: formatBrowserTakeoverMessage(cascadeId, takeoverReason),
                displayTitle: "Browser: you took over",
              }),
              new Promise((resolve, reject) => {
                timeoutId = setTimeout(() => reject(Error("takeover message timed out")), 2e3);
              }),
            ])
              .finally(() => clearTimeout(timeoutId))
              .then(
                () => cancelCascade(false),
                () => cancelCascade()
              );
          }
          for (let scopeId of conversationId)
            clearUrlPolicyScopeIfIdle(
              undefinedRef2.current,
              currentRef4.current ?? activeBrowserAgentManager,
              driverRunsRef.current,
              scopeId
            );
        },
      },
      isScriptExecutionEnabled: () => ref4.current,
      isWebMcpEnabled: () => current7Ref.current,
      isUrlBindingEnabled: () => ref5.current,
      isInlinePdfEnabled: () => ref6.current,
      ...(current2
        ? {
            tabAdapterFactory: createGatedTabAdapterFactory(
              current2,
              (ra) => new WebviewTabAdapter(ra)
            ),
            pageAgentFactory: createGatedPageAgentFactory(current2),
            prepareGuestLoad: (ra, ta) => prepareGuestLoadPreclaim(current2, ra, ta),
            guestNonce: (target) =>
              current2.pendingPreclaims.get(`${target.conversationId}\0${target.pageId}`)?.nonce,
            guestLoadedAtCreation: (ra) => current2.guestLoadedAtCreation(ra),
            deferInitialLoad: true,
          }
        : {}),
      ...(current2 || actuatorTransportFactory
        ? {
            onUserTakeoverChanged: (scopeId, takenOver) => {
              if (takenOver) {
                current2?.clearScope(scopeId);
              }
              undefinedRef.current?.reportTakeover(scopeId, takenOver);
            },
          }
        : {}),
    });
    current2?.setSink(current);
    currentRef4.current = current;
  }
  React.useEffect(() => {
    if (isWebviewSubagentEnabled) return undefinedRef2.current?.attach();
  }, [isWebviewSubagentEnabled]);
  React.useEffect(() => {
    if (isWebviewSubagentEnabled && onWebviewOpenNewTab && current3) {
      var disposed = false,
        unsubscribe = onWebviewOpenNewTab((url, webviewId) => {
          if (
            !disposed &&
            ref3.current &&
            url &&
            /^https?:\/\//i.test(url.trim()) &&
            ((url = url.trim()),
            (webviewId = (webviewId = findPooledWebviewById(getWebviewPool(), webviewId))
              ? parseBrowserPoolKey(webviewId.key)
              : undefined))
          ) {
            var ua = store.getState();
            ua =
              webviewId.scopeId && webviewId.scopeId !== "global" && webviewId.scopeId !== "home"
                ? resolveRootCascadeId(ua, webviewId.scopeId)
                : webviewId.scopeId === "home"
                  ? "home"
                  : "global";
            var externalOAuthCallbackUrls =
              currentRef.current.get("electronNativeFeature")?.externalOAuthCallbackUrls;
            currentRef4.current?.openPopupFromTab(ua, webviewId.tabId, url, {
              isExternalOnlyAuth: isGoogleAuthUrl(url, {
                fromBrowserGuest: true,
                externalCallbackUrls: externalOAuthCallbackUrls,
              }),
              isAgentBlockedAuth: isGoogleAuthUrl(url),
            });
          }
        });
      return () => {
        disposed = true;
        unsubscribe();
      };
    }
  }, [isWebviewSubagentEnabled, current3, onWebviewOpenNewTab, store]);
  React.useEffect(() => {
    if (isWebviewSubagentEnabled) {
      var collectBrowserTabs = (state) => {
          var map = new Map(),
            addPaneTabs = (scopeKey, tabs) => {
              var scopeId = scopeKey.startsWith("cascade:") ? scopeKey.slice(8) : scopeKey;
              if (scopeId) {
                scopeKey = map.get(scopeId);
                if (!scopeKey) {
                  scopeKey = new Set();
                  map.set(scopeId, scopeKey);
                }
                for (let tab of tabs) {
                  if (
                    tab.content.type === "customView" &&
                    tab.content.customView?.customPaneKey === "browser"
                  ) {
                    tabs = parseCustomViewInputs(tab.content.customView.serializedInputs);
                    scopeKey.add(tabs.tabId ?? tab.id);
                  }
                }
              }
            };
          if (current5) {
            var va = state.sidePanelV2?.conversationPanes ?? {};
            for (let [paneKey, paneEntry] of Object.entries(va)) {
              va = paneKey;
              var pane = paneEntry;
              if (pane?.tabs) {
                addPaneTabs(va, pane.tabs);
              }
            }
            if (state.sidePanelV2?.homePane?.tabs) {
              addPaneTabs("global", state.sidePanelV2.homePane.tabs);
            }
          } else {
            va = state.sidePanel?.conversationPanes ?? {};
            for (let [paneKey, paneEntry] of Object.entries(va)) {
              va = paneKey;
              pane = paneEntry;
              if (pane?.tabs) addPaneTabs(va, pane.tabs);
            }
            if (state.sidePanel?.homePane?.tabs) {
              addPaneTabs("global", state.sidePanel.homePane.tabs);
            }
          }
          return map;
        },
        state = store.getState(),
        sidePanel = state.sidePanel,
        sidePanelV2 = state.sidePanelV2,
        prevTabsByScope = collectBrowserTabs(state);
      return store.subscribe(() => {
        var state = store.getState();
        if (state.sidePanel !== sidePanel || state.sidePanelV2 !== sidePanelV2) {
          sidePanel = state.sidePanel;
          sidePanelV2 = state.sidePanelV2;
          var nextTabsByScope = collectBrowserTabs(state);
          for (let [scopeId, tabIdSet] of prevTabsByScope.entries()) {
            var fa = scopeId;
            let prevTabIds = tabIdSet,
              nextTabIds = nextTabsByScope.get(fa),
              rootScopeId = fa !== "global" && fa !== "home" ? resolveRootCascadeId(state, fa) : fa;
            fa = rootScopeId !== fa ? nextTabsByScope.get(rootScopeId) : undefined;
            for (let tabId of prevTabIds) {
              if (!(nextTabIds?.has(tabId) || fa?.has(tabId)))
                currentRef4.current?.handleExternalTabClosed(rootScopeId, tabId);
            }
          }
          prevTabsByScope = nextTabsByScope;
        }
      });
    }
  }, [isWebviewSubagentEnabled, current5, store]);
  React.useEffect(() => {
    if (isWebviewSubagentEnabled) {
      var browserManager = currentRef4.current;
      if (browserManager) {
        setActiveBrowserAgentManager(browserManager);
        displayedRootConversationIdRef.current = ref9.current[0] ?? "";
        var disposed = false,
          abort = new AbortController(),
          resetCrossWindowOwners = () => {
            for (let ownerState of crossWindowOwnersRef.current.values()) {
              if (ownerState.idleSettleTimer !== undefined) {
                clearTimeout(ownerState.idleSettleTimer);
                ownerState.idleSettleTimer = undefined;
              }
            }
            crossWindowOwnersRef.current.clear();
          },
          clearCrossWindowOwner = (rootConversationId) => {
            var ownerState = crossWindowOwnersRef.current.get(rootConversationId);
            if (ownerState) {
              if (ownerState.idleSettleTimer !== undefined) {
                clearTimeout(ownerState.idleSettleTimer);
                ownerState.idleSettleTimer = undefined;
              }
              crossWindowOwnersRef.current.delete(rootConversationId);
            }
            if (
              ref3.current &&
              selectCrossWindowBrowserOwner(store.getState(), rootConversationId) !== undefined
            ) {
              store.dispatch(
                setCrossWindowBrowserOwner({
                  rootConversationId: rootConversationId,
                  status: undefined,
                })
              );
            }
          },
          updateCrossWindowOwner = (ownerCascadeId) => {
            var rootConversationId = ownerCascadeId.rootConversationId,
              isActive = ownerCascadeId.active,
              ownerWindowId = ownerCascadeId.ownerWindowId;
            ownerCascadeId = ownerCascadeId.ownerCascadeId;
            var ownerState = crossWindowOwnersRef.current.get(rootConversationId);
            if ((isActive = isActive && !!ownerCascadeId)) {
              var seenRunning =
                store.getState().trajectorySummaries?.summaries?.[ownerCascadeId]?.status;
              seenRunning =
                seenRunning !== undefined && seenRunning !== cortexPb.CascadeRunStatus.IDLE;
              if (ownerState && ownerState.ownerCascadeId === ownerCascadeId) {
                if (seenRunning) {
                  ownerState.seenRunning = true;
                  if (ownerState.idleSettleTimer !== undefined) {
                    clearTimeout(ownerState.idleSettleTimer);
                    ownerState.idleSettleTimer = undefined;
                  }
                }
              } else {
                if (ownerState?.idleSettleTimer !== undefined) {
                  clearTimeout(ownerState.idleSettleTimer);
                  ownerState.idleSettleTimer = undefined;
                }
                crossWindowOwnersRef.current.set(rootConversationId, {
                  ownerCascadeId: ownerCascadeId,
                  seenRunning: seenRunning,
                });
              }
            } else {
              if (ownerState?.idleSettleTimer !== undefined) {
                clearTimeout(ownerState.idleSettleTimer);
                ownerState.idleSettleTimer = undefined;
              }
              crossWindowOwnersRef.current.delete(rootConversationId);
            }
            store.dispatch(
              setCrossWindowBrowserOwner({
                rootConversationId: rootConversationId,
                status: isActive
                  ? {
                      active: true,
                      ownerWindowId: ownerWindowId,
                      ownerCascadeId: ownerCascadeId,
                    }
                  : undefined,
              })
            );
            if (isActive) {
              currentRef3.current();
            }
          },
          handleOwnerWindowStatus = (request) => {
            if (ref3.current)
              try {
                a: {
                  if (request.action === "__status_owner_window__") {
                    var rootConversationId = request.rootConversationId?.trim() || "";
                    if (rootConversationId) {
                      var params = JSON.parse(request.paramsJson || request.requestJson || "{}"),
                        ownerWindowId = (
                          params.ownerWindowId ??
                          request.targetWindowId ??
                          ""
                        ).trim(),
                        ownerCascadeId = (params.ownerCascadeId ?? request.cascadeId ?? "").trim();
                      var ownerUpdate = {
                        rootConversationId: rootConversationId,
                        active:
                          !!params.active && ownerWindowId !== "" && ownerWindowId !== windowId,
                        ownerWindowId: ownerWindowId,
                        ownerCascadeId: ownerCascadeId,
                      };
                      break a;
                    }
                  }
                  ownerUpdate = undefined;
                }
                if ((request = ownerUpdate)) {
                  updateCrossWindowOwner(request);
                }
              } catch {}
          },
          onLeaseStatus = (leaseStatus) => {
            if (ref3.current)
              try {
                {
                  var currentSurfaceId = sanitizeBrowserSurfaceId(windowId);
                  let rootConversationId = leaseStatus.rootConversationId.trim();
                  if (rootConversationId) {
                    var ownerWindowId = leaseStatus.ownerActuatorId.trim();
                    var ownerUpdate = {
                      rootConversationId: rootConversationId,
                      active:
                        leaseStatus.agentActive &&
                        ownerWindowId !== "" &&
                        ownerWindowId !== currentSurfaceId,
                      ownerWindowId: ownerWindowId,
                      ownerCascadeId: leaseStatus.ownerConversationId.trim(),
                    };
                  } else ownerUpdate = undefined;
                }
                if ((leaseStatus = ownerUpdate)) {
                  updateCrossWindowOwner(leaseStatus);
                }
              } catch {}
          },
          executeBrowserRequest = async (request, targetWindowId) => {
            if (!isUnmountedRef.current) {
              var requestId = request.requestId,
                state = store.getState(),
                db = selectActiveRootConversationIds(state),
                activeRootIds = db.length > 0 ? db : ref9.current,
                rootConversationId = request.rootConversationId;
              db = targetWindowId !== "" && targetWindowId !== windowId;
              var isUnknownConversation =
                targetWindowId === "" &&
                rootConversationId !== "" &&
                !activeRootIds.includes(rootConversationId) &&
                !ref8.current.has(rootConversationId) &&
                listConversationBrowserTabs(browserManager, rootConversationId).length === 0;
              if (db || isUnknownConversation)
                return {
                  kind: "wrongWindow",
                  requestId: requestId,
                  outcome: {
                    ok: false,
                    resultJson: JSON.stringify({
                      requestId: requestId,
                      ok: false,
                      errorCode: "WRONG_WINDOW",
                      errorMessage: "Conversation is not open in this Hub window",
                    }),
                    error: "Conversation is not open in this Hub window",
                    errorCode: "WRONG_WINDOW",
                  },
                };
              if (rootConversationId) {
                ref8.current.add(rootConversationId);
                clearCrossWindowOwner(rootConversationId);
              }
              try {
                let params = JSON.parse(request.paramsJson),
                  cascadeId = request.cascadeId || params.cascadeId || params.conversationId || "",
                  resolvedRootId =
                    rootConversationId || (cascadeId ? resolveRootCascadeId(state, cascadeId) : "");
                if (resolvedRootId && resolvedRootId !== "global" && resolvedRootId !== "home") {
                  ref8.current.add(resolvedRootId);
                  if (resolvedRootId !== rootConversationId) {
                    clearCrossWindowOwner(resolvedRootId);
                  }
                }
                let driverCascadeId = cascadeId || resolvedRootId,
                  scopeId = resolvedRootId || driverCascadeId,
                  hasOtherActiveRuns =
                    !!cascadeId &&
                    [...driverRunsRef.current.entries()].some(
                      ([entryCascadeId, entryRunState]) =>
                        entryCascadeId !== driverCascadeId &&
                        !entryRunState.cancelled &&
                        entryRunState.scopeId === scopeId
                    ),
                  hasExplicitTabId = !!(params.pageId || params.tabId || "").trim(),
                  defaultTabId =
                    params.defaultTabId ||
                    (!hasExplicitTabId && hasOtherActiveRuns
                      ? buildDefaultAgentTabId(cascadeId)
                      : undefined),
                  requestParams = {
                    ...params,
                    requestId: request.requestId || params.requestId,
                    conversationId: resolvedRootId || params.conversationId,
                    rootConversationId:
                      rootConversationId || params.rootConversationId || resolvedRootId,
                    cascadeId: cascadeId,
                    defaultTabId: defaultTabId,
                    action: request.action || params.action,
                  };
                if (driverCascadeId) {
                  let existingRun = driverRunsRef.current.get(driverCascadeId);
                  if (existingRun?.idleSettleTimer !== undefined) {
                    clearTimeout(existingRun.idleSettleTimer);
                    existingRun.idleSettleTimer = undefined;
                  }
                  let status =
                      store.getState().trajectorySummaries?.summaries?.[driverCascadeId]?.status,
                    isCascadeRunning =
                      status !== undefined && status !== cortexPb.CascadeRunStatus.IDLE;
                  request = existingRun ?? {
                    scopeId: scopeId,
                    seenRunning: false,
                    inFlight: 0,
                  };
                  request.scopeId = scopeId;
                  request.cancelled = false;
                  request.seenRunning = !(!request.seenRunning && !isCascadeRunning);
                  request.inFlight += 1;
                  driverRunsRef.current.set(driverCascadeId, request);
                  if (request.seenRunning) {
                    browserManager.setDriverRunning(scopeId, true, driverCascadeId);
                  }
                }
                let result;
                try {
                  result = await dispatchGatedBrowserRequest(
                    browserManager,
                    undefinedRef2.current,
                    requestParams
                  );
                } finally {
                  undefined;
                  if (driverCascadeId) {
                    let currentRun = driverRunsRef.current.get(driverCascadeId);
                    if (currentRun) {
                      currentRun.inFlight = Math.max(0, currentRun.inFlight - 1);
                    }
                    if (!isUnmountedRef.current) {
                      currentRef3.current();
                    }
                  }
                }
                return isUnmountedRef.current
                  ? undefined
                  : {
                      kind: "step",
                      requestId: requestParams.requestId || result.requestId || requestId,
                      outcome: formatBrowserActuatorOutcome(requestParams, result),
                    };
              } catch (error) {
                return isUnmountedRef.current
                  ? undefined
                  : {
                      kind: "internalError",
                      requestId: requestId,
                      outcome: createBrowserInternalErrorResult(requestId, error),
                    };
              }
            }
          },
          sendResponse = async (requestId, outcome) => {
            await fulfillAgentBrowserRequest?.(
              create(AgentBrowserWireResponseSchema, {
                requestId: requestId,
                windowId: windowId,
                ok: outcome.ok,
                resultJson: outcome.resultJson,
                error: outcome.error,
                errorCode: outcome.errorCode,
                screenshotPng: outcome.screenshotPng ?? new Uint8Array(0),
              })
            );
          },
          handleBrowserRequest = async (wireRequest) => {
            if (wireRequest.action === "__status_owner_window__")
              handleOwnerWindowStatus(wireRequest);
            else if (fulfillAgentBrowserRequest && !isUnmountedRef.current) {
              var request = {
                  requestId: wireRequest.requestId || "",
                  action: wireRequest.action || "",
                  paramsJson: wireRequest.paramsJson || wireRequest.requestJson || "{}",
                  rootConversationId: wireRequest.rootConversationId?.trim() || "",
                  cascadeId: wireRequest.cascadeId || wireRequest.conversationId || "",
                },
                executionResult = await executeBrowserRequest(
                  request,
                  wireRequest.targetWindowId?.trim() || ""
                );
              if (executionResult)
                if (executionResult.kind !== "step")
                  try {
                    await sendResponse(executionResult.requestId, executionResult.outcome);
                  } catch (error) {
                    undefined;
                    console.warn(
                      executionResult.kind === "wrongWindow"
                        ? "[AgentBrowserListener] Failed to fulfill WRONG_WINDOW response:"
                        : "[AgentBrowserListener] Failed to fulfill browser error response:",
                      error
                    );
                  }
                else
                  try {
                    await sendResponse(executionResult.requestId, executionResult.outcome);
                  } catch (error) {
                    undefined;
                    if (!isUnmountedRef.current)
                      try {
                        await sendResponse(
                          request.requestId,
                          createBrowserInternalErrorResult(request.requestId, error)
                        );
                      } catch (db) {
                        undefined;
                        console.warn(
                          "[AgentBrowserListener] Failed to fulfill browser error response:",
                          db
                        );
                      }
                  }
            }
          },
          isStreamStarted = false,
          startRequestStream = () => {
            if (
              !isStreamStarted &&
              !disposed &&
              subscribeToAgentBrowserRequests &&
              fulfillAgentBrowserRequest
            ) {
              isStreamStarted = true;
              consumeStreamWithRetry({
                abort: abort,
                createStream: (signal) => {
                  var openConversationIds = selectActiveRootConversationIds(store.getState());
                  openConversationIds =
                    openConversationIds.length > 0 ? openConversationIds : ref9.current;
                  ref9.current = openConversationIds;
                  for (var displayedRootConversationId of openConversationIds) {
                    if (displayedRootConversationId) ref8.current.add(displayedRootConversationId);
                  }
                  displayedRootConversationId = openConversationIds[0] ?? "";
                  var supportsIsolatedWorld = hasIsolatedWorldSupport2(),
                    supportsScripts = supportsIsolatedWorld && ref4.current;
                  displayedRootConversationIdRef.current = displayedRootConversationId;
                  supportsScriptsRef.current = supportsScripts;
                  return subscribeToAgentBrowserRequests({
                    signal: signal,
                    windowId: windowId,
                    surface: "hub",
                    openConversationIds: openConversationIds,
                    displayedRootConversationId: displayedRootConversationId,
                    supportsIsolatedWorld: supportsIsolatedWorld,
                    supportsScripts: supportsScripts,
                    backendInstructions: ref3.current
                      ? "- You operate the built-in browser panel in Antigravity Hub.\n- If an action returns USER_TAKEOVER, the user stopped you from the browser panel and now controls the browser; the host notifies the parent agent. Stop calling tools without sending a report message.\n- If an action returns \"browser is currently in use by another browser subagent\", another browser subagent owns this conversation's browser; stop immediately and report back to the parent agent rather than retrying.\n- If an action returns WINDOW_RELOADED_ACTION_STATE_UNKNOWN, the Hub window reloaded while a mutating action was in flight; take a snapshot first to inspect whether the action took effect before retrying.\n- If an action returns WINDOW_CLOSED_OR_RELOADED, the Hub window was closed or reloaded and its browser tabs were reset. Reopen the page you were working on (open its URL), check its current state, then continue; don't assume your last action took effect.\n- If a page requires authentication or SSO login, stop and ask the user to complete login in the Hub browser panel rather than guessing credentials.\n- Snapshots report open browser tabs under [Open Tabs] with ownership and [user viewing] status. Always operate in your own agent-owned tab by default; never navigate, click, type in, or close a [user tab] unless your task instructions explicitly ask you to operate that tab by tab_id."
                      : "- You operate the built-in browser panel in Antigravity Hub.\n- If an action returns USER_TAKEOVER, the user stopped you from the browser panel and now controls the browser; the host notifies the parent agent. Stop calling tools without sending a report message.\n- If an action returns \"browser is currently in use by another browser subagent\", another browser subagent owns this conversation's browser; stop immediately and report back to the parent agent rather than retrying.\n- If an action returns WINDOW_RELOADED_ACTION_STATE_UNKNOWN, the Hub window reloaded while a mutating action was in flight; take a snapshot first to inspect whether the action took effect before retrying.\n- If an action returns WINDOW_CLOSED_OR_RELOADED, the Hub window was closed or reloaded and its browser tabs were reset. Reopen the page you were working on (open its URL), check its current state, then continue; don't assume your last action took effect.\n- If a page requires authentication or SSO login, stop and ask the user to complete login in the Hub browser panel rather than guessing credentials.",
                  });
                },
                onMessage: (message) => {
                  if ((message = message.request) && !disposed) {
                    handleBrowserRequest(message);
                  }
                },
                onDisconnect: () => {
                  if (!disposed) {
                    resetCrossWindowOwners();
                    store.dispatch(clearCrossWindowBrowserOwners());
                  }
                },
                onError: (error) => {
                  if (connectErrorFrom(error).code === 12) return false;
                },
              });
            }
          };
        if (actuatorTransportFactory) {
          let client = new ActuatorClient({
            transportFactory: actuatorTransportFactory,
            clientName: "hub-renderer",
            clientVersion: "agent_ui_toolkit",
          });
          var actuatorClient = client;
          let current = registerBrowserActuator({
            client: client,
            driver: {
              surfaceId: sanitizeBrowserSurfaceId(windowId),
              get supportsEvalIsolated() {
                return hasIsolatedWorldSupport2();
              },
              get urlPolicyEnforcement() {
                return undefinedRef2.current?.active ? "main_process_guard" : "none";
              },
            },
            executor: executor,
            scriptsEnabled: () => ref4.current,
            conversationIds: () => {
              var openConversationIds = selectActiveRootConversationIds(store.getState());
              openConversationIds =
                openConversationIds.length > 0 ? openConversationIds : ref9.current;
              for (let conversationId of openConversationIds) {
                if (conversationId) ref8.current.add(conversationId);
              }
              N.current = openConversationIds.join("\x00");
              return openConversationIds;
            },
            runAction: async (action) => {
              return (await executeBrowserRequest(action, windowId))?.outcome;
            },
            onLeaseStatus: onLeaseStatus,
            onStreamLost: () => {
              if (!disposed) {
                resetCrossWindowOwners();
                store.dispatch(clearCrossWindowBrowserOwners());
              }
            },
            onLegacyFallback: (Qa) => {
              console.info(
                `[AgentBrowserListener] the language server can't serve the browser actuator type (${Qa}); using the legacy request stream`
              );
              if (undefinedRef.current === current) {
                undefinedRef.current = undefined;
              }
              client.stop();
              startRequestStream();
            },
          });
          var actuatorTransport = current;
          undefinedRef.current = current;
          currentRef2.current = `${ref4.current}|${ref3.current}`;
          client.start();
          current.armNoAckFallback();
        } else startRequestStream();
        return () => {
          disposed = true;
          abort.abort();
          undefinedRef.current = undefined;
          actuatorTransport?.dispose();
          actuatorClient?.stop();
          resetCrossWindowOwners();
          store.dispatch(clearCrossWindowBrowserOwners());
          if (activeBrowserAgentManager === browserManager) {
            setActiveBrowserAgentManager();
          }
        };
      }
    }
  }, [
    isWebviewSubagentEnabled,
    windowId,
    subscribeToAgentBrowserRequests,
    fulfillAgentBrowserRequest,
    actuatorTransportFactory,
    store,
  ]);
  React.useEffect(() => {
    var actuatorTransport = undefinedRef.current;
    if (isWebviewSubagentEnabled && actuatorTransport && N.current !== selector) {
      actuatorTransport.readvertise();
    }
  }, [isWebviewSubagentEnabled, selector]);
  React.useEffect(() => {
    var actuatorTransport = undefinedRef.current,
      current = `${current4}|${current3}`;
    if (isWebviewSubagentEnabled && actuatorTransport && currentRef2.current !== current) {
      currentRef2.current = current;
      actuatorTransport.refreshHello();
    }
  }, [isWebviewSubagentEnabled, current4, current3]);
  React.useEffect(() => {
    if (isWebviewSubagentEnabled && updateAgentBrowserSubscription && !undefinedRef.current) {
      var displayedRootConversationId = current6[0] ?? "",
        nextSupportsScripts = hasIsolatedWorldSupport2() && current4;
      if (
        displayedRootConversationIdRef.current !== displayedRootConversationId ||
        supportsScriptsRef.current !== nextSupportsScripts
      ) {
        var timeoutId = setTimeout(() => {
          var supportsIsolatedWorld = hasIsolatedWorldSupport2(),
            supportsScripts = supportsIsolatedWorld && ref4.current;
          if (
            displayedRootConversationIdRef.current !== displayedRootConversationId ||
            supportsScriptsRef.current !== supportsScripts
          ) {
            displayedRootConversationIdRef.current = displayedRootConversationId;
            supportsScriptsRef.current = supportsScripts;
            updateAgentBrowserSubscription({
              windowId: windowId,
              displayedRootConversationId: displayedRootConversationId,
              supportsIsolatedWorld: supportsIsolatedWorld,
              supportsScripts: supportsScripts,
            }).catch((error) => {
              if (displayedRootConversationIdRef.current === displayedRootConversationId) {
                displayedRootConversationIdRef.current = null;
              }
              if (supportsScriptsRef.current === supportsScripts) {
                supportsScriptsRef.current = null;
              }
              console.warn(
                "[AgentBrowserListener] Failed to update agent browser subscription:",
                error
              );
            });
          }
        }, 50);
        return () => {
          clearTimeout(timeoutId);
        };
      }
    }
  }, [
    isWebviewSubagentEnabled,
    current4,
    selector,
    current6,
    windowId,
    updateAgentBrowserSubscription,
  ]);
  return <></>;
}
function getOptionalTimestampMs(timestamp) {
  return timestamp ? timestampMs(timestamp) : undefined;
}
function hasUncorrelatedUserInput(steps, startIndex, sendIndex) {
  return steps
    .slice(Math.max(0, sendIndex - startIndex))
    .some(
      (item) =>
        item.step.case === "userInput" &&
        item.step.value.clientMessageId === "" &&
        item.metadata?.source === cortexPb.CortexStepSource.USER_EXPLICIT
    );
}
function findFirstPlannerOutputStep(steps, index) {
  var optionalTimestampMs = getOptionalTimestampMs(steps[index].metadata?.completedAt);
  for (index += 1; index < steps.length; index++) {
    var step = steps[index];
    if (step.type === cortexPb.CortexStepType.USER_INPUT) {
      step = getOptionalTimestampMs(step.metadata?.completedAt);
      if (optionalTimestampMs === undefined || step !== optionalTimestampMs) break;
      continue;
    }
    if (step.step.case !== "plannerResponse") continue;
    let value = step.step.value,
      nextStep = steps[index + 1];
    if (
      value.response !== "" ||
      value.thinking !== "" ||
      value.rawThinking !== "" ||
      value.toolCalls.length > 0 ||
      (nextStep !== undefined &&
        nextStep.metadata?.source === cortexPb.CortexStepSource.MODEL &&
        nextStep.type !== cortexPb.CortexStepType.PLANNER_RESPONSE)
    )
      return step;
  }
}
function extractPendingClientMessageId(pendingItem) {
  if (pendingItem.payload.case !== "stepPayload") return "";
  try {
    let step = fromBinary(geminiCoderTrajectoryPb.StepSchema, pendingItem.payload.value);
    return step.step.case === "userInput" ? step.step.value.clientMessageId : "";
  } catch {
    return "";
  }
}
function computeDurationMs(startMs, endMs) {
  if (!(startMs === undefined || endMs === undefined || endMs < startMs))
    return Math.round(endMs - startMs);
}
function buildPromptLatencyPayload(entry, outcome, isRemote) {
  var payload = {
    outcome: outcome,
    kind: entry.kind,
    queued: String(entry.queued),
    pageHidden: String(entry.pageHidden),
    remote: String(isRemote),
  };
  if (entry.stale) {
    payload.stale = "true";
  }
  var setField = (key, value) => {
    if (value !== undefined) {
      payload[key] = String(value);
    }
  };
  setField("submitToDispatch", computeDurationMs(entry.submittedAt, entry.dispatchedAt));
  setField("conversationSetup", computeDurationMs(entry.submittedAt, entry.conversationStartedAt));
  setField(
    "preDispatch",
    computeDurationMs(entry.conversationStartedAt ?? entry.submittedAt, entry.dispatchedAt)
  );
  setField(
    "dispatchToUserInputVisible",
    computeDurationMs(entry.dispatchedAt, entry.userInputVisibleAt)
  );
  setField("dispatchToFirstToken", computeDurationMs(entry.dispatchedAt, entry.firstTokenAt));
  setField("firstTokenToPaint", computeDurationMs(entry.firstTokenAt, entry.paintedAt));
  var optionalTimestampMs = getOptionalTimestampMs(entry.userMd?.createdAt),
    optionalTimestampMs2 = getOptionalTimestampMs(entry.userMd?.completedAt),
    optionalTimestampMs3 = getOptionalTimestampMs(entry.plannerMd?.createdAt);
  setField("lsQueueWait", computeDurationMs(optionalTimestampMs, optionalTimestampMs2));
  setField(
    "lsPreModel",
    computeDurationMs(optionalTimestampMs2 ?? optionalTimestampMs, optionalTimestampMs3)
  );
  setField(
    "lsModelFirstChunk",
    computeDurationMs(optionalTimestampMs3, getOptionalTimestampMs(entry.plannerMd?.viewableAt))
  );
  setField("createdEnvironment", entry.createdEnvironment);
  setField("modelId", entry.modelId);
  setField("stepCount", entry.stepCount);
  setField("workspaceCount", entry.workspaceCount);
  if (!(outcome !== "completed" || entry.queued || entry.pageHidden || entry.stale)) {
    outcome = entry.kind === "follow_up";
    entry = computeDurationMs(entry.submittedAt, entry.paintedAt ?? entry.firstTokenAt);
    setField(outcome ? "followUpTtftMs" : "newConversationTtftMs", entry);
    if (isRemote) {
      setField(outcome ? "followUpRemoteTtftMs" : "newConversationRemoteTtftMs", entry);
    }
  }
  return payload;
}
export function useEventCallback(callback) {
  var latestRef4 = useLatestRef4(callback);
  return React.useCallback((...args) => latestRef4.current(...args), [latestRef4]);
}
function afterNextPaint(callback) {
  var timeoutId,
    animationFrameId = requestAnimationFrame(() => {
      timeoutId = setTimeout(callback);
    });
  return () => {
    cancelAnimationFrame(animationFrameId);
    clearTimeout(timeoutId);
  };
}
export function PromptLatencyTrackerProvider({ children: children }) {
  var getAgentStateProvider = useGetAgentStateProvider(),
    { logEvent: logEvent } = useLogEvent(),
    subscribe = useEventCallback((conversationId) => {
      try {
        return getAgentStateProvider(conversationId);
      } catch {}
    }),
    store = useStore(),
    isRemote = useEventCallback(
      (conversationId) => !!getTrajectorySummary(store.getState(), conversationId)?.cloud
    ),
    emit = useEventCallback((extra) => {
      logEvent(analyticsEvents.PROMPT_LATENCY, {
        extra: extra,
      });
    }),
    [value] = React.useState(
      () =>
        new PromptLatencyTracker({
          now: () => performance.now(),
          subscribe: subscribe,
          emit: emit,
          isRemote: isRemote,
          isPageHidden: () => document.visibilityState === "hidden",
          onPageVisibilityChange: (listener) => {
            document.addEventListener("visibilitychange", listener);
            return {
              dispose: () => document.removeEventListener("visibilitychange", listener),
            };
          },
          afterNextPaint: afterNextPaint,
        })
    );
  React.useEffect(() => () => value.dispose(), [value]);
  return (
    <PromptLatencyTrackerContext.Provider value={value}>
      {children}
    </PromptLatencyTrackerContext.Provider>
  );
}
export function usePromptLatencyTracker() {
  var context = React.useContext(PromptLatencyTrackerContext);
  if (!context)
    throw Error("usePromptLatencyTracker must be used within a PromptLatencyTrackerProvider");
  return context;
}
function toExtensionAuthStatus(authState, email, isGcpTos = false) {
  if (authState === "signedIn")
    return {
      signedIn: true,
      email: email,
      isGcpTos: isGcpTos,
    };
  if (authState === "signedOut" || authState === "loginError")
    return {
      signedIn: false,
      email: "",
      isGcpTos: false,
    };
}
export function ExtensionAuthStatusSync() {
  var extensionBridgeClient = useExtensionBridgeClient(),
    authState = useSelector(selectCurrentAuthState),
    authStatus = authState?.state;
  authState = !!authState?.context.isGcpTos;
  var email = useSelector(selectUserStatus)?.email ?? "";
  authStatus = toExtensionAuthStatus(authStatus, email, authState);
  var signedIn = authStatus?.signedIn,
    email2 = authStatus?.email,
    isGcpTos = authStatus?.isGcpTos;
  React.useEffect(() => {
    if (extensionBridgeClient && signedIn !== undefined) {
      extensionBridgeClient
        .onDidChangeAuthStatus({
          signedIn: signedIn,
          email: email2 ?? "",
          isGcpTos: isGcpTos ?? false,
        })
        .catch((error) => {
          var code = connectErrorFrom(error).code;
          if (code !== 5 && code !== 12) {
            console.error("Failed to report auth status to extension:", error);
          }
        });
    }
  }, [extensionBridgeClient, signedIn, email2, isGcpTos]);
  return null;
}
function getOccupiedPluginInstallDir(error) {
  try {
    var errorInfoDetails = findErrorInfoDetails(connectErrorFrom(error));
  } catch {
    return "";
  }
  error = errorInfoDetails.find((item) => item.reason === "MARKETPLACE_INSTALL_DIR_OCCUPIED");
  return error?.metadata?.kind !== "plugin" ? "" : (error.metadata?.install_dir ?? "");
}
export function getInstalledSkillDir(skill) {
  if (skill.discoveryCategory === cortexPb.DiscoveryCategory.INSTALLED) {
    skill = fileUriToPath(skill.path);
    let skillsIndex = skill.lastIndexOf("/skills/");
    skill = skillsIndex === -1 ? "" : (skill.slice(skillsIndex + 8).split("/")[0] ?? "");
  } else skill = "";
  return skill;
}
export function findInstalledSkill(catalogEntry, installedSkills) {
  return installedSkills.find(
    (item) =>
      item.discoveryCategory === cortexPb.DiscoveryCategory.INSTALLED &&
      matchesMarketplacePlugin(item.installedFrom, catalogEntry)
  );
}
function findMatchingInstalledSkills(catalogEntry, installedSkills) {
  return catalogEntry?.id
    ? installedSkills.filter((item) => {
        var isMatch;
        if (!(isMatch = matchesMarketplacePlugin(item.installedFrom, catalogEntry))) {
          isMatch =
            (item = item.depotPath) && catalogEntry?.source?.source.case === "google3"
              ? item === catalogEntry.source.source.value.depotPath
              : false;
        }
        return isMatch;
      })
    : [];
}
export function getSkillDiscoverySources(catalogEntry, installedSkills) {
  var set = new Set(),
    sources = [];
  for (let skill of findMatchingInstalledSkills(catalogEntry, installedSkills)) {
    if (!skill.discoveryCategory) continue;
    catalogEntry = `${skill.discoveryCategory}\u0000${skill.discoveredIn}`;
    if (!set.has(catalogEntry)) {
      set.add(catalogEntry);
      sources.push({
        source: skill.discoveredIn,
        category: skill.discoveryCategory,
      });
    }
  }
  return sources;
}
function arePluginListsEqual(plugins, plugins2) {
  return (
    plugins.length === plugins2.length &&
    plugins.every((item, index) => equals(PluginSchema, item, plugins2[index]))
  );
}
function applyPluginToggles(store) {
  var installedPlugins = store.plugins.map((plugin) => {
    var path = plugin.path || plugin.name,
      pendingToggle = store.toggles.get(path);
    return pendingToggle && pendingToggle.disabled === plugin.disabled
      ? (store.toggles.delete(path), plugin)
      : pendingToggle && pendingToggle.disabled !== plugin.disabled
        ? {
            ...plugin,
            disabled: pendingToggle.disabled,
          }
        : plugin;
  });
  store.patch({
    installedPlugins: installedPlugins,
  });
}
function setProcessingIds(store, ids, isProcessing) {
  var processingIds = new Set(store.state.getState().processingIds);
  for (let id of ids) {
    if (id) {
      if (isProcessing) processingIds.add(id);
      else processingIds.delete(id);
    }
  }
  store.patch({
    processingIds: processingIds,
  });
}
function clearPluginErrors(store) {
  store.patch({
    error: null,
    mutationError: null,
  });
}
async function refreshAfterCustomizationMutation(store) {
  if (store.isStreaming()) {
    await store.refreshSkills();
  } else {
    await store.refresh();
  }
}
function setMarketplaceMutationError(store, error) {
  store.patch({
    error: error,
    mutationError: error,
  });
}
function getInstalledSkillCatalogId(store, skillId) {
  return store.state
    .getState()
    .installedSkills.find((installedSkill) => getInstalledSkillDir(installedSkill) === skillId)
    ?.installedFrom?.id;
}
function consumePendingPluginToggle(store, path, pendingToggle) {
  if (store.toggles.get(path) !== pendingToggle) return false;
  store.toggles.delete(path);
  return true;
}
function settlePendingPluginToggle(store, path, pendingToggle) {
  var settle = () => {
    if (consumePendingPluginToggle(store, path, pendingToggle)) {
      applyPluginToggles(store);
    }
  };
  if (store.isStreaming()) {
    setTimeout(settle, 5e3);
  } else {
    store.refresh().then(settle, settle);
  }
}
function PluginScopeMetadataProvider({ provider: provider, children: children }) {
  var context = React.useContext(ScopeItemMetadataContext),
    observableSelector = useObservableSelector(provider, installedPluginsSelector);
  provider = React.useMemo(() => {
    var pluginMetadata = {};
    for (let isDisabled of [false, true])
      for (let plugin of observableSelector) {
        if (!!plugin.disabled !== isDisabled) continue;
        let displayName = plugin.displayName?.trim(),
          metadata = {
            description: plugin.description ?? "",
          };
        if (displayName) {
          metadata.displayName = displayName;
        }
        if (plugin.logo) {
          metadata.logo = plugin.logo;
        }
        if (plugin.path) {
          let pathKey;
          pluginMetadata[(pathKey = `plugin:${plugin.path}`)] ??
            (pluginMetadata[pathKey] = metadata);
        }
        if (plugin.name) {
          let nameKey;
          pluginMetadata[(nameKey = `plugin:${plugin.name}`)] ??
            (pluginMetadata[nameKey] = metadata);
        }
      }
    return {
      ...context,
      ...pluginMetadata,
    };
  }, [context, observableSelector]);
  return (
    <ScopeItemMetadataContext.Provider value={provider}>
      {children}
    </ScopeItemMetadataContext.Provider>
  );
}
export function CustomizationsStoreProvider({ children: children }) {
  var agentService = useAgentServiceContext(),
    subscribeToPlugins = agentService.subscribeToPlugins,
    recordError = useRecordError(),
    skillWorkspaceUris = useFeatureManager(),
    hasLocalPlugins =
      (skillWorkspaceUris.get("customizations")?.pluginSources ?? "local") !== "remote",
    showHeadCustomizationsInMainScreen =
      skillWorkspaceUris.get("projectsCustomizations")?.showHeadCustomizationsInMainScreen ?? false;
  skillWorkspaceUris = React.useMemo(
    () => (showHeadCustomizationsInMainScreen ? ["file:///google/src/files/head/depot/"] : []),
    [showHeadCustomizationsInMainScreen]
  );
  var dispatch = useDispatch(),
    current = {
      agentService: agentService,
      recordError: recordError,
      skillWorkspaceUris: skillWorkspaceUris,
      hasLocalPlugins: hasLocalPlugins,
      onMutationSuccess: () => {
        dispatch(api4.util.invalidateTags(["SlashCommandSources"]));
        dispatch(commandPluginApi.util.invalidateTags(["CommandPlugin"]));
      },
    },
    ref = React.useRef(current);
  React.useEffect(() => {
    ref.current = current;
  });
  var [value] = React.useState(() => new CustomizationsStore(() => ref.current)),
    ref2 = React.useRef(false),
    [streamingDisabled, setStreamingDisabled] = React.useState(false),
    streamingEnabled = hasLocalPlugins && !!subscribeToPlugins && !streamingDisabled;
  React.useEffect(() => {
    if (hasLocalPlugins && subscribeToPlugins && !streamingDisabled) {
      ref2.current = false;
      var abort = new AbortController(),
        hasReceivedMessage = false,
        awaitingStreamMessage = false,
        disconnectedAt = null;
      consumeStreamWithRetry({
        abort: abort,
        createStream: (signal) => {
          awaitingStreamMessage = true;
          return subscribeToPlugins({
            signal: signal,
          });
        },
        onMessage: (message) => {
          var isQuickReconnect = awaitingStreamMessage;
          awaitingStreamMessage = false;
          isQuickReconnect =
            isQuickReconnect && disconnectedAt !== null && Date.now() - disconnectedAt <= 5e3;
          disconnectedAt = null;
          ref2.current = false;
          if (hasReceivedMessage) {
            resetContextProviderCaches();
          } else {
            hasReceivedMessage = true;
          }
          value.receiveStreamedPlugins(message.plugins, isQuickReconnect);
        },
        onDisconnect: () => {
          if (hasReceivedMessage) {
            disconnectedAt ??= Date.now();
          }
        },
        onError: (error) => {
          if (!ref2.current) {
            ref2.current = true;
            recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
          }
          if (connectErrorFrom(error).code === 12) {
            value.disableStreaming();
            setStreamingDisabled(true);
            return false;
          }
          value.handleStreamError();
        },
      });
      return () => {
        abort.abort();
      };
    }
  }, [value, hasLocalPlugins, subscribeToPlugins, streamingDisabled, recordError]);
  React.useEffect(() => {
    if (streamingEnabled) {
      value.refreshSkills();
    } else {
      value.refresh();
    }
  }, [value, streamingEnabled, hasLocalPlugins]);
  return (
    <CustomizationsStoreContext.Provider value={value}>
      <PluginScopeMetadataProvider provider={value.provider}>
        {children}
      </PluginScopeMetadataProvider>
    </CustomizationsStoreContext.Provider>
  );
}
export function useOptionalCustomizationsStore() {
  return React.useContext(CustomizationsStoreContext);
}
export function useCustomizationsStore() {
  var optionalCustomizationsStore = useOptionalCustomizationsStore();
  if (!optionalCustomizationsStore)
    throw Error("useCustomizationsStore must be used within a CustomizationsStoreProvider");
  return optionalCustomizationsStore;
}
export function buildMarketplaceItemRoute(catalogEntry, installedPlugin) {
  var id = getCatalogEntryId(catalogEntry),
    isSkill = isSkillCatalogEntry(catalogEntry),
    marketplace = catalogEntry.marketplace || "google3",
    skillId = stripMarketplaceItemPrefix(id, marketplace);
  return {
    to:
      installedPlugin && !isSkill
        ? "/customizations/plugins/$pluginId"
        : isSkill
          ? "/customizations/marketplaces/$marketplace/skills/$skillId"
          : "/customizations/marketplaces/$marketplace/plugins/$pluginId",
    params:
      installedPlugin && !isSkill
        ? {
            pluginId: getPluginId(installedPlugin),
          }
        : isSkill
          ? {
              marketplace: marketplace,
              skillId: skillId,
            }
          : {
              marketplace: marketplace,
              pluginId: skillId,
            },
    search: catalogEntry.marketplace
      ? {
          id: id,
          marketplace: catalogEntry.marketplace,
        }
      : {
          id: id,
        },
  };
}
function getOrCreateDeepLinkState() {
  var deepLink = window.deepLink,
    state = deepLinkStateCache.get(deepLink);
  if (!state) {
    state = {
      url: Promise.resolve()
        .then(() => deepLink.getStoredDeepLink?.() ?? null)
        .catch(() => null),
      consumers: new Set(),
    };
    deepLinkStateCache.set(deepLink, state);
  }
  return state;
}
function tryParseUrl2(urlString) {
  try {
    return new URL(urlString);
  } catch {
    return null;
  }
}
function useDeepLinkListener(consumerId, enabled, current) {
  var ref = React.useRef(current);
  React.useEffect(() => {
    ref.current = current;
  });
  React.useEffect(() => {
    if (enabled && window.deepLink) {
      let cancelled = false,
        orCreateDeepLinkState = getOrCreateDeepLinkState();
      if (!orCreateDeepLinkState.consumers.has(consumerId)) {
        orCreateDeepLinkState.url.then((result) => {
          if (!(cancelled || orCreateDeepLinkState.consumers.has(consumerId))) {
            orCreateDeepLinkState.consumers.add(consumerId);
            if (result) {
              ref.current(result);
            }
          }
        });
      }
      let unsubscribe = window.deepLink.onDeepLink((url) => {
        if (!cancelled) {
          ref.current(url);
        }
      });
      return () => {
        cancelled = true;
        unsubscribe();
      };
    }
  }, [consumerId, enabled]);
}
function useParsedDeepLinkListener(consumerId, enabled, current) {
  var ref = React.useRef(current);
  React.useEffect(() => {
    ref.current = current;
  });
  var handleDeepLink = React.useCallback((url) => {
    if ((url = tryParseUrl2(url))) return ref.current(url);
  }, []);
  useDeepLinkListener(consumerId, enabled, handleDeepLink);
}
function useDeepLinkRouteListener(
  hostname,
  pathname,
  enabled,
  onMatch,
  consumerId = `${hostname}${pathname}`
) {
  var handleUrl = React.useCallback(
    (url) => {
      if (url.hostname === hostname && url.pathname === pathname) return onMatch(url);
    },
    [hostname, pathname, onMatch]
  );
  useParsedDeepLinkListener(consumerId, enabled, handleUrl);
}
function parseCustomizationDeepLink(marketplace2) {
  if (
    !ANTIGRAVITY_PROTOCOL_REGEX.test(marketplace2.protocol) ||
    marketplace2.username ||
    marketplace2.password ||
    marketplace2.port
  )
    return null;
  a: {
    var segments = marketplace2.href.slice(marketplace2.protocol.length);
    if (segments.startsWith("//")) {
      segments = segments.slice(2).split(/[?#]/, 1)[0].split("/");
      if (segments.length > 1 && segments[segments.length - 1] === "") {
        segments.pop();
      }
      var decodedSegments = [];
      for (itemId of segments) {
        if (!itemId) {
          var itemId = null;
          break a;
        }
        try {
          decodedSegments.push(decodeURIComponent(itemId));
        } catch {
          decodedSegments.push(itemId);
        }
      }
      itemId = decodedSegments;
    } else itemId = null;
  }
  if (!itemId) return null;
  var [rootSegment, ...pathSegments] = itemId;
  switch (rootSegment.toLowerCase()) {
    case "customizations":
      if (pathSegments[0] !== "marketplaces") return null;
      if (pathSegments.length !== 4) return MARKETPLACE_ROOT_TARGET;
      let [, marketplace, itemKind, pluginId] = pathSegments;
      return marketplace !== undefined &&
        MARKETPLACE_NAME_REGEX.test(marketplace) &&
        !marketplace.includes("..") &&
        pluginId !== undefined &&
        CUSTOMIZATION_ITEM_ID_REGEX.test(pluginId) &&
        !pluginId.includes("..")
        ? itemKind === "plugins"
          ? {
              kind: "plugin",
              marketplace: marketplace,
              pluginId: pluginId,
            }
          : itemKind === "skills"
            ? {
                kind: "skill",
                marketplace: marketplace,
                skillId: pluginId,
              }
            : MARKETPLACE_ROOT_TARGET
        : MARKETPLACE_ROOT_TARGET;
    case "plugin":
    case "plugins":
      marketplace2 = marketplace2.searchParams.get("marketplace") ?? undefined;
      [itemId] = pathSegments;
      return pathSegments.length !== 1 ||
        (marketplace2 !== undefined &&
          (marketplace2 === undefined ||
            !MARKETPLACE_NAME_REGEX.test(marketplace2) ||
            marketplace2.includes(".."))) ||
        itemId === undefined ||
        !CUSTOMIZATION_ITEM_ID_REGEX.test(itemId) ||
        itemId.includes("..")
        ? MARKETPLACE_ROOT_TARGET
        : {
            kind: "catalogItem",
            ...(marketplace2 !== undefined
              ? {
                  marketplace: marketplace2,
                }
              : {}),
            itemId: itemId,
          };
    default:
      return null;
  }
}
function setContextCategoryProviders(categories, queryCategory) {
  var registry = feature5;
  categories = categories ?? [];
  registry.providers = new Map();
  for (let category of categories)
    registry.providers.set(category.trigger, {
      trigger: category.trigger,
      categoryLabel: category.label,
      categoryIconUri: category.iconUri,
      query: (query) => queryCategory(category.trigger, query),
    });
  for (let listener of registry.listeners) listener();
}
export function ExtensionContextCategoriesSync() {
  var extensionBridgeClient = useExtensionBridgeClient(),
    extensionRouter = useExtensionRouter();
  React.useEffect(() => {
    if (extensionBridgeClient && extensionRouter) {
      var queryCategory = async (trigger, query) => {
        return (
          (
            await extensionBridgeClient.queryContextCategory({
              trigger: trigger,
              query: query,
            })
          )?.items ?? []
        ).map((item) => ({
          value: item.value,
          label: item.label,
          iconUri: item.iconUri,
          uri: item.uri,
        }));
      };
      extensionRouter.rpc(serviceDesc.method.setContextCategories, async (request) => {
        setContextCategoryProviders(request?.categories ?? [], queryCategory);
        return {};
      });
      extensionBridgeClient
        .getContextCategories({})
        .then((result) => {
          setContextCategoryProviders(result?.categories ?? [], queryCategory);
        })
        .catch((error) => {
          console.error("Failed to get initial context categories:", error);
        });
    }
  }, [extensionBridgeClient, extensionRouter]);
  return null;
}
export function useFileCommentRpcHandlers() {
  var extensionRouter = useExtensionRouter(),
    dispatch = useDispatch(),
    getPanelScope = useGetPanelScope();
  React.useEffect(() => {
    if (extensionRouter) {
      extensionRouter.rpc(serviceDesc.method.addFileComment, async (selection) => {
        var fileUri = selection.fileUri,
          commentId = selection.commentId,
          comment = selection.comment;
        selection = selection.selection;
        if (!selection) throw Error("Missing selection in AddFileCommentRequest");
        var scope = getPanelScopeKey2(getPanelScope());
        if (!scope) return {};
        dispatch(
          addFileComment({
            fileUri: fileUri,
            scope: scope,
            commentId: commentId,
            comment: comment,
            selection: selection,
            initialPositioning: {
              startLine: selection.startLine + 1,
              endLine: selection.endLine,
              beforeText: "",
              afterText: "",
              textSelection: selection.content,
            },
          })
        );
        return {};
      });
      extensionRouter.rpc(serviceDesc.method.deleteFileComment, async (commentId) => {
        var fileUri = commentId.fileUri;
        commentId = commentId.commentId;
        var scope = getPanelScopeKey2(getPanelScope());
        if (!scope) return {};
        dispatch(
          deleteFileComment({
            fileUri: fileUri,
            scope: scope,
            commentId: commentId,
          })
        );
        return {};
      });
      extensionRouter.rpc(serviceDesc.method.editFileComment, async (newComment) => {
        var fileUri = newComment.fileUri,
          commentId = newComment.commentId;
        newComment = newComment.comment;
        var scope = getPanelScopeKey2(getPanelScope());
        if (!scope) return {};
        dispatch(
          editFileComment({
            fileUri: fileUri,
            scope: scope,
            commentId: commentId,
            newComment: newComment,
          })
        );
        return {};
      });
    }
  }, [extensionRouter, dispatch, getPanelScope]);
}
export function ConsoleLogsRpcHandler() {
  var extensionRouter = useExtensionRouter(),
    hostConsoleLogsEnabled = useFeatureManager().get("hostConsoleLogs") ?? false,
    context = React.useContext(DiagnosticsServiceContext);
  React.useEffect(() => {
    if (hostConsoleLogsEnabled && extensionRouter && context) {
      extensionRouter.rpc(serviceDesc.method.getConsoleLogs, async () => ({
        logs: context.getConsoleLogs(),
      }));
    }
  }, [hostConsoleLogsEnabled, extensionRouter, context]);
  return <></>;
}
export function SignOutRpcHandler() {
  var extensionRouter = useExtensionRouter(),
    authService = useToolkitServicesContext().core.authService;
  React.useEffect(() => {
    if (extensionRouter && authService) {
      extensionRouter.rpc(serviceDesc.method.signOut, async () => {
        await authService.logout();
        return {};
      });
    }
  }, [extensionRouter, authService]);
  return null;
}
export function useSshRemoteState(sshRemote) {
  var recordError = useRecordError(),
    [state, setState] = React.useState(null);
  React.useEffect(() => {
    if (sshRemote) {
      var cancelled = false;
      sshRemote.getState().then(
        (result) => {
          if (!cancelled) {
            setState(result);
          }
        },
        (error) => {
          recordError(uiErrorIds.SSH_REMOTE_STATE_FETCH_FAILED, error);
        }
      );
      return () => {
        cancelled = true;
      };
    }
  }, [sshRemote, recordError]);
  return state;
}
export function canSwitchToLocalWindow(sshRemoteFeature) {
  return sshRemoteFeature?.kind === "ssh" && !!sshRemoteFeature.openLocalWindow;
}
function isSshHostConnected(sshRemoteState, host, configFile) {
  return sshRemoteState
    ? sshRemoteState.connected
      ? sshRemoteState.connected.some(
          (item) => item.host === host && (item.configFile ?? null) === configFile
        )
      : sshRemoteState.connectedHosts.includes(host)
    : false;
}
function normalizeRecentSshHosts(hosts) {
  var normalizeEntry = (host, configFile) => {
      configFile =
        configFile === undefined || configFile === null
          ? null
          : typeof configFile === "string" && configFile
            ? configFile
            : undefined;
      return typeof host === "string" && host && configFile !== undefined
        ? [
            {
              host: host,
              configFile: configFile,
            },
          ]
        : [];
    },
    entries = hosts?.recent;
  entries = Array.isArray(entries)
    ? entries.flatMap((item) =>
        typeof item === "object" && item !== null && "host" in item
          ? normalizeEntry(item.host, "configFile" in item ? item.configFile : undefined)
          : []
      )
    : Array.from(new Set(hosts?.recentHosts)).flatMap((item) =>
        normalizeEntry(item, hosts?.recentConfigFiles?.[item])
      );
  var set = new Set();
  return entries.filter((item) => {
    item = JSON.stringify([item.host, item.configFile]);
    if (set.has(item)) return false;
    set.add(item);
    return true;
  });
}
function toSshHostTarget({ host: host, configFile: configFile }) {
  return configFile === null
    ? {
        host: host,
      }
    : {
        host: host,
        configFile: configFile,
      };
}
export function normalizeSshConfigHosts(configHosts) {
  return Array.isArray(configHosts)
    ? Array.from(
        new Set(
          configHosts.filter(
            (item) =>
              typeof item === "string" && /^\S+$/.test(item) && !INVALID_SSH_HOST_NAMES.has(item)
          )
        )
      )
    : [];
}
export function partitionSshHosts(hosts, configFile, hidden) {
  var recent = normalizeRecentSshHosts(hosts),
    set = new Set(recent.filter((item) => item.configFile === configFile).map((item) => item.host));
  hosts = normalizeSshConfigHosts(hosts?.configHosts);
  var remainingConfigHosts = hosts.filter((item) => !set.has(item));
  return {
    recent: recent,
    config: remainingConfigHosts
      .filter((item) => !hidden.has(item))
      .map((host) => ({
        host: host,
        configFile: configFile,
      })),
    hidden: remainingConfigHosts
      .filter((item) => hidden.has(item))
      .map((host) => ({
        host: host,
        configFile: configFile,
      })),
    configHostCount: hosts.length,
  };
}
function parseHiddenSshConfigHosts(raw) {
  try {
    var parsed = JSON.parse(raw);
  } catch {
    return emptyHiddenConfigHosts;
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed))
    return emptyHiddenConfigHosts;
  raw = {};
  for (let [configFile, rawHosts] of Object.entries(parsed)) {
    parsed = configFile;
    var hosts = rawHosts;
    hosts = Array.isArray(hosts) ? hosts.filter((item) => typeof item === "string") : [];
    if (hosts.length > 0) {
      raw[parsed] = hosts;
    }
  }
  return raw;
}
export function useHiddenSshConfigHosts(hidden) {
  var [hiddenByConfigFile, setHiddenByConfigFile] = usePersistentState(
      "agy.sshRemote.hiddenConfigHosts",
      (value) => JSON.stringify(value),
      parseHiddenSshConfigHosts,
      emptyHiddenConfigHosts
    ),
    hiddenHosts = hiddenByConfigFile[hidden ?? ""];
  hidden = React.useMemo(() => new Set(hiddenHosts), [hiddenHosts]);
  var setHidden = React.useCallback(
    (entry, shouldHide) => {
      var configFile = entry.configFile ?? "";
      setHiddenByConfigFile((prev) => {
        var nextHosts = (prev[configFile] ?? []).filter((item) => item !== entry.host);
        if (shouldHide) {
          nextHosts.push(entry.host);
        }
        prev = Object.entries(prev).filter(([key]) => key !== configFile);
        return Object.fromEntries(nextHosts.length > 0 ? [...prev, [configFile, nextHosts]] : prev);
      });
    },
    [setHiddenByConfigFile]
  );
  return {
    hidden: hidden,
    setHidden: setHidden,
  };
}
export function useSshRemoteHosts(sshRemote, configFile) {
  var recordError = useRecordError(),
    [reloadCount, setReloadCount] = React.useState(0),
    [recentHostsState, setRecentHostsState] = React.useState(null),
    [configHostsState, setConfigHostsState] = React.useState(null);
  React.useEffect(() => {
    var cancelled = false,
      updateRecentHosts = (result) => {
        if (!cancelled) {
          setRecentHostsState({
            recentHosts: result.recentHosts,
            recentConfigFiles: result.recentConfigFiles,
            recent: result.recent,
          });
        }
      },
      reportError = (error) => {
        recordError(uiErrorIds.SSH_REMOTE_LIST_HOSTS_FAILED, error);
      };
    sshRemote
      .listHosts({
        configFile: configFile ?? undefined,
      })
      .then((result) => {
        updateRecentHosts(result);
        if (!cancelled) {
          setConfigHostsState({
            configFile: configFile,
            configHosts: result.configHosts,
          });
        }
      })
      .catch((error) => {
        recordError(uiErrorIds.SSH_REMOTE_LIST_HOSTS_FAILED, error);
        if (!cancelled) {
          setConfigHostsState({
            configFile: configFile,
            configHosts: null,
          });
          if (configFile !== null) {
            sshRemote.listHosts().then(updateRecentHosts).catch(reportError);
          }
        }
      });
    return () => {
      cancelled = true;
    };
  }, [sshRemote, configFile, reloadCount, recordError]);
  var matchingConfigHosts =
      configHostsState !== null && configHostsState.configFile === configFile
        ? configHostsState
        : null,
    hosts = React.useMemo(
      () =>
        recentHostsState
          ? {
              ...recentHostsState,
              configHosts: matchingConfigHosts?.configHosts ?? [],
            }
          : null,
      [recentHostsState, matchingConfigHosts]
    ),
    reload = React.useCallback(() => {
      setReloadCount((count) => count + 1);
    }, []),
    status = "loading";
  if (matchingConfigHosts) {
    status = matchingConfigHosts.configHosts === null ? "failed" : "loaded";
  }
  return {
    hosts: hosts,
    status: status,
    reload: reload,
  };
}
export function useConnectSshHost(sshRemote) {
  var store = useStore(),
    dispatch = useDispatch(),
    recordError = useRecordError(),
    { logEvent: logEvent } = useLogEvent(),
    showNotification = useShowNotification();
  return React.useCallback(
    async ({ host: host, intent: intent, configFile: configFile, preloaded: preloaded }) => {
      if (store.getState().sshConnectDialog.attempt?.phase !== "connecting") {
        dispatch(
          sshConnectStarted({
            host: host,
            intent: intent,
            configFile: configFile,
          })
        );
        announceScreenReaderThrottled(`Connecting to ${host}\u2026`);
        var connectedCheckPromise = checkSshHostConnected(sshRemote, host, configFile, recordError),
          settled = false,
          failure = await connectSshRemoteHost(
            sshRemote,
            host,
            {
              intent: intent ?? undefined,
              configFile: configFile ?? undefined,
              onProgress: (progressMessage) => {
                if (!settled) {
                  announceScreenReaderThrottled(progressMessage);
                  dispatch(sshConnectProgressed(progressMessage));
                }
              },
            },
            recordError
          );
        settled = true;
        dispatch(sshConnectSettled());
        connectedCheckPromise.then((extra) => {
          if (failure || !extra) {
            extra = {
              outcome: failure
                ? failure.kind === "hub" && failure.code === "CANCELLED"
                  ? "cancelled"
                  : "error"
                : "ok",
              custom_config: String(configFile !== null),
              preloaded: String(preloaded),
            };
            if (failure)
              extra.error_code =
                failure.kind === "hub" && HUB_ERROR_CODE_REGEX.test(failure.code)
                  ? failure.code
                  : failure.kind === "hub"
                    ? "UNKNOWN_HUB_ERROR"
                    : "BRIDGE_REJECTED";
            logEvent(analyticsEvents.SSH_SESSION_CONNECT, {
              extra: extra,
            });
          }
        });
        var sshConnectDialog = store.getState().sshConnectDialog;
        if (failure) {
          var failedAttempt = {
              phase: "failed",
              host: host,
              intent: intent,
              configFile: configFile,
              failure: failure,
            },
            message =
              failure.kind === "hub" ? `${failure.code}: ${failure.message}` : failure.message;
          if (sshConnectDialog.isOpen) {
            dispatch(
              showSshConnectFailure({
                ...failedAttempt,
                intent: sshConnectDialog.intent,
              })
            );
            announceToScreenReader(`Couldn't connect to ${host}. ${message}`, "assertive");
          } else {
            showNotification({
              tag: "ssh-connect-failed",
              title: `Couldn't connect to ${host}`,
              message: message,
              primaryAction: {
                label: "Show Details",
              },
              actionCallback: () => {
                dispatch(showSshConnectFailure(failedAttempt));
              },
            });
          }
        } else if (!(
          !sshConnectDialog.isOpen ||
          (intent === null && sshConnectDialog.intent === "newProject")
        ))
          dispatch(closeSshConnectDialog());
      }
    },
    [sshRemote, store, dispatch, recordError, logEvent, showNotification]
  );
}
export function formatSshConnectProgress(attempt) {
  return attempt.progress ?? `Connecting to ${attempt.host}\u2026`;
}
async function checkSshHostConnected(sshRemote, host, configFile, recordError) {
  try {
    return isSshHostConnected(await sshRemote.getState(), host, configFile);
  } catch (error) {
    undefined;
    recordError(uiErrorIds.SSH_REMOTE_STATE_FETCH_FAILED, error);
    return false;
  }
}
async function connectSshRemoteHost(sshRemote, host, options, recordError) {
  let result;
  try {
    result = await sshRemote.connect(host, options);
  } catch (error) {
    undefined;
    recordError(uiErrorIds.SSH_REMOTE_CONNECT_REJECTED, error);
    return {
      kind: "bridge",
      message: formatErrorMessage(error),
    };
  }
  if (typeof result === "object" && result !== null && "ok" in result) {
    if (result.ok === true) return null;
    if (
      result.ok === false &&
      "code" in result &&
      typeof result.code === "string" &&
      "message" in result &&
      typeof result.message === "string"
    )
      return {
        kind: "hub",
        code: result.code,
        message: result.message,
      };
  }
  recordError(
    uiErrorIds.SSH_REMOTE_CONNECT_REJECTED,
    Error("connect() resolved to an unexpected value")
  );
  return {
    kind: "bridge",
    message: "The Hub sent an unexpected response.",
  };
}
export function SshConnectDialogHost() {
  var sshRemote = useFeatureManager().get("sshRemoteFeature");
  return sshRemote?.kind !== "local" ? null : <SshConnectDialogModal sshRemote={sshRemote} />;
}
function SshConnectDialogModal({ sshRemote: sshRemote }) {
  var dispatch = useDispatch(),
    {
      isOpen: isOpen,
      intent: intent,
      attempt: attempt,
      requestId: requestId,
    } = useSelector(selectSshConnectDialog),
    connectSshHost = useConnectSshHost(sshRemote),
    attempt2 = attempt?.phase === "connecting" || attempt?.intent === intent ? attempt : null,
    intent2 = attempt2 ? attempt2.intent : intent,
    handleClose = React.useCallback(() => {
      dispatch(closeSshConnectDialog());
    }, [dispatch]);
  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={intent2 === "newProject" ? "Open SSH Host" : "Connect to SSH Host"}
      className="max-w-md"
      innerContentClassName="px-2 py-1 -mx-2 -my-1"
      scrollToBottomOnOpen={false}
    >
      <SshConnectDialog
        sshRemote={sshRemote}
        intent={intent2}
        attempt={attempt2}
        requestId={requestId}
        onConnect={(host, configFile, preloaded) =>
          connectSshHost({
            host: host,
            intent: intent,
            configFile: configFile,
            preloaded: preloaded,
          })
        }
      />
    </Modal>
  );
}
function SshConnectDialog({
  sshRemote: sshRemote,
  intent: intent,
  attempt: attempt,
  requestId: requestId,
  onConnect: onConnect,
}) {
  var recordError = useRecordError(),
    store = useStore(),
    [configFileSelection, setConfigFileSelection] = React.useState(null),
    configFile2 =
      configFileSelection?.requestId === requestId
        ? configFileSelection.configFile
        : (attempt?.configFile ?? null),
    { hosts: hosts, status: status, reload: reload } = useSshRemoteHosts(sshRemote, configFile2),
    sshRemoteState = useSshRemoteState(sshRemote),
    [isChoosingConfigFile, setIsChoosingConfigFile] = React.useState(false),
    [hostDraft, setHostDraft] = React.useState(null),
    value = hostDraft?.requestId === requestId ? hostDraft.text : (attempt?.host ?? ""),
    id = React.useId(),
    id2 = React.useId(),
    textId = React.useId(),
    id3 = React.useId(),
    ref = React.useRef(null),
    { hidden: hidden, setHidden: setHidden } = useHiddenSshConfigHosts(configFile2),
    [hiddenHostsExpansion, setHiddenHostsExpansion] = React.useState(null),
    isHiddenHostsExpanded =
      hiddenHostsExpansion?.requestId === requestId &&
      hiddenHostsExpansion.configFile === configFile2,
    {
      recent: recent,
      config: config,
      hidden: hidden2,
      configHostCount: configHostCount,
    } = React.useMemo(
      () => partitionSshHosts(hosts, configFile2, hidden),
      [hosts, configFile2, hidden]
    ),
    trimmedHost = value.trim(),
    validationError = /\s/.test(trimmedHost) ? "A host can't contain spaces." : null,
    describedById = validationError ? id2 : id,
    isConnecting = attempt?.phase === "connecting",
    isBusy = isConnecting || isChoosingConfigFile,
    configFileName = configFile2 ? platformBasename(configFile2) : null,
    submitConnect = (host, configFile, text = host) => {
      if (!isBusy) {
        var isPreloaded =
          configFile === configFile2 && normalizeSshConfigHosts(hosts?.configHosts).includes(host);
        setHostDraft({
          requestId: requestId,
          text: text,
        });
        setConfigFileSelection({
          requestId: requestId,
          configFile: configFile,
        });
        onConnect(host, configFile, isPreloaded);
      }
    },
    handleClick = () => {
      if (trimmedHost && !validationError) {
        submitConnect(trimmedHost, configFile2, value);
      }
    },
    selectConfigFile = (requestId, configFile) => {
      setConfigFileSelection({
        requestId: requestId,
        configFile: configFile,
      });
      announceScreenReaderThrottled(
        `SSH config: ${configFile ? platformBasename(configFile) : "~/.ssh/config (default)"}`
      );
    },
    handleChoose = async () => {
      setIsChoosingConfigFile(true);
      let result;
      try {
        result = await sshRemote.chooseConfigFile?.();
      } catch (error) {
        recordError(uiErrorIds.SSH_REMOTE_CHOOSE_CONFIG_FILE_FAILED, error);
        return;
      } finally {
        setIsChoosingConfigFile(false);
      }
      let sshConnectDialog = store.getState().sshConnectDialog;
      if (
        typeof result === "object" &&
        result !== null &&
        sshConnectDialog.isOpen &&
        sshConnectDialog.requestId === requestId
      ) {
        var chosenConfigFile = "configFile" in result ? result.configFile : undefined;
        selectConfigFile(
          requestId,
          typeof chosenConfigFile === "string" && chosenConfigFile ? chosenConfigFile : null
        );
        reload();
      }
    },
    restoreFocus = (element) => {
      if (document.hasFocus() && document.activeElement === element) {
        ref.current?.focus({
          preventScroll: true,
        });
      }
    },
    forgetRecentHost = sshRemote.forgetRecentHost?.bind(sshRemote),
    actionFor = forgetRecentHost
      ? (entry) => ({
          kind: "forget",
          tooltip: "Remove from Recent",
          label: `Remove ${entry.host} from Recent`,
          icon: "close",
          onSelect: (element) => {
            (async () => {
              try {
                await forgetRecentHost(toSshHostTarget(entry));
                restoreFocus(element);
                announceToScreenReader(`Removed ${entry.host} from Recent`);
              } catch (error) {
                undefined;
                recordError(uiErrorIds.SSH_REMOTE_FORGET_RECENT_HOST_FAILED, error);
                announceToScreenReader(`Couldn't remove ${entry.host} from Recent`, "assertive");
              } finally {
                reload();
              }
            })();
          },
        })
      : undefined,
    filterQuery = trimmedHost.toLowerCase(),
    filterHosts = (entries) =>
      filterQuery
        ? entries.filter(({ host: host }) => host.toLowerCase().includes(filterQuery))
        : entries,
    filteredHiddenHosts = filterHosts(hidden2),
    hideActionFor = (shouldHide) => (entry) => ({
      kind: shouldHide ? "hide" : "unhide",
      tooltip: shouldHide ? "Hide from this list" : "Show in the list again",
      label: shouldHide
        ? `Hide ${entry.host} from this list`
        : `Show ${entry.host} in the list again`,
      icon: shouldHide ? "visibility_off" : "visibility",
      onSelect: (element) => {
        restoreFocus(element);
        setHidden(entry, shouldHide);
        if (!(shouldHide || filteredHiddenHosts.length !== 1)) {
          setHiddenHostsExpansion(null);
        }
        announceToScreenReader(shouldHide ? `Hid ${entry.host}` : `Showing ${entry.host} again`);
      },
    }),
    renderHostOptions = (
      entries,
      { icon: icon, rowFor: rowFor, actionFor: actionFor, isHidden = false }
    ) =>
      filterHosts(entries).map((item) => {
        var host = item.host,
          configFile = item.configFile,
          { subtitle: subtitle, path: path } = rowFor?.(item) ?? {};
        return (
          <SshConnectHostOption
            key={JSON.stringify([host, configFile])}
            host={host}
            icon={icon}
            configFile={configFile}
            subtitle={subtitle}
            path={path}
            isConnected={isSshHostConnected(sshRemoteState, host, configFile)}
            isHidden={isHidden}
            isBusy={isBusy}
            action={actionFor?.(item)}
            onSelect={() => {
              submitConnect(host, configFile);
            }}
          />
        );
      }),
    renderHostGroup = (label, options) =>
      options.length > 0 ? (
        <SshConnectHostGroup label={label}>{options}</SshConnectHostGroup>
      ) : null,
    showEmptyConfigMessage =
      status === "loaded" && configHostCount === 0 && (configFile2 !== null || recent.length === 0);
  return (
    <div data-testid="ssh-connect-dialog" className="flex flex-col gap-3">
      <p id={id} className="text-sm text-muted-foreground">
        Enter [user@]host[:port], or pick a host from your SSH config.
        {intent === "newProject" && " Then create the project in its window."}
      </p>
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <input
            ref={ref}
            data-autofocus="true"
            data-testid="ssh-connect-host-input"
            value={value}
            readOnly={isBusy}
            placeholder="user@host:port"
            aria-label="SSH host"
            aria-describedby={configFile2 ? `${describedById} ${textId}` : describedById}
            aria-invalid={validationError ? true : undefined}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="flex-1 min-w-0 rounded-md border border-border bg-background px-2 py-1 text-base text-foreground outline-none focus:border-foreground/40"
            onChange={(event) => {
              setHostDraft({
                requestId: requestId,
                text: event.target.value,
              });
            }}
            onKeyDown={(event) => {
              if (!(event.key !== "Enter" || event.nativeEvent.isComposing)) {
                event.preventDefault();
                handleClick();
              }
            }}
          />
          <Button
            size="md"
            variant="primary"
            data-testid="ssh-connect-button"
            disabled={!trimmedHost || validationError !== null}
            aria-disabled={isBusy || undefined}
            className="aria-disabled:opacity-50 aria-disabled:pointer-events-none"
            onClick={handleClick}
          >
            {isConnecting ? "Connecting\u2026" : "Connect"}
          </Button>
        </div>
        {validationError && (
          <p id={id2} data-testid="ssh-connect-validation" className="text-sm text-error">
            {validationError}
          </p>
        )}
        {sshRemote.chooseConfigFile && (
          <SshConfigFile
            configFile={configFile2}
            textId={textId}
            isBusy={isBusy}
            onChoose={handleChoose}
            onUseDefault={() => {
              selectConfigFile(requestId, null);
            }}
          />
        )}
      </div>
      {attempt?.phase === "connecting" && (
        <div
          data-testid="ssh-connect-progress"
          className="flex items-center gap-2 text-base text-secondary-foreground"
        >
          <LoadingSpinner size={14} className="shrink-0" />
          <span className="min-w-0 break-words">{formatSshConnectProgress(attempt)}</span>
        </div>
      )}
      {attempt?.phase === "failed" && (
        <div
          data-testid="ssh-connect-error"
          className="flex items-start gap-2 rounded-md border border-border px-3 py-2"
        >
          <SymbolIcon name="error" size={16} className="text-error shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5 min-w-0 text-base">
            <span className="text-foreground">
              {"Couldn't connect to "}
              {attempt.host}
            </span>
            <span className="text-sm text-muted-foreground break-words whitespace-pre-line">
              {attempt.failure.kind === "hub" && (
                <span className="font-mono text-foreground">
                  {attempt.failure.code}
                  {":"}{" "}
                </span>
              )}
              {attempt.failure.message}
            </span>
          </div>
        </div>
      )}
      <div className="-mx-2 flex flex-col gap-2 max-h-64 overflow-y-auto">
        {renderHostGroup(
          "Recent",
          renderHostOptions(recent, {
            icon: "history",
            rowFor: ({ configFile: configFile }) =>
              configFile
                ? {
                    subtitle: platformBasename(configFile),
                    path: configFile,
                  }
                : {
                    subtitle: configFile2 ? "~/.ssh/config" : undefined,
                  },
            actionFor: actionFor,
          })
        )}
        {renderHostGroup(
          configFileName ? `SSH Config (${configFileName})` : "SSH Config",
          renderHostOptions(config, {
            icon: "terminal",
            actionFor: hideActionFor(true),
          })
        )}
        {filteredHiddenHosts.length > 0 && (
          <div className="flex flex-col">
            <Button
              variant="ghost"
              size="xs"
              data-testid="ssh-connect-hidden-hosts-toggle"
              aria-expanded={isHiddenHostsExpanded}
              aria-controls={id3}
              paddingClassName="px-2"
              className="self-start"
              icon={
                <SymbolIcon
                  name="chevron_right"
                  size={14}
                  className={joinClassNames(
                    "transition-transform",
                    isHiddenHostsExpanded && "rotate-90"
                  )}
                />
              }
              onClick={() => {
                setHiddenHostsExpansion(
                  isHiddenHostsExpanded
                    ? null
                    : {
                        requestId: requestId,
                        configFile: configFile2,
                      }
                );
              }}
            >
              {filteredHiddenHosts.length === 1
                ? "1 hidden host"
                : `${filteredHiddenHosts.length} hidden hosts`}
            </Button>
            <div
              id={id3}
              role="group"
              aria-label="Hidden hosts"
              hidden={!isHiddenHostsExpanded}
              className="flex flex-col"
            >
              {isHiddenHostsExpanded &&
                renderHostOptions(hidden2, {
                  icon: "terminal",
                  actionFor: hideActionFor(false),
                  isHidden: true,
                })}
            </div>
          </div>
        )}
        {status === "loading" && (
          <div className="flex items-center gap-2 px-2 text-sm text-muted-foreground">
            <LoadingSpinner size={12} className="shrink-0" />
            {"Loading hosts\u2026"}
          </div>
        )}
        {status === "failed" && (
          <p className="px-2 text-sm text-muted-foreground">
            {"Couldn't load your SSH hosts. You can still type one."}
          </p>
        )}
        {showEmptyConfigMessage && (
          <p className="px-2 text-sm text-muted-foreground">
            {"No hosts in "}
            {configFileName ?? "~/.ssh/config"}
            {" yet. Type one above."}
          </p>
        )}
      </div>
    </div>
  );
}
function SshConfigFile({
  configFile: configFile,
  textId: textId,
  isBusy: isBusy,
  onChoose: onChoose,
  onUseDefault: onUseDefault,
}) {
  var id = React.useId(),
    ref = React.useRef(null);
  return (
    <div
      role="group"
      aria-labelledby={textId}
      data-testid="ssh-config-file"
      className="flex items-center gap-1 min-w-0 text-sm text-muted-foreground"
    >
      <span id={textId} className="flex items-center gap-1 min-w-0 pr-1">
        <span className="shrink-0">{"SSH config: "}</span>
        <span
          data-testid="ssh-config-file-name"
          tabIndex={configFile ? 0 : undefined}
          data-tooltip-id={id}
          className="min-w-0 truncate text-foreground"
        >
          {configFile ? platformBasename(configFile) : "~/.ssh/config (default)"}
        </span>
      </span>
      <Button
        ref={ref}
        size="xs"
        variant="ghost"
        className={joinClassNames(
          "shrink-0",
          "aria-disabled:opacity-50 aria-disabled:pointer-events-none"
        )}
        data-testid="ssh-config-file-choose"
        aria-disabled={isBusy || undefined}
        onClick={() => {
          if (!isBusy) {
            onChoose();
          }
        }}
      >
        {"Choose File\u2026"}
      </Button>
      {configFile && (
        <Button
          size="xs"
          variant="ghost"
          className={joinClassNames(
            "shrink-0",
            "aria-disabled:opacity-50 aria-disabled:pointer-events-none"
          )}
          data-testid="ssh-config-file-use-default"
          aria-disabled={isBusy || undefined}
          onClick={() => {
            if (!isBusy) {
              if (document.hasFocus()) {
                ref.current?.focus();
              }
              onUseDefault();
            }
          }}
        >
          Use Default
        </Button>
      )}
      {configFile && <CompactTooltipBaseUi id={id} content={configFile} place="bottom-start" />}
    </div>
  );
}
function SshConnectHostGroup({ label: label, children: children }) {
  var id = React.useId();
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col">
      <div
        id={id}
        data-testid="ssh-connect-host-group-label"
        className="px-2 pb-1 text-sm font-medium text-muted-foreground"
      >
        {label}
      </div>
      {children}
    </div>
  );
}
function SshConnectHostOption({
  host: host,
  icon: icon,
  configFile: configFile,
  subtitle: subtitle,
  path: path,
  isConnected: isConnected,
  isHidden: isHidden,
  isBusy: isBusy,
  action: action,
  onSelect: onSelect,
}) {
  configFile = {
    ["data-ssh-host"]: host,
    ["data-ssh-config-file"]: configFile ?? undefined,
  };
  return (
    <div className="group relative flex items-center rounded-md hover:bg-secondary has-[:focus-visible]:bg-secondary">
      {React.createElement(
        Button,
        {
          variant: "custom",
          size: "sm",
          "data-testid": "ssh-connect-host-option",
          ...configFile,
          ["data-ssh-connected"]: isConnected || undefined,
          ["data-ssh-host-hidden"]: isHidden || undefined,
          "aria-disabled": isBusy || undefined,
          tooltip: path,
          paddingClassName: "px-2",
          className: joinClassNames(
            "w-full justify-start",
            isHidden ? "text-muted-foreground" : "text-foreground",
            subtitle && "!h-auto min-h-7 py-1",
            "aria-disabled:opacity-50 aria-disabled:pointer-events-none"
          ),
          icon: (
            <SymbolIcon
              name={icon}
              size={16}
              className="text-secondary-foreground"
              data-testid="ssh-connect-host-option-icon"
            />
          ),
          onClick: (event) => {
            if (event.detail <= 1) {
              onSelect();
            }
          },
        },
        <span className="flex flex-col flex-1 min-w-0 text-left">
          <span className="truncate">{host}</span>
          {subtitle && <span className="truncate text-sm text-muted-foreground">{subtitle}</span>}
        </span>,
        isConnected && (
          <span
            className={joinClassNames(
              "shrink-0 text-sm text-muted-foreground",
              action &&
                "opacity-0 can-hover:opacity-100 group-hover:opacity-0 group-has-[:focus-visible]:opacity-0"
            )}
          >
            Connected
          </span>
        )
      )}
      {action && (
        <span
          className={joinClassNames(
            "pointer-events-none absolute inset-y-0 right-1 flex items-center",
            "can-hover:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-has-[:focus-visible]:opacity-100 has-[:focus-visible]:opacity-100"
          )}
        >
          {React.createElement(
            Button,
            {
              variant: "custom",
              size: "icon",
              "data-testid": "ssh-connect-host-action",
              ...configFile,
              ["data-ssh-host-action"]: action.kind,
              "aria-label": action.label,
              tooltip: action.tooltip,
              "aria-disabled": isBusy || undefined,
              className: joinClassNames(
                "text-muted-foreground hover:text-foreground hover:bg-border/50 focus-visible:text-foreground focus-visible:bg-border/50",
                isBusy
                  ? "pointer-events-auto"
                  : "pointer-events-auto can-hover:pointer-events-none group-hover:pointer-events-auto group-has-[:focus-visible]:pointer-events-auto",
                "aria-disabled:opacity-50 aria-disabled:pointer-events-none"
              ),
              onClick: (event) => {
                if (!isBusy && event.detail <= 1) action.onSelect(event.currentTarget);
              },
            },
            <SymbolIcon name={action.icon} size={14} />
          )}
        </span>
      )}
    </div>
  );
}
export function SshHostLabel({ sshRemote: sshRemote }) {
  return (sshRemote = useSshRemoteState(sshRemote)?.currentHost) ? (
    <span
      data-testid="ssh-host-label"
      className="flex min-w-0 items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-sm font-medium text-muted-foreground"
    >
      <SymbolIcon name="terminal" size={14} className="shrink-0" />
      <span className="truncate">{`SSH: ${sshRemote}`}</span>
    </span>
  ) : null;
}
export function SshSignInSubtitle({ sshRemote: sshRemote }) {
  return (sshRemote = useSshRemoteState(sshRemote)?.currentHost) ? (
    <span data-testid="ssh-sign-in-subtitle">{`You're signing in on ${sshRemote}. Your sign-in stays on that machine.`}</span>
  ) : null;
}
export function SshHostConnectedNotice() {
  var sshRemoteFeature = useFeatureManager().get("sshRemoteFeature"),
    { storageService: storageService } = useToolkitServicesContext().core,
    [noticeShown, setNoticeShown] = React.useState(
      () => storageService.get("agy.sshRemote.hostNoticeShown") === "true"
    ),
    currentHost = useSshRemoteState(
      sshRemoteFeature?.kind !== "ssh" || noticeShown ? null : sshRemoteFeature
    )?.currentHost,
    showNotification = useShowNotification();
  React.useEffect(() => {
    if (currentHost && !noticeShown) {
      storageService.store("agy.sshRemote.hostNoticeShown", "true");
      setNoticeShown(true);
      showNotification({
        tag: "ssh-host-connected",
        title: `Connected to ${currentHost}`,
        message: `This window's agents, files, and terminals are on ${currentHost}.`,
        autoDismissMs: 12e3,
      });
    }
  }, [currentHost, noticeShown, storageService, showNotification]);
  return null;
}
function generateScratchProjectName(existingNames) {
  existingNames = existingNames.map((item) => item.trim().toLowerCase().replace(/\s+/g, "-"));
  var baseName = "",
    candidate = 0;
  do {
    baseName = `${SCRATCH_NAME_ADJECTIVES[Math.floor(Math.random() * SCRATCH_NAME_ADJECTIVES.length)]}-${SCRATCH_NAME_SCIENTISTS[Math.floor(Math.random() * SCRATCH_NAME_SCIENTISTS.length)]}`;
    candidate++;
  } while (existingNames.includes(baseName) && candidate < 5);
  candidate = baseName;
  if (existingNames.includes(candidate)) {
    let suffix = 2,
      attempts = 0;
    do {
      candidate = `${baseName}-${suffix}`;
      suffix++;
      attempts++;
    } while (existingNames.includes(candidate) && attempts < 1e3);
  }
  return candidate;
}
export function createProjectProto(name, id, resources, isWorkspaceOnly) {
  return create(ProjectSchema, {
    id: id,
    name: name,
    projectResources: {
      resources: resources,
    },
    isWorkspaceOnly: isWorkspaceOnly,
    settings: {
      fileAccessPolicy: codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED,
      internetPolicy: codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED,
      sandboxMode: undefined,
      autoExecutionPolicy: codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED,
    },
  });
}
export function useStartCloudProject({ returnProject = false } = {}) {
  var dispatch = useDispatch();
  return React.useCallback(() => {
    dispatch(reset());
    dispatch(setBackend(2));
    dispatch(setStep("folderSelection"));
    if (returnProject) {
      dispatch(setReturnProject(true));
    }
    dispatch(setIsOpen(true));
  }, [dispatch, returnProject]);
}
export function deriveDefaultProjectName(folders) {
  var nonGoogle3Folders = folders.filter((item) => item.resource.type !== 2);
  return nonGoogle3Folders.length > 0
    ? nonGoogle3Folders.map((item) => getProjectResourceLabel(item.resource)).join("+")
    : folders.length === 1 && folders[0].resource.type === 2
      ? "Google3"
      : null;
}
export function findDuplicateProject(projects, folders, iconName) {
  if (projects && folders && folders.length !== 0)
    for (let project of projects) {
      let projectResources = (project.project.projectResources?.resources ?? []).map(
        toProjectResource
      );
      if (
        projectResources.length === folders.length &&
        folders.every((item) =>
          projectResources.some((item2) => {
            var resource = item.resource;
            if (resource.type === 4 && item2.type === 4) {
              resource =
                resource.providerType === item2.providerType &&
                resource.resourceId === item2.resourceId;
            } else {
              if ("uri" in resource && "uri" in item2) {
                item2 = item2.uri;
                resource = normalizeUriKey(resource.uri) === normalizeUriKey(item2);
              } else {
                resource =
                  "uri" in resource !== "uri" in item2 ? false : resource.type === item2.type;
              }
            }
            return resource;
          })
        )
      ) {
        projects = folders.some((item) => item.resource.type === 2);
        return {
          project: project,
          messagePrefix: projects ? "A similar" : "A",
          messageSuffix: projects
            ? "exists"
            : folders.length === 1
              ? "with the same folder exists"
              : "with the same folders exists",
          iconName: iconName,
        };
      }
    }
}
export function useDuplicateProject(folders) {
  var featureManager = useFeatureManager(),
    projectManagementService = useProjectManagementService(),
    observableState = useObservableState(projectManagementService.projectsStateProvider),
    iconName = featureManager?.get("projectWizardDuplicateIcon") ?? "info";
  return React.useMemo(
    () => findDuplicateProject(observableState, folders, iconName),
    [observableState, folders, iconName]
  );
}
function useNewProjectEntrypoint() {
  var projectsCustomizations = useFeatureManager().get("projectsCustomizations"),
    handleStartExistingFlow = useOpenExistingProjectFlow(),
    handleStartScratchFlow = useStartScratchProjectFlow(),
    handleStartQuickCitcSelection = useOpenQuickCitcFlow(),
    handleStartOsFolderPicker = useStartOsFolderPicker();
  return React.useCallback(() => {
    var entrypoint = projectsCustomizations
      ?.sidebarDropdownEntrypoints?.({
        handleStartExistingFlow: handleStartExistingFlow,
        handleStartScratchFlow: handleStartScratchFlow,
        handleStartQuickCitcSelection: handleStartQuickCitcSelection,
        handleStartOsFolderPicker: handleStartOsFolderPicker,
      })
      .find((item) => item.type === "NEW_PROJECT" && !item.disabled);
    if (entrypoint) entrypoint.onClick();
    else handleStartOsFolderPicker();
  }, [
    projectsCustomizations,
    handleStartExistingFlow,
    handleStartScratchFlow,
    handleStartQuickCitcSelection,
    handleStartOsFolderPicker,
  ]);
}
export function SshNewProjectIntentHandler() {
  var sshRemote = useFeatureManager().get("sshRemoteFeature");
  return sshRemote?.kind !== "ssh" ? null : <SshNewProjectIntentListener sshRemote={sshRemote} />;
}
function SshNewProjectIntentListener({ sshRemote: sshRemote }) {
  var isOnboardingComplete = useIsOnboardingComplete(),
    isSignedIn = useSelector(selectCurrentAuthState)?.state === "signedIn",
    isReady = isOnboardingComplete && isSignedIn,
    newProjectEntrypoint = useNewProjectEntrypoint(),
    store = useStore(),
    { activeFolderPicker: activeFolderPicker } = useInteractiveFolderPicker(),
    latestRef4 = useLatestRef4(() => {
      if (!(activeFolderPicker || store.getState().newProject.isOpen)) {
        newProjectEntrypoint();
      }
    });
  React.useEffect(() => {
    if (isReady)
      return sshRemote.onIntent((intent) => {
        if (intent === "newProject") {
          latestRef4.current();
        }
      });
  }, [sshRemote, latestRef4, isReady]);
  return null;
}
export function getEnabledLocalSshFeature(featureManager) {
  var sshRemoteFeature = featureManager.get("sshRemoteFeature");
  featureManager = featureManager.get("sshRemoteEntryPoints")?.enabled ?? true;
  return sshRemoteFeature?.kind === "local" && featureManager ? sshRemoteFeature : null;
}
export function SshRemoteCommandHandlers() {
  var featureManager = useFeatureManager(),
    sshRemoteFeature = featureManager.get("sshRemoteFeature");
  featureManager = getEnabledLocalSshFeature(featureManager) !== null;
  var dispatch = useDispatch(),
    recordError = useRecordError(),
    handleConnectToHost = React.useCallback(() => {
      dispatch(openSshConnectDialog(null));
    }, [dispatch]),
    handleStopServer = React.useCallback(() => {
      if (sshRemoteFeature?.kind === "ssh") {
        sshRemoteFeature.stopServer().catch((error) => {
          recordError(uiErrorIds.SSH_REMOTE_STOP_SERVER_FAILED, error);
        });
      }
    }, [sshRemoteFeature, recordError]),
    handleSwitchToThisComputer = React.useCallback(() => {
      if (canSwitchToLocalWindow(sshRemoteFeature)) {
        sshRemoteFeature.openLocalWindow().catch((error) => {
          recordError(uiErrorIds.SSH_REMOTE_OPEN_LOCAL_WINDOW_FAILED, error);
        });
      }
    }, [sshRemoteFeature, recordError]);
  useCommandHandler(featureManager ? "sshRemote.connectToHost" : undefined, handleConnectToHost);
  useCommandHandler(
    sshRemoteFeature?.kind === "ssh" ? "sshRemote.stopServer" : undefined,
    handleStopServer
  );
  useCommandHandler(
    canSwitchToLocalWindow(sshRemoteFeature) ? "sshRemote.switchToThisComputer" : undefined,
    handleSwitchToThisComputer
  );
  return null;
}
export async function listTerminalProcesses(
  backend,
  conversationId,
  projectId,
  workspaceUri,
  heldProcess
) {
  let listTerminals = backend.ctx.listTerminals;
  if (!listTerminals) throw Error("listTerminals RPC is unavailable on the AgentServiceContext");
  return (
    (
      await listTerminals({
        conversationId: conversationId,
        projectId: projectId,
        workspaceUri: workspaceUri,
      })
    ).terminals?.map(
      (terminal) =>
        heldProcess?.(terminal.terminalId) ??
        new LSTerminalProcess(
          backend.ctx,
          terminal.terminalId,
          terminal.pid,
          terminal.title || "bash",
          terminal.conversationId || conversationId,
          terminal.projectId || projectId,
          terminal.cwd,
          (errorId, error, options) => backend.recordError?.(errorId, error, options),
          terminal.splitGroupId || undefined,
          terminal.workspaceUri || undefined,
          timestampToMillis(terminal.createdAt)
        )
    ) ?? []
  );
}
export async function createTerminalProcess(backend, params) {
  let createTerminal = backend.ctx.createTerminal;
  if (!createTerminal) throw Error("createTerminal RPC is unavailable on the AgentServiceContext");
  try {
    let terminal = await createTerminal({
      workspaceUri: params.workspaceUri,
      conversationId: params.conversationId,
      projectId: params.projectId,
      splitFromTerminalId: params.splitFromTerminalId,
    });
    if (!terminal.terminal) throw Error("LS returned empty terminal info");
    return new LSTerminalProcess(
      backend.ctx,
      terminal.terminal.terminalId,
      terminal.terminal.pid,
      terminal.terminal.title,
      terminal.terminal.conversationId || params.conversationId,
      terminal.terminal.projectId || params.projectId,
      terminal.terminal.cwd,
      (errorId, err, options) => backend.recordError?.(errorId, err, options),
      terminal.terminal.splitGroupId || undefined,
      terminal.terminal.workspaceUri || undefined,
      timestampToMillis(terminal.terminal.createdAt)
    );
  } catch (error) {
    undefined;
    console.error("Failed to create terminal via LS:", error);
    throw error;
  }
}
function getConnectErrorCode(error) {
  if (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "ConnectError"
  )
    return "code" in error ? error.code : undefined;
}
function concatUint8Arrays2(pendingInput, pendingInputByteLength) {
  if (pendingInput.length === 1) return pendingInput[0];
  pendingInputByteLength = new Uint8Array(pendingInputByteLength);
  var offset = 0;
  for (let chunk of pendingInput) {
    pendingInputByteLength.set(chunk, offset);
    offset += chunk.length;
  }
  return pendingInputByteLength;
}
async function streamTerminalOutputLoop(terminalProcess) {
  let streamTerminalOutput = terminalProcess.ctx.streamTerminalOutput;
  if (!streamTerminalOutput)
    throw Error(
      `[LSTerminalProcess] streamTerminalOutput RPC unavailable for ${terminalProcess.terminalId}`
    );
  let retryCount = 0,
    isReconnecting = false;
  for (; !terminalProcess.isDisposed && !terminalProcess.abortController.signal.aborted;)
    try {
      let stream = streamTerminalOutput(
        {
          terminalId: terminalProcess.terminalId,
        },
        {
          signal: terminalProcess.abortController.signal,
        }
      );
      if (isReconnecting && typeof window !== "undefined") {
        setTimeout(() => window.dispatchEvent(new Event("resize")), 100);
      }
      let clearOnOutput = isReconnecting;
      terminalProcess.decoder = new TextDecoder("utf-8", {
        fatal: false,
      });
      for await (let message of stream) {
        if (terminalProcess.isDisposed) break;
        retryCount = 0;
        isReconnecting = false;
        switch (message.event.case) {
          case "output":
            let delta = terminalProcess.decoder.decode(message.event.value, {
              stream: true,
            });
            if (clearOnOutput) {
              clearOnOutput = false;
              terminalProcess.onDataEmitter.fire("\u001b[2J\u001b[3J\u001b[H");
              terminalProcess.snapshot = "";
              terminalProcess.delta = "";
            }
            terminalProcess.delta += delta;
            if (terminalProcess.delta.length > 2097152)
              terminalProcess.delta = terminalProcess.delta.slice(
                terminalProcess.delta.length - 2097152
              );
            if (message.isScrollback) terminalProcess.onReplayEmitter.fire(delta);
            else terminalProcess.onDataEmitter.fire(delta);
            break;
          case "title":
            if (message.event.value !== terminalProcess.titleVal) {
              terminalProcess.titleVal = message.event.value;
              terminalProcess.onTitleChangedEmitter.fire(message.event.value);
            }
            break;
          case "cwd":
            if (message.event.value !== terminalProcess.cwdVal) {
              terminalProcess.cwdVal = message.event.value;
              terminalProcess.onCwdChangedEmitter.fire(message.event.value);
            }
            break;
          case "exitCode":
            let value = message.event.value;
            if (value === 0)
              terminalProcess.onDataEmitter.fire(
                `\r\n${`\x1b[2m${`Process exited with code ${value}.`}\x1b[0m`}\r\n`
              );
            else
              terminalProcess.onDataEmitter.fire(
                `\r\n${`\x1b[31m${`Process exited with code ${value}.`}\x1b[0m`}\r\n`
              );
            terminalProcess.exitCode = value;
            terminalProcess.onExitEmitter.fire(value);
            terminalProcess.dispose();
            return;
        }
      }
    } catch (error) {
      if (terminalProcess.isDisposed || (error instanceof Error && error.name === "AbortError"))
        break;
      if (getConnectErrorCode(error) === 9) {
        terminalProcess.onDataEmitter.fire(
          "\r\n\u001b[33mThis chat's environment is paused. Open a new terminal to resume it.\u001b[0m\r\n"
        );
        terminalProcess.vmStopped = true;
        terminalProcess.onVmStoppedEmitter.fire();
        terminalProcess.dispose();
        break;
      }
      if (retryCount >= 10) {
        terminalProcess.onDataEmitter.fire(
          "\r\n\u001b[33mConnection lost. Reload to reconnect.\u001b[0m\r\n"
        );
        terminalProcess.dispose();
        break;
      }
      if (!isReconnecting) {
        terminalProcess.recordError?.(uiErrorIds.TERMINAL_STREAM_LOST, error, {
          suppressConsoleError: true,
        });
      }
      console.warn(
        `[LSTerminalProcess] Output stream lost for ${terminalProcess.terminalId}, retrying...`,
        error
      );
      terminalProcess.onDataEmitter.fire(
        "\r\n\u001b[33m\u001b[1mConnection lost. Reconnecting...\u001b[0m\u001b[0m\r\n"
      );
      isReconnecting = true;
      if (!terminalProcess.isDisposed && !terminalProcess.abortController.signal.aborted) {
        let backoffMs = Math.min(1e3 * 2 ** retryCount, 3e4);
        await new Promise((resolve) => {
          setTimeout(resolve, backoffMs);
        });
        retryCount++;
      }
    }
}
function drainTerminalInput(terminalProcess) {
  if (terminalProcess.isDisposed || terminalProcess.pendingInputByteLength === 0)
    return Promise.resolve();
  var sendTerminalInput = terminalProcess.ctx.sendTerminalInput;
  if (!sendTerminalInput) {
    terminalProcess.recordError?.(
      uiErrorIds.TERMINAL_INPUT_FAILED,
      Error("sendTerminalInput RPC unavailable")
    );
    return Promise.resolve();
  }
  clearInputResendTimer(terminalProcess);
  var inputStreamId = terminalProcess.inputStreamId,
    ackedOffset = terminalProcess.ackedOffset,
    value = concatUint8Arrays2(
      terminalProcess.pendingInput,
      terminalProcess.pendingInputByteLength
    ),
    startTime = performance.now();
  return sendTerminalInput({
    terminalId: terminalProcess.terminalId,
    inputStreamId: inputStreamId,
    inputOffset: BigInt(ackedOffset),
    action: {
      case: "input",
      value: value,
    },
  })
    .then((ackedOffset) => {
      if (!terminalProcess.isStale(inputStreamId)) {
        terminalProcess.onInputLatencyEmitter.fire(performance.now() - startTime);
        terminalProcess.failedSends = 0;
        ackedOffset = Number(ackedOffset.ackedOffset);
        if (Number.isFinite(ackedOffset) && !(ackedOffset <= terminalProcess.ackedOffset)) {
          for (
            var pendingInputByteLength = ackedOffset - terminalProcess.ackedOffset;
            pendingInputByteLength > 0 && terminalProcess.pendingInput.length > 0;
          ) {
            let chunk = terminalProcess.pendingInput[0];
            if (chunk.length <= pendingInputByteLength) {
              terminalProcess.pendingInput.shift();
              terminalProcess.pendingInputByteLength -= chunk.length;
              pendingInputByteLength -= chunk.length;
            } else {
              terminalProcess.pendingInput[0] = chunk.subarray(pendingInputByteLength);
              terminalProcess.pendingInputByteLength -= pendingInputByteLength;
              pendingInputByteLength = 0;
            }
          }
          terminalProcess.ackedOffset = ackedOffset;
        }
        scheduleInputResendTimer(terminalProcess);
      }
    })
    .catch((error) => {
      var shouldHandleError;
      if ((shouldHandleError = !terminalProcess.isStale(inputStreamId))) {
        shouldHandleError = getConnectErrorCode(error);
        shouldHandleError = !(shouldHandleError === 5 || shouldHandleError === 9);
      }
      if (shouldHandleError) {
        terminalProcess.recordError?.(uiErrorIds.TERMINAL_INPUT_FAILED, error);
        terminalProcess.failedSends++;
        if (terminalProcess.failedSends >= 8 || terminalProcess.pendingInputByteLength > 65536) {
          terminalProcess.recordError?.(
            uiErrorIds.TERMINAL_INPUT_DROPPED,
            Error(
              `Dropped ${terminalProcess.pendingInputByteLength} bytes of terminal input after ${terminalProcess.failedSends} failed sends`
            )
          );
          clearInputResendTimer(terminalProcess);
          terminalProcess.pendingInput.length = 0;
          terminalProcess.pendingInputByteLength = 0;
          terminalProcess.ackedOffset = 0;
          terminalProcess.inputStreamId = generateUuid();
          terminalProcess.failedSends = 0;
          terminalProcess.onDataEmitter.fire(
            "\r\n\u001b[33mInput could not be delivered and was dropped.\u001b[0m\r\n"
          );
        } else {
          scheduleInputResendTimer(terminalProcess);
        }
      }
    });
}
function clearInputResendTimer(terminalProcess) {
  if (terminalProcess.resendTimer !== undefined) {
    clearTimeout(terminalProcess.resendTimer);
    terminalProcess.resendTimer = undefined;
  }
}
function scheduleInputResendTimer(terminalProcess) {
  if (terminalProcess.pendingInputByteLength === 0) {
    clearInputResendTimer(terminalProcess);
  } else {
    if (terminalProcess.resendTimer === undefined) {
      terminalProcess.resendTimer = setTimeout(() => {
        terminalProcess.resendTimer = undefined;
        drainTerminalInput(terminalProcess);
      }, 250);
    }
  }
}
export function useLsTerminalBackend() {
  var agentServiceContext = useAgentServiceContext();
  return React.useMemo(() => new LSTerminalBackend(agentServiceContext), [agentServiceContext]);
}
export function useOptionalLsTerminalBackend() {
  var context = React.useContext(AgentServiceContext);
  return React.useMemo(() => (context ? new LSTerminalBackend(context) : undefined), [context]);
}
export function DiffStats({ stats: stats, testId: testId, className: className }) {
  return !stats || (stats.additions === 0 && stats.deletions === 0) ? null : (
    <span
      data-testid={testId}
      role="img"
      aria-label={`${stats.additions} lines added, ${stats.deletions} lines removed`}
      className={joinClassNames(
        "inline-flex items-center gap-1 tabular-nums whitespace-nowrap",
        className
      )}
    >
      <span aria-hidden="true" className="text-green-500">
        +{stats.additions}
      </span>
      <span aria-hidden="true" className="text-red-500">
        -{stats.deletions}
      </span>
    </span>
  );
}
function parseCommitModalInput(input) {
  try {
    let { autoGenerate: autoGenerate } = JSON.parse(input);
    return {
      autoGenerate: autoGenerate === true,
    };
  } catch {
    return {
      autoGenerate: false,
    };
  }
}
export function parseGitCommitModalResolution(result) {
  try {
    let parsed = JSON.parse(result);
    if (
      typeof parsed?.message === "string" &&
      typeof parsed?.includeUnstaged === "boolean" &&
      Array.isArray(parsed?.unstagedUris) &&
      parsed.unstagedUris.every((unstagedUri) => typeof unstagedUri === "string")
    )
      return parsed;
  } catch (error) {
    throw Error(`Failed to parse GitCommitModalResolution: ${error}`);
  }
  throw Error("Invalid GitCommitModalResolution payload");
}
export function createForkTrajectorySlices(startIndex) {
  var initialGeneratorMetadatasSlice = create(jetskiCortexPb.SliceSchema, {
    startIndex: 0,
    endIndexExclusive: 0,
  });
  return {
    initialStepsSlice: create(jetskiCortexPb.SliceSchema, {
      startIndex: startIndex,
    }),
    initialGeneratorMetadatasSlice: initialGeneratorMetadatasSlice,
    initialExecutorMetadatasSlice: initialGeneratorMetadatasSlice,
  };
}
function useCleanupEphemeralFork() {
  var agentServiceContext = useAgentServiceContext(),
    dispatch = useDispatch();
  return {
    cleanup: React.useCallback(
      async (queryCacheKey) => {
        dispatch(unregisterEphemeralFork(queryCacheKey));
        dispatch(
          api5.internalActions.removeQueryResult({
            queryCacheKey: queryCacheKey,
          })
        );
        await agentServiceContext.deleteCascadeTrajectory(queryCacheKey);
      },
      [agentServiceContext, dispatch]
    ),
  };
}
export function useStartEphemeralFork(options) {
  var parentConversationId = options.parentConversationId,
    trajectoryType = options.trajectoryType,
    agentServiceContext = useAgentServiceContext(),
    dispatch = useDispatch(),
    store = useStore();
  return {
    start: React.useCallback(
      (promise) => {
        if (!parentConversationId) throw Error("Parent conversation ID is required to fork.");
        var initialItems = promise.initialItems,
          initialMedia = promise.initialMedia,
          cascadeConfig = promise.cascadeConfig,
          agentScriptItem = promise.agentScriptItem,
          customAgentSpec = promise.customAgentSpec,
          trajectorySource = promise.trajectorySource,
          parentTrajectoryLength = promise.parentTrajectoryLength,
          question = promise.question,
          startTimestamp = promise.startTimestamp,
          onCascadeCreated = promise.onCascadeCreated,
          onCascadeCreateFailed = promise.onCascadeCreateFailed,
          conversationId = generateUuid2(),
          abortController = new AbortController(),
          signal = abortController.signal,
          deleteOnCancel = false;
        dispatch(
          registerStartingConversation({
            conversationId: conversationId,
          })
        );
        dispatch(
          registerEphemeralFork({
            cascadeId: conversationId,
            parentTrajectoryLength: parentTrajectoryLength,
            parentConversationId: parentConversationId,
            question: question,
            startTimestamp: startTimestamp,
          })
        );
        var checkCancelled = () => {
            var state = store.getState();
            if (isStartingConvoFailedOrCancelled(state, conversationId)) {
              if (selectDeleteOnCancel(state, conversationId)) {
                deleteOnCancel = true;
              }
              if (!signal.aborted) {
                abortController.abort();
              }
            }
          },
          unsubscribe = store.subscribe(checkCancelled),
          cleanupAbortedCascade = (shouldDelete) => {
            (async () => {
              try {
                await agentServiceContext.cancelCascadeInvocation?.({
                  cascadeId: conversationId,
                });
              } catch {}
              if (shouldDelete)
                try {
                  await agentServiceContext.deleteCascadeTrajectory?.(conversationId);
                } catch {}
            })();
          };
        promise = (async () => {
          let convoStartTime = performance.now();
          try {
            let startCascadePromise = agentServiceContext.startCascade({
              cascadeId: conversationId,
              trajectoryType: trajectoryType,
              source: trajectorySource ?? cortexPb.CortexTrajectorySource.CASCADE_CLIENT,
              baseTrajectoryIdentifier: create(jetskiCortexPb.BaseTrajectoryIdentifierSchema, {
                identifier: {
                  case: "cascadeId",
                  value: parentConversationId,
                },
              }),
              agentScriptItem: agentScriptItem,
              signal: signal,
            });
            startCascadePromise.then(
              () => {
                if (signal.aborted) {
                  onCascadeCreated?.();
                  cleanupAbortedCascade(true);
                }
              },
              () => {
                if (signal.aborted) {
                  onCascadeCreateFailed?.();
                }
              }
            );
            await raceWithAbortSignal(startCascadePromise, signal);
          } catch (error) {
            checkCancelled();
            unsubscribe();
            dispatch(unregisterEphemeralFork(conversationId));
            if (signal.aborted) {
              cleanupAbortedCascade(true);
              throw new EphemeralForkAbortedError(conversationId, deleteOnCancel);
            }
            dispatch(
              failStartingConversation({
                conversationId: conversationId,
              })
            );
            throw error;
          }
          onCascadeCreated?.();
          checkCancelled();
          if (signal.aborted) {
            cleanupAbortedCascade(deleteOnCancel);
            throw new EphemeralForkAbortedError(conversationId, deleteOnCancel);
          }
          dispatch(
            markStartingConversationSendingInitial({
              conversationId: conversationId,
            })
          );
          let convoEndTime = performance.now(),
            sendStartTime = performance.now();
          try {
            await raceWithAbortSignal(
              agentServiceContext.sendUserCascadeMessage({
                cascadeId: conversationId,
                items: initialItems,
                media: initialMedia,
                cascadeConfig: cascadeConfig,
                customAgentSpec: customAgentSpec,
                signal: signal,
              }),
              signal
            );
          } catch (error) {
            checkCancelled();
            if (signal.aborted) {
              cleanupAbortedCascade(deleteOnCancel);
              throw new EphemeralForkAbortedError(conversationId, deleteOnCancel);
            }
            dispatch(
              failStartingConversation({
                conversationId: conversationId,
              })
            );
            throw error;
          }
          checkCancelled();
          if (signal.aborted) {
            cleanupAbortedCascade(deleteOnCancel);
            throw new EphemeralForkAbortedError(conversationId, deleteOnCancel);
          }
          return {
            convoStartTime: convoStartTime,
            convoEndTime: convoEndTime,
            sendStartTime: sendStartTime,
          };
        })().finally(() => {
          unsubscribe();
          dispatch(
            unregisterStartingConversation({
              conversationId: conversationId,
            })
          );
        });
        return {
          cascadeId: conversationId,
          promise: promise,
        };
      },
      [parentConversationId, agentServiceContext, trajectoryType, dispatch, store]
    ),
  };
}
function buildCommitMessagePrompt(success) {
  var fileChanges = success.files;
  success = success.includeUnstaged;
  fileChanges = fileChanges.length
    ? fileChanges
        .map((item) => {
          var operationLabel = VCS_OPERATION_LABELS[item.operation] ?? "changed";
          return `- ${(item.operation !== 4 && item.operation !== 5) || !item.originalUri ? `${operationLabel}: ${item.uri}` : `${operationLabel}: ${item.originalUri} \u2192 ${item.uri}`}`;
        })
        .join("\n")
    : "(no file changes detected)";
  var stagingNote = "";
  if (success !== undefined) {
    stagingNote = success
      ? " Both staged and unstaged changes are being committed."
      : " Only staged changes are being committed.";
  }
  return (
    "Generate a commit message for the following file changes, which are likely relevant to this conversation." +
    stagingNote +
    "\n\n" +
    fileChanges +
    "\n\nBase the commit message on your knowledge of these changes from the conversation so far, to the extent possible:\n- Summarize what the change accomplishes at a high level.\n- Focus on WHY the change is being made\u2014the underlying problem, motivation, constraints, and rationale behind key decisions discussed in the conversation\u2014rather than merely listing or narrating the modified files.\n\nYour tools are disabled. You cannot read files, write files, run commands, search, or take any actions. \n\nRespond with ONLY the raw commit message text exactly as it should be committed, with no surrounding commentary, filler text, or extra formatting like code fences."
  );
}
function createCommitMessageCascadeConfig(overrideCascadeIdForPrompt) {
  var cascadeConfig = overrideCascadeIdForPrompt.parentConfig;
  overrideCascadeIdForPrompt = overrideCascadeIdForPrompt.conversationId;
  cascadeConfig = cascadeConfig
    ? clone(cortexPb.CascadeConfigSchema, cascadeConfig)
    : create(cortexPb.CascadeConfigSchema, {});
  if (!cascadeConfig.plannerConfig) {
    cascadeConfig.plannerConfig = create(cortexPb.CascadePlannerConfigSchema);
  }
  if (!cascadeConfig.plannerConfig.toolConfig) {
    cascadeConfig.plannerConfig.toolConfig = create(cortexPb.CascadeToolConfigSchema);
  }
  cascadeConfig.plannerConfig.toolConfig.forceDisableToolCalling = true;
  var plannerConfig = cascadeConfig.plannerConfig;
  a: {
    var plannerTypeConfig = cascadeConfig.plannerConfig.plannerTypeConfig;
    if (plannerTypeConfig)
      switch (plannerTypeConfig.case) {
        case "conversational":
        case "google":
        case "cider":
        case "googleMinimal":
          let value = clone(
            cortexPb.CascadeConversationalPlannerConfigSchema,
            plannerTypeConfig.value
          );
          value.overrideCascadeIdForPrompt = overrideCascadeIdForPrompt;
          overrideCascadeIdForPrompt = {
            case: plannerTypeConfig.case,
            value: value,
          };
          break a;
        default:
          overrideCascadeIdForPrompt = {
            case: "conversational",
            value: create(cortexPb.CascadeConversationalPlannerConfigSchema, {
              overrideCascadeIdForPrompt: overrideCascadeIdForPrompt,
            }),
          };
      }
    else
      overrideCascadeIdForPrompt = {
        case: "conversational",
        value: create(cortexPb.CascadeConversationalPlannerConfigSchema, {
          overrideCascadeIdForPrompt: overrideCascadeIdForPrompt,
        }),
      };
  }
  plannerConfig.plannerTypeConfig = overrideCascadeIdForPrompt;
  return cascadeConfig;
}
function logCommitGenerationFinished(params) {
  var logEvent = params.logEvent,
    cascade_id = params.cascadeId,
    forkCascadeId = params.forkCascadeId,
    forkState = params.forkState,
    latencyMs = params.latencyMs,
    parentTrajectoryLength = params.parentTrajectoryLength;
  params = params.success;
  var trajectoryId = forkState?.trajectorySlice?.trajectoryId ?? "",
    numForkSteps = Math.max(
      0,
      (forkState?.trajectorySlice?.totalStepsLength ?? 0) - parentTrajectoryLength
    ),
    stepsInSlice = forkState?.trajectorySlice?.stepsInSlice ?? [];
  forkState = {};
  for (let step of stepsInSlice) {
    stepsInSlice = getEffectiveStepCase(step) ?? "unknown";
    forkState[stepsInSlice] = (forkState[stepsInSlice] ?? 0) + 1;
  }
  cascade_id = {
    cascade_id: cascade_id,
    fork_cascade_id: forkCascadeId,
    trajectory_id: trajectoryId,
    latency_ms: latencyMs.toString(),
    num_fork_steps: numForkSteps.toString(),
    fork_at_index: parentTrajectoryLength.toString(),
    success: params.toString(),
  };
  for (let [stepCase, count] of Object.entries(forkState))
    cascade_id[`step_count_${stepCase}`] = count.toString();
  logEvent(analyticsEvents.COMMIT_MESSAGE_GENERATION_FINISHED, {
    durationMs: latencyMs,
    extra: cascade_id,
  });
}
function extractGeneratedCommitMessage(forkState) {
  if ((forkState = forkState.trajectorySlice?.stepsInSlice))
    for (let c = forkState.length - 1; c >= 0; c--) {
      var step = forkState[c];
      if (
        step.step?.case === "plannerResponse" &&
        !isPlannerResponseError(step) &&
        (step = step.step.value.response)
      )
        return step.trim();
    }
}
function awaitCommitGenerationFork(agentServiceContext, cascadeId, parentTrajectoryLength) {
  return new Promise((resolve, reject) => {
    var forkTrajectorySlices = createForkTrajectorySlices(parentTrajectoryLength),
      agentStateProviderForConvo = agentServiceContext.createAgentStateProviderForConvo(
        cascadeId,
        forkTrajectorySlices
      ),
      logStatus = (message) => {
        console.log(
          `[Commit message] ${message}, trajID: ${agentStateProviderForConvo.getState().trajectorySlice?.trajectoryId}`
        );
      },
      timeoutId = setTimeout(() => {
        var state = agentStateProviderForConvo.getState();
        agentStateProviderForConvo.dispose();
        logStatus("Timed out waiting for commit message generation");
        reject(new ForkFailureError("Timed out waiting for commit message generation", state));
      }, 6e4),
      handleStateChange = (forkState) => {
        if (forkState.status === cortexPb.CascadeRunStatus.IDLE) {
          clearTimeout(timeoutId);
          agentStateProviderForConvo.dispose();
          var errorMessage = (errorMessage = forkState.trajectorySlice?.lastStepError)
            ? errorMessage.shortError ||
              errorMessage.fullError ||
              errorMessage.userErrorMessage ||
              undefined
            : undefined;
          if (errorMessage) {
            logStatus("Error");
            reject(new ForkFailureError(errorMessage, forkState));
          } else {
            logStatus("Done");
            resolve(forkState);
          }
        }
      };
    handleStateChange(agentStateProviderForConvo.getState());
    agentStateProviderForConvo.onDidChange((nextState) => {
      handleStateChange(nextState);
    });
  });
}
function useGenerateCommitMessage(workspaceUri, parentConversationId, parentConfig) {
  var agentServiceContext = useAgentServiceContext(),
    { fork: fork } = useConversationCapabilities(parentConversationId),
    trajectorySource = useFeatureManager().get("trajectorySource") ?? undefined,
    agentStateProvider = useAgentStateProvider(parentConversationId),
    { logEvent: logEvent } = useLogEvent(),
    { start: start } = useStartEphemeralFork({
      parentConversationId: parentConversationId,
      trajectoryType: cortexPb.CortexTrajectoryType.COMMIT_MESSAGE_GENERATION,
    }),
    { cleanup: cleanup } = useCleanupEphemeralFork(),
    startGeneration = React.useCallback(
      async (success) => {
        if (!workspaceUri) throw Error("Missing workspace URI");
        if (!parentConversationId) throw Error("Missing conversation ID");
        let state = agentStateProvider.getState(),
          parentTrajectoryLength = selector5(state) ?? 0,
          agentScriptItem = selector6(state),
          cascadeConfig = createCommitMessageCascadeConfig({
            parentConfig: parentConfig,
            conversationId: parentConversationId,
          }),
          initialItems = [
            create(codeiumCommonPb.TextOrScopeItemSchema, {
              chunk: {
                case: "text",
                value: buildCommitMessagePrompt(success),
              },
            }),
          ],
          startTimeMs = Date.now(),
          { cascadeId: cascadeId, promise: promise } = start({
            initialItems: initialItems,
            cascadeConfig: cascadeConfig,
            agentScriptItem: agentScriptItem,
            trajectorySource: trajectorySource,
            parentTrajectoryLength: parentTrajectoryLength,
          }),
          forkState;
        success = false;
        try {
          await promise;
          forkState = await awaitCommitGenerationFork(
            agentServiceContext,
            cascadeId,
            parentTrajectoryLength
          );
          let commitMessage = extractGeneratedCommitMessage(forkState);
          if (!commitMessage) throw Error("No commit message was generated");
          success = true;
          return commitMessage;
        } catch (error) {
          undefined;
          if (error instanceof ForkFailureError) forkState = error.state;
          throw error;
        } finally {
          let latencyMs = Math.max(0, Math.round(Date.now() - startTimeMs));
          logCommitGenerationFinished({
            logEvent: logEvent,
            cascadeId: parentConversationId,
            forkCascadeId: cascadeId,
            forkState: forkState,
            latencyMs: latencyMs,
            parentTrajectoryLength: parentTrajectoryLength,
            success: success,
          });
          cleanup(cascadeId).catch(() => {});
        }
      },
      [
        workspaceUri,
        parentConversationId,
        parentConfig,
        trajectorySource,
        agentStateProvider,
        start,
        cleanup,
        agentServiceContext,
        logEvent,
      ]
    );
  return {
    startGeneration: parentConversationId && fork ? startGeneration : undefined,
  };
}
function acc(vcsType) {
  switch (vcsType) {
    case 1:
      return "piper";
    case 2:
      return "fig";
    case 3:
      return "jj";
    case 4:
      return "git";
    case 5:
      return "gob_repo";
    case 6:
      return "gob_cog";
    case 0:
      return "unspecified";
    default:
      return "unknown";
  }
}
export function SplitActionButton({
  mainContent: mainContent,
  mainAriaLabel: mainAriaLabel,
  onMainClick: onMainClick,
  onMainAuxClick: onMainAuxClick,
  actions = [],
  variant = "secondary",
  size = "sm",
  disabled = false,
  keybindingLabel: keybindingLabel,
  header: header,
  side = "bottom",
  align = "end",
  anchor: anchor,
  className: className,
  mainClassName: mainClassName,
  caretClassName: caretClassName,
  menuClassName: menuClassName,
  open: open,
  onOpenChange: onOpenChange,
  ...restProps
}) {
  var ref = React.useRef(null);
  anchor = anchor !== undefined ? anchor : ref;
  var hasActions = actions.length > 0;
  restProps = restProps["data-testid"];
  ({ combinedClassName: caretClassName } = useButtonBaseProps({
    variant: variant,
    size: size,
    disabled: disabled,
    paddingClassName: "px-1.5",
    className: joinClassNames(
      "rounded-l-none border-l border-l-border border-solid",
      caretClassName
    ),
  }));
  mainContent = (
    <Button
      variant={variant}
      size={size}
      disabled={disabled}
      onClick={onMainClick}
      onAuxClick={onMainAuxClick}
      aria-label={mainAriaLabel}
      data-testid={restProps}
      className={joinClassNames(
        hasActions && "rounded-r-none",
        !hasActions && className,
        mainClassName
      )}
    >
      {mainContent}
      {keybindingLabel && <span className="ml-0.5 text-sm opacity-40">{keybindingLabel}</span>}
    </Button>
  );
  if (!hasActions) return mainContent;
  size = size === "xs" ? 14 : 16;
  return (
    <div ref={ref} className={joinClassNames("inline-flex items-stretch", className)}>
      {mainContent}
      <DropdownMenu open={open} onOpenChange={onOpenChange}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            disabled={disabled}
            aria-label="More actions"
            data-testid={restProps ? `${restProps}-caret` : undefined}
            className={caretClassName}
          >
            <SymbolIcon name="keyboard_arrow_down" size={size} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          anchor={anchor}
          side={side}
          align={align}
          className={joinClassNames("min-w-[180px]", menuClassName)}
        >
          {header && (
            <DropdownMenuGroup>
              <OverlayMenuGroupLabel>{header}</OverlayMenuGroupLabel>
            </DropdownMenuGroup>
          )}
          {actions.map((item) => (
            <DropdownMenuItem
              key={String(item.key)}
              disabled={item.disabled}
              data-testid={item.testId}
              onClick={() => {
                item.onSelect();
              }}
            >
              <div className="flex flex-col">
                <span>{item.label}</span>
                {item.description && (
                  <span className="text-sm text-muted-foreground">{item.description}</span>
                )}
                {item.disabled && item.disabledReason && (
                  <span className="text-sm italic text-muted-foreground">
                    {item.disabledReason}
                  </span>
                )}
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
export function useVcsFileContentLookup(keys, vcsKeys = keys) {
  var client = useAgentServiceContext(),
    dispatch = useDispatch(),
    jsonStableMemo = useJsonStableMemo(keys),
    jsonStableMemo2 = useJsonStableMemo(vcsKeys);
  React.useEffect(() => {
    var subscriptions = jsonStableMemo2.map((item) =>
      dispatch(
        vcsApi.endpoints.getVcsFileContent.initiate({
          uri: item.uri,
          version: item.contentVersion,
          client: client,
          conversationId: item.conversationId,
        })
      )
    );
    return () => {
      for (let subscription of subscriptions) subscription.unsubscribe();
    };
  }, [dispatch, client, jsonStableMemo2]);
  var selector = useSelector(
    (state) =>
      jsonStableMemo.map(
        ({ uri: uri, contentVersion: contentVersion, conversationId: conversationId }) => {
          uri = vcsApi.endpoints.getVcsFileContent.select({
            uri: uri,
            version: contentVersion,
            client: client,
            conversationId: conversationId,
          })(state);
          return uri?.isSuccess
            ? {
                content: uri.data.text,
                mediaUrl: uri.data.mediaUrl,
              }
            : uri?.isError
              ? {
                  error: formatErrorMessage(uri.error),
                }
              : {};
        }
      ),
    (prev, next) => equalityFn(prev, next)
  );
  return React.useCallback(
    ({ uri: uri, contentVersion: contentVersion, conversationId: conversationId }) => {
      var contentVersionKey = getContentVersionKey(contentVersion);
      contentVersion = jsonStableMemo.findIndex(
        (item) =>
          item.uri === uri &&
          getContentVersionKey(item.contentVersion) === contentVersionKey &&
          item.conversationId === conversationId
      );
      return contentVersion !== -1 ? (selector[contentVersion] ?? {}) : {};
    },
    [jsonStableMemo, selector]
  );
}
export function pickVcsTelemetryFields(telemetry) {
  var result = {};
  for (let field of VCS_TELEMETRY_FIELDS) {
    let value = telemetry[field];
    if (value) {
      result[field] = value;
    }
  }
  return result;
}
export function extractVcsErrorTelemetry(error) {
  try {
    var errorInfoDetails = findErrorInfoDetails(connectErrorFrom(error));
  } catch {
    return {};
  }
  return (error = errorInfoDetails.find((item) => item.reason === "VCS_ACTION_FAILED"))
    ? pickVcsTelemetryFields(error.metadata)
    : {};
}
export function hasVcsChanges(vcsStatus) {
  return (
    (vcsStatus?.workingDirectoryChanges?.length ?? 0) > 0 ||
    (vcsStatus?.stagedChanges?.length ?? 0) > 0
  );
}
export function formatAmendSuccessMessage(currentRef) {
  return {
    title: "Amend succeeded",
    message: currentRef ? `Amended commit on ${currentRef}.` : "",
  };
}
export function getVcsOperationBadge(operation, isStaged) {
  if (operation === undefined) return null;
  if (operation === 1)
    return isStaged
      ? {
          char: "A",
          title: "Added (Staged)",
          colorClass: "text-green-500 font-bold",
        }
      : {
          char: "U",
          title: "Untracked (Unstaged)",
          colorClass: "text-green-500 font-bold",
        };
  switch (operation) {
    case 2:
      return {
        char: "M",
        title: "Modified",
        colorClass: "text-yellow-500 font-bold",
      };
    case 3:
      return {
        char: "D",
        title: "Deleted",
        colorClass: "text-red-500 font-bold",
      };
    case 4:
      return {
        char: "R",
        title: "Renamed",
        colorClass: "text-blue-500 font-bold",
      };
    case 5:
      return {
        char: "C",
        title: "Copied",
        colorClass: "text-blue-500 font-bold",
      };
    default:
      return {
        char: "M",
        title: "Modified",
        colorClass: "text-yellow-500 font-bold",
      };
  }
}
function findLatestModelGeneratorMetadata(generatorMetadatas) {
  if (generatorMetadatas?.length)
    for (let b = generatorMetadatas.length - 1; b >= 0; b--) {
      let metadata = generatorMetadatas[b],
        plannerConfig = metadata?.plannerConfig,
        chatModel =
          metadata?.metadata?.case === "chatModel" ? metadata.metadata.value.model : undefined;
      if (
        (plannerConfig?.planModel !== undefined &&
          plannerConfig.planModel !== codeiumCommonPb.Model.UNSPECIFIED) ||
        plannerConfig?.requestedModel !== undefined ||
        plannerConfig?.modelName ||
        (chatModel !== undefined && chatModel !== codeiumCommonPb.Model.UNSPECIFIED)
      )
        return metadata;
    }
  return generatorMetadatas?.at(-1);
}
function resolveModelInfoFromMetadata(
  agentState,
  models,
  latestModelGeneratorMetadata = findLatestModelGeneratorMetadata(
    agentState?.trajectorySlice?.generatorMetadatasInSlice
  ),
  preferOrchestrator = false
) {
  var modelName = latestModelGeneratorMetadata?.plannerConfig?.modelName;
  agentState =
    latestModelGeneratorMetadata?.metadata?.case === "chatModel" &&
    latestModelGeneratorMetadata.metadata.value.model !== undefined &&
    latestModelGeneratorMetadata.metadata.value.model !== codeiumCommonPb.Model.UNSPECIFIED
      ? latestModelGeneratorMetadata.metadata.value.model
      : undefined;
  var effectiveModel =
      latestModelGeneratorMetadata?.plannerConfig?.planModel !== undefined &&
      latestModelGeneratorMetadata?.plannerConfig?.planModel !== codeiumCommonPb.Model.UNSPECIFIED
        ? latestModelGeneratorMetadata.plannerConfig.planModel
        : agentState,
    requestedModel = latestModelGeneratorMetadata?.plannerConfig?.requestedModel;
  agentState = models?.find((item) => {
    var modelOrAlias = item.modelOrAlias;
    return modelOrAlias
      ? effectiveModel !== undefined
        ? modelOrAlias.choice.case === "model" && modelOrAlias.choice.value === effectiveModel
        : requestedModel?.choice.value
          ? requestedModel.choice.case === modelOrAlias.choice.case &&
            modelOrAlias.choice.value === requestedModel.choice.value
          : !!modelName && item.modelId === modelName
      : false;
  });
  models =
    !preferOrchestrator ||
    latestModelGeneratorMetadata === undefined ||
    (isOrchestratorModelId(agentState?.modelId) && !agentState?.disabled)
      ? undefined
      : models?.find((item) => !item.disabled && isOrchestratorModelId(item.modelId));
  return {
    modelName: modelName,
    modelLabel: (models ?? agentState)?.label,
  };
}
function resolveExecutionStartStep(turns, stepIndex) {
  return turns?.length
    ? (turns =
        stepIndex === undefined ? turns.at(-1) : turns[findTurnIndexForStep(turns, stepIndex)])
      ? Math.min(stepIndex ?? Infinity, turns.startStepIndex + 1)
      : stepIndex
    : stepIndex;
}
export function getQueuedMessageIds(agentState) {
  return (agentState?.pendingAgentMessages ?? [])
    .filter((item) => item.deliveryStrategy === cortexPb.MessageDeliveryStrategy.WHEN_IDLE)
    .map((item) => item.id);
}
function selectTrajectoryExecutionInfo(agentState, models, preferOrchestrator = false) {
  var generatorMetadatas = agentState?.trajectorySlice?.generatorMetadatasInSlice,
    latestModelGeneratorMetadata = findLatestModelGeneratorMetadata(generatorMetadatas),
    executionId = latestModelGeneratorMetadata?.executionId ?? "";
  generatorMetadatas = (
    executionId
      ? generatorMetadatas?.find((item) => item.executionId === executionId)
      : latestModelGeneratorMetadata
  )?.stepIndices?.[0];
  return {
    ...resolveModelInfoFromMetadata(
      agentState,
      models,
      latestModelGeneratorMetadata,
      preferOrchestrator
    ),
    executionId: executionId,
    executionStartStep: resolveExecutionStartStep(agentState?.turns, generatorMetadatas),
    queuedMessageIds: getQueuedMessageIds(agentState),
    generatorMetadataCount:
      agentState?.trajectorySlice?.totalGeneratorMetadataLength ||
      agentState?.trajectorySlice?.generatorMetadatasInSlice?.length ||
      0,
  };
}
function PolicyAwareLink({ href: href, children: children }) {
  var {
    resolveLinkOpenTarget: resolveLinkOpenTarget,
    openUrlInBrowserPane: openUrlInBrowserPane,
    openWebUrlExternally: openWebUrlExternally,
  } = useLinkOpenPolicy();
  return (
    <LinkWrapper href={href} as="span">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => {
          if (!event.defaultPrevented) {
            var linkOpenTarget = resolveLinkOpenTarget(href, {
              event: event,
            });
            if (linkOpenTarget !== "native") {
              event.preventDefault();
              if (!(
                linkOpenTarget === "preview" &&
                openUrlInBrowserPane &&
                openUrlInBrowserPane(href) !== false
              )) {
                openWebUrlExternally(href);
              }
            }
          }
        }}
        className="text-link underline hover:text-link/80 transition-colors"
      >
        {children}
      </a>
    </LinkWrapper>
  );
}
export function renderLinkedMessage(message, parseLinks) {
  return parseLinks ? (
    <span>
      {parseLinks(message).map((item, index) =>
        item.url ? (
          <PolicyAwareLink key={index} href={item.url}>
            {item.text}
          </PolicyAwareLink>
        ) : (
          <React.Fragment key={index}>{item.text}</React.Fragment>
        )
      )}
    </span>
  ) : (
    <span>{message}</span>
  );
}
function useRemoteCapacityErrorNotice() {
  var cascadeId = useAgentConversationId() || undefined,
    { error: error, clear: clear } = useRemoteCapacityError(cascadeId),
    { sendMessage: sendMessage } = useCortexStepHandler(),
    { inputBoxRef: inputBoxRef } = React.useContext(InputBoxContext);
  return React.useMemo(() => {
    if (error) {
      var { kind: kind, title: title } = REMOTE_AGENT_ERROR_INFO[error.reason];
      return {
        id: `remote-capacity-${error.id}`,
        icon: "chat_error",
        title: title,
        message: error.message,
        onDismiss: clear,
        primaryAction:
          kind === "capacity"
            ? {
                label: "Try again",
                onClick: () => {
                  clear();
                  if (cascadeId === undefined) {
                    inputBoxRef.current?.submit?.();
                  } else {
                    sendMessage({
                      type: 7,
                      cascadeId: cascadeId,
                    });
                  }
                },
              }
            : undefined,
      };
    }
  }, [error, cascadeId, clear, sendMessage, inputBoxRef]);
}
export function useSurfaceContext() {
  return React.useContext(TerminalSurfaceContext);
}
export function useValidProjectId(projectId) {
  var projectManagementService = useProjectManagementService();
  projectManagementService = useObservableState(projectManagementService.projectListStateProvider);
  return (projectId = projectId ? projectId : undefined) &&
    projectManagementService?.projectIds?.includes(projectId)
    ? projectId
    : undefined;
}
export function useEffectiveProjectId() {
  var activeCascadeId = useActiveCascadeId();
  activeCascadeId = useConversationProjectId(activeCascadeId);
  var currentProjectId = useCurrentProjectId();
  return useValidProjectId(activeCascadeId ?? currentProjectId);
}
function findEnvironmentByWorkspaceUri(project, activeWorkspaceUri) {
  return project.environments?.environments?.find((environment) =>
    environment.resources?.resources?.some(
      (resource) =>
        resource.type.case === "folderUri" && areUrisEqual(resource.type.value, activeWorkspaceUri)
    )
  );
}
export function parseCapsuleCloudOptions(cloudOption) {
  if (cloudOption?.startsWith("capsule:"))
    return {
      environmentType: 1,
      capsuleId: cloudOption.slice(8),
    };
}
export function isCloudBackend(backendType, selectedEnvironment, isEnabled = true) {
  return isEnabled ? backendType === 2 || selectedEnvironment?.type === "cloud" : false;
}
function isVcsProjectResource(resource) {
  return resource.type === 1 || resource.type === 2 || resource.type === 3;
}
function resolveSelectedProjectEnvironment({
  effectiveProjectId: effectiveProjectId,
  env: env,
  projectState: projectState,
  vcsAwareResources: vcsAwareResources,
  isArchived: isArchived,
  activeWorkspaceUri: activeWorkspaceUri,
  worktreeEnabled: worktreeEnabled,
  isCloudEnabled: isCloudEnabled,
}) {
  vcsAwareResources =
    vcsAwareResources ??
    (projectState?.project?.projectResources?.resources ?? []).map(toProjectResource);
  var isCloud = projectState?.project?.backendType === 2,
    showWorktree = !isCloud && worktreeEnabled && vcsAwareResources.some(isVcsProjectResource),
    isSotAllowed = !isCloud && !vcsAwareResources.some((item) => item.type === 2);
  worktreeEnabled =
    activeWorkspaceUri && projectState?.project
      ? findEnvironmentByWorkspaceUri(projectState.project, activeWorkspaceUri)
      : undefined;
  var selectedEnvironment2 = isCloud
    ? CLOUD_ENVIRONMENT
    : worktreeEnabled
      ? {
          type: "environment",
          id: worktreeEnabled.id,
        }
      : isSotAllowed
        ? selectedEnvironment
        : COPY_ENVIRONMENT;
  if (
    env &&
    (() => {
      if (isCloud) return env.type === "cloud";
      switch (env.type) {
        case "sot":
          return isSotAllowed;
        case "environment":
          return (
            (projectState?.project?.environments?.environments ?? []).some(
              (item) => item.id === env.id
            ) && !isArchived
          );
        case "jj_worktree":
          return true;
        case "copy":
          return showWorktree;
        case "cloud":
          return effectiveProjectId === "outside-of-project" && !!isCloudEnabled;
        default:
          return true;
      }
    })()
  ) {
    selectedEnvironment2 = env;
  }
  worktreeEnabled = undefined;
  if (selectedEnvironment2.type === "environment") {
    activeWorkspaceUri = (projectState?.project?.environments?.environments ?? []).find(
      (item) => item.id === selectedEnvironment2.id
    );
    if (activeWorkspaceUri?.resources?.resources)
      for (let resource of activeWorkspaceUri.resources.resources)
        if (resource.type.case === "folderUri" && resource.type.value) {
          worktreeEnabled = resource.type.value;
          break;
        }
  } else if (selectedEnvironment2.type === "jj_worktree")
    worktreeEnabled = selectedEnvironment2.worktreeUri;
  else if (selectedEnvironment2.type !== "cloud" && activeWorkspaceUri)
    worktreeEnabled = activeWorkspaceUri;
  return {
    selectedEnvironment: selectedEnvironment2,
    isSotAllowed: isSotAllowed,
    showWorktree: showWorktree,
    selectedWorkspaceUri: worktreeEnabled,
  };
}
export function useSelectedProjectEnvironment({ projectId: projectId, project: project }) {
  var featureManager = useFeatureManager(),
    projectManagementService = useProjectManagementService(),
    isCloudEnabled = useObservableState(projectManagementService.cloudEnabledProvider),
    selector = useSelector((state) => state.newConvoResourceSelector.selectedEnvironmentByProject),
    workspaceUri = featureManager.get("currentWorkspace")?.workspaceUri ?? undefined,
    effectiveProjectId = projectId || project?.project?.id;
  projectId = React.useMemo(
    () =>
      effectiveProjectId
        ? projectManagementService.getProjectStateProvider(effectiveProjectId)
        : undefined,
    [effectiveProjectId, projectManagementService]
  );
  projectId = useObservableState(projectId);
  var env = effectiveProjectId ? selector[effectiveProjectId] : undefined,
    environmentId = env?.type === "environment" ? env.id : undefined,
    isArchived = useSelector((rootState) =>
      selectIsProjectEnvironmentArchived(rootState, effectiveProjectId, environmentId)
    ),
    projectState = project || projectId,
    vcsAwareResources = useResolveProjectResources(projectState),
    worktrees = featureManager.get("vcsWorkspaceCreation")?.worktrees ?? false;
  return React.useMemo(
    () =>
      effectiveProjectId
        ? resolveSelectedProjectEnvironment({
            effectiveProjectId: effectiveProjectId,
            env: env,
            projectState: projectState,
            vcsAwareResources: vcsAwareResources,
            isArchived: isArchived,
            activeWorkspaceUri: workspaceUri,
            worktreeEnabled: worktrees,
            isCloudEnabled: isCloudEnabled,
          })
        : DEFAULT_PROJECT_ENVIRONMENT,
    [
      effectiveProjectId,
      env,
      projectState,
      vcsAwareResources,
      isArchived,
      workspaceUri,
      worktrees,
      isCloudEnabled,
    ]
  );
}
function useGetSelectedProjectEnv() {
  var store = useStore(),
    featureManager = useFeatureManager(),
    projectManagementService = useProjectManagementService(),
    workspaceUri = featureManager.get("currentWorkspace")?.workspaceUri ?? undefined,
    worktrees = featureManager.get("vcsWorkspaceCreation")?.worktrees ?? false;
  return React.useCallback(
    (effectiveProjectId) => {
      if (!effectiveProjectId) return DEFAULT_PROJECT_ENVIRONMENT;
      var state = store.getState(),
        projectState = projectManagementService
          .getProjectStateProvider(effectiveProjectId)
          .getState(),
        projectId = projectState?.project?.id;
      projectId = projectId
        ? projectsApi.endpoints.resolveProjectResources.select({
            projectId: projectId,
            rawResources: projectState?.project?.projectResources?.resources ?? [],
          })(state).data
        : undefined;
      var env = state.newConvoResourceSelector.selectedEnvironmentByProject[effectiveProjectId];
      return resolveSelectedProjectEnvironment({
        effectiveProjectId: effectiveProjectId,
        env: env,
        projectState: projectState,
        vcsAwareResources: projectId,
        isArchived: selectIsProjectEnvironmentArchived(
          state,
          effectiveProjectId,
          env?.type === "environment" ? env.id : undefined
        ),
        activeWorkspaceUri: workspaceUri,
        worktreeEnabled: worktrees,
        isCloudEnabled: projectManagementService.cloudEnabledProvider
          ? projectManagementService.cloudEnabledProvider.getState()
          : true,
      });
    },
    [store, projectManagementService, workspaceUri, worktrees]
  );
}
export function useProjectWorkspaceUri(rawProjectId) {
  var projectId = React.useMemo(() => (rawProjectId ? rawProjectId : undefined), [rawProjectId]),
    selectedWorkspaceUri = useSelectedProjectEnvironment({
      projectId: projectId,
    })?.selectedWorkspaceUri;
  projectId = React.useCallback(
    (state) => {
      if (rawProjectId)
        return resolveProjectWorkspaceUri(
          rawProjectId,
          selectSidebarProjectEntries(state),
          selectedWorkspaceUri
        );
    },
    [rawProjectId, selectedWorkspaceUri]
  );
  return useSelector(projectId);
}
function useGetActiveWorkspaceUri(cascadeId2) {
  var getEffectiveProjectId = useGetEffectiveProjectId(),
    store = useStore(),
    getSelectedProjectEnv = useGetSelectedProjectEnv();
  return React.useCallback(() => {
    var state = store.getState(),
      workspaceUri = selectConversationWorkspaceUri(
        state,
        cascadeId2 ?? selectActiveOrParentCascadeId(state)
      );
    if (workspaceUri) return workspaceUri;
    if ((workspaceUri = getEffectiveProjectId())) {
      var { selectedWorkspaceUri: selectedWorkspaceUri } = getSelectedProjectEnv(workspaceUri);
      return resolveProjectWorkspaceUri(
        workspaceUri,
        selectSidebarProjectEntries(state),
        selectedWorkspaceUri
      );
    }
  }, [cascadeId2, getEffectiveProjectId, store, getSelectedProjectEnv]);
}
function resolveProjectWorkspaceUri(projectId, sidebarEntries, selectedWorkspaceUri) {
  if (
    (sidebarEntries = sidebarEntries.find((item) => item.id === projectId)) &&
    sidebarEntries.type === "project"
  )
    return selectedWorkspaceUri
      ? selectedWorkspaceUri
      : (selectedWorkspaceUri = sidebarEntries.workspaceUris?.[0])
        ? selectedWorkspaceUri
        : undefined;
}
export function useProjectWorkspaceUris(brandedProjectId) {
  var selector = useSelector(selectSidebarProjectEntries),
    projectWorkspaceUri = useProjectWorkspaceUri(brandedProjectId);
  return React.useMemo(() => {
    if (brandedProjectId) {
      var entry = selector.find((item) => item.id === brandedProjectId);
      return entry && entry.type === "project" && entry.workspaceUris?.length
        ? entry.workspaceUris.map(asWorkspaceUri)
        : projectWorkspaceUri
          ? [projectWorkspaceUri]
          : undefined;
    }
  }, [brandedProjectId, selector, projectWorkspaceUri]);
}
function useDefaultWorkspaceScope(enabled, fallbackToCurrentProject) {
  var effectiveProjectId = useEffectiveProjectId(),
    currentProjectId = useCurrentProjectId(),
    projectWorkspaceUri = useProjectWorkspaceUri(enabled ? currentProjectId : undefined),
    { selectedEnvironment: selectedEnvironment, selectedWorkspaceUri: selectedWorkspaceUri } =
      useSelectedProjectEnvironment({
        projectId: enabled ? effectiveProjectId || undefined : undefined,
      });
  return React.useMemo(() => {
    if (!enabled) return EMPTY_WORKSPACE_SCOPE2;
    var workspaceUri = projectWorkspaceUri ? projectWorkspaceUri : undefined;
    if (
      (!effectiveProjectId ||
        (fallbackToCurrentProject && effectiveProjectId === "outside-of-project")) &&
      selectedEnvironment.type !== "cloud"
    )
      return {
        workspaceUri: selectedWorkspaceUri ?? workspaceUri,
        terminalAvailable: true,
      };
    switch (selectedEnvironment.type) {
      case "sot":
        workspaceUri =
          selectedWorkspaceUri ?? (fallbackToCurrentProject ? workspaceUri : undefined);
        break;
      case "environment":
      case "jj_worktree":
        workspaceUri = selectedWorkspaceUri;
        break;
      default:
        workspaceUri = undefined;
    }
    return {
      workspaceUri: workspaceUri,
      terminalAvailable: !!workspaceUri,
    };
  }, [
    enabled,
    fallbackToCurrentProject,
    effectiveProjectId,
    projectWorkspaceUri,
    selectedEnvironment,
    selectedWorkspaceUri,
  ]);
}
export function useWorkspaceScope(cascadeId) {
  var isPlaceholder = isPlaceholderCascadeId(cascadeId),
    isExistingCascade = !!cascadeId && !isPlaceholder,
    currentWorkspaceUri = useCurrentWorkspaceUri(isExistingCascade ? cascadeId : undefined),
    { terminal: terminal } = useConversationCapabilities(isExistingCascade ? cascadeId : undefined),
    defaultWorkspaceScope = useDefaultWorkspaceScope(!isExistingCascade, true);
  return React.useMemo(
    () =>
      isExistingCascade
        ? {
            workspaceUri: currentWorkspaceUri ? currentWorkspaceUri : undefined,
            terminalAvailable: terminal,
          }
        : isPlaceholder
          ? {
              ...defaultWorkspaceScope,
              terminalAvailable: false,
            }
          : defaultWorkspaceScope,
    [isExistingCascade, isPlaceholder, currentWorkspaceUri, terminal, defaultWorkspaceScope]
  );
}
export function useTerminalSurface() {
  var featureManager = useFeatureManager(),
    prefValue = usePrefValue("terminalPlacement");
  if (!featureManager.get("terminalFeature")) return "none";
  featureManager = featureManager.get("auxPaneComponent");
  return featureManager?.redesignEnabled !== true
    ? "legacy"
    : featureManager?.bottomTerminalPanelEnabled && prefValue === "bottomPanel"
      ? "bottomPanel"
      : "auxPane";
}
export function TerminalSurfaceProvider({ children: children }) {
  var surface = useTerminalSurface(),
    value = React.useMemo(
      () => ({
        surface: surface,
        useWorkspaceScope: useWorkspaceScope,
      }),
      [surface]
    );
  return (
    <TerminalSurfaceContext.Provider value={value}>{children}</TerminalSurfaceContext.Provider>
  );
}
async function searchWorkspaceFiles(query, workspaceUris, itemTypes, searchFiles, conversationId) {
  if (query === undefined || query === null || workspaceUris.length === 0) return [];
  let searchPromises = workspaceUris.map(async (workspaceUri, index) => {
      try {
        return (
          await searchFiles({
            query: query,
            workspaceUri: workspaceUri,
            includeDirectories: itemTypes.includes(1),
            cancelToken: 6767n + BigInt(index),
            maxResults: 50,
            ...(conversationId
              ? {
                  conversationId: conversationId,
                }
              : {}),
          })
        ).results.map((result) =>
          result.numFiles !== undefined && result.numFiles > 1
            ? {
                case: 1,
                value: {
                  absoluteUri: result.absoluteUri,
                  workspaceUrisToRelativePaths: Object.fromEntries(
                    Object.entries(result.workspaceUrisToRelativePaths)
                  ),
                  numFiles: result.numFiles ?? 0,
                },
              }
            : {
                case: 0,
                value: {
                  absoluteUri: result.absoluteUri,
                  workspaceUrisToRelativePaths: Object.fromEntries(
                    Object.entries(result.workspaceUrisToRelativePaths)
                  ),
                },
              }
        );
      } catch {
        undefined;
        return [];
      }
    }),
    allResults = (await Promise.all(searchPromises)).flat(),
    map = new Map();
  workspaceUris = [];
  for (let entry of allResults) {
    let absoluteUri = entry.value.absoluteUri,
      existing = map.get(absoluteUri);
    if (existing) {
      existing.value.workspaceUrisToRelativePaths = {
        ...existing.value.workspaceUrisToRelativePaths,
        ...entry.value.workspaceUrisToRelativePaths,
      };
    } else {
      map.set(absoluteUri, entry);
      workspaceUris.push(entry);
    }
  }
  return workspaceUris;
}
function buildWorkspacePathCandidates(inputPath, workspaceUri) {
  inputPath = inputPath
    .trim()
    .replace(/^\/\/(depot\/)?/, "")
    .replace(/\/+$/, "");
  if (inputPath.length === 0) return [];
  var candidates = [];
  for (let wsUri of workspaceUri) {
    workspaceUri = wsUri;
    let uri2;
    try {
      uri2 = parseUri2(workspaceUri);
    } catch {
      continue;
    }
    let workspacePath = uri2.path.replace(/\/+$/, "");
    if (!workspacePath) continue;
    let workspaceBasename = platformBasename(workspacePath),
      relativePaths = [];
    if (inputPath.startsWith(`${workspacePath}/`)) {
      relativePaths.push(inputPath.substring(workspacePath.length + 1));
    } else {
      if (!inputPath.startsWith("/")) {
        if (workspaceUri === "file:///google/src/files/head/depot/") {
          if (!inputPath.startsWith("google3/")) {
            relativePaths.push(`google3/${inputPath}`);
          }
          relativePaths.push(inputPath);
        } else {
          relativePaths.push(inputPath);
          if (workspaceBasename && inputPath.startsWith(`${workspaceBasename}/`)) {
            relativePaths.push(inputPath.substring(workspaceBasename.length + 1));
          }
        }
      }
    }
    for (let relativePath of relativePaths) {
      if (!relativePath.split("/").some((item) => item === "" || item === "." || item === ".."))
        candidates.push({
          workspaceUri: workspaceUri,
          relativePath: relativePath,
          uri: joinPath(uri2, relativePath).toString(),
        });
    }
  }
  return candidates;
}
async function statWorkspacePaths(inputPath, workspaceUris, statUri, conversationId) {
  let workspacePathCandidates = buildWorkspacePathCandidates(inputPath, workspaceUris);
  if (workspacePathCandidates.length === 0) return [];
  let statResults = await Promise.all(
      workspacePathCandidates.map(async (candidate) => {
        try {
          return {
            candidate: candidate,
            response: await statUri({
              uri: candidate.uri,
              ...(conversationId
                ? {
                    conversationId: conversationId,
                  }
                : {}),
            }),
          };
        } catch {
          undefined;
          return null;
        }
      })
    ),
    map = new Map();
  for (let statResult of statResults) {
    if (!statResult) continue;
    let candidate = statResult.candidate,
      response = statResult.response,
      absoluteUri = response.normalizedUri || candidate.uri,
      existing = map.get(absoluteUri);
    if (existing) {
      let workspaceUrisToRelativePaths, workspaceUri;
      (workspaceUrisToRelativePaths = existing.value.workspaceUrisToRelativePaths)[
        (workspaceUri = candidate.workspaceUri)
      ] ?? (workspaceUrisToRelativePaths[workspaceUri] = candidate.relativePath);
      continue;
    }
    let workspaceUrisToRelativePaths = {
      [candidate.workspaceUri]: candidate.relativePath,
    };
    if (response.fileType === 2) {
      map.set(absoluteUri, {
        case: 1,
        value: {
          absoluteUri: absoluteUri,
          workspaceUrisToRelativePaths: workspaceUrisToRelativePaths,
          numFiles: 0,
        },
      });
    } else {
      if (response.fileType === 1 || response.fileType === 3) {
        map.set(absoluteUri, {
          case: 0,
          value: {
            absoluteUri: absoluteUri,
            workspaceUrisToRelativePaths: workspaceUrisToRelativePaths,
          },
        });
      }
    }
  }
  return Array.from(map.values());
}
export function useStatWorkspacePaths() {
  var { statUri: statUri } = useAgentServiceContext(),
    getActiveCascadeId = useGetActiveCascadeId();
  return React.useCallback(
    (inputPath, workspaceUris) =>
      statWorkspacePaths(inputPath, workspaceUris, statUri, getActiveCascadeId()),
    [statUri, getActiveCascadeId]
  );
}
function resolveArtifactsDir(conversationId, b, localBrainDirPath, artifactSnapshots) {
  if (!conversationId || !b) return localBrainDirPath;
  var conversationSegment = `/${conversationId}/`;
  return artifactSnapshots
    ?.map((item) => parseUri(item.artifactAbsoluteUri).path)
    .find((item) => item.includes(conversationSegment))
    ?.split(conversationSegment)[0];
}
function isAlwaysConfirmScheme(value) {
  value = value.toLowerCase();
  return (
    CONFIRM_REQUIRED_SCHEMES.has(value) ||
    value.startsWith("vscode-") ||
    value.startsWith("ms-") ||
    value.startsWith("x-apple")
  );
}
function hasMailtoAttachParam(url) {
  if (!url || !/^mailto:/i.test(url)) return false;
  var queryIndex = url.indexOf("?");
  if (queryIndex < 0) return false;
  var hashIndex = url.indexOf("#", queryIndex);
  url = hashIndex >= 0 ? url.slice(queryIndex + 1, hashIndex) : url.slice(queryIndex + 1);
  for (let param of url.split("&")) {
    if (!param) continue;
    url = param.indexOf("=");
    url = url >= 0 ? param.slice(0, url) : param;
    let paramName;
    try {
      paramName = decodeURIComponent(url.replace(/\+/g, " "));
    } catch {
      paramName = url;
    }
    if (paramName.toLowerCase().includes("attach")) return true;
  }
  return false;
}
function requiresExternalOpenConfirm(schemeHandlerTarget, handlerId, url) {
  return schemeHandlerTarget.kind !== "scheme"
    ? false
    : isAlwaysConfirmScheme(schemeHandlerTarget.value)
      ? true
      : schemeHandlerTarget.value === "mailto"
        ? hasMailtoAttachParam(url)
        : handlerId !== "os:default";
}
function createOpenHandlerResult(handler, confirmRequired) {
  return {
    kind: "open",
    handler: handler,
    confirmRequired: confirmRequired,
  };
}
function resolveExternalLinkHandler(schemeHandlerTarget, defaultHandlers, options) {
  var choices = [SYSTEM_DEFAULT_APP_HANDLER].filter((item) => item.state !== "unavailable"),
    defaultHandlerId =
      defaultHandlers[`${schemeHandlerTarget.kind}:${schemeHandlerTarget.value.toLowerCase()}`];
  if (defaultHandlerId === "ask")
    return choices.length >= 2
      ? {
          kind: "choose",
          choices: choices,
        }
      : choices.length === 1
        ? createOpenHandlerResult(
            choices[0],
            choices[0].source === "os" && schemeHandlerTarget.kind === "scheme"
          )
        : noExternalHandlerResult;
  if ((defaultHandlers = choices.find((item) => item.id === defaultHandlerId)))
    return createOpenHandlerResult(
      defaultHandlers,
      defaultHandlers.source === "os" &&
        requiresExternalOpenConfirm(schemeHandlerTarget, defaultHandlerId, options?.url)
    );
  defaultHandlers = choices.filter((item) => item.source === "plugin");
  return schemeHandlerTarget.kind !== "scheme"
    ? defaultHandlers.length === 1
      ? createOpenHandlerResult(defaultHandlers[0], false)
      : defaultHandlers.length >= 2
        ? {
            kind: "choose",
            choices: choices,
          }
        : (schemeHandlerTarget = choices.find((item) => item.source === "builtin"))
          ? createOpenHandlerResult(schemeHandlerTarget, false)
          : noExternalHandlerResult
    : (choices = choices.find((item) => item.source === "os"))
      ? defaultHandlers.length > 0
        ? {
            kind: "choose",
            choices: [...defaultHandlers, choices],
          }
        : createOpenHandlerResult(
            choices,
            requiresExternalOpenConfirm(schemeHandlerTarget, defaultHandlerId, options?.url)
          )
      : noExternalHandlerResult;
}
export function useIsLsWindows(cascadeId) {
  var homeDirUri = React.useContext(HomeDirContext).homeDirUri;
  cascadeId = useConversationWorkspaceUri(cascadeId);
  cascadeId = cascadeId ? parseUri2(cascadeId).authority : undefined;
  homeDirUri =
    homeDirUri && cascadeId !== undefined && cascadeId === homeDirUri.authority
      ? WINDOWS_DRIVE_PATH_REGEX2.test(homeDirUri.path)
      : undefined;
  return homeDirUri;
}
function saveDefaultOsLinkHandler(context, schemeHandlerTarget) {
  context = context.getState();
  var prefValue = context.getPrefValue("defaultHandlers") ?? {};
  context
    .setPrefValue("defaultHandlers", {
      ...prefValue,
      [`${schemeHandlerTarget.kind}:${schemeHandlerTarget.value.toLowerCase()}`]: "os:default",
    })
    .catch(() => {});
}
export function useOpenExternalLink(cascadeId) {
  var featureManager = useFeatureManager(),
    windowNavigationFeature = featureManager.get("windowNavigationFeature"),
    electronNativeFeature = featureManager.get("electronNativeFeature"),
    openWithEnabled = featureManager.get("openWith")?.enabled === true,
    context = React.useContext(SettingsContext),
    requestExternalOpen =
      React.useContext(ExternalOpenContext)?.requestExternalOpen ?? fallbackRequestExternalOpen,
    lsIsWindows = useIsLsWindows(cascadeId);
  return React.useCallback(
    (url) => {
      var openUrl = (targetUrl) => {
          if (windowNavigationFeature) {
            windowNavigationFeature.openExternalUrl(targetUrl);
          } else {
            openUrlInNewTab(targetUrl);
          }
        },
        openExternal = (externalUrl) => {
          if (
            classifyLinkTarget(externalUrl, {
              lsIsWindows: lsIsWindows,
            }) === "external"
          ) {
            if (electronNativeFeature?.openExternal) {
              electronNativeFeature.openExternal(externalUrl).catch(() => {});
            } else {
              openUrl(externalUrl);
            }
          }
        },
        linkTarget = classifyLinkTarget(url, {
          lsIsWindows: lsIsWindows,
        });
      if (linkTarget === "anchor" || linkTarget === "file" || linkTarget === "product")
        return false;
      nextLinkOpenGeneration();
      if (linkTarget === "web") {
        openUrl(url);
        return true;
      }
      if (linkTarget === "external") {
        if (openWithEnabled) {
          let schemeHandlerTarget = parseSchemeHandlerTarget(url);
          linkTarget = context?.getState().getPrefValue("defaultHandlers") ?? {};
          linkTarget = schemeHandlerTarget
            ? resolveExternalLinkHandler(schemeHandlerTarget, linkTarget, {
                url: url,
              })
            : undefined;
          if (linkTarget?.kind === "open" && !linkTarget.confirmRequired) {
            openExternal(url);
            return true;
          }
          linkTarget =
            schemeHandlerTarget &&
            context &&
            !isAlwaysConfirmScheme(schemeHandlerTarget.value) &&
            schemeHandlerTarget.value !== "mailto";
          requestExternalOpen(
            url,
            () => {
              openExternal(url);
            },
            {
              onAlwaysOpen: linkTarget
                ? () => {
                    saveDefaultOsLinkHandler(context, schemeHandlerTarget);
                  }
                : undefined,
            }
          );
          return true;
        }
        if (/^mailto:/i.test(url) && !hasMailtoAttachParam(url)) {
          openExternal(url);
          return true;
        }
        requestExternalOpen(url, () => {
          openExternal(url);
        });
      }
      return true;
    },
    [
      electronNativeFeature,
      lsIsWindows,
      openWithEnabled,
      requestExternalOpen,
      context,
      windowNavigationFeature,
    ]
  );
}
function openUrlInPreviewPane(url, openMode, openPreview, targetTreeId) {
  switch (openMode) {
    case "preview-background":
      return (
        openPreview(url, {
          targetTreeId: targetTreeId,
          background: true,
        }) !== false
      );
    case "preview":
    case "preview-foreground":
      return openPreview(url, targetTreeId) !== false;
    default:
      return false;
  }
}
function resolveActiveWorkspaceUris(
  cascadeId,
  workspaceUrisFromConvo,
  isProject,
  resolvedProjectState,
  selectedEnvironment,
  currentWorkspaceUri,
  extractResourceUris
) {
  if (cascadeId && workspaceUrisFromConvo && workspaceUrisFromConvo.length > 0)
    return workspaceUrisFromConvo.map(asWorkspaceUri);
  if (!cascadeId && isProject && resolvedProjectState)
    if (selectedEnvironment.type === "environment") {
      cascadeId = resolvedProjectState.project?.environments?.environments?.find(
        (environment) => environment.id === selectedEnvironment.id
      );
      if (cascadeId?.resources?.resources)
        return extractResourceUris(cascadeId.resources.resources);
    } else
      return extractResourceUris(resolvedProjectState.project?.projectResources?.resources ?? []);
  return currentWorkspaceUri ? [currentWorkspaceUri] : [];
}
function resolveSearchWorkspaceUris(
  cascadeId,
  workspaceUrisFromConvo,
  isProject,
  resolvedProjectState,
  selectedEnvironment,
  currentWorkspaceUri
) {
  return resolveActiveWorkspaceUris(
    cascadeId,
    workspaceUrisFromConvo,
    isProject,
    resolvedProjectState,
    selectedEnvironment,
    currentWorkspaceUri,
    (resources) => extractResourceFolderUris(resources)
  );
}
function resolveWorkspaceFolderUris(
  cascadeId,
  workspaceUrisFromConvo,
  isProject,
  resolvedProjectState,
  selectedEnvironment,
  currentWorkspaceUri
) {
  return resolveActiveWorkspaceUris(
    cascadeId,
    workspaceUrisFromConvo,
    isProject,
    resolvedProjectState,
    selectedEnvironment,
    currentWorkspaceUri,
    (resources) => {
      var folderUris = [];
      for (let resource of resources)
        if (!isDriveOrUserFileResource2(resource))
          switch (resource.type.case) {
            case "folderUri":
            case "gitFolder":
              resources =
                resource.type.case === "folderUri"
                  ? resource.type.value
                  : resource.type.value?.folderUri;
              if (!resources) break;
              resources = tryToFileUri(resources);
              if (resources !== undefined) folderUris.push(resources);
          }
      return folderUris;
    }
  );
}
function useWorkspaceUriInputs() {
  var cascadeId = useActiveCascadeId(),
    currentProjectId = useCurrentProjectId(),
    isProject =
      useSelector(selectSidebarProjectEntries).find((item) => item.id === currentProjectId)
        ?.type === "project",
    projectId = isProject && currentProjectId ? currentProjectId : undefined,
    { selectedEnvironment: selectedEnvironment } = useSelectedProjectEnvironment({
      projectId: projectId,
    }),
    projectManagementService = useProjectManagementService(),
    resolvedProjectState = React.useMemo(
      () => (projectId ? projectManagementService.getProjectStateProvider(projectId) : undefined),
      [projectId, projectManagementService]
    );
  resolvedProjectState = useObservableState(resolvedProjectState);
  var workspaceUrisFromConvo = useAgentStateProvider(cascadeId);
  workspaceUrisFromConvo = useObservableSelector(workspaceUrisFromConvo, workspaceUrisSelector);
  var currentWorkspaceUri = useCurrentWorkspaceUri();
  return {
    cascadeId: cascadeId,
    workspaceUrisFromConvo: workspaceUrisFromConvo,
    isProject: isProject,
    resolvedProjectState: resolvedProjectState,
    selectedEnvironment: selectedEnvironment,
    currentWorkspaceUri: currentWorkspaceUri,
  };
}
function findSubstringMatchRanges(startOffset, items) {
  startOffset = startOffset.toLowerCase().indexOf(items);
  if (startOffset !== -1)
    return [
      {
        startOffset: startOffset,
        endOffsetExclusive: startOffset + items.length,
      },
    ];
}
function toMatchRanges(matches) {
  if (matches)
    return matches.map((item) => ({
      startOffset: item.start,
      endOffsetExclusive: item.end,
    }));
}
export function ExtensionCommentsSync() {
  var extensionRouter = useExtensionRouter(),
    extensionBridgeClient = useExtensionBridgeClient(),
    dispatch = useDispatch(),
    selector = useSelector((state) => state.comments),
    ref = React.useRef(false),
    commentsStateJsonRef = React.useRef("{}"),
    ref2 = React.useRef(false);
  React.useEffect(() => {
    if (extensionRouter) {
      extensionRouter.rpc(serviceDesc.method.setComments, async (request) => {
        ref2.current = true;
        if (request.commentsStateJson === commentsStateJsonRef.current) return {};
        ref.current = true;
        commentsStateJsonRef.current = request.commentsStateJson;
        try {
          let commentsState = JSON.parse(request.commentsStateJson);
          dispatch(restoreCommentsState(commentsState));
        } catch (error) {
          console.error("Failed to parse incoming comments", error);
        } finally {
          ref.current = false;
        }
        return {};
      });
    }
  }, [extensionRouter, dispatch]);
  React.useEffect(() => {
    if (extensionBridgeClient && !ref.current) {
      var commentsStateJson = stringifyWithBigInt(selector);
      if (!(
        commentsStateJson === commentsStateJsonRef.current ||
        (!ref2.current && commentsStateJson === INITIAL_COMMENTS_STATE_JSON)
      )) {
        commentsStateJsonRef.current = commentsStateJson;
        extensionBridgeClient
          .broadcastComments({
            commentsStateJson: commentsStateJson,
          })
          .catch((error) => {
            console.error("Failed to sync comments to extension", error);
          });
      }
    }
  }, [selector, extensionBridgeClient]);
  return <></>;
}
function handleAnnotationUpdateError(
  error,
  onError,
  cascadeIds,
  { addNotification: addNotification, logEvent: logEvent, recordError: recordError }
) {
  if (!("reportedByCaller" in onError))
    if ("silentErrorId" in onError) recordError(onError.silentErrorId, error);
    else {
      var action = onError.action;
      onError = ANNOTATION_ACTION_VERBS[action];
      var logAnnotationEvent = (eventName) => {
        for (let cascadeId of cascadeIds)
          logEvent(eventName, {
            extra: {
              cascadeId: cascadeId,
              action: action,
            },
          });
      };
      if (connectErrorFrom(error).code === 5) {
        recordError(uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_NOT_FOUND, error);
        addNotification({
          title: `Couldn't ${onError} conversation`,
          message: "This conversation is not on disk. Delete it to remove it from your sidebar.",
          tag: `${action}-conversation-not-found`,
        });
        logAnnotationEvent(analyticsEvents.UPDATE_ANNOTATIONS_CONVERSATION_NOT_FOUND);
      } else {
        recordError(uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_FAILED, error);
        addNotification({
          title: `Failed to ${onError} conversation`,
          tag: `${action}-conversation-error`,
        });
        logAnnotationEvent(analyticsEvents.UPDATE_ANNOTATIONS_ERROR);
      }
    }
}
export function applyTrajectorySummaryUpdate(dispatch, update, agentService) {
  if (update.type === "create") {
    let summary = create(jetskiCortexPb.CascadeTrajectorySummarySchema, {
      summary: update.initialText,
      workspaces: update.workspaceUris.map((workspaceFolderAbsoluteUri) =>
        create(cortexPb.CortexWorkspaceMetadataSchema, {
          workspaceFolderAbsoluteUri: workspaceFolderAbsoluteUri,
        })
      ),
      lastUserInputTime: timestampFromDate(update.createdAt),
      createdTime: timestampFromDate(update.createdAt),
      cloud: update.cloud === true,
      trajectoryMetadata: create(cortexPb.CortexTrajectoryMetadataSchema, {
        projectId: update.projectId,
        environmentId: update.envId,
        workspaceUris: update.workspaceUris,
      }),
    });
    dispatch(
      applyStreamBatch({
        updates: [
          [update.cascadeId, clone(jetskiCortexPb.CascadeTrajectorySummarySchema, summary)],
        ],
        deletes: [],
      })
    );
    if (!update.cloud) {
      agentService
        .writeSummary?.({
          cascadeId: update.cascadeId,
          summary: summary,
        })
        .catch(() => {
          dispatch(
            applyStreamBatch({
              updates: [],
              deletes: [update.cascadeId],
            })
          );
        });
    }
  } else if (update.type === "updateAnnotations")
    dispatch(
      applyOptimisticAnnotation({
        cascadeId: update.cascadeId,
        annotations: update.annotations,
      })
    );
  else if (update.type === "delete")
    dispatch(
      asyncThunk3({
        cascadeId: update.cascadeId,
        agentService: agentService,
      })
    );
  else if (update.type === "updateLastUserPromptTime")
    dispatch(
      applyOptimisticLastUserInputTime({
        cascadeId: update.cascadeId,
        time: update.time,
      })
    );
}
export function useSubConversationsStatus(cascadeId) {
  cascadeId = useBattleModeInfo(cascadeId);
  cascadeId =
    cascadeId?.status === "active" ? cascadeId.subConversationIds : EMPTY_SUB_CONVERSATION_IDS2;
  var anyCascadeRunning = useAnyCascadeRunning(cascadeId);
  if (cascadeId.length !== 0) return anyCascadeRunning ? "running" : "ready";
}
function useHasUnreadSubConversations(cascadeId) {
  var subConversationsStatus = useSubConversationsStatus(cascadeId),
    battleModeInfo = useBattleModeInfo(cascadeId),
    subConversationIds =
      battleModeInfo?.status === "active"
        ? battleModeInfo.subConversationIds
        : EMPTY_SUB_CONVERSATION_IDS2;
  return useSelector((state) => {
    if (subConversationsStatus !== "ready") return false;
    var summaries =
        state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries,
      latestModifiedTime = 0;
    for (let subConversationId of subConversationIds) {
      let lastModifiedTime = summaries[subConversationId]?.lastModifiedTime;
      if (lastModifiedTime?.seconds != null) {
        latestModifiedTime = Math.max(latestModifiedTime, Number(lastModifiedTime.seconds));
      }
    }
    summaries = summaries[cascadeId]?.annotations?.lastUserViewTime;
    state = Math.max(
      summaries?.seconds != null ? Number(summaries.seconds) : 0,
      state.conversation.localLastViewedTimes[cascadeId] ?? 0
    );
    return state === 0 || latestModifiedTime > state;
  });
}
export function useIsBattleConversationUnread(cascadeId) {
  var hasUnreadSubConversations = useHasUnreadSubConversations(cascadeId);
  cascadeId = useBattleId() === cascadeId;
  return hasUnreadSubConversations && !cascadeId;
}
function setupConversationViewingSync({
  subscribeToRoute: subscribeToRoute,
  getCascadeIdParam: getCascadeIdParam,
  getBattleIdParam: getBattleIdParam,
  dispatch: dispatch,
  deps: deps,
}) {
  var getRouteParams = () => {
      var cascadeIdParam = getCascadeIdParam();
      return {
        cascadeId: isPlaceholderCascadeId(cascadeIdParam) ? undefined : cascadeIdParam,
        battleId: getBattleIdParam(),
      };
    },
    syncWindowFocus = () => {
      dispatch(action9(document.hasFocus()));
    };
  dispatch(action7(deps));
  syncWindowFocus();
  dispatch(action8(getRouteParams()));
  var unsubscribeRoute = subscribeToRoute(() => {
      dispatch(action8(getRouteParams()));
    }),
    unsubscribeFocus = subscribeWindowFocus(syncWindowFocus);
  return () => {
    unsubscribeRoute();
    unsubscribeFocus();
  };
}
export function useInsertPromptIntoEditor({
  goToHome: goToHome,
  draftKey: draftKey,
  appendToExisting = false,
  parseScopeItemLinks = true,
  selectFirstPlaceholder = false,
} = {}) {
  var {
      draftsRef: draftsRef,
      getLexicalEditor: getLexicalEditor,
      isNested: isNested,
    } = React.useContext(InputBoxContext),
    context = React.useContext(InputRegistryContext),
    buildBindings = useBuildBindings(),
    parseClUrl = buildBindings?.critique?.parseClUrl,
    gerritUrlMatcher = buildBindings?.corpHost?.gerritUrlMatcher;
  return React.useCallback(
    (content) => {
      var tokens = parseScopeItemLinks
        ? tokenizeScopeItemLinks(content, {
            parseCritiqueClUrl: parseClUrl,
            gerritUrlMatcher: gerritUrlMatcher,
          })
        : content
          ? [
              {
                type: "text",
                content: content,
              },
            ]
          : [];
      content = tokens.map((item) =>
        item.type === "text"
          ? create(codeiumCommonPb.TextOrScopeItemSchema, {
              chunk: {
                case: "text",
                value: item.content,
              },
            })
          : create(codeiumCommonPb.TextOrScopeItemSchema, {
              chunk: {
                case: "item",
                value: item.scopeItem,
              },
            })
      );
      content = chunksToEditorStateJson(content);
      if (draftKey && draftsRef.current) {
        content = JSON.parse(content);
        let existingDraft = draftsRef.current.get(draftKey);
        if (
          appendToExisting &&
          existingDraft &&
          hasNonEmptyEditorContent(existingDraft.editorStateJson.root)
        ) {
          let root = existingDraft.editorStateJson.root;
          draftsRef.current.set(draftKey, {
            editorStateJson: {
              ...existingDraft.editorStateJson,
              root: {
                ...root,
                children: [...root.children, ...content.root.children],
              },
            },
            media: existingDraft.media,
          });
        } else
          draftsRef.current.set(draftKey, {
            editorStateJson: content,
            media: [],
          });
      }
      goToHome?.();
      content = !isNested && !goToHome;
      var lexicalEditor = getLexicalEditor() ?? (content ? context.getActiveEditor() : null);
      if (lexicalEditor) {
        lexicalEditor.update(() => {
          var rootNode = $getRoot();
          if (!(appendToExisting && rootNode.getTextContent().trim() !== "")) {
            rootNode.clear();
          }
          var paragraphNode = $createParagraphNode();
          rootNode.append(paragraphNode);
          paragraphNode.selectEnd();
          rootNode = $getSelection();
          var nodes = tokens.map((item) =>
            item.type === "text"
              ? $createTextNode(item.content)
              : $createContextScopeMentionNode(item.scopeItem)
          );
          rootNode?.insertNodes(nodes);
          if (selectFirstPlaceholder)
            for (let textNode of getAllTextNodes(paragraphNode))
              if ((paragraphNode = /<[^<>]+>/.exec(textNode.getTextContent()))) {
                textNode.select(paragraphNode.index, paragraphNode.index + paragraphNode[0].length);
                break;
              }
        });
        if (typeof document !== "undefined" && document.hasFocus()) {
          if (typeof window !== "undefined" && window.requestAnimationFrame) {
            window.requestAnimationFrame(() => {
              if (document.hasFocus()) {
                lexicalEditor.focus();
              }
            });
          } else {
            lexicalEditor.focus();
          }
        }
      }
    },
    [
      draftsRef,
      getLexicalEditor,
      isNested,
      context,
      goToHome,
      draftKey,
      appendToExisting,
      parseScopeItemLinks,
      selectFirstPlaceholder,
      parseClUrl,
      gerritUrlMatcher,
    ]
  );
}
function hasNonEmptyEditorContent(root) {
  var children = root.children;
  return children
    ? children.some(hasNonEmptyEditorContent)
    : root.type === "text"
      ? (root.text ?? "").trim() !== ""
      : root.type !== "linebreak";
}
export function PromptDeepLinkHandler() {
  var isDeepLinkEnabled = useFeatureManager().get("enableDeepLinkHandler") ?? false,
    isOnboardingComplete = useIsOnboardingComplete(),
    isSignedIn = useSelector(selectCurrentAuthState)?.state === "signedIn",
    navigateHome = useNavigateHome(),
    getEffectiveProjectId = useGetEffectiveProjectId(),
    undefinedRef = React.useRef(undefined),
    goToHome = React.useCallback(() => {
      var projectId = undefinedRef.current ?? getEffectiveProjectId();
      undefinedRef.current = undefined;
      navigateHome(projectId);
    }, [getEffectiveProjectId, navigateHome]),
    insertPromptIntoEditor = useInsertPromptIntoEditor({
      goToHome: goToHome,
      draftKey: "__home__",
      appendToExisting: true,
      parseScopeItemLinks: false,
    }),
    handleDeepLink = React.useCallback(
      (deepLinkUrl) => {
        if (!hasBlockingModalOpen()) {
          var parsedUrl = tryParseUrl2(deepLinkUrl);
          if (
            !parsedUrl ||
            parsedUrl.hostname !== "teleport" ||
            parsedUrl.pathname !== "/ai_studio"
          ) {
            if (parsedUrl) {
              var promptText = parsedUrl.searchParams.get("prompt") ?? undefined;
              var projectParam =
                parsedUrl.searchParams.get("project") ??
                parsedUrl.searchParams.get("section") ??
                undefined;
            }
            if (promptText === undefined) {
              let queryIndex = deepLinkUrl.indexOf("?");
              if (queryIndex !== -1) {
                deepLinkUrl = new URLSearchParams(deepLinkUrl.substring(queryIndex + 1));
                promptText = deepLinkUrl.get("prompt") ?? undefined;
                projectParam =
                  projectParam ??
                  deepLinkUrl.get("project") ??
                  deepLinkUrl.get("section") ??
                  undefined;
              }
            }
            parsedUrl = !(!parsedUrl || !DEEP_LINK_OPEN_HOSTS.has(parsedUrl.hostname));
            if (promptText !== undefined || parsedUrl) {
              undefinedRef.current = projectParam ? projectParam : undefined;
              if (
                (promptText =
                  promptText === undefined
                    ? ""
                    : promptText
                      ? promptText
                          .replace(/[\u{E0000}-\u{E007F}]/gu, "")
                          .replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "")
                          .replace(/[\u00AD\u180E\u200B-\u200D\u2060-\u2064\uFEFF]/g, "")
                          .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, "")
                      : "")
              )
                insertPromptIntoEditor(promptText);
              else goToHome();
            }
          }
        }
      },
      [goToHome, insertPromptIntoEditor]
    );
  useDeepLinkListener(
    "deepLinkListener",
    isDeepLinkEnabled && isOnboardingComplete && isSignedIn,
    handleDeepLink
  );
  return null;
}
function ExternalLinkConfirmModal({
  isOpen: isOpen,
  uri: uri,
  showAlwaysOpen = false,
  onCancel: onCancel,
  onConfirm: onConfirm,
}) {
  var { copied: copied, copy: copy } = useCopyToClipboard(),
    [checked, handleChange] = React.useState(false),
    id = React.useId(),
    id2 = `${id}-body`;
  id = `${id}-uri`;
  var scheme = URI_SCHEME_REGEX2.exec(uri)?.[0].slice(0, -1).toLowerCase() ?? "",
    title = `Open ${scheme} link?`,
    { head: head, tail: tail } = splitHeadAndTail(uri);
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title={title}
      ariaDescribedBy={`${id2} ${id}`}
      className="max-w-md"
      scrollToBottomOnOpen={false}
    >
      <div
        className="min-w-0"
        data-testid="external-link-confirm-modal"
        onKeyDownCapture={(event) => {
          if (event.repeat) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <p id={id2} className="leading-relaxed text-secondary-foreground">
          This link wants to open an app on your device.
        </p>
        <div
          id={id}
          role="group"
          aria-label={uri}
          title={uri}
          data-testid="external-link-confirm-uri"
          className="mt-3 flex w-full max-w-full min-w-0 items-center overflow-hidden whitespace-nowrap rounded-md bg-muted px-2.5 py-1.5 font-mono text-sm text-foreground"
        >
          <span data-testid="external-link-confirm-uri-head" className="min-w-0 truncate">
            {head}
          </span>
          <span data-testid="external-link-confirm-uri-tail" className="shrink-0">
            {tail}
          </span>
        </div>
        {showAlwaysOpen ? (
          <div data-testid="external-link-confirm-always" className="mt-3">
            <Checkbox
              checked={checked}
              onChange={handleChange}
              label={
                <span>
                  {"Always open"} <code className="font-mono text-xs">{scheme}:</code>
                  {" links without asking"}
                </span>
              }
            />
          </div>
        ) : null}
        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <Button
            size="md"
            variant="ghost"
            className="-ml-1.5 mr-auto"
            icon={<SymbolIcon name={copied ? "check" : "content_copy"} size={16} />}
            data-testid="external-link-confirm-copy"
            onClick={() => {
              copy(uri);
            }}
          >
            {copied ? "Copied" : "Copy link"}
          </Button>
          <Button
            size="md"
            variant="primary"
            data-autofocus="true"
            data-testid="external-link-confirm-cancel"
            onClick={onCancel}
          >
            Cancel
          </Button>
          <Button
            size="md"
            variant="secondary"
            data-testid="external-link-confirm-open"
            onClick={() => {
              onConfirm(showAlwaysOpen && checked);
            }}
          >
            Open link
          </Button>
        </div>
      </div>
    </Modal>
  );
}
function filterAndScoreFastPickItems(items, scorer, inputString) {
  return items
    .filter((item) => scorer.filter(inputString, item))
    .sort(
      (itemA, itemB) =>
        scorer.score(inputString, itemB).score - scorer.score(inputString, itemA).score
    )
    .map((item) => ({
      ...item,
      ...scorer.score(inputString, item),
    }));
}
function noopLegacyContextMenu() {}
export function scoreFuzzyMatch(query, label) {
  if (query.length === 0) return 1e3;
  if (label.length === 0) return 0;
  for (
    var queryIndex = 0, labelIndex = 0, isConsecutive = false, score = 0;
    labelIndex < label.length && queryIndex < query.length;
  ) {
    if (query[queryIndex].toLowerCase() === label[labelIndex].toLowerCase()) {
      score = isConsecutive ? score + 2 : score + 1;
      isConsecutive = true;
      queryIndex++;
    } else isConsecutive = false;
    labelIndex++;
  }
  return (score += Math.max(0, 1 - label.length / 100));
}
export function DevToolingCommandHandlers() {
  var devToolingFeature = useFeatureManager().get("devToolingFeature"),
    resetOnboarding = devToolingFeature?.resetOnboarding,
    resetNux = devToolingFeature?.resetNux;
  useCommandHandler(resetOnboarding ? RESET_ONBOARDING_COMMAND : undefined, () => {
    resetOnboarding?.();
  });
  useCommandHandler(resetNux ? RESET_NUX_COMMAND : undefined, () => {
    resetNux?.();
  });
  return null;
}
export function DiagnosticsCommandHandler() {
  var downloadFeature = useFeatureManager().get("download"),
    context = React.useContext(DiagnosticsServiceContext),
    handleDownloadDiagnostics = React.useCallback(async () => {
      let diagnostics = {};
      if (context)
        try {
          diagnostics.languageServerDiagnostics = JSON.parse(await context.getDiagnostics());
        } catch (error) {
          undefined;
          console.error("Failed to fetch language server diagnostics", error);
        }
      downloadFeature?.downloadText(
        JSON.stringify(diagnostics, null, 2),
        `diagnostics-${Date.now()}.json`
      );
    }, [downloadFeature, context]);
  useCommandHandler("downloadDiagnostics", handleDownloadDiagnostics);
  return null;
}
export function getPanelScopeConversationId(panelScope) {
  switch (panelScope?.kind) {
    case "cascadeId":
      return panelScope.cascadeId;
    case "home":
    case "newConversation":
      return "";
  }
}
export function useTerminalScope(panelScope) {
  var conversationId = getPanelScopeConversationId(panelScope),
    { workspaceUri: envKey, terminalAvailable: terminalAvailable } =
      useWorkspaceScope(conversationId);
  return React.useMemo(
    () =>
      panelScope !== undefined && conversationId !== undefined && terminalAvailable
        ? {
            available: true,
            panelScope: panelScope,
            viewKey: getPanelScopeKey(panelScope),
            conversationId: conversationId,
            envKey: envKey,
          }
        : {
            available: false,
            panelScope: panelScope,
            conversationId: conversationId,
            envKey: envKey,
          },
    [panelScope, conversationId, envKey, terminalAvailable]
  );
}
export function useTerminalFeatureConfig(terminal) {
  var terminalFeature = useFeatureManager().get("terminalFeature");
  ({ terminal: terminal } = useConversationCapabilities(terminal));
  return terminal ? (terminalFeature ?? null) : null;
}
export function useCreateTerminal(conversationId, viewKey) {
  var terminalStore = useTerminalStore(),
    effectiveProjectId = useEffectiveProjectId(),
    featureManager = useFeatureManager(),
    terminalFeatureConfig = useTerminalFeatureConfig(conversationId);
  featureManager = featureManager.get("auxPaneComponent")?.redesignEnabled === true;
  var workspaceUri = useWorkspaceScope(conversationId).workspaceUri,
    currentWorkspaceUri = useCurrentWorkspaceUri(conversationId || undefined),
    workspaceUri2 = useDefaultWorkspaceScope(true, false).workspaceUri,
    effectiveWorkspaceUri = featureManager
      ? workspaceUri
      : isPlaceholderCascadeId(conversationId)
        ? workspaceUri2
        : currentWorkspaceUri
          ? currentWorkspaceUri
          : undefined;
  return React.useCallback(
    async () =>
      terminalFeatureConfig
        ? terminalStore.createTerminal(
            {
              workspaceUri: effectiveWorkspaceUri || undefined,
              conversationId: conversationId || undefined,
              projectId: effectiveProjectId || undefined,
            },
            viewKey
          )
        : null,
    [
      terminalStore,
      effectiveProjectId,
      terminalFeatureConfig,
      effectiveWorkspaceUri,
      conversationId,
      viewKey,
    ]
  );
}
export function useCascadeProjectId(cascadeId) {
  var trajectoryProjectId = useTrajectoryProjectId(cascadeId),
    selector = useSelector((state) =>
      cascadeId ? state.newConvoWorkspace.projectIdsByCascadeId[cascadeId] : undefined
    ),
    optionalTrajectoryProjectId = useOptionalTrajectoryProjectId(
      trajectoryProjectId !== undefined || selector ? undefined : cascadeId
    );
  return trajectoryProjectId || selector || optionalTrajectoryProjectId || undefined;
}
export function useOpenScopedSettings() {
  var openProjectSettings = useOpenProjectSettings(),
    activeCascadeId = useActiveCascadeId(),
    cascadeProjectId = useCascadeProjectId(activeCascadeId),
    validProjectId = useValidProjectId(useCurrentProjectId()),
    targetProjectId = activeCascadeId ? cascadeProjectId : validProjectId,
    permissionsV2InEffect = useAdminSettingsPolicy().permissionsV2InEffect ?? false,
    hasOwningSidecar = useOwningSidecar(targetProjectId).owningSidecar != null,
    { logEvent: logEvent } = useLogEvent();
  activeCascadeId = useProjectManagementService();
  var observableState = useObservableState(
    targetProjectId ? activeCascadeId.getProjectStateProvider(targetProjectId) : undefined
  );
  return React.useCallback(() => {
    var hasPresetOverride = permissionsV2InEffect
        ? (projectSettings) => hasOwningSidecar && permissionPresetV2(projectSettings)
        : hasSecurityPresetV1Override,
      project = observableState?.project;
    hasPresetOverride =
      !!targetProjectId &&
      !!project &&
      !project.isWorkspaceOnly &&
      !project.archived &&
      hasPresetOverride(project.settings);
    logEvent(analyticsEvents.SETTINGS_SCOPE_ROUTED, {
      extra: {
        scope: hasPresetOverride ? "project" : "general",
        inProject: String(!!targetProjectId),
        layout: permissionsV2InEffect ? "v2" : "v1",
      },
    });
    if (hasPresetOverride) {
      openProjectSettings({
        targetProjectId: targetProjectId,
      });
    } else {
      openProjectSettings({
        targetScreen: "General",
      });
    }
  }, [
    openProjectSettings,
    targetProjectId,
    observableState,
    permissionsV2InEffect,
    hasOwningSidecar,
    logEvent,
  ]);
}
function useOpenBottomTerminalPanel() {
  var dispatch = useDispatch(),
    store2 = useStore(),
    store = useTerminalStore(),
    recordError = useRecordError(),
    { logEvent: logEvent } = useLogEvent();
  return React.useCallback(
    async ({ panelScope: panelScope, conversationId: conversationId, envKey: envKey }, source) => {
      logEvent(analyticsEvents.TERMINAL_KEYBINDING_TOGGLE, {
        extra: {
          action: "open",
          source: source,
        },
      });
      dispatch(
        setBottomPanelOpen({
          panelScope: panelScope,
          open: true,
        })
      );
      try {
        await loadScopedTerminals({
          store: store,
          conversationId: conversationId,
          envKey: envKey,
        });
      } catch (error) {
        undefined;
        recordError(uiErrorIds.TERMINAL_RESTORE_FAILED, error);
        return false;
      }
      return selectIsBottomPanelOpen(store2.getState(), panelScope);
    },
    [dispatch, store2, store, recordError, logEvent]
  );
}
export function useToggleBottomTerminalPanel(panelScope) {
  var terminalScope = useTerminalScope(panelScope),
    dispatch = useDispatch(),
    store = useStore(),
    terminalStore = useTerminalStore(),
    { logEvent: logEvent } = useLogEvent(),
    openBottomTerminalPanel = useOpenBottomTerminalPanel(),
    createTerminal = useCreateTerminal(
      terminalScope.conversationId ?? "",
      terminalScope.available ? terminalScope.viewKey : undefined
    );
  return React.useCallback(
    async (source) => {
      if (terminalScope.available) {
        var panelScope = terminalScope.panelScope,
          conversationId = terminalScope.conversationId,
          isBottomPanelOpen = () => selectIsBottomPanelOpen(store.getState(), panelScope);
        if (
          isBottomPanelOpen() &&
          source === "keybinding" &&
          !document.getElementById("bottom-terminal-panel")?.contains(document.activeElement)
        ) {
          let viewActiveTerminalId = terminalStore.getViewActiveTerminalId(terminalScope.viewKey),
            { activeGroup: activeGroup } = getTerminalSplitGroups(
              terminalStore,
              terminalScope,
              viewActiveTerminalId
            ),
            targetTerminalId =
              viewActiveTerminalId && activeGroup?.memberIds.includes(viewActiveTerminalId)
                ? viewActiveTerminalId
                : activeGroup?.anchorId;
          if (targetTerminalId && terminalStore.focus(targetTerminalId)) return;
        }
        if (isBottomPanelOpen()) {
          logEvent(analyticsEvents.TERMINAL_KEYBINDING_TOGGLE, {
            extra: {
              action: "close",
              source: source,
            },
          });
          dispatch(
            setBottomPanelOpen({
              panelScope: panelScope,
              open: false,
            })
          );
        } else {
          var needsPendingCreate = !(
            terminalStore.pendingCreateProviders.get(`new:${conversationId}`)?.getState() ?? false
          );
          if (needsPendingCreate) {
            getPendingCreateProvider(terminalStore, conversationId, "new").setState(true);
          }
          try {
            var didOpen = await openBottomTerminalPanel(terminalScope, source);
          } finally {
            undefined;
            if (needsPendingCreate) {
              getPendingCreateProvider(terminalStore, conversationId, "new").setState(false);
            }
          }
          if (didOpen) {
            var { groups: groups } = getTerminalSplitGroups(terminalStore, terminalScope);
            if (groups.length === 0) {
              await createTerminal();
            }
          }
        }
      }
    },
    [
      terminalScope,
      store,
      terminalStore,
      logEvent,
      dispatch,
      openBottomTerminalPanel,
      createTerminal,
    ]
  );
}
export function useCloseSidePanel() {
  var dispatch = useDispatch(),
    commandsService = useCommandsService(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    isTouchInput = useIsTouchInput();
  return React.useCallback(
    (panelScope) => {
      var shouldFocusInput;
      if ((shouldFocusInput = isAuxPaneRedesignEnabled && !isTouchInput && document.hasFocus())) {
        shouldFocusInput = document.activeElement;
        shouldFocusInput = !(
          shouldFocusInput instanceof HTMLElement &&
          !shouldFocusInput.closest('[data-side-panel-focus-scope="true"]') &&
          (isEditableElement(shouldFocusInput) ||
            shouldFocusInput.closest(".no-focus-agent-input") !== null ||
            isInsideAriaModal(shouldFocusInput))
        );
      }
      dispatch(
        setSidePanelOpen({
          panelScope: panelScope,
          isOpen: false,
        })
      );
      if (shouldFocusInput) {
        commandsService?.executeCommand("focusInput");
      }
    },
    [dispatch, commandsService, isAuxPaneRedesignEnabled, isTouchInput]
  );
}
export function useOpenSidePanel() {
  var dispatch = useDispatch(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    isTouchInput = useIsTouchInput();
  return React.useCallback(
    (panelScope) => {
      dispatch(
        setSidePanelOpen({
          panelScope: panelScope,
          isOpen: true,
        })
      );
      if (!(
        !isAuxPaneRedesignEnabled ||
        isTouchInput ||
        isInsideAriaModal(document.activeElement)
      )) {
        dispatch(
          requestSidePanelFocus({
            panelScope: panelScope,
          })
        );
      }
    },
    [dispatch, isAuxPaneRedesignEnabled, isTouchInput]
  );
}
export function AuxPaneCommandHandlers() {
  var dispatch = useDispatch(),
    panelScope = usePanelScope(),
    isMobileLayout = useIsMobileLayout(),
    store = useStore(),
    getIsSidePanelOpen = useGetIsSidePanelOpen(),
    canMaximize = !useIsSidePanelPopover(),
    openSidePanel = useOpenSidePanel(),
    closeSidePanel = useCloseSidePanel(),
    isAuxPaneEnabled =
      !!panelScope &&
      (!isMobileLayout || (panelScope?.kind === "cascadeId" && panelScope.cascadeId !== "_new"));
  isMobileLayout = React.useCallback(() => {
    if (panelScope && isAuxPaneEnabled) {
      if (getIsSidePanelOpen(panelScope)) {
        closeSidePanel(panelScope);
      } else {
        openSidePanel(panelScope);
      }
    }
  }, [panelScope, isAuxPaneEnabled, getIsSidePanelOpen, openSidePanel, closeSidePanel]);
  var toggleMaximizeAuxPane = React.useCallback(() => {
    if (panelScope && isAuxPaneEnabled && canMaximize)
      if (getIsSidePanelOpen(panelScope)) {
        var isMaximized = selectIsSidePanelMaximized(store.getState());
        dispatch(setSidePanelMaximized(!isMaximized));
      } else {
        openSidePanel(panelScope);
        dispatch(setSidePanelMaximized(true));
      }
  }, [
    dispatch,
    panelScope,
    isAuxPaneEnabled,
    getIsSidePanelOpen,
    canMaximize,
    store,
    openSidePanel,
  ]);
  useCommandHandler(isAuxPaneEnabled ? "toggleAuxPane" : undefined, isMobileLayout);
  useCommandHandler(isAuxPaneEnabled ? "toggleMaximizeAuxPane" : undefined, toggleMaximizeAuxPane);
  return null;
}
export function useTerminalSplitGroups2(scope) {
  var context = React.useContext(TerminalStoreContext),
    listTerminals = useListTerminals(scope);
  scope = React.useMemo(() => (context ? context.splitGroupProvider : undefined), [context]);
  var observableState = useObservableState(scope) ?? EMPTY_SPLIT_GROUPS_MAP;
  return React.useMemo(
    () => buildTerminalSplitGroups(listTerminals, observableState),
    [listTerminals, observableState]
  );
}
export function useAuxPaneTerminalTabs(store, options) {
  var conversationId = getPanelScopeConversationId(store),
    { surface: surface, useWorkspaceScope: useWorkspaceScope } = useSurfaceContext(),
    isAuxTerminalEnabled = surface === "auxPane" && conversationId !== undefined;
  store = React.useContext(TerminalStoreContext);
  var { workspaceUri: workspaceUri, terminalAvailable: terminalAvailable } =
      useWorkspaceScope(conversationId),
    envKey = isAuxTerminalEnabled ? workspaceUri : undefined;
  isAuxTerminalEnabled = isAuxTerminalEnabled && terminalAvailable;
  useLoadAndWatchTerminals(conversationId, envKey, isAuxTerminalEnabled && !!options?.withLoader);
  var groups = useTerminalSplitGroups2(
      isAuxTerminalEnabled
        ? {
            conversationId: conversationId,
            envKey: envKey,
          }
        : undefined
    ),
    tabs = React.useMemo(
      () =>
        groups.length
          ? groups.map((item) => {
              var title = item.title || "Terminal";
              return {
                id: getTerminalTabId(item.groupKey),
                content: {
                  type: "terminal",
                  terminal: {
                    conversationId: conversationId ?? "",
                    terminalUuid: item.groupKey,
                    title:
                      item.memberIds.length >= 2 ? `${title} (${item.memberIds.length})` : title,
                  },
                },
              };
            })
          : EMPTY_TERMINAL_TABS,
      [groups, conversationId]
    ),
    ref = React.useRef({
      store: store,
      groups: groups,
      envKey: envKey,
      conversationId: conversationId,
    });
  ref.current = {
    store: store,
    groups: groups,
    envKey: envKey,
    conversationId: conversationId,
  };
  var closeTab = React.useCallback((tabId) => {
    var terminalTabId = parseTerminalTabId(tabId);
    if (terminalTabId === undefined) return false;
    var latest = ref.current;
    tabId = latest.store;
    var envKey = latest.envKey,
      conversationId = latest.conversationId;
    latest = latest.groups.find(
      (group) => group.groupKey === terminalTabId || group.memberIds.includes(terminalTabId)
    );
    if (tabId && latest) {
      closeTerminalGroup(
        tabId,
        {
          conversationId: conversationId ?? "",
          envKey: envKey,
        },
        terminalTabId
      );
    }
    return true;
  }, []);
  return React.useMemo(
    () => ({
      tabs: tabs,
      closeTab: closeTab,
    }),
    [tabs, closeTab]
  );
}
export function useIsCreatingAuxTerminal(surface) {
  var panelScopeConversationId = getPanelScopeConversationId(surface);
  ({ surface: surface } = useSurfaceContext());
  var isAuxPane = surface === "auxPane" && panelScopeConversationId !== undefined,
    context = React.useContext(TerminalStoreContext);
  surface = React.useMemo(
    () =>
      isAuxPane && context
        ? getPendingCreateProvider(context, panelScopeConversationId, "new")
        : undefined,
    [isAuxPane, context, panelScopeConversationId]
  );
  return useObservableState(surface) ?? false;
}
function useToggleBottomPaneCommand() {
  var dispatch = useDispatch(),
    terminalSurface = useTerminalSurface(),
    panelScope = usePanelScope(),
    terminalFeatureConfig = useTerminalFeatureConfig(getPanelScopeConversationId(panelScope)),
    toggleBottomTerminalPanel = useToggleBottomTerminalPanel(panelScope),
    getIsSidePanelOpen = useGetIsSidePanelOpen(),
    setTabSearchParam = useSetTabSearchParam(),
    { logEvent: logEvent } = useLogEvent(),
    store = useStore(),
    commandsService = useCommandsService(),
    closeSidePanel = useCloseSidePanel(),
    getTabSearchParam = useGetTabSearchParam(),
    { tabs: tabs } = useAuxPaneTerminalTabs(terminalSurface === "auxPane" ? panelScope : undefined),
    latestRef4 = useLatestRef4(tabs);
  tabs = React.useCallback(() => {
    if (panelScope)
      if (terminalSurface === "bottomPanel") toggleBottomTerminalPanel("keybinding");
      else {
        var isSidePanelOpen = getIsSidePanelOpen(panelScope);
        if (terminalSurface === "auxPane") {
          var sidePanelPane = getSidePanelV2Pane(store.getState().sidePanelV2, panelScope),
            terminalTabs = latestRef4.current;
          let tabSearchParam = getTabSearchParam(),
            activeTabId =
              (tabSearchParam &&
              (sidePanelPane?.tabs.some((tab) => tab.id === tabSearchParam) ||
                terminalTabs.some((item) => item.id === tabSearchParam))
                ? tabSearchParam
                : undefined) ?? sidePanelPane?.activeTabId;
          sidePanelPane = terminalTabs.find((item) => item.id === activeTabId);
          if (isSidePanelOpen && sidePanelPane) {
            logEvent(analyticsEvents.TERMINAL_KEYBINDING_TOGGLE, {
              extra: {
                action: "close",
              },
            });
            closeSidePanel(panelScope);
          } else {
            logEvent(analyticsEvents.TERMINAL_KEYBINDING_TOGGLE, {
              extra: {
                action: "open",
              },
            });
            if ((isSidePanelOpen = sidePanelPane ?? terminalTabs[0])) {
              if (!sidePanelPane) {
                setTabSearchParam(isSidePanelOpen.id);
                dispatch(
                  setActiveTab({
                    panelScope: panelScope,
                    tabId: isSidePanelOpen.id,
                  })
                );
              }
              dispatch(
                setSidePanelOpen({
                  panelScope: panelScope,
                  isOpen: true,
                })
              );
            } else {
              commandsService?.executeCommand("openNewTerminalTab");
            }
          }
        } else {
          terminalTabs = getSidePanelPane(store.getState().sidePanel, panelScope)?.activeTabId;
          if (isSidePanelOpen && terminalTabs === "terminal") {
            logEvent(analyticsEvents.TERMINAL_KEYBINDING_TOGGLE, {
              extra: {
                action: "close",
              },
            });
            dispatch(
              setSidePanelOpen({
                panelScope: panelScope,
                isOpen: false,
              })
            );
          } else {
            logEvent(analyticsEvents.TERMINAL_KEYBINDING_TOGGLE, {
              extra: {
                action: "open",
              },
            });
            setTabSearchParam("terminal");
            dispatch(
              setContent2({
                panelScope: panelScope,
                tabId: "terminal",
                content: {
                  type: "terminal",
                  terminal: {
                    conversationId: panelScope.kind === "cascadeId" ? panelScope.cascadeId : "",
                  },
                },
              })
            );
            dispatch(
              setSidePanelOpen({
                panelScope: panelScope,
                isOpen: true,
              })
            );
          }
        }
      }
  }, [
    dispatch,
    latestRef4,
    panelScope,
    getIsSidePanelOpen,
    setTabSearchParam,
    logEvent,
    terminalSurface,
    toggleBottomTerminalPanel,
    store,
    commandsService,
    closeSidePanel,
    getTabSearchParam,
  ]);
  useCommandHandler(panelScope && terminalFeatureConfig ? "toggleBottomPane" : undefined, tabs);
}
export function isAuxPaneDockedOrMaximized(layoutMode) {
  return layoutMode === "docked" || layoutMode === "maximized";
}
export function useAuxPaneLayoutMode() {
  ({
    isOpen: isOpen,
    isMaximized: isMaximized,
    isMobileLayout: isMobileLayout,
    isPopover: isPopover,
  } = {
    isOpen: useIsSidePanelOpen(),
    isMaximized: useSelector(selectIsSidePanelMaximized),
    isMobileLayout: useIsMobileLayout(),
    isPopover: useIsSidePanelPopover(),
  });
  var isPopover, isMobileLayout, isMaximized, isOpen;
  return isOpen
    ? isMobileLayout
      ? "stacked"
      : isPopover
        ? "popover"
        : isMaximized
          ? "maximized"
          : "docked"
    : "closed";
}
export function useSidebarDisplacesAuxPane() {
  var hideSidebar = useFeatureManager().get("sidebarComponent")?.hideSidebar ?? false,
    isSidebarModal = useIsSidebarModal(),
    isDockedOrMaximized = isAuxPaneDockedOrMaximized(useAuxPaneLayoutMode()),
    viewportBreakpoint = useViewportBreakpoint();
  return !isSidebarModal && !hideSidebar && isDockedOrMaximized && viewportBreakpoint < 3;
}
export function useIsSidebarVisible() {
  var selector = useSelector(selectIsSideBarOpen),
    sidebarDisplacesAuxPane = useSidebarDisplacesAuxPane();
  return selector && !sidebarDisplacesAuxPane;
}
function useHostTheme() {
  var [currentHostTheme, setHostTheme] = React.useState(getHostTheme);
  React.useEffect(() => {
    var hostTheme = getHostTheme();
    if (hostTheme !== undefined) {
      setHostTheme(hostTheme);
    }
    return subscribeHostTheme(setHostTheme);
  }, []);
  return currentHostTheme;
}
export function displayResolver2(typeface) {
  switch (typeface) {
    case "system":
      return "System UI";
    case "inter":
      return "Inter";
    case "google-sans":
      return "Google Sans";
  }
}
function isValidTypeface(typeface) {
  return typeface === "system" || typeface === "inter" || typeface === "google-sans";
}
function hasTypefaceLoadError(typeface) {
  if (typeof document.fonts?.[Symbol.iterator] !== "function") return false;
  typeface = typeface === "inter" ? INTER_FONT_FAMILY_NAMES : GOOGLE_SANS_FONT_FAMILY_NAMES;
  for (let fontFace of document.fonts) {
    if (fontFace.status !== "error") continue;
    let familyName = fontFace.family.replace(/^['"]|['"]$/g, "").toLowerCase();
    if (typeface.includes(familyName)) return true;
  }
  return false;
}
function ensureThemeFontsStylesheet() {
  if (typeof document === "undefined") return null;
  var link = document.getElementById("agy-new-themes-fonts");
  if (link instanceof HTMLLinkElement) {
    let state = fontLinkLoadStateMap.get(link);
    if (state) {
      if (link.sheet) {
        state.ready = Promise.resolve(true);
      }
    } else {
      state = {
        ready: Promise.resolve(!!link.sheet),
        loads: new Map(),
      };
      fontLinkLoadStateMap.set(link, state);
    }
    return {
      link: link,
      state: state,
    };
  }
  var element = document.createElement("link");
  element.id = "agy-new-themes-fonts";
  setLinkHrefAndRel(element, THEME_FONTS_STYLESHEET_URL, "stylesheet");
  link = {
    ready: new Promise((resolve) => {
      var abortController = new AbortController();
      element.addEventListener(
        "load",
        () => {
          abortController.abort();
          resolve(true);
        },
        {
          once: true,
          signal: abortController.signal,
        }
      );
      element.addEventListener(
        "error",
        () => {
          abortController.abort();
          fontLinkLoadStateMap.delete(element);
          element.remove();
          resolve(false);
        },
        {
          once: true,
          signal: abortController.signal,
        }
      );
    }),
    loads: new Map(),
  };
  fontLinkLoadStateMap.set(element, link);
  document.head.appendChild(element);
  return {
    link: element,
    state: link,
  };
}
function isTypefaceLoaded(typeface) {
  if (typeof document === "undefined" || typeof document.fonts?.check !== "function") return false;
  var elementById = document.getElementById("agy-new-themes-fonts");
  return elementById instanceof HTMLLinkElement &&
    elementById.sheet &&
    !hasTypefaceLoadError(typeface)
    ? (typeface === "inter" ? INTER_FONT_FACES : GOOGLE_SANS_FLEX_FONT_FACES).every((item) =>
        document.fonts.check(item, "Aa0")
      )
    : false;
}
function loadTypeface(typeface) {
  if (isTypefaceLoaded(typeface)) return Promise.resolve(true);
  var stylesheet = ensureThemeFontsStylesheet();
  if (!stylesheet) return Promise.resolve(false);
  var loadPromise = stylesheet.state.loads.get(typeface);
  if (loadPromise) return loadPromise;
  loadPromise = (async () => {
    return !(await stylesheet.state.ready) ||
      typeof document === "undefined" ||
      typeof document.fonts?.load !== "function" ||
      (
        await Promise.allSettled(
          (typeface === "inter" ? INTER_FONT_FACES : GOOGLE_SANS_FLEX_FONT_FACES).map((item) =>
            document.fonts.load(item, "Aa0")
          )
        )
      ).some((item) => item.status === "rejected")
      ? false
      : isTypefaceLoaded(typeface);
  })().finally(() => {
    stylesheet.state.loads.delete(typeface);
  });
  stylesheet.state.loads.set(typeface, loadPromise);
  return loadPromise;
}
export function displayResolver3(prefValueStrict) {
  return `${prefValueStrict}px`;
}
function applyThemePresetTokens(style, mode, highContrast) {
  var preset = activeThemePresets[mode];
  if (preset && Object.hasOwn(__S.agc[mode], preset)) {
    preset = __S.agc[mode][preset];
    for (let { key: key, strongKey: strongKey, tokens: tokens } of THEME_PRESET_TOKEN_MAPPINGS) {
      let colorValue = (highContrast && strongKey && preset[strongKey]) || preset[key];
      if (colorValue)
        for (var token of tokens) style.setProperty(token, normalizeHexColor(colorValue));
    }
    if ((token = (highContrast && preset.cardStrong) || preset.card)) {
      token = normalizeHexColor(token);
      highContrast = highContrast ? 1 : 0;
      if (mode === "dark") {
        mode = parseFloat(darkOnyxCardMixPercents[highContrast]);
        var onyxMixEntries = [
          ["--onyx-frame", darkOnyxFrameMixPercents],
          ["--onyx-well", darkOnyxWellMixPercents],
          ["--onyx-raised", darkOnyxRaisedMixPercents],
          ["--onyx-selected", darkOnyxSelectedMixPercents],
          ["--onyx-key", darkOnyxKeyMixPercents],
        ];
        for (let [propertyName, mixPercents] of onyxMixEntries) {
          onyxMixEntries =
            Math.round(Math.max(0, parseFloat(mixPercents[highContrast]) - mode) * 10) / 10;
          style.setProperty(
            propertyName,
            onyxMixEntries === 0
              ? token
              : `color-mix(in srgb, #ffffff ${onyxMixEntries}%, ${token})`
          );
        }
      } else
        for (onyxMixEntries of ["--onyx-frame", "--onyx-raised", "--onyx-key"])
          style.setProperty(onyxMixEntries, token);
    }
  }
}
function getUrlTypefaceParam() {
  if (typeof window === "undefined") return null;
  try {
    let typeface = new URLSearchParams(window.location.search).get("typeface");
    if (isValidTypeface(typeface)) return typeface;
  } catch {}
  return null;
}
export function reapplyActiveTheme() {
  if (lastAppliedThemeArgs) {
    applyDocumentTheme(
      lastAppliedThemeArgs.themeData,
      lastAppliedThemeArgs.customSeeds,
      lastAppliedThemeArgs.mode,
      lastAppliedThemeArgs.hasEditor,
      lastAppliedThemeArgs.contrast,
      lastAppliedThemeArgs.fontSize
    );
  }
  for (let listener of themePresetChangeListeners) listener();
}
function getActiveTypeface() {
  return selectedTypeface ?? "google-sans";
}
function reapplyActiveTypeface() {
  if (lastAppliedThemeArgs) {
    applyBodyTypeface(getActiveTypeface());
  }
  for (let listener of typefaceChangeListeners) listener(getActiveTypeface());
}
function clearAppFontScale() {
  if (typeof document !== "undefined") {
    var style = document.documentElement.style;
    style.removeProperty("--app-font-scale");
    style.removeProperty("--font-size");
  }
}
function applyAppFontScale(fontSize2 = fontSize) {
  if (
    typeof document === "undefined" ||
    !lastAppliedThemeArgs ||
    lastAppliedThemeArgs.hasEditor ||
    fontSize2 === 14
  )
    clearAppFontScale();
  else {
    var style = document.documentElement.style;
    style.setProperty("--app-font-scale", String(fontSize2 / 14));
    style.setProperty("--font-size", `${fontSize2}px`);
  }
}
export function registerThemeProviderMount() {
  themeProviderMountCount += 1;
  var isMounted = true;
  return () => {
    if (isMounted) {
      isMounted = false;
      --themeProviderMountCount;
      if (themeProviderMountCount <= 0) {
        themeProviderMountCount = 0;
        lastAppliedThemeArgs = null;
        clearCustomBodyFont();
        clearAppFontScale();
      }
    }
  };
}
export function subscribeThemeStorage(storageService) {
  if (!storageService) return () => {};
  if (activeStorageService !== storageService) {
    themeStorageSubscription?.();
    activeStorageService = storageService;
    themeStorageRefCount = 0;
    let presetsChanged = false;
    var prevTypeface = getActiveTypeface(),
      hasUrlTypeface = getUrlTypefaceParam() !== null;
    let storedTypeface = storageService.get("jetski.typeface");
    if (!hasUrlTypeface && isValidTypeface(storedTypeface)) {
      selectedTypeface = storedTypeface;
    }
    for (let mode of ["light", "dark"]) {
      hasUrlTypeface = storageService.get(`theme-preset-${mode}`);
      if (hasUrlTypeface !== activeThemePresets[mode]) {
        activeThemePresets[mode] = hasUrlTypeface;
        presetsChanged = true;
      }
    }
    prevTypeface = getActiveTypeface() !== prevTypeface;
    if (presetsChanged) {
      reapplyActiveTheme();
      if (prevTypeface) for (let listener of typefaceChangeListeners) listener(getActiveTypeface());
    } else if (prevTypeface) reapplyActiveTypeface();
    themeStorageSubscription = storageService.onDidChange((changes) => {
      var didPresetsChange = false,
        activeTypeface = getActiveTypeface();
      if ("jetski.typeface" in changes) {
        var storedValue = changes["jetski.typeface"];
        if (storedValue === null || storedValue === "") {
          selectedTypeface = null;
        } else {
          if (isValidTypeface(storedValue)) {
            selectedTypeface = storedValue;
          }
        }
      }
      for (let presetMode of ["light", "dark"]) {
        storedValue = `theme-preset-${presetMode}`;
        if (storedValue in changes) {
          storedValue = changes[storedValue] ?? undefined;
          if (storedValue !== activeThemePresets[presetMode]) {
            activeThemePresets[presetMode] = storedValue;
            didPresetsChange = true;
          }
        }
      }
      changes = getActiveTypeface() !== activeTypeface;
      if (didPresetsChange) {
        reapplyActiveTheme();
        if (changes)
          for (let typefaceListener of typefaceChangeListeners)
            typefaceListener(getActiveTypeface());
      } else if (changes) reapplyActiveTypeface();
    });
  }
  themeStorageRefCount += 1;
  var isSubscribed = true;
  return () => {
    if (isSubscribed) {
      isSubscribed = false;
      if (activeStorageService === storageService) {
        --themeStorageRefCount;
        if (themeStorageRefCount <= 0) {
          themeStorageRefCount = 0;
          themeStorageSubscription?.();
          activeStorageService = themeStorageSubscription = undefined;
        }
      }
    }
  };
}
function areHexColorsEqual(colorA, colorB) {
  return (
    !!colorA && normalizeHexColor(colorA).toLowerCase() === normalizeHexColor(colorB).toLowerCase()
  );
}
export function stripDefaultThemeSeeds(seeds, mode) {
  var defaultSeeds = mode === "light" ? defaults : defaults2;
  mode = mode === "light" ? LEGACY_LIGHT_THEME_SEEDS : LEGACY_DARK_THEME_SEEDS;
  var stripIfDefault = (color, defaultColor, legacyColor) =>
    !color || areHexColorsEqual(color, defaultColor) || areHexColorsEqual(color, legacyColor)
      ? undefined
      : color;
  return {
    background: stripIfDefault(seeds?.background, defaultSeeds.background, mode.background),
    foregroundOverride: stripIfDefault(
      seeds?.foregroundOverride,
      defaultSeeds.foreground,
      mode.foreground
    ),
    primary: stripIfDefault(seeds?.primary, defaultSeeds.primary, mode.primary),
    primaryForegroundOverride: seeds?.primaryForegroundOverride || undefined,
    codeForegroundOverride: seeds?.codeForegroundOverride || undefined,
  };
}
export function getTypefaceSnapshot() {
  return getActiveTypeface();
}
export function handlePointerEnter() {
  if (typeof document !== "undefined") {
    if (!(!lastAppliedThemeArgs || lastAppliedThemeArgs.hasEditor || hostFontFamilyOverride)) {
      Promise.allSettled([loadTypeface("inter"), loadTypeface("google-sans")]);
    }
  }
}
function clearCustomBodyFont() {
  fontLoadRequestId += 1;
  if (
    typeof document !== "undefined" &&
    document.body &&
    document.body.hasAttribute("data-agy-font")
  ) {
    document.body.removeAttribute("data-agy-font");
    document.body.style.fontFamily = fontFamily;
  }
}
function applyBodyTypeface(typeface = getActiveTypeface()) {
  if (
    typeof document === "undefined" ||
    typeface === "system" ||
    !lastAppliedThemeArgs ||
    lastAppliedThemeArgs.hasEditor ||
    hostFontFamilyOverride
  )
    clearCustomBodyFont();
  else {
    var requestId = ++fontLoadRequestId,
      setBodyTypeface = () => {
        if (document.body) {
          if (document.body.getAttribute("data-agy-font") !== typeface) {
            document.body.setAttribute("data-agy-font", typeface);
          }
          if (document.body.style.fontFamily !== "") {
            document.body.style.fontFamily = "";
          }
        }
      };
    if (isTypefaceLoaded(typeface)) {
      setBodyTypeface();
    } else {
      loadTypeface(typeface).then((result) => {
        if (
          result &&
          requestId === fontLoadRequestId &&
          getActiveTypeface() === typeface &&
          lastAppliedThemeArgs &&
          !lastAppliedThemeArgs.hasEditor &&
          !hostFontFamilyOverride
        ) {
          setBodyTypeface();
        }
      });
    }
  }
}
export function handleSelect(typeface) {
  if (isValidTypeface(typeface)) {
    var hasChanged = typeface !== getActiveTypeface();
    selectedTypeface = typeface;
    activeStorageService?.store("jetski.typeface", typeface);
    if (hasChanged) {
      reapplyActiveTypeface();
    } else {
      if (
        lastAppliedThemeArgs &&
        typeface !== "system" &&
        typeof document !== "undefined" &&
        document.body?.getAttribute("data-agy-font") !== typeface
      ) {
        applyBodyTypeface(typeface);
      }
    }
  }
}
export function subscribeTypefaceChange(listener) {
  typefaceChangeListeners.add(listener);
  return () => {
    typefaceChangeListeners.delete(listener);
  };
}
function applyOnyxThemePalette(style, themeData, contrastIndex, hostTheme) {
  var palette = THEME_PRESET_PALETTES.get("onyx");
  if (palette) {
    palette = themeData ? palette.dark : palette.light;
    for (let [token, tokenValues] of Object.entries(palette))
      style.setProperty(token, tokenValues[contrastIndex]);
    var surfaceTokens = themeData ? DARK_ONYX_SURFACE_TOKENS : LIGHT_ONYX_SURFACE_TOKENS;
    for (let [surfaceToken, surfaceValue] of Object.entries(surfaceTokens))
      style.setProperty(surfaceToken, surfaceValue);
    if (!themeData) {
      style.setProperty("--onyx-selected", lightOnyxSelectedColors[contrastIndex]);
    }
    var backgroundOverride = hostTheme.background
        ? normalizeHexColor(hostTheme.background)
        : undefined,
      backgroundColor = backgroundOverride ?? palette["--background"][contrastIndex];
    if (backgroundOverride) {
      style.setProperty("--background", backgroundOverride);
      if (themeData) {
        palette = (mixPercent) =>
          `color-mix(in srgb, #ffffff ${mixPercent}, ${backgroundOverride})`;
        style.setProperty("--shell", palette(darkOnyxShellMixPercents[contrastIndex]));
        style.setProperty("--sidebar", palette(darkOnyxShellMixPercents[contrastIndex]));
        style.setProperty("--card", palette(darkOnyxCardMixPercents[contrastIndex]));
        style.setProperty("--glass", palette(darkOnyxCardMixPercents[contrastIndex]));
        style.setProperty("--onyx-frame", palette(darkOnyxFrameMixPercents[contrastIndex]));
        style.setProperty("--onyx-well", palette(darkOnyxWellMixPercents[contrastIndex]));
        style.setProperty("--onyx-raised", palette(darkOnyxRaisedMixPercents[contrastIndex]));
        style.setProperty("--onyx-selected", palette(darkOnyxSelectedMixPercents[contrastIndex]));
        style.setProperty("--onyx-key", palette(darkOnyxKeyMixPercents[contrastIndex]));
      } else {
        palette = (mixPercent) =>
          `color-mix(in srgb, #0a0a0c ${mixPercent}, ${backgroundOverride})`;
        surfaceTokens = `color-mix(in srgb, ${backgroundOverride} 30%, #ffffff)`;
        style.setProperty("--shell", palette(lightOnyxShellMixPercents[contrastIndex]));
        style.setProperty("--sidebar", palette(lightOnyxShellMixPercents[contrastIndex]));
        style.setProperty("--card", surfaceTokens);
        style.setProperty("--glass", surfaceTokens);
        style.setProperty("--onyx-frame", palette(lightOnyxFrameMixPercents[contrastIndex]));
        style.setProperty("--onyx-raised", surfaceTokens);
        style.setProperty("--onyx-key", surfaceTokens);
      }
    }
    var foregroundOverride = hostTheme.foregroundOverride
      ? normalizeHexColor(hostTheme.foregroundOverride)
      : undefined;
    if (foregroundOverride) {
      palette = themeData ? DARK_FOREGROUND_MIX_PERCENTS : LIGHT_FOREGROUND_MIX_PERCENTS;
      surfaceTokens = (mixPercent) =>
        `color-mix(in srgb, ${foregroundOverride} ${mixPercent}, ${backgroundColor})`;
      style.setProperty("--foreground", foregroundOverride);
      style.setProperty("--secondary-foreground", surfaceTokens(palette.secondary[contrastIndex]));
      style.setProperty("--muted-foreground", surfaceTokens(palette.muted[contrastIndex]));
      style.setProperty("--placeholder", surfaceTokens(palette.placeholder[contrastIndex]));
    }
    if ((contrastIndex = hostTheme.primary ? normalizeHexColor(hostTheme.primary) : undefined)) {
      style.setProperty("--primary", contrastIndex);
    }
    if (hostTheme.primaryForegroundOverride) {
      style.setProperty(
        "--primary-foreground",
        normalizeHexColor(hostTheme.primaryForegroundOverride)
      );
    } else {
      if (contrastIndex) {
        themeData = themeData && backgroundColor.startsWith("#") ? backgroundColor : "#0A0A0C";
        contrastIndex = getRelativeLuminance2(contrastIndex);
        hostTheme = 1.05 / (contrastIndex + 0.05);
        contrastIndex = (contrastIndex + 0.05) / (getRelativeLuminance2(themeData) + 0.05);
        style.setProperty(
          "--primary-foreground",
          hostTheme >= contrastIndex ? "#FFFFFF" : themeData
        );
      }
    }
    style.setProperty("--content", backgroundColor);
  }
}
export function getIsOsDark() {
  return typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
    : false;
}
export function resolveThemeMode(options) {
  return options.hostTheme !== undefined
    ? options.hostTheme === "dark"
      ? 3
      : 2
    : options.themeMode === 2 || options.themeMode === 3
      ? options.themeMode
      : (options.isOsDark ?? getIsOsDark())
        ? 3
        : 2;
}
function getSeededHostTheme() {
  if (typeof document !== "undefined") {
    var agThemeSeeded = document.documentElement.dataset.agThemeSeeded;
    return agThemeSeeded === "light" || agThemeSeeded === "dark" ? agThemeSeeded : undefined;
  }
}
export function resolveAppTheme(themeMode) {
  themeMode =
    resolveThemeMode({
      themeMode: themeMode,
    }) === 2
      ? ATOM_ONE_LIGHT_THEME
      : ATOM_ONE_DARK_THEME;
  return {
    ...themeMode,
    colors: {
      ...themeMode.colors,
      ...observableState3.getState(),
    },
  };
}
function convertHexToRgba(customSeeds, alpha) {
  var hex = normalizeHexColor(customSeeds.trim());
  if (!/^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$/.test(hex)) return `rgba(128 128 128 / ${alpha})`;
  customSeeds = parseInt(hex.slice(1, 3), 16);
  var green = parseInt(hex.slice(3, 5), 16);
  hex = parseInt(hex.slice(5, 7), 16);
  return `rgba(${customSeeds} ${green} ${hex} / ${alpha})`;
}
export function computeTintedBackgroundHex(themeMode, customSeeds) {
  themeMode = resolveThemeMode({
    themeMode: themeMode,
  });
  var defaultSeeds = themeMode === 2 ? LEGACY_LIGHT_THEME_SEEDS : LEGACY_DARK_THEME_SEEDS;
  customSeeds = normalizeHexColor(customSeeds?.background || defaultSeeds.background);
  customSeeds = normalizeHexColor(customSeeds);
  var tintHex = normalizeHexColor(themeMode === 3 ? "#ffffff" : "#000000");
  themeMode = parseInt(customSeeds.slice(1, 3), 16);
  defaultSeeds = parseInt(customSeeds.slice(3, 5), 16);
  var bgBlue = parseInt(customSeeds.slice(5, 7), 16);
  customSeeds = parseInt(tintHex.slice(1, 3), 16);
  var tintGreen = parseInt(tintHex.slice(3, 5), 16);
  tintHex = parseInt(tintHex.slice(5, 7), 16);
  defaultSeeds = Math.round(defaultSeeds * 0.975 + tintGreen * 0.025);
  bgBlue = Math.round(bgBlue * 0.975 + tintHex * 0.025);
  return `#${Math.round(themeMode * 0.975 + customSeeds * 0.025)
    .toString(16)
    .padStart(
      2,
      "0"
    )}${defaultSeeds.toString(16).padStart(2, "0")}${bgBlue.toString(16).padStart(2, "0")}`;
}
export function clearVscodeCssVariables() {
  var style = document.documentElement.style;
  for (let propertyName of Array.from(style)) {
    if (propertyName.startsWith("--vscode-")) style.removeProperty(propertyName);
  }
}
function convertCssColorToHex(cssColor) {
  var channels = cssColor.match(/[\d.]+/g)?.map(Number);
  if (!channels || channels.length < 3) return "";
  var [red, green, blue, alpha = 1] = channels;
  if (alpha < 1) return "";
  var scale = cssColor.startsWith("color(") ? 255 : 1;
  return `#${[red, green, blue]
    .map((item) =>
      Math.max(0, Math.min(255, Math.round(item * scale)))
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`;
}
export function resolveCssVarHexColor(cssVarName) {
  if (!getComputedStyle(document.documentElement).getPropertyValue(cssVarName).trim()) return "";
  var element = document.createElement("div");
  element.style.color = `var(${cssVarName})`;
  document.body.appendChild(element);
  cssVarName = getComputedStyle(element).color;
  element.remove();
  return convertCssColorToHex(cssVarName);
}
export function applyDocumentTheme(
  themeData,
  customSeeds,
  mode = 3,
  hasEditor = false,
  contrast = activeThemeContrast,
  g = fontSize
) {
  activeThemeContrast = contrast;
  fontSize = options3.includes(g) ? g : 14;
  lastAppliedThemeArgs = {
    themeData: themeData,
    customSeeds: customSeeds,
    mode: mode,
    hasEditor: hasEditor,
    contrast: contrast,
    fontSize: fontSize,
  };
  g = themeData.colors;
  var h = g["editor.background"] ?? "#1E1E1E",
    k = g["editor.foreground"] ?? "#CCCCCC",
    l = g["sideBar.background"] ?? "rgba(30 30 30 / 0.3)",
    m = g["titleBar.activeBackground"] ?? l;
  if (typeof document !== "undefined") {
    var hostTheme = hasEditor
      ? {
          "--editor-line-number-foreground":
            "var(--vscode-editorLineNumber-foreground, rgba(128 128 128 / 0.5))",
          "--editor-selection-background":
            "var(--vscode-editor-selectionBackground, rgba(128 128 128 / 0.1))",
          "--editor-code-block-background":
            "var(--vscode-textCodeBlock-background, rgba(128 128 128 / 0.1))",
          "--editor-diff-inserted-line-background":
            "var(--vscode-diffEditor-insertedLineBackground, var(--vscode-diffEditor-insertedTextBackground))",
          "--editor-diff-removed-line-background":
            "var(--vscode-diffEditor-removedLineBackground, var(--vscode-diffEditor-removedTextBackground))",
          "--editor-diff-inserted-text-background":
            "var(--vscode-diffEditor-insertedTextBackground)",
          "--editor-diff-removed-text-background": "var(--vscode-diffEditor-removedTextBackground)",
          "--editor-font-family":
            "var(--vscode-editor-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace)",
          "--editor-find-match-background":
            "var(--vscode-editor-findMatchBackground, rgba(234 179 8 / 0.35))",
          "--editor-find-current-background":
            "var(--vscode-editor-findMatchHighlightBackground, rgba(249 115 22 / 0.5))",
          "--editor-find-current-border":
            "var(--vscode-editor-findMatchBorder, rgba(249 115 22 / 0.8))",
          "--editor-comment-selection-background":
            "var(--vscode-diffEditor-selectionBackground, rgba(59 130 246 / 0.2))",
          "--chart-blue": "var(--vscode-charts-blue, #4e9de0)",
          "--chart-green": "var(--vscode-charts-green, #388a34)",
          "--chart-purple": "var(--vscode-charts-purple, #9b59b6)",
          "--chart-yellow": "var(--vscode-charts-yellow, #b5a642)",
          "--chart-orange": "var(--vscode-charts-orange, #d68c45)",
          "--chart-red": "var(--vscode-charts-red, #e51400)",
          "--scrollbar-shadow": "var(--vscode-scrollbar-shadow, #000)",
        }
      : {
          "--editor-line-number-foreground": "var(--muted-foreground)",
          "--editor-code-block-background": "var(--secondary)",
          "--editor-diff-inserted-line-background":
            themeData.uiTheme === "vs-dark"
              ? DARK_DIFF_INSERTED_LINE_BG
              : LIGHT_DIFF_INSERTED_LINE_BG,
          "--editor-diff-removed-line-background":
            themeData.uiTheme === "vs-dark"
              ? DARK_DIFF_REMOVED_LINE_BG
              : LIGHT_DIFF_REMOVED_LINE_BG,
          "--editor-diff-inserted-text-background":
            themeData.uiTheme === "vs-dark"
              ? DARK_DIFF_INSERTED_TEXT_BG
              : LIGHT_DIFF_INSERTED_TEXT_BG,
          "--editor-diff-removed-text-background":
            themeData.uiTheme === "vs-dark"
              ? DARK_DIFF_REMOVED_TEXT_BG
              : LIGHT_DIFF_REMOVED_TEXT_BG,
          "--editor-font-family":
            "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
          "--editor-find-match-background": "rgba(234 179 8 / 0.35)",
          "--editor-find-current-background": "rgba(249 115 22 / 0.5)",
          "--editor-find-current-border": "rgba(249 115 22 / 0.8)",
          "--chart-blue": "#4e9de0",
          "--chart-green": "#388a34",
          "--chart-purple": "#9b59b6",
          "--chart-yellow": "#b5a642",
          "--chart-orange": "#d68c45",
          "--chart-red": "#e51400",
          "--scrollbar-shadow": "#000",
        };
    for (let [cssVarName, cssVarValue] of Object.entries(hostTheme))
      document.documentElement.style.setProperty(cssVarName, cssVarValue);
    hostTheme = hasEditor ? getSeededHostTheme() : undefined;
    if (hostTheme === undefined)
      if (hasEditor) {
        document.documentElement.style.setProperty("--vscode-foreground", k);
        document.documentElement.style.setProperty("--vscode-editor-background", h);
        document.documentElement.style.setProperty("--vscode-sideBar-background", l);
        document.documentElement.style.setProperty("--vscode-titleBar-activeBackground", m);
        for (let [colorKey, colorValue] of Object.entries(g))
          document.documentElement.style.setProperty(
            `--vscode-${colorKey.replace(/\./g, "-")}`,
            colorValue
          );
      } else clearVscodeCssVariables();
    themeData = hostTheme ? hostTheme === "dark" : themeData.uiTheme === "vs-dark";
    document.body.classList.add("theme-standalone");
    document.body.classList.toggle("dark", themeData);
    document.body.classList.toggle("dark-theme", themeData);
    document.body.classList.toggle("theme-dark", themeData);
    document.body.classList.toggle("theme-light", !themeData);
    mode =
      mode !== undefined
        ? resolveThemeMode({
            hostTheme: hostTheme,
            themeMode: mode,
          })
        : themeData
          ? 3
          : 2;
    if (hasEditor) {
      h = "var(--vscode-editor-background)";
      k = "var(--vscode-foreground)";
      g = "var(--vscode-button-background)";
      l = "var(--vscode-button-foreground)";
    } else {
      g = mode === 2 ? LEGACY_LIGHT_THEME_SEEDS : LEGACY_DARK_THEME_SEEDS;
      h = normalizeHexColor(customSeeds?.background || g.background);
      k = normalizeHexColor(customSeeds?.foregroundOverride || g.foreground);
      g = normalizeHexColor(customSeeds?.primary || g.primary);
      if (customSeeds?.primaryForegroundOverride) {
        l = normalizeHexColor(customSeeds.primaryForegroundOverride);
      } else {
        l = getRelativeLuminance2(g);
        m = getRelativeLuminance2(h);
        hostTheme = getRelativeLuminance2(k);
        l = l <= 0.5 ? (hostTheme > m ? k : h) : hostTheme < m ? k : h;
      }
    }
    document.documentElement.style.setProperty("--background", h);
    document.documentElement.style.setProperty("--foreground", k);
    document.documentElement.style.setProperty("--primary", g);
    document.documentElement.style.setProperty("--primary-foreground", l);
    l = mode === 2 ? LIGHT_SEMANTIC_COLORS : DARK_SEMANTIC_COLORS;
    document.documentElement.style.setProperty(
      "--error",
      hasEditor ? `var(--vscode-errorForeground, ${l.error})` : l.error
    );
    document.documentElement.style.setProperty(
      "--warning",
      hasEditor ? `var(--vscode-editorWarning-foreground, ${l.warning})` : l.warning
    );
    document.documentElement.style.setProperty(
      "--link",
      hasEditor ? `var(--vscode-textLink-foreground, ${l.link})` : l.link
    );
    document.documentElement.style.setProperty(
      "--success",
      hasEditor ? `var(--vscode-terminal-ansiGreen, ${l.success})` : l.success
    );
    l = customSeeds?.codeForegroundOverride
      ? normalizeHexColor(customSeeds.codeForegroundOverride)
      : l.code;
    document.documentElement.style.setProperty(
      "--code-foreground",
      hasEditor ? `var(--vscode-textPreformat-foreground, ${l})` : l
    );
    let chartColors = mode === 2 ? LIGHT_CHART_COLORS : DARK_CHART_COLORS;
    VSCODE_CHART_COLOR_NAMES.forEach((item, index) => {
      document.documentElement.style.setProperty(
        `--chart-${index + 1}`,
        hasEditor ? `var(--vscode-charts-${item}, ${chartColors[index]})` : chartColors[index]
      );
    });
    l = (y) => {
      var red = parseInt(y.slice(1, 3), 16),
        green = parseInt(y.slice(3, 5), 16);
      y = parseInt(y.slice(5, 7), 16);
      return red < 5 && green < 5 && y < 5;
    };
    l = h.startsWith("#") && l(h) ? "#050505" : h;
    m = hasEditor ? "var(--vscode-foreground)" : mode === 3 ? "#ffffff" : "#000000";
    hostTheme = CONTRAST_SURFACE_PRESETS[contrast] ?? CONTRAST_SURFACE_PRESETS[1];
    let secondaryPct = themeData ? hostTheme.secondaryDarkPct : hostTheme.secondaryLightPct,
      mutedPct = hostTheme.mutedPct,
      cardBorderPct = themeData ? hostTheme.darkPct : hostTheme.lightPct,
      borderAlpha = themeData ? hostTheme.darkAlpha : hostTheme.lightAlpha;
    document.documentElement.style.setProperty(
      "--secondary",
      `color-mix(in srgb, ${m} ${secondaryPct}, ${l})`
    );
    document.documentElement.style.setProperty(
      "--secondary-foreground",
      `color-mix(in srgb, ${k} 75%, ${l})`
    );
    document.documentElement.style.setProperty(
      "--muted",
      `color-mix(in srgb, ${m} ${mutedPct}, ${l})`
    );
    document.documentElement.style.setProperty(
      "--muted-foreground",
      `color-mix(in srgb, ${k} 50%, ${l})`
    );
    document.documentElement.style.setProperty(
      "--placeholder",
      `color-mix(in srgb, ${k} 30%, ${l})`
    );
    let sidebarBg = `color-mix(in srgb, ${m} ${mutedPct}, ${l})`;
    document.documentElement.style.setProperty("--sidebar", sidebarBg);
    document.documentElement.style.setProperty(
      "--sidebar-secondary",
      `color-mix(in srgb, ${m} ${secondaryPct}, ${sidebarBg})`
    );
    document.documentElement.style.setProperty(
      "--sidebar-muted",
      `color-mix(in srgb, ${m} ${mutedPct}, ${sidebarBg})`
    );
    document.documentElement.style.setProperty("--content", h);
    if (themeData) {
      document.documentElement.style.setProperty(
        "--card",
        `color-mix(in srgb, ${m} ${hostTheme.cardDarkPct}, ${l})`
      );
    } else {
      document.documentElement.style.setProperty("--card", `color-mix(in srgb, ${l} 70%, #ffffff)`);
    }
    document.documentElement.style.setProperty(
      "--card-border",
      `color-mix(in srgb, ${k} ${cardBorderPct}, var(--card))`
    );
    document.documentElement.style.setProperty(
      "--border",
      themeData ? `rgba(255, 255, 255, ${borderAlpha})` : `rgba(0, 0, 0, ${borderAlpha})`
    );
    h = document.documentElement.style;
    h.setProperty("--shell", "var(--background)");
    h.setProperty("--glass", "var(--card)");
    h.setProperty("--glass-border", "var(--border)");
    h.setProperty("--glass-highlight", "transparent");
    k = mode === 2 ? "light" : "dark";
    m =
      (l = !hasEditor) &&
      activeThemePresets[k] === (k === "light" ? "Legacy Light" : "Legacy Dark");
    document.body.toggleAttribute("data-agy-theme", l);
    document.body.toggleAttribute("data-agy-home-glow", l && !m);
    if (l) {
      if (m) {
        h.removeProperty("--scrim");
        h.removeProperty("--home-glow");
        h.setProperty(
          "--shell",
          themeData ? "color-mix(in srgb, #000 38%, var(--background))" : "var(--sidebar)"
        );
        h.setProperty("--onyx-frame", "var(--muted)");
        h.setProperty("--onyx-well", "color-mix(in oklab, var(--secondary) 20%, transparent)");
        h.setProperty("--onyx-raised", "var(--card)");
        h.setProperty(
          "--onyx-selected",
          themeData ? "var(--sidebar-secondary)" : lightOnyxSelectedColors[0]
        );
        h.setProperty("--onyx-key", "var(--secondary)");
      } else {
        var p = contrast === 2 ? 1 : 0;
        hostTheme = DEFAULT_THEME_NAMES[k].includes(activeThemePresets[k] ?? "")
          ? stripDefaultThemeSeeds(customSeeds, k)
          : (customSeeds ?? {});
        applyOnyxThemePalette(h, themeData, p, hostTheme);
        if (!customSeeds?.codeForegroundOverride) {
          h.setProperty(
            "--code-foreground",
            "color-mix(in oklab, var(--secondary-foreground) 65%, var(--primary))"
          );
        }
        h.setProperty(
          "--home-glow",
          `color-mix(in srgb, var(--primary) ${themeData ? "11%" : "10%"}, transparent)`
        );
      }
      ensureThemeFontsStylesheet()?.state.ready ?? Promise.resolve(false);
      h.setProperty(
        "--editor-font-family",
        `'Google Sans Code', ${h.getPropertyValue("--editor-font-family")}`
      );
    } else {
      h.removeProperty("--scrim");
      for (p of ONYX_SURFACE_TOKEN_KEYS) h.removeProperty(p);
      h.removeProperty("--home-glow");
    }
    if (l && !m) {
      applyThemePresetTokens(h, k, contrast === 2);
    }
    if (!hasEditor) {
      customSeeds = h.getPropertyValue("--primary").trim() || g;
      contrast = themeData ? DARK_SELECTION_ALPHAS : LIGHT_SELECTION_ALPHAS;
      h.setProperty(
        "--editor-selection-background",
        convertHexToRgba(customSeeds, contrast.selection)
      );
      h.setProperty(
        "--editor-comment-selection-background",
        convertHexToRgba(customSeeds, contrast.commentAnchor)
      );
    }
    if (hasEditor) {
      clearCustomBodyFont();
      clearAppFontScale();
    } else {
      applyBodyTypeface(getActiveTypeface());
      applyAppFontScale(fontSize);
    }
    document.documentElement.style.colorScheme = mode === 3 ? "dark" : "light";
    document.body.style.color = "var(--foreground)";
    document.body.style.backgroundColor = "var(--body-background, var(--background))";
    document.documentElement.style.fontSize = "16px";
  }
}
export function applyHostFontSettings(fontSettings) {
  if (typeof document !== "undefined") {
    var customFontFamily = fontSettings["font.family"] || fontSettings.fontFamily || "",
      fontFamily2 =
        customFontFamily ||
        'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    if (customFontFamily || !document.body.hasAttribute("data-agy-font"))
      document.body.style.fontFamily = fontFamily2;
    document.documentElement.style.setProperty("--vscode-font-family", fontFamily2);
    fontFamily = fontFamily2;
    if ((hostFontFamilyOverride = customFontFamily)) {
      clearCustomBodyFont();
    } else {
      applyBodyTypeface(getActiveTypeface());
    }
    if (
      (fontSettings =
        fontSettings["editor.font.family"] ||
        fontSettings["editor.fontFamily"] ||
        fontSettings.editorFontFamily)
    ) {
      document.documentElement.style.setProperty("--vscode-editor-font-family", fontSettings);
    }
  }
}
export function useResolvedThemeMode() {
  var themeConfig = useFeatureManager().get("theme"),
    themeMode = useThemeMode(),
    osColorScheme = useOsColorScheme(),
    hostTheme = useHostTheme();
  return resolveThemeMode({
    hostTheme: (themeConfig?.mode ?? "local") === "host" ? hostTheme : undefined,
    themeMode: themeMode,
    isOsDark: osColorScheme === "dark",
  });
}
export function ToggleThemeCommandHandler() {
  var a = useFeatureManager().get("theme"),
    resolvedThemeMode = useResolvedThemeMode(),
    updateThemeMode = useUpdateThemeMode();
  a = a?.mode === "host";
  var handleToggleTheme = React.useCallback(() => {
    updateThemeMode(resolvedThemeMode === 3 ? 2 : 3);
  }, [resolvedThemeMode, updateThemeMode]);
  useCommandHandler(a ? undefined : "toggleTheme", handleToggleTheme);
  return null;
}
function isValidPinnedAuxTab(value) {
  return value && typeof value === "object"
    ? value.kind === "review"
      ? true
      : value.kind === "sidecar"
        ? typeof value.sidecarId === "string" &&
          typeof value.path === "string" &&
          typeof value.title === "string"
        : false
    : false;
}
function parsePinnedAuxTabs(raw) {
  raw = JSON.parse(raw);
  return Array.isArray(raw) ? raw.filter(isValidPinnedAuxTab) : [];
}
function getPinnedTabId(item) {
  return item.kind === "review"
    ? reviewChanges
    : `${tabIdPrefixes.sidecarView}${item.sidecarId}__${item.path}`;
}
export function useAuxPanePinnedTabs() {
  var [pins, setPins] = usePersistentState(
      "aux-pane-v2-pinned-tabs",
      JSON.stringify,
      parsePinnedAuxTabs,
      DEFAULT_PINNED_AUX_TABS
    ),
    pin = React.useCallback(
      (tab) => {
        setPins((prevPins) => {
          var pinnedTabId = getPinnedTabId(tab);
          return prevPins.some((item) => getPinnedTabId(item) === pinnedTabId)
            ? prevPins
            : [...prevPins, tab];
        });
      },
      [setPins]
    ),
    unpin = React.useCallback(
      (tabId) => {
        setPins((currentPins) => currentPins.filter((item) => getPinnedTabId(item) !== tabId));
      },
      [setPins]
    );
  return {
    pins: pins,
    pin: pin,
    unpin: unpin,
  };
}
export function toPinnableTabDescriptor(tab, sidecarViews = []) {
  if (tab.content.type === "reviewChanges")
    return {
      kind: "review",
    };
  if (tab.content.type === "sidecarView") {
    let sidecarView = tab.content.sidecarView,
      title = sidecarView.title;
    return {
      kind: "sidecar",
      sidecarId: sidecarView.sidecarId,
      path: sidecarView.path,
      title: getSidecarTabTitle(tab.content, sidecarViews) ?? title,
    };
  }
}
export function createCosDashboardContent(inputs) {
  return {
    type: "customView",
    customView: {
      customPaneKey: "chiefOfStaffDashboard",
      serializedInputs: JSON.stringify(inputs),
    },
  };
}
function useConditionalReduxSelector(selector, fallbackValue, enabled) {
  var context = React.useContext(ReactReduxContext),
    store = enabled ? context?.store : undefined;
  return React.useSyncExternalStore(
    store ? store.subscribe : noopExternalStoreSubscribe,
    store ? () => selector(store.getState()) : () => fallbackValue,
    () => fallbackValue
  );
}
export function useIsCoordinator(cascadeId) {
  var b = useFeatureManager().get("coordinatorAgents"),
    isFeatureEnabled = !!b?.enabled;
  b = useObservableState(isFeatureEnabled ? b?.pendingCoordinators : undefined);
  var isPendingCoordinator = isFeatureEnabled && !!cascadeId && !!b?.has(cascadeId);
  b = useConditionalReduxSelector(
    (f) =>
      (f = cascadeId ? getTrajectorySummary(f, cascadeId) : undefined)
        ? isCoordinatorSummary(f)
        : isPendingCoordinator,
    isPendingCoordinator,
    isFeatureEnabled
  );
  return isFeatureEnabled && b;
}
export function useIsBubbleChatMode(cascadeId) {
  var bubbleChat = useFeatureManager().get("conversationView")?.bubbleChat ?? false;
  return useIsCoordinator(cascadeId) || bubbleChat;
}
function useCoordinatorDashboardTab(panelScope) {
  var featureManager = useFeatureManager(),
    cascadeId = panelScope?.kind === "cascadeId" ? panelScope.cascadeId : "",
    isCoordinator =
      useIsCoordinator(cascadeId || undefined) &&
      !!featureManager.get("customSidePanels")?.has("chiefOfStaffDashboard"),
    store = React.useContext(ReactReduxContext)?.store,
    existingContent = React.useSyncExternalStore(
      isCoordinator && store ? store.subscribe : noopAuxDashboardSubscribe,
      () =>
        isCoordinator && store && panelScope
          ? getSidePanelV2Pane(store.getState().sidePanelV2, panelScope)?.tabs.find(
              (tab) => tab.id === id2
            )?.content
          : undefined
    );
  return React.useMemo(
    () =>
      isCoordinator
        ? {
            id: id2,
            content:
              existingContent ??
              createCosDashboardContent({
                cascadeId: cascadeId,
              }),
          }
        : undefined,
    [isCoordinator, existingContent, cascadeId]
  );
}
export function useResolvedPinnedAuxTabs(panelScope, pins) {
  var featureManager = useFeatureManager(),
    isReviewTabEnabled =
      panelScope?.kind === "cascadeId" && (featureManager.get("reviewTab")?.isEnabled ?? true),
    sidecarViews = useSidecarViews(),
    cascadeId = panelScope?.kind === "cascadeId" ? panelScope.cascadeId : "",
    coordinatorDashboardTab = useCoordinatorDashboardTab(panelScope);
  return React.useMemo(() => {
    if (pins.length === 0 && !coordinatorDashboardTab) return EMPTY_PINNED_AUX_TABS;
    var resolvedTabs = pins.flatMap((item) => {
      if (item.kind === "review")
        return isReviewTabEnabled
          ? [
              {
                id: reviewChanges,
                content: {
                  type: "reviewChanges",
                  reviewChanges: {
                    cascadeId: cascadeId,
                  },
                },
              },
            ]
          : [];
      var sidecarView = sidecarViews.find(
        (item2) => item2.sidecarId === item.sidecarId && item2.path === item.path
      );
      return [
        {
          id: getPinnedTabId(item),
          content: {
            type: "sidecarView",
            sidecarView: {
              sidecarId: item.sidecarId,
              path: item.path,
              url: sidecarView?.url ?? "",
              title: sidecarView?.title ?? item.title,
            },
          },
        },
      ];
    });
    return coordinatorDashboardTab ? [coordinatorDashboardTab, ...resolvedTabs] : resolvedTabs;
  }, [pins, isReviewTabEnabled, sidecarViews, cascadeId, coordinatorDashboardTab]);
}
export function useOpenNewAuxTabView(panelScope) {
  var dispatch = useDispatch(),
    setTabSearchParam = useSetTabSearchParam(),
    openSidePanel = useOpenSidePanel();
  return React.useCallback(() => {
    if (panelScope) {
      dispatch(
        openNewTabView({
          panelScope: panelScope,
        })
      );
      setTabSearchParam(undefined);
      openSidePanel(panelScope);
    }
  }, [dispatch, panelScope, setTabSearchParam, openSidePanel]);
}
function useReopenClosedAuxTab() {
  var dispatch = useDispatch(),
    setTabSearchParam = useSetTabSearchParam(),
    panelScope = usePanelScope(),
    store = useStore(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    logEvent = useFeatureManager(),
    latestRef4 = useLatestRef4(logEvent);
  ({ logEvent: logEvent } = useLogEvent());
  var latestRef42 = useLatestRef4(logEvent);
  ({ pins: logEvent } = useAuxPanePinnedTabs());
  var latestRef43 = useLatestRef4(
      useResolvedPinnedAuxTabs(isAuxPaneRedesignEnabled ? panelScope : undefined, logEvent)
    ),
    findReopenableTab = React.useCallback(
      (n) => {
        if (isAuxPaneRedesignEnabled && panelScope) {
          var cascadeId = getAuxPaneTabCapabilities(latestRef4.current),
            q = new Set(latestRef43.current.map((item) => item.id)),
            t = getSidePanelV2Pane(n.sidePanelV2, panelScope),
            entry = selectInheritedBrowserTabs(n, panelScope);
          q = new Set([
            ...q,
            ...(t?.tabs.map((tab) => tab.id) ?? []),
            ...entry.map((item) => item.id),
          ]);
          t = t?.closedTabs ?? [];
          for (entry = t.length - 1; entry >= 0; entry--) {
            let entry2 = t[entry];
            if (!q.has(entry2.tab.id) && !isAuxTabContentDisabled(entry2.tab.content, cascadeId))
              return {
                entry: entry2,
                targetTreeId: entry2.targetTreeId ?? panelScope,
              };
          }
          if (
            cascadeId.browser &&
            panelScope.kind === "cascadeId" &&
            isBrowserSubagent(n, panelScope.cascadeId) &&
            (cascadeId = resolveRootConversationId(n, panelScope.cascadeId)) &&
            cascadeId !== panelScope.cascadeId
          )
            for (
              cascadeId = {
                kind: "cascadeId",
                cascadeId: cascadeId,
              },
                t = getSidePanelV2Pane(n.sidePanelV2, cascadeId),
                n = new Set([...q, ...(t?.tabs.map((tab) => tab.id) ?? [])]),
                q = t?.closedTabs ?? [],
                t = q.length - 1;
              t >= 0;
              t--
            ) {
              entry = q[t];
              if (
                entry.tab.content.type === "customView" &&
                entry.tab.content.customView?.customPaneKey === "browser" &&
                !n.has(entry.tab.id)
              )
                return {
                  entry: entry,
                  targetTreeId: cascadeId,
                };
            }
        }
      },
      [isAuxPaneRedesignEnabled, panelScope, latestRef4, latestRef43]
    );
  logEvent = React.useCallback(
    () => !!findReopenableTab(store.getState()),
    [findReopenableTab, store]
  );
  return {
    reopenClosedSidePanelTab: React.useCallback(() => {
      if (panelScope) {
        var panelScope2 = findReopenableTab(store.getState());
        if (panelScope2) {
          var entry = panelScope2.entry;
          panelScope2 = panelScope2.targetTreeId;
          latestRef42.current(analyticsEvents.OPEN_AUX_PANE_TAB, {
            extra: {
              tabType: entry.tab.content.type,
              source: "reopen_closed_tab",
              ...(entry.tab.content.type === "customView"
                ? {
                    customPaneKey: entry.tab.content.customView.customPaneKey,
                  }
                : {}),
            },
          });
          var isDifferentScope = panelScope2 !== panelScope;
          dispatch(
            reopenClosedTab(
              isDifferentScope
                ? {
                    panelScope: panelScope2,
                    tabId: entry.tab.id,
                    activate: false,
                    closedInTreeId: panelScope,
                  }
                : {
                    panelScope: panelScope2,
                    tabId: entry.tab.id,
                  }
            )
          );
          if (isDifferentScope) {
            dispatch(
              setActiveTab({
                panelScope: panelScope,
                tabId: entry.tab.id,
              })
            );
          }
          setTabSearchParam(entry.tab.id);
          dispatch(
            setSidePanelOpen({
              panelScope: panelScope,
              isOpen: true,
            })
          );
        }
      }
    }, [panelScope, findReopenableTab, store, latestRef42, dispatch, setTabSearchParam]),
    canReopenClosedSidePanelTab: logEvent,
  };
}
function getProjectFolderUris2(project) {
  return (project.projectResources?.resources ?? [])
    .map((item) => getNormalizedFolderUri(item))
    .filter((item) => item !== null);
}
function matchSingleFolderProject(projects, workspaceUri) {
  if (projects !== undefined) {
    if (!workspaceUri) return null;
    try {
      return (
        projects.find((item) => {
          item = getProjectFolderUris2(item.project);
          return item.length === 1 && areUrisEqual(item[0], workspaceUri);
        }) ?? null
      );
    } catch (error) {
      console.error("[PseudoProject] Error matching project:", error);
      return null;
    }
  }
}
export function isGoogle3Project(projectEntry) {
  return projectEntry
    ? (projectEntry.project.projectResources?.resources?.some(
        (resource) => resource.type.case === "google3"
      ) ?? false)
    : false;
}
function filterNonGoogle3Projects(projects) {
  if (projects !== undefined) return projects.filter((item) => !isGoogle3Project(item));
}
export function findProjectByWorkspaceUri(projects, workspaceUri) {
  return matchSingleFolderProject(filterNonGoogle3Projects(projects), workspaceUri);
}
export function resolveWorkspaceTarget(a) {
  var enablePseudoProject = a.enablePseudoProject,
    workspaceUri = a.workspaceUri;
  if (workspaceUri && ((a = findProjectByWorkspaceUri(a.projects, workspaceUri)), a !== undefined))
    return a === null
      ? enablePseudoProject
        ? {
            kind: "pseudoProject",
            workspaceUri: workspaceUri,
          }
        : undefined
      : {
          kind: "project",
          projectId: a.project.id,
        };
}
export function useIsPseudoProjectEnabled() {
  return useFeatureManager().get("pseudoProject")?.enablePseudoProject ?? false;
}
export function usePseudoProjectPayload() {
  return useSelector((state) => state.newConvoResourceSelector?.pseudoProjectPayload);
}
export function useIsPseudoProjectSelected() {
  return useSelector((state) => state.newConvoResourceSelector?.isPseudoProjectSelected ?? false);
}
export function useIsPseudoProjectActive(workspaceUri) {
  var isPseudoProjectEnabled = useIsPseudoProjectEnabled(),
    pseudoProjectPayload = usePseudoProjectPayload(),
    isPseudoProjectSelected = useIsPseudoProjectSelected();
  workspaceUri = workspaceUri ?? pseudoProjectPayload?.workspaceUri;
  return (
    isPseudoProjectEnabled &&
    isPseudoProjectSelected &&
    !!pseudoProjectPayload &&
    !!workspaceUri &&
    pseudoProjectPayload.workspaceUri === workspaceUri
  );
}
export function usePseudoProject(isPseudoProjectSelected) {
  var dispatch = useDispatch(),
    isPseudoProjectEnabled = useIsPseudoProjectEnabled(),
    showPseudoProject = usePseudoProjectPayload(),
    workspaceUri = isPseudoProjectSelected ?? showPseudoProject?.workspaceUri;
  isPseudoProjectSelected = useIsPseudoProjectActive(isPseudoProjectSelected);
  showPseudoProject = useProjectManagementService();
  var storeState = useStoreState(showPseudoProject.projectsStateProvider);
  showPseudoProject = React.useMemo(
    () =>
      isPseudoProjectEnabled && workspaceUri && storeState !== undefined
        ? findProjectByWorkspaceUri(storeState, workspaceUri) == null
        : false,
    [isPseudoProjectEnabled, workspaceUri, storeState]
  );
  var pseudoProjectLabel = React.useMemo(() => getWorkspaceLabel(workspaceUri), [workspaceUri]),
    selectPseudoProject = React.useCallback(() => {
      if (workspaceUri) {
        dispatch(setMagicWorkspaceSelected(false));
        dispatch(
          setPseudoProjectPayload({
            workspaceUri: workspaceUri,
          })
        );
        dispatch(setPseudoProjectSelected(true));
      }
    }, [dispatch, workspaceUri]);
  return {
    showPseudoProject: showPseudoProject,
    isPseudoProjectSelected: isPseudoProjectSelected,
    pseudoProjectLabel: pseudoProjectLabel,
    selectPseudoProject: selectPseudoProject,
  };
}
export function useCustomOpenNewConversation() {
  var goToNewConversation2 = useGoToNewConversation(),
    dispatch = useDispatch(),
    featureManager = useFeatureManager(),
    projectManagementService = useProjectManagementService(),
    [newConversationDefault] = useNewConversationDefault(),
    openNewConversation = featureManager.get("projectsCustomizations")?.openNewConversation,
    handleOpenNewConversation = React.useCallback(
      (projectId, l) => {
        var goToNewConversation = l
          ? (n, p, q) => {
              l(n);
              goToNewConversation2(n, p, q);
            }
          : goToNewConversation2;
        openNewConversation?.({
          goToNewConversation: goToNewConversation,
          turnOnMagicWorkspace: () => dispatch(setMagicWorkspaceSelected(true)),
          selectPseudoProject: (workspaceUri) => {
            goToNewConversation();
            dispatch(setMagicWorkspaceSelected(false));
            dispatch(
              setPseudoProjectPayload({
                workspaceUri: workspaceUri,
              })
            );
            dispatch(setPseudoProjectSelected(true));
          },
          projects: projectManagementService.projectsStateProvider.getState(),
          ideWorkspaceUri: featureManager.get("currentWorkspace")?.workspaceUri ?? undefined,
          enablePseudoProject: featureManager.get("pseudoProject")?.enablePseudoProject ?? false,
          projectId: projectId,
          newConversationDefault: newConversationDefault,
        });
      },
      [
        openNewConversation,
        goToNewConversation2,
        dispatch,
        featureManager,
        projectManagementService,
        newConversationDefault,
      ]
    );
  return openNewConversation ? handleOpenNewConversation : undefined;
}
export function useResolveParentUrl() {
  return React.useCallback((url) => (url ? (prefixParentBaseUrl(url) ?? url) : url), []);
}
export function useIsSidebarRedesignEnabled() {
  return useFeatureManager().get("sidebarRedesign")?.enabled ?? false;
}
export function getAgentBadgeStyle(config) {
  return {
    icon: config?.icon || "smart_toy",
    colorClass: (
      COORDINATOR_COLOR_OPTIONS.find((item) => item.id === config?.color) ??
      COORDINATOR_COLOR_OPTIONS[0]
    ).text,
  };
}
function isStringArray2(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
function isSidebarSectionDisplayState(value) {
  if (!isPlainObject4(value)) return false;
  value = value.onlyShowFirstFewConvos;
  return isPlainObject4(value)
    ? Object.entries(value).every(
        ([key, entryValue]) => typeof key === "string" && typeof entryValue === "boolean"
      )
    : false;
}
export function serializeJson(value) {
  return JSON.stringify(value);
}
function parseStringArrayJson(raw) {
  raw = parseValidatedJson(raw, isStringArray2);
  return raw.success ? raw.data : [];
}
export function parseStringArrayState(raw) {
  raw = parseValidatedJson(raw, isStringArray2);
  return raw.success ? raw.data : [];
}
function serializeSidebarSectionDisplay(state) {
  return JSON.stringify(state);
}
function parseSidebarSectionDisplay(raw) {
  raw = parseValidatedJson(raw, isSidebarSectionDisplayState);
  return raw.success ? raw.data : DEFAULT_SIDEBAR_SECTION_DISPLAY;
}
export function parsePersistedStringArray(raw) {
  raw = parseValidatedJson(raw, isStringArray2);
  return raw.success ? raw.data : [];
}
export function passthroughSerializeString(value) {
  return value;
}
function serializePinnedConvosSort(sortBy) {
  return sortBy;
}
function parsePinnedConversationsSort(raw) {
  return raw === "last_updated" || raw === "last-updated"
    ? "last_updated"
    : raw === "last_user_prompt"
      ? "last_user_prompt"
      : "custom";
}
export function parseProjectsSortBy(raw) {
  return raw === "alphabetical" || raw === "date_added"
    ? "custom"
    : typeof raw === "string" && ["custom", "last_updated", "last_user_prompt"].includes(raw)
      ? raw
      : "last_updated";
}
export function parseProjectsFolderSortBy(raw) {
  return raw === "last_updated" || raw === "last_user_prompt" ? raw : "custom";
}
export function parseConversationsPaletteSortBy(raw) {
  return raw === "last_updated" || raw === "last_user_prompt" ? raw : "last_updated";
}
function serializeProjectsGroupBy(groupBy) {
  return groupBy;
}
export function stringifyJsonValue(value) {
  return JSON.stringify(value);
}
export function parseBooleanString(raw) {
  return raw === "true";
}
export function useSidebarCollapsedSections() {
  return usePersistentState("sidebar_collapsed_sections", serializeJson, parseStringArrayJson, []);
}
export function useCollapsedSectionHeaders() {
  return usePersistentState(
    "sidebar_collapsed_section_headers",
    serializeJson,
    parseStringArrayJson,
    []
  );
}
export function useHiddenPluginViews() {
  return usePersistentState("sidebar_hidden_plugin_views", serializeJson, parseStringArrayJson, []);
}
export function usePluginViewsOrder() {
  return usePersistentState("sidebar_plugin_views_order", serializeJson, parseStringArrayJson, []);
}
export function useSidebarSectionDisplay() {
  return usePersistentState(
    "sidebar_section_display",
    serializeSidebarSectionDisplay,
    parseSidebarSectionDisplay,
    DEFAULT_SIDEBAR_SECTION_DISPLAY
  );
}
export function usePinnedConversationsOrder() {
  return usePersistentState("pinned_conversations_order", serializeJson, parseStringArrayState, []);
}
export function useCoordinatorConversationsOrder() {
  return usePersistentState(
    "coordinator_conversations_order",
    serializeJson,
    parseStringArrayState,
    []
  );
}
export function usePinnedConversationsSort() {
  return usePersistentState(
    "pinned_conversations_sort",
    serializePinnedConvosSort,
    parsePinnedConversationsSort,
    "custom"
  );
}
function getProjectsGroupByStorageKey(isGoogleInternal) {
  return isGoogleInternal ? "projectsGroupByInternal" : "projectsGroupBy";
}
function usePersistedProjectsGroupBy(isGoogleInternal, defaultGroupBy) {
  isGoogleInternal = getProjectsGroupByStorageKey(isGoogleInternal);
  var parseGroupBy = React.useCallback(
    (value) =>
      value === "recency"
        ? "none"
        : value === "environment"
          ? "project"
          : typeof value === "string" &&
              ["project", "repo", "location", "status", "none"].includes(value)
            ? value
            : defaultGroupBy,
    [defaultGroupBy]
  );
  return usePersistentState(
    isGoogleInternal,
    serializeProjectsGroupBy,
    parseGroupBy,
    defaultGroupBy
  );
}
function dedupeArray(items) {
  return [...new Set(items)];
}
function parsePinnedProjectIds(raw) {
  return dedupeArray(parsePersistedStringArray(raw));
}
function isStringArrayRecord(value) {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(isStringArray2)
  );
}
function serializeWorkspaceRowOrder(rowOrder) {
  return JSON.stringify(rowOrder);
}
function parsePinnedWorkspaceRowOrder(raw) {
  raw = parseValidatedJson(raw, isStringArrayRecord);
  return raw.success ? raw.data : emptyPinnedWorkspaceRowOrder;
}
export function usePinnedWorkspaceRowOrder() {
  return usePersistentState(
    "pinned_workspace_row_order",
    serializeWorkspaceRowOrder,
    parsePinnedWorkspaceRowOrder,
    emptyPinnedWorkspaceRowOrder
  );
}
export function useClearPinnedWorkspaceRowOrder() {
  var [, setRowOrder] = usePinnedWorkspaceRowOrder();
  return React.useCallback(
    (projectId) => {
      setRowOrder((prev) => {
        if (projectId === undefined)
          return Object.keys(prev).length === 0 ? prev : emptyPinnedWorkspaceRowOrder;
        if (!(projectId in prev)) return prev;
        prev = {
          ...prev,
        };
        delete prev[projectId];
        return prev;
      });
    },
    [setRowOrder]
  );
}
export function useResetRowOrderOnSortChange(sortBy, setSortBy, shouldReset) {
  var clearPinnedWorkspaceRowOrder = useClearPinnedWorkspaceRowOrder();
  return React.useCallback(
    (nextSortBy) => {
      if (shouldReset && nextSortBy !== sortBy) {
        clearPinnedWorkspaceRowOrder();
      }
      setSortBy(nextSortBy);
    },
    [shouldReset, sortBy, setSortBy, clearPinnedWorkspaceRowOrder]
  );
}
export function usePinnedProjectIds() {
  var [pinnedProjectIds, setRawPinnedProjectIds] = usePersistentState(
      "pinnedProjectIds",
      serializeJson,
      parsePinnedProjectIds,
      []
    ),
    setPinnedProjectIds = React.useCallback(
      (updater) => {
        setRawPinnedProjectIds((prev) =>
          dedupeArray(typeof updater === "function" ? updater(prev) : updater)
        );
      },
      [setRawPinnedProjectIds]
    );
  return [pinnedProjectIds, setPinnedProjectIds];
}
export function useTogglePinnedProject() {
  var [pinnedProjectIds, setPinnedProjectIds] = usePinnedProjectIds(),
    [, setCollapsedSections] = useSidebarCollapsedSections(),
    clearPinnedWorkspaceRowOrder = useClearPinnedWorkspaceRowOrder();
  return React.useCallback(
    (projectId) => {
      var wasPinned = pinnedProjectIds.includes(projectId);
      if (wasPinned) {
        clearPinnedWorkspaceRowOrder(projectId);
      }
      var shouldCollapse = !wasPinned && pinnedProjectIds.length > 0;
      setCollapsedSections((prevCollapsed) =>
        shouldCollapse
          ? prevCollapsed.includes(projectId)
            ? prevCollapsed
            : [...prevCollapsed, projectId]
          : prevCollapsed.filter((item) => item !== projectId)
      );
      setPinnedProjectIds((prevPinned) =>
        wasPinned ? prevPinned.filter((item) => item !== projectId) : [...prevPinned, projectId]
      );
    },
    [pinnedProjectIds, setPinnedProjectIds, setCollapsedSections, clearPinnedWorkspaceRowOrder]
  );
}
export function useProjectsFilterBy(surface = EMPTY_PROJECTS_FILTER_KEYS) {
  var defaultFilterBy = React.useMemo(
      () =>
        surface.length === 0
          ? DEFAULT_PROJECTS_FILTER_BY
          : [...DEFAULT_PROJECTS_FILTER_BY, ...surface],
      [surface]
    ),
    parseFilterBy = React.useCallback(
      (raw) => {
        raw = parseValidatedJson(raw, isStringArray2);
        return raw.success ? raw.data : defaultFilterBy;
      },
      [defaultFilterBy]
    );
  return usePersistentState("projectsFilterBy", serializeJson, parseFilterBy, defaultFilterBy);
}
export function useSidebarAutoPin() {
  return usePersistentState("sidebar_auto_pin", stringifyJsonValue, parseBooleanString, false);
}
function serializeSidebarIdleVisibleLimit(limit) {
  return String(limit);
}
function parseSidebarIdleVisibleLimit(raw) {
  return raw === "10" ? 10 : raw === "all" ? "all" : 5;
}
export function useSidebarIdleVisibleLimit() {
  return usePersistentState(
    "sidebar_idle_visible_limit",
    serializeSidebarIdleVisibleLimit,
    parseSidebarIdleVisibleLimit,
    5
  );
}
export function parseSidebarLastActivityDays(raw) {
  return raw === "any" ? "any" : raw === "7" ? 7 : raw === "14" ? 14 : raw === "21" ? 21 : "unset";
}
export function getConversationGroupId(id) {
  return `convgroup:${id}`;
}
export function normalizeSidebarSectionId(sectionId) {
  return sectionId === "pinned" ||
    sectionId === "section-coordinator" ||
    sectionId?.startsWith("convgroup:")
    ? sectionId
    : "main-section-header";
}
export function buildSidebarFlatItems(isCollapsed) {
  var {
      groups: groups,
      groupBy: groupBy,
      collapsedSectionIds: collapsedSectionIds,
      collapsedSectionHeaderIds: collapsedSectionHeaderIds,
      conversationGroupSections: conversationGroupSections,
      sectionHeader: sectionHeader,
      standaloneHeaderActions: standaloneHeaderActions,
      onlyShowFirstFewConvos: onlyShowFirstFewConvos,
      isMobile: isMobile,
      includePinnedSection: includePinnedSection,
      sortedPinnedIds: sortedPinnedIds,
      includeCoordinatorSection: includeCoordinatorSection,
      sortedCoordinatorIds: sortedCoordinatorIds,
      isInitialLoad: isInitialLoad,
      sectionGapPx = 16,
      pinnedWorkspaces = [],
      pinnedConversationProjectIds: pinnedConversationProjectIds,
      idleVisibleLimit = 5,
      sidebarRedesign = false,
    } = isCollapsed,
    isStatusRedesign = sidebarRedesign && groupBy === "status" && groups.length > 0,
    flatItems = [],
    isSectionHeaderCollapsed = (headerId) =>
      Array.isArray(collapsedSectionHeaderIds)
        ? collapsedSectionHeaderIds.includes(headerId)
        : !!collapsedSectionHeaderIds[headerId],
    isSectionCollapsed = (id) =>
      Array.isArray(collapsedSectionIds)
        ? collapsedSectionIds.includes(id)
        : !!collapsedSectionIds[id];
  if (includeCoordinatorSection) {
    var isCollapsed2 =
      (isCollapsed = isSectionHeaderCollapsed("section-coordinator")) ||
      (isInitialLoad && !sortedCoordinatorIds?.length)
        ? []
        : (sortedCoordinatorIds?.length ?? 0) === 0
          ? [
              {
                type: "empty-placeholder",
                id: "empty-placeholder-section-coordinator",
                groupId: "section-coordinator",
                label: "No coordinators",
                isIndented: false,
              },
            ]
          : (sortedCoordinatorIds ?? []).map((id) => ({
              type: "row",
              id: id,
              cascadeId: id,
              isIndented: false,
              groupId: "section-coordinator",
            }));
    flatItems.push(
      {
        type: "section-header",
        id: "section-coordinator",
        title: "Coordinators",
        isCollapsible: true,
        isCollapsed: isCollapsed,
        collapseId: "section-coordinator",
      },
      ...isCollapsed2,
      {
        type: "spacer",
        id: "spacer-section-coordinator",
        height: isMobile ? 12 : sectionGapPx,
      }
    );
  }
  if (
    (isCollapsed =
      pinnedWorkspaces.length > 0 ||
      (pinnedConversationProjectIds !== undefined &&
        includePinnedSection &&
        sortedPinnedIds.length > 0))
  ) {
    isCollapsed2 = isSectionHeaderCollapsed("pinned");
    flatItems.push({
      type: "section-header",
      id: "section-pinned",
      title: "Pinned",
      isCollapsible: true,
      isCollapsed: isCollapsed2,
      collapseId: "pinned",
    });
    if (!isCollapsed2) {
      var count = pinnedWorkspaces.map((item) => ({
          id: item.id,
          label: item.label,
          icon: item.icon,
          pinnedIds: [],
          items: item.items,
        })),
        I = new Map(count.map((item) => [item.id, item]));
      isCollapsed2 = [];
      for (var isCollapsed3 of includePinnedSection ? sortedPinnedIds : []) {
        var L = pinnedConversationProjectIds?.[isCollapsed3];
        if ((L = L ? I.get(L) : undefined)) {
          L.pinnedIds.push(isCollapsed3);
        } else {
          isCollapsed2.push(isCollapsed3);
        }
      }
      for (var isCollapsed4 of count) {
        isCollapsed3 = isSectionCollapsed(isCollapsed4.id);
        count = isCollapsed4.pinnedIds.length + isCollapsed4.items.length;
        flatItems.push({
          type: "header",
          id: `header-${isCollapsed4.id}`,
          label: isCollapsed4.label,
          count: count,
          icon: isCollapsed4.icon,
          isCollapsed: isCollapsed3,
        });
        if (isCollapsed3) continue;
        if (count === 0) {
          flatItems.push({
            type: "empty-placeholder",
            id: `empty-placeholder-${isCollapsed4.id}`,
            groupId: isCollapsed4.id,
            label: "No conversations yet",
            isIndented: true,
          });
        }
        for (var id of isCollapsed4.pinnedIds)
          flatItems.push({
            type: "row",
            id: id,
            cascadeId: id,
            isIndented: true,
            groupId: "pinned",
            folderId: isCollapsed4.id,
          });
        isCollapsed3 = onlyShowFirstFewConvos[isCollapsed4.id] ?? true;
        count = Math.max(0, 5 - isCollapsed4.pinnedIds.length);
        I = isCollapsed3 ? isCollapsed4.items.slice(0, count) : isCollapsed4.items;
        for (var R of I)
          flatItems.push({
            type: "row",
            id: R.cascadeId,
            cascadeId: R.cascadeId,
            isIndented: true,
            groupId: isCollapsed4.id,
            folderId: isCollapsed4.id,
          });
        if (isCollapsed4.items.length > count) {
          flatItems.push({
            type: "show-more",
            id: `show-more-${isCollapsed4.id}`,
            label: isCollapsed3 ? `Show ${isCollapsed4.items.length - count} More` : "Show Less",
            groupId: isCollapsed4.id,
            isIndented: true,
          });
        }
      }
      for (let id of isCollapsed2)
        flatItems.push({
          type: "row",
          id: id,
          cascadeId: id,
          isIndented: false,
          groupId: "pinned",
        });
    }
    flatItems.push({
      type: "spacer",
      id: "spacer-section-pinned",
      height: isMobile ? 12 : sectionGapPx,
    });
  }
  if (!isCollapsed && includePinnedSection && sortedPinnedIds.length > 0) {
    id = (isCollapsed4 = isSectionHeaderCollapsed("pinned"))
      ? []
      : sortedPinnedIds.map((id) => ({
          type: "row",
          id: id,
          cascadeId: id,
          isIndented: false,
          groupId: "pinned",
        }));
    flatItems.push(
      {
        type: "section-header",
        id: "section-pinned",
        title: sidebarRedesign ? "Pinned" : "Pinned Conversations",
        isCollapsible: true,
        isCollapsed: isCollapsed4,
        collapseId: "pinned",
      },
      ...id,
      {
        type: "spacer",
        id: "spacer-section-pinned",
        height: isMobile ? 12 : sectionGapPx,
      }
    );
  }
  if (conversationGroupSections.length > 0) {
    conversationGroupSections.forEach((item, index) => {
      var collapseId = getConversationGroupId(item.id),
        isCollapsed = isSectionCollapsed(collapseId);
      if (index > 0) {
        flatItems.push({
          type: "spacer",
          id: `spacer-${collapseId}`,
          height: isMobile ? 12 : sectionGapPx,
        });
      }
      flatItems.push({
        type: "section-header",
        id: `header-${collapseId}`,
        title: item.name,
        isCollapsible: true,
        isCollapsed: isCollapsed,
        collapseId: collapseId,
        sortMode: item.sortMode,
      });
      if (!isCollapsed)
        for (let convo of item.items)
          flatItems.push({
            type: "row",
            id: convo.cascadeId,
            cascadeId: convo.cascadeId,
            isIndented: false,
            groupId: collapseId,
          });
    });
    flatItems.push({
      type: "spacer",
      id: "spacer-conversation-groups",
      height: isMobile ? 12 : sectionGapPx,
    });
  }
  if (sectionHeader && !isStatusRedesign) {
    flatItems.push({
      type: "section-header",
      id: "main-section-header",
      title: sectionHeader.title,
      headerActions: sectionHeader.headerActions,
      isCollapsed: sectionHeader.isCollapsed ?? false,
      isCollapsible: true,
      collapseId: "main-section-header",
    });
  }
  isCollapsed4 =
    sectionHeader?.isCollapsed && !isStatusRedesign
      ? groups.filter((item) => item.id === "standalone")
      : groups;
  var emptyReason = sectionHeader?.emptyReason;
  id = groups.some((item) => item.id === "standalone" && item.items.length > 0);
  R =
    (includePinnedSection && sortedPinnedIds.length > 0) ||
    pinnedWorkspaces.some((item) => item.items.length > 0) ||
    conversationGroupSections.some((item) => item.items.length > 0);
  var label =
    emptyReason &&
    !(emptyReason === "noConversations" ? id || R : emptyReason === "noArchived" && id)
      ? SIDEBAR_EMPTY_REASON_LABELS[emptyReason]
      : undefined;
  if (!(
    !label ||
    isStatusRedesign ||
    sectionHeader?.isCollapsed ||
    isCollapsed4.some((item) => item.id !== "standalone")
  )) {
    flatItems.push({
      type: "empty-placeholder",
      id: "empty-placeholder-main-section-header",
      groupId: "main-section-header",
      label: label,
    });
  }
  var isFirstStatusSection = true;
  isCollapsed4.forEach((item) => {
    var isIndented = groupBy !== "none" && !isStatusRedesign,
      W = groups.length > 1 || (groups.length === 1 && item.id !== "all"),
      isCollapsed = isSectionCollapsed(item.id);
    if (item.id === "standalone") {
      isCollapsed = isSectionHeaderCollapsed("standalone");
      if (flatItems.length > 0)
        flatItems.push({
          type: "spacer",
          id: "spacer-section-standalone",
          height: isMobile ? 12 : sectionGapPx,
        });
      flatItems.push({
        type: "section-header",
        id: "section-standalone",
        title: "Conversations",
        headerActions: standaloneHeaderActions,
        isCollapsed: isCollapsed,
        isCollapsible: true,
        collapseId: "standalone",
      });
      if (!isCollapsed)
        item.items.forEach((item2) => {
          flatItems.push({
            type: "row",
            id: item2.cascadeId,
            cascadeId: item2.cascadeId,
            isIndented: false,
            groupId: item.id,
          });
        });
    } else {
      var isCollapsed2 = isStatusRedesign && isSectionHeaderCollapsed(item.id);
      if (W && isStatusRedesign) {
        if (flatItems.length > 0 && flatItems[flatItems.length - 1].type !== "spacer") {
          flatItems.push({
            type: "spacer",
            id: `spacer-before-section-${item.id}`,
            height: isMobile ? 12 : sectionGapPx,
          });
        }
        flatItems.push({
          type: "section-header",
          id: `section-${item.id}`,
          title: item.label,
          headerActions: isFirstStatusSection ? sectionHeader?.headerActions : undefined,
          isCollapsed: isCollapsed2,
          isCollapsible: true,
          collapseId: item.id,
        });
        isFirstStatusSection = false;
      } else {
        if (W) {
          W = flatItems[flatItems.length - 1];
          if (isMobile && W && W.type !== "section-header") {
            flatItems.push({
              type: "spacer",
              id: `spacer-${item.id}`,
              height: 4,
            });
          }
          flatItems.push({
            type: "header",
            id: `header-${item.id}`,
            label: item.label,
            count: item.items.length,
            icon: item.icon,
            isCollapsed: isCollapsed,
          });
        }
      }
      if (!(isStatusRedesign ? isCollapsed2 : isIndented && isCollapsed)) {
        if (item.items.length === 0) {
          if (
            (isCollapsed =
              item.id === "all" && emptyReason
                ? label
                : item.pinnedCount
                  ? `${item.pinnedCount} pinned ${item.pinnedCount === 1 ? "conversation" : "conversations"}`
                  : "No conversations yet")
          ) {
            flatItems.push({
              type: "empty-placeholder",
              id: `empty-placeholder-${item.id}`,
              groupId: item.id,
              label: isCollapsed,
              isIndented: isIndented,
            });
          }
        } else {
          isCollapsed = onlyShowFirstFewConvos[item.id] ?? true;
          isCollapsed2 = isStatusRedesign
            ? item.id === "status-idle"
              ? idleVisibleLimit
              : Number.POSITIVE_INFINITY
            : isIndented
              ? 6
              : 30;
          W = item.items.length > isCollapsed2;
          (isCollapsed ? item.items.slice(0, isCollapsed2) : item.items).forEach((item2) => {
            flatItems.push({
              type: "row",
              id: item2.cascadeId,
              cascadeId: item2.cascadeId,
              isIndented: isIndented,
              groupId: item.id,
            });
          });
          if (W) {
            flatItems.push({
              type: "show-more",
              id: `show-more-${item.id}`,
              label: sidebarRedesign
                ? isCollapsed
                  ? `Show ${item.items.length - isCollapsed2} More`
                  : "Show Less"
                : isCollapsed
                  ? `See all (${item.items.length})`
                  : "See less",
              groupId: item.id,
              isIndented: isIndented,
            });
          }
        }
      }
    }
  });
  return flatItems;
}
function isProjectSidebarSectionId(sectionId) {
  return !(
    sectionId.startsWith("convgroup:") ||
    sectionId.startsWith("status-") ||
    sectionId.startsWith("location-") ||
    sectionId === "standalone" ||
    sectionId === "all" ||
    sectionId === "main-section-header" ||
    sectionId === "pinned"
  );
}
function safeSetAttribute(_element, attrName, value) {
  try {
    setElementPrefixedAttribute(ALLOWED_DOM_ATTR_PREFIXES, _element, attrName, value);
  } catch (error) {
    console.error(`Cannot set attribute ${attrName}:`, error);
  }
}
function ensureCodeWindow() {
  var codeWindow = safeWindow;
  if (typeof codeWindow.vscodeWindowId !== "number") {
    Object.defineProperty(codeWindow, "vscodeWindowId", {
      get: () => 1,
    });
  }
}
function getDebugName(target, _debugNameData) {
  var c = debugNameCache.get(target);
  if (c) return c;
  if ((_debugNameData = computeDebugName(target, _debugNameData))) {
    c = debugNameCounts.get(_debugNameData) ?? 0;
    c++;
    debugNameCounts.set(_debugNameData, c);
    _debugNameData = c === 1 ? _debugNameData : `${_debugNameData}#${c}`;
    debugNameCache.set(target, _debugNameData);
    return _debugNameData;
  }
}
function computeDebugName(target, _debugNameData) {
  var c = debugNameCache.get(target);
  if (c) return c;
  if (_debugNameData.owner) {
    c = _debugNameData.owner;
    var d = ownerNameCache.get(c);
    if (d) c = d;
    else {
      d = (d = c.constructor) ? (d.name === "Object" ? undefined : d.name) : undefined;
      d = d ?? "Object";
      var count = ownerNameCounts.get(d) ?? 0;
      count++;
      ownerNameCounts.set(d, count);
      d = count === 1 ? d : `${d}#${count}`;
      ownerNameCache.set(c, d);
      c = d;
    }
    c += ".";
  } else c = "";
  d = _debugNameData.debugNameSource;
  if (d !== undefined)
    if (typeof d === "function") {
      d = d();
      if (d !== undefined) return c + d;
    } else return c + d;
  d = _debugNameData.referenceFn;
  if (d !== undefined && ((d = getFunctionName2(d)), d !== undefined)) return c + d;
  if (_debugNameData.owner !== undefined) {
    a: {
      _debugNameData = _debugNameData.owner;
      for (let key in _debugNameData)
        if (_debugNameData[key] === target) {
          target = key;
          break a;
        }
      target = undefined;
    }
    if (target !== undefined) return c + target;
  }
}
function getFunctionName2(fn) {
  fn = /\/\*\*\s*@description\s*([^*]*)\*\//.exec(fn.toString());
  return (fn ? fn[1] : undefined)?.trim();
}
function onBugIndicatingError(error) {
  error = Error("BugIndicatingErrorRecovery: " + error);
  onUnexpectedError(error);
  console.error("recovered from an error that indicates a bug", error);
}
function transaction(fn, debugNameFn) {
  debugNameFn = new TransactionImpl(debugNameFn);
  try {
    fn(debugNameFn);
  } finally {
    debugNameFn.finish();
  }
}
function subtransaction(tx, fn, debugNameFn) {
  if (tx) {
    fn(tx);
  } else {
    transaction(fn, debugNameFn);
  }
}
function derived(computeFnOrOwner, computeFn) {
  return computeFn !== undefined
    ? new Derived(
        new DebugNameData(computeFnOrOwner, undefined, computeFn),
        computeFn,
        undefined,
        _equalityComparator
      )
    : new Derived(
        new DebugNameData(undefined, undefined, computeFnOrOwner),
        computeFnOrOwner,
        undefined,
        _equalityComparator
      );
}
function derivedOpts(options, computeFn) {
  return new Derived(
    new DebugNameData(options.owner, options.debugName, options.debugReferenceFn),
    computeFn,
    options.onLastObserverRemoved,
    options.equalsFn ?? _equalityComparator
  );
}
function isObservable(value) {
  return !!value && value.read !== undefined && value.reportChanges !== undefined;
}
export function addDisposableListener2(safeWindow, eventType, handler, options) {
  return new DomListener2(safeWindow, eventType, handler, options);
}
export function openSafeUrlInNewTab(url) {
  windowOpen(safeWindow, sanitizeUrl(url), "_blank", "noopener");
}
function camelCaseToHyphenCase(str) {
  return str.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function readObserverNodeDeriveds(node, reader) {
  for (let derivedNode of node._deriveds) derivedNode.read(reader);
}
function setClassName(_element, className) {
  if (_element instanceof SVGElement || _element instanceof getWindow3(_element).SVGElement) {
    safeSetAttribute(_element, "class", className);
  } else {
    _element.className = className;
  }
}
function forEachClassName(className, reader, callback) {
  if (isObservable(className)) callback(className.read(reader));
  else if (Array.isArray(className))
    for (let item of className) forEachClassName(item, reader, callback);
  else callback(className);
}
function getClassName(className, reader) {
  var result = "";
  forEachClassName(className, reader, (part) => {
    if (part) {
      if (result.length === 0) {
        result = part;
      } else {
        result += " " + part;
      }
    }
  });
  return result;
}
function hasObservable(value) {
  return isObservable(value)
    ? true
    : Array.isArray(value)
      ? value.some((item) => hasObservable(item))
      : false;
}
function convertCssValue(value) {
  return typeof value === "number" ? value + "px" : value;
}
function hasObservableChild(child) {
  return isObservable(child)
    ? true
    : Array.isArray(child)
      ? child.some((item) => hasObservableChild(item))
      : false;
}
function setOrRemoveAttribute(_element, attrName, value) {
  if (value === null || value === undefined) {
    _element.removeAttribute(camelCaseToHyphenCase(attrName));
  } else {
    safeSetAttribute(_element, camelCaseToHyphenCase(attrName), String(value));
  }
}
export function useRegisterNuxInteraction() {
  var agentServiceContext = useAgentServiceContext(),
    recordError = useRecordError();
  return React.useCallback(
    async (nuxId, interactionType) => {
      if (agentServiceContext.registerInteraction)
        try {
          let interaction = create(InteractionSchema, {
            interactionData: {
              case: "nuxInteraction",
              value: create(NUXInteractionSchema, {
                nuxId: nuxId,
                interactionType: interactionType,
              }),
            },
          });
          await agentServiceContext.registerInteraction(interaction);
        } catch (error) {
          undefined;
          recordError(uiErrorIds.NUX_INTERACTION_REGISTER_FAILED, error);
        }
    },
    [agentServiceContext, recordError]
  );
}
export function useHiddenNuxes() {
  var featureManager = useFeatureManager(),
    nuxesConfig = featureManager.get("nuxes"),
    hideAll = nuxesConfig?.hideAll ?? false,
    hiddenUids = nuxesConfig?.hiddenUids,
    available = featureManager.get("remoteControl")?.available ?? false,
    cloud = featureManager.get("remoteAi")?.cloud ?? false;
  return React.useMemo(() => {
    if (hideAll) return "all";
    var uids = [...(hiddenUids ?? [])];
    if (!available) {
      uids.push(38);
    }
    if (!cloud) {
      uids.push(66);
    }
    return uids;
  }, [hideAll, hiddenUids, available, cloud]);
}
export function __initModule() {
  BrowserTerminal = class extends CoreTerminal {
    get linkifier() {
      return this.JSC$13642__linkifier.value;
    }
    get onFocus() {
      return this._onFocus.event;
    }
    get onBlur() {
      return this._onBlur.event;
    }
    get onA11yChar() {
      return this._onA11yCharEmitter.event;
    }
    get onA11yTab() {
      return this._onA11yTabEmitter.event;
    }
    get onWillOpen() {
      return this._onWillOpen.event;
    }
    constructor(options = {}) {
      super(options);
      this.JSC$13642__linkifier = this._register(new MutableDisposable());
      this.browser = browser;
      this._unprocessedDeadKey =
        this._keyPressHandled =
        this._keyDownSeen =
        this._keyDownHandled =
          false;
      this._accessibilityManager = this._register(new MutableDisposable());
      this.JSC$13642__onCursorMove = this._register(new Emitter2());
      this.onCursorMove = this.JSC$13642__onCursorMove.event;
      this._onKey = this._register(new Emitter2());
      this.onKey = this._onKey.event;
      this.JSC$13642__onRender = this._register(new Emitter2());
      this.onRender = this.JSC$13642__onRender.event;
      this.JSC$13642__onSelectionChange = this._register(new Emitter2());
      this.onSelectionChange = this.JSC$13642__onSelectionChange.event;
      this.JSC$13642__onTitleChange = this._register(new Emitter2());
      this.onTitleChange = this.JSC$13642__onTitleChange.event;
      this._onBell = this._register(new Emitter2());
      this._onFocus = this._register(new Emitter2());
      this._onBlur = this._register(new Emitter2());
      this._onA11yCharEmitter = this._register(new Emitter2());
      this._onA11yTabEmitter = this._register(new Emitter2());
      this._onWillOpen = this._register(new Emitter2());
      this._setup();
      this.JSC$13642__decorationService =
        this._instantiationService.createInstance(DecorationService);
      this._instantiationService.setService(IDecorationService, this.JSC$13642__decorationService);
      this.JSC$13642__linkProviderService =
        this._instantiationService.createInstance(LinkProviderService);
      this._instantiationService.setService(
        ILinkProviderService,
        this.JSC$13642__linkProviderService
      );
      this.JSC$13642__linkProviderService.registerLinkProvider(
        this._instantiationService.createInstance(OscLinkProvider)
      );
      this._register(this._inputHandler.onRequestBell(() => this._onBell.fire()));
      this._register(
        this._inputHandler.onRequestRefreshRows((range) =>
          this.refresh(range?.start ?? 0, range?.end ?? this.rows - 1)
        )
      );
      this._register(this._inputHandler.onRequestSendFocus(() => this._reportFocus()));
      this._register(this._inputHandler.onRequestReset(() => this.reset()));
      this._register(
        this._inputHandler.onRequestWindowsOptionsReport((reportType) =>
          this._reportWindowsOptions(reportType)
        )
      );
      this._register(
        this._inputHandler.onColor((colorEvents) => this._handleColorEvent(colorEvents))
      );
      this._register(
        VsEvent.forward(this._inputHandler.onCursorMove, this.JSC$13642__onCursorMove)
      );
      this._register(
        VsEvent.forward(this._inputHandler.onTitleChange, this.JSC$13642__onTitleChange)
      );
      this._register(VsEvent.forward(this._inputHandler.onA11yChar, this._onA11yCharEmitter));
      this._register(VsEvent.forward(this._inputHandler.onA11yTab, this._onA11yTabEmitter));
      this._register(
        this._bufferService.onResize((size) => this._afterResize(size.cols, size.rows))
      );
      this._register(
        toDisposable(() => {
          this._customKeyEventHandler = undefined;
          this.element?.parentNode?.removeChild(this.element);
        })
      );
    }
    _handleColorEvent(events) {
      if (this._themeService)
        for (let event of events) {
          let oscCode = "";
          switch (event.index) {
            case 256:
              events = "foreground";
              oscCode = "10";
              break;
            case 257:
              events = "background";
              oscCode = "11";
              break;
            case 258:
              events = "cursor";
              oscCode = "12";
              break;
            default:
              events = "ansi";
              oscCode = "4;" + event.index;
          }
          switch (event.type) {
            case 0:
              this.coreService.triggerDataEvent(
                `${C0Codes.ESC}]${oscCode};${toRgbString(color.toColorRGB(events === "ansi" ? this._themeService.colors.ansi[event.index] : this._themeService.colors[events]))}${C1_ESCAPED.ST}`
              );
              break;
            case 1:
              if (events === "ansi")
                this._themeService.modifyColors(
                  (colors) => (colors.ansi[event.index] = colorChannels.toColor(...event.color))
                );
              else {
                let colorKey = events;
                this._themeService.modifyColors(
                  (colors) => (colors[colorKey] = colorChannels.toColor(...event.color))
                );
              }
              break;
            case 2:
              this._themeService.restoreColor(event.index);
          }
        }
    }
    _setup() {
      super._setup();
      this._customKeyEventHandler = undefined;
    }
    get buffer() {
      return this.buffers.active;
    }
    focus() {
      if (this.textarea) {
        this.textarea.focus({
          preventScroll: true,
        });
      }
    }
    _handleScreenReaderModeOptionChange(enabled) {
      if (enabled) {
        if (!this._accessibilityManager.value && this._renderService) {
          this._accessibilityManager.value = this._instantiationService.createInstance(
            AccessibilityManager,
            this
          );
        }
      } else {
        this._accessibilityManager.clear();
      }
    }
    _handleTextAreaFocus() {
      if (this.coreService.decPrivateModes.sendFocus) {
        this.coreService.triggerDataEvent(C0Codes.ESC + "[I");
      }
      this.element.classList.add("focus");
      this._showCursor();
      this._onFocus.fire();
    }
    blur() {
      return this.textarea?.blur();
    }
    _handleTextAreaBlur() {
      this.textarea.value = "";
      this.refresh(this.buffer.y, this.buffer.y);
      if (this.coreService.decPrivateModes.sendFocus) {
        this.coreService.triggerDataEvent(C0Codes.ESC + "[O");
      }
      this.element.classList.remove("focus");
      this._onBlur.fire();
    }
    _syncTextArea() {
      if (
        this.textarea &&
        this.buffer.isCursorInViewport &&
        !this._compositionHelper.isComposing &&
        this._renderService
      ) {
        var line = this.buffer.lines.get(this.buffer.ybase + this.buffer.y);
        if (line) {
          var cursorX = Math.min(this.buffer.x, this.cols - 1),
            height = this._renderService.dimensions.css.cell.height;
          line = line.getWidth(cursorX);
          line *= this._renderService.dimensions.css.cell.width;
          var top = this.buffer.y * this._renderService.dimensions.css.cell.height;
          this.textarea.style.left = cursorX * this._renderService.dimensions.css.cell.width + "px";
          this.textarea.style.top = top + "px";
          this.textarea.style.width = line + "px";
          this.textarea.style.height = height + "px";
          this.textarea.style.lineHeight = height + "px";
          this.textarea.style.zIndex = "-5";
        }
      }
    }
    _initGlobal() {
      this._bindKeys();
      this._register(
        addDisposableListener(this.element, "copy", (event) => {
          if (this.hasSelection()) {
            if (event.clipboardData) {
              event.clipboardData.setData("text/plain", this._selectionService.selectionText);
            }
            event.preventDefault();
          }
        })
      );
      var pasteHandler = (event) => {
        var textarea = this.textarea,
          coreService = this.coreService,
          optionsService = this.optionsService;
        event.stopPropagation();
        if (event.clipboardData) {
          event = event.clipboardData.getData("text/plain");
          pasteToTerminal(event, textarea, coreService, optionsService);
        }
      };
      this._register(addDisposableListener(this.textarea, "paste", pasteHandler));
      this._register(addDisposableListener(this.element, "paste", pasteHandler));
      if (browser.isFirefox) {
        this._register(
          addDisposableListener(this.element, "mousedown", (event) => {
            if (event.button === 2) {
              var textarea = this.textarea,
                _selectionService = this._selectionService,
                rightClickSelectsWord = this.options.rightClickSelectsWord;
              moveTextAreaUnderMouseCursor(event, textarea, this.screenElement);
              if (rightClickSelectsWord) {
                _selectionService.rightClickSelect(event);
              }
              textarea.value = _selectionService.selectionText;
              textarea.select();
            }
          })
        );
      } else {
        this._register(
          addDisposableListener(this.element, "contextmenu", (event) => {
            var textarea = this.textarea,
              _selectionService = this._selectionService,
              rightClickSelectsWord = this.options.rightClickSelectsWord;
            moveTextAreaUnderMouseCursor(event, textarea, this.screenElement);
            if (rightClickSelectsWord) {
              _selectionService.rightClickSelect(event);
            }
            textarea.value = _selectionService.selectionText;
            textarea.select();
          })
        );
      }
      if (browser.isLinux) {
        this._register(
          addDisposableListener(this.element, "auxclick", (event) => {
            if (event.button === 1) {
              moveTextAreaUnderMouseCursor(event, this.textarea, this.screenElement);
            }
          })
        );
      }
    }
    _bindKeys() {
      this._register(
        addDisposableListener(this.textarea, "keyup", (event) => this._keyUp(event), true)
      );
      this._register(
        addDisposableListener(this.textarea, "keydown", (event) => this._keyDown(event), true)
      );
      this._register(
        addDisposableListener(this.textarea, "keypress", (event) => this._keyPress(event), true)
      );
      this._register(
        addDisposableListener(this.textarea, "compositionstart", () =>
          this._compositionHelper.compositionstart()
        )
      );
      this._register(
        addDisposableListener(this.textarea, "compositionupdate", (event) =>
          this._compositionHelper.compositionupdate(event)
        )
      );
      this._register(
        addDisposableListener(this.textarea, "compositionend", () =>
          this._compositionHelper.compositionend()
        )
      );
      this._register(
        addDisposableListener(this.textarea, "input", (event) => this._inputEvent(event), true)
      );
      this._register(this.onRender(() => this._compositionHelper.updateCompositionElements()));
    }
    open(parent) {
      if (!parent) throw Error("Terminal requires a parent element.");
      if (!parent.isConnected) {
        this.JSC$13624__logService.debug(
          "Terminal.open was called on an element that was not attached to the DOM"
        );
      }
      if (this.element?.ownerDocument.defaultView && this._coreBrowserService) {
        if (this.element.ownerDocument.defaultView !== this._coreBrowserService.window)
          this._coreBrowserService.window = this.element.ownerDocument.defaultView;
      } else {
        this._document = parent.ownerDocument;
        if (this.options.documentOverride && this.options.documentOverride instanceof Document) {
          this._document = this.optionsService.rawOptions.documentOverride;
        }
        this.element = this._document.createElement("div");
        this.element.dir = "ltr";
        this.element.classList.add("terminal");
        this.element.classList.add("xterm");
        parent.appendChild(this.element);
        var documentFragment = this._document.createDocumentFragment();
        this._viewportElement = this._document.createElement("div");
        this._viewportElement.classList.add("xterm-viewport");
        documentFragment.appendChild(this._viewportElement);
        this.screenElement = this._document.createElement("div");
        this.screenElement.classList.add("xterm-screen");
        this._register(
          addDisposableListener(this.screenElement, "mousemove", (event) =>
            updateColumnSelectClass(this, event)
          )
        );
        this._helperContainer = this._document.createElement("div");
        this._helperContainer.classList.add("xterm-helpers");
        this.screenElement.appendChild(this._helperContainer);
        documentFragment.appendChild(this.screenElement);
        var textarea = (this.textarea = this._document.createElement("textarea"));
        this.textarea.classList.add("xterm-helper-textarea");
        this.textarea.setAttribute("aria-label", __S.K1b);
        if (!browser.isChromeOS) {
          this.textarea.setAttribute("aria-multiline", "false");
        }
        this.textarea.setAttribute("autocorrect", "off");
        this.textarea.setAttribute("autocapitalize", "off");
        this.textarea.setAttribute("spellcheck", "false");
        this.textarea.tabIndex = 0;
        this._register(
          this.optionsService.onSpecificOptionChange(
            "disableStdin",
            () => (textarea.readOnly = this.optionsService.rawOptions.disableStdin)
          )
        );
        this.textarea.readOnly = this.optionsService.rawOptions.disableStdin;
        this._coreBrowserService = this._register(
          this._instantiationService.createInstance(
            CoreBrowserService,
            this.textarea,
            parent.ownerDocument.defaultView ?? window,
            (this._document ?? typeof window !== "undefined") ? window.document : null
          )
        );
        this._instantiationService.setService(ICoreBrowserService, this._coreBrowserService);
        this._register(
          addDisposableListener(this.textarea, "focus", (event) => this._handleTextAreaFocus(event))
        );
        this._register(
          addDisposableListener(this.textarea, "blur", () => this._handleTextAreaBlur())
        );
        this._helperContainer.appendChild(this.textarea);
        this._charSizeService = this._instantiationService.createInstance(
          CharSizeService,
          this._document,
          this._helperContainer
        );
        this._instantiationService.setService(ICharSizeService, this._charSizeService);
        this._themeService = this._instantiationService.createInstance(ThemeService);
        this._instantiationService.setService(IThemeService, this._themeService);
        this.JSC$13642__characterJoinerService =
          this._instantiationService.createInstance(CharacterJoinerService);
        this._instantiationService.setService(
          ICharacterJoinerService,
          this.JSC$13642__characterJoinerService
        );
        this._renderService = this._register(
          this._instantiationService.createInstance(RenderService, this.rows, this.screenElement)
        );
        this._instantiationService.setService(IRenderService, this._renderService);
        this._register(
          this._renderService.onRenderedViewportChange((event) =>
            this.JSC$13642__onRender.fire(event)
          )
        );
        this.onResize((size) => this._renderService.resize(size.cols, size.rows));
        this.JSC$13642__compositionView = this._document.createElement("div");
        this.JSC$13642__compositionView.classList.add("composition-view");
        this._compositionHelper = this._instantiationService.createInstance(
          CompositionHelper,
          this.textarea,
          this.JSC$13642__compositionView
        );
        this._helperContainer.appendChild(this.JSC$13642__compositionView);
        this.JSC$13642__mouseService = this._instantiationService.createInstance(MouseService);
        this._instantiationService.setService(IMouseService, this.JSC$13642__mouseService);
        parent = this.JSC$13642__linkifier.value = this._register(
          this._instantiationService.createInstance(Linkifier2, this.screenElement)
        );
        this.element.appendChild(documentFragment);
        try {
          this._onWillOpen.fire(this.element);
        } catch {}
        if (!this._renderService.hasRenderer()) {
          this._renderService.setRenderer(this._createRenderer());
        }
        this._register(
          this.onCursorMove(() => {
            this._renderService.handleCursorMove();
            this._syncTextArea();
          })
        );
        this._register(this.onResize(() => this._renderService.handleResize(this.cols, this.rows)));
        this._register(this.onBlur(() => this._renderService.handleBlur()));
        this._register(this.onFocus(() => this._renderService.handleFocus()));
        this._viewport = this._register(
          this._instantiationService.createInstance(Viewport, this.element, this.screenElement)
        );
        this._register(
          this._viewport.onRequestScrollLines((amount) => {
            super.scrollLines(amount, false);
            this.refresh(0, this.rows - 1);
          })
        );
        this._selectionService = this._register(
          this._instantiationService.createInstance(
            SelectionService,
            this.element,
            this.screenElement,
            parent
          )
        );
        this._instantiationService.setService(ISelectionService, this._selectionService);
        this._register(
          this._selectionService.onRequestScrollLines((event) =>
            this.scrollLines(event.amount, event.suppressScrollEvent)
          )
        );
        this._register(
          this._selectionService.onSelectionChange(() => this.JSC$13642__onSelectionChange.fire())
        );
        this._register(
          this._selectionService.onRequestRedraw((event) =>
            this._renderService.handleSelectionChanged(
              event.start,
              event.end,
              event.columnSelectMode
            )
          )
        );
        this._register(
          this._selectionService.onLinuxMouseSelection((value) => {
            this.textarea.value = value;
            this.textarea.focus();
            this.textarea.select();
          })
        );
        this._register(
          VsEvent.any(
            this.JSC$13624__onScroll.event,
            this._inputHandler.onScroll
          )(() => {
            this._selectionService.refresh();
            this._viewport?.queueSync();
          })
        );
        this._register(
          this._instantiationService.createInstance(BufferDecorationRenderer, this.screenElement)
        );
        this._register(
          addDisposableListener(this.element, "mousedown", (event) =>
            this._selectionService.handleMouseDown(event)
          )
        );
        if (this.coreMouseService.areMouseEventsActive) {
          this._selectionService.disable();
          this.element.classList.add("enable-mouse-events");
        } else {
          this._selectionService.enable();
        }
        if (this.options.screenReaderMode) {
          this._accessibilityManager.value = this._instantiationService.createInstance(
            AccessibilityManager,
            this
          );
        }
        this._register(
          this.optionsService.onSpecificOptionChange("screenReaderMode", (enabled) =>
            this._handleScreenReaderModeOptionChange(enabled)
          )
        );
        if (this.options.overviewRuler.width) {
          this._overviewRulerRenderer = this._register(
            this._instantiationService.createInstance(
              OverviewRulerRenderer,
              this._viewportElement,
              this.screenElement
            )
          );
        }
        this.optionsService.onSpecificOptionChange("overviewRuler", (overviewRuler) => {
          if (
            !this._overviewRulerRenderer &&
            overviewRuler &&
            this._viewportElement &&
            this.screenElement
          ) {
            this._overviewRulerRenderer = this._register(
              this._instantiationService.createInstance(
                OverviewRulerRenderer,
                this._viewportElement,
                this.screenElement
              )
            );
          }
        });
        this._charSizeService.measure();
        this.refresh(0, this.rows - 1);
        this._initGlobal();
        bindTerminalMouseEvents(this);
      }
    }
    _createRenderer() {
      return this._instantiationService.createInstance(
        DomRenderer,
        this,
        this._document,
        this.element,
        this.screenElement,
        this._viewportElement,
        this._helperContainer,
        this.linkifier
      );
    }
    refresh(start, end) {
      this._renderService?.refreshRows(start, end);
    }
    _showCursor() {
      if (!this.coreService.isCursorInitialized) {
        this.coreService.isCursorInitialized = true;
        this.refresh(this.buffer.y, this.buffer.y);
      }
    }
    scrollLines(amount, suppressScrollEvent) {
      if (this._viewport) {
        this._viewport.scrollLines(amount);
      } else {
        super.scrollLines(amount, suppressScrollEvent);
      }
      this.refresh(0, this.rows - 1);
    }
    scrollToBottom(a) {
      if (a && this._viewport) {
        this._viewport.scrollToLine(this.buffer.ybase, true);
      } else {
        this.scrollLines(this._bufferService.buffer.ybase - this._bufferService.buffer.ydisp);
      }
    }
    scrollToLine(line) {
      line -= this._bufferService.buffer.ydisp;
      if (line !== 0) {
        this.scrollLines(line);
      }
    }
    paste(data) {
      pasteToTerminal(data, this.textarea, this.coreService, this.optionsService);
    }
    attachCustomKeyEventHandler(_customKeyEventHandler) {
      this._customKeyEventHandler = _customKeyEventHandler;
    }
    registerLinkProvider(linkProvider) {
      return this.JSC$13642__linkProviderService.registerLinkProvider(linkProvider);
    }
    get markers() {
      return this.buffer.markers;
    }
    registerMarker(cursorYOffset) {
      return this.buffer.addMarker(this.buffer.ybase + this.buffer.y + cursorYOffset);
    }
    registerDecoration(decorationOptions) {
      return this.JSC$13642__decorationService.registerDecoration(decorationOptions);
    }
    hasSelection() {
      return this._selectionService ? this._selectionService.hasSelection : false;
    }
    select(column, row, length) {
      this._selectionService.setSelection(column, row, length);
    }
    getSelection() {
      return this._selectionService ? this._selectionService.selectionText : "";
    }
    getSelectionPosition() {
      if (this._selectionService && this._selectionService.hasSelection)
        return {
          start: {
            x: this._selectionService.selectionStart[0],
            y: this._selectionService.selectionStart[1],
          },
          end: {
            x: this._selectionService.selectionEnd[0],
            y: this._selectionService.selectionEnd[1],
          },
        };
    }
    clearSelection() {
      this._selectionService?.clearSelection();
    }
    selectAll() {
      this._selectionService?.selectAll();
    }
    selectLines(start, end) {
      this._selectionService?.selectLines(start, end);
    }
    _keyDown(domEvent) {
      this._keyDownHandled = false;
      this._keyDownSeen = true;
      if (this._customKeyEventHandler && this._customKeyEventHandler(domEvent) === false)
        return false;
      var isMacOptionAsMeta = this.browser.isMac && this.options.macOptionIsMeta && domEvent.altKey;
      if (!isMacOptionAsMeta && !this._compositionHelper.keydown(domEvent)) {
        if (this.options.scrollOnUserInput && this.buffer.ybase !== this.buffer.ydisp)
          this.scrollToBottom(true);
        return false;
      }
      if (!(isMacOptionAsMeta || (domEvent.key !== "Dead" && domEvent.key !== "AltGraph"))) {
        this._unprocessedDeadKey = true;
      }
      var applicationCursorKeys = this.coreService.decPrivateModes.applicationCursorKeys,
        isMac = this.browser.isMac,
        macOptionIsMeta = this.options.macOptionIsMeta;
      isMacOptionAsMeta = 0;
      var shouldCancel = false,
        key = undefined,
        modifiers =
          (domEvent.shiftKey ? 1 : 0) |
          (domEvent.altKey ? 2 : 0) |
          (domEvent.ctrlKey ? 4 : 0) |
          (domEvent.metaKey ? 8 : 0);
      switch (domEvent.keyCode) {
        case 0:
          if (domEvent.key === "UIKeyInputUpArrow")
            key = applicationCursorKeys ? C0Codes.ESC + "OA" : C0Codes.ESC + "[A";
          else if (domEvent.key === "UIKeyInputLeftArrow")
            key = applicationCursorKeys ? C0Codes.ESC + "OD" : C0Codes.ESC + "[D";
          else if (domEvent.key === "UIKeyInputRightArrow")
            key = applicationCursorKeys ? C0Codes.ESC + "OC" : C0Codes.ESC + "[C";
          else if (domEvent.key === "UIKeyInputDownArrow")
            key = applicationCursorKeys ? C0Codes.ESC + "OB" : C0Codes.ESC + "[B";
          break;
        case 8:
          key = domEvent.ctrlKey ? "\b" : C0Codes.DEL;
          if (domEvent.altKey) key = C0Codes.ESC + key;
          break;
        case 9:
          if (domEvent.shiftKey) {
            key = C0Codes.ESC + "[Z";
            break;
          }
          key = C0Codes.HT;
          shouldCancel = true;
          break;
        case 13:
          key = domEvent.altKey ? C0Codes.ESC + C0Codes.CR : C0Codes.CR;
          shouldCancel = true;
          break;
        case 27:
          key = C0Codes.ESC;
          if (domEvent.altKey) key = C0Codes.ESC + C0Codes.ESC;
          shouldCancel = true;
          break;
        case 37:
          if (domEvent.metaKey) break;
          key = modifiers
            ? C0Codes.ESC + "[1;" + (modifiers + 1) + "D"
            : applicationCursorKeys
              ? C0Codes.ESC + "OD"
              : C0Codes.ESC + "[D";
          break;
        case 39:
          if (domEvent.metaKey) break;
          key = modifiers
            ? C0Codes.ESC + "[1;" + (modifiers + 1) + "C"
            : applicationCursorKeys
              ? C0Codes.ESC + "OC"
              : C0Codes.ESC + "[C";
          break;
        case 38:
          if (domEvent.metaKey) break;
          key = modifiers
            ? C0Codes.ESC + "[1;" + (modifiers + 1) + "A"
            : applicationCursorKeys
              ? C0Codes.ESC + "OA"
              : C0Codes.ESC + "[A";
          break;
        case 40:
          if (domEvent.metaKey) break;
          key = modifiers
            ? C0Codes.ESC + "[1;" + (modifiers + 1) + "B"
            : applicationCursorKeys
              ? C0Codes.ESC + "OB"
              : C0Codes.ESC + "[B";
          break;
        case 45:
          if (!(domEvent.shiftKey || domEvent.ctrlKey)) key = C0Codes.ESC + "[2~";
          break;
        case 46:
          key = modifiers ? C0Codes.ESC + "[3;" + (modifiers + 1) + "~" : C0Codes.ESC + "[3~";
          break;
        case 36:
          key = modifiers
            ? C0Codes.ESC + "[1;" + (modifiers + 1) + "H"
            : applicationCursorKeys
              ? C0Codes.ESC + "OH"
              : C0Codes.ESC + "[H";
          break;
        case 35:
          key = modifiers
            ? C0Codes.ESC + "[1;" + (modifiers + 1) + "F"
            : applicationCursorKeys
              ? C0Codes.ESC + "OF"
              : C0Codes.ESC + "[F";
          break;
        case 33:
          if (domEvent.shiftKey) isMacOptionAsMeta = 2;
          else
            key = domEvent.ctrlKey
              ? C0Codes.ESC + "[5;" + (modifiers + 1) + "~"
              : C0Codes.ESC + "[5~";
          break;
        case 34:
          if (domEvent.shiftKey) isMacOptionAsMeta = 3;
          else
            key = domEvent.ctrlKey
              ? C0Codes.ESC + "[6;" + (modifiers + 1) + "~"
              : C0Codes.ESC + "[6~";
          break;
        case 112:
          key = modifiers ? C0Codes.ESC + "[1;" + (modifiers + 1) + "P" : C0Codes.ESC + "OP";
          break;
        case 113:
          key = modifiers ? C0Codes.ESC + "[1;" + (modifiers + 1) + "Q" : C0Codes.ESC + "OQ";
          break;
        case 114:
          key = modifiers ? C0Codes.ESC + "[1;" + (modifiers + 1) + "R" : C0Codes.ESC + "OR";
          break;
        case 115:
          key = modifiers ? C0Codes.ESC + "[1;" + (modifiers + 1) + "S" : C0Codes.ESC + "OS";
          break;
        case 116:
          key = modifiers ? C0Codes.ESC + "[15;" + (modifiers + 1) + "~" : C0Codes.ESC + "[15~";
          break;
        case 117:
          key = modifiers ? C0Codes.ESC + "[17;" + (modifiers + 1) + "~" : C0Codes.ESC + "[17~";
          break;
        case 118:
          key = modifiers ? C0Codes.ESC + "[18;" + (modifiers + 1) + "~" : C0Codes.ESC + "[18~";
          break;
        case 119:
          key = modifiers ? C0Codes.ESC + "[19;" + (modifiers + 1) + "~" : C0Codes.ESC + "[19~";
          break;
        case 120:
          key = modifiers ? C0Codes.ESC + "[20;" + (modifiers + 1) + "~" : C0Codes.ESC + "[20~";
          break;
        case 121:
          key = modifiers ? C0Codes.ESC + "[21;" + (modifiers + 1) + "~" : C0Codes.ESC + "[21~";
          break;
        case 122:
          key = modifiers ? C0Codes.ESC + "[23;" + (modifiers + 1) + "~" : C0Codes.ESC + "[23~";
          break;
        case 123:
          key = modifiers ? C0Codes.ESC + "[24;" + (modifiers + 1) + "~" : C0Codes.ESC + "[24~";
          break;
        default:
          if (!domEvent.ctrlKey || domEvent.shiftKey || domEvent.altKey || domEvent.metaKey) {
            if ((isMac && !macOptionIsMeta) || !domEvent.altKey || domEvent.metaKey) {
              if (
                !isMac ||
                domEvent.altKey ||
                domEvent.ctrlKey ||
                domEvent.shiftKey ||
                !domEvent.metaKey
              ) {
                if (
                  domEvent.key &&
                  !domEvent.ctrlKey &&
                  !domEvent.altKey &&
                  !domEvent.metaKey &&
                  domEvent.keyCode >= 48 &&
                  domEvent.key.length === 1
                )
                  key = domEvent.key;
                else if (domEvent.key && domEvent.ctrlKey) {
                  if (domEvent.key === "_") key = C0Codes.US;
                  if (domEvent.key === "@") key = C0Codes.NUL;
                }
              } else if (domEvent.keyCode === 65) isMacOptionAsMeta = 1;
            } else if (
              (applicationCursorKeys =
                KEYCODE_KEY_MAPPINGS[domEvent.keyCode]?.[domEvent.shiftKey ? 1 : 0])
            )
              key = C0Codes.ESC + applicationCursorKeys;
            else if (domEvent.keyCode >= 65 && domEvent.keyCode <= 90) {
              key = String.fromCharCode(
                domEvent.ctrlKey ? domEvent.keyCode - 64 : domEvent.keyCode + 32
              );
              if (domEvent.shiftKey) key = key.toUpperCase();
              key = C0Codes.ESC + key;
            } else if (domEvent.keyCode === 32)
              key = C0Codes.ESC + (domEvent.ctrlKey ? C0Codes.NUL : " ");
            else if (domEvent.key === "Dead" && domEvent.code.startsWith("Key")) {
              shouldCancel = domEvent.code.charAt(3);
              if (!domEvent.shiftKey) shouldCancel = shouldCancel.toLowerCase();
              key = C0Codes.ESC + shouldCancel;
              shouldCancel = true;
            }
          } else if (domEvent.keyCode >= 65 && domEvent.keyCode <= 90)
            key = String.fromCharCode(domEvent.keyCode - 64);
          else if (domEvent.keyCode === 32) key = C0Codes.NUL;
          else if (domEvent.keyCode >= 51 && domEvent.keyCode <= 55)
            key = String.fromCharCode(domEvent.keyCode - 51 + 27);
          else if (domEvent.keyCode === 56) key = C0Codes.DEL;
          else if (domEvent.keyCode === 219) key = C0Codes.ESC;
          else if (domEvent.keyCode === 220) key = C0Codes.FS;
          else if (domEvent.keyCode === 221) key = C0Codes.GS;
      }
      updateColumnSelectClass(this, domEvent);
      if (isMacOptionAsMeta === 3 || isMacOptionAsMeta === 2) {
        shouldCancel = this.rows - 1;
        this.scrollLines(isMacOptionAsMeta === 2 ? -shouldCancel : shouldCancel);
        return this.cancel(domEvent, true);
      }
      if (isMacOptionAsMeta === 1) {
        this.selectAll();
      }
      if (this._isThirdLevelShift(this.browser, domEvent)) return true;
      if (shouldCancel) {
        this.cancel(domEvent, true);
      }
      if (
        !key ||
        (domEvent.key &&
          !domEvent.ctrlKey &&
          !domEvent.altKey &&
          !domEvent.metaKey &&
          domEvent.key.length === 1 &&
          domEvent.key.charCodeAt(0) >= 65 &&
          domEvent.key.charCodeAt(0) <= 90)
      )
        return true;
      if (this._unprocessedDeadKey) {
        this._unprocessedDeadKey = false;
        return true;
      }
      if (key === C0Codes.ETX || key === C0Codes.CR) this.textarea.value = "";
      this._onKey.fire({
        key: key,
        domEvent: domEvent,
      });
      this._showCursor();
      this.coreService.triggerDataEvent(key, true);
      if (!this.optionsService.rawOptions.screenReaderMode || domEvent.altKey || domEvent.ctrlKey)
        return this.cancel(domEvent, true);
      this._keyDownHandled = true;
    }
    _isThirdLevelShift(browser, event) {
      browser =
        (browser.isMac &&
          !this.options.macOptionIsMeta &&
          event.altKey &&
          !event.ctrlKey &&
          !event.metaKey) ||
        (browser.isWindows && event.altKey && event.ctrlKey && !event.metaKey) ||
        (browser.isWindows && event.getModifierState("AltGraph"));
      return event.type === "keypress"
        ? browser
        : browser && (!event.keyCode || event.keyCode > 47);
    }
    _keyUp(domEvent) {
      this._keyDownSeen = false;
      if (!(this._customKeyEventHandler && this._customKeyEventHandler(domEvent) === false)) {
        if (!(domEvent.keyCode === 16 || domEvent.keyCode === 17 || domEvent.keyCode === 18)) {
          this.focus();
        }
        updateColumnSelectClass(this, domEvent);
        this._keyPressHandled = false;
      }
    }
    _keyPress(domEvent) {
      this._keyPressHandled = false;
      if (
        this._keyDownHandled ||
        (this._customKeyEventHandler && this._customKeyEventHandler(domEvent) === false)
      )
        return false;
      this.cancel(domEvent);
      if (domEvent.charCode) var key = domEvent.charCode;
      else if (domEvent.which === null || domEvent.which === undefined) key = domEvent.keyCode;
      else if (domEvent.which !== 0 && domEvent.charCode !== 0) key = domEvent.which;
      else return false;
      if (
        !key ||
        ((domEvent.altKey || domEvent.ctrlKey || domEvent.metaKey) &&
          !this._isThirdLevelShift(this.browser, domEvent))
      )
        return false;
      key = String.fromCharCode(key);
      this._onKey.fire({
        key: key,
        domEvent: domEvent,
      });
      this._showCursor();
      this.coreService.triggerDataEvent(key, true);
      this._keyPressHandled = true;
      this._unprocessedDeadKey = false;
      return true;
    }
    _inputEvent(event) {
      if (!(
        !event.data ||
        event.inputType !== "insertText" ||
        (event.composed && this._keyDownSeen) ||
        this.optionsService.rawOptions.screenReaderMode
      )) {
        if (this._keyPressHandled) return false;
        this._unprocessedDeadKey = false;
        this.coreService.triggerDataEvent(event.data, true);
        this.cancel(event);
        return true;
      }
      return false;
    }
    resize(cols, rows) {
      if (cols === this.cols && rows === this.rows) {
        if (this._charSizeService && !this._charSizeService.hasValidSize) {
          this._charSizeService.measure();
        }
      } else {
        super.resize(cols, rows);
      }
    }
    _afterResize() {
      this._charSizeService?.measure();
    }
    clear() {
      if (this.buffer.ybase !== 0 || this.buffer.y !== 0) {
        this.buffer.clearAllMarkers();
        this.buffer.lines.set(0, this.buffer.lines.get(this.buffer.ybase + this.buffer.y));
        this.buffer.lines.length = 1;
        this.buffer.ydisp = 0;
        this.buffer.ybase = 0;
        this.buffer.y = 0;
        for (let row = 1; row < this.rows; row++)
          this.buffer.lines.push(this.buffer.getBlankLine(DEFAULT_ATTR_DATA));
        this.JSC$13624__onScroll.fire({
          position: this.buffer.ydisp,
        });
        this.refresh(0, this.rows - 1);
      }
    }
    reset() {
      this.options.rows = this.rows;
      this.options.cols = this.cols;
      var _customKeyEventHandler = this._customKeyEventHandler;
      this._setup();
      super.reset();
      this._selectionService?.reset();
      this.JSC$13642__decorationService.reset();
      this._customKeyEventHandler = _customKeyEventHandler;
      this.refresh(0, this.rows - 1);
    }
    clearTextureAtlas() {
      this._renderService?.clearTextureAtlas();
    }
    _reportFocus() {
      if (this.element?.classList.contains("focus")) {
        this.coreService.triggerDataEvent(C0Codes.ESC + "[I");
      } else {
        this.coreService.triggerDataEvent(C0Codes.ESC + "[O");
      }
    }
    _reportWindowsOptions(reportType) {
      if (this._renderService)
        switch (reportType) {
          case 0:
            this.coreService.triggerDataEvent(
              `${C0Codes.ESC}[4;${this._renderService.dimensions.css.canvas.height.toFixed(0)};${this._renderService.dimensions.css.canvas.width.toFixed(0)}t`
            );
            break;
          case 1:
            this.coreService.triggerDataEvent(
              `${C0Codes.ESC}[6;${this._renderService.dimensions.css.cell.height.toFixed(0)};${this._renderService.dimensions.css.cell.width.toFixed(0)}t`
            );
        }
    }
    cancel(event, force) {
      if (this.options.cancelEvents || force) {
        event.preventDefault();
        event.stopPropagation();
        return false;
      }
    }
  };
  AddonManager = class {
    constructor() {
      this._addons = [];
    }
    dispose() {
      for (let a = this._addons.length - 1; a >= 0; a--) this._addons[a].instance.dispose();
    }
    loadAddon(terminal, instance) {
      var loadedAddon = {
        instance: instance,
        dispose: instance.dispose,
        isDisposed: false,
      };
      this._addons.push(loadedAddon);
      instance.dispose = () => this._wrappedAddonDispose(loadedAddon);
      instance.activate(terminal);
    }
    _wrappedAddonDispose(loadedAddon) {
      if (!loadedAddon.isDisposed) {
        var index = -1;
        for (let c = 0; c < this._addons.length; c++)
          if (this._addons[c] === loadedAddon) {
            index = c;
            break;
          }
        if (index === -1) throw Error("Could not dispose an addon that has not been loaded");
        loadedAddon.isDisposed = true;
        loadedAddon.dispose.apply(loadedAddon.instance);
        this._addons.splice(index, 1);
      }
    }
  };
  BufferLineApiView = class {
    constructor(_line) {
      this._line = _line;
    }
    get isWrapped() {
      return this._line.isWrapped;
    }
    get length() {
      return this._line.length;
    }
    getCell(col, cell) {
      if (!(col < 0 || col >= this._line.length))
        return cell
          ? (this._line.loadCell(col, cell), cell)
          : this._line.loadCell(col, new CellData());
    }
    translateToString(trimRight, startColumn, endColumn) {
      return this._line.translateToString(trimRight, startColumn, endColumn);
    }
  };
  BufferApiView = class {
    constructor(JSC$13652__buffer, type) {
      this.JSC$13652__buffer = JSC$13652__buffer;
      this.type = type;
    }
    init(JSC$13652__buffer) {
      this.JSC$13652__buffer = JSC$13652__buffer;
      return this;
    }
    get cursorY() {
      return this.JSC$13652__buffer.y;
    }
    get cursorX() {
      return this.JSC$13652__buffer.x;
    }
    get viewportY() {
      return this.JSC$13652__buffer.ydisp;
    }
    get baseY() {
      return this.JSC$13652__buffer.ybase;
    }
    get length() {
      return this.JSC$13652__buffer.lines.length;
    }
    getNullCell() {
      return new CellData();
    }
  };
  BufferNamespaceApi = class extends Disposable2 {
    constructor(_core) {
      super();
      this._core = _core;
      this._onBufferChange = this._register(new Emitter2());
      this.onBufferChange = this._onBufferChange.event;
      this.JSC$13655__normal = new BufferApiView(this._core.buffers.normal, "normal");
      this._alternate = new BufferApiView(this._core.buffers.alt, "alternate");
      this._core.buffers.onBufferActivate(() => this._onBufferChange.fire(this.active));
    }
    get active() {
      if (this._core.buffers.active === this._core.buffers.normal) return this.normal;
      if (this._core.buffers.active === this._core.buffers.alt) return this.alternate;
      throw Error("Active buffer is neither normal nor alternate");
    }
    get normal() {
      return this.JSC$13655__normal.init(this._core.buffers.normal);
    }
    get alternate() {
      return this._alternate.init(this._core.buffers.alt);
    }
  };
  ParserApi = class {
    constructor(_core) {
      this._core = _core;
    }
    registerCsiHandler(id, callback) {
      return this._core.registerCsiHandler(id, (params) => callback(params.toArray()));
    }
    registerDcsHandler(id, callback) {
      return this._core.registerDcsHandler(id, (data, params) => callback(data, params.toArray()));
    }
    registerEscHandler(id, callback) {
      return this._core.registerEscHandler(id, callback);
    }
    registerOscHandler(id, callback) {
      return this._core.registerOscHandler(id, callback);
    }
  };
  UnicodeApi = class {
    constructor(_core) {
      this._core = _core;
    }
    register(provider) {
      this._core.unicodeService.register(provider);
    }
    get versions() {
      return this._core.unicodeService.versions;
    }
    get activeVersion() {
      return this._core.unicodeService.activeVersion;
    }
    set activeVersion(activeVersion) {
      this._core.unicodeService.activeVersion = activeVersion;
    }
  };
  READONLY_OPTIONS = ["cols", "rows"];
  w_ = 0;
  Terminal = class extends Disposable2 {
    constructor(options) {
      super();
      this._core = this._register(new BrowserTerminal(options));
      this._addonManager = this._register(new AddonManager());
      this._publicOptions = {
        ...this._core.options,
      };
      options = (key) => this._core.options[key];
      var setter = (key, value) => {
        this._checkReadonlyOptions(key);
        this._core.options[key] = value;
      };
      for (let key in this._core.options) {
        let descriptor = {
          get: options.bind(this, key),
          set: setter.bind(this, key),
        };
        Object.defineProperty(this._publicOptions, key, descriptor);
      }
    }
    _checkReadonlyOptions(option) {
      if (READONLY_OPTIONS.includes(option))
        throw Error(`Option "${option}" can only be set in the constructor`);
    }
    _checkProposedApi() {
      if (!this._core.optionsService.rawOptions.allowProposedApi)
        throw Error("You must set the allowProposedApi option to true to use proposed API");
    }
    get onBinary() {
      return this._core.onBinary;
    }
    get onCursorMove() {
      return this._core.onCursorMove;
    }
    get onData() {
      return this._core.onData;
    }
    get onKey() {
      return this._core.onKey;
    }
    get onLineFeed() {
      return this._core.onLineFeed;
    }
    get onRender() {
      return this._core.onRender;
    }
    get onResize() {
      return this._core.onResize;
    }
    get onScroll() {
      return this._core.onScroll;
    }
    get onSelectionChange() {
      return this._core.onSelectionChange;
    }
    get onTitleChange() {
      return this._core.onTitleChange;
    }
    get onWriteParsed() {
      return this._core.onWriteParsed;
    }
    get element() {
      return this._core.element;
    }
    get parser() {
      if (!this.JSC$13666__parser) {
        this.JSC$13666__parser = new ParserApi(this._core);
      }
      return this.JSC$13666__parser;
    }
    get unicode() {
      this._checkProposedApi();
      return new UnicodeApi(this._core);
    }
    get textarea() {
      return this._core.textarea;
    }
    get rows() {
      return this._core.rows;
    }
    get cols() {
      return this._core.cols;
    }
    get buffer() {
      if (!this.JSC$13666__buffer) {
        this.JSC$13666__buffer = this._register(new BufferNamespaceApi(this._core));
      }
      return this.JSC$13666__buffer;
    }
    get markers() {
      this._checkProposedApi();
      return this._core.markers;
    }
    get modes() {
      var decPrivateModes = this._core.coreService.decPrivateModes,
        mouseTrackingMode = "none";
      switch (this._core.coreMouseService.activeProtocol) {
        case "X10":
          mouseTrackingMode = "x10";
          break;
        case "VT200":
          mouseTrackingMode = "vt200";
          break;
        case "DRAG":
          mouseTrackingMode = "drag";
          break;
        case "ANY":
          mouseTrackingMode = "any";
      }
      return {
        applicationCursorKeysMode: decPrivateModes.applicationCursorKeys,
        applicationKeypadMode: decPrivateModes.applicationKeypad,
        bracketedPasteMode: decPrivateModes.bracketedPasteMode,
        insertMode: this._core.coreService.modes.insertMode,
        mouseTrackingMode: mouseTrackingMode,
        originMode: decPrivateModes.origin,
        reverseWraparoundMode: decPrivateModes.reverseWraparound,
        sendFocusMode: decPrivateModes.sendFocus,
        synchronizedOutputMode: decPrivateModes.synchronizedOutput,
        wraparoundMode: decPrivateModes.wraparound,
      };
    }
    get options() {
      return this._publicOptions;
    }
    set options(options) {
      for (let key in options) this._publicOptions[key] = options[key];
    }
    blur() {
      this._core.blur();
    }
    focus() {
      this._core.focus();
    }
    input(data, wasUserInput = true) {
      this._core.input(data, wasUserInput);
    }
    resize(cols, rows) {
      this._verifyIntegers(cols, rows);
      this._core.resize(cols, rows);
    }
    open(parent) {
      this._core.open(parent);
    }
    attachCustomKeyEventHandler(customKeyEventHandler) {
      this._core.attachCustomKeyEventHandler(customKeyEventHandler);
    }
    registerLinkProvider(linkProvider) {
      return this._core.registerLinkProvider(linkProvider);
    }
    registerMarker(cursorYOffset = 0) {
      this._verifyIntegers(cursorYOffset);
      return this._core.registerMarker(cursorYOffset);
    }
    registerDecoration(decorationOptions) {
      this._checkProposedApi();
      this._verifyPositiveIntegers(
        decorationOptions.x ?? 0,
        decorationOptions.width ?? 0,
        decorationOptions.height ?? 0
      );
      return this._core.registerDecoration(decorationOptions);
    }
    hasSelection() {
      return this._core.hasSelection();
    }
    select(column, row, length) {
      this._verifyIntegers(column, row, length);
      this._core.select(column, row, length);
    }
    getSelection() {
      return this._core.getSelection();
    }
    getSelectionPosition() {
      return this._core.getSelectionPosition();
    }
    clearSelection() {
      this._core.clearSelection();
    }
    selectAll() {
      this._core.selectAll();
    }
    selectLines(start, end) {
      this._verifyIntegers(start, end);
      this._core.selectLines(start, end);
    }
    dispose() {
      super.dispose();
    }
    scrollLines(amount) {
      this._verifyIntegers(amount);
      this._core.scrollLines(amount);
    }
    scrollToBottom() {
      this._core.scrollToBottom();
    }
    scrollToLine(line) {
      this._verifyIntegers(line);
      this._core.scrollToLine(line);
    }
    clear() {
      this._core.clear();
    }
    write(data, callback) {
      this._core.write(data, callback);
    }
    writeln(data, callback) {
      this._core.write(data);
      this._core.write("\r\n", callback);
    }
    paste(data) {
      this._core.paste(data);
    }
    refresh(start, end) {
      this._verifyIntegers(start, end);
      this._core.refresh(start, end);
    }
    reset() {
      this._core.reset();
    }
    clearTextureAtlas() {
      this._core.clearTextureAtlas();
    }
    loadAddon(addon) {
      this._addonManager.loadAddon(this, addon);
    }
    static get strings() {
      return {
        get promptLabel() {
          return __S.K1b;
        },
        set promptLabel(value) {
          __S.K1b = value;
        },
        get tooMuchOutput() {
          return __S.L1b;
        },
        set tooMuchOutput(value) {
          __S.L1b = value;
        },
      };
    }
    _verifyIntegers(...values) {
      for (w_ of values)
        if (w_ === Infinity || isNaN(w_) || w_ % 1 !== 0)
          throw Error("This API only accepts integers");
    }
    _verifyPositiveIntegers(...values) {
      for (w_ of values)
        if (w_ && (w_ === Infinity || isNaN(w_) || w_ % 1 !== 0 || w_ < 0))
          throw Error("This API only accepts positive integers");
    }
  };
  terminalCapabilities = {
    useTerminalTheme() {
      var [themeColors, setThemeColors] = React.useState(() => getTerminalThemeColors());
      React.useEffect(() => {
        var mutationObserver = new MutationObserver(() => {
          setThemeColors(getTerminalThemeColors());
        });
        mutationObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class", "style"],
        });
        return () => mutationObserver.disconnect();
      }, []);
      return themeColors;
    },
    useTerminalCopyPaste(terminal) {
      React.useEffect(() => {
        if (terminal) {
          terminal.attachCustomKeyEventHandler((event) =>
            event.type === "keydown" &&
            (navigator.platform.toUpperCase().indexOf("MAC") >= 0
              ? event.metaKey
              : event.ctrlKey) &&
            !event.altKey
              ? event.key === "c" && terminal.hasSelection()
                ? (navigator.clipboard.writeText(terminal.getSelection()).catch((error) => {
                    console.warn("Failed to copy text to clipboard:", error);
                  }),
                  event.preventDefault(),
                  false)
                : event.key !== "v"
              : true
          );
          return () => {
            terminal.attachCustomKeyEventHandler(() => true);
          };
        }
      }, [terminal]);
    },
    useAutoResize(terminal, container, onResize) {
      React.useEffect(() => {
        if (terminal && container) {
          var fitAddon = new FitAddon();
          terminal.loadAddon(fitAddon);
          var resizeObserver = new ResizeObserver((entries) => {
            if (
              entries &&
              entries.length !== 0 &&
              (entries = proposeDimensions(fitAddon)) &&
              entries.cols > 0 &&
              entries.rows > 0
            ) {
              let dimensions = proposeDimensions(fitAddon);
              if (
                dimensions &&
                fitAddon._terminal &&
                !isNaN(dimensions.cols) &&
                !isNaN(dimensions.rows) &&
                ((entries = fitAddon._terminal._core),
                fitAddon._terminal.rows !== dimensions.rows ||
                  fitAddon._terminal.cols !== dimensions.cols)
              ) {
                entries._renderService.clear();
                fitAddon._terminal.resize(dimensions.cols, dimensions.rows);
              }
              if (terminal.cols > 0 && terminal.rows > 0) {
                onResize(terminal.cols, terminal.rows);
              }
            }
          });
          resizeObserver.observe(container);
          return () => {
            resizeObserver.disconnect();
            fitAddon.dispose();
          };
        }
      }, [terminal, container, onResize]);
    },
    async loadTerminal() {
      return Terminal;
    },
  };
  useArtifactRef = (artifactOrUri, b) =>
    React.useMemo(() => {
      try {
        return createArtifactRef2(artifactOrUri, b);
      } catch (error) {
        console.error("Failed to create ARI", error);
        return EMPTY_ARTIFACT_REF;
      }
    }, [artifactOrUri, b]);
  createArtifactRef2 = (artifactOrUri, b) => {
    artifactOrUri = matchUriAuthority(
      typeof artifactOrUri === "string" ? artifactOrUri : artifactOrUri.artifactAbsoluteUri,
      b ? b : undefined
    );
    return createArtifactRef(artifactOrUri.toString());
  };
  useArtifactIconName = (artifact) =>
    React.useMemo(() => getArtifactIconName(parseUri(artifact.sourceUri)), [artifact]);
  useAgentConversationId = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: selector4,
    });
  };
  useCascadeRunStatus2 = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: selector9,
    });
  };
  useIsAgentRunning = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: isAgentStateRunning,
    });
  };
  useTotalStepsLength = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: selector5,
    });
  };
  useTerminationReason = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: selectTerminationReason,
    });
  };
  useArtifactSnapshots = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, artifactSnapshotsSelector);
  };
  useTrajectoryId2 = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: selector2,
    });
  };
  isTrajectoryEmptySelector = {
    selector: (a) => !selector5(a),
  };
  useLastStepError = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: selectLastStepError,
      equalityFn: equalityFn,
    });
  };
  useCostSummary = () => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(agentStateProvider, {
      selector: selectCostSummary,
    });
  };
  cancelInvocationSuppressors = new Set();
  TurnKeyRegistry = class {
    constructor() {
      this.entries = [];
      this.nextId = 0;
    }
    _generateKey() {
      return String(this.nextId++);
    }
    truncate(endIndexExclusive) {
      for (
        var entries = this.entries;
        entries.length > 0 && entries[entries.length - 1].range.startIndex >= endIndexExclusive;
      )
        entries.pop();
      var lastEntry = entries.at(-1);
      if (lastEntry && lastEntry.range.endIndexExclusive > endIndexExclusive) {
        entries[entries.length - 1] = {
          key: lastEntry.key,
          range: {
            startIndex: lastEntry.range.startIndex,
            endIndexExclusive: endIndexExclusive,
          },
        };
      }
    }
  };
  useGroupedStepTurns = (steps, endIndexExclusive, containsLastStep) => {
    var ref = React.useRef(new TurnKeyRegistry());
    return React.useMemo(() => {
      ref.current.truncate(endIndexExclusive);
      return groupStepsIntoTurns(steps, {
        keyRegistry: ref.current,
        containsLastStep: containsLastStep,
      });
    }, [steps, endIndexExclusive, containsLastStep]);
  };
  useGetRevertPreviews = (a) => {
    var { getRevertPreview: getRevertPreview } = useAgentServiceContext();
    return React.useCallback(
      async (cascadeId, stepIndex) => await getRevertPreview(cascadeId, stepIndex, a),
      [getRevertPreview, a]
    );
  };
  useRevertPreviewState = (cascadeId, setShowModal, comments, inputBoxRef) => {
    var [showModal, setShowModal2] = React.useState(false),
      [codeEditPreviews, setCodeEditPreviews] = React.useState([]),
      [fetchError, setFetchError] = React.useState(null),
      [conversationOnly, setConversationOnly] = usePersistentState(
        "revertModalConversationOnly",
        (value) => String(value),
        (rawValue) => rawValue === "true",
        false
      ),
      conversationOnlyRevertEnabled =
        useFeatureManager().get("conversationView")?.conversationOnlyRevertEnabled ?? false,
      { stepHandler: stepHandler, restoreReviewComments: restoreReviewComments } =
        useCortexStepHandler(),
      resolveArtifactUrl = stepHandler?.resolveArtifactUrl,
      context = React.useContext(AgentServiceContext),
      artifactFileAccessMode = useArtifactFileAccessMode(),
      conversationId = useConversationId(),
      { applyOptimisticRevert: applyOptimisticRevert } = useOptimisticTrajectory(),
      recordError = useRecordError(),
      showNotification = useShowNotification(),
      stepIndex = setShowModal - 1;
    setShowModal = React.useCallback(
      (show) => {
        if (cascadeId) {
          setShowModal2(show);
          if (show) {
            stepHandler
              ?.getRevertPreviews(cascadeId, stepIndex)
              .then((result) => {
                setCodeEditPreviews(result ?? []);
                setFetchError(null);
              })
              .catch((error) => {
                setFetchError(String(error));
              });
          }
        }
      },
      [setShowModal2, stepHandler, cascadeId, stepIndex]
    );
    var restoreMediaAttachments = React.useCallback(
        async (signal) => {
          let restoredMedia = await Promise.all(
            comments.media.map(async (item) => {
              if (item.uri) {
                let artifactUrl =
                  artifactFileAccessMode === "readFile"
                    ? undefined
                    : resolveArtifactUrl?.(item.uri);
                if (artifactUrl)
                  try {
                    let response = await fetch(artifactUrl, {
                      signal: signal,
                    });
                    if (!response.ok) {
                      console.error(
                        `Failed to fetch media for revert: ${response.status} ${response.statusText}`
                      );
                      return null;
                    }
                    let value = new Uint8Array(await response.arrayBuffer());
                    return create(codeiumCommonPb.MediaSchema, {
                      ...item,
                      uri: "",
                      payload: {
                        case: "inlineData",
                        value: value,
                      },
                    });
                  } catch (error) {
                    if (signal.aborted) return null;
                    console.error("Failed to fetch media for revert:", error);
                  }
                else if (context)
                  try {
                    let { content: content } = await context.readFile({
                      uri: toFileUri(item.uri),
                      conversationId: conversationId,
                      userInitiated: true,
                    });
                    return create(codeiumCommonPb.MediaSchema, {
                      ...item,
                      uri: "",
                      payload: {
                        case: "inlineData",
                        value: content,
                      },
                    });
                  } catch (error) {
                    undefined;
                    recordError(uiErrorIds.REVERT_MEDIA_RESTORE_FAILED, error);
                  }
              }
              return item;
            })
          );
          if (!signal.aborted) {
            inputBoxRef.current?.setMediaAttachments(restoredMedia.filter((item) => item !== null));
          }
        },
        [
          inputBoxRef,
          comments.media,
          resolveArtifactUrl,
          artifactFileAccessMode,
          context,
          conversationId,
          recordError,
        ]
      ),
      restoreInputBox = React.useCallback(
        (signal) => {
          var inputBox = inputBoxRef.current,
            editor = inputBox?.lexicalRef?.current;
          if (inputBox && editor) {
            var editorState = editor.getEditorState(),
              mediaAttachments = inputBox.getMediaAttachments();
            editor.setEditorState(
              parseEditorState(editor, serializeChunksForEditor(editor, comments.items))
            );
            var editorTextContent = getEditorTextContent(editor);
            inputBox.setMediaAttachments([]);
            if (comments.media.length > 0) {
              restoreMediaAttachments(signal);
            }
            return () => {
              if (getEditorTextContent(editor) === editorTextContent) {
                if (editorState.read(() => $getRoot().isEmpty())) {
                  clearLexicalEditor(editor);
                } else {
                  editor.setEditorState(editorState);
                }
                inputBox.setMediaAttachments(mediaAttachments);
              }
            };
          }
          recordError(
            uiErrorIds.REVERT_INPUT_RESTORE_SKIPPED,
            Error("Input box editor is not mounted")
          );
        },
        [inputBoxRef, comments.items, comments.media, restoreMediaAttachments, recordError]
      ),
      revert = React.useCallback(() => {
        if (cascadeId && stepHandler) {
          var optimisticRevert = applyOptimisticRevert(cascadeId, stepIndex),
            abortController = new AbortController(),
            rollbackInput = restoreInputBox(abortController.signal);
          stepHandler
            .revertToIndex(cascadeId, stepIndex, {
              conversationOnly: conversationOnlyRevertEnabled && conversationOnly,
            })
            .then(() => {
              restoreReviewComments?.({
                cascadeId: cascadeId,
                comments: comments,
              });
            })
            .catch((error) => {
              optimisticRevert.dispose();
              recordError(uiErrorIds.CONVERSATION_REVERT_FAILED, error);
              showNotification({
                title: "Failed to revert conversation",
                message: stripErrorId(formatErrorMessage(error)),
                tag: "error",
              });
              abortController.abort();
              rollbackInput?.();
            });
        }
      }, [
        stepHandler,
        cascadeId,
        restoreInputBox,
        restoreReviewComments,
        comments,
        applyOptimisticRevert,
        stepIndex,
        conversationOnlyRevertEnabled,
        conversationOnly,
        recordError,
        showNotification,
      ]);
    return {
      showModal: showModal,
      setShowModal: setShowModal,
      codeEditPreviews: codeEditPreviews,
      setCodeEditPreviews: setCodeEditPreviews,
      fetchError: fetchError,
      conversationOnlyRevertEnabled: conversationOnlyRevertEnabled,
      conversationOnly: conversationOnlyRevertEnabled && conversationOnly,
      setConversationOnly: setConversationOnly,
      revert: revert,
    };
  };
  useRevertToStep = (a) => {
    var { revertToCascadeStep: revertToCascadeStep } = useAgentServiceContext(),
      closeDiffZonesOnRevert = useFeatureManager().get("conversationView")?.closeDiffZonesOnRevert;
    return React.useCallback(
      async (cascadeId, stepIndex, options) => {
        if (!options?.conversationOnly) {
          if (closeDiffZonesOnRevert) {
            await closeDiffZonesOnRevert(cascadeId);
          }
        }
        await revertToCascadeStep(cascadeId, stepIndex, a, options?.conversationOnly);
      },
      [revertToCascadeStep, a, closeDiffZonesOnRevert]
    );
  };
  dropGuardListenerCount = 0;
  useWindowDragDropTarget = (handleDrop, targetRef, dragDetector, options) => {
    var requireShiftKey = options?.requireShiftKey ?? false,
      latestRef4 = useLatestRef4({
        handleDrop: handleDrop,
        targetRef: targetRef,
        dragDetector: dragDetector,
        recordError: options?.recordError,
        onUnhandledDrop: options?.onUnhandledDrop,
      }),
      [isDraggedOver, setIsDraggedOver] = React.useState(false),
      [isShiftPressed, setIsShiftPressed] = React.useState(false);
    React.useEffect(() => {
      var dragEnterCount = 0,
        isDragging = false,
        isEventInTarget = (event) => {
          var targetRef = latestRef4.current.targetRef;
          return (
            !targetRef ||
            (event.target instanceof Node && !!targetRef.current?.contains(event.target))
          );
        },
        resetDragState = () => {
          if (isDragging || dragEnterCount !== 0) {
            dragEnterCount = 0;
            isDragging = false;
            setIsDraggedOver(false);
            setIsShiftPressed(false);
          }
        },
        handleDragOver = (event) => {
          if (!isEventInTarget(event)) resetDragState();
          else if (
            event.dataTransfer &&
            latestRef4.current.dragDetector.hasPayload(event.dataTransfer)
          ) {
            var shiftKey = event.shiftKey;
            setIsShiftPressed((prev) => (prev === shiftKey ? prev : shiftKey));
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
            isDragging = true;
            setIsDraggedOver((prev) => (prev ? prev : true));
          }
        },
        handleDragEnter = (event) => {
          if (
            isEventInTarget(event) &&
            event.dataTransfer &&
            latestRef4.current.dragDetector.hasPayload(event.dataTransfer)
          ) {
            var shiftKey = event.shiftKey;
            setIsShiftPressed((prev) => (prev === shiftKey ? prev : shiftKey));
            event.preventDefault();
            dragEnterCount++;
            isDragging = true;
            setIsDraggedOver((prev) => (prev ? prev : true));
          }
        },
        handleDragLeave = (event) => {
          if (
            isEventInTarget(event) &&
            event.dataTransfer &&
            latestRef4.current.dragDetector.hasPayload(event.dataTransfer)
          ) {
            event.preventDefault();
            var targetElement = latestRef4.current.targetRef?.current;
            if (targetElement && event.relatedTarget instanceof Node) {
              if (targetElement.contains(event.relatedTarget)) {
                dragEnterCount = Math.max(0, dragEnterCount - 1);
              } else {
                resetDragState();
              }
            } else {
              dragEnterCount = Math.max(0, dragEnterCount - 1);
              if (dragEnterCount === 0) {
                isDragging = false;
                setIsDraggedOver(false);
                setIsShiftPressed(false);
              }
            }
          }
        },
        handleWindowDrop = (event) => {
          if (isEventInTarget(event)) {
            var recordError = latestRef4.current,
              dragDetector = recordError.dragDetector,
              handleDrop = recordError.handleDrop,
              onUnhandledDrop = recordError.onUnhandledDrop;
            recordError = recordError.recordError;
            if (event.dataTransfer && dragDetector.hasPayload(event.dataTransfer)) {
              event.preventDefault();
              event.dataTransfer.dropEffect = "copy";
              try {
                let payload = dragDetector.fromDataTransfer(event.dataTransfer);
                if (payload) {
                  handleDrop(payload);
                } else {
                  onUnhandledDrop?.(event.dataTransfer);
                }
              } catch (error) {
                recordError?.(uiErrorIds.DRAG_PAYLOAD_EXTRACT_FAILED, error);
              } finally {
                resetDragState();
              }
            } else resetDragState();
          } else resetDragState();
        },
        handleKeyDown = (event) => {
          if (event.key === "Escape") {
            resetDragState();
          }
        },
        releaseDropGuard = acquireWindowDropGuard();
      window.addEventListener("dragover", handleDragOver);
      window.addEventListener("dragenter", handleDragEnter);
      window.addEventListener("dragleave", handleDragLeave);
      window.addEventListener("drop", handleWindowDrop);
      window.addEventListener("dragend", resetDragState);
      window.addEventListener("blur", resetDragState);
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("mouseup", resetDragState);
      return () => {
        releaseDropGuard();
        window.removeEventListener("dragover", handleDragOver);
        window.removeEventListener("dragenter", handleDragEnter);
        window.removeEventListener("dragleave", handleDragLeave);
        window.removeEventListener("drop", handleWindowDrop);
        window.removeEventListener("dragend", resetDragState);
        window.removeEventListener("blur", resetDragState);
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("mouseup", resetDragState);
      };
    }, [latestRef4]);
    return {
      isDraggedOver: isDraggedOver,
      isShiftPressed: isShiftPressed,
      isShiftRequiredAndMissing: requireShiftKey && !isShiftPressed,
    };
  };
  useDragEndDropFallback = (handleDrop, targetRef, dragDetector, enabled) => {
    var latestRef4 = useLatestRef4({
      handleDrop: handleDrop,
      targetRef: targetRef,
      dragDetector: dragDetector,
    });
    React.useEffect(() => {
      if (enabled) {
        var draggedItems = [],
          dropHandled = false,
          handleDragStart = (event) => {
            draggedItems = [];
            dropHandled = false;
            if (!event.defaultPrevented && event.dataTransfer) {
              event = latestRef4.current.dragDetector.fromDataTransfer(event.dataTransfer);
              draggedItems = Array.isArray(event) ? event : event ? [event] : [];
            }
          },
          handleWindowDrop = () => {
            dropHandled = true;
          },
          handleDragEnd = (event) => {
            var items = draggedItems;
            draggedItems = [];
            if (
              !dropHandled &&
              items.length !== 0 &&
              isDropPointInsideElement(event, latestRef4.current.targetRef.current)
            ) {
              latestRef4.current.handleDrop(items);
            }
          };
        window.addEventListener("dragstart", handleDragStart);
        window.addEventListener("drop", handleWindowDrop, true);
        window.addEventListener("dragend", handleDragEnd);
        return () => {
          window.removeEventListener("dragstart", handleDragStart);
          window.removeEventListener("drop", handleWindowDrop, true);
          window.removeEventListener("dragend", handleDragEnd);
        };
      }
    }, [enabled, latestRef4]);
  };
  ExtensionFileDiff = class {
    constructor(uri, diffType, numInsertions, numDeletions) {
      this.uri = uri;
      this.diffType = diffType;
      this.numInsertions = numInsertions;
      this.numDeletions = numDeletions;
    }
  };
  useExtensionFileDiffs = () => {
    var extensionRouter = useExtensionRouter(),
      [fileDiffs, setFileDiffs] = React.useState([]);
    React.useEffect(() => {
      if (extensionRouter) {
        extensionRouter.rpc(serviceDesc.method.setFileDiffs, async (request) => {
          setFileDiffs(request.fileDiffs);
          return {};
        });
      }
    }, [extensionRouter]);
    return {
      fileDiffData: React.useMemo(
        () =>
          fileDiffs.map(
            (item) =>
              new ExtensionFileDiff(
                item.uri,
                item.createdByCascade ? "addition" : "modified",
                item.numLinesInserted,
                item.numLinesDeleted
              )
          ),
        [fileDiffs]
      ),
    };
  };
  useOnlineStatus = () => {
    var [isOnline, setIsOnline] = React.useState(true);
    React.useEffect(() => {
      var updateOnlineStatus = () => {
        setIsOnline(() => navigator.onLine);
      };
      updateOnlineStatus();
      window.addEventListener("online", updateOnlineStatus);
      window.addEventListener("offline", updateOnlineStatus);
      return () => {
        window.removeEventListener("online", updateOnlineStatus);
        window.removeEventListener("offline", updateOnlineStatus);
      };
    }, [undefined, undefined]);
    return {
      isOnline: isOnline,
    };
  };
  useAudioRecorder = (onRecordingComplete) => {
    var [isRecording, setIsRecording] = React.useState(false),
      [error, setError] = React.useState(null),
      context = React.useContext(SettingsContext),
      ref = React.useRef(null),
      ref2 = React.useRef(null),
      ref3 = React.useRef([]),
      ref4 = React.useRef(null),
      ref5 = React.useRef(false),
      ref6 = React.useRef(null),
      ref7 = React.useRef(false),
      ref8 = React.useRef(true),
      resetRecorder = React.useCallback(() => {
        if (ref2.current) {
          for (let track of ref2.current.getTracks()) track.stop();
          ref2.current = null;
        }
        if (ref4.current !== null) {
          window.clearTimeout(ref4.current);
          ref4.current = null;
        }
        ref.current = null;
        ref3.current = [];
        ref5.current = false;
        ref6.current = null;
        setIsRecording(false);
        setError(null);
      }, []),
      stopRecording = React.useCallback(() => {
        if (ref.current && ref.current.state !== "inactive") {
          ref.current.stop();
        }
      }, []),
      startRecording = React.useCallback(async () => {
        if (!(ref7.current || (ref.current !== null && ref.current.state !== "inactive"))) {
          ref7.current = true;
          try {
            resetRecorder();
            let prefValue = context?.getState().getPrefValue("voiceInputDeviceId"),
              current = await acquireMicrophoneStream({}, prefValue);
            if (ref8.current) {
              ref2.current = current;
              var mediaRecorder = new MediaRecorder(current, {
                audioBitsPerSecond: 64e3,
              });
              ref.current = mediaRecorder;
              ref6.current = Date.now();
              mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                  ref3.current.push(event.data);
                }
              };
              mediaRecorder.onstop = () => {
                var blob = new Blob(ref3.current, {
                  type: mediaRecorder.mimeType,
                });
                if (!ref5.current)
                  if (blob.size > 15728640)
                    setError(
                      `Recording exceeds 15MB limit (${(blob.size / 1024 / 1024).toFixed(2)}MB)`
                    );
                  else {
                    let fileReader = new FileReader();
                    fileReader.onload = () => {
                      var recording = fileReader.result,
                        durationSeconds = ref6.current ? (Date.now() - ref6.current) / 1e3 : 0;
                      recording = create(codeiumCommonPb.MediaSchema, {
                        mimeType: blob.type,
                        payload: {
                          case: "inlineData",
                          value: new Uint8Array(recording),
                        },
                        durationSeconds: durationSeconds,
                      });
                      onRecordingComplete(recording);
                    };
                    fileReader.readAsArrayBuffer(blob);
                  }
                resetRecorder();
              };
              mediaRecorder.start();
              setIsRecording(true);
              ref4.current = window.setTimeout(() => {
                stopRecording();
              }, 3e5);
            } else for (let track of current.getTracks()) track.stop();
          } catch (error) {
            undefined;
            resetRecorder();
            if (ref8.current) {
              setError(formatErrorMessage(error));
            }
          } finally {
            ref7.current = false;
          }
        }
      }, [resetRecorder, onRecordingComplete, context, stopRecording]),
      cancelRecording = React.useCallback(() => {
        if (ref.current && ref.current.state !== "inactive") {
          ref5.current = true;
          ref.current.stop();
        }
      }, []);
    React.useEffect(() => {
      ref8.current = true;
      return () => {
        ref8.current = false;
        resetRecorder();
      };
    }, [resetRecorder]);
    var hasMicrophone = useHasMicrophone();
    return {
      startRecording: startRecording,
      stopRecording: stopRecording,
      cancelRecording: cancelRecording,
      isRecording: isRecording,
      error: error,
      hasMicrophone: hasMicrophone,
    };
  };
  useLegacyContextMenuPopup = () => {
    var showContextMenu = noopLegacyContextMenu;
    return React.useMemo(() => {
      if (showContextMenu)
        return (items) => {
          showContextMenu(toLegacyContextMenuItems(normalizeContextMenuItems(items)));
        };
    }, [showContextMenu]);
  };
  useMediaDragAndDrop = ({
    onMediaDrop: onMediaDrop,
    requireShiftKey = false,
    preferLocalUriFileMentions = false,
    onError: onError,
    agentCanReadLocalPaths = true,
    recordError: recordError,
    composerCardRef: composerCardRef,
  }) => {
    var [isDraggingMedia, setIsDraggingMedia] = React.useState(false),
      [isShiftPressed, setIsShiftPressed] = React.useState(false),
      [dragTintStyle, setDragTintStyle] = React.useState(undefined),
      [zippingFolders, setZippingFolders] = React.useState([]),
      ref = React.useRef(0),
      ref2 = React.useRef(false),
      latestRef4 = useLatestRef4({
        onMediaDrop: onMediaDrop,
        onError: onError,
        recordError: recordError,
      }),
      resetDragState = React.useCallback(() => {
        if (ref2.current) {
          ref2.current = false;
          setIsDraggingMedia(false);
          setIsShiftPressed(false);
          setDragTintStyle(undefined);
        }
      }, []),
      attachZippedFolder = React.useCallback(
        (name, createZipFile) => {
          if (latestRef4.current.onMediaDrop) {
            var id = ref.current++;
            setZippingFolders((prev) => [
              ...prev,
              {
                id: id,
                name: name,
              },
            ]);
            createZipFile()
              .then((result) => {
                var dataTransfer = new DataTransfer();
                dataTransfer.items.add(result);
                return latestRef4.current.onMediaDrop?.(dataTransfer.files);
              })
              .catch((error) => {
                latestRef4.current.recordError?.(uiErrorIds.DRAG_PAYLOAD_EXTRACT_FAILED, error);
                latestRef4.current.onError?.(
                  `Could not attach folder "${name}": ${formatErrorMessage(error)}`
                );
              })
              .finally(() => {
                setZippingFolders((prev) => prev.filter((item) => item.id !== id));
              });
          }
        },
        [latestRef4]
      );
    onMediaDrop = React.useCallback(
      (files) => {
        attachZippedFolder(files[0]?.webkitRelativePath.split("/")[0] || "folder", () =>
          zipDirectoryFileList(files)
        );
      },
      [attachZippedFolder]
    );
    var handleDragOver = React.useCallback(
        (event) => {
          var composerCard = composerCardRef?.current ?? null,
            { matched: matched, scopeEl: scopeEl } = matchMediaDropScope(event, composerCard),
            imageDragKind = getImageDragKind(event.dataTransfer);
          if (
            !matched ||
            isDraggedImageInsideContainer(composerCard, event.dataTransfer) ||
            imageDragKind === "linked"
          )
            resetDragState();
          else {
            var hasGetPathForFile = !!window.electronNative?.getPathForFile,
              hasUriList =
                preferLocalUriFileMentions &&
                hasUriListDataTransfer(event.dataTransfer, agentCanReadLocalPaths);
            if (
              Array.from(event.dataTransfer?.items || []).some(
                (item) =>
                  item.kind === "file" &&
                  !!item.type &&
                  !(hasUriList && item.type.toLowerCase() === "video/mp2t") &&
                  (isBinaryAttachmentFile("", item.type) ||
                    (!hasGetPathForFile && !hasUriList && isTextFileType(item.type)))
              ) ||
              imageDragKind === "in-page" ||
              imageDragKind === "external"
            ) {
              setIsShiftPressed((prev) => (prev === event.shiftKey ? prev : event.shiftKey));
              event.preventDefault();
              if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
              if (!ref2.current) {
                ref2.current = true;
                setDragTintStyle(getMediaDropTintRect(scopeEl));
                setIsDraggingMedia(true);
              }
            }
          }
        },
        [agentCanReadLocalPaths, composerCardRef, preferLocalUriFileMentions, resetDragState]
      ),
      handleDrop = React.useCallback(
        (event) => {
          resetDragState();
          var G = composerCardRef?.current ?? null,
            dataTransfer = event.dataTransfer,
            imageDragKind = getImageDragKind(dataTransfer);
          if (
            dataTransfer &&
            matchMediaDropScope(event, G).matched &&
            !isDraggedImageInsideContainer(G, dataTransfer) &&
            imageDragKind !== "linked"
          ) {
            var J = dataTransfer.files;
            G =
              J && J.length > 0
                ? collectDroppedDirectoriesToZip(dataTransfer, agentCanReadLocalPaths)
                : {
                    toZip: [],
                    names: new Set(),
                  };
            var names = G.names,
              hasLocalFileUri =
                preferLocalUriFileMentions &&
                hasLocalFileUriInDrop(dataTransfer, agentCanReadLocalPaths);
            G = hasLocalFileUri ? [] : G.toZip;
            var dataTransfer2 = new DataTransfer();
            Array.from(J ?? []).forEach((item) => {
              if (!names.has(item.name)) {
                if (
                  isBinaryAttachmentFile(item.name, item.type) ||
                  (!hasLocalFileUri && !getFilePath(item))
                ) {
                  dataTransfer2.items.add(item);
                }
              }
            });
            J = latestRef4.current.onMediaDrop;
            var isInPageImageDrag = imageDragKind === "in-page";
            if (
              (isInPageImageDrag && G.length === 0) ||
              !(dataTransfer2.files.length > 0 || G.length > 0) ||
              !J
            ) {
              if (
                G.length === 0 &&
                (isInPageImageDrag ||
                  (imageDragKind === "external" &&
                    dataTransfer2.files.length === 0 &&
                    countUnhandledDroppedFiles(dataTransfer, {
                      agentCanReadLocalPaths: agentCanReadLocalPaths,
                      preferLocalUriFileMentions: preferLocalUriFileMentions,
                    }) === 0)) &&
                J
              ) {
                event.preventDefault();
                dataTransfer.dropEffect = "copy";
                extractDraggedImageFile(dataTransfer)
                  .then((result) => {
                    var onMediaDrop = latestRef4.current.onMediaDrop;
                    if (onMediaDrop) {
                      if (!result)
                        return dataTransfer2.files.length > 0
                          ? onMediaDrop(dataTransfer2.files)
                          : undefined;
                      var dataTransfer = new DataTransfer();
                      dataTransfer.items.add(result);
                      return onMediaDrop(dataTransfer.files);
                    }
                  })
                  .catch((error) => {
                    if (dataTransfer2.files.length > 0)
                      latestRef4.current.onMediaDrop?.(dataTransfer2.files);
                    else {
                      latestRef4.current.recordError?.(
                        uiErrorIds.DRAG_PAYLOAD_EXTRACT_FAILED,
                        error
                      );
                      latestRef4.current.onError?.(
                        `Could not attach image: ${formatErrorMessage(error)}`
                      );
                    }
                  });
              }
            } else {
              event.preventDefault();
              if (event.dataTransfer) {
                event.dataTransfer.dropEffect = "copy";
              }
              if (dataTransfer2.files.length > 0) {
                J(dataTransfer2.files);
              }
              for (let dirEntry of G)
                attachZippedFolder(dirEntry.name, () => zipDirectoryEntry(dirEntry));
            }
          }
        },
        [
          agentCanReadLocalPaths,
          attachZippedFolder,
          latestRef4,
          composerCardRef,
          preferLocalUriFileMentions,
          resetDragState,
        ]
      ),
      handleDragLeave = React.useCallback(
        (event) => {
          if (ref2.current) {
            var dropScopeEl = composerCardRef?.current?.closest("[data-media-drop-scope]") ?? null;
            if (
              event.relatedTarget === null ||
              (dropScopeEl !== null &&
                event.relatedTarget instanceof Node &&
                !dropScopeEl.contains(event.relatedTarget))
            ) {
              resetDragState();
            }
          }
        },
        [composerCardRef, resetDragState]
      );
    React.useEffect(() => {
      initImageDragTracking();
      var handleKeyDown = (event) => {
          if (event.key === "Escape") {
            resetDragState();
          }
        },
        releaseDropGuard = acquireWindowDropGuard(),
        eventListeners = [
          ["dragover", handleDragOver],
          ["drop", handleDrop],
          ["dragleave", handleDragLeave],
          ["dragend", resetDragState],
          ["blur", resetDragState],
        ];
      for (let [eventName, listener] of eventListeners)
        window.addEventListener(eventName, listener);
      window.addEventListener("keydown", handleKeyDown, {
        capture: true,
      });
      return () => {
        releaseDropGuard();
        for (let [eventName, listener] of eventListeners)
          window.removeEventListener(eventName, listener);
        window.removeEventListener("keydown", handleKeyDown, {
          capture: true,
        });
      };
    }, [handleDragOver, handleDrop, handleDragLeave, resetDragState]);
    return {
      isDraggingMedia: isDraggingMedia,
      isShiftRequiredAndMissing: requireShiftKey && !isShiftPressed,
      dragTintStyle: dragTintStyle,
      zippingFolders: zippingFolders,
      attachPickedFolder: onMediaDrop,
    };
  };
  FileUploadInput = React.forwardRef(
    ({ onChange: onChange, accept: accept, multiple: multiple }, ref) => (
      <input
        type="file"
        ref={ref}
        onChange={onChange}
        accept={accept}
        multiple={multiple}
        className="hidden"
      />
    )
  );
  FileUploadInput.displayName = "FileUploadInput";
  useFileUploadDialog = ({ onFilesSelected: onFilesSelected }) => {
    var fileInputRef = React.useRef(null),
      handleFileChange = React.useCallback(
        (event) => {
          event = event.target;
          if (event.files && event.files.length > 0) {
            var selectedFiles = event.files;
            if (
              typeof DataTransfer !== "undefined" &&
              typeof FileList !== "undefined" &&
              event.files instanceof FileList
            ) {
              selectedFiles = new DataTransfer();
              for (let file of Array.from(event.files)) selectedFiles.items.add(file);
              selectedFiles = selectedFiles.files;
            }
            onFilesSelected(selectedFiles);
            event.value = "";
          }
        },
        [onFilesSelected]
      );
    return {
      openFileDialog: React.useCallback(() => {
        fileInputRef.current?.click();
      }, []),
      fileInputRef: fileInputRef,
      handleFileChange: handleFileChange,
    };
  };
  useMagicWorkspaceVcsPref = () => {
    var prefValueStrict = usePrefValueStrict("magicWorkspaceVcs");
    return React.useMemo(() => prefValueStrict ?? 2, [prefValueStrict]);
  };
  useMediaArtifactUploads = (current, onError) => {
    var { saveMediaAsArtifact: saveMediaAsArtifact, deleteMediaArtifact: deleteMediaArtifact } =
        useAgentServiceContext(),
      enabled = useFeatureManager().get("dictationRework")?.enabled ?? false,
      ref = React.useRef(enabled),
      [uploadingMedia, setUploadingMedia] = React.useState(new Set()),
      ref2 = React.useRef([]),
      ref3 = React.useRef(new Map()),
      ref4 = React.useRef(new Set()),
      ref5 = React.useRef(new Set()),
      ref6 = React.useRef(new Set()),
      ref7 = React.useRef(new Map()),
      ref8 = React.useRef(current),
      ref9 = React.useRef(new Set()),
      isUnmountedRef = React.useRef(false),
      generationRef = React.useRef(0),
      clearRetryTimer = React.useCallback((media) => {
        var timerId = ref7.current.get(media);
        if (timerId !== undefined) {
          window.clearTimeout(timerId);
          ref7.current.delete(media);
        }
      }, []),
      clearAllRetryTimers = React.useCallback(() => {
        for (let timerId of ref7.current.values()) window.clearTimeout(timerId);
        ref7.current.clear();
      }, []);
    React.useEffect(() => {
      isUnmountedRef.current = false;
      return () => {
        isUnmountedRef.current = true;
        generationRef.current += 1;
        ref6.current.clear();
        clearAllRetryTimers();
      };
    }, [clearAllRetryTimers]);
    var uploadMedia = React.useCallback(
      (media) => {
        var generation = generationRef.current,
          isStale = () => isUnmountedRef.current || generation !== generationRef.current,
          attemptUpload = async (retryCount) => {
            if (!isStale()) {
              ref6.current.add(media);
              if (retryCount === 0) {
                setUploadingMedia((prev) => {
                  prev = new Set(prev);
                  prev.add(media);
                  return prev;
                });
              }
              var onUploadSuccess = (uri) => {
                  media.uri = uri;
                  ref3.current.set(media, uri);
                  if (ref4.current.has(media)) {
                    deleteMediaArtifact({
                      uri: uri,
                    });
                    ref3.current.delete(media);
                    ref4.current.delete(media);
                  }
                },
                scheduleRetry = () => {
                  if (isStale() || ref4.current.has(media) || !ref8.current.includes(media)) {
                    ref4.current.delete(media);
                  } else {
                    ref7.current.set(
                      media,
                      window.setTimeout(
                        () => {
                          ref7.current.delete(media);
                          if (!isStale() && ref8.current.includes(media)) {
                            attemptUpload(retryCount + 1);
                          }
                        },
                        Math.min(1e3 * 2 ** retryCount, 3e4)
                      )
                    );
                  }
                };
              try {
                let lastError,
                  file = mediaFileMap.get(media);
                if (file) {
                  try {
                    let { uri: uri } = await saveMediaAsArtifact({
                      media: create(codeiumCommonPb.MediaSchema, {
                        ...media,
                        uri: getFilePath(file) ?? "",
                      }),
                    });
                    if (isStale()) return;
                    if (uri) {
                      onUploadSuccess(uri);
                      return;
                    }
                  } catch (error) {
                    if (isStale()) return;
                    if (ref.current && isRetryableUploadError(error)) {
                      scheduleRetry();
                      return;
                    }
                    console.warn("Copy by path failed; uploading bytes", error);
                  }
                  try {
                    let value = new Uint8Array(await file.arrayBuffer());
                    if (isStale()) return;
                    media.payload = {
                      case: "inlineData",
                      value: value,
                    };
                  } catch {
                    if (isStale()) return;
                    ref5.current.add(media);
                    onError?.(`Could not read ${file.name}.`);
                    return;
                  }
                }
                for (let attempt = 1; attempt <= 3; attempt++)
                  try {
                    let response = await saveMediaAsArtifact({
                      media: media,
                    });
                    if (isStale()) return;
                    if (response.uri) {
                      onUploadSuccess(response.uri);
                      return;
                    }
                  } catch (error) {
                    if (isStale()) return;
                    if (ref.current && isRetryableUploadError(error)) {
                      scheduleRetry();
                      return;
                    }
                    lastError = error;
                    console.error(`Failed to save media artifact (attempt ${attempt}/3)`, error);
                    if (
                      attempt < 3 &&
                      (await new Promise((resolve) =>
                        setTimeout(resolve, Math.min(1e3 * Math.pow(2, attempt - 1), 5e3))
                      ),
                      isStale())
                    )
                      return;
                  }
                ref5.current.add(media);
                console.error("Media upload failed after 3 attempts.", lastError);
                onError?.("Media upload failed after 3 attempts.");
              } finally {
                if (generation === generationRef.current) {
                  ref6.current.delete(media);
                  if (retryCount === 0) {
                    setUploadingMedia((prev) => {
                      if (!prev.has(media)) return prev;
                      prev = new Set(prev);
                      prev.delete(media);
                      return prev;
                    });
                  }
                }
              }
            }
          };
        return attemptUpload(0);
      },
      [saveMediaAsArtifact, deleteMediaArtifact, onError]
    );
    React.useEffect(() => {
      ref.current = enabled;
      ref8.current = current;
      var set = new Set(current);
      for (var G of ref9.current) {
        if (!set.has(G)) ref9.current.delete(G);
      }
      G = ref2.current;
      current.forEach((item) => {
        var isVideo = item.mimeType.startsWith("video/"),
          isAudio = enabled && item.mimeType.startsWith("audio/"),
          isImage = item.mimeType.startsWith("image/"),
          isPdf = item.mimeType === "application/pdf",
          isText = isTextFileType(item.mimeType),
          isBinaryOrArchive = isBinaryOrArchiveMime(item.mimeType),
          hasInlineData = item.payload.case === "inlineData",
          isAlreadyTracked =
            ref9.current.has(item) ||
            ref3.current.has(item) ||
            ref6.current.has(item) ||
            uploadingMedia.has(item) ||
            ref7.current.has(item),
          hasFailed = ref5.current.has(item);
        if (!(
          !(isVideo || isAudio || isImage || isPdf || isText || isBinaryOrArchive) ||
          !hasInlineData ||
          isAlreadyTracked ||
          item.uri ||
          hasFailed
        )) {
          uploadMedia(item);
        }
      });
      G.forEach((item) => {
        if (!set.has(item)) {
          clearRetryTimer(item);
          let uri = ref3.current.get(item);
          if (uri) {
            deleteMediaArtifact({
              uri: uri,
            });
            ref3.current.delete(item);
          } else {
            if (ref6.current.has(item) || uploadingMedia.has(item)) {
              ref4.current.add(item);
            }
          }
        }
      });
      ref2.current = current;
    }, [
      current,
      uploadingMedia,
      saveMediaAsArtifact,
      deleteMediaArtifact,
      uploadMedia,
      enabled,
      clearRetryTimer,
    ]);
    var getMedia = React.useCallback(
        () =>
          current.map((item) =>
            (item.mimeType.startsWith("video/") ||
              item.mimeType.startsWith("audio/") ||
              item.mimeType === "application/pdf" ||
              isTextFileType(item.mimeType) ||
              isBinaryOrArchiveMime(item.mimeType)) &&
            item.uri &&
            !isRemoteArtifactUri(item?.uri) &&
            ref3.current.has(item)
              ? create(codeiumCommonPb.MediaSchema, {
                  ...item,
                  payload: {
                    case: "inlineData",
                    value: new Uint8Array(),
                  },
                })
              : item
          ),
        [current]
      ),
      forgetTrackedUploads = React.useCallback(() => {
        generationRef.current += 1;
        ref9.current = new Set(ref8.current);
        clearAllRetryTimers();
        ref6.current.clear();
        ref2.current = [];
        ref3.current.clear();
        ref4.current.clear();
        ref5.current.clear();
        setUploadingMedia((prev) => (prev.size === 0 ? prev : new Set()));
      }, [clearAllRetryTimers]);
    return {
      isUploading: uploadingMedia.size > 0,
      getMedia: getMedia,
      forgetTrackedUploads: forgetTrackedUploads,
    };
  };
  mendelFlagsPromise = null;
  mendelFlagsFetchedAt = 0;
  useMendelFlag = (flagKey) => {
    var { getMendelFlags: getMendelFlags } = useAgentServiceContext(),
      [flag, setFlag] = React.useState(undefined);
    React.useEffect(() => {
      (async () => {
        if (getMendelFlags) {
          let now = Date.now();
          if (!mendelFlagsPromise || now - mendelFlagsFetchedAt > 3e5) {
            mendelFlagsPromise = getMendelFlags();
            mendelFlagsFetchedAt = now;
          }
          try {
            let experiment = ((await mendelFlagsPromise).experimentConfig?.experiments ?? []).find(
              (item) => item.keyString === flagKey
            );
            setFlag(experiment);
          } catch (error) {
            undefined;
            console.error("Failed to fetch Mendel flags", error);
            mendelFlagsPromise = null;
          }
        }
      })();
    }, [getMendelFlags, flagKey]);
    return flag;
  };
  useIsMendelExperimentEnabled = (flag) => ((flag = useMendelFlag(flag)) ? !flag.disabled : false);
  useMendelIntParam = (flagKey, defaultValue) => {
    var mendelFlag = useMendelFlag(flagKey),
      [value, setValue] = React.useState(defaultValue);
    React.useEffect(() => {
      if (mendelFlag && !mendelFlag.disabled) {
        let parsedValue = parseInt(mendelFlag?.payload?.value ?? "", 10);
        if (!isNaN(parsedValue)) {
          setValue(parsedValue);
        }
      }
    }, [mendelFlag]);
    return value;
  };
  useOpenProjectSettings = () => {
    var settingsFeature = useSettingsFeature(),
      projectManagementService = useProjectManagementService(),
      openSettings = settingsFeature.useOpenSettings();
    return React.useCallback(
      (options) => {
        var targetProjectId = options?.targetProjectId;
        if (
          targetProjectId &&
          (projectManagementService.getProjectStateProvider(targetProjectId).getState()?.project
            ?.isWorkspaceOnly ??
            false)
        ) {
          openSettings({
            ...options,
            targetProjectId: undefined,
            targetScreen: options?.targetScreen ?? "General",
          });
        } else {
          openSettings(options);
        }
      },
      [openSettings, projectManagementService]
    );
  };
  useCacheBustedImageUrl = (base) => {
    var [cacheBusted, setCacheBusted] = React.useState(null);
    React.useEffect(() => {
      if (
        base &&
        !base.startsWith("blob:") &&
        !base.startsWith("file:") &&
        base.startsWith("http")
      ) {
        var isActive = true,
          timeoutId,
          startedAt = Date.now(),
          checkImageHead = (shouldBust) => {
            if (isActive) {
              fetch(base, {
                method: "HEAD",
              })
                .then((result) => {
                  if (isActive) {
                    result = result.headers.get("content-length");
                    if (result === "11418") {
                      if (Date.now() - startedAt < 12e4) {
                        timeoutId = setTimeout(() => {
                          checkImageHead(true);
                        }, 2e3);
                      }
                    } else {
                      if (result && shouldBust) {
                        result = base.includes("?") ? "&" : "?";
                        setCacheBusted({
                          base: base,
                          busted: `${base}${result}t=${Date.now()}`,
                        });
                      }
                    }
                  }
                })
                .catch((error) => {
                  console.error("failed to fetch HEAD for ", base, error);
                });
            }
          };
        checkImageHead(false);
        return () => {
          isActive = false;
          clearTimeout(timeoutId);
        };
      }
    }, [base]);
    return cacheBusted && cacheBusted.base === base ? cacheBusted.busted : base;
  };
  useScreenRecordingCapture = ({
    cascadeId: cascadeId,
    handleScreenRecording: handleScreenRecording,
    addSelectedMedia: addSelectedMedia,
  }) => ({
    captureScreenRecording: React.useCallback(async () => {
      try {
        let response = await handleScreenRecording(
          create(HandleScreenRecordingRequestSchema, {
            cascadeId: cascadeId,
          })
        );
        if (response.videoData.length > 0) {
          let blob = new Blob([Uint8Array.from(response.videoData)], {
              type: "video/webm",
            }),
            { durationSeconds: durationSeconds } = await ensureMinVideoDuration(blob),
            { inlineData: inlineData } = await compressImageToInlineData(
              await createVideoThumbnailDataUrl(Uint8Array.from(response.videoData), "video/webm"),
              "image/png",
              10240,
              320
            ),
            media = create(codeiumCommonPb.MediaSchema, {
              mimeType: "video/webm",
              uri: "",
              payload: {
                case: "inlineData",
                value: response.videoData,
              },
              durationSeconds: durationSeconds,
              thumbnail: inlineData,
            });
          addSelectedMedia([media]);
        }
        console.debug("Screen recording request response:", response);
      } catch (error) {
        undefined;
        console.error("Failed to start screen recording", error);
      }
    }, [handleScreenRecording, cascadeId, addSelectedMedia]),
  });
  WINDOW_DRAG_STYLE = {
    WebkitAppRegion: "drag",
  };
  style3 = {
    WebkitAppRegion: "no-drag",
  };
  useDesktopWindowDragStyle = () => {
    var enableDrag = useFeatureManager().get("desktopWindow")?.enableDrag ?? false;
    return {
      dragStyle: React.useMemo(() => (enableDrag ? WINDOW_DRAG_STYLE : {}), [enableDrag]),
    };
  };
  useIsConversationStarting = (cascadeId) =>
    useSelector((state) => selectIsConversationCreating(state, cascadeId));
  RegisterInputSurface = ({ id: id, matchesFocus: matchesFocus }) => {
    var { inputBoxRef: inputBoxRef } = React.useContext(InputBoxContext);
    useRegisterInputSurface(id, inputBoxRef, matchesFocus);
    return null;
  };
  MermaidDiagramComponentContext = React.createContext(null);
  MermaidDiagramProvider = ({
    children: children,
    MermaidDiagramComponent: MermaidDiagramComponent,
  }) => (
    <MermaidDiagramComponentContext.Provider
      value={{
        MermaidDiagramComponent: MermaidDiagramComponent,
      }}
    >
      {children}
    </MermaidDiagramComponentContext.Provider>
  );
  useMermaidDiagramComponent = () => {
    var context = React.useContext(MermaidDiagramComponentContext);
    if (!context) throw Error("MermaidDiagramComponent not found");
    return context.MermaidDiagramComponent;
  };
  StatusBarComponentContext = React.createContext(null);
  StatusBarComponentProvider = ({ children: children, StatusBarComponent: StatusBarComponent }) => (
    <StatusBarComponentContext.Provider
      value={{
        StatusBarComponent: StatusBarComponent,
      }}
    >
      {children}
    </StatusBarComponentContext.Provider>
  );
  useStatusBarComponent = () => {
    var context = React.useContext(StatusBarComponentContext);
    if (!context) throw Error("StatusBarComponent context not provded");
    return context.StatusBarComponent;
  };
  DEFAULT_ACTUATOR_BACKOFF = {
    initialMs: 1e3,
    maxMs: 1e4,
    jitter: 0.2,
  };
  ExponentialBackoff = class {
    constructor(opts, random = Math.random) {
      this.opts = opts;
      this.random = random;
      this.attempt = 0;
    }
    next() {
      return computeBackoffDelayMs(this.attempt++, this.opts, this.random);
    }
    reset() {
      this.attempt = 0;
    }
  };
  ACTUATOR_REASON_REGEX = /\bACTUATOR_[A-Z_]+\b/;
  file_third_party_jetski_actuator_pb_actuator = fileDesc(
    "Ci10aGlyZF9wYXJ0eS9qZXRza2kvYWN0dWF0b3JfcGIvYWN0dWF0b3IucHJvdG8SD2V4YS5hY3R1YXRvcl9wYiL9AgoQU3Vic2NyaWJlUmVxdWVzdBIYChBwcm90b2NvbF92ZXJzaW9uGAEgASgNEhUKDWFjdHVhdG9yX3R5cGUYAiABKAkSEwoLYWN0dWF0b3JfaWQYAyABKAkSHQoVYWN0dWF0b3JfdHlwZV92ZXJzaW9uGAQgASgNEiMKBWhlbGxvGAUgASgLMhQuZ29vZ2xlLnByb3RvYnVmLkFueRIYChBjb252ZXJzYXRpb25faWRzGAYgAygJEj0KDmluaXRpYWxfc3RhdHVzGAcgASgLMiUuZXhhLmFjdHVhdG9yX3BiLkFjdHVhdG9yU3RhdHVzUmVwb3J0EhMKC2NsaWVudF9uYW1lGAggASgJEhYKDmNsaWVudF92ZXJzaW9uGAkgASgJEhoKEmNsaWVudF9pbnN0YW5jZV9pZBgKIAEoCRI9Cg5pbml0aWFsX3BhdXNlcxgLIAMoCzIlLmV4YS5hY3R1YXRvcl9wYi5BY3R1YXRvclN0YXR1c1JlcG9ydCLZAQoNU2VydmVyTWVzc2FnZRIsCgNhY2sYASABKAsyHS5leGEuYWN0dWF0b3JfcGIuU3Vic2NyaWJlQWNrSAASMwoHcmVxdWVzdBgCIAEoCzIgLmV4YS5hY3R1YXRvcl9wYi5BY3R1YXRvclJlcXVlc3RIABIpCgZub3RpY2UYAyABKAsyFy5leGEuYWN0dWF0b3JfcGIuTm90aWNlSAASLwoJaGVhcnRiZWF0GAQgASgLMhouZXhhLmFjdHVhdG9yX3BiLkhlYXJ0YmVhdEgAQgkKB21lc3NhZ2UiyAIKDFN1YnNjcmliZUFjaxITCgthY3R1YXRvcl9pZBgBIAEoCRIVCg1zZXNzaW9uX3Rva2VuGAIgASgJEhgKEHByb3RvY29sX3ZlcnNpb24YAyABKA0SIQoZYWN0dWF0b3JfdHlwZV92ZXJzaW9uX21pbhgEIAEoDRIhChlhY3R1YXRvcl90eXBlX3ZlcnNpb25fbWF4GAUgASgNEiAKGGFjdHVhdG9yX3R5cGVfY29tcGF0aWJsZRgGIAEoCBIvCgZsaW1pdHMYByABKAsyHy5leGEuYWN0dWF0b3JfcGIuQWN0dWF0b3JMaW1pdHMSGwoTc2VydmVyX3RpbWVfdW5peF9tcxgIIAEoAxI8Cg1hY3RpdmVfcGF1c2VzGAkgAygLMiUuZXhhLmFjdHVhdG9yX3BiLkFjdHVhdG9yU3RhdHVzUmVwb3J0IqkCCg5BY3R1YXRvckxpbWl0cxIUCgxtYXhfaWRfYnl0ZXMYASABKA0SHAoUbWF4X2NvbnZlcnNhdGlvbl9pZHMYAiABKA0SFwoPbWF4X2hlbGxvX2J5dGVzGAMgASgNEhkKEW1heF9wYXlsb2FkX2J5dGVzGAQgASgNEhEKCW1heF9ibG9icxgFIAEoDRIWCg5tYXhfYmxvYl9ieXRlcxgGIAEoDRIZChFtYXhfZnVsZmlsbF9ieXRlcxgHIAEoDRIXCg9tYXhfZXJyb3JfYnl0ZXMYCCABKA0SGAoQbWF4X2RldGFpbF9ieXRlcxgJIAEoDRIdChVtYXhfYmxvYl9kaW1lbnNpb25fcHgYCiABKA0SFwoPYmxvYl9taW1lX3R5cGVzGAsgAygJItgBCg9BY3R1YXRvclJlcXVlc3QSEgoKcmVxdWVzdF9pZBgBIAEoCRIVCg1hY3R1YXRvcl90eXBlGAIgASgJEhwKFHJvb3RfY29udmVyc2F0aW9uX2lkGAMgASgJEhIKCmNhc2NhZGVfaWQYBCABKAkSGAoQZGVhZGxpbmVfdW5peF9tcxgFIAEoAxIWCg5yZWRpc3BhdGNoYWJsZRgGIAEoCBIPCgdhdHRlbXB0GAcgASgNEiUKB3BheWxvYWQYCCABKAsyFC5nb29nbGUucHJvdG9idWYuQW55IogBCgZOb3RpY2USFQoNYWN0dWF0b3JfdHlwZRgBIAEoCRI0CgxsZWFzZV9zdGF0dXMYAiABKAsyHC5leGEuYWN0dWF0b3JfcGIuTGVhc2VTdGF0dXNIABInCgdwYXlsb2FkGAMgASgLMhQuZ29vZ2xlLnByb3RvYnVmLkFueUgAQggKBm5vdGljZSLBAQoLTGVhc2VTdGF0dXMSHAoUcm9vdF9jb252ZXJzYXRpb25faWQYASABKAkSHQoVb3duZXJfY29udmVyc2F0aW9uX2lkGAIgASgJEhkKEW93bmVyX2FjdHVhdG9yX2lkGAMgASgJEhIKCmdlbmVyYXRpb24YBCABKAQSFAoMYWdlbnRfYWN0aXZlGAUgASgIEhYKDnBhdXNlZF9ieV91c2VyGAYgASgIEhgKEHJlZnVzZWRfYnlfZmVuY2UYByABKAgiCwoJSGVhcnRiZWF0IrMBCg1VcGRhdGVSZXF1ZXN0EhUKDWFjdHVhdG9yX3R5cGUYASABKAkSEwoLYWN0dWF0b3JfaWQYAiABKAkSFQoNc2Vzc2lvbl90b2tlbhgDIAEoCRIjCgVoZWxsbxgEIAEoCzIULmdvb2dsZS5wcm90b2J1Zi5BbnkSIAoYcmVwbGFjZV9jb252ZXJzYXRpb25faWRzGAUgASgIEhgKEGNvbnZlcnNhdGlvbl9pZHMYBiADKAkiEAoOVXBkYXRlUmVzcG9uc2UiWgoEQmxvYhIMCgRuYW1lGAEgASgJEhEKCW1pbWVfdHlwZRgCIAEoCRIMCgRkYXRhGAMgASgMEhAKCHdpZHRoX3B4GAQgASgNEhEKCWhlaWdodF9weBgFIAEoDSLyAQoORnVsZmlsbFJlcXVlc3QSEgoKcmVxdWVzdF9pZBgBIAEoCRIVCg1hY3R1YXRvcl90eXBlGAIgASgJEhMKC2FjdHVhdG9yX2lkGAMgASgJEhUKDXNlc3Npb25fdG9rZW4YBCABKAkSJwoHcGF5bG9hZBgFIAEoCzIULmdvb2dsZS5wcm90b2J1Zi5BbnlIABIvCgVlcnJvchgGIAEoCzIeLmV4YS5hY3R1YXRvcl9wYi5BY3R1YXRvckVycm9ySAASJAoFYmxvYnMYByADKAsyFS5leGEuYWN0dWF0b3JfcGIuQmxvYkIJCgdvdXRjb21lIlIKDUFjdHVhdG9yRXJyb3ISMAoEY29kZRgBIAEoDjIiLmV4YS5hY3R1YXRvcl9wYi5BY3R1YXRvckVycm9yQ29kZRIPCgdtZXNzYWdlGAIgASgJIhEKD0Z1bGZpbGxSZXNwb25zZSKPAQoTUmVwb3J0U3RhdHVzUmVxdWVzdBIVCg1hY3R1YXRvcl90eXBlGAEgASgJEhMKC2FjdHVhdG9yX2lkGAIgASgJEhUKDXNlc3Npb25fdG9rZW4YAyABKAkSNQoGc3RhdHVzGAQgASgLMiUuZXhhLmFjdHVhdG9yX3BiLkFjdHVhdG9yU3RhdHVzUmVwb3J0IswBChRBY3R1YXRvclN0YXR1c1JlcG9ydBIvCgZzdGF0dXMYASABKA4yHy5leGEuYWN0dWF0b3JfcGIuQWN0dWF0b3JTdGF0dXMSHAoUcm9vdF9jb252ZXJzYXRpb25faWQYAiABKAkSOAoPZGVncmFkZWRfcmVhc29uGAMgASgOMh8uZXhhLmFjdHVhdG9yX3BiLkRlZ3JhZGVkUmVhc29uEg4KBmRldGFpbBgEIAEoCRIbChNvYnNlcnZlZF9hdF91bml4X21zGAUgASgDIhYKFFJlcG9ydFN0YXR1c1Jlc3BvbnNlKpgCChFBY3R1YXRvckVycm9yQ29kZRIjCh9BQ1RVQVRPUl9FUlJPUl9DT0RFX1VOU1BFQ0lGSUVEEAASKwonQUNUVUFUT1JfRVJST1JfQ09ERV9VTlNVUFBPUlRFRF9SRVFVRVNUEAESJwojQUNUVUFUT1JfRVJST1JfQ09ERV9JTlZBTElEX1JFUVVFU1QQAhIlCiFBQ1RVQVRPUl9FUlJPUl9DT0RFX1VTRVJfVEFLRU9WRVIQAxIcChhBQ1RVQVRPUl9FUlJPUl9DT0RFX0JVU1kQBBIhCh1BQ1RVQVRPUl9FUlJPUl9DT0RFX0FCQU5ET05FRBAFEiAKHEFDVFVBVE9SX0VSUk9SX0NPREVfSU5URVJOQUwQBirvAQoOQWN0dWF0b3JTdGF0dXMSHwobQUNUVUFUT1JfU1RBVFVTX1VOU1BFQ0lGSUVEEAASGwoXQUNUVUFUT1JfU1RBVFVTX0hFQUxUSFkQARIcChhBQ1RVQVRPUl9TVEFUVVNfREVHUkFERUQQAhIhCh1BQ1RVQVRPUl9TVEFUVVNfVVNFUl9UQUtFT1ZFUhADEh0KGUFDVFVBVE9SX1NUQVRVU19VU0VSX1NUT1AQBBIfChtBQ1RVQVRPUl9TVEFUVVNfVVNFUl9SRVNVTUUQBRIeChpBQ1RVQVRPUl9TVEFUVVNfR09JTkdfQVdBWRAGKvEBCg5EZWdyYWRlZFJlYXNvbhIfChtERUdSQURFRF9SRUFTT05fVU5TUEVDSUZJRUQQABIqCiZERUdSQURFRF9SRUFTT05fRVhFQ1VUT1JfTk9UX0lOU1RBTExFRBABEikKJURFR1JBREVEX1JFQVNPTl9FWEVDVVRPUl9ESVNDT05ORUNURUQQAhImCiJERUdSQURFRF9SRUFTT05fUEVSTUlTU0lPTl9NSVNTSU5HEAMSJAogREVHUkFERURfUkVBU09OX0VYRUNVVE9SX0NSQVNIRUQQBBIZChVERUdSQURFRF9SRUFTT05fT1RIRVIQBTLhAgoPQWN0dWF0b3JTZXJ2aWNlElIKCVN1YnNjcmliZRIhLmV4YS5hY3R1YXRvcl9wYi5TdWJzY3JpYmVSZXF1ZXN0Gh4uZXhhLmFjdHVhdG9yX3BiLlNlcnZlck1lc3NhZ2UiADABEksKBlVwZGF0ZRIeLmV4YS5hY3R1YXRvcl9wYi5VcGRhdGVSZXF1ZXN0Gh8uZXhhLmFjdHVhdG9yX3BiLlVwZGF0ZVJlc3BvbnNlIgASTgoHRnVsZmlsbBIfLmV4YS5hY3R1YXRvcl9wYi5GdWxmaWxsUmVxdWVzdBogLmV4YS5hY3R1YXRvcl9wYi5GdWxmaWxsUmVzcG9uc2UiABJdCgxSZXBvcnRTdGF0dXMSJC5leGEuYWN0dWF0b3JfcGIuUmVwb3J0U3RhdHVzUmVxdWVzdBolLmV4YS5hY3R1YXRvcl9wYi5SZXBvcnRTdGF0dXNSZXNwb25zZSIAQhjyAhVPUEVOX1RPX09QQVFVRV9IWUJSSURiBnByb3RvMw",
    [file_google_protobuf_any]
  );
  SubscribeRequestSchema = messageDesc(file_third_party_jetski_actuator_pb_actuator, 0);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 1);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 2);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 3);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 4);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 5);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 6);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 7);
  UpdateRequestSchema = messageDesc(file_third_party_jetski_actuator_pb_actuator, 8);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 9);
  BlobSchema = messageDesc(file_third_party_jetski_actuator_pb_actuator, 10);
  FulfillRequestSchema = messageDesc(file_third_party_jetski_actuator_pb_actuator, 11);
  ActuatorErrorSchema = messageDesc(file_third_party_jetski_actuator_pb_actuator, 12);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 13);
  ReportStatusRequestSchema = messageDesc(file_third_party_jetski_actuator_pb_actuator, 14);
  ActuatorStatusReportSchema = messageDesc(file_third_party_jetski_actuator_pb_actuator, 15);
  messageDesc(file_third_party_jetski_actuator_pb_actuator, 16);
  enumDesc(file_third_party_jetski_actuator_pb_actuator, 0);
  ActuatorStatus = {
    UNSPECIFIED: 0,
    HEALTHY: 1,
    DEGRADED: 2,
    USER_TAKEOVER: 3,
    USER_STOP: 4,
    USER_RESUME: 5,
    GOING_AWAY: 6,
    0: "UNSPECIFIED",
    1: "HEALTHY",
    2: "DEGRADED",
    3: "USER_TAKEOVER",
    4: "USER_STOP",
    5: "USER_RESUME",
    6: "GOING_AWAY",
  };
  enumDesc(file_third_party_jetski_actuator_pb_actuator, 1);
  enumDesc(file_third_party_jetski_actuator_pb_actuator, 2);
  ActuatorService = file_third_party_jetski_actuator_pb_actuator.services[0];
  ACTUATOR_TYPE_REGEX = /^[a-z][a-z0-9_]{0,31}$/;
  ACTUATOR_ID_REGEX = /^[A-Za-z0-9._:-]{1,128}$/;
  ActuatorLimitError = class extends Error {
    constructor(message) {
      super(message);
      this.name = "ActuatorLimitError";
    }
  };
  textEncoder2 = new TextEncoder();
  DEFAULT_ACTUATOR_LOGGER = {
    debug: (message, ...args) => {
      console.debug(`[ActuatorClient] ${message}`, ...args);
    },
    info: (message, ...args) => {
      console.info(`[ActuatorClient] ${message}`, ...args);
    },
    warn: (message, ...args) => {
      console.warn(`[ActuatorClient] ${message}`, ...args);
    },
    error: (message, ...args) => {
      console.error(`[ActuatorClient] ${message}`, ...args);
    },
  };
  InFlightActuatorRequest = class InFlightActuatorRequestImpl {
    constructor(requestId, sessionToken, deadlineMs, sender) {
      this.requestId = requestId;
      this.sessionToken = sessionToken;
      this.deadlineMs = deadlineMs;
      this.sender = sender;
      this.abandonedFlag = this.settled = false;
      this.controller = new AbortController();
      this.JSC$13741_timers = [];
      requestId = Math.max(0, deadlineMs - Date.now());
      this.JSC$13741_timers.push(
        setTimeout(() => {
          this.abandon("request deadline exceeded");
        }, requestId),
        setTimeout(() => {
          if (!this.settled) {
            this.sender.expire(this);
          }
        }, requestId + 3e4)
      );
    }
    get isSettled() {
      return this.settled;
    }
    get abandoned() {
      return this.abandonedFlag;
    }
    get signal() {
      return this.controller.signal;
    }
    fulfill(result, blobs = []) {
      this.claim();
      return this.sender.result(this, result, blobs);
    }
    fail(code, message) {
      this.claim();
      return this.sender.error(this, code, message);
    }
    abandon(reason) {
      if (!(this.abandonedFlag || this.settled)) {
        this.abandonedFlag = true;
        this.controller.abort(Error(reason));
      }
    }
    dispose() {
      for (let timer of this.JSC$13741_timers) clearTimeout(timer);
    }
    claim() {
      if (this.settled) throw Error(`request ${this.requestId} was already fulfilled`);
      this.settled = true;
      this.dispose();
    }
  };
  ActuatorRegistration = class ActuatorRegistrationImpl {
    constructor(host, handler) {
      this.host = host;
      this.handler = handler;
      this.stateValue = "stopped";
      this.restartLoop = this.looping = this.unsubscribed = this.active = false;
      this.generation = 0;
      this.awaitingAck = this.shuttingDown = false;
      this.ackWaiters = [];
      this.statusJobs = [];
      this.forceReconnect = this.statusPumping = false;
      this.sessionToken = "";
      this.clockSkewMs = 0;
      this.pauses = [];
      this.loggedUnimplemented = false;
      this.statuses = new Map();
      this.collapsedPause = false;
      this.latestConvSeq = this.latestHelloSeq = this.updateSeq = this.lastObservedMs = 0;
      this.inFlight = new Map();
      this.fulfilled = new Map();
      this.backoff = new ExponentialBackoff(host.opts.backoff, host.opts.random);
      this.sender = {
        result: (request, result, blobs) =>
          this.settle(
            request,
            () => ({
              case: "payload",
              value: anyPack(this.handler.schemas.result, result),
            }),
            blobs
          ),
        error: (request, code, message) =>
          this.settle(request, () => createActuatorErrorOutcome(code, message), []),
        expire: (request) => {
          if (this.inFlight.get(request.requestId) === request) {
            this.inFlight.delete(request.requestId);
            request.dispose();
            this.host.logger.warn(
              `${this.label()} request ${request.requestId} was never fulfilled`
            );
          }
        },
      };
    }
    get actuatorType() {
      return this.handler.actuatorType;
    }
    get actuatorId() {
      return this.handler.actuatorId;
    }
    get state() {
      return this.stateValue;
    }
    get activePauses() {
      return this.pauses;
    }
    start() {
      if (!this.unsubscribed && this.host.running) {
        if (!this.active) {
          this.active = true;
          this.generation++;
          this.shutdownPromise = undefined;
          this.streamAbort?.abort();
          this.wake?.abort();
          flushAckWaiters(this);
        }
        startActuatorSubscribeLoop(this);
      }
    }
    async unsubscribe() {
      if (this.unsubscribed) {
        await this.shutdownPromise;
      } else {
        this.unsubscribed = true;
        this.host.remove(this);
        clearFulfilledRequests(this);
        await shutdownActuatorRegistration(this);
      }
    }
    onRequest(request) {
      var sessionToken = this.sessionToken,
        requestId = request.requestId,
        existingRequest = this.inFlight.get(requestId);
      if (existingRequest) {
        existingRequest.sessionToken = sessionToken;
        this.host.logger.debug(
          `${this.label()} redispatch of running request ${requestId} (attempt ${request.attempt}); not re-run`
        );
      } else {
        pruneFulfilledRequests(this);
        var fulfilledEntry = this.fulfilled.get(requestId);
        if (fulfilledEntry) {
          this.host.logger.debug(
            `${this.label()} redispatch of fulfilled request ${requestId}; re-sending its outcome`
          );
          let activeSessionToken = sessionToken;
          deliverFulfillWithRetry(
            this,
            {
              token: () => {
                if (this.sessionToken) {
                  activeSessionToken = this.sessionToken;
                }
                return activeSessionToken;
              },
              deadlineMs: computeRequestDeadlineMs(request, this.clockSkewMs),
            },
            fulfilledEntry.request
          ).then((result) => {
            if (result.status === "delivered" && this.fulfilled.get(requestId) === fulfilledEntry) {
              evictFulfilledRequest(this, requestId);
            }
          });
        } else {
          var inFlightActuatorRequest = new InFlightActuatorRequest(
            requestId,
            sessionToken,
            computeRequestDeadlineMs(request, this.clockSkewMs),
            this.sender
          );
          this.inFlight.set(requestId, inFlightActuatorRequest);
          try {
            var payload = request.payload
              ? anyUnpack(request.payload, this.handler.schemas.request)
              : undefined;
          } catch (error) {
            inFlightActuatorRequest.fail(
              2,
              `undecodable ${this.handler.schemas.request.typeName}: ${stringifyError(error)}`
            );
            return;
          }
          if (payload === undefined)
            inFlightActuatorRequest.fail(
              2,
              `payload is not ${this.handler.schemas.request.typeName}`
            );
          else {
            request = {
              requestId: requestId,
              rootConversationId: request.rootConversationId,
              cascadeId: request.cascadeId,
              deadlineUnixMs: Number(request.deadlineUnixMs),
              redispatchable: request.redispatchable,
              attempt: request.attempt,
              payload: payload,
            };
            try {
              let handlerResult = this.handler.onRequest(request, inFlightActuatorRequest);
              if (handlerResult) {
                handlerResult.catch((error) => {
                  handleActuatorHandlerError(this, inFlightActuatorRequest, error);
                });
              }
            } catch (error) {
              handleActuatorHandlerError(this, inFlightActuatorRequest, error);
            }
          }
        }
      }
    }
    async settle(request, buildOutcome, rawBlobs) {
      let makeErrorRequest = (errorMessage) =>
          create(FulfillRequestSchema, {
            requestId: request.requestId,
            actuatorType: this.handler.actuatorType,
            actuatorId: this.handler.actuatorId,
            outcome: createActuatorErrorOutcome(
              6,
              truncateUtf8Bytes(
                errorMessage,
                getPositiveOrDefault(this.limits?.maxErrorBytes, 16384)
              )
            ),
          }),
        fulfillRequest,
        limitError;
      try {
        let outcome = buildOutcome(),
          blobs = rawBlobs.map((item) => create(BlobSchema, item));
        if (outcome.case === "error") {
          outcome.value.message = truncateUtf8Bytes(
            outcome.value.message,
            getPositiveOrDefault(this.limits?.maxErrorBytes, 16384)
          );
        }
        fulfillRequest = create(FulfillRequestSchema, {
          requestId: request.requestId,
          actuatorType: this.handler.actuatorType,
          actuatorId: this.handler.actuatorId,
          outcome: outcome,
          blobs: blobs,
        });
        let length = toBinary(FulfillRequestSchema, fulfillRequest).length;
        limitError = checkActuatorFulfillLimits(fulfillRequest, this.limits, length);
      } catch (error) {
        this.host.logger.error(`${this.label()} cannot encode result`, error);
        fulfillRequest = makeErrorRequest(`cannot encode result: ${stringifyError(error)}`);
      }
      if (limitError) {
        this.host.logger.warn(
          `${this.label()} ${request.requestId}: ${limitError}; sending result exceeds limits`
        );
        fulfillRequest = create(FulfillRequestSchema, {
          requestId: request.requestId,
          actuatorType: this.handler.actuatorType,
          actuatorId: this.handler.actuatorId,
          outcome: createActuatorErrorOutcome(6, "result exceeds limits"),
        });
      }
      rawBlobs = buildOutcome = false;
      try {
        let deliveryResult = await deliverFulfillWithRetry(
          this,
          {
            token: () => request.sessionToken,
            deadlineMs: request.deadlineMs,
          },
          fulfillRequest
        );
        buildOutcome = deliveryResult.status === "delivered";
        rawBlobs = deliveryResult.status === "stopped";
        return limitError
          ? {
              ...deliveryResult,
              limitExceeded: true,
            }
          : deliveryResult;
      } finally {
        undefined;
        request.dispose();
        if (this.inFlight.get(request.requestId) === request) {
          this.inFlight.delete(request.requestId);
        }
        evictFulfilledRequest(this, request.requestId);
        if (!(buildOutcome || rawBlobs || this.unsubscribed || this.host.stopSignal.aborted)) {
          recordFulfilledRequest(this, request.requestId, fulfillRequest);
        }
      }
    }
    onNotice(noticeMessage) {
      noticeMessage = noticeMessage.notice;
      if (noticeMessage.case === "leaseStatus") {
        let value = noticeMessage.value;
        safeInvokeActuatorHook(this, "onNotice", () => {
          this.handler.onNotice?.({
            leaseStatus: value,
          });
        });
      } else if (noticeMessage.case === "payload") {
        let notice = this.handler.schemas.notice;
        if (notice) {
          try {
            var payload = anyUnpack(noticeMessage.value, notice);
          } catch (error) {
            this.host.logger.warn(`${this.label()} undecodable notice payload`, error);
            return;
          }
          if (payload === undefined) {
            this.host.logger.warn(
              `${this.label()} notice payload ${noticeMessage.value.typeUrl} is not ${notice.typeName}`
            );
          } else {
            safeInvokeActuatorHook(this, "onNotice", () => {
              this.handler.onNotice?.({
                payload: payload,
              });
            });
          }
        } else this.host.logger.debug(`${this.label()} notice payload ignored`);
      }
    }
    update(options) {
      if (this.unsubscribed) return Promise.reject(Error(`${this.label()} is unsubscribed`));
      if (options.hello !== undefined)
        try {
          validateActuatorHelloSize(
            anyPack(this.handler.schemas.hello, options.hello).value.length,
            this.limits
          );
        } catch (error) {
          return Promise.reject(error instanceof Error ? error : Error(String(error)));
        }
      var helloSeq = ++this.updateSeq,
        pending = this.pending ?? {
          waiters: [],
        };
      this.pending = pending;
      if (options.hello !== undefined) {
        pending.hello = options.hello;
        this.latestHelloSeq = pending.helloSeq = helloSeq;
      }
      if (options.conversationIds !== undefined) {
        pending.conversationIds = [...options.conversationIds];
        this.latestConvSeq = pending.convSeq = helloSeq;
      }
      options = new Promise((resolve, reject) => {
        pending.waiters.push({
          resolve: resolve,
          reject: reject,
        });
      });
      scheduleActuatorUpdate(this);
      return options;
    }
    async reportStatus(status) {
      if (!this.unsubscribed) {
        var statusReport = storeActuatorStatusReport(this, buildActuatorStatusReport(this, status));
        if (statusReport && this.sessionToken) {
          await enqueueActuatorStatusReport(this, statusReport);
        }
      }
    }
    label() {
      return `${this.handler.actuatorType}/${this.handler.actuatorId}`;
    }
  };
  ActuatorClient = class {
    constructor(options) {
      this.registrations = [];
      this.running = false;
      this.stopController = new AbortController();
      this.stoppedOnce = false;
      this.pendingStopGen = this.stopGen = 0;
      validateActuatorClientString("clientName", options.clientName);
      validateActuatorClientString("clientVersion", options.clientVersion);
      if (options.clientInstanceId !== undefined) {
        validateActuatorClientString("clientInstanceId", options.clientInstanceId);
      }
      this.transportFactory = options.transportFactory;
      this.logger = options.logger ?? DEFAULT_ACTUATOR_LOGGER;
      this.instanceId =
        (this.fixedInstanceId = options.clientInstanceId) ?? generateClientInstanceUuid();
      this.opts = {
        clientName: options.clientName,
        clientVersion: options.clientVersion,
        backoff: options.backoff ?? DEFAULT_ACTUATOR_BACKOFF,
        unimplementedRetryMs: options.unimplementedRetryMs ?? 3e4,
        typeUnavailableRetryMs: options.typeUnavailableRetryMs ?? 3e4,
        heartbeatTimeoutMs: options.heartbeatTimeoutMs ?? 45e3,
        updateDebounceMs: options.updateDebounceMs ?? 250,
        fulfillRpcTimeoutMs: options.fulfillRpcTimeoutMs ?? 3e4,
        random: options.random ?? Math.random,
      };
      var getClientInstanceId = () => this.instanceId,
        isRunning = () => this.running,
        getStopSignal = () => this.stopController.signal;
      this.host = {
        opts: this.opts,
        logger: this.logger,
        get clientInstanceId() {
          return getClientInstanceId();
        },
        get running() {
          return isRunning();
        },
        get stopSignal() {
          return getStopSignal();
        },
        rpc: () => this.rpc(),
        invalidateTransport: () => {
          this.rpcClient = undefined;
        },
        remove: (registration) => {
          registration = this.registrations.indexOf(registration);
          if (registration >= 0) {
            this.registrations.splice(registration, 1);
          }
        },
        add: (newRegistration) => {
          if (this.registrations.includes(newRegistration)) return true;
          if (
            this.registrations.some(
              (registration) =>
                registration.actuatorType === newRegistration.actuatorType &&
                registration.actuatorId === newRegistration.actuatorId
            )
          )
            return false;
          this.registrations.push(newRegistration);
          return true;
        },
      };
    }
    register(handler) {
      validateActuatorType(handler.actuatorType);
      validateActuatorId(handler.actuatorId);
      if (
        this.registrations.some(
          (registration) =>
            registration.actuatorType === handler.actuatorType &&
            registration.actuatorId === handler.actuatorId
        )
      )
        throw Error(
          `actuator type "${handler.actuatorType}" actuator "${handler.actuatorId}" is already registered`
        );
      var actuatorRegistration = new ActuatorRegistration(this.host, handler);
      this.registrations.push(actuatorRegistration);
      if (this.running) {
        actuatorRegistration.start();
      }
      return actuatorRegistration;
    }
    start() {
      if (!this.running) {
        if (this.pendingStopGen > 0) {
          finalizeActuatorClientStop(this);
        }
        if (this.stopController.signal.aborted) {
          this.stopController = new AbortController();
        }
        if (this.stoppedOnce && !this.fixedInstanceId) {
          this.instanceId = generateClientInstanceUuid();
        }
        this.running = true;
        for (let registration of this.registrations) registration.start();
      }
    }
    async stop() {
      if (this.running) {
        this.running = false;
        this.stoppedOnce = true;
        var pendingStopGen = ++this.stopGen;
        this.pendingStopGen = pendingStopGen;
        var stopping = (async () => {
          await Promise.all(
            this.registrations.map((registration) => shutdownActuatorRegistration(registration))
          );
          if (this.pendingStopGen === pendingStopGen) {
            finalizeActuatorClientStop(this);
          }
        })();
        this.stopping = stopping;
        try {
          await stopping;
        } finally {
          undefined;
          if (this.stopping === stopping) {
            this.stopping = undefined;
          }
        }
      } else await this.stopping;
    }
    rpc() {
      if (!this.rpcClient) {
        this.rpcClient = createClient(ActuatorService, this.transportFactory());
      }
      return this.rpcClient;
    }
  };
  file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload = fileDesc(
    "Ck10aGlyZF9wYXJ0eS9qZXRza2kvY29ydGV4L2V4dC9wbHVnaW5zL2Jyb3dzZXIvYnJvd3NlcnBiL2Jyb3dzZXJfcGF5bG9hZC5wcm90bxIWZXhhLmJyb3dzZXJfcGF5bG9hZF9wYiL1AQoMQnJvd3NlckhlbGxvEh8KF3N1cHBvcnRzX2lzb2xhdGVkX3dvcmxkGAIgASgIEhgKEHN1cHBvcnRzX3NjcmlwdHMYAyABKAgSOQoIZXhlY3V0b3IYBSABKAsyJy5leGEuYnJvd3Nlcl9wYXlsb2FkX3BiLkJyb3dzZXJFeGVjdXRvchJMChZ1cmxfcG9saWN5X2VuZm9yY2VtZW50GAYgASgOMiwuZXhhLmJyb3dzZXJfcGF5bG9hZF9wYi5VcmxQb2xpY3lFbmZvcmNlbWVudEoECAEQAkoECAQQBVIHc3VyZmFjZVIMaW5zdHJ1Y3Rpb25zIkgKD0Jyb3dzZXJFeGVjdXRvchIKCgJpZBgBIAEoCRIPCgd2ZXJzaW9uGAIgASgJEhgKEHByb3RvY29sX3ZlcnNpb24YAyABKA0iNQoOQnJvd3NlclJlcXVlc3QSDgoGYWN0aW9uGAEgASgJEhMKC3BhcmFtc19qc29uGAIgASgJIlMKDUJyb3dzZXJSZXN1bHQSCgoCb2sYASABKAgSEgoKZXJyb3JfY29kZRgCIAEoCRINCgVlcnJvchgDIAEoCRITCgtyZXN1bHRfanNvbhgEIAEoCSJOCg1Ccm93c2VyTm90aWNlEjMKBHN0b3AYASABKAsyIy5leGEuYnJvd3Nlcl9wYXlsb2FkX3BiLkJyb3dzZXJTdG9wSABCCAoGbm90aWNlIqoBCgtCcm93c2VyU3RvcBISCgpyZXF1ZXN0X2lkGAEgASgJEjoKBnJlYXNvbhgCIAEoDjIqLmV4YS5icm93c2VyX3BheWxvYWRfcGIuQnJvd3NlclN0b3AuUmVhc29uIksKBlJlYXNvbhIWChJSRUFTT05fVU5TUEVDSUZJRUQQABIUChBSRUFTT05fQ0FOQ0VMTEVEEAESEwoPUkVBU09OX0RFQURMSU5FEAIqtAEKFFVybFBvbGljeUVuZm9yY2VtZW50EiYKIlVSTF9QT0xJQ1lfRU5GT1JDRU1FTlRfVU5TUEVDSUZJRUQQABIfChtVUkxfUE9MSUNZX0VORk9SQ0VNRU5UX05PTkUQARItCilVUkxfUE9MSUNZX0VORk9SQ0VNRU5UX01BSU5fUFJPQ0VTU19HVUFSRBACEiQKIFVSTF9QT0xJQ1lfRU5GT1JDRU1FTlRfQ0RQX0ZFVENIEANCGPICFU9QRU5fVE9fT1BBUVVFX0hZQlJJRGIGcHJvdG8z"
  );
  BrowserHelloSchema = messageDesc(
    file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload,
    0
  );
  BrowserExecutorSchema = messageDesc(
    file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload,
    1
  );
  BrowserRequestSchema = messageDesc(
    file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload,
    2
  );
  BrowserResultSchema = messageDesc(
    file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload,
    3
  );
  messageDesc(file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload, 4);
  messageDesc(file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload, 5);
  enumDesc(file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload, 5, 0);
  enumDesc(file_third_party_jetski_cortex_ext_plugins_browser_browserpb_browser_payload, 0);
  BROWSER_SURFACE_ID_REGEX = /^[A-Za-z0-9._:-]{1,128}$/;
  DEGRADED_REASON_CODES = {
    no_extension_connected: 1,
    extension_unresponsive: 2,
    permission_missing: 3,
  };
  BrowserActuatorHandler = class {
    constructor(opts) {
      this.opts = opts;
      this.actuatorType = "browser";
      this.actuatorTypeVersion = 1;
      this.schemas = {
        hello: BrowserHelloSchema,
        request: BrowserRequestSchema,
        result: BrowserResultSchema,
      };
      this.pausedScopes = new Set();
      this.fellBack = this.everSubscribed = false;
      this.preAckFailures = 0;
    }
    get actuatorId() {
      return this.opts.actuatorId;
    }
    register(registry) {
      return (this.JSC$13807_registration = registry.register(this));
    }
    readvertise() {
      if (!this.fellBack) {
        this.JSC$13807_registration?.update({
          conversationIds: this.opts.conversationIds(),
        }).catch((error) => {
          console.warn("[BrowserActuatorHandler] re-advertise failed", error);
        });
      }
    }
    refreshHello() {
      var JSC$13807_registration = this.JSC$13807_registration;
      if (JSC$13807_registration && !this.fellBack) {
        buildBrowserActuatorHello(this)
          .then((result) => {
            if (!this.fellBack)
              return JSC$13807_registration.update({
                hello: result.hello,
                conversationIds: result.conversationIds,
              });
          })
          .catch((error) => {
            console.warn("[BrowserActuatorHandler] hello re-advertise failed", error);
          });
      }
    }
    onUserTakeoverChanged(rootConversationId, takenOver) {
      if (!this.fellBack && rootConversationId && rootConversationId !== "global") {
        if (takenOver) {
          if (!this.pausedScopes.has(rootConversationId)) {
            this.pausedScopes.add(rootConversationId);
            this.reportStatus({
              status: 3,
              rootConversationId: rootConversationId,
            });
          }
        } else {
          if (this.pausedScopes.delete(rootConversationId)) {
            this.reportStatus({
              status: 5,
              rootConversationId: rootConversationId,
            });
          }
        }
      }
    }
    reportHealth(health) {
      if (!this.fellBack) {
        this.reportStatus(toBrowserHealthStatus(health));
      }
    }
    reportStatus(status) {
      this.JSC$13807_registration?.reportStatus(status).catch((error) => {
        console.warn("[BrowserActuatorHandler] status report failed", error);
      });
    }
    async hello() {
      return buildBrowserActuatorHello(this);
    }
    onNotice(notice) {
      if (!this.fellBack && notice.leaseStatus) this.opts.onLeaseStatus?.(notice.leaseStatus);
    }
    onStreamLost(a) {
      if (!this.fellBack) this.opts.onStreamLost?.(a);
    }
    onSubscribed(subscription, extraPauses = []) {
      if (!this.fellBack) {
        this.everSubscribed = true;
        clearNoAckTimer(this);
        this.pausedScopes.clear();
        for (let pause of [...subscription.activePauses, ...extraPauses]) {
          if (pause.rootConversationId) {
            if (pause.status === 3 || pause.status === 4)
              this.pausedScopes.add(pause.rootConversationId);
            else if (pause.status === 5) this.pausedScopes.delete(pause.rootConversationId);
          }
        }
        this.opts.onActivePauses?.([...this.pausedScopes]);
      }
    }
    onSubscribeFailed(failure) {
      if (!this.fellBack) {
        if (failure.state === "unimplemented" || failure.reason === "ACTUATOR_TYPE_UNAVAILABLE") {
          triggerLegacyStreamFallback(this, failure.reason);
        } else {
          if (!(this.everSubscribed || failure.acked)) {
            this.preAckFailures++;
            if (this.preAckFailures >= 2) {
              triggerLegacyStreamFallback(this, "no-ack");
            }
          }
        }
      }
    }
    armNoAckFallback(timeoutMs = 1e4) {
      clearNoAckTimer(this);
      if (!(this.everSubscribed || this.fellBack)) {
        this.noAckTimer = setTimeout(() => {
          this.noAckTimer = undefined;
          if (!this.everSubscribed) {
            triggerLegacyStreamFallback(this, "no-ack");
          }
        }, timeoutMs);
      }
    }
    dispose() {
      clearNoAckTimer(this);
    }
    async onRequest(request, responder) {
      if (this.fellBack)
        await responder.fail(5, "the actuator stream fell back to the legacy request stream");
      else if (responder.signal.aborted)
        await responder.fail(5, "the request was abandoned before it ran");
      else {
        var actionRequest = {
          requestId: request.requestId,
          action: request.payload.action,
          paramsJson: request.payload.paramsJson || "{}",
          rootConversationId: request.rootConversationId.trim(),
          cascadeId: request.cascadeId,
        };
        try {
          var blobs2 = await this.opts.runAction(actionRequest, responder.signal);
        } catch (error) {
          undefined;
          blobs2 = createBrowserInternalErrorResult(actionRequest.requestId, error);
        }
        if (blobs2) {
          request = blobs2;
          let result2 = create(BrowserResultSchema, {
            ok: request.ok,
            errorCode: request.errorCode,
            error: request.error,
            resultJson: request.resultJson,
          });
          blobs2 = [];
          let screenshotPng = request.screenshotPng;
          if (screenshotPng && screenshotPng.length > 0) {
            let { width: width, height: height } = readPngDimensions(screenshotPng);
            blobs2.push({
              name: "screenshot",
              mimeType: "image/png",
              data: screenshotPng,
              widthPx: width,
              heightPx: height,
            });
          }
          var { result: result, blobs: blobs } = {
              result: result2,
              blobs: blobs2,
            },
            deliveryResult = await responder.fulfill(result, blobs);
          if (deliveryResult.status !== "delivered") {
            console.warn(
              `[BrowserActuatorHandler] result of ${actionRequest.requestId} not delivered: ${deliveryResult.status}`
            );
          }
        }
      }
    }
  };
  allowedSchemes = ["https", "http"];
  DEFAULT_URL_POLICY = {
    enforce: false,
    allowedDomains: [],
    blockedDomains: [],
  };
  BROWSER_ADAPTER_GATE_MODES = {
    evalIsolated: "gate",
    sendMouse: "gate",
    sendKey: "gate",
    insertText: "gate",
    capture: "pass",
    exitHtmlFullscreen: "pass",
    setViewportSize: "pass",
    clearViewportSize: "pass",
    navigate: "navigate",
    getLastNavigationResponse: "pass",
    getUrl: "pass",
    getHostUrl: "pass",
    syncGuestLocation: "pass",
    getTitle: "pass",
    hasDialogSupport: "pass",
    setDialogPolicy: "gate",
    handleDialog: "gate",
    subscribeDialogs: "pass",
    getNetworkRequests: "pass",
    clearNetworkRequests: "pass",
    subscribeNetworkRequests: "pass",
    hasFileChooserSupport: "pass",
    setFileChooserPolicy: "pass",
    handleFileChooser: "gate",
    subscribeFileChoosers: "pass",
    resolveUploadFiles: "pass",
    setNativeInputFiles: "gate",
    listWebMcpTools: "gate",
    callWebMcpTool: "gate",
    setUrlPolicy: "pass",
    clearUrlPolicy: "pass",
    dispose: "pass",
    pageAgentHooks: "pass",
    setSubframePolicyEvaluator: "pass",
    setPdfViewerUnmaskPredicate: "pass",
  };
  PAGE_AGENT_GATE_MODES = {
    snapshot: "pass",
    resolve: "pass",
    setValue: "gate",
    setValueAtPoint: "gate",
    focus: "gate",
    pressKey: "gate",
    waitFor: "pass",
    waitForDomSettle: "pass",
    readValue: "pass",
    queryLocator: "pass",
    readLocator: "pass",
    callPageAgentMethod: "gate",
    getLocationHref: "pass",
    waitForNavigationOrSettle: "pass",
  };
  epoch = BigInt(0);
  WEBVIEW_TEARDOWN_EVENTS = ["will-detach", "destroyed"];
  warnedMissingNavIpc = false;
  AgentBrowserUrlPolicyGate = class {
    constructor(navIpc) {
      this.navIpc = navIpc;
      this.policies = new Map();
      this.applied = new WeakMap();
      this.guests = new Map();
      this.clearGenerations = new Map();
      this.lastBlocked = new Map();
      this.subframeUnrestored = new Map();
      this.restores = new Map();
      this.pendingNavigations = new WeakMap();
      this.webContentsIds = new WeakMap();
      this.pendingPreclaims = new Map();
      this.preclaims = new WeakMap();
      this.preclaimedGuests = new Map();
      this.releasedPreclaimTabs = new Set();
      this.pendingReleases = new WeakMap();
      this.lifecycleWatched = new WeakSet();
      this.innerAdapters = new WeakMap();
      this.blanking = new WeakMap();
      this.initialLoadWatches = new WeakMap();
      this.initialLoadSettled = new WeakSet();
      this.verifications = new WeakMap();
      this.scopeVerifications = new Map();
      this.attachWaits = new Map();
      this.claimSeqs = new WeakMap();
      this.unverifiedTabs = new Map();
      if (!(navIpc || warnedMissingNavIpc)) {
        warnedMissingNavIpc = true;
        console.warn(
          "[AgentBrowserUrlPolicyGate] window.agentBrowserNav is absent (Hub without the navigation guard); URL policy is enforced in the renderer only"
        );
      }
    }
    get active() {
      return this.navIpc !== undefined;
    }
    attach() {
      this.dispose();
      var unsubscribe = this.navIpc?.onNavigationBlocked((event) => {
          this.onNavigationBlocked(event);
        }),
        unsubscribeBlocked = typeof unsubscribe === "function" ? unsubscribe : () => {};
      this.unsubscribeBlocked = unsubscribeBlocked;
      return () => {
        if (this.unsubscribeBlocked === unsubscribeBlocked) {
          this.dispose();
        }
      };
    }
    guestLoadedAtCreation(webview) {
      var preclaim = this.preclaims.get(webview);
      if (!preclaim) return Promise.resolve(false);
      cleanupInitialLoadWatch(this, webview);
      return settleGuestPreclaim(this, webview, preclaim);
    }
    setSink(sink) {
      this.sink = sink;
    }
    setRequestPolicy(scopeId, policy) {
      var existingPolicy = this.policies.get(scopeId);
      var rawAllowedDomains = policy?.allowedDomains;
      if (rawAllowedDomains !== undefined) {
        var allowedDomains = normalizeDomainList(rawAllowedDomains);
        policy = {
          enforce: !Array.isArray(rawAllowedDomains) || !allowedDomains.includes("*"),
          allowedDomains: allowedDomains,
          blockedDomains: normalizeDomainList(policy?.blockedDomains),
        };
      } else policy = undefined;
      if (!(
        !(policy = policy ?? (existingPolicy ? undefined : DEFAULT_URL_POLICY)) ||
        (existingPolicy &&
          existingPolicy.enforce === policy.enforce &&
          areStringArraysEqual(existingPolicy.allowedDomains, policy.allowedDomains) &&
          areStringArraysEqual(existingPolicy.blockedDomains, policy.blockedDomains))
      )) {
        existingPolicy = this.policies;
        allowedDomains = existingPolicy.set;
        rawAllowedDomains = BigInt(Date.now()) * BigInt(1e3);
        epoch = rawAllowedDomains > epoch ? rawAllowedDomains : epoch + BigInt(1);
        allowedDomains.call(existingPolicy, scopeId, {
          ...policy,
          blockPrivateNetwork: true,
          allowedSchemes: allowedSchemes,
          epoch: epoch,
        });
      }
    }
    async clearScope(scopeId) {
      this.lastBlocked.delete(scopeId);
      this.subframeUnrestored.delete(scopeId);
      this.unverifiedTabs.delete(scopeId);
      this.restores.delete(scopeId);
      this.clearGenerations.set(scopeId, (this.clearGenerations.get(scopeId) ?? 0) + 1);
      for (var d of [...this.pendingPreclaims.keys()]) {
        if (d.startsWith(`${scopeId}\0`)) {
          this.pendingPreclaims.delete(d);
          this.releasedPreclaimTabs.add(d);
        }
      }
      for (let [preclaimedWebview, preclaimedEntry] of [...this.preclaimedGuests]) {
        d = preclaimedWebview;
        var guest = preclaimedEntry;
        if (guest.scopeId === scopeId) {
          this.preclaimedGuests.delete(d);
          this.preclaims.delete(d);
          this.applied.delete(d);
          cancelWebviewAttachWait(this, d);
          cleanupInitialLoadWatch(this, d);
          releaseGuestUrlPolicy(this, d, guest.adapter);
        }
      }
      d = [];
      for (let [webContentsId, guestEntry] of [...this.guests]) {
        guest = guestEntry;
        if (guest.scopeId === scopeId) {
          this.guests.delete(webContentsId);
          this.applied.delete(guest.webview);
          cleanupInitialLoadWatch(this, guest.webview);
          if (guest.adapter.clearUrlPolicy)
            d.push(
              guest.adapter.clearUrlPolicy().catch((error) => {
                console.warn("[AgentBrowserUrlPolicyGate] clearPolicy failed", error);
              })
            );
        }
      }
      await Promise.all(d);
    }
    dispose() {
      var unsubscribeBlocked = this.unsubscribeBlocked;
      this.unsubscribeBlocked = undefined;
      unsubscribeBlocked?.();
      for (let cancelWait of [...this.attachWaits.values()]) cancelWait();
    }
    webContentsId(webview) {
      var contentsId = this.webContentsIds.get(webview);
      if (contentsId !== undefined) return contentsId;
      contentsId = 0;
      try {
        let webContentsId = webview.getWebContentsId?.();
        contentsId = typeof webContentsId === "number" ? webContentsId : 0;
      } catch {
        contentsId = 0;
      }
      if (contentsId > 0) {
        watchWebviewLifecycle(this, webview);
        this.webContentsIds.set(webview, contentsId);
      }
      return contentsId;
    }
    onNavigationBlocked(url) {
      var guest =
          this.guests.get(url.webContentsId) ?? findPreclaimedGuest(this, url.webContentsId),
        scopeId = guest?.scopeId ?? url.tabScopeId;
      if (scopeId) {
        var target = guest
          ? {
              pageId: guest.pageId,
            }
          : {
              webContentsId: url.webContentsId,
            };
        if (url.trigger === "SUBFRAME") {
          if (!url.tabRestored) {
            guest = this.subframeUnrestored.get(scopeId);
            if (!guest) {
              guest = new Map();
              this.subframeUnrestored.set(scopeId, guest);
            }
            guest.set(getBrowserTargetKey(target), target);
          }
          console.warn(
            `[AgentBrowserUrlPolicyGate] subframe navigation blocked (${url.code}): ${url.url}`
          );
        } else {
          recordLastBlockedNavigation(this, scopeId, target, url);
          if (guest) {
            target = guest.pageId;
            if (url.code === "NAVIGATION_NEEDS_PERMISSION")
              this.sink?.recordPermissionBlockedNavigation(scopeId, target, url.url);
            else
              this.sink?.recordBlockedNavigation(
                scopeId,
                target,
                url.url,
                url.reason || `NAVIGATION_BLOCKED: ${url.url}`,
                {
                  preserveTab: true,
                }
              );
            if (url.tabRestored) {
              if ((url = guest)) {
                try {
                  var f = guest.webview.getURL?.() !== "";
                } catch {
                  f = true;
                }
                url = !f;
              }
              if (url) {
                blankGuestWebview(this, scopeId, guest);
              }
            } else {
              this.applied.delete(guest.webview);
              url = url.restoredUrl || "about:blank";
              f = guest.adapter
                .navigate({
                  type: "url",
                  url: url,
                })
                .then(
                  () => true,
                  (error) => {
                    console.warn("[AgentBrowserUrlPolicyGate] restore failed", error);
                    return false;
                  }
                );
              recordPendingTabRestore(this, scopeId, guest, url, f);
            }
          } else {
            console.warn(
              `[AgentBrowserUrlPolicyGate] navigation of an unbound guest blocked (${url.code}): ${url.url}`
            );
            this.sink?.notifyUnboundGuestBlocked?.(
              scopeId,
              url.code === "NAVIGATION_NEEDS_PERMISSION"
                ? "NAVIGATION_NEEDS_PERMISSION"
                : "NAVIGATION_BLOCKED",
              url.url,
              url.reason || `NAVIGATION_BLOCKED: ${url.url}`
            );
          }
        }
      }
    }
  };
  executor = {
    id: "hub-webview",
    version: "agent_ui_toolkit",
    protocolVersion: 1,
  };
  PromptLatencyTracker = class {
    constructor(_env) {
      this._env = _env;
      this._watches = new Map();
      this._open = new Set();
    }
    begin(opts) {
      var _env = this._env,
        interaction = {
          id: opts.clientMessageId,
          cascadeId: opts.cascadeId,
          kind: opts.kind,
          submittedAt: _env.now(),
          createdEnvironment: opts.createdEnvironment,
          queued: false,
          pageHidden: _env.isPageHidden(),
          stale: false,
          finalized: false,
        };
      this._open.add(interaction);
      this._visibilityListener ??
        (this._visibilityListener = _env.onPageVisibilityChange(() => {
          this._onVisibilityChange();
        }));
      interaction.timeout = setTimeout(() => {
        this._finalize(interaction, "abandoned");
      }, 6e5);
      return {
        clientMessageId: interaction.id,
        conversationStarted: () => {
          interaction.conversationStartedAt ?? (interaction.conversationStartedAt = _env.now());
        },
        dispatched: (modelId) => {
          if (!interaction.finalized && interaction.dispatchedAt === undefined) {
            interaction.dispatchedAt = _env.now();
            {
              let planModel = modelId?.plannerConfig?.planModel;
              if (planModel !== undefined && planModel !== codeiumCommonPb.Model.UNSPECIFIED) {
                modelId = codeiumCommonPb.Model[planModel] ?? planModel.toString();
              } else {
                modelId = modelId?.plannerConfig?.requestedModel?.choice;
                modelId =
                  modelId?.case === "alias"
                    ? (codeiumCommonPb.ModelAlias[modelId.value] ?? modelId.value.toString())
                    : modelId?.case === "model"
                      ? (codeiumCommonPb.Model[modelId.value] ?? modelId.value.toString())
                      : undefined;
              }
            }
            interaction.modelId = modelId;
            this._attach(interaction);
          }
        },
        errored: () => {
          if (interaction.firstTokenAt === undefined) {
            this._finalize(interaction, "errored");
          }
        },
        cancelled: () => {
          this._finalize(interaction, "cancelled");
        },
      };
    }
    dispose() {
      for (let interaction of [...this._open]) this._close(interaction);
    }
    _onVisibilityChange() {
      if (this._env.isPageHidden())
        for (let interaction of [...this._open]) {
          interaction.pageHidden = true;
          if (interaction.cancelPaint) this._finalize(interaction, "completed");
        }
    }
    _attach(interaction) {
      var session = this._watches.get(interaction.cascadeId);
      if (!session) {
        session = this._env.subscribe(interaction.cascadeId);
        if (!session) {
          this._close(interaction);
          return;
        }
        let cascadeId = interaction.cascadeId;
        session = {
          session: session,
          listener: session.onDidChange((state) => {
            this._onState(cascadeId, state);
          }),
          interactions: new Set(),
          wasNonTail: false,
        };
        this._watches.set(cascadeId, session);
      }
      session.interactions.add(interaction);
      session = session.session.getState();
      interaction.sendIndex =
        session.trajectorySlice?.totalStepsLength ??
        (interaction.kind === "new_conversation" ? 0 : undefined);
      this._onState(interaction.cascadeId, session);
    }
    _onState(cascadeId, state) {
      var userInputVisibleAt = this._watches.get(cascadeId);
      if (userInputVisibleAt) {
        cascadeId = new Set(state.pendingAgentMessages.map(extractPendingClientMessageId));
        var trajectorySlice = state.trajectorySlice,
          sliceRange = trajectorySlice
            ? normalizeSliceRange(trajectorySlice.stepsSlice, trajectorySlice.totalStepsLength)
            : undefined,
          isAtTail =
            trajectorySlice !== undefined &&
            sliceRange !== undefined &&
            sliceRange.endIndexExclusive >= trajectorySlice.totalStepsLength,
          stale = isAtTail && userInputVisibleAt.wasNonTail;
        userInputVisibleAt.wasNonTail = trajectorySlice !== undefined && !isAtTail;
        for (let interaction of [...userInputVisibleAt.interactions]) {
          if (cascadeId.has(interaction.id)) {
            interaction.queued = true;
          }
          if (!isAtTail || interaction.firstTokenAt !== undefined) continue;
          var steps = trajectorySlice.stepsInSlice;
          let index = steps.findIndex(
            (item) =>
              item.step.case === "userInput" && item.step.value.clientMessageId === interaction.id
          );
          if (index < 0) {
            if (interaction.sendIndex === undefined) {
              interaction.sendIndex = trajectorySlice.totalStepsLength;
            } else {
              if (
                !interaction.queued &&
                hasUncorrelatedUserInput(steps, sliceRange.startIndex, interaction.sendIndex)
              ) {
                this._finalize(interaction, "uncorrelated");
              }
            }
            continue;
          }
          userInputVisibleAt = this._env.now();
          if (interaction.userInputVisibleAt === undefined) {
            interaction.userInputVisibleAt = userInputVisibleAt;
            interaction.userMd = steps[index].metadata;
            if (interaction.userMd?.completedAt) {
              interaction.queued = true;
            }
          }
          if ((steps = findFirstPlannerOutputStep(steps, index))) {
            interaction.firstTokenAt = userInputVisibleAt;
            interaction.stale = stale;
            interaction.plannerMd = steps.metadata;
            interaction.stepCount = trajectorySlice.totalStepsLength;
            interaction.workspaceCount = trajectorySlice.metadata?.workspaceUris.length;
            if (this._env.isPageHidden()) {
              interaction.pageHidden = true;
              this._finalize(interaction, "completed");
            } else {
              interaction.cancelPaint = this._env.afterNextPaint(() => {
                interaction.paintedAt = this._env.now();
                this._finalize(interaction, "completed");
              });
            }
          } else {
            if (state.executorLoopStatus === cortexPb.CascadeRunStatus.IDLE) {
              this._finalize(interaction, "no_token");
            }
          }
        }
      }
    }
    _finalize(interaction, outcome) {
      if (!interaction.finalized) {
        this._close(interaction);
        this._env.emit(
          buildPromptLatencyPayload(interaction, outcome, this._env.isRemote(interaction.cascadeId))
        );
      }
    }
    _close(interaction) {
      interaction.finalized = true;
      clearTimeout(interaction.timeout);
      interaction.cancelPaint?.();
      interaction.cancelPaint = undefined;
      var watch = this._watches.get(interaction.cascadeId);
      if (watch?.interactions.delete(interaction) && watch.interactions.size === 0) {
        watch.listener.dispose();
        watch.session.dispose();
        this._watches.delete(interaction.cascadeId);
      }
      this._open.delete(interaction);
      if (this._open.size === 0) {
        this._visibilityListener?.dispose();
        this._visibilityListener = undefined;
      }
    }
  };
  PromptLatencyTrackerContext = React.createContext(undefined);
  CustomizationsStore = class {
    constructor(getDeps) {
      this.getDeps = getDeps;
      this.state = new ObservableState({
        installedPlugins: [],
        installedSkills: [],
        isLoadingPlugins: true,
        isLoadingSkills: true,
        processingIds: new Set(),
        error: null,
        mutationError: null,
        streamRevision: 0,
      });
      this.plugins = [];
      this.toggles = new Map();
      this.skillsSeq = this.backgroundRefreshSeq = this.refreshSeq = 0;
      this.streamingDisabled = this.hasReceivedStreamSnapshot = false;
      this.catalogEntries = new Map();
      this.catalogEntryRequests = new Map();
      this.searchQuery = "";
      this.marketplaceCategory = null;
      this.marketplaceCategories = [];
      this.marketplaceBrowseEntries = [];
      this.getCachedCatalogEntry = (id) => this.catalogEntries.get(id);
      this.fetchCatalogEntry = (id) => {
        var getMarketplaceCustomization = this.catalogEntries.get(id);
        if (getMarketplaceCustomization) return Promise.resolve(getMarketplaceCustomization);
        if ((getMarketplaceCustomization = this.catalogEntryRequests.get(id)))
          return getMarketplaceCustomization;
        ({ getMarketplaceCustomization: getMarketplaceCustomization } =
          this.getDeps().agentService);
        if (!getMarketplaceCustomization)
          return Promise.reject(Error("getMarketplaceCustomization is not available"));
        getMarketplaceCustomization = getMarketplaceCustomization({
          id: id,
          includePreview: false,
        })
          .then((result) => {
            result = {
              entry: result.customization,
            };
            this.catalogEntries.set(id, result);
            return result;
          })
          .finally(() => {
            this.catalogEntryRequests.delete(id);
          });
        this.catalogEntryRequests.set(id, getMarketplaceCustomization);
        return getMarketplaceCustomization;
      };
      this.disableStreaming = () => {
        this.streamingDisabled = true;
      };
      this.clearMutationError = () => {
        var { error: error, mutationError: mutationError } = this.state.getState();
        this.patch({
          error: error === mutationError ? null : error,
          mutationError: null,
        });
      };
      this.refreshSkills = async () => {
        var c = identity;
        let {
          agentService: agentService,
          hasLocalPlugins: hasLocalPlugins,
          recordError: recordError,
          skillWorkspaceUris: skillWorkspaceUris,
        } = this.getDeps();
        if (hasLocalPlugins === false)
          this.patch({
            isLoadingSkills: false,
          });
        else {
          var seq = ++this.skillsSeq,
            installedSkills = c(
              await (async () => agentService.getAllSkills([...skillWorkspaceUris], true))().catch(
                (error) => {
                  recordError(uiErrorIds.SKILLS_FETCH_FAILED, error);
                  return null;
                }
              )
            );
          if (seq === this.skillsSeq) {
            c = {
              isLoadingSkills: false,
            };
            if (installedSkills !== null) {
              c.installedSkills = installedSkills;
            }
            this.patch(c);
          }
        }
      };
      this.receiveStreamedPlugins = (plugins, skipIfUnchanged = false) => {
        var hasReceivedStreamSnapshot = this.hasReceivedStreamSnapshot;
        skipIfUnchanged =
          hasReceivedStreamSnapshot &&
          (!skipIfUnchanged || !arePluginListsEqual(this.plugins, plugins));
        var state = this.state.getState();
        if (
          !hasReceivedStreamSnapshot ||
          skipIfUnchanged ||
          this.toggles.size !== 0 ||
          state.isLoadingPlugins ||
          state.error !== null
        ) {
          this.hasReceivedStreamSnapshot = true;
          this.backgroundRefreshSeq += 1;
          this.plugins = plugins;
          plugins = {
            isLoadingPlugins: false,
            error: null,
          };
          if (skipIfUnchanged) plugins.streamRevision = state.streamRevision + 1;
          this.patch(plugins);
          applyPluginToggles(this);
          if (skipIfUnchanged) {
            this.refreshSkills();
            this.getDeps().onMutationSuccess();
          }
        }
      };
      this.handleStreamError = () => {
        var update = {
          isLoadingPlugins: false,
        };
        if (!this.hasReceivedStreamSnapshot) {
          update.error = "Failed to load plugins. Please try again.";
        }
        this.patch(update);
      };
      this.refresh = async () => {
        var c = identity;
        let {
          agentService: agentService,
          hasLocalPlugins: hasLocalPlugins,
          recordError: recordError,
          skillWorkspaceUris: skillWorkspaceUris,
        } = this.getDeps();
        if (hasLocalPlugins === false)
          this.patch({
            isLoadingPlugins: false,
            isLoadingSkills: false,
          });
        else {
          var seq = ++this.refreshSeq,
            update = {
              error: null,
            };
          if (!this.hasReceivedStreamSnapshot) {
            update.isLoadingPlugins = true;
          }
          this.patch(update);
          var [plugins, installedSkills] = c(
            await Promise.all([
              (async () => {
                return (await agentService.getAllPlugins()).plugins || [];
              })().catch((error) => {
                recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
                return null;
              }),
              (async () => agentService.getAllSkills([...skillWorkspaceUris], true))().catch(
                (error) => {
                  recordError(uiErrorIds.SKILLS_FETCH_FAILED, error);
                  return null;
                }
              ),
            ])
          );
          if (seq === this.refreshSeq) {
            if (plugins !== null) {
              this.hasReceivedStreamSnapshot = true;
              this.plugins = plugins;
            }
            c = {
              isLoadingPlugins: false,
              isLoadingSkills: false,
              error: plugins === null ? "Failed to load plugins. Please try again." : null,
            };
            if (installedSkills !== null) {
              c.installedSkills = installedSkills;
            }
            this.patch(c);
            applyPluginToggles(this);
          }
        }
      };
      this.installPlugin = async (id, bundleId, onConflict) => {
        let {
            agentService: agentService,
            recordError: recordError,
            onMutationSuccess: onMutationSuccess,
          } = this.getDeps(),
          installCustomization = agentService.installCustomization;
        if (installCustomization) {
          setProcessingIds(this, [id], true);
          clearPluginErrors(this);
          try {
            let result = await installCustomization({
              id: id,
              bundleId: bundleId,
            });
            if (result.success) {
              onMutationSuccess();
              await refreshAfterCustomizationMutation(this);
              return result.installDir;
            }
            let message = result.message || "Failed to add plugin.";
            recordError(uiErrorIds.PLUGIN_INSTALL_FAILED, Error(message));
            setMarketplaceMutationError(this, message);
          } catch (error) {
            recordError(uiErrorIds.PLUGIN_INSTALL_FAILED, error);
            let installDir = getOccupiedPluginInstallDir(error);
            if (installDir && onConflict) {
              onConflict({
                installDir: installDir,
                plugin: findPluginById(installDir, this.plugins),
              });
            } else {
              setMarketplaceMutationError(
                this,
                stripErrorId(formatErrorMessage(error)) || "Failed to add plugin. Please try again."
              );
            }
          } finally {
            setProcessingIds(this, [id], false);
          }
        }
      };
      this.installBundle = async (id) => {
        let {
            agentService: agentService,
            recordError: recordError,
            onMutationSuccess: onMutationSuccess,
          } = this.getDeps(),
          installCustomization = agentService.installCustomization;
        if (installCustomization) {
          setProcessingIds(this, [id], true);
          clearPluginErrors(this);
          try {
            let result = await installCustomization({
              id: id,
            });
            if (result.success) {
              onMutationSuccess();
              await refreshAfterCustomizationMutation(this);
              return {
                installDir: result.installDir,
                memberInstallDirs: result.memberInstallDirs,
              };
            }
            let message = result.message || "Failed to add bundle.";
            recordError(uiErrorIds.PLUGIN_INSTALL_FAILED, Error(message));
            setMarketplaceMutationError(this, message);
          } catch (error) {
            undefined;
            recordError(uiErrorIds.PLUGIN_INSTALL_FAILED, error);
            setMarketplaceMutationError(
              this,
              stripErrorId(formatErrorMessage(error)) || "Failed to add bundle. Please try again."
            );
          } finally {
            setProcessingIds(this, [id], false);
          }
        }
      };
      this.includeBundleMember = async (bundlePluginId, memberCustomizationId) => {
        let {
            agentService: agentService,
            recordError: recordError,
            onMutationSuccess: onMutationSuccess,
          } = this.getDeps(),
          includeBundleMember = agentService.includeBundleMember;
        if (!includeBundleMember)
          return {
            success: false,
            installDir: "",
          };
        setProcessingIds(this, [memberCustomizationId], true);
        clearPluginErrors(this);
        try {
          let result = await includeBundleMember({
            bundlePluginId: bundlePluginId,
            memberCustomizationId: memberCustomizationId,
          });
          if (!result.success) {
            let message = result.message || "Failed to update the bundle.";
            recordError(uiErrorIds.PLUGIN_BUNDLE_MEMBER_INCLUDE_FAILED, Error(message));
            setMarketplaceMutationError(this, message);
            return {
              success: false,
              installDir: "",
            };
          }
          onMutationSuccess();
          await refreshAfterCustomizationMutation(this);
          return {
            success: true,
            installDir: result.installDir,
          };
        } catch (error) {
          undefined;
          recordError(uiErrorIds.PLUGIN_BUNDLE_MEMBER_INCLUDE_FAILED, error);
          setMarketplaceMutationError(
            this,
            stripErrorId(formatErrorMessage(error)) ||
              "Failed to update the bundle. Please try again."
          );
          return {
            success: false,
            installDir: "",
          };
        } finally {
          setProcessingIds(this, [memberCustomizationId], false);
        }
      };
      this.installPluginInBackground = async (id) => {
        let {
            agentService: agentService,
            hasLocalPlugins: hasLocalPlugins,
            recordError: recordError,
            onMutationSuccess: onMutationSuccess,
          } = this.getDeps(),
          installCustomization = agentService.installCustomization;
        if (installCustomization) {
          setProcessingIds(this, [id], true);
          try {
            let result = await installCustomization({
              id: id,
              bundleId: undefined,
            });
            if (result.success) {
              onMutationSuccess();
              if (hasLocalPlugins !== false) {
                let refreshSeq = this.refreshSeq,
                  backgroundRefreshSeq = ++this.backgroundRefreshSeq,
                  plugins = await (async () => {
                    return (await agentService.getAllPlugins()).plugins || [];
                  })().catch((error) => {
                    recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
                    return null;
                  });
                if (
                  refreshSeq === this.refreshSeq &&
                  backgroundRefreshSeq === this.backgroundRefreshSeq &&
                  plugins !== null
                ) {
                  this.hasReceivedStreamSnapshot = true;
                  this.plugins = plugins;
                  this.patch({
                    isLoadingPlugins: false,
                    error: this.state.getState().mutationError,
                  });
                  applyPluginToggles(this);
                }
              }
              var installedPlugin = this.plugins.find(
                (plugin) =>
                  (result.installDir && getPluginId(plugin) === result.installDir) ||
                  plugin.installedFrom?.id === id
              );
              return (
                result.installDir ||
                (installedPlugin
                  ? getPluginId(installedPlugin) || installedPlugin.name
                  : undefined) ||
                id
              );
            }
            recordError(
              uiErrorIds.PLUGIN_INSTALL_FAILED,
              Error(result.message || "Failed to add plugin.")
            );
          } catch (error) {
            let code = connectErrorFrom(error).code;
            if (code !== 6 && code !== 5) {
              recordError(uiErrorIds.PLUGIN_INSTALL_FAILED, error);
            }
            if (code === 6) {
              let occupiedPluginInstallDir = getOccupiedPluginInstallDir(error),
                occupiedPlugin = occupiedPluginInstallDir
                  ? findPluginById(occupiedPluginInstallDir, this.plugins)
                  : undefined,
                existingPlugin =
                  occupiedPlugin?.installedFrom?.id === id
                    ? occupiedPlugin
                    : (this.plugins.find(
                        (plugin) => !plugin.disabled && plugin.installedFrom?.id === id
                      ) ?? this.plugins.find((plugin) => plugin.installedFrom?.id === id));
              return existingPlugin
                ? getPluginId(existingPlugin) || occupiedPluginInstallDir || existingPlugin.name
                : undefined;
            }
          } finally {
            setProcessingIds(this, [id], false);
          }
        }
      };
      this.uninstallPlugin = async (pluginId) => {
        let {
            agentService: agentService,
            recordError: recordError,
            onMutationSuccess: onMutationSuccess,
          } = this.getDeps(),
          deletePlugin = agentService.deletePlugin;
        if (!deletePlugin) return false;
        let processingIds = [pluginId, findPluginById(pluginId, this.plugins)?.installedFrom?.id];
        setProcessingIds(this, processingIds, true);
        clearPluginErrors(this);
        try {
          let result = await deletePlugin({
            pluginId: pluginId,
          });
          if (result.success === false) {
            let message = result.message || "Failed to delete plugin.";
            recordError(uiErrorIds.PLUGIN_DELETE_FAILED, Error(message));
            setMarketplaceMutationError(this, message);
            return false;
          }
          onMutationSuccess();
          await refreshAfterCustomizationMutation(this);
          return true;
        } catch (error) {
          undefined;
          recordError(uiErrorIds.PLUGIN_DELETE_FAILED, error);
          setMarketplaceMutationError(this, "Failed to delete plugin. Please try again.");
          return false;
        } finally {
          setProcessingIds(this, processingIds, false);
        }
      };
      this.uninstallSkill = async (skillId) => {
        let {
            agentService: agentService,
            recordError: recordError,
            onMutationSuccess: onMutationSuccess,
          } = this.getDeps(),
          deleteSkill = agentService.deleteSkill;
        if (!deleteSkill) {
          setMarketplaceMutationError(this, "Skill deletion is not available.");
          return false;
        }
        let processingIds = [skillId, getInstalledSkillCatalogId(this, skillId)];
        setProcessingIds(this, processingIds, true);
        clearPluginErrors(this);
        try {
          let result = await deleteSkill({
            skillId: skillId,
          });
          if (!result.success) {
            let message = result.message || "Failed to delete skill.";
            recordError(uiErrorIds.SKILL_DELETE_FAILED, Error(message));
            setMarketplaceMutationError(this, message);
            return false;
          }
          onMutationSuccess();
          await refreshAfterCustomizationMutation(this);
          return true;
        } catch (error) {
          undefined;
          recordError(uiErrorIds.SKILL_DELETE_FAILED, error);
          setMarketplaceMutationError(this, "Failed to delete skill. Please try again.");
          return false;
        } finally {
          setProcessingIds(this, processingIds, false);
        }
      };
      this.togglePlugin = async (plugin, enabled) => {
        let {
            agentService: agentService,
            recordError: recordError,
            onMutationSuccess: onMutationSuccess,
          } = this.getDeps(),
          jetboxWriteState = agentService.jetboxWriteState,
          pluginId = getPluginId(plugin);
        if (!pluginId || !jetboxWriteState) {
          recordError(
            uiErrorIds.PLUGIN_TOGGLE_FAILED,
            Error(
              pluginId
                ? "jetboxWriteState is not available"
                : "Failed to determine plugin install directory"
            )
          );
          setMarketplaceMutationError(this, "Failed to toggle plugin. Please try again.");
          return false;
        }
        let path = plugin.path || plugin.name;
        plugin = {
          disabled: !enabled,
        };
        this.toggles.set(path, plugin);
        clearPluginErrors(this);
        applyPluginToggles(this);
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
        } catch (error) {
          undefined;
          recordError(uiErrorIds.PLUGIN_TOGGLE_FAILED, error);
          if (consumePendingPluginToggle(this, path, plugin)) {
            setMarketplaceMutationError(this, "Failed to toggle plugin. Please try again.");
            applyPluginToggles(this);
          }
          return false;
        }
        onMutationSuccess();
        settlePendingPluginToggle(this, path, plugin);
        return true;
      };
      if (this.getDeps().hasLocalPlugins === false) {
        this.patch({
          isLoadingPlugins: false,
          isLoadingSkills: false,
        });
      }
    }
    get provider() {
      return this.state;
    }
    patch(partialState) {
      this.state.setState({
        ...this.state.getState(),
        ...partialState,
      });
    }
    isStreaming() {
      var { agentService: agentService, hasLocalPlugins: hasLocalPlugins } = this.getDeps();
      return (
        hasLocalPlugins !== false && !this.streamingDisabled && !!agentService.subscribeToPlugins
      );
    }
  };
  CustomizationsStoreContext = React.createContext(null);
  installedPluginsSelector = {
    selector: (state) => state.installedPlugins,
  };
  deepLinkStateCache = new WeakMap();
  ANTIGRAVITY_PROTOCOL_REGEX = /^antigravity(?:-[a-z0-9]+)*:$/;
  MARKETPLACE_NAME_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
  CUSTOMIZATION_ITEM_ID_REGEX =
    /^(?:-?[0-9]{1,20}|[A-Za-z0-9](?:[A-Za-z0-9._+-]{0,126}[A-Za-z0-9_+-])?)$/;
  MARKETPLACE_ROOT_TARGET = {
    kind: "marketplace",
  };
  useIsOnboardingComplete = () => {
    var enabled = useFeatureManager().get("onboarding")?.enabled ?? false,
      onboardingProvider = useOnboardingProvider(),
      { agentOnboardingState: agentOnboardingState } = useStoreState(onboardingProvider),
      isOnboardingRoute =
        useRouterState({
          select: (state) => state.location.pathname,
        }) === "/onboarding";
    return React.useMemo(
      () => (isOnboardingRoute ? false : (enabled ? agentOnboardingState : 2) === 2),
      [enabled, agentOnboardingState, isOnboardingRoute]
    );
  };
  NUMERIC_ID_REGEX2 = /^-?[0-9]{1,20}$/;
  PluginDeepLinkHandler = () => {
    var featureManager = useFeatureManager(),
      deepLinkEnabled = featureManager.get("enableDeepLinkHandler") ?? false;
    featureManager = featureManager.get("plugins") ?? false;
    var { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
      isOnboardingComplete = useIsOnboardingComplete(),
      isSignedIn = useSelector(selectCurrentAuthState)?.state === "signedIn",
      customizationsStore = useCustomizationsStore(),
      { getMarketplaceCustomization: getMarketplaceCustomization } = useAgentServiceContext(),
      recordError = useRecordError(),
      navigate = useNavigate(),
      ref = React.useRef(0);
    React.useEffect(
      () => () => {
        ref.current += 1;
      },
      []
    );
    var handleDeepLink = React.useCallback(
      async (deepLink) => {
        let customizationDeepLink = parseCustomizationDeepLink(deepLink);
        if (customizationDeepLink) {
          var seq = ++ref.current;
          deepLink = () =>
            void navigate({
              to: "/customizations",
            });
          if (customizationDeepLink.kind !== "marketplace" && getMarketplaceCustomization) {
            var hasExplicitMarketplace = customizationDeepLink.marketplace !== undefined,
              isCatalogItem = customizationDeepLink.kind === "catalogItem",
              skillId =
                customizationDeepLink.kind === "skill"
                  ? customizationDeepLink.skillId
                  : customizationDeepLink.kind === "plugin"
                    ? customizationDeepLink.pluginId
                    : customizationDeepLink.itemId,
              defaultMarketplace =
                NUMERIC_ID_REGEX2.test(skillId) || isGoogleInternal
                  ? "google3"
                  : "antigravity-plugins-official",
              marketplace2 = customizationDeepLink.marketplace ?? defaultMarketplace,
              fetchEntry = async (itemId) => {
                let { entry: entry } = await customizationsStore.fetchCatalogEntry(itemId);
                return entry;
              },
              catalogItemId = formatCatalogItemId(
                customizationDeepLink.kind === "skill"
                  ? {
                      marketplace: marketplace2,
                      skillId: skillId,
                    }
                  : {
                      marketplace: marketplace2,
                      pluginId: skillId,
                    }
              );
            try {
              var catalogEntry = await fetchEntry(catalogItemId);
              if (!(catalogEntry || hasExplicitMarketplace || defaultMarketplace === "google3")) {
                if ((catalogEntry = await fetchEntry(skillId))) {
                  marketplace2 = "google3";
                }
              }
            } catch (error) {
              if (seq !== ref.current) return;
              recordError(uiErrorIds.MARKETPLACE_DETAIL_FETCH_FAILED, error);
              deepLink();
              return;
            }
            if (seq === ref.current)
              if (catalogEntry) {
                if (
                  isCatalogItem ||
                  (catalogEntry.kind?.case !== "plugin" && catalogEntry.kind?.case !== "skill") ||
                  catalogEntry.kind.case === customizationDeepLink.kind
                ) {
                  var marketplace = catalogEntry.marketplace || marketplace2,
                    isSkill =
                      catalogEntry.kind?.case === "skill" ||
                      (catalogEntry.kind?.case !== "plugin" &&
                        customizationDeepLink.kind === "skill"),
                    id =
                      catalogEntry.id ||
                      formatCatalogItemId(
                        isSkill
                          ? {
                              marketplace: marketplace,
                              skillId: skillId,
                            }
                          : {
                              marketplace: marketplace,
                              pluginId: skillId,
                            }
                      );
                  navigate(
                    buildMarketplaceItemRoute(
                      create(MarketplaceCustomizationSchema, {
                        id: id,
                        marketplace: marketplace,
                        kind: isSkill
                          ? {
                              case: "skill",
                              value: create(SkillFacetSchema),
                            }
                          : {
                              case: "plugin",
                              value: create(PluginFacetSchema),
                            },
                      })
                    )
                  );
                } else deepLink();
              } else deepLink();
          } else deepLink();
        }
      },
      [isGoogleInternal, customizationsStore, getMarketplaceCustomization, recordError, navigate]
    );
    useParsedDeepLinkListener(
      "pluginDeepLink",
      deepLinkEnabled && featureManager && isOnboardingComplete && isSignedIn,
      handleDeepLink
    );
    return <></>;
  };
  feature5 = new (class {
    constructor() {
      this.providers = new Map();
      this.listeners = new Set();
    }
    getProvider(a) {
      return this.providers.get(a);
    }
    subscribe(listener) {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    }
  })();
  INVALID_SSH_HOST_NAMES = new Set(["undefined", "null"]);
  emptyHiddenConfigHosts = {};
  HUB_ERROR_CODE_REGEX = /^[A-Z][A-Z0-9_]{0,63}$/;
  SCRATCH_NAME_ADJECTIVES =
    "adventurous agitated amazing beautiful blissful bold brave busy calm charming clever cool dazzling delightful eager elegant epic excited fearless fervent focused friendly gallant goofy happy hopeful intelligent jolly joyful keen kind lively lucid magical modest mysterious nifty noble optimistic peaceful proud quick quirky radiant resilient serene sharp silly splendid valiant vibrant wise wonderful zealous".split(
      " "
    );
  SCRATCH_NAME_SCIENTISTS =
    "archimedes babbage bardeen bell bohr borg bose brahmagupta carson chandrasekhar curie darwin davinci einstein euclid faraday fermi franklin galileo goodall hawking heisenberg hertz hopper hubble hypatia kepler lavoisier lovelace maxwell meitner mendel mendeleev newton nobel noether oppenheimer pascal pasteur planck pythagoras raman rutherford salk shannon tesla turing volta".split(
      " "
    );
  useCreateProject = () => {
    var projectManagementService = useProjectManagementService();
    return React.useCallback(
      async (name, projectId, resources, f, g, backend) => {
        let projectProto = createProjectProto(name, projectId, resources, f);
        if (backend) {
          await projectManagementService.createProject(projectProto, g, {
            backend: backend,
          });
        } else {
          if (g && g.length > 0) {
            await projectManagementService.createProject(projectProto, g);
          } else {
            await projectManagementService.createProject(projectProto);
          }
        }
        return projectProto;
      },
      [projectManagementService]
    );
  };
  useSelectProject = () => {
    var dispatch = useDispatch(),
      leaveConversation = useLeaveConversation();
    return React.useCallback(
      (project) => {
        dispatch(setMagicWorkspaceSelected(false));
        dispatch(setPseudoProjectSelected(false));
        leaveConversation({
          project: project,
        });
      },
      [dispatch, leaveConversation]
    );
  };
  useStartScratchProjectFlow = () => {
    var dispatch = useDispatch(),
      projectManagementService = useProjectManagementService(),
      createProject = useCreateProject(),
      selectProject = useSelectProject(),
      showNotification = useShowNotification(),
      recordError = useRecordError(),
      store = useStore();
    return React.useCallback(async () => {
      dispatch(reset());
      let existingNames = selectSidebarProjectSections(store.getState()).map((item) => item.label),
        projectName = generateScratchProjectName(existingNames),
        folderName = projectName.replace(/\s+/g, "-"),
        projectId = generateUuid();
      try {
        let {
          folderUri: folderUri,
          isGitRepo: isGitRepo,
          errorMessage: errorMessage,
        } = await projectManagementService.createScratchProjectFolder(folderName);
        if (errorMessage) {
          console.warn("Scratch project folder creation warning:", errorMessage);
          showNotification({
            title: errorMessage,
            tag: "project-create-warning",
          });
        }
        let resources = [
          create(ResourceSchema, {
            type: isGitRepo
              ? {
                  case: "gitFolder",
                  value: create(GitFolderSchema, {
                    folderUri: normalizeUri2(folderUri),
                  }),
                }
              : {
                  case: "folderUri",
                  value: normalizeUri2(folderUri),
                },
          }),
        ];
        await createProject(projectName, projectId, resources, false);
        selectProject(projectId);
      } catch (error) {
        undefined;
        recordError(uiErrorIds.PROJECT_CREATE_FAILED, error);
        showNotification({
          title: `Failed to save project: ${formatErrorMessage(error)}`,
          tag: "project-create-error",
        });
      }
    }, [
      dispatch,
      store,
      projectManagementService,
      createProject,
      selectProject,
      showNotification,
      recordError,
    ]);
  };
  useOpenExistingProjectFlow = () => {
    var dispatch = useDispatch();
    return React.useCallback(() => {
      dispatch(reset());
      dispatch(setStep("folderSelection"));
      dispatch(setIsOpen(true));
    }, [dispatch]);
  };
  useOpenQuickCitcFlow = () => {
    var dispatch = useDispatch();
    return React.useCallback(() => {
      dispatch(reset());
      dispatch(setStep("quickCitcSelection"));
      dispatch(setIsOpen(true));
    }, [dispatch]);
  };
  useStartQuickCogSelection = () => {
    var dispatch = useDispatch();
    return React.useCallback(() => {
      dispatch(reset());
      dispatch(setStep("quickCogSelection"));
      dispatch(setIsOpen(true));
    }, [dispatch]);
  };
  useStartQuickAbfsSelection = () => {
    var dispatch = useDispatch();
    return React.useCallback(() => {
      dispatch(reset());
      dispatch(setStep("quickAbfsSelection"));
      dispatch(setIsOpen(true));
    }, [dispatch]);
  };
  MANAGER_OPEN_NUX_TRIGGERS = [
    codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_ARTIFACT_OPENED,
    codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_FILE_OPENED,
  ];
  MANAGER_CONVO_NUX_TRIGGERS = [
    codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_CONVERSATION_AVAILABLE,
    codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_ARTIFACT_CREATED,
  ];
  nuxTriggerByContentType = {
    artifactView: codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_ARTIFACT_OPENED,
    fileView: codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_FILE_OPENED,
  };
  useSetNuxTriggers = () => {
    var pushUpdate = useNuxesProvider().pushUpdate;
    return React.useCallback(
      (triggers) => {
        triggers.forEach((item) => {
          pushUpdate({
            kind: "setTrigger",
            trigger: item.trigger,
            ran: item.ran,
          });
        });
      },
      [pushUpdate]
    );
  };
  useSaveNewProject = () => {
    var dispatch = useDispatch(),
      selector = useSelector((state) => state.newProject?.returnProject),
      recordError = useRecordError(),
      showNotification = useShowNotification(),
      core = useAgentManagerServicesContext().core,
      setNuxTriggers = useSetNuxTriggers(),
      createProject = useCreateProject(),
      selectProject = useSelectProject();
    return React.useCallback(
      async (projectName, selectedFolders, n, backend) => {
        let projectId = generateUuid(),
          map = new Map();
        selectedFolders.forEach((item) => {
          var key =
            item.resource.type === 4
              ? `${item.resource.providerType}:${item.resource.resourceId}`
              : "uri" in item.resource
                ? (tryNormalizeUri(item.resource.uri) ?? item.resource.uri)
                : "google3";
          if (!map.has(key)) {
            map.set(key, item);
          }
        });
        let resources = Array.from(map.values()).map((item) => {
          if (item.resource.type === 2)
            return create(ResourceSchema, {
              type: {
                case: "google3",
                value: {
                  forkType: 3,
                },
              },
            });
          if (item.resource.type === 4)
            return create(ResourceSchema, {
              type: {
                case: "remoteResource",
                value: {
                  type: item.resource.providerType,
                  resourceId: item.resource.resourceId,
                  displayName: item.resource.displayName,
                  url: item.resource.url || "",
                  iconUrl: item.resource.iconUrl || "",
                  defaultBranch: item.resource.defaultBranch || "",
                },
              },
            });
          var folderUri = "";
          if ("uri" in item.resource) {
            folderUri = item.resource.uri;
          }
          return item.resource.type === 1
            ? create(ResourceSchema, {
                type: {
                  case: "gitFolder",
                  value: {
                    folderUri: folderUri,
                    defaultBranch: item.defaultBranch || "",
                  },
                },
              })
            : create(ResourceSchema, {
                type: {
                  case: "folderUri",
                  value: folderUri,
                },
              });
        });
        try {
          if (backend) {
            await createProject(projectName, projectId, resources, false, n, backend);
          } else {
            if (n && n.length > 0) {
              await createProject(projectName, projectId, resources, false, n);
            } else {
              await createProject(projectName, projectId, resources, false);
            }
          }
          core.storageService.store("lastCreatedProjectId", projectId);
          setNuxTriggers([
            {
              trigger:
                codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_PROJECT_CREATED,
              ran: true,
            },
          ]);
          dispatch(closeWithProject(projectId));
          if (!selector) {
            selectProject(projectId);
          }
        } catch (error) {
          undefined;
          recordError(uiErrorIds.PROJECT_CREATE_FAILED, error);
          showNotification({
            title: `Failed to save project: ${formatErrorMessage(error)}`,
            tag: "project-create-error",
          });
        }
      },
      [
        dispatch,
        selector,
        recordError,
        selectProject,
        showNotification,
        core,
        setNuxTriggers,
        createProject,
      ]
    );
  };
  Object.create(null);
  HomeDirContext = React.createContext({
    homeDirUri: undefined,
  });
  HomeDirProvider = ({ homeDirUri: homeDirUri, children: children }) => {
    var value = React.useMemo(
      () => ({
        homeDirUri: homeDirUri ? parseUri2(homeDirUri) : undefined,
      }),
      [homeDirUri]
    );
    return <HomeDirContext.Provider value={value}>{children}</HomeDirContext.Provider>;
  };
  WINDOWS_DRIVE_PATH_REGEX2 = /^\/[a-zA-Z]:/;
  useResolveProjectFolder = () => {
    var projectManagementService = useProjectManagementService(),
      homeDirUri = React.useContext(HomeDirContext).homeDirUri,
      showNotification = useShowNotification(),
      recordError = useRecordError();
    return React.useCallback(
      async (folderPath) => {
        var defaultBranch = (error, uri) => {
          recordError(uiErrorIds.PROJECT_URI_PARSE_FAILED, error);
          showNotification({
            title: `Cannot add folder: "${folderPath}" is not a valid folder location.`,
            tag: "folder-add-parse-error",
          });
          return {
            resource: {
              type: 0,
              uri: uri,
            },
          };
        };
        let uri;
        try {
          uri = resolvePathToFileUri(folderPath, homeDirUri);
        } catch (error) {
          return defaultBranch(error, folderPath);
        }
        if (uri !== "google3" && tryToFileUri(uri) === undefined)
          return defaultBranch(Error(`Cannot add folder with unparseable URI: ${uri}`), uri);
        let folderType = 0;
        if (uri === "google3") folderType = 2;
        else
          try {
            folderType = (await projectManagementService.resolveFolder(uri)).type;
          } catch (error) {
            undefined;
            return defaultBranch(error, uri);
          }
        switch (folderType) {
          case 2:
            return {
              resource: {
                type: 2,
              },
            };
          case 1:
            defaultBranch = "";
            try {
              let repoInfos = await projectManagementService.getRepoInfos([uri]);
              if (repoInfos && repoInfos.length > 0) {
                let branchNames = repoInfos[0].branches.map((branch) => branch.name);
                defaultBranch = branchNames.includes("main")
                  ? "main"
                  : branchNames.includes("master")
                    ? "master"
                    : "";
              }
            } catch (error) {
              undefined;
              recordError(uiErrorIds.PROJECT_BRANCH_FETCH_FAILED, error);
            }
            return {
              resource: {
                type: 1,
                uri: uri,
              },
              defaultBranch: defaultBranch,
            };
          case 3:
            return {
              resource: {
                type: 3,
                uri: uri,
              },
            };
          default:
            return {
              resource: {
                type: 0,
                uri: uri,
              },
            };
        }
      },
      [projectManagementService, homeDirUri, showNotification, recordError]
    );
  };
  useStartOsFolderPicker = () => {
    var dispatch = useDispatch(),
      featureManager = useFeatureManager(),
      projectManagementService = useProjectManagementService(),
      quickInputHelpers = useQuickInputHelpers(),
      resolveProjectFolder = useResolveProjectFolder(),
      saveNewProject = useSaveNewProject();
    return React.useCallback(async () => {
      let addFolderFeature = featureManager
        ?.get("addWorkspaceFeatures")
        ?.find((item) => item.id === "add-folder");
      dispatch(reset());
      if (addFolderFeature) {
        var result = await addFolderFeature.addWorkspace(quickInputHelpers);
        if (result && result.workspaceUri) {
          var selectedFolders = [await resolveProjectFolder(result.workspaceUri)],
            duplicateIcon = featureManager?.get("projectWizardDuplicateIcon") ?? "info",
            state = projectManagementService.projectsStateProvider.getState(),
            duplicateProject = findDuplicateProject(state, selectedFolders, duplicateIcon),
            defaultProjectName = deriveDefaultProjectName(selectedFolders),
            hasDuplicateName = defaultProjectName
              ? hasDuplicateProjectName(state ?? [], defaultProjectName)
              : false;
          if (duplicateProject) {
            dispatch(setSelectedFolders(selectedFolders));
            dispatch(setStep("duplicateWarning"));
            dispatch(setIsOpen(true));
          } else {
            if (defaultProjectName && !hasDuplicateName) {
              await saveNewProject(defaultProjectName, selectedFolders);
            } else {
              dispatch(setSelectedFolders(selectedFolders));
              dispatch(setStep("projectName"));
              dispatch(setIsOpen(true));
            }
          }
        }
      } else {
        dispatch(setStep("folderSelection"));
        dispatch(setIsOpen(true));
      }
    }, [
      dispatch,
      featureManager,
      projectManagementService,
      quickInputHelpers,
      resolveProjectFolder,
      saveNewProject,
    ]);
  };
  TerminalStyles = React.memo(() => (
    <style>
      {
        "\n        .xterm {\n          cursor: text;\n          position: relative;\n          user-select: none;\n          -ms-user-select: none;\n          -webkit-user-select: none;\n        }\n\n        .xterm.focus,\n        .xterm:focus {\n          outline: none;\n        }\n\n        .xterm .xterm-helpers {\n          position: absolute;\n          top: 0;\n          /**\n\t * The z-index of the helpers must be higher than the canvases in order for\n\t * IMEs to appear on top.\n\t */\n          z-index: 5;\n        }\n\n        .xterm .xterm-helper-textarea {\n          padding: 0;\n          border: 0;\n          margin: 0;\n          /* Move textarea out of the screen to the far left, so that the cursor is not visible */\n          position: absolute;\n          opacity: 0;\n          left: -9999em;\n          top: 0;\n          width: 0;\n          height: 0;\n          z-index: -5;\n          /** Prevent wrapping so the IME appears against the textarea at the correct position */\n          white-space: nowrap;\n          overflow: hidden;\n          resize: none;\n        }\n\n        .xterm .composition-view {\n          /* TODO: Composition position got messed up somewhere */\n          background: #000;\n          color: #fff;\n          display: none;\n          position: absolute;\n          white-space: nowrap;\n          z-index: 1;\n        }\n\n        .xterm .composition-view.active {\n          display: block;\n        }\n\n        .xterm .xterm-viewport {\n          position: absolute;\n          right: 0;\n          left: 0;\n          top: 0;\n          bottom: 0;\n        }\n\n        .xterm .xterm-screen {\n          position: relative;\n        }\n\n        .xterm .xterm-screen canvas {\n          position: absolute;\n          left: 0;\n          top: 0;\n        }\n\n        .xterm-char-measure-element {\n          display: inline-block;\n          visibility: hidden;\n          position: absolute;\n          top: 0;\n          left: -9999em;\n          line-height: normal;\n        }\n\n        .xterm.enable-mouse-events {\n          /* When mouse events are enabled (eg. tmux), revert to the standard pointer cursor */\n          cursor: default;\n        }\n\n        .xterm.xterm-cursor-pointer,\n        .xterm .xterm-cursor-pointer {\n          cursor: pointer;\n        }\n\n        .xterm.column-select.focus {\n          /* Column selection mode */\n          cursor: crosshair;\n        }\n\n        .xterm .xterm-accessibility:not(.debug),\n        .xterm .xterm-message {\n          position: absolute;\n          left: 0;\n          top: 0;\n          bottom: 0;\n          right: 0;\n          z-index: 10;\n          color: transparent;\n          pointer-events: none;\n        }\n\n        .xterm .xterm-accessibility-tree:not(.debug) *::selection {\n          color: transparent;\n        }\n\n        .xterm .xterm-accessibility-tree {\n          font-family: monospace;\n          user-select: text;\n          white-space: pre;\n        }\n\n        .xterm .xterm-accessibility-tree > div {\n          transform-origin: left;\n          width: fit-content;\n        }\n\n        .xterm .live-region {\n          position: absolute;\n          left: -9999px;\n          width: 1px;\n          height: 1px;\n          overflow: hidden;\n        }\n\n        .xterm-dim {\n          /* Dim should not apply to background, so the opacity of the foreground color is applied\n\t * explicitly in the generated class and reset to 1 here */\n          opacity: 1 !important;\n        }\n\n        .xterm-underline-1 {\n          text-decoration: underline;\n        }\n\n        .xterm-underline-2 {\n          text-decoration: double underline;\n        }\n\n        .xterm-underline-3 {\n          text-decoration: wavy underline;\n        }\n\n        .xterm-underline-4 {\n          text-decoration: dotted underline;\n        }\n\n        .xterm-underline-5 {\n          text-decoration: dashed underline;\n        }\n\n        .xterm-overline {\n          text-decoration: overline;\n        }\n\n        .xterm-overline.xterm-underline-1 {\n          text-decoration: overline underline;\n        }\n\n        .xterm-overline.xterm-underline-2 {\n          text-decoration: overline double underline;\n        }\n\n        .xterm-overline.xterm-underline-3 {\n          text-decoration: overline wavy underline;\n        }\n\n        .xterm-overline.xterm-underline-4 {\n          text-decoration: overline dotted underline;\n        }\n\n        .xterm-overline.xterm-underline-5 {\n          text-decoration: overline dashed underline;\n        }\n\n        .xterm-strikethrough {\n          text-decoration: line-through;\n        }\n\n        .xterm-screen .xterm-decoration-container .xterm-decoration {\n          z-index: 6;\n          position: absolute;\n        }\n\n        .xterm-screen\n          .xterm-decoration-container\n          .xterm-decoration.xterm-decoration-top-layer {\n          z-index: 7;\n        }\n\n        .xterm-decoration-overview-ruler {\n          z-index: 8;\n          position: absolute;\n          top: 0;\n          right: 0;\n          pointer-events: none;\n        }\n\n        .xterm-decoration-top {\n          z-index: 2;\n          position: relative;\n        }\n\n        /* Derived from vs/base/browser/ui/scrollbar/media/scrollbar.css */\n\n        /* xterm.js customization: Override xterm's cursor style */\n        .xterm .xterm-scrollable-element > .scrollbar {\n          cursor: default;\n        }\n\n        /* Arrows */\n        .xterm .xterm-scrollable-element > .scrollbar > .scra {\n          cursor: pointer;\n          font-size: 11px !important;\n        }\n\n        .xterm .xterm-scrollable-element > .visible {\n          opacity: 1;\n\n          /* Background rule added for IE9 - to allow clicks on dom node */\n          background: rgba(0, 0, 0, 0);\n\n          transition: opacity 100ms linear;\n          /* In front of peek view */\n          z-index: 11;\n        }\n\n        .xterm .xterm-scrollable-element > .invisible {\n          opacity: 0;\n          pointer-events: none;\n        }\n\n        .xterm .xterm-scrollable-element > .invisible.fade {\n          transition: opacity 800ms linear;\n        }\n\n        /* Scrollable Content Inset Shadow */\n        .xterm .xterm-scrollable-element > .shadow {\n          position: absolute;\n          display: none;\n        }\n\n        .xterm .xterm-scrollable-element > .shadow.top {\n          display: block;\n          top: 0;\n          left: 3px;\n          height: 3px;\n          width: 100%;\n          box-shadow: var(--scrollbar-shadow, #000) 0 6px 6px -6px inset;\n        }\n\n        .xterm .xterm-scrollable-element > .shadow.left {\n          display: block;\n          top: 3px;\n          left: 0;\n          height: 100%;\n          width: 3px;\n          box-shadow: var(--scrollbar-shadow, #000) 6px 0 6px -6px inset;\n        }\n\n        .xterm .xterm-scrollable-element > .shadow.top-left-corner {\n          display: block;\n          top: 0;\n          left: 0;\n          height: 3px;\n          width: 3px;\n        }\n\n        .xterm .xterm-scrollable-element > .shadow.top.left {\n          box-shadow: var(--scrollbar-shadow, #000) 6px 0 6px -6px inset;\n        }\n      "
      }
    </style>
  ));
  TerminalStyles.displayName = "TerminalStyles";
  LSTerminalBackend = class {
    constructor(ctx) {
      this.ctx = ctx;
    }
    async listProcesses(a, b, c, d) {
      if (!this.ctx.listTerminals) return [];
      try {
        return await listTerminalProcesses(this, a, b, c, d);
      } catch (error) {
        undefined;
        if (this.recordError) {
          this.recordError(uiErrorIds.TERMINAL_RESTORE_FAILED, error);
        } else {
          console.error("Failed to list terminals via LS:", error);
        }
        return [];
      }
    }
    async deleteProcess(terminalId) {
      let closeTerminal = this.ctx.closeTerminal;
      if (closeTerminal)
        try {
          await closeTerminal({
            terminalId: terminalId,
            force: true,
          });
        } catch (error) {
          undefined;
          if (this.recordError) {
            this.recordError(uiErrorIds.TERMINAL_DELETE_FAILED, error);
          } else {
            console.error("Failed to delete terminal via LS:", error);
          }
        }
    }
  };
  LSTerminalProcess = class {
    get disposed() {
      return this.isDisposed;
    }
    get title() {
      return this.titleVal;
    }
    get cwd() {
      return this.cwdVal;
    }
    constructor(
      ctx,
      terminalId,
      pid,
      titleVal,
      conversationId,
      projectId,
      cwdVal,
      recordError,
      splitGroupId,
      workspaceUri,
      createdAtMs
    ) {
      this.ctx = ctx;
      this.terminalId = terminalId;
      this.pid = pid;
      this.conversationId = conversationId;
      this.projectId = projectId;
      this.recordError = recordError;
      this.splitGroupId = splitGroupId;
      this.workspaceUri = workspaceUri;
      this.createdAtMs = createdAtMs;
      this.onDataEmitter = new Emitter3();
      this.onReplayEmitter = new Emitter3();
      this.onExitEmitter = new Emitter3();
      this.onTitleChangedEmitter = new Emitter3();
      this.onCwdChangedEmitter = new Emitter3();
      this.onInputLatencyEmitter = new Emitter3();
      this.onVmStoppedEmitter = new Emitter3();
      this.onData = this.onDataEmitter.event;
      this.onReplay = this.onReplayEmitter.event;
      this.onExit = this.onExitEmitter.event;
      this.onTitleChanged = this.onTitleChangedEmitter.event;
      this.onCwdChanged = this.onCwdChangedEmitter.event;
      this.onInputLatency = this.onInputLatencyEmitter.event;
      this.onVmStopped = this.onVmStoppedEmitter.event;
      this.delta = this.snapshot = "";
      this.initialData = () => this.snapshot + this.delta;
      this.setSnapshot = (snapshot) => {
        this.snapshot = snapshot;
        this.delta = "";
      };
      this.exitCode = undefined;
      this.vmStopped = false;
      this.abortController = new AbortController();
      this.isDisposed = false;
      this.decoder = new TextDecoder("utf-8", {
        fatal: false,
      });
      this.inputStreamId = generateUuid();
      this.ackedOffset = 0;
      this.pendingInput = [];
      this.failedSends = this.pendingInputByteLength = 0;
      this.resizeInFlight = false;
      this.titleVal = titleVal;
      this.cwdVal = cwdVal;
      streamTerminalOutputLoop(this).catch((error) => {
        this.recordError?.(uiErrorIds.TERMINAL_STREAM_LOST, error);
      });
    }
    async input(data) {
      if (!this.isDisposed) {
        if (this.pendingInputByteLength >= 65536 && (await this.inputDrain, this.isDisposed))
          return;
        var encodedBytes = new TextEncoder().encode(data);
        this.pendingInput.push(encodedBytes);
        this.pendingInputByteLength += encodedBytes.length;
        this.inputDrain = drainTerminalInput(this);
      }
    }
    isStale(inputStreamId) {
      return this.isDisposed || inputStreamId !== this.inputStreamId;
    }
    async resize(cols, rows) {
      if (
        !this.isDisposed &&
        ((this.pendingResize = {
          cols: cols,
          rows: rows,
        }),
        !this.resizeInFlight)
      ) {
        this.resizeInFlight = true;
        try {
          for (; this.pendingResize && !this.isDisposed;) {
            let pendingResize = this.pendingResize;
            this.pendingResize = undefined;
            if (
              this.lastSentResize?.cols === pendingResize.cols &&
              this.lastSentResize?.rows === pendingResize.rows
            )
              continue;
            let sendTerminalInput = this.ctx.sendTerminalInput;
            if (!sendTerminalInput) break;
            try {
              await sendTerminalInput({
                terminalId: this.terminalId,
                action: {
                  case: "resize",
                  value: pendingResize,
                },
              });
              this.lastSentResize = pendingResize;
            } catch (error) {
              undefined;
              this.recordError?.(uiErrorIds.TERMINAL_RESIZE_FAILED, error);
            }
          }
        } finally {
          this.resizeInFlight = false;
        }
      }
    }
    dispose() {
      if (!this.isDisposed) {
        this.isDisposed = true;
        clearInputResendTimer(this);
        this.abortController.abort();
        this.onDataEmitter.dispose();
        this.onReplayEmitter.dispose();
        this.onExitEmitter.dispose();
        this.onTitleChangedEmitter.dispose();
        this.onCwdChangedEmitter.dispose();
        this.onInputLatencyEmitter.dispose();
        this.onVmStoppedEmitter.dispose();
      }
    }
  };
  VcsCommitMessageModal = ({
    open: open,
    input: input,
    onResolve: onResolve,
    onDismiss: onDismiss,
    title = "Commit",
    submitLabel = "Commit",
    body: body,
  }) => {
    ({ autoGenerate: input } = parseCommitModalInput(input));
    var [value, setValue] = React.useState(""),
      canSubmit = input || value.trim() !== "",
      ref = React.useRef(null);
    React.useEffect(() => {
      if (open) {
        let timeoutId = setTimeout(() => {
          if (document.hasFocus()) {
            ref.current?.focus();
          }
        }, 50);
        return () => {
          clearTimeout(timeoutId);
        };
      }
    }, [open]);
    return (
      <Modal isOpen={open} onClose={onDismiss} title={title}>
        <div className="flex flex-col gap-3 w-full sm:min-w-[360px] p-1">
          {body}
          <textarea
            ref={ref}
            data-testid="vcs-commit-message"
            className="w-full min-h-[100px] p-2 rounded-lg border border-border bg-background resize-y"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={
              input
                ? "Describe your changes, or leave empty to auto-generate"
                : "Describe your changes"
            }
            onKeyDown={(event) => {
              if (!(event.key !== "Enter" || event.shiftKey)) {
                event.preventDefault();
                if (canSubmit) {
                  onResolve(value);
                }
              }
            }}
          />
          <div className="flex justify-end gap-2">
            <Button size="md" variant="secondary" type="button" onClick={onDismiss}>
              Cancel
            </Button>
            <Button
              size="md"
              variant="primary"
              className="flex flex-row items-center gap-2"
              data-testid="vcs-commit-submit"
              disabled={!canSubmit}
              onClick={() => onResolve(value)}
            >
              {submitLabel}
              <span className="opacity-60 text-sm">{"\u21b5"}</span>
            </Button>
          </div>
        </div>
      </Modal>
    );
  };
  EMPTY_DIFF_STATS = {
    additions: 0,
    deletions: 0,
  };
  VCS_OPERATION_LABELS = {
    [0]: "changed",
    [1]: "added",
    [2]: "modified",
    [3]: "deleted",
    [4]: "renamed",
    [5]: "copied",
  };
  ForkFailureError = class ForkFailureError extends Error {
    constructor(message, state) {
      super(message);
      this.state = state;
      this.name = "ForkFailureError";
    }
  };
  useVcsDropIn = (workspaceUri, conversationId) => {
    var dispatch = useDispatch(),
      store = useStore();
    return {
      openDropIn: React.useCallback(
        (key, input) => {
          if (!workspaceUri)
            return {
              result: Promise.resolve(undefined),
            };
          var requestId = generateUuid();
          return {
            result: new Promise((resolve) => {
              var unsubscribe = store.subscribe(() => {
                var resolvedDropIn = store.getState().vcsWorkspaceState.resolvedDropIns[requestId];
                if (resolvedDropIn) {
                  unsubscribe();
                  resolve(resolvedDropIn.value);
                  dispatch(
                    vcsDropInResolutionCleared({
                      requestId: requestId,
                    })
                  );
                }
              });
              dispatch(
                vcsDropInRequested({
                  requestId: requestId,
                  key: key,
                  input: input,
                  workspaceUri: workspaceUri,
                  conversationId: conversationId,
                })
              );
            }),
          };
        },
        [dispatch, store, workspaceUri, conversationId]
      ),
    };
  };
  useVcsSubscription = (workspaceUri, conversationId) => {
    var dispatch = useDispatch();
    React.useEffect(() => {
      if (workspaceUri) {
        dispatch(
          vcsSubscribe({
            workspaceUri: workspaceUri,
            conversationId: conversationId,
          })
        );
        return () => {
          dispatch(
            vcsUnsubscribe({
              workspaceUri: workspaceUri,
              conversationId: conversationId,
            })
          );
        };
      }
    }, [workspaceUri, conversationId, dispatch]);
  };
  useVcsUiStrategies = () => {
    var featureManager = useFeatureManager(),
      figVcsUiStrategy = featureManager.get("figVcsUiStrategy"),
      gitVcsUiStrategy = featureManager.get("gitVcsUiStrategy"),
      jjVcsUiStrategy = featureManager.get("jjVcsUiStrategy"),
      gobRepoVcsUiStrategy = featureManager.get("gobRepoVcsUiStrategy"),
      gobCogVcsUiStrategy = featureManager.get("gobCogVcsUiStrategy");
    return React.useMemo(() => {
      var map = new Map();
      if (figVcsUiStrategy) {
        map.set(2, figVcsUiStrategy);
      }
      if (gitVcsUiStrategy) {
        map.set(4, gitVcsUiStrategy);
      }
      if (jjVcsUiStrategy) {
        map.set(3, jjVcsUiStrategy);
      }
      if (gobRepoVcsUiStrategy) {
        map.set(5, gobRepoVcsUiStrategy);
      }
      if (gobCogVcsUiStrategy) {
        map.set(6, gobCogVcsUiStrategy);
      }
      return map;
    }, [
      figVcsUiStrategy,
      gitVcsUiStrategy,
      jjVcsUiStrategy,
      gobRepoVcsUiStrategy,
      gobCogVcsUiStrategy,
    ]);
  };
  useVcsUiStrategy = (workspaceUri, conversationId) => {
    useVcsSubscription(workspaceUri, conversationId);
    var vcsResolvedState = useSelector((state) =>
        selectVcsResolvedState(state, workspaceUri, conversationId)
      ),
      vcsUiStrategies = useVcsUiStrategies(),
      strategy = React.useMemo(() => {
        if (
          vcsResolvedState.status === "active" &&
          vcsUiStrategies &&
          vcsResolvedState.state.vcsType !== undefined
        )
          return vcsUiStrategies.get(vcsResolvedState.state.vcsType);
      }, [vcsResolvedState, vcsUiStrategies]);
    return {
      vcsResolvedState: vcsResolvedState,
      strategy: strategy,
    };
  };
  useVcsActionProgress = (conversationId) => {
    var dispatch = useDispatch(),
      showNotification = useShowNotification(),
      { logEvent: logEvent } = useLogEvent(),
      recordError = useRecordError();
    return {
      createStartProgress: React.useCallback(
        (rawWorkspaceUri, actionKey, action_label, vcsType) => {
          var workspaceUri = rawWorkspaceUri ?? "";
          return (message, actionKeyOverride) => {
            var actionId = generateUuid(),
              startTimeMs = performance.now(),
              telemetryExtra = {
                action_key: actionKeyOverride ?? actionKey,
                action_label: action_label,
                vcs_type: acc(vcsType),
              };
            dispatch(
              vcsActionStarted({
                workspaceUri: workspaceUri,
                conversationId: conversationId,
                actionId: actionId,
                message: message,
              })
            );
            var isFinished = false;
            return {
              reportProgress: (progress) => {
                if (!isFinished) {
                  dispatch(
                    vcsActionStarted({
                      workspaceUri: workspaceUri,
                      conversationId: conversationId,
                      actionId: actionId,
                      message: progress.message,
                    })
                  );
                }
              },
              reportError: (errorInfo) => {
                if (!isFinished) {
                  isFinished = true;
                  dispatch(
                    vcsActionFinished({
                      workspaceUri: workspaceUri,
                      conversationId: conversationId,
                      actionId: actionId,
                    })
                  );
                  logEvent(analyticsEvents.VCS_ACTION_FAILED, {
                    durationMs: Math.round(performance.now() - startTimeMs),
                    extra: {
                      ...errorInfo.telemetry,
                      ...telemetryExtra,
                    },
                  });
                  recordError(uiErrorIds.VCS_ACTION_FAILED, errorInfo.message);
                  showNotification({
                    ...errorInfo,
                    tag: `vcs-action-error-${actionKey}`,
                  });
                }
              },
              reportFinished: (result) => {
                if (!isFinished) {
                  isFinished = true;
                  dispatch(
                    vcsActionFinished({
                      workspaceUri: workspaceUri,
                      conversationId: conversationId,
                      actionId: actionId,
                    })
                  );
                  logEvent(analyticsEvents.VCS_ACTION_RAN, {
                    durationMs: Math.round(performance.now() - startTimeMs),
                    extra: {
                      ...result?.telemetry,
                      ...telemetryExtra,
                    },
                  });
                  if (result) {
                    showNotification({
                      ...result,
                      tag: `vcs-action-success-${actionKey}`,
                    });
                  }
                }
              },
            };
          };
        },
        [dispatch, showNotification, logEvent, recordError, conversationId]
      ),
    };
  };
  useVcsActions = (rawWorkspaceUri, conversationId, runAction) => {
    var { vcsResolvedState: vcsResolvedState, strategy: strategy } = useVcsUiStrategy(
        rawWorkspaceUri,
        conversationId
      ),
      agentService = useAgentServiceContext(),
      showNotification = useShowNotification(),
      { createStartProgress: createStartProgress } = useVcsActionProgress(conversationId),
      { openDropIn: openDropIn } = useVcsDropIn(rawWorkspaceUri ?? "", conversationId),
      recordError = useRecordError(),
      { logEvent: logEvent } = useLogEvent(),
      { startGeneration: startGeneration } = useGenerateCommitMessage(
        rawWorkspaceUri,
        conversationId,
        runAction
      ),
      { primaryAction: primaryAction, otherActions: otherActions } = React.useMemo(() => {
        if (strategy && vcsResolvedState.status === "active") {
          var otherActions = strategy.getActions(vcsResolvedState.state).map((item) => ({
            ...item,
            disabled: item.predicate ? !item.predicate(vcsResolvedState.state) : false,
          }));
          let enabledActions = otherActions.filter((item) => !item.disabled),
            maxPrecedence = enabledActions.reduce((acc, item) => {
              item = item.precedence ?? 0;
              return item > acc ? item : acc;
            }, 0),
            primaryAction = enabledActions.find((item) => (item.precedence ?? 0) === maxPrecedence);
          otherActions = primaryAction
            ? otherActions.filter((item) => item.key !== primaryAction.key)
            : otherActions;
          return {
            primaryAction: primaryAction,
            otherActions: otherActions,
          };
        }
        return {
          primaryAction: undefined,
          otherActions: [],
        };
      }, [strategy, vcsResolvedState]);
    runAction = React.useCallback(
      async (action) => {
        let workspaceUri = rawWorkspaceUri?.toString() ?? "",
          vcsType =
            vcsResolvedState.status === "active" ? vcsResolvedState.state.vcsType : undefined,
          startProgress = createStartProgress(workspaceUri, action.key, action.label, vcsType),
          startTimeMs = performance.now();
        try {
          if (vcsResolvedState.status !== "active") throw Error("VCS state is not available");
          await action.run({
            agentService: agentService,
            workspaceUri: workspaceUri,
            conversationId: conversationId,
            state: vcsResolvedState.state,
            startProgress: startProgress,
            openDropIn: openDropIn,
            generateCommitMessage: startGeneration,
          });
        } catch (error) {
          undefined;
          logEvent(analyticsEvents.VCS_ACTION_FAILED, {
            durationMs: Math.round(performance.now() - startTimeMs),
            extra: {
              action_key: action.key,
              action_label: action.label,
              vcs_type: acc(vcsType),
            },
          });
          recordError(uiErrorIds.VCS_ACTION_FAILED, error);
          showNotification({
            message: error instanceof Error ? error.message : String(error),
            tag: `vcs-action-error-${action.key}`,
            title: `${action.label} Failed`,
          });
        }
      },
      [
        agentService,
        rawWorkspaceUri,
        conversationId,
        vcsResolvedState,
        createStartProgress,
        showNotification,
        openDropIn,
        logEvent,
        recordError,
        startGeneration,
      ]
    );
    var actionInProgressMessage = useSelector((state) =>
        selectVcsActionInProgress(state, rawWorkspaceUri?.toString(), conversationId)
      ),
      isLoading = useSelector((state) =>
        selectIsVcsActionInProgress(state, rawWorkspaceUri?.toString(), conversationId)
      );
    return {
      primaryAction: primaryAction,
      otherActions: otherActions,
      runAction: runAction,
      actionInProgressMessage: actionInProgressMessage,
      isLoading: isLoading,
      inConflict:
        vcsResolvedState.status === "active" ? !!vcsResolvedState.state.inConflict : false,
      conflictsCount:
        vcsResolvedState.status === "active" ? (vcsResolvedState.state.conflicts?.length ?? 0) : 0,
    };
  };
  VcsPrimaryAction = ({
    workspaceUri: workspaceUri,
    cascadeId: cascadeId,
    parentConfig: parentConfig,
  }) => {
    var {
      primaryAction: primaryAction,
      otherActions: otherActions,
      runAction: runAction,
      actionInProgressMessage: actionInProgressMessage,
      isLoading: isLoading,
      inConflict: inConflict,
      conflictsCount: conflictsCount,
    } = useVcsActions(workspaceUri, cascadeId, parentConfig);
    return inConflict ? (
      <div className="flex items-center text-warning gap-1 text-sm font-medium mr-2 select-none min-w-0 shrink overflow-hidden">
        <SymbolIcon name="warning" size={16} className="fill-current shrink-0" />
        <span className="truncate">
          {conflictsCount}
          {" Conflict"}
          {conflictsCount === 1 ? "" : "s"}
        </span>
      </div>
    ) : primaryAction ? (
      <>
        {(() =>
          React.createElement(
            "div",
            {
              "data-tooltip-id": "vcs-primary-action-tooltip",
              ["data-action-key"]: primaryAction.key,
              className: "mr-1 flex min-w-0 shrink",
            },
            <SplitActionButton
              data-testid="vcs-primary-action"
              variant="primary"
              size="sm"
              disabled={isLoading}
              side="bottom"
              align="end"
              className="max-w-full min-w-0"
              mainClassName="min-w-0 shrink"
              caretClassName="shrink-0"
              mainContent={
                <span className="truncate text-sm font-medium">
                  {actionInProgressMessage || primaryAction.label}
                </span>
              }
              onMainClick={() => runAction(primaryAction)}
              actions={otherActions.map((item) => ({
                key: item.key,
                label: item.label,
                disabled: item.disabled || isLoading,
                disabledReason: item.disabledReason,
                onSelect: () => runAction(item),
              }))}
            />
          ))()}
        {primaryAction.tooltip && (
          <CompactTooltipBaseUi id="vcs-primary-action-tooltip" place="bottom-end">
            {primaryAction.tooltip}
          </CompactTooltipBaseUi>
        )}
      </>
    ) : null;
  };
  VcsWorkspaceDropIn = ({ workspaceUri: workspaceUri, conversationId: conversationId }) => {
    var dispatch = useDispatch(),
      DropIn = useSelector((state) => selectVcsResolvedState(state, workspaceUri, conversationId)),
      workspaceState = DropIn.status === "active" ? DropIn.state : undefined;
    DropIn = useVcsUiStrategies();
    DropIn = workspaceState && DropIn.get(workspaceState.vcsType);
    var selector = useSelector(
      (state) =>
        state.vcsWorkspaceState.activeDropInRequests[
          getVcsWorkspaceKey(workspaceUri, conversationId)
        ]
    );
    DropIn = selector ? DropIn?.dropIns?.[selector.key] : undefined;
    var handleResolve = React.useCallback(
        (value) => {
          if (selector) {
            dispatch(
              vcsDropInSettled({
                requestId: selector.requestId,
                value: value,
              })
            );
          }
        },
        [selector, dispatch]
      ),
      handleDismiss = React.useCallback(() => {
        if (selector) {
          dispatch(
            vcsDropInSettled({
              requestId: selector.requestId,
              value: undefined,
            })
          );
        }
      }, [selector, dispatch]),
      context = React.useMemo(
        () => ({
          workspaceUri: workspaceUri,
          workspaceState: workspaceState,
        }),
        [workspaceUri, workspaceState]
      );
    return selector && DropIn ? (
      <DropIn.Component
        open
        input={selector.input}
        context={context}
        onResolve={handleResolve}
        onDismiss={handleDismiss}
      />
    ) : null;
  };
  VcsDropInHost = () => {
    var selector = useSelector(selectVcsSubscriptions);
    return (
      <>
        {selector.map(
          ({
            workspaceUri: workspaceUri,
            subscriptionId: subscriptionId,
            conversationId: conversationId,
          }) => (
            <VcsWorkspaceDropIn
              key={`${workspaceUri}-${subscriptionId}`}
              workspaceUri={workspaceUri}
              conversationId={conversationId}
            />
          )
        )}
      </>
    );
  };
  VcsStateWatcher = ({ workspaceUri: workspaceUri, conversationId: conversationId }) => {
    var dispatch = useDispatch(),
      { watchVersionControlState: watchVersionControlState } = useAgentServiceContext(),
      recordError = useRecordError(),
      { logEvent: logEvent } = useLogEvent(),
      vcsUiStrategies = useVcsUiStrategies(),
      ref = React.useRef(new Set()),
      ref2 = React.useRef(performance.now());
    React.useEffect(() => {
      var logResolution = (resolution, vcsType) => {
        var resolutionKey = `${resolution}:${vcsType ?? ""}`;
        if (!ref.current.has(resolutionKey)) {
          ref.current.add(resolutionKey);
          logEvent(analyticsEvents.VCS_UI_RESOLVED, {
            durationMs: Math.round(performance.now() - ref2.current),
            extra: {
              resolution: resolution,
              vcs_type: acc(vcsType),
            },
          });
        }
      };
      if (watchVersionControlState && vcsUiStrategies.size !== 0) {
        var abort = new AbortController();
        consumeStreamWithRetry({
          abort: abort,
          retryTimeoutMs: 3e3,
          createStream: (signal) =>
            watchVersionControlState(
              create(WatchVersionControlStateRequestSchema, {
                workspaceUri: workspaceUri,
                conversationId: conversationId,
              }),
              {
                signal: signal,
              }
            ),
          onMessage: (vcsState) => {
            markPerfEvent("vcs_update");
            vcsState = vcsState.state ?? create(VcsWorkspaceStateSchema, {});
            if (vcsUiStrategies && vcsUiStrategies.get(vcsState.vcsType)) {
              logResolution("active", vcsState.vcsType);
              var stagedChanges = vcsState.stagedChanges;
              let missingHashCount = 0;
              for (let stagedChange of stagedChanges) {
                if (!stagedChange.contentHash) {
                  stagedChange.contentHash = generateUuid();
                  missingHashCount++;
                }
              }
              if (missingHashCount > 0) {
                recordError(
                  uiErrorIds.VCS_STATE_INVALID,
                  Error(
                    `${missingHashCount}/${stagedChanges.length} staged changes lack contentHash`
                  )
                );
              }
              dispatch(
                vcsStateReceived({
                  workspaceUri: workspaceUri,
                  conversationId: conversationId,
                  vcsState: vcsState,
                })
              );
            } else {
              dispatch(
                vcsStateUnsupported({
                  workspaceUri: workspaceUri,
                  conversationId: conversationId,
                })
              );
              if (vcsState.vcsType !== 0) {
                logResolution("unsupported", vcsState.vcsType);
                abort.abort("unsupported-vcs-type");
              }
            }
          },
          onError: (error) => {
            if (connectErrorFrom(error).code === 12) {
              logResolution("unimplemented");
              dispatch(
                vcsStateUnsupported({
                  workspaceUri: workspaceUri,
                  conversationId: conversationId,
                })
              );
              return false;
            }
          },
        });
        return () => {
          abort.abort("unmounted");
        };
      }
      logResolution("unavailable");
      dispatch(
        vcsStateUnsupported({
          workspaceUri: workspaceUri,
          conversationId: conversationId,
        })
      );
    }, [
      workspaceUri,
      conversationId,
      watchVersionControlState,
      dispatch,
      recordError,
      logEvent,
      vcsUiStrategies,
    ]);
    return null;
  };
  VcsStateWatchers = () => {
    var selector = useSelector(selectVcsSubscriptions);
    return (
      <>
        {selector.map(
          ({
            workspaceUri: workspaceUri,
            subscriptionId: subscriptionId,
            conversationId: conversationId,
          }) => (
            <VcsStateWatcher
              key={`${workspaceUri}-${subscriptionId}`}
              workspaceUri={workspaceUri}
              conversationId={conversationId}
            />
          )
        )}
      </>
    );
  };
  VCS_TELEMETRY_FIELDS = ["failure_reason", "exit_code", "remote_kind", "transport", "push_mode"];
  REMOTE_AGENT_ERROR_INFO = {
    REMOTE_AGENT_AT_CAPACITY: {
      kind: "capacity",
      raisedAt: "wake",
      title: "Remote agents are busy",
    },
    REMOTE_AGENT_ENVIRONMENT_TIME_EXHAUSTED: {
      kind: "limit",
      raisedAt: "wake",
      title: "Daily environment time used",
    },
    REMOTE_AGENT_ENVIRONMENT_LIMIT: {
      kind: "limit",
      raisedAt: "wake",
      title: "Too many environments running",
    },
    REMOTE_AGENT_PLAN_REQUIRES_UPGRADE: {
      kind: "limit",
      raisedAt: "wake",
      title: "Plan upgrade required",
    },
    REMOTE_AGENT_ACTIVE_CONVERSATION_LIMIT: {
      kind: "limit",
      raisedAt: "send",
      title: "Daily conversation limit reached",
    },
    REMOTE_AGENT_CONVERSATION_LIMIT: {
      kind: "limit",
      raisedAt: "send",
      title: "Conversation limit reached",
    },
  };
  useTrajectoryExecutionInfo = (clientModelConfigs, b = false) => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(
      agentStateProvider,
      {
        selector: selectTrajectoryExecutionInfo,
        equalityFn: equalityFn,
      },
      clientModelConfigs,
      b
    );
  };
  useCascadeTerminationError = () => {
    var cascadeRunStatus2 = useCascadeRunStatus2(),
      stepIndex = useTotalStepsLength() ?? 0,
      errorDetails = useLastStepError(),
      terminationReason = useTerminationReason();
    return React.useMemo(() => {
      if (
        cascadeRunStatus2 === cortexPb.CascadeRunStatus.IDLE &&
        errorDetails &&
        terminationReason === cortexPb.ExecutorTerminationReason.ERROR
      )
        return {
          errorDetails: errorDetails,
          stepIndex: stepIndex,
        };
    }, [cascadeRunStatus2, errorDetails, stepIndex, terminationReason]);
  };
  getModelQuotaWarning = (
    model,
    useAICredits,
    availableCredits,
    minimumCreditAmountForUsage,
    isGoogleInternal
  ) => {
    if (!model) return null;
    var quotaInfo = model.quotaInfo;
    if (!quotaInfo || quotaInfo.remainingFraction > 0) return null;
    quotaInfo = (quotaInfo.resetTime && timestampDate(quotaInfo.resetTime))?.toUTCString();
    return !quotaInfo || new Date(quotaInfo) < new Date()
      ? null
      : formatQuotaExhaustedMessage(
          model.label,
          quotaInfo,
          useAICredits,
          availableCredits,
          minimumCreditAmountForUsage,
          isGoogleInternal
        );
  };
  formatQuotaExhaustedMessage = (
    modelLabel,
    resetTimestamp,
    useAICredits,
    availableCredits,
    minimumCreditAmountForUsage,
    isGoogleInternal
  ) => {
    if (isGoogleInternal) {
      modelLabel = modelLabel || "this model";
      return resetTimestamp &&
        ((resetTimestamp = new Date(resetTimestamp)), !Number.isNaN(resetTimestamp.getTime()))
        ? `Your quota for ${modelLabel} will reset on ${resetTimestamp.toLocaleString()}. Switch to another available model to continue.`
        : `Your quota for ${modelLabel} has been reached. Switch to another available model to continue.`;
    }
    isGoogleInternal = "";
    var hasAvailableCredits = availableCredits !== undefined;
    if (
      hasAvailableCredits &&
      useAICredits &&
      (minimumCreditAmountForUsage === undefined || availableCredits < minimumCreditAmountForUsage)
    ) {
      isGoogleInternal = `You need ${minimumCreditAmountForUsage ? "at least " + minimumCreditAmountForUsage : "more"} AI Credits to send messages. To continue using ${modelLabel || "this model"} now, purchase more AI Credits.`;
    }
    if (resetTimestamp)
      try {
        let formattedResetTime = new Date(resetTimestamp).toLocaleString();
        isGoogleInternal += ` Your plan's baseline quota will refresh on ${formattedResetTime}.`;
      } catch (error) {
        console.warn("Failed to parse quota reset timestamp", error);
      }
    if (hasAvailableCredits && !useAICredits) {
      isGoogleInternal += " To continue using this model now, enable AI Credit overages.";
    }
    return isGoogleInternal;
  };
  parseQuotaLimitMessage = (
    details,
    upgradeSubscriptionText,
    href,
    message,
    modelName,
    modelLabel,
    useAICredits,
    handleClick,
    isGoogleInternal,
    availableCredits,
    minimumCreditAmountForUsage
  ) => {
    a: {
      if (details)
        try {
          var parsedDetails = JSON.parse(details);
          for (let detail of parsedDetails?.error?.details || [])
            if (detail?.metadata) {
              var quotaMetadata = {
                reason: detail.reason,
                model: detail.metadata.model,
                quotaResetDelay: detail.metadata.quotaResetDelay,
                quotaResetUTCTimestamp: detail.metadata.quotaResetTimeStamp,
              };
              break a;
            }
        } catch (error) {
          console.warn("Failed to parse quota metadata", error);
        }
      quotaMetadata = undefined;
    }
    details = quotaMetadata;
    if (!details) return null;
    if (details.reason === "RATE_LIMIT_EXCEEDED")
      return {
        message: "Too many requests, please try again in a bit!",
        quotaBucketType: 0,
        resetTimestamp: details?.quotaResetUTCTimestamp,
        modelName: details?.model,
        quotaRefilled: false,
      };
    if (details.reason === "QUOTA_EXHAUSTED") {
      quotaMetadata = details?.quotaResetUTCTimestamp;
      parsedDetails = availableCredits !== undefined;
      modelName = formatQuotaExhaustedMessage(
        details?.model === modelName && modelLabel ? modelLabel : undefined,
        quotaMetadata,
        useAICredits,
        availableCredits,
        minimumCreditAmountForUsage,
        isGoogleInternal
      );
      if (isGoogleInternal || parsedDetails) message = <span>{modelName}</span>;
      else {
        upgradeSubscriptionText = `${modelName} ${upgradeSubscriptionText}`;
        href = setUrlSearchParam(href, "utm_campaign", "ARGON_LIMIT_REACHED");
        message = (
          <>
            <span>
              {upgradeSubscriptionText}
              {href && (
                <>
                  {" "}
                  <a
                    href={href}
                    onClick={handleClick}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline opacity-70 transition-opacity hover:opacity-100 cursor-pointer underline-offset-2"
                  >
                    {message || "See plans"}
                  </a>
                  .
                </>
              )}
            </span>
          </>
        );
      }
      return {
        message: message,
        quotaBucketType: 1,
        resetTimestamp: details?.quotaResetUTCTimestamp,
        modelName: details?.model,
        quotaRefilled: quotaMetadata ? new Date(quotaMetadata) < new Date() : true,
      };
    }
    console.warn("Unknown quota limit error reason", details.reason);
    return null;
  };
  getModelQuotaError = (
    model,
    useAICredits,
    availableCredits,
    minimumCreditAmountForUsage,
    message
  ) =>
    (message = getModelQuotaWarning(
      model,
      useAICredits,
      availableCredits,
      minimumCreditAmountForUsage,
      message
    ))
      ? useAICredits &&
        availableCredits !== undefined &&
        minimumCreditAmountForUsage !== undefined &&
        availableCredits >= minimumCreditAmountForUsage
        ? {
            code: undefined,
          }
        : {
            message: message,
            code:
              useAICredits &&
              model?.quotaInfo?.remainingFraction === 0 &&
              availableCredits !== undefined &&
              minimumCreditAmountForUsage !== undefined &&
              availableCredits < minimumCreditAmountForUsage
                ? "LOW_CREDITS"
                : "MODEL_QUOTA_LIMIT_EXCEEDED",
          }
      : {
          code: undefined,
        };
  RETRYABLE_RPC_ERROR_CODES = [8, 13, 4, 14];
  classifyCortexError = (params) => {
    var errorDetails = params.errorDetails,
      quotaLimitMessage = params.userStatus,
      upgradeSubscriptionUri = params.upgradeSubscriptionUri,
      modelName = params.modelName,
      modelLabel = params.modelLabel,
      useAICredits = params.useAICredits,
      availableCredits = params.availableCredits,
      minimumCreditAmountForUsage = params.minimumCreditAmountForUsage,
      isGoogleInternal = params.isGoogleInternal,
      isGcpTos = params.isGcpTos;
    params = params.onUpgradeClick;
    try {
      var customMessage = JSON.parse(errorDetails.details);
    } catch {
      customMessage = undefined;
    }
    if (!isGcpTos && errorDetails.errorCode === 429) {
      if (
        (quotaLimitMessage = parseQuotaLimitMessage(
          errorDetails.details,
          quotaLimitMessage?.userTier?.upgradeSubscriptionText || "",
          upgradeSubscriptionUri,
          quotaLimitMessage?.userTier?.upgradeButtonText,
          modelName,
          modelLabel,
          useAICredits,
          params,
          isGoogleInternal,
          availableCredits,
          minimumCreditAmountForUsage
        )) &&
        quotaLimitMessage.quotaBucketType === 1 &&
        !quotaLimitMessage.quotaRefilled &&
        quotaLimitMessage.resetTimestamp
      )
        return {
          kind: "longTermQuotaExceeded",
          quotaLimitMessage: quotaLimitMessage,
        };
      if (isInsufficientCreditsError(customMessage))
        return {
          kind: "insufficientCredits",
          parsedDetails: customMessage,
        };
    }
    if (errorDetails.errorCode === 403) {
      if ((quotaLimitMessage = getRpcValidationUrl(customMessage)))
        return {
          kind: "verificationRequired",
          validationUrl: quotaLimitMessage,
        };
      if ((quotaLimitMessage = getRpcAppealErrorInfo(customMessage)))
        return {
          kind: "tosViolation",
          tosErrorInfo: quotaLimitMessage,
        };
    }
    if (errorDetails.errorCode === 16 || errorDetails.errorCode === 401)
      return {
        kind: "unauthenticated",
      };
    customMessage = extractRpcUiMessage(customMessage);
    return errorDetails.errorCode && RETRYABLE_RPC_ERROR_CODES.includes(errorDetails.errorCode)
      ? {
          kind: "retryable",
          customMessage: customMessage,
        }
      : {
          kind: "generic",
          customMessage: customMessage,
        };
  };
  buildCortexErrorNotice = (classifiedError, options) => {
    var id = options.notificationId,
      icon = options.notificationIcon,
      trajectoryId = options.trajectoryId,
      errorDetails = options.errorDetails,
      troubleshootingLink = options.troubleshootingLink,
      isGoogleInternal = options.isGoogleInternal,
      upgradeSubscriptionUri = options.upgradeSubscriptionUri,
      plansComparisonUri = options.plansComparisonUri,
      userStatus = options.userStatus,
      stepHandler = options.stepHandler,
      selectedModel = options.selectedModel,
      openUrlInSystemBrowser = options.openUrlInSystemBrowser,
      sendMessage = options.sendMessage,
      cascadeId = options.cascadeId,
      onReauthenticate = options.onReauthenticate,
      selectAnotherModel = options.selectAnotherModel;
    options = options.splitInternalLinks;
    var createCopyDebugAction = () => ({
        label: "Copy debug info",
        onClick: () => {
          copyTextToClipboard(
            `Trajectory ID: ${trajectoryId}\nError: ${errorDetails.fullError || errorDetails.shortError}`
          );
        },
        shouldShowCopiedFeedback: true,
      }),
      createRetryAction = (label) => ({
        label: label,
        onClick: () => {
          sendMessage({
            type: 7,
            cascadeId: cascadeId,
          });
        },
      });
    switch (classifiedError.kind) {
      case "longTermQuotaExceeded":
        id = classifiedError.quotaLimitMessage;
        return buildQuotaExceededNotice({
          notificationId: getQuotaExceededNoticeId(id.modelName || "model", id.resetTimestamp),
          icon: icon,
          message: id.message,
          useAICredits: stepHandler?.useAICredits ?? false,
          availableCredits: stepHandler?.availableCredits,
          minimumCreditAmountForUsage: stepHandler?.minimumCreditAmountForUsage ?? 50,
          purchaseCreditsUrl:
            "https://antigravity.google/g1-credits?utm_source=antigravity&utm_medium=web",
          upgradeSubscriptionUri: upgradeSubscriptionUri,
          plansComparisonUri: plansComparisonUri,
          upgradeButtonText: userStatus?.userTier?.upgradeButtonText,
          utmCampaign: "ARGON_LIMIT_REACHED_BANNER",
          email: userStatus?.email,
          isGoogleInternal: isGoogleInternal,
          openUrlInSystemBrowser: openUrlInSystemBrowser,
          logEvent: (eventName, eventData) => stepHandler?.logEvent(eventName, eventData),
          openSetting: (setting) => stepHandler?.openSetting(setting) ?? Promise.resolve(),
          selectAnotherModel: selectAnotherModel,
        });
      case "insufficientCredits":
        isGoogleInternal = getModelQuotaWarning(
          selectedModel,
          true,
          0,
          stepHandler?.minimumCreditAmountForUsage ?? 50
        );
        return buildInsufficientCreditsNotice({
          notificationId: `${id}-insufficient-credits`,
          icon: icon,
          message: isGoogleInternal ?? "Your AI credits balance is too low to continue.",
          purchaseUrl:
            "https://antigravity.google/g1-credits?utm_source=antigravity&utm_medium=web",
          upgradeUri: plansComparisonUri,
          openUrlInSystemBrowser: openUrlInSystemBrowser,
          logEvent: (eventName, eventData) => stepHandler?.logEvent(eventName, eventData),
          email: userStatus?.email,
        });
      case "verificationRequired":
        let validationUrl = classifiedError.validationUrl;
        return {
          id: id,
          icon: icon,
          title: "Verification required",
          message: (
            <span>
              {"Please verify your account to continue using"}{" "}
              {isGoogleInternal ? "Jetski" : "Antigravity"}.
              {troubleshootingLink && (
                <>
                  {" "}
                  <a
                    href={troubleshootingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline opacity-70 transition-opacity hover:opacity-100 cursor-pointer underline-offset-2"
                  >
                    Learn more
                  </a>
                </>
              )}
            </span>
          ),
          primaryAction: {
            label: "Complete verification",
            onClick: () => {
              openUrlInSystemBrowser(validationUrl);
            },
          },
        };
      case "tosViolation":
        let tosErrorInfo = classifiedError.tosErrorInfo;
        return {
          id: id,
          icon: icon,
          title: "Action required",
          message: renderLinkedMessage(tosErrorInfo.message, options),
          primaryAction: {
            label: tosErrorInfo.appealLinkText,
            onClick: () => {
              openUrlInSystemBrowser(tosErrorInfo.appealUrl);
            },
          },
        };
      case "unauthenticated":
        return {
          id: id,
          icon: icon,
          title: "Authentication expired",
          message: "Your session has expired. Please log back in to continue.",
          primaryAction: onReauthenticate
            ? {
                label: "Log back in",
                onClick: onReauthenticate,
              }
            : createRetryAction("Retry"),
          secondaryAction: createCopyDebugAction(),
        };
      case "retryable":
        return {
          id: id,
          icon: icon,
          title: "Agent terminated due to error",
          message: classifiedError.customMessage
            ? renderLinkedMessage(classifiedError.customMessage, options)
            : "This error is likely temporary. You can prompt the model to try again after some time.",
          primaryAction: createRetryAction("Try again"),
          secondaryAction: createCopyDebugAction(),
        };
      case "generic":
        return {
          id: id,
          icon: icon,
          title: "Agent terminated due to error",
          message: classifiedError.customMessage ? (
            renderLinkedMessage(classifiedError.customMessage, options)
          ) : (
            <>
              You can prompt the model to try again or start a new conversation if the error
              persists.
              {troubleshootingLink && (
                <span>
                  {" "}
                  {"See our"}{" "}
                  <a
                    href={troubleshootingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline opacity-70 transition-opacity hover:opacity-100 cursor-pointer underline-offset-2"
                  >
                    troubleshooting guide
                  </a>{" "}
                  {"for more help."}
                </span>
              )}
            </>
          ),
          primaryAction: createRetryAction("Retry"),
          secondaryAction: createCopyDebugAction(),
        };
    }
  };
  useCortexErrorNotice = () => {
    var cortexStepHandler = useCortexStepHandler(),
      authService = useToolkitServicesContext().core.authService,
      { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      sendMessage = cortexStepHandler.sendMessage,
      cascadeId = useAgentConversationId(),
      trajectoryId = useTrajectoryId2(),
      terminationError = useCascadeTerminationError(),
      errorDetails = terminationError?.errorDetails;
    terminationError = terminationError?.stepIndex;
    var troubleshooting = cortexStepHandler.customLinks?.troubleshooting,
      splitInternalLinks = useFeatureManager(),
      disableTosInboxCard = splitInternalLinks.get("disableTOSInboxCard") || false;
    splitInternalLinks =
      splitInternalLinks.get("conversationView")?.markdownTextToLink ??
      splitInternalLinks.get("markdownTextToLinkFeature");
    var userStatus = useBuildBindings()?.googleInternalLinks?.splitLinks;
    splitInternalLinks = splitInternalLinks ? userStatus : undefined;
    userStatus = cortexStepHandler.userStatus;
    var isGoogleInternal = cortexStepHandler.isGoogleInternal ?? false,
      isGcpTos = !!cortexStepHandler.authState?.context.isGcpTos,
      { modelLabel: modelLabel, modelName: modelName } = useTrajectoryExecutionInfo(
        userStatus?.cascadeModelConfigData?.clientModelConfigs
      ),
      upgradeSubscriptionUri =
        (userStatus?.userTier
          ? userStatus.userTier.upgradeSubscriptionUri
          : cortexStepHandler.customLinks?.pricing) ?? "",
      plansComparisonUri =
        userStatus?.userTier?.upgradeSubscriptionUri ??
        cortexStepHandler.customLinks?.pricing ??
        "",
      classifiedError = errorDetails
        ? classifyCortexError({
            errorDetails: errorDetails,
            userStatus: userStatus,
            upgradeSubscriptionUri: upgradeSubscriptionUri,
            modelName: modelName,
            modelLabel: modelLabel,
            useAICredits: cortexStepHandler?.stepHandler?.useAICredits,
            availableCredits: cortexStepHandler?.stepHandler?.availableCredits,
            minimumCreditAmountForUsage:
              cortexStepHandler?.stepHandler?.minimumCreditAmountForUsage ?? 50,
            isGoogleInternal: isGoogleInternal,
            isGcpTos: isGcpTos,
            onUpgradeClick: () => {
              cortexStepHandler?.stepHandler?.logEvent("upgrade_subscription_clicked", {
                extra: {
                  upgrade_subscription_uri: upgradeSubscriptionUri,
                },
              });
            },
          })
        : undefined;
    React.useEffect(() => {
      if (classifiedError?.kind === "tosViolation") {
        authService?.checkCurrentAuthStatus?.();
      }
    }, [classifiedError?.kind, authService]);
    if (
      errorDetails &&
      terminationError !== undefined &&
      classifiedError &&
      (classifiedError.kind !== "tosViolation" || !disableTosInboxCard)
    )
      return buildCortexErrorNotice(classifiedError, {
        notificationId: `cortex_error-${trajectoryId}-${terminationError}`,
        notificationIcon: "chat_error",
        trajectoryId: trajectoryId,
        errorDetails: errorDetails,
        troubleshootingLink: troubleshooting,
        isGoogleInternal: isGoogleInternal,
        upgradeSubscriptionUri: upgradeSubscriptionUri,
        plansComparisonUri: plansComparisonUri,
        userStatus: userStatus,
        stepHandler: cortexStepHandler.stepHandler,
        selectedModel: cortexStepHandler.cascadeContext.state.selectedModel,
        openUrlInSystemBrowser: openUrlInSystemBrowser,
        sendMessage: sendMessage,
        cascadeId: cascadeId,
        onReauthenticate: authService
          ? () => {
              (async () => {
                await authService.logout();
                await authService.showLoginFlow();
              })();
            }
          : undefined,
        selectAnotherModel: () => {
          cortexStepHandler.cascadeContext.layout.setIsModelSelectorOpen(true);
        },
        splitInternalLinks: splitInternalLinks,
      });
  };
  buildInsufficientCreditsNotice = (options) => {
    var notificationId = options.notificationId,
      icon = options.icon,
      message = options.message,
      purchaseUrl = options.purchaseUrl,
      upgradeUri = options.upgradeUri,
      openUrlInSystemBrowser = options.openUrlInSystemBrowser,
      logEvent = options.logEvent;
    options = options.email;
    var purchase_credits_url = setUrlSearchParam(
      "https://antigravity.google/g1-credits?utm_source=antigravity&utm_medium=web",
      "utm_campaign",
      "argon_insufficient_credits_add_credits"
    );
    if (options) {
      purchase_credits_url = setUrlSearchParam(purchaseUrl, "email", options);
    }
    return {
      id: notificationId,
      icon: icon,
      title: "Insufficient AI Credits",
      message: message,
      primaryAction: {
        label: "Purchase Credits",
        onClick: () => {
          openUrlInSystemBrowser(purchase_credits_url);
          logEvent("purchase_credits_clicked", {
            extra: {
              purchase_credits_url: purchase_credits_url,
            },
          });
        },
      },
      secondaryAction: {
        label: "See Plans",
        onClick: () => {
          openUrlInSystemBrowser(upgradeUri);
          logEvent("upgrade_subscription_clicked", {
            extra: {
              upgrade_subscription_uri: upgradeUri,
            },
          });
        },
        shouldShowCopiedFeedback: false,
      },
    };
  };
  getQuotaExceededNoticeId = (modelName, resetTimestamp) =>
    `quota_exceeded-${modelName}${resetTimestamp ? "-" + resetTimestamp : ""}`;
  buildQuotaExceededNotice = (upgradeUri) => {
    var id = upgradeUri.notificationId,
      icon = upgradeUri.icon,
      message = upgradeUri.message,
      useAICredits = upgradeUri.useAICredits,
      availableCredits = upgradeUri.availableCredits,
      minimumCreditAmountForUsage = upgradeUri.minimumCreditAmountForUsage,
      purchaseUrl = upgradeUri.purchaseCreditsUrl,
      upgradeSubscriptionUri = upgradeUri.upgradeSubscriptionUri,
      plansComparisonUri = upgradeUri.plansComparisonUri,
      upgradeButtonText = upgradeUri.upgradeButtonText,
      utmCampaign = upgradeUri.utmCampaign,
      email = upgradeUri.email,
      openUrlInSystemBrowser = upgradeUri.openUrlInSystemBrowser,
      logEvent = upgradeUri.logEvent,
      openSetting = upgradeUri.openSetting,
      onClick = upgradeUri.selectAnotherModel;
    if (upgradeUri.isGoogleInternal)
      return {
        id: id,
        icon: icon,
        title: "Model quota reached",
        message: message,
        primaryAction: {
          label: "Select another model",
          onClick: onClick,
        },
      };
    if (availableCredits === undefined) {
      let upgrade_subscription_uri = upgradeSubscriptionUri
        ? utmCampaign
          ? setUrlSearchParam(upgradeSubscriptionUri, "utm_campaign", utmCampaign)
          : upgradeSubscriptionUri
        : "";
      return {
        id: id,
        icon: icon,
        title: "Model quota reached",
        message: message,
        secondaryAction: {
          label: "Select another model",
          onClick: onClick,
        },
        primaryAction: upgrade_subscription_uri
          ? {
              label: upgradeButtonText || "Upgrade",
              onClick: () => {
                openUrlInSystemBrowser(upgrade_subscription_uri);
                logEvent("upgrade_subscription_clicked", {
                  extra: {
                    upgrade_subscription_uri: upgrade_subscription_uri,
                  },
                });
              },
            }
          : undefined,
      };
    }
    upgradeUri = utmCampaign
      ? setUrlSearchParam(plansComparisonUri, "utm_campaign", utmCampaign)
      : plansComparisonUri;
    purchaseUrl = email ? setUrlSearchParam(purchaseUrl, "email", email) : purchaseUrl;
    return useAICredits
      ? availableCredits >= minimumCreditAmountForUsage
        ? undefined
        : buildInsufficientCreditsNotice({
            notificationId: id,
            icon: icon,
            message: message,
            purchaseUrl: purchaseUrl,
            upgradeUri: upgradeUri,
            openUrlInSystemBrowser: openUrlInSystemBrowser,
            logEvent: logEvent,
          })
      : {
          id: id,
          icon: icon,
          title: "Baseline model quota reached",
          message: message,
          primaryAction: {
            label: "Enable Overages",
            onClick: () => {
              openSetting({
                settingId: "useAICredits",
              });
              logEvent("enable_overages_clicked");
            },
          },
          secondaryAction: {
            label: "See Plans",
            onClick: () => {
              openUrlInSystemBrowser(plansComparisonUri);
              logEvent("upgrade_subscription_clicked", {
                extra: {
                  upgrade_subscription_uri: plansComparisonUri,
                },
              });
            },
            shouldShowCopiedFeedback: false,
          },
        };
  };
  useModelQuotaErrorNotice = () => {
    var {
        cascadeContext: {
          state: { selectedModel: selectedModel },
          layout: { setIsModelSelectorOpen: setIsModelSelectorOpen },
        },
        stepHandler: stepHandler,
        userStatus: userStatus,
        customLinks: customLinks,
        isGoogleInternal = false,
      } = useCortexStepHandler(),
      useAICredits = stepHandler?.useAICredits ?? false,
      availableCredits = stepHandler?.availableCredits,
      { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      upgradeSubscriptionUri2 =
        (userStatus?.userTier
          ? userStatus.userTier.upgradeSubscriptionUri
          : customLinks?.pricing) ?? "",
      upgradeSubscriptionUri =
        userStatus?.userTier?.upgradeSubscriptionUri ?? customLinks?.pricing ?? "";
    if (selectedModel) {
      var modelQuotaError = getModelQuotaError(
        selectedModel,
        useAICredits,
        availableCredits,
        stepHandler?.minimumCreditAmountForUsage ?? 50,
        isGoogleInternal
      );
      if (modelQuotaError && modelQuotaError.code && modelQuotaError.message)
        return buildQuotaExceededNotice({
          notificationId: getQuotaExceededNoticeId(
            selectedModel.label,
            (
              selectedModel.quotaInfo?.resetTime && timestampDate(selectedModel.quotaInfo.resetTime)
            )?.toUTCString()
          ),
          icon: "chat_error",
          message: modelQuotaError.message,
          useAICredits: useAICredits,
          availableCredits: availableCredits,
          minimumCreditAmountForUsage: stepHandler?.minimumCreditAmountForUsage ?? 50,
          purchaseCreditsUrl:
            "https://antigravity.google/g1-credits?utm_source=antigravity&utm_medium=web",
          utmCampaign: "argon_insufficient_credits_add_credits",
          upgradeSubscriptionUri: upgradeSubscriptionUri2,
          plansComparisonUri: upgradeSubscriptionUri,
          upgradeButtonText: userStatus?.userTier?.upgradeButtonText,
          email: userStatus?.email,
          isGoogleInternal: isGoogleInternal,
          openUrlInSystemBrowser: openUrlInSystemBrowser,
          logEvent: (eventName, eventData) => stepHandler?.logEvent(eventName, eventData),
          openSetting: (setting) => stepHandler?.openSetting(setting) ?? Promise.resolve(),
          selectAnotherModel: () => {
            setIsModelSelectorOpen(true);
          },
        });
    }
  };
  useNoSelectedModelNotice = () => {
    var {
        cascadeContext: {
          state: { selectedModel: selectedModel },
          layout: { setIsModelSelectorOpen: setIsModelSelectorOpen },
        },
        authState: authState,
        userStatus: userStatus,
      } = useCortexStepHandler(),
      message = authState?.state,
      cascadeModelConfigData = userStatus?.cascadeModelConfigData,
      clientModelConfigs = cascadeModelConfigData?.clientModelConfigs || [],
      hasModelConfigData = !!cascadeModelConfigData,
      [showNoModelsError, setShowNoModelsError] = React.useState(false);
    React.useEffect(() => {
      if (clientModelConfigs.length > 0 || !hasModelConfigData) setShowNoModelsError(false);
      else {
        var timeoutId = setTimeout(() => {
          setShowNoModelsError(true);
        }, 1e3);
        return () => clearTimeout(timeoutId);
      }
    }, [clientModelConfigs.length, hasModelConfigData]);
    if (!selectedModel && message === "signedIn")
      return (message = cascadeModelConfigData?.errorMessage)
        ? {
            id: "model-config-error",
            icon: "chat_error",
            title: "Error Loading Models",
            message: message,
          }
        : clientModelConfigs.length === 0
          ? showNoModelsError
            ? {
                id: "no-models-available-error",
                icon: "chat_error",
                title: "No Models Available",
                message:
                  "No models are available for your current project or account. Please check your project settings and IAM permissions.",
              }
            : undefined
          : {
              id: "no-model-error",
              icon: "chat_error",
              title: "Select Model to Send Message",
              message: "Select a model using the model selector in the input box",
              primaryAction: {
                label: "Select Model",
                onClick: () => {
                  setIsModelSelectorOpen(true);
                },
              },
            };
  };
  useInputBoxNotification = () => {
    var remoteCapacityErrorNotice = useRemoteCapacityErrorNotice(),
      cortexErrorNotice = useCortexErrorNotice(),
      modelQuotaErrorNotice = useModelQuotaErrorNotice(),
      noSelectedModelNotice = useNoSelectedModelNotice();
    return (
      remoteCapacityErrorNotice ||
      cortexErrorNotice ||
      modelQuotaErrorNotice ||
      noSelectedModelNotice
    );
  };
  EMPTY_WORKSPACE_SCOPE = {
    workspaceUri: undefined,
    terminalAvailable: false,
  };
  TerminalSurfaceContext = React.createContext({
    surface: "none",
    useWorkspaceScope: () => EMPTY_WORKSPACE_SCOPE,
  });
  useConversationProjectId = (conversationId) =>
    useSelector(
      React.useCallback(
        (state) =>
          conversationId ? selectConversationProjectMap(state).get(conversationId) : undefined,
        [conversationId]
      )
    );
  useConversationProjectLabel = (conversationId) => {
    conversationId = useConversationProjectId(conversationId);
    return useSidebarProjectLabel(conversationId);
  };
  selectedEnvironment = {
    type: "sot",
  };
  COPY_ENVIRONMENT = {
    type: "copy",
  };
  CLOUD_ENVIRONMENT = {
    type: "cloud",
  };
  DEFAULT_PROJECT_ENVIRONMENT = {
    selectedEnvironment: selectedEnvironment,
    isSotAllowed: true,
    showWorktree: false,
    selectedWorkspaceUri: undefined,
  };
  useCurrentWorkspaceUri = (...args) => {
    var projectWorkspaceUri = useCurrentProjectId();
    projectWorkspaceUri = useProjectWorkspaceUri(projectWorkspaceUri);
    var activeCascadeId = useActiveCascadeId();
    return (
      useConversationWorkspaceUri(args.length > 0 ? args[0] : activeCascadeId) ||
      projectWorkspaceUri
    );
  };
  selectTrajectoryWorkspaceUris = (trajectorySummaries, trajectoryId) => {
    if (trajectoryId && (trajectorySummaries = trajectorySummaries.summaries[trajectoryId]))
      return getTrajectoryWorkspaceUris(trajectorySummaries).map((item) => toFileUri(item));
  };
  useWorkspaceFolderUris = (trajectoryId, project) => {
    var { selectedEnvironment: selectedEnvironment } = useSelectedProjectEnvironment({
        project: project,
      }),
      projectWorkspaceUri = useProjectWorkspaceUri(useCurrentProjectId()),
      selector = useSelector(
        (state) =>
          selectTrajectoryWorkspaceUris(
            state.trajectorySummaries ?? initialTrajectorySummariesState,
            trajectoryId
          ),
        equalityFn
      );
    return React.useMemo(() => {
      if (trajectoryId && selector) return selector;
      if (project) {
        var hasGoogle3Resource = project.project?.projectResources?.resources?.some(
          (resource) => resource.type?.case === "google3"
        );
        if (selectedEnvironment?.type === "environment") {
          hasGoogle3Resource =
            project.project?.environments?.environments?.find(
              (environment) => environment.id === selectedEnvironment.id
            )?.resources?.resources ?? [];
          return getNormalizedFolderUris(hasGoogle3Resource);
        }
        if (selectedEnvironment?.type === "jj_worktree") return [selectedEnvironment.worktreeUri];
        let normalizedFolderUris = getNormalizedFolderUris(
          project.project?.projectResources?.resources ?? []
        );
        return hasGoogle3Resource
          ? ["file:///google/src/files/head/depot/", ...normalizedFolderUris]
          : normalizedFolderUris;
      }
      return projectWorkspaceUri ? [toFileUri(projectWorkspaceUri)] : [];
    }, [trajectoryId, project, selectedEnvironment, projectWorkspaceUri, selector]);
  };
  EMPTY_WORKSPACE_SCOPE2 = {
    workspaceUri: undefined,
    terminalAvailable: false,
  };
  TrajectoryMigrationModal = () => {
    var trajectoryMigrationFeature = useFeatureManager().get("trajectoryMigrationFeature"),
      observableState = useObservableState(trajectoryMigrationFeature?.statusProvider),
      isOnboardingComplete = useIsOnboardingComplete();
    return (
      <Modal
        isOpen={observableState === 1 && isOnboardingComplete}
        onClose={() => trajectoryMigrationFeature?.dismissMigrationModal?.()}
        className="!max-w-md w-full"
      >
        <div className="p-2">
          <p className="text-foreground">Creating projects for your conversations</p>
          <p className="text-muted-foreground mt-2">This may take a few minutes</p>
          <div className="mt-4 flex justify-center">
            <LoadingSpinner size={32} />
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              size="md"
              variant="outline"
              onClick={() => trajectoryMigrationFeature?.dismissMigrationModal?.()}
            >
              Dismiss
            </Button>
          </div>
        </div>
      </Modal>
    );
  };
  FileThemeIcon = ({ uri: uri, size = 16, isDirectory: isDirectory }) => {
    uri = useFileIconUri(uri, isDirectory);
    return (
      <img
        src={uri ?? undefined}
        alt=""
        width={size}
        height={size}
        draggable={false}
        style={{
          minWidth: size,
          minHeight: size,
        }}
      />
    );
  };
  useArtifactPickerItems = () => {
    var agentStateProvider = useActiveCascadeId();
    agentStateProvider = useAgentStateProvider(agentStateProvider);
    var observableSelector = useObservableSelector(agentStateProvider, artifactSnapshotsSelector),
      currentWorkspaceUri = useCurrentWorkspaceUri();
    return React.useMemo(
      () =>
        observableSelector
          ? observableSelector
              .map((name) => {
                try {
                  var artifactRef2 = createArtifactRef2(
                    name.artifactAbsoluteUri,
                    currentWorkspaceUri
                  );
                } catch {
                  console.error("Failed to get ARI for artifact:", name.artifactAbsoluteUri);
                  return;
                }
                name = getArtifactIconName(parseUri(artifactRef2.sourceUri));
                return {
                  type: "basic",
                  item: {
                    id: artifactRef2.sourceUri,
                    label: artifactRef2.displayName,
                    icon: (
                      <SymbolOrTerminalIcon
                        name={name}
                        size={16}
                        className="opacity-70 mx-0.5 shrink-0"
                      />
                    ),
                  },
                };
              })
              .filter((item) => item !== undefined)
          : [],
      [observableSelector, currentWorkspaceUri]
    );
  };
  EMPTY_SINGLETON_ARRAY = [];
  useSingletonOrEmptyArray = (item) =>
    React.useMemo(() => (item ? [item] : EMPTY_SINGLETON_ARRAY), [item]);
  useRecentFilePickerItems = () => {
    var currentWorkspaceUri = useCurrentWorkspaceUri(),
      singletonOrEmptyArray = useSingletonOrEmptyArray(currentWorkspaceUri),
      cascadeId = useActiveCascadeId(),
      projectId = useCurrentProjectId(),
      panelScope = React.useMemo(() => {
        if (cascadeId && projectId)
          return createPanelScope({
            cascadeId: cascadeId,
            projectId: projectId,
          });
      }, [cascadeId, projectId]),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      selector = useSelector((state) =>
        isAuxPaneRedesignEnabled
          ? selectSidePanelV2FileUris(state, panelScope)
          : selectSidePanelFileUris(state, panelScope)
      ),
      agentStateProvider = useAgentStateProvider(cascadeId),
      observableSelector = useObservableSelector(
        agentStateProvider,
        fileDiffUrisSelector,
        currentWorkspaceUri ? currentWorkspaceUri : undefined
      );
    return React.useMemo(() => {
      var set = new Set();
      for (let fileUri of selector) set.add(fileUri);
      for (let fileUri of observableSelector) set.add(fileUri);
      return Array.from(set).map((id) => {
        var label = parseUri2(id),
          path =
            singletonOrEmptyArray.length === 1
              ? (relativePath(parseUri2(singletonOrEmptyArray[0]), label) ?? label.path)
              : label.path;
        label = basename2(label);
        return {
          type: "basic",
          item: {
            id: id,
            label: label,
            icon: <FileThemeIcon uri={id} size={20} isDirectory={null} />,
            description: pathDirname2(path),
            descriptionOrientation: "horizontal",
            path: path,
          },
        };
      });
    }, [selector, observableSelector, singletonOrEmptyArray]);
  };
  useWorkspaceFileSearch = () => {
    var { searchFiles: searchFiles } = useAgentServiceContext(),
      getActiveCascadeId = useGetActiveCascadeId();
    return React.useCallback(
      (c, d, f) => searchWorkspaceFiles(c, d, f, searchFiles, getActiveCascadeId()),
      [searchFiles, getActiveCascadeId]
    );
  };
  useBrowserLinkTarget = (cascadeId) => {
    var {
        isBrowserPaneAvailable: rawIsBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
        getBrowserPaneForCascadeId: getBrowserPaneForCascadeId,
        browserPane: browserPane,
      } = useBrowserPane2(cascadeId),
      canOpenUrlInPreview2 = useFeatureManager(),
      hostBrowserPane = canOpenUrlInPreview2.get("browserAuxPane"),
      critiquePreview = canOpenUrlInPreview2.get("critiquePreview") ?? false;
    canOpenUrlInPreview2 = useBuildBindings();
    var isCritiqueUrl = canOpenUrlInPreview2?.critique?.isCritiqueUrl,
      isCorpPreviewUrl = canOpenUrlInPreview2?.corpHost?.isCorpPreviewUrl,
      rawDefaultLinkOpenTarget = usePrefValue("defaultLinkOpenTarget"),
      {
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        defaultLinkOpenTarget: defaultLinkOpenTarget,
        canOpenUrlInPreview: canOpenUrlInPreview,
        resolveLinkOpenTarget: resolveLinkOpenTarget,
      } = React.useMemo(
        () =>
          resolveLinkOpenPolicy({
            rawIsBrowserPaneAvailable: rawIsBrowserPaneAvailable,
            browserPane: browserPane,
            hostBrowserPane: hostBrowserPane,
            critiquePreview: critiquePreview,
            isCritiqueUrl: isCritiqueUrl,
            isCorpPreviewUrl: isCorpPreviewUrl,
            rawDefaultLinkOpenTarget: rawDefaultLinkOpenTarget,
          }),
        [
          rawIsBrowserPaneAvailable,
          browserPane,
          hostBrowserPane,
          critiquePreview,
          isCritiqueUrl,
          isCorpPreviewUrl,
          rawDefaultLinkOpenTarget,
        ]
      );
    canOpenUrlInPreview2 = React.useCallback(
      (url, scope) => {
        scope = scope?.kind === "cascadeId" ? scope.cascadeId : undefined;
        if (scope === undefined || scope === cascadeId || !getBrowserPaneForCascadeId)
          return canOpenUrlInPreview(url);
        scope = getBrowserPaneForCascadeId(scope);
        return resolveLinkOpenPolicy({
          rawIsBrowserPaneAvailable: scope.isBrowserPaneAvailable,
          browserPane: scope.browserPane,
          hostBrowserPane: hostBrowserPane,
          critiquePreview: critiquePreview,
          isCritiqueUrl: isCritiqueUrl,
          isCorpPreviewUrl: isCorpPreviewUrl,
          rawDefaultLinkOpenTarget: rawDefaultLinkOpenTarget,
        }).canOpenUrlInPreview(url);
      },
      [
        canOpenUrlInPreview,
        cascadeId,
        critiquePreview,
        getBrowserPaneForCascadeId,
        hostBrowserPane,
        isCorpPreviewUrl,
        isCritiqueUrl,
        rawDefaultLinkOpenTarget,
      ]
    );
    return {
      defaultLinkOpenTarget: defaultLinkOpenTarget,
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      browserPane: browserPane,
      critiquePreview: critiquePreview,
      openUrlInBrowserPane: openUrlInBrowserPane,
      canOpenUrlInPreview: canOpenUrlInPreview2,
      resolveLinkOpenTarget: resolveLinkOpenTarget,
    };
  };
  useLocalBrainDirPath = () => {
    var homeDirUri = React.useContext(HomeDirContext).homeDirUri,
      appDataDirPathSegments = React.useContext(
        AgentWindowConfigurationContext
      )?.appDataDirPathSegments;
    return React.useMemo(() => {
      if (homeDirUri && appDataDirPathSegments) {
        var uri = parseUri(homeDirUri.toString());
        return UriUtils.joinPath(uri, ...appDataDirPathSegments, ...BRAIN_DIR_PATH_SEGMENTS).path;
      }
    }, [homeDirUri, appDataDirPathSegments]);
  };
  useArtifactsDir = (cascadeId) => {
    var localBrainDirPath = useLocalBrainDirPath(),
      conversationLocation = useConversationLocation(cascadeId),
      getAgentState = useGetAgentState();
    return resolveArtifactsDir(
      cascadeId,
      conversationLocation === "remote",
      localBrainDirPath,
      getAgentState(cascadeId)?.artifactSnapshots
    );
  };
  VSCODE_REMOTE_URI_REGEX = /^vscode-remote:\/\//i;
  useIsArtifactUri = (cascadeId) => {
    var artifactsDir = useArtifactsDir(cascadeId),
      getAgentState = useGetAgentState();
    return React.useCallback(
      (uri) => {
        var artifactSnapshots = getAgentState(cascadeId)?.artifactSnapshots;
        uri = uri.toString();
        if (
          (artifactsDir && classifyArtifactUri(uri, artifactsDir).kind === 1) ||
          findArtifactSnapshot(artifactSnapshots, uri) !== undefined
        ) {
          artifactSnapshots = true;
        } else {
          if (VSCODE_REMOTE_URI_REGEX.test(uri)) {
            uri = tryToFileUri(uri);
            artifactSnapshots =
              uri !== undefined && findArtifactSnapshot(artifactSnapshots, uri) !== undefined;
          } else {
            artifactSnapshots = false;
          }
        }
        return artifactSnapshots;
      },
      [artifactsDir, getAgentState, cascadeId]
    );
  };
  SYSTEM_DEFAULT_APP_HANDLER = {
    source: "os",
    id: "os:default",
    label: "System default app",
    state: "ready",
  };
  noExternalHandlerResult = {
    kind: "none",
  };
  CONFIRM_REQUIRED_SCHEMES = new Set(
    "vscode vscodium code-oss cursor windsurf jetbrains idea zed ssh sftp telnet jar ldap ldaps steam".split(
      " "
    )
  );
  URI_SCHEME_REGEX3 = /^[A-Za-z][A-Za-z\d+.-]*:/;
  fallbackRequestExternalOpen = (uri) => {
    URI_SCHEME_REGEX3.exec(uri)?.[0].slice(0, -1).toLowerCase();
  };
  ExternalOpenContext = React.createContext(null);
  ExternalOpenProvider = ({ children: children }) => {
    var emitter = React.useMemo(() => new Emitter3(), []),
      requestExternalOpen = React.useCallback(
        (uri, open, options) => {
          emitter.fire({
            uri: uri,
            open: open,
            onAlwaysOpen: options?.onAlwaysOpen,
          });
        },
        [emitter]
      ),
      value = React.useMemo(
        () => ({
          requestExternalOpen: requestExternalOpen,
          onDidRequestExternalOpen: emitter.event,
        }),
        [requestExternalOpen, emitter]
      );
    return <ExternalOpenContext.Provider value={value}>{children}</ExternalOpenContext.Provider>;
  };
  useOnDidRequestExternalOpen = (listener) => {
    var context = React.useContext(ExternalOpenContext);
    React.useEffect(() => {
      if (context) {
        var disposable = context.onDidRequestExternalOpen(listener);
        return () => {
          disposable.dispose();
        };
      }
    }, [context, listener]);
  };
  useOpenLink = (a) => {
    var dispatch = useDispatch(),
      conversationId = useConversationId(),
      cascadeId2 = a ?? conversationId,
      cascadeId = conversationId ?? a,
      getActiveWorkspaceUri = useGetActiveWorkspaceUri(cascadeId2);
    a = useFeatureManager();
    var windowNavigationFeature = a.get("windowNavigationFeature"),
      enabled = a.get("enhancedFileViewer")?.enabled ?? false,
      resolveWorkspaceFileUri = useBuildBindings()?.enhancedFileViewer?.resolveWorkspaceFileUri,
      { openUrlInBrowserPane: openUrlInBrowserPane, resolveLinkOpenTarget: resolveLinkOpenTarget } =
        useBrowserLinkTarget(cascadeId2),
      ref = React.useRef(resolveLinkOpenTarget),
      ref2 = React.useRef(openUrlInBrowserPane);
    React.useLayoutEffect(() => {
      ref.current = resolveLinkOpenTarget;
      ref2.current = openUrlInBrowserPane;
    }, [resolveLinkOpenTarget, openUrlInBrowserPane]);
    var openExternalLink = useOpenExternalLink(cascadeId2),
      openArtifactInNewWindow = !!a.get("openArtifactInNewWindow"),
      agentManagerServices = useAgentManagerServices(),
      trackAgentManagerEvent = React.useCallback(
        (eventName) => {
          agentManagerServices?.core.analyticsService?.fireEvent(eventName, {
            extra: {
              mode: "agentManager",
            },
          });
        },
        [agentManagerServices]
      ),
      isArtifactUri = useIsArtifactUri(cascadeId2),
      getPanelScope = useGetPanelScope(),
      resolvedPanelScope = useResolvedPanelScope(cascadeId2),
      openAuxTab = useOpenAuxTab(),
      context = React.useContext(FileSystemProvidersContext),
      agentStateProvider = useAgentStateProvider(cascadeId2),
      getAgentState = useGetAgentState(),
      context2 = React.useContext(AgentServiceContext),
      ref3 = React.useRef(true),
      ref4 = React.useRef(new Map());
    React.useEffect(() => {
      ref3.current = true;
      return () => {
        ref3.current = false;
      };
    }, []);
    return React.useCallback(
      async (link, options) => {
        if (link) {
          var panelScope = resolvedPanelScope ?? getPanelScope(),
            targetUrl = typeof link === "string" ? link : link.toString(),
            P = classifyLinkTarget(targetUrl);
          if (P === "web") {
            let linkOpenTarget = resolveLinkOpenTarget(targetUrl, options);
            if (linkOpenTarget !== "preview-background") {
              nextLinkOpenGeneration();
            }
            if (
              !openUrlInPreviewPane(targetUrl, linkOpenTarget, openUrlInBrowserPane, panelScope)
            ) {
              openExternalLink(targetUrl);
            }
          } else if (!openExternalLink(targetUrl) && P === "file") {
            var openGeneration = isBookmarkUrlUri(targetUrl)
                ? linkOpenGeneration
                : nextLinkOpenGeneration(),
              activeWorkspaceUri = getActiveWorkspaceUri();
            if (enabled && resolveWorkspaceFileUri) {
              P = [];
              if (activeWorkspaceUri) {
                P.push(activeWorkspaceUri);
              }
              for (let workspaceUri of agentStateProvider.getState().trajectorySlice?.metadata
                ?.workspaceUris ?? []) {
                if (workspaceUri && !P.includes(workspaceUri)) P.push(workspaceUri);
              }
              let workspaceFileUri = resolveWorkspaceFileUri(targetUrl, P);
              if (workspaceFileUri) {
                let targetUri;
                for (let candidate of workspaceFileUri.candidates) {
                  let uri2 = parseUri2(candidate.statUri),
                    fsProvider = context.get(uri2.authority);
                  if (fsProvider) {
                    try {
                      await fsProvider.stat(candidate.statUri, {
                        conversationId: cascadeId,
                        userInitiated: options?.userInitiated,
                      });
                    } catch (error) {
                      if (!ref3.current || linkOpenGeneration !== openGeneration) return;
                      if (error instanceof FileSystemError && error.code === "VmNotRunning") {
                        targetUri = candidate.targetUri;
                        break;
                      }
                      continue;
                    }
                    if (!ref3.current || linkOpenGeneration !== openGeneration) return;
                    targetUri = candidate.targetUri;
                    break;
                  }
                }
                if (targetUri !== undefined) link = targetUri;
                else if (workspaceFileUri.abortIfAllStatFail) return;
              }
            }
            var parsedUri = typeof link === "string" ? parseUri2(link) : link;
            try {
              var matchedUri = matchUriAuthority(
                parsedUri.toString(),
                activeWorkspaceUri ? activeWorkspaceUri : undefined
              );
            } catch {
              console.error("Failed to match URI authority:", parsedUri);
              return;
            }
            var isArtifact = isArtifactUri(matchedUri),
              isBookmarkUrl = isBookmarkUrlUri(matchedUri.toString());
            if (isArtifact || isBookmarkUrl) {
              let bookmarkUri = isBookmarkUrl
                  ? matchedUri
                      .with({
                        fragment: null,
                      })
                      .toString()
                  : undefined,
                snapshotBookmarkUrl =
                  getSnapshotBookmarkUrl(
                    getAgentState(extractBrainCascadeId(matchedUri.toString()))?.artifactSnapshots,
                    matchedUri.toString()
                  ) ??
                  getSnapshotBookmarkUrl(
                    agentStateProvider.getState().artifactSnapshots,
                    matchedUri.toString()
                  );
              var bookmarkOpenTarget = snapshotBookmarkUrl
                ? classifyLinkTarget(snapshotBookmarkUrl) === "web"
                  ? resolveLinkOpenTarget(snapshotBookmarkUrl, options)
                  : "external"
                : resolveLinkOpenTarget("http://localhost/", options);
              let bookmarkGeneration = bookmarkUri
                ? bookmarkOpenTarget === "preview-background"
                  ? linkOpenGeneration
                  : nextLinkOpenGeneration()
                : undefined;
              targetUrl = snapshotBookmarkUrl;
              let readFile =
                typeof context2?.readFile === "function"
                  ? (fileUri) => context2.readFile(fileUri)
                  : undefined;
              if (!targetUrl && bookmarkUri && readFile) {
                let loadSeq = (ref4.current.get(bookmarkUri) ?? 0) + 1;
                ref4.current.set(bookmarkUri, loadSeq);
                let bookmarkUrl = await loadBookmarkUrl(bookmarkUri, readFile, cascadeId);
                if (!ref3.current || ref4.current.get(bookmarkUri) !== loadSeq) return;
                bookmarkOpenTarget =
                  (targetUrl =
                    getSnapshotBookmarkUrl(
                      getAgentState(extractBrainCascadeId(matchedUri.toString()))
                        ?.artifactSnapshots,
                      matchedUri.toString()
                    ) ??
                    getSnapshotBookmarkUrl(
                      agentStateProvider.getState().artifactSnapshots,
                      matchedUri.toString()
                    ) ??
                    bookmarkUrl) && classifyLinkTarget(targetUrl) === "web"
                    ? ref.current(targetUrl, options)
                    : "external";
                if (
                  bookmarkOpenTarget !== "preview-background" &&
                  bookmarkGeneration !== undefined &&
                  linkOpenGeneration !== bookmarkGeneration
                )
                  return;
              }
              if (targetUrl) {
                if (
                  classifyLinkTarget(targetUrl) === "web" &&
                  openUrlInPreviewPane(targetUrl, bookmarkOpenTarget, ref2.current, panelScope)
                )
                  return;
                openExternalLink(targetUrl);
                return;
              }
            }
            if (isArtifact) {
              let artifact = createArtifactRef(
                matchedUri
                  .with({
                    fragment: null,
                  })
                  .toString()
              );
              if (
                openArtifactInNewWindow &&
                (options?.useExternalBrowser ||
                  (options?.event && !isPlainLeftClick(options.event)))
              ) {
                trackAgentManagerEvent("open_artifact_in_new_window");
                let artifactUrl = buildArtifactUrl(artifact.sourceUri, cascadeId);
                if (windowNavigationFeature) {
                  windowNavigationFeature.openExternalUrl(artifactUrl);
                } else {
                  openUrlInNewTab(artifactUrl);
                }
              } else if (panelScope && cascadeId2) {
                if (windowNavigationFeature?.openArtifact)
                  windowNavigationFeature.openArtifact(matchedUri.toString(), cascadeId2);
                else
                  openAuxTab(
                    {
                      type: "artifactView",
                      artifactView: {
                        artifact: artifact,
                        cascadeId: cascadeId2,
                      },
                    },
                    undefined,
                    {
                      panelScope: panelScope,
                      source: options?.source,
                    }
                  );
              }
            } else if (options?.isDirectory) {
              if (panelScope) {
                openAuxTab(
                  {
                    type: "directoryView",
                    directoryView: {
                      directoryUri: matchedUri.toString(),
                      cascadeId: cascadeId,
                    },
                  },
                  options?.tabId,
                  {
                    keepOpen: options?.keepOpen,
                    panelScope: panelScope,
                    source: options?.source,
                  }
                );
                dispatch(
                  setSidePanelOpen({
                    panelScope: panelScope,
                    isOpen: true,
                  })
                );
              }
            } else if (panelScope)
              if (windowNavigationFeature?.openFile) {
                let lineRangeFragment = parseLineRangeFragment(matchedUri.toString());
                windowNavigationFeature.openFile(
                  matchedUri.toString(),
                  lineRangeFragment?.startLine,
                  cascadeId2
                );
              } else {
                let { groupKey: groupKey } = parseUriWithGroupKey(matchedUri),
                  auxTab = options?.isDiff
                    ? groupKey !== undefined
                      ? {
                          type: "reviewChanges",
                          reviewChanges: {
                            cascadeId: cascadeId ?? "",
                            scrollToFileUri: matchedUri.toString(),
                            triggerScroll: Date.now(),
                            diffGroupKey: groupKey,
                            turnDiff: undefined,
                          },
                        }
                      : {
                          type: "fileView",
                          fileView: {
                            fileUri: matchedUri.toString(),
                            cascadeId: cascadeId,
                            showDiff: true,
                            diffSource: {
                              kind: "agentEdits",
                            },
                          },
                        }
                    : {
                        type: "fileView",
                        fileView: {
                          fileUri: matchedUri.toString(),
                          cascadeId: cascadeId,
                        },
                      },
                  fileSystemProvider = context.get(matchedUri.authority);
                if (options?.userInitiated && auxTab.type === "fileView" && fileSystemProvider) {
                  dispatch(
                    api3.endpoints.getFileContents.initiate(
                      {
                        uri: auxTab.fileView.fileUri,
                        fileSystemProvider: fileSystemProvider,
                        conversationId: getTabConversationId(auxTab, panelScope),
                        userInitiated: true,
                      },
                      {
                        subscribe: false,
                        forceRefetch: true,
                      }
                    )
                  );
                }
                openAuxTab(auxTab, options?.tabId, {
                  keepOpen: options?.keepOpen,
                  panelScope: panelScope,
                  source: options?.source,
                  focusFileViewer: options?.focusFileViewer,
                });
                dispatch(
                  setSidePanelOpen({
                    panelScope: panelScope,
                    isOpen: true,
                  })
                );
              }
          }
        }
      },
      [
        cascadeId2,
        cascadeId,
        context,
        resolvedPanelScope,
        getPanelScope,
        getActiveWorkspaceUri,
        isArtifactUri,
        agentStateProvider,
        getAgentState,
        context2,
        openAuxTab,
        dispatch,
        windowNavigationFeature,
        enabled,
        resolveWorkspaceFileUri,
        openUrlInBrowserPane,
        resolveLinkOpenTarget,
        openExternalLink,
        openArtifactInNewWindow,
        trackAgentManagerEvent,
      ]
    );
  };
  workspaceUrisSelector = {
    selector: (state) => state?.trajectorySlice?.metadata?.workspaceUris,
    equalityFn: equalityFn,
  };
  useSearchWorkspaceUris = () => {
    var {
        cascadeId: cascadeId,
        workspaceUrisFromConvo: workspaceUrisFromConvo,
        isProject: isProject,
        resolvedProjectState: resolvedProjectState,
        selectedEnvironment: selectedEnvironment,
        currentWorkspaceUri: currentWorkspaceUri,
      } = useWorkspaceUriInputs(),
      isMagicWorkspaceSelected = useIsMagicWorkspaceSelected(cascadeId);
    return React.useCallback(
      () =>
        isMagicWorkspaceSelected
          ? ["file:///google/src/files/head/depot/"]
          : resolveSearchWorkspaceUris(
              cascadeId,
              workspaceUrisFromConvo,
              isProject,
              resolvedProjectState,
              selectedEnvironment,
              currentWorkspaceUri
            ),
      [
        cascadeId,
        workspaceUrisFromConvo,
        currentWorkspaceUri,
        isProject,
        resolvedProjectState,
        selectedEnvironment,
        isMagicWorkspaceSelected,
      ]
    );
  };
  useWorkspaceFolderUris2 = () => {
    var {
      cascadeId: cascadeId,
      workspaceUrisFromConvo: workspaceUrisFromConvo,
      isProject: isProject,
      resolvedProjectState: resolvedProjectState,
      selectedEnvironment: selectedEnvironment,
      currentWorkspaceUri: currentWorkspaceUri,
    } = useWorkspaceUriInputs();
    return React.useCallback(
      () =>
        resolveWorkspaceFolderUris(
          cascadeId,
          workspaceUrisFromConvo,
          isProject,
          resolvedProjectState,
          selectedEnvironment,
          currentWorkspaceUri
        ),
      [
        cascadeId,
        currentWorkspaceUri,
        workspaceUrisFromConvo,
        isProject,
        resolvedProjectState,
        selectedEnvironment,
      ]
    );
  };
  fastPickModes = {
    Commands: {
      prefix: ["commands:", ">"],
      hasSections: true,
      title: "Commands",
    },
    Files: {
      prefix: ["files:"],
      hasSections: true,
      title: "Files",
    },
    Conversations: {
      prefix: ["conversations:"],
      hasSections: false,
      title: "Conversations",
    },
    Projects: {
      prefix: ["projects:"],
      hasSections: false,
      title: "Projects",
    },
    "Code Search": {
      prefix: ["search:"],
      hasSections: false,
      title: "Code Search",
    },
  };
  FAST_PICK_COMMAND_IDS = new Set(
    "openCommandPalette openCommandPaletteWithPrefix openConvoPicker openConvoPickerV2 openWorkspaceSelector codeSearch".split(
      " "
    )
  );
  CommandsPaletteProvider = class {
    constructor(commandsService, resolveCommandLabel, onCommandExecute) {
      this.commandsService = commandsService;
      this.resolveCommandLabel = resolveCommandLabel;
      this.onCommandExecute = onCommandExecute;
      this.charPrefix = fastPickModes.Commands?.prefix[0] || "commands:";
    }
    getSections(items) {
      var b = getActiveCommandMetadata(this.commandsService),
        lowerQuery = items.toLowerCase();
      items = lowerQuery;
      var d = fastPickModes.Commands?.prefix.find((item) => lowerQuery.startsWith(item));
      if (d) {
        items = lowerQuery.slice(d.length).trim();
      }
      d = [];
      var regularItems = [];
      for (let command of b) {
        if (command.hideFromCommandPalette) continue;
        b = FAST_PICK_COMMAND_IDS.has(command.id);
        var label = command.label;
        if (command.id === "openWorkspaceSelector") {
          label = "Open Project Picker";
        }
        if (items === "") {
          label = {
            id: command.id,
            label: label,
            icon: command.icon,
            prefix: "Command:",
            detail: this.resolveCommandLabel?.(command.id) ?? formatCommandKeybinding(command),
            onSelect: () => {
              this.onCommandExecute?.(command.id);
              this.commandsService.executeCommand(command.id);
            },
          };
          if (b) {
            d.push(label);
          } else {
            regularItems.push(label);
          }
        } else {
          if (label.toLowerCase().indexOf(items) !== -1) {
            label = {
              id: command.id,
              label: label,
              icon: command.icon,
              prefix: "Command:",
              detail: this.resolveCommandLabel?.(command.id) ?? formatCommandKeybinding(command),
              onSelect: () => {
                this.onCommandExecute?.(command.id);
                this.commandsService.executeCommand(command.id);
              },
              labelMatchRanges: findSubstringMatchRanges(label, items),
            };
            if (b) {
              d.push(label);
            } else {
              regularItems.push(label);
            }
          }
        }
      }
      items = [...regularItems, ...d];
      return items.length === 0
        ? []
        : [
            {
              title: "Commands",
              items: items,
            },
          ];
    }
  };
  FuzzyItemScorer = class {
    constructor() {
      this.cache = {};
      this._itemAccessor = {
        getItemLabel: (item) => item.label,
        getItemDescription: (item) => item.description,
        getItemPath: (item) => item.path,
      };
    }
    score(query, item) {
      query = prepareQuery(query);
      return scoreItemFuzzy(item, query, true, this._itemAccessor, this.cache);
    }
    filter(query, item) {
      return query.trim() ? this.score(query, item).score > 0 : true;
    }
  };
  FilesPaletteProvider = class {
    constructor(resolvers) {
      this.resolvers = resolvers;
      this.charPrefix = fastPickModes.Files?.prefix[0] || "files:";
      this.scorer = new FuzzyItemScorer();
    }
    async getSections(query) {
      let sections = [],
        resolvers = this.resolvers,
        searchFiles = resolvers.searchFiles,
        getSearchWorkspaceUris = resolvers.getSearchWorkspaceUris,
        getConversationItems = resolvers.getConversationItems,
        openUri = resolvers.openUri,
        renderFileIcon = resolvers.renderFileIcon,
        recordError = resolvers.recordError,
        searchQuery = query,
        matchedPrefix = fastPickModes.Files?.prefix.find((item) =>
          query.toLowerCase().startsWith(item)
        );
      if (matchedPrefix) {
        searchQuery = query.slice(matchedPrefix.length).trim();
      }
      if (!searchQuery.toLowerCase().trim()) {
        let conversationItems = getConversationItems();
        if (conversationItems.length > 0) {
          let items = conversationItems.map((item) => ({
            id: item.id,
            label: item.label,
            description: item.description,
            descriptionOrientation: "horizontal",
            icon: item.icon,
            onSelect: () => {
              openUri(item.id);
            },
          }));
          sections.push({
            title: "Recent Files",
            items: items,
          });
        }
        return sections;
      }
      try {
        let searchResults = (await searchFiles(searchQuery, getSearchWorkspaceUris(), [0]))
          .filter((item) => item.case === 0)
          .map((item) => item.value);
        if (searchResults.length > 0) {
          let scoredItems = searchResults.map((fileItem) => {
            var absoluteUri = fileItem.absoluteUri,
              label = basename2(parseUri2(absoluteUri)),
              y = getSearchWorkspaceUris(),
              description = "";
            for (var scoreInfo of y)
              if ((y = fileItem.workspaceUrisToRelativePaths[scoreInfo])) {
                description = y;
                break;
              }
            description ||= pathDirname2(parseUri2(absoluteUri).path);
            scoreInfo = this.scorer.score(searchQuery, {
              id: absoluteUri,
              label: label,
              description: description,
              path: description,
            });
            return {
              fileItem: fileItem,
              uri: absoluteUri,
              label: label,
              description: description,
              scoreInfo: scoreInfo,
            };
          });
          scoredItems.sort((itemA, itemB) => itemB.scoreInfo.score - itemA.scoreInfo.score);
          sections.push({
            title: "",
            items: scoredItems.map((item) => ({
              id: item.uri,
              label: item.label,
              description: item.description,
              descriptionOrientation: "horizontal",
              icon: renderFileIcon(item.uri),
              labelMatchRanges: toMatchRanges(item.scoreInfo.labelMatch),
              descriptionMatchRanges: toMatchRanges(item.scoreInfo.descriptionMatch),
              onSelect: () => {
                openUri(item.uri);
              },
            })),
          });
        }
      } catch (error) {
        undefined;
        recordError(uiErrorIds.COMMAND_PALETTE_FILE_SEARCH_FAILED, error);
      }
      return sections;
    }
  };
  CommandPaletteProviders = () => {
    var featureManager = useFeatureManager(),
      commandPaletteFeature = featureManager.get("commandPaletteFeature"),
      enabled = featureManager.get("keybindings")?.enabled ?? true,
      commandsService = useCommandsService(),
      recordError = useRecordError(),
      getSearchWorkspaceUris = useSearchWorkspaceUris(),
      searchFiles = useWorkspaceFileSearch(),
      activeCascadeId = useActiveCascadeId(),
      openLink = useOpenLink(activeCascadeId),
      recentFilePickerItems = useRecentFilePickerItems(),
      artifactPickerItems = useArtifactPickerItems(),
      logPaletteEvent = useLogPaletteEvent(),
      handleCommandExecute = React.useCallback(
        (commandId) => {
          var sanitizedCommandId = commandId
            .replace(uuidGlobalRegex, "")
            .replace(/\.{2,}/g, ".")
            .replace(/^\.+|\.+$/g, "");
          logPaletteEvent(analyticsEvents.COMMAND_PALETTE_EXECUTE, sanitizedCommandId);
          if ((commandId = COMMAND_ANALYTICS_EVENT_MAP[commandId])) {
            logPaletteEvent(commandId, sanitizedCommandId);
          }
        },
        [logPaletteEvent]
      ),
      conversationItems = React.useMemo(
        () =>
          distinct(
            [...artifactPickerItems, ...recentFilePickerItems],
            (entry) => entry.item.id
          ).map((item) => ({
            id: item.item.id,
            label: item.item.label,
            icon: item.item.icon,
            description: "description" in item.item ? item.item.description : undefined,
          })),
        [artifactPickerItems, recentFilePickerItems]
      );
    React.useEffect(() => {
      if (commandPaletteFeature && commandsService) {
        var { dispose: dispose } = commandPaletteFeature.registerProvider(
          new CommandsPaletteProvider(
            commandsService,
            (commandId) => {
              if (enabled && isKeybindingCommandId(commandId))
                return (commandId = featureManager.keybindings.getLabel(commandId)) &&
                  commandId.length > 0
                  ? commandId[0]
                  : undefined;
            },
            handleCommandExecute
          )
        );
        return dispose;
      }
    }, [commandPaletteFeature, commandsService, featureManager, enabled, handleCommandExecute]);
    React.useEffect(() => {
      if (commandPaletteFeature) {
        var { dispose: dispose } = commandPaletteFeature.registerProvider(
          new FilesPaletteProvider({
            searchFiles: searchFiles,
            getSearchWorkspaceUris: getSearchWorkspaceUris,
            getConversationItems: () => conversationItems,
            openUri: (targetUri) =>
              void openLink(targetUri, {
                paneId: commandPaletteFeature.openContext.paneId,
                keepOpen: true,
              }),
            renderFileIcon: (uri) => <FileThemeIcon uri={uri} size={20} isDirectory={null} />,
            recordError: recordError,
          })
        );
        return dispose;
      }
    }, [
      commandPaletteFeature,
      getSearchWorkspaceUris,
      searchFiles,
      openLink,
      conversationItems,
      recordError,
    ]);
    return null;
  };
  INITIAL_COMMENTS_STATE_JSON = stringifyWithBigInt(initialState2);
  ClearNotificationsOnFocus = () => {
    var activeCascadeId = useActiveCascadeId(),
      notificationService = useToolkitServicesContext().core.notificationService,
      windowFocused = useWindowFocused();
    React.useEffect(() => {
      if (activeCascadeId && windowFocused && notificationService) {
        notificationService.clearNotifications?.(activeCascadeId);
      }
    }, [activeCascadeId, windowFocused, notificationService]);
    return null;
  };
  asyncThunk3 = createAsyncThunk(
    "trajectorySummaries/deleteCascadeThunk",
    async (payload, thunkApi) => {
      let cascadeId = payload.cascadeId,
        agentService = payload.agentService,
        summary = thunkApi.getState().trajectorySummaries?.summaries[cascadeId];
      thunkApi.dispatch(
        applyOptimisticDelete({
          cascadeId: cascadeId,
        })
      );
      try {
        await agentService.deleteSummary?.({
          cascadeId: cascadeId,
        });
      } catch {
        undefined;
        if (summary) {
          thunkApi.dispatch(
            rollbackDelete({
              cascadeId: cascadeId,
              summary: summary,
            })
          );
        }
      }
    }
  );
  ANNOTATION_ACTION_VERBS = {
    pin: "pin",
    unpin: "unpin",
    archive: "archive",
    restore: "restore",
    "mark-as-unread": "mark as unread",
    move: "move",
    "set-permissions": "set permissions for",
  };
  asyncThunk = createAsyncThunk(
    "trajectorySummaries/updateAnnotationsThunk",
    async (payload, thunkApi) => {
      let annotations = payload.annotations,
        serverOnlyAnnotations = payload.serverOnlyAnnotations,
        onError = payload.onError;
      var f = payload.deps;
      let cascadeIds = "cascadeId" in payload ? [payload.cascadeId] : [...payload.cascadeIds],
        agentService = f.agentService,
        addNotification = f.addNotification,
        logEvent = f.logEvent,
        recordError = f.recordError,
        awaitConversationStarted = f.awaitConversationStarted,
        requestId = thunkApi.requestId;
      if (cascadeIds.length === 0)
        return {
          ok: true,
        };
      let trajectorySummaries = thunkApi.getState().trajectorySummaries,
        includeExternal =
          hasSideQuestionAnnotations(annotations) || annotations.planExecute !== undefined,
        entries = cascadeIds.map((item) => [
          item,
          (
            trajectorySummaries?.summaries[item] ??
            (includeExternal ? trajectorySummaries?.externalSummaries?.[item] : undefined)
          )?.annotations,
        ]);
      thunkApi.dispatch(
        applyOptimisticAnnotationBatch({
          cascadeIds: cascadeIds,
          annotations: annotations,
          requestId: requestId,
        })
      );
      f = () =>
        thunkApi.dispatch(
          dropOptimisticAnnotationBatch({
            cascadeIds: cascadeIds,
            requestId: requestId,
          })
        );
      let startedCascadeIds = cascadeIds;
      try {
        let startedFlags = await Promise.all(
          cascadeIds.map((item) => awaitConversationStarted(item))
        );
        startedCascadeIds = cascadeIds.filter((item, index) => startedFlags[index]);
        if (startedCascadeIds.length === 0) {
          f();
          return {
            ok: true,
          };
        }
        let shouldMerge = !("cascadeId" in payload) || payload.merge !== false;
        payload = {
          ...annotations,
          ...serverOnlyAnnotations,
        };
        let trajectorySummaries = thunkApi.getState().trajectorySummaries,
          existingSummary =
            trajectorySummaries?.summaries[startedCascadeIds[0]] ??
            (includeExternal
              ? trajectorySummaries?.externalSummaries?.[startedCascadeIds[0]]
              : undefined);
        await agentService.updateConversationAnnotations?.(
          startedCascadeIds,
          shouldMerge
            ? create(jetskiCortexPb.ConversationAnnotationsSchema, payload)
            : {
                ...create(
                  jetskiCortexPb.ConversationAnnotationsSchema,
                  existingSummary?.annotations
                ),
                ...payload,
              },
          shouldMerge
        );
      } catch (error) {
        undefined;
        thunkApi.dispatch(
          rollbackAnnotationBatch({
            entries: entries,
            requestId: requestId,
          })
        );
        handleAnnotationUpdateError(error, onError, startedCascadeIds, {
          addNotification: addNotification,
          logEvent: logEvent,
          recordError: recordError,
        });
        return {
          ok: false,
          error: error,
        };
      }
      thunkApi.dispatch(
        settleOptimisticAnnotationBatch({
          cascadeIds: cascadeIds,
          requestId: requestId,
        })
      );
      setTimeout(f, 3e3);
      return {
        ok: true,
      };
    }
  );
  asyncThunk2 = createAsyncThunk(
    "trajectorySummaries/markConversationAsReadThunk",
    async (payload, thunkApi) => {
      let cascadeId = payload.cascadeId,
        agentService = payload.agentService;
      thunkApi.dispatch(
        applyOptimisticAnnotation({
          cascadeId: cascadeId,
          annotations: {
            markedAsUnread: false,
          },
        })
      );
      await agentService.updateConversationAnnotations?.(
        cascadeId,
        create(jetskiCortexPb.ConversationAnnotationsSchema, {
          markedAsUnread: false,
          lastUserViewTime: timestampFromDate(new Date()),
        }),
        true
      );
    }
  );
  EMPTY_SUB_CONVERSATION_IDS2 = [];
  ConversationRouteSync = () => {
    var router = useRouter(),
      store = useStore(),
      getCascadeIdParam = useGetActiveCascadeId(),
      getBattleIdParam = useGetBattleId(),
      { updateConversationAnnotations: updateConversationAnnotations } = useAgentServiceContext(),
      recordError = useRecordError(),
      battleId = useBattleId();
    React.useEffect(
      () =>
        setupConversationViewingSync({
          subscribeToRoute: (listener) => router.subscribe("onResolved", listener),
          getCascadeIdParam: getCascadeIdParam,
          getBattleIdParam: getBattleIdParam,
          dispatch: store.dispatch,
          deps: {
            updateConversationAnnotations: updateConversationAnnotations,
            recordError: recordError,
            getStartingConversationIds: () => selectStartingConversationIds(store.getState()),
          },
        }),
      [
        router,
        store,
        getCascadeIdParam,
        getBattleIdParam,
        updateConversationAnnotations,
        recordError,
      ]
    );
    return battleId ? <BattleViewedSync battleId={battleId} /> : null;
  };
  BattleViewedSync = ({ battleId: cascadeId }) => {
    var { updateConversationAnnotations: updateConversationAnnotations } = useAgentServiceContext(),
      windowFocused = useWindowFocused(),
      hasUnreadSubConversations = useHasUnreadSubConversations(cascadeId),
      dispatch = useDispatch();
    React.useEffect(() => {
      if (windowFocused && hasUnreadSubConversations) {
        dispatch(
          slice.actions.markViewedLocally({
            cascadeId: cascadeId,
          })
        );
        dispatch(
          asyncThunk2({
            cascadeId: cascadeId,
            agentService: {
              updateConversationAnnotations: updateConversationAnnotations,
            },
          })
        );
      }
    }, [
      cascadeId,
      hasUnreadSubConversations,
      windowFocused,
      dispatch,
      updateConversationAnnotations,
    ]);
    return null;
  };
  ExtensionConversationsSync = () => {
    var extensionBridgeClient = useExtensionBridgeClient(),
      selector = useSelector(selectVisibleProjectConversations),
      ref = React.useRef("");
    React.useEffect(() => {
      if (extensionBridgeClient) {
        var conversations = selector
          .map((item) => {
            var lastModifiedTime = item.summary.lastModifiedTime;
            return `${item.cascadeId}:${lastModifiedTime?.seconds ?? 0}:${lastModifiedTime?.nanos ?? 0}`;
          })
          .join(",");
        if (conversations !== ref.current) {
          ref.current = conversations;
          conversations = selector.map((item) => ({
            cascadeId: item.cascadeId,
            summary: item.summary,
          }));
          extensionBridgeClient
            .onDidChangeConversations({
              conversations: conversations,
            })
            .catch((error) =>
              console.error("[Jetski] Failed to send conversations update:", error)
            );
        }
      }
    }, [extensionBridgeClient, selector]);
    return null;
  };
  useNavigateHome = () => {
    var { getActiveEditor: getActiveEditor } = React.useContext(InputRegistryContext),
      { logEvent: logEvent } = useLogEvent(),
      leaveConversation = useLeaveConversation();
    return React.useCallback(
      (project, options) => {
        logEvent("AGENT_MANAGER_HOME");
        leaveConversation({
          project: project,
          clearProject: options?.clearProject,
        });
        queueMicrotask(() => {
          var activeEditor = getActiveEditor();
          if (activeEditor && document.hasFocus()) {
            focusEditorWithoutScroll(activeEditor);
          }
        });
      },
      [getActiveEditor, logEvent, leaveConversation]
    );
  };
  DEEP_LINK_OPEN_HOSTS = new Set(["", "open"]);
  handlePointerDown = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  ExternalLinkConfirmDialog = () => {
    var portalContainer = usePortalContainer(),
      [confirmRequest, setConfirmRequest] = React.useState(null),
      [uri, setUri] = React.useState(""),
      [dialogKey, setDialogKey] = React.useState(0),
      [showCloseShield, setShowCloseShield] = React.useState(false),
      undefinedRef = React.useRef(undefined);
    React.useEffect(
      () => () => {
        clearTimeout(undefinedRef.current);
      },
      []
    );
    var activateCloseShield = React.useCallback(() => {
        clearTimeout(undefinedRef.current);
        setShowCloseShield(true);
        undefinedRef.current = setTimeout(() => {
          undefinedRef.current = undefined;
          setShowCloseShield(false);
        }, 250);
      }, []),
      handleCancel = React.useCallback((openRequest) => {
        clearTimeout(undefinedRef.current);
        undefinedRef.current = undefined;
        setShowCloseShield(false);
        setDialogKey((prev) => prev + 1);
        setUri(openRequest.uri);
        setConfirmRequest(openRequest);
      }, []);
    useOnDidRequestExternalOpen(handleCancel);
    handleCancel = React.useCallback(() => {
      setConfirmRequest(null);
      activateCloseShield();
    }, [activateCloseShield]);
    var handleConfirm = React.useCallback(
      (alwaysOpen) => {
        if (confirmRequest) {
          if (alwaysOpen) confirmRequest.onAlwaysOpen?.();
          confirmRequest.open();
          setConfirmRequest(null);
          activateCloseShield();
        }
      },
      [activateCloseShield, confirmRequest]
    );
    return (
      <>
        <ExternalLinkConfirmModal
          key={dialogKey}
          isOpen={confirmRequest !== null}
          uri={uri}
          showAlwaysOpen={confirmRequest?.onAlwaysOpen !== undefined}
          onCancel={handleCancel}
          onConfirm={handleConfirm}
        />
        {showCloseShield
          ? ReactDOM.createPortal(
              <div
                aria-hidden="true"
                data-testid="external-link-confirm-close-shield"
                className="fixed inset-0 z-[5000]"
                onPointerDown={handlePointerDown}
                onMouseDown={handlePointerDown}
                onClick={handlePointerDown}
                onAuxClick={handlePointerDown}
                onDoubleClick={handlePointerDown}
              />,
              portalContainer
            )
          : null}
      </>
    );
  };
  AiStudioProjectImportModal = () => {
    var {
        importProjectFromUrl: importProjectFromUrl,
        downloadBuildWithGooglePlugin: downloadBuildWithGooglePlugin,
      } = useAgentServiceContext(),
      openConversation = useOpenConversation(),
      handleClick2 = useFeatureManager().get("enableDeepLinkHandler") ?? false,
      handleClick = useIsOnboardingComplete(),
      isSignedIn = useSelector(selectCurrentAuthState)?.state === "signedIn",
      analyticsService = useAnalyticsService(),
      recordError = useRecordError(),
      [isOpen, setIsOpen] = React.useState(false),
      [shouldDownloadFirebaseSkill, setShouldDownloadFirebaseSkill] = React.useState(false),
      [importStatus, setImportStatus] = React.useState("loading"),
      [errorMessage, setErrorMessage] = React.useState(""),
      [projectName, setProjectName] = React.useState(""),
      handleImport = React.useCallback(
        async (importData) => {
          console.log("handleImport called with data:", importData);
          setIsOpen(true);
          setImportStatus("loading");
          try {
            if (!importProjectFromUrl)
              throw Error("Import feature is not available in this context.");
            let importResult = await importProjectFromUrl(importData);
            console.log("Import success:", importResult);
            analyticsService.fireEvent("ais_project_imported", {
              extra: {
                success: "true",
              },
            });
            setImportStatus("success");
            setProjectName(importResult.projectName);
            setShouldDownloadFirebaseSkill(importResult.shouldDownloadFirebaseSkill);
            if (importResult.latestConversationId) {
              openConversation(importResult.latestConversationId);
            }
          } catch (error) {
            undefined;
            recordError(uiErrorIds.IMPORT_EXTERNAL_PROJECT_FAILED, error);
            analyticsService.fireEvent("ais_project_imported", {
              extra: {
                success: "false",
              },
            });
            setImportStatus("error");
            setErrorMessage(formatErrorMessage(error));
          }
        },
        [importProjectFromUrl, analyticsService, openConversation, recordError]
      ),
      handleDeepLink = React.useCallback(
        async (deepLinkUrl) => {
          console.log("ImportExternalProjectListener: handling URL:", deepLinkUrl.toString());
          var blobId = deepLinkUrl.searchParams.get("blob_id"),
            signature = deepLinkUrl.searchParams.get("signature");
          if (blobId && signature) {
            handleImport({
              blobId: blobId,
              signature: signature,
            });
          } else {
            console.warn("Missing blob_id or signature in deep link:", deepLinkUrl.toString());
          }
        },
        [handleImport]
      );
    useDeepLinkRouteListener(
      "teleport",
      "/ai_studio",
      handleClick2 && handleClick && isSignedIn,
      handleDeepLink
    );
    handleClick2 = async () => {
      setImportStatus("loading");
      try {
        if (!downloadBuildWithGooglePlugin) throw Error("Download feature is not available.");
        await downloadBuildWithGooglePlugin({
          uid: "firebase",
        });
        console.log("Skill download success");
        setImportStatus("success");
        setShouldDownloadFirebaseSkill(false);
      } catch (error) {
        undefined;
        recordError(uiErrorIds.SKILL_DOWNLOAD_FAILED, error);
        setImportStatus("error");
        setErrorMessage(formatErrorMessage(error));
      }
    };
    handleClick = () => {
      setIsOpen(false);
    };
    return isOpen ? (
      <Modal
        isOpen={isOpen}
        onClose={handleClick}
        className="rounded-md"
        title="Import AI Studio Project"
      >
        <div className="pb-2 w-[600px] flex flex-col justify-between">
          {importStatus === "loading" && (
            <div className="flex flex-col items-center justify-center flex-1 min-h-[100px]">
              <LoadingSpinner />
            </div>
          )}
          {importStatus === "success" && (
            <div className="flex flex-col justify-between flex-1">
              <div>
                <p className="text-foreground-default mb-2">
                  {"Successfully imported project:"}{" "}
                  <span className="font-medium">{projectName}</span>
                  {" from AI Studio"}
                </p>
                {shouldDownloadFirebaseSkill && (
                  <div className="mt-4">
                    <p className="text-foreground-default mb-2">
                      This project uses Firebase. Do you want to download the Firebase skill?
                    </p>
                    <div className="flex justify-end gap-2">
                      <Button size="md" variant="secondary" onClick={handleClick}>
                        Skip
                      </Button>
                      <Button size="md" variant="primary" onClick={handleClick2}>
                        Download
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              {!shouldDownloadFirebaseSkill && (
                <div className="flex justify-end mt-4">
                  <Button variant="primary" size="sm" onClick={handleClick}>
                    Close
                  </Button>
                </div>
              )}
            </div>
          )}
          {importStatus === "error" && (
            <div className="flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center mb-4">
                  <SymbolIcon name="warning" size={20} className="text-yellow-500 mr-2" />
                  <p className="text-yellow-500">
                    {shouldDownloadFirebaseSkill
                      ? "Failed to download Firebase skill."
                      : "Error occurred during import."}
                  </p>
                </div>
                <p className="text-foreground-muted break-all">{errorMessage}</p>
              </div>
              <div className="flex justify-end mt-4">
                <Button variant="primary" size="sm" onClick={handleClick}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    ) : null;
  };
  useAgentScripts = () => {
    var dispatch = useDispatch(),
      selectedAgentScriptItem = useSelector(selectAgentScriptItem),
      selectedAgentCustomizationPath = useSelector(selectAgentCustomizationPath),
      setSelectedAgentScriptItem = useFeatureManager(),
      agentScriptsEnabled = setSelectedAgentScriptItem.get("agentScriptsFeature"),
      agentTeamFeature = setSelectedAgentScriptItem.get("agentTeamFeature"),
      observableState = useObservableState(agentTeamFeature?.enabled) ?? false,
      { getAgentScripts: getAgentScripts } = useAgentServiceContext(),
      [triggerGetAgentScripts] = useLazyGetAgentScriptsQuery(),
      searchWorkspaceUris = useSearchWorkspaceUris(),
      workspaceFolderUris2 = useWorkspaceFolderUris2();
    useActiveCascadeId();
    setSelectedAgentScriptItem = React.useCallback(
      (scriptItem, customizationPath) => {
        dispatch(setAgentScriptItem(scriptItem));
        dispatch(setAgentCustomizationPath(customizationPath));
      },
      [dispatch]
    );
    var homeDirUri = React.useContext(HomeDirContext).homeDirUri;
    agentScriptsEnabled = agentScriptsEnabled?.showSelector ?? false;
    var getAgentScripts2 = React.useCallback(
        async (options) => {
          let queryArgs = {
              workspaceUris: searchWorkspaceUris().map((item) => toFileUri(item)),
              client: getAgentScripts,
            },
            scriptsResponse = options?.fresh
              ? await triggerGetAgentScripts(queryArgs, false).unwrap()
              : await fetchWithStaleCheck(triggerGetAgentScripts, queryArgs),
            clonedResponse = clone(GetAgentScriptsResponseSchema, scriptsResponse);
          if (observableState && agentTeamFeature) {
            clonedResponse.agentCustomizations.unshift(
              create(cortexPb.AgentCustomizationSchema, {
                agent: agentTeamFeature.agentScriptItem,
              })
            );
          }
          return clonedResponse;
        },
        [
          triggerGetAgentScripts,
          getAgentScripts,
          searchWorkspaceUris,
          agentTeamFeature,
          observableState,
        ]
      ),
      workspaceScriptsDir = React.useMemo(() => {
        var firstWorkspaceUri = workspaceFolderUris2()[0];
        return firstWorkspaceUri
          ? toFileUri(
              UriUtils.joinPath(parseUri(firstWorkspaceUri), ".agents", "agents")
            ).toString()
          : "";
      }, [workspaceFolderUris2]),
      globalScriptsDir = React.useMemo(
        () =>
          homeDirUri
            ? toFileUri(
                UriUtils.joinPath(parseUri(homeDirUri.toString()), ".gemini", "config", "agents")
              ).toString()
            : "",
        [homeDirUri]
      );
    return {
      agentScriptsEnabled: agentScriptsEnabled,
      selectedAgentScriptItem: selectedAgentScriptItem,
      selectedAgentCustomizationPath: selectedAgentCustomizationPath,
      setSelectedAgentScriptItem: setSelectedAgentScriptItem,
      getAgentScripts: getAgentScripts2,
      globalScriptsDir: globalScriptsDir,
      workspaceScriptsDir: workspaceScriptsDir,
    };
  };
  AgentScriptConfigModalHost = () => {
    var AgentScriptConfigModal =
        useBuildBindings()?.internalModalsOnboarding?.AgentScriptConfigModal,
      [open, setOpen] = React.useState(false),
      [modalState, setModalState] = React.useState({}),
      {
        openSelector: openSelector,
        onShowAgentScriptConfigModal: onShowAgentScriptConfigModal,
        onHideAgentScriptConfigModal: onHideAgentScriptConfigModal,
      } = useAgentScriptConfigModal(),
      {
        setSelectedAgentScriptItem: setSelectedAgentScriptItem,
        globalScriptsDir: globalScriptsDir,
        workspaceScriptsDir: workspaceScriptsDir,
      } = useAgentScripts(),
      handleClose = React.useCallback(() => {
        setOpen(false);
        setModalState({});
      }, []);
    React.useEffect(() => {
      var subscription = onShowAgentScriptConfigModal((nextState) => {
        setModalState(nextState);
        setOpen(true);
      });
      return () => subscription.dispose();
    }, [onShowAgentScriptConfigModal]);
    React.useEffect(() => {
      var subscription = onHideAgentScriptConfigModal(handleClose);
      return () => subscription.dispose();
    }, [onHideAgentScriptConfigModal, handleClose]);
    return AgentScriptConfigModal
      ? React.createElement(AgentScriptConfigModal, {
          open: open,
          handleClose: handleClose,
          setAgentScriptItem: setSelectedAgentScriptItem,
          globalScriptsDir: globalScriptsDir,
          workspaceScriptsDir: workspaceScriptsDir,
          initialCustomization: modalState.initialCustomization,
          onSaveComplete: (saved) => {
            if (saved) {
              openSelector();
            }
          },
        })
      : null;
  };
  FastPickContext = React.createContext(undefined);
  FastPickProvider = ({ children: children, selectOrClose: selectOrClose }) => (
    <FastPickContext.Provider
      value={{
        events: {
          selectOrClose: selectOrClose,
        },
      }}
    >
      {children}
    </FastPickContext.Provider>
  );
  useFastPickContext = () => {
    var context = React.useContext(FastPickContext);
    if (!context) throw Error("useFastPickContext must be used within a FastPickProvider");
    return context;
  };
  useFastPickCollapsedGroups = (collapseLargeGroups) => {
    var [collapsedGroups, setCollapsedGroups] = React.useState({}),
      isGroupCollapsed = React.useCallback(
        (groupId) =>
          collapseLargeGroups
            ? collapseLargeGroups && collapsedGroups[groupId] === undefined
              ? true
              : collapsedGroups[groupId]
            : false,
        [collapsedGroups, collapseLargeGroups]
      ),
      expandGroup = React.useCallback(
        (groupId) => {
          setCollapsedGroups({
            ...collapsedGroups,
            [groupId]: false,
          });
        },
        [collapsedGroups]
      );
    return {
      isGroupCollapsed: isGroupCollapsed,
      expandGroup: expandGroup,
    };
  };
  FastPickItemsContext = React.createContext(undefined);
  FastPickItemsProvider = ({
    collapseLargeGroups: collapseLargeGroups,
    collapsedItemCount = 4,
    children: children,
    items: items,
    scorer: scorer,
    initialInput: initialInput,
    onInputChange: onInputChange,
  }) => {
    var [inputString, setInputString] = React.useState(initialInput || ""),
      setCurrentInput = React.useCallback(
        (nextInput) => {
          setInputString(nextInput);
          onInputChange?.(nextInput);
        },
        [onInputChange]
      ),
      ref = React.useRef(initialInput);
    React.useEffect(() => {
      if (initialInput !== ref.current) {
        ref.current = initialInput;
        setCurrentInput(initialInput || "");
      }
    }, [initialInput, setCurrentInput]);
    var { isGroupCollapsed: isGroupCollapsed, expandGroup: expandGroup } =
        useFastPickCollapsedGroups(collapseLargeGroups),
      buildRenderedGroup = React.useCallback(
        (group) => {
          var items = group.items.map((item) => item.item);
          items = group.preScored ? items : filterAndScoreFastPickItems(items, scorer, inputString);
          if (items.length !== 0)
            return isGroupCollapsed(group.id)
              ? {
                  barrier: group.barrier,
                  items: items.slice(0, collapsedItemCount),
                  id: group.id,
                  showMoreCount: Math.max(0, items.length - collapsedItemCount),
                }
              : {
                  barrier: group.barrier,
                  items: items,
                  id: group.id,
                };
        },
        [scorer, inputString, isGroupCollapsed, collapsedItemCount]
      ),
      renderedGroups = React.useMemo(
        () => items.map(buildRenderedGroup).filter((item) => item !== undefined),
        [items, buildRenderedGroup]
      ),
      {
        events: { selectOrClose: selectOrClose },
      } = useFastPickContext(),
      select = React.useCallback(
        (openInSplit, id) => {
          selectOrClose({
            id: id,
            inputString: inputString,
            openInSplit: openInSplit,
          });
        },
        [selectOrClose, inputString]
      ),
      value = React.useMemo(
        () => ({
          state: {
            collapseLargeGroups: collapseLargeGroups,
            renderedGroups: renderedGroups,
            currentInput: inputString,
          },
          events: {
            select: select,
            setCurrentInput: setCurrentInput,
            expandGroup: expandGroup,
          },
        }),
        [collapseLargeGroups, renderedGroups, inputString, select, setCurrentInput, expandGroup]
      );
    return <FastPickItemsContext.Provider value={value}>{children}</FastPickItemsContext.Provider>;
  };
  useFastPickItemsContext = () => {
    var context = React.useContext(FastPickItemsContext);
    if (!context)
      throw Error("useFastPickItemsContext must be used within a FastPickItemsProvider");
    return context;
  };
  FastPickItem = ({ item: item }) => {
    var {
        events: { select: select },
      } = useFastPickItemsContext(),
      text =
        item.subtitle || item.descriptionOrientation !== "horizontal"
          ? undefined
          : item.description,
      text2 = item.description && !text ? item.description : undefined;
    return (
      <ComboboxItem
        value={item.id}
        data-item-id={item.id}
        data-testid={`fastpick-item-${item.id}`}
        className={joinClassNames(
          "group px-2.5 cursor-pointer flex items-center justify-between rounded-lg min-h-8 py-1",
          item.muted ? "text-muted-foreground" : "text-foreground",
          "data-[highlighted]:bg-secondary data-[highlighted]:text-foreground"
        )}
        onClick={(event) => {
          select(!(!event || (!event.metaKey && !event.ctrlKey)), item.id);
        }}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {item.icon}
          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <div className="flex flex-row gap-2 items-center min-w-0">
              <span
                className={joinClassNames(
                  "font-normal truncate flex",
                  "items-center gap-1.5",
                  item.subtitle
                    ? "flex-shrink-0 min-w-0 max-w-[70%]"
                    : text
                      ? "flex-shrink-0 min-w-0 max-w-full"
                      : "shrink min-w-0 max-w-full"
                )}
              >
                <span className="min-w-0 truncate">
                  <FuzzyMatchHighlight text={item.label} matches={item.labelMatch} />
                </span>
                {item.iconRight}
              </span>
              {item.subtitle ? (
                <span className="font-normal text-muted-foreground shrink min-w-0 truncate flex items-center gap-1">
                  {item.subtitle}
                </span>
              ) : text ? (
                <span
                  className="min-w-0 truncate font-normal text-muted-foreground"
                  style={{
                    direction: "rtl",
                  }}
                >
                  <bdi dir="ltr">
                    <FuzzyMatchHighlight text={text} matches={item.descriptionMatch} />
                  </bdi>
                </span>
              ) : null}
            </div>
            {text2 && (
              <span className="min-w-0 truncate text-sm opacity-50">
                <bdi dir="ltr">
                  <FuzzyMatchHighlight text={text2} matches={item.descriptionMatch} />
                </bdi>
              </span>
            )}
          </div>
        </div>
        <div
          className={joinClassNames(
            "flex items-center justify-end gap-1.5 ml-4 flex-shrink-0",
            !!item.rightSide && "min-w-[3rem]"
          )}
        >
          {item.rightSide}
          {item.detail && <span className="text-sm opacity-50">{item.detail}</span>}
          {item.iconButtons && <FastPickItemIconButtons iconButtons={item.iconButtons} />}
        </div>
      </ComboboxItem>
    );
  };
  FastPickItemIconButtons = ({ iconButtons: iconButtons }) => (
    <div className="flex items-center gap-1 ml-1">
      {iconButtons.map((Item, index) => (
        <span
          key={index}
          className={joinClassNames(
            "cursor-pointer flex items-center",
            "hover:opacity-100 rounded-sm p-1 hover:transition-opacity",
            Item.showOnlyOnHover
              ? joinClassNames(
                  "can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity",
                  "group-data-[highlighted]:opacity-100"
                )
              : "opacity-50"
          )}
          onClick={(event) => {
            Item.onClick?.();
            event.stopPropagation();
            event.preventDefault();
          }}
        >
          <Item.component className="w-4 h-4 stroke-[1.5]" />
        </span>
      ))}
    </div>
  );
  FastPickGroupBarrier = ({ barrier: barrier }) => (
    <>
      {barrier.type === "label" ? (
        <ComboboxGroupLabel className="text-muted-foreground font-medium text-sm px-2.5 pt-3 pb-1">
          {barrier.label}
        </ComboboxGroupLabel>
      ) : (
        <div className="min-h-[1px] h-[1px] bg-border" />
      )}
    </>
  );
  FastPickGroup = ({
    items: items,
    barrier: barrier,
    isFirstGroup: isFirstGroup,
    showMoreCount: showMoreCount,
    id: id,
  }) => {
    var {
      events: { expandGroup: expandGroup },
    } = useFastPickItemsContext();
    isFirstGroup = isFirstGroup && barrier?.type === "line";
    return (
      <ComboboxGroup className="flex flex-col gap-0.5">
        {barrier && !isFirstGroup && <FastPickGroupBarrier barrier={barrier} />}
        {items.map((item) => (
          <FastPickItem key={item.id} item={item} />
        ))}
        {showMoreCount ? (
          <ComboboxItem
            value={`fastpick-show-more:${id}`}
            className="text-muted-foreground px-2.5 py-1.5 cursor-pointer rounded data-[highlighted]:bg-secondary data-[highlighted]:text-foreground"
            onClick={(event) => {
              event.stopPropagation();
              expandGroup(id);
            }}
          >
            {"Show "}
            {showMoreCount}
            {" more..."}
          </ComboboxItem>
        ) : null}
      </ComboboxGroup>
    );
  };
  FastPickList = ({ emptyMessage = "No results found", isLoading: isLoading }) => {
    var {
        state: { renderedGroups: renderedGroups },
      } = useFastPickItemsContext(),
      isMobileLayout = useIsMobileLayout(),
      {
        scrollRef: scrollRef,
        overflow: overflow,
        onScroll: onScroll,
      } = useScrollOverflow({
        direction: "vertical",
      }),
      maskImage =
        overflow.top && overflow.bottom
          ? "linear-gradient(to bottom, transparent, black 24px, black calc(100% - 24px), transparent)"
          : overflow.top
            ? "linear-gradient(to bottom, transparent, black 24px)"
            : overflow.bottom
              ? "linear-gradient(to bottom, black calc(100% - 24px), transparent)"
              : undefined;
    return (
      <ComboboxList
        ref={scrollRef}
        onScroll={onScroll}
        className="flex flex-col gap-1 overflow-y-auto max-h-[50vh] p-1"
        style={{
          maxHeight: isMobileLayout
            ? "var(--fastpick-max-list-h, min(50vh, calc(100dvh - 5rem)))"
            : "var(--fastpick-max-list-h, 50vh)",
          maskImage: maskImage,
          WebkitMaskImage: maskImage,
        }}
      >
        {renderedGroups.length === 0
          ? !isLoading && (
              <ComboboxEmpty className="flex items-center justify-center p-3">
                <p className="m-0 text-sm text-muted-foreground">{emptyMessage}</p>
              </ComboboxEmpty>
            )
          : renderedGroups.map((item, index) => (
              <FastPickGroup key={item.id || index} {...item} isFirstGroup={index === 0} />
            ))}
      </ComboboxList>
    );
  };
  FastPickInputBox = ({
    placeholder: placeholder,
    isLoading: isLoading,
    prefix: prefix,
    onPrefixDelete: onPrefixDelete,
    onPrefixChange: onPrefixChange,
    buttonText: buttonText,
    onButtonClick: onButtonClick,
    rightAddon: rightAddon,
    inputRef: inputRef,
  }) => {
    var {
        state: { currentInput: currentInput },
      } = useFastPickItemsContext(),
      n = useFeatureManager(),
      p = n.get("codeSearchFeature"),
      enabled = n.get("codeSearchPalette")?.enabled && p != null;
    n = Object.values(fastPickModes).filter((item) => item.title !== "Code Search" || enabled);
    p = React.useRef(null);
    var ref = inputRef ?? p,
      ref2 = React.useRef(-Infinity);
    React.useEffect(() => {
      if (document.hasFocus()) {
        ref.current?.focus();
      }
    }, [ref]);
    inputRef = React.useCallback(
      (event) => {
        if (event.altKey || (event.key !== "Home" && event.key !== "End")) var current = false;
        else {
          var x = event.currentTarget;
          current = x.value;
          var y = x.selectionStart,
            selectionEnd = x.selectionEnd;
          x = x.selectionDirection === "backward" ? (selectionEnd ?? current.length) : (y ?? 0);
          if (event.key === "Home") {
            if (event.shiftKey) {
              event.currentTarget.setSelectionRange(0, x, "backward");
            } else {
              event.currentTarget.setSelectionRange(0, 0);
            }
            event.currentTarget.scrollLeft = 0;
          } else {
            if (event.shiftKey) {
              event.currentTarget.setSelectionRange(x, current.length, "forward");
            } else {
              event.currentTarget.setSelectionRange(current.length, current.length);
            }
            event.currentTarget.scrollLeft =
              event.currentTarget.scrollWidth - event.currentTarget.clientWidth;
          }
          event.preventBaseUIHandler();
          event.preventDefault();
          event.stopPropagation();
          current = true;
        }
        if (!current) {
          if (event.key === "Backspace" && prefix && onPrefixDelete) {
            current = event.currentTarget;
            x = current.selectionStart;
            y = current.selectionEnd;
            if (current.value.length > 0 || (x ?? 0) !== 0 || (y ?? 0) !== 0) {
              ref2.current = performance.now();
            } else {
              current = performance.now();
              if (event.repeat || current - ref2.current < 500) {
                ref2.current = current;
              } else {
                onPrefixDelete();
              }
              event.preventDefault();
            }
          }
        }
      },
      [prefix, onPrefixDelete]
    );
    return (
      <div className="flex items-center w-full h-9 p-1">
        {prefix && (
          <Select
            value={prefix.title}
            onOpenChange={(isOpen) => {
              if (!isOpen && document.hasFocus()) {
                ref.current?.focus();
              }
            }}
            onValueChange={(mode) => {
              if ((mode = fastPickModes[mode])) {
                onPrefixChange?.(mode);
              }
            }}
          >
            <SelectTrigger asChild>
              <Button variant="secondary" size="sm" data-testid="fastpick-prefix-trigger">
                <span className="whitespace-nowrap">{prefix.title}</span>
                <SymbolIcon name="keyboard_arrow_down" size={14} />
              </Button>
            </SelectTrigger>
            <SelectContent placement="bottom-start" offset={4}>
              {n.map((item) => (
                <SelectItem
                  key={item.title}
                  value={item.title}
                  data-testid={`fastpick-prefix-option-${item.title}`}
                >
                  {item.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <ComboboxInputGroup className="relative flex items-center w-full">
          <ComboboxInput
            ref={ref}
            data-testid="fastpick-input"
            data-autofocus="true"
            className="w-full bg-transparent text-foreground border-none outline-none px-2 py-0 no-focus-ring"
            placeholder={placeholder}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoComplete="off"
            onKeyDown={inputRef}
          />
          {isLoading && (
            <div className="absolute right-2 flex items-center justify-center bg-muted pl-2">
              <LoadingSpinner size={16} className="text-muted-foreground" />
            </div>
          )}
        </ComboboxInputGroup>
        {buttonText && onButtonClick && (
          <Button
            size="md"
            variant="primary"
            data-testid="fastpick-submit-button"
            onClick={() => {
              onButtonClick(currentInput);
            }}
            type="button"
          >
            {buttonText}
          </Button>
        )}
        {rightAddon}
      </div>
    );
  };
  FastPick = React.forwardRef(
    (
      {
        inputBoxProps: inputBoxProps,
        emptyMessage: emptyMessage,
        noInitialFocus: noInitialFocus,
        wrapNavigation = false,
        footer: footer,
      },
      ref
    ) => {
      var {
          state: { currentInput: currentInput, renderedGroups: renderedGroups },
          events: { setCurrentInput: setCurrentInput, select: select },
        } = useFastPickItemsContext(),
        filteredItems = React.useRef(null),
        inputRef = inputBoxProps.inputRef ?? filteredItems;
      filteredItems = React.useMemo(
        () =>
          renderedGroups.flatMap((item) => [
            ...item.items.map((item) => item.id),
            ...(item.showMoreCount ? [`fastpick-show-more:${item.id}`] : []),
          ]),
        [renderedGroups]
      );
      var handleKeyDown = React.useCallback(
        (event) => {
          if (event.key === "Enter") {
            if (event.target === inputRef.current) {
              if (event && (event.metaKey || event.ctrlKey)) {
                let highlightedEl = event.currentTarget.querySelector("[data-highlighted]"),
                  itemId = highlightedEl?.dataset.itemId;
                if (itemId) {
                  select(true, itemId);
                } else {
                  highlightedEl?.click();
                }
              } else if (
                inputBoxProps.onEnterWithoutSelection &&
                !event.currentTarget.querySelector("[data-highlighted]")
              )
                inputBoxProps.onEnterWithoutSelection(currentInput);
              event.preventDefault();
            }
            event.stopPropagation();
          }
        },
        [currentInput, inputBoxProps, inputRef, select]
      );
      return (
        <AutocompleteRoot
          open
          inline
          keepHighlight
          value={currentInput}
          onValueChange={(value) => {
            setCurrentInput(value);
          }}
          filteredItems={filteredItems}
          autoHighlight={noInitialFocus ? false : "always"}
          loopFocus={wrapNavigation}
          mode="none"
        >
          <div
            ref={ref}
            data-testid="fastpick"
            className={joinClassNames(
              "agy-fastpick surface-glass bg-muted rounded-xl border border-border",
              "shadow-[0_8px_32px_rgba(0,0,0,0.15),0_0_0_1px_rgba(255,255,255,0.05)]",
              "w-[40rem] max-w-[calc(100vw-24px)] sm:max-w-[95vw] flex flex-col overflow-visible h-fit"
            )}
            onKeyDown={handleKeyDown}
          >
            <div className="box-border">
              <FastPickInputBox {...inputBoxProps} inputRef={inputRef} />
            </div>
            <div className="border-t border-border h-fit rounded-b-xl overflow-hidden">
              <FastPickList emptyMessage={emptyMessage} isLoading={inputBoxProps.isLoading} />
            </div>
            {footer && <div className="border-t border-border">{footer}</div>}
          </div>
        </AutocompleteRoot>
      );
    }
  );
  FastPick.displayName = "FastPick";
  FastPickSessionContext = React.createContext(null);
  FastPickModal = ({
    selectOrClose: selectOrClose,
    items: items,
    scorer: scorer,
    initialInput: initialInput,
    occupyFullWindow: occupyFullWindow,
    onInputChange: onInputChange,
    collapseLargeGroups: collapseLargeGroups,
    collapsedItemCount: collapsedItemCount,
    title: title,
    zClassName = "z-[4800]",
    ...restProps
  }) => {
    var popup = useLegacyContextMenuPopup(),
      container = usePortalContainer(),
      ref2 = React.useRef(null),
      ref3 = React.useRef(null),
      ref = React.useCallback((current) => {
        if ((ref2.current = current))
          ref3.current = current?.parentElement?.closest('[role="dialog"]') ?? null ?? ref3.current;
      }, []),
      context = React.useContext(FastPickSessionContext),
      ref4 = React.useRef(typeof document !== "undefined" ? document.activeElement : null),
      ref5 = React.useRef(false),
      isMobileLayout = useIsMobileLayout(),
      isTouchInput = useIsTouchInput(),
      selectOrClose2 = useVisualViewportHeight(),
      isViewportConstrained = isMobileLayout || selectOrClose2 !== undefined,
      initialFocus = useFeatureManager().get("avatarSpacer") ? 48 : 0,
      finalFocus =
        selectOrClose2 ?? (typeof window !== "undefined" ? window.innerHeight : undefined);
    occupyFullWindow = {
      paddingTop: occupyFullWindow
        ? "0"
        : isViewportConstrained
          ? `max(12px, calc(env(safe-area-inset-top, 0px) + ${initialFocus + 12}px))`
          : "25vh",
    };
    if (selectOrClose2 !== undefined) {
      occupyFullWindow.height = `${selectOrClose2}px`;
      occupyFullWindow.bottom = "auto";
    }
    if (isViewportConstrained && finalFocus !== undefined) {
      occupyFullWindow["--fastpick-max-list-h"] =
        `${Math.max(120, Math.floor(finalFocus - 120 - initialFocus))}px`;
    }
    var modalStackEntry = useModalStackEntry(true, () => {
      ref5.current = true;
      selectOrClose();
    });
    selectOrClose2 = React.useCallback(
      (selectedItem) => {
        ref5.current = false;
        selectOrClose(selectedItem);
      },
      [selectOrClose]
    );
    initialFocus = React.useCallback(
      () => ref2.current?.querySelector('[data-autofocus="true"]') ?? true,
      []
    );
    finalFocus = React.useCallback(
      () =>
        isTouchInput || !ref5.current || context?.isSessionOpenRef.current
          ? false
          : resolveFinalFocusTarget(
              context ? context.openerRef.current : ref4.current,
              ref3.current
            ),
      [isTouchInput, context]
    );
    return (
      <DialogRoot
        open
        onOpenChange={(isOpen, eventDetails) => {
          if (!(isOpen || interceptOverlayDismiss(eventDetails, modalStackEntry, ref2.current))) {
            ref5.current = true;
            selectOrClose();
          }
        }}
      >
        <DialogPortal container={container}>
          {isMobileLayout && (
            <DialogBackdrop className={`fixed inset-0 bg-black/45 ${zClassName}`} />
          )}
          <DialogViewport
            data-testid="fast-pick-viewport"
            className={`${isViewportConstrained ? "fixed" : "absolute"} inset-0 flex justify-center items-start ${zClassName}`}
            style={occupyFullWindow}
          >
            <DialogPopup
              ref={ref}
              initialFocus={initialFocus}
              finalFocus={finalFocus}
              className="outline-none"
            >
              <ContextMenuPopupProvider popup={popup}>
                <FastPickProvider selectOrClose={selectOrClose2}>
                  <FastPickItemsProvider
                    collapseLargeGroups={collapseLargeGroups}
                    collapsedItemCount={collapsedItemCount}
                    items={items}
                    scorer={scorer}
                    initialInput={initialInput}
                    onInputChange={onInputChange}
                  >
                    <div className="flex flex-col gap-2">
                      {title && (
                        <div className="surface-glass px-2.5 py-1 font-medium text-foreground opacity-80 bg-muted border border-border rounded-md shadow-sm w-[40rem] max-w-[calc(100vw-24px)] sm:max-w-[95vw] box-border">
                          {title}
                        </div>
                      )}
                      <FastPick {...restProps} />
                    </div>
                  </FastPickItemsProvider>
                </FastPickProvider>
              </ContextMenuPopupProvider>
            </DialogPopup>
          </DialogViewport>
        </DialogPortal>
      </DialogRoot>
    );
  };
  matchesWordQuery = (text, query) => {
    var textWords = text
        .toLowerCase()
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean),
      queryWords = query
        .toLowerCase()
        .split(/[^\p{L}\p{N}]+/u)
        .filter(Boolean),
      endsWithWordChar = /[\p{L}\p{N}]$/u.test(query);
    return (
      queryWords.length > 0 &&
      queryWords.every((item, index) =>
        textWords.some(
          (item2) =>
            item2 === item ||
            (endsWithWordChar && index === queryWords.length - 1 && item2.startsWith(item))
        )
      )
    );
  };
  isCodeLikeQuery = (query) =>
    query.split(/\s+/).some((item) => /\.[a-z]{1,5}$/i.test(item) || /[a-z][A-Z]|_/.test(item));
  scorer = {
    score: (query, item) => ({
      score: scoreFuzzyMatch(query, item.label),
    }),
    filter: (query, item) => {
      item = item.label;
      if (query.length === 0) query = true;
      else if (item.length === 0) query = false;
      else {
        for (
          var queryIndex = 0, labelIndex = 0;
          labelIndex < item.length && queryIndex < query.length;
        ) {
          if (query[queryIndex].toLowerCase() === item[labelIndex].toLowerCase()) queryIndex++;
          labelIndex++;
        }
        query = queryIndex === query.length;
      }
      return query;
    },
  };
  TRAILING_SLASH_REGEX = /[/\\]+$/;
  ensureTrailingPathSeparator = (path) =>
    TRAILING_SLASH_REGEX.test(path)
      ? path
      : `${path}${/\\/.test(path) || /^[a-zA-Z]:/.test(path) ? "\\" : "/"}`;
  extractPathBasename = (path) => {
    path = path.replace(TRAILING_SLASH_REGEX, "");
    var lastSeparatorIndex = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
    return lastSeparatorIndex >= 0 ? path.substring(lastSeparatorIndex + 1) : path;
  };
  getParentDirectoryPath = (path) => {
    path = path.replace(TRAILING_SLASH_REGEX, "");
    var lastSeparatorIndex = Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\"));
    if (lastSeparatorIndex < 0) return /^[a-zA-Z]:$/.test(path) ? `${path}\\` : "/";
    path = path.substring(0, lastSeparatorIndex);
    return /^[a-zA-Z]:$/.test(path) ? `${path}\\` : path || "/";
  };
  createFolderPickerScorer = (currentPath) => {
    var getRelativeQuery = (query) =>
      query.startsWith(currentPath)
        ? query.substring(currentPath.length).replace(/^[/\\]+/, "")
        : query;
    return {
      score: (query, item) =>
        item._isConfirm || item._isParent || item._isCustom
          ? {
              score: 100,
            }
          : scorer.score(getRelativeQuery(query), item),
      filter: (query, item) =>
        item._isConfirm || item._isParent || item._isCustom
          ? true
          : scorer.filter(getRelativeQuery(query), item),
    };
  };
  InteractiveFolderPicker = ({
    isOpen: isOpen,
    initialPath: initialPath,
    onSelectFolder: onSelectFolder,
    onClose: onClose,
    fetchDirectoryContents: fetchDirectoryContents,
    statPath: statPath,
    createDirectory: createDirectory,
  }) => {
    var [currentPath, setCurrentPath] = React.useState(initialPath),
      [initialInput, handleInputChange] = React.useState(ensureTrailingPathSeparator(initialPath)),
      [isLoading, setIsLoading] = React.useState(false),
      [directoryEntries, setDirectoryEntries] = React.useState([]),
      [dialogState, setDialogState] = React.useState(null),
      [disabled, setDisabled] = React.useState(false),
      ref = React.useRef(null),
      recordError = useRecordError();
    React.useEffect(() => {
      if (dialogState) {
        ref.current?.focus();
      }
    }, [dialogState]);
    React.useEffect(() => {
      if (isOpen) {
        var isActive = true;
        setIsLoading(true);
        fetchDirectoryContents(currentPath)
          .then((result) => {
            if (isActive) {
              setDirectoryEntries(result);
              setIsLoading(false);
            }
          })
          .catch((error) => {
            if (isActive) {
              recordError(
                uiErrorIds.DIRECTORY_READ_FAILED,
                error instanceof Error
                  ? `Failed to fetch directory contents: ${error.message}`
                  : error
              );
              setDirectoryEntries([]);
              setIsLoading(false);
            }
          });
        return () => {
          isActive = false;
        };
      }
    }, [isOpen, currentPath, fetchDirectoryContents, recordError]);
    React.useEffect(() => {
      var trimmedInput = initialInput.trim();
      if (/[/\\]/.test(trimmedInput)) {
        var targetDir = TRAILING_SLASH_REGEX.test(trimmedInput)
          ? trimmedInput.replace(TRAILING_SLASH_REGEX, "") || "/"
          : getParentDirectoryPath(trimmedInput);
        if (targetDir !== currentPath) {
          var timeoutId = setTimeout(() => {
            setCurrentPath(targetDir);
          }, 250);
          return () => clearTimeout(timeoutId);
        }
      }
    }, [initialInput, currentPath]);
    var parentPath = React.useMemo(() => getParentDirectoryPath(currentPath), [currentPath]);
    initialPath = React.useMemo(() => {
      var isRootDir =
          parentPath.replace(TRAILING_SLASH_REGEX, "") ===
          currentPath.replace(TRAILING_SLASH_REGEX, ""),
        parentItem = {
          type: "basic",
          item: {
            id: `parent:${parentPath}`,
            label: "..",
            icon: <SymbolIcon name="arrow_upward" size={16} />,
            _isDir: true,
            _isParent: true,
          },
        },
        items = directoryEntries.map((item) => ({
          type: "basic",
          item: {
            id: item.id,
            label: item.label,
            icon: <SymbolIcon name={item.isDir ? "folder" : "description"} size={16} />,
            _isDir: item.isDir,
          },
        }));
      return [
        {
          id: "confirm-group",
          items: isRootDir ? [] : [parentItem],
        },
        {
          id: "contents-group",
          items: items,
        },
      ];
    }, [directoryEntries, currentPath, parentPath]);
    var navigateToDirectory = React.useCallback((dirPath) => {
        setCurrentPath(dirPath);
        handleInputChange(ensureTrailingPathSeparator(dirPath));
      }, []),
      resolveOrPromptDirectory = React.useCallback(
        async (rawPath, onValidPath) => {
          let path = rawPath.trim();
          if (path)
            if (statPath && createDirectory) {
              try {
                var pathStat = await statPath(path);
              } catch {
                undefined;
                pathStat = {
                  exists: false,
                  isDirectory: false,
                };
              }
              if (pathStat.exists) {
                if (pathStat.isDirectory) onValidPath(path);
                else
                  setDialogState({
                    path: path,
                    mode: "error",
                    message: `A file already exists at ${path}.`,
                  });
              } else {
                var folderName = extractPathBasename(path);
                onValidPath = (rawPath = isWindowsPlatform)
                  ? WINDOWS_INVALID_FILE_CHARS
                  : UNIX_INVALID_FILE_CHARS;
                if (!folderName || folderName.length === 0 || /^\s+$/.test(folderName))
                  var isValidFolderName = false;
                else {
                  onValidPath.lastIndex = 0;
                  isValidFolderName = !(
                    onValidPath.test(folderName) ||
                    (rawPath && WINDOWS_FORBIDDEN_NAMES.test(folderName)) ||
                    folderName === "." ||
                    folderName === ".." ||
                    (rawPath && folderName[folderName.length - 1] === ".") ||
                    (rawPath && folderName.length !== folderName.trim().length) ||
                    folderName.length > 255
                  );
                }
                if (isValidFolderName) {
                  try {
                    let parentDirectoryPath = getParentDirectoryPath(path),
                      parentStat = await statPath(parentDirectoryPath);
                    if (parentStat.exists && !parentStat.isDirectory) {
                      setDialogState({
                        path: path,
                        mode: "error",
                        message: `Can\u2019t create this path \u2014 \u201c${extractPathBasename(parentDirectoryPath)}\u201d is a file, not a folder.`,
                      });
                      return;
                    }
                  } catch {}
                  setDialogState({
                    path: path,
                    mode: "confirm",
                    message: `The folder \u201c${folderName}\u201d does not exist. Would you like to create it?`,
                  });
                } else
                  setDialogState({
                    path: path,
                    mode: "error",
                    message: `\u201c${folderName}\u201d isn\u2019t a valid folder name.`,
                  });
              }
            } else onValidPath(path);
        },
        [statPath, createDirectory]
      ),
      confirmCreateDirectory = React.useCallback(async () => {
        if (dialogState && createDirectory) {
          var path = dialogState.path;
          setDisabled(true);
          try {
            await createDirectory(path);
            setDisabled(false);
            setDialogState(null);
            onSelectFolder(path);
            onClose();
          } catch (error) {
            undefined;
            setDisabled(false);
            recordError(
              uiErrorIds.DIRECTORY_CREATE_FAILED,
              error instanceof Error
                ? `Failed to create directory ${path}: ${error.message}`
                : error
            );
            setDialogState({
              path: path,
              mode: "error",
              message:
                (error instanceof Error &&
                  stripErrorId(error.message)
                    .replace(/^\[[^\]]+\]\s*/, "")
                    .trim()) ||
                "Failed to create folder. Please try again.",
            });
          }
        }
      }, [dialogState, createDirectory, onSelectFolder, onClose, recordError]),
      selectOrClose = React.useCallback(
        (selectedItem) => {
          if (selectedItem) {
            if (selectedItem.id === `confirm:${currentPath}`) {
              onSelectFolder(currentPath);
              onClose();
            } else if (selectedItem.id === `parent:${parentPath}`) navigateToDirectory(parentPath);
            else {
              var entry = directoryEntries.find((item) => item.id === selectedItem.id);
              if (entry) {
                if (entry.isDir) {
                  navigateToDirectory(entry.id);
                } else {
                  onSelectFolder(entry.id);
                  onClose();
                }
              } else {
                onClose();
              }
            }
          } else onClose();
        },
        [currentPath, directoryEntries, navigateToDirectory, onClose, onSelectFolder, parentPath]
      ),
      scorer = React.useMemo(() => createFolderPickerScorer(currentPath), [currentPath]);
    return isOpen ? (
      dialogState ? (
        <div className="absolute inset-0 z-[5100]">
          <div
            ref={ref}
            tabIndex={-1}
            className="absolute inset-0 z-50 flex items-center justify-center outline-none"
            onKeyDown={(event) => {
              if (dialogState.mode === "confirm" && event.key === "Enter") {
                event.preventDefault();
                confirmCreateDirectory();
              } else {
                if (event.key === "Escape") {
                  event.preventDefault();
                  event.stopPropagation();
                  setDialogState(null);
                }
              }
            }}
          >
            <div className="surface-opaque w-[36rem] max-w-[90%] rounded-lg border border-border bg-muted shadow-xl">
              <div className="flex items-start gap-2 border-b border-border px-4 py-3">
                <SymbolIcon
                  name={dialogState.mode === "confirm" ? "create_new_folder" : "error"}
                  size={18}
                />
                <span className="text-foreground">{dialogState.message}</span>
              </div>
              <div className="px-4 py-3">
                <div className="truncate rounded-md border border-border bg-background px-3 py-2 text-foreground">
                  {dialogState.path}
                </div>
              </div>
              <div className="flex justify-end gap-2 px-4 py-3">
                {dialogState.mode === "confirm" ? (
                  <>
                    <Button
                      size="md"
                      variant="secondary"
                      onClick={() => setDialogState(null)}
                      disabled={disabled}
                      type="button"
                    >
                      Cancel
                    </Button>
                    <Button
                      size="md"
                      variant="primary"
                      onClick={() => void confirmCreateDirectory()}
                      disabled={disabled}
                      type="button"
                    >
                      {disabled ? "Creating\u2026" : "OK"}
                    </Button>
                  </>
                ) : (
                  <Button
                    size="md"
                    variant="secondary"
                    onClick={() => setDialogState(null)}
                    type="button"
                  >
                    Back
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <FastPickModal
          items={initialPath}
          zClassName="z-[5100]"
          selectOrClose={selectOrClose}
          inputBoxProps={{
            placeholder: "Type absolute path or navigate folders...",
            isLoading: isLoading,
            buttonText: "OK",
            onButtonClick: (inputValue) => {
              inputValue = inputValue.trim() || currentPath;
              resolveOrPromptDirectory(inputValue, (resolvedPath) => {
                onSelectFolder(resolvedPath);
                onClose();
              });
            },
            onEnterWithoutSelection: (inputValue) => {
              inputValue = inputValue.trim() || currentPath;
              resolveOrPromptDirectory(inputValue, navigateToDirectory);
            },
          }}
          initialInput={initialInput}
          onInputChange={handleInputChange}
          scorer={scorer}
          noInitialFocus
        />
      )
    ) : null;
  };
  InteractiveFolderPickerHost = () => {
    var { activeFolderPicker: activeFolderPicker, setActiveFolderPicker: setActiveFolderPicker } =
        useInteractiveFolderPicker(),
      handleSelectFolder = React.useCallback(
        (folderPath) => {
          activeFolderPicker?.resolve(folderPath);
          setActiveFolderPicker(null);
        },
        [activeFolderPicker, setActiveFolderPicker]
      ),
      handleClose = React.useCallback(() => {
        activeFolderPicker?.resolve(undefined);
        setActiveFolderPicker(null);
      }, [activeFolderPicker, setActiveFolderPicker]);
    return activeFolderPicker ? (
      <InteractiveFolderPicker
        key={activeFolderPicker.options.initialPath}
        isOpen={!!activeFolderPicker}
        initialPath={activeFolderPicker.options.initialPath}
        onSelectFolder={handleSelectFolder}
        onClose={handleClose}
        fetchDirectoryContents={activeFolderPicker.options.fetchDirectoryContents}
        statPath={activeFolderPicker.options.statPath}
        createDirectory={activeFolderPicker.options.createDirectory}
      />
    ) : null;
  };
  RESET_ONBOARDING_COMMAND = {
    id: "devTooling.resetOnboarding",
    label: "Developer: Reset Onboarding",
  };
  RESET_NUX_COMMAND = {
    id: "devTooling.resetNux",
    label: "Developer: Reset NUX",
  };
  FocusInputCommandHandler = () => {
    var { getActiveEditor: getActiveEditor } = React.useContext(InputRegistryContext),
      handleFocusInput = React.useCallback(() => {
        var activeEditor = getActiveEditor();
        if (activeEditor) {
          activeEditor.focus();
          var _rootElement = activeEditor._rootElement;
          if (
            _rootElement &&
            activeEditor._editable &&
            !_rootElement.contains(document.activeElement)
          ) {
            _rootElement.focus({
              preventScroll: true,
            });
          }
          requestAnimationFrame(() => {
            var _rootElement = activeEditor._rootElement,
              activeElement = document.activeElement;
            if (!_rootElement || !_rootElement.contains(activeElement)) {
              let activeHtmlElement = activeElement instanceof HTMLElement ? activeElement : null,
                closestLexicalEditor = activeHtmlElement?.closest("[data-lexical-editor]");
              console.debug("[FocusInput] focus() did not land", {
                hasRoot: _rootElement != null,
                rootConnected: _rootElement?.isConnected ?? false,
                rootVisible: _rootElement != null && _rootElement.offsetParent != null,
                editable: activeEditor._editable,
                contentEditable: _rootElement?.contentEditable,
                hasFocus: document.hasFocus(),
                activeElement: activeHtmlElement
                  ? `${activeHtmlElement.tagName}#${activeHtmlElement.id}.${activeHtmlElement.className}`.slice(
                      0,
                      120
                    )
                  : (activeElement?.nodeName ?? "null"),
                activeTestId:
                  activeHtmlElement?.closest("[data-testid]")?.getAttribute("data-testid") ?? null,
                activeInOtherEditor:
                  closestLexicalEditor != null && closestLexicalEditor !== _rootElement,
              });
            }
          });
        } else console.debug("[FocusInput] no active editor to focus");
      }, [getActiveEditor]);
    useCommandHandler("focusInput", handleFocusInput);
    return null;
  };
  NavigationCommandHandlers = () => {
    var navigateBack = useNavigateBack(),
      navigateForward = useNavigateForward();
    useCommandHandler("goBack", navigateBack);
    useCommandHandler("goForward", navigateForward);
    return null;
  };
  NewTerminalTabCommandHandler = () => {
    var panelScope = usePanelScope(),
      activeCascadeId = useActiveCascadeId(),
      terminalFeatureConfig = useTerminalFeatureConfig(activeCascadeId),
      openAuxTab = useOpenAuxTab(),
      terminalScope = useTerminalScope(panelScope),
      createTerminal = useCreateTerminal(
        activeCascadeId || "",
        terminalScope.available ? terminalScope.viewKey : undefined
      ),
      terminalSurface = useTerminalSurface(),
      dispatch = useDispatch(),
      setTabSearchParam = useSetTabSearchParam(),
      { logEvent: logEvent } = useLogEvent(),
      openTerminalAuxTab = React.useCallback(() => {
        openAuxTab(
          {
            type: "terminal",
            terminal: {
              conversationId: activeCascadeId || "",
            },
          },
          "terminal",
          {
            source: "new_terminal_command",
          }
        );
      }, [openAuxTab, activeCascadeId]),
      handleOpenNewTerminalTab = React.useCallback(async () => {
        if (panelScope)
          if (terminalSurface === "auxPane" || terminalSurface === "bottomPanel") {
            if (terminalScope.available) {
              if (terminalSurface === "auxPane") {
                dispatch(
                  setSidePanelOpen({
                    panelScope: panelScope,
                    isOpen: true,
                  })
                );
              } else {
                dispatch(
                  setBottomPanelOpen({
                    panelScope: panelScope,
                    open: true,
                  })
                );
              }
              var terminal = await createTerminal();
              if (terminal) {
                logEvent(analyticsEvents.OPEN_AUX_PANE_TAB, {
                  extra: {
                    tabType: "terminal",
                    source: "new_terminal_command",
                  },
                });
                if (terminalSurface !== "bottomPanel") {
                  setTabSearchParam(getTerminalTabId(terminal.terminalId));
                  dispatch(
                    setSidePanelOpen({
                      panelScope: panelScope,
                      isOpen: true,
                    })
                  );
                }
              }
            }
          } else {
            openTerminalAuxTab();
            await createTerminal();
          }
      }, [
        panelScope,
        terminalSurface,
        terminalScope.available,
        openTerminalAuxTab,
        createTerminal,
        setTabSearchParam,
        dispatch,
        logEvent,
      ]);
    useCommandHandler(
      panelScope && terminalFeatureConfig ? "openNewTerminalTab" : undefined,
      handleOpenNewTerminalTab
    );
    return null;
  };
  OpenSettingsCommandHandler = () => {
    var openScopedSettings = useOpenScopedSettings();
    useCommandHandler("settings.open", openScopedSettings);
    return null;
  };
  SplitTerminalCommandHandler = () => {
    var panelScope = usePanelScope(),
      activeCascadeId = useActiveCascadeId(),
      terminalFeatureConfig = useTerminalFeatureConfig(activeCascadeId),
      openAuxTab = useOpenAuxTab(),
      terminalStore = useTerminalStore(),
      effectiveProjectId = useEffectiveProjectId(),
      dispatch = useDispatch(),
      terminalSurface = useTerminalSurface(),
      store = useStore(),
      getTabSearchParam = useGetTabSearchParam(),
      setTabSearchParam = useSetTabSearchParam(),
      terminalScope = useTerminalScope(panelScope),
      availableTerminalScope = terminalScope.available ? terminalScope : undefined,
      createTerminal = useCreateTerminal(
        terminalScope.conversationId ?? "",
        availableTerminalScope?.viewKey
      ),
      openBottomTerminalPanel = useOpenBottomTerminalPanel(),
      recordError = useRecordError(),
      openTerminalAuxTab = React.useCallback(() => {
        openAuxTab(
          {
            type: "terminal",
            terminal: {
              conversationId: activeCascadeId || "",
            },
          },
          "terminal"
        );
      }, [openAuxTab, activeCascadeId]),
      handleCreateSplitTerminal = React.useCallback(async () => {
        if (panelScope)
          if (terminalSurface === "bottomPanel") {
            if (terminalScope.available) {
              if (selectIsBottomPanelOpen(store.getState(), panelScope)) {
                try {
                  await Promise.all([
                    loadConversationTerminals(terminalStore, terminalScope.conversationId),
                    ensureWorkspaceTerminalsLoaded(terminalStore, terminalScope.envKey),
                  ]);
                } catch (error) {
                  recordError(uiErrorIds.TERMINAL_RESTORE_FAILED, error);
                  return;
                }
                if (!selectIsBottomPanelOpen(store.getState(), panelScope)) return;
              } else if (!(await openBottomTerminalPanel(terminalScope, "keybinding"))) return;
              var { activeGroup: activeGroup } = getTerminalSplitGroups(
                terminalStore,
                terminalScope,
                terminalStore.getViewActiveTerminalId(terminalScope.viewKey)
              );
              if (activeGroup) {
                await terminalStore.split(terminalScope, activeGroup);
              } else {
                await createTerminal();
              }
            }
          } else if (terminalSurface === "auxPane") {
            if (terminalScope.available) {
              var tabSearchParam = getTabSearchParam(),
                sidePanelV2Pane = getSidePanelV2Pane(store.getState().sidePanelV2, panelScope),
                viewActiveTerminalId = terminalStore.getViewActiveTerminalId(terminalScope.viewKey),
                { groups: groups } = getTerminalSplitGroups(terminalStore, terminalScope),
                viewActiveGroupKey = viewActiveTerminalId
                  ? groups.find((item) => item.memberIds.includes(viewActiveTerminalId))?.groupKey
                  : undefined,
                activeTabId =
                  tabSearchParam ??
                  sidePanelV2Pane?.activeTabId ??
                  (viewActiveGroupKey ? getTerminalTabId(viewActiveGroupKey) : undefined),
                targetTerminalKey = activeTabId ? parseTerminalTabId(activeTabId) : undefined;
              if (targetTerminalKey) {
                var targetGroup = groups.find(
                  (item) =>
                    item.groupKey === targetTerminalKey ||
                    item.memberIds.includes(targetTerminalKey)
                );
                if (targetGroup) {
                  var splitResult = await terminalStore.split(terminalScope, targetGroup);
                  if (splitResult) {
                    dispatch(
                      setSidePanelOpen({
                        panelScope: panelScope,
                        isOpen: true,
                      })
                    );
                    var terminalGroupKey = resolveTerminalGroupKey(
                      splitResult,
                      terminalStore.splitGroupProvider.getState()
                    );
                    if (!(
                      terminalGroupKey === targetTerminalKey &&
                      (tabSearchParam || sidePanelV2Pane?.activeTabId)
                    )) {
                      setTabSearchParam(getTerminalTabId(terminalGroupKey));
                    }
                  }
                }
              }
            }
          } else {
            activeGroup = activeCascadeId || "";
            var scope = terminalStore.getScope(activeGroup),
              activeTerminalId =
                scope === "project"
                  ? (terminalStore.projectActiveTerminalIdProviders
                      .get(effectiveProjectId || "")
                      ?.getState() ?? null)
                  : (terminalStore.activeIdProviders.get(activeGroup)?.getState() ?? null),
              activeTerminal =
                activeTerminalId === null
                  ? undefined
                  : (scope === "project"
                      ? getProjectTerminals(terminalStore, effectiveProjectId || "")
                      : getConversationTerminals(terminalStore, activeGroup)
                    ).find((item) => item.terminalId === activeTerminalId);
            openTerminalAuxTab();
            await (activeTerminal
              ? terminalStore.splitTerminal(activeTerminal, availableTerminalScope?.viewKey)
              : createTerminal());
          }
      }, [
        panelScope,
        terminalSurface,
        terminalScope,
        availableTerminalScope,
        store,
        activeCascadeId,
        terminalStore,
        effectiveProjectId,
        openTerminalAuxTab,
        createTerminal,
        getTabSearchParam,
        setTabSearchParam,
        dispatch,
        openBottomTerminalPanel,
        recordError,
      ]);
    useCommandHandler(
      panelScope && terminalFeatureConfig ? "createSplitTerminal" : undefined,
      handleCreateSplitTerminal
    );
    return null;
  };
  useIsSidePanelOpen = (scopeOverride) => {
    var panelScope = usePanelScope(),
      effectiveScope = scopeOverride ?? panelScope;
    return useSelector((state) => {
      if (!state?.sidePanel) return false;
      var isOpen = false;
      if (effectiveScope?.kind === "cascadeId") {
        isOpen = selectIsConversationPaneOpen(state, effectiveScope.cascadeId);
      } else {
        if (effectiveScope?.kind === "newConversation") {
          isOpen =
            state.sidePanel.newConversationPanes[effectiveScope.projectId]?.isPaneOpen ?? false;
        } else {
          if (effectiveScope?.kind === "home") {
            isOpen = state.sidePanel.homePane?.isPaneOpen ?? false;
          } else {
            if (effectiveScope?.kind === "customView") {
              isOpen = (isOpen = effectiveScope.viewId)
                ? (state.sidePanel.customViewPanes[isOpen]?.isPaneOpen ?? false)
                : false;
            }
          }
        }
      }
      return isOpen;
    });
  };
  useGetIsSidePanelOpen = () => {
    var store = useStore();
    return React.useCallback(
      (panelScope) => {
        var state = store.getState();
        return panelScope && state?.sidePanel ? selectIsSidePanelOpen(state, panelScope) : false;
      },
      [store]
    );
  };
  EMPTY_SPLIT_GROUPS_MAP = new Map();
  EMPTY_TERMINAL_TABS = [];
  ToggleBottomPaneCommandHandler = () => {
    useToggleBottomPaneCommand();
    return null;
  };
  useIsSidebarModal = () => {
    var sidebarConfig = useFeatureManager().get("sidebarComponent"),
      viewportBreakpoint = useViewportBreakpoint();
    return sidebarConfig?.layout === "RESPONSIVE"
      ? viewportBreakpoint < 2
      : sidebarConfig?.layout === "MODAL";
  };
  SidebarOpenContext = React.createContext(null);
  SidebarOpenContextProvider = ({ children: children }) => {
    var dispatch = useDispatch(),
      latestRef4 = useLatestRef4(useSidebarDisplacesAuxPane()),
      getPanelScope = useGetPanelScope(),
      toggleSidebar = React.useCallback(() => {
        var panelScope = getPanelScope();
        if (latestRef4.current && panelScope) {
          dispatch(
            setSidePanelOpen({
              panelScope: panelScope,
              isOpen: false,
            })
          );
          dispatch(setIsOpenInternal(true));
        } else {
          dispatch(toggleIsOpenInternal());
        }
      }, [dispatch, getPanelScope, latestRef4]),
      value = React.useMemo(
        () => ({
          toggleSidebar: toggleSidebar,
        }),
        [toggleSidebar]
      );
    return <SidebarOpenContext.Provider value={value}>{children}</SidebarOpenContext.Provider>;
  };
  useSidebarOpenContext = () => {
    var context = React.useContext(SidebarOpenContext);
    if (!context)
      throw Error("useSidebarOpenContext must be used within a SidebarOpenContextProvider");
    return context;
  };
  ToggleSidebarCommandHandler = () => {
    var { toggleSidebar: toggleSidebar } = useSidebarOpenContext();
    useCommandHandler("sidebar.toggleSidebar", toggleSidebar);
    return null;
  };
  SettingsSyncedStateContext = React.createContext(null);
  SettingsSyncedStateProvider = ({
    children: children,
    settingsSyncedState: settingsSyncedState,
  }) => (
    <SettingsSyncedStateContext.Provider value={settingsSyncedState ?? null}>
      {children}
    </SettingsSyncedStateContext.Provider>
  );
  useSettingsSyncedState = () => {
    var context = React.useContext(SettingsSyncedStateContext);
    if (!context)
      throw Error("useSettingsSyncedState must be used within a SettingsSyncedStateProvider");
    return context;
  };
  useThemeMode = () => {
    var { themeModeProvider: themeModeProvider } = useSettingsSyncedState();
    return useStoreState(themeModeProvider);
  };
  useUpdateThemeMode = () => {
    var { themeModeProvider: themeModeProvider } = useSettingsSyncedState();
    return themeModeProvider.pushUpdate;
  };
  equalityFn2 = (prevSeeds, nextSeeds) =>
    prevSeeds === nextSeeds
      ? true
      : prevSeeds && nextSeeds
        ? prevSeeds.background === nextSeeds.background &&
          prevSeeds.foregroundOverride === nextSeeds.foregroundOverride &&
          prevSeeds.primary === nextSeeds.primary &&
          prevSeeds.primaryForegroundOverride === nextSeeds.primaryForegroundOverride &&
          prevSeeds.codeForegroundOverride === nextSeeds.codeForegroundOverride
        : false;
  useCustomThemeSeeds = (colorScheme) => {
    var { customThemeSeedsProvider: customThemeSeedsProvider } = useSettingsSyncedState();
    return useObservableSelector(customThemeSeedsProvider, {
      selector: (themeSeeds) => (colorScheme === "light" ? themeSeeds.light : themeSeeds.dark),
      equalityFn: equalityFn2,
    });
  };
  useUpdateCustomThemeSeeds = (colorScheme) => {
    var { customThemeSeedsProvider: customThemeSeedsProvider } = useSettingsSyncedState();
    return (seeds) => {
      var state = customThemeSeedsProvider.getState();
      customThemeSeedsProvider.pushUpdate({
        ...state,
        [colorScheme]: create(CustomThemeSeedsSchema, seeds),
      });
    };
  };
  options8 = ["system", "inter", "google-sans"];
  THEME_FONTS_STYLESHEET_URL = trustedResourceUrl`https://fonts.googleapis.com/css2?family=Google+Sans:ital,wght@0,400..700;1,400..700&family=Google+Sans+Code:ital,wght@0,300..800;1,300..800&family=Google+Sans+Flex:ROND,opsz,slnt,wdth,wght@0..100,6..144,-10..0,92..100,100..1000&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap`;
  INTER_FONT_FAMILY_NAMES = ["inter"];
  GOOGLE_SANS_FONT_FAMILY_NAMES = ["google sans flex", "google sans"];
  INTER_FONT_FACES = [
    '400 14px "Inter"',
    '500 14px "Inter"',
    '600 14px "Inter"',
    '700 14px "Inter"',
    'italic 400 14px "Inter"',
  ];
  GOOGLE_SANS_FLEX_FONT_FACES = [
    '350 14px "Google Sans Flex"',
    '450 14px "Google Sans Flex"',
    '550 14px "Google Sans Flex"',
    '650 14px "Google Sans Flex"',
  ];
  fontLinkLoadStateMap = new WeakMap();
  LEGACY_LIGHT_THEME_SEEDS = {
    background: "#F9F9F9",
    foreground: "#101010",
    primary: "#007acc",
  };
  LEGACY_DARK_THEME_SEEDS = {
    background: "#101010",
    foreground: "#cccccc",
    primary: "#007acc",
  };
  defaults = {
    background: "#FFFFFF",
    foreground: "#0A0A0C",
    primary: "#2F75C3",
  };
  defaults2 = {
    background: "#070708",
    foreground: "#FFFFFF",
    primary: "#2F71E3",
  };
  DEFAULT_THEME_NAMES = {
    light: ["", "Default", "Default Light"],
    dark: ["", "Default", "Default Dark"],
  };
  __S.agc = {
    light: {},
    dark: {},
  };
  THEME_PRESET_TOKEN_MAPPINGS = [
    {
      key: "link",
      tokens: ["--link"],
    },
    {
      key: "success",
      tokens: ["--success"],
    },
    {
      key: "warning",
      tokens: ["--warning"],
    },
    {
      key: "error",
      tokens: ["--error"],
    },
    {
      key: "homeGlow",
      tokens: ["--home-glow"],
    },
    {
      key: "sidebar",
      strongKey: "sidebarStrong",
      tokens: ["--sidebar", "--shell"],
    },
    {
      key: "card",
      strongKey: "cardStrong",
      tokens: ["--card", "--glass"],
    },
    {
      key: "border",
      strongKey: "borderStrong",
      tokens: ["--border"],
    },
    {
      key: "cardBorder",
      strongKey: "cardBorderStrong",
      tokens: ["--card-border", "--glass-border"],
    },
  ];
  selectedTypeface = getUrlTypefaceParam();
  activeThemePresets = {
    light: undefined,
    dark: undefined,
  };
  themeStorageRefCount = 0;
  themeProviderMountCount = 0;
  typefaceChangeListeners = new Set();
  themePresetChangeListeners = new Set();
  fontFamily = "";
  hostFontFamilyOverride = "";
  fontLoadRequestId = 0;
  lastAppliedThemeArgs = null;
  THEME_PRESET_PALETTES = new Map([
    [
      "onyx",
      {
        light: {
          "--background": ["#FFFFFF", "#FFFFFF"],
          "--foreground": ["#0A0A0C", "#000000"],
          "--primary": ["#2F75C3", "#2560A3"],
          "--primary-foreground": ["#FFFFFF", "#FFFFFF"],
          "--shell": ["#FAFAFA", "#F3F3F3"],
          "--sidebar": ["#FAFAFA", "#F3F3F3"],
          "--sidebar-secondary": ["rgb(10 10 12 / 0.075)", "rgb(10 10 12 / 0.115)"],
          "--sidebar-muted": ["rgb(10 10 12 / 0.042)", "rgb(10 10 12 / 0.07)"],
          "--secondary": ["rgb(10 10 12 / 0.06)", "rgb(10 10 12 / 0.095)"],
          "--secondary-foreground": ["#3F3F46", "#27272A"],
          "--muted": ["rgb(10 10 12 / 0.038)", "rgb(10 10 12 / 0.06)"],
          "--muted-foreground": ["#71717A", "#52525B"],
          "--placeholder": ["#8E8E95", "#71717A"],
          "--card": ["#FFFFFF", "#FFFFFF"],
          "--card-border": ["rgb(10 10 12 / 0.07)", "rgb(10 10 12 / 0.12)"],
          "--border": ["rgb(10 10 12 / 0.06)", "rgb(10 10 12 / 0.11)"],
          "--glass": ["#FFFFFF", "#FFFFFF"],
          "--glass-border": ["rgb(10 10 12 / 0.065)", "rgb(10 10 12 / 0.115)"],
          "--glass-highlight": ["rgb(255 255 255 / 1)", "rgb(255 255 255 / 1)"],
          "--scrim": ["rgb(10 10 12 / 0.28)", "rgb(10 10 12 / 0.38)"],
        },
        dark: {
          "--background": ["#070708", "#050507"],
          "--foreground": ["#FFFFFF", "#FFFFFF"],
          "--primary": ["#2F71E3", "#2F71E3"],
          "--primary-foreground": ["#FFFFFF", "#FFFFFF"],
          "--shell": ["#111114", "#121216"],
          "--sidebar": ["#111114", "#121216"],
          "--sidebar-secondary": ["rgb(255 255 255 / 0.09)", "rgb(255 255 255 / 0.135)"],
          "--sidebar-muted": ["rgb(255 255 255 / 0.048)", "rgb(255 255 255 / 0.08)"],
          "--secondary": ["rgb(255 255 255 / 0.075)", "rgb(255 255 255 / 0.115)"],
          "--secondary-foreground": ["#BCBDC6", "#EAEBF1"],
          "--muted": ["rgb(255 255 255 / 0.042)", "rgb(255 255 255 / 0.068)"],
          "--muted-foreground": ["#87888F", "#A8A9B2"],
          "--placeholder": ["#636470", "#888990"],
          "--card": ["#131317", "#17171C"],
          "--card-border": ["rgb(255 255 255 / 0.08)", "rgb(255 255 255 / 0.13)"],
          "--border": ["rgb(255 255 255 / 0.06)", "rgb(255 255 255 / 0.11)"],
          "--glass": ["#131317", "#16161A"],
          "--glass-border": ["rgb(255 255 255 / 0.085)", "rgb(255 255 255 / 0.14)"],
          "--glass-highlight": ["rgb(255 255 255 / 0.085)", "rgb(255 255 255 / 0.12)"],
          "--scrim": ["rgb(0 0 0 / 0.64)", "rgb(0 0 0 / 0.76)"],
        },
      },
    ],
  ]);
  darkOnyxShellMixPercents = ["4%", "4.6%"];
  darkOnyxCardMixPercents = ["4.8%", "6.6%"];
  darkOnyxFrameMixPercents = ["2.4%", "3%"];
  darkOnyxWellMixPercents = ["4%", "4.6%"];
  darkOnyxRaisedMixPercents = ["5.6%", "7%"];
  darkOnyxSelectedMixPercents = ["9.6%", "11%"];
  darkOnyxKeyMixPercents = ["11.4%", "13%"];
  lightOnyxShellMixPercents = ["2%", "4.8%"];
  lightOnyxFrameMixPercents = ["2.4%", "4.8%"];
  DARK_FOREGROUND_MIX_PERCENTS = {
    secondary: ["73%", "91%"],
    muted: ["51%", "65%"],
    placeholder: ["37%", "52%"],
  };
  LIGHT_FOREGROUND_MIX_PERCENTS = {
    secondary: ["78%", "88%"],
    muted: ["57%", "70%"],
    placeholder: ["45%", "57%"],
  };
  lightOnyxSelectedColors = [
    "color-mix(in srgb, var(--foreground) 6.5%, var(--sidebar))",
    "color-mix(in srgb, var(--foreground) 10%, var(--sidebar))",
  ];
  LIGHT_ONYX_SURFACE_TOKENS = {
    "--onyx-frame": "#F9F9F9",
    "--onyx-well": "rgb(10 10 12 / 0.055)",
    "--onyx-raised": "#FFFFFF",
    "--onyx-selected": lightOnyxSelectedColors[0],
    "--onyx-key": "#FFFFFF",
  };
  DARK_ONYX_SURFACE_TOKENS = {
    "--onyx-frame": "#0D0D11",
    "--onyx-well": "#111115",
    "--onyx-raised": "#15151A",
    "--onyx-selected": "#1F1F24",
    "--onyx-key": "#24252A",
  };
  ONYX_SURFACE_TOKEN_KEYS = [...Object.keys(LIGHT_ONYX_SURFACE_TOKENS)];
  VSCODE_CHART_COLOR_NAMES = "blue yellow green purple red orange".split(" ");
  LIGHT_DIFF_INSERTED_LINE_BG = "#66e87b1f";
  LIGHT_DIFF_REMOVED_LINE_BG = "#f5918233";
  LIGHT_DIFF_INSERTED_TEXT_BG = "#66e87b38";
  LIGHT_DIFF_REMOVED_TEXT_BG = "#f5918240";
  DARK_DIFF_INSERTED_LINE_BG = "#1e863829";
  DARK_DIFF_REMOVED_LINE_BG = "#ff00001f";
  DARK_DIFF_INSERTED_TEXT_BG = "#1e86383c";
  DARK_DIFF_REMOVED_TEXT_BG = "#ff000034";
  normalizeHexColor = (hexColor) => {
    var strippedHex = hexColor.startsWith("#") ? hexColor.slice(1) : hexColor;
    return strippedHex.length === 3
      ? "#" +
          strippedHex
            .split("")
            .map((item) => item + item)
            .join("")
      : hexColor.startsWith("#")
        ? hexColor
        : `#${hexColor}`;
  };
  DARK_SELECTION_ALPHAS = {
    selection: 0.4,
    commentAnchor: 0.24,
  };
  LIGHT_SELECTION_ALPHAS = {
    selection: 0.34,
    commentAnchor: 0.2,
  };
  getRelativeLuminance2 = (hexColor) => {
    var normalizedHex = normalizeHexColor(hexColor),
      linearizeChannel = (channel) =>
        channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    hexColor = linearizeChannel(parseInt(normalizedHex.slice(1, 3), 16) / 255);
    var linearGreen = linearizeChannel(parseInt(normalizedHex.slice(3, 5), 16) / 255);
    normalizedHex = linearizeChannel(parseInt(normalizedHex.slice(5, 7), 16) / 255);
    return hexColor * 0.2126 + linearGreen * 0.7152 + normalizedHex * 0.0722;
  };
  activeThemeContrast = 1;
  fontSize = 14;
  useOsColorScheme = () => {
    var [isDark, setIsDark] = React.useState(() => getIsOsDark());
    React.useEffect(() => {
      var handleChange = () => {
        setIsDark(getIsOsDark());
      };
      setIsDark(getIsOsDark());
      if (typeof window !== "undefined" && window.matchMedia) {
        var mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", handleChange);
      }
      return () => {
        mediaQuery?.removeEventListener("change", handleChange);
      };
    }, []);
    return isDark ? "dark" : "light";
  };
  DEFAULT_PINNED_AUX_TABS = [];
  noopExternalStoreSubscribe = () => () => {};
  EMPTY_PINNED_AUX_TABS = [];
  id2 = `${tabIdPrefixes.customView}chiefOfStaffDashboard`;
  noopAuxDashboardSubscribe = () => () => {};
  useCloseAuxPaneTab = () => {
    var dispatch = useDispatch(),
      setTabSearchParam = useSetTabSearchParam(),
      panelScope = usePanelScope(),
      store = useStore(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      context = React.useContext(TerminalStoreContext),
      { logEvent: logEvent } = useLogEvent(),
      latestRef4 = useLatestRef4(logEvent),
      latestRef42 = useLatestRef4(useTabSearchParam()),
      latestRef43 = useLatestRef4(
        useAuxPaneTerminalTabs(isAuxPaneRedesignEnabled ? panelScope : undefined)
      );
    ({ pins: logEvent } = useAuxPanePinnedTabs());
    logEvent = useResolvedPinnedAuxTabs(panelScope, logEvent);
    var latestRef44 = useLatestRef4(logEvent),
      closeSidePanel = useCloseSidePanel(),
      latestRef45 = useLatestRef4(useFeatureManager());
    return React.useCallback(
      (tabId2, tabId3) => {
        if (panelScope)
          if (isAuxPaneRedesignEnabled) {
            let displayedPinnedIds = new Set(latestRef44.current.map((item) => item.id));
            if (!displayedPinnedIds.has(tabId2)) {
              var panelScope2 = store.getState(),
                pane = getSidePanelV2Pane(panelScope2.sidePanelV2, panelScope),
                inheritedTabs = selectInheritedBrowserTabs(panelScope2, panelScope),
                paneTabs = latestRef43.current,
                allTabs = paneTabs.tabs,
                scope = paneTabs.closeTab,
                auxPaneTabCapabilities = getAuxPaneTabCapabilities(latestRef45.current);
              paneTabs = (pane?.tabs ?? []).filter(
                (item) =>
                  !displayedPinnedIds.has(item.id) &&
                  !isAuxTabContentDisabled(item.content, auxPaneTabCapabilities)
              );
              var set = new Set((pane?.tabs ?? []).map((item) => item.id));
              inheritedTabs = inheritedTabs.filter(
                (item) =>
                  !displayedPinnedIds.has(item.id) &&
                  !set.has(item.id) &&
                  !isAuxTabContentDisabled(item.content, auxPaneTabCapabilities)
              );
              var tabIndex = sortTabsByOrder([...paneTabs, ...inheritedTabs], pane?.tabOrder);
              allTabs = [...latestRef44.current, ...tabIndex, ...allTabs];
              tabIndex = allTabs.findIndex((item) => item.id === tabId2);
              if (tabIndex !== -1) {
                latestRef4.current(analyticsEvents.CLOSE_AUX_PANE_TAB, {
                  extra: {
                    tabType: allTabs[tabIndex].content.type,
                    trigger: tabId3 ?? "unspecified",
                  },
                });
                tabId3 = allTabs.length === 1;
                for (let nextIndex = tabIndex + 1; nextIndex < allTabs.length; nextIndex++)
                  if (!allTabs[nextIndex].pendingActivation) {
                    var id = allTabs[nextIndex].id;
                    break;
                  }
                if (id === undefined)
                  for (--tabIndex; tabIndex >= 0; tabIndex--)
                    if (!allTabs[tabIndex].pendingActivation) {
                      id = allTabs[tabIndex].id;
                      break;
                    }
                tabIndex = (tabIndex = context?.getViewActiveTerminalId(
                  getPanelScopeKey(panelScope)
                ))
                  ? (context?.getTerminalGroupKey?.(tabIndex) ?? tabIndex)
                  : undefined;
                pane = resolveActiveTab({
                  allTabs: allTabs,
                  displayedPinnedIds: displayedPinnedIds,
                  urlTabId: latestRef42.current,
                  storedActiveTabId: pane?.activeTabId,
                  viewActiveTerminalTabId: tabIndex ? getTerminalTabId(tabIndex) : undefined,
                })?.id;
                if ((pane = tabId2 === pane) || tabId3) {
                  setTabSearchParam(id);
                }
                allTabs =
                  id !== undefined &&
                  (paneTabs.some((item) => item.id === id) ||
                    inheritedTabs.some((item) => item.id === id) ||
                    parseTerminalTabId(id) !== undefined);
                if (scope(tabId2)) {
                  dispatch(
                    clearContent({
                      panelScope: panelScope,
                      tabId: tabId2,
                    })
                  );
                  if (pane && id && allTabs) {
                    dispatch(
                      setActiveTab({
                        panelScope: panelScope,
                        tabId: id,
                      })
                    );
                  }
                } else {
                  if (tabId2 === tabId && panelScope.kind === "cascadeId") {
                    scope = getSideQuestionDraftScope(panelScope.cascadeId);
                    clearInputDraftAndScope(dispatch, {
                      scope: scope,
                      markDeleted: true,
                    });
                    dispatch(
                      conversationCleared({
                        conversationId: scope,
                      })
                    );
                  }
                  panelScope2 =
                    (scope =
                      !set.has(tabId2) && inheritedTabs.some((item) => item.id === tabId2)) &&
                    panelScope.kind === "cascadeId"
                      ? {
                          kind: "cascadeId",
                          cascadeId: resolveRootConversationId(panelScope2, panelScope.cascadeId),
                        }
                      : panelScope;
                  dispatch(
                    clearContent(
                      scope
                        ? {
                            panelScope: panelScope2,
                            tabId: tabId2,
                            closedInTreeId: panelScope,
                          }
                        : {
                            panelScope: panelScope2,
                            tabId: tabId2,
                          }
                    )
                  );
                  if (pane && id && allTabs) {
                    dispatch(
                      setActiveTab({
                        panelScope: panelScope,
                        tabId: id,
                      })
                    );
                  } else {
                    if (pane && scope) {
                      dispatch(
                        setActiveTab({
                          panelScope: panelScope,
                          tabId: paneTabs.find((item) => !item.pendingActivation)?.id,
                        })
                      );
                    }
                  }
                }
                dispatch(
                  clearPaneData({
                    tabId: tabId2,
                  })
                );
                if (tabId3) {
                  closeSidePanel(panelScope);
                }
              }
            }
          } else {
            panelScope2 = store.getState();
            paneTabs = getSidePanelPane(panelScope2.sidePanel, panelScope);
            scope = getRootSidePanelBrowserTabs(panelScope2, panelScope);
            if (paneTabs || scope.length !== 0) {
              inheritedTabs = paneTabs?.tabs ?? [];
              var set2 = new Set(inheritedTabs.map((item) => item.id));
              scope = scope.filter((item) => !set2.has(item.id));
              inheritedTabs = [...inheritedTabs, ...scope];
              pane = inheritedTabs.findIndex((item) => item.id === tabId2);
              if (pane !== -1 && !map2.has(tabId2)) {
                latestRef4.current(analyticsEvents.CLOSE_AUX_PANE_TAB, {
                  extra: {
                    tabType: inheritedTabs[pane].content.type,
                    trigger: tabId3 ?? "unspecified",
                  },
                });
                tabId3 = "overview";
                if (
                  (inheritedTabs =
                    inheritedTabs
                      .slice(pane + 1)
                      .find((item) => !isPersistentTab(item.content, item.id)) ??
                    inheritedTabs
                      .slice(0, pane)
                      .reverse()
                      .find((item) => !isPersistentTab(item.content, item.id)))
                )
                  tabId3 = inheritedTabs.id;
                if (
                  (paneTabs = tabId2 === paneTabs?.activeTabId || tabId2 === latestRef42.current)
                ) {
                  setTabSearchParam(tabId3);
                }
                panelScope2 =
                  (scope = !set2.has(tabId2) && scope.some((item) => item.id === tabId2)) &&
                  panelScope.kind === "cascadeId"
                    ? {
                        kind: "cascadeId",
                        cascadeId: resolveRootConversationId(panelScope2, panelScope.cascadeId),
                      }
                    : panelScope;
                dispatch(
                  clearContent2({
                    panelScope: panelScope2,
                    tabId: tabId2,
                  })
                );
                if (paneTabs && scope) {
                  dispatch(
                    setActiveTab2({
                      panelScope: panelScope,
                      tabId: tabId3,
                    })
                  );
                }
                dispatch(
                  clearPaneData({
                    tabId: tabId2,
                  })
                );
              }
            }
          }
      },
      [
        dispatch,
        panelScope,
        setTabSearchParam,
        store,
        isAuxPaneRedesignEnabled,
        latestRef4,
        latestRef42,
        latestRef43,
        latestRef44,
        closeSidePanel,
        latestRef45,
        context,
      ]
    );
  };
  useCloseActiveAuxTab = () => {
    var dispatch = useDispatch(),
      store = useStore(),
      panelScope = usePanelScope(),
      closeAuxPaneTab = useCloseAuxPaneTab(),
      closeSidePanel = useCloseSidePanel(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      context = React.useContext(TerminalStoreContext),
      latestRef4 = useLatestRef4(useTabSearchParam()),
      latestRef42 = useLatestRef4(
        useAuxPaneTerminalTabs(isAuxPaneRedesignEnabled ? panelScope : undefined)
      ),
      { pins: pins } = useAuxPanePinnedTabs(),
      latestRef43 = useLatestRef4(
        useResolvedPinnedAuxTabs(isAuxPaneRedesignEnabled ? panelScope : undefined, pins)
      ),
      latestRef44 = useLatestRef4(useFeatureManager());
    return React.useCallback(() => {
      if (panelScope)
        if (isAuxPaneRedesignEnabled) {
          var state = store.getState(),
            pane = getSidePanelV2Pane(state.sidePanelV2, panelScope);
          let displayedPinnedIds = new Set(latestRef43.current.map((item) => item.id)),
            auxPaneTabCapabilities = getAuxPaneTabCapabilities(latestRef44.current);
          var allTabs = (pane?.tabs ?? []).filter(
            (item) =>
              !displayedPinnedIds.has(item.id) &&
              !isAuxTabContentDisabled(item.content, auxPaneTabCapabilities)
          );
          let set = new Set((pane?.tabs ?? []).map((item) => item.id));
          state = selectInheritedBrowserTabs(state, panelScope).filter(
            (item) =>
              !displayedPinnedIds.has(item.id) &&
              !set.has(item.id) &&
              !isAuxTabContentDisabled(item.content, auxPaneTabCapabilities)
          );
          allTabs = sortTabsByOrder([...allTabs, ...state], pane?.tabOrder);
          allTabs = [...latestRef43.current, ...allTabs, ...latestRef42.current.tabs];
          state = (state = context?.getViewActiveTerminalId(getPanelScopeKey(panelScope)))
            ? (context?.getTerminalGroupKey?.(state) ?? state)
            : undefined;
          if (
            (pane = resolveActiveTab({
              allTabs: allTabs,
              displayedPinnedIds: displayedPinnedIds,
              urlTabId: latestRef4.current,
              storedActiveTabId: pane?.activeTabId,
              viewActiveTerminalTabId: state ? getTerminalTabId(state) : undefined,
            }))
          ) {
            closeAuxPaneTab(pane.id, "keybinding");
          } else {
            closeSidePanel(panelScope);
          }
        } else {
          allTabs = store.getState();
          pane = getSidePanelPane(allTabs.sidePanel, panelScope);
          allTabs = getRootSidePanelBrowserTabs(allTabs, panelScope);
          allTabs = new Set([
            ...(pane?.tabs ?? []).map((item) => item.id),
            ...allTabs.map((item) => item.id),
          ]);
          if (
            (pane =
              (state = latestRef4.current) && (allTabs.has(state) || map2.has(state))
                ? state
                : pane?.activeTabId) &&
            !map2.has(pane)
          )
            closeAuxPaneTab(pane, "keybinding");
          else
            dispatch(
              setSidePanelOpen({
                panelScope: panelScope,
                isOpen: false,
              })
            );
        }
    }, [
      panelScope,
      isAuxPaneRedesignEnabled,
      store,
      closeAuxPaneTab,
      closeSidePanel,
      dispatch,
      latestRef4,
      latestRef42,
      latestRef43,
      context,
      latestRef44,
    ]);
  };
  useGoToNewConversation = () => {
    var { getActiveEditor: getActiveEditor } = React.useContext(InputRegistryContext),
      { logEvent: logEvent } = useLogEvent(),
      setNuxTriggers = useSetNuxTriggers(),
      leaveConversation = useLeaveConversation(),
      dispatch = useDispatch(),
      featureManager = useFeatureManager(),
      projectManagementService = useProjectManagementService();
    return React.useCallback(
      (projectId, id, worktreeUri) => {
        logEvent("AGENT_MANAGER_NEW_WORKSPACE_CONVERSATION");
        var projectsCustomizations = featureManager.get("projectsCustomizations");
        if (projectsCustomizations?.onNewConvoInProject && projectId)
          projectsCustomizations.onNewConvoInProject({
            turnOffMagicWorkspace: () => dispatch(setMagicWorkspaceSelected(false)),
            projectId: projectId,
          });
        if (projectId) {
          dispatch(setPseudoProjectSelected(false));
          projectsCustomizations =
            projectManagementService.projectListStateProvider.getState()?.projectIds ?? [];
          if (projectId && projectsCustomizations.includes(projectId)) {
            dispatch(setLastSelectedProject(projectId));
            if (
              (id = worktreeUri
                ? {
                    type: "jj_worktree",
                    worktreeUri: worktreeUri,
                  }
                : id
                  ? {
                      type: "environment",
                      id: id,
                    }
                  : undefined)
            ) {
              dispatch(
                setSelectedEnvironment({
                  projectId: projectId,
                  selectedEnvironment: id,
                })
              );
            }
          }
        }
        setNuxTriggers(
          MANAGER_OPEN_NUX_TRIGGERS.map((trigger) => ({
            trigger: trigger,
            ran: false,
          }))
        );
        leaveConversation({
          project: projectId,
        });
        queueMicrotask(() => {
          var activeEditor = getActiveEditor();
          if (activeEditor && document.hasFocus()) {
            focusEditorWithoutScroll(activeEditor);
          }
        });
      },
      [
        getActiveEditor,
        logEvent,
        setNuxTriggers,
        leaveConversation,
        dispatch,
        projectManagementService,
        featureManager,
      ]
    );
  };
  COORDINATOR_COLOR_OPTIONS = Object.entries({
    blue: {
      text: "text-blue-500",
      bg: "bg-blue-500",
    },
    purple: {
      text: "text-purple-500",
      bg: "bg-purple-500",
    },
    teal: {
      text: "text-teal-700 dark:text-teal-500",
      bg: "bg-teal-500",
    },
    green: {
      text: "text-green-600 dark:text-green-500",
      bg: "bg-green-500",
    },
    amber: {
      text: "text-amber-700 dark:text-amber-500",
      bg: "bg-amber-500",
    },
    orange: {
      text: "text-orange-600 dark:text-orange-500",
      bg: "bg-orange-500",
    },
    red: {
      text: "text-red-600 dark:text-red-500",
      bg: "bg-red-500",
    },
    indigo: {
      text: "text-indigo-500",
      bg: "bg-indigo-500",
    },
  }).map(([id, colorClasses]) => ({
    id: id,
    label: id.charAt(0).toUpperCase() + id.slice(1),
    ...colorClasses,
  }));
  DEFAULT_PROJECTS_FILTER_BY = ["scheduled", "plugins"];
  EMPTY_PROJECTS_FILTER_KEYS = [];
  DEFAULT_SIDEBAR_SECTION_DISPLAY = {
    onlyShowFirstFewConvos: {},
  };
  emptyPinnedWorkspaceRowOrder = {};
  CanPinWorkspaceContext = React.createContext(true);
  SIDEBAR_EMPTY_REASON_LABELS = {
    noMatches: "No matching conversations",
    noArchived: "No archived conversations",
    noConversations: "No conversations yet",
  };
  useSidebarGroupBy = () => {
    var { product: product } = useAgentWindowConfig(),
      isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
      storageService = useAgentManagerServices()?.core.storageService,
      projectsGroupByStorageKey = getProjectsGroupByStorageKey(product.isGoogleInternal),
      [initialGroupBy] = React.useState(() =>
        isDefaultGroupByNone()
          ? "none"
          : parseStringArrayJson(storageService?.get("sidebar_collapsed_sections")).some(
                isProjectSidebarSectionId
              )
            ? "project"
            : "status"
      ),
      defaultGroupBy =
        isSidebarRedesignEnabled || initialGroupBy === "none" ? initialGroupBy : "project",
      [groupBy, setGroupBy] = usePersistedProjectsGroupBy(product.isGoogleInternal, defaultGroupBy),
      ref = React.useRef(false);
    React.useEffect(() => {
      if (isSidebarRedesignEnabled && !ref.current) {
        ref.current = true;
        if (storageService && !storageService.get(projectsGroupByStorageKey)) {
          setGroupBy(defaultGroupBy);
        }
      }
    }, [
      isSidebarRedesignEnabled,
      storageService,
      projectsGroupByStorageKey,
      defaultGroupBy,
      setGroupBy,
    ]);
    return [groupBy, setGroupBy];
  };
  useReusedEnvironmentId = (projectId) => {
    var selector = useSelector((state) =>
        state.conversation.convoState?.type === "active"
          ? state.conversation.convoState.cascadeId
          : undefined
      ),
      projectsCustomizations = useFeatureManager().get("projectsCustomizations"),
      [groupBy] = useSidebarGroupBy(),
      selector2 = useSelector(
        (state) =>
          selector
            ? (state.trajectorySummaries ?? initialTrajectorySummariesState).summaries[selector]
            : undefined,
        equalityFn
      );
    projectsCustomizations = projectsCustomizations?.reuseWorkspaceByDefault ?? false;
    if (
      groupBy === "none" &&
      projectsCustomizations &&
      selector &&
      ((projectId =
        !projectId ||
        projectId === "flat-recency" ||
        selector2?.trajectoryMetadata?.projectId === projectId),
      selector2 && projectId)
    )
      return selector2.trajectoryMetadata?.environmentId;
  };
  ALLOWED_DOM_ATTR_PREFIXES = [
    safeAttrPrefix`aria-`,
    safeAttrPrefix`class`,
    safeAttrPrefix`fill`,
    safeAttrPrefix`height`,
    safeAttrPrefix`id`,
    safeAttrPrefix`lang`,
    safeAttrPrefix`role`,
    safeAttrPrefix`style`,
    safeAttrPrefix`title`,
    safeAttrPrefix`width`,
    safeAttrPrefix`tabIndex`,
    safeAttrPrefix`draggable`,
    safeAttrPrefix`data-`,
  ];
  safeWindow = typeof window !== "undefined" ? window : {};
  WindowManager2 = class WindowManagerImpl {
    constructor() {
      this.JSC$14414_mapWindowIdToZoomLevel = new Map();
      this.JSC$14414__onDidChangeZoomLevel = new Emitter();
      this.onDidChangeZoomLevel = this.JSC$14414__onDidChangeZoomLevel.event;
      new Emitter();
      this.JSC$14414_mapWindowIdToFullScreen = new Map();
    }
    getZoomLevel(targetWindow) {
      return this.JSC$14414_mapWindowIdToZoomLevel.get(this.getWindowId(targetWindow)) ?? 0;
    }
    setZoomLevel(level, targetWindow) {
      if (this.getZoomLevel(targetWindow) !== level) {
        targetWindow = this.getWindowId(targetWindow);
        this.JSC$14414_mapWindowIdToZoomLevel.set(targetWindow, level);
        this.JSC$14414__onDidChangeZoomLevel.fire(targetWindow);
      }
    }
    isFullscreen(targetWindow) {
      return !!this.JSC$14414_mapWindowIdToFullScreen.get(this.getWindowId(targetWindow));
    }
    getWindowId(targetWindow) {
      return targetWindow.vscodeWindowId;
    }
  };
  new WindowManager2();
  userAgent4 = typeof navigator !== "undefined" ? navigator.userAgent : "";
  userAgent4.indexOf("Firefox");
  userAgent4.indexOf("AppleWebKit");
  if (!(userAgent4.indexOf("Chrome") >= 0)) {
    userAgent4.indexOf("Safari");
  }
  userAgent4.indexOf("Electron/");
  userAgent4.indexOf("Android");
  isStandalone2 = false;
  if (typeof safeWindow.matchMedia === "function")
    try {
      let standaloneMediaQuery = safeWindow.matchMedia(
          "(display-mode: standalone) or (display-mode: window-controls-overlay)"
        ),
        fullscreenMediaQuery = safeWindow.matchMedia("(display-mode: fullscreen)");
      isStandalone2 = standaloneMediaQuery.matches;
      var mediaQuery = standaloneMediaQuery,
        targetWindow = safeWindow;
      if (typeof mediaQuery === "string") {
        mediaQuery = targetWindow.matchMedia(mediaQuery);
      }
      mediaQuery.addEventListener("change", ({ matches: matches }) => {
        if (!(isStandalone2 && fullscreenMediaQuery.matches)) {
          isStandalone2 = matches;
        }
      });
    } catch {}
  if (!isNative) {
    if (document.queryCommandSupported) {
      document.queryCommandSupported("copy");
    }
  }
  KeyCodeStrMap2 = class KeyCodeStrMapImpl {
    constructor() {
      this.JSC$14417__keyCodeToStr = [];
      this.JSC$14417__strToKeyCode = Object.create(null);
    }
    define(keyCode, keyStr) {
      this.JSC$14417__keyCodeToStr[keyCode] = keyStr;
      this.JSC$14417__strToKeyCode[keyStr.toLowerCase()] = keyCode;
    }
  };
  uiMap2 = new KeyCodeStrMap2();
  userSettingsUSMap2 = new KeyCodeStrMap2();
  userSettingsGeneralMap2 = new KeyCodeStrMap2();
  scanCodeStrToInt = Object.create(null);
  scanCodeLowerCaseStrToInt = Object.create(null);
  for (let a = 0; a <= 193; a++);
  for (let a = 0; a <= 132; a++);
  keyCodeMappings = [
    [1, 0, "None", 0, "unknown", 0, "VK_UNKNOWN", "", ""],
    [1, 1, "Hyper", 0, "", 0, "", "", ""],
    [1, 2, "Super", 0, "", 0, "", "", ""],
    [1, 3, "Fn", 0, "", 0, "", "", ""],
    [1, 4, "FnLock", 0, "", 0, "", "", ""],
    [1, 5, "Suspend", 0, "", 0, "", "", ""],
    [1, 6, "Resume", 0, "", 0, "", "", ""],
    [1, 7, "Turbo", 0, "", 0, "", "", ""],
    [1, 8, "Sleep", 0, "", 0, "VK_SLEEP", "", ""],
    [1, 9, "WakeUp", 0, "", 0, "", "", ""],
    [0, 10, "KeyA", 31, "A", 65, "VK_A", "", ""],
    [0, 11, "KeyB", 32, "B", 66, "VK_B", "", ""],
    [0, 12, "KeyC", 33, "C", 67, "VK_C", "", ""],
    [0, 13, "KeyD", 34, "D", 68, "VK_D", "", ""],
    [0, 14, "KeyE", 35, "E", 69, "VK_E", "", ""],
    [0, 15, "KeyF", 36, "F", 70, "VK_F", "", ""],
    [0, 16, "KeyG", 37, "G", 71, "VK_G", "", ""],
    [0, 17, "KeyH", 38, "H", 72, "VK_H", "", ""],
    [0, 18, "KeyI", 39, "I", 73, "VK_I", "", ""],
    [0, 19, "KeyJ", 40, "J", 74, "VK_J", "", ""],
    [0, 20, "KeyK", 41, "K", 75, "VK_K", "", ""],
    [0, 21, "KeyL", 42, "L", 76, "VK_L", "", ""],
    [0, 22, "KeyM", 43, "M", 77, "VK_M", "", ""],
    [0, 23, "KeyN", 44, "N", 78, "VK_N", "", ""],
    [0, 24, "KeyO", 45, "O", 79, "VK_O", "", ""],
    [0, 25, "KeyP", 46, "P", 80, "VK_P", "", ""],
    [0, 26, "KeyQ", 47, "Q", 81, "VK_Q", "", ""],
    [0, 27, "KeyR", 48, "R", 82, "VK_R", "", ""],
    [0, 28, "KeyS", 49, "S", 83, "VK_S", "", ""],
    [0, 29, "KeyT", 50, "T", 84, "VK_T", "", ""],
    [0, 30, "KeyU", 51, "U", 85, "VK_U", "", ""],
    [0, 31, "KeyV", 52, "V", 86, "VK_V", "", ""],
    [0, 32, "KeyW", 53, "W", 87, "VK_W", "", ""],
    [0, 33, "KeyX", 54, "X", 88, "VK_X", "", ""],
    [0, 34, "KeyY", 55, "Y", 89, "VK_Y", "", ""],
    [0, 35, "KeyZ", 56, "Z", 90, "VK_Z", "", ""],
    [0, 36, "Digit1", 22, "1", 49, "VK_1", "", ""],
    [0, 37, "Digit2", 23, "2", 50, "VK_2", "", ""],
    [0, 38, "Digit3", 24, "3", 51, "VK_3", "", ""],
    [0, 39, "Digit4", 25, "4", 52, "VK_4", "", ""],
    [0, 40, "Digit5", 26, "5", 53, "VK_5", "", ""],
    [0, 41, "Digit6", 27, "6", 54, "VK_6", "", ""],
    [0, 42, "Digit7", 28, "7", 55, "VK_7", "", ""],
    [0, 43, "Digit8", 29, "8", 56, "VK_8", "", ""],
    [0, 44, "Digit9", 30, "9", 57, "VK_9", "", ""],
    [0, 45, "Digit0", 21, "0", 48, "VK_0", "", ""],
    [1, 46, "Enter", 3, "Enter", 13, "VK_RETURN", "", ""],
    [1, 47, "Escape", 9, "Escape", 27, "VK_ESCAPE", "", ""],
    [1, 48, "Backspace", 1, "Backspace", 8, "VK_BACK", "", ""],
    [1, 49, "Tab", 2, "Tab", 9, "VK_TAB", "", ""],
    [1, 50, "Space", 10, "Space", 32, "VK_SPACE", "", ""],
    [0, 51, "Minus", 88, "-", 189, "VK_OEM_MINUS", "-", "OEM_MINUS"],
    [0, 52, "Equal", 86, "=", 187, "VK_OEM_PLUS", "=", "OEM_PLUS"],
    [0, 53, "BracketLeft", 92, "[", 219, "VK_OEM_4", "[", "OEM_4"],
    [0, 54, "BracketRight", 94, "]", 221, "VK_OEM_6", "]", "OEM_6"],
    [0, 55, "Backslash", 93, "\\", 220, "VK_OEM_5", "\\", "OEM_5"],
    [0, 56, "IntlHash", 0, "", 0, "", "", ""],
    [0, 57, "Semicolon", 85, ";", 186, "VK_OEM_1", ";", "OEM_1"],
    [0, 58, "Quote", 95, "'", 222, "VK_OEM_7", "'", "OEM_7"],
    [0, 59, "Backquote", 91, "`", 192, "VK_OEM_3", "`", "OEM_3"],
    [0, 60, "Comma", 87, ",", 188, "VK_OEM_COMMA", ",", "OEM_COMMA"],
    [0, 61, "Period", 89, ".", 190, "VK_OEM_PERIOD", ".", "OEM_PERIOD"],
    [0, 62, "Slash", 90, "/", 191, "VK_OEM_2", "/", "OEM_2"],
    [1, 63, "CapsLock", 8, "CapsLock", 20, "VK_CAPITAL", "", ""],
    [1, 64, "F1", 59, "F1", 112, "VK_F1", "", ""],
    [1, 65, "F2", 60, "F2", 113, "VK_F2", "", ""],
    [1, 66, "F3", 61, "F3", 114, "VK_F3", "", ""],
    [1, 67, "F4", 62, "F4", 115, "VK_F4", "", ""],
    [1, 68, "F5", 63, "F5", 116, "VK_F5", "", ""],
    [1, 69, "F6", 64, "F6", 117, "VK_F6", "", ""],
    [1, 70, "F7", 65, "F7", 118, "VK_F7", "", ""],
    [1, 71, "F8", 66, "F8", 119, "VK_F8", "", ""],
    [1, 72, "F9", 67, "F9", 120, "VK_F9", "", ""],
    [1, 73, "F10", 68, "F10", 121, "VK_F10", "", ""],
    [1, 74, "F11", 69, "F11", 122, "VK_F11", "", ""],
    [1, 75, "F12", 70, "F12", 123, "VK_F12", "", ""],
    [1, 76, "PrintScreen", 0, "", 0, "", "", ""],
    [1, 77, "ScrollLock", 84, "ScrollLock", 145, "VK_SCROLL", "", ""],
    [1, 78, "Pause", 7, "PauseBreak", 19, "VK_PAUSE", "", ""],
    [1, 79, "Insert", 19, "Insert", 45, "VK_INSERT", "", ""],
    [1, 80, "Home", 14, "Home", 36, "VK_HOME", "", ""],
    [1, 81, "PageUp", 11, "PageUp", 33, "VK_PRIOR", "", ""],
    [1, 82, "Delete", 20, "Delete", 46, "VK_DELETE", "", ""],
    [1, 83, "End", 13, "End", 35, "VK_END", "", ""],
    [1, 84, "PageDown", 12, "PageDown", 34, "VK_NEXT", "", ""],
    [1, 85, "ArrowRight", 17, "RightArrow", 39, "VK_RIGHT", "Right", ""],
    [1, 86, "ArrowLeft", 15, "LeftArrow", 37, "VK_LEFT", "Left", ""],
    [1, 87, "ArrowDown", 18, "DownArrow", 40, "VK_DOWN", "Down", ""],
    [1, 88, "ArrowUp", 16, "UpArrow", 38, "VK_UP", "Up", ""],
    [1, 89, "NumLock", 83, "NumLock", 144, "VK_NUMLOCK", "", ""],
    [1, 90, "NumpadDivide", 113, "NumPad_Divide", 111, "VK_DIVIDE", "", ""],
    [1, 91, "NumpadMultiply", 108, "NumPad_Multiply", 106, "VK_MULTIPLY", "", ""],
    [1, 92, "NumpadSubtract", 111, "NumPad_Subtract", 109, "VK_SUBTRACT", "", ""],
    [1, 93, "NumpadAdd", 109, "NumPad_Add", 107, "VK_ADD", "", ""],
    [1, 94, "NumpadEnter", 3, "", 0, "", "", ""],
    [1, 95, "Numpad1", 99, "NumPad1", 97, "VK_NUMPAD1", "", ""],
    [1, 96, "Numpad2", 100, "NumPad2", 98, "VK_NUMPAD2", "", ""],
    [1, 97, "Numpad3", 101, "NumPad3", 99, "VK_NUMPAD3", "", ""],
    [1, 98, "Numpad4", 102, "NumPad4", 100, "VK_NUMPAD4", "", ""],
    [1, 99, "Numpad5", 103, "NumPad5", 101, "VK_NUMPAD5", "", ""],
    [1, 100, "Numpad6", 104, "NumPad6", 102, "VK_NUMPAD6", "", ""],
    [1, 101, "Numpad7", 105, "NumPad7", 103, "VK_NUMPAD7", "", ""],
    [1, 102, "Numpad8", 106, "NumPad8", 104, "VK_NUMPAD8", "", ""],
    [1, 103, "Numpad9", 107, "NumPad9", 105, "VK_NUMPAD9", "", ""],
    [1, 104, "Numpad0", 98, "NumPad0", 96, "VK_NUMPAD0", "", ""],
    [1, 105, "NumpadDecimal", 112, "NumPad_Decimal", 110, "VK_DECIMAL", "", ""],
    [0, 106, "IntlBackslash", 97, "OEM_102", 226, "VK_OEM_102", "", ""],
    [1, 107, "ContextMenu", 58, "ContextMenu", 93, "", "", ""],
    [1, 108, "Power", 0, "", 0, "", "", ""],
    [1, 109, "NumpadEqual", 0, "", 0, "", "", ""],
    [1, 110, "F13", 71, "F13", 124, "VK_F13", "", ""],
    [1, 111, "F14", 72, "F14", 125, "VK_F14", "", ""],
    [1, 112, "F15", 73, "F15", 126, "VK_F15", "", ""],
    [1, 113, "F16", 74, "F16", 127, "VK_F16", "", ""],
    [1, 114, "F17", 75, "F17", 128, "VK_F17", "", ""],
    [1, 115, "F18", 76, "F18", 129, "VK_F18", "", ""],
    [1, 116, "F19", 77, "F19", 130, "VK_F19", "", ""],
    [1, 117, "F20", 78, "F20", 131, "VK_F20", "", ""],
    [1, 118, "F21", 79, "F21", 132, "VK_F21", "", ""],
    [1, 119, "F22", 80, "F22", 133, "VK_F22", "", ""],
    [1, 120, "F23", 81, "F23", 134, "VK_F23", "", ""],
    [1, 121, "F24", 82, "F24", 135, "VK_F24", "", ""],
    [1, 122, "Open", 0, "", 0, "", "", ""],
    [1, 123, "Help", 0, "", 0, "", "", ""],
    [1, 124, "Select", 0, "", 0, "", "", ""],
    [1, 125, "Again", 0, "", 0, "", "", ""],
    [1, 126, "Undo", 0, "", 0, "", "", ""],
    [1, 127, "Cut", 0, "", 0, "", "", ""],
    [1, 128, "Copy", 0, "", 0, "", "", ""],
    [1, 129, "Paste", 0, "", 0, "", "", ""],
    [1, 130, "Find", 0, "", 0, "", "", ""],
    [1, 131, "AudioVolumeMute", 117, "AudioVolumeMute", 173, "VK_VOLUME_MUTE", "", ""],
    [1, 132, "AudioVolumeUp", 118, "AudioVolumeUp", 175, "VK_VOLUME_UP", "", ""],
    [1, 133, "AudioVolumeDown", 119, "AudioVolumeDown", 174, "VK_VOLUME_DOWN", "", ""],
    [1, 134, "NumpadComma", 110, "NumPad_Separator", 108, "VK_SEPARATOR", "", ""],
    [0, 135, "IntlRo", 115, "ABNT_C1", 193, "VK_ABNT_C1", "", ""],
    [1, 136, "KanaMode", 0, "", 0, "", "", ""],
    [0, 137, "IntlYen", 0, "", 0, "", "", ""],
    [1, 138, "Convert", 0, "", 0, "", "", ""],
    [1, 139, "NonConvert", 0, "", 0, "", "", ""],
    [1, 140, "Lang1", 0, "", 0, "", "", ""],
    [1, 141, "Lang2", 0, "", 0, "", "", ""],
    [1, 142, "Lang3", 0, "", 0, "", "", ""],
    [1, 143, "Lang4", 0, "", 0, "", "", ""],
    [1, 144, "Lang5", 0, "", 0, "", "", ""],
    [1, 145, "Abort", 0, "", 0, "", "", ""],
    [1, 146, "Props", 0, "", 0, "", "", ""],
    [1, 147, "NumpadParenLeft", 0, "", 0, "", "", ""],
    [1, 148, "NumpadParenRight", 0, "", 0, "", "", ""],
    [1, 149, "NumpadBackspace", 0, "", 0, "", "", ""],
    [1, 150, "NumpadMemoryStore", 0, "", 0, "", "", ""],
    [1, 151, "NumpadMemoryRecall", 0, "", 0, "", "", ""],
    [1, 152, "NumpadMemoryClear", 0, "", 0, "", "", ""],
    [1, 153, "NumpadMemoryAdd", 0, "", 0, "", "", ""],
    [1, 154, "NumpadMemorySubtract", 0, "", 0, "", "", ""],
    [1, 155, "NumpadClear", 131, "Clear", 12, "VK_CLEAR", "", ""],
    [1, 156, "NumpadClearEntry", 0, "", 0, "", "", ""],
    [1, 0, "", 5, "Ctrl", 17, "VK_CONTROL", "", ""],
    [1, 0, "", 4, "Shift", 16, "VK_SHIFT", "", ""],
    [1, 0, "", 6, "Alt", 18, "VK_MENU", "", ""],
    [1, 0, "", 57, "Meta", 91, "VK_COMMAND", "", ""],
    [1, 157, "ControlLeft", 5, "", 0, "VK_LCONTROL", "", ""],
    [1, 158, "ShiftLeft", 4, "", 0, "VK_LSHIFT", "", ""],
    [1, 159, "AltLeft", 6, "", 0, "VK_LMENU", "", ""],
    [1, 160, "MetaLeft", 57, "", 0, "VK_LWIN", "", ""],
    [1, 161, "ControlRight", 5, "", 0, "VK_RCONTROL", "", ""],
    [1, 162, "ShiftRight", 4, "", 0, "VK_RSHIFT", "", ""],
    [1, 163, "AltRight", 6, "", 0, "VK_RMENU", "", ""],
    [1, 164, "MetaRight", 57, "", 0, "VK_RWIN", "", ""],
    [1, 165, "BrightnessUp", 0, "", 0, "", "", ""],
    [1, 166, "BrightnessDown", 0, "", 0, "", "", ""],
    [1, 167, "MediaPlay", 0, "", 0, "", "", ""],
    [1, 168, "MediaRecord", 0, "", 0, "", "", ""],
    [1, 169, "MediaFastForward", 0, "", 0, "", "", ""],
    [1, 170, "MediaRewind", 0, "", 0, "", "", ""],
    [1, 171, "MediaTrackNext", 124, "MediaTrackNext", 176, "VK_MEDIA_NEXT_TRACK", "", ""],
    [1, 172, "MediaTrackPrevious", 125, "MediaTrackPrevious", 177, "VK_MEDIA_PREV_TRACK", "", ""],
    [1, 173, "MediaStop", 126, "MediaStop", 178, "VK_MEDIA_STOP", "", ""],
    [1, 174, "Eject", 0, "", 0, "", "", ""],
    [1, 175, "MediaPlayPause", 127, "MediaPlayPause", 179, "VK_MEDIA_PLAY_PAUSE", "", ""],
    [1, 176, "MediaSelect", 128, "LaunchMediaPlayer", 181, "VK_MEDIA_LAUNCH_MEDIA_SELECT", "", ""],
    [1, 177, "LaunchMail", 129, "LaunchMail", 180, "VK_MEDIA_LAUNCH_MAIL", "", ""],
    [1, 178, "LaunchApp2", 130, "LaunchApp2", 183, "VK_MEDIA_LAUNCH_APP2", "", ""],
    [1, 179, "LaunchApp1", 0, "", 0, "VK_MEDIA_LAUNCH_APP1", "", ""],
    [1, 180, "SelectTask", 0, "", 0, "", "", ""],
    [1, 181, "LaunchScreenSaver", 0, "", 0, "", "", ""],
    [1, 182, "BrowserSearch", 120, "BrowserSearch", 170, "VK_BROWSER_SEARCH", "", ""],
    [1, 183, "BrowserHome", 121, "BrowserHome", 172, "VK_BROWSER_HOME", "", ""],
    [1, 184, "BrowserBack", 122, "BrowserBack", 166, "VK_BROWSER_BACK", "", ""],
    [1, 185, "BrowserForward", 123, "BrowserForward", 167, "VK_BROWSER_FORWARD", "", ""],
    [1, 186, "BrowserStop", 0, "", 0, "VK_BROWSER_STOP", "", ""],
    [1, 187, "BrowserRefresh", 0, "", 0, "VK_BROWSER_REFRESH", "", ""],
    [1, 188, "BrowserFavorites", 0, "", 0, "VK_BROWSER_FAVORITES", "", ""],
    [1, 189, "ZoomToggle", 0, "", 0, "", "", ""],
    [1, 190, "MailReply", 0, "", 0, "", "", ""],
    [1, 191, "MailForward", 0, "", 0, "", "", ""],
    [1, 192, "MailSend", 0, "", 0, "", "", ""],
    [1, 0, "", 114, "KeyInComposition", 229, "", "", ""],
    [1, 0, "", 116, "ABNT_C2", 194, "VK_ABNT_C2", "", ""],
    [1, 0, "", 96, "OEM_8", 223, "VK_OEM_8", "", ""],
    [1, 0, "", 0, "", 0, "VK_KANA", "", ""],
    [1, 0, "", 0, "", 0, "VK_HANGUL", "", ""],
    [1, 0, "", 0, "", 0, "VK_JUNJA", "", ""],
    [1, 0, "", 0, "", 0, "VK_FINAL", "", ""],
    [1, 0, "", 0, "", 0, "VK_HANJA", "", ""],
    [1, 0, "", 0, "", 0, "VK_KANJI", "", ""],
    [1, 0, "", 0, "", 0, "VK_CONVERT", "", ""],
    [1, 0, "", 0, "", 0, "VK_NONCONVERT", "", ""],
    [1, 0, "", 0, "", 0, "VK_ACCEPT", "", ""],
    [1, 0, "", 0, "", 0, "VK_MODECHANGE", "", ""],
    [1, 0, "", 0, "", 0, "VK_SELECT", "", ""],
    [1, 0, "", 0, "", 0, "VK_PRINT", "", ""],
    [1, 0, "", 0, "", 0, "VK_EXECUTE", "", ""],
    [1, 0, "", 0, "", 0, "VK_SNAPSHOT", "", ""],
    [1, 0, "", 0, "", 0, "VK_HELP", "", ""],
    [1, 0, "", 0, "", 0, "VK_APPS", "", ""],
    [1, 0, "", 0, "", 0, "VK_PROCESSKEY", "", ""],
    [1, 0, "", 0, "", 0, "VK_PACKET", "", ""],
    [1, 0, "", 0, "", 0, "VK_DBE_SBCSCHAR", "", ""],
    [1, 0, "", 0, "", 0, "VK_DBE_DBCSCHAR", "", ""],
    [1, 0, "", 0, "", 0, "VK_ATTN", "", ""],
    [1, 0, "", 0, "", 0, "VK_CRSEL", "", ""],
    [1, 0, "", 0, "", 0, "VK_EXSEL", "", ""],
    [1, 0, "", 0, "", 0, "VK_EREOF", "", ""],
    [1, 0, "", 0, "", 0, "VK_PLAY", "", ""],
    [1, 0, "", 0, "", 0, "VK_ZOOM", "", ""],
    [1, 0, "", 0, "", 0, "VK_NONAME", "", ""],
    [1, 0, "", 0, "", 0, "VK_PA1", "", ""],
    [1, 0, "", 0, "", 0, "VK_OEM_CLEAR", "", ""],
  ];
  seenKeyCode = [];
  seenScanCode = [];
  for (let mapping of keyCodeMappings) {
    let [
      ,
      scanCode,
      scanCodeStr,
      keyCode,
      uiLabel,
      ,
      ,
      userSettingsUSLabel,
      userSettingsGeneralLabel,
    ] = mapping;
    if (!seenScanCode[scanCode]) {
      seenScanCode[scanCode] = true;
      scanCodeStrToInt[scanCodeStr] = scanCode;
      scanCodeLowerCaseStrToInt[scanCodeStr.toLowerCase()] = scanCode;
    }
    if (!seenKeyCode[keyCode]) {
      seenKeyCode[keyCode] = true;
      if (!uiLabel)
        throw Error(
          `String representation missing for key code ${keyCode} around scan code ${scanCodeStr}`
        );
      uiMap2.define(keyCode, uiLabel);
      userSettingsUSMap2.define(keyCode, userSettingsUSLabel || uiLabel);
      userSettingsGeneralMap2.define(
        keyCode,
        userSettingsGeneralLabel || userSettingsUSLabel || uiLabel
      );
    }
  }
  DebugNameData = class {
    constructor(owner, debugNameSource, referenceFn) {
      this.owner = owner;
      this.debugNameSource = debugNameSource;
      this.referenceFn = referenceFn;
    }
  };
  debugNameCounts = new Map();
  debugNameCache = new WeakMap();
  ownerNameCounts = new Map();
  ownerNameCache = new WeakMap();
  ConvenienceObservable = class {
    get TChange() {
      return null;
    }
    reportChanges() {
      this.get();
    }
    read(reader) {
      return reader ? reader.readObservable(this) : this.get();
    }
    map(fnOrOwner, fn, c) {
      var owner = fn === undefined ? undefined : fnOrOwner,
        debugReferenceFn = fn === undefined ? fnOrOwner : fn;
      return _derivedOpts(
        {
          owner: owner,
          debugName: () => {
            var fnName = getFunctionName2(debugReferenceFn);
            if (fnName !== undefined) return fnName;
            if (
              (fnName =
                /^\s*\(?\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*\)?\s*=>\s*\1(?:\??)\.([a-zA-Z_$][a-zA-Z_$0-9]*)\s*$/.exec(
                  debugReferenceFn.toString()
                ))
            )
              return `${this.debugName}.${fnName[2]}`;
            if (!owner) return `${this.debugName} (mapped)`;
          },
          debugReferenceFn: debugReferenceFn,
        },
        (reader) => debugReferenceFn(this.read(reader), reader),
        c
      );
    }
    flatten() {
      return _derivedOpts(
        {
          owner: undefined,
          debugName: () => `${this.debugName} (flattened)`,
        },
        (reader) => this.read(reader).read(reader)
      );
    }
    recomputeInitiallyAndOnChange(disposableStore, b) {
      disposableStore.add(recomputeInitiallyAndOnChange(this, b));
      return this;
    }
    keepObserved(disposableStore) {
      disposableStore.add(keepObserved(this));
      return this;
    }
  };
  BaseObservable = class extends ConvenienceObservable {
    constructor() {
      super();
      this._observers = new Set();
    }
    addObserver(observer) {
      var size = this._observers.size;
      this._observers.add(observer);
      if (size === 0) this.onFirstObserverAdded();
    }
    removeObserver(observer) {
      if (this._observers.delete(observer) && this._observers.size === 0)
        this.onLastObserverRemoved();
    }
    onFirstObserverAdded() {}
    onLastObserverRemoved() {}
    log() {
      return this;
    }
  };
  TransactionImpl = class {
    constructor(_getDebugName) {
      this._getDebugName = _getDebugName;
      this._updatingObservers = [];
    }
    updateObserver(observer, observable) {
      if (this._updatingObservers) {
        this._updatingObservers.push({
          observer: observer,
          observable: observable,
        });
        observer.beginUpdate(observable);
      } else {
        onBugIndicatingError("Transaction already finished!");
        transaction((tx) => {
          tx.updateObserver(observer, observable);
        });
      }
    }
    finish() {
      var _updatingObservers = this._updatingObservers;
      if (_updatingObservers) {
        for (let b = 0; b < _updatingObservers.length; b++) {
          let { observer: observer, observable: observable } = _updatingObservers[b];
          observer.endUpdate(observable);
        }
        this._updatingObservers = null;
      } else onBugIndicatingError("transaction.finish() has already been called!");
    }
  };
  observableFromEvent = function createObservableFromEvent(...args) {
    var owner, event, getValue, f;
    if (args.length === 2) {
      [event, getValue] = args;
    } else {
      [owner, event, getValue, f] = args;
    }
    return new Observer(
      new DebugNameData(owner, undefined, getValue),
      event,
      getValue,
      () => globalTransaction,
      _equalityComparator,
      f ?? undefined
    );
  };
  Observer = class extends BaseObservable {
    constructor(_debugNameData, event, _getValue, _getTransaction, _equalityComparator) {
      super();
      this._debugNameData = _debugNameData;
      this.event = event;
      this._getValue = _getValue;
      this._getTransaction = _getTransaction;
      this._equalityComparator = _equalityComparator;
      this._hasValue = false;
      this.handleEvent = (_value2) => {
        _value2 = this._getValue(_value2);
        var _value = this._value;
        if (!(this._hasValue && this._equalityComparator(_value, _value2))) {
          this._value = _value2;
          if (this._hasValue) {
            subtransaction(
              this._getTransaction(),
              (tx) => {
                for (let observer of this._observers) {
                  tx.updateObserver(observer, this);
                  observer.handleChange(this, undefined);
                }
              },
              () => {
                var debugName = getDebugName(this, this._debugNameData);
                return "Event fired" + (debugName ? `: ${debugName}` : "");
              }
            );
          }
          this._hasValue = true;
        }
      };
    }
    get debugName() {
      var debugName = getDebugName(this, this._debugNameData);
      return "From Event" + (debugName ? `: ${debugName}` : "");
    }
    onFirstObserverAdded() {
      this._subscription = this.event(this.handleEvent);
    }
    onLastObserverRemoved() {
      this._subscription.dispose();
      this._subscription = undefined;
      this._hasValue = false;
      this._value = undefined;
    }
    get() {
      return this._subscription
        ? (this._hasValue || this.handleEvent(undefined), this._value)
        : this._getValue(undefined);
    }
  };
  (function (ns) {
    ns.Observer = Observer;
    ns.batchEventsGlobally = function (tx, callback) {
      var didSetTransaction = false;
      if (globalTransaction === undefined) {
        globalTransaction = tx;
        didSetTransaction = true;
      }
      try {
        callback();
      } finally {
        if (didSetTransaction) {
          globalTransaction = undefined;
        }
      }
    };
  })((observableFromEvent ||= {}));
  Derived = class extends BaseObservable {
    get debugName() {
      return getDebugName(this, this._debugNameData) ?? "(anonymous)";
    }
    constructor(_debugNameData, _computeFn, _handleLastObserverRemoved, _equalityComparator) {
      super();
      this._debugNameData = _debugNameData;
      this._computeFn = _computeFn;
      this._changeTracker = undefined;
      this._handleLastObserverRemoved = _handleLastObserverRemoved;
      this._equalityComparator = _equalityComparator;
      this._state = 0;
      this._value = undefined;
      this._updateCount = 0;
      this._dependencies = new Set();
      this._dependenciesToBeRemoved = new Set();
      this._changeSummary = undefined;
      this._isReaderValid =
        this._isInBeforeUpdate =
        this._didReportChange =
        this._isComputing =
        this._isUpdating =
          false;
      this._delayedStore = this._store = undefined;
      this._removedObserverToCallEndUpdateOn = null;
      this._changeSummary = this._changeTracker?.createChangeSummary(undefined);
    }
    onLastObserverRemoved() {
      this._state = 0;
      this._value = undefined;
      for (let dependency of this._dependencies) dependency.removeObserver(this);
      this._dependencies.clear();
      if (this._store !== undefined) {
        this._store.dispose();
        this._store = undefined;
      }
      if (this._delayedStore !== undefined) {
        this._delayedStore.dispose();
        this._delayedStore = undefined;
      }
      this._handleLastObserverRemoved?.();
    }
    get() {
      if (this._observers.size === 0) {
        let result;
        try {
          this._isReaderValid = true;
          var changeSummary = undefined;
          if (this._changeTracker) {
            changeSummary = this._changeTracker.createChangeSummary(undefined);
            this._changeTracker.beforeUpdate?.(this, changeSummary);
          }
          result = this._computeFn(this, changeSummary);
        } finally {
          this._isReaderValid = false;
        }
        this.onLastObserverRemoved();
        return result;
      }
      do {
        if (this._state === 1)
          for (changeSummary of this._dependencies) {
            changeSummary.reportChanges();
            if (this._state === 2) break;
          }
        if (this._state === 1) {
          this._state = 3;
        }
        if (this._state !== 3) {
          this._recompute();
        }
      } while (this._state !== 3);
      return this._value;
    }
    _recompute() {
      var didChange = false;
      this._isComputing = true;
      this._didReportChange = false;
      var _dependenciesToBeRemoved = this._dependenciesToBeRemoved;
      this._dependenciesToBeRemoved = this._dependencies;
      this._dependencies = _dependenciesToBeRemoved;
      try {
        let _changeSummary = this._changeSummary;
        this._isReaderValid = true;
        if (this._changeTracker) {
          this._isInBeforeUpdate = true;
          this._changeTracker.beforeUpdate?.(this, _changeSummary);
          this._isInBeforeUpdate = false;
          this._changeSummary = this._changeTracker?.createChangeSummary(_changeSummary);
        }
        let hadValue = this._state !== 0,
          _value = this._value;
        this._state = 3;
        let _delayedStore = this._delayedStore;
        if (_delayedStore !== undefined) {
          this._delayedStore = undefined;
        }
        try {
          if (this._store !== undefined) {
            this._store.dispose();
            this._store = undefined;
          }
          this._value = this._computeFn(this, _changeSummary);
        } finally {
          this._isReaderValid = false;
          for (let dependency of this._dependenciesToBeRemoved) dependency.removeObserver(this);
          this._dependenciesToBeRemoved.clear();
          if (_delayedStore !== undefined) {
            _delayedStore.dispose();
          }
        }
        didChange =
          this._didReportChange || (hadValue && !this._equalityComparator(_value, this._value));
      } catch (error) {
        errorHandlerOnUnexpectedError(error);
      }
      this._isComputing = false;
      if (!this._didReportChange && didChange)
        for (let observer of this._observers) observer.handleChange(this, undefined);
      else this._didReportChange = false;
    }
    toString() {
      return `LazyDerived<${this.debugName}>`;
    }
    beginUpdate() {
      if (this._isUpdating) throw new BugIndicatingError("Cyclic deriveds are not supported yet!");
      this._updateCount++;
      this._isUpdating = true;
      try {
        let isFirstUpdate = this._updateCount === 1;
        if (this._state === 3 && ((this._state = 1), !isFirstUpdate))
          for (let observer of this._observers) observer.handlePossibleChange(this);
        if (isFirstUpdate) for (let obs of this._observers) obs.beginUpdate(this);
      } finally {
        this._isUpdating = false;
      }
    }
    endUpdate() {
      this._updateCount--;
      if (this._updateCount === 0) {
        var observers = [...this._observers];
        for (let observer of observers) observer.endUpdate(this);
        if (this._removedObserverToCallEndUpdateOn) {
          observers = [...this._removedObserverToCallEndUpdateOn];
          this._removedObserverToCallEndUpdateOn = null;
          for (let removedObserver of observers) removedObserver.endUpdate(this);
        }
      }
      assertFn(() => this._updateCount >= 0);
    }
    handlePossibleChange(observable) {
      if (
        this._state === 3 &&
        this._dependencies.has(observable) &&
        !this._dependenciesToBeRemoved.has(observable)
      ) {
        this._state = 1;
        for (let observer of this._observers) observer.handlePossibleChange(this);
      }
    }
    handleChange(changedObservable, change) {
      if (
        (this._dependencies.has(changedObservable) &&
          !this._dependenciesToBeRemoved.has(changedObservable)) ||
        this._isInBeforeUpdate
      ) {
        let didChange = false;
        try {
          didChange = this._changeTracker
            ? this._changeTracker.handleChange(
                {
                  changedObservable: changedObservable,
                  change: change,
                  didChange: (observable) => observable === changedObservable,
                },
                this._changeSummary
              )
            : true;
        } catch (error) {
          errorHandlerOnUnexpectedError(error);
        }
        change = this._state === 3;
        if (didChange && (this._state === 1 || change) && ((this._state = 2), change))
          for (let observer of this._observers) observer.handlePossibleChange(this);
      }
    }
    _ensureReaderValid() {
      if (!this._isReaderValid)
        throw new BugIndicatingError(
          "The reader object cannot be used outside its compute function!"
        );
    }
    readObservable(observable) {
      this._ensureReaderValid();
      observable.addObserver(this);
      var value = observable.get();
      this._dependencies.add(observable);
      this._dependenciesToBeRemoved.delete(observable);
      return value;
    }
    get store() {
      this._ensureReaderValid();
      if (this._store === undefined) {
        this._store = new DisposableStore();
      }
      return this._store;
    }
    addObserver(observer) {
      var shouldBeginUpdate = !this._observers.has(observer) && this._updateCount > 0;
      super.addObserver(observer);
      if (shouldBeginUpdate) {
        if (!this._removedObserverToCallEndUpdateOn?.delete(observer)) {
          observer.beginUpdate(this);
        }
      }
    }
    removeObserver(observer) {
      if (this._observers.has(observer) && this._updateCount > 0) {
        if (!this._removedObserverToCallEndUpdateOn) {
          this._removedObserverToCallEndUpdateOn = new Set();
        }
        this._removedObserverToCallEndUpdateOn.add(observer);
      }
      super.removeObserver(observer);
    }
    setValue(_value, transaction, change) {
      this._value = _value;
      _value = this._observers;
      transaction.updateObserver(this, this);
      for (let observer of _value) observer.handleChange(this, change);
    }
  };
  _derivedOpts = derivedOpts;
  ObservableValue = class extends BaseObservable {
    get debugName() {
      return getDebugName(this, this._debugNameData) ?? "ObservableValue";
    }
    constructor() {
      var _debugNameData = new DebugNameData(undefined, "hovered");
      super();
      this._debugNameData = _debugNameData;
      this._equalityComparator = _equalityComparator;
      this._value = false;
    }
    get() {
      return this._value;
    }
    set(value, transaction, change) {
      if (change !== undefined || !this._equalityComparator(this._value, value)) {
        var transactionImpl;
        transaction ||= transactionImpl = new TransactionImpl(() => `Setting ${this.debugName}`);
        try {
          this._setValue(value);
          for (let observer of this._observers) {
            transaction.updateObserver(observer, this);
            observer.handleChange(this, change);
          }
        } finally {
          if (transactionImpl) {
            transactionImpl.finish();
          }
        }
      }
    }
    toString() {
      return `${this.debugName}: ${this._value}`;
    }
    _setValue(_value) {
      this._value = _value;
    }
  };
  keepObserved = function (observable) {
    var keepAliveObserver = new KeepAliveObserver(false);
    observable.addObserver(keepAliveObserver);
    return new FunctionDisposable(() => {
      observable.removeObserver(keepAliveObserver);
    });
  };
  recomputeInitiallyAndOnChange = function (observable, handleValue) {
    var keepAliveObserver = new KeepAliveObserver(true, handleValue);
    observable.addObserver(keepAliveObserver);
    try {
      keepAliveObserver.beginUpdate(observable);
    } finally {
      keepAliveObserver.endUpdate(observable);
    }
    return new FunctionDisposable(() => {
      observable.removeObserver(keepAliveObserver);
    });
  };
  KeepAliveObserver = class {
    constructor(_forceRecompute, _handleValue) {
      this._forceRecompute = _forceRecompute;
      this._handleValue = _handleValue;
      this._counter = 0;
    }
    beginUpdate() {
      this._counter++;
    }
    endUpdate(observable) {
      if (this._counter === 1 && this._forceRecompute) {
        if (this._handleValue) {
          this._handleValue(observable.get());
        } else {
          observable.reportChanges();
        }
      }
      this._counter--;
    }
    handlePossibleChange() {}
    handleChange() {}
  };
  getWindow3 = (function () {
    var map = new Map();
    ensureCodeWindow();
    var mainWindowEntry = {
      window: safeWindow,
      disposables: new DisposableStore(),
    };
    map.set(safeWindow.vscodeWindowId, mainWindowEntry);
    var emitter = new Emitter(),
      emitter2 = new Emitter(),
      emitter3 = new Emitter();
    return {
      onDidRegisterWindow: emitter.event,
      onWillUnregisterWindow: emitter3.event,
      onDidUnregisterWindow: emitter2.event,
      registerWindow(codeWindow) {
        if (map.has(codeWindow.vscodeWindowId)) return DisposableNone2;
        var disposableStore = new DisposableStore(),
          windowEntry = {
            window: codeWindow,
            disposables: disposableStore.add(new DisposableStore()),
          };
        map.set(codeWindow.vscodeWindowId, windowEntry);
        disposableStore.add(
          new FunctionDisposable(() => {
            map.delete(codeWindow.vscodeWindowId);
            emitter2.fire(codeWindow);
          })
        );
        disposableStore.add(
          addDisposableListener2(codeWindow, "beforeunload", () => {
            emitter3.fire(codeWindow);
          })
        );
        emitter.fire(windowEntry);
        return disposableStore;
      },
      getWindows() {
        return map.values();
      },
      getWindowsCount() {
        return map.size;
      },
      getWindowId(codeWindow) {
        return codeWindow.vscodeWindowId;
      },
      hasWindow(windowId) {
        return map.has(windowId);
      },
      getWindowById: function (windowId, fallbackToMain) {
        return (
          (typeof windowId === "number" ? map.get(windowId) : undefined) ??
          (fallbackToMain ? mainWindowEntry : undefined)
        );
      },
      getWindow(target) {
        return target?.ownerDocument?.defaultView
          ? target.ownerDocument.defaultView.window
          : target?.view
            ? target.view.window
            : safeWindow;
      },
      getDocument(target) {
        return getWindow3(target).document;
      },
    };
  })().getWindow;
  DomListener2 = class DomListenerImpl {
    constructor(_node, JSC$14459__type, JSC$14459__handler, options) {
      this._node = _node;
      this.JSC$14459__type = JSC$14459__type;
      this.JSC$14459__handler = JSC$14459__handler;
      this.JSC$14459__options = options || false;
      this._node.addEventListener(
        this.JSC$14459__type,
        this.JSC$14459__handler,
        this.JSC$14459__options
      );
    }
    dispose() {
      if (this.JSC$14459__handler) {
        this._node.removeEventListener(
          this.JSC$14459__type,
          this.JSC$14459__handler,
          this.JSC$14459__options
        );
        this.JSC$14459__handler = this._node = null;
      }
    }
  };
  RemoteAuthorities._preferredWebSchema = /^https:/.test(safeWindow.location?.href ?? "")
    ? "https"
    : "http";
  (function (dom) {
    function createElemFactory(namespace) {
      return (tag, attrs, children) => {
        var className = attrs.class;
        delete attrs.class;
        var ref = attrs.ref;
        delete attrs.ref;
        var obsRef = attrs.obsRef;
        delete attrs.obsRef;
        return new ObserverNodeWithElement(tag, ref, obsRef, namespace, className, attrs, children);
      };
    }
    function createTagFactory(tag, namespace) {
      var elemFactory = createElemFactory(namespace);
      return (attrs, children) => elemFactory(tag, attrs, children);
    }
    dom.div = createTagFactory("div");
    dom.elem = createElemFactory(undefined);
    dom.svg = createTagFactory("svg", "http://www.w3.org/2000/svg");
    dom.svgElem = createElemFactory("http://www.w3.org/2000/svg");
    dom.ref = function () {
      function refCallback(element) {
        currentElement = element;
      }
      var currentElement = undefined;
      Object.defineProperty(refCallback, "element", {
        get() {
          if (!currentElement)
            throw new BugIndicatingError(
              "Make sure the ref is set before accessing the element. Maybe wrong initialization order?"
            );
          return currentElement;
        },
      });
      return refCallback;
    };
  })((observerDom ||= {}));
  ObserverNode = class {
    constructor(tag, ref, obsRef, namespace, className, attrs, children) {
      this._deriveds = [];
      this._didMouseMoveDuringHover = this._isHovered = undefined;
      this._element = namespace
        ? document.createElementNS(namespace, tag)
        : document.createElement(tag);
      if (ref) {
        ref(this._element);
      }
      if (obsRef) {
        this._deriveds.push(
          derived((reader) => {
            obsRef(this);
            reader.store.add({
              dispose: () => {
                obsRef(null);
              },
            });
          })
        );
      }
      if (className) {
        if (hasObservable(className)) {
          this._deriveds.push(
            derived(this, (reader) => {
              setClassName(this._element, getClassName(className, reader));
            })
          );
        } else {
          setClassName(this._element, getClassName(className));
        }
      }
      for (let [rawKey, rawValue] of Object.entries(attrs)) {
        let attrName = rawKey,
          tabIndex = rawValue;
        if (attrName === "style")
          for (let [styleKey, rawStyleValue] of Object.entries(tabIndex)) {
            let styleValue = rawStyleValue,
              cssProperty = camelCaseToHyphenCase(styleKey);
            if (isObservable(styleValue)) {
              this._deriveds.push(
                derivedOpts(
                  {
                    owner: this,
                    debugName: () => `set.style.${cssProperty}`,
                  },
                  (reader) => {
                    this._element.style.setProperty(
                      cssProperty,
                      convertCssValue(styleValue.read(reader))
                    );
                  }
                )
              );
            } else {
              this._element.style.setProperty(cssProperty, convertCssValue(styleValue));
            }
          }
        else if (attrName === "tabIndex") {
          if (isObservable(tabIndex))
            this._deriveds.push(
              derived(this, (reader) => {
                this._element.tabIndex = tabIndex.read(reader);
              })
            );
          else this._element.tabIndex = tabIndex;
        } else if (attrName.startsWith("on")) this._element[attrName] = tabIndex;
        else if (isObservable(tabIndex))
          this._deriveds.push(
            derivedOpts(
              {
                owner: this,
                debugName: () => `set.${attrName}`,
              },
              (reader) => {
                setOrRemoveAttribute(this._element, attrName, tabIndex.read(reader));
              }
            )
          );
        else setOrRemoveAttribute(this._element, attrName, tabIndex);
      }
      if (children) {
        let flattenChildren = (reader, child) =>
          isObservable(child)
            ? flattenChildren(reader, child.read(reader))
            : Array.isArray(child)
              ? child.flatMap((item) => flattenChildren(reader, item))
              : child instanceof ObserverNode
                ? (reader && readObserverNodeDeriveds(child, reader), [child._element])
                : child
                  ? [child]
                  : [];
        tag = derived(this, (reader) => {
          this._element.replaceChildren(...flattenChildren(reader, children));
        });
        this._deriveds.push(tag);
        if (!hasObservableChild(children)) {
          tag.get();
        }
      }
    }
    get isHovered() {
      if (!this._isHovered) {
        let _isHovered = new ObservableValue();
        this._element.addEventListener("mouseenter", () => _isHovered.set(true, undefined));
        this._element.addEventListener("mouseleave", () => _isHovered.set(false, undefined));
        this._isHovered = _isHovered;
      }
      return this._isHovered;
    }
  };
  ObserverNodeWithElement = class extends ObserverNode {
    get element() {
      return this._element;
    }
  };
  ConversationCommandHandlers = () => {
    var goToNewConversation = useGoToNewConversation(),
      customOpenNewConversation = useCustomOpenNewConversation(),
      store = useStore(),
      dispatch = useDispatch(),
      isSplitViewEnabled = useIsSplitViewEnabled(),
      selector = useSelector((state) => state.multiConvoLayout?.rootNode?.type === "split"),
      closeActiveAuxTab = useCloseActiveAuxTab(),
      canExecute = useFeatureManager(),
      canExecute2 = useProjectManagementService(),
      isStandaloneEnabled = canExecute.get("enableStandaloneConversations"),
      panelScope = usePanelScope(),
      getIsSidePanelOpen = useGetIsSidePanelOpen(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      openNewAuxTabView = useOpenNewAuxTabView(panelScope),
      {
        reopenClosedSidePanelTab: reopenClosedSidePanelTab,
        canReopenClosedSidePanelTab: canReopenClosedSidePanelTab,
      } = useReopenClosedAuxTab(),
      getFocusedCascadeId = useGetFocusedCascadeId(),
      { getActiveEditor: getActiveEditor } = React.useContext(InputRegistryContext),
      currentProjectId = useCurrentProjectId(),
      current =
        currentProjectId && currentProjectId !== "outside-of-project"
          ? currentProjectId
          : undefined,
      current2 = useSelector((state) => state.newConvoResourceSelector?.lastSelectedProjectId),
      projectListState = useObservableState(canExecute2.projectListStateProvider),
      projectIds = (projectListState?.projectIds ?? []).filter(
        (item) => item !== "outside-of-project"
      );
    canExecute2 = projectIds[0];
    var currentRef = React.useRef(current);
    if (current) {
      currentRef.current = current;
    } else {
      if (!(!current2 || (projectListState && !projectIds.includes(current2)))) {
        currentRef.current = current2;
      }
    }
    var handleOpenNewWindow =
      !currentRef.current || (projectListState && !projectIds.includes(currentRef.current))
        ? undefined
        : currentRef.current;
    current2 =
      !current2 || (projectListState && !projectIds.includes(current2)) ? undefined : current2;
    var current3 = current ?? current2 ?? handleOpenNewWindow ?? canExecute2;
    if (current3 && !currentRef.current) {
      currentRef.current = current3;
    }
    var reusedEnvironmentId = useReusedEnvironmentId(current3),
      isMagicWorkspaceSelected = useIsMagicWorkspaceSelected(),
      isPseudoProjectSelected = useIsPseudoProjectSelected(),
      magicWorkspaceEnabled =
        canExecute.get("projectsCustomizations")?.magicWorkspaceEnabled ?? false,
      handleOpenNewConversation = React.useCallback(() => {
        if (getFocusedCascadeId()) {
          if (customOpenNewConversation) customOpenNewConversation(currentProjectId);
          else {
            dispatch(setMagicWorkspaceSelected(false));
            dispatch(setPseudoProjectSelected(false));
            goToNewConversation(currentProjectId, current ? reusedEnvironmentId : undefined);
          }
        } else {
          var cycleModes = [];
          if (current3 !== undefined) {
            cycleModes.push("project");
          }
          if (isStandaloneEnabled) {
            cycleModes.push("standalone");
          }
          if (magicWorkspaceEnabled) {
            cycleModes.push("magicWorkspace");
          }
          if (cycleModes.length !== 0) {
            var currentModeIndex = cycleModes.indexOf(
              isMagicWorkspaceSelected
                ? "magicWorkspace"
                : isPseudoProjectSelected || currentProjectId !== "outside-of-project"
                  ? "project"
                  : "standalone"
            );
            switch (
              cycleModes[currentModeIndex === -1 ? 0 : (currentModeIndex + 1) % cycleModes.length]
            ) {
              case "standalone":
                dispatch(setMagicWorkspaceSelected(false));
                dispatch(setPseudoProjectSelected(false));
                goToNewConversation("outside-of-project");
                break;
              case "magicWorkspace":
                dispatch(setMagicWorkspaceSelected(true));
                dispatch(setPseudoProjectSelected(false));
                queueMicrotask(() => {
                  if (document.hasFocus()) {
                    getActiveEditor()?.focus();
                  }
                });
                break;
              case "project":
                dispatch(setMagicWorkspaceSelected(false));
                dispatch(setPseudoProjectSelected(false));
                if (current3) goToNewConversation(current3, reusedEnvironmentId);
            }
          }
        }
      }, [
        getFocusedCascadeId,
        dispatch,
        goToNewConversation,
        customOpenNewConversation,
        currentProjectId,
        current,
        reusedEnvironmentId,
        current3,
        isStandaloneEnabled,
        magicWorkspaceEnabled,
        isMagicWorkspaceSelected,
        isPseudoProjectSelected,
        getActiveEditor,
      ]);
    current2 = React.useCallback(() => {
      var topModal = getTopActiveModal();
      if (topModal) topModal.getOnClose()?.();
      else if (panelScope && getIsSidePanelOpen(panelScope)) closeActiveAuxTab();
      else {
        topModal = store.getState().multiConvoLayout;
        if (
          isSplitViewEnabled &&
          topModal?.rootNode?.type === "split" &&
          (topModal = topModal.focusedPaneId)
        ) {
          dispatch(closePane(topModal));
          return;
        }
        if (getFocusedCascadeId()) {
          handleOpenNewConversation();
        }
      }
    }, [
      getIsSidePanelOpen,
      panelScope,
      store,
      dispatch,
      isSplitViewEnabled,
      getFocusedCascadeId,
      handleOpenNewConversation,
      closeActiveAuxTab,
    ]);
    canExecute2 = React.useCallback(() => {
      if (getTopActiveModal() || (panelScope && getIsSidePanelOpen(panelScope))) return true;
      var multiConvoLayout = store.getState().multiConvoLayout;
      return isSplitViewEnabled &&
        multiConvoLayout?.rootNode?.type === "split" &&
        multiConvoLayout.focusedPaneId
        ? true
        : !!getFocusedCascadeId();
    }, [getIsSidePanelOpen, panelScope, store, isSplitViewEnabled, getFocusedCascadeId]);
    var resolveParentUrl = useResolveParentUrl();
    currentRef = canExecute.runtimeEnvironment?.host;
    currentRef =
      currentRef !== undefined &&
      matchesRuntimeHost(runtimeHosts.Web.Desktop, currentRef) &&
      isPwaRuntimeHost(currentRef);
    handleOpenNewWindow = React.useCallback(() => {
      var remoteControlPath = prefixRemoteControlPath("/");
      openSafeUrlInNewTab(resolveParentUrl(remoteControlPath) ?? remoteControlPath);
    }, [resolveParentUrl]);
    var commandMetadata = useCommandMetadata("cancelInvocation"),
      isMac =
        canExecute.runtimeEnvironment?.os !== undefined
          ? canExecute.runtimeEnvironment.os === "darwin"
          : undefined;
    canExecute = React.useCallback(
      (event) => {
        var isSuppressed;
        if (
          (isSuppressed =
            event &&
            commandMetadata &&
            matchesCommandKeybinding(event, commandMetadata, undefined, isMac))
        )
          a: {
            event = event.target;
            for (let suppressor of cancelInvocationSuppressors)
              if (suppressor(event)) {
                isSuppressed = true;
                break a;
              }
            isSuppressed = false;
          }
        return !isSuppressed;
      },
      [commandMetadata, isMac]
    );
    projectListState = React.useCallback(() => {
      var focusedPaneId = store.getState().multiConvoLayout?.focusedPaneId;
      dispatch(
        splitPane({
          targetPaneId: focusedPaneId,
          cascadeId: "_new",
          direction: "horizontal",
        })
      );
    }, [store, dispatch]);
    projectIds = React.useCallback(() => {
      var focusedPaneId = store.getState().multiConvoLayout?.focusedPaneId;
      dispatch(
        splitPane({
          targetPaneId: focusedPaneId,
          cascadeId: "_new",
          direction: "vertical",
        })
      );
    }, [store, dispatch]);
    var handleEqualizePaneSizes = React.useCallback(() => {
      dispatch(equalizePaneSizes());
    }, [dispatch]);
    useCommandHandler("openNewConversation", handleOpenNewConversation);
    useCommandHandler("closeTab", current2, undefined, {
      canExecute: canExecute2,
      allowDuringBlockingModal: true,
    });
    useCommandHandler(
      isAuxPaneRedesignEnabled && panelScope ? "openNewAuxTab" : undefined,
      openNewAuxTabView
    );
    useCommandHandler(
      isAuxPaneRedesignEnabled && panelScope ? "reopenClosedAuxTab" : undefined,
      reopenClosedSidePanelTab,
      undefined,
      {
        canExecute: canReopenClosedSidePanelTab,
      }
    );
    useCommandHandler(
      isSplitViewEnabled ? "splitConvoHorizontal" : undefined,
      projectListState,
      undefined,
      {
        canExecute: canExecute,
      }
    );
    useCommandHandler(
      isSplitViewEnabled ? "splitConvoVertical" : undefined,
      projectIds,
      undefined,
      {
        canExecute: canExecute,
      }
    );
    useCommandHandler(
      isSplitViewEnabled && selector ? "equalizeSplitPanes" : undefined,
      handleEqualizePaneSizes
    );
    useCommandHandler(currentRef ? "openNewWindow" : undefined, handleOpenNewWindow);
    return null;
  };
  config2 = {
    title: "Automations",
    sidebarLabel: "Automations",
    emptyMessageSingular: "automation",
    emptyMessagePlural: "automations",
    filter: (automation) => !automation.config?.hasWebUi && !automation.pluginPath,
  };
  useAutomationsNavigation2 = () => {
    var automationsNavigation = useAutomationsNavigation(),
      isOpen = useIsSidecarsOpen();
    return React.useMemo(
      () => ({
        ...automationsNavigation,
        isOpen: isOpen,
      }),
      [automationsNavigation, isOpen]
    );
  };
  useAutomationsNavigation = () => {
    var navigate = useNavigateToSidecars();
    return React.useMemo(
      () => ({
        config: config2,
        path: "/sidecars",
        navigate: navigate,
      }),
      [navigate]
    );
  };
  ScheduledTasksCommandHandler = () => {
    var isExtensibilityEnabled = useFeatureManager().get("extensibility");
    isExtensibilityEnabled = useObservableState(isExtensibilityEnabled?.enabled) ?? false;
    var { navigate: navigate } = useAutomationsNavigation2();
    useCommandHandler(isExtensibilityEnabled ? "openScheduledTasks" : undefined, navigate);
    return null;
  };
  useCascadeNuxActions = (nux) => {
    var pushUpdate = useNuxesProvider().pushUpdate,
      { triggerShowSettingsModal: triggerShowSettingsModal } = useSettingsModal(),
      dispatch = useDispatch(),
      { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
      navigateToCustomView = useNavigateToCustomView(),
      { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      registerNuxInteraction = useRegisterNuxInteraction(),
      dismissNux = React.useCallback(
        (nuxId) => {
          pushUpdate({
            kind: "dismiss",
            nuxId: nuxId,
          });
        },
        [pushUpdate]
      ),
      onPrimaryClick = React.useCallback(() => {
        dismissNux(24);
        dispatch(reset());
        if (isGoogleInternal) {
          dispatch(
            setSelectedFolders([
              {
                resource: {
                  type: 2,
                },
              },
            ])
          );
        }
        dispatch(setStep("folderSelection"));
        dispatch(setIsOpen(true));
      }, [dismissNux, dispatch, isGoogleInternal]),
      onSecondaryClick = React.useCallback(() => {
        dismissNux(24);
      }, [dismissNux]),
      onPrimaryClick2 = React.useCallback(() => {
        triggerShowSettingsModal({
          targetScreen: "App",
          targetSection: "remote-control",
        });
        dismissNux(38);
      }, [triggerShowSettingsModal, dismissNux]),
      onSecondaryClick2 = React.useCallback(() => {
        dismissNux(38);
      }, [dismissNux]),
      onPrimaryClick3 = React.useCallback(() => {
        triggerShowSettingsModal({
          targetScreen: "General",
          targetSection: "agent-permissions",
        });
        dismissNux(68);
      }, [triggerShowSettingsModal, dismissNux]),
      onSecondaryClick3 = React.useCallback(() => {
        dismissNux(68);
      }, [dismissNux]),
      onPrimaryClick4 = React.useCallback(() => {
        navigateToCustomView("remote-control");
        dismissNux(65);
      }, [navigateToCustomView, dismissNux]),
      onSecondaryClick4 = React.useCallback(() => {
        dismissNux(65);
      }, [dismissNux]),
      g1RedirectUrl = nux?.g1RedirectUrl,
      onPrimaryClick5 = React.useCallback(() => {
        if (g1RedirectUrl) {
          openUrlInSystemBrowser(g1RedirectUrl);
        }
        registerNuxInteraction(67, 2);
        dismissNux(67);
      }, [g1RedirectUrl, openUrlInSystemBrowser, registerNuxInteraction, dismissNux]),
      onSecondaryClick5 = React.useCallback(() => {
        registerNuxInteraction(67, 1);
        dismissNux(67);
      }, [registerNuxInteraction, dismissNux]);
    switch (nux?.uid) {
      case 24:
        return {
          primaryCtaText: nux.primaryCtaText || "Create a Project",
          onPrimaryClick: onPrimaryClick,
          secondaryCtaText: "Not now",
          onSecondaryClick: onSecondaryClick,
        };
      case 38:
        return {
          primaryCtaText: nux.primaryCtaText || "Get Started",
          onPrimaryClick: onPrimaryClick2,
          secondaryCtaText: "Dismiss",
          onSecondaryClick: onSecondaryClick2,
        };
      case 68:
        return {
          primaryCtaText: nux.primaryCtaText || "Review permissions",
          onPrimaryClick: onPrimaryClick3,
          secondaryCtaText: "Got it",
          onSecondaryClick: onSecondaryClick3,
        };
      case 65:
        return {
          primaryCtaText: nux.primaryCtaText || "Open Remote Control",
          onPrimaryClick: onPrimaryClick4,
          secondaryCtaText: "Dismiss",
          onSecondaryClick: onSecondaryClick4,
        };
      case 67:
        return {
          primaryCtaText: nux.primaryCtaText || "Invite now",
          onPrimaryClick: onPrimaryClick5,
          secondaryCtaText: "Not now",
          onSecondaryClick: onSecondaryClick5,
        };
      default:
        return {};
    }
  };
  useActiveNux = () => {
    var nuxesState = useNuxesState(),
      isOnboardingComplete = useIsOnboardingComplete(),
      isSignedOut = useSelector(selectCurrentAuthState)?.state;
    isSignedOut = isSignedOut === "signedOut" || isSignedOut === "loginError";
    var hiddenNuxes = useHiddenNuxes(),
      [canShowNux, setCanShowNux] = React.useState(false);
    if (isSignedOut && canShowNux) {
      setCanShowNux(false);
    } else {
      if (!(!isOnboardingComplete || canShowNux || isSignedOut)) {
        setCanShowNux(true);
      }
    }
    return React.useMemo(() => {
      if (canShowNux) return getNextReadyNux(nuxesState, hiddenNuxes);
    }, [nuxesState, canShowNux, hiddenNuxes]);
  };
  NuxCard = ({
    nux: nux,
    logEvent: logEvent,
    handleDismissNux: handleDismissNux,
    bodyContent: bodyContent,
    primaryCtaText: primaryCtaText,
    onPrimaryClick: onPrimaryClick,
    secondaryCtaText: secondaryCtaText,
    onSecondaryClick: onSecondaryClick,
    onClose: onClose,
  }) => {
    a: switch (nux.icon) {
      case codeiumCommonPb.CascadeNUXIcon.CASCADE_NUX_ICON_ANTIGRAVITY_BROWSER:
        var iconElement = <Icon className="h-3.5 w-3.5 flex-none stroke-primary" />;
        break a;
      default:
        iconElement = null;
    }
    var hasPrimaryAction = onPrimaryClick !== undefined,
      logInteraction = (interaction) => {
        logEvent(analyticsEvents.CASCADE_CLICK_EVENT, {
          extra: {
            type: nux.analyticsEventName,
            interaction: interaction,
          },
        });
      };
    React.useEffect(() => {
      logEvent(analyticsEvents.CASCADE_IMPRESSION_EVENT, {
        extra: {
          type: nux.analyticsEventName,
        },
      });
    }, [nux, logEvent]);
    return (
      <div data-testid="nux-card" className="relative w-full">
        {onClose && (
          <button
            type="button"
            aria-label="Close"
            onClick={() => {
              logInteraction("closed");
              onClose();
            }}
            className="absolute right-2 top-2 z-10 rounded p-1 text-secondary-foreground hover:text-foreground"
          >
            <SymbolIcon name="close" size={16} />
          </button>
        )}
        {nux.videoUrl ? (
          <video
            src={nux.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="h-auto w-full object-contain"
          />
        ) : nux.imageUrl ? (
          <img src={nux.imageUrl} alt="" className="h-auto w-full object-cover" />
        ) : null}
        <div className="p-3 flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            {iconElement}
            <div className="text-lg font-medium text-foreground">{nux.title}</div>
          </div>
          {bodyContent !== undefined ? (
            <div className="text-secondary-foreground">{bodyContent}</div>
          ) : nux.body ? (
            <div className="text-secondary-foreground">{nux.body}</div>
          ) : null}
          {hasPrimaryAction ? (
            <div className="flex items-center justify-between pt-1">
              {nux.learnMoreUrl ? (
                <a
                  href={nux.learnMoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer text-secondary-foreground hover:text-foreground hover:underline"
                  onClick={() => {
                    logInteraction("learn_more");
                    handleDismissNux(nux.uid);
                  }}
                >
                  Learn more
                </a>
              ) : (
                <div />
              )}
              <div className="flex items-center justify-end gap-2">
                {onSecondaryClick && secondaryCtaText && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      logInteraction("dismissed");
                      onSecondaryClick();
                    }}
                  >
                    {secondaryCtaText}
                  </Button>
                )}
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    logInteraction("accepted");
                    onPrimaryClick?.();
                  }}
                >
                  {primaryCtaText ?? "Got it"}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-start gap-2 pt-1">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  logInteraction("dismissed");
                  handleDismissNux(nux.uid);
                }}
              >
                Dismiss
              </Button>
              {nux.learnMoreUrl && (
                <a
                  href={nux.learnMoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer text-secondary-foreground hover:text-foreground hover:underline"
                  onClick={() => {
                    logInteraction("learn_more");
                    handleDismissNux(nux.uid);
                  }}
                >
                  Learn more
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };
}
