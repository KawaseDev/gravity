// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (21_workflows_and_panels)
 * Description: Workflow specs, side panels, workspace inspectors
 * Top-level functions: 264 | JSX elements: 1379 | Exports: 144 | Imports from 20 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  AgentManagerServicesContextProvider,
  codeiumCommonPb,
  clone,
  identity,
  create,
  useAgentManagerServicesContext,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  getGenericStepRenderInfo,
  trajectoryFileDiffsSelector,
  artifactSnapshotsSelector,
  analyticsEvents,
  uiErrorIds,
  generateUuid,
  Emitter3,
  resolveLanguageFromPath,
  parseUri,
  Diff,
  trajectoryToSlice,
  makeDiffBoxKey,
  geminiCoderTrajectoryPb,
  timestampDate,
  platformBasename,
  fromJsonString,
  tryNormalizeUri,
  areUrisEqual,
  normalizeUriKey,
  toFileUri,
  matchUriAuthority,
  toJsonString,
  findBackgroundTaskById,
  stripUriFragment,
} from "./04_protobuf_xstate_diff";
import {
  noopStateProvider,
  isPlainObject4,
  isTmpAbfsMountPath,
  ARTIFACT_MAX_WIDTH_MAP,
  ListMcpResourcesRequestSchema,
  SIDEBAR_SELECT_ITEM_COMMANDS,
  BASE_COMMAND_METADATA,
  asWorkspaceUri2,
  useFeatureManager,
  useLatestRef4,
  usePersistentState,
  CONVERSATION_MAX_WIDTHS,
  stringifyWithBigInt,
  joinClassNames,
  ConversationGroupConfigSchema,
  getMendelStringProvider,
  isRemoteCustomizations,
  connectErrorFrom,
  SearchContextRequestSchema,
} from "./05_connectrpc_services";
import {
  selectActiveOrParentCascadeId,
  selectHasLoadedInitialSummaries,
  getPersistentSidePanelTabs,
  createSidePanelV2Scope,
  reorderTabs,
  selectActiveOrChildCascadeId,
  getSidePanelTabId,
  setTabScrollPosition,
  keyOf,
  TokenizationServiceProvider,
  FeatureManagerProvider,
  getTabConversationId,
  useFileSystemProvider,
  updateBrowserSubagentView,
  getSidePanelContentKey,
  setMcpAppInvocation,
  slice,
  trySanitizeUrl,
  getCascadeWorkingStatus,
  setActiveTab,
  setSectionOpenState,
  refreshFileTree,
  setIsFindBarVisible,
  map2,
  formatDiffSourceLabel,
  editFileComment,
  isPersistentTab,
  getSidePanelPane,
  sidePanelActionRouter,
  getPanelScopeKey,
  setArtifactsMetadata,
  sidePanelActionRouter2,
  initialTrajectorySummariesState,
  getLegacySidePanelTabId,
  sidePanelActionRouter3,
  getRevealInFileManagerLabel,
  selectTrajectorySummaries,
  windowOpen,
  sidePanelActionRouter4,
  sidePanelActionRouter5,
  getTrajectorySummary,
  selectCurrentAuthState,
  setContent2,
  selectCommentsDiffs,
  setActiveTab2,
  selectSidebarProjectIds,
  getSidePanelViewMode,
  toggleSidePanelSidebar,
  resultEqualityCheck,
  useStore,
  useSidebarProjectLabel,
  getRootSidePanelBrowserTabs,
  selectSidePanelCustomView,
  useDispatch,
  selectSidePanelTabContent,
  useSelector,
  isSidePanelModeSidebarOpen,
  selectAllDiffsExpanded,
  useObservableSelector,
  getAccessibleButtonProps,
  formatErrorMessage,
  selectStartingConvoProjectId,
  selectDiffAccordionStates,
  useStoreState,
  subscribeScreenReaderMode,
  useObservableState,
  getScreenReaderMode,
  SettingsContext,
  setPendingChatDrop,
  openUrlInNewTab,
  useShowNotification,
  selectSidePanelTabContent2,
  useTokenizationService,
  getMcpAppTabId,
  selectFileViewState,
  transformTabAndClearPaneData,
  useTokenizationState,
  selectReviewChangesState,
  usePrefValueStrict,
  resolveBattleModeInfo,
  useSettingsFeature,
  announceToScreenReader,
  selectIsBattleMode,
  skipToken,
  setDragOverChatCascadeId,
  selectIsSidePanelMaximized,
  prefersReducedMotion,
  useAgentBrowserToolsSetting,
  FileSystemProvidersContext,
  usePrefersReducedMotion,
  setMagicWorkspaceSelected,
  findSidePanelTabContentByType,
  useProjectManagementService,
  AgentWindowConfigurationContext,
  clearTerminalSelectionRequest,
  useNuxesProvider,
  addFileComment,
  setSidebarOpen2,
  deleteFileComment,
  getSidePanelV2Pane,
  updateDiffComments,
  setActiveCommentTarget,
  isDev,
  getOsName,
  promoteTab2,
} from "./06_redux_settings_zod";
import {
  SYMBOL_ICON_NAMES,
  SymbolIcon,
  renderIconFromUri,
  formatLineRangeFragment,
  parseLineRangeFragment,
  toZeroBasedLine,
  getSelectionLineRange,
  dataUrlToUint8Array,
} from "./07_icons_and_svg_primitives";
import {
  actionCreator3,
  dirname,
  selectIsConversationFocused,
  api2,
  extractTextFileContents,
  isEditorStateEmpty2,
  getBinaryFileBlobUrl,
  LoadingSpinner,
  FolderPlusIcon,
  SparklesIcon,
  TerminalSquareIcon,
  SymbolOrTerminalIcon,
  api3,
  api6,
  api7,
  insertContextScopeMention,
  api8,
  getVcsWorkspaceKey,
  useGetAllWorkflowsQuery,
  useGetAllRulesQuery,
  selectVcsResolvedState,
  AgentServiceContext,
  useListMcpPromptsQuery,
  useAnalyticsService,
  selectActiveAgentCount,
  useGetSlashCommandsQuery,
  useRecordError,
  useFetchAllRules,
  openSshConnectDialog,
  insertTextIntoEditor,
  DiffSplitIcon,
  DiffStackedIcon,
  formatCompactRelativeTime,
  FileExplorerIcon,
  FinderIcon,
  selectColorTheme,
  selectSshConnectAttempt,
  formatDuration,
  collectPaneIds,
  selectTrajectoryTitle,
  findLayoutPaneByCascadeId,
  splitPane,
  CollapseAllIcon,
  selectCreditsState,
  closePane,
  ExpandAllIcon,
  resetPane,
  usePortalContainer,
  defaultDownloadFeature,
  serializeTurnFileDiffArgs,
  ThrottledRunner,
  filterValidConversationGroups,
  parseUri2,
  serializeConversationGroups,
  selectParentConversationId,
  selectUserStatus,
  useTrajectorySummariesObservable,
  useAgentServiceContext,
  useGetRepoInfosQuery,
  vcsSubscribe,
  vcsUnsubscribe,
  basename2,
  getFileContentsError,
  pluginConnectionsApi,
  refreshPluginAuthProviders,
  extname,
  getWorkspaceDisplayName,
} from "./08_ui_primitives_floating_date";
import {
  VerticalScrollFade,
  useDraggableFileScopeItem,
  Button,
  FloatingAntigravityLogo,
  BuildBindingsContext,
  useBuildBindings,
  ContextMenu,
  LinkWrapper,
  ModalTitle,
  CompactTooltipBaseUi,
  classifyUrlBadge,
  useCortexStepHandler,
  Modal,
  PanelScopeContext,
  useConversationId,
  ConversationLocationProvider,
  BrowserPaneContext,
  FileIconThemeProvider,
  HoverOverlay,
  HoverOverlayTrigger,
  HoverOverlayPortal,
  HoverOverlayPositioner,
  HoverOverlayPopup,
  usePreviewLinkClickHandler,
  isEditableElement,
  ModalCloseButton,
  formatMenuAccelerator,
  useScrollOverflow,
  CortexStepHandlerProvider,
  HorizontalScrollFade,
  FileOrFolderIcon,
  createArtifactRef,
  getPathBasename,
  formatCompactPath,
  classifyArtifactUri,
  isConversationBrainPath,
  copyTextToClipboard,
  getFileKindFromExtension,
  getMediaContextMenuItems,
  getArtifactIconName,
  isUserUploadedArtifactUri,
  getArtifactMediaKind,
  useAgentStateProvider,
} from "./09_agent_state_and_modals";
import {
  AgentWindowConfigProvider,
  useClaimScrollContainer,
  ScrollContainerProvider,
  RenderConfigProvider,
  GoogleDriveFileIcon,
  AdminSettingsPolicyProvider,
  useLogEvent,
  useLogClickEvent,
  useReadFile,
  useFileChangeNonce,
  svgToDataUrl,
  LogoOrSymbolIcon,
  createCopyMenuItem,
  extractSelectableText,
  parseUriWithGroupKey,
  stripMarketplaceItemPrefix,
  shouldStretchSvgToPane,
  generateUuid2,
  useStableUuid,
  useOpenUrlHandlers,
  InputBoxContext,
  useAgentWindowConfig,
  useRenderConfig,
  useScrollContainer,
  useOpenPluginPage,
  ScrollContainerClaimContext,
} from "./10_window_render_artifacts";
import {
  useCommandsService,
  useCommandHandler,
  useIsMobileLayout,
  useIsSplitViewEnabled,
  useRouter,
  useConversationCapabilities,
  useBrowserAuxPane,
  useKeybindingLabel,
} from "./11_tanstack_dnd_browser_history";
import {
  filterCachedContextPrefix,
  useTrajectorySummary,
  getRelativeScrollTop,
  useParentCascadeId,
  filterAndSortContextItems,
  Link,
  HtmlSandboxFrame,
  Provider2,
  useIsConversationPinned,
  useTrajectoryTitle,
  SlashCommandMetadataProvider,
  useBattleModeInfo,
  useCurrentProjectId,
  useIsPendingUserInteraction,
  usePendingWaitingStep,
  contextCacheEpoch,
  useTrajectoryId,
  useOpenConversation,
  contextSearchResetSeq,
  useTrajectoryProjectId,
  useRestoredDiffDrafts,
  contextSearchCache,
  useFocusMatchingSplitPane,
  prefetchedProviderIds,
  useBattleId,
  inFlightContextPrewarms,
  CommentBox,
  PendingCommentItem,
  SelectionPopupContainer,
  SelectionPopup,
  useBuildHrefCallback,
  useOpenConversationFromSource,
  formatProviderQueryKey,
  useTabSearchParam,
  useSetTabSearchParam,
  getContextSearchSeq,
  useMarkedAsUnread,
  useRouterState,
  useBuildHref,
  abortInFlightContextQuery,
  useIsAuxPaneRedesignEnabled,
  FindContext,
  useTrajectorySummaryMeta,
  usePanelScope,
  FindOwnershipContext,
  InputRegistryContext,
  useContextProviders,
  parseConversationUrl,
  useJsonStableMemo,
  useActiveCascadeId,
  useTopLevelTrajectorySummaries,
  useIsSidePanelPopover,
  useHasRunningSubagents,
  collectElementTextNodes,
  useOnCommentScopeChange,
  getNextContextSearchSeq,
  useCommentScope,
  useFindContext,
  getCachedSearchEntry,
  cacheContextSearchResult,
  usePaneFindOverrideState,
  ContextScopeMenuOption,
  createRangeFromNodeOffsets,
  appendCachedContextSearchPage,
  useIsBattleActive,
  prewarmContextProviderCache,
  useIsTouchInput,
  ContextScopeOption,
  useGetConversationEnvironmentId,
} from "./12_comments_find_editor";
import {
  canUseBrowserPane,
  setSensitivityLevel,
  usePendingSensitivityLevel,
  useCopyToClipboard,
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  ToggleSwitch,
  openOrFocusFindBar,
  useClaimCustomFind,
  useResolvedPanelScope,
  useOpenAuxTab,
  useBrowserPane2,
  getPanelScopeKey2,
  defaultSettingsRegistry,
} from "./13_dev_controls_and_flags";
import {
  syncConversationTerminals,
  CustomizationTokenBars,
  ButtonLink,
  TerminalStoreContext,
  needsMcpServerAuth,
  useProjectTerminology,
  excludeMcpServersNeedingAuth,
  OverlayScrollbarsManager,
  PluginConnectionsSection,
  DropdownMenu,
  OverlayScrollbar,
  DropdownMenuTrigger,
  InlineEditableTitle,
  DropdownMenuContent,
  DropdownMenuItem,
  MenuSeparator,
  DropdownMenuGroup,
  OverlayMenuGroupLabel,
  getPluginHealth,
  useConversationTerminals,
  OverlayMenuSubmenu,
  useMcpServerRows,
  useConversationActiveTerminalId,
  OverlayMenuSubmenuTrigger,
  useProjectTerminals,
  useCustomizationTokenBase,
  useIsTerminalWorkspaceLoaded,
  useSidecarViews,
  useIsConversationTerminalsLoaded,
  useProjectActiveTerminalId,
  getSidecarTabTitle,
  isEnabledOAuthMcpServer,
  useConversationTerminalScope,
  useLoadAndWatchTerminals,
  getScopedTerminals,
  getConversationTerminals,
  PluginConnectionCloud,
  DismissibleErrorBanner,
  PluginAccountsSection,
  getOAuthFlowMode,
  useMcpOAuthHandlers,
  getPendingCreateProvider,
  SettingsModalProvider,
  getProjectTerminals,
  McpConfigModal,
  closeTerminalProcess,
  getPluginMcpVariableSpecs,
  useProject4kCustomFlags,
  filterMissingMcpSpecs,
  registerTerminalFocusHandler,
  useListTerminals,
  useTerminalSplitGroups,
  useInterval,
  isModifiedClickEvent,
  hydrateProjectTerminals,
  isTerminalScopeLoaded,
  useRemotePlugins,
  useAgentExecutionConfig,
  useCascadeConfig,
  getCatalogEntryId,
  isSkillCatalogEntry,
  CAUTION_DISPLAY_LABELS,
  isBuiltinPluginPath,
  fileUriToPath,
  useTerminalStore,
  formatGeminiDisplayPath,
  setProjectActiveTerminalId,
  getPosixBasename,
  getGoogle3DepotPath,
  hasMissingMcpVariables,
  getDepotPathCautions,
  createPluginMcpVarsRequest,
  getPluginId,
  usesHeaderVariableAuth,
  useInlineRename,
} from "./14_terminal_settings_onboarding";
import {
  HeaderButtonIcon,
  resolveStepRendererConfig,
  useIsBattleModeFork,
  _ansiColors,
} from "./15_xterm_terminal_engine";
import {
  useVcsUiStrategy,
  VcsPrimaryAction,
  HomeDirProvider,
  FileThemeIcon,
  normalizeSshConfigHosts,
  style3,
  partitionSshHosts,
  getPanelScopeConversationId,
  useIsConversationStarting,
  useLsTerminalBackend,
  useTerminalFeatureConfig,
  useHiddenSshConfigHosts,
  useCreateTerminal,
  useSshRemoteHosts,
  useIsSidePanelOpen,
  useConnectSshHost,
  useIsSidebarModal,
  useOpenExternalLink,
  formatSshConnectProgress,
  useActiveNux,
  useConversationProjectLabel,
  NuxCard,
  useResolveProjectResources,
  findInstalledSkill,
  useEventCallback,
  getInstalledSkillDir,
  getSkillDiscoverySources,
  useOptionalCustomizationsStore,
  useVcsActionProgress,
  useIsCoordinator,
  useCascadeProjectId,
  clearVscodeCssVariables,
  useSetNuxTriggers,
  usePinnedConversationsOrder,
  HomeDirContext,
  useVcsSubscription,
  useResolveParentUrl,
  useWorkspaceScope,
  useSurfaceContext,
  useIsSidebarRedesignEnabled,
  useVcsFileContentLookup,
  useConversationProjectId,
  nuxTriggerByContentType,
  useSubConversationsStatus,
  useEffectiveProjectId,
  useSingletonOrEmptyArray,
  useCurrentWorkspaceUri,
  useGetRevertPreviews,
  normalizeSidebarSectionId,
  getVcsOperationBadge,
  createCosDashboardContent,
  safeWindow,
  useRevertToStep,
  useArtifactsDir,
  usePinnedProjectIds,
  useSidebarOpenContext,
  useOpenLink,
  getTerminalBufferLine,
  getEnabledLocalSshFeature,
  CanPinWorkspaceContext,
  useWorkspaceFolderUris2,
  useTogglePinnedProject,
  useIsArtifactUri,
  useCloseAuxPaneTab,
  openSafeUrlInNewTab,
  useInsertPromptIntoEditor,
  useNavigateHome,
  useConversationWorkspaceUri,
} from "./16_customizations_fastpick_sidebar";
import {
  processLineDiffBlocks,
  CodeBlock,
  DiffRowRenderer,
  Provider3,
  StringOrImageDiffView,
  useVirtualizer,
  buildDiffRenderRows,
  mapDiffHunksToTokens,
  rangeExtractor,
  observeElementRect,
  feature2,
  joinTokenText,
  ImageDiffView,
  getDiffCommentGutterWidth,
  createSearchCorpusBuilder,
  groupFindHighlightsByKey,
  extractDiffRowSearchCells,
  acquireFindHighlights,
  isImageFileUri,
  useHostThemeStatus,
  releaseFindHighlights,
  resolveDiffImageSrc,
  createSearchRegExp,
  useNuxForLocation,
  findTextMatches,
  useFindHighlights,
  useOnConversationSwitch,
  queryPrintRootElement,
} from "./17_markdown_unified_remark";
import {
  useSidecarViewsByEntrypoint,
  InlineCommentSpacer,
  LineCommentTriggerProvider,
  AgentStatusIcon,
  HighlightedCommandLine,
  useLogMcpAppEvent,
  CommandOutputView,
  useUpdateConversationAnnotations,
  useOpenAuxPanelTab,
  CommentableContent,
  useReviewCommentsActions,
  useOpenSidecarTab,
  useConversationActions,
  appendMissingQueryParams,
  appendConversationIdParam,
  defaultStepRenderers,
  SidecarIframeActionsContext,
  CustomMarkdown,
  installAnimationPhaseSync,
  jslogRegistry,
  dtc,
  clearElementJslogCache,
  useTextSelection,
  useShortcutMatcher,
  useSendMessageIntent,
} from "./18_mcp_and_tool_cards";
import {
  useEnvironmentName,
  useTrackRerenders,
  useSidebarDecorations,
  CustomFileViewer,
  getMcpToolTitle,
  SidecarActionsMenu,
  ConversationStatusBadges,
  CoordinatorRowIcon,
  DeleteConversationModal,
  ResizableSplitPane,
  InTabSidebarLayout,
  useForkTargets,
  useCustomFileViewer,
  useForkConversation,
  normalizeFileUri,
  useClaimedScrollContainer,
  userInteraction,
  CenteredLoadingSpinner,
  useFileViewerWordWrap,
  ProjectGlyphIcon,
  useHasCascadeEnvironment,
  useConversationSubtitle,
  useChatPills,
  buildSidecarAnalyticsExtra,
  createMcpAppViewTab,
  useIsConversationRunning,
  parseTree,
  useIsConversationUnread,
  useIsCoordinatorConversation,
  InTabSidebarCloseContext,
  useMcpAppsByEntrypoint,
  useCloseInTabSidebar,
  useFileExtension,
} from "./19_onboarding_and_chat_steps_a";
import {
  OverviewPanelContent,
  PluginReviewModals,
  useInstalledSkills,
  useCustomizationsAnalytics,
  HeaderActionButtons,
  BackgroundTaskOutputView,
  HeaderTitle,
  HeaderTitle3,
  HeaderTitle4,
  FileTitle,
  HeaderTitle5,
  MarkdownRenderer2,
  SidebarSection,
  BackgroundTaskHeaderTitle,
  SidePanelHeaderTitle,
  McpAppView,
  FileExplorerPanelView,
  CommentableImageViewer,
  SidePanelArtifactView,
  TrajectorySliceView,
  ActionSkeleton,
  TagPill,
  CustomizationNewBadge,
  UserCountBadge,
  usePluginInstallFlow,
  useMarketplaceCatalogEntry,
  useSidePanelFocusRequest,
  useResolvedDiffGroups,
  useInstalledPluginById,
  SidebarArtifactsSection,
  useInstalledPluginBySource,
  useVcsFileDiff,
  BackgroundTasksSection,
  ReviewChangesHeaderTitle,
  useCustomizationsActions,
  useOpenDiffFile,
  useFindInPane,
  useResolvedDiffStats,
  TerminalsHeaderTitle,
  usePluginSidecarStatuses,
  PluginSuggestionCard,
  SidePanelFocusHandler,
  TerminalHeaderActions,
  ChangedFilesList,
  Feature,
  useFileContents,
  ArtifactPreviewFallback,
  useRestoreScrollPosition,
  CustomizationLogo,
  useOpenConversationLink,
  DocumentsSection,
  PluginLogoIcon,
  useRefreshFileContents,
  getAncestorDirectoryUris,
  formatDiscoverySources,
  resolveFileTreeRootUris,
  hasDiscoverySources,
  useResolveArtifactUrl,
  PdfArtifactViewer,
  AudioFilePlayer,
  useSidePanelFileTreeState,
  printElementToPdf,
  onReviewContents,
  useDiffViewModes,
  useWorkspaceExplorer,
  normalizeUriForCompare,
  useWorkspaceUris,
  useMinActiveDuration,
  useArtifactViewHeader,
  useOpenReviewChangesTab,
  useCascadeContextValue,
} from "./20_chat_steps_and_diff_ui";
import {
  PickerStatusMessage,
  formatEmptySshHostsMessage,
} from "./22_best_of_n_and_conversation_ui";
export let CollapsibleSectionHeader;
export let ReviewChangesPanel;
export let buildCitcWorkspaceEntrypoint;
export let useConversationCopyActions;
export let buildCogWorkspaceEntrypoint;
export let buildAbfsWorkspaceEntrypoint;
export let SidecarEventPayload;
export let BreadcrumbNav;
export let FindBar;
export let SidecarLogsModal;
export let OSFileExplorer;
export let VmPausedNotice;
export let createNewProjectMenuItem;
export let BrowserSubagentView;
export let useConversationBreadcrumbData;
export let useFileViewerHeaderActions;
export let sidebarDropdownEntrypoints;
export let useDirectoryViewHeaderActions;
export let FileViewer;
export let FilePreviewModeToggle;
export let sidebarDropdownEntrypoints2;
export let TerminalSplitContainer;
export let sidebarDropdownEntrypoints3;
export let buildMagicWorkspaceEntrypoint;
export let TerminalTabIcon;
export let McpAppFrameProvider;
export let AuxPaneMcpAppSlot;
export let GlobalMcpAppSlot;
export let RunCommandLineDisplay;
export let VirtualFileViewer;
export let SidecarIframeView2;
export let CategoryMentionOption;
export let ConversationStepProviders;
export let Sidebar;
export let SingleFileDiffViewer;
export let FileTreeFilterInput;
export let useReviewChangesHeaderActions;
export let DirectoryViewer;
export let ConversationRow;
export let McpAppSlotsContext;
export let DEFAULT_REMOTE_ENVIRONMENT;
export let selectAgentBrowserTools;
export let useIsSidePanelMaximized;
export let useConversationForkActions;
export let tag;
export let getMagicWorkspaceTooltip;
export let useSlashCommandsAndCategories;
let FindBarMatchCount;
let VCS_STATUS_ADDED;
let strictUrlRegex;
let scrollContainerLayout;
let WebLinksAddon;
let useTruncatedTitle;
let buildConversationSubmenuItems;
let useWorkspacePathInfo;
let ReviewChangesSidebarSplitPane;
let FindBarNavButtons;
let BreadcrumbSegment;
let DiffGroupFilesList;
let FindBarCloseButton;
let SidebarShowMoreButton;
let HoverCardMetaRow;
let SidecarLogsViewer;
let CsvFileViewer;
let TerminalProcessItem;
let TerminalConversationGroup;
let FileContentStatusView;
let TerminalSidebar;
let SidePanelContent;
let NotebookCellOutput;
let FileViewPaneContent;
let SidePanelViewport;
let NotebookCodeCell;
let FileDiffPaneContent;
let NotebookCell;
let TerminalSelectionPopup;
let SidePanelTabContainer;
let TerminalTabNuxPopover;
let NotebookViewer;
let PASSWORD_PROMPT_REGEX;
let useConversationAncestors;
let EMPTY_SERVER_NAME_SET;
let useLiveFileContentLookup;
let useXtermInstance;
let handleClose;
let EMPTY_TRAJECTORY_DIFFS;
let FileViewerInner;
let TerminalPane;
let ConversationMenuItems;
let buildNewProjectEntrypoint;
let ConversationKebabMenu;
let MCP_SPEC_STATUS_LABELS;
let useFileViewerContextMenu;
let FileDiffAccordionHeader;
let ConversationHoverCardBody;
let SourceFileViewer;
let TerminalPanel;
let AgentWindowErrorBoundary;
let ConversationHoverCard;
let PLUGIN_DETAIL_TABS;
let EMPTY_TURN_DIFFS;
let ImageFileViewer;
let AgentWindowErrorFallback;
let VideoFileViewer;
let GlobalWindowErrorReporter;
let PdfFileViewer;
let DEFAULT_DIFF_EXPANSION;
let AgentWindowErrorBoundaryWrapper;
let noopDecorationToggle;
let CommentableNotebookViewer;
let McpAppSlot;
let crashReportInitPromises;
let MarkdownFileViewer;
let useFileComments;
let EMPTY_DIFF_COMMENTS;
let SLASH_COMMAND_NAME_REGEX;
let commandLineDisplay;
let compareFileTreeEntries;
let expandVisibleDiffWindow;
let useCustomSidePanel;
let TEMP_MEDIA_STORAGE_DIRS;
let useDiffComments;
let toFileTreeEntry;
let FileHeaderItem;
let FileExplorerHeaderActions;
let EMPTY_SPLIT_GROUPS;
let HOOK_LIFECYCLE_EVENTS;
let CommentableSingleFileDiff;
let computeDiffCommentHighlights;
let sidePanelViewRegistry;
let tableValidationCache;
let EMPTY_URI_SET;
let mergeDiffHighlights;
let SidePanelHeader;
let HoveredSplitGroupContext;
let useRetargetStagedUpload;
let SingleFileDiffViewerInner;
let VirtualizedDiffViewer;
let SidePanelHeaderContainer;
let MemoryUsageSampler;
let useBuildStepHandler;
let appendCommentHighlightRange;
let useSidePanelScrollPosition;
let ArtifactSnapshotsSync;
let ResolvedSingleFileDiffView;
let LongAnimationFrameSampler;
let FetchedSingleFileDiffView;
let EMPTY_VCS_STATUS_RESULT;
let ConnectedDiffViewer;
let FindBarOptionToggles;
let ThemeAndLayoutCssVariables;
let EMPTY_VCS_STATES;
let ReviewChangesScrollContext;
let FindBarSearchInput;
let EMPTY_LABS_FLAGS;
let collator;
let VCS_STATUS_ADDED_STAGED;
let ReviewChangesPanelInner;
let renderMenuSymbolIcon;
let VCS_STATUS_UNTRACKED;
let VCS_STATUS_DELETED;
let SPLIT_ROLE_GLYPHS;
let hasReportedSidebarLoad;
let DynamicContextProviderOption;
let VCS_STATUS_MODIFIED;
let icon;
let EMPTY_GROUP_REGISTRY;
let toQueryMatchRanges;
let EMPTY_CONVERSATION_GROUPS;
let isTopLevelNamedConversation;
let ConversationCategoryMenuOption;
let useSyncSidePanelTabParam;
let GoogleDriveCategoryMenuOption;
let sidecarTabIconCache;
let EMPTY_SIDEBAR_SPACING_MAP;
let McpServerMentionOption;
let NOTEBOOK_IMAGE_MIME_TYPES;
let useTerminalFocusRequest;
let EMPTY_SHORTCUT_LABEL_MAP;
let PLUGIN_HEALTH_BADGE_CLASSES;
let McpServersMentionOption;
let mcpAppTabIconCache;
let extensionViews;
let PLUGIN_HEALTH_ICONS;
let PluginsMentionOption;
let useTerminalSelectionActions;
let mcpAppTools;
let RulesMentionOption;
let PRINTABLE_ASCII_CHAR_REGEX;
let TerminalMentionOption;
let MENTION_PROVIDER_REGISTRY;
let SKILL_MATCH_STOPWORDS;
let selectReadyMcpServersKey;
let artifactTabIconCache;
let TerminalPredictiveEcho;
let STATUS_BANNER_STYLES;
let EMPTY_SLASH_COMMANDS2;
let BaseSerializeHandler;
let selectInstalledPlugins;
let MEDIA_ZOOM_MIN;
let MEDIA_ZOOM_MAX;
let fileTabIconCache;
let MEDIA_ZOOM_STEP;
let PROJECT_BADGE_SELECTOR_OPTIONS;
let renderMcpStatusDot2;
let EMPTY_REPO_BRANCHES;
let StringSerializeHandler;
let renderGroupMenuIcon;
let CHECKERBOARD_BACKGROUND_STYLE;
let EMPTY_REPO_URIS;
let HTMLSerializeHandler;
let SerializeAddon;
let icon3;
let useMentionFileSelection;
let EMPTY_VCS_KEYS;
let WebLinkProvider;
let buildLocalNewProjectEntrypoint;
let LINE_DIFF_OPTIONS;
let EMPTY_ELIGIBLE_WORKSPACE_URIS;
export function PluginDisabledBadge({
  disabled: disabled,
  forceDisabled: forceDisabled,
  disabledReason: disabledReason,
}) {
  return forceDisabled ? (
    <TagPill
      variant="destructive"
      title={disabledReason || undefined}
      className="pointer-events-none"
    >
      Blocked
    </TagPill>
  ) : disabled ? (
    <TagPill
      variant="muted"
      title="Disabled. Open the plugin page to finish setup."
      className="pointer-events-none"
    >
      Disabled
    </TagPill>
  ) : null;
}
export function PluginSuggestionCardLoading() {
  return (
    <div
      data-testid="plugin-suggestion-card-loading"
      aria-busy="true"
      className="my-2 max-w-md rounded-xl border border-border flex items-center gap-3 p-3 h-16"
    >
      <div className="w-10 h-10 rounded-lg bg-muted animate-pulse flex-shrink-0" />
      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
        <div className="h-4 w-1/2 rounded bg-muted animate-pulse" />
        <div className="h-3 w-3/4 rounded bg-muted animate-pulse" />
      </div>
      <ActionSkeleton variant="text" className="flex-shrink-0" />
    </div>
  );
}
function isStepAfterLastUserInput(stepIndex, lastUserInputStepIndex) {
  return lastUserInputStepIndex === undefined || lastUserInputStepIndex < stepIndex;
}
function isCascadeRunActive(status) {
  return (
    status === cortexPb.CascadeRunStatus.RUNNING ||
    status === cortexPb.CascadeRunStatus.BUSY ||
    status === cortexPb.CascadeRunStatus.CANCELING
  );
}
function usePluginCardAutoResume(handleInstalled) {
  var isAutoResumeEnabled = useFeatureManager().get("pluginCardAutoResume") ?? false,
    { sendAgentMessage: sendAgentMessage } = useAgentServiceContext(),
    store = useStore(),
    recordError = useRecordError(),
    { logAutoResume: logAutoResume } = useCustomizationsAnalytics(),
    cascadeId = handleInstalled?.cascadeId,
    stepIndex = handleInstalled?.stepIndex;
  handleInstalled = React.useCallback(
    (installInfo) => {
      if (sendAgentMessage && cascadeId && stepIndex !== undefined) {
        var analyticsPayload = {
            id: installInfo.catalogId,
            marketplace: installInfo.marketplace,
            kind: installInfo.kind,
            surface: "chat",
          },
          trajectorySummary = selectTrajectorySummaries(store.getState())[cascadeId];
        if (isStepAfterLastUserInput(stepIndex, trajectorySummary?.lastUserInputStepIndex)) {
          if (isCascadeRunActive(trajectorySummary?.status))
            logAutoResume(analyticsPayload, "skipped_running");
          else {
            var { displayTitle: displayTitle, content: content } = installInfo.signedIn
              ? {
                  displayTitle: `Signed in: ${installInfo.name}`,
                  content: `The user signed in to the plugin "${installInfo.name}" (catalog id: ${installInfo.catalogId}) from the card in your last reply. Retry the task with it.`,
                }
              : {
                  displayTitle: `${installInfo.kind === "skill" ? "Skill" : "Plugin"} installed: ${installInfo.name}`,
                  content: `The user installed the ${installInfo.kind} "${installInfo.name}" (catalog id: ${installInfo.catalogId}) from the suggestion card in your last reply. ${installInfo.kind === "skill" ? "The skill is now available" : "Its customizations are now available"}. If the task needs it, continue the task using it; otherwise, briefly acknowledge the install.`,
                };
            sendAgentMessage({
              recipient: cascadeId,
              content: content,
              displayTitle: displayTitle,
            }).then(
              () => {
                logAutoResume(analyticsPayload, "sent");
              },
              (error) => {
                recordError(uiErrorIds.PLUGIN_CARD_AUTO_RESUME_FAILED, error);
                logAutoResume(analyticsPayload, "failed");
              }
            );
          }
        } else logAutoResume(analyticsPayload, "skipped_stale");
      }
    },
    [sendAgentMessage, cascadeId, stepIndex, store, recordError, logAutoResume]
  );
  if (isAutoResumeEnabled && sendAgentMessage && cascadeId && stepIndex !== undefined)
    return handleInstalled;
}
function OpenPluginPageButton({
  to: to,
  params: params,
  search: search,
  ariaLabel = "Open plugin page",
  onClose: onClose,
  className: className,
}) {
  return (
    <Button asChild variant="ghost" size="icon-lg" aria-label={ariaLabel} className={className}>
      <Link to={to} params={params} search={search} onClick={onClose} className="no-underline">
        <SymbolIcon name="open_in_new" size={20} className="text-main-foreground" />
      </Link>
    </Button>
  );
}
export function PluginDetailContainer({
  layout = "page",
  className: className,
  children: children,
}) {
  return (
    <div
      className={joinClassNames(
        "w-full px-4 pb-4",
        layout === "modal" ? "pt-4" : "pt-1",
        className
      )}
    >
      {children}
    </div>
  );
}
export function LoadingPlaceholder({ noun: noun }) {
  return (
    <div className="flex items-center justify-center gap-2 text-muted-foreground py-12">
      <LoadingSpinner size={16} className="text-muted-foreground" />
      {`Loading ${noun}...`}
    </div>
  );
}
export function CustomizationNotFound({ noun: noun, id: id }) {
  return (
    <div className="text-muted-foreground py-12 text-center">
      {`No ${noun} found for`} <span className="font-mono">{id}</span>.
    </div>
  );
}
function CustomizationDetailHeader({
  name: name,
  titleId: titleId,
  logo: logo,
  badges: badges,
  subtitle: subtitle,
  actions: actions,
  description: description,
  layout = "page",
}) {
  layout = layout === "modal";
  return (
    <div className="flex flex-col gap-3">
      <div
        className={joinClassNames(
          "flex items-center justify-between gap-3 min-w-0",
          layout && "pr-16"
        )}
      >
        <div className="flex items-center gap-3 min-w-0">
          <CustomizationLogo
            src={logo}
            name={name}
            className="w-12 h-12 rounded-xl"
            iconClassName="w-6 h-6 text-muted-foreground/60"
          />
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              <h1
                id={titleId}
                className="text-xl font-medium tracking-tight leading-tight text-foreground truncate min-w-0"
              >
                {name}
              </h1>
              {badges && <span className="shrink-0 flex items-center gap-1.5">{badges}</span>}
            </div>
            {subtitle}
          </div>
        </div>
        <div
          className={joinClassNames(
            "flex items-center gap-1 flex-shrink-0",
            layout && "self-start"
          )}
        >
          {actions}
        </div>
      </div>
      {description && <p className="text-muted-foreground leading-relaxed">{description}</p>}
    </div>
  );
}
export function StatusBanner({ tone: tone, message: message, action: action, testId: testId }) {
  tone = STATUS_BANNER_STYLES[tone];
  return (
    <div
      data-testid={testId}
      className={`p-3 rounded-md border ${tone.box} text-foreground flex items-center justify-between gap-3`}
    >
      <div className="flex items-center gap-2">
        <SymbolIcon name={tone.icon} className={`w-4 h-4 ${tone.iconColor} flex-shrink-0`} />
        <span>{message}</span>
      </div>
      {action && (
        <Button
          variant="secondary"
          size="xs"
          aria-label={action.ariaLabel}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
export function buildMcpErrorDiagnosisPrompt(serverState) {
  var pluginName = serverState.spec?.pluginName;
  return [
    `The MCP server "${serverState.spec?.serverName || "Unknown Server"}"${pluginName ? ` from plugin "${pluginName}"` : ""} failed to start.`,
    "\nError:",
    serverState.error || "Unknown error.",
    "\nDiagnose why it failed. If a dependency it needs (for example node/npx, uv/uvx, python) is missing, check what is installed and tell me how to install it for my OS. If the server config is wrong, propose the fix. When it is fixed, tell me to restart the server from the Customizations tab.",
  ]
    .join("\n")
    .replace(/\]\(/g, "] (");
}
function useFixMcpWithAgent() {
  var logClickEvent = useLogClickEvent(),
    navigateHome = useNavigateHome(),
    enableStandaloneConversations =
      useFeatureManager().get("enableStandaloneConversations") ?? false,
    goToHome = React.useCallback(
      () =>
        enableStandaloneConversations
          ? navigateHome("outside-of-project")
          : navigateHome(undefined, {
              clearProject: true,
            }),
      [navigateHome, enableStandaloneConversations]
    ),
    insertPromptIntoEditor = useInsertPromptIntoEditor({
      goToHome: goToHome,
      draftKey: "__home__",
    });
  return React.useCallback(
    (serverState) => {
      logClickEvent(analyticsEvents.MCP_SERVER_FIX_WITH_AGENT, "mcp_server_fix_with_agent_button");
      insertPromptIntoEditor(buildMcpErrorDiagnosisPrompt(serverState));
    },
    [logClickEvent, insertPromptIntoEditor]
  );
}
function McpServerFixWithAgent({ state: state }) {
  var fixMcpWithAgent = useFixMcpWithAgent(),
    serverName = state.spec?.serverName || "Unknown Server",
    handleClick = React.useCallback(
      (event) => {
        event.preventDefault();
        event.stopPropagation();
        fixMcpWithAgent(state);
      },
      [fixMcpWithAgent, state]
    );
  return (
    <Button
      variant="outline"
      size="xs"
      className="shrink-0"
      data-testid="mcp-server-fix-with-agent"
      tooltip="Ask the agent to diagnose and fix this server"
      aria-label={`Fix with Agent: ${serverName}`}
      onClick={handleClick}
      icon={<SymbolIcon name="auto_awesome" size={12} />}
    >
      Fix with Agent
    </Button>
  );
}
function McpServerRow({
  state: state,
  isExpanded: isExpanded,
  onToggleExpanded: onToggleExpanded,
  isAllowedByAdmin: isAllowedByAdmin,
  isEnabled: isEnabled,
  disabledTools: disabledTools,
  showAuthInput: showAuthInput,
  authCodeInput: authCodeInput,
  onAuthCodeInputChange: onAuthCodeInputChange,
  onAuthCodeSubmit: onAuthCodeSubmit,
  onAuthCancel: onAuthCancel,
  onAuthorize: onAuthorize,
  awaitingBrowserSignIn = false,
  onPasteCodeInstead: onPasteCodeInstead,
  onDisconnect: onDisconnect,
  onToggle: onToggle,
  onDelete: onDelete,
  onRestart: onRestart,
  onConfigure: onConfigure,
  needsConfiguration = false,
  onToolToggle: onToolToggle,
  hidePluginBadge: hidePluginBadge,
  note: note,
}) {
  var serverName = state.spec?.serverName || "Unknown Server",
    originalServerName = state.spec?.originalServerName || serverName,
    length = state.tools.filter((tool) => !disabledTools.includes(tool.name)).length,
    title = isAllowedByAdmin ? undefined : "Blocked by organization policy",
    J = !!state.authUrl && !state.hasAuthToken,
    needsAuth = usesHeaderVariableAuth(state.spec);
  needsAuth = J && !needsAuth;
  J =
    state.status === cortexPb.McpServerStatus.ERROR &&
    !!state.error &&
    isAllowedByAdmin &&
    isEnabled &&
    !J &&
    !needsConfiguration;
  var needsExternalAuth = !onAuthorize && needsAuth,
    effectiveStatus = isAllowedByAdmin ? state.status : cortexPb.McpServerStatus.DISABLED_BY_ADMIN,
    errorMessage =
      needsConfiguration && isAllowedByAdmin
        ? "Configuration parameters are required before this server can be started"
        : needsExternalAuth && isAllowedByAdmin
          ? state.spec?.pluginName
            ? `MCP server ${originalServerName} requires authentication: sign in to "${originalServerName}" in the Accounts section of plugin "${state.spec.pluginName}"`
            : `MCP server ${originalServerName} requires authentication`
          : state.error;
  return (
    <div
      data-testid="mcp-server-row"
      className={joinClassNames(
        "group relative flex flex-col rounded-lg px-3 py-1.5 transition-colors",
        "hover:bg-secondary focus-within:bg-secondary",
        !isEnabled && isAllowedByAdmin && "opacity-60",
        !isAllowedByAdmin && "opacity-70"
      )}
    >
      <div className="flex items-center justify-between min-w-0 min-h-6">
        <div className="flex items-center gap-2 flex-wrap min-w-0 pr-2">
          <span
            className={joinClassNames(
              "font-medium shrink-0",
              !isEnabled && isAllowedByAdmin ? "line-through text-muted-foreground" : "",
              isAllowedByAdmin ? "text-foreground" : "text-muted-foreground"
            )}
            title={title || originalServerName}
          >
            {originalServerName}
          </span>
          {renderMcpStatusDot2(effectiveStatus, needsAuth)}
          {!hidePluginBadge && state.spec?.pluginName && (
            <TagPill variant="purple">
              {"Plugin: "}
              {state.spec.pluginName}
            </TagPill>
          )}
          {onConfigure && isAllowedByAdmin && (
            <Button
              variant="outline"
              size="xs"
              data-testid="mcp-server-configure"
              aria-label={
                needsConfiguration
                  ? `Configure ${originalServerName}, values missing`
                  : `Configure ${originalServerName}`
              }
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onConfigure();
              }}
              icon={<SymbolIcon name="tune" size={12} />}
            >
              Configure
            </Button>
          )}
          {onAuthorize && needsAuth && !needsConfiguration && isAllowedByAdmin && (
            <Button
              variant="outline"
              size="xs"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onAuthorize();
              }}
              icon={<SymbolIcon name="open_in_new" size={12} />}
            >
              Authenticate
            </Button>
          )}
          {onDisconnect && state.hasAuthToken && isAllowedByAdmin && (
            <Button
              variant="outline"
              size="xs"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onDisconnect();
              }}
            >
              Sign out
            </Button>
          )}
          {state.tools.length > 0 && !needsExternalAuth && (
            <Button
              variant="ghost"
              size="xs"
              aria-expanded={isExpanded}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onToggleExpanded();
              }}
              className="text-muted-foreground hover:text-foreground font-normal px-1.5"
              icon={
                <SymbolIcon name={isExpanded ? "keyboard_arrow_down" : "chevron_right"} size={14} />
              }
            >
              {isEnabled
                ? `${length} tool${length !== 1 ? "s" : ""} enabled`
                : `${state.tools.length} tool${state.tools.length !== 1 ? "s" : ""} disabled`}
            </Button>
          )}
        </div>
        {(onToggle || onDelete || onRestart) && (
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex items-center flex-shrink-0 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-has-[[data-state=open]]:opacity-100 group-has-[[data-state=open]]:pointer-events-auto transition-opacity"
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`More actions for ${originalServerName}`}
                >
                  <SymbolIcon name="more_vert" size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onRestart && (
                  <DropdownMenuItem
                    data-testid="mcp-server-restart"
                    onClick={onRestart}
                    disabled={!isEnabled || state.status === cortexPb.McpServerStatus.PENDING}
                  >
                    <SymbolIcon name="restart_alt" size={16} />
                    Restart
                  </DropdownMenuItem>
                )}
                {onToggle && (
                  <DropdownMenuItem onClick={onToggle} disabled={!isAllowedByAdmin}>
                    <SymbolIcon name={isEnabled ? "cancel" : "check_circle"} size={16} />
                    <span title={title}>{isEnabled ? "Disable" : "Enable"}</span>
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem
                    onClick={onDelete}
                    className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                  >
                    <SymbolIcon name="delete" size={16} className="text-red-500" />
                    Delete
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
      {note && (
        <div
          data-testid="mcp-server-note"
          className="text-sm text-muted-foreground break-words mt-0.5"
        >
          {note}
        </div>
      )}
      {errorMessage &&
        (J ? (
          <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5 px-2 py-1.5 rounded-md border border-red-500/25 bg-red-500/5">
            <div className="text-sm text-red-500 break-words min-w-0 flex-1">
              {"Error: "}
              {errorMessage}
            </div>
            <McpServerFixWithAgent state={state} />
          </div>
        ) : (
          <div className="text-sm text-red-500 break-words mt-1">
            {"Error: "}
            {errorMessage}
          </div>
        ))}
      {awaitingBrowserSignIn && needsAuth && !showAuthInput && (
        <div
          data-testid="mcp-server-browser-sign-in"
          onClick={(event) => {
            event.stopPropagation();
          }}
          className="flex items-center gap-2 mt-2 p-2 rounded bg-muted/50 border border-border"
        >
          <span className="flex-1 text-sm text-muted-foreground" role="status">
            {"Finish signing in to "}
            {originalServerName}
            {" in your browser."}
          </span>
          {onPasteCodeInstead && (
            <Button
              variant="ghost"
              size="xs"
              data-testid="mcp-server-paste-code-instead"
              onClick={onPasteCodeInstead}
            >
              Paste a code instead
            </Button>
          )}
          <Button
            variant="ghost"
            size="xs"
            onClick={onAuthCancel}
            className="text-muted-foreground hover:text-foreground"
          >
            Cancel
          </Button>
        </div>
      )}
      {showAuthInput && needsAuth && (
        <div
          onClick={(event) => {
            event.stopPropagation();
          }}
          className="flex items-center gap-2 mt-2 p-2 rounded bg-muted/50 border border-border"
        >
          <input
            type="text"
            placeholder="Enter authorization code..."
            aria-label={`Auth code for ${originalServerName}`}
            value={authCodeInput}
            onChange={(event) => onAuthCodeInputChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onAuthCodeSubmit();
              }
            }}
            className="flex-1 bg-background border border-border text-sm px-2 py-1 rounded text-foreground outline-none focus:border-primary"
            autoFocus
          />
          <Button
            variant="primary"
            size="xs"
            disabled={!authCodeInput.trim()}
            onClick={onAuthCodeSubmit}
          >
            Submit
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={onAuthCancel}
            className="text-muted-foreground hover:text-foreground"
          >
            Cancel
          </Button>
        </div>
      )}
      {isExpanded && state.tools.length > 0 && !needsExternalAuth && (
        <div
          onClick={(event) => event.stopPropagation()}
          className="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-border/40"
        >
          {state.tools.map((tool) => {
            var isToolEnabled = !disabledTools.includes(tool.name);
            if (!onToolToggle)
              return (
                <span
                  key={tool.name}
                  className={joinClassNames(
                    "px-2 py-0.5 rounded-full text-[11px] leading-4 border border-border shrink-0",
                    isToolEnabled && isEnabled
                      ? "bg-card text-foreground"
                      : "bg-transparent text-muted-foreground opacity-50 line-through"
                  )}
                >
                  {tool.name}
                </span>
              );
            var tooltipText = isAllowedByAdmin
                ? isToolEnabled
                  ? "Click to disable tool"
                  : "Click to enable tool"
                : "Blocked by organization policy",
              id = `tool-${serverName}-${tool.name}`;
            return (
              <span key={tool.name} data-tooltip-id={id}>
                <button
                  type="button"
                  aria-label={`${isToolEnabled ? "Disable" : "Enable"} ${tool.name} tool for ${originalServerName}`}
                  aria-pressed={isToolEnabled}
                  disabled={!isEnabled}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    if (isAllowedByAdmin) {
                      onToolToggle(tool.name, !isToolEnabled);
                    }
                  }}
                  className={joinClassNames(
                    "px-2 py-0.5 rounded-full text-[11px] leading-4 border transition-all cursor-pointer shrink-0",
                    isToolEnabled && isEnabled
                      ? "border-border bg-card hover:bg-muted text-foreground"
                      : "border-border/60 bg-transparent text-muted-foreground opacity-40 line-through",
                    !isEnabled && "cursor-not-allowed"
                  )}
                >
                  {tool.name}
                </button>
                <CompactTooltipBaseUi id={id}>{tooltipText}</CompactTooltipBaseUi>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
export function McpServerList({
  mcpStates: mcpStates,
  expandedServers: expandedServers,
  onExpandedChange: onExpandedChange,
  onToggle: onToggle,
  onDelete: onDelete,
  onRestart: onRestart,
  onConfigure: onConfigure,
  configurableServerNames: configurableServerNames,
  serversNeedingConfiguration: serversNeedingConfiguration,
  onToolToggle: onToolToggle,
  onStartSignIn: onStartSignIn,
  onSubmitAuthCode: onSubmitAuthCode,
  onDisconnect: onDisconnect,
  allowedServerNames: allowedServerNames,
  hidePluginBadge: hidePluginBadge,
  serverNotes: serverNotes,
}) {
  var [authCodeInputs, setAuthCodeInputs] = React.useState({}),
    [authStates, setAuthStates] = React.useState({});
  if (mcpStates.length === 0) return null;
  var updateAuthState = (serverName, authState) => {
      setAuthStates((prev) => {
        if (!(authState || serverName in prev)) return prev;
        var { [serverName]: removed, ...rest } = prev;
        return authState
          ? {
              ...rest,
              [serverName]: authState,
            }
          : rest;
      });
    },
    handleStartSignIn = async (serverName, authUrl, paste = false) => {
      if (onStartSignIn) {
        var signInResult = await onStartSignIn(serverName, authUrl, {
          paste: paste,
        });
        updateAuthState(serverName, {
          authUrl: authUrl,
          redirect: signInResult === 1,
        });
      }
    },
    handleSubmitAuthCode = (serverName) => {
      var authCode = authCodeInputs[serverName]?.trim();
      if (authCode) {
        onSubmitAuthCode?.(serverName, authCode);
        setAuthCodeInputs((prev) => ({
          ...prev,
          [serverName]: "",
        }));
        updateAuthState(serverName);
      }
    };
  return (
    <div className="flex flex-col">
      {mcpStates.map((state) => {
        var serverName = state.spec?.serverName || "Unknown Server",
          isAllowedByAdmin =
            (!allowedServerNames || allowedServerNames.includes(serverName)) &&
            state.status !== cortexPb.McpServerStatus.DISABLED_BY_ADMIN,
          isEnabled = !state.spec?.disabled && isAllowedByAdmin,
          isExpanded = expandedServers.has(serverName),
          pendingAuth = authStates[serverName];
        pendingAuth =
          state.authUrl && pendingAuth?.authUrl === state.authUrl ? pendingAuth : undefined;
        return (
          <McpServerRow
            key={serverName}
            state={state}
            isExpanded={isExpanded}
            onToggleExpanded={() => {
              var set = new Set(expandedServers);
              if (set.has(serverName)) {
                set.delete(serverName);
              } else {
                set.add(serverName);
              }
              onExpandedChange(set);
            }}
            isAllowedByAdmin={isAllowedByAdmin}
            isEnabled={isEnabled}
            disabledTools={state.spec?.disabledTools || []}
            showAuthInput={pendingAuth?.redirect === false}
            authCodeInput={authCodeInputs[serverName] || ""}
            onAuthCodeInputChange={(value) =>
              setAuthCodeInputs((prev) => ({
                ...prev,
                [serverName]: value,
              }))
            }
            onAuthCodeSubmit={() => handleSubmitAuthCode(serverName)}
            onAuthCancel={() => {
              updateAuthState(serverName);
            }}
            onAuthorize={
              onStartSignIn
                ? () => {
                    if (state.authUrl) {
                      handleStartSignIn(serverName, state.authUrl);
                    }
                  }
                : undefined
            }
            awaitingBrowserSignIn={pendingAuth?.redirect === true}
            onPasteCodeInstead={
              onStartSignIn && state.authUrl
                ? () => {
                    handleStartSignIn(serverName, state.authUrl, true);
                  }
                : undefined
            }
            onDisconnect={
              onDisconnect
                ? () => {
                    if (window.confirm("Sign out of this server?")) {
                      updateAuthState(serverName);
                      onDisconnect(serverName);
                    }
                  }
                : undefined
            }
            onToggle={
              onToggle
                ? () => {
                    if (isAllowedByAdmin) {
                      onToggle(serverName, !isEnabled);
                    }
                  }
                : undefined
            }
            onDelete={onDelete ? () => onDelete(serverName) : undefined}
            onRestart={
              onRestart
                ? () => {
                    onRestart(serverName);
                  }
                : undefined
            }
            onConfigure={
              onConfigure && configurableServerNames?.has(serverName)
                ? () => {
                    onConfigure(serverName);
                  }
                : undefined
            }
            needsConfiguration={serversNeedingConfiguration?.has(serverName) ?? false}
            onToolToggle={
              onToolToggle
                ? (toolName, enabled) => {
                    if (isAllowedByAdmin) {
                      onToolToggle(serverName, toolName, enabled);
                    }
                  }
                : undefined
            }
            hidePluginBadge={hidePluginBadge}
            note={serverNotes?.get(serverName)}
          />
        );
      })}
    </div>
  );
}
export function CustomizationActionsMenu({
  name: name,
  sources: sources,
  pluginDisabled: pluginDisabled,
  onToggle: onToggle,
  copyablePath: copyablePath,
  onCopyPath: onCopyPath,
  canUninstall: canUninstall,
  onUninstall: onUninstall,
  disabled: disabled,
  busyLabel: busyLabel,
  uninstallLabel = "Remove",
  uninstallVeRef: uninstallVeRef,
  triggerSize = "icon",
}) {
  sources = formatDiscoverySources(sources ?? []);
  var handleClick = React.useCallback(() => {
      if (copyablePath) {
        if (onCopyPath) {
          onCopyPath(copyablePath);
        } else {
          copyTextToClipboard(copyablePath);
        }
        announceToScreenReader("Copied to clipboard");
      }
    }, [copyablePath, onCopyPath]),
    canToggle = onToggle !== undefined && pluginDisabled !== undefined,
    hasActions = canToggle || !!copyablePath || (!!canUninstall && !!onUninstall);
  return hasActions || sources.length !== 0 ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={triggerSize}
          aria-label={`More actions for ${name}`}
          aria-busy={disabled || undefined}
        >
          {disabled ? <LoadingSpinner size={15} /> : <SymbolIcon name="more_vert" size={22} />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {sources.length > 0 && (
          <div
            className={
              "px-2.5 py-1.5 text-sm flex flex-col gap-1.5 max-w-xs break-words" +
              (hasActions ? " border-b border-border/50 mb-1" : "")
            }
          >
            {sources.map(({ source: source, label: label, path: path }) => (
              <div key={`${label}\u0000${source}`} className="flex flex-col">
                <span className="font-medium text-foreground">{label}</span>
                {path && (
                  <span className="text-muted-foreground font-mono text-[11px] break-all">
                    {path}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
        {!!copyablePath && (
          <DropdownMenuItem onClick={handleClick}>
            <span className="flex items-center gap-1.5">
              <SymbolIcon name="content_copy" size={16} />
              Copy Path
            </span>
          </DropdownMenuItem>
        )}
        {canToggle && (
          <DropdownMenuItem
            onClick={() => {
              onToggle(!!pluginDisabled);
            }}
            disabled={disabled}
          >
            <span className="flex items-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={16}
                height={16}
                viewBox="0 -960 960 960"
                fill="currentColor"
                aria-hidden="true"
              >
                {pluginDisabled ? (
                  <path d="M280-260q-91.67,0-155.83-64.14T60-479.91t64.17-155.86T280-700H680q91.67,0 155.83,64.14T900-480.09T835.83-324.23T680-260H280Zm0-60H680q66,0 113-47t47-113T793-593T680-640H280q-66,0-113,47T120-480t47,113t113,47Zm477.88-82.07Q790-434.14 790-479.95t-32.07-77.93T680.05-590t-77.93,32.07T570-480.05t32.07,77.93T679.95-370t77.93-32.07ZM480-480Z" />
                ) : (
                  <path d="M280-260q-91.67,0-155.83-64.14T60-479.91t64.17-155.86T280-700H680q91.67,0 155.83,64.14T900-480.09T835.83-324.23T680-260H280Zm0-60H680q66,0 113-47t47-113T793-593T680-640H280q-66,0-113,47T120-480t47,113t113,47Zm77.88-82.07Q390-434.14 390-479.95t-32.07-77.93T280.05-590t-77.93,32.07T170-480.05t32.07,77.93T279.95-370t77.93-32.07ZM480-480Z" />
                )}
              </svg>
              {pluginDisabled ? "Enable" : "Disable"}
            </span>
          </DropdownMenuItem>
        )}
        {canUninstall && onUninstall && (
          <DropdownMenuItem
            onClick={onUninstall}
            disabled={disabled}
            className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
          >
            <span ref={uninstallVeRef} className="flex items-center gap-1.5">
              <SymbolIcon name="delete" size={16} className="text-red-500" />
              {busyLabel || uninstallLabel}
            </span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  ) : null;
}
function stripMarkdownFrontmatter(skillMd) {
  var match = skillMd.match(/^---\n[\s\S]*?\n---\n?/);
  return match ? skillMd.slice(match[0].length) : skillMd;
}
function SkillDetailView({
  skill: skill,
  skillPreview: skillPreview,
  error: error,
  titleId: titleId,
  onUninstalled: onUninstalled,
  onInstalled: onInstalled,
  layout = "page",
  MarkdownRenderer: MarkdownRenderer,
}) {
  var { installedSkills: installedSkills, isLoading: isLoading } = useInstalledSkills(),
    MarketplaceDepotPathLink =
      useBuildBindings()?.internalModalsOnboarding?.MarketplaceDepotPathLink,
    {
      processingIds: processingIds,
      error: error2,
      installPlugin: installPlugin,
      uninstallSkill: uninstallSkill,
      togglePlugin: togglePlugin,
    } = useCustomizationsActions(),
    flow = usePluginInstallFlow({
      togglePlugin: togglePlugin,
      installPlugin: installPlugin,
    }),
    requestInstallPlugin = flow.requestInstallPlugin,
    { logInstall: logInstall, logUninstall: logUninstall } = useCustomizationsAnalytics(),
    { copy: copy } = useCopyToClipboard(),
    id = getCatalogEntryId(skill),
    installedSkill = findInstalledSkill(skill, installedSkills),
    isInstalled = !!installedSkill,
    sources = getSkillDiscoverySources(skill, installedSkills),
    isDiscovered = !isInstalled && hasDiscoverySources(sources),
    [pendingAction, setPendingAction] = React.useState(undefined),
    name = processingIds.has(id),
    isInstalling =
      pendingAction === "install" || (pendingAction !== "uninstall" && !isInstalled && name),
    isUninstalling =
      pendingAction === "uninstall" || (pendingAction !== "install" && isInstalled && name),
    minActiveDuration = useMinActiveDuration(isInstalling),
    minActiveDuration2 = useMinActiveDuration(isUninstalling);
  name = skill.displayName || id;
  error = error ?? error2;
  var depotPathCautions = getDepotPathCautions(getGoogle3DepotPath(skill)),
    getAnalyticsPayload = () => ({
      id: id,
      marketplace: skill.marketplace,
      kind: "skill",
      surface: "detail",
    }),
    handleClick = () => {
      requestInstallPlugin(id, {
        catalogEntry: skill,
        onReviewContents: onReviewContents,
        onInstallStart: () => {
          logInstall(getAnalyticsPayload());
          setPendingAction("install");
        },
      })
        .then((result) => {
          if (result) {
            onInstalled?.();
          }
        })
        .finally(() => {
          setPendingAction(undefined);
        });
    },
    handleUninstall = () => {
      if (installedSkill) {
        logUninstall(getAnalyticsPayload());
        setPendingAction("uninstall");
        uninstallSkill(getInstalledSkillDir(installedSkill))
          .then((result) => {
            if (result) {
              onUninstalled?.();
            }
          })
          .finally(() => {
            setPendingAction(undefined);
          });
      }
    };
  copy = (
    <>
      {(isInstalled || isDiscovered) && (
        <CustomizationActionsMenu
          name={name}
          sources={sources}
          copyablePath={fileUriToPath(installedSkill?.path) || sources[0]?.source}
          onCopyPath={copy}
          canUninstall={isInstalled && !isDiscovered}
          onUninstall={handleUninstall}
          disabled={isUninstalling || minActiveDuration2 || isLoading}
          busyLabel={minActiveDuration2 ? "Uninstalling..." : undefined}
          triggerSize="icon-lg"
        />
      )}
      {!isDiscovered && !isInstalled && (
        <Button
          variant={minActiveDuration ? "secondary" : "primary"}
          size="sm"
          disabled={isInstalling || minActiveDuration || isLoading}
          className={minActiveDuration ? "disabled:opacity-100" : undefined}
          onClick={handleClick}
        >
          {isLoading ? "Loading..." : minActiveDuration ? "Installing..." : "Add"}
        </Button>
      )}
    </>
  );
  return (
    <PluginDetailContainer layout={layout} className="flex flex-col gap-6">
      {error && (
        <div
          role="alert"
          className="p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-md"
        >
          {error}
        </div>
      )}
      <CustomizationDetailHeader
        name={name}
        titleId={titleId}
        logo={skill.logo}
        badges={
          <>
            <TagPill variant="muted">Skill</TagPill>
            {depotPathCautions.map((item) => (
              <TagPill key={item} variant="warning">
                {CAUTION_DISPLAY_LABELS[item]}
              </TagPill>
            ))}
          </>
        }
        subtitle={
          MarketplaceDepotPathLink
            ? React.createElement(MarketplaceDepotPathLink, {
                entry: skill,
              })
            : undefined
        }
        actions={copy}
        description={skill.description}
        layout={layout}
      />
      {skillPreview?.skillMd && (
        <div className="pt-6 border-t border-border">
          {React.createElement(MarkdownRenderer, {
            markdown: stripMarkdownFrontmatter(skillPreview.skillMd),
          })}
        </div>
      )}
      <PluginReviewModals flow={flow} />
    </PluginDetailContainer>
  );
}
function McpServerAccountSelector({
  accounts: accounts,
  switchingTo: switchingTo,
  busy = false,
  error: error,
  onSelectAccount: onSelectAccount,
  onOpenAccounts: onOpenAccounts,
}) {
  var defaultAccount = accounts.find((item) => item.isDefault) ?? accounts[0];
  if (!defaultAccount) return null;
  onOpenAccounts = (
    <Button variant="link" size="custom" className="text-sm" onClick={onOpenAccounts}>
      Accounts tab
    </Button>
  );
  error = error && (
    <span className="block text-destructive" role="alert">
      {"Couldn't switch accounts: "}
      {error}
    </span>
  );
  if (accounts.length < 2 || !onSelectAccount)
    return (
      <>
        {"Signed in as "}
        {defaultAccount.label}
        {". To use another account, add it in the"} {onOpenAccounts}
        {" and make it the default."}
        {error}
      </>
    );
  var selectedAccount = accounts.find((item) => item.accountId === switchingTo) ?? defaultAccount;
  return (
    <>
      {"Signed in as"}{" "}
      <Select
        value={selectedAccount.accountId}
        onValueChange={(accountId) => {
          if (accountId !== selectedAccount.accountId) {
            onSelectAccount(accountId);
          }
        }}
        disabled={busy}
        nativeOnMobile
      >
        <SelectTrigger asChild>
          <button
            type="button"
            disabled={busy}
            aria-busy={busy}
            aria-label={`Account this MCP server uses: ${selectedAccount.label}`}
            data-testid="mcp-server-account-select"
            className={joinClassNames(
              "mx-0.5 inline-flex h-5 items-center gap-0.5 rounded-md border border-border bg-transparent pl-1.5 pr-1 align-middle text-sm text-foreground",
              "transition-colors hover:bg-secondary focus-visible:bg-secondary",
              "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent"
            )}
          >
            <span className="truncate">{selectedAccount.label}</span>
            <SymbolIcon
              name="keyboard_arrow_down"
              size={14}
              className="shrink-0 text-muted-foreground"
            />
          </button>
        </SelectTrigger>
        <SelectContent>
          {accounts.map((item) => (
            <SelectItem key={item.accountId} value={item.accountId}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {". To add another account, go to the "}
      {onOpenAccounts}.{error}
    </>
  );
}
function PluginAccountsCard({
  accounts: accounts,
  authorizeUri: authorizeUri,
  onAuthorize: onAuthorize,
  onDisconnect: onDisconnect,
}) {
  return (
    <div className="p-3 rounded-md border border-border/60 text-foreground flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <span className="font-medium">Account</span>
        {false}
      </div>
      {accounts.map(({ account: account, isAuthenticated: isAuthenticated }, index) => {
        var accountLabel = account || (isAuthenticated ? "Connected account" : "Account"),
          reconnectLabel = account ? `Reconnect ${account}` : "Reconnect account",
          disconnectLabel = account ? `Disconnect ${account}` : "Disconnect account";
        return (
          <div
            key={account ? `account:${account}` : `unnamed:${index}`}
            className="flex items-center justify-between gap-3 min-w-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <SymbolIcon
                name={isAuthenticated ? "check_circle" : "warning"}
                className={`w-4 h-4 flex-shrink-0 ${isAuthenticated ? "text-emerald-500" : "text-amber-500"}`}
              />
              <span className="truncate">{accountLabel}</span>
              {index === 0 && <TagPill variant="muted">Default</TagPill>}
              {!isAuthenticated && (
                <span className="text-sm text-muted-foreground">Needs reconnect</span>
              )}
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {!isAuthenticated && authorizeUri && (
                <Button
                  variant="secondary"
                  size="xs"
                  aria-label={reconnectLabel}
                  onClick={() => {
                    onAuthorize(authorizeUri);
                  }}
                >
                  Reconnect
                </Button>
              )}
              <Button
                variant="secondary"
                size="xs"
                aria-label={disconnectLabel}
                onClick={() => {
                  onDisconnect(account);
                }}
              >
                Disconnect
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export function CopyPathButton({
  path: path,
  label = "Copy Path",
  iconClassName = "w-4 h-4",
  stopPropagation = false,
  onCopy: onCopy,
}) {
  var { copied: copied, copy: copy } = useCopyToClipboard();
  if (!path) return null;
  label = copied ? "Copied" : label;
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={(event) => {
        if (stopPropagation) {
          event.stopPropagation();
        }
        onCopy?.(path);
        copy(path);
      }}
      tooltip={label}
      aria-label={label}
    >
      {copied ? (
        <SymbolIcon name="check" size={16} className={`text-green-500 ${iconClassName ?? ""}`} />
      ) : (
        <SymbolIcon name="content_copy" size={16} className={iconClassName} />
      )}
    </Button>
  );
}
export function ExpandableDocRow({
  title: title,
  displayPath: displayPath,
  copyPath: copyPath,
  description: description,
  content: content,
  modalChildren: modalChildren,
  badge: badge,
  actions: actions,
  actionsPaddingClass: actionsPaddingClass,
  disabled = false,
  MarkdownRenderer: MarkdownRenderer,
}) {
  var [isOpen, setIsOpen] = React.useState(false),
    isExpandable = !!description || !!content || !!modalChildren,
    title2 = description || displayPath;
  badge = (
    <div
      className={joinClassNames(
        "flex items-baseline gap-2.5 min-w-0",
        actions ? (actionsPaddingClass ?? "pr-14") : ""
      )}
    >
      <span
        className={joinClassNames(
          "font-medium flex-shrink-0",
          disabled ? "line-through text-muted-foreground" : "text-foreground"
        )}
      >
        {title}
      </span>
      {badge && <span className="flex-shrink-0 flex items-center self-center">{badge}</span>}
      <span className="text-muted-foreground truncate" title={title2}>
        {title2}
      </span>
    </div>
  );
  return (
    <>
      <div
        className={joinClassNames(
          "group relative flex items-center rounded-lg",
          (isExpandable || !!actions) && "hover:bg-secondary focus-within:bg-secondary",
          disabled && "opacity-60"
        )}
        title={isExpandable ? undefined : title2}
      >
        {isExpandable ? (
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
            }}
            className="w-full min-w-0 px-3 py-1.5 text-left rounded-lg cursor-pointer outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            {badge}
          </button>
        ) : (
          <div className="w-full min-w-0 px-3 py-1.5 text-left rounded-lg">{badge}</div>
        )}
        {actions && (
          <div
            className="absolute top-0 bottom-0 right-0 pr-2 pl-8 flex items-center justify-end gap-1 z-10 rounded-r-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-has-[[data-state=open]]:opacity-100 group-has-[[data-state=open]]:pointer-events-auto"
            style={{
              background: "linear-gradient(to right, transparent 0%, var(--secondary) 25%)",
            }}
          >
            {actions}
          </div>
        )}
      </div>
      {isExpandable && (
        <Modal
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          title={title}
          innerContentClassName="flex flex-col flex-1 min-h-0 overflow-hidden"
          className="bg-background rounded-lg max-w-3xl"
        >
          <div className="max-h-[70vh] flex flex-col flex-1 min-h-0" data-testid="doc-row-modal">
            {(displayPath || description) && (
              <div className="flex flex-col gap-1.5 shrink-0">
                {displayPath && (
                  <div className="flex items-center gap-1 text-sm text-muted-foreground font-mono break-all">
                    <span>{displayPath}</span>
                    <CopyPathButton path={copyPath ?? displayPath} />
                  </div>
                )}
                {description && (
                  <p className="text-muted-foreground leading-relaxed">{description}</p>
                )}
              </div>
            )}
            {(displayPath || description) && (content || modalChildren) && (
              <div className="h-px bg-border shrink-0 my-3" />
            )}
            {modalChildren ? (
              <VerticalScrollFade className="flex-1 min-h-0" selectNone={false}>
                {modalChildren}
              </VerticalScrollFade>
            ) : content ? (
              <VerticalScrollFade className="flex-1 min-h-0" selectNone={false}>
                {MarkdownRenderer ? (
                  React.createElement(MarkdownRenderer, {
                    markdown: content,
                  })
                ) : (
                  <pre className="whitespace-pre-wrap font-mono">{content}</pre>
                )}
              </VerticalScrollFade>
            ) : null}
          </div>
        </Modal>
      )}
    </>
  );
}
function getCustomizationNameFromPath(path) {
  path = fileUriToPath(path).replace(/\/+$/, "").split("/");
  var basename = path.pop() || "";
  return basename.toLowerCase() === "skill.md" ||
    basename.toLowerCase() === "agent.md" ||
    basename.toLowerCase() === "agent.json"
    ? path.pop() || basename
    : basename;
}
export function getSkillDisplayName(name, path, index) {
  return (name = name || (path ? getCustomizationNameFromPath(path) : undefined))
    ? name.startsWith("/")
      ? name
      : `/${name}`
    : `Unnamed skill ${(index ?? 0) + 1}`;
}
export function getRuleDescription(item) {
  if (item.scope?.scope.case === "projectScope") {
    let description = item.scope.scope.value.description;
    if (description) return description.trim();
  }
  return item.memory?.case === "textMemory" && (item = item.memory.value.content.trim())
    ? item.length > 120
      ? item.slice(0, 120) + "\u2026"
      : item
    : "";
}
export function getRuleContent(item) {
  return item.memory?.case === "textMemory" ? item.memory.value.content.trim() : "";
}
export function getAgentPromptContent(item) {
  if ((item = item.agent) && item.source.case === "config" && item.source.value) {
    item = item.source.value;
    if (item.config.case === "customAgent" && item.config.value.systemPromptSections) {
      let sections = item.config.value.systemPromptSections
        .map((systemPromptSection) => systemPromptSection.content.trim())
        .filter(Boolean);
      if (sections.length > 0) return sections.join("\n\n");
    }
    if (
      item.config.case === "agentConfig" &&
      item.config.value.mixinConfig?.promptSections &&
      ((item = item.config.value.mixinConfig.promptSections
        .map((promptSection) =>
          promptSection.item.case === "custom" ? promptSection.item.value.content.trim() : ""
        )
        .filter(Boolean)),
      item.length > 0)
    )
      return item.join("\n\n");
  }
}
function PluginAgentList({
  agents: agents,
  showPaths = false,
  MarkdownRenderer: MarkdownRenderer,
}) {
  return (
    <div>
      {agents.map((item, title) => {
        var path2 = fileUriToPath(item.path),
          createElement = React.createElement,
          path = item.path || item.agent?.name || title;
        title =
          item.agent?.name ||
          (item.path ? getCustomizationNameFromPath(item.path) : undefined) ||
          `Unnamed Agent ${(title ?? 0) + 1}`;
        return createElement.call(React, ExpandableDocRow, {
          key: path,
          title: title,
          displayPath: showPaths ? formatGeminiDisplayPath(item.path) : undefined,
          copyPath: showPaths ? path2 : undefined,
          description: item.agent?.description?.trim(),
          content: getAgentPromptContent(item),
          actions: showPaths && path2 ? <CopyPathButton path={path2} stopPropagation /> : undefined,
          MarkdownRenderer: MarkdownRenderer,
        });
      })}
    </div>
  );
}
function getContextProviderStatusBadge(item) {
  switch (item.status) {
    case 1:
      return {
        label: "Ready",
        className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
      };
    case 2:
      return {
        label: "Unauthenticated",
        className: "border-amber-500/30 bg-amber-500/10 text-amber-500",
      };
    case 3:
      return {
        label: "App update required",
        className: "border-amber-500/30 bg-amber-500/10 text-amber-500",
      };
    case 4:
      return {
        label: "Plugin update required",
        className: "border-amber-500/30 bg-amber-500/10 text-amber-500",
      };
    case 5:
      return {
        label: "Error",
        className: "border-red-500/30 bg-red-500/10 text-red-500",
      };
    case 0:
      return item.disabled
        ? {
            label: "Disabled",
            className: "border-border/60 bg-muted/40 text-muted-foreground",
          }
        : {
            label: "Ready",
            className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
          };
    default:
      return item.disabled
        ? {
            label: "Disabled",
            className: "border-border/60 bg-muted/40 text-muted-foreground",
          }
        : {
            label: "Ready",
            className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
          };
  }
}
function PluginContextProviderList({ contextProviders: contextProviders }) {
  return contextProviders.length === 0 ? null : (
    <div className="flex flex-col gap-2" data-testid="plugin-context-provider-list">
      {contextProviders.map((item) => {
        var id = item.id || item.trigger,
          contextProviderStatusBadge = getContextProviderStatusBadge(item);
        return (
          <div
            key={id}
            data-testid={`plugin-context-provider-${id}`}
            className="rounded-lg border border-border/60 bg-muted/20 p-3 flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-foreground truncate">
                  {item.label || item.id}
                </span>
                {item.trigger && (
                  <span className="font-mono text-sm px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                    @{item.trigger}
                  </span>
                )}
              </div>
              <span
                data-testid={`plugin-context-provider-status-${id}`}
                className={`text-sm font-medium px-2 py-0.5 rounded-full border shrink-0 ${contextProviderStatusBadge.className}`}
              >
                {contextProviderStatusBadge.label}
              </span>
            </div>
            {item.description && (
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            )}
            {item.statusMessage && (
              <pre
                data-testid={`plugin-context-provider-diagnostic-${id}`}
                className="mt-1 p-2 rounded bg-muted/50 border border-border/40 font-mono text-sm text-muted-foreground whitespace-pre-wrap break-words"
              >
                {item.statusMessage}
              </pre>
            )}
          </div>
        );
      })}
    </div>
  );
}
function coerceOptionalString(value) {
  return typeof value === "string" ? value : undefined;
}
export function trimToUndefined(value) {
  return value?.trim() || undefined;
}
export function useThirdPartyDisclaimerConfig() {
  var stringProvider = React.useMemo(() => {
      try {
        return getMendelStringProvider("third-party-tools-disclaimer-text");
      } catch {}
    }, []),
    observableState = useObservableState(stringProvider);
  return React.useMemo(() => {
    a: {
      if (observableState?.trim()) {
        try {
          var config = JSON.parse(observableState);
        } catch (error) {
          console.error("Malformed third party tools disclaimer flag", error);
          config = undefined;
          break a;
        }
        if (config && typeof config === "object" && !Array.isArray(config)) {
          var catalogs = {},
            f = config.catalogs;
          if (f && typeof f === "object" && !Array.isArray(f))
            for (let [catalogKey, rawValue] of Object.entries(f)) {
              f = catalogKey;
              let disclaimerText = coerceOptionalString(rawValue);
              if (disclaimerText !== undefined) {
                catalogs[f] = disclaimerText;
              }
            }
          config = {
            default: coerceOptionalString(config["default"]),
            marketplace: coerceOptionalString(config.marketplace),
            catalogs: catalogs,
          };
          break a;
        }
      }
      config = undefined;
    }
    return config;
  }, [observableState]);
}
export function ThirdPartyToolsDisclaimer({ text: text, className: className }) {
  var handleClick = usePreviewLinkClickHandler("https://policies.google.com/privacy"),
    placeholderIndex = text.indexOf("{privacyPolicyLink}"),
    prefixText = placeholderIndex === -1 ? `${text} ` : text.slice(0, placeholderIndex);
  text = placeholderIndex === -1 ? "" : text.slice(placeholderIndex + 19);
  return (
    <p
      data-testid="third-party-tools-disclaimer"
      className={joinClassNames("m-0 text-sm text-muted-foreground leading-relaxed", className)}
    >
      {prefixText}
      <LinkWrapper href="https://policies.google.com/privacy" as="span">
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="text-link hover:underline"
        >
          https://policies.google.com/privacy
        </a>
      </LinkWrapper>
      {text}
    </p>
  );
}
function validateHttpsUrl(url) {
  if ((url = url?.trim()) && /^https:\/\//i.test(url))
    try {
      let parsedUrl = new URL(url);
      return parsedUrl.protocol === "https:" && parsedUrl.hostname ? url : undefined;
    } catch {}
}
function normalizePluginLinkUrl(url) {
  return url
    .replace(/^https:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "");
}
function ExternalDetailLink({ href: href, label: label, testId: testId, truncate = false }) {
  var handleClick = usePreviewLinkClickHandler(href);
  return (
    <LinkWrapper href={href} as="span" className={truncate ? "block min-w-0" : undefined}>
      <a
        data-testid={testId}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={joinClassNames(
          "inline-flex items-center gap-1 font-medium text-foreground hover:underline",
          truncate && "max-w-full"
        )}
      >
        <span className={truncate ? "truncate" : undefined}>{label}</span>
        <SymbolIcon name="open_in_new" size={13} className="shrink-0 text-muted-foreground" />
      </a>
    </LinkWrapper>
  );
}
export function PluginDetailFooter({
  installedPlugin: installedPlugin,
  catalogEntry: catalogEntry,
  pluginPreview: pluginPreview,
  showThirdPartyDisclaimer = false,
}) {
  var version =
      (
        installedPlugin?.version ||
        installedPlugin?.installedFrom?.version ||
        catalogEntry?.version ||
        pluginPreview?.version
      )
        ?.trim()
        .replace(/^v/i, "") || undefined,
    label =
      installedPlugin?.author?.name?.trim() ||
      catalogEntry?.author?.name?.trim() ||
      pluginPreview?.author?.name?.trim() ||
      undefined,
    href =
      validateHttpsUrl(installedPlugin?.author?.url) ??
      validateHttpsUrl(catalogEntry?.author?.url) ??
      validateHttpsUrl(pluginPreview?.author?.url),
    href2 =
      validateHttpsUrl(installedPlugin?.homepage) ??
      validateHttpsUrl(catalogEntry?.homepage) ??
      validateHttpsUrl(pluginPreview?.homepage),
    href3 =
      validateHttpsUrl(installedPlugin?.repository) ??
      validateHttpsUrl(catalogEntry?.repository) ??
      validateHttpsUrl(pluginPreview?.repository);
  href3 =
    !href3 || (href2 && normalizePluginLinkUrl(href3) === normalizePluginLinkUrl(href2))
      ? undefined
      : href3;
  var m =
    catalogEntry?.marketplace ||
    installedPlugin?.installedFrom?.marketplace ||
    pluginPreview?.installedFrom?.marketplace;
  installedPlugin =
    catalogEntry?.id || installedPlugin?.installedFrom?.id || pluginPreview?.installedFrom?.id;
  if ((catalogEntry = useThirdPartyDisclaimerConfig())) {
    pluginPreview = catalogEntry.catalogs;
    m =
      installedPlugin && Object.hasOwn(pluginPreview, installedPlugin)
        ? trimToUndefined(pluginPreview[installedPlugin])
        : m && Object.hasOwn(pluginPreview, m)
          ? trimToUndefined(pluginPreview[m])
          : trimToUndefined(catalogEntry.default);
  } else {
    m = undefined;
  }
  showThirdPartyDisclaimer = showThirdPartyDisclaimer ? m : undefined;
  m = !(!label && !version);
  installedPlugin = !(!href2 && !href3);
  return m || installedPlugin || showThirdPartyDisclaimer ? (
    <footer
      aria-label="Plugin metadata"
      data-testid="plugin-detail-footer"
      className="mt-8 border-t border-border/60 pt-5 text-sm"
    >
      {(m || installedPlugin) && (
        <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-4">
          {m && (
            <dl className="flex flex-wrap items-start gap-x-10 gap-y-4">
              {label && (
                <div className="min-w-0">
                  <dt className="mb-1.5 text-[11px] text-muted-foreground">Developer</dt>
                  <dd
                    data-testid="plugin-detail-footer-author"
                    className="min-w-0 font-medium text-foreground"
                  >
                    {href ? (
                      <ExternalDetailLink href={href} label={label} truncate />
                    ) : (
                      <span className="block truncate">{label}</span>
                    )}
                  </dd>
                </div>
              )}
              {version && (
                <div className="shrink-0">
                  <dt className="mb-1.5 text-[11px] text-muted-foreground">Version</dt>
                  <dd
                    data-testid="plugin-detail-footer-version"
                    className="font-medium text-foreground tabular-nums"
                  >
                    {version}
                  </dd>
                </div>
              )}
            </dl>
          )}
          {installedPlugin && (
            <dl className="min-w-0">
              <div>
                <dt className="mb-1.5 text-[11px] text-muted-foreground">Links</dt>
                <dd className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {href2 && (
                    <ExternalDetailLink
                      href={href2}
                      label="Website"
                      testId="plugin-detail-footer-homepage"
                    />
                  )}
                  {href3 && (
                    <ExternalDetailLink
                      href={href3}
                      label="Repository"
                      testId="plugin-detail-footer-repository"
                    />
                  )}
                </dd>
              </div>
            </dl>
          )}
        </div>
      )}
      {showThirdPartyDisclaimer && (
        <ThirdPartyToolsDisclaimer
          text={showThirdPartyDisclaimer}
          className={m || installedPlugin ? "mt-5" : undefined}
        />
      )}
    </footer>
  ) : null;
}
function isSlashCommandSkill(item) {
  return !item.disableSlashCommand && SLASH_COMMAND_NAME_REGEX.test(item.name);
}
function parsePluginHooksJson(event) {
  event = event?.trim();
  if (!event) return null;
  try {
    var name = JSON.parse(event);
  } catch {
    return null;
  }
  if (!isPlainObject4(name)) return null;
  if (Array.isArray(name.hooks)) {
    var timeout = name.hooks,
      d = [];
    for (var f = 0; f < timeout.length; f++) {
      name = timeout[f];
      if (!isPlainObject4(name)) continue;
      event = typeof name.event === "string" ? name.event : undefined;
      var description = typeof name.description === "string" ? name.description : undefined,
        h = typeof name.command === "string" ? name.command : undefined,
        k = Array.isArray(name.args) ? name.args.filter((arg) => typeof arg === "string") : [],
        command = [h, ...k].filter(Boolean).join(" ") || undefined,
        name2 = typeof name.name === "string" && name.name.trim() ? name.name.trim() : "";
      if (!name2 && k.length > 0) {
        name2 = getPosixBasename(k[0]);
      }
      if (!name2 && h) {
        name2 = getPosixBasename(h);
      }
      if (!name2 && event) {
        name2 = event;
      }
      name2 ||= `hook-${f + 1}`;
      var tools = undefined;
      if (Array.isArray(name.tools)) {
        tools = name.tools.filter((tool) => typeof tool === "string");
      } else {
        if (typeof name.tools === "string") {
          tools = name.tools
            .split("|")
            .map((item) => item.trim())
            .filter(Boolean);
        }
      }
      d.push({
        id: `hook-b-${f}-${name2}`,
        name: name2,
        event: event,
        description: description,
        command: command,
        tools: tools,
        timeout: typeof name.timeout === "number" ? name.timeout : undefined,
        rawJson: JSON.stringify(name, null, 2),
      });
    }
    return d.length > 0 ? d : null;
  }
  name = Object.entries(name).filter(([key]) => !key.startsWith("$"));
  if (name.length === 0 || name.some(([, value]) => Array.isArray(value))) return null;
  tools = [];
  for (let [hookName, hookConfig] of name) {
    name = hookName;
    event = hookConfig;
    if (!isPlainObject4(event)) continue;
    description = [];
    h = [];
    k = [];
    timeout = undefined;
    for (let [eventName, hookEntries] of Object.entries(event)) {
      command = eventName;
      name2 = hookEntries;
      if (HOOK_LIFECYCLE_EVENTS.has(command) && Array.isArray(name2)) {
        description.push(command);
        for (d of name2)
          if (
            isPlainObject4(d) &&
            (typeof d.matcher === "string" &&
              k.push(
                ...d.matcher
                  .split("|")
                  .map((item) => item.trim())
                  .filter(Boolean)
              ),
            typeof d.command === "string" && h.push(d.command),
            typeof d.timeout === "number" && (timeout = d.timeout),
            Array.isArray(d.hooks))
          )
            for (f of d.hooks) {
              if (isPlainObject4(f)) {
                if (typeof f.command === "string") h.push(f.command);
                if (typeof f.timeout === "number") timeout = f.timeout;
              }
            }
      }
    }
    command = typeof event.description === "string" ? event.description : undefined;
    tools.push({
      id: `hook-a-${name}`,
      name: name,
      event: description.length > 0 ? description.join(", ") : undefined,
      description: command,
      command: h.length > 0 ? h.join(", ") : undefined,
      tools: k.length > 0 ? Array.from(new Set(k)) : undefined,
      timeout: timeout,
      rawJson: JSON.stringify(
        {
          [name]: event,
        },
        null,
        2
      ),
    });
  }
  return tools.length > 0 ? tools : null;
}
function HookRowModal(item) {
  return (
    <div className="flex flex-col gap-3" data-testid="hook-row-modal">
      {item.event && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground font-medium">Event:</span>
          <span className="px-1.5 py-0.5 text-sm font-mono rounded bg-secondary text-foreground border border-border">
            {item.event}
          </span>
        </div>
      )}
      {item.tools && item.tools.length > 0 && (
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground font-medium">Target Tools:</span>
          <div className="flex flex-wrap gap-1">
            {item.tools.map((tool) => (
              <span
                key={tool}
                className="px-1.5 py-0.5 text-sm font-mono rounded bg-secondary text-foreground border border-border"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}
      {item.command && (
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground font-medium">Command:</span>
          <code className="p-2 rounded-md bg-secondary text-foreground font-mono text-sm overflow-x-auto border border-border">
            {item.command}
          </code>
        </div>
      )}
      {item.timeout !== undefined && (
        <div className="text-sm text-muted-foreground">
          {"Timeout:"} <span className="font-mono text-foreground">{item.timeout}s</span>
        </div>
      )}
      {item.rawJson && (
        <div className="flex flex-col gap-1">
          <span className="text-sm text-muted-foreground font-medium">Definition:</span>
          <pre className="p-2.5 rounded-md bg-secondary text-foreground font-mono text-sm overflow-x-auto border border-border">
            {item.rawJson}
          </pre>
        </div>
      )}
    </div>
  );
}
function PluginHookList({ hooksJson: hooksJson }) {
  var pluginHooksJson = parsePluginHooksJson(hooksJson);
  return pluginHooksJson && pluginHooksJson.length !== 0 ? (
    <div data-testid="plugin-hook-list">
      {pluginHooksJson.map((item) => {
        var description =
            item.description ||
            (item.tools && item.tools.length > 0 && item.command
              ? `(${item.tools.join(", ")}) \u2192 ${item.command}`
              : item.command),
          badge = item.event ? (
            <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-secondary text-muted-foreground border border-border flex-shrink-0">
              {item.event}
            </span>
          ) : undefined;
        return (
          <ExpandableDocRow
            key={item.id}
            title={item.name}
            description={description}
            badge={badge}
            modalChildren={HookRowModal(item)}
          />
        );
      })}
    </div>
  ) : (
    <pre className="mx-3 p-3 rounded-xl border border-border text-sm font-mono overflow-x-auto text-foreground">
      {hooksJson}
    </pre>
  );
}
function PluginMcpServerList({
  mcpServers: mcpServers,
  statusLabel: statusLabel,
  statusBusy: statusBusy,
  serverNotes: serverNotes,
}) {
  return (
    <div className="flex flex-col gap-1">
      {mcpServers.map((item, index) => {
        var serverUrl = item.serverUrl || [item.command, ...(item.args ?? [])].join(" ").trim(),
          serverNote = serverNotes?.get(item.serverName);
        return (
          <div
            key={item.serverName || index}
            data-testid="mcp-server-row"
            title={serverUrl || undefined}
            className="flex flex-wrap items-baseline justify-between gap-x-2.5 min-w-0 rounded-lg px-3 py-1.5 hover:bg-secondary transition-colors"
          >
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span className="font-medium text-foreground flex-shrink-0">
                {item.originalServerName || item.serverName || "Unnamed MCP Server"}
              </span>
              <span className="text-muted-foreground truncate" title={serverUrl || undefined}>
                {serverUrl}
              </span>
            </div>
            {statusLabel ? (
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground shrink-0">
                {statusBusy ? <LoadingSpinner size={12} className="text-muted-foreground" /> : null}
                {statusLabel}
              </span>
            ) : null}
            {serverNote && (
              <div
                data-testid="mcp-server-note"
                className="basis-full text-sm text-muted-foreground break-words mt-0.5"
              >
                {serverNote}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
export function CustomizationSection({
  title: title,
  count: count,
  defaultCollapsed = false,
  forceExpanded = false,
  action: action,
  testId: testId,
  children: children,
}) {
  var [isExpanded, setIsExpanded] = React.useState(!defaultCollapsed || forceExpanded),
    [prevForceExpanded, setPrevForceExpanded] = React.useState(forceExpanded);
  if (prevForceExpanded !== forceExpanded) {
    setPrevForceExpanded(forceExpanded);
    if (forceExpanded) {
      setIsExpanded(true);
    }
  }
  return (
    <section className="flex flex-col gap-3" data-testid={testId}>
      <div className="flex items-center justify-between gap-4 pl-3">
        <h3 className="min-w-0 font-medium text-lg text-foreground">
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={() => {
              setIsExpanded(!isExpanded);
            }}
            className="flex cursor-pointer items-center gap-2 select-none text-left"
          >
            {title}
            {count !== undefined && (
              <TagPill variant="muted" data-testid="customization-section-count">
                {count}
              </TagPill>
            )}
            <SymbolIcon
              name="chevron_right"
              className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${isExpanded ? "rotate-90" : ""}`}
            />
          </button>
        </h3>
        {isExpanded && action && <div className="flex items-center gap-1">{action}</div>}
      </div>
      {isExpanded && children}
    </section>
  );
}
function buildPluginTokenNameMap(plugin, type) {
  switch (type) {
    case cortexPb.TokenType.SKILLS:
      return new Map(plugin.skills.map((skill) => [skill.name, skill.name]));
    case cortexPb.TokenType.RULES:
      type = [];
      for (let rule of plugin.rules) {
        plugin = getPosixBasename(rule.absolutePath) || rule.memoryId;
        if (rule.absolutePath) type.push([rule.absolutePath, plugin]);
        if (rule.memoryId) type.push([rule.memoryId, plugin]);
      }
      return new Map(type);
    case cortexPb.TokenType.SUBAGENTS:
      return new Map(
        plugin.agents
          .map(({ agent: agent }) => agent?.name ?? "")
          .filter((item) => item !== "")
          .map((item) => [item, item])
      );
    case cortexPb.TokenType.MCP_TOOLS:
      return new Map(
        plugin.mcpServers.map((mcpServer) => [
          mcpServer.serverName,
          mcpServer.originalServerName || mcpServer.serverName,
        ])
      );
  }
}
function filterPluginTokenBase(tokenBase, plugin) {
  if (!tokenBase || !plugin)
    return {
      groups: [],
      totalTokens: 0,
    };
  var groups = [],
    totalTokens = 0;
  for (let group of tokenBase.groups) {
    tokenBase = buildPluginTokenNameMap(plugin, group.type);
    if (!tokenBase) continue;
    let children = [],
      numTokens = 0;
    for (let child of group.children) {
      let name = tokenBase.get(child.name);
      if (!(name === undefined || child.numTokens <= 0)) {
        children.push(
          create(cortexPb.TokenGroupSchema, {
            ...child,
            name: name,
          })
        );
        numTokens += child.numTokens;
      }
    }
    if (children.length !== 0) {
      totalTokens += numTokens;
      groups.push(
        create(cortexPb.TopLevelTokenGroupSchema, {
          ...group,
          numTokens: numTokens,
          children: children,
        })
      );
    }
  }
  return {
    groups: groups,
    totalTokens: totalTokens,
  };
}
function PluginContextUsageSection({ plugin: plugin }) {
  var tokenBase = useCascadeConfig(),
    {
      customizationTokenBase: customizationTokenBase,
      truncatedCustomizationTokenBase: truncatedCustomizationTokenBase,
      rulesBudget: rulesBudget,
      customizationBudget: customizationBudget,
      error: error,
    } = useCustomizationTokenBase(tokenBase);
  tokenBase = React.useMemo(
    () => filterPluginTokenBase(customizationTokenBase, plugin),
    [customizationTokenBase, plugin]
  );
  var truncatedTokenBase = React.useMemo(
    () => filterPluginTokenBase(truncatedCustomizationTokenBase, plugin),
    [truncatedCustomizationTokenBase, plugin]
  );
  return error ||
    tokenBase.totalTokens === 0 ||
    customizationBudget <= 0 ||
    rulesBudget <= 0 ? null : (
    <section aria-label="Context usage" className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="font-medium text-foreground">
          {"Context usage"}{" "}
          <span className="text-sm font-normal text-muted-foreground">
            ({tokenBase.totalTokens.toLocaleString()}
            {" tokens)"}
          </span>
        </h2>
      </div>
      <CustomizationTokenBars
        tokenBase={tokenBase}
        truncatedTokenBase={truncatedTokenBase}
        rulesBudget={rulesBudget}
        customizationBudget={customizationBudget}
      />
    </section>
  );
}
function PluginRuleList({ rules: rules, showPaths = false, MarkdownRenderer: MarkdownRenderer }) {
  return (
    <div>
      {rules.map((item, index) => {
        var path = fileUriToPath(item.absolutePath);
        return (
          <ExpandableDocRow
            key={item.absolutePath || item.memoryId || index}
            title={getPosixBasename(item.absolutePath) || `Rule ${index + 1}`}
            displayPath={showPaths ? formatGeminiDisplayPath(item.absolutePath) : undefined}
            copyPath={showPaths ? path : undefined}
            description={getRuleDescription(item)}
            content={getRuleContent(item)}
            actions={showPaths && path ? <CopyPathButton path={path} stopPropagation /> : undefined}
            MarkdownRenderer={MarkdownRenderer}
          />
        );
      })}
    </div>
  );
}
function formatLogFilenameTimestamp(value) {
  var match = value.match(/^(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})\.log$/);
  if (!match) return value;
  var [, year, month, day, hour, minute, second] = match;
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
}
function getSidecarStatusBadge(status) {
  switch (status) {
    case cortexPb.SidecarStatus.RUNNING:
      return {
        label: "Running",
        dotClass: "bg-green-500",
        badgeClass: "bg-green-500/10 text-green-600 dark:text-green-400",
      };
    case cortexPb.SidecarStatus.STARTING:
      return {
        label: "Starting",
        dotClass: "bg-blue-500",
        badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      };
    case cortexPb.SidecarStatus.STOPPED:
      return {
        label: "Stopped",
        dotClass: "bg-neutral-400",
        badgeClass: "bg-neutral-500/10 text-neutral-500",
      };
    case cortexPb.SidecarStatus.ERRORED:
      return {
        label: "Error",
        dotClass: "bg-red-500",
        badgeClass: "bg-red-500/10 text-red-600 dark:text-red-400",
      };
    case cortexPb.SidecarStatus.BACKOFF:
      return {
        label: "Backoff",
        dotClass: "bg-amber-500",
        badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      };
    default:
      return {
        label: "Unknown",
        dotClass: "bg-neutral-400",
        badgeClass: "bg-neutral-500/10 text-neutral-500",
      };
  }
}
function PluginSidecarModal({
  isOpen: isOpen,
  onClose: onClose,
  sidecar: sidecar,
  pluginName: pluginName,
  type = "extension",
}) {
  var recordError = useRecordError(),
    extensibility = useFeatureManager().get("extensibility"),
    { copy: copy } = useCopyToClipboard(),
    [isOpen2, setIsOpen2] = React.useState(false),
    [isRestarting, setIsRestarting] = React.useState(false),
    displayName = sidecar.config?.displayName || sidecar.sidecarId,
    enabled = sidecar.userConfig?.enabled ?? true,
    isRunning = sidecar.status === cortexPb.SidecarStatus.RUNNING && !!sidecar.startTimeMs,
    sidecarStatusBadge = getSidecarStatusBadge(sidecar.status),
    [now, setNow] = React.useState(() => Date.now());
  useInterval(
    () => {
      setNow(Date.now());
    },
    isRunning && isOpen ? 1e3 : null
  );
  var uptime = isRunning
    ? formatDuration(Math.max(0, now - Number(sidecar.startTimeMs)))
    : "\u2014";
  var title =
    sidecar.config?.mode?.case === "command"
      ? [sidecar.config.mode.value, ...(sidecar.config.args ?? [])].filter(Boolean).join(" ")
      : undefined;
  var command = title;
  title = sidecar.baseUrl || (sidecar.webPort ? `http://127.0.0.1:${sidecar.webPort}` : "\u2014");
  var typeLabel =
      type === "extension" || sidecar.config?.hasWebUi
        ? "UI Plugin (SidePanel)"
        : sidecar.config?.mode?.case === "builtin" && sidecar.config?.mode?.value === "schedule"
          ? "Scheduled Task"
          : "Automation",
    sidecarViews = useSidecarViews(),
    openSidecarTab = useOpenSidecarTab(),
    sidecarView = React.useMemo(
      () => sidecarViews.find((item) => item.sidecarId === sidecar.sidecarId),
      [sidecarViews, sidecar.sidecarId]
    ),
    [events, setEvents] = React.useState([]),
    [isLoadingEvents, setIsLoadingEvents] = React.useState(false),
    fetchEvents = React.useCallback(async () => {
      if (isOpen && extensibility?.getEvents) {
        setIsLoadingEvents(true);
        try {
          let sortedEvents = [...(await extensibility.getEvents(sidecar.sidecarId))].sort(
            (eventA, eventB) => Number(eventB.timestampMs) - Number(eventA.timestampMs)
          );
          setEvents(sortedEvents);
        } catch {
        } finally {
          setIsLoadingEvents(false);
        }
      } else setIsLoadingEvents(false);
    }, [isOpen, sidecar.sidecarId, extensibility]);
  React.useEffect(() => {
    if (isOpen && extensibility?.getEvents) {
      var cancelled = false;
      setIsLoadingEvents(true);
      extensibility
        .getEvents(sidecar.sidecarId)
        .then((result) => {
          if (!cancelled) {
            result = [...result].sort(
              (eventA, eventB) => Number(eventB.timestampMs) - Number(eventA.timestampMs)
            );
            setEvents(result);
          }
        })
        .catch(() => {})
        .finally(() => {
          if (!cancelled) {
            setIsLoadingEvents(false);
          }
        });
      return () => {
        cancelled = true;
      };
    }
    setIsLoadingEvents(false);
  }, [isOpen, sidecar.sidecarId, sidecar.status, sidecar.startTimeMs, extensibility]);
  var handleClick = async () => {
      if (sidecar && extensibility?.restartSidecar && !isRestarting && enabled) {
        setIsRestarting(true);
        try {
          await extensibility.restartSidecar(sidecar.sidecarId);
          await fetchEvents();
        } catch (error) {
          undefined;
          recordError(uiErrorIds.SIDECAR_RESTART_FAILED, error);
        } finally {
          setIsRestarting(false);
        }
      }
    },
    subscribeToLogs = React.useCallback(
      (Q, T, onLog, W) =>
        extensibility?.subscribeToLogs
          ? extensibility.subscribeToLogs(
              Q,
              T,
              (logData) => {
                onLog(String(logData));
              },
              W
            )
          : () => {},
      [extensibility]
    ),
    canOpenSidePanel = isRunning && !!sidecarView,
    hasError = sidecar.status === cortexPb.SidecarStatus.ERRORED || !!sidecar.lastError;
  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        className="max-w-2xl max-h-[85vh]"
        innerContentClassName="!overflow-hidden flex flex-col min-h-0"
      >
        <div data-testid="plugin-sidecar-modal" className="flex flex-col min-h-0 flex-1">
          <div className="pb-3 border-b border-border flex items-start justify-between gap-4 shrink-0">
            <div className="flex flex-col gap-0.5 min-w-0">
              <div className="flex items-center gap-2">
                <ModalTitle className="text-base font-semibold text-foreground leading-tight truncate">
                  {displayName}
                </ModalTitle>
                <span
                  className={joinClassNames(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium shrink-0",
                    sidecarStatusBadge.badgeClass
                  )}
                >
                  <span
                    className={joinClassNames(
                      "w-1.5 h-1.5 rounded-full",
                      sidecarStatusBadge.dotClass
                    )}
                  />
                  {sidecarStatusBadge.label}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono">
                <SymbolIcon name="folder" size={14} className="text-muted-foreground shrink-0" />
                <span className="truncate">{sidecar.sidecarId}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <SidecarActionsMenu
                sidecar={sidecar}
                isEnabled={enabled}
                isRestarting={isRestarting}
                onRestart={handleClick}
                onViewLogs={() => {
                  setIsOpen2(true);
                }}
                onBeforeManagePermissions={onClose}
                triggerSize="icon-lg"
                triggerClassName="text-muted-foreground hover:bg-secondary"
                triggerTestId="plugin-sidecar-modal-kebab"
              />
              <Button
                variant="ghost"
                size="icon-lg"
                onClick={onClose}
                aria-label="Close"
                className="text-muted-foreground hover:text-foreground"
              >
                <SymbolIcon name="close" size={18} />
              </Button>
            </div>
          </div>
          <div className="py-3.5 flex flex-col gap-5 overflow-y-auto flex-1 min-h-0">
            {(canOpenSidePanel || hasError) && (
              <div className="flex flex-col gap-3">
                {canOpenSidePanel && sidecarView && (
                  <div
                    data-testid="sidecar-side-panel-callout"
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border bg-card text-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/15 text-blue-500 flex items-center justify-center shrink-0">
                        <SymbolIcon name="dock_to_right" size={20} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-foreground leading-tight">
                          Side Pane UI Available
                        </div>
                        <div className="text-[11px] text-muted-foreground truncate">
                          {"Stream and control "}
                          {displayName}
                          {" directly in the side pane."}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button
                        variant="secondary"
                        size="xs"
                        onClick={() => {
                          openSidecarTab(sidecarView);
                          onClose?.();
                        }}
                        className="font-medium"
                      >
                        Open in Side Pane
                      </Button>
                    </div>
                  </div>
                )}
                {hasError && (
                  <div
                    data-testid="sidecar-error-banner"
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-border bg-card text-sm"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-red-500/15 text-red-500 flex items-center justify-center shrink-0">
                        <SymbolIcon name="error" size={20} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-foreground leading-tight">
                          {sidecar.errorSource === cortexPb.SidecarErrorSource.MANAGER
                            ? "Manager Error"
                            : "Process Error"}
                        </div>
                        <div
                          className="text-[11px] text-muted-foreground font-mono truncate"
                          title={sidecar.lastError || "Process exited with an error"}
                        >
                          {sidecar.lastError || "Process exited with an error"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => {
                          setIsOpen2(true);
                        }}
                        className="text-muted-foreground hover:text-foreground font-normal"
                      >
                        View Logs
                      </Button>
                      <Button
                        variant="secondary"
                        size="xs"
                        disabled={isRestarting || !enabled}
                        onClick={handleClick}
                        className="font-medium"
                      >
                        Retry
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div className="border border-border rounded-xl divide-y divide-border overflow-hidden text-sm">
              <div className="flex items-center justify-between px-3.5 py-2 bg-muted/20">
                <span className="text-muted-foreground">Status</span>
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <span
                    className={joinClassNames("w-2 h-2 rounded-full", sidecarStatusBadge.dotClass)}
                  />
                  <span>{sidecarStatusBadge.label}</span>
                </span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2">
                <span className="text-muted-foreground">Type</span>
                <span className="text-foreground">{typeLabel}</span>
              </div>
              {command && (
                <div className="flex items-center justify-between px-3.5 py-2 bg-muted/20">
                  <span className="text-muted-foreground">Command</span>
                  <div className="flex items-center gap-1.5 font-mono text-foreground bg-secondary px-2 py-0.5 rounded border border-border">
                    <span className="truncate max-w-xs">{command}</span>
                    <button
                      type="button"
                      aria-label="Copy command"
                      className="cursor-pointer text-muted-foreground hover:text-foreground inline-flex items-center"
                      onClick={() => {
                        copy(command);
                      }}
                      title="Copy command"
                    >
                      <SymbolIcon name="content_copy" size={13} />
                    </button>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between px-3.5 py-2">
                <span className="text-muted-foreground">Uptime</span>
                <span className="font-mono text-foreground">{uptime}</span>
              </div>
              <div className="flex items-center justify-between px-3.5 py-2 bg-muted/20 gap-3">
                <span className="text-muted-foreground shrink-0">Host Endpoint</span>
                <span className="font-mono text-muted-foreground truncate max-w-sm" title={title}>
                  {title}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-foreground">Recent Events</span>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => {
                    setIsOpen2(true);
                  }}
                  className="font-normal text-muted-foreground hover:text-foreground"
                >
                  Full Logs
                </Button>
              </div>
              {isLoadingEvents && events.length === 0 ? (
                <div className="min-h-[120px] p-4 border border-border rounded-xl flex flex-col items-center justify-center text-center gap-2 bg-muted/20 text-sm text-muted-foreground">
                  <LoadingSpinner className="w-4 h-4 text-muted-foreground" />
                  <span>Loading events...</span>
                </div>
              ) : events.length > 0 ? (
                <div className="flex flex-col gap-1.5">
                  {events.slice(0, 5).map((item, index) => {
                    var relativeTime = formatCompactRelativeTime(
                      new Date(Number(item.timestampMs))
                    );
                    return (
                      <div
                        key={`${item.timestampMs}-${index}`}
                        className="p-2.5 rounded-lg bg-secondary/60 border border-border text-sm flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={joinClassNames(
                              "w-1.5 h-1.5 rounded-full shrink-0",
                              item.error ? "bg-red-500" : "bg-green-500"
                            )}
                          />
                          <div className="truncate font-mono text-foreground">
                            <SidecarEventPayload payload={item.payload} />
                          </div>
                        </div>
                        {relativeTime && (
                          <span className="text-[10px] text-muted-foreground font-mono shrink-0">
                            {relativeTime}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="min-h-[120px] p-4 border border-border rounded-xl flex flex-col items-center justify-center text-center gap-1.5 bg-muted/20">
                  <div className="text-sm font-medium text-foreground">No events recorded</div>
                  <p className="text-[11px] text-muted-foreground max-w-sm">
                    {isRunning
                      ? "Events and stdout streams will appear here as they occur."
                      : type === "sidecar"
                        ? "This automation is currently stopped. Events and stdout streams will appear here once started."
                        : "This plugin is currently stopped. Events and stdout streams will appear here once started."}
                  </p>
                  {!isRunning && (
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={isRestarting || !enabled}
                      onClick={handleClick}
                      className="mt-1"
                    >
                      {type === "sidecar" ? "Start Automation" : "Start Plugin"}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="pt-3 border-t border-border flex items-center justify-between text-sm shrink-0">
            {pluginName ? (
              <span className="text-muted-foreground">
                {"Managed by plugin"}{" "}
                <strong className="text-foreground font-semibold">{pluginName}</strong>
              </span>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={onClose}>
                Close
              </Button>
              <Button
                variant="secondary"
                size="sm"
                disabled={isRestarting || !enabled}
                onClick={handleClick}
                className="gap-1.5 font-medium"
              >
                {isRestarting ? (
                  <LoadingSpinner size={15} />
                ) : (
                  <SymbolIcon name={isRunning ? "refresh" : "play_arrow"} size={15} />
                )}
                <span>{isRunning ? "Restart" : "Start"}</span>
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      <SidecarLogsModal
        isOpen={isOpen2}
        sidecarId={sidecar.sidecarId}
        onClose={() => {
          setIsOpen2(false);
        }}
        subscribeToLogs={subscribeToLogs}
        listLogs={extensibility?.listLogs}
      />
    </>
  );
}
function getSidecarDisplayName(sidecarId, displayName) {
  if (displayName) return displayName;
  displayName = sidecarId.lastIndexOf("/");
  return displayName === -1 ? sidecarId : sidecarId.slice(displayName + 1);
}
function PluginSidecarList({
  sidecars: sidecars,
  isInstalled: isInstalled,
  type = "extension",
  pluginName: pluginName,
}) {
  var [selectedSidecarId, setSelectedSidecarId] = React.useState(null),
    sidecar = React.useMemo(
      () =>
        selectedSidecarId ? sidecars.find((item) => item.sidecarId === selectedSidecarId) : null,
      [sidecars, selectedSidecarId]
    );
  return (
    <>
      <div data-testid={`plugin-${type}-list`}>
        {sidecars.map((item, index) => {
          var displayName =
              getSidecarDisplayName(item.sidecarId, item.config?.displayName) ||
              (type === "extension" ? `UI Plugin ${index + 1}` : `Automation ${index + 1}`),
            title = item.config?.mode?.case === "command" ? item.config.mode.value : undefined;
          title =
            item.config?.description || (type === "sidecar" ? title : undefined) || item.sidecarId;
          displayName = (
            <>
              <span className="font-medium text-foreground flex-shrink-0">{displayName}</span>
              <span className="text-muted-foreground truncate" title={title}>
                {title}
              </span>
            </>
          );
          return isInstalled ? (
            <button
              key={item.sidecarId || index}
              type="button"
              onClick={() => {
                if (isInstalled) {
                  setSelectedSidecarId(item.sidecarId);
                }
              }}
              title={title}
              className="w-full cursor-pointer px-3 py-1.5 text-left rounded-lg hover:bg-secondary transition-colors outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary flex items-baseline gap-2.5 min-w-0"
              data-testid={`sidecar-row-${item.sidecarId}`}
            >
              {displayName}
            </button>
          ) : (
            <div
              key={item.sidecarId || index}
              title={title}
              className="flex items-baseline gap-2.5 min-w-0 rounded-lg px-3 py-1.5"
              data-testid={`sidecar-row-${item.sidecarId}`}
            >
              {displayName}
            </div>
          );
        })}
      </div>
      {sidecar && (
        <PluginSidecarModal
          isOpen
          onClose={() => {
            setSelectedSidecarId(null);
          }}
          sidecar={sidecar}
          pluginName={pluginName}
          type={type}
        />
      )}
    </>
  );
}
function PluginSkillList({
  skills: skills,
  showPaths = false,
  MarkdownRenderer: MarkdownRenderer,
}) {
  return (
    <div>
      {skills.map((item, index) => {
        var path = fileUriToPath(item.path);
        return (
          <ExpandableDocRow
            key={item.path || item.name || index}
            title={getSkillDisplayName(item.name, item.path, index)}
            displayPath={showPaths ? formatGeminiDisplayPath(item.path) : undefined}
            copyPath={showPaths ? path : undefined}
            description={item.description?.trim()}
            content={item.content?.trim()}
            actions={showPaths && path ? <CopyPathButton path={path} stopPropagation /> : undefined}
            MarkdownRenderer={MarkdownRenderer}
          />
        );
      })}
    </div>
  );
}
function PluginOverviewTab({
  plugin: plugin,
  uiExtensions = [],
  otherSidecars = [],
  contextProviders = [],
  isInstalled = false,
  onClose: onClose,
  MarkdownRenderer: MarkdownRenderer,
}) {
  var canCustomizeTheme = useFeatureManager(),
    enablePluginThemes = canCustomizeTheme.get("customizations")?.enablePluginThemes === true;
  canCustomizeTheme =
    isInstalled &&
    !plugin.disabled &&
    !plugin.forceDisabled &&
    !!canCustomizeTheme.get("getThemeCustomizer");
  var openSettings = useSettingsFeature().useOpenSettings(),
    [skills, skills2] = React.useMemo(
      () => [
        (plugin.skills ?? []).filter(isSlashCommandSkill),
        (plugin.skills ?? []).filter((item) => !isSlashCommandSkill(item)),
      ],
      [plugin.skills]
    ),
    count = React.useMemo(
      () => parsePluginHooksJson(plugin.hooksJson)?.length ?? 0,
      [plugin.hooksJson]
    );
  return (
    <div className="flex flex-col gap-6">
      {plugin.readme && (
        <section aria-label="Readme">
          {React.createElement(MarkdownRenderer, {
            markdown: plugin.readme,
            baseDirUri: plugin.path || undefined,
          })}
        </section>
      )}
      <div className="-mx-3 flex flex-col gap-6 empty:hidden">
        {skills.length > 0 && (
          <CustomizationSection title="Commands" count={skills.length}>
            <PluginSkillList
              skills={skills}
              showPaths={isInstalled}
              MarkdownRenderer={MarkdownRenderer}
            />
          </CustomizationSection>
        )}
        {skills2.length > 0 && (
          <CustomizationSection title="Skills" count={skills2.length}>
            <PluginSkillList
              skills={skills2}
              showPaths={isInstalled}
              MarkdownRenderer={MarkdownRenderer}
            />
          </CustomizationSection>
        )}
        {plugin.agents.length > 0 && (
          <CustomizationSection title="Agents" count={plugin.agents.length}>
            <PluginAgentList
              agents={plugin.agents}
              showPaths={isInstalled}
              MarkdownRenderer={MarkdownRenderer}
            />
          </CustomizationSection>
        )}
        {plugin.mcpServers.length > 0 && (
          <CustomizationSection title="MCP servers" count={plugin.mcpServers.length}>
            <PluginMcpServerList mcpServers={plugin.mcpServers} />
          </CustomizationSection>
        )}
        {plugin.rules.length > 0 && (
          <CustomizationSection title="Rules" count={plugin.rules.length}>
            <PluginRuleList
              rules={plugin.rules}
              showPaths={isInstalled}
              MarkdownRenderer={MarkdownRenderer}
            />
          </CustomizationSection>
        )}
        {count > 0 && (
          <CustomizationSection title="Hooks" count={count}>
            <PluginHookList hooksJson={plugin.hooksJson} />
          </CustomizationSection>
        )}
        {uiExtensions.length > 0 && (
          <CustomizationSection title="UI plugins" count={uiExtensions.length}>
            <PluginSidecarList
              sidecars={uiExtensions}
              isInstalled={isInstalled}
              type="extension"
              pluginName={plugin.name}
            />
          </CustomizationSection>
        )}
        {otherSidecars.length > 0 && (
          <CustomizationSection title="Automations" count={otherSidecars.length}>
            <PluginSidecarList
              sidecars={otherSidecars}
              isInstalled={isInstalled}
              type="sidecar"
              pluginName={plugin.name}
            />
          </CustomizationSection>
        )}
        {contextProviders.length > 0 && (
          <CustomizationSection title="Context Providers" count={contextProviders.length}>
            <div className="px-3">
              <PluginContextProviderList contextProviders={contextProviders} />
            </div>
          </CustomizationSection>
        )}
        {enablePluginThemes && plugin.themes.length > 0 && (
          <CustomizationSection title="Themes" count={plugin.themes.length}>
            {canCustomizeTheme && (
              <div className="flex items-center justify-between gap-3 px-3 pb-2">
                <p className="text-sm text-muted-foreground">
                  {"Pick one of these themes under Preset in Settings > Appearance."}
                </p>
                <Button
                  variant="secondary"
                  size="xs"
                  className="shrink-0"
                  data-testid="plugin-themes-open-appearance"
                  onClick={() => {
                    onClose?.();
                    openSettings({
                      targetScreen: "Appearance",
                    });
                  }}
                >
                  Open Appearance
                </Button>
              </div>
            )}
            <div className="flex flex-col gap-1.5 px-3">
              {plugin.themes.map((theme) => {
                var label = theme.label || theme.id || "Unnamed Theme",
                  isLight = theme.mode === "light";
                return (
                  <div
                    key={theme.id || label}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border/50 bg-card/40 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="h-6 w-6 rounded-md shrink-0 flex items-center justify-center"
                        style={{
                          background: theme.seeds?.primary || "#007acc",
                          padding: "1.5px",
                        }}
                      >
                        <div
                          className="h-full w-full rounded-[4px]"
                          style={{
                            background:
                              theme.seeds?.background || (isLight ? "#F9F9F9" : "#101010"),
                          }}
                        />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-medium text-foreground truncate">{label}</span>
                        <span className="text-sm text-muted-foreground font-mono truncate">
                          {theme.id}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-sm font-medium text-muted-foreground capitalize">
                        {theme.mode || "dark"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CustomizationSection>
        )}
      </div>
      <PluginContextUsageSection plugin={plugin} />
    </div>
  );
}
export function getPluginHealthLabel({ health: health, failedServerCount: failedServerCount }) {
  switch (health) {
    case "signInRequired":
      return "Sign in required";
    case "setupRequired":
      return "Setup required";
    case "error":
      return failedServerCount === 1
        ? "1 MCP server failed to start"
        : `${failedServerCount} MCP servers failed to start`;
    case "starting":
      return "Starting";
    default:
      return "Installed";
  }
}
export function getPluginHealthBadgeClass(health) {
  return joinClassNames(
    "inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0",
    PLUGIN_HEALTH_BADGE_CLASSES[health]
  );
}
export function PluginHealthIcon({ health: health }) {
  return health === "starting" ? (
    <LoadingSpinner size={11} />
  ) : (
    <SymbolIcon name={PLUGIN_HEALTH_ICONS[health]} size={13} />
  );
}
export function PluginStatusIndicator({
  status: status,
  name: name,
  animateIn = false,
  onAnimateIn: onAnimateIn,
}) {
  var id = React.useId(),
    ref = React.useRef(null),
    pluginHealthLabel = getPluginHealthLabel(status),
    [initialAnimateIn] = React.useState(animateIn),
    [initialName] = React.useState(name),
    ref2 = React.useRef(onAnimateIn);
  React.useEffect(() => {
    if (initialAnimateIn) {
      ref2.current?.();
      announceToScreenReader(`${initialName} added`);
      if (!prefersReducedMotion()) {
        ref.current?.animate?.(
          [
            {
              transform: "scale(0.4)",
              opacity: 0,
            },
            {
              transform: "scale(1)",
              opacity: 1,
            },
          ],
          {
            duration: 240,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }
        );
      }
    }
  }, [initialAnimateIn, initialName]);
  return (
    <>
      <span
        ref={ref}
        role="img"
        aria-label={pluginHealthLabel}
        data-tooltip-id={id}
        data-testid="plugin-status-indicator"
        data-status={status.health}
        className={getPluginHealthBadgeClass(status.health)}
      >
        <PluginHealthIcon health={status.health} />
      </span>
      <CompactTooltipBaseUi id={id}>{pluginHealthLabel}</CompactTooltipBaseUi>
    </>
  );
}
function singularizeWord(word) {
  return word.length > 4 && word.endsWith("s") ? word.slice(0, -1) : word;
}
function PluginSuggestedPromptList({
  prompts: prompts,
  skills: skills,
  logo: logo,
  pluginName: pluginName,
  isInstalled = true,
  isDisabled = false,
  onPromptSelected: onPromptSelected,
  onInstall: onInstall,
  onEnable: onEnable,
}) {
  var [pendingPrompt, setPendingPrompt] = React.useState(),
    ref = React.useRef(true);
  React.useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  var navigateHome = useNavigateHome(),
    enableStandaloneConversations =
      useFeatureManager().get("enableStandaloneConversations") ?? false,
    goToHome = React.useCallback(() => {
      if (enableStandaloneConversations) {
        navigateHome("outside-of-project");
      } else {
        navigateHome(undefined, {
          clearProject: true,
        });
      }
    }, [navigateHome, enableStandaloneConversations]),
    insertPromptIntoEditor = useInsertPromptIntoEditor({
      goToHome: goToHome,
      draftKey: "__home__",
    }),
    isEnabled = isInstalled && !isDisabled;
  if (prompts.length === 0) return null;
  var isInteractive =
      (isEnabled || (!isInstalled && !!onInstall) || (isInstalled && isDisabled && !!onEnable)) &&
      !pendingPrompt,
    selectPrompt = (item) => {
      item = item.trim();
      if (!item.startsWith("/") && !item.startsWith("[")) {
        var slashCommandSkills = (skills ?? []).filter(isSlashCommandSkill);
        if (slashCommandSkills.length !== 0) {
          if (slashCommandSkills.length === 1) var matchedSkillName = slashCommandSkills[0].name;
          else {
            var bestScore = new Set();
            for (promptTokens of item.toLowerCase().split(/[^a-z0-9]+/)) {
              if (promptTokens) {
                bestScore.add(promptTokens);
                bestScore.add(singularizeWord(promptTokens));
              }
            }
            var promptTokens = bestScore;
            bestScore = 0;
            for (let skill of slashCommandSkills) {
              slashCommandSkills = 0;
              let nameTokens = skill.name.toLowerCase().split(/[-_]+/).filter(Boolean);
              for (let nameToken of nameTokens)
                if (promptTokens.has(nameToken) || promptTokens.has(singularizeWord(nameToken)))
                  slashCommandSkills += SKILL_MATCH_STOPWORDS.has(nameToken) ? 2 : 10;
              if (skill.description)
                for (let descToken of skill.description.toLowerCase().split(/[^a-z0-9]+/)) {
                  if (
                    descToken.length >= 4 &&
                    !SKILL_MATCH_STOPWORDS.has(descToken) &&
                    (promptTokens.has(descToken) || promptTokens.has(singularizeWord(descToken)))
                  )
                    slashCommandSkills += 1;
                }
              if (slashCommandSkills > bestScore) {
                bestScore = slashCommandSkills;
                matchedSkillName = skill;
              }
            }
            matchedSkillName = matchedSkillName?.name;
          }
        } else matchedSkillName = undefined;
        item = matchedSkillName
          ? `[${matchedSkillName}](slashCommand;${matchedSkillName}) ${item}`
          : item;
      }
      if (onPromptSelected) {
        onPromptSelected(item);
      } else {
        insertPromptIntoEditor(item);
      }
    };
  return (
    <div
      data-testid="plugin-suggested-prompt-list"
      className="agy-card rounded-xl border border-border/60 p-1 flex flex-col"
    >
      {prompts.map((item) => {
        var isPending = pendingPrompt === item;
        return (
          <button
            key={item}
            type="button"
            aria-disabled={!isInteractive}
            data-testid="plugin-suggested-prompt-row"
            onClick={() => {
              if (isInteractive)
                if (isEnabled) selectPrompt(item);
                else {
                  var enableOrInstall = isInstalled ? onEnable : onInstall;
                  if (enableOrInstall) {
                    setPendingPrompt(item);
                    enableOrInstall()
                      .then(
                        (result) => {
                          if (ref.current && result) {
                            selectPrompt(item);
                          }
                        },
                        () => {}
                      )
                      .finally(() => {
                        if (ref.current) {
                          setPendingPrompt(undefined);
                        }
                      });
                  }
                }
            }}
            className={joinClassNames(
              "group w-full min-w-0 px-3 py-2 text-left rounded-lg transition-colors outline-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary flex items-center justify-between gap-2.5",
              isInteractive ? "hover:bg-secondary cursor-pointer" : "opacity-60"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <CustomizationLogo
                src={logo}
                name={pluginName}
                bare
                className="w-4 h-4 rounded-sm"
                iconClassName="w-3.5 h-3.5 text-muted-foreground"
              />
              <span className="text-foreground min-w-0 flex-1">{item.trim()}</span>
            </div>
            {isPending ? (
              <LoadingSpinner size={14} className="shrink-0 text-muted-foreground" />
            ) : (
              isInteractive && (
                <SymbolIcon
                  name="arrow_forward"
                  size={15}
                  className="shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                />
              )
            )}
          </button>
        );
      })}
    </div>
  );
}
export function CustomizationsLoadingState({ label: label }) {
  return (
    <div className="flex items-center justify-center gap-2 py-8 px-4 border border-border rounded-xl text-muted-foreground">
      <LoadingSpinner className="w-4 h-4 text-muted-foreground" />
      <span>{label}</span>
    </div>
  );
}
export function RetryErrorAlert({ error: error, onRetry: onRetry, disabled: disabled }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 py-8 px-4 text-center border border-border rounded-xl"
    >
      <p className="text-muted-foreground">{error}</p>
      <Button
        variant="secondary"
        size="md"
        onClick={onRetry}
        disabled={disabled}
        icon={<SymbolIcon name="refresh" size={16} />}
      >
        Try again
      </Button>
    </div>
  );
}
export function CustomizationsEmptyState({
  message: message,
  className: className,
  children: children,
}) {
  return (
    <div
      className={joinClassNames(
        className,
        "flex flex-col items-center gap-3 py-8 px-4 text-center border border-border rounded-xl"
      )}
    >
      <p className="text-muted-foreground" data-testid="customizations-empty-state">
        {message}
      </p>
      {children}
    </div>
  );
}
export function RemotePluginDetail({ pluginId: pluginId }) {
  var {
      plugins: plugins,
      error: error,
      dismissError: dismissError,
      refetch: refetch,
      disconnect: disconnect,
    } = useRemotePlugins(),
    openPluginPage = useOpenPluginPage(),
    dispatch = useDispatch(),
    name = useFeatureManager().get("customizations"),
    showCloudConnection = name?.pluginSources === "localAndRemote" && !isRemoteCustomizations(name),
    plugin = plugins?.find((item) => item.name === pluginId),
    message = plugins ? error : undefined;
  React.useEffect(() => {
    if (message) {
      announceToScreenReader(message, "assertive");
    }
  }, [message]);
  if (!plugins)
    return (
      <PluginDetailContainer>
        {error ? (
          <RetryErrorAlert
            error={error}
            onRetry={() => {
              refetch();
            }}
          />
        ) : (
          <LoadingPlaceholder noun="app" />
        )}
      </PluginDetailContainer>
    );
  if (!plugin)
    return (
      <PluginDetailContainer>
        <CustomizationNotFound noun="app" id={pluginId} />
      </PluginDetailContainer>
    );
  name = plugin.displayName || plugin.name;
  showCloudConnection = showCloudConnection && plugin.authRequired;
  var account = plugin.accounts.find((account) => account.isAuthenticated)?.account || undefined;
  return (
    <PluginDetailContainer>
      <CustomizationDetailHeader
        name={name}
        logo={plugin.logo}
        badges={
          !showCloudConnection && plugin.isAuthenticated ? (
            <TagPill variant="muted">Connected</TagPill>
          ) : plugin.authRequired ? undefined : (
            <TagPill variant="muted">Ready</TagPill>
          )
        }
        description={plugin.description || "No description available."}
      />
      <div className="mt-8 flex flex-col gap-6">
        {showCloudConnection ? (
          <section aria-label="Connections" className="flex flex-col gap-2">
            <h2 className="text-muted-foreground m-0">Connections</h2>
            <div className="agy-card rounded-xl border border-border/60 overflow-hidden divide-y divide-border/60">
              <PluginConnectionCloud
                name={name}
                connected={plugin.isAuthenticated}
                account={account}
                onSignIn={
                  plugin.authorizeUri
                    ? () => {
                        openPluginPage(pluginId, plugin.authorizeUri, plugin.connectUri);
                      }
                    : undefined
                }
                onDisconnect={() => disconnect(pluginId, account ?? "")}
              />
            </div>
          </section>
        ) : (
          <PluginConnectionStatus
            plugin={plugin}
            name={name}
            onAuthorize={(authUrl) => {
              dispatch(actionCreator3());
              openUrlInNewTab(authUrl);
            }}
            onDisconnect={(accountId) => {
              disconnect(pluginId, accountId);
            }}
          />
        )}
        {message && (
          <DismissibleErrorBanner title="Error:" message={message} onDismiss={dismissError} />
        )}
      </div>
    </PluginDetailContainer>
  );
}
function PluginConnectionStatus({
  plugin: plugin,
  name: name,
  onAuthorize: onAuthorize,
  onDisconnect: onDisconnect,
}) {
  return plugin.accounts.length > 0 ? (
    <PluginAccountsCard
      accounts={plugin.accounts}
      authorizeUri={plugin.authorizeUri}
      onAuthorize={onAuthorize}
      onDisconnect={onDisconnect}
    />
  ) : plugin.isAuthenticated ? (
    <StatusBanner
      tone="success"
      message="Account connected."
      action={{
        label: "Disconnect",
        ariaLabel: `Disconnect ${name}`,
        onClick: () => {
          onDisconnect("");
        },
      }}
    />
  ) : plugin.authRequired ? (
    plugin.authorizeUri ? (
      <StatusBanner
        tone="warning"
        message="Connect an account so the agent can use this app."
        action={{
          label: "Connect",
          ariaLabel: `Connect ${name}`,
          onClick: () => {
            onAuthorize(plugin.authorizeUri);
          },
        }}
      />
    ) : null
  ) : (
    <StatusBanner tone="success" message="No sign-in required. This app is ready to use." />
  );
}
export function useJslogRef(jslogId, trackEvents, metadata) {
  var jsonStableMemo = useJsonStableMemo(trackEvents),
    jsonStableMemo2 = useJsonStableMemo(metadata);
  return React.useCallback(
    (element) => {
      if (element)
        if (jslogId === null) {
          element.removeAttribute("jslog");
          clearElementJslogCache(element);
        } else {
          var baseJslog = jslogRegistry.get(jslogId);
          if (baseJslog) {
            if (element) {
              let trackClause = "";
              if (jsonStableMemo && jsonStableMemo.length) {
                trackClause = "; track:" + jsonStableMemo.join(",").trim();
              }
              let metadataClause = "";
              if (jsonStableMemo2 && jsonStableMemo2.length) {
                metadataClause = "; " + jsonStableMemo2.join("; ").trim();
              }
              element.setAttribute("jslog", baseJslog + trackClause + metadataClause);
              clearElementJslogCache(element);
            }
            jsonStableMemo?.includes("impression");
          }
        }
    },
    [jslogId, jsonStableMemo, jsonStableMemo2]
  );
}
export function useJslogRef2(jslogId, trackEvents, metadata) {
  return useJslogRef(jslogId, trackEvents, metadata);
}
export function PluginShareButton({ link: link, onCopy: onCopy }) {
  var ref = useJslogRef2("PLUGIN_SHARE_BUTTON", ["click"]),
    { copied: copied, copy: copy } = useCopyToClipboard();
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon-lg"
      tooltip={copied ? "Copied" : "Copy link"}
      onClick={() => {
        onCopy?.();
        copy(link);
      }}
    >
      {copied ? (
        <SymbolIcon name="check" size={20} className="text-green-500" />
      ) : (
        <SymbolIcon name="ios_share" size={20} />
      )}
    </Button>
  );
}
function useMarketplaceItemDetail(id) {
  var { getMarketplaceCustomization: getMarketplaceCustomization } = useAgentServiceContext(),
    recordError = useRecordError(),
    { logDetailLoadOutcome: logDetailLoadOutcome } = useCustomizationsAnalytics(),
    [loadedId, setLoadedId] = React.useState(""),
    [catalogEntry, setCatalogEntry] = React.useState(undefined),
    [pluginPreview, setPluginPreview] = React.useState(undefined),
    [skillPreview, setSkillPreview] = React.useState(undefined),
    [isFetching, setIsFetching] = React.useState(false),
    [errorMessage, setErrorMessage] = React.useState(null);
  React.useEffect(() => {
    if (id && getMarketplaceCustomization) {
      var cancelled = false;
      setIsFetching(true);
      setErrorMessage(null);
      var startTimeMs = Date.now();
      getMarketplaceCustomization({
        id: id,
        includePreview: true,
      })
        .then((result) => {
          if (!cancelled) {
            var nextPluginPreview =
                result.preview.case === "plugin" ? result.preview.value : undefined,
              nextSkillPreview = result.preview.case === "skill" ? result.preview.value : undefined;
            setLoadedId(id);
            setCatalogEntry(result.customization);
            setPluginPreview(nextPluginPreview);
            setSkillPreview(nextSkillPreview);
            logDetailLoadOutcome({
              id: id,
              marketplace: result.customization?.marketplace ?? "",
              status: result.customization ? "success" : "not_found",
              hasPreview: !(!nextPluginPreview && !nextSkillPreview),
              hasReadme: !(!nextPluginPreview?.readme && !nextSkillPreview?.skillMd),
              durationMs: Date.now() - startTimeMs,
            });
          }
        })
        .catch((error) => {
          if (!cancelled) {
            setLoadedId(id);
            setCatalogEntry(undefined);
            setPluginPreview(undefined);
            setSkillPreview(undefined);
            recordError(uiErrorIds.MARKETPLACE_DETAIL_FETCH_FAILED, error);
            logDetailLoadOutcome({
              id: id,
              status: "error",
              hasPreview: false,
              hasReadme: false,
              durationMs: Date.now() - startTimeMs,
            });
            setErrorMessage("Failed to load plugin. Please try again.");
          }
        })
        .finally(() => {
          if (!cancelled) {
            setIsFetching(false);
          }
        });
      return () => {
        cancelled = true;
      };
    }
    setLoadedId("");
    setCatalogEntry(undefined);
    setPluginPreview(undefined);
    setSkillPreview(undefined);
  }, [id, getMarketplaceCustomization, logDetailLoadOutcome, recordError]);
  var isLoading = !(!id || !getMarketplaceCustomization),
    isCurrent = isLoading && loadedId === id;
  isLoading = isFetching || (isLoading && !isCurrent);
  return {
    catalogEntry: isCurrent ? catalogEntry : undefined,
    pluginPreview: isCurrent ? pluginPreview : undefined,
    skillPreview: isCurrent ? skillPreview : undefined,
    isLoading: isLoading,
    isPreviewLoading: isLoading,
    error: isCurrent ? errorMessage : null,
  };
}
export function useMarketplaceDisplayName(id) {
  var { catalogEntry: catalogEntry, isLoading: isLoading } = useMarketplaceCatalogEntry(id);
  return {
    name: catalogEntry?.displayName || undefined,
    isLoading: isLoading,
  };
}
function usePluginContextProviders({
  pluginName: pluginName,
  pluginPath: pluginPath,
  pluginDisabled: pluginDisabled,
  activeTab: activeTab,
}) {
  var optionalCustomizationsStore = useOptionalCustomizationsStore(),
    streamRevision = useObservableState(optionalCustomizationsStore?.provider)?.streamRevision ?? 0,
    isPluginActive = !!pluginName && !pluginDisabled,
    {
      providers: providers,
      reprobeIfStale: reprobeIfStale,
      refresh: refresh,
    } = useContextProviders({
      enabled: isPluginActive,
      subscribeToPluginStream: false,
    }),
    ref = React.useRef({
      isPluginActive: isPluginActive,
      pluginPath: pluginPath,
      streamRevision: streamRevision,
    }),
    ref2 = React.useRef(activeTab);
  React.useEffect(() => {
    var prevState = ref.current;
    ref.current = {
      isPluginActive: isPluginActive,
      pluginPath: pluginPath,
      streamRevision: streamRevision,
    };
    if (
      isPluginActive &&
      (prevState.streamRevision !== streamRevision ||
        (prevState.isPluginActive && prevState.pluginPath !== pluginPath))
    ) {
      refresh();
    }
  }, [isPluginActive, pluginPath, refresh, streamRevision]);
  React.useEffect(() => {
    var prevTab = ref2.current;
    ref2.current = activeTab;
    if (activeTab === "context-providers" && prevTab !== "context-providers") {
      reprobeIfStale();
    }
  }, [activeTab, reprobeIfStale]);
  return React.useMemo(
    () =>
      isPluginActive && pluginName
        ? providers.filter((item) => item.pluginName === pluginName)
        : [],
    [providers, isPluginActive, pluginName]
  );
}
function getMcpSpecStatus({
  installed: installed,
  installing: installing,
  uninstalling: uninstalling,
  disabled: disabled,
}) {
  return uninstalling
    ? "stopping"
    : disabled
      ? "disabled"
      : installing
        ? "starting"
        : installed
          ? "starting"
          : "idle";
}
function usePluginMcpServersState({
  plugin: plugin,
  installed: installed,
  installing: installing,
  uninstalling: uninstalling,
  disabled: disabled,
  splitSetupRequired: splitSetupRequired,
}) {
  var { rows: rows, refresh: refresh } = useMcpServerRows({
      pluginName: plugin?.name ?? "",
    }),
    specStatus = getMcpSpecStatus({
      installed: installed,
      installing: installing,
      uninstalling: uninstalling,
      disabled: disabled,
    }),
    live = installed && !disabled && !installing && !uninstalling,
    nonPendingRows = React.useMemo(
      () => (live ? rows.filter((item) => item.status !== cortexPb.McpServerStatus.PENDING) : []),
      [rows, live]
    );
  installed = React.useMemo(
    () => (splitSetupRequired ? nonPendingRows.filter(needsMcpServerAuth) : []),
    [nonPendingRows, splitSetupRequired]
  );
  installing = React.useMemo(
    () => (splitSetupRequired ? excludeMcpServersNeedingAuth(nonPendingRows) : nonPendingRows),
    [nonPendingRows, splitSetupRequired]
  );
  uninstalling = React.useMemo(
    () => filterMissingMcpSpecs(plugin?.mcpServers, nonPendingRows),
    [plugin, nonPendingRows]
  );
  return {
    setupRequiredRows: installed,
    configuredRows: installing,
    unstartedSpecs: uninstalling,
    specStatus: specStatus,
    live: live,
    refresh: refresh,
  };
}
function usePluginMcpConfig({ plugin: plugin, active: active, restartServer: restartServer }) {
  var { jetboxWriteState: jetboxWriteState } = useAgentServiceContext(),
    [configuringServerName, setConfiguringServerName] = React.useState(undefined),
    variableSpecs = React.useMemo(
      () => (plugin && active && jetboxWriteState ? getPluginMcpVariableSpecs(plugin) : []),
      [plugin, active, jetboxWriteState]
    ),
    configurableServerNames = React.useMemo(
      () =>
        variableSpecs.length > 0
          ? new Set(variableSpecs.map((item) => item.serverName))
          : EMPTY_SERVER_NAME_SET,
      [variableSpecs]
    ),
    serversNeedingConfiguration = React.useMemo(() => {
      var unconfiguredSpecs = variableSpecs.filter(hasMissingMcpVariables);
      return unconfiguredSpecs.length > 0
        ? new Set(unconfiguredSpecs.map((item) => item.serverName))
        : EMPTY_SERVER_NAME_SET;
    }, [variableSpecs]),
    serverUnderConfiguration = variableSpecs.find(
      (item) => item.serverName === configuringServerName
    ),
    configure = React.useCallback((targetServerName) => {
      setConfiguringServerName(targetServerName);
    }, []),
    close = React.useCallback(() => {
      setConfiguringServerName(undefined);
    }, []),
    save = React.useCallback(
      async (values) => {
        if (!plugin || !serverUnderConfiguration || !jetboxWriteState)
          throw Error("This MCP server can no longer be configured.");
        let serverName = serverUnderConfiguration.serverName;
        await jetboxWriteState(createPluginMcpVarsRequest(getPluginId(plugin), serverName, values));
        restartServer(serverName);
      },
      [plugin, serverUnderConfiguration, jetboxWriteState, restartServer]
    );
  return {
    configurableServerNames: configurableServerNames,
    serversNeedingConfiguration: serversNeedingConfiguration,
    serverUnderConfiguration: serverUnderConfiguration,
    configure: configure,
    save: save,
    close: close,
  };
}
export function isNewCatalogEntry(catalogEntry) {
  var now = Date.now();
  return catalogEntry?.firstSeenTime
    ? now - timestampDate(catalogEntry.firstSeenTime).getTime() < 1728e5
    : false;
}
function buildCatalogEntryUrl(catalogEntry) {
  var marketplace = catalogEntry.marketplace || "google3",
    kind = isSkillCatalogEntry(catalogEntry) ? "skills" : "plugins";
  catalogEntry = stripMarketplaceItemPrefix(catalogEntry.id, marketplace);
  return `http://jetski/customizations/marketplaces/${marketplace}/${kind}/${catalogEntry}`;
}
function shouldShowPluginDetailTab(id, plugin3, length, length2, hasAccounts, length3) {
  switch (id) {
    case "overview":
      return true;
    case "accounts":
      return hasAccounts;
    case "skills":
      return (plugin3?.skills?.length ?? 0) > 0;
    case "mcp":
      return (plugin3?.mcpServers?.length ?? 0) > 0;
    case "agents":
      return (plugin3?.agents?.length ?? 0) > 0;
    case "hooks":
      return !!plugin3?.hooksJson;
    case "rules":
      return (plugin3?.rules?.length ?? 0) > 0;
    case "uiExtensions":
      return length > 0;
    case "sidecars":
      return length2 > 0;
    case "context-providers":
      return length3 > 0;
    default:
      return false;
  }
}
export function PluginDetailView({
  catalogId: catalogId,
  installDir: installDir,
  titleId: titleId,
  onUninstalled: onUninstalled,
  onInstalled: onInstalled,
  onDisconnected: onDisconnected,
  onPromptSelected: onPromptSelected,
  onClose: onClose,
  initialTab: initialTab,
  openOnSignIn = false,
  openOnConfigure = false,
  layout = "page",
  MarkdownRenderer: MarkdownRenderer,
}) {
  var featureManager = useFeatureManager(),
    pluginAuthEnabled = featureManager.get("pluginAuth") ?? false,
    MarketplaceDepotPathLink =
      useBuildBindings()?.internalModalsOnboarding?.MarketplaceDepotPathLink,
    defaultTab = initialTab ?? (openOnSignIn ? undefined : "overview"),
    [activeTab, setActiveTab] = React.useState(defaultTab),
    tabResetKey = `${installDir ?? ""}\0${catalogId ?? ""}\0${initialTab ?? ""}`,
    [prevTabResetKey, setPrevTabResetKey] = React.useState(tabResetKey);
  if (tabResetKey !== prevTabResetKey) {
    setPrevTabResetKey(tabResetKey);
    setActiveTab(defaultTab);
  }
  var [autoSignIn, setAutoSignIn] = React.useState(false),
    handleAutoSignInSettled = React.useCallback((hd) => {
      setAutoSignIn(false);
      if (hd) {
        setActiveTab("accounts");
      }
    }, []),
    [prevOpenOnSignIn, setPrevOpenOnSignIn] = React.useState(false);
  if (openOnSignIn !== prevOpenOnSignIn) {
    setPrevOpenOnSignIn(openOnSignIn);
    if (openOnSignIn) {
      setActiveTab(undefined);
      if (pluginAuthEnabled) {
        setAutoSignIn(true);
      }
    }
  }
  var [prevOpenOnConfigure, setPrevOpenOnConfigure] = React.useState(false);
  if (openOnConfigure !== prevOpenOnConfigure) {
    setPrevOpenOnConfigure(openOnConfigure);
    if (openOnConfigure) {
      setActiveTab("mcp");
    }
  }
  var [pendingAction, setPendingAction] = React.useState(undefined),
    {
      plugin: plugin,
      isLoading: isLoading,
      error: error,
      refetch: refetch,
    } = useInstalledPluginById(installDir || catalogId || ""),
    {
      processingIds: processingIds,
      installPlugin: installPlugin,
      uninstallPlugin: uninstallPlugin,
      togglePlugin: togglePlugin,
    } = useCustomizationsActions(),
    flow = usePluginInstallFlow({
      togglePlugin: togglePlugin,
      installPlugin: installPlugin,
      onInstallComplete: onInstalled,
    }),
    requestTogglePlugin = flow.requestTogglePlugin,
    requestInstallPlugin = flow.requestInstallPlugin,
    {
      catalogEntry: catalogEntry,
      pluginPreview: pluginPreview,
      skillPreview: skillPreview,
      isLoading: isLoading2,
      isPreviewLoading: isPreviewLoading,
      error: error2,
    } = useMarketplaceItemDetail(plugin?.installedFrom?.id || catalogId || ""),
    { plugin: plugin2, refetch: refetch2 } = useInstalledPluginBySource(catalogEntry),
    installedPlugin = plugin ?? plugin2,
    refetchPlugin = plugin ? refetch : refetch2,
    isDetailLoading = isLoading || isLoading2,
    error3 = error ?? error2,
    isInstalled = !!installedPlugin,
    plugin3 = installedPlugin ?? pluginPreview,
    jslogRef2 = useJslogRef2("PLUGIN_INSTALL_BUTTON", ["click"]),
    uninstallVeRef = useJslogRef2("PLUGIN_UNINSTALL_BUTTON", ["click"]),
    {
      logInstall: logInstall,
      logUninstall: logUninstall,
      logShare: logShare,
    } = useCustomizationsAnalytics(),
    { copy: copy } = useCopyToClipboard(),
    { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
    pluginSidecarStatuses = usePluginSidecarStatuses(installedPlugin?.path, plugin3?.sidecars),
    [uiExtensions, otherSidecars] = React.useMemo(
      () => [
        pluginSidecarStatuses.filter((item) => !!item.config?.hasWebUi),
        pluginSidecarStatuses.filter((item) => !item.config?.hasWebUi),
      ],
      [pluginSidecarStatuses]
    ),
    contextProviders = usePluginContextProviders({
      pluginName: installedPlugin?.name,
      pluginPath: installedPlugin?.path,
      pluginDisabled: installedPlugin?.disabled,
      activeTab: activeTab,
    }),
    [message, onError] = React.useState(null),
    [message2, setMessage2] = React.useState(null),
    [expandedServers, handleExpandedChange] = React.useState(new Set()),
    db = isInstalled ? getPluginId(installedPlugin) : getCatalogEntryId(catalogEntry),
    isProcessing = processingIds.has(db),
    isUnderReview = !!flow.pluginUnderReview;
  if (!(!isUnderReview || (pendingAction !== "install" && pendingAction !== "enable"))) {
    setPendingAction(undefined);
  }
  var isDisabled = !!installedPlugin?.disabled,
    enabling = pendingAction === "enable",
    installing = (pendingAction === "install" && !isUnderReview) || (!isInstalled && isProcessing),
    uninstalling =
      pendingAction === "uninstall" || (pendingAction === undefined && isInstalled && isProcessing),
    active = isInstalled && !isDisabled && !installedPlugin?.forceDisabled,
    customizationsConfig = featureManager.get("customizations"),
    hasRemoteCustomizations = isRemoteCustomizations(customizationsConfig),
    hasLocalAndRemoteSources = customizationsConfig?.pluginSources === "localAndRemote",
    supportsPluginToggle = customizationsConfig?.supportsPluginToggle ?? true,
    mcpPluginAuthEnabled =
      pluginAuthEnabled && (featureManager.get("mcpPluginAuth")?.enabled ?? false),
    {
      setupRequiredRows: setupRequiredRows,
      configuredRows: configuredRows,
      unstartedSpecs: unstartedSpecs,
      specStatus: specStatus,
      live: live,
      refresh: refresh,
    } = usePluginMcpServersState({
      plugin: plugin3,
      installed: isInstalled,
      installing: installing,
      uninstalling: uninstalling,
      disabled: isDisabled || !!installedPlugin?.forceDisabled,
      splitSetupRequired: !mcpPluginAuthEnabled,
    }),
    onRefresh = React.useCallback(
      async (hd, serverName) => {
        await Promise.all([refresh(hd, serverName), refetchPlugin()]);
      },
      [refresh, refetchPlugin]
    ),
    mcpServers = React.useMemo(
      () => ({
        specs: plugin3?.mcpServers ?? [],
        live: live,
        specStatus: specStatus,
      }),
      [plugin3, live, specStatus]
    ),
    {
      handleAuthorize: handleAuthorize,
      handleStartSignIn: handleStartSignIn,
      handleSubmitAuthCode: handleSubmitAuthCode,
      handleDisconnect: handleDisconnect,
    } = useMcpOAuthHandlers({
      onRefresh: onRefresh,
      onError: onError,
    }),
    recordError = useRecordError(),
    handleRestart = React.useCallback(
      (serverName) => {
        setMessage2(null);
        refetchPlugin();
        refresh(false, serverName).catch((error) => {
          recordError(uiErrorIds.MCP_SERVER_RESTART_FAILED, error);
          setMessage2(`Error restarting ${serverName}: ${formatErrorMessage(error)}`);
        });
      },
      [refresh, refetchPlugin, recordError]
    ),
    handleDismiss = React.useCallback(() => {
      setMessage2(null);
    }, []),
    pluginMcpConfig = usePluginMcpConfig({
      plugin: installedPlugin,
      active: active,
      restartServer: handleRestart,
    }),
    configurableServerNames = pluginMcpConfig.configurableServerNames,
    serversNeedingConfiguration = pluginMcpConfig.serversNeedingConfiguration,
    serverUnderConfiguration = pluginMcpConfig.serverUnderConfiguration,
    [mcpStates, mcpStates2] = React.useMemo(() => {
      if (serversNeedingConfiguration.size === 0) return [setupRequiredRows, configuredRows];
      var needsConfiguration = (item) =>
        serversNeedingConfiguration.has(item.spec?.serverName ?? "");
      return [
        setupRequiredRows.filter((item) => !needsConfiguration(item)),
        [...setupRequiredRows.filter(needsConfiguration), ...configuredRows],
      ];
    }, [setupRequiredRows, configuredRows, serversNeedingConfiguration]),
    isMutating = (pendingAction !== undefined && !isUnderReview) || isProcessing,
    minActiveDuration = useMinActiveDuration(isMutating),
    ref = React.useRef("");
  if (isMutating || pendingAction !== undefined)
    ref.current = uninstalling ? "Removing..." : enabling ? "Enabling..." : "Adding...";
  var [accountsStatus, handleStatusChange] = React.useState({
      visible: false,
      needsSignIn: false,
    }),
    setDefaultPluginAuthAccount =
      React.useContext(AgentServiceContext)?.setDefaultPluginAuthAccount,
    [accountSwitches, setAccountSwitches] = React.useState({}),
    [refreshCount, setRefreshCount] = React.useState(0),
    listPluginAuthProviders = React.useContext(AgentServiceContext)?.listPluginAuthProviders,
    dispatch = useDispatch(),
    refreshAuthProviders = React.useCallback(
      (plugin) => {
        if (listPluginAuthProviders) {
          refreshPluginAuthProviders(
            {
              listPluginAuthProviders: listPluginAuthProviders,
              plugin: plugin,
              recordError: recordError,
            },
            dispatch
          );
          dispatch(pluginConnectionsApi.util.invalidateTags(["RemotePlugins"]));
        }
      },
      [listPluginAuthProviders, recordError, dispatch]
    ),
    pluginId = plugin3 ? getPluginId(plugin3) : "";
  React.useEffect(() => {
    var providerAccounts = accountsStatus.providerAccounts;
    if (providerAccounts && pluginId) {
      setAccountSwitches((prev) => {
        var settledKeys = [];
        for (let [provider, accounts] of providerAccounts) {
          let key = `${pluginId}/${provider}`,
            pendingSwitch = prev[key];
          if (!pendingSwitch) continue;
          let accountId = accounts.find((item) => item.isDefault)?.accountId;
          if (
            pendingSwitch.accountId !== undefined
              ? accountId === pendingSwitch.accountId
              : accountId !== pendingSwitch.fromAccountId
          ) {
            settledKeys.push(key);
          }
        }
        if (settledKeys.length === 0) return prev;
        prev = {
          ...prev,
        };
        for (let settledKey of settledKeys) delete prev[settledKey];
        return prev;
      });
    }
  }, [accountsStatus.providerAccounts, pluginId]);
  var handleSelectAccount = React.useCallback(
      (plugin, provider, accountId, fromAccountId) => {
        if (setDefaultPluginAuthAccount) {
          var switchKey = `${plugin}/${provider}`;
          setAccountSwitches((prev) => ({
            ...prev,
            [switchKey]: {
              fromAccountId: fromAccountId,
              accountId: accountId,
            },
          }));
          setDefaultPluginAuthAccount({
            plugin: plugin,
            provider: provider,
            accountId: accountId,
          }).then(
            () => {
              setRefreshCount((count) => count + 1);
              refreshAuthProviders(plugin);
            },
            (err) => {
              setAccountSwitches((prev) =>
                prev[switchKey]?.accountId === accountId
                  ? {
                      ...prev,
                      [switchKey]: {
                        fromAccountId: fromAccountId,
                        error: formatErrorMessage(err),
                      },
                    }
                  : prev
              );
            }
          );
        }
      },
      [setDefaultPluginAuthAccount, refreshAuthProviders]
    ),
    serverNotes = React.useMemo(() => {
      var map = new Map();
      if (!pluginAuthEnabled) return map;
      var Xb = (
          <Button
            variant="link"
            size="custom"
            className="text-sm"
            onClick={() => {
              setActiveTab("accounts");
            }}
          >
            Accounts tab
          </Button>
        ),
        handleOpenAccounts = () => {
          setActiveTab("accounts");
        },
        renderAccountSelector = (pluginAuthProvider, isStarting) => {
          var accounts = accountsStatus.providerAccounts?.get(pluginAuthProvider);
          if (!accounts) return null;
          var switchState = accountSwitches[`${pluginId}/${pluginAuthProvider}`],
            accountId = accounts.find((item) => item.isDefault)?.accountId;
          return (
            <McpServerAccountSelector
              accounts={accounts}
              switchingTo={switchState?.accountId}
              busy={isStarting || switchState?.accountId !== undefined}
              error={switchState?.error}
              onOpenAccounts={handleOpenAccounts}
              onSelectAccount={
                setDefaultPluginAuthAccount && pluginId
                  ? (nextAccountId) => {
                      handleSelectAccount(pluginId, pluginAuthProvider, nextAccountId, accountId);
                    }
                  : undefined
              }
            />
          );
        };
      for (let row of [...setupRequiredRows, ...configuredRows]) {
        let spec = row.spec;
        if (spec)
          if (spec.pluginAuthProvider) {
            let selector = renderAccountSelector(spec.pluginAuthProvider, false);
            if (selector) {
              map.set(spec.serverName, selector);
            }
          } else if (mcpPluginAuthEnabled && row.hasAuthToken && isEnabledOAuthMcpServer(row))
            map.set(
              spec.serverName,
              <>
                {"To switch accounts, sign out in the "}
                {Xb}
                {" and sign in again."}
              </>
            );
      }
      if (specStatus === "starting")
        for (let unstartedSpec of unstartedSpecs) {
          if (!unstartedSpec.pluginAuthProvider) continue;
          if ((Xb = renderAccountSelector(unstartedSpec.pluginAuthProvider, true))) {
            map.set(unstartedSpec.serverName, Xb);
          }
        }
      return map;
    }, [
      pluginAuthEnabled,
      mcpPluginAuthEnabled,
      accountsStatus.providerAccounts,
      setupRequiredRows,
      configuredRows,
      unstartedSpecs,
      specStatus,
      pluginId,
      setDefaultPluginAuthAccount,
      accountSwitches,
      handleSelectAccount,
    ]);
  if (catalogEntry?.kind.case === "skill")
    return (
      <SkillDetailView
        skill={catalogEntry}
        skillPreview={skillPreview}
        error={error3}
        titleId={titleId}
        onUninstalled={onUninstalled}
        onInstalled={onInstalled}
        layout={layout}
        MarkdownRenderer={MarkdownRenderer}
      />
    );
  var visibleTabs = PLUGIN_DETAIL_TABS.filter((item) =>
      shouldShowPluginDetailTab(
        item.id,
        plugin3,
        uiExtensions.length,
        otherSidecars.length,
        pluginAuthEnabled && accountsStatus.visible,
        contextProviders.length
      )
    ),
    hasTab = (tabId) => visibleTabs.some((item) => item.id === tabId),
    fallbackTab = hasTab("accounts")
      ? "accounts"
      : mcpStates.length > 0 && hasTab("mcp")
        ? "mcp"
        : "overview",
    currentTab = activeTab === undefined ? fallbackTab : hasTab(activeTab) ? activeTab : "overview",
    renderTabContent = () => {
      if (!plugin3) return null;
      switch (currentTab) {
        case "overview":
          return (
            <PluginOverviewTab
              plugin={plugin3}
              uiExtensions={uiExtensions}
              otherSidecars={otherSidecars}
              contextProviders={contextProviders}
              isInstalled={isInstalled}
              onClose={onClose}
              MarkdownRenderer={MarkdownRenderer}
            />
          );
        case "skills":
          return (
            <div className="-mx-3">
              <PluginSkillList
                skills={plugin3.skills}
                showPaths={isInstalled}
                MarkdownRenderer={MarkdownRenderer}
              />
            </div>
          );
        case "mcp":
          return (
            <>
              {message && (
                <div className="mb-3">
                  <DismissibleErrorBanner
                    title="MCP Authentication Error:"
                    message={message}
                    onDismiss={() => {
                      onError(null);
                    }}
                  />
                </div>
              )}
              {message2 && (
                <div className="mb-3">
                  <DismissibleErrorBanner
                    title="MCP Restart Error:"
                    message={message2}
                    onDismiss={handleDismiss}
                  />
                </div>
              )}
              {mcpStates.length > 0 && (
                <div className="-mx-3 mb-5">
                  <div className="flex items-center gap-1.5 mb-1.5 px-3 font-semibold text-foreground">
                    Setup required<TagPill variant="muted">{mcpStates.length}</TagPill>
                  </div>
                  <p className="px-3 text-sm text-muted-foreground mb-2 leading-relaxed">
                    {mcpStates.length === 1
                      ? "This server needs you to sign in before the agent can use its tools."
                      : "These servers need you to sign in before the agent can use their tools."}
                  </p>
                  <McpServerList
                    mcpStates={mcpStates}
                    expandedServers={expandedServers}
                    onExpandedChange={handleExpandedChange}
                    onStartSignIn={handleStartSignIn}
                    onSubmitAuthCode={(serverName, authCode) => {
                      handleSubmitAuthCode(serverName, authCode);
                    }}
                    onRestart={handleRestart}
                    onConfigure={pluginMcpConfig.configure}
                    configurableServerNames={configurableServerNames}
                    serversNeedingConfiguration={serversNeedingConfiguration}
                    hidePluginBadge
                    serverNotes={serverNotes}
                  />
                </div>
              )}
              {(mcpStates2.length > 0 || unstartedSpecs.length > 0) && (
                <div className={mcpStates.length > 0 ? "border-t border-border pt-5" : undefined}>
                  <div className="-mx-3">
                    {mcpStates.length > 0 && (
                      <div className="mb-2 px-3 font-semibold text-foreground">
                        Configured servers
                      </div>
                    )}
                    <McpServerList
                      mcpStates={mcpStates2}
                      expandedServers={expandedServers}
                      onExpandedChange={handleExpandedChange}
                      onStartSignIn={mcpPluginAuthEnabled ? undefined : handleStartSignIn}
                      onSubmitAuthCode={
                        mcpPluginAuthEnabled
                          ? undefined
                          : (serverName, authCode) => {
                              handleSubmitAuthCode(serverName, authCode);
                            }
                      }
                      onRestart={handleRestart}
                      onConfigure={pluginMcpConfig.configure}
                      configurableServerNames={configurableServerNames}
                      serversNeedingConfiguration={serversNeedingConfiguration}
                      onDisconnect={
                        mcpPluginAuthEnabled
                          ? undefined
                          : (serverName) => {
                              handleDisconnect(serverName);
                            }
                      }
                      hidePluginBadge
                      serverNotes={serverNotes}
                    />
                    {unstartedSpecs.length > 0 && (
                      <div className={mcpStates2.length > 0 ? "mt-1" : undefined}>
                        <PluginMcpServerList
                          mcpServers={unstartedSpecs}
                          serverNotes={serverNotes}
                          statusLabel={MCP_SPEC_STATUS_LABELS[specStatus]}
                          statusBusy={specStatus === "starting" || specStatus === "stopping"}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          );
        case "agents":
          return (
            <div className="-mx-3">
              <PluginAgentList
                agents={plugin3.agents}
                showPaths={isInstalled}
                MarkdownRenderer={MarkdownRenderer}
              />
            </div>
          );
        case "hooks":
          return (
            <div className="-mx-3">
              <PluginHookList hooksJson={plugin3.hooksJson} />
            </div>
          );
        case "rules":
          return (
            <div className="-mx-3">
              <PluginRuleList
                rules={plugin3.rules}
                showPaths={isInstalled}
                MarkdownRenderer={MarkdownRenderer}
              />
            </div>
          );
        case "uiExtensions":
          return (
            <div className="-mx-3">
              <PluginSidecarList
                sidecars={uiExtensions}
                isInstalled={isInstalled}
                type="extension"
                pluginName={pluginName}
              />
            </div>
          );
        case "sidecars":
          return (
            <div className="-mx-3">
              <PluginSidecarList
                sidecars={otherSidecars}
                isInstalled={isInstalled}
                type="sidecar"
                pluginName={pluginName}
              />
            </div>
          );
        case "context-providers":
          return <PluginContextProviderList contextProviders={contextProviders} />;
        default:
          return null;
      }
    },
    hasNoData = !installedPlugin && !catalogEntry;
  if (isDetailLoading && hasNoData)
    return (
      <PluginDetailContainer layout={layout}>
        <LoadingPlaceholder noun="plugin" />
      </PluginDetailContainer>
    );
  if (error3 && hasNoData)
    return (
      <PluginDetailContainer layout={layout}>
        <div
          role="alert"
          className={joinClassNames(
            "mt-4 agy-callout p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl",
            layout === "modal" && "mr-16"
          )}
        >
          {error3}
        </div>
      </PluginDetailContainer>
    );
  if (hasNoData)
    return hasRemoteCustomizations && installDir && !catalogId && layout !== "modal" ? (
      <RemotePluginDetail pluginId={installDir} />
    ) : (
      <PluginDetailContainer layout={layout}>
        <CustomizationNotFound noun="plugin" id={installDir || catalogId} />
      </PluginDetailContainer>
    );
  var pluginName =
      installedPlugin?.displayName ||
      catalogEntry?.displayName ||
      installedPlugin?.name ||
      installDir ||
      catalogId ||
      "",
    description =
      installedPlugin?.description || catalogEntry?.description || "No description available.",
    logo = installedPlugin?.logo || catalogEntry?.logo,
    source = isInstalled ? fileUriToPath(installedPlugin?.path) : "",
    isBuiltin = isBuiltinPluginPath(installedPlugin?.path),
    canUninstall = isInstalled && !isBuiltin,
    canShare = isGoogleInternal && !!catalogEntry,
    handleInstall = async (options) => {
      try {
        return await requestInstallPlugin(db, {
          ...options,
          catalogEntry: catalogEntry,
          onReviewContents: onReviewContents,
          onInstallStart: () => {
            logInstall({
              id: getCatalogEntryId(catalogEntry),
              marketplace: catalogEntry?.marketplace ?? "",
              kind: "plugin",
              surface: "detail",
            });
            setPendingAction("install");
          },
        });
      } finally {
        undefined;
        setPendingAction(undefined);
      }
    },
    handleEnable = async (installedPlugin) => {
      setPendingAction("enable");
      try {
        return (
          (await requestTogglePlugin(installedPlugin, true, {
            awaitReview: true,
          })) !== false
        );
      } finally {
        undefined;
        setPendingAction(undefined);
      }
    },
    handleUninstall = () => {
      if (isInstalled) {
        logUninstall({
          id: getCatalogEntryId(catalogEntry),
          marketplace: catalogEntry?.marketplace ?? "",
          kind: "plugin",
          surface: "detail",
        });
        setPendingAction("uninstall");
        uninstallPlugin(db)
          .then((result) => {
            if (result) {
              onUninstalled?.();
            }
          })
          .finally(() => {
            setPendingAction(undefined);
          });
      } else {
        handleInstall({
          awaitReview: true,
        }).then((result) => {
          if (result && pluginAuthEnabled) {
            setAutoSignIn(true);
          }
        });
      }
    },
    renderAuthBanner = () => {
      if (!plugin3 || !active) return null;
      var accounts = plugin3.accounts,
        authorizeUri = plugin3.authorizeUri;
      return accounts?.length ? (
        <PluginAccountsCard
          accounts={accounts}
          authorizeUri={authorizeUri}
          onAuthorize={handleAuthorize}
          onDisconnect={(lc) => {
            handleDisconnect(plugin3.name, lc);
          }}
        />
      ) : plugin3.authRequired ? (
        plugin3.isAuthenticated ? (
          <StatusBanner
            tone="success"
            message="Account connected."
            action={{
              label: "Disconnect",
              onClick: () => {
                handleDisconnect(plugin3.name).then(() => {
                  onDisconnected?.();
                });
              },
            }}
          />
        ) : (
          <StatusBanner
            tone="warning"
            message="This plugin requires authentication before the agent can use its tools."
            action={
              plugin3.authorizeUri
                ? {
                    label: "Authenticate",
                    onClick: () => {
                      handleAuthorize(plugin3.authorizeUri);
                    },
                  }
                : undefined
            }
          />
        )
      ) : mcpStates.length > 0 && currentTab !== "mcp" ? (
        <StatusBanner
          tone="warning"
          message="This plugin requires authentication before the agent can use its tools."
          action={{
            label: "Set up authentication",
            onClick: () => {
              setActiveTab("mcp");
            },
          }}
        />
      ) : null;
    },
    showSignInBanner =
      pluginAuthEnabled && active && accountsStatus.needsSignIn && currentTab !== "accounts",
    pluginHealth = live
      ? getPluginHealth(
          plugin3,
          [...setupRequiredRows, ...configuredRows],
          accountsStatus.needsSignIn,
          serversNeedingConfiguration
        )
      : undefined,
    title = pluginHealth?.health === "error" ? getPluginHealthLabel(pluginHealth) : undefined,
    isShowingEnabling = minActiveDuration && ref.current === "Enabling...",
    busyActionLabel =
      minActiveDuration && ref.current === "Adding..."
        ? "Adding..."
        : isShowingEnabling
          ? "Enabling..."
          : undefined,
    canEnable =
      supportsPluginToggle &&
      installedPlugin !== undefined &&
      isDisabled &&
      !installedPlugin.forceDisabled,
    shareButton =
      canShare && layout !== "modal" ? (
        <PluginShareButton
          link={buildCatalogEntryUrl(catalogEntry)}
          onCopy={() => {
            logShare(getCatalogEntryId(catalogEntry), catalogEntry?.marketplace ?? "");
          }}
        />
      ) : null,
    actionButtons = (
      <>
        {(!isInstalled || busyActionLabel !== undefined || canEnable) && (
          <Button
            ref={isInstalled ? undefined : jslogRef2}
            variant={busyActionLabel ? "secondary" : "primary"}
            size="sm"
            disabled={
              isLoading ||
              busyActionLabel !== undefined ||
              (!isInstalled && !db) ||
              (isInstalled && isMutating)
            }
            className={busyActionLabel ? "disabled:opacity-100" : undefined}
            onClick={
              isInstalled
                ? canEnable
                  ? () => {
                      if (installedPlugin) {
                        handleEnable(installedPlugin);
                      }
                    }
                  : undefined
                : handleUninstall
            }
          >
            {isLoading ? "Loading..." : (busyActionLabel ?? (isInstalled ? "Enable" : "Add"))}
          </Button>
        )}
        {(canUninstall || isInstalled) && (
          <CustomizationActionsMenu
            name={pluginName}
            sources={
              isBuiltin
                ? [
                    {
                      category: cortexPb.DiscoveryCategory.BUILTIN,
                      source: source,
                    },
                  ]
                : undefined
            }
            pluginDisabled={isInstalled ? isDisabled : undefined}
            onToggle={
              supportsPluginToggle &&
              isInstalled &&
              installedPlugin &&
              !installedPlugin.forceDisabled
                ? (enabled) => {
                    if (enabled) {
                      handleEnable(installedPlugin);
                    } else {
                      requestTogglePlugin(installedPlugin, false);
                    }
                  }
                : undefined
            }
            copyablePath={source}
            onCopyPath={copy}
            canUninstall={canUninstall}
            onUninstall={handleUninstall}
            disabled={isLoading || isMutating || minActiveDuration}
            busyLabel={minActiveDuration && ref.current === "Removing..." ? ref.current : undefined}
            uninstallVeRef={uninstallVeRef}
            triggerSize="icon-lg"
          />
        )}
      </>
    ),
    depotPathCautions = getDepotPathCautions(getGoogle3DepotPath(catalogEntry)),
    showDisabledBadge = isDisabled && !isShowingEnabling,
    isNew = isNewCatalogEntry(catalogEntry),
    badges =
      isNew || showDisabledBadge || title || depotPathCautions.length > 0 ? (
        <>
          {isNew && <CustomizationNewBadge />}
          {showDisabledBadge && <TagPill variant="muted">Disabled</TagPill>}
          {title && (
            <TagPill variant="destructive" title={title}>
              MCP error
            </TagPill>
          )}
          {depotPathCautions.map((item) => (
            <TagPill key={item} variant="warning">
              {CAUTION_DISPLAY_LABELS[item]}
            </TagPill>
          ))}
        </>
      ) : undefined,
    actions = (
      <>
        {shareButton}
        {actionButtons}
      </>
    ),
    subtitle = (
      <div className="flex items-center gap-2 text-sm text-muted-foreground min-w-0 empty:hidden">
        {MarketplaceDepotPathLink &&
          React.createElement(MarketplaceDepotPathLink, {
            entry: catalogEntry,
          })}
        <UserCountBadge
          count={catalogEntry?.userCount}
          variant="full"
          leadingSeparator
          testId="plugin-detail-user-count"
        />
      </div>
    );
  return (
    <PluginDetailContainer layout={layout}>
      <CustomizationDetailHeader
        name={pluginName}
        titleId={titleId}
        logo={logo}
        badges={badges}
        subtitle={subtitle}
        actions={actions}
        description={description}
        layout={layout}
      />
      {error3 && (
        <div
          role="alert"
          className="mt-4 agy-callout p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl"
        >
          {error3}
        </div>
      )}
      <div className={joinClassNames(layout === "modal" ? "mt-6" : "mt-8", "flex flex-col gap-6")}>
        {hasLocalAndRemoteSources && (
          <PluginConnectionsSection
            name={pluginName}
            pluginDir={installedPlugin ? getPluginId(installedPlugin) : undefined}
            onCloudDisconnect={() => {
              setRefreshCount((count) => count + 1);
            }}
          />
        )}
        {isLoading || (isPreviewLoading && !plugin3) ? (
          <LoadingPlaceholder noun="plugin" />
        ) : plugin3 ? (
          <>
            {installedPlugin?.forceDisabled && (
              <div className="p-3 rounded-md border border-error/30 bg-error/10 text-error flex items-center gap-2">
                <SymbolIcon name="block" className="w-4 h-4 flex-shrink-0" />
                {installedPlugin.disabledReason || "This plugin was force disabled."}
              </div>
            )}
            {renderAuthBanner()}
            {showSignInBanner && (
              <StatusBanner
                tone="warning"
                message="Sign in required."
                action={{
                  label: "Go to Accounts",
                  onClick: () => {
                    setActiveTab("accounts");
                  },
                }}
              />
            )}
            {title && currentTab !== "mcp" && (
              <StatusBanner
                tone="error"
                message={`${title}.`}
                action={{
                  label: "View MCP servers",
                  onClick: () => {
                    setActiveTab("mcp");
                  },
                }}
              />
            )}
            {plugin3.suggestedPrompts && plugin3.suggestedPrompts.length > 0 && (
              <PluginSuggestedPromptList
                prompts={plugin3.suggestedPrompts}
                skills={plugin3.skills}
                logo={logo}
                pluginName={pluginName}
                isInstalled={isInstalled}
                isDisabled={
                  isDisabled ||
                  !!installedPlugin?.forceDisabled ||
                  isLoading ||
                  isMutating ||
                  minActiveDuration ||
                  isUnderReview
                }
                onPromptSelected={onPromptSelected}
                onInstall={
                  isLoading || isMutating || minActiveDuration || isUnderReview || !db
                    ? undefined
                    : () =>
                        handleInstall({
                          awaitReview: true,
                          notifyOnComplete: false,
                        })
                }
                onEnable={
                  !supportsPluginToggle ||
                  !installedPlugin ||
                  installedPlugin.forceDisabled ||
                  isLoading ||
                  isMutating ||
                  minActiveDuration ||
                  isUnderReview
                    ? undefined
                    : () => handleEnable(installedPlugin)
                }
              />
            )}
            <div
              role="tablist"
              aria-label="Plugin details"
              className="flex flex-wrap items-center gap-0.5"
            >
              {visibleTabs.map((item) => {
                var isSelected = currentTab === item.id,
                  hasError = item.id === "mcp" && !!title,
                  needsSetup =
                    (item.id === "mcp" &&
                      !hasError &&
                      (mcpStates.length > 0 || serversNeedingConfiguration.size > 0)) ||
                    (item.id === "accounts" && accountsStatus.needsSignIn) ||
                    (item.id === "context-providers" &&
                      contextProviders.some((item) => item.disabled));
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`plugin-detail-tab-${item.id}`}
                    aria-selected={isSelected}
                    aria-controls="plugin-detail-tabpanel"
                    aria-label={
                      needsSetup
                        ? `${item.label}, setup required`
                        : hasError
                          ? `${item.label}, error`
                          : undefined
                    }
                    onClick={() => {
                      setActiveTab(item.id);
                    }}
                    className={`agy-pill inline-flex items-center gap-1.5 cursor-pointer h-7 px-3 rounded-lg transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-primary select-none ${isSelected ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {item.label}
                    {item.id === "context-providers" && (
                      <span className="text-sm opacity-70">({contextProviders.length})</span>
                    )}
                    {needsSetup && (
                      <span
                        aria-hidden="true"
                        title="Setup required"
                        className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"
                      />
                    )}
                    {hasError && (
                      <span
                        aria-hidden="true"
                        title="MCP server error"
                        className="w-1.5 h-1.5 rounded-full bg-error shrink-0"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div
              id="plugin-detail-tabpanel"
              role="tabpanel"
              aria-labelledby={`plugin-detail-tab-${currentTab}`}
            >
              {renderTabContent()}
              {pluginAuthEnabled && plugin3 && (
                <div hidden={currentTab !== "accounts"}>
                  <PluginAccountsSection
                    pluginDir={getPluginId(plugin3)}
                    pluginEnabled={active}
                    shown={currentTab === "accounts"}
                    refreshCount={refreshCount}
                    pluginName={plugin3.name}
                    mcpServers={mcpServers}
                    autoSignIn={autoSignIn}
                    onAutoSignInSettled={handleAutoSignInSettled}
                    hasMcpServers={mcpPluginAuthEnabled && plugin3.mcpServers.length > 0}
                    onStatusChange={handleStatusChange}
                    onAuthChange={() => {
                      refreshAuthProviders(getPluginId(plugin3));
                    }}
                  />
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="rounded-lg border border-border/60 bg-muted/40 py-12 px-6 text-center">
            <p className="text-muted-foreground">
              Install this plugin to see the commands it adds, along with its skills, agents and MCP
              servers.
            </p>
          </div>
        )}
      </div>
      {!isLoading && (
        <PluginDetailFooter
          installedPlugin={installedPlugin}
          catalogEntry={catalogEntry}
          pluginPreview={pluginPreview}
          showThirdPartyDisclaimer={!isGoogleInternal}
        />
      )}
      <PluginReviewModals flow={flow} />
      {serverUnderConfiguration && (
        <McpConfigModal
          key={serverUnderConfiguration.serverName}
          isOpen
          title={`Configure ${serverUnderConfiguration.serverName}`}
          description="Enter the configuration values this MCP server needs. Saving restarts the server with them."
          variables={serverUnderConfiguration.variables}
          initialValues={serverUnderConfiguration.initialValues}
          confirmLabel="Save"
          disableUntilChanged
          onSave={pluginMcpConfig.save}
          onClose={pluginMcpConfig.close}
        />
      )}
    </PluginDetailContainer>
  );
}
export function PluginDetailModal({
  catalogId: catalogId,
  installDir: installDir,
  isOpen: isOpen,
  pageRoute: pageRoute,
  openOnSignIn: openOnSignIn,
  openOnConfigure: openOnConfigure,
  onClose: handleClose,
  onInstalled: onInstalled,
  onPromptSelected: onPromptSelected,
  finalFocus: finalFocus,
  MarkdownRenderer: MarkdownRenderer,
}) {
  var ariaLabelledBy = React.useId(),
    isSkillPage = !(!pageRoute?.to.includes("skill") && pageRoute?.params?.skillId === undefined);
  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      positioning="fixed"
      scrollToBottomOnOpen={false}
      className="max-w-3xl h-[80vh] p-0"
      innerContentClassName="p-0"
      finalFocus={finalFocus}
      headerRight={
        <div className="flex items-center gap-1 bg-card rounded-lg">
          {pageRoute && (
            <OpenPluginPageButton
              to={pageRoute.to}
              params={pageRoute.params}
              search={pageRoute.search}
              ariaLabel={isSkillPage ? "Open skill page" : "Open plugin page"}
              onClose={handleClose}
            />
          )}
          <ModalCloseButton onClick={handleClose} />
        </div>
      }
      ariaLabelledBy={ariaLabelledBy}
    >
      <PluginDetailView
        catalogId={catalogId}
        installDir={installDir}
        titleId={ariaLabelledBy}
        layout="modal"
        onClose={handleClose}
        onPromptSelected={onPromptSelected}
        onInstalled={onInstalled}
        openOnSignIn={openOnSignIn}
        openOnConfigure={openOnConfigure}
        MarkdownRenderer={MarkdownRenderer}
      />
    </Modal>
  );
}
export function MarkdownRenderer({
  markdown: markdown,
  className: className,
  baseDirUri: baseDirUri,
}) {
  return (
    <ConversationLocationProvider value={undefined}>
      <MarkdownRenderer2
        cascadeId={undefined}
        markdown={markdown}
        context="artifact"
        disableBrowserPreview
        className={className}
        parseFrontmatter
        baseDirUri={baseDirUri}
      />
    </ConversationLocationProvider>
  );
}
export function DetailModal({
  catalogId: catalogId,
  installDir: installDir,
  isOpen: isOpen,
  pageRoute: pageRoute,
  onClose: onClose,
  onInstalled: onInstalled,
  openOnSignIn: openOnSignIn,
  openOnConfigure: openOnConfigure,
}) {
  var insertPromptIntoEditor = useInsertPromptIntoEditor({}),
    { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
    ref = React.useRef(null),
    handlePromptSelected = React.useCallback(
      (q) => {
        insertPromptIntoEditor(q);
        ref.current = getLexicalEditor()?.getRootElement() ?? null;
        onClose();
      },
      [insertPromptIntoEditor, getLexicalEditor, onClose]
    );
  return (
    <PluginDetailModal
      catalogId={catalogId}
      installDir={installDir}
      isOpen={isOpen}
      pageRoute={pageRoute}
      openOnSignIn={openOnSignIn}
      openOnConfigure={openOnConfigure}
      onClose={onClose}
      onInstalled={onInstalled}
      onPromptSelected={handlePromptSelected}
      finalFocus={() => {
        var focusTarget = ref.current;
        ref.current = null;
        return focusTarget ?? true;
      }}
      MarkdownRenderer={MarkdownRenderer}
    />
  );
}
function ChatPluginSuggestionCard({
  catalogId: catalogId,
  cascadeId: cascadeId,
  stepIndex: stepIndex,
  isCloudChat: isCloudChat,
}) {
  var handleInstalled = React.useMemo(
    () =>
      cascadeId && stepIndex !== undefined
        ? {
            cascadeId: cascadeId,
            stepIndex: stepIndex,
          }
        : undefined,
    [cascadeId, stepIndex]
  );
  handleInstalled = usePluginCardAutoResume(handleInstalled);
  var selector = useSelector((state) => {
    var resolvedCascadeId = cascadeId ?? selectActiveOrChildCascadeId(state);
    return resolvedCascadeId ? !!getTrajectorySummary(state, resolvedCascadeId)?.cloud : false;
  });
  return (
    <PluginSuggestionCard
      catalogId={catalogId}
      isCloudChat={isCloudChat ?? selector}
      DetailModal={DetailModal}
      onInstalled={handleInstalled}
    />
  );
}
function isTempMediaStorageUri(item) {
  return parseUri2(item)
    .path.split("/")
    .slice(0, -1)
    .some((item) => TEMP_MEDIA_STORAGE_DIRS.has(item));
}
function findMatchingTempMediaTabs(tabs, content) {
  if (!isUserUploadedArtifactUri(content)) return [];
  var fileName = parseUri2(content).path.split("/").at(-1) ?? "";
  return tabs.filter((item) => {
    a: {
      item = item.content;
      switch (item.type) {
        case "fileView":
          item = item.fileView.fileUri;
          break a;
        case "artifactView":
          item = item.artifactView.artifact.sourceUri;
          break a;
      }
      item = undefined;
    }
    return (
      item !== undefined &&
      isTempMediaStorageUri(item) &&
      (parseUri2(item).path.split("/").at(-1) ?? "") === fileName
    );
  });
}
function getNonArtifactDiffUris(a) {
  var fileDiffs = a.fileDiffs;
  return Object.keys(fileDiffs)
    .filter((item) => fileDiffs[item] && !fileDiffs[item].isArtifactFile)
    .sort();
}
function getNonArtifactFileDiffs(turnDiffResult) {
  var fileDiffs = turnDiffResult.fileDiffs;
  return getNonArtifactDiffUris(turnDiffResult).map((uri) => ({
    uri: uri,
    originalContents: fileDiffs[uri]?.originalContents ?? "",
    modifiedContents: fileDiffs[uri]?.modifiedContents ?? "",
  }));
}
function stripMentionTriggerPrefix(provider, text) {
  return text.startsWith(`${provider.trigger}:`) ? text.slice(`${provider.trigger}:`.length) : text;
}
function createDynamicContextScopeItem(params) {
  return create(codeiumCommonPb.ContextScopeItemSchema, {
    scopeItem: {
      case: "dynamicContext",
      value: create(codeiumCommonPb.DynamicContextScopeItemSchema, {
        providerLabel: params.providerLabel,
        itemValue: params.value,
        itemLabel: params.label,
        uri: params.uri,
        iconUri: params.iconUri,
        description: params.description,
      }),
    },
  });
}
function buildDynamicContextOptions(provider, items) {
  return items.map((item) => {
    var iconUri = item.iconUri || provider.categoryIconUri,
      icon = item.onAction ? (
        <></>
      ) : item.disabled ? (
        <SymbolIcon name="warning" size={14} />
      ) : (
        renderIconFromUri({
          iconUri: iconUri,
          size: 14,
        })
      ),
      preview =
        item.disabled || item.onAction || (!item.uri && !item.description)
          ? undefined
          : {
              icon: icon,
              title: item.label || item.value,
              subtitle: item.description,
              uri: item.uri,
            };
    iconUri = new ContextScopeOption(
      createDynamicContextScopeItem({
        providerLabel: provider.trigger,
        value: item.value,
        label: item.label,
        uri: item.uri,
        iconUri: iconUri,
        description: item.description,
      }),
      [],
      item.description,
      item.label || item.value,
      icon,
      undefined,
      preview
    );
    if (item.disabled) {
      iconUri.disabled = true;
    }
    if (item.onAction) {
      iconUri.action = item.onAction;
    }
    return iconUri;
  });
}
function buildDynamicContextPage(provider, page) {
  var loadMore = page.loadMore;
  return {
    options: buildDynamicContextOptions(provider, page.items),
    loadMore: loadMore
      ? async () => {
          try {
            return buildDynamicContextPage(provider, await loadMore());
          } catch (error) {
            undefined;
            provider.onError?.(error);
            return {
              options: [],
            };
          }
        }
      : undefined,
  };
}
function buildDisabledContextOption(provider) {
  provider.onDisabledAccess?.();
  if (provider.disabledAction)
    return buildDynamicContextOptions(provider, [provider.disabledAction])[0];
  var description = provider.description || `@${provider.trigger} is currently unavailable`;
  provider = new ContextScopeOption(
    createDynamicContextScopeItem({
      providerLabel: provider.trigger,
      value: "__disabled__",
      label: description,
      iconUri: provider.categoryIconUri,
      description: provider.description,
    }),
    [],
    undefined,
    description,
    <SymbolIcon name="warning" size={14} />
  );
  provider.disabled = true;
  return provider;
}
function resolvePluginAuthViewState(authProviders, contextProvider) {
  if (contextProvider.pluginAuthProvider) {
    var searchingAs = authProviders.find(
      (item) =>
        item.plugin === contextProvider.pluginDir &&
        item.provider === contextProvider.pluginAuthProvider
    );
    if (searchingAs && searchingAs.type === "oauth2") {
      if (searchingAs.accounts.length === 0)
        return {
          kind: "signIn",
          plugin: searchingAs.plugin,
          provider: searchingAs.provider,
          accountId: "",
        };
      var defaultAccount =
        searchingAs.accounts.find((account) => account.isDefault) ?? searchingAs.accounts[0];
      authProviders = {
        kind: defaultAccount.needsAuth ? "reconnect" : "signedIn",
        plugin: searchingAs.plugin,
        provider: searchingAs.provider,
        accountId: defaultAccount.accountId,
      };
      return (searchingAs =
        !defaultAccount.needsAuth && searchingAs.accounts.length >= 2
          ? defaultAccount.identity || defaultAccount.alias || undefined
          : undefined)
        ? {
            ...authProviders,
            searchingAs: searchingAs,
          }
        : authProviders;
    }
  }
}
function usePluginAuthSignIn(authProviders) {
  var authViewFor = useFeatureManager(),
    { startPluginAuthSignIn: startPluginAuthSignIn } = useAgentServiceContext(),
    recordError = useRecordError(),
    { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
    pluginAuthEnabled = !!authViewFor.get("pluginAuth"),
    canSignIn = pluginAuthEnabled && getOAuthFlowMode(authViewFor.runtimeEnvironment) === 1;
  authViewFor = React.useCallback(
    (contextProvider, providers) => {
      if (pluginAuthEnabled)
        return resolvePluginAuthViewState(providers ?? authProviders, contextProvider);
    },
    [authProviders, pluginAuthEnabled]
  );
  var startSignIn = React.useCallback(
    (viewState) => {
      if (canSignIn && startPluginAuthSignIn) {
        startPluginAuthSignIn({
          plugin: viewState.plugin,
          provider: viewState.provider,
          accountId: viewState.accountId,
          mode: 1,
        }).then(
          (result) => {
            openUrlInSystemBrowser(result.authUrl);
          },
          (error) => {
            recordError(
              uiErrorIds.FETCH_ASYNC_DATA_FAILED,
              error instanceof Error ? error : Error(String(error))
            );
          }
        );
      }
    },
    [canSignIn, recordError, startPluginAuthSignIn, openUrlInSystemBrowser]
  );
  return {
    canSignIn: canSignIn,
    authViewFor: authViewFor,
    startSignIn: startSignIn,
  };
}
function createMentionProvider(a, mentionProviderDeps) {
  return MENTION_PROVIDER_REGISTRY[a]?.create(mentionProviderDeps) ?? null;
}
function selectFromResult({ error: error }) {
  return {
    error: error,
  };
}
function mapContextSearchItems(items, iconUri) {
  return (items ?? []).map((item) => ({
    value: item.uri || item.label,
    label: item.label,
    description: item.description || undefined,
    iconUri: item.iconUri || iconUri || undefined,
    uri: item.uri || undefined,
  }));
}
function formatContextSearchError(item, error) {
  return {
    reason:
      error.reason ||
      error.userHelp ||
      item.description ||
      (error.failureKind === 1 ? "Authentication required" : `Unable to search @${item.trigger}`),
    userHelp: error.userHelp || undefined,
  };
}
function createSearchErrorItem(error) {
  return {
    value: "",
    label: error.userHelp ?? error.reason,
    description: error.userHelp && error.userHelp !== error.reason ? error.reason : undefined,
    disabled: true,
  };
}
function createContextActionItem(label, onAction) {
  return {
    value: "",
    label: label,
    onAction: onAction,
  };
}
function formatContextAuthLabel(viewState, item) {
  item = item.pluginDisplayName || item.label || item.trigger || viewState.plugin;
  return viewState.kind === "signIn" ? `Sign in to ${item}` : `Reconnect ${item}`;
}
function awaitWithAbortSignal(promise, signal) {
  return signal.aborted
    ? Promise.resolve({
        aborted: true,
      })
    : new Promise((resolve, reject) => {
        var onAbort = () => {
          resolve({
            aborted: true,
          });
        };
        signal.addEventListener("abort", onAbort, {
          once: true,
        });
        promise.then(
          (value) => {
            signal.removeEventListener("abort", onAbort);
            if (signal.aborted) {
              resolve({
                aborted: true,
              });
            } else {
              resolve({
                aborted: false,
                value: value,
              });
            }
          },
          (error) => {
            signal.removeEventListener("abort", onAbort);
            if (signal.aborted) {
              resolve({
                aborted: true,
              });
            } else {
              reject(error instanceof Error ? error : Error(String(error)));
            }
          }
        );
      });
}
function useStepRendererConfigResolver() {
  var renderConfig = useRenderConfig();
  return React.useCallback((b) => resolveStepRendererConfig(renderConfig, b), [renderConfig]);
}
function selectConversationFileDiffs(state, args) {
  return api7.endpoints.getConversationFileDiffs.select(args)(state);
}
function selectTrajectoryFileDiffContent(state, item, getTrajectoryFileDiffs) {
  state = selectConversationFileDiffs(state, {
    ...item,
    fetch: getTrajectoryFileDiffs,
  });
  if (state.data) {
    if ((getTrajectoryFileDiffs = state.data.diffs.find((diff) => diff.uri === item.uri)))
      return {
        content:
          item.side === "original"
            ? getTrajectoryFileDiffs.originalContent
            : getTrajectoryFileDiffs.modifiedContent,
      };
    if (
      state.data.unavailableUris.includes(item.uri) ||
      (state.isSuccess && state.originalArgs?.fetchVersion === item.fetchVersion)
    )
      return {
        error: "Diff contents are no longer available.",
      };
  }
  return state.isError
    ? {
        error: "Failed to load diff contents.",
      }
    : {};
}
function useTrajectoryFileDiffLookup(trajectoryKeys, trajectoryKeys2 = trajectoryKeys) {
  var { getTrajectoryFileDiffs: getTrajectoryFileDiffs } = useAgentServiceContext(),
    dispatch = useDispatch(),
    jsonStableMemo = useJsonStableMemo(trajectoryKeys),
    jsonStableMemo2 = useJsonStableMemo(trajectoryKeys2),
    requestArgs = React.useMemo(() => {
      if (getTrajectoryFileDiffs) {
        var deduped = new Map();
        for (let { conversationId: conversationId, fetchVersion: fetchVersion } of jsonStableMemo2)
          deduped.set(`${conversationId}\0${fetchVersion}`, {
            conversationId: conversationId,
            fetchVersion: fetchVersion,
            fetch: getTrajectoryFileDiffs,
          });
        deduped = [...deduped.values()];
      } else deduped = [];
      return deduped;
    }, [jsonStableMemo2, getTrajectoryFileDiffs]);
  trajectoryKeys = useSelector((state) =>
    state?.[api7.reducerPath]
      ? requestArgs
          .filter((item) => {
            var result = selectConversationFileDiffs(state, item);
            return (
              (result.isSuccess || result.isError) &&
              result.originalArgs?.fetchVersion !== item.fetchVersion
            );
          })
          .map((item) => `${item.conversationId}\0${item.fetchVersion}`)
          .join("\n")
      : ""
  );
  React.useEffect(() => {
    var subscriptions = requestArgs.map((item) =>
      dispatch(api7.endpoints.getConversationFileDiffs.initiate(item))
    );
    return () => {
      for (let subscription of subscriptions) subscription.unsubscribe();
    };
  }, [dispatch, requestArgs, trajectoryKeys]);
  var selector = useSelector(
    (state) =>
      getTrajectoryFileDiffs && jsonStableMemo.length !== 0 && state?.[api7.reducerPath]
        ? jsonStableMemo.map((item) =>
            selectTrajectoryFileDiffContent(state, item, getTrajectoryFileDiffs)
          )
        : EMPTY_TRAJECTORY_DIFFS,
    (prev, next) => equalityFn(prev, next)
  );
  return React.useCallback(
    (key) => {
      var index = jsonStableMemo.findIndex(
        (item) =>
          item.conversationId === key.conversationId &&
          item.fetchVersion === key.fetchVersion &&
          item.uri === key.uri &&
          item.side === key.side
      );
      return index === -1 ? {} : (selector[index] ?? {});
    },
    [jsonStableMemo, selector]
  );
}
function buildTurnFileDiffArgs(turnKey, getTurnDiff) {
  return {
    conversationId: turnKey.conversationId,
    turnStartIndex: turnKey.turnStartIndex,
    turnEndIndexExclusive: turnKey.turnEndIndexExclusive,
    uri: turnKey.uri,
    fetch: getTurnDiff,
  };
}
function useTurnFileDiffLookup(turnKeys, turnKeys2 = turnKeys) {
  var { getTurnDiff: getTurnDiff } = useAgentServiceContext(),
    dispatch = useDispatch(),
    jsonStableMemo = useJsonStableMemo(turnKeys),
    jsonStableMemo2 = useJsonStableMemo(turnKeys2),
    selector = useSelector((state) => !!state?.[api8.reducerPath]),
    requestArgs = React.useMemo(() => {
      if (selector) {
        var deduped = new Map();
        for (let turnKey of jsonStableMemo2) {
          let turnFileDiffArgs = buildTurnFileDiffArgs(turnKey, getTurnDiff);
          deduped.set(serializeTurnFileDiffArgs(turnFileDiffArgs), turnFileDiffArgs);
        }
        deduped = [...deduped.values()];
      } else deduped = [];
      return deduped;
    }, [selector, jsonStableMemo2, getTurnDiff]);
  React.useEffect(() => {
    var subscriptions = requestArgs.map((item) =>
      dispatch(api8.endpoints.getTurnFileDiff.initiate(item))
    );
    return () => {
      for (let subscription of subscriptions) subscription.unsubscribe();
    };
  }, [dispatch, requestArgs]);
  var selector2 = useSelector(
    (state) =>
      jsonStableMemo.length !== 0 && state?.[api8.reducerPath]
        ? jsonStableMemo.map((item) => {
            var result = api8.endpoints.getTurnFileDiff.select(
              buildTurnFileDiffArgs(item, getTurnDiff)
            )(state);
            return result.isSuccess
              ? result.data
                ? {
                    content:
                      item.side === "original"
                        ? result.data.originalContents
                        : result.data.modifiedContents,
                  }
                : {
                    error: "Diff contents are no longer available.",
                  }
              : result.isError
                ? {
                    error: "Failed to load diff contents.",
                  }
                : {};
          })
        : EMPTY_TURN_DIFFS,
    (prev, next) => equalityFn(prev, next)
  );
  return React.useCallback(
    (turnKey) => {
      var index = jsonStableMemo.findIndex((item) => equalityFn(item, turnKey));
      return index === -1 ? {} : (selector2[index] ?? {});
    },
    [jsonStableMemo, selector2]
  );
}
function resolveNonTextDiffInfo(modifiedImageSrc, diffContents) {
  if (diffContents) {
    if (isImageFileUri(modifiedImageSrc)) {
      if (diffContents.loading) return;
      let originalImageSrc = resolveDiffImageSrc(modifiedImageSrc, {
        contents: diffContents.originalContents,
        url: diffContents.originalBinary?.url,
      });
      modifiedImageSrc = resolveDiffImageSrc(modifiedImageSrc, {
        contents: diffContents.modifiedContents,
        url: diffContents.modifiedBinary?.url,
      });
      return originalImageSrc || modifiedImageSrc
        ? {
            originalImageSrc: originalImageSrc,
            modifiedImageSrc: modifiedImageSrc,
          }
        : {
            message: diffContents.error ?? "Image preview not available",
          };
    }
    if (diffContents.error)
      return {
        message: diffContents.error,
      };
    if (diffContents.originalBinary || diffContents.modifiedBinary)
      return {
        message: "Binary file not shown",
      };
  }
}
function collectDiffSourceKeys(entries) {
  var vcsKeys = [],
    set = new Set(),
    trajectoryKeys = [],
    turnKeys = [];
  for (let entry of entries)
    if ((entries = entry.spec))
      for (let source of [entries.original, entries.modified])
        switch (source?.type) {
          case "vcs":
            vcsKeys.push(source.key);
            break;
          case "live":
            set.add(source.uri);
            break;
          case "trajectory":
            trajectoryKeys.push(source.key);
            break;
          case "turn":
            turnKeys.push(source.key);
        }
  return {
    vcsKeys: vcsKeys,
    liveUris: Array.from(set),
    trajectoryKeys: trajectoryKeys,
    turnKeys: turnKeys,
  };
}
function useResolvedDiffContents(diffEntries, fetchKeys) {
  var sourceKeys = React.useMemo(() => collectDiffSourceKeys(diffEntries), [diffEntries]),
    fetchSourceKeys = React.useMemo(
      () => collectDiffSourceKeys(diffEntries.filter((item) => fetchKeys.has(item.key))),
      [diffEntries, fetchKeys]
    ),
    vcsFileContentLookup = useVcsFileContentLookup(sourceKeys.vcsKeys, fetchSourceKeys.vcsKeys),
    live = useLiveFileContentLookup(sourceKeys.liveUris, fetchSourceKeys.liveUris),
    trajectory = useTrajectoryFileDiffLookup(
      sourceKeys.trajectoryKeys,
      fetchSourceKeys.trajectoryKeys
    ),
    turn = useTurnFileDiffLookup(sourceKeys.turnKeys, fetchSourceKeys.turnKeys);
  return React.useMemo(() => {
    var lookups = {
        vcs: vcsFileContentLookup,
        live: live,
        trajectory: trajectory,
        turn: turn,
      },
      map = new Map();
    for (let entry of diffEntries)
      if (entry.spec) {
        var resultMap = map,
          set = resultMap.set,
          key = entry.key;
        let error = undefined,
          modifiedBinary = undefined,
          originalBinary = undefined;
        var spec = entry.spec;
        let originalContents = entry.originalContents,
          modifiedContents = entry.modifiedContents,
          loading = false;
        if (originalContents === undefined && spec.original) {
          let diffContentSide = resolveDiffContentSide(spec.original, lookups);
          originalContents = diffContentSide.content;
          originalBinary = diffContentSide.binary;
          if (diffContentSide.error) {
            error = diffContentSide.error;
          }
          if (!(
            diffContentSide.content !== undefined ||
            diffContentSide.binary ||
            diffContentSide.error
          )) {
            loading = true;
          }
        }
        if (modifiedContents === undefined && spec.modified) {
          spec = resolveDiffContentSide(spec.modified, lookups);
          modifiedContents = spec.content;
          modifiedBinary = spec.binary;
          if (spec.error && !error) {
            error = spec.error;
          }
          if (!(spec.content !== undefined || spec.binary || spec.error || error)) {
            loading = true;
          }
        }
        set.call(resultMap, key, {
          originalContents: originalContents,
          modifiedContents: modifiedContents,
          originalBinary: originalBinary,
          modifiedBinary: modifiedBinary,
          loading: loading,
          error: error,
        });
      } else
        map.set(entry.key, {
          originalContents: entry.originalContents,
          modifiedContents: entry.modifiedContents,
          loading: false,
        });
    return map;
  }, [diffEntries, vcsFileContentLookup, live, trajectory, turn]);
}
function resolveDiffContentSide(sideSpec, content) {
  switch (sideSpec.type) {
    case "inline":
      return {
        content: sideSpec.contents,
      };
    case "empty":
      return {
        content: "",
      };
    case "vcs":
      sideSpec = content.vcs(sideSpec.key);
      return sideSpec.mediaUrl
        ? {
            binary: {
              url: sideSpec.mediaUrl,
            },
          }
        : {
            content: sideSpec.content,
            error: sideSpec.error,
          };
    case "trajectory":
      sideSpec = content.trajectory(sideSpec.key);
      return {
        content: sideSpec.content,
        error: sideSpec.error,
      };
    case "turn":
      sideSpec = content.turn(sideSpec.key);
      return {
        content: sideSpec.content,
        error: sideSpec.error,
      };
    case "live":
      sideSpec = content.live[sideSpec.uri];
      return sideSpec
        ? sideSpec.type === "exists"
          ? ((content = extractTextFileContents(sideSpec)),
            content !== null
              ? {
                  content: content,
                }
              : {
                  binary: {
                    url: getBinaryFileBlobUrl(sideSpec) ?? undefined,
                  },
                })
          : sideSpec.type === "deleted"
            ? {
                content: "",
              }
            : sideSpec.type === "error"
              ? {
                  error: sideSpec.error,
                }
              : {
                  error: "Directory not shown",
                }
        : {};
  }
}
function extractDiffSelectionInfo(element) {
  var endLine = ((root) =>
    root instanceof DocumentFragment
      ? Array.from(root.querySelectorAll("[data-line-start]"))
      : root.hasAttribute("data-line-start")
        ? [root]
        : Array.from(root.querySelectorAll("[data-line-start]")))(element);
  if (endLine.length === 0)
    return {
      originalSelection: undefined,
      modifiedSelection: undefined,
    };
  var originalLines = [];
  element = [];
  for (var originalSelection of endLine) {
    endLine = originalSelection.getAttribute("data-current-original-line");
    var endLine2 = originalSelection.getAttribute("data-current-modified-line");
    let text = extractSelectableText(originalSelection);
    if (endLine) {
      originalLines.push({
        line: parseInt(endLine, 10),
        text: text,
      });
    }
    if (endLine2) {
      element.push({
        line: parseInt(endLine2, 10),
        text: text,
      });
    }
  }
  endLine = originalSelection = undefined;
  if (originalLines.length > 0) {
    originalSelection = Math.min(...originalLines.map((item) => item.line));
    endLine2 = Math.max(...originalLines.map((item) => item.line));
    originalSelection = create(codeiumCommonPb.TextSelectionSchema, {
      startLine: originalSelection - 1,
      endLine: endLine2,
      content: originalLines.map((item) => item.text).join("\n"),
    });
  }
  if (element.length > 0) {
    originalLines = Math.min(...element.map((item) => item.line));
    endLine = Math.max(...element.map((item) => item.line));
    endLine = create(codeiumCommonPb.TextSelectionSchema, {
      startLine: originalLines - 1,
      endLine: endLine,
      content: element.map((item) => item.text).join("\n"),
    });
  }
  return {
    originalSelection: originalSelection,
    modifiedSelection: endLine,
  };
}
function useIgnoreWhitespaceDiff() {
  return usePersistentState(
    "reviewChangesIgnoreWhitespace",
    (value) => String(value),
    (stored) => stored === "true",
    false
  );
}
function getTableDelimiterForExtension(extension) {
  return extension === ".csv" ? "," : extension === ".tsv" ? "\t" : null;
}
function getTablePreviewError(rawText, delimiter) {
  if (rawText.length > 524288) return "File exceeds 512 KB table preview limit.";
  if (
    tableValidationCache !== null &&
    tableValidationCache.rawText === rawText &&
    tableValidationCache.delimiter === delimiter
  )
    return tableValidationCache.reason;
  var cacheResult = (reason) => {
      tableValidationCache = {
        rawText: rawText,
        delimiter: delimiter,
        reason: reason,
      };
      return reason;
    },
    delimiterCode = delimiter.charCodeAt(0),
    byteLength = rawText.charCodeAt(0) === 65279,
    g = byteLength ? 1 : 0;
  byteLength = byteLength ? 3 : 0;
  for (var inQuotes = false, inField = false, columnCount = 1; g < rawText.length; g++) {
    let charCode = rawText.charCodeAt(g);
    if (charCode <= 127) byteLength += 1;
    else if (charCode <= 2047) byteLength += 2;
    else if (charCode >= 55296 && charCode <= 56319) {
      let nextCharCode = rawText.charCodeAt(g + 1);
      if (nextCharCode >= 56320 && nextCharCode <= 57343) {
        byteLength += 4;
        g++;
      } else {
        byteLength += 3;
      }
    } else byteLength += 3;
    if (byteLength > 524288) return cacheResult("File exceeds 512 KB table preview limit.");
    if (inQuotes) {
      if (charCode === 34)
        if (rawText.charCodeAt(g + 1) === 34) {
          byteLength += 1;
          if (byteLength > 524288) return cacheResult("File exceeds 512 KB table preview limit.");
          g++;
        } else inQuotes = false;
    } else if (charCode !== 34 || inField) {
      if (charCode === delimiterCode) {
        columnCount++;
        if (columnCount > 100) return cacheResult("Table exceeds 100 columns.");
        inField = false;
      } else if (charCode === 13 || charCode === 10) {
        if (charCode === 13 && rawText.charCodeAt(g + 1) === 10) {
          byteLength += 1;
          if (byteLength > 524288) return cacheResult("File exceeds 512 KB table preview limit.");
          g++;
        }
        columnCount = 1;
        inField = false;
      } else inField = true;
    } else inField = inQuotes = true;
  }
  return cacheResult(null);
}
function parseDelimitedTable(fileContents, length = ",") {
  var headers = fileContents.startsWith("\ufeff") ? fileContents.slice(1) : fileContents;
  if (headers.length === 0)
    return {
      headers: [],
      rows: [],
      columnCount: 0,
    };
  fileContents = [];
  var rows = [],
    rowIndex = "",
    cells = false,
    inField = false;
  for (let l = 0; l < headers.length; l++) {
    let ch = headers[l];
    if (cells) {
      if (ch === '"') {
        if (headers[l + 1] === '"') {
          rowIndex += '"';
          l++;
        } else cells = false;
      } else rowIndex += ch;
    } else if (ch !== '"' || inField || rowIndex.length !== 0) {
      if (ch === length) {
        rows.push(rowIndex);
        rowIndex = "";
        inField = false;
      } else if (ch === "\r" || ch === "\n") {
        if (ch === "\r" && headers[l + 1] === "\n") l++;
        if (inField || rowIndex.length || rows.length) {
          rows.push(rowIndex);
          fileContents.push(rows);
          rows = [];
          rowIndex = "";
          inField = false;
        }
      } else {
        rowIndex += ch;
        inField = true;
      }
    } else inField = cells = true;
  }
  if (cells || inField || rowIndex.length > 0 || rows.length > 0) {
    rows.push(rowIndex);
    fileContents.push(rows);
  }
  if (fileContents.length === 0)
    return {
      headers: [],
      rows: [],
      columnCount: 0,
    };
  length = fileContents.reduce((acc, item) => (item.length > acc ? item.length : acc), 0);
  var headerRow = fileContents[0];
  headers = Array.from(
    {
      length: length,
    },
    (_unused, colIndex) => {
      var header = headerRow[colIndex] ?? "";
      return header.length > 0 ? header : `Column ${colIndex + 1}`;
    }
  );
  rows = [];
  for (rowIndex = 1; rowIndex < fileContents.length; rowIndex++) {
    let row = fileContents[rowIndex];
    cells =
      row.length === length
        ? row
        : Array.from(
            {
              length: length,
            },
            (_unused, colIndex) => row[colIndex] ?? ""
          );
    rows.push({
      rowIndex: rowIndex,
      cells: cells,
    });
  }
  return {
    headers: headers,
    rows: rows,
    columnCount: length,
  };
}
function joinNotebookText(text) {
  return Array.isArray(text)
    ? text.map((item) => (typeof item === "string" ? item : "")).join("")
    : typeof text === "string"
      ? text
      : "";
}
function parseNotebookCellOutput(output) {
  if (!output || typeof output !== "object") return null;
  switch (output.output_type) {
    case "stream":
      return {
        type: "text",
        text: joinNotebookText(output.text),
        error: output.name === "stderr",
      };
    case "error":
      return {
        type: "text",
        text:
          joinNotebookText(output.traceback).replace(/\u001b\[[0-9;]*m/g, "") ||
          [output.ename, output.evalue].filter(Boolean).join(": "),
        error: true,
      };
    case "execute_result":
    case "display_data":
      a: if ((output = output.data)) {
        for (mimeType of NOTEBOOK_IMAGE_MIME_TYPES)
          if (output[mimeType] != null) {
            let base64Data = joinNotebookText(output[mimeType]).replace(/\s/g, "");
            if (base64Data) {
              var mimeType = {
                type: "image",
                mimeType: mimeType,
                base64Data: base64Data,
              };
              break a;
            }
          }
        mimeType =
          output["text/plain"] != null
            ? {
                type: "text",
                text: joinNotebookText(output["text/plain"]),
                error: false,
              }
            : null;
      } else mimeType = null;
      return mimeType;
    default:
      return null;
  }
}
function extractNotebookRawCells(notebook) {
  return Array.isArray(notebook?.cells)
    ? notebook.cells
    : Array.isArray(notebook?.worksheets)
      ? notebook.worksheets.flatMap((worksheet) =>
          Array.isArray(worksheet?.cells) ? worksheet.cells : []
        )
      : [];
}
function getLineNumberAtOffset(text, offset) {
  var line = 1;
  offset = Math.min(offset, text.length);
  for (let d = 0; d < offset; d++) {
    if (text.charCodeAt(d) === 10) line++;
  }
  return line;
}
function findJsonAstProperty(node, propertyName) {
  if (node.type === "object" && node.children)
    for (let child of node.children)
      if (child.type === "property" && child.children?.[0]?.value === propertyName)
        return child.children[1];
}
function getNotebookCellStartLines(cells) {
  var startLines = [];
  try {
    var astNode = parseTree(cells);
  } catch {
    return startLines;
  }
  if (!astNode) return startLines;
  astNode = findJsonAstProperty(astNode, "cells");
  if (!astNode || astNode.type !== "array" || !astNode.children) return startLines;
  for (let cellNode of astNode.children) {
    astNode = startLines;
    var push = astNode.push,
      jsonText = cells;
    let jsonAstProperty =
      findJsonAstProperty(cellNode, "source") ?? findJsonAstProperty(cellNode, "input");
    push.call(
      astNode,
      jsonAstProperty
        ? jsonAstProperty.type === "array" &&
          jsonAstProperty.children &&
          jsonAstProperty.children.length > 0
          ? getLineNumberAtOffset(jsonText, jsonAstProperty.children[0].offset)
          : getLineNumberAtOffset(jsonText, jsonAstProperty.offset)
        : getLineNumberAtOffset(jsonText, cellNode.offset)
    );
  }
  return startLines;
}
function parseNotebookJson(cells) {
  try {
    var parsed = {
      notebook: JSON.parse(cells),
      error: null,
    };
  } catch (error) {
    parsed = error instanceof Error ? error.message : "";
    parsed = {
      notebook: null,
      error: parsed ? `Invalid notebook JSON: ${parsed}` : "Invalid notebook JSON.",
    };
  }
  if (parsed.error !== null)
    return {
      notebook: null,
      error: parsed.error,
    };
  parsed = parsed.notebook;
  var rawCells = extractNotebookRawCells(parsed);
  if (rawCells.length === 0)
    return {
      notebook: null,
      error: "No notebook cells were found.",
    };
  var notebookCellStartLines = getNotebookCellStartLines(cells);
  cells = [];
  for (let h = 0; h < rawCells.length; h++) {
    let rawCell = rawCells[h];
    if (!rawCell || typeof rawCell !== "object") continue;
    let source = joinNotebookText(rawCell.source ?? rawCell.input),
      sourceStartLine = notebookCellStartLines[h] ?? 1;
    switch (rawCell.cell_type) {
      case "markdown":
      case "heading":
        cells.push({
          type: "markdown",
          source: source,
          sourceStartLine: sourceStartLine,
        });
        break;
      case "code":
        var rawOutputs = Array.isArray(rawCell.outputs) ? rawCell.outputs : [];
        let outputs = [];
        for (var rawOutput of rawOutputs) {
          if ((rawOutputs = parseNotebookCellOutput(rawOutput))) outputs.push(rawOutputs);
        }
        cells.push({
          type: "code",
          source: source,
          executionCount:
            typeof rawCell.execution_count === "number"
              ? rawCell.execution_count
              : typeof rawCell.prompt_number === "number"
                ? rawCell.prompt_number
                : null,
          outputs: outputs,
          sourceStartLine: sourceStartLine,
        });
    }
  }
  if (cells.length === 0) {
    rawOutput = {
      notebook: null,
      error: "This notebook has no renderable cells.",
    };
  } else {
    rawOutput = parsed?.metadata?.language_info?.name ?? parsed?.metadata?.kernelspec?.language;
    rawOutput = {
      notebook: {
        cells: cells,
        languageId: typeof rawOutput === "string" && rawOutput ? rawOutput : "python",
      },
      error: null,
    };
  }
  return rawOutput;
}
function clampMediaZoom(zoom) {
  return Math.min(MEDIA_ZOOM_MAX, Math.max(MEDIA_ZOOM_MIN, Math.round(zoom * 100) / 100));
}
function ZoomableMediaViewport(props) {
  var blobUrl = props.blobUrl,
    textByteSize = props.textByteSize;
  props = props.children;
  var [zoom, setZoom] = React.useState(1),
    [panOffset, setPanOffset] = React.useState({
      x: 0,
      y: 0,
    }),
    [mode, setMode] = React.useState("annotate"),
    [showCheckerboard, setShowCheckerboard] = React.useState(false),
    [isSpacePressed, setIsSpacePressed] = React.useState(false),
    [isDragging, setIsDragging] = React.useState(false),
    [dimensions, setDimensions] = React.useState(null),
    [fetchedByteSize, setFetchedByteSize] = React.useState(null),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef(false),
    ref4 = React.useRef(false),
    ref5 = React.useRef(null),
    ref6 = React.useRef(false);
  React.useEffect(() => {
    if (blobUrl && textByteSize == null) {
      var cancelled = false;
      fetch(blobUrl)
        .then((result) => result.blob())
        .then((result) => {
          if (!cancelled) {
            setFetchedByteSize(result.size);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setFetchedByteSize(null);
          }
        });
      return () => {
        cancelled = true;
      };
    }
    setFetchedByteSize(null);
  }, [blobUrl, textByteSize]);
  React.useEffect(() => {
    var handleKeyDown = (event) => {
        if (!(
          event.code !== "Space" ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          isEditableElement(event.target) ||
          isEditableElement(document.activeElement)
        )) {
          var viewportEl = ref.current;
          if (
            ref3.current ||
            (viewportEl && document.activeElement && viewportEl.contains(document.activeElement))
          ) {
            event.preventDefault();
            ref4.current = true;
            setIsSpacePressed(true);
          }
        }
      },
      handleKeyUp = (event) => {
        if (event.code === "Space") {
          if (ref4.current) {
            event.preventDefault();
          }
          ref4.current = false;
          setIsSpacePressed(false);
        }
      },
      handleBlur = () => {
        ref4.current = false;
        setIsSpacePressed(false);
      };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    var stageEl = ref2.current,
      updateStageMaxHeight = () => {
        if (!(!stageEl || stageEl.clientHeight <= 0)) {
          stageEl.style.setProperty(
            "--media-stage-max-h",
            `${Math.max(64, stageEl.clientHeight - 56)}px`
          );
        }
      };
    updateStageMaxHeight();
    var resizeObserver =
      stageEl && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateStageMaxHeight)
        : null;
    if (stageEl) {
      resizeObserver?.observe(stageEl);
    }
    var handleWheel = (event) => {
      event.preventDefault();
      if (event.ctrlKey || event.metaKey) {
        let zoomDelta = event.deltaY < 0 ? MEDIA_ZOOM_STEP : -MEDIA_ZOOM_STEP;
        setZoom((prevZoom) => clampMediaZoom(prevZoom + zoomDelta));
      } else
        setPanOffset((prevOffset) => ({
          x: prevOffset.x - event.deltaX,
          y: prevOffset.y - event.deltaY,
        }));
    };
    stageEl?.addEventListener("wheel", handleWheel, {
      passive: false,
    });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
      stageEl?.removeEventListener("wheel", handleWheel);
      resizeObserver?.disconnect();
      ref5.current?.();
      ref5.current = null;
    };
  }, []);
  var zoomToActualSize = () => {
      var img = ref2.current?.querySelector("img"),
        baseWidth = img && img.naturalWidth > 0 ? img.getBoundingClientRect().width : 0;
      baseWidth = baseWidth > 0 && zoom > 0 ? baseWidth / zoom : baseWidth;
      setZoom(img && baseWidth > 0 ? clampMediaZoom(img.naturalWidth / baseWidth) : 1);
      setPanOffset({
        x: 0,
        y: 0,
      });
    },
    handleMouseDownCapture = React.useCallback(
      (event) => {
        ref6.current = false;
        if (
          (event.button === 1 || (event.button === 0 && (mode === "pan" || isSpacePressed))) &&
          event.target instanceof Node &&
          ref2.current?.contains(event.target)
        ) {
          event.preventDefault();
          event.stopPropagation();
          ref6.current = true;
          ref5.current?.();
          var [startX, startY, startOffset] = [event.clientX, event.clientY, panOffset];
          setIsDragging(true);
          var handleMouseMove = (moveEvent) => {
              setPanOffset({
                x: startOffset.x + (moveEvent.clientX - startX),
                y: startOffset.y + (moveEvent.clientY - startY),
              });
            },
            current = () => {
              window.removeEventListener("mousemove", handleMouseMove);
              window.removeEventListener("mouseup", current);
              setIsDragging(false);
              ref5.current = null;
            };
          ref5.current = current;
          window.addEventListener("mousemove", handleMouseMove);
          window.addEventListener("mouseup", current);
        }
      },
      [mode, panOffset, isSpacePressed]
    ),
    byteSize = textByteSize ?? fetchedByteSize;
  byteSize = [
    dimensions ? `${dimensions.w} \u00d7 ${dimensions.h}` : "",
    byteSize != null
      ? byteSize < 1024
        ? `${byteSize} B`
        : byteSize < 1048576
          ? `${(byteSize / 1024).toFixed(1)} KB`
          : `${(byteSize / 1048576).toFixed(1)} MB`
      : "",
  ]
    .filter(Boolean)
    .join(" \u00b7 ");
  var isPanMode = mode === "pan",
    handleToolbarAction = (action) => {
      if (action === "ann") {
        setMode("annotate");
      } else {
        if (action === "pan") {
          setMode("pan");
        } else {
          if (action === "grid") {
            setShowCheckerboard((prev) => !prev);
          } else {
            if (action === "out") {
              setZoom((prev) => clampMediaZoom(prev - MEDIA_ZOOM_STEP));
            } else {
              if (action === "in") {
                setZoom((prev) => clampMediaZoom(prev + MEDIA_ZOOM_STEP));
              } else {
                if (action === "fit") {
                  setZoom(1);
                  setPanOffset({
                    x: 0,
                    y: 0,
                  });
                } else {
                  zoomToActualSize();
                }
              }
            }
          }
        }
      }
    },
    renderToolbarButton = (id, label, action, pressed, ariaLabel, disabled) => (
      <button
        key={id}
        type="button"
        data-testid={`media-${id}`}
        aria-pressed={pressed}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => {
          handleToolbarAction(action);
        }}
        className={joinClassNames(
          "px-1.5 py-0.5 rounded border border-border disabled:opacity-40",
          pressed
            ? "bg-secondary text-foreground font-medium"
            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
        )}
      >
        {label}
      </button>
    ),
    cursorClass = isDragging
      ? "cursor-grabbing"
      : isPanMode || isSpacePressed
        ? "cursor-grab"
        : undefined,
    style = {
      transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
      transformOrigin: "center center",
    };
  return (
    <div
      ref={ref}
      tabIndex={-1}
      data-testid="zoomable-media-viewport"
      onMouseEnter={() => {
        ref3.current = true;
      }}
      onMouseLeave={() => {
        ref3.current = false;
      }}
      className={joinClassNames(
        "relative flex flex-col h-full w-full min-h-0 overflow-hidden bg-background",
        "outline-none"
      )}
    >
      <div
        data-testid="media-viewport-toolbar"
        className="flex items-center justify-between gap-2 px-2.5 py-1 border-b border-border bg-background/95 text-sm shrink-0 z-10"
      >
        <div className="flex items-center gap-1">
          {renderToolbarButton("mode-annotate", "Annotate", "ann", !isPanMode)}
          {renderToolbarButton("mode-pan", "Pan", "pan", isPanMode)}
          {renderToolbarButton(
            "toggle-checkerboard",
            "Grid",
            "grid",
            showCheckerboard,
            "Toggle checkerboard background"
          )}
        </div>
        <div className="flex items-center gap-1">
          {renderToolbarButton(
            "zoom-out",
            "\u2212",
            "out",
            undefined,
            "Zoom out",
            zoom <= MEDIA_ZOOM_MIN
          )}
          <span data-testid="media-zoom-percent" className="min-w-[44px] text-center tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          {renderToolbarButton("zoom-in", "+", "in", undefined, "Zoom in", zoom >= MEDIA_ZOOM_MAX)}
          {renderToolbarButton("zoom-fit", "Fit", "fit")}
          {renderToolbarButton("zoom-actual", "1:1", "1:1")}
        </div>
        <div
          data-testid="media-dimensions-hud"
          className="text-muted-foreground tabular-nums truncate"
        >
          {byteSize}
        </div>
      </div>
      <div
        ref={ref2}
        data-testid="media-viewport-stage"
        onMouseDownCapture={handleMouseDownCapture}
        onClickCapture={(event) => {
          if (ref6.current) {
            ref6.current = false;
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onLoadCapture={(event) => {
          if (event.target instanceof HTMLImageElement && event.target.naturalWidth > 0) {
            setDimensions({
              w: event.target.naturalWidth,
              h: event.target.naturalHeight,
            });
          }
        }}
        style={showCheckerboard ? CHECKERBOARD_BACKGROUND_STYLE : undefined}
        className={joinClassNames(
          "relative flex-1 min-h-0 w-full overflow-hidden flex items-center justify-center",
          cursorClass
        )}
      >
        <div
          data-testid="media-transform-layer"
          style={style}
          className="w-full h-full flex items-center justify-center"
        >
          {props}
        </div>
      </div>
    </div>
  );
}
function countLines(value) {
  for (var count = 0, index = 0; index < value.length;) {
    count++;
    index = value.indexOf("\n", index);
    if (index === -1) break;
    index += 1;
  }
  return count;
}
function splitLinesWithNewline(text) {
  if (!text) return [];
  for (var lines = [], start = 0; start < text.length;) {
    let newlineIndex = text.indexOf("\n", start);
    if (newlineIndex === -1) {
      lines.push(text.slice(start));
      break;
    }
    lines.push(text.slice(start, newlineIndex + 1));
    start = newlineIndex + 1;
  }
  return lines;
}
function computeLineDiffStatuses(originalContents, fileContents, isNewFile = false) {
  if (originalContents.length > 262144 || fileContents.length > 262144) return {};
  if (isNewFile) {
    var lineCount = countLines(fileContents);
    fileContents = {};
    for (originalContents = 1; originalContents <= lineCount; originalContents++)
      fileContents[originalContents] = "added";
    return fileContents;
  }
  if (originalContents === fileContents) return {};
  isNewFile = splitLinesWithNewline(originalContents);
  var modifiedLines = splitLinesWithNewline(fileContents);
  fileContents = Math.max(1, modifiedLines.length);
  for (
    originalContents = 0;
    originalContents < isNewFile.length &&
    originalContents < modifiedLines.length &&
    isNewFile[originalContents] === modifiedLines[originalContents];
  )
    originalContents++;
  for (
    var originalEnd = isNewFile.length, modifiedEnd = modifiedLines.length;
    originalEnd > originalContents &&
    modifiedEnd > originalContents &&
    isNewFile[originalEnd - 1] === modifiedLines[modifiedEnd - 1];
  ) {
    originalEnd--;
    modifiedEnd--;
  }
  var remainingOriginal = originalEnd - originalContents,
    remainingModified = modifiedEnd - originalContents;
  if (remainingOriginal === 0 && remainingModified === 0) return {};
  if (remainingOriginal === 0) {
    lineCount = {};
    for (fileContents = 0; fileContents < remainingModified; fileContents++)
      lineCount[originalContents + 1 + fileContents] = "added";
    return lineCount;
  }
  if (remainingModified === 0)
    return {
      [Math.min(originalContents + 1, fileContents)]: "deleted",
    };
  a: {
    remainingModified = originalContents;
    let originalLen = originalEnd - remainingModified,
      modifiedLen = modifiedEnd - remainingModified;
    if (Math.abs(originalLen - modifiedLen) > 320) remainingModified = true;
    else if (originalLen + modifiedLen <= 320) remainingModified = false;
    else {
      remainingOriginal = new Int32Array(643);
      for (let editDistance = 0; editDistance <= 320; editDistance++)
        for (let diagonal = -editDistance; diagonal <= editDistance; diagonal += 2) {
          let origIndex =
              diagonal === -editDistance ||
              (diagonal !== editDistance &&
                remainingOriginal[321 + diagonal - 1] < remainingOriginal[321 + diagonal + 1])
                ? remainingOriginal[321 + diagonal + 1]
                : remainingOriginal[321 + diagonal - 1] + 1,
            modIndex = origIndex - diagonal;
          for (
            ;
            origIndex < originalLen &&
            modIndex < modifiedLen &&
            isNewFile[remainingModified + origIndex] ===
              modifiedLines[remainingModified + modIndex];
          ) {
            origIndex++;
            modIndex++;
          }
          remainingOriginal[321 + diagonal] = origIndex;
          if (origIndex >= originalLen && modIndex >= modifiedLen) {
            remainingModified = false;
            break a;
          }
        }
      remainingModified = true;
    }
  }
  if (remainingModified) return {};
  isNewFile = (0, Diff.diffLines)(
    isNewFile.slice(originalContents, originalEnd).join(""),
    modifiedLines.slice(originalContents, modifiedEnd).join(""),
    LINE_DIFF_OPTIONS
  );
  if (!isNewFile) return {};
  modifiedLines = {};
  originalContents += 1;
  for (originalEnd = 0; originalEnd < isNewFile.length; originalEnd++) {
    remainingModified = isNewFile[originalEnd];
    modifiedEnd = countLines(remainingModified.value);
    if (remainingModified.removed) {
      remainingModified = isNewFile[originalEnd + 1];
      if (remainingModified?.added) {
        remainingModified = countLines(remainingModified.value);
        for (remainingOriginal = 0; remainingOriginal < remainingModified; remainingOriginal++)
          modifiedLines[originalContents + remainingOriginal] =
            remainingOriginal < modifiedEnd ? "modified" : "added";
        originalContents += remainingModified;
        originalEnd++;
      } else if (modifiedEnd > 0) {
        lineCount = undefined;
        modifiedLines[(lineCount = Math.min(originalContents, fileContents))] ??
          (modifiedLines[lineCount] = "deleted");
      }
    } else {
      if (remainingModified.added)
        for (remainingModified = 0; remainingModified < modifiedEnd; remainingModified++)
          modifiedLines[originalContents + remainingModified] = "added";
      originalContents += modifiedEnd;
    }
  }
  return modifiedLines;
}
function useFileLineDiffStatuses(
  workspaceUri,
  fileUri,
  fileContents,
  handleNavigateToFileLocation
) {
  var enabled = useFeatureManager().get("enhancedFileViewer")?.enabled ?? false,
    vcsFileDiff = useVcsFileDiff(
      enabled ? workspaceUri : undefined,
      fileUri,
      handleNavigateToFileLocation
    ),
    original = vcsFileDiff?.contentSpec?.original,
    isTooLarge = fileContents.length > 262144;
  workspaceUri = React.useMemo(
    () => (enabled && !isTooLarge && original?.type === "vcs" ? [original.key] : EMPTY_VCS_KEYS),
    [enabled, original, isTooLarge]
  );
  var vcsFileContentLookup = useVcsFileContentLookup(workspaceUri);
  return React.useMemo(() => {
    if (enabled && vcsFileDiff && original) {
      if (isTooLarge) return {};
      var isAdded = vcsFileDiff.operation === 1;
      if (original.type === "empty") return computeLineDiffStatuses("", fileContents, true);
      if (original.type === "vcs") {
        var originalContent = vcsFileContentLookup(original.key);
        return originalContent.content !== undefined
          ? computeLineDiffStatuses(
              originalContent.content,
              fileContents,
              isAdded && originalContent.content === ""
            )
          : originalContent.error && isAdded
            ? computeLineDiffStatuses("", fileContents, true)
            : undefined;
      }
    }
  }, [enabled, vcsFileDiff, original, isTooLarge, vcsFileContentLookup, fileContents]);
}
export function useRevealInFileManager(fileUri, b) {
  var recordError = useRecordError(),
    revealInFilePicker = useFeatureManager().get("electronNativeFeature")?.revealInFilePicker,
    { revealInFileManager: revealInFileManager } = useConversationCapabilities(b);
  return React.useMemo(() => {
    var fileUris = typeof fileUri === "string" ? [fileUri] : fileUri;
    if (revealInFilePicker && revealInFileManager && fileUris?.length) {
      var parsedUris = fileUris.map((item) => parseUri(item).toString());
      return {
        label: getRevealInFileManagerLabel(),
        reveal: () => {
          for (let uri of parsedUris)
            revealInFilePicker(uri).catch(() => {
              recordError(
                uiErrorIds.REVEAL_IN_FILE_MANAGER_FAILED,
                Error("Failed to reveal file in native file manager")
              );
            });
        },
      };
    }
  }, [revealInFilePicker, revealInFileManager, fileUri, recordError]);
}
function buildFilteredFileTree(rootUris, matches) {
  rootUris = rootUris.map(normalizeUriForCompare);
  var set = new Set(),
    expandedUris = new Set(),
    map = new Map();
  for (var directoryContents of matches) {
    let matchUri = normalizeUriForCompare(directoryContents.uri);
    matches = rootUris
      .filter(
        (item) => matchUri === item || matchUri.startsWith(item.endsWith("/") ? item : `${item}/`)
      )
      .sort((uriA, uriB) => uriB.length - uriA.length)[0];
    if (!matches) continue;
    set.add(matches);
    expandedUris.add(matches);
    if (matchUri === matches) continue;
    matches = [matchUri, ...getAncestorDirectoryUris(matchUri, [matches])];
    for (let k = 0; k < matches.length - 1; k++) {
      let entryType = k > 0 || directoryContents.isDirectory ? 2 : 1,
        childrenMap = map.get(matches[k + 1]);
      if (!childrenMap) {
        map.set(matches[k + 1], (childrenMap = new Map()));
      }
      if (childrenMap.get(matches[k]) !== 2) {
        childrenMap.set(matches[k], entryType);
      }
      expandedUris.add(matches[k + 1]);
    }
  }
  directoryContents = {};
  for (let [parentUri, children] of map)
    directoryContents[parentUri] = Array.from(children, toFileTreeEntry).sort(
      compareFileTreeEntries
    );
  return {
    matchedRootUris: rootUris.filter((item) => set.has(item)),
    directoryContents: directoryContents,
    expandedUris: expandedUris,
  };
}
async function searchFilesAcrossRoots(rootUris, query, conversationId, searchFiles, signal) {
  let responses = await Promise.all(
      rootUris.map((workspaceUri) =>
        searchFiles({
          query: query,
          includeDirectories: true,
          maxResults: 100,
          conversationId: conversationId,
          workspaceUri: workspaceUri,
          signal: signal,
        })
      )
    ),
    map = new Map();
  for (let response of responses)
    for (let result of response.results) {
      let uri = normalizeUriForCompare(result.absoluteUri),
        isDirectory = result.numFiles !== undefined && result.numFiles > 1;
      if (!map.get(uri)?.isDirectory) {
        map.set(uri, {
          uri: uri,
          isDirectory: isDirectory,
        });
      }
    }
  return Array.from(map.values());
}
export function useFileTreeFilter(treeProps) {
  var rawRootUris = treeProps.rootUris,
    conversationId = treeProps.conversationId,
    isFiltering = treeProps.enabled,
    readDir = treeProps.readDir,
    watchDirectory = treeProps.watchDirectory,
    query = treeProps.fileTreeState,
    searchFiles = React.useContext(AgentServiceContext)?.searchFiles,
    recordError = useRecordError(),
    expandedUris = query.expandedUris,
    onToggleExpand = query.onToggleExpand,
    directoryContents = query.directoryContents,
    onDirectoryContentsLoaded = query.onDirectoryContentsLoaded,
    onExpandUris = query.onExpandUris,
    refreshNonce = query.refreshNonce,
    initialScrollTop = query.initialScrollTop,
    onScrollTopChange = query.onScrollTopChange,
    selectedFromTreeUri = query.selectedFromTreeUri,
    onInTreeSelect = query.onInTreeSelect,
    onInTreeSelectConsumed = query.onInTreeSelectConsumed;
  treeProps = query.filter;
  var onFilterQueryChange = query.onFilterQueryChange,
    onFilterResolution = query.onFilterResolution,
    onFilterToggle = query.onFilterToggle;
  query = treeProps?.query ?? "";
  var rootUris = useJsonStableMemo(rawRootUris),
    isSearching = rootUris.map(normalizeUriForCompare).join("\n"),
    expectedTrimmedQuery = query.trim(),
    resolvedKey = (isFiltering = isFiltering && expectedTrimmedQuery.length > 0)
      ? `${expectedTrimmedQuery}\0${isSearching}`
      : "";
  rawRootUris = treeProps?.resolvedKey ?? "";
  var hasError = rawRootUris.lastIndexOf("\x00"),
    hasFailed = !!treeProps?.failed && rawRootUris === resolvedKey,
    hasMatches =
      isFiltering &&
      !hasFailed &&
      treeProps?.matches !== undefined &&
      hasError > 0 &&
      rawRootUris.slice(hasError + 1) === isSearching,
    isResolved = hasMatches && rawRootUris === resolvedKey,
    canSearch = isFiltering && rootUris.length > 0 && !!searchFiles;
  isSearching = canSearch && !isResolved && !hasFailed;
  hasError = canSearch && hasFailed;
  var setQuery = React.useCallback(
    (nextQuery) => {
      onFilterQueryChange(nextQuery);
    },
    [onFilterQueryChange]
  );
  React.useEffect(() => {
    if (canSearch && searchFiles && !isResolved && !hasFailed) {
      var abortController = new AbortController(),
        timeoutId = setTimeout(() => {
          searchFilesAcrossRoots(
            rootUris,
            expectedTrimmedQuery,
            conversationId,
            searchFiles,
            abortController.signal
          ).then(
            (matches) => {
              if (!abortController.signal.aborted) {
                onFilterResolution({
                  status: "resolved",
                  expectedTrimmedQuery: expectedTrimmedQuery,
                  resolvedKey: resolvedKey,
                  matches: matches,
                });
              }
            },
            (error) => {
              if (!abortController.signal.aborted) {
                recordError(uiErrorIds.FILE_TREE_FILTER_FAILED, error);
                onFilterResolution({
                  status: "failed",
                  expectedTrimmedQuery: expectedTrimmedQuery,
                  resolvedKey: resolvedKey,
                });
              }
            }
          );
        }, 150);
      return () => {
        clearTimeout(timeoutId);
        abortController.abort();
      };
    }
  }, [
    canSearch,
    isResolved,
    hasFailed,
    resolvedKey,
    expectedTrimmedQuery,
    rootUris,
    conversationId,
    searchFiles,
    onFilterResolution,
    recordError,
  ]);
  var matches = treeProps?.matches,
    toggledUris = treeProps?.toggledUris,
    filteredTree = React.useMemo(
      () => (hasMatches && matches ? buildFilteredFileTree(rootUris, matches) : undefined),
      [hasMatches, rootUris, matches]
    ),
    [nonceState, setNonceState] = React.useState(() => ({
      owner: onToggleExpand,
      nonce: refreshNonce,
    }));
  if (nonceState.owner !== onToggleExpand || (!filteredTree && nonceState.nonce !== refreshNonce)) {
    setNonceState({
      owner: onToggleExpand,
      nonce: refreshNonce,
    });
  }
  var refreshNonce2 = nonceState.owner === onToggleExpand ? nonceState.nonce : refreshNonce,
    baseTreeProps = React.useMemo(
      () => ({
        expandedUris: expandedUris,
        onToggleExpand: onToggleExpand,
        directoryContents: directoryContents,
        onDirectoryContentsLoaded: onDirectoryContentsLoaded,
        ...(onExpandUris !== undefined && {
          onExpandUris: onExpandUris,
        }),
        ...(refreshNonce !== undefined && {
          refreshNonce: refreshNonce,
        }),
        ...(initialScrollTop !== undefined && {
          initialScrollTop: initialScrollTop,
        }),
        ...(onScrollTopChange !== undefined && {
          onScrollTopChange: onScrollTopChange,
        }),
        ...(selectedFromTreeUri !== undefined && {
          selectedFromTreeUri: selectedFromTreeUri,
        }),
        ...(onInTreeSelect !== undefined && {
          onInTreeSelect: onInTreeSelect,
        }),
        ...(onInTreeSelectConsumed !== undefined && {
          onInTreeSelectConsumed: onInTreeSelectConsumed,
        }),
      }),
      [
        expandedUris,
        onToggleExpand,
        directoryContents,
        onDirectoryContentsLoaded,
        onExpandUris,
        refreshNonce,
        initialScrollTop,
        onScrollTopChange,
        selectedFromTreeUri,
        onInTreeSelect,
        onInTreeSelectConsumed,
      ]
    ),
    sub = filteredTree?.directoryContents,
    expandedUris2 = React.useMemo(() => {
      if (!filteredTree) return EMPTY_URI_SET;
      var toggledKeys = toggledUris ? Object.keys(toggledUris) : [];
      if (toggledKeys.length === 0) return filteredTree.expandedUris;
      var set = new Set(filteredTree.expandedUris);
      for (let uri of toggledKeys) {
        if (toggledUris?.[uri] && !set.delete(uri)) set.add(uri);
      }
      return set;
    }, [filteredTree, toggledUris]),
    directoryContents2 = React.useMemo(
      () =>
        sub
          ? {
              ...directoryContents,
              ...sub,
            }
          : directoryContents,
      [sub, directoryContents]
    ),
    resolvedKey2 = hasMatches ? rawRootUris : undefined,
    ref = React.useRef({
      r: readDir,
      load0: onDirectoryContentsLoaded,
      sub: sub,
      resolvedKey: resolvedKey2,
      onFilterToggle: onFilterToggle,
    });
  React.useLayoutEffect(() => {
    Object.assign(ref.current, {
      r: readDir,
      load0: onDirectoryContentsLoaded,
      sub: sub,
      resolvedKey: resolvedKey2,
      onFilterToggle: onFilterToggle,
    });
  }, [readDir, onDirectoryContentsLoaded, sub, resolvedKey2, onFilterToggle]);
  var readDir2 = React.useCallback((dirUri, ba) => {
      var cachedEntries = ref.current.sub?.[normalizeUriForCompare(dirUri)];
      if (cachedEntries?.length) return Promise.resolve(cachedEntries);
      cachedEntries = ref.current.r;
      return ba ? cachedEntries(dirUri, ba) : cachedEntries(dirUri);
    }, []),
    filteredHandlers = React.useMemo(
      () => ({
        onToggleExpand: (uri) => {
          uri = normalizeUriForCompare(uri);
          if (ref.current.resolvedKey)
            ref.current.onFilterToggle({
              resolvedKey: ref.current.resolvedKey,
              uri: uri,
            });
        },
        onDirectoryContentsLoaded: (dirUri, contents) => {
          if (!ref.current.sub?.[normalizeUriForCompare(dirUri)]?.length) {
            ref.current.load0(dirUri, contents);
          }
        },
      }),
      []
    );
  treeProps = React.useMemo(
    () =>
      filteredTree
        ? {
            ...baseTreeProps,
            rootUris: filteredTree.matchedRootUris,
            readDir: readDir2,
            watchDirectory: undefined,
            onExpandUris: undefined,
            refreshNonce: refreshNonce2,
            expandedUris: expandedUris2,
            directoryContents: directoryContents2,
            hideEmptyState: true,
            ...filteredHandlers,
          }
        : {
            ...baseTreeProps,
            rootUris: rootUris,
            readDir: readDir,
            watchDirectory: watchDirectory,
          },
    [
      filteredTree,
      baseTreeProps,
      rootUris,
      readDir,
      watchDirectory,
      readDir2,
      refreshNonce2,
      expandedUris2,
      directoryContents2,
      filteredHandlers,
    ]
  );
  return {
    query: query,
    setQuery: setQuery,
    isFiltering: isFiltering,
    isSearching: isSearching,
    hasError: hasError,
    filteredTree: filteredTree,
    treeProps: treeProps,
  };
}
function getVcsChangeStatus(operation, isStaged, vcsType) {
  switch (operation) {
    case 1:
      return isStaged
        ? VCS_STATUS_ADDED_STAGED
        : vcsType === 3
          ? VCS_STATUS_ADDED
          : VCS_STATUS_UNTRACKED;
    case 5:
      return VCS_STATUS_ADDED;
    case 3:
      return VCS_STATUS_DELETED;
    default:
      return VCS_STATUS_MODIFIED;
  }
}
function buildVcsStatusLookup(selector) {
  if (selector.length === 0) return EMPTY_VCS_STATUS_RESULT;
  var map = new Map(),
    collectRepoChanges = (repoState) => {
      for (let change of repoState.stagedChanges)
        map.set(
          normalizeUriForCompare(change.uri),
          getVcsChangeStatus(change.operation, true, repoState.vcsType)
        );
      for (let change of repoState.workingDirectoryChanges)
        map.set(
          normalizeUriForCompare(change.uri),
          getVcsChangeStatus(change.operation, false, repoState.vcsType)
        );
      for (let subRepo of repoState.subRepos ?? []) collectRepoChanges(subRepo);
    };
  for (let vcsState of selector) collectRepoChanges(vcsState);
  return {
    getVcsStatus: map.size > 0 ? (uri) => map.get(normalizeUriForCompare(uri)) : undefined,
  };
}
export function useWorkspaceVcsStatus(options) {
  var workspaceUris = options.workspaceUris,
    conversationId = options.conversationId,
    enabled = options.enabled,
    dispatch = useDispatch(),
    jsonStableMemo = useJsonStableMemo(
      React.useMemo(() => Array.from(new Set(workspaceUris.filter(Boolean))), [workspaceUris])
    );
  React.useEffect(() => {
    if (enabled && jsonStableMemo.length !== 0) {
      for (let workspaceUri of jsonStableMemo)
        dispatch(
          vcsSubscribe({
            workspaceUri: workspaceUri,
            conversationId: conversationId,
          })
        );
      return () => {
        for (let workspaceUri of jsonStableMemo)
          dispatch(
            vcsUnsubscribe({
              workspaceUri: workspaceUri,
              conversationId: conversationId,
            })
          );
      };
    }
  }, [enabled, jsonStableMemo, conversationId, dispatch]);
  var selector = useSelector((state) => {
    if (!enabled || jsonStableMemo.length === 0 || !state.vcsWorkspaceState)
      return EMPTY_VCS_STATES;
    var activeStates = [];
    for (let workspaceUri of jsonStableMemo) {
      let resolved = selectVcsResolvedState(state, workspaceUri, conversationId);
      if (resolved.status === "active") {
        activeStates.push(resolved.state);
      }
    }
    return activeStates.length > 0 ? activeStates : EMPTY_VCS_STATES;
  }, resultEqualityCheck);
  return React.useMemo(
    () => (enabled ? buildVcsStatusLookup(selector) : EMPTY_VCS_STATUS_RESULT),
    [enabled, selector]
  );
}
export function getSidecarTabIcon(sidecarId) {
  var tabIcon = sidecarTabIconCache.get(sidecarId);
  if (!tabIcon) {
    tabIcon = ({ size: size }) => <PluginLogoIcon sidecarId={sidecarId} size={size} />;
    tabIcon.displayName = `SidecarTabIcon(${sidecarId})`;
    sidecarTabIconCache.set(sidecarId, tabIcon);
  }
  return tabIcon;
}
export function getMcpAppTabIcon(mcpServerName) {
  var tabIcon = mcpAppTabIconCache.get(mcpServerName);
  if (!tabIcon) {
    tabIcon = ({ size: size }) => <PluginLogoIcon mcpServerName={mcpServerName} size={size} />;
    tabIcon.displayName = `McpAppTabIcon(${mcpServerName})`;
    mcpAppTabIconCache.set(mcpServerName, tabIcon);
  }
  return tabIcon;
}
function CustomFileViewerIcon({ viewer: viewer, size: size }) {
  return viewer.kind === "sidecar" ? (
    <PluginLogoIcon sidecarId={viewer.view.sidecarId} size={size} />
  ) : (
    <PluginLogoIcon mcpServerName={viewer.tool.serverName} size={size} />
  );
}
function ArtifactTabIconView({ sourceUri: sourceUri, size = 16 }) {
  var viewer = useCustomFileViewer(useFileExtension(sourceUri));
  if (viewer) return <CustomFileViewerIcon viewer={viewer} size={size} />;
  sourceUri = sourceUri
    ? getArtifactIconName(parseUri(createArtifactRef(sourceUri).sourceUri)) || "docs"
    : "docs";
  return <SymbolOrTerminalIcon name={sourceUri} size={size} />;
}
export function getOrInsertLru(cache, key, create) {
  var cached = cache.get(key);
  if (cached) {
    cache.delete(key);
    cache.set(key, cached);
    return cached;
  }
  if (cache.size >= 256) {
    cached = cache.keys().next().value;
    if (cached !== undefined) {
      cache.delete(cached);
    }
  }
  create = create();
  cache.set(key, create);
  return create;
}
export function getArtifactTabIcon(sourceUri) {
  return getOrInsertLru(artifactTabIconCache, sourceUri, () => {
    var tabIcon = ({ size: size }) => <ArtifactTabIconView sourceUri={sourceUri} size={size} />;
    tabIcon.displayName = `ArtifactTabIcon(${sourceUri})`;
    return tabIcon;
  });
}
function FileTabIconView({ fileUri: fileUri, size: size }) {
  var viewer = useCustomFileViewer(useFileExtension(fileUri));
  return viewer ? (
    <CustomFileViewerIcon viewer={viewer} size={size} />
  ) : (
    <FileThemeIcon uri={fileUri} size={size} isDirectory={null} />
  );
}
export function getFileTabIcon(fileUri) {
  return getOrInsertLru(fileTabIconCache, fileUri, () => {
    var tabIcon = ({ size: size }) => <FileTabIconView fileUri={fileUri} size={size} />;
    tabIcon.displayName = `FileTabIcon(${fileUri})`;
    return tabIcon;
  });
}
export function useRepoInfos(
  repoUris,
  {
    enabled = true,
    refetchOnMountOrArgChange: refetchOnMountOrArgChange,
    refetchOnFocus: refetchOnFocus,
  } = {}
) {
  var { getRepoInfos: getRepoInfos } = useAgentServiceContext(),
    queryArg = React.useMemo(
      () =>
        enabled && repoUris.length > 0 && getRepoInfos
          ? {
              repoUris: repoUris,
              client: getRepoInfos,
            }
          : skipToken,
      [enabled, repoUris, getRepoInfos]
    ),
    {
      currentData: currentData,
      isFetching: isFetching,
      error: error,
      refetch: refetch,
    } = useGetRepoInfosQuery(queryArg, {
      refetchOnMountOrArgChange: refetchOnMountOrArgChange,
      refetchOnFocus: refetchOnFocus,
    });
  return {
    repoInfos: currentData,
    isFetching: isFetching,
    error: error,
    refetch: refetch,
  };
}
function useSingleRepoInfo(repoUri, options) {
  var repoUris = React.useMemo(() => (repoUri ? [repoUri] : EMPTY_REPO_URIS), [repoUri]),
    {
      repoInfos: repoInfos,
      isFetching: isFetching,
      error: error,
      refetch: refetch,
    } = useRepoInfos(repoUris, options);
  return {
    repoInfo: repoInfos && repoUri ? (repoInfos[normalizeUriKey(repoUri)] ?? null) : undefined,
    isFetching: isFetching,
    error: error,
    refetch: refetch,
  };
}
export function useRepoInfo(repoUri, options) {
  var {
    repoInfo: repoInfo,
    isFetching: isFetching,
    error: error,
    refetch: refetch,
  } = useSingleRepoInfo(repoUri, options);
  return {
    branches: repoInfo?.branches ?? EMPTY_REPO_BRANCHES,
    currentBranch: repoInfo?.currentBranch,
    headCommit: repoInfo?.headCommit,
    branchWorktrees: repoInfo?.branchWorktrees,
    isFetching: isFetching,
    error: error,
    refetch: refetch,
  };
}
export function useIsAbfsWorkspace(repoInfos, options) {
  ({ repoInfos: repoInfos } = useRepoInfos(repoInfos, options));
  repoInfos = repoInfos ? Object.values(repoInfos) : [];
  return repoInfos.length > 0 && repoInfos.every((item) => item.abfsWorkspace);
}
export function isEligibleWorkspaceUri(workspaceUri, options) {
  if (!workspaceUri) return false;
  if (options?.workspacesBindings?.isGoogle3WorkspaceUri(workspaceUri)) return true;
  var parsedUri = parseUri(workspaceUri),
    path = parsedUri.path;
  parsedUri =
    (parsedUri.scheme === "file" || parsedUri.scheme === "vscode-remote") &&
    path.startsWith("/") &&
    !path.startsWith("/google/");
  workspaceUri =
    !!options?.workspacesBindings?.isAbfsWorkspacePath(workspaceUri, options?.label) ||
    isTmpAbfsMountPath(path) ||
    path.includes("/abfs/") ||
    path.includes("/.abfs/");
  return parsedUri && !workspaceUri;
}
export function useIsCiderEligibleWorkspace(...args) {
  var [workspaceUri, options] = args,
    hasExplicitUri = args.length > 0,
    currentWorkspaceUri = useCurrentWorkspaceUri();
  args = useBuildBindings()?.workspaces;
  var workspacesBindings = options?.workspacesBindings ?? args,
    label = options?.label,
    {
      isGoogle3: isGoogle3,
      isEligibleLocalWorkspace: isEligibleLocalWorkspace,
      workspaceUris: workspaceUris,
    } = React.useMemo(() => {
      var isEligibleLocalWorkspace = hasExplicitUri
          ? workspaceUri
            ? workspaceUri
            : undefined
          : currentWorkspaceUri,
        workspaceUris = isEligibleLocalWorkspace ? isEligibleLocalWorkspace : undefined;
      workspaceUris = workspaceUris ? [workspaceUris] : EMPTY_ELIGIBLE_WORKSPACE_URIS;
      var isGoogle3 = !!workspacesBindings?.isGoogle3WorkspaceUri(isEligibleLocalWorkspace);
      isEligibleLocalWorkspace =
        !isGoogle3 &&
        isEligibleWorkspaceUri(isEligibleLocalWorkspace, {
          label: label,
          workspacesBindings: workspacesBindings,
        });
      return {
        isGoogle3: isGoogle3,
        isEligibleLocalWorkspace: isEligibleLocalWorkspace,
        workspaceUris: workspaceUris,
      };
    }, [hasExplicitUri, workspaceUri, currentWorkspaceUri, label, workspacesBindings]);
  args = useIsAbfsWorkspace(workspaceUris, {
    enabled: isEligibleLocalWorkspace,
  });
  return isGoogle3 || (isEligibleLocalWorkspace && !args);
}
function parsePositiveIntAttribute(element, attributeName) {
  element = (element = element?.getAttribute(attributeName)) ? Number(element) : NaN;
  return Number.isFinite(element) && Math.floor(element) > 0 ? Math.floor(element) : undefined;
}
function getFileViewerActiveLine(fileUri, tabId) {
  if (typeof document !== "undefined") {
    var targetUri = stripUriFragment(fileUri);
    fileUri = (uri) => !(!uri || stripUriFragment(uri) !== targetUri);
    var matchesTab = (viewerEl) =>
        !(!viewerEl || (tabId && viewerEl.getAttribute("data-viewer-tab-id") !== tabId)),
      selection = typeof window !== "undefined" ? window.getSelection() : null;
    if (selection && !selection.isCollapsed && selection.rangeCount > 0) {
      var node = selection.getRangeAt(0).startContainer;
      if (
        (node = (node instanceof Element ? node : node.parentElement)?.closest(
          ".file-viewer-root [data-file-uri][data-line-number]"
        )) &&
        matchesTab(node.closest(".file-viewer-root")) &&
        fileUri(node.getAttribute("data-file-uri")) &&
        ((node = parsePositiveIntAttribute(node, "data-line-number")), node !== undefined)
      )
        return node;
    }
    node = document.querySelectorAll(".file-viewer-root[data-active-line]");
    for (var h = 0; h < node.length; h++) {
      var rootEl = node[h];
      if (
        matchesTab(rootEl) &&
        fileUri(rootEl.getAttribute("data-active-file-uri")) &&
        ((rootEl = parsePositiveIntAttribute(rootEl, "data-active-line")), rootEl !== undefined)
      )
        return rootEl;
    }
    selection = selection?.anchorNode;
    if (
      (selection = (
        selection instanceof Element ? selection : (selection?.parentElement ?? null)
      )?.closest(".file-viewer-root [data-file-uri][data-line-number]")) &&
      matchesTab(selection.closest(".file-viewer-root")) &&
      fileUri(selection.getAttribute("data-file-uri")) &&
      ((selection = parsePositiveIntAttribute(selection, "data-line-number")),
      selection !== undefined)
    )
      return selection;
    selection = document.querySelectorAll(".file-viewer-root .code-line-active[data-line-number]");
    for (node = 0; node < selection.length; node++) {
      h = selection[node];
      if (
        matchesTab(h.closest(".file-viewer-root")) &&
        fileUri(h.getAttribute("data-file-uri")) &&
        ((h = parsePositiveIntAttribute(h, "data-line-number")), h !== undefined)
      )
        return h;
    }
  }
}
function useFlattenedDiffNodes(
  diffGroups,
  accordionStates,
  diffComputationsMap,
  resolvedDiffContents,
  commentsMap,
  draftBoxesMap,
  fileExpansionStates,
  draftComment,
  renderSideBySide
) {
  return React.useMemo(() => {
    var nodes = [];
    for (let group of diffGroups) {
      var fileUri = Object.entries(group.diffInfoMap).sort(
        ([, infoA], [, infoB]) => (infoB.isConflict ? 1 : 0) - (infoA.isConflict ? 1 : 0)
      );
      for (let [uri, diffInfo] of fileUri) {
        fileUri = uri;
        var comments = diffInfo;
        let diffBoxKey = makeDiffBoxKey(group.key, fileUri);
        nodes.push({
          type: "file_header",
          fileUri: fileUri,
          groupKey: String(group.key),
          key: `header:${diffBoxKey}`,
          diffStats: comments.diffStats,
          isConflict: comments.isConflict,
        });
        if (!(accordionStates[diffBoxKey] ?? false)) continue;
        comments = diffComputationsMap.get(diffBoxKey);
        if (!comments) {
          if ((comments = resolveNonTextDiffInfo(fileUri, resolvedDiffContents.get(diffBoxKey)))) {
            nodes.push({
              type: "non_text_diff",
              fileUri: fileUri,
              groupKey: String(group.key),
              key: `nontext:${diffBoxKey}`,
              ...comments,
            });
          }
          continue;
        }
        comments = buildDiffRenderRows(
          comments.processedDiff,
          fileExpansionStates[diffBoxKey] ?? {},
          renderSideBySide
        );
        let originalThreadsByLine = {},
          modifiedThreadsByLine = {},
          originalCommentsByLine = {},
          modifiedCommentsByLine = {},
          draftComments = [];
        draftBoxesMap[diffBoxKey]?.forEach((item) => {
          var startLine = item.lineNumber,
            endLine = item.lineNumber,
            textSelection = "",
            beforeText = "",
            afterText = "";
          if (draftComment) {
            startLine = draftComment.context.startLine;
            endLine = draftComment.context.endLine;
            textSelection = draftComment.context.textSelection;
            beforeText = draftComment.context.beforeText;
            afterText = draftComment.context.afterText;
          }
          draftComments.push({
            id: "__draft__",
            comment: "",
            diffSelectionInfo: {
              originalSelection:
                item.side === "original"
                  ? {
                      startLine: startLine,
                      endLine: endLine,
                      content: textSelection,
                    }
                  : undefined,
              modifiedSelection:
                item.side === "modified"
                  ? {
                      startLine: startLine,
                      endLine: endLine,
                      content: textSelection,
                    }
                  : undefined,
            },
            initialPositioning: {
              startLine: startLine,
              endLine: endLine,
              beforeText: beforeText,
              afterText: afterText,
              textSelection: textSelection,
            },
          });
        });
        [...(commentsMap[diffBoxKey] ?? []), ...draftComments].forEach((item) => {
          var originalSelection = item.diffSelectionInfo?.originalSelection,
            modifiedSelection = item.diffSelectionInfo?.modifiedSelection;
          if (originalSelection) {
            var lineNumber = originalSelection.startLine + 1;
            originalSelection = originalSelection.endLine;
            if (item.id !== "__draft__") {
              originalThreadsByLine[originalSelection] =
                originalThreadsByLine[originalSelection] ?? [];
              originalThreadsByLine[originalSelection].push(item);
            }
            for (; lineNumber <= originalSelection; lineNumber++) {
              originalCommentsByLine[lineNumber] = originalCommentsByLine[lineNumber] ?? [];
              originalCommentsByLine[lineNumber].push(item);
            }
          }
          if (modifiedSelection)
            for (
              lineNumber = modifiedSelection.startLine + 1,
                modifiedSelection = modifiedSelection.endLine,
                item.id !== "__draft__" &&
                  ((modifiedThreadsByLine[modifiedSelection] =
                    modifiedThreadsByLine[modifiedSelection] ?? []),
                  modifiedThreadsByLine[modifiedSelection].push(item));
              lineNumber <= modifiedSelection;
              lineNumber++
            ) {
              modifiedCommentsByLine[lineNumber] = modifiedCommentsByLine[lineNumber] ?? [];
              modifiedCommentsByLine[lineNumber].push(item);
            }
        });
        let map = new Map(),
          map2 = new Map(),
          set = new Set();
        draftBoxesMap[diffBoxKey]?.forEach((item) => {
          if (item.side === "original") {
            map.set(item.lineNumber, item);
          } else {
            map2.set(item.lineNumber, item);
          }
        });
        for (let row of comments) {
          if (row.type === "expansion_banner")
            nodes.push({
              type: "expansion_banner",
              fileUri: fileUri,
              groupKey: String(group.key),
              startLine: row.startModifiedLine ?? row.startOriginalLine,
              count: row.collapsedCount,
              key: `expand:${diffBoxKey}:${row.blockIndex}`,
              blockIndex: row.blockIndex,
              totalLines: row.totalLines,
            });
          else {
            nodes.push({
              type: "diff_row",
              fileUri: fileUri,
              groupKey: String(group.key),
              row: row,
              key: `row:${diffBoxKey}:${row.key}`,
              originalComments:
                row.originalLineNumber !== undefined
                  ? originalCommentsByLine[row.originalLineNumber]
                  : undefined,
              modifiedComments:
                row.modifiedLineNumber !== undefined
                  ? modifiedCommentsByLine[row.modifiedLineNumber]
                  : undefined,
            });
            if (row.originalLineNumber !== undefined) {
              if (
                (comments = originalThreadsByLine[row.originalLineNumber]) &&
                comments.length > 0
              ) {
                comments = comments.filter((item) => !set.has(item.id));
                if (comments.length > 0) {
                  comments.forEach((item) => {
                    set.add(item.id);
                  });
                  nodes.push({
                    type: "comment_thread",
                    fileUri: fileUri,
                    groupKey: String(group.key),
                    lineNumber: row.originalLineNumber,
                    side: "original",
                    comments: comments,
                    key: `thread:${diffBoxKey}:original:${row.originalLineNumber}`,
                  });
                }
              }
              if (map.get(row.originalLineNumber))
                nodes.push({
                  type: "comment_box",
                  fileUri: fileUri,
                  groupKey: String(group.key),
                  lineNumber: row.originalLineNumber,
                  side: "original",
                  key: `draft:${diffBoxKey}:original:${row.originalLineNumber}`,
                });
            }
            if (row.modifiedLineNumber !== undefined) {
              if (
                (comments = modifiedThreadsByLine[row.modifiedLineNumber]) &&
                comments.length > 0
              ) {
                comments = comments.filter((item) => !set.has(item.id));
                if (comments.length > 0) {
                  comments.forEach((item) => {
                    set.add(item.id);
                  });
                  nodes.push({
                    type: "comment_thread",
                    fileUri: fileUri,
                    groupKey: String(group.key),
                    lineNumber: row.modifiedLineNumber,
                    side: "modified",
                    comments: comments,
                    key: `thread:${diffBoxKey}:modified:${row.modifiedLineNumber}`,
                  });
                }
              }
              if (map2.get(row.modifiedLineNumber))
                nodes.push({
                  type: "comment_box",
                  fileUri: fileUri,
                  groupKey: String(group.key),
                  lineNumber: row.modifiedLineNumber,
                  side: "modified",
                  key: `draft:${diffBoxKey}:modified:${row.modifiedLineNumber}`,
                });
            }
          }
        }
      }
    }
    return nodes;
  }, [
    diffGroups,
    accordionStates,
    diffComputationsMap,
    resolvedDiffContents,
    commentsMap,
    draftBoxesMap,
    fileExpansionStates,
    draftComment,
    renderSideBySide,
  ]);
}
function useDiffComputations(diffItems, renderSideBySide, tokenizationService, ignoreWhitespace) {
  var dispatch = useDispatch(),
    diffComputationFeature = useFeatureManager().get("diffComputation") ?? feature2;
  React.useEffect(() => {
    var subscriptions = diffItems.flatMap((item) =>
      item.targeted && item.originalContents !== undefined && item.modifiedContents !== undefined
        ? [
            dispatch(
              api6.endpoints.getTokenizedLines.initiate({
                contents: item.originalContents,
                language: item.language,
                tokenizationService: tokenizationService,
              })
            ),
            dispatch(
              api6.endpoints.getTokenizedLines.initiate({
                contents: item.modifiedContents,
                language: item.language,
                tokenizationService: tokenizationService,
              })
            ),
            dispatch(
              api2.endpoints.getStringDiff.initiate({
                originalContents: item.originalContents,
                modifiedContents: item.modifiedContents,
                diffComputationFeature: diffComputationFeature,
                ignoreWhitespace: ignoreWhitespace,
              })
            ),
          ]
        : []
    );
    return () => {
      for (let subscription of subscriptions) subscription.unsubscribe();
    };
  }, [dispatch, tokenizationService, diffItems, diffComputationFeature, ignoreWhitespace]);
  var selector = useSelector(
      (state) => {
        var results = {};
        for (let entry of diffItems) {
          if (entry.originalContents === undefined || entry.modifiedContents === undefined)
            continue;
          let originalResult = api6.endpoints.getTokenizedLines.select({
              contents: entry.originalContents,
              language: entry.language,
              tokenizationService: tokenizationService,
            })(state),
            modifiedResult = api6.endpoints.getTokenizedLines.select({
              contents: entry.modifiedContents,
              language: entry.language,
              tokenizationService: tokenizationService,
            })(state),
            diffResult = api2.endpoints.getStringDiff.select({
              originalContents: entry.originalContents,
              modifiedContents: entry.modifiedContents,
              diffComputationFeature: diffComputationFeature,
              ignoreWhitespace: ignoreWhitespace,
            })(state),
            error = originalResult?.error ?? modifiedResult?.error ?? diffResult?.error;
          results[entry.key] = {
            originalTokens: originalResult?.data,
            modifiedTokens: modifiedResult?.data,
            diff: diffResult?.data,
            error: error ? formatErrorMessage(error) : undefined,
          };
        }
        return results;
      },
      (prev, next) => equalityFn(prev, next)
    ),
    ref = React.useRef(new Map());
  return React.useMemo(() => {
    var current = new Map(),
      prevMap = ref.current;
    for (let diffItem of diffItems) {
      let key = diffItem.key;
      var processedDiff = prevMap.get(key);
      let {
        originalTokens: originalTokens,
        modifiedTokens: modifiedTokens,
        diff: diff,
      } = selector[key] ?? {};
      if (originalTokens && modifiedTokens && diff) {
        if (
          processedDiff?.originalTokens === originalTokens &&
          processedDiff?.modifiedTokens === modifiedTokens &&
          processedDiff?.diff === diff &&
          processedDiff?.renderSideBySide === renderSideBySide
        ) {
          current.set(key, processedDiff);
        } else {
          processedDiff = processLineDiffBlocks(
            mapDiffHunksToTokens(diff, originalTokens, modifiedTokens),
            1,
            1,
            renderSideBySide
          );
          current.set(key, {
            originalTokens: originalTokens,
            modifiedTokens: modifiedTokens,
            diff: diff,
            processedDiff: processedDiff,
            renderSideBySide: renderSideBySide,
          });
        }
      } else {
        if (processedDiff) {
          current.set(key, processedDiff);
        }
      }
    }
    return (ref.current = current);
  }, [selector, renderSideBySide, diffItems]);
}
function useDiffScrollToTarget({
  flatNodes: flatNodes,
  fileToScrollTo: fileToScrollTo,
  triggerScroll: triggerScroll,
  activeCommentTarget: activeCommentTarget,
  rowVirtualizer: rowVirtualizer,
}) {
  var undefinedRef = React.useRef(undefined);
  React.useLayoutEffect(() => {
    if (fileToScrollTo || activeCommentTarget?.id)
      if (
        triggerScroll === undefined ||
        undefinedRef.current !== triggerScroll ||
        activeCommentTarget?.id
      ) {
        var targetIndex = -1,
          align = "start";
        if (activeCommentTarget?.id) {
          targetIndex = flatNodes.findIndex(
            (item) =>
              item.type === "comment_thread" &&
              item.comments.some((comment) => comment.id === activeCommentTarget.id)
          );
          if (targetIndex !== -1) {
            align = "center";
          }
        }
        if (targetIndex === -1 && fileToScrollTo) {
          let uriWithGroupKey = parseUriWithGroupKey(fileToScrollTo),
            lineRangeFragment = parseLineRangeFragment(fileToScrollTo);
          if (lineRangeFragment && lineRangeFragment.startLine !== undefined) {
            targetIndex = flatNodes.findIndex((item) => {
              if (
                item.type !== "diff_row" ||
                item.fileUri !== uriWithGroupKey.fileUri ||
                (uriWithGroupKey.groupKey && item.groupKey !== uriWithGroupKey.groupKey)
              )
                return false;
              item = item.row;
              var modifiedLineNumber =
                "modifiedLineNumber" in item ? item.modifiedLineNumber : undefined;
              return (
                ("originalLineNumber" in item ? item.originalLineNumber : undefined) ===
                  lineRangeFragment.startLine || modifiedLineNumber === lineRangeFragment.startLine
              );
            });
            if (targetIndex !== -1) {
              align = "center";
            }
          }
          if (targetIndex === -1 && uriWithGroupKey.groupKey) {
            targetIndex = flatNodes.findIndex(
              (item) =>
                item.fileUri === uriWithGroupKey.fileUri &&
                item.groupKey === uriWithGroupKey.groupKey &&
                item.type === "file_header"
            );
          }
          if (targetIndex === -1) {
            targetIndex = flatNodes.findIndex(
              (item) => item.fileUri === uriWithGroupKey.fileUri && item.type === "file_header"
            );
          }
        }
        if (targetIndex !== -1) {
          if (triggerScroll !== undefined) {
            undefinedRef.current = triggerScroll;
          }
          rowVirtualizer.scrollToIndex(targetIndex, {
            align: align,
          });
        }
      }
  }, [fileToScrollTo, triggerScroll, activeCommentTarget, flatNodes, rowVirtualizer]);
}
function buildFullDiffExpansionMap(modifiedLineNumber, fileExpansionState) {
  var fullExpansion = {},
    bannerByModifiedLine = new Map();
  modifiedLineNumber.processedDiff.forEach((item, blockIndex) => {
    if (item.type === "unchanged") {
      fullExpansion[blockIndex] = {
        top: item.lines.length,
        bottom: 0,
      };
      var expansion = fileExpansionState?.[blockIndex] ?? DEFAULT_DIFF_EXPANSION;
      if (!(item.lines.length <= expansion.top + expansion.bottom))
        for (
          let lineOffset = expansion.top;
          lineOffset < item.lines.length - expansion.bottom;
          lineOffset++
        )
          bannerByModifiedLine.set(item.startModifiedLine + lineOffset, {
            blockIndex: blockIndex,
            totalLines: item.lines.length,
          });
    }
  });
  return {
    fullExpansion: fullExpansion,
    bannerByModifiedLine: bannerByModifiedLine,
  };
}
function useDiffFindHighlights2({
  find: find,
  flatNodes: flatNodes,
  diffComputationsMap: diffComputationsMap,
  fileExpansionStates: fileExpansionStates,
  accordionStates: accordionStates,
  renderSideBySide: renderSideBySide,
  rowVirtualizer: rowVirtualizer,
  handleExpandAll: handleExpandAll,
  onToggle: onToggle,
}) {
  var isFindBarVisible = !!find?.isFindBarVisible,
    {
      findCells: findCells,
      findCorpus: findCorpus,
      findSegmentStarts: findSegmentStarts,
    } = React.useMemo(() => {
      var searchCorpusBuilder = createSearchCorpusBuilder(),
        push = searchCorpusBuilder.push;
      if (isFindBarVisible) {
        flatNodes.forEach((item, nodeIndex) => {
          if (item.type === "diff_row")
            for (var modifiedLineNumber of extractDiffRowSearchCells(item.row, nodeIndex))
              push({
                nodeIndex: nodeIndex,
                side: modifiedLineNumber.side,
                text: modifiedLineNumber.text,
              });
          else if (item.type === "expansion_banner") {
            var G = makeDiffBoxKey(item.groupKey, item.fileUri),
              H = diffComputationsMap.get(G)?.processedDiff[item.blockIndex];
            if (H && H.type === "unchanged")
              for (
                G = fileExpansionStates[G]?.[item.blockIndex] ?? DEFAULT_DIFF_EXPANSION,
                  modifiedLineNumber = G.top;
                modifiedLineNumber < H.lines.length - G.bottom;
                modifiedLineNumber++
              )
                push({
                  nodeIndex: nodeIndex,
                  side: "both",
                  text: joinTokenText(H.lines[modifiedLineNumber].tokens),
                  hidden: {
                    fileUri: item.fileUri,
                    groupKey: item.groupKey,
                    modifiedLineNumber: H.startModifiedLine + modifiedLineNumber,
                    block: {
                      blockIndex: item.blockIndex,
                      totalLines: item.totalLines,
                    },
                  },
                });
          } else if (item.type === "file_header") {
            let diffBoxKey = makeDiffBoxKey(item.groupKey, item.fileUri);
            if (
              !(accordionStates[diffBoxKey] ?? false) &&
              (modifiedLineNumber = diffComputationsMap.get(diffBoxKey))
            ) {
              let { fullExpansion: fullExpansion, bannerByModifiedLine: bannerByModifiedLine } =
                buildFullDiffExpansionMap(modifiedLineNumber, fileExpansionStates[diffBoxKey]);
              for (H of buildDiffRenderRows(
                modifiedLineNumber.processedDiff,
                fullExpansion,
                renderSideBySide
              ))
                for (G of extractDiffRowSearchCells(H, nodeIndex)) {
                  modifiedLineNumber =
                    G.side !== "original" && "modifiedLineNumber" in H
                      ? H.modifiedLineNumber
                      : undefined;
                  push({
                    nodeIndex: nodeIndex,
                    side: G.side,
                    text: G.text,
                    hidden: {
                      fileUri: item.fileUri,
                      groupKey: item.groupKey,
                      originalLineNumber:
                        G.side !== "modified" && "originalLineNumber" in H
                          ? H.originalLineNumber
                          : undefined,
                      modifiedLineNumber: modifiedLineNumber,
                      openFile: true,
                      block:
                        modifiedLineNumber !== undefined
                          ? bannerByModifiedLine.get(modifiedLineNumber)
                          : undefined,
                    },
                  });
                }
            }
          }
        });
      }
      var {
        cells: cells,
        corpus: corpus,
        segmentStarts: segmentStarts,
      } = searchCorpusBuilder.build();
      return {
        findCells: cells,
        findCorpus: corpus,
        findSegmentStarts: segmentStarts,
      };
    }, [
      flatNodes,
      isFindBarVisible,
      diffComputationsMap,
      fileExpansionStates,
      accordionStates,
      renderSideBySide,
    ]),
    ref = React.useRef(null),
    scrollToSegment = React.useCallback(
      (segmentIndex) => {
        if ((segmentIndex = findCells[segmentIndex]))
          if (segmentIndex.hidden) {
            segmentIndex = segmentIndex.hidden;
            var diffBoxKey = makeDiffBoxKey(segmentIndex.groupKey, segmentIndex.fileUri);
            ref.current = {
              fk: diffBoxKey,
              originalLineNumber: segmentIndex.originalLineNumber,
              modifiedLineNumber: segmentIndex.modifiedLineNumber,
            };
            if (segmentIndex.block) {
              handleExpandAll(
                segmentIndex.fileUri,
                segmentIndex.groupKey,
                segmentIndex.block.blockIndex,
                segmentIndex.block.totalLines
              );
            }
            if (segmentIndex.openFile) {
              onToggle(diffBoxKey);
            }
          } else
            rowVirtualizer.scrollToIndex(segmentIndex.nodeIndex, {
              align: "center",
            });
      },
      [findCells, rowVirtualizer, handleExpandAll, onToggle]
    ),
    findHighlights = useFindHighlights({
      corpus: findCorpus,
      segmentStarts: findSegmentStarts,
      find: find,
      scrollToSegment: scrollToSegment,
    });
  React.useLayoutEffect(() => {
    var pendingTarget = ref.current;
    if (pendingTarget) {
      var index = flatNodes.findIndex((item) => {
        if (
          item.type !== "diff_row" ||
          makeDiffBoxKey(item.groupKey, item.fileUri) !== pendingTarget.fk
        )
          return false;
        item = item.row;
        return pendingTarget.modifiedLineNumber !== undefined
          ? "modifiedLineNumber" in item &&
              item.modifiedLineNumber === pendingTarget.modifiedLineNumber
          : pendingTarget.originalLineNumber !== undefined &&
              "originalLineNumber" in item &&
              item.originalLineNumber === pendingTarget.originalLineNumber;
      });
      if (index !== -1) {
        ref.current = null;
        rowVirtualizer.scrollToIndex(index, {
          align: "center",
        });
      }
    }
  }, [flatNodes, rowVirtualizer]);
  return React.useMemo(
    () => groupFindHighlightsByKey(findHighlights, findCells, (cell) => cell.nodeIndex),
    [findHighlights, findCells]
  );
}
function useDiffStartCommentCallbacks(flatNodes, onStartComment) {
  var ref = React.useRef({
    onStartComment: onStartComment,
    map: new Map(),
  });
  return React.useMemo(() => {
    var prevMap = ref.current.onStartComment === onStartComment ? ref.current.map : undefined,
      map = new Map();
    for (let node of flatNodes) {
      let diffBoxKey = makeDiffBoxKey(node.groupKey, node.fileUri);
      if (map.has(diffBoxKey)) continue;
      let cachedCallback = prevMap?.get(diffBoxKey);
      if (cachedCallback) map.set(diffBoxKey, cachedCallback);
      else {
        let fileUri = node.fileUri,
          groupKey = node.groupKey;
        map.set(diffBoxKey, (n, p) => {
          onStartComment(fileUri, groupKey, n, p);
        });
      }
    }
    ref.current = {
      onStartComment: onStartComment,
      map: map,
    };
    return map;
  }, [flatNodes, onStartComment]);
}
function groupSplitTerminals(terminals, splitGroups) {
  var map = new Map();
  for (let terminal of terminals) {
    let groupId = splitGroups.get(terminal.terminalId);
    if (!groupId) continue;
    let groupTerminals = map.get(groupId);
    if (groupTerminals) {
      groupTerminals.push(terminal);
    } else {
      map.set(groupId, [terminal]);
    }
  }
  var set = new Set(),
    groupedTerminals = [];
  for (let currentTerminal of terminals) {
    if (set.has(currentTerminal.terminalId)) continue;
    let group = ((terminals = splitGroups.get(currentTerminal.terminalId)) &&
      map.get(terminals)) || [currentTerminal];
    if (group.length <= 1) {
      groupedTerminals.push({
        process: currentTerminal,
      });
      set.add(currentTerminal.terminalId);
    } else {
      group.forEach((item, index) => {
        groupedTerminals.push({
          process: item,
          splitRole: index === 0 ? "first" : index === group.length - 1 ? "last" : "middle",
        });
        set.add(item.terminalId);
      });
    }
  }
  return groupedTerminals;
}
export function useConversationTitle(conversationId) {
  return useSelector((state) =>
    conversationId ? selectTrajectoryTitle(state, conversationId) || "Untitled Conversation" : ""
  );
}
function useTerminalPanelState(conversationId, splitGroups, handleSplit, current) {
  var terminalStore = useTerminalStore(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    groupedTerminals = useConversationTerminalScope(conversationId),
    scope = isAuxPaneRedesignEnabled ? "conversation" : groupedTerminals,
    effectiveProjectId = useEffectiveProjectId(),
    { workspaceUri: workspaceUri, terminalAvailable: terminalAvailable } = useWorkspaceScope(
      conversationId || undefined
    ),
    envKey = isAuxPaneRedesignEnabled ? workspaceUri : undefined,
    isProjectScope = scope === "project",
    setScope = isProjectScope ? undefined : conversationId,
    u = isProjectScope ? (effectiveProjectId ?? "") : undefined;
  groupedTerminals = useConversationTerminals(setScope);
  setScope = useConversationActiveTerminalId(setScope);
  var splitTerminal = useProjectTerminals(u);
  u = useProjectActiveTerminalId(u);
  var listTerminals = useListTerminals({
      conversationId: conversationId,
      envKey: envKey,
    }),
    scopedTerminals = isProjectScope ? splitTerminal : groupedTerminals,
    terminals = React.useMemo(
      () => (isAuxPaneRedesignEnabled ? (terminalAvailable ? listTerminals : []) : scopedTerminals),
      [isAuxPaneRedesignEnabled, scopedTerminals, listTerminals, terminalAvailable]
    ),
    activeTerminalId = isProjectScope ? u : setScope,
    activeTerminal = React.useMemo(
      () =>
        terminals.find((item) => item.terminalId === activeTerminalId) ??
        (terminals.length > 0 ? terminals[0] : null),
      [terminals, activeTerminalId]
    );
  groupedTerminals = React.useMemo(() => {
    if (!isProjectScope) return null;
    var standaloneTerminals = [],
      conversationGroups = new Map();
    for (let terminal of terminals)
      if (terminal.conversationId && terminal.conversationId !== "") {
        let group = conversationGroups.get(terminal.conversationId);
        if (!group) {
          group = [];
          conversationGroups.set(terminal.conversationId, group);
        }
        group.push(terminal);
      } else standaloneTerminals.push(terminal);
    return {
      standaloneTerminals: standaloneTerminals,
      conversationGroups: conversationGroups,
    };
  }, [isProjectScope, terminals]);
  var [isCreating, setIsCreating] = React.useState(false),
    ref = React.useRef(false);
  u = React.useMemo(
    () => getPendingCreateProvider(terminalStore, conversationId || "", "new"),
    [terminalStore, conversationId]
  );
  u = useStoreState(u);
  var recordError = useRecordError(),
    { logEvent: logEvent } = useLogEvent(),
    setActiveTerminalId = React.useCallback(
      (terminalId) => {
        switch (scope) {
          case "project":
            setProjectActiveTerminalId(terminalStore, effectiveProjectId ?? "", terminalId);
            break;
          case "conversation":
            terminalStore.setActiveTerminalId(conversationId, terminalId);
        }
      },
      [terminalStore, conversationId, scope, effectiveProjectId]
    );
  setScope = React.useCallback(
    (scope) => {
      terminalStore.setScope(conversationId, scope);
      logEvent(analyticsEvents.TERMINAL_SCOPE_CHANGED, {
        extra: {
          conversationId: conversationId,
          scope: scope,
        },
      });
    },
    [terminalStore, conversationId, logEvent]
  );
  var createTerminal2 = useCreateTerminal(conversationId || ""),
    createTerminal = React.useCallback(
      async (sourceTerminal) => {
        let targetConversationId = sourceTerminal
          ? (sourceTerminal.conversationId ?? "")
          : conversationId || "";
        if (
          ref.current ||
          (terminalStore.pendingCreateProviders
            .get(`${sourceTerminal ? "split" : "new"}:${targetConversationId}`)
            ?.getState() ??
            false)
        )
          return null;
        ref.current = true;
        setIsCreating(true);
        try {
          return await (sourceTerminal
            ? terminalStore.splitTerminal(sourceTerminal)
            : createTerminal2());
        } finally {
          undefined;
          ref.current = false;
          setIsCreating(false);
        }
      },
      [createTerminal2, conversationId, terminalStore]
    );
  splitTerminal = React.useCallback(
    async (requestedTerminalId) => {
      var targetTerminalId = requestedTerminalId ?? activeTerminalId ?? activeTerminal?.terminalId;
      requestedTerminalId = targetTerminalId
        ? terminals.find((item) => item.terminalId === targetTerminalId)
        : undefined;
      return createTerminal(requestedTerminalId);
    },
    [createTerminal, activeTerminalId, activeTerminal, terminals]
  );
  var deleteTerminal = React.useCallback(
      (T) => {
        closeTerminalProcess(terminalStore, T);
      },
      [terminalStore]
    ),
    ref2 = React.useRef(createTerminal);
  React.useEffect(() => {
    ref2.current = createTerminal;
  }, [createTerminal]);
  React.useEffect(() => {
    var disposable = terminalStore.createTerminalEvents.event((event) => {
      if (event.conversationId === conversationId) {
        ref2.current();
      }
    });
    return () => {
      disposable.dispose();
    };
  }, [terminalStore, conversationId]);
  var isTerminalWorkspaceLoaded = useIsTerminalWorkspaceLoaded(envKey),
    isConversationTerminalsLoaded = useIsConversationTerminalsLoaded(conversationId),
    isLoaded = isTerminalWorkspaceLoaded && (!conversationId || isConversationTerminalsLoaded);
  useLoadAndWatchTerminals(conversationId, envKey, isAuxPaneRedesignEnabled && terminalAvailable);
  React.useEffect(() => {
    if (isAuxPaneRedesignEnabled && terminalAvailable && isLoaded) {
      var scopeKey = `conversation:${conversationId || envKey || ""}`;
      if (
        getScopedTerminals(terminalStore, {
          conversationId: conversationId,
          envKey: envKey,
        }).length > 0
      ) {
        terminalStore.autoCreatedScopes.delete(scopeKey);
      } else {
        if (!(terminalStore.autoCreatedScopes.has(scopeKey) || ref.current)) {
          terminalStore.autoCreatedScopes.add(scopeKey);
          ref2.current().then((result) => {
            if (!result) {
              terminalStore.autoCreatedScopes.delete(scopeKey);
            }
          });
        }
      }
    }
  }, [
    isAuxPaneRedesignEnabled,
    terminalAvailable,
    conversationId,
    envKey,
    isLoaded,
    terminalStore,
  ]);
  var ref3 = React.useRef(current);
  ref3.current = current;
  React.useEffect(() => {
    var cancelled = false,
      targetScopeKey =
        scope === "project"
          ? `project:${effectiveProjectId ?? ""}`
          : `conversation:${conversationId}`,
      autoCreateTerminal = () => {
        if (!(terminalStore.autoCreatedScopes.has(targetScopeKey) || ref.current)) {
          terminalStore.autoCreatedScopes.add(targetScopeKey);
          ref2.current().then((result) => {
            if (!(result || cancelled)) {
              terminalStore.autoCreatedScopes.delete(targetScopeKey);
            }
          });
        }
      },
      trySelectTargetTerminal = (terminalList) => {
        if (splitGroups === undefined) return false;
        ref3.current?.();
        if (!terminalList.some((item) => item.terminalId === splitGroups)) return false;
        setActiveTerminalId(splitGroups);
        return true;
      };
    if (isAuxPaneRedesignEnabled) {
      if (terminalAvailable && isLoaded) {
        var loadedTerminals = getScopedTerminals(terminalStore, {
          conversationId: conversationId,
          envKey: envKey,
        });
        if (loadedTerminals.length > 0) {
          if (!trySelectTargetTerminal(loadedTerminals)) {
            setActiveTerminalId(activeTerminalId ?? loadedTerminals[0].terminalId);
          }
        }
      }
    } else if (isTerminalScopeLoaded(terminalStore, scope, conversationId, effectiveProjectId)) {
      loadedTerminals =
        scope === "project"
          ? getProjectTerminals(terminalStore, effectiveProjectId ?? "")
          : getConversationTerminals(terminalStore, conversationId);
      if (loadedTerminals.length > 0) {
        terminalStore.autoCreatedScopes.delete(targetScopeKey);
        if (!trySelectTargetTerminal(loadedTerminals))
          setActiveTerminalId(activeTerminalId ?? loadedTerminals[0].terminalId);
      } else autoCreateTerminal();
    } else {
      setActiveTerminalId(null);
      if (handleSplit?.listProcesses)
        (async () => {
          try {
            switch (scope) {
              case "project":
                var U = effectiveProjectId ?? "";
                let projectProcesses = await handleSplit.listProcesses(
                  undefined,
                  U || undefined,
                  undefined,
                  terminalStore.heldProcess
                );
                if (cancelled) return;
                hydrateProjectTerminals(terminalStore, U, projectProcesses, conversationId);
                break;
              case "conversation":
                if (effectiveProjectId && !terminalStore.loadedProjects.has(effectiveProjectId)) {
                  U = await handleSplit.listProcesses(
                    undefined,
                    effectiveProjectId,
                    undefined,
                    terminalStore.heldProcess
                  );
                  if (cancelled) return;
                  hydrateProjectTerminals(terminalStore, effectiveProjectId, U, conversationId);
                } else if (conversationId !== "") {
                  let conversationProcesses = await handleSplit.listProcesses(
                    conversationId,
                    undefined,
                    undefined,
                    terminalStore.heldProcess
                  );
                  if (cancelled) return;
                  syncConversationTerminals(terminalStore, conversationId, conversationProcesses);
                } else syncConversationTerminals(terminalStore, "", []);
            }
            let restoredTerminals =
              scope === "project"
                ? getProjectTerminals(terminalStore, effectiveProjectId ?? "")
                : getConversationTerminals(terminalStore, conversationId);
            if (restoredTerminals.length > 0) {
              terminalStore.autoCreatedScopes.delete(targetScopeKey);
              if (!trySelectTargetTerminal(restoredTerminals)) {
                setActiveTerminalId(restoredTerminals[0].terminalId);
              }
            } else {
              autoCreateTerminal();
            }
          } catch (error) {
            undefined;
            if (!cancelled) {
              recordError(uiErrorIds.TERMINAL_RESTORE_FAILED, error);
            }
          }
        })();
      else autoCreateTerminal();
      return () => {
        cancelled = true;
      };
    }
  }, [
    conversationId,
    splitGroups,
    handleSplit,
    terminalStore,
    activeTerminalId,
    scope,
    setActiveTerminalId,
    effectiveProjectId,
    recordError,
    isAuxPaneRedesignEnabled,
    terminalAvailable,
    envKey,
    isLoaded,
  ]);
  return {
    terminals: terminals,
    activeTerminal: activeTerminal,
    activeTerminalId: activeTerminalId,
    groupedTerminals: groupedTerminals,
    scope: scope,
    setScope: setScope,
    isCreating: isCreating || u,
    createTerminal: createTerminal,
    splitTerminal: splitTerminal,
    deleteTerminal: deleteTerminal,
    setActiveTerminalId: setActiveTerminalId,
  };
}
function getTerminalSelectionPopupWidth(options) {
  if (!options.hasSideQuestion) return 100;
  var primaryWidth = 85;
  if (options.shortcutLabel) {
    primaryWidth = 120;
  }
  var sideQuestionWidth = 105;
  if (options.sideQuestionShortcutLabel) {
    sideQuestionWidth = options.isMobileLayout ? 180 : 155;
  } else {
    if (options.isMobileLayout) {
      sideQuestionWidth = 120;
    }
  }
  return primaryWidth + sideQuestionWidth;
}
function createTerminalContextScopeItem(terminal, selectionContent) {
  return create(codeiumCommonPb.ContextScopeItemSchema, {
    scopeItem: {
      case: "terminal",
      value: create(codeiumCommonPb.TerminalScopeItemSchema, {
        processId: String(terminal.terminalId),
        name: terminal.title || "terminal",
        selectionContent: selectionContent,
      }),
    },
  });
}
function startEchoSettleTimer(echoState) {
  echoState.reset();
  if (!echoState.typedWhileSettling) {
    echoState.typedWhileSettling = echoState.settling;
  }
  echoState.settling = true;
  clearTimeout(echoState.settleTimer);
  echoState.settleTimer = setTimeout(
    () => {
      clearEchoSettleTimer(echoState);
    },
    Math.min(Math.max(2 * echoState.echoMs, 250), 2e3)
  );
}
function clearEchoSettleTimer(echoState) {
  echoState.settling = false;
  echoState.typedWhileSettling = false;
  clearTimeout(echoState.settleTimer);
  echoState.settleTimer = undefined;
}
function equalCellFg(cellA, cellB) {
  return (
    cellA.getFgColorMode() === cellB.getFgColorMode() && cellA.getFgColor() === cellB.getFgColor()
  );
}
function equalCellBg(cellA, cellB) {
  return (
    cellA.getBgColorMode() === cellB.getBgColorMode() && cellA.getBgColor() === cellB.getBgColor()
  );
}
function equalCellFlags(cellA, cellB) {
  return (
    cellA.isInverse() === cellB.isInverse() &&
    cellA.isBold() === cellB.isBold() &&
    cellA.isUnderline() === cellB.isUnderline() &&
    cellA.isOverline() === cellB.isOverline() &&
    cellA.isBlink() === cellB.isBlink() &&
    cellA.isInvisible() === cellB.isInvisible() &&
    cellA.isItalic() === cellB.isItalic() &&
    cellA.isDim() === cellB.isDim() &&
    cellA.isStrikethrough() === cellB.isStrikethrough()
  );
}
function computeCellSgrCodes(cell, _cursorStyle) {
  var codes = [],
    fgChanged = !equalCellFg(cell, _cursorStyle),
    bgChanged = !equalCellBg(cell, _cursorStyle),
    flagsChanged = !equalCellFlags(cell, _cursorStyle);
  if (fgChanged || bgChanged || flagsChanged) {
    if (cell.isAttributeDefault()) {
      if (!_cursorStyle.isAttributeDefault()) codes.push(0);
    } else {
      if (fgChanged) {
        fgChanged = cell.getFgColor();
        if (cell.isFgRGB())
          codes.push(38, 2, (fgChanged >>> 16) & 255, (fgChanged >>> 8) & 255, fgChanged & 255);
        else if (cell.isFgPalette()) {
          if (fgChanged >= 16) codes.push(38, 5, fgChanged);
          else codes.push(fgChanged & 8 ? 90 + (fgChanged & 7) : 30 + (fgChanged & 7));
        } else codes.push(39);
      }
      if (bgChanged) {
        bgChanged = cell.getBgColor();
        if (cell.isBgRGB())
          codes.push(48, 2, (bgChanged >>> 16) & 255, (bgChanged >>> 8) & 255, bgChanged & 255);
        else if (cell.isBgPalette()) {
          if (bgChanged >= 16) codes.push(48, 5, bgChanged);
          else codes.push(bgChanged & 8 ? 100 + (bgChanged & 7) : 40 + (bgChanged & 7));
        } else codes.push(49);
      }
      if (flagsChanged) {
        if (cell.isInverse() !== _cursorStyle.isInverse()) codes.push(cell.isInverse() ? 7 : 27);
        if (cell.isBold() !== _cursorStyle.isBold()) codes.push(cell.isBold() ? 1 : 22);
        if (cell.isUnderline() !== _cursorStyle.isUnderline())
          codes.push(cell.isUnderline() ? 4 : 24);
        if (cell.isOverline() !== _cursorStyle.isOverline())
          codes.push(cell.isOverline() ? 53 : 55);
        if (cell.isBlink() !== _cursorStyle.isBlink()) codes.push(cell.isBlink() ? 5 : 25);
        if (cell.isInvisible() !== _cursorStyle.isInvisible())
          codes.push(cell.isInvisible() ? 8 : 28);
        if (cell.isItalic() !== _cursorStyle.isItalic()) codes.push(cell.isItalic() ? 3 : 23);
        if (cell.isDim() !== _cursorStyle.isDim()) codes.push(cell.isDim() ? 2 : 22);
        if (cell.isStrikethrough() !== _cursorStyle.isStrikethrough())
          codes.push(cell.isStrikethrough() ? 9 : 29);
      }
    }
  }
  return codes;
}
function mapStringOffsetToTerminalCell(_terminal, row, startCol, offset) {
  _terminal = _terminal.buffer.active;
  for (var nullCell = _terminal.getNullCell(), col = startCol; offset;) {
    startCol = getTerminalBufferLine(_terminal, row);
    if (!startCol) return [-1, -1];
    for (; col < startCol.length; ++col) {
      startCol.getCell(col, nullCell);
      var chars = nullCell.getChars();
      if (nullCell.getWidth()) {
        offset -= chars.length || 1;
        if (
          col === startCol.length - 1 &&
          chars === "" &&
          (chars = getTerminalBufferLine(_terminal, row + 1)) &&
          chars.isWrapped
        ) {
          chars.getCell(0, nullCell);
          if (nullCell.getWidth() === 2) {
            offset += 1;
          }
        }
      }
      if (offset < 0) return [row, col];
    }
    row++;
    col = 0;
  }
  return [row, col];
}
function JSC$17941__handler(a, targetUrl) {
  windowOpen(window, trySanitizeUrl(targetUrl), "noopener");
}
function isCursorOnPasswordPrompt(terminal) {
  terminal = terminal.buffer.active;
  if (terminal.type === "alternate") return false;
  for (
    var lineIndex = terminal.baseY + terminal.cursorY,
      lineText =
        getTerminalBufferLine(terminal, lineIndex)?.translateToString(true, 0, terminal.cursorX) ??
        "";
    lineIndex > 0 && getTerminalBufferLine(terminal, lineIndex)?.isWrapped;
  ) {
    lineIndex--;
    lineText =
      (getTerminalBufferLine(terminal, lineIndex)?.translateToString(false) ?? "") + lineText;
  }
  return PASSWORD_PROMPT_REGEX.test(lineText);
}
function useTerminalSplitPaneSizes(paneIds, groupId) {
  var terminalStore = useTerminalStore(),
    containerRef = React.useRef(null),
    handleDividerPointerDown = React.useCallback(
      () => (groupId ? terminalStore.paneSizesByGroup.get(groupId) : undefined) ?? [],
      [terminalStore, groupId]
    ),
    [sizes, setSizes] = React.useState(handleDividerPointerDown),
    updateSizes = React.useCallback(
      (newSizes) => {
        setSizes(newSizes);
        if (groupId) {
          terminalStore.paneSizesByGroup.set(groupId, newSizes);
        }
      },
      [terminalStore, groupId]
    ),
    resizePaneBy = useJsonStableMemo(paneIds),
    [prevPaneIds, setPrevPaneIds] = React.useState(resizePaneBy);
  if (prevPaneIds !== resizePaneBy) {
    setPrevPaneIds(resizePaneBy);
    setSizes(handleDividerPointerDown());
  }
  var paneSizePcts = React.useMemo(
    () => (sizes.length === paneIds.length ? sizes : paneIds.map(() => 100 / paneIds.length)),
    [sizes, paneIds]
  );
  handleDividerPointerDown = React.useCallback(
    (dividerIndex, event) => {
      var container = containerRef.current;
      if (container) {
        event.preventDefault();
        var currentTarget = event.currentTarget;
        currentTarget.setPointerCapture(event.pointerId);
        var clientX = event.clientX,
          width = container.getBoundingClientRect().width || 1,
          startSizes = [...paneSizePcts],
          combinedPct = startSizes[dividerIndex] + startSizes[dividerIndex + 1],
          handlePointerMove = (moveEvent) => {
            moveEvent = Math.min(
              Math.max(
                startSizes[dividerIndex] + ((moveEvent.clientX - clientX) / width) * 100,
                10
              ),
              combinedPct - 10
            );
            var updatedSizes = [...startSizes];
            updatedSizes[dividerIndex] = moveEvent;
            updatedSizes[dividerIndex + 1] = combinedPct - moveEvent;
            updateSizes(updatedSizes);
          },
          handlePointerUp = () => {
            currentTarget.removeEventListener("pointermove", handlePointerMove);
            currentTarget.removeEventListener("pointerup", handlePointerUp);
            currentTarget.removeEventListener("pointercancel", handlePointerUp);
          };
        currentTarget.addEventListener("pointermove", handlePointerMove);
        currentTarget.addEventListener("pointerup", handlePointerUp);
        currentTarget.addEventListener("pointercancel", handlePointerUp);
      }
    },
    [paneSizePcts, updateSizes]
  );
  resizePaneBy = React.useCallback(
    (paneIndex, deltaPct) => {
      var nextSizes = [...paneSizePcts],
        pairTotalPct = nextSizes[paneIndex] + nextSizes[paneIndex + 1];
      deltaPct = Math.min(Math.max(nextSizes[paneIndex] + deltaPct, 10), pairTotalPct - 10);
      nextSizes[paneIndex] = deltaPct;
      nextSizes[paneIndex + 1] = pairTotalPct - deltaPct;
      updateSizes(nextSizes);
    },
    [paneSizePcts, updateSizes]
  );
  return {
    containerRef: containerRef,
    paneSizePcts: paneSizePcts,
    handleDividerPointerDown: handleDividerPointerDown,
    resizePaneBy: resizePaneBy,
  };
}
export function getMcpAppFrameKey(target) {
  switch (target.kind) {
    case "auxPaneTab":
      return `${getPanelScopeKey(target.panelScope)}|${target.tabId}`;
    case "global":
      return `global:${encodeURIComponent(target.serverName)}/${encodeURIComponent(target.toolName)}`;
  }
}
export function useFocusTrap(
  isActive,
  containerRef,
  enabled = true,
  trapKeyboard = true,
  autoFocus = true
) {
  var activeElementRef = React.useRef(null);
  React.useEffect(() => {
    if (enabled) {
      if (isActive) {
        activeElementRef.current = document.activeElement;
      } else {
        if (activeElementRef.current) {
          if (!(
            (document.activeElement &&
              document.activeElement !== document.body &&
              !containerRef.current?.contains(document.activeElement)) ||
            !document.hasFocus()
          )) {
            activeElementRef.current.focus();
          }
          activeElementRef.current = null;
        }
      }
    }
  }, [isActive, containerRef, enabled]);
  React.useEffect(() => {
    if (enabled && isActive && containerRef.current) {
      var timeoutId = setTimeout(() => {
          if (
            autoFocus &&
            document.hasFocus() &&
            containerRef.current &&
            !containerRef.current.contains(document.activeElement)
          ) {
            let autoFocusElement = containerRef.current.querySelector('[data-autofocus="true"]');
            if (autoFocusElement) {
              autoFocusElement.focus({
                preventScroll: true,
              });
            } else {
              if (containerRef.current.getAttribute("data-autofocus") === "true") {
                containerRef.current.focus({
                  preventScroll: true,
                });
              } else {
                containerRef.current
                  .querySelector(
                    'a[href]:not([tabindex^="-"]), button:not([disabled]):not([tabindex^="-"]), input:not([disabled]):not([tabindex^="-"]), select:not([disabled]):not([tabindex^="-"]), textarea:not([disabled]):not([tabindex^="-"]), [tabindex]:not([disabled]):not([tabindex^="-"]), [role="button"]:not([tabindex^="-"]):not([aria-disabled="true"]), [role="textbox"]:not([tabindex^="-"]):not([aria-disabled="true"]), [contenteditable]:not([contenteditable="false"]):not([tabindex^="-"])'
                  )
                  ?.focus({
                    preventScroll: true,
                  });
              }
            }
          }
        }, 0),
        container = containerRef.current,
        handleKeyDown = (event) => {
          if (containerRef.current && isActive)
            if (event.key === "Escape") activeElementRef.current?.focus();
            else if (
              containerRef.current.contains(document.activeElement) &&
              (event.key === "Tab" || event.key === "ArrowDown" || event.key === "ArrowUp") &&
              ((event.key !== "ArrowDown" && event.key !== "ArrowUp") ||
                !document.activeElement ||
                !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) ||
                document.activeElement.closest("[data-arrow-nav]"))
            ) {
              var focusableElements = Array.from(
                containerRef.current.querySelectorAll(
                  'a[href]:not([tabindex^="-"]), button:not([disabled]):not([tabindex^="-"]), input:not([disabled]):not([tabindex^="-"]), select:not([disabled]):not([tabindex^="-"]), textarea:not([disabled]):not([tabindex^="-"]), [tabindex]:not([disabled]):not([tabindex^="-"]), [role="button"]:not([tabindex^="-"]):not([aria-disabled="true"]), [role="textbox"]:not([tabindex^="-"]):not([aria-disabled="true"]), [contenteditable]:not([contenteditable="false"]):not([tabindex^="-"])'
                )
              );
              if (focusableElements.length !== 0) {
                var firstElement = focusableElements[0],
                  lastElement = focusableElements[focusableElements.length - 1];
                event.stopPropagation();
                if (event.key === "Tab") {
                  if (event.shiftKey && document.activeElement === firstElement) {
                    lastElement.focus();
                    event.preventDefault();
                  } else if (!(event.shiftKey || document.activeElement !== lastElement)) {
                    firstElement.focus();
                    event.preventDefault();
                  }
                } else {
                  let currentIndex = focusableElements.indexOf(document.activeElement);
                  if (event.key === "ArrowDown") {
                    if (currentIndex === -1 || currentIndex === focusableElements.length - 1) {
                      firstElement.focus();
                    } else {
                      focusableElements[currentIndex + 1].focus();
                    }
                    event.preventDefault();
                  } else {
                    if (event.key === "ArrowUp") {
                      if (currentIndex === -1 || currentIndex === 0) {
                        lastElement.focus();
                      } else {
                        focusableElements[currentIndex - 1].focus();
                      }
                      event.preventDefault();
                    }
                  }
                }
              }
            }
        };
      if (trapKeyboard) {
        container.addEventListener("keydown", handleKeyDown);
      }
      return () => {
        clearTimeout(timeoutId);
        if (trapKeyboard) {
          container.removeEventListener("keydown", handleKeyDown);
        }
      };
    }
  }, [isActive, containerRef, enabled, trapKeyboard, autoFocus]);
}
export function useFindHighlights2({
  textNodes: textNodes,
  nodeOffsets: nodeOffsets,
  containerRef: containerRef,
  enabled = true,
}) {
  var {
      matches: matches,
      currentMatchIndex: currentMatchIndex,
      scrollTrigger: scrollTrigger,
    } = useFindContext(),
    ref = React.useRef(textNodes),
    ref2 = React.useRef(nodeOffsets);
  ref.current = textNodes;
  ref2.current = nodeOffsets;
  var ref3 = React.useRef(currentMatchIndex),
    ref4 = React.useRef(matches);
  ref3.current = currentMatchIndex;
  ref4.current = matches;
  var allRef = React.useRef(null),
    currentRef = React.useRef(null),
    ref5 = React.useRef([]),
    ref6 = React.useRef(null),
    ref7 = React.useRef(-1),
    ref8 = React.useRef(0),
    ref9 = React.useRef(-1);
  React.useEffect(() => {
    if (enabled && typeof Highlight !== "undefined" && "highlights" in CSS) {
      var highlights = acquireFindHighlights();
      allRef.current = highlights.all;
      currentRef.current = highlights.current;
      return () => {
        for (let range of ref5.current) {
          if (range) {
            highlights.all.delete(range);
            highlights.current.delete(range);
          }
        }
        ref5.current = [];
        allRef.current = null;
        currentRef.current = null;
        releaseFindHighlights();
      };
    }
  }, [enabled]);
  React.useEffect(() => {
    ref6.current?.abort();
    if (
      enabled &&
      ((ref7.current = -1),
      (ref9.current = -1),
      typeof Highlight !== "undefined" && "highlights" in CSS)
    ) {
      var all = allRef.current,
        current2 = currentRef.current;
      if (all && current2) {
        for (let prevRange of ref5.current) {
          if (prevRange) {
            all.delete(prevRange);
            current2.delete(prevRange);
          }
        }
        if (matches.length === 0) ref5.current = [];
        else {
          var current = Array(matches.length).fill(null);
          ref5.current = current;
          var abortController = new AbortController();
          ref6.current = abortController;
          var batchStart = 0,
            retryCount = 0,
            processBatch = () => {
              if (!abortController.signal.aborted) {
                var currentTextNodes = ref.current,
                  currentNodeOffsets = ref2.current;
                if (currentTextNodes.length === 0 || currentNodeOffsets.length === 0) {
                  if (++retryCount < 60) requestAnimationFrame(processBatch);
                } else {
                  var batchEnd = Math.min(batchStart + 500, matches.length);
                  for (let L = batchStart; L < batchEnd; L++) {
                    let match = matches[L];
                    try {
                      let rangeFromNodeOffsets = createRangeFromNodeOffsets(
                        currentTextNodes,
                        currentNodeOffsets,
                        match.startIdx,
                        match.endIdx
                      );
                      current[L] = rangeFromNodeOffsets;
                      if (L === ref3.current) {
                        current2.add(rangeFromNodeOffsets);
                      } else {
                        all.add(rangeFromNodeOffsets);
                      }
                    } catch {}
                  }
                  batchStart = batchEnd;
                  if (batchStart < matches.length) {
                    requestAnimationFrame(processBatch);
                  }
                }
              }
            };
          requestAnimationFrame(processBatch);
          return () => {
            abortController.abort();
            if (allRef.current && currentRef.current)
              for (let createdRange of current) {
                if (createdRange) {
                  allRef.current.delete(createdRange);
                  currentRef.current.delete(createdRange);
                }
              }
            ref5.current = [];
          };
        }
      }
    }
  }, [matches, enabled]);
  React.useEffect(() => {
    if (enabled) {
      var all = allRef.current,
        current = currentRef.current,
        ranges = ref5.current;
      if (all && current && ranges.length !== 0) {
        var prevIndex = ref9.current;
        if (prevIndex >= 0 && prevIndex < ranges.length && (prevIndex = ranges[prevIndex])) {
          current.delete(prevIndex);
          all.add(prevIndex);
        }
        if (
          currentMatchIndex >= 0 &&
          currentMatchIndex < ranges.length &&
          (ranges = ranges[currentMatchIndex])
        ) {
          all.delete(ranges);
          current.add(ranges);
        }
        ref9.current = currentMatchIndex;
      }
    }
  }, [currentMatchIndex, enabled]);
  React.useEffect(() => {
    if (enabled) {
      var currentMatches = ref4.current;
      if (
        currentMatchIndex < 0 ||
        currentMatchIndex >= currentMatches.length ||
        !containerRef.current
      )
        ref7.current = -1;
      else {
        var triggerChanged = ref8.current !== scrollTrigger;
        ref8.current = scrollTrigger;
        if (triggerChanged || ref7.current !== currentMatchIndex) {
          ref7.current = currentMatchIndex;
          currentMatches = currentMatches[currentMatchIndex];
          try {
            let targetRange = ref5.current[currentMatchIndex];
            if (!targetRange) {
              let latestTextNodes = ref.current,
                latestNodeOffsets = ref2.current;
              if (latestTextNodes.length === 0 || latestNodeOffsets.length === 0) return;
              targetRange = createRangeFromNodeOffsets(
                latestTextNodes,
                latestNodeOffsets,
                currentMatches.startIdx,
                currentMatches.endIdx
              );
            }
            a: {
              var startContainer = targetRange.startContainer;
              if (startContainer)
                for (
                  var ancestor =
                    startContainer instanceof HTMLElement
                      ? startContainer
                      : startContainer.parentElement;
                  ancestor;
                ) {
                  let overflowY = window.getComputedStyle(ancestor).overflowY;
                  if (
                    (overflowY === "auto" || overflowY === "scroll") &&
                    ancestor.scrollHeight > ancestor.clientHeight
                  ) {
                    var scrollContainer = ancestor;
                    break a;
                  }
                  ancestor = ancestor.parentElement;
                }
              scrollContainer = null;
            }
            let targetContainer = scrollContainer ?? containerRef.current;
            if (targetContainer) {
              let relativeScrollTop = getRelativeScrollTop(targetRange, targetContainer);
              targetContainer.scrollTo({
                top: relativeScrollTop - 100,
                behavior: "instant",
              });
            }
          } catch {}
        }
      }
    }
  }, [currentMatchIndex, containerRef, scrollTrigger, enabled]);
}
function getSelectionStartOffset(textNodes, nodeOffsets) {
  var selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;
  selection = selection.getRangeAt(0);
  if (selection.collapsed) return null;
  textNodes = textNodes.indexOf(selection.startContainer);
  return textNodes === -1 ? null : nodeOffsets[textNodes] + selection.startOffset;
}
export function useFindMatches({
  containerRef: containerRef,
  enabled = true,
  disabledRef: disabledRef,
}) {
  var {
      isFindBarVisible: isFindBarVisible,
      options: options,
      searchTerm: searchTerm,
      setMatches: setMatches,
      maxMatches: maxMatches,
    } = useFindContext(),
    searchRegExp = React.useMemo(
      () => createSearchRegExp(searchTerm, options),
      [searchTerm, options]
    ),
    [domVersion, setDomVersion] = React.useState(0),
    ref = React.useRef(null);
  React.useEffect(() => {
    if (enabled && isFindBarVisible && containerRef.current) {
      var mutationObserver = new MutationObserver((mutations) => {
        if (
          !mutations.every((item) => {
            item = item.target;
            return (
              item.closest?.("[data-find-ignore]") ||
              (item.nodeType === Node.TEXT_NODE &&
                item.parentElement?.closest("[data-find-ignore]"))
            );
          })
        ) {
          if (ref.current !== null) {
            clearTimeout(ref.current);
          }
          ref.current = safeWindow.setTimeout(() => {
            setDomVersion((prev) => prev + 1);
            ref.current = null;
          }, 300);
        }
      });
      mutationObserver.observe(containerRef.current, {
        childList: true,
        subtree: true,
        characterData: true,
      });
      return () => {
        mutationObserver.disconnect();
        if (ref.current !== null) {
          clearTimeout(ref.current);
        }
      };
    }
  }, [isFindBarVisible, containerRef, enabled]);
  var {
      fullText: fullText,
      textNodes: textNodes,
      nodeOffsets: nodeOffsets,
    } = React.useMemo(
      () =>
        enabled && isFindBarVisible && containerRef.current
          ? collectElementTextNodes(containerRef)
          : {
              fullText: "",
              textNodes: [],
              nodeOffsets: [],
            },
      [containerRef, isFindBarVisible, domVersion, enabled]
    ),
    ref2 = React.useRef(""),
    ref3 = React.useRef("");
  React.useEffect(() => {
    if (!enabled || disabledRef?.current) {
      ref2.current = "";
      ref3.current = "";
    } else if (textNodes.length && searchRegExp) {
      var current = searchRegExp.source + "/" + searchRegExp.flags;
      if (fullText !== ref2.current || current !== ref3.current) {
        ref2.current = fullText;
        ref3.current = current;
        current = findTextMatches(fullText, searchRegExp, maxMatches);
        var selectionStartOffset = getSelectionStartOffset(textNodes, nodeOffsets),
          initialMatchIndex = undefined;
        if (selectionStartOffset !== null) {
          let index = current.findIndex((item) => item.startIdx >= selectionStartOffset);
          if (index !== -1) {
            initialMatchIndex = index;
          }
        }
        setMatches(current, initialMatchIndex);
      }
    } else {
      setMatches([]);
      ref2.current = "";
      ref3.current = "";
    }
  }, [
    fullText,
    textNodes,
    nodeOffsets,
    setMatches,
    searchRegExp,
    maxMatches,
    enabled,
    disabledRef,
  ]);
  return {
    textNodes: textNodes,
    nodeOffsets: nodeOffsets,
  };
}
export function useAuxPaneExtensions(extensions) {
  ({ extensions: extensions } = useConversationCapabilities(extensions));
  var extensionViews2 = useSidecarViewsByEntrypoint(
      cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_AUX_PANE
    ),
    mcpAppTools2 = useMcpAppsByEntrypoint(cortexPb.McpAppEntrypointType.AUX_PANE);
  return extensions
    ? {
        available: true,
        extensionViews: extensionViews2,
        mcpAppTools: mcpAppTools2,
      }
    : {
        available: false,
        extensionViews: extensionViews,
        mcpAppTools: mcpAppTools,
      };
}
export function hasAvailablePlugins(conversationId) {
  var { extensionViews: extensionViews, mcpAppTools: mcpAppTools } =
    useAuxPaneExtensions(conversationId);
  return extensionViews.length > 0 || mcpAppTools.length > 0;
}
export function PluginsSubmenuItems({
  panelScope: panelScope,
  conversationId: conversationId,
  analyticsEventName = "extensions_submenu_open_extension_click",
  itemClassName: itemClassName,
  onItemClick: onItemClick,
}) {
  var extensibilityFeature = useFeatureManager().get("extensibility"),
    sidecars = useObservableState(extensibilityFeature?.provider) ?? [],
    { extensionViews: extensionViews, mcpAppTools: mcpAppTools } =
      useAuxPaneExtensions(conversationId),
    openSidecarTab = useOpenSidecarTab(panelScope),
    { logEvent: logEvent } = useLogEvent();
  return extensionViews.length === 0 && mcpAppTools.length === 0 ? (
    <div
      data-testid="plugins-submenu-empty"
      className="px-2 py-1 text-sm text-muted-foreground italic whitespace-nowrap"
    >
      No plugins available
    </div>
  ) : (
    <>
      {extensionViews.map((item, index) => (
        <DropdownMenuItem
          key={`extension-${index}`}
          data-testid="plugins-submenu-item"
          data-sidecar-id={item.sidecarId}
          className={itemClassName}
          onClick={() => {
            logEvent(analyticsEventName, {
              extra: buildSidecarAnalyticsExtra({
                sidecarId: item.sidecarId,
                sidecars: sidecars,
                conversationId: conversationId,
              }),
            });
            openSidecarTab(item);
            onItemClick?.();
          }}
        >
          <span className="shrink-0 flex items-center text-secondary-foreground">
            <PluginLogoIcon sidecarId={item.sidecarId} size={16} />
          </span>
          <span className="truncate">{item.title}</span>
        </DropdownMenuItem>
      ))}
      {mcpAppTools.length > 0 && (
        <McpAppSubmenuItems
          tools={mcpAppTools}
          panelScope={panelScope}
          conversationId={conversationId}
          analyticsEventName={analyticsEventName}
          itemClassName={itemClassName}
          onItemClick={onItemClick}
        />
      )}
    </>
  );
}
function McpAppSubmenuItems({
  tools: tools,
  panelScope: panelScope,
  conversationId: conversationId,
  analyticsEventName: analyticsEventName,
  itemClassName: itemClassName,
  onItemClick: onItemClick,
}) {
  var openAuxPanelTab = useOpenAuxPanelTab(panelScope),
    { logEvent: logEvent } = useLogEvent(),
    logMcpAppEvent = useLogMcpAppEvent();
  return (
    <>
      {tools.map((item) => (
        <DropdownMenuItem
          key={`mcp-app-${encodeURIComponent(item.serverName)}/${encodeURIComponent(item.toolName)}`}
          data-testid="plugins-submenu-mcp-app-item"
          className={itemClassName}
          onClick={() => {
            var extra = {
              sidecar_kind: "mcp_app",
            };
            if (conversationId) {
              extra.conversation_id = conversationId;
            }
            logEvent(analyticsEventName, {
              extra: extra,
            });
            logMcpAppEvent(
              "mcp_app_opened",
              {
                serverName: item.serverName,
                surface: "aux_pane",
                conversationId: conversationId,
              },
              "extensions_menu"
            );
            openAuxPanelTab(createMcpAppViewTab(item));
            onItemClick?.();
          }}
        >
          <span className="shrink-0 flex items-center text-secondary-foreground">
            <PluginLogoIcon mcpServerName={item.serverName} size={16} />
          </span>
          <span className="truncate">{getMcpToolTitle(item)}</span>
        </DropdownMenuItem>
      ))}
    </>
  );
}
export function PluginsSubmenu({
  panelScope: panelScope,
  conversationId: conversationId,
  analyticsEventName = "extensions_submenu_open_extension_click",
}) {
  return hasAvailablePlugins(conversationId) ? (
    <OverlayMenuSubmenu title="Plugins">
      <OverlayMenuSubmenuTrigger data-testid="plugins-submenu-trigger">
        <SymbolIcon name="extension" size={16} className="text-secondary-foreground shrink-0" />
        <span>Plugins</span>
      </OverlayMenuSubmenuTrigger>
      <DropdownMenuContent
        side="right"
        align="start"
        className="min-w-[180px] max-h-48 overflow-y-auto scrollbar-none"
      >
        <PluginsSubmenuItems
          panelScope={panelScope}
          conversationId={conversationId}
          analyticsEventName={analyticsEventName}
        />
      </DropdownMenuContent>
    </OverlayMenuSubmenu>
  ) : null;
}
function AuxPanelPlusDropdown() {
  var conversationId = useActiveCascadeId(),
    panelScope = usePanelScope(),
    openAuxTab = useOpenAuxTab(),
    commandsService = useCommandsService(),
    f = useFeatureManager(),
    terminalFeatureConfig = useTerminalFeatureConfig(conversationId),
    h = hasAvailablePlugins(conversationId),
    browserAuxPane = useBrowserAuxPane(conversationId),
    { logEvent: logEvent } = useLogEvent(),
    keybindingLabel = useKeybindingLabel("openCommandPalette"),
    keybindingLabel2 = useKeybindingLabel("openNewTerminalTab"),
    canUseBrowser = canUseBrowserPane(browserAuxPane, f),
    handleClick = React.useCallback(() => {
      logEvent("header_plus_dropdown_open_file_click");
      if (commandsService) {
        commandsService.executeCommand("openCommandPalette");
      }
    }, [commandsService, logEvent]),
    handleClick2 = React.useCallback(() => {
      logEvent("header_plus_dropdown_new_terminal_click");
      if (commandsService) {
        commandsService.executeCommand("openNewTerminalTab");
      }
    }, [commandsService, logEvent]),
    handleClick3 = React.useCallback(() => {
      logEvent("header_plus_dropdown_new_browser_click");
      if (commandsService && commandsService.hasHandler("openBrowserTab"))
        commandsService.executeCommand("openBrowserTab");
      else if (panelScope) {
        var tabId = `browser__${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
        openAuxTab(
          {
            type: "customView",
            customView: {
              customPaneKey: "browser",
              serializedInputs: JSON.stringify({
                tabId: tabId,
                initialUrl: "",
              }),
            },
          },
          tabId
        );
      }
    }, [commandsService, logEvent, panelScope, openAuxTab]),
    isEnabled = f.get("openFileFeature")?.isEnabled ?? true,
    key = f.get("customSidePanels");
  f = [];
  if (key instanceof Map)
    for (let [panelKey, customPanel] of key) {
      key = panelKey;
      let panelConfig = customPanel;
      if (panelConfig.plusMenuEntry) {
        f.push({
          key: key,
          entry: panelConfig.plusMenuEntry,
        });
      }
    }
  var handleCustomPaneClick = React.useCallback(
    (customPaneKey, serializedInputs) => {
      logEvent("header_plus_dropdown_open_custom_pane_click");
      openAuxTab(
        {
          type: "customView",
          customView: {
            customPaneKey: customPaneKey,
            serializedInputs: serializedInputs,
          },
        },
        undefined,
        {
          keepOpen: true,
        }
      );
    },
    [logEvent, openAuxTab]
  );
  h = isEnabled || !!terminalFeatureConfig || canUseBrowser || h || f.length > 0;
  return conversationId && h ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <HeaderButtonIcon iconName="add" dataTestId="aux-panel-plus-dropdown-trigger" />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="start" className="bg-card">
        {isEnabled && (
          <DropdownMenuItem onClick={handleClick} data-testid="side-panel-plus-open-file">
            <SymbolIcon
              name="folder_open"
              size={16}
              className="text-secondary-foreground shrink-0"
            />
            <span className="flex-grow min-w-0 truncate">Open File</span>
            {keybindingLabel && (
              <span className="shrink-0 text-sm text-muted-foreground pl-4 select-none">
                {keybindingLabel}
              </span>
            )}
          </DropdownMenuItem>
        )}
        {terminalFeatureConfig && (
          <DropdownMenuItem onClick={handleClick2}>
            <TerminalSquareIcon
              width={16}
              height={16}
              className="text-secondary-foreground shrink-0"
            />
            <span className="flex-grow min-w-0 truncate">New Terminal</span>
            {keybindingLabel2 && (
              <span className="shrink-0 text-sm text-muted-foreground pl-4 select-none">
                {keybindingLabel2}
              </span>
            )}
          </DropdownMenuItem>
        )}
        {canUseBrowser && browserAuxPane && (
          <DropdownMenuItem onClick={handleClick3} data-testid="side-panel-plus-new-preview">
            <SymbolIcon name="language" size={16} className="text-secondary-foreground shrink-0" />
            <span>{browserAuxPane.newTabLabel}</span>
          </DropdownMenuItem>
        )}
        {f.map(({ key: key, entry: entry }) => (
          <DropdownMenuItem
            key={key}
            onClick={() => handleCustomPaneClick(key, entry.serializedInputs ?? "{}")}
            data-testid={`side-panel-plus-custom-${key}`}
          >
            {entry.icon && (
              <SymbolIcon
                name={entry.icon}
                size={16}
                className="text-secondary-foreground shrink-0"
              />
            )}
            <span>{entry.label}</span>
          </DropdownMenuItem>
        ))}
        <PluginsSubmenu
          panelScope={panelScope}
          conversationId={conversationId}
          analyticsEventName="header_plus_dropdown_open_extension_click"
        />
      </DropdownMenuContent>
    </DropdownMenu>
  ) : null;
}
export function getDragOverlayStyle(overlay) {
  return {
    position: "fixed",
    left: `${overlay.left}px`,
    top: `${overlay.top}px`,
    width: `${overlay.width}px`,
    maxWidth: `${overlay.width}px`,
    ...(overlay.height != null
      ? {
          height: `${overlay.height}px`,
        }
      : {}),
    zIndex: overlay.zIndex ?? 8600,
    pointerEvents: "none",
    transition: overlay.animating ? "top 120ms ease-out, left 120ms ease-out" : undefined,
    ...(overlay.decorated
      ? {
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
          borderRadius: "0.5rem",
        }
      : {}),
  };
}
export function updateDragLockState(lockChangedAt, dropTarget, locked) {
  locked = locked && dropTarget == null;
  lockChangedAt = locked !== lockChangedAt.locked ? performance.now() : lockChangedAt.lockChangedAt;
  return {
    dropTarget: dropTarget,
    locked: locked,
    lockChangedAt: lockChangedAt,
  };
}
export function findElementAtPoint(selector, cascadeId, clientY) {
  selector = document.querySelectorAll(selector);
  for (let element of selector) {
    selector = element.getBoundingClientRect();
    if (
      cascadeId >= selector.left &&
      cascadeId <= selector.right &&
      clientY >= selector.top &&
      clientY <= selector.bottom &&
      getComputedStyle(element).pointerEvents !== "none"
    )
      return element;
  }
  return null;
}
function getTabContentFileUri(absoluteUri) {
  absoluteUri = absoluteUri.content;
  return absoluteUri.type === "fileView"
    ? absoluteUri.fileView.fileUri
    : absoluteUri.type === "artifactView"
      ? absoluteUri.artifactView.artifact.sourceUri
      : null;
}
function useTabDropToChatTarget(tabs) {
  var dispatch = useDispatch();
  return React.useMemo(
    () => ({
      getTarget: (tabId, cascadeId, f) => {
        var absoluteUri = tabs.find((item) => item.id === tabId);
        absoluteUri = absoluteUri ? getTabContentFileUri(absoluteUri) : null;
        return absoluteUri
          ? (cascadeId = findElementAtPoint('[data-testid="conversation-view"]', cascadeId, f)
              ?.dataset.cascadeId)
            ? {
                cascadeId: cascadeId,
                payload: {
                  type: "file",
                  absoluteUri: absoluteUri,
                },
              }
            : null
          : null;
      },
      commit: (dropTarget) => {
        dispatch(setPendingChatDrop(dropTarget));
      },
    }),
    [tabs, dispatch]
  );
}
export function usePointerDragReorder(onPointerDown) {
  var [dragState, setDragState2] = React.useState(null),
    ref = React.useRef(null),
    setDragState = React.useCallback((current) => {
      current = typeof current === "function" ? current(ref.current) : current;
      ref.current = current;
      setDragState2(current);
    }, []),
    [wasDragged, setWasDragged] = React.useState(false),
    ref2 = React.useRef(null),
    itemRefs = React.useRef(new Map()),
    itemsRef = React.useRef(onPointerDown.items);
  itemsRef.current = onPointerDown.items;
  var ref3 = React.useRef(onPointerDown);
  ref3.current = onPointerDown;
  var ref4 = React.useRef(false),
    ref5 = React.useRef(null),
    ref6 = React.useRef(null),
    ref7 = React.useRef(null),
    ref8 = React.useRef(null),
    ref9 = React.useRef(null),
    removeDragShield = React.useCallback(() => {
      ref5.current?.remove();
      ref5.current = null;
    }, []),
    removeListeners = React.useCallback(() => {
      if (ref6.current) {
        window.removeEventListener("pointermove", ref6.current);
      }
      if (ref7.current) {
        window.removeEventListener("pointerup", ref7.current);
      }
      if (ref8.current) {
        window.removeEventListener("pointercancel", ref8.current);
      }
      if (ref9.current) {
        window.removeEventListener("keydown", ref9.current, true);
      }
      ref6.current = null;
      ref7.current = null;
      ref8.current = null;
      ref9.current = null;
    }, []);
  React.useEffect(
    () => () => {
      removeListeners();
      removeDragShield();
      if (ref2.current) {
        clearTimeout(ref2.current);
      }
      if (ref4.current) ref3.current.onDragEnd?.();
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    },
    [removeListeners, removeDragShield]
  );
  onPointerDown = React.useCallback(
    (itemId, current) => {
      if (
        current.button === 0 &&
        !(
          ref4.current ||
          current.target?.closest?.("[data-no-drag]") ||
          current.target?.closest?.('input, textarea, [contenteditable="true"]') ||
          document.querySelector('[role="menu"]')
        )
      ) {
        removeListeners();
        var current2 = ref3.current,
          index = itemsRef.current.indexOf(itemId);
        if (index !== -1) {
          var startCoord = current2.getCoord(current),
            clientX = current.clientX,
            clientY = current.clientY,
            threshold = current2.threshold ?? 5,
            dragStarted = false;
          if (ref2.current) {
            clearTimeout(ref2.current);
            ref2.current = null;
            setWasDragged(false);
          }
          current = (event) => {
            if (event.buttons === 0) finishDrag(false);
            else {
              var current = ref3.current.getCoord(event);
              if (dragStarted) {
                if (ref.current != null)
                  setDragState(ref3.current.updateDrag(ref.current, current, event));
              } else if (
                ref3.current.use2dThreshold
                  ? Math.max(
                      Math.abs(event.clientX - clientX),
                      Math.abs(event.clientY - clientY)
                    ) >= threshold
                  : Math.abs(current - startCoord) >= threshold
              ) {
                dragStarted = true;
                ref4.current = true;
                setWasDragged(true);
                document.body.style.cursor = "grabbing";
                document.body.style.userSelect = "none";
                removeDragShield();
                current = document.createElement("div");
                current.dataset.testid = "pointer-drag-shield";
                current.style.position = "fixed";
                current.style.inset = "0";
                current.style.zIndex = "9999";
                current.style.cursor = "grabbing";
                current.style.touchAction = "none";
                document.body.appendChild(current);
                ref5.current = current;
                window.getSelection()?.removeAllRanges();
                setDragState(
                  ref3.current.beginDrag({
                    index: index,
                    itemId: itemId,
                    itemRefs: itemRefs.current,
                    items: itemsRef.current,
                    startCoord: startCoord,
                    startX: clientX,
                    startY: clientY,
                    event: event,
                  })
                );
              }
            }
          };
          var finishDrag = (commit) => {
            removeListeners();
            removeDragShield();
            document.body.style.cursor = "";
            document.body.style.userSelect = "";
            ref3.current.onDragEnd?.();
            if (dragStarted) {
              if (
                commit &&
                ((commit = ref.current),
                commit != null && (commit = ref3.current.getReorder(commit, itemsRef.current)))
              )
                ref3.current.onReorder(commit);
              setDragState(null);
              ref2.current = setTimeout(() => {
                setWasDragged(false);
                ref2.current = null;
              }, 100);
            }
            ref4.current = false;
          };
          current2 = () => {
            finishDrag(true);
          };
          var current3 = () => {
              finishDrag(false);
            },
            current4 = (keyEvent) => {
              if (keyEvent.key === "Escape" && dragStarted) {
                keyEvent.preventDefault();
                keyEvent.stopPropagation();
                finishDrag(false);
              }
            };
          ref6.current = current;
          ref7.current = current2;
          ref8.current = current3;
          ref9.current = current4;
          window.addEventListener("pointermove", current);
          window.addEventListener("pointerup", current2);
          window.addEventListener("pointercancel", current3);
          window.addEventListener("keydown", current4, true);
        }
      }
    },
    [setDragState, removeListeners, removeDragShield]
  );
  var registerRef = React.useCallback(
    (id) => (element) => {
      if (element) {
        itemRefs.current.set(id, element);
      } else {
        itemRefs.current.delete(id);
      }
    },
    []
  );
  return {
    dragState: dragState,
    setDragState: setDragState,
    wasDragged: wasDragged,
    onPointerDown: onPointerDown,
    registerRef: registerRef,
    itemRefs: itemRefs,
  };
}
export function useTabDragReorder(items, onReorder, dropToChatTarget, isWithinBounds) {
  var pointerDragReorder = usePointerDragReorder({
      items: items,
      onReorder: onReorder,
      getCoord: (pointerEvent) => pointerEvent.clientX,
      beginDrag: ({
        index: index,
        itemId: itemId,
        itemRefs: itemRefs,
        items: items,
        startCoord: startCoord,
        startY: startY,
        event: event,
      }) => {
        var centers = [],
          draggedWidth = 0,
          draggedHeight = 0,
          grabOffsetX = 0,
          grabOffsetY = 0,
          originalTop = 0,
          gap = 0,
          prevRight = null,
          minLeft = Infinity,
          maxRight = -Infinity;
        for (let H = 0; H < items.length; H++) {
          let boundingClientRect = itemRefs.get(items[H])?.getBoundingClientRect();
          if (boundingClientRect) {
            centers[H] = boundingClientRect.left + boundingClientRect.width / 2;
            minLeft = Math.min(minLeft, boundingClientRect.left);
            maxRight = Math.max(maxRight, boundingClientRect.right);
            if (H === index) {
              draggedWidth = boundingClientRect.width;
              draggedHeight = boundingClientRect.height;
              grabOffsetX = startCoord - boundingClientRect.left;
              grabOffsetY = startY - boundingClientRect.top;
              originalTop = boundingClientRect.top;
            }
            if (prevRight !== null && gap === 0) {
              gap = Math.max(0, boundingClientRect.left - prevRight);
            }
            prevRight = boundingClientRect.right;
          } else {
            centers[H] = 0;
          }
        }
        return {
          draggedIndex: index,
          draggedItemId: itemId,
          startX: startCoord,
          currentX: event.clientX,
          currentY: event.clientY,
          grabOffsetX: grabOffsetX,
          grabOffsetY: grabOffsetY,
          draggedWidth: draggedWidth,
          draggedHeight: draggedHeight,
          originalTop: originalTop,
          minLeft: minLeft,
          maxLeft: maxRight - draggedWidth,
          draggedSlot: draggedWidth + gap,
          centers: centers,
          dropIndex: index,
          dropTarget: null,
          locked: true,
          lockChangedAt: null,
        };
      },
      updateDrag: (prevState, currentX, moveEvent) => {
        var {
          dropTarget: dropTarget,
          locked: locked,
          lockChangedAt: lockChangedAt,
        } = updateDragLockState(
          prevState,
          dropToChatTarget?.getTarget(
            prevState.draggedItemId,
            moveEvent.clientX,
            moveEvent.clientY
          ) ?? null,
          isWithinBounds?.(moveEvent.clientX, moveEvent.clientY) ?? true
        );
        if (locked) {
          var dropIndex = prevState.centers;
          let draggedIndex = prevState.draggedIndex;
          var itemWidth = prevState.draggedWidth;
          let draggedCenter = currentX - prevState.grabOffsetX + itemWidth / 2;
          itemWidth /= 2;
          let nextDropIndex = draggedIndex;
          for (let idx = 0; idx < dropIndex.length; idx++) {
            if (idx !== draggedIndex) {
              if (idx < draggedIndex && draggedCenter < dropIndex[idx] + itemWidth)
                nextDropIndex = Math.min(nextDropIndex, idx);
              else if (idx > draggedIndex && draggedCenter > dropIndex[idx] - itemWidth)
                nextDropIndex = Math.max(nextDropIndex, idx);
            }
          }
          dropIndex = nextDropIndex;
        } else dropIndex = prevState.draggedIndex;
        return {
          ...prevState,
          currentX: currentX,
          currentY: moveEvent.clientY,
          dropIndex: dropIndex,
          dropTarget: dropTarget,
          locked: locked,
          lockChangedAt: lockChangedAt,
        };
      },
      getReorder: (state, currentItems) => {
        if (state.dropTarget) {
          dropToChatTarget?.commit(state.dropTarget);
          return null;
        }
        if (state.dropIndex === state.draggedIndex) var reordered = null;
        else {
          reordered = state.draggedIndex;
          state = state.dropIndex;
          currentItems = [...currentItems];
          [reordered] = currentItems.splice(reordered, 1);
          currentItems.splice(state, 0, reordered);
          reordered = currentItems;
        }
        return reordered;
      },
    }),
    dragState = pointerDragReorder.dragState,
    getItemStyle = React.useCallback(
      (itemIndex) => {
        if (!dragState) return {};
        var draggedIndex = dragState.draggedIndex,
          dropIndex = dragState.dropIndex,
          draggedSlot = dragState.draggedSlot;
        if (itemIndex === draggedIndex)
          return {
            opacity: 0,
            pointerEvents: "none",
          };
        var translateX = 0;
        if (draggedIndex < dropIndex && itemIndex > draggedIndex && itemIndex <= dropIndex) {
          translateX = -draggedSlot;
        } else {
          if (draggedIndex > dropIndex && itemIndex >= dropIndex && itemIndex < draggedIndex) {
            translateX = draggedSlot;
          }
        }
        return {
          transform: translateX ? `translateX(${translateX}px)` : undefined,
          transition: "transform 150ms ease",
          pointerEvents: "none",
        };
      },
      [dragState]
    );
  onReorder = React.useCallback(
    (index) => ({
      ref: pointerDragReorder.registerRef(items[index]),
      style: getItemStyle(index),
    }),
    [pointerDragReorder, getItemStyle, items]
  );
  var getOverlayStyle = React.useCallback(() => {
    if (!dragState)
      return {
        display: "none",
      };
    var top = dragState.locked
        ? dragState.originalTop
        : Math.max(dragState.currentY - dragState.grabOffsetY, dragState.originalTop),
      left = dragState.currentX - dragState.grabOffsetX;
    if (dragState.locked) {
      left = Math.min(Math.max(left, dragState.minLeft), dragState.maxLeft);
    }
    return getDragOverlayStyle({
      left: left,
      top: top,
      width: dragState.draggedWidth,
      height: dragState.draggedHeight,
      decorated: true,
      animating:
        dragState.lockChangedAt != null && performance.now() - dragState.lockChangedAt < 120,
    });
  }, [dragState]);
  return {
    getItemProps: onReorder,
    getOverlayStyle: getOverlayStyle,
    onPointerDown: pointerDragReorder.onPointerDown,
    isDragging: dragState !== null,
    draggedItemId: dragState?.draggedItemId ?? null,
    isDroppingToChat: dragState?.dropTarget != null,
    dropTargetCascadeId: dragState?.dropTarget?.cascadeId ?? null,
    wasDragged: pointerDragReorder.wasDragged,
  };
}
function useIsJjProject(a) {
  var projectManagementService = useProjectManagementService(),
    projectState = React.useMemo(
      () => (a ? projectManagementService.getProjectStateProvider(a) : undefined),
      [a, projectManagementService]
    );
  projectState = useObservableState(projectState);
  var resolveProjectResources = useResolveProjectResources(projectState);
  return React.useMemo(() => {
    var filteredResources = resolveProjectResources?.filter((item) => item.type === 3);
    return filteredResources && filteredResources.length !== 0
      ? filteredResources.every((item) => item.vcsType === 3)
      : false;
  }, [resolveProjectResources]);
}
export function LegacySidePanel() {
  var panelScope = usePanelScope(),
    value = getPanelScopeKey2(panelScope),
    isSidePanelOpen = useIsSidePanelOpen(),
    ref = useJslogRef(isSidePanelOpen ? "AUX_PANE" : null, ["impression"]);
  return (
    <div
      ref={ref}
      className="h-full w-full"
      data-side-panel-open={isSidePanelOpen}
      data-aux-pane-open={isSidePanelOpen}
    >
      {panelScope && (
        <Provider2 value={value}>
          <LegacySidePanelContent panelScope={panelScope} />
        </Provider2>
      )}
    </div>
  );
}
function SidePanelTabItem({
  tab: tab,
  isActive: isActive,
  onClick: onClick,
  onDoubleClick: onDoubleClick,
  onClose: onClose,
  dragProps: dragProps,
  isBeingDragged: isBeingDragged,
}) {
  var tabTitle = useFeatureManager().get("customSidePanels") ?? undefined,
    showTouchClose = useIsTouchInput(),
    showHoverClose = sidePanelViewRegistry[getSidePanelViewMode(tab.content)],
    shouldTruncate = showHoverClose.shouldTruncate,
    tabIcon = showHoverClose.getTabIcon(tab.content, tabTitle),
    id = useSidecarViews();
  tabTitle =
    getSidecarTabTitle(tab.content, id) ?? showHoverClose.getTabTitle(tab.content, tabTitle);
  showHoverClose = (id = !isPersistentTab(tab.content, tab.id)) && !showTouchClose;
  showTouchClose = id && showTouchClose;
  var isPersistent = isPersistentTab(tab.content, tab.id);
  id = `side-panel-tab-tooltip-${tab.id}`;
  return (
    <>
      <button
        type="button"
        ref={dragProps?.ref}
        key={tab.id}
        data-tab-id={tab.id}
        data-tooltip-id={isPersistent ? id : undefined}
        title={isPersistent ? undefined : tabTitle}
        aria-label={isPersistent ? `${tabTitle} tab` : undefined}
        style={dragProps?.style}
        onPointerDown={dragProps?.onPointerDown}
        className={joinClassNames(
          "relative py-1 cursor-pointer rounded-lg overflow-hidden flex items-center group shrink-0 border-none text-left outline-none",
          isPersistent ? "px-1.5" : "pl-1.5 pr-2 gap-1",
          isBeingDragged
            ? "bg-muted text-foreground"
            : isActive
              ? "bg-secondary text-foreground"
              : "bg-transparent text-secondary-foreground hover:bg-muted hover:text-foreground"
        )}
        onClick={onClick}
        onDoubleClick={onDoubleClick}
        onAuxClick={(event) => {
          if (!(event.button !== 1 || isPersistent)) {
            event.preventDefault();
            onClose(event);
          }
        }}
      >
        <div className="relative flex items-center justify-center w-4 h-4">
          <span
            className={joinClassNames(
              "flex items-center justify-center leading-none",
              showHoverClose && "group-hover:hidden"
            )}
          >
            {typeof tabIcon === "string" ? (
              <SymbolIcon name={tabIcon} size={16} />
            ) : (
              React.createElement(tabIcon, {
                size: 16,
              })
            )}
          </span>
          {showHoverClose && (
            <button
              type="button"
              className={joinClassNames(
                "hidden group-hover:flex items-center justify-center w-full h-full text-muted-foreground hover:text-foreground cursor-pointer border-none bg-transparent p-0 outline-none rounded",
                isActive ? "hover:bg-background" : "hover:bg-secondary"
              )}
              onPointerDown={(event) => {
                event.stopPropagation();
              }}
              onClick={(event) => {
                event.stopPropagation();
                onClose(event);
              }}
            >
              <SymbolIcon name="close" size={14} />
            </button>
          )}
        </div>
        {!isPersistent && (
          <div
            title={
              tab.content.type === "reviewChanges"
                ? tab.content.reviewChanges.turnDiff?.userInput?.userResponse
                : tabTitle
            }
            className={joinClassNames(
              "whitespace-nowrap",
              shouldTruncate ? "max-w-[200px] truncate" : "",
              tab.isPreview && "italic"
            )}
          >
            {tabTitle}
          </div>
        )}
        {showTouchClose && (
          <button
            type="button"
            aria-label={`Close ${tabTitle}`}
            className="flex items-center justify-center shrink-0 w-6 h-6 -mr-1 rounded text-muted-foreground border-none bg-transparent p-0 outline-none"
            onPointerDown={(event) => {
              event.stopPropagation();
            }}
            onClick={(event) => {
              event.stopPropagation();
              onClose(event);
            }}
          >
            <SymbolIcon name="close" size={16} />
          </button>
        )}
      </button>
      {isPersistent && (
        <CompactTooltipBaseUi id={id} place="bottom">
          {tabTitle}
        </CompactTooltipBaseUi>
      )}
    </>
  );
}
function LegacySidePanelContent({ panelScope: panelScope }) {
  var logClickEvent = useLogClickEvent(),
    featureManager = useFeatureManager(),
    hasAvatarSpacer = featureManager.get("avatarSpacer") ?? false,
    isMobileLayout = featureManager.get("mobileLayout")?.enabled === true,
    isTouchInput = featureManager.get("touchInput")?.enabled === true,
    isNotPopover = !useIsSidePanelPopover(),
    isSidePanelMaximized = useIsSidePanelMaximized(),
    prefersReducedMotion = usePrefersReducedMotion(),
    selector = useSelector((state) => getSidePanelPane(state.sidePanel, panelScope)),
    setTabSearchParam = useSetTabSearchParam(),
    closeAuxPaneTab = useCloseAuxPaneTab(),
    dispatch = useDispatch(),
    cascadeId = panelScope.kind === "cascadeId" ? panelScope.cascadeId : "",
    store = useStore(),
    isCoordinator =
      useIsCoordinator(cascadeId || undefined) &&
      !!featureManager.get("customSidePanels")?.has("chiefOfStaffDashboard");
  React.useEffect(() => {
    if (isCoordinator) {
      var panelScope = {
          kind: "cascadeId",
          cascadeId: cascadeId,
        },
        content = createCosDashboardContent({
          cascadeId: cascadeId,
        }),
        legacySidePanelTabId = getLegacySidePanelTabId(content);
      if (
        !getSidePanelPane(store.getState().sidePanel, panelScope)?.tabs.some(
          (tab) => tab.id === legacySidePanelTabId
        )
      ) {
        dispatch(
          setContent2({
            panelScope: panelScope,
            content: content,
            background: true,
          })
        );
      }
    }
  }, [isCoordinator, store, dispatch, cascadeId]);
  var handleSelectTab = (id, event) => {
      if (!(event.detail > 1)) {
        if ((event = allTabs.find((item) => item.id === id))) {
          logClickEvent(analyticsEvents.SELECT_AUX_PANE_TAB, "aux_pane_tab", {
            extra: {
              tabType: event.content.type,
            },
          });
          if (event.content.type === "fileExplorer")
            logClickEvent(analyticsEvents.SELECT_FILE_EXPLORER_TAB, "file_explorer_tab");
        }
        setTabSearchParam(id);
      }
    },
    tabSearchParam = useTabSearchParam(),
    handleReorderTabs = useActiveCascadeId(),
    conversationId =
      useConversationAncestors(handleReorderTabs)[0]?.conversationId ?? handleReorderTabs;
  handleReorderTabs = useSurfaceContext().surface;
  var { terminal: terminal } = useConversationCapabilities(getPanelScopeConversationId(panelScope)),
    terminal2 = (handleReorderTabs === "legacy" || handleReorderTabs === "auxPane") && terminal,
    isEnabled = featureManager.get("fileExplorerTab")?.isEnabled,
    isEnabled2 = featureManager.get("reviewTab")?.isEnabled,
    enabledPersistentTabs = React.useMemo(
      () => ({
        fileExplorer: !!isEnabled,
        terminal: terminal2,
        review: isEnabled2 ?? true,
      }),
      [isEnabled, terminal2, isEnabled2]
    ),
    selector2 = useSelector((state) => {
      var persistentTabs;
      if (panelScope) {
        persistentTabs = getPersistentSidePanelTabs(
          getSidePanelPane(state.sidePanel, panelScope)?.persistentTabState,
          panelScope.kind === "cascadeId" ? panelScope.cascadeId : "",
          enabledPersistentTabs.fileExplorer,
          enabledPersistentTabs.terminal,
          enabledPersistentTabs.review !== false
        );
      } else {
        persistentTabs = [];
      }
      return persistentTabs;
    }),
    selector3 = useSelector((state) => getRootSidePanelBrowserTabs(state, panelScope)),
    nonPersistentTabs = React.useMemo(() => {
      var paneTabs = (selector?.tabs ?? []).filter(
        (item) => !isPersistentTab(item.content, item.id)
      );
      if (selector3.length === 0) return paneTabs;
      var set = new Set(paneTabs.map((item) => item.id));
      return [...paneTabs, ...selector3.filter((item) => !set.has(item.id))];
    }, [selector?.tabs, selector3]);
  featureManager = React.useMemo(
    () => nonPersistentTabs.map((item) => item.id),
    [nonPersistentTabs]
  );
  handleReorderTabs = React.useCallback(
    (orderedTabIds) => {
      dispatch(
        reorderTabs({
          panelScope: panelScope,
          orderedTabIds: orderedTabIds,
        })
      );
    },
    [dispatch, panelScope]
  );
  var ref = React.useRef(null);
  terminal = useTabDropToChatTarget(nonPersistentTabs);
  var isWithinTabStrip = React.useCallback((clientX, clientY) => {
      var boundingClientRect = ref.current?.getBoundingClientRect();
      return boundingClientRect
        ? clientX >= boundingClientRect.left - 48 &&
            clientX <= boundingClientRect.right + 48 &&
            clientY >= boundingClientRect.top - 48 &&
            clientY <= boundingClientRect.bottom + 48
        : true;
    }, []),
    tabDragReorder = useTabDragReorder(
      featureManager,
      handleReorderTabs,
      isTouchInput ? undefined : terminal,
      isWithinTabStrip
    ),
    tab = tabDragReorder.draggedItemId
      ? nonPersistentTabs.find((item) => item.id === tabDragReorder.draggedItemId)
      : undefined;
  featureManager = React.useMemo(
    () =>
      tab ? (
        <SidePanelTabItem
          tab={tab}
          isActive
          isBeingDragged
          onClick={handleClose}
          onClose={handleClose}
        />
      ) : null,
    [tab]
  );
  React.useEffect(() => {
    dispatch(setDragOverChatCascadeId(tabDragReorder.dropTargetCascadeId));
    return () => {
      dispatch(setDragOverChatCascadeId(null));
    };
  }, [tabDragReorder.dropTargetCascadeId, dispatch]);
  var allTabs = React.useMemo(
      () => [...selector2, ...nonPersistentTabs],
      [selector2, nonPersistentTabs]
    ),
    targetTabId = tabSearchParam ?? selector?.activeTabId ?? "overview",
    {
      activeTab: activeTab,
      activeTabId: activeTabId,
      displayTab: displayTab,
    } = React.useMemo(() => {
      var activeTab =
          allTabs.find((item) => item.id === targetTabId) ??
          allTabs.find((item) => item.id === "overview"),
        id = activeTab?.id ?? "overview";
      return {
        activeTab: activeTab,
        activeTabId: id,
        displayTab:
          id === "overview"
            ? {
                id: "overview",
                content: {
                  type: "overview",
                  overview: {
                    cascadeId: conversationId,
                  },
                },
              }
            : activeTab,
      };
    }, [allTabs, targetTabId, conversationId]),
    isSidePanelOpen = useIsSidePanelOpen();
  useCommandHandler("auxPane.selectNextTab", () => {
    if (isSidePanelOpen && allTabs.length !== 0) {
      var currentIndex = allTabs.findIndex((item) => item.id === activeTabId);
      if ((currentIndex = allTabs[(currentIndex + 1) % allTabs.length])) {
        setTabSearchParam(currentIndex.id);
      }
    }
  });
  useCommandHandler("auxPane.selectPreviousTab", () => {
    if (isSidePanelOpen && allTabs.length !== 0) {
      var currentIndex = allTabs.findIndex((item) => item.id === activeTabId);
      if ((currentIndex = allTabs[(currentIndex - 1 + allTabs.length) % allTabs.length])) {
        setTabSearchParam(currentIndex.id);
      }
    }
  });
  if (!selector && selector3.length === 0) return null;
  var handleCloseTab = (id, event) => {
    event.stopPropagation();
    if ((event = selector?.tabs.find((tab) => tab.id === id))) {
      logClickEvent(analyticsEvents.CLOSE_AUX_PANE_TAB, "close_aux_pane_tab", {
        extra: {
          tabType: event.content.type,
        },
      });
    }
    closeAuxPaneTab(id);
  };
  return (
    <div
      className="h-full w-full flex flex-col browser-hole-ancestor"
      data-side-panel-focus-scope="true"
    >
      <div
        ref={ref}
        data-side-panel-strip
        className={joinClassNames(
          "agy-layout-vars",
          "shrink-0 flex items-center gap-0.5 border-b pl-1.5",
          isMobileLayout ? "pr-2" : hasAvatarSpacer ? "" : isNotPopover ? "pr-[72px]" : "pr-[40px]"
        )}
        data-active-tab-id={activeTabId}
        style={{
          height: 40,
          paddingLeft: isSidePanelMaximized
            ? "max(6px, calc(var(--static-cluster-width, 150px) - var(--sidebar-width, 0px)))"
            : undefined,
          transition: prefersReducedMotion ? undefined : "padding-left 500ms var(--ease-expo-out)",
          paddingRight: hasAvatarSpacer && !isMobileLayout ? 109 : undefined,
        }}
      >
        <div className="flex items-center gap-0.5 shrink-0 py-1">
          {selector2.map((tab) => (
            <SidePanelTabItem
              key={tab.id}
              tab={tab}
              isActive={tab.id === activeTabId}
              onClick={(event) => {
                handleSelectTab(tab.id, event);
              }}
              onClose={(event) => {
                handleCloseTab(tab.id, event);
              }}
            />
          ))}
        </div>
        {nonPersistentTabs.length > 0 && <div className="h-4 w-px bg-border mx-1 shrink-0" />}
        <HorizontalScrollFade
          className="flex-1 gap-px py-1"
          scrollIntoViewQuery={activeTabId ? `[data-tab-id="${activeTabId}"]` : undefined}
        >
          {nonPersistentTabs.map((tab, index) => {
            index = tabDragReorder.getItemProps(index);
            return (
              <SidePanelTabItem
                key={tab.id}
                tab={tab}
                isActive={tab.id === activeTabId}
                isBeingDragged={tabDragReorder.draggedItemId === tab.id}
                onClick={(event) => {
                  if (!tabDragReorder.wasDragged) {
                    handleSelectTab(tab.id, event);
                  }
                }}
                onDoubleClick={() => {
                  dispatch(
                    promoteTab2({
                      panelScope: panelScope,
                      tabId: tab.id,
                    })
                  );
                }}
                onClose={(event) => {
                  handleCloseTab(tab.id, event);
                }}
                dragProps={
                  isTouchInput
                    ? undefined
                    : {
                        ...index,
                        onPointerDown: (event) => {
                          tabDragReorder.onPointerDown(tab.id, event);
                        },
                      }
                }
              />
            );
          })}
        </HorizontalScrollFade>
        <AuxPanelPlusDropdown />
      </div>
      {isSidePanelOpen && selector2.some((item) => item.id === "terminal") && (
        <TerminalTabNuxPopover stripRef={ref} activeTabId={activeTabId} />
      )}
      <div className="flex-grow overflow-hidden" data-side-panel-body>
        {activeTab && (
          <div className="h-full w-full">
            <SidePanelTabContainer
              key={activeTab.id}
              panelScope={panelScope}
              tabId={activeTab.id}
              tab={displayTab}
            />
          </div>
        )}
      </div>
      {featureManager &&
        ReactDOM.createPortal(
          <div
            className="overflow-hidden rounded-lg border border-border"
            style={tabDragReorder.getOverlayStyle()}
          >
            {featureManager}
          </div>,
          document.body
        )}
    </div>
  );
}
function initializeCrashReport(crashReport) {
  var initPromise = crashReportInitPromises.get(crashReport);
  if (!initPromise) {
    initPromise = Promise.resolve().then(() => crashReport.initialize(4096));
    crashReportInitPromises.set(crashReport, initPromise);
  }
  return initPromise;
}
function selectActiveConvoCascadeId(state) {
  state = state?.conversation?.convoState;
  if (state?.type === "active") return state.cascadeId;
  if (state?.type === "subagent") return state.childConversationId;
}
function selectActiveConvoStepCount(state) {
  var cascadeId = selectActiveConvoCascadeId(state);
  return (state && cascadeId ? getTrajectorySummary(state, cascadeId)?.stepCount : undefined) ?? 0;
}
function selectOpenSidecarCount(state) {
  var count = selectActiveConvoCascadeId(state);
  state = count ? state?.sidePanelV2?.conversationPanes?.[count] : state?.sidePanelV2?.homePane;
  count = 0;
  for (let tab of state?.tabs ?? []) {
    if (tab.content.type === "sidecarView") count++;
  }
  return count;
}
function buildCrashReportContext({
  activeAgents: activeAgents,
  steps: steps,
  openSidecars: openSidecars,
}) {
  var uptimeMinutes =
      typeof performance !== "undefined" ? Math.max(0, Math.round(performance.now() / 6e4)) : 0,
    context = {
      active_agents_count: String(activeAgents),
      rendered_step_count: String(steps),
      open_sidecar_count: String(openSidecars),
      uptime_min: String(uptimeMinutes),
    };
  activeAgents = [
    `agents=${activeAgents}`,
    `steps=${steps}`,
    `sidecars=${openSidecars}`,
    `uptime_min=${uptimeMinutes}`,
  ];
  if ((steps = typeof performance !== "undefined" ? performance.memory : undefined)) {
    context.used_js_heap_mb = String(Math.max(0, Math.round(steps.usedJSHeapSize / 1048576)));
    context.total_js_heap_mb = String(Math.max(0, Math.round(steps.totalJSHeapSize / 1048576)));
    context.js_heap_limit_mb = String(Math.max(0, Math.round(steps.jsHeapSizeLimit / 1048576)));
    activeAgents.push(`heap_mb=${context.used_js_heap_mb}`);
  }
  context.appContext = activeAgents.join(" ");
  return context;
}
function syncCrashReportContext(crashReport, syncedValues, current) {
  current = buildCrashReportContext(current);
  for (let [key, val] of Object.entries(current)) {
    current = key;
    let value = val;
    if (syncedValues.get(current) !== value)
      try {
        crashReport.set(current, value);
        syncedValues.set(current, value);
      } catch {
        break;
      }
  }
}
function CrashReportContextSync() {
  var activeAgents = useSelector((state) => selectActiveAgentCount(state)),
    steps = useSelector(selectActiveConvoStepCount),
    openSidecars = useSelector(selectOpenSidecarCount),
    latestRef4 = useLatestRef4({
      activeAgents: activeAgents,
      steps: steps,
      openSidecars: openSidecars,
    }),
    ref = React.useRef(null),
    ref2 = React.useRef(new Map());
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      var crashReport = window.crashReport;
      if (crashReport) {
        var cancelled = false,
          intervalId = null,
          syncedMap = ref2.current;
        initializeCrashReport(crashReport)
          .then(() => {
            if (!cancelled) {
              ref.current = crashReport;
              syncCrashReportContext(crashReport, syncedMap, latestRef4.current);
              intervalId = setInterval(() => {
                if (document.visibilityState === "visible") {
                  syncCrashReportContext(crashReport, syncedMap, latestRef4.current);
                }
              }, 3e5);
            }
          })
          .catch(() => {
            crashReportInitPromises.delete(crashReport);
          });
        return () => {
          cancelled = true;
          ref.current = null;
          syncedMap.clear();
          if (intervalId !== null) {
            clearInterval(intervalId);
          }
        };
      }
    }
  }, [latestRef4]);
  React.useEffect(() => {
    var report = ref.current;
    if (report) {
      syncCrashReportContext(report, ref2.current, {
        activeAgents: activeAgents,
        steps: steps,
        openSidecars: openSidecars,
      });
    }
  }, [activeAgents, steps, openSidecars]);
  return null;
}
function formatMetricMs(ms) {
  return ms != null && Number.isFinite(ms) ? ms.toFixed(2) : "";
}
function findLongestScriptEntry(scripts) {
  if (scripts && scripts.length !== 0)
    return scripts.reduce((acc, item) => (item.duration > acc.duration ? item : acc));
}
export function AgentWindowProviders({
  agentWindowConfiguration: agentWindowConfiguration,
  buildBindings: buildBindings,
  config: config,
  featureManagerV2: featureManagerV2,
  services: services,
  children: children,
  tokenizationProvider: tokenizationProvider,
  settingsProvider: settingsProvider,
  agentService: agentService,
  customFlags: customFlags,
  fileIconTheme: fileIconTheme,
  homeDirUri: homeDirUri,
}) {
  var renderConfig = useBuildBindings();
  buildBindings = buildBindings ?? renderConfig;
  var stepRenderers = buildBindings?.cider?.stepRenderers;
  renderConfig = React.useMemo(
    () =>
      stepRenderers
        ? {
            ...defaultStepRenderers,
            ...stepRenderers,
          }
        : defaultStepRenderers,
    [stepRenderers]
  );
  var getEnabledLabsCustomFlags = featureManagerV2?.labs?.getEnabledLabsCustomFlags,
    customFlags2 = React.useMemo(
      () => ({
        selector: (settingsState) =>
          getEnabledLabsCustomFlags ? getEnabledLabsCustomFlags(settingsState) : EMPTY_LABS_FLAGS,
        equalityFn: equalityFn,
      }),
      [getEnabledLabsCustomFlags]
    ),
    observableSelector = useObservableSelector(settingsProvider, customFlags2),
    project4kCustomFlags = useProject4kCustomFlags(settingsProvider);
  customFlags2 = React.useMemo(
    () => [...(customFlags ?? []), ...observableSelector, ...project4kCustomFlags],
    [customFlags, observableSelector, project4kCustomFlags]
  );
  React.useEffect(() => installAnimationPhaseSync(), []);
  return (
    <BuildBindingsContext.Provider value={buildBindings}>
      <AgentServiceContext.Provider value={agentService}>
        <AgentWindowConfigurationContext.Provider value={agentWindowConfiguration}>
          <FileIconThemeProvider
            fileIconTheme={fileIconTheme ?? null}
            fileIconBaseUri={agentWindowConfiguration.fileIconBaseUri}
            isGoogleInternal={config.product.isGoogleInternal}
          >
            <HomeDirProvider homeDirUri={homeDirUri}>
              <AgentManagerServicesContextProvider services={services}>
                <AgentWindowConfigProvider config={config}>
                  <SettingsContext.Provider value={settingsProvider}>
                    <FeatureManagerProvider
                      featureManagerV2={featureManagerV2}
                      userCohort={config.product.isGoogleInternal ? "google" : "external"}
                      customFlags={customFlags2}
                    >
                      <SettingsModalProvider>
                        <AdminSettingsPolicyProvider settingsProvider={settingsProvider.getState()}>
                          <GlobalWindowErrorReporter />
                          <LongAnimationFrameSampler />
                          <MemoryUsageSampler />
                          <CrashReportContextSync />
                          <AgentWindowErrorBoundaryWrapper>
                            <div className="relative w-screen h-[100dvh] overflow-hidden">
                              <TokenizationServiceProvider
                                tokenizationProvider={tokenizationProvider}
                              >
                                <RenderConfigProvider renderConfig={renderConfig}>
                                  {children}
                                </RenderConfigProvider>
                              </TokenizationServiceProvider>
                            </div>
                            <OverlayScrollbarsManager />
                          </AgentWindowErrorBoundaryWrapper>
                          <ThemeAndLayoutCssVariables />
                        </AdminSettingsPolicyProvider>
                      </SettingsModalProvider>
                    </FeatureManagerProvider>
                  </SettingsContext.Provider>
                </AgentWindowConfigProvider>
              </AgentManagerServicesContextProvider>
            </HomeDirProvider>
          </FileIconThemeProvider>
        </AgentWindowConfigurationContext.Provider>
      </AgentServiceContext.Provider>
    </BuildBindingsContext.Provider>
  );
}
function RenameConversationModal({ cascadeId: cascadeId, onClose: onClose }) {
  var { handleRename: handleRename } = useConversationActions(cascadeId),
    conversationTitle = useConversationTitle(cascadeId) ?? "",
    [value, setValue] = React.useState(conversationTitle),
    ref = React.useRef(null);
  React.useEffect(() => {
    var focusInput = () => {
      ref.current?.focus();
      ref.current?.select();
    };
    focusInput();
    var rafId = requestAnimationFrame(focusInput),
      timeoutId = setTimeout(focusInput, 50);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
    };
  }, []);
  var trimmedTitle = value.trim(),
    handleClick = React.useCallback(() => {
      if (trimmedTitle) {
        if (trimmedTitle !== conversationTitle) {
          handleRename(trimmedTitle).catch(() => {});
        }
        onClose();
      }
    }, [trimmedTitle, conversationTitle, handleRename, onClose]);
  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Rename Conversation"
      initialFocus={ref}
      className="max-w-sm"
      innerContentClassName="p-1 -m-1"
      scrollToBottomOnOpen={false}
    >
      <div className="flex flex-col gap-3">
        <input
          ref={ref}
          autoFocus
          data-autofocus="true"
          value={value}
          placeholder="Conversation name"
          aria-label="Conversation name"
          data-testid="rename-conversation-input"
          className="w-full rounded-md border border-border bg-background px-2 py-1 text-compact text-foreground outline-none focus:border-foreground/40"
          onChange={(event) => {
            setValue(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleClick();
            }
          }}
        />
        <div className="flex justify-end gap-3">
          <Button size="md" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            size="md"
            variant="primary"
            data-testid="rename-conversation-submit"
            disabled={!trimmedTitle}
            onClick={handleClick}
            className="flex flex-row items-center gap-2"
          >
            Rename<span className="opacity-60 text-sm">{"\u21b5"}</span>
          </Button>
        </div>
      </div>
    </Modal>
  );
}
export function toConversationGroupSortMode(sortMode) {
  switch (sortMode) {
    case 1:
      return "custom";
    case 4:
      return "last_user_prompt";
    default:
      return "last_updated";
  }
}
function normalizeGroupName(groupName) {
  return groupName.trim().replace(/\s+/g, " ").slice(0, 40);
}
function resolveValidConversationGroupId(conversationGroupId, registry) {
  return conversationGroupId && registry[conversationGroupId] !== undefined
    ? conversationGroupId
    : undefined;
}
function getSortedConversationGroups(registry) {
  var groups = Object.keys(registry).map((id) => ({
    id: id,
    name: registry[id]?.name || id,
    sortOrder: registry[id]?.sortOrder ?? 0,
    sortMode: toConversationGroupSortMode(registry[id]?.sortMode),
    conversationIds: registry[id]?.conversationIds ?? [],
  }));
  groups.sort(
    (groupA, groupB) =>
      groupA.sortOrder - groupB.sortOrder ||
      groupA.name.localeCompare(groupB.name, undefined, {
        sensitivity: "base",
      })
  );
  return groups.length === 0
    ? EMPTY_CONVERSATION_GROUPS
    : groups.map(
        ({ id: id, name: name, sortMode: sortMode, conversationIds: conversationIds }) => ({
          id: id,
          name: name,
          sortMode: sortMode,
          conversationIds: conversationIds,
        })
      );
}
export function groupConversationsByGroup(conversations, registry) {
  var sortedConversationGroups = getSortedConversationGroups(registry);
  if (sortedConversationGroups.length === 0 || conversations.length === 0) return [];
  var map = new Map();
  for (let conversation of conversations) {
    if (conversation.summary.annotations?.pinned) continue;
    conversations = resolveValidConversationGroupId(
      conversation.summary.annotations?.conversationGroupId,
      registry
    );
    if (!conversations) continue;
    let groupItems = map.get(conversations);
    if (groupItems) {
      groupItems.push(conversation);
    } else {
      map.set(conversations, [conversation]);
    }
  }
  return sortedConversationGroups
    .map((item) => ({
      id: item.id,
      name: item.name,
      items: map.get(item.id) ?? [],
    }))
    .filter((item) => item.items.length > 0);
}
export function sortGroupConversations(conversations, group, getConversationId, getSortValue) {
  conversations = [...conversations];
  if (group.sortMode === "custom") {
    let map = new Map();
    group.conversationIds.forEach((conversationId, index) => {
      map.set(conversationId, index);
    });
    conversations.sort((itemA, itemB) => {
      var conversationId = getConversationId(itemA),
        conversationId2 = getConversationId(itemB),
        hasA = map.has(conversationId),
        hasB = map.has(conversationId2);
      return hasA && hasB
        ? map.get(conversationId) - map.get(conversationId2)
        : hasA
          ? 1
          : hasB
            ? -1
            : getSortValue(itemB) - getSortValue(itemA);
    });
  } else conversations.sort((itemA, itemB) => getSortValue(itemB) - getSortValue(itemA));
  return conversations;
}
function computeReorderedGroupIds(registry, orderedIds) {
  var currentIds = getSortedConversationGroups(registry).map((item) => item.id),
    validIds = orderedIds.filter((item) => item in registry);
  if (!(validIds.length < 2)) {
    var set = new Set(validIds),
      cursor = 0;
    orderedIds = currentIds.map((item) => (set.has(item) ? validIds[cursor++] : item));
    if (!orderedIds.every((item, index) => item === currentIds[index])) return orderedIds;
  }
}
export function useConversationGroupRegistry() {
  var store = useFeatureManager().get("conversationGroups"),
    enabled = store?.enabled ?? false;
  store = store?.registry;
  var observableState = useObservableState(store?.provider);
  return {
    enabled: enabled,
    store: store,
    registry: observableState ?? EMPTY_GROUP_REGISTRY,
  };
}
export function useConversationGroups(cascadeId) {
  var updateConversationAnnotations = useUpdateConversationAnnotations(),
    topLevelTrajectorySummaries = useTopLevelTrajectorySummaries(),
    trajectorySummary = useTrajectorySummary(cascadeId),
    { enabled: enabled, store: store, registry: registry } = useConversationGroupRegistry(),
    { logEvent: logEvent } = useLogEvent(),
    recordError = useRecordError(),
    allGroups = React.useMemo(() => getSortedConversationGroups(registry), [registry]),
    activeGroupId = React.useMemo(
      () =>
        resolveValidConversationGroupId(
          trajectorySummary?.annotations?.conversationGroupId,
          registry
        ),
      [trajectorySummary?.annotations?.conversationGroupId, registry]
    ),
    updateRegistry = React.useCallback(
      (updater) => {
        if (store) {
          var nextRegistry = {
            ...registry,
          };
          updater(nextRegistry);
          store.write(nextRegistry).catch((error) => {
            recordError(uiErrorIds.CONVERSATION_GROUP_REGISTRY_WRITE_FAILED, error);
          });
        }
      },
      [store, registry, recordError]
    ),
    setConversationGroup = React.useCallback(
      async (cascadeId, annotations, groupId) => {
        await updateConversationAnnotations({
          cascadeId: cascadeId,
          annotations:
            groupId !== undefined && annotations?.pinned === true
              ? {
                  conversationGroupId: groupId ?? "",
                  pinned: false,
                }
              : {
                  conversationGroupId: groupId ?? "",
                },
          onError: {
            silentErrorId: uiErrorIds.CONVERSATION_GROUP_MEMBERSHIP_WRITE_FAILED,
          },
        });
      },
      [updateConversationAnnotations]
    ),
    moveToGroup = React.useCallback(
      (groupId) => {
        if (cascadeId && groupId !== activeGroupId) {
          logEvent(analyticsEvents.CONVERSATION_GROUP_MOVE, {
            extra: {
              action: groupId ? "move" : "remove",
            },
          });
          setConversationGroup(cascadeId, trajectorySummary?.annotations, groupId);
        }
      },
      [cascadeId, activeGroupId, trajectorySummary?.annotations, setConversationGroup, logEvent]
    ),
    createGroup = React.useCallback(
      (rawName) => {
        var name = normalizeGroupName(rawName);
        if (
          name &&
          !Object.keys(registry).some((item) => (registry[item]?.name || item) === name)
        ) {
          var groupId = generateUuid(),
            sortOrders = Object.values(registry)
              .map((item) => item.sortOrder)
              .filter((item) => item !== undefined);
          updateRegistry((draft) => {
            draft[groupId] = create(ConversationGroupConfigSchema, {
              name: name,
              ...(sortOrders.length > 0
                ? {
                    sortOrder: Math.max(...sortOrders) + 1,
                  }
                : {}),
            });
          });
          logEvent(analyticsEvents.CONVERSATION_GROUP_CREATE, {
            extra: {
              group_count: String(Object.keys(registry).length + 1),
            },
          });
          return groupId;
        }
      },
      [registry, updateRegistry, logEvent]
    ),
    renameGroup = React.useCallback(
      (groupId, rawName) => {
        var name = normalizeGroupName(rawName);
        if (
          name &&
          name !== (registry[groupId]?.name || groupId) &&
          !Object.keys(registry).some(
            (item) => item !== groupId && (registry[item]?.name || item) === name
          )
        ) {
          logEvent(analyticsEvents.CONVERSATION_GROUP_RENAME);
          updateRegistry((draft) => {
            var groupConfig = draft[groupId]
              ? clone(ConversationGroupConfigSchema, draft[groupId])
              : create(ConversationGroupConfigSchema, {});
            groupConfig.name = name;
            draft[groupId] = groupConfig;
          });
        }
      },
      [registry, updateRegistry, logEvent]
    ),
    deleteGroup = React.useCallback(
      (groupId) => {
        updateRegistry((draft) => {
          delete draft[groupId];
        });
        var memberCount = 0;
        for (let trajectory of topLevelTrajectorySummaries) {
          if (trajectory.summary.annotations?.conversationGroupId === groupId) {
            memberCount += 1;
            setConversationGroup(trajectory.cascadeId, trajectory.summary.annotations, undefined);
          }
        }
        logEvent(analyticsEvents.CONVERSATION_GROUP_DELETE, {
          extra: {
            group_count: String(Math.max(Object.keys(registry).length - 1, 0)),
            member_count: String(memberCount),
          },
        });
      },
      [topLevelTrajectorySummaries, registry, updateRegistry, setConversationGroup, logEvent]
    ),
    reorderGroups = React.useCallback(
      (orderedGroupIds) => {
        var reorderedGroupIds = computeReorderedGroupIds(registry, orderedGroupIds);
        if (reorderedGroupIds) {
          logEvent(analyticsEvents.CONVERSATION_GROUP_REORDER);
          updateRegistry((draft) => {
            reorderedGroupIds.forEach((item, sortOrder) => {
              var groupConfig = draft[item]
                ? clone(ConversationGroupConfigSchema, draft[item])
                : create(ConversationGroupConfigSchema, {});
              groupConfig.sortOrder = sortOrder;
              draft[item] = groupConfig;
            });
          });
        }
      },
      [registry, updateRegistry, logEvent]
    ),
    setGroupSortMode = React.useCallback(
      (groupId, mode, conversationIds) => {
        if (registry[groupId]) {
          updateRegistry((draft) => {
            if (draft[groupId]) {
              var groupConfig = clone(ConversationGroupConfigSchema, draft[groupId]);
              a: switch (mode) {
                case "custom":
                  var sortMode = 1;
                  break a;
                case "last_user_prompt":
                  sortMode = 4;
                  break a;
                default:
                  sortMode = 2;
              }
              groupConfig.sortMode = sortMode;
              if (conversationIds !== undefined) {
                groupConfig.conversationIds = [...conversationIds];
              }
              draft[groupId] = groupConfig;
            }
          });
        }
      },
      [registry, updateRegistry]
    ),
    reorderGroupConversations = React.useCallback(
      (groupId, conversationIds) => {
        if (registry[groupId]?.sortMode === 1) {
          updateRegistry((draft) => {
            if (draft[groupId]) {
              var groupConfig = clone(ConversationGroupConfigSchema, draft[groupId]);
              groupConfig.conversationIds = [...conversationIds];
              draft[groupId] = groupConfig;
            }
          });
        }
      },
      [registry, updateRegistry]
    );
  return {
    enabled: enabled,
    allGroups: allGroups,
    activeGroupId: activeGroupId,
    moveToGroup: moveToGroup,
    createGroup: createGroup,
    renameGroup: renameGroup,
    deleteGroup: deleteGroup,
    reorderGroups: reorderGroups,
    setGroupSortMode: setGroupSortMode,
    reorderGroupConversations: reorderGroupConversations,
  };
}
export function ConversationGroupNameModal({
  isOpen: isOpen,
  onClose: onClose,
  title: title,
  submitLabel: submitLabel,
  initialName = "",
  takenNames: takenNames,
  onSubmit: onSubmit,
}) {
  var [value, setValue] = React.useState(initialName),
    ref = React.useRef(null);
  React.useEffect(() => {
    if (isOpen && document.hasFocus()) {
      ref.current?.focus();
      var rafId = requestAnimationFrame(() => {
          if (document.hasFocus()) {
            ref.current?.focus();
          }
        }),
        timeoutId = setTimeout(() => {
          if (document.hasFocus()) {
            ref.current?.focus();
          }
        }, 50);
      return () => {
        cancelAnimationFrame(rafId);
        clearTimeout(timeoutId);
      };
    }
  }, [isOpen]);
  var normalizedName = normalizeGroupName(value),
    isNameTaken =
      normalizedName !== normalizeGroupName(initialName) && takenNames.includes(normalizedName),
    handleClick = React.useCallback(() => {
      if (normalizedName && !isNameTaken) {
        onSubmit(normalizedName);
        onClose();
      }
    }, [normalizedName, isNameTaken, onSubmit, onClose]);
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      initialFocus={ref}
      className="max-w-sm"
      innerContentClassName="p-1 -m-1"
      scrollToBottomOnOpen={false}
    >
      <div className="flex flex-col gap-3">
        <input
          ref={ref}
          autoFocus
          data-autofocus="true"
          value={value}
          maxLength={40}
          placeholder="Group name"
          aria-label="Group name"
          data-testid="group-name-input"
          className="w-full rounded-md border border-border bg-background px-2 py-1 text-compact text-foreground outline-none focus:border-foreground/40"
          onChange={(event) => {
            setValue(event.target.value);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleClick();
            }
          }}
        />
        {isNameTaken && (
          <p className="text-[11px] text-muted-foreground">
            A group with this name already exists.
          </p>
        )}
        <div className="flex justify-end">
          <Button
            size="md"
            data-testid="group-name-submit"
            disabled={!normalizedName || isNameTaken}
            onClick={handleClick}
          >
            {submitLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
export function NewConversationGroupModal({ cascadeId: cascadeId, onClose: onClose }) {
  var {
    allGroups: allGroups,
    createGroup: createGroup,
    moveToGroup: moveToGroup,
  } = useConversationGroups(cascadeId);
  return (
    <ConversationGroupNameModal
      isOpen
      onClose={onClose}
      title="New Group"
      submitLabel="Create Group"
      takenNames={allGroups.map((item) => item.name)}
      onSubmit={(groupName) => {
        if ((groupName = createGroup(groupName))) {
          moveToGroup(groupName);
        }
      }}
    />
  );
}
export function useIsCascadeFocused(cascadeId) {
  return useSelector((state) =>
    cascadeId ? selectIsConversationFocused(state, cascadeId) : false
  );
}
function useIsConversationCommandTarget(cascadeId) {
  var isBattleActive = useIsBattleActive(cascadeId),
    isBattleModeFork = useIsBattleModeFork(cascadeId),
    isCascadeFocused = useIsCascadeFocused(cascadeId);
  return !(!cascadeId || !isCascadeFocused || isBattleActive || isBattleModeFork);
}
export function ConversationViewCommandHandlers({ cascadeId: cascadeId }) {
  var {
      handlePin: handlePin,
      handleUnpin: handleUnpin,
      handleArchive: handleArchive,
      handleMarkAsRead: handleMarkAsRead,
      handleMarkAsUnread: handleMarkAsUnread,
      isPinned: isPinned,
      isArchiveSupported: isArchiveSupported,
    } = useConversationActions(cascadeId ?? ""),
    {
      enabled: enabled,
      allGroups: allGroups,
      activeGroupId: activeGroupId,
      moveToGroup: moveToGroup,
    } = useConversationGroups(cascadeId),
    featureManager = useFeatureManager(),
    hasTrajectoryDebugTools = featureManager.get("trajectoryDebugTools") ?? false;
  featureManager = featureManager.get("customSidePanels")?.has("trajectoryDebug") ?? false;
  var panelScope = usePanelScope(),
    openAuxTab = useOpenAuxTab(),
    trajectoryId = useTrajectoryId(cascadeId),
    isMarkedAsUnread = !!useMarkedAsUnread(cascadeId),
    isConversationCommandTarget = useIsConversationCommandTarget(cascadeId);
  useCommandHandler(
    isConversationCommandTarget && !isPinned ? "conversationView.pinConversation" : undefined,
    () => {
      handlePin();
    }
  );
  useCommandHandler(
    isConversationCommandTarget && isPinned ? "conversationView.unpinConversation" : undefined,
    () => {
      handleUnpin();
    }
  );
  useCommandHandler(
    isConversationCommandTarget && !isMarkedAsUnread ? "conversationView.markAsUnread" : undefined,
    () => {
      handleMarkAsUnread();
    }
  );
  useCommandHandler(
    isConversationCommandTarget && isMarkedAsUnread ? "conversationView.markAsRead" : undefined,
    () => {
      handleMarkAsRead();
    }
  );
  var [isRenameModalOpen, setIsRenameModalOpen] = React.useState(false);
  useCommandHandler(
    isConversationCommandTarget ? "conversationView.renameConversation" : undefined,
    () => {
      setIsRenameModalOpen(true);
    }
  );
  useCommandHandler(
    isConversationCommandTarget && isArchiveSupported
      ? "conversationView.archiveConversation"
      : undefined,
    () => {
      handleArchive();
    }
  );
  var [isNewGroupModalOpen, setIsNewGroupModalOpen] = React.useState(false);
  useCommandHandler(
    isConversationCommandTarget && enabled ? "conversationView.moveToNewGroup" : undefined,
    () => {
      setIsNewGroupModalOpen(true);
    }
  );
  useCommandHandler(
    isConversationCommandTarget && enabled && activeGroupId
      ? "conversationView.removeFromGroup"
      : undefined,
    () => {
      moveToGroup(undefined);
    }
  );
  useCommandHandler(
    isConversationCommandTarget && hasTrajectoryDebugTools && featureManager && panelScope
      ? "conversationView.openTrajectoryDebugView"
      : undefined,
    () => {
      openAuxTab(
        {
          type: "customView",
          customView: {
            customPaneKey: "trajectoryDebug",
            serializedInputs: JSON.stringify({}),
          },
        },
        undefined,
        {
          source: "command_palette",
        }
      );
    }
  );
  useCommandHandler(
    isConversationCommandTarget && hasTrajectoryDebugTools
      ? "conversationView.copyConversationId"
      : undefined,
    () => {
      if (cascadeId) {
        copyTextToClipboard(cascadeId);
      }
    }
  );
  useCommandHandler(
    isConversationCommandTarget && hasTrajectoryDebugTools && trajectoryId
      ? "conversationView.copyTrajectoryId"
      : undefined,
    () => {
      if (trajectoryId) {
        copyTextToClipboard(trajectoryId);
      }
    }
  );
  return isConversationCommandTarget ? (
    <>
      {isRenameModalOpen && cascadeId && (
        <RenameConversationModal
          key={cascadeId}
          cascadeId={cascadeId}
          onClose={() => {
            setIsRenameModalOpen(false);
          }}
        />
      )}
      {enabled && isNewGroupModalOpen && cascadeId && (
        <NewConversationGroupModal
          key={cascadeId}
          cascadeId={cascadeId}
          onClose={() => {
            setIsNewGroupModalOpen(false);
          }}
        />
      )}
      {enabled &&
        allGroups
          .filter((item) => item.id !== activeGroupId)
          .map((group) => (
            <MoveToGroupCommandHandler key={group.id} group={group} moveToGroup={moveToGroup} />
          ))}
    </>
  ) : null;
}
function MoveToGroupCommandHandler({ group: group, moveToGroup: moveToGroup }) {
  var command = React.useMemo(
    () => ({
      id: `conversationView.moveToGroup.${group.id}`,
      label: `Move to Group: ${group.name}`,
      icon: "folder",
    }),
    [group.id, group.name]
  );
  useCommandHandler(command, () => {
    moveToGroup(group.id);
  });
  return null;
}
export function useMoveToGroupMenuItem(cascadeId, onClick) {
  var {
    enabled: enabled,
    allGroups: allGroups,
    activeGroupId: activeGroupId,
    moveToGroup: moveToGroup,
  } = useConversationGroups(cascadeId);
  return React.useMemo(() => {
    if (enabled && cascadeId && onClick) {
      var items = allGroups.map((item) => ({
        id: `group-${item.id}`,
        label: item.name,
        type: "checkbox",
        checked: item.id === activeGroupId,
        testId: `conversation-group-${item.name}`,
        onClick: () => {
          moveToGroup(item.id === activeGroupId ? undefined : item.id);
        },
      }));
      if (items.length > 0) {
        items.push({
          type: "separator",
        });
      }
      items.push({
        id: "group-new",
        label: "New Group",
        icon: renderGroupMenuIcon("add"),
        testId: "conversation-groups-new",
        onClick: onClick,
      });
      if (activeGroupId) {
        items.push({
          id: "group-remove",
          label: "Remove from Group",
          icon: renderGroupMenuIcon("remove"),
          testId: "conversation-groups-remove",
          onClick: () => {
            moveToGroup(undefined);
          },
        });
      }
      return {
        id: "move-to-group",
        type: "submenu",
        label: "Move to Group",
        icon: renderGroupMenuIcon("folder"),
        testId: "conversation-groups-submenu",
        items: items,
      };
    }
  }, [enabled, cascadeId, allGroups, activeGroupId, moveToGroup, onClick]);
}
function isSpecifiedSensitivityLevel(conversationSensitivityLevel) {
  return (
    conversationSensitivityLevel !== undefined &&
    conversationSensitivityLevel !== null &&
    conversationSensitivityLevel !== cortexPb.SensitivityLevel.UNSPECIFIED
  );
}
function useConversationTelemetry(cascadeId) {
  var effectiveSensitivityLevel = useSelector(selectUserStatus),
    updateConversationAnnotations = useUpdateConversationAnnotations(),
    showNotification = useShowNotification(),
    { conversationSensitivityLevel: conversationSensitivityLevel, isSubagent: isSubagent } =
      useSelector((state) => {
        if (!cascadeId)
          return {
            conversationSensitivityLevel: undefined,
            isSubagent: false,
          };
        state = state.trajectorySummaries?.summaries;
        var summary = state?.[cascadeId],
          isSubagent = !!summary?.trajectoryMetadata?.parentConversationId,
          conversationSensitivityLevel = summary?.annotations?.sensitivityLevel;
        if (!isSpecifiedSensitivityLevel(conversationSensitivityLevel) && state) {
          let set = new Set([cascadeId]);
          for (
            summary =
              summary?.trajectoryMetadata?.parentConversationId ||
              summary?.trajectoryMetadata?.battleModeMetadata?.parentConversationId;
            summary && !set.has(summary);
          ) {
            set.add(summary);
            summary = state[summary];
            let sensitivityLevel = summary?.annotations?.sensitivityLevel;
            if (isSpecifiedSensitivityLevel(sensitivityLevel)) {
              conversationSensitivityLevel = sensitivityLevel;
              break;
            }
            summary =
              summary?.trajectoryMetadata?.parentConversationId ||
              summary?.trajectoryMetadata?.battleModeMetadata?.parentConversationId;
          }
        }
        return {
          conversationSensitivityLevel: conversationSensitivityLevel,
          isSubagent: isSubagent,
        };
      }, resultEqualityCheck),
    disableTelemetry =
      effectiveSensitivityLevel.disableTelemetry ||
      effectiveSensitivityLevel.userDataCollectionForceDisabled;
  effectiveSensitivityLevel = disableTelemetry
    ? cortexPb.SensitivityLevel.REDACTED
    : cortexPb.SensitivityLevel.STANDARD;
  var source = usePendingSensitivityLevel(effectiveSensitivityLevel);
  if (disableTelemetry) {
    effectiveSensitivityLevel = cortexPb.SensitivityLevel.REDACTED;
    source = "global";
  } else {
    if (cascadeId) {
      if (isSpecifiedSensitivityLevel(conversationSensitivityLevel)) {
        effectiveSensitivityLevel = conversationSensitivityLevel;
        source = "conversation";
      } else {
        source = "global";
      }
    } else {
      effectiveSensitivityLevel = source;
      source = "draft";
    }
  }
  var isTelemetryEnabled = effectiveSensitivityLevel !== cortexPb.SensitivityLevel.REDACTED,
    toggleTelemetry = React.useCallback(
      async (enabled) => {
        if (!isSubagent)
          if (disableTelemetry)
            showNotification({
              tag: "telemetry-globally-disabled",
              title: "Telemetry is disabled in Settings",
              message: "Enable telemetry in Settings before changing per-conversation telemetry.",
            });
          else {
            var sensitivityLevel = (typeof enabled === "boolean" ? enabled : !isTelemetryEnabled)
              ? cortexPb.SensitivityLevel.STANDARD
              : cortexPb.SensitivityLevel.REDACTED;
            if (cascadeId) {
              await updateConversationAnnotations({
                cascadeId: cascadeId,
                annotations: {
                  sensitivityLevel: sensitivityLevel,
                },
                onError: {
                  silentErrorId: uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_FAILED,
                },
              });
            } else {
              setSensitivityLevel(sensitivityLevel);
            }
          }
      },
      [
        showNotification,
        cascadeId,
        disableTelemetry,
        isSubagent,
        isTelemetryEnabled,
        updateConversationAnnotations,
      ]
    );
  return {
    effectiveSensitivityLevel: effectiveSensitivityLevel,
    isTelemetryEnabled: isTelemetryEnabled,
    isGloballyDisabled: disableTelemetry,
    isSubagent: isSubagent,
    source: source,
    toggleTelemetry: toggleTelemetry,
    setTelemetryEnabled: toggleTelemetry,
  };
}
export function ConversationTelemetryButton({
  cascadeId: cascadeId,
  indicatorOnly = false,
  size = 16,
  place = "top",
  className: className,
}) {
  var {
    isTelemetryEnabled: isTelemetryEnabled,
    isGloballyDisabled: isGloballyDisabled,
    toggleTelemetry: toggleTelemetry,
  } = useConversationTelemetry(cascadeId);
  cascadeId = React.useId();
  if (indicatorOnly && isTelemetryEnabled) return null;
  var tooltipText = indicatorOnly
    ? isGloballyDisabled
      ? "Telemetry is off for all conversations."
      : "Telemetry is off for this conversation."
    : isGloballyDisabled
      ? "Telemetry is turned off in settings"
      : isTelemetryEnabled
        ? "Telemetry will be enabled for this conversation; click to disable."
        : "Telemetry will be disabled for this conversation; click to enable.";
  size = (
    <SymbolIcon
      name={isTelemetryEnabled ? "visibility" : "visibility_off"}
      size={size}
      className="shrink-0"
    />
  );
  return indicatorOnly ? (
    <>
      <span
        role="img"
        data-tooltip-id={cascadeId}
        data-testid="conversation-telemetry-indicator"
        aria-label={tooltipText}
        className={joinClassNames("flex items-center text-secondary-foreground", className)}
      >
        {size}
      </span>
      <CompactTooltipBaseUi id={cascadeId} place={place}>
        {tooltipText}
      </CompactTooltipBaseUi>
    </>
  ) : (
    <>
      <button
        type="button"
        data-tooltip-id={cascadeId}
        data-testid="conversation-telemetry-icon-button"
        aria-label={tooltipText}
        disabled={isGloballyDisabled}
        onClick={() => {
          toggleTelemetry();
        }}
        className={joinClassNames(
          "flex shrink-0 items-center justify-center h-7 w-7 rounded-lg outline-none transition-colors",
          isGloballyDisabled
            ? "text-muted-foreground cursor-not-allowed"
            : "cursor-pointer hover:bg-secondary",
          !isGloballyDisabled && isTelemetryEnabled
            ? "text-secondary-foreground"
            : "text-muted-foreground",
          className
        )}
      >
        {size}
      </button>
      <CompactTooltipBaseUi id={cascadeId} place={place}>
        {tooltipText}
      </CompactTooltipBaseUi>
    </>
  );
}
export function useSplitPaneActions({
  cascadeId: cascadeId,
  paneId: paneId2,
  includeRemoveFromSplit = true,
}) {
  var dispatch = useDispatch(),
    logClickEvent = useLogClickEvent(),
    isSplitViewEnabled = useIsSplitViewEnabled(),
    selector = useSelector((state) => state.multiConvoLayout?.rootNode),
    targetPaneId = useSelector((state) => state.multiConvoLayout?.focusedPaneId),
    selector2 = useSelector((state) => selectIsConversationFocused(state, cascadeId, paneId2)),
    keybindingLabel = useKeybindingLabel("splitConvoHorizontal"),
    keybindingLabel2 = useKeybindingLabel("splitConvoVertical");
  return React.useMemo(() => {
    if (!isSplitViewEnabled) return [];
    var paneId =
        paneId2 ?? (cascadeId ? findLayoutPaneByCascadeId(selector, cascadeId)?.id : undefined),
      shortcut = selector2 ? keybindingLabel : undefined,
      shortcut2 = selector2 ? keybindingLabel2 : undefined;
    if (!paneId)
      return cascadeId
        ? [
            {
              label: "Split Right",
              onClick: () => {
                logClickEvent(analyticsEvents.CONVO_SPLIT, "split_menu_right");
                dispatch(
                  splitPane({
                    targetPaneId: targetPaneId,
                    cascadeId: cascadeId,
                    direction: "horizontal",
                  })
                );
              },
            },
            {
              label: "Split Down",
              onClick: () => {
                logClickEvent(analyticsEvents.CONVO_SPLIT, "split_menu_down");
                dispatch(
                  splitPane({
                    targetPaneId: targetPaneId,
                    cascadeId: cascadeId,
                    direction: "vertical",
                  })
                );
              },
            },
          ]
        : [];
    var hasMultiplePanes = collectPaneIds(selector).length > 1;
    shortcut = [
      {
        label: "Split Right",
        shortcut: shortcut,
        onClick: () => {
          logClickEvent(analyticsEvents.CONVO_SPLIT, "split_menu_right");
          dispatch(
            splitPane({
              targetPaneId: paneId,
              cascadeId: "_new",
              direction: "horizontal",
            })
          );
        },
      },
      {
        label: "Split Down",
        shortcut: shortcut2,
        onClick: () => {
          logClickEvent(analyticsEvents.CONVO_SPLIT, "split_menu_down");
          dispatch(
            splitPane({
              targetPaneId: paneId,
              cascadeId: "_new",
              direction: "vertical",
            })
          );
        },
      },
      {
        label: "Replace with New",
        onClick: () =>
          dispatch(
            resetPane({
              paneId: paneId,
              cascadeId: "_new",
            })
          ),
      },
    ];
    if (hasMultiplePanes && includeRemoveFromSplit) {
      shortcut.push({
        label: "Remove from Split",
        onClick: () => dispatch(closePane(paneId)),
      });
    }
    return shortcut;
  }, [
    dispatch,
    logClickEvent,
    isSplitViewEnabled,
    selector,
    targetPaneId,
    selector2,
    keybindingLabel,
    keybindingLabel2,
    cascadeId,
    paneId2,
    includeRemoveFromSplit,
  ]);
}
export function ConversationTelemetryToggleRow({ cascadeId: cascadeId, includeSeparator = false }) {
  var {
    isTelemetryEnabled: isTelemetryEnabled,
    isGloballyDisabled: isGloballyDisabled,
    isSubagent: isSubagent,
    setTelemetryEnabled: setTelemetryEnabled,
  } = useConversationTelemetry(cascadeId);
  cascadeId = useBattleModeInfo(cascadeId)?.status === "active";
  return isSubagent || cascadeId ? null : (
    <>
      {includeSeparator && <MenuSeparator />}
      <div
        className="w-full pr-2 pl-2 py-1 text-left text-compact outline-none transition-colors select-none flex items-center justify-between gap-1.5 rounded-md text-secondary-foreground hover:bg-secondary"
        data-testid="conversation-telemetry-toggle-row"
      >
        <div className="flex items-center gap-1.5">
          <SymbolIcon
            name={isTelemetryEnabled ? "visibility" : "visibility_off"}
            size={16}
            className="text-secondary-foreground shrink-0"
          />
          <span>Telemetry</span>
        </div>
        <ToggleSwitch
          checked={isTelemetryEnabled}
          disabled={isGloballyDisabled}
          onCheckedChange={(checked) => {
            setTelemetryEnabled(checked);
          }}
          size="small"
          aria-label="Conversation Telemetry"
          data-testid="conversation-telemetry-switch"
        />
      </div>
    </>
  );
}
function useConversationMenuItems(
  cascadeId,
  {
    onRenameClick: onRenameClick,
    onPinClick: onPinClick,
    onDeleteClick: onClick,
    onMarkAsReadClick: onMarkAsReadClick,
    onArchiveClick: onArchiveClick,
    isUnread: isUnread,
    onViewDebugClick: onViewDebugClick,
    onShareClick: onShareClick,
    onCreateGroup: onCreateGroup,
    isArchived: isArchived,
    onRestoreClick: onRestoreClick,
    onStopClick: onStopClick,
  }
) {
  var conversationCopyActions = useConversationCopyActions(cascadeId),
    conversationForkActions = useConversationForkActions(cascadeId),
    splitPaneActions = useSplitPaneActions({
      cascadeId: cascadeId,
    }),
    moveToGroupMenuItem = useMoveToGroupMenuItem(cascadeId, onCreateGroup),
    isConversationCommandTarget = useIsConversationCommandTarget(cascadeId),
    isConversationPinned = useIsConversationPinned(cascadeId),
    trajectoryProjectId = useTrajectoryProjectId(cascadeId);
  [onCreateGroup] = usePinnedProjectIds();
  var togglePinnedProject = useTogglePinnedProject(),
    isProjectPinned = !!trajectoryProjectId && onCreateGroup.includes(trajectoryProjectId),
    context = React.useContext(CanPinWorkspaceContext),
    projectTerminology = useProjectTerminology(),
    isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
    keybindingLabel = useKeybindingLabel(
      BASE_COMMAND_METADATA[
        isConversationPinned
          ? "conversationView.unpinConversation"
          : "conversationView.pinConversation"
      ]
    ),
    keybindingLabel2 = useKeybindingLabel(
      BASE_COMMAND_METADATA["conversationView.archiveConversation"]
    ),
    telemetryCascadeId = (onCreateGroup =
      useFeatureManager().get("conversationTelemetryToggle")?.enabled ?? false)
      ? cascadeId
      : undefined,
    {
      isTelemetryEnabled: isTelemetryEnabled,
      isGloballyDisabled: isGloballyDisabled,
      isSubagent: isSubagent,
      setTelemetryEnabled: setTelemetryEnabled,
    } = useConversationTelemetry(telemetryCascadeId);
  telemetryCascadeId = useBattleModeInfo(telemetryCascadeId)?.status === "active";
  var showTelemetryToggle = onCreateGroup && !isSubagent && !telemetryCascadeId;
  return React.useMemo(() => {
    if (isArchived) {
      var menuItems = [];
      if (onRestoreClick) {
        menuItems.push({
          id: "restore",
          label: "Restore",
          icon: renderMenuSymbolIcon("unarchive"),
          testId: "conversation-restore-menu-item",
          onClick: onRestoreClick,
        });
      }
      menuItems.push({
        id: "delete",
        label: "Delete Permanently",
        icon: renderMenuSymbolIcon("delete"),
        testId: "conversation-delete-menu-item",
        onClick: onClick,
      });
      return menuItems;
    }
    menuItems = [
      {
        id: "rename",
        label: "Rename",
        icon: renderMenuSymbolIcon("edit"),
        testId: "conversation-rename-menu-item",
        onClick: onRenameClick,
      },
    ];
    if (onPinClick) {
      menuItems.push({
        id: "pin",
        label: `${isConversationPinned ? "Unpin" : "Pin"}${isSidebarRedesignEnabled ? " This Conversation" : ""}`,
        icon: renderMenuSymbolIcon(isConversationPinned ? "keep_off" : "keep"),
        testId: "conversation-pin-menu-item",
        accelerator: isConversationCommandTarget ? keybindingLabel : undefined,
        onClick: onPinClick,
      });
      if (
        isSidebarRedesignEnabled &&
        context &&
        trajectoryProjectId &&
        trajectoryProjectId !== "outside-of-project"
      ) {
        menuItems.push({
          id: "pin-workspace",
          label: isProjectPinned
            ? `Unpin ${projectTerminology.capitalized}`
            : `Pin Entire ${projectTerminology.capitalized}`,
          icon: renderMenuSymbolIcon(isProjectPinned ? "keep_off" : "keep"),
          testId: "conversation-pin-workspace-menu-item",
          onClick: () => {
            togglePinnedProject(trajectoryProjectId);
          },
        });
      }
    }
    menuItems.push({
      id: "mark-read",
      label: isUnread ? "Mark Read" : "Mark Unread",
      icon: renderMenuSymbolIcon(isUnread ? "mark_chat_read" : "mark_chat_unread"),
      testId: "conversation-mark-read-menu-item",
      onClick: onMarkAsReadClick,
    });
    if (onViewDebugClick) {
      menuItems.push({
        id: "view-debug",
        label: "View Debug",
        icon: renderMenuSymbolIcon("bug_report"),
        onClick: onViewDebugClick,
      });
    }
    if (moveToGroupMenuItem) {
      menuItems.push(moveToGroupMenuItem);
    }
    if (conversationCopyActions.length > 0) {
      menuItems.push(
        {
          type: "separator",
        },
        {
          id: "copy",
          type: "submenu",
          label: "Copy",
          icon: renderMenuSymbolIcon("content_copy"),
          items: buildConversationSubmenuItems("copy", conversationCopyActions),
        }
      );
    }
    if (conversationForkActions.length > 0) {
      menuItems.push({
        id: "fork",
        type: "submenu",
        label: "Fork",
        icon: renderMenuSymbolIcon("fork_left"),
        items: buildConversationSubmenuItems("fork", conversationForkActions),
      });
    }
    if (splitPaneActions.length > 0) {
      menuItems.push({
        id: "split",
        type: "submenu",
        label: "Split",
        icon: renderMenuSymbolIcon("splitscreen_vertical_add"),
        testId: "conversation-split-submenu",
        items: buildConversationSubmenuItems("split", splitPaneActions),
      });
    }
    if (onShareClick) {
      menuItems.push({
        id: "share",
        label: "Share",
        icon: renderMenuSymbolIcon("link_2"),
        testId: "conversation-share-menu-item",
        onClick: onShareClick,
      });
    }
    menuItems.push({
      type: "separator",
    });
    if (onStopClick) {
      menuItems.push({
        id: "stop",
        label: "Stop",
        icon: renderMenuSymbolIcon("stop_circle"),
        testId: "conversation-stop-menu-item",
        onClick: onStopClick,
      });
    } else {
      if (onArchiveClick) {
        menuItems.push({
          id: "archive",
          label: "Archive",
          icon: renderMenuSymbolIcon("archive"),
          testId: "conversation-archive-menu-item",
          accelerator: isConversationCommandTarget ? keybindingLabel2 : undefined,
          onClick: onArchiveClick,
        });
      }
    }
    menuItems.push({
      id: "delete",
      label: "Delete",
      icon: renderMenuSymbolIcon("delete"),
      testId: "conversation-delete-menu-item",
      onClick: onClick,
    });
    if (showTelemetryToggle) {
      menuItems.push(
        {
          type: "separator",
        },
        {
          id: "telemetry",
          type: "checkbox",
          label: "Telemetry",
          checked: isTelemetryEnabled,
          disabled: isGloballyDisabled,
          testId: "conversation-telemetry-toggle-row",
          onClick: () => {
            setTelemetryEnabled(!isTelemetryEnabled);
          },
          render: <ConversationTelemetryToggleRow cascadeId={cascadeId} />,
        }
      );
    }
    return menuItems;
  }, [
    cascadeId,
    conversationCopyActions,
    conversationForkActions,
    splitPaneActions,
    moveToGroupMenuItem,
    isConversationCommandTarget,
    isConversationPinned,
    trajectoryProjectId,
    isProjectPinned,
    context,
    togglePinnedProject,
    projectTerminology,
    isSidebarRedesignEnabled,
    keybindingLabel,
    keybindingLabel2,
    isUnread,
    isArchived,
    onRestoreClick,
    onStopClick,
    onRenameClick,
    onPinClick,
    onClick,
    onMarkAsReadClick,
    onArchiveClick,
    onViewDebugClick,
    onShareClick,
    showTelemetryToggle,
    isTelemetryEnabled,
    isGloballyDisabled,
    setTelemetryEnabled,
  ]);
}
export function DropdownMenuItemList({ items: items }) {
  return (
    <>
      {items.map((item, index) =>
        item.render !== undefined ? (
          <React.Fragment key={item.id || `custom-${index}`}>{item.render}</React.Fragment>
        ) : item.type === "separator" ? (
          <MenuSeparator key={`sep-${index}`} />
        ) : item.type === "label" ? (
          <div
            key={item.id || `label-${index}`}
            data-testid={item.testId}
            className="px-2 py-1 text-sm text-muted-foreground select-none pointer-events-none"
          >
            {item.label}
          </div>
        ) : item.type === "submenu" && item.items && item.items.length > 0 ? (
          <OverlayMenuSubmenu key={item.id || `sub-${index}`} title={item.label}>
            <OverlayMenuSubmenuTrigger disabled={item.disabled} data-testid={item.testId}>
              {item.icon}
              <span>{item.label}</span>
            </OverlayMenuSubmenuTrigger>
            <DropdownMenuContent side="right" align="start" className="min-w-[180px]">
              <DropdownMenuItemList items={item.items} />
            </DropdownMenuContent>
          </OverlayMenuSubmenu>
        ) : (
          <DropdownMenuItem
            key={item.id || `item-${index}`}
            onClick={item.onClick}
            selected={item.checked}
            disabled={item.disabled}
            className={item.destructive ? "text-destructive focus:text-destructive" : undefined}
            data-testid={item.testId}
          >
            {item.icon}
            <span className="truncate">{item.label}</span>
            {item.accelerator && (
              <span className="ml-auto pl-4 text-sm text-muted-foreground shrink-0">
                {formatMenuAccelerator(item.accelerator)}
              </span>
            )}
          </DropdownMenuItem>
        )
      )}
    </>
  );
}
function serializeOnOffFlag(enabled) {
  return enabled ? "on" : "off";
}
function deserializeOnOffFlag(value) {
  return value !== "off";
}
export function useDecorationDisplayOption(displayOption) {
  var [isEnabled, setIsEnabled] = usePersistentState(
    displayOption?.persistentKey ?? "conversationDecoration.none",
    serializeOnOffFlag,
    deserializeOnOffFlag,
    displayOption?.defaultOn ?? true
  );
  return displayOption ? [isEnabled, setIsEnabled] : [true, noopDecorationToggle];
}
function ConversationRowDecorationSlot({
  decoration: decoration,
  cascadeId: cascadeId,
  rowBg: rowBg,
}) {
  var [isEnabled] = useDecorationDisplayOption(decoration.displayOption);
  return (decoration = decoration.RowSlot) && isEnabled ? (
    <span className="flex h-4 items-center overflow-hidden shrink-0 empty:hidden">
      {React.createElement(decoration, {
        cascadeId: cascadeId,
        rowBg: rowBg,
      })}
    </span>
  ) : null;
}
function HoverCardDecorationSection({
  decoration: decoration,
  cascadeId: cascadeId,
  openUrlInPreview: openUrlInPreview,
}) {
  var [isEnabled] = useDecorationDisplayOption(decoration.displayOption);
  return (decoration = decoration.HoverCardSection) && isEnabled
    ? React.createElement(decoration, {
        cascadeId: cascadeId,
        openUrlInPreview: openUrlInPreview,
      })
    : null;
}
function getSubtitlePartClassNames(parts) {
  var hasBoth = !(!parts.project || !parts.worktree);
  parts = (parts.project?.length ?? 0) >= (parts.worktree?.length ?? 0);
  return {
    project: hasBoth && !parts ? "shrink-0 min-w-0 truncate max-w-[50%]" : "min-w-0 truncate",
    worktree: hasBoth && parts ? "shrink-0 min-w-0 truncate max-w-[50%]" : "min-w-0 truncate",
    standalone: "min-w-0 truncate",
    plain: "min-w-0 truncate",
  };
}
function useIsConversationOpenInRoute(cascadeId) {
  var isSplitViewEnabled = useIsSplitViewEnabled(),
    store = useStore(),
    router = useRouter(),
    isConversationInRoute = React.useCallback(
      (state, pathname, search) => {
        ({ ids: pathname } = parseConversationUrl(pathname, search, isSplitViewEnabled));
        return (
          pathname.includes(cascadeId) ||
          pathname.some((item) => selectParentConversationId(state, item) === cascadeId)
        );
      },
      [cascadeId, isSplitViewEnabled]
    ),
    routerState = useRouterState({
      select: (routeState) =>
        isConversationInRoute(
          store.getState(),
          routeState.location.pathname,
          routeState.location.search
        ),
    }),
    selector = useSelector((state) =>
      isConversationInRoute(state, router.state.location.pathname, router.state.location.search)
    );
  return routerState || selector;
}
export function useSplitConversationGroups() {
  var isSplitViewEnabled = useIsSplitViewEnabled(),
    recordError = useRecordError(),
    [groups] = usePersistentState(
      "antigravity-multi-conversation-layout-v3-index",
      serializeConversationGroups,
      (raw) => {
        try {
          return filterValidConversationGroups(JSON.parse(raw));
        } catch (error) {
          recordError(uiErrorIds.CONVERSATION_GROUP_DESERIALIZE_FAILED, error);
          return [];
        }
      },
      EMPTY_SPLIT_GROUPS
    );
  return {
    getGroupForConversation: React.useCallback(
      (cascadeId) => {
        if (isSplitViewEnabled) return groups?.find((item) => item.includes(cascadeId));
      },
      [groups, isSplitViewEnabled]
    ),
  };
}
export function HoveredGroupProvider({ children: children }) {
  var [hoveredGroup, setHoveredGroup] = React.useState(undefined);
  return (
    <HoveredSplitGroupContext.Provider
      value={{
        hoveredGroup: hoveredGroup,
        setHoveredGroup: setHoveredGroup,
      }}
    >
      {children}
    </HoveredSplitGroupContext.Provider>
  );
}
function useHoveredSplitGroup() {
  var context = React.useContext(HoveredSplitGroupContext);
  return context === undefined
    ? {
        hoveredGroup: undefined,
        setHoveredGroup: () => {},
      }
    : context;
}
function ConversationMenuItemsSync({
  cascadeId: cascadeId,
  callbacks: callbacks,
  itemsRef: itemsRef,
}) {
  var current = useConversationMenuItems(cascadeId, callbacks);
  React.useLayoutEffect(() => {
    itemsRef.current = current;
  }, [current, itemsRef]);
  return null;
}
function ConversationHoverDecorations({ cascadeId: cascadeId, decorations: decorations }) {
  var value = useSelector((state) => selectActiveOrParentCascadeId(state) === cascadeId),
    isCritiquePreviewEnabled = !!useFeatureManager().get("critiquePreview"),
    {
      openUrlInBrowserPane: openUrlInBrowserPane,
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      browserPane: browserPane,
    } = useBrowserPane2(),
    isBrowserPaneAvailable2 = value && isBrowserPaneAvailable && isCritiquePreviewEnabled;
  value = React.useMemo(
    () => ({
      isBrowserPaneAvailable: isBrowserPaneAvailable2,
      openUrlInBrowserPane: isBrowserPaneAvailable2 ? openUrlInBrowserPane : undefined,
      isOverridden: true,
      linkWrapper: LinkWrapper,
      browserPane: browserPane,
    }),
    [isBrowserPaneAvailable2, openUrlInBrowserPane, browserPane]
  );
  return (
    <BrowserPaneContext.Provider value={value}>
      {decorations.map((decoration) => (
        <HoverCardDecorationSection
          key={decoration.id}
          decoration={decoration}
          cascadeId={cascadeId}
          openUrlInPreview={isBrowserPaneAvailable2 ? openUrlInBrowserPane : undefined}
        />
      ))}
    </BrowserPaneContext.Provider>
  );
}
function useStableItemRefCallbacks(items) {
  var ref = React.useRef(new Map()),
    ref2 = React.useRef(new Map());
  React.useEffect(() => {
    var set = new Set(items.map((item) => item.id));
    for (let key of [...ref2.current.keys()]) {
      let baseId = key.includes(":") ? key.slice(0, key.lastIndexOf(":")) : key;
      if (!(set.has(key) || set.has(baseId))) {
        ref2.current.delete(key);
        ref.current.delete(key);
      }
    }
  }, [items]);
  return React.useCallback((key, refCallback) => {
    ref.current.set(key, refCallback);
    refCallback = ref2.current.get(key);
    if (!refCallback) {
      refCallback = (element) => ref.current.get(key)?.(element);
      ref2.current.set(key, refCallback);
    }
    return refCallback;
  }, []);
}
function useReportSidebarListLoaded(conversationCount) {
  var analyticsService = useAnalyticsService(),
    selector = useSelector(selectHasLoadedInitialSummaries);
  React.useEffect(() => {
    if (selector && !hasReportedSidebarLoad) {
      hasReportedSidebarLoad = true;
      var latencyMs = Math.round(performance.now()),
        extra = {};
      extra.latencyMs = latencyMs.toString();
      extra.conversationCount = conversationCount.toString();
      analyticsService.fireEvent("sidebar_conversation_list_loaded", {
        extra: extra,
      });
      console.info(
        `[SidebarLoad] Conversation list loaded (${conversationCount} conversations): ${latencyMs}ms`
      );
    }
  }, [selector, conversationCount, analyticsService]);
}
export function hasPinnedSectionHeaders(items) {
  var inPinnedSection = false;
  for (let item of items)
    if (item.type === "section-header") inPinnedSection = item.id === "section-pinned";
    else if (inPinnedSection && item.type === "header") return true;
  return false;
}
export function shouldShowPinnedChatIcon(item, hasPinnedHeaders) {
  return (
    hasPinnedHeaders &&
    item.type === "row" &&
    item.groupId === "pinned" &&
    !item.folderId &&
    !item.isIndented
  );
}
function isLoosePinnedRow(item) {
  return item.type === "row" && item.groupId === "pinned" && !item.folderId && !item.isIndented;
}
export function createSubtitleContextVariants(base) {
  return {
    base: base,
    loosePinned:
      base.setting === "off"
        ? base
        : {
            ...base,
            setting: "off",
          },
    pinnedFolder:
      base.groupBy === "project"
        ? base
        : {
            ...base,
            groupBy: "project",
          },
  };
}
export function resolveRowSubtitleContext(item, subtitleVariants, isRedesignedSidebar) {
  return isRedesignedSidebar && isLoosePinnedRow(item)
    ? subtitleVariants.loosePinned
    : item.type === "row" && item.folderId
      ? subtitleVariants.pinnedFolder
      : subtitleVariants.base;
}
function buildPinnedSectionSpacingMap(items) {
  var map = new Map(),
    inPinnedSection = false;
  items.forEach((item, index) => {
    if (item.type === "section-header") inPinnedSection = item.id === "section-pinned";
    else {
      var isLoosePinned =
        item.type === "row" && item.groupId === "pinned" && !item.folderId && !item.isIndented;
      if (inPinnedSection && (item.type === "header" || isLoosePinned)) {
        item = items[index - 1];
        map.set(
          index,
          !!item &&
            (item.type === "row" ||
              item.type === "show-more" ||
              item.type === "empty-placeholder") &&
            !!item.isIndented
        );
      }
    }
  });
  return map;
}
function computeDropSectionHighlightRect(items, hoveredDropSectionId, virtualizer, top, stickyTop) {
  if (hoveredDropSectionId == null) return null;
  var sectionId = items.some(
      (item) =>
        item.type === "section-header" && (item.collapseId ?? item.id) === hoveredDropSectionId
    )
      ? hoveredDropSectionId
      : normalizeSidebarSectionId(hoveredDropSectionId),
    index = items.findIndex(
      (item) => item.type === "section-header" && (item.collapseId ?? item.id) === sectionId
    ),
    isStatusSection = index < 0 && hoveredDropSectionId.startsWith("status-");
  if (isStatusSection) {
    index = items.findIndex(
      (item) => item.type === "section-header" && (item.collapseId ?? item.id).startsWith("status-")
    );
  }
  if (index < 0) return null;
  var sectionEnd = index;
  for (let m = index + 1; m < items.length; m++) {
    let item = items[m];
    if (!(
      item?.type !== "section-header" ||
      (isStatusSection && (item.collapseId ?? item.id).startsWith("status-"))
    ))
      break;
    if (item?.type !== "spacer") {
      sectionEnd = m;
    }
  }
  items = virtualizer.measurementsCache[index];
  sectionEnd = virtualizer.measurementsCache[sectionEnd];
  if (!items || !sectionEnd) return null;
  virtualizer = virtualizer.options.scrollMargin;
  sectionEnd = sectionEnd.end - virtualizer;
  top =
    index === top
      ? Math.min(Math.max(items.start - virtualizer, stickyTop - virtualizer), sectionEnd)
      : items.start - virtualizer;
  return {
    top: top,
    height: sectionEnd - top,
  };
}
export function VirtualizedConversationList({
  items: items,
  surface = "sidebar",
  subtitleContext: subtitleContext,
  onToggleCollapseSection: onToggleCollapseSection,
  onToggleSectionHeader: onToggleSectionHeader,
  onTogglePagination: onTogglePagination,
  className: className,
  emptyMessage = "No conversations found",
  scrollElementRef: scrollElementRef,
  stickyTopOffset = 0,
  scrollMargin: scrollMargin,
  customHeaderRenderer: customHeaderRenderer,
  getItemProps: getItemProps,
  draggedProjectId: draggedProjectId,
  draggedRowId: draggedRowId,
  onHoverGroupId: onHoverGroupId,
  onFocusGroupId: onFocusGroupId,
  hoveredDropSectionId: hoveredDropSectionId,
  scrollRequest: scrollRequest,
}) {
  var rowCount = React.useMemo(
    () => items.reduce((acc, item) => (item.type === "row" ? acc + 1 : acc), 0),
    [items]
  );
  useReportSidebarListLoaded(rowCount);
  var isTouchInput = useIsTouchInput(),
    rowBottomPadding = isTouchInput ? 2 : 1;
  rowCount = useIsMobileLayout();
  var isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
    isRedesignedSidebar = isSidebarRedesignEnabled && surface === "sidebar",
    subtitleVariants = React.useMemo(
      () => (subtitleContext ? createSubtitleContextVariants(subtitleContext) : undefined),
      [subtitleContext]
    ),
    featureManager = useFeatureManager(),
    enabled = featureManager.get("keybindings")?.enabled ?? true,
    shortcutLabels = React.useMemo(() => {
      if (surface === "sidebar" && isSidebarRedesignEnabled && enabled && !isTouchInput) {
        var labels = SIDEBAR_SELECT_ITEM_COMMANDS.map(
          (item) => featureManager.keybindings.getLabel(item)?.[0]
        );
        return labels.some(Boolean) ? labels : undefined;
      }
    }, [surface, isSidebarRedesignEnabled, enabled, isTouchInput, featureManager]),
    shortcutLabelMap = React.useMemo(() => {
      if (shortcutLabels) {
        var map = new Map();
        let rowIndex = 0;
        for (let qa = 0; qa < items.length && rowIndex < shortcutLabels.length; qa++) {
          if (items[qa].type !== "row") continue;
          let label = shortcutLabels[rowIndex];
          if (label) {
            map.set(qa, label);
          }
          rowIndex++;
        }
      } else map = EMPTY_SHORTCUT_LABEL_MAP;
      return map;
    }, [shortcutLabels, items]),
    isDesktopRedesign = !rowCount && isSidebarRedesignEnabled,
    pinnedSpacingMap = React.useMemo(
      () => (isDesktopRedesign ? buildPinnedSectionSpacingMap(items) : EMPTY_SIDEBAR_SPACING_MAP),
      [isDesktopRedesign, items]
    ),
    hasPinnedHeaders = React.useMemo(() => hasPinnedSectionHeaders(items), [items]),
    pinnedTopPadding = isTouchInput ? 2 : 4,
    isDragActive = draggedRowId != null || draggedProjectId != null,
    ref = React.useRef(null),
    {
      scrollRef: scrollRef,
      overflow: overflow,
      onScroll: onScroll,
    } = useScrollOverflow({
      endThreshold: 1,
    });
  rowCount = React.useCallback(
    (current) => {
      ref.current = current;
      scrollRef(current);
    },
    [scrollRef]
  );
  var sectionHeaderIndices = React.useMemo(() => {
      var indices = [];
      items.forEach((item, index) => {
        if (item.type === "section-header") {
          indices.push(index);
        }
      });
      return indices;
    }, [items]),
    undefinedRef = React.useRef(undefined),
    stableItemRefCallbacks = useStableItemRefCallbacks(items),
    rangeExtractor2 = React.useCallback((range) => {
      range = rangeExtractor(range);
      var stickyIndices = [];
      if (undefinedRef.current !== undefined) {
        stickyIndices.push(undefinedRef.current);
      }
      range = new Set([...stickyIndices, ...range]);
      return Array.from(range).sort((qa, pa) => qa - pa);
    }, []),
    virtualizer = useVirtualizer({
      count: items.length,
      getScrollElement: () => scrollElementRef?.current ?? ref.current,
      scrollMargin: scrollMargin ?? stickyTopOffset,
      rangeExtractor: rangeExtractor2,
      estimateSize: (itemIndex) => {
        var item = items[itemIndex],
          extraBottomPadding = rowBottomPadding - 1;
        if (!item) return 40;
        var extraTopPadding = (itemIndex = pinnedSpacingMap.get(itemIndex)) ? pinnedTopPadding : 0;
        return item.type === "section-header"
          ? 24
          : item.type === "spacer"
            ? item.height
            : item.type === "header"
              ? (itemIndex === undefined ? 36 : 33 + extraTopPadding) + extraBottomPadding
              : item.type === "show-more" || item.type === "empty-placeholder"
                ? 32
                : item.type === "row"
                  ? (subtitleContext?.setting !== "on" ||
                    (isRedesignedSidebar && isLoosePinnedRow(item))
                      ? 33
                      : 49) +
                    extraBottomPadding +
                    extraTopPadding
                  : 33;
      },
      getItemKey: (itemIndex) => items[itemIndex]?.id ?? itemIndex,
      observeElementRect: (element, onResize) =>
        observeElementRect(element, (rect) => {
          onResize({
            width: rect.width || 800,
            height: rect.height || 800,
          });
        }),
      initialRect: {
        width: 800,
        height: 800,
      },
      overscan: 10,
    });
  React.useLayoutEffect(() => {
    if (isSidebarRedesignEnabled) {
      var scrollElement = scrollElementRef?.current ?? ref.current;
      if (scrollElement) {
        scrollElement.querySelectorAll("[data-index]").forEach((item) => {
          virtualizer.measureElement(item);
        });
      }
    }
  }, [
    isSidebarRedesignEnabled,
    virtualizer,
    items,
    subtitleContext?.setting,
    subtitleContext?.groupBy,
  ]);
  scrollMargin = virtualizer.getVirtualItems();
  var stickyTop = (virtualizer.scrollOffset ?? 0) + stickyTopOffset,
    index = scrollMargin.find((item) => item.start + item.size > stickyTop)?.index ?? 0,
    current = React.useMemo(() => {
      if (sectionHeaderIndices.length !== 0)
        return [...sectionHeaderIndices].reverse().find((item) => index >= item);
    }, [sectionHeaderIndices, index]);
  React.useEffect(() => {
    undefinedRef.current = current;
  }, [current]);
  var seqRef = React.useRef(0);
  React.useEffect(() => {
    if (scrollRequest && scrollRequest.seq !== seqRef.current) {
      var index = items.findIndex(
        (item) => item.type === "row" && item.cascadeId === scrollRequest.cascadeId
      );
      if (
        !(index < 0) &&
        ((seqRef.current = scrollRequest.seq),
        virtualizer.scrollToIndex(index, {
          align: "auto",
        }),
        scrollRequest.focus)
      ) {
        var scrollElement = scrollElementRef?.current ?? ref.current,
          rowSelector = `[data-sidebar-row-id="${CSS.escape(scrollRequest.cascadeId)}"] a`;
        requestAnimationFrame(() =>
          scrollElement?.querySelector(rowSelector)?.focus({
            preventScroll: true,
          })
        );
      }
    }
  }, [scrollRequest, items, virtualizer, scrollElementRef]);
  hoveredDropSectionId = computeDropSectionHighlightRect(
    items,
    hoveredDropSectionId,
    virtualizer,
    current,
    stickyTop
  );
  return items.length === 0 ? (
    <div className="flex items-center justify-center p-8 text-muted-foreground select-none">
      {emptyMessage}
    </div>
  ) : (
    React.createElement(
      "div",
      {
        ref: scrollElementRef ? undefined : rowCount,
        tabIndex: scrollElementRef ? undefined : -1,
        onScroll: scrollElementRef ? undefined : onScroll,
        onMouseLeave: () => {
          if (!isDragActive) {
            onHoverGroupId?.(null);
          }
        },
        onBlur: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            onFocusGroupId?.(null);
          }
        },
        "data-testid": "conversation-list-sidebar",
        ["data-sidebar-scroll-container"]: scrollElementRef ? undefined : "true",
        className: joinClassNames(
          "relative w-full",
          !scrollElementRef && "h-full overflow-y-auto overscroll-none outline-none",
          className
        ),
        style: {
          maskImage:
            !scrollElementRef && overflow.bottom
              ? "linear-gradient(to bottom, black calc(100% - 32px), transparent)"
              : undefined,
        },
      },
      <div
        className={joinClassNames("w-full relative", isDragActive && "pointer-events-none")}
        style={{
          height: `${virtualizer.getTotalSize()}px`,
        }}
      >
        {scrollMargin.map((item) => {
          var entry = items[item.index];
          if (!entry) return null;
          var isSectionHeader = entry.type === "section-header",
            customHeader = isSectionHeader && item.index === current,
            ref = isSectionHeader ? sectionHeaderIndices.indexOf(item.index) : -1,
            zIndex = ref >= 0 ? 10 + ref * 10 : 5,
            itemProps = getItemProps?.(entry);
          ref = stableItemRefCallbacks(
            entry.type === "header" && itemProps?.sortableKey
              ? `${entry.id}:${itemProps.sortableKey}`
              : entry.id,
            (element) => {
              virtualizer.measureElement(element);
              itemProps?.ref(element);
            }
          );
          if (customHeader)
            zIndex = {
              position: "sticky",
              top: `${stickyTopOffset}px`,
              zIndex: zIndex,
              width: "100%",
            };
          else {
            customHeader = `translateY(${item.start - virtualizer.options.scrollMargin}px)`;
            var headerId = itemProps?.style?.transform;
            zIndex = {
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              transform: headerId ? `${customHeader} ${headerId}` : customHeader,
              transition: isDragActive ? "transform 150ms cubic-bezier(0.2, 0, 0, 1)" : undefined,
              zIndex: isSectionHeader ? zIndex : 1,
            };
          }
          customHeader =
            (entry.type !== "header" && entry.type !== "section-header") || !customHeaderRenderer
              ? undefined
              : customHeaderRenderer(entry);
          headerId = entry.id.startsWith("header-") ? entry.id.slice(7) : entry.id;
          var groupId =
              entry.type === "section-header"
                ? (entry.collapseId ?? headerId)
                : entry.type === "header"
                  ? headerId
                  : entry.type === "row"
                    ? (entry.folderId ?? entry.groupId)
                    : entry.type === "show-more" || entry.type === "empty-placeholder"
                      ? entry.groupId
                      : undefined,
            isDraggedHeader =
              (entry.type === "header" || entry.type === "section-header") &&
              draggedProjectId === headerId,
            isDraggedRow =
              entry.type === "row" && draggedRowId != null && entry.id === draggedRowId,
            groupBy = subtitleContext?.groupBy,
            isDesktopIndented =
              isDesktopRedesign &&
              (entry.type === "row" ||
                entry.type === "show-more" ||
                entry.type === "empty-placeholder") &&
              !!entry.isIndented;
          return (
            <div
              key={entry.id}
              data-index={item.index}
              data-sidebar-section-id={
                entry.type === "row" ? (entry.groupId ?? "main-section-header") : undefined
              }
              data-sidebar-row-folder-id={
                entry.type === "row" && entry.groupId === "pinned" ? entry.folderId : undefined
              }
              data-sidebar-row-id={entry.type === "row" ? entry.cascadeId : undefined}
              data-sidebar-section-drop-id={
                entry.type === "section-header"
                  ? (entry.collapseId ?? entry.id) === "main-section-header" && groupBy === "none"
                    ? "all"
                    : (entry.collapseId ?? entry.id)
                  : entry.type === "header"
                    ? headerId
                    : entry.type === "empty-placeholder"
                      ? entry.groupId
                      : undefined
              }
              data-sidebar-section-collapsed={
                (entry.type !== "section-header" && entry.type !== "header") ||
                (entry.type !== "header" && !entry.isCollapsible) ||
                !entry.isCollapsed
                  ? undefined
                  : "true"
              }
              ref={ref}
              style={zIndex}
              onPointerDown={itemProps?.onPointerDown}
              onMouseEnter={() => {
                if (!isDragActive) {
                  onHoverGroupId?.(groupId ?? null);
                }
              }}
              onFocus={(event) => {
                onFocusGroupId?.(
                  groupId && event.target.matches(":focus-visible") ? groupId : null
                );
              }}
              className={joinClassNames(
                (entry.type === "header" || isSectionHeader) &&
                  (surface === "background" ? "bg-background" : "bg-sidebar"),
                entry.type === "row" && (isTouchInput ? "pb-0.5" : "pb-[1px]"),
                entry.type === "header" &&
                  (pinnedSpacingMap.has(item.index)
                    ? isTouchInput
                      ? "pb-0.5"
                      : "pb-[1px]"
                    : isTouchInput
                      ? "pt-0.5 pb-0.5"
                      : "pt-1 pb-[1px]"),
                pinnedSpacingMap.get(item.index) && (isTouchInput ? "pt-0.5" : "pt-1"),
                isDesktopIndented && "pl-5"
              )}
            >
              {isDraggedHeader ? (
                <div
                  className={joinClassNames(
                    "w-full border border-dashed border-border rounded-lg",
                    isSectionHeader ? "text-sm h-[calc(1lh+0.5rem)]" : "h-[calc(1lh+0.75rem)]"
                  )}
                />
              ) : isDraggedRow ? (
                <div
                  data-testid="sidebar-drop-preview"
                  className="h-[calc(1lh+0.75rem)] w-full border border-dashed border-primary/60 bg-primary/5 rounded-lg transition-colors"
                />
              ) : isSectionHeader ? (
                (customHeader ?? (
                  <div
                    data-testid="section-header"
                    data-title={entry.title}
                    data-collapsed={!!entry.isCollapsed}
                  >
                    <CollapsibleSectionHeader
                      title={entry.title}
                      headerActions={entry.headerActions}
                      surface={surface}
                      isCollapsible={entry.isCollapsible}
                      isCollapsed={entry.isCollapsed}
                      onToggle={
                        entry.isCollapsible
                          ? () => {
                              onToggleSectionHeader?.(entry.collapseId);
                            }
                          : undefined
                      }
                    />
                  </div>
                ))
              ) : entry.type === "header" ? (
                (customHeader ?? (
                  <div
                    className={joinClassNames(
                      "flex items-center gap-2 px-2 py-1 text-muted-foreground hover:text-secondary-foreground cursor-pointer select-none",
                      surface === "background" ? "bg-background" : "bg-sidebar"
                    )}
                    onClick={() => {
                      onToggleCollapseSection?.(
                        entry.id.startsWith("header-") ? entry.id.slice(7) : entry.id
                      );
                    }}
                  >
                    {entry.icon ?? (
                      <SymbolIcon
                        name={entry.isCollapsed ? "folder" : "folder_open"}
                        size={18}
                        className="shrink-0"
                      />
                    )}
                    <span className="truncate flex-1">{entry.label}</span>
                  </div>
                ))
              ) : entry.type === "row" ? (
                <ConversationRow
                  cascadeId={entry.cascadeId}
                  subtitleContext={
                    subtitleVariants &&
                    resolveRowSubtitleContext(entry, subtitleVariants, isRedesignedSidebar)
                  }
                  isIndented={entry.isIndented}
                  isScrolling={virtualizer.isScrolling}
                  isDragActive={isDragActive}
                  showChatIcon={shouldShowPinnedChatIcon(entry, hasPinnedHeaders)}
                  shortcutLabel={shortcutLabelMap.get(item.index)}
                />
              ) : entry.type === "show-more" ? (
                <SidebarShowMoreButton
                  onClick={() => onTogglePagination?.(entry.groupId)}
                  isIndented={entry.isIndented && !isDesktopRedesign}
                  alignWithRowTitles={
                    isDesktopRedesign ? (entry.isIndented ? "indented" : "flat") : undefined
                  }
                >
                  {entry.label}
                </SidebarShowMoreButton>
              ) : entry.type === "empty-placeholder" ? (
                <span
                  className={joinClassNames(
                    "pr-2.5 select-none opacity-30 py-1.5 flex items-center justify-start truncate whitespace-nowrap",
                    isDesktopIndented ? "pl-2.5" : entry.isIndented ? "pl-[30px]" : "pl-2"
                  )}
                >
                  {isDragActive && entry.groupId?.startsWith("convgroup:")
                    ? "Drop to add to group"
                    : entry.label}
                </span>
              ) : entry.type === "spacer" ? (
                <div
                  style={{
                    height: `${entry.height}px`,
                  }}
                />
              ) : null}
            </div>
          );
        })}
        {hoveredDropSectionId && (
          <div
            data-testid="sidebar-section-highlight"
            className="absolute left-0 w-full pointer-events-none rounded-md ring-1 ring-inset ring-primary/40 bg-primary/5"
            style={{
              top: hoveredDropSectionId.top,
              height: hoveredDropSectionId.height,
              zIndex: 10 + sectionHeaderIndices.length * 10,
            }}
          />
        )}
      </div>
    )
  );
}
export function isGoogleRemoteHost(host) {
  return !!host && /\.c\.(googlers|google)\.com(?::\d+)?$/.test(host);
}
export function parseRemoteHost(host) {
  var atIndex = host.lastIndexOf("@"),
    user = atIndex >= 0 ? host.slice(0, atIndex) : undefined;
  return {
    name: (atIndex >= 0 ? host.slice(atIndex + 1) : host)
      .replace(/:\d+$/, "")
      .replace(/\.c\.(googlers|google)\.com$/, ""),
    user: user || undefined,
  };
}
function RemoteEnvironmentStatus({ label: label, status: status }) {
  var isOnline = status === "online";
  return (
    <span className="flex items-center gap-1.5">
      <span>{label}</span>
      <span aria-hidden="true">{"\u00b7"}</span>
      <span
        className={joinClassNames(
          "inline-block w-1.5 h-1.5 rounded-full",
          isOnline ? "bg-green-500" : "bg-muted-foreground"
        )}
      />
      <span>{status === "starting" ? "Starting" : isOnline ? "Online" : "Offline"}</span>
    </span>
  );
}
export function AgentLocationSelector({
  location: agentLocation,
  onSelectLocal: onSelectLocal,
  onSelectCloud: onSelectCloud,
  localMachine: localMachine,
  environments: environments,
  localUnavailableReason: localUnavailableReason,
  cloudHint: cloudHint,
  menuSide = "bottom",
  iconOnly = false,
  busyLabel: busyLabel,
  cloudDescription: cloudDescription,
  localDescription: localDescription,
}) {
  var [open, handleOpenChange] = React.useState(false),
    name = localMachine.name ?? "This Computer",
    locationLabel =
      agentLocation.kind === "cloud"
        ? environments.find((item) => item.id === agentLocation.environmentId)
        : undefined,
    selectedEnvironment = locationLabel ?? environments[0];
  locationLabel =
    agentLocation.kind === "local"
      ? name
      : locationLabel && locationLabel.id !== "default"
        ? locationLabel.name
        : "Remote";
  var isLocalAvailable = !localUnavailableReason,
    id = React.useId(),
    ariaLabel = busyLabel
      ? `Where the agent runs, current: ${locationLabel} (${busyLabel})`
      : `Where the agent runs, current: ${locationLabel}`;
  if (busyLabel)
    var name2 = (
      <LoadingSpinner size={16} className="shrink-0" data-testid="location-cloning-spinner" />
    );
  else {
    a: switch (agentLocation.kind) {
      case "local":
        name2 = "monitor";
        break a;
      case "cloud":
        name2 = "cloud";
        break a;
      default:
        name2 = "computer";
    }
    name2 = <SymbolIcon name={name2} size={16} className="shrink-0" />;
  }
  return (
    <>
      <DropdownMenu open={open} onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger asChild>
          {iconOnly ? (
            <Button
              variant="ghost"
              size="icon-lg"
              data-testid="location-selector-trigger"
              data-tooltip-id={id}
              aria-label={ariaLabel}
              className="rounded-full text-foreground hover:text-foreground"
            >
              {name2}
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="custom"
              data-testid="location-selector-trigger"
              data-tooltip-id={id}
              aria-label={ariaLabel}
              className="py-1 text-base rounded-full gap-1 pl-2 pr-1.5 max-w-[200px] w-fit select-none font-normal text-foreground hover:text-foreground"
            >
              {name2}
              <span className="truncate flex-1 min-w-0">{locationLabel}</span>
              <SymbolIcon name="keyboard_arrow_down" size={14} className="shrink-0 -ml-0.5" />
            </Button>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="border-border w-[280px] max-w-[80vw]"
          side={menuSide}
          align={iconOnly ? "end" : "start"}
        >
          <DropdownMenuItem
            size="lg"
            data-testid="location-local"
            selected={agentLocation.kind === "local"}
            disabled={!isLocalAvailable}
            icon={<SymbolIcon name="monitor" size={16} />}
            description={
              localUnavailableReason ??
              (localDescription && (
                <span className="block whitespace-normal break-words">{localDescription}</span>
              ))
            }
            onClick={() => {
              if (isLocalAvailable) {
                onSelectLocal();
              }
            }}
          >
            <span className="flex items-baseline gap-1.5 min-w-0">
              <span className="truncate">{name}</span>
              {localMachine.user && (
                <span className="shrink-0 text-sm font-mono text-muted-foreground">
                  {"\u2014 "}
                  {localMachine.user}
                </span>
              )}
            </span>
          </DropdownMenuItem>
          {(() => {
            var defaultEnvironment =
              environments.find((item) => item.id === "default") ?? environments[0];
            if (!defaultEnvironment) return null;
            var otherEnvironments = environments.filter(
                (item) => item.id !== defaultEnvironment.id
              ),
              renderEnvironmentItem = (env, description) => {
                var selected = agentLocation.kind === "cloud" && env.id === selectedEnvironment.id;
                description = env.status ? (
                  <RemoteEnvironmentStatus label={env.kindLabel ?? "Remote"} status={env.status} />
                ) : description ? (
                  (cloudHint ?? cloudDescription)
                ) : (
                  (cloudHint ?? env.kindLabel)
                );
                return (
                  <DropdownMenuItem
                    key={env.id}
                    size="lg"
                    data-testid={
                      env.id === "default" ? "location-cloud" : `location-cloud-${env.id}`
                    }
                    data-env-id={env.id}
                    selected={selected}
                    icon={<SymbolIcon name="cloud" size={16} />}
                    description={description}
                    onClick={() => {
                      onSelectCloud(env.id);
                    }}
                  >
                    {env.name}
                  </DropdownMenuItem>
                );
              };
            return (
              <>
                {renderEnvironmentItem(defaultEnvironment, true)}
                {otherEnvironments.length > 0 && (
                  <OverlayMenuSubmenu title="More cloud environments">
                    <OverlayMenuSubmenuTrigger
                      data-testid="location-more-cloud"
                      selected={
                        agentLocation.kind === "cloud" &&
                        otherEnvironments.some((item) => item.id === selectedEnvironment.id)
                      }
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <SymbolIcon
                          name="more_horiz"
                          size={16}
                          className="shrink-0 text-secondary-foreground"
                        />
                        <span className="truncate">More cloud environments</span>
                      </span>
                    </OverlayMenuSubmenuTrigger>
                    <DropdownMenuContent
                      side="right"
                      align="start"
                      collisionBoundary="viewport"
                      className="border-border w-[280px] max-w-[80vw]"
                    >
                      {otherEnvironments.map((item) => renderEnvironmentItem(item, false))}
                    </DropdownMenuContent>
                  </OverlayMenuSubmenu>
                )}
              </>
            );
          })()}
        </DropdownMenuContent>
      </DropdownMenu>
      {!open && (iconOnly || busyLabel) && (
        <CompactTooltipBaseUi
          id={id}
          place="top"
          openEvents={{
            focus: false,
          }}
        >
          {busyLabel ?? locationLabel}
        </CompactTooltipBaseUi>
      )}
    </>
  );
}
export function isRemoteAicodeProject(projectEntry) {
  return projectEntry?.project.backendType === 2 && !projectEntry.isPlaceholder;
}
export function isRemoteEnterpriseProject(projectEntry) {
  return projectEntry?.project.backendType === 3 && !projectEntry.isPlaceholder;
}
export function IconCornerBadge({ icon: icon, className: className, ...rest }) {
  return (
    <span
      {...rest}
      className={joinClassNames(
        "absolute -bottom-0.5 -right-0.5 flex items-center justify-center rounded-full",
        className
      )}
    >
      <SymbolIcon name={icon} size={10} />
    </span>
  );
}
export function useProjectBadge(project) {
  var stateProvider = useFeatureManager().get("projectBadge") ?? noopStateProvider;
  return useObservableSelector(stateProvider, PROJECT_BADGE_SELECTOR_OPTIONS, project);
}
export function getSshHostEntrypoints(options) {
  return options.handleStartSshHostProject
    ? [
        {
          label: "SSH Host\u2026",
          tooltipText:
            "Create a project on a machine you reach over SSH. It opens in that host's own window.",
          disabled: false,
          icon: icon3,
          onClick: options.handleStartSshHostProject,
          type: "SSH_HOST",
        },
      ]
    : [];
}
export function SshHostSubmenuList({ query: query }) {
  var sshRemote = getEnabledLocalSshFeature(useFeatureManager());
  return sshRemote ? <SshHostSubmenuContent sshRemote={sshRemote} query={query} /> : null;
}
function SshHostSubmenuContent({ sshRemote: sshRemote, query: query }) {
  var dispatch = useDispatch(),
    connectSshHost = useConnectSshHost(sshRemote),
    selector = useSelector(selectSshConnectAttempt),
    { hosts: hosts, status: status } = useSshRemoteHosts(sshRemote, null),
    { hidden: hidden } = useHiddenSshConfigHosts(null),
    {
      recent: recent,
      config: config,
      hidden: hidden2,
    } = React.useMemo(() => partitionSshHosts(hosts, null, hidden), [hosts, hidden]),
    connectingAttempt = selector?.phase === "connecting" ? selector : null,
    handleSelectHost = ({ host: host, configFile: configFile }) => {
      dispatch(openSshConnectDialog("newProject"));
      var preloaded =
        configFile === null && normalizeSshConfigHosts(hosts?.configHosts).includes(host);
      connectSshHost({
        host: host,
        intent: "newProject",
        configFile: configFile,
        preloaded: preloaded,
      });
    },
    normalizedQuery = query.trim().toLowerCase();
  sshRemote = (hostEntries) =>
    normalizedQuery
      ? hostEntries.filter(({ host: host }) => host.toLowerCase().includes(normalizedQuery))
      : hostEntries;
  sshRemote = [
    {
      label: "Recent",
      icon: "history",
      entries: sshRemote(recent),
    },
    {
      label: "SSH Config",
      icon: "terminal",
      entries: sshRemote(config),
    },
  ].filter((item) => item.entries.length > 0);
  var content;
  if (hosts) {
    if (sshRemote.length === 0) {
      content = (
        <PickerStatusMessage>
          {formatEmptySshHostsMessage(normalizedQuery !== "", hidden2.length)}
        </PickerStatusMessage>
      );
    } else {
      content = sshRemote.map(({ label: label, icon: icon, entries: entries }, index) => (
        <DropdownMenuGroup key={label} className={index > 0 ? "mt-1.5" : undefined}>
          <OverlayMenuGroupLabel>{label}</OverlayMenuGroupLabel>
          {entries.map((item) =>
            React.createElement(
              DropdownMenuItem,
              {
                key: JSON.stringify([item.host, item.configFile]),
                "data-testid": "ssh-host-project-item",
                ["data-ssh-host"]: item.host,
                ["data-ssh-config-file"]: item.configFile ?? undefined,
                disabled: connectingAttempt !== null,
                onClick: () => {
                  handleSelectHost(item);
                },
              },
              <SymbolIcon
                name={icon}
                size={16}
                className="text-secondary-foreground shrink-0 w-4 h-4"
              />,
              <span className="truncate flex-1 min-w-0" title={item.host}>
                {item.host}
              </span>,
              item.configFile && (
                <span
                  className="shrink-0 max-w-[40%] truncate text-sm text-muted-foreground"
                  title={item.configFile}
                >
                  {platformBasename(item.configFile)}
                </span>
              )
            )
          )}
        </DropdownMenuGroup>
      ));
    }
  } else {
    content =
      status === "failed" ? (
        <PickerStatusMessage>{"Couldn't load your SSH hosts"}</PickerStatusMessage>
      ) : (
        <DropdownMenuItem disabled>
          <span className="truncate flex-1 min-w-0 text-muted-foreground">
            {"Loading Hosts\u2026"}
          </span>
        </DropdownMenuItem>
      );
  }
  return (
    <>
      {connectingAttempt && (
        <div
          role="presentation"
          className="flex items-center gap-1.5 px-2 py-1 text-sm text-muted-foreground"
        >
          <LoadingSpinner size={14} className="shrink-0" />
          <span className="truncate min-w-0">{formatSshConnectProgress(connectingAttempt)}</span>
        </div>
      )}
      {content}
    </>
  );
}
export function __initModule() {
  STATUS_BANNER_STYLES = {
    success: {
      box: "border-emerald-500/30 bg-emerald-500/10",
      icon: "check_circle",
      iconColor: "text-emerald-500",
    },
    warning: {
      box: "border-amber-500/30 bg-amber-500/10",
      icon: "warning",
      iconColor: "text-amber-500",
    },
    error: {
      box: "border-error/30 bg-error/10",
      icon: "error",
      iconColor: "text-error",
    },
  };
  renderMcpStatusDot2 = (serverStatus, needsSignIn = false) => {
    if (needsSignIn && serverStatus === cortexPb.McpServerStatus.READY)
      return (
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-amber-500"
          title="Sign-in required"
        />
      );
    switch (serverStatus) {
      case cortexPb.McpServerStatus.READY:
        return (
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-green-500" title="Ready" />
        );
      case cortexPb.McpServerStatus.PENDING:
        return (
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-yellow-500 animate-pulse"
            title="Pending"
          />
        );
      case cortexPb.McpServerStatus.ERROR:
        return <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-red-500" title="Error" />;
      default:
        return (
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gray-500" title="Disabled" />
        );
    }
  };
  SLASH_COMMAND_NAME_REGEX = /^[a-zA-Z0-9_-]+$/;
  HOOK_LIFECYCLE_EVENTS = new Set(
    "SessionStart PreInvocation PostInvocation Stop PreToolUse PostToolUse SessionEnd".split(" ")
  );
  SidecarEventPayload = ({ payload: payload }) =>
    payload ? (
      payload.event && payload.event.case === "sendMessage" ? (
        <span className="text-secondary-foreground font-medium text-base select-text truncate text-left block w-full">
          Sent Message
        </span>
      ) : payload.event && payload.event.case === "newConversation" ? (
        <span className="text-secondary-foreground font-medium text-base select-text truncate text-left block w-full">
          New Conversation
        </span>
      ) : (
        <span className="font-mono text-[10px] break-all opacity-70 select-all text-left block w-full leading-normal">
          {"Payload: "}
          {stringifyWithBigInt(payload)}
        </span>
      )
    ) : null;
  SidecarLogsViewer = ({
    sidecarId: sidecarId,
    subscribeToLogs: subscribeToLogs,
    selectedLogFile: selectedLogFile,
  }) => {
    var [logs, setLogs] = React.useState(""),
      [isLoading, setIsLoading] = React.useState(false),
      [errorMessage, setErrorMessage] = React.useState(null),
      ref = React.useRef(null),
      ref2 = React.useRef(true);
    React.useEffect(() => {
      if (ref2.current && ref.current) {
        ref.current.scrollTop = ref.current.scrollHeight;
      }
    }, [logs]);
    React.useEffect(() => {
      setLogs("");
      setErrorMessage(null);
    }, [sidecarId, selectedLogFile]);
    React.useEffect(() => {
      if (subscribeToLogs) {
        setIsLoading(true);
        setErrorMessage(null);
        var unsubscribe = subscribeToLogs(
          sidecarId,
          (logText) => {
            setLogs(logText);
            setIsLoading(false);
            setErrorMessage(null);
          },
          (error) => {
            error = connectErrorFrom(error);
            setErrorMessage(error.message);
            setIsLoading(false);
            return error.code === 9 ? (unsubscribe(), false) : true;
          },
          selectedLogFile
        );
        return () => {
          unsubscribe();
        };
      }
    }, [sidecarId, subscribeToLogs, selectedLogFile]);
    return (
      <div className="flex-grow flex flex-col overflow-hidden">
        {errorMessage && (
          <div className="text-red-500 text-sm p-3 border border-red-200 rounded-xl mb-4 shrink-0 select-text">
            {errorMessage}
          </div>
        )}
        <div
          ref={ref}
          onScroll={() => {
            var scrollContainer = ref.current;
            if (scrollContainer) {
              ref2.current =
                scrollContainer.scrollHeight - scrollContainer.scrollTop <=
                scrollContainer.clientHeight + 20;
            }
          }}
          data-testid="sidecar-logs-content"
          className="space-y-0.5 font-mono text-sm text-foreground border bg-muted rounded-xl p-3 flex-grow overflow-y-auto"
        >
          {isLoading && !logs ? (
            <p className="text-muted-foreground text-sm select-none">Loading logs...</p>
          ) : (
            <pre className="whitespace-pre-wrap select-text">{logs || "No logs available."}</pre>
          )}
        </div>
      </div>
    );
  };
  SidecarLogsModal = ({
    isOpen: isOpen,
    sidecarId: sidecarId,
    onClose: onClose,
    subscribeToLogs: subscribeToLogs,
    listLogs: listLogs,
  }) => {
    var [logFiles, setLogFiles] = React.useState([]),
      [value, handleValueChange] = React.useState("");
    React.useEffect(() => {
      if (isOpen && listLogs) {
        listLogs(sidecarId)
          .then((result) => {
            setLogFiles(result);
            if (result.length > 0) {
              handleValueChange(result[0]);
            }
          })
          .catch((error) => {
            console.error("Failed to list logs in modal", error);
          });
      } else {
        setLogFiles([]);
        handleValueChange("");
      }
    }, [isOpen, sidecarId, listLogs]);
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        className="rounded-xl max-w-xl w-full h-[520px] flex flex-col"
      >
        <div className="px-3 flex flex-col h-full min-h-0" data-testid="sidecar-logs-modal">
          <div className="flex items-center justify-between mb-4 shrink-0">
            <div className="flex items-center gap-3 select-none">
              <div className="flex items-center gap-2 shrink-0">
                <SymbolIcon name="terminal" size={20} className="text-muted-foreground" />
                <h2 className="text-xl font-semibold text-foreground">Task Logs</h2>
              </div>
              {logFiles.length > 0 && (
                <Select value={value} onValueChange={handleValueChange} nativeOnMobile>
                  <SelectTrigger asChild>
                    <button className="h-8 px-2 rounded border text-sm bg-muted rounded-md flex items-center gap-1">
                      <span>{formatLogFilenameTimestamp(value)}</span>
                      <SymbolIcon
                        name="keyboard_arrow_down"
                        className="w-4 h-4 text-muted-foreground"
                      />
                    </button>
                  </SelectTrigger>
                  <SelectContent scrollable>
                    {logFiles.map((value) => (
                      <SelectItem key={value} value={value}>
                        {formatLogFilenameTimestamp(value)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close Logs Modal">
              <SymbolIcon name="close" size={16} />
            </Button>
          </div>
          <div className="flex-grow min-h-0 overflow-hidden relative flex flex-col">
            <SidecarLogsViewer
              sidecarId={sidecarId}
              subscribeToLogs={subscribeToLogs}
              selectedLogFile={value}
            />
          </div>
        </div>
      </Modal>
    );
  };
  PLUGIN_HEALTH_BADGE_CLASSES = {
    ready: "bg-primary text-primary-foreground",
    signInRequired: "bg-amber-500 text-white",
    setupRequired: "bg-amber-500 text-white",
    error: "bg-error text-white",
    starting: "bg-muted text-muted-foreground",
  };
  PLUGIN_HEALTH_ICONS = {
    ready: "check",
    signInRequired: "lock",
    setupRequired: "tune",
    error: "priority_high",
  };
  SKILL_MATCH_STOPWORDS = new Set(
    "add basics build cloud database dev fix gcp google guidance plugin setup use".split(" ")
  );
  EMPTY_SERVER_NAME_SET = new Set();
  MCP_SPEC_STATUS_LABELS = {
    starting: "Starting...",
    stopping: "Stopping...",
    disabled: "Disabled",
    idle: undefined,
  };
  PLUGIN_DETAIL_TABS = [
    {
      id: "overview",
      label: "Overview",
    },
    {
      id: "accounts",
      label: "Accounts",
    },
    {
      id: "skills",
      label: "Skills",
    },
    {
      id: "mcp",
      label: "MCP",
    },
    {
      id: "agents",
      label: "Agents",
    },
    {
      id: "hooks",
      label: "Hooks",
    },
    {
      id: "rules",
      label: "Rules",
    },
    {
      id: "uiExtensions",
      label: "UI Plugins",
    },
    {
      id: "sidecars",
      label: "Automations",
    },
    {
      id: "context-providers",
      label: "Context Providers",
    },
  ];
  RunCommandLineDisplay = ({ step: step, onCopy: onCopy }) => {
    var [copied, setCopied] = React.useState(false),
      {
        workspaceInfo: { homeDir: homeDir, workspaceUris: workspaceUris },
        tokenizationService: tokenizationService,
      } = useCortexStepHandler(),
      id = React.useId(),
      id2 = React.useId(),
      promptSymbol = navigator.userAgent.toLowerCase().includes("windows") ? ">" : "$",
      formattedCwd = formatCompactPath(step.cwd, homeDir, workspaceUris),
      compactCwd = step.cwd ? formatCompactPath(step.cwd, homeDir, workspaceUris, 15) : "",
      commandLine = React.useMemo(() => {
        var cmdLine = step.commandLine;
        if (cmdLine === "") {
          cmdLine = [step.command]
            .concat(step.args)
            .map((item) =>
              /[\\'"$`!&|<>;*?{}()[\]#~=:\s]/.test(item) ? `'${item.replace(/'/g, "'\\''")}'` : item
            )
            .join(" ");
        }
        return cmdLine;
      }, [step.commandLine, step.command, step.args]),
      handleClick = React.useCallback(
        (event) => {
          if (onCopy) {
            onCopy(commandLine);
          }
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
          }, 1e3);
          event.stopPropagation();
        },
        [commandLine, onCopy]
      ),
      hasError = step.exitCode !== undefined && step.exitCode !== 0;
    return (
      <div className="flex grow items-start justify-between px-2 py-1 relative cursor-default">
        <pre className="max-h-[120px] flex-1 overflow-y-auto whitespace-pre-wrap break-all font-mono">
          {step.cwd && (
            <>
              <span
                data-tooltip-id={id}
                className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-muted-foreground"
              >
                {compactCwd}
              </span>
              <CompactTooltipBaseUi id={id} place="top-start">
                {"Working Directory: "}
                {formattedCwd}
              </CompactTooltipBaseUi>
            </>
          )}
          <span className="text-muted-foreground"> {promptSymbol} </span>
          <HighlightedCommandLine
            commandLine={commandLine}
            shellName={step.shellName || undefined}
            tokenizationService={tokenizationService}
          />
        </pre>
        <div
          className="absolute top-[3px] right-[3px] flex items-center pl-6 transition-all duration-150 can-hover:opacity-0 group-hover/run-command:opacity-100 group-focus-within/run-command:opacity-100 can-hover:pointer-events-none group-hover/run-command:pointer-events-auto group-focus-within/run-command:pointer-events-auto"
          style={{
            background: "linear-gradient(to right, transparent 0%, var(--background) 30%)",
          }}
        >
          <button
            type="button"
            aria-label="Copy Command"
            data-tooltip-id={id2}
            className="cursor-pointer items-center justify-center rounded-md p-1 text-secondary-foreground hover:text-foreground pointer-events-auto"
            onClick={handleClick}
          >
            {copied ? (
              <SymbolIcon name="check" className="h-4 w-4" />
            ) : (
              <SymbolIcon name="content_copy" className="h-4 w-4" />
            )}
          </button>
          {hasError && (
            <div className="flex items-center justify-center text-red-500 h-6 w-6">
              <SymbolIcon name="error" className="h-4 w-4" />
            </div>
          )}
        </div>
        <CompactTooltipBaseUi id={id2} place="top">
          {copied ? "Copied!" : "Copy Command"}
        </CompactTooltipBaseUi>
      </div>
    );
  };
  commandLineDisplay = (props) => {
    var clipboardService = useAgentManagerServicesContext().editor?.clipboardService,
      handleCopy = React.useCallback(
        (text) => {
          if (clipboardService) {
            clipboardService.writeClipboardText(text);
          }
        },
        [clipboardService]
      );
    return <RunCommandLineDisplay {...props} onCopy={handleCopy} />;
  };
  TEMP_MEDIA_STORAGE_DIRS = new Set(["tempmediaStorage", ".tempmediaStorage"]);
  useRetargetStagedUpload = (cascadeId) => {
    var dispatch = useDispatch(),
      store = useStore(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      currentWorkspaceUri = useCurrentWorkspaceUri(),
      isArtifactUri = useIsArtifactUri(cascadeId),
      setTabSearchParam = useSetTabSearchParam(),
      latestRef4 = useLatestRef4(useTabSearchParam());
    return React.useCallback(
      (content) => {
        if (isAuxPaneRedesignEnabled && cascadeId) {
          var panelScope = createSidePanelV2Scope({
              cascadeId: cascadeId,
            }),
            tabId = getSidePanelV2Pane(store.getState().sidePanelV2, panelScope),
            matchingTempMediaTabs = findMatchingTempMediaTabs(tabId?.tabs ?? [], content);
          if (tabId && matchingTempMediaTabs.length !== 0) {
            try {
              var targetUri = matchUriAuthority(
                parseUri2(content).toString(),
                currentWorkspaceUri ? currentWorkspaceUri : undefined
              );
            } catch {
              return;
            }
            content = isArtifactUri(targetUri)
              ? {
                  type: "artifactView",
                  artifactView: {
                    artifact: createArtifactRef(
                      targetUri
                        .with({
                          fragment: null,
                        })
                        .toString()
                    ),
                    cascadeId: cascadeId,
                  },
                }
              : {
                  type: "fileView",
                  fileView: {
                    fileUri: targetUri.toString(),
                    cascadeId: cascadeId,
                  },
                };
            tabId = tabId.activeTabId;
            targetUri = false;
            for (let tab of matchingTempMediaTabs) {
              targetUri ||= tab.id === tabId || tab.id === latestRef4.current;
              dispatch(
                transformTabAndClearPaneData({
                  panelScope: panelScope,
                  sourceTabId: tab.id,
                  content: content,
                })
              );
            }
            if (targetUri) {
              setTabSearchParam(getSidePanelTabId(content));
            } else {
              if (tabId !== undefined) {
                dispatch(
                  setActiveTab({
                    panelScope: panelScope,
                    tabId: tabId,
                  })
                );
              }
            }
          }
        }
      },
      [
        isAuxPaneRedesignEnabled,
        cascadeId,
        store,
        currentWorkspaceUri,
        isArtifactUri,
        dispatch,
        latestRef4,
        setTabSearchParam,
      ]
    );
  };
  selectAgentBrowserTools = (preferences) =>
    preferences.getPrefValue("agentBrowserTools")
      ? codeiumCommonPb.AgentBrowserTools.ENABLED
      : codeiumCommonPb.AgentBrowserTools.DISABLED;
  useBuildStepHandler = (cascadeId, b) => {
    var projectId = useCascadeProjectId(cascadeId),
      windowNavigationFeature = useFeatureManager().get("windowNavigationFeature"),
      openAuxTab = useOpenAuxTab(),
      panelScope = useResolvedPanelScope(cascadeId, b),
      { inputBoxRef: inputBoxRef, getLexicalEditor: getLexicalEditor } =
        React.useContext(InputBoxContext),
      {
        product: { customLinks: customLinks },
      } = useAgentWindowConfig(),
      resolveArtifactUrl = useResolveArtifactUrl(),
      { logEvent: logEvent } = useLogEvent(),
      { captureScreenshot: captureScreenshot, captureConsoleLogs: captureConsoleLogs } =
        useAgentServiceContext(),
      browserToolsEnabled = useAgentBrowserToolsSetting(),
      dispatch = useDispatch(),
      openConversation2 = useOpenConversation(),
      openLink = useOpenLink(cascadeId),
      retargetStagedUpload = useRetargetStagedUpload(cascadeId),
      artifactsDir = useArtifactsDir(cascadeId),
      openFile = React.useCallback(
        async (uri, startLine, endLine = startLine, options) => {
          var isDirectory = classifyArtifactUri(uri, artifactsDir ?? "_");
          if (isConversationBrainPath(isDirectory) && isDirectory.kind !== 8)
            openConversation2(isDirectory.cascadeId);
          else {
            isDirectory = options?.isDirectory;
            var useExternalBrowser = !(
              !options?.useExternalBrowser && options?.target !== "external"
            );
            if (startLine === undefined || endLine === undefined) {
              openLink(uri, {
                isDirectory: isDirectory,
                event: options?.event,
                useExternalBrowser: useExternalBrowser,
                target: options?.target,
              });
            } else {
              uri = parseUri2(uri).with({
                fragment: formatLineRangeFragment(startLine, endLine),
              });
              openLink(uri, {
                isDirectory: isDirectory,
                event: options?.event,
                useExternalBrowser: useExternalBrowser,
                target: options?.target,
              });
            }
          }
        },
        [openLink, artifactsDir, openConversation2]
      ),
      openConversation = useOpenConversationLink(cascadeId),
      openDiff = React.useCallback(
        async (fileUri, originalContents, modifiedContents) => {
          if (windowNavigationFeature?.openDiff)
            windowNavigationFeature.openDiff(fileUri, originalContents, modifiedContents);
          else if (panelScope) {
            var language = parseUri2(fileUri);
            language = resolveLanguageFromPath(language.path);
            openAuxTab(
              {
                type: "fileView",
                fileView: {
                  fileUri: fileUri,
                  cascadeId: cascadeId,
                  showDiff: true,
                  diffSource: {
                    kind: "singleEdit",
                  },
                  diff: {
                    originalContents: originalContents,
                    modifiedContents: modifiedContents,
                    language: language,
                  },
                },
              },
              undefined,
              {
                panelScope: panelScope,
              }
            );
          }
        },
        [openAuxTab, windowNavigationFeature, panelScope, cascadeId]
      ),
      openReadOnlyDiff = React.useCallback(
        async (fileUri, originalContents, modifiedContents) => {
          openDiff(fileUri, originalContents, modifiedContents);
        },
        [openDiff]
      ),
      isViewOnlyMode = React.useCallback(() => false, []),
      openVirtualFile = React.useCallback(
        async (virtualFile) => {
          if (panelScope) {
            openAuxTab(
              {
                type: "virtualFileView",
                virtualFileView: {
                  contents: virtualFile.text || "",
                },
              },
              undefined,
              {
                panelScope: panelScope,
              }
            );
          }
        },
        [openAuxTab, panelScope]
      ),
      openIssueReporter = React.useCallback(async () => {
        var reportIssue = customLinks?.reportIssue;
        if (reportIssue) {
          windowOpen(window, reportIssue, "_blank");
        }
      }, [customLinks]),
      handleClickActiveBrowserPage = React.useCallback(
        (browserPage) => {
          logEvent(analyticsEvents.BROWSER_TOOLBAR_INSERT_PAGE_MENTION);
          var lexicalEditor = getLexicalEditor();
          if (lexicalEditor) {
            browserPage = create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "browserPage",
                value: {
                  title: browserPage.pageTitle,
                  url: browserPage.url,
                  pageId: browserPage.pageId,
                  visibleTextContent: "",
                },
              },
            });
            insertContextScopeMention(lexicalEditor, browserPage);
            insertTextIntoEditor(lexicalEditor, " ");
          }
        },
        [getLexicalEditor, logEvent]
      ),
      handleCaptureScreenshot = React.useCallback(
        async (browserPage) => {
          logEvent("BROWSER_PAGE_CAPTURE_SCREENSHOT");
          try {
            let screenshot = await captureScreenshot(browserPage.pageId);
            if (screenshot) {
              inputBoxRef.current?.setMediaAttachments((prev) => [...prev, screenshot]);
            } else {
              console.error("No screenshot returned from captureScreenshot RPC");
            }
          } catch (error) {
            undefined;
            console.error("Failed to capture screenshot:", error);
          }
        },
        [captureScreenshot, inputBoxRef, logEvent]
      ),
      handleCaptureConsoleLogs = React.useCallback(
        async (browserPage) => {
          let lexicalEditor = getLexicalEditor();
          if (lexicalEditor) {
            logEvent("BROWSER_PAGE_CAPTURE_CONSOLE_LOGS");
            try {
              var value = await captureConsoleLogs(browserPage.pageId);
            } catch (error) {
              console.error("Failed to capture browser console logs:", error);
              return;
            }
            if (value) {
              var contextScopeItem = create(codeiumCommonPb.ContextScopeItemSchema, {
                scopeItem: {
                  case: "consoleLog",
                  value: value,
                },
              });
              insertContextScopeMention(lexicalEditor, contextScopeItem);
              insertTextIntoEditor(lexicalEditor, " ");
            } else console.error("Failed to capture browser console logs: No console logs found");
          }
        },
        [getLexicalEditor, captureConsoleLogs, logEvent]
      ),
      openModal = React.useCallback(
        (modalParams) => {
          if (modalParams.modalType === "BROWSER_SUBAGENT_TRAJECTORY" && panelScope) {
            openAuxTab(
              {
                type: "browserSubagentView",
                browserSubagentView: {
                  subtrajectoryId: modalParams.modalProps.subtrajectory.trajectoryId,
                  subtrajectory: toJsonString(
                    geminiCoderTrajectoryPb.TrajectorySchema,
                    modalParams.modalProps.subtrajectory
                  ),
                  taskName: modalParams.modalProps.taskName,
                  isRunning: modalParams.modalProps.isRunning,
                },
              },
              undefined,
              {
                panelScope: panelScope,
              }
            );
          }
        },
        [openAuxTab, panelScope]
      ),
      updateModalProps = React.useCallback(
        (modalParams) => {
          if (modalParams.modalType === "BROWSER_SUBAGENT_TRAJECTORY" && panelScope) {
            dispatch(
              updateBrowserSubagentView({
                panelScope: panelScope,
                viewState: {
                  subtrajectoryId: modalParams.modalProps.subtrajectory.trajectoryId,
                  subtrajectory: toJsonString(
                    geminiCoderTrajectoryPb.TrajectorySchema,
                    modalParams.modalProps.subtrajectory
                  ),
                  taskName: modalParams.modalProps.taskName,
                  isRunning: modalParams.modalProps.isRunning,
                },
              })
            );
          }
        },
        [dispatch, panelScope]
      );
    b = useCascadeConfig(cascadeId);
    var getRevertPreviews = useGetRevertPreviews(b),
      revertToIndex = useRevertToStep(b),
      openSettings = useSettingsFeature().useOpenSettings(),
      openSetting = React.useCallback(
        async (targetSetting) => {
          var settingDef = (targetSetting = targetSetting.settingId)
            ? defaultSettingsRegistry.get(targetSetting)
            : undefined;
          openSettings({
            targetScreen: settingDef?.screen,
            targetSetting: targetSetting,
          });
        },
        [openSettings]
      ),
      openWorkflow = React.useCallback(
        (workflowUri) => {
          openLink(workflowUri);
        },
        [openLink]
      ),
      {
        useAICredits: useAICredits,
        availableCredits: availableCredits,
        minimumCreditAmountForUsage: minimumCreditAmountForUsage,
      } = useSelector(selectCreditsState),
      openConversationFromSource = useOpenConversationFromSource(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      onViewSubagent = React.useCallback(
        (subagentInfo) => {
          if (cascadeId) {
            if (isAuxPaneRedesignEnabled) {
              openAuxTab(
                {
                  type: "subagentView",
                  subagentView: {
                    childCascadeId: subagentInfo.conversationId,
                    title: subagentInfo.toolSummary || subagentInfo.subagentName,
                  },
                },
                undefined,
                {
                  panelScope: panelScope,
                  source: "step_handler",
                }
              );
            } else {
              dispatch(
                slice.actions.viewSubagent({
                  parentConversationId: cascadeId,
                  childConversationId: subagentInfo.conversationId,
                  subagentName: subagentInfo.subagentName,
                  toolSummary: subagentInfo.toolSummary,
                })
              );
              openConversationFromSource(cascadeId, subagentInfo.conversationId);
            }
          }
        },
        [
          cascadeId,
          dispatch,
          openConversationFromSource,
          isAuxPaneRedesignEnabled,
          openAuxTab,
          panelScope,
        ]
      ),
      openMcpAppInAuxPane = React.useCallback(
        (mcpAppParams) => {
          if (panelScope) {
            var {
              argumentsJson: argumentsJson,
              callToolResultJson: callToolResultJson,
              ...mcpAppInfo
            } = mcpAppParams;
            openAuxTab(
              createMcpAppViewTab(
                mcpAppInfo,
                argumentsJson !== undefined || callToolResultJson !== undefined
                  ? {
                      argumentsJson: argumentsJson,
                      callToolResultJson: callToolResultJson,
                    }
                  : undefined
              ),
              undefined,
              {
                panelScope: panelScope,
                source: "step_handler",
              }
            );
          }
        },
        [openAuxTab, panelScope]
      );
    return React.useMemo(
      () => ({
        projectId: projectId,
        openFile: openFile,
        openReadOnlyDiff: openReadOnlyDiff,
        isViewOnlyMode: isViewOnlyMode,
        logEvent: logEvent,
        openVirtualFile: openVirtualFile,
        openIssueReporter: openIssueReporter,
        handleClickActiveBrowserPage: handleClickActiveBrowserPage,
        handleCaptureScreenshot: handleCaptureScreenshot,
        openModal: openModal,
        updateModalProps: updateModalProps,
        handleCaptureConsoleLogs: handleCaptureConsoleLogs,
        openSetting: openSetting,
        getRevertPreviews: getRevertPreviews,
        revertToIndex: revertToIndex,
        openWorkflow: openWorkflow,
        openConversation: openConversation,
        retargetStagedUpload: retargetStagedUpload,
        browserToolsEnabled: browserToolsEnabled,
        resolveArtifactUrl: resolveArtifactUrl,
        onViewSubagent: onViewSubagent,
        openMcpAppInAuxPane: openMcpAppInAuxPane,
        useAICredits: useAICredits,
        availableCredits: availableCredits,
        minimumCreditAmountForUsage: minimumCreditAmountForUsage,
      }),
      [
        projectId,
        openFile,
        openReadOnlyDiff,
        isViewOnlyMode,
        logEvent,
        openVirtualFile,
        openIssueReporter,
        handleClickActiveBrowserPage,
        handleCaptureScreenshot,
        openModal,
        updateModalProps,
        handleCaptureConsoleLogs,
        openSetting,
        getRevertPreviews,
        revertToIndex,
        openWorkflow,
        openConversation,
        retargetStagedUpload,
        browserToolsEnabled,
        resolveArtifactUrl,
        onViewSubagent,
        openMcpAppInAuxPane,
        useAICredits,
        availableCredits,
        minimumCreditAmountForUsage,
      ]
    );
  };
  ArtifactSnapshotsSync = ({ cascadeId: cascadeId }) => {
    var agentStateProvider = useAgentStateProvider(cascadeId),
      observableSelector = useObservableSelector(agentStateProvider, artifactSnapshotsSelector),
      dispatch = useDispatch(),
      store = useStore(),
      ref = React.useRef(new Map());
    React.useEffect(() => {
      var artifactsMetadata = [];
      for (let snapshot of observableSelector ?? []) {
        let artifactSourceUri =
          tryNormalizeUri(snapshot.artifactAbsoluteUri) ?? snapshot.artifactAbsoluteUri;
        if (snapshot.artifactMetadata) {
          artifactsMetadata.push({
            artifactSourceUri: artifactSourceUri,
            artifactMetadata: snapshot.artifactMetadata,
          });
        }
        if (!snapshot.lastEdited) continue;
        let lastEditedMs =
          Number(snapshot.lastEdited.seconds) * 1e3 + snapshot.lastEdited.nanos / 1e6;
        var cacheKey = `${cascadeId ?? ""}\0${artifactSourceUri}`;
        let prevLastEditedMs = ref.current.get(cacheKey);
        ref.current.set(cacheKey, lastEditedMs);
        if (prevLastEditedMs !== undefined && lastEditedMs <= prevLastEditedMs) continue;
        cacheKey = store.getState();
        var cachedArgs = api3.util.selectCachedArgsForQuery(cacheKey, "getFileContents");
        for (let queryArgs of cachedArgs) {
          if (!areUrisEqual(stripUriFragment(queryArgs.uri), artifactSourceUri)) continue;
          cachedArgs = api3.endpoints.getFileContents.select(queryArgs)(cacheKey).data;
          cachedArgs = cachedArgs?.type === "exists" ? cachedArgs.version?.mtime : undefined;
          if (cachedArgs !== undefined) {
            if (cachedArgs >= lastEditedMs) continue;
          } else if (prevLastEditedMs === undefined) continue;
          dispatch(
            api3.endpoints.getFileContents.initiate(
              {
                uri: queryArgs.uri,
                fileSystemProvider: queryArgs.fileSystemProvider,
                conversationId: queryArgs.conversationId,
              },
              {
                subscribe: false,
                forceRefetch: true,
              }
            )
          );
        }
      }
      if (artifactsMetadata.length > 0) {
        dispatch(setArtifactsMetadata(artifactsMetadata));
      }
    }, [observableSelector, cascadeId, dispatch, store]);
    return null;
  };
  CategoryMentionOption = class extends ContextScopeMenuOption {
    constructor() {
      super(...arguments);
      this.isCategoryOption = true;
      this.showItemsInline = false;
      this.cachedResults = null;
    }
    shouldTrigger(queryString) {
      return queryString.startsWith(`${this.trigger}:`);
    }
    shouldShow(queryString) {
      return this.trigger.startsWith(queryString);
    }
    onSelect(textNode, b, matchingString, editor) {
      if (!this.isInert) {
        if (this.action) {
          this.action();
        } else {
          if (!matchingString.startsWith(`@${this.trigger}:`)) {
            editor.update(() => {
              if (textNode && matchingString) {
                let triggerPrefix = `@${this.trigger}:`;
                var textContent = textNode.getTextContent();
                let matchIndex = textContent.lastIndexOf(matchingString);
                if (matchIndex !== -1) {
                  let beforeText = textContent.slice(0, matchIndex);
                  textContent = textContent.slice(matchIndex + matchingString.length);
                  textNode.setTextContent(beforeText + triggerPrefix + textContent);
                  textNode.select(
                    matchIndex + triggerPrefix.length,
                    matchIndex + triggerPrefix.length
                  );
                }
              }
            });
          }
        }
      }
    }
    filterOptions(options, queryString) {
      var filterText = stripMentionTriggerPrefix(this, queryString);
      return options.filter(
        (item) =>
          (item instanceof CategoryMentionOption && queryString === `${item.trigger}:`) ||
          item.getRenderInfo().label.toLowerCase().includes(filterText.toLowerCase())
      );
    }
    async query(queryString) {
      if (stripMentionTriggerPrefix(this, queryString).length === 0) {
        this.cachedResults = null;
      }
      let results = this.useCache ? this.cachedResults : null;
      if (results === null) {
        this.cachedResults = results = await this.fetchOptions(queryString);
      }
      return this.filterOptions(results, queryString);
    }
    JSC$11344_getUri() {
      return "";
    }
    async queryPage(queryString, onUpdate) {
      return {
        options: await this.query(queryString, onUpdate),
      };
    }
  };
  DynamicContextProviderOption = class extends CategoryMentionOption {
    constructor(provider) {
      var categoryLabel = provider.categoryLabel || provider.trigger;
      super(
        createDynamicContextScopeItem({
          providerLabel: provider.trigger,
          value: "",
          label: categoryLabel,
          iconUri: provider.categoryIconUri,
          description: provider.description,
        })
      );
      this.useCache = false;
      this.authoritativeResults = this.isSelfDebounced = true;
      this.trigger = provider.trigger;
      this.providerId = provider.providerId;
      this.categoryLabel = categoryLabel;
      this.categoryIconUri = provider.categoryIconUri;
      this.description = provider.description;
      this.disabled = !!provider.disabled;
      this.disabledAction = provider.disabledAction;
      if (this.disabled) {
        this.action = provider.disabledAction?.onAction;
      }
      this.supportsMultiWord = !!provider.supportsMultiWord;
      var query = provider.query;
      this.queryPageProvider =
        provider.queryPage ??
        (async (searchQuery, onUpdate) => {
          return {
            items: query ? await query(searchQuery, onUpdate) : [],
          };
        });
      this.onDisabledAccess = provider.onDisabledAccess;
      this.onError = provider.onError;
    }
    getRenderInfo() {
      var icon = renderIconFromUri({
        iconUri: this.categoryIconUri,
        size: 14,
      });
      return {
        label: this.categoryLabel,
        icon: icon,
        description: this.description
          ? {
              text: this.description,
              rtl: false,
            }
          : undefined,
      };
    }
    async fetchOptions() {
      return [];
    }
    shouldShow(queryString) {
      if (!this.supportsMultiWord && /\s/.test(queryString)) return false;
      queryString = queryString.toLowerCase();
      return (
        this.trigger.toLowerCase().startsWith(queryString) ||
        this.categoryLabel.toLowerCase().startsWith(queryString)
      );
    }
    async query(queryString, onUpdate) {
      return queryString.startsWith(`${this.trigger}:`)
        ? (await this.queryPage(queryString, onUpdate)).options
        : super.query(queryString);
    }
    async queryPage(queryString, onUpdate) {
      if (queryString.startsWith(`${this.trigger}:`)) {
        if (this.disabled)
          return {
            options: [buildDisabledContextOption(this)],
          };
        let searchQuery = queryString.slice(`${this.trigger}:`.length);
        try {
          let pageResult = await this.queryPageProvider(
            searchQuery,
            onUpdate
              ? (items) => {
                  onUpdate(buildDynamicContextOptions(this, items));
                }
              : undefined
          );
          return buildDynamicContextPage(this, pageResult);
        } catch (error) {
          undefined;
          this.onError?.(error);
          return {
            options: [],
          };
        }
      }
      return super.queryPage(queryString, onUpdate);
    }
  };
  toQueryMatchRanges = (matchRanges, offset = 0) =>
    matchRanges.length
      ? matchRanges.map((item) => ({
          start: item.startOffset - offset,
          end: item.endOffsetExclusive - offset,
        }))
      : undefined;
  ConversationCategoryMenuOption = class extends CategoryMentionOption {
    constructor(
      getTrajectorySummaries,
      searchConversations,
      searchExternalConversations,
      conversationSearchV2Enabled = false
    ) {
      var filter = isTopLevelNamedConversation;
      super(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "conversation",
            value: create(codeiumCommonPb.ConversationScopeItemSchema),
          },
        })
      );
      this.getTrajectorySummaries = getTrajectorySummaries;
      this.searchConversations = searchConversations;
      this.searchExternalConversations = searchExternalConversations;
      this.filter = filter;
      this.conversationSearchV2Enabled = conversationSearchV2Enabled;
      this.trigger = "conversation";
      this.useCache = false;
      this.searchAbortController = null;
    }
    getRenderInfo() {
      return {
        label: "Conversation",
        icon: <SymbolIcon name="chat_bubble" size={12} />,
        description: {
          text: "Search conversations",
        },
      };
    }
    async fetchOptions() {
      var summaries = this.getTrajectorySummaries();
      summaries = Object.entries({
        ...summaries.summaries,
        ...(this.searchExternalConversations ? summaries.externalSummaries : {}),
      });
      var filter = this.filter;
      if (filter != null) {
        summaries = summaries.filter(([, summary]) => filter(summary));
      }
      return summaries
        .sort(([, summaryA], [, summaryB]) => {
          var secondsB = Number(summaryB.lastModifiedTime?.seconds ?? 0),
            secondsA = Number(summaryA.lastModifiedTime?.seconds ?? 0);
          return secondsB !== secondsA
            ? secondsB - secondsA
            : (summaryB.lastModifiedTime?.nanos ?? 0) - (summaryA.lastModifiedTime?.nanos ?? 0);
        })
        .map(([id, summary]) => {
          var sourceLabel = undefined;
          if (this.searchExternalConversations) {
            if (summary.source === cortexPb.CortexTrajectorySource.CLI) {
              sourceLabel = "from CLI";
            } else {
              if (summary.source === cortexPb.CortexTrajectorySource.CASCADE_CLIENT) {
                sourceLabel = "from IDE";
              } else {
                if (summary.source === cortexPb.CortexTrajectorySource.CIDER) {
                  sourceLabel = "from Cider";
                }
              }
            }
          }
          var title = summary.summary?.trim();
          title = title ? (title.length > 60 ? `${title.slice(0, 60)}\u2026` : title) : undefined;
          title = summary.annotations?.title?.trim() || title;
          return new ContextScopeOption(
            create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "conversation",
                value: {
                  id: id,
                  title: title,
                  lastModifiedTime: summary.lastModifiedTime,
                  source: summary.source === cortexPb.CortexTrajectorySource.CLI ? "cli" : "",
                },
              },
            }),
            [],
            sourceLabel
          );
        });
    }
    async query(queryString) {
      let query = stripMentionTriggerPrefix(this, queryString);
      this.searchAbortController?.abort();
      if (!this.conversationSearchV2Enabled && query.trim().length === 0)
        return this.fetchOptions();
      let searchAbortController = new AbortController();
      this.searchAbortController = searchAbortController;
      try {
        let searchResponse = await this.searchConversations({
          query: query,
          limit: 10,
          signal: searchAbortController.signal,
        });
        return searchAbortController.signal.aborted
          ? []
          : (searchResponse.results || []).map((queryMatches) => {
              var contextScopeOption = new ContextScopeOption(
                create(codeiumCommonPb.ContextScopeItemSchema, {
                  scopeItem: {
                    case: "conversation",
                    value: {
                      id: queryMatches.cascadeId,
                      title: queryMatches.title?.trim(),
                      lastModifiedTime: queryMatches.lastModifiedTime,
                      source: queryMatches.workspaceName || "",
                    },
                  },
                }),
                [],
                queryMatches.snippet || queryMatches.workspaceName || undefined
              );
              if (this.conversationSearchV2Enabled) {
                let trimOffset =
                  (queryMatches.title?.length ?? 0) - (queryMatches.title?.trimStart().length ?? 0);
                queryMatches = {
                  label: toQueryMatchRanges(queryMatches.titleMatchRanges, trimOffset),
                  description: queryMatches.snippet
                    ? toQueryMatchRanges(queryMatches.snippetMatchRanges)
                    : undefined,
                };
                contextScopeOption.queryMatches = queryMatches;
              }
              return contextScopeOption;
            });
      } catch (error) {
        if (searchAbortController.signal.aborted) return [];
        console.error("Failed to search conversations:", error);
        return super.query(queryString);
      }
    }
  };
  isTopLevelNamedConversation = (trajectorySummary) =>
    !trajectorySummary.trajectoryMetadata?.parentConversationId &&
    !trajectorySummary.trajectoryMetadata?.isBattleModeFork &&
    (!!trajectorySummary.annotations?.title?.trim() || !!trajectorySummary.summary?.trim());
  GoogleDriveCategoryMenuOption = class extends CategoryMentionOption {
    constructor(searchDriveFiles) {
      super(create(codeiumCommonPb.ContextScopeItemSchema));
      this.searchDriveFiles = searchDriveFiles;
      this.trigger = "drive";
      this.supportsMultiWord = true;
      this.useCache = false;
    }
    getRenderInfo() {
      return {
        label: "Search Google Drive",
        icon: <GoogleDriveFileIcon size={14} />,
        description: {
          text: "Docs, Sheets, Slides, and folders",
        },
      };
    }
    async fetchOptions() {
      return [];
    }
    async query(queryString) {
      if (!queryString.startsWith(`${this.trigger}:`)) return super.query(queryString);
      let query = stripMentionTriggerPrefix(this, queryString).trim();
      try {
        return (
          await this.searchDriveFiles({
            query: query,
          })
        ).files.map(
          (file) =>
            new ContextScopeOption(
              create(codeiumCommonPb.ContextScopeItemSchema, {
                scopeItem: {
                  case: "googleDrive",
                  value: create(codeiumCommonPb.KnowledgeBaseScopeItemSchema, {
                    documentId: file.fileId,
                    displayName: file.name,
                    url: file.url,
                    displaySource: file.url,
                    documentType:
                      file.mimeType === "application/vnd.google-apps.folder"
                        ? codeiumCommonPb.DocumentType.GOOGLE_DRIVE_FOLDER
                        : codeiumCommonPb.DocumentType.GOOGLE_DRIVE_FILE,
                  }),
                },
              }),
              [],
              undefined,
              file.name,
              <GoogleDriveFileIcon mimeType={file.mimeType} size={14} />
            )
        );
      } catch (error) {
        undefined;
        console.error("[GoogleDriveCategoryMenuOption] search failed:", error);
        return [];
      }
    }
  };
  McpServerMentionOption = class extends CategoryMentionOption {
    constructor(serverName, getMcpResources) {
      super(create(codeiumCommonPb.ContextScopeItemSchema));
      this.serverName = serverName;
      this.getMcpResources = getMcpResources;
      this.useCache = true;
      this.trigger = `mcp:${serverName}`;
    }
    async fetchOptions() {
      return (await this.getMcpResources(this.serverName)).map(
        (value) =>
          new ContextScopeOption(
            create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "mcpResource",
                value: value,
              },
            })
          )
      );
    }
    getRenderInfo() {
      return {
        label: this.serverName,
        icon: <SymbolIcon name="gavel" size={14} />,
      };
    }
    shouldTrigger(queryString) {
      return queryString.startsWith(`mcp:${this.serverName}:`);
    }
  };
  McpServersMentionOption = class extends CategoryMentionOption {
    constructor(mcpStateProvider, getMcpResources) {
      super(create(codeiumCommonPb.ContextScopeItemSchema));
      this.mcpStateProvider = mcpStateProvider;
      this.getMcpResources = getMcpResources;
      this.trigger = "mcp";
      this.useCache = false;
    }
    getRenderInfo() {
      return {
        label: "MCP Servers",
        icon: <SymbolIcon name="gavel" size={14} />,
        description: {
          text: "Browse MCP resources",
        },
      };
    }
    async fetchOptions() {
      return this.mcpStateProvider
        .getState()
        .filter((item) => item.status !== cortexPb.McpServerStatus.ERROR && item.spec?.serverName)
        .map((item) => new McpServerMentionOption(item.spec.serverName, this.getMcpResources));
    }
  };
  PluginsMentionOption = class extends CategoryMentionOption {
    constructor(installedPluginsProvider) {
      super(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "plugin",
            value: create(codeiumCommonPb.PluginScopeItemSchema),
          },
        })
      );
      this.installedPluginsProvider = installedPluginsProvider;
      this.trigger = "plugins";
      this.useCache = false;
      this.showItemsInline = true;
    }
    getRenderInfo() {
      return {
        label: "Plugins",
        icon: <SymbolIcon name="extension" size={14} />,
      };
    }
    filterOptions(options, queryString) {
      queryString = stripMentionTriggerPrefix(this, queryString);
      return filterAndSortContextItems(options, queryString, {}, false);
    }
    getInstantItems() {
      return this.installedPluginsProvider
        .getState()
        .installedPlugins.filter(
          (installedPlugin) =>
            !installedPlugin.disabled &&
            (installedPlugin.skills.length > 0 ||
              installedPlugin.workflows.length > 0 ||
              installedPlugin.agents.length > 0 ||
              installedPlugin.rules.length > 0 ||
              installedPlugin.mcpServers.length > 0 ||
              installedPlugin.sidecars.length > 0 ||
              !!installedPlugin.hooksJson.trim())
        )
        .map(
          (item) =>
            new ContextScopeOption(
              create(codeiumCommonPb.ContextScopeItemSchema, {
                scopeItem: {
                  case: "plugin",
                  value: create(codeiumCommonPb.PluginScopeItemSchema, {
                    name: item.name,
                    displayName: item.displayName,
                    path: item.path,
                    logo: item.logo,
                  }),
                },
              }),
              [],
              item.description,
              item.displayName || item.name,
              <LogoOrSymbolIcon logo={item.logo} size={14} fallbackSymbol="extension" />
            )
        );
    }
    async fetchOptions() {
      return this.getInstantItems();
    }
  };
  RulesMentionOption = class extends CategoryMentionOption {
    constructor(getAllRules) {
      super(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "rule",
            value: create(codeiumCommonPb.RuleScopeItemSchema),
          },
        })
      );
      this.getAllRules = getAllRules;
      this.trigger = "rules";
      this.useCache = false;
      this.isSelfDebounced = true;
    }
    getRenderInfo() {
      return {
        label: "Rules",
        icon: <SymbolIcon name="book" size={14} />,
        description: {
          text: "Browse rules",
        },
      };
    }
    async fetchOptions(queryString) {
      let retryOnError =
        queryString === undefined || stripMentionTriggerPrefix(this, queryString).length === 0;
      queryString = [];
      try {
        queryString = await this.getAllRules({
          retryOnError: retryOnError,
        });
      } catch {
        undefined;
        return [];
      }
      return queryString.map(
        (item) =>
          new ContextScopeOption(
            create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "rule",
                value: create(codeiumCommonPb.RuleScopeItemSchema, {
                  rulePath:
                    item.scope?.scope.case === "projectScope"
                      ? item.scope.scope.value.absoluteFilePath
                      : item.memoryId,
                  ruleName:
                    item.scope?.scope.case === "projectScope"
                      ? item.scope.scope.value.filePath
                      : item.memoryId,
                  description: item.memory.case === "textMemory" ? item.memory.value.content : "",
                }),
              },
            })
          )
      );
    }
  };
  TerminalMentionOption = class extends CategoryMentionOption {
    constructor(JSC$17577_getTerminals) {
      super(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "terminal",
            value: create(codeiumCommonPb.TerminalScopeItemSchema),
          },
        })
      );
      this.JSC$17577_getTerminals = JSC$17577_getTerminals;
      this.trigger = "terminal";
      this.useCache = false;
    }
    getRenderInfo() {
      return {
        label: "Terminal",
        icon: <SymbolIcon name="terminal" size={14} />,
        description: {
          text: "Attach terminal output",
        },
      };
    }
    async fetchOptions() {
      return this.JSC$17577_getTerminals().map(
        (item) =>
          new ContextScopeOption(
            create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "terminal",
                value: create(codeiumCommonPb.TerminalScopeItemSchema, {
                  processId: item.processId.toString(),
                  name: item.name,
                  lastCommand: item.lastCommand,
                }),
              },
            })
          )
      );
    }
  };
  MENTION_PROVIDER_REGISTRY = {
    rule: {
      id: "rule",
      create: (deps) => new RulesMentionOption(deps.getAllRules),
    },
    terminal: {
      id: "terminal",
      create: (deps) => (deps.listTerminals ? new TerminalMentionOption(deps.listTerminals) : null),
    },
    mcp: {
      id: "mcp",
      create: (deps) =>
        deps.mcpStateProvider
          ? new McpServersMentionOption(deps.mcpStateProvider, deps.getMcpResources)
          : null,
    },
    conversation: {
      id: "conversation",
      create: (deps) =>
        deps.getTrajectorySummaries
          ? new ConversationCategoryMenuOption(
              deps.getTrajectorySummaries,
              deps.searchConversations,
              deps.searchExternalConversations,
              deps.conversationSearchV2Enabled
            )
          : null,
    },
    googleWorkspace: {
      id: "googleWorkspace",
      create: (deps) =>
        deps.googleWorkspaceMentionsEnabled && deps.searchDriveFiles
          ? new GoogleDriveCategoryMenuOption(deps.searchDriveFiles)
          : null,
    },
    plugin: {
      id: "plugin",
      create: (deps) =>
        deps.pluginsEnabled && deps.installedPluginsProvider
          ? new PluginsMentionOption(deps.installedPluginsProvider)
          : null,
    },
  };
  selectReadyMcpServersKey = (mcpServers) =>
    mcpServers
      ?.filter((item) => item.status === cortexPb.McpServerStatus.READY)
      .map((item) => item.spec?.serverName ?? "")
      .sort()
      .join(",");
  EMPTY_SLASH_COMMANDS2 = [];
  selectInstalledPlugins = (state) => state?.installedPlugins;
  useSlashCommandsAndCategories = (
    workspaceUris,
    cascadeConfig,
    cascadeId,
    customAgentSpec,
    selectedAgentScript,
    projectId,
    slashCommandItems,
    refetchSlashCommandsIfStale
  ) => {
    var enableDynamicContextProviders =
        refetchSlashCommandsIfStale?.enableDynamicContextProviders ?? true,
      enableSlashCommands = refetchSlashCommandsIfStale?.enableSlashCommands ?? true,
      {
        getAllWorkflows: getAllWorkflows,
        getAllRules: getAllRules,
        listMcpResources: listMcpResources,
        listMcpPrompts: listMcpPrompts,
        getMcpPrompt: getMcpPrompt,
        getSlashCommands: getSlashCommands,
        searchConversations: searchConversations,
        searchDriveFiles: searchDriveFiles,
        searchContext: searchContext,
      } = useAgentServiceContext(),
      recordError = useRecordError(),
      onPluginsChanged = useFeatureManager(),
      pluginContextProvidersEnabled = !!onPluginsChanged.get("pluginContextProviders")?.enabled,
      sideQuestionFeature = onPluginsChanged.get("sideQuestionFeature"),
      conversationCapabilities2 = useConversationCapabilities(cascadeId, projectId),
      conversationCapabilities =
        refetchSlashCommandsIfStale?.conversationCapabilities ?? conversationCapabilities2,
      searchExternalConversations =
        onPluginsChanged.get("searchExternalConversations") ?? undefined,
      dynamicContextCategories = onPluginsChanged.get("dynamicContextCategories"),
      enableGoogleWorkspaceMentions =
        onPluginsChanged.get("inputComponent")?.enableGoogleWorkspaceMentions ?? false,
      enabled = onPluginsChanged.get("conversationSearchV2")?.enabled ?? false,
      pluginsEnabled =
        (onPluginsChanged.get("plugins") ?? false) && conversationCapabilities.pluginMentions,
      installedPluginsProvider = pluginsEnabled ? slashCommandItems : undefined,
      serversKey = useObservableSelector(noopStateProvider, {
        selector: selectReadyMcpServersKey,
      }),
      installedPlugins = useObservableSelector(installedPluginsProvider ?? noopStateProvider, {
        selector: selectInstalledPlugins,
      });
    slashCommandItems = React.useMemo(
      () =>
        enableSlashCommands
          ? {
              workspaceUris: workspaceUris,
              client: getAllWorkflows,
            }
          : skipToken,
      [enableSlashCommands, workspaceUris, getAllWorkflows]
    );
    var getAllWorkflowsQuery = useGetAllWorkflowsQuery(slashCommandItems);
    slashCommandItems = React.useMemo(
      () =>
        enableSlashCommands
          ? {
              serversKey: serversKey,
              client: listMcpPrompts,
            }
          : skipToken,
      [enableSlashCommands, serversKey, listMcpPrompts]
    );
    var listMcpPromptsQuery = useListMcpPromptsQuery(slashCommandItems);
    slashCommandItems = React.useMemo(
      () =>
        enableSlashCommands && cascadeConfig
          ? {
              workspaceUris: workspaceUris,
              cascadeConfig: cascadeConfig,
              cascadeId: cascadeId,
              customAgentSpec: customAgentSpec,
              selectedAgentScript: cascadeId ? undefined : selectedAgentScript,
              projectId: cascadeId ? undefined : projectId,
              client: getSlashCommands,
            }
          : skipToken,
      [
        enableSlashCommands,
        workspaceUris,
        cascadeConfig,
        cascadeId,
        customAgentSpec,
        selectedAgentScript,
        projectId,
        getSlashCommands,
      ]
    );
    var getSlashCommandsQuery = useGetSlashCommandsQuery(slashCommandItems);
    React.useEffect(() => {
      if (getAllWorkflowsQuery.error) {
        recordError(uiErrorIds.WORKFLOWS_FETCH_FAILED, getAllWorkflowsQuery.error);
      }
    }, [getAllWorkflowsQuery.error, recordError]);
    React.useEffect(() => {
      if (listMcpPromptsQuery.error) {
        recordError(uiErrorIds.MCP_PROMPTS_FETCH_FAILED, listMcpPromptsQuery.error);
      }
    }, [listMcpPromptsQuery.error, recordError]);
    React.useEffect(() => {
      if (getSlashCommandsQuery.error) {
        recordError(uiErrorIds.SLASH_COMMANDS_FETCH_FAILED, getSlashCommandsQuery.error);
      }
    }, [getSlashCommandsQuery.error, recordError]);
    slashCommandItems = React.useMemo(() => {
      if (!enableSlashCommands) return EMPTY_SLASH_COMMANDS2;
      var commands = [
        ...(getAllWorkflowsQuery.data ?? []),
        ...(listMcpPromptsQuery.data ?? []),
        ...(getSlashCommandsQuery.data ?? []),
      ];
      if (sideQuestionFeature && cascadeId && conversationCapabilities.sideQuestion) {
        commands.unshift({
          $typeName: "exa.cortex_pb.WorkflowSpec",
          name: "btw",
          description: "Ask a quick question without interrupting the main conversation.",
          path: "btw",
          content: "",
        });
      }
      return commands;
    }, [
      enableSlashCommands,
      getAllWorkflowsQuery.data,
      listMcpPromptsQuery.data,
      getSlashCommandsQuery.data,
      sideQuestionFeature,
      cascadeId,
      conversationCapabilities.sideQuestion,
    ]);
    refetchSlashCommandsIfStale = React.useCallback(() => {
      if (enableSlashCommands)
        for (let query of [getAllWorkflowsQuery, listMcpPromptsQuery, getSlashCommandsQuery]) {
          if (query.isUninitialized || query.isFetching) continue;
          let isStale =
            query.fulfilledTimeStamp !== undefined && Date.now() - query.fulfilledTimeStamp >= 3e5;
          if (query.isError || isStale) {
            query.refetch();
          }
        }
    }, [enableSlashCommands, getAllWorkflowsQuery, listMcpPromptsQuery, getSlashCommandsQuery]);
    var rulesQueryArg = React.useMemo(
        () => ({
          workspaceUris: workspaceUris,
          client: getAllRules,
        }),
        [workspaceUris, getAllRules]
      ),
      { error: error } = useGetAllRulesQuery(
        enableDynamicContextProviders ? rulesQueryArg : skipToken,
        {
          selectFromResult: selectFromResult,
        }
      ),
      fetchAllRules = useFetchAllRules();
    React.useEffect(() => {
      if (error) {
        recordError(uiErrorIds.RULES_FETCH_FAILED, error);
      }
    }, [error, recordError]);
    var getAllRules2 = React.useCallback(
        async (options) =>
          fetchAllRules(rulesQueryArg, {
            retryOnError: options?.retryOnError,
            onError: enableDynamicContextProviders
              ? undefined
              : (err) => {
                  recordError(uiErrorIds.RULES_FETCH_FAILED, err);
                },
          }),
        [enableDynamicContextProviders, fetchAllRules, recordError, rulesQueryArg]
      ),
      getMcpResources = React.useCallback(
        async (serverName) => {
          try {
            return (
              await listMcpResources(
                create(ListMcpResourcesRequestSchema, {
                  serverName: serverName,
                })
              )
            ).resources;
          } catch (error) {
            undefined;
            recordError(uiErrorIds.MCP_RESOURCES_FETCH_FAILED, error);
            return [];
          }
        },
        [listMcpResources, recordError]
      ),
      [dynamicCategoryOptions, setDynamicCategoryOptions] = React.useState([]),
      ref = React.useRef(null),
      ref2 = React.useRef(null),
      ref3 = React.useRef(null),
      cancelPendingSearches = React.useCallback(() => {
        if (ref.current) {
          for (let pendingTimer of ref.current.values()) {
            clearTimeout(pendingTimer.timerId);
            pendingTimer.cancel();
          }
          ref.current.clear();
        }
        if (ref2.current) {
          for (let searchController of ref2.current.values()) searchController.abort();
          ref2.current.clear();
        }
        if (ref3.current) {
          for (let loadMoreController of ref3.current.values()) loadMoreController.abort();
          ref3.current.clear();
        }
      }, []);
    onPluginsChanged = React.useCallback(() => {
      cancelPendingSearches();
    }, [cancelPendingSearches]);
    var {
        providers: providers,
        authProviders: authProviders,
        hasSettledInitialFetch: hasSettledInitialFetch,
        reprobeIfStale: reprobeIfStale,
        markProviderDisabled: markProviderDisabled,
        refreshAuth: refreshAuth,
      } = useContextProviders({
        enabled: enableDynamicContextProviders,
        onPluginsChanged: onPluginsChanged,
      }),
      {
        authViewFor: authViewFor,
        canSignIn: canSignIn,
        startSignIn: startSignIn,
      } = usePluginAuthSignIn(authProviders);
    React.useEffect(
      () => () => {
        cancelPendingSearches();
      },
      [cancelPendingSearches]
    );
    var prewarmProvider = React.useCallback(
      (provider) =>
        searchContext
          ? prewarmContextProviderCache(
              provider.id,
              async (signal) =>
                await searchContext(
                  create(SearchContextRequestSchema, {
                    providerId: provider.id,
                    query: "",
                    pageToken: "",
                  }),
                  {
                    signal: signal,
                  }
                ),
              (response, searchSeq) => {
                if (response)
                  if (response.ok) {
                    var now = Date.now();
                    cacheContextSearchResult(
                      provider.id,
                      "",
                      {
                        expiresAt:
                          response.cacheTtlSeconds > 0 ? now + response.cacheTtlSeconds * 1e3 : now,
                        items: mapContextSearchItems(response.items, provider.iconUri),
                        nextPageToken: response.nextPageToken || "",
                      },
                      searchSeq
                    );
                  } else if (response.failureKind === 1) {
                    response = formatContextSearchError(provider, response);
                    markProviderDisabled(provider.id, response.userHelp ?? response.reason);
                  }
              }
            )
          : Promise.resolve(undefined),
      [markProviderDisabled, searchContext]
    );
    React.useEffect(() => {
      if (enableDynamicContextProviders && searchContext)
        for (let provider of providers) {
          if (
            provider.trigger &&
            !provider.disabled &&
            (provider.uriPatterns?.length ?? 0) > 0 &&
            !prefetchedProviderIds.has(provider.id) &&
            getCachedSearchEntry(provider.id, "") === undefined
          )
            prewarmProvider(provider);
        }
    }, [providers, enableDynamicContextProviders, prewarmProvider, searchContext]);
    React.useEffect(() => {
      if (enableDynamicContextProviders && dynamicContextCategories) {
        var syncCategories = () => {
          var categoryProviders = Array.from(dynamicContextCategories.providers.values());
          setDynamicCategoryOptions(
            categoryProviders.map(
              (item) =>
                new DynamicContextProviderOption({
                  ...item,
                  onError: (err) => {
                    recordError(
                      uiErrorIds.FETCH_ASYNC_DATA_FAILED,
                      err instanceof Error ? err : Error(String(err))
                    );
                  },
                })
            )
          );
        };
        syncCategories();
        return dynamicContextCategories.subscribe(syncCategories);
      }
    }, [dynamicContextCategories, enableDynamicContextProviders, recordError]);
    var providerOptions = React.useMemo(() => {
        if (!enableDynamicContextProviders) return [];
        var options = providers
          .filter((item) => !!item.trigger)
          .map((item) => {
            var authView = authViewFor(item),
              resolveAuthErrorItem = async (formattedError) => {
                if (canSignIn && item.pluginAuthProvider) {
                  let refreshedAuth = await refreshAuth(),
                    refreshedAuthView = authViewFor(item, refreshedAuth);
                  if (refreshedAuthView)
                    return createContextActionItem(
                      formatContextAuthLabel(refreshedAuthView, item),
                      () => {
                        startSignIn(refreshedAuthView);
                      }
                    );
                }
                return createSearchErrorItem(formattedError);
              },
              createLoadMore = (query, pageToken, querySearchSeq) => async () => {
                if (!pageToken || !searchContext)
                  return {
                    items: [],
                  };
                let db = contextCacheEpoch,
                  nextContextSearchSeq = getNextContextSearchSeq(),
                  loadMoreControllers = ref3.current ?? (ref3.current = new Map()),
                  prevController = loadMoreControllers.get(item.id);
                if (prevController) {
                  prevController.abort();
                }
                let abortController = new AbortController();
                loadMoreControllers.set(item.id, abortController);
                let response;
                try {
                  response = await searchContext(
                    create(SearchContextRequestSchema, {
                      providerId: item.id,
                      query: query,
                      pageToken: pageToken,
                    }),
                    {
                      signal: abortController.signal,
                    }
                  );
                } catch (error) {
                  undefined;
                  return abortController.signal.aborted
                    ? {
                        items: [],
                      }
                    : (recordError(
                        uiErrorIds.FETCH_ASYNC_DATA_FAILED,
                        error instanceof Error ? error : Error(String(error))
                      ),
                      {
                        items: [],
                        loadMore: createLoadMore(query, pageToken, querySearchSeq),
                      });
                } finally {
                  if (loadMoreControllers.get(item.id) === abortController) {
                    loadMoreControllers.delete(item.id);
                  }
                }
                if (abortController.signal.aborted)
                  return {
                    items: [],
                  };
                if (!response?.ok) {
                  if (response && contextCacheEpoch === db && response.failureKind === 1) {
                    let formattedError = formatContextSearchError(item, response);
                    abortInFlightContextQuery(item.id);
                    markProviderDisabled(item.id, formattedError.userHelp ?? formattedError.reason);
                  }
                  return {
                    items: [],
                    loadMore: createLoadMore(query, pageToken, querySearchSeq),
                  };
                }
                let items = mapContextSearchItems(response.items, item.iconUri),
                  nextPageToken = response.nextPageToken || "";
                if (
                  contextCacheEpoch === db &&
                  appendCachedContextSearchPage(
                    item.id,
                    query,
                    pageToken,
                    querySearchSeq,
                    nextContextSearchSeq,
                    items,
                    nextPageToken
                  ) &&
                  query === ""
                ) {
                  abortInFlightContextQuery(item.id);
                }
                return {
                  items: items,
                  loadMore: nextPageToken
                    ? createLoadMore(query, nextPageToken, querySearchSeq)
                    : undefined,
                };
              },
              executeSearch = async (query, items = []) => {
                if (!searchContext)
                  return {
                    items: [],
                  };
                let db = contextCacheEpoch,
                  nextContextSearchSeq = getNextContextSearchSeq(),
                  abortController = new AbortController(),
                  searchControllers = ref2.current ?? (ref2.current = new Map());
                searchControllers.set(item.id, abortController);
                let response;
                try {
                  response = await searchContext(
                    create(SearchContextRequestSchema, {
                      providerId: item.id,
                      query: query,
                      pageToken: "",
                    }),
                    {
                      signal: abortController.signal,
                    }
                  );
                } catch (error) {
                  if (!abortController.signal.aborted) {
                    if (contextCacheEpoch === db && query !== "") {
                      var id = item.id;
                      if (
                        nextContextSearchSeq === undefined ||
                        (nextContextSearchSeq > contextSearchResetSeq &&
                          nextContextSearchSeq > getContextSearchSeq(id, query))
                      ) {
                        contextSearchCache.delete(formatProviderQueryKey(id, query));
                      }
                    }
                    recordError(
                      uiErrorIds.FETCH_ASYNC_DATA_FAILED,
                      error instanceof Error ? error : Error(String(error))
                    );
                    if (items.length > 0)
                      return {
                        items: items,
                      };
                  }
                  return {
                    items: [],
                  };
                } finally {
                  if (searchControllers.get(item.id) === abortController) {
                    searchControllers.delete(item.id);
                  }
                }
                if (abortController.signal.aborted || !response)
                  return !abortController.signal.aborted && items.length > 0
                    ? {
                        items: items,
                      }
                    : {
                        items: [],
                      };
                if (!response.ok) {
                  let formattedError = formatContextSearchError(item, response),
                    isAuthError = response.failureKind === 1;
                  if (contextCacheEpoch === db && isAuthError) {
                    abortInFlightContextQuery(item.id);
                    markProviderDisabled(item.id, formattedError.userHelp ?? formattedError.reason);
                  }
                  return {
                    items: [
                      isAuthError
                        ? await resolveAuthErrorItem(formattedError)
                        : createSearchErrorItem(formattedError),
                    ],
                  };
                }
                let items2 = mapContextSearchItems(response.items, item.iconUri),
                  nextPageToken = response.nextPageToken || "";
                if (contextCacheEpoch === db) {
                  let now = Date.now();
                  if (
                    cacheContextSearchResult(
                      item.id,
                      query,
                      {
                        expiresAt:
                          response.cacheTtlSeconds > 0 ? now + response.cacheTtlSeconds * 1e3 : now,
                        items: items2,
                        nextPageToken: nextPageToken,
                      },
                      nextContextSearchSeq
                    ) &&
                    query === ""
                  ) {
                    abortInFlightContextQuery(item.id);
                  }
                }
                return {
                  items: items2,
                  loadMore: nextPageToken
                    ? createLoadMore(query, nextPageToken, nextContextSearchSeq)
                    : undefined,
                };
              },
              disabled = item.disabled && item.status === 2,
              authLabel =
                disabled && canSignIn && item.pluginAuthProvider && authView
                  ? formatContextAuthLabel(authView, item)
                  : undefined,
              searchingAsLabel =
                !item.disabled && authView?.searchingAs
                  ? `Searching as ${authView.searchingAs}`
                  : undefined;
            return new DynamicContextProviderOption({
              trigger: item.trigger,
              providerId: item.id,
              categoryLabel: item.label || item.trigger,
              categoryIconUri: item.iconUri || undefined,
              description:
                authLabel ||
                item.description ||
                searchingAsLabel ||
                (disabled ? "Authentication required" : undefined) ||
                undefined,
              uriPatterns: item.uriPatterns ?? [],
              supportsMultiWord: item.supportsMultiWord,
              disabled: item.disabled,
              disabledAction:
                canSignIn && authView && authLabel
                  ? createContextActionItem(authLabel, () => {
                      startSignIn(authView);
                    })
                  : undefined,
              onDisabledAccess: reprobeIfStale,
              onError: (error) => {
                recordError(
                  uiErrorIds.FETCH_ASYNC_DATA_FAILED,
                  error instanceof Error ? error : Error(String(error))
                );
              },
              queryPage: async (query, onPartialResults) => {
                let debounceTimers = ref.current ?? (ref.current = new Map()),
                  db = debounceTimers.get(item.id);
                if (db) {
                  clearTimeout(db.timerId);
                  db.cancel();
                  debounceTimers.delete(item.id);
                }
                let prevSearchController = ref2.current?.get(item.id);
                if (prevSearchController) {
                  prevSearchController.abort();
                  ref2.current?.delete(item.id);
                }
                let prevLoadMoreController = ref3.current?.get(item.id);
                if (prevLoadMoreController) {
                  prevLoadMoreController.abort();
                  ref3.current?.delete(item.id);
                }
                if (!searchContext)
                  return {
                    items: [],
                  };
                let cachedSearchEntry = getCachedSearchEntry(item.id, query);
                if (cachedSearchEntry?.isFresh) {
                  let nextPageToken = cachedSearchEntry.entry.nextPageToken || "",
                    contextSearchSeq = getContextSearchSeq(item.id, query);
                  return {
                    items: cachedSearchEntry.entry.items,
                    loadMore: nextPageToken
                      ? createLoadMore(query, nextPageToken, contextSearchSeq)
                      : undefined,
                  };
                }
                let items =
                    cachedSearchEntry && !cachedSearchEntry.isFresh
                      ? cachedSearchEntry.entry.items
                      : [],
                  cachedPrefixResult = filterCachedContextPrefix(item.id, query);
                if (cachedPrefixResult !== undefined) {
                  onPartialResults?.(cachedPrefixResult);
                }
                if (query === "") {
                  let prewarmPromise = inFlightContextPrewarms.get(item.id)?.promise;
                  if (
                    !prewarmPromise &&
                    (item.uriPatterns?.length ?? 0) > 0 &&
                    !cachedSearchEntry &&
                    !prefetchedProviderIds.has(item.id)
                  ) {
                    prewarmPromise = prewarmProvider(item);
                  }
                  if (prewarmPromise) {
                    onPartialResults = contextCacheEpoch;
                    let abortController = new AbortController(),
                      searchControllers = ref2.current ?? (ref2.current = new Map());
                    searchControllers.set(item.id, abortController);
                    let prewarmResult;
                    try {
                      prewarmResult = await awaitWithAbortSignal(
                        prewarmPromise,
                        abortController.signal
                      );
                    } catch (error) {
                      undefined;
                      return !abortController.signal.aborted &&
                        (recordError(
                          uiErrorIds.FETCH_ASYNC_DATA_FAILED,
                          error instanceof Error ? error : Error(String(error))
                        ),
                        items.length > 0)
                        ? {
                            items: items,
                          }
                        : {
                            items: [],
                          };
                    } finally {
                      if (searchControllers.get(item.id) === abortController) {
                        searchControllers.delete(item.id);
                      }
                    }
                    if (prewarmResult.aborted)
                      return {
                        items: [],
                      };
                    let value = prewarmResult.value;
                    if (!value)
                      return contextCacheEpoch !== onPartialResults
                        ? {
                            items: [],
                          }
                        : await executeSearch(query, items);
                    if (!value.ok) {
                      let formattedError = formatContextSearchError(item, value);
                      return {
                        items: [
                          value.failureKind === 1
                            ? await resolveAuthErrorItem(formattedError)
                            : createSearchErrorItem(formattedError),
                        ],
                      };
                    }
                    let items2 = mapContextSearchItems(value.items, item.iconUri),
                      nextPageToken = value.nextPageToken || "",
                      contextSearchSeq = getContextSearchSeq(item.id, query);
                    return {
                      items: items2,
                      loadMore: nextPageToken
                        ? createLoadMore(query, nextPageToken, contextSearchSeq)
                        : undefined,
                    };
                  }
                }
                let debounceMs = query === "" ? 0 : Math.max(0, item.debounceMs ?? 0);
                return debounceMs > 0 &&
                  !(await new Promise((resolve) => {
                    var timerId = setTimeout(() => {
                      debounceTimers.delete(item.id);
                      resolve(true);
                    }, debounceMs);
                    debounceTimers.set(item.id, {
                      timerId: timerId,
                      cancel: () => {
                        resolve(false);
                      },
                    });
                  }))
                  ? {
                      items: [],
                    }
                  : await executeSearch(query, items);
              },
            });
          });
        if (
          pluginContextProvidersEnabled &&
          hasSettledInitialFetch &&
          !providers.some((item) => item.trigger === "drive")
        ) {
          options.push(
            new DynamicContextProviderOption({
              trigger: "drive",
              categoryLabel: "Google Drive",
              categoryIconUri: "drive",
              description:
                "Install or enable the Google Drive plugin in Customizations to search files with @drive: or paste Drive links",
              supportsMultiWord: true,
              disabled: true,
              query: async () => [],
            })
          );
        }
        return options;
      }, [
        authViewFor,
        canSignIn,
        providers,
        enableDynamicContextProviders,
        pluginContextProvidersEnabled,
        prewarmProvider,
        hasSettledInitialFetch,
        markProviderDisabled,
        recordError,
        refreshAuth,
        reprobeIfStale,
        searchContext,
        startSignIn,
      ]),
      trajectorySummariesObservable = useTrajectorySummariesObservable();
    onPluginsChanged = React.useMemo(() => {
      var mentionProviderDeps = {
          getAllRules: getAllRules2,
          pluginsEnabled: pluginsEnabled,
          installedPluginsProvider: installedPluginsProvider,
          installedPlugins: installedPlugins,
          listTerminals: undefined,
          mcpStateProvider: undefined,
          getMcpResources: getMcpResources,
          getTrajectorySummaries: trajectorySummariesObservable?.getState,
          searchConversations: searchConversations,
          searchExternalConversations: searchExternalConversations,
          conversationSearchV2Enabled: enabled,
          googleWorkspaceMentionsEnabled: enableGoogleWorkspaceMentions,
          searchDriveFiles: searchDriveFiles,
        },
        categories = [],
        mentionProvider = createMentionProvider("rule", mentionProviderDeps);
      if (mentionProvider) {
        categories.push(mentionProvider);
      }
      if ((mentionProvider = createMentionProvider("terminal", mentionProviderDeps))) {
        categories.push(mentionProvider);
      }
      if (
        (mentionProvider = conversationCapabilities.conversationMentions
          ? createMentionProvider("conversation", mentionProviderDeps)
          : undefined)
      ) {
        categories.push(mentionProvider);
      }
      if ((mentionProvider = createMentionProvider("mcp", mentionProviderDeps))) {
        categories.push(mentionProvider);
      }
      if ((mentionProvider = createMentionProvider("plugin", mentionProviderDeps))) {
        categories.push(mentionProvider);
      }
      mentionProvider = enableDynamicContextProviders
        ? [...dynamicCategoryOptions, ...providerOptions]
        : [];
      categories.push(...mentionProvider);
      if (
        !mentionProvider.some(
          (item) => item instanceof DynamicContextProviderOption && item.trigger === "drive"
        )
      ) {
        if ((mentionProviderDeps = createMentionProvider("googleWorkspace", mentionProviderDeps))) {
          categories.push(mentionProviderDeps);
        }
      }
      return categories;
    }, [
      enableDynamicContextProviders,
      getAllRules2,
      pluginsEnabled,
      installedPluginsProvider,
      installedPlugins,
      undefined,
      trajectorySummariesObservable,
      undefined,
      getMcpResources,
      searchConversations,
      searchExternalConversations,
      enabled,
      dynamicCategoryOptions,
      providerOptions,
      enableGoogleWorkspaceMentions,
      searchDriveFiles,
      conversationCapabilities.conversationMentions,
    ]);
    return {
      slashCommandItems: slashCommandItems,
      refetchSlashCommandsIfStale: refetchSlashCommandsIfStale,
      getMcpPrompt: getMcpPrompt,
      categories: onPluginsChanged,
    };
  };
  scrollContainerLayout = {
    reservedOffsetPx: 50,
  };
  ConversationStepProviders = ({
    children: children,
    cascadeId: cascadeId,
    sideQuestionOwnerId: sideQuestionOwnerId,
  }) => {
    var handleForkAndResume = useFeatureManager(),
      getStepRendererConfig = useStepRendererConfigResolver(),
      openLinkTarget = sideQuestionOwnerId ?? cascadeId,
      isGoogleInternal = useCurrentWorkspaceUri(openLinkTarget),
      { inputBoxRef: inputBoxRef } = React.useContext(InputBoxContext),
      lexicalEditor = inputBoxRef?.current?.lexicalRef?.current ?? undefined,
      [activeSteerableThought, setActiveSteerableThought2] = React.useState(),
      [activeSelectionSteerThought, setActiveSelectionSteerThought2] = React.useState(),
      setActiveSteerableThought = React.useCallback((thought) => {
        setActiveSteerableThought2(thought);
        if (thought) {
          setActiveSelectionSteerThought2(undefined);
        }
      }, []),
      setActiveSelectionSteerThought = React.useCallback((thought) => {
        setActiveSelectionSteerThought2(thought);
        if (thought) {
          setActiveSteerableThought2(undefined);
        }
      }, []),
      windowNavigationFeature = handleForkAndResume.get("windowNavigationFeature"),
      openReviewChangesTab = useOpenReviewChangesTab(cascadeId),
      { getTurnDiff: getTurnDiff } = useAgentServiceContext(),
      recordError = useRecordError(),
      ref = React.useRef(Promise.resolve()),
      handleReviewChanges = useEventCallback((options) => {
        var addAgentEdit = windowNavigationFeature?.addAgentEdit,
          turnDiff = options?.turnDiff,
          current = turnDiff ? getNonArtifactDiffUris(turnDiff) : [];
        if (addAgentEdit && turnDiff && cascadeId && current.length > 0) {
          let scrollToFileUri = options?.scrollToFileUri,
            targetFileUri =
              (scrollToFileUri && current.find((item) => areUrisEqual(item, scrollToFileUri))) ||
              current[0],
            isProactiveSync = !!options?.proactiveSync,
            isManualFullReview = !isProactiveSync && !scrollToFileUri,
            fetchAllFiles = isProactiveSync || isManualFullReview;
          current = ref.current
            .then(async () => {
              var addedCount = identity;
              let turnDiffResult = addedCount(
                await getTurnDiff({
                  conversationId: cascadeId,
                  stepIndex: turnDiff.turnStartIndex,
                  fileUris: fetchAllFiles ? undefined : [targetFileUri],
                })
              );
              addedCount = 0;
              for (let fileDiff of getNonArtifactFileDiffs(turnDiffResult))
                if (fetchAllFiles || fileDiff.uri === targetFileUri) {
                  addAgentEdit(
                    fileDiff.uri,
                    fileDiff.originalContents,
                    fileDiff.modifiedContents,
                    isProactiveSync,
                    turnDiff.turnStartIndex,
                    cascadeId,
                    !isProactiveSync,
                    isManualFullReview
                  );
                  addedCount++;
                }
              if (!(addedCount !== 0 || isProactiveSync)) {
                openReviewChangesTab(options);
              }
            })
            .catch((error) => {
              recordError(uiErrorIds.TURN_DIFF_FETCH_FAILED, error);
              if (!isProactiveSync) {
                openReviewChangesTab(options);
              }
            });
          if (isProactiveSync) {
            ref.current = current;
          }
        } else if (!options?.proactiveSync) openReviewChangesTab(options);
      }),
      pluginsEnabled = handleForkAndResume.get("plugins") ?? false,
      renderers = React.useMemo(
        () => ({
          runCommand: {
            outputDisplay: ({ step: step }) => (
              <CommandOutputView
                step={step}
                status={cortexPb.CortexStepStatus.RUNNING}
                className="pt-1 border-t border-border"
              />
            ),
            commandLineDisplay: commandLineDisplay,
          },
          sendCommandInput: {
            userInteraction: userInteraction,
          },
          markdown: ({
            children: children,
            animate: animate,
            className: className,
            disableMath: disableMath,
            stepIndex: stepIndex,
          }) => (
            <MarkdownRenderer2
              cascadeId={cascadeId}
              markdown={children}
              animate={animate}
              className={className}
              disableMath={disableMath}
              lexicalEditor={lexicalEditor}
              stepIndex={stepIndex}
              PluginCardRenderer={pluginsEnabled ? ChatPluginSuggestionCard : undefined}
            />
          ),
        }),
        [cascadeId, lexicalEditor, pluginsEnabled]
      ),
      cascadeContext = useCascadeContextValue(cascadeId),
      product = useAgentWindowConfig().product,
      userStatus = useSelector(selectUserStatus),
      parentCascadeId = useParentCascadeId(cascadeId),
      isBattleConversation = useSelector((state) =>
        cascadeId ? selectIsBattleMode(state, cascadeId) : false
      ),
      battleModeStartStepIndex = useSelector((state) =>
        cascadeId ? resolveBattleModeInfo(state, cascadeId)?.startStepIndex : undefined
      ),
      authState = useSelector(selectCurrentAuthState),
      stepHandler = useCurrentProjectId(),
      workspaceInfo = useSelector(selectSidebarProjectIds),
      slashCommandItems =
        stepHandler && workspaceInfo.includes(stepHandler) ? stepHandler : undefined;
    workspaceInfo = useWorkspacePathInfo(isGoogleInternal);
    var artifactsDir = useArtifactsDir(cascadeId) ?? "_";
    stepHandler = useBuildStepHandler(cascadeId, stepHandler);
    useVcsSubscription(isGoogleInternal?.toString(), openLinkTarget);
    isGoogleInternal = product.isGoogleInternal;
    var verboseAgentChat = usePrefValueStrict("verboseConversationSteps"),
      loadingStateTextOverride = useSelector((state) =>
        cascadeId ? state.newConvoWorkspace.convosWithPendingCreationEnvs[cascadeId] : undefined
      );
    loadingStateTextOverride = loadingStateTextOverride
      ? `Creating ${loadingStateTextOverride}`
      : undefined;
    var fork = handleForkAndResume.get("conversationView")?.trajectorySteering,
      handleForkAndBattleMode = handleForkAndResume.get("battleModeFeature"),
      selectionSteeringEnabled = fork?.useTrajectorySteering(cascadeId);
    handleForkAndResume = useParentCascadeId(openLinkTarget);
    ({ fork: fork } = useConversationCapabilities(openLinkTarget));
    handleForkAndResume = (fork = fork && !sideQuestionOwnerId && !handleForkAndResume)
      ? selectionSteeringEnabled?.onForkAndResume
      : undefined;
    handleForkAndBattleMode =
      fork && handleForkAndBattleMode ? selectionSteeringEnabled?.onForkAndBattleMode : undefined;
    fork = selectionSteeringEnabled?.thoughtEditingEnabled;
    selectionSteeringEnabled = selectionSteeringEnabled?.selectionSteeringEnabled;
    var tokenizationService = useStoreState(useTokenizationService());
    sideQuestionOwnerId = useSendMessageIntent({
      conversationId: cascadeId,
      sideQuestionOwnerId: sideQuestionOwnerId,
    });
    var {
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      openUrlInBrowserPane: openUrlInBrowserPane,
      getTargetTreeId: getTargetTreeId,
      browserPane: browserPane,
    } = useBrowserPane2(cascadeId);
    openLinkTarget = useOpenExternalLink(openLinkTarget);
    var value = React.useMemo(
        () => ({
          isBrowserPaneAvailable: isBrowserPaneAvailable,
          openUrlInBrowserPane: openUrlInBrowserPane,
          getTargetTreeId: getTargetTreeId,
          linkWrapper: LinkWrapper,
          browserPane: browserPane,
        }),
        [isBrowserPaneAvailable, openUrlInBrowserPane, getTargetTreeId, browserPane]
      ),
      restoreReviewComments = useEventCallback(useReviewCommentsActions().restoreReviewComments),
      cascadeConfig = useCascadeConfig(cascadeId),
      isConversationStarting = useIsConversationStarting(cascadeId);
    cascadeConfig = useAgentExecutionConfig({
      conversationId: isConversationStarting ? undefined : cascadeId,
      cascadeConfig: cascadeConfig,
      autonomousMode: false,
    });
    ({ slashCommandItems: slashCommandItems } = useSlashCommandsAndCategories(
      workspaceInfo.workspaceUris,
      cascadeConfig.cascadeConfig,
      cascadeConfig.conversationId,
      cascadeConfig.customAgentSpec,
      cascadeConfig.agentScript,
      slashCommandItems,
      undefined,
      {
        enableDynamicContextProviders: false,
        enableSlashCommands: !!cascadeId,
      }
    ));
    return (
      <CortexStepHandlerProvider
        sendMessage={sideQuestionOwnerId}
        stepHandler={stepHandler}
        cascadeContext={cascadeContext}
        devModeEnabled={isDev}
        workspaceInfo={workspaceInfo}
        renderers={renderers}
        artifactsDir={artifactsDir}
        isGoogleInternal={isGoogleInternal}
        verboseAgentChat={verboseAgentChat}
        customLinks={product.customLinks}
        userStatus={userStatus}
        authState={authState}
        getStepRendererConfig={getStepRendererConfig}
        inputBoxRef={inputBoxRef}
        tokenizationService={tokenizationService}
        isSubagent={!!parentCascadeId}
        isBattleConversation={isBattleConversation}
        battleModeStartStepIndex={battleModeStartStepIndex}
        onForkAndResume={handleForkAndResume}
        onForkAndBattleMode={handleForkAndBattleMode}
        activeSteerableThought={activeSteerableThought}
        setActiveSteerableThought={setActiveSteerableThought}
        activeSelectionSteerThought={activeSelectionSteerThought}
        setActiveSelectionSteerThought={setActiveSelectionSteerThought}
        turnDiffsEnabled
        scrollContainerLayout={scrollContainerLayout}
        thoughtEditingEnabled={fork}
        selectionSteeringEnabled={selectionSteeringEnabled}
        handleReviewChanges={handleReviewChanges}
        isBrowserPaneAvailable={isBrowserPaneAvailable}
        openUrlInBrowserPane={openUrlInBrowserPane}
        openLinkTarget={openLinkTarget}
        restoreReviewComments={restoreReviewComments}
        loadingStateTextOverride={loadingStateTextOverride}
      >
        <BrowserPaneContext.Provider value={value}>
          <SlashCommandMetadataProvider items={slashCommandItems}>
            <ArtifactSnapshotsSync cascadeId={cascadeId} />
            <ConversationLocationProvider value={cascadeId}>
              {children}
            </ConversationLocationProvider>
          </SlashCommandMetadataProvider>
        </BrowserPaneContext.Provider>
      </CortexStepHandlerProvider>
    );
  };
  useWorkspacePathInfo = (workspaceUri) => {
    var homeDirUri = React.useContext(HomeDirContext).homeDirUri,
      singletonOrEmptyArray = useSingletonOrEmptyArray(workspaceUri);
    return React.useMemo(() => {
      if (!homeDirUri)
        return {
          homeDir: "",
          homeDirUri: "",
          workspaceUris: [],
        };
      var homeDirUri2 = toFileUri(homeDirUri.toString());
      return {
        homeDir: parseUri2(homeDirUri2).path,
        homeDirUri: homeDirUri2,
        workspaceUris: singletonOrEmptyArray.map((item) => toFileUri(item)),
      };
    }, [homeDirUri, singletonOrEmptyArray]);
  };
  BrowserSubagentView = ({ viewState: viewState }) => {
    var subtrajectory = React.useMemo(
        () => fromJsonString(geminiCoderTrajectoryPb.TrajectorySchema, viewState.subtrajectory),
        [viewState.subtrajectory]
      ),
      ref = React.useRef(null);
    useClaimScrollContainer(ref);
    return (
      <ConversationLocationProvider value={subtrajectory.cascadeId}>
        <ConversationStepProviders cascadeId={subtrajectory.cascadeId}>
          <div ref={ref} className="flex-grow h-full overflow-y-auto w-full">
            <div className="max-w-xl mx-auto w-full py-4">
              <TrajectorySliceView
                trajectorySlice={trajectoryToSlice(subtrajectory)}
                status={
                  viewState.isRunning
                    ? cortexPb.CascadeRunStatus.RUNNING
                    : cortexPb.CascadeRunStatus.IDLE
                }
                pendingAgentMessages={[]}
                isSubtrajectory
              />
            </div>
          </div>
        </ConversationStepProviders>
      </ConversationLocationProvider>
    );
  };
  useLiveFileContentLookup = (uris, subscribedUris = uris) => {
    var conversationId = useConversationId(),
      dispatch = useDispatch(),
      context = React.useContext(FileSystemProvidersContext),
      normalizedUris = React.useMemo(() => {
        var set = new Set(),
          entries = [];
        for (let original of uris) {
          if (!original) continue;
          let clean = stripUriFragment(original);
          if (!set.has(clean)) {
            set.add(clean);
            entries.push({
              original: original,
              clean: clean,
            });
          }
        }
        return entries;
      }, [uris]),
      providersByUri = React.useMemo(() => {
        var map = new Map();
        for (let { clean: clean } of normalizedUris) {
          var authority = parseUri(clean).authority;
          if ((authority = context.get(authority))) {
            map.set(clean, authority);
          }
        }
        return map;
      }, [normalizedUris, context]),
      subscribedUriSet = React.useMemo(() => {
        var set = new Set();
        for (let uri of subscribedUris) {
          if (uri) set.add(stripUriFragment(uri));
        }
        return set;
      }, [subscribedUris]);
    React.useEffect(() => {
      var subscriptions = normalizedUris
        .filter(({ clean: clean }) => providersByUri.has(clean) && subscribedUriSet.has(clean))
        .map(({ clean: clean }) => {
          var fileSystemProvider = providersByUri.get(clean);
          return dispatch(
            api3.endpoints.getFileContents.initiate({
              uri: clean,
              fileSystemProvider: fileSystemProvider,
              conversationId: conversationId,
            })
          );
        });
      return () => {
        subscriptions.forEach((item) => void item.unsubscribe());
      };
    }, [normalizedUris, providersByUri, subscribedUriSet, conversationId, dispatch]);
    return useSelector((state) => {
      var contentsByUri = {};
      for (let { original: original, clean: clean } of normalizedUris) {
        var fileSystemProvider = providersByUri.get(clean);
        if (!fileSystemProvider) {
          contentsByUri[original] = null;
          continue;
        }
        fileSystemProvider = api3.endpoints.getFileContents.select({
          uri: clean,
          fileSystemProvider: fileSystemProvider,
          conversationId: conversationId,
        })(state);
        contentsByUri[original] = fileSystemProvider.data ?? null;
      }
      return contentsByUri;
    }, resultEqualityCheck);
  };
  EMPTY_TRAJECTORY_DIFFS = [];
  EMPTY_TURN_DIFFS = [];
  useDiffComments = (cascadeId, pendingComments, submitComment) => {
    var fileUri = submitComment ? `${pendingComments}?key=${submitComment}` : pendingComments,
      selector = useSelector(selectCommentsDiffs),
      dispatch = useDispatch();
    pendingComments = React.useMemo(
      () =>
        cascadeId && selector[cascadeId]?.[fileUri]
          ? selector[cascadeId][fileUri].comments.map((comment) => ({
              id: comment.id,
              comment: comment.comment,
              textSelection: comment.initialPositioning.textSelection,
              initialPositioning: comment.initialPositioning,
              diffSelectionInfo: comment.diffSelectionInfo,
            }))
          : [],
      [selector, cascadeId, fileUri]
    );
    submitComment = React.useCallback(
      (target, comment) => {
        if (cascadeId) {
          var diffSelectionInfo = extractDiffSelectionInfo(target.element);
          dispatch(
            updateDiffComments({
              type: "deltaComments",
              cascadeId: cascadeId,
              fileUri: fileUri,
              toAdd: [
                {
                  id: generateUuid(),
                  comment: comment,
                  diffSelectionInfo: diffSelectionInfo,
                  initialPositioning: target.context,
                },
              ],
            })
          );
        }
      },
      [dispatch, cascadeId, fileUri]
    );
    var editComment = React.useCallback(
        (commentId, comment) => {
          if (cascadeId && selector[cascadeId]?.[fileUri]) {
            var existingComment = selector[cascadeId][fileUri].comments.find(
              (comment) => comment.id === commentId
            );
            if (existingComment) {
              dispatch(
                updateDiffComments({
                  type: "deltaComments",
                  cascadeId: cascadeId,
                  fileUri: fileUri,
                  toAdd: [
                    {
                      ...existingComment,
                      comment: comment,
                    },
                  ],
                })
              );
            }
          }
        },
        [dispatch, cascadeId, selector, fileUri]
      ),
      removeComment = React.useCallback(
        (commentId) => {
          if (cascadeId) {
            dispatch(
              updateDiffComments({
                type: "deltaComments",
                cascadeId: cascadeId,
                fileUri: fileUri,
                toRemoveIds: [commentId],
              })
            );
          }
        },
        [dispatch, cascadeId, fileUri]
      );
    return {
      pendingComments: pendingComments,
      submitComment: submitComment,
      editComment: editComment,
      removeComment: removeComment,
    };
  };
  CommentableSingleFileDiff = ({
    fileUri: fileUri,
    diffGroupKey: diffGroupKey,
    originalContents: originalContents,
    modifiedContents: modifiedContents,
    language: language,
    isSingleFile: isSingleFile,
    options: options,
    cascadeId: cascadeId,
  }) => {
    var tokenizationService = useStoreState(useTokenizationService()),
      {
        pendingComments: pendingComments,
        submitComment: submitComment,
        editComment: editComment,
        removeComment: removeComment,
      } = useDiffComments(cascadeId, fileUri, diffGroupKey),
      activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
      dispatch = useDispatch();
    diffGroupKey = React.useCallback(() => {
      dispatch(setActiveCommentTarget(undefined));
    }, [dispatch]);
    cascadeId = React.useMemo(() => {
      if (activeCommentTarget?.id) {
        var comment = pendingComments.find((item) => item.id === activeCommentTarget.id);
        if (comment)
          return {
            lineNumber:
              getSelectionLineRange(
                comment.diffSelectionInfo?.modifiedSelection ??
                  comment.diffSelectionInfo?.originalSelection
              ).startLine ?? comment.initialPositioning.startLine,
            side: comment.diffSelectionInfo?.modifiedSelection ? "modified" : "original",
          };
      }
    }, [activeCommentTarget, pendingComments]);
    var fileContents = React.useMemo(
      () => originalContents + "\n" + modifiedContents,
      [originalContents, modifiedContents]
    );
    return (
      <div className="w-full h-full flex flex-col pb-2">
        <div className="flex items-center justify-center flex-grow min-h-0 w-full">
          <div className="w-full h-full">
            <CommentableContent
              fileUri={fileUri}
              fileContents={fileContents}
              pendingComments={pendingComments}
              submitComment={submitComment}
              editComment={editComment}
              removeComment={removeComment}
              isSingleFile={isSingleFile}
              activeCommentTarget={activeCommentTarget}
              onActiveCommentTargetFocused={diffGroupKey}
            >
              <StringOrImageDiffView
                fileUri={fileUri}
                language={language}
                originalContents={originalContents}
                modifiedContents={modifiedContents}
                tokenizationService={tokenizationService}
                options={{
                  ...options,
                  targetLine: cascadeId,
                }}
              />
            </CommentableContent>
          </div>
        </div>
      </div>
    );
  };
  SingleFileDiffViewer = (props) => (
    <LineCommentTriggerProvider>
      <SingleFileDiffViewerInner {...props} />
    </LineCommentTriggerProvider>
  );
  SingleFileDiffViewerInner = ({
    state: state,
    switchToFileView: switchToFileView,
    isSingleFile: isSingleFile,
    cascadeId: cascadeId,
  }) => {
    var find = React.useContext(FindContext) ?? undefined,
      renderSideBySide = !useIsMobileLayout() && !!state.renderSideBySide,
      conversationId = useConversationId();
    cascadeId = state.cascadeId || conversationId || cascadeId;
    return state.showDiff ? (
      state.diff ? (
        <ResolvedSingleFileDiffView
          fileUri={state.fileUri}
          diff={state.diff}
          diffGroupKey={state.diffGroupKey}
          isSingleFile={isSingleFile}
          renderSideBySide={renderSideBySide}
          fullContext={state.fullContext}
          cascadeId={cascadeId}
          find={find}
        />
      ) : (
        <FetchedSingleFileDiffView
          fileUri={state.fileUri}
          isSingleFile={isSingleFile}
          switchToFileView={switchToFileView}
          renderSideBySide={renderSideBySide}
          fullContext={state.fullContext}
          cascadeId={cascadeId}
          find={find}
        />
      )
    ) : null;
  };
  FetchedSingleFileDiffView = ({
    fileUri: fileUri,
    isSingleFile: isSingleFile,
    switchToFileView: switchToFileView,
    renderSideBySide: renderSideBySide,
    fullContext: fullContext,
    cascadeId: cascadeId,
    find: find,
  }) => {
    var fileUri2 = useCurrentWorkspaceUri(cascadeId),
      workspaceUri = fileUri2 ? fileUri2 : undefined,
      enabled = useFeatureManager().get("enhancedFileViewer")?.enabled ?? false;
    fileUri2 = useAgentStateProvider(cascadeId);
    var observableSelector = useObservableSelector(
      fileUri2,
      trajectoryFileDiffsSelector,
      workspaceUri
    );
    fileUri2 = stripUriFragment(fileUri);
    fileUri = observableSelector?.[fileUri] ?? observableSelector?.[fileUri2];
    var vcsFileDiff = useVcsFileDiff(enabled ? workspaceUri : undefined, fileUri2, cascadeId),
      selector = useSelector((state) =>
        enabled &&
        workspaceUri &&
        state.vcsWorkspaceState &&
        state.vcsWorkspaceState.subscriptions[getVcsWorkspaceKey(workspaceUri, cascadeId)] !==
          undefined
          ? selectVcsResolvedState(state, workspaceUri, cascadeId).status === "loading"
          : false
      ),
      diff = fileUri ?? vcsFileDiff;
    fileUri = !fileUri && vcsFileDiff ? "workingDirectory" : undefined;
    React.useEffect(() => {
      if (!(observableSelector === undefined || diff || selector)) {
        switchToFileView?.();
      }
    }, [observableSelector, diff, selector, switchToFileView]);
    return observableSelector === undefined || (!diff && selector) ? (
      <div className="flex justify-center items-center h-full w-full">
        <LoadingSpinner size={40} />
      </div>
    ) : diff ? (
      <ResolvedSingleFileDiffView
        fileUri={fileUri2}
        diff={diff}
        diffGroupKey={fileUri}
        isSingleFile={isSingleFile}
        renderSideBySide={renderSideBySide}
        fullContext={fullContext}
        cascadeId={cascadeId}
        find={find}
      />
    ) : null;
  };
  ResolvedSingleFileDiffView = ({
    fileUri: fileUri,
    diff: diff,
    diffGroupKey: diffGroupKey,
    isSingleFile: isSingleFile,
    renderSideBySide: renderSideBySide,
    fullContext: fullContext,
    cascadeId: cascadeId,
    find: find,
  }) => {
    var key = stripUriFragment(fileUri);
    fileUri = React.useMemo(
      () => [
        {
          key: key,
          spec: diff.contentSpec,
          originalContents: diff.originalContents,
          modifiedContents: diff.modifiedContents,
        },
      ],
      [key, diff]
    );
    var ignoreWhitespace = React.useMemo(() => new Set([key]), [key]);
    fileUri = useResolvedDiffContents(fileUri, ignoreWhitespace).get(key);
    [ignoreWhitespace] = useIgnoreWhitespaceDiff();
    var ref = React.useRef(null);
    if (!fileUri || fileUri.loading)
      return (
        <div className="flex justify-center items-center h-full w-full">
          <LoadingSpinner size={40} />
        </div>
      );
    var nonTextDiffInfo = resolveNonTextDiffInfo(key, fileUri);
    return nonTextDiffInfo ? (
      nonTextDiffInfo.originalImageSrc || nonTextDiffInfo.modifiedImageSrc ? (
        <div className="mt-2">
          <ImageDiffView
            originalSrc={nonTextDiffInfo.originalImageSrc}
            modifiedSrc={nonTextDiffInfo.modifiedImageSrc}
            fileName={key.split("/").pop() ?? key}
          />
        </div>
      ) : (
        <div className="flex justify-center items-center h-full w-full text-muted-foreground">
          {nonTextDiffInfo.message}
        </div>
      )
    ) : (
      <div className="mt-2" ref={ref} tabIndex={0}>
        <CommentableSingleFileDiff
          fileUri={key}
          diffGroupKey={diffGroupKey}
          originalContents={fileUri.originalContents ?? ""}
          modifiedContents={fileUri.modifiedContents ?? ""}
          language={diff.language}
          isSingleFile={isSingleFile}
          cascadeId={cascadeId}
          options={{
            renderSideBySide: renderSideBySide,
            virtualize: true,
            find: find,
            fullContext: fullContext,
            ignoreWhitespace: ignoreWhitespace,
          }}
        />
      </div>
    );
  };
  DirectoryViewer = ({ directoryUri: directoryUri, cascadeId: cascadeId, tabId: tabId }) => {
    var parsedUri = React.useMemo(() => parseUri2(directoryUri), [directoryUri]),
      fileSystemProvider = useFileSystemProvider(parsedUri.authority),
      conversationId = useConversationId(),
      [entries, setEntries] = React.useState([]),
      [isLoading, setIsLoading] = React.useState(true),
      [errorMessage, setErrorMessage] = React.useState(null),
      openLink = useOpenLink(cascadeId);
    cascadeId = React.useRef(null);
    useClaimScrollContainer(cascadeId);
    var { nonce: nonce, userInitiated: userInitiated } = useFileChangeNonce(
        directoryUri,
        conversationId,
        false
      ),
      ref = React.useRef(null);
    React.useEffect(() => {
      var isActive = true,
        current = `${conversationId ?? ""}\0${directoryUri}`;
      (async () => {
        if (fileSystemProvider) {
          if (fileSystemProvider.readDir) {
            if (ref.current !== current) {
              setIsLoading(true);
            }
            setErrorMessage(null);
            var options = {
              conversationId: conversationId,
            };
            if (userInitiated) {
              options.userInitiated = true;
            }
            try {
              let dir = await fileSystemProvider.readDir(directoryUri, false, options);
              if (isActive) {
                setEntries(
                  dir.sort((entryA, entryB) =>
                    entryA.fileType === 2 && entryB.fileType !== 2
                      ? -1
                      : entryA.fileType !== 2 && entryB.fileType === 2
                        ? 1
                        : entryA.uri.localeCompare(entryB.uri)
                  )
                );
                ref.current = current;
                setIsLoading(false);
              }
            } catch (error) {
              undefined;
              if (isActive) {
                ref.current = null;
                setErrorMessage(error instanceof Error ? error.message : String(error));
                setIsLoading(false);
              }
            }
          } else {
            setIsLoading(false);
            setErrorMessage("readDir is not supported by the file system provider");
          }
        } else {
          setIsLoading(false);
          setErrorMessage("File system provider not available");
        }
      })();
      return () => {
        isActive = false;
      };
    }, [directoryUri, fileSystemProvider, conversationId, nonce, userInitiated]);
    return isLoading ? (
      <div className="flex items-center justify-center h-full w-full">
        <LoadingSpinner size={40} />
      </div>
    ) : errorMessage ? (
      <div className="text-red-500 p-4">
        {"Error: "}
        {errorMessage}
      </div>
    ) : entries && entries.length !== 0 ? (
      <div ref={cascadeId} className="flex flex-col h-full w-full pl-3 pb-2 overflow-y-auto">
        <div className="w-full flex flex-col gap-1 mt-2">
          {entries.map((item) => {
            var isDirectory = item.fileType === 2,
              workspaceDisplayName = getWorkspaceDisplayName(item.uri) || item.uri;
            return (
              <div
                key={item.uri}
                className="flex items-center gap-1.5 text-secondary-foreground py-1 px-2 hover:bg-muted rounded cursor-pointer transition-colors"
                onClick={(event) => {
                  if (!(event.detail > 1)) {
                    openLink(item.uri, {
                      isDirectory: isDirectory,
                      tabId: tabId,
                    });
                  }
                }}
                onDoubleClick={() => {
                  openLink(item.uri, {
                    isDirectory: isDirectory,
                    tabId: tabId,
                    keepOpen: true,
                  });
                }}
              >
                <div className="shrink-0 h-4 w-4 flex items-center justify-center">
                  <FileOrFolderIcon uri={item.uri} isDirectory={isDirectory} />
                </div>
                <div className="whitespace-nowrap truncate">{workspaceDisplayName}</div>
              </div>
            );
          })}
        </div>
      </div>
    ) : (
      <div className="flex items-center justify-center h-full w-full text-secondary-foreground">
        No files or folders found
      </div>
    );
  };
  collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: "base",
  });
  tableValidationCache = null;
  CsvFileViewer = ({ fileContents: fileContents, delimiter = "," }) => {
    var [value, setValue] = React.useState(""),
      [sortState, setSortState] = React.useState(null),
      ref = React.useRef(null),
      parsedTable = React.useMemo(
        () => parseDelimitedTable(fileContents, delimiter),
        [fileContents, delimiter]
      ),
      filteredSortedRows = React.useMemo(() => {
        var filterQuery = value.trim().toLowerCase(),
          filteredRows = filterQuery
            ? parsedTable.rows.filter((row) =>
                row.cells.some((cell) => cell.toLowerCase().includes(filterQuery))
              )
            : parsedTable.rows;
        if (!sortState || sortState.colIndex >= parsedTable.columnCount) return filteredRows;
        var colIndex = sortState.colIndex,
          sortMultiplier = sortState.direction === "asc" ? 1 : -1;
        return [...filteredRows].sort((rowA, rowB) => {
          {
            var cellValue = rowB.cells[colIndex] ?? "";
            var compareResult = (rowA.cells[colIndex] ?? "").trim();
            let rightCellText = cellValue.trim();
            if (compareResult === "" || rightCellText === "")
              compareResult = compareResult === rightCellText ? 0 : compareResult === "" ? 1 : -1;
            else {
              cellValue = Number(compareResult);
              var rightNumber = Number(rightCellText);
              compareResult =
                Number.isFinite(cellValue) && Number.isFinite(rightNumber)
                  ? cellValue - rightNumber
                  : collator.compare(compareResult, rightCellText);
            }
          }
          return compareResult !== 0
            ? compareResult * sortMultiplier
            : rowA.rowIndex - rowB.rowIndex;
        });
      }, [parsedTable, value, sortState]),
      toggleColumnSort = React.useCallback((colIndex) => {
        setSortState((prevSort) =>
          prevSort && prevSort.colIndex === colIndex
            ? prevSort.direction === "asc"
              ? {
                  colIndex: colIndex,
                  direction: "desc",
                }
              : null
            : {
                colIndex: colIndex,
                direction: "asc",
              }
        );
      }, []),
      virtualizer = useVirtualizer({
        count: filteredSortedRows.length,
        getScrollElement: () => ref.current,
        estimateSize: () => 32,
        getItemKey: React.useCallback(
          (itemIndex) => filteredSortedRows[itemIndex]?.rowIndex ?? itemIndex,
          [filteredSortedRows]
        ),
        overscan: 12,
        initialRect: {
          width: 640,
          height: 320,
        },
      }),
      gridTemplateColumns = React.useMemo(
        () =>
          parsedTable.columnCount > 0
            ? `48px repeat(${parsedTable.columnCount}, minmax(140px, 1fr))`
            : "1fr",
        [parsedTable.columnCount]
      );
    return parsedTable.columnCount === 0 ? (
      <div
        data-testid="csv-file-viewer"
        className="flex items-center justify-center h-full w-full text-sm text-muted-foreground"
      >
        Empty table
      </div>
    ) : (
      <div
        data-testid="csv-file-viewer"
        className="flex flex-col h-full w-full min-h-0 bg-background text-sm"
      >
        <div className="flex items-center gap-2 px-2.5 py-1.5 border-b border-border shrink-0">
          <input
            type="text"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
            }}
            placeholder="Filter rows..."
            aria-label="Filter rows"
            data-testid="csv-filter-input"
            className="flex-1 min-w-0 px-2 py-1 rounded border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
          {value.length > 0 && (
            <button
              type="button"
              data-testid="csv-filter-clear"
              aria-label="Clear row filter"
              onClick={() => {
                setValue("");
              }}
              className="px-1.5 py-0.5 rounded text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              Clear
            </button>
          )}
          <span data-testid="csv-row-count" className="text-muted-foreground tabular-nums shrink-0">
            {value.trim().length > 0
              ? `${filteredSortedRows.length} / ${parsedTable.rows.length} rows`
              : `${parsedTable.rows.length} rows`}
          </span>
        </div>
        <div
          ref={ref}
          data-testid="csv-scroll-viewport"
          role="grid"
          aria-rowcount={filteredSortedRows.length + 1}
          aria-colcount={parsedTable.columnCount + 1}
          className="flex-1 min-h-0 w-full overflow-auto"
        >
          <div className="min-w-full w-max">
            <div
              role="row"
              style={{
                display: "grid",
                gridTemplateColumns: gridTemplateColumns,
              }}
              className="sticky top-0 z-10 bg-secondary border-b border-border font-medium text-foreground"
            >
              <div
                role="columnheader"
                className="px-2 py-1.5 text-right text-muted-foreground border-r border-border select-none"
              >
                #
              </div>
              {parsedTable.headers.map((title, index) => {
                var sortDirection = sortState?.colIndex === index ? sortState.direction : null;
                return (
                  <div
                    key={index}
                    role="columnheader"
                    aria-sort={
                      sortDirection === "asc"
                        ? "ascending"
                        : sortDirection === "desc"
                          ? "descending"
                          : "none"
                    }
                    className="border-r border-border last:border-r-0 min-w-0"
                  >
                    <button
                      type="button"
                      data-testid={`csv-header-${index}`}
                      onClick={() => {
                        toggleColumnSort(index);
                      }}
                      title={title}
                      className="flex items-center justify-between gap-1.5 w-full px-2.5 py-1.5 text-left truncate hover:bg-background/60 focus:outline-none"
                    >
                      <span className="truncate">{title}</span>
                      <span aria-hidden="true" className="text-muted-foreground shrink-0">
                        {sortDirection === "asc"
                          ? "\u2191"
                          : sortDirection === "desc"
                            ? "\u2193"
                            : ""}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
            <div
              style={{
                height: `${virtualizer.getTotalSize()}px`,
                position: "relative",
              }}
            >
              {virtualizer.getVirtualItems().map((item) => {
                var dataRow = filteredSortedRows[item.index];
                return dataRow ? (
                  <div
                    key={dataRow.rowIndex}
                    role="row"
                    data-testid={`csv-data-row-${item.index}`}
                    data-source-row={dataRow.rowIndex}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: `${item.size}px`,
                      transform: `translateY(${item.start}px)`,
                      display: "grid",
                      gridTemplateColumns: gridTemplateColumns,
                    }}
                    className="border-b border-border/60 hover:bg-secondary/40 items-center"
                  >
                    <div
                      role="gridcell"
                      className="px-2 py-1 text-right text-muted-foreground tabular-nums border-r border-border/60 select-none"
                    >
                      {dataRow.rowIndex}
                    </div>
                    {dataRow.cells.map((title, index) => (
                      <div
                        key={index}
                        role="gridcell"
                        title={title}
                        className="px-2.5 py-1 truncate border-r border-border/60 last:border-r-0 font-mono"
                      >
                        {title.replace(/\r\n|\r|\n/g, " \u21b5 ")}
                      </div>
                    ))}
                  </div>
                ) : null;
              })}
            </div>
          </div>
        </div>
      </div>
    );
  };
  OSFileExplorer = ({ size = 16, className: className }) => {
    switch (getOsName()) {
      case "macos":
        return <FinderIcon aria-hidden="true" width={size} height={size} className={className} />;
      case "windows":
        return (
          <FileExplorerIcon aria-hidden="true" width={size} height={size} className={className} />
        );
      default:
        return <SymbolIcon name="folder_open" size={size} className={className} />;
    }
  };
  OSFileExplorer.displayName = "OSFileExplorer";
  VmPausedNotice = ({ description: description, resuming: resuming, onResume: onResume }) => (
    <div
      data-testid="vm-paused-notice"
      className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 sm:p-6 text-center bg-background/40 backdrop-blur-sm gap-3 sm:gap-4 overflow-y-auto overflow-x-hidden min-h-0 min-w-0"
    >
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
        <SymbolIcon name="pause" className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
      <div className="flex flex-col gap-1.5 w-full max-w-[420px] px-1 sm:px-2 min-w-0">
        <h3 className="font-semibold text-foreground text-sm sm:text-base leading-snug break-words">
          {"This chat's environment is paused"}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed break-words">{description}</p>
      </div>
      <Button
        data-testid="vm-paused-resume"
        variant="primary"
        size="sm"
        icon={
          resuming ? (
            <LoadingSpinner size={14} data-testid="vm-paused-resume-spinner" />
          ) : (
            <SymbolIcon name="play_arrow" size={14} />
          )
        }
        disabled={resuming}
        onClick={onResume}
        className="mt-1 shrink-0"
      >
        {resuming ? "Resuming environment\u2026" : "Resume environment"}
      </Button>
    </div>
  );
  FileContentStatusView = ({
    fileContents: fileContents,
    customNotFoundView: customNotFoundView,
    onReveal: onReveal,
    revealLabel: revealLabel,
    onResumeVm: onResumeVm,
    resumingVm = false,
  }) => {
    var isLoading = fileContents === null,
      isDeleted = fileContents?.type === "deleted",
      isError = fileContents?.type === "error";
    return isLoading || isDeleted || isError ? (
      fileContents?.type === "error" && fileContents.vmNotRunning && onResumeVm ? (
        <div className="relative w-full h-full">
          <VmPausedNotice
            description="Resume it to load this file."
            resuming={resumingVm}
            onResume={onResumeVm}
          />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full text-center text-secondary-foreground">
          {isLoading && <LoadingSpinner size={40} />}
          {isDeleted &&
            (customNotFoundView ? (
              React.createElement(customNotFoundView, null)
            ) : (
              <>
                <SymbolIcon name="cancel" size={48} className="text-red-500" />
                <p className="text-secondary-foreground mt-4">File not found</p>
              </>
            ))}
          {isError && (
            <>
              <div className="flex items-center gap-1">
                <SymbolIcon name="error" size={20} className="text-red-500" />
                <p>Failed to read file content</p>
              </div>
              {fileContents.type === "error" && fileContents.error && (
                <p className=" text-secondary-foreground mt-4 max-w-full px-16">
                  {fileContents.error}
                </p>
              )}
              {onReveal && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<OSFileExplorer size={16} />}
                  onClick={onReveal}
                  className="mt-4"
                >
                  {revealLabel}
                </Button>
              )}
            </>
          )}
        </div>
      )
    ) : null;
  };
  NotebookCellOutput = ({ output: output }) =>
    output.type === "image" ? (
      <img
        src={`data:${output.mimeType};base64,${output.base64Data}`}
        alt="Notebook cell output"
        className="notebook-output-image max-w-full h-auto"
      />
    ) : (
      <pre
        className={joinClassNames(
          "notebook-output-text text-sm whitespace-pre-wrap break-words p-2 m-0 font-mono",
          output.error && "text-vscode-errorForeground"
        )}
      >
        {output.text}
      </pre>
    );
  NotebookCodeCell = ({
    cell: cell,
    languageId: languageId,
    tokenizationService: tokenizationService,
    lineNumberOffset: lineNumberOffset,
  }) => (
    <div className="notebook-cell notebook-code-cell w-full flex flex-row gap-2">
      <div
        className="notebook-execution-count select-none shrink-0 text-sm pt-2 text-right font-mono text-editorLineNumber-foreground"
        style={{
          minWidth: "3.5ch",
        }}
      >
        {cell.executionCount != null ? `[${cell.executionCount}]` : "[ ]"}
      </div>
      <div className="flex flex-col grow min-w-0 gap-1">
        <div
          className="notebook-code-input rounded-md p-2 overflow-x-auto"
          style={{
            backgroundColor: "var(--editor-code-block-background, rgba(128 128 128 / 0.1))",
          }}
        >
          <CodeBlock
            tokenizationService={tokenizationService}
            languageId={languageId}
            code={cell.source}
            lineNumberOffset={lineNumberOffset}
          />
        </div>
        {cell.outputs.length > 0 && (
          <div className="notebook-code-outputs flex flex-col gap-1">
            {cell.outputs.map((output, index) => (
              <NotebookCellOutput key={`${output.type}-${index}`} output={output} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
  NotebookCell = ({
    cell: cell,
    languageId: languageId,
    cascadeId: cascadeId,
    baseDirUri: baseDirUri,
    tokenizationService: tokenizationService,
    lineNumberOffset: lineNumberOffset,
  }) =>
    cell.type === "markdown" ? (
      <div className="notebook-cell notebook-markdown-cell w-full">
        <MarkdownRenderer2
          cascadeId={cascadeId}
          markdown={cell.source}
          context="artifact"
          lineNumberOffset={lineNumberOffset}
          baseDirUri={baseDirUri}
        />
      </div>
    ) : (
      <NotebookCodeCell
        cell={cell}
        languageId={languageId}
        tokenizationService={tokenizationService}
        lineNumberOffset={lineNumberOffset}
      />
    );
  NOTEBOOK_IMAGE_MIME_TYPES = ["image/png", "image/jpeg", "image/gif"];
  NotebookViewer = ({
    fileContents: fileContents,
    panelScope: panelScope,
    cascadeId: cascadeId,
    baseDirUri: baseDirUri,
    fallback = null,
  }) => {
    var notebook = React.useMemo(() => parseNotebookJson(fileContents).notebook, [fileContents]),
      tokenizationService = useTokenizationState();
    return notebook ? (
      <div className="flex flex-col w-full gap-3 py-3 pr-3" data-testid="notebook-viewer">
        {panelScope && <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />}
        {notebook.cells.map((cell, index) => (
          <NotebookCell
            key={`${cell.type}-${cell.sourceStartLine}-${index}`}
            cell={cell}
            languageId={notebook.languageId}
            cascadeId={cascadeId}
            baseDirUri={baseDirUri}
            tokenizationService={tokenizationService}
            lineNumberOffset={cell.sourceStartLine - 1}
          />
        ))}
      </div>
    ) : (
      <>{fallback}</>
    );
  };
  [MEDIA_ZOOM_MIN, MEDIA_ZOOM_MAX, MEDIA_ZOOM_STEP] = [0.25, 4, 0.25];
  CHECKERBOARD_BACKGROUND_STYLE = {
    backgroundImage: "repeating-conic-gradient(rgba(128,128,128,0.18) 0% 25%, transparent 0% 50%)",
    backgroundSize: "16px 16px",
  };
  useMentionFileSelection = (selectionAccessorRef, getActiveInputBox, fileUri) =>
    React.useCallback(() => {
      var selection = selectionAccessorRef.current,
        lexicalEditor = getActiveInputBox()?.lexicalRef.current;
      selection = selection?.getSelectionRange();
      if (lexicalEditor && selection) {
        selection = create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "fileLineRange",
            value: {
              absoluteUri: parseUri2(fileUri)
                .with({
                  fragment: null,
                })
                .toString(),
              startLine: selection.startLine - 1,
              endLine: selection.endLineInclusive - 1,
            },
          },
        });
        insertContextScopeMention(lexicalEditor, selection);
      }
    }, [selectionAccessorRef, getActiveInputBox, fileUri]);
  EMPTY_VCS_KEYS = [];
  LINE_DIFF_OPTIONS = {
    ignoreCase: false,
    maxEditLength: 320,
  };
  FileViewer = (props) => (
    <LineCommentTriggerProvider>
      <FileViewerInner {...props} />
    </LineCommentTriggerProvider>
  );
  FileViewerInner = ({
    fileUri: fileUri,
    panelScope: panelScope,
    tabId: tabId,
    customNotFoundView: customNotFoundView,
    previewMode = "preview",
    workspaceUri: workspaceUri,
    ignoreCustomView = false,
  }) => {
    var parsedUri = React.useMemo(() => parseUri(fileUri), [fileUri]),
      ref = useActiveCascadeId(),
      conversationId = useConversationId(),
      cascadeId = conversationId ?? ref,
      fileContents2 = useFileContents(fileUri),
      fileContents = React.useMemo(() => extractTextFileContents(fileContents2), [fileContents2]),
      imageUrl = React.useMemo(() => getBinaryFileBlobUrl(fileContents2), [fileContents2]),
      dispatch = useDispatch(),
      context = React.useContext(FileSystemProvidersContext),
      [resumingVm, setResumingVm] = React.useState(false),
      handleResumeVm = React.useCallback(async () => {
        let fileSystemProvider = context.get(parsedUri.authority);
        if (fileSystemProvider) {
          setResumingVm(true);
          try {
            await dispatch(
              api3.endpoints.getFileContents.initiate(
                {
                  uri: stripUriFragment(fileUri),
                  fileSystemProvider: fileSystemProvider,
                  conversationId: conversationId,
                  userInitiated: true,
                },
                {
                  subscribe: false,
                  forceRefetch: true,
                }
              )
            );
          } finally {
            undefined;
            setResumingVm(false);
          }
        }
      }, [dispatch, context, parsedUri, fileUri, conversationId]),
      tokenizationState = useTokenizationState(),
      languageId = React.useMemo(
        () => tokenizationState.resolveLanguageFromPath(parsedUri.path),
        [parsedUri, tokenizationState]
      ),
      fileExtension = useFileExtension(parsedUri),
      baseFileKind = React.useMemo(() => getFileKindFromExtension(fileExtension), [fileExtension]);
    ref = useCustomFileViewer(fileExtension);
    ignoreCustomView = ignoreCustomView ? undefined : ref;
    ref = useFeatureManager();
    var enabled = ref.get("notebookRendering")?.enabled ?? false,
      pdfViewerEnabled = ref.get("pdfViewer") ?? false,
      downloadFeature = ref.get("download") ?? defaultDownloadFeature,
      handleDownload = React.useCallback(async () => {
        if (fileContents2?.type === "exists" && fileContents2.data.kind === "binary" && fileUri) {
          var fileName = basename2(parseUri(fileUri)),
            response = await fetch(fileContents2.data.blobUrl);
          if (!response.ok)
            throw Error(`Failed to fetch blob: ${response.status} ${response.statusText}`);
          var blob = await response.blob();
          await downloadFeature.downloadBlob(blob, fileName);
        }
      }, [fileContents2, fileUri, downloadFeature]),
      enabled2 = ref.get("enhancedFileViewer")?.enabled ?? false,
      fileKind = React.useMemo(
        () =>
          (baseFileKind === "notebook" && !enabled) || (baseFileKind === "pdf" && !pdfViewerEnabled)
            ? "text"
            : baseFileKind,
        [baseFileKind, enabled, pdfViewerEnabled]
      ),
      highlightRange = React.useMemo(() => {
        var lineRange = (lineRange = parseLineRangeFragment(fileUri))
          ? {
              startLine: toZeroBasedLine(lineRange.startLine),
              endLineInclusive: toZeroBasedLine(lineRange.endLineInclusive),
              startCol: lineRange.startCol,
              endCol: lineRange.endCol,
            }
          : undefined;
        return lineRange;
      }, [fileUri]),
      viewportRef = React.useRef(null),
      [container, setContainer] = React.useState(null);
    ref = React.useCallback((current) => {
      viewportRef.current = current;
      setContainer(current);
    }, []);
    var selectionAccessorRef = React.useRef(null),
      { getActiveInputBox: getActiveInputBox, isNoop: isNoop } =
        React.useContext(InputRegistryContext),
      items = useMentionFileSelection(selectionAccessorRef, getActiveInputBox, fileUri);
    useCommandHandler(isNoop ? undefined : "mentionSelection", items, viewportRef);
    var revealInFileManager = useRevealInFileManager(fileUri, conversationId ?? cascadeId),
      isMarkdown = languageId === "md" || languageId === "markdown",
      viewerContent = previewMode !== "raw",
      isHtmlPreview =
        enabled2 && (fileKind === "html" || fileExtension === ".htm") && viewerContent,
      nonce = useFileChangeNonce(isHtmlPreview ? fileUri : undefined, conversationId, true).nonce,
      delimiter = getTableDelimiterForExtension(fileExtension),
      isRichPreview = delimiter !== null,
      hasChildFocusHandler = React.useMemo(
        () =>
          enabled2 &&
          delimiter !== null &&
          fileContents !== null &&
          getTablePreviewError(fileContents, delimiter) !== null,
        [enabled2, delimiter, fileContents]
      ),
      isCsvPreview = enabled2 && isRichPreview && viewerContent && !hasChildFocusHandler,
      isRawSvg = enabled2 && fileExtension === ".svg" && !viewerContent,
      constrainToStage =
        enabled2 &&
        fileKind === "image" &&
        !isRawSvg &&
        (fileExtension === ".svg" ? !!fileContents : !!imageUrl);
    isRichPreview = isHtmlPreview || isCsvPreview || constrainToStage;
    hasChildFocusHandler =
      fileExtension === ".svg" && fileContents ? svgToDataUrl(fileContents) : imageUrl;
    items = useFileViewerContextMenu(
      fileUri,
      selectionAccessorRef,
      (isMarkdown && viewerContent) || isRichPreview || isNoop ? undefined : items,
      fileKind !== "image" || isRawSvg ? (fileKind === "recording" ? "video" : null) : "image",
      fileKind !== "image" || isRawSvg
        ? fileKind === "recording"
          ? imageUrl
          : null
        : hasChildFocusHandler
    );
    viewerContent = React.useMemo(() => {
      switch (fileKind) {
        case "image":
          if (isRawSvg)
            return fileContents ? (
              <SourceFileViewer
                fileUri={fileUri}
                panelScope={panelScope}
                tabId={tabId}
                fileContents={fileContents}
                languageId={languageId}
                highlightRange={highlightRange}
                selectionAccessorRef={selectionAccessorRef}
                workspaceUri={workspaceUri}
              />
            ) : null;
          var fallback = (
            <ImageFileViewer
              fileUri={fileUri}
              parsedUri={parsedUri}
              imageUrl={imageUrl}
              fileContents={fileContents}
              constrainToStage={constrainToStage}
            />
          );
          return constrainToStage ? (
            <ZoomableMediaViewport
              key={fileUri}
              blobUrl={imageUrl}
              textByteSize={
                fileContents !== null ? new TextEncoder().encode(fileContents).byteLength : null
              }
            >
              {fallback}
            </ZoomableMediaViewport>
          ) : (
            fallback
          );
        case "recording":
          return <VideoFileViewer parsedUri={parsedUri} videoUrl={imageUrl} />;
        case "audio":
          return <AudioFilePlayer url={imageUrl || ""} filename={basename2(parsedUri)} />;
        case "pdf":
          return fileContents2?.type !== "exists" ? null : (
            <PdfFileViewer
              key={fileUri}
              fileUri={fileUri}
              conversationId={conversationId}
              onReveal={revealInFileManager?.reveal}
              revealLabel={revealInFileManager?.label}
            />
          );
        case "notebook":
          if (!fileContents) return null;
          fallback = (
            <SourceFileViewer
              fileUri={fileUri}
              panelScope={panelScope}
              tabId={tabId}
              fileContents={fileContents}
              languageId={languageId}
              highlightRange={highlightRange}
              selectionAccessorRef={selectionAccessorRef}
              workspaceUri={workspaceUri}
            />
          );
          return previewMode === "raw" ? (
            fallback
          ) : (
            <CommentableNotebookViewer
              fileUri={fileUri}
              panelScope={panelScope}
              fileContents={fileContents}
              cascadeId={cascadeId}
              fallback={fallback}
            />
          );
        default:
          return fileContents2?.type === "exists" && fileContents2.data.kind === "binary" ? (
            <ArtifactPreviewFallback
              message="Preview is not available for this file type."
              onDownload={handleDownload}
              fileUri={fileUri}
              testId="binary-file-no-preview"
            />
          ) : isCsvPreview && delimiter !== null && fileContents !== null ? (
            <CsvFileViewer key={fileUri} fileContents={fileContents} delimiter={delimiter} />
          ) : fileContents ? (
            isHtmlPreview ? (
              <HtmlSandboxFrame
                key={fileUri}
                htmlContent={fileContents}
                title={basename2(parsedUri)}
                rawDocument
                offlineSandbox
                height="100%"
                className="w-full h-full"
                dataTestId="html-file-preview"
                reloadTrigger={nonce}
              />
            ) : isMarkdown && previewMode === "preview" ? (
              <MarkdownFileViewer key={fileUri} fileUri={fileUri} fileContents={fileContents} />
            ) : (
              <SourceFileViewer
                fileUri={fileUri}
                panelScope={panelScope}
                tabId={tabId}
                fileContents={fileContents}
                languageId={languageId}
                highlightRange={highlightRange}
                selectionAccessorRef={selectionAccessorRef}
                workspaceUri={workspaceUri}
              />
            )
          ) : null;
      }
    }, [
      fileKind,
      isRawSvg,
      constrainToStage,
      isHtmlPreview,
      nonce,
      isCsvPreview,
      delimiter,
      fileContents2,
      parsedUri,
      imageUrl,
      fileContents,
      isMarkdown,
      fileUri,
      panelScope,
      tabId,
      languageId,
      highlightRange,
      selectionAccessorRef,
      previewMode,
      cascadeId,
      conversationId,
      handleDownload,
      revealInFileManager,
      workspaceUri,
    ]);
    var openAuxTab = useOpenAuxTab(),
      isDirectory = fileContents2?.type === "directory";
    hasChildFocusHandler =
      !isDirectory &&
      !ignoreCustomView &&
      viewerContent !== null &&
      (viewerContent.type === SourceFileViewer || viewerContent.type === CommentableNotebookViewer);
    React.useEffect(() => {
      if (isDirectory) {
        openAuxTab(
          {
            type: "directoryView",
            directoryView: {
              directoryUri: fileUri,
              cascadeId: conversationId,
            },
          },
          tabId
        );
      }
    }, [isDirectory, fileUri, conversationId, openAuxTab, tabId]);
    return isDirectory ? (
      <div className="flex items-center justify-center h-full w-full">
        {panelScope && <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />}
        <LoadingSpinner size={40} />
      </div>
    ) : (
      <ContextMenu items={items} className="relative h-full w-full">
        {panelScope && fileContents2 !== null && !hasChildFocusHandler && (
          <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />
        )}
        <div
          className={`flex flex-col h-full w-full ${fileKind === "pdf" || isRichPreview ? "overflow-hidden" : "pl-2 overflow-y-auto"}`}
          ref={ref}
          tabIndex={0}
        >
          <ScrollContainerProvider container={container}>
            {ignoreCustomView ? (
              <div className="flex-grow min-h-0 w-full">
                <CustomFileViewer
                  viewer={ignoreCustomView}
                  fileUri={fileUri}
                  conversationId={conversationId ?? cascadeId}
                />
              </div>
            ) : (
              <>
                <FileContentStatusView
                  fileContents={fileContents2}
                  customNotFoundView={customNotFoundView}
                  onReveal={revealInFileManager?.reveal}
                  revealLabel={revealInFileManager?.label}
                  onResumeVm={() => {
                    handleResumeVm();
                  }}
                  resumingVm={resumingVm}
                />
                <div
                  className={`flex items-center justify-center flex-grow w-full ${fileKind !== "image" || isRawSvg || constrainToStage ? "min-h-0" : "shrink-0"}`}
                >
                  {viewerContent}
                </div>
              </>
            )}
          </ScrollContainerProvider>
        </div>
        {fileKind !== "pdf" && !isRichPreview && <OverlayScrollbar viewportRef={viewportRef} />}
      </ContextMenu>
    );
  };
  ImageFileViewer = ({
    fileUri: fileUri,
    parsedUri: parsedUri,
    imageUrl: imageUrl,
    fileContents: fileContents,
    constrainToStage = false,
  }) => {
    var {
        submitImageComment: submitImageComment,
        pendingComments: pendingComments,
        editComment: editComment,
        deleteComment: deleteComment,
      } = useFileComments(fileUri),
      comments = React.useMemo(
        () =>
          pendingComments.flatMap((item) =>
            item.imageSelection
              ? [
                  {
                    ...item,
                    selection: item.imageSelection,
                  },
                ]
              : []
          ),
        [pendingComments]
      ),
      activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
      dispatch = useDispatch(),
      handleActiveCommentTargetFocused = React.useCallback(() => {
        dispatch(setActiveCommentTarget(undefined));
      }, [dispatch]),
      isSvg = extname(parsedUri).toLowerCase() === ".svg",
      src = React.useMemo(
        () => (isSvg && fileContents ? svgToDataUrl(fileContents) : imageUrl),
        [isSvg, fileContents, imageUrl]
      ),
      stretchToPane = React.useMemo(
        () => isSvg && shouldStretchSvgToPane(fileContents ?? ""),
        [isSvg, fileContents]
      );
    return src ? (
      <div
        data-testid="image-file-viewer"
        className="w-full min-h-full flex items-center justify-center"
      >
        <CommentableImageViewer
          key={fileUri}
          src={src}
          alt={`Image: ${basename2(parsedUri)}`}
          stretchToPane={stretchToPane}
          constrainToStage={constrainToStage}
          fileUri={fileUri}
          onSubmitComment={submitImageComment}
          comments={comments}
          editComment={editComment}
          deleteComment={deleteComment}
          activeCommentTarget={activeCommentTarget}
          onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
        />
      </div>
    ) : null;
  };
  PdfFileViewer = ({
    fileUri: fileUri,
    conversationId: conversationId,
    onReveal: onReveal,
    revealLabel: revealLabel,
  }) => {
    var { logEvent: logEvent } = useLogEvent(),
      {
        content: content,
        loading: loading,
        error: error,
        errorCode: errorCode,
        retrigger: retrigger,
      } = useReadFile(stripUriFragment(fileUri), conversationId);
    conversationId = React.useMemo(() => (content ? content.slice().buffer : undefined), [content]);
    var ref = React.useRef(null);
    React.useEffect(() => {
      if (error) {
        if (ref.current !== fileUri) {
          ref.current = fileUri;
          logEvent(analyticsEvents.PDF_VIEWER_LOAD_ERROR, {
            extra: {
              surface: "file_pane",
              source_type: "bytes",
              error_category: "file_read_error",
            },
          });
        }
      } else {
        ref.current = null;
      }
    }, [error, fileUri, logEvent]);
    var {
        pendingComments: pendingComments,
        submitComment: submitComment,
        submitImageComment: submitImageComment,
        editComment: editComment,
        deleteComment: deleteComment,
      } = useFileComments(fileUri),
      pendingAnnotations = React.useMemo(
        () =>
          pendingComments
            .map((item) => {
              var pageNumber = item.initialPositioning?.startLine || 1;
              return item.imageSelection
                ? {
                    id: item.id,
                    pageNumber: pageNumber,
                    type: "image",
                    box: {
                      x: item.imageSelection.x,
                      y: item.imageSelection.y,
                      width: item.imageSelection.width,
                      height: item.imageSelection.height,
                    },
                    comment: item.comment,
                  }
                : item.textSelection
                  ? {
                      id: item.id,
                      pageNumber: pageNumber,
                      type: "text",
                      targetText: item.textSelection,
                      box: item.initialPositioning?.box,
                      rects: item.initialPositioning?.rects,
                      comment: item.comment,
                    }
                  : null;
            })
            .filter((item) => item !== null),
        [pendingComments]
      ),
      handleComment = React.useCallback(
        (annotation) => {
          if (annotation.type === "text" && annotation.targetText) {
            var globalRect = new DOMRect();
            submitComment(
              {
                element: document.createElement("div"),
                globalRect: globalRect,
                localRect: globalRect,
                viewportRect: globalRect,
                overlayRects: [],
                context: {
                  beforeText: "",
                  afterText: "",
                  textSelection: annotation.targetText,
                  startLine: annotation.pageNumber,
                  endLine: annotation.pageNumber,
                  box: annotation.box,
                  rects: annotation.rects,
                },
              },
              annotation.comment
            );
          } else if (annotation.type === "image" && annotation.box && annotation.imageDataUrl) {
            globalRect = create(codeiumCommonPb.MediaSchema, {
              mimeType: "image/png",
              payload: {
                case: "inlineData",
                value: dataUrlToUint8Array(annotation.imageDataUrl),
              },
            });
            submitImageComment(
              create(codeiumCommonPb.ArtifactImageSelectionSchema, {
                croppedMedia: globalRect,
                x: annotation.box.x,
                y: annotation.box.y,
                width: annotation.box.width,
                height: annotation.box.height,
              }),
              annotation.comment,
              annotation.pageNumber
            );
          }
        },
        [submitComment, submitImageComment]
      );
    return error ? (
      <FileContentStatusView
        fileContents={{
          type: "error",
          error: error,
          vmNotRunning: errorCode === "VmNotRunning",
        }}
        onReveal={onReveal}
        revealLabel={revealLabel}
        onResumeVm={retrigger}
        resumingVm={loading}
      />
    ) : conversationId ? (
      <PdfArtifactViewer
        data={conversationId}
        fileUri={fileUri}
        surface="file_pane"
        pendingAnnotations={pendingAnnotations}
        onComment={handleComment}
        onUpdateComment={editComment}
        onDeleteComment={deleteComment}
      />
    ) : (
      <div className="flex items-center justify-center p-4">
        <LoadingSpinner size={16} />
      </div>
    );
  };
  VideoFileViewer = ({ videoUrl: videoUrl }) =>
    videoUrl ? (
      <div className="w-full h-full flex items-center justify-center">
        <video
          src={videoUrl}
          controls
          autoPlay
          muted
          loop
          className="max-w-full max-h-full w-auto h-auto object-contain"
        />
      </div>
    ) : null;
  MarkdownFileViewer = ({ fileUri: fileUri, fileContents: fileContents }) => {
    var cascadeId = useActiveCascadeId();
    cascadeId = useConversationId() ?? cascadeId;
    var baseDirUri = dirname(parseUri(stripUriFragment(fileUri))).toString(),
      {
        pendingComments: pendingComments,
        submitComment: submitComment,
        editComment: editComment,
        deleteComment: deleteComment,
      } = useFileComments(fileUri),
      activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
      dispatch = useDispatch(),
      handleActiveCommentTargetFocused = React.useCallback(() => {
        dispatch(setActiveCommentTarget(undefined));
      }, [dispatch]);
    return React.createElement(
      "div",
      {
        className: "w-full h-full",
        ["data-print-root"]: fileUri,
      },
      <CommentableContent
        fileUri={fileUri}
        fileContents={fileContents}
        submitComment={submitComment}
        removeComment={deleteComment}
        pendingComments={pendingComments}
        editComment={editComment}
        activeCommentTarget={activeCommentTarget}
        onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
      >
        <MarkdownRenderer2
          cascadeId={cascadeId}
          markdown={fileContents}
          context="artifact"
          lineNumberOffset={0}
          parseFrontmatter
          baseDirUri={baseDirUri}
          virtualize
        />
      </CommentableContent>
    );
  };
  CommentableNotebookViewer = ({
    fileUri: fileUri,
    panelScope: panelScope,
    fileContents: fileContents,
    cascadeId: cascadeId,
    fallback: fallback,
  }) => {
    var baseDirUri = dirname(parseUri(stripUriFragment(fileUri))).toString(),
      {
        pendingComments: pendingComments,
        submitComment: submitComment,
        editComment: editComment,
        deleteComment: deleteComment,
      } = useFileComments(fileUri),
      activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
      dispatch = useDispatch(),
      handleActiveCommentTargetFocused = React.useCallback(() => {
        dispatch(setActiveCommentTarget(undefined));
      }, [dispatch]);
    return (
      <CommentableContent
        fileUri={fileUri}
        fileContents={fileContents}
        submitComment={submitComment}
        removeComment={deleteComment}
        pendingComments={pendingComments}
        editComment={editComment}
        activeCommentTarget={activeCommentTarget}
        onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
      >
        <NotebookViewer
          fileContents={fileContents}
          panelScope={panelScope}
          cascadeId={cascadeId}
          baseDirUri={baseDirUri}
          fallback={fallback}
        />
      </CommentableContent>
    );
  };
  useFileComments = (rawFileUri) => {
    var dispatch = useDispatch(),
      scope = useCommentScope(),
      selector = useSelector((state) => state.comments.files),
      fileUri = React.useMemo(() => stripUriFragment(rawFileUri), [rawFileUri]),
      pendingComments = React.useMemo(() => {
        var fileComments = selector[scope]?.[fileUri];
        return fileComments
          ? fileComments.map((item) => ({
              id: item.commentId,
              comment: item.comment,
              textSelection: item.initialPositioning?.textSelection,
              imageSelection: item.imageSelection,
              initialPositioning: item.initialPositioning,
            }))
          : [];
      }, [selector, scope, fileUri]),
      submitComment = React.useCallback(
        (selectionTarget, comment) => {
          dispatch(
            addFileComment({
              fileUri: fileUri,
              scope: scope,
              commentId: `${fileUri}-${generateUuid2()}`,
              selection: create(codeiumCommonPb.TextSelectionSchema, {
                startLine: Math.max(0, selectionTarget.context.startLine - 1),
                endLine: selectionTarget.context.endLine,
                content: selectionTarget.context.textSelection,
              }),
              comment: comment,
              initialPositioning: selectionTarget.context,
            })
          );
        },
        [dispatch, fileUri, scope]
      ),
      submitImageComment = React.useCallback(
        (imageSelection, comment, startLine = 1) => {
          dispatch(
            addFileComment({
              fileUri: fileUri,
              scope: scope,
              commentId: `${fileUri}-${generateUuid2()}`,
              imageSelection: imageSelection,
              comment: comment,
              initialPositioning: {
                startLine: startLine,
                endLine: startLine,
                beforeText: "",
                afterText: "",
                textSelection: "",
              },
            })
          );
        },
        [dispatch, fileUri, scope]
      ),
      editComment = React.useCallback(
        (commentId, newComment) => {
          dispatch(
            editFileComment({
              fileUri: fileUri,
              scope: scope,
              commentId: commentId,
              newComment: newComment,
            })
          );
        },
        [dispatch, fileUri, scope]
      ),
      deleteComment = React.useCallback(
        (commentId) => {
          dispatch(
            deleteFileComment({
              fileUri: fileUri,
              scope: scope,
              commentId: commentId,
            })
          );
        },
        [dispatch, fileUri, scope]
      );
    return {
      pendingComments: pendingComments,
      submitComment: submitComment,
      submitImageComment: submitImageComment,
      editComment: editComment,
      deleteComment: deleteComment,
    };
  };
  SourceFileViewer = ({
    fileUri: fileUri,
    panelScope: panelScope,
    tabId: tabId,
    fileContents: fileContents,
    languageId: languageId,
    highlightRange: highlightRange,
    selectionAccessorRef: selectionAccessorRef,
    workspaceUri: workspaceUri,
  }) => {
    var fileViewerComponent = useActiveCascadeId(),
      handleNavigateToFileLocation = useConversationId();
    fileViewerComponent = handleNavigateToFileLocation ?? fileViewerComponent;
    workspaceUri = useFileLineDiffStatuses(
      workspaceUri,
      fileUri,
      fileContents,
      handleNavigateToFileLocation
    );
    var openLink = useOpenLink(fileViewerComponent);
    handleNavigateToFileLocation = React.useCallback(
      (targetUri, line, startColumn, endColumn) => {
        if (typeof line === "number" && Number.isFinite(line)) {
          line = Math.max(1, Math.trunc(line));
          targetUri = normalizeFileUri(targetUri);
          if (typeof startColumn === "number" && Number.isFinite(startColumn)) {
            startColumn = Math.max(0, Math.trunc(startColumn));
            endColumn =
              typeof endColumn === "number" && Number.isFinite(endColumn)
                ? `${targetUri}#L${line}:${startColumn}-${line}:${Math.max(startColumn, Math.trunc(endColumn))}`
                : `${targetUri}#L${line}:${startColumn}`;
          } else {
            endColumn = `${targetUri}#L${line}`;
          }
        } else {
          endColumn =
            targetUri.startsWith("/") && !targetUri.startsWith("//")
              ? `file://${targetUri}`
              : targetUri;
        }
        openLink(endColumn, {
          keepOpen: true,
          userInitiated: true,
          focusFileViewer: true,
        });
      },
      [openLink]
    );
    return (fileViewerComponent = useFeatureManager().get("fileViewerComponent")) &&
      fileViewerComponent !== Feature ? (
      <>
        {panelScope && <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />}
        {React.createElement(fileViewerComponent, {
          key: fileUri,
          fileUri: fileUri,
          fileContents: fileContents,
          languageId: languageId,
          highlightRange: highlightRange,
        })}
      </>
    ) : (
      <Feature
        key={fileUri}
        fileUri={fileUri}
        panelScope={panelScope}
        tabId={tabId}
        fileContents={fileContents}
        languageId={languageId}
        highlightRange={highlightRange}
        vcsLineChanges={workspaceUri}
        onOpenUri={(uri) => {
          openLink(uri, {
            userInitiated: true,
          });
        }}
        onNavigateToFileLocation={handleNavigateToFileLocation}
        selectionAccessorRef={selectionAccessorRef}
      />
    );
  };
  useFileViewerContextMenu = (fileUri, selectionAccessorRef, click, mediaType, mediaUrl) => {
    var clipboardService = useAgentManagerServicesContext().editor?.clipboardService,
      featureManager = useFeatureManager(),
      copyFilePathFeature = featureManager.get("copyFilePath"),
      downloadFeature = featureManager.get("download") ?? defaultDownloadFeature;
    return React.useCallback(() => {
      var click2 = selectionAccessorRef.current?.findReferences;
      click2 = click2
        ? {
            label: "Find References",
            testId: "context-menu-find-references",
            click: click2,
          }
        : undefined;
      var addToChatItem = click
          ? {
              label: "Add to Chat",
              click: click,
              enabled: !!selectionAccessorRef.current?.getSelectionRange(),
            }
          : undefined,
        copyFilePathItem = clipboardService
          ? {
              label: "Copy File Path",
              click: () => {
                copyFilePathFeature?.copy?.(clipboardService, fileUri);
              },
            }
          : undefined,
        copyFileNameItem = clipboardService
          ? {
              label: "Copy File Name",
              click: () => {
                var fileName = basename2(parseUri(fileUri));
                clipboardService.writeClipboardText(fileName);
              },
            }
          : undefined;
      return [
        click2,
        createCopyMenuItem(),
        ...getMediaContextMenuItems(mediaType, downloadFeature, mediaUrl, fileUri),
        copyFilePathItem,
        copyFileNameItem,
        addToChatItem,
      ].filter((item) => !!item);
    }, [
      fileUri,
      selectionAccessorRef,
      click,
      mediaType,
      mediaUrl,
      clipboardService,
      copyFilePathFeature,
      downloadFeature,
    ]);
  };
  VirtualFileViewer = ({ contents: contents }) => {
    var openLink = useOpenLink(),
      chatPills = useChatPills(),
      getUrlIcon = useBuildBindings(),
      isCritiqueUrl = getUrlIcon?.critique?.isCritiqueUrl,
      classifyCorpUrlBadge = getUrlIcon?.corpHost?.classifyCorpUrlBadge;
    getUrlIcon = React.useCallback(
      (url) => classifyUrlBadge(url, isCritiqueUrl, classifyCorpUrlBadge).LogoComponent,
      [isCritiqueUrl, classifyCorpUrlBadge]
    );
    var {
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
        getTargetTreeId: getTargetTreeId,
        browserPane: browserPane,
      } = useBrowserPane2(),
      value = React.useMemo(
        () => ({
          isBrowserPaneAvailable: isBrowserPaneAvailable,
          openUrlInBrowserPane: isBrowserPaneAvailable ? openUrlInBrowserPane : undefined,
          getTargetTreeId: getTargetTreeId,
          linkWrapper: LinkWrapper,
          browserPane: browserPane,
        }),
        [isBrowserPaneAvailable, openUrlInBrowserPane, getTargetTreeId, browserPane]
      ),
      openUri = React.useCallback(
        (uri, event, options) => {
          openLink(uri, {
            event: event,
            target: options?.target,
            useExternalBrowser: !!options?.useExternalBrowser,
          });
        },
        [openLink]
      ),
      tokenizationService = useStoreState(useTokenizationService());
    return (
      <div className="flex flex-col h-full w-full">
        <div className="flex items-center justify-center flex-grow min-h-0 w-full mt-2">
          <div className="w-full h-full px-3 pb-2 bg-gray-500/5 rounded-md p-4">
            <BrowserPaneContext.Provider value={value}>
              <CustomMarkdown
                markdown={contents}
                openUri={openUri}
                openUrlInPreview={isBrowserPaneAvailable ? openUrlInBrowserPane : undefined}
                tokenizationService={tokenizationService}
                parseFrontmatter
                chatPills={chatPills}
                getUrlIcon={getUrlIcon}
              />
            </BrowserPaneContext.Provider>
          </div>
        </div>
      </div>
    );
  };
  compareFileTreeEntries = (entryA, entryB) =>
    (entryA.fileType === 2 ? 0 : 1) - (entryB.fileType === 2 ? 0 : 1) ||
    entryA.uri.localeCompare(entryB.uri);
  toFileTreeEntry = ([uri, fileType]) => ({
    uri: uri,
    fileType: fileType,
  });
  EMPTY_URI_SET = new Set();
  FileTreeFilterInput = ({
    filter: {
      query: query,
      setQuery: setQuery,
      isFiltering: isFiltering,
      isSearching: isSearching,
      hasError: hasError,
      filteredTree: filteredTree,
    },
  }) => {
    var ref = React.useRef(null);
    isFiltering =
      isFiltering &&
      !isSearching &&
      !hasError &&
      filteredTree !== undefined &&
      filteredTree.matchedRootUris.length === 0;
    filteredTree = () => {
      setQuery("");
      if (document.hasFocus()) {
        ref.current?.focus();
      }
    };
    return (
      <div className="px-2 pb-1.5 shrink-0">
        <div className="flex items-center gap-1.5 rounded-md border border-border bg-secondary/40 px-2 py-1 focus-within:border-ring">
          <SymbolIcon name="search" size={14} />
          <input
            ref={ref}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && query) {
                event.preventDefault();
                event.stopPropagation();
                setQuery("");
              }
            }}
            placeholder="Filter files..."
            aria-label="Filter files"
            data-testid="file-tree-filter-input"
            className="flex-1 min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none border-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={filteredTree}
              aria-label="Clear file filter"
              data-testid="file-tree-filter-clear"
              title={isSearching ? "Searching..." : "Clear filter"}
              className="flex items-center justify-center rounded p-0.5 text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer border-none bg-transparent"
            >
              <SymbolIcon name="close" size={14} />
            </button>
          )}
        </div>
        {hasError && (
          <div
            role="status"
            data-testid="file-tree-filter-error"
            className="px-1 pt-2 pb-0.5 text-xs text-muted-foreground"
          >
            {"Couldn't search files"}
          </div>
        )}
        {isFiltering && (
          <div
            role="status"
            data-testid="file-tree-filter-empty"
            className="px-1 pt-2 pb-0.5 text-sm text-muted-foreground"
          >
            No matching files
          </div>
        )}
      </div>
    );
  };
  EMPTY_VCS_STATUS_RESULT = {};
  EMPTY_VCS_STATES = [];
  VCS_STATUS_ADDED_STAGED = {
    code: "A",
    title: "Added (Staged)",
  };
  VCS_STATUS_ADDED = {
    code: "A",
    title: "Added",
  };
  VCS_STATUS_UNTRACKED = {
    code: "U",
    title: "Untracked",
  };
  VCS_STATUS_DELETED = {
    code: "D",
    title: "Deleted",
  };
  VCS_STATUS_MODIFIED = {
    code: "M",
    title: "Modified",
  };
  Sidebar = ({ panelScope: panelScope, title: title }) => {
    var fileTreeComponent = useFeatureManager(),
      open = fileTreeComponent.get("fileTreeFeature"),
      enabled = fileTreeComponent.get("enhancedFileViewer")?.enabled === true;
    fileTreeComponent = open?.Component;
    var closeInTabSidebar = useCloseInTabSidebar();
    open = useSelector(
      (state) =>
        getSidePanelPane(state.sidePanel, panelScope)?.fileTree?.sectionOpenStates
          ?.workspaceSection ?? true
    );
    var dispatch = useDispatch(),
      handleToggle = React.useCallback(
        (isOpen) => {
          dispatch(
            setSectionOpenState({
              panelScope: panelScope,
              sectionId: "workspaceSection",
              isOpen: isOpen,
            })
          );
        },
        [dispatch, panelScope]
      ),
      cascadeId = useSelector((state) => selectFileViewState(state, panelScope)),
      selector = useSelector(
        (state) => selectSidePanelTabContent2(state, panelScope, "directoryView")?.directoryView
      ),
      fileUri = cascadeId?.fileUri,
      uri = fileUri ?? selector?.directoryUri;
    cascadeId =
      cascadeId?.cascadeId ?? (panelScope.kind === "cascadeId" ? panelScope.cascadeId : undefined);
    var {
        readDir: readDir,
        handleNavigate: handleNavigate,
        watchDir: watchDir,
      } = useWorkspaceExplorer({
        uri: uri,
        cascadeId: cascadeId,
      }),
      normalizeWorkspaceRootUri = useBuildBindings()?.enhancedFileViewer?.normalizeWorkspaceRootUri,
      workspaceFolderUris2 = useWorkspaceFolderUris2(),
      workspaceUris = React.useMemo(
        () => workspaceFolderUris2().map(asWorkspaceUri2),
        [workspaceFolderUris2]
      ),
      rootUris = React.useMemo(
        () =>
          enabled && normalizeWorkspaceRootUri
            ? workspaceUris.map((item) => normalizeWorkspaceRootUri(item, uri))
            : workspaceUris,
        [uri, enabled, normalizeWorkspaceRootUri, workspaceUris]
      ),
      fileTreeState = useSidePanelFileTreeState({
        panelScope: panelScope,
        selectedUri: fileUri,
        rootUris: rootUris,
      }),
      rootUris2 = React.useMemo(
        () =>
          resolveFileTreeRootUris({
            workspaceUris: rootUris,
            fileUri: fileUri,
            directoryUri: selector?.directoryUri,
            knownDirectoryUris: [
              ...Object.keys(fileTreeState.directoryContents),
              ...fileTreeState.expandedUris,
            ],
          }),
        [
          rootUris,
          fileUri,
          selector?.directoryUri,
          fileTreeState.directoryContents,
          fileTreeState.expandedUris,
        ]
      ),
      filter = useFileTreeFilter({
        rootUris: rootUris2,
        conversationId: cascadeId,
        enabled: enabled,
        readDir: readDir,
        watchDirectory: watchDir,
        fileTreeState: fileTreeState,
      }),
      workspaceVcsStatus = useWorkspaceVcsStatus({
        workspaceUris: workspaceUris,
        conversationId: cascadeId,
        enabled: enabled,
      }),
      onClick = React.useCallback(() => {
        dispatch(
          refreshFileTree({
            panelScope: panelScope,
          })
        );
      }, [dispatch, panelScope]),
      actions = React.useMemo(
        () => [
          {
            icon: "refresh",
            onClick: onClick,
            tooltip: "Refresh",
          },
        ],
        [onClick]
      );
    if (rootUris2.length === 0) return null;
    title = title ?? (rootUris2.length > 1 ? "Workspaces" : "Workspace");
    return (
      <div
        data-find-ignore="true"
        className="flex flex-col gap-4 h-full w-full bg-background py-2 overflow-hidden"
      >
        <SidebarArtifactsSection collapsible showCountBadge cascadeId={cascadeId} />
        {fileTreeComponent && (
          <SidebarSection
            title={title}
            collapsible
            open={open}
            onToggle={handleToggle}
            defaultOpen
            actions={actions}
            className="flex-1 min-h-0"
            contentClassName="flex-1 min-h-0 flex flex-col"
          >
            {enabled && <FileTreeFilterInput filter={filter} />}
            {React.createElement(fileTreeComponent, {
              key: getPanelScopeKey(panelScope),
              ...filter.treeProps,
              getVcsStatus: workspaceVcsStatus.getVcsStatus,
              selectedUri: fileUri,
              onSelect: (entryUri) => {
                if (
                  !filter.isFiltering &&
                  fileTreeState.onInTreeSelect &&
                  (!fileUri || normalizeUriForCompare(entryUri) !== normalizeUriForCompare(fileUri))
                )
                  fileTreeState.onInTreeSelect(entryUri);
                handleNavigate(entryUri, false, {
                  userInitiated: true,
                });
                closeInTabSidebar?.();
              },
              onDoubleClick: (entryUri) => {
                handleNavigate(entryUri, false, {
                  keepOpen: true,
                  userInitiated: true,
                });
                closeInTabSidebar?.();
              },
              shouldRenderRoots: true,
            })}
          </SidebarSection>
        )}
      </div>
    );
  };
  FileViewPaneContent = ({ panelScope: panelScope, tabId: tabId }) => {
    var selector = useSelector((state) => selectFileViewState(state, panelScope)),
      isMobileLayout = useIsMobileLayout(),
      isSidebarOpen = useSelector((state) =>
        panelScope
          ? isSidePanelModeSidebarOpen(
              getSidePanelPane(state.sidePanel, panelScope),
              "fileView",
              state,
              isMobileLayout
            )
          : false
      ),
      dispatch = useDispatch(),
      activeCascadeId = useActiveCascadeId(),
      currentProjectId = useCurrentProjectId(),
      featureManager = useFeatureManager(),
      title = featureManager.get("productCopy")?.fileTreeTitle,
      workspaceUri = featureManager.get("enhancedFileViewer")?.enabled ?? false,
      cascadeId = selector?.cascadeId || activeCascadeId,
      currentWorkspaceUri = useCurrentWorkspaceUri(cascadeId);
    workspaceUri = workspaceUri && currentWorkspaceUri ? currentWorkspaceUri : undefined;
    useVcsSubscription(workspaceUri, cascadeId);
    var openAuxTab = useOpenAuxTab(),
      shouldOpenNotebookPane =
        (featureManager = !!featureManager.get("customSidePanels")?.get("notebook")) &&
        selector &&
        selector.fileUri.endsWith(".ipynb") &&
        !selector.ignoreCustomView;
    React.useEffect(() => {
      if (shouldOpenNotebookPane && currentProjectId) {
        openAuxTab({
          type: "customView",
          customView: {
            customPaneKey: "notebook",
            serializedInputs: JSON.stringify({
              fileUri: selector.fileUri,
            }),
          },
        });
      }
    }, [
      shouldOpenNotebookPane,
      selector?.fileUri,
      dispatch,
      activeCascadeId,
      currentProjectId,
      featureManager,
      openAuxTab,
    ]);
    if (!selector || !selector.fileUri)
      return <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />;
    if (shouldOpenNotebookPane)
      return (
        <div>
          <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />
          Loading Notebook View...
        </div>
      );
    tabId = (
      <FileViewer
        fileUri={selector.fileUri}
        panelScope={panelScope}
        tabId={tabId}
        previewMode={selector.previewMode}
        workspaceUri={workspaceUri}
        ignoreCustomView={selector.ignoreCustomView}
      />
    );
    title = <Sidebar panelScope={panelScope} title={title} />;
    return (
      <InTabSidebarLayout
        mainContent={tabId}
        sidebarContent={title}
        isSidebarOpen={isSidebarOpen}
      />
    );
  };
  FileDiffPaneContent = ({ panelScope: panelScope }) => {
    var cascadeId = useFeatureManager(),
      title = cascadeId.get("productCopy")?.fileTreeTitle,
      isSidebarOpen = cascadeId.get("enhancedFileViewer")?.enabled ?? false;
    cascadeId = useActiveCascadeId();
    var currentProjectId = useCurrentProjectId(),
      openAuxTab = useOpenAuxTab(),
      state = useSelector((rootState) => selectFileViewState(rootState, panelScope)),
      switchToFileView = state?.cascadeId || cascadeId,
      currentWorkspaceUri = useCurrentWorkspaceUri(switchToFileView);
    useVcsSubscription(
      isSidebarOpen && currentWorkspaceUri ? currentWorkspaceUri : undefined,
      switchToFileView
    );
    var isMobileLayout = useIsMobileLayout();
    isSidebarOpen = useSelector((rootState) =>
      panelScope
        ? isSidePanelModeSidebarOpen(
            getSidePanelPane(rootState.sidePanel, panelScope),
            "fileView",
            rootState,
            isMobileLayout
          )
        : false
    );
    var [container, ref] = React.useState(null);
    switchToFileView = React.useCallback(() => {
      if (currentWorkspaceUri && state && currentProjectId) {
        openAuxTab({
          type: "fileView",
          fileView: {
            ...state,
            showDiff: false,
          },
        });
      }
    }, [currentWorkspaceUri, state, currentProjectId, openAuxTab]);
    if (!state || !state.fileUri)
      return <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />;
    cascadeId = (
      <div ref={ref} className="w-full h-full flex flex-col min-h-0 overflow-y-auto">
        <ScrollContainerProvider container={container}>
          <SingleFileDiffViewer
            state={state}
            switchToFileView={switchToFileView}
            isSingleFile
            cascadeId={cascadeId}
          />
        </ScrollContainerProvider>
      </div>
    );
    title = <Sidebar panelScope={panelScope} title={title} />;
    return (
      <>
        <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />
        <InTabSidebarLayout
          mainContent={cascadeId}
          sidebarContent={title}
          isSidebarOpen={isSidebarOpen}
        />
      </>
    );
  };
  sidecarTabIconCache = new Map();
  mcpAppTabIconCache = new Map();
  artifactTabIconCache = new Map();
  fileTabIconCache = new Map();
  EMPTY_REPO_BRANCHES = [];
  EMPTY_REPO_URIS = [];
  EMPTY_ELIGIBLE_WORKSPACE_URIS = [];
  useFileViewerHeaderActions = (panelScope, tabId) => {
    var dispatch = useDispatch(),
      openAuxTab = useOpenAuxTab(),
      { logEvent: logEvent } = useLogEvent(),
      agentWindowConfig = useAgentWindowConfig(),
      h = useActiveCascadeId(),
      clipboardService = useAgentManagerServicesContext().editor?.clipboardService,
      tokenizationState = useTokenizationState(),
      overflowActions = useFeatureManager(),
      copyFilePathFeature = overflowActions.get("copyFilePath"),
      p = overflowActions.get("exportAsPdf"),
      downloadFeature = overflowActions.get("download") ?? defaultDownloadFeature,
      mainActions = !!overflowActions.get("pdfViewer"),
      u = overflowActions.get("notebookRendering")?.enabled ?? false,
      enabled = overflowActions.get("enhancedFileViewer")?.enabled ?? false,
      ciderDeepLinkConfig = overflowActions.get("ciderDeepLinkConfig"),
      windowNavigationFeature = overflowActions.get("windowNavigationFeature"),
      selector = useSelector((state) => selectFileViewState(state, panelScope, tabId)),
      selector2 = useSelector((state) => !!state.findInPane[tabId]?.isFindBarVisible),
      conversationId = useConversationId() ?? h,
      workspaceUri2 = useCurrentWorkspaceUri(conversationId);
    h = useAgentStateProvider(conversationId);
    var observableSelector = useObservableSelector(
        h,
        trajectoryFileDiffsSelector,
        workspaceUri2 ? workspaceUri2 : undefined
      ),
      onClick = React.useCallback(() => {
        dispatch(
          setIsFindBarVisible({
            tabId: tabId,
            isFindBarVisible: !selector2,
          })
        );
      }, [dispatch, tabId, selector2]),
      fileUri = selector?.fileUri,
      fileContents = useFileContents(fileUri || ""),
      onClick2 = useRefreshFileContents(fileUri),
      textFileContents = React.useMemo(() => extractTextFileContents(fileContents), [fileContents]);
    h = useRevealInFileManager(fileUri, conversationId);
    var [ignoreWhitespaceDiff, setIgnoreWhitespaceDiff] = useIgnoreWhitespaceDiff(),
      N = useIsMobileLayout(),
      onClick3 = React.useCallback(() => {
        setIgnoreWhitespaceDiff(!ignoreWhitespaceDiff);
      }, [ignoreWhitespaceDiff, setIgnoreWhitespaceDiff]),
      [wordWrap, setWordWrap] = useFileViewerWordWrap(),
      wordWrapKeybindingLabel = useKeybindingLabel("toggleFileWordWrap"),
      disabledReason = React.useCallback(() => {
        setWordWrap((prev) => !prev);
      }, [setWordWrap]),
      workspacesBindings = React.useCallback(() => {
        if (fileContents) {
          var extractedText = extractTextFileContents(fileContents);
          if (extractedText && clipboardService) {
            clipboardService.writeClipboardText(extractedText);
          }
        }
      }, [fileContents, clipboardService]),
      onClick4 = React.useCallback(async () => {
        if (fileContents && fileContents.type === "exists" && fileUri) {
          var fileName = basename2(parseUri2(fileUri));
          if (fileContents.data.kind === "text")
            await downloadFeature.downloadText(fileContents.data.contents, fileName);
          else {
            var response = await fetch(fileContents.data.blobUrl);
            if (response.ok) {
              var blob = await response.blob();
              await downloadFeature.downloadBlob(blob, fileName);
            }
          }
        }
      }, [fileContents, fileUri, downloadFeature]),
      onClick5 = React.useCallback(() => {
        copyFilePathFeature?.copy?.(clipboardService, fileUri);
      }, [fileUri, clipboardService, copyFilePathFeature]),
      hasTrajectoryDiff = React.useMemo(
        () =>
          observableSelector && fileUri
            ? !!observableSelector[
                matchUriAuthority(
                  stripUriFragment(fileUri),
                  workspaceUri2 ? workspaceUri2 : undefined
                ).toString()
              ]
            : false,
        [observableSelector, fileUri, workspaceUri2]
      ),
      diff = useVcsFileDiff(
        enabled && workspaceUri2 ? workspaceUri2 : undefined,
        fileUri,
        conversationId
      ),
      showDiff = selector?.showDiff ?? false,
      isPdfPreview = !(
        !fileUri ||
        showDiff ||
        !mainActions ||
        getFileKindFromExtension(extname(parseUri2(fileUri))) !== "pdf"
      ),
      { content: content } = useReadFile(
        isPdfPreview && fileUri ? stripUriFragment(fileUri) : undefined,
        conversationId
      ),
      onClick6 = React.useCallback(async () => {
        if (fileUri && content) {
          var fileName = basename2(parseUri2(fileUri)) || "document.pdf";
          await downloadFeature.downloadBlob(
            new Blob([content.slice()], {
              type: "application/octet-stream",
            }),
            fileName
          );
        }
      }, [fileUri, content, downloadFeature]);
    mainActions = React.useMemo(
      () => (fileUri ? tokenizationState.resolveLanguageFromPath(parseUri2(fileUri).path) : ""),
      [fileUri, tokenizationState]
    );
    var fileExtension = React.useMemo(
        () => (fileUri ? extname(parseUri2(fileUri)).toLowerCase() : ""),
        [fileUri]
      ),
      customFileViewer = useCustomFileViewer(fileExtension),
      isMarkdownPreview =
        !!fileUri &&
        !showDiff &&
        !customFileViewer &&
        (mainActions === "md" || mainActions === "markdown") &&
        (selector?.previewMode ?? "preview") === "preview",
      onClick7 = React.useCallback(async () => {
        if (fileUri) {
          var source = queryPrintRootElement(fileUri);
          if (source) {
            await printElementToPdf({
              source: source,
              title: basename2(parseUri2(fileUri)).replace(/\.md$/i, ""),
            });
          }
        }
      }, [fileUri]),
      cascadeId = selector?.cascadeId ?? conversationId,
      onClick8 = React.useCallback(() => {
        if (showDiff) {
          openAuxTab({
            type: "fileView",
            fileView: {
              fileUri: fileUri,
              cascadeId: cascadeId,
              showDiff: false,
            },
          });
        } else {
          if (!hasTrajectoryDiff && diff) {
            openAuxTab({
              type: "fileView",
              fileView: {
                fileUri: fileUri,
                cascadeId: cascadeId,
                showDiff: true,
                diff: diff,
                diffGroupKey: "workingDirectory",
                diffSource: {
                  kind: "uncommitted",
                },
              },
            });
          } else {
            openAuxTab({
              type: "fileView",
              fileView: {
                fileUri: fileUri,
                cascadeId: cascadeId,
                showDiff: true,
                diffSource: {
                  kind: "agentEdits",
                },
              },
            });
          }
        }
      }, [openAuxTab, showDiff, hasTrajectoryDiff, diff, fileUri, cascadeId]),
      onClick9 = React.useCallback(() => {
        if (showDiff && selector) {
          openAuxTab({
            type: "fileView",
            fileView: {
              ...selector,
              renderSideBySide: !selector.renderSideBySide,
            },
          });
        }
      }, [showDiff, selector, openAuxTab]),
      ia = React.useCallback(() => {
        if (showDiff && selector) {
          logEvent(
            selector.fullContext
              ? analyticsEvents.DIFF_SINGLE_FILE_COLLAPSE
              : analyticsEvents.DIFF_SINGLE_FILE_EXPAND
          );
          openAuxTab({
            type: "fileView",
            fileView: {
              ...selector,
              fullContext: !selector.fullContext,
            },
          });
        }
      }, [showDiff, selector, openAuxTab, logEvent]),
      openInNotebookView = React.useCallback(() => {
        if (fileUri) {
          openAuxTab({
            type: "customView",
            customView: {
              customPaneKey: "notebook",
              serializedInputs: JSON.stringify({
                fileUri: fileUri,
              }),
            },
          });
        }
      }, [openAuxTab, fileUri]);
    mainActions = [];
    overflowActions = [];
    if (agentWindowConfig.product.isGoogleInternal && showDiff && !N) {
      overflowActions.push({
        iconName: selector?.renderSideBySide ? "splitscreen" : "view_column_2",
        tooltip: selector?.renderSideBySide ? "View Stacked Diff" : "View Split Diff",
        onClick: onClick9,
        ariaLabel: selector?.renderSideBySide ? "View Stacked Diff" : "View Split Diff",
      });
    }
    if (showDiff) {
      overflowActions.push({
        iconName: selector?.fullContext ? "unfold_less" : "unfold_more",
        tooltip: selector?.fullContext ? "Collapse Diffs" : "Expand Diffs",
        onClick: ia,
        ariaLabel: selector?.fullContext ? "Collapse Diffs" : "Expand Diffs",
      });
      overflowActions.push({
        iconName: "space_bar",
        tooltip: ignoreWhitespaceDiff ? "Show Whitespace Changes" : "Hide Whitespace Changes",
        onClick: onClick3,
        ariaLabel: ignoreWhitespaceDiff ? "Show Whitespace Changes" : "Hide Whitespace Changes",
      });
    }
    if (showDiff || hasTrajectoryDiff || diff) {
      mainActions.push({
        iconName: "difference",
        tooltip: showDiff ? "Viewing Diff" : "View Diff",
        onClick: onClick8,
        state: showDiff ? "selected" : undefined,
        ariaLabel: showDiff ? "View File" : "View Diff",
      });
    }
    N = React.useMemo(
      () => (fileUri ? getFileKindFromExtension(fileExtension) : undefined),
      [fileUri, fileExtension]
    );
    onClick3 = (selector?.previewMode ?? "preview") !== "raw";
    onClick8 = fileContents?.type === "exists" && fileContents.data.kind === "binary";
    u = N === "notebook" && u && onClick3;
    onClick9 = enabled && (N === "html" || fileExtension === ".htm") && onClick3;
    var tableDelimiterForExtension = getTableDelimiterForExtension(fileExtension);
    ia = tableDelimiterForExtension !== null;
    var hasTablePreviewError = React.useMemo(
      () =>
        enabled &&
        !showDiff &&
        tableDelimiterForExtension !== null &&
        textFileContents !== null &&
        getTablePreviewError(textFileContents, tableDelimiterForExtension) !== null,
      [enabled, showDiff, tableDelimiterForExtension, textFileContents]
    );
    if (!(
      !enabled ||
      !fileUri ||
      showDiff ||
      isPdfPreview ||
      isMarkdownPreview ||
      u ||
      onClick9 ||
      (enabled && ia && onClick3 && !hasTablePreviewError) ||
      onClick8 ||
      customFileViewer ||
      (N !== "text" &&
        N !== "html" &&
        N !== "notebook" &&
        (!enabled || fileExtension !== ".svg" || onClick3))
    )) {
      wordWrapKeybindingLabel = wordWrapKeybindingLabel ? ` (${wordWrapKeybindingLabel})` : "";
      mainActions.push({
        iconName: "subdirectory_arrow_left",
        tooltip: wordWrap
          ? `Disable Word Wrap${wordWrapKeybindingLabel}`
          : `Enable Word Wrap${wordWrapKeybindingLabel}`,
        ariaLabel: `Toggle Word Wrap${wordWrapKeybindingLabel}`,
        state: wordWrap ? "selected" : "normal",
        dataTestId: "toggle-word-wrap",
        onClick: disabledReason,
      });
    }
    if (
      agentWindowConfig.product.isGoogleInternal &&
      fileUri?.endsWith(".ipynb") &&
      !customFileViewer
    ) {
      mainActions.push({
        iconName: "article",
        tooltip: "Open in Notebook View",
        onClick: openInNotebookView,
        ariaLabel: "Open in Notebook View",
      });
    }
    if (fileUri) {
      mainActions.push({
        iconName: "refresh",
        tooltip: "Refresh",
        onClick: onClick2,
        ariaLabel: "Refresh",
        dataTestId: "file-view-refresh",
      });
    }
    onClick2 = fileContents !== null && fileContents.type === "exists";
    disabledReason = getFileContentsError(fileContents);
    if (onClick2 && !isPdfPreview) {
      overflowActions.push({
        iconName: "file_copy",
        tooltip: "Copy Content",
        onClick: workspacesBindings,
      });
    }
    if (!((!onClick2 && disabledReason === undefined) || isPdfPreview || !fileUri)) {
      overflowActions.push({
        iconName: "download",
        tooltip: "Download File",
        onClick: onClick4,
        state: disabledReason !== undefined ? "disabled" : undefined,
        disabledReason: disabledReason,
      });
    }
    if (fileUri) {
      overflowActions.push({
        iconName: "content_copy",
        tooltip: "Copy Path",
        onClick: onClick5,
      });
    }
    if (isPdfPreview) {
      overflowActions.push({
        iconName: "download",
        tooltip: "Download",
        ariaLabel: "Download",
        onClick: onClick6,
        state: disabledReason !== undefined ? "disabled" : undefined,
        disabledReason: disabledReason,
      });
    }
    if (isMarkdownPreview && p) {
      overflowActions.push({
        iconName: "drive_pdf",
        tooltip: "Export as PDF",
        onClick: onClick7,
      });
    }
    overflowActions.push({
      iconName: "search",
      tooltip: "Search",
      ariaLabel: "Search",
      state: selector2 ? "selected" : "normal",
      onClick: onClick,
    });
    p = useBuildBindings();
    var getCodeSearchUrl = p?.codeSearch?.getCodeSearchUrl;
    workspacesBindings = p?.workspaces;
    var workspaceUri = workspaceUri2 ? workspaceUri2 : undefined,
      codeSearchUrl =
        agentWindowConfig.product.isGoogleInternal && fileUri
          ? getCodeSearchUrl?.({
              fileUri: fileUri,
              workspaceUri: workspaceUri,
            })
          : undefined;
    if (codeSearchUrl) {
      overflowActions.push({
        iconName: "open_in_new",
        tooltip: "Open in Code Search",
        onClick: () => {
          openSafeUrlInNewTab(codeSearchUrl);
        },
      });
    }
    if (
      enabled &&
      agentWindowConfig.product.isGoogleInternal &&
      fileUri &&
      getCodeSearchUrl?.({
        fileUri: fileUri,
        workspaceUri: workspaceUri,
        blame: true,
      }) &&
      fileUri
    ) {
      overflowActions.push({
        iconName: "history",
        tooltip: "Open Blame in Code Search",
        ariaLabel: "Open Blame in Code Search",
        dataTestId: "open-blame-in-code-search",
        onClick: () => {
          var line = getFileViewerActiveLine(fileUri, tabId);
          if (
            (line = getCodeSearchUrl?.({
              fileUri: line !== undefined ? stripUriFragment(fileUri) : fileUri,
              workspaceUri: workspaceUri,
              line: line,
              blame: true,
            }))
          ) {
            if (windowNavigationFeature) {
              windowNavigationFeature.openExternalUrl(line);
            } else {
              openSafeUrlInNewTab(line);
            }
          }
        },
      });
    }
    p = !!workspacesBindings?.isGoogle3WorkspaceUri(workspaceUri2);
    onClick = !(!workspaceUri || !workspacesBindings?.isCogWorkspacePath?.(workspaceUri));
    workspacesBindings = !(
      !workspaceUri2 ||
      !isEligibleWorkspaceUri(workspaceUri2, {
        workspacesBindings: workspacesBindings,
      })
    );
    onClick4 = workspaceUri ? parseUri2(workspaceUri).path.replace(/\/+$/, "") : "";
    onClick4 = !!(
      fileUri &&
      onClick4 &&
      parseUri2(stripUriFragment(fileUri)).path.startsWith(`${onClick4}/`)
    );
    p = !!(
      fileUri &&
      workspaceUri2 &&
      workspaceUri &&
      (ciderDeepLinkConfig?.canOpenFile !== undefined
        ? ciderDeepLinkConfig.canOpenFile({
            workspaceUri: workspaceUri2,
            fileUri: fileUri,
          })
        : onClick4 || (p && !onClick && codeSearchUrl))
    );
    if (
      enabled &&
      agentWindowConfig.product.isGoogleInternal &&
      fileUri &&
      workspaceUri2 &&
      ciderDeepLinkConfig?.openFile !== undefined &&
      workspacesBindings &&
      p
    ) {
      let openFileInCider = ciderDeepLinkConfig.openFile.bind(ciderDeepLinkConfig);
      overflowActions.push({
        iconName: "open_in_new",
        tooltip: ciderDeepLinkConfig.label,
        ariaLabel: ciderDeepLinkConfig.label,
        dataTestId: "open-file-in-cider",
        onClick: () => {
          var lineNumber =
            getFileViewerActiveLine(fileUri, tabId) ?? parseLineRangeFragment(fileUri)?.startLine;
          openFileInCider({
            workspaceUri: workspaceUri2,
            fileUri: stripUriFragment(fileUri),
            lineNumber: lineNumber,
            conversationId: conversationId,
          });
        },
      });
    }
    if (h) {
      overflowActions.push({
        iconName: OSFileExplorer,
        tooltip: h.label,
        onClick: h.reveal,
      });
    }
    return {
      mainActions: mainActions,
      overflowActions: overflowActions,
    };
  };
  useDirectoryViewHeaderActions = (panelScope, tabId) => {
    var agentWindowConfig = useAgentWindowConfig(),
      currentWorkspaceUri = useCurrentWorkspaceUri(
        panelScope.kind === "cascadeId" ? panelScope.cascadeId : undefined
      ),
      clipboardService = useAgentManagerServicesContext().editor?.clipboardService,
      copyFilePathFeature = useFeatureManager().get("copyFilePath"),
      directoryUri = useSelector(
        (state) =>
          selectSidePanelTabContent2(state, panelScope, "directoryView", tabId)?.directoryView
      )?.directoryUri,
      conversationId = useConversationId(),
      fileSystemProvider = useFileSystemProvider(
        directoryUri ? parseUri2(directoryUri).authority : ""
      ),
      onClick = React.useCallback(() => {
        copyFilePathFeature?.copy?.(clipboardService, directoryUri);
      }, [directoryUri, clipboardService, copyFilePathFeature]),
      onClick2 = React.useCallback(() => {
        if (directoryUri) {
          fileSystemProvider?.notifyFileChange?.(directoryUri, conversationId);
        }
      }, [directoryUri, fileSystemProvider, conversationId]),
      mainActions = [],
      overflowActions = [];
    if (directoryUri) {
      mainActions.push({
        iconName: "refresh",
        tooltip: "Refresh",
        onClick: onClick2,
        ariaLabel: "Refresh",
        dataTestId: "directory-view-refresh",
      });
      overflowActions.push({
        iconName: "content_copy",
        tooltip: "Copy Path",
        onClick: onClick,
      });
    }
    onClick = useBuildBindings()?.codeSearch?.getCodeSearchUrl;
    var codeSearchUrl =
      agentWindowConfig.product.isGoogleInternal && directoryUri
        ? onClick?.({
            fileUri: directoryUri,
            workspaceUri: currentWorkspaceUri ? currentWorkspaceUri : undefined,
          })
        : undefined;
    if (codeSearchUrl) {
      overflowActions.push({
        iconName: "open_in_new",
        tooltip: "Open in Code Search",
        onClick: () => {
          openSafeUrlInNewTab(codeSearchUrl);
        },
      });
    }
    return {
      mainActions: mainActions,
      overflowActions: overflowActions,
    };
  };
  FilePreviewModeToggle = ({ panelScope: panelScope, tabId: tabId }) => {
    var selector = useSelector((state) => selectFileViewState(state, panelScope, tabId)),
      openAuxTab = useOpenAuxTab(),
      tokenizationState = useTokenizationState(),
      fileUri = selector?.fileUri,
      h = React.useMemo(
        () => (fileUri ? tokenizationState.resolveLanguageFromPath(parseUri2(fileUri).path) : ""),
        [fileUri, tokenizationState]
      ),
      k = h === "md" || h === "markdown",
      enabled = useFeatureManager().get("notebookRendering")?.enabled ?? false,
      id = useFeatureManager().get("enhancedFileViewer")?.enabled ?? false,
      fileExtension = React.useMemo(
        () => (fileUri ? extname(parseUri2(fileUri)).toLowerCase() : ""),
        [fileUri]
      ),
      customFileViewer = useCustomFileViewer(!selector || selector.showDiff ? "" : fileExtension),
      isNotebookFile = React.useMemo(
        () => (fileUri && enabled ? getFileKindFromExtension(fileExtension) === "notebook" : false),
        [fileUri, enabled, fileExtension]
      ),
      tableDelimiter = id ? getTableDelimiterForExtension(fileExtension) : null;
    h = tableDelimiter !== null;
    var shouldValidatePreview =
        (k =
          !(!selector || selector.showDiff) &&
          customFileViewer === undefined &&
          (k ||
            isNotebookFile ||
            h ||
            (id &&
              (fileExtension === ".html" ||
                fileExtension === ".htm" ||
                fileExtension === ".svg")))) &&
        (isNotebookFile || h),
      fileContents = useFileContents(shouldValidatePreview ? fileUri : undefined),
      textFileContents = React.useMemo(
        () => (shouldValidatePreview ? extractTextFileContents(fileContents) : null),
        [shouldValidatePreview, fileContents]
      );
    h = React.useMemo(
      () => (isNotebookFile && textFileContents ? parseNotebookJson(textFileContents).error : null),
      [isNotebookFile, textFileContents]
    );
    id = React.useMemo(
      () =>
        tableDelimiter !== null && textFileContents
          ? getTablePreviewError(textFileContents, tableDelimiter)
          : null,
      [tableDelimiter, textFileContents]
    );
    if (!selector || !k) return null;
    h = h ?? id;
    var isPreviewDisabled = h != null;
    k = isPreviewDisabled ? "raw" : (selector.previewMode ?? "preview");
    id = `preview-toggle-disabled-${tabId}`;
    return (
      <div
        className="flex gap-1 bg-background p-0.5 rounded-md border border-border mr-1.5"
        style={{
          WebkitAppRegion: "no-drag",
        }}
        data-tooltip-id={isPreviewDisabled ? id : undefined}
      >
        <div
          role="button"
          aria-disabled={isPreviewDisabled || undefined}
          className={joinClassNames(
            "flex items-center gap-1 px-2 py-0.5 rounded-sm transition-all text-sm select-none",
            isPreviewDisabled
              ? "text-muted-foreground opacity-50 cursor-not-allowed"
              : k === "preview"
                ? "bg-secondary text-secondary-foreground font-medium cursor-pointer"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50 cursor-pointer"
          )}
          onClick={() => {
            if (!isPreviewDisabled) {
              openAuxTab(
                {
                  type: "fileView",
                  fileView: {
                    ...selector,
                    previewMode: "preview",
                  },
                },
                tabId
              );
            }
          }}
        >
          Preview
        </div>
        <div
          role="button"
          className={joinClassNames(
            "flex items-center gap-1 px-2 py-0.5 rounded-sm cursor-pointer transition-all text-sm select-none",
            k === "raw"
              ? "bg-secondary text-secondary-foreground font-medium"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
          )}
          onClick={() => {
            openAuxTab(
              {
                type: "fileView",
                fileView: {
                  ...selector,
                  previewMode: "raw",
                },
              },
              tabId
            );
          }}
        >
          Raw
        </div>
        {h != null && (
          <CompactTooltipBaseUi
            id={id}
            place="bottom"
          >{`Preview unavailable \u2014 ${h}`}</CompactTooltipBaseUi>
        )}
      </div>
    );
  };
  FileDiffAccordionHeader = ({
    title: title,
    isOpen: isOpen,
    isLoading: isLoading,
    onToggle: onToggle,
  }) => (
    <div className="bg-background sticky top-0 z-20 w-full">
      <div
        onClick={(event) => onToggle(event.altKey)}
        className="flex cursor-pointer select-none items-center justify-between p-0.5 pr-1.5 hover:bg-muted transition-colors bg-background border-b"
      >
        <div className="overflow-hidden w-full">{title}</div>
        <button
          type="button"
          data-testid="file-diff-accordion-toggle"
          aria-label="Toggle file diff"
          aria-expanded={isOpen}
          className="flex items-center justify-center shrink-0 p-1.5 text-secondary-foreground hover:text-foreground"
        >
          {isLoading ? (
            <LoadingSpinner className="w-4 h-4" />
          ) : (
            <SymbolIcon
              name="chevron_right"
              className={joinClassNames(
                "w-4 h-4 origin-center transition-all duration-100 ease-in-out",
                isOpen ? "rotate-90" : ""
              )}
            />
          )}
        </button>
      </div>
    </div>
  );
  DEFAULT_DIFF_EXPANSION = {
    top: 3,
    bottom: 3,
  };
  EMPTY_DIFF_COMMENTS = [];
  VirtualizedDiffViewer = ({
    diffGroups: diffGroups,
    diffInfoMap: diffInfoMap,
    accordionStates: accordionStates,
    onToggle: onToggle,
    cascadeId: cascadeId,
    titleProps: titleProps,
    tokenizationService: tokenizationService,
    renderSideBySide: renderSideBySide,
    ignoreWhitespace: ignoreWhitespace,
    scrollContainer: scrollContainer,
    fileToScrollTo: fileToScrollTo,
    triggerScroll: triggerScroll,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
  }) => {
    var normalizedDiffGroups = React.useMemo(
        () =>
          diffGroups ??
          (diffInfoMap
            ? [
                {
                  key: "unspecified",
                  diffInfoMap: diffInfoMap,
                },
              ]
            : []),
        [diffGroups, diffInfoMap]
      ),
      selector = useSelector(selectCommentsDiffs),
      dispatch = useDispatch(),
      ref = React.useRef(null),
      { selection: selection, clearSelection: clearSelection } = useTextSelection(ref),
      find = React.useContext(FindContext) ?? undefined;
    useClaimCustomFind(!!find);
    var isFindBarVisible = !!find?.isFindBarVisible,
      [fileExpansionStates, setFileExpansionStates] = React.useState({}),
      [visibleDiffBoxKeys, setVisibleDiffBoxKeys] = React.useState(new Set()),
      ref2 = React.useRef(null),
      handleExpandAll = React.useCallback((fileUri, groupKey, blockIndex, db) => {
        var diffBoxKey = makeDiffBoxKey(groupKey, fileUri);
        setFileExpansionStates((prev) => ({
          ...prev,
          [diffBoxKey]: {
            ...(prev[diffBoxKey] ?? {}),
            [blockIndex]: {
              top: db,
              bottom: 0,
            },
          },
        }));
      }, []),
      handleExpandLines = React.useCallback((fileUri, groupKey, blockIndex, db) => {
        var diffBoxKey = makeDiffBoxKey(groupKey, fileUri);
        setFileExpansionStates((prev) => {
          var diffBoxState = prev[diffBoxKey] ?? {},
            blockState = diffBoxState[blockIndex] ?? {
              top: 3,
              bottom: 3,
            };
          return {
            ...prev,
            [diffBoxKey]: {
              ...diffBoxState,
              [blockIndex]: {
                ...blockState,
                [db]: (db === "top" ? blockState.top : blockState.bottom) + 10,
              },
            },
          };
        });
      }, []),
      diffEntries = React.useMemo(() => {
        var entries = [];
        for (let group of normalizedDiffGroups)
          for (let [fileUri, db] of Object.entries(group.diffInfoMap))
            entries.push({
              fileUri: fileUri,
              diffInfo: db,
              groupKey: String(group.key),
            });
        return entries;
      }, [normalizedDiffGroups]),
      { restoredDiffBoxes: restoredDiffBoxes, restoredSelection: restoredSelection } =
        useRestoredDiffDrafts(diffEntries),
      [commentSelection, setCommentSelection] = React.useState(() => restoredSelection),
      [activeCommentBoxes, setActiveCommentBoxes] = React.useState(() => restoredDiffBoxes ?? {});
    useOnCommentScopeChange(() => {
      setCommentSelection(restoredSelection);
      setActiveCommentBoxes(restoredDiffBoxes ?? {});
    });
    var errorDiffGroups = React.useMemo(
        () => normalizedDiffGroups.filter((item) => item.error),
        [normalizedDiffGroups]
      ),
      W = React.useMemo(
        () =>
          diffEntries.map((item) => ({
            key: makeDiffBoxKey(item.groupKey, item.fileUri),
            spec: item.diffInfo.contentSpec,
            originalContents: item.diffInfo.originalContents,
            modifiedContents: item.diffInfo.modifiedContents,
          })),
        [diffEntries]
      ),
      targetedDiffBoxKeys = React.useMemo(() => {
        if (!isFindBarVisible) return visibleDiffBoxKeys;
        var set = new Set(visibleDiffBoxKeys);
        for (let entry of diffEntries) set.add(makeDiffBoxKey(entry.groupKey, entry.fileUri));
        return set;
      }, [isFindBarVisible, visibleDiffBoxKeys, diffEntries]),
      resolvedDiffContents = useResolvedDiffContents(W, targetedDiffBoxKeys);
    W = React.useMemo(() => {
      var diffInputs = [];
      for (let entry of diffEntries) {
        let key = makeDiffBoxKey(entry.groupKey, entry.fileUri);
        if (!((accordionStates[key] ?? false) || isFindBarVisible)) continue;
        if (isImageFileUri(entry.fileUri)) continue;
        let db = resolvedDiffContents.get(key);
        diffInputs.push({
          key: key,
          originalContents: db?.originalContents,
          modifiedContents: db?.modifiedContents,
          language: entry.diffInfo.language,
          targeted: targetedDiffBoxKeys.has(key),
        });
      }
      return diffInputs;
    }, [diffEntries, accordionStates, isFindBarVisible, targetedDiffBoxKeys, resolvedDiffContents]);
    var diffComputationsMap = useDiffComputations(
        W,
        renderSideBySide ?? false,
        tokenizationService,
        ignoreWhitespace ?? false
      ),
      { maxOriginalLines: maxOriginalLines, maxModifiedLines: maxModifiedLines } =
        React.useMemo(() => {
          var maxOriginalLines = 1,
            maxModifiedLines = 1;
          for (let computation of diffComputationsMap.values()) {
            maxOriginalLines = Math.max(maxOriginalLines, computation.originalTokens.length);
            maxModifiedLines = Math.max(maxModifiedLines, computation.modifiedTokens.length);
          }
          return {
            maxOriginalLines: maxOriginalLines,
            maxModifiedLines: maxModifiedLines,
          };
        }, [diffComputationsMap]),
      scrollThrottler = React.useMemo(() => new ThrottledRunner(100), []);
    React.useEffect(
      () => () => {
        scrollThrottler.cancel();
      },
      [scrollThrottler]
    );
    var commentsByDiffBox = React.useMemo(() => {
        var commentsMap = {};
        if (!cascadeId) return commentsMap;
        for (let entry of diffEntries) {
          let commentFileUri = entry.groupKey
            ? `${entry.fileUri}?key=${entry.groupKey}`
            : entry.fileUri;
          commentsMap[makeDiffBoxKey(entry.groupKey, entry.fileUri)] =
            selector[cascadeId]?.[commentFileUri]?.comments ?? EMPTY_DIFF_COMMENTS;
        }
        return commentsMap;
      }, [selector, cascadeId, diffEntries]),
      current = React.useMemo(() => {
        if (activeCommentTarget?.id)
          for (let [diffBoxKey, comments] of Object.entries(commentsByDiffBox)) {
            let targetDiffBoxKey = diffBoxKey;
            if (comments.some((db) => db.id === activeCommentTarget.id)) return targetDiffBoxKey;
          }
      }, [activeCommentTarget, commentsByDiffBox]),
      undefinedRef = React.useRef(undefined);
    React.useEffect(() => {
      if (
        current !== undefinedRef.current &&
        (undefinedRef.current = current) &&
        !accordionStates[current]
      ) {
        onToggle(current);
      }
    }, [current, accordionStates, onToggle]);
    var openCommentBox = React.useCallback((fileUri, groupKey, lineNumber, db) => {
        setActiveCommentBoxes({
          [makeDiffBoxKey(groupKey, fileUri)]: [
            {
              lineNumber: lineNumber,
              side: db,
            },
          ],
        });
      }, []),
      diffStartCommentCallbacks = useDiffStartCommentCallbacks(diffEntries, openCommentBox),
      getDiffLineTargetFromNode = React.useCallback((node) => {
        for (
          var fileUri, groupKey, db, side = "modified", rootElement = ref.current;
          node && node !== rootElement;
        ) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            let element = node;
            if (!fileUri && element.hasAttribute("data-file-uri")) {
              fileUri = element.getAttribute("data-file-uri") ?? undefined;
            }
            if (!groupKey && element.hasAttribute("data-group-key")) {
              groupKey = element.getAttribute("data-group-key") ?? undefined;
            }
            if (db === undefined && element.hasAttribute("data-line-start")) {
              db = parseInt(element.getAttribute("data-line-start") ?? "1", 10);
            }
            if (element.hasAttribute("data-side")) {
              side = element.getAttribute("data-side") ?? "modified";
            }
          }
          node = node.parentNode;
        }
        return {
          fileUri: fileUri,
          groupKey: groupKey,
          lineNumber: db,
          side: side,
        };
      }, []);
    tokenizationService = React.useCallback(
      (nextSelection) => {
        var Ia = window.getSelection();
        if (Ia && Ia.rangeCount !== 0) {
          Ia = getDiffLineTargetFromNode(Ia.getRangeAt(0).endContainer);
          if (Ia.fileUri && Ia.lineNumber) {
            openCommentBox(Ia.fileUri, Ia.groupKey ?? "", Ia.lineNumber, Ia.side);
            setCommentSelection(nextSelection);
          }
        }
      },
      [openCommentBox, getDiffLineTargetFromNode]
    );
    var closeCommentBox = React.useCallback((fileUri, groupKey, lineNumber) => {
        var db = makeDiffBoxKey(groupKey, fileUri);
        setActiveCommentBoxes((prev) => ({
          ...prev,
          [db]: (prev[db] ?? []).filter((item) => item.lineNumber !== lineNumber),
        }));
        setCommentSelection(null);
      }, []),
      handleSubmitComment = React.useCallback(
        (baseFileUri, groupKey, lineNumber, db, comment) => {
          if (cascadeId) {
            var fileUri = groupKey ? `${baseFileUri}?key=${groupKey}` : baseFileUri,
              startLine = commentSelection ? commentSelection.context.startLine : lineNumber,
              endLine = commentSelection ? commentSelection.context.endLine : lineNumber,
              textSelection = "";
            if (commentSelection) {
              textSelection = commentSelection.context.textSelection;
            } else {
              textSelection = diffComputationsMap.get(makeDiffBoxKey(groupKey, baseFileUri));
              textSelection = (textSelection = (
                db === "original" ? textSelection?.originalTokens : textSelection?.modifiedTokens
              )?.find((item) => item.lineNumber === lineNumber))
                ? textSelection.tokens.map((token) => token.text).join("")
                : "";
            }
            var originalSelection =
              db === "original"
                ? create(codeiumCommonPb.TextSelectionSchema, {
                    startLine: startLine - 1,
                    endLine: endLine,
                    content: textSelection,
                  })
                : undefined;
            db =
              db === "modified"
                ? create(codeiumCommonPb.TextSelectionSchema, {
                    startLine: startLine - 1,
                    endLine: endLine,
                    content: textSelection,
                  })
                : undefined;
            dispatch(
              updateDiffComments({
                type: "deltaComments",
                cascadeId: cascadeId,
                fileUri: fileUri,
                toAdd: [
                  {
                    id: generateUuid(),
                    comment: comment,
                    diffSelectionInfo: {
                      originalSelection: originalSelection,
                      modifiedSelection: db,
                    },
                    initialPositioning: {
                      startLine: startLine,
                      endLine: endLine,
                      beforeText: commentSelection ? commentSelection.context.beforeText : "",
                      afterText: commentSelection ? commentSelection.context.afterText : "",
                      textSelection: textSelection,
                    },
                  },
                ],
              })
            );
            closeCommentBox(baseFileUri, groupKey, lineNumber);
          }
        },
        [cascadeId, dispatch, closeCommentBox, diffComputationsMap, commentSelection]
      ),
      handleEditComment = React.useCallback(
        (fileUri, Ia, commentId, db) => {
          if (cascadeId) {
            fileUri = Ia ? `${fileUri}?key=${Ia}` : fileUri;
            if (
              (Ia = (selector[cascadeId]?.[fileUri]?.comments ?? []).find(
                (item) => item.id === commentId
              ))
            ) {
              dispatch(
                updateDiffComments({
                  type: "deltaComments",
                  cascadeId: cascadeId,
                  fileUri: fileUri,
                  toAdd: [
                    {
                      ...Ia,
                      comment: db,
                    },
                  ],
                })
              );
            }
          }
        },
        [cascadeId, dispatch, selector]
      ),
      handleRemoveComment = React.useCallback(
        (fileUri, groupKey, commentId) => {
          if (cascadeId) {
            dispatch(
              updateDiffComments({
                type: "deltaComments",
                cascadeId: cascadeId,
                fileUri: groupKey ? `${fileUri}?key=${groupKey}` : fileUri,
                toRemoveIds: [commentId],
              })
            );
          }
        },
        [cascadeId, dispatch]
      ),
      flatNodes = useFlattenedDiffNodes(
        normalizedDiffGroups,
        accordionStates,
        diffComputationsMap,
        resolvedDiffContents,
        commentsByDiffBox,
        activeCommentBoxes,
        fileExpansionStates,
        commentSelection,
        renderSideBySide
      ),
      fileHeaderIndices = React.useMemo(() => {
        var indices = [];
        flatNodes.forEach((item, index) => {
          if (item.type === "file_header") {
            indices.push(index);
          }
        });
        return indices;
      }, [flatNodes]);
    ignoreWhitespace = React.useCallback(
      (range) => {
        for (var Ia = 0, high = fileHeaderIndices.length - 1, db = 0; Ia <= high;) {
          let mid = (Ia + high) >>> 1;
          if (fileHeaderIndices[mid] <= range.startIndex) {
            db = fileHeaderIndices[mid];
            Ia = mid + 1;
          } else {
            high = mid - 1;
          }
        }
        Ia = rangeExtractor(range);
        return Ia.length === 0
          ? range.count > 0 && fileHeaderIndices.length > 0
            ? [db]
            : []
          : db < Ia[0]
            ? [db, ...Ia]
            : Ia;
      },
      [fileHeaderIndices]
    );
    var isLastRowInFile = React.useCallback(
        (index) =>
          index === flatNodes.length - 1 ? true : flatNodes[index + 1].type === "file_header",
        [flatNodes]
      ),
      {
        estimatedDiffRowHeight: estimatedDiffRowHeight,
        estimatedLastDiffRowHeight: estimatedLastDiffRowHeight,
      } = React.useMemo(() => {
        var Pa = scrollContainer?.ownerDocument;
        Pa = Pa?.defaultView
          ? Number.parseFloat(Pa.defaultView.getComputedStyle(Pa.documentElement).fontSize)
          : NaN;
        Pa = Number.isFinite(Pa) && Pa > 0 ? Pa : 16;
        return {
          estimatedDiffRowHeight: Math.round(Pa * 1.2),
          estimatedLastDiffRowHeight: Math.round(Pa * 1.45 + 1),
        };
      }, [scrollContainer]),
      rowVirtualizer = useVirtualizer({
        count: flatNodes.length,
        getScrollElement: () => scrollContainer ?? null,
        getItemKey: (index) => flatNodes[index].key,
        rangeExtractor: ignoreWhitespace,
        estimateSize: (index) => {
          var node = flatNodes[index];
          return node.type === "file_header"
            ? 33
            : node.type === "expansion_banner"
              ? 28
              : node.type === "non_text_diff"
                ? node.originalImageSrc || node.modifiedImageSrc
                  ? 260
                  : 40
                : node.type === "comment_box"
                  ? 140
                  : node.type === "comment_thread"
                    ? 80 + node.comments.length * 80
                    : isLastRowInFile(index)
                      ? estimatedLastDiffRowHeight
                      : estimatedDiffRowHeight;
        },
        overscan: 20,
        useFlushSync: false,
      }),
      diffFindHighlights2 = useDiffFindHighlights2({
        find: find,
        flatNodes: flatNodes,
        diffComputationsMap: diffComputationsMap,
        fileExpansionStates: fileExpansionStates,
        accordionStates: accordionStates,
        renderSideBySide: renderSideBySide,
        rowVirtualizer: rowVirtualizer,
        handleExpandAll: handleExpandAll,
        onToggle: onToggle,
      }),
      ref3 = React.useRef(0),
      ref4 = React.useRef(0),
      ref5 = React.useRef(null),
      updateVisibleDiffBoxKeys = React.useCallback(() => {
        var set = new Set();
        rowVirtualizer.getVirtualItems().forEach((item) => {
          if ((item = flatNodes[item.index])) {
            set.add(makeDiffBoxKey(item.groupKey, item.fileUri));
          }
        });
        var nextVisibleKeys = expandVisibleDiffWindow(set, diffEntries);
        if (nextVisibleKeys.size === 0 && diffEntries.length > 0) {
          nextVisibleKeys = new Set(
            diffEntries.slice(0, 10).map((item) => makeDiffBoxKey(item.groupKey, item.fileUri))
          );
        }
        setVisibleDiffBoxKeys((prev) =>
          prev.size === nextVisibleKeys.size &&
          Array.from(prev).every((db) => nextVisibleKeys.has(db))
            ? prev
            : nextVisibleKeys
        );
      }, [rowVirtualizer, flatNodes, diffEntries]);
    find = rowVirtualizer.getVirtualItems();
    React.useEffect(() => {
      updateVisibleDiffBoxKeys("layout_or_visible_items_change");
    }, [find.length, updateVisibleDiffBoxKeys]);
    React.useEffect(() => {
      if (scrollContainer) {
        var handleScroll = () => {
          scrollThrottler.queue(() => {
            var current = Date.now(),
              scrollTop = scrollContainer.scrollTop,
              db = Math.abs(scrollTop - ref3.current) / (current - ref4.current || 1);
            ref3.current = scrollTop;
            ref4.current = current;
            if (ref5.current) {
              clearTimeout(ref5.current);
              ref5.current = null;
            }
            if (db < 1.5) {
              updateVisibleDiffBoxKeys("scroll_low_velocity");
            } else {
              ref5.current = setTimeout(() => {
                updateVisibleDiffBoxKeys("stillness_timeout");
              }, 150);
            }
          });
        };
        scrollContainer.addEventListener("scroll", handleScroll, {
          passive: true,
        });
        return () => {
          scrollContainer.removeEventListener("scroll", handleScroll);
          if (ref5.current) {
            clearTimeout(ref5.current);
          }
        };
      }
    }, [scrollContainer, scrollThrottler, updateVisibleDiffBoxKeys]);
    var nodeIndexByKey = React.useMemo(() => {
        var map = new Map();
        flatNodes.forEach((item, index) => {
          map.set(item.key, index);
        });
        return map;
      }, [flatNodes]),
      diffBoxBoundsByKey = React.useMemo(() => {
        var map = new Map();
        flatNodes.forEach((item, headerIndex) => {
          var db = makeDiffBoxKey(item.groupKey, item.fileUri),
            bounds = map.get(db);
          if (bounds) {
            if (item.type === "file_header") {
              bounds.headerIndex = headerIndex;
            }
            bounds.lastIndex = headerIndex;
          } else {
            map.set(db, {
              headerIndex: headerIndex,
              lastIndex: headerIndex,
            });
          }
        });
        return map;
      }, [flatNodes]);
    useDiffScrollToTarget({
      flatNodes: flatNodes,
      fileToScrollTo: fileToScrollTo,
      triggerScroll: triggerScroll,
      activeCommentTarget: activeCommentTarget,
      rowVirtualizer: rowVirtualizer,
    });
    var handleToggleFile = React.useCallback(
      (diffBoxKey, current, Va) => {
        var db = accordionStates[diffBoxKey] ?? false;
        if (scrollContainer && db) {
          db = nodeIndexByKey.get(current);
          db = db !== undefined ? rowVirtualizer.measurementsCache[db]?.start : undefined;
          if (db !== undefined && scrollContainer.scrollTop > db) {
            ref2.current = current;
          }
        }
        onToggle(diffBoxKey, Va);
      },
      [accordionStates, nodeIndexByKey, onToggle, rowVirtualizer, scrollContainer]
    );
    React.useLayoutEffect(() => {
      var Pa = ref2.current;
      if (Pa !== null) {
        ref2.current = null;
        Pa = nodeIndexByKey.get(Pa);
        if (Pa !== undefined) {
          rowVirtualizer.scrollToIndex(Pa, {
            align: "start",
          });
        }
      }
    }, [flatNodes, nodeIndexByKey, rowVirtualizer]);
    var lineNumberWidth = `${String(Math.max(maxOriginalLines, maxModifiedLines)).length}ch`;
    fileToScrollTo =
      normalizedDiffGroups.length > 0 &&
      normalizedDiffGroups.every((item) => item.loading) &&
      errorDiffGroups.length === 0;
    if (diffEntries.length === 0 && errorDiffGroups.length === 0)
      return fileToScrollTo ? (
        <div className="w-full h-full flex items-center justify-center">
          <LoadingSpinner size={40} />
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-secondary-foreground">
          No changes to review
        </div>
      );
    fileToScrollTo = rowVirtualizer.getVirtualItems();
    var map = new Map();
    fileToScrollTo.forEach((item) => {
      var node = flatNodes[item.index];
      if (node) {
        var key = makeDiffBoxKey(node.groupKey, node.fileUri),
          db = map.get(key);
        if (!db) {
          db = {
            key: key,
            fileUri: node.fileUri,
            groupKey: node.groupKey,
            items: [],
          };
          map.set(key, db);
        }
        db.items.push(item);
      }
    });
    fileToScrollTo = Array.from(map.values());
    return (
      <div ref={ref} className="w-full pb-2 relative">
        {errorDiffGroups.length > 0 && (
          <div className="flex flex-col gap-1.5 px-3 py-4 text-secondary-foreground select-text">
            <span className="font-medium text-foreground">Failed to load some diffs</span>
            <div className="flex flex-col gap-1">
              {errorDiffGroups.map((item) => (
                <span key={`group-error-${item.key}`} className="text-sm break-words">
                  {normalizedDiffGroups.length > 1 && item.title ? `${item.title}: ` : ""}
                  {item.error}
                </span>
              ))}
            </div>
          </div>
        )}
        <div
          className="w-full relative select-text"
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
          }}
        >
          {fileToScrollTo.map((item) => {
            var Ia = item.items[0],
              bounds = diffBoxBoundsByKey.get(item.key),
              db =
                rowVirtualizer.measurementsCache[bounds?.headerIndex ?? Ia.index]?.start ??
                Ia.start;
            Ia =
              bounds !== undefined ? rowVirtualizer.measurementsCache[bounds.lastIndex] : undefined;
            return (
              <div
                key={item.key}
                data-file-uri={item.fileUri}
                data-group-key={item.groupKey}
                style={{
                  position: "absolute",
                  top: `${db}px`,
                  left: 0,
                  width: "100%",
                  height: `${Ia !== undefined ? Ia.end - db : item.items[item.items.length - 1].end - db}px`,
                }}
              >
                {item.items.map((item) => {
                  var node = flatNodes[item.index];
                  if (!node) return null;
                  var isFileHeader = node.type === "file_header",
                    className = isLastRowInFile(item.index);
                  className = joinClassNames(
                    "w-full bg-background",
                    className ? "border-b pb-1" : "",
                    node.type === "diff_row" ? "font-mono text-sm" : ""
                  );
                  var offsetY = item.start - db,
                    diffBoxKey = makeDiffBoxKey(node.groupKey, node.fileUri);
                  return (
                    <div
                      key={item.key}
                      ref={rowVirtualizer.measureElement}
                      data-index={item.index}
                      style={
                        isFileHeader
                          ? {
                              position: "sticky",
                              top: 0,
                              zIndex: 20,
                              width: "100%",
                            }
                          : {
                              position: "absolute",
                              top: 0,
                              left: 0,
                              width: "100%",
                              transform: `translateY(${offsetY}px)`,
                              zIndex: 1,
                            }
                      }
                    >
                      {isFileHeader ? (
                        <FileHeaderItem
                          node={node}
                          resolvedContent={resolvedDiffContents.get(diffBoxKey)}
                          isOpen={accordionStates[diffBoxKey] ?? false}
                          isLoading={
                            (accordionStates[diffBoxKey] ?? false) &&
                            !diffComputationsMap.has(diffBoxKey) &&
                            !resolveNonTextDiffInfo(
                              node.fileUri,
                              resolvedDiffContents.get(diffBoxKey)
                            )
                          }
                          onToggle={(lb) => {
                            handleToggleFile(diffBoxKey, node.key, lb);
                          }}
                          titleProps={titleProps}
                        />
                      ) : (
                        <div className={className}>
                          {node.type === "diff_row" &&
                            (() => {
                              var row = node.row,
                                originalCommentHighlights =
                                  row.originalLineNumber !== undefined &&
                                  node.originalComments &&
                                  node.originalComments.length > 0
                                    ? computeDiffCommentHighlights(
                                        node.originalComments,
                                        row.type === "unified_row"
                                          ? row.isModifiedUnified
                                            ? row.tokenDiff
                                                .filter((item) => !item.added)
                                                .flatMap((item) => item.value)
                                            : row.tokens
                                          : row.type === "side_by_side_row"
                                            ? row.tokens
                                            : EMPTY_DIFF_COMMENTS,
                                        "original",
                                        row.originalLineNumber
                                      )
                                    : undefined,
                                modifiedCommentHighlights =
                                  row.modifiedLineNumber !== undefined &&
                                  node.modifiedComments &&
                                  node.modifiedComments.length > 0
                                    ? computeDiffCommentHighlights(
                                        node.modifiedComments,
                                        row.type === "unified_row"
                                          ? row.isModifiedUnified
                                            ? row.tokenDiff
                                                .filter((item) => !item.removed)
                                                .flatMap((item) => item.value)
                                            : row.tokens
                                          : row.type === "side_by_side_row"
                                            ? row.tokens
                                            : EMPTY_DIFF_COMMENTS,
                                        "modified",
                                        row.modifiedLineNumber
                                      )
                                    : undefined,
                                findHighlights = diffFindHighlights2.get(item.index);
                              return (
                                <DiffRowRenderer
                                  row={row}
                                  lineNumberWidth={lineNumberWidth}
                                  fileUri={node.fileUri}
                                  onStartComment={diffStartCommentCallbacks.get(diffBoxKey)}
                                  originalHighlights={mergeDiffHighlights(
                                    originalCommentHighlights,
                                    findHighlights?.original
                                  )}
                                  modifiedHighlights={mergeDiffHighlights(
                                    modifiedCommentHighlights,
                                    findHighlights?.modified
                                  )}
                                />
                              );
                            })()}
                          {node.type === "non_text_diff" &&
                            (node.originalImageSrc || node.modifiedImageSrc ? (
                              <ImageDiffView
                                originalSrc={node.originalImageSrc}
                                modifiedSrc={node.modifiedImageSrc}
                                fileName={getPathBasename(node.fileUri)}
                              />
                            ) : (
                              <div
                                data-testid="non-text-diff-message"
                                className="py-3 flex items-center justify-center select-none text-sm text-secondary-foreground"
                              >
                                {node.message}
                              </div>
                            ))}
                          {node.type === "expansion_banner" && (
                            <div className="relative py-0.5 flex items-center justify-center select-none bg-muted/20">
                              <div className="absolute inset-x-0 border-t-2" />
                              <div className="relative flex items-center gap-1 text-sm font-medium font-sans text-secondary-foreground">
                                <button
                                  onClick={() => {
                                    handleExpandAll(
                                      node.fileUri,
                                      node.groupKey,
                                      node.blockIndex,
                                      node.totalLines
                                    );
                                  }}
                                  className="group relative border rounded-md bg-muted hover:bg-secondary hover:text-foreground p-0 overflow-hidden transition-all px-2 py-0.5"
                                >
                                  +{node.count}
                                  {" more"} {node.count === 1 ? "line" : "lines"}
                                </button>
                                {node.count >= 10 && (
                                  <div className="flex flex-col gap-0.5">
                                    <button
                                      onClick={() => {
                                        handleExpandLines(
                                          node.fileUri,
                                          node.groupKey,
                                          node.blockIndex,
                                          "top"
                                        );
                                      }}
                                      className="group relative border rounded-t-md bg-muted hover:bg-secondary hover:text-foreground p-0 overflow-hidden transition-all px-1 py-0.5"
                                    >
                                      +10
                                    </button>
                                    <button
                                      onClick={() => {
                                        handleExpandLines(
                                          node.fileUri,
                                          node.groupKey,
                                          node.blockIndex,
                                          "bottom"
                                        );
                                      }}
                                      className="group relative border rounded-b-md bg-muted hover:bg-secondary hover:text-foreground p-0 overflow-hidden transition-all px-1 py-0.5"
                                    >
                                      +10
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                          {node.type === "comment_box" && (
                            <div
                              data-testid="comment-box-row"
                              data-file-uri={node.fileUri}
                              data-line-number={node.lineNumber}
                              data-side={node.side}
                              className="p-2 pl-0 bg-background flex w-full"
                            >
                              <InlineCommentSpacer
                                lineNumberWidth={getDiffCommentGutterWidth(
                                  lineNumberWidth,
                                  renderSideBySide ? node.side : undefined
                                )}
                                marginClass=""
                                {...(renderSideBySide
                                  ? {
                                      sideBySide: true,
                                      side: node.side,
                                    }
                                  : {
                                      sideBySide: false,
                                    })}
                              >
                                <CommentBox
                                  key={cascadeId}
                                  onCancel={() => {
                                    closeCommentBox(node.fileUri, node.groupKey, node.lineNumber);
                                  }}
                                  onSubmit={(commentText) => {
                                    handleSubmitComment(
                                      node.fileUri,
                                      node.groupKey,
                                      node.lineNumber,
                                      node.side,
                                      commentText
                                    );
                                  }}
                                  fileUri={node.fileUri}
                                  positioningMetadata={{
                                    surface: "review_diff",
                                    lineNumber: node.lineNumber,
                                    side: node.side,
                                    groupKey: node.groupKey,
                                    selectionContext: commentSelection?.context,
                                  }}
                                  layout="inline"
                                />
                              </InlineCommentSpacer>
                            </div>
                          )}
                          {node.type === "comment_thread" && (
                            <div
                              data-testid="comment-thread-row"
                              data-file-uri={node.fileUri}
                              data-line-number={node.lineNumber}
                              data-side={node.side}
                              className="p-2 pl-0 bg-muted/20 flex flex-col gap-2"
                            >
                              <InlineCommentSpacer
                                lineNumberWidth={getDiffCommentGutterWidth(
                                  lineNumberWidth,
                                  renderSideBySide ? node.side : undefined
                                )}
                                marginClass=""
                                {...(renderSideBySide
                                  ? {
                                      sideBySide: true,
                                      side: node.side,
                                    }
                                  : {
                                      sideBySide: false,
                                    })}
                              >
                                {node.comments.map((comment) => (
                                  <PendingCommentItem
                                    key={comment.id}
                                    commentId={comment.id}
                                    layout="inline"
                                    pendingComments={node.comments.map((comment) => ({
                                      id: comment.id,
                                      comment: comment.comment,
                                      textSelection: comment.initialPositioning.textSelection,
                                      initialPositioning: comment.initialPositioning,
                                    }))}
                                    editComment={(commentId, updatedComment) => {
                                      handleEditComment(
                                        node.fileUri,
                                        node.groupKey,
                                        commentId,
                                        updatedComment
                                      );
                                    }}
                                    removeComment={(commentId) => {
                                      handleRemoveComment(node.fileUri, node.groupKey, commentId);
                                    }}
                                    activeCommentTarget={activeCommentTarget}
                                    onActiveCommentTargetFocused={onActiveCommentTargetFocused}
                                  />
                                ))}
                              </InlineCommentSpacer>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
        <div data-find-ignore="true">
          <SelectionPopup
            handleStartComment={tokenizationService}
            selectionAreaRef={ref}
            selection={selection}
            clearSelection={clearSelection}
          />
        </div>
      </div>
    );
  };
  appendCommentHighlightRange = (highlights, startCol, endCol, endLine, content, lineNumber) => {
    if (!(lineNumber < endCol || lineNumber > endLine))
      if (endCol === endLine) {
        startCol = startCol.indexOf(content);
        if (startCol !== -1)
          highlights.push({
            startCol: startCol,
            endCol: startCol + content.length,
          });
        else
          highlights.push({
            startCol: undefined,
            endCol: undefined,
          });
      } else if (lineNumber === endCol) {
        endCol = 0;
        for (endLine = 0; endLine < startCol.length; endLine++) {
          lineNumber = startCol.slice(endLine);
          if (content.startsWith(lineNumber)) {
            endCol = endLine;
            break;
          }
        }
        highlights.push({
          startCol: endCol,
          endCol: undefined,
        });
      } else if (lineNumber === endLine) {
        endCol = startCol.length;
        for (endLine = startCol.length; endLine > 0; endLine--) {
          lineNumber = startCol.slice(0, endLine);
          if (content.endsWith(lineNumber)) {
            endCol = endLine;
            break;
          }
        }
        highlights.push({
          startCol: undefined,
          endCol: endCol,
        });
      } else
        highlights.push({
          startCol: undefined,
          endCol: undefined,
        });
  };
  computeDiffCommentHighlights = (comments, lineTokens, side, lineNumber) => {
    if (comments && comments.length !== 0 && lineTokens && lineNumber !== undefined) {
      lineTokens = lineTokens.map((item) => item.text).join("");
      var highlights = [];
      for (let comment of comments) {
        if (
          (comments =
            side === "original"
              ? comment.diffSelectionInfo?.originalSelection
              : comment.diffSelectionInfo?.modifiedSelection)
        ) {
          if (comments.content === "") {
            if (lineNumber === comments.startLine)
              highlights.push({
                startCol: 0,
                endCol: lineTokens.length,
              });
          } else
            appendCommentHighlightRange(
              highlights,
              lineTokens,
              comments.startLine,
              comments.endLine,
              comments.content,
              lineNumber
            );
        }
      }
      return highlights.length > 0 ? highlights : undefined;
    }
  };
  mergeDiffHighlights = (firstHighlights, secondHighlights) =>
    firstHighlights && secondHighlights
      ? [...firstHighlights, ...secondHighlights]
      : (firstHighlights ?? secondHighlights);
  expandVisibleDiffWindow = (visibleKeys, items) => {
    var set = new Set();
    if (visibleKeys.size === 0) return set;
    var minIndex = items.length,
      maxIndex = -1;
    items.forEach((item, index) => {
      if (visibleKeys.has(makeDiffBoxKey(item.groupKey, item.fileUri))) {
        minIndex = Math.min(minIndex, index);
        maxIndex = Math.max(maxIndex, index);
      }
    });
    if (maxIndex === -1) return set;
    for (
      var g = Math.max(0, minIndex - 2), endIndex = Math.min(items.length - 1, maxIndex + 2);
      g <= endIndex;
      g++
    ) {
      let entry = items[g];
      set.add(makeDiffBoxKey(entry.groupKey, entry.fileUri));
    }
    return set;
  };
  FileHeaderItem = React.memo(
    ({
      node: node,
      resolvedContent: resolvedContent,
      isOpen: isOpen,
      isLoading: isLoading,
      onToggle: onToggle,
      titleProps: titleProps,
    }) => {
      resolvedContent = useResolvedDiffStats(
        resolvedContent?.originalContents,
        resolvedContent?.modifiedContents,
        node.diffStats
      );
      var { ref: ref } = useDraggableFileScopeItem(node.fileUri, undefined, !titleProps.draggable),
        stagedBadge = node.groupKey === "staged" ? "Staged" : undefined;
      return (
        <FileDiffAccordionHeader
          isOpen={isOpen}
          isLoading={isLoading}
          onToggle={onToggle}
          title={
            <FileTitle
              ref={ref}
              diffStats={resolvedContent}
              fileUri={node.fileUri}
              onNavigate={() => {
                titleProps.onOpenFile?.(node.fileUri, {
                  groupKey: node.groupKey,
                });
              }}
              Icon={<FileOrFolderIcon uri={node.fileUri} isDirectory={false} />}
              workspaceUri={titleProps.workspaceUri}
              workspaceUris={titleProps.workspaceUris}
              fileNameClassName="!text-foreground"
              badge={node.isConflict ? "Conflict" : stagedBadge}
              badgeVariant={node.isConflict ? "warning" : "default"}
            />
          }
        />
      );
    }
  );
  FileHeaderItem.displayName = "FileHeaderItem";
  useReviewChangesHeaderActions = (panelScope, tabId) => {
    var logClickEvent = useLogClickEvent(),
      mainActions = useSelector((state) => selectReviewChangesState(state, panelScope)),
      dispatch = useDispatch(),
      resolvedDiffGroups = useResolvedDiffGroups(mainActions?.cascadeId),
      accordionKeys = React.useMemo(
        () =>
          resolvedDiffGroups.groups.flatMap((group) =>
            Object.keys(group.diffInfoMap).map((item) => makeDiffBoxKey(group.key, item))
          ),
        [resolvedDiffGroups.groups]
      ),
      overflowActions = accordionKeys.length === 0,
      selector = useSelector((state) =>
        selectAllDiffsExpanded(state, panelScope, tabId, accordionKeys)
      ),
      selector2 = useSelector((state) => !!state.findInPane[tabId]?.isFindBarVisible),
      [ignoreWhitespace, setIgnoreWhitespace] = useIgnoreWhitespaceDiff(),
      isMobileLayout = useIsMobileLayout(),
      onClick = React.useCallback(() => {
        logClickEvent(analyticsEvents.DIFF_SEARCH_TOGGLE, "find_button");
        dispatch(
          setIsFindBarVisible({
            tabId: tabId,
            isFindBarVisible: !selector2,
          })
        );
      }, [dispatch, tabId, selector2, logClickEvent]);
    if (!mainActions)
      return {
        mainActions: [],
        overflowActions: [],
      };
    var renderSideBySide = mainActions.renderSideBySide;
    onClick = {
      iconName: "search",
      tooltip: "Search",
      onClick: onClick,
      state: selector2 ? "selected" : undefined,
      ariaLabel: "Search",
    };
    mainActions = isMobileLayout ? [] : [onClick];
    overflowActions = [
      ...(isMobileLayout ? [onClick] : []),
      ...(isMobileLayout
        ? []
        : [
            {
              iconName: renderSideBySide ? DiffStackedIcon : DiffSplitIcon,
              tooltip: renderSideBySide ? "View Stacked Diff" : "View Split Diff",
              onClick: () => {
                dispatch(
                  sidePanelActionRouter({
                    panelScope: panelScope,
                    renderSideBySide: !renderSideBySide,
                  })
                );
              },
              state: overflowActions ? "disabled" : undefined,
            },
          ]),
      {
        iconName: "space_bar",
        tooltip: ignoreWhitespace ? "Show Whitespace Changes" : "Hide Whitespace Changes",
        onClick: () => {
          setIgnoreWhitespace(!ignoreWhitespace);
        },
        state: overflowActions ? "disabled" : undefined,
      },
      {
        iconName: selector ? CollapseAllIcon : ExpandAllIcon,
        tooltip: selector ? "Collapse All" : "Expand All",
        onClick: selector
          ? () => {
              dispatch(
                sidePanelActionRouter5({
                  panelScope: panelScope,
                  tabId: tabId,
                  accordionKeys: accordionKeys,
                })
              );
            }
          : () => {
              dispatch(
                sidePanelActionRouter4({
                  panelScope: panelScope,
                  tabId: tabId,
                  accordionKeys: accordionKeys,
                })
              );
            },
        state: overflowActions ? "disabled" : undefined,
      },
    ];
    return {
      mainActions: mainActions,
      overflowActions: overflowActions,
    };
  };
  ConnectedDiffViewer = ({
    diffGroups: diffGroups,
    diffInfoMap: diffInfoMap,
    accordionStates: accordionStates,
    onToggle: onToggle,
    renderSideBySide: renderSideBySide,
    ignoreWhitespace: ignoreWhitespace,
    cascadeId: cascadeId,
    triggerScroll: triggerScroll,
    fileToScrollTo: fileToScrollTo,
    draggableFileTitles: draggableFileTitles,
  }) => {
    var workspaceUri = useCurrentWorkspaceUri(cascadeId),
      workspaceUris = useWorkspaceUris(cascadeId),
      openDiffFile = useOpenDiffFile(cascadeId),
      onOpenFile = React.useCallback(
        (fileUri, options) => {
          var diffGroup = options?.groupKey
              ? diffGroups?.find((item) => item.key === options.groupKey)
              : undefined,
            diffInfo = diffGroup?.diffInfoMap[fileUri] ?? diffInfoMap?.[fileUri];
          openDiffFile(
            fileUri,
            undefined,
            undefined,
            diffGroup && diffInfo
              ? {
                  groupKey: diffGroup.key,
                  groupTitle: diffGroup.title,
                  commitId: diffGroup.commitId,
                  diffInfo: diffInfo,
                }
              : undefined
          );
        },
        [openDiffFile, diffGroups, diffInfoMap]
      ),
      tokenizationService = useStoreState(useTokenizationService()),
      { container: container } = useScrollContainer(),
      activeCommentTarget = useSelector((state) => state.comments.activeCommentTarget),
      dispatch = useDispatch(),
      handleActiveCommentTargetFocused = React.useCallback(() => {
        dispatch(setActiveCommentTarget(undefined));
      }, [dispatch]);
    return (
      <VirtualizedDiffViewer
        diffGroups={diffGroups}
        diffInfoMap={diffInfoMap}
        accordionStates={accordionStates}
        onToggle={onToggle}
        fileToScrollTo={fileToScrollTo}
        titleProps={{
          onOpenFile: onOpenFile,
          workspaceUri: workspaceUri,
          workspaceUris: workspaceUris,
          draggable: draggableFileTitles,
        }}
        cascadeId={cascadeId}
        tokenizationService={tokenizationService}
        renderSideBySide={renderSideBySide}
        ignoreWhitespace={ignoreWhitespace}
        triggerScroll={triggerScroll}
        scrollContainer={container}
        activeCommentTarget={activeCommentTarget}
        onActiveCommentTargetFocused={handleActiveCommentTargetFocused}
      />
    );
  };
  ReviewChangesScrollContext = React.createContext(null);
  ReviewChangesPanel = ({ cascadeId: cascadeId, paneId: paneId, isSidebarOpen: isSidebarOpen }) => {
    var workspaceUri = useCurrentWorkspaceUri(cascadeId),
      workspaceUris = useWorkspaceUris(cascadeId),
      resolvedDiffs = useResolvedDiffGroups(cascadeId);
    return (
      <ReviewChangesPanelInner
        cascadeId={cascadeId}
        paneId={paneId}
        resolvedDiffs={resolvedDiffs}
        workspaceUri={workspaceUri}
        workspaceUris={workspaceUris}
        isSidebarOpen={isSidebarOpen}
      />
    );
  };
  ReviewChangesSidebarSplitPane = ({ first: first, second: second }) => {
    var [size, handleResize] = usePersistentState(
      "reviewChangesSidebarSplitPercent",
      (percent) => String(percent),
      (rawValue) => {
        rawValue = Number(rawValue);
        return !isNaN(rawValue) && rawValue >= 15 && rawValue <= 85 ? rawValue : 60;
      },
      60
    );
    return (
      <ResizableSplitPane
        axis={1}
        baseSizing={{
          size: size,
          for: "first",
          unit: "%",
        }}
        minSize={100}
        minFillSize={100}
        onResize={handleResize}
        first={first}
        second={second}
      />
    );
  };
  ReviewChangesPanelInner = ({
    cascadeId: cascadeId,
    paneId: tabId,
    resolvedDiffs: resolvedDiffs,
    workspaceUri: workspaceUri,
    workspaceUris: workspaceUris,
    isSidebarOpen: isSidebarOpen,
  }) => {
    var dispatch = useDispatch(),
      panelScope = usePanelScope(),
      logClickEvent = useLogClickEvent(),
      agentService = useAgentServiceContext(),
      addNotification = useShowNotification(),
      windowNavigationFeature = useFeatureManager().get("windowNavigationFeature"),
      { vcsResolvedState: vcsResolvedState, strategy: Strategy } = useVcsUiStrategy(
        workspaceUri?.toString(),
        cascadeId
      ),
      { createStartProgress: createStartProgress } = useVcsActionProgress(cascadeId),
      selector = useSelector((state) => selectReviewChangesState(state, panelScope)),
      groups = resolvedDiffs.groups,
      allAccordionKeys = React.useMemo(
        () =>
          groups.flatMap((item) =>
            Object.keys(item.diffInfoMap).map((item2) => makeDiffBoxKey(item.key, item2))
          ),
        [groups]
      ),
      turnDiff = selector?.turnDiff,
      accordionKeys = React.useMemo(() => {
        if (turnDiff)
          return Object.keys(turnDiff.fileDiffs).map((item) => makeDiffBoxKey("agentEdits", item));
      }, [turnDiff]),
      accordionStates = useSelector((state) =>
        selectDiffAccordionStates(state, panelScope, tabId, allAccordionKeys)
      ),
      [scrollTarget, setScrollTarget] = React.useState(null),
      [prevScrollRequest, setPrevScrollRequest] = React.useState({}),
      fileUri = selector?.scrollToFileUri,
      timestamp = selector?.triggerScroll;
    if (fileUri !== prevScrollRequest.fileUri || timestamp !== prevScrollRequest.timestamp) {
      setPrevScrollRequest({
        fileUri: fileUri,
        timestamp: timestamp,
      });
      setScrollTarget(
        fileUri
          ? {
              fileUri: fileUri,
              timestamp: timestamp ?? Date.now(),
            }
          : null
      );
    }
    var scrollToFile = React.useCallback((fileUri) => {
      setScrollTarget({
        fileUri: fileUri,
        timestamp: Date.now(),
      });
    }, []);
    fileUri = React.useMemo(
      () => ({
        scrollToFile: scrollToFile,
      }),
      [scrollToFile]
    );
    var latestRef4 = useLatestRef4(groups),
      latestRef42 = useLatestRef4(panelScope),
      latestRef43 = useLatestRef4(tabId);
    React.useEffect(() => {
      if (selector?.scrollToFileUri) {
        let panelScope = latestRef42.current;
        if (panelScope) {
          let uriWithGroupKey = parseUriWithGroupKey(selector.scrollToFileUri),
            accordionKeys = uriWithGroupKey.groupKey
              ? [makeDiffBoxKey(uriWithGroupKey.groupKey, uriWithGroupKey.fileUri)]
              : latestRef4.current
                  .filter((item) => uriWithGroupKey.fileUri in item.diffInfoMap)
                  .map((item) => makeDiffBoxKey(item.key, uriWithGroupKey.fileUri));
          if (accordionKeys.length > 0) {
            dispatch(
              sidePanelActionRouter4({
                panelScope: panelScope,
                tabId: latestRef43.current,
                accordionKeys: accordionKeys,
              })
            );
          }
        }
      }
    }, [
      selector?.scrollToFileUri,
      selector?.triggerScroll,
      dispatch,
      latestRef42,
      latestRef43,
      latestRef4,
    ]);
    var isMobileLayout = useIsMobileLayout(),
      closeInTabSidebar = useCloseInTabSidebar();
    timestamp = useSelector((state) =>
      panelScope
        ? isSidePanelModeSidebarOpen(
            getSidePanelPane(state.sidePanel, panelScope),
            "reviewChangesView",
            state,
            isMobileLayout
          )
        : false
    );
    isSidebarOpen = isSidebarOpen ?? timestamp;
    timestamp = !isMobileLayout && !!selector?.renderSideBySide;
    var [ignoreWhitespace] = useIgnoreWhitespaceDiff(),
      handleToggle = React.useCallback(
        (accordionKey) => {
          if (panelScope) {
            dispatch(
              sidePanelActionRouter3({
                panelScope: panelScope,
                tabId: tabId,
                accordionKey: accordionKey,
                expanded: !accordionStates[accordionKey],
              })
            );
          }
        },
        [dispatch, panelScope, tabId, accordionStates]
      );
    React.useEffect(() => {
      if (accordionKeys && accordionKeys.length > 0 && panelScope) {
        dispatch(
          sidePanelActionRouter4({
            panelScope: panelScope,
            tabId: tabId,
            accordionKeys: accordionKeys,
          })
        );
      }
    }, [tabId, panelScope, accordionKeys, dispatch]);
    var [container, ref] = React.useState(null);
    timestamp = (
      <div ref={ref} tabIndex={-1} className="h-full overflow-y-auto outline-none w-full">
        <ScrollContainerProvider container={container}>
          <ConnectedDiffViewer
            diffGroups={groups}
            accordionStates={accordionStates}
            onToggle={handleToggle}
            renderSideBySide={timestamp}
            ignoreWhitespace={ignoreWhitespace}
            cascadeId={cascadeId}
            fileToScrollTo={scrollTarget?.fileUri}
            triggerScroll={scrollTarget?.timestamp || selector?.triggerScroll}
            draggableFileTitles
          />
        </ScrollContainerProvider>
      </div>
    );
    ignoreWhitespace = React.useCallback(
      (fileUri, groupKey) => {
        if (!Strategy) return null;
        var hasConflict = (
            vcsResolvedState.status === "active" ? (vcsResolvedState.state.conflicts ?? []) : []
          ).includes(fileUri),
          fileActions =
            vcsResolvedState.status === "active" && Strategy?.getFileActions
              ? Strategy.getFileActions(vcsResolvedState.state, fileUri, groupKey, {
                  agentService: agentService,
                  workspaceUri: workspaceUri?.toString() ?? "",
                  conversationId: cascadeId,
                  state: vcsResolvedState.state,
                  startProgress: () => ({
                    reportProgress: () => {},
                    reportFinished: () => {},
                    reportError: (error) => console.error(error),
                  }),
                  openDropIn: () => {
                    throw Error("openDropIn is not implemented inside review viewer");
                  },
                })
              : [],
          sanitizedFileId = fileUri.replace(/[^a-zA-Z0-9-_]/g, "_");
        fileUri = groups.find((item) => String(item.key) === groupKey)?.diffInfoMap[fileUri]
          ?.operation;
        fileUri = getVcsOperationBadge(fileUri, groupKey === "staged");
        var id = `status-${sanitizedFileId}`;
        return (
          <div className="relative flex items-center">
            <div
              className={joinClassNames(
                "absolute top-0 bottom-0 right-full pl-3 flex items-center justify-end gap-0.5",
                "can-hover:invisible group-hover/file-title:visible group-focus-within/file-title:visible"
              )}
              style={{
                background: "linear-gradient(to right, transparent 0%, var(--background) 25%)",
              }}
            >
              {fileActions.map((item, id) => {
                id = `action-${sanitizedFileId}-${id}`;
                return (
                  <React.Fragment key={item.key}>
                    {React.createElement(
                      "button",
                      {
                        "aria-label": item.tooltip,
                        "data-testid": "vcs-file-action",
                        ["data-action-key"]: item.key,
                        "data-tooltip-id": id,
                        onClick: (event) => {
                          event.stopPropagation();
                          var progress = createStartProgress(
                            workspaceUri?.toString() ?? "",
                            `file-${item.key}`,
                            item.label,
                            vcsResolvedState.status === "active"
                              ? vcsResolvedState.state.vcsType
                              : undefined
                          )();
                          item.run().then(
                            () => progress.reportFinished(),
                            (error) =>
                              progress.reportError({
                                message: formatErrorMessage(error),
                                title: `${item.tooltip} failed`,
                              })
                          );
                        },
                        className:
                          "hover:bg-muted p-0.5 rounded-md text-secondary-foreground cursor-pointer",
                      },
                      <SymbolIcon name={item.icon} size={16} />
                    )}
                    <CompactTooltipBaseUi id={id} place="top-end">
                      {item.tooltip}
                    </CompactTooltipBaseUi>
                  </React.Fragment>
                );
              })}
            </div>
            <div className="flex items-center justify-center w-4 h-4 text-sm font-medium select-none shrink-0">
              {hasConflict ? (
                <>
                  <span data-tooltip-id={id}>
                    <SymbolIcon
                      name="priority_high"
                      className="text-red-500 font-bold animate-pulse"
                      size={16}
                    />
                  </span>
                  <CompactTooltipBaseUi id={id} place="top-end">
                    Merge Conflict
                  </CompactTooltipBaseUi>
                </>
              ) : (
                fileUri && (
                  <>
                    <span className={fileUri.colorClass} data-tooltip-id={id}>
                      {fileUri.char}
                    </span>
                    <CompactTooltipBaseUi id={id} place="top-end">
                      {fileUri.title}
                    </CompactTooltipBaseUi>
                  </>
                )
              )}
            </div>
          </div>
        );
      },
      [
        agentService,
        workspaceUri,
        cascadeId,
        vcsResolvedState,
        Strategy,
        groups,
        createStartProgress,
      ]
    );
    var latestRef44 = useLatestRef4((fileUri) => {
        logClickEvent(analyticsEvents.VIEW_CHANGED_FILE, "changed_file_item");
        scrollToFile(fileUri);
        if (windowNavigationFeature?.openFile) {
          windowNavigationFeature.openFile(fileUri);
        }
        if (isMobileLayout) {
          closeInTabSidebar?.();
        }
      }),
      handleOpen = React.useCallback(
        (fileUri) => {
          latestRef44.current?.(fileUri);
        },
        [latestRef44]
      ),
      latestRef45 = useLatestRef4(ignoreWhitespace),
      renderTrailingActions = React.useCallback(
        (fileUri, groupKey) => latestRef45.current?.(fileUri, groupKey),
        [latestRef45]
      ),
      { currentDiffViewMode: currentDiffViewMode, diffViewModes: diffViewModes } =
        useDiffViewModes(cascadeId),
      diffViewModeIds = React.useMemo(
        () => new Set(diffViewModes.map((item) => item.id)),
        [diffViewModes]
      ),
      handleSelectCommit = React.useCallback(
        (selectedDiffViewModeId) => {
          if (panelScope) {
            dispatch(
              sidePanelActionRouter2({
                panelScope: panelScope,
                selectedDiffViewModeId: selectedDiffViewModeId,
              })
            );
            if (isMobileLayout) {
              closeInTabSidebar?.();
            }
          }
        },
        [dispatch, panelScope, isMobileLayout, closeInTabSidebar]
      ),
      isCommitSelectable = React.useCallback(
        (commitId) => diffViewModeIds.has(commitId),
        [diffViewModeIds]
      );
    ignoreWhitespace = React.useMemo(
      () =>
        Strategy?.CommitGraph && vcsResolvedState.status === "active" ? (
          <Strategy.CommitGraph
            state={vcsResolvedState.state}
            workspaceUri={workspaceUri?.toString() ?? ""}
            selectedCommitId={currentDiffViewMode?.id}
            onSelectCommit={handleSelectCommit}
            isCommitSelectable={isCommitSelectable}
            addNotification={addNotification}
          />
        ) : null,
      [
        Strategy,
        vcsResolvedState,
        workspaceUri,
        currentDiffViewMode,
        handleSelectCommit,
        isCommitSelectable,
        addNotification,
      ]
    );
    handleToggle = (
      <div className="flex flex-col gap-3 overflow-y-auto h-full w-full bg-background py-2">
        {groups.map((group) => (
          <SidebarSection
            key={String(group.key)}
            testId={`review-changes-section-${String(group.key)}`}
            title={group.title ?? "Files Changed"}
            count={group.error ? undefined : Object.keys(group.diffInfoMap).length}
          >
            {group.error ? (
              <div className="flex flex-col gap-1 p-2 text-secondary-foreground rounded-md border border-border select-text break-words">
                <span className="font-medium text-foreground">Failed to fetch diffs</span>
                <span className="text-sm font-mono">{group.error}</span>
              </div>
            ) : (
              <DiffGroupFilesList
                key={cascadeId}
                group={group}
                onOpen={handleOpen}
                renderTrailingActions={renderTrailingActions}
                workspaceUri={workspaceUri}
                workspaceUris={workspaceUris}
              />
            )}
          </SidebarSection>
        ))}
      </div>
    );
    ignoreWhitespace = ignoreWhitespace ? (
      <ReviewChangesSidebarSplitPane first={handleToggle} second={ignoreWhitespace} />
    ) : (
      handleToggle
    );
    return resolvedDiffs.loading ? (
      <div
        data-testid="review-changes-loading"
        className="flex items-center justify-center h-full w-full bg-background"
      >
        <LoadingSpinner size={40} />
      </div>
    ) : (
      <ReviewChangesScrollContext.Provider value={fileUri}>
        <InTabSidebarLayout
          mainContent={timestamp}
          sidebarContent={ignoreWhitespace}
          isSidebarOpen={isSidebarOpen}
        />
      </ReviewChangesScrollContext.Provider>
    );
  };
  DiffGroupFilesList = ({
    group: group,
    onOpen: onOpen,
    renderTrailingActions: renderTrailingActions,
    workspaceUri: workspaceUri,
    workspaceUris: workspaceUris,
  }) => {
    var groupKey = String(group.key),
      handleOpen = React.useCallback(
        (fileUri) => {
          onOpen(fileUri);
        },
        [onOpen]
      ),
      renderTrailingActions2 = React.useCallback(
        (fileUri) => renderTrailingActions(fileUri, groupKey),
        [renderTrailingActions, groupKey]
      );
    return (
      <ChangedFilesList
        diffInfoMap={group.diffInfoMap}
        onOpen={handleOpen}
        workspaceUri={workspaceUri}
        workspaceUris={workspaceUris}
        renderTrailingActions={renderTrailingActions2}
        hideDiffStats
      />
    );
  };
  SPLIT_ROLE_GLYPHS = {
    first: "\u2514",
    middle: "\u251c",
    last: "\u2514",
  };
  TerminalProcessItem = ({
    process: a,
    isActive: isActive,
    onSelect: onSelect,
    onDelete: onDelete,
    onSplit: onSplit,
    splitRole: splitRole,
  }) => {
    var hasExited = a.exitCode !== undefined,
      actionVisibilityClass = useIsTouchInput()
        ? undefined
        : "can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity",
      cwd = a.cwd,
      homeDirUri = React.useContext(HomeDirContext).homeDirUri,
      workspaceFolderUris2 = useWorkspaceFolderUris2(),
      compactCwd = React.useMemo(() => {
        if (cwd) {
          var workspaceUris = workspaceFolderUris2().map(asWorkspaceUri2);
          return formatCompactPath(cwd, homeDirUri?.path ?? "", workspaceUris, 32);
        }
      }, [cwd, homeDirUri, workspaceFolderUris2]);
    return (
      <div
        data-testid={`terminal-item-${a.terminalId}`}
        className={joinClassNames(
          "flex w-full items-center justify-between gap-1.5 px-2 py-1 min-w-0 cursor-pointer rounded-md group",
          isActive ? "bg-secondary text-foreground" : "text-secondary-foreground hover:bg-muted",
          hasExited && "opacity-60"
        )}
        onClick={onSelect}
      >
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          {splitRole && (
            <span
              aria-hidden="true"
              data-testid={`split-glyph-${a.terminalId}`}
              data-split-role={splitRole}
              className={joinClassNames(
                "shrink-0 w-3 text-center font-mono text-sm leading-none opacity-50 select-none",
                splitRole === "first" && "-scale-y-100"
              )}
            >
              {SPLIT_ROLE_GLYPHS[splitRole]}
            </span>
          )}
          <TerminalSquareIcon
            width={20}
            height={20}
            style={{
              minWidth: 20,
              minHeight: 20,
            }}
            className="shrink-0 opacity-70 group-hover:opacity-100 transition-opacity ml-[-2px]"
          />
          <div className="flex items-baseline gap-1.5 flex-1 min-w-0">
            <span
              className={joinClassNames(
                "truncate",
                compactCwd ? "shrink-0 max-w-[60%]" : "flex-1 min-w-0"
              )}
            >
              {a.title || "bash"}
            </span>
            {compactCwd && (
              <>
                <span
                  className="truncate min-w-0 text-[11px] opacity-60 text-left"
                  dir="rtl"
                  data-testid={`terminal-cwd-${a.terminalId}`}
                  data-tooltip-id={`cwd-terminal-${a.terminalId}`}
                >
                  <bdi>{compactCwd}</bdi>
                </span>
                <CompactTooltipBaseUi id={`cwd-terminal-${a.terminalId}`} place="top">
                  {cwd}
                </CompactTooltipBaseUi>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0 z-10">
          {hasExited && (
            <span
              className={joinClassNames(
                "shrink-0 text-[10px] font-mono px-1 rounded",
                a.exitCode === 0 ? "text-green-600 bg-green-600/10" : "text-red-500 bg-red-500/10"
              )}
            >
              {a.exitCode}
            </span>
          )}
          {onSplit && !hasExited && (
            <>
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  onSplit();
                }}
                aria-label="Split Terminal"
                data-testid={`split-terminal-${a.terminalId}`}
                data-tooltip-id={`split-terminal-${a.terminalId}`}
                className={joinClassNames(
                  actionVisibilityClass,
                  "cursor-pointer p-0.5 rounded text-secondary-foreground"
                )}
              >
                <SymbolIcon className="shrink-0 block" size={14} name="splitscreen_vertical_add" />
              </button>
              <CompactTooltipBaseUi id={`split-terminal-${a.terminalId}`} place="top">
                Split Terminal
              </CompactTooltipBaseUi>
            </>
          )}
          <button
            onClick={(event) => {
              event.stopPropagation();
              onDelete();
            }}
            aria-label="Delete Terminal"
            data-testid={`delete-terminal-${a.terminalId}`}
            data-tooltip-id={`delete-terminal-${a.terminalId}`}
            className={joinClassNames(
              actionVisibilityClass,
              "cursor-pointer p-0.5 rounded text-secondary-foreground"
            )}
          >
            <SymbolIcon size={14} name="delete" />
          </button>
          <CompactTooltipBaseUi id={`delete-terminal-${a.terminalId}`} place="top">
            Delete Terminal
          </CompactTooltipBaseUi>
        </div>
      </div>
    );
  };
  TerminalConversationGroup = ({
    conversationId: conversationId,
    processes: processes,
    activeTerminal: activeTerminal,
    setActiveTerminalId: setActiveTerminalId,
    deleteTerminal: deleteTerminal,
    onSplit: onSplit,
    splitGroups: splitGroups,
  }) => {
    var title = useConversationTitle(conversationId),
      groupedProcesses = React.useMemo(
        () => groupSplitTerminals(processes, splitGroups),
        [processes, splitGroups]
      );
    title = conversationId === "" ? "Standalone terminals" : title || "Conversation";
    return (
      <div
        data-testid={`terminal-group-${conversationId || "standalone"}`}
        className="flex flex-col w-full my-1"
      >
        <div
          className="flex items-center px-2 py-1 text-sm font-semibold text-secondary-foreground truncate select-none"
          title={title}
        >
          <span className="truncate flex-1 min-w-0">{title}</span>
        </div>
        <div className="flex flex-col w-full pl-2 ml-2 my-0.5 gap-px">
          {groupedProcesses.map(({ process: m, splitRole: splitRole }) => (
            <TerminalProcessItem
              key={m.terminalId}
              process={m}
              isActive={m === activeTerminal}
              onSelect={() => {
                setActiveTerminalId(m.terminalId);
              }}
              onDelete={() => {
                deleteTerminal(m.terminalId);
              }}
              onSplit={
                onSplit
                  ? () => {
                      onSplit(m.terminalId);
                    }
                  : undefined
              }
              splitRole={splitRole}
            />
          ))}
        </div>
      </div>
    );
  };
  TerminalSidebar = ({
    scope: scope,
    terminals: terminals,
    groupedTerminals: groupedTerminals,
    activeTerminal: activeTerminal,
    splitGroups: splitGroups,
    setActiveTerminalId: setActiveTerminalId,
    deleteTerminal: deleteTerminal,
    onSplit: onSplit,
  }) => {
    var standaloneProcesses = React.useMemo(
        () =>
          groupedTerminals
            ? groupSplitTerminals(groupedTerminals.standaloneTerminals, splitGroups)
            : [],
        [groupedTerminals, splitGroups]
      ),
      groupedProcesses = React.useMemo(
        () => groupSplitTerminals(terminals, splitGroups),
        [terminals, splitGroups]
      );
    return (
      <div className="flex flex-col gap-2 overflow-y-auto h-full w-full bg-background py-2">
        {scope === "project" && groupedTerminals ? (
          <>
            {standaloneProcesses.length > 0 && (
              <>
                <SidebarSection
                  title="Standalone Terminals"
                  count={groupedTerminals.standaloneTerminals.length}
                  defaultOpen
                >
                  <div className="flex flex-col w-full">
                    {standaloneProcesses.map(({ process: n, splitRole: splitRole }) => (
                      <TerminalProcessItem
                        key={n.terminalId}
                        process={n}
                        isActive={n === activeTerminal}
                        onSelect={() => {
                          setActiveTerminalId(n.terminalId);
                        }}
                        onDelete={() => {
                          deleteTerminal(n.terminalId);
                        }}
                        onSplit={() => {
                          onSplit(n.terminalId);
                        }}
                        splitRole={splitRole}
                      />
                    ))}
                  </div>
                </SidebarSection>
                <div className="h-px w-full bg-border my-1" />
              </>
            )}
            <SidebarSection
              title="Conversations"
              count={terminals.length - groupedTerminals.standaloneTerminals.length}
              defaultOpen
            >
              <div className="flex flex-col w-full">
                {Array.from(groupedTerminals.conversationGroups.entries()).map(
                  ([conversationId, processes]) => (
                    <TerminalConversationGroup
                      key={conversationId}
                      conversationId={conversationId}
                      processes={processes}
                      activeTerminal={activeTerminal}
                      setActiveTerminalId={setActiveTerminalId}
                      deleteTerminal={deleteTerminal}
                      onSplit={onSplit}
                      splitGroups={splitGroups}
                    />
                  )
                )}
              </div>
            </SidebarSection>
          </>
        ) : (
          <SidebarSection title="Terminals" count={terminals.length} defaultOpen>
            <div className="flex flex-col w-full">
              {groupedProcesses.map(({ process: n, splitRole: splitRole }) => (
                <TerminalProcessItem
                  key={n.terminalId}
                  process={n}
                  isActive={n === activeTerminal}
                  onSelect={() => {
                    setActiveTerminalId(n.terminalId);
                  }}
                  onDelete={() => {
                    deleteTerminal(n.terminalId);
                  }}
                  onSplit={() => {
                    onSplit(n.terminalId);
                  }}
                  splitRole={splitRole}
                />
              ))}
            </div>
          </SidebarSection>
        )}
      </div>
    );
  };
  TerminalSelectionPopup = ({
    containerRef: containerRef,
    selection: selection,
    onDismiss: onDismiss,
    onSendToAgent: onSendToAgent,
    onSideQuestion: onSideQuestion,
    shortcutLabel: shortcutLabel,
    sideQuestionShortcutLabel: sideQuestionShortcutLabel,
    isMobileLayout = false,
  }) => {
    var quoteShortcutLabel = shortcutLabel ?? "";
    if (!selection) return null;
    shortcutLabel = getTerminalSelectionPopupWidth({
      hasSideQuestion: !!onSideQuestion,
      shortcutLabel: shortcutLabel,
      sideQuestionShortcutLabel: sideQuestionShortcutLabel,
      isMobileLayout: isMobileLayout,
    });
    isMobileLayout = selection.localRect;
    var containerLayout = selection.containerLayout,
      yOffset = 12;
    if (containerLayout.height > 0 && isMobileLayout.top + 12 + 26 > containerLayout.height) {
      yOffset = -38;
    }
    isMobileLayout = new DOMRect(
      isMobileLayout.left + containerLayout.offsetLeft + 16,
      isMobileLayout.top + containerLayout.offsetTop + yOffset,
      0,
      0
    );
    return (
      <SelectionPopupContainer
        containerRef={containerRef}
        selection={{
          localRect: isMobileLayout,
          viewportRect: isMobileLayout,
          globalRect: isMobileLayout,
          overlayRects: [isMobileLayout],
          element: document.createElement("div"),
          context: {
            startLine: 0,
            endLine: 0,
            beforeText: "",
            afterText: "",
            textSelection: selection.text,
          },
        }}
        isActive={!!selection}
        dismiss={onDismiss}
        positionOptions={{
          position: {
            x: "right",
            y: "bottom",
          },
          containerPadding: {
            x: 8,
            y: 8,
          },
        }}
        width={shortcutLabel}
        className="selection-popup overflow-visible z-50"
      >
        {() => (
          <div
            className="agy-selection-pill surface-glass flex rounded-md bg-muted text-foreground border border-border shadow-sm overflow-hidden"
            onMouseDownCapture={(event) => {
              event.preventDefault();
            }}
          >
            <button
              type="button"
              data-testid="terminal-selection-popup-quote-button"
              className={joinClassNames(
                "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
                onSideQuestion ? "shrink-0 select-none" : "flex-1 select-none"
              )}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                onSendToAgent(selection.text);
              }}
            >
              <span className="whitespace-nowrap">Quote</span>
              {quoteShortcutLabel && (
                <span className="text-sm opacity-50 whitespace-nowrap">{quoteShortcutLabel}</span>
              )}
            </button>
            {onSideQuestion && (
              <button
                type="button"
                data-testid="terminal-selection-popup-side-question-button"
                className={joinClassNames(
                  "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
                  "border-l border-border",
                  "shrink-0 select-none"
                )}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  onSideQuestion(selection.text);
                }}
              >
                <span className="whitespace-nowrap">Side Question</span>
                {sideQuestionShortcutLabel && (
                  <span className="text-sm opacity-50 whitespace-nowrap">
                    {sideQuestionShortcutLabel}
                  </span>
                )}
              </button>
            )}
          </div>
        )}
      </SelectionPopupContainer>
    );
  };
  useTerminalFocusRequest = (terminalId, terminal, onFocusRequest) => {
    var ref = React.useRef(null),
      disposable = React.useMemo(
        () =>
          onFocusRequest((current) => {
            if (current === terminalId) {
              if (terminal) {
                terminal.focus();
              } else {
                ref.current = current;
              }
            }
          }),
        [terminal, onFocusRequest, terminalId]
      );
    React.useEffect(
      () => () => {
        disposable?.dispose();
      },
      [disposable]
    );
    React.useEffect(() => {
      if (terminal && ref.current === terminalId) {
        if (document.hasFocus()) {
          terminal.focus();
        }
        ref.current = null;
      }
    }, [terminal, terminalId]);
  };
  useTerminalSelectionActions = (terminal, b, containerRef, matchesShortcut, f, onSideQuestion) => {
    var { getActiveEditor: getActiveEditor } = React.useContext(InputRegistryContext),
      [selection, setSelection] = React.useState(null),
      handleSendToAgent = React.useCallback(
        (selectedText) => {
          var activeEditor = getActiveEditor();
          if (activeEditor && b) {
            f?.(selectedText.length);
            selectedText = createTerminalContextScopeItem(b, selectedText);
            insertContextScopeMention(activeEditor, selectedText);
            setSelection(null);
            terminal?.clearSelection();
          }
        },
        [b, getActiveEditor, terminal, f]
      ),
      sendSideQuestion = React.useCallback(
        (selectedText, source) => {
          if (onSideQuestion && b && selectedText.trim()) {
            selectedText = createTerminalContextScopeItem(b, selectedText);
            onSideQuestion(selectedText, source);
            setSelection(null);
            terminal?.clearSelection();
          }
        },
        [onSideQuestion, b, terminal]
      ),
      handleSideQuestion = React.useCallback(
        (selectedText) => {
          sendSideQuestion(selectedText, "click");
        },
        [sendSideQuestion]
      ),
      handleMouseUp = React.useCallback(
        (event) => {
          if (terminal) {
            setTimeout(() => {
              var text = terminal.getSelection();
              if (text) {
                var container = containerRef.current;
                if (container) {
                  var boundingClientRect = container.getBoundingClientRect();
                  setSelection({
                    text: text,
                    localRect: new DOMRect(
                      event.clientX - boundingClientRect.left,
                      event.clientY - boundingClientRect.top,
                      0,
                      0
                    ),
                    containerLayout: {
                      offsetLeft: container.offsetLeft,
                      offsetTop: container.offsetTop,
                      height: container.clientHeight,
                    },
                  });
                }
              } else setSelection(null);
            }, 0);
          }
        },
        [terminal, containerRef]
      ),
      handleSelectAll = React.useCallback(() => {
        if (terminal) {
          terminal.selectAll();
          var text = terminal.getSelection();
          if (text) {
            var container = containerRef.current;
            if (container) {
              var boundingClientRect = container.getBoundingClientRect(),
                active = terminal.buffer.active;
              setSelection({
                text: text,
                localRect: new DOMRect(
                  (boundingClientRect.width / terminal.cols) * (active.cursorX + 1),
                  (boundingClientRect.height / terminal.rows) *
                    Math.min(
                      Math.max(active.baseY + active.cursorY - active.viewportY, 0),
                      terminal.rows - 1
                    ),
                  0,
                  0
                ),
                containerLayout: {
                  offsetLeft: container.offsetLeft,
                  offsetTop: container.offsetTop,
                  height: container.clientHeight,
                },
              });
            }
          }
        }
      }, [terminal, containerRef]);
    React.useEffect(() => {
      if (terminal) {
        var disposable = terminal.onSelectionChange(() => {
          if (!terminal.getSelection()) {
            setSelection(null);
          }
        });
        return () => {
          disposable.dispose();
        };
      }
    }, [terminal]);
    React.useEffect(() => {
      var element = terminal?.element;
      if (element) {
        var handleKeyDown = (event) => {
          if (matchesShortcut(event, "terminalSelectAll")) {
            handleSelectAll();
            event.preventDefault();
            event.stopPropagation();
          } else {
            var selection = terminal.getSelection();
            if (selection && matchesShortcut(event, "terminal.sendSelectionToAgent")) {
              handleSendToAgent(selection);
              event.preventDefault();
              event.stopPropagation();
            } else {
              if (
                onSideQuestion &&
                b &&
                selection.trim() &&
                matchesShortcut(event, "insertSideQuestionSelection")
              ) {
                sendSideQuestion(selection, "shortcut");
                event.preventDefault();
                event.stopPropagation();
              }
            }
          }
        };
        element.addEventListener("keydown", handleKeyDown, true);
        return () => {
          element.removeEventListener("keydown", handleKeyDown, true);
        };
      }
    }, [
      terminal,
      terminal?.element,
      onSideQuestion,
      b,
      handleSendToAgent,
      sendSideQuestion,
      handleSelectAll,
      matchesShortcut,
    ]);
    return {
      selection: selection,
      setSelection: setSelection,
      handleMouseUp: handleMouseUp,
      handleSendToAgent: handleSendToAgent,
      handleSideQuestion: handleSideQuestion,
    };
  };
  PRINTABLE_ASCII_CHAR_REGEX = /^[\x20-\x7e]$/;
  TerminalPredictiveEcho = class {
    constructor(term) {
      this.term = term;
      this.predictions = [];
      this.startX = 0;
      this.typedWhileSettling = this.settling = this.remoteEchoes = false;
      this.echoMs = 1e3;
      this.listeners = [
        term.onResize(() => {
          this.reset();
        }),
        term.buffer.onBufferChange(() => {
          this.reset();
        }),
      ];
    }
    onInput(char) {
      if (!PRINTABLE_ASCII_CHAR_REGEX.test(char) || this.settling) startEchoSettleTimer(this);
      else {
        var activeBuffer = this.term.buffer.active;
        if (activeBuffer.type !== "normal") startEchoSettleTimer(this);
        else {
          if (this.predictions.length === 0) {
            if (
              getTerminalBufferLine(activeBuffer, activeBuffer.baseY + activeBuffer.cursorY)
                ?.translateToString(false, activeBuffer.cursorX)
                .trim() !== ""
            ) {
              startEchoSettleTimer(this);
              return;
            }
            this.marker?.dispose();
            this.marker = this.term.registerMarker(0);
            this.startX = activeBuffer.cursorX;
          }
          activeBuffer = this.startX + this.predictions.length;
          if (activeBuffer >= this.term.cols - 1) {
            startEchoSettleTimer(this);
          } else {
            char = {
              char: char,
              typedAt: Date.now(),
            };
            this.predictions.push(char);
            if (this.remoteEchoes) {
              this.show(char, activeBuffer);
            }
            this.timeout ??
              (this.timeout = setTimeout(() => {
                this.reset();
              }, 2e3));
          }
        }
      }
    }
    onOutputParsed() {
      if (this.settling && !this.typedWhileSettling) {
        clearEchoSettleTimer(this);
      }
      if (this.predictions.length !== 0) {
        var activeBuffer = this.term.buffer.active,
          marker = this.marker;
        if (
          activeBuffer.type !== "normal" ||
          !marker ||
          marker.isDisposed ||
          activeBuffer.baseY + activeBuffer.cursorY !== marker.line
        )
          this.reset();
        else {
          var startX = activeBuffer.cursorX - this.startX;
          if (startX < 0 || startX > this.predictions.length) this.reset();
          else {
            activeBuffer = getTerminalBufferLine(activeBuffer, marker.line);
            for (marker = 0; marker < startX; marker++)
              if (
                activeBuffer?.getCell(this.startX + marker)?.getChars() !==
                this.predictions[marker].char
              ) {
                this.reset();
                return;
              }
            if (startX !== 0) {
              this.echoMs = Date.now() - this.predictions[startX - 1].typedAt;
              for (let prediction of this.predictions.splice(0, startX))
                prediction.decoration?.dispose();
              this.startX += startX;
              if (!this.remoteEchoes) {
                this.remoteEchoes = true;
                this.predictions.forEach((prediction, index) => {
                  this.show(prediction, this.startX + index);
                });
              }
              clearTimeout(this.timeout);
              this.timeout =
                this.predictions.length > 0
                  ? setTimeout(() => {
                      this.reset();
                    }, 2e3)
                  : undefined;
            }
          }
        }
      }
    }
    reset() {
      for (let prediction of this.predictions) prediction.decoration?.dispose();
      this.predictions = [];
      this.marker?.dispose();
      this.marker = undefined;
      this.remoteEchoes = false;
      clearTimeout(this.timeout);
      this.timeout = undefined;
    }
    dispose() {
      this.reset();
      clearEchoSettleTimer(this);
      for (let listener of this.listeners) listener.dispose();
    }
    show(prediction, col) {
      if (this.marker) {
        prediction.decoration = this.term.registerDecoration({
          marker: this.marker,
          x: col,
          width: 1,
        });
        prediction.decoration?.onRender((element) => {
          if (!element.firstChild) {
            var options = this.term.options,
              fontFamily = options.fontFamily,
              fontSize = options.fontSize;
            options = options.theme;
            element.setAttribute("aria-hidden", "true");
            element.style.pointerEvents = "none";
            element.style.fontFamily = fontFamily ?? "monospace";
            element.style.fontSize = `${fontSize}px`;
            element.style.color = options?.foreground ?? "inherit";
            element.style.backgroundColor = options?.background ?? "transparent";
            fontFamily = document.createElement("span");
            fontFamily.textContent = prediction.char;
            fontFamily.style.opacity = "0.6";
            fontFamily.style.textDecoration = "underline";
            element.append(fontFamily);
          }
        });
      }
    }
  };
  BaseSerializeHandler = class BaseSerializeHandler {
    constructor(JSC$17925__buffer) {
      this.JSC$17925__buffer = JSC$17925__buffer;
    }
    serialize(range, excludeFinalCursorPosition) {
      var nullCell = this.JSC$17925__buffer.getNullCell(),
        nullCell2 = this.JSC$17925__buffer.getNullCell(),
        prevCell = nullCell,
        row = range.start.y,
        endRow = range.end.y,
        startCol = range.start.x,
        endCol = range.end.x;
      for (this._beforeSerialize(endRow - row, row, endRow); row <= endRow; row++) {
        let terminalBufferLine = getTerminalBufferLine(this.JSC$17925__buffer, row);
        if (terminalBufferLine) {
          var col = row === range.start.y ? startCol : 0;
          let rowEndCol = row === range.end.y ? endCol : terminalBufferLine.length;
          for (; col < rowEndCol; col++) {
            let cell = terminalBufferLine.getCell(
              col,
              prevCell === nullCell ? nullCell2 : nullCell
            );
            if (cell) {
              this._nextCell(cell, prevCell, row, col);
              prevCell = cell;
            } else {
              console.warn(`Can't get cell at row=${row}, col=${col}`);
            }
          }
        }
        this.JSC$17925__rowEnd(row, row === endRow);
      }
      this._afterSerialize();
      return this._serializeString(excludeFinalCursorPosition);
    }
    _nextCell() {}
    JSC$17925__rowEnd() {}
    _beforeSerialize() {}
    _afterSerialize() {}
    _serializeString() {
      return "";
    }
  };
  StringSerializeHandler = class StringSerializeHandler extends BaseSerializeHandler {
    constructor(buffer, _terminal) {
      super(buffer);
      this._terminal = _terminal;
      this._rowIndex = 0;
      this._allRows = [];
      this._allRowSeparators = [];
      this.JSC$17928__currentRow = "";
      this._nullCellCount = 0;
      this._cursorStyle = this.JSC$17925__buffer.getNullCell();
      this._cursorStyleCol = this._cursorStyleRow = 0;
      this._backgroundCell = this.JSC$17925__buffer.getNullCell();
      this._lastContentCursorCol =
        this._lastContentCursorRow =
        this._lastCursorCol =
        this._lastCursorRow =
        this._firstRow =
          0;
      this._thisRowLastChar = this.JSC$17925__buffer.getNullCell();
      this._thisRowLastSecondChar = this.JSC$17925__buffer.getNullCell();
      this._nextRowFirstChar = this.JSC$17925__buffer.getNullCell();
    }
    _beforeSerialize(rowCount, _lastContentCursorRow) {
      this._allRows = Array(rowCount);
      this._firstRow = this._lastCursorRow = this._lastContentCursorRow = _lastContentCursorRow;
    }
    JSC$17925__rowEnd(row, isLastRow) {
      if (this._nullCellCount > 0 && !equalCellBg(this._cursorStyle, this._backgroundCell)) {
        this.JSC$17928__currentRow += `\u001b[${this._nullCellCount}X`;
      }
      var rowSeparator = "";
      if (!isLastRow) {
        if (row - this._firstRow >= this._terminal.rows) {
          getTerminalBufferLine(this.JSC$17925__buffer, this._cursorStyleRow)?.getCell(
            this._cursorStyleCol,
            this._backgroundCell
          );
        }
        isLastRow = getTerminalBufferLine(this.JSC$17925__buffer, row);
        var nextLine = getTerminalBufferLine(this.JSC$17925__buffer, row + 1);
        if (nextLine.isWrapped) {
          rowSeparator = "";
          let cell = isLastRow.getCell(isLastRow.length - 1, this._thisRowLastChar),
            cell2 = isLastRow.getCell(isLastRow.length - 2, this._thisRowLastSecondChar);
          nextLine = nextLine.getCell(0, this._nextRowFirstChar);
          let isWideChar = nextLine.getWidth() > 1,
            isValidWrap = false;
          if (
            nextLine.getChars() && isWideChar ? this._nullCellCount <= 1 : this._nullCellCount <= 0
          ) {
            if ((cell.getChars() || cell.getWidth() === 0) && equalCellBg(cell, nextLine))
              isValidWrap = true;
            if (
              isWideChar &&
              (cell2.getChars() || cell2.getWidth() === 0) &&
              equalCellBg(cell, nextLine) &&
              equalCellBg(cell2, nextLine)
            )
              isValidWrap = true;
          }
          if (!isValidWrap) {
            rowSeparator = "-".repeat(this._nullCellCount + 1);
            rowSeparator += "\u001b[1D\u001b[1X";
            if (this._nullCellCount > 0) {
              rowSeparator =
                rowSeparator + "\u001b[A" + `\u001b[${isLastRow.length - this._nullCellCount}C`;
              rowSeparator += `\u001b[${this._nullCellCount}X`;
              rowSeparator += `\u001b[${isLastRow.length - this._nullCellCount}D`;
              rowSeparator += "\u001b[B";
            }
            this._lastContentCursorRow = row + 1;
            this._lastContentCursorCol = 0;
            this._lastCursorRow = row + 1;
            this._lastCursorCol = 0;
          }
        } else {
          rowSeparator = "\r\n";
          this._lastCursorRow = row + 1;
          this._lastCursorCol = 0;
        }
      }
      this._allRows[this._rowIndex] = this.JSC$17928__currentRow;
      this._allRowSeparators[this._rowIndex++] = rowSeparator;
      this.JSC$17928__currentRow = "";
      this._nullCellCount = 0;
    }
    _nextCell(cell, isEmptyCell, _lastCursorRow, _lastCursorCol) {
      if (cell.getWidth() !== 0) {
        isEmptyCell = cell.getChars() === "";
        var sgrCodes = computeCellSgrCodes(cell, this._cursorStyle);
        if (isEmptyCell ? !equalCellBg(this._cursorStyle, cell) : sgrCodes.length > 0) {
          if (this._nullCellCount > 0) {
            if (!equalCellBg(this._cursorStyle, this._backgroundCell))
              this.JSC$17928__currentRow += `\u001b[${this._nullCellCount}X`;
            this.JSC$17928__currentRow += `\u001b[${this._nullCellCount}C`;
            this._nullCellCount = 0;
          }
          this._lastContentCursorRow = this._lastCursorRow = _lastCursorRow;
          this._lastContentCursorCol = this._lastCursorCol = _lastCursorCol;
          this.JSC$17928__currentRow += `\u001b[${sgrCodes.join(";")}m`;
          sgrCodes = getTerminalBufferLine(this.JSC$17925__buffer, _lastCursorRow);
          if (sgrCodes !== undefined) {
            sgrCodes.getCell(_lastCursorCol, this._cursorStyle);
            this._cursorStyleRow = _lastCursorRow;
            this._cursorStyleCol = _lastCursorCol;
          }
        }
        if (isEmptyCell) {
          this._nullCellCount += cell.getWidth();
        } else {
          if (this._nullCellCount > 0) {
            if (!equalCellBg(this._cursorStyle, this._backgroundCell)) {
              this.JSC$17928__currentRow += `\u001b[${this._nullCellCount}X`;
            }
            this.JSC$17928__currentRow += `\u001b[${this._nullCellCount}C`;
            this._nullCellCount = 0;
          }
          this.JSC$17928__currentRow += cell.getChars();
          this._lastContentCursorRow = this._lastCursorRow = _lastCursorRow;
          this._lastContentCursorCol = this._lastCursorCol = _lastCursorCol + cell.getWidth();
        }
      }
    }
    _serializeString(excludeFinalCursorPosition) {
      var rowCount = this._allRows.length;
      if (this.JSC$17925__buffer.length - this._firstRow <= this._terminal.rows) {
        rowCount = this._lastContentCursorRow + 1 - this._firstRow;
        this._lastCursorCol = this._lastContentCursorCol;
        this._lastCursorRow = this._lastContentCursorRow;
      }
      var result = "";
      for (var d = 0; d < rowCount; d++) {
        result += this._allRows[d];
        if (d + 1 < rowCount) result += this._allRowSeparators[d];
      }
      if (!excludeFinalCursorPosition) {
        excludeFinalCursorPosition = this.JSC$17925__buffer.baseY + this.JSC$17925__buffer.cursorY;
        rowCount = this.JSC$17925__buffer.cursorX;
        d = (colDelta) => {
          if (colDelta > 0) {
            result += `\u001b[${colDelta}C`;
          } else {
            if (colDelta < 0) {
              result += `\u001b[${-colDelta}D`;
            }
          }
        };
        let moveCursorVertical = (rowDelta) => {
          if (rowDelta > 0) {
            result += `\u001b[${rowDelta}B`;
          } else {
            if (rowDelta < 0) {
              result += `\u001b[${-rowDelta}A`;
            }
          }
        };
        if (
          excludeFinalCursorPosition !== this._lastCursorRow ||
          rowCount !== this._lastCursorCol
        ) {
          moveCursorVertical(excludeFinalCursorPosition - this._lastCursorRow);
          d(rowCount - this._lastCursorCol);
        }
      }
      excludeFinalCursorPosition = computeCellSgrCodes(
        this._terminal._core._inputHandler._curAttrData,
        this._cursorStyle
      );
      if (excludeFinalCursorPosition.length > 0) {
        result += `\u001b[${excludeFinalCursorPosition.join(";")}m`;
      }
      return result;
    }
  };
  SerializeAddon = class {
    activate(_terminal) {
      this._terminal = _terminal;
    }
    _serializeBufferByScrollback(terminal, buffer, scrollback) {
      var length = buffer.length;
      return this._serializeBufferByRange(
        terminal,
        buffer,
        {
          start:
            length -
            (scrollback === undefined
              ? length
              : Math.max(0, Math.min(scrollback + terminal.rows, length))),
          end: length - 1,
        },
        false
      );
    }
    _serializeBufferByRange(terminal, buffer, range, d) {
      return new StringSerializeHandler(buffer, terminal).serialize(
        {
          start: {
            x: 0,
            y: typeof range.start === "number" ? range.start : range.start.line,
          },
          end: {
            x: terminal.cols,
            y: typeof range.end === "number" ? range.end : range.end.line,
          },
        },
        d
      );
    }
    _serializeBufferAsHTML(terminal, options) {
      var activeBuffer = terminal.buffer.active,
        handler = new HTMLSerializeHandler(activeBuffer, terminal, options),
        onlySelection = options.onlySelection ?? false,
        range = options.range;
      if (range)
        return handler.serialize({
          start: {
            x: range.startCol,
            y: typeof range.startLine === "number" ? range.startLine : range.startLine,
          },
          end: {
            x: terminal.cols,
            y: typeof range.endLine === "number" ? range.endLine : range.endLine,
          },
        });
      if (!onlySelection) {
        activeBuffer = activeBuffer.length;
        options = options.scrollback;
        return handler.serialize({
          start: {
            x: 0,
            y:
              activeBuffer -
              (options === undefined
                ? activeBuffer
                : Math.max(0, Math.min(options + terminal.rows, activeBuffer))),
          },
          end: {
            x: terminal.cols,
            y: activeBuffer - 1,
          },
        });
      }
      terminal = this._terminal?.getSelectionPosition();
      return terminal !== undefined
        ? handler.serialize({
            start: {
              x: terminal.start.x,
              y: terminal.start.y,
            },
            end: {
              x: terminal.end.x,
              y: terminal.end.y,
            },
          })
        : "";
    }
    _serializeModes(terminal) {
      var serializedModes = "";
      terminal = terminal.modes;
      if (terminal.applicationCursorKeysMode) {
        serializedModes += "\u001b[?1h";
      }
      if (terminal.applicationKeypadMode) {
        serializedModes += "\u001b[?66h";
      }
      if (terminal.bracketedPasteMode) {
        serializedModes += "\u001b[?2004h";
      }
      if (terminal.insertMode) {
        serializedModes += "\u001b[4h";
      }
      if (terminal.originMode) {
        serializedModes += "\u001b[?6h";
      }
      if (terminal.reverseWraparoundMode) {
        serializedModes += "\u001b[?45h";
      }
      if (terminal.sendFocusMode) {
        serializedModes += "\u001b[?1004h";
      }
      if (terminal.wraparoundMode === false) {
        serializedModes += "\u001b[?7l";
      }
      if (terminal.mouseTrackingMode !== "none")
        switch (terminal.mouseTrackingMode) {
          case "x10":
            serializedModes += "\u001b[?9h";
            break;
          case "vt200":
            serializedModes += "\u001b[?1000h";
            break;
          case "drag":
            serializedModes += "\u001b[?1002h";
            break;
          case "any":
            serializedModes += "\u001b[?1003h";
        }
      return serializedModes;
    }
    serialize(options) {
      if (!this._terminal) throw Error("Cannot use addon until it has been loaded");
      var result = options?.range
        ? this._serializeBufferByRange(
            this._terminal,
            this._terminal.buffer.normal,
            options.range,
            true
          )
        : this._serializeBufferByScrollback(
            this._terminal,
            this._terminal.buffer.normal,
            options?.scrollback
          );
      if (!options?.excludeAltBuffer && this._terminal.buffer.active.type === "alternate") {
        let altContent = this._serializeBufferByScrollback(
          this._terminal,
          this._terminal.buffer.alternate,
          undefined
        );
        result += `\u001b[?1049h\u001b[H${altContent}`;
      }
      if (!options?.excludeModes) {
        result += this._serializeModes(this._terminal);
      }
      return result;
    }
    dispose() {}
  };
  HTMLSerializeHandler = class extends BaseSerializeHandler {
    constructor(buffer, _terminal, JSC$17934__options) {
      super(buffer);
      this._terminal = _terminal;
      this.JSC$17934__options = JSC$17934__options;
      this._htmlContent = this.JSC$17934__currentRow = "";
      if (_terminal._core._themeService) {
        this._ansiColors = _terminal._core._themeService.colors.ansi;
      } else {
        this._ansiColors = _ansiColors;
      }
    }
    _padStart(str, targetLength, padString) {
      targetLength >>= 0;
      padString = padString ?? " ";
      if (str.length > targetLength) return str;
      targetLength -= str.length;
      if (targetLength > padString.length) {
        padString += padString.repeat(targetLength / padString.length);
      }
      return padString.slice(0, targetLength) + str;
    }
    _beforeSerialize() {
      this._htmlContent += "<html><body>\x3c!--StartFragment--\x3e<pre>";
      var foreground = "#000000",
        background = "#ffffff";
      if (this.JSC$17934__options.includeGlobalBackground ?? false) {
        foreground = this._terminal.options.theme?.foreground ?? "#ffffff";
        background = this._terminal.options.theme?.background ?? "#000000";
      }
      var styles = [];
      styles.push("color: " + foreground + ";");
      styles.push("background-color: " + background + ";");
      styles.push("font-family: " + this._terminal.options.fontFamily + ";");
      styles.push("font-size: " + this._terminal.options.fontSize + "px;");
      this._htmlContent += "<div style='" + styles.join(" ") + "'>";
    }
    _afterSerialize() {
      this._htmlContent += "</div>";
      this._htmlContent += "</pre>\x3c!--EndFragment--\x3e</body></html>";
    }
    JSC$17925__rowEnd() {
      this._htmlContent += "<div><span>" + this.JSC$17934__currentRow + "</span></div>";
      this.JSC$17934__currentRow = "";
    }
    _getHexColor(cell, isForeground) {
      var color = isForeground ? cell.getFgColor() : cell.getBgColor();
      if (isForeground ? cell.isFgRGB() : cell.isBgRGB())
        return (
          "#" +
          [(color >> 16) & 255, (color >> 8) & 255, color & 255]
            .map((item) => this._padStart(item.toString(16), 2, "0"))
            .join("")
        );
      if (isForeground ? cell.isFgPalette() : cell.isBgPalette())
        return this._ansiColors[color].css;
    }
    _nextCell(JSC$17934__currentRow, prevCell) {
      if (JSC$17934__currentRow.getWidth() !== 0) {
        var isEmptyCell = JSC$17934__currentRow.getChars() === "";
        {
          var styles = [];
          var isFgChanged = !equalCellFg(JSC$17934__currentRow, prevCell);
          let isBgChanged = !equalCellBg(JSC$17934__currentRow, prevCell);
          prevCell = !equalCellFlags(JSC$17934__currentRow, prevCell);
          if (isFgChanged || isBgChanged || prevCell) {
            if ((isFgChanged = this._getHexColor(JSC$17934__currentRow, true))) {
              styles.push("color: " + isFgChanged + ";");
            }
            if ((isFgChanged = this._getHexColor(JSC$17934__currentRow, false))) {
              styles.push("background-color: " + isFgChanged + ";");
            }
            if (JSC$17934__currentRow.isInverse()) {
              styles.push("color: #000000; background-color: #BFBFBF;");
            }
            if (JSC$17934__currentRow.isBold()) {
              styles.push("font-weight: bold;");
            }
            if (JSC$17934__currentRow.isUnderline() && JSC$17934__currentRow.isOverline()) {
              styles.push("text-decoration: overline underline;");
            } else {
              if (JSC$17934__currentRow.isUnderline()) {
                styles.push("text-decoration: underline;");
              } else {
                if (JSC$17934__currentRow.isOverline()) {
                  styles.push("text-decoration: overline;");
                }
              }
            }
            if (JSC$17934__currentRow.isBlink()) {
              styles.push("text-decoration: blink;");
            }
            if (JSC$17934__currentRow.isInvisible()) {
              styles.push("visibility: hidden;");
            }
            if (JSC$17934__currentRow.isItalic()) {
              styles.push("font-style: italic;");
            }
            if (JSC$17934__currentRow.isDim()) {
              styles.push("opacity: 0.5;");
            }
            if (JSC$17934__currentRow.isStrikethrough()) {
              styles.push("text-decoration: line-through;");
            }
          } else {
            styles = undefined;
          }
        }
        if (styles) {
          this.JSC$17934__currentRow +=
            styles.length === 0
              ? "</span><span>"
              : "</span><span style='" + styles.join(" ") + "'>";
        }
        if (isEmptyCell) JSC$17934__currentRow = this.JSC$17934__currentRow + " ";
        else {
          isEmptyCell = this.JSC$17934__currentRow;
          a: switch (
            ((JSC$17934__currentRow = JSC$17934__currentRow.getChars()), JSC$17934__currentRow)
          ) {
            case "&":
              JSC$17934__currentRow = "&amp;";
              break a;
            case "<":
              JSC$17934__currentRow = "&lt;";
              break a;
          }
          JSC$17934__currentRow = isEmptyCell + JSC$17934__currentRow;
        }
        this.JSC$17934__currentRow = JSC$17934__currentRow;
      }
    }
    _serializeString() {
      return this._htmlContent;
    }
  };
  WebLinkProvider = class {
    constructor(_terminal, JSC$17937__regex, JSC$17937__handler, JSC$17937__options = {}) {
      this._terminal = _terminal;
      this.JSC$17937__regex = JSC$17937__regex;
      this.JSC$17937__handler = JSC$17937__handler;
      this.JSC$17937__options = JSC$17937__options;
    }
    provideLinks(bufferLineNumber, callback) {
      var regex = this.JSC$17937__regex,
        _terminal = this._terminal,
        JSC$17937__handler = this.JSC$17937__handler;
      regex = new RegExp(regex.source, (regex.flags || "") + "g");
      var text = bufferLineNumber - 1,
        match = (bufferLineNumber = text),
        charCount,
        links = [];
      if ((text = getTerminalBufferLine(_terminal.buffer.active, text))) {
        let lineText = text.translateToString(true);
        if (text.isWrapped && lineText[0] !== " ") {
          for (
            charCount = 0;
            (text = getTerminalBufferLine(_terminal.buffer.active, --bufferLineNumber)) &&
            charCount < 2048;
          ) {
            var wrappedText = text.translateToString(true);
            charCount += wrappedText.length;
            links.push(wrappedText);
            if (!text.isWrapped || wrappedText.indexOf(" ") !== -1) break;
          }
          links.reverse();
        }
        links.push(lineText);
        for (
          charCount = 0;
          (text = getTerminalBufferLine(_terminal.buffer.active, ++match)) &&
          text.isWrapped &&
          charCount < 2048 &&
          ((wrappedText = text.translateToString(true)),
          (charCount += wrappedText.length),
          links.push(wrappedText),
          wrappedText.indexOf(" ") === -1);
        );
      }
      var [lines, startLine] = [links, bufferLineNumber];
      bufferLineNumber = lines.join("");
      for (links = []; (match = regex.exec(bufferLineNumber));) {
        text = match[0];
        try {
          let url = new URL(text);
          var isValidUrl = text
            .toLocaleLowerCase()
            .startsWith(
              (url.password && url.username
                ? `${url.protocol}//${url.username}:${url.password}@${url.host}`
                : url.username
                  ? `${url.protocol}//${url.username}@${url.host}`
                  : `${url.protocol}//${url.host}`
              ).toLocaleLowerCase()
            );
        } catch (error) {
          isValidUrl = false;
        }
        if (!isValidUrl) continue;
        let [startY, startX] = mapStringOffsetToTerminalCell(_terminal, startLine, 0, match.index),
          [endY, endX] = mapStringOffsetToTerminalCell(_terminal, startY, startX, text.length);
        if (startY !== -1 && startX !== -1 && endY !== -1 && endX !== -1) {
          links.push({
            range: {
              start: {
                x: startX + 1,
                y: startY + 1,
              },
              end: {
                x: endX,
                y: endY + 1,
              },
            },
            text: text,
            activate: JSC$17937__handler,
          });
        }
      }
      callback(this._addCallbacks(links));
    }
    _addCallbacks(links) {
      return links.map((item) => {
        item.leave = this.JSC$17937__options.leave;
        item.hover = (event, text) => {
          if (this.JSC$17937__options.hover) {
            this.JSC$17937__options.hover(event, text, item.range);
          }
        };
        return item;
      });
    }
  };
  strictUrlRegex = /(https?|HTTPS?):[/]{2}[^\s"'!*(){}|\\\^<>`]*[^\s"':,.!?{}|\\\^~\[\]`()<>]/;
  WebLinksAddon = class {
    constructor() {
      this.JSC$17941__handler = JSC$17941__handler;
      this.JSC$17941__options = {};
    }
    activate(_terminal) {
      this._terminal = _terminal;
      _terminal = this.JSC$17941__options;
      this._linkProvider = this._terminal.registerLinkProvider(
        new WebLinkProvider(
          this._terminal,
          _terminal.urlRegex || strictUrlRegex,
          this.JSC$17941__handler,
          _terminal
        )
      );
    }
    dispose() {
      this._linkProvider?.dispose();
    }
  };
  PASSWORD_PROMPT_REGEX =
    /^\s*(?:(?:\$\s+)?\[[^\]]+\]\s*|(?:[a-z/-]+\s+)*)(?:password|passphrase)(?:\s+for\b.+|\s+again)?(?:\s*\([^)]*\))?:\s*$/i;
  useXtermInstance = (
    terminalProcess,
    current,
    capabilities,
    recordError,
    predictiveEcho = false,
    flushEarlyData
  ) => {
    var [xterm, setXterm] = React.useState(null),
      [isPasswordPromptBlocked, setIsPasswordPromptBlocked] = React.useState(false),
      theme = capabilities.useTerminalTheme(),
      screenReaderMode = React.useSyncExternalStore(
        subscribeScreenReaderMode,
        getScreenReaderMode,
        getScreenReaderMode
      );
    capabilities.useTerminalCopyPaste(xterm);
    var ref = React.useRef(null),
      ref2 = React.useRef(false),
      ref3 = React.useRef(false),
      ref4 = React.useRef(0),
      ref5 = React.useRef(0),
      ref6 = React.useRef(0),
      ref7 = React.useRef(null),
      ref8 = React.useRef(-1),
      ref9 = React.useRef(false),
      allowNextPasswordPromptRef = React.useRef(false),
      currentRef = React.useRef(current);
    currentRef.current = current;
    var interceptPasswordPromptsRef = React.useRef(
      flushEarlyData?.interceptPasswordPrompts ?? false
    );
    interceptPasswordPromptsRef.current = flushEarlyData?.interceptPasswordPrompts ?? false;
    var onPasswordPromptBlockedRef = React.useRef(flushEarlyData?.onPasswordPromptBlocked);
    onPasswordPromptBlockedRef.current = flushEarlyData?.onPasswordPromptBlocked;
    var writeToTerminal = React.useCallback((terminal, data, callback) => {
        ref4.current++;
        terminal.write(data, () => {
          ref4.current--;
          callback?.();
        });
      }, []),
      writeWithoutScreenReader = React.useCallback(
        (terminal, data, callback) => {
          ref6.current++;
          terminal.write("", () => {
            terminal.options.screenReaderMode = false;
            ref5.current++;
          });
          writeToTerminal(terminal, data, () => {
            ref5.current--;
            ref6.current--;
            if (ref6.current === 0) {
              terminal.options.screenReaderMode = __S.sm;
            }
            if (isCursorOnPasswordPrompt(terminal)) {
              ref8.current = terminal.buffer.active.baseY + terminal.buffer.active.cursorY;
            }
            callback?.();
          });
        },
        [writeToTerminal]
      ),
      handleProcessData = React.useCallback(
        (data) => {
          var terminal = ref.current;
          if (ref2.current && terminal?.element) {
            if (ref6.current > 0) {
              terminal.write("", () => {
                terminal.options.screenReaderMode = __S.sm;
              });
            }
            writeToTerminal(terminal, data, () => {
              ref7.current?.onOutputParsed();
              if (data.includes("\n")) {
                ref8.current = -1;
              }
              if (interceptPasswordPromptsRef.current) {
                let current = terminal.buffer.active.baseY + terminal.buffer.active.cursorY;
                if (isCursorOnPasswordPrompt(terminal)) {
                  if (ref8.current !== current) {
                    ref8.current = current;
                    if (allowNextPasswordPromptRef.current) {
                      allowNextPasswordPromptRef.current = false;
                    } else {
                      ref9.current = true;
                      terminal.options.disableStdin = true;
                      terminal.blur();
                      currentRef.current("\u0003");
                      setIsPasswordPromptBlocked(true);
                      onPasswordPromptBlockedRef.current?.();
                    }
                  }
                } else {
                  ref8.current = -1;
                }
              }
            });
          }
        },
        [writeToTerminal]
      ),
      handleProcessReplay = React.useCallback(
        (data) => {
          ref7.current?.reset();
          if (ref2.current && ref.current?.element) {
            writeWithoutScreenReader(ref.current, data);
          }
        },
        [writeWithoutScreenReader]
      );
    React.useEffect(() => {
      var dataDisposable = terminalProcess.onData(handleProcessData),
        replayDisposable = terminalProcess.onReplay(handleProcessReplay);
      return () => {
        dataDisposable.dispose();
        replayDisposable.dispose();
      };
    }, [terminalProcess, handleProcessData, handleProcessReplay]);
    React.useEffect(() => {
      var isDisposed = false,
        current = null,
        serializeAddon = null;
      (async () => {
        try {
          let terminal = await capabilities.loadTerminal();
          if (!isDisposed) {
            current = new terminal({
              cursorBlink: true,
              theme: theme,
              fontSize: 13,
              minimumContrastRatio: 4.5,
              screenReaderMode: __S.sm,
            });
            current.loadAddon(new WebLinksAddon());
            serializeAddon = new SerializeAddon();
            current.loadAddon(serializeAddon);
            ref.current = current;
            ref2.current = false;
            ref4.current = 0;
            ref5.current = 0;
            ref6.current = 0;
            ref8.current = -1;
            ref9.current = false;
            allowNextPasswordPromptRef.current = false;
            setIsPasswordPromptBlocked(false);
            setXterm(current);
          }
        } catch (error) {
          undefined;
          console.error("Failed to initialize terminal:", error);
        }
      })();
      return () => {
        isDisposed = true;
        var canSaveSnapshot;
        if ((canSaveSnapshot = serializeAddon)) {
          canSaveSnapshot = ref4.current;
          canSaveSnapshot = ref2.current && canSaveSnapshot === 0;
        }
        if (canSaveSnapshot)
          try {
            terminalProcess.setSnapshot?.(serializeAddon.serialize());
          } catch (error) {
            recordError(uiErrorIds.TERMINAL_SNAPSHOT_FAILED, error);
          }
        current?.dispose();
        ref.current = null;
      };
    }, [terminalProcess.terminalId]);
    React.useEffect(() => {
      var inputDisposable = xterm?.onData((data) => {
        if (!(ref5.current > 0 || ref9.current)) {
          ref7.current?.onInput(data);
          current(data);
        }
      });
      return () => {
        inputDisposable?.dispose();
      };
    }, [xterm, current]);
    React.useEffect(() => {
      if (xterm && predictiveEcho) {
        xterm.options.allowProposedApi = true;
        var current = new TerminalPredictiveEcho(xterm);
        ref7.current = current;
        return () => {
          current.dispose();
          ref7.current = null;
        };
      }
    }, [xterm, predictiveEcho]);
    React.useEffect(() => {
      if (xterm) {
        xterm.options.theme = theme;
      }
    }, [theme, xterm]);
    React.useEffect(() => {
      if (!(!xterm || (screenReaderMode && ref6.current > 0))) {
        xterm.options.screenReaderMode = screenReaderMode;
      }
    }, [screenReaderMode, xterm]);
    React.useEffect(() => {
      var scrollDisposable = xterm?.onScroll((savedScrollPosition) => {
        if (ref3.current) {
          terminalProcess.savedScrollPosition = savedScrollPosition;
        }
      });
      return () => {
        scrollDisposable?.dispose();
      };
    }, [xterm, terminalProcess]);
    flushEarlyData = React.useCallback(() => {
      if (!ref2.current && ref.current?.element) {
        ref2.current = true;
        var initialData = terminalProcess.initialData?.();
        if (initialData) {
          writeWithoutScreenReader(ref.current, initialData, () => {
            if (terminalProcess.savedScrollPosition !== undefined) {
              ref.current?.scrollToLine(terminalProcess.savedScrollPosition);
            }
            ref3.current = true;
          });
        } else {
          ref3.current = true;
        }
      }
    }, [terminalProcess, writeWithoutScreenReader]);
    var isFlushed = React.useCallback(() => ref2.current, []),
      dismissBlockedPrompt = React.useCallback(() => {
        ref9.current = false;
        setIsPasswordPromptBlocked(false);
        if (ref.current) {
          ref.current.options.disableStdin = false;
          if (typeof document !== "undefined" && document.hasFocus()) {
            ref.current.focus();
          }
        }
      }, []),
      allowNextPasswordPrompt = React.useCallback(() => {
        allowNextPasswordPromptRef.current = true;
        dismissBlockedPrompt();
      }, [dismissBlockedPrompt]);
    return {
      xterm: xterm,
      flushEarlyData: flushEarlyData,
      isFlushed: isFlushed,
      isPasswordPromptBlocked: isPasswordPromptBlocked,
      dismissBlockedPrompt: dismissBlockedPrompt,
      allowNextPasswordPrompt: allowNextPasswordPrompt,
    };
  };
  TerminalPane = (props) => {
    var terminalProcess = props.process,
      handleFocus = props.capabilities,
      onFocus = props.onFocus,
      onRequestFocus = props.onRequestFocus,
      onSendToAgent = props.onSendToAgent,
      onSideQuestion = props.onSideQuestion,
      recordError = props.recordError,
      sendToAgentShortcutLabel = props.sendToAgentShortcutLabel,
      sideQuestionShortcutLabel = props.sideQuestionShortcutLabel,
      isMobileLayout = props.isMobileLayout,
      matchesShortcut = props.matchesShortcut,
      predictiveEcho = props.predictiveEcho,
      showCorpPasswordWarning = props.showCorpPasswordWarning;
    props = props.corpSshTunnelHint;
    var ref = React.useRef(null),
      ref2 = React.useRef(null),
      handleInput = React.useCallback((data) => terminalProcess.input(data), [terminalProcess]),
      onPasswordPromptBlocked = React.useCallback(() => {
        announceToScreenReader(
          "Password prompt blocked to prevent a Chrome Password Alert reset.",
          "assertive"
        );
      }, []),
      {
        xterm: xterm,
        flushEarlyData: flushEarlyData,
        isFlushed: isFlushed,
        isPasswordPromptBlocked: isPasswordPromptBlocked,
        dismissBlockedPrompt: dismissBlockedPrompt,
        allowNextPasswordPrompt: allowNextPasswordPrompt,
      } = useXtermInstance(terminalProcess, handleInput, handleFocus, recordError, predictiveEcho, {
        interceptPasswordPrompts: !!showCorpPasswordWarning,
        onPasswordPromptBlocked: onPasswordPromptBlocked,
      }),
      [isTerminalOpened, setIsTerminalOpened] = React.useState(false),
      [hasValidSize, setHasValidSize] = React.useState(false),
      ref3 = React.useRef(null);
    React.useEffect(() => {
      var container = ref.current;
      if (container && xterm) {
        xterm.open(container);
        requestAnimationFrame(() => {
          flushEarlyData();
        });
        setIsTerminalOpened(true);
      }
    }, [xterm, flushEarlyData]);
    React.useEffect(() => {
      if (xterm && hasValidSize) {
        flushEarlyData();
        var pendingSize = ref3.current;
        if (pendingSize) {
          ref3.current = null;
          terminalProcess.resize(pendingSize.cols, pendingSize.rows);
        }
      }
    }, [xterm, hasValidSize, flushEarlyData, terminalProcess]);
    recordError = React.useCallback(
      (cols, rows) => {
        if (cols > 0 && rows > 0) {
          if (isFlushed()) {
            terminalProcess.resize(cols, rows);
          } else {
            ref3.current = {
              cols: cols,
              rows: rows,
            };
          }
          setHasValidSize(true);
        }
      },
      [terminalProcess, isFlushed]
    );
    handleFocus.useAutoResize(xterm, ref.current, recordError);
    var {
      selection: selection,
      setSelection: setSelection,
      handleMouseUp: handleMouseUp,
      handleSendToAgent: handleSendToAgent,
      handleSideQuestion: handleSideQuestion,
    } = useTerminalSelectionActions(
      xterm,
      terminalProcess,
      ref,
      matchesShortcut,
      onSendToAgent,
      onSideQuestion
    );
    handleFocus = React.useCallback(() => {
      onFocus?.(terminalProcess.terminalId);
    }, [onFocus, terminalProcess.terminalId]);
    useTerminalFocusRequest(
      terminalProcess.terminalId,
      isTerminalOpened && !isPasswordPromptBlocked ? xterm : null,
      onRequestFocus
    );
    var context = React.useContext(TerminalStoreContext);
    React.useEffect(() => {
      if (context && isTerminalOpened && xterm)
        return registerTerminalFocusHandler(context, terminalProcess.terminalId, () => {
          xterm.focus();
        });
    }, [context, isTerminalOpened, xterm, terminalProcess.terminalId]);
    React.useEffect(() => {
      if (isPasswordPromptBlocked && typeof document !== "undefined" && document.hasFocus()) {
        ref2.current?.focus();
      }
    }, [isPasswordPromptBlocked]);
    return (
      <div
        data-testid="terminal-active"
        className="w-full h-full relative px-3 py-2"
        onFocus={handleFocus}
        onMouseUp={handleMouseUp}
      >
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <LoadingSpinner size={40} />
        </div>
        <div className="w-full h-full relative" ref={ref} />
        {isPasswordPromptBlocked && (
          <div
            data-testid="terminal-password-prompt-blocked"
            role="alert"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.stopPropagation();
                dismissBlockedPrompt();
              }
            }}
            className="absolute inset-x-3 top-2 z-20 rounded-lg border border-amber-500/40 bg-card p-3 shadow-lg flex flex-col gap-2 text-sm text-foreground"
          >
            <div className="flex items-start gap-2">
              <SymbolIcon name="warning" size={16} className="text-amber-500 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="font-semibold text-foreground">Password Prompt Blocked</div>
                <p className="text-muted-foreground leading-relaxed">
                  Entering your corp password in the web terminal triggers a Chrome Password Alert
                  (Watchword) forced password reset, so this prompt was automatically cancelled.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {"For corp passwords (such as "}
                  <code>sudo</code>
                  {" or"} <code>gcert</code>), use an external SSH session
                  {props && (
                    <>
                      {" "}
                      {"or "}
                      {props.name}
                      {" ("}
                      <code>{props.shortlink}</code>)
                    </>
                  )}
                  . For non-corp passwords or SSH passphrases, allow the next prompt and re-run your
                  command.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 pl-6">
              <button
                type="button"
                data-testid="terminal-allow-non-corp-password"
                onClick={allowNextPasswordPrompt}
                className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-medium hover:bg-secondary/80 transition-colors"
              >
                Allow Next Non-Corp Prompt
              </button>
              <button
                ref={ref2}
                type="button"
                data-testid="terminal-dismiss-password-warning"
                onClick={dismissBlockedPrompt}
                className="px-2.5 py-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
        <TerminalSelectionPopup
          containerRef={ref}
          selection={selection}
          onDismiss={() => setSelection(null)}
          onSendToAgent={handleSendToAgent}
          onSideQuestion={onSideQuestion && selection?.text.trim() ? handleSideQuestion : undefined}
          shortcutLabel={sendToAgentShortcutLabel}
          sideQuestionShortcutLabel={sideQuestionShortcutLabel}
          isMobileLayout={isMobileLayout}
        />
      </div>
    );
  };
  TerminalSplitContainer = ({
    terminals: terminals,
    activeTerminal: activeTerminal,
    capabilities: capabilities,
    setActiveTerminalId: setActiveTerminalId,
    onSendToAgent: onSendToAgent,
    onSideQuestion: onSideQuestion,
    recordError: recordError,
    sendToAgentShortcutLabel: sendToAgentShortcutLabel,
    sideQuestionShortcutLabel: sideQuestionShortcutLabel,
  }) => {
    var terminalSplitGroups = useTerminalSplitGroups(),
      isMobileLayout = useIsMobileLayout(),
      matchesShortcut = useShortcutMatcher(),
      terminalFeature = useFeatureManager().get("terminalFeature"),
      predictiveEcho = terminalFeature?.predictiveEcho ?? false,
      showCorpPasswordWarning = terminalFeature?.showCorpPasswordWarning ?? false,
      corpTerminalSshTunnelHint = useBuildBindings()?.corpHost?.corpTerminalSshTunnelHint,
      splitGroup = terminalSplitGroups.get(activeTerminal.terminalId),
      paneTerminals = React.useMemo(() => {
        if (isMobileLayout || !splitGroup) return [activeTerminal];
        var groupTerminals = terminals.filter(
          (item) => terminalSplitGroups.get(item.terminalId) === splitGroup
        );
        return groupTerminals.length > 0 ? groupTerminals : [activeTerminal];
      }, [activeTerminal, terminals, terminalSplitGroups, splitGroup, isMobileLayout]);
    terminalFeature = React.useMemo(
      () => paneTerminals.map((item) => item.terminalId),
      [paneTerminals]
    );
    var {
        containerRef: containerRef,
        paneSizePcts: paneSizePcts,
        handleDividerPointerDown: handleDividerPointerDown,
        resizePaneBy: resizePaneBy,
      } = useTerminalSplitPaneSizes(terminalFeature, splitGroup),
      focusRequestEmitter = React.useMemo(() => new Emitter3(), []);
    React.useEffect(
      () => () => {
        focusRequestEmitter.dispose();
      },
      [focusRequestEmitter]
    );
    React.useEffect(() => {
      focusRequestEmitter.fire(activeTerminal.terminalId);
    }, [focusRequestEmitter, activeTerminal.terminalId]);
    return (
      <div
        ref={containerRef}
        data-testid="terminal-split-container"
        className="flex flex-row w-full h-full min-w-0 min-h-0"
      >
        {paneTerminals.map((item, index) => {
          var isActive = item.terminalId === activeTerminal.terminalId,
            isSplit = paneTerminals.length > 1;
          return (
            <React.Fragment key={item.terminalId}>
              {index > 0 && (
                <div
                  data-testid={`terminal-split-divider-${index - 1}`}
                  role="separator"
                  aria-orientation="vertical"
                  aria-label="Resize terminal panes"
                  aria-valuenow={Math.round(paneSizePcts[index - 1])}
                  aria-valuemin={10}
                  aria-valuemax={90}
                  tabIndex={0}
                  className="relative w-px shrink-0 cursor-col-resize bg-border hover:bg-primary/60 active:bg-primary focus-visible:bg-primary transition-colors"
                  onPointerDown={(event) => {
                    handleDividerPointerDown(index - 1, event);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                      event.preventDefault();
                      resizePaneBy(index - 1, event.key === "ArrowLeft" ? -2 : 2);
                    }
                  }}
                >
                  <div className="absolute inset-y-0 -left-1 -right-1 cursor-col-resize" />
                </div>
              )}
              <div
                data-testid={`terminal-pane-${item.terminalId}`}
                data-active={isActive ? "true" : "false"}
                style={
                  isSplit
                    ? {
                        flexBasis: `${paneSizePcts[index]}%`,
                        flexGrow: 0,
                        flexShrink: 1,
                      }
                    : undefined
                }
                className={joinClassNames(
                  "relative min-w-0 h-full overflow-hidden",
                  !isSplit && "flex-1",
                  isSplit && isActive && "ring-1 ring-inset ring-primary/50"
                )}
                onFocusCapture={() => {
                  setActiveTerminalId(item.terminalId);
                }}
              >
                <TerminalPane
                  key={item.terminalId}
                  process={item}
                  capabilities={capabilities}
                  onRequestFocus={focusRequestEmitter.event}
                  onFocus={() => {
                    setActiveTerminalId(item.terminalId);
                  }}
                  onSendToAgent={onSendToAgent}
                  onSideQuestion={onSideQuestion}
                  recordError={recordError}
                  sendToAgentShortcutLabel={sendToAgentShortcutLabel}
                  sideQuestionShortcutLabel={sideQuestionShortcutLabel}
                  isMobileLayout={isMobileLayout}
                  matchesShortcut={matchesShortcut}
                  predictiveEcho={predictiveEcho}
                  showCorpPasswordWarning={showCorpPasswordWarning}
                  corpSshTunnelHint={corpTerminalSshTunnelHint}
                />
              </div>
            </React.Fragment>
          );
        })}
      </div>
    );
  };
  TerminalPanel = ({ inputs: inputs, isSidebarOpen: isSidebarOpen }) => {
    var conversationId = inputs.conversationId,
      splitGroups = inputs.activeTerminalUuid;
    inputs = useFeatureManager().get("terminalFeature");
    var handleSplit = useLsTerminalBackend(),
      { logEvent: logEvent } = useLogEvent(),
      recordError = useRecordError(),
      sendToAgentShortcutLabel = useKeybindingLabel("terminal.sendSelectionToAgent"),
      dispatch = useDispatch(),
      panelScope = usePanelScope(),
      CorpHost = React.useCallback(() => {
        if (panelScope) {
          dispatch(
            clearTerminalSelectionRequest({
              panelScope: panelScope,
            })
          );
        }
      }, [dispatch, panelScope]),
      {
        terminals: terminals,
        activeTerminal: activeTerminal,
        groupedTerminals: groupedTerminals,
        scope: scope,
        isCreating: isCreating,
        splitTerminal: splitTerminal,
        deleteTerminal: deleteTerminal,
        setActiveTerminalId: setActiveTerminalId,
      } = useTerminalPanelState(conversationId, splitGroups, handleSplit, CorpHost);
    splitGroups = useTerminalSplitGroups();
    handleSplit = React.useCallback(
      (B) => {
        splitTerminal(B);
      },
      [splitTerminal]
    );
    var isMobileLayout = useIsMobileLayout();
    CorpHost = useSelector((state) =>
      panelScope
        ? isSidePanelModeSidebarOpen(
            getSidePanelPane(state.sidePanel, panelScope),
            "terminalView",
            state,
            isMobileLayout
          )
        : false
    );
    isSidebarOpen = isSidebarOpen ?? CorpHost;
    CorpHost = useBuildBindings()?.corpHost;
    var isNonCorpTerminalBlocked = !!CorpHost?.isNonCorpTerminalBlocked(
        inputs?.restrictToCorpDomain
      ),
      handleSendToAgent = React.useCallback(
        (textLength) => {
          logEvent(analyticsEvents.TERMINAL_SELECTION_SENT_TO_AGENT, {
            extra: {
              conversationId: conversationId,
              terminalId: activeTerminal?.terminalId ?? "",
              text_length: String(textLength),
            },
          });
        },
        [logEvent, conversationId, activeTerminal?.terminalId]
      );
    return (
      <div className="flex flex-col w-full h-full min-h-0 min-w-0 overflow-hidden">
        {isNonCorpTerminalBlocked && CorpHost ? (
          <CorpHost.TerminalNonCorpBlocked />
        ) : (
          <InTabSidebarLayout
            isSidebarOpen={isSidebarOpen}
            mainContent={
              <div
                data-testid="terminal-surface"
                className="w-full h-full relative overflow-hidden"
              >
                {inputs && activeTerminal && (
                  <TerminalSplitContainer
                    terminals={terminals}
                    activeTerminal={activeTerminal}
                    capabilities={inputs.terminalCapabilities}
                    setActiveTerminalId={setActiveTerminalId}
                    onSendToAgent={handleSendToAgent}
                    recordError={recordError}
                    sendToAgentShortcutLabel={sendToAgentShortcutLabel}
                  />
                )}
                {terminals.length === 0 && !isCreating && (
                  <div
                    data-testid="terminal-empty"
                    className="flex items-center justify-center h-full opacity-50"
                  >
                    No active terminals. Click + to create one.
                  </div>
                )}
                {terminals.length === 0 && isCreating && (
                  <div
                    data-testid="terminal-creating"
                    className="flex items-center justify-center h-full opacity-50"
                  >
                    Creating terminal...
                  </div>
                )}
              </div>
            }
            sidebarContent={
              <TerminalSidebar
                scope={scope}
                terminals={terminals}
                groupedTerminals={groupedTerminals}
                activeTerminal={activeTerminal}
                splitGroups={splitGroups}
                setActiveTerminalId={setActiveTerminalId}
                deleteTerminal={deleteTerminal}
                onSplit={handleSplit}
              />
            }
          />
        )}
      </div>
    );
  };
  TerminalTabIcon = ({ size: size, className: className }) => (
    <TerminalSquareIcon width={size} height={size} className={className} />
  );
  McpAppSlotsContext = React.createContext(null);
  McpAppFrameProvider = ({ children: children }) => {
    var ref = React.useRef({}),
      ref2 = React.useRef({}),
      ref3 = React.useRef([]),
      [frameState, setFrameState] = React.useState({
        placeholders: {},
        entries: {},
      }),
      syncState = React.useCallback(() => {
        setFrameState({
          placeholders: {
            ...ref.current,
          },
          entries: {
            ...ref2.current,
          },
        });
      }, []),
      deleteFrame = React.useCallback((frameKey) => {
        delete ref.current[frameKey];
        delete ref2.current[frameKey];
        ref3.current = ref3.current.filter((item) => item !== frameKey);
      }, []),
      pruneInactiveFrames = React.useCallback(() => {
        var inactiveKeys = ref3.current.filter((item) => ref.current[item] === null);
        inactiveKeys = inactiveKeys.slice(0, Math.max(0, inactiveKeys.length - 5));
        for (let key of inactiveKeys) deleteFrame(key);
        return inactiveKeys.length > 0;
      }, [deleteFrame]),
      registerPlaceholder = React.useCallback(
        (entry, element) => {
          var mcpAppFrameKey = getMcpAppFrameKey(entry),
            placeholders = ref.current;
          if (element === null) {
            if (!(mcpAppFrameKey in placeholders) || placeholders[mcpAppFrameKey] === null) return;
            placeholders[mcpAppFrameKey] = null;
          } else {
            if (placeholders[mcpAppFrameKey] === element) return;
            placeholders[mcpAppFrameKey] = element;
            ref2.current[mcpAppFrameKey] = entry;
          }
          ref3.current = [
            ...ref3.current.filter((item) => item !== mcpAppFrameKey),
            mcpAppFrameKey,
          ];
          if (element !== null) {
            pruneInactiveFrames();
          }
          syncState();
        },
        [pruneInactiveFrames, syncState]
      );
    React.useEffect(() => {
      if (pruneInactiveFrames()) {
        syncState();
      }
    }, [frameState, pruneInactiveFrames, syncState]);
    var removeFrame = React.useCallback(
        (frameKey) => {
          if (frameKey in ref.current) {
            deleteFrame(frameKey);
            syncState();
          }
        },
        [deleteFrame, syncState]
      ),
      value = React.useMemo(
        () => ({
          ...frameState,
          registerPlaceholder: registerPlaceholder,
          removeFrame: removeFrame,
        }),
        [frameState, registerPlaceholder, removeFrame]
      );
    return <McpAppSlotsContext.Provider value={value}>{children}</McpAppSlotsContext.Provider>;
  };
  McpAppSlot = ({ entry: entry, children: children }) => {
    var context = React.useContext(McpAppSlotsContext),
      registerPlaceholder = context?.registerPlaceholder,
      ref = React.useCallback(
        (element) => {
          registerPlaceholder?.(entry, element);
        },
        [registerPlaceholder, entry]
      );
    return context ? (
      <div ref={ref} className="w-full h-full flex-1 min-h-0" data-testid="mcp-app-slot" />
    ) : (
      <>{children}</>
    );
  };
  AuxPaneMcpAppSlot = ({ panelScope: panelScope, tabId: tabId, children: children }) => {
    var entry = getMcpAppFrameKey({
      kind: "auxPaneTab",
      panelScope: panelScope,
      tabId: tabId,
    });
    entry = React.useMemo(
      () => ({
        kind: "auxPaneTab",
        panelScope: panelScope,
        tabId: tabId,
      }),
      [entry]
    );
    return <McpAppSlot entry={entry}>{children}</McpAppSlot>;
  };
  GlobalMcpAppSlot = ({
    serverName: serverName,
    toolName: toolName,
    resourceUri: resourceUri,
    children: children,
  }) => {
    var entry = React.useMemo(
      () => ({
        kind: "global",
        serverName: serverName,
        toolName: toolName,
        resourceUri: resourceUri,
      }),
      [serverName, toolName, resourceUri]
    );
    return <McpAppSlot entry={entry}>{children}</McpAppSlot>;
  };
  SidecarIframeView2 = ({
    sidecarId: sidecarId,
    path: path,
    queryParams: queryParams,
    conversationScoped = true,
    autoFocus = false,
    urlSync: urlSync,
  }) => {
    var sidecarView = useSidecarViews().find(
        (item) => item.sidecarId === sidecarId && item.path === path
      ),
      {
        registerPlaceholder: registerPlaceholder,
        setIframeSrc: setIframeSrc,
        requestIframeFocus: requestIframeFocus,
        setUrlSyncEntry: setUrlSyncEntry,
      } = React.useContext(SidecarIframeActionsContext),
      connectionStatus = useFeatureManager().get("extensibility");
    connectionStatus = useObservableState(connectionStatus?.connectionStatusProvider);
    var ref = useActiveCascadeId(),
      conversationId = conversationScoped ? ref : undefined,
      iframeUrl = React.useMemo(
        () => appendConversationIdParam(sidecarView?.url || "", conversationId),
        [sidecarView?.url, conversationId]
      ),
      iframeSrc = React.useMemo(
        () => appendMissingQueryParams(iframeUrl, queryParams),
        [iframeUrl, queryParams]
      );
    React.useLayoutEffect(() => {
      if (sidecarView?.url && queryParams) {
        setIframeSrc(iframeUrl, iframeSrc);
      }
    }, [sidecarView?.url, iframeUrl, queryParams, iframeSrc, setIframeSrc]);
    var isReady =
      !!sidecarView?.url &&
      sidecarView.status !== cortexPb.SidecarStatus.STARTING &&
      sidecarView.status !== cortexPb.SidecarStatus.ERRORED;
    React.useEffect(() => {
      if (autoFocus && isReady) {
        requestIframeFocus(iframeUrl);
      }
    }, [autoFocus, isReady, iframeUrl, requestIframeFocus]);
    React.useLayoutEffect(() => {
      if (sidecarView?.url && !conversationScoped && urlSync) {
        setUrlSyncEntry(iframeUrl, urlSync);
        return () => setUrlSyncEntry(iframeUrl, null);
      }
    }, [sidecarView?.url, conversationScoped, urlSync, iframeUrl, setUrlSyncEntry]);
    ref = React.useCallback(
      (element) => {
        registerPlaceholder(iframeUrl, element);
      },
      [iframeUrl, registerPlaceholder]
    );
    return sidecarView ? (
      sidecarView.status !== cortexPb.SidecarStatus.STARTING && sidecarView.url ? (
        sidecarView.status === cortexPb.SidecarStatus.ERRORED ? (
          <div className="p-4 text-red-500 flex flex-col gap-2">
            <div>Encountered an error while running the plugin.</div>
            {sidecarView.lastError && (
              <pre className="bg-gray-500/10 p-2 rounded text-sm overflow-auto max-h-[200px] whitespace-pre-wrap">
                {sidecarView.lastError}
              </pre>
            )}
          </div>
        ) : (
          <div ref={ref} className="w-full h-full flex-1 min-h-0" />
        )
      ) : (
        <CenteredLoadingSpinner />
      )
    ) : connectionStatus ? (
      <div className="p-4 text-red-500">UI view does not exist.</div>
    ) : (
      <CenteredLoadingSpinner />
    );
  };
  useCustomSidePanel = (a, b) => {
    var inputs = useSelector((state) => selectSidePanelCustomView(state, a, b)),
      descriptor = useFeatureManager().get("customSidePanels");
    if (!inputs) return null;
    descriptor = descriptor?.get(inputs.customPaneKey);
    if (!descriptor) return null;
    inputs = descriptor.fromString(inputs.serializedInputs || "{}");
    return {
      descriptor: descriptor,
      inputs: inputs,
    };
  };
  FileExplorerHeaderActions = ({ panelScope: panelScope }) => {
    var dispatch = useDispatch(),
      handleClick = React.useCallback(() => {
        dispatch(
          refreshFileTree({
            panelScope: panelScope,
          })
        );
      }, [dispatch, panelScope]);
    return (
      <>
        <HeaderButtonIcon
          iconName="refresh"
          onClick={handleClick}
          dataTooltipId="file-explorer-refresh-tooltip"
          dataTestId="file-explorer-refresh"
          aria-label="Refresh"
        />
        <CompactTooltipBaseUi id="file-explorer-refresh-tooltip" place="bottom-end">
          Refresh
        </CompactTooltipBaseUi>
      </>
    );
  };
  sidePanelViewRegistry = {
    none: {
      Content: () => null,
      hasSidebar: false,
      accessibilityLabel: "Side Panel",
      getTabId: () => "none",
      getTabTitle: () => "",
      getTabIcon: () => "folder",
    },
    overview: {
      Content: ({ tab: tab }) => {
        tab = tab?.content;
        return (
          <OverviewPanelContent
            cascadeId={tab?.type === "overview" ? tab.overview.cascadeId : undefined}
          />
        );
      },
      hasSidebar: false,
      accessibilityLabel: "Overview",
      getTabId: () => "overview",
      getTabTitle: () => "Overview",
      getTabIcon: () => "article",
    },
    fileView: {
      Content: ({ panelScope: panelScope, tabId: tabId }) =>
        useSelector((state) => selectFileViewState(state, panelScope, tabId))?.showDiff ? (
          <FileDiffPaneContent panelScope={panelScope} />
        ) : (
          <FileViewPaneContent panelScope={panelScope} tabId={tabId} />
        ),
      hasSidebar: true,
      Sidebar: Sidebar,
      HeaderTitle: HeaderTitle,
      HeaderActions: ({ panelScope: panelScope, tabId: tabId }) => {
        var { mainActions: mainActions, overflowActions: overflowActions } =
          useFileViewerHeaderActions(panelScope, tabId);
        return (
          <>
            <FilePreviewModeToggle panelScope={panelScope} tabId={tabId} />
            <HeaderActionButtons mainActions={mainActions} overflowActions={overflowActions} />
          </>
        );
      },
      accessibilityLabel: "File Viewer",
      getTabId: (tabContent) =>
        tabContent.type === "fileView" ? `file__${tabContent.fileView.fileUri}` : "file",
      getTabTitle: (tabContent) => {
        if (tabContent.type !== "fileView") return "File";
        var pathBasename = getPathBasename(tabContent.fileView.fileUri) || "File";
        tabContent = tabContent.fileView;
        return tabContent.showDiff && tabContent.diffSource
          ? `${pathBasename} (${formatDiffSourceLabel(tabContent.diffSource)})`
          : pathBasename;
      },
      getTabIcon: (tabContent) =>
        getFileTabIcon(tabContent.type === "fileView" ? tabContent.fileView.fileUri : ""),
      shouldTruncate: true,
    },
    directoryView: {
      Content: ({ panelScope: panelScope, tabId: tabId }) => {
        var mainContent = useSelector(
            (state) =>
              selectSidePanelTabContent2(state, panelScope, "directoryView", tabId)?.directoryView
          ),
          isMobileLayout = useIsMobileLayout(),
          isSidebarOpen = useSelector((state) =>
            panelScope
              ? isSidePanelModeSidebarOpen(
                  getSidePanelPane(state.sidePanel, panelScope),
                  "directoryView",
                  state,
                  isMobileLayout
                )
              : false
          ),
          title = useFeatureManager().get("productCopy")?.fileTreeTitle;
        if (!mainContent) return null;
        mainContent = (
          <DirectoryViewer
            directoryUri={mainContent.directoryUri}
            cascadeId={panelScope.kind === "cascadeId" ? panelScope.cascadeId : undefined}
            tabId={tabId}
          />
        );
        title = <Sidebar panelScope={panelScope} title={title} />;
        return (
          <InTabSidebarLayout
            mainContent={mainContent}
            sidebarContent={title}
            isSidebarOpen={isSidebarOpen}
          />
        );
      },
      hasSidebar: true,
      Sidebar: Sidebar,
      HeaderTitle: HeaderTitle3,
      HeaderActions: ({ panelScope: panelScope, tabId: tabId }) => {
        var { mainActions: mainActions, overflowActions: overflowActions } =
          useDirectoryViewHeaderActions(panelScope, tabId);
        return <HeaderActionButtons mainActions={mainActions} overflowActions={overflowActions} />;
      },
      accessibilityLabel: "Directory Viewer",
      getTabId: (tabContent) =>
        tabContent.type === "directoryView"
          ? `directory__${tabContent.directoryView.directoryUri}`
          : "directory",
      getTabTitle: (tabContent) =>
        tabContent.type !== "directoryView"
          ? "Directory"
          : getPathBasename(tabContent.directoryView.directoryUri) || "Directory",
      getTabIcon: () => "folder",
      shouldTruncate: true,
    },
    virtualFileView: {
      Content: ({ panelScope: panelScope }) => {
        var selector = useSelector(
          (state) =>
            selectSidePanelTabContent2(state, panelScope, "virtualFileView")?.virtualFileView
        );
        return selector ? <VirtualFileViewer contents={selector.contents} /> : null;
      },
      hasSidebar: false,
      HeaderTitle: HeaderTitle,
      accessibilityLabel: "Virtual File Viewer",
      getTabId: (tabContent) =>
        tabContent.type === "virtualFileView"
          ? `virtual__${tabContent.virtualFileView.contents.substring(0, 10)}`
          : "virtual",
      getTabTitle: () => "Virtual File",
      getTabIcon: () => "description",
    },
    artifactView: {
      Content: ({ panelScope: panelScope, tabId: tabId }) => {
        var sidePanelArtifactViewState = useSelector(
            (state) =>
              selectSidePanelTabContent2(state, panelScope, "artifactView", tabId)?.artifactView
          ),
          isMobileLayout = useIsMobileLayout(),
          isSidebarOpen = useSelector((state) =>
            panelScope
              ? isSidePanelModeSidebarOpen(
                  getSidePanelPane(state.sidePanel, panelScope),
                  "artifactView",
                  state,
                  isMobileLayout
                )
              : false
          );
        if (!sidePanelArtifactViewState) return null;
        var cascadeId =
          sidePanelArtifactViewState.cascadeId ||
          (panelScope.kind === "cascadeId" ? panelScope.cascadeId : undefined);
        sidePanelArtifactViewState = (
          <SidePanelArtifactView
            sidePanelArtifactViewState={sidePanelArtifactViewState}
            artifactViewType="manager-mainContent"
          />
        );
        cascadeId = (
          <div className="flex flex-col gap-4 overflow-y-auto h-full bg-background py-2">
            <DocumentsSection collapsible showCountBadge cascadeId={cascadeId} />
            <SidebarArtifactsSection cascadeId={cascadeId} />
          </div>
        );
        return (
          <InTabSidebarLayout
            mainContent={sidePanelArtifactViewState}
            sidebarContent={cascadeId}
            isSidebarOpen={isSidebarOpen}
          />
        );
      },
      hasSidebar: true,
      HeaderTitle: HeaderTitle4,
      HeaderActions: ({ panelScope: panelScope, tabId: tabId }) => {
        ({ actions: panelScope } = useArtifactViewHeader(panelScope, tabId));
        return (
          <HeaderActionButtons
            mainActions={panelScope.mainActions}
            overflowActions={panelScope.overflowActions}
          />
        );
      },
      accessibilityLabel: "Artifact Viewer",
      getTabId: (tabContent) =>
        tabContent.type === "artifactView"
          ? `artifact__${tabContent.artifactView.artifact.sourceUri}`
          : "artifact",
      getTabTitle: (tabContent) =>
        tabContent.type === "artifactView"
          ? createArtifactRef(tabContent.artifactView.artifact.sourceUri).displayName || "Artifact"
          : "Artifact",
      getTabIcon: (tabContent) =>
        tabContent.type === "artifactView"
          ? getArtifactTabIcon(tabContent.artifactView.artifact.sourceUri)
          : "docs",
      shouldTruncate: true,
    },
    reviewChangesView: {
      Content: ({ panelScope: panelScope, tabId: tabId }) => {
        var selector = useSelector((state) => selectReviewChangesState(state, panelScope));
        return selector ? (
          <ReviewChangesPanel paneId={tabId} cascadeId={selector.cascadeId} />
        ) : null;
      },
      hasSidebar: true,
      HeaderTitle: ({ tabId: tabId }) => <ReviewChangesHeaderTitle paneId={tabId} />,
      HeaderActions: ({ panelScope: panelScope, tabId: tabId }) => {
        var { mainActions: mainActions, overflowActions: overflowActions } =
          useReviewChangesHeaderActions(panelScope, tabId);
        tabId = useSelector((state) => selectReviewChangesState(state, panelScope))?.cascadeId;
        var currentWorkspaceUri = useCurrentWorkspaceUri(tabId),
          parentConfig = useCascadeConfig(tabId, {
            orchestratorModels: false,
          });
        return (
          <>
            <VcsPrimaryAction
              workspaceUri={currentWorkspaceUri?.toString()}
              cascadeId={tabId}
              parentConfig={parentConfig}
            />
            <HeaderActionButtons mainActions={mainActions} overflowActions={overflowActions} />
          </>
        );
      },
      accessibilityLabel: "Review",
      getTabId: () => "review",
      getTabTitle: () => "Review",
      getTabIcon: () => "difference",
      shouldTruncate: true,
    },
    browserSubagentView: {
      Content: ({ panelScope: panelScope }) => {
        var viewState = useSelector(
          (state) =>
            selectSidePanelTabContent2(state, panelScope, "browserSubagentView")
              ?.browserSubagentView
        );
        return viewState ? <BrowserSubagentView viewState={viewState} /> : null;
      },
      hasSidebar: false,
      HeaderTitle: HeaderTitle5,
      accessibilityLabel: "Browser Subagent Viewer",
      getTabId: (tabContent) =>
        tabContent.type === "browserSubagentView"
          ? `subagent__${tabContent.browserSubagentView.subtrajectoryId}`
          : "subagent",
      getTabTitle: (tabContent) =>
        tabContent.type === "browserSubagentView"
          ? tabContent.browserSubagentView.taskName || "Browser Task"
          : "Browser Task",
      getTabIcon: () => "chrome_product",
      shouldTruncate: true,
    },
    backgroundTaskView: {
      Content: ({ panelScope: panelScope }) => {
        var sidebarContent = useSelector(
            (state) =>
              selectSidePanelTabContent2(state, panelScope, "backgroundTaskView")
                ?.backgroundTaskView
          ),
          isMobileLayout = useIsMobileLayout(),
          isSidebarOpen = useSelector((state) =>
            panelScope
              ? isSidePanelModeSidebarOpen(
                  getSidePanelPane(state.sidePanel, panelScope),
                  "backgroundTaskView",
                  state,
                  isMobileLayout
                )
              : false
          );
        if (!sidebarContent) return null;
        var mainContent = (
          <BackgroundTaskOutputView
            cascadeId={sidebarContent.cascadeId}
            taskId={sidebarContent.taskId}
            overrideCommandText={sidebarContent.commandText}
            overrideLogUri={sidebarContent.logUri}
          />
        );
        sidebarContent = (
          <div className="flex flex-col gap-px overflow-y-auto h-full bg-background py-2">
            <BackgroundTasksSection cascadeId={sidebarContent.cascadeId} />
          </div>
        );
        return (
          <InTabSidebarLayout
            mainContent={mainContent}
            sidebarContent={sidebarContent}
            isSidebarOpen={isSidebarOpen}
          />
        );
      },
      hasSidebar: true,
      HeaderTitle: ({ tabId: tabId }) => <BackgroundTaskHeaderTitle paneId={tabId} />,
      accessibilityLabel: "Background Task Output",
      getTabId: (tabContent) =>
        tabContent.type === "backgroundTaskView"
          ? `bgtask__${tabContent.backgroundTaskView.taskId}`
          : "bgtask",
      getTabTitle: (tabContent) =>
        tabContent.type === "backgroundTaskView"
          ? tabContent.backgroundTaskView.commandText || "Background Task Output"
          : "Background Task Output",
      getTabIcon: (DefaultIcon) => {
        if (DefaultIcon.type !== "backgroundTaskView") {
          DefaultIcon = (props) => <TerminalSquareIcon width={props.size} height={props.size} />;
          DefaultIcon.displayName = "DefaultIcon";
          return DefaultIcon;
        }
        DefaultIcon = DefaultIcon.backgroundTaskView;
        var cascadeId = DefaultIcon.cascadeId,
          taskId = DefaultIcon.taskId;
        DefaultIcon = (props) => {
          var agentState = useAgentStateProvider(cascadeId),
            taskSelector = React.useMemo(
              () => ({
                selector: (state) => findBackgroundTaskById(state, taskId),
                equalityFn: equalityFn,
              }),
              []
            );
          agentState = useObservableSelector(agentState, taskSelector);
          agentState = getGenericStepRenderInfo(agentState?.step)?.icon;
          taskSelector = !!agentState && SYMBOL_ICON_NAMES.includes(agentState);
          return (
            <SymbolOrTerminalIcon name={taskSelector ? agentState : "terminal"} size={props.size} />
          );
        };
        DefaultIcon.displayName = "TaskIcon";
        return DefaultIcon;
      },
      shouldTruncate: true,
    },
    customView: {
      Content: ({ panelScope: PanelScope, tabId: tabId }) =>
        (PanelScope = useCustomSidePanel(PanelScope, tabId)) ? (
          <PanelScope.descriptor.Content paneId={tabId} inputs={PanelScope.inputs} />
        ) : null,
      hasSidebar: (tabContent, customSidePanels) => {
        if (tabContent.type !== "customView") return false;
        tabContent = tabContent.customView.customPaneKey;
        return customSidePanels?.get(tabContent)?.hasSidebar === true;
      },
      HeaderTitle: ({ panelScope: PanelScope, tabId: tabId }) =>
        (PanelScope = useCustomSidePanel(PanelScope, tabId)) ? (
          <PanelScope.descriptor.MainHeader paneId={tabId} inputs={PanelScope.inputs} />
        ) : null,
      HeaderActions: ({ panelScope: panelScope, tabId: tabId }) => {
        panelScope = useCustomSidePanel(panelScope, tabId);
        if (!panelScope) return null;
        var ExtraHeader = panelScope.descriptor.ExtraHeader;
        return ExtraHeader
          ? React.createElement(ExtraHeader, {
              paneId: tabId,
              inputs: panelScope.inputs,
            })
          : null;
      },
      accessibilityLabel: "Custom View",
      getTabId: (tabContent) =>
        tabContent.type !== "customView"
          ? "custom"
          : `custom__${tabContent.customView.customPaneKey}`,
      getTabTitle: (tabContent, customSidePanels) => {
        if (tabContent.type !== "customView") return "Custom View";
        var customPaneKey = tabContent.customView.customPaneKey;
        customSidePanels = customSidePanels?.get(customPaneKey);
        return customSidePanels?.title
          ? typeof customSidePanels.title === "function"
            ? customSidePanels.title(
                tabContent.customView.serializedInputs
                  ? JSON.parse(tabContent.customView.serializedInputs)
                  : {}
              )
            : customSidePanels.title
          : "Custom View";
      },
      getTabIcon: (tabContent, customSidePanels) => {
        if (tabContent.type !== "customView") return "folder";
        var customPaneKey = tabContent.customView.customPaneKey;
        customSidePanels = customSidePanels?.get(customPaneKey);
        return customSidePanels?.getIcon
          ? ((tabContent = customSidePanels.fromString(
              tabContent.customView.serializedInputs || "{}"
            )),
            customSidePanels.getIcon(tabContent) || customSidePanels.icon || "folder")
          : customSidePanels?.icon || "folder";
      },
      shouldTruncate: true,
    },
    sidecarView: {
      Content: ({ panelScope: panelScope, tabId: tabId }) => {
        var selector = useSelector(
          (state) =>
            selectSidePanelTabContent2(state, panelScope, "sidecarView", tabId)?.sidecarView
        );
        return selector ? (
          <SidecarIframeView2
            sidecarId={selector.sidecarId}
            path={selector.path}
            queryParams={selector.queryParams}
          />
        ) : null;
      },
      hasSidebar: false,
      accessibilityLabel: "Sidecar View",
      getTabId: (tabContent) =>
        tabContent.type !== "sidecarView"
          ? "sidecar"
          : `sidecar__${tabContent.sidecarView.sidecarId}__${tabContent.sidecarView.path}`,
      getTabTitle: (tabContent) =>
        tabContent.type !== "sidecarView"
          ? "Sidecar View"
          : tabContent.sidecarView.title || "Sidecar View",
      getTabIcon: (tabContent) =>
        tabContent.type !== "sidecarView"
          ? "extension"
          : getSidecarTabIcon(tabContent.sidecarView.sidecarId),
      shouldTruncate: true,
    },
    mcpAppView: {
      Content: ({ panelScope: panelScope, tabId: tabId }) => {
        var dispatch = useDispatch(),
          view = useSelector(
            (state) =>
              selectSidePanelTabContent2(state, panelScope, "mcpAppView", tabId)?.mcpAppView
          ),
          handleLaunched = React.useCallback(
            (invocation) => {
              dispatch(
                setMcpAppInvocation({
                  panelScope: panelScope,
                  tabId: tabId,
                  invocation: invocation,
                })
              );
            },
            [dispatch, panelScope, tabId]
          );
        return view ? (
          <AuxPaneMcpAppSlot panelScope={panelScope} tabId={tabId}>
            <McpAppView
              view={view}
              cascadeId={panelScope.kind === "cascadeId" ? panelScope.cascadeId : undefined}
              onLaunched={handleLaunched}
            />
          </AuxPaneMcpAppSlot>
        ) : null;
      },
      hasSidebar: false,
      accessibilityLabel: "MCP App",
      getTabId: (tabContent) =>
        tabContent.type !== "mcpAppView"
          ? "mcp_app"
          : getMcpAppTabId(tabContent.mcpAppView.serverName, tabContent.mcpAppView.toolName),
      getTabTitle: (tabContent) =>
        tabContent.type !== "mcpAppView"
          ? "MCP App"
          : tabContent.mcpAppView.title || tabContent.mcpAppView.toolName,
      getTabIcon: () => "extension",
      shouldTruncate: true,
    },
    fileExplorerView: {
      Content: ({ panelScope: panelScope }) => <FileExplorerPanelView panelScope={panelScope} />,
      hasSidebar: false,
      HeaderActions: ({ panelScope: panelScope }) => (
        <FileExplorerHeaderActions panelScope={panelScope} />
      ),
      accessibilityLabel: "Workspace File Explorer",
      getTabId: () => "fileExplorer",
      getTabTitle: () => "Files",
      getTabIcon: () => "folder",
    },
    terminalView: {
      Content: ({ panelScope: panelScope, tabId: tabId }) => {
        var activeCascadeId = useActiveCascadeId(),
          selector = useSelector((state) =>
            findSidePanelTabContentByType(state.sidePanel, panelScope, "terminal", tabId)
          );
        return (
          <TerminalPanel
            paneId={tabId}
            inputs={{
              conversationId: selector?.terminal?.conversationId ?? activeCascadeId ?? "",
              activeTerminalUuid: selector?.terminal?.activeTerminalUuid,
            }}
          />
        );
      },
      hasSidebar: () => true,
      HeaderTitle: ({ tabId: tabId }) => <TerminalsHeaderTitle paneId={tabId} />,
      HeaderActions: ({ tabId: tabId }) => <TerminalHeaderActions paneId={tabId} />,
      accessibilityLabel: "Terminal",
      getTabIcon: () => (props) => <TerminalTabIcon size={props.size} />,
      getTabTitle: (tabContent) =>
        tabContent.type === "terminal" && tabContent.terminal.terminalUuid
          ? tabContent.terminal.title || "Terminal"
          : "Terminal",
      getTabId: () => "terminal",
      shouldTruncate: true,
    },
  };
  SidePanelHeaderContainer = ({ panelScope: panelScope, tabId: tabId }) => {
    var content = useSelector((state) => selectSidePanelTabContent(state, panelScope, tabId));
    return content ? (
      <ConversationLocationProvider value={getTabConversationId(content, panelScope)}>
        <PanelScopeContext.Provider value={panelScope}>
          <SidePanelHeader panelScope={panelScope} tabId={tabId} content={content} />
        </PanelScopeContext.Provider>
      </ConversationLocationProvider>
    ) : null;
  };
  SidePanelHeader = ({ panelScope: panelScope, tabId: tabId, content: content }) => {
    var dispatch = useDispatch(),
      logClickEvent = useLogClickEvent(),
      hasSidebar = useFeatureManager().get("customSidePanels") ?? undefined,
      ref = React.useRef(null),
      activeMode = getSidePanelViewMode(content),
      viewConfig = sidePanelViewRegistry[activeMode];
    hasSidebar =
      typeof viewConfig.hasSidebar === "function"
        ? viewConfig.hasSidebar(content, hasSidebar)
        : viewConfig.hasSidebar;
    var contentKey = React.useMemo(() => getSidePanelContentKey(content), [content]),
      sidePanelFocusRequest = useSidePanelFocusRequest(panelScope, "fileViewer"),
      ref2 = React.useRef(null);
    React.useEffect(() => {
      var contentChanged =
        ref2.current?.contentKey !== contentKey || ref2.current?.activeMode !== activeMode;
      ref2.current = {
        contentKey: contentKey,
        activeMode: activeMode,
      };
      if (
        contentChanged &&
        !sidePanelFocusRequest &&
        activeMode !== "none" &&
        ref.current &&
        document.hasFocus()
      ) {
        ref.current.focus({
          preventScroll: true,
        });
      }
    }, [contentKey, activeMode, sidePanelFocusRequest]);
    var id = useStableUuid(),
      isMobileLayout = useIsMobileLayout(),
      selector = useSelector((state) =>
        panelScope
          ? isSidePanelModeSidebarOpen(
              getSidePanelPane(state.sidePanel, panelScope),
              activeMode,
              state,
              isMobileLayout
            )
          : false
      ),
      handleClick = React.useCallback(() => {
        logClickEvent(analyticsEvents.AUX_PANE_TOGGLE, "aux_sidebar_toggle_button");
        dispatch(toggleSidePanelSidebar(panelScope, isMobileLayout));
      }, [dispatch, panelScope, logClickEvent, isMobileLayout]),
      HeaderActions = viewConfig.HeaderActions;
    return (
      <div
        ref={ref}
        className="flex items-center justify-between pl-3 pr-2 py-1 gap-2 w-full outline-none group/file-row no-focus-ring shrink-0 border-b border-border"
        style={{
          height: 40,
        }}
        tabIndex={0}
        aria-label={
          viewConfig?.accessibilityLabel ? `${viewConfig.accessibilityLabel} header` : "Header"
        }
      >
        <div className="flex-1 flex justify-start items-center min-w-0 gap-1">
          <SidePanelHeaderTitle panelScope={panelScope} tabId={tabId} />
        </div>
        <div className="flex items-center gap-1">
          {HeaderActions &&
            React.createElement(HeaderActions, {
              panelScope: panelScope,
              tabId: tabId,
            })}
          {hasSidebar && (
            <>
              <CompactTooltipBaseUi id={id} place="bottom-end">
                Toggle Sidebar
              </CompactTooltipBaseUi>
              <HeaderButtonIcon
                iconName="toc"
                state={selector ? "selected" : "normal"}
                onClick={handleClick}
                aria-label="Toggle Sidebar"
                aria-expanded={selector}
                dataTooltipId={id}
                dataTestId="sidebar-toggle"
              />
            </>
          )}
        </div>
      </div>
    );
  };
  useSidePanelScrollPosition = (panelScope, tabId) => {
    var dispatch = useDispatch(),
      storedScrollPosition = useSelector(
        (state) => getSidePanelPane(state.sidePanel, panelScope)?.scrollPositions?.[tabId] ?? 0
      ),
      saveScroll = React.useCallback(
        (scrollPosition) => {
          dispatch(
            setTabScrollPosition({
              panelScope: panelScope,
              tabId: tabId,
              scrollPosition: scrollPosition,
            })
          );
        },
        [dispatch, panelScope, tabId]
      );
    return {
      storedScrollPosition: storedScrollPosition,
      saveScroll: saveScroll,
    };
  };
  FindBarOptionToggles = ({ hiddenOptions: hiddenOptions } = {}) => {
    var { options: options, setOptions: setOptions } = useFindContext(),
      id = useStableUuid(),
      id2 = useStableUuid(),
      id3 = useStableUuid(),
      hideWholeWord = hiddenOptions?.includes("wholeWord") ?? false;
    hiddenOptions = hiddenOptions?.includes("useRegex") ?? false;
    var updateOptions = React.useCallback(
      (optionUpdates) => {
        setOptions(optionUpdates);
      },
      [setOptions]
    );
    return (
      <div className="flex items-center gap-0.5 pr-1 ml-1 pl-1">
        <div data-tooltip-id={id}>
          <button
            onClick={() => {
              updateOptions({
                caseSensitive: !options.caseSensitive,
              });
            }}
            aria-label="Match case"
            aria-pressed={options.caseSensitive}
            className={joinClassNames(
              "p-0.5 rounded transition-colors outline-none",
              options.caseSensitive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <SymbolIcon name="match_case" size={14} />
          </button>
          <CompactTooltipBaseUi id={id} place="bottom-end">
            Match Case (Aa)
          </CompactTooltipBaseUi>
        </div>
        {!hideWholeWord && (
          <div data-tooltip-id={id2}>
            <button
              onClick={() => {
                updateOptions({
                  wholeWord: !options.wholeWord,
                });
              }}
              aria-label="Match whole word"
              aria-pressed={options.wholeWord}
              className={joinClassNames(
                "p-0.5 rounded transition-colors outline-none",
                options.wholeWord
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <SymbolIcon name="match_word" size={14} />
            </button>
            <CompactTooltipBaseUi id={id2} place="bottom-end">
              Match Whole Word (ab)
            </CompactTooltipBaseUi>
          </div>
        )}
        {!hiddenOptions && (
          <div data-tooltip-id={id3}>
            <button
              onClick={() => {
                updateOptions({
                  useRegex: !options.useRegex,
                });
              }}
              aria-label="Use regular expression"
              aria-pressed={options.useRegex}
              className={joinClassNames(
                "p-0.5 rounded transition-colors outline-none",
                options.useRegex ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <SymbolIcon name="regular_expression" size={14} />
            </button>
            <CompactTooltipBaseUi id={id3} place="bottom-end">
              Use Regular Expression (.*)
            </CompactTooltipBaseUi>
          </div>
        )}
      </div>
    );
  };
  FindBarSearchInput = ({
    inputRef: inputRef,
    handleKeyDown: handleKeyDown,
    hiddenOptions: hiddenOptions,
  }) => {
    var { searchTerm: searchTerm, setSearchTerm: setSearchTerm } = useFindContext(),
      [value, setValue] = React.useState(searchTerm),
      ref = React.useRef(null);
    React.useEffect(() => {
      if (ref.current === null) {
        setValue(searchTerm);
      }
    }, [searchTerm]);
    var handleInputChange = React.useCallback(
      (nextValue) => {
        setValue(nextValue);
        if (ref.current !== null) {
          clearTimeout(ref.current);
        }
        ref.current = safeWindow.setTimeout(() => {
          setSearchTerm(nextValue);
          ref.current = null;
        }, 150);
      },
      [setSearchTerm]
    );
    React.useEffect(
      () => () => {
        if (ref.current !== null) {
          clearTimeout(ref.current);
        }
      },
      []
    );
    return (
      <div className="agy-field relative flex items-center bg-muted rounded-md h-7 flex-1 min-w-0 focus-within-ring">
        <input
          ref={inputRef}
          type="text"
          aria-label="Find"
          value={value}
          onInput={(event) => handleInputChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Find"
          className="flex-1 min-w-0 bg-transparent text-foreground !text-sm rounded-l-md truncate !ring-0 !ring-offset-0 border-none px-2 h-full placeholder:text-placeholder outline-none"
        />
        <FindBarOptionToggles hiddenOptions={hiddenOptions} />
      </div>
    );
  };
  FindBarMatchCount = () => {
    var {
        currentMatchIndex: currentMatchIndex,
        totalMatches: totalMatches,
        maxMatches: maxMatches,
      } = useFindContext(),
      matchCountText = React.useMemo(
        () =>
          totalMatches === 0
            ? "No Results"
            : `${currentMatchIndex + 1} of ${maxMatches !== undefined && totalMatches >= maxMatches ? `${maxMatches}+` : `${totalMatches}`}`,
        [totalMatches, currentMatchIndex, maxMatches]
      );
    return (
      <span
        data-testid="find-bar-match-count"
        className="text-sm text-foreground opacity-70 px-0.5 min-w-[4.5rem] text-center"
      >
        {matchCountText}
      </span>
    );
  };
  FindBarNavButtons = () => {
    var {
        totalMatches: totalMatches,
        goToNextMatch: goToNextMatch,
        goToPreviousMatch: goToPreviousMatch,
      } = useFindContext(),
      id = useStableUuid(),
      id2 = useStableUuid(),
      handleClick = React.useCallback(() => {
        goToNextMatch();
      }, [goToNextMatch]),
      handleClick2 = React.useCallback(() => {
        goToPreviousMatch();
      }, [goToPreviousMatch]);
    return (
      <>
        <div data-tooltip-id={id}>
          <button
            onClick={handleClick2}
            disabled={totalMatches === 0}
            aria-label="Previous match"
            className="group outline-none w-6 h-6 flex items-center justify-center rounded-md hover:bg-secondary transition-[background] disabled:pointer-events-none disabled:opacity-30"
          >
            <SymbolIcon
              name="keyboard_arrow_up"
              size={16}
              className="outline-none opacity-70 group-hover:opacity-100 transition-opacity"
            />
          </button>
          <CompactTooltipBaseUi id={id} place="bottom-end">
            Previous Match (Shift+Enter)
          </CompactTooltipBaseUi>
        </div>
        <div data-tooltip-id={id2}>
          <button
            onClick={handleClick}
            disabled={totalMatches === 0}
            aria-label="Next match"
            className="group outline-none w-6 h-6 flex items-center justify-center rounded-md hover:bg-secondary transition-[background] disabled:pointer-events-none disabled:opacity-30"
          >
            <SymbolIcon
              name="keyboard_arrow_down"
              size={16}
              className="outline-none opacity-70 group-hover:opacity-100 transition-opacity"
            />
          </button>
          <CompactTooltipBaseUi id={id2} place="bottom-end">
            Next Match (Enter)
          </CompactTooltipBaseUi>
        </div>
      </>
    );
  };
  FindBarCloseButton = ({ onClose: onClose }) => {
    var id = useStableUuid();
    return (
      <div data-tooltip-id={id}>
        <button
          onClick={onClose}
          aria-label="Close"
          className="group outline-none w-6 h-6 flex items-center justify-center rounded-md hover:bg-secondary transition-[background]"
        >
          <SymbolIcon
            name="close"
            size={14}
            className="outline-none opacity-70 group-hover:opacity-100 transition-opacity"
          />
        </button>
        <CompactTooltipBaseUi id={id} place="bottom-end">
          Close (Escape)
        </CompactTooltipBaseUi>
      </div>
    );
  };
  FindBar = ({ className: className, hiddenOptions: hiddenOptions }) => {
    var {
        setIsFindBarVisible: setIsFindBarVisible,
        goToNextMatch: goToNextMatch,
        goToPreviousMatch: goToPreviousMatch,
        focusTrigger: focusTrigger,
      } = useFindContext(),
      inputRef = React.useRef(null);
    React.useEffect(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, [focusTrigger]);
    var handleClose = React.useCallback(() => {
        setIsFindBarVisible(false);
      }, [setIsFindBarVisible]),
      handleKeyDown = React.useCallback(
        (event) => {
          if (event.key === "Enter" || event.key === "Tab") {
            if (event.shiftKey) {
              goToPreviousMatch();
            } else {
              goToNextMatch();
            }
            event.preventDefault();
          } else {
            if (event.key === "Escape") {
              handleClose();
              event.preventDefault();
            }
          }
        },
        [goToNextMatch, goToPreviousMatch, handleClose]
      );
    return (
      <div
        className={joinClassNames(
          "sticky top-0 right-0 z-10 flex items-center gap-1 px-1.5 py-1 w-full min-w-0",
          className
        )}
      >
        <FindBarSearchInput
          inputRef={inputRef}
          handleKeyDown={handleKeyDown}
          hiddenOptions={hiddenOptions}
        />
        <FindBarMatchCount />
        <div className="flex items-center gap-px">
          <FindBarNavButtons />
          <FindBarCloseButton onClose={handleClose} />
        </div>
      </div>
    );
  };
  SidePanelContent = React.memo(function ({ panelScope: panelScope, tabId: tabId, tab: tab }) {
    var dispatch = useDispatch(),
      hasSidebar = useFeatureManager().get("customSidePanels") ?? undefined,
      content = useSelector((state) => selectSidePanelTabContent(state, panelScope, tabId));
    tab =
      tab ??
      (content
        ? {
            id: tabId,
            content: content,
          }
        : undefined);
    var mode = (content = tab?.content) ? getSidePanelViewMode(content) : undefined,
      closeSidebar = React.useCallback(() => {
        if (mode && mode !== "none") {
          dispatch(
            setSidebarOpen2({
              panelScope: panelScope,
              mode: mode,
              open: false,
            })
          );
        }
      }, [dispatch, panelScope, mode]);
    if (!content || !mode) return null;
    var ViewConfig = sidePanelViewRegistry[mode];
    if (!ViewConfig) return null;
    hasSidebar =
      typeof ViewConfig.hasSidebar === "function"
        ? ViewConfig.hasSidebar(content, hasSidebar)
        : ViewConfig.hasSidebar;
    return (
      <div
        role="region"
        aria-label={ViewConfig.accessibilityLabel ?? "Side Panel"}
        className="h-full"
      >
        <Provider3
          value={{
            allowOpenInTab: false,
          }}
        >
          <ConversationLocationProvider value={getTabConversationId(content, panelScope)}>
            <PanelScopeContext.Provider value={panelScope}>
              <InTabSidebarCloseContext.Provider value={hasSidebar ? closeSidebar : undefined}>
                <ViewConfig.Content panelScope={panelScope} tabId={tabId} tab={tab} />
              </InTabSidebarCloseContext.Provider>
            </PanelScopeContext.Provider>
          </ConversationLocationProvider>
        </Provider3>
      </div>
    );
  });
  SidePanelContent.displayName = "SidePanelContent";
  SidePanelViewport = ({
    panelScope: panelScope,
    tabId: tabId,
    tab: tab,
    findOwnershipApi: findOwnershipApi,
    hasCustomFind: enabled,
    hasCustomFindRef: hasCustomFindRef,
    findBarHiddenOptions: findBarHiddenOptions,
    shouldHideFind: shouldHideFind,
  }) => {
    var containerRef = React.useRef(null),
      [container, setContainer] = React.useState(null),
      ref = React.useCallback((current) => {
        containerRef.current = current;
        setContainer(current);
      }, []),
      { isFindBarVisible: isFindBarVisible } = useFindContext(),
      content = useSelector((state) => selectSidePanelTabContent(state, panelScope, tabId)),
      tab2 = React.useMemo(
        () =>
          tab ??
          (content
            ? {
                id: tabId,
                content: content,
              }
            : undefined),
        [tab, content, tabId]
      ),
      viewConfig = tab2?.content,
      viewMode = viewConfig ? getSidePanelViewMode(viewConfig) : "none";
    viewConfig = sidePanelViewRegistry[viewMode];
    enabled = !enabled && !shouldHideFind;
    var { textNodes: textNodes, nodeOffsets: nodeOffsets } = useFindMatches({
      containerRef: containerRef,
      paneId: tabId,
      enabled: enabled,
      disabledRef: hasCustomFindRef,
    });
    useFindHighlights2({
      textNodes: textNodes,
      nodeOffsets: nodeOffsets,
      containerRef: containerRef,
      enabled: enabled,
    });
    var { storedScrollPosition: storedScrollPosition, saveScroll: saveScroll } =
        useSidePanelScrollPosition(panelScope, tabId),
      { scrollContainer: scrollContainer, claim: claim } = useClaimedScrollContainer(containerRef);
    useRestoreScrollPosition({
      container: scrollContainer,
      storedScrollPosition: storedScrollPosition,
      saveScroll: saveScroll,
    });
    hasCustomFindRef = viewConfig?.hasSidebar ?? false;
    return (
      <div className="relative h-full w-full flex flex-col browser-hole-ancestor">
        {isFindBarVisible && !shouldHideFind && (
          <FindBar className="border-t-0 border" hiddenOptions={findBarHiddenOptions} />
        )}
        <ScrollContainerClaimContext.Provider value={claim}>
          <div className="relative flex-1 min-h-0 w-full">
            <div
              ref={ref}
              className={`h-full w-full relative outline-none no-focus-ring ${hasCustomFindRef ? "" : "overflow-y-auto"}`}
              tabIndex={0}
              aria-label={(() => {
                switch (viewMode) {
                  case "fileView":
                    return "File Viewer";
                  case "virtualFileView":
                    return "Virtual File Viewer";
                  case "artifactView":
                    return "Artifact Viewer";
                  case "reviewChangesView":
                    return "Review Changes";
                  case "browserSubagentView":
                    return "Browser Subagent Viewer";
                  case "backgroundTaskView":
                    return "Background Task Output";
                  case "customView":
                    return "Custom View";
                  case "sidecarView":
                    return "Sidecar View";
                  case "mcpAppView":
                    return "MCP App";
                  default:
                    return "Side Panel";
                }
              })()}
            >
              <ScrollContainerProvider container={container}>
                <FindOwnershipContext.Provider value={findOwnershipApi}>
                  <SidePanelContent panelScope={panelScope} tabId={tabId} tab={tab2} />
                </FindOwnershipContext.Provider>
              </ScrollContainerProvider>
            </div>
            {!hasCustomFindRef && <OverlayScrollbar viewportRef={containerRef} />}
          </div>
        </ScrollContainerClaimContext.Provider>
      </div>
    );
  };
  useSyncSidePanelTabParam = (panelScope) => {
    var tabSearchParam = useTabSearchParam(),
      selector = useSelector(selectActiveOrChildCascadeId),
      setTabSearchParam = useSetTabSearchParam(),
      dispatch = useDispatch(),
      selector2 = useSelector((state) => getSidePanelPane(state.sidePanel, panelScope)),
      selector3 = useSelector((state) => getRootSidePanelBrowserTabs(state, panelScope));
    React.useEffect(() => {
      if (selector2 || selector3.length !== 0) {
        a: switch (panelScope.kind) {
          case "cascadeId":
            var isActiveScope = selector === panelScope.cascadeId;
            break a;
          case "newConversation":
            isActiveScope = !selector;
            break a;
          default:
            isActiveScope = true;
        }
        var tabId =
          (isActiveScope ? tabSearchParam : undefined) ?? selector2?.activeTabId ?? "overview";
        if (
          (selector2?.tabs.find((tab) => tab.id === tabId) ??
            selector3.find((item) => item.id === tabId)) ||
          map2.has(tabId)
        ) {
          if (selector2?.activeTabId !== tabId) {
            dispatch(
              setActiveTab2({
                panelScope: panelScope,
                tabId: tabId,
              })
            );
          }
        } else {
          if (selector2) {
            if (tabId.startsWith("file__")) {
              dispatch(
                setContent2({
                  panelScope: panelScope,
                  content: {
                    type: "fileView",
                    fileView: {
                      fileUri: tabId.substring(6),
                      showDiff: false,
                    },
                  },
                  keepOpen: true,
                })
              );
            } else {
              dispatch(
                setActiveTab2({
                  panelScope: panelScope,
                  tabId: "overview",
                })
              );
              setTabSearchParam(undefined);
            }
          }
        }
      }
    }, [tabSearchParam, selector, selector2, selector3, dispatch, panelScope, setTabSearchParam]);
  };
  SidePanelTabContainer = ({ panelScope: panelScope, tabId: tabId, tab: tab }) => {
    useSyncSidePanelTabParam(panelScope);
    useTrackRerenders(`Side panel ${tabId}`);
    var ref = React.useRef(null),
      dispatch = useDispatch(),
      setNuxTriggers = useSetNuxTriggers(),
      value = useFindInPane(tabId, 1e4),
      isFindBarVisible = value.isFindBarVisible,
      {
        api: api,
        hasCustomFind: hasCustomFind,
        hasCustomFindRef: hasCustomFindRef,
        hasPaneOverride: hasPaneOverride,
        paneOverrideRef: paneOverrideRef,
        paneOverrideHiddenOptions: paneOverrideHiddenOptions,
      } = usePaneFindOverrideState(),
      findBarHiddenOptions = paneOverrideHiddenOptions ?? undefined,
      viewMode = useFeatureManager(),
      handleFindInPane = viewMode.get("touchInput")?.enabled === true,
      customSidePanels = viewMode.get("customSidePanels");
    viewMode = useSelector((state) => selectSidePanelTabContent(state, panelScope, tabId));
    var content = tab?.content ?? viewMode;
    viewMode = content ? getSidePanelViewMode(content) : "none";
    useFocusTrap(viewMode !== "none", ref, !handleFindInPane, false);
    var shouldHideFind =
      (content?.type === "customView" &&
        customSidePanels?.get(content.customView.customPaneKey)?.hideFindInPane === true &&
        !hasPaneOverride) ||
      viewMode === "sidecarView" ||
      viewMode === "mcpAppView";
    React.useEffect(() => {
      var trigger = nuxTriggerByContentType[content?.type];
      if (!(
        !trigger ||
        (content?.type === "artifactView" &&
          getArtifactMediaKind(parseUri2(content.artifactView.artifact.sourceUri)) === "recording")
      )) {
        setNuxTriggers([
          {
            trigger: trigger,
            ran: true,
          },
        ]);
      }
    }, [content, setNuxTriggers]);
    handleFindInPane = content && getSidePanelContentKey(content);
    React.useEffect(() => {
      dispatch(
        setIsFindBarVisible({
          tabId: tabId,
          isFindBarVisible: false,
        })
      );
    }, [handleFindInPane, dispatch, tabId]);
    React.useEffect(() => {
      if (shouldHideFind && isFindBarVisible) {
        dispatch(
          setIsFindBarVisible({
            tabId: tabId,
            isFindBarVisible: false,
          })
        );
      }
    }, [shouldHideFind, isFindBarVisible, dispatch, tabId]);
    handleFindInPane = React.useCallback(() => {
      if (!shouldHideFind) {
        var selectedText = paneOverrideRef.current
          ? paneOverrideRef.current.getSelectedText()
          : window.getSelection()?.toString();
        openOrFocusFindBar(value, selectedText);
      }
    }, [shouldHideFind, paneOverrideRef, value]);
    useCommandHandler("findInPane", handleFindInPane, ref, {
      canExecute: () => !shouldHideFind,
    });
    return (
      <FindContext.Provider value={value}>
        <div
          ref={ref}
          className="w-full h-full relative outline-none"
          tabIndex={-1}
          data-side-panel-focus-scope="true"
        >
          {viewMode === "overview" ||
          viewMode === "customView" ||
          viewMode === "sidecarView" ||
          viewMode === "mcpAppView" ? (
            <SidePanelViewport
              panelScope={panelScope}
              tabId={tabId}
              tab={tab}
              findOwnershipApi={api}
              hasCustomFind={hasCustomFind}
              hasCustomFindRef={hasCustomFindRef}
              findBarHiddenOptions={findBarHiddenOptions}
              shouldHideFind={shouldHideFind}
            />
          ) : (
            <div className="flex flex-col w-full h-full">
              <SidePanelHeaderContainer panelScope={panelScope} tabId={tabId} />
              <div className="flex-1 min-h-0">
                <SidePanelViewport
                  panelScope={panelScope}
                  tabId={tabId}
                  tab={tab}
                  findOwnershipApi={api}
                  hasCustomFind={hasCustomFind}
                  hasCustomFindRef={hasCustomFindRef}
                  findBarHiddenOptions={findBarHiddenOptions}
                  shouldHideFind={shouldHideFind}
                />
              </div>
            </div>
          )}
          {viewMode !== "fileView" && (
            <SidePanelFocusHandler panelScope={panelScope} target="fileViewer" />
          )}
        </div>
      </FindContext.Provider>
    );
  };
  TerminalTabNuxPopover = ({ stripRef: stripRef, activeTabId: activeTabId }) => {
    var { logEvent: logEvent } = useLogEvent(),
      handleDismissNux = useActiveNux(),
      pushUpdate = useNuxesProvider().pushUpdate,
      portalContainer = usePortalContainer(),
      [anchorPos, setAnchorPos] = React.useState(null);
    React.useEffect(() => {
      pushUpdate({
        kind: "addMountedLocation",
        location: codeiumCommonPb.CascadeNUXLocation.CASCADE_NUX_LOCATION_TERMINAL_TAB,
      });
    }, [pushUpdate]);
    var nuxForLocation = useNuxForLocation(
      codeiumCommonPb.CascadeNUXLocation.CASCADE_NUX_LOCATION_TERMINAL_TAB,
      undefined,
      handleDismissNux
    );
    React.useEffect(() => {
      if (nuxForLocation && activeTabId === "terminal") {
        pushUpdate({
          kind: "dismiss",
          nuxId: nuxForLocation.uid,
        });
      }
    }, [nuxForLocation, activeTabId, pushUpdate]);
    React.useLayoutEffect(() => {
      if (nuxForLocation) {
        var updatePosition = () => {
          var tabElement = stripRef.current?.querySelector('[data-tab-id="terminal"]');
          if (tabElement) {
            tabElement = tabElement.getBoundingClientRect();
            var nextPos = {
              top: tabElement.bottom,
              left: tabElement.left + tabElement.width / 2,
            };
            setAnchorPos((prev) =>
              prev && prev.top === nextPos.top && prev.left === nextPos.left ? prev : nextPos
            );
          } else setAnchorPos(null);
        };
        updatePosition();
        var rafId = 0,
          startTime = performance.now(),
          tick = () => {
            updatePosition();
            if (performance.now() - startTime < 1e3) {
              rafId = requestAnimationFrame(tick);
            }
          };
        rafId = requestAnimationFrame(tick);
        window.addEventListener("resize", updatePosition);
        return () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener("resize", updatePosition);
        };
      }
    }, [nuxForLocation, stripRef]);
    handleDismissNux = React.useCallback(
      (nuxId) => {
        pushUpdate({
          kind: "dismiss",
          nuxId: nuxId,
        });
      },
      [pushUpdate]
    );
    return nuxForLocation && anchorPos && activeTabId !== "terminal"
      ? ReactDOM.createPortal(
          <div
            data-testid="terminal-tab-nux"
            className={joinClassNames("fixed w-[320px]", "z-[2500]")}
            style={{
              top: anchorPos.top + 8,
              left: Math.max(8, anchorPos.left - 28),
            }}
          >
            <div
              className="absolute -top-1 h-2 w-2 rotate-45 bg-card border-l border-t border-border"
              style={{
                left: 24,
              }}
            />
            <div className="bg-card text-foreground rounded-xl border border-border shadow-lg overflow-hidden">
              <NuxCard
                nux={nuxForLocation}
                logEvent={logEvent}
                handleDismissNux={handleDismissNux}
              />
            </div>
          </div>,
          portalContainer
        )
      : null;
  };
  extensionViews = [];
  mcpAppTools = [];
  useIsSidePanelMaximized = () => {
    var selector = useSelector(selectIsSidePanelMaximized),
      isNotPopover = !useIsSidePanelPopover();
    return selector && isNotPopover;
  };
  useTruncatedTitle = (title) =>
    React.useMemo(() => (title.length <= 70 ? title : title.substring(0, 70) + "..."), [title, 70]);
  useConversationAncestors = (cascadeId) =>
    useSelector((state) => {
      state = state.trajectorySummaries ?? initialTrajectorySummariesState;
      for (
        var ancestors = [], conversationId = cascadeId, depth = 0;
        conversationId && depth < 6;
      ) {
        conversationId =
          (conversationId = state.summaries[conversationId]) && keyOf(conversationId);
        if (!conversationId) break;
        depth++;
        let parentSummary = state.summaries[conversationId];
        ancestors.push({
          conversationId: conversationId,
          title:
            parentSummary?.annotations?.title?.trim() ||
            parentSummary?.summary ||
            "Parent Conversation",
        });
      }
      return ancestors.reverse();
    }, equalityFn);
  useConversationBreadcrumbData = (childId) => {
    var conversationAncestors = useConversationAncestors(childId),
      parentId = useParentCascadeId(childId);
    parentId =
      parentId && childId
        ? {
            parentId: parentId,
            childId: childId,
          }
        : undefined;
    var workspaceName = useConversationProjectId(
        conversationAncestors[0]?.conversationId || childId
      ),
      rawTitle = useCurrentProjectId(),
      project = workspaceName || rawTitle;
    workspaceName = useSidebarProjectLabel(project);
    rawTitle = useSelector((state) => selectStartingConvoProjectId(state, childId));
    rawTitle = useSidebarProjectLabel(rawTitle);
    workspaceName = workspaceName || rawTitle || "New Project";
    rawTitle = useConversationTitle(childId);
    var conversationTitle = useTruncatedTitle(rawTitle),
      environmentName = useEnvironmentName(childId),
      environmentId = useGetConversationEnvironmentId();
    environmentId = childId ? environmentId(childId) : undefined;
    var jjWorktreeUri = useIsJjProject(
        project && project !== "outside-of-project" ? project : undefined
      ),
      workspaceHref = useConversationWorkspaceUri(childId);
    jjWorktreeUri = environmentId && jjWorktreeUri && workspaceHref ? workspaceHref : undefined;
    var buildHrefCallback = useBuildHrefCallback(),
      resolveParentUrl = useResolveParentUrl();
    workspaceHref = React.useMemo(
      () =>
        resolveParentUrl(
          buildHrefCallback({
            to: "/",
            search: project
              ? {
                  project: project,
                }
              : {},
          })
        ),
      [buildHrefCallback, project, resolveParentUrl]
    );
    var ancestors = React.useMemo(
      () =>
        conversationAncestors.map((item) => ({
          ...item,
          href: resolveParentUrl(
            buildHrefCallback({
              to: "/c/$cascadeId",
              params: {
                cascadeId: item.conversationId,
              },
            })
          ),
        })),
      [conversationAncestors, buildHrefCallback, resolveParentUrl]
    );
    return {
      activeId: childId,
      ancestors: ancestors,
      projectId: project,
      workspaceName: workspaceName,
      workspaceHref: workspaceHref,
      subagentParam: parentId,
      conversationTitle: conversationTitle,
      rawTitle: rawTitle,
      environmentName: environmentName,
      environmentId: environmentId,
      jjWorktreeUri: jjWorktreeUri,
    };
  };
  handleClose = () => {};
  AgentWindowErrorBoundary = class AgentWindowErrorBoundaryClass extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        hasError: false,
        error: null,
      };
    }
    componentDidCatch(error, errorInfo) {
      this.props.analyticsService.recordError({
        errorId: `ui_client_${uiErrorIds.AGENT_WINDOW_ERROR_BOUNDARY_CAUGHT}`,
        fullStderr: error.message,
        stacktrace: `${error.stack || ""}\n${errorInfo?.componentStack || ""}`,
        isDev: false,
      });
    }
    render() {
      return this.state.hasError ? (
        <AgentWindowErrorFallback error={this.state.error} />
      ) : (
        this.props.children
      );
    }
  };
  AgentWindowErrorFallback = ({ error: error }) => {
    var handleClick = useFeatureManager(),
      devToolingFeature = handleClick.get("devToolingFeature"),
      feedbackFeature = handleClick.get("feedback");
    handleClick = React.useCallback(() => {
      feedbackFeature?.provideFeedback?.("ErrorBoundary Crash", error?.toString());
    }, [feedbackFeature, error]);
    var handleClick2 = React.useCallback(() => {
      devToolingFeature?.reloadWindow();
    }, [devToolingFeature]);
    return (
      <div className="flex flex-col items-center justify-center h-[100dvh] p-10 bg-editor text-foreground">
        <div className="max-w-2xl text-center">
          <FloatingAntigravityLogo iconSize={32} className="mb-3" />
          <h1 className="text-3xl font-semibold mb-4 text-error">Something went wrong</h1>
          <pre className="text-sm leading-normal mb-4 whitespace-pre-wrap break-words font-mono text-error max-w-md overflow-wrap-anywhere">
            {error?.toString()}
          </pre>
          <div className="flex gap-3 justify-center mb-8">
            {feedbackFeature?.provideFeedback && (
              <Button size="md" variant="primary" onClick={handleClick}>
                Send Feedback
              </Button>
            )}
            {devToolingFeature?.reloadWindow && (
              <Button size="md" variant="secondary" onClick={handleClick2}>
                Reload Window
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  };
  GlobalWindowErrorReporter = () => {
    var analyticsService = useAnalyticsService(),
      agentWindowConfig = useAgentWindowConfig();
    React.useEffect(() => {
      var handleError = (event) => {
          analyticsService.recordError(
            {
              errorId: `ui_client_${uiErrorIds.AGENT_WINDOW_CRASH}`,
              fullStderr: event.message,
              stacktrace: `${event.error?.stack || ""}`,
              isDev: false,
            },
            true
          );
        },
        handleUnhandledRejection = (event) => {
          analyticsService.recordError({
            errorId: `ui_client_${uiErrorIds.AGENT_WINDOW_UNHANDLED_REJECTION}`,
            fullStderr: event.reason?.message,
            stacktrace: `${event.reason?.stack || ""}`,
            isDev: false,
          });
        };
      window.addEventListener("error", handleError);
      window.addEventListener("unhandledrejection", handleUnhandledRejection);
      return () => {
        window.removeEventListener("error", handleError);
        window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      };
    }, [analyticsService, agentWindowConfig.windowType, agentWindowConfig.product.applicationName]);
    return null;
  };
  AgentWindowErrorBoundaryWrapper = ({ children: children }) => {
    var analyticsService = useAnalyticsService(),
      agentWindowConfig = useAgentWindowConfig();
    return (
      <AgentWindowErrorBoundary
        analyticsService={analyticsService}
        windowType={agentWindowConfig.windowType}
      >
        {children}
      </AgentWindowErrorBoundary>
    );
  };
  crashReportInitPromises = new WeakMap();
  MemoryUsageSampler = () => {
    var { logEvent: logEvent } = useLogEvent(),
      ref = React.useRef(Math.random() < 0.1),
      latestRef4 = useLatestRef4(logEvent);
    React.useEffect(() => {
      if (ref.current && performance.memory) {
        var sampleMemory = () => {
            var memory = performance.memory;
            if (memory) {
              latestRef4.current("MEMORY_SAMPLE", {
                extra: {
                  used_js_heap_mb: String(Math.round(memory.usedJSHeapSize / 1048576)),
                  total_js_heap_mb: String(Math.round(memory.totalJSHeapSize / 1048576)),
                  js_heap_limit_mb: String(Math.round(memory.jsHeapSizeLimit / 1048576)),
                  uptime_min: String(Math.round(performance.now() / 6e4)),
                  visibility: document.visibilityState,
                },
              });
            }
          },
          timeoutId = setTimeout(sampleMemory, 6e4),
          intervalId = setInterval(sampleMemory, 3e5);
        return () => {
          clearTimeout(timeoutId);
          clearInterval(intervalId);
        };
      }
    }, [latestRef4]);
    return null;
  };
  LongAnimationFrameSampler = () => {
    var { logEvent: logEvent } = useLogEvent(),
      ref = React.useRef(Math.random() < 0.1),
      ref2 = React.useRef(0),
      ref3 = React.useRef(0);
    React.useEffect(() => {
      if (ref.current && PerformanceObserver.supportedEntryTypes.includes("long-animation-frame")) {
        var performanceObserver = new PerformanceObserver((entry) => {
          for (let item of entry.getEntries()) {
            entry = item;
            ref3.current++;
            var current = Date.now();
            if (current - ref2.current < 3e3) continue;
            ref2.current = current;
            current = ref3.current;
            ref3.current = 0;
            var styleLayoutDuration = entry.startTime + entry.duration;
            let scriptDuration =
              entry.renderStart && entry.renderStart > 0
                ? entry.renderStart - entry.startTime
                : undefined;
            styleLayoutDuration =
              entry.styleAndLayoutStart && entry.styleAndLayoutStart > 0
                ? styleLayoutDuration - entry.styleAndLayoutStart
                : undefined;
            let longestScriptEntry = findLongestScriptEntry(entry.scripts);
            logEvent("LONG_ANIMATION_FRAME", {
              extra: {
                duration_ms: formatMetricMs(entry.duration),
                blocking_duration_ms: formatMetricMs(entry.blockingDuration),
                script_duration_ms: formatMetricMs(scriptDuration),
                style_layout_duration_ms: formatMetricMs(styleLayoutDuration),
                frames_since_last_log: String(current),
                top_script_url: longestScriptEntry?.sourceURL ?? "",
                top_script_fn: longestScriptEntry?.sourceFunctionName ?? "",
                top_script_ms: formatMetricMs(longestScriptEntry?.duration),
                top_script_invoker_type: longestScriptEntry?.invokerType ?? "",
                top_script_invoker: longestScriptEntry?.invoker ?? "",
                forced_style_layout_ms: formatMetricMs(
                  longestScriptEntry?.forcedStyleAndLayoutDuration
                ),
              },
            });
          }
        });
        performanceObserver.observe({
          type: "long-animation-frame",
        });
        return () => {
          performanceObserver.disconnect();
        };
      }
    }, [logEvent]);
    return null;
  };
  ThemeAndLayoutCssVariables = () => {
    var prefValueStrict = usePrefValueStrict("conversationWidth"),
      prefValueStrict2 = usePrefValueStrict("artifactWidth") ?? 1,
      selector = useSelector(selectColorTheme),
      { hasEditor: hasEditor } = useHostThemeStatus();
    React.useEffect(() => {
      if (selector)
        if (hasEditor) {
          let colors = selector.getColors();
          for (let [colorKey, colorValue] of colors)
            document.documentElement.style.setProperty(
              `--vscode-${colorKey.replace(/\./g, "-")}`,
              colorValue.toString()
            );
        } else clearVscodeCssVariables();
    }, [selector, hasEditor]);
    return (
      <style>{`
      :root {
        --max-conversation-width: ${(prefValueStrict !== undefined ? CONVERSATION_MAX_WIDTHS[prefValueStrict] : undefined) ?? CONVERSATION_MAX_WIDTHS[1]};
        --max-artifact-width: ${ARTIFACT_MAX_WIDTH_MAP[prefValueStrict2] ?? ARTIFACT_MAX_WIDTH_MAP[1]};
        --conversation-nav-reserve: ${prefValueStrict === 4 ? "3.5rem" : "0px"};
      }
    `}</style>
    );
  };
  EMPTY_LABS_FLAGS = [];
  BreadcrumbSegment = ({
    name: name,
    onClick: onClick,
    href: href,
    accessibleNamePrefix: accessibleNamePrefix,
    description: description,
    isCurrent: isCurrent,
    onRename: onRename,
    isEditing: isEditing,
    onCancel: onCancel,
  }) => {
    var id = isEditing !== undefined,
      inlineRename = useInlineRename(name, onRename ?? (() => {})),
      [localEditValue, setLocalEditValue] = React.useState(name),
      ref2 = React.useRef(null);
    if (ref2.current !== null && name === ref2.current) {
      ref2.current = null;
    }
    var inputRef = React.useRef(null),
      commitRename = React.useCallback(async () => {
        let current = localEditValue.trim();
        if (current && current !== name) {
          ref2.current = current;
          try {
            await onRename?.(current);
          } catch {
            undefined;
            ref2.current = null;
            setLocalEditValue(name);
          }
        } else onCancel?.();
      }, [localEditValue, name, onRename, onCancel]),
      cancelRename = React.useCallback(() => {
        ref2.current = null;
        setLocalEditValue(name);
        onCancel?.();
      }, [name, onCancel]),
      handleLocalKeyDown = React.useCallback(
        (localKeyEvent) => {
          if (localKeyEvent.key === "Enter") {
            localKeyEvent.preventDefault();
            commitRename();
          }
          if (localKeyEvent.key === "Escape") {
            localKeyEvent.preventDefault();
            cancelRename();
          }
        },
        [commitRename, cancelRename]
      ),
      isEditing2 = id ? isEditing : inlineRename.isEditing;
    if (id && !isEditing2 && localEditValue !== name && ref2.current === null) {
      setLocalEditValue(name);
    }
    isEditing = id ? localEditValue : inlineRename.editValue;
    inputRef = id ? inputRef : inlineRename.inputRef;
    var setEditValue = id ? setLocalEditValue : inlineRename.setEditValue,
      ref3 = React.useRef(false),
      baseHandleKeyDown = id ? handleLocalKeyDown : inlineRename.handleKeyDown,
      baseHandleBlur = id ? commitRename : inlineRename.handleBlur,
      handleKeyDown = React.useCallback(
        (keyEvent) => {
          if (keyEvent.key === "Enter" || keyEvent.key === "Escape") ref3.current = true;
          baseHandleKeyDown(keyEvent);
        },
        [baseHandleKeyDown]
      ),
      handleBlur = React.useCallback(() => {
        ref3.current = false;
        return baseHandleBlur();
      }, [baseHandleBlur]),
      effectiveOnClick = id
        ? isEditing2
          ? undefined
          : onClick
        : onRename && !onClick
          ? inlineRename.isEditing
            ? undefined
            : inlineRename.startEditing
          : onClick;
    onClick = useStableUuid();
    id = useStableUuid();
    inlineRename = !!onRename && !isEditing2;
    accessibleNamePrefix = accessibleNamePrefix ? `${accessibleNamePrefix}: ${name}` : undefined;
    handleLocalKeyDown = joinClassNames(
      "px-1.5 h-7 flex items-center min-w-0",
      isEditing2 ? "overflow-visible" : "overflow-hidden",
      isEditing2
        ? "bg-muted rounded-lg text-foreground"
        : effectiveOnClick
          ? "cursor-pointer text-secondary-foreground hover:text-foreground focus-visible:text-foreground hover:bg-secondary rounded-lg transition-colors"
          : "text-secondary-foreground"
    );
    isEditing = (
      <InlineEditableTitle
        isEditing={isEditing2}
        editValue={isEditing}
        inputRef={inputRef}
        setEditValue={setEditValue}
        handleKeyDown={handleKeyDown}
        handleBlur={handleBlur}
        inputClassName="min-w-[50px] max-w-full"
        inputStyle={{
          fieldSizing: "content",
        }}
      />
    );
    inputRef = !!href && !isEditing2;
    setEditValue = !inputRef && !!effectiveOnClick && !isEditing2;
    handleKeyDown = getAccessibleButtonProps(effectiveOnClick);
    handleBlur = inputRef || setEditValue;
    var ref4 = React.useRef(null),
      ref = React.useCallback((current) => {
        ref4.current = current;
      }, []);
    React.useEffect(() => {
      if (isEditing2) ref3.current = false;
      else if (ref3.current) {
        ref3.current = false;
        var activeElement = document.activeElement;
        if (!(!document.hasFocus() || (activeElement && activeElement !== document.body))) {
          ref4.current?.focus();
        }
      }
    }, [isEditing2]);
    return (
      <>
        {inputRef ? (
          <a
            ref={ref}
            href={href}
            draggable={false}
            data-testid="breadcrumb-segment"
            aria-label={accessibleNamePrefix}
            aria-describedby={description ? id : undefined}
            aria-current={isCurrent ? "page" : undefined}
            className={joinClassNames(
              handleLocalKeyDown,
              "no-underline",
              !effectiveOnClick && "cursor-auto",
              "focus-visible:![--tw-ring-inset:inset]"
            )}
            style={style3}
            data-tooltip-id={inlineRename ? onClick : undefined}
            onClick={(event) => {
              if (!isModifiedClickEvent(event)) {
                event.preventDefault();
                effectiveOnClick?.();
              }
            }}
          >
            {isEditing}
          </a>
        ) : (
          <span
            ref={ref}
            data-testid="breadcrumb-segment"
            {...(setEditValue ? handleKeyDown : undefined)}
            aria-label={setEditValue ? accessibleNamePrefix : undefined}
            aria-describedby={setEditValue && description ? id : undefined}
            className={joinClassNames(
              handleLocalKeyDown,
              setEditValue && "focus-visible:![--tw-ring-inset:inset]"
            )}
            style={effectiveOnClick || isEditing2 ? style3 : undefined}
            data-tooltip-id={inlineRename ? onClick : undefined}
          >
            {isEditing}
          </span>
        )}
        {handleBlur && description && (
          <span id={id} hidden>
            {description}
          </span>
        )}
        {inlineRename && (
          <CompactTooltipBaseUi id={onClick} content="Edit Conversation Title" place="right" />
        )}
      </>
    );
  };
  BreadcrumbNav = ({ segments: segments, ariaLabel = "Breadcrumb" }) => (
    <nav
      aria-label={ariaLabel}
      className="flex items-center overflow-hidden min-w-0 text-secondary-foreground"
    >
      <ol className="flex items-center whitespace-nowrap overflow-hidden min-w-0 list-none m-0 p-0">
        {segments.map((item, index) => {
          var hasNextSegment = index < segments.length - 1;
          return (
            <li
              key={index}
              className={joinClassNames(
                "flex items-center",
                hasNextSegment ? "min-w-0 overflow-hidden shrink-[2]" : "min-w-0 overflow-hidden"
              )}
            >
              {item.icon}
              <BreadcrumbSegment
                name={item.name}
                onClick={item.onClick}
                href={item.href}
                accessibleNamePrefix={item.accessibleNamePrefix}
                description={item.description}
                isCurrent={!hasNextSegment}
                onRename={item.onRename}
                isEditing={item.isEditing}
                onCancel={item.onCancel}
              />
              {hasNextSegment && (
                <span
                  aria-hidden="true"
                  className="font-light text-secondary-foreground mx-0.5 flex-shrink-0 -translate-y-px"
                >
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
  EMPTY_GROUP_REGISTRY = {};
  EMPTY_CONVERSATION_GROUPS = [];
  useConversationForkActions = (cascadeId) => {
    var { fork: fork } = useConversationCapabilities(cascadeId),
      { forkTargets: forkTargets } = useForkTargets({
        cascadeId: cascadeId,
      }),
      { runFork: runFork } = useForkConversation();
    return React.useMemo(
      () =>
        cascadeId && fork
          ? forkTargets.map(({ target: target, label: label }) => ({
              label: label,
              onClick: () => {
                runFork(cascadeId, -1, target);
              },
            }))
          : [],
      [cascadeId, fork, forkTargets, runFork]
    );
  };
  renderGroupMenuIcon = (name) => (
    <SymbolIcon name={name} size={16} className="shrink-0 text-secondary-foreground" />
  );
  useConversationCopyActions = (cascadeId) => {
    var projectManagementService = useProjectManagementService(),
      { product: product } = useAgentWindowConfig(),
      conversationTitle = useConversationTitle(cascadeId),
      environmentName = useEnvironmentName(cascadeId),
      projectId = useTrajectorySummary(cascadeId)?.trajectoryMetadata?.projectId,
      projectStateProvider = React.useMemo(() => {
        if (projectId) return projectManagementService.getProjectStateProvider(projectId);
      }, [projectId, projectManagementService]),
      name = useObservableState(projectStateProvider)?.project.name;
    return React.useMemo(() => {
      var copyActions = [];
      if (!cascadeId) return copyActions;
      if (conversationTitle) {
        copyActions.push({
          label: "Conversation Name",
          onClick: () => void copyTextToClipboard(conversationTitle),
        });
      }
      copyActions.push({
        label: "Conversation ID",
        onClick: () => void copyTextToClipboard(cascadeId),
      });
      if (environmentName) {
        copyActions.push({
          label: `${product.isGoogleInternal ? "Worktree" : "Workspace"} Name`,
          onClick: () => void copyTextToClipboard(environmentName),
        });
      }
      if (name) {
        copyActions.push({
          label: "Project Name",
          onClick: () => void copyTextToClipboard(name),
        });
      }
      return copyActions;
    }, [cascadeId, conversationTitle, environmentName, product.isGoogleInternal, name]);
  };
  renderMenuSymbolIcon = (name) => (
    <SymbolIcon name={name} size={16} className="text-secondary-foreground shrink-0" />
  );
  buildConversationSubmenuItems = (prefix, items) =>
    items.map((item, index) => ({
      id: `${prefix}-${index}`,
      label: item.label,
      accelerator: item.shortcut,
      testId: `conversation-${prefix}-${item.label.toLowerCase().replace(/\s+/g, "-")}`,
      onClick: item.onClick,
    }));
  ConversationMenuItems = ({ cascadeId: cascadeId, ...props }) => {
    cascadeId = useConversationMenuItems(cascadeId, props);
    return <DropdownMenuItemList items={cascadeId} />;
  };
  ConversationKebabMenu = React.memo(function ({ onOpenChange: onOpenChange, ...props }) {
    return (
      <DropdownMenu onOpenChange={onOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="More options"
            data-testid="conversation-kebab"
            onClick={(event) => void event.stopPropagation()}
          >
            <SymbolIcon name="more_vert" size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="bottom"
          align="start"
          className="min-w-[180px]"
          finalFocus={false}
        >
          <ConversationMenuItems {...props} />
        </DropdownMenuContent>
      </DropdownMenu>
    );
  });
  HoverCardMetaRow = ({ icon: icon, children: children }) => (
    <div className="flex items-center gap-1 text-sm text-muted-foreground">
      <span className="shrink-0 flex items-center">{icon}</span>
      <span className="truncate">{children}</span>
    </div>
  );
  ConversationHoverCardBody = ({ cascadeId: cascadeId, sections: sections }) => {
    var conversationTitle = useConversationTitle(cascadeId),
      trajectorySummary = useTrajectorySummary(cascadeId),
      environmentName = useEnvironmentName(cascadeId),
      conversationProjectLabel = useConversationProjectLabel(cascadeId),
      hasEnvironment = useHasCascadeEnvironment(cascadeId),
      kindLabel = useIsSidebarRedesignEnabled(),
      { isScheduled: isScheduled, isCloud: isCloud } = useTrajectorySummaryMeta(cascadeId);
    kindLabel = kindLabel
      ? [isScheduled && "Scheduled", isCloud && "Remote"].filter(Boolean).join(" \u00b7 ")
      : "";
    var forkParentConversationId = trajectorySummary?.forkParentConversationId || undefined,
      trajectoryTitle = useTrajectoryTitle(forkParentConversationId);
    hasEnvironment =
      (useFeatureManager().get("vcsWorkspaceCreation")?.worktrees ?? false) && hasEnvironment;
    environmentName = environmentName ?? "";
    var isPendingUserInteraction = useIsPendingUserInteraction(cascadeId),
      pendingWaitingStep = usePendingWaitingStep(cascadeId),
      isRunning = useIsConversationRunning(cascadeId),
      status = trajectorySummary?.status ?? cortexPb.CascadeRunStatus.UNSPECIFIED,
      isBackgroundWorking2 = useHasRunningSubagents(cascadeId),
      isUnread = useSelector((state) => selectActiveOrParentCascadeId(state) === cascadeId);
    isUnread = useIsConversationUnread(cascadeId, isUnread);
    var { isBackgroundWorking: isBackgroundWorking, isWorking: isWorking } =
        getCascadeWorkingStatus(trajectorySummary, isBackgroundWorking2),
      statusLabel = trajectorySummary?.backgroundTaskCount ?? 0;
    isRunning = (isRunning && !isBackgroundWorking) || isWorking;
    isBackgroundWorking2 =
      !isPendingUserInteraction &&
      status !== cortexPb.CascadeRunStatus.CANCELING &&
      !isRunning &&
      (isBackgroundWorking || (!isUnread && statusLabel > 0));
    statusLabel = Math.max(statusLabel, 1);
    statusLabel = isPendingUserInteraction
      ? "Action required"
      : status === cortexPb.CascadeRunStatus.CANCELING
        ? "Canceling"
        : isRunning
          ? "Working"
          : isBackgroundWorking2
            ? `${statusLabel} task${statusLabel === 1 ? "" : "s"} running`
            : isUnread
              ? "Unread"
              : null;
    var updatedLabel = React.useMemo(() => {
      var lastUserInputTime =
        trajectorySummary?.lastUserInputTime || trajectorySummary?.trajectoryMetadata?.createdAt;
      if (lastUserInputTime)
        try {
          let date = timestampDate(lastUserInputTime);
          if (!isNaN(date.getTime())) {
            var timeString = date.toLocaleTimeString(undefined, {
              hour: "numeric",
              minute: "2-digit",
            });
            return date.toDateString() === new Date().toDateString()
              ? `Updated ${timeString}`
              : `Updated ${date.toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                })}, ${timeString}`;
          }
        } catch {}
    }, [trajectorySummary?.lastUserInputTime, trajectorySummary?.trajectoryMetadata?.createdAt]);
    return (
      <>
        <div className="flex flex-col gap-1.5 p-3">
          <div className="text-foreground line-clamp-3 leading-snug break-words">
            {conversationTitle}
          </div>
          <div className="flex flex-col gap-1.5">
            {conversationProjectLabel && (
              <HoverCardMetaRow icon={<ProjectGlyphIcon conversationId={cascadeId} />}>
                {conversationProjectLabel}
              </HoverCardMetaRow>
            )}
            {hasEnvironment && (
              <HoverCardMetaRow icon={<SymbolIcon name="call_split" size={14} />}>
                {environmentName}
              </HoverCardMetaRow>
            )}
            {forkParentConversationId && (
              <HoverCardMetaRow icon={<SymbolIcon name="fork_left" size={14} />}>
                {trajectoryTitle ? `Forked from ${trajectoryTitle}` : "Forked conversation"}
              </HoverCardMetaRow>
            )}
            {kindLabel && (
              <HoverCardMetaRow
                icon={<SymbolIcon name={isScheduled ? "schedule" : "cloud"} size={14} />}
              >
                <span data-testid="conversation-hover-card-kind">{kindLabel}</span>
              </HoverCardMetaRow>
            )}
            {updatedLabel && (
              <HoverCardMetaRow icon={<SymbolIcon name="schedule" size={14} />}>
                {updatedLabel}
              </HoverCardMetaRow>
            )}
            {statusLabel && (
              <HoverCardMetaRow
                icon={
                  <AgentStatusIcon
                    isPendingUserInteraction={isPendingUserInteraction}
                    toolName={pendingWaitingStep?.metadata?.toolCall?.name}
                    isLoading={status === cortexPb.CascadeRunStatus.CANCELING || isRunning}
                    isBackgroundWorking={isBackgroundWorking2}
                    isUnread={isUnread}
                    size={14}
                  />
                }
              >
                {statusLabel}
              </HoverCardMetaRow>
            )}
          </div>
        </div>
        {sections}
      </>
    );
  };
  ConversationHoverCard = ({ cascadeId: cascadeId, sections: sections }) => (
    <HoverOverlayPortal>
      <HoverOverlayPositioner
        side="right"
        align="start"
        alignOffset={-6}
        collisionAvoidance={{
          side: "none",
          align: "none",
        }}
      >
        <HoverOverlayPopup className="!p-0 !gap-0 overflow-hidden">
          <ConversationHoverCardBody cascadeId={cascadeId} sections={sections} />
        </HoverOverlayPopup>
      </HoverOverlayPositioner>
    </HoverOverlayPortal>
  );
  noopDecorationToggle = () => {};
  EMPTY_SPLIT_GROUPS = [];
  HoveredSplitGroupContext = React.createContext(undefined);
  ConversationRow = React.memo(
    ({
      cascadeId: cascadeId,
      variant = "sidebar",
      customSubtitle: customSubtitle,
      subtitleContext: subtitleContext,
      isIndented: isIndented,
      isScrolling: isScrolling,
      isDragActive: isDragActive,
      showChatIcon = false,
      shortcutLabel: shortcutLabel,
    }) => {
      var ref2 = React.useRef(null),
        dispatch = useDispatch(),
        logClickEvent = useLogClickEvent(),
        onConversationSwitch = useOnConversationSwitch(),
        { toggleSidebar: toggleSidebar } = useSidebarOpenContext(),
        featureManager = useFeatureManager(),
        decorations = useSidebarDecorations(),
        isSidebarModal = useIsSidebarModal(),
        isTouchInput = useIsTouchInput(),
        isMobileLayout = useIsMobileLayout(),
        isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
        isRedesignedSidebar = variant === "sidebar" && isSidebarRedesignEnabled,
        openConversation = useOpenConversation(),
        focusMatchingSplitPane = useFocusMatchingSplitPane(),
        battleModeInfo = useBattleModeInfo(cascadeId),
        isBattleMode = !!battleModeInfo,
        id = useStableUuid(),
        id2 = useStableUuid(),
        id3 = useStableUuid(),
        id4 = useStableUuid(),
        id5 = useStableUuid(),
        {
          isArchived: isArchived,
          isScheduled: isScheduled,
          projectId: projectId,
          isCloud: isCloud,
        } = useTrajectorySummaryMeta(cascadeId),
        conversationTitle = useConversationTitle(cascadeId) || "",
        isCoordinatorEnabled = !!featureManager.get("coordinatorAgents")?.enabled,
        isCoordinatorConversation = useIsCoordinatorConversation(cascadeId) && isCoordinatorEnabled,
        isBattleResolved = battleModeInfo?.status === "resolved",
        subConversationsStatus = useSubConversationsStatus(cascadeId),
        battleId = useBattleId(),
        selector =
          useSelector((state) => selectActiveOrParentCascadeId(state) === cascadeId) ||
          battleId === cascadeId,
        isConversationOpenInRoute = useIsConversationOpenInRoute(cascadeId),
        isSelected = selector || isConversationOpenInRoute,
        isSplitViewEnabled = useIsSplitViewEnabled(),
        { getGroupForConversation: getGroupForConversation } = useSplitConversationGroups(),
        { hoveredGroup: hoveredGroup, setHoveredGroup: setHoveredGroup } = useHoveredSplitGroup(),
        isSidebar = variant === "sidebar",
        groupForConversation = getGroupForConversation(cascadeId),
        isSplitGroupHovered = !!(
          isSidebar &&
          isSplitViewEnabled &&
          groupForConversation &&
          hoveredGroup &&
          groupForConversation.every((item) => hoveredGroup.includes(item)) &&
          groupForConversation.length === hoveredGroup.length
        ),
        handleMouseEnter = React.useCallback(() => {
          if (!isDragActive) {
            if (isSidebar && isSplitViewEnabled && groupForConversation) {
              setHoveredGroup(groupForConversation);
            }
          }
        }, [isDragActive, isSidebar, isSplitViewEnabled, groupForConversation, setHoveredGroup]),
        handleMouseLeave = React.useCallback(() => {
          if (isSidebar && isSplitViewEnabled) {
            setHoveredGroup(undefined);
          }
        }, [isSidebar, isSplitViewEnabled, setHoveredGroup]),
        {
          handleArchive: handleArchive,
          handleRestore: handleRestore,
          handleMarkAsRead: handleMarkAsRead,
          handleMarkAsUnread: handleMarkAsUnread,
          handleRename: handleRename,
          handleDelete: handleDelete,
          showDeleteModal: showDeleteModal,
          setShowDeleteModal: setShowDeleteModal,
          showLoadingSpinner: showLoadingSpinner,
          handleCloseDeleteModal: handleCloseDeleteModal,
          isArchiveSupported: isArchiveSupported,
          handlePin: handlePin,
          handleUnpin: handleUnpin,
          handleStop: handleStop,
          handleShare: handleShare,
          showShareModal: showShareModal,
          shareUrl: shareUrl,
          handleCloseShareModal: handleCloseShareModal,
          onShare: onShare,
        } = useConversationActions(cascadeId),
        [isMenuOpen, handleOpenChange] = React.useState(false),
        db = React.useCallback(() => {
          setShowDeleteModal(true);
        }, [setShowDeleteModal]),
        isSharingEnabled = featureManager.get("conversationSharing") ?? false,
        handleShareClick = React.useCallback(() => {
          handleShare();
        }, [handleShare]),
        canArchive = isArchiveSupported && !isArchived,
        handleArchiveClick = React.useCallback(() => {
          logClickEvent(analyticsEvents.HISTORY_ITEM_ARCHIVE, "conversation_menu_archive");
          handleArchive();
        }, [handleArchive, logClickEvent]),
        [, setPinnedConversationsOrder] = usePinnedConversationsOrder(),
        isConversationPinned = useIsConversationPinned(cascadeId),
        handleClick = React.useCallback(
          (event) => {
            event?.stopPropagation();
            setPinnedConversationsOrder((prevOrder) => {
              prevOrder = prevOrder ?? [];
              return prevOrder.includes(cascadeId)
                ? prevOrder.filter((item) => item !== cascadeId)
                : [cascadeId, ...prevOrder];
            });
            if (isConversationPinned) {
              handleUnpin(event);
            } else {
              handlePin(event);
            }
          },
          [cascadeId, isConversationPinned, setPinnedConversationsOrder, handlePin, handleUnpin]
        ),
        isConversationCommandTarget = useIsConversationCommandTarget(
          isRedesignedSidebar ? undefined : cascadeId
        ),
        keybindingLabel = useKeybindingLabel(
          isConversationCommandTarget && !isSidebarRedesignEnabled
            ? BASE_COMMAND_METADATA[
                isConversationPinned
                  ? "conversationView.unpinConversation"
                  : "conversationView.pinConversation"
              ]
            : undefined
        ),
        keybindingLabel2 = useKeybindingLabel(
          isConversationCommandTarget && !isRedesignedSidebar
            ? BASE_COMMAND_METADATA["conversationView.archiveConversation"]
            : undefined
        ),
        archiveTooltip = React.useMemo(
          () =>
            keybindingLabel2 ? (
              <>
                Archive Conversation
                <span className="ml-1 text-muted-foreground">{keybindingLabel2}</span>
              </>
            ) : (
              "Archive Conversation"
            ),
          [keybindingLabel2]
        ),
        pinTooltip = React.useMemo(() => {
          var pinLabel = isConversationPinned ? "Unpin" : "Pin";
          return keybindingLabel ? (
            <>
              {pinLabel}
              <span className="ml-1 text-muted-foreground">{keybindingLabel}</span>
            </>
          ) : (
            pinLabel
          );
        }, [isConversationPinned, keybindingLabel]),
        conversationSubtitle = useConversationSubtitle(
          cascadeId,
          isConversationPinned && !isArchived && variant === "sidebar",
          subtitleContext
        ),
        conversationProjectId = useConversationProjectId(cascadeId),
        project = useSidebarProjectLabel(conversationProjectId),
        isOutsideProject = !projectId || projectId === "outside-of-project",
        subtitleParts = React.useMemo(() => {
          if (variant === "sidebar") return conversationSubtitle.parts;
          if (subtitleContext?.setting !== "off") {
            if (subtitleContext?.groupBy === "project" || subtitleContext?.groupBy === "repo")
              return conversationSubtitle.parts;
            if (isOutsideProject)
              return {
                standalone: "Outside of Project",
              };
            if (conversationSubtitle.parts) return conversationSubtitle.parts;
            if (customSubtitle)
              return {
                plain: customSubtitle,
              };
            if (project && project.toLowerCase() !== "standalone")
              return {
                project: project,
              };
          }
        }, [
          variant,
          subtitleContext,
          isOutsideProject,
          conversationSubtitle.parts,
          customSubtitle,
          project,
        ]),
        subtitleText = subtitleParts
          ? [
              subtitleParts.project,
              subtitleParts.worktree,
              subtitleParts.standalone,
              subtitleParts.plain,
            ]
              .filter(Boolean)
              .join(" / ")
          : "",
        subtitlePartClassNames = getSubtitlePartClassNames(subtitleParts ?? {}),
        isConversationRunning = useIsConversationRunning(cascadeId),
        {
          isEditing: isEditing,
          editValue: editValue,
          inputRef: inputRef,
          startEditing: startEditing,
          setEditValue: setEditValue,
          handleKeyDown: handleKeyDown,
          handleBlur: handleBlur,
        } = useInlineRename(conversationTitle, handleRename),
        ref = React.useRef(null),
        handleKeyDown2 = React.useCallback(
          (event) => {
            if (event.key !== "Enter" && event.key !== "Escape") {
              handleKeyDown(event);
            } else {
              ReactDOM.flushSync(() => {
                handleKeyDown(event);
              });
              ref.current?.focus();
            }
          },
          [handleKeyDown]
        ),
        isUnread = useIsConversationUnread(cascadeId, isSelected),
        buildBindings = useBuildBindings(),
        buildConversationMetadataPairs = buildBindings?.gil?.buildConversationMetadataPairs,
        ShareConversationModal = buildBindings?.internalModalsOnboarding?.ShareConversationModal,
        handleActivate = React.useCallback(() => {
          dtc({
            pairs: buildConversationMetadataPairs?.(cascadeId),
          });
          if (variant === "history") {
            logClickEvent(analyticsEvents.HISTORY_ITEM_FOCUS, "history_row_item");
          }
          if (isBattleMode && !isBattleResolved) {
            openConversation(cascadeId);
          } else {
            if (!focusMatchingSplitPane((paneCascadeId) => paneCascadeId === cascadeId)) {
              if (groupForConversation && groupForConversation.length > 1) {
                openConversation(groupForConversation, {
                  focusedId: cascadeId,
                });
              } else {
                onConversationSwitch(cascadeId);
                openConversation(cascadeId);
                dispatch(setMagicWorkspaceSelected(false));
              }
            }
          }
          if (isSidebarModal) {
            toggleSidebar();
          }
        }, [
          buildConversationMetadataPairs,
          cascadeId,
          dispatch,
          focusMatchingSplitPane,
          isBattleResolved,
          isSidebarModal,
          isBattleMode,
          logClickEvent,
          onConversationSwitch,
          groupForConversation,
          openConversation,
          toggleSidebar,
          variant,
        ]),
        buildHref = useBuildHref({
          to: "/c/$cascadeId",
          params: {
            cascadeId: cascadeId,
          },
        }),
        resolveParentUrl = useResolveParentUrl(),
        itemsRef = React.useRef([]),
        [shouldSyncMenuItems, setShouldSyncMenuItems] = React.useState(false),
        handleContextMenuCapture = React.useCallback(() => {
          if (!shouldSyncMenuItems) {
            ReactDOM.flushSync(() => {
              setShouldSyncMenuItems(true);
            });
          }
        }, [shouldSyncMenuItems]),
        items = React.useCallback(() => {
          handleContextMenuCapture();
          return itemsRef.current;
        }, [handleContextMenuCapture]),
        [showCreateGroupModal, setShowCreateGroupModal] = React.useState(false),
        onCreateGroup = React.useCallback(() => {
          setShowCreateGroupModal(true);
        }, []),
        handleClose = React.useCallback(() => {
          setShowCreateGroupModal(false);
        }, []),
        callbacks = {
          onRenameClick: startEditing,
          onPinClick: variant === "sidebar" ? handleClick : undefined,
          onDeleteClick: db,
          onMarkAsReadClick: isUnread ? handleMarkAsRead : handleMarkAsUnread,
          onArchiveClick: canArchive ? handleArchiveClick : undefined,
          onShareClick: isSharingEnabled ? handleShareClick : undefined,
          onCreateGroup: onCreateGroup,
          isUnread: isUnread,
          isArchived: isArchived,
          onRestoreClick: isArchiveSupported ? handleRestore : undefined,
          onStopClick: isConversationRunning ? handleStop : undefined,
        },
        isDesktopRedesignedSidebar =
          variant === "sidebar" && !isMobileLayout && isSidebarRedesignEnabled,
        selector2 = useSelector((state) => {
          var hasDraft;
          if ((hasDraft = isDesktopRedesignedSidebar && !isSelected))
            hasDraft = (state = state.inputDrafts.drafts[cascadeId])
              ? (state.media?.length ?? 0) > 0
                ? true
                : state.editorStateJson?.root
                  ? !isEditorStateEmpty2(state.editorStateJson)
                  : false
              : false;
          return hasDraft;
        }),
        redesignedStatusBadges = isDesktopRedesignedSidebar ? (
          selector2 ? (
            <span className="flex shrink-0 items-center gap-1.5">
              <span
                role="img"
                aria-label="Unsent draft"
                title="Unsent draft"
                className="flex shrink-0 items-center text-foreground opacity-60"
                data-testid="conversation-row-draft"
              >
                <SymbolIcon name="edit_line" size={16} />
              </span>
              <ConversationStatusBadges cascadeId={cascadeId} timestamp="none" />
            </span>
          ) : (
            <ConversationStatusBadges cascadeId={cascadeId} timestamp="idleOnly" />
          )
        ) : null,
        subtitleElement = subtitleParts ? (
          <span className="flex items-center gap-1 w-full min-w-0 text-sm text-left text-muted-foreground select-none">
            {subtitleParts.standalone && (
              <>
                <SymbolIcon name="chat" size={14} className="shrink-0" />
                <span className={subtitlePartClassNames.standalone}>
                  {subtitleParts.standalone}
                </span>
              </>
            )}
            {subtitleParts.plain && (
              <span className={subtitlePartClassNames.plain}>{subtitleParts.plain}</span>
            )}
            {subtitleParts.project && (
              <>
                <ProjectGlyphIcon conversationId={cascadeId} />
                <span className={subtitlePartClassNames.project}>{subtitleParts.project}</span>
              </>
            )}
            {subtitleParts.worktree && (
              <>
                <SymbolIcon name="call_split" size={14} className="shrink-0" />
                <span className={subtitlePartClassNames.worktree}>{subtitleParts.worktree}</span>
              </>
            )}
          </span>
        ) : null,
        rowBg =
          variant === "sidebar"
            ? isSelected
              ? isSidebarRedesignEnabled
                ? "var(--background)"
                : "var(--sidebar-secondary)"
              : isSplitGroupHovered
                ? "color-mix(in srgb, var(--sidebar-secondary) 50%, var(--sidebar))"
                : "var(--sidebar)"
            : selector
              ? "var(--muted)"
              : "var(--background)",
        decorationSlots = decorations.map((decoration) => (
          <ConversationRowDecorationSlot
            key={decoration.id}
            decoration={decoration}
            cascadeId={cascadeId}
            rowBg={rowBg}
          />
        )),
        isIndentedInGroup =
          (subtitleContext?.groupBy === "project" ||
            subtitleContext?.groupBy === "repo" ||
            subtitleContext?.groupBy === "location") &&
          !!isIndented,
        cloudIcon =
          !isCloud || isIndentedInGroup || subtitleParts?.project ? null : (
            <SymbolIcon
              name="cloud"
              size={14}
              className="shrink-0"
              data-testid="conversation-cloud-icon"
            />
          ),
        visibleShortcutLabel =
          !isRedesignedSidebar || isTouchInput || isEditing || isDragActive || isMenuOpen
            ? undefined
            : shortcutLabel,
        rowContent = (
          <div className="w-full h-full">
            {((refCallback) => (
              <>
                {shouldSyncMenuItems && (
                  <ConversationMenuItemsSync
                    cascadeId={cascadeId}
                    callbacks={callbacks}
                    itemsRef={itemsRef}
                  />
                )}
                <ContextMenu items={items} disabled={isEditing} className="w-full h-full">
                  <div
                    ref={(current) => {
                      ref2.current = current;
                      if (refCallback) {
                        refCallback(current);
                      }
                    }}
                    onContextMenuCapture={handleContextMenuCapture}
                    onTouchStartCapture={handleContextMenuCapture}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    data-testid={`conversation-row-${variant}`}
                    data-cascade-id={cascadeId}
                    data-pinned={isConversationPinned ? "true" : "false"}
                    data-battle-arms={subConversationsStatus}
                    data-subtext={subtitleText}
                    data-selected={
                      (variant === "sidebar" ? isSelected : selector) ? "true" : "false"
                    }
                    style={{
                      "--row-bg": rowBg,
                    }}
                    className={joinClassNames(
                      "relative w-full select-none [-webkit-touch-callout:none] cursor-pointer rounded-lg flex flex-row justify-between",
                      variant === "sidebar" && "agy-sidebar-row",
                      !isDragActive && "group",
                      variant === "history"
                        ? joinClassNames("items-start py-2", isMobileLayout ? "px-2" : "px-3")
                        : isDesktopRedesignedSidebar
                          ? joinClassNames(
                              "rounded-[7px]",
                              isIndented ? "pl-2.5 pr-2" : "px-2",
                              "py-1.5",
                              subtitleElement ? "items-start" : "items-center"
                            )
                          : joinClassNames(
                              isIndented ? "pl-[30px] pr-2" : "px-2",
                              "py-1.5",
                              subtitleElement ? "items-start" : "items-center"
                            ),
                      variant === "sidebar"
                        ? isSelected
                          ? isSidebarRedesignEnabled
                            ? "bg-background shadow-sm ring-1 ring-inset ring-border"
                            : "bg-sidebar-secondary"
                          : isSplitGroupHovered
                            ? "bg-sidebar-secondary/50"
                            : "hover:bg-sidebar-muted hover:![--row-bg:var(--sidebar-muted)]"
                        : selector
                          ? "bg-muted"
                          : "hover:bg-muted hover:![--row-bg:var(--muted)]"
                    )}
                  >
                    <ButtonLink
                      ref={ref}
                      href={resolveParentUrl(buildHref)}
                      draggable={false}
                      onActivate={handleActivate}
                      variant="custom"
                      size="custom"
                      onDoubleClick={(event) => {
                        event.preventDefault();
                        if (!isEditing) {
                          startEditing();
                        }
                      }}
                      aria-label={conversationTitle}
                      className={joinClassNames(
                        "absolute inset-0 rounded-lg no-underline focus-visible:![--tw-ring-inset:inset]",
                        isEditing && "pointer-events-none"
                      )}
                    />
                    <div
                      className={joinClassNames(
                        "relative flex gap-2 grow min-w-0",
                        variant === "history" ? "items-start" : "items-center",
                        isEditing ? "pointer-events-auto" : "pointer-events-none"
                      )}
                    >
                      {isCoordinatorConversation && <CoordinatorRowIcon cascadeId={cascadeId} />}
                      {showChatIcon && isDesktopRedesignedSidebar && !isCoordinatorConversation && (
                        <span
                          className="-mr-0.5 flex h-4 w-4 shrink-0 translate-y-[1.5px] items-center justify-center"
                          data-testid="conversation-row-chat-icon"
                        >
                          <SymbolIcon
                            name="chat_bubble"
                            size={14}
                            className="shrink-0 text-muted-foreground group-hover:text-secondary-foreground"
                          />
                        </span>
                      )}
                      <div
                        className={joinClassNames(
                          "flex flex-col items-start min-w-0 transition-opacity w-full",
                          isSelected ? "" : "text-secondary-foreground group-hover:text-foreground"
                        )}
                      >
                        <InlineEditableTitle
                          isEditing={isEditing}
                          editValue={editValue}
                          inputRef={inputRef}
                          setEditValue={setEditValue}
                          handleKeyDown={handleKeyDown2}
                          handleBlur={handleBlur}
                          onDoubleClickSpan={startEditing}
                          inputClassName="truncate text-left w-full"
                          spanClassName="truncate text-left w-full"
                        />
                        {subtitleElement}
                      </div>
                    </div>
                    <div
                      className={joinClassNames(
                        "relative flex items-center shrink-0 ml-2 pointer-events-none",
                        variant === "sidebar" && subtitleElement && "h-[1lh]",
                        variant === "history" && "mt-0.5",
                        isEditing && "hidden"
                      )}
                    >
                      <div
                        className={joinClassNames(
                          "relative flex items-center",
                          visibleShortcutLabel && "min-h-[1lh]"
                        )}
                      >
                        <div
                          className={joinClassNames(
                            "agy-row-actions absolute top-0 bottom-0 -right-1 pl-6 flex items-center justify-end gap-0.5 z-10",
                            visibleShortcutLabel && "agy-shortcut-masked-actions",
                            !isDragActive && "[&>*]:pointer-events-auto",
                            isTouchInput
                              ? "hidden"
                              : isMenuOpen
                                ? "opacity-100"
                                : "can-hover:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-has-[:focus-visible]:opacity-100 has-[:focus-visible]:opacity-100"
                          )}
                          style={{
                            background:
                              "linear-gradient(to right, transparent 0%, var(--row-bg) 25%)",
                          }}
                        >
                          {isArchived ? (
                            <>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setShowDeleteModal(true);
                                }}
                                data-testid="conversation-delete-button"
                                data-tooltip-id={id3}
                              >
                                <SymbolIcon name="delete" size={16} />
                              </Button>
                              {isArchiveSupported && (
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={(event) => {
                                    logClickEvent(
                                      analyticsEvents.HISTORY_ITEM_RESTORE,
                                      "restore_button"
                                    );
                                    handleRestore(event);
                                  }}
                                  data-testid="conversation-restore-button"
                                  data-tooltip-id={id}
                                >
                                  <SymbolIcon name="unarchive" size={16} />
                                </Button>
                              )}
                            </>
                          ) : (
                            <>
                              {isConversationRunning ? (
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={handleStop}
                                  aria-label="Stop execution"
                                  data-tooltip-id={id5}
                                >
                                  <SymbolIcon name="stop_circle" size={16} />
                                </Button>
                              ) : (
                                !isRedesignedSidebar &&
                                isArchiveSupported &&
                                !isCoordinatorConversation && (
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={(event) => {
                                      logClickEvent(
                                        analyticsEvents.HISTORY_ITEM_ARCHIVE,
                                        "archive_button"
                                      );
                                      handleArchive(event);
                                    }}
                                    aria-label="Archive conversation"
                                    data-testid="conversation-archive-button"
                                    data-tooltip-id={id2}
                                  >
                                    <SymbolIcon name="archive" size={16} />
                                  </Button>
                                )
                              )}
                              {variant === "sidebar" &&
                                !isSidebarRedesignEnabled &&
                                !isCoordinatorConversation && (
                                  <Button
                                    size="icon"
                                    variant="ghost"
                                    onClick={handleClick}
                                    aria-label={
                                      isConversationPinned
                                        ? "Unpin conversation"
                                        : "Pin conversation"
                                    }
                                    data-testid="conversation-pin-button"
                                    data-tooltip-id={id4}
                                  >
                                    <SymbolIcon
                                      name={isConversationPinned ? "keep_off" : "keep"}
                                      size={16}
                                    />
                                  </Button>
                                )}
                              <ConversationKebabMenu
                                cascadeId={cascadeId}
                                {...callbacks}
                                onOpenChange={handleOpenChange}
                              />
                            </>
                          )}
                        </div>
                        {visibleShortcutLabel && (
                          <div
                            aria-hidden="true"
                            data-testid="sidebar-row-shortcut-badge"
                            className="agy-row-shortcut-badge absolute top-0 bottom-0 right-0 pl-7 flex items-center justify-end z-20 opacity-0 pointer-events-none"
                            style={{
                              background:
                                "linear-gradient(to right, transparent 0%, var(--row-bg) 25%)",
                            }}
                          >
                            <kbd
                              className="agy-shortcut-keycap font-sans inline-flex items-center justify-center"
                              data-compact-glyphs={
                                visibleShortcutLabel.includes("+") ? undefined : "true"
                              }
                            >
                              {visibleShortcutLabel}
                            </kbd>
                          </div>
                        )}
                        <div
                          className={joinClassNames(
                            "agy-row-status flex items-center gap-1.5",
                            visibleShortcutLabel && "agy-shortcut-masked-status",
                            !isTouchInput &&
                              (isMenuOpen
                                ? "opacity-0"
                                : "group-hover:opacity-0 group-has-[:focus-visible]:opacity-0 has-[:focus-visible]:opacity-0")
                          )}
                        >
                          {isBattleMode && !isBattleResolved && (
                            <SymbolIcon
                              name="swords"
                              size={14}
                              className="text-muted-foreground shrink-0"
                            />
                          )}
                          {isScheduled && !isRedesignedSidebar && (
                            <SymbolIcon
                              name="schedule"
                              size={14}
                              className="text-muted-foreground shrink-0"
                            />
                          )}
                          {variant === "sidebar" && isConversationPinned && isArchived && (
                            <SymbolIcon
                              name="keep"
                              size={14}
                              className="text-muted-foreground shrink-0"
                              data-testid="conversation-pinned-indicator"
                            />
                          )}
                          {!isRedesignedSidebar && cloudIcon}
                          {decorationSlots}
                          {isDesktopRedesignedSidebar ? (
                            redesignedStatusBadges
                          ) : (
                            <ConversationStatusBadges
                              cascadeId={cascadeId}
                              timestamp={variant === "sidebar" ? "idleOnly" : "always"}
                            />
                          )}
                        </div>
                      </div>
                      {isArchived ? (
                        <>
                          {isArchiveSupported && (
                            <CompactTooltipBaseUi
                              id={id}
                              content="Restore Conversation"
                              place="top"
                            />
                          )}
                          <CompactTooltipBaseUi id={id3} content="Delete Permanently" place="top" />
                        </>
                      ) : isConversationRunning ? (
                        <CompactTooltipBaseUi id={id5} content="Stop Execution" place="top" />
                      ) : (
                        isArchiveSupported &&
                        !isRedesignedSidebar && (
                          <CompactTooltipBaseUi id={id2} place="top">
                            {archiveTooltip}
                          </CompactTooltipBaseUi>
                        )
                      )}
                      {variant === "sidebar" && !isSidebarRedesignEnabled && (
                        <CompactTooltipBaseUi id={id4} place="top">
                          {pinTooltip}
                        </CompactTooltipBaseUi>
                      )}
                    </div>
                  </div>
                </ContextMenu>
                {showDeleteModal && (
                  <DeleteConversationModal
                    isOpen={showDeleteModal}
                    onClose={handleCloseDeleteModal}
                    onDelete={handleDelete}
                    showLoadingSpinner={showLoadingSpinner}
                  />
                )}
                {showShareModal &&
                  ShareConversationModal &&
                  React.createElement(ShareConversationModal, {
                    isOpen: showShareModal,
                    onClose: handleCloseShareModal,
                    shareUrl: shareUrl,
                    onShare: onShare,
                  })}
                {showCreateGroupModal && (
                  <NewConversationGroupModal cascadeId={cascadeId} onClose={handleClose} />
                )}
              </>
            ))()}
          </div>
        );
      return variant !== "sidebar" || isTouchInput ? (
        rowContent
      ) : (
        <HoverOverlay disabled={isScrolling || isDragActive}>
          <HoverOverlayTrigger asChild>{rowContent}</HoverOverlayTrigger>
          <ConversationHoverCard
            cascadeId={cascadeId}
            sections={
              decorations.length > 0 ? (
                <ConversationHoverDecorations cascadeId={cascadeId} decorations={decorations} />
              ) : undefined
            }
          />
        </HoverOverlay>
      );
    }
  );
  CollapsibleSectionHeader = ({
    title: title,
    actions: actions,
    headerActions: headerActions,
    surface = "sidebar",
    className: className,
    isCollapsible = true,
    isCollapsed = false,
    onToggle: onToggle,
    revealActionsOnHover = false,
    isHovered = false,
    trailingActions: trailingActions,
    "data-testid": testId,
  }) => {
    var isTouchInput = useIsTouchInput(),
      isSidebarRedesignEnabled = useIsSidebarRedesignEnabled();
    actions = actions ?? headerActions;
    revealActionsOnHover =
      revealActionsOnHover &&
      (isHovered || isTouchInput
        ? "opacity-100"
        : "opacity-0 group-hover/section-header:opacity-100 group-focus-within/section-header:opacity-100");
    return (
      <div
        data-testid={testId}
        className={joinClassNames(
          "group/section-header flex items-center justify-between pl-2 py-1 select-none",
          isSidebarRedesignEnabled ? "pr-1" : "pr-1.5",
          surface === "background" ? "bg-background" : "bg-sidebar",
          className
        )}
      >
        <h2 className="text-sm opacity-50 font-medium select-none m-0 min-w-0 flex-1 flex items-center">
          {isCollapsible ? (
            <button
              type="button"
              aria-expanded={!isCollapsed}
              onClick={onToggle}
              className={joinClassNames(
                "flex min-w-0 items-center border-none bg-transparent p-0 text-left cursor-pointer font-inherit text-inherit rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                isSidebarRedesignEnabled ? "gap-1.5" : "gap-0.5"
              )}
            >
              <span className="truncate">{title}</span>
              {isSidebarRedesignEnabled ? (
                <SymbolIcon
                  name="keyboard_arrow_down"
                  size={12}
                  className={joinClassNames(
                    "shrink-0 transition-[opacity,transform] duration-150",
                    isCollapsed && "-rotate-90",
                    !isCollapsed &&
                      !isTouchInput &&
                      "opacity-0 group-hover/section-header:opacity-100 group-focus-within/section-header:opacity-100"
                  )}
                />
              ) : (
                <SymbolIcon
                  name="chevron_right"
                  size={14}
                  className={joinClassNames(
                    "shrink-0 transition-[opacity,transform] duration-150",
                    !isCollapsed && "rotate-90",
                    isCollapsed || isTouchInput
                      ? "opacity-50"
                      : "opacity-0 group-hover/section-header:opacity-50 group-focus-within/section-header:opacity-50"
                  )}
                />
              )}
            </button>
          ) : (
            <span className="truncate">{title}</span>
          )}
        </h2>
        {(actions || trailingActions) && (
          <div
            className={joinClassNames(
              "flex items-center justify-end gap-1 shrink-0 -my-1",
              !trailingActions && revealActionsOnHover
            )}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            {trailingActions ? (
              <>
                <div
                  className={joinClassNames(
                    "flex items-center justify-end gap-1",
                    revealActionsOnHover
                  )}
                >
                  {actions}
                </div>
                {trailingActions}
              </>
            ) : (
              actions
            )}
          </div>
        )}
      </div>
    );
  };
  SidebarShowMoreButton = ({
    onClick: onClick,
    children: children,
    isIndented = true,
    alignWithRowTitles: alignWithRowTitles,
  }) => (
    <div className={joinClassNames("w-full group", isIndented ? "pl-[22px]" : "")}>
      <button
        onClick={onClick}
        className={joinClassNames(
          "w-full select-none text-muted-foreground opacity-75 hover:opacity-100 cursor-pointer py-1.5 flex items-center border-none bg-transparent focus-visible:![--tw-ring-inset:inset]",
          alignWithRowTitles === "indented"
            ? "pl-2.5 rounded-[7px] hover:bg-sidebar-muted"
            : alignWithRowTitles === "flat"
              ? "pl-2 rounded-[7px] hover:bg-sidebar-muted"
              : "pl-2 rounded-lg hover:bg-muted"
        )}
      >
        {children}
      </button>
    </div>
  );
  hasReportedSidebarLoad = false;
  EMPTY_SIDEBAR_SPACING_MAP = new Map();
  EMPTY_SHORTCUT_LABEL_MAP = new Map();
  DEFAULT_REMOTE_ENVIRONMENT = {
    id: "default",
    name: "Remote",
  };
  PROJECT_BADGE_SELECTOR_OPTIONS = {
    selector: (selectorFn, b) => (selectorFn && b ? selectorFn(b) : undefined),
    equalityFn: (prev, next) =>
      prev === next || (prev?.icon === next?.icon && prev?.tooltip === next?.tooltip),
  };
  icon = <FolderPlusIcon size={16} className="text-secondary-foreground shrink-0" />;
  tag = {
    tagTitle: "Not PII/NTK",
    tagDescription: "Do not use for PII/NTK data.",
  };
  icon3 = <SymbolIcon name="terminal" size={16} className="text-secondary-foreground shrink-0" />;
  getMagicWorkspaceTooltip = (vcsType) => {
    switch (vcsType) {
      case 1:
        return "Create a new Piper (g4) workspace from your initial prompt. Customize in General Settings, under Advanced.";
      case 3:
        return "Create a new JJ workspace from your initial prompt. Customize in General Settings, under Advanced.";
      case 6:
        return "Create a new Cog (GoB) workspace from your initial prompt. Customize in General Settings, under Advanced.";
      default:
        return "Create a new Fig workspace from your initial prompt. Customize in General Settings, under Advanced.";
    }
  };
  buildLocalNewProjectEntrypoint = (context) => ({
    label: "New Project",
    tooltipText: "Select a folder.",
    disabled: false,
    icon: icon,
    onClick: context.handleStartOsFolderPicker,
    type: "NEW_PROJECT",
  });
  buildCitcWorkspaceEntrypoint = (context) => ({
    label: "CitC Workspace",
    tooltipText: "Work in a CitC workspace.",
    tag: tag,
    disabled: false,
    icon: icon,
    onClick: context.handleStartQuickCitcSelection,
    type: "VCS_WORKSPACE",
  });
  buildCogWorkspaceEntrypoint = (context) => ({
    label: "Cog Workspace",
    tooltipText: "Work in a Cog workspace.",
    tag: tag,
    disabled: false,
    icon: icon,
    onClick: () => {
      context.handleStartCogWorkspace?.();
    },
    type: "VCS_WORKSPACE",
  });
  buildAbfsWorkspaceEntrypoint = (context) => ({
    label: "ABFS Workspace (Alpha)",
    tooltipText: "Work in an ABFS workspace.",
    disabled: false,
    icon: icon,
    onClick: () => {
      context.handleStartAbfsWorkspace?.();
    },
    type: "VCS_WORKSPACE",
  });
  createNewProjectMenuItem = (context) => ({
    label: "Create Project",
    tooltipText: "Create a new project using normal folders and/or citc workspaces.",
    disabled: false,
    icon: icon,
    onClick: context.handleStartExistingFlow,
    type: "NEW_PROJECT",
  });
  sidebarDropdownEntrypoints = (context) => [
    {
      ...createNewProjectMenuItem(context),
      tooltipText: "Create a new project from one or more folders.",
    },
    ...getSshHostEntrypoints(context),
  ];
  buildNewProjectEntrypoint = (context) =>
    context.isCloudEnabled
      ? {
          ...buildLocalNewProjectEntrypoint(context),
          tooltipText: "Create a project on this computer or remotely.",
          onClick: context.handleStartExistingFlow,
        }
      : buildLocalNewProjectEntrypoint(context);
  sidebarDropdownEntrypoints2 = (context) => [
    buildNewProjectEntrypoint(context),
    ...getSshHostEntrypoints(context),
  ];
  sidebarDropdownEntrypoints3 = (context) => [buildNewProjectEntrypoint(context)];
  buildMagicWorkspaceEntrypoint = (context) => ({
    label: "New Workspace",
    tooltipText: getMagicWorkspaceTooltip(context.magicWorkspaceVcs),
    tag: tag,
    disabled: false,
    selected: !!context.isMagicWorkspaceSelected,
    type: "MAGIC_WORKSPACE",
    icon: <SparklesIcon size={16} className="text-secondary-foreground shrink-0" />,
    onClick: () => context.handleStartMagicWorkspace?.(),
    selects: "magicWorkspace",
  });
}
