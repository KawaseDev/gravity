// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (19_onboarding_and_chat_steps_a)
 * Description: Rerender tracker, onboarding flows, chat step renderers
 * Top-level functions: 244 | JSX elements: 708 | Exports: 119 | Imports from 17 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  codeiumCommonPb,
  create,
  useToolkitServicesContext,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  getGenericStepRenderInfo,
  getUriBasenameOrRaw,
  isAgentStateRunning,
  selector2,
  resolveTypedTrajectoryStep,
  analyticsEvents,
  isPlannerResponseError,
  uiErrorIds,
  generateUuid,
  parseUri,
  timestampFromDate,
  selector4,
  timestampDate,
  UriUtils,
  backgroundTasksSelector2,
  accumulatedSectionsSelector,
  getScheduledTimerDeadlineMs,
  tryToFileUri,
  jetskiCortexPb,
  stripUriFragment,
} from "./04_protobuf_xstate_diff";
import {
  noopStateProvider,
  isTempAbfsWorkspaceUri,
  shouldOmitTokenColor,
  useFeatureManager,
  isElectronPlatform,
  useLatestRef4,
  usePersistentState,
  ProjectSchema,
  joinClassNames,
  parseCssStyleString,
  areOptionalMessagesEqual,
} from "./05_connectrpc_services";
import {
  selectActiveOrParentCascadeId,
  isMacOS,
  isMember,
  selectActiveOrChildCascadeId,
  selectIsConversationCreating,
  UpdateServiceContext,
  setIframeSrcWithIntent,
  getCascadeWorkingStatus,
  removeNotification,
  selectNotifications,
  ManagerSyncedStateProvider,
  selectVisibleProjectConversations,
  setOverviewPanelOpen,
  initialTrajectorySummariesState,
  getTrajectorySummary,
  selectCurrentAuthState,
  ReactReduxContext,
  getStepError,
  useStore,
  normalizeUserErrorDetails,
  useDispatch,
  useExtensionBridgeClient,
  useSelector,
  stripErrorId,
  useObservableSelector,
  formatErrorMessage,
  useStoreState,
  useObservableState,
  useShowNotification,
  useTokenizationService,
  usePrefValue,
  skipToken,
  FileSystemProvidersContext,
  setMagicWorkspaceSelected,
  useProjectManagementService,
  setLastSelectedProject,
  updateArtifactComments,
  getLastUserInputTimeMs,
  getSummaryLastModifiedMs,
  isDev,
} from "./06_redux_settings_zod";
import {
  SymbolIcon,
  fnv1aHash,
  toOneBasedLine,
  createQuoteScopeItem,
  createTextBlockScopeItem,
  sanitizeScopeLabel,
} from "./07_icons_and_svg_primitives";
import {
  useStableCallback,
  LaptopShieldIcon,
  dirname,
  useRunningBrowserSubagentIds,
  encodeBytesToBase64,
  matchesFocusVisible,
  LoadingSpinner,
  ContextMenuPopupProvider,
  TerminalSquareIcon,
  useResolveFolderQuery,
  useWindowFocused,
  hideQuickPickAction,
  EMPTY,
  createTimeout,
  isString,
  insertContextScopeMentions,
  FunctionDisposable,
  setOpen,
  useTimeout,
  useIsUserStatusLoaded,
  activeTriggerProps,
  AgentServiceContext,
  useRefWithInit,
  selectActiveAgentCount,
  useRecordError,
  useRenderElement,
  ok,
  RunOnceScheduler,
  stateAttributesMapping9,
  Disposable,
  localize,
  formatCompactRelativeTime,
  selectColorTheme,
  getActiveLayoutCascadeIds,
  useIsoLayoutEffect,
  getWindow,
  isElement,
  getDocument,
  usePortalContainer,
  useLspReferences,
  basename,
  Emitter,
  parseUri2,
  getTrajectoryTitle,
  useButton,
  selectUserStatus,
  usePrefixedId,
  useAgentServiceContext,
  useModalStackEntry,
  activeElement,
  basename2,
  hasOpenChildOverlay,
  contains,
  useFirstWaitingPermissionSubagent,
  getTarget,
  getWorkspaceDisplayName,
} from "./08_ui_primitives_floating_date";
import {
  extractBrainCascadeId,
  useIsLocalConversation,
  Button,
  useBuildBindings,
  FloatingPortalLite,
  LinkWrapper,
  FocusGuard,
  CompactTooltipBaseUi,
  useSyncedValues,
  CortexStepHandlerContext,
  NestedOverlayContext,
  useCortexStepHandler,
  Modal,
  ReactStore,
  useConversationId,
  createBaseUiSelector,
  useConversationLocation,
  BrowserPaneContext,
  useOpenChangeComplete,
  HoverOverlay,
  useBrowserPane,
  HoverOverlayTrigger,
  getNativeContextMenuHandler,
  HoverOverlayPortal,
  resolveLinkOpenPolicy,
  HoverOverlayPositioner,
  GutterHoverCommentButton,
  useLinkOpenPolicy,
  HoverOverlayPopup,
  isEditableElement,
  isInsideAriaModal,
  Checkbox,
  TruncatedPath,
  TrajectoriesProvider,
  useFloatingRootContext,
  createArtifactRef,
  useGetAgentState,
  POPUP_COLLISION_AVOIDANCE,
  style8,
  addEventListenerWithCleanup,
  mergeCleanups,
  isBookmarkUrlUri,
  normalizeLocalFileUri,
  linkOpenGeneration,
  nextLinkOpenGeneration,
  loadBookmarkUrl,
  useAnchorPositioning,
  getSnapshotBookmarkUrl,
  isRemoteBrainArtifactUri,
  usePositioner,
  inertValue,
} from "./09_agent_state_and_modals";
import {
  ScrollContainerProvider,
  DebugLoggerProvider,
  ClearScrollClaimProvider,
  CompactTooltipProvider,
  InputBoxProvider,
  useLogEvent,
  useLogClickEvent,
  useOptimisticTrajectorySelector,
  RootCopyContextMenu,
  generateUuid2,
  useStableUuid,
  useAgentWindowConfig,
} from "./10_window_render_artifacts";
import {
  PopoverClose2,
  useCommandsService,
  useCommandHandler,
  activeBrowserAgentManager,
  useIsMobileLayout,
  getElementTransform,
  getDisplacement,
  BottomSheetContext,
  BottomSheet,
  PopoverItem,
  Popover,
  PopoverTrigger2,
  PopoverContent,
  subscribeBrowserAgentManager,
  useConversationCapabilities,
  useIframeKeybindingBridge,
  useKeybindingLabel,
} from "./11_tanstack_dnd_browser_history";
import {
  isTrajectoryUnread2,
  InputRegistryProvider,
  useIsConversationPinned,
  useCascadeRunStatus,
  useIsPendingUserInteraction,
  useGetEffectiveProjectId,
  usePendingWaitingStep,
  useOpenConversation,
  useWaitingSubagentCount,
  useRunningSubagentCount,
  useSetProjectSearchParam,
  useSoleRunningSubagent,
  useTrajectoryLastModified,
  useIsAutomationTrajectory,
  useIsAuxPaneRedesignEnabled,
  useTrajectorySummaryMeta,
  useGetPanelScope,
  shouldShowCascadeUnread,
  useIsCascadeUnread,
  useUpdateSearchParams,
  useUrlProjectId,
  useIsCascadeFullyIdle,
  useActiveCascadeId,
  classifySidecarTrajectory,
  useHasRunningSubagents,
  useFindContext,
  useServerUnreadSummaries,
  useGetConversationEnvironmentId,
} from "./12_comments_find_editor";
import {
  useUserAccountSettings,
  useCopyToClipboard,
  ToggleSwitch,
  CollapsibleSection,
  useOpenAuxTab,
  useBrowserPane2,
  getPanelScopeKey2,
  APP_NAME,
} from "./13_dev_controls_and_flags";
import {
  OverlayMenuCheckboxItem,
  useProjectTerminology,
  InteractiveFolderPickerContextProvider,
  DropdownMenuRadioGroup,
  OverlayMenuRadioItem,
  SplitPane,
  DropdownMenu,
  OverlayScrollbar,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  MenuSeparator,
  QuickInputBoxContextProvider,
  DropdownMenuGroup,
  TerminalStoreProvider,
  OverlayMenuGroupLabel,
  useQuickInputHelpers,
  useNewConversationDefault,
  useSidecarViews,
  UnavailableFoldersProvider,
  getSidecarProjectId,
  useMcpServerStates,
  useOnShowSettingsModal,
  useOnHideSettingsModal,
  DiagnosticsServiceProvider,
  useEmptySidecarProjectIds,
  useQuickInputBox,
} from "./14_terminal_settings_onboarding";
import {
  SettingsModalHost,
  getSourceStepIndex,
  useRefreshUserStatus,
  ShimmerText,
  isStepInProgress,
  hasLastTrajectoryStep,
  getCodeActionTargetUri,
  isHiddenTrajectoryStep,
  useIsBattleConversation,
  getLatestStepFocusTitle,
} from "./15_xterm_terminal_engine";
import {
  CommandPaletteProviders,
  DiagnosticsCommandHandler,
  SettingsSyncedStateProvider,
  FastPickModal,
  useOpenProjectSettings,
  StatusBarComponentProvider,
  FocusInputCommandHandler,
  ExtensionCommentsSync,
  NavigationCommandHandlers,
  AgentOptimisticTrajectoryProvider,
  ClearNotificationsOnFocus,
  NewTerminalTabCommandHandler,
  CustomizationsStoreProvider,
  OpenSettingsCommandHandler,
  VcsDropInHost,
  VcsStateWatchers,
  SplitTerminalCommandHandler,
  TerminalSurfaceProvider,
  ToggleThemeCommandHandler,
  TrajectoryMigrationModal,
  AuxPaneCommandHandlers,
  ConversationRouteSync,
  ExtensionConversationsSync,
  FileThemeIcon,
  PluginDeepLinkHandler,
  ToggleBottomPaneCommandHandler,
  SshNewProjectIntentHandler,
  PromptDeepLinkHandler,
  ExtensionContextCategoriesSync,
  ExternalLinkConfirmDialog,
  ConsoleLogsRpcHandler,
  SshRemoteCommandHandlers,
  AiStudioProjectImportModal,
  SignOutRpcHandler,
  TerminalStyles,
  SidebarOpenContextProvider,
  AgentScriptConfigModalHost,
  ToggleSidebarCommandHandler,
  scorer,
  renderLinkedMessage,
  useIsConversationStarting,
  useAwaitConversationCondition,
  AgentBrowserListener,
  useOptionalLsTerminalBackend,
  ExternalOpenProvider,
  getAgentBadgeStyle,
  ConversationCommandHandlers,
  FastPickSessionContext,
  ScheduledTasksCommandHandler,
  SshConnectDialogHost,
  scoreFuzzyMatch,
  PromptLatencyTrackerProvider,
  matchesWordQuery,
  isCodeLikeQuery,
  ExtensionAuthStatusSync,
  useConversationProjectLabel,
  NuxCard,
  useSearchWorkspaceUris,
  passthroughSerializeString,
  FAST_PICK_COMMAND_IDS,
  RegisterInputSurface,
  InteractiveFolderPickerHost,
  FuzzyItemScorer,
  MermaidDiagramProvider,
  parseConversationsPaletteSortBy,
  DevToolingCommandHandlers,
  useIsOnboardingComplete,
  useGoToNewConversation,
  useCostSummary,
  useCustomOpenNewConversation,
  useIsSidebarRedesignEnabled,
  useConversationProjectId,
  useSubConversationsStatus,
  useEffectiveProjectId,
  useIsBattleConversationUnread,
  useRecentFilePickerItems,
  safeWindow,
  addDisposableListener2,
  fastPickModes,
  useAgentConversationId,
  useConversationWorkspaceUri,
} from "./16_customizations_fastpick_sidebar";
import {
  QuickInputBoxHost,
  QuickPickHost,
  UserQuotaSummaryRpcHandler,
  PrepareSpareEnvironmentOnFocus,
  NewConversationRpcHandler,
  ThemeProvider,
  computeTrajectoryStepStats,
  AlwaysMountedNuxModal,
  NuxesRefetchPoller,
  NuxTriggersEffect,
  OpenConversationRpcHandler,
  useActiveCustomThemeSeeds,
  useNuxForLocation,
  applyTokenHighlights,
  useNuxToast,
  useFindHighlights,
  useOnConversationSwitch,
} from "./17_markdown_unified_remark";
import {
  NuxToastBanner,
  McpAppResourceView,
  CollapsibleSection2,
  BrowserFavicon,
  RetryErrorBanner,
  AgentStatusIcon,
  useResolveSidecarIframeUrl,
  useLogMcpAppEvent,
  useSetProjectSearchParam2,
  useUpdateConversationAnnotations,
  useConversationActions,
  isBrowserSubagentWebviewEnabled,
  useSyncIframeWorkspaceChange,
  CustomMarkdown,
  hasCardSurfaceTag,
  useIframeToggleAuxPaneListener,
  useToastPauseController,
  usePendingPermissionRequests,
  useRelativeTimestamp,
  getToolCallLabel,
  useBrowserSubagentIntents,
  useLatestBrowserIntentText,
} from "./18_mcp_and_tool_cards";
export let useEnvironmentName;
export let useTrackRerenders;
export let CustomFileViewer;
export let OptionTagBadge;
export let VoiceRecordingIndicator;
export let CascadeSystemMessageToolbar;
export let DeleteTaskModal;
export let TrajectoryDebugStats;
export let ModelWarningTooltip;
export let NuxCardOverlay;
export let SidecarIframeView;
export let McpAppPaneStatus;
export let OnboardingConfigProvider;
export let DeclaredPermissionsModal;
export let OverlayScrollableContainer;
export let SidecarActionsMenu;
export let ConversationStatusBadges;
export let CoordinatorRowIcon;
export let DeleteConversationModal;
export let ResizableSplitPane;
export let OnboardingTermsStep;
export let InTabSidebarLayout;
export let SidecarRow;
export let SettingsModalUrlSync;
export let UnauthenticatedStandaloneOverlay;
export let UNAUTHENTICATED_AUTH_STATES;
export let JetskiColorTheme;
export let useClaimedScrollContainer;
export let SplitViewSash;
export let ActiveAgentCountSync;
export let SideQuestionActionsContext;
export let userInteraction;
export let OverviewPanelContext;
export let useCommandPaletteSections;
export let CenteredLoadingSpinner;
export let VirtualizedCodeLineRow;
export let AgentLoadingIndicator;
export let useHasCascadeEnvironment;
export let RunningItemsHostContext;
export let useConversationSubtitle;
export let OverviewPanelReserveContext;
export let selector7;
export let useOnboardingConfiguration;
export let selector3;
export let selectPendingAgentMessages;
export let useSidecarPermissionToggle;
export let Color;
export let useRunningActivityStatus;
export let InTabSidebarCloseContext;
export let slugifySidecarId;
export let useFileExtension;
let dark2;
let ElapsedTimer;
let TurnCostSummaryPopover;
let BaseToastTitle;
let workbenchColorsSchemaScheduler;
let tabHoverForeground;
let STATUS_BAR_BORDER_2;
let CHAR_CODE_SPACE;
let McpAppFileResourceError;
let POST_ONBOARDING_WELCOME_STEPS;
let mergeCommonColor;
let ThemingRegistry;
let CHAR_CODE_COLON;
let tokenClassificationRegistry;
let value2;
let ConversationPaletteSubtitle;
let mergeCurrentHeaderBackground;
let editorLineHighlight;
let CHAR_CODE_COMMA;
let tokenStylingSchemaRegistry;
let background2;
let customUrlSchemes2;
let PostOnboardingWelcomeModal;
let mergeIncomingHeaderBackground;
let rangeHighlightBackground;
let CHAR_CODE_CR;
let tokenStylingSchemaScheduler;
let ToastViewport;
let ToastRoot;
let ToastContent;
let ToastTitle;
let ToastDescription;
let ToastClose;
let ToastAction;
let AccessGrantGroupsSection;
let SidecarFileViewer;
let DeclaredPermissionRow;
let DeclaredPermissionList;
let McpAppFileViewerInner;
let ConversationRelativeTime;
let McpAppFileView;
let OnboardingFeatureItem;
let ConsentOptionLabel;
let ConversationPaletteArchiveActions;
let ConversationPaletteActions;
let IdleStatusText;
let PostOnboardingTermsModal;
let McpAppFileViewer;
let hcLight3;
let HTTPS_URL_LINKIFY_REGEX;
let SearchDiskFullWarning;
let mergeCommonHeaderBackground;
let editorCursorForeground;
let CHAR_CODE_LF;
let legacyThemeColorMap;
let hcDark2;
let BUGANIZER_OR_HTTPS_URL_REGEX;
let overviewRulerFindMatchForeground;
let editorCursorBackground;
let CHAR_CODE_BACKSLASH;
let LEGACY_ANSI_COLOR_NAMES;
let CURSOR_KEY_MOTION_MAP;
let hcLight;
let ToastRootContext;
let minimapFindMatchHighlight;
let editorWhitespaces;
let CHAR_CODE_LOWER_B;
let ExtensionData;
let hcDark;
let ForkConversationPopover;
let BaseToastAction;
let inputActiveOptionBorder;
let editorIndentGuides;
let CHAR_CODE_LOWER_F;
let scrollbarShadow;
let ToastPositionerContext;
let inputActiveOptionHoverBackground;
let editorActiveIndentGuides;
let CHAR_CODE_LOWER_N;
let hcLight2;
let IDENTIFIER_CHAR_REGEX;
let ToastContext;
let archivedAtOpen;
let AppTerminalStoreProvider;
let inputActiveOptionBackground;
let editorIndentGuides1;
let CHAR_CODE_LOWER_R;
let hcDark4;
let STEP_TEXT_FORMATTERS;
let ToastItem;
let inputActiveOptionForeground;
let editorActiveIndentGuides1;
let CHAR_CODE_LOWER_T;
let findInnermostScrollContainer;
let editorWidgetForeground;
let BaseToastClose;
let ConversationsPaletteFilterMenu;
let AppTrajectoriesProvider;
let dropdownBackground;
let editorActiveLineNumber;
let CHAR_CODE_LOWER_U;
let IDENTIFIER_REGEX;
let dark3;
let TYPED_STEP_TEXT_FORMATTERS;
let BaseToastContent;
let NotificationToastHost;
let dropdownForeground;
let overviewRulerBorder;
let CHAR_CODE_9;
let dark4;
let STANDALONE_STEP_CASES;
let toastIdCounter;
let EMPTY_COMMAND_PREFIXES;
let dropdownBorder;
let color4;
let CHAR_CODE_LOWER_A;
let VerticalAxisSplitSash;
let getLineContentElement;
let light;
let BaseToastDescription;
let useFastPickInputChange;
let EMPTY_CONVERSATION_RESULTS;
let buttonForeground;
let TAB_ACTIVE_BACKGROUND;
let CHAR_CODE_ASTERISK;
let HorizontalAxisSplitSash;
let editorFindMatchHighlightBorder;
let EMPTY_CODE_RESULTS;
let HSVA;
let hcDark7;
let TAB_INACTIVE_BACKGROUND;
let CHAR_CODE_MINUS;
let dark;
let SideQuestionInsertButton;
let results;
let FAST_PICK_SEE_ALL_MODES;
let RegistryImpl;
let buttonSecondaryBackground;
let TAB_INACTIVE_FOREGROUND;
let CHAR_CODE_1;
let dark5;
let ConfirmInteractionPrompt;
let selectToastMetadata;
let radioActiveForeground;
let TAB_HOVER_BACKGROUND;
let CHAR_CODE_2;
let useSashDrag;
let hcDark3;
let CodeSearchFastPick;
let JSONContributionRegistry;
let color2;
let TAB_HOVER_FOREGROUND;
let CHAR_CODE_3;
let SashWrapper;
let dark6;
let HOOK_STATUS_LABELS;
let useProjectFastPickItems;
let jsonContributionRegistry;
let color3;
let TAB_ACTIVE_BORDER;
let CHAR_CODE_4;
let browserActivityStartTimes;
let dark7;
let mapCommandToFastPickItem;
let FAST_PICK_MODE_CONFIGS;
let listActiveSelectionIconForeground;
let TAB_ACTIVE_BORDER_TOP;
let CHAR_CODE_5;
let RESERVED_SIDECAR_QUERY_PARAMS;
let listActiveSelectionForeground;
let activeHookSelector;
let then;
let TAB_HOVER_BORDER;
let CHAR_CODE_6;
let trimSlashes;
let dark8;
let scorer2;
let UnifiedSearchFastPick;
let ColorRegistry;
let quickInputListFocusBackgroundDeprecated;
let TAB_ACTIVE_MODIFIED_BORDER;
let CHAR_CODE_7;
let inputBoxRefsByCascadeId;
let TAB_ACTIVE_FOREGROUND;
let executionStatusSelector;
let FastPickController;
let tabActiveBackground;
let TAB_INACTIVE_MODIFIED_BORDER;
let CHAR_CODE_8;
let dark9;
let ExpandableCostRow;
let ToastStore;
let RerenderTrackerContext;
let tabInactiveBackground;
let EDITOR_GROUP_BORDER;
let CHAR_CODE_DOT;
let STATUS_BAR_ITEM_HOVER_BG;
let ModelPricingTooltip;
let toastRootStateAttributesMapping;
let RerenderTrackerProvider;
let tabInactiveForeground;
let EDITOR_GROUP_DROP_BACKGROUND;
let CHAR_CODE_LOWER_E;
let STATUS_BAR_ITEM_HOVER_FOREGROUND;
let TokenCostBreakdown;
let BaseToastRoot;
let useVisibleConversationSummaries;
let workbenchColorsSchemaRegistry;
let tabHoverBackground;
let OUTPUT_VIEW_BACKGROUND;
let CHAR_CODE_PLUS;
let ACTIVITY_BAR_TOP_FOREGROUND;
let errorForeground;
let tabActiveBorder;
let ACTIVITY_BAR_BADGE_BACKGROUND;
let CHAR_CODE_TAB;
let PANEL_ACTIVE_TITLE_FOREGROUND;
let DEFAULT_SUBTITLE_CONTEXT;
let iconForeground;
let tabActiveBorderTop;
let ACTIVITY_BAR_BADGE_FOREGROUND;
let CHAR_CODE_VERTICAL_TAB;
let SIDECAR_THEME_CSS_VARS;
let hcDark8;
let DEFAULT_OVERVIEW_CONTENT;
let textLinkForeground;
let tabHoverBorder;
let PANEL_BACKGROUND_2;
let CHAR_CODE_FORM_FEED;
let VSCODE_CSS_VAR_FALLBACKS;
let badgeBackground;
let tabActiveModifiedBorder;
let hcDark9;
let CHAR_CODE_NON_BREAKING_SPACE;
let _util;
let ACCESS_GRANT_CATEGORIES;
let scrollbarSliderBackground;
let tabInactiveModifiedBorder;
let STATUS_BAR_ITEM_REMOTE_FOREGROUND;
let CHAR_CODE_OGHAM;
let themingRegistry;
let ACCESS_GRANT_ACTIONS;
let scrollbarSliderHoverBackground;
let editorGroupBorder;
let SIDE_BAR_BACKGROUND;
let CHAR_CODE_EN_QUAD;
let toastSelectors;
let TAB_ACTIVE_FOREGROUND_2;
let scrollbarSliderActiveBackground;
let editorGroupDropBackground;
let SIDE_BAR_FOREGROUND;
let CHAR_CODE_ZERO_WIDTH_SPACE;
let useSidecarViewForExtension;
let STATUS_BAR_FOREGROUND;
let editorWidgetBorder;
let outputViewBackground;
let SIDE_BAR_BORDER;
let CHAR_CODE_NARROW_NO_BREAK_SPACE;
let STATUS_BAR_ITEM_HOVER_BACKGROUND;
let legacyBrowserActivityCache;
let OnboardingConfigurationContext;
let editorErrorForeground;
let STATUS_BAR_BORDER;
let SIDE_BAR_SECTION_HEADER_BORDER;
let CHAR_CODE_MATHEMATICAL_SPACE;
let STATUS_BAR_ITEM_HOVER_FOREGROUND_2;
let noopBrowserSubscribe;
let editorWarningBackground;
let ACTIVITY_BAR_BADGE_BACKGROUND_2;
let TITLE_BAR_INACTIVE_FOREGROUND_2;
let CHAR_CODE_IDEOGRAPHIC_SPACE;
let ACTIVITY_BAR_FOREGROUND;
let faviconKeyCache;
let hcDark5;
let ACTIVITY_BAR_BADGE_FOREGROUND_2;
let TITLE_BAR_ACTIVE_BACKGROUND_2;
let CHAR_CODE_BYTE_ORDER_MARK;
let ACTIVITY_BAR_TOP_FOREGROUND_2;
let hcDark6;
let PANEL_BACKGROUND;
let MENUBAR_SELECTION_FOREGROUND;
let CHAR_CODE_LINE_SEPARATOR;
let McpAppFileResourceStore;
let PANEL_ACTIVE_TITLE_FOREGROUND_2;
let editorInactiveSelection;
let PANEL_BORDER;
let MENUBAR_SELECTION_BACKGROUND_2;
let CHAR_CODE_PARAGRAPH_SEPARATOR;
let TITLE_BAR_ACTIVE_FOREGROUND;
let editorSelectionHighlight;
let STATUS_BAR_HOST_NAME_FOREGROUND;
let NOTIFICATIONS_BACKGROUND;
let CHAR_CODE_SLASH;
let editorFindMatch;
let SIDE_BAR_BACKGROUND2;
let NOTIFICATIONS_CENTER_HEADER_BACKGROUND;
let CHAR_CODE_ZERO;
let editorFindRangeHighlight;
let SIDE_BAR_FOREGROUND2;
let TERMINAL_SELECTION_BACKGROUND;
let RGBA;
let editorHoverHighlight;
let SIDE_BAR_BORDER2;
let ansiColorIdentifiers;
let EMPTY_MCP_APP_TOOLS;
let HSLA;
let editorHoverBackground;
let SIDE_BAR_SECTION_HEADER_BORDER2;
let DEFAULT_JSON_PARSE_OPTIONS;
let EMPTY_MCP_FILE_TOOLS;
let EMPTY_DECORATORS;
let editorInlayHintForeground;
let TITLE_BAR_INACTIVE_FOREGROUND;
let _global;
let editorInlayHintBackground;
let TITLE_BAR_ACTIVE_BACKGROUND;
let TokenStyle;
let Registry;
let CRON_TIMEZONE_PREFIX_REGEX;
let editorLightBulbForeground;
let MENUBAR_SELECTION_FOREGROUND2;
let SemanticTokenRule;
let useRerenderTracker;
let colorRegistry;
let defaultInsertColor;
let MENUBAR_SELECTION_BACKGROUND;
let CHAR_CODE_CLOSE_BRACE;
let defaultRemoveColor;
let notificationsBackground;
let CHAR_CODE_CLOSE_BRACKET;
let icon2;
let widgetShadow;
let notificationsCenterHeaderBackground;
let CHAR_CODE_OPEN_BRACE;
let CRON_WEEKDAY_NAMES;
let toMatchRanges2;
let currentBaseColor;
let codiconFontCharacters;
let CHAR_CODE_OPEN_BRACKET;
let TokenClassificationRegistry;
let incomingBaseColor;
let DOUBLE_QUOTE_CHAR_CODE;
function formatElapsedDuration(elapsedMs) {
  elapsedMs = Math.floor(elapsedMs / 1e3);
  return elapsedMs < 60 ? `${elapsedMs}s` : `${Math.floor(elapsedMs / 60)}m ${elapsedMs % 60}s`;
}
function useActiveHookStatusText() {
  var agentStateProvider =
      React.useContext(CortexStepHandlerContext)?.cascadeContext.state.agentStateProvider ??
      noopStateProvider,
    activeHook = useObservableSelector(agentStateProvider, activeHookSelector);
  agentStateProvider = activeHook ? HOOK_STATUS_LABELS[activeHook.hookName] : undefined;
  var startedAtMs =
      agentStateProvider !== undefined && activeHook?.startedAt
        ? timestampDate(activeHook.startedAt).getTime()
        : undefined,
    [nowMs, setNowMs] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (startedAtMs !== undefined) {
      setNowMs(Date.now());
      var intervalId = setInterval(() => {
        setNowMs(Date.now());
      }, 1e3);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, [startedAtMs]);
  if (
    agentStateProvider !== undefined &&
    startedAtMs !== undefined &&
    ((activeHook = nowMs - startedAtMs), !(activeHook < 5e3))
  )
    return activeHook < 3e4
      ? agentStateProvider
      : `${agentStateProvider} \u00b7 ${formatElapsedDuration(activeHook)}`;
}
export function useExecutionStatusText() {
  var {
    cascadeContext: {
      state: { agentStateProvider: agentStateProvider },
    },
  } = useCortexStepHandler();
  agentStateProvider = useObservableSelector(agentStateProvider, executionStatusSelector);
  var retryAtMs =
      agentStateProvider?.status.case === "modelRequest" && agentStateProvider.status.value.retryAt
        ? timestampDate(agentStateProvider.status.value.retryAt).getTime()
        : undefined,
    [nowMs, setNowMs] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (retryAtMs !== undefined) {
      setNowMs(Date.now());
      var intervalId = setInterval(() => {
        var currentMs = Date.now();
        setNowMs(currentMs);
        if (currentMs >= retryAtMs) {
          clearInterval(intervalId);
        }
      }, 1e3);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, [retryAtMs]);
  if (agentStateProvider?.status.case === "initialization") return agentStateProvider.status.value;
  if (agentStateProvider?.status.case === "modelRequest") {
    var modelRequest = agentStateProvider.status.value;
    agentStateProvider = modelRequest.attempt;
    modelRequest = modelRequest.maxAttempts;
    agentStateProvider =
      agentStateProvider > 0 && modelRequest > 0
        ? ` (attempt ${agentStateProvider}/${modelRequest})`
        : "";
    modelRequest = retryAtMs !== undefined ? Math.max(0, Math.ceil((retryAtMs - nowMs) / 1e3)) : 0;
    return modelRequest > 0
      ? `Model unavailable, retrying in ${modelRequest}s${agentStateProvider}`
      : `Model unavailable, retrying${agentStateProvider}`;
  }
}
function findLastRenderedStep(steps, getStepRendererConfig) {
  for (let index = steps.length - 1; index >= 0; index--) {
    let step = steps[index];
    if (getStepRendererConfig ? getStepRendererConfig(step).isRendered(step, false, true) : 1)
      return step;
  }
}
function useOverviewPanelOpenState(cascadeId) {
  var dispatch = useDispatch(),
    selector = useSelector((state) =>
      cascadeId === undefined ? undefined : state.sidePanelV2.overviewPanelOpen?.[cascadeId]
    ),
    setOpen = React.useCallback(
      (open) => {
        if (cascadeId !== undefined) {
          dispatch(
            setOverviewPanelOpen({
              cascadeId: cascadeId,
              open: open,
            })
          );
        }
      },
      [cascadeId, dispatch]
    );
  return [selector, setOpen];
}
function useDefaultOverviewContent() {
  return DEFAULT_OVERVIEW_CONTENT;
}
export function useOverviewPanelShortcut(enabled) {
  var context = React.useContext(OverviewPanelContext),
    { logEvent: logEvent } = useLogEvent();
  useCommandHandler(
    enabled && context && context.cascadeId !== undefined ? "toggleOverviewPanel" : undefined,
    () => {
      if (context) {
        logEvent(analyticsEvents.OVERVIEW_PANEL_TOGGLE, {
          extra: {
            action: context.isPanelVisible ? "close" : "open",
            trigger: "shortcut",
          },
        });
        context.togglePanel();
      }
    }
  );
}
export function OverviewPanelContextProvider({
  cascadeId: cascadeId,
  presentation = "inline",
  passthrough = false,
  detectMode: detectMode,
  hasContent = true,
  useOverviewContent = useDefaultOverviewContent,
  children: children,
}) {
  var context = React.useContext(OverviewPanelContext),
    [breakpointState, setBreakpointState] = React.useState({
      breakpoint: "large",
      measuredFor: cascadeId,
    });
  if (cascadeId === undefined && breakpointState.measuredFor !== undefined) {
    setBreakpointState((prev) => ({
      ...prev,
      measuredFor: undefined,
    }));
  }
  var breakpoint = breakpointState.breakpoint,
    measuredFor = cascadeId !== undefined ? breakpointState.measuredFor : undefined,
    [storedOpen, setStoredOpen] = useOverviewPanelOpenState(cascadeId),
    [customizeCascadeId, setCustomizeCascadeId] = React.useState(),
    [overlayCascadeId, setOverlayCascadeId] = React.useState(),
    [dropdownCascadeId, setDropdownCascadeId] = React.useState(),
    [hostMounted, setHostMounted2] = React.useState(false),
    setHostMounted = React.useCallback((mounted) => {
      setHostMounted2(mounted);
      if (!mounted) {
        setOverlayCascadeId(undefined);
      }
    }, []),
    overlayOpen =
      breakpoint === "small" && overlayCascadeId !== undefined && overlayCascadeId === cascadeId,
    dropdownOpen =
      presentation === "dropdown" &&
      dropdownCascadeId !== undefined &&
      dropdownCascadeId === cascadeId;
  if (!(dropdownOpen || dropdownCascadeId === undefined)) {
    setDropdownCascadeId(undefined);
  }
  var canDetectInline =
      detectMode !== "off" &&
      presentation !== "dropdown" &&
      breakpoint !== "small" &&
      cascadeId !== undefined,
    canToggleInline = canDetectInline && detectMode !== "always",
    isCustomizingInline =
      canToggleInline && storedOpen !== false && customizeCascadeId === cascadeId,
    shouldDetectContent = detectMode !== undefined && detectMode !== "off";
  useOverviewContent = useOverviewContent(
    detectMode === "always" ||
      (detectMode === "whenOpen" && canDetectInline && storedOpen !== false)
      ? cascadeId
      : undefined
  );
  var hasContent2 = shouldDetectContent ? useOverviewContent.hasContent : hasContent,
    hydrated = shouldDetectContent ? useOverviewContent.hydrated : true,
    isOpen =
      (canToggleInline && storedOpen === true) ||
      (storedOpen !== false && (hasContent2 || isCustomizingInline)),
    isPanelVisible =
      presentation === "dropdown" ? dropdownOpen : breakpoint === "small" ? overlayOpen : isOpen,
    customizeOpen =
      isPanelVisible &&
      detectMode !== "always" &&
      cascadeId !== undefined &&
      customizeCascadeId === cascadeId;
  if (!(customizeOpen || customizeCascadeId === undefined)) {
    setCustomizeCascadeId(undefined);
  }
  var setOverlayOpen = React.useCallback(
      (shouldOpen) => {
        setOverlayCascadeId((prev) =>
          shouldOpen ? cascadeId : prev === cascadeId ? undefined : prev
        );
      },
      [cascadeId]
    ),
    setDropdownOpen = React.useCallback(
      (shouldOpen) => {
        setDropdownCascadeId((prev) =>
          shouldOpen ? cascadeId : prev === cascadeId ? undefined : prev
        );
      },
      [cascadeId]
    ),
    setCustomizeOpen = React.useCallback(
      (shouldOpen) => {
        setCustomizeCascadeId((prev) =>
          shouldOpen ? cascadeId : prev === cascadeId ? undefined : prev
        );
      },
      [cascadeId]
    ),
    ref = React.useRef(cascadeId);
  ref.current = cascadeId;
  var setBreakpoint = React.useCallback((breakpoint, measuredCascadeId) => {
      setBreakpointState({
        breakpoint: breakpoint,
        measuredFor: measuredCascadeId ?? ref.current,
      });
    }, []),
    togglePanel = React.useCallback(() => {
      if (presentation === "dropdown") {
        setDropdownCascadeId(dropdownOpen ? undefined : cascadeId);
      } else {
        if (breakpoint === "small") {
          setOverlayCascadeId(overlayOpen ? undefined : cascadeId);
        } else {
          if (isOpen) {
            setCustomizeCascadeId(undefined);
            if (hasContent2 || storedOpen === true) {
              setStoredOpen(false);
            }
          } else {
            if (hasContent2 || canToggleInline) {
              setStoredOpen(true);
            }
          }
        }
      }
    }, [
      presentation,
      breakpoint,
      cascadeId,
      dropdownOpen,
      overlayOpen,
      hasContent2,
      isOpen,
      canToggleInline,
      storedOpen,
      setStoredOpen,
    ]);
  detectMode = React.useMemo(
    () => ({
      cascadeId: cascadeId,
      presentation: presentation,
      breakpoint: breakpoint,
      measuredFor: measuredFor,
      setBreakpoint: setBreakpoint,
      hasContent: hasContent2,
      hydrated: hydrated,
      isOpen: isOpen,
      overlayOpen: overlayOpen,
      setOverlayOpen: setOverlayOpen,
      setDropdownOpen: setDropdownOpen,
      customizeOpen: customizeOpen,
      setCustomizeOpen: setCustomizeOpen,
      isPanelVisible: isPanelVisible,
      togglePanel: togglePanel,
      hostMounted: hostMounted,
      setHostMounted: setHostMounted,
    }),
    [
      cascadeId,
      presentation,
      breakpoint,
      measuredFor,
      setBreakpoint,
      hasContent2,
      hydrated,
      isOpen,
      overlayOpen,
      setOverlayOpen,
      setDropdownOpen,
      customizeOpen,
      setCustomizeOpen,
      isPanelVisible,
      togglePanel,
      hostMounted,
      setHostMounted,
    ]
  );
  return (
    <OverviewPanelContext.Provider value={passthrough && context ? context : detectMode}>
      {children}
      {useOverviewContent.probes}
    </OverviewPanelContext.Provider>
  );
}
function normalizeWhitespace(text) {
  return (text ?? "").replace(/\s+/g, " ").trim();
}
function getEarliestTrackedStartMs(activityKeys, nowMs) {
  var earliestStartMs;
  for (let key of activityKeys.split("\n").filter(Boolean)) {
    if ((activityKeys = browserActivityStartTimes.get(key)) && activityKeys.startedAtMs <= nowMs)
      earliestStartMs =
        earliestStartMs === undefined
          ? activityKeys.startedAtMs
          : Math.min(earliestStartMs, activityKeys.startedAtMs);
  }
  return earliestStartMs ?? nowMs;
}
function untrackBrowserActivityKeys(keys) {
  for (let key of keys) {
    if ((keys = browserActivityStartTimes.get(key))) {
      if (keys.observerCount <= 1) browserActivityStartTimes.delete(key);
      else --keys.observerCount;
    }
  }
}
function syncBrowserActivityKeys(trackedKeys, startedAtMs, nowMs) {
  for (var existingKey of Array.from(trackedKeys)) {
    if (!startedAtMs.has(existingKey)) {
      untrackBrowserActivityKeys([existingKey]);
      trackedKeys.delete(existingKey);
    }
  }
  for (let newKey of startedAtMs)
    if (!trackedKeys.has(newKey)) {
      existingKey = [newKey];
      startedAtMs = nowMs;
      for (let activityKey of existingKey) {
        if ((existingKey = browserActivityStartTimes.get(activityKey))) {
          if (existingKey.startedAtMs > startedAtMs) existingKey.startedAtMs = startedAtMs;
          existingKey.observerCount += 1;
        } else
          browserActivityStartTimes.set(activityKey, {
            startedAtMs: startedAtMs,
            observerCount: 1,
          });
      }
      trackedKeys.add(newKey);
    }
}
function serializeBrowserActivitySnapshot(browserManager, conversationId) {
  if (!browserManager || typeof browserManager.getConversationActivityState !== "function") {
    let isExecutingStep =
      browserManager && typeof browserManager.isExecutingStep === "function"
        ? !!browserManager.isExecutingStep(conversationId)
        : undefined;
    if (isExecutingStep === undefined || !browserManager) return "no_method";
    var phaseKey =
        typeof browserManager.getSubagentStepIntents === "function"
          ? browserManager.getSubagentStepIntents(conversationId)
          : undefined,
      phaseStartedAtMs = phaseKey && phaseKey.length > 0 ? phaseKey[phaseKey.length - 1].id : -1;
    phaseKey = `${isExecutingStep ? 1 : 0}:${phaseStartedAtMs}`;
    let legacyCache = legacyBrowserActivityCache.get(browserManager);
    if (!legacyCache) {
      legacyCache = new Map();
      legacyBrowserActivityCache.set(browserManager, legacyCache);
    }
    browserManager = legacyCache.get(conversationId);
    if (!browserManager || browserManager.phaseKey !== phaseKey) {
      if (!browserManager && legacyCache.size >= 20) {
        let value = legacyCache.keys().next().value;
        if (value !== undefined) {
          legacyCache.delete(value);
        }
      }
      phaseStartedAtMs =
        browserManager || isExecutingStep || phaseStartedAtMs !== -1 ? Math.max(0, Date.now()) : 0;
      browserManager = {
        phaseKey: phaseKey,
        phaseStartedAtMs: phaseStartedAtMs,
      };
      legacyCache.set(conversationId, browserManager);
    }
    return `legacy:${isExecutingStep ? 1 : 0}\t${browserManager.phaseStartedAtMs}`;
  }
  return (conversationId = browserManager.getConversationActivityState(conversationId))
    ? `method:${conversationId.isExecutingStep ? 1 : 0}\t${conversationId.phaseStartedAtMs}\t${normalizeWhitespace(conversationId.activeIntent)}`
    : "method:none";
}
function parseBrowserActivitySnapshot(isExecutingStep) {
  if (isExecutingStep === "no_method")
    return {
      hasMethod: false,
      state: undefined,
    };
  if (isExecutingStep.startsWith("legacy:")) {
    var legacyPhaseStartedAtMs = isExecutingStep.slice(7),
      tabIndex = legacyPhaseStartedAtMs.indexOf("\t");
    isExecutingStep =
      tabIndex >= 0 ? legacyPhaseStartedAtMs.slice(0, tabIndex) : legacyPhaseStartedAtMs;
    legacyPhaseStartedAtMs =
      tabIndex >= 0 ? Number(legacyPhaseStartedAtMs.slice(tabIndex + 1)) || 0 : 0;
    return {
      hasMethod: false,
      state: undefined,
      legacyExecuting: isExecutingStep === "1",
      legacyPhaseStartedAtMs: legacyPhaseStartedAtMs,
    };
  }
  if (isExecutingStep === "method:none" || !isExecutingStep.startsWith("method:"))
    return {
      hasMethod: true,
      state: undefined,
    };
  legacyPhaseStartedAtMs = isExecutingStep.slice(7);
  var phaseStartedAtMs = legacyPhaseStartedAtMs.indexOf("\t");
  tabIndex =
    phaseStartedAtMs >= 0 ? legacyPhaseStartedAtMs.indexOf("\t", phaseStartedAtMs + 1) : -1;
  if (phaseStartedAtMs < 0 || tabIndex < 0)
    return {
      hasMethod: true,
      state: undefined,
    };
  isExecutingStep = legacyPhaseStartedAtMs.slice(0, phaseStartedAtMs) === "1";
  phaseStartedAtMs = Number(legacyPhaseStartedAtMs.slice(phaseStartedAtMs + 1, tabIndex)) || 0;
  legacyPhaseStartedAtMs = legacyPhaseStartedAtMs.slice(tabIndex + 1) || undefined;
  return {
    hasMethod: true,
    state: {
      isExecutingStep: isExecutingStep,
      phaseStartedAtMs: phaseStartedAtMs,
      activeIntent: legacyPhaseStartedAtMs,
    },
  };
}
function getRecentTrajectoryCreatedAtMs(fallbackStartedAtMs, trajectoryId, nowMs) {
  if (
    (fallbackStartedAtMs =
      fallbackStartedAtMs?.getState()?.trajectorySummaries?.summaries?.[trajectoryId]?.createdTime)
  ) {
    fallbackStartedAtMs =
      Number(fallbackStartedAtMs.seconds) * 1e3 +
      Math.floor((fallbackStartedAtMs.nanos ?? 0) / 1e6);
    if (!(
      !Number.isFinite(fallbackStartedAtMs) ||
      fallbackStartedAtMs <= 0 ||
      fallbackStartedAtMs > nowMs ||
      nowMs - fallbackStartedAtMs > 6e4
    ))
      return fallbackStartedAtMs;
  }
}
function useBrowserActivityTimer(key, enabled) {
  var ref = React.useRef(new Set()),
    [timerState, setTimerState] = React.useState(() => {
      if (!enabled || !key) return null;
      var nowMs = Date.now();
      return {
        key: key,
        startedAtMs: getEarliestTrackedStartMs(key, nowMs),
        nowMs: nowMs,
      };
    });
  React.useEffect(() => {
    var trackedKeys = ref.current;
    if (enabled && key) {
      var nowMs = Date.now(),
        set = new Set(key.split("\n").filter(Boolean));
      syncBrowserActivityKeys(trackedKeys, set, nowMs);
      var startedAtMs = getEarliestTrackedStartMs(key, nowMs);
      setTimerState((prev) =>
        prev && prev.key === key && prev.startedAtMs === startedAtMs && prev.nowMs === nowMs
          ? prev
          : {
              key: key,
              startedAtMs: startedAtMs,
              nowMs: nowMs,
            }
      );
      var intervalId = setInterval(() => {
        var nowMs = Date.now();
        setTimerState((prevTimer) =>
          prevTimer && prevTimer.key === key
            ? {
                ...prevTimer,
                nowMs: nowMs,
              }
            : {
                key: key,
                startedAtMs: startedAtMs,
                nowMs: nowMs,
              }
        );
      }, 1e3);
      return () => {
        clearInterval(intervalId);
      };
    }
    if (trackedKeys.size > 0) {
      untrackBrowserActivityKeys(trackedKeys);
      trackedKeys.clear();
    }
    setTimerState(null);
  }, [key, enabled]);
  React.useEffect(() => {
    var trackedKeysOnUnmount = ref.current;
    return () => {
      if (trackedKeysOnUnmount.size > 0) {
        untrackBrowserActivityKeys(trackedKeysOnUnmount);
        trackedKeysOnUnmount.clear();
      }
    };
  }, []);
  if (!enabled || !key) return null;
  if (timerState?.key === key) return timerState;
  var nowMs = Date.now();
  return {
    key: key,
    startedAtMs: getEarliestTrackedStartMs(key, nowMs),
    nowMs: nowMs,
  };
}
function formatBrowserStatusLine(options) {
  var thinkingLabel = options.latestIntentText,
    isExecutingStep = options.hasRecordedSteps,
    parsedActivity = options.parsedActivity,
    fallbackStartedAtMs = options.fallbackStartedAtMs;
  options = options.nowMs;
  var state = parsedActivity.state;
  fallbackStartedAtMs = isExecutingStep ? 0 : fallbackStartedAtMs;
  if (state) {
    isExecutingStep = state.isExecutingStep;
    parsedActivity = state.phaseStartedAtMs > 0 ? state.phaseStartedAtMs : fallbackStartedAtMs;
    thinkingLabel =
      (state.isExecutingStep ? state.activeIntent?.trim() : undefined) || thinkingLabel;
  } else {
    if (parsedActivity.legacyExecuting !== undefined) {
      isExecutingStep = parsedActivity.legacyExecuting;
      parsedActivity =
        (parsedActivity.legacyPhaseStartedAtMs ?? 0) > 0
          ? (parsedActivity.legacyPhaseStartedAtMs ?? 0)
          : fallbackStartedAtMs;
    } else {
      if (parsedActivity.hasMethod || !isExecutingStep) {
        isExecutingStep = false;
        parsedActivity = fallbackStartedAtMs;
      } else {
        isExecutingStep = true;
        parsedActivity = 0;
      }
    }
  }
  options = parsedActivity > 0 ? Math.max(0, options - parsedActivity) : 0;
  parsedActivity = Math.floor(options / 1e3);
  return isExecutingStep
    ? options >= 8e3
      ? {
          statusLineText: thinkingLabel
            ? `Using browser \u00b7 ${thinkingLabel} (${parsedActivity}s)`
            : `Using browser (${parsedActivity}s)`,
          isExecutingStep: true,
          thinkingLabel: undefined,
        }
      : {
          statusLineText: thinkingLabel ? `Using browser \u00b7 ${thinkingLabel}` : "Using browser",
          isExecutingStep: true,
          thinkingLabel: undefined,
        }
    : options >= 1e4
      ? ((thinkingLabel = `Thinking (${parsedActivity}s)\u2026`),
        {
          statusLineText: `Using browser \u00b7 ${thinkingLabel}`,
          isExecutingStep: false,
          thinkingLabel: thinkingLabel,
        })
      : options >= 4e3
        ? {
            statusLineText: "Using browser \u00b7 Thinking\u2026",
            isExecutingStep: false,
            thinkingLabel: "Thinking\u2026",
          }
        : {
            statusLineText: thinkingLabel
              ? `Using browser \u00b7 ${thinkingLabel}`
              : "Using browser",
            isExecutingStep: false,
            thinkingLabel: undefined,
          };
}
function useBrowserSubagentStatusText(sections, enabled = true) {
  var fallbackStartedAtMs = React.useContext(ReactReduxContext)?.store,
    latestBrowserIntentText = useLatestBrowserIntentText(sections, enabled),
    activityTimer = useBrowserActivityTimer(sections, enabled),
    hasRecordedSteps = React.useCallback(() => {
      if (!enabled || !sections) return "";
      var manager = activeBrowserAgentManager,
        sectionIds = sections.split("\n").filter(Boolean);
      if (sectionIds.length === 0) return "";
      var now = Date.now(),
        activeSectionId = sectionIds[sectionIds.length - 1],
        maxStepId = -1,
        url = false;
      if (manager)
        for (var key of sectionIds) {
          var activityState =
            typeof manager.getConversationActivityState === "function"
              ? manager.getConversationActivityState(key)
              : undefined;
          let isExecuting = activityState
            ? activityState.isExecutingStep
            : typeof manager.isExecutingStep === "function"
              ? !!manager.isExecutingStep(key)
              : false;
          sectionIds = manager.getSubagentStepIntents(key);
          sectionIds = sectionIds.length > 0 ? sectionIds[sectionIds.length - 1].id : -1;
          if (isExecuting) {
            activeSectionId = key;
            break;
          }
          activityState =
            activityState && activityState.phaseStartedAtMs > 0
              ? activityState.phaseStartedAtMs
              : sectionIds < 0
                ? getEarliestTrackedStartMs(key, now)
                : 0;
          activityState = activityState > 0 && now - activityState >= 4e3;
          if (sectionIds > maxStepId || (sectionIds === maxStepId && (activityState || !url))) {
            maxStepId = sectionIds;
            activeSectionId = key;
            url = activityState;
          }
        }
      maxStepId = manager?.getSubagentStepIntents(activeSectionId)?.at(-1);
      now = manager
        ? maxStepId
          ? normalizeWhitespace(maxStepId.text)
          : ""
        : normalizeWhitespace(latestBrowserIntentText);
      url = maxStepId?.faviconDataUrl;
      if (maxStepId && url) {
        if ((key = faviconKeyCache.get(maxStepId)) && key.url === url) {
          url = key.key;
        } else {
          key = `${maxStepId.id}:${url.length}:${fnv1aHash(url).toString(36)}`;
          faviconKeyCache.set(maxStepId, {
            url: url,
            key: key,
          });
          url = key;
        }
      } else {
        url = "";
      }
      maxStepId = manager ? !!maxStepId : !!latestBrowserIntentText;
      manager = serializeBrowserActivitySnapshot(manager, activeSectionId);
      return `${activeSectionId}\n${maxStepId ? "1" : "0"}\n${manager}\n${url}\n${now}`;
    }, [sections, enabled, latestBrowserIntentText]);
  hasRecordedSteps = React.useSyncExternalStore(
    enabled && sections ? subscribeBrowserAgentManager : noopBrowserSubscribe,
    hasRecordedSteps
  );
  if (!enabled || !sections || !hasRecordedSteps)
    return {
      text: latestBrowserIntentText
        ? `Using browser \u00b7 ${normalizeWhitespace(latestBrowserIntentText)}`
        : "Using browser",
      faviconDataUrl: undefined,
    };
  var latestIntentText = hasRecordedSteps.split("\n"),
    selectedSectionId = latestIntentText[0] || "";
  hasRecordedSteps = latestIntentText[1] === "1";
  var parsedActivity = latestIntentText[2] || "no_method",
    faviconDataUrl = latestIntentText[3]
      ? activeBrowserAgentManager?.getSubagentStepIntents(selectedSectionId)?.at(-1)?.faviconDataUrl
      : undefined;
  latestIntentText = normalizeWhitespace(latestIntentText.slice(4).join("\n")) || undefined;
  parsedActivity = parseBrowserActivitySnapshot(parsedActivity);
  var nowMs = activityTimer?.nowMs ?? 0;
  activityTimer =
    nowMs > 0
      ? getEarliestTrackedStartMs(selectedSectionId, nowMs)
      : (activityTimer?.startedAtMs ?? 0);
  fallbackStartedAtMs =
    (activityTimer > 0
      ? getRecentTrajectoryCreatedAtMs(
          fallbackStartedAtMs,
          selectedSectionId,
          Math.max(activityTimer, nowMs)
        )
      : undefined) ?? activityTimer;
  return {
    text: formatBrowserStatusLine({
      latestIntentText: latestIntentText,
      hasRecordedSteps: hasRecordedSteps,
      parsedActivity: parsedActivity,
      fallbackStartedAtMs: fallbackStartedAtMs,
      nowMs: nowMs,
    }).statusLineText,
    faviconDataUrl: faviconDataUrl,
  };
}
export function useBrowserSubagentActivity(conversationId, hidden) {
  var fallbackStartedAtMs = React.useContext(ReactReduxContext)?.store,
    intents = useBrowserSubagentIntents(conversationId, hidden),
    nowMs = useBrowserActivityTimer(conversationId ?? "", hidden),
    parsedActivity = React.useCallback(
      () =>
        hidden && conversationId
          ? serializeBrowserActivitySnapshot(activeBrowserAgentManager, conversationId)
          : "no_method",
      [conversationId, hidden]
    );
  parsedActivity = React.useSyncExternalStore(
    hidden && conversationId ? subscribeBrowserAgentManager : noopBrowserSubscribe,
    parsedActivity
  );
  if (!hidden || !conversationId)
    return {
      intents: intents,
      isExecutingStep: false,
      thinkingLabel: undefined,
    };
  parsedActivity = parseBrowserActivitySnapshot(parsedActivity);
  var startedAtMs = nowMs?.startedAtMs ?? 0;
  nowMs = nowMs?.nowMs ?? 0;
  fallbackStartedAtMs =
    (startedAtMs > 0
      ? getRecentTrajectoryCreatedAtMs(
          fallbackStartedAtMs,
          conversationId,
          Math.max(startedAtMs, nowMs)
        )
      : undefined) ?? startedAtMs;
  fallbackStartedAtMs = formatBrowserStatusLine({
    latestIntentText: intents.length > 0 ? intents[intents.length - 1].text : undefined,
    hasRecordedSteps: intents.length > 0,
    parsedActivity: parsedActivity,
    fallbackStartedAtMs: fallbackStartedAtMs,
    nowMs: nowMs,
  });
  return {
    intents: intents,
    isExecutingStep: fallbackStartedAtMs.isExecutingStep,
    thinkingLabel: fallbackStartedAtMs.thinkingLabel,
  };
}
function formatCountdownRemaining(targetTimeMs, nowMs) {
  targetTimeMs = Math.max(0, targetTimeMs - nowMs);
  if (targetTimeMs < 6e4) return `${Math.floor(targetTimeMs / 1e3)}s left`;
  var minutes = Math.floor(targetTimeMs / 6e4);
  targetTimeMs = Math.floor(minutes / 1440);
  nowMs = Math.floor(minutes / 60) % 24;
  minutes %= 60;
  return targetTimeMs > 0
    ? `${targetTimeMs}d ${nowMs}h ${minutes}m left`
    : nowMs > 0
      ? minutes > 0
        ? `${nowMs}h ${minutes}m left`
        : `${nowMs}h left`
      : `${minutes}m left`;
}
function getCountdownTickDelayMs(remainingMs) {
  return remainingMs < 1e3 ? null : (remainingMs % (remainingMs < 6e4 ? 1e3 : 6e4)) + 1;
}
export function useCountdownLabel(targetTimeMs) {
  var [tick, setTick] = React.useState(0),
    nowMs = Date.now();
  React.useEffect(() => {
    if (targetTimeMs !== undefined) {
      var countdownTickDelayMs = getCountdownTickDelayMs(targetTimeMs - Date.now());
      if (countdownTickDelayMs !== null) {
        var timeoutId = setTimeout(() => {
          setTick((prevTick) => prevTick + 1);
        }, countdownTickDelayMs);
        return () => {
          clearTimeout(timeoutId);
        };
      }
    }
  }, [targetTimeMs, tick]);
  return targetTimeMs === undefined ? undefined : formatCountdownRemaining(targetTimeMs, nowMs);
}
function IdleStatusPopover({
  statusText: statusText,
  leadingIcon: leadingIcon,
  shimmerActive = true,
  sections: sections,
  host: { panelScope: panelScope, renderRunningItems: renderRunningItems },
  subagent: subagent,
  className: className,
}) {
  var [open, handleOpenChange] = React.useState(false),
    isMobileLayout = useIsMobileLayout(),
    { logEvent: logEvent } = useLogEvent(),
    openAuxTab = useOpenAuxTab(),
    disabled = subagent !== undefined && !open,
    handleClick = disabled
      ? () => {
          openAuxTab(
            {
              type: "subagentView",
              subagentView: {
                childCascadeId: subagent.conversationId,
                title: subagent.title,
              },
            },
            undefined,
            {
              panelScope: panelScope,
              source: "status_line_subagent",
            }
          );
        }
      : undefined,
    buttonProps = {
      "data-cascade-id": subagent?.conversationId,
      ...(disabled && {
        "aria-haspopup": undefined,
        "aria-expanded": undefined,
      }),
    },
    handleOpenChange2 = (nextOpen, { reason: reason }) => {
      if (nextOpen && !open) {
        logEvent(analyticsEvents.RUNNING_ITEMS_CARD_OPEN, {
          extra: {
            ui_location: "idle_status_text",
            trigger: reason,
          },
        });
      }
      handleOpenChange(nextOpen);
    };
  className = joinClassNames(
    "flex items-center gap-1.5 text-muted-foreground min-w-0 max-w-full",
    "border-none bg-transparent outline-none cursor-pointer hover:text-foreground active:text-foreground text-left truncate pointer-coarse:min-h-8 pointer-coarse:py-1",
    className
  );
  return isMobileLayout ? (
    <>
      <button
        type="button"
        data-testid="idle-status-text"
        onClick={
          handleClick ??
          (() => {
            handleOpenChange2(!open, {
              reason: "trigger-press",
            });
          })
        }
        {...buttonProps}
        className={className}
      >
        {leadingIcon}
        <ShimmerText active={shimmerActive} className="truncate">
          {statusText}
        </ShimmerText>
      </button>
      <BottomSheet
        open={open}
        onOpenChange={handleOpenChange}
        keepMounted={false}
        maxHeight="75dvh"
        finalFocus={false}
      >
        <div
          data-testid="running-items-card"
          className="mt-2 min-h-0 overflow-y-auto overscroll-contain px-2 pb-3"
        >
          {renderRunningItems(sections, () => {
            handleOpenChange(false);
          })}
        </div>
      </BottomSheet>
    </>
  ) : (
    <HoverOverlay
      mode="popover"
      open={open}
      onOpenChange={handleOpenChange2}
      disabled={disabled}
      openOnClick={!disabled}
    >
      <HoverOverlayTrigger asChild>
        <button
          type="button"
          data-testid="idle-status-text"
          onClick={handleClick}
          {...buttonProps}
          className={className}
        >
          {leadingIcon}
          <ShimmerText active={shimmerActive} className="truncate">
            {statusText}
          </ShimmerText>
        </button>
      </HoverOverlayTrigger>
      <HoverOverlayPortal>
        <HoverOverlayPositioner
          side="top"
          align="start"
          sideOffset={6}
          collisionAvoidance={{
            side: "none",
          }}
        >
          <HoverOverlayPopup
            size="sm"
            className="!p-0 !gap-0 !w-80 max-w-[90vw] max-h-[min(15rem,calc(var(--available-height,15rem)-8px))] overflow-y-auto"
          >
            <div data-testid="running-items-card">
              {renderRunningItems(sections, () => {
                handleOpenChange(false);
              })}
            </div>
          </HoverOverlayPopup>
        </HoverOverlayPositioner>
      </HoverOverlayPortal>
    </HoverOverlay>
  );
}
function buildForkTargetOptions(
  forkConfig,
  workspaceVcsCategory,
  isHistorical = false,
  resolvedFolderInfo
) {
  if (!forkConfig?.enabled || (isHistorical && !forkConfig.historicalStep)) return [];
  a: {
    switch (workspaceVcsCategory) {
      case "CITC":
        workspaceVcsCategory = {
          allowWorktree: !!forkConfig.newWorktree,
          allowNewWorkspace: !!forkConfig.newCitcWorkspace,
        };
        break a;
      case "ABFS":
        workspaceVcsCategory = {
          allowWorktree: false,
          allowNewWorkspace: !!forkConfig.newABFSWorkspace,
        };
        break a;
      case "OTHER":
        workspaceVcsCategory = {
          allowWorktree: !!forkConfig.newWorktree,
          allowNewWorkspace: false,
        };
        break a;
    }
    workspaceVcsCategory = undefined;
  }
  var { allowWorktree: allowWorktree, allowNewWorkspace: allowNewWorkspace } = workspaceVcsCategory,
    inPlaceCopy = forkConfig.inPlaceCopy;
  forkConfig = [
    {
      target: 1,
      label: inPlaceCopy?.label ?? "Fork in Current Workspace",
    },
  ];
  if ((workspaceVcsCategory = allowWorktree))
    a: switch (resolvedFolderInfo?.type) {
      case 1:
        workspaceVcsCategory = resolvedFolderInfo.vcsType === 4;
        break a;
      case 3:
        workspaceVcsCategory = resolvedFolderInfo.vcsType === 2 || resolvedFolderInfo.vcsType === 3;
        break a;
      default:
        workspaceVcsCategory = false;
    }
  if (workspaceVcsCategory) {
    forkConfig.push({
      target: 2,
      label: "Fork in Shared Workspace",
    });
  }
  if (allowNewWorkspace) {
    forkConfig.push({
      target: 3,
      label: "Fork in New Workspace",
    });
  }
  return forkConfig.map((item) => {
    if (inPlaceCopy && item.target === 1)
      var tooltip = isHistorical ? inPlaceCopy.historicalTooltip : inPlaceCopy.tooltip;
    else
      a: switch (item.target) {
        case 2:
          tooltip =
            "Shares this repository, with a working copy of its own. Uncommitted changes stay behind.";
          break a;
        case 3:
          tooltip = isHistorical
            ? "A copy of the workspace snapshot recorded at this step."
            : "A full copy of this workspace, uncommitted changes included.";
          break a;
        default:
          tooltip = isHistorical
            ? "Rewinds the conversation only. Files in this workspace stay as they are now."
            : "Keeps working in this workspace. Nothing is copied.";
      }
    return {
      ...item,
      tooltip: tooltip,
    };
  });
}
function useResolvedFolderInfo(folderUri) {
  return useResolveFolderQuery(folderUri ?? skipToken, {
    selectFromResult: ({ currentData: currentData }) => ({
      currentData: currentData,
    }),
  }).currentData;
}
function useWorkspaceVcsCategory(workspaceUri) {
  var recentWorkspacesFeature = useFeatureManager().get("recentWorkspacesFeature"),
    observableState = useObservableState(recentWorkspacesFeature?.recentWorkspacesProvider),
    workspaces = useBuildBindings()?.workspaces;
  return React.useMemo(() => {
    if (!workspaceUri) return "OTHER";
    if (workspaces?.isCitcWorkspacePath(workspaceUri)) return "CITC";
    if (workspaces?.isCogWorkspacePath(workspaceUri)) return "OTHER";
    if (isTempAbfsWorkspaceUri(workspaceUri)) return "ABFS";
    var fileUri = tryToFileUri(workspaceUri);
    return (
      observableState?.find((item) => item.uri === fileUri || !!fileUri?.startsWith(item.uri + "/"))
        ?.workspaceType ?? "OTHER"
    );
  }, [workspaceUri, observableState, workspaces]);
}
export function useForkTargets({
  cascadeId: cascadeId,
  fallbackCascadeId: fallbackCascadeId,
  alwaysEnabled = false,
  isHistorical = false,
  hasForkPoint = true,
  isBattleContext = false,
}) {
  var workspaceUri = useFeatureManager(),
    conversationViewConfig = workspaceUri.get("conversationView"),
    forkInPlace = workspaceUri.get("productCopy")?.forkInPlace;
  workspaceUri = useConversationWorkspaceUri(cascadeId);
  var conversationWorkspaceUri = useConversationWorkspaceUri(fallbackCascadeId);
  workspaceUri =
    workspaceUri ?? (fallbackCascadeId !== undefined ? conversationWorkspaceUri : undefined);
  var workspaceVcsCategory = useWorkspaceVcsCategory(workspaceUri),
    enabled = alwaysEnabled || !!conversationViewConfig?.conversationForkingEnabled,
    resolvedFolderInfo = useResolvedFolderInfo(
      enabled && conversationViewConfig?.conversationForkingNewWorktree ? workspaceUri : undefined
    );
  cascadeId = useIsBattleConversation(cascadeId);
  alwaysEnabled = useIsBattleConversation(fallbackCascadeId);
  var isBattleConversation = !!(
    isBattleContext ||
    cascadeId ||
    (fallbackCascadeId !== undefined && alwaysEnabled)
  );
  return {
    forkTargets: React.useMemo(
      () =>
        hasForkPoint && !isBattleConversation
          ? buildForkTargetOptions(
              {
                enabled: enabled,
                newWorktree: conversationViewConfig?.conversationForkingNewWorktree ?? false,
                newCitcWorkspace:
                  conversationViewConfig?.conversationForkingNewCitcWorkspace ?? false,
                historicalStep: conversationViewConfig?.conversationForkingHistoricalStep ?? false,
                newABFSWorkspace:
                  conversationViewConfig?.conversationForkingNewABFSWorkspace ?? false,
                inPlaceCopy: forkInPlace,
              },
              workspaceVcsCategory,
              isHistorical,
              resolvedFolderInfo
            )
          : [],
      [
        conversationViewConfig,
        forkInPlace,
        enabled,
        workspaceVcsCategory,
        resolvedFolderInfo,
        isHistorical,
        hasForkPoint,
        isBattleConversation,
      ]
    ),
    isBattleConversation: isBattleConversation,
  };
}
export function useForkConversation() {
  var { forkConversation: forkConversation } = useAgentServiceContext(),
    openConversation = useOpenConversation(),
    recordError = useRecordError(),
    showNotification = useShowNotification(),
    dispatch = useDispatch(),
    [isForking, setIsForking] = React.useState(false),
    ref = React.useRef(false),
    runFork = React.useCallback(
      async (sourceCascadeId, forkAtStepIndex, targetForkWorkspace, options) => {
        if (!ref.current) {
          ref.current = true;
          setIsForking(true);
          a: switch (targetForkWorkspace) {
            case 2:
              var title = "Creating worktree for the forked conversation...";
              break a;
            case 3:
              title = "Creating workspace for the forked conversation...";
              break a;
            default:
              title = "Creating the forked conversation...";
          }
          showNotification({
            title: title,
            tag: "conversation-fork-progress",
            autoDismissMs: 0,
          });
          try {
            let forkResult = await forkConversation({
              sourceCascadeId: sourceCascadeId,
              forkAtStepIndex: forkAtStepIndex,
              targetForkWorkspace: targetForkWorkspace,
            }).finally(() => {
              dispatch(removeNotification("conversation-fork-progress"));
            });
            if (!forkResult?.newCascadeId)
              throw Error("The server returned no conversation to fork into.");
            if (forkResult.warnings?.length) {
              showNotification({
                title: "Fork warning",
                message: forkResult.warnings.join("\n"),
                tag: "conversation-fork-warning",
              });
            }
            options?.beforeNavigate?.(forkResult.newCascadeId);
            openConversation(
              forkResult.newCascadeId,
              forkResult.newProjectId
                ? {
                    project: forkResult.newProjectId,
                  }
                : undefined
            );
            return forkResult.newCascadeId;
          } catch (error) {
            undefined;
            recordError(uiErrorIds.CONVERSATION_FORK_FAILED, error);
            showNotification({
              title: "Failed to fork conversation",
              message: stripErrorId(formatErrorMessage(error)),
              tag: "conversation-fork-error",
            });
          } finally {
            ref.current = false;
            setIsForking(false);
          }
        }
      },
      [forkConversation, openConversation, recordError, showNotification, dispatch]
    );
  return {
    isForking: isForking,
    runFork: runFork,
  };
}
export function useTurnForkActions(steps, isHistorical = false) {
  var cascadeId = useAgentConversationId(),
    isBattleContext = React.useContext(CortexStepHandlerContext)?.isBattleConversation,
    { isForking: isForking, runFork: runFork } = useForkConversation(),
    sourceStepIndex = React.useMemo(
      () => getSourceStepIndex(steps[steps.length - 1]?.metadata),
      [steps]
    ),
    { fork: fork } = useConversationCapabilities(cascadeId),
    hasForkPoint = fork && (!isHistorical || sourceStepIndex >= 0),
    { forkTargets: forkTargets, isBattleConversation: isBattleConversation } = useForkTargets({
      cascadeId: cascadeId,
      isHistorical: isHistorical,
      hasForkPoint: hasForkPoint,
      isBattleContext: isBattleContext,
    });
  isHistorical = React.useCallback(
    (targetForkWorkspace) => {
      if (cascadeId && hasForkPoint && !isBattleConversation) {
        runFork(cascadeId, sourceStepIndex, targetForkWorkspace);
      }
    },
    [cascadeId, sourceStepIndex, hasForkPoint, isBattleConversation, runFork]
  );
  return {
    isForking: isForking,
    forkTargets: forkTargets,
    fork: isHistorical,
  };
}
export function useRegisterInputBoxRef(cascadeId, inputBoxRef) {
  React.useEffect(() => {
    if (cascadeId) {
      var refs = inputBoxRefsByCascadeId.get(cascadeId);
      if (!refs) {
        refs = new Set();
        inputBoxRefsByCascadeId.set(cascadeId, refs);
      }
      refs.delete(inputBoxRef);
      refs.add(inputBoxRef);
      return () => {
        var currentRefs = inputBoxRefsByCascadeId.get(cascadeId);
        if (currentRefs) {
          currentRefs.delete(inputBoxRef);
          if (currentRefs.size === 0) {
            inputBoxRefsByCascadeId.delete(cascadeId);
          }
        }
      };
    }
  }, [cascadeId, inputBoxRef]);
}
function useInsertIntoConversationInput() {
  var showNotification = useShowNotification();
  return React.useCallback(
    (cascadeId, mentions) => {
      a: {
        if ((cascadeId = inputBoxRefsByCascadeId.get(cascadeId))) {
          cascadeId = Array.from(cascadeId);
          for (var d = cascadeId.length - 1; d >= 0; d--) {
            let lexicalEditor = cascadeId[d].current?.lexicalRef.current;
            if (lexicalEditor) {
              cascadeId = lexicalEditor;
              break a;
            }
          }
        }
        cascadeId = undefined;
      }
      if (!cascadeId) {
        showNotification({
          tag: "side-question-composer-unavailable",
          title: "The main conversation's input isn't available right now.",
        });
        return false;
      }
      d = cascadeId._rootElement;
      d = d !== null && d.contains(document.activeElement);
      insertContextScopeMentions(cascadeId, mentions, {
        skipDomSelection: !d,
      });
      return true;
    },
    [showNotification]
  );
}
function getUriBasenameOrUnknown(uri) {
  return getUriBasenameOrRaw(uri) || "<unknown>";
}
function errorMessage(step) {
  var stepError = getStepError(step);
  if (!stepError) return step.step.case === "errorMessage" ? "Error" : null;
  var {
    userErrorMessage: userErrorMessage,
    errorCodePrefix: errorCodePrefix,
    errorParts: errorParts,
    errorId: errorId,
  } = normalizeUserErrorDetails(stepError);
  step = "";
  if (errorParts && errorParts.length > 0) {
    step = errorParts
      .map((item) => {
        switch (item.part?.case) {
          case "text":
          case "codeText":
            return item.part?.value;
          case "fileUri":
          case "directoryUri":
            return item.part?.value ? getUriBasenameOrUnknown(item.part.value) : "";
          case "url":
            return item.part?.value;
          default:
            return "";
        }
      })
      .filter(Boolean)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  } else {
    step =
      userErrorMessage || stepError.shortError || "The agent has encountered an internal error.";
  }
  stepError = "";
  if (errorCodePrefix) {
    stepError = `Error ${errorCodePrefix}`;
  } else {
    if (!/^error[:\s]/i.test(step)) {
      stepError = "Error: ";
    }
  }
  stepError = `${stepError}${step}`;
  return errorId ? `${stepError} (Error ID: ${errorId})` : stepError;
}
function formatTrajectoryStepAsText(step) {
  step = resolveTypedTrajectoryStep(step);
  if (!step.step) return null;
  var stepCase = step.step.case;
  if (!stepCase || isPlannerResponseError(step)) return null;
  var formatter = STEP_TEXT_FORMATTERS[stepCase];
  if (formatter) return formatter(step.step.value);
  if ((stepCase = TYPED_STEP_TEXT_FORMATTERS[stepCase])) {
    stepCase = stepCase(step);
    if (stepCase !== null) return stepCase;
  }
  return getStepError(step) ? errorMessage(step) : null;
}
export function formatTrajectoryStepsAsText(steps) {
  var blocks = [],
    currentBlock = [],
    flushCurrentBlock = () => {
      if (currentBlock.length > 0) {
        blocks.push(currentBlock.join("\n"));
        currentBlock = [];
      }
    };
  for (let step of steps) {
    if (!step.step) continue;
    steps = formatTrajectoryStepAsText(step);
    if (steps !== null) {
      if (STANDALONE_STEP_CASES.has(step.step.case ?? "")) {
        flushCurrentBlock();
        blocks.push(steps);
      } else {
        currentBlock.push(steps);
      }
    }
  }
  flushCurrentBlock();
  return blocks.join("\n\n");
}
export function useResponseFeedback({
  steps: steps,
  isLatest: isLatest,
  showThumbsUpDown: showThumbsUpDown,
}) {
  var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider, selectedModel: selectedModel },
      },
      sendMessage: sendMessage,
      stepHandler: { logEvent: logEvent, revertToIndex: revertToIndex } = {},
      isGoogleInternal: isGoogleInternal,
    } = useCortexStepHandler(),
    showThumbsEncouragement = !!(
      (useFeatureManager().get("enableThumbsEncouragement") ?? false) &&
      showThumbsUpDown &&
      isLatest
    ),
    FeedbackModal = useBuildBindings()?.internalModalsOnboarding?.FeedbackModal,
    agentConversationId = useAgentConversationId(),
    [feedbackKind, setFeedbackKind] = React.useState(null),
    [isFeedbackModalOpen, setIsFeedbackModalOpen] = React.useState(false),
    [showConfirmationToast, setShowConfirmationToast] = React.useState(false),
    ref = React.useRef(null);
  React.useEffect(
    () => () => {
      if (ref.current) {
        clearTimeout(ref.current);
      }
    },
    []
  );
  isLatest = React.useCallback(
    (feedbackKind2) => {
      var trajectoryId = agentStateProvider.getState();
      trajectoryId = selector2(trajectoryId);
      var lastStep = steps[steps.length - 1],
        executionId = lastStep?.metadata?.executionId ?? "",
        modelName =
          lastStep?.metadata?.generatorModel !== undefined
            ? (codeiumCommonPb.Model[lastStep.metadata.generatorModel] ??
              String(lastStep.metadata.generatorModel))
            : "";
      lastStep = getSourceStepIndex(lastStep?.metadata);
      var isAlreadySelected = feedbackKind === feedbackKind2;
      if (ref.current) {
        clearTimeout(ref.current);
      }
      setShowConfirmationToast(false);
      if (isAlreadySelected) {
        setFeedbackKind(null);
        setIsFeedbackModalOpen(false);
      } else {
        setFeedbackKind(feedbackKind2);
        logEvent?.("agent_response_feedback_submitted", {
          extra: {
            feedbackKind: feedbackKind2,
            trajectoryId: trajectoryId ?? "",
            executionId: executionId,
            modelName: modelName,
            stepIndex: lastStep >= 0 ? lastStep.toString() : "",
          },
        });
        if (isGoogleInternal && FeedbackModal) {
          setIsFeedbackModalOpen(true);
        } else {
          setShowConfirmationToast(true);
          ref.current = setTimeout(() => {
            setShowConfirmationToast(false);
          }, 2e3);
        }
      }
    },
    [
      agentStateProvider,
      steps,
      logEvent,
      isGoogleInternal,
      FeedbackModal,
      feedbackKind,
      setShowConfirmationToast,
    ]
  );
  showThumbsUpDown = React.useCallback(
    (feedbackText, selectedCategories) => {
      var trajectoryId = agentStateProvider.getState();
      trajectoryId = selector2(trajectoryId);
      var lastStep = steps[steps.length - 1],
        executionId = lastStep?.metadata?.executionId ?? "",
        modelName =
          lastStep?.metadata?.generatorModel !== undefined
            ? (codeiumCommonPb.Model[lastStep.metadata.generatorModel] ??
              String(lastStep.metadata.generatorModel))
            : "";
      lastStep = getSourceStepIndex(lastStep?.metadata);
      logEvent?.(
        feedbackKind === "positive"
          ? "agent_response_positive_feedback_submitted"
          : "agent_response_negative_feedback_submitted",
        {
          extra: {
            feedbackText: feedbackText,
            selectedCategories: selectedCategories.join(","),
            trajectoryId: trajectoryId ?? "",
            executionId: executionId,
            modelName: modelName,
            stepIndex: lastStep >= 0 ? lastStep.toString() : "",
          },
        }
      );
      setIsFeedbackModalOpen(false);
      setShowConfirmationToast(true);
      if (ref.current) {
        clearTimeout(ref.current);
      }
      ref.current = setTimeout(
        () => {
          setShowConfirmationToast(false);
        },
        showThumbsEncouragement ? 5e3 : 2e3
      );
    },
    [agentStateProvider, steps, logEvent, showThumbsEncouragement, feedbackKind]
  );
  var onCancel = React.useCallback(() => {
      setIsFeedbackModalOpen(false);
    }, []),
    onReroll = React.useCallback(
      async (feedbackText, selectedCategories, numForks) => {
        let useBestOfN = numForks > 1,
          state = agentStateProvider.getState(),
          trajectoryId = selector2(state),
          lastStep = steps[steps.length - 1],
          executionId = lastStep?.metadata?.executionId ?? "",
          modelName =
            lastStep?.metadata?.generatorModel !== undefined
              ? (codeiumCommonPb.Model[lastStep.metadata.generatorModel] ??
                String(lastStep.metadata.generatorModel))
              : "";
        logEvent?.("agent_response_negative_feedback_submitted", {
          extra: {
            feedbackText: feedbackText,
            selectedCategories: selectedCategories.join(","),
            trajectoryId: trajectoryId ?? "",
            executionId: executionId,
            modelName: modelName,
            isReroll: "true",
            useBestOfN: useBestOfN ? "true" : "false",
            attempts: numForks.toString(),
          },
        });
        setIsFeedbackModalOpen(false);
        let userInputStep = steps.find((item) => item.step?.case === "userInput");
        if (userInputStep && userInputStep.step?.case === "userInput") {
          if (userInputStep.status === cortexPb.CortexStepStatus.CLEARED)
            console.log("Cannot reroll a turn that was cleared to save space");
          else {
            var value = userInputStep.step.value,
              media = value.media || [],
              forkAtStepIndex = getSourceStepIndex(userInputStep?.metadata) - 1,
              items = [...(value.items || [])];
            if (useBestOfN && selectedModel)
              await sendMessage({
                type: 2,
                items: items,
                media: media,
                battleConfig: {
                  models: [selectedModel],
                  numForks: numForks,
                },
                parentCascadeId: agentConversationId ?? undefined,
                forkAtStepIndex: forkAtStepIndex,
                environment: 1,
              });
            else {
              try {
                await revertToIndex?.(agentConversationId ?? "", forkAtStepIndex);
              } catch (error) {
                console.error("Revert failed before reroll:", error);
                return;
              }
              sendMessage({
                type: 1,
                cascadeId: agentConversationId ?? "",
                items: items,
                media: media,
                resend: "reroll",
                tags: value.tags,
                ...(hasCardSurfaceTag(value.tags)
                  ? {
                      source: "inlineCard",
                    }
                  : {}),
                commentOverrides: {
                  artifactComments: value.artifactComments,
                  fileDiffComments: value.fileDiffComments,
                  fileComments: value.fileComments,
                },
              });
            }
          }
        } else console.log("No user input step found to reroll");
      },
      [
        agentStateProvider,
        agentConversationId,
        steps,
        logEvent,
        revertToIndex,
        selectedModel,
        sendMessage,
      ]
    );
  showThumbsUpDown =
    isFeedbackModalOpen && FeedbackModal
      ? React.createElement(FeedbackModal, {
          onSubmit: showThumbsUpDown,
          onCancel: onCancel,
          onReroll: onReroll,
          isPositiveFeedback: feedbackKind === "positive",
        })
      : null;
  onCancel = showConfirmationToast ? (
    <div className="mt-2 rounded-lg border bg-secondary p-3 text-sm text-foreground animate-fade-in">
      {showThumbsEncouragement
        ? "Thanks for helping make Gemini better! This is a critical part of evaluating and improving our models."
        : "Thanks for your feedback!"}
    </div>
  ) : null;
  return {
    feedbackKind: feedbackKind,
    onThumbsClick: isLatest,
    feedbackModal: showThumbsUpDown,
    confirmationToast: onCancel,
  };
}
function formatModelEnumName(modelName) {
  return modelName
    .replace(/^MODEL_(?:GOOGLE_)?/, "")
    .split("_")
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
    .join(" ")
    .replace(/(\d) (\d)/g, "$1.$2");
}
function formatCompactTokenCount(tokenCount) {
  tokenCount = Number(tokenCount);
  return tokenCount >= 1e6
    ? `${(tokenCount / 1e6).toFixed(1)}M`
    : tokenCount >= 1e3
      ? `${(tokenCount / 1e3).toFixed(1)}K`
      : tokenCount.toString();
}
function formatUsdCost(costUsd) {
  return costUsd >= 1
    ? `$${costUsd.toFixed(2)}`
    : costUsd >= 0.01
      ? `$${costUsd.toFixed(3)}`
      : `$${costUsd.toFixed(4)}`;
}
function buildTokenCostRow(label, usage, indent = 0) {
  return usage
    ? {
        label: label,
        tokens: formatCompactTokenCount(usage.tokens),
        cost: `$${usage.estimatedCostUsd.toFixed(4)}`,
        indent: indent,
      }
    : null;
}
function buildTokenCostSection(title, summary) {
  if (summary.estimatedCostUsd === 0 && !summary.output) return null;
  var rows = [
    buildTokenCostRow("Input", summary.input),
    buildTokenCostRow("Cache", summary.cacheRead),
    buildTokenCostRow("Output", summary.output),
    buildTokenCostRow("  Thinking", summary.thinking, 1),
    buildTokenCostRow("  Response (incl. tool calls)", summary.response, 1),
    summary.generationCount > 0
      ? {
          label: "Generations",
          tokens: summary.generationCount.toString(),
          cost: "",
          indent: 0,
        }
      : null,
  ].filter((item) => item !== null);
  return rows.length === 0
    ? null
    : {
        header: `${title}${summary.estimatedCostUsd > 0 ? ` (${`$${summary.estimatedCostUsd.toFixed(4)}`})` : ""}`,
        rows: rows,
      };
}
function sumTokenUsageBucket(buckets) {
  var tokens = BigInt(0),
    estimatedCostUsd = 0,
    hasValue = false;
  for (let bucket of buckets) {
    if (bucket) {
      hasValue = true;
      tokens += bucket.tokens;
      estimatedCostUsd += bucket.estimatedCostUsd;
    }
  }
  if (hasValue)
    return {
      tokens: tokens,
      estimatedCostUsd: estimatedCostUsd,
    };
}
function aggregateTurnTokenCosts(costSummaries) {
  costSummaries = costSummaries.filter(Boolean);
  if (costSummaries.length !== 0)
    return costSummaries.length === 1
      ? costSummaries[0]
      : {
          input: sumTokenUsageBucket(costSummaries.map((item) => item.input)),
          cacheRead: sumTokenUsageBucket(costSummaries.map((item) => item.cacheRead)),
          output: sumTokenUsageBucket(costSummaries.map((item) => item.output)),
          thinking: sumTokenUsageBucket(costSummaries.map((item) => item.thinking)),
          response: sumTokenUsageBucket(costSummaries.map((item) => item.response)),
          generationCount: costSummaries.reduce((acc, item) => acc + item.generationCount, 0),
          estimatedCostUsd: costSummaries.reduce((acc, item) => acc + item.estimatedCostUsd, 0),
          pricing: costSummaries[costSummaries.length - 1].pricing,
        };
}
function findMaxEstimatedCostSummary(summaries) {
  var maxSummary;
  for (let summary of summaries) {
    if (summary && (!maxSummary || summary.estimatedCostUsd > maxSummary.estimatedCostUsd))
      maxSummary = summary;
  }
  return maxSummary;
}
function groupAccessGrantsByAction(values) {
  var values2 = new Map();
  for (var value2 of values) {
    values =
      (values = /^([A-Za-z_][\w-]*)\((.*)\)$/s.exec(value2)) && ACCESS_GRANT_ACTIONS.has(values[1])
        ? {
            action: values[1],
            value: values[2],
          }
        : {
            action: "",
            value: value2,
          };
    let { action: action, value: value } = values;
    values = values2.get(action) ?? [];
    values.push(value);
    values2.set(action, values);
  }
  value2 = [];
  for (let category of ACCESS_GRANT_CATEGORIES) {
    if ((values = values2.get(category.action)))
      value2.push({
        ...category,
        icon: category.icon ?? "shield",
        values: values,
      });
  }
  if ((values2 = values2.get(""))) {
    value2.push({
      action: "",
      label: "Other",
      icon: "shield",
      values: values2,
    });
  }
  return value2;
}
function getSidecarKind(sidecar) {
  return sidecar.config?.mode?.case === "builtin" && sidecar.config?.mode?.value === "schedule"
    ? "schedule"
    : sidecar.config?.hasWebUi
      ? "web_ui"
      : "sidecar";
}
export function getSidecarAnalyticsFields(sidecar) {
  return {
    sidecar_id: sidecar.sidecarId,
    sidecar_origin: sidecar.pluginPath ? "plugin" : sidecar.isBundled ? "builtin" : "none",
    sidecar_kind: getSidecarKind(sidecar),
  };
}
export function buildSidecarAnalyticsExtra({
  sidecarId: sidecarId,
  sidecars: sidecars,
  conversationId: conversationId,
}) {
  sidecars = (sidecars = sidecars?.find((item) => item.sidecarId === sidecarId))
    ? getSidecarAnalyticsFields(sidecars)
    : {
        sidecar_id: sidecarId,
      };
  if (conversationId) {
    sidecars.conversation_id = conversationId;
  }
  return sidecars;
}
export function useNotifySidecarEnabled(addNotification) {
  var extensibilityFeature = useFeatureManager().get("extensibility"),
    observableState = useObservableState(extensibilityFeature?.showDeclaredPermissions) ?? false,
    projectTerminology = useProjectTerminology(),
    openProjectSettings = useOpenProjectSettings();
  return React.useCallback(
    ({
      sidecarId: sidecarId,
      displayName: displayName,
      entityLabelLower = "automation",
      fallbackProjectId: fallbackProjectId,
    }) => {
      if (observableState && addNotification) {
        addNotification({
          title: `Enabled "${displayName}".`,
          message: `Agents created by this ${entityLabelLower} run in a dedicated ${projectTerminology.lowercase} with its own permissions. You can change the permissions in the ${projectTerminology.lowercase} settings page.`,
          tag: `sidecar-enabled-${sidecarId}`,
          primaryAction: {
            label: "Open Settings",
          },
          actionCallback: () => {
            var targetProjectId = extensibilityFeature?.provider
              ?.getState()
              ?.find((item) => item.sidecarId === sidecarId);
            if (
              (targetProjectId =
                getSidecarProjectId(targetProjectId?.userConfig) || fallbackProjectId)
            ) {
              openProjectSettings({
                targetProjectId: targetProjectId,
                targetScreen: "Project Agent",
              });
            }
          },
        });
      }
    },
    [
      observableState,
      addNotification,
      projectTerminology.lowercase,
      extensibilityFeature?.provider,
      openProjectSettings,
    ]
  );
}
export function useRunScheduledSidecarNow({
  sidecar: sidecar,
  runScheduledTaskNow: runScheduledTaskNow,
  addNotification: addNotification,
}) {
  var logClickEvent = useLogClickEvent(),
    recordError = useRecordError(),
    [isRunningNow, setIsRunningNow] = React.useState(false),
    ref = React.useRef(false),
    sidecarId = sidecar?.sidecarId,
    displayName = sidecar?.config?.displayName || sidecarId || "",
    handleRunNow = React.useCallback(async () => {
      if (sidecar && sidecarId && runScheduledTaskNow && !isRunningNow && !ref.current) {
        ref.current = true;
        logClickEvent(analyticsEvents.SIDECAR_RUN_NOW, "sidecar_run_now_button", {
          extra: getSidecarAnalyticsFields(sidecar),
        });
        var timeoutId = setTimeout(() => {
          setIsRunningNow(true);
        }, 0);
        try {
          await runScheduledTaskNow(sidecarId);
          addNotification?.({
            title: `Started "${displayName}".`,
            tag: `sidecar-run-now-success-${sidecarId}`,
          });
        } catch (error) {
          undefined;
          recordError(uiErrorIds.SIDECAR_RUN_NOW_FAILED, error);
          addNotification?.({
            title: `Failed to start "${displayName}".`,
            message: formatErrorMessage(error),
            tag: `sidecar-run-now-error-${sidecarId}`,
          });
        } finally {
          clearTimeout(timeoutId);
          ref.current = false;
          setIsRunningNow(false);
        }
      }
    }, [
      addNotification,
      isRunningNow,
      logClickEvent,
      recordError,
      runScheduledTaskNow,
      sidecar,
      sidecarId,
      displayName,
    ]);
  return {
    isRunningNow: isRunningNow,
    handleRunNow: runScheduledTaskNow ? handleRunNow : undefined,
  };
}
export function useRunCloudTriggerNow({
  trigger: trigger,
  runNow: runNow,
  addNotification: addNotification,
}) {
  var logClickEvent = useLogClickEvent(),
    recordError = useRecordError(),
    [isRunningNow, setIsRunningNow] = React.useState(false),
    ref = React.useRef(false),
    triggerId = trigger?.triggerId,
    displayName = trigger?.displayName || triggerId || "";
  trigger = React.useCallback(async () => {
    if (triggerId && runNow && !isRunningNow && !ref.current) {
      ref.current = true;
      setIsRunningNow(true);
      logClickEvent(analyticsEvents.SIDECAR_RUN_NOW, "sidecar_run_now_button", {
        extra: {
          trigger_id: triggerId,
          sidecar_kind: "schedule",
        },
      });
      try {
        await runNow(triggerId);
        addNotification?.({
          title: `Started "${displayName}".`,
          tag: `cloud-trigger-run-now-success-${triggerId}`,
        });
      } catch (error) {
        undefined;
        recordError(uiErrorIds.SIDECAR_RUN_NOW_FAILED, error);
        addNotification?.({
          title: `Failed to start "${displayName}".`,
          message: formatErrorMessage(error),
          tag: `cloud-trigger-run-now-error-${triggerId}`,
        });
      } finally {
        ref.current = false;
        setIsRunningNow(false);
      }
    }
  }, [addNotification, isRunningNow, logClickEvent, recordError, runNow, triggerId, displayName]);
  return {
    isRunningNow: isRunningNow,
    handleRunNow: runNow ? trigger : undefined,
  };
}
export function hasDeclaredSidecarPermissions(config) {
  var agentPermissions = config?.agentPermissions;
  return (
    (config?.arguments ?? []).some((item) => !!item.key) ||
    (agentPermissions?.workspaceUris?.length ?? 0) > 0 ||
    (agentPermissions?.accessGrants?.length ?? 0) > 0
  );
}
export function useIsUntrustedSidecar() {
  var shouldCheckSidecarTrust =
      useFeatureManager().get("extensibility")?.shouldCheckSidecarTrust ?? false,
    isUntrustedSidecar = useBuildBindings()?.corpHost?.isUntrustedSidecar;
  return React.useCallback(
    (sidecar) =>
      shouldCheckSidecarTrust && isUntrustedSidecar ? isUntrustedSidecar(sidecar) : false,
    [isUntrustedSidecar, shouldCheckSidecarTrust]
  );
}
export function parseCronWithTimeZone(cron) {
  cron = cron.trim();
  var match = cron.match(CRON_TIMEZONE_PREFIX_REGEX);
  return match
    ? {
        timeZone: match[1],
        cron: match[2].trim(),
      }
    : {
        cron: cron,
      };
}
export function formatCronWithTimeZone({ timeZone: timeZone, cron: cron }) {
  return timeZone ? `CRON_TZ=${timeZone} ${cron.trim()}` : cron.trim();
}
export function getLocalTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}
export function getShortTimeZoneName(timeZone, date = new Date()) {
  try {
    return (
      new Intl.DateTimeFormat(undefined, {
        timeZone: timeZone,
        timeZoneName: "short",
      })
        .formatToParts(date)
        .find((item) => item.type === "timeZoneName")?.value || timeZone
    );
  } catch {
    return timeZone;
  }
}
function formatCronHour(hour) {
  hour = parseInt(hour, 10);
  return isNaN(hour) || hour === 0
    ? "12:00 AM"
    : hour === 12
      ? "12:00 PM"
      : hour > 12
        ? `${hour - 12}:00 PM`
        : `${hour}:00 AM`;
}
function renderScheduleWithTimeZone(schedule, title) {
  return title ? (
    <span>
      {schedule}{" "}
      <span className="text-muted-foreground" title={title}>
        {getShortTimeZoneName(title)}
      </span>
    </span>
  ) : (
    schedule
  );
}
function isSingleCronValue(field) {
  return field !== "*" && !field.includes(",") && !field.includes("/") && !field.includes("-");
}
function renderSidecarScheduleSummary(sidecar) {
  if (sidecar.config?.mode?.case !== "builtin" || sidecar.config?.mode?.value !== "schedule")
    return <span>{sidecar.config?.description || "Command execution"}</span>;
  sidecar = sidecar.config?.args?.[0];
  if (!sidecar) return <span>Not scheduled</span>;
  var { timeZone: timeZone, cron: cron } = parseCronWithTimeZone(sidecar);
  return renderCronSchedule(cron, timeZone);
}
export function renderCronSchedule(cron, timeZone) {
  var parts = cron.trim().split(/\s+/),
    fallback = renderScheduleWithTimeZone(
      <span className="font-mono text-sm">{cron}</span>,
      timeZone
    );
  if (parts.length !== 5) return fallback;
  var [minute, hour, dayOfMonth, month, dayOfWeek] = parts;
  if (minute !== "0") return fallback;
  if (hour === "*" && dayOfMonth === "*" && month === "*" && dayOfWeek === "*")
    return (
      <span>
        <span className="font-semibold">Hourly</span>
      </span>
    );
  parts = isSingleCronValue(hour) && dayOfMonth === "*" && month === "*" && dayOfWeek === "*";
  fallback = isSingleCronValue(hour) && dayOfMonth === "*" && month === "*" && dayOfWeek === "1-5";
  var isWeekly =
    isSingleCronValue(hour) && dayOfMonth === "*" && month === "*" && isSingleCronValue(dayOfWeek);
  if (!parts && !fallback && !isWeekly)
    return (
      <span className="font-mono text-[10px]">
        {timeZone ? `CRON_TZ=${timeZone} ${cron}` : cron}
      </span>
    );
  if (parts)
    return renderScheduleWithTimeZone(
      <span>
        <span className="font-semibold">Daily</span>
        {" around"} <span className="font-semibold">{formatCronHour(hour)}</span>
      </span>,
      timeZone
    );
  if (fallback)
    return renderScheduleWithTimeZone(
      <span>
        <span className="font-semibold">Weekdays</span>
        {" around"} <span className="font-semibold">{formatCronHour(hour)}</span>
      </span>,
      timeZone
    );
  cron = CRON_WEEKDAY_NAMES[dayOfWeek] || "Monday";
  return renderScheduleWithTimeZone(
    <span>
      <span className="font-semibold">Weekly</span>
      {" on"} <span className="font-semibold">{cron}</span>
      {" around"} <span className="font-semibold">{formatCronHour(hour)}</span>
    </span>,
    timeZone
  );
}
function useToastRootContext() {
  var context = React.useContext(ToastRootContext);
  if (!context)
    throw Error(
      "Base UI: ToastRootContext is missing. Toast parts must be used within <Toast.Root>."
    );
  return context;
}
function useToastManager() {
  var context = React.useContext(ToastContext);
  if (!context) throw Error("Base UI: useToastManager must be used within <Toast.Provider>.");
  return context;
}
function resolvePromiseOptions(description, value) {
  return typeof description === "string"
    ? {
        description: description,
      }
    : typeof description === "function"
      ? ((description = description(value)),
        typeof description === "string"
          ? {
              description: description,
            }
          : description)
      : description;
}
function buildToastMetadata(toasts) {
  var map = new Map(),
    visibleIndex = 0,
    offsetY = 0;
  toasts.forEach((value, domIndex) => {
    var isEnding = value.transitionStatus === "ending";
    map.set(value.id, {
      value: value,
      domIndex: domIndex,
      visibleIndex: isEnding ? -1 : visibleIndex,
      offsetY: offsetY,
    });
    offsetY += value.height || 0;
    if (!isEnding) {
      visibleIndex += 1;
    }
  });
  return map;
}
function removeToast(toastManager, id, options = {}) {
  id = toastSelectors.toastIndex(toastManager.state, id);
  if (id !== -1) {
    var toast = toastManager.state.toasts[id];
    if (!options.skipOnRemove) toast?.onRemove?.();
    options = [...toastManager.state.toasts];
    options.splice(id, 1);
    updateToastList(toastManager, options);
  }
}
function updateToastList(toastManager, toasts) {
  var nextState = {
    toasts: toasts,
    toastMetadata: buildToastMetadata(toasts),
  };
  if (toasts.length === 0) {
    nextState.hovering = false;
    nextState.focused = false;
  }
  toastManager.update(nextState);
}
function startToastTimer(toastManager, toastId, delay, callback) {
  var now = Date.now(),
    shouldStart = !toastSelectors.expandedOrOutOfFocus(toastManager.state),
    timeout = shouldStart ? createTimeout() : undefined;
  timeout?.start(delay, () => {
    toastManager.JSC$16011_timers.delete(toastId);
    callback();
  });
  toastManager.JSC$16011_timers.set(toastId, {
    timeout: timeout,
    start: shouldStart ? now : 0,
    delay: delay,
    remaining: delay,
    callback: callback,
  });
}
function pauseTimers(toastManager) {
  if (!toastManager.areTimersPaused) {
    toastManager.areTimersPaused = true;
    toastManager.JSC$16011_timers.forEach((JSC$16011_timer) => {
      if (JSC$16011_timer.timeout) {
        JSC$16011_timer.timeout.clear();
        var remaining = Date.now() - JSC$16011_timer.start;
        remaining = JSC$16011_timer.delay - remaining;
        JSC$16011_timer.remaining = remaining > 0 ? remaining : 0;
      }
    });
  }
}
function handleFocusManagement(toastManager, toastId) {
  var focusedElement = activeElement(getDocument(toastManager.state.viewport));
  if (
    toastManager.state.viewport &&
    contains(toastManager.state.viewport, focusedElement) &&
    matchesFocusVisible(focusedElement)
  )
    if (toastId === undefined) restoreToastPrevFocus(toastManager);
    else {
      focusedElement = toastSelectors.toasts(toastManager.state);
      toastId = toastSelectors.toastIndex(toastManager.state, toastId);
      for (var nextToast = null, f = toastId + 1; f < focusedElement.length;) {
        if (focusedElement[f].transitionStatus !== "ending") {
          nextToast = focusedElement[f];
          break;
        }
        f += 1;
      }
      if (!nextToast)
        for (f = toastId - 1; f >= 0;) {
          if (focusedElement[f].transitionStatus !== "ending") {
            nextToast = focusedElement[f];
            break;
          }
          --f;
        }
      if (nextToast) {
        nextToast.ref?.current?.focus();
      } else {
        restoreToastPrevFocus(toastManager);
      }
    }
}
function resumeTimers(toastManager) {
  if (toastManager.areTimersPaused) {
    toastManager.areTimersPaused = false;
    toastManager.JSC$16011_timers.forEach((JSC$16011_timer, index) => {
      JSC$16011_timer.remaining =
        JSC$16011_timer.remaining > 0 ? JSC$16011_timer.remaining : JSC$16011_timer.delay;
      JSC$16011_timer.timeout ?? (JSC$16011_timer.timeout = createTimeout());
      JSC$16011_timer.timeout.start(JSC$16011_timer.remaining, () => {
        toastManager.JSC$16011_timers.delete(index);
        JSC$16011_timer.callback();
      });
      JSC$16011_timer.start = Date.now();
    });
  }
}
function setToastHovering(toastManager, hovering) {
  toastManager.set("hovering", hovering);
}
function restoreToastPrevFocus(toastManager) {
  toastManager.state.prevFocusElement?.focus({
    preventScroll: true,
  });
}
function ToastProvider(props) {
  var { children: children, timeout = 5e3, limit = 3, toastManager: toastManager } = props,
    value = useRefWithInit(
      () =>
        new ToastStore({
          timeout: timeout,
          limit: limit,
          viewport: null,
          toasts: [],
          hovering: false,
          focused: false,
          isWindowFocused: true,
          prevFocusElement: null,
        })
    ).current;
  React.useEffect(value.disposeEffect, EMPTY);
  React.useEffect(
    function () {
      if (toastManager)
        return toastManager[" subscribe"](({ action: action, options: options }) => {
          var id = options.id;
          if (action === "promise" && options.promise) {
            value.promiseToast(options.promise, options);
          } else {
            if (action === "update" && id) {
              value.updateToast(id, options);
            } else {
              if (action === "close") {
                value.closeToast(id);
              } else {
                value.addToast(options);
              }
            }
          }
        });
    },
    [value, toastManager]
  );
  useSyncedValues(value, {
    timeout: timeout,
    limit: limit,
  });
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}
function ToastPortal({ children: children }) {
  var container = usePortalContainer();
  return <FloatingPortalLite container={container}>{children}</FloatingPortalLite>;
}
function useToastManager2() {
  var context = React.useContext(ToastContext);
  if (!context) throw Error("Base UI: useToastManager must be used within <Toast.Provider>.");
  var toasts = context.useState("toasts");
  return React.useMemo(
    () => ({
      toasts: toasts,
      add: context.addToast,
      close: context.closeToast,
      update: context.updateToast,
      promise: context.promiseToast,
    }),
    [toasts, context]
  );
}
function StatusItemIcon({ item: item }) {
  return item.icon ? <span className="flex items-center shrink-0">{item.icon}</span> : null;
}
function getPrimaryStatusItem(items) {
  return items.find((item) => !item.completed) ?? items.at(-1);
}
function getRemainingActiveItemCount(items) {
  return Math.max(0, items.filter((item) => !item.completed).length - 1);
}
function StatusIconStack({ items: items, rowBg: rowBg }) {
  if (items.length === 0) return null;
  var item = getPrimaryStatusItem(items);
  items = getRemainingActiveItemCount(items);
  return (
    <span className="flex items-center shrink-0" data-testid="status-icon-stack">
      {item && <StatusItemIcon item={item} />}
      {items > 0 && (
        <span
          aria-label={`+${items} more`}
          className="agy-status-overflow -ml-[3px] flex h-3.5 min-w-3.5 shrink-0 items-center justify-center rounded-full bg-sidebar-secondary px-1 text-[8px] leading-none text-muted-foreground"
          style={{
            boxShadow: `0 0 0 1px ${rowBg}`,
          }}
        >
          +{items}
        </span>
      )}
    </span>
  );
}
function partitionStatusHoverItems(items, hiddenSubmittedCount, showAllOpen) {
  var completedItems = items.filter((item) => item.completed);
  items = items.filter((item) => !item.completed);
  showAllOpen = showAllOpen ? items.length : Math.min(items.length, 5);
  var hiddenOpenCount = items.length - showAllOpen,
    remainingSlots = Math.max(0, 5 - Math.min(items.length, 5));
  hiddenSubmittedCount = hiddenSubmittedCount
    ? 0
    : Math.max(0, completedItems.length - remainingSlots);
  return {
    visibleItems: [...completedItems.slice(hiddenSubmittedCount), ...items.slice(0, showAllOpen)],
    hiddenSubmittedCount: hiddenSubmittedCount,
    hiddenOpenCount: hiddenOpenCount,
  };
}
function StatusItemsHoverSection({ items: items, openUrlInPreview: openUrlInPreview }) {
  var [showSubmitted, setShowSubmitted] = React.useState(false),
    [showAllOpen, setShowAllOpen] = React.useState(false);
  if (items.length === 0) return null;
  var {
    visibleItems: visibleItems,
    hiddenSubmittedCount: hiddenSubmittedCount,
    hiddenOpenCount: hiddenOpenCount,
  } = partitionStatusHoverItems(items, showSubmitted, showAllOpen);
  return (
    <>
      <div className="border-t border-border" />
      <div className="flex flex-col gap-1.5 p-3 max-h-60 overflow-y-auto">
        {hiddenSubmittedCount > 0 && (
          <button
            type="button"
            data-testid="hover-card-show-submitted-items"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer bg-transparent border-none p-0 text-left"
            onClick={() => {
              setShowSubmitted(true);
            }}
          >
            <span className="shrink-0 flex items-center">
              <SymbolIcon name="add" size={14} />
            </span>
            <span className="truncate">Show submitted ({hiddenSubmittedCount})</span>
          </button>
        )}
        {visibleItems.map((item) => (
          <StatusHoverItemRow key={item.id} item={item} openUrlInPreview={openUrlInPreview} />
        ))}
        {hiddenOpenCount > 0 && (
          <button
            type="button"
            data-testid="hover-card-see-all-items"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground cursor-pointer bg-transparent border-none p-0 text-left"
            onClick={() => {
              setShowAllOpen(true);
            }}
          >
            <span className="shrink-0 flex items-center">
              <SymbolIcon name="add" size={14} />
            </span>
            <span className="truncate">Show more ({hiddenOpenCount})</span>
          </button>
        )}
      </div>
    </>
  );
}
function StatusHoverItemRow({ item: item, openUrlInPreview: openUrlInPreview }) {
  var { copied: copied, copy: copy } = useCopyToClipboard(),
    handleClick = (event) => {
      event.stopPropagation();
      copy(item.label);
    };
  handleClick = item.label ? (
    <Button
      variant="ghost"
      size="custom"
      className="h-4 w-4 rounded shrink-0"
      data-testid="hover-card-status-item-copy"
      tooltip={copied ? "Copied" : `Copy ${item.label}`}
      aria-label={copied ? "Copied" : `Copy ${item.label}`}
      onClick={handleClick}
    >
      <SymbolIcon name={copied ? "check" : "content_copy"} size={12} />
    </Button>
  ) : null;
  var featureManager = useFeatureManager(),
    browserPane = useBrowserPane(),
    critiquePreview = featureManager.get("critiquePreview") ?? false,
    isCorpPreviewUrl = useBuildBindings(),
    isCritiqueUrl = isCorpPreviewUrl?.critique?.isCritiqueUrl;
  isCorpPreviewUrl = isCorpPreviewUrl?.corpHost?.isCorpPreviewUrl;
  var {
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      openUrlInBrowserPane: openUrlInBrowserPane,
    } = React.useContext(BrowserPaneContext),
    openUrlInPreview2 =
      openUrlInPreview ?? (isBrowserPaneAvailable ? openUrlInBrowserPane : undefined);
  openUrlInPreview = usePrefValue("defaultLinkOpenTarget");
  var { resolveLinkOpenTarget: resolveLinkOpenTarget } = resolveLinkOpenPolicy({
    rawIsBrowserPaneAvailable: !!openUrlInPreview2,
    browserPane: browserPane,
    hostBrowserPane: featureManager.get("browserAuxPane"),
    critiquePreview: critiquePreview,
    isCritiqueUrl: isCritiqueUrl,
    isCorpPreviewUrl: isCorpPreviewUrl,
    rawDefaultLinkOpenTarget: openUrlInPreview,
    hasOpenUrlInBrowserPane: !!openUrlInPreview2,
  });
  openUrlInPreview = (
    <>
      <span className="shrink-0 flex items-center no-underline">
        <StatusItemIcon item={item} />
      </span>
      <span className="shrink-0 text-secondary-foreground group-hover/statusItem:text-foreground">
        {item.label}
      </span>
      <span
        className="min-w-0 truncate text-muted-foreground group-hover/statusItem:text-secondary-foreground"
        title={item.title}
      >
        {item.title}
      </span>
    </>
  );
  if (!item.url)
    return (
      <div className="group/statusItem flex items-center gap-1 text-sm min-w-0 w-full">
        <span
          aria-label={item.ariaLabel}
          data-testid="hover-card-status-item"
          data-item-id={item.id}
          className="flex items-center gap-1 min-w-0 flex-1"
        >
          {openUrlInPreview}
        </span>
        {handleClick}
      </div>
    );
  var url = item.url;
  return (
    <div className="group/statusItem flex items-center gap-1 text-sm min-w-0 w-full">
      <LinkWrapper
        href={url}
        as="span"
        openUrlInPreview={openUrlInPreview2}
        className="flex min-w-0 flex-1"
      >
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          data-testid="hover-card-status-item"
          data-item-id={item.id}
          className="flex items-center gap-1 min-w-0 flex-1 no-underline hover:underline cursor-pointer"
          onClick={(event) => {
            if (!event.defaultPrevented) {
              nextLinkOpenGeneration();
              if (
                openUrlInPreview2 &&
                resolveLinkOpenTarget(url, {
                  event: event,
                }) === "preview" &&
                openUrlInPreview2(url) !== false
              ) {
                event.preventDefault();
              }
            }
          }}
          onAuxClick={(event) => {
            if (!(event.defaultPrevented || event.button !== 1)) {
              nextLinkOpenGeneration();
            }
          }}
        >
          {openUrlInPreview}
        </a>
      </LinkWrapper>
      {handleClick}
    </div>
  );
}
function sortDecorators(decorators) {
  if (!decorators) return EMPTY_DECORATORS;
  decorators = Object.values(decorators).filter((item) => item != null);
  return decorators.length === 0
    ? EMPTY_DECORATORS
    : decorators.sort((left, right) => {
        var order = left.order ?? Number.POSITIVE_INFINITY,
          order2 = right.order ?? Number.POSITIVE_INFINITY;
        return order !== order2
          ? order - order2
          : left.id < right.id
            ? -1
            : left.id > right.id
              ? 1
              : 0;
      });
}
export function useDecorators() {
  var decorators = useFeatureManager().get("decorators");
  return React.useMemo(() => sortDecorators(decorators), [decorators]);
}
function SidebarDecoratorRowSlot({ useItems: useItems, cascadeId: cascadeId, rowBg: rowBg }) {
  useItems = useItems(cascadeId);
  return useItems.length ? <StatusIconStack items={useItems} rowBg={rowBg} /> : null;
}
function SidebarDecoratorHoverSection({
  useItems: useItems,
  cascadeId: cascadeId,
  openUrlInPreview: openUrlInPreview,
}) {
  useItems = useItems(cascadeId);
  return useItems.length ? (
    <StatusItemsHoverSection key={cascadeId} items={useItems} openUrlInPreview={openUrlInPreview} />
  ) : null;
}
function createSidebarDecorationEntry(id, useItems, sidebar) {
  return {
    id: id,
    RowSlot: (props) => <SidebarDecoratorRowSlot useItems={useItems} {...props} />,
    HoverCardSection: (props) => <SidebarDecoratorHoverSection useItems={useItems} {...props} />,
    displayOption: sidebar.displayOption,
  };
}
function extractSidebarDecorations(decorators) {
  return decorators.flatMap((item) => {
    var useDecorations = item.sidebar?.useDecorations ?? item.useDecorations;
    return useDecorations && item.sidebar
      ? [createSidebarDecorationEntry(item.id, useDecorations, item.sidebar)]
      : [];
  });
}
function extractChatPills(decorators) {
  return decorators.flatMap((item) =>
    item.chatPill
      ? [
          {
            ...item.chatPill,
            id: item.id,
            HoverCard: item.HoverCard,
          },
        ]
      : []
  );
}
function extractUrlArtifacts(decorators) {
  return decorators.flatMap((item) =>
    item.urlArtifact
      ? [
          {
            ...item.urlArtifact,
            id: item.id,
            hoverCard: item.HoverCard,
          },
        ]
      : []
  );
}
export function useSidebarDecorations() {
  var decorators = useDecorators();
  return React.useMemo(() => extractSidebarDecorations(decorators), [decorators]);
}
export function useChatPills() {
  var decorators = useDecorators();
  return React.useMemo(() => extractChatPills(decorators), [decorators]);
}
export function useUrlArtifacts() {
  var decorators = useDecorators();
  return React.useMemo(() => extractUrlArtifacts(decorators), [decorators]);
}
function linkifyNotificationText(text, openUri, openUrlInPreview, getBuganizerShortlinkUrl) {
  var urlRegex = getBuganizerShortlinkUrl ? BUGANIZER_OR_HTTPS_URL_REGEX : HTTPS_URL_LINKIFY_REGEX;
  return text
    .split(urlRegex)
    .filter(Boolean)
    .map((item, index) => {
      if (item.match(urlRegex)) {
        let href = item.startsWith("https://") ? item : getBuganizerShortlinkUrl(item.substring(2));
        return (
          <LinkWrapper
            key={index}
            href={href}
            as="span"
            openUrlInPreview={openUrlInPreview}
            onOpenInExternal={
              openUri
                ? () => {
                    openUri(href, undefined, {
                      useExternalBrowser: true,
                      target: "external",
                    });
                  }
                : undefined
            }
          >
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => {
                if (openUri && !event.defaultPrevented) {
                  event.preventDefault();
                  openUri(href, event);
                }
              }}
              className="text-link hover:underline"
            >
              {item}
            </a>
          </LinkWrapper>
        );
      }
      return item;
    });
}
function toNotificationToastViewModel(notification) {
  return {
    kind: "notification",
    id: `notification:${notification.tag}`,
    timeout: notification.autoDismissMs ?? 8e3,
    notification: notification,
  };
}
function toPermissionToastViewModel(request) {
  return {
    kind: "permission",
    id: `permission:${request.id}`,
    timeout: 0,
    request: request,
  };
}
function unwrapToastViewModel(viewModel) {
  return viewModel.kind === "notification" ? viewModel.notification : viewModel.request;
}
function NotificationToastViewport() {
  var selector = useSelector(selectNotifications),
    pendingPermissionRequests = usePendingPermissionRequests(),
    nuxToast = useNuxToast(),
    dispatch = useDispatch(),
    tokenizationService = useStoreState(useTokenizationService()),
    current = useToastManager2(),
    toastManagerRef = React.useRef(current);
  React.useLayoutEffect(() => {
    toastManagerRef.current = current;
  });
  var viewportRef = React.useRef(null),
    ref = React.useRef(0),
    ref2 = React.useRef(new WeakMap()),
    current2 = React.useMemo(
      () => [
        ...selector.map(toNotificationToastViewModel),
        ...pendingPermissionRequests.map(toPermissionToastViewModel),
      ],
      [selector, pendingPermissionRequests]
    ),
    viewModelsRef = React.useRef(current2),
    hasActiveToasts =
      current2.length > 0 || current.toasts.some((toast) => toast.transitionStatus !== "ending"),
    {
      releasePausedToast: releasePausedToast,
      clearNestedOverlayCount: clearNestedOverlayCount,
      isToastPaused: isToastPaused,
      handleToastNestedOverlayOpenChange: handleToastNestedOverlayOpenChange,
      viewportEventHandlers: viewportEventHandlers,
    } = useToastPauseController({
      viewportRef: viewportRef,
      toastManagerRef: toastManagerRef,
      viewModelsRef: viewModelsRef,
      hasActiveToasts: hasActiveToasts,
    }),
    close = React.useCallback(
      (toastId) => {
        clearNestedOverlayCount(toastId);
        toastManagerRef.current.close(toastId);
        releasePausedToast(toastId);
      },
      [clearNestedOverlayCount, releasePausedToast]
    );
  hasActiveToasts = React.useCallback((height) => {
    viewportRef.current?.style.setProperty("--nux-offset", height ? `${height + 8}px` : "0px");
  }, []);
  React.useEffect(() => {
    viewModelsRef.current = current2;
    var toastManager = toastManagerRef.current,
      getInstanceId = (viewModel) => {
        viewModel = unwrapToastViewModel(viewModel);
        var instanceId = ref2.current.get(viewModel);
        if (instanceId === undefined) {
          instanceId = ++ref.current;
          ref2.current.set(viewModel, instanceId);
        }
        return instanceId;
      };
    for (let viewModel of current2) {
      var title =
        viewModel.kind === "notification"
          ? (viewModel.notification.title ?? "Notification")
          : viewModel.request.title;
      let existingToast = toastManager.toasts.find((toast) => toast.id === viewModel.id);
      if (existingToast && existingToast.transitionStatus !== "ending") {
        if (
          existingToast.data &&
          unwrapToastViewModel(existingToast.data.viewModel) !== unwrapToastViewModel(viewModel)
        ) {
          title = {
            title: title,
            data: {
              viewModel: viewModel,
              instanceId: getInstanceId(viewModel),
            },
          };
          let timeout = isToastPaused(viewModel.id) ? 0 : viewModel.timeout;
          if (existingToast.timeout !== timeout) {
            title.timeout = timeout;
          }
          toastManager.update(viewModel.id, title);
        }
      } else {
        clearNestedOverlayCount(viewModel.id);
        releasePausedToast(viewModel.id);
        toastManager.add({
          id: viewModel.id,
          title: title,
          timeout: viewModel.timeout,
          onClose: () => {
            clearNestedOverlayCount(viewModel.id);
            releasePausedToast(viewModel.id);
            if (viewModel.kind === "notification") {
              dispatch(removeNotification(viewModel.notification.tag));
            }
          },
          data: {
            viewModel: viewModel,
            instanceId: getInstanceId(viewModel),
          },
        });
      }
    }
    for (let toast of toastManager.toasts) {
      if (!(current2.some((item) => item.id === toast.id) || toast.transitionStatus === "ending")) {
        clearNestedOverlayCount(toast.id);
        toastManager.close(toast.id);
        releasePausedToast(toast.id);
      }
    }
  }, [current2, dispatch, clearNestedOverlayCount, isToastPaused, releasePausedToast]);
  return (
    <ToastPortal>
      <ToastViewport
        ref={viewportRef}
        {...viewportEventHandlers}
        className={joinClassNames(
          "z-[7000]",
          "toast-viewport fixed bottom-3 right-3 left-3 sm:left-auto sm:w-full max-w-sm ml-auto pointer-events-none"
        )}
      >
        {current.toasts.map((toastItem) => (
          <ToastItem
            key={toastItem.id}
            toastItem={toastItem}
            tokenizationService={tokenizationService}
            close={close}
            onNestedOverlayOpenChange={handleToastNestedOverlayOpenChange}
          />
        ))}
      </ToastViewport>
      {nuxToast && (
        <NuxToastBanner
          nuxToast={nuxToast}
          tokenizationService={tokenizationService}
          onHeightChange={hasActiveToasts}
        />
      )}
    </ToastPortal>
  );
}
export function useDebouncedValue(value, delayMs = 300) {
  var [debouncedValue, setDebouncedValue] = React.useState(value);
  React.useEffect(() => {
    var timeoutId = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [value, delayMs]);
  return debouncedValue;
}
function mapCodeSearchResultToItem(searchResult) {
  var path = (Object.values(searchResult.workspaceUrisToRelativePaths)[0] ?? "")
    .split("/")
    .slice(0, -1)
    .join("/");
  {
    var text = searchResult.snippet;
    var end = text.length - text.replace(/^\s+/, "").length;
    text = text.trim();
    let start = searchResult.matchStartCol - end;
    end = searchResult.matchEndCol - end;
    if (end <= start || start < 0 || start >= text.length)
      text = {
        text: text,
      };
    else {
      end = Math.min(end, text.length);
      if (start > 48) {
        let sliceStart = start - 24;
        text = "\u2026" + text.slice(sliceStart);
        start = start - sliceStart + 1;
        end = end - sliceStart + 1;
      }
      text = {
        text: text,
        match: {
          start: start,
          end: end,
        },
      };
    }
  }
  var { text: description, match: match } = text;
  return {
    id: `${searchResult.absoluteUri}#L${searchResult.lineNumber}`,
    label: basename2(parseUri2(searchResult.absoluteUri)),
    subtitle: path ? <TruncatedPath path={path} /> : undefined,
    description: description,
    descriptionOrientation: "vertical",
    icon: <FileThemeIcon uri={searchResult.absoluteUri} size={20} isDirectory={null} />,
    descriptionMatch: match ? [match] : undefined,
  };
}
function useCodeSearch(searchQuery) {
  var codeSearchFeature = useFeatureManager().get("codeSearchFeature"),
    searchWorkspaceUris = useSearchWorkspaceUris(),
    [results2, setResults2] = React.useState([]),
    [isSearching, setIsSearching] = React.useState(false),
    [resultsQuery, setResultsQuery] = React.useState(""),
    trimmedQuery = searchQuery.trim(),
    query = useDebouncedValue(trimmedQuery);
  React.useEffect(() => {
    if (!codeSearchFeature || !trimmedQuery) {
      setResults2([]);
      setResultsQuery(trimmedQuery);
      setIsSearching(false);
    } else if (trimmedQuery === query) {
      var isActive = true;
      setIsSearching(true);
      codeSearchFeature
        .searchCode({
          query: query,
          workspaceUri: searchWorkspaceUris()[0],
          rawQuery: true,
        })
        .then((result) => {
          if (isActive) {
            setResults2(result);
            setResultsQuery(query);
          }
        })
        .catch(() => {
          if (isActive) {
            setResults2([]);
            setResultsQuery(query);
          }
        })
        .finally(() => {
          if (isActive) {
            setIsSearching(false);
          }
        });
      return () => {
        isActive = false;
      };
    }
  }, [codeSearchFeature, searchWorkspaceUris, trimmedQuery, query]);
  return trimmedQuery
    ? {
        results: results2,
        isLoading: isSearching || resultsQuery !== trimmedQuery,
        resultsQuery: resultsQuery,
      }
    : {
        results: results,
        isLoading: false,
        resultsQuery: "",
      };
}
function matchesConversationSearchQuery({
  query: query,
  title: title,
  cascadeId: cascadeId,
  projectId: projectId,
  projectName: projectName,
  workspaceNames: workspaceNames,
}) {
  if (!query) return true;
  var normalizedQuery = query.toLowerCase();
  return (
    title.toLowerCase().includes(normalizedQuery) ||
    cascadeId.toLowerCase().includes(normalizedQuery) ||
    projectId.toLowerCase().includes(normalizedQuery) ||
    (!!projectName && projectName.toLowerCase().includes(normalizedQuery)) ||
    (!!workspaceNames &&
      workspaceNames.some((item) => item.toLowerCase().includes(normalizedQuery)))
  );
}
function getRelativeWorkspacePath(workspaceFolderAbsoluteUri, currentWorkspaceUri) {
  var folderUri = workspaceFolderAbsoluteUri ? parseUri2(workspaceFolderAbsoluteUri) : undefined,
    currentUri = currentWorkspaceUri ? parseUri2(currentWorkspaceUri) : undefined;
  if (!currentUri || dirname(currentUri).path === "/") return folderUri?.path ?? "";
  if (!folderUri) return "";
  if (workspaceFolderAbsoluteUri === currentWorkspaceUri) return basename2(folderUri);
  if (folderUri.path.startsWith(currentUri?.path ?? ""))
    return folderUri.path.substring(currentUri.path.length + 1);
  workspaceFolderAbsoluteUri = folderUri.path;
  currentUri = currentUri.path;
  for (
    currentWorkspaceUri = 0;
    currentWorkspaceUri < workspaceFolderAbsoluteUri.length &&
    currentWorkspaceUri < currentUri.length &&
    workspaceFolderAbsoluteUri[currentWorkspaceUri] === currentUri[currentWorkspaceUri];
  )
    currentWorkspaceUri++;
  for (; currentWorkspaceUri > 0 && workspaceFolderAbsoluteUri[currentWorkspaceUri - 1] !== "/";)
    currentWorkspaceUri--;
  currentUri = currentWorkspaceUri;
  return currentUri > 0
    ? ((folderUri = folderUri.path.substring(currentUri)),
      folderUri.startsWith("/") ? folderUri.substring(1) : folderUri)
    : folderUri.path;
}
function sortCascadeIdsByLastModified(summaries, cascadeIds) {
  return cascadeIds.sort((cascadeIdA, cascadeIdB) =>
    (summaries?.summaries[cascadeIdA]?.lastModifiedTime?.seconds || 0) >
    (summaries?.summaries[cascadeIdB]?.lastModifiedTime?.seconds || 0)
      ? -1
      : 1
  );
}
export function ProjectGlyphIcon({ conversationId: conversationId }) {
  conversationId = useConversationLocation(conversationId) === "remote" ? "cloud" : "folder";
  return React.createElement(SymbolIcon, {
    name: conversationId,
    size: 14,
    className: "shrink-0",
    ["data-project-glyph"]: conversationId,
  });
}
function resolveConversationSubtitleParts({
  worktree: worktree,
  project: project,
  standaloneWorkspace: standaloneWorkspace,
  isStandalone = false,
  isPinned = false,
  context = DEFAULT_SUBTITLE_CONTEXT,
}) {
  if (context.setting !== "off") {
    if (isStandalone)
      return standaloneWorkspace ? buildSubtitleParts(standaloneWorkspace) : undefined;
    worktree = isStandaloneLabel(worktree) ? undefined : worktree;
    project = isStandaloneLabel(project) ? undefined : project;
    if (isPinned) return buildSubtitleParts(project, worktree);
    switch (context.groupBy) {
      case "project":
      case "repo":
        return buildSubtitleParts(undefined, worktree);
      default:
        return buildSubtitleParts(project, worktree);
    }
  }
}
function isStandaloneLabel(label) {
  return !!label && label.toLowerCase() === "standalone";
}
function buildSubtitleParts(project, worktree) {
  var parts = {};
  if (project) {
    parts.project = project;
  }
  if (worktree) {
    parts.worktree = worktree;
  }
  return parts.project || parts.worktree ? parts : undefined;
}
function serializeProjectsSubtitleOption(option) {
  return option ?? "on";
}
function parseLegacyProjectsSubtitleOption(value) {
  return value === "off" || value === "none" ? "off" : "on";
}
export function useProjectsSubtitleOption() {
  var defaultWorktreeSubtitle =
      useFeatureManager().get("projectsCustomizations")?.defaultWorktreeSubtitle ?? false,
    isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
    defaultOption = isSidebarRedesignEnabled ? "off" : "on",
    [subtitleOption, setSubtitleOption] = usePersistentState(
      isSidebarRedesignEnabled
        ? "projectsSubtitleOptionV3"
        : defaultWorktreeSubtitle
          ? "projectsSubtitleOptionV2"
          : "projectsSubtitleOption",
      serializeProjectsSubtitleOption,
      isSidebarRedesignEnabled
        ? parseStrictProjectsSubtitleOption
        : parseLegacyProjectsSubtitleOption,
      defaultOption
    );
  return [subtitleOption ?? defaultOption, setSubtitleOption];
}
function parseStrictProjectsSubtitleOption(value) {
  return value === "on" ? "on" : "off";
}
export function useIsConversationRunning(cascadeId) {
  var selector = useSelector((state) => selectActiveOrParentCascadeId(state) === cascadeId),
    isCascadeRunning = !useIsCascadeFullyIdle(selector ? undefined : cascadeId),
    optimisticTrajectorySelector = useOptimisticTrajectorySelector(
      selector ? cascadeId : undefined,
      {
        selector: selector7,
      }
    ),
    hasRunningSubagents = useHasRunningSubagents(selector ? cascadeId : undefined),
    isConversationStarting = useIsConversationStarting(cascadeId);
  return (
    (selector ? optimisticTrajectorySelector || hasRunningSubagents : isCascadeRunning) ||
    isConversationStarting
  );
}
export function useIsConversationUnread(cascadeId, b) {
  var selector = useSelector((state) => state.conversation.localLastViewedTimes[cascadeId]);
  return useIsCascadeUnread(cascadeId, b, selector);
}
export function useIsCoordinatorConversation(cascadeId) {
  return useSelector(
    (state) =>
      !!(state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
        cascadeId
      ]?.annotations?.coordinator
  );
}
function useIsConversationArchived(cascadeId, archived = false, archivedOverride) {
  return useSelector((state) => {
    var summary = state.trajectorySummaries?.summaries[cascadeId];
    return summary
      ? !!summary.annotations?.archived
      : archivedOverride !== undefined
        ? archivedOverride
        : (state = getTrajectorySummary(state, cascadeId))
          ? !!state.annotations?.archived
          : archived;
  });
}
function trimLeadingSnippetFragment(snippet, matches) {
  if (!snippet)
    return {
      snippet: "",
      matches: matches,
    };
  matches = matches
    ? matches.map((item) => ({
        ...item,
      }))
    : undefined;
  if (snippet.startsWith("...") && matches && matches.length > 0) {
    var firstMatchStart = matches[0].start;
    let spaceIndex = snippet.indexOf(" ", 3);
    if (spaceIndex !== -1 && spaceIndex < firstMatchStart && spaceIndex < 30) {
      firstMatchStart = spaceIndex + 1;
      snippet = "... " + snippet.slice(firstMatchStart);
      let offsetDelta = firstMatchStart - 4;
      matches = matches.map((item) => ({
        start: item.start - offsetDelta,
        end: item.end - offsetDelta,
      }));
    }
  }
  return {
    snippet: snippet,
    matches: matches,
  };
}
function toConversationPaletteItem(conversation, rowContext) {
  var snippetMatches = toMatchRanges2(conversation.snippetMatchRanges),
    { snippet: snippet, matches: matches } = trimLeadingSnippetFragment(
      conversation.snippet,
      snippetMatches
    );
  if (
    (snippetMatches = snippet
      .trim()
      .replace(/^\.\.\.|\.\.\.$/g, "")
      .trim()) &&
    conversation.title.trim().toLowerCase().includes(snippetMatches)
  ) {
    snippet = "";
    matches = undefined;
  }
  return {
    type: "basic",
    item: {
      id: conversation.cascadeId,
      label: conversation.title || "Untitled Conversation",
      labelMatch: conversation.title ? toMatchRanges2(conversation.titleMatchRanges) : undefined,
      description: snippet,
      descriptionMatch: matches,
      icon: icon2,
      subtitle: <ConversationPaletteSubtitle cascadeId={conversation.cascadeId} />,
      rightSide: (
        <ConversationPaletteActions
          cascadeId={conversation.cascadeId}
          archived={conversation.archived}
          rowContext={rowContext}
        />
      ),
      group: 0,
    },
  };
}
function useConversationSearch(enabled, query, options) {
  var { searchConversations: searchConversations } = useAgentServiceContext(),
    recordError = useRecordError(),
    { logEvent: logEvent } = useLogEvent(),
    [searchResultsFromLS, setSearchResultsFromLS] = React.useState([]),
    [isSearchingFromLS, setIsSearchingFromLS] = React.useState(false),
    [indexStale, setIndexStale] = React.useState(false),
    [diskFull, setDiskFull] = React.useState(false),
    [searchFailed, setSearchFailed] = React.useState(false),
    [hasResponseFromLS, setHasResponseFromLS] = React.useState(false),
    [searchLatencyMs, setSearchLatencyMs] = React.useState(-1),
    [completedRequestKey, setCompletedRequestKey] = React.useState(""),
    ref = React.useRef(null),
    archivedOnly = !!options?.archivedOnly,
    limit = options?.limit ?? 50,
    requestKey = `${Number(archivedOnly)}:${limit}:${query}`;
  React.useEffect(() => {
    if (enabled && query.trim()) {
      var isActive = true,
        abortController = new AbortController(),
        loadingTimerId = setTimeout(() => {
          setIsSearchingFromLS(true);
        }, 200),
        startTimeMs = performance.now();
      (async () => {
        try {
          let response = await searchConversations({
            query: query,
            limit: limit,
            ...(archivedOnly
              ? {
                  filters: {
                    archivedOnly: true,
                  },
                }
              : {}),
            signal: abortController.signal,
          });
          if (isActive) {
            setSearchResultsFromLS(response.results);
            setCompletedRequestKey(requestKey);
            setIndexStale(response.indexStale);
            setDiskFull(response.diskFull);
            setSearchFailed(false);
            setHasResponseFromLS(true);
            setSearchLatencyMs(Math.round(performance.now() - startTimeMs));
            if (response.indexStale) {
              if (ref.current === null) {
                ref.current = performance.now();
              }
            } else {
              if (ref.current !== null) {
                logEvent(analyticsEvents.CONVERSATION_SEARCH_INDEX_READY, {
                  extra: {
                    wait_ms: String(Math.round(performance.now() - ref.current)),
                  },
                });
                ref.current = null;
              }
            }
          }
        } catch (error) {
          undefined;
          if (isActive) {
            recordError(uiErrorIds.CONVERSATION_SEARCH_FAILED, error);
            setSearchResultsFromLS([]);
            setCompletedRequestKey(requestKey);
            setIndexStale(false);
            setDiskFull(false);
            setSearchFailed(true);
            setHasResponseFromLS(true);
            setSearchLatencyMs(Math.round(performance.now() - startTimeMs));
          }
        } finally {
          clearTimeout(loadingTimerId);
          if (isActive) {
            setIsSearchingFromLS(false);
          }
        }
      })();
      return () => {
        isActive = false;
        abortController.abort();
        clearTimeout(loadingTimerId);
        setIsSearchingFromLS(false);
      };
    }
    setSearchResultsFromLS([]);
    setIsSearchingFromLS(false);
    setIndexStale(false);
    setDiskFull(false);
    setSearchFailed(false);
    setHasResponseFromLS(false);
    setSearchLatencyMs(-1);
    setCompletedRequestKey("");
    ref.current = null;
  }, [enabled, query, archivedOnly, limit, requestKey, searchConversations, recordError, logEvent]);
  return {
    searchResultsFromLS: searchResultsFromLS,
    isSearchingFromLS: isSearchingFromLS,
    indexStale: indexStale,
    diskFull: diskFull,
    searchFailed: searchFailed,
    hasResponseFromLS: hasResponseFromLS,
    searchLatencyMs: searchLatencyMs,
    isPending: enabled && !!query.trim() && completedRequestKey !== requestKey,
  };
}
function matchesConversationFilters(
  summary,
  cascadeId,
  filterBy,
  selector,
  activeCascadeId,
  isSearching,
  archived,
  archivedAtOpen
) {
  archived = archivedAtOpen ?? (summary ? !!summary.annotations?.archived : !!archived);
  archivedAtOpen = classifySidecarTrajectory(summary).isAutomation;
  var hasScheduledFilter = filterBy.includes("scheduled");
  return !(
    (filterBy.includes("unread") &&
      !shouldShowCascadeUnread(
        {
          summaries: summary
            ? {
                [cascadeId]: summary,
              }
            : {},
        },
        cascadeId,
        cascadeId === activeCascadeId,
        selector?.[cascadeId],
        true
      )) ||
    (hasScheduledFilter && !archivedAtOpen) ||
    (filterBy.includes("archived") && !archived) ||
    (!isSearching && !hasScheduledFilter && !filterBy.includes("archived") && archived) ||
    (!isSearching && filterBy.length === 0 && archivedAtOpen)
  );
}
function sortConversationIdsBySortOption(summaries, cascadeIds, sortBy) {
  return sortBy === "last_user_prompt"
    ? [...cascadeIds].sort((cascadeIdA, cascadeIdB) => {
        cascadeIdA = summaries?.summaries[cascadeIdA];
        cascadeIdB = summaries?.summaries[cascadeIdB];
        var timeDiff =
          (getLastUserInputTimeMs(cascadeIdB) ?? 0) - (getLastUserInputTimeMs(cascadeIdA) ?? 0);
        return timeDiff !== 0
          ? timeDiff
          : (getSummaryLastModifiedMs(cascadeIdB) ?? 0) -
              (getSummaryLastModifiedMs(cascadeIdA) ?? 0);
      })
    : sortCascadeIdsByLastModified(summaries, [...cascadeIds]);
}
function buildConversationPaletteGroup(
  summaries,
  currentWorkspaceUri,
  activeCascadeId,
  cascadeIds,
  isSearching,
  filterBy = [],
  selector,
  rowContext
) {
  var items = [];
  for (let id of cascadeIds) {
    if (!isSearching && activeCascadeId && id === activeCascadeId) continue;
    cascadeIds = summaries?.summaries[id];
    if (!cascadeIds) continue;
    if (
      !matchesConversationFilters(
        cascadeIds,
        id,
        filterBy,
        selector,
        activeCascadeId,
        isSearching,
        undefined,
        rowContext?.archivedAtOpen.get(id)
      )
    )
      continue;
    let label = getTrajectoryTitle(cascadeIds) || "Untitled Conversation";
    items.push({
      type: "basic",
      item: {
        id: id,
        label: label,
        searchText: getRelativeWorkspacePath(
          cascadeIds.workspaces[0]?.workspaceFolderAbsoluteUri,
          currentWorkspaceUri
        ),
        icon: icon2,
        subtitle: <ConversationPaletteSubtitle cascadeId={id} />,
        rightSide: <ConversationPaletteActions cascadeId={id} rowContext={rowContext} />,
      },
    });
  }
  return [
    {
      id: "conversations",
      preScored: !isSearching,
      items: items,
    },
  ];
}
function useRecentConversationPaletteItems(enabled = true) {
  var { summaries: summaries, currentWorkspaceUri: currentWorkspaceUri } =
      useVisibleConversationSummaries(),
    activeCascadeId = useActiveCascadeId();
  return React.useMemo(
    () =>
      enabled
        ? buildConversationPaletteGroup(
            summaries,
            currentWorkspaceUri,
            activeCascadeId,
            sortCascadeIdsByLastModified(summaries, Object.keys(summaries?.summaries ?? {})),
            false
          )[0].items
        : [],
    [enabled, summaries, currentWorkspaceUri, activeCascadeId]
  );
}
function useConversationPaletteRowContext(listKey, inputRef, onDeleted) {
  var [archiveState, setArchiveState] = React.useState({
    listKey: listKey,
    archivedAtOpen: archivedAtOpen,
  });
  if (archiveState.listKey !== listKey) {
    setArchiveState({
      listKey: listKey,
      archivedAtOpen: archivedAtOpen,
    });
  }
  var onArchiveToggled = React.useCallback((cascadeId, wasArchived) => {
      setArchiveState((prev) =>
        prev.archivedAtOpen.has(cascadeId)
          ? prev
          : {
              ...prev,
              archivedAtOpen: new Map(prev.archivedAtOpen).set(cascadeId, wasArchived),
            }
      );
    }, []),
    archivedAtOpen2 =
      archiveState.listKey === listKey ? archiveState.archivedAtOpen : archivedAtOpen;
  return React.useMemo(
    () => ({
      archivedAtOpen: archivedAtOpen2,
      onArchiveToggled: onArchiveToggled,
      onDeleted: onDeleted,
      inputRef: inputRef,
    }),
    [archivedAtOpen2, onArchiveToggled, onDeleted, inputRef]
  );
}
function buildDefaultUnifiedSearchSections(
  categories,
  recentConversationPaletteItems,
  commandItems
) {
  var buildSection = (id, items, id2) =>
    items.length === 0
      ? []
      : [
          {
            id: id,
            barrier: {
              type: "label",
              label: id,
            },
            preScored: true,
            items: [
              ...items.slice(0, 5),
              {
                type: "basic",
                item: {
                  id: id2,
                  label: "See all",
                  muted: true,
                },
              },
            ],
          },
        ];
  return [
    ...categories.map((item) => ({
      ...item,
      preScored: true,
    })),
    ...buildSection(
      "Recent Conversations",
      recentConversationPaletteItems,
      "see-all-conversations"
    ),
    ...buildSection("Commands", commandItems, "see-all-commands"),
  ];
}
function rankUnifiedSearchSections(sections, query) {
  var isCodeQuery = isCodeLikeQuery(query),
    sectionOrder = isCodeQuery
      ? ["Code Search", "Conversations", "Commands"]
      : ["Conversations", "Commands", "Code Search"];
  return sections
    .map(([label2, rows]) => {
      var score;
      if ((score = rows[0])) {
        var { label: label, description = "" } = score.item;
        score =
          label2 === "Code Search"
            ? matchesWordQuery(`${label} ${description}`, query)
              ? isCodeQuery
                ? 2
                : 1
              : 0
            : matchesWordQuery(label, query)
              ? 2
              : matchesWordQuery(description, query)
                ? 1
                : 0;
      } else score = -1;
      return {
        label: label2,
        rows: rows,
        score: score,
      };
    })
    .sort(
      (sectionA, sectionB) =>
        sectionB.score - sectionA.score ||
        sectionOrder.indexOf(sectionA.label) - sectionOrder.indexOf(sectionB.label)
    )
    .map(({ label: label, rows: rows }) => ({
      id: label,
      barrier: {
        type: "label",
        label: label,
      },
      preScored: true,
      items: rows.map(({ item: item }) => ({
        type: "basic",
        item: item,
      })),
    }));
}
function useUnifiedSearchPalette(query, categories, enabled, onOpenCategory, onClose, openedAt) {
  var onConversationSwitch = useOnConversationSwitch(),
    openConversation = useOpenConversation(),
    switchToConversation = React.useCallback(
      (cascadeId) => {
        onConversationSwitch(cascadeId);
        openConversation(cascadeId);
      },
      [onConversationSwitch, openConversation]
    ),
    openAuxTab = useOpenAuxTab(),
    { logEvent: logEvent } = useLogEvent(),
    conversationPaletteRowContext = useConversationPaletteRowContext(`${enabled}|${query}`),
    conversationSearch = useConversationSearch(enabled, query),
    recentConversationPaletteItems = useRecentConversationPaletteItems(enabled),
    commandPaletteSections = useCommandPaletteSections(
      enabled ? fastPickModes.Commands.prefix : EMPTY_COMMAND_PREFIXES,
      query
    ),
    select = enabled && query.length >= 3 ? query : "",
    codeSearch = useCodeSearch(select),
    isPending =
      conversationSearch.isPending || commandPaletteSections.isLoading || codeSearch.isLoading,
    close = React.useMemo(
      () => ({
        query: query,
        conversations: conversationSearch.isPending
          ? EMPTY_CONVERSATION_RESULTS
          : conversationSearch.searchResultsFromLS,
        commands: commandPaletteSections.sections,
        code: codeSearch.isLoading ? EMPTY_CODE_RESULTS : codeSearch.results,
      }),
      [
        query,
        conversationSearch.isPending,
        conversationSearch.searchResultsFromLS,
        commandPaletteSections.sections,
        codeSearch.isLoading,
        codeSearch.results,
      ]
    );
  select = !!select && !codeSearch.isLoading;
  select = !commandPaletteSections.isLoading && (!conversationSearch.isPending || select);
  var [settledResults, setSettledResults] = React.useState(close);
  if (select && settledResults !== close) {
    setSettledResults(close);
  }
  var displayedResults = select ? close : settledResults,
    useRecentFallback =
      displayedResults.conversations.length === 0 &&
      !conversationSearch.isPending &&
      (conversationSearch.indexStale || conversationSearch.searchFailed),
    conversationRows = React.useMemo(
      () =>
        useRecentFallback
          ? recentConversationPaletteItems
              .filter(({ item: item }) => matchesWordQuery(item.label, displayedResults.query))
              .map(({ item: item }) => ({
                item: item,
                onSelect: () => {
                  switchToConversation(item.id);
                },
              }))
          : displayedResults.conversations.map((conversation) => ({
              item: toConversationPaletteItem(conversation, conversationPaletteRowContext).item,
              onSelect: () => {
                switchToConversation(conversation.cascadeId);
              },
            })),
      [
        useRecentFallback,
        recentConversationPaletteItems,
        displayedResults.conversations,
        displayedResults.query,
        conversationPaletteRowContext,
        switchToConversation,
      ]
    ),
    commandRows = React.useMemo(
      () =>
        displayedResults.commands
          .flatMap((command) => command.items)
          .filter((item) => !FAST_PICK_COMMAND_IDS.has(item.id))
          .map((item) => ({
            item: mapCommandToFastPickItem(item),
            onSelect: () => void item.onSelect(),
          })),
      [displayedResults.commands]
    ),
    codeSearchRows = React.useMemo(
      () =>
        displayedResults.code.map((item2) => {
          var item = mapCodeSearchResultToItem(item2);
          return {
            item: item,
            onSelect: () => {
              openAuxTab({
                type: "fileView",
                fileView: {
                  fileUri: item.id,
                },
              });
            },
          };
        }),
      [displayedResults.code, openAuxTab]
    ),
    groups = React.useMemo(
      () =>
        enabled
          ? displayedResults.query
            ? rankUnifiedSearchSections(
                [
                  ["Conversations", conversationRows],
                  ["Commands", commandRows],
                  ["Code Search", codeSearchRows],
                ],
                displayedResults.query
              )
            : buildDefaultUnifiedSearchSections(
                categories,
                recentConversationPaletteItems,
                commandRows.map(({ item: item }) => ({
                  type: "basic",
                  item: item,
                }))
              )
          : categories,
      [
        enabled,
        categories,
        recentConversationPaletteItems,
        conversationRows,
        commandRows,
        codeSearchRows,
        displayedResults.query,
      ]
    ),
    logSearchOutcome = React.useCallback(
      (selectedItemId) => {
        if (query) {
          var extra = {
              section_order: groups.map((item) => item.id).join(","),
              code_like: String(isCodeLikeQuery(query)),
              query_length: String(query.length),
              conversation_count: String(conversationRows.length),
              command_count: String(commandRows.length),
              code_count: String(codeSearchRows.length),
              dwell_ms: String(Math.round(performance.now() - openedAt)),
            },
            index = groups.findIndex((item) =>
              item.items.some(({ item: item }) => item.id === selectedItemId)
            );
          if (index >= 0) {
            let section = groups[index];
            extra.section = section.id;
            extra.section_position = String(index);
            extra.row_rank = String(
              section.items.findIndex(({ item: item }) => item.id === selectedItemId)
            );
          }
          logEvent(
            selectedItemId
              ? analyticsEvents.UNIFIED_SEARCH_SELECT
              : analyticsEvents.UNIFIED_SEARCH_ABANDON,
            {
              extra: extra,
            }
          );
        }
      },
      [query, groups, conversationRows, commandRows, codeSearchRows, logEvent, openedAt]
    );
  close = React.useCallback(() => {
    logSearchOutcome();
    onClose();
  }, [logSearchOutcome, onClose]);
  select = React.useCallback(
    (itemId) => {
      var categoryMode = fastPickModes[FAST_PICK_SEE_ALL_MODES[itemId] ?? itemId];
      if (categoryMode) onOpenCategory(categoryMode);
      else if (
        (categoryMode =
          [...conversationRows, ...commandRows, ...codeSearchRows].find(
            ({ item: item }) => item.id === itemId
          )?.onSelect ??
          (recentConversationPaletteItems.some(({ item: item }) => item.id === itemId)
            ? () => {
                switchToConversation(itemId);
              }
            : undefined))
      ) {
        logSearchOutcome(itemId);
        categoryMode();
        onClose();
      }
    },
    [
      logSearchOutcome,
      conversationRows,
      commandRows,
      codeSearchRows,
      recentConversationPaletteItems,
      switchToConversation,
      onOpenCategory,
      onClose,
    ]
  );
  return {
    groups: groups,
    isLoading: isPending,
    diskFull: !!displayedResults.query && conversationSearch.diskFull,
    select: select,
    close: close,
  };
}
function getFastPickModeConfig(title) {
  return FAST_PICK_MODE_CONFIGS.find((item) => item.id === title);
}
function DefaultProjectInitializer() {
  var dispatch = useDispatch(),
    magicWorkspaceEnabled =
      useFeatureManager().get("projectsCustomizations")?.magicWorkspaceEnabled ?? false,
    urlProjectId = useUrlProjectId(),
    setProjectSearchParam = useSetProjectSearchParam(),
    [newConversationDefault] = useNewConversationDefault(),
    ref = React.useRef(false);
  React.useEffect(() => {
    if (magicWorkspaceEnabled && !ref.current) {
      ref.current = true;
      if (urlProjectId) {
        if (urlProjectId === "outside-of-project") dispatch(setMagicWorkspaceSelected(false));
        else dispatch(setLastSelectedProject(urlProjectId));
      } else
        switch (newConversationDefault) {
          case "newWorkspace":
            dispatch(setMagicWorkspaceSelected(true));
            break;
          case "noProject":
            dispatch(setMagicWorkspaceSelected(false));
            setProjectSearchParam("outside-of-project");
            break;
          case "lastWorkspace":
            dispatch(setMagicWorkspaceSelected(false));
        }
    }
  }, [
    magicWorkspaceEnabled,
    urlProjectId,
    setProjectSearchParam,
    newConversationDefault,
    dispatch,
  ]);
  return null;
}
export function useIdeEventProxyAndClipboard() {
  var featureManager = useFeatureManager(),
    proxyEventsToIDE = featureManager.get("proxyEventsToIDE") ?? false,
    handleNativeClipboard = featureManager.get("handleNativeClipboardBehavior") ?? false,
    extensionBridgeClient = useExtensionBridgeClient(),
    commandsService = useCommandsService();
  React.useEffect(() => {
    if (handleNativeClipboard && isElectronPlatform() && commandsService) {
      var disposables = [
        {
          metadata: {
            id: "copy",
            label: "Copy",
          },
          execute() {
            document.execCommand("copy");
          },
        },
        {
          metadata: {
            id: "cut",
            label: "Cut",
          },
          execute() {
            document.execCommand("cut");
          },
        },
        {
          metadata: {
            id: "paste",
            label: "Paste",
          },
          execute() {
            document.execCommand("paste");
          },
        },
      ].map(({ metadata: metadata, execute: execute }) =>
        commandsService.registerHandler(metadata, execute, {
          allowDuringBlockingModal: true,
        })
      );
      return () => {
        for (let disposable of disposables) disposable.dispose();
      };
    }
  }, [handleNativeClipboard, commandsService]);
  React.useEffect(() => {
    if (proxyEventsToIDE) {
      var serializeKeyboardEvent = (type, event) => ({
          type: type,
          data: {
            key: event.key,
            keyCode: event.keyCode,
            code: event.code,
            shiftKey: event.shiftKey,
            altKey: event.altKey,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
            repeat: event.repeat,
          },
        }),
        handleKeyDown = (event) => {
          if (handleNativeClipboard && isElectronPlatform()) {
            if (isCopyShortcut(event)) {
              document.execCommand("copy");
              event.preventDefault();
              return;
            }
            if (isCutShortcut(event)) {
              document.execCommand("cut");
              event.preventDefault();
              return;
            }
            if (isPasteShortcut(event)) {
              var shouldPreventDefault = false;
              try {
                shouldPreventDefault = document.execCommand("paste");
              } catch {
                shouldPreventDefault = false;
              }
              if (shouldPreventDefault) {
                event.preventDefault();
              }
              return;
            }
          }
          if (!(
            isCopyShortcut(event) ||
            isCutShortcut(event) ||
            isPasteShortcut(event) ||
            event.defaultPrevented
          )) {
            if (
              !(shouldPreventDefault =
                isPrimaryModifierPressed(event) && [90, 89].includes(event.keyCode))
            ) {
              shouldPreventDefault = isPrimaryModifierPressed(event) && event.keyCode === 80;
            }
            shouldPreventDefault ||= isPrimaryModifierPressed(event) && event.keyCode === 70;
            shouldPreventDefault ||= isPrimaryModifierPressed(event) && event.keyCode === 83;
            shouldPreventDefault ||= isPrimaryModifierPressed(event) && event.keyCode === 87;
            shouldPreventDefault ||= isPrimaryModifierPressed(event) && event.keyCode === 78;
            if (shouldPreventDefault || event.keyCode === 112 || event.keyCode === 116) {
              event.preventDefault();
            }
            extensionBridgeClient?.onKeyboardEvent(serializeKeyboardEvent("keydown", event));
          }
        },
        handleKeyUp = (event) => {
          extensionBridgeClient?.onKeyboardEvent(serializeKeyboardEvent("keyup", event));
        },
        handleLinkClick = (event) => {
          if (event.view?.document) {
            var anchor = findAnchorInComposedPath(event);
            if (anchor) {
              var baseElement = event.view.document.querySelector("base"),
                { hash: hash, href: href } =
                  anchor instanceof HTMLAnchorElement
                    ? {
                        href: anchor.href,
                        hash: anchor.hash,
                      }
                    : {
                        href: anchor.href.baseVal,
                        hash: "",
                      };
              try {
                if (new URL(href, window.location.href).origin === window.location.origin) return;
              } catch (error) {
                return;
              }
              anchor = anchor.getAttribute("href");
              if (!(
                anchor === "#" ||
                (hash && (anchor === hash || (baseElement && href === baseElement.href + hash)))
              )) {
                extensionBridgeClient?.openUrl({
                  url: href,
                });
                event.preventDefault();
              }
            }
          }
        },
        handleAuxClick = (event) => {
          if (event.button === 1) {
            handleLinkClick(event);
          }
        },
        handleMouseButton = (event) => {
          if (event.button === 3 || event.button === 4) {
            event.preventDefault();
            extensionBridgeClient?.onMouseEvent({
              type: event.type,
              data: {
                button: event.button,
                buttons: event.buttons,
                clientX: event.clientX,
                clientY: event.clientY,
                shiftKey: event.shiftKey,
                altKey: event.altKey,
                ctrlKey: event.ctrlKey,
                metaKey: event.metaKey,
              },
            });
          }
        },
        handleContextMenu = (event) => {
          if (handleNativeClipboard && isElectronPlatform() && !event.defaultPrevented) {
            event.preventDefault();
            extensionBridgeClient?.onMouseEvent({
              type: "contextmenu",
              data: {
                button: event.button,
                buttons: event.buttons,
                clientX: event.clientX,
                clientY: event.clientY,
                shiftKey: event.shiftKey,
                altKey: event.altKey,
                ctrlKey: event.ctrlKey,
                metaKey: event.metaKey,
              },
            });
          }
        };
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("keyup", handleKeyUp);
      window.addEventListener("mousedown", handleMouseButton);
      window.addEventListener("mouseup", handleMouseButton);
      window.addEventListener("contextmenu", handleContextMenu);
      window.addEventListener("click", handleLinkClick, {
        capture: true,
      });
      window.addEventListener("auxclick", handleAuxClick, {
        capture: true,
      });
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("keyup", handleKeyUp);
        window.removeEventListener("mousedown", handleMouseButton);
        window.removeEventListener("mouseup", handleMouseButton);
        window.removeEventListener("contextmenu", handleContextMenu);
        window.removeEventListener("click", handleLinkClick, {
          capture: true,
        });
        window.removeEventListener("auxclick", handleAuxClick, {
          capture: true,
        });
      };
    }
  }, [proxyEventsToIDE, handleNativeClipboard, extensionBridgeClient]);
}
function isPasteShortcut(event) {
  var shiftKey = event.shiftKey && event.keyCode === 45;
  return ((event.ctrlKey || event.metaKey) && event.keyCode === 86) || shiftKey;
}
function isCopyShortcut(event) {
  var ctrlKey = event.ctrlKey && event.keyCode === 45;
  return ((event.ctrlKey || event.metaKey) && event.keyCode === 67) || ctrlKey;
}
function isCutShortcut(event) {
  var shiftKey = event.shiftKey && event.keyCode === 46;
  return ((event.ctrlKey || event.metaKey) && event.keyCode === 88) || shiftKey;
}
function isPrimaryModifierPressed(event) {
  return isMacOS() ? event.metaKey : event.ctrlKey || event.metaKey;
}
function findAnchorInComposedPath(event) {
  return event
    .composedPath()
    .find((item) => item instanceof HTMLAnchorElement || item instanceof SVGAElement);
}
export function useUnreadConversations() {
  var updateConversationAnnotations = useUpdateConversationAnnotations(),
    showNotification = useShowNotification(),
    selector = useSelector((state) => state.conversation.localLastViewedTimes),
    selector2 = useSelector(selectActiveOrParentCascadeId),
    windowFocused = useWindowFocused(),
    serverUnreadSummaries = useServerUnreadSummaries(),
    unreadConversations = React.useMemo(
      () =>
        serverUnreadSummaries.filter(({ cascadeId: cascadeId, summary: summary }) =>
          !summary.annotations?.markedAsUnread && cascadeId === selector2 && windowFocused
            ? false
            : isTrajectoryUnread2(summary, selector?.[cascadeId])
        ),
      [serverUnreadSummaries, selector, selector2, windowFocused]
    ),
    hasUnread = unreadConversations.length > 0,
    markAllAsRead = React.useCallback(async () => {
      let cascadeIds = unreadConversations.map(({ cascadeId: cascadeId }) => cascadeId);
      if (cascadeIds.length !== 0) {
        var length = cascadeIds.length;
        showNotification({
          tag: "mark-all-as-read",
          title:
            length === 1
              ? "Marked 1 conversation as read"
              : `Marked ${length} conversations as read`,
          primaryAction: {
            label: "Undo",
          },
          actionCallback: () => {
            updateConversationAnnotations({
              cascadeIds: cascadeIds,
              annotations: {
                markedAsUnread: true,
              },
              onError: {
                action: "mark-as-unread",
              },
            });
          },
        });
        if (
          !(
            await updateConversationAnnotations({
              cascadeIds: cascadeIds,
              annotations: {
                markedAsUnread: false,
              },
              serverOnlyAnnotations: {
                lastUserViewTime: timestampFromDate(new Date()),
              },
              onError: {
                reportedByCaller: true,
              },
            })
          ).ok
        ) {
          showNotification({
            tag: "mark-all-as-read",
            title: "Couldn't mark conversations as read",
          });
        }
      }
    }, [showNotification, unreadConversations, updateConversationAnnotations]);
  return {
    unreadCount: unreadConversations.length,
    hasUnread: hasUnread,
    markAllAsRead: markAllAsRead,
  };
}
function MarkAllReadCommandHandler() {
  var { hasUnread: hasUnread, markAllAsRead: markAllAsRead } = useUnreadConversations();
  useCommandHandler(hasUnread ? "conversations.markAllAsRead" : undefined, markAllAsRead);
  return null;
}
function toLegacyOnboardingKey(key) {
  return key.replace("agy.onboarding.", "jetski.onboarding.");
}
export function getOnboardingStorageValue(storageService, key) {
  return storageService?.get(key) ?? storageService?.get(toLegacyOnboardingKey(key));
}
export function setOnboardingStorageValue(storageService, key, value) {
  storageService.store(key, value);
  storageService.remove(toLegacyOnboardingKey(key));
}
export function removeOnboardingStorageKey(storageService, key) {
  storageService.remove(key);
  storageService.remove(toLegacyOnboardingKey(key));
}
export function persistOnboardingLoginStrategy(storageService, loginStrategy) {
  if (storageService && loginStrategy !== undefined)
    try {
      if (loginStrategy === "gcp" || loginStrategy === "wif") {
        setOnboardingStorageValue(
          storageService,
          "agy.onboarding.lastLoginStrategy",
          loginStrategy
        );
      } else {
        if (loginStrategy !== null) {
          removeOnboardingStorageKey(storageService, "agy.onboarding.lastLoginStrategy");
        }
      }
    } catch (error) {
      console.warn("Failed to persist onboarding login strategy", error);
    }
}
function isDeviceTermsStorageScope(termsStorageScope) {
  switch (termsStorageScope) {
    case "device":
      return true;
    case "account":
      return false;
    default:
      return true;
  }
}
export function getOnboardingTermsAcceptance(storageService) {
  if (!storageService) return {};
  var onboardingStorageValue = getOnboardingStorageValue(
    storageService,
    "agy.onboarding.lastLoginUsername"
  );
  storageService = getOnboardingStorageValue(storageService, "agy.onboarding.lastLoginIsGcpTos");
  return {
    email: onboardingStorageValue || undefined,
    isGcpTos: storageService ? storageService === "true" : undefined,
  };
}
export function persistOnboardingTermsAcceptance(
  storageService,
  termsAcceptance,
  termsStorageScope
) {
  if (storageService)
    try {
      if (termsAcceptance.email && isDeviceTermsStorageScope(termsStorageScope)) {
        setOnboardingStorageValue(
          storageService,
          "agy.onboarding.lastLoginUsername",
          termsAcceptance.email
        );
      } else {
        removeOnboardingStorageKey(storageService, "agy.onboarding.lastLoginUsername");
      }
      if (typeof termsAcceptance.isGcpTos === "boolean") {
        setOnboardingStorageValue(
          storageService,
          "agy.onboarding.lastLoginIsGcpTos",
          String(termsAcceptance.isGcpTos)
        );
      } else {
        removeOnboardingStorageKey(storageService, "agy.onboarding.lastLoginIsGcpTos");
      }
    } catch (error) {
      console.warn("Failed to persist onboarding terms acceptance", error);
    }
}
export function getTermsReacceptanceReason(priorAcceptance, currentAcceptance, termsStorageScope) {
  if (isDeviceTermsStorageScope(termsStorageScope)) {
    if (!priorAcceptance.email) return "no_prior_acceptance";
    if (priorAcceptance.email !== currentAcceptance.email) return "account_changed";
  } else if (priorAcceptance.isGcpTos === undefined) return "no_prior_acceptance";
  return priorAcceptance.isGcpTos === currentAcceptance.isGcpTos ? undefined : "tos_type_changed";
}
export function OnboardingBack({ onClick: onClick, className = "", style: style }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      style={style}
      aria-label="Back"
      title="Back"
      data-testid="onboarding-back"
      className={className}
    >
      <SymbolIcon name="arrow_back" size={16} />
    </Button>
  );
}
export function OnboardingCard({ onBack: onBack, className = "", children: children }) {
  return (
    <div className={`relative border border-border bg-card rounded-2xl shadow-sm ${className}`}>
      {onBack && <OnboardingBack onClick={onBack} className="absolute top-6 left-5" />}
      {children}
    </div>
  );
}
function usePostOnboardingTermsPrompt(isOpen = false) {
  var onboardingConfig = useFeatureManager().get("onboarding"),
    hasPostOnboardingTermsModal =
      onboardingConfig?.postOnboardingModals?.includes("terms") ?? false,
    enabled =
      (onboardingConfig?.enabled ?? false) &&
      ((onboardingConfig?.screens?.includes(7) ?? false) || hasPostOnboardingTermsModal),
    termsStorageScope = onboardingConfig?.termsStorageScope ?? "device";
  onboardingConfig = useIsOnboardingComplete();
  var core = useSelector(selectCurrentAuthState),
    isSignedIn = core?.state === "signedIn",
    isGcpTos = !!core?.context.isGcpTos,
    email = useSelector(selectUserStatus)?.email ?? "";
  ({ core: core } = useToolkitServicesContext());
  var storageService = core.storageService;
  core = React.useCallback(
    (onStoreChange) => storageService?.onDidChange(onStoreChange) ?? noopUnsubscribe4,
    [storageService]
  );
  core = React.useSyncExternalStore(core, () =>
    getTermsReacceptanceReason(
      getOnboardingTermsAcceptance(storageService),
      {
        email: email,
        isGcpTos: isGcpTos,
      },
      termsStorageScope
    )
  );
  var [acceptedKey, setAcceptedKey] = React.useState(),
    isDeviceScope = isDeviceTermsStorageScope(termsStorageScope),
    acceptanceKey = isDeviceScope ? `${email}:${isGcpTos}` : String(isGcpTos);
  if (
    !isOpen &&
    enabled &&
    onboardingConfig &&
    isSignedIn &&
    (!isDeviceScope || email !== "") &&
    acceptedKey !== acceptanceKey &&
    core !== undefined
  )
    return {
      acceptanceKey: acceptanceKey,
      isGcpTos: isGcpTos,
      reason: core,
      termsFlow: hasPostOnboardingTermsModal ? "post_onboarding" : "backstop",
      onAccept: () => {
        persistOnboardingTermsAcceptance(
          storageService,
          {
            email: email,
            isGcpTos: isGcpTos,
          },
          termsStorageScope
        );
        setAcceptedKey(acceptanceKey);
      },
    };
}
function PostOnboardingTermsModalHost({ terms: terms }) {
  return (
    <PostOnboardingTermsModal
      key={terms.acceptanceKey}
      isGcpTos={terms.isGcpTos}
      reason={terms.reason}
      termsFlow={terms.termsFlow}
      onAccept={terms.onAccept}
    />
  );
}
function noopUnsubscribe4() {}
function usePostOnboardingWelcomeModal() {
  var isWelcomeModalEnabled =
      useFeatureManager().get("onboarding")?.postOnboardingModals?.includes("agyInJanusWelcome") ??
      false,
    isOnboardingComplete = useIsOnboardingComplete(),
    isSignedIn = useSelector(selectCurrentAuthState)?.state === "signedIn",
    { core: core } = useToolkitServicesContext(),
    storageService = core.storageService;
  core = React.useCallback(
    (onStoreChange) => storageService.onDidChange(onStoreChange),
    [storageService]
  );
  core = React.useSyncExternalStore(
    core,
    () => getOnboardingStorageValue(storageService, "agy.onboarding.welcomeModalSeen") === "true"
  );
  var [isDismissed, setIsDismissed] = React.useState(false),
    dismiss = React.useCallback(() => {
      setIsDismissed(true);
      if (storageService) {
        setOnboardingStorageValue(storageService, "agy.onboarding.welcomeModalSeen", "true");
      }
    }, [storageService]);
  return {
    isOpen: isWelcomeModalEnabled && isOnboardingComplete && isSignedIn && !core && !isDismissed,
    dismiss: dismiss,
  };
}
function PostOnboardingModalGate({ children: children }) {
  var postOnboardingWelcomeModal = usePostOnboardingWelcomeModal(),
    terms = usePostOnboardingTermsPrompt(postOnboardingWelcomeModal.isOpen),
    onboardingConfig = useFeatureManager().get("onboarding"),
    isTermsEnabled =
      (onboardingConfig?.enabled ?? false) &&
      ((onboardingConfig?.screens?.includes(7) ?? false) ||
        (onboardingConfig?.postOnboardingModals?.includes("terms") ?? false));
  onboardingConfig = onboardingConfig?.termsStorageScope ?? "device";
  var isUserStatusLoaded = useIsUserStatusLoaded();
  isTermsEnabled =
    isTermsEnabled && isDeviceTermsStorageScope(onboardingConfig) && !isUserStatusLoaded && !terms;
  return (
    <>
      {postOnboardingWelcomeModal.isOpen && (
        <PostOnboardingWelcomeModal onDismiss={postOnboardingWelcomeModal.dismiss} />
      )}
      {terms && <PostOnboardingTermsModalHost terms={terms} />}
      {!postOnboardingWelcomeModal.isOpen && !terms && !isTermsEnabled && children}
    </>
  );
}
export function useSameOriginLinkClickFix(enabled) {
  React.useEffect(() => {
    if (enabled) {
      var handleClick = (event) => {
        var hasModifierKey = event.shiftKey || event.metaKey || event.ctrlKey || event.altKey;
        if (
          ((event.button === 0 && hasModifierKey) || event.button === 1) &&
          (hasModifierKey = event
            .composedPath()
            .find((item) => item instanceof HTMLAnchorElement)) &&
          hasModifierKey.origin === window.location.origin
        ) {
          event.preventDefault();
          event.stopPropagation();
          hasModifierKey.click();
        }
      };
      window.addEventListener("click", handleClick, {
        capture: true,
      });
      window.addEventListener("auxclick", handleClick, {
        capture: true,
      });
      return () => {
        window.removeEventListener("click", handleClick, {
          capture: true,
        });
        window.removeEventListener("auxclick", handleClick, {
          capture: true,
        });
      };
    }
  }, [enabled]);
}
export function AppShellProviders({
  children: children,
  updateService: updateService,
  managerSyncedState: managerSyncedState,
  fileSystemProviders: fileSystemProviders,
  WebEffects: WebEffects,
  MermaidDiagramComponent: MermaidDiagramComponent,
  StatusBarComponent: StatusBarComponent,
  diagnosticsService: diagnosticsService,
  settingsSyncedState: settingsSyncedState,
}) {
  var popup = getNativeContextMenuHandler(),
    blockedToastStack = useFeatureManager().labs?.blockedToastStack,
    internalModalsOnboarding = useBuildBindings()?.internalModalsOnboarding,
    AgentScriptConfigModalProvider =
      internalModalsOnboarding?.AgentScriptConfigModalProvider ?? React.Fragment;
  internalModalsOnboarding = internalModalsOnboarding?.IframeAddSkillsListener;
  fileSystemProviders = useStoreState(fileSystemProviders);
  var {
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      openUrlInBrowserPane: openUrlInBrowserPane,
      getTargetTreeId: getTargetTreeId,
      browserPane: browserPane,
    } = useBrowserPane2(),
    value = React.useMemo(
      () => ({
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
        getTargetTreeId: getTargetTreeId,
        linkWrapper: LinkWrapper,
        browserPane: browserPane,
      }),
      [isBrowserPaneAvailable, openUrlInBrowserPane, getTargetTreeId, browserPane]
    );
  return (
    <DiagnosticsServiceProvider diagnosticsService={diagnosticsService}>
      <SettingsSyncedStateProvider settingsSyncedState={settingsSyncedState}>
        <QuickInputBoxContextProvider>
          <InteractiveFolderPickerContextProvider>
            <MermaidDiagramProvider MermaidDiagramComponent={MermaidDiagramComponent}>
              <StatusBarComponentProvider StatusBarComponent={StatusBarComponent}>
                <ManagerSyncedStateProvider managerSyncedState={managerSyncedState}>
                  <UpdateServiceContext.Provider value={updateService}>
                    <DebugLoggerProvider logger={console}>
                      <FileSystemProvidersContext.Provider value={fileSystemProviders}>
                        <ContextMenuPopupProvider popup={popup}>
                          <InputRegistryProvider>
                            <SidebarOpenContextProvider>
                              <RerenderTrackerProvider>
                                <AppTerminalStoreProvider>
                                  <TerminalSurfaceProvider>
                                    <InputBoxProvider>
                                      <CustomizationsStoreProvider>
                                        <AppTrajectoriesProvider>
                                          <AgentOptimisticTrajectoryProvider>
                                            {React.createElement(
                                              AgentScriptConfigModalProvider,
                                              null,
                                              <ExternalOpenProvider>
                                                <RootCopyContextMenu>
                                                  <ThemeProvider>
                                                    <CompactTooltipProvider>
                                                      <BrowserPaneContext.Provider value={value}>
                                                        <UnavailableFoldersProvider>
                                                          {children}
                                                          {WebEffects &&
                                                            React.createElement(WebEffects, null)}
                                                          <TrajectoryMigrationModal />
                                                          <PostOnboardingModalGate>
                                                            <AlwaysMountedNuxModal />
                                                          </PostOnboardingModalGate>
                                                          <FastPickController />
                                                          <CommandPaletteProviders />
                                                          <DiagnosticsCommandHandler />
                                                          <DevToolingCommandHandlers />
                                                          <ToggleThemeCommandHandler />
                                                          <MarkAllReadCommandHandler />
                                                          <SshRemoteCommandHandlers />
                                                          <AiStudioProjectImportModal />
                                                          <PluginDeepLinkHandler />
                                                          <PromptDeepLinkHandler />
                                                          <SshNewProjectIntentHandler />
                                                          <ToggleSidebarCommandHandler />
                                                          <AuxPaneCommandHandlers />
                                                          <AgentBrowserListener />
                                                          <NewTerminalTabCommandHandler />
                                                          <ToggleBottomPaneCommandHandler />
                                                          <SplitTerminalCommandHandler />
                                                          <SettingsModalHost />
                                                          <NotificationToastHost />
                                                          {blockedToastStack &&
                                                            React.createElement(blockedToastStack)}
                                                          <NuxesRefetchPoller />
                                                          <NuxTriggersEffect />
                                                          <ConversationRouteSync />
                                                          <ClearNotificationsOnFocus />
                                                          <PrepareSpareEnvironmentOnFocus />
                                                          <AgentScriptConfigModalHost />
                                                          <ExternalLinkConfirmDialog />
                                                          <QuickInputBoxHost />
                                                          <QuickPickHost />
                                                          <InteractiveFolderPickerHost />
                                                          <SshConnectDialogHost />
                                                          <VcsStateWatchers />
                                                          <VcsDropInHost />
                                                          <ExtensionCommentsSync />
                                                        </UnavailableFoldersProvider>
                                                      </BrowserPaneContext.Provider>
                                                    </CompactTooltipProvider>
                                                  </ThemeProvider>
                                                </RootCopyContextMenu>
                                              </ExternalOpenProvider>
                                            )}
                                          </AgentOptimisticTrajectoryProvider>
                                        </AppTrajectoriesProvider>
                                      </CustomizationsStoreProvider>
                                      <FocusInputCommandHandler />
                                      <RegisterInputSurface id="outer" />
                                    </InputBoxProvider>
                                  </TerminalSurfaceProvider>
                                </AppTerminalStoreProvider>
                                <OpenConversationRpcHandler />
                                <NewConversationRpcHandler />
                                <SignOutRpcHandler />
                                <ConsoleLogsRpcHandler />
                                <ExtensionAuthStatusSync />
                                <ExtensionConversationsSync />
                                {internalModalsOnboarding &&
                                  React.createElement(internalModalsOnboarding, null)}
                                <ExtensionContextCategoriesSync />
                                <UserQuotaSummaryRpcHandler />
                              </RerenderTrackerProvider>
                            </SidebarOpenContextProvider>
                            <TerminalStyles />
                            <OpenSettingsCommandHandler />
                            <NavigationCommandHandlers />
                            <ConversationCommandHandlers />
                            <DefaultProjectInitializer />
                            <ScheduledTasksCommandHandler />
                          </InputRegistryProvider>
                        </ContextMenuPopupProvider>
                      </FileSystemProvidersContext.Provider>
                    </DebugLoggerProvider>
                  </UpdateServiceContext.Provider>
                </ManagerSyncedStateProvider>
              </StatusBarComponentProvider>
            </MermaidDiagramProvider>
          </InteractiveFolderPickerContextProvider>
        </QuickInputBoxContextProvider>
      </SettingsSyncedStateProvider>
    </DiagnosticsServiceProvider>
  );
}
export function JetboxAccessBlockedScreen({ message: message }) {
  var featureManager = useFeatureManager(),
    markdownTextToLink =
      featureManager.get("conversationView")?.markdownTextToLink ??
      featureManager.get("markdownTextToLinkFeature"),
    splitLinks = useBuildBindings()?.googleInternalLinks?.splitLinks,
    refreshUserStatus = useRefreshUserStatus(),
    [disabled, setDisabled] = React.useState(false);
  featureManager = React.useMemo(
    () => renderLinkedMessage(message, markdownTextToLink ? splitLinks : undefined),
    [message, markdownTextToLink, splitLinks]
  );
  var handleClick = React.useCallback(() => {
    setDisabled(true);
    refreshUserStatus().finally(() => {
      setDisabled(false);
    });
  }, [refreshUserStatus]);
  return (
    <div
      role="alert"
      data-testid="jetbox-access-blocked-screen"
      className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="bg-warning/10 rounded-xl p-3 flex items-center justify-center flex-shrink-0 mb-6">
        <SymbolIcon name="warning" className="h-6 w-6 text-warning" />
      </div>
      <div className="text-xl font-medium mb-2">Access restricted</div>
      <p className="mb-6 max-w-md text-muted-foreground">{featureManager}</p>
      <Button size="md" variant="secondary" disabled={disabled} onClick={handleClick}>
        {disabled ? "Checking access..." : "Try again"}
      </Button>
    </div>
  );
}
function roundFloat(value, decimals) {
  decimals = Math.pow(10, decimals);
  return Math.round(value * decimals) / decimals;
}
function _hue2rgb(pOrR, satOrVal, hue) {
  if (hue < 0) {
    hue += 1;
  }
  if (hue > 1) {
    --hue;
  }
  return hue < 1 / 6
    ? pOrR + (satOrVal - pOrR) * 6 * hue
    : hue < 0.5
      ? satOrVal
      : hue < 2 / 3
        ? pOrR + (satOrVal - pOrR) * (2 / 3 - hue) * 6
        : pOrR;
}
export function getRelativeLuminance(color) {
  return roundFloat(
    0.2126 * Color._relativeLuminanceForComponent(color.rgba.r) +
      0.7152 * Color._relativeLuminanceForComponent(color.rgba.g) +
      0.0722 * Color._relativeLuminanceForComponent(color.rgba.b),
    4
  );
}
function registerSchema(schemaRegistry, schemaId, schema) {
  schemaRegistry.schemasById[
    schemaId.length > 0 && schemaId.charAt(schemaId.length - 1) === "#"
      ? schemaId.substring(0, schemaId.length - 1)
      : schemaId
  ] = schema;
  schemaRegistry.JSC$16219__onDidChangeSchema.fire(schemaId);
}
function isColorDefaults(value) {
  return value !== null && typeof value === "object" && "light" in value && "dark" in value;
}
function registerColorInRegistry(
  id,
  defaults,
  description,
  needsTransparency = false,
  deprecationMessage
) {
  var registry = colorRegistry;
  registry.colorsById[id] = {
    id: id,
    description: description,
    defaults: defaults,
    needsTransparency: needsTransparency,
    deprecationMessage: deprecationMessage,
  };
  defaults = {
    type: "string",
    format: "color-hex",
    defaultSnippets: [
      {
        body: "${1:#ff0000}",
      },
    ],
  };
  if (deprecationMessage) {
    defaults.deprecationMessage = deprecationMessage;
  }
  if (needsTransparency) {
    defaults.pattern =
      "^#(?:(?<rgba>[0-9a-fA-f]{3}[0-9a-eA-E])|(?:[0-9a-fA-F]{6}(?:(?![fF]{2})(?:[0-9a-fA-F]{2}))))?$";
    defaults.patternErrorMessage = localize(
      "transparecyRequired",
      "This color must be transparent or it will obscure content"
    );
  }
  registry.colorSchema.properties[id] = {
    description: description,
    oneOf: [
      defaults,
      {
        type: "string",
        const: "default",
        description: localize("useDefault", "Use the default color."),
      },
    ],
  };
  registry.colorReferenceSchema.enum.push(id);
  registry.colorReferenceSchema.enumDescriptions.push(description);
  registry.JSC$16232__onDidChangeSchema.fire();
  return id;
}
function registerColor(id, defaults, description, needsTransparency, deprecationMessage) {
  return registerColorInRegistry(id, defaults, description, needsTransparency, deprecationMessage);
}
function executeTransform(transform, theme) {
  switch (transform.op) {
    case 0:
      return resolveColorValue(transform.value, theme)?.darken(transform.factor);
    case 1:
      return resolveColorValue(transform.value, theme)?.lighten(transform.factor);
    case 2:
      return resolveColorValue(transform.value, theme)?.transparent(transform.factor);
    case 7:
      var color = resolveColorValue(transform.color, theme) || Color.transparent;
      theme = resolveColorValue(transform.with, theme) || Color.transparent;
      return color.mix(theme, transform.ratio);
    case 3:
      return (color = resolveColorValue(transform.background, theme))
        ? resolveColorValue(transform.value, theme)?.makeOpaque(color)
        : resolveColorValue(transform.value, theme);
    case 4:
      for (color of transform.values)
        if ((transform = resolveColorValue(color, theme))) return transform;
      break;
    case 6:
      return resolveColorValue(
        theme._jetskiThemeData.colors[transform.if] !== undefined ? transform.then : transform.else,
        theme
      );
    case 5:
      var resolvedColor = resolveColorValue(transform.value, theme);
      if (!resolvedColor) break;
      if ((color = resolveColorValue(transform.background, theme))) {
        if (getRelativeLuminance(resolvedColor) < getRelativeLuminance(color)) {
          theme = resolvedColor;
          resolvedColor = color;
          color = transform.factor;
          if (!(getRelativeLuminance(theme) > getRelativeLuminance(resolvedColor))) {
            resolvedColor = getRelativeLuminance(resolvedColor);
            color =
              ((color ? color : 0.5) * (resolvedColor - getRelativeLuminance(theme))) /
              resolvedColor;
            theme = theme.lighten(color);
          }
          transform = theme.transparent(transform.transparency);
        } else {
          theme = resolvedColor;
          resolvedColor = transform.factor;
          if (!(getRelativeLuminance(theme) < getRelativeLuminance(color))) {
            var relativeLuminance = getRelativeLuminance(theme);
            resolvedColor =
              ((resolvedColor ? resolvedColor : 0.5) *
                (relativeLuminance - getRelativeLuminance(color))) /
              relativeLuminance;
            theme = theme.darken(resolvedColor);
          }
          transform = theme.transparent(transform.transparency);
        }
      } else transform = resolvedColor.transparent(transform.factor * transform.transparency);
      return transform;
    case 8:
      theme = resolveColorValue(transform.value, theme);
      if (!theme) break;
      theme = theme.hsla;
      return new Color(
        new HSLA(theme.h, Math.min(1, theme.s * transform.factor), theme.l, theme.a)
      );
    default:
      throw Error("Unreachable");
  }
}
function darken(value, factor) {
  return {
    op: 0,
    value: value,
    factor: factor,
  };
}
function lighten(value, factor) {
  return {
    op: 1,
    value: value,
    factor: factor,
  };
}
function transparent(value, factor) {
  return {
    op: 2,
    value: value,
    factor: factor,
  };
}
function getStarkButtonDarkBg() {
  return {
    op: 3,
    value: transparent("editor.background", 0.1),
    background: "#DDDDDD",
  };
}
function getSelectionHighlightBg() {
  return {
    op: 5,
    value: value2,
    background: background2,
    factor: 0.3,
    transparency: 0.6,
  };
}
function resolveColorValue(colorValue, theme) {
  if (colorValue !== null) {
    if (typeof colorValue === "string")
      return colorValue[0] === "#" ? Color.fromHex(colorValue) : theme.getColor(colorValue);
    if (colorValue instanceof Color) return colorValue;
    if (typeof colorValue === "object") return executeTransform(colorValue, theme);
  }
}
function registerCodicon(id, fontCharacter) {
  if (isString(fontCharacter)) {
    let resolvedCharacter = codiconFontCharacters[fontCharacter];
    if (resolvedCharacter === undefined)
      throw Error(`${id} references an unknown codicon: ${fontCharacter}`);
    fontCharacter = resolvedCharacter;
  }
  codiconFontCharacters[id] = fontCharacter;
}
function createDecorator2(serviceId) {
  if (_util.serviceIds.has(serviceId)) _util.serviceIds.get(serviceId);
  else {
    var decorator = function (target, propertyKey, index) {
      if (arguments.length !== 3)
        throw Error("@IServiceName-decorator can only be used to decorate a parameter");
      var id = decorator;
      if (target[_util.DI_TARGET] === target) {
        target[_util.DI_DEPENDENCIES].push({
          id: id,
          index: index,
        });
      } else {
        target[_util.DI_DEPENDENCIES] = [
          {
            id: id,
            index: index,
          },
        ];
        target[_util.DI_TARGET] = target;
      }
    };
    decorator.toString = () => serviceId;
    _util.serviceIds.set(serviceId, decorator);
  }
}
function createScanner(cells) {
  function isUnknownChar(code) {
    if (isWhiteSpace(code) || isLineBreak(code)) return false;
    switch (code) {
      case CHAR_CODE_CLOSE_BRACE:
      case CHAR_CODE_CLOSE_BRACKET:
      case CHAR_CODE_OPEN_BRACE:
      case CHAR_CODE_OPEN_BRACKET:
      case DOUBLE_QUOTE_CHAR_CODE:
      case CHAR_CODE_COLON:
      case CHAR_CODE_COMMA:
      case CHAR_CODE_SLASH:
        return false;
    }
    return true;
  }
  var pos = 0,
    length = cells.length,
    tokenValue = "",
    tokenOffset = 0,
    token = 16,
    scanError = 0;
  return {
    setPosition: function (newPos) {
      pos = newPos;
      tokenValue = "";
      tokenOffset = 0;
      token = 16;
      scanError = 0;
    },
    getPosition: () => pos,
    scan: function () {
      tokenValue = "";
      scanError = 0;
      tokenOffset = pos;
      if (pos >= length) {
        tokenOffset = length;
        return (token = 17);
      }
      var charCode = cells.charCodeAt(pos);
      if (isWhiteSpace(charCode)) {
        do {
          pos++;
          tokenValue += String.fromCharCode(charCode);
          charCode = cells.charCodeAt(pos);
        } while (isWhiteSpace(charCode));
        return (token = 15);
      }
      if (isLineBreak(charCode)) {
        pos++;
        tokenValue += String.fromCharCode(charCode);
        if (charCode === CHAR_CODE_CR && cells.charCodeAt(pos) === CHAR_CODE_LF) {
          pos++;
          tokenValue += "\n";
        }
        return (token = 14);
      }
      switch (charCode) {
        case CHAR_CODE_OPEN_BRACE:
          pos++;
          return (token = 1);
        case CHAR_CODE_CLOSE_BRACE:
          pos++;
          return (token = 2);
        case CHAR_CODE_OPEN_BRACKET:
          pos++;
          return (token = 3);
        case CHAR_CODE_CLOSE_BRACKET:
          pos++;
          return (token = 4);
        case CHAR_CODE_COLON:
          pos++;
          return (token = 6);
        case CHAR_CODE_COMMA:
          pos++;
          return (token = 5);
        case DOUBLE_QUOTE_CHAR_CODE:
          pos++;
          var result = "";
          for (charCode = pos; ;) {
            if (pos >= length) {
              result += cells.substring(charCode, pos);
              scanError = 2;
              break;
            }
            var nextCharCode = cells.charCodeAt(pos);
            if (nextCharCode === DOUBLE_QUOTE_CHAR_CODE) {
              result += cells.substring(charCode, pos);
              pos++;
              break;
            }
            if (nextCharCode === CHAR_CODE_BACKSLASH) {
              result += cells.substring(charCode, pos);
              pos++;
              if (pos >= length) {
                scanError = 2;
                break;
              }
              switch (cells.charCodeAt(pos++)) {
                case DOUBLE_QUOTE_CHAR_CODE:
                  result += '"';
                  break;
                case CHAR_CODE_BACKSLASH:
                  result += "\\";
                  break;
                case CHAR_CODE_SLASH:
                  result += "/";
                  break;
                case CHAR_CODE_LOWER_B:
                  result += "\b";
                  break;
                case CHAR_CODE_LOWER_F:
                  result += "\f";
                  break;
                case CHAR_CODE_LOWER_N:
                  result += "\n";
                  break;
                case CHAR_CODE_LOWER_R:
                  result += "\r";
                  break;
                case CHAR_CODE_LOWER_T:
                  result += "\t";
                  break;
                case CHAR_CODE_LOWER_U:
                  for (nextCharCode = charCode = 0; charCode < 4;) {
                    let hexCharCode = cells.charCodeAt(pos);
                    if (hexCharCode >= CHAR_CODE_ZERO && hexCharCode <= CHAR_CODE_9)
                      nextCharCode = nextCharCode * 16 + hexCharCode - CHAR_CODE_ZERO;
                    else if (hexCharCode >= 65 && hexCharCode <= 70)
                      nextCharCode = nextCharCode * 16 + hexCharCode - 65 + 10;
                    else if (hexCharCode >= CHAR_CODE_LOWER_A && hexCharCode <= CHAR_CODE_LOWER_F)
                      nextCharCode = nextCharCode * 16 + hexCharCode - CHAR_CODE_LOWER_A + 10;
                    else break;
                    pos++;
                    charCode++;
                  }
                  if (charCode < 4) nextCharCode = -1;
                  charCode = nextCharCode;
                  if (charCode >= 0) result += String.fromCharCode(charCode);
                  else scanError = 4;
                  break;
                default:
                  scanError = 5;
              }
              charCode = pos;
            } else {
              if (nextCharCode >= 0 && nextCharCode <= 31)
                if (isLineBreak(nextCharCode)) {
                  result += cells.substring(charCode, pos);
                  scanError = 2;
                  break;
                } else scanError = 6;
              pos++;
            }
          }
          tokenValue = result;
          return (token = 10);
        case CHAR_CODE_SLASH:
          result = pos - 1;
          if (cells.charCodeAt(pos + 1) === CHAR_CODE_SLASH) {
            for (pos += 2; pos < length && !isLineBreak(cells.charCodeAt(pos));) pos++;
            tokenValue = cells.substring(result, pos);
            return (token = 12);
          }
          if (cells.charCodeAt(pos + 1) === CHAR_CODE_ASTERISK) {
            pos += 2;
            charCode = length - 1;
            for (nextCharCode = false; pos < charCode;) {
              if (
                cells.charCodeAt(pos) === CHAR_CODE_ASTERISK &&
                cells.charCodeAt(pos + 1) === CHAR_CODE_SLASH
              ) {
                pos += 2;
                nextCharCode = true;
                break;
              }
              pos++;
            }
            if (!nextCharCode) {
              pos++;
              scanError = 1;
            }
            tokenValue = cells.substring(result, pos);
            return (token = 13);
          }
          tokenValue += String.fromCharCode(charCode);
          pos++;
          return (token = 16);
        case CHAR_CODE_MINUS:
          tokenValue += String.fromCharCode(charCode);
          pos++;
          if (pos === length || !isDigit(cells.charCodeAt(pos))) return (token = 16);
        case CHAR_CODE_ZERO:
        case CHAR_CODE_1:
        case CHAR_CODE_2:
        case CHAR_CODE_3:
        case CHAR_CODE_4:
        case CHAR_CODE_5:
        case CHAR_CODE_6:
        case CHAR_CODE_7:
        case CHAR_CODE_8:
        case CHAR_CODE_9:
          result = tokenValue;
          a: {
            charCode = pos;
            if (cells.charCodeAt(pos) === CHAR_CODE_ZERO) pos++;
            else for (pos++; pos < cells.length && isDigit(cells.charCodeAt(pos));) pos++;
            if (pos < cells.length && cells.charCodeAt(pos) === CHAR_CODE_DOT) {
              pos++;
              if (pos < cells.length && isDigit(cells.charCodeAt(pos)))
                for (pos++; pos < cells.length && isDigit(cells.charCodeAt(pos));) pos++;
              else {
                scanError = 3;
                charCode = cells.substring(charCode, pos);
                break a;
              }
            }
            nextCharCode = pos;
            if (
              pos < cells.length &&
              (cells.charCodeAt(pos) === 69 || cells.charCodeAt(pos) === CHAR_CODE_LOWER_E)
            ) {
              pos++;
              if (
                (pos < cells.length && cells.charCodeAt(pos) === CHAR_CODE_PLUS) ||
                cells.charCodeAt(pos) === CHAR_CODE_MINUS
              )
                pos++;
              if (pos < cells.length && isDigit(cells.charCodeAt(pos))) {
                for (pos++; pos < cells.length && isDigit(cells.charCodeAt(pos));) pos++;
                nextCharCode = pos;
              } else scanError = 3;
            }
            charCode = cells.substring(charCode, nextCharCode);
          }
          tokenValue = result + charCode;
          return (token = 11);
        default:
          for (; pos < length && isUnknownChar(charCode);) {
            pos++;
            charCode = cells.charCodeAt(pos);
          }
          if (tokenOffset !== pos) {
            tokenValue = cells.substring(tokenOffset, pos);
            switch (tokenValue) {
              case "true":
                return (token = 8);
              case "false":
                return (token = 9);
              case "null":
                return (token = 7);
            }
            return (token = 16);
          }
          tokenValue += String.fromCharCode(charCode);
          pos++;
          return (token = 16);
      }
    },
    getToken: () => token,
    getTokenValue: () => tokenValue,
    getTokenOffset: () => tokenOffset,
    getTokenLength: () => pos - tokenOffset,
    getTokenError: () => scanError,
  };
}
function isWhiteSpace(charCode) {
  return (
    charCode === CHAR_CODE_SPACE ||
    charCode === CHAR_CODE_TAB ||
    charCode === CHAR_CODE_VERTICAL_TAB ||
    charCode === CHAR_CODE_FORM_FEED ||
    charCode === CHAR_CODE_NON_BREAKING_SPACE ||
    charCode === CHAR_CODE_OGHAM ||
    (charCode >= CHAR_CODE_EN_QUAD && charCode <= CHAR_CODE_ZERO_WIDTH_SPACE) ||
    charCode === CHAR_CODE_NARROW_NO_BREAK_SPACE ||
    charCode === CHAR_CODE_MATHEMATICAL_SPACE ||
    charCode === CHAR_CODE_IDEOGRAPHIC_SPACE ||
    charCode === CHAR_CODE_BYTE_ORDER_MARK
  );
}
function isLineBreak(charCode) {
  return (
    charCode === CHAR_CODE_LF ||
    charCode === CHAR_CODE_CR ||
    charCode === CHAR_CODE_LINE_SEPARATOR ||
    charCode === CHAR_CODE_PARAGRAPH_SEPARATOR
  );
}
function isDigit(charCode) {
  return charCode >= CHAR_CODE_ZERO && charCode <= CHAR_CODE_9;
}
export function parseTree(cells) {
  function closeProperty(endOffset) {
    if (parent.type === "property") {
      parent.length = endOffset - parent.offset;
      parent = parent.parent;
    }
  }
  function appendNode(node) {
    parent.children.push(node);
    return node;
  }
  var errors = [],
    parent = {
      type: "array",
      offset: -1,
      length: -1,
      children: [],
      parent: undefined,
    };
  visit(
    cells,
    {
      onObjectBegin: (offset) => {
        parent = appendNode({
          type: "object",
          offset: offset,
          length: -1,
          parent: parent,
          children: [],
        });
      },
      onObjectProperty: (value, offset, length) => {
        parent = appendNode({
          type: "property",
          offset: offset,
          length: -1,
          parent: parent,
          children: [],
        });
        parent.children.push({
          type: "string",
          value: value,
          offset: offset,
          length: length,
          parent: parent,
        });
      },
      onObjectEnd: (offset, length) => {
        parent.length = offset + length - parent.offset;
        parent = parent.parent;
        closeProperty(offset + length);
      },
      onArrayBegin: (offset) => {
        parent = appendNode({
          type: "array",
          offset: offset,
          length: -1,
          parent: parent,
          children: [],
        });
      },
      onArrayEnd: (offset, length) => {
        parent.length = offset + length - parent.offset;
        parent = parent.parent;
        closeProperty(offset + length);
      },
      onLiteralValue: (value, offset, length) => {
        appendNode({
          type: getNodeType(value),
          offset: offset,
          length: length,
          parent: parent,
          value: value,
        });
        closeProperty(offset + length);
      },
      onSeparator: (separator, colonOffset) => {
        if (parent.type === "property") {
          if (separator === ":") {
            parent.colonOffset = colonOffset;
          } else {
            if (separator === ",") {
              closeProperty(colonOffset);
            }
          }
        }
      },
      onError: (error, offset, length) => {
        errors.push({
          error: error,
          offset: offset,
          length: length,
        });
      },
    },
    DEFAULT_JSON_PARSE_OPTIONS
  );
  if ((cells = parent.children[0])) {
    delete cells.parent;
  }
  return cells;
}
function visit(cells, visitor, DEFAULT_JSON_PARSE_OPTIONS2 = DEFAULT_JSON_PARSE_OPTIONS) {
  function toNoArgVisit(visitFunction) {
    return visitFunction
      ? () => visitFunction(scanner.getTokenOffset(), scanner.getTokenLength())
      : () => true;
  }
  function toOneArgVisit(visitFunction) {
    return visitFunction
      ? (arg) => visitFunction(arg, scanner.getTokenOffset(), scanner.getTokenLength())
      : () => true;
  }
  function scanNext() {
    for (;;) {
      let token = scanner.scan();
      switch (scanner.getTokenError()) {
        case 4:
          handleError(14);
          break;
        case 5:
          handleError(15);
          break;
        case 3:
          handleError(13);
          break;
        case 1:
          if (!disallowComments) handleError(11);
          break;
        case 2:
          handleError(12);
          break;
        case 6:
          handleError(16);
      }
      switch (token) {
        case 12:
        case 13:
          if (disallowComments) handleError(10);
          else onComment();
          break;
        case 16:
          handleError(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return token;
      }
    }
  }
  function handleError(parseError, skipUntilAfter = [], skipUntil = []) {
    onError(parseError);
    if (skipUntilAfter.length + skipUntil.length > 0)
      for (parseError = scanner.getToken(); parseError !== 17;) {
        if (skipUntilAfter.indexOf(parseError) !== -1) {
          scanNext();
          break;
        } else if (skipUntil.indexOf(parseError) !== -1) break;
        parseError = scanNext();
      }
  }
  function parseString(isValue) {
    var tokenValue = scanner.getTokenValue();
    if (isValue) {
      onLiteralValue(tokenValue);
    } else {
      onObjectProperty(tokenValue);
    }
    scanNext();
    return true;
  }
  function parseValue() {
    switch (scanner.getToken()) {
      case 3:
        onArrayBegin();
        scanNext();
        for (var needsComma = false; scanner.getToken() !== 4 && scanner.getToken() !== 17;) {
          if (scanner.getToken() === 5) {
            if (!needsComma) handleError(4, [], []);
            onSeparator(",");
            scanNext();
            if (scanner.getToken() === 4 && allowTrailingComma) break;
          } else if (needsComma) handleError(6, [], []);
          if (!parseValue()) {
            handleError(4, [], [4, 5]);
          }
          needsComma = true;
        }
        onArrayEnd();
        if (scanner.getToken() !== 4) handleError(8, [4], []);
        else scanNext();
        return true;
      case 1:
        onObjectBegin();
        scanNext();
        for (needsComma = false; scanner.getToken() !== 2 && scanner.getToken() !== 17;) {
          if (scanner.getToken() === 5) {
            if (!needsComma) handleError(4, [], []);
            onSeparator(",");
            scanNext();
            if (scanner.getToken() === 2 && allowTrailingComma) break;
          } else if (needsComma) handleError(6, [], []);
          if (scanner.getToken() !== 10) {
            handleError(3, [], [2, 5]);
            needsComma = false;
          } else {
            parseString(false);
            if (scanner.getToken() === 6) {
              onSeparator(":");
              scanNext();
              if (!parseValue()) {
                handleError(4, [], [2, 5]);
              }
            } else {
              handleError(5, [], [2, 5]);
            }
            needsComma = true;
          }
          if (!needsComma) {
            handleError(4, [], [2, 5]);
          }
          needsComma = true;
        }
        onObjectEnd();
        if (scanner.getToken() !== 2) handleError(7, [2], []);
        else scanNext();
        return true;
      case 10:
        return parseString(true);
      default:
        a: {
          switch (scanner.getToken()) {
            case 11:
              needsComma = 0;
              try {
                needsComma = JSON.parse(scanner.getTokenValue());
                if (typeof needsComma !== "number") {
                  handleError(2);
                  needsComma = 0;
                }
              } catch (error) {
                handleError(2);
              }
              onLiteralValue(needsComma);
              break;
            case 7:
              onLiteralValue(null);
              break;
            case 8:
              onLiteralValue(true);
              break;
            case 9:
              onLiteralValue(false);
              break;
            default:
              needsComma = false;
              break a;
          }
          scanNext();
          needsComma = true;
        }
        return needsComma;
    }
  }
  var scanner = createScanner(cells),
    onObjectBegin = toNoArgVisit(visitor.onObjectBegin),
    onObjectProperty = toOneArgVisit(visitor.onObjectProperty),
    onObjectEnd = toNoArgVisit(visitor.onObjectEnd),
    onArrayBegin = toNoArgVisit(visitor.onArrayBegin),
    onArrayEnd = toNoArgVisit(visitor.onArrayEnd),
    onLiteralValue = toOneArgVisit(visitor.onLiteralValue),
    onSeparator = toOneArgVisit(visitor.onSeparator),
    onComment = toNoArgVisit(visitor.onComment),
    onError = toOneArgVisit(visitor.onError),
    disallowComments = DEFAULT_JSON_PARSE_OPTIONS2 && DEFAULT_JSON_PARSE_OPTIONS2.disallowComments,
    allowTrailingComma =
      DEFAULT_JSON_PARSE_OPTIONS2 && DEFAULT_JSON_PARSE_OPTIONS2.allowTrailingComma;
  scanNext();
  if (scanner.getToken() === 17) {
    if (!DEFAULT_JSON_PARSE_OPTIONS2.allowEmptyContent) {
      handleError(4, [], []);
    }
  } else {
    if (parseValue()) {
      if (scanner.getToken() !== 17) {
        handleError(9, [], []);
      }
    } else {
      handleError(4, [], []);
    }
  }
}
function getNodeType(value) {
  switch (typeof value) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "object":
      return value ? (Array.isArray(value) ? "array" : "object") : "null";
    default:
      return "null";
  }
}
function _definePolyfillMarks(timeOrigin) {
  var rawMarks = [];
  if (typeof timeOrigin === "number") {
    rawMarks.push("code/timeOrigin", timeOrigin);
  }
  return {
    mark: function (markName, markOptions) {
      rawMarks.push(markName, markOptions?.startTime ?? Date.now());
    },
    getMarks: function () {
      var marks = [];
      for (let d = 0; d < rawMarks.length; d += 2)
        marks.push({
          name: rawMarks[d],
          startTime: rawMarks[d + 1],
        });
      return marks;
    },
  };
}
function _define() {
  if (
    typeof performance !== "object" ||
    typeof performance.mark !== "function" ||
    performance.nodeTiming
  ) {
    if (typeof process === "object") return _definePolyfillMarks(performance?.timeOrigin);
    console.trace("perf-util loaded in UNKNOWN environment");
    return _definePolyfillMarks();
  }
  return typeof performance.timeOrigin === "number" || performance.timing
    ? {
        mark(markName, markOptions) {
          performance.mark(markName, markOptions);
        },
        getMarks() {
          var timeOrigin = performance.timeOrigin;
          if (typeof timeOrigin !== "number") {
            timeOrigin =
              (performance.timing.navigationStart ||
                performance.timing.redirectStart ||
                performance.timing.fetchStart) ??
              0;
          }
          var marks = [
            {
              name: "code/timeOrigin",
              startTime: Math.round(timeOrigin),
            },
          ];
          for (let entry of performance.getEntriesByType("mark"))
            marks.push({
              name: entry.name,
              startTime: Math.round(timeOrigin + entry.startTime),
            });
          return marks;
        },
      }
    : _definePolyfillMarks();
}
function parseTokenSelector(tokenClassificationRegistry, selectorString) {
  var classifierString = parseClassifierString(selectorString);
  return classifierString.type
    ? {
        match: (type, modifiers, language) => {
          var score = 0;
          if (classifierString.language !== undefined) {
            if (classifierString.language !== language) return -1;
            score += 10;
          }
          if (classifierString.type !== "*") {
            language = tokenClassificationRegistry.typeHierarchy[type];
            if (!language)
              for (
                tokenClassificationRegistry.typeHierarchy[type] = language = [type],
                  type = tokenClassificationRegistry.tokenTypeById[type];
                type && type.superType;
              ) {
                language.push(type.superType);
                type = tokenClassificationRegistry.tokenTypeById[type.superType];
              }
            type = language.indexOf(classifierString.type);
            if (type === -1) return -1;
            score += 100 - type;
          }
          for (let modifier of classifierString.modifiers)
            if (modifiers.indexOf(modifier) === -1) return -1;
          return score + classifierString.modifiers.length * 100;
        },
        id: `${[classifierString.type, ...classifierString.modifiers.sort()].join(".")}${classifierString.language !== undefined ? ":" + classifierString.language : ""}`,
      }
    : {
        match: () => -1,
        id: "$invalid",
      };
}
function registerTokenModifier(tokenClassificationRegistry, id, description) {
  if (!id.match("^\\w+[-_\\w+]*$")) throw Error("Invalid token modifier id.");
  var currentModifierBit = tokenClassificationRegistry.currentModifierBit;
  tokenClassificationRegistry.currentModifierBit *= 2;
  tokenClassificationRegistry.tokenModifierById[id] = {
    num: currentModifierBit,
    id: id,
    description: description,
    deprecationMessage: undefined,
  };
  tokenClassificationRegistry.tokenStylingSchema.properties[`*.${id}`] =
    createTokenStyleSchema(description);
}
function parseClassifierString(selector) {
  var lastIndex = selector.length,
    language = undefined,
    modifiers = [];
  for (let f = lastIndex - 1; f >= 0; f--) {
    let charCode = selector.charCodeAt(f);
    if (charCode === 58 || charCode === 46) {
      let segment = selector.substring(f + 1, lastIndex);
      lastIndex = f;
      if (charCode === 58) {
        language = segment;
      } else {
        modifiers.push(segment);
      }
    }
  }
  return {
    type: selector.substring(0, lastIndex),
    modifiers: modifiers,
    language: language,
  };
}
function createTokenClassificationRegistry() {
  function registerTokenType(id, description, scopesToProbe = [], superType, deprecationMessage) {
    var registry = tokenClassificationRegistry;
    if (!id.match("^\\w+[-_\\w+]*$")) throw Error("Invalid token type id.");
    if (superType && !superType.match("^\\w+[-_\\w+]*$"))
      throw Error("Invalid token super type id.");
    superType = {
      num: registry.currentTypeNumber++,
      id: id,
      superType: superType,
      description: description,
      deprecationMessage: deprecationMessage,
    };
    registry.tokenTypeById[id] = superType;
    registry.tokenStylingSchema.properties[id] = createTokenStyleSchema(
      description,
      deprecationMessage
    );
    registry.typeHierarchy = Object.create(null);
    if (scopesToProbe) {
      registerTokenStyleDefault(id, scopesToProbe);
    }
    return id;
  }
  function registerTokenStyleDefault(selectorString, scopesToProbe) {
    try {
      let selector = parseTokenSelector(tokenClassificationRegistry, selectorString);
      tokenClassificationRegistry.tokenStylingDefaultRules.push({
        selector: selector,
        defaults: {
          scopesToProbe: scopesToProbe,
        },
      });
    } catch (error) {
      console.log(error);
    }
  }
  var tokenClassificationRegistry = new TokenClassificationRegistry();
  registerTokenType("comment", localize("comment", "Style for comments."), [["comment"]]);
  registerTokenType("string", localize("string", "Style for strings."), [["string"]]);
  registerTokenType("keyword", localize("keyword", "Style for keywords."), [["keyword.control"]]);
  registerTokenType("number", localize("number", "Style for numbers."), [["constant.numeric"]]);
  registerTokenType("regexp", localize("regexp", "Style for expressions."), [["constant.regexp"]]);
  registerTokenType("operator", localize("operator", "Style for operators."), [
    ["keyword.operator"],
  ]);
  registerTokenType("namespace", localize("namespace", "Style for namespaces."), [
    ["entity.name.namespace"],
  ]);
  registerTokenType("type", localize("type", "Style for types."), [
    ["entity.name.type"],
    ["support.type"],
  ]);
  registerTokenType("struct", localize("struct", "Style for structs."), [
    ["entity.name.type.struct"],
  ]);
  registerTokenType("class", localize("class", "Style for classes."), [
    ["entity.name.type.class"],
    ["support.class"],
  ]);
  registerTokenType("interface", localize("interface", "Style for interfaces."), [
    ["entity.name.type.interface"],
  ]);
  registerTokenType("enum", localize("enum", "Style for enums."), [["entity.name.type.enum"]]);
  registerTokenType("typeParameter", localize("typeParameter", "Style for type parameters."), [
    ["entity.name.type.parameter"],
  ]);
  registerTokenType("function", localize("function", "Style for functions"), [
    ["entity.name.function"],
    ["support.function"],
  ]);
  registerTokenType(
    "member",
    localize("member", "Style for member functions"),
    [],
    "method",
    "Deprecated use `method` instead"
  );
  registerTokenType("method", localize("method", "Style for method (member functions)"), [
    ["entity.name.function.member"],
    ["support.function"],
  ]);
  registerTokenType("macro", localize("macro", "Style for macros."), [
    ["entity.name.function.preprocessor"],
  ]);
  registerTokenType("variable", localize("variable", "Style for variables."), [
    ["variable.other.readwrite"],
    ["entity.name.variable"],
  ]);
  registerTokenType("parameter", localize("parameter", "Style for parameters."), [
    ["variable.parameter"],
  ]);
  registerTokenType("property", localize("property", "Style for properties."), [
    ["variable.other.property"],
  ]);
  registerTokenType("enumMember", localize("enumMember", "Style for enum members."), [
    ["variable.other.enummember"],
  ]);
  registerTokenType("event", localize("event", "Style for events."), [["variable.other.event"]]);
  registerTokenType("decorator", localize("decorator", "Style for decorators & annotations."), [
    ["entity.name.decorator"],
    ["entity.name.function"],
  ]);
  registerTokenType("label", localize("labels", "Style for labels. "), undefined);
  registerTokenModifier(
    tokenClassificationRegistry,
    "declaration",
    localize("declaration", "Style for all symbol declarations.")
  );
  registerTokenModifier(
    tokenClassificationRegistry,
    "documentation",
    localize("documentation", "Style to use for references in documentation.")
  );
  registerTokenModifier(
    tokenClassificationRegistry,
    "static",
    localize("static", "Style to use for symbols that are static.")
  );
  registerTokenModifier(
    tokenClassificationRegistry,
    "abstract",
    localize("abstract", "Style to use for symbols that are abstract.")
  );
  registerTokenModifier(
    tokenClassificationRegistry,
    "deprecated",
    localize("deprecated", "Style to use for symbols that are deprecated.")
  );
  registerTokenModifier(
    tokenClassificationRegistry,
    "modification",
    localize("modification", "Style to use for write accesses.")
  );
  registerTokenModifier(
    tokenClassificationRegistry,
    "async",
    localize("async", "Style to use for symbols that are async.")
  );
  registerTokenModifier(
    tokenClassificationRegistry,
    "readonly",
    localize("readonly", "Style to use for symbols that are read-only.")
  );
  registerTokenStyleDefault("variable.readonly", [["variable.other.constant"]]);
  registerTokenStyleDefault("property.readonly", [["variable.other.constant.property"]]);
  registerTokenStyleDefault("type.defaultLibrary", [["support.type"]]);
  registerTokenStyleDefault("class.defaultLibrary", [["support.class"]]);
  registerTokenStyleDefault("interface.defaultLibrary", [["support.class"]]);
  registerTokenStyleDefault("variable.defaultLibrary", [
    ["support.variable"],
    ["support.other.variable"],
  ]);
  registerTokenStyleDefault("variable.defaultLibrary.readonly", [["support.constant"]]);
  registerTokenStyleDefault("property.defaultLibrary", [["support.variable.property"]]);
  registerTokenStyleDefault("property.defaultLibrary.readonly", [["support.constant.property"]]);
  registerTokenStyleDefault("function.defaultLibrary", [["support.function"]]);
  registerTokenStyleDefault("member.defaultLibrary", [["support.function"]]);
  return tokenClassificationRegistry;
}
function createTokenStyleSchema(description, deprecationMessage) {
  return {
    description: description,
    deprecationMessage: deprecationMessage,
    defaultSnippets: [
      {
        body: "${1:#ff0000}",
      },
    ],
    anyOf: [
      {
        type: "string",
        format: "color-hex",
      },
      {
        $ref: "#/definitions/style",
      },
    ],
  };
}
function registerLegacyThemeColor(key, entry) {
  var entries = legacyThemeColorMap[key];
  if (!entries) {
    legacyThemeColorMap[key] = entries = [];
  }
  entries.push(entry);
}
function getThemeTypeFromUiTheme(uiTheme) {
  switch (uiTheme) {
    case "vs":
      return "light";
    case "vs-dark":
      return "dark";
    case "hc-black":
      return "hcDark";
    case "hc-light":
      return "hcLight";
  }
}
function parseThemeColor(colorString) {
  try {
    return Color.Format.CSS.parse(colorString) || Color.fromHex(colorString);
  } catch {
    return Color.fromHex(colorString);
  }
}
function getElementAxisSize(current, axis) {
  return axis === 0 ? current.offsetWidth : current.offsetHeight;
}
function computeSizePercent(size, unit, containerSize) {
  return unit === "%"
    ? Math.round(size)
    : containerSize > 0
      ? Math.round((size / containerSize) * 100)
      : undefined;
}
function computeSplitPaneSize(strategy, rawSizePixels, containerSize, constraints) {
  var minSize = constraints.minSize,
    maxAllowedSize = constraints.minFillSize,
    currentSize = constraints.maxSize;
  constraints = strategy.for === "first" ? 1 : -1;
  maxAllowedSize =
    containerSize > 0
      ? Math.max(0, Math.min(containerSize - maxAllowedSize - 1, currentSize ?? Infinity))
      : Infinity;
  currentSize = strategy.unit === "%" ? (strategy.size / 100) * containerSize : strategy.size;
  currentSize =
    containerSize > 0 ? Math.min(maxAllowedSize, Math.max(minSize, currentSize)) : currentSize;
  rawSizePixels = currentSize + constraints * rawSizePixels;
  var size =
    containerSize > 0 ? Math.min(maxAllowedSize, Math.max(minSize, rawSizePixels)) : rawSizePixels;
  return {
    strategy:
      strategy.unit === "%"
        ? {
            size: containerSize > 0 ? (size / containerSize) * 100 : strategy.size,
            for: strategy.for,
            unit: "%",
          }
        : {
            size: size,
            for: strategy.for,
            unit: "px",
          },
    clampedDelta: (size - currentSize) / constraints,
    rawSizePixels: rawSizePixels,
    minSizePixels: containerSize > 0 ? Math.min(minSize, maxAllowedSize) : minSize,
  };
}
export function useCloseInTabSidebar() {
  return React.useContext(InTabSidebarCloseContext);
}
function safeParseUrl(url) {
  try {
    return new URL(url);
  } catch {}
}
function sanitizeSidecarSubpath(subpath) {
  if (!(
    typeof subpath !== "string" ||
    subpath.length > 8192 ||
    /[?#\\\x00-\x1f\x7f]/.test(subpath)
  )) {
    subpath = trimSlashes(subpath);
    if (subpath === "") return "";
    for (let segment of subpath.split("/")) {
      if (segment === "" || segment === "." || segment === "..") return;
      let decoded;
      try {
        decoded = decodeURIComponent(segment);
      } catch {
        return;
      }
      if (
        /[\\\x00-\x1f\x7f]/.test(decoded) ||
        decoded.split("/").some((item) => item === "." || item === "..")
      )
        return;
      if (segment.startsWith("~q="))
        for (let [paramKey] of new URLSearchParams(
          segment.slice(3).replace(/%2F/gi, "/").replace(/%25/g, "%")
        ))
          if (RESERVED_SIDECAR_QUERY_PARAMS.has(paramKey)) return;
    }
    return subpath;
  }
}
function extractInitSubpath(url) {
  url = safeParseUrl(url)?.searchParams.get("initSubpath") ?? "";
  return sanitizeSidecarSubpath(url) ?? "";
}
function getIframeWindowAndOrigin(current) {
  var origin = current?.src ? safeParseUrl(current.src)?.origin : undefined;
  return current?.contentWindow && origin && origin !== "null"
    ? {
        win: current.contentWindow,
        origin: origin,
      }
    : undefined;
}
function useSidecarIframeUrlSync(iframeRef, current2, src, visible, enabled, cfg) {
  var loaded = current2 > 0,
    hasConfig = cfg !== undefined,
    current = sanitizeSidecarSubpath(cfg?.subpath ?? "") ?? "",
    onSubpathChange = cfg?.onSubpathChange,
    subpathRef = React.useRef(current || extractInitSubpath(src)),
    ref = React.useRef(false),
    currentRef = React.useRef(null),
    ref2 = React.useRef(0),
    ref3 = React.useRef(false),
    latestRef4 = useLatestRef4({
      enabled: enabled,
      loaded: loaded,
      visible: visible,
      hostSub: current,
      cfg: cfg,
    });
  React.useEffect(() => {
    if (enabled) {
      var handleMessage = (event) => {
        var latestState = getIframeWindowAndOrigin(iframeRef.current);
        if (
          latestState &&
          event.source === latestState.win &&
          event.origin === latestState.origin
        ) {
          latestState = latestRef4.current;
          if (event.data?.type === "sidecar-url-change") {
            event = event.data.payload;
            if (typeof event?.subpath === "string") {
              var subpath = sanitizeSidecarSubpath(event.subpath);
              event =
                subpath !== undefined
                  ? {
                      subpath: subpath,
                      replace: !!event.replace,
                    }
                  : undefined;
            } else event = undefined;
            if (event) {
              subpathRef.current = event.subpath;
              ref3.current = false;
              if (
                latestState.visible &&
                latestState.loaded &&
                latestState.cfg &&
                ref.current &&
                event.subpath !== (currentRef.current ?? latestState.hostSub)
              ) {
                currentRef.current = event.subpath;
                latestState.cfg.onSubpathChange?.(event.subpath, {
                  replace: event.replace,
                });
              }
            }
          } else if (
            event.data?.type === "sidecar-history-step" &&
            ((event = event.data.payload?.delta),
            (event = typeof event === "number" && Number.isFinite(event) ? Math.trunc(event) : 0),
            (event = event === 0 ? undefined : Math.max(-50, Math.min(50, event))),
            latestState.visible &&
              latestState.loaded &&
              latestState.cfg &&
              ref.current &&
              event !== undefined)
          )
            latestState.cfg.onHistoryStep?.(event);
        }
      };
      window.addEventListener("message", handleMessage);
      return () => window.removeEventListener("message", handleMessage);
    }
  }, [enabled, latestRef4, iframeRef]);
  React.useEffect(() => {
    if (current2 === 0) {
      ref.current = false;
      currentRef.current = null;
      ref2.current = 0;
      ref3.current = false;
    } else {
      if (ref2.current > 0 && current2 !== ref2.current) ref3.current = true;
      ref2.current = current2;
      if (enabled && visible && hasConfig) {
        var postHostUrlChange = (subpath) => {
          var iframeWindowAndOrigin = getIframeWindowAndOrigin(iframeRef.current);
          iframeWindowAndOrigin?.win.postMessage(
            {
              type: "host-url-change",
              payload: {
                subpath: subpath,
              },
            },
            iframeWindowAndOrigin.origin
          );
        };
        if (ref3.current) {
          ref3.current = false;
          ref.current = true;
          currentRef.current = null;
          subpathRef.current = current;
          postHostUrlChange(current);
        } else {
          if (ref.current) {
            if (current !== currentRef.current && current !== subpathRef.current) {
              subpathRef.current = current;
              postHostUrlChange(current);
            }
            currentRef.current = null;
          } else {
            ref.current = true;
            if (current !== "" && subpathRef.current !== current) {
              subpathRef.current = current;
              postHostUrlChange(current);
            } else {
              if (current === "" && subpathRef.current !== "") {
                currentRef.current = subpathRef.current;
                onSubpathChange?.(subpathRef.current, {
                  replace: true,
                });
              }
            }
          }
        }
      } else {
        ref.current = false;
        currentRef.current = null;
      }
    }
  }, [enabled, hasConfig, current, current2, onSubpathChange, iframeRef, visible]);
  return React.useCallback(
    (url) => {
      var hostSub = latestRef4.current.hostSub || extractInitSubpath(url);
      subpathRef.current = hostSub;
      ref.current = false;
      currentRef.current = null;
      ref2.current = 0;
      ref3.current = false;
      var resultUrl;
      if (latestRef4.current.enabled) {
        if ((resultUrl = safeParseUrl(url))) {
          resultUrl.searchParams.set("urlSync", "1");
          if ((url = hostSub !== undefined ? sanitizeSidecarSubpath(hostSub) : "")) {
            resultUrl.searchParams.set("initSubpath", url);
          } else {
            resultUrl.searchParams.delete("initSubpath");
          }
          resultUrl = resultUrl.toString();
        } else {
          resultUrl = url;
        }
      } else {
        resultUrl = url;
      }
      return resultUrl;
    },
    [latestRef4]
  );
}
function isStringWithinLength(value, maxLength) {
  return typeof value === "string" && value.length <= maxLength;
}
function useIframeAddArtifactComment(iframeRef) {
  var dispatch = useDispatch(),
    getPanelScope = useGetPanelScope();
  React.useEffect(() => {
    var handleMessage = (comment) => {
      var pageTitle = iframeRef.current,
        startLine;
      if (
        (startLine = pageTitle?.contentWindow != null && comment.source === pageTitle.contentWindow)
      ) {
        startLine = comment.origin;
        a: {
          try {
            var { origin: content } = new URL(pageTitle.src);
            var uri = content === "null" ? undefined : content;
            break a;
          } catch {}
          uri = undefined;
        }
        startLine = startLine === uri;
      }
      if (startLine && comment.data?.type === "add-artifact-comment") {
        a: {
          uri = comment.data.payload;
          if (typeof uri === "object" && uri !== null) {
            comment = uri.comment;
            var afterText2 = uri.selection;
            pageTitle = uri.pageTitle;
            uri = normalizeLocalFileUri(uri.uri);
            b: {
              if (typeof afterText2 === "object" && afterText2 !== null) {
                content = afterText2.content;
                startLine = afterText2.startLine;
                var endLine = afterText2.endLine,
                  beforeText2 = afterText2.beforeText;
                afterText2 = afterText2.afterText;
                if (
                  isStringWithinLength(content, 1e5) &&
                  (beforeText2 === undefined || isStringWithinLength(beforeText2, 1e5)) &&
                  (afterText2 === undefined || isStringWithinLength(afterText2, 1e5))
                ) {
                  afterText2 = {
                    content: content,
                    ...(beforeText2 !== undefined && {
                      beforeText: beforeText2,
                    }),
                    ...(afterText2 !== undefined && {
                      afterText: afterText2,
                    }),
                  };
                  if (startLine === undefined && endLine === undefined) {
                    content = content.trim() ? afterText2 : undefined;
                    break b;
                  }
                  if (!(
                    !(
                      Number.isSafeInteger(startLine) &&
                      startLine >= 1 &&
                      startLine <= 1e7 &&
                      Number.isSafeInteger(endLine) &&
                      endLine >= 1 &&
                      endLine <= 1e7
                    ) ||
                    endLine < startLine ||
                    endLine - startLine > 1e5
                  )) {
                    content = {
                      ...afterText2,
                      startLine: startLine,
                      endLine: endLine,
                    };
                    break b;
                  }
                }
              }
              content = undefined;
            }
            if (
              uri !== undefined &&
              isStringWithinLength(comment, 1e4) &&
              comment.trim() &&
              content &&
              (pageTitle === undefined || isStringWithinLength(pageTitle, 1e3))
            ) {
              comment = {
                uri: uri,
                comment: comment,
                selection: content,
                ...(pageTitle && {
                  pageTitle: pageTitle,
                }),
              };
              break a;
            }
          }
          comment = undefined;
        }
        startLine = comment;
        pageTitle = getPanelScopeKey2(getPanelScope());
        if (startLine && pageTitle) {
          uri = comment = startLine.uri;
          content = startLine.comment;
          var afterText = startLine.selection;
          startLine = startLine.pageTitle;
          endLine = afterText.content;
          afterText2 = afterText.startLine;
          beforeText2 = afterText.endLine;
          let beforeText = afterText.beforeText ?? "";
          afterText = afterText.afterText ?? "";
          let hasLineRange = afterText2 !== undefined && beforeText2 !== undefined;
          pageTitle = {
            id: generateUuid(),
            cascadeId: pageTitle,
            ari: createArtifactRef(uri),
            artifactSelection: create(codeiumCommonPb.ArtifactSelectionSchema, {
              selection: {
                case: "textSelection",
                value: create(codeiumCommonPb.TextSelectionSchema, {
                  startLine: hasLineRange ? afterText2 - 1 : 0,
                  endLine: hasLineRange ? beforeText2 : 0,
                  content: endLine,
                  beforeText: beforeText,
                  afterText: afterText,
                }),
              },
            }),
            comment: content,
            pageTitle: startLine,
            initialPositioning: {
              beforeText: beforeText,
              afterText: afterText,
              startLine: hasLineRange ? afterText2 : 0,
              endLine: hasLineRange ? beforeText2 : 0,
              textSelection: endLine,
            },
          };
          dispatch(
            updateArtifactComments({
              type: "deltaComments",
              artifactSourceUri: comment,
              toAdd: [pageTitle],
            })
          );
        }
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [dispatch, getPanelScope, iframeRef]);
}
function useIframeCredentialRefresh(iframeRef) {
  var commandsService = useCommandsService();
  React.useEffect(() => {
    if (commandsService) {
      var handleMessage = (event) => {
        if (
          iframeRef.current?.contentWindow != null &&
          event.source === iframeRef.current.contentWindow &&
          event.data?.type === "request-credential-refresh" &&
          commandsService.hasHandler("refreshGcert")
        ) {
          commandsService.executeCommand("refreshGcert");
        }
      };
      window.addEventListener("message", handleMessage);
      return () => {
        window.removeEventListener("message", handleMessage);
      };
    }
  }, [commandsService, iframeRef]);
}
function useSyncIframeTheme(iframeRef, iframeLoaded) {
  var selector = useSelector(selectColorTheme),
    activeCustomThemeSeeds = useActiveCustomThemeSeeds();
  React.useEffect(() => {
    if (iframeLoaded && iframeRef.current && selector) {
      let cssVariables = {};
      if (typeof document !== "undefined") {
        var computedStyle = getComputedStyle(document.documentElement);
        for (var cssVar of SIDECAR_THEME_CSS_VARS) {
          let varValue = computedStyle.getPropertyValue(cssVar)?.trim();
          if (varValue) {
            cssVariables[cssVar] = varValue;
          }
        }
        if (!cssVariables["--accent"] && cssVariables["--primary"]) {
          cssVariables["--accent"] = cssVariables["--primary"];
        }
      }
      for (let [targetVar, fallback] of Object.entries(VSCODE_CSS_VAR_FALLBACKS)) {
        computedStyle = targetVar;
        cssVar = fallback;
        if (cssVariables[computedStyle] !== undefined) continue;
        if ((cssVar = cssVar.startsWith("--") ? cssVariables[cssVar] : cssVar)) {
          cssVariables[computedStyle] = cssVar;
        }
      }
      iframeRef.current.contentWindow?.postMessage(
        {
          type: "theme-change",
          payload: {
            theme: selector.label,
            themeType: selector.type,
            cssVariables: cssVariables,
          },
        },
        "*"
      );
    }
  }, [iframeLoaded, selector, activeCustomThemeSeeds, iframeRef]);
}
function SidecarIframeBridges({ iframeRef: iframeRef, iframeLoaded: iframeLoaded, url: url }) {
  useSyncIframeTheme(iframeRef, iframeLoaded);
  useIframeKeybindingBridge(iframeRef, iframeLoaded, {
    acceptSidecarKeyEvents: true,
  });
  useSyncIframeWorkspaceChange(iframeRef, iframeLoaded, url);
  useIframeToggleAuxPaneListener(iframeRef);
  useIframeAddArtifactComment(iframeRef);
  useIframeCredentialRefresh(iframeRef);
  return <></>;
}
export function useLaunchMcpApp({
  serverName: serverName,
  toolName: toolName,
  argumentsJson: argumentsJson,
  cascadeId: cascadeId,
  surface: surface,
  skip = false,
  onLaunched: onLaunched,
}) {
  var { launchMcpApp: launchMcpApp } = useAgentServiceContext(),
    [state, setState] = React.useState({
      status: "loading",
    }),
    ref = React.useRef(onLaunched),
    logMcpAppEvent = useLogMcpAppEvent(),
    recordError = useRecordError(),
    ref2 = React.useRef({
      logMcpAppEvent: logMcpAppEvent,
      recordError: recordError,
      surface: surface,
    });
  React.useEffect(() => {
    ref.current = onLaunched;
    ref2.current = {
      logMcpAppEvent: logMcpAppEvent,
      recordError: recordError,
      surface: surface,
    };
  });
  React.useEffect(() => {
    if (!skip && launchMcpApp) {
      var cancelled = false;
      setState({
        status: "loading",
      });
      launchMcpApp(serverName, toolName, argumentsJson, cascadeId).then(
        ({ callToolResultJson: callToolResultJson }) => {
          if (!cancelled) {
            setState({
              status: "ready",
              callToolResultJson: callToolResultJson,
            });
            ref.current?.(callToolResultJson);
          }
        },
        (error) => {
          if (!cancelled) {
            let telemetry = ref2.current;
            telemetry.logMcpAppEvent(
              "mcp_app_load_failed",
              {
                serverName: serverName,
                surface: telemetry.surface,
                conversationId: cascadeId,
              },
              "launch"
            );
            telemetry.recordError(uiErrorIds.MCP_APP_LAUNCH_FAILED, error);
            setState({
              status: "error",
              message: error instanceof Error ? error.message : String(error),
            });
          }
        }
      );
      return () => {
        cancelled = true;
      };
    }
  }, [skip, launchMcpApp, serverName, toolName, argumentsJson, cascadeId]);
  return skip || !launchMcpApp ? undefined : state;
}
function registerMcpAppFileGrant(resources, grant) {
  var name = UriUtils.basename(parseUri(grant.fileUri)),
    resourceUri = `antigravity-file://${generateUuid2()}/${encodeURIComponent(name)}`;
  resources.grants.set(resourceUri, {
    ...grant,
  });
  return {
    name: name,
    resourceUri: resourceUri,
  };
}
export function getMcpToolTitle(tool) {
  return tool.title || tool.toolName;
}
export function createMcpAppViewTab(item, invocation) {
  return {
    type: "mcpAppView",
    mcpAppView: {
      serverName: item.serverName,
      toolName: item.toolName,
      resourceUri: item.resourceUri,
      title: getMcpToolTitle(item),
      invocation: invocation,
    },
  };
}
export function getMcpAppViewId(item) {
  return `mcp-app/${encodeURIComponent(item.serverName)}/${encodeURIComponent(item.toolName)}`;
}
function useIsMcpAppFileWritable(fileUri, conversationId) {
  var isLocalConversation = useIsLocalConversation(conversationId);
  return React.useMemo(
    () =>
      isLocalConversation &&
      parseUri(fileUri).scheme === "file" &&
      !isRemoteBrainArtifactUri(fileUri),
    [isLocalConversation, fileUri]
  );
}
function getMcpAppToolEntrypoints(mcpAppServerStates, entrypointType) {
  var results = [];
  for (let serverState of mcpAppServerStates) {
    mcpAppServerStates = serverState.spec;
    if (
      !mcpAppServerStates ||
      mcpAppServerStates.disabled ||
      serverState.status !== cortexPb.McpServerStatus.READY
    )
      continue;
    let set = new Set(mcpAppServerStates.disabledTools),
      enabledTools =
        mcpAppServerStates.enabledTools.length > 0
          ? new Set(mcpAppServerStates.enabledTools)
          : undefined;
    for (let tool of serverState.tools) {
      if (set.has(tool.name) || (enabledTools && !enabledTools.has(tool.name))) continue;
      let toolUiMeta = serverState.toolUiMeta[tool.name],
        entrypoint = toolUiMeta?.entrypoints.find(
          (entrypoint) => entrypoint.type === entrypointType
        );
      if (toolUiMeta?.resourceUri && entrypoint) {
        results.push({
          tool: {
            serverName: mcpAppServerStates.serverName,
            toolName: tool.name,
            resourceUri: toolUiMeta.resourceUri,
            ...(entrypoint.title
              ? {
                  title: entrypoint.title,
                }
              : {}),
          },
          entrypoint: entrypoint,
        });
      }
    }
  }
  return results;
}
function getMcpAppToolsByEntrypoint(mcpAppServerStates, entrypointType) {
  return getMcpAppToolEntrypoints(mcpAppServerStates, entrypointType).map(({ tool: tool }) => tool);
}
function findMcpFileToolByExtension(mcpAppFileTools, extension) {
  return extension
    ? mcpAppFileTools.find((item) => item.fileExtensions.includes(extension))
    : undefined;
}
export function useGlobalMcpApps() {
  return useMcpAppsByEntrypoint(cortexPb.McpAppEntrypointType.GLOBAL);
}
function useMcpAppFileTools() {
  var mcpAppServerStates = useMcpAppServerStates();
  return React.useMemo(() => {
    if (mcpAppServerStates) {
      var fileTools = [];
      for (let { tool: tool, entrypoint: entrypoint } of getMcpAppToolEntrypoints(
        mcpAppServerStates,
        cortexPb.McpAppEntrypointType.FILE
      )) {
        if (entrypoint.fileExtensions.length > 0)
          fileTools.push({
            ...tool,
            fileExtensions: [...entrypoint.fileExtensions],
          });
      }
    } else fileTools = EMPTY_MCP_FILE_TOOLS;
    return fileTools.length > 0 ? fileTools : EMPTY_MCP_FILE_TOOLS;
  }, [mcpAppServerStates]);
}
function useMcpAppFileToolForExtension(extension) {
  var mcpAppFileTools = useMcpAppFileTools();
  return React.useMemo(
    () => findMcpFileToolByExtension(mcpAppFileTools, extension),
    [mcpAppFileTools, extension]
  );
}
export function useMcpAppsByEntrypoint(entrypointType) {
  var mcpAppServerStates = useMcpAppServerStates();
  return React.useMemo(() => {
    var tools = mcpAppServerStates
      ? getMcpAppToolsByEntrypoint(mcpAppServerStates, entrypointType)
      : EMPTY_MCP_APP_TOOLS;
    return tools.length > 0 ? tools : EMPTY_MCP_APP_TOOLS;
  }, [mcpAppServerStates, entrypointType]);
}
function useMcpAppServerStates() {
  var { launchMcpApp: launchMcpApp, getMcpAppResource: getMcpAppResource } =
      useAgentServiceContext(),
    { states: states } = useMcpServerStates();
  return launchMcpApp && getMcpAppResource ? states : undefined;
}
export function useCustomFileViewer(extension) {
  var view = useSidecarViewForExtension(extension),
    tool = useMcpAppFileToolForExtension(extension);
  return React.useMemo(() => {
    if (view)
      return {
        kind: "sidecar",
        view: view,
      };
    if (tool)
      return {
        kind: "mcpApp",
        tool: tool,
      };
  }, [view, tool]);
}
function getSelectionStartLineNumber(current) {
  var selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  selection = selection.getRangeAt(0);
  if (selection.collapsed || !current) return null;
  for (selection = selection.startContainer; selection && selection !== current;) {
    if (selection.nodeType === Node.ELEMENT_NODE) {
      let element = selection;
      if (element.hasAttribute("data-line-start")) {
        current = Number(element.getAttribute("data-line-start"));
        return Number.isNaN(current) ? null : current;
      }
    }
    selection = selection.parentNode;
  }
  return null;
}
export function getTextOffsetInNode(rootNode, targetNode, targetOffset) {
  var totalOffset = 0;
  for (rootNode = [rootNode]; rootNode.length > 0;) {
    let node = rootNode.pop();
    if (node === targetNode) {
      totalOffset += targetOffset;
      break;
    }
    if (node.nodeType === Node.TEXT_NODE) totalOffset += node.textContent?.length ?? 0;
    else for (let g = node.childNodes.length - 1; g >= 0; g--) rootNode.push(node.childNodes[g]);
  }
  return totalOffset;
}
export function resolveTextOffset(node, targetOffset) {
  for (var accumulatedOffset = 0, stack = [node]; stack.length > 0;) {
    let node2 = stack.pop();
    node = node2;
    if (node2.nodeType === Node.TEXT_NODE) {
      var textLength = node2.textContent?.length ?? 0;
      if (accumulatedOffset + textLength >= targetOffset)
        return {
          node: node2,
          offset: Math.max(0, Math.min(targetOffset - accumulatedOffset, textLength)),
        };
      accumulatedOffset += textLength;
    } else
      for (textLength = node2.childNodes.length - 1; textLength >= 0; textLength--)
        stack.push(node2.childNodes[textLength]);
  }
  return {
    node: node,
    offset: node.textContent?.length ?? 0,
  };
}
function pushCommentLineHighlightRange(
  ranges,
  startCol,
  endCol,
  endLine,
  textSelection,
  lineNumber
) {
  if (!(lineNumber < endCol || lineNumber > endLine))
    if (endCol === endLine) {
      startCol = startCol.indexOf(textSelection);
      if (startCol !== -1)
        ranges.push({
          startCol: startCol,
          endCol: startCol + textSelection.length,
        });
      else
        ranges.push({
          startCol: undefined,
          endCol: undefined,
        });
    } else if (lineNumber === endCol) {
      endCol = 0;
      for (endLine = 0; endLine < startCol.length; endLine++) {
        lineNumber = startCol.slice(endLine);
        if (textSelection.startsWith(lineNumber)) {
          endCol = endLine;
          break;
        }
      }
      ranges.push({
        startCol: endCol,
        endCol: undefined,
      });
    } else if (lineNumber === endLine) {
      endCol = startCol.length;
      for (endLine = startCol.length; endLine > 0; endLine--) {
        lineNumber = startCol.slice(0, endLine);
        if (textSelection.endsWith(lineNumber)) {
          endCol = endLine;
          break;
        }
      }
      ranges.push({
        startCol: undefined,
        endCol: endCol,
      });
    } else
      ranges.push({
        startCol: undefined,
        endCol: undefined,
      });
}
function compareLineColPositions(posA, posB) {
  return posA.line !== posB.line ? posA.line - posB.line : posA.col - posB.col;
}
function resolveCursorKeyMotion(key, modifiers, isMac) {
  if ((isMac ? modifiers.alt : modifiers.ctrl) && (key === "ArrowLeft" || key === "ArrowRight"))
    return {
      kind: "wordMove",
      delta: key === "ArrowRight" ? 1 : -1,
    };
  if (isMac && modifiers.meta)
    switch (key) {
      case "ArrowLeft":
        return {
          kind: "lineEdge",
          edge: "start",
        };
      case "ArrowRight":
        return {
          kind: "lineEdge",
          edge: "end",
        };
      case "ArrowUp":
        return {
          kind: "documentEdge",
          edge: "start",
        };
      case "ArrowDown":
        return {
          kind: "documentEdge",
          edge: "end",
        };
    }
  return isMac || !modifiers.ctrl || (key !== "Home" && key !== "End")
    ? (CURSOR_KEY_MOTION_MAP[key] ?? null)
    : {
        kind: "documentEdge",
        edge: key === "Home" ? "start" : "end",
      };
}
function isWordChar(char) {
  return /\w/.test(char);
}
function findNextWordEndCol(line, col) {
  var length = line.length;
  for (col = Math.min(Math.max(col, 0), length); col < length && !isWordChar(line[col]);) col++;
  for (; col < length && isWordChar(line[col]);) col++;
  return col;
}
function findPrevWordStartCol(line, col) {
  for (col = Math.min(Math.max(col, 0), line.length); col > 0 && !isWordChar(line[col - 1]);) col--;
  for (; col > 0 && isWordChar(line[col - 1]);) col--;
  return col;
}
function getWordSpanAtCol(line, col) {
  var length = line.length;
  if (length === 0)
    return {
      start: 0,
      end: 0,
    };
  var end = Math.min(Math.max(col, 0), length);
  if (end >= length || (!isWordChar(line[end]) && end > 0 && isWordChar(line[end - 1]))) {
    --end;
  }
  col = isWordChar(line[end]);
  for (var start = end; start > 0 && isWordChar(line[start - 1]) === col;) start--;
  for (end += 1; end < length && isWordChar(line[end]) === col;) end++;
  return {
    start: start,
    end: end,
  };
}
function computeNextCursorPosition(col, next, line, getLineText, preferredCol) {
  switch (col.kind) {
    case "verticalMove":
      line = Math.min(line, Math.max(1, next.line + col.delta));
      next = preferredCol ?? next.col;
      return {
        next: {
          line: line,
          col: Math.min(next, getLineText(line).length),
        },
        preferredCol: next,
      };
    case "horizontalMove":
      if (col.delta < 0)
        return next.col > 0
          ? {
              next: {
                line: next.line,
                col: next.col - 1,
              },
              preferredCol: null,
            }
          : next.line > 1
            ? ((next = next.line - 1),
              {
                next: {
                  line: next,
                  col: getLineText(next).length,
                },
                preferredCol: null,
              })
            : {
                next: next,
                preferredCol: null,
              };
      getLineText = getLineText(next.line).length;
      return next.col < getLineText
        ? {
            next: {
              line: next.line,
              col: next.col + 1,
            },
            preferredCol: null,
          }
        : next.line < line
          ? {
              next: {
                line: next.line + 1,
                col: 0,
              },
              preferredCol: null,
            }
          : {
              next: next,
              preferredCol: null,
            };
    case "wordMove":
      preferredCol = getLineText(next.line);
      if (col.delta > 0) {
        col = findNextWordEndCol(preferredCol, next.col);
        return col !== next.col
          ? {
              next: {
                line: next.line,
                col: col,
              },
              preferredCol: null,
            }
          : next.line < line
            ? ((next = next.line + 1),
              {
                next: {
                  line: next,
                  col: findNextWordEndCol(getLineText(next), 0),
                },
                preferredCol: null,
              })
            : {
                next: next,
                preferredCol: null,
              };
      }
      line = findPrevWordStartCol(preferredCol, next.col);
      return line !== next.col
        ? {
            next: {
              line: next.line,
              col: line,
            },
            preferredCol: null,
          }
        : next.line > 1
          ? ((next = next.line - 1),
            (getLineText = getLineText(next)),
            {
              next: {
                line: next,
                col: findPrevWordStartCol(getLineText, getLineText.length),
              },
              preferredCol: null,
            })
          : {
              next: next,
              preferredCol: null,
            };
    case "lineEdge":
      return {
        next: {
          line: next.line,
          col: col.edge === "start" ? 0 : getLineText(next.line).length,
        },
        preferredCol: null,
      };
    case "documentEdge":
      return col.edge === "start"
        ? {
            next: {
              line: 1,
              col: 0,
            },
            preferredCol: null,
          }
        : {
            next: {
              line: line,
              col: getLineText(line).length,
            },
            preferredCol: null,
          };
    default:
      return {
        next: next,
        preferredCol: preferredCol,
      };
  }
}
export function findIdentifierMatchesInLine(lineText, identifier) {
  if (!lineText || !identifier || lineText.length > 4096) return [];
  for (
    var matches = [], startCol = 0;
    startCol <= lineText.length - identifier.length && matches.length < 64;
  ) {
    startCol = lineText.indexOf(identifier, startCol);
    if (startCol === -1) break;
    let endCol = startCol + identifier.length,
      isStartBoundary = startCol === 0 || !IDENTIFIER_CHAR_REGEX.test(lineText[startCol - 1]),
      isEndBoundary = endCol === lineText.length || !IDENTIFIER_CHAR_REGEX.test(lineText[endCol]);
    if (isStartBoundary && isEndBoundary) {
      matches.push({
        startCol: startCol,
        endCol: endCol,
      });
    }
    startCol += 1;
  }
  return matches;
}
export function normalizeFileUri(uri) {
  uri = stripUriFragment(uri);
  return uri.startsWith("/") && !uri.startsWith("//") ? `file://${uri}` : uri;
}
export function getIdentifierAtColumn(word, col, endCol) {
  if (!word || col < 0 || col > word.length) return null;
  endCol = endCol?.allowPreviousChar ?? true;
  endCol = col < word.length && IDENTIFIER_CHAR_REGEX.test(word[col]) ? col : endCol ? col - 1 : -1;
  if (endCol < 0 || !IDENTIFIER_CHAR_REGEX.test(word[endCol])) return null;
  for (col = endCol; col > 0 && IDENTIFIER_CHAR_REGEX.test(word[col - 1]);) col--;
  for (endCol += 1; endCol < word.length && IDENTIFIER_CHAR_REGEX.test(word[endCol]);) endCol++;
  word = word.slice(col, endCol);
  return IDENTIFIER_REGEX.test(word)
    ? {
        word: word,
        startCol: col,
        endCol: endCol,
      }
    : null;
}
export function getCodePositionFromPoint(line, clientX, clientY, col) {
  if (!line) return null;
  var caretOffset = document,
    caretPosition = caretOffset.caretPositionFromPoint?.(clientX, clientY),
    caretRange = caretPosition ? null : caretOffset.caretRangeFromPoint?.(clientX, clientY);
  clientY = caretPosition?.offsetNode ?? caretRange?.startContainer ?? null;
  caretOffset = caretPosition?.offset ?? caretRange?.startOffset ?? 0;
  var targetElement = clientY instanceof HTMLElement ? clientY : (clientY?.parentElement ?? null),
    lineElement = targetElement?.closest("[data-line-number]");
  if (!clientY || !lineElement || !line.contains(lineElement)) return null;
  line = Number(lineElement.getAttribute("data-line-number") || "1");
  lineElement = getLineContentElement(lineElement);
  targetElement =
    clientY.nodeType === Node.TEXT_NODE && !targetElement?.closest('button, [role="button"]');
  if (!lineElement?.contains(clientY) || !targetElement)
    return {
      line: line,
      col: col(line).length,
      exactTextHit: false,
      allowPreviousChar: false,
    };
  col = getTextOffsetInNode(lineElement, clientY, caretOffset);
  caretPosition = caretPosition?.getClientRect?.() ?? caretRange?.getBoundingClientRect?.() ?? null;
  caretRange = document.createRange();
  caretRange.selectNodeContents(clientY);
  caretRange = caretRange.getBoundingClientRect();
  caretRange =
    (caretRange.width > 0 || caretRange.height > 0) &&
    (clientX < caretRange.left - 2 || clientX > caretRange.right + 2);
  clientY =
    caretOffset >= (clientY.textContent?.length ?? 0) &&
    col >= (lineElement.textContent?.length ?? 0) &&
    (!caretPosition || clientX > caretPosition.right + 1);
  return {
    line: line,
    col: col,
    exactTextHit: !(
      (caretPosition !== null &&
        (caretPosition.width > 0 || caretPosition.height > 0 || caretPosition.right > 0) &&
        (clientX < caretPosition.left - 14 || clientX > caretPosition.right + 14)) ||
      caretRange ||
      clientY
    ),
    allowPreviousChar: !(
      caretPosition !== null &&
      (caretPosition.width > 0 || caretPosition.height > 0) &&
      clientX >= caretPosition.left
    ),
  };
}
export function getLineRangeBoundingRect(current, line, rect, endCol) {
  current = getLineContentElement(current?.querySelector(`[data-line-number="${line}"]`));
  if (!current) return null;
  line = resolveTextOffset(current, rect);
  rect = resolveTextOffset(current, Math.max(rect, endCol));
  endCol = document.createRange();
  endCol.setStart(line.node, line.offset);
  endCol.setEnd(rect.node, rect.offset);
  rect = endCol.getBoundingClientRect();
  current = rect.width > 0 || rect.height > 0 ? rect : current.getBoundingClientRect();
  var [width, height] = [Math.max(1, current.width), Math.max(1, current.height)];
  return {
    left: current.left,
    top: current.top,
    width: width,
    height: height,
  };
}
export function usePeekReferencesPanel(options) {
  var getReferences = useLspReferences(),
    [panelState, setPanelState] = React.useState(null),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef({
      ...options,
      getReferences: getReferences,
      panelState: panelState,
    });
  React.useLayoutEffect(() => {
    ref3.current = {
      ...options,
      getReferences: getReferences,
      panelState: panelState,
    };
  });
  var closeReferences = React.useCallback(() => {
    ref2.current?.abort();
    ref2.current = null;
    setPanelState(null);
    if (document.hasFocus()) {
      ref3.current.parentRef.current?.focus({
        preventScroll: true,
      });
    }
  }, []);
  React.useEffect(() => {
    ref2.current?.abort();
    ref2.current = null;
    setPanelState(null);
    return () => {
      ref2.current?.abort();
    };
  }, [options.enabled, options.fileUri]);
  var openReferencesAt = React.useCallback(async (position) => {
      let latestState = ref3.current;
      if (latestState.enabled && latestState.getReferences) {
        var identifierAtColumn = getIdentifierAtColumn(
          latestState.getLineText(position.line),
          position.col
        );
        if (identifierAtColumn) {
          latestState.onBeforeOpen?.();
          if (document.hasFocus() && document.activeElement?.closest('[role="menu"]')) {
            latestState.parentRef.current?.focus({
              preventScroll: true,
            });
          }
          var col = Math.min(
              position.col,
              Math.max(identifierAtColumn.startCol, identifierAtColumn.endCol - 1)
            ),
            fileUri = normalizeFileUri(latestState.fileUri);
          ref2.current?.abort();
          var current = new AbortController();
          ref2.current = current;
          try {
            let references = await latestState.getReferences({
              fileUri: fileUri,
              contentHash: latestState.contentHash,
              line: Math.max(0, position.line - 1),
              column: identifierAtColumn.startCol,
              signal: current.signal,
            });
            if (!current.signal.aborted && ref2.current === current) {
              var locations = references?.locations ?? [];
              if (locations.length === 0) setPanelState(null);
              else {
                setPanelState({
                  symbol: identifierAtColumn.word,
                  origin: {
                    uri: fileUri,
                    line: position.line,
                    col: col,
                  },
                  locations: locations,
                  truncated: !!references?.truncated,
                });
                var parentElement = ref3.current.parentRef.current,
                  activeElement = document.activeElement;
                if (!(
                  !document.hasFocus() ||
                  !parentElement ||
                  isEditableElement(activeElement) ||
                  isInsideAriaModal(activeElement) ||
                  activeElement?.closest('[role="menu"],[role="listbox"]') ||
                  parentElement.contains(activeElement) ||
                  ref.current?.contains(activeElement)
                )) {
                  parentElement.focus({
                    preventScroll: true,
                  });
                }
              }
            }
          } catch {
            undefined;
            if (!(current.signal.aborted || ref2.current !== current)) {
              setPanelState(null);
            }
          }
        }
      }
    }, []),
    tryHandleReferencesKeyDown = React.useCallback(
      (event) => {
        var latestState = ref3.current;
        if (!latestState.enabled || isEditableElement(event.target)) return false;
        if (
          event.key === "F12" &&
          event.shiftKey &&
          !event.altKey &&
          !event.ctrlKey &&
          !event.metaKey &&
          latestState.getReferences &&
          latestState.activePosition
        ) {
          if (
            !getIdentifierAtColumn(
              latestState.getLineText(latestState.activePosition.line),
              latestState.activePosition.col
            )
          )
            return false;
          openReferencesAt(latestState.activePosition);
          return true;
        }
        return event.key === "Escape" && latestState.panelState ? (closeReferences(), true) : false;
      },
      [closeReferences, openReferencesAt]
    ),
    handleReferencesKeyDown = React.useCallback(
      (event) => {
        if (!tryHandleReferencesKeyDown(event)) return false;
        event.preventDefault();
        event.stopPropagation();
        return true;
      },
      [tryHandleReferencesKeyDown]
    );
  React.useEffect(() => {
    if (options.enabled) {
      var handleWindowKeyDown = (event) => {
        var parentElement = ref3.current.parentRef.current;
        if (!(
          event.defaultPrevented ||
          !parentElement ||
          parentElement.getBoundingClientRect().width <= 0 ||
          parentElement.closest('[data-side-panel-open="false"]')
        )) {
          var activeElement = document.activeElement,
            targetElement = event.target instanceof Element ? event.target : null;
          if (!(
            isInsideAriaModal(activeElement) ||
            isInsideAriaModal(targetElement) ||
            activeElement?.closest('[role="menu"],[role="listbox"]') ||
            targetElement?.closest('[role="menu"],[role="listbox"]')
          )) {
            if (
              activeElement &&
              (parentElement.contains(activeElement) || ref.current?.contains(activeElement)) &&
              (targetElement === null ||
                (targetElement &&
                  (parentElement.contains(targetElement) ||
                    ref.current?.contains(targetElement)))) &&
              tryHandleReferencesKeyDown(event)
            ) {
              event.preventDefault();
            }
          }
        }
      };
      window.addEventListener("keydown", handleWindowKeyDown);
      return () => {
        window.removeEventListener("keydown", handleWindowKeyDown);
      };
    }
  }, [options.enabled, tryHandleReferencesKeyDown]);
  var referencesPanel = panelState?.locations.length ?? 0,
    canFindReferences = !(!options.enabled || !getReferences);
  referencesPanel =
    options.enabled && panelState ? (
      <div
        ref={ref}
        tabIndex={-1}
        role="region"
        aria-label="References"
        data-testid="lsp-peek-references-panel"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            closeReferences();
          }
        }}
        className="shrink-0 border-t border-border bg-background text-foreground max-h-44 flex flex-col shadow-md focus:outline-none"
      >
        <div className="flex items-center justify-between px-3 py-1 border-b border-border bg-muted/30 text-sm">
          <span className="truncate">
            <span className="font-mono font-medium">{panelState.symbol}</span>
            {" \u2014 "}
            {panelState.truncated
              ? `Showing first ${referencesPanel} references`
              : `${referencesPanel} ${referencesPanel === 1 ? "reference" : "references"}`}
          </span>
          <button
            type="button"
            data-testid="lsp-peek-references-close"
            aria-label="Close references"
            onClick={closeReferences}
            className="p-0.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
          >
            <SymbolIcon name="close" size={14} />
          </button>
        </div>
        <div className="overflow-y-auto py-0.5">
          {panelState.locations.map((refLocation, index) => {
            var uri = normalizeFileUri(refLocation.uri),
              line = Number(refLocation.range?.startPosition?.row ?? 0) + 1,
              col = Number(refLocation.range?.startPosition?.col ?? 0),
              endCol =
                Number(refLocation.range?.endPosition?.row) + 1 === line
                  ? Number(refLocation.range?.endPosition?.col ?? col)
                  : col,
              locationLabel = `${basename2(parseUri(uri))}:${line}:${col + 1}`;
            return (
              <button
                key={`${uri}:${line}:${col}:${index}`}
                type="button"
                data-testid="lsp-reference-item"
                onClick={() => {
                  var targetEntry = {
                    uri: uri,
                    line: line,
                    col: col,
                  };
                  ref3.current.onRecordJump?.(panelState.origin, targetEntry);
                  ref3.current.navigateToHistoryEntry(targetEntry, endCol);
                }}
                className="w-full text-left px-3 py-1 hover:bg-muted/60 focus:bg-muted/60 focus:outline-none flex items-baseline gap-2 text-sm cursor-pointer"
              >
                <span className="font-medium text-foreground shrink-0">{locationLabel}</span>
                {refLocation.linePreview && (
                  <span className="font-mono text-muted-foreground truncate">
                    {refLocation.linePreview.trim()}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    ) : null;
  return {
    canFindReferences: canFindReferences,
    openReferencesAt: openReferencesAt,
    closeReferences: closeReferences,
    handleReferencesKeyDown: handleReferencesKeyDown,
    referencesPanel: referencesPanel,
  };
}
function measureCaretRectAtCol(container, cursorCol) {
  for (
    var treeWalker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT),
      charOffset = 0,
      targetNode = null,
      targetOffset = 0,
      lastTextNode = null,
      lastNodeLength = 0,
      textNode = treeWalker.nextNode();
    textNode;
  ) {
    let length = textNode.textContent?.length ?? 0;
    lastTextNode = textNode;
    lastNodeLength = length;
    if (cursorCol <= charOffset + length) {
      targetNode = textNode;
      targetOffset = cursorCol - charOffset;
      break;
    }
    charOffset += length;
    textNode = treeWalker.nextNode();
  }
  if (!targetNode)
    if (lastTextNode) {
      targetNode = lastTextNode;
      targetOffset = lastNodeLength;
    } else
      return cursorCol >= 0
        ? {
            left: 0,
            top: 0,
            height:
              container.getBoundingClientRect().height ||
              container.parentElement?.getBoundingClientRect().height ||
              0,
          }
        : null;
  cursorCol = document.createRange();
  cursorCol.setStart(targetNode, targetOffset);
  cursorCol.setEnd(targetNode, targetOffset);
  targetNode = cursorCol.getClientRects();
  targetNode =
    targetNode.length > 0 ? targetNode[targetNode.length - 1] : cursorCol.getBoundingClientRect();
  container = container.getBoundingClientRect();
  return {
    left: targetNode.left - container.left,
    top: targetNode.top - container.top,
    height: targetNode.height || container.height,
  };
}
function VisualCaret({ position: position }) {
  return (
    <span
      data-testid="visual-caret"
      className="code-caret pointer-events-none absolute"
      style={{
        left: `${position.left}px`,
        top: `${position.top}px`,
        height: `${position.height}px`,
        marginLeft: "-1px",
        borderLeftWidth: "2px",
        borderLeftStyle: "solid",
        borderLeftColor: "currentColor",
      }}
    />
  );
}
function CodeLineTokensWithCaret({ sliced: sliced, cursorCol: cursorCol }) {
  var ref = React.useRef(null),
    [position, setPosition] = React.useState(null);
  React.useLayoutEffect(() => {
    var container = ref.current;
    if (cursorCol !== null && cursorCol !== undefined && container) {
      setPosition(measureCaretRectAtCol(container, cursorCol));
      var resizeObserver = new ResizeObserver(() => {
        setPosition(measureCaretRectAtCol(container, cursorCol));
      });
      resizeObserver.observe(container.parentElement ?? container);
      return () => {
        resizeObserver.disconnect();
      };
    }
    setPosition(null);
  }, [cursorCol, sliced]);
  return (
    <span ref={ref} className="relative">
      {sliced.map((item, index) => (
        <span
          key={index}
          className={joinClassNames(
            item.type,
            item.highlightClass || (item.isHighlighted && "bg-comment-highlight text-foreground")
          )}
          style={parseCssStyleString(item.style, shouldOmitTokenColor(item))}
        >
          {item.text}
        </span>
      ))}
      {position && <VisualCaret position={position} />}
    </span>
  );
}
function parseWordWrapState(rawValue) {
  if (rawValue === "false") return false;
  if (rawValue === "true") return true;
  try {
    return !!JSON.parse(rawValue);
  } catch {
    return true;
  }
}
export function useFileViewerWordWrap() {
  return usePersistentState(
    "fileViewerWordWrap",
    (wordWrap) => String(wordWrap),
    parseWordWrapState,
    true
  );
}
export function useFileViewerFindHighlights({
  fileContents: fileContents,
  lineStarts: lineStarts,
  parentRef: parentRef,
  scrollLineIntoView: scrollLineIntoView,
}) {
  var find = useFindContext(),
    scrollToSegment = React.useCallback(
      (segmentIndex) => {
        scrollLineIntoView(segmentIndex + 1, "center");
      },
      [scrollLineIntoView]
    ),
    pickInitialMatch = React.useCallback(
      (matches) => {
        var selectionStartLineNumber = getSelectionStartLineNumber(parentRef.current);
        if (selectionStartLineNumber !== null) {
          var lineStartOffset = lineStarts[selectionStartLineNumber - 1];
          if (lineStartOffset !== undefined) {
            matches = matches.findIndex((item) => item.startIdx >= lineStartOffset);
            return matches === -1 ? undefined : matches;
          }
        }
      },
      [parentRef, lineStarts]
    ),
    findHighlights = useFindHighlights({
      corpus: fileContents,
      segmentStarts: lineStarts,
      find: find,
      scrollToSegment: scrollToSegment,
      pickInitialMatch: pickInitialMatch,
    });
  return React.useMemo(() => {
    var highlightsByLine = {};
    for (let [lineIndex, highlights] of findHighlights)
      highlightsByLine[lineIndex + 1] = highlights;
    return highlightsByLine;
  }, [findHighlights]);
}
export function useFileViewerSelection({
  enabled: enabled,
  tokenizedLines: tokenizedLines,
  parentRef: parentRef,
  checkSelection: checkSelection,
  scrollLineIntoView: scrollLineIntoView,
  isMac: isMac,
  onSelectAll: onSelectAll,
}) {
  var [end, setEnd] = React.useState(null),
    [start, setStart] = React.useState(null),
    ref = React.useRef(null),
    ref2 = React.useRef(false),
    [isSelecting, setIsSelecting] = React.useState(false),
    ref3 = React.useRef(false),
    ref4 = React.useRef("char"),
    ref5 = React.useRef(null),
    lineTextMap = React.useMemo(() => {
      var map = new Map();
      for (let tokenizedLine of tokenizedLines)
        map.set(tokenizedLine.lineNumber, tokenizedLine.tokens.map((token) => token.text).join(""));
      return map;
    }, [tokenizedLines]),
    getLineText = React.useCallback(
      (lineNumber) => lineTextMap.get(lineNumber) ?? "",
      [lineTextMap]
    ),
    getSelectionRange = React.useCallback(
      () =>
        !end || !start || (start.line === end.line && start.col === end.col)
          ? null
          : compareLineColPositions(start, end) <= 0
            ? {
                start: start,
                end: end,
              }
            : {
                start: end,
                end: start,
              },
      [end, start]
    ),
    getSelectedText = React.useCallback(() => {
      var selRange = getSelectionRange();
      if (!selRange) return "";
      var startPos = selRange.start;
      selRange = selRange.end;
      if (startPos.line === selRange.line)
        return getLineText(startPos.line).slice(startPos.col, selRange.col);
      var lines = [getLineText(startPos.line).slice(startPos.col)];
      for (startPos = startPos.line + 1; startPos < selRange.line; startPos++)
        lines.push(getLineText(startPos));
      lines.push(getLineText(selRange.line).slice(0, selRange.col));
      return lines.join("\n");
    }, [getSelectionRange, getLineText]),
    syncDomSelection = React.useCallback(
      (anchorPos, focusPos) => {
        if (parentRef.current) {
          var anchorLineEl = parentRef.current.querySelector(
              `[data-line-number="${anchorPos.line}"] .line-content`
            ),
            focusLineEl = parentRef.current.querySelector(
              `[data-line-number="${focusPos.line}"] .line-content`
            );
          if (anchorLineEl && focusLineEl)
            try {
              let textOffset = resolveTextOffset(anchorLineEl, anchorPos.col),
                textOffset2 = resolveTextOffset(focusLineEl, focusPos.col);
              window
                .getSelection()
                ?.setBaseAndExtent(
                  textOffset.node,
                  textOffset.offset,
                  textOffset2.node,
                  textOffset2.offset
                );
              if (!ref3.current) {
                checkSelection();
              }
            } catch {
              anchorPos = (focusPos =
                anchorPos.line < focusPos.line ||
                (anchorPos.line === focusPos.line && anchorPos.col <= focusPos.col))
                ? anchorLineEl
                : focusLineEl;
              focusLineEl = focusPos ? focusLineEl : anchorLineEl;
              anchorLineEl = document.createRange();
              anchorLineEl.setStartBefore(anchorPos);
              anchorLineEl.setEndAfter(focusLineEl);
              if ((focusLineEl = window.getSelection())) {
                focusLineEl.removeAllRanges();
                focusLineEl.addRange(anchorLineEl);
              }
              if (!ref3.current) {
                checkSelection();
              }
            }
        }
      },
      [parentRef, checkSelection]
    );
  React.useLayoutEffect(() => {
    if (enabled && end) {
      if (ref2.current) {
        ref2.current = false;
      } else {
        syncDomSelection(start ?? end, end);
      }
    }
  }, [enabled, end, start, syncDomSelection]);
  var setSelection = React.useCallback((startPos, endPos) => {
      ref.current = null;
      setStart(startPos);
      setEnd(endPos);
    }, []),
    clearSelection = React.useCallback(() => {
      setStart(null);
    }, []),
    handleKeyDown = React.useCallback(
      (event) => {
        if (enabled && tokenizedLines.length !== 0 && !isEditableElement(event.target)) {
          var line = tokenizedLines.length,
            cursorPos = end ?? {
              line: 1,
              col: 0,
            },
            motion = isMac ? event.metaKey : event.ctrlKey;
          if (!motion || (event.key !== "a" && event.key !== "A")) {
            if (!motion || (event.key !== "c" && event.key !== "C")) {
              if (
                (motion = resolveCursorKeyMotion(
                  event.key,
                  {
                    alt: event.altKey,
                    meta: event.metaKey,
                    ctrl: event.ctrlKey,
                  },
                  isMac
                ))
              ) {
                event.preventDefault();
                var currentRange = getSelectionRange();
                if (currentRange && !event.shiftKey) {
                  a: switch (motion.kind) {
                    case "verticalMove":
                    case "horizontalMove":
                    case "wordMove":
                      event = motion.delta < 0 ? "backward" : "forward";
                      break a;
                    case "lineEdge":
                    case "documentEdge":
                      event = motion.edge === "start" ? "backward" : "forward";
                      break a;
                    default:
                      event = "forward";
                  }
                  event = event === "backward" ? currentRange.start : currentRange.end;
                  if (motion.kind === "horizontalMove") {
                    ref.current = null;
                    setEnd(event);
                    setStart(null);
                    scrollLineIntoView(event.line);
                  } else {
                    var { next: next, preferredCol: preferredCol } = computeNextCursorPosition(
                      motion,
                      event,
                      line,
                      getLineText,
                      null
                    );
                    ref.current = preferredCol;
                    setEnd(next);
                    setStart(null);
                    scrollLineIntoView(next.line);
                  }
                } else {
                  var { next: next2, preferredCol: preferredCol2 } = computeNextCursorPosition(
                    motion,
                    cursorPos,
                    line,
                    getLineText,
                    ref.current
                  );
                  ref.current = preferredCol2;
                  setEnd(next2);
                  if (event.shiftKey) {
                    if (!start) {
                      setStart(cursorPos);
                    }
                  } else {
                    setStart(null);
                  }
                  scrollLineIntoView(next2.line);
                }
              }
            } else {
              if ((line = getSelectedText())) {
                event.preventDefault();
                navigator.clipboard?.writeText(line);
              }
            }
          } else {
            event.preventDefault();
            ref.current = null;
            ref2.current = true;
            setStart({
              line: 1,
              col: 0,
            });
            setEnd({
              line: line,
              col: getLineText(line).length,
            });
            window.getSelection()?.removeAllRanges();
            onSelectAll?.();
          }
        }
      },
      [
        enabled,
        end,
        start,
        getSelectionRange,
        tokenizedLines,
        getLineText,
        getSelectedText,
        scrollLineIntoView,
        isMac,
        onSelectAll,
      ]
    ),
    getPositionFromPoint = React.useCallback(
      (line, clientY) => {
        if (!parentRef.current) return null;
        var col = null,
          caretOffset = 0,
          doc = document;
        if (doc.caretPositionFromPoint) {
          if ((line = doc.caretPositionFromPoint(line, clientY))) {
            col = line.offsetNode;
            caretOffset = line.offset;
          }
        } else if (doc.caretRangeFromPoint && (line = doc.caretRangeFromPoint(line, clientY))) {
          col = line.startContainer;
          caretOffset = line.startOffset;
        }
        if (!col) return null;
        clientY = (col.nodeType === Node.TEXT_NODE ? col.parentElement : col)?.closest(
          "[data-line-number]"
        );
        if (!clientY || !parentRef.current.contains(clientY)) return null;
        line = Number(clientY.getAttribute("data-line-number") || "1");
        clientY = clientY.querySelector(".line-content");
        if (!clientY)
          return {
            line: line,
            col: 0,
          };
        col = clientY.contains(col)
          ? getTextOffsetInNode(clientY, col, caretOffset)
          : getLineText(line).length;
        return {
          line: line,
          col: col,
        };
      },
      [parentRef, getLineText]
    ),
    handleMouseDown = React.useCallback(
      (current) => {
        if (enabled) {
          var clickedPos = getPositionFromPoint(current.clientX, current.clientY);
          if (clickedPos) {
            ref.current = null;
            if (current.detail >= 2) {
              current.preventDefault();
              let lineText = getLineText(clickedPos.line),
                { start: start, end: end } =
                  current.detail === 2
                    ? getWordSpanAtCol(lineText, clickedPos.col)
                    : {
                        start: 0,
                        end: lineText.length,
                      };
              ref4.current = current.detail === 2 ? "word" : "line";
              current = {
                start: {
                  line: clickedPos.line,
                  col: start,
                },
                end: {
                  line: clickedPos.line,
                  col: end,
                },
              };
              ref5.current = current;
              setStart(current.start);
              setEnd(current.end);
            } else {
              ref4.current = "char";
              ref5.current = null;
              setStart(current.shiftKey ? (start ?? clickedPos) : clickedPos);
              setEnd(clickedPos);
            }
            ref3.current = true;
            setIsSelecting(true);
          }
        }
      },
      [enabled, getPositionFromPoint, start, getLineText]
    );
  React.useEffect(() => {
    if (isSelecting) {
      var updateSelectionFromPoint = (clientX, clientY) => {
          if ((clientX = getPositionFromPoint(clientX, clientY))) {
            ref.current = null;
            var selectionMode = ref4.current;
            clientY = ref5.current;
            if (selectionMode !== "char" && clientY) {
              var lineText = getLineText(clientX.line);
              if (selectionMode === "word") {
                let { start: start, end: end } = getWordSpanAtCol(lineText, clientX.col);
                selectionMode = {
                  line: clientX.line,
                  col: start,
                };
                lineText = {
                  line: clientX.line,
                  col: end,
                };
              } else {
                selectionMode = {
                  line: clientX.line,
                  col: 0,
                };
                lineText = {
                  line: clientX.line,
                  col: lineText.length,
                };
              }
              if (compareLineColPositions(clientX, clientY.start) < 0) {
                setStart(clientY.end);
                setEnd(selectionMode);
              } else {
                setStart(clientY.start);
                setEnd(lineText);
              }
            } else setEnd(clientX);
          }
        },
        handleMouseMove = (event) => {
          updateSelectionFromPoint(event.clientX, event.clientY);
        },
        handleMouseUp = (event) => {
          ref3.current = false;
          updateSelectionFromPoint(event.clientX, event.clientY);
          ref4.current = "char";
          ref5.current = null;
          setIsSelecting(false);
          checkSelection();
        };
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isSelecting, getPositionFromPoint, checkSelection, getLineText]);
  var selectionRange = React.useMemo(
    () => (enabled ? getSelectionRange() : null),
    [enabled, getSelectionRange]
  );
  return {
    cursor: end,
    selectionRange: selectionRange,
    handleKeyDown: handleKeyDown,
    handleMouseDown: handleMouseDown,
    setSelection: setSelection,
    clearSelection: clearSelection,
  };
}
export function __initModule() {
  ConfirmInteractionPrompt = ({
    promptText: promptText,
    handleUserInteraction: handleUserInteraction,
  }) => {
    useCortexStepHandler();
    return (
      <div className="flex w-full items-center justify-between flex-wrap">
        <p>{promptText}</p>
        <div className="flex gap-2 ml-auto">
          <Button
            size="md"
            variant="secondary"
            onClick={() => {
              handleUserInteraction(false);
            }}
          >
            Reject
          </Button>
          <Button
            size="md"
            variant="primary"
            onClick={() => {
              handleUserInteraction(true);
            }}
          >
            Accept
          </Button>
        </div>
      </div>
    );
  };
  userInteraction = ({
    cascadeId: cascadeId,
    trajectoryId: trajectoryId,
    stepIndex: stepIndex,
    interactionError: interactionError,
    clearError: clearError,
    sendInteraction: sendInteraction,
  }) => {
    var handleUserInteraction = (confirmed) => {
      sendInteraction?.(
        cascadeId,
        trajectoryId,
        stepIndex,
        {
          case: "sendCommandInput",
          value: create(cortexPb.CascadeSendCommandInputInteractionSchema, {
            confirm: confirmed,
          }),
        },
        "Failed to send command input"
      );
    };
    return (
      <div className="flex flex-col gap-y-2 w-full">
        {interactionError ? (
          <RetryErrorBanner
            message={interactionError}
            onTryAgain={() => clearError?.()}
            className="p-2 border-t border-border"
          />
        ) : (
          <ConfirmInteractionPrompt
            promptText="Send command input?"
            handleUserInteraction={handleUserInteraction}
          />
        )}
      </div>
    );
  };
  HOOK_STATUS_LABELS = {
    context_summary: "Compacting",
  };
  activeHookSelector = {
    selector: (state) => state?.activeHook,
    equalityFn: (prev, next) =>
      prev?.hookName === next?.hookName &&
      prev?.startedAt?.seconds === next?.startedAt?.seconds &&
      prev?.startedAt?.nanos === next?.startedAt?.nanos,
  };
  executionStatusSelector = {
    selector: (state) => state?.executionStatus,
    equalityFn: (prev, next) =>
      areOptionalMessagesEqual(jetskiCortexPb.ExecutionStatusSchema, prev, next),
  };
  AgentLoadingIndicator = ({
    isRunning: isRunning,
    steps: steps,
    trajectoryLength: trajectoryLength,
    className: className,
    getStepRendererConfig: getStepRendererConfig,
    loadingStateTextOverride: loadingStateTextOverride,
    focus: focus,
  }) => {
    var statusText = useActiveHookStatusText();
    statusText = useExecutionStatusText() ?? statusText;
    var hasLastStep =
        trajectoryLength === undefined || hasLastTrajectoryStep(steps, trajectoryLength),
      lastRenderedStep = findLastRenderedStep(steps, getStepRendererConfig),
      sourceStepIndex = getSourceStepIndex(lastRenderedStep?.metadata),
      isWaiting = lastRenderedStep?.status === cortexPb.CortexStepStatus.WAITING,
      step = lastRenderedStep?.step,
      isPlannerResponse = step?.case === "plannerResponse",
      plannerResponseLength = isPlannerResponse
        ? (step.value.rawThinking?.length ?? 0) +
          (step.value.thinking?.length ?? 0) +
          (step.value.response?.length ?? 0)
        : 0,
      lastStep = steps[steps.length - 1];
    trajectoryLength = (() => {
      if (lastStep?.step.case !== "checkpoint") return false;
      var value = lastStep.step.value;
      return (
        (lastStep.status === cortexPb.CortexStepStatus.RUNNING ||
          lastStep.status === cortexPb.CortexStepStatus.PENDING ||
          lastStep.status === cortexPb.CortexStepStatus.GENERATING ||
          lastStep.status === cortexPb.CortexStepStatus.WAITING) &&
        !value?.intentOnly &&
        !!value?.renderLatestCheckpoint
      );
    })();
    var isThinking =
      isPlannerResponse &&
      (lastRenderedStep?.status === cortexPb.CortexStepStatus.RUNNING ||
        lastRenderedStep?.status === cortexPb.CortexStepStatus.GENERATING) &&
      !(!step.value.rawThinking && !step.value.thinking) &&
      !step.value.response &&
      !step.value.thinkingDuration;
    lastRenderedStep =
      lastRenderedStep !== undefined &&
      !isPlannerResponse &&
      !isHiddenTrajectoryStep(lastRenderedStep) &&
      step?.case !== "userInput" &&
      step?.case !== "errorMessage" &&
      isStepInProgress(lastRenderedStep.status) &&
      !lastRenderedStep.taskDetails;
    var shouldShowLoading =
        isRunning && !isWaiting && !isThinking && !lastRenderedStep && hasLastStep,
      [debouncedKey, setDebouncedKey] = React.useState(null),
      debounceKey = `${shouldShowLoading}-${isPlannerResponse}-${plannerResponseLength}-${sourceStepIndex}`;
    React.useEffect(() => {
      if (shouldShowLoading) {
        var timerId = setTimeout(() => {
          setDebouncedKey(debounceKey);
        }, 1e3);
        return () => {
          clearTimeout(timerId);
        };
      }
      setDebouncedKey(null);
    }, [shouldShowLoading, debounceKey]);
    isRunning = step !== undefined && step.case !== "userInput";
    if (!shouldShowLoading || (isRunning && debouncedKey !== debounceKey)) return null;
    steps =
      focus ??
      getLatestStepFocusTitle(
        steps,
        (trajectoryStep, B) =>
          getStepRendererConfig?.(trajectoryStep).isRendered(trajectoryStep, B, true) ?? true,
        false
      );
    return (
      <div
        data-testid="agent-loading"
        className={joinClassNames(
          "flex items-center whitespace-nowrap py-1 text-muted-foreground min-h-8 tabular-nums",
          className
        )}
      >
        <ShimmerText>
          {loadingStateTextOverride ??
            statusText ??
            (trajectoryLength ? "Compacting" : (steps ?? "Working"))}
        </ShimmerText>
      </div>
    );
  };
  ElapsedTimer = () => {
    var [elapsedSeconds, setElapsedSeconds] = React.useState(0);
    React.useEffect(() => {
      var intervalId = window.setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1e3);
      return () => {
        window.clearInterval(intervalId);
      };
    }, []);
    var formattedTime = React.useMemo(
      () =>
        `${Math.floor(elapsedSeconds / 60)}:${(elapsedSeconds % 60).toString().padStart(2, "0")}`,
      [elapsedSeconds]
    );
    return <>{formattedTime}</>;
  };
  VoiceRecordingIndicator = ({
    isRecording: isRecording,
    stopRecording: stopRecording,
    cancelRecording: cancelRecording,
    error: error,
  }) =>
    error ? (
      <div className="w-64 h-8 flex items-center justify-between gap-2 border rounded-lg px-1.5">
        <span className="text-sm text-red-500 font-medium">{error}</span>
      </div>
    ) : (
      <div className="w-64 h-8 flex items-center justify-between gap-2 border rounded-lg px-1.5">
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <SymbolIcon
            name="mic"
            className={joinClassNames(
              "w-4 h-4 flex-shrink-0",
              isRecording ? "text-red-500" : "text-secondary-foreground"
            )}
          />
          <span className="text-sm truncate">{isRecording ? "Recording" : "Processing"}...</span>
        </div>
        <span className="text-sm text-secondary-foreground flex-shrink-0">
          <ElapsedTimer />
        </span>
        <div className="flex items-center gap-1 flex-shrink-0">
          {isRecording && (
            <Button
              type="button"
              variant="secondary"
              size="icon-sm"
              aria-label="Stop"
              className="rounded-full"
              onClick={() => stopRecording()}
            >
              <div className="bg-red-500 w-2 h-2 rounded-[1px]" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => cancelRecording()}
            aria-label="Cancel recording"
          >
            <SymbolIcon name="close" size={14} />
          </Button>
        </div>
      </div>
    );
  DEFAULT_OVERVIEW_CONTENT = {
    hasContent: true,
    hydrated: true,
    probes: null,
  };
  OverviewPanelContext = React.createContext(undefined);
  RunningItemsHostContext = React.createContext(undefined);
  OverviewPanelReserveContext = React.createContext({
    cascadeId: undefined,
    hasReserve: false,
    hasGutterReserve: false,
    isSettled: true,
  });
  legacyBrowserActivityCache = new WeakMap();
  browserActivityStartTimes = new Map();
  noopBrowserSubscribe = () => () => {};
  faviconKeyCache = new WeakMap();
  useRunningActivityStatus = (subagentScope) => {
    var {
        cascadeContext: {
          state: { agentStateProvider: agentStateProvider },
        },
      } = useCortexStepHandler(),
      observableSelector = useObservableSelector(agentStateProvider, {
        selector: selector4,
      }),
      waitingSubagentCount = useWaitingSubagentCount(observableSelector),
      runningSubagentCount = useRunningSubagentCount(observableSelector, subagentScope),
      observableSelector2 = useObservableSelector(agentStateProvider, backgroundTasksSelector2),
      observableSelector3 = useObservableSelector(agentStateProvider, accumulatedSectionsSelector),
      length = observableSelector2?.length ?? 0,
      {
        timerCount: timerCount,
        singleTimerLabel: singleTimerLabel,
        singleTimerDeadlineMs: singleTimerDeadlineMs,
      } = React.useMemo(() => {
        var timerTasks = (observableSelector2 ?? []).filter(
            (item) => item.taskSnapshot?.toolName === "schedule"
          ),
          timerSummary =
            timerTasks.length === 1 ? timerTasks[0].taskSnapshot?.toolSummary?.trim() : undefined;
        return {
          timerCount: timerTasks.length,
          singleTimerLabel: timerSummary && /\btimer$/i.test(timerSummary) ? timerSummary : "timer",
          singleTimerDeadlineMs:
            timerTasks.length === 1 ? getScheduledTimerDeadlineMs(timerTasks[0]) : undefined,
        };
      }, [observableSelector2]),
      nonTimerTaskCount = length - timerCount,
      aboveInputSections = React.useMemo(
        () =>
          (observableSelector3 ?? []).filter((item) =>
            item.locations && item.locations.length !== 0
              ? item.locations.includes(cortexPb.RenderLocation.ABOVE_INPUT)
              : false
          ),
        [observableSelector3]
      ),
      soleSubagent = useSoleRunningSubagent(
        subagentScope === "direct" &&
          runningSubagentCount === 1 &&
          waitingSubagentCount + length + aboveInputSections.length === 0
          ? observableSelector
          : undefined
      ),
      timerText =
        timerCount > 0
          ? timerCount > 1
            ? `Waiting for ${timerCount} timers`
            : `Waiting for ${singleTimerLabel}`
          : undefined,
      text = React.useMemo(() => {
        if (
          runningSubagentCount + length + aboveInputSections.length === 0 &&
          waitingSubagentCount === 0
        )
          return "";
        var parts = [];
        if (timerText) {
          parts.push(timerText);
        }
        var runningCount = runningSubagentCount + nonTimerTaskCount;
        if (runningCount > 0) {
          let hasSubagents = runningSubagentCount > 0,
            hasTasks = nonTimerTaskCount > 0;
          parts.push(
            `${runningCount} ${hasSubagents && hasTasks ? "subagents/tasks" : hasSubagents ? (runningSubagentCount > 1 ? "subagents" : "subagent") : nonTimerTaskCount > 1 ? "tasks" : "task"} running`
          );
        }
        for (let section of aboveInputSections)
          parts.push(
            `${section.items?.length ?? 0} ${(section.title || section.key || "accumulated items").toLowerCase()}`
          );
        if (waitingSubagentCount > 0) {
          if (runningSubagentCount + nonTimerTaskCount + aboveInputSections.length === 0) {
            parts.push(
              `${waitingSubagentCount} ${waitingSubagentCount > 1 ? "subagents" : "subagent"} blocked`
            );
          } else {
            parts.push(`${waitingSubagentCount} blocked`);
          }
        }
        return parts.join(", ");
      }, [
        runningSubagentCount,
        waitingSubagentCount,
        length,
        timerText,
        nonTimerTaskCount,
        aboveInputSections,
      ]),
      mentionsSubagents = runningSubagentCount + waitingSubagentCount > 0,
      mentionsTasks = length > 0,
      timerOnlyText = mentionsSubagents || nonTimerTaskCount !== 0 ? undefined : timerText,
      timerDeadlineMs = timerOnlyText === undefined ? undefined : singleTimerDeadlineMs;
    return React.useMemo(
      () => ({
        text: text,
        mentionsSubagents: mentionsSubagents,
        mentionsTasks: mentionsTasks,
        timerOnlyText: timerOnlyText,
        timerDeadlineMs: timerDeadlineMs,
        soleSubagent: soleSubagent,
      }),
      [text, mentionsSubagents, mentionsTasks, timerOnlyText, timerDeadlineMs, soleSubagent]
    );
  };
  IdleStatusText = ({ className: className } = {}) => {
    var {
        text: text,
        mentionsSubagents: mentionsSubagents,
        mentionsTasks: mentionsTasks,
        timerOnlyText: timerOnlyText,
        timerDeadlineMs: timerDeadlineMs,
        soleSubagent: soleSubagent,
      } = useRunningActivityStatus("direct"),
      statusText = useCountdownLabel(timerDeadlineMs),
      sections = useAgentConversationId(),
      hasWaitingPermission = !!useFirstWaitingPermissionSubagent(sections),
      host = React.useContext(RunningItemsHostContext),
      subagent = useFeatureManager(),
      hideSubagents = subagent.get("conversationView")?.hideSubagents ?? false;
    subagent = isBrowserSubagentWebviewEnabled(subagent);
    sections = useRunningBrowserSubagentIds(sections, subagent);
    var leadingIcon = sections.length > 0,
      { text: text2, faviconDataUrl: faviconDataUrl } = useBrowserSubagentStatusText(
        sections,
        subagent && leadingIcon
      );
    subagent = !hasWaitingPermission && subagent && leadingIcon;
    if (hideSubagents) {
      if (!(hasWaitingPermission || mentionsSubagents || mentionsTasks || subagent)) return null;
    } else if (!text && !subagent) return null;
    sections = subagent
      ? text2
      : hideSubagents
        ? hasWaitingPermission
          ? "Waiting for your approval"
          : (timerOnlyText ?? "Working")
        : text;
    statusText =
      statusText && sections === timerOnlyText ? `${sections} \u00b7 ${statusText}` : sections;
    sections = [];
    if (hideSubagents) {
      if (subagent) {
        sections.push("browserSubagents");
      }
    } else {
      if (mentionsSubagents || subagent) {
        sections.push("subagents");
      }
      if (mentionsTasks) {
        sections.push("backgroundTasks");
      }
    }
    leadingIcon = subagent ? (
      <BrowserFavicon faviconDataUrl={faviconDataUrl} testIdPrefix="idle-status-browser" />
    ) : undefined;
    if (!host || sections.length === 0)
      return (
        <div
          data-testid="idle-status-text"
          className={joinClassNames(
            "flex items-center gap-1.5 text-muted-foreground min-w-0 max-w-full",
            className
          )}
        >
          {leadingIcon}
          <ShimmerText active={!(hideSubagents && hasWaitingPermission)} className="truncate">
            {statusText}
          </ShimmerText>
        </div>
      );
    subagent = subagent ? undefined : soleSubagent;
    return (
      <IdleStatusPopover
        statusText={subagent ? "Waiting for subagent" : statusText}
        leadingIcon={leadingIcon}
        shimmerActive={!(hideSubagents && hasWaitingPermission)}
        sections={sections}
        host={host}
        subagent={subagent}
        className={className}
      />
    );
  };
  ForkConversationPopover = ({ steps: steps, isHistorical: isHistorical }) => {
    var {
      isForking: isForking,
      forkTargets: forkTargets,
      fork: fork,
    } = useTurnForkActions(steps, isHistorical);
    steps = React.useId();
    return forkTargets.length === 0 ? null : (
      <Popover placement="top-start">
        <PopoverTrigger2 asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={isForking}
            aria-label="Fork Conversation"
            data-tooltip-id={`fork-${steps}`}
            className="text-secondary-foreground hover:text-foreground"
          >
            {isForking ? (
              <LoadingSpinner className="h-4 w-4" />
            ) : (
              <SymbolIcon name="fork_left" className="h-4 w-4" />
            )}
          </Button>
        </PopoverTrigger2>
        <CompactTooltipBaseUi id={`fork-${steps}`} place="top-start">
          {isForking ? "Creating Fork..." : "Fork Conversation"}
        </CompactTooltipBaseUi>
        <PopoverContent className="!w-52 py-1">
          {forkTargets.map(({ target: target, label: label, tooltip: tooltip }) => (
            <PopoverClose2 key={target} asChild>
              <PopoverItem
                tooltipText={tooltip}
                onClick={() => {
                  fork(target);
                }}
              >
                <span data-testid="fork-target-option">{label}</span>
              </PopoverItem>
            </PopoverClose2>
          ))}
        </PopoverContent>
      </Popover>
    );
  };
  inputBoxRefsByCascadeId = new Map();
  STEP_TEXT_FORMATTERS = {
    plannerResponse: (stepValue) => stepValue.response || null,
    notifyUser: (stepValue) => stepValue.notificationContent || null,
    grepSearch: (stepValue) =>
      stepValue.query ? `Searched for "${stepValue.query}"` : "Searched files",
    find: (stepValue) =>
      stepValue.pattern ? `Searched for files: ${stepValue.pattern}` : "Searched for files",
    codeSearch: (stepValue) =>
      stepValue.query ? `Code search: "${stepValue.query}"` : "Code search",
    internalSearch: (stepValue) =>
      stepValue.query ? `Internal search: "${stepValue.query}"` : "Internal search",
    listDirectory: (stepValue) =>
      `Listed directory ${getUriBasenameOrUnknown(stepValue.directoryPathUri)}`,
    browserSubagent: (stepValue) =>
      stepValue.taskName ? `Browser task: "${stepValue.taskName}"` : "Browser task",
    openBrowserUrl: (stepValue) =>
      stepValue.url ? `Opened browser: ${stepValue.url}` : "Opened browser",
    readUrlContent: (stepValue) => (stepValue.url ? `Read URL: ${stepValue.url}` : "Read URL"),
    searchWeb: (stepValue) =>
      stepValue.query ? `Searched web: "${stepValue.query}"` : "Searched web",
    invokeSubagent: (stepValue) =>
      stepValue.subagentName ? `Invoked subagent: ${stepValue.subagentName}` : "Invoked subagent",
    gitCommit: () => "Git commit",
  };
  TYPED_STEP_TEXT_FORMATTERS = {
    taskBoundary: function (step) {
      if (step.step.case !== "taskBoundary") return null;
      step = step.step.value;
      return step.taskSummaryWithCitations?.trim() || step.taskSummary?.trim() || null;
    },
    codeAction: function (step) {
      step = resolveTypedTrajectoryStep(step);
      if (step.step.case !== "codeAction") return null;
      step = step.step.value;
      var codeActionTargetUri = getCodeActionTargetUri(step),
        uriBasenameOrUnknown = getUriBasenameOrUnknown(codeActionTargetUri);
      switch (step.actionSpec?.spec.case) {
        case "createFile":
          return `Created ${uriBasenameOrUnknown}`;
        case "deleteFile":
          return `Deleted ${uriBasenameOrUnknown}`;
        default:
          return codeActionTargetUri ? `Edited ${uriBasenameOrUnknown}` : null;
      }
    },
    viewFile: function (step) {
      step = resolveTypedTrajectoryStep(step);
      if (step.step.case !== "viewFile") return null;
      step = step.step.value;
      var uriBasenameOrUnknown = getUriBasenameOrUnknown(step.absolutePathUri);
      return step.startLine != null && step.endLine != null && (step.startLine || step.endLine)
        ? `Viewed ${uriBasenameOrUnknown}:${toOneBasedLine(step.startLine)}-${toOneBasedLine(step.endLine)}`
        : `Viewed ${uriBasenameOrUnknown}`;
    },
    runCommand: function (step) {
      var typedStep = resolveTypedTrajectoryStep(step);
      if (typedStep.step.case !== "runCommand") return null;
      step = typedStep.step.value.commandLine;
      return (typedStep = typedStep.metadata?.toolSummary) && step
        ? `Ran command: ${typedStep} (\`${step}\`)`
        : step
          ? `Ran command: \`${step}\``
          : "Ran command";
    },
    mcpTool: function (step) {
      var typedTrajectoryStep = resolveTypedTrajectoryStep(step);
      if (typedTrajectoryStep.step.case !== "mcpTool") return null;
      var stepValue = typedTrajectoryStep.step.value,
        serverName = stepValue.serverName;
      stepValue = stepValue.toolCall?.name;
      return (step = getToolCallLabel({
        toolAction: typedTrajectoryStep.metadata?.toolAction,
        toolSummary: typedTrajectoryStep.metadata?.toolSummary,
        isRunning: isStepInProgress(step.status),
      }))
        ? serverName
          ? `${step} (${serverName})`
          : step
        : serverName && stepValue
          ? `Used MCP tool: ${serverName}/${stepValue}`
          : serverName
            ? `Used MCP tool: ${serverName}`
            : "Used MCP tool";
    },
    generateImage: function (step) {
      step = resolveTypedTrajectoryStep(step);
      if (step.step.case !== "generateImage") return null;
      step = step.step.value;
      return step.prompt ? `Generated image: "${step.prompt}"` : "Generated image";
    },
    generic: function (step) {
      if (step.step.case !== "generic") return null;
      var renderInfo = getGenericStepRenderInfo(step);
      if (renderInfo?.hidden) return null;
      var titleParts = renderInfo?.titleParts ?? [];
      return (titleParts = titleParts.length
        ? titleParts
            .map((item) => {
              switch (item.part.case) {
                case "text":
                  return item.part.value;
                case "file":
                  item = item.part.value;
                  let uriBasenameOrUnknown = getUriBasenameOrUnknown(item.uri);
                  return item.startLine <= 0
                    ? uriBasenameOrUnknown
                    : item.endLine > 0 && item.endLine !== item.startLine
                      ? `${uriBasenameOrUnknown}:L${item.startLine}-${item.endLine}`
                      : `${uriBasenameOrUnknown}:L${item.startLine}`;
                default:
                  return "";
              }
            })
            .filter(Boolean)
            .join(" ")
        : renderInfo?.title)
        ? (step = renderInfo?.titlePrefix)
          ? `${step} ${titleParts}`
          : titleParts
        : (renderInfo = getToolCallLabel({
              toolAction: step.metadata?.toolAction,
              toolSummary: step.metadata?.toolSummary,
              isRunning: isStepInProgress(step.status),
            }))
          ? renderInfo
          : (step = step.metadata?.toolCall?.name)
            ? `Used tool: ${step}`
            : "Used tool";
    },
    errorMessage: errorMessage,
  };
  STANDALONE_STEP_CASES = new Set([
    "plannerResponse",
    "notifyUser",
    "taskBoundary",
    "errorMessage",
  ]);
  SideQuestionInsertButton = ({ actions: actions, steps: steps }) => {
    var id = `insert-${React.useId()}`,
      insertIntoConversationInput = useInsertIntoConversationInput(),
      sideQuestionId = actions.sideQuestionId,
      getTitle = actions.getTitle,
      paneCascadeId = actions.paneCascadeId,
      parentArchived = actions.parentArchived;
    actions = React.useCallback(() => {
      if (!parentArchived) {
        var formattedText = formatTrajectoryStepsAsText([...steps]);
        if (formattedText) {
          {
            var title = getTitle();
            let sanitizedId = sanitizeScopeLabel(sideQuestionId, true);
            if (sanitizedId) {
              title = sanitizeScopeLabel(title, false);
              formattedText = createTextBlockScopeItem(
                `Side question (conversation ${sanitizedId}): ${title}`,
                formattedText
              );
            } else {
              formattedText = createQuoteScopeItem(formattedText);
            }
          }
          insertIntoConversationInput(paneCascadeId, [formattedText]);
        }
      }
    }, [
      getTitle,
      insertIntoConversationInput,
      paneCascadeId,
      parentArchived,
      sideQuestionId,
      steps,
    ]);
    return (
      <>
        <Button
          variant="ghost"
          size="icon"
          onClick={actions}
          aria-disabled={parentArchived || undefined}
          aria-label="Insert into main conversation"
          data-tooltip-id={id}
          data-testid="side-question-insert-to-main"
          className={
            parentArchived
              ? "text-secondary-foreground opacity-50 !cursor-not-allowed hover:!bg-transparent hover:!text-secondary-foreground"
              : "text-secondary-foreground hover:text-foreground"
          }
        >
          <SymbolIcon name="subdirectory_arrow_left" className="h-4 w-4" />
        </Button>
        <CompactTooltipBaseUi id={id} place="top-start">
          {parentArchived
            ? "Unarchive the main conversation to insert"
            : "Insert into main conversation"}
        </CompactTooltipBaseUi>
      </>
    );
  };
  SideQuestionActionsContext = React.createContext(null);
  ExpandableCostRow = ({ row: row }) => {
    var [isExpanded, setIsExpanded] = React.useState(false);
    return (
      <>
        <span
          className={`${row.indent ? "pl-2 text-secondary-foreground" : ""} cursor-pointer hover:text-foreground transition-colors select-none flex items-center`}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          <svg
            className={`h-2.5 w-2.5 shrink-0 -ml-3 mr-0.5 transition-transform duration-150 ${isExpanded ? "rotate-90" : ""}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
              clipRule="evenodd"
            />
          </svg>
          {row.label}:
        </span>
        <span
          className={`text-right tabular-nums ${row.indent ? "text-secondary-foreground" : ""}`}
        >
          {row.tokens}
        </span>
        <span
          className={`text-right tabular-nums ${row.indent ? "text-placeholder" : "text-muted-foreground"}`}
        >
          {row.cost}
        </span>
        {isExpanded &&
          row.subRows.map((subRow, index) => (
            <React.Fragment key={index}>
              <span className="pl-6 text-secondary-foreground">{subRow.label}:</span>
              <span className="text-right tabular-nums text-secondary-foreground">
                {subRow.tokens}
              </span>
              <span className="text-right tabular-nums text-muted-foreground">{subRow.cost}</span>
            </React.Fragment>
          ))}
      </>
    );
  };
  ModelPricingTooltip = ({ pricing: pricing, hideModelName = false }) => {
    var estimatedPrefix = pricing.isEstimated ? "~" : "";
    return (
      <span className="relative group/cost-tooltip cursor-help">
        <svg
          className="h-3 w-3 text-muted-foreground group-hover/cost-tooltip:text-secondary-foreground transition-colors"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
            clipRule="evenodd"
          />
        </svg>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover/cost-tooltip:block bg-[var(--card,#2d2d2d)] text-[var(--foreground,#cccccc)] border border-[var(--border,#454545)] rounded px-2 py-1.5 whitespace-nowrap text-[10px] z-50 shadow-lg">
          {!hideModelName && (
            <span className="font-medium block mb-0.5">
              {formatModelEnumName(pricing.modelName)}
              {pricing.isEstimated && (
                <span className="font-normal opacity-70">{" \u00b7 estimated"}</span>
              )}
            </span>
          )}
          <div
            className="grid gap-x-2"
            style={{
              gridTemplateColumns: "auto auto auto",
            }}
          >
            <span>Input:</span>
            <span className="text-right tabular-nums">
              {estimatedPrefix}${pricing.inputPricePerMillionTokens.toFixed(2)}
            </span>
            <span>/ 1M tokens</span>
            <span>Output:</span>
            <span className="text-right tabular-nums">
              {estimatedPrefix}${pricing.outputPricePerMillionTokens.toFixed(2)}
            </span>
            <span>/ 1M tokens</span>
            <span>Cache:</span>
            <span className="text-right tabular-nums">
              {estimatedPrefix}${pricing.cacheReadPricePerMillionTokens.toFixed(2)}
            </span>
            <span>/ 1M tokens</span>
          </div>
          {pricing.isEstimated && (
            <span className="block mt-1 opacity-70">
              No rate card for this model; showing comparable rates.
            </span>
          )}
        </div>
      </span>
    );
  };
  TokenCostBreakdown = ({ sections: sections, pricing: pricing, hideModelName = false }) => (
    <div className="flex flex-col gap-1.5 font-mono text-[11px]">
      {sections.map((item, index) => (
        <div key={index} className="flex flex-col gap-0.5">
          <span className="font-semibold flex items-center gap-1">
            {item.header}
            {item.header.startsWith("Subagent") && (
              <span className="relative group/cost-tooltip cursor-help">
                <svg
                  className="h-2.5 w-2.5 text-muted-foreground group-hover/cost-tooltip:text-secondary-foreground transition-colors"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-1 hidden group-hover/cost-tooltip:flex flex-col gap-0.5 bg-[var(--card,#2d2d2d)] text-[var(--foreground,#cccccc)] border border-[var(--border,#454545)] rounded px-2 py-1.5 whitespace-nowrap text-[10px] font-normal z-50 shadow-lg">
                  <span>{"\u2022 Aggregate cost across all subagents"}</span>
                  <span>{"\u2022 Includes nested subagent costs"}</span>
                </div>
              </span>
            )}
            {item.header.includes("Total") && (
              <span className="relative group/cost-tooltip cursor-help">
                <svg
                  className="h-2.5 w-2.5 text-muted-foreground group-hover/cost-tooltip:text-secondary-foreground transition-colors"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-1 hidden group-hover/cost-tooltip:block bg-[var(--card,#2d2d2d)] text-[var(--foreground,#cccccc)] border border-[var(--border,#454545)] rounded px-2 py-1.5 whitespace-nowrap text-[10px] font-normal z-50 shadow-lg">
                  <span>cumulative total for the conversation up to this point</span>
                </div>
              </span>
            )}
          </span>
          <div
            className="grid gap-x-3 pl-2 text-secondary-foreground"
            style={{
              gridTemplateColumns: "auto auto auto",
            }}
          >
            {item.rows.map((row, index) =>
              row.subRows && row.subRows.length > 0 ? (
                <ExpandableCostRow key={index} row={row} />
              ) : (
                <React.Fragment key={index}>
                  <span className={row.indent ? "pl-2 text-secondary-foreground" : ""}>
                    {row.label}:
                  </span>
                  <span
                    className={`text-right tabular-nums ${row.indent ? "text-secondary-foreground" : ""}`}
                  >
                    {row.tokens}
                  </span>
                  <span
                    className={`text-right tabular-nums ${row.indent ? "text-placeholder" : "text-muted-foreground"}`}
                  >
                    {row.cost}
                  </span>
                </React.Fragment>
              )
            )}
          </div>
        </div>
      ))}
      <div className="text-[10px] mt-1.5 flex items-center gap-1 text-muted-foreground">
        <span>Pricing is based on public API pricing</span>
        {pricing && <ModelPricingTooltip pricing={pricing} hideModelName={hideModelName} />}
      </div>
    </div>
  );
  TurnCostSummaryPopover = ({
    costSummary: costSummary,
    executionIds: executionIds,
    isLastTurn = false,
    hideModelName = false,
  }) => {
    var [open, handleOpenChange] = React.useState(false),
      id = React.useId(),
      turnCosts = React.useMemo(() => {
        var collectedCosts = [];
        for (let executionId of executionIds) {
          let turnCost = costSummary.turnCosts[executionId];
          if (turnCost) {
            collectedCosts.push(turnCost);
          }
        }
        return collectedCosts;
      }, [executionIds, costSummary.turnCosts]),
      turnTokenCost = React.useMemo(
        () => aggregateTurnTokenCosts(turnCosts.map((item) => item.turn)),
        [turnCosts]
      ),
      subagentCost = React.useMemo(
        () => (isLastTurn ? costSummary.total?.subagent : undefined),
        [isLastTurn, costSummary.total]
      ),
      cumulativeTotal = React.useMemo(
        () =>
          isLastTurn
            ? costSummary.total?.cumulativeTotal
            : findMaxEstimatedCostSummary(turnCosts.map((item) => item.cumulativeTotal)),
        [isLastTurn, turnCosts, costSummary.total]
      ),
      turnInputTokens = Number(turnTokenCost?.input?.tokens ?? BigInt(0)),
      turnOutputTokens = Number(turnTokenCost?.output?.tokens ?? BigInt(0)),
      turnCostUsd = turnTokenCost?.estimatedCostUsd ?? 0,
      cumulativeInputTokens = Number(cumulativeTotal?.input?.tokens ?? BigInt(0)),
      cumulativeOutputTokens = Number(cumulativeTotal?.output?.tokens ?? BigInt(0)),
      sections = cumulativeTotal?.estimatedCostUsd ?? 0;
    if (turnCostUsd === 0 && turnOutputTokens === 0) return null;
    var summaryParts = [];
    if (turnInputTokens > 0 || turnOutputTokens > 0) {
      turnInputTokens = `Turn: ${formatCompactTokenCount(BigInt(turnInputTokens))}/${formatCompactTokenCount(BigInt(turnOutputTokens))}`;
      summaryParts.push(
        turnCostUsd > 0 ? `${turnInputTokens} ${formatUsdCost(turnCostUsd)}` : turnInputTokens
      );
    }
    if (cumulativeInputTokens > 0 || cumulativeOutputTokens > 0) {
      turnCostUsd = `Tot: ${formatCompactTokenCount(BigInt(cumulativeInputTokens))}/${formatCompactTokenCount(BigInt(cumulativeOutputTokens))}`;
      summaryParts.push(sections > 0 ? `${turnCostUsd} ${formatUsdCost(sections)}` : turnCostUsd);
    }
    sections = [];
    if (turnTokenCost && (turnCostUsd = buildTokenCostSection("Turn", turnTokenCost))) {
      sections.push(turnCostUsd);
    }
    if (
      subagentCost &&
      subagentCost.estimatedCostUsd > 0 &&
      (subagentCost = buildTokenCostSection("Subagent", subagentCost))
    ) {
      sections.push(subagentCost);
    }
    if (
      cumulativeTotal &&
      (cumulativeTotal = buildTokenCostSection(
        isLastTurn ? "Grand Total" : "Cumulative Total",
        cumulativeTotal
      ))
    ) {
      sections.push(cumulativeTotal);
    }
    cumulativeTotal = summaryParts.join(" \u00b7 ");
    return (
      <Popover placement="top-start" open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger2 asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Cost summary: ${cumulativeTotal}`}
            data-tooltip-id={id}
            className="text-secondary-foreground hover:text-foreground"
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
              <path d="M12 18V6" />
            </svg>
          </Button>
        </PopoverTrigger2>
        {!open && (
          <CompactTooltipBaseUi id={id} place="top-start">
            <div className="flex flex-col gap-0.5">
              {summaryParts.map((item, index) => (
                <span key={index} className="whitespace-nowrap tabular-nums">
                  {item}
                </span>
              ))}
              <span className="opacity-60">Click to view more</span>
            </div>
          </CompactTooltipBaseUi>
        )}
        <PopoverContent
          placement="top-start"
          className="p-3"
          style={{
            width: "max-content",
            maxWidth: "min(90vw, 26rem)",
          }}
        >
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-x-1 text-sm text-muted-foreground">
              {summaryParts.map((item, index) => (
                <span key={index} className="whitespace-nowrap">
                  {index > 0 ? "\u00b7 " : ""}
                  {item}
                </span>
              ))}
            </div>
            <TokenCostBreakdown
              sections={sections}
              pricing={turnTokenCost?.pricing}
              hideModelName={hideModelName}
            />
          </div>
        </PopoverContent>
      </Popover>
    );
  };
  CascadeSystemMessageToolbar = ({
    steps: steps,
    showThumbsUpDown: showThumbsUpDown,
    isLatest: isLatest,
  }) => {
    var id = React.useId(),
      id2 = `copy-${id}`,
      id3 = `up-${id}`;
    id = `down-${id}`;
    var { isBattleConversation: isBattleConversation } = useCortexStepHandler(),
      costSummary = useCostSummary(),
      executionIds = React.useMemo(() => {
        var set = new Set();
        for (let step of steps) {
          let executionId = step.metadata?.executionId;
          if (executionId) {
            set.add(executionId);
          }
        }
        return Array.from(set);
      }, [steps]),
      {
        feedbackKind: feedbackKind,
        onThumbsClick: onThumbsClick,
        feedbackModal: feedbackModal,
        confirmationToast: confirmationToast,
      } = useResponseFeedback({
        steps: steps,
        isLatest: isLatest,
        showThumbsUpDown: showThumbsUpDown,
      }),
      { copied: copied, copy: copy } = useCopyToClipboard(),
      handleClick = React.useCallback(() => {
        var formattedText = formatTrajectoryStepsAsText(steps);
        if (formattedText) {
          copy(formattedText);
        }
      }, [steps, copy]),
      getFeedbackButtonClassName = React.useCallback(
        (kind) => {
          kind = feedbackKind === kind;
          return joinClassNames(
            "transition-[opacity,transform,background-color,color] duration-100 cursor-pointer",
            feedbackKind === null && "text-secondary-foreground hover:text-foreground",
            kind && "bg-secondary text-foreground shadow-xs",
            feedbackKind !== null &&
              !kind &&
              "opacity-40 text-muted-foreground hover:opacity-100 hover:text-foreground"
          );
        },
        [feedbackKind]
      ),
      conversationForkingHistoricalStep = useFeatureManager().get("conversationView"),
      conversationForkingEnabled =
        conversationForkingHistoricalStep?.conversationForkingEnabled ?? false;
    conversationForkingHistoricalStep =
      conversationForkingHistoricalStep?.conversationForkingHistoricalStep ?? false;
    var actions = React.useContext(SideQuestionActionsContext),
      id4 = React.useId(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      relativeTimestamp = useRelativeTimestamp(steps);
    return (
      <div>
        <div className="flex flex-col px-2" data-testid="cascade-system-message-toolbar">
          {!actions && isAuxPaneRedesignEnabled && isLatest && (
            <IdleStatusText className="self-start -mt-1 mb-1" />
          )}
          <div className="-mx-1 flex flex-wrap items-center gap-x-1 gap-y-0.5 pt-3">
            <div className="flex shrink-0 items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClick}
                aria-label={copied ? "Copied" : "Copy"}
                data-tooltip-id={id2}
                className={joinClassNames(
                  copied ? "text-foreground" : "text-secondary-foreground hover:text-foreground"
                )}
              >
                {copied ? (
                  <SymbolIcon name="check" className="h-4 w-4" />
                ) : (
                  <SymbolIcon name="content_copy" className="h-4 w-4" />
                )}
              </Button>
              <CompactTooltipBaseUi id={id2} place="top-start">
                {copied ? "Copied" : "Copy"}
              </CompactTooltipBaseUi>
              {actions && <SideQuestionInsertButton actions={actions} steps={steps} />}
              {!actions &&
                conversationForkingEnabled &&
                (isLatest || conversationForkingHistoricalStep) && (
                  <ForkConversationPopover steps={steps} isHistorical={!isLatest} />
                )}
              {showThumbsUpDown && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      onThumbsClick("positive");
                    }}
                    aria-label="Good response"
                    aria-pressed={feedbackKind === "positive"}
                    data-tooltip-id={id3}
                    className={getFeedbackButtonClassName("positive")}
                  >
                    <SymbolIcon name="thumb_up" className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      onThumbsClick("negative");
                    }}
                    aria-label="Bad response"
                    aria-pressed={feedbackKind === "negative"}
                    data-tooltip-id={id}
                    className={getFeedbackButtonClassName("negative")}
                  >
                    <SymbolIcon name="thumb_down" className="h-4 w-4" />
                  </Button>
                  <CompactTooltipBaseUi id={id3} place="top-start">
                    Good Response
                  </CompactTooltipBaseUi>
                  <CompactTooltipBaseUi id={id} place="top-start">
                    Bad Response
                  </CompactTooltipBaseUi>
                </>
              )}
            </div>
            {costSummary && (
              <TurnCostSummaryPopover
                costSummary={costSummary}
                executionIds={executionIds}
                isLastTurn={isLatest}
                hideModelName={!(!isBattleConversation && !actions?.hideModelName)}
              />
            )}
            {relativeTimestamp && (
              <>
                <span
                  data-screenshot-volatile
                  className="text-sm text-muted-foreground select-none px-1 whitespace-nowrap"
                  data-tooltip-id={id4}
                >
                  {relativeTimestamp.relativeText}
                </span>
                <CompactTooltipBaseUi id={id4} place="top-start">
                  {relativeTimestamp.tooltipText}
                </CompactTooltipBaseUi>
              </>
            )}
          </div>
        </div>
        {feedbackModal}
        {confirmationToast}
      </div>
    );
  };
  TrajectoryDebugStats = ({
    steps: steps,
    trajectoryId: trajectoryId,
    conversationId: conversationId,
    generatorMetadata: generatorMetadata,
  }) => {
    var stepStatsRows = React.useMemo(() => {
        var trajectoryStepStats = computeTrajectoryStepStats(steps);
        return Object.keys(trajectoryStepStats.stepCountsByStepType).map((type) => ({
          type: type,
          count: trajectoryStepStats.stepCountsByStepType[type],
          bytes: trajectoryStepStats.bytesByStepType[type] ?? 0,
          clearedCount: trajectoryStepStats.clearedStepsByStepType[type] ?? 0,
        }));
      }, [steps]),
      getTrajectoryViewerUrl = useFeatureManager().get("getTrajectoryViewerUrl");
    generatorMetadata = getTrajectoryViewerUrl
      ? getTrajectoryViewerUrl(trajectoryId, conversationId, (generatorMetadata.length || 1) - 1)
      : "";
    return (
      <div className="ml-2 mt-2 flex flex-col">
        <span>
          {"Trajectory ID:"}{" "}
          {generatorMetadata ? (
            <a
              className="text-link underline hover:text-foreground"
              href={generatorMetadata}
              target="_blank"
              rel="noopener noreferrer"
            >
              {trajectoryId}
            </a>
          ) : (
            trajectoryId
          )}
        </span>
        <span>
          {"Agent ID: "}
          {conversationId}
        </span>
        <div className="mt-1 pr-5">
          <CollapsibleSection
            title={
              <span>
                <strong>Trajectory Stats</strong>{" "}
                <span className="opacity-60 ml-1">
                  {"(Specific to this client's truncation and pagination)"}
                </span>
              </span>
            }
            defaultIsOpen={false}
          >
            <table className="w-full text-left">
              <thead>
                <tr className="border-border border-b">
                  <th className="py-1 pr-2 font-semibold">Step Type</th>
                  <th className="px-2 py-1 text-center font-semibold">Count</th>
                  <th className="py-1 pl-2 pr-2 text-right font-semibold">Bytes</th>
                  <th className="py-1 pl-2 pr-2 text-right font-semibold">Cleared Count</th>
                </tr>
              </thead>
              <tbody>
                {stepStatsRows.map(
                  ({ type: type, count: count, bytes: bytes, clearedCount: clearedCount }) => (
                    <tr key={type} className="border-border border-b last:border-b-0">
                      <td className="py-1 pr-2">{type}</td>
                      <td className="px-2 py-1 text-center">{count}</td>
                      <td className="py-1 pl-2 pr-2 text-right">{bytes}</td>
                      <td className="py-1 pl-2 pr-2 text-right">{clearedCount}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </CollapsibleSection>
        </div>
      </div>
    );
  };
  OptionTagBadge = ({ option: option, iconOnly = false }) => {
    var id = useStableUuid();
    return option.tagTitle && option.tagDescription ? (
      <>
        <div
          data-tooltip-id={id}
          className={`bg-secondary opacity-70 flex items-center gap-1 rounded-full px-1.5 text-sm${iconOnly ? " h-4 flex-none" : ""}`}
        >
          {!iconOnly && <span>{option.tagTitle}</span>}
          <SymbolIcon name="info" className="h-3 w-3 flex-none" />
        </div>
        <CompactTooltipBaseUi id={id}>
          <div className="max-w-[200px]">{option.tagDescription}</div>
        </CompactTooltipBaseUi>
      </>
    ) : option.tagTitle ? (
      <div className="bg-secondary rounded-full px-1.5 text-sm">{option.tagTitle}</div>
    ) : null;
  };
  ModelWarningTooltip = ({ modelWarning: modelWarning }) => {
    var id = useStableUuid();
    return (
      <>
        <div data-tooltip-id={id}>
          <SymbolIcon
            name="warning"
            className="h-3 w-3 shrink-0 fill-yellow-200 stroke-yellow-800"
          />
        </div>
        <CompactTooltipBaseUi id={id} className="max-w-[240px] whitespace-normal">
          {modelWarning}
        </CompactTooltipBaseUi>
      </>
    );
  };
  NuxCardOverlay = ({
    location: nuxLocation,
    cascadeRunStatus: cascadeRunStatus,
    activeNux: activeNux,
    ...restProps
  }) => {
    if ((cascadeRunStatus = useNuxForLocation(nuxLocation, cascadeRunStatus, activeNux))) {
      a: switch (nuxLocation) {
        case codeiumCommonPb.CascadeNUXLocation.CASCADE_NUX_LOCATION_ARTIFACT_VIEW_BOTTOM_LEFT:
          activeNux = "bottom-4 left-4";
          break a;
        default:
          activeNux = "bottom-4 left-4";
      }
      nuxLocation = (
        <div
          className={joinClassNames(
            activeNux,
            nuxLocation ===
              codeiumCommonPb.CascadeNUXLocation.CASCADE_NUX_LOCATION_ARTIFACT_VIEW_BOTTOM_LEFT
              ? "absolute"
              : "fixed",
            "w-[400px] max-w-[calc(100vw-2rem)]",
            "z-[2500]"
          )}
        >
          <NuxCard nux={cascadeRunStatus} {...restProps} />
        </div>
      );
    } else nuxLocation = null;
    return nuxLocation;
  };
  ACCESS_GRANT_CATEGORIES = [
    {
      action: "command",
      label: "Commands",
      icon: "terminal",
    },
    {
      action: "unsandboxed",
      label: "Unsandboxed commands",
      icon: "terminal_2",
    },
    {
      action: "read_file",
      label: "Read files",
      icon: "description",
    },
    {
      action: "write_file",
      label: "Write files",
    },
    {
      action: "read_url",
      label: "Read URLs",
    },
    {
      action: "execute_url",
      label: "Browser actions",
    },
    {
      action: "download_url",
      label: "Browser downloads",
      icon: "download",
    },
    {
      action: "mcp",
      label: "MCP tools",
    },
    {
      action: "escalate_admin",
      label: "Admin escalation",
    },
    {
      action: "custom",
      label: "Custom",
    },
  ];
  ACCESS_GRANT_ACTIONS = new Set(ACCESS_GRANT_CATEGORIES.map((item) => item.action));
  AccessGrantGroupsSection = ({ label: label, description: description, values: values }) => (
    <div className="flex flex-col gap-1">
      <label className="font-medium text-left">{label}</label>
      <span className="text-sm text-muted-foreground text-left">{description}</span>
      {values.length > 0 && (
        <div className="flex flex-col gap-2 mt-1">
          {groupAccessGrantsByAction(values).map((item) => (
            <div key={item.action} data-testid="access-grant-group" data-grant-action={item.action}>
              <CollapsibleSection2
                defaultExpanded
                dataTestId="access-grant-group-toggle"
                aria-label={`${item.label}, ${item.values.length} ${item.values.length === 1 ? "grant" : "grants"}`}
                trigger={
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <SymbolIcon name={item.icon} size={16} className="shrink-0" />
                    <span className="font-medium">{item.label}</span>
                    <span>({item.values.length})</span>
                  </span>
                }
              >
                <div className="flex flex-col border rounded-lg overflow-hidden divide-y divide-border">
                  {item.values.map((value, index) => (
                    <div
                      key={`${value}-${index}`}
                      className="px-2.5 py-2 min-h-9 flex items-center w-full min-w-0"
                    >
                      <span className="min-w-0 whitespace-pre-wrap break-all font-mono text-sm leading-4">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </CollapsibleSection2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
  DeclaredPermissionRow = ({ icon: icon, label: label }) => (
    <div className="flex items-start gap-1.5 pl-2 pr-1.5 py-2 min-h-9 w-full min-w-0">
      <SymbolIcon name={icon} size={16} className="shrink-0 text-muted-foreground" />
      <span className="min-w-0 break-all leading-4">{label}</span>
    </div>
  );
  DeclaredPermissionList = ({
    label: label,
    description: description,
    rowIcon: rowIcon,
    values: values,
  }) => (
    <div className="flex flex-col gap-1">
      <label className="font-medium text-left">{label}</label>
      <span className="text-sm text-muted-foreground text-left">{description}</span>
      {values.length > 0 && (
        <div className="flex flex-col border rounded-lg overflow-hidden divide-y divide-border mt-1">
          {values.map((label, index) => (
            <DeclaredPermissionRow key={`${label}-${index}`} icon={rowIcon} label={label} />
          ))}
        </div>
      )}
    </div>
  );
  DeclaredPermissionsModal = ({
    isOpen: isOpen,
    sidecar: sidecar,
    onClose: onClose,
    onConfirm: onConfirm,
    confirmLabel: confirmLabel,
  }) => {
    var projectTerminology = useFeatureManager().get("extensibility"),
      resolveSidecarConfig = projectTerminology?.resolveSidecarConfig,
      updateSidecarArgs = projectTerminology?.updateSidecarArgs,
      pickWorkspaceFolder = projectTerminology?.pickWorkspaceFolder,
      quickInputHelpers = useQuickInputHelpers();
    projectTerminology = useProjectTerminology();
    var recordError = useRecordError(),
      [step, setStep] = React.useState("form"),
      [argValues, setArgValues] = React.useState({}),
      [values, setValues] = React.useState([]),
      [values2, setValues2] = React.useState([]),
      [disabled2, setDisabled2] = React.useState(false),
      [disabled, setDisabled] = React.useState(false),
      [errorMessage, setErrorMessage] = React.useState(null),
      sidecarArgs = React.useMemo(() => {
        var set = new Set();
        return (sidecar.config?.arguments ?? []).filter((item) => {
          if (!item.key || set.has(item.key)) return false;
          set.add(item.key);
          return true;
        });
      }, [sidecar.config?.arguments]),
      displayName = sidecar.config?.displayName || sidecar.sidecarId,
      hasPermissions = values.length > 0 || values2.length > 0,
      ref = React.useRef(false),
      allArgsFilled = sidecarArgs.every(
        (item) =>
          argValues[item.key] !== undefined &&
          argValues[item.key] !== null &&
          argValues[item.key].trim() !== ""
      ),
      resolvePermissions = React.useCallback(
        async (currentArgValues) => {
          setDisabled2(true);
          setErrorMessage(null);
          try {
            let sidecarConfig;
            if (resolveSidecarConfig) {
              sidecarConfig = await resolveSidecarConfig(sidecar.sidecarId, currentArgValues);
            }
            let effectiveConfig = sidecarConfig || sidecar.config;
            setValues(effectiveConfig?.agentPermissions?.workspaceUris ?? []);
            setValues2(effectiveConfig?.agentPermissions?.accessGrants ?? []);
            setStep("confirm");
          } catch (error) {
            undefined;
            recordError(uiErrorIds.SIDECAR_SAVE_FAILED, error);
            setErrorMessage("Failed to resolve permissions. Please try again.");
          } finally {
            setDisabled2(false);
          }
        },
        [resolveSidecarConfig, sidecar.sidecarId, sidecar.config, recordError]
      );
    React.useEffect(() => {
      if (isOpen && !ref.current) {
        setValues([]);
        setValues2([]);
        setErrorMessage(null);
        setDisabled2(false);
        setDisabled(false);
        let initialArgValues = {},
          argumentValues = sidecar.userConfig?.argumentValues ?? {};
        for (let arg of sidecarArgs)
          initialArgValues[arg.key] =
            argumentValues[arg.key] !== undefined
              ? argumentValues[arg.key]
              : arg.type.case === "stringArg"
                ? (arg.type.value.defaultValue ?? arg.type.value.placeholder ?? "")
                : "";
        setArgValues(initialArgValues);
        if (sidecarArgs.length > 0) {
          setStep("form");
        } else {
          setStep("confirm");
          resolvePermissions(initialArgValues);
        }
      }
      ref.current = isOpen;
    }, [isOpen, sidecar, sidecarArgs, resolvePermissions]);
    var handleClick = async () => {
        if (allArgsFilled) {
          await resolvePermissions(argValues);
        } else {
          setErrorMessage("Please fill out all required argument values before continuing.");
        }
      },
      handleClick2 = async () => {
        setDisabled(true);
        setErrorMessage(null);
        try {
          if (updateSidecarArgs) {
            await updateSidecarArgs(sidecar.sidecarId, argValues);
          }
          await onConfirm?.();
          onClose();
        } catch (error) {
          undefined;
          recordError(uiErrorIds.SIDECAR_SAVE_FAILED, error);
          setErrorMessage("Failed to update permissions. Please try again.");
        } finally {
          setDisabled(false);
        }
      };
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        onSubmit={step === "form" ? handleClick : handleClick2}
        title={step === "form" ? `Set up ${displayName}` : `Review permissions for ${displayName}`}
        className="max-w-[640px] rounded-xl bg-background"
        innerContentClassName="px-1 -mx-1"
      >
        <div
          className="flex flex-col gap-4"
          data-testid="declared-permissions-modal"
          data-step={step}
        >
          {step === "form" ? (
            <>
              <div className="text-secondary-foreground text-sm select-none">
                {displayName}
                {" needs a few details from you before it can run."}
              </div>
              {errorMessage && (
                <div className="text-sm text-red-500 bg-red-500/10 p-2 rounded">{errorMessage}</div>
              )}
              {sidecarArgs.length === 0 ? (
                <div className="text-sm text-muted-foreground py-2 select-none">
                  This extension has no declared permissions requiring user input.
                </div>
              ) : (
                <div className="flex flex-col gap-3 max-h-96 overflow-y-auto p-1.5 -my-1.5">
                  {sidecarArgs.map((item) => (
                    <div
                      key={item.key}
                      className="flex flex-col gap-1"
                      data-testid="declared-permissions-arg"
                      data-arg-key={item.key}
                      data-arg-type={item.type.case ?? "untyped"}
                    >
                      <label className="text-sm font-semibold text-foreground">{item.key}</label>
                      {item.description && (
                        <span className="text-sm text-muted-foreground">{item.description}</span>
                      )}
                      {item.type.case === "workspaceArg" && pickWorkspaceFolder ? (
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <SymbolIcon
                              name="folder"
                              size={16}
                              className="shrink-0 text-muted-foreground"
                            />
                            <span
                              className={joinClassNames(
                                "truncate",
                                argValues[item.key]
                                  ? "text-foreground"
                                  : "text-muted-foreground italic"
                              )}
                              title={argValues[item.key] ?? ""}
                            >
                              {argValues[item.key]
                                ? decodeURIComponent(argValues[item.key].replace(/^file:\/\//, ""))
                                : "No folder selected"}
                            </span>
                          </div>
                          <Button
                            variant="secondary"
                            size="sm"
                            className="shrink-0"
                            data-testid="declared-permissions-arg-folder"
                            onClick={async () => {
                              let selectedFolder = await pickWorkspaceFolder(quickInputHelpers);
                              if (selectedFolder) {
                                setArgValues((prev) => ({
                                  ...prev,
                                  [item.key]: selectedFolder.workspaceUri,
                                }));
                              }
                            }}
                          >
                            {argValues[item.key] ? "Change" : "Browse"}
                          </Button>
                        </div>
                      ) : (
                        <input
                          type="text"
                          data-testid="declared-permissions-arg-input"
                          className="w-full rounded-lg border border-border bg-transparent px-2.5 h-8 text-foreground placeholder:text-placeholder focus:outline-none focus:ring-1 focus:ring-ring"
                          value={argValues[item.key] ?? ""}
                          placeholder={
                            item.type.case === "stringArg" ? item.type.value.placeholder : ""
                          }
                          onChange={(event) =>
                            setArgValues({
                              ...argValues,
                              [item.key]: event.target.value,
                            })
                          }
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between gap-3 mt-4">
                <span className="text-sm text-muted-foreground">
                  {!allArgsFilled && sidecarArgs.length > 0
                    ? "Please fill out all required values to continue."
                    : ""}
                </span>
                <div className="flex gap-3">
                  <Button size="md" variant="muted" onClick={onClose} disabled={disabled2}>
                    Cancel
                  </Button>
                  <Button
                    size="md"
                    variant="primary"
                    onClick={handleClick}
                    disabled={disabled2 || !allArgsFilled}
                    data-testid="declared-permissions-next"
                  >
                    {disabled2 ? "Resolving..." : "Next: Review Permissions"}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="text-secondary-foreground text-sm select-none">
                {"Agents created by "}
                {displayName}
                {" run in a dedicated"} {projectTerminology.lowercase}
                {" with its own permissions, which you can change anytime in the "}
                {projectTerminology.lowercase}
                {" settings page."}
                {hasPermissions &&
                  ` On top of those defaults, ${displayName} requests the access below.`}
              </div>
              {errorMessage && (
                <div className="text-sm text-red-500 bg-red-500/10 p-2 rounded">{errorMessage}</div>
              )}
              {(disabled2 || hasPermissions) && (
                <div className="flex flex-col gap-4 max-h-96 overflow-y-auto p-1.5 -my-1.5">
                  {disabled2 && (
                    <div className="text-sm text-muted-foreground select-none">
                      Resolving permissions...
                    </div>
                  )}
                  {values.length > 0 && (
                    <DeclaredPermissionList
                      label="Workspaces"
                      description="Folders these agents can access."
                      rowIcon="folder"
                      values={values}
                    />
                  )}
                  {values2.length > 0 && (
                    <AccessGrantGroupsSection
                      label="Access grants"
                      description="Commands and files these agents can use."
                      values={values2}
                    />
                  )}
                </div>
              )}
              <div className="flex justify-between items-center mt-4">
                {sidecarArgs.length > 0 ? (
                  <Button
                    size="md"
                    variant="muted"
                    onClick={() => setStep("form")}
                    disabled={disabled}
                  >
                    Back
                  </Button>
                ) : (
                  <span />
                )}
                <div className="flex gap-3">
                  <Button size="md" variant="muted" onClick={onClose} disabled={disabled}>
                    Cancel
                  </Button>
                  <Button
                    size="md"
                    variant="primary"
                    onClick={handleClick2}
                    disabled={disabled}
                    data-testid="declared-permissions-confirm"
                  >
                    {disabled ? "Saving..." : (confirmLabel ?? "Confirm & Save")}
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </Modal>
    );
  };
  DeleteTaskModal = ({
    isOpen: isOpen,
    taskName: taskName,
    onClose: onClose,
    onConfirm: onConfirm,
  }) => (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={onConfirm}
      title="Delete Task"
      className="bg-background rounded-lg max-w-md"
    >
      <div data-testid="delete-sidecar-modal">
        <div className="text-secondary-foreground mb-4">
          {"Are you sure you want to delete "}
          <strong>{taskName}</strong>? This action cannot be undone.
        </div>
        <div className="flex justify-end gap-3">
          <Button
            size="md"
            variant="secondary"
            onClick={onClose}
            data-testid="cancel-delete-sidecar"
          >
            Cancel
          </Button>
          <Button
            size="md"
            variant="destructive"
            onClick={onConfirm}
            data-autofocus="true"
            data-testid="confirm-delete-sidecar"
          >
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
  SidecarActionsMenu = ({
    sidecar: sidecar,
    isEnabled: isEnabled,
    isRestarting = false,
    onRestart: onRestart,
    isRunningNow = false,
    onRunNow: onRunNow,
    onViewLogs: onViewLogs,
    onBeforeManagePermissions: onBeforeManagePermissions,
    onDelete: onDelete,
    triggerSize = "icon",
    triggerClassName: triggerClassName,
    triggerTestId: triggerTestId,
  }) => {
    var logClickEvent = useLogClickEvent(),
      openProjectSettings = useOpenProjectSettings(),
      canManagePermissions = useFeatureManager().get("extensibility");
    canManagePermissions =
      useObservableState(canManagePermissions?.showDeclaredPermissions) ?? false;
    var targetProjectId = getSidecarProjectId(sidecar.userConfig);
    canManagePermissions = canManagePermissions && !!targetProjectId;
    var canDelete = !!onDelete && !sidecar.pluginPath && !sidecar.isBundled,
      isSchedule = getSidecarKind(sidecar) === "schedule",
      handleClick = React.useCallback(() => {
        onBeforeManagePermissions?.();
        logClickEvent(
          analyticsEvents.SIDECAR_MANAGE_PERMISSIONS,
          "sidecar_manage_permissions_button",
          {
            extra: getSidecarAnalyticsFields(sidecar),
          }
        );
        openProjectSettings({
          targetProjectId: targetProjectId,
          targetScreen: "Project Agent",
        });
      }, [logClickEvent, onBeforeManagePermissions, openProjectSettings, targetProjectId, sidecar]),
      handleClick2 = React.useCallback(() => {
        logClickEvent(analyticsEvents.SIDECAR_RESTART, "sidecar_restart_button", {
          extra: getSidecarAnalyticsFields(sidecar),
        });
        onRestart?.();
      }, [logClickEvent, onRestart, sidecar]),
      handleClick3 = React.useCallback(() => {
        logClickEvent(analyticsEvents.SIDECAR_DELETE, "sidecar_delete_button", {
          extra: getSidecarAnalyticsFields(sidecar),
        });
        onDelete?.();
      }, [logClickEvent, onDelete, sidecar]);
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size={triggerSize}
            aria-label="Actions"
            data-testid={triggerTestId}
            className={triggerClassName}
          >
            <SymbolIcon name="more_vert" className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {canManagePermissions && (
            <DropdownMenuItem onClick={handleClick} data-testid="sidecar-action-manage-permissions">
              <SymbolIcon name="lock" size={16} />
              Manage Permissions
            </DropdownMenuItem>
          )}
          {onRunNow && isSchedule && (
            <DropdownMenuItem
              onClick={onRunNow}
              disabled={isRunningNow || isRestarting || !isEnabled}
              data-testid="sidecar-action-run-now"
            >
              <SymbolIcon name="play_arrow" size={16} />
              Run Now
            </DropdownMenuItem>
          )}
          {onRestart && (
            <DropdownMenuItem
              onClick={handleClick2}
              disabled={isRestarting || !isEnabled}
              data-testid="sidecar-action-restart"
            >
              <SymbolIcon
                name="restart_alt"
                size={16}
                className={joinClassNames(isRestarting && "animate-spin")}
              />
              Restart
            </DropdownMenuItem>
          )}
          {onViewLogs && (
            <DropdownMenuItem onClick={onViewLogs} data-testid="sidecar-action-view-logs">
              <TerminalSquareIcon className="w-4 h-4" />
              View Logs
            </DropdownMenuItem>
          )}
          {canDelete && (
            <DropdownMenuItem
              onClick={handleClick3}
              className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
              data-testid="sidecar-action-delete"
            >
              <SymbolIcon name="delete" size={16} className="text-red-500" />
              Delete
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };
  useSidecarPermissionToggle = ({
    sidecar: sidecar,
    isEnabled: isEnabled,
    performToggleEnabled: performToggleEnabled,
    onRequirePermissions: onRequirePermissions,
  }) => {
    var handleToggleEnabled = useFeatureManager().get("extensibility"),
      isDeclaredPermissionsExperimentEnabled =
        useObservableState(handleToggleEnabled?.showDeclaredPermissions) ?? false,
      hasDeclaredPermissions = React.useMemo(
        () => hasDeclaredSidecarPermissions(sidecar?.config),
        [sidecar?.config]
      );
    handleToggleEnabled = React.useCallback(async () => {
      if (!isEnabled && isDeclaredPermissionsExperimentEnabled && hasDeclaredPermissions) {
        onRequirePermissions();
      } else {
        await performToggleEnabled();
      }
    }, [
      isEnabled,
      isDeclaredPermissionsExperimentEnabled,
      hasDeclaredPermissions,
      onRequirePermissions,
      performToggleEnabled,
    ]);
    return {
      isDeclaredPermissionsExperimentEnabled: isDeclaredPermissionsExperimentEnabled,
      handleToggleEnabled: handleToggleEnabled,
    };
  };
  CRON_TIMEZONE_PREFIX_REGEX = /^(?:CRON_TZ|TZ)=(\S+)\s+(.*)$/;
  slugifySidecarId = (input) =>
    input
      .replace(/[/\\]/g, " ")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s_-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");
  CRON_WEEKDAY_NAMES = {
    0: "Sunday",
    1: "Monday",
    2: "Tuesday",
    3: "Wednesday",
    4: "Thursday",
    5: "Friday",
    6: "Saturday",
    7: "Sunday",
  };
  SidecarRow = ({
    sidecar: sidecar,
    onToggleEnabled: onToggleEnabled,
    restartSidecar: restartSidecar,
    runScheduledTaskNow: runScheduledTaskNow,
    deleteSidecar: deleteSidecar,
    addNotification: addNotification,
    onSelect: onSelect,
    leading: leading,
  }) => {
    var [isRestarting, setIsRestarting] = React.useState(false),
      [isOpen, setIsOpen] = React.useState(false),
      [isOpen2, setIsOpen2] = React.useState(false),
      [permissionsModalMode, setPermissionsModalMode] = React.useState("manage"),
      [isEnabled, setIsEnabled] = React.useState(sidecar.userConfig?.enabled ?? false);
    React.useEffect(() => {
      setIsEnabled(sidecar.userConfig?.enabled ?? false);
    }, [sidecar.userConfig?.enabled]);
    var displayName = sidecar.config?.displayName || sidecar.sidecarId,
      notifySidecarEnabled = useNotifySidecarEnabled(addNotification),
      { isRunningNow: isRunningNow, handleRunNow: handleRunNow } = useRunScheduledSidecarNow({
        sidecar: sidecar,
        runScheduledTaskNow: runScheduledTaskNow,
        addNotification: addNotification,
      }),
      { logEvent: logEvent } = useLogEvent(),
      recordError = useRecordError();
    runScheduledTaskNow = useBuildBindings()?.corpHost;
    var isUntrustedSidecar = useIsUntrustedSidecar(),
      isUntrusted = React.useMemo(() => isUntrustedSidecar(sidecar), [isUntrustedSidecar, sidecar]),
      id = React.useId(),
      hasError = sidecar.status === cortexPb.SidecarStatus.ERRORED,
      id2 = React.useId();
    React.useEffect(() => {
      if (isEnabled && isUntrusted) {
        logEvent(analyticsEvents.SIDECAR_UNTRUSTED_TOOLTIP_WARNING_SHOWN, {
          extra: getSidecarAnalyticsFields(sidecar),
        });
      }
    }, [isEnabled, isUntrusted, sidecar.sidecarId, logEvent, sidecar]);
    var handleRestart = async () => {
        if (restartSidecar && !isRestarting) {
          setIsRestarting(true);
          try {
            await restartSidecar(sidecar.sidecarId);
            addNotification?.({
              title: `Restarted "${displayName}".`,
              tag: `sidecar-restart-success-${sidecar.sidecarId}`,
            });
          } catch (error) {
            undefined;
            recordError(uiErrorIds.SIDECAR_RESTART_FAILED, error);
          } finally {
            setIsRestarting(false);
          }
        }
      },
      performToggleEnabled = async () => {
        setIsEnabled(!isEnabled);
        if (onToggleEnabled)
          try {
            await onToggleEnabled();
          } catch (error) {
            undefined;
            setIsEnabled(isEnabled);
            addNotification?.({
              title: `Failed to update "${displayName}"`,
              tag: `sidecar-toggle-error-${sidecar.sidecarId}`,
            });
            throw error;
          }
        if (!isEnabled) {
          notifySidecarEnabled({
            sidecarId: sidecar.sidecarId,
            displayName: displayName,
            fallbackProjectId: getSidecarProjectId(sidecar.userConfig),
          });
        }
      },
      {
        isDeclaredPermissionsExperimentEnabled: isDeclaredPermissionsExperimentEnabled,
        handleToggleEnabled: handleToggleEnabled,
      } = useSidecarPermissionToggle({
        sidecar: sidecar,
        isEnabled: isEnabled,
        performToggleEnabled: performToggleEnabled,
        onRequirePermissions: () => {
          setPermissionsModalMode("enable");
          setIsOpen2(true);
        },
      }),
      handleClick = (event) => {
        event = event.target;
        if (!(event.closest("button") || event.closest("input") || event.closest("a"))) {
          onSelect?.(sidecar.sidecarId);
        }
      };
    return (
      <>
        <div
          onClick={handleClick}
          tabIndex={0}
          role="button"
          onKeyDown={(event) => {
            var target = event.target;
            if (!(
              target.closest("button") ||
              target.closest("input") ||
              target.closest("a") ||
              (event.key !== "Enter" && event.key !== " ")
            )) {
              event.preventDefault();
              handleClick(event);
            }
          }}
          className="group flex items-center justify-between gap-6 bg-transparent hover:bg-muted transition-all duration-200 rounded-xl px-3 py-2 cursor-pointer"
          data-testid="sidecar-row"
          data-sidecar-id={sidecar.sidecarId}
          data-enabled={String(isEnabled)}
        >
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center gap-2 truncate">
              {leading}
              <span className="text-foreground truncate">{displayName}</span>
              {sidecar.isBundled && (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-secondary text-muted-foreground shrink-0 select-none">
                  builtin
                </span>
              )}
              {isEnabled && isUntrusted && runScheduledTaskNow && (
                <>
                  <span
                    data-tooltip-id={id}
                    className="flex items-center text-amber-500 shrink-0 select-none"
                  >
                    <SymbolIcon name="warning" size={16} />
                  </span>
                  <CompactTooltipBaseUi id={id} clickable>
                    <div className="max-w-xs whitespace-normal leading-normal">
                      {runScheduledTaskNow.untrustedSidecarWarning}
                      {" See"}{" "}
                      <a
                        href={runScheduledTaskNow.untrustedSidecarDocUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                      >
                        {runScheduledTaskNow.untrustedSidecarDocLinkText}
                      </a>
                      .
                    </div>
                  </CompactTooltipBaseUi>
                </>
              )}
              {hasError && (
                <>
                  <span
                    data-tooltip-id={id2}
                    aria-label="Sidecar error"
                    className="flex items-center text-destructive shrink-0 select-none"
                  >
                    <SymbolIcon name="error" size={16} />
                  </span>
                  <CompactTooltipBaseUi id={id2}>
                    <div className="max-w-xs whitespace-normal leading-normal">
                      {sidecar.lastError || "This sidecar failed to start."}
                    </div>
                  </CompactTooltipBaseUi>
                </>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {renderSidecarScheduleSummary(sidecar)}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <SidecarActionsMenu
              sidecar={sidecar}
              isEnabled={isEnabled}
              isRestarting={isRestarting}
              onRestart={restartSidecar ? handleRestart : undefined}
              isRunningNow={isRunningNow}
              onRunNow={handleRunNow}
              onDelete={
                deleteSidecar
                  ? () => {
                      setIsOpen(true);
                    }
                  : undefined
              }
              triggerClassName="rounded-lg"
              triggerTestId="sidecar-kebab"
            />
            <ToggleSwitch
              checked={isEnabled}
              onCheckedChange={handleToggleEnabled}
              data-testid="sidecar-enable-toggle"
            />
          </div>
        </div>
        {isDeclaredPermissionsExperimentEnabled && (
          <DeclaredPermissionsModal
            isOpen={isOpen2}
            sidecar={sidecar}
            confirmLabel={permissionsModalMode === "enable" ? "Enable" : undefined}
            onConfirm={permissionsModalMode === "enable" ? performToggleEnabled : undefined}
            onClose={() => {
              setIsOpen2(false);
            }}
          />
        )}
        <DeleteTaskModal
          isOpen={isOpen}
          taskName={displayName}
          onClose={() => {
            setIsOpen(false);
          }}
          onConfirm={() => {
            if (deleteSidecar) {
              setIsOpen(false);
              deleteSidecar(sidecar.sidecarId);
            }
          }}
        />
      </>
    );
  };
  ("use client");
  ToastRootContext = React.createContext(undefined);
  ("use client");
  BaseToastAction = React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        disabled: disabled,
        nativeButton = true,
        ...otherProps
      } = props,
      { toast: toast } = useToastRootContext(),
      children = toast.actionProps?.children ?? otherProps.children,
      hasChildren = !!children,
      { getButtonProps: getButtonProps, buttonRef: buttonRef } = useButton({
        disabled: disabled,
        native: nativeButton,
      });
    props = useRenderElement("button", props, {
      ref: [ref, buttonRef],
      state: {
        type: toast.type,
      },
      props: [
        otherProps,
        toast.actionProps,
        getButtonProps,
        {
          children: children,
        },
      ],
    });
    return hasChildren ? props : null;
  });
  ("use client");
  ToastPositionerContext = React.createContext(undefined);
  ("use client");
  React.forwardRef(function (props, ref) {
    var { className: className, render: render, style: style, ...otherProps } = props,
      context = React.useContext(ToastPositionerContext);
    if (context === undefined)
      throw Error(
        "Base UI: ToastPositionerContext is missing. ToastPositioner parts must be placed within <Toast.Positioner>."
      );
    var {
      arrowRef: arrowRef,
      side: side,
      align: align,
      arrowUncentered: arrowUncentered,
      arrowStyles: arrowStyles,
    } = context;
    return useRenderElement("div", props, {
      state: {
        side: side,
        align: align,
        uncentered: arrowUncentered,
      },
      ref: [ref, arrowRef],
      props: [
        {
          style: arrowStyles,
          "aria-hidden": true,
        },
        otherProps,
      ],
    });
  });
  ("use client");
  ToastContext = React.createContext(undefined);
  ("use client");
  BaseToastClose = React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        disabled: disabled,
        nativeButton = true,
        ...otherProps
      } = props,
      toastManager = useToastManager(),
      { toast: toast } = useToastRootContext(),
      expanded = toastManager.useState("expanded"),
      [focused, setFocused] = React.useState(false),
      { getButtonProps: getButtonProps, buttonRef: buttonRef } = useButton({
        disabled: disabled,
        native: nativeButton,
      });
    return useRenderElement("button", props, {
      ref: [ref, buttonRef],
      state: {
        type: toast.type,
      },
      props: [
        {
          "aria-hidden": !expanded && !focused,
          onClick() {
            toastManager.closeToast(toast.id);
          },
          onFocus() {
            setFocused(true);
          },
          onBlur() {
            setFocused(false);
          },
        },
        otherProps,
        getButtonProps,
      ],
    });
  });
  ("use client");
  BaseToastContent = React.forwardRef(function (componentProps, forwardedRef) {
    var { render: render, className: className, style: style, ...props } = componentProps,
      {
        visibleIndex: visibleIndex,
        expanded: expanded,
        recalculateHeight: recalculateHeight,
      } = useToastRootContext(),
      ref = React.useRef(null);
    useIsoLayoutEffect(() => {
      var element = ref.current;
      if (
        element &&
        (recalculateHeight(),
        typeof ResizeObserver === "function" && typeof MutationObserver === "function")
      ) {
        var resizeObserver = new ResizeObserver(() => recalculateHeight(true)),
          mutationObserver = new MutationObserver(() => recalculateHeight(true));
        resizeObserver.observe(element);
        mutationObserver.observe(element, {
          childList: true,
          subtree: true,
          characterData: true,
        });
        return () => {
          resizeObserver.disconnect();
          mutationObserver.disconnect();
        };
      }
    }, [recalculateHeight]);
    return useRenderElement("div", componentProps, {
      ref: [forwardedRef, ref],
      state: {
        expanded: expanded,
        behind: visibleIndex > 0,
      },
      props: props,
    });
  });
  toastIdCounter = 0;
  ("use client");
  BaseToastDescription = React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        id: id,
        children: children,
        ...otherProps
      } = props,
      { toast: toast, setDescriptionId: setDescriptionId } = useToastRootContext(),
      children2 = children ?? toast.description,
      hasDescription = !!children2,
      id2 = usePrefixedId(id);
    useIsoLayoutEffect(() => {
      if (hasDescription) {
        setDescriptionId(id2);
        return () => {
          setDescriptionId(undefined);
        };
      }
    }, [hasDescription, id2, setDescriptionId]);
    props = useRenderElement("p", props, {
      ref: ref,
      state: {
        type: toast.type,
      },
      props: {
        ...otherProps,
        id: id2,
        children: children2,
      },
    });
    return hasDescription ? props : null;
  });
  ("use client");
  ("use client");
  React.forwardRef(function (componentProps, ref) {
    var { toast: toast, ...positionerProps } = componentProps,
      toastManager = useToastManager(),
      defaultPositionerProps = toast.positionerProps ?? activeTriggerProps,
      {
        render: render,
        className: className,
        anchor = defaultPositionerProps.anchor,
        positionMethod = defaultPositionerProps.positionMethod ?? "absolute",
        side = defaultPositionerProps.side ?? "top",
        align = defaultPositionerProps.align ?? "center",
        sideOffset = defaultPositionerProps.sideOffset ?? 0,
        alignOffset = defaultPositionerProps.alignOffset ?? 0,
        collisionBoundary = defaultPositionerProps.collisionBoundary ?? "clipping-ancestors",
        collisionPadding = defaultPositionerProps.collisionPadding ?? 5,
        arrowPadding = defaultPositionerProps.arrowPadding ?? 5,
        sticky = defaultPositionerProps.sticky ?? false,
        disableAnchorTracking = defaultPositionerProps.disableAnchorTracking ?? false,
        collisionAvoidance = defaultPositionerProps.collisionAvoidance ?? POPUP_COLLISION_AVOIDANCE,
        style: style,
        ...props
      } = positionerProps,
      [floating, setFloating] = React.useState(null);
    defaultPositionerProps = toastManager.useState("toastIndex", toast.id);
    toastManager = toastManager.useState("toastVisibleIndex", toast.id);
    var reference = isElement(anchor) ? anchor : null,
      floatingRootContext = useFloatingRootContext({
        open: true,
        onOpenChange: setOpen,
        elements: {
          floating: floating,
          reference: reference,
        },
      }),
      value = useAnchorPositioning({
        anchor: reference,
        positionMethod: positionMethod,
        floatingRootContext: floatingRootContext,
        mounted: true,
        side: side,
        sideOffset: sideOffset,
        align: align,
        alignOffset: alignOffset,
        collisionBoundary: collisionBoundary,
        collisionPadding: collisionPadding,
        sticky: sticky,
        arrowPadding: arrowPadding,
        disableAnchorTracking: disableAnchorTracking,
        keepMounted: true,
        collisionAvoidance: collisionAvoidance,
      });
    reference = React.useMemo(
      () => ({
        side: value.side,
        align: value.align,
        anchorHidden: value.anchorHidden,
      }),
      [value.side, value.align, value.anchorHidden]
    );
    componentProps = usePositioner(componentProps, reference, {
      styles: {
        ...value.positionerStyles,
        ["--toast-index"]:
          toast.transitionStatus === "ending" ? defaultPositionerProps : toastManager,
      },
      transitionStatus: toast.transitionStatus,
      props: props,
      refs: [ref, setFloating],
    });
    return (
      <ToastPositionerContext.Provider value={value}>
        {componentProps}
      </ToastPositionerContext.Provider>
    );
  });
  selectToastMetadata = (state) => state.toastMetadata;
  toastSelectors = {
    toasts: createBaseUiSelector((state) => state.toasts),
    isEmpty: createBaseUiSelector((state) => state.toasts.length === 0),
    toast: createBaseUiSelector(
      selectToastMetadata,
      (toastMetadata, toastId) => toastMetadata.get(toastId)?.value
    ),
    toastIndex: createBaseUiSelector(
      selectToastMetadata,
      (toastMetadata, toastId) => toastMetadata.get(toastId)?.domIndex ?? -1
    ),
    toastOffsetY: createBaseUiSelector(
      selectToastMetadata,
      (toastMetadata, toastId) => toastMetadata.get(toastId)?.offsetY ?? 0
    ),
    toastVisibleIndex: createBaseUiSelector(
      selectToastMetadata,
      (toastMetadata, toastId) => toastMetadata.get(toastId)?.visibleIndex ?? -1
    ),
    hovering: createBaseUiSelector((state) => state.hovering),
    focused: createBaseUiSelector((state) => state.focused),
    expanded: createBaseUiSelector((state) => state.hovering || state.focused),
    expandedOrOutOfFocus: createBaseUiSelector(
      (state) => state.hovering || state.focused || !state.isWindowFocused
    ),
    prevFocusElement: createBaseUiSelector((state) => state.prevFocusElement),
  };
  ToastStore = class extends ReactStore {
    constructor(initialState) {
      super(
        {
          ...initialState,
          toastMetadata: buildToastMetadata(initialState.toasts),
        },
        {},
        toastSelectors
      );
      this.JSC$16011_timers = new Map();
      this.areTimersPaused = false;
      this.JSC$16011_setViewport = (viewport) => {
        this.set("viewport", viewport);
      };
      this.disposeEffect = () => () => {
        this.JSC$16011_timers.forEach((JSC$16011_timer) => {
          JSC$16011_timer.timeout?.clear();
        });
        this.JSC$16011_timers.clear();
      };
      this.addToast = (options) => {
        var limit = this.state,
          timeout = limit.timeout;
        limit = limit.limit;
        var toasts;
        if (!(toasts = options.id)) {
          toastIdCounter += 1;
          toasts = `toast-${Math.random().toString(36).slice(2, 6)}-${toastIdCounter}`;
        }
        var id = toasts;
        if (options.id && (toasts = toastSelectors.toast(this.state, options.id)))
          if (toasts.transitionStatus === "ending")
            removeToast(this, options.id, {
              skipOnRemove: true,
            });
          else {
            let { id: id, transitionStatus: transitionStatus, ...updateOptions } = options;
            this.updateToastInternal(options.id, updateOptions, {
              resetTimer: true,
              markUpdated: true,
            });
            return options.id;
          }
        options = {
          ...options,
          id: id,
          updateKey: 0,
          transitionStatus: "starting",
        };
        toasts = [options, ...this.state.toasts];
        var activeToasts = toasts.filter((item) => item.transitionStatus !== "ending");
        if (activeToasts.length > limit) {
          limit = activeToasts.slice(-(activeToasts.length - limit));
          let set = new Set(limit.map((item) => item.id));
          updateToastList(
            this,
            toasts.map((item) => {
              var limited = set.has(item.id);
              return item.limited !== limited
                ? {
                    ...item,
                    limited: limited,
                  }
                : item;
            })
          );
        } else
          updateToastList(
            this,
            toasts.map((item) =>
              item.limited
                ? {
                    ...item,
                    limited: false,
                  }
                : item
            )
          );
        timeout = options.timeout ?? timeout;
        if (options.type !== "loading" && timeout > 0) {
          startToastTimer(this, id, timeout, () => this.closeToast(id));
        }
        if (toastSelectors.expandedOrOutOfFocus(this.state)) {
          pauseTimers(this);
        }
        return id;
      };
      this.updateToast = (toastId, updates) => {
        this.updateToastInternal(toastId, updates, {
          markUpdated: true,
        });
      };
      this.updateToastInternal = (toastId, updates, options = {}) => {
        var nextTimeout = this.state,
          shouldRunTimer = nextTimeout.timeout;
        nextTimeout = nextTimeout.toasts;
        var existingToast = toastSelectors.toast(this.state, toastId) ?? null;
        if (existingToast && existingToast.transitionStatus !== "ending") {
          var updatedToast = {
            ...existingToast,
            ...updates,
            ...(options.markUpdated && {
              updateKey: (existingToast.updateKey ?? 0) + 1,
            }),
          };
          updateToastList(
            this,
            nextTimeout.map((item) => (item.id === toastId ? updatedToast : item))
          );
          nextTimeout = updatedToast.timeout ?? shouldRunTimer;
          var timeoutChanged = existingToast?.timeout ?? shouldRunTimer;
          updates = Object.hasOwn(updates, "timeout");
          shouldRunTimer =
            updatedToast.transitionStatus !== "ending" &&
            updatedToast.type !== "loading" &&
            nextTimeout > 0;
          var hasTimer = this.JSC$16011_timers.has(toastId);
          timeoutChanged = timeoutChanged !== nextTimeout;
          existingToast = existingToast?.type === "loading";
          if (!shouldRunTimer && hasTimer) {
            this.JSC$16011_timers.get(toastId)?.timeout?.clear();
            this.JSC$16011_timers.delete(toastId);
          } else if (
            shouldRunTimer &&
            (!hasTimer || timeoutChanged || updates || existingToast || options.resetTimer)
          ) {
            if ((options = this.JSC$16011_timers.get(toastId))) {
              options.timeout?.clear();
              this.JSC$16011_timers.delete(toastId);
            }
            startToastTimer(this, toastId, nextTimeout, () => this.closeToast(toastId));
            if (toastSelectors.expandedOrOutOfFocus(this.state)) {
              pauseTimers(this);
            }
          }
        }
      };
      this.closeToast = (toastId) => {
        var closeAll = toastId === undefined,
          currentToasts = this.state,
          limit = currentToasts.limit;
        currentToasts = currentToasts.toasts;
        if (closeAll) {
          var toastsToClose = currentToasts;
          this.JSC$16011_timers.forEach((JSC$16011_timer) => {
            JSC$16011_timer.timeout?.clear();
          });
          this.JSC$16011_timers.clear();
        } else {
          toastsToClose = toastSelectors.toast(this.state, toastId);
          if (!toastsToClose) return;
          toastsToClose = [toastsToClose];
          var toasts = this.JSC$16011_timers.get(toastId);
          if (toasts?.timeout) {
            toasts.timeout.clear();
            this.JSC$16011_timers.delete(toastId);
          }
        }
        var activeCount = 0;
        toasts = currentToasts.map((item) => {
          if (closeAll || item.id === toastId)
            return {
              ...item,
              transitionStatus: "ending",
              height: 0,
            };
          if (item.transitionStatus === "ending") return item;
          var limited = activeCount >= limit;
          activeCount += 1;
          return item.limited !== limited
            ? {
                ...item,
                limited: limited,
              }
            : item;
        });
        toasts = {
          toasts: toasts,
          toastMetadata: buildToastMetadata(toasts),
        };
        if (closeAll || currentToasts.length === 1) {
          toasts.hovering = false;
          toasts.focused = false;
        }
        this.update(toasts);
        toastsToClose.forEach((item) => {
          if (item.transitionStatus !== "ending") item.onClose?.();
        });
        handleFocusManagement(this, toastId);
      };
      this.promiseToast = (promise, options) => {
        var promiseOptions = resolvePromiseOptions(options.loading),
          toastId = this.addToast({
            ...promiseOptions,
            type: "loading",
          });
        promise = promise
          .then((result) => {
            var promiseOptions = resolvePromiseOptions(options.success, result);
            this.updateToast(toastId, {
              ...promiseOptions,
              type: "success",
              timeout: promiseOptions.timeout,
            });
            return result;
          })
          .catch((error) => {
            var promiseOptions = resolvePromiseOptions(options.error, error);
            this.updateToast(toastId, {
              ...promiseOptions,
              type: "error",
              timeout: promiseOptions.timeout,
            });
            return Promise.reject(error);
          });
        if ({}.hasOwnProperty.call(options, "setPromise")) {
          options.setPromise(promise);
        }
        return promise;
      };
      this.handleDocumentPointerDown = (event) => {
        if (event.pointerType === "touch") {
          event = getTarget(event);
          if (!contains(this.state.viewport, event)) {
            resumeTimers(this);
            this.update({
              hovering: false,
              focused: false,
            });
          }
        }
      };
    }
    setFocused(focused) {
      this.set("focused", focused);
    }
  };
  ("use client");
  ("use client");
  toastRootStateAttributesMapping = {
    ...stateAttributesMapping9,
    swipeDirection(direction) {
      return direction
        ? {
            "data-swipe-direction": direction,
          }
        : null;
    },
  };
  BaseToastRoot = React.forwardRef(function (props, forwardedRef) {
    function updateDragOffset(current) {
      ref2.current = current;
      setDragOffset(current);
    }
    function handlePointerDown(event) {
      if (event.button === 0) {
        if (event.pointerType === "touch") {
          pauseTimers(toastManager);
        }
        var current = getTarget(event.nativeEvent);
        if (
          !current ||
          !current.closest(
            'button,a,input,textarea,[role="button"],[data-base-ui-swipe-ignore],[data-swipe-ignore]'
          )
        ) {
          ref3.current = false;
          undefinedRef.current = undefined;
          ref4.current = 0;
          pointerIdRef.current = event.pointerId;
          ref5.current = {
            x: event.clientX,
            y: event.clientY,
          };
          currentRef.current = ref5.current;
          if (ref.current) {
            current = getElementTransform(ref.current);
            ref6.current = current;
            setInitialTransform(current);
            updateDragOffset({
              x: current.x,
              y: current.y,
            });
          }
          setToastHovering(toastManager, true);
          setIsSwiping(true);
          setHasMoved(false);
          setSwipeAxis(null);
          ref7.current = true;
          if ((current = ref.current)) {
            ref8.current?.abort();
            let abortController = new AbortController();
            ref8.current = abortController;
            let doc = getDocument(current);
            doc.addEventListener("pointerup", stableCallback, {
              signal: abortController.signal,
            });
            doc.addEventListener("pointercancel", stableCallback, {
              signal: abortController.signal,
            });
            current.setPointerCapture?.(event.pointerId);
          }
        }
      }
    }
    function handlePointerMove(event) {
      if (event.pointerId === pointerIdRef.current) {
        event.preventDefault();
        if (ref7.current) {
          ref5.current = {
            x: event.clientX,
            y: event.clientY,
          };
          ref7.current = false;
        }
        var clientY = event.clientY,
          clientX = event.clientX;
        var deltaX = event.movementX;
        event = event.movementY;
        if (
          (event < 0 && clientY > currentRef.current.y) ||
          (event > 0 && clientY < currentRef.current.y)
        )
          currentRef.current = {
            x: currentRef.current.x,
            y: clientY,
          };
        if (
          (deltaX < 0 && clientX > currentRef.current.x) ||
          (deltaX > 0 && clientX < currentRef.current.x)
        )
          currentRef.current = {
            x: clientX,
            y: currentRef.current.y,
          };
        deltaX = clientX - ref5.current.x;
        event = clientY - ref5.current.y;
        clientY -= currentRef.current.y;
        clientX -= currentRef.current.x;
        if (
          !hasMoved &&
          Math.sqrt(deltaX * deltaX + event * event) >= 1 &&
          (setHasMoved(true), swipeAxis === null)
        ) {
          let canSwipeHorizontally =
              swipeDirections.includes("left") || swipeDirections.includes("right"),
            canSwipeVertically = swipeDirections.includes("up") || swipeDirections.includes("down");
          if (canSwipeHorizontally && canSwipeVertically) {
            setSwipeAxis(Math.abs(deltaX) > Math.abs(event) ? "horizontal" : "vertical");
          }
        }
        if (undefinedRef.current) {
          var current = undefinedRef.current;
          clientX = getDisplacement(current, clientX, clientY);
          if (clientX > 40) {
            ref3.current = false;
            setCurrentSwipeDirection(current);
          } else {
            if (
              !(
                (swipeDirections.includes("left") && swipeDirections.includes("right")) ||
                (swipeDirections.includes("up") && swipeDirections.includes("down"))
              ) &&
              ref4.current - clientX >= 10
            ) {
              ref3.current = true;
            }
          }
        } else {
          if (swipeAxis === "vertical") {
            if (event > 0) current = "down";
            else if (event < 0) current = "up";
          } else if (swipeAxis === "horizontal") {
            if (deltaX > 0) current = "right";
            else if (deltaX < 0) current = "left";
          } else
            current =
              Math.abs(deltaX) >= Math.abs(event)
                ? deltaX > 0
                  ? "right"
                  : "left"
                : event > 0
                  ? "down"
                  : "up";
          if (current && swipeDirections.includes(current)) {
            undefinedRef.current = current;
            ref4.current = getDisplacement(current, deltaX, event);
            setCurrentSwipeDirection(current);
          }
        }
        clientX = deltaX;
        current = event;
        if (swipeDirections.includes("left") || swipeDirections.includes("right")) {
          if (!swipeDirections.includes("right") && deltaX > 0) {
            clientX = deltaX ** 0.5;
          }
          if (!swipeDirections.includes("left") && deltaX < 0) {
            clientX = -(Math.abs(deltaX) ** 0.5);
          }
        } else {
          clientX = deltaX > 0 ? deltaX ** 0.5 : -(Math.abs(deltaX) ** 0.5);
        }
        if (swipeDirections.includes("up") || swipeDirections.includes("down")) {
          if (!swipeDirections.includes("down") && event > 0) {
            current = event ** 0.5;
          }
          if (!swipeDirections.includes("up") && event < 0) {
            current = -(Math.abs(event) ** 0.5);
          }
        } else {
          current = event > 0 ? event ** 0.5 : -(Math.abs(event) ** 0.5);
        }
        deltaX = clientX;
        event = current;
        current = ref6.current.x;
        clientX = ref6.current.y;
        if (swipeAxis === "horizontal") {
          if (swipeDirections.includes("left") || swipeDirections.includes("right"))
            current += deltaX;
        } else {
          if (
            swipeAxis !== "vertical" &&
            (swipeDirections.includes("left") || swipeDirections.includes("right"))
          )
            current += deltaX;
          if (swipeDirections.includes("up") || swipeDirections.includes("down")) clientX += event;
        }
        updateDragOffset({
          x: current,
          y: clientX,
        });
      }
    }
    var {
        toast: toast,
        render: render,
        className: className,
        swipeDirection = ["down", "right"],
        style: style,
        ...otherProps
      } = props,
      swipeDirections = [];
    if (toast.positionerProps?.anchor === undefined) {
      swipeDirections = Array.isArray(swipeDirection) ? swipeDirection : [swipeDirection];
    }
    var canSwipe = swipeDirections.length > 0,
      toastManager = useToastManager(),
      [swipeDirection2, setSwipeDirection2] = React.useState(undefined),
      setCurrentSwipeDirection = setSwipeDirection2,
      [swiping, setSwiping] = React.useState(false),
      setIsSwiping = setSwiping,
      [hasMovedState, setHasMovedState] = React.useState(false),
      hasMoved = hasMovedState,
      setHasMoved = setHasMovedState,
      [swipeDismissed, setSwipeDismissed] = React.useState(false),
      [dragOffset, setDragOffsetRaw] = React.useState({
        x: 0,
        y: 0,
      }),
      setDragOffset = setDragOffsetRaw,
      [initialTransform, setInitialTransformRaw] = React.useState({
        x: 0,
        y: 0,
        scale: 1,
      }),
      setInitialTransform = setInitialTransformRaw,
      [titleId, setTitleId] = React.useState(),
      [descriptionId, setDescriptionId] = React.useState(),
      [swipeAxisState, setSwipeAxisState] = React.useState(null),
      swipeAxis = swipeAxisState,
      setSwipeAxis = setSwipeAxisState,
      ref = React.useRef(null),
      ref5 = React.useRef({
        x: 0,
        y: 0,
      }),
      ref6 = React.useRef({
        x: 0,
        y: 0,
        scale: 1,
      }),
      undefinedRef = React.useRef(undefined),
      ref4 = React.useRef(0),
      ref3 = React.useRef(false),
      currentRef = React.useRef({
        x: 0,
        y: 0,
      }),
      ref7 = React.useRef(false),
      ref2 = React.useRef({
        x: 0,
        y: 0,
      }),
      pointerIdRef = React.useRef(null),
      ref8 = React.useRef(null),
      index = toastManager.useState("toastIndex", toast.id),
      visibleIndex = toastManager.useState("toastVisibleIndex", toast.id),
      value = toastManager.useState("toastOffsetY", toast.id),
      isFocused = toastManager.useState("focused"),
      expanded = toastManager.useState("expanded");
    useOpenChangeComplete({
      open: toast.transitionStatus !== "ending",
      ref: ref,
      onComplete() {
        if (toast.transitionStatus === "ending") {
          removeToast(toastManager, toast.id);
        }
      },
    });
    var recalculateHeight = useStableCallback((shouldFlushSync = false) => {
      function updateHeight() {
        toastManager.updateToastInternal(toast.id, {
          ref: ref,
          height: offsetHeight,
          ...(toast.transitionStatus === "starting"
            ? {
                transitionStatus: undefined,
              }
            : {}),
        });
      }
      var rootElement = ref.current;
      if (rootElement) {
        var height = rootElement.style.height;
        rootElement.style.height = "auto";
        var offsetHeight = rootElement.offsetHeight;
        rootElement.style.height = height;
        if (shouldFlushSync) {
          ReactDOM.flushSync(updateHeight);
        } else {
          updateHeight();
        }
      }
    });
    useIsoLayoutEffect(recalculateHeight, [recalculateHeight]);
    useIsoLayoutEffect(
      () => () => {
        ref8.current?.abort();
      },
      []
    );
    var stableCallback = useStableCallback((event) => {
      if (event.pointerId === pointerIdRef.current) {
        pointerIdRef.current = null;
        ref8.current?.abort();
        ref8.current = null;
        setIsSwiping(false);
        setHasMoved(false);
        setSwipeAxis(null);
        var startTransform = ref6.current;
        if (event.type === "pointercancel" || ref3.current) {
          updateDragOffset({
            x: startTransform.x,
            y: startTransform.y,
          });
          setCurrentSwipeDirection(undefined);
        } else {
          event = false;
          var currentOffset = ref2.current,
            deltaX = currentOffset.x - startTransform.x;
          currentOffset = currentOffset.y - startTransform.y;
          for (let direction of swipeDirections) {
            switch (direction) {
              case "right":
                if (deltaX > 40) {
                  event = true;
                  var dismissDirection = "right";
                }
                break;
              case "left":
                if (deltaX < -40) {
                  event = true;
                  dismissDirection = "left";
                }
                break;
              case "down":
                if (currentOffset > 40) {
                  event = true;
                  dismissDirection = "down";
                }
                break;
              case "up":
                if (currentOffset < -40) {
                  event = true;
                  dismissDirection = "up";
                }
            }
            if (event) break;
          }
          if (event) {
            setCurrentSwipeDirection(dismissDirection);
            setSwipeDismissed(true);
            toastManager.closeToast(toast.id);
          } else {
            updateDragOffset({
              x: startTransform.x,
              y: startTransform.y,
            });
            setCurrentSwipeDirection(undefined);
          }
        }
      }
    });
    React.useEffect(() => {
      if (canSwipe) {
        var rootElement = ref.current;
        if (rootElement)
          return addEventListenerWithCleanup(
            rootElement,
            "touchmove",
            function (event) {
              if (contains(rootElement, getTarget(event))) {
                event.preventDefault();
              }
            },
            {
              passive: false,
            }
          );
      }
    }, [canSwipe]);
    var isHighPriority = toast.priority === "high";
    isFocused = {
      role: isHighPriority ? "alertdialog" : "dialog",
      tabIndex: 0,
      "aria-modal": false,
      "aria-labelledby": titleId,
      "aria-describedby": descriptionId,
      "aria-hidden": isHighPriority && !isFocused ? true : undefined,
      onPointerDown: canSwipe ? handlePointerDown : undefined,
      onPointerMove: canSwipe ? handlePointerMove : undefined,
      onPointerUp: canSwipe ? stableCallback : undefined,
      onPointerCancel: canSwipe ? stableCallback : undefined,
      onKeyDown: function (event) {
        if (
          event.key === "Escape" &&
          ref.current &&
          contains(ref.current, activeElement(getDocument(ref.current)))
        ) {
          toastManager.closeToast(toast.id);
        }
      },
      inert: inertValue(toast.limited),
      style: {
        ...(swiping ||
        dragOffset.x !== initialTransform.x ||
        dragOffset.y !== initialTransform.y ||
        swipeDismissed
          ? {
              transition: swiping ? "none" : undefined,
              transform: swiping
                ? `translateX(${dragOffset.x}px) translateY(${dragOffset.y}px) scale(${initialTransform.scale})`
                : undefined,
              ["--toast-swipe-movement-x"]: `${dragOffset.x - initialTransform.x}px`,
              ["--toast-swipe-movement-y"]: `${dragOffset.y - initialTransform.y}px`,
            }
          : {
              ["--toast-swipe-movement-x"]: "0px",
              ["--toast-swipe-movement-y"]: "0px",
            }),
        ["--toast-index"]: toast.transitionStatus === "ending" ? index : visibleIndex,
        ["--toast-offset-y"]: `${value}px`,
        ["--toast-height"]: toast.height ? `${toast.height}px` : undefined,
      },
    };
    value = React.useMemo(
      () => ({
        rootRef: ref,
        toast: toast,
        titleId: titleId,
        setTitleId: setTitleId,
        descriptionId: descriptionId,
        setDescriptionId: setDescriptionId,
        swiping: swiping,
        swipeDirection: swipeDirection2,
        recalculateHeight: recalculateHeight,
        index: index,
        visibleIndex: visibleIndex,
        expanded: expanded,
      }),
      [
        toast,
        titleId,
        descriptionId,
        swiping,
        swipeDirection2,
        recalculateHeight,
        index,
        visibleIndex,
        expanded,
      ]
    );
    props = useRenderElement("div", props, {
      ref: [forwardedRef, value.rootRef],
      state: {
        transitionStatus: toast.transitionStatus,
        expanded: expanded,
        limited: toast.limited || false,
        type: toast.type,
        swiping: value.swiping,
        swipeDirection: value.swipeDirection,
      },
      stateAttributesMapping: toastRootStateAttributesMapping,
      props: [isFocused, otherProps],
    });
    return <ToastRootContext.Provider value={value}>{props}</ToastRootContext.Provider>;
  });
  ("use client");
  BaseToastTitle = React.forwardRef(function (props, ref) {
    var {
        render: render,
        className: className,
        style: style,
        id: id,
        children: children,
        ...otherProps
      } = props,
      { toast: toast, setTitleId: setTitleId } = useToastRootContext(),
      children2 = children ?? toast.title,
      hasTitle = !!children2,
      id2 = usePrefixedId(id);
    useIsoLayoutEffect(() => {
      if (hasTitle) {
        setTitleId(id2);
        return () => {
          setTitleId(undefined);
        };
      }
    }, [hasTitle, id2, setTitleId]);
    props = useRenderElement("h2", props, {
      ref: ref,
      state: {
        type: toast.type,
      },
      props: {
        ...otherProps,
        id: id2,
        children: children2,
      },
    });
    return hasTitle ? props : null;
  });
  ("use client");
  ("use client");
  ToastViewport = React.forwardRef(function (props, forwardedRef) {
    function handleFocus(event) {
      var viewport = toastManager.state.viewport;
      if (viewport) {
        ref.current = true;
        if (event.relatedTarget === viewport) {
          toasts[0]?.ref?.current?.focus();
        } else {
          restoreToastPrevFocus(toastManager);
        }
      }
    }
    function tryResumeTimers() {
      var hasEndingToast = toastManager.state.toasts.some(
        (toast) => toast.transitionStatus === "ending"
      );
      if (toastManager.state.isWindowFocused && !hasEndingToast && !ref2.current && ref3.current) {
        resumeTimers(toastManager);
        setToastHovering(toastManager, false);
        ref3.current = false;
      }
    }
    function onMouseEnter() {
      pauseTimers(toastManager);
      setToastHovering(toastManager, true);
      ref3.current = false;
    }
    function onPointerUp(event) {
      if (event.pointerType === "touch") {
        ref2.current = false;
        tryResumeTimers();
      }
    }
    function onFocus() {
      if (ref.current) {
        ref.current = false;
      } else {
        if (
          !isFocused &&
          matchesFocusVisible(activeElement(getDocument(toastManager.state.viewport)))
        ) {
          toastManager.setFocused(true);
          pauseTimers(toastManager);
        }
      }
    }
    var {
        render: render,
        className: className,
        style: style,
        children: children,
        ...otherProps
      } = props,
      toastManager = useToastManager(),
      timeout = useTimeout(),
      ref = React.useRef(false),
      ref3 = React.useRef(false),
      ref2 = React.useRef(false),
      isEmpty = toastManager.useState("isEmpty"),
      toasts = toastManager.useState("toasts"),
      isFocused = toastManager.useState("focused"),
      expanded = toastManager.useState("expanded"),
      prevFocusElement = toastManager.useState("prevFocusElement"),
      height = toasts[0]?.height ?? 0,
      hasEndingToasts = React.useMemo(
        () => toasts.some((item) => item.transitionStatus === "ending"),
        [toasts]
      ),
      highPriorityToasts = React.useMemo(
        () => toasts.filter((item) => item.priority === "high"),
        [toasts]
      );
    React.useEffect(() => {
      var viewport = toastManager.state.viewport;
      if (viewport)
        return addEventListenerWithCleanup(getWindow(viewport), "keydown", function (event) {
          if (!(isEmpty || event.key !== "F6" || getTarget(event) === viewport)) {
            event.preventDefault();
            toastManager.set("prevFocusElement", activeElement(getDocument(viewport)));
            viewport?.focus({
              preventScroll: true,
            });
            pauseTimers(toastManager);
            toastManager.setFocused(true);
          }
        });
    }, [toastManager, isEmpty]);
    React.useEffect(() => {
      var viewport = toastManager.state.viewport;
      if (viewport && !isEmpty) {
        var win = getWindow(viewport);
        return mergeCleanups(
          addEventListenerWithCleanup(
            win,
            "blur",
            function (event) {
              if (getTarget(event) === win) {
                toastManager.set("isWindowFocused", false);
                pauseTimers(toastManager);
              }
            },
            true
          ),
          addEventListenerWithCleanup(
            win,
            "focus",
            function (event) {
              if (!event.relatedTarget) {
                event = getTarget(event);
                var focusedElement = activeElement(getDocument(viewport));
                if (!(
                  event !== win &&
                  contains(viewport, event) &&
                  matchesFocusVisible(focusedElement)
                )) {
                  resumeTimers(toastManager);
                }
                timeout.start(0, () => {
                  toastManager.set("isWindowFocused", true);
                });
              }
            },
            true
          )
        );
      }
    }, [toastManager, timeout, isEmpty]);
    React.useEffect(() => {
      var viewport = toastManager.state.viewport;
      if (viewport && !isEmpty)
        return addEventListenerWithCleanup(
          getDocument(viewport),
          "pointerdown",
          toastManager.handleDocumentPointerDown,
          true
        );
    }, [isEmpty, toastManager]);
    React.useEffect(tryResumeTimers, [hasEndingToasts, toastManager]);
    props = useRenderElement("div", props, {
      ref: [forwardedRef, toastManager.JSC$16011_setViewport],
      state: {
        expanded: expanded,
      },
      props: [
        {
          tabIndex: -1,
          role: "region",
          "aria-live": "polite",
          "aria-atomic": false,
          "aria-relevant": "additions text",
          "aria-label": "Notifications",
          onMouseEnter: onMouseEnter,
          onMouseMove: onMouseEnter,
          onMouseLeave: function () {
            if (hasEndingToasts || ref2.current) {
              ref3.current = true;
            } else {
              resumeTimers(toastManager);
              setToastHovering(toastManager, false);
            }
          },
          onFocus: onFocus,
          onBlur: function (event) {
            if (isFocused && !contains(toastManager.state.viewport, event.relatedTarget)) {
              toastManager.setFocused(false);
              resumeTimers(toastManager);
            }
          },
          onKeyDown: function (event) {
            if (
              event.key === "Tab" &&
              event.shiftKey &&
              getTarget(event.nativeEvent) === toastManager.state.viewport
            ) {
              event.preventDefault();
              restoreToastPrevFocus(toastManager);
              resumeTimers(toastManager);
            }
          },
          onClick: onFocus,
          onPointerDown: function (event) {
            if (event.pointerType === "touch") {
              ref2.current = true;
            }
          },
          onPointerUp: onPointerUp,
          onPointerCancel: onPointerUp,
        },
        {
          style: {
            ["--toast-frontmost-height"]: height ? `${height}px` : undefined,
          },
        },
        otherProps,
        {
          children: (
            <>
              {!isEmpty && prevFocusElement && <FocusGuard onFocus={handleFocus} />}
              {children}
              {!isEmpty && prevFocusElement && <FocusGuard onFocus={handleFocus} />}
            </>
          ),
        },
      ],
    });
    return (
      <>
        {!isEmpty && prevFocusElement && <FocusGuard onFocus={handleFocus} />}
        {props}
        {!isFocused && highPriorityToasts.length > 0 && (
          <div style={style8}>
            {highPriorityToasts.map((item) => (
              <div key={item.id} role="alert" aria-atomic>
                <div>{item.title}</div>
                <div>{item.description}</div>
              </div>
            ))}
          </div>
        )}
      </>
    );
  });
  ToastRoot = React.forwardRef(
    (
      {
        children: children,
        toast: toast,
        swipeDirection = ["down", "right"],
        className: className,
        ...otherProps
      },
      ref
    ) => (
      <BaseToastRoot
        ref={ref}
        toast={toast}
        swipeDirection={swipeDirection}
        className={joinClassNames(
          "toast-root agy-toast surface-glass bg-card text-foreground rounded-xl border border-border shadow-lg",
          "w-full box-border select-none touch-none pointer-events-auto",
          "focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-primary",
          className
        )}
        {...otherProps}
      >
        {children}
      </BaseToastRoot>
    )
  );
  ToastRoot.displayName = "Toast.Root";
  ToastContent = React.forwardRef(
    ({ children: children, className: className, ...otherProps }, ref) => (
      <BaseToastContent
        ref={ref}
        className={joinClassNames(
          "p-3 flex flex-col gap-2 overflow-hidden",
          "transition-opacity duration-[250ms] data-behind:opacity-0 data-behind:data-expanded:opacity-100",
          className
        )}
        {...otherProps}
      >
        {children}
      </BaseToastContent>
    )
  );
  ToastContent.displayName = "Toast.Content";
  ToastTitle = React.forwardRef(({ className: className, ...otherProps }, ref) => (
    <BaseToastTitle
      ref={ref}
      render={<div />}
      className={joinClassNames("font-medium leading-normal select-text", className)}
      {...otherProps}
    />
  ));
  ToastTitle.displayName = "Toast.Title";
  ToastDescription = React.forwardRef(({ className: className, ...otherProps }, ref) => (
    <BaseToastDescription
      ref={ref}
      className={joinClassNames(
        "text-secondary-foreground leading-snug select-text flex flex-col gap-1",
        className
      )}
      {...otherProps}
    />
  ));
  ToastDescription.displayName = "Toast.Description";
  ToastClose = React.forwardRef(({ className: className, ...otherProps }, ref) => (
    <BaseToastClose
      ref={ref}
      className={joinClassNames(
        "text-secondary-foreground hover:text-foreground p-0.5 leading-none shrink-0 cursor-pointer transition-colors rounded-sm",
        "focus:outline-none focus-visible:outline-2 focus-visible:outline-primary",
        className
      )}
      {...otherProps}
    />
  ));
  ToastClose.displayName = "Toast.Close";
  ToastAction = React.forwardRef(
    (
      { className: className, render = <Button variant="secondary" size="sm" />, ...otherProps },
      ref
    ) => <BaseToastAction ref={ref} render={render} className={className} {...otherProps} />
  );
  ToastAction.displayName = "Toast.Action";
  OverlayScrollableContainer = ({ children: children, className: className }) => {
    var viewportRef = React.useRef(null),
      [container, setContainer] = React.useState(null),
      ref = React.useCallback((current) => {
        viewportRef.current = current;
        setContainer(current);
      }, []);
    return (
      <div className="relative w-full min-h-0 flex-grow flex flex-col">
        <div
          ref={ref}
          tabIndex={-1}
          className={joinClassNames(
            "w-full h-full min-h-0 flex-grow overflow-auto outline-none jetski-scrollable-element",
            className
          )}
        >
          <ScrollContainerProvider container={container}>{children}</ScrollContainerProvider>
        </div>
        <OverlayScrollbar viewportRef={viewportRef} />
        <OverlayScrollbar viewportRef={viewportRef} orientation="horizontal" />
      </div>
    );
  };
  EMPTY_DECORATORS = [];
  customUrlSchemes2 = ["notification"];
  HTTPS_URL_LINKIFY_REGEX = /(https:\/\/[^\s<>"']*[^\s<>"'.,;:!?)\]}])/g;
  BUGANIZER_OR_HTTPS_URL_REGEX = /(b\/\d{7,}|https:\/\/[^\s<>"']*[^\s<>"'.,;:!?)\]}])/g;
  ToastItem = React.memo(
    ({
      toastItem: toastItem,
      tokenizationService: tokenizationService,
      close: close,
      onNestedOverlayOpenChange: onNestedOverlayOpenChange,
    }) => {
      var viewModel = toastItem.data?.viewModel,
        instanceId = toastItem.data?.instanceId ?? 0,
        toastNotification = viewModel?.kind === "notification" ? viewModel.notification : undefined,
        {
          isBrowserPaneAvailable: isBrowserPaneAvailable,
          browserPane: browserPane,
          resolveLinkOpenTarget: resolveLinkOpenTarget,
          openUrlInBrowserPane: openUrlInBrowserPane,
          openWebUrlExternally: openWebUrlExternally,
          getTargetTreeId: getTargetTreeId,
        } = useLinkOpenPolicy(),
        chatPills = useChatPills(),
        getBuganizerShortlinkUrl = useBuildBindings()?.corpHost?.getBuganizerShortlinkUrl,
        getAgentState = useGetAgentState(),
        context = React.useContext(AgentServiceContext),
        ref = React.useRef(true),
        ref2 = React.useRef(new Map()),
        swipeDirection = viewModel ? unwrapToastViewModel(viewModel) : undefined,
        current = toastItem.transitionStatus === "ending" ? undefined : swipeDirection,
        ref3 = React.useRef(current),
        ref4 = React.useRef(resolveLinkOpenTarget),
        ref5 = React.useRef(openUrlInBrowserPane),
        ref6 = React.useRef(openWebUrlExternally),
        ref7 = React.useRef(getTargetTreeId);
      React.useLayoutEffect(() => {
        ref3.current = current;
        ref4.current = resolveLinkOpenTarget;
        ref5.current = openUrlInBrowserPane;
        ref6.current = openWebUrlExternally;
        ref7.current = getTargetTreeId;
      });
      React.useEffect(() => {
        ref.current = true;
        return () => {
          ref.current = false;
        };
      }, []);
      var value = React.useMemo(
          () => ({
            onNestedOverlayOpenChange: onNestedOverlayOpenChange
              ? (isOpen) => {
                  onNestedOverlayOpenChange(toastItem.id, isOpen);
                }
              : undefined,
          }),
          [onNestedOverlayOpenChange, toastItem.id]
        ),
        openUri = React.useCallback(
          async (uri, event, options) => {
            if (uri && ref.current && current && ref3.current === current) {
              var targetTreeId = ref7.current(),
                linkGeneration = nextLinkOpenGeneration(),
                resolvedUri = uri;
              if (isBookmarkUrlUri(uri)) {
                let baseUri = uri.split("#", 1)[0],
                  requestGeneration = (ref2.current.get(baseUri) ?? 0) + 1;
                ref2.current.set(baseUri, requestGeneration);
                let snapshotBookmarkUrl = getSnapshotBookmarkUrl(
                  getAgentState(extractBrainCascadeId(uri))?.artifactSnapshots,
                  uri
                );
                if (snapshotBookmarkUrl) resolvedUri = snapshotBookmarkUrl;
                else if (typeof context?.readFile === "function") {
                  let bookmarkUrl = await loadBookmarkUrl(baseUri, (filePath) =>
                    context.readFile(filePath)
                  );
                  if (
                    !ref.current ||
                    ref3.current !== current ||
                    ref2.current.get(baseUri) !== requestGeneration ||
                    linkOpenGeneration !== linkGeneration
                  )
                    return;
                  resolvedUri =
                    getSnapshotBookmarkUrl(
                      getAgentState(extractBrainCascadeId(uri))?.artifactSnapshots,
                      uri
                    ) ??
                    bookmarkUrl ??
                    uri;
                }
              }
              if (
                (options?.useExternalBrowser ||
                  options?.target === "external" ||
                  (!toastNotification?.openUri &&
                    event &&
                    (event.button !== 0 ||
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey))) &&
                /^https?:\/\//i.test(resolvedUri)
              ) {
                ref6.current(resolvedUri);
              } else {
                if (toastNotification?.openUri) {
                  if (options?.target === "preview" || options?.useExternalBrowser) {
                    toastNotification.openUri(resolvedUri, {
                      target: options?.target,
                      useExternalBrowser: options?.useExternalBrowser,
                    });
                  } else {
                    toastNotification.openUri(resolvedUri);
                  }
                } else {
                  if (!(
                    ref4.current(resolvedUri, {
                      event: event,
                      target: options?.target,
                      useExternalBrowser: options?.useExternalBrowser,
                    }) === "preview" &&
                    ref5.current &&
                    ref5.current(resolvedUri, targetTreeId) !== false
                  )) {
                    if (/^https?:\/\//i.test(resolvedUri)) {
                      ref6.current(resolvedUri);
                    }
                  }
                }
              }
              close(toastItem.id);
            }
          },
          [current, getAgentState, context, toastNotification, toastItem.id, close]
        );
      swipeDirection = React.useCallback(
        (targetUrl, targetTreeId) => {
          if (!ref.current || !current || ref3.current !== current) return false;
          nextLinkOpenGeneration();
          if (toastNotification?.openUri) {
            toastNotification.openUri(targetUrl, {
              target: "preview",
            });
            close(toastItem.id);
            return true;
          }
          if (!ref5.current) return false;
          targetUrl = ref5.current(targetUrl, targetTreeId);
          if (targetUrl !== false) {
            close(toastItem.id);
          }
          return targetUrl;
        },
        [current, toastNotification, close, toastItem.id]
      );
      var openUrlInPreview =
          isBrowserPaneAvailable && openUrlInBrowserPane ? swipeDirection : undefined,
        value2 = React.useMemo(
          () => ({
            isBrowserPaneAvailable: !!openUrlInPreview,
            openUrlInBrowserPane: openUrlInPreview,
            getTargetTreeId: getTargetTreeId,
            isOverridden: true,
            linkWrapper: LinkWrapper,
            browserPane: browserPane,
          }),
          [openUrlInPreview, getTargetTreeId, browserPane]
        ),
        handleNotificationAction = React.useCallback(
          (targetNotification, action, event) => {
            if (action) {
              if (targetNotification.actionCallback) {
                targetNotification.actionCallback();
                close(toastItem.id);
              } else {
                if (action.url) {
                  openUri(action.url, event);
                } else {
                  close(toastItem.id);
                }
              }
            }
          },
          [openUri, toastItem.id, close]
        );
      if (!viewModel) return null;
      swipeDirection = viewModel.kind === "notification" ? ["down", "right"] : [];
      if (viewModel.kind === "permission") {
        tokenizationService = viewModel.request;
        instanceId = [
          ...tokenizationService.actions.filter((action) => action.style === "primary"),
          ...tokenizationService.actions.filter((action) => action.style !== "primary"),
        ];
        return (
          <ToastRoot
            key={toastItem.id}
            toast={toastItem}
            swipeDirection={swipeDirection}
            data-testid="toast-permission"
            data-permission-id={tokenizationService.id}
          >
            <ToastContent>
              <div className="flex flex-col gap-1">
                <ToastTitle>{tokenizationService.title}</ToastTitle>
                {tokenizationService.message && (
                  <ToastDescription>{tokenizationService.message}</ToastDescription>
                )}
              </div>
              <div className="flex justify-start gap-2 pt-1">
                {instanceId.map((item, index) => (
                  <ToastAction
                    key={index}
                    render={
                      <Button
                        variant={item.style === "primary" ? "primary" : "secondary"}
                        size="sm"
                      />
                    }
                    onClick={(event) => {
                      event.stopPropagation();
                      item.onClick();
                      close(toastItem.id);
                    }}
                  >
                    {item.label}
                  </ToastAction>
                ))}
              </div>
            </ToastContent>
          </ToastRoot>
        );
      }
      var notification = viewModel.notification,
        url = notification.primaryAction?.url;
      viewModel = notification.editorWorkspaceUri
        ? basename(notification.editorWorkspaceUri)
        : undefined;
      return (
        <ToastRoot
          key={toastItem.id}
          toast={toastItem}
          swipeDirection={swipeDirection}
          data-testid="toast-notification"
          data-notification-tag={notification.tag}
        >
          <NestedOverlayContext.Provider value={value}>
            <BrowserPaneContext.Provider value={value2}>
              <ToastContent>
                <React.Fragment key={instanceId}>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <ToastTitle className="flex-1 min-w-0">
                        {notification.isMarkdown ? (
                          <CustomMarkdown
                            markdown={notification.title}
                            openUri={openUri}
                            openUrlInPreview={openUrlInPreview}
                            tokenizationService={tokenizationService}
                            chatPills={chatPills}
                          />
                        ) : (
                          <span>
                            {linkifyNotificationText(
                              notification.title,
                              openUri,
                              openUrlInPreview,
                              getBuganizerShortlinkUrl
                            )}
                          </span>
                        )}
                      </ToastTitle>
                      <ToastClose aria-label="Dismiss notification">
                        <SymbolIcon name="close" size={16} />
                      </ToastClose>
                    </div>
                    {notification.message && (
                      <ToastDescription render={notification.isMarkdown ? <div /> : undefined}>
                        {notification.isMarkdown ? (
                          <CustomMarkdown
                            markdown={notification.message}
                            openUri={openUri}
                            openUrlInPreview={openUrlInPreview}
                            tokenizationService={tokenizationService}
                            customUrlSchemes={customUrlSchemes2}
                            chatPills={chatPills}
                          />
                        ) : (
                          <span className="whitespace-pre-line">
                            {linkifyNotificationText(
                              notification.message,
                              openUri,
                              openUrlInPreview,
                              getBuganizerShortlinkUrl
                            )}
                          </span>
                        )}
                      </ToastDescription>
                    )}
                    {viewModel && (
                      <span className="text-[10px] opacity-75 font-mono">{viewModel}</span>
                    )}
                  </div>
                  {notification.primaryAction && (
                    <div className="flex justify-start pt-1">
                      <LinkWrapper
                        href={url}
                        as="span"
                        onOpenInPreview={
                          isBrowserPaneAvailable && openUrlInBrowserPane && url
                            ? () => {
                                openUri(url, undefined, {
                                  target: "preview",
                                });
                              }
                            : undefined
                        }
                        onOpenInExternal={
                          url
                            ? () => {
                                openUri(url, undefined, {
                                  useExternalBrowser: true,
                                  target: "external",
                                });
                              }
                            : undefined
                        }
                      >
                        <ToastAction
                          data-testid="toast-notification-action"
                          onClick={(event) => {
                            event.stopPropagation();
                            handleNotificationAction(
                              notification,
                              notification.primaryAction,
                              event
                            );
                          }}
                        >
                          {notification.primaryAction.label}
                        </ToastAction>
                      </LinkWrapper>
                    </div>
                  )}
                </React.Fragment>
              </ToastContent>
            </BrowserPaneContext.Provider>
          </NestedOverlayContext.Provider>
        </ToastRoot>
      );
    }
  );
  ToastItem.displayName = "ToastItem";
  NotificationToastHost = () => (
    <ToastProvider limit={5}>
      <NotificationToastViewport />
    </ToastProvider>
  );
  useFastPickInputChange = (currentModeTitle, setActivePrefix, setQuery) =>
    React.useCallback(
      (inputValue) => {
        var matchedMode = Object.values(fastPickModes).find((item) =>
          item.prefix.some((item) => inputValue.toLowerCase().startsWith(item))
        );
        if (matchedMode) {
          if (matchedMode.title !== currentModeTitle) {
            setActivePrefix(matchedMode);
          } else {
            matchedMode = matchedMode.prefix.find((item) =>
              inputValue.toLowerCase().startsWith(item)
            );
            setQuery(inputValue.slice(matchedMode.length).trim());
          }
        } else {
          setQuery(inputValue);
        }
      },
      [setActivePrefix, setQuery, currentModeTitle]
    );
  results = [];
  CodeSearchFastPick = ({
    setActivePrefix: setActivePrefix,
    query: query,
    setQuery: setQuery,
    handleClose: handleClose,
  }) => {
    var openAuxTab = useOpenAuxTab(),
      items = useRecentFilePickerItems(),
      { results: results, isLoading: isLoading, resultsQuery: resultsQuery } = useCodeSearch(query),
      items2 = React.useMemo(
        () =>
          resultsQuery
            ? [
                {
                  id: "code_search_results",
                  preScored: true,
                  items: results.map((item) => ({
                    type: "basic",
                    item: mapCodeSearchResultToItem(item),
                  })),
                },
              ]
            : items.length === 0
              ? []
              : [
                  {
                    id: "code_search_recent_files",
                    barrier: {
                      type: "label",
                      label: "Recent files",
                    },
                    preScored: true,
                    items: items,
                  },
                ],
        [results, items, resultsQuery]
      ),
      handleInputChange = useFastPickInputChange("Code Search", setActivePrefix, setQuery);
    return (
      <FastPickModal
        items={items2}
        collapseLargeGroups={!resultsQuery}
        wrapNavigation
        emptyMessage={resultsQuery ? undefined : "Type to search file contents"}
        selectOrClose={(selectedItem) => {
          if (selectedItem) {
            openAuxTab({
              type: "fileView",
              fileView: {
                fileUri: selectedItem.id,
              },
            });
          }
          handleClose();
        }}
        inputBoxProps={{
          placeholder: "Search file contents...",
          prefix: fastPickModes["Code Search"],
          onPrefixDelete: () => {
            setActivePrefix(undefined);
            setQuery("");
          },
          onPrefixChange: (prefix) => {
            setActivePrefix(prefix);
          },
          isLoading: isLoading,
        }}
        initialInput={query}
        onInputChange={handleInputChange}
        scorer={scorer}
      />
    );
  };
  useCommandPaletteSections = (charPrefixes, query) => {
    var commandPaletteFeature = useFeatureManager().get("commandPaletteFeature"),
      [sections, setSections] = React.useState([]),
      [isFetching, setIsFetching] = React.useState(false),
      [completedQuery, setCompletedQuery] = React.useState();
    React.useEffect(() => {
      if (commandPaletteFeature) {
        var isActive = true,
          fetchSections = async () => {
            setIsFetching(true);
            try {
              let matchingProviders = commandPaletteFeature.providers.filter(
                  (provider) =>
                    provider.charPrefix !== undefined && charPrefixes.includes(provider.charPrefix)
                ),
                settledResults = await Promise.allSettled(
                  matchingProviders.map((item) => item.getSections(query))
                );
              if (isActive) {
                var loadedSections = settledResults
                  .filter((item) => item.status === "fulfilled")
                  .flatMap((item) => item.value);
                setSections(loadedSections);
                setCompletedQuery(query);
              }
            } finally {
              undefined;
              if (isActive) {
                setIsFetching(false);
              }
            }
          };
        if (query === "") fetchSections();
        else {
          setIsFetching(true);
          var timeoutId = setTimeout(() => {
            fetchSections();
          }, 300);
        }
        return () => {
          isActive = false;
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
        };
      }
      setCompletedQuery(query);
    }, [query, commandPaletteFeature, charPrefixes]);
    return {
      sections: sections,
      isLoading: isFetching || completedQuery !== query,
    };
  };
  mapCommandToFastPickItem = (command) => ({
    id: command.id,
    label: command.label,
    description: command.description,
    descriptionOrientation: command.descriptionOrientation ?? "vertical",
    detail: command.detail,
    labelMatch: command.labelMatchRanges?.map((labelMatchRange) => ({
      start: labelMatchRange.startOffset,
      end: labelMatchRange.endOffsetExclusive,
    })),
    icon:
      typeof command.icon === "string" ? (
        <SymbolIcon name={command.icon} size={16} />
      ) : (
        command.icon
      ),
  });
  scorer2 = {
    score: (query, item) => ({
      score: scoreFuzzyMatch(query, item.label),
    }),
    filter: (query, item) => {
      query = query.trim().toLowerCase();
      return matchesConversationSearchQuery({
        query: query,
        title: item.label,
        cascadeId: item.id,
        projectId: item.searchText ?? item.description ?? "",
      });
    },
  };
  useVisibleConversationSummaries = () => {
    var selector = useSelector(selectVisibleProjectConversations),
      activeCascadeId = useActiveCascadeId();
    return React.useMemo(() => {
      var summaries = Object.fromEntries(selector.map((item) => [item.cascadeId, item.summary])),
        currentWorkspaceUri = activeCascadeId
          ? (selector.find((item) => item.cascadeId === activeCascadeId)?.summary.workspaces[0]
              ?.workspaceFolderAbsoluteUri ?? "")
          : "";
      return {
        summaries: {
          summaries: summaries,
        },
        currentWorkspaceUri: currentWorkspaceUri,
        currentCascadeId: activeCascadeId || "",
      };
    }, [selector, activeCascadeId]);
  };
  useEnvironmentName = (cascadeId) => {
    var projectManagementService = useProjectManagementService(),
      projectId = useConversationProjectId(cascadeId),
      conversationWorkspaceUri = useConversationWorkspaceUri(cascadeId),
      getConversationEnvironmentId = useGetConversationEnvironmentId(),
      resolvedProjectId = projectId ? projectId : undefined;
    projectId = React.useMemo(() => {
      if (resolvedProjectId)
        return projectManagementService.getProjectStateProvider(resolvedProjectId);
    }, [resolvedProjectId, projectManagementService]);
    var observableState = useObservableState(projectId);
    return React.useMemo(() => {
      if (cascadeId) {
        var conversationEnvironmentId = getConversationEnvironmentId(cascadeId);
        if (conversationEnvironmentId) {
          if (observableState && observableState.project) {
            let environment = (observableState.project.environments?.environments ?? []).find(
              (item) => item.id === conversationEnvironmentId
            );
            if (environment && environment.name) return environment.name;
          }
          if (conversationWorkspaceUri) return getWorkspaceDisplayName(conversationWorkspaceUri);
        }
      }
    }, [cascadeId, observableState, conversationWorkspaceUri, getConversationEnvironmentId]);
  };
  useHasCascadeEnvironment = (cascadeId) => {
    var getConversationEnvironmentId = useGetConversationEnvironmentId();
    return React.useMemo(
      () => (cascadeId ? !!getConversationEnvironmentId(cascadeId) : false),
      [cascadeId, getConversationEnvironmentId]
    );
  };
  DEFAULT_SUBTITLE_CONTEXT = {
    setting: "on",
    groupBy: "none",
  };
  useConversationSubtitle = (cascadeId, parts, context = DEFAULT_SUBTITLE_CONTEXT) => {
    var isForked = useFeatureManager(),
      isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
      worktrees = isForked.get("vcsWorkspaceCreation")?.worktrees ?? false,
      standaloneWorkspace =
        isForked.get("projectsCustomizations")?.hideStandaloneWorkspaceSubtitle ?? false,
      environmentName = useEnvironmentName(cascadeId),
      projectLabel = useConversationProjectLabel(cascadeId);
    isForked = useHasCascadeEnvironment(cascadeId);
    var { projectId: projectId, isCloud: isCloud } = useTrajectorySummaryMeta(cascadeId),
      project = useConversationWorkspaceUri(cascadeId),
      isStandalone = !projectId || projectId === "outside-of-project",
      hasProjectLabel = !!projectLabel && !isStandaloneLabel(projectLabel);
    project =
      (!isStandalone && hasProjectLabel) || standaloneWorkspace || isCloud || !project
        ? undefined
        : getWorkspaceDisplayName(project);
    standaloneWorkspace = isStandalone ? project : undefined;
    project = hasProjectLabel ? projectLabel : project;
    projectLabel = useSelector((state) =>
      cascadeId ? state.newConvoWorkspace.convosWithPendingCreationEnvs[cascadeId] : undefined
    );
    environmentName = hasProjectLabel ? environmentName : undefined;
    if (projectLabel && projectLabel !== "workspace") {
      environmentName = `Creating ${projectLabel}`;
    }
    parts = resolveConversationSubtitleParts({
      worktree: worktrees ? environmentName : undefined,
      project: project,
      standaloneWorkspace: standaloneWorkspace,
      isStandalone: isStandalone,
      isPinned: parts && !isSidebarRedesignEnabled,
      context: context,
    });
    return {
      parts: parts,
      renderEllipsis: !!projectLabel && !!parts,
      isForked: isForked,
    };
  };
  selector7 = (state) => isAgentStateRunning(state?.agentState);
  selector3 = (state) =>
    (state = state?.agentState) ? isAgentStateRunning(state) || !state.fullyIdle : false;
  selectPendingAgentMessages = (state) => state?.agentState?.pendingAgentMessages ?? [];
  ConversationRelativeTime = ({ cascadeId: cascadeId }) => {
    cascadeId = useTrajectoryLastModified(cascadeId);
    return (cascadeId =
      cascadeId !== undefined
        ? formatCompactRelativeTime(new Date(Number(cascadeId) * 1e3))
        : undefined) ? (
      <span
        data-screenshot-volatile
        className="text-sm text-foreground opacity-60 min-w-4 shrink-0 text-right tabular-nums"
      >
        {cascadeId}
      </span>
    ) : null;
  };
  ConversationStatusBadges = ({
    cascadeId: cascadeId,
    showBattle = false,
    showPinned = false,
    showScheduled = false,
    timestamp = "always",
  }) => {
    var isPendingUserInteraction = useIsPendingUserInteraction(cascadeId),
      pendingWaitingStep = usePendingWaitingStep(cascadeId),
      isRunning = useIsConversationRunning(cascadeId),
      isBackgroundWorking = useCascadeRunStatus(cascadeId),
      isFullyIdle = useIsCascadeFullyIdle(cascadeId),
      isLoading = useHasRunningSubagents(cascadeId),
      isActive = useSelector((state) => selectActiveOrParentCascadeId(state) === cascadeId),
      isConversationUnread = useIsConversationUnread(cascadeId, isActive);
    isActive = useIsConversationPinned(cascadeId);
    var isAutomationTrajectory = useIsAutomationTrajectory(cascadeId),
      subConversationsStatus = useSubConversationsStatus(cascadeId),
      isBattleConversationUnread = useIsBattleConversationUnread(cascadeId);
    ({ isBackgroundWorking: isBackgroundWorking } = getCascadeWorkingStatus(
      {
        status: isBackgroundWorking,
        notFullyIdle: isFullyIdle === false,
      },
      isLoading
    ));
    isLoading = isRunning || subConversationsStatus === "running";
    isRunning =
      isPendingUserInteraction ||
      isBackgroundWorking ||
      isLoading ||
      isConversationUnread ||
      isBattleConversationUnread;
    isFullyIdle = <ConversationRelativeTime cascadeId={cascadeId} />;
    isPendingUserInteraction = (
      <AgentStatusIcon
        isPendingUserInteraction={isPendingUserInteraction}
        toolName={pendingWaitingStep?.metadata?.toolCall?.name}
        isLoading={isLoading}
        isBackgroundWorking={isBackgroundWorking}
        isUnread={isConversationUnread || isBattleConversationUnread}
        idleFallback={timestamp === "idleOnly" ? isFullyIdle : undefined}
      />
    );
    return timestamp === "idleOnly" ? (
      isPendingUserInteraction
    ) : timestamp !== "none" ||
      (showBattle && subConversationsStatus !== undefined) ||
      (showPinned && isActive) ||
      (showScheduled && isAutomationTrajectory) ||
      isRunning ? (
      <span className="flex items-center gap-1.5">
        {showBattle && subConversationsStatus !== undefined && (
          <SymbolIcon
            name="swords"
            size={14}
            className="text-muted-foreground shrink-0"
            data-testid="conversation-battle-icon"
          />
        )}
        {showPinned && isActive && (
          <SymbolIcon
            name="keep"
            size={14}
            className="text-muted-foreground shrink-0"
            data-testid="conversation-pinned-icon"
          />
        )}
        {showScheduled && isAutomationTrajectory && (
          <SymbolIcon
            name="schedule"
            size={14}
            className="text-muted-foreground shrink-0"
            data-testid="conversation-scheduled-icon"
          />
        )}
        {isPendingUserInteraction}
        {timestamp === "always" && isFullyIdle}
      </span>
    ) : null;
  };
  CoordinatorRowIcon = ({ cascadeId: cascadeId }) => {
    var selector = useSelector(
        (state) =>
          (state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)[
            cascadeId
          ]?.annotations?.coordinator
      ),
      { icon: icon, colorClass: colorClass } = getAgentBadgeStyle(selector);
    return (
      <SymbolIcon
        name={icon}
        size={16}
        className={joinClassNames("shrink-0", colorClass)}
        data-testid="coordinator-row-icon"
      />
    );
  };
  DeleteConversationModal = ({
    isOpen: isOpen,
    onClose: onClose,
    onDelete: onDelete,
    showLoadingSpinner: showLoadingSpinner,
    finalFocus: finalFocus,
  }) => (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={onDelete}
      finalFocus={finalFocus}
      title="Delete Conversation"
    >
      <div>
        <p className="text-foreground opacity-80 leading-relaxed mb-3">
          Are you sure you want to delete this conversation? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button size="md" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            size="md"
            variant="primary"
            onClick={onDelete}
            disabled={showLoadingSpinner}
            data-autofocus="true"
            data-testid="confirm-delete-conversation"
            className="flex flex-row items-center gap-2"
          >
            Delete{showLoadingSpinner && <LoadingSpinner size={16} />}
          </Button>
        </div>
      </div>
    </Modal>
  );
  ConversationPaletteArchiveActions = ({
    cascadeId: cascadeId,
    isArchived: isArchived,
    rowContext: rowContext,
    onToggleArchive: onToggleArchive,
  }) => {
    var {
        handleArchive: handleArchive,
        handleRestore: handleRestore,
        isArchiveSupported: isArchiveSupported,
        handleDelete: handleDelete,
        showDeleteModal: showDeleteModal,
        setShowDeleteModal: setShowDeleteModal,
        showLoadingSpinner: showLoadingSpinner,
        handleCloseDeleteModal: handleCloseDeleteModal,
      } = useConversationActions(cascadeId),
      id = useStableUuid(),
      id2 = useStableUuid();
    if (!isArchiveSupported) return null;
    var content = isArchived ? "Unarchive" : "Archive",
      onDeleted = isArchived ? rowContext?.onDeleted : undefined;
    return (
      <span
        className="flex items-center"
        onClick={(event) => {
          event.stopPropagation();
        }}
        onKeyDown={(event) => {
          if (!(event.key !== "Enter" && event.key !== " ")) {
            event.stopPropagation();
          }
        }}
      >
        {onDeleted && (
          <>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Delete"
              data-testid="palette-delete-button"
              data-tooltip-id={id2}
              onClick={() => {
                setShowDeleteModal(true);
              }}
            >
              <SymbolIcon name="delete" size={16} />
            </Button>
            <CompactTooltipBaseUi id={id2} content="Delete" place="top" />
            <DeleteConversationModal
              isOpen={showDeleteModal}
              onClose={handleCloseDeleteModal}
              onDelete={async () => {
                await handleDelete();
                onDeleted(cascadeId);
              }}
              showLoadingSpinner={showLoadingSpinner}
              finalFocus={() =>
                document.hasFocus() ? (rowContext?.inputRef?.current ?? false) : false
              }
            />
          </>
        )}
        <Button
          size="icon"
          variant="ghost"
          aria-label={content}
          data-testid={isArchived ? "palette-unarchive-button" : "palette-archive-button"}
          data-tooltip-id={id}
          onClick={(event) => {
            rowContext?.onArchiveToggled(cascadeId, isArchived);
            onToggleArchive();
            if (isArchived) {
              handleRestore(event);
            } else {
              handleArchive(event);
            }
          }}
        >
          <SymbolIcon name={isArchived ? "unarchive" : "archive"} size={16} />
        </Button>
        <CompactTooltipBaseUi id={id} content={content} place="top" />
      </span>
    );
  };
  ConversationPaletteActions = ({
    cascadeId: cascadeId,
    archived: archived,
    rowContext: rowContext,
  }) => {
    var key = `${cascadeId}:${!!archived}`,
      [optimisticArchiveState, setOptimisticArchiveState] = React.useState(),
      isArchived = useIsConversationArchived(
        cascadeId,
        archived,
        optimisticArchiveState?.key === key ? optimisticArchiveState.archived : undefined
      );
    return (
      <>
        <ConversationStatusBadges
          cascadeId={cascadeId}
          showBattle
          showPinned
          showScheduled
          timestamp="none"
        />
        {(isArchived || rowContext?.archivedAtOpen.get(cascadeId) === true) && (
          <ConversationPaletteArchiveActions
            cascadeId={cascadeId}
            isArchived={isArchived}
            rowContext={rowContext}
            onToggleArchive={() => {
              setOptimisticArchiveState({
                key: key,
                archived: !isArchived,
              });
            }}
          />
        )}
        <ConversationRelativeTime cascadeId={cascadeId} />
      </>
    );
  };
  icon2 = (
    <SymbolIcon
      name="chat_bubble"
      size={16}
      className="shrink-0"
      data-testid="palette-conversation-icon"
    />
  );
  toMatchRanges2 = (matchRanges) =>
    matchRanges?.length
      ? matchRanges.map((item) => ({
          start: item.startOffset,
          end: item.endOffsetExclusive,
        }))
      : undefined;
  ConversationPaletteSubtitle = ({ cascadeId: cascadeId }) => {
    var { parts: parts } = useConversationSubtitle(cascadeId, false, DEFAULT_SUBTITLE_CONTEXT);
    return parts?.project || parts?.worktree ? (
      <span className="flex items-center gap-1 min-w-0 font-normal text-muted-foreground">
        {parts.project && (
          <>
            <ProjectGlyphIcon conversationId={cascadeId} />
            <span className="truncate">{parts.project}</span>
          </>
        )}
        {parts.worktree && (
          <>
            <SymbolIcon name="call_split" size={14} className="shrink-0" />
            <span className="truncate">{parts.worktree}</span>
          </>
        )}
      </span>
    ) : null;
  };
  SearchDiskFullWarning = () => (
    <div
      role="status"
      className="flex items-center gap-1.5 px-3.5 py-1.5 text-sm text-muted-foreground"
    >
      <SymbolIcon name="warning" size={14} className="shrink-0 text-warning" />
      Disk is full. Search will no longer match in conversation bodies until you clear up space and
      restart.
    </div>
  );
  archivedAtOpen = new Map();
  ConversationsPaletteFilterMenu = ({
    isSearchPopulated: isSearchPopulated,
    sortBy: sortBy,
    setSortBy: setSortBy,
    filterBy: filterBy,
    toggleFilter: toggleFilter,
    inputRef: inputRef,
  }) => {
    var [open, handleOpenChange] = React.useState(false);
    return (
      <DropdownMenu open={open} onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={
              filterBy.length > 0
                ? `Sort and filter conversations (${filterBy.length} active)`
                : "Sort and filter conversations"
            }
            data-testid="conversations-palette-filter-trigger"
            className="relative rounded-md shrink-0"
          >
            <SymbolIcon name="filter_list" size={16} />
            {filterBy.length > 0 && (
              <span
                data-testid="conversations-palette-filter-badge"
                className="pointer-events-none absolute top-0.5 right-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-primary text-[7px] font-semibold leading-none text-primary-foreground"
              >
                {filterBy.length}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="bottom"
          align="end"
          className="w-48 p-1"
          finalFocus={() => (document.hasFocus() ? (inputRef.current ?? false) : false)}
        >
          {!isSearchPopulated && (
            <>
              <DropdownMenuGroup>
                <OverlayMenuGroupLabel>Sort Conversations</OverlayMenuGroupLabel>
                <DropdownMenuRadioGroup
                  value={sortBy}
                  onValueChange={(newSortBy) => {
                    setSortBy(newSortBy);
                    handleOpenChange(false);
                  }}
                >
                  <OverlayMenuRadioItem value="last_updated">
                    <span data-testid="palette-sort-last_updated">Last Updated</span>
                  </OverlayMenuRadioItem>
                  <OverlayMenuRadioItem value="last_user_prompt">
                    <span data-testid="palette-sort-last_user_prompt">Last Prompt</span>
                  </OverlayMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
              <MenuSeparator />
            </>
          )}
          <DropdownMenuGroup>
            <OverlayMenuGroupLabel>Filter</OverlayMenuGroupLabel>
            <OverlayMenuCheckboxItem
              checked={filterBy.includes("unread")}
              onCheckedChange={() => {
                toggleFilter("unread");
                handleOpenChange(false);
              }}
            >
              <span data-testid="palette-filter-unread">Only Unread</span>
            </OverlayMenuCheckboxItem>
            <OverlayMenuCheckboxItem
              checked={filterBy.includes("archived")}
              onCheckedChange={() => {
                toggleFilter("archived");
                handleOpenChange(false);
              }}
            >
              <span data-testid="palette-filter-archived">Only Archived</span>
            </OverlayMenuCheckboxItem>
            <OverlayMenuCheckboxItem
              checked={filterBy.includes("scheduled")}
              onCheckedChange={() => {
                toggleFilter("scheduled");
                handleOpenChange(false);
              }}
            >
              <span data-testid="palette-filter-scheduled">Only Automations</span>
            </OverlayMenuCheckboxItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };
  EMPTY_COMMAND_PREFIXES = [];
  EMPTY_CONVERSATION_RESULTS = [];
  EMPTY_CODE_RESULTS = [];
  FAST_PICK_SEE_ALL_MODES = {
    ["see-all-conversations"]: "Conversations",
    ["see-all-commands"]: "Commands",
  };
  useProjectFastPickItems = (onClose) => {
    var projectManagementService = useProjectManagementService(),
      setProjectSearchParam2 = useSetProjectSearchParam2(),
      goToNewConversation = useGoToNewConversation(),
      observableState = useObservableState(projectManagementService.projectsStateProvider),
      emptySidecarProjectIds = useEmptySidecarProjectIds(),
      items = React.useMemo(
        () =>
          observableState
            ? observableState
                .filter((item) => !emptySidecarProjectIds.has(item.project.id))
                .map((item) => ({
                  type: "basic",
                  item: {
                    id: item.project.id,
                    label: item.project.name || item.project.id,
                    icon: <SymbolIcon name="folder" size={14} />,
                  },
                }))
            : [],
        [observableState, emptySidecarProjectIds]
      ),
      handleSelectAndClose = React.useCallback(
        (projectId) => {
          var projectEntry = observableState?.find((item) => item.project.id === projectId);
          if (projectEntry?.project.archived) {
            projectManagementService.updateProject(
              create(ProjectSchema, {
                ...projectEntry.project,
                archived: false,
              })
            );
          }
          setProjectSearchParam2(projectId);
          goToNewConversation(projectId);
          onClose?.();
        },
        [
          observableState,
          projectManagementService,
          setProjectSearchParam2,
          goToNewConversation,
          onClose,
        ]
      ),
      id = React.useId();
    return {
      items: React.useMemo(
        () => [
          {
            id: id,
            items: items,
          },
        ],
        [id, items]
      ),
      handleSelectAndClose: handleSelectAndClose,
    };
  };
  FAST_PICK_MODE_CONFIGS = [
    {
      id: "Commands",
      prefix: fastPickModes.Commands,
      Component: ({
        setActivePrefix: setActivePrefix,
        query: query,
        setQuery: setQuery,
        handleClose: handleClose,
      }) => {
        var { sections: sections, isLoading: isLoading } = useCommandPaletteSections(
            fastPickModes.Commands.prefix,
            query
          ),
          items = React.useMemo(
            () =>
              sections.map((item) => ({
                id: item.title,
                items: item.items.map((item) => ({
                  type: "basic",
                  item: mapCommandToFastPickItem(item),
                })),
              })),
            [sections]
          ),
          handleInputChange = useFastPickInputChange("Commands", setActivePrefix, setQuery);
        return (
          <FastPickModal
            items={items}
            collapseLargeGroups={false}
            wrapNavigation
            selectOrClose={(selectedItem) => {
              if (selectedItem)
                for (let section of sections) {
                  let matchedItem = section.items.find((item) => item.id === selectedItem.id);
                  if (matchedItem) {
                    matchedItem.onSelect();
                    handleClose();
                    break;
                  }
                }
              else handleClose();
            }}
            inputBoxProps={{
              placeholder: "Search for commands...",
              prefix: fastPickModes.Commands,
              onPrefixDelete: () => {
                setActivePrefix(undefined);
                setQuery("");
              },
              onPrefixChange: (prefix) => {
                setActivePrefix(prefix);
              },
              isLoading: isLoading,
            }}
            initialInput={query}
            onInputChange={handleInputChange}
            scorer={scorer}
          />
        );
      },
    },
    {
      id: "Conversations",
      prefix: fastPickModes.Conversations,
      Component: ({
        setActivePrefix: setActivePrefix,
        query: query,
        setQuery: setQuery,
        handleClose: handleClose,
      }) => {
        var onConversationSwitch = useOnConversationSwitch(),
          openConversation = useOpenConversation(),
          activeCascadeId = useActiveCascadeId(),
          visibleConversationSummaries = useVisibleConversationSummaries(),
          [sortBy, setSortBy] = usePersistentState(
            "conversationsPaletteSortBy",
            passthroughSerializeString,
            parseConversationsPaletteSortBy,
            "last_updated"
          ),
          [filterBy, setFilterBy] = React.useState([]),
          inputRef = React.useRef(null),
          unreadOnly = filterBy.includes("unread"),
          archivedOnly = filterBy.includes("archived"),
          [hiddenCascadeIds, setHiddenCascadeIds] = React.useState(() => new Set()),
          toggleFilter = React.useCallback((cascadeId) => {
            setHiddenCascadeIds((prev) => new Set(prev).add(cascadeId));
          }, []),
          conversationPaletteRowContext = useConversationPaletteRowContext(
            `${filterBy.join(",")}|${query}`,
            inputRef,
            archivedOnly ? toggleFilter : undefined
          ),
          selector = useSelector((state) =>
            unreadOnly ? state.conversation?.localLastViewedTimes : undefined
          ),
          ref = React.useRef(null);
        if (ref.current === null) {
          ref.current = performance.now();
        }
        toggleFilter = React.useCallback((filterOption) => {
          setFilterBy((prev) =>
            prev.includes(filterOption)
              ? prev.filter((item) => item !== filterOption)
              : [...prev, filterOption]
          );
        }, []);
        var conversationIds = React.useMemo(
            () => Object.keys(visibleConversationSummaries.summaries?.summaries || {}),
            [visibleConversationSummaries.summaries]
          ),
          isSearchPopulated = query.trim().length > 0,
          enabled = useFeatureManager().get("conversationSearchV2")?.enabled ?? false,
          needsHigherLimit = unreadOnly || filterBy.includes("scheduled"),
          {
            searchResultsFromLS: searchResultsFromLS,
            isSearchingFromLS: isSearchingFromLS,
            indexStale: indexStale,
            diskFull: diskFull,
            searchFailed: searchFailed,
            hasResponseFromLS: hasResponseFromLS,
            searchLatencyMs: searchLatencyMs,
            isPending: isPending,
          } = useConversationSearch(enabled, query, {
            archivedOnly: archivedOnly,
            limit: needsHigherLimit ? 500 : 50,
          }),
          filteredSearchResults = React.useMemo(
            () =>
              filterBy.length === 0 && hiddenCascadeIds.size === 0
                ? searchResultsFromLS
                : searchResultsFromLS
                    .filter((item) =>
                      matchesConversationFilters(
                        visibleConversationSummaries.summaries?.summaries[item.cascadeId],
                        item.cascadeId,
                        filterBy,
                        selector,
                        activeCascadeId,
                        true,
                        item.archived,
                        conversationPaletteRowContext.archivedAtOpen.get(item.cascadeId)
                      )
                    )
                    .filter((item) => !hiddenCascadeIds.has(item.cascadeId))
                    .slice(0, 50),
            [
              filterBy,
              conversationPaletteRowContext,
              hiddenCascadeIds,
              searchResultsFromLS,
              visibleConversationSummaries.summaries,
              selector,
              activeCascadeId,
            ]
          ),
          shouldFallbackToCache =
            hasResponseFromLS &&
            !isPending &&
            filteredSearchResults.length === 0 &&
            (indexStale || searchFailed),
          needsDefaultGroups = !isSearchPopulated || (enabled && (!hasResponseFromLS || isPending)),
          useCachedSearch = isSearchPopulated && (!enabled || shouldFallbackToCache),
          sortedConversationIds = React.useMemo(
            () =>
              sortConversationIdsBySortOption(
                visibleConversationSummaries.summaries,
                conversationIds,
                sortBy
              ),
            [conversationIds, visibleConversationSummaries.summaries, sortBy]
          ),
          defaultGroups = React.useMemo(
            () =>
              needsDefaultGroups
                ? buildConversationPaletteGroup(
                    visibleConversationSummaries.summaries,
                    visibleConversationSummaries.currentWorkspaceUri,
                    activeCascadeId,
                    sortedConversationIds,
                    false,
                    filterBy,
                    selector,
                    conversationPaletteRowContext
                  )
                : [],
            [
              needsDefaultGroups,
              visibleConversationSummaries.summaries,
              visibleConversationSummaries.currentWorkspaceUri,
              activeCascadeId,
              sortedConversationIds,
              filterBy,
              selector,
              conversationPaletteRowContext,
            ]
          ),
          fallbackGroups = React.useMemo(
            () =>
              useCachedSearch
                ? buildConversationPaletteGroup(
                    visibleConversationSummaries.summaries,
                    visibleConversationSummaries.currentWorkspaceUri,
                    activeCascadeId,
                    sortedConversationIds,
                    true,
                    filterBy,
                    selector,
                    conversationPaletteRowContext
                  )
                : defaultGroups,
            [
              useCachedSearch,
              sortedConversationIds,
              activeCascadeId,
              visibleConversationSummaries.summaries,
              visibleConversationSummaries.currentWorkspaceUri,
              filterBy,
              selector,
              conversationPaletteRowContext,
              defaultGroups,
            ]
          ),
          items = React.useMemo(
            () =>
              enabled && isSearchPopulated && !shouldFallbackToCache
                ? !hasResponseFromLS || isPending
                  ? defaultGroups
                  : filteredSearchResults.length === 0
                    ? []
                    : [
                        {
                          id: "Results",
                          preScored: true,
                          items: filteredSearchResults.map((item) =>
                            toConversationPaletteItem(item, conversationPaletteRowContext)
                          ),
                        },
                      ]
                : fallbackGroups,
            [
              fallbackGroups,
              defaultGroups,
              filteredSearchResults,
              enabled,
              isSearchPopulated,
              hasResponseFromLS,
              isPending,
              shouldFallbackToCache,
              conversationPaletteRowContext,
            ]
          );
        archivedOnly = React.useCallback(
          (inputValue) => {
            var matchedMode = Object.values(fastPickModes).find((item) =>
              item.prefix.some((item) => inputValue.toLowerCase().startsWith(item))
            );
            if (matchedMode) {
              if (matchedMode.title !== "Conversations") {
                setActivePrefix(matchedMode);
              } else {
                matchedMode = matchedMode.prefix.find((item) =>
                  inputValue.toLowerCase().startsWith(item)
                );
                setQuery(inputValue.slice(matchedMode.length).trim());
              }
            } else {
              setQuery(inputValue);
            }
          },
          [setActivePrefix, setQuery]
        );
        var { logEvent: logEvent } = useLogEvent(),
          logSearchOutcome = (selectedItem) => {
            var extra = query.trim();
            if (extra) {
              extra = {
                query_length: String(extra.length),
                result_count: String(items.reduce((acc, item) => acc + item.items.length, 0)),
                source:
                  enabled && hasResponseFromLS && !isPending && !shouldFallbackToCache
                    ? "language_server"
                    : "redux_cache",
                index_stale: String(indexStale),
                convo_count: String(
                  Object.values(visibleConversationSummaries.summaries?.summaries ?? {}).filter(
                    isMember
                  ).length
                ),
                latency_ms: String(searchLatencyMs),
                dwell_ms: String(Math.round(performance.now() - ref.current)),
              };
              if (shouldFallbackToCache) {
                extra.fallback_reason = searchFailed ? "search_failed" : "index_stale";
              }
              if (selectedItem) {
                extra.rank = String(
                  items
                    .flatMap((item) => item.items)
                    .findIndex((item) => item.item.id === selectedItem.id)
                );
              }
              logEvent(
                selectedItem
                  ? analyticsEvents.CONVERSATION_SEARCH_SELECT
                  : analyticsEvents.CONVERSATION_SEARCH_ABANDON,
                {
                  extra: extra,
                }
              );
            }
          };
        return (
          <FastPickModal
            items={items}
            collapseLargeGroups
            collapsedItemCount={30}
            wrapNavigation
            footer={isSearchPopulated && diskFull && <SearchDiskFullWarning />}
            selectOrClose={(selectedItem) => {
              logSearchOutcome(selectedItem);
              if (selectedItem) {
                onConversationSwitch(selectedItem.id);
                openConversation(selectedItem.id);
              }
              handleClose();
            }}
            inputBoxProps={{
              placeholder: "Search for conversations...",
              prefix: fastPickModes.Conversations,
              isLoading: isSearchingFromLS,
              inputRef: inputRef,
              onPrefixDelete: () => {
                setActivePrefix(undefined);
                setQuery("");
              },
              onPrefixChange: (prefix) => {
                setActivePrefix(prefix);
              },
              rightAddon: (
                <ConversationsPaletteFilterMenu
                  isSearchPopulated={isSearchPopulated}
                  sortBy={sortBy}
                  setSortBy={setSortBy}
                  filterBy={filterBy}
                  toggleFilter={toggleFilter}
                  inputRef={inputRef}
                />
              ),
            }}
            initialInput={query}
            onInputChange={archivedOnly}
            scorer={scorer2}
          />
        );
      },
    },
    {
      id: "Files",
      prefix: fastPickModes.Files,
      Component: ({
        setActivePrefix: setActivePrefix,
        query: query,
        setQuery: setQuery,
        handleClose: handleClose,
      }) => {
        var hasProject = !!useEffectiveProjectId(),
          { sections: sections, isLoading: isLoading } = useCommandPaletteSections(
            fastPickModes.Files.prefix,
            query
          ),
          scorer = React.useMemo(() => new FuzzyItemScorer(), []),
          items = React.useMemo(
            () =>
              sections.map((item) => ({
                id: item.title || "files_group",
                barrier: item.title
                  ? {
                      type: "label",
                      label: item.title,
                    }
                  : undefined,
                items: item.items.map((_rawItem) => ({
                  type: "basic",
                  item: {
                    id: _rawItem.id,
                    label: _rawItem.label,
                    description: _rawItem.description,
                    descriptionOrientation: _rawItem.descriptionOrientation ?? "vertical",
                    detail: _rawItem.detail,
                    _rawItem: _rawItem,
                    path: _rawItem.description,
                    icon:
                      typeof _rawItem.icon === "string" ? (
                        <SymbolIcon name={_rawItem.icon} size={16} />
                      ) : (
                        _rawItem.icon
                      ),
                  },
                })),
              })),
            [sections]
          ),
          handleInputChange = useFastPickInputChange("Files", setActivePrefix, setQuery);
        return (
          <FastPickModal
            items={items}
            collapseLargeGroups
            wrapNavigation
            selectOrClose={(selectedItem) => {
              if (selectedItem)
                for (let section of sections) {
                  let matchedItem = section.items.find((item) => item.id === selectedItem.id);
                  if (matchedItem) {
                    matchedItem.onSelect();
                    handleClose();
                    break;
                  }
                }
              else handleClose();
            }}
            inputBoxProps={{
              placeholder: hasProject ? "Search for files in the project..." : "Search files...",
              prefix: fastPickModes.Files,
              onPrefixDelete: () => {
                setActivePrefix(undefined);
                setQuery("");
              },
              onPrefixChange: (prefix) => setActivePrefix(prefix),
              isLoading: isLoading,
            }}
            initialInput={query}
            onInputChange={handleInputChange}
            scorer={scorer}
          />
        );
      },
    },
    {
      id: "Projects",
      prefix: fastPickModes.Projects,
      Component: ({
        setActivePrefix: setActivePrefix,
        query: query,
        setQuery: setQuery,
        handleClose: handleClose,
      }) => {
        var { items: items, handleSelectAndClose: handleSelectAndClose } =
            useProjectFastPickItems(handleClose),
          handleInputChange = React.useCallback(
            (inputValue) => {
              var matchedMode = Object.values(fastPickModes).find((item) =>
                item.prefix.some((item) => inputValue.toLowerCase().startsWith(item))
              );
              if (matchedMode) {
                if (matchedMode.title !== "Projects") {
                  setActivePrefix(matchedMode);
                } else {
                  matchedMode = matchedMode.prefix.find((item) =>
                    inputValue.toLowerCase().startsWith(item)
                  );
                  setQuery(inputValue.slice(matchedMode.length).trim());
                }
              } else {
                setQuery(inputValue);
              }
            },
            [setActivePrefix, setQuery]
          );
        return (
          <FastPickModal
            items={items}
            wrapNavigation
            selectOrClose={(selectedItem) => {
              if (selectedItem) {
                handleSelectAndClose(selectedItem.id);
              }
              handleClose();
            }}
            inputBoxProps={{
              placeholder: "Search projects...",
              prefix: fastPickModes.Projects,
              onPrefixDelete: () => {
                setActivePrefix(undefined);
                setQuery("");
              },
              onPrefixChange: (prefix) => {
                setActivePrefix(prefix);
              },
            }}
            initialInput={query}
            onInputChange={handleInputChange}
            scorer={scorer}
          />
        );
      },
    },
  ];
  FastPickController = () => {
    var dispatch = useDispatch(),
      { cancel: cancel } = useQuickInputBox(),
      value = useFeatureManager(),
      setActivePrefix = value.get("codeSearchFeature"),
      isCodeSearchEnabled = !(!value.get("codeSearchPalette")?.enabled || setActivePrefix == null);
    value = value.get("conversationSearchV2");
    var showUnifiedSearch = !(!isCodeSearchEnabled || !value?.enabled),
      triggerConversationSearch = value?.triggerConversationSearch,
      [openedAt, setOpenedAt] = React.useState(undefined),
      openerRef = React.useRef(null),
      isSessionOpenRef = React.useRef(false);
    value = React.useMemo(
      () => ({
        openerRef: openerRef,
        isSessionOpenRef: isSessionOpenRef,
      }),
      []
    );
    var [activePrefix, setActivePrefix2] = React.useState(undefined),
      [query, setQuery] = React.useState("");
    setActivePrefix = React.useCallback(
      (prefix) => {
        if (!(
          (prefix === undefined && !showUnifiedSearch) ||
          (prefix?.title === "Code Search" && !isCodeSearchEnabled)
        )) {
          setActivePrefix2(prefix);
        }
      },
      [isCodeSearchEnabled, showUnifiedSearch]
    );
    var openFastPick = React.useCallback(
        (prefix) => {
          if (!isSessionOpenRef.current) {
            openerRef.current = typeof document !== "undefined" ? document.activeElement : null;
            isSessionOpenRef.current = true;
          }
          if (__S.Kz) {
            __S.Kz.resolve(undefined);
            __S.Kz = undefined;
          }
          dispatch(hideQuickPickAction());
          cancel();
          setActivePrefix2(prefix);
          setQuery("");
          setOpenedAt(performance.now());
        },
        [dispatch, cancel]
      ),
      openUnifiedSearch = React.useCallback(() => {
        openFastPick();
      }, [openFastPick]),
      handleOpenCategory = React.useCallback(
        (prefix) => {
          openFastPick(prefix);
        },
        [openFastPick]
      ),
      handleClose = React.useCallback(() => {
        isSessionOpenRef.current = false;
        setOpenedAt(undefined);
        setActivePrefix2(undefined);
        setQuery("");
      }, []),
      detail = useKeybindingLabel("openCommandPaletteWithPrefix"),
      detail2 = useKeybindingLabel("openCommandPalette"),
      detail3 = useKeybindingLabel(showUnifiedSearch ? "openConvoPickerV2" : "openConvoPicker"),
      detail4 = useKeybindingLabel("openWorkspaceSelector"),
      detail5 = useKeybindingLabel("codeSearch"),
      Commands = fastPickModes.Commands,
      Files = fastPickModes.Files,
      Conversations = fastPickModes.Conversations,
      Projects = fastPickModes.Projects,
      codeSearch = fastPickModes["Code Search"],
      tryTriggerConvoSearch = React.useCallback(
        (fallback) => {
          if (triggerConversationSearch) {
            triggerConversationSearch()
              .then((result) => {
                if (!result) {
                  fallback();
                }
              })
              .catch(() => {
                fallback();
              });
          } else {
            fallback();
          }
        },
        [triggerConversationSearch]
      );
    useCommandHandler("openCommandPalette", () => {
      handleOpenCategory(Files);
    });
    useCommandHandler("openCommandPaletteWithPrefix", () => {
      handleOpenCategory(Commands);
    });
    useCommandHandler("openConvoPicker", () => {
      tryTriggerConvoSearch(() => {
        if (showUnifiedSearch) {
          openUnifiedSearch();
        } else {
          handleOpenCategory(Conversations);
        }
      });
    });
    useCommandHandler(showUnifiedSearch ? "openConvoPickerV2" : undefined, () => {
      tryTriggerConvoSearch(() => {
        handleOpenCategory(Conversations);
      });
    });
    useCommandHandler("openWorkspaceSelector", () => {
      handleOpenCategory(Projects);
    });
    useCommandHandler(isCodeSearchEnabled ? "codeSearch" : undefined, () => {
      handleOpenCategory(codeSearch);
    });
    var categories = React.useMemo(
        () => [
          {
            id: "default_group",
            items: [
              {
                type: "basic",
                item: {
                  id: "Conversations",
                  label: "Conversations",
                  detail: detail3,
                  onSelect: () => {
                    setActivePrefix2(fastPickModes.Conversations);
                  },
                },
              },
              {
                type: "basic",
                item: {
                  id: "Files",
                  label: "Files",
                  detail: detail2,
                  onSelect: () => {
                    setActivePrefix2(fastPickModes.Files);
                  },
                },
              },
              ...(isCodeSearchEnabled
                ? [
                    {
                      type: "basic",
                      item: {
                        id: "Code Search",
                        label: "Code Search",
                        detail: detail5,
                        onSelect: () => {
                          setActivePrefix2(fastPickModes["Code Search"]);
                        },
                      },
                    },
                  ]
                : []),
              {
                type: "basic",
                item: {
                  id: "Projects",
                  label: "Projects",
                  detail: detail4,
                  onSelect: () => {
                    setActivePrefix2(fastPickModes.Projects);
                  },
                },
              },
              {
                type: "basic",
                item: {
                  id: "Commands",
                  label: "Commands",
                  detail: detail,
                  onSelect: () => {
                    setActivePrefix2(fastPickModes.Commands);
                  },
                },
              },
            ],
          },
        ],
        [detail, detail2, detail3, detail4, detail5, isCodeSearchEnabled]
      ),
      handleInputChange = React.useCallback(
        (inputValue) => {
          var matchedMode = Object.values(fastPickModes).find((item) =>
            item.prefix.some((item) => inputValue.toLowerCase().startsWith(item))
          );
          if (matchedMode && (matchedMode.title !== "Code Search" || isCodeSearchEnabled)) {
            setActivePrefix2(matchedMode);
            matchedMode = matchedMode.prefix.find((item) =>
              inputValue.toLowerCase().startsWith(item)
            );
            setQuery(inputValue.slice(matchedMode.length).trim());
          } else {
            setQuery(inputValue);
          }
        },
        [isCodeSearchEnabled]
      );
    if (openedAt === undefined) return null;
    var ModeConfig = activePrefix ? getFastPickModeConfig(activePrefix.title) : undefined;
    setActivePrefix =
      activePrefix?.title === "Code Search" && isCodeSearchEnabled ? (
        <CodeSearchFastPick
          activePrefix={activePrefix}
          setActivePrefix={setActivePrefix}
          query={query}
          setQuery={setQuery}
          handleClose={handleClose}
        />
      ) : ModeConfig ? (
        <ModeConfig.Component
          activePrefix={activePrefix}
          setActivePrefix={setActivePrefix}
          query={query}
          setQuery={setQuery}
          handleClose={handleClose}
        />
      ) : (
        <UnifiedSearchFastPick
          query={query}
          categories={categories}
          showUnifiedSearch={showUnifiedSearch}
          openedAt={openedAt}
          activePrefix={activePrefix}
          setActivePrefix={setActivePrefix}
          onOpenCategory={handleOpenCategory}
          onClose={handleClose}
          onInputChange={handleInputChange}
        />
      );
    return (
      <FastPickSessionContext.Provider value={value}>
        {setActivePrefix}
      </FastPickSessionContext.Provider>
    );
  };
  UnifiedSearchFastPick = ({
    query: query,
    categories: categories,
    showUnifiedSearch: showUnifiedSearch,
    openedAt: openedAt,
    activePrefix: activePrefix,
    setActivePrefix: setActivePrefix,
    onOpenCategory: onOpenCategory,
    onClose: onClose,
    onInputChange: onInputChange,
  }) => {
    var isUnifiedMode = showUnifiedSearch && !activePrefix,
      trimmedQuery = isUnifiedMode ? query.trim() : "",
      collapseLargeGroups = !!trimmedQuery,
      {
        groups: groups,
        isLoading: isLoading,
        diskFull: diskFull,
        select: select,
        close: close,
      } = useUnifiedSearchPalette(
        trimmedQuery,
        categories,
        isUnifiedMode,
        onOpenCategory,
        onClose,
        openedAt
      );
    return (
      <FastPickModal
        items={groups}
        collapseLargeGroups={collapseLargeGroups}
        collapsedItemCount={5}
        wrapNavigation
        footer={diskFull && <SearchDiskFullWarning />}
        selectOrClose={(selectedItem) => {
          if (selectedItem) {
            select(selectedItem.id);
          } else {
            close();
          }
        }}
        inputBoxProps={{
          placeholder: showUnifiedSearch
            ? "Search conversations, commands, and code..."
            : "Select category to search...",
          isLoading: collapseLargeGroups && isLoading,
          prefix: activePrefix,
          onPrefixDelete: () => {
            setActivePrefix(undefined);
          },
          onPrefixChange: (prefix) => {
            setActivePrefix(prefix);
          },
        }}
        initialInput={query}
        onInputChange={onInputChange}
        scorer={scorer}
      />
    );
  };
  RerenderTrackerContext = React.createContext(null);
  RerenderTrackerProvider = ({ children: children }) => {
    var ref = React.useRef(new Map()),
      registerProvider = React.useCallback((provider) => {
        var providerId = generateUuid2();
        ref.current.set(providerId, provider);
        return {
          dispose: () => ref.current.delete(providerId),
        };
      }, []),
      getRerenderInfo = React.useCallback(
        () =>
          Array.from(ref.current.entries()).map(([uuid, provider]) => ({
            uuid: uuid,
            componentName: provider.componentName,
            rerendersPerSecond: provider.getRerendersPerSecond(),
          })),
        []
      );
    return (
      <RerenderTrackerContext.Provider
        value={{
          registerProvider: registerProvider,
          getRerenderInfo: getRerenderInfo,
        }}
      >
        {children}
      </RerenderTrackerContext.Provider>
    );
  };
  useRerenderTracker = () => {
    var context = React.useContext(RerenderTrackerContext);
    if (!context) throw Error("useRerenderTracker must be used within a RerenderTrackerProvider");
    return context;
  };
  useTrackRerenders = (componentName) => {
    var rerenderTracker = useRerenderTracker(),
      ref = React.useRef(Array(6).fill(0)),
      ref2 = React.useRef(0);
    if (isDev) {
      ref.current[ref2.current]++;
    }
    React.useEffect(() => {
      if (isDev) {
        var intervalId = setInterval(() => {
          ref2.current = (ref2.current + 1) % 6;
          ref.current[ref2.current] = 0;
        }, 1e3);
        return () => clearInterval(intervalId);
      }
    }, [isDev]);
    React.useEffect(() => {
      if (isDev) {
        var disposable = rerenderTracker.registerProvider({
          componentName: componentName,
          getRerendersPerSecond: () =>
            ref.current
              .filter((item, index) => index !== ref2.current)
              .reduce((acc, item) => acc + item, 0) / 5,
        });
        return () => disposable.dispose();
      }
    }, [componentName, rerenderTracker, isDev]);
  };
  OnboardingConfigurationContext = React.createContext(null);
  OnboardingConfigProvider = ({ children: children, config: config }) => (
    <OnboardingConfigurationContext.Provider value={config}>
      {children}
    </OnboardingConfigurationContext.Provider>
  );
  useOnboardingConfiguration = () => {
    var context = React.useContext(OnboardingConfigurationContext);
    if (!context) throw Error("OnboardingConfiguration context not provided");
    return context;
  };
  OnboardingTermsStep = ({
    productName: productName,
    telemetryEnabled: telemetryEnabled,
    onTelemetryChange: onTelemetryChange,
    marketingEmailsEnabled: marketingEmailsEnabled,
    onMarketingEmailsChange: onMarketingEmailsChange,
    settingsLoading = false,
    userDataCollectionForceDisabled = false,
    gcpTos: gcpTos,
    onBack: onBack,
    embedded = false,
  }) => {
    var className = embedded
        ? "w-full flex flex-col items-center"
        : "w-full h-full flex flex-col items-center justify-start px-4",
      className2 = embedded
        ? "text-xl font-semibold text-foreground tracking-tight"
        : "text-xl font-semibold text-foreground tracking-tight text-center";
    return (gcpTos ?? false) ? (
      <div className={className}>
        <div className="max-w-xl w-full">
          <div className="relative mb-4">
            {onBack && <OnboardingBack onClick={onBack} className="absolute left-0 top-0.5" />}
            <h2 className={className2}>{"Terms of Service & Data Use"}</h2>
          </div>
          <p className="opacity-70 mb-4">
            AI coding agents are known to have certain security risks, including autonomous code
            execution, data exfiltration, prompt injection and supply chain risks. Ensure that you
            monitor and verify all actions taken by the agent.
          </p>
          <p className="opacity-70 mb-4">
            {productName}
            {
              " does not collect any of your prompts, content, or model responses but does collect general usage patterns such as feature adoption and active user counts (\u201cproduct analytics\u201d). Telemetry data will be handled in accordance with the Google Privacy Policy."
            }
          </p>
          <hr className="border-t border-border my-4" />
          <p className="opacity-70 mb-2 font-medium">Terms and Privacy:</p>
          <ul className="opacity-70 list-disc pl-5 mb-4">
            <li>
              <a
                href="https://cloud.google.com/terms"
                style={{
                  color: "var(--link)",
                }}
                target="_blank"
                rel="noreferrer"
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                href="https://cloud.google.com/terms/cloud-privacy-notice"
                style={{
                  color: "var(--link)",
                }}
                target="_blank"
                rel="noreferrer"
              >
                {"Privacy Notice"}{" "}
              </a>
              (excluding product analytics data)
            </li>
          </ul>
        </div>
      </div>
    ) : (
      <div className={className}>
        <div className="max-w-xl w-full">
          <div className="relative mb-5">
            {onBack && <OnboardingBack onClick={onBack} className="absolute left-0 top-0.5" />}
            <h2 className={className2}>{"One last thing before getting started\u2026"}</h2>
            <p
              className={
                embedded
                  ? "text-secondary-foreground mt-1"
                  : "text-secondary-foreground mt-1 text-center"
              }
            >
              A few things to know, and a couple settings to review.
            </p>
          </div>
          <ul className="list-none p-0 m-0 flex flex-col gap-4">
            <li>
              <OnboardingFeatureItem title="Optimized for you">
                {
                  "Customize your experience across the agent, plugins, and product from the settings and marketplace. We won\u2019t show you ads or let advertisers influence what "
                }
                {productName}
                {" says."}
              </OnboardingFeatureItem>
            </li>
            <li>
              <OnboardingFeatureItem title="Built to help, not hurt">
                Automated safeguards help to protect your conversations from insecure or unsafe
                content. That being said, users should be aware of potential agentic risks,
                including data exfiltration.
              </OnboardingFeatureItem>
            </li>
            <li>
              <OnboardingFeatureItem title="You are in control">
                {productName}
                {
                  "\u2019s agents are powerful and will help you get a lot done better and faster than before, but still make sure to verify the actions taken by the agent."
                }
              </OnboardingFeatureItem>
            </li>
          </ul>
          <hr className="border-t border-border my-4" />
          {userDataCollectionForceDisabled ? (
            <p className="text-sm text-muted-foreground leading-normal">
              {"Telemetry is turned off for your account. "}
              {productName}
              {
                " does not collect any of your prompts, content, or model responses but will still collect general usage patterns (e.g., feature adoption, active user counts)."
              }
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              <Checkbox
                checked={telemetryEnabled}
                onChange={onTelemetryChange}
                disabled={settingsLoading}
                alignTop
                label={
                  <ConsentOptionLabel title={`Help us improve ${productName}.`}>
                    {"Allow Google to collect and use your Interactions data, subject to the"}{" "}
                    <a
                      href="https://antigravity.google/terms"
                      className="text-link hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {"Google "}
                      {productName}
                      {" Terms of Service"}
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
                    . You can control this from your settings at any point.
                  </ConsentOptionLabel>
                }
              />
              <Checkbox
                checked={marketingEmailsEnabled}
                onChange={onMarketingEmailsChange}
                disabled={settingsLoading}
                alignTop
                label={
                  <ConsentOptionLabel title="Stay up to date.">
                    {"Sign up for newsletters, tips and tricks, and other notifications about "}
                    {productName}.
                  </ConsentOptionLabel>
                }
              />
            </div>
          )}
        </div>
      </div>
    );
  };
  OnboardingFeatureItem = ({ title: title, children: children }) => (
    <span className="flex flex-col gap-0.5">
      <span className="font-medium text-foreground">{title}</span>
      <span className="text-secondary-foreground leading-relaxed">{children}</span>
    </span>
  );
  ConsentOptionLabel = ({ title: title, children: children }) => (
    <span className="text-sm leading-normal text-muted-foreground">
      <span className="font-medium text-secondary-foreground">{title}</span> {children}
    </span>
  );
  PostOnboardingTermsModal = ({
    isGcpTos: isGcpTos,
    reason: reason2,
    termsFlow: terms_flow,
    onAccept: onAccept,
  }) => {
    var ref = React.useRef(null),
      nameShort = useAgentWindowConfig().product.nameShort,
      { logEvent: logEvent } = useLogEvent(),
      {
        telemetryEnabled: telemetryEnabled,
        updateTelemetrySettings: updateTelemetrySettings,
        marketingEmailsEnabled: marketingEmailsEnabled,
        updateMarketingEmailSettings: updateMarketingEmailSettings,
        userDataCollectionForceDisabled: userDataCollectionForceDisabled,
        isLoading: isLoading,
      } = useUserAccountSettings({
        defaultTelemetryOnError: true,
      }),
      [reason] = React.useState(reason2);
    React.useEffect(() => {
      logEvent(analyticsEvents.POST_ONBOARDING_TERMS_SHOWN, {
        extra: {
          reason: reason,
          is_gcp_tos: String(isGcpTos),
          terms_flow: terms_flow,
        },
      });
    }, [logEvent, reason, isGcpTos, terms_flow]);
    return (
      <Modal
        isOpen
        positioning="fixed"
        backdropClassName="bg-black/60 backdrop-blur-sm"
        className="p-6"
        innerContentClassName="flex flex-col"
        dismissOnOutsideInteraction={false}
        scrollToBottomOnOpen={false}
        initialFocus={ref}
      >
        <div ref={ref} tabIndex={-1} className="flex flex-col flex-1 min-h-0 outline-none">
          <div data-testid="post-onboarding-terms-body" className="flex-1 min-h-0 overflow-y-auto">
            <OnboardingTermsStep
              productName={nameShort}
              telemetryEnabled={telemetryEnabled}
              onTelemetryChange={(enabled) => {
                logEvent("onboarding_telemetry_changed", {
                  extra: {
                    enabled: String(enabled),
                    source: "post_onboarding",
                  },
                });
                updateTelemetrySettings(enabled);
              }}
              marketingEmailsEnabled={marketingEmailsEnabled}
              onMarketingEmailsChange={(enabled) => {
                logEvent("onboarding_marketing_emails_changed", {
                  extra: {
                    enabled: String(enabled),
                    source: "post_onboarding",
                  },
                });
                updateMarketingEmailSettings(enabled);
              }}
              settingsLoading={isLoading}
              userDataCollectionForceDisabled={userDataCollectionForceDisabled}
              gcpTos={isGcpTos}
              embedded
            />
          </div>
          <div className="flex justify-end mt-6 shrink-0">
            <Button
              size="md"
              variant="primary"
              onClick={() => {
                logEvent(analyticsEvents.POST_ONBOARDING_TERMS_ACCEPTED, {
                  extra: {
                    reason: reason,
                    is_gcp_tos: String(isGcpTos),
                    terms_flow: terms_flow,
                    telemetry_enabled: String(telemetryEnabled),
                    marketing_emails_enabled: String(marketingEmailsEnabled),
                  },
                });
                onAccept();
              }}
            >
              Continue
            </Button>
          </div>
        </div>
      </Modal>
    );
  };
  POST_ONBOARDING_WELCOME_STEPS = [
    {
      id: "agents",
      title: "Build with one agent or a team",
      description:
        "Describe what you want. Your agent plans and builds it, and brings in other agents when needed.",
    },
    {
      id: "plans",
      title: "Review plans and walkthroughs",
      description:
        "Comment on the plan before your agent starts, and get a walkthrough when it finishes.",
    },
    {
      id: "safety",
      title: "Set the rules, define the boundaries.",
      description:
        "By default, agents work in folders you choose and ask before sensitive changes. Adjust this anytime in Settings.",
    },
  ];
  PostOnboardingWelcomeModal = ({ onDismiss: onDismiss }) => {
    var { logEvent: logEvent } = useLogEvent();
    React.useEffect(() => {
      logEvent(analyticsEvents.POST_ONBOARDING_WELCOME_SHOWN);
    }, [logEvent]);
    var handleClose = () => {
      logEvent(analyticsEvents.POST_ONBOARDING_WELCOME_DISMISSED);
      onDismiss();
    };
    return (
      <Modal
        isOpen
        onClose={handleClose}
        onSubmit={handleClose}
        title="Getting started with Google Antigravity"
        className="max-w-[560px]"
        scrollToBottomOnOpen={false}
      >
        <div data-testid="post-onboarding-welcome-modal">
          <p className="text-secondary-foreground mb-4">
            {"Here's how you and your agents work together"}
          </p>
          <ol className="flex flex-col gap-3 list-none p-0 m-0 mb-4">
            {POST_ONBOARDING_WELCOME_STEPS.map((item, index) => (
              <li
                key={item.id}
                data-testid={`post-onboarding-welcome-step-${item.id}`}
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
            data-testid="post-onboarding-welcome-tip"
            className="text-secondary-foreground rounded-md bg-muted px-3 py-2 mb-4"
          >
            <span className="font-medium text-foreground">Tip:</span>
            {" Press"}{" "}
            <kbd
              aria-label="Command Shift A"
              className="inline-flex gap-0.5 font-sans text-sm text-foreground"
            >
              {["\u2318", "\u21e7", "A"].map((item) => (
                <span key={item} aria-hidden="true" className="rounded border border-border px-1">
                  {item}
                </span>
              ))}
            </kbd>{" "}
            {"to switch to the Gemini app. Your agents keep working in the background."}
          </p>
          <div className="flex justify-end gap-3">
            <Button size="md" variant="primary" data-autofocus="true" onClick={handleClose}>
              Get started
            </Button>
          </div>
        </div>
      </Modal>
    );
  };
  SettingsModalUrlSync = () => {
    var updateSearchParams = useUpdateSearchParams();
    useOnShowSettingsModal((options) => {
      updateSearchParams((params) => {
        params = {
          ...params,
          settingsOpen: true,
        };
        if (options?.targetScreen) {
          params.settingsScreen = options.targetScreen;
        }
        if (options?.targetProjectId) {
          params.settingsProjectId = options.targetProjectId;
        }
        var targetSection = options?.targetSection ?? options?.targetSetting;
        if (targetSection) {
          params.settingsSection = targetSection;
        }
        return params;
      });
    });
    useOnHideSettingsModal(() => {
      updateSearchParams(
        (params) => {
          var {
            settingsOpen: settingsOpen,
            settingsScreen: settingsScreen,
            settingsProjectId: settingsProjectId,
            settingsSection: settingsSection,
            ...rest
          } = params;
          return rest;
        },
        {
          replace: true,
        }
      );
    });
    return null;
  };
  UnauthenticatedStandaloneOverlay = ({ onOpenPanel: onOpenPanel }) => (
    <div
      data-testid="unauthenticated-standalone-overlay"
      className="flex flex-col items-center justify-center h-full w-full p-8 text-center bg-background select-none"
    >
      <div className="flex flex-col items-center max-w-md gap-4 p-8 rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
          <LaptopShieldIcon size={24} className="text-foreground" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl font-semibold text-foreground">Authentication Required</h2>
          <p className="text-muted-foreground">
            Please sign in using the Antigravity sidebar panel to view this page.
          </p>
        </div>
        {onOpenPanel && (
          <Button
            variant="primary"
            size="lg"
            data-testid="unauthenticated-open-panel"
            onClick={onOpenPanel}
          >
            {"Open "}
            {APP_NAME}
            {" panel"}
          </Button>
        )}
      </div>
    </div>
  );
  UNAUTHENTICATED_AUTH_STATES = new Set(["signedOut", "loginError"]);
  AppTerminalStoreProvider = ({ children: children }) => {
    var removeOnExit = useIsAuxPaneRedesignEnabled(),
      backend = useOptionalLsTerminalBackend(),
      recordError = useRecordError(),
      { logEvent: logEvent } = useLogEvent(),
      handleLoadError = React.useCallback(
        (error) => {
          recordError(uiErrorIds.TERMINAL_RESTORE_FAILED, error);
        },
        [recordError]
      ),
      showNotification = useShowNotification(),
      handleCreateError = React.useCallback(
        (error) => {
          showNotification({
            tag: "terminal-create-failed",
            title: "Failed to create terminal",
            message: error instanceof Error ? error.message : String(error),
          });
        },
        [showNotification]
      );
    return (
      <TerminalStoreProvider
        removeOnExit={removeOnExit}
        backend={backend}
        onLoadError={handleLoadError}
        onCreateError={handleCreateError}
        logEvent={logEvent}
        recordError={recordError}
      >
        {children}
      </TerminalStoreProvider>
    );
  };
  AppTrajectoriesProvider = ({ children: children }) => {
    var store = useStore(),
      showNotification = useShowNotification(),
      recordError = useRecordError(),
      awaitConversationReady = useAwaitConversationCondition(selectIsConversationCreating),
      goToNewConversation = useGoToNewConversation(),
      customOpenNewConversation = useCustomOpenNewConversation(),
      getEffectiveProjectId = useGetEffectiveProjectId(),
      handleTrajectoryNotFound = React.useCallback(
        (cascadeId) => {
          var state = store.getState(),
            isDisplayed =
              cascadeId === selectActiveOrChildCascadeId(state) ||
              getActiveLayoutCascadeIds(state.multiConvoLayout.rootNode).includes(cascadeId);
          recordError(
            uiErrorIds.TRAJECTORY_NOT_FOUND,
            `Trajectory not found (${isDisplayed ? "displayed" : "not displayed"}).`
          );
          if (isDisplayed) {
            showNotification({
              tag: "trajectory-not-found",
              title: "Conversation unavailable",
              message: "The conversation could not be loaded because its data was not found.",
            });
            if (cascadeId === selectActiveOrChildCascadeId(state)) {
              cascadeId = getEffectiveProjectId();
              if (customOpenNewConversation) {
                customOpenNewConversation(cascadeId);
              } else {
                goToNewConversation(cascadeId);
              }
            }
          }
        },
        [
          store,
          showNotification,
          recordError,
          customOpenNewConversation,
          goToNewConversation,
          getEffectiveProjectId,
        ]
      );
    return (
      <TrajectoriesProvider
        onTrajectoryNotFound={handleTrajectoryNotFound}
        awaitConversationReady={awaitConversationReady}
      >
        <PromptLatencyTrackerProvider>{children}</PromptLatencyTrackerProvider>
      </TrajectoriesProvider>
    );
  };
  ActiveAgentCountSync = () => {
    var selector = useSelector(selectActiveAgentCount);
    React.useEffect(() => {
      window.agent?.updateActiveAgentCount(selector).catch((error) => {
        console.error("Failed to update active agents count:", error);
      });
    }, [selector]);
    return null;
  };
  RGBA = class {
    constructor(a, b, c, d = 1) {
      this._rgbaBrand = undefined;
      this.r = Math.min(255, Math.max(0, a)) | 0;
      this.g = Math.min(255, Math.max(0, b)) | 0;
      this.b = Math.min(255, Math.max(0, c)) | 0;
      this.a = roundFloat(Math.max(Math.min(1, d), 0), 3);
    }
  };
  HSLA = class {
    constructor(a, b, c, d) {
      this._hslaBrand = undefined;
      this.h = Math.max(Math.min(360, a), 0) | 0;
      this.s = roundFloat(Math.max(Math.min(1, b), 0), 3);
      this.l = roundFloat(Math.max(Math.min(1, c), 0), 3);
      this.a = roundFloat(Math.max(Math.min(1, d), 0), 3);
    }
  };
  HSVA = class {
    constructor(a, b, c, d) {
      this._hsvaBrand = undefined;
      this.h = Math.max(Math.min(360, a), 0) | 0;
      this.s = roundFloat(Math.max(Math.min(1, b), 0), 3);
      this.v = roundFloat(Math.max(Math.min(1, c), 0), 3);
      this.a = roundFloat(Math.max(Math.min(1, d), 0), 3);
    }
  };
  Color = class {
    static fromHex(hex) {
      return Color.Format.CSS.parseHex(hex) || Color.red;
    }
    static equals(colorA, colorB) {
      return colorA || colorB ? (colorA && colorB ? colorA.equals(colorB) : false) : true;
    }
    get hsla() {
      if (this._hsla) var hsla = this._hsla;
      else {
        var rgba = this.rgba;
        hsla = rgba.r / 255;
        let d = rgba.g / 255,
          f = rgba.b / 255;
        rgba = rgba.a;
        let max = Math.max(hsla, d, f);
        var minOrDelta = Math.min(hsla, d, f);
        let hue = 0,
          saturation = 0,
          lightness = (minOrDelta + max) / 2;
        minOrDelta = max - minOrDelta;
        if (minOrDelta > 0) {
          saturation = Math.min(
            lightness <= 0.5 ? minOrDelta / (2 * lightness) : minOrDelta / (2 - 2 * lightness),
            1
          );
          switch (max) {
            case hsla:
              hue = (d - f) / minOrDelta + (d < f ? 6 : 0);
              break;
            case d:
              hue = (f - hsla) / minOrDelta + 2;
              break;
            case f:
              hue = (hsla - d) / minOrDelta + 4;
          }
          hue = Math.round(hue * 60);
        }
        hsla = new HSLA(hue, saturation, lightness, rgba);
      }
      return hsla;
    }
    get hsva() {
      if (this._hsva) var hsva = this._hsva;
      else {
        hsva = this.rgba;
        let b = hsva.r / 255,
          c = hsva.g / 255,
          d = hsva.b / 255,
          max = Math.max(b, c, d),
          delta = max - Math.min(b, c, d);
        hsva = new HSVA(
          Math.round(
            (delta === 0
              ? 0
              : max === b
                ? ((((c - d) / delta) % 6) + 6) % 6
                : max === c
                  ? (d - b) / delta + 2
                  : (b - c) / delta + 4) * 60
          ),
          max === 0 ? 0 : delta / max,
          max,
          hsva.a
        );
      }
      return hsva;
    }
    constructor(rgba) {
      if (rgba) {
        if (rgba instanceof RGBA) this.rgba = rgba;
        else if (rgba instanceof HSLA) {
          this._hsla = rgba;
          var hue = rgba.h / 360,
            satOrVal = rgba.s,
            lightnessOrX = rgba.l,
            alpha = rgba.a;
          if (satOrVal === 0) rgba = lightnessOrX = hue = lightnessOrX;
          else {
            satOrVal =
              lightnessOrX < 0.5
                ? lightnessOrX * (1 + satOrVal)
                : lightnessOrX + satOrVal - lightnessOrX * satOrVal;
            var pOrR = 2 * lightnessOrX - satOrVal;
            rgba = _hue2rgb(pOrR, satOrVal, hue + 1 / 3);
            lightnessOrX = _hue2rgb(pOrR, satOrVal, hue);
            hue = _hue2rgb(pOrR, satOrVal, hue - 1 / 3);
          }
          this.rgba = new RGBA(
            Math.round(rgba * 255),
            Math.round(lightnessOrX * 255),
            Math.round(hue * 255),
            alpha
          );
        } else if (rgba instanceof HSVA) {
          this._hsva = rgba;
          hue = rgba.h;
          satOrVal = rgba.v;
          alpha = rgba.a;
          rgba = satOrVal * rgba.s;
          lightnessOrX = rgba * (1 - Math.abs(((hue / 60) % 2) - 1));
          satOrVal -= rgba;
          let [initR, initG, initB] = [0, 0, 0];
          pOrR = initR;
          let m = initG,
            n = initB;
          if (hue < 60) {
            pOrR = rgba;
            m = lightnessOrX;
          } else {
            if (hue < 120) {
              pOrR = lightnessOrX;
              m = rgba;
            } else {
              if (hue < 180) {
                m = rgba;
                n = lightnessOrX;
              } else {
                if (hue < 240) {
                  m = lightnessOrX;
                  n = rgba;
                } else {
                  if (hue < 300) {
                    pOrR = lightnessOrX;
                    n = rgba;
                  } else {
                    if (hue <= 360) {
                      pOrR = rgba;
                      n = lightnessOrX;
                    }
                  }
                }
              }
            }
          }
          pOrR = Math.round((pOrR + satOrVal) * 255);
          m = Math.round((m + satOrVal) * 255);
          n = Math.round((n + satOrVal) * 255);
          this.rgba = new RGBA(pOrR, m, n, alpha);
        } else throw Error("Invalid color ctor argument");
      } else throw Error("Color needs a value");
    }
    equals(other) {
      var isEqual;
      if ((isEqual = !!other)) {
        isEqual = this.rgba;
        var otherColor = other.rgba;
        isEqual =
          isEqual.r === otherColor.r &&
          isEqual.g === otherColor.g &&
          isEqual.b === otherColor.b &&
          isEqual.a === otherColor.a;
      }
      if (isEqual) {
        isEqual = this.hsla;
        otherColor = other.hsla;
        isEqual =
          isEqual.h === otherColor.h &&
          isEqual.s === otherColor.s &&
          isEqual.l === otherColor.l &&
          isEqual.a === otherColor.a;
      }
      if (isEqual) {
        isEqual = this.hsva;
        other = other.hsva;
        isEqual =
          isEqual.h === other.h &&
          isEqual.s === other.s &&
          isEqual.v === other.v &&
          isEqual.a === other.a;
      }
      return isEqual;
    }
    static _relativeLuminanceForComponent(component) {
      component /= 255;
      return component <= 0.03928 ? component / 12.92 : Math.pow((component + 0.055) / 1.055, 2.4);
    }
    lighten(factor) {
      return new Color(
        new HSLA(this.hsla.h, this.hsla.s, this.hsla.l + this.hsla.l * factor, this.hsla.a)
      );
    }
    darken(factor) {
      return new Color(
        new HSLA(this.hsla.h, this.hsla.s, this.hsla.l - this.hsla.l * factor, this.hsla.a)
      );
    }
    transparent(factor) {
      var rgba = this.rgba;
      return new Color(new RGBA(rgba.r, rgba.g, rgba.b, rgba.a * factor));
    }
    isOpaque() {
      return this.rgba.a === 1;
    }
    blend(background) {
      background = background.rgba;
      var fgAlpha = this.rgba.a,
        bgAlpha = background.a,
        resultAlpha = fgAlpha + bgAlpha * (1 - fgAlpha);
      return resultAlpha < 1e-6
        ? Color.transparent
        : new Color(
            new RGBA(
              (this.rgba.r * fgAlpha) / resultAlpha +
                (background.r * bgAlpha * (1 - fgAlpha)) / resultAlpha,
              (this.rgba.g * fgAlpha) / resultAlpha +
                (background.g * bgAlpha * (1 - fgAlpha)) / resultAlpha,
              (this.rgba.b * fgAlpha) / resultAlpha +
                (background.b * bgAlpha * (1 - fgAlpha)) / resultAlpha,
              resultAlpha
            )
          );
    }
    mix(otherColor, ratio = 0.5) {
      ratio = Math.min(Math.max(ratio, 0), 1);
      var rgba = this.rgba;
      otherColor = otherColor.rgba;
      return new Color(
        new RGBA(
          rgba.r + (otherColor.r - rgba.r) * ratio,
          rgba.g + (otherColor.g - rgba.g) * ratio,
          rgba.b + (otherColor.b - rgba.b) * ratio,
          rgba.a + (otherColor.a - rgba.a) * ratio
        )
      );
    }
    makeOpaque(opaqueBackground) {
      if (this.isOpaque() || opaqueBackground.rgba.a !== 1) return this;
      var rgba = this.rgba,
        alpha = rgba.a;
      return new Color(
        new RGBA(
          opaqueBackground.rgba.r - alpha * (opaqueBackground.rgba.r - rgba.r),
          opaqueBackground.rgba.g - alpha * (opaqueBackground.rgba.g - rgba.g),
          opaqueBackground.rgba.b - alpha * (opaqueBackground.rgba.b - rgba.b),
          1
        )
      );
    }
    flatten(...backgrounds) {
      backgrounds = backgrounds.reduceRight((acc, background) => Color._flatten(background, acc));
      return Color._flatten(this, backgrounds);
    }
    static _flatten(foreground, background) {
      var invAlpha = 1 - foreground.rgba.a;
      return new Color(
        new RGBA(
          invAlpha * background.rgba.r + foreground.rgba.a * foreground.rgba.r,
          invAlpha * background.rgba.g + foreground.rgba.a * foreground.rgba.g,
          invAlpha * background.rgba.b + foreground.rgba.a * foreground.rgba.b
        )
      );
    }
    toString() {
      if (!this._toString) {
        this._toString = Color.Format.CSS.format(this);
      }
      return this._toString;
    }
  };
  Color.white = new Color(new RGBA(255, 255, 255, 1));
  Color.black = new Color(new RGBA(0, 0, 0, 1));
  Color.red = new Color(new RGBA(255, 0, 0, 1));
  Color.blue = new Color(new RGBA(0, 0, 255, 1));
  Color.green = new Color(new RGBA(0, 255, 0, 1));
  Color.cyan = new Color(new RGBA(0, 255, 255, 1));
  Color.lightgrey = new Color(new RGBA(211, 211, 211, 1));
  Color.transparent = new Color(new RGBA(0, 0, 0, 0));
  (function (colorNs) {
    (function (formatNs) {
      (function (cssNs) {
        function toTwoDigitHex(value) {
          value = value.toString(16);
          return value.length !== 2 ? "0" + value : value;
        }
        function parseNamedColor(colorName) {
          switch (colorName) {
            case "aliceblue":
              return new colorNs(new RGBA(240, 248, 255, 1));
            case "antiquewhite":
              return new colorNs(new RGBA(250, 235, 215, 1));
            case "aqua":
              return new colorNs(new RGBA(0, 255, 255, 1));
            case "aquamarine":
              return new colorNs(new RGBA(127, 255, 212, 1));
            case "azure":
              return new colorNs(new RGBA(240, 255, 255, 1));
            case "beige":
              return new colorNs(new RGBA(245, 245, 220, 1));
            case "bisque":
              return new colorNs(new RGBA(255, 228, 196, 1));
            case "black":
              return new colorNs(new RGBA(0, 0, 0, 1));
            case "blanchedalmond":
              return new colorNs(new RGBA(255, 235, 205, 1));
            case "blue":
              return new colorNs(new RGBA(0, 0, 255, 1));
            case "blueviolet":
              return new colorNs(new RGBA(138, 43, 226, 1));
            case "brown":
              return new colorNs(new RGBA(165, 42, 42, 1));
            case "burlywood":
              return new colorNs(new RGBA(222, 184, 135, 1));
            case "cadetblue":
              return new colorNs(new RGBA(95, 158, 160, 1));
            case "chartreuse":
              return new colorNs(new RGBA(127, 255, 0, 1));
            case "chocolate":
              return new colorNs(new RGBA(210, 105, 30, 1));
            case "coral":
              return new colorNs(new RGBA(255, 127, 80, 1));
            case "cornflowerblue":
              return new colorNs(new RGBA(100, 149, 237, 1));
            case "cornsilk":
              return new colorNs(new RGBA(255, 248, 220, 1));
            case "crimson":
              return new colorNs(new RGBA(220, 20, 60, 1));
            case "cyan":
              return new colorNs(new RGBA(0, 255, 255, 1));
            case "darkblue":
              return new colorNs(new RGBA(0, 0, 139, 1));
            case "darkcyan":
              return new colorNs(new RGBA(0, 139, 139, 1));
            case "darkgoldenrod":
              return new colorNs(new RGBA(184, 134, 11, 1));
            case "darkgray":
              return new colorNs(new RGBA(169, 169, 169, 1));
            case "darkgreen":
              return new colorNs(new RGBA(0, 100, 0, 1));
            case "darkgrey":
              return new colorNs(new RGBA(169, 169, 169, 1));
            case "darkkhaki":
              return new colorNs(new RGBA(189, 183, 107, 1));
            case "darkmagenta":
              return new colorNs(new RGBA(139, 0, 139, 1));
            case "darkolivegreen":
              return new colorNs(new RGBA(85, 107, 47, 1));
            case "darkorange":
              return new colorNs(new RGBA(255, 140, 0, 1));
            case "darkorchid":
              return new colorNs(new RGBA(153, 50, 204, 1));
            case "darkred":
              return new colorNs(new RGBA(139, 0, 0, 1));
            case "darksalmon":
              return new colorNs(new RGBA(233, 150, 122, 1));
            case "darkseagreen":
              return new colorNs(new RGBA(143, 188, 143, 1));
            case "darkslateblue":
              return new colorNs(new RGBA(72, 61, 139, 1));
            case "darkslategray":
              return new colorNs(new RGBA(47, 79, 79, 1));
            case "darkslategrey":
              return new colorNs(new RGBA(47, 79, 79, 1));
            case "darkturquoise":
              return new colorNs(new RGBA(0, 206, 209, 1));
            case "darkviolet":
              return new colorNs(new RGBA(148, 0, 211, 1));
            case "deeppink":
              return new colorNs(new RGBA(255, 20, 147, 1));
            case "deepskyblue":
              return new colorNs(new RGBA(0, 191, 255, 1));
            case "dimgray":
              return new colorNs(new RGBA(105, 105, 105, 1));
            case "dimgrey":
              return new colorNs(new RGBA(105, 105, 105, 1));
            case "dodgerblue":
              return new colorNs(new RGBA(30, 144, 255, 1));
            case "firebrick":
              return new colorNs(new RGBA(178, 34, 34, 1));
            case "floralwhite":
              return new colorNs(new RGBA(255, 250, 240, 1));
            case "forestgreen":
              return new colorNs(new RGBA(34, 139, 34, 1));
            case "fuchsia":
              return new colorNs(new RGBA(255, 0, 255, 1));
            case "gainsboro":
              return new colorNs(new RGBA(220, 220, 220, 1));
            case "ghostwhite":
              return new colorNs(new RGBA(248, 248, 255, 1));
            case "gold":
              return new colorNs(new RGBA(255, 215, 0, 1));
            case "goldenrod":
              return new colorNs(new RGBA(218, 165, 32, 1));
            case "gray":
              return new colorNs(new RGBA(128, 128, 128, 1));
            case "green":
              return new colorNs(new RGBA(0, 128, 0, 1));
            case "greenyellow":
              return new colorNs(new RGBA(173, 255, 47, 1));
            case "grey":
              return new colorNs(new RGBA(128, 128, 128, 1));
            case "honeydew":
              return new colorNs(new RGBA(240, 255, 240, 1));
            case "hotpink":
              return new colorNs(new RGBA(255, 105, 180, 1));
            case "indianred":
              return new colorNs(new RGBA(205, 92, 92, 1));
            case "indigo":
              return new colorNs(new RGBA(75, 0, 130, 1));
            case "ivory":
              return new colorNs(new RGBA(255, 255, 240, 1));
            case "khaki":
              return new colorNs(new RGBA(240, 230, 140, 1));
            case "lavender":
              return new colorNs(new RGBA(230, 230, 250, 1));
            case "lavenderblush":
              return new colorNs(new RGBA(255, 240, 245, 1));
            case "lawngreen":
              return new colorNs(new RGBA(124, 252, 0, 1));
            case "lemonchiffon":
              return new colorNs(new RGBA(255, 250, 205, 1));
            case "lightblue":
              return new colorNs(new RGBA(173, 216, 230, 1));
            case "lightcoral":
              return new colorNs(new RGBA(240, 128, 128, 1));
            case "lightcyan":
              return new colorNs(new RGBA(224, 255, 255, 1));
            case "lightgoldenrodyellow":
              return new colorNs(new RGBA(250, 250, 210, 1));
            case "lightgray":
              return new colorNs(new RGBA(211, 211, 211, 1));
            case "lightgreen":
              return new colorNs(new RGBA(144, 238, 144, 1));
            case "lightgrey":
              return new colorNs(new RGBA(211, 211, 211, 1));
            case "lightpink":
              return new colorNs(new RGBA(255, 182, 193, 1));
            case "lightsalmon":
              return new colorNs(new RGBA(255, 160, 122, 1));
            case "lightseagreen":
              return new colorNs(new RGBA(32, 178, 170, 1));
            case "lightskyblue":
              return new colorNs(new RGBA(135, 206, 250, 1));
            case "lightslategray":
              return new colorNs(new RGBA(119, 136, 153, 1));
            case "lightslategrey":
              return new colorNs(new RGBA(119, 136, 153, 1));
            case "lightsteelblue":
              return new colorNs(new RGBA(176, 196, 222, 1));
            case "lightyellow":
              return new colorNs(new RGBA(255, 255, 224, 1));
            case "lime":
              return new colorNs(new RGBA(0, 255, 0, 1));
            case "limegreen":
              return new colorNs(new RGBA(50, 205, 50, 1));
            case "linen":
              return new colorNs(new RGBA(250, 240, 230, 1));
            case "magenta":
              return new colorNs(new RGBA(255, 0, 255, 1));
            case "maroon":
              return new colorNs(new RGBA(128, 0, 0, 1));
            case "mediumaquamarine":
              return new colorNs(new RGBA(102, 205, 170, 1));
            case "mediumblue":
              return new colorNs(new RGBA(0, 0, 205, 1));
            case "mediumorchid":
              return new colorNs(new RGBA(186, 85, 211, 1));
            case "mediumpurple":
              return new colorNs(new RGBA(147, 112, 219, 1));
            case "mediumseagreen":
              return new colorNs(new RGBA(60, 179, 113, 1));
            case "mediumslateblue":
              return new colorNs(new RGBA(123, 104, 238, 1));
            case "mediumspringgreen":
              return new colorNs(new RGBA(0, 250, 154, 1));
            case "mediumturquoise":
              return new colorNs(new RGBA(72, 209, 204, 1));
            case "mediumvioletred":
              return new colorNs(new RGBA(199, 21, 133, 1));
            case "midnightblue":
              return new colorNs(new RGBA(25, 25, 112, 1));
            case "mintcream":
              return new colorNs(new RGBA(245, 255, 250, 1));
            case "mistyrose":
              return new colorNs(new RGBA(255, 228, 225, 1));
            case "moccasin":
              return new colorNs(new RGBA(255, 228, 181, 1));
            case "navajowhite":
              return new colorNs(new RGBA(255, 222, 173, 1));
            case "navy":
              return new colorNs(new RGBA(0, 0, 128, 1));
            case "oldlace":
              return new colorNs(new RGBA(253, 245, 230, 1));
            case "olive":
              return new colorNs(new RGBA(128, 128, 0, 1));
            case "olivedrab":
              return new colorNs(new RGBA(107, 142, 35, 1));
            case "orange":
              return new colorNs(new RGBA(255, 165, 0, 1));
            case "orangered":
              return new colorNs(new RGBA(255, 69, 0, 1));
            case "orchid":
              return new colorNs(new RGBA(218, 112, 214, 1));
            case "palegoldenrod":
              return new colorNs(new RGBA(238, 232, 170, 1));
            case "palegreen":
              return new colorNs(new RGBA(152, 251, 152, 1));
            case "paleturquoise":
              return new colorNs(new RGBA(175, 238, 238, 1));
            case "palevioletred":
              return new colorNs(new RGBA(219, 112, 147, 1));
            case "papayawhip":
              return new colorNs(new RGBA(255, 239, 213, 1));
            case "peachpuff":
              return new colorNs(new RGBA(255, 218, 185, 1));
            case "peru":
              return new colorNs(new RGBA(205, 133, 63, 1));
            case "pink":
              return new colorNs(new RGBA(255, 192, 203, 1));
            case "plum":
              return new colorNs(new RGBA(221, 160, 221, 1));
            case "powderblue":
              return new colorNs(new RGBA(176, 224, 230, 1));
            case "purple":
              return new colorNs(new RGBA(128, 0, 128, 1));
            case "rebeccapurple":
              return new colorNs(new RGBA(102, 51, 153, 1));
            case "red":
              return new colorNs(new RGBA(255, 0, 0, 1));
            case "rosybrown":
              return new colorNs(new RGBA(188, 143, 143, 1));
            case "royalblue":
              return new colorNs(new RGBA(65, 105, 225, 1));
            case "saddlebrown":
              return new colorNs(new RGBA(139, 69, 19, 1));
            case "salmon":
              return new colorNs(new RGBA(250, 128, 114, 1));
            case "sandybrown":
              return new colorNs(new RGBA(244, 164, 96, 1));
            case "seagreen":
              return new colorNs(new RGBA(46, 139, 87, 1));
            case "seashell":
              return new colorNs(new RGBA(255, 245, 238, 1));
            case "sienna":
              return new colorNs(new RGBA(160, 82, 45, 1));
            case "silver":
              return new colorNs(new RGBA(192, 192, 192, 1));
            case "skyblue":
              return new colorNs(new RGBA(135, 206, 235, 1));
            case "slateblue":
              return new colorNs(new RGBA(106, 90, 205, 1));
            case "slategray":
              return new colorNs(new RGBA(112, 128, 144, 1));
            case "slategrey":
              return new colorNs(new RGBA(112, 128, 144, 1));
            case "snow":
              return new colorNs(new RGBA(255, 250, 250, 1));
            case "springgreen":
              return new colorNs(new RGBA(0, 255, 127, 1));
            case "steelblue":
              return new colorNs(new RGBA(70, 130, 180, 1));
            case "tan":
              return new colorNs(new RGBA(210, 180, 140, 1));
            case "teal":
              return new colorNs(new RGBA(0, 128, 128, 1));
            case "thistle":
              return new colorNs(new RGBA(216, 191, 216, 1));
            case "tomato":
              return new colorNs(new RGBA(255, 99, 71, 1));
            case "turquoise":
              return new colorNs(new RGBA(64, 224, 208, 1));
            case "violet":
              return new colorNs(new RGBA(238, 130, 238, 1));
            case "wheat":
              return new colorNs(new RGBA(245, 222, 179, 1));
            case "white":
              return new colorNs(new RGBA(255, 255, 255, 1));
            case "whitesmoke":
              return new colorNs(new RGBA(245, 245, 245, 1));
            case "yellow":
              return new colorNs(new RGBA(255, 255, 0, 1));
            case "yellowgreen":
              return new colorNs(new RGBA(154, 205, 50, 1));
            default:
              return null;
          }
        }
        function parseHex(hex) {
          var hexLength = hex.length;
          if (hexLength === 0 || hex.charCodeAt(0) !== 35) return null;
          if (hexLength === 7) {
            hexLength = 16 * parseHexDigit(hex.charCodeAt(1)) + parseHexDigit(hex.charCodeAt(2));
            var green = 16 * parseHexDigit(hex.charCodeAt(3)) + parseHexDigit(hex.charCodeAt(4));
            hex = 16 * parseHexDigit(hex.charCodeAt(5)) + parseHexDigit(hex.charCodeAt(6));
            return new colorNs(new RGBA(hexLength, green, hex, 1));
          }
          if (hexLength === 9) {
            hexLength = 16 * parseHexDigit(hex.charCodeAt(1)) + parseHexDigit(hex.charCodeAt(2));
            green = 16 * parseHexDigit(hex.charCodeAt(3)) + parseHexDigit(hex.charCodeAt(4));
            var blue = 16 * parseHexDigit(hex.charCodeAt(5)) + parseHexDigit(hex.charCodeAt(6));
            hex = 16 * parseHexDigit(hex.charCodeAt(7)) + parseHexDigit(hex.charCodeAt(8));
            return new colorNs(new RGBA(hexLength, green, blue, hex / 255));
          }
          return hexLength === 4
            ? ((hexLength = parseHexDigit(hex.charCodeAt(1))),
              (green = parseHexDigit(hex.charCodeAt(2))),
              (hex = parseHexDigit(hex.charCodeAt(3))),
              new colorNs(new RGBA(16 * hexLength + hexLength, 16 * green + green, 16 * hex + hex)))
            : hexLength === 5
              ? ((hexLength = parseHexDigit(hex.charCodeAt(1))),
                (green = parseHexDigit(hex.charCodeAt(2))),
                (blue = parseHexDigit(hex.charCodeAt(3))),
                (hex = parseHexDigit(hex.charCodeAt(4))),
                new colorNs(
                  new RGBA(
                    16 * hexLength + hexLength,
                    16 * green + green,
                    16 * blue + blue,
                    (16 * hex + hex) / 255
                  )
                ))
              : null;
        }
        function parseHexDigit(charCode) {
          switch (charCode) {
            case 49:
              return 1;
            case 50:
              return 2;
            case 51:
              return 3;
            case 52:
              return 4;
            case 53:
              return 5;
            case 54:
              return 6;
            case 55:
              return 7;
            case 56:
              return 8;
            case 57:
              return 9;
            case 97:
              return 10;
            case 65:
              return 10;
            case 98:
              return 11;
            case 66:
              return 11;
            case 99:
              return 12;
            case 67:
              return 12;
            case 100:
              return 13;
            case 68:
              return 13;
            case 101:
              return 14;
            case 69:
              return 14;
            case 102:
              return 15;
            case 70:
              return 15;
          }
          return 0;
        }
        cssNs.formatRGB = function (color) {
          return color.rgba.a === 1
            ? `rgb(${color.rgba.r}, ${color.rgba.g}, ${color.rgba.b})`
            : colorNs.Format.CSS.formatRGBA(color);
        };
        cssNs.formatRGBA = function (color) {
          return `rgba(${color.rgba.r}, ${color.rgba.g}, ${color.rgba.b}, ${+color.rgba.a.toFixed(2)})`;
        };
        cssNs.formatHSL = function (color) {
          return color.hsla.a === 1
            ? `hsl(${color.hsla.h}, ${Math.round(color.hsla.s * 100)}%, ${Math.round(color.hsla.l * 100)}%)`
            : colorNs.Format.CSS.formatHSLA(color);
        };
        cssNs.formatHSLA = function (color) {
          return `hsla(${color.hsla.h}, ${Math.round(color.hsla.s * 100)}%, ${Math.round(color.hsla.l * 100)}%, ${color.hsla.a.toFixed(2)})`;
        };
        cssNs.formatHex = function (color) {
          return `#${toTwoDigitHex(color.rgba.r)}${toTwoDigitHex(color.rgba.g)}${toTwoDigitHex(color.rgba.b)}`;
        };
        cssNs.formatHexA = function (color) {
          return color.rgba.a === 1
            ? colorNs.Format.CSS.formatHex(color)
            : `#${toTwoDigitHex(color.rgba.r)}${toTwoDigitHex(color.rgba.g)}${toTwoDigitHex(color.rgba.b)}${toTwoDigitHex(Math.round(color.rgba.a * 255))}`;
        };
        cssNs.format = function (color) {
          return color.isOpaque()
            ? colorNs.Format.CSS.formatHex(color)
            : colorNs.Format.CSS.formatRGBA(color);
        };
        cssNs.parse = function (css) {
          if (css === "transparent") return colorNs.transparent;
          if (css.startsWith("#")) return parseHex(css);
          if (css.startsWith("rgba(")) {
            var match = css.match(
              /rgba\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+), *(?<a>(?:\+|-)?\d+(\.\d+)?)\)/
            );
            if (!match) throw Error("Invalid color format " + css);
            return new colorNs(
              new RGBA(
                parseInt(match.groups?.r ?? "0"),
                parseInt(match.groups?.g ?? "0"),
                parseInt(match.groups?.b ?? "0"),
                parseFloat(match.groups?.a ?? "0")
              )
            );
          }
          if (css.startsWith("rgb(")) {
            match = css.match(
              /rgb\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+)\)/
            );
            if (!match) throw Error("Invalid color format " + css);
            return new colorNs(
              new RGBA(
                parseInt(match.groups?.r ?? "0"),
                parseInt(match.groups?.g ?? "0"),
                parseInt(match.groups?.b ?? "0")
              )
            );
          }
          return parseNamedColor(css);
        };
        cssNs.parseHex = parseHex;
      })(formatNs.CSS || (formatNs.CSS = {}));
    })(colorNs.Format || (colorNs.Format = {}));
  })((Color ||= {}));
  RegistryImpl = class registryImplClass {
    constructor() {
      this.data = new Map();
    }
    add(id, data) {
      ok(isString(id));
      var isPlainObject =
        typeof data === "object" &&
        data !== null &&
        !Array.isArray(data) &&
        !(data instanceof RegExp) &&
        !(data instanceof Date);
      ok(isPlainObject);
      ok(!this.data.has(id), "There is already an extension with this id");
      this.data.set(id, data);
    }
    as(id) {
      return this.data.get(id) || null;
    }
    dispose() {
      this.data.forEach((item) => {
        if (typeof item.dispose === "function") {
          item.dispose();
        }
      });
      this.data.clear();
    }
  };
  Registry = new RegistryImpl();
  JSONContributionRegistry = class jsonContributionRegistryClass extends Disposable {
    constructor() {
      super(...arguments);
      this.schemasById = {};
      this.JSC$16219__onDidChangeSchema = this._register(new Emitter());
      this.onDidChangeSchema = this.JSC$16219__onDidChangeSchema.event;
      this._onDidChangeSchemaAssociations = this._register(new Emitter());
    }
  };
  jsonContributionRegistry = new JSONContributionRegistry();
  Registry.add("base.contributions.json", jsonContributionRegistry);
  ColorRegistry = class colorRegistryClass extends Disposable {
    constructor() {
      super();
      this.JSC$16232__onDidChangeSchema = this._register(new Emitter());
      this.onDidChangeSchema = this.JSC$16232__onDidChangeSchema.event;
      this.colorSchema = {
        type: "object",
        properties: {},
      };
      this.colorReferenceSchema = {
        type: "string",
        enum: [],
        enumDescriptions: [],
      };
      this.colorsById = {};
    }
    getColors() {
      return Object.keys(this.colorsById).map((item) => this.colorsById[item]);
    }
    toString() {
      return Object.keys(this.colorsById)
        .sort((idA, idB) => {
          var rankA = idA.indexOf(".") === -1 ? 0 : 1,
            rankB = idB.indexOf(".") === -1 ? 0 : 1;
          return rankA !== rankB ? rankA - rankB : idA.localeCompare(idB);
        })
        .map((item) => `- \`${item}\`: ${this.colorsById[item].description}`)
        .join("\n");
    }
  };
  colorRegistry = new ColorRegistry();
  Registry.add("base.contributions.colors", colorRegistry);
  workbenchColorsSchemaRegistry = Registry.as("base.contributions.json");
  registerSchema(
    workbenchColorsSchemaRegistry,
    "vscode://schemas/workbench-colors",
    colorRegistry.colorSchema
  );
  workbenchColorsSchemaScheduler = new RunOnceScheduler(() => {
    workbenchColorsSchemaRegistry.JSC$16219__onDidChangeSchema.fire(
      "vscode://schemas/workbench-colors"
    );
  });
  colorRegistry.onDidChangeSchema(() => {
    if (!workbenchColorsSchemaScheduler.isScheduled()) {
      workbenchColorsSchemaScheduler.schedule();
    }
  });
  registerColor(
    "starkButton.background",
    {
      dark: getStarkButtonDarkBg(),
      light: "#404040",
      hcDark: getStarkButtonDarkBg(),
      hcLight: "#404040",
    },
    localize("starkButtonBackground", "The background color used in stark buttons.")
  );
  registerColor(
    "starkButton.foreground",
    {
      dark: "#303030",
      light: "#F0F0F0",
      hcDark: "#303030",
      hcLight: "#F0F0F0",
    },
    localize("starkButtonForeground", "The foreground color used in stark buttons.")
  );
  registerColor(
    "starkButton.hoverBackground",
    {
      dark: lighten("starkButton.background", 0.1),
      light: lighten("starkButton.background", 0.3),
      hcDark: lighten("starkButton.background", 0.1),
      hcLight: lighten("starkButton.background", 0.3),
    },
    localize(
      "starkButtonHoverBackground",
      "The background color used in stark buttons when hovered."
    )
  );
  registerColor(
    "list.hoverBackground.subtle",
    {
      dark: transparent("list.hoverBackground", 0.5),
      light: transparent("list.hoverBackground", 0.5),
      hcDark: transparent("list.hoverBackground", 0.5),
      hcLight: transparent("list.hoverBackground", 0.5),
    },
    localize("listHoverBackgroundSubtle", "A subtler version of list hover background.")
  );
  hcLight3 = registerColor(
    "foreground",
    {
      dark: "#CCCCCC",
      light: "#616161",
      hcDark: "#FFFFFF",
      hcLight: "#292929",
    },
    localize(
      "foreground",
      "Overall foreground color. This color is only used if not overridden by a component."
    )
  );
  registerColor(
    "disabledForeground",
    {
      dark: "#CCCCCC80",
      light: "#61616180",
      hcDark: "#A5A5A5",
      hcLight: "#7F7F7F",
    },
    localize(
      "disabledForeground",
      "Overall foreground for disabled elements. This color is only used if not overridden by a component."
    )
  );
  errorForeground = registerColor(
    "errorForeground",
    {
      dark: "#F48771",
      light: "#A1260D",
      hcDark: "#F48771",
      hcLight: "#B5200D",
    },
    localize(
      "errorForeground",
      "Overall foreground color for error messages. This color is only used if not overridden by a component."
    )
  );
  registerColor(
    "descriptionForeground",
    {
      light: "#717171",
      dark: transparent(hcLight3, 0.7),
      hcDark: transparent(hcLight3, 0.7),
      hcLight: transparent(hcLight3, 0.7),
    },
    localize(
      "descriptionForeground",
      "Foreground color for description text providing additional information, for example for a label."
    )
  );
  iconForeground = registerColor(
    "icon.foreground",
    {
      dark: "#C5C5C5",
      light: "#424242",
      hcDark: "#FFFFFF",
      hcLight: "#292929",
    },
    localize("iconForeground", "The default color for icons in the workbench.")
  );
  hcDark2 = registerColor(
    "focusBorder",
    {
      dark: "#007FD4",
      light: "#0090F1",
      hcDark: "#F38518",
      hcLight: "#006BBD",
    },
    localize(
      "focusBorder",
      "Overall border color for focused elements. This color is only used if not overridden by a component."
    )
  );
  hcLight = registerColor(
    "contrastBorder",
    {
      light: null,
      dark: null,
      hcDark: "#6FC3DF",
      hcLight: "#0F4A85",
    },
    localize(
      "contrastBorder",
      "An extra border around elements to separate them from others for greater contrast."
    )
  );
  hcDark = registerColor(
    "contrastActiveBorder",
    {
      light: null,
      dark: null,
      hcDark: hcDark2,
      hcLight: hcDark2,
    },
    localize(
      "activeContrastBorder",
      "An extra border around active elements to separate them from others for greater contrast."
    )
  );
  registerColor(
    "selection.background",
    null,
    localize(
      "selectionBackground",
      "The background color of text selections in the workbench (e.g. for input fields or text areas). Note that this does not apply to selections within the editor."
    )
  );
  textLinkForeground = registerColor(
    "textLink.foreground",
    {
      light: "#006AB1",
      dark: "#3794FF",
      hcDark: "#21A6FF",
      hcLight: "#0F4A85",
    },
    localize("textLinkForeground", "Foreground color for links in text.")
  );
  registerColor(
    "textLink.activeForeground",
    {
      light: "#006AB1",
      dark: "#3794FF",
      hcDark: "#21A6FF",
      hcLight: "#0F4A85",
    },
    localize(
      "textLinkActiveForeground",
      "Foreground color for links in text when clicked on and on mouse hover."
    )
  );
  registerColor(
    "textSeparator.foreground",
    {
      light: "#0000002e",
      dark: "#ffffff2e",
      hcDark: Color.black,
      hcLight: "#292929",
    },
    localize("textSeparatorForeground", "Color for text separators.")
  );
  registerColor(
    "textPreformat.foreground",
    {
      light: "#A31515",
      dark: "#D7BA7D",
      hcDark: "#000000",
      hcLight: "#FFFFFF",
    },
    localize("textPreformatForeground", "Foreground color for preformatted text segments.")
  );
  registerColor(
    "textPreformat.background",
    {
      light: "#0000001A",
      dark: "#FFFFFF1A",
      hcDark: "#FFFFFF",
      hcLight: "#09345f",
    },
    localize("textPreformatBackground", "Background color for preformatted text segments.")
  );
  registerColor(
    "textBlockQuote.background",
    {
      light: "#f2f2f2",
      dark: "#222222",
      hcDark: null,
      hcLight: "#F2F2F2",
    },
    localize("textBlockQuoteBackground", "Background color for block quotes in text.")
  );
  registerColor(
    "textBlockQuote.border",
    {
      light: "#007acc80",
      dark: "#007acc80",
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize("textBlockQuoteBorder", "Border color for block quotes in text.")
  );
  registerColor(
    "textCodeBlock.background",
    {
      light: "#dcdcdc66",
      dark: "#0a0a0a66",
      hcDark: Color.black,
      hcLight: "#F2F2F2",
    },
    localize("textCodeBlockBackground", "Background color for code blocks in text.")
  );
  registerColor(
    "sash.hoverBorder",
    hcDark2,
    localize("sashActiveBorder", "Border color of active sashes.")
  );
  badgeBackground = registerColor(
    "badge.background",
    {
      dark: "#4D4D4D",
      light: "#C4C4C4",
      hcDark: Color.black,
      hcLight: "#0F4A85",
    },
    localize(
      "badgeBackground",
      "Badge background color. Badges are small information labels, e.g. for search results count."
    )
  );
  registerColor(
    "badge.foreground",
    {
      dark: Color.white,
      light: "#333",
      hcDark: Color.white,
      hcLight: Color.white,
    },
    localize(
      "badgeForeground",
      "Badge foreground color. Badges are small information labels, e.g. for search results count."
    )
  );
  registerColor(
    "activityWarningBadge.foreground",
    {
      dark: Color.white,
      light: Color.white,
      hcDark: Color.white,
      hcLight: Color.white,
    },
    localize("activityWarningBadge.foreground", "Foreground color of the warning activity badge")
  );
  registerColor(
    "activityWarningBadge.background",
    {
      dark: "#B27C00",
      light: "#B27C00",
      hcDark: null,
      hcLight: "#B27C00",
    },
    localize("activityWarningBadge.background", "Background color of the warning activity badge")
  );
  registerColor(
    "activityErrorBadge.foreground",
    {
      dark: Color.black.lighten(0.2),
      light: Color.white,
      hcDark: null,
      hcLight: Color.black.lighten(0.2),
    },
    localize("activityErrorBadge.foreground", "Foreground color of the error activity badge")
  );
  registerColor(
    "activityErrorBadge.background",
    {
      dark: "#F14C4C",
      light: "#E51400",
      hcDark: null,
      hcLight: "#F14C4C",
    },
    localize("activityErrorBadge.background", "Background color of the error activity badge")
  );
  scrollbarShadow = registerColor(
    "scrollbar.shadow",
    {
      dark: "#000000",
      light: "#DDDDDD",
      hcDark: null,
      hcLight: null,
    },
    localize("scrollbarShadow", "Scrollbar shadow to indicate that the view is scrolled.")
  );
  scrollbarSliderBackground = registerColor(
    "scrollbarSlider.background",
    {
      dark: Color.fromHex("#797979").transparent(0.4),
      light: Color.fromHex("#646464").transparent(0.4),
      hcDark: transparent(hcLight, 0.6),
      hcLight: transparent(hcLight, 0.4),
    },
    localize("scrollbarSliderBackground", "Scrollbar slider background color.")
  );
  scrollbarSliderHoverBackground = registerColor(
    "scrollbarSlider.hoverBackground",
    {
      dark: Color.fromHex("#646464").transparent(0.7),
      light: Color.fromHex("#646464").transparent(0.7),
      hcDark: transparent(hcLight, 0.8),
      hcLight: transparent(hcLight, 0.8),
    },
    localize("scrollbarSliderHoverBackground", "Scrollbar slider background color when hovering.")
  );
  scrollbarSliderActiveBackground = registerColor(
    "scrollbarSlider.activeBackground",
    {
      dark: Color.fromHex("#BFBFBF").transparent(0.4),
      light: Color.fromHex("#000000").transparent(0.6),
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "scrollbarSliderActiveBackground",
      "Scrollbar slider background color when clicked on."
    )
  );
  registerColor(
    "scrollbar.background",
    null,
    localize("scrollbarBackground", "Scrollbar track background color.")
  );
  registerColor(
    "progressBar.background",
    {
      dark: Color.fromHex("#0E70C0"),
      light: Color.fromHex("#0E70C0"),
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "progressBarBackground",
      "Background color of the progress bar that can show for long running operations."
    )
  );
  registerColor(
    "chart.line",
    {
      dark: "#236B8E",
      light: "#236B8E",
      hcDark: "#236B8E",
      hcLight: "#236B8E",
    },
    localize("chartLine", "Line color for the chart.")
  );
  registerColor(
    "chart.axis",
    {
      dark: Color.fromHex("#BFBFBF").transparent(0.4),
      light: Color.fromHex("#000000").transparent(0.6),
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("chartAxis", "Axis color for the chart.")
  );
  registerColor(
    "chart.guide",
    {
      dark: Color.fromHex("#BFBFBF").transparent(0.2),
      light: Color.fromHex("#000000").transparent(0.2),
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("chartGuide", "Guide line for the chart.")
  );
  background2 = registerColor(
    "editor.background",
    {
      light: "#ffffff",
      dark: "#1E1E1E",
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize("editorBackground", "Editor background color.")
  );
  hcLight2 = registerColor(
    "editor.foreground",
    {
      light: "#333333",
      dark: "#BBBBBB",
      hcDark: Color.white,
      hcLight: hcLight3,
    },
    localize("editorForeground", "Editor default foreground color.")
  );
  registerColor(
    "editorStickyScroll.background",
    background2,
    localize("editorStickyScrollBackground", "Background color of sticky scroll in the editor")
  );
  registerColor(
    "editorStickyScrollGutter.background",
    background2,
    localize(
      "editorStickyScrollGutterBackground",
      "Background color of the gutter part of sticky scroll in the editor"
    )
  );
  registerColor(
    "editorStickyScrollHover.background",
    {
      dark: "#2A2D2E",
      light: "#F0F0F0",
      hcDark: null,
      hcLight: Color.fromHex("#0F4A85").transparent(0.1),
    },
    localize(
      "editorStickyScrollHoverBackground",
      "Background color of sticky scroll on hover in the editor"
    )
  );
  registerColor(
    "editorStickyScroll.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("editorStickyScrollBorder", "Border color of sticky scroll in the editor")
  );
  registerColor(
    "editorStickyScroll.shadow",
    scrollbarShadow,
    localize("editorStickyScrollShadow", " Shadow color of sticky scroll in the editor")
  );
  hcDark4 = registerColor(
    "editorWidget.background",
    {
      dark: "#252526",
      light: "#F3F3F3",
      hcDark: "#0C141F",
      hcLight: Color.white,
    },
    localize("editorWidgetBackground", "Background color of editor widgets, such as find/replace.")
  );
  editorWidgetForeground = registerColor(
    "editorWidget.foreground",
    hcLight3,
    localize("editorWidgetForeground", "Foreground color of editor widgets, such as find/replace.")
  );
  editorWidgetBorder = registerColor(
    "editorWidget.border",
    {
      dark: "#454545",
      light: "#C8C8C8",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "editorWidgetBorder",
      "Border color of editor widgets. The color is only used if the widget chooses to have a border and if the color is not overridden by a widget."
    )
  );
  registerColor(
    "editorWidget.resizeBorder",
    null,
    localize(
      "editorWidgetResizeBorder",
      "Border color of the resize bar of editor widgets. The color is only used if the widget chooses to have a resize border and if the color is not overridden by a widget."
    )
  );
  registerColor(
    "editorError.background",
    null,
    localize(
      "editorError.background",
      "Background color of error text in the editor. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  editorErrorForeground = registerColor(
    "editorError.foreground",
    {
      dark: "#F14C4C",
      light: "#E51400",
      hcDark: "#F48771",
      hcLight: "#B5200D",
    },
    localize("editorError.foreground", "Foreground color of error squigglies in the editor.")
  );
  registerColor(
    "editorError.border",
    {
      dark: null,
      light: null,
      hcDark: Color.fromHex("#E47777").transparent(0.8),
      hcLight: "#B5200D",
    },
    localize("errorBorder", "If set, color of double underlines for errors in the editor.")
  );
  editorWarningBackground = registerColor(
    "editorWarning.background",
    null,
    localize(
      "editorWarning.background",
      "Background color of warning text in the editor. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  dark3 = registerColor(
    "editorWarning.foreground",
    {
      dark: "#CCA700",
      light: "#BF8803",
      hcDark: "#FFD370",
      hcLight: "#895503",
    },
    localize("editorWarning.foreground", "Foreground color of warning squigglies in the editor.")
  );
  hcDark5 = registerColor(
    "editorWarning.border",
    {
      dark: null,
      light: null,
      hcDark: Color.fromHex("#FFCC00").transparent(0.8),
      hcLight: Color.fromHex("#FFCC00").transparent(0.8),
    },
    localize("warningBorder", "If set, color of double underlines for warnings in the editor.")
  );
  registerColor(
    "editorInfo.background",
    null,
    localize(
      "editorInfo.background",
      "Background color of info text in the editor. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  dark4 = registerColor(
    "editorInfo.foreground",
    {
      dark: "#59a4f9",
      light: "#0063d3",
      hcDark: "#59a4f9",
      hcLight: "#0063d3",
    },
    localize("editorInfo.foreground", "Foreground color of info squigglies in the editor.")
  );
  hcDark6 = registerColor(
    "editorInfo.border",
    {
      dark: null,
      light: null,
      hcDark: Color.fromHex("#59a4f9").transparent(0.8),
      hcLight: "#292929",
    },
    localize("infoBorder", "If set, color of double underlines for infos in the editor.")
  );
  registerColor(
    "editorHint.foreground",
    {
      dark: Color.fromHex("#eeeeee").transparent(0.7),
      light: "#6c6c6c",
      hcDark: null,
      hcLight: null,
    },
    localize("editorHint.foreground", "Foreground color of hint squigglies in the editor.")
  );
  registerColor(
    "editorHint.border",
    {
      dark: null,
      light: null,
      hcDark: Color.fromHex("#eeeeee").transparent(0.8),
      hcLight: "#292929",
    },
    localize("hintBorder", "If set, color of double underlines for hints in the editor.")
  );
  registerColor(
    "editorLink.activeForeground",
    {
      dark: "#4E94CE",
      light: Color.blue,
      hcDark: Color.cyan,
      hcLight: "#292929",
    },
    localize("activeLinkForeground", "Color of active links.")
  );
  value2 = registerColor(
    "editor.selectionBackground",
    {
      light: "#ADD6FF",
      dark: "#264F78",
      hcDark: "#f3f518",
      hcLight: "#0F4A85",
    },
    localize("editorSelectionBackground", "Color of the editor selection.")
  );
  registerColor(
    "editor.selectionForeground",
    {
      light: null,
      dark: null,
      hcDark: "#000000",
      hcLight: Color.white,
    },
    localize("editorSelectionForeground", "Color of the selected text for high contrast.")
  );
  editorInactiveSelection = registerColor(
    "editor.inactiveSelectionBackground",
    {
      light: transparent(value2, 0.5),
      dark: transparent(value2, 0.5),
      hcDark: transparent(value2, 0.7),
      hcLight: transparent(value2, 0.5),
    },
    localize(
      "editorInactiveSelection",
      "Color of the selection in an inactive editor. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  editorSelectionHighlight = registerColor(
    "editor.selectionHighlightBackground",
    {
      light: getSelectionHighlightBg(),
      dark: getSelectionHighlightBg(),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "editorSelectionHighlight",
      "Color for regions with the same content as the selection. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "editor.selectionHighlightBorder",
    {
      light: null,
      dark: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize(
      "editorSelectionHighlightBorder",
      "Border color for regions with the same content as the selection."
    )
  );
  registerColor(
    "editor.compositionBorder",
    {
      light: "#000000",
      dark: "#ffffff",
      hcLight: "#000000",
      hcDark: "#ffffff",
    },
    localize("editorCompositionBorder", "The border color for an IME composition.")
  );
  editorFindMatch = registerColor(
    "editor.findMatchBackground",
    {
      light: "#A8AC94",
      dark: "#515C6A",
      hcDark: null,
      hcLight: null,
    },
    localize("editorFindMatch", "Color of the current search match.")
  );
  registerColor(
    "editor.findMatchForeground",
    null,
    localize("editorFindMatchForeground", "Text color of the current search match.")
  );
  light = registerColor(
    "editor.findMatchHighlightBackground",
    {
      light: "#EA5C0055",
      dark: "#EA5C0055",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "findMatchHighlight",
      "Color of the other search matches. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "editor.findMatchHighlightForeground",
    null,
    localize("findMatchHighlightForeground", "Foreground color of the other search matches."),
    true
  );
  editorFindRangeHighlight = registerColor(
    "editor.findRangeHighlightBackground",
    {
      dark: "#3a3d4166",
      light: "#b4b4b44d",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "findRangeHighlight",
      "Color of the range limiting the search. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "editor.findMatchBorder",
    {
      light: null,
      dark: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("editorFindMatchBorder", "Border color of the current search match.")
  );
  editorFindMatchHighlightBorder = registerColor(
    "editor.findMatchHighlightBorder",
    {
      light: null,
      dark: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("findMatchHighlightBorder", "Border color of the other search matches.")
  );
  registerColor(
    "editor.findRangeHighlightBorder",
    {
      dark: null,
      light: null,
      hcDark: transparent(hcDark, 0.4),
      hcLight: transparent(hcDark, 0.4),
    },
    localize(
      "findRangeHighlightBorder",
      "Border color of the range limiting the search. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  editorHoverHighlight = registerColor(
    "editor.hoverHighlightBackground",
    {
      light: "#ADD6FF26",
      dark: "#264f7840",
      hcDark: "#ADD6FF26",
      hcLight: null,
    },
    localize(
      "hoverHighlight",
      "Highlight below the word for which a hover is shown. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  editorHoverBackground = registerColor(
    "editorHoverWidget.background",
    hcDark4,
    localize("hoverBackground", "Background color of the editor hover.")
  );
  registerColor(
    "editorHoverWidget.foreground",
    editorWidgetForeground,
    localize("hoverForeground", "Foreground color of the editor hover.")
  );
  registerColor(
    "editorHoverWidget.border",
    editorWidgetBorder,
    localize("hoverBorder", "Border color of the editor hover.")
  );
  registerColor(
    "editorHoverWidget.statusBarBackground",
    {
      dark: lighten(editorHoverBackground, 0.2),
      light: darken(editorHoverBackground, 0.05),
      hcDark: hcDark4,
      hcLight: hcDark4,
    },
    localize("statusBarBackground", "Background color of the editor hover status bar.")
  );
  editorInlayHintForeground = registerColor(
    "editorInlayHint.foreground",
    {
      dark: "#969696",
      light: "#969696",
      hcDark: Color.white,
      hcLight: Color.black,
    },
    localize("editorInlayHintForeground", "Foreground color of inline hints")
  );
  editorInlayHintBackground = registerColor(
    "editorInlayHint.background",
    {
      dark: transparent(badgeBackground, 0.1),
      light: transparent(badgeBackground, 0.1),
      hcDark: transparent(Color.white, 0.1),
      hcLight: transparent(badgeBackground, 0.1),
    },
    localize("editorInlayHintBackground", "Background color of inline hints")
  );
  registerColor(
    "editorInlayHint.typeForeground",
    editorInlayHintForeground,
    localize("editorInlayHintForegroundTypes", "Foreground color of inline hints for types")
  );
  registerColor(
    "editorInlayHint.typeBackground",
    editorInlayHintBackground,
    localize("editorInlayHintBackgroundTypes", "Background color of inline hints for types")
  );
  registerColor(
    "editorInlayHint.parameterForeground",
    editorInlayHintForeground,
    localize(
      "editorInlayHintForegroundParameter",
      "Foreground color of inline hints for parameters"
    )
  );
  registerColor(
    "editorInlayHint.parameterBackground",
    editorInlayHintBackground,
    localize(
      "editorInlayHintBackgroundParameter",
      "Background color of inline hints for parameters"
    )
  );
  editorLightBulbForeground = registerColor(
    "editorLightBulb.foreground",
    {
      dark: "#FFCC00",
      light: "#DDB100",
      hcDark: "#FFCC00",
      hcLight: "#007ACC",
    },
    localize("editorLightBulbForeground", "The color used for the lightbulb actions icon.")
  );
  registerColor(
    "editorLightBulbAutoFix.foreground",
    {
      dark: "#75BEFF",
      light: "#007ACC",
      hcDark: "#75BEFF",
      hcLight: "#007ACC",
    },
    localize(
      "editorLightBulbAutoFixForeground",
      "The color used for the lightbulb auto fix actions icon."
    )
  );
  registerColor(
    "editorLightBulbAi.foreground",
    editorLightBulbForeground,
    localize("editorLightBulbAiForeground", "The color used for the lightbulb AI icon.")
  );
  registerColor(
    "editor.snippetTabstopHighlightBackground",
    {
      dark: new Color(new RGBA(124, 124, 124, 0.3)),
      light: new Color(new RGBA(10, 50, 100, 0.2)),
      hcDark: new Color(new RGBA(124, 124, 124, 0.3)),
      hcLight: new Color(new RGBA(10, 50, 100, 0.2)),
    },
    localize(
      "snippetTabstopHighlightBackground",
      "Highlight background color of a snippet tabstop."
    )
  );
  registerColor(
    "editor.snippetTabstopHighlightBorder",
    null,
    localize("snippetTabstopHighlightBorder", "Highlight border color of a snippet tabstop.")
  );
  registerColor(
    "editor.snippetFinalTabstopHighlightBackground",
    null,
    localize(
      "snippetFinalTabstopHighlightBackground",
      "Highlight background color of the final tabstop of a snippet."
    )
  );
  registerColor(
    "editor.snippetFinalTabstopHighlightBorder",
    {
      dark: "#525252",
      light: new Color(new RGBA(10, 50, 100, 0.5)),
      hcDark: "#525252",
      hcLight: "#292929",
    },
    localize(
      "snippetFinalTabstopHighlightBorder",
      "Highlight border color of the final tabstop of a snippet."
    )
  );
  defaultInsertColor = new Color(new RGBA(155, 185, 85, 0.2));
  defaultRemoveColor = new Color(new RGBA(255, 0, 0, 0.2));
  registerColor(
    "diffEditor.insertedTextBackground",
    {
      dark: "#9ccc2c33",
      light: "#9ccc2c40",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "diffEditorInserted",
      "Background color for text that got inserted. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "diffEditor.removedTextBackground",
    {
      dark: "#ff000033",
      light: "#ff000033",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "diffEditorRemoved",
      "Background color for text that got removed. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "diffEditor.insertedLineBackground",
    {
      dark: defaultInsertColor,
      light: defaultInsertColor,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "diffEditorInsertedLines",
      "Background color for lines that got inserted. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "diffEditor.removedLineBackground",
    {
      dark: defaultRemoveColor,
      light: defaultRemoveColor,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "diffEditorRemovedLines",
      "Background color for lines that got removed. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "diffEditorGutter.insertedLineBackground",
    null,
    localize(
      "diffEditorInsertedLineGutter",
      "Background color for the margin where lines got inserted."
    )
  );
  registerColor(
    "diffEditorGutter.removedLineBackground",
    null,
    localize(
      "diffEditorRemovedLineGutter",
      "Background color for the margin where lines got removed."
    )
  );
  registerColor(
    "diffEditorOverview.insertedForeground",
    null,
    localize("diffEditorOverviewInserted", "Diff overview ruler foreground for inserted content.")
  );
  registerColor(
    "diffEditorOverview.removedForeground",
    null,
    localize("diffEditorOverviewRemoved", "Diff overview ruler foreground for removed content.")
  );
  registerColor(
    "diffEditor.insertedTextBorder",
    {
      dark: null,
      light: null,
      hcDark: "#33ff2eff",
      hcLight: "#374E06",
    },
    localize("diffEditorInsertedOutline", "Outline color for the text that got inserted.")
  );
  registerColor(
    "diffEditor.removedTextBorder",
    {
      dark: null,
      light: null,
      hcDark: "#FF008F",
      hcLight: "#AD0707",
    },
    localize("diffEditorRemovedOutline", "Outline color for text that got removed.")
  );
  registerColor(
    "diffEditor.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("diffEditorBorder", "Border color between the two text editors.")
  );
  registerColor(
    "diffEditor.diagonalFill",
    {
      dark: "#cccccc33",
      light: "#22222233",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "diffDiagonalFill",
      "Color of the diff editor's diagonal fill. The diagonal fill is used in side-by-side diff views."
    )
  );
  registerColor(
    "diffEditor.unchangedRegionBackground",
    "sideBar.background",
    localize(
      "diffEditor.unchangedRegionBackground",
      "The background color of unchanged blocks in the diff editor."
    )
  );
  registerColor(
    "diffEditor.unchangedRegionForeground",
    "foreground",
    localize(
      "diffEditor.unchangedRegionForeground",
      "The foreground color of unchanged blocks in the diff editor."
    )
  );
  registerColor(
    "diffEditor.unchangedCodeBackground",
    {
      dark: "#74747429",
      light: "#b8b8b829",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "diffEditor.unchangedCodeBackground",
      "The background color of unchanged code in the diff editor."
    )
  );
  widgetShadow = registerColor(
    "widget.shadow",
    {
      dark: transparent(Color.black, 0.36),
      light: transparent(Color.black, 0.16),
      hcDark: null,
      hcLight: null,
    },
    localize("widgetShadow", "Shadow color of widgets such as find/replace inside the editor.")
  );
  dark = registerColor(
    "widget.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("widgetBorder", "Border color of widgets such as find/replace inside the editor.")
  );
  dark5 = registerColor(
    "toolbar.hoverBackground",
    {
      dark: "#5a5d5e50",
      light: "#b8b8b850",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "toolbarHoverBackground",
      "Toolbar background when hovering over actions using the mouse"
    )
  );
  registerColor(
    "toolbar.hoverOutline",
    {
      dark: null,
      light: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("toolbarHoverOutline", "Toolbar outline when hovering over actions using the mouse")
  );
  registerColor(
    "toolbar.activeBackground",
    {
      dark: lighten(dark5, 0.1),
      light: darken(dark5, 0.1),
      hcDark: null,
      hcLight: null,
    },
    localize("toolbarActiveBackground", "Toolbar background when holding the mouse over actions")
  );
  registerColor(
    "breadcrumb.foreground",
    transparent(hcLight3, 0.8),
    localize("breadcrumbsFocusForeground", "Color of focused breadcrumb items.")
  );
  registerColor(
    "breadcrumb.background",
    background2,
    localize("breadcrumbsBackground", "Background color of breadcrumb items.")
  );
  registerColor(
    "breadcrumb.focusForeground",
    {
      light: darken(hcLight3, 0.2),
      dark: lighten(hcLight3, 0.1),
      hcDark: lighten(hcLight3, 0.1),
      hcLight: lighten(hcLight3, 0.1),
    },
    localize("breadcrumbsFocusForeground", "Color of focused breadcrumb items.")
  );
  registerColor(
    "breadcrumb.activeSelectionForeground",
    {
      light: darken(hcLight3, 0.2),
      dark: lighten(hcLight3, 0.1),
      hcDark: lighten(hcLight3, 0.1),
      hcLight: lighten(hcLight3, 0.1),
    },
    localize("breadcrumbsSelectedForeground", "Color of selected breadcrumb items.")
  );
  registerColor(
    "breadcrumbPicker.background",
    hcDark4,
    localize("breadcrumbsSelectedBackground", "Background color of breadcrumb item picker.")
  );
  currentBaseColor = Color.fromHex("#40C8AE").transparent(0.5);
  incomingBaseColor = Color.fromHex("#40A6FF").transparent(0.5);
  mergeCommonColor = Color.fromHex("#606060").transparent(0.4);
  mergeCurrentHeaderBackground = registerColor(
    "merge.currentHeaderBackground",
    {
      dark: currentBaseColor,
      light: currentBaseColor,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "mergeCurrentHeaderBackground",
      "Current header background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "merge.currentContentBackground",
    transparent(mergeCurrentHeaderBackground, 0.4),
    localize(
      "mergeCurrentContentBackground",
      "Current content background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  mergeIncomingHeaderBackground = registerColor(
    "merge.incomingHeaderBackground",
    {
      dark: incomingBaseColor,
      light: incomingBaseColor,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "mergeIncomingHeaderBackground",
      "Incoming header background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "merge.incomingContentBackground",
    transparent(mergeIncomingHeaderBackground, 0.4),
    localize(
      "mergeIncomingContentBackground",
      "Incoming content background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  mergeCommonHeaderBackground = registerColor(
    "merge.commonHeaderBackground",
    {
      dark: mergeCommonColor,
      light: mergeCommonColor,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "mergeCommonHeaderBackground",
      "Common ancestor header background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "merge.commonContentBackground",
    transparent(mergeCommonHeaderBackground, 0.4),
    localize(
      "mergeCommonContentBackground",
      "Common ancestor content background in inline merge-conflicts. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  hcDark3 = registerColor(
    "merge.border",
    {
      dark: null,
      light: null,
      hcDark: "#C3DF6F",
      hcLight: "#007ACC",
    },
    localize("mergeBorder", "Border color on headers and the splitter in inline merge-conflicts.")
  );
  registerColor(
    "editorOverviewRuler.currentContentForeground",
    {
      dark: transparent(mergeCurrentHeaderBackground, 1),
      light: transparent(mergeCurrentHeaderBackground, 1),
      hcDark: hcDark3,
      hcLight: hcDark3,
    },
    localize(
      "overviewRulerCurrentContentForeground",
      "Current overview ruler foreground for inline merge-conflicts."
    )
  );
  registerColor(
    "editorOverviewRuler.incomingContentForeground",
    {
      dark: transparent(mergeIncomingHeaderBackground, 1),
      light: transparent(mergeIncomingHeaderBackground, 1),
      hcDark: hcDark3,
      hcLight: hcDark3,
    },
    localize(
      "overviewRulerIncomingContentForeground",
      "Incoming overview ruler foreground for inline merge-conflicts."
    )
  );
  registerColor(
    "editorOverviewRuler.commonContentForeground",
    {
      dark: transparent(mergeCommonHeaderBackground, 1),
      light: transparent(mergeCommonHeaderBackground, 1),
      hcDark: hcDark3,
      hcLight: hcDark3,
    },
    localize(
      "overviewRulerCommonContentForeground",
      "Common ancestor overview ruler foreground for inline merge-conflicts."
    )
  );
  overviewRulerFindMatchForeground = registerColor(
    "editorOverviewRuler.findMatchForeground",
    {
      dark: "#d186167e",
      light: "#d186167e",
      hcDark: "#AB5A00",
      hcLight: "#AB5A00",
    },
    localize(
      "overviewRulerFindMatchForeground",
      "Overview ruler marker color for find matches. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "editorOverviewRuler.selectionHighlightForeground",
    "#A0A0A0CC",
    localize(
      "overviewRulerSelectionHighlightForeground",
      "Overview ruler marker color for selection highlights. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "problemsErrorIcon.foreground",
    editorErrorForeground,
    localize("problemsErrorIconForeground", "The color used for the problems error icon.")
  );
  registerColor(
    "problemsWarningIcon.foreground",
    dark3,
    localize("problemsWarningIconForeground", "The color used for the problems warning icon.")
  );
  registerColor(
    "problemsInfoIcon.foreground",
    dark4,
    localize("problemsInfoIconForeground", "The color used for the problems info icon.")
  );
  minimapFindMatchHighlight = registerColor(
    "minimap.findMatchHighlight",
    {
      light: "#d18616",
      dark: "#d18616",
      hcDark: "#AB5A00",
      hcLight: "#0F4A85",
    },
    localize("minimapFindMatchHighlight", "Minimap marker color for find matches."),
    true
  );
  registerColor(
    "minimap.selectionOccurrenceHighlight",
    {
      light: "#c9c9c9",
      dark: "#676767",
      hcDark: "#ffffff",
      hcLight: "#0F4A85",
    },
    localize(
      "minimapSelectionOccurrenceHighlight",
      "Minimap marker color for repeating editor selections."
    ),
    true
  );
  registerColor(
    "minimap.selectionHighlight",
    {
      light: "#ADD6FF",
      dark: "#264F78",
      hcDark: "#ffffff",
      hcLight: "#0F4A85",
    },
    localize("minimapSelectionHighlight", "Minimap marker color for the editor selection."),
    true
  );
  registerColor(
    "minimap.infoHighlight",
    {
      dark: dark4,
      light: dark4,
      hcDark: hcDark6,
      hcLight: hcDark6,
    },
    localize("minimapInfo", "Minimap marker color for infos.")
  );
  registerColor(
    "minimap.warningHighlight",
    {
      dark: dark3,
      light: dark3,
      hcDark: hcDark5,
      hcLight: hcDark5,
    },
    localize("overviewRuleWarning", "Minimap marker color for warnings.")
  );
  registerColor(
    "minimap.errorHighlight",
    {
      dark: new Color(new RGBA(255, 18, 18, 0.7)),
      light: new Color(new RGBA(255, 18, 18, 0.7)),
      hcDark: new Color(new RGBA(255, 50, 50, 1)),
      hcLight: "#B5200D",
    },
    localize("minimapError", "Minimap marker color for errors.")
  );
  registerColor(
    "minimap.background",
    null,
    localize("minimapBackground", "Minimap background color.")
  );
  registerColor(
    "minimap.foregroundOpacity",
    Color.fromHex("#000f"),
    localize(
      "minimapForegroundOpacity",
      'Opacity of foreground elements rendered in the minimap. For example, "#000000c0" will render the elements with 75% opacity.'
    )
  );
  registerColor(
    "minimapSlider.background",
    transparent(scrollbarSliderBackground, 0.5),
    localize("minimapSliderBackground", "Minimap slider background color.")
  );
  registerColor(
    "minimapSlider.hoverBackground",
    transparent(scrollbarSliderHoverBackground, 0.5),
    localize("minimapSliderHoverBackground", "Minimap slider background color when hovering.")
  );
  registerColor(
    "minimapSlider.activeBackground",
    transparent(scrollbarSliderActiveBackground, 0.5),
    localize("minimapSliderActiveBackground", "Minimap slider background color when clicked on.")
  );
  registerColor(
    "charts.foreground",
    hcLight3,
    localize("chartsForeground", "The foreground color used in charts.")
  );
  registerColor(
    "charts.lines",
    transparent(hcLight3, 0.5),
    localize("chartsLines", "The color used for horizontal lines in charts.")
  );
  registerColor(
    "charts.red",
    editorErrorForeground,
    localize("chartsRed", "The red color used in chart visualizations.")
  );
  registerColor(
    "charts.blue",
    dark4,
    localize("chartsBlue", "The blue color used in chart visualizations.")
  );
  registerColor(
    "charts.yellow",
    dark3,
    localize("chartsYellow", "The yellow color used in chart visualizations.")
  );
  registerColor(
    "charts.orange",
    minimapFindMatchHighlight,
    localize("chartsOrange", "The orange color used in chart visualizations.")
  );
  registerColor(
    "charts.green",
    {
      dark: "#89D185",
      light: "#388A34",
      hcDark: "#89D185",
      hcLight: "#374e06",
    },
    localize("chartsGreen", "The green color used in chart visualizations.")
  );
  registerColor(
    "charts.purple",
    {
      dark: "#B180D7",
      light: "#652D90",
      hcDark: "#B180D7",
      hcLight: "#652D90",
    },
    localize("chartsPurple", "The purple color used in chart visualizations.")
  );
  registerColor(
    "input.background",
    {
      dark: "#3C3C3C",
      light: Color.white,
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize("inputBoxBackground", "Input box background.")
  );
  registerColor(
    "input.foreground",
    hcLight3,
    localize("inputBoxForeground", "Input box foreground.")
  );
  dark6 = registerColor(
    "input.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("inputBoxBorder", "Input box border.")
  );
  inputActiveOptionBorder = registerColor(
    "inputOption.activeBorder",
    {
      dark: "#007ACC",
      light: "#007ACC",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("inputBoxActiveOptionBorder", "Border color of activated options in input fields.")
  );
  inputActiveOptionHoverBackground = registerColor(
    "inputOption.hoverBackground",
    {
      dark: "#5a5d5e80",
      light: "#b8b8b850",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "inputOption.hoverBackground",
      "Background color of activated options in input fields."
    )
  );
  inputActiveOptionBackground = registerColor(
    "inputOption.activeBackground",
    {
      dark: transparent(hcDark2, 0.4),
      light: transparent(hcDark2, 0.2),
      hcDark: Color.transparent,
      hcLight: Color.transparent,
    },
    localize("inputOption.activeBackground", "Background hover color of options in input fields.")
  );
  inputActiveOptionForeground = registerColor(
    "inputOption.activeForeground",
    {
      dark: Color.white,
      light: Color.black,
      hcDark: hcLight3,
      hcLight: hcLight3,
    },
    localize(
      "inputOption.activeForeground",
      "Foreground color of activated options in input fields."
    )
  );
  registerColor(
    "input.placeholderForeground",
    {
      light: transparent(hcLight3, 0.5),
      dark: transparent(hcLight3, 0.5),
      hcDark: transparent(hcLight3, 0.7),
      hcLight: transparent(hcLight3, 0.7),
    },
    localize("inputPlaceholderForeground", "Input box foreground color for placeholder text.")
  );
  registerColor(
    "inputValidation.infoBackground",
    {
      dark: "#063B49",
      light: "#D6ECF2",
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize(
      "inputValidationInfoBackground",
      "Input validation background color for information severity."
    )
  );
  registerColor(
    "inputValidation.infoForeground",
    {
      dark: null,
      light: null,
      hcDark: null,
      hcLight: hcLight3,
    },
    localize(
      "inputValidationInfoForeground",
      "Input validation foreground color for information severity."
    )
  );
  registerColor(
    "inputValidation.infoBorder",
    {
      dark: "#007acc",
      light: "#007acc",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("inputValidationInfoBorder", "Input validation border color for information severity.")
  );
  registerColor(
    "inputValidation.warningBackground",
    {
      dark: "#352A05",
      light: "#F6F5D2",
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize(
      "inputValidationWarningBackground",
      "Input validation background color for warning severity."
    )
  );
  registerColor(
    "inputValidation.warningForeground",
    {
      dark: null,
      light: null,
      hcDark: null,
      hcLight: hcLight3,
    },
    localize(
      "inputValidationWarningForeground",
      "Input validation foreground color for warning severity."
    )
  );
  registerColor(
    "inputValidation.warningBorder",
    {
      dark: "#B89500",
      light: "#B89500",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("inputValidationWarningBorder", "Input validation border color for warning severity.")
  );
  registerColor(
    "inputValidation.errorBackground",
    {
      dark: "#5A1D1D",
      light: "#F2DEDE",
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize(
      "inputValidationErrorBackground",
      "Input validation background color for error severity."
    )
  );
  registerColor(
    "inputValidation.errorForeground",
    {
      dark: null,
      light: null,
      hcDark: null,
      hcLight: hcLight3,
    },
    localize(
      "inputValidationErrorForeground",
      "Input validation foreground color for error severity."
    )
  );
  registerColor(
    "inputValidation.errorBorder",
    {
      dark: "#BE1100",
      light: "#BE1100",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("inputValidationErrorBorder", "Input validation border color for error severity.")
  );
  dropdownBackground = registerColor(
    "dropdown.background",
    {
      dark: "#3C3C3C",
      light: Color.white,
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize("dropdownBackground", "Dropdown background.")
  );
  registerColor(
    "dropdown.listBackground",
    {
      dark: null,
      light: null,
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize("dropdownListBackground", "Dropdown list background.")
  );
  dropdownForeground = registerColor(
    "dropdown.foreground",
    {
      dark: "#F0F0F0",
      light: hcLight3,
      hcDark: Color.white,
      hcLight: hcLight3,
    },
    localize("dropdownForeground", "Dropdown foreground.")
  );
  dropdownBorder = registerColor(
    "dropdown.border",
    {
      dark: dropdownBackground,
      light: "#CECECE",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("dropdownBorder", "Dropdown border.")
  );
  buttonForeground = registerColor(
    "button.foreground",
    Color.white,
    localize("buttonForeground", "Button foreground color.")
  );
  registerColor(
    "button.separator",
    transparent(buttonForeground, 0.4),
    localize("buttonSeparator", "Button separator color.")
  );
  hcDark7 = registerColor(
    "button.background",
    {
      dark: "#0E639C",
      light: "#007ACC",
      hcDark: Color.black,
      hcLight: "#0F4A85",
    },
    localize("buttonBackground", "Button background color.")
  );
  registerColor(
    "button.hoverBackground",
    {
      dark: lighten(hcDark7, 0.2),
      light: darken(hcDark7, 0.2),
      hcDark: hcDark7,
      hcLight: hcDark7,
    },
    localize("buttonHoverBackground", "Button background color when hovering.")
  );
  registerColor("button.border", hcLight, localize("buttonBorder", "Button border color."));
  registerColor(
    "button.secondaryForeground",
    {
      dark: Color.white,
      light: Color.white,
      hcDark: Color.white,
      hcLight: hcLight3,
    },
    localize("buttonSecondaryForeground", "Secondary button foreground color.")
  );
  buttonSecondaryBackground = registerColor(
    "button.secondaryBackground",
    {
      dark: "#3A3D41",
      light: "#5F6A79",
      hcDark: null,
      hcLight: Color.white,
    },
    localize("buttonSecondaryBackground", "Secondary button background color.")
  );
  registerColor(
    "button.secondaryHoverBackground",
    {
      dark: lighten(buttonSecondaryBackground, 0.2),
      light: darken(buttonSecondaryBackground, 0.2),
      hcDark: null,
      hcLight: null,
    },
    localize("buttonSecondaryHoverBackground", "Secondary button background color when hovering.")
  );
  radioActiveForeground = registerColor(
    "radio.activeForeground",
    inputActiveOptionForeground,
    localize("radioActiveForeground", "Foreground color of active radio option.")
  );
  registerColor(
    "radio.activeBackground",
    inputActiveOptionBackground,
    localize("radioBackground", "Background color of active radio option.")
  );
  registerColor(
    "radio.activeBorder",
    inputActiveOptionBorder,
    localize("radioActiveBorder", "Border color of the active radio option.")
  );
  registerColor(
    "radio.inactiveForeground",
    null,
    localize("radioInactiveForeground", "Foreground color of inactive radio option.")
  );
  registerColor(
    "radio.inactiveBackground",
    null,
    localize("radioInactiveBackground", "Background color of inactive radio option.")
  );
  registerColor(
    "radio.inactiveBorder",
    {
      light: transparent(radioActiveForeground, 0.2),
      dark: transparent(radioActiveForeground, 0.2),
      hcDark: transparent(radioActiveForeground, 0.4),
      hcLight: transparent(radioActiveForeground, 0.2),
    },
    localize("radioInactiveBorder", "Border color of the inactive radio option.")
  );
  registerColor(
    "radio.inactiveHoverBackground",
    inputActiveOptionHoverBackground,
    localize(
      "radioHoverBackground",
      "Background color of inactive active radio option when hovering."
    )
  );
  color2 = registerColor(
    "checkbox.background",
    dropdownBackground,
    localize("checkbox.background", "Background color of checkbox widget.")
  );
  registerColor(
    "checkbox.selectBackground",
    hcDark4,
    localize(
      "checkbox.select.background",
      "Background color of checkbox widget when the element it's in is selected."
    )
  );
  color3 = registerColor(
    "checkbox.foreground",
    dropdownForeground,
    localize("checkbox.foreground", "Foreground color of checkbox widget.")
  );
  registerColor(
    "checkbox.border",
    dropdownBorder,
    localize("checkbox.border", "Border color of checkbox widget.")
  );
  registerColor(
    "checkbox.selectBorder",
    iconForeground,
    localize(
      "checkbox.select.border",
      "Border color of checkbox widget when the element it's in is selected."
    )
  );
  registerColor(
    "checkbox.disabled.background",
    {
      op: 7,
      color: color2,
      with: color3,
      ratio: 0.33,
    },
    localize("checkbox.disabled.background", "Background of a disabled checkbox.")
  );
  registerColor(
    "checkbox.disabled.foreground",
    {
      op: 7,
      color: color3,
      with: color2,
      ratio: 0.33,
    },
    localize("checkbox.disabled.foreground", "Foreground of a disabled checkbox.")
  );
  registerColor(
    "keybindingLabel.background",
    {
      dark: new Color(new RGBA(128, 128, 128, 0.17)),
      light: new Color(new RGBA(221, 221, 221, 0.4)),
      hcDark: Color.transparent,
      hcLight: Color.transparent,
    },
    localize(
      "keybindingLabelBackground",
      "Keybinding label background color. The keybinding label is used to represent a keyboard shortcut."
    )
  );
  registerColor(
    "keybindingLabel.foreground",
    {
      dark: Color.fromHex("#CCCCCC"),
      light: Color.fromHex("#555555"),
      hcDark: Color.white,
      hcLight: hcLight3,
    },
    localize(
      "keybindingLabelForeground",
      "Keybinding label foreground color. The keybinding label is used to represent a keyboard shortcut."
    )
  );
  registerColor(
    "keybindingLabel.border",
    {
      dark: new Color(new RGBA(51, 51, 51, 0.6)),
      light: new Color(new RGBA(204, 204, 204, 0.4)),
      hcDark: new Color(new RGBA(111, 195, 223)),
      hcLight: hcLight,
    },
    localize(
      "keybindingLabelBorder",
      "Keybinding label border color. The keybinding label is used to represent a keyboard shortcut."
    )
  );
  registerColor(
    "keybindingLabel.bottomBorder",
    {
      dark: new Color(new RGBA(68, 68, 68, 0.6)),
      light: new Color(new RGBA(187, 187, 187, 0.4)),
      hcDark: new Color(new RGBA(111, 195, 223)),
      hcLight: hcLight3,
    },
    localize(
      "keybindingLabelBottomBorder",
      "Keybinding label border bottom color. The keybinding label is used to represent a keyboard shortcut."
    )
  );
  registerColor(
    "list.focusBackground",
    null,
    localize(
      "listFocusBackground",
      "List/Tree background color for the focused item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.focusForeground",
    null,
    localize(
      "listFocusForeground",
      "List/Tree foreground color for the focused item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.focusOutline",
    {
      dark: hcDark2,
      light: hcDark2,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize(
      "listFocusOutline",
      "List/Tree outline color for the focused item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.focusAndSelectionOutline",
    null,
    localize(
      "listFocusAndSelectionOutline",
      "List/Tree outline color for the focused item when the list/tree is active and selected. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  dark7 = registerColor(
    "list.activeSelectionBackground",
    {
      dark: "#04395E",
      light: "#0060C0",
      hcDark: null,
      hcLight: Color.fromHex("#0F4A85").transparent(0.1),
    },
    localize(
      "listActiveSelectionBackground",
      "List/Tree background color for the selected item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  listActiveSelectionForeground = registerColor(
    "list.activeSelectionForeground",
    {
      dark: Color.white,
      light: Color.white,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "listActiveSelectionForeground",
      "List/Tree foreground color for the selected item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  listActiveSelectionIconForeground = registerColor(
    "list.activeSelectionIconForeground",
    null,
    localize(
      "listActiveSelectionIconForeground",
      "List/Tree icon foreground color for the selected item when the list/tree is active. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.inactiveSelectionBackground",
    {
      dark: "#37373D",
      light: "#E4E6F1",
      hcDark: null,
      hcLight: Color.fromHex("#0F4A85").transparent(0.1),
    },
    localize(
      "listInactiveSelectionBackground",
      "List/Tree background color for the selected item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.inactiveSelectionForeground",
    null,
    localize(
      "listInactiveSelectionForeground",
      "List/Tree foreground color for the selected item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.inactiveSelectionIconForeground",
    null,
    localize(
      "listInactiveSelectionIconForeground",
      "List/Tree icon foreground color for the selected item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.inactiveFocusBackground",
    null,
    localize(
      "listInactiveFocusBackground",
      "List/Tree background color for the focused item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.inactiveFocusOutline",
    null,
    localize(
      "listInactiveFocusOutline",
      "List/Tree outline color for the focused item when the list/tree is inactive. An active list/tree has keyboard focus, an inactive does not."
    )
  );
  registerColor(
    "list.hoverBackground",
    {
      dark: "#2A2D2E",
      light: "#F0F0F0",
      hcDark: Color.white.transparent(0.1),
      hcLight: Color.fromHex("#0F4A85").transparent(0.1),
    },
    localize(
      "listHoverBackground",
      "List/Tree background when hovering over items using the mouse."
    )
  );
  registerColor(
    "list.hoverForeground",
    null,
    localize(
      "listHoverForeground",
      "List/Tree foreground when hovering over items using the mouse."
    )
  );
  registerColor(
    "list.dropBackground",
    {
      dark: "#062F4A",
      light: "#D6EBFF",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "listDropBackground",
      "List/Tree drag and drop background when moving items over other items when using the mouse."
    )
  );
  registerColor(
    "list.dropBetweenBackground",
    {
      dark: iconForeground,
      light: iconForeground,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "listDropBetweenBackground",
      "List/Tree drag and drop border color when moving items between items when using the mouse."
    )
  );
  then = registerColor(
    "list.highlightForeground",
    {
      dark: "#2AAAFF",
      light: "#0066BF",
      hcDark: hcDark2,
      hcLight: hcDark2,
    },
    localize(
      "highlight",
      "List/Tree foreground color of the match highlights when searching inside the list/tree."
    )
  );
  registerColor(
    "list.focusHighlightForeground",
    {
      dark: then,
      light: {
        op: 6,
        if: dark7,
        then: then,
        else: "#BBE7FF",
      },
      hcDark: then,
      hcLight: then,
    },
    localize(
      "listFocusHighlightForeground",
      "List/Tree foreground color of the match highlights on actively focused items when searching inside the list/tree."
    )
  );
  registerColor(
    "list.invalidItemForeground",
    {
      dark: "#B89500",
      light: "#B89500",
      hcDark: "#B89500",
      hcLight: "#B5200D",
    },
    localize(
      "invalidItemForeground",
      "List/Tree foreground color for invalid items, for example an unresolved root in explorer."
    )
  );
  registerColor(
    "list.errorForeground",
    {
      dark: "#F88070",
      light: "#B01011",
      hcDark: null,
      hcLight: null,
    },
    localize("listErrorForeground", "Foreground color of list items containing errors.")
  );
  registerColor(
    "list.warningForeground",
    {
      dark: "#CCA700",
      light: "#855F00",
      hcDark: null,
      hcLight: null,
    },
    localize("listWarningForeground", "Foreground color of list items containing warnings.")
  );
  registerColor(
    "listFilterWidget.background",
    {
      light: darken(hcDark4, 0),
      dark: lighten(hcDark4, 0),
      hcDark: hcDark4,
      hcLight: hcDark4,
    },
    localize(
      "listFilterWidgetBackground",
      "Background color of the type filter widget in lists and trees."
    )
  );
  registerColor(
    "listFilterWidget.outline",
    {
      dark: Color.transparent,
      light: Color.transparent,
      hcDark: "#f38518",
      hcLight: "#007ACC",
    },
    localize(
      "listFilterWidgetOutline",
      "Outline color of the type filter widget in lists and trees."
    )
  );
  registerColor(
    "listFilterWidget.noMatchesOutline",
    {
      dark: "#BE1100",
      light: "#BE1100",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "listFilterWidgetNoMatchesOutline",
      "Outline color of the type filter widget in lists and trees, when there are no matches."
    )
  );
  registerColor(
    "listFilterWidget.shadow",
    widgetShadow,
    localize("listFilterWidgetShadow", "Shadow color of the type filter widget in lists and trees.")
  );
  registerColor(
    "list.filterMatchBackground",
    {
      dark: light,
      light: light,
      hcDark: null,
      hcLight: null,
    },
    localize("listFilterMatchHighlight", "Background color of the filtered match.")
  );
  registerColor(
    "list.filterMatchBorder",
    {
      dark: editorFindMatchHighlightBorder,
      light: editorFindMatchHighlightBorder,
      hcDark: hcLight,
      hcLight: hcDark,
    },
    localize("listFilterMatchHighlightBorder", "Border color of the filtered match.")
  );
  registerColor(
    "list.deemphasizedForeground",
    {
      dark: "#8C8C8C",
      light: "#8E8E90",
      hcDark: "#A7A8A9",
      hcLight: "#666666",
    },
    localize(
      "listDeemphasizedForeground",
      "List/Tree foreground color for items that are deemphasized."
    )
  );
  dark8 = registerColor(
    "tree.indentGuidesStroke",
    {
      dark: "#585858",
      light: "#a9a9a9",
      hcDark: "#a9a9a9",
      hcLight: "#a5a5a5",
    },
    localize("treeIndentGuidesStroke", "Tree stroke color for the indentation guides.")
  );
  registerColor(
    "tree.inactiveIndentGuidesStroke",
    transparent(dark8, 0.4),
    localize(
      "treeInactiveIndentGuidesStroke",
      "Tree stroke color for the indentation guides that are not active."
    )
  );
  registerColor(
    "tree.tableColumnsBorder",
    {
      dark: "#CCCCCC20",
      light: "#61616120",
      hcDark: null,
      hcLight: null,
    },
    localize("tableColumnsBorder", "Table border color between columns.")
  );
  registerColor(
    "tree.tableOddRowsBackground",
    {
      dark: transparent(hcLight3, 0.04),
      light: transparent(hcLight3, 0.04),
      hcDark: null,
      hcLight: null,
    },
    localize("tableOddRowsBackgroundColor", "Background color for odd table rows.")
  );
  registerColor(
    "editorActionList.background",
    hcDark4,
    localize("editorActionListBackground", "Action List background color.")
  );
  registerColor(
    "editorActionList.foreground",
    editorWidgetForeground,
    localize("editorActionListForeground", "Action List foreground color.")
  );
  registerColor(
    "editorActionList.focusForeground",
    listActiveSelectionForeground,
    localize(
      "editorActionListFocusForeground",
      "Action List foreground color for the focused item."
    )
  );
  registerColor(
    "editorActionList.focusBackground",
    dark7,
    localize(
      "editorActionListFocusBackground",
      "Action List background color for the focused item."
    )
  );
  registerColor(
    "menu.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("menuBorder", "Border color of menus.")
  );
  registerColor(
    "menu.foreground",
    dropdownForeground,
    localize("menuForeground", "Foreground color of menu items.")
  );
  registerColor(
    "menu.background",
    dropdownBackground,
    localize("menuBackground", "Background color of menu items.")
  );
  registerColor(
    "menu.selectionForeground",
    listActiveSelectionForeground,
    localize("menuSelectionForeground", "Foreground color of the selected menu item in menus.")
  );
  registerColor(
    "menu.selectionBackground",
    dark7,
    localize("menuSelectionBackground", "Background color of the selected menu item in menus.")
  );
  registerColor(
    "menu.selectionBorder",
    {
      dark: null,
      light: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("menuSelectionBorder", "Border color of the selected menu item in menus.")
  );
  registerColor(
    "menu.separatorBackground",
    {
      dark: "#606060",
      light: "#D4D4D4",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("menuSeparatorBackground", "Color of a separator menu item in menus.")
  );
  registerColor(
    "quickInput.background",
    hcDark4,
    localize(
      "pickerBackground",
      "Quick picker background color. The quick picker widget is the container for pickers like the command palette."
    )
  );
  registerColor(
    "quickInput.foreground",
    editorWidgetForeground,
    localize(
      "pickerForeground",
      "Quick picker foreground color. The quick picker widget is the container for pickers like the command palette."
    )
  );
  registerColor(
    "quickInputTitle.background",
    {
      dark: new Color(new RGBA(255, 255, 255, 0.105)),
      light: new Color(new RGBA(0, 0, 0, 0.06)),
      hcDark: "#000000",
      hcLight: Color.white,
    },
    localize(
      "pickerTitleBackground",
      "Quick picker title background color. The quick picker widget is the container for pickers like the command palette."
    )
  );
  registerColor(
    "pickerGroup.foreground",
    {
      dark: "#3794FF",
      light: "#0066BF",
      hcDark: Color.white,
      hcLight: "#0F4A85",
    },
    localize("pickerGroupForeground", "Quick picker color for grouping labels.")
  );
  registerColor(
    "pickerGroup.border",
    {
      dark: "#3F3F46",
      light: "#CCCEDB",
      hcDark: Color.white,
      hcLight: "#0F4A85",
    },
    localize("pickerGroupBorder", "Quick picker color for grouping borders.")
  );
  quickInputListFocusBackgroundDeprecated = registerColor(
    "quickInput.list.focusBackground",
    null,
    "",
    undefined,
    localize(
      "quickInput.list.focusBackground deprecation",
      "Please use quickInputList.focusBackground instead"
    )
  );
  registerColor(
    "quickInputList.focusForeground",
    listActiveSelectionForeground,
    localize(
      "quickInput.listFocusForeground",
      "Quick picker foreground color for the focused item."
    )
  );
  registerColor(
    "quickInputList.focusIconForeground",
    listActiveSelectionIconForeground,
    localize(
      "quickInput.listFocusIconForeground",
      "Quick picker icon foreground color for the focused item."
    )
  );
  registerColor(
    "quickInputList.focusBackground",
    {
      dark: {
        op: 4,
        values: [quickInputListFocusBackgroundDeprecated, dark7],
      },
      light: {
        op: 4,
        values: [quickInputListFocusBackgroundDeprecated, dark7],
      },
      hcDark: null,
      hcLight: null,
    },
    localize(
      "quickInput.listFocusBackground",
      "Quick picker background color for the focused item."
    )
  );
  registerColor(
    "search.resultsInfoForeground",
    {
      light: hcLight3,
      dark: transparent(hcLight3, 0.65),
      hcDark: hcLight3,
      hcLight: hcLight3,
    },
    localize(
      "search.resultsInfoForeground",
      "Color of the text in the search viewlet's completion message."
    )
  );
  registerColor(
    "searchEditor.findMatchBackground",
    {
      light: transparent(light, 0.66),
      dark: transparent(light, 0.66),
      hcDark: light,
      hcLight: light,
    },
    localize("searchEditor.queryMatch", "Color of the Search Editor query matches.")
  );
  registerColor(
    "searchEditor.findMatchBorder",
    {
      light: transparent(editorFindMatchHighlightBorder, 0.66),
      dark: transparent(editorFindMatchHighlightBorder, 0.66),
      hcDark: editorFindMatchHighlightBorder,
      hcLight: editorFindMatchHighlightBorder,
    },
    localize(
      "searchEditor.editorFindMatchBorder",
      "Border color of the Search Editor query matches."
    )
  );
  tabActiveBackground = registerColor(
    "tab.activeBackground",
    background2,
    localize(
      "tabActiveBackground",
      "Active tab background color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveBackground",
    tabActiveBackground,
    localize(
      "tabUnfocusedActiveBackground",
      "Active tab background color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabInactiveBackground = registerColor(
    "tab.inactiveBackground",
    {
      dark: "#2D2D2D",
      light: "#ECECEC",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabInactiveBackground",
      "Inactive tab background color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedInactiveBackground",
    tabInactiveBackground,
    localize(
      "tabUnfocusedInactiveBackground",
      "Inactive tab background color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_ACTIVE_FOREGROUND = registerColor(
    "tab.activeForeground",
    {
      dark: Color.white,
      light: "#333333",
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabActiveForeground",
      "Active tab foreground color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabInactiveForeground = registerColor(
    "tab.inactiveForeground",
    {
      dark: transparent(TAB_ACTIVE_FOREGROUND, 0.5),
      light: transparent(TAB_ACTIVE_FOREGROUND, 0.7),
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabInactiveForeground",
      "Inactive tab foreground color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveForeground",
    {
      dark: transparent(TAB_ACTIVE_FOREGROUND, 0.5),
      light: transparent(TAB_ACTIVE_FOREGROUND, 0.7),
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabUnfocusedActiveForeground",
      "Active tab foreground color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedInactiveForeground",
    {
      dark: transparent(tabInactiveForeground, 0.5),
      light: transparent(tabInactiveForeground, 0.5),
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabUnfocusedInactiveForeground",
      "Inactive tab foreground color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabHoverBackground = registerColor(
    "tab.hoverBackground",
    null,
    localize(
      "tabHoverBackground",
      "Tab background color when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedHoverBackground",
    {
      dark: transparent(tabHoverBackground, 0.5),
      light: transparent(tabHoverBackground, 0.7),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabUnfocusedHoverBackground",
      "Tab background color in an unfocused group when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabHoverForeground = registerColor(
    "tab.hoverForeground",
    null,
    localize(
      "tabHoverForeground",
      "Tab foreground color when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedHoverForeground",
    {
      dark: transparent(tabHoverForeground, 0.5),
      light: transparent(tabHoverForeground, 0.5),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabUnfocusedHoverForeground",
      "Tab foreground color in an unfocused group when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.border",
    {
      dark: "#252526",
      light: "#F3F3F3",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "tabBorder",
      "Border to separate tabs from each other. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.lastPinnedBorder",
    {
      dark: dark8,
      light: dark8,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "lastPinnedTabBorder",
      "Border to separate pinned tabs from other tabs. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabActiveBorder = registerColor(
    "tab.activeBorder",
    null,
    localize(
      "tabActiveBorder",
      "Border on the bottom of an active tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveBorder",
    {
      dark: transparent(tabActiveBorder, 0.5),
      light: transparent(tabActiveBorder, 0.7),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabActiveUnfocusedBorder",
      "Border on the bottom of an active tab in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabActiveBorderTop = registerColor(
    "tab.activeBorderTop",
    {
      dark: null,
      light: null,
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "tabActiveBorderTop",
      "Border to the top of an active tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveBorderTop",
    {
      dark: transparent(tabActiveBorderTop, 0.5),
      light: transparent(tabActiveBorderTop, 0.7),
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "tabActiveUnfocusedBorderTop",
      "Border to the top of an active tab in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.selectedBorderTop",
    tabActiveBorderTop,
    localize(
      "tabSelectedBorderTop",
      "Border to the top of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.selectedBackground",
    tabActiveBackground,
    localize(
      "tabSelectedBackground",
      "Background of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.selectedForeground",
    TAB_ACTIVE_FOREGROUND,
    localize(
      "tabSelectedForeground",
      "Foreground of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabHoverBorder = registerColor(
    "tab.hoverBorder",
    null,
    localize(
      "tabHoverBorder",
      "Border to highlight tabs when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedHoverBorder",
    {
      dark: transparent(tabHoverBorder, 0.5),
      light: transparent(tabHoverBorder, 0.7),
      hcDark: null,
      hcLight: hcLight,
    },
    localize(
      "tabUnfocusedHoverBorder",
      "Border to highlight tabs in an unfocused group when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.dragAndDropBorder",
    {
      dark: TAB_ACTIVE_FOREGROUND,
      light: TAB_ACTIVE_FOREGROUND,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize(
      "tabDragAndDropBorder",
      "Border between tabs to indicate that a tab can be inserted between two tabs. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabActiveModifiedBorder = registerColor(
    "tab.activeModifiedBorder",
    {
      dark: "#3399CC",
      light: "#33AAEE",
      hcDark: null,
      hcLight: hcLight,
    },
    localize(
      "tabActiveModifiedBorder",
      "Border on the top of modified active tabs in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  tabInactiveModifiedBorder = registerColor(
    "tab.inactiveModifiedBorder",
    {
      dark: transparent(tabActiveModifiedBorder, 0.5),
      light: transparent(tabActiveModifiedBorder, 0.5),
      hcDark: Color.white,
      hcLight: hcLight,
    },
    localize(
      "tabInactiveModifiedBorder",
      "Border on the top of modified inactive tabs in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveModifiedBorder",
    {
      dark: transparent(tabActiveModifiedBorder, 0.5),
      light: transparent(tabActiveModifiedBorder, 0.7),
      hcDark: Color.white,
      hcLight: hcLight,
    },
    localize(
      "unfocusedActiveModifiedBorder",
      "Border on the top of modified active tabs in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedInactiveModifiedBorder",
    {
      dark: transparent(tabInactiveModifiedBorder, 0.5),
      light: transparent(tabInactiveModifiedBorder, 0.5),
      hcDark: Color.white,
      hcLight: hcLight,
    },
    localize(
      "unfocusedINactiveModifiedBorder",
      "Border on the top of modified inactive tabs in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "editorPane.background",
    background2,
    localize(
      "editorPaneBackground",
      "Background color of the editor pane visible on the left and right side of the centered editor layout."
    )
  );
  registerColor(
    "editorGroup.emptyBackground",
    null,
    localize(
      "editorGroupEmptyBackground",
      "Background color of an empty editor group. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroup.focusedEmptyBorder",
    {
      dark: null,
      light: null,
      hcDark: hcDark2,
      hcLight: hcDark2,
    },
    localize(
      "editorGroupFocusedEmptyBorder",
      "Border color of an empty editor group that is focused. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroupHeader.tabsBackground",
    {
      dark: "#252526",
      light: "#F3F3F3",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabsContainerBackground",
      "Background color of the editor group title header when tabs are enabled. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroupHeader.tabsBorder",
    null,
    localize(
      "tabsContainerBorder",
      "Border color of the editor group title header when tabs are enabled. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroupHeader.noTabsBackground",
    background2,
    localize(
      "editorGroupHeaderBackground",
      'Background color of the editor group title header when (`"workbench.editor.showTabs": "single"`). Editor groups are the containers of editors.'
    )
  );
  registerColor(
    "editorGroupHeader.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "editorTitleContainerBorder",
      "Border color of the editor group title header. Editor groups are the containers of editors."
    )
  );
  editorGroupBorder = registerColor(
    "editorGroup.border",
    {
      dark: "#444444",
      light: "#E7E7E7",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "editorGroupBorder",
      "Color to separate multiple editor groups from each other. Editor groups are the containers of editors."
    )
  );
  editorGroupDropBackground = registerColor(
    "editorGroup.dropBackground",
    {
      dark: Color.fromHex("#53595D").transparent(0.5),
      light: Color.fromHex("#2677CB").transparent(0.18),
      hcDark: null,
      hcLight: Color.fromHex("#0F4A85").transparent(0.5),
    },
    localize(
      "editorDragAndDropBackground",
      "Background color when dragging editors around. The color should have transparency so that the editor contents can still shine through."
    )
  );
  registerColor(
    "editorGroup.dropIntoPromptForeground",
    editorWidgetForeground,
    localize(
      "editorDropIntoPromptForeground",
      "Foreground color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor."
    )
  );
  registerColor(
    "editorGroup.dropIntoPromptBackground",
    hcDark4,
    localize(
      "editorDropIntoPromptBackground",
      "Background color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor."
    )
  );
  registerColor(
    "editorGroup.dropIntoPromptBorder",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "editorDropIntoPromptBorder",
      "Border color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor."
    )
  );
  registerColor(
    "sideBySideEditor.horizontalBorder",
    editorGroupBorder,
    localize(
      "sideBySideEditor.horizontalBorder",
      "Color to separate two editors from each other when shown side by side in an editor group from top to bottom."
    )
  );
  registerColor(
    "sideBySideEditor.verticalBorder",
    editorGroupBorder,
    localize(
      "sideBySideEditor.verticalBorder",
      "Color to separate two editors from each other when shown side by side in an editor group from left to right."
    )
  );
  outputViewBackground = registerColor(
    "outputView.background",
    null,
    localize("outputViewBackground", "Output view background color.")
  );
  registerColor(
    "outputViewStickyScroll.background",
    outputViewBackground,
    localize("outputViewStickyScrollBackground", "Output view sticky scroll background color.")
  );
  registerColor(
    "banner.background",
    {
      dark: dark7,
      light: darken(dark7, 0.3),
      hcDark: dark7,
      hcLight: dark7,
    },
    localize(
      "banner.background",
      "Banner background color. The banner is shown under the title bar of the window."
    )
  );
  registerColor(
    "banner.foreground",
    listActiveSelectionForeground,
    localize(
      "banner.foreground",
      "Banner foreground color. The banner is shown under the title bar of the window."
    )
  );
  registerColor(
    "banner.iconForeground",
    dark4,
    localize(
      "banner.iconForeground",
      "Banner icon color. The banner is shown under the title bar of the window."
    )
  );
  dark9 = registerColor(
    "statusBar.foreground",
    {
      dark: "#FFFFFF",
      light: "#FFFFFF",
      hcDark: "#FFFFFF",
      hcLight: hcLight2,
    },
    localize(
      "statusBarForeground",
      "Status bar foreground color when a workspace or folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.noFolderForeground",
    dark9,
    localize(
      "statusBarNoFolderForeground",
      "Status bar foreground color when no folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.background",
    {
      dark: "#007ACC",
      light: "#007ACC",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "statusBarBackground",
      "Status bar background color when a workspace or folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.noFolderBackground",
    {
      dark: "#68217A",
      light: "#68217A",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "statusBarNoFolderBackground",
      "Status bar background color when no folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  STATUS_BAR_BORDER = registerColor(
    "statusBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "statusBarBorder",
      "Status bar border color separating to the sidebar and editor. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.focusBorder",
    {
      dark: dark9,
      light: dark9,
      hcDark: null,
      hcLight: dark9,
    },
    localize(
      "statusBarFocusBorder",
      "Status bar border color when focused on keyboard navigation. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.noFolderBorder",
    STATUS_BAR_BORDER,
    localize(
      "statusBarNoFolderBorder",
      "Status bar border color separating to the sidebar and editor when no folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.activeBackground",
    {
      dark: Color.white.transparent(0.18),
      light: Color.white.transparent(0.18),
      hcDark: Color.white.transparent(0.18),
      hcLight: Color.black.transparent(0.18),
    },
    localize(
      "statusBarItemActiveBackground",
      "Status bar item background color when clicking. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.focusBorder",
    {
      dark: dark9,
      light: dark9,
      hcDark: null,
      hcLight: hcDark,
    },
    localize(
      "statusBarItemFocusBorder",
      "Status bar item border color when focused on keyboard navigation. The status bar is shown in the bottom of the window."
    )
  );
  STATUS_BAR_ITEM_HOVER_BG = registerColor(
    "statusBarItem.hoverBackground",
    {
      dark: Color.white.transparent(0.12),
      light: Color.white.transparent(0.12),
      hcDark: Color.white.transparent(0.12),
      hcLight: Color.black.transparent(0.12),
    },
    localize(
      "statusBarItemHoverBackground",
      "Status bar item background color when hovering. The status bar is shown in the bottom of the window."
    )
  );
  STATUS_BAR_ITEM_HOVER_FOREGROUND = registerColor(
    "statusBarItem.hoverForeground",
    dark9,
    localize(
      "statusBarItemHoverForeground",
      "Status bar item foreground color when hovering. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.compactHoverBackground",
    {
      dark: Color.white.transparent(0.2),
      light: Color.white.transparent(0.2),
      hcDark: Color.white.transparent(0.2),
      hcLight: Color.black.transparent(0.2),
    },
    localize(
      "statusBarItemCompactHoverBackground",
      "Status bar item background color when hovering an item that contains two hovers. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentForeground",
    dark9,
    localize(
      "statusBarProminentItemForeground",
      "Status bar prominent items foreground color. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentBackground",
    Color.black.transparent(0.5),
    localize(
      "statusBarProminentItemBackground",
      "Status bar prominent items background color. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND,
    localize(
      "statusBarProminentItemHoverForeground",
      "Status bar prominent items foreground color when hovering. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentHoverBackground",
    STATUS_BAR_ITEM_HOVER_BG,
    localize(
      "statusBarProminentItemHoverBackground",
      "Status bar prominent items background color when hovering. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorBackground",
    {
      dark: darken(errorForeground, 0.4),
      light: darken(errorForeground, 0.4),
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "statusBarErrorItemBackground",
      "Status bar error items background color. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorForeground",
    Color.white,
    localize(
      "statusBarErrorItemForeground",
      "Status bar error items foreground color. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND,
    localize(
      "statusBarErrorItemHoverForeground",
      "Status bar error items foreground color when hovering. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorHoverBackground",
    STATUS_BAR_ITEM_HOVER_BG,
    localize(
      "statusBarErrorItemHoverBackground",
      "Status bar error items background color when hovering. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningBackground",
    {
      dark: darken(dark3, 0.4),
      light: darken(dark3, 0.4),
      hcDark: null,
      hcLight: "#895503",
    },
    localize(
      "statusBarWarningItemBackground",
      "Status bar warning items background color. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningForeground",
    Color.white,
    localize(
      "statusBarWarningItemForeground",
      "Status bar warning items foreground color. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND,
    localize(
      "statusBarWarningItemHoverForeground",
      "Status bar warning items foreground color when hovering. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningHoverBackground",
    STATUS_BAR_ITEM_HOVER_BG,
    localize(
      "statusBarWarningItemHoverBackground",
      "Status bar warning items background color when hovering. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "activityBar.background",
    {
      dark: "#333333",
      light: "#2C2C2C",
      hcDark: "#000000",
      hcLight: "#FFFFFF",
    },
    localize(
      "activityBarBackground",
      "Activity bar background color. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  dark2 = registerColor(
    "activityBar.foreground",
    {
      dark: Color.white,
      light: Color.white,
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarForeground",
      "Activity bar item foreground color when it is active. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.inactiveForeground",
    {
      dark: transparent(dark2, 0.4),
      light: transparent(dark2, 0.4),
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarInActiveForeground",
      "Activity bar item foreground color when it is inactive. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "activityBarBorder",
      "Activity bar border color separating to the side bar. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.activeBorder",
    {
      dark: dark2,
      light: dark2,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "activityBarActiveBorder",
      "Activity bar border color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.activeFocusBorder",
    {
      dark: null,
      light: null,
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "activityBarActiveFocusBorder",
      "Activity bar focus border color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.activeBackground",
    null,
    localize(
      "activityBarActiveBackground",
      "Activity bar background color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.dropBorder",
    {
      dark: dark2,
      light: dark2,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "activityBarDragAndDropBorder",
      "Drag and drop feedback color for the activity bar items. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  ACTIVITY_BAR_BADGE_BACKGROUND_2 = registerColor(
    "activityBarBadge.background",
    {
      dark: "#007ACC",
      light: "#007ACC",
      hcDark: "#000000",
      hcLight: "#0F4A85",
    },
    localize(
      "activityBarBadgeBackground",
      "Activity notification badge background color. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  ACTIVITY_BAR_BADGE_FOREGROUND_2 = registerColor(
    "activityBarBadge.foreground",
    Color.white,
    localize(
      "activityBarBadgeForeground",
      "Activity notification badge foreground color. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  ACTIVITY_BAR_TOP_FOREGROUND = registerColor(
    "activityBarTop.foreground",
    {
      dark: "#E7E7E7",
      light: "#424242",
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarTop",
      "Active foreground color of the item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.activeBorder",
    {
      dark: ACTIVITY_BAR_TOP_FOREGROUND,
      light: ACTIVITY_BAR_TOP_FOREGROUND,
      hcDark: hcLight,
      hcLight: "#B5200D",
    },
    localize(
      "activityBarTopActiveFocusBorder",
      "Focus border color for the active item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.activeBackground",
    null,
    localize(
      "activityBarTopActiveBackground",
      "Background color for the active item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.inactiveForeground",
    {
      dark: transparent(ACTIVITY_BAR_TOP_FOREGROUND, 0.6),
      light: transparent(ACTIVITY_BAR_TOP_FOREGROUND, 0.75),
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarTopInActiveForeground",
      "Inactive foreground color of the item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.dropBorder",
    ACTIVITY_BAR_TOP_FOREGROUND,
    localize(
      "activityBarTopDragAndDropBorder",
      "Drag and drop feedback color for the items in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.background",
    null,
    localize(
      "activityBarTopBackground",
      "Background color of the activity bar when set to top / bottom."
    )
  );
  PANEL_BACKGROUND = registerColor(
    "panel.background",
    background2,
    localize(
      "panelBackground",
      "Panel background color. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  PANEL_BORDER = registerColor(
    "panel.border",
    {
      dark: Color.fromHex("#808080").transparent(0.35),
      light: Color.fromHex("#808080").transparent(0.35),
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "panelBorder",
      "Panel border color to separate the panel from the editor. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitle.border",
    {
      dark: null,
      light: null,
      hcDark: PANEL_BORDER,
      hcLight: PANEL_BORDER,
    },
    localize(
      "panelTitleBorder",
      "Panel title border color on the bottom, separating the title from the views. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  PANEL_ACTIVE_TITLE_FOREGROUND = registerColor(
    "panelTitle.activeForeground",
    {
      dark: "#E7E7E7",
      light: "#424242",
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "panelActiveTitleForeground",
      "Title color for the active panel. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitle.inactiveForeground",
    {
      dark: transparent(PANEL_ACTIVE_TITLE_FOREGROUND, 0.6),
      light: transparent(PANEL_ACTIVE_TITLE_FOREGROUND, 0.75),
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "panelInactiveTitleForeground",
      "Title color for the inactive panel. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitle.activeBorder",
    {
      dark: PANEL_ACTIVE_TITLE_FOREGROUND,
      light: PANEL_ACTIVE_TITLE_FOREGROUND,
      hcDark: hcLight,
      hcLight: "#B5200D",
    },
    localize(
      "panelActiveTitleBorder",
      "Border color for the active panel title. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitleBadge.background",
    ACTIVITY_BAR_BADGE_BACKGROUND_2,
    localize(
      "panelTitleBadgeBackground",
      "Panel title badge background color. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitleBadge.foreground",
    ACTIVITY_BAR_BADGE_FOREGROUND_2,
    localize(
      "panelTitleBadgeForeground",
      "Panel title badge foreground color. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelInput.border",
    {
      dark: dark6,
      light: Color.fromHex("#ddd"),
      hcDark: dark6,
      hcLight: dark6,
    },
    localize("panelInputBorder", "Input box border for inputs in the panel.")
  );
  registerColor(
    "panel.dropBorder",
    PANEL_ACTIVE_TITLE_FOREGROUND,
    localize(
      "panelDragAndDropBorder",
      "Drag and drop feedback color for the panel titles. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelSection.dropBackground",
    editorGroupDropBackground,
    localize(
      "panelSectionDragAndDropBackground",
      "Drag and drop feedback color for the panel sections. The color should have transparency so that the panel sections can still shine through. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSectionHeader.background",
    {
      dark: Color.fromHex("#808080").transparent(0.2),
      light: Color.fromHex("#808080").transparent(0.2),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "panelSectionHeaderBackground",
      "Panel section header background color. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSectionHeader.foreground",
    null,
    localize(
      "panelSectionHeaderForeground",
      "Panel section header foreground color. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSectionHeader.border",
    hcLight,
    localize(
      "panelSectionHeaderBorder",
      "Panel section header border color used when multiple views are stacked vertically in the panel. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSection.border",
    PANEL_BORDER,
    localize(
      "panelSectionBorder",
      "Panel section border color used when multiple views are stacked horizontally in the panel. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelStickyScroll.background",
    PANEL_BACKGROUND,
    localize("panelStickyScrollBackground", "Background color of sticky scroll in the panel.")
  );
  registerColor(
    "panelStickyScroll.border",
    null,
    localize("panelStickyScrollBorder", "Border color of sticky scroll in the panel.")
  );
  registerColor(
    "panelStickyScroll.shadow",
    scrollbarShadow,
    localize("panelStickyScrollShadow", "Shadow color of sticky scroll in the panel.")
  );
  registerColor(
    "profileBadge.background",
    {
      dark: "#4D4D4D",
      light: "#C4C4C4",
      hcDark: Color.white,
      hcLight: Color.black,
    },
    localize(
      "profileBadgeBackground",
      "Profile badge background color. The profile badge shows on top of the settings gear icon in the activity bar."
    )
  );
  registerColor(
    "profileBadge.foreground",
    {
      dark: Color.white,
      light: "#333333",
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize(
      "profileBadgeForeground",
      "Profile badge foreground color. The profile badge shows on top of the settings gear icon in the activity bar."
    )
  );
  registerColor(
    "statusBarItem.remoteBackground",
    ACTIVITY_BAR_BADGE_BACKGROUND_2,
    localize(
      "statusBarItemRemoteBackground",
      "Background color for the remote indicator on the status bar."
    )
  );
  STATUS_BAR_HOST_NAME_FOREGROUND = registerColor(
    "statusBarItem.remoteForeground",
    ACTIVITY_BAR_BADGE_FOREGROUND_2,
    localize(
      "statusBarItemRemoteForeground",
      "Foreground color for the remote indicator on the status bar."
    )
  );
  registerColor(
    "statusBarItem.remoteHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND,
    localize(
      "statusBarRemoteItemHoverForeground",
      "Foreground color for the remote indicator on the status bar when hovering."
    )
  );
  registerColor(
    "statusBarItem.remoteHoverBackground",
    {
      dark: STATUS_BAR_ITEM_HOVER_BG,
      light: STATUS_BAR_ITEM_HOVER_BG,
      hcDark: STATUS_BAR_ITEM_HOVER_BG,
      hcLight: null,
    },
    localize(
      "statusBarRemoteItemHoverBackground",
      "Background color for the remote indicator on the status bar when hovering."
    )
  );
  registerColor(
    "statusBarItem.offlineBackground",
    "#6c1717",
    localize(
      "statusBarItemOfflineBackground",
      "Status bar item background color when the workbench is offline."
    )
  );
  registerColor(
    "statusBarItem.offlineForeground",
    STATUS_BAR_HOST_NAME_FOREGROUND,
    localize(
      "statusBarItemOfflineForeground",
      "Status bar item foreground color when the workbench is offline."
    )
  );
  registerColor(
    "statusBarItem.offlineHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND,
    localize(
      "statusBarOfflineItemHoverForeground",
      "Status bar item foreground hover color when the workbench is offline."
    )
  );
  registerColor(
    "statusBarItem.offlineHoverBackground",
    {
      dark: STATUS_BAR_ITEM_HOVER_BG,
      light: STATUS_BAR_ITEM_HOVER_BG,
      hcDark: STATUS_BAR_ITEM_HOVER_BG,
      hcLight: null,
    },
    localize(
      "statusBarOfflineItemHoverBackground",
      "Status bar item background hover color when the workbench is offline."
    )
  );
  SIDE_BAR_BACKGROUND2 = registerColor(
    "sideBar.background",
    {
      dark: "#252526",
      light: "#F3F3F3",
      hcDark: "#000000",
      hcLight: "#FFFFFF",
    },
    localize(
      "sideBarBackground",
      "Side bar background color. The side bar is the container for views like explorer and search."
    )
  );
  SIDE_BAR_FOREGROUND2 = registerColor(
    "sideBar.foreground",
    null,
    localize(
      "sideBarForeground",
      "Side bar foreground color. The side bar is the container for views like explorer and search."
    )
  );
  SIDE_BAR_BORDER2 = registerColor(
    "sideBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "sideBarBorder",
      "Side bar border color on the side separating to the editor. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBarTitle.background",
    SIDE_BAR_BACKGROUND2,
    localize(
      "sideBarTitleBackground",
      "Side bar title background color. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBarTitle.foreground",
    SIDE_BAR_FOREGROUND2,
    localize(
      "sideBarTitleForeground",
      "Side bar title foreground color. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBarTitle.border",
    {
      dark: null,
      light: null,
      hcDark: SIDE_BAR_BORDER2,
      hcLight: SIDE_BAR_BORDER2,
    },
    localize(
      "sideBarTitleBorder",
      "Side bar title border color on the bottom, separating the title from the views. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBar.dropBackground",
    editorGroupDropBackground,
    localize(
      "sideBarDragAndDropBackground",
      "Drag and drop feedback color for the side bar sections. The color should have transparency so that the side bar sections can still shine through. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  registerColor(
    "sideBarSectionHeader.background",
    {
      dark: Color.fromHex("#808080").transparent(0.2),
      light: Color.fromHex("#808080").transparent(0.2),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "sideBarSectionHeaderBackground",
      "Side bar section header background color. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  registerColor(
    "sideBarSectionHeader.foreground",
    SIDE_BAR_FOREGROUND2,
    localize(
      "sideBarSectionHeaderForeground",
      "Side bar section header foreground color. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  SIDE_BAR_SECTION_HEADER_BORDER2 = registerColor(
    "sideBarSectionHeader.border",
    hcLight,
    localize(
      "sideBarSectionHeaderBorder",
      "Side bar section header border color. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  registerColor(
    "sideBarActivityBarTop.border",
    SIDE_BAR_SECTION_HEADER_BORDER2,
    localize(
      "sideBarActivityBarTopBorder",
      "Border color between the activity bar at the top/bottom and the views."
    )
  );
  registerColor(
    "sideBarStickyScroll.background",
    SIDE_BAR_BACKGROUND2,
    localize("sideBarStickyScrollBackground", "Background color of sticky scroll in the side bar.")
  );
  registerColor(
    "sideBarStickyScroll.border",
    null,
    localize("sideBarStickyScrollBorder", "Border color of sticky scroll in the side bar.")
  );
  registerColor(
    "sideBarStickyScroll.shadow",
    scrollbarShadow,
    localize("sideBarStickyScrollShadow", "Shadow color of sticky scroll in the side bar.")
  );
  hcDark8 = registerColor(
    "titleBar.activeForeground",
    {
      dark: "#CCCCCC",
      light: "#333333",
      hcDark: "#FFFFFF",
      hcLight: "#292929",
    },
    localize("titleBarActiveForeground", "Title bar foreground when the window is active.")
  );
  TITLE_BAR_INACTIVE_FOREGROUND = registerColor(
    "titleBar.inactiveForeground",
    {
      dark: transparent(hcDark8, 0.6),
      light: transparent(hcDark8, 0.6),
      hcDark: null,
      hcLight: "#292929",
    },
    localize("titleBarInactiveForeground", "Title bar foreground when the window is inactive.")
  );
  TITLE_BAR_ACTIVE_BACKGROUND = registerColor(
    "titleBar.activeBackground",
    {
      dark: "#3C3C3C",
      light: "#DDDDDD",
      hcDark: "#000000",
      hcLight: "#FFFFFF",
    },
    localize("titleBarActiveBackground", "Title bar background when the window is active.")
  );
  registerColor(
    "titleBar.inactiveBackground",
    {
      dark: transparent(TITLE_BAR_ACTIVE_BACKGROUND, 0.6),
      light: transparent(TITLE_BAR_ACTIVE_BACKGROUND, 0.6),
      hcDark: null,
      hcLight: null,
    },
    localize("titleBarInactiveBackground", "Title bar background when the window is inactive.")
  );
  registerColor(
    "titleBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("titleBarBorder", "Title bar border color.")
  );
  MENUBAR_SELECTION_FOREGROUND2 = registerColor(
    "menubar.selectionForeground",
    hcDark8,
    localize(
      "menubarSelectionForeground",
      "Foreground color of the selected menu item in the menubar."
    )
  );
  MENUBAR_SELECTION_BACKGROUND = registerColor(
    "menubar.selectionBackground",
    {
      dark: dark5,
      light: dark5,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "menubarSelectionBackground",
      "Background color of the selected menu item in the menubar."
    )
  );
  registerColor(
    "menubar.selectionBorder",
    {
      dark: null,
      light: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("menubarSelectionBorder", "Border color of the selected menu item in the menubar.")
  );
  registerColor(
    "commandCenter.foreground",
    hcDark8,
    localize("commandCenter-foreground", "Foreground color of the command center"),
    false
  );
  registerColor(
    "commandCenter.activeForeground",
    MENUBAR_SELECTION_FOREGROUND2,
    localize("commandCenter-activeForeground", "Active foreground color of the command center"),
    false
  );
  registerColor(
    "commandCenter.inactiveForeground",
    TITLE_BAR_INACTIVE_FOREGROUND,
    localize(
      "commandCenter-inactiveForeground",
      "Foreground color of the command center when the window is inactive"
    ),
    false
  );
  registerColor(
    "commandCenter.background",
    {
      dark: Color.white.transparent(0.05),
      hcDark: null,
      light: Color.black.transparent(0.05),
      hcLight: null,
    },
    localize("commandCenter-background", "Background color of the command center"),
    false
  );
  registerColor(
    "commandCenter.activeBackground",
    {
      dark: Color.white.transparent(0.08),
      hcDark: MENUBAR_SELECTION_BACKGROUND,
      light: Color.black.transparent(0.08),
      hcLight: MENUBAR_SELECTION_BACKGROUND,
    },
    localize("commandCenter-activeBackground", "Active background color of the command center"),
    false
  );
  registerColor(
    "commandCenter.border",
    {
      dark: transparent(hcDark8, 0.2),
      hcDark: hcLight,
      light: transparent(hcDark8, 0.2),
      hcLight: hcLight,
    },
    localize("commandCenter-border", "Border color of the command center"),
    false
  );
  registerColor(
    "commandCenter.activeBorder",
    {
      dark: transparent(hcDark8, 0.3),
      hcDark: hcDark8,
      light: transparent(hcDark8, 0.3),
      hcLight: hcDark8,
    },
    localize("commandCenter-activeBorder", "Active border color of the command center"),
    false
  );
  registerColor(
    "commandCenter.inactiveBorder",
    transparent(TITLE_BAR_INACTIVE_FOREGROUND, 0.25),
    localize(
      "commandCenter-inactiveBorder",
      "Border color of the command center when the window is inactive"
    ),
    false
  );
  registerColor(
    "notificationCenter.border",
    {
      dark: dark,
      light: dark,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "notificationCenterBorder",
      "Notifications center border color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationToast.border",
    {
      dark: dark,
      light: dark,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "notificationToastBorder",
      "Notification toast border color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notifications.foreground",
    editorWidgetForeground,
    localize(
      "notificationsForeground",
      "Notifications foreground color. Notifications slide in from the bottom right of the window."
    )
  );
  notificationsBackground = registerColor(
    "notifications.background",
    hcDark4,
    localize(
      "notificationsBackground",
      "Notifications background color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationLink.foreground",
    textLinkForeground,
    localize(
      "notificationsLink",
      "Notification links foreground color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationCenterHeader.foreground",
    null,
    localize(
      "notificationCenterHeaderForeground",
      "Notifications center header foreground color. Notifications slide in from the bottom right of the window."
    )
  );
  notificationsCenterHeaderBackground = registerColor(
    "notificationCenterHeader.background",
    {
      dark: lighten(notificationsBackground, 0.3),
      light: darken(notificationsBackground, 0.05),
      hcDark: notificationsBackground,
      hcLight: notificationsBackground,
    },
    localize(
      "notificationCenterHeaderBackground",
      "Notifications center header background color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notifications.border",
    notificationsCenterHeaderBackground,
    localize(
      "notificationsBorder",
      "Notifications border color separating from other notifications in the notifications center. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationsErrorIcon.foreground",
    editorErrorForeground,
    localize(
      "notificationsErrorIconForeground",
      "The color used for the icon of error notifications. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationsWarningIcon.foreground",
    dark3,
    localize(
      "notificationsWarningIconForeground",
      "The color used for the icon of warning notifications. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationsInfoIcon.foreground",
    dark4,
    localize(
      "notificationsInfoIconForeground",
      "The color used for the icon of info notifications. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "window.activeBorder",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "windowActiveBorder",
      "The color used for the border of the window when it is active on macOS or Linux. Requires custom title bar style and custom or hidden window controls on Linux."
    )
  );
  registerColor(
    "window.inactiveBorder",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "windowInactiveBorder",
      "The color used for the border of the window when it is inactive on macOS or Linux. Requires custom title bar style and custom or hidden window controls on Linux."
    )
  );
  codiconFontCharacters = Object.create(null);
  registerCodicon("add", 6e4);
  registerCodicon("plus", 6e4);
  registerCodicon("gist-new", 6e4);
  registerCodicon("repo-create", 6e4);
  registerCodicon("lightbulb", 60001);
  registerCodicon("light-bulb", 60001);
  registerCodicon("repo", 60002);
  registerCodicon("repo-delete", 60002);
  registerCodicon("gist-fork", 60003);
  registerCodicon("repo-forked", 60003);
  registerCodicon("git-pull-request", 60004);
  registerCodicon("git-pull-request-abandoned", 60004);
  registerCodicon("record-keys", 60005);
  registerCodicon("keyboard", 60005);
  registerCodicon("tag", 60006);
  registerCodicon("git-pull-request-label", 60006);
  registerCodicon("tag-add", 60006);
  registerCodicon("tag-remove", 60006);
  registerCodicon("person", 60007);
  registerCodicon("person-follow", 60007);
  registerCodicon("person-outline", 60007);
  registerCodicon("person-filled", 60007);
  registerCodicon("source-control", 60008);
  registerCodicon("mirror", 60009);
  registerCodicon("mirror-public", 60009);
  registerCodicon("star", 60010);
  registerCodicon("star-add", 60010);
  registerCodicon("star-delete", 60010);
  registerCodicon("star-empty", 60010);
  registerCodicon("comment", 60011);
  registerCodicon("comment-add", 60011);
  registerCodicon("alert", 60012);
  registerCodicon("warning", 60012);
  registerCodicon("search", 60013);
  registerCodicon("search-save", 60013);
  registerCodicon("log-out", 60014);
  registerCodicon("sign-out", 60014);
  registerCodicon("log-in", 60015);
  registerCodicon("sign-in", 60015);
  registerCodicon("eye", 60016);
  registerCodicon("eye-unwatch", 60016);
  registerCodicon("eye-watch", 60016);
  registerCodicon("circle-filled", 60017);
  registerCodicon("primitive-dot", 60017);
  registerCodicon("close-dirty", 60017);
  registerCodicon("debug-breakpoint", 60017);
  registerCodicon("debug-breakpoint-disabled", 60017);
  registerCodicon("debug-hint", 60017);
  registerCodicon("terminal-decoration-success", 60017);
  registerCodicon("primitive-square", 60018);
  registerCodicon("edit", 60019);
  registerCodicon("pencil", 60019);
  registerCodicon("info", 60020);
  registerCodicon("issue-opened", 60020);
  registerCodicon("gist-private", 60021);
  registerCodicon("git-fork-private", 60021);
  registerCodicon("lock", 60021);
  registerCodicon("mirror-private", 60021);
  registerCodicon("close", 60022);
  registerCodicon("remove-close", 60022);
  registerCodicon("x", 60022);
  registerCodicon("repo-sync", 60023);
  registerCodicon("sync", 60023);
  registerCodicon("clone", 60024);
  registerCodicon("desktop-download", 60024);
  registerCodicon("beaker", 60025);
  registerCodicon("microscope", 60025);
  registerCodicon("vm", 60026);
  registerCodicon("device-desktop", 60026);
  registerCodicon("file", 60027);
  registerCodicon("more", 60028);
  registerCodicon("ellipsis", 60028);
  registerCodicon("kebab-horizontal", 60028);
  registerCodicon("mail-reply", 60029);
  registerCodicon("reply", 60029);
  registerCodicon("organization", 60030);
  registerCodicon("organization-filled", 60030);
  registerCodicon("organization-outline", 60030);
  registerCodicon("new-file", 60031);
  registerCodicon("file-add", 60031);
  registerCodicon("new-folder", 60032);
  registerCodicon("file-directory-create", 60032);
  registerCodicon("trash", 60033);
  registerCodicon("trashcan", 60033);
  registerCodicon("history", 60034);
  registerCodicon("clock", 60034);
  registerCodicon("folder", 60035);
  registerCodicon("file-directory", 60035);
  registerCodicon("symbol-folder", 60035);
  registerCodicon("logo-github", 60036);
  registerCodicon("mark-github", 60036);
  registerCodicon("github", 60036);
  registerCodicon("terminal", 60037);
  registerCodicon("console", 60037);
  registerCodicon("repl", 60037);
  registerCodicon("zap", 60038);
  registerCodicon("symbol-event", 60038);
  registerCodicon("error", 60039);
  registerCodicon("stop", 60039);
  registerCodicon("variable", 60040);
  registerCodicon("symbol-variable", 60040);
  registerCodicon("array", 60042);
  registerCodicon("symbol-array", 60042);
  registerCodicon("symbol-module", 60043);
  registerCodicon("symbol-package", 60043);
  registerCodicon("symbol-namespace", 60043);
  registerCodicon("symbol-object", 60043);
  registerCodicon("symbol-method", 60044);
  registerCodicon("symbol-function", 60044);
  registerCodicon("symbol-constructor", 60044);
  registerCodicon("symbol-boolean", 60047);
  registerCodicon("symbol-null", 60047);
  registerCodicon("symbol-numeric", 60048);
  registerCodicon("symbol-number", 60048);
  registerCodicon("symbol-structure", 60049);
  registerCodicon("symbol-struct", 60049);
  registerCodicon("symbol-parameter", 60050);
  registerCodicon("symbol-type-parameter", 60050);
  registerCodicon("symbol-key", 60051);
  registerCodicon("symbol-text", 60051);
  registerCodicon("symbol-reference", 60052);
  registerCodicon("go-to-file", 60052);
  registerCodicon("symbol-enum", 60053);
  registerCodicon("symbol-value", 60053);
  registerCodicon("symbol-ruler", 60054);
  registerCodicon("symbol-unit", 60054);
  registerCodicon("activate-breakpoints", 60055);
  registerCodicon("archive", 60056);
  registerCodicon("arrow-both", 60057);
  registerCodicon("arrow-down", 60058);
  registerCodicon("arrow-left", 60059);
  registerCodicon("arrow-right", 60060);
  registerCodicon("arrow-small-down", 60061);
  registerCodicon("arrow-small-left", 60062);
  registerCodicon("arrow-small-right", 60063);
  registerCodicon("arrow-small-up", 60064);
  registerCodicon("arrow-up", 60065);
  registerCodicon("bell", 60066);
  registerCodicon("bold", 60067);
  registerCodicon("book", 60068);
  registerCodicon("bookmark", 60069);
  registerCodicon("debug-breakpoint-conditional-unverified", 60070);
  registerCodicon("debug-breakpoint-conditional", 60071);
  registerCodicon("debug-breakpoint-conditional-disabled", 60071);
  registerCodicon("debug-breakpoint-data-unverified", 60072);
  registerCodicon("debug-breakpoint-data", 60073);
  registerCodicon("debug-breakpoint-data-disabled", 60073);
  registerCodicon("debug-breakpoint-log-unverified", 60074);
  registerCodicon("debug-breakpoint-log", 60075);
  registerCodicon("debug-breakpoint-log-disabled", 60075);
  registerCodicon("briefcase", 60076);
  registerCodicon("broadcast", 60077);
  registerCodicon("browser", 60078);
  registerCodicon("bug", 60079);
  registerCodicon("calendar", 60080);
  registerCodicon("case-sensitive", 60081);
  registerCodicon("check", 60082);
  registerCodicon("checklist", 60083);
  registerCodicon("chevron-down", 60084);
  registerCodicon("chevron-left", 60085);
  registerCodicon("chevron-right", 60086);
  registerCodicon("chevron-up", 60087);
  registerCodicon("chrome-close", 60088);
  registerCodicon("chrome-maximize", 60089);
  registerCodicon("chrome-minimize", 60090);
  registerCodicon("chrome-restore", 60091);
  registerCodicon("circle-outline", 60092);
  registerCodicon("circle", 60092);
  registerCodicon("debug-breakpoint-unverified", 60092);
  registerCodicon("terminal-decoration-incomplete", 60092);
  registerCodicon("circle-slash", 60093);
  registerCodicon("circuit-board", 60094);
  registerCodicon("clear-all", 60095);
  registerCodicon("clippy", 60096);
  registerCodicon("close-all", 60097);
  registerCodicon("cloud-download", 60098);
  registerCodicon("cloud-upload", 60099);
  registerCodicon("code", 60100);
  registerCodicon("collapse-all", 60101);
  registerCodicon("color-mode", 60102);
  registerCodicon("comment-discussion", 60103);
  registerCodicon("credit-card", 60105);
  registerCodicon("dash", 60108);
  registerCodicon("dashboard", 60109);
  registerCodicon("database", 60110);
  registerCodicon("debug-continue", 60111);
  registerCodicon("debug-disconnect", 60112);
  registerCodicon("debug-pause", 60113);
  registerCodicon("debug-restart", 60114);
  registerCodicon("debug-start", 60115);
  registerCodicon("debug-step-into", 60116);
  registerCodicon("debug-step-out", 60117);
  registerCodicon("debug-step-over", 60118);
  registerCodicon("debug-stop", 60119);
  registerCodicon("debug", 60120);
  registerCodicon("device-camera-video", 60121);
  registerCodicon("device-camera", 60122);
  registerCodicon("device-mobile", 60123);
  registerCodicon("diff-added", 60124);
  registerCodicon("diff-ignored", 60125);
  registerCodicon("diff-modified", 60126);
  registerCodicon("diff-removed", 60127);
  registerCodicon("diff-renamed", 60128);
  registerCodicon("diff", 60129);
  registerCodicon("diff-sidebyside", 60129);
  registerCodicon("discard", 60130);
  registerCodicon("editor-layout", 60131);
  registerCodicon("empty-window", 60132);
  registerCodicon("exclude", 60133);
  registerCodicon("extensions", 60134);
  registerCodicon("eye-closed", 60135);
  registerCodicon("file-binary", 60136);
  registerCodicon("file-code", 60137);
  registerCodicon("file-media", 60138);
  registerCodicon("file-pdf", 60139);
  registerCodicon("file-submodule", 60140);
  registerCodicon("file-symlink-directory", 60141);
  registerCodicon("file-symlink-file", 60142);
  registerCodicon("file-zip", 60143);
  registerCodicon("files", 60144);
  registerCodicon("filter", 60145);
  registerCodicon("flame", 60146);
  registerCodicon("fold-down", 60147);
  registerCodicon("fold-up", 60148);
  registerCodicon("fold", 60149);
  registerCodicon("folder-active", 60150);
  registerCodicon("folder-opened", 60151);
  registerCodicon("gear", 60152);
  registerCodicon("gift", 60153);
  registerCodicon("gist-secret", 60154);
  registerCodicon("gist", 60155);
  registerCodicon("git-commit", 60156);
  registerCodicon("git-compare", 60157);
  registerCodicon("compare-changes", 60157);
  registerCodicon("git-merge", 60158);
  registerCodicon("github-action", 60159);
  registerCodicon("github-alt", 60160);
  registerCodicon("globe", 60161);
  registerCodicon("grabber", 60162);
  registerCodicon("graph", 60163);
  registerCodicon("gripper", 60164);
  registerCodicon("heart", 60165);
  registerCodicon("home", 60166);
  registerCodicon("horizontal-rule", 60167);
  registerCodicon("hubot", 60168);
  registerCodicon("inbox", 60169);
  registerCodicon("issue-reopened", 60171);
  registerCodicon("issues", 60172);
  registerCodicon("italic", 60173);
  registerCodicon("jersey", 60174);
  registerCodicon("json", 60175);
  registerCodicon("kebab-vertical", 60176);
  registerCodicon("key", 60177);
  registerCodicon("law", 60178);
  registerCodicon("lightbulb-autofix", 60179);
  registerCodicon("link-external", 60180);
  registerCodicon("link", 60181);
  registerCodicon("list-ordered", 60182);
  registerCodicon("list-unordered", 60183);
  registerCodicon("live-share", 60184);
  registerCodicon("loading", 60185);
  registerCodicon("location", 60186);
  registerCodicon("mail-read", 60187);
  registerCodicon("mail", 60188);
  registerCodicon("markdown", 60189);
  registerCodicon("megaphone", 60190);
  registerCodicon("mention", 60191);
  registerCodicon("milestone", 60192);
  registerCodicon("git-pull-request-milestone", 60192);
  registerCodicon("mortar-board", 60193);
  registerCodicon("move", 60194);
  registerCodicon("multiple-windows", 60195);
  registerCodicon("mute", 60196);
  registerCodicon("no-newline", 60197);
  registerCodicon("note", 60198);
  registerCodicon("octoface", 60199);
  registerCodicon("open-preview", 60200);
  registerCodicon("package", 60201);
  registerCodicon("paintcan", 60202);
  registerCodicon("pin", 60203);
  registerCodicon("play", 60204);
  registerCodicon("run", 60204);
  registerCodicon("plug", 60205);
  registerCodicon("preserve-case", 60206);
  registerCodicon("preview", 60207);
  registerCodicon("project", 60208);
  registerCodicon("pulse", 60209);
  registerCodicon("question", 60210);
  registerCodicon("quote", 60211);
  registerCodicon("radio-tower", 60212);
  registerCodicon("reactions", 60213);
  registerCodicon("references", 60214);
  registerCodicon("refresh", 60215);
  registerCodicon("regex", 60216);
  registerCodicon("remote-explorer", 60217);
  registerCodicon("remote", 60218);
  registerCodicon("remove", 60219);
  registerCodicon("replace-all", 60220);
  registerCodicon("replace", 60221);
  registerCodicon("repo-clone", 60222);
  registerCodicon("repo-force-push", 60223);
  registerCodicon("repo-pull", 60224);
  registerCodicon("repo-push", 60225);
  registerCodicon("report", 60226);
  registerCodicon("request-changes", 60227);
  registerCodicon("rocket", 60228);
  registerCodicon("root-folder-opened", 60229);
  registerCodicon("root-folder", 60230);
  registerCodicon("rss", 60231);
  registerCodicon("ruby", 60232);
  registerCodicon("save-all", 60233);
  registerCodicon("save-as", 60234);
  registerCodicon("save", 60235);
  registerCodicon("screen-full", 60236);
  registerCodicon("screen-normal", 60237);
  registerCodicon("search-stop", 60238);
  registerCodicon("server", 60240);
  registerCodicon("settings-gear", 60241);
  registerCodicon("settings", 60242);
  registerCodicon("shield", 60243);
  registerCodicon("smiley", 60244);
  registerCodicon("sort-precedence", 60245);
  registerCodicon("split-horizontal", 60246);
  registerCodicon("split-vertical", 60247);
  registerCodicon("squirrel", 60248);
  registerCodicon("star-full", 60249);
  registerCodicon("star-half", 60250);
  registerCodicon("symbol-class", 60251);
  registerCodicon("symbol-color", 60252);
  registerCodicon("symbol-constant", 60253);
  registerCodicon("symbol-enum-member", 60254);
  registerCodicon("symbol-field", 60255);
  registerCodicon("symbol-file", 60256);
  registerCodicon("symbol-interface", 60257);
  registerCodicon("symbol-keyword", 60258);
  registerCodicon("symbol-misc", 60259);
  registerCodicon("symbol-operator", 60260);
  registerCodicon("symbol-property", 60261);
  registerCodicon("wrench", 60261);
  registerCodicon("wrench-subaction", 60261);
  registerCodicon("symbol-snippet", 60262);
  registerCodicon("tasklist", 60263);
  registerCodicon("telescope", 60264);
  registerCodicon("text-size", 60265);
  registerCodicon("three-bars", 60266);
  registerCodicon("thumbsdown", 60267);
  registerCodicon("thumbsup", 60268);
  registerCodicon("tools", 60269);
  registerCodicon("triangle-down", 60270);
  registerCodicon("triangle-left", 60271);
  registerCodicon("triangle-right", 60272);
  registerCodicon("triangle-up", 60273);
  registerCodicon("twitter", 60274);
  registerCodicon("unfold", 60275);
  registerCodicon("unlock", 60276);
  registerCodicon("unmute", 60277);
  registerCodicon("unverified", 60278);
  registerCodicon("verified", 60279);
  registerCodicon("versions", 60280);
  registerCodicon("vm-active", 60281);
  registerCodicon("vm-outline", 60282);
  registerCodicon("vm-running", 60283);
  registerCodicon("watch", 60284);
  registerCodicon("whitespace", 60285);
  registerCodicon("whole-word", 60286);
  registerCodicon("window", 60287);
  registerCodicon("word-wrap", 60288);
  registerCodicon("zoom-in", 60289);
  registerCodicon("zoom-out", 60290);
  registerCodicon("list-filter", 60291);
  registerCodicon("list-flat", 60292);
  registerCodicon("list-selection", 60293);
  registerCodicon("selection", 60293);
  registerCodicon("list-tree", 60294);
  registerCodicon("debug-breakpoint-function-unverified", 60295);
  registerCodicon("debug-breakpoint-function", 60296);
  registerCodicon("debug-breakpoint-function-disabled", 60296);
  registerCodicon("debug-stackframe-active", 60297);
  registerCodicon("circle-small-filled", 60298);
  registerCodicon("debug-stackframe-dot", 60298);
  registerCodicon("terminal-decoration-mark", 60298);
  registerCodicon("debug-stackframe", 60299);
  registerCodicon("debug-stackframe-focused", 60299);
  registerCodicon("debug-breakpoint-unsupported", 60300);
  registerCodicon("symbol-string", 60301);
  registerCodicon("debug-reverse-continue", 60302);
  registerCodicon("debug-step-back", 60303);
  registerCodicon("debug-restart-frame", 60304);
  registerCodicon("debug-alt", 60305);
  registerCodicon("call-incoming", 60306);
  registerCodicon("call-outgoing", 60307);
  registerCodicon("menu", 60308);
  registerCodicon("expand-all", 60309);
  registerCodicon("feedback", 60310);
  registerCodicon("git-pull-request-reviewer", 60310);
  registerCodicon("group-by-ref-type", 60311);
  registerCodicon("ungroup-by-ref-type", 60312);
  registerCodicon("account", 60313);
  registerCodicon("git-pull-request-assignee", 60313);
  registerCodicon("bell-dot", 60314);
  registerCodicon("debug-console", 60315);
  registerCodicon("library", 60316);
  registerCodicon("output", 60317);
  registerCodicon("run-all", 60318);
  registerCodicon("sync-ignored", 60319);
  registerCodicon("pinned", 60320);
  registerCodicon("github-inverted", 60321);
  registerCodicon("server-process", 60322);
  registerCodicon("server-environment", 60323);
  registerCodicon("pass", 60324);
  registerCodicon("issue-closed", 60324);
  registerCodicon("stop-circle", 60325);
  registerCodicon("play-circle", 60326);
  registerCodicon("record", 60327);
  registerCodicon("debug-alt-small", 60328);
  registerCodicon("vm-connect", 60329);
  registerCodicon("cloud", 60330);
  registerCodicon("merge", 60331);
  registerCodicon("export", 60332);
  registerCodicon("graph-left", 60333);
  registerCodicon("magnet", 60334);
  registerCodicon("notebook", 60335);
  registerCodicon("redo", 60336);
  registerCodicon("check-all", 60337);
  registerCodicon("pinned-dirty", 60338);
  registerCodicon("pass-filled", 60339);
  registerCodicon("circle-large-filled", 60340);
  registerCodicon("circle-large", 60341);
  registerCodicon("circle-large-outline", 60341);
  registerCodicon("combine", 60342);
  registerCodicon("gather", 60342);
  registerCodicon("table", 60343);
  registerCodicon("variable-group", 60344);
  registerCodicon("type-hierarchy", 60345);
  registerCodicon("type-hierarchy-sub", 60346);
  registerCodicon("type-hierarchy-super", 60347);
  registerCodicon("git-pull-request-create", 60348);
  registerCodicon("run-above", 60349);
  registerCodicon("run-below", 60350);
  registerCodicon("notebook-template", 60351);
  registerCodicon("debug-rerun", 60352);
  registerCodicon("workspace-trusted", 60353);
  registerCodicon("workspace-untrusted", 60354);
  registerCodicon("workspace-unknown", 60355);
  registerCodicon("terminal-cmd", 60356);
  registerCodicon("terminal-debian", 60357);
  registerCodicon("terminal-linux", 60358);
  registerCodicon("terminal-powershell", 60359);
  registerCodicon("terminal-tmux", 60360);
  registerCodicon("terminal-ubuntu", 60361);
  registerCodicon("terminal-bash", 60362);
  registerCodicon("arrow-swap", 60363);
  registerCodicon("copy", 60364);
  registerCodicon("person-add", 60365);
  registerCodicon("filter-filled", 60366);
  registerCodicon("wand", 60367);
  registerCodicon("debug-line-by-line", 60368);
  registerCodicon("inspect", 60369);
  registerCodicon("layers", 60370);
  registerCodicon("layers-dot", 60371);
  registerCodicon("layers-active", 60372);
  registerCodicon("compass", 60373);
  registerCodicon("compass-dot", 60374);
  registerCodicon("compass-active", 60375);
  registerCodicon("azure", 60376);
  registerCodicon("issue-draft", 60377);
  registerCodicon("git-pull-request-closed", 60378);
  registerCodicon("git-pull-request-draft", 60379);
  registerCodicon("debug-all", 60380);
  registerCodicon("debug-coverage", 60381);
  registerCodicon("run-errors", 60382);
  registerCodicon("folder-library", 60383);
  registerCodicon("debug-continue-small", 60384);
  registerCodicon("beaker-stop", 60385);
  registerCodicon("graph-line", 60386);
  registerCodicon("graph-scatter", 60387);
  registerCodicon("pie-chart", 60388);
  registerCodicon("bracket", 60175);
  registerCodicon("bracket-dot", 60389);
  registerCodicon("bracket-error", 60390);
  registerCodicon("lock-small", 60391);
  registerCodicon("azure-devops", 60392);
  registerCodicon("verified-filled", 60393);
  registerCodicon("newline", 60394);
  registerCodicon("layout", 60395);
  registerCodicon("layout-activitybar-left", 60396);
  registerCodicon("layout-activitybar-right", 60397);
  registerCodicon("layout-panel-left", 60398);
  registerCodicon("layout-panel-center", 60399);
  registerCodicon("layout-panel-justify", 60400);
  registerCodicon("layout-panel-right", 60401);
  registerCodicon("layout-panel", 60402);
  registerCodicon("layout-sidebar-left", 60403);
  registerCodicon("layout-sidebar-right", 60404);
  registerCodicon("layout-statusbar", 60405);
  registerCodicon("layout-menubar", 60406);
  registerCodicon("layout-centered", 60407);
  registerCodicon("target", 60408);
  registerCodicon("indent", 60409);
  registerCodicon("record-small", 60410);
  registerCodicon("error-small", 60411);
  registerCodicon("terminal-decoration-error", 60411);
  registerCodicon("arrow-circle-down", 60412);
  registerCodicon("arrow-circle-left", 60413);
  registerCodicon("arrow-circle-right", 60414);
  registerCodicon("arrow-circle-up", 60415);
  registerCodicon("layout-sidebar-right-off", 60416);
  registerCodicon("layout-panel-off", 60417);
  registerCodicon("layout-sidebar-left-off", 60418);
  registerCodicon("blank", 60419);
  registerCodicon("heart-filled", 60420);
  registerCodicon("map", 60421);
  registerCodicon("map-horizontal", 60421);
  registerCodicon("fold-horizontal", 60421);
  registerCodicon("map-filled", 60422);
  registerCodicon("map-horizontal-filled", 60422);
  registerCodicon("fold-horizontal-filled", 60422);
  registerCodicon("circle-small", 60423);
  registerCodicon("bell-slash", 60424);
  registerCodicon("bell-slash-dot", 60425);
  registerCodicon("comment-unresolved", 60426);
  registerCodicon("git-pull-request-go-to-changes", 60427);
  registerCodicon("git-pull-request-new-changes", 60428);
  registerCodicon("search-fuzzy", 60429);
  registerCodicon("comment-draft", 60430);
  registerCodicon("send", 60431);
  registerCodicon("sparkle", 60432);
  registerCodicon("insert", 60433);
  registerCodicon("mic", 60434);
  registerCodicon("thumbsdown-filled", 60435);
  registerCodicon("thumbsup-filled", 60436);
  registerCodicon("coffee", 60437);
  registerCodicon("snake", 60438);
  registerCodicon("game", 60439);
  registerCodicon("vr", 60440);
  registerCodicon("chip", 60441);
  registerCodicon("piano", 60442);
  registerCodicon("music", 60443);
  registerCodicon("mic-filled", 60444);
  registerCodicon("repo-fetch", 60445);
  registerCodicon("copilot", 60446);
  registerCodicon("lightbulb-sparkle", 60447);
  registerCodicon("robot", 60448);
  registerCodicon("sparkle-filled", 60449);
  registerCodicon("diff-single", 60450);
  registerCodicon("diff-multiple", 60451);
  registerCodicon("surround-with", 60452);
  registerCodicon("share", 60453);
  registerCodicon("git-stash", 60454);
  registerCodicon("git-stash-apply", 60455);
  registerCodicon("git-stash-pop", 60456);
  registerCodicon("vscode", 60457);
  registerCodicon("vscode-insiders", 60458);
  registerCodicon("code-oss", 60459);
  registerCodicon("run-coverage", 60460);
  registerCodicon("run-all-coverage", 60461);
  registerCodicon("coverage", 60462);
  registerCodicon("github-project", 60463);
  registerCodicon("map-vertical", 60464);
  registerCodicon("fold-vertical", 60464);
  registerCodicon("map-vertical-filled", 60465);
  registerCodicon("fold-vertical-filled", 60465);
  registerCodicon("go-to-search", 60466);
  registerCodicon("percentage", 60467);
  registerCodicon("sort-percentage", 60467);
  registerCodicon("attach", 60468);
  registerCodicon("go-to-editing-session", 60469);
  registerCodicon("edit-session", 60470);
  registerCodicon("code-review", 60471);
  registerCodicon("copilot-warning", 60472);
  registerCodicon("python", 60473);
  registerCodicon("copilot-large", 60474);
  registerCodicon("copilot-warning-large", 60475);
  registerCodicon("keyboard-tab", 60476);
  registerCodicon("copilot-blocked", 60477);
  registerCodicon("copilot-not-connected", 60478);
  registerCodicon("flag", 60479);
  registerCodicon("lightbulb-empty", 60480);
  registerCodicon("symbol-method-arrow", 60481);
  registerCodicon("copilot-unavailable", 60482);
  registerCodicon("repo-pinned", 60483);
  registerCodicon("keyboard-tab-above", 60484);
  registerCodicon("keyboard-tab-below", 60485);
  registerCodicon("git-pull-request-done", 60486);
  registerCodicon("mcp", 60487);
  registerCodicon("extensions-large", 60488);
  registerCodicon("layout-panel-dock", 60489);
  registerCodicon("layout-sidebar-left-dock", 60490);
  registerCodicon("layout-sidebar-right-dock", 60491);
  registerCodicon("copilot-in-progress", 60492);
  registerCodicon("copilot-error", 60493);
  registerCodicon("copilot-success", 60494);
  registerCodicon("chat-sparkle", 60495);
  registerCodicon("search-sparkle", 60496);
  registerCodicon("edit-sparkle", 60497);
  registerCodicon("copilot-snooze", 60498);
  registerCodicon("send-to-remote-agent", 60499);
  registerCodicon("comment-discussion-sparkle", 60500);
  registerCodicon("chat-sparkle-warning", 60501);
  registerCodicon("chat-sparkle-error", 60502);
  registerCodicon("cascade-browser", 63743);
  registerCodicon("lucide-file-text", 63744);
  registerCodicon("lucide-list-checks", 63745);
  registerCodicon("lucide-git-pull-request", 63746);
  registerCodicon("lucide-images", 63747);
  registerCodicon("lucide-network", 63748);
  registerCodicon("lucide-image", 63749);
  registerCodicon("lucide-film", 63750);
  registerCodicon("lucide-file-diff", 63751);
  registerCodicon("lucide-file-image", 63752);
  registerCodicon("lucide-file-video-camera", 63753);
  registerCodicon("chrome", 63754);
  registerCodicon("lucide-book", 63755);
  registerCodicon("collection", 60503);
  registerCodicon("new-collection", 60504);
  registerCodicon("thinking", 60505);
  registerCodicon("build", 60506);
  registerCodicon("comment-discussion-quote", 60507);
  registerCodicon("cursor", 60508);
  registerCodicon("eraser", 60509);
  registerCodicon("file-text", 60510);
  registerCodicon("git-lens", 60511);
  registerCodicon("quotes", 60512);
  registerCodicon("rename", 60513);
  registerCodicon("run-with-deps", 60514);
  registerCodicon("debug-connected", 60515);
  registerCodicon("strikethrough", 60516);
  registerCodicon("open-in-product", 60517);
  registerCodicon("index-zero", 60518);
  registerCodicon("agent", 60519);
  registerCodicon("edit-code", 60520);
  registerCodicon("repo-selected", 60521);
  registerCodicon("skip", 60522);
  registerCodicon("merge-into", 60523);
  registerCodicon("git-branch-changes", 60524);
  registerCodicon("git-branch-staged-changes", 60525);
  registerCodicon("git-branch-conflicts", 60526);
  registerCodicon("git-branch", 60527);
  registerCodicon("git-branch-create", 60527);
  registerCodicon("git-branch-delete", 60527);
  registerCodicon("search-large", 60528);
  registerCodicon("terminal-git-bash", 60529);
  registerCodicon("window-active", 60530);
  registerCodicon("forward", 60531);
  registerCodicon("download", 60532);
  registerCodicon("clockface", 60533);
  registerCodicon("unarchive", 60534);
  registerCodicon("session-in-progress", 60535);
  registerCodicon("collection-small", 60536);
  registerCodicon("vm-small", 60537);
  registerCodicon("cloud-small", 60538);
  registerCodicon("dialog-error", "error");
  registerCodicon("dialog-warning", "warning");
  registerCodicon("dialog-info", "info");
  registerCodicon("dialog-close", "close");
  registerCodicon("tree-item-expanded", "chevron-down");
  registerCodicon("tree-filter-on-type-on", "list-filter");
  registerCodicon("tree-filter-on-type-off", "list-selection");
  registerCodicon("tree-filter-clear", "close");
  registerCodicon("tree-item-loading", "loading");
  registerCodicon("menu-selection", "check");
  registerCodicon("menu-submenu", "chevron-right");
  registerCodicon("menubar-more", "more");
  registerCodicon("scrollbar-button-left", "triangle-left");
  registerCodicon("scrollbar-button-right", "triangle-right");
  registerCodicon("scrollbar-button-up", "triangle-up");
  registerCodicon("scrollbar-button-down", "triangle-down");
  registerCodicon("toolbar-more", "more");
  registerCodicon("quick-input-back", "arrow-left");
  registerCodicon("drop-down-button", 60084);
  registerCodicon("symbol-customcolor", 60252);
  registerCodicon("export", 60332);
  registerCodicon("workspace-unspecified", 60355);
  registerCodicon("newline", 60394);
  registerCodicon("thumbsdown-filled", 60435);
  registerCodicon("thumbsup-filled", 60436);
  registerCodicon("git-fetch", 60445);
  registerCodicon("lightbulb-sparkle-autofix", 60447);
  registerCodicon("debug-breakpoint-pending", 60377);
  (function (utilNs) {
    utilNs.serviceIds = new Map();
    utilNs.DI_TARGET = "$di$target";
    utilNs.DI_DEPENDENCIES = "$di$dependencies";
    utilNs.getServiceDependencies = function (ctor) {
      return ctor[utilNs.DI_DEPENDENCIES] || [];
    };
    utilNs.DI_TARGET_OBJ = function () {};
  })((_util ||= {}));
  createDecorator2("instantiationService");
  createDecorator2("themeService");
  ThemingRegistry = class themingRegistryClass extends Disposable {
    constructor() {
      super();
      this.themingParticipants = [];
      this.onThemingParticipantAddedEmitter = this._register(new Emitter());
    }
  };
  themingRegistry = new ThemingRegistry();
  Registry.add("base.contributions.theming", themingRegistry);
  editorLineHighlight = registerColor(
    "editor.lineHighlightBackground",
    null,
    localize("lineHighlight", "Background color for the highlight of line at the cursor position.")
  );
  registerColor(
    "editor.inactiveLineHighlightBackground",
    editorLineHighlight,
    localize(
      "inactiveLineHighlight",
      "Background color for the highlight of line at the cursor position when the editor is not focused."
    )
  );
  registerColor(
    "editor.lineHighlightBorder",
    {
      dark: "#282828",
      light: "#eeeeee",
      hcDark: "#f38518",
      hcLight: hcLight,
    },
    localize(
      "lineHighlightBorderBox",
      "Background color for the border around the line at the cursor position."
    )
  );
  rangeHighlightBackground = registerColor(
    "editor.rangeHighlightBackground",
    {
      dark: "#ffffff0b",
      light: "#fdff0033",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "rangeHighlight",
      "Background color of highlighted ranges, like by quick open and find features. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "editor.rangeHighlightBorder",
    {
      dark: null,
      light: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("rangeHighlightBorder", "Background color of the border around highlighted ranges.")
  );
  registerColor(
    "editor.symbolHighlightBackground",
    {
      dark: light,
      light: light,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "symbolHighlight",
      "Background color of highlighted symbol, like for go to definition or go next/previous symbol. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "editor.symbolHighlightBorder",
    {
      dark: null,
      light: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("symbolHighlightBorder", "Background color of the border around highlighted symbols.")
  );
  editorCursorForeground = registerColor(
    "editorCursor.foreground",
    {
      dark: "#AEAFAD",
      light: Color.black,
      hcDark: Color.white,
      hcLight: "#0F4A85",
    },
    localize("caret", "Color of the editor cursor.")
  );
  editorCursorBackground = registerColor(
    "editorCursor.background",
    null,
    localize(
      "editorCursorBackground",
      "The background color of the editor cursor. Allows customizing the color of a character overlapped by a block cursor."
    )
  );
  registerColor(
    "editorMultiCursor.primary.foreground",
    editorCursorForeground,
    localize(
      "editorMultiCursorPrimaryForeground",
      "Color of the primary editor cursor when multiple cursors are present."
    )
  );
  registerColor(
    "editorMultiCursor.primary.background",
    editorCursorBackground,
    localize(
      "editorMultiCursorPrimaryBackground",
      "The background color of the primary editor cursor when multiple cursors are present. Allows customizing the color of a character overlapped by a block cursor."
    )
  );
  registerColor(
    "editorMultiCursor.secondary.foreground",
    editorCursorForeground,
    localize(
      "editorMultiCursorSecondaryForeground",
      "Color of secondary editor cursors when multiple cursors are present."
    )
  );
  registerColor(
    "editorMultiCursor.secondary.background",
    editorCursorBackground,
    localize(
      "editorMultiCursorSecondaryBackground",
      "The background color of secondary editor cursors when multiple cursors are present. Allows customizing the color of a character overlapped by a block cursor."
    )
  );
  editorWhitespaces = registerColor(
    "editorWhitespace.foreground",
    {
      dark: "#e3e4e229",
      light: "#33333333",
      hcDark: "#e3e4e229",
      hcLight: "#CCCCCC",
    },
    localize("editorWhitespaces", "Color of whitespace characters in the editor.")
  );
  registerColor(
    "editorLineNumber.foreground",
    {
      dark: "#858585",
      light: "#237893",
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize("editorLineNumbers", "Color of editor line numbers.")
  );
  editorIndentGuides = registerColor(
    "editorIndentGuide.background",
    editorWhitespaces,
    localize("editorIndentGuides", "Color of the editor indentation guides."),
    false,
    localize(
      "deprecatedEditorIndentGuides",
      "'editorIndentGuide.background' is deprecated. Use 'editorIndentGuide.background1' instead."
    )
  );
  editorActiveIndentGuides = registerColor(
    "editorIndentGuide.activeBackground",
    editorWhitespaces,
    localize("editorActiveIndentGuide", "Color of the active editor indentation guides."),
    false,
    localize(
      "deprecatedEditorActiveIndentGuide",
      "'editorIndentGuide.activeBackground' is deprecated. Use 'editorIndentGuide.activeBackground1' instead."
    )
  );
  editorIndentGuides1 = registerColor(
    "editorIndentGuide.background1",
    editorIndentGuides,
    localize("editorIndentGuides1", "Color of the editor indentation guides (1).")
  );
  registerColor(
    "editorIndentGuide.background2",
    "#00000000",
    localize("editorIndentGuides2", "Color of the editor indentation guides (2).")
  );
  registerColor(
    "editorIndentGuide.background3",
    "#00000000",
    localize("editorIndentGuides3", "Color of the editor indentation guides (3).")
  );
  registerColor(
    "editorIndentGuide.background4",
    "#00000000",
    localize("editorIndentGuides4", "Color of the editor indentation guides (4).")
  );
  registerColor(
    "editorIndentGuide.background5",
    "#00000000",
    localize("editorIndentGuides5", "Color of the editor indentation guides (5).")
  );
  registerColor(
    "editorIndentGuide.background6",
    "#00000000",
    localize("editorIndentGuides6", "Color of the editor indentation guides (6).")
  );
  editorActiveIndentGuides1 = registerColor(
    "editorIndentGuide.activeBackground1",
    editorActiveIndentGuides,
    localize("editorActiveIndentGuide1", "Color of the active editor indentation guides (1).")
  );
  registerColor(
    "editorIndentGuide.activeBackground2",
    "#00000000",
    localize("editorActiveIndentGuide2", "Color of the active editor indentation guides (2).")
  );
  registerColor(
    "editorIndentGuide.activeBackground3",
    "#00000000",
    localize("editorActiveIndentGuide3", "Color of the active editor indentation guides (3).")
  );
  registerColor(
    "editorIndentGuide.activeBackground4",
    "#00000000",
    localize("editorActiveIndentGuide4", "Color of the active editor indentation guides (4).")
  );
  registerColor(
    "editorIndentGuide.activeBackground5",
    "#00000000",
    localize("editorActiveIndentGuide5", "Color of the active editor indentation guides (5).")
  );
  registerColor(
    "editorIndentGuide.activeBackground6",
    "#00000000",
    localize("editorActiveIndentGuide6", "Color of the active editor indentation guides (6).")
  );
  editorActiveLineNumber = registerColor(
    "editorActiveLineNumber.foreground",
    {
      dark: "#c6c6c6",
      light: "#0B216F",
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("editorActiveLineNumber", "Color of editor active line number"),
    false,
    localize(
      "deprecatedEditorActiveLineNumber",
      "Id is deprecated. Use 'editorLineNumber.activeForeground' instead."
    )
  );
  registerColor(
    "editorLineNumber.activeForeground",
    editorActiveLineNumber,
    localize("editorActiveLineNumber", "Color of editor active line number")
  );
  registerColor(
    "editorLineNumber.dimmedForeground",
    null,
    localize(
      "editorDimmedLineNumber",
      "Color of the final editor line when editor.renderFinalNewline is set to dimmed."
    )
  );
  registerColor(
    "editorRuler.foreground",
    {
      dark: "#5A5A5A",
      light: Color.lightgrey,
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize("editorRuler", "Color of the editor rulers.")
  );
  registerColor(
    "editorCodeLens.foreground",
    {
      dark: "#999999",
      light: "#919191",
      hcDark: "#999999",
      hcLight: "#292929",
    },
    localize("editorCodeLensForeground", "Foreground color of editor CodeLens")
  );
  registerColor(
    "editorBracketMatch.background",
    {
      dark: "#0064001a",
      light: "#0064001a",
      hcDark: "#0064001a",
      hcLight: "#0000",
    },
    localize("editorBracketMatchBackground", "Background color behind matching brackets")
  );
  registerColor(
    "editorBracketMatch.border",
    {
      dark: "#888",
      light: "#B9B9B9",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("editorBracketMatchBorder", "Color for matching brackets boxes")
  );
  overviewRulerBorder = registerColor(
    "editorOverviewRuler.border",
    {
      dark: "#7f7f7f4d",
      light: "#7f7f7f4d",
      hcDark: "#7f7f7f4d",
      hcLight: "#666666",
    },
    localize("editorOverviewRulerBorder", "Color of the overview ruler border.")
  );
  registerColor(
    "editorOverviewRuler.background",
    null,
    localize("editorOverviewRulerBackground", "Background color of the editor overview ruler.")
  );
  registerColor(
    "editorGutter.background",
    background2,
    localize(
      "editorGutter",
      "Background color of the editor gutter. The gutter contains the glyph margins and the line numbers."
    )
  );
  registerColor(
    "editorUnnecessaryCode.border",
    {
      dark: null,
      light: null,
      hcDark: Color.fromHex("#fff").transparent(0.8),
      hcLight: hcLight,
    },
    localize(
      "unnecessaryCodeBorder",
      "Border color of unnecessary (unused) source code in the editor."
    )
  );
  registerColor(
    "editorUnnecessaryCode.opacity",
    {
      dark: Color.fromHex("#000a"),
      light: Color.fromHex("#0007"),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "unnecessaryCodeOpacity",
      "Opacity of unnecessary (unused) source code in the editor. For example, \"#000000c0\" will render the code with 75% opacity. For high contrast themes, use the  'editorUnnecessaryCode.border' theme color to underline unnecessary code instead of fading it out."
    )
  );
  registerColor(
    "editorGhostText.border",
    {
      dark: null,
      light: null,
      hcDark: Color.fromHex("#fff").transparent(0.8),
      hcLight: Color.fromHex("#292929").transparent(0.8),
    },
    localize("editorGhostTextBorder", "Border color of ghost text in the editor.")
  );
  registerColor(
    "editorGhostText.foreground",
    {
      dark: Color.fromHex("#ffffff56"),
      light: Color.fromHex("#0007"),
      hcDark: null,
      hcLight: null,
    },
    localize("editorGhostTextForeground", "Foreground color of the ghost text in the editor.")
  );
  registerColor(
    "editorGhostText.background",
    null,
    localize("editorGhostTextBackground", "Background color of the ghost text in the editor.")
  );
  color4 = new Color(new RGBA(0, 122, 204, 0.6));
  registerColor(
    "editorOverviewRuler.rangeHighlightForeground",
    color4,
    localize(
      "overviewRulerRangeHighlight",
      "Overview ruler marker color for range highlights. The color must not be opaque so as not to hide underlying decorations."
    ),
    true
  );
  registerColor(
    "editorOverviewRuler.errorForeground",
    {
      dark: new Color(new RGBA(255, 18, 18, 0.7)),
      light: new Color(new RGBA(255, 18, 18, 0.7)),
      hcDark: new Color(new RGBA(255, 50, 50, 1)),
      hcLight: "#B5200D",
    },
    localize("overviewRuleError", "Overview ruler marker color for errors.")
  );
  registerColor(
    "editorOverviewRuler.warningForeground",
    {
      dark: dark3,
      light: dark3,
      hcDark: hcDark5,
      hcLight: hcDark5,
    },
    localize("overviewRuleWarning", "Overview ruler marker color for warnings.")
  );
  registerColor(
    "editorOverviewRuler.infoForeground",
    {
      dark: dark4,
      light: dark4,
      hcDark: hcDark6,
      hcLight: hcDark6,
    },
    localize("overviewRuleInfo", "Overview ruler marker color for infos.")
  );
  registerColor(
    "editorBracketHighlight.foreground1",
    {
      dark: "#FFD700",
      light: "#0431FAFF",
      hcDark: "#FFD700",
      hcLight: "#0431FAFF",
    },
    localize(
      "editorBracketHighlightForeground1",
      "Foreground color of brackets (1). Requires enabling bracket pair colorization."
    )
  );
  registerColor(
    "editorBracketHighlight.foreground2",
    {
      dark: "#DA70D6",
      light: "#319331FF",
      hcDark: "#DA70D6",
      hcLight: "#319331FF",
    },
    localize(
      "editorBracketHighlightForeground2",
      "Foreground color of brackets (2). Requires enabling bracket pair colorization."
    )
  );
  registerColor(
    "editorBracketHighlight.foreground3",
    {
      dark: "#179FFF",
      light: "#7B3814FF",
      hcDark: "#87CEFA",
      hcLight: "#7B3814FF",
    },
    localize(
      "editorBracketHighlightForeground3",
      "Foreground color of brackets (3). Requires enabling bracket pair colorization."
    )
  );
  registerColor(
    "editorBracketHighlight.foreground4",
    "#00000000",
    localize(
      "editorBracketHighlightForeground4",
      "Foreground color of brackets (4). Requires enabling bracket pair colorization."
    )
  );
  registerColor(
    "editorBracketHighlight.foreground5",
    "#00000000",
    localize(
      "editorBracketHighlightForeground5",
      "Foreground color of brackets (5). Requires enabling bracket pair colorization."
    )
  );
  registerColor(
    "editorBracketHighlight.foreground6",
    "#00000000",
    localize(
      "editorBracketHighlightForeground6",
      "Foreground color of brackets (6). Requires enabling bracket pair colorization."
    )
  );
  registerColor(
    "editorBracketHighlight.unexpectedBracket.foreground",
    {
      dark: new Color(new RGBA(255, 18, 18, 0.8)),
      light: new Color(new RGBA(255, 18, 18, 0.8)),
      hcDark: new Color(new RGBA(255, 50, 50, 1)),
      hcLight: "#B5200D",
    },
    localize(
      "editorBracketHighlightUnexpectedBracketForeground",
      "Foreground color of unexpected brackets."
    )
  );
  registerColor(
    "editorBracketPairGuide.background1",
    "#00000000",
    localize(
      "editorBracketPairGuide.background1",
      "Background color of inactive bracket pair guides (1). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.background2",
    "#00000000",
    localize(
      "editorBracketPairGuide.background2",
      "Background color of inactive bracket pair guides (2). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.background3",
    "#00000000",
    localize(
      "editorBracketPairGuide.background3",
      "Background color of inactive bracket pair guides (3). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.background4",
    "#00000000",
    localize(
      "editorBracketPairGuide.background4",
      "Background color of inactive bracket pair guides (4). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.background5",
    "#00000000",
    localize(
      "editorBracketPairGuide.background5",
      "Background color of inactive bracket pair guides (5). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.background6",
    "#00000000",
    localize(
      "editorBracketPairGuide.background6",
      "Background color of inactive bracket pair guides (6). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.activeBackground1",
    "#00000000",
    localize(
      "editorBracketPairGuide.activeBackground1",
      "Background color of active bracket pair guides (1). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.activeBackground2",
    "#00000000",
    localize(
      "editorBracketPairGuide.activeBackground2",
      "Background color of active bracket pair guides (2). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.activeBackground3",
    "#00000000",
    localize(
      "editorBracketPairGuide.activeBackground3",
      "Background color of active bracket pair guides (3). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.activeBackground4",
    "#00000000",
    localize(
      "editorBracketPairGuide.activeBackground4",
      "Background color of active bracket pair guides (4). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.activeBackground5",
    "#00000000",
    localize(
      "editorBracketPairGuide.activeBackground5",
      "Background color of active bracket pair guides (5). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorBracketPairGuide.activeBackground6",
    "#00000000",
    localize(
      "editorBracketPairGuide.activeBackground6",
      "Background color of active bracket pair guides (6). Requires enabling bracket pair guides."
    )
  );
  registerColor(
    "editorUnicodeHighlight.border",
    dark3,
    localize("editorUnicodeHighlight.border", "Border color used to highlight unicode characters.")
  );
  registerColor(
    "editorUnicodeHighlight.background",
    editorWarningBackground,
    localize(
      "editorUnicodeHighlight.background",
      "Background color used to highlight unicode characters."
    )
  );
  (function (participant) {
    themingRegistry.themingParticipants.push(participant);
    themingRegistry.onThemingParticipantAddedEmitter.fire(participant);
    return new FunctionDisposable(() => {
      var index = themingRegistry.themingParticipants.indexOf(participant);
      themingRegistry.themingParticipants.splice(index, 1);
    });
  })((theme, collector) => {
    var color = theme.getColor(background2);
    if (
      (color = (theme = theme.getColor(editorLineHighlight)) && theme.rgba.a !== 0 ? theme : color)
    ) {
      collector.addRule(`.monaco-editor .inputarea.ime-input { background-color: ${color}; }`);
    }
  });
  TAB_ACTIVE_BACKGROUND = registerColor(
    "tab.activeBackground",
    background2,
    localize(
      "tabActiveBackground",
      "Active tab background color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveBackground",
    TAB_ACTIVE_BACKGROUND,
    localize(
      "tabUnfocusedActiveBackground",
      "Active tab background color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_INACTIVE_BACKGROUND = registerColor(
    "tab.inactiveBackground",
    {
      dark: "#2D2D2D",
      light: "#ECECEC",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabInactiveBackground",
      "Inactive tab background color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedInactiveBackground",
    TAB_INACTIVE_BACKGROUND,
    localize(
      "tabUnfocusedInactiveBackground",
      "Inactive tab background color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_ACTIVE_FOREGROUND_2 = registerColor(
    "tab.activeForeground",
    {
      dark: Color.white,
      light: "#333333",
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabActiveForeground",
      "Active tab foreground color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_INACTIVE_FOREGROUND = registerColor(
    "tab.inactiveForeground",
    {
      dark: transparent(TAB_ACTIVE_FOREGROUND_2, 0.5),
      light: transparent(TAB_ACTIVE_FOREGROUND_2, 0.7),
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabInactiveForeground",
      "Inactive tab foreground color in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveForeground",
    {
      dark: transparent(TAB_ACTIVE_FOREGROUND_2, 0.5),
      light: transparent(TAB_ACTIVE_FOREGROUND_2, 0.7),
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabUnfocusedActiveForeground",
      "Active tab foreground color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedInactiveForeground",
    {
      dark: transparent(TAB_INACTIVE_FOREGROUND, 0.5),
      light: transparent(TAB_INACTIVE_FOREGROUND, 0.5),
      hcDark: Color.white,
      hcLight: "#292929",
    },
    localize(
      "tabUnfocusedInactiveForeground",
      "Inactive tab foreground color in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_HOVER_BACKGROUND = registerColor(
    "tab.hoverBackground",
    null,
    localize(
      "tabHoverBackground",
      "Tab background color when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedHoverBackground",
    {
      dark: transparent(TAB_HOVER_BACKGROUND, 0.5),
      light: transparent(TAB_HOVER_BACKGROUND, 0.7),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabUnfocusedHoverBackground",
      "Tab background color in an unfocused group when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_HOVER_FOREGROUND = registerColor(
    "tab.hoverForeground",
    null,
    localize(
      "tabHoverForeground",
      "Tab foreground color when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedHoverForeground",
    {
      dark: transparent(TAB_HOVER_FOREGROUND, 0.5),
      light: transparent(TAB_HOVER_FOREGROUND, 0.5),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabUnfocusedHoverForeground",
      "Tab foreground color in an unfocused group when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.border",
    {
      dark: "#252526",
      light: "#F3F3F3",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "tabBorder",
      "Border to separate tabs from each other. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.lastPinnedBorder",
    {
      dark: dark8,
      light: dark8,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "lastPinnedTabBorder",
      "Border to separate pinned tabs from other tabs. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_ACTIVE_BORDER = registerColor(
    "tab.activeBorder",
    null,
    localize(
      "tabActiveBorder",
      "Border on the bottom of an active tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveBorder",
    {
      dark: transparent(TAB_ACTIVE_BORDER, 0.5),
      light: transparent(TAB_ACTIVE_BORDER, 0.7),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabActiveUnfocusedBorder",
      "Border on the bottom of an active tab in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_ACTIVE_BORDER_TOP = registerColor(
    "tab.activeBorderTop",
    {
      dark: null,
      light: null,
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "tabActiveBorderTop",
      "Border to the top of an active tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveBorderTop",
    {
      dark: transparent(TAB_ACTIVE_BORDER_TOP, 0.5),
      light: transparent(TAB_ACTIVE_BORDER_TOP, 0.7),
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "tabActiveUnfocusedBorderTop",
      "Border to the top of an active tab in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.selectedBorderTop",
    TAB_ACTIVE_BORDER_TOP,
    localize(
      "tabSelectedBorderTop",
      "Border to the top of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.selectedBackground",
    TAB_ACTIVE_BACKGROUND,
    localize(
      "tabSelectedBackground",
      "Background of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.selectedForeground",
    TAB_ACTIVE_FOREGROUND_2,
    localize(
      "tabSelectedForeground",
      "Foreground of a selected tab. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_HOVER_BORDER = registerColor(
    "tab.hoverBorder",
    null,
    localize(
      "tabHoverBorder",
      "Border to highlight tabs when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedHoverBorder",
    {
      dark: transparent(TAB_HOVER_BORDER, 0.5),
      light: transparent(TAB_HOVER_BORDER, 0.7),
      hcDark: null,
      hcLight: hcLight,
    },
    localize(
      "tabUnfocusedHoverBorder",
      "Border to highlight tabs in an unfocused group when hovering. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.dragAndDropBorder",
    {
      dark: TAB_ACTIVE_FOREGROUND_2,
      light: TAB_ACTIVE_FOREGROUND_2,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize(
      "tabDragAndDropBorder",
      "Border between tabs to indicate that a tab can be inserted between two tabs. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_ACTIVE_MODIFIED_BORDER = registerColor(
    "tab.activeModifiedBorder",
    {
      dark: "#3399CC",
      light: "#33AAEE",
      hcDark: null,
      hcLight: hcLight,
    },
    localize(
      "tabActiveModifiedBorder",
      "Border on the top of modified active tabs in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  TAB_INACTIVE_MODIFIED_BORDER = registerColor(
    "tab.inactiveModifiedBorder",
    {
      dark: transparent(TAB_ACTIVE_MODIFIED_BORDER, 0.5),
      light: transparent(TAB_ACTIVE_MODIFIED_BORDER, 0.5),
      hcDark: Color.white,
      hcLight: hcLight,
    },
    localize(
      "tabInactiveModifiedBorder",
      "Border on the top of modified inactive tabs in an active group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedActiveModifiedBorder",
    {
      dark: transparent(TAB_ACTIVE_MODIFIED_BORDER, 0.5),
      light: transparent(TAB_ACTIVE_MODIFIED_BORDER, 0.7),
      hcDark: Color.white,
      hcLight: hcLight,
    },
    localize(
      "unfocusedActiveModifiedBorder",
      "Border on the top of modified active tabs in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "tab.unfocusedInactiveModifiedBorder",
    {
      dark: transparent(TAB_INACTIVE_MODIFIED_BORDER, 0.5),
      light: transparent(TAB_INACTIVE_MODIFIED_BORDER, 0.5),
      hcDark: Color.white,
      hcLight: hcLight,
    },
    localize(
      "unfocusedINactiveModifiedBorder",
      "Border on the top of modified inactive tabs in an unfocused group. Tabs are the containers for editors in the editor area. Multiple tabs can be opened in one editor group. There can be multiple editor groups."
    )
  );
  registerColor(
    "editorPane.background",
    background2,
    localize(
      "editorPaneBackground",
      "Background color of the editor pane visible on the left and right side of the centered editor layout."
    )
  );
  registerColor(
    "editorGroup.emptyBackground",
    null,
    localize(
      "editorGroupEmptyBackground",
      "Background color of an empty editor group. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroup.focusedEmptyBorder",
    {
      dark: null,
      light: null,
      hcDark: hcDark2,
      hcLight: hcDark2,
    },
    localize(
      "editorGroupFocusedEmptyBorder",
      "Border color of an empty editor group that is focused. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroupHeader.tabsBackground",
    {
      dark: "#252526",
      light: "#F3F3F3",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "tabsContainerBackground",
      "Background color of the editor group title header when tabs are enabled. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroupHeader.tabsBorder",
    null,
    localize(
      "tabsContainerBorder",
      "Border color of the editor group title header when tabs are enabled. Editor groups are the containers of editors."
    )
  );
  registerColor(
    "editorGroupHeader.noTabsBackground",
    background2,
    localize(
      "editorGroupHeaderBackground",
      'Background color of the editor group title header when (`"workbench.editor.showTabs": "single"`). Editor groups are the containers of editors.'
    )
  );
  registerColor(
    "editorGroupHeader.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "editorTitleContainerBorder",
      "Border color of the editor group title header. Editor groups are the containers of editors."
    )
  );
  EDITOR_GROUP_BORDER = registerColor(
    "editorGroup.border",
    {
      dark: "#444444",
      light: "#E7E7E7",
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "editorGroupBorder",
      "Color to separate multiple editor groups from each other. Editor groups are the containers of editors."
    )
  );
  EDITOR_GROUP_DROP_BACKGROUND = registerColor(
    "editorGroup.dropBackground",
    {
      dark: Color.fromHex("#53595D").transparent(0.5),
      light: Color.fromHex("#2677CB").transparent(0.18),
      hcDark: null,
      hcLight: Color.fromHex("#0F4A85").transparent(0.5),
    },
    localize(
      "editorDragAndDropBackground",
      "Background color when dragging editors around. The color should have transparency so that the editor contents can still shine through."
    )
  );
  registerColor(
    "editorGroup.dropIntoPromptForeground",
    editorWidgetForeground,
    localize(
      "editorDropIntoPromptForeground",
      "Foreground color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor."
    )
  );
  registerColor(
    "editorGroup.dropIntoPromptBackground",
    hcDark4,
    localize(
      "editorDropIntoPromptBackground",
      "Background color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor."
    )
  );
  registerColor(
    "editorGroup.dropIntoPromptBorder",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "editorDropIntoPromptBorder",
      "Border color of text shown over editors when dragging files. This text informs the user that they can hold shift to drop into the editor."
    )
  );
  registerColor(
    "sideBySideEditor.horizontalBorder",
    EDITOR_GROUP_BORDER,
    localize(
      "sideBySideEditor.horizontalBorder",
      "Color to separate two editors from each other when shown side by side in an editor group from top to bottom."
    )
  );
  registerColor(
    "sideBySideEditor.verticalBorder",
    EDITOR_GROUP_BORDER,
    localize(
      "sideBySideEditor.verticalBorder",
      "Color to separate two editors from each other when shown side by side in an editor group from left to right."
    )
  );
  OUTPUT_VIEW_BACKGROUND = registerColor(
    "outputView.background",
    null,
    localize("outputViewBackground", "Output view background color.")
  );
  registerColor(
    "outputViewStickyScroll.background",
    OUTPUT_VIEW_BACKGROUND,
    localize("outputViewStickyScrollBackground", "Output view sticky scroll background color.")
  );
  registerColor(
    "banner.background",
    {
      dark: dark7,
      light: darken(dark7, 0.3),
      hcDark: dark7,
      hcLight: dark7,
    },
    localize(
      "banner.background",
      "Banner background color. The banner is shown under the title bar of the window."
    )
  );
  registerColor(
    "banner.foreground",
    listActiveSelectionForeground,
    localize(
      "banner.foreground",
      "Banner foreground color. The banner is shown under the title bar of the window."
    )
  );
  registerColor(
    "banner.iconForeground",
    dark4,
    localize(
      "banner.iconForeground",
      "Banner icon color. The banner is shown under the title bar of the window."
    )
  );
  STATUS_BAR_FOREGROUND = registerColor(
    "statusBar.foreground",
    {
      dark: "#FFFFFF",
      light: "#FFFFFF",
      hcDark: "#FFFFFF",
      hcLight: hcLight2,
    },
    localize(
      "statusBarForeground",
      "Status bar foreground color when a workspace or folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.noFolderForeground",
    STATUS_BAR_FOREGROUND,
    localize(
      "statusBarNoFolderForeground",
      "Status bar foreground color when no folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.background",
    {
      dark: "#007ACC",
      light: "#007ACC",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "statusBarBackground",
      "Status bar background color when a workspace or folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.noFolderBackground",
    {
      dark: "#68217A",
      light: "#68217A",
      hcDark: null,
      hcLight: null,
    },
    localize(
      "statusBarNoFolderBackground",
      "Status bar background color when no folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  STATUS_BAR_BORDER_2 = registerColor(
    "statusBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "statusBarBorder",
      "Status bar border color separating to the sidebar and editor. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.focusBorder",
    {
      dark: STATUS_BAR_FOREGROUND,
      light: STATUS_BAR_FOREGROUND,
      hcDark: null,
      hcLight: STATUS_BAR_FOREGROUND,
    },
    localize(
      "statusBarFocusBorder",
      "Status bar border color when focused on keyboard navigation. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBar.noFolderBorder",
    STATUS_BAR_BORDER_2,
    localize(
      "statusBarNoFolderBorder",
      "Status bar border color separating to the sidebar and editor when no folder is opened. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.activeBackground",
    {
      dark: Color.white.transparent(0.18),
      light: Color.white.transparent(0.18),
      hcDark: Color.white.transparent(0.18),
      hcLight: Color.black.transparent(0.18),
    },
    localize(
      "statusBarItemActiveBackground",
      "Status bar item background color when clicking. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.focusBorder",
    {
      dark: STATUS_BAR_FOREGROUND,
      light: STATUS_BAR_FOREGROUND,
      hcDark: null,
      hcLight: hcDark,
    },
    localize(
      "statusBarItemFocusBorder",
      "Status bar item border color when focused on keyboard navigation. The status bar is shown in the bottom of the window."
    )
  );
  STATUS_BAR_ITEM_HOVER_BACKGROUND = registerColor(
    "statusBarItem.hoverBackground",
    {
      dark: Color.white.transparent(0.12),
      light: Color.black.transparent(0.12),
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize(
      "statusBarItemHoverBackground",
      "Status bar item background color when hovering. The status bar is shown in the bottom of the window."
    )
  );
  STATUS_BAR_ITEM_HOVER_FOREGROUND_2 = registerColor(
    "statusBarItem.hoverForeground",
    STATUS_BAR_FOREGROUND,
    localize(
      "statusBarItemHoverForeground",
      "Status bar item foreground color when hovering. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.compactHoverBackground",
    {
      dark: Color.white.transparent(0.12),
      light: Color.black.transparent(0.12),
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize(
      "statusBarItemCompactHoverBackground",
      "Status bar item background color when hovering an item that contains two hovers. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentForeground",
    STATUS_BAR_FOREGROUND,
    localize(
      "statusBarProminentItemForeground",
      "Status bar prominent items foreground color. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentBackground",
    Color.black.transparent(0.5),
    localize(
      "statusBarProminentItemBackground",
      "Status bar prominent items background color. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND_2,
    localize(
      "statusBarProminentItemHoverForeground",
      "Status bar prominent items foreground color when hovering. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.prominentHoverBackground",
    STATUS_BAR_ITEM_HOVER_BACKGROUND,
    localize(
      "statusBarProminentItemHoverBackground",
      "Status bar prominent items background color when hovering. Prominent items stand out from other status bar entries to indicate importance. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorBackground",
    {
      dark: darken(errorForeground, 0.4),
      light: darken(errorForeground, 0.4),
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "statusBarErrorItemBackground",
      "Status bar error items background color. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorForeground",
    Color.white,
    localize(
      "statusBarErrorItemForeground",
      "Status bar error items foreground color. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND_2,
    localize(
      "statusBarErrorItemHoverForeground",
      "Status bar error items foreground color when hovering. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.errorHoverBackground",
    STATUS_BAR_ITEM_HOVER_BACKGROUND,
    localize(
      "statusBarErrorItemHoverBackground",
      "Status bar error items background color when hovering. Error items stand out from other status bar entries to indicate error conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningBackground",
    {
      dark: darken(dark3, 0.4),
      light: darken(dark3, 0.4),
      hcDark: null,
      hcLight: "#895503",
    },
    localize(
      "statusBarWarningItemBackground",
      "Status bar warning items background color. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningForeground",
    Color.white,
    localize(
      "statusBarWarningItemForeground",
      "Status bar warning items foreground color. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND_2,
    localize(
      "statusBarWarningItemHoverForeground",
      "Status bar warning items foreground color when hovering. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "statusBarItem.warningHoverBackground",
    STATUS_BAR_ITEM_HOVER_BACKGROUND,
    localize(
      "statusBarWarningItemHoverBackground",
      "Status bar warning items background color when hovering. Warning items stand out from other status bar entries to indicate warning conditions. The status bar is shown in the bottom of the window."
    )
  );
  registerColor(
    "activityBar.background",
    {
      dark: "#333333",
      light: "#2C2C2C",
      hcDark: "#000000",
      hcLight: "#FFFFFF",
    },
    localize(
      "activityBarBackground",
      "Activity bar background color. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  ACTIVITY_BAR_FOREGROUND = registerColor(
    "activityBar.foreground",
    {
      dark: Color.white,
      light: Color.white,
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarForeground",
      "Activity bar item foreground color when it is active. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.inactiveForeground",
    {
      dark: transparent(ACTIVITY_BAR_FOREGROUND, 0.4),
      light: transparent(ACTIVITY_BAR_FOREGROUND, 0.4),
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarInActiveForeground",
      "Activity bar item foreground color when it is inactive. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "activityBarBorder",
      "Activity bar border color separating to the side bar. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.activeBorder",
    {
      dark: ACTIVITY_BAR_FOREGROUND,
      light: ACTIVITY_BAR_FOREGROUND,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "activityBarActiveBorder",
      "Activity bar border color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.activeFocusBorder",
    {
      dark: null,
      light: null,
      hcDark: null,
      hcLight: "#B5200D",
    },
    localize(
      "activityBarActiveFocusBorder",
      "Activity bar focus border color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.activeBackground",
    null,
    localize(
      "activityBarActiveBackground",
      "Activity bar background color for the active item. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBar.dropBorder",
    {
      dark: ACTIVITY_BAR_FOREGROUND,
      light: ACTIVITY_BAR_FOREGROUND,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "activityBarDragAndDropBorder",
      "Drag and drop feedback color for the activity bar items. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  ACTIVITY_BAR_BADGE_BACKGROUND = registerColor(
    "activityBarBadge.background",
    {
      dark: "#007ACC",
      light: "#007ACC",
      hcDark: "#000000",
      hcLight: "#0F4A85",
    },
    localize(
      "activityBarBadgeBackground",
      "Activity notification badge background color. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  ACTIVITY_BAR_BADGE_FOREGROUND = registerColor(
    "activityBarBadge.foreground",
    Color.white,
    localize(
      "activityBarBadgeForeground",
      "Activity notification badge foreground color. The activity bar is showing on the far left or right and allows to switch between views of the side bar."
    )
  );
  ACTIVITY_BAR_TOP_FOREGROUND_2 = registerColor(
    "activityBarTop.foreground",
    {
      dark: "#E7E7E7",
      light: "#424242",
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarTop",
      "Active foreground color of the item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.activeBorder",
    {
      dark: ACTIVITY_BAR_TOP_FOREGROUND_2,
      light: ACTIVITY_BAR_TOP_FOREGROUND_2,
      hcDark: hcLight,
      hcLight: "#B5200D",
    },
    localize(
      "activityBarTopActiveFocusBorder",
      "Focus border color for the active item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.activeBackground",
    null,
    localize(
      "activityBarTopActiveBackground",
      "Background color for the active item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.inactiveForeground",
    {
      dark: transparent(ACTIVITY_BAR_TOP_FOREGROUND_2, 0.6),
      light: transparent(ACTIVITY_BAR_TOP_FOREGROUND_2, 0.75),
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "activityBarTopInActiveForeground",
      "Inactive foreground color of the item in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.dropBorder",
    ACTIVITY_BAR_TOP_FOREGROUND_2,
    localize(
      "activityBarTopDragAndDropBorder",
      "Drag and drop feedback color for the items in the Activity bar when it is on top / bottom. The activity allows to switch between views of the side bar."
    )
  );
  registerColor(
    "activityBarTop.background",
    null,
    localize(
      "activityBarTopBackground",
      "Background color of the activity bar when set to top / bottom."
    )
  );
  PANEL_BACKGROUND_2 = registerColor(
    "panel.background",
    background2,
    localize(
      "panelBackground",
      "Panel background color. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  hcDark9 = registerColor(
    "panel.border",
    {
      dark: Color.fromHex("#808080").transparent(0.35),
      light: Color.fromHex("#808080").transparent(0.35),
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "panelBorder",
      "Panel border color to separate the panel from the editor. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitle.border",
    {
      dark: null,
      light: null,
      hcDark: hcDark9,
      hcLight: hcDark9,
    },
    localize(
      "panelTitleBorder",
      "Panel title border color on the bottom, separating the title from the views. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  PANEL_ACTIVE_TITLE_FOREGROUND_2 = registerColor(
    "panelTitle.activeForeground",
    {
      dark: "#E7E7E7",
      light: "#424242",
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "panelActiveTitleForeground",
      "Title color for the active panel. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitle.inactiveForeground",
    {
      dark: transparent(PANEL_ACTIVE_TITLE_FOREGROUND_2, 0.6),
      light: transparent(PANEL_ACTIVE_TITLE_FOREGROUND_2, 0.75),
      hcDark: Color.white,
      hcLight: hcLight2,
    },
    localize(
      "panelInactiveTitleForeground",
      "Title color for the inactive panel. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitle.activeBorder",
    {
      dark: PANEL_ACTIVE_TITLE_FOREGROUND_2,
      light: PANEL_ACTIVE_TITLE_FOREGROUND_2,
      hcDark: hcLight,
      hcLight: "#B5200D",
    },
    localize(
      "panelActiveTitleBorder",
      "Border color for the active panel title. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitleBadge.background",
    ACTIVITY_BAR_BADGE_BACKGROUND,
    localize(
      "panelTitleBadgeBackground",
      "Panel title badge background color. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelTitleBadge.foreground",
    ACTIVITY_BAR_BADGE_FOREGROUND,
    localize(
      "panelTitleBadgeForeground",
      "Panel title badge foreground color. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelInput.border",
    {
      dark: dark6,
      light: Color.fromHex("#ddd"),
      hcDark: dark6,
      hcLight: dark6,
    },
    localize("panelInputBorder", "Input box border for inputs in the panel.")
  );
  registerColor(
    "panel.dropBorder",
    PANEL_ACTIVE_TITLE_FOREGROUND_2,
    localize(
      "panelDragAndDropBorder",
      "Drag and drop feedback color for the panel titles. Panels are shown below the editor area and contain views like output and integrated terminal."
    )
  );
  registerColor(
    "panelSection.dropBackground",
    EDITOR_GROUP_DROP_BACKGROUND,
    localize(
      "panelSectionDragAndDropBackground",
      "Drag and drop feedback color for the panel sections. The color should have transparency so that the panel sections can still shine through. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSectionHeader.background",
    {
      dark: Color.fromHex("#808080").transparent(0.2),
      light: Color.fromHex("#808080").transparent(0.2),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "panelSectionHeaderBackground",
      "Panel section header background color. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSectionHeader.foreground",
    null,
    localize(
      "panelSectionHeaderForeground",
      "Panel section header foreground color. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSectionHeader.border",
    hcLight,
    localize(
      "panelSectionHeaderBorder",
      "Panel section header border color used when multiple views are stacked vertically in the panel. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelSection.border",
    hcDark9,
    localize(
      "panelSectionBorder",
      "Panel section border color used when multiple views are stacked horizontally in the panel. Panels are shown below the editor area and contain views like output and integrated terminal. Panel sections are views nested within the panels."
    )
  );
  registerColor(
    "panelStickyScroll.background",
    PANEL_BACKGROUND_2,
    localize("panelStickyScrollBackground", "Background color of sticky scroll in the panel.")
  );
  registerColor(
    "panelStickyScroll.border",
    null,
    localize("panelStickyScrollBorder", "Border color of sticky scroll in the panel.")
  );
  registerColor(
    "panelStickyScroll.shadow",
    scrollbarShadow,
    localize("panelStickyScrollShadow", "Shadow color of sticky scroll in the panel.")
  );
  registerColor(
    "profileBadge.background",
    {
      dark: "#4D4D4D",
      light: "#C4C4C4",
      hcDark: Color.white,
      hcLight: Color.black,
    },
    localize(
      "profileBadgeBackground",
      "Profile badge background color. The profile badge shows on top of the settings gear icon in the activity bar."
    )
  );
  registerColor(
    "profileBadge.foreground",
    {
      dark: Color.white,
      light: "#333333",
      hcDark: Color.black,
      hcLight: Color.white,
    },
    localize(
      "profileBadgeForeground",
      "Profile badge foreground color. The profile badge shows on top of the settings gear icon in the activity bar."
    )
  );
  registerColor(
    "statusBarItem.remoteBackground",
    ACTIVITY_BAR_BADGE_BACKGROUND,
    localize(
      "statusBarItemRemoteBackground",
      "Background color for the remote indicator on the status bar."
    )
  );
  STATUS_BAR_ITEM_REMOTE_FOREGROUND = registerColor(
    "statusBarItem.remoteForeground",
    ACTIVITY_BAR_BADGE_FOREGROUND,
    localize(
      "statusBarItemRemoteForeground",
      "Foreground color for the remote indicator on the status bar."
    )
  );
  registerColor(
    "statusBarItem.remoteHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND_2,
    localize(
      "statusBarRemoteItemHoverForeground",
      "Foreground color for the remote indicator on the status bar when hovering."
    )
  );
  registerColor(
    "statusBarItem.remoteHoverBackground",
    {
      dark: STATUS_BAR_ITEM_HOVER_BACKGROUND,
      light: STATUS_BAR_ITEM_HOVER_BACKGROUND,
      hcDark: STATUS_BAR_ITEM_HOVER_BACKGROUND,
      hcLight: null,
    },
    localize(
      "statusBarRemoteItemHoverBackground",
      "Background color for the remote indicator on the status bar when hovering."
    )
  );
  registerColor(
    "statusBarItem.offlineBackground",
    "#6c1717",
    localize(
      "statusBarItemOfflineBackground",
      "Status bar item background color when the workbench is offline."
    )
  );
  registerColor(
    "statusBarItem.offlineForeground",
    STATUS_BAR_ITEM_REMOTE_FOREGROUND,
    localize(
      "statusBarItemOfflineForeground",
      "Status bar item foreground color when the workbench is offline."
    )
  );
  registerColor(
    "statusBarItem.offlineHoverForeground",
    STATUS_BAR_ITEM_HOVER_FOREGROUND_2,
    localize(
      "statusBarOfflineItemHoverForeground",
      "Status bar item foreground hover color when the workbench is offline."
    )
  );
  registerColor(
    "statusBarItem.offlineHoverBackground",
    {
      dark: STATUS_BAR_ITEM_HOVER_BACKGROUND,
      light: STATUS_BAR_ITEM_HOVER_BACKGROUND,
      hcDark: STATUS_BAR_ITEM_HOVER_BACKGROUND,
      hcLight: null,
    },
    localize(
      "statusBarOfflineItemHoverBackground",
      "Status bar item background hover color when the workbench is offline."
    )
  );
  registerColor(
    "extensionBadge.remoteBackground",
    ACTIVITY_BAR_BADGE_BACKGROUND,
    localize(
      "extensionBadge.remoteBackground",
      "Background color for the remote badge in the extensions view."
    )
  );
  registerColor(
    "extensionBadge.remoteForeground",
    ACTIVITY_BAR_BADGE_FOREGROUND,
    localize(
      "extensionBadge.remoteForeground",
      "Foreground color for the remote badge in the extensions view."
    )
  );
  SIDE_BAR_BACKGROUND = registerColor(
    "sideBar.background",
    {
      dark: "#252526",
      light: "#F3F3F3",
      hcDark: "#000000",
      hcLight: "#FFFFFF",
    },
    localize(
      "sideBarBackground",
      "Side bar background color. The side bar is the container for views like explorer and search."
    )
  );
  SIDE_BAR_FOREGROUND = registerColor(
    "sideBar.foreground",
    null,
    localize(
      "sideBarForeground",
      "Side bar foreground color. The side bar is the container for views like explorer and search."
    )
  );
  SIDE_BAR_BORDER = registerColor(
    "sideBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "sideBarBorder",
      "Side bar border color on the side separating to the editor. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBarTitle.background",
    SIDE_BAR_BACKGROUND,
    localize(
      "sideBarTitleBackground",
      "Side bar title background color. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBarTitle.foreground",
    SIDE_BAR_FOREGROUND,
    localize(
      "sideBarTitleForeground",
      "Side bar title foreground color. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBarTitle.border",
    {
      dark: null,
      light: null,
      hcDark: SIDE_BAR_BORDER,
      hcLight: SIDE_BAR_BORDER,
    },
    localize(
      "sideBarTitleBorder",
      "Side bar title border color on the bottom, separating the title from the views. The side bar is the container for views like explorer and search."
    )
  );
  registerColor(
    "sideBar.dropBackground",
    EDITOR_GROUP_DROP_BACKGROUND,
    localize(
      "sideBarDragAndDropBackground",
      "Drag and drop feedback color for the side bar sections. The color should have transparency so that the side bar sections can still shine through. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  registerColor(
    "sideBarSectionHeader.background",
    {
      dark: Color.fromHex("#808080").transparent(0.2),
      light: Color.fromHex("#808080").transparent(0.2),
      hcDark: null,
      hcLight: null,
    },
    localize(
      "sideBarSectionHeaderBackground",
      "Side bar section header background color. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  registerColor(
    "sideBarSectionHeader.foreground",
    SIDE_BAR_FOREGROUND,
    localize(
      "sideBarSectionHeaderForeground",
      "Side bar section header foreground color. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  SIDE_BAR_SECTION_HEADER_BORDER = registerColor(
    "sideBarSectionHeader.border",
    hcLight,
    localize(
      "sideBarSectionHeaderBorder",
      "Side bar section header border color. The side bar is the container for views like explorer and search. Side bar sections are views nested within the side bar."
    )
  );
  registerColor(
    "sideBarActivityBarTop.border",
    SIDE_BAR_SECTION_HEADER_BORDER,
    localize(
      "sideBarActivityBarTopBorder",
      "Border color between the activity bar at the top/bottom and the views."
    )
  );
  registerColor(
    "sideBarStickyScroll.background",
    SIDE_BAR_BACKGROUND,
    localize("sideBarStickyScrollBackground", "Background color of sticky scroll in the side bar.")
  );
  registerColor(
    "sideBarStickyScroll.border",
    null,
    localize("sideBarStickyScrollBorder", "Border color of sticky scroll in the side bar.")
  );
  registerColor(
    "sideBarStickyScroll.shadow",
    scrollbarShadow,
    localize("sideBarStickyScrollShadow", "Shadow color of sticky scroll in the side bar.")
  );
  TITLE_BAR_ACTIVE_FOREGROUND = registerColor(
    "titleBar.activeForeground",
    {
      dark: "#CCCCCC",
      light: "#333333",
      hcDark: "#FFFFFF",
      hcLight: "#292929",
    },
    localize("titleBarActiveForeground", "Title bar foreground when the window is active.")
  );
  TITLE_BAR_INACTIVE_FOREGROUND_2 = registerColor(
    "titleBar.inactiveForeground",
    {
      dark: transparent(TITLE_BAR_ACTIVE_FOREGROUND, 0.6),
      light: transparent(TITLE_BAR_ACTIVE_FOREGROUND, 0.6),
      hcDark: null,
      hcLight: "#292929",
    },
    localize("titleBarInactiveForeground", "Title bar foreground when the window is inactive.")
  );
  TITLE_BAR_ACTIVE_BACKGROUND_2 = registerColor(
    "titleBar.activeBackground",
    {
      dark: "#3C3C3C",
      light: "#DDDDDD",
      hcDark: "#000000",
      hcLight: "#FFFFFF",
    },
    localize("titleBarActiveBackground", "Title bar background when the window is active.")
  );
  registerColor(
    "titleBar.inactiveBackground",
    {
      dark: transparent(TITLE_BAR_ACTIVE_BACKGROUND_2, 0.6),
      light: transparent(TITLE_BAR_ACTIVE_BACKGROUND_2, 0.6),
      hcDark: null,
      hcLight: null,
    },
    localize("titleBarInactiveBackground", "Title bar background when the window is inactive.")
  );
  registerColor(
    "titleBar.border",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize("titleBarBorder", "Title bar border color.")
  );
  MENUBAR_SELECTION_FOREGROUND = registerColor(
    "menubar.selectionForeground",
    TITLE_BAR_ACTIVE_FOREGROUND,
    localize(
      "menubarSelectionForeground",
      "Foreground color of the selected menu item in the menubar."
    )
  );
  MENUBAR_SELECTION_BACKGROUND_2 = registerColor(
    "menubar.selectionBackground",
    {
      dark: dark5,
      light: dark5,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "menubarSelectionBackground",
      "Background color of the selected menu item in the menubar."
    )
  );
  registerColor(
    "menubar.selectionBorder",
    {
      dark: null,
      light: null,
      hcDark: hcDark,
      hcLight: hcDark,
    },
    localize("menubarSelectionBorder", "Border color of the selected menu item in the menubar.")
  );
  registerColor(
    "commandCenter.foreground",
    TITLE_BAR_ACTIVE_FOREGROUND,
    localize("commandCenter-foreground", "Foreground color of the command center"),
    false
  );
  registerColor(
    "commandCenter.activeForeground",
    MENUBAR_SELECTION_FOREGROUND,
    localize("commandCenter-activeForeground", "Active foreground color of the command center"),
    false
  );
  registerColor(
    "commandCenter.inactiveForeground",
    TITLE_BAR_INACTIVE_FOREGROUND_2,
    localize(
      "commandCenter-inactiveForeground",
      "Foreground color of the command center when the window is inactive"
    ),
    false
  );
  registerColor(
    "commandCenter.background",
    {
      dark: Color.white.transparent(0.05),
      hcDark: null,
      light: Color.black.transparent(0.05),
      hcLight: null,
    },
    localize("commandCenter-background", "Background color of the command center"),
    false
  );
  registerColor(
    "commandCenter.activeBackground",
    {
      dark: Color.white.transparent(0.08),
      hcDark: MENUBAR_SELECTION_BACKGROUND_2,
      light: Color.black.transparent(0.08),
      hcLight: MENUBAR_SELECTION_BACKGROUND_2,
    },
    localize("commandCenter-activeBackground", "Active background color of the command center"),
    false
  );
  registerColor(
    "commandCenter.border",
    {
      dark: transparent(TITLE_BAR_ACTIVE_FOREGROUND, 0.2),
      hcDark: hcLight,
      light: transparent(TITLE_BAR_ACTIVE_FOREGROUND, 0.2),
      hcLight: hcLight,
    },
    localize("commandCenter-border", "Border color of the command center"),
    false
  );
  registerColor(
    "commandCenter.activeBorder",
    {
      dark: transparent(TITLE_BAR_ACTIVE_FOREGROUND, 0.3),
      hcDark: TITLE_BAR_ACTIVE_FOREGROUND,
      light: transparent(TITLE_BAR_ACTIVE_FOREGROUND, 0.3),
      hcLight: TITLE_BAR_ACTIVE_FOREGROUND,
    },
    localize("commandCenter-activeBorder", "Active border color of the command center"),
    false
  );
  registerColor(
    "commandCenter.inactiveBorder",
    transparent(TITLE_BAR_INACTIVE_FOREGROUND_2, 0.25),
    localize(
      "commandCenter-inactiveBorder",
      "Border color of the command center when the window is inactive"
    ),
    false
  );
  registerColor(
    "notificationCenter.border",
    {
      dark: dark,
      light: dark,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "notificationCenterBorder",
      "Notifications center border color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationToast.border",
    {
      dark: dark,
      light: dark,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "notificationToastBorder",
      "Notification toast border color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notifications.foreground",
    editorWidgetForeground,
    localize(
      "notificationsForeground",
      "Notifications foreground color. Notifications slide in from the bottom right of the window."
    )
  );
  NOTIFICATIONS_BACKGROUND = registerColor(
    "notifications.background",
    hcDark4,
    localize(
      "notificationsBackground",
      "Notifications background color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationLink.foreground",
    textLinkForeground,
    localize(
      "notificationsLink",
      "Notification links foreground color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationCenterHeader.foreground",
    null,
    localize(
      "notificationCenterHeaderForeground",
      "Notifications center header foreground color. Notifications slide in from the bottom right of the window."
    )
  );
  NOTIFICATIONS_CENTER_HEADER_BACKGROUND = registerColor(
    "notificationCenterHeader.background",
    {
      dark: lighten(NOTIFICATIONS_BACKGROUND, 0.3),
      light: darken(NOTIFICATIONS_BACKGROUND, 0.05),
      hcDark: NOTIFICATIONS_BACKGROUND,
      hcLight: NOTIFICATIONS_BACKGROUND,
    },
    localize(
      "notificationCenterHeaderBackground",
      "Notifications center header background color. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notifications.border",
    NOTIFICATIONS_CENTER_HEADER_BACKGROUND,
    localize(
      "notificationsBorder",
      "Notifications border color separating from other notifications in the notifications center. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationsErrorIcon.foreground",
    editorErrorForeground,
    localize(
      "notificationsErrorIconForeground",
      "The color used for the icon of error notifications. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationsWarningIcon.foreground",
    dark3,
    localize(
      "notificationsWarningIconForeground",
      "The color used for the icon of warning notifications. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "notificationsInfoIcon.foreground",
    dark4,
    localize(
      "notificationsInfoIconForeground",
      "The color used for the icon of info notifications. Notifications slide in from the bottom right of the window."
    )
  );
  registerColor(
    "window.activeBorder",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "windowActiveBorder",
      "The color used for the border of the window when it is active on macOS or Linux. Requires custom title bar style and custom or hidden window controls on Linux."
    )
  );
  registerColor(
    "window.inactiveBorder",
    {
      dark: null,
      light: null,
      hcDark: hcLight,
      hcLight: hcLight,
    },
    localize(
      "windowInactiveBorder",
      "The color used for the border of the window when it is inactive on macOS or Linux. Requires custom title bar style and custom or hidden window controls on Linux."
    )
  );
  registerColor(
    "terminal.background",
    null,
    localize(
      "terminal.background",
      "The background color of the terminal, this allows coloring the terminal differently to the panel."
    )
  );
  registerColor(
    "terminal.foreground",
    {
      light: "#333333",
      dark: "#CCCCCC",
      hcDark: "#FFFFFF",
      hcLight: "#292929",
    },
    localize("terminal.foreground", "The foreground color of the terminal.")
  );
  registerColor(
    "terminalCursor.foreground",
    null,
    localize("terminalCursor.foreground", "The foreground color of the terminal cursor.")
  );
  registerColor(
    "terminalCursor.background",
    null,
    localize(
      "terminalCursor.background",
      "The background color of the terminal cursor. Allows customizing the color of a character overlapped by a block cursor."
    )
  );
  TERMINAL_SELECTION_BACKGROUND = registerColor(
    "terminal.selectionBackground",
    value2,
    localize("terminal.selectionBackground", "The selection background color of the terminal.")
  );
  registerColor(
    "terminal.inactiveSelectionBackground",
    {
      light: transparent(TERMINAL_SELECTION_BACKGROUND, 0.5),
      dark: transparent(TERMINAL_SELECTION_BACKGROUND, 0.5),
      hcDark: transparent(TERMINAL_SELECTION_BACKGROUND, 0.7),
      hcLight: transparent(TERMINAL_SELECTION_BACKGROUND, 0.5),
    },
    localize(
      "terminal.inactiveSelectionBackground",
      "The selection background color of the terminal when it does not have focus."
    )
  );
  registerColor(
    "terminal.selectionForeground",
    {
      light: null,
      dark: null,
      hcDark: "#000000",
      hcLight: "#ffffff",
    },
    localize(
      "terminal.selectionForeground",
      "The selection foreground color of the terminal. When this is null the selection foreground will be retained and have the minimum contrast ratio feature applied."
    )
  );
  registerColor(
    "terminalCommandDecoration.defaultBackground",
    {
      light: "#00000040",
      dark: "#ffffff40",
      hcDark: "#ffffff80",
      hcLight: "#00000040",
    },
    localize(
      "terminalCommandDecoration.defaultBackground",
      "The default terminal command decoration background color."
    )
  );
  registerColor(
    "terminalCommandDecoration.successBackground",
    {
      dark: "#1B81A8",
      light: "#2090D3",
      hcDark: "#1B81A8",
      hcLight: "#007100",
    },
    localize(
      "terminalCommandDecoration.successBackground",
      "The terminal command decoration background color for successful commands."
    )
  );
  registerColor(
    "terminalCommandDecoration.errorBackground",
    {
      dark: "#F14C4C",
      light: "#E51400",
      hcDark: "#F14C4C",
      hcLight: "#B5200D",
    },
    localize(
      "terminalCommandDecoration.errorBackground",
      "The terminal command decoration background color for error commands."
    )
  );
  registerColor(
    "terminalOverviewRuler.cursorForeground",
    "#A0A0A0CC",
    localize("terminalOverviewRuler.cursorForeground", "The overview ruler cursor color.")
  );
  registerColor(
    "terminal.border",
    hcDark9,
    localize(
      "terminal.border",
      "The color of the border that separates split panes within the terminal. This defaults to panel.border."
    )
  );
  registerColor(
    "terminalOverviewRuler.border",
    overviewRulerBorder,
    localize("terminalOverviewRuler.border", "The overview ruler left-side border color.")
  );
  registerColor(
    "terminal.findMatchBackground",
    {
      dark: editorFindMatch,
      light: editorFindMatch,
      hcDark: null,
      hcLight: "#0F4A85",
    },
    localize(
      "terminal.findMatchBackground",
      "Color of the current search match in the terminal. The color must not be opaque so as not to hide underlying terminal content."
    ),
    true
  );
  registerColor(
    "terminal.hoverHighlightBackground",
    transparent(editorHoverHighlight, 0.5),
    localize(
      "terminal.hoverHighlightBackground",
      "Highlight below the word for which a hover is shown. The color must not be opaque so as not to hide underlying decorations."
    )
  );
  registerColor(
    "terminal.findMatchBorder",
    {
      dark: null,
      light: null,
      hcDark: "#f38518",
      hcLight: "#0F4A85",
    },
    localize(
      "terminal.findMatchBorder",
      "Border color of the current search match in the terminal."
    )
  );
  registerColor(
    "terminal.findMatchHighlightBackground",
    {
      dark: light,
      light: light,
      hcDark: null,
      hcLight: null,
    },
    localize(
      "terminal.findMatchHighlightBackground",
      "Color of the other search matches in the terminal. The color must not be opaque so as not to hide underlying terminal content."
    ),
    true
  );
  registerColor(
    "terminal.findMatchHighlightBorder",
    {
      dark: null,
      light: null,
      hcDark: "#f38518",
      hcLight: "#0F4A85",
    },
    localize(
      "terminal.findMatchHighlightBorder",
      "Border color of the other search matches in the terminal."
    )
  );
  registerColor(
    "terminalOverviewRuler.findMatchForeground",
    {
      dark: overviewRulerFindMatchForeground,
      light: overviewRulerFindMatchForeground,
      hcDark: "#f38518",
      hcLight: "#0F4A85",
    },
    localize(
      "terminalOverviewRuler.findMatchHighlightForeground",
      "Overview ruler marker color for find matches in the terminal."
    )
  );
  registerColor(
    "terminal.dropBackground",
    EDITOR_GROUP_DROP_BACKGROUND,
    localize(
      "terminal.dragAndDropBackground",
      "Background color when dragging on top of terminals. The color should have transparency so that the terminal contents can still shine through."
    ),
    true
  );
  registerColor(
    "terminal.tab.activeBorder",
    TAB_ACTIVE_BORDER,
    localize(
      "terminal.tab.activeBorder",
      "Border on the side of the terminal tab in the panel. This defaults to tab.activeBorder."
    )
  );
  registerColor(
    "terminal.initialHintForeground",
    {
      dark: "#ffffff56",
      light: "#0007",
      hcDark: null,
      hcLight: null,
    },
    localize("terminalInitialHintForeground", "Foreground color of the terminal initial hint.")
  );
  ansiColorIdentifiers = {
    "terminal.ansiBlack": {
      index: 0,
      defaults: {
        light: "#000000",
        dark: "#000000",
        hcDark: "#000000",
        hcLight: "#292929",
      },
    },
    "terminal.ansiRed": {
      index: 1,
      defaults: {
        light: "#cd3131",
        dark: "#cd3131",
        hcDark: "#cd0000",
        hcLight: "#cd3131",
      },
    },
    "terminal.ansiGreen": {
      index: 2,
      defaults: {
        light: "#107C10",
        dark: "#0DBC79",
        hcDark: "#00cd00",
        hcLight: "#136C13",
      },
    },
    "terminal.ansiYellow": {
      index: 3,
      defaults: {
        light: "#949800",
        dark: "#e5e510",
        hcDark: "#cdcd00",
        hcLight: "#949800",
      },
    },
    "terminal.ansiBlue": {
      index: 4,
      defaults: {
        light: "#0451a5",
        dark: "#2472c8",
        hcDark: "#0000ee",
        hcLight: "#0451a5",
      },
    },
    "terminal.ansiMagenta": {
      index: 5,
      defaults: {
        light: "#bc05bc",
        dark: "#bc3fbc",
        hcDark: "#cd00cd",
        hcLight: "#bc05bc",
      },
    },
    "terminal.ansiCyan": {
      index: 6,
      defaults: {
        light: "#0598bc",
        dark: "#11a8cd",
        hcDark: "#00cdcd",
        hcLight: "#0598bc",
      },
    },
    "terminal.ansiWhite": {
      index: 7,
      defaults: {
        light: "#555555",
        dark: "#e5e5e5",
        hcDark: "#e5e5e5",
        hcLight: "#555555",
      },
    },
    "terminal.ansiBrightBlack": {
      index: 8,
      defaults: {
        light: "#666666",
        dark: "#666666",
        hcDark: "#7f7f7f",
        hcLight: "#666666",
      },
    },
    "terminal.ansiBrightRed": {
      index: 9,
      defaults: {
        light: "#cd3131",
        dark: "#f14c4c",
        hcDark: "#ff0000",
        hcLight: "#cd3131",
      },
    },
    "terminal.ansiBrightGreen": {
      index: 10,
      defaults: {
        light: "#14CE14",
        dark: "#23d18b",
        hcDark: "#00ff00",
        hcLight: "#00bc00",
      },
    },
    "terminal.ansiBrightYellow": {
      index: 11,
      defaults: {
        light: "#b5ba00",
        dark: "#f5f543",
        hcDark: "#ffff00",
        hcLight: "#b5ba00",
      },
    },
    "terminal.ansiBrightBlue": {
      index: 12,
      defaults: {
        light: "#0451a5",
        dark: "#3b8eea",
        hcDark: "#5c5cff",
        hcLight: "#0451a5",
      },
    },
    "terminal.ansiBrightMagenta": {
      index: 13,
      defaults: {
        light: "#bc05bc",
        dark: "#d670d6",
        hcDark: "#ff00ff",
        hcLight: "#bc05bc",
      },
    },
    "terminal.ansiBrightCyan": {
      index: 14,
      defaults: {
        light: "#0598bc",
        dark: "#29b8db",
        hcDark: "#00ffff",
        hcLight: "#0598bc",
      },
    },
    "terminal.ansiBrightWhite": {
      index: 15,
      defaults: {
        light: "#a5a5a5",
        dark: "#e5e5e5",
        hcDark: "#ffffff",
        hcLight: "#a5a5a5",
      },
    },
  };
  for (let colorId in ansiColorIdentifiers)
    registerColor(
      colorId,
      ansiColorIdentifiers[colorId].defaults,
      localize("terminal.ansiColor", "'{0}' ANSI color in the terminal.", colorId.substring(13))
    );
  DEFAULT_JSON_PARSE_OPTIONS = {
    allowTrailingComma: true,
  };
  CHAR_CODE_LF = 10;
  CHAR_CODE_CR = 13;
  CHAR_CODE_LINE_SEPARATOR = 8232;
  CHAR_CODE_PARAGRAPH_SEPARATOR = 8233;
  CHAR_CODE_SPACE = 32;
  CHAR_CODE_NON_BREAKING_SPACE = 160;
  CHAR_CODE_EN_QUAD = 8192;
  CHAR_CODE_ZERO_WIDTH_SPACE = 8203;
  CHAR_CODE_NARROW_NO_BREAK_SPACE = 8239;
  CHAR_CODE_IDEOGRAPHIC_SPACE = 12288;
  CHAR_CODE_MATHEMATICAL_SPACE = 8287;
  CHAR_CODE_OGHAM = 5760;
  CHAR_CODE_ZERO = 48;
  CHAR_CODE_1 = 49;
  CHAR_CODE_2 = 50;
  CHAR_CODE_3 = 51;
  CHAR_CODE_4 = 52;
  CHAR_CODE_5 = 53;
  CHAR_CODE_6 = 54;
  CHAR_CODE_7 = 55;
  CHAR_CODE_8 = 56;
  CHAR_CODE_9 = 57;
  CHAR_CODE_LOWER_A = 97;
  CHAR_CODE_LOWER_B = 98;
  CHAR_CODE_LOWER_E = 101;
  CHAR_CODE_LOWER_F = 102;
  CHAR_CODE_LOWER_N = 110;
  CHAR_CODE_LOWER_R = 114;
  CHAR_CODE_LOWER_T = 116;
  CHAR_CODE_LOWER_U = 117;
  CHAR_CODE_ASTERISK = 42;
  CHAR_CODE_BACKSLASH = 92;
  CHAR_CODE_CLOSE_BRACE = 125;
  CHAR_CODE_CLOSE_BRACKET = 93;
  CHAR_CODE_COLON = 58;
  CHAR_CODE_COMMA = 44;
  CHAR_CODE_DOT = 46;
  DOUBLE_QUOTE_CHAR_CODE = 34;
  CHAR_CODE_MINUS = 45;
  CHAR_CODE_OPEN_BRACE = 123;
  CHAR_CODE_OPEN_BRACKET = 91;
  CHAR_CODE_PLUS = 43;
  CHAR_CODE_SLASH = 47;
  CHAR_CODE_FORM_FEED = 12;
  CHAR_CODE_BYTE_ORDER_MARK = 65279;
  CHAR_CODE_TAB = 9;
  CHAR_CODE_VERTICAL_TAB = 11;
  _global = globalThis;
  if (!_global.MonacoPerformanceMarks) {
    _global.MonacoPerformanceMarks = _define();
  }
  createDecorator2("IUserDataProfilesService");
  createDecorator2("storageService");
  TokenStyle = class {
    constructor(foreground, bold, underline, strikethrough, italic) {
      this.foreground = foreground;
      this.bold = bold;
      this.underline = underline;
      this.strikethrough = strikethrough;
      this.italic = italic;
    }
  };
  (function (tokenStyleNs) {
    tokenStyleNs.toJSONObject = function (style) {
      return {
        _foreground:
          style.foreground === undefined ? null : Color.Format.CSS.formatHexA(style.foreground),
        _bold: style.bold === undefined ? null : style.bold,
        _underline: style.underline === undefined ? null : style.underline,
        _italic: style.italic === undefined ? null : style.italic,
        _strikethrough: style.strikethrough === undefined ? null : style.strikethrough,
      };
    };
    tokenStyleNs.fromJSONObject = function (jsonObj) {
      if (jsonObj) {
        let parseBool = (value) => (typeof value === "boolean" ? value : undefined);
        return new tokenStyleNs(
          ((hex) => (typeof hex === "string" ? Color.fromHex(hex) : undefined))(
            jsonObj._foreground
          ),
          parseBool(jsonObj._bold),
          parseBool(jsonObj._underline),
          parseBool(jsonObj._strikethrough),
          parseBool(jsonObj._italic)
        );
      }
    };
    tokenStyleNs.equals = function (styleA, styleB) {
      return styleA === styleB
        ? true
        : styleA !== undefined &&
            styleB !== undefined &&
            (styleA.foreground instanceof Color
              ? styleA.foreground.equals(styleB.foreground)
              : styleB.foreground === undefined) &&
            styleA.bold === styleB.bold &&
            styleA.underline === styleB.underline &&
            styleA.strikethrough === styleB.strikethrough &&
            styleA.italic === styleB.italic;
    };
    tokenStyleNs.is = function (value) {
      return value instanceof tokenStyleNs;
    };
    tokenStyleNs.fromData = function (data) {
      return new tokenStyleNs(
        data.foreground,
        data.bold,
        data.underline,
        data.strikethrough,
        data.italic
      );
    };
    tokenStyleNs.fromSettings = function (
      foreground,
      fontStyle,
      bold,
      underline,
      strikethrough,
      italic
    ) {
      var foregroundColor = undefined;
      if (foreground !== undefined) {
        foregroundColor = Color.fromHex(foreground);
      }
      if (fontStyle !== undefined) {
        bold = italic = underline = strikethrough = false;
        foreground = /italic|bold|underline|strikethrough/g;
        let match;
        for (; (match = foreground.exec(fontStyle));)
          switch (match[0]) {
            case "bold":
              bold = true;
              break;
            case "italic":
              italic = true;
              break;
            case "underline":
              underline = true;
              break;
            case "strikethrough":
              strikethrough = true;
          }
      }
      return new tokenStyleNs(foregroundColor, bold, underline, strikethrough, italic);
    };
  })((TokenStyle ||= {}));
  (function (semanticTokenRuleNs) {
    semanticTokenRuleNs.fromJSONObject = function () {};
    semanticTokenRuleNs.toJSONObject = function (rule) {
      return {
        _selector: rule.selector.id,
        _style: TokenStyle.toJSONObject(rule.style),
      };
    };
    semanticTokenRuleNs.equals = function (ruleA, ruleB) {
      return ruleA === ruleB
        ? true
        : ruleA !== undefined &&
            ruleB !== undefined &&
            ruleA.selector &&
            ruleB.selector &&
            ruleA.selector.id === ruleB.selector.id &&
            TokenStyle.equals(ruleA.style, ruleB.style);
    };
    semanticTokenRuleNs.is = function (value) {
      return (
        value &&
        value.selector &&
        typeof value.selector.id === "string" &&
        TokenStyle.is(value.style)
      );
    };
  })((SemanticTokenRule ||= {}));
  TokenClassificationRegistry = class tokenClassificationRegistryClass extends Disposable {
    constructor() {
      super();
      this.JSC$16294__onDidChangeSchema = this._register(new Emitter());
      this.onDidChangeSchema = this.JSC$16294__onDidChangeSchema.event;
      this.currentTypeNumber = 0;
      this.currentModifierBit = 1;
      this.tokenStylingDefaultRules = [];
      this.tokenStylingSchema = {
        type: "object",
        properties: {},
        patternProperties: {
          ["^(\\w+[-_\\w+]*|\\*)(\\.\\w+[-_\\w+]*)*(:\\w+[-_\\w+]*)?$"]: createTokenStyleSchema(),
        },
        additionalProperties: false,
        definitions: {
          style: {
            type: "object",
            description: localize("schema.token.settings", "Colors and styles for the token."),
            properties: {
              foreground: {
                type: "string",
                description: localize("schema.token.foreground", "Foreground color for the token."),
                format: "color-hex",
                default: "#ff0000",
              },
              background: {
                type: "string",
                deprecationMessage: localize(
                  "schema.token.background.warning",
                  "Token background colors are currently not supported."
                ),
              },
              fontStyle: {
                type: "string",
                description: localize(
                  "schema.token.fontStyle",
                  "Sets the all font styles of the rule: 'italic', 'bold', 'underline' or 'strikethrough' or a combination. All styles that are not listed are unset. The empty string unsets all styles."
                ),
                pattern: "^(\\s*(italic|bold|underline|strikethrough))*\\s*$",
                patternErrorMessage: localize(
                  "schema.fontStyle.error",
                  "Font style must be 'italic', 'bold', 'underline' or 'strikethrough' or a combination. The empty string unsets all styles."
                ),
                defaultSnippets: [
                  {
                    label: localize("schema.token.fontStyle.none", "None (clear inherited style)"),
                    bodyText: '""',
                  },
                  {
                    body: "italic",
                  },
                  {
                    body: "bold",
                  },
                  {
                    body: "underline",
                  },
                  {
                    body: "strikethrough",
                  },
                  {
                    body: "italic bold",
                  },
                  {
                    body: "italic underline",
                  },
                  {
                    body: "italic strikethrough",
                  },
                  {
                    body: "bold underline",
                  },
                  {
                    body: "bold strikethrough",
                  },
                  {
                    body: "underline strikethrough",
                  },
                  {
                    body: "italic bold underline",
                  },
                  {
                    body: "italic bold strikethrough",
                  },
                  {
                    body: "italic underline strikethrough",
                  },
                  {
                    body: "bold underline strikethrough",
                  },
                  {
                    body: "italic bold underline strikethrough",
                  },
                ],
              },
              bold: {
                type: "boolean",
                description: localize(
                  "schema.token.bold",
                  "Sets or unsets the font style to bold. Note, the presence of 'fontStyle' overrides this setting."
                ),
              },
              italic: {
                type: "boolean",
                description: localize(
                  "schema.token.italic",
                  "Sets or unsets the font style to italic. Note, the presence of 'fontStyle' overrides this setting."
                ),
              },
              underline: {
                type: "boolean",
                description: localize(
                  "schema.token.underline",
                  "Sets or unsets the font style to underline. Note, the presence of 'fontStyle' overrides this setting."
                ),
              },
              strikethrough: {
                type: "boolean",
                description: localize(
                  "schema.token.strikethrough",
                  "Sets or unsets the font style to strikethrough. Note, the presence of 'fontStyle' overrides this setting."
                ),
              },
            },
            defaultSnippets: [
              {
                body: {
                  foreground: "${1:#FF0000}",
                  fontStyle: "${2:bold}",
                },
              },
            ],
          },
        },
      };
      this.tokenTypeById = Object.create(null);
      this.tokenModifierById = Object.create(null);
      this.typeHierarchy = Object.create(null);
    }
    toString() {
      return Object.keys(this.tokenTypeById)
        .sort((idA, idB) => {
          var rankA = idA.indexOf(".") === -1 ? 0 : 1,
            rankB = idB.indexOf(".") === -1 ? 0 : 1;
          return rankA !== rankB ? rankA - rankB : idA.localeCompare(idB);
        })
        .map((item) => `- \`${item}\`: ${this.tokenTypeById[item].description}`)
        .join("\n");
    }
  };
  tokenClassificationRegistry = createTokenClassificationRegistry();
  Registry.add("base.contributions.tokenClassification", tokenClassificationRegistry);
  tokenStylingSchemaRegistry = Registry.as("base.contributions.json");
  registerSchema(
    tokenStylingSchemaRegistry,
    "vscode://schemas/token-styling",
    tokenClassificationRegistry.tokenStylingSchema
  );
  tokenStylingSchemaScheduler = new RunOnceScheduler(() => {
    tokenStylingSchemaRegistry.JSC$16219__onDidChangeSchema.fire("vscode://schemas/token-styling");
  });
  tokenClassificationRegistry.onDidChangeSchema(() => {
    if (!tokenStylingSchemaScheduler.isScheduled()) {
      tokenStylingSchemaScheduler.schedule();
    }
  });
  legacyThemeColorMap = {};
  registerLegacyThemeColor("background", background2);
  registerLegacyThemeColor("foreground", hcLight2);
  registerLegacyThemeColor("selection", value2);
  registerLegacyThemeColor("inactiveSelection", editorInactiveSelection);
  registerLegacyThemeColor("selectionHighlightColor", editorSelectionHighlight);
  registerLegacyThemeColor("findMatchHighlight", light);
  registerLegacyThemeColor("currentFindMatchHighlight", editorFindMatch);
  registerLegacyThemeColor("hoverHighlight", editorHoverHighlight);
  registerLegacyThemeColor("wordHighlight", "editor.wordHighlightBackground");
  registerLegacyThemeColor("wordHighlightStrong", "editor.wordHighlightStrongBackground");
  registerLegacyThemeColor("findRangeHighlight", editorFindRangeHighlight);
  registerLegacyThemeColor("findMatchHighlight", "peekViewResult.matchHighlightBackground");
  registerLegacyThemeColor("referenceHighlight", "peekViewEditor.matchHighlightBackground");
  registerLegacyThemeColor("lineHighlight", editorLineHighlight);
  registerLegacyThemeColor("rangeHighlight", rangeHighlightBackground);
  registerLegacyThemeColor("caret", editorCursorForeground);
  registerLegacyThemeColor("invisibles", editorWhitespaces);
  registerLegacyThemeColor("guide", editorIndentGuides1);
  registerLegacyThemeColor("activeGuide", editorActiveIndentGuides1);
  LEGACY_ANSI_COLOR_NAMES =
    "ansiBlack ansiRed ansiGreen ansiYellow ansiBlue ansiMagenta ansiCyan ansiWhite ansiBrightBlack ansiBrightRed ansiBrightGreen ansiBrightYellow ansiBrightBlue ansiBrightMagenta ansiBrightCyan ansiBrightWhite".split(
      " "
    );
  for (let colorName of LEGACY_ANSI_COLOR_NAMES)
    registerLegacyThemeColor(colorName, "terminal." + colorName);
  (function (extensionDataNs) {
    extensionDataNs.toJSONObject = function (extensionData) {
      return (
        extensionData && {
          _extensionId: extensionData.extensionId,
          _extensionIsBuiltin: extensionData.extensionIsBuiltin,
          _extensionName: extensionData.extensionName,
          _extensionPublisher: extensionData.extensionPublisher,
        }
      );
    };
    extensionDataNs.fromJSONObject = function (jsonObj) {
      var isValid;
      if ((isValid = jsonObj && isString(jsonObj._extensionId))) {
        isValid = jsonObj._extensionIsBuiltin;
        isValid = isValid === true || isValid === false;
      }
      if (isValid && isString(jsonObj._extensionName) && isString(jsonObj._extensionPublisher))
        return {
          extensionId: jsonObj._extensionId,
          extensionIsBuiltin: jsonObj._extensionIsBuiltin,
          extensionName: jsonObj._extensionName,
          extensionPublisher: jsonObj._extensionPublisher,
        };
    };
    extensionDataNs.fromName = function (
      extensionPublisher,
      extensionName,
      extensionIsBuiltin = false
    ) {
      return {
        extensionPublisher: extensionPublisher,
        extensionId: `${extensionPublisher}.${extensionName}`,
        extensionName: extensionName,
        extensionIsBuiltin: extensionIsBuiltin,
      };
    };
  })((ExtensionData ||= {}));
  Registry.as("base.contributions.colors");
  JetskiColorTheme = class {
    constructor(_jetskiThemeData) {
      this._jetskiThemeData = _jetskiThemeData;
    }
    getColors() {
      var colors = [];
      for (let [colorId, colorValue] of Object.entries(this._jetskiThemeData.colors))
        colors.push([colorId, parseThemeColor(colorValue)]);
      for (let colorContribution of colorRegistry.getColors())
        if (!this._jetskiThemeData.colors?.[colorContribution.id]) {
          var resolvedColor = (resolvedColor = colorContribution.defaults)
            ? isColorDefaults(resolvedColor)
              ? resolveColorValue(resolvedColor[this.type], this)
              : resolveColorValue(resolvedColor, this)
            : undefined;
          if (resolvedColor) {
            colors.push([colorContribution.id, resolvedColor]);
          }
        }
      return colors;
    }
    getColor(colorId, useDefault) {
      var colorValue = this._jetskiThemeData.colors[colorId];
      if (colorValue) return parseThemeColor(colorValue);
      if (useDefault !== false) {
        colorId = colorRegistry.colorsById[colorId];
        colorId = colorId?.defaults
          ? resolveColorValue(
              isColorDefaults(colorId.defaults) ? colorId.defaults[this.type] : colorId.defaults,
              this
            )
          : undefined;
        return colorId;
      }
    }
    get label() {
      return this._jetskiThemeData.themeName;
    }
    get type() {
      return getThemeTypeFromUiTheme(this._jetskiThemeData.uiTheme);
    }
  };
  findInnermostScrollContainer = (rootElement, refs) => {
    var candidates = refs
      .map((item) => item.current)
      .filter((overflowY) => {
        var isScrollable;
        if ((isScrollable = !!overflowY && rootElement.contains(overflowY))) {
          ({ overflowY: overflowY } = getComputedStyle(overflowY));
          isScrollable = overflowY === "auto" || overflowY === "scroll";
        }
        return isScrollable;
      });
    return (
      candidates.find(
        (item) => !candidates.some((item2) => item2 !== item && item.contains(item2))
      ) ?? null
    );
  };
  useClaimedScrollContainer = (containerRef) => {
    var [claimedRefs, setClaimedRefs] = React.useState([]),
      [scrollContainer, setScrollContainer] = React.useState(null),
      claim = React.useCallback((ref) => {
        setClaimedRefs((prev) => [...prev, ref]);
        return () => {
          setClaimedRefs((prev) => {
            var index = prev.indexOf(ref);
            return index === -1 ? prev : [...prev.slice(0, index), ...prev.slice(index + 1)];
          });
        };
      }, []);
    React.useLayoutEffect(() => {
      var container = containerRef.current;
      setScrollContainer(container ? findInnermostScrollContainer(container, claimedRefs) : null);
    }, [containerRef, claimedRefs]);
    return {
      scrollContainer: scrollContainer,
      claim: claim,
    };
  };
  SplitViewSash = React.memo(({ axis: axis, isDragging: isDragging, alwaysVisible = false }) => {
    axis = axis === 0;
    return (
      <div
        className={joinClassNames(
          "bg-transparent flex group",
          axis ? "w-fit h-full" : "h-fit w-full flex-col"
        )}
      >
        <div
          className={joinClassNames(
            "bg-border transition-all",
            isDragging
              ? "opacity-50"
              : alwaysVisible
                ? "opacity-100 group-hover:opacity-50"
                : "opacity-0 group-hover:opacity-50",
            axis
              ? isDragging
                ? "w-[7px] h-full"
                : "w-[1px] h-full group-hover:w-[7px]"
              : isDragging
                ? "h-[7px] w-full"
                : "w-full h-[1px] group-hover:h-[7px]"
          )}
        />
      </div>
    );
  });
  VerticalAxisSplitSash = ({ isDragging: isDragging }) => (
    <SplitViewSash axis={1} isDragging={isDragging} />
  );
  HorizontalAxisSplitSash = ({ isDragging: isDragging }) => (
    <SplitViewSash axis={0} isDragging={isDragging} />
  );
  ResizableSplitPane = ({
    first: first,
    second: second,
    axis: axis,
    baseSizing: baseSizing,
    disable: disable,
    animate: animate,
    isMaximized: isMaximized,
    minSize = 0,
    minFillSize = 0,
    maxSize: maxSize,
    onResize: onResize,
    onDragUpdate: onDragUpdate,
    onDragEnd: onDragEnd,
    sashOptions: sashOptions,
    onClick: onClick,
    sashTestId: sashTestId,
    testId: testId,
    defaultSize: defaultSize,
    showDragHandle = false,
    onCollapse: onCollapse,
    hideSashLine: hideSashLine,
    peek: peek,
    peekSize: peekSize,
    threeLayerSlide: threeLayerSlide,
  }) => {
    var ref = React.useRef(null),
      ref2 = React.useRef(null),
      resetSize = defaultSize ?? baseSizing.size,
      collapseDirection = baseSizing.for === "first" ? -1 : 1,
      [dragDelta, setDragDelta] = React.useState(0),
      ref3 = React.useRef(0),
      ref4 = React.useRef(0),
      memoizedBaseSizing = React.useMemo(
        () => ({
          size: baseSizing.size,
          for: baseSizing.for,
          unit: baseSizing.unit,
        }),
        [baseSizing.size, baseSizing.for, baseSizing.unit]
      ),
      [prevBaseSize, setPrevBaseSize] = React.useState(baseSizing.size);
    if (baseSizing.size !== prevBaseSize) {
      setPrevBaseSize(baseSizing.size);
      setDragDelta(0);
      ref3.current = 0;
      ref4.current = 0;
    }
    var handleDoubleClick = React.useCallback(
      (current, delta) => {
        if (ref4.current > 0 && collapseDirection * delta < 0) {
          current = ref4.current + collapseDirection * delta;
          if (current > 0) {
            ref4.current = current;
            return ref4.current;
          }
          delta += collapseDirection * ref4.current;
          ref4.current = 0;
        } else if (ref.current) {
          let boundingClientRect = ref.current.getBoundingClientRect(),
            { start: start, end: end } =
              axis === 0
                ? {
                    start: boundingClientRect.left,
                    end: boundingClientRect.right,
                  }
                : {
                    start: boundingClientRect.top,
                    end: boundingClientRect.bottom,
                  };
          if ((current > end && delta < 0) || (current < start && delta > 0)) return ref4.current;
        }
        current = ref2.current
          ? getElementAxisSize(ref2.current, axis)
          : getElementAxisSize(document.body, axis);
        var {
          clampedDelta: clampedDelta,
          strategy: strategy,
          rawSizePixels: rawSizePixels,
          minSizePixels: minSizePixels,
        } = computeSplitPaneSize(memoizedBaseSizing, ref3.current + delta, current, {
          minSize: minSize,
          minFillSize: minFillSize,
          maxSize: maxSize,
        });
        if (rawSizePixels < minSizePixels && collapseDirection * delta > 0) {
          ref4.current += minSizePixels - rawSizePixels;
        } else {
          if (rawSizePixels > minSizePixels) {
            ref4.current = 0;
          }
        }
        ref3.current = clampedDelta;
        setDragDelta(clampedDelta);
        if (onDragUpdate && current > 0) {
          delta = strategy.unit === "%" ? (strategy.size / 100) * current : strategy.size;
          onDragUpdate(strategy.for === "second" ? current - delta : delta);
        }
        return ref4.current;
      },
      [memoizedBaseSizing, minSize, minFillSize, maxSize, axis, collapseDirection, onDragUpdate]
    );
    defaultSize = React.useMemo(
      () =>
        disable || dragDelta === 0
          ? memoizedBaseSizing
          : computeSplitPaneSize(
              memoizedBaseSizing,
              dragDelta,
              ref2.current ? getElementAxisSize(ref2.current, axis) : 0,
              {
                minSize: minSize,
                minFillSize: minFillSize,
                maxSize: maxSize,
              }
            ).strategy,
      [memoizedBaseSizing, disable, dragDelta, minSize, minFillSize, maxSize, axis]
    );
    var handleDragEnd = React.useCallback(
        (action, { input: input, collapseTrigger: collapseTrigger }) => {
          ref4.current = 0;
          var containerSize = ref2.current
            ? getElementAxisSize(ref2.current, axis)
            : getElementAxisSize(document.body, axis);
          if (action === "reset") {
            collapseTrigger = resetSize !== memoizedBaseSizing.size;
            ref3.current = 0;
            setDragDelta(0);
            onResize?.(resetSize);
            onDragEnd?.({
              input: input,
              action: action,
              sizeChanged: collapseTrigger,
              sizePercent: computeSizePercent(resetSize, memoizedBaseSizing.unit, containerSize),
            });
          } else {
            if (action === "collapse" && onCollapse) {
              ref3.current = 0;
              setDragDelta(0);
              onCollapse();
              onDragEnd?.({
                input: input,
                action: action,
                collapseTrigger: collapseTrigger,
                sizeChanged: true,
              });
            } else {
              action = ref3.current !== 0;
              ({ strategy: collapseTrigger } = computeSplitPaneSize(
                memoizedBaseSizing,
                ref3.current,
                containerSize,
                {
                  minSize: minSize,
                  minFillSize: minFillSize,
                  maxSize: maxSize,
                }
              ));
              ref3.current = 0;
              setDragDelta(0);
              onResize?.(collapseTrigger.size);
              onDragEnd?.({
                input: input,
                action: "resize",
                sizeChanged: action,
                sizePercent: computeSizePercent(
                  collapseTrigger.size,
                  collapseTrigger.unit,
                  containerSize
                ),
              });
            }
          }
        },
        [
          onResize,
          onCollapse,
          onDragEnd,
          resetSize,
          memoizedBaseSizing,
          minSize,
          minFillSize,
          maxSize,
          axis,
        ]
      ),
      ref5 = React.useRef(null),
      isDragHandleTarget = React.useCallback(
        (target) => target instanceof Node && !!ref5.current?.contains(target),
        []
      ),
      {
        onMouseDown: onMouseDown,
        onTouchStart: onTouchStart,
        isDragging: isDragging,
      } = useSashDrag(
        handleDoubleClick,
        handleDragEnd,
        axis,
        collapseDirection,
        !!onCollapse,
        isDragHandleTarget
      );
    handleDoubleClick = {
      sashSize: 8,
      sash: axis === 0 ? HorizontalAxisSplitSash : VerticalAxisSplitSash,
    };
    sashOptions = sashOptions ?? {
      ...handleDoubleClick,
      sashSize: showDragHandle ? 12 : handleDoubleClick.sashSize,
    };
    handleDoubleClick = React.useCallback(() => {
      ref3.current = 0;
      setDragDelta(0);
      onResize?.(resetSize);
    }, [onResize, resetSize]);
    return (
      <SplitPane
        ref={ref2}
        axis={axis}
        sizingStrategy={defaultSize}
        first={first}
        second={second}
        minSize={minSize}
        maxSize={maxSize}
        minFillSize={minFillSize}
        animate={!isDragging && animate}
        isMaximized={isMaximized}
        onClick={onClick}
        testId={testId}
        hideSashLine={hideSashLine}
        peek={peek}
        peekSize={peekSize}
        threeLayerSlide={threeLayerSlide}
        sash={
          <SashWrapper
            ref={ref}
            onMouseDown={onMouseDown}
            onTouchStart={onTouchStart}
            onDoubleClick={handleDoubleClick}
            disable={disable || isMaximized}
            axis={axis}
            isDragging={isDragging}
            sashOptions={sashOptions}
            testId={sashTestId}
            dragHandleRef={showDragHandle ? ref5 : undefined}
          />
        }
      />
    );
  };
  useSashDrag = (
    onDragMove,
    onDragEnd,
    axis,
    collapseDirection,
    canCollapse,
    isDragHandleTarget
  ) => {
    var ref = React.useRef(null),
      ref2 = React.useRef(null),
      ref3 = React.useRef(null),
      ref4 = React.useRef(null),
      [isDragging, setIsDragging] = React.useState(false),
      cleanup = React.useCallback(() => {
        ref.current?.dispose();
        ref2.current?.dispose();
        ref3.current?.dispose();
        ref.current = null;
        ref2.current = null;
        ref3.current = null;
        ref4.current?.dispose();
        ref4.current = null;
      }, []),
      startDrag = React.useCallback(
        (input, startEvent, startedOnHandle = false) => {
          cleanup();
          var cursor2 = axis === 0 ? "col-resize" : "row-resize",
            cursor = document.body.style.cursor,
            userSelect = document.body.style.userSelect;
          document.body.style.cursor = cursor2;
          document.body.style.userSelect = "none";
          var element = document.createElement("div");
          element.dataset.testid = "sash-drag-shield";
          element.style.position = "fixed";
          element.style.inset = "0";
          element.style.zIndex = "9999";
          element.style.cursor = cursor2;
          element.style.touchAction = "none";
          document.body.appendChild(element);
          setIsDragging(true);
          var time = performance.now(),
            pos = axis === 0 ? startEvent.clientX : startEvent.clientY,
            lastPos = pos,
            maxDistance = 0,
            overshoot = 0,
            lastDirection = 0,
            samples = [
              {
                pos: pos,
                time: time,
              },
            ],
            holdTimer = null,
            clearHoldTimer = () => {
              if (holdTimer !== null) {
                clearTimeout(holdTimer);
                holdTimer = null;
              }
            };
          ref4.current = {
            dispose: () => {
              clearHoldTimer();
              document.body.style.cursor = cursor;
              document.body.style.userSelect = userSelect;
              element.remove();
            },
          };
          var finished = false,
            finishDrag = (reason) => {
              if (!finished) {
                finished = true;
                clearHoldTimer();
                cleanup();
                setIsDragging(false);
                var action = "resize";
                if (reason === "hold") {
                  action = "collapse";
                  var collapseTrigger = "hold";
                } else if (reason === "release")
                  if (startedOnHandle && maxDistance <= 8 && performance.now() - time <= 300)
                    action = "reset";
                  else if (canCollapse)
                    if (overshoot >= 64) {
                      action = "collapse";
                      collapseTrigger = "overshoot";
                    } else {
                      if (overshoot <= 0 || lastDirection !== collapseDirection) reason = false;
                      else {
                        for (
                          var now = performance.now();
                          samples.length > 1 && now - samples[0].time > 120;
                        )
                          samples.shift();
                        reason = samples[0];
                        now -= reason.time;
                        reason = (lastPos - reason.pos) * collapseDirection;
                        reason =
                          (lastPos - pos) * collapseDirection >= 48 &&
                          reason >= 48 &&
                          now >= 16 &&
                          reason / now >= 0.5;
                      }
                      if (reason) {
                        action = "collapse";
                        collapseTrigger = "fling";
                      }
                    }
                onDragEnd(action, {
                  input: input,
                  collapseTrigger: collapseTrigger,
                });
              }
            };
          return {
            finishDrag: finishDrag,
            moveDrag: (event) => {
              var time = performance.now(),
                pos = axis === 0 ? event.clientX : event.clientY,
                delta = pos - lastPos;
              if (delta !== 0) {
                lastDirection = delta > 0 ? 1 : -1;
              }
              lastPos = pos;
              for (
                samples.push({
                  pos: pos,
                  time: time,
                });
                samples.length > 2 && time - samples[0].time > 120;
              )
                samples.shift();
              maxDistance = Math.max(
                maxDistance,
                Math.hypot(event.clientX - startEvent.clientX, event.clientY - startEvent.clientY)
              );
              overshoot = onDragMove(pos, delta);
              if (canCollapse) {
                if (overshoot >= 64) {
                  if (holdTimer === null) {
                    holdTimer = setTimeout(() => {
                      holdTimer = null;
                      finishDrag("hold");
                    }, 220);
                  }
                } else {
                  clearHoldTimer();
                }
              }
            },
          };
        },
        [onDragMove, onDragEnd, cleanup, axis, collapseDirection, canCollapse]
      ),
      onMouseDown = React.useCallback(
        (event) => {
          if (event.button === 0) {
            event.preventDefault();
            var { finishDrag: finishDrag, moveDrag: moveDrag } = startDrag(
              "mouse",
              event.nativeEvent,
              isDragHandleTarget(event.target)
            );
            ref.current = addDisposableListener2(safeWindow, "mousemove", (moveEvent) => {
              if (moveEvent.isTrusted && moveEvent.buttons === 0) {
                finishDrag("interrupted");
              } else {
                moveEvent.preventDefault();
                moveDrag(moveEvent);
              }
            });
            ref2.current = addDisposableListener2(safeWindow, "mouseup", () => {
              finishDrag("release");
            });
          }
        },
        [startDrag, isDragHandleTarget]
      ),
      onTouchStart = React.useCallback(
        (event) => {
          var touch = event.targetTouches.length > 0 ? event.targetTouches : event.touches;
          if (touch.length === 1) {
            touch = touch[0];
            var identifier = touch.identifier,
              findTouch = (touches) => {
                for (let D = 0; D < touches.length; D++)
                  if (touches[D].identifier === identifier) return touches[D];
              },
              { finishDrag: finishDrag, moveDrag: moveDrag } = startDrag(
                "touch",
                touch,
                isDragHandleTarget(touch.target ?? event.target)
              );
            ref.current = addDisposableListener2(
              safeWindow,
              "touchmove",
              (moveEvent) => {
                var matchedTouch = findTouch(moveEvent.touches);
                if (matchedTouch) {
                  if (moveEvent.cancelable) {
                    moveEvent.preventDefault();
                  }
                  moveDrag(matchedTouch);
                }
              },
              {
                passive: false,
              }
            );
            event = (reason) => (endEvent) => {
              if (!findTouch(endEvent.touches)) {
                if (endEvent.cancelable) {
                  endEvent.preventDefault();
                }
                finishDrag(reason);
              }
            };
            ref2.current = addDisposableListener2(safeWindow, "touchend", event("release"));
            ref3.current = addDisposableListener2(safeWindow, "touchcancel", event("interrupted"));
          }
        },
        [startDrag, isDragHandleTarget]
      );
    React.useEffect(
      () => () => {
        cleanup();
      },
      [cleanup]
    );
    return {
      onMouseDown: onMouseDown,
      onTouchStart: onTouchStart,
      isDragging: isDragging,
    };
  };
  SashWrapper = React.forwardRef(
    (
      {
        onMouseDown: onMouseDown,
        onTouchStart: onTouchStart,
        onDoubleClick: onDoubleClick,
        disable: disable,
        axis: axis,
        isDragging: isDragging,
        sashOptions: SashOptions,
        style: style,
        testId: testId,
        dragHandleRef: dragHandleRef,
      },
      ref
    ) => {
      axis = axis === 0;
      var sashSize = SashOptions.sashSize;
      return (
        <div
          style={style}
          className={joinClassNames("absolute inset-0 z-50", disable ? "hidden" : "")}
        >
          <div
            ref={ref}
            data-testid={testId}
            data-sash-handle
            data-dragging={isDragging ? "true" : undefined}
            className={joinClassNames(
              "absolute z-10 bg-transparent flex items-center justify-center touch-none",
              axis
                ? "flex-row top-0 h-full cursor-col-resize"
                : "flex-col left-0 w-full cursor-row-resize",
              "transition-all shrink-0 group"
            )}
            style={{
              left: axis ? `calc(50% - ${sashSize / 2}px)` : undefined,
              width: axis ? sashSize : undefined,
              top: axis ? undefined : `calc(50% - ${sashSize / 2}px)`,
              height: axis ? undefined : sashSize,
            }}
            onMouseDown={onMouseDown}
            onTouchStart={onTouchStart}
            onDoubleClick={onDoubleClick}
          >
            <SashOptions.sash isDragging={isDragging} />
            {dragHandleRef && (
              <div
                ref={dragHandleRef}
                data-testid="sash-drag-handle"
                className={joinClassNames(
                  "absolute z-20 flex shrink-0 items-center justify-center rounded-full border border-border bg-muted shadow-sm transition-colors",
                  isDragging ? "border-foreground/40 bg-accent" : "",
                  axis ? "h-9 w-3" : "h-3 w-9"
                )}
              >
                <div
                  className={joinClassNames(
                    "rounded-full transition-colors",
                    isDragging ? "bg-foreground" : "bg-muted-foreground/60",
                    axis ? "h-4 w-0.5" : "h-0.5 w-4"
                  )}
                />
              </div>
            )}
          </div>
        </div>
      );
    }
  );
  SashWrapper.displayName = "SashWrapper";
  InTabSidebarCloseContext = React.createContext(undefined);
  InTabSidebarLayout = ({
    mainContent: mainContent,
    sidebarContent: sidebarContent,
    isSidebarOpen: isSidebarOpen,
  }) => {
    var [sidebarWidth, handleResize] = usePersistentState(
        "inTabSidebarWidth",
        (width) => String(width),
        (rawWidth) => {
          rawWidth = Number(rawWidth);
          return !isNaN(rawWidth) && rawWidth >= 150 && rawWidth <= 600 ? rawWidth : 250;
        },
        250
      ),
      isMobileLayout = useIsMobileLayout(),
      handleClick = React.useContext(InTabSidebarCloseContext),
      open = React.useContext(BottomSheetContext).open,
      ref = React.useRef(null),
      isOverlayOpen = !!(isMobileLayout && isSidebarOpen && handleClick && open),
      modalStackEntry = useModalStackEntry(isOverlayOpen, undefined, "overlay");
    React.useEffect(() => {
      if (isOverlayOpen && handleClick) {
        var handleKeyDown = (event) => {
            if (!(
              event.key !== "Escape" ||
              event.defaultPrevented ||
              !modalStackEntry() ||
              hasOpenChildOverlay(ref.current)
            )) {
              event.preventDefault();
              event.stopPropagation();
              handleClick();
            }
          },
          handlePointerDown = (event) => {
            if (
              modalStackEntry() &&
              !hasOpenChildOverlay(ref.current) &&
              event.target instanceof Node
            ) {
              var popup = ref.current?.closest("[data-bottom-sheet-popup]");
              if (popup && !popup.contains(event.target)) {
                handleClick();
              }
            }
          };
        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("pointerdown", handlePointerDown);
        return () => {
          document.removeEventListener("keydown", handleKeyDown);
          document.removeEventListener("pointerdown", handlePointerDown);
        };
      }
    }, [isOverlayOpen, handleClick, modalStackEntry]);
    return isMobileLayout ? (
      <div
        className="w-full h-full relative min-h-0 min-w-0"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        <div className="w-full h-full min-h-0 min-w-0 isolate">
          <InTabSidebarCloseContext.Provider value={undefined}>
            {mainContent}
          </InTabSidebarCloseContext.Provider>
        </div>
        {isOverlayOpen && (
          <div
            data-testid="in-tab-sidebar-scrim"
            aria-hidden="true"
            className="absolute inset-0 z-10 bg-black/30"
            onClick={handleClick}
          />
        )}
        <div
          ref={ref}
          data-testid="in-tab-sidebar-overlay"
          data-child-overlay-open={isOverlayOpen ? "" : undefined}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: 0,
            width: handleClick ? "min(80%, 320px)" : "100%",
          }}
          className={joinClassNames(
            handleClick
              ? "absolute inset-y-0 right-0 z-20 w-4/5 max-w-[320px] surface-opaque border-l border-border bg-background shadow-xl"
              : "absolute inset-0 z-20 w-full surface-opaque bg-background",
            !isSidebarOpen && "hidden"
          )}
        >
          <InTabSidebarCloseContext.Provider value={handleClick}>
            <ClearScrollClaimProvider>{sidebarContent}</ClearScrollClaimProvider>
          </InTabSidebarCloseContext.Provider>
        </div>
      </div>
    ) : (
      <InTabSidebarCloseContext.Provider value={undefined}>
        <div className="w-full h-full flex flex-col min-h-0 browser-hole-ancestor">
          <ResizableSplitPane
            axis={0}
            baseSizing={{
              size: isSidebarOpen ? sidebarWidth : 0,
              for: "second",
            }}
            minSize={150}
            maxSize={600}
            disable={!isSidebarOpen}
            onResize={handleResize}
            first={mainContent}
            second={
              <ClearScrollClaimProvider>
                <div className="h-full w-full min-w-0 browser-hole-opaque">{sidebarContent}</div>
              </ClearScrollClaimProvider>
            }
            animate
          />
        </div>
      </InTabSidebarCloseContext.Provider>
    );
  };
  CenteredLoadingSpinner = ({ overlay = false }) => (
    <div
      className={`bg-background flex items-center justify-center ${overlay ? "absolute inset-0" : "w-full h-full"}`}
    >
      <LoadingSpinner size={32} className="opacity-50" />
    </div>
  );
  RESERVED_SIDECAR_QUERY_PARAMS = new Set([
    "token",
    "entrypoint",
    "conversationId",
    "urlSync",
    "initSubpath",
  ]);
  trimSlashes = (path = "") => path.replace(/^\/+|\/+$/g, "");
  SIDECAR_THEME_CSS_VARS =
    "--background --foreground --primary --primary-foreground --secondary --secondary-foreground --muted --muted-foreground --placeholder --sidebar --sidebar-secondary --sidebar-muted --content --card --card-border --border --accent --code-foreground --error --editor-font-family".split(
      " "
    );
  VSCODE_CSS_VAR_FALLBACKS = {
    "--vscode-foreground": "--foreground",
    "--vscode-editor-background": "--background",
    "--vscode-descriptionForeground": "--muted-foreground",
    "--vscode-disabledForeground": "--muted-foreground",
    "--vscode-errorForeground": "--error",
    "--vscode-icon-foreground": "--foreground",
    "--vscode-widget-border": "--border",
    "--vscode-focusBorder": "--primary",
    "--vscode-textLink-foreground": "--primary",
    "--vscode-button-background": "--primary",
    "--vscode-button-foreground": "--primary-foreground",
    "--vscode-button-secondaryBackground": "--secondary",
    "--vscode-input-background": "--secondary",
    "--vscode-input-foreground": "--foreground",
    "--vscode-input-border": "--border",
    "--vscode-editorWidget-background": "--card",
    "--vscode-textCodeBlock-background": "--card",
    "--vscode-editorGroupHeader-tabsBackground": "--sidebar",
    "--vscode-editor-font-family": "--editor-font-family",
    "--vscode-button-hoverBackground": "color-mix(in srgb, var(--primary) 85%, var(--foreground))",
    "--vscode-toolbar-hoverBackground": "color-mix(in srgb, var(--foreground) 10%, transparent)",
    "--vscode-font-family":
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  };
  SidecarIframeView = React.memo(function ({
    title: title,
    url: url,
    reloadTrigger: reloadTrigger,
    visible = true,
    focusRequest: focusRequest,
    urlSyncEnabled = false,
    urlSync: urlSync,
  }) {
    var recordError = useRecordError(),
      resolveSidecarIframeUrl = useResolveSidecarIframeUrl(url),
      ref = React.useRef(null),
      [loadCount, setLoadCount] = React.useState(0),
      iframeLoaded = loadCount > 0,
      iframeRef = React.useRef(null),
      ref2 = React.useRef(null),
      undefinedRef = React.useRef(undefined),
      sidecarIframeUrlSync = useSidecarIframeUrlSync(
        iframeRef,
        loadCount,
        url,
        visible,
        urlSyncEnabled,
        urlSync
      );
    React.useEffect(() => {
      if (ref.current) {
        setLoadCount(0);
        ref2.current = null;
        ref.current.textContent = "";
        let current = document.createElement("iframe");
        current.setAttribute(
          "allow",
          "clipboard-read; clipboard-write; microphone; fullscreen; bluetooth; autoplay; publickey-credentials-get *; publickey-credentials-create *"
        );
        try {
          setIframeSrcWithIntent(current, 2, sidecarIframeUrlSync(resolveSidecarIframeUrl));
        } catch (error) {
          recordError(uiErrorIds.EXTENSION_IFRAME_LOAD_FAILED, error);
        }
        current.style.width = "100%";
        current.style.height = "100%";
        current.style.border = "none";
        current.title = title;
        current.dataset.testid = "sidecar-iframe";
        ref.current?.appendChild(current);
        iframeRef.current = current;
        current.addEventListener("load", () => {
          ref2.current = current;
          setLoadCount((prev) => prev + 1);
        });
        current.addEventListener("error", (event) => {
          recordError(uiErrorIds.EXTENSION_IFRAME_LOAD_FAILED, event);
        });
      }
    }, [resolveSidecarIframeUrl, title, reloadTrigger, recordError, sidecarIframeUrlSync]);
    React.useEffect(() => {
      if (focusRequest && focusRequest !== undefinedRef.current) {
        var iframe = iframeRef.current;
        if (visible && iframe && ref2.current === iframe) {
          undefinedRef.current = focusRequest;
          if (document.hasFocus())
            iframe.focus({
              preventScroll: true,
            });
        } else {
          var handlePointerDown = () => {
            undefinedRef.current = focusRequest;
          };
          document.addEventListener("pointerdown", handlePointerDown, {
            capture: true,
            once: true,
          });
          return () => {
            document.removeEventListener("pointerdown", handlePointerDown, {
              capture: true,
            });
          };
        }
      }
    }, [focusRequest, visible, iframeLoaded]);
    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        {visible && (
          <SidecarIframeBridges iframeRef={iframeRef} iframeLoaded={iframeLoaded} url={url} />
        )}
        <div
          ref={ref}
          style={{
            width: "100%",
            height: "100%",
          }}
        />
        {!iframeLoaded && <CenteredLoadingSpinner overlay />}
      </div>
    );
  });
  useFileExtension = (uriOrPath) =>
    React.useMemo(
      () =>
        uriOrPath
          ? UriUtils.extname(
              typeof uriOrPath === "string" ? parseUri(uriOrPath) : uriOrPath
            ).toLowerCase()
          : "",
      [uriOrPath]
    );
  useSidecarViewForExtension = (extension) => {
    var sidecarViews = useSidecarViews();
    return React.useMemo(
      () =>
        extension
          ? sidecarViews.find((item) => item.fileExtensions?.includes(extension))
          : undefined,
      [sidecarViews, extension]
    );
  };
  SidecarFileViewer = ({ view: view, filePath: filePath, conversationId: conversationId }) => {
    var url = React.useMemo(() => {
      try {
        let parsedUrl = new URL(view.url, window.location.origin);
        parsedUrl.searchParams.set("file", filePath);
        if (conversationId) {
          parsedUrl.searchParams.set("conversationId", conversationId);
        }
        return parsedUrl.toString();
      } catch {
        return view.url;
      }
    }, [view.url, filePath, conversationId]);
    return <SidecarIframeView title={view.title} url={url} />;
  };
  McpAppPaneStatus = ({ state: state, title: title }) => {
    switch (state.status) {
      case "loading":
        return (
          <div
            className="p-4 text-muted-foreground"
            role="status"
            aria-busy
            data-testid="mcp-app-pane-loading"
          >
            <ShimmerText>
              {"Loading "}
              {title}
            </ShimmerText>
          </div>
        );
      case "error":
        return (
          <div className="p-4 text-secondary-foreground" data-testid="mcp-app-pane-error">
            {"Could not load "}
            {title}
            {": "}
            {state.message}
          </div>
        );
      default:
        return null;
    }
  };
  McpAppFileResourceError = class extends Error {
    constructor(code, message, options) {
      super(message, options);
      this.code = code;
      this.name = "McpAppFileResourceError";
    }
  };
  McpAppFileResourceStore = class {
    constructor(readFile, writeFile) {
      this.readFile = readFile;
      this.writeFile = writeFile;
      this.grants = new Map();
    }
    has(uri) {
      return this.grants.has(uri);
    }
    async read(uri) {
      let grant = this.grants.get(uri);
      if (!grant) throw new McpAppFileResourceError(-32002, `Resource not found: ${uri}`);
      let readRequest = {
        uri: grant.fileUri,
      };
      if (grant.conversationId) {
        readRequest.conversationId = grant.conversationId;
      }
      let content;
      try {
        ({ content: content } = await this.readFile(readRequest));
      } catch (cause) {
        undefined;
        throw new McpAppFileResourceError(-32603, `Failed to read ${uri}`, {
          cause: cause,
        });
      }
      if (content.byteLength > 10485760)
        throw new McpAppFileResourceError(
          -32603,
          `${uri} is ${content.byteLength} bytes, exceeds limit of 10485760`
        );
      return {
        contents: [
          {
            uri: uri,
            mimeType: "application/octet-stream",
            blob: encodeBytesToBase64(content),
          },
        ],
      };
    }
    async write(uri, content) {
      let grant = this.grants.get(uri);
      if (!grant) throw new McpAppFileResourceError(-32002, `Resource not found: ${uri}`);
      if (!this.writeFile || !grant.writable)
        throw new McpAppFileResourceError(-32602, `${uri} is read-only`);
      if (content.byteLength > 10485760)
        throw new McpAppFileResourceError(
          -32602,
          `Content is ${content.byteLength} bytes, exceeds limit of 10485760`
        );
      try {
        await this.writeFile({
          uri: grant.fileUri,
          content: content,
          overwrite: true,
        });
      } catch (cause) {
        undefined;
        throw new McpAppFileResourceError(-32603, `Failed to write ${uri}`, {
          cause: cause,
        });
      }
    }
  };
  McpAppFileViewerInner = ({
    tool: tool,
    fileUri: fileUri,
    conversationId: conversationId,
    supportsModelContext = true,
    writable: writable,
  }) => {
    var { readFile: readFile, writeFile: writeFile } = useAgentServiceContext(),
      ref = React.useRef({
        readFile: readFile,
        writeFile: writeFile,
      });
    React.useEffect(() => {
      ref.current = {
        readFile: readFile,
        writeFile: writeFile,
      };
    });
    var [{ resources: resources, argumentsJson: argumentsJson }] = React.useState(() => {
        var resources = new McpAppFileResourceStore(
          (request) => ref.current.readFile(request),
          (request) => ref.current.writeFile(request)
        );
        return {
          resources: resources,
          argumentsJson: JSON.stringify({
            file: registerMcpAppFileGrant(resources, {
              fileUri: fileUri,
              conversationId: conversationId,
              writable: writable,
            }),
          }),
        };
      }),
      readResource = React.useMemo(() => resources.read.bind(resources), [resources]),
      writeResource = React.useMemo(
        () => (writable ? resources.write.bind(resources) : undefined),
        [resources, writable]
      ),
      modelContext = React.useMemo(() => {
        if (supportsModelContext) {
          var v = tool.toolName;
          v = {
            sourceKey: `mcp_app_file__${encodeURIComponent(tool.serverName).replace(/_/g, "%5F")}__${encodeURIComponent(v).replace(/_/g, "%5F")}__${encodeURIComponent(fileUri).replace(/_/g, "%5F")}`,
            serverName: tool.serverName,
            toolName: tool.toolName,
          };
        } else v = undefined;
        return v;
      }, [fileUri, supportsModelContext, tool.serverName, tool.toolName]),
      title = getMcpToolTitle(tool),
      state = useLaunchMcpApp({
        serverName: tool.serverName,
        toolName: tool.toolName,
        argumentsJson: argumentsJson,
        cascadeId: conversationId,
        surface: "file",
      });
    return state ? (
      state.status !== "ready" ? (
        <McpAppPaneStatus state={state} title={title} />
      ) : (
        <McpAppResourceView
          serverName={tool.serverName}
          resourceUri={tool.resourceUri}
          argumentsJson={argumentsJson}
          callToolResultJson={state.callToolResultJson}
          title={title}
          surface="file"
          cascadeId={conversationId}
          modelContext={modelContext}
          readResource={readResource}
          writeResource={writeResource}
        />
      )
    ) : null;
  };
  McpAppFileView = (props) => {
    var writable = useIsMcpAppFileWritable(props.fileUri, props.conversationId);
    return (
      <div className="h-full w-full" data-testid="mcp-app-file-view">
        <McpAppFileViewerInner
          key={[
            props.tool.serverName,
            props.tool.toolName,
            props.fileUri,
            props.conversationId ?? "",
            String(writable),
          ].join("\x00")}
          {...props}
          writable={writable}
        />
      </div>
    );
  };
  EMPTY_MCP_APP_TOOLS = [];
  EMPTY_MCP_FILE_TOOLS = [];
  McpAppFileViewer = ({
    tool: tool,
    fileUri: fileUri,
    supportsModelContext: supportsModelContext,
  }) => {
    var conversationId = useConversationId();
    return (
      <McpAppFileView
        tool={tool}
        fileUri={stripUriFragment(fileUri)}
        conversationId={conversationId}
        supportsModelContext={supportsModelContext}
      />
    );
  };
  CustomFileViewer = ({
    viewer: viewer,
    fileUri: fileUri,
    conversationId: conversationId,
    supportsModelContext: supportsModelContext,
  }) =>
    viewer.kind === "sidecar" ? (
      <SidecarFileViewer
        view={viewer.view}
        filePath={parseUri(fileUri).fsPath}
        conversationId={conversationId}
      />
    ) : (
      <McpAppFileViewer
        tool={viewer.tool}
        fileUri={fileUri}
        supportsModelContext={supportsModelContext}
      />
    );
  CURSOR_KEY_MOTION_MAP = {
    ArrowDown: {
      kind: "verticalMove",
      delta: 1,
    },
    ArrowUp: {
      kind: "verticalMove",
      delta: -1,
    },
    PageDown: {
      kind: "verticalMove",
      delta: 20,
    },
    PageUp: {
      kind: "verticalMove",
      delta: -20,
    },
    ArrowLeft: {
      kind: "horizontalMove",
      delta: -1,
    },
    ArrowRight: {
      kind: "horizontalMove",
      delta: 1,
    },
    Home: {
      kind: "lineEdge",
      edge: "start",
    },
    End: {
      kind: "lineEdge",
      edge: "end",
    },
  };
  IDENTIFIER_CHAR_REGEX = /[\p{L}\p{N}_$]/u;
  IDENTIFIER_REGEX = /^[\p{L}_$][\p{L}\p{N}_$]*$/u;
  getLineContentElement = (lineElement) =>
    lineElement?.querySelector("[data-line-tokens]") ??
    lineElement?.querySelector(".line-content") ??
    null;
  VirtualizedCodeLineRow = React.memo(
    ({
      lineNumber: lineNumber,
      line: line,
      comments: comments,
      findHighlights: findHighlights,
      lineNumberWidth: lineNumberWidth,
      onStartComment: onStartComment,
      fileUri: fileUri,
      isSelected: isSelected,
      cursorCol: cursorCol,
      selInLine = false,
      selStartCol: selStartCol,
      selEndCol: selEndCol,
      foldRange: foldRange,
      folded: folded,
      onToggleFold: onToggleFold,
      wordWrap = true,
      vcsChange: vcsChange,
      occurrenceHighlights: occurrenceHighlights,
    }) => {
      var handleClick = React.useCallback(() => {
          var lineText = line.tokens.map((token) => token.text).join("");
          onStartComment(lineNumber, lineText);
        }, [lineNumber, line, onStartComment]),
        sliced = React.useMemo(() => {
          var lineText = line.tokens.map((token) => token.text).join(""),
            highlights = [];
          if (occurrenceHighlights && occurrenceHighlights.length > 0) {
            highlights.push(...occurrenceHighlights);
          }
          if (comments && comments.length > 0)
            for (let comment of comments) {
              let startLine = comment.initialPositioning.startLine,
                endLine = comment.initialPositioning.endLine,
                textSelection = comment.initialPositioning.textSelection,
                commentRanges = [];
              if (textSelection === "") {
                if (lineNumber === startLine) {
                  commentRanges.push({
                    startCol: 0,
                    endCol: lineText.length,
                  });
                }
              } else {
                pushCommentLineHighlightRange(
                  commentRanges,
                  lineText,
                  startLine,
                  endLine,
                  textSelection,
                  lineNumber
                );
              }
              commentRanges.forEach((item) => {
                highlights.push({
                  ...item,
                  highlightClass: "bg-comment-highlight text-foreground",
                  priority: 2,
                });
              });
            }
          if (findHighlights && findHighlights.length > 0) {
            highlights.push(...findHighlights);
          }
          if (selInLine) {
            highlights.push({
              startCol: selStartCol,
              endCol: selEndCol,
              highlightClass: "bg-selection-background file-viewer-selection",
              priority: 4,
            });
          }
          return highlights.length > 0 ? highlights : undefined;
        }, [
          comments,
          findHighlights,
          line,
          lineNumber,
          occurrenceHighlights,
          selInLine,
          selStartCol,
          selEndCol,
        ]);
      sliced = applyTokenHighlights(line.tokens, sliced);
      return (
        <div
          data-file-uri={fileUri}
          data-line-number={lineNumber}
          data-line-start={lineNumber}
          data-line-end={lineNumber}
          className={joinClassNames(
            "code-line group flex min-h-[1.2rem] relative items-center font-mono text-sm",
            isSelected && "selected",
            selInLine && "code-line-active"
          )}
        >
          <div
            data-testid="code-gutter"
            className={joinClassNames(
              "line-number font-mono select-none text-right shrink-0 tabular-nums flex items-center justify-end self-stretch",
              wordWrap ? "mr-8 relative" : "box-content pr-8 sticky left-0 z-20 bg-background"
            )}
            style={{
              width: lineNumberWidth,
              color: "var(--editor-line-number-foreground, rgba(128 128 128 / 0.5))",
            }}
          >
            {foldRange && (
              <button
                type="button"
                data-testid={`fold-toggle-${lineNumber}`}
                aria-label={folded ? "Unfold code block" : "Fold code block"}
                onClick={(event) => {
                  event.stopPropagation();
                  onToggleFold?.(lineNumber);
                }}
                className={joinClassNames(
                  "absolute cursor-pointer text-muted-foreground hover:text-foreground p-0.5 rounded flex items-center justify-center transition-opacity duration-150",
                  wordWrap ? "-right-6" : "right-2",
                  folded
                    ? "opacity-100 text-foreground"
                    : joinClassNames(
                        "can-hover:opacity-50 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity",
                        "hover:!opacity-100 focus:!opacity-100"
                      )
                )}
                title={
                  folded
                    ? `Unfold lines ${lineNumber + 1}-${foldRange.endLine}`
                    : `Fold lines ${lineNumber + 1}-${foldRange.endLine}`
                }
              >
                <SymbolIcon name={folded ? "chevron_right" : "keyboard_arrow_down"} size={14} />
              </button>
            )}
            {lineNumber}
            {vcsChange && (
              <span
                data-testid={`vcs-gutter-${vcsChange}`}
                data-vcs-change={vcsChange}
                aria-hidden="true"
                className={joinClassNames(
                  "pointer-events-none absolute w-[3px] rounded-[1px]",
                  wordWrap ? "-right-1.5" : "right-[26px]",
                  vcsChange === "added" && "top-0 bottom-0 bg-emerald-500",
                  vcsChange === "modified" && "top-0 bottom-0 bg-sky-500",
                  vcsChange === "deleted" && "bottom-0 h-1.5 bg-rose-500"
                )}
              />
            )}
            {!wordWrap && (
              <GutterHoverCommentButton
                className={joinClassNames(
                  "opacity-0 pointer-events-none group-[:hover]:opacity-100 group-[:hover]:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity",
                  "absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-30"
                )}
                onClick={handleClick}
              />
            )}
          </div>
          <div
            className={joinClassNames(
              "line-content relative flex-grow flex items-center",
              wordWrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"
            )}
          >
            {wordWrap && (
              <GutterHoverCommentButton
                className={joinClassNames(
                  "opacity-0 pointer-events-none group-[:hover]:opacity-100 group-[:hover]:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity",
                  "absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                )}
                onClick={handleClick}
              />
            )}
            <div data-line-tokens="">
              <CodeLineTokensWithCaret sliced={sliced} cursorCol={cursorCol} />
            </div>
            {folded && foldRange && (
              <button
                type="button"
                data-testid={`folded-badge-${lineNumber}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onToggleFold?.(lineNumber);
                }}
                title={`Unfold lines ${lineNumber + 1}-${foldRange.endLine}`}
                className="inline-flex items-center text-[10px] leading-tight bg-muted/40 hover:bg-muted/80 text-muted-foreground hover:text-foreground px-1.5 py-0.5 rounded cursor-pointer select-none ml-2 font-sans border border-border/50 shrink-0"
              >
                {"... "}
                {foldRange.endLine - lineNumber}
                {" lines"}
              </button>
            )}
          </div>
        </div>
      );
    }
  );
  VirtualizedCodeLineRow.displayName = "VirtualizedCodeLineRow";
}
