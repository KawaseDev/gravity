// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (23_marketplace_and_plugins_ui)
 * Description: Agent Marketplace catalog and Plugins Manager UI
 * Top-level functions: 361 | JSX elements: 1713 | Exports: 108 | Imports from 21 modules
 */

import { React, ReactDOM } from "../runtime/vendors";
import {
  areSliceRangesEqual,
  normalizeSliceRange,
  codeiumCommonPb,
  clone,
  create,
  useAgentManagerServices,
  useToolkitServicesContext,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  remoteUriToFileUri,
  findTurnIndexForStep,
  isBlankOrGenericCommand,
  selector5,
  selector2,
  artifactSnapshotsSelector,
  backgroundTasksSelector,
  resolveTypedTrajectoryStep,
  analyticsEvents,
  uiErrorIds,
  Emitter3,
  parseUri,
  timestampDate,
  timestampMs,
  equals,
  getScheduledTimerDeadlineMs,
  sliceContainsLastStep,
  jetskiCortexPb,
} from "./04_protobuf_xstate_diff";
import {
  noopStateProvider,
  parseViewCascadeId,
  selector,
  asProjectId,
  formatAbfsWorkspaceLabel,
  useFeatureManager,
  getAbfsInstance,
  useLatestRef4,
  runtimeHosts,
  usePersistentState,
  matchesRuntimeHost,
  ProjectSchema,
  useVisualViewportHeight,
  joinClassNames,
  isRemoteCustomizations,
  UpdateCustomizationRequestSchema,
  parseValidatedJson,
  isAbfsWorkspace,
} from "./05_connectrpc_services";
import {
  createSidePanelV2Scope,
  selectIsSideBarOpen,
  ScreenReaderOnly,
  useUpdateService,
  slice,
  getUpdateButtonLabel,
  getUpdateButtonState,
  sanitizeUrl,
  triggerUpdateAction,
  addNotification,
  selectIsBottomPanelOpen,
  createPanelScope,
  getSidePanelPane,
  applyOptimisticAnnotation,
  initialTrajectorySummariesState,
  windowOpen,
  sortDescendingBy,
  getTrajectorySummary,
  selectCurrentAuthState,
  setSidePanelOpen,
  findBrowserOrAgentTabId,
  openSidePanelAndActivateTab,
  ReactReduxContext,
  resultEqualityCheck,
  tabIdPrefixes,
  hasAnyKey,
  useStore,
  stripMarkdown,
  useDispatch,
  useSelector,
  useObservableSelector,
  formatErrorMessage,
  useObservableState,
  tabId,
  SettingsContext,
  selectIsConversationPaneOpen,
  setPendingChatDrop,
  openUrlInNewTab,
  useSettingsState,
  useShowNotification,
  parseSideQuestionTabId,
  usePrefValue,
  selectDragOverChatCascadeId,
  usePrefValueStrict,
  resolveBattleModeInfo,
  selectPendingChatDrop,
  useSettingsFeature,
  announceToScreenReader,
  skipToken,
  prefersReducedMotion,
  FileSystemProvidersContext,
  usePrefersReducedMotion,
  isSidePanelTabEnabled,
  setMagicWorkspaceSelected,
  useProjectManagementService,
  useNuxesProvider,
  toggleSubagentExpanded,
  useNuxesState,
  getSidePanelV2Pane,
  expandSubagent,
  getTrajectoryWorkspaceUris,
  getLastUserInputTimeMs,
  getSummaryLastModifiedMs,
  selectArtifactComments,
} from "./06_redux_settings_zod";
import {
  SymbolIcon,
  createQuoteScopeItem,
  formatScopeItemMarkdown,
  formatUserInputPreview,
} from "./07_icons_and_svg_primitives";
import {
  actionCreator3,
  getSideQuestionCascadeIds,
  useGetChapterTitleQuery,
  selectSideQuestionTitle,
  hasNonEmptyQuoteContent,
  LoadingSpinner,
  UpgradeIcon2,
  AntigravityIcon,
  FolderPlusIcon,
  TerminalSquareIcon,
  SymbolOrTerminalIcon,
  insertContextScopeMention,
  hasDuplicateProjectName,
  normalizeWorkspaceRootUri,
  useUserEmail,
  useUserName,
  enqueueDraftSideQuestionQuote,
  useIsUserStatusLoaded,
  selectVcsResolvedState,
  insertFileScopeMention,
  AgentServiceContext,
  useAnalyticsService,
  useRecordError,
  selectHasActiveAgents,
  selectActiveTrajectoryTitles,
  useOnboardingSessionKey,
  useGetOnboardingPersonasQuery,
  AntigravityColorLogo,
  setActiveScreen,
  navigateToProjectScreen,
  selectActiveSettingsScreen,
  navigateToWorkspaceScreen,
  formatDateOrTime,
  getTrajectoryRunStatus,
  setContextProjectId,
  selectColorThemeLabel,
  formatDuration,
  collectPaneIds,
  findLayoutPaneByCascadeId,
  selectPinnedTrajectoryIds,
  setStep,
  setSelectedFolders,
  splitPane,
  selectPinnedCountByProject,
  setIsOpen,
  closePane,
  selectCoordinatorTrajectoryIds,
  useIsVoiceListeningForCascade,
  useVoiceAskQuestionProgress,
  syncVoiceAskQuestionProgress,
  appendSelectedFolders,
  selectVisibleModelConfigs,
  clearVoiceAskQuestionProgress,
  closeWithProject,
  setBackend,
  ThrottledRunner,
  getTrajectoryTitle,
  selectSubagentSummaries,
  selectUserStatus,
  joinPath,
  getTopActiveModal,
  buildGetTurnQueryArgs,
  serializeTurnQueryArgs,
  useAgentServiceContext,
  getProjectFolderUris,
  serializeChapterTitleArgs,
  getFolderUrisFromResources,
  isUserFileResource,
  turnsApi,
  useFirstWaitingPermissionSubagent,
  isDriveOrUserFileResource,
  pluginConnectionsApi,
  refreshPluginAuthProviders,
  useGetTurnQuery,
  getWorkspaceDisplayName,
} from "./08_ui_primitives_floating_date";
import {
  VerticalScrollFade,
  useDraggableFileScopeItem,
  useButtonBaseProps,
  extractBrainCascadeId,
  Button,
  useBuildBindings,
  HoverPreviewPopover,
  ContextMenu,
  LinkWrapper,
  CompactTooltipBaseUi,
  useCortexStepHandler,
  ScrollToBottomButton,
  bindContextScopeDataTransfer,
  Modal,
  PanelScopeContext,
  ConversationViewDragTint,
  createWindowDropContextTransfer,
  InputCardDragHighlight,
  useConversationId,
  isPlainLeftClick,
  ShiftKeyBadge,
  ConversationLocationProvider,
  canOpenUrlExternally,
  TooltipProvider2,
  BrowserPaneContext,
  useIsConciergeConversation,
  HoverOverlay,
  useBrowserPane,
  useChiefOfStaffOverviewSections,
  HoverOverlayTrigger,
  AttentionDotBadge,
  useLinkOpenMenuLabels,
  HoverOverlayPortal,
  HoverOverlayPositioner,
  useLinkOpenPolicy,
  HoverOverlayPopup,
  isEditableElement,
  findKeyCapturingAncestor,
  config,
  useScrollOverflow,
  createArtifactRef,
  getPathBasename,
  formatCompactPath,
  useOptionalAgentStateProvider,
  copyTextToClipboard,
  isUserUploadedArtifactUri,
  isBookmarkUrlUri,
  nextLinkOpenGeneration,
  useAgentScriptConfigModal,
  useAgentStateProvider,
  getSnapshotBookmarkUrl,
  isRemoteBrainArtifactUri,
  countUnhandledDroppedFiles,
  isDocumentArtifact,
  createTooltipHandle,
} from "./09_agent_state_and_modals";
import {
  useClaimScrollContainer,
  useLogEvent,
  useLogClickEvent,
  LinkPreviewContent,
  useOptimisticTrajectorySelector,
  isMarketplaceBundleRoute,
  isMarketplaceItemRoute,
  scrollToQuotedMatch,
  useStableUuid,
  getQuotableSelection,
  extractMcpAllowlistIds,
  formatCatalogItemId,
  registerScrollToQuoteCallback,
  AgentWindowConfigContext,
  useAdminSettingsPolicy,
  InputBoxContext,
  useAgentWindowConfig,
  wrapWithAccountChooserUrl,
  useOpenPluginPage,
  useLogDragEvent,
} from "./10_window_render_artifacts";
import {
  PopoverClose2,
  useCommandsService,
  useCommandHandler,
  useIsMobileLayout,
  PopoverItem,
  Popover,
  PopoverTrigger2,
  PopoverContent,
  useIsSplitViewEnabled,
  useConversationBackendType,
  useConversationCapabilities,
  useKeybindingLabel,
} from "./11_tanstack_dnd_browser_history";
import {
  useTrajectorySummary,
  useAnyCascadeRunning,
  useParentCascadeId,
  useSubagentSummary,
  Link,
  Navigate,
  Provider2,
  useGroupedSubagentIds,
  useIsConversationPinned,
  useCurrentProjectId,
  useLeaveConversation,
  useOpenConversation,
  useLinkProps,
  useActiveCustomViewIds,
  useIsCascadeKilled,
  useFocusMatchingSplitPane,
  useNavigateToCustomView,
  useBattleId,
  useSubagentSummary2,
  useNavigateBack,
  useIsHomeOpen,
  SelectionPopupContainer,
  useNavigateForward,
  useViewId,
  useSubagentSummaries,
  useCanGoForward,
  useOpenConversationFromSource,
  useMarkedAsUnread,
  useRouterState,
  useIsAuxPaneRedesignEnabled,
  FindContext,
  orSharedEmptyArray,
  useCanGoBack,
  useIsCascadeArchived,
  Component,
  usePanelScope,
  useNavigate,
  useParams,
  useSearch,
  isEditorContentEmpty,
  useOpenOrReplaceConversation,
  useActiveCascadeId,
  useNavigateToCustomizations,
  useNavigateToBundles,
  areTrajectorySummariesEqual,
  useNavigateToPlugin,
  classifySidecarTrajectory,
  useNavigateToCustomizationSidecar,
  isDeepEqual,
  useFindContext,
  useNavigateToForkedView,
  useForkedRouteParams,
  useSortedChildTrajectoryIds,
  useIsBattleActive,
  useActiveSubagentIds,
  useIsTouchInput,
} from "./12_comments_find_editor";
import {
  useCanUseBrowserPane,
  CompactModal,
  QrCodeLinkCard,
  SelectDisplayValue,
  Select,
  useManualUpdateNudge,
  SelectTrigger,
  SelectContent,
  isSideQuestionViewEnabled,
  SelectItem,
  useIsSideQuestionViewEnabled,
  SettingsCard,
  SettingsRow,
  SettingsSection,
  ToggleGroup,
  useIsRemoteControlAvailable,
  ToggleSwitch,
  useRemoteControlInfo,
  useAuxPaneFeatureFlags,
  isSamePanelScope,
  useOpenAuxTab,
  useBrowserPane2,
} from "./13_dev_controls_and_flags";
import {
  ButtonLink,
  OverlayMenuCheckboxItem,
  findInstalledPluginBySource,
  useProjectTerminology,
  DropdownMenuRadioGroup,
  findPluginById,
  OverlayMenuRadioItem,
  isPluginBundle,
  QuickInputBoxContext,
  McpTemplateList,
  ProjectFolderList,
  SplitPane,
  DropdownMenu,
  OverlayScrollbar,
  SettingsView,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  MenuSeparator,
  useCustomizationScopes,
  DropdownMenuGroup,
  OverlayMenuGroupLabel,
  getPluginHealth,
  ScrollAnchorPreserver,
  OverlayMenuSubmenu,
  useMcpServerRows,
  OverlayMenuSubmenuTrigger,
  usePluginsRequiringMcpAuth,
  useCloseDropdownMenu,
  AddProjectFolderButton,
  useSidecarViews,
  findSidecarEntry,
  useProjectUnavailableFolders,
  useMcpConfigFile,
  useSelectedEnvironmentId,
  useCurrentProjectResources,
  useResourceCallbacks,
  useSyncProjectUnavailableFolders,
  DismissibleErrorBanner,
  useMcpServerActions,
  useMcpServerStates,
  McpConfigModal,
  isOAuthMcpServerSpec,
  findMatchingRemotePlugin,
  needsPluginProviderAuth,
  normalizeRemotePlugin,
  useAvailableMcpServers,
  getCanonicalRepoKey,
  useRemotePlugins,
  getCatalogEntryId,
  useAutoScroll,
  isSkillCatalogEntry,
  CAUTION_DISPLAY_LABELS,
  isBuiltinPluginPath,
  getProjectGithubRepos,
  safeDecodeURIComponent2,
  fileUriToPath,
  useSettingsModal,
  formatGeminiDisplayPath,
  getPosixBasename,
  getPluginId,
} from "./14_terminal_settings_onboarding";
import {
  HeaderButtonIcon,
  getSourceStepIndex,
  ShimmerText,
  maxWidth,
  useIsBattleConversation,
  useFilteredVoiceTurns,
} from "./15_xterm_terminal_engine";
import {
  useMendelIntParam,
  useSidebarIdleVisibleLimit,
  useOpenProjectSettings,
  FileThemeIcon,
  style3,
  buildSidebarFlatItems,
  useIsConversationStarting,
  useTerminalScope,
  DiffStats,
  useCloseSidePanel,
  useIsSidePanelOpen,
  useMagicWorkspaceVcsPref,
  getAgentBadgeStyle,
  useIsSidebarModal,
  useAutomationsNavigation2,
  DEFAULT_SIDEBAR_SECTION_DISPLAY,
  useDesktopWindowDragStyle,
  findInstalledSkill,
  getInstalledSkillDir,
  getSkillDiscoverySources,
  useVcsUiStrategies,
  useOptionalCustomizationsStore,
  buildMarketplaceItemRoute,
  useIsCoordinator,
  useStartScratchProjectFlow,
  useCollapsedSectionHeaders,
  useOpenExistingProjectFlow,
  useHiddenPluginViews,
  useStartCloudProject,
  usePluginViewsOrder,
  MANAGER_OPEN_NUX_TRIGGERS,
  useOpenQuickCitcFlow,
  useSidebarSectionDisplay,
  useSetNuxTriggers,
  useGoToNewConversation,
  useStartQuickCogSelection,
  usePinnedConversationsOrder,
  useCustomOpenNewConversation,
  useStartQuickAbfsSelection,
  useToggleBottomTerminalPanel,
  useCoordinatorConversationsOrder,
  useResolveParentUrl,
  deriveDefaultProjectName,
  usePinnedConversationsSort,
  useSurfaceContext,
  useIsSidebarRedesignEnabled,
  COORDINATOR_COLOR_OPTIONS,
  useSaveNewProject,
  useDuplicateProject,
  useCurrentWorkspaceUri,
  getConversationGroupId,
  normalizeSidebarSectionId,
  useTerminalSurface,
  useResolveProjectFolder,
  useStartOsFolderPicker,
  useBrowserLinkTarget,
  useIsBubbleChatMode,
  useResetRowOrderOnSortChange,
  useCustomizationsStore,
  useSidebarOpenContext,
  config2,
  useWindowDragDropTarget,
  useIsSidebarVisible,
  useDragEndDropFallback,
  useAgentConversationId,
  useAgentScripts,
  useInsertPromptIntoEditor,
  useSidebarAutoPin,
  useNavigateHome,
  useExtensionFileDiffs,
} from "./16_customizations_fastpick_sidebar";
import {
  ThemeProvider,
  createStepRangeEntry,
  getDistanceFromBottom,
  getFadeInAnimationStyle,
} from "./17_markdown_unified_remark";
import {
  findAncestorCascadeInScope,
  useSidecarViewsByEntrypoint,
  notifyLiveBrowserConvoSelect,
  BackgroundWorkingIcon,
  BrowserSubagentStepsList,
  AnimatedCollapse,
  BrowserFavicon,
  LiveStepAutoOpenProvider,
  AgentStatusIcon,
  HighlightedCommandLine,
  useLogMcpAppEvent,
  SUBAGENT_DISPLAY_META,
  useConversationActions,
  isBrowserSubagentWebviewEnabled,
  cleanupSideQuestions,
  useCancelCascade,
  clearElementJslogCache,
  useTextSelection,
  useCascadeUserInteraction,
  useBrowserSubagentIntents,
  getBrowserStepCount,
  formatBrowserStepCount,
  createLiveBrowserView,
  isLiveBrowserPaneEnabled,
} from "./18_mcp_and_tool_cards";
import {
  useTrackRerenders,
  useSidebarDecorations,
  getMcpToolTitle,
  getMcpAppViewId,
  OptionTagBadge,
  DeleteTaskModal,
  ResizableSplitPane,
  useGlobalMcpApps,
  renderCronSchedule,
  SidecarRow,
  useRegisterInputBoxRef,
  useDebouncedValue,
  OverviewPanelContext,
  OverviewPanelReserveContext,
  useOverviewPanelShortcut,
  useUnreadConversations,
  useDecorators,
  useRunCloudTriggerNow,
  useBrowserSubagentActivity,
  useRunningActivityStatus,
  useCloseInTabSidebar,
  useCountdownLabel,
} from "./19_onboarding_and_chat_steps_a";
import {
  CommandPluginIcon,
  PluginReviewModals,
  useInstalledSkills,
  useCustomizationsAnalytics,
  ActionIcon,
  InlinePermissionCard,
  SubagentPermissionCard,
  EmptyListMessage,
  SidePanelArtifactView,
  TrajectorySliceView,
  ActionSkeleton,
  TagPill,
  HighlightedText,
  InstallActionButton,
  CustomizationCard,
  UserCountBadge,
  usePluginInstallFlow,
  useArtifactSidebarItem,
  ArtifactListSkeleton,
  useResolvedDiffGroups,
  useInstalledPluginName,
  useOpenDiffFile,
  useFindInPane,
  InteractiveQuestionCard,
  hasVisibleChatMessages,
  CustomizationLogo,
  PluginLogoIcon,
  hasDiscoverySources,
  isHiddenCoordinatorWelcomeStep,
  getCanonicalPluginId,
  getBundleMemberCautions,
  useResolveCommandPlugin,
  buildBundleFromInstalledPlugin,
  resolveBundleInstallState,
  parseLogoUrl,
  usePermissionPromptState,
  useWaitingSteps,
  useWorkspaceUris,
  useFocusComposerOnClick,
  useActivePermissionStep,
  hasRenderableLatestSlice,
  useScopedOpenAuxTab,
  buildPermissionInteraction,
  getRelativeDirAndFilename,
  useMinActiveDuration,
} from "./20_chat_steps_and_diff_ui";
import {
  CollapsibleSectionHeader,
  useSplitPaneActions,
  useMarketplaceDisplayName,
  useConversationCopyActions,
  useIsCiderEligibleWorkspace,
  getSkillDisplayName,
  BreadcrumbNav,
  FindBar,
  OSFileExplorer,
  PluginHealthIcon,
  PluginStatusIndicator,
  PluginsSubmenuItems,
  NewConversationGroupModal,
  PluginsSubmenu,
  ConversationViewCommandHandlers,
  CustomizationsLoadingState,
  RetryErrorAlert,
  CustomizationsEmptyState,
  RemotePluginDetail,
  McpServerList,
  ConversationTelemetryButton,
  ConversationTelemetryToggleRow,
  getRuleDescription,
  useConversationBreadcrumbData,
  getRuleContent,
  DropdownMenuItemList,
  getAgentPromptContent,
  isNewCatalogEntry,
  CustomizationActionsMenu,
  CopyPathButton,
  ExpandableDocRow,
  trimToUndefined,
  CustomizationSection,
  useThirdPartyDisclaimerConfig,
  PluginDetailView,
  getPluginHealthLabel,
  PluginDetailModal,
  useDecorationDisplayOption,
  ConversationStepProviders,
  ThirdPartyToolsDisclaimer,
  useConversationTitle,
  ConversationRow,
  useFindHighlights2,
  toConversationGroupSortMode,
  useFindMatches,
  groupConversationsByGroup,
  sortGroupConversations,
  useConversationGroupRegistry,
  getPluginHealthBadgeClass,
  useAuxPaneExtensions,
  hasAvailablePlugins,
  useIsCascadeFocused,
  getDragOverlayStyle,
  useConversationForkActions,
  updateDragLockState,
  findElementAtPoint,
  useMoveToGroupMenuItem,
  useJslogRef,
  usePointerDragReorder,
} from "./21_workflows_and_panels";
import {
  MarketplaceBundleDetailPage,
  InputProjectSelector,
  AgentInputBanner,
  InputBoxNotificationCard,
  SendImmediatelyNoticeProvider,
  MarketplaceBundleIcon,
  BundleUnavailableNote,
  useBundleInstallActions,
  AgentManagerInputBoxWithMentions,
  SettingsWindowCommandHandler,
  useStartSshHostProject,
  useMarketplaceBundles,
  useSelectedProjectState,
  useMarketplaceBundleName,
  useMendelExperiment,
  useMarketplaceBundlesByIds,
  usePluginsStore,
  useCheckMacOsFileAccess,
  useCancelCascadeWithSubagents,
} from "./22_best_of_n_and_conversation_ui";
export let PanelItemRow;
export let SubagentTreeList;
export let OverviewSectionContext;
export let GeneratedArtifactsList;
export let filterSidecarConversations;
export let AutoScroll;
export let SidebarAddProjectButton;
export let TrajectoryStepPaginator;
export let HomeView;
export let ChipSearchInput;
export let sortProjectIds;
export let TitleBar;
export let ServiceAnnouncementBanner;
export let BackgroundTasksList;
export let ConversationView;
export let SideBarButton;
export let MobileHeader;
export let ConversationInputArea;
export let component5;
export let SidebarToggleButton;
export let SetJslogRootContext;
export let TitlebarNavigationActions;
export let areConversationEntriesEqual;
export let component6;
export let emitter3;
export let useSectionRefRegistry;
export let component7;
export let SectionHoverRevealContext;
let HeaderBreadcrumbsContext;
let EMPTY_SUGGESTED_ACTIONS;
let EMPTY_CONVERSATION_GROUPS2;
let MORE_PLUGINS_SHELF;
let SUBAGENT_GROUP_LABELS;
let NavigatorChapterTurnRow;
let DeleteSkillModal;
let ArtifactSnapshotList;
let NavigatorChapterCard;
let SkeletonLines;
let options9;
let MemoizedTrajectorySliceView;
let InlineChangesActionButtons;
let TitlebarLeadingSection;
let OpenEditorButtonBase;
let InlineFileDiffList;
let HomeViewContent;
let Provider5;
let OverviewLinksList;
let ForkedFromBanner;
let ConversationNavigatorProvider;
let ConversationTrajectoryBody;
let FeatureBannerItem;
let ConversationViewContent;
let DiscoveryCategoryBadge;
let FeatureBannerList;
let InputBoxNotificationPortal;
let TitlebarCopySubmenu;
let GlobalBanners;
let SideQuestionRow;
let TitlebarForkSubmenu;
let TitlebarSplitSubmenu;
let SidecarAutomationList;
let PermissionRequestCard;
let DeleteMcpServerModal;
let SubagentTreeNode;
let QrCodeLinkModal;
let ConversationNavTurnCard;
let AskQuestionCard;
let ProjectFolderSelectionStep;
let vmTitlebarReadySelector;
let EMPTY_CASCADE_ID_LIST;
let SKILL_RULE_TYPE_FILTERS;
let PLUGINS_TAB_ITEMS;
let OverviewUploadsList;
let userInputTurnCountSelector;
let SKILL_RULE_SOURCE_FILTERS;
let useBattleModeTurnLimit;
let usePreflightFetch;
let CREATE_PROJECT_STEP_TITLES;
let SKILL_RULE_SOURCE_CATEGORIES;
let BackgroundTaskRowList;
let ABFS_SUFFIX_REGEX;
let search2;
let OVERVIEW_SECTION_COMPONENTS;
let SCROLL_FADE_ATTR_VALUES;
let icon4;
let ADJACENT_TURN_OFFSETS;
let runningItemsTransitionStyle;
let icon5;
let ENVIRONMENT_FILTER_OPTIONS;
let HOME_GREETING_TEMPLATES;
let CLIENT_OVERVIEW_SECTIONS;
let RunningItemsPanel;
let icon6;
let SIDEBAR_SORT_LABELS;
let createSymbolIconComponent;
let OUTPUTS_OVERVIEW_SECTIONS;
let SubagentPermissionPrompt;
let icon7;
let SIDEBAR_REDESIGN_SORT_LABELS;
let AgentSelectorMenuItem;
let AgentConfigureIcon;
let INITIAL_SCROLL_OVERFLOW;
let AgentRemoveIcon;
let OverviewModifiedFilesList;
let ClientExperienceBadge;
let EMPTY_CUSTOMIZATION_URIS;
let ArchivedChatBanner;
let SettingsWindowView;
let EMPTY_NAVIGATOR_TURNS;
let CenteredLoadingView;
let AgentSelectorSubmenu;
let OverviewDecoratorContext;
let SettingsWindowTitleBar;
let EMPTY_NAVIGATOR_ITEMS;
let AgentOptionsMenu;
let EMPTY_SORT_TIMESTAMPS;
let expoOutTimingStyle;
let AgentScriptSelector;
let JslogContainerContext;
let ConversationNavTurnDot;
let EMPTY_DISMISSED_PROJECT_IDS;
let ConversationNavChapterBar;
let NavigationHistoryButtons;
let JSLOG_TRACK_IMPRESSION;
let ConversationNavScrollButton;
let OverviewDocumentsList;
let OverviewToggleIconButton;
let ConversationNavHoverOverlay;
let EMPTY_COLLAPSED_SECTION_IDS;
let MarketplaceCatalogContext;
let EMPTY_HEADER_BREADCRUMBS;
let EMPTY_PROJECTS_LIST;
let BREADCRUMB_FIELD_COMPARATORS;
let allGoalsSectionSelector;
let EMPTY_PINNED_PROJECT_IDS;
let ConversationNavigatorRail;
let KEYBOARD_SCROLL_KEYS;
let apps;
let SetHeaderBreadcrumbsContext;
let isLoadingPluginsSelector;
let EMPTY_AUTH_PROVIDERS;
let REMOTE_PLUGINS_FALLBACK;
let EMPTY_OVERVIEW_SECTIONS_STATE;
let useBidirectionalPagination;
let SectionObserverRegistry;
let EMPTY_PENDING_AGENT_MESSAGES;
let useProjectListNuxSync;
let GROUP_SORT_OPTIONS;
let EMPTY_AUTH_PLUGIN_SET;
let hasTrajectorySliceSelector;
let useOpenConversationWithNuxReset;
let trajectoryStepsInSliceSelector;
let CustomizationSearchQueryContext;
let iconName;
let overviewReservePaddingStyle;
let COORDINATOR_ICON_OPTIONS;
let overviewReserveNegMarginStyle;
let search3;
let PANEL_ROW_POPOVER_PROPS;
let ConversationNavigatorContext;
let QuoteSelectionContext;
let conversationReservePaddingStyle;
let COORDINATOR_RESOURCE_LABELS;
let overviewReserveRightStyle;
let vmAuxPaneReadySelector;
let scrollToBottomReserveStyle;
let IDLE_CONVERSATIONS_LIMIT_OPTIONS;
let UPPERCASE_TITLE_ACRONYMS;
let findBarReservePaddingStyle;
let GLOBAL_DISCOVERY_BADGE;
let DISCOVERY_CATEGORY_BADGE_MAP;
let FEATURED_TILE_POSITIONS;
let nonEmptyTrajectoryIdSelector;
let FEATURED_TILE_SWAY_CONFIGS;
let PENDING_CONVERSATION_STATUS;
let LAST_ACTIVITY_FILTER_OPTIONS;
let FILTER_SORT_OPTIONS;
let EMPTY_ACCUMULATED_SECTIONS;
let DEFAULT_CUSTOM_FILTERS;
let overviewAccumulatedSectionsSelector;
let hasLoggedColdConversationLoad;
let dateTimeFormat8;
let dateTimeFormat9;
let uid;
let OVERVIEW_SECTION_CONFIGS;
let OUTPUTS_OVERVIEW_SECTION_IDS;
let useCopyConversationMarkdown;
let OUTPUTS_OVERVIEW_SECTION_CONFIGS;
let SKILL_RULE_FILTER_LABELS;
let SIDEBAR_SKELETON_LINE_WIDTHS;
export function BundleDetail({ bundleId: bundleId }) {
  return (
    <div
      className="flex-1 flex flex-col overflow-hidden h-full min-h-0 bg-background"
      data-testid="bundle-detail"
    >
      <div className="flex-1 overflow-y-auto min-h-0 [scrollbar-gutter:stable]">
        <div className="w-full max-w-4xl mx-auto px-8 py-6">
          <MarketplaceBundleDetailPage bundleId={bundleId} />
        </div>
      </div>
    </div>
  );
}
function BundleCard({
  bundle: bundle,
  isSubscribed: isSubscribed,
  bundleDisabled = false,
  isUnavailable = false,
  allInstalled = false,
  remainingCount = 0,
  anyRemovable = false,
  isBusy = false,
  pendingAction: pendingAction,
  isLoadingInstallState = false,
  searchQuery = "",
  onInstallAll: onInstallAll,
  onToggleBundle: onToggleBundle,
  onUninstallAll: onUninstallAll,
  onClick: onClick,
}) {
  var displayName = bundle.displayName || bundle.id,
    memberCount = bundle.memberCount,
    isInstalled = isSubscribed ?? allInstalled,
    showActionsMenu = pendingAction === "remove" || (!pendingAction && isInstalled);
  isBusy = isBusy || !!pendingAction;
  allInstalled = isSubscribed === false && allInstalled;
  var visibleMembers = bundle.members.slice(0, 5),
    overflowCount = Math.max(0, memberCount - visibleMembers.length);
  return (
    <div
      data-testid={`bundle-card-${bundle.id}`}
      className="agy-card group relative flex flex-col justify-between gap-3 p-3 rounded-xl border border-border hover:bg-muted/70 transition-colors"
    >
      <div className="min-w-0 flex flex-col gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <MarketplaceBundleIcon logo={bundle.logo} name={displayName} />
          <div className="flex items-center gap-2 min-w-0">
            <h3 className="font-medium text-foreground truncate m-0 min-w-0">
              <Link
                to="/customizations/marketplaces/$marketplace/bundles/$bundleId"
                params={{
                  marketplace: bundle.marketplace,
                  bundleId: bundle.id,
                }}
                onClick={onClick}
                className="rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              >
                <HighlightedText text={displayName} query={searchQuery} />
              </Link>
            </h3>
            {isInstalled && bundleDisabled && <TagPill variant="muted">Disabled</TagPill>}
          </div>
        </div>
        <div className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          <HighlightedText
            text={bundle.description || "No description available."}
            query={searchQuery}
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 mt-auto">
        <div className="min-w-0 flex items-center gap-2">
          <div aria-hidden="true" data-testid="bundle-member-stack" className="flex items-center">
            {visibleMembers.map((item, index) => (
              <CustomizationLogo
                key={item.id || `stack-${index}`}
                src={item.logo}
                name={item.displayName || item.id}
                className="w-6 h-6 rounded-md -ml-1.5 first:ml-0 bg-background transition-colors group-hover:bg-[color-mix(in_srgb,var(--muted)_70%,var(--background))]"
                iconClassName="w-3.5 h-3.5 text-muted-foreground/60"
              />
            ))}
            {overflowCount > 0 && (
              <span className="-ml-1.5 bg-muted text-muted-foreground w-6 h-6 rounded-md inline-flex items-center justify-center text-[10px] font-semibold">
                +{overflowCount}
              </span>
            )}
          </div>
          <div className="text-[11px] text-muted-foreground flex-shrink-0">
            {memberCount} {memberCount === 1 ? "plugin" : "plugins"}
          </div>
          {isUnavailable && (
            <>
              <span aria-hidden="true" className="text-[11px] text-muted-foreground flex-shrink-0">
                {"\u00b7"}
              </span>
              <BundleUnavailableNote className="relative z-10 truncate" />
            </>
          )}
        </div>
        {(onInstallAll || onUninstallAll || onToggleBundle) && (
          <div className="relative z-10 flex-shrink-0 flex items-center">
            {isLoadingInstallState ? (
              <ActionSkeleton />
            ) : showActionsMenu ? (
              <CustomizationActionsMenu
                name={displayName}
                pluginDisabled={onToggleBundle ? bundleDisabled : undefined}
                onToggle={onToggleBundle}
                canUninstall={anyRemovable || !!isSubscribed || pendingAction === "remove"}
                onUninstall={onUninstallAll}
                uninstallLabel="Remove bundle"
                disabled={isBusy}
                busyLabel={pendingAction === "remove" ? "Removing..." : undefined}
              />
            ) : (
              <Button
                variant="primary"
                size="xs"
                disabled={isBusy || (remainingCount === 0 && !allInstalled)}
                icon={pendingAction === "install" ? undefined : <SymbolIcon name="add" size={14} />}
                onClick={onInstallAll}
                aria-label={
                  pendingAction === "install"
                    ? `Adding plugins from ${displayName}`
                    : `Add bundle ${displayName}`
                }
              >
                {pendingAction === "install" ? "Adding..." : "Add bundle"}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
function BundleCautionReviewModal({
  bundle: bundle,
  cautionedMembers: cautionedMembers,
  onConfirm: onConfirm,
  onCancel: onCancel,
}) {
  var displayName = bundle.displayName || bundle.id;
  return (
    <Modal
      isOpen
      onClose={onCancel}
      onSubmit={onConfirm}
      title="Review bundle before adding"
      className="bg-background rounded-lg max-w-md"
    >
      <div data-testid="plugin-source-caution-modal">
        <div className="text-secondary-foreground text-sm mb-4">
          {cautionedMembers.length === 1
            ? `This plugin in ${displayName} may have looser code review. Review its contents before adding the bundle.`
            : `These plugins in ${displayName} may have looser code review. Review their contents before adding the bundle.`}
        </div>
        <ul className="list-none m-0 mb-4 p-1 max-h-[232px] overflow-y-auto rounded-lg border border-border/60 bg-muted/40">
          {cautionedMembers.map(({ member: member, name: name, cautions: cautions }) => (
            <li key={member.id} className="flex items-center gap-2.5 px-2 py-1.5 min-w-0">
              <CustomizationLogo
                src={member.logo}
                name={name}
                className="w-8 h-8 rounded-md flex-shrink-0"
                iconClassName="w-4 h-4 text-muted-foreground/60"
              />
              <span className="font-medium text-sm text-foreground truncate min-w-0">{name}</span>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {cautions.map((item) => (
                  <TagPill key={item} variant="warning">
                    {CAUTION_DISPLAY_LABELS[item]}
                  </TagPill>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Button
            asChild
            size="md"
            variant="ghost"
            className="mr-auto"
            data-testid="review-plugin-source-caution"
          >
            <Link
              to="/customizations/marketplaces/$marketplace/bundles/$bundleId"
              params={{
                marketplace: bundle.marketplace,
                bundleId: bundle.id,
              }}
              onClick={onCancel}
              className="no-underline"
            >
              Review contents
            </Link>
          </Button>
          <Button
            size="md"
            variant="secondary"
            onClick={onCancel}
            data-testid="cancel-plugin-source-caution"
          >
            Cancel
          </Button>
          <Button
            size="md"
            variant="primary"
            onClick={onConfirm}
            data-autofocus="true"
            data-testid="confirm-plugin-source-caution"
          >
            Add anyway
          </Button>
        </div>
      </div>
    </Modal>
  );
}
function MarketplaceBundlesBanner() {
  return (
    <section
      aria-label="Bundles"
      data-testid="marketplace-bundles-banner"
      className="group relative isolate flex items-center gap-3 p-3 rounded-3xl border border-border bg-card hover:border-primary/40 transition-colors"
    >
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(55% 260% at 0% 50%, color-mix(in srgb, var(--primary) 34%, transparent), transparent 72%)",
        }}
        className="absolute inset-0 -z-10 rounded-[inherit]"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--primary) 65%, white), var(--primary))",
        }}
        className="w-8 h-8 rounded-lg text-white flex-shrink-0 inline-flex items-center justify-center"
      >
        <SymbolIcon name="stacks" size={18} />
      </div>
      <div className="min-w-0 flex-1 flex items-baseline gap-2">
        <h2 className="font-medium text-foreground m-0 flex-shrink-0">
          <Link
            to="/customizations/bundles"
            className="rounded-sm after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            Bundles
          </Link>
        </h2>
        <p className="text-sm text-muted-foreground truncate m-0">
          Curated sets of plugins for common workflows and roles.
        </p>
      </div>
      <SymbolIcon
        name="chevron_right"
        size={18}
        className="flex-shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
      />
    </section>
  );
}
export function BundlesPage() {
  var { bundles: bundles, isLoading: isLoading, error: error } = useMarketplaceBundles(),
    {
      isLoading: isLoading2,
      installedPlugins: installedPlugins,
      mutationError: mutationError,
      processingIds: processingIds,
      installBundle: installBundle,
      uninstallPlugin: uninstallPlugin,
      togglePlugin: togglePlugin,
    } = usePluginsStore(),
    { isLoading: isLoading3, installedSkills: installedSkills } = useInstalledSkills(),
    flow = usePluginInstallFlow({
      togglePlugin: togglePlugin,
    }),
    requestTogglePlugin = flow.requestTogglePlugin,
    {
      pendingAction: pendingAction,
      installAll: installAll,
      removeAll: removeAll,
    } = useBundleInstallActions({
      installedPlugins: installedPlugins,
      installBundle: installBundle,
      reviewInstalledPlugins: flow.reviewInstalledPlugins,
      uninstallPlugin: uninstallPlugin,
      surface: "card",
    }),
    { logDetailOpen: logDetailOpen } = useCustomizationsAnalytics(),
    [cautionReview, setCautionReview] = React.useState(undefined),
    displayError = mutationError ?? error;
  return (
    <div
      className="flex-1 flex flex-col overflow-hidden h-full min-h-0 bg-background"
      data-testid="bundles-page"
    >
      <div className="flex-1 overflow-y-auto min-h-0 [scrollbar-gutter:stable]">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 pt-8 pb-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1 px-3">
            <h1 className="text-xl font-medium text-foreground m-0">Bundles</h1>
            <p className="text-sm text-muted-foreground m-0">
              Curated sets of plugins for common workflows and roles.
            </p>
          </div>
          {displayError && (
            <div
              role="alert"
              className="p-3 bg-error/10 border border-error/20 text-error rounded-md"
            >
              {displayError}
            </div>
          )}
          {isLoading ? (
            <BundlesPageSkeleton />
          ) : bundles.length > 0 ? (
            <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
              {bundles.map((bundle, position) => {
                var {
                  installedBundlePlugin: installedBundlePlugin,
                  isSubscribed: isSubscribed,
                  bundleDisabled: bundleDisabled,
                  allInstalled: allInstalled,
                  remainingCount: remainingCount,
                  isBusy: isBusy,
                } = resolveBundleInstallState(
                  bundle,
                  installedPlugins,
                  installedSkills,
                  processingIds
                );
                return (
                  <BundleCard
                    key={bundle.id}
                    bundle={bundle}
                    isSubscribed={isSubscribed}
                    bundleDisabled={bundleDisabled}
                    allInstalled={allInstalled}
                    remainingCount={remainingCount}
                    isBusy={isBusy}
                    pendingAction={pendingAction(bundle.id)}
                    isLoadingInstallState={isLoading2 || isLoading3}
                    onInstallAll={() => {
                      var members = getBundleMemberCautions(
                        bundle,
                        installedPlugins,
                        installedSkills,
                        processingIds
                      );
                      if (members.length > 0) {
                        setCautionReview({
                          bundle: bundle,
                          members: members,
                        });
                      } else {
                        installAll(bundle);
                      }
                    }}
                    onToggleBundle={
                      installedBundlePlugin && !installedBundlePlugin.forceDisabled
                        ? (M) => {
                            requestTogglePlugin(installedBundlePlugin, M);
                          }
                        : undefined
                    }
                    onUninstallAll={() => {
                      removeAll(bundle);
                    }}
                    onClick={() => {
                      logDetailOpen(
                        {
                          id: bundle.id,
                          marketplace: bundle.marketplace,
                          kind: "bundle",
                          surface: "card",
                          placement: {
                            origin: "list",
                            position: position,
                          },
                        },
                        isSubscribed
                      );
                    }}
                  />
                );
              })}
            </div>
          ) : (
            !error && <div className="text-muted-foreground px-3 py-4">No bundles available.</div>
          )}
        </div>
      </div>
      <PluginReviewModals flow={flow} />
      {cautionReview && (
        <BundleCautionReviewModal
          bundle={cautionReview.bundle}
          cautionedMembers={cautionReview.members}
          onConfirm={() => {
            setCautionReview(undefined);
            installAll(cautionReview.bundle);
          }}
          onCancel={() => {
            setCautionReview(undefined);
          }}
        />
      )}
    </div>
  );
}
function BundlesPageSkeleton() {
  return (
    <>
      <span role="status" className="sr-only">
        Loading bundles...
      </span>
      <div
        data-testid="bundles-page-skeleton"
        aria-hidden="true"
        className="grid gap-2 grid-cols-1 sm:grid-cols-2"
      >
        {Array.from(
          {
            length: 4,
          },
          (unusedCard, cardIndex) => (
            <div
              key={cardIndex}
              className="flex flex-col justify-between gap-3 p-3 rounded-xl border border-border"
            >
              <div className="min-w-0 flex flex-col gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-muted animate-pulse flex-shrink-0" />
                  <div className="h-4 w-1/2 rounded bg-muted animate-pulse" />
                </div>
                <div className="h-[39px] flex flex-col justify-center gap-1.5">
                  <div className="h-3 w-full rounded bg-muted animate-pulse" />
                  <div className="h-3 w-3/4 rounded bg-muted animate-pulse" />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 mt-auto">
                <div className="min-w-0 flex items-center gap-2">
                  <div className="flex items-center">
                    {Array.from(
                      {
                        length: 4,
                      },
                      (unusedMember, memberIndex) => (
                        <div
                          key={memberIndex}
                          className="w-6 h-6 rounded-md -ml-1.5 first:ml-0 bg-muted animate-pulse"
                        />
                      )
                    )}
                  </div>
                  <div className="h-3 w-14 rounded bg-muted animate-pulse flex-shrink-0" />
                </div>
                <ActionSkeleton className="flex-shrink-0" />
              </div>
            </div>
          )
        )}
      </div>
    </>
  );
}
function useCustomizationSearchQuery() {
  return React.useContext(CustomizationSearchQueryContext);
}
function matchesSearchQuery(query, ...fields) {
  return query ? fields.some((item) => item?.toLowerCase().includes(query)) : true;
}
function renderCloudAppCard(app, searchQuery, onDisconnect) {
  var displayName = app.displayName || app.pluginId;
  searchQuery = searchQuery.trim().trim().toLowerCase();
  return (
    <CustomizationCard
      key={app.pluginId}
      name={displayName}
      description={app.description}
      logo={app.logoUri}
      to="/customizations/plugins/$pluginId"
      params={{
        pluginId: app.pluginId,
      }}
      search={search3}
      searchQuery={searchQuery}
      action={
        app.connected ? (
          onDisconnect ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={`More actions for ${displayName}`}>
                  <SymbolIcon name="more_vert" size={22} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => {
                    onDisconnect(app);
                  }}
                >
                  Disconnect
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : undefined
        ) : (
          <CloudAppConnectButton app={app} name={displayName} />
        )
      }
    />
  );
}
function CloudAppConnectButton({ app: app, name: name }) {
  var openPluginPage = useOpenPluginPage();
  return (
    <InstallActionButton
      processing={false}
      name={name}
      onInstall={() => {
        openPluginPage(app.pluginId, app.authorizeUri, app.connectUri);
      }}
    />
  );
}
function CloudAppCardsGrid({ apps: apps, onDisconnect: onDisconnect }) {
  var customizationSearchQuery = useCustomizationSearchQuery();
  return apps.length === 0 ? null : (
    <div className="grid gap-2 grid-cols-1 sm:grid-cols-2" data-testid="cloud-app-cards">
      {apps.map((item) => renderCloudAppCard(item, customizationSearchQuery, onDisconnect))}
    </div>
  );
}
function PluginsCreateWithPrompt() {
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
  goToHome = React.useCallback(() => {
    logClickEvent(analyticsEvents.PLUGIN_NEW, "new_plugin_button", {
      extra: {
        prompt: "true",
      },
    });
    insertPromptIntoEditor("[plugin](slashCommand;plugin) Create a plugin that ...");
  }, [logClickEvent, insertPromptIntoEditor]);
  return (
    <Button
      size="xs"
      variant="ghost"
      onClick={goToHome}
      tooltip="Create a Plugin with the Agent"
      aria-label="Create plugin"
      data-testid="plugins-create-with-prompt"
      className="rounded-full"
    >
      <SymbolIcon name="add" size={16} />
      <span>Create</span>
    </Button>
  );
}
export function getTriggerCredentialStatus(trigger, nowMs = Date.now()) {
  if (trigger.credentialExpirationTime) {
    trigger = timestampMs(trigger.credentialExpirationTime) - nowMs;
    return trigger <= 0 ? "expired" : trigger <= 6048e5 ? "expiring_soon" : "valid";
  }
}
export function getWorstTriggerCredentialStatus(triggers) {
  var nowMs = Date.now(),
    hasExpiringSoon = false;
  for (let trigger of triggers) {
    triggers = getTriggerCredentialStatus(trigger, nowMs);
    if (triggers === "expired") return "expired";
    if (triggers === "expiring_soon") {
      hasExpiringSoon = true;
    }
  }
  return hasExpiringSoon ? "expiring_soon" : undefined;
}
function AutomationKindIcon({ icon: icon, label: label }) {
  return (
    <span
      role="img"
      className="flex shrink-0 text-muted-foreground"
      title={label}
      aria-label={label}
      data-testid="automation-kind-icon"
    >
      <SymbolIcon name={icon} size={16} />
    </span>
  );
}
export function formatCloudTriggerSummary(trigger) {
  var fields = trigger.fields ?? {},
    fieldSummaries = fields.expression?.values?.[0];
  if (trigger.optionId === "cron")
    return fieldSummaries
      ? renderCronSchedule(fieldSummaries, fields.time_zone?.values?.[0])
      : trigger.summary;
  fieldSummaries = [];
  for (let [fieldKey, fieldValue] of Object.entries(fields)) {
    var summaryParts = fieldKey;
    if (summaryParts === "cel_filter") continue;
    let formattedValues = (fieldValue?.values ?? [])
      .map((item) => item.trim())
      .filter(Boolean)
      .join(", ");
    if (formattedValues) {
      fieldSummaries.push(`${summaryParts}: ${formattedValues}`);
    }
  }
  fields = (fields.cel_filter?.values ?? [])
    .map((item) => item.trim())
    .filter(Boolean)
    .join(" && ");
  if (fieldSummaries.length === 0 && !fields) return trigger.summary;
  summaryParts = [];
  if (trigger.summary) {
    summaryParts.push(trigger.summary);
  }
  summaryParts.push(...fieldSummaries);
  if (fields) {
    summaryParts.push(`CEL: ${fields}`);
  }
  return summaryParts.join(" \u00b7 ");
}
export function getTriggerCredentialWarning(credentialStatus, expirationTimeMs) {
  var nowMs = Date.now();
  expirationTimeMs =
    expirationTimeMs !== undefined
      ? formatDuration(Math.max(0, expirationTimeMs - nowMs))
      : undefined;
  switch (credentialStatus) {
    case "expiring_soon":
      return expirationTimeMs
        ? `Credentials expire in ${expirationTimeMs}. Refresh credentials to keep this automation running`
        : "Credentials expiring soon. Refresh credentials to keep this automation running";
    case "expired":
      return "Credentials expired. This automation will not run until credentials are refreshed";
  }
}
function CloudTriggerRow({
  trigger: trigger,
  rows: rows,
  showKind: showKind,
  addNotification: addNotification,
}) {
  var recordError = useRecordError(),
    ref = React.useRef(false),
    [disabled, setDisabled] = React.useState(false),
    [isOpen, setIsOpen] = React.useState(false),
    { isRunningNow: isRunningNow, handleRunNow: handleRunNow } = useRunCloudTriggerNow({
      trigger: trigger,
      runNow: rows.feature.runNow,
      addNotification: addNotification,
    }),
    handleToggleEnabled = async (enabled) => {
      if (!ref.current) {
        ref.current = true;
        setDisabled(true);
        try {
          await rows.feature.setEnabled(trigger.triggerId, enabled);
        } catch (error) {
          undefined;
          recordError(uiErrorIds.SIDECAR_TOGGLE_FAILED, error);
          addNotification?.({
            title: `Failed to update "${trigger.displayName}"`,
            tag: `cloud-trigger-toggle-error-${trigger.triggerId}`,
          });
        } finally {
          ref.current = false;
          setDisabled(false);
        }
      }
    },
    handleDelete = async () => {
      setIsOpen(false);
      try {
        await rows.feature.delete(trigger.triggerId);
        addNotification?.({
          title: `Deleted "${trigger.displayName}".`,
          tag: `cloud-trigger-delete-success-${trigger.triggerId}`,
        });
      } catch (error) {
        undefined;
        recordError(uiErrorIds.SIDECAR_DELETE_FAILED, error);
        addNotification?.({
          title: `Failed to delete "${trigger.displayName}"`,
          tag: `cloud-trigger-delete-error-${trigger.triggerId}`,
        });
      }
    },
    credentialStatus = getTriggerCredentialStatus(trigger),
    content = (credentialStatus =
      credentialStatus === "expiring_soon" || credentialStatus === "expired"
        ? credentialStatus
        : undefined)
      ? getTriggerCredentialWarning(
          credentialStatus,
          trigger.credentialExpirationTime && timestampMs(trigger.credentialExpirationTime)
        )
      : undefined,
    id = `cloud-trigger-credential-warning-${trigger.triggerId}`,
    handleClick = (event) => {
      if (!event.target.closest("button")) rows.onSelect(trigger);
    };
  showKind = (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (!(event.target.closest("button") || (event.key !== "Enter" && event.key !== " "))) {
          event.preventDefault();
          handleClick(event);
        }
      }}
      className="group flex items-center justify-between gap-6 bg-transparent hover:bg-muted transition-all duration-200 rounded-xl px-3 py-2 cursor-pointer"
      data-testid="cloud-trigger-row"
      data-trigger-id={trigger.triggerId}
      data-enabled={String(trigger.state === 1)}
    >
      <div className="flex flex-col min-w-0 flex-1">
        <div className="flex items-center gap-2 truncate">
          {showKind && <AutomationKindIcon icon="cloud" label="Runs remotely" />}
          <span className="text-foreground truncate">{trigger.displayName}</span>
        </div>
        <p className="truncate text-sm text-muted-foreground mt-0.5">
          {formatCloudTriggerSummary(trigger)}
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {credentialStatus && content && (
          <>
            <CompactTooltipBaseUi id={id} content={content} place="top" />
            <span
              role="img"
              aria-label={content}
              data-tooltip-id={id}
              data-testid="cloud-trigger-credential-warning"
              data-credential-status={credentialStatus}
              className={joinClassNames(
                "inline-flex h-5 w-5 shrink-0 items-center justify-center",
                credentialStatus === "expired" ? "text-error" : "text-warning"
              )}
            >
              <SymbolIcon name="warning" size={16} />
            </span>
          </>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          disabled={trigger.state !== 1 || !handleRunNow || isRunningNow}
          onClick={() => {
            handleRunNow?.();
          }}
          aria-label={`Run ${trigger.displayName} now`}
          data-testid="cloud-trigger-run-now"
        >
          <SymbolIcon name="play_arrow" size={16} />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => {
            setIsOpen(true);
          }}
          aria-label={`Delete ${trigger.displayName}`}
          data-testid="cloud-trigger-delete"
        >
          <SymbolIcon name="delete" size={16} />
        </Button>
        <ToggleSwitch
          checked={trigger.state === 1}
          disabled={disabled}
          onCheckedChange={(checked) => {
            handleToggleEnabled(checked);
          }}
          aria-label={`Enable ${trigger.displayName}`}
          data-testid="cloud-trigger-enable-toggle"
        />
      </div>
    </div>
  );
  return (
    <>
      {showKind}
      <DeleteTaskModal
        isOpen={isOpen}
        taskName={trigger.displayName}
        onClose={() => {
          setIsOpen(false);
        }}
        onConfirm={() => {
          handleDelete();
        }}
      />
    </>
  );
}
function ManagedSidecarAutomationList({ sidecars: sidecars }) {
  var extensibility = useFeatureManager().get("extensibility"),
    handleSelect = useNavigateToCustomizationSidecar(),
    addNotification = useShowNotification();
  return (
    <SidecarAutomationList
      sidecars={sidecars}
      emptyMessage=""
      onToggleEnabled={async (f, g) => {
        await extensibility?.setSidecarEnabled(f, !g);
      }}
      restartSidecar={extensibility?.restartSidecar}
      runScheduledTaskNow={extensibility?.runScheduledTaskNow}
      deleteSidecar={extensibility?.deleteSidecar}
      addNotification={addNotification}
      onSelect={handleSelect}
    />
  );
}
function AddMcpServerModal({ mcpConfig: mcpConfig, onClose: onClose }) {
  var { states: states, refresh: refresh } = useMcpServerStates(),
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
      mcpConfig: mcpConfig,
      mcpTemplates: mcpTemplates,
      onRefresh: refresh,
    });
  mcpConfig = React.useCallback(() => {
    setSearchQuery("");
  }, [setSearchQuery]);
  return (
    <>
      <Modal
        isOpen
        onClose={onClose}
        title="Add MCP Server"
        className="max-w-2xl"
        innerContentClassName="flex flex-col !overflow-hidden"
        scrollToBottomOnOpen={false}
      >
        <div className="flex flex-col gap-3 flex-1 min-h-0" data-testid="add-mcp-screen">
          <div className="relative flex items-center shrink-0">
            <input
              type="text"
              placeholder="Search MCP servers by name"
              aria-label="Search MCP servers by name"
              value={searchQuery}
              data-autofocus="true"
              onChange={(event) => {
                setSearchQuery(event.target.value);
              }}
              className="w-full h-8 px-3 pr-8 box-border !bg-muted !border !border-border rounded !shadow-none outline-none focus:!outline-none focus:!ring-0 placeholder:text-placeholder text-sm"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={mcpConfig}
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
          {installError && (
            <DismissibleErrorBanner
              title="MCP Install Error:"
              message={installError}
              onDismiss={() => {
                setInstallError(null);
              }}
            />
          )}
          <div className="flex-1 min-h-0 overflow-y-auto">
            <McpTemplateList
              mcpTemplates={mcpTemplates}
              installedMcpIds={installedMcpIds}
              installingMcpId={installingMcpId}
              onInstall={(w) => {
                handleInstall(w);
              }}
            />
            {storeLoading && mcpTemplates.length === 0 && (
              <div className="flex items-center justify-center gap-2 py-8 text-muted-foreground">
                <LoadingSpinner className="w-4 h-4" />
                Loading MCP servers...
              </div>
            )}
            {!storeLoading && mcpTemplates.length === 0 && (
              <div className="py-8 text-muted-foreground text-center">
                {searchQuery
                  ? `No MCP servers found for "${searchQuery}"`
                  : "Search for MCP servers to add to your configuration"}
              </div>
            )}
          </div>
        </div>
      </Modal>
      {configModalState && (
        <McpConfigModal
          template={configModalState.template}
          command={configModalState.command}
          isOpen
          onClose={() => {
            setConfigModalState(null);
          }}
          onSave={handleConfigSave}
        />
      )}
    </>
  );
}
function getSkillDirectoryPath(skill) {
  skill = fileUriToPath(skill.path);
  var index = skill.lastIndexOf("/skills/");
  if (index === -1) return "";
  index = skill.indexOf("/", index + 8);
  return formatGeminiDisplayPath(index === -1 ? skill : skill.slice(0, index));
}
function useShowRecommendedSkillsSetting() {
  var enableDefaultCustomizationsSetting = useFeatureManager().get(
      "enableDefaultCustomizationsSetting"
    ),
    { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product;
  return !!enableDefaultCustomizationsSetting && isGoogleInternal;
}
function RecommendedSkillsMenuItem({ onToggle: onToggle }) {
  var { logEvent: logEvent } = useLogEvent(),
    settingsState = useSettingsState(),
    { getEffectiveSettingValue: getEffectiveSettingValue } = useAdminSettingsPolicy(),
    handleCheckedChange = usePrefValueStrict("includeJetskiDefaultCustomizations");
  getEffectiveSettingValue = getEffectiveSettingValue(
    "includeJetskiDefaultCustomizations",
    handleCheckedChange
  );
  handleCheckedChange = React.useCallback(
    async (checked) => {
      logEvent("SETTING_CHANGED", {
        extra: {
          setting: "Enable recommended skills",
          value: String(checked),
        },
      });
      await settingsState.setPrefValue("includeJetskiDefaultCustomizations", checked);
      onToggle?.();
    },
    [settingsState, logEvent, onToggle]
  );
  return (
    <OverlayMenuCheckboxItem
      checked={getEffectiveSettingValue}
      onCheckedChange={handleCheckedChange}
    >
      <span>Enable Recommended Skills</span>
    </OverlayMenuCheckboxItem>
  );
}
function SeeMoreButton({
  onClick: onClick,
  label: label,
  noun: noun,
  count: count,
  isLoading = false,
  collapse = false,
  className: className,
}) {
  return (
    <div className="flex justify-start">
      <Button
        variant="custom"
        size="custom"
        disabled={isLoading}
        onClick={onClick}
        aria-label={
          label ??
          (collapse
            ? "See less"
            : count !== undefined && count > 0
              ? noun
                ? `See ${count} more ${noun}`
                : `See ${count} more`
              : noun
                ? `See more ${noun}`
                : "See more")
        }
        className={joinClassNames(
          "px-3 py-1 text-sm text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:underline inline-flex items-center gap-1 cursor-pointer",
          className
        )}
      >
        {isLoading ? (
          "Loading..."
        ) : collapse ? (
          <>
            <SymbolIcon name="remove" size={13} />
            See less
          </>
        ) : (
          <>
            <SymbolIcon name="add" size={13} />
            {count ? `See ${count} more` : "See more"}
          </>
        )}
      </Button>
    </div>
  );
}
function SkillActionsMenu({ name: name, path: path, onCopyPath: onCopyPath, onDelete: onDelete }) {
  var handleClick = React.useCallback(() => {
    if (onCopyPath) {
      onCopyPath(path);
    } else {
      copyTextToClipboard(path);
    }
    announceToScreenReader("Copied to clipboard");
  }, [path, onCopyPath]);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`More actions for ${name}`}>
          <SymbolIcon name="more_vert" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={handleClick}>
          <SymbolIcon name="content_copy" size={16} />
          Copy Path
        </DropdownMenuItem>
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
  );
}
function matchesDiscoverySourceFilter(discoveryCategory, sourceFilter) {
  sourceFilter = SKILL_RULE_SOURCE_CATEGORIES.get(sourceFilter);
  return (
    !!sourceFilter && discoveryCategory !== undefined && sourceFilter.includes(discoveryCategory)
  );
}
function matchesSkillFilter(skill, filter) {
  return filter === "all" || filter === "skills"
    ? true
    : filter === "rules"
      ? false
      : matchesDiscoverySourceFilter(skill.discoveryCategory, filter);
}
function matchesRuleFilter(rule, filter) {
  return filter === "all" || filter === "rules"
    ? true
    : filter === "skills"
      ? false
      : matchesDiscoverySourceFilter(rule.discoveryCategory, filter);
}
function isSkillRuleFilterSelective(item, skills, rules) {
  var totalCount = skills.length + rules.length;
  if (totalCount <= 1) return false;
  var matchCount = 0;
  for (let skill of skills) {
    if (matchesSkillFilter(skill, item)) matchCount++;
  }
  for (let rule of rules) {
    if (matchesRuleFilter(rule, item)) matchCount++;
  }
  return matchCount > 0 && matchCount < totalCount;
}
function SkillsRulesFilterMenu({
  value: value,
  onChange: onChange,
  skills: skills,
  rules: rules,
  settings: settings,
}) {
  var typeFilters = SKILL_RULE_TYPE_FILTERS.filter(
      (item) => item === value || isSkillRuleFilterSelective(item, skills, rules)
    ),
    sourceFilters = SKILL_RULE_SOURCE_FILTERS.filter(
      (item) => item === value || isSkillRuleFilterSelective(item, skills, rules)
    );
  return typeFilters.length !== 0 || sourceFilters.length !== 0 || value !== "all" || settings ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="xs"
          data-testid="skills-rules-filter"
          aria-label={`Filter skills and rules: ${SKILL_RULE_FILTER_LABELS[value]}`}
          className="rounded-full font-medium"
        >
          <SymbolIcon name="filter_list" size={16} />
          {SKILL_RULE_FILTER_LABELS[value]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[180px]">
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(nextValue) => {
            onChange(nextValue);
          }}
        >
          <OverlayMenuRadioItem value="all">{SKILL_RULE_FILTER_LABELS.all}</OverlayMenuRadioItem>
          {typeFilters.length > 0 && (
            <>
              <MenuSeparator />
              <DropdownMenuGroup>
                <OverlayMenuGroupLabel>Type</OverlayMenuGroupLabel>
                {typeFilters.map((value) => (
                  <OverlayMenuRadioItem key={value} value={value}>
                    {SKILL_RULE_FILTER_LABELS[value]}
                  </OverlayMenuRadioItem>
                ))}
              </DropdownMenuGroup>
            </>
          )}
          {sourceFilters.length > 0 && (
            <>
              <MenuSeparator />
              <DropdownMenuGroup>
                <OverlayMenuGroupLabel>Source</OverlayMenuGroupLabel>
                {sourceFilters.map((value) => (
                  <OverlayMenuRadioItem key={value} value={value}>
                    {SKILL_RULE_FILTER_LABELS[value]}
                  </OverlayMenuRadioItem>
                ))}
              </DropdownMenuGroup>
            </>
          )}
        </DropdownMenuRadioGroup>
        {settings && (
          <>
            <MenuSeparator />
            <DropdownMenuGroup>
              <OverlayMenuGroupLabel>Settings</OverlayMenuGroupLabel>
              {settings}
            </DropdownMenuGroup>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  ) : null;
}
function useCustomizationsResources(error = []) {
  var {
      getAllSkills: getAllSkills,
      getAllRules: getAllRules,
      getAgentScripts: getAgentScripts,
    } = useAgentServiceContext(),
    recordError = useRecordError(),
    streamRevision = useOptionalCustomizationsStore();
  streamRevision = useObservableState(streamRevision?.provider)?.streamRevision ?? 0;
  var workspaceUrisKey = error.join("\n"),
    workspaceUris = React.useMemo(
      () => (workspaceUrisKey ? workspaceUrisKey.split("\n") : []),
      [workspaceUrisKey]
    ),
    [skills, setSkills] = React.useState([]),
    [rules, setRules] = React.useState([]),
    [agents, setAgents] = React.useState([]),
    [isLoading, setIsLoading] = React.useState(true),
    [skillsError, setSkillsError] = React.useState(false),
    [rulesOrAgentsError, setRulesOrAgentsError] = React.useState(false);
  error =
    skillsError || rulesOrAgentsError
      ? "Failed to load your customizations. Please try again."
      : null;
  var ref = React.useRef(0),
    ref2 = React.useRef(0),
    fetchSkills = React.useCallback(
      () =>
        getAllSkills(workspaceUris).catch((error) => {
          recordError(uiErrorIds.SKILLS_FETCH_FAILED, error);
          return null;
        }),
      [getAllSkills, recordError, workspaceUris]
    ),
    refetch = React.useCallback(async () => {
      let requestId = ++ref.current,
        skillsRequestId = ++ref2.current;
      setIsLoading(true);
      setSkillsError(false);
      setRulesOrAgentsError(false);
      let [fetchedSkills, fetchedRules, agentScriptsResponse] = await Promise.all([
        fetchSkills(),
        getAllRules(workspaceUris).catch((error) => {
          recordError(uiErrorIds.RULES_FETCH_FAILED, error);
          return null;
        }),
        getAgentScripts(workspaceUris).catch((error) => {
          recordError(uiErrorIds.AGENTS_FETCH_FAILED, error);
          return null;
        }),
      ]);
      if (requestId === ref.current) {
        if (skillsRequestId === ref2.current) {
          if (fetchedSkills !== null) {
            setSkills(fetchedSkills.filter((item) => !item.pluginName));
          }
          setSkillsError(fetchedSkills === null);
        }
        if (fetchedRules !== null) {
          setRules(fetchedRules.filter((item) => !item.metadata?.tags.includes("plugin_rule")));
        }
        if (agentScriptsResponse !== null) {
          setAgents(
            (agentScriptsResponse.agentCustomizations ?? []).filter(
              (item) => !fileUriToPath(item.path).replace(/\\/g, "/").includes("/plugins/")
            )
          );
        }
        setRulesOrAgentsError(fetchedRules === null || agentScriptsResponse === null);
        setIsLoading(false);
      }
    }, [fetchSkills, getAllRules, getAgentScripts, recordError, workspaceUris]),
    refetchSkills = React.useCallback(async () => {
      let skillsFetchId = ++ref2.current;
      setSkillsError(false);
      let skillsResult = await fetchSkills();
      if (skillsFetchId === ref2.current) {
        if (skillsResult !== null) {
          setSkills(skillsResult.filter((item) => !item.pluginName));
        }
        setSkillsError(skillsResult === null);
      }
    }, [fetchSkills]);
  React.useEffect(() => {
    refetch();
  }, [refetch, streamRevision]);
  return {
    isLoading: isLoading,
    error: error,
    skills: skills,
    rules: rules,
    agents: agents,
    refetch: refetch,
    refetchSkills: refetchSkills,
  };
}
function ExpandableDocRowsList({
  rows: rows,
  emptyNote: emptyNote,
  noun: noun,
  MarkdownRenderer: MarkdownRenderer,
}) {
  var [visibleCount, setVisibleCount] = React.useState(16);
  if (rows.length === 0) return <p className="pl-3 text-sm text-muted-foreground">{emptyNote}</p>;
  emptyNote = rows.slice(0, visibleCount);
  rows = rows.length - emptyNote.length;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-col">
        {emptyNote.map((item) => (
          <ExpandableDocRow
            key={item.key}
            title={item.name}
            description={item.description}
            displayPath={item.path}
            content={item.content}
            badge={item.badge}
            actions={item.actions}
            actionsPaddingClass={item.actionsPaddingClass}
            disabled={item.disabled}
            MarkdownRenderer={MarkdownRenderer}
          />
        ))}
      </div>
      {rows > 0 && (
        <SeeMoreButton
          noun={noun}
          count={rows}
          onClick={() => {
            setVisibleCount(visibleCount + 16);
          }}
        />
      )}
    </div>
  );
}
function buildSkillDocRow(item, handlers) {
  var path = fileUriToPath(item.path),
    installedSkillDir = getInstalledSkillDir(item);
  return {
    key: `skill-${path || item.name}`,
    name: getSkillDisplayName(item.name, item.path),
    description: item.description,
    path: path,
    content: item.content,
    badge: (
      <DiscoveryCategoryBadge discoveredIn={item.discoveredIn} category={item.discoveryCategory} />
    ),
    actions: (
      <SkillActionsMenu
        name={item.name}
        path={path}
        onCopyPath={handlers.onCopyPath}
        onDelete={
          installedSkillDir
            ? () => {
                handlers.onDelete(item);
              }
            : undefined
        }
      />
    ),
  };
}
function buildAgentDocRow(item, handlers) {
  var path = fileUriToPath(item.path),
    name = item.agent?.name || getPosixBasename(item.path) || "Agent",
    checked = !item.agent?.disabled;
  return {
    key: `agent-${path || name}`,
    name: name,
    description: item.agent?.description,
    path: path,
    content: getAgentPromptContent(item),
    disabled: !checked,
    actionsPaddingClass: item.isGlobal && path ? "pr-24" : "pr-14",
    actions: (
      <>
        {path && (
          <CopyPathButton
            path={path}
            label="Copy Path"
            stopPropagation
            onCopy={handlers.onCopyPath}
          />
        )}
        {item.isGlobal && (
          <div
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            <ToggleSwitch
              checked={checked}
              onCheckedChange={(enabled) => {
                handlers.onToggle(item, enabled);
              }}
              aria-label={`Toggle ${name}`}
            />
          </div>
        )}
      </>
    ),
  };
}
function sortNonPluginSkillsFirst(skills) {
  return [
    ...skills.filter((item) => !item.pluginName),
    ...skills.filter((item) => !!item.pluginName),
  ];
}
function filterCustomizationsByQuery(rows, query) {
  return rows.filter((item) => matchesSearchQuery(query, item.name, item.description));
}
function CustomizationsResourceSections({
  pluginsSectionShown = true,
  MarkdownRenderer: MarkdownRenderer,
}) {
  var hasSearchQuery = useFeatureManager(),
    sidecars = hasSearchQuery.get("extensibility"),
    copyFilePath = hasSearchQuery.get("copyFilePath"),
    projectsCustomizations = hasSearchQuery.get("projectsCustomizations"),
    workspaces = useBuildBindings()?.workspaces,
    searchQuery = useCustomizationSearchQuery().trim().toLowerCase();
  hasSearchQuery = searchQuery !== "";
  var { selectedConfigDir: selectedConfigDir, selectedWorkspaces: selectedWorkspaces } =
      useCustomizationScopes(),
    mcpConfig = useMcpConfigFile({
      configDir: selectedConfigDir,
    }),
    path = React.useMemo(
      () => (selectedConfigDir ? joinPath(selectedConfigDir, "mcp_config.json").fsPath : ""),
      [selectedConfigDir]
    ),
    allowedServerNames = React.useMemo(() => {
      var workspaceUris = [];
      if (projectsCustomizations?.showHeadCustomizationsInMainScreen) {
        workspaceUris.push("file:///google/src/files/head/depot/");
      }
      for (let workspace of selectedWorkspaces) {
        if (!(
          workspaces?.isCitcWorkspacePath(workspace.uri) ||
          workspaces?.isCogWorkspacePath(workspace.uri)
        ))
          workspaceUris.push(workspace.uri);
      }
      return workspaceUris.length > 0 ? workspaceUris : EMPTY_CUSTOMIZATION_URIS;
    }, [projectsCustomizations, selectedWorkspaces, workspaces]),
    {
      skills: skills,
      rules: rules,
      agents: agents,
      isLoading: isLoading,
      error: error,
      refetch: refetch,
      refetchSkills: refetchSkills,
    } = useCustomizationsResources(allowedServerNames),
    { rows: rows, isInitialized: isInitialized, refresh: refresh } = useMcpServerRows(),
    {
      adminControlsApplicable: adminControlsApplicable,
      adminControls: adminControls,
      mcpDisabled: mcpDisabled,
    } = useAdminSettingsPolicy(),
    isMcpDisabledByAdmin = adminControlsApplicable && mcpDisabled;
  allowedServerNames = React.useMemo(
    () =>
      extractMcpAllowlistIds(
        adminControlsApplicable && !isMcpDisabledByAdmin
          ? adminControls?.mcpControls?.mcpAllowlist
          : undefined
      ),
    [adminControlsApplicable, isMcpDisabledByAdmin, adminControls]
  );
  var { updateCustomization: updateCustomization } = useAgentServiceContext(),
    recordError = useRecordError(),
    [expandedServers, handleExpandedChange] = React.useState(new Set()),
    [isAddMcpModalOpen, setIsAddMcpModalOpen] = React.useState(false),
    [serverName, setServerName] = React.useState(null),
    [isDeleting, setIsDeleting] = React.useState(false),
    {
      operationError: operationError,
      setOperationError: setOperationError,
      handleToggle: handleToggle,
      handleDelete: handleDelete,
      handleRestart: handleRestart,
      handleToolToggle: handleToolToggle,
      handleStartSignIn: handleStartSignIn,
      handleSubmitAuthCode: handleSubmitAuthCode,
      handleDisconnect: handleDisconnect,
    } = useMcpServerActions({
      mcpConfig: mcpConfig,
      onRefresh: refresh,
    }),
    handleRestart2 = React.useCallback(
      (mcpServerName) => {
        handleRestart(mcpServerName);
      },
      [handleRestart]
    ),
    confirmDeleteMcpServer = React.useCallback(
      async (mcpServerName) => {
        setIsDeleting(true);
        try {
          await handleDelete(mcpServerName);
        } finally {
          undefined;
          setIsDeleting(false);
          setServerName(null);
        }
      },
      [handleDelete]
    ),
    onCopyPath = React.useCallback(
      (filePath) => {
        copyFilePath?.copy?.(undefined, filePath);
      },
      [copyFilePath]
    ),
    observableState = useObservableState(sidecars?.provider);
  sidecars = React.useMemo(
    () =>
      (observableState ?? []).filter(
        (item) =>
          !!item.config?.hasWebUi &&
          !item.pluginPath &&
          matchesSearchQuery(
            searchQuery,
            item.config?.displayName,
            item.sidecarId,
            item.config?.description
          )
      ),
    [observableState, searchQuery]
  );
  var sidecars2 = React.useMemo(
      () =>
        (observableState ?? []).filter(
          (item) =>
            config2.filter(item) &&
            !(item.config?.mode?.case === "builtin" && item.config?.mode?.value === "schedule") &&
            matchesSearchQuery(
              searchQuery,
              item.config?.displayName,
              item.sidecarId,
              item.config?.description
            )
        ),
      [observableState, searchQuery]
    ),
    {
      uninstallSkill: uninstallSkill,
      processingIds: processingIds,
      error: error2,
    } = usePluginsStore(),
    [skill, onDelete] = React.useState(null),
    confirmDeleteSkill = React.useCallback(
      async (targetSkill) => {
        let installedSkillDir = getInstalledSkillDir(targetSkill);
        if (installedSkillDir && (await uninstallSkill(installedSkillDir))) {
          onDelete(null);
          refetch();
        }
      },
      [uninstallSkill, refetch]
    ),
    skillRowHandlers = React.useMemo(
      () => ({
        onCopyPath: onCopyPath,
        onDelete: onDelete,
      }),
      [onCopyPath]
    ),
    isDeleting2 = !!skill && processingIds.has(getInstalledSkillDir(skill)),
    [value, handleChange] = React.useState("all"),
    showRecommendedSkillsSetting = useShowRecommendedSkillsSetting(),
    skillRows = React.useMemo(
      () =>
        filterCustomizationsByQuery(
          sortNonPluginSkillsFirst(skills)
            .filter((item) => matchesSkillFilter(item, value))
            .map((item) => buildSkillDocRow(item, skillRowHandlers)),
          searchQuery
        ),
      [skills, skillRowHandlers, value, searchQuery]
    ),
    ruleRowHandlers = React.useMemo(
      () => ({
        onCopyPath: onCopyPath,
      }),
      [onCopyPath]
    ),
    ruleRows = React.useMemo(
      () =>
        filterCustomizationsByQuery(
          rules
            .filter((item) => matchesRuleFilter(item, value))
            .map((item) => {
              var path = fileUriToPath(item.absolutePath);
              return {
                key: `rule-${path || item.memoryId}`,
                name: item.title || getPosixBasename(item.absolutePath) || "Rule",
                description: getRuleDescription(item),
                path: path,
                content: getRuleContent(item),
                badge: (
                  <DiscoveryCategoryBadge
                    discoveredIn={item.discoveredIn}
                    category={item.discoveryCategory}
                  />
                ),
                actions: path ? (
                  <CopyPathButton
                    path={path}
                    label="Copy Path"
                    stopPropagation
                    onCopy={ruleRowHandlers.onCopyPath}
                  />
                ) : undefined,
              };
            }),
          searchQuery
        ),
      [rules, ruleRowHandlers, value, searchQuery]
    ),
    rows2 = React.useMemo(() => [...skillRows, ...ruleRows], [skillRows, ruleRows]),
    [message, setMessage] = React.useState(null),
    handleToggleAgent = React.useCallback(
      async (agentItem, enabled) => {
        if (agentItem.agent)
          try {
            setMessage(null);
            let value = clone(cortexPb.AgentScriptItemSchema, agentItem.agent);
            value.disabled = !enabled;
            await updateCustomization(
              create(UpdateCustomizationRequestSchema, {
                path: agentItem.path,
                operation: 3,
                customization: {
                  case: "agent",
                  value: value,
                },
              })
            );
            refetch();
          } catch (error) {
            undefined;
            recordError(uiErrorIds.AGENT_TOGGLE_FAILED, error);
            setMessage(`Error updating agent: ${formatErrorMessage(error)}`);
          }
      },
      [updateCustomization, refetch, recordError]
    ),
    agentRowHandlers = React.useMemo(
      () => ({
        onToggle: (agentItem, enabled) => {
          handleToggleAgent(agentItem, enabled);
        },
        onCopyPath: onCopyPath,
      }),
      [handleToggleAgent, onCopyPath]
    ),
    rows3 = React.useMemo(
      () =>
        filterCustomizationsByQuery(
          agents.map((item) => buildAgentDocRow(item, agentRowHandlers)),
          searchQuery
        ),
      [agents, agentRowHandlers, searchQuery]
    ),
    mcpStates = React.useMemo(
      () => rows.filter((item) => matchesSearchQuery(searchQuery, item.spec?.serverName)),
      [rows, searchQuery]
    ),
    hasResources = skills.length > 0 || rules.length > 0 || agents.length > 0,
    db = useFeatureManager().get("customizations"),
    showSkillsAndRules = db?.showSkillsAndRules ?? true,
    showCustomAgents = db?.showCustomAgents ?? true;
  db = db?.showMcpServers ?? true;
  var mcpEmptyMessage =
    ((showSkillsAndRules || showCustomAgents) && hasResources) ||
    (db && rows.length > 0) ||
    (showSkillsAndRules && (sidecars.length > 0 || sidecars2.length > 0));
  if ((isLoading || (db && !isMcpDisabledByAdmin && !isInitialized)) && !mcpEmptyMessage)
    return (
      <div className="flex items-center gap-2 pl-3">
        <LoadingSpinner className="w-4 h-4 text-muted-foreground" />
        <span className="text-muted-foreground">Loading customizations...</span>
      </div>
    );
  mcpEmptyMessage = isMcpDisabledByAdmin
    ? "Your administrator has disabled MCP servers for this workspace."
    : mcpStates.length === 0
      ? "No MCP servers yet. Use Add to browse the store."
      : undefined;
  var resourcesUnavailable = (isLoading || !!error) && !hasResources;
  pluginsSectionShown = [
    pluginsSectionShown && "plugins",
    showSkillsAndRules &&
      !resourcesUnavailable &&
      (!hasSearchQuery || rows2.length > 0) &&
      "skills",
    showCustomAgents && !resourcesUnavailable && (!hasSearchQuery || rows3.length > 0) && "agents",
    db &&
      (isMcpDisabledByAdmin ? !hasSearchQuery : !hasSearchQuery || mcpStates.length > 0) &&
      "mcp",
    showSkillsAndRules && sidecars.length > 0 && "uiExtensions",
    showSkillsAndRules && sidecars2.length > 0 && "automations",
  ].filter((item) => !!item);
  return (
    <div className="flex flex-col gap-8">
      {error && hasResources && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-error/10 border border-error/20 text-error rounded-xl"
        >
          <div className="flex items-center gap-2">
            <SymbolIcon name="error" size={16} className="shrink-0 text-error" />
            <span>{error}</span>
          </div>
          <Button
            variant="ghost"
            size="xs"
            onClick={refetch}
            disabled={isLoading}
            icon={<SymbolIcon name="refresh" size={14} />}
            className="shrink-0 text-error hover:text-error hover:bg-error/10 font-medium"
          >
            Try again
          </Button>
        </div>
      )}
      {isLoading && !hasResources ? (
        <div className="flex items-center justify-center gap-2 py-8 px-4 border border-border rounded-xl text-muted-foreground">
          <LoadingSpinner className="w-4 h-4 text-muted-foreground" />
          <span>Loading customizations...</span>
        </div>
      ) : (
        error &&
        !hasResources && (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 py-8 px-4 text-center border border-border rounded-xl"
          >
            <p className="text-muted-foreground">{error}</p>
            <Button
              variant="secondary"
              size="md"
              onClick={refetch}
              disabled={isLoading}
              icon={<SymbolIcon name="refresh" size={16} />}
            >
              Try again
            </Button>
          </div>
        )
      )}
      {hasSearchQuery && !isLoading && !error && pluginsSectionShown.length === 0 && (
        <p className="pl-3 py-4 text-muted-foreground">No customizations match your search.</p>
      )}
      {pluginsSectionShown.includes("skills") && (
        <CustomizationSection
          title={"Skills & Rules"}
          count={rows2.length}
          isFirst={pluginsSectionShown[0] === "skills"}
          action={
            <SkillsRulesFilterMenu
              skills={skills}
              rules={rules}
              value={value}
              onChange={handleChange}
              settings={
                showRecommendedSkillsSetting && (
                  <RecommendedSkillsMenuItem onToggle={refetchSkills} />
                )
              }
            />
          }
        >
          <ExpandableDocRowsList
            key={value}
            rows={rows2}
            noun="skills and rules"
            emptyNote={
              value === "all" ? "No skills or rules yet." : "No skills or rules match this filter."
            }
            MarkdownRenderer={MarkdownRenderer}
          />
        </CustomizationSection>
      )}
      {pluginsSectionShown.includes("agents") && (
        <CustomizationSection
          title="Custom Agents"
          count={rows3.length}
          isFirst={pluginsSectionShown[0] === "agents"}
        >
          {message && (
            <div>
              <DismissibleErrorBanner
                title="Custom Agent Error:"
                message={message}
                onDismiss={() => {
                  setMessage(null);
                }}
              />
            </div>
          )}
          <ExpandableDocRowsList
            rows={rows3}
            noun="custom agents"
            emptyNote="No custom agents yet."
            MarkdownRenderer={MarkdownRenderer}
          />
        </CustomizationSection>
      )}
      {pluginsSectionShown.includes("mcp") && (
        <CustomizationSection
          title="MCP Servers"
          count={isMcpDisabledByAdmin ? undefined : mcpStates.length}
          isFirst={pluginsSectionShown[0] === "mcp"}
          defaultCollapsed
          forceExpanded={!isMcpDisabledByAdmin && mcpStates.length > 0}
          action={
            isMcpDisabledByAdmin ? undefined : (
              <>
                <CopyPathButton path={path} label="Copy Config File Path" />
                <Button
                  variant="ghost"
                  size="icon"
                  data-testid="add-mcp-button"
                  tooltip="Add MCP Server"
                  aria-label="Add MCP Server"
                  onClick={() => {
                    setIsAddMcpModalOpen(true);
                  }}
                >
                  <SymbolIcon name="add" size={16} />
                </Button>
              </>
            )
          }
        >
          {operationError && (
            <div>
              <DismissibleErrorBanner
                title="MCP Configuration Error:"
                message={operationError}
                onDismiss={() => {
                  setOperationError(null);
                }}
              />
            </div>
          )}
          {mcpEmptyMessage ? (
            <p className="pl-3 text-sm text-muted-foreground">{mcpEmptyMessage}</p>
          ) : (
            <McpServerList
              mcpStates={mcpStates}
              expandedServers={expandedServers}
              onExpandedChange={handleExpandedChange}
              onToggle={(mcpServerName, mb) => {
                handleToggle(mcpServerName, mb);
              }}
              onDelete={(mcpServerName) => {
                setServerName(mcpServerName);
              }}
              onRestart={handleRestart2}
              onToolToggle={(mcpServerName, toolName, lb) => {
                handleToolToggle(mcpServerName, toolName, lb);
              }}
              onStartSignIn={handleStartSignIn}
              onSubmitAuthCode={(mcpServerName, authCode) => {
                handleSubmitAuthCode(mcpServerName, authCode);
              }}
              onDisconnect={(mcpServerName) => {
                handleDisconnect(mcpServerName);
              }}
              allowedServerNames={allowedServerNames}
            />
          )}
        </CustomizationSection>
      )}
      <SidecarCustomizationSection
        title="UI Plugins"
        sidecars={sidecars}
        isFirst={pluginsSectionShown[0] === "uiExtensions"}
      />
      <SidecarCustomizationSection
        title="Automations"
        sidecars={sidecars2}
        isFirst={pluginsSectionShown[0] === "automations"}
      />
      <DeleteSkillModal
        isOpen={!!skill}
        skill={skill}
        isDeleting={isDeleting2}
        errorMessage={error2}
        onClose={() => {
          onDelete(null);
        }}
        onConfirm={(confirmedSkill) => {
          confirmDeleteSkill(confirmedSkill);
        }}
      />
      <DeleteMcpServerModal
        isOpen={!!serverName}
        serverName={serverName}
        isDeleting={isDeleting}
        onClose={() => {
          setServerName(null);
        }}
        onConfirm={(mcpServerName) => {
          confirmDeleteMcpServer(mcpServerName);
        }}
      />
      {isAddMcpModalOpen && (
        <AddMcpServerModal
          mcpConfig={mcpConfig}
          onClose={() => {
            setIsAddMcpModalOpen(false);
          }}
        />
      )}
    </div>
  );
}
function SidecarCustomizationSection({ title: title, sidecars: sidecars, isFirst: isFirst }) {
  return sidecars.length === 0 ? null : (
    <CustomizationSection title={title} count={sidecars.length} isFirst={isFirst}>
      <div className="border border-border rounded-xl p-1">
        <ManagedSidecarAutomationList sidecars={sidecars} />
      </div>
    </CustomizationSection>
  );
}
function buildFeaturedMarketplaceCards(catalog, entriesById) {
  var map = new Map(
    (catalog?.customizations || [])
      .filter((item) => !!getCatalogEntryId(item))
      .map((item) => [item.id, item])
  );
  return (catalog?.featured || [])
    .map((item) => {
      var set = new Set();
      return {
        id: item.id,
        eyebrow: item.eyebrow || "Featured",
        items: item.memberIds
          .map((memberId) => map.get(memberId) ?? entriesById?.get(memberId))
          .filter((item) => {
            if (!item || isSkillCatalogEntry(item)) return false;
            item = getCatalogEntryId(item);
            if (!item || set.has(item)) return false;
            set.add(item);
            return true;
          }),
      };
    })
    .filter((item) => item.items.length > 0);
}
function useMarketplaceCatalog() {
  var context = React.useContext(MarketplaceCatalogContext);
  if (!context)
    throw Error("useMarketplaceCatalog must be used within a MarketplaceCatalogProvider");
  return context;
}
function useMarketplaceCatalogState(searchQuery = "", groupId = "") {
  var { searchMarketplace: searchMarketplace, getMarketplaceFeatured: getMarketplaceFeatured } =
      useAgentServiceContext(),
    recordError = useRecordError(),
    { logCatalogLoadOutcome: logCatalogLoadOutcome } = useCustomizationsAnalytics(),
    optionalCustomizationsStore = useOptionalCustomizationsStore(),
    [catalogEntries, setCatalogEntries] = React.useState([]),
    [shelves, setShelves] = React.useState([]),
    [categories, setCategories] = React.useState(
      () => optionalCustomizationsStore?.marketplaceCategories ?? []
    ),
    [browseEntries, setBrowseEntries] = React.useState(
      () => optionalCustomizationsStore?.marketplaceBrowseEntries ?? []
    ),
    [featuredCards, setFeaturedCards] = React.useState([]),
    [pageToken, setPageToken] = React.useState(""),
    [isLoadingMore, setIsLoadingMore] = React.useState(false),
    [isLoading, setIsLoading] = React.useState(true),
    [isFetching, setIsFetching] = React.useState(false),
    [error, setError] = React.useState(null),
    trimmedQuery = searchQuery.trim(),
    query = useDebouncedValue(trimmedQuery, 300),
    [committedQuery, setCommittedQuery] = React.useState(trimmedQuery),
    [committedGroupId, setCommittedGroupId] = React.useState(groupId),
    ref = React.useRef(0),
    ref2 = React.useRef(false),
    ref3 = React.useRef(false),
    ref4 = React.useRef(null),
    current = React.useCallback(async () => {
      let requestId = ++ref.current,
        startTime = performance.now();
      if (ref2.current) {
        setIsFetching(true);
      } else {
        setIsLoading(true);
      }
      setIsLoadingMore(false);
      setError(null);
      if (searchMarketplace) {
        var isUnfiltered = !query && !groupId,
          cachedFeaturedResponse =
            isUnfiltered && ref4.current && ref4.current.fn === getMarketplaceFeatured
              ? ref4.current.response
              : undefined,
          featuredResponse = cachedFeaturedResponse,
          entriesById,
          loadedCustomizations;
        if (!isUnfiltered) {
          featuredResponse = undefined;
        }
        var featuredPromise = isUnfiltered
            ? (cachedFeaturedResponse
                ? Promise.resolve(cachedFeaturedResponse)
                : getMarketplaceFeatured
                  ? getMarketplaceFeatured()
                      .then((response) => {
                        ref4.current = {
                          fn: getMarketplaceFeatured,
                          response: response,
                        };
                        return response;
                      })
                      .catch((error) => {
                        recordError(uiErrorIds.MARKETPLACE_FEATURED_FETCH_FAILED, error);
                      })
                  : Promise.resolve(undefined)
              ).then((marketplaceBrowseEntries) => {
                if (requestId === ref.current) {
                  featuredResponse = marketplaceBrowseEntries;
                  marketplaceBrowseEntries = buildFeaturedMarketplaceCards(
                    marketplaceBrowseEntries,
                    entriesById
                  );
                  setFeaturedCards(marketplaceBrowseEntries);
                  if (loadedCustomizations && marketplaceBrowseEntries.length > 0) {
                    marketplaceBrowseEntries = [
                      ...loadedCustomizations,
                      ...marketplaceBrowseEntries.flatMap((item) => item.items),
                    ];
                    setBrowseEntries(marketplaceBrowseEntries);
                    if (optionalCustomizationsStore) {
                      optionalCustomizationsStore.marketplaceBrowseEntries =
                        marketplaceBrowseEntries;
                    }
                  }
                }
              })
            : Promise.resolve(),
          searchPromise = (async () => {
            try {
              let searchParams = {
                query: query,
              };
              if (groupId) {
                searchParams.groupId = groupId;
              }
              let searchResponse = await searchMarketplace(searchParams);
              if (requestId === ref.current) {
                var customizations = searchResponse.customizations || [],
                  map = new Map(customizations.map((item) => [item.id, item]));
                entriesById = map;
                loadedCustomizations = customizations;
                var mappedShelves = (searchResponse.groups || []).map((item) => ({
                  id: item.id,
                  displayName: item.displayName,
                  description: item.description,
                  items: item.memberIds
                    .map((memberId) => map.get(memberId))
                    .filter((item) => !!item),
                  nextPageToken: item.nextPageToken,
                  isLoadingMore: false,
                }));
                setCatalogEntries(customizations);
                setShelves(mappedShelves);
                setPageToken(searchResponse.nextPageToken || "");
                if (isUnfiltered) {
                  let nextFeaturedCards = featuredResponse
                    ? buildFeaturedMarketplaceCards(featuredResponse, map)
                    : [];
                  if (featuredResponse) {
                    setFeaturedCards(nextFeaturedCards);
                  }
                  let marketplaceCategories = mappedShelves.map((item) => ({
                      id: item.id,
                      label: item.displayName,
                    })),
                    marketplaceBrowseEntries = [
                      ...customizations,
                      ...nextFeaturedCards.flatMap((item) => item.items),
                    ];
                  setCategories(marketplaceCategories);
                  setBrowseEntries(marketplaceBrowseEntries);
                  if (optionalCustomizationsStore) {
                    optionalCustomizationsStore.marketplaceCategories = marketplaceCategories;
                    optionalCustomizationsStore.marketplaceBrowseEntries = marketplaceBrowseEntries;
                  }
                } else setFeaturedCards([]);
                ref3.current = !isUnfiltered;
                if (isUnfiltered && !ref2.current) {
                  logCatalogLoadOutcome({
                    status: "success",
                    entryCount: customizations.length,
                    shelfCount: mappedShelves.length,
                    durationMs: performance.now() - startTime,
                  });
                }
              }
            } catch (error) {
              undefined;
              if (requestId === ref.current) {
                recordError(uiErrorIds.MARKETPLACE_SEARCH_FAILED, error);
                if (query || groupId || ref3.current) {
                  setCatalogEntries([]);
                  setShelves([]);
                  setFeaturedCards([]);
                  setPageToken("");
                  ref3.current = false;
                }
                if (!(query || groupId || ref2.current)) {
                  logCatalogLoadOutcome({
                    status: "error",
                    entryCount: 0,
                    shelfCount: 0,
                    durationMs: performance.now() - startTime,
                  });
                }
                setError("Failed to load plugins. Please try again.");
              }
            } finally {
              if (requestId === ref.current) {
                ref2.current = true;
                setCommittedQuery(query);
                setCommittedGroupId(groupId);
                setIsLoading(false);
                setIsFetching(false);
              }
            }
          })();
        await Promise.all([searchPromise, featuredPromise]);
      } else {
        ref2.current = true;
        setCommittedQuery(query);
        setCommittedGroupId(groupId);
        setIsLoading(false);
        setIsFetching(false);
      }
    }, [
      searchMarketplace,
      getMarketplaceFeatured,
      query,
      groupId,
      recordError,
      logCatalogLoadOutcome,
      optionalCustomizationsStore,
    ]),
    ref5 = React.useRef(null);
  React.useEffect(() => {
    if (trimmedQuery === query && ref5.current !== current) {
      ref5.current = current;
      current();
    }
  }, [current, trimmedQuery, query]);
  var loadMore = React.useCallback(async () => {
      if (searchMarketplace && pageToken && !isLoadingMore) {
        var requestId = ref.current;
        setIsLoadingMore(true);
        try {
          let searchParams = {
            query: query,
            pageToken: pageToken,
          };
          if (groupId) {
            searchParams.groupId = groupId;
          }
          let response = await searchMarketplace(searchParams);
          if (requestId === ref.current) {
            setCatalogEntries((prevEntries) =>
              mergeUniqueCatalogEntries(prevEntries, response.customizations || [])
            );
            setPageToken(response.nextPageToken || "");
            setError(null);
          }
        } catch (error) {
          undefined;
          if (requestId === ref.current) {
            recordError(uiErrorIds.MARKETPLACE_SEARCH_FAILED, error);
            setError("Failed to load more plugins. Please try again.");
          }
        } finally {
          if (requestId === ref.current) {
            setIsLoadingMore(false);
          }
        }
      }
    }, [searchMarketplace, pageToken, isLoadingMore, query, groupId, recordError]),
    loadMoreShelf = React.useCallback(
      async (groupId) => {
        if (searchMarketplace) {
          var shelf = shelves.find((item) => item.id === groupId);
          if (shelf?.nextPageToken && !shelf.isLoadingMore) {
            var requestId = ref.current;
            setShelves((prevShelves) =>
              prevShelves.map((item) =>
                item.id === groupId
                  ? {
                      ...item,
                      isLoadingMore: true,
                    }
                  : item
              )
            );
            try {
              let response = await searchMarketplace({
                groupId: groupId,
                pageToken: shelf.nextPageToken,
              });
              if (requestId === ref.current) {
                var customizations = response.customizations || [];
                setShelves((prevShelves) =>
                  prevShelves.map((item) =>
                    item.id === groupId
                      ? {
                          ...item,
                          items: mergeUniqueCatalogEntries(item.items, customizations),
                          nextPageToken: response.nextPageToken || "",
                          isLoadingMore: false,
                        }
                      : item
                  )
                );
                setCatalogEntries((prevEntries) =>
                  mergeUniqueCatalogEntries(prevEntries, customizations)
                );
              }
            } catch (error) {
              undefined;
              recordError(uiErrorIds.MARKETPLACE_SEARCH_FAILED, error);
              if (requestId === ref.current) {
                setError("Failed to load more plugins. Please try again.");
                setShelves((prevShelves) =>
                  prevShelves.map((item) =>
                    item.id === groupId
                      ? {
                          ...item,
                          isLoadingMore: false,
                        }
                      : item
                  )
                );
              }
            }
          }
        }
      },
      [searchMarketplace, shelves, recordError]
    ),
    refetch = React.useCallback(async () => {
      ref4.current = null;
      await current();
    }, [current]),
    isSearching = isFetching || trimmedQuery !== committedQuery || groupId !== committedGroupId;
  return React.useMemo(
    () => ({
      isLoading: isLoading,
      isSearching: isSearching,
      error: error,
      catalogEntries: catalogEntries,
      shelves: shelves,
      featuredCards: featuredCards,
      category: groupId,
      categories: categories,
      browseEntries: browseEntries,
      nextPageToken: pageToken,
      isLoadingMore: isLoadingMore,
      loadMore: loadMore,
      loadMoreShelf: loadMoreShelf,
      refetch: refetch,
    }),
    [
      isLoading,
      isSearching,
      error,
      catalogEntries,
      shelves,
      featuredCards,
      groupId,
      categories,
      browseEntries,
      pageToken,
      isLoadingMore,
      loadMore,
      loadMoreShelf,
      refetch,
    ]
  );
}
function mergeUniqueCatalogEntries(existingEntries, customizations) {
  var set = new Set(existingEntries.map(getCatalogEntryId));
  customizations = customizations.filter((item) => {
    item = getCatalogEntryId(item);
    if (!item || set.has(item)) return false;
    set.add(item);
    return true;
  });
  return customizations.length > 0 ? [...existingEntries, ...customizations] : existingEntries;
}
function useRemotePluginApps() {
  var disconnect = React.useContext(AgentServiceContext),
    listPluginAuthProviders = disconnect?.listPluginAuthProviders,
    listRemotePlugins = disconnect?.listRemotePlugins,
    disconnectRemotePlugin = disconnect?.disconnectRemotePlugin,
    recordError = useRecordError(),
    dispatch = useDispatch();
  disconnect = useFeatureManager().get("customizations");
  var isLocalAndRemote = disconnect?.pluginSources === "localAndRemote",
    isRemoteMode = isRemoteCustomizations(disconnect),
    { installedPlugins: installedPlugins, isLoading: isLoading } = usePluginsStore(),
    current = installedPlugins.map(getPluginId).join("\n"),
    searchQuery = useCustomizationSearchQuery().trim().trim().toLowerCase();
  disconnect = React.useContext(MarketplaceCatalogContext);
  var shelves = disconnect?.shelves,
    featuredCards = disconnect?.featuredCards,
    catalogEntries = disconnect?.catalogEntries,
    browseEntries = disconnect?.category ? disconnect.browseEntries : undefined,
    authProvidersArg = React.useMemo(
      () =>
        isLocalAndRemote && !isRemoteMode && listPluginAuthProviders
          ? {
              listPluginAuthProviders: listPluginAuthProviders,
              recordError: recordError,
            }
          : undefined,
      [isLocalAndRemote, isRemoteMode, listPluginAuthProviders, recordError]
    );
  disconnect = React.useMemo(
    () =>
      isLocalAndRemote && listRemotePlugins
        ? {
            listRemotePlugins: listRemotePlugins,
            recordError: recordError,
          }
        : undefined,
    [isLocalAndRemote, listRemotePlugins, recordError]
  );
  var listPluginAuthProvidersQuery = pluginConnectionsApi.useListPluginAuthProvidersQuery(
      authProvidersArg ?? skipToken,
      {
        refetchOnMountOrArgChange: true,
      }
    ),
    listRemotePluginsQuery = pluginConnectionsApi.useListRemotePluginsQuery(
      disconnect ?? skipToken,
      {
        refetchOnMountOrArgChange: true,
      }
    ),
    authProviders = authProvidersArg
      ? (listPluginAuthProvidersQuery.currentData ??
        (listPluginAuthProvidersQuery.isError ? EMPTY_AUTH_PROVIDERS : undefined))
      : EMPTY_AUTH_PROVIDERS,
    remotePlugins = disconnect
      ? (listRemotePluginsQuery.currentData ??
        (listRemotePluginsQuery.isError ? REMOTE_PLUGINS_FALLBACK : undefined))
      : REMOTE_PLUGINS_FALLBACK,
    ref = React.useRef();
  React.useEffect(() => {
    if (!isLoading && ref.current !== current) {
      var isInitialRun = ref.current === undefined;
      ref.current = current;
      if (!isInitialRun && authProvidersArg) {
        refreshPluginAuthProviders(authProvidersArg, dispatch);
      }
    }
  }, [isLoading, current, authProvidersArg, dispatch]);
  var { apps: apps2, inMarketplace: inMarketplace } = React.useMemo(() => {
      if (!authProviders || !remotePlugins)
        return {
          apps: apps,
          inMarketplace: new Set(),
        };
      var set = new Set();
      for (var inMarketplace of installedPlugins) {
        let pluginId = getPluginId(inMarketplace);
        var matchedPlugin = authProviders.filter((item) => item.plugin === pluginId);
        let id = inMarketplace.installedFrom?.id ?? "";
        if (
          (matchedPlugin = isRemoteMode
            ? findMatchingRemotePlugin(
                remotePlugins,
                [
                  inMarketplace.name,
                  inMarketplace.displayName,
                  pluginId,
                  id,
                  id.split("/").pop() ?? "",
                ],
                matchedPlugin
              )
            : findMatchingRemotePlugin(remotePlugins, [], matchedPlugin))
        ) {
          set.add(matchedPlugin.pluginId);
        }
      }
      inMarketplace = new Set();
      for (let catalogEntry of [
        ...(featuredCards ?? []).flatMap((item) => item.items),
        ...(shelves ?? []).flatMap((item) => item.items),
        ...(catalogEntries ?? []),
        ...(browseEntries ?? []),
      ]) {
        if (isSkillCatalogEntry(catalogEntry)) continue;
        matchedPlugin = getCatalogEntryId(catalogEntry);
        matchedPlugin = [
          catalogEntry.displayName,
          matchedPlugin,
          matchedPlugin.split("/").pop() ?? "",
        ];
        if ((matchedPlugin = findMatchingRemotePlugin(remotePlugins, matchedPlugin, []))) {
          inMarketplace.add(matchedPlugin.pluginId);
        }
      }
      return {
        apps: remotePlugins
          .filter(
            (item) =>
              item.authRequired &&
              !set.has(item.pluginId) &&
              matchesSearchQuery(searchQuery, item.displayName, item.pluginId, item.description)
          )
          .map((item) => normalizeRemotePlugin(item)),
        inMarketplace: inMarketplace,
      };
    }, [
      installedPlugins,
      isRemoteMode,
      authProviders,
      remotePlugins,
      shelves,
      featuredCards,
      catalogEntries,
      browseEntries,
      searchQuery,
    ]),
    [disconnectMutation] = pluginConnectionsApi.useDisconnectRemotePluginMutation();
  disconnect = React.useCallback(
    async (remotePlugin) => {
      if (disconnectRemotePlugin) {
        await disconnectMutation({
          disconnectRemotePlugin: disconnectRemotePlugin,
          pluginId: remotePlugin.pluginId,
          account: remotePlugin.account ?? "",
          recordError: recordError,
        });
      }
    },
    [disconnectRemotePlugin, disconnectMutation, recordError]
  );
  return isLocalAndRemote
    ? {
        connected: apps2.filter((item) => item.connected),
        unmatched: apps2.filter((item) => !inMarketplace.has(item.pluginId)),
        disconnect: disconnect,
      }
    : {
        connected: apps,
        unmatched: apps,
        disconnect: disconnect,
      };
}
function usePluginsNeedingSignIn(enabled = true, current) {
  var isPluginAuthEnabled = useFeatureManager().get("pluginAuth") ?? false,
    shouldFetch = enabled && isPluginAuthEnabled,
    listPluginAuthProviders = React.useContext(AgentServiceContext)?.listPluginAuthProviders,
    recordError = useRecordError(),
    dispatch = useDispatch(),
    authProvidersArg = React.useMemo(
      () =>
        shouldFetch && listPluginAuthProviders
          ? {
              listPluginAuthProviders: listPluginAuthProviders,
              recordError: recordError,
            }
          : undefined,
      [shouldFetch, listPluginAuthProviders, recordError]
    ),
    { currentData: currentData } = pluginConnectionsApi.useListPluginAuthProvidersQuery(
      authProvidersArg ?? skipToken,
      {
        refetchOnMountOrArgChange: true,
      }
    ),
    ref = React.useRef(current);
  React.useEffect(() => {
    if (!Object.is(ref.current, current)) {
      ref.current = current;
      if (authProvidersArg) {
        refreshPluginAuthProviders(authProvidersArg, dispatch);
      }
    }
  }, [current, authProvidersArg, dispatch]);
  return React.useMemo(
    () =>
      authProvidersArg && currentData
        ? new Set(currentData.filter(needsPluginProviderAuth).map((item) => item.plugin))
        : EMPTY_AUTH_PLUGIN_SET,
    [authProvidersArg, currentData]
  );
}
function InstalledPluginsEmptyState({ showMarketplaceTab = true, searchQuery: searchQuery }) {
  var hasSearchQuery = !!searchQuery,
    { combinedClassName: combinedClassName, inner: inner } = useButtonBaseProps({
      variant: "secondary",
      size: "md",
      icon: <SymbolIcon name={hasSearchQuery ? "search" : "stacks"} size={16} />,
      children: hasSearchQuery
        ? `Search for "${searchQuery}" in the Marketplace`
        : "Browse the Marketplace",
    });
  return showMarketplaceTab ? (
    <CustomizationsEmptyState
      message={
        hasSearchQuery
          ? `No plugins found for "${searchQuery}".`
          : "Find skills, agents, and more in the Marketplace."
      }
    >
      <Link
        to="/customizations"
        search={
          hasSearchQuery
            ? {
                q: searchQuery,
              }
            : undefined
        }
        className={combinedClassName}
      >
        {inner}
      </Link>
    </CustomizationsEmptyState>
  ) : (
    <CustomizationsEmptyState className="mt-4" message="No plugins available." />
  );
}
function InstalledPluginsGrid({
  plugins: plugins,
  pluginsRequiringSetup: pluginsRequiringSetup,
  pluginsNeedingSignIn: pluginsNeedingSignIn,
  mcpStates: mcpStates,
  processingIds: processingIds,
  searchQuery: searchQuery,
  onToggle: onToggle,
  onUninstall: onUninstall,
}) {
  var [visibleCount, setVisibleCount] = React.useState(8),
    count = Math.max(0, plugins.length - visibleCount);
  return (
    <div className="flex flex-col gap-2">
      <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
        {plugins.slice(0, visibleCount).map((item) => {
          var isBuiltIn = isBuiltinPluginPath(item.path),
            disabled = processingIds.has(getPluginId(item)),
            needsSetup = !!item.authRequired && !item.isAuthenticated,
            needsSignIn =
              !item.disabled && !disabled && pluginsNeedingSignIn.has(getPluginId(item)),
            pluginHealth = disabled ? undefined : getPluginHealth(item, mcpStates, needsSignIn);
          needsSetup =
            !item.disabled &&
            !disabled &&
            (needsSetup ||
              pluginsRequiringSetup.has(item.name) ||
              pluginHealth?.health === "setupRequired");
          var hasMcpError = !needsSetup && pluginHealth?.health === "error";
          return (
            <CustomizationCard
              key={item.path || item.name}
              name={item.displayName || item.name}
              description={item.description}
              logo={item.logo}
              params={{
                pluginId: getPluginId(item),
              }}
              searchQuery={searchQuery}
              badge={
                isBuiltIn ||
                needsSetup ||
                needsSignIn ||
                hasMcpError ||
                item.disabled ||
                item.forceDisabled ? (
                  <>
                    {isBuiltIn && <TagPill variant="muted">Built In</TagPill>}
                    {item.forceDisabled ? (
                      <TagPill variant="destructive" title={item.disabledReason || undefined}>
                        Blocked
                      </TagPill>
                    ) : (
                      item.disabled && <TagPill variant="muted">Disabled</TagPill>
                    )}
                    {needsSetup && !item.forceDisabled && (
                      <span className="agy-pill px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-500 shrink-0 select-none">
                        Setup required
                      </span>
                    )}
                    {needsSignIn && !needsSetup && !item.forceDisabled && (
                      <span className="agy-pill px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-500 shrink-0 select-none">
                        Sign in required
                      </span>
                    )}
                    {hasMcpError && pluginHealth && (
                      <TagPill variant="destructive" title={getPluginHealthLabel(pluginHealth)}>
                        MCP error
                      </TagPill>
                    )}
                  </>
                ) : undefined
              }
              action={
                <CustomizationActionsMenu
                  name={item.displayName || item.name}
                  sources={
                    isBuiltIn
                      ? [
                          {
                            category: cortexPb.DiscoveryCategory.BUILTIN,
                            source: item.path,
                          },
                        ]
                      : undefined
                  }
                  pluginDisabled={item.disabled}
                  onToggle={
                    !onToggle || item.forceDisabled
                      ? undefined
                      : (y) => {
                          onToggle(item, y);
                        }
                  }
                  canUninstall={!isBuiltIn}
                  onUninstall={() => {
                    onUninstall(item);
                  }}
                  disabled={disabled}
                />
              }
            />
          );
        })}
      </div>
      {count > 0 && (
        <SeeMoreButton
          noun="plugins"
          count={count}
          onClick={() => {
            setVisibleCount(visibleCount + 8);
          }}
        />
      )}
    </div>
  );
}
function InstalledBundlesGrid({
  entries: entries,
  processingIds: processingIds,
  searchQuery: searchQuery,
  onToggle: onToggle,
  onUninstall: onUninstall,
}) {
  var [visibleCount, setVisibleCount] = React.useState(2),
    count = Math.max(0, entries.length - visibleCount);
  return (
    <div className="flex flex-col gap-2">
      <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
        {entries
          .slice(0, visibleCount)
          .map(({ plugin: plugin, bundle: bundle, isUnavailable: isUnavailable }) => {
            var isBusy = getPluginId(plugin);
            isBusy = processingIds.has(isBusy) || processingIds.has(bundle.id);
            return (
              <BundleCard
                key={plugin.path || plugin.name}
                bundle={bundle}
                isSubscribed
                isUnavailable={isUnavailable}
                bundleDisabled={plugin.disabled}
                allInstalled
                anyRemovable
                isBusy={isBusy}
                searchQuery={searchQuery}
                onToggleBundle={
                  !onToggle || plugin.forceDisabled
                    ? undefined
                    : (q) => {
                        onToggle(plugin, q);
                      }
                }
                onUninstallAll={() => {
                  onUninstall(plugin);
                }}
              />
            );
          })}
      </div>
      {count > 0 && (
        <SeeMoreButton
          noun="bundles"
          count={count}
          onClick={() => {
            setVisibleCount(visibleCount + 8);
          }}
        />
      )}
    </div>
  );
}
export function CustomizationsInstalled({ MarkdownRenderer: MarkdownRenderer } = {}) {
  var {
      isLoading: isLoading,
      error: error,
      installedPlugins: installedPlugins,
      processingIds: processingIds,
      refetch: refetch,
      togglePlugin: togglePlugin,
      uninstallPlugin: uninstallPlugin,
    } = usePluginsStore(),
    pluginsRequiringSetup = usePluginsRequiringMcpAuth(),
    pluginsNeedingSignIn = usePluginsNeedingSignIn(),
    { states: states } = useMcpServerStates(),
    showResourcesSection = useFeatureManager().get("customizations"),
    showBundles = showResourcesSection?.showBundles ?? false,
    showCreatePluginButton = showResourcesSection?.showCreatePluginButton ?? true,
    showMarketplaceTab = showResourcesSection?.showMarketplaceTab ?? true,
    showPluginsSection = showResourcesSection?.showPlugins ?? true,
    flow = showResourcesSection?.showCustomAgents ?? true,
    handleToggle = showResourcesSection?.showMcpServers ?? true,
    supportsPluginToggle = showResourcesSection?.supportsPluginToggle ?? true;
  showResourcesSection = (showResourcesSection?.showSkillsAndRules ?? true) || flow || handleToggle;
  flow = usePluginInstallFlow({
    togglePlugin: togglePlugin,
  });
  var requestTogglePlugin = flow.requestTogglePlugin;
  handleToggle = React.useCallback(
    (plugin, T) => {
      requestTogglePlugin(plugin, T);
    },
    [requestTogglePlugin]
  );
  var handleUninstall = React.useCallback(
      (plugin) => {
        uninstallPlugin(getPluginId(plugin));
      },
      [uninstallPlugin]
    ),
    searchQuery2 = useCustomizationSearchQuery().trim(),
    remotePluginApps = useRemotePluginApps(),
    searchQuery = searchQuery2.trim().toLowerCase(),
    hasSearchQuery = searchQuery !== "",
    installedBundles = React.useMemo(
      () => (showBundles ? installedPlugins.filter((item) => isPluginBundle(item)) : []),
      [showBundles, installedPlugins]
    ),
    entries = React.useMemo(() => installedBundles.map(getCanonicalPluginId), [installedBundles]),
    { bundlesById: bundlesById, unavailableIds: unavailableIds } = useMarketplaceBundlesByIds(
      entries,
      showBundles
    );
  entries = React.useMemo(
    () =>
      showBundles
        ? installedBundles
            .map((plugin) => {
              var canonicalPluginId = getCanonicalPluginId(plugin),
                bundle =
                  bundlesById.get(canonicalPluginId) ??
                  buildBundleFromInstalledPlugin(plugin, installedPlugins);
              return {
                plugin: plugin,
                bundle: bundle,
                isUnavailable: unavailableIds.has(canonicalPluginId),
              };
            })
            .filter(({ plugin: plugin, bundle: bundle }) =>
              matchesSearchQuery(searchQuery, bundle.displayName, plugin.name, bundle.description)
            )
        : [],
    [showBundles, installedBundles, bundlesById, unavailableIds, installedPlugins, searchQuery]
  );
  var nonBundlePlugins = React.useMemo(
      () =>
        showBundles ? installedPlugins.filter((item) => !isPluginBundle(item)) : installedPlugins,
      [showBundles, installedPlugins]
    ),
    filteredPlugins = React.useMemo(
      () =>
        nonBundlePlugins.filter((item) =>
          matchesSearchQuery(searchQuery, item.displayName, item.name, item.description)
        ),
      [nonBundlePlugins, searchQuery]
    ),
    plugins = React.useMemo(() => {
      var nonBuiltinPlugins = [],
        builtinPlugins = [];
      for (let plugin of filteredPlugins)
        (isBuiltinPluginPath(plugin.path) ? builtinPlugins : nonBuiltinPlugins).push(plugin);
      return [...nonBuiltinPlugins, ...builtinPlugins];
    }, [filteredPlugins]),
    showBundlesSection = showBundles && entries.length > 0,
    isEmptyLoadingOrError = (isLoading || !!error) && nonBundlePlugins.length === 0;
  showPluginsSection =
    showPluginsSection &&
    (showMarketplaceTab ||
      !hasSearchQuery ||
      filteredPlugins.length > 0 ||
      remotePluginApps.connected.length > 0 ||
      isEmptyLoadingOrError);
  return (
    <div className="flex flex-col gap-8" data-testid="customizations-installed">
      {showBundlesSection && (
        <CustomizationSection
          title="Bundles"
          count={entries.length}
          isFirst
          testId="customizations-installed-bundles"
        >
          <InstalledBundlesGrid
            key={searchQuery}
            entries={entries}
            processingIds={processingIds}
            searchQuery={searchQuery}
            onToggle={supportsPluginToggle ? handleToggle : undefined}
            onUninstall={handleUninstall}
          />
        </CustomizationSection>
      )}
      {showPluginsSection && (
        <CustomizationSection
          title="Plugins"
          count={
            isEmptyLoadingOrError ? undefined : plugins.length + remotePluginApps.connected.length
          }
          isFirst={!showBundlesSection}
          testId="customizations-installed-plugins"
          action={showCreatePluginButton ? <PluginsCreateWithPrompt /> : undefined}
        >
          {error && plugins.length > 0 && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-error/10 border border-error/20 text-error rounded-xl"
            >
              <div className="flex items-center gap-2">
                <SymbolIcon name="error" size={16} className="shrink-0 text-error" />
                <span>{error}</span>
              </div>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => {
                  refetch();
                }}
                disabled={isLoading}
                icon={<SymbolIcon name="refresh" size={14} />}
                className="shrink-0 text-error hover:text-error hover:bg-error/10 font-medium"
              >
                Try again
              </Button>
            </div>
          )}
          {plugins.length > 0 ? (
            <InstalledPluginsGrid
              key={searchQuery}
              plugins={plugins}
              pluginsRequiringSetup={pluginsRequiringSetup}
              pluginsNeedingSignIn={pluginsNeedingSignIn}
              mcpStates={states}
              processingIds={processingIds}
              searchQuery={searchQuery}
              onToggle={supportsPluginToggle ? handleToggle : undefined}
              onUninstall={handleUninstall}
            />
          ) : isLoading ? (
            <CustomizationsLoadingState label="Loading installed plugins..." />
          ) : error ? (
            <RetryErrorAlert
              error={error}
              onRetry={() => {
                refetch();
              }}
              disabled={isLoading}
            />
          ) : (
            remotePluginApps.connected.length === 0 && (
              <InstalledPluginsEmptyState
                showMarketplaceTab={showMarketplaceTab}
                searchQuery={searchQuery2}
              />
            )
          )}
          {!isEmptyLoadingOrError && (
            <CloudAppCardsGrid
              apps={remotePluginApps.connected}
              onDisconnect={(app) => {
                remotePluginApps.disconnect(app);
              }}
            />
          )}
        </CustomizationSection>
      )}
      {!showResourcesSection && !showBundlesSection && !showPluginsSection && (
        <div className="text-muted-foreground py-4" data-testid="customizations-empty-state">
          No matching plugins found.
        </div>
      )}
      {showResourcesSection && (
        <CustomizationsResourceSections
          pluginsSectionShown={showBundlesSection || showPluginsSection}
          MarkdownRenderer={MarkdownRenderer}
        />
      )}
      <PluginReviewModals flow={flow} />
    </div>
  );
}
function InfiniteScrollLoadMore({
  onLoadMore: onLoadMore,
  isLoading: isLoading,
  paused = false,
  label: label,
  testId: testId,
  progressKey: progressKey,
}) {
  var ref = React.useRef(null),
    ref2 = React.useRef(onLoadMore);
  React.useEffect(() => {
    ref2.current = onLoadMore;
  });
  var ref3 = React.useRef(progressKey);
  React.useEffect(() => {
    ref3.current = progressKey;
  });
  var [triggeredProgressKey, setTriggeredProgressKey] = React.useState(undefined),
    canAutoLoad =
      !paused &&
      !(progressKey !== undefined && !isLoading && triggeredProgressKey === progressKey) &&
      typeof IntersectionObserver === "function";
  React.useEffect(() => {
    var sentinel = ref.current;
    if (sentinel && !isLoading && canAutoLoad) {
      var intersectionObserver = new IntersectionObserver((entries) => {
        if (entries.some((item) => item.isIntersecting)) {
          intersectionObserver.disconnect();
          setTriggeredProgressKey(ref3.current);
          ref2.current();
        }
      });
      intersectionObserver.observe(sentinel);
      return () => {
        intersectionObserver.disconnect();
      };
    }
  }, [isLoading, canAutoLoad]);
  return canAutoLoad ? (
    <div className="relative" data-testid={testId}>
      <div
        ref={ref}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: 600,
        }}
      />
      <div role="status" className="px-3 py-1 text-sm text-muted-foreground min-h-7">
        {isLoading ? "Loading..." : null}
      </div>
    </div>
  ) : (
    <SeeMoreButton label={label} isLoading={isLoading} onClick={onLoadMore} />
  );
}
function formatReadablePluginTitle(displayName) {
  displayName = displayName.replace(/\s*\[staging\]$/i, "").trim();
  if (/\s/.test(displayName)) return displayName;
  displayName = displayName
    .split(/[_-]+/)
    .filter(Boolean)
    .map((item) => (UPPERCASE_TITLE_ACRONYMS.has(item.toLowerCase()) ? item.toUpperCase() : item))
    .join(" ");
  return displayName.charAt(0).toUpperCase() + displayName.slice(1);
}
function FeaturedCarouselBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 dark:hidden"
        style={{
          background:
            "radial-gradient(60% 75% at 15% 40%, rgba(91,140,255,0.30), rgba(91,140,255,0) 70%), radial-gradient(55% 65% at 90% 90%, rgba(47,75,230,0.18), rgba(47,75,230,0) 70%), #F3F5FC",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden dark:block"
        style={{
          background:
            "radial-gradient(60% 75% at 15% 40%, rgba(91,140,255,0.5), rgba(91,140,255,0) 70%), radial-gradient(55% 65% at 90% 90%, rgba(47,75,230,0.5), rgba(47,75,230,0) 70%), #111628",
        }}
      />
    </>
  );
}
function getNonReadyPluginHealth(health) {
  return health && health.health !== "ready" ? health : undefined;
}
function PluginStatusCornerBadge({ status: status, health: health }) {
  return (health = status === "installed" ? getNonReadyPluginHealth(health) : undefined) ? (
    <span
      aria-hidden="true"
      data-status={health.health}
      className={joinClassNames(
        getPluginHealthBadgeClass(health.health),
        "absolute -top-1.5 -right-1.5 z-10 ring-2 ring-background"
      )}
    >
      <PluginHealthIcon health={health.health} />
    </span>
  ) : status === "installed" ? (
    <span
      aria-hidden="true"
      data-status="installed"
      className="absolute -top-1.5 -right-1.5 z-10 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground ring-2 ring-background"
    >
      <SymbolIcon name="check" size={13} />
    </span>
  ) : (
    <span
      aria-hidden="true"
      data-status="installing"
      className="absolute -top-1.5 -right-1.5 z-10 inline-flex items-center justify-center w-5 h-5 rounded-full bg-card text-muted-foreground ring-2 ring-background"
    >
      <LoadingSpinner size={12} />
    </span>
  );
}
function PluginInstalledHealthLabel({ health: health }) {
  return (health = getNonReadyPluginHealth(health)) ? (
    <span className="inline-flex items-center gap-1.5 h-7 pr-1 text-muted-foreground">
      <span aria-hidden="true" className={getPluginHealthBadgeClass(health.health)}>
        <PluginHealthIcon health={health.health} />
      </span>
      {getPluginHealthLabel(health)}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 h-7 pr-1 text-muted-foreground">
      <SymbolIcon name="check" size={16} />
      Installed
    </span>
  );
}
function PluginInstallAddButton({
  name: name,
  processing: processing,
  shown: shown,
  onInstall: onInstall,
}) {
  var minActiveDuration = useMinActiveDuration(processing);
  return (
    <Button
      variant={minActiveDuration ? "secondary" : "primary"}
      size="sm"
      paddingClassName={minActiveDuration ? "pl-2.5 pr-3" : "pl-2 pr-3"}
      aria-disabled={minActiveDuration || undefined}
      tabIndex={shown ? undefined : -1}
      className={joinClassNames(
        "focus-visible:ring-2 focus-visible:ring-primary",
        minActiveDuration && "pointer-events-none"
      )}
      icon={
        minActiveDuration ? (
          <LoadingSpinner size={14} />
        ) : (
          <SymbolIcon name="add" size={16} className="-mr-1" />
        )
      }
      onClick={() => {
        if (!minActiveDuration) {
          onInstall();
        }
      }}
      aria-label={minActiveDuration ? `Adding ${name}` : `Add ${name}`}
    >
      {minActiveDuration ? "Adding..." : "Add"}
    </Button>
  );
}
function SpotlightProgressRing({ running: running, reducedMotion: reducedMotion, onEnd: onEnd }) {
  var ref = React.useRef(null),
    ref2 = React.useRef(running);
  React.useLayoutEffect(() => {
    var wasRunning = ref2.current;
    ref2.current = running;
    var animation = ref.current?.getAnimations?.()[0];
    if (animation) {
      if (running) {
        if (!wasRunning) {
          animation.currentTime = 0;
          animation.updatePlaybackRate(1);
        }
      } else {
        animation.updatePlaybackRate(16);
      }
    }
  }, [running]);
  var strokeStyle = {
    stroke: "var(--primary)",
  };
  return (
    <svg
      aria-hidden="true"
      className="agy-spotlight-ring-svg pointer-events-none overflow-visible"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        animation: reducedMotion ? undefined : "agy-spotlight-ring-in 240ms ease-out",
      }}
    >
      <rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        rx="18"
        ry="18"
        fill="none"
        strokeWidth="2.5"
        style={{
          ...strokeStyle,
          strokeOpacity: 0.24,
        }}
      />
      <rect
        x="0"
        y="0"
        width="100%"
        height="100%"
        rx="18"
        ry="18"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        ref={ref}
        className={joinClassNames(
          "agy-spotlight-progress-ring",
          running && "agy-spotlight-progress-running"
        )}
        style={
          running
            ? strokeStyle
            : {
                ...strokeStyle,
                strokeDashoffset: 0,
              }
        }
        onAnimationEnd={(event) => {
          if (running && event.animationName === "agy-spotlight-progress") {
            onEnd();
          }
        }}
      />
    </svg>
  );
}
function getPluginStatusAriaSuffix(member) {
  return member.isBlocked
    ? ", Blocked"
    : member.isDisabled
      ? ", Disabled"
      : member.isReadyInstalled
        ? (member = getNonReadyPluginHealth(member.health))
          ? `, ${getPluginHealthLabel(member)}`
          : ", Installed"
        : member.processing
          ? ", Installing"
          : "";
}
function FeaturedCarouselMemberTile({
  member: member,
  index: index,
  selected: selected,
  position: position,
  sway: sway,
  countdown: countdown,
  reducedMotion: reducedMotion,
  onCountdownEnd: onCountdownEnd,
  panelId: panelId,
  onSelect: onSelect,
}) {
  var scale = selected ? 1.12 : 1,
    rotation = selected ? 0 : position.r,
    hasLogoUrl = parseLogoUrl(member.item.logo);
  hasLogoUrl = !(!hasLogoUrl.remote && !hasLogoUrl.file);
  return React.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      id: `${panelId}-tab-${index}`,
      "data-testid": "featured-carousel-member-tile",
      ["data-member-name"]: member.readableTitle,
      "aria-selected": selected,
      "aria-controls": panelId,
      "aria-label": `${member.readableTitle}${getPluginStatusAriaSuffix(member)}`,
      title: member.readableTitle,
      tabIndex: selected ? 0 : -1,
      onClick: onSelect,
      style: {
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
      },
      className: joinClassNames(
        "agy-spotlight-tile no-focus-ring absolute rounded-[18px] cursor-pointer transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
        selected ? "z-10 opacity-100" : "opacity-80 hover:opacity-100"
      ),
    },
    <span
      className={joinClassNames(
        "agy-spotlight-sway-shell relative flex items-center justify-center w-full h-full rounded-[18px] bg-card",
        selected
          ? "shadow-[0_14px_32px_rgba(15,23,42,0.18)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
          : "ring-1 ring-border shadow-[0_8px_20px_rgba(15,23,42,0.10)] dark:shadow-[0_12px_26px_rgba(0,0,0,0.40)]"
      )}
      style={
        sway
          ? {
              animation: `agy-spotlight-sway ${sway.duration}s cubic-bezier(0.37, 0, 0.63, 1) ${sway.delay}s infinite alternate`,
            }
          : undefined
      }
    >
      <CustomizationLogo
        src={member.item.logo}
        name={member.name}
        className={hasLogoUrl ? "w-[64%] h-[64%] rounded-[10px]" : "w-full h-full rounded-[18px]"}
        iconClassName="w-7 h-7 text-muted-foreground/60"
      />
      {selected && (
        <SpotlightProgressRing
          running={countdown}
          reducedMotion={reducedMotion}
          onEnd={onCountdownEnd}
        />
      )}
      {member.visualStatus && (
        <PluginStatusCornerBadge status={member.visualStatus} health={member.health} />
      )}
    </span>
  );
}
function MarketplaceSpotlightSlide({
  member: member,
  shown: shown,
  reducedMotion: reducedMotion,
  isLoadingInstalled: isLoadingInstalled,
  onInstall: onInstall,
  onDetailOpen: onDetailOpen,
}) {
  var ref2 = React.useRef(false),
    ref = React.useRef(null),
    { combinedClassName: combinedClassName, inner: inner } = useButtonBaseProps({
      variant: "secondary",
      size: "sm",
      children: "Details",
    });
  React.useEffect(() => {
    if (ref2.current && !member.processing) {
      var shouldFocusDetails =
        shown &&
        document.hasFocus() &&
        (document.activeElement === null || document.activeElement === document.body);
      if (member.isReadyInstalled) {
        ref2.current = false;
        announceToScreenReader(`${member.readableTitle} installed`);
        if (shouldFocusDetails) ref.current?.querySelector("a")?.focus();
      } else if (member.isBlocked || member.isDisabled) {
        ref2.current = false;
        if (shouldFocusDetails) ref.current?.querySelector("a")?.focus();
      }
    }
  }, [
    member.isBlocked,
    member.isDisabled,
    member.isReadyInstalled,
    member.processing,
    member.readableTitle,
    shown,
  ]);
  isLoadingInstalled = isLoadingInstalled ? (
    <ActionSkeleton variant="text" />
  ) : member.isBlocked ? (
    <TagPill
      variant="destructive"
      title={member.disabledReason}
      aria-label={member.disabledReason ? `Blocked: ${member.disabledReason}` : undefined}
    >
      Blocked
    </TagPill>
  ) : member.isDisabled ? (
    <TagPill
      variant="muted"
      title="Disabled. Open Details to finish setup or enable."
      aria-label="Disabled. Open Details to finish setup or enable."
    >
      Disabled
    </TagPill>
  ) : member.isReadyInstalled ? (
    <PluginInstalledHealthLabel health={member.health} />
  ) : (
    <PluginInstallAddButton
      name={member.readableTitle}
      processing={member.processing}
      shown={shown}
      onInstall={() => {
        ref2.current = true;
        Promise.resolve(onInstall()).then(
          (result) => {
            if (result === false) {
              ref2.current = false;
            }
          },
          () => {
            ref2.current = false;
          }
        );
      }}
    />
  );
  return (
    <div
      aria-hidden={!shown}
      className="col-start-1 row-start-1 min-w-0 flex flex-col"
      style={{
        opacity: shown ? 1 : 0,
        visibility: shown ? "visible" : "hidden",
        pointerEvents: shown ? "auto" : "none",
        transition: reducedMotion
          ? undefined
          : shown
            ? "opacity 200ms ease-out 140ms, visibility 0s"
            : "opacity 140ms ease-in, visibility 0s linear 140ms",
      }}
    >
      <h3
        data-testid={shown ? "featured-carousel-headline" : undefined}
        className="text-2xl leading-tight font-semibold tracking-tight text-foreground m-0 truncate"
      >
        {member.readableTitle}
      </h3>
      <p
        data-testid={shown ? "featured-carousel-description" : undefined}
        className="mt-2.5 text-sm leading-relaxed text-muted-foreground m-0 line-clamp-3"
        title={member.description}
      >
        {member.description}
      </p>
      <div
        ref={ref}
        data-testid={shown ? "featured-carousel-actions" : undefined}
        className="mt-4 flex items-center gap-2"
      >
        <span
          data-testid={shown ? "featured-carousel-primary-action" : undefined}
          className="inline-flex items-center min-h-7"
        >
          {isLoadingInstalled}
        </span>
        <Link
          to={member.route.to}
          params={member.route.params}
          search={member.route.search}
          tabIndex={shown ? undefined : -1}
          aria-label={`Details for ${member.readableTitle}`}
          onClick={onDetailOpen}
          className={joinClassNames(
            combinedClassName,
            "no-underline focus-visible:ring-2 focus-visible:ring-primary"
          )}
        >
          {inner}
        </Link>
      </div>
    </div>
  );
}
function FeaturedCarousel({
  cardId: cardId,
  items: items,
  title = "Featured",
  installedPlugins: installedPlugins,
  processingIds: processingIds,
  isLoadingInstalled: isLoadingInstalled,
  onInstallPlugin: onInstallPlugin,
  onDetailOpen: onDetailOpen,
  healthOf: healthOf,
}) {
  var panelId = React.useId(),
    reducedMotion = usePrefersReducedMotion(),
    [selectedIndex, setSelectedIndex] = React.useState(0),
    [isPicked, setIsPicked] = React.useState(false),
    [pickCount, setPickCount] = React.useState(0),
    [isHovered, setIsHovered] = React.useState(false),
    [isFocused, setIsFocused] = React.useState(false),
    set = new Set(),
    members = [];
  items.forEach((item) => {
    if (!(members.length >= 6 || isSkillCatalogEntry(item))) {
      var id = getCatalogEntryId(item);
      if (id && !set.has(id)) {
        set.add(id);
        var position = members.length,
          installedPluginBySource = findInstalledPluginBySource(item, installedPlugins),
          installed = !!installedPluginBySource,
          isBlocked = !!installedPluginBySource?.forceDisabled,
          isDisabled = !!installedPluginBySource?.disabled && !isBlocked,
          isReadyInstalled = installed && !isBlocked && !isDisabled,
          processing = processingIds.has(id),
          displayName = item.displayName || id,
          readableTitle = formatReadablePluginTitle(displayName) || id;
        position = {
          id: id,
          marketplace: item.marketplace,
          kind: "plugin",
          surface: "card",
          placement: {
            origin: "featured",
            position: position,
            shelfId: cardId || undefined,
          },
        };
        members.push({
          key: id,
          item: item,
          id: id,
          name: displayName,
          readableTitle: readableTitle,
          description: item.description?.trim() || "No description available.",
          installed: installed,
          isBlocked: isBlocked,
          isDisabled: isDisabled,
          disabledReason: installedPluginBySource?.disabledReason || undefined,
          isReadyInstalled: isReadyInstalled,
          processing: processing,
          visualStatus: isReadyInstalled ? "installed" : processing ? "installing" : undefined,
          health:
            installedPluginBySource && healthOf ? healthOf(installedPluginBySource) : undefined,
          route: buildMarketplaceItemRoute(item, installedPluginBySource),
          target: position,
        });
      }
    }
  });
  var length = members.length,
    isAnyProcessing = members.some((item) => item.processing);
  React.useEffect(() => {
    if (isPicked && !isAnyProcessing && !isHovered && !isFocused) {
      var timeoutId = window.setTimeout(() => {
        setIsPicked(false);
      }, 8e3);
      return () => {
        window.clearTimeout(timeoutId);
      };
    }
  }, [isPicked, pickCount, isAnyProcessing, isHovered, isFocused]);
  if (length === 0) return null;
  var countdown = !isPicked && length > 1 && !reducedMotion,
    activeIndex = Math.min(selectedIndex, length - 1),
    tilePositions = FEATURED_TILE_POSITIONS[length] ?? FEATURED_TILE_POSITIONS[6];
  items = members[activeIndex]?.item;
  var markPicked = () => {
    setIsPicked(true);
    setPickCount((prev) => prev + 1);
  };
  return (
    <section
      aria-label={title}
      data-testid="featured-carousel"
      data-picked={isPicked ? "true" : "false"}
      onMouseEnter={() => {
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      onFocus={() => {
        setIsFocused(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      className="agy-spotlight-host"
    >
      <style>
        {
          "@keyframes agy-spotlight-sway { from { transform: translateY(-3px) rotate(-2deg); } to { transform: translateY(3px) rotate(2deg); } } @keyframes agy-spotlight-progress { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } } @keyframes agy-spotlight-ring-in { from { opacity: 0; } to { opacity: 1; } } .agy-spotlight-host { container: agy-spotlight / inline-size; width: 100%; } .agy-spotlight-progress-ring { stroke-dashoffset: 100; animation: agy-spotlight-progress 4000ms linear forwards; } .agy-spotlight-host:hover .agy-spotlight-progress-running, .agy-spotlight-host:focus-within .agy-spotlight-progress-running { animation-play-state: paused; } .agy-spotlight-card { display: flex; flex-direction: column; height: auto; border-radius: 24px; } .agy-spotlight-stage { position: relative; display: block; width: 100%; height: 176px; flex: none; overflow: hidden; isolation: isolate; } .agy-spotlight-panel { display: flex; flex-direction: column; justify-content: center; width: 100%; padding: 18px 24px 20px; flex-shrink: 0; min-width: 0; } .agy-spotlight-tile { width: clamp(46px, 11.5cqw, 58px); height: clamp(46px, 11.5cqw, 58px); } .agy-spotlight-tile:focus-visible .agy-spotlight-progress-ring { animation: none; stroke-dashoffset: 0; } @container agy-spotlight (min-width: 580px) { .agy-spotlight-card { flex-direction: row; height: 248px; } .agy-spotlight-stage { width: auto; height: 100%; flex: 1 1 0%; } .agy-spotlight-panel { width: clamp(268px, 42.1cqw, 350px); padding: 0 clamp(20px, 3.85cqw, 32px); } .agy-spotlight-tile { width: clamp(50px, 7.7cqw, 64px); height: clamp(50px, 7.7cqw, 64px); } } @media (prefers-reduced-motion: reduce) { .agy-spotlight-sway-shell, .agy-spotlight-ring-svg, .agy-spotlight-progress-ring { animation: none !important; } .agy-spotlight-progress-ring { stroke-dashoffset: 0 !important; } } .no-animations .agy-spotlight-sway-shell, .no-animations .agy-spotlight-ring-svg, .no-animations .agy-spotlight-progress-ring { animation: none !important; } .no-animations .agy-spotlight-progress-ring { stroke-dashoffset: 0 !important; }"
        }
      </style>
      <div className="agy-spotlight-card relative border border-border bg-card overflow-hidden">
        <div
          role="tablist"
          aria-label={`Plugins in ${title}`}
          data-testid="featured-carousel-stage"
          onKeyDown={(event) => {
            var nextIndex = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
              nextIndex = (activeIndex + 1) % length;
            } else {
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                nextIndex = (activeIndex - 1 + length) % length;
              } else {
                if (event.key === "Home") {
                  nextIndex = 0;
                } else {
                  if (event.key === "End") {
                    nextIndex = length - 1;
                  }
                }
              }
            }
            if (nextIndex !== null) {
              event.preventDefault();
              var targetIndex = nextIndex;
              markPicked();
              setSelectedIndex(((targetIndex % length) + length) % length);
              if (
                (event = event.currentTarget.querySelectorAll('[role="tab"]')[nextIndex]) &&
                document.hasFocus()
              ) {
                event.focus();
              }
            }
          }}
          className="agy-spotlight-stage"
        >
          <FeaturedCarouselBackdrop />
          {members.map((member, index) => (
            <FeaturedCarouselMemberTile
              key={member.key}
              member={member}
              index={index}
              selected={index === activeIndex}
              position={tilePositions[index]}
              sway={
                reducedMotion
                  ? undefined
                  : FEATURED_TILE_SWAY_CONFIGS[index % FEATURED_TILE_SWAY_CONFIGS.length]
              }
              countdown={countdown}
              reducedMotion={reducedMotion}
              onCountdownEnd={() => {
                setSelectedIndex((prevIndex) => (Math.min(prevIndex, length - 1) + 1) % length);
              }}
              panelId={panelId}
              onSelect={() => {
                markPicked();
                setSelectedIndex(((index % length) + length) % length);
              }}
            />
          ))}
        </div>
        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={`${panelId}-tab-${activeIndex}`}
          className="agy-spotlight-panel"
        >
          <div className="h-5 flex items-center gap-1.5 min-w-0 mb-1.5">
            <span
              data-testid="featured-carousel-eyebrow"
              className="text-sm font-medium text-muted-foreground truncate"
            >
              {title}
            </span>
            <UserCountBadge
              count={items?.userCount}
              leadingSeparator
              className="text-sm"
              testId="featured-carousel-user-count"
            />
          </div>
          <div className="grid grid-cols-1 items-start min-w-0">
            {members.map((member, index) => (
              <MarketplaceSpotlightSlide
                key={member.key}
                member={member}
                shown={index === activeIndex}
                reducedMotion={reducedMotion}
                isLoadingInstalled={isLoadingInstalled}
                onInstall={() => {
                  markPicked();
                  return onInstallPlugin(member.item, member.target);
                }}
                onDetailOpen={() => {
                  onDetailOpen(member.target, member.installed);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function useCheckPluginAuthRequired() {
  var checkAuthRequired = useFeatureManager(),
    isPluginAuthEnabled = checkAuthRequired.get("pluginAuth") ?? false,
    isMcpPluginAuthEnabled =
      isPluginAuthEnabled && (checkAuthRequired.get("mcpPluginAuth")?.enabled ?? false),
    listPluginAuthProviders = React.useContext(AgentServiceContext)?.listPluginAuthProviders,
    recordError = useRecordError(),
    dispatch = useDispatch();
  checkAuthRequired = React.useCallback(
    async (plugin) => {
      if (isMcpPluginAuthEnabled && plugin.mcpServers.some(isOAuthMcpServerSpec)) return true;
      if (!listPluginAuthProviders) return false;
      let { data = [], isError: isError } = await dispatch(
        pluginConnectionsApi.endpoints.listPluginAuthProviders.initiate(
          {
            listPluginAuthProviders: listPluginAuthProviders,
            plugin: getPluginId(plugin),
            recordError: recordError,
          },
          {
            subscribe: false,
            forceRefetch: true,
          }
        )
      );
      return !isError && data.some(needsPluginProviderAuth);
    },
    [isMcpPluginAuthEnabled, listPluginAuthProviders, recordError, dispatch]
  );
  return isPluginAuthEnabled ? checkAuthRequired : undefined;
}
export function CustomizationsMarketplace({ MarkdownRenderer: MarkdownRenderer }) {
  var { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
    searchQuery = useCustomizationSearchQuery(),
    normalizedSearchQuery = searchQuery.trim().toLowerCase(),
    {
      isLoading: isLoading,
      isSearching: isSearching,
      error: error,
      catalogEntries: catalogEntries,
      shelves: shelves,
      featuredCards: featuredCards,
      nextPageToken: nextPageToken,
      isLoadingMore: isLoadingMore,
      loadMore: loadMore,
      loadMoreShelf: loadMoreShelf,
      refetch: refetch,
      category: category,
      selectCategory: selectCategory,
      rankedMarketplace = false,
    } = useMarketplaceCatalog(),
    y = !!normalizedSearchQuery || !!category,
    rankingLabel =
      rankedMarketplace && y
        ? normalizedSearchQuery
          ? "Most popular matches first"
          : "Most popular first"
        : null,
    {
      isLoading: isLoading2,
      mutationError: mutationError,
      clearMutationError: clearMutationError,
      installedPlugins: installedPlugins,
      processingIds: processingIds,
      installPlugin: installPlugin,
      uninstallPlugin: uninstallPlugin,
      uninstallSkill: uninstallSkill,
      togglePlugin: togglePlugin,
    } = usePluginsStore(),
    flow = usePluginInstallFlow({
      togglePlugin: togglePlugin,
      installPlugin: installPlugin,
    }),
    requestInstallPlugin = flow.requestInstallPlugin,
    requestTogglePlugin = flow.requestTogglePlugin,
    checkPluginAuthRequired = useCheckPluginAuthRequired(),
    [pendingAuthEntry, setPendingAuthEntry] = React.useState(),
    pendingAuthPlugin =
      pendingAuthEntry && findInstalledPluginBySource(pendingAuthEntry, installedPlugins),
    [authModalState, setAuthModalState] = React.useState(),
    installWithAuthCheck = async (catalogEntry, onInstallStart) => {
      let catalogEntryId = getCatalogEntryId(catalogEntry);
      if (
        !catalogEntryId ||
        !(await requestInstallPlugin(catalogEntryId, {
          awaitReview: true,
          catalogEntry: catalogEntry,
          onInstallStart: onInstallStart,
        }))
      )
        return false;
      if (checkPluginAuthRequired && !isSkillCatalogEntry(catalogEntry)) {
        setPendingAuthEntry(catalogEntry);
      }
      return true;
    };
  React.useEffect(() => {
    if (pendingAuthEntry && pendingAuthPlugin && checkPluginAuthRequired) {
      var cancelled = false;
      checkPluginAuthRequired(pendingAuthPlugin).then((result) => {
        if (!cancelled) {
          setPendingAuthEntry(undefined);
          if (result) {
            setAuthModalState({
              catalogId: getCatalogEntryId(pendingAuthEntry),
              pageRoute: buildMarketplaceItemRoute(pendingAuthEntry, pendingAuthPlugin),
              isOpen: true,
            });
          }
        }
      });
      return () => {
        cancelled = true;
      };
    }
  }, [pendingAuthEntry, pendingAuthPlugin, checkPluginAuthRequired]);
  var { isLoading: isLoading3, installedSkills: installedSkills } = useInstalledSkills(),
    V = useFeatureManager(),
    U = V.get("customizations"),
    showCardStatus = V.get("marketplaceCardStatus") ?? false,
    supportsPluginToggle = U?.supportsPluginToggle ?? true,
    states = useMcpServerStates().states;
  V = installedPlugins.map(getPluginId).join("\n");
  var pluginsNeedingSignIn = usePluginsNeedingSignIn(true, `${V}\n${!!authModalState?.isOpen}`),
    [animatingPluginIds, setAnimatingPluginIds] = React.useState(new Set()),
    clearAnimatingPluginId = (pluginId) => {
      setAnimatingPluginIds((prev) => {
        if (!prev.has(pluginId)) return prev;
        prev = new Set(prev);
        prev.delete(pluginId);
        return prev;
      });
    },
    { unmatched: unmatched, disconnect: disconnect } = useRemotePluginApps(),
    visibleUnmatchedApps = category
      ? category !== "more" || nextPageToken
        ? []
        : unmatched
      : unmatched;
  V = visibleUnmatchedApps.length > 0;
  var renderUnmatchedApp = (cloudApp) =>
      renderCloudAppCard(cloudApp, searchQuery, (appId) => {
        disconnect(appId);
      }),
    disabled =
      isSearching || (isLoading && catalogEntries.length === 0 && featuredCards.length === 0),
    text = trimToUndefined(useThirdPartyDisclaimerConfig()?.marketplace),
    [visibleCounts, setVisibleCounts] = React.useState(new Map()),
    {
      logInstall: logInstall,
      logUninstall: logUninstall,
      logDetailOpen: logDetailOpen,
      logShowMore: logShowMore,
    } = useCustomizationsAnalytics(),
    renderCatalogCard = (item, position, origin, shelfId) => {
      var id = getCatalogEntryId(item);
      if (!id) return null;
      var isSkill = isSkillCatalogEntry(item),
        analyticsItem = {
          id: id,
          marketplace: item.marketplace,
          kind: isSkill ? "skill" : "plugin",
          surface: "card",
          placement: {
            origin: origin,
            position: position,
            shelfId: shelfId,
          },
        };
      position = isSkill ? isLoading3 : isLoading2;
      var installedSkill = isSkill ? findInstalledSkill(item, installedSkills) : undefined,
        installedPlugin = isSkill ? undefined : findInstalledPluginBySource(item, installedPlugins),
        isInstalled = isSkill ? !!installedSkill : !!installedPlugin;
      origin = isSkill ? getSkillDiscoverySources(item, installedSkills) : [];
      shelfId = !isInstalled && hasDiscoverySources(origin);
      var disabled = processingIds.has(id),
        name = item.displayName || id,
        {
          to: to,
          params: params,
          search: search,
        } = buildMarketplaceItemRoute(item, installedPlugin),
        status = installedPlugin
          ? getPluginHealth(
              installedPlugin,
              states,
              pluginsNeedingSignIn.has(getPluginId(installedPlugin))
            )
          : isInstalled || shelfId
            ? {
                health: "ready",
                failedServerCount: 0,
              }
            : undefined,
        hasMcpError = !showCardStatus && status?.health === "error";
      return (
        <CustomizationCard
          key={id}
          name={name}
          description={item.description}
          logo={item.logo}
          userCount={isSkill ? undefined : item.userCount}
          isNew={isNewCatalogEntry(item)}
          to={to}
          params={params}
          search={search}
          searchQuery={searchQuery}
          onClick={() => {
            logDetailOpen(analyticsItem, isInstalled);
          }}
          badge={
            isSkill ||
            installedPlugin?.disabled ||
            installedPlugin?.forceDisabled ||
            hasMcpError ? (
              <>
                {isSkill && <TagPill variant="muted">Skill</TagPill>}
                {installedPlugin?.forceDisabled ? (
                  <TagPill
                    variant="destructive"
                    title={installedPlugin.disabledReason || undefined}
                  >
                    Blocked
                  </TagPill>
                ) : (
                  installedPlugin?.disabled && <TagPill variant="muted">Disabled</TagPill>
                )}
                {hasMcpError && status && (
                  <TagPill variant="destructive" title={getPluginHealthLabel(status)}>
                    MCP error
                  </TagPill>
                )}
              </>
            ) : undefined
          }
          action={
            position ? (
              <ActionSkeleton />
            ) : (shelfId || isInstalled) && showCardStatus ? (
              status && (
                <PluginStatusIndicator
                  status={status}
                  name={name}
                  animateIn={animatingPluginIds.has(id)}
                  onAnimateIn={() => {
                    clearAnimatingPluginId(id);
                  }}
                />
              )
            ) : shelfId || isInstalled ? (
              <CustomizationActionsMenu
                name={name}
                sources={
                  origin.length > 0
                    ? origin
                    : isBuiltinPluginPath(installedPlugin?.path)
                      ? [
                          {
                            category: cortexPb.DiscoveryCategory.BUILTIN,
                            source: installedPlugin?.path ?? "",
                          },
                        ]
                      : undefined
                }
                pluginDisabled={installedPlugin ? installedPlugin.disabled : undefined}
                onToggle={
                  supportsPluginToggle && installedPlugin
                    ? (cc) => {
                        requestTogglePlugin(installedPlugin, cc);
                      }
                    : undefined
                }
                canUninstall={
                  !shelfId &&
                  (installedPlugin ? !isBuiltinPluginPath(installedPlugin.path) : !!installedSkill)
                }
                onUninstall={() => {
                  logUninstall(analyticsItem);
                  if (isSkill) {
                    if (installedSkill) {
                      uninstallSkill(getInstalledSkillDir(installedSkill));
                    }
                  } else {
                    if (installedPlugin) {
                      uninstallPlugin(getPluginId(installedPlugin));
                    }
                  }
                }}
                disabled={disabled}
                busyLabel={disabled ? "Removing..." : undefined}
              />
            ) : (
              <InstallActionButton
                processing={disabled}
                name={name}
                onInstall={() => {
                  installWithAuthCheck(item, () => {
                    logInstall(analyticsItem);
                    setAnimatingPluginIds((prev) => new Set(prev).add(id));
                  }).then((result) => {
                    if (!result) {
                      clearAnimatingPluginId(id);
                    }
                  });
                }}
              />
            )
          }
        />
      );
    },
    Da = featuredCards.filter((item) =>
      item.items.some((item) => !!getCatalogEntryId(item) && !isSkillCatalogEntry(item))
    ),
    featuredContent =
      !y && Da.length > 0 ? (
        <>
          {Da.map((item, index) => (
            <FeaturedCarousel
              key={item.id || index}
              cardId={item.id || undefined}
              title={item.eyebrow || "Featured"}
              items={item.items}
              installedPlugins={installedPlugins}
              processingIds={processingIds}
              isLoadingInstalled={isLoading2}
              onInstallPlugin={(entry, analyticsItem) =>
                installWithAuthCheck(entry, () => {
                  logInstall(analyticsItem);
                })
              }
              onDetailOpen={(analyticsItem, isInstalled) => {
                logDetailOpen(analyticsItem, isInstalled);
              }}
              healthOf={
                showCardStatus
                  ? (plugin) =>
                      getPluginHealth(plugin, states, pluginsNeedingSignIn.has(getPluginId(plugin)))
                  : undefined
              }
            />
          ))}
        </>
      ) : null;
  Da = !!featuredContent;
  featuredContent = (U = (U?.showBundles ?? false) && !y ? <MarketplaceBundlesBanner /> : null) ? (
    <div className="flex flex-col gap-3">
      {featuredContent && <div className="flex flex-col gap-10">{featuredContent}</div>}
      {U}
    </div>
  ) : (
    featuredContent
  );
  y = !y && shelves.length > 0;
  var displayedShelves =
      V && !shelves.some((item) => item.id === "more") ? [...shelves, MORE_PLUGINS_SHELF] : shelves,
    listOrigin = normalizedSearchQuery ? "search" : "list",
    pluginEntries = catalogEntries.filter((item) => !isSkillCatalogEntry(item)),
    skillEntries = catalogEntries.filter((item) => isSkillCatalogEntry(item)),
    isInternalSearch = isGoogleInternal && !!normalizedSearchQuery,
    shouldCollapsePlugins = isInternalSearch && skillEntries.length > 0 && pluginEntries.length > 6,
    pluginSearchCountKey = `search-plugins:${normalizedSearchQuery}`,
    visiblePluginCount = shouldCollapsePlugins
      ? (visibleCounts.get(pluginSearchCountKey) ?? 6)
      : pluginEntries.length,
    db = pluginEntries.length > visiblePluginCount,
    wrapWithRankingLabel = (content) =>
      rankingLabel ? (
        <div className="flex flex-col gap-3">
          <p data-testid="marketplace-ranking-label" className="px-3 text-sm text-muted-foreground">
            {rankingLabel}
          </p>
          {content}
        </div>
      ) : (
        content
      ),
    handleLoadMore = () => {
      logShowMore(listOrigin);
      if (isInternalSearch && !shouldCollapsePlugins && pluginEntries.length > 6) {
        setVisibleCounts((prev) => new Map(prev).set(pluginSearchCountKey, pluginEntries.length));
      }
      loadMore();
    };
  return (
    <div className="flex flex-col gap-6" data-testid="customizations-marketplace">
      {mutationError && (
        <div
          role="alert"
          data-testid="customizations-marketplace-error"
          className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-error/10 border border-error/20 text-error rounded-xl"
        >
          <div className="flex items-center gap-2">
            <SymbolIcon name="error" size={16} className="shrink-0 text-error" />
            <span>{mutationError}</span>
          </div>
          <Button
            variant="ghost"
            size="xs"
            aria-label="Dismiss error"
            onClick={clearMutationError}
            icon={<SymbolIcon name="close" size={14} />}
            className="shrink-0 text-error hover:text-error hover:bg-error/10"
          />
        </div>
      )}
      {error && (catalogEntries.length > 0 || Da || V) && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-error/10 border border-error/20 text-error rounded-xl"
        >
          <div className="flex items-center gap-2">
            <SymbolIcon name="error" size={16} className="shrink-0 text-error" />
            <span>{error}</span>
          </div>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              refetch();
            }}
            disabled={disabled}
            icon={<SymbolIcon name="refresh" size={14} />}
            className="shrink-0 text-error hover:text-error hover:bg-error/10 font-medium"
          >
            Try again
          </Button>
        </div>
      )}
      {disabled ? (
        <MarketplaceSkeleton />
      ) : y ? (
        <div className="flex flex-col gap-10">
          {featuredContent}
          {displayedShelves.map((item) => {
            var shelfUnmatchedApps =
                item.id !== "more" || item.nextPageToken ? [] : visibleUnmatchedApps,
              visibleCount = visibleCounts.get(item.id) ?? 6,
              remainingCount = Math.max(
                item.items.length + shelfUnmatchedApps.length - visibleCount,
                0
              ),
              hasMore = remainingCount > 0 || !!item.nextPageToken;
            return (
              <section key={item.id} aria-label={item.displayName} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1 px-3">
                  <h2 className="text-lg font-medium text-foreground">{item.displayName}</h2>
                  {item.description && (
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  )}
                </div>
                <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                  {item.items
                    .slice(0, visibleCount)
                    .map((item2, index) => renderCatalogCard(item2, index, "shelf", item.id))}
                  {shelfUnmatchedApps
                    .slice(0, Math.max(visibleCount - item.items.length, 0))
                    .map(renderUnmatchedApp)}
                </div>
                {(hasMore || visibleCount > 6) && (
                  <SeeMoreButton
                    label={
                      hasMore
                        ? `See more in ${item.displayName}`
                        : `See less in ${item.displayName}`
                    }
                    isLoading={item.isLoadingMore}
                    count={!item.nextPageToken && remainingCount <= 24 ? remainingCount : undefined}
                    collapse={!hasMore}
                    onClick={() => {
                      if (hasMore) {
                        logShowMore("shelf", item.id);
                        if (rankedMarketplace && selectCategory)
                          selectCategory({
                            id: item.id,
                            label: item.displayName,
                          });
                        else {
                          var nextVisibleCount = visibleCount + 24;
                          setVisibleCounts((prev) => new Map(prev).set(item.id, nextVisibleCount));
                          if (nextVisibleCount >= item.items.length && item.nextPageToken) {
                            loadMoreShelf(item.id);
                          }
                        }
                      } else setVisibleCounts((prev) => new Map(prev).set(item.id, 6));
                    }}
                  />
                )}
              </section>
            );
          })}
        </div>
      ) : catalogEntries.length !== 0 || Da || V ? (
        Da ? (
          <div className="flex flex-col gap-10">
            {featuredContent}
            {isLoading && catalogEntries.length === 0 ? (
              <MarketplaceSkeleton />
            ) : (
              (catalogEntries.length > 0 || V) && (
                <section aria-label="More Plugins" className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1 px-3">
                    <h2 className="text-lg font-medium text-foreground">More Plugins</h2>
                    <p className="text-sm text-muted-foreground">
                      Explore other marketplace customizations
                    </p>
                  </div>
                  <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                    {catalogEntries.map((item, index) =>
                      renderCatalogCard(item, index, listOrigin)
                    )}
                    {visibleUnmatchedApps.map(renderUnmatchedApp)}
                  </div>
                  {nextPageToken && (
                    <SeeMoreButton
                      label="See more results"
                      isLoading={isLoadingMore}
                      onClick={() => {
                        logShowMore(listOrigin);
                        loadMore();
                      }}
                    />
                  )}
                </section>
              )
            )}
          </div>
        ) : (
          <>
            {U}
            {(catalogEntries.length > 0 || V) &&
              wrapWithRankingLabel(
                isInternalSearch ? (
                  <div className="flex flex-col gap-10">
                    {(pluginEntries.length > 0 || V) && (
                      <section aria-label="Plugins" className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1 px-3">
                          <h2 className="text-lg font-medium text-foreground">Plugins</h2>
                        </div>
                        <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                          {pluginEntries
                            .slice(0, visiblePluginCount)
                            .map((item, index) => renderCatalogCard(item, index, listOrigin))}
                          {visibleUnmatchedApps.map(renderUnmatchedApp)}
                        </div>
                        {shouldCollapsePlugins && (
                          <SeeMoreButton
                            label={db ? "See more in Plugins" : "See less in Plugins"}
                            count={Math.max(pluginEntries.length - visiblePluginCount, 0)}
                            collapse={!db}
                            onClick={() => {
                              if (db) {
                                logShowMore(listOrigin);
                                setVisibleCounts((prev) =>
                                  new Map(prev).set(pluginSearchCountKey, visiblePluginCount + 6)
                                );
                              } else {
                                setVisibleCounts((prev) =>
                                  new Map(prev).set(pluginSearchCountKey, 6)
                                );
                              }
                            }}
                          />
                        )}
                      </section>
                    )}
                    {skillEntries.length > 0 && (
                      <section aria-label="Skills" className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1 px-3">
                          <h2 className="text-lg font-medium text-foreground">Skills</h2>
                        </div>
                        <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                          {skillEntries.map((item, index) =>
                            renderCatalogCard(item, pluginEntries.length + index, listOrigin)
                          )}
                        </div>
                      </section>
                    )}
                  </div>
                ) : (
                  <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                    {catalogEntries.map((item, index) =>
                      renderCatalogCard(item, index, listOrigin)
                    )}
                    {visibleUnmatchedApps.map(renderUnmatchedApp)}
                  </div>
                )
              )}
            {nextPageToken &&
              (rankedMarketplace ? (
                <InfiniteScrollLoadMore
                  label="See more results"
                  isLoading={isLoadingMore}
                  paused={!!error || db}
                  testId="marketplace-auto-load"
                  progressKey={`${catalogEntries.length}:${nextPageToken}`}
                  onLoadMore={handleLoadMore}
                />
              ) : (
                <SeeMoreButton
                  label="See more results"
                  isLoading={isLoadingMore}
                  onClick={handleLoadMore}
                />
              ))}
          </>
        )
      ) : error ? (
        <div
          role="alert"
          className="flex flex-col items-center gap-3 py-8 px-4 text-center border border-border rounded-xl"
        >
          <p className="text-muted-foreground">{error}</p>
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              refetch();
            }}
            disabled={disabled}
            icon={<SymbolIcon name="refresh" size={16} />}
          >
            Try again
          </Button>
        </div>
      ) : (
        <div className="text-muted-foreground py-4" data-testid="customizations-empty-state">
          {normalizedSearchQuery
            ? "No plugins match your search."
            : "No plugins available in the marketplace."}
        </div>
      )}
      {!isGoogleInternal && !disabled && text && (
        <footer
          aria-label="Marketplace notice"
          data-testid="marketplace-footer"
          className="mt-4 border-t border-border/60 pt-5 px-3"
        >
          <ThirdPartyToolsDisclaimer text={text} />
        </footer>
      )}
      <PluginReviewModals flow={flow} />
      {authModalState && (
        <PluginDetailModal
          key={authModalState.catalogId}
          catalogId={authModalState.catalogId}
          isOpen={authModalState.isOpen}
          pageRoute={authModalState.pageRoute}
          openOnSignIn
          onClose={() => {
            setAuthModalState({
              ...authModalState,
              isOpen: false,
            });
          }}
          MarkdownRenderer={MarkdownRenderer}
        />
      )}
    </div>
  );
}
function MarketplaceSkeleton() {
  return (
    <>
      <span role="status" className="sr-only">
        Loading available plugins...
      </span>
      <div className="flex flex-col gap-10" data-testid="marketplace-skeleton" aria-hidden="true">
        {Array.from(
          {
            length: 2,
          },
          (_section, sectionIndex) => (
            <div key={sectionIndex} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1 px-3">
                <div className="h-6 w-40 rounded-md bg-muted animate-pulse" />
                <div className="h-3 w-64 rounded-md bg-muted animate-pulse" />
              </div>
              <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                {Array.from(
                  {
                    length: 6,
                  },
                  (_card, cardIndex) => (
                    <div key={cardIndex} className="flex items-center gap-3 p-3 h-[72px]">
                      <div className="w-12 h-12 rounded-xl bg-muted animate-pulse flex-shrink-0" />
                      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                        <div className="h-4 w-1/2 rounded bg-muted animate-pulse" />
                        <div className="h-3 w-3/4 rounded bg-muted animate-pulse" />
                      </div>
                      <ActionSkeleton className="flex-shrink-0" />
                    </div>
                  )
                )}
              </div>
            </div>
          )
        )}
      </div>
    </>
  );
}
export function PluginDetail({ target: target, MarkdownRenderer: MarkdownRenderer }) {
  var navigate = useNavigate(),
    catalogId = target.kind === "local" ? target.catalogId : undefined,
    handleUninstalled = React.useCallback(() => {
      navigate({
        to: catalogId ? "/customizations" : "/customizations/installed",
        replace: true,
      });
    }, [navigate, catalogId]);
  return (
    <div
      className="flex-1 flex flex-col overflow-hidden h-full min-h-0 bg-background"
      data-testid="plugin-detail"
    >
      <div className="flex-1 overflow-y-auto min-h-0 [scrollbar-gutter:stable]">
        <div className="w-full max-w-4xl mx-auto px-8 py-6">
          {(function () {
            switch (target.kind) {
              case "remote":
                return <RemotePluginDetail pluginId={target.appId} />;
              case "local":
                return (
                  <PluginDetailView
                    installDir={target.installDir}
                    catalogId={target.catalogId}
                    initialTab={target.pluginTab}
                    onUninstalled={handleUninstalled}
                    onDisconnected={handleUninstalled}
                    MarkdownRenderer={MarkdownRenderer}
                  />
                );
              default:
                return target;
            }
          })()}
        </div>
      </div>
    </div>
  );
}
function PluginsTabs({ tab: tab, onSelect: onSelect }) {
  return (
    <nav
      aria-label="Customizations views"
      className="agy-pill inline-flex items-center h-8 rounded-lg border border-border bg-secondary/20 p-0.5 gap-0.5 select-none"
      data-testid="plugins-tabs"
    >
      {PLUGINS_TAB_ITEMS.map(({ tab: tab2, to: to, label: label }) => {
        var isActive = tab2 === tab;
        return (
          <Link
            key={tab2}
            to={to}
            activeOptions={{
              exact: true,
            }}
            aria-current={isActive ? "page" : undefined}
            onClick={() => {
              if (!isActive) {
                onSelect(tab2);
              }
            }}
            className={joinClassNames(
              "agy-pill inline-flex items-center justify-center h-full px-2 rounded-md shrink-0 whitespace-nowrap no-underline transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-primary",
              isActive
                ? "bg-secondary text-foreground"
                : "text-secondary-foreground hover:text-foreground"
            )}
            data-testid={`plugins-tab-${tab2}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
function MarketplaceCategoryFilterMenu({ category: category, onCategoryChange: onCategoryChange }) {
  var { categories: categories } = useMarketplaceCatalog(),
    { logCategoryFilter: logCategoryFilter } = useCustomizationsAnalytics();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="muted"
          size="custom"
          aria-label="Filter plugins"
          data-testid="marketplace-filter-button"
          disabled={categories.length === 0}
          className={joinClassNames(
            "h-8 w-8 shrink-0 flex items-center justify-center rounded-lg",
            category !== null && "text-primary bg-primary/10"
          )}
        >
          <SymbolIcon name="filter_list" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="end"
        className="!w-56"
        data-testid="marketplace-filter-menu"
      >
        <DropdownMenuGroup>
          <OverlayMenuGroupLabel>Category</OverlayMenuGroupLabel>
          {categories.map((item) => (
            <OverlayMenuCheckboxItem
              key={item.id}
              checked={category?.id === item.id}
              closeOnClick
              data-testid={`marketplace-category-option-${item.id}`}
              onCheckedChange={(checked) => {
                logCategoryFilter(item.id, checked);
                onCategoryChange(checked ? item : null);
              }}
            >
              {item.label}
            </OverlayMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function ConnectedAppsDirectory({ tab: tab, MarkdownRenderer: MarkdownRenderer }) {
  var {
      plugins: plugins,
      error: error,
      dismissError: dismissError,
      refetch: refetch,
    } = useRemotePlugins(),
    dispatch = useDispatch(),
    k = useFeatureManager().get("customizations");
  k = !!k?.showSkillsAndRules || !!k?.showCustomAgents || !!k?.showMcpServers;
  var message = useCustomizationSearchQuery().trim(),
    searchQuery = message.trim().toLowerCase(),
    filteredPlugins = React.useMemo(
      () =>
        (plugins ?? []).filter(
          (item) =>
            (tab === "browse" || item.isAuthenticated || !item.authRequired) &&
            matchesSearchQuery(searchQuery, item.displayName, item.name, item.description)
        ),
      [plugins, tab, searchQuery]
    );
  message = message
    ? `No apps found for "${message}".`
    : tab === "browse"
      ? "No apps available."
      : "No apps connected yet. Connect one from Marketplace.";
  return (
    <div className="flex flex-col gap-6">
      <ConnectedAppsAccountBanner />
      <CustomizationSection
        title={tab === "browse" ? "Apps" : "Connected"}
        count={plugins ? filteredPlugins.length : undefined}
        isFirst
      >
        {plugins ? (
          <>
            {error && (
              <DismissibleErrorBanner title="Error:" message={error} onDismiss={dismissError} />
            )}
            {filteredPlugins.length === 0 ? (
              <CustomizationsEmptyState message={message} />
            ) : (
              <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                {filteredPlugins.map((item) => {
                  var displayName = item.displayName || item.name,
                    connectLabel = item.accounts.length > 0 ? "Reconnect" : "Connect";
                  return (
                    <CustomizationCard
                      key={item.name}
                      name={displayName}
                      description={item.description}
                      logo={item.logo}
                      params={{
                        pluginId: item.name,
                      }}
                      search={search2}
                      searchQuery={searchQuery}
                      badge={
                        tab === "browse" ? (
                          item.isAuthenticated ? (
                            <TagPill variant="muted">Connected</TagPill>
                          ) : item.authRequired ? undefined : (
                            <TagPill variant="muted">Ready</TagPill>
                          )
                        ) : undefined
                      }
                      action={
                        item.authRequired && !item.isAuthenticated && item.authorizeUri ? (
                          <Button
                            variant="secondary"
                            size="xs"
                            aria-label={`${connectLabel} ${displayName}`}
                            onClick={() => {
                              dispatch(actionCreator3());
                              openUrlInNewTab(item.authorizeUri);
                            }}
                          >
                            {connectLabel}
                          </Button>
                        ) : null
                      }
                    />
                  );
                })}
              </div>
            )}
          </>
        ) : error ? (
          <RetryErrorAlert
            error={error}
            onRetry={() => {
              refetch();
            }}
          />
        ) : (
          <CustomizationsLoadingState label="Loading apps..." />
        )}
      </CustomizationSection>
      {tab === "installed" && k && (
        <CustomizationsResourceSections MarkdownRenderer={MarkdownRenderer} />
      )}
    </div>
  );
}
function ConnectedAppsAccountBanner() {
  return (
    <div className="flex gap-3 items-start px-4 py-3 rounded-xl border border-border">
      <SymbolIcon name="cloud" size={20} className="shrink-0 mt-0.5 text-muted-foreground" />
      <div className="flex flex-col gap-1">
        <p className="font-medium text-foreground m-0">Apps connected to your account</p>
        <p className="text-sm text-muted-foreground m-0">
          Sign in to an app once and your agent can use it on any device. Open an app to see the
          account it uses or to disconnect it.
        </p>
      </div>
    </div>
  );
}
function MarketplaceCatalogProvider({
  searchQuery: searchQuery,
  category = "",
  onSelectCategory: onSelectCategory,
  rankedMarketplace = false,
  children: children,
}) {
  var marketplaceCatalogState = useMarketplaceCatalogState(searchQuery, category);
  searchQuery = React.useMemo(
    () =>
      rankedMarketplace
        ? {
            ...marketplaceCatalogState,
            rankedMarketplace: rankedMarketplace,
            selectCategory: onSelectCategory,
          }
        : marketplaceCatalogState,
    [marketplaceCatalogState, rankedMarketplace, onSelectCategory]
  );
  return (
    <MarketplaceCatalogContext.Provider value={searchQuery}>
      {children}
    </MarketplaceCatalogContext.Provider>
  );
}
export function CustomizationsPage({ MarkdownRenderer: MarkdownRenderer } = {}) {
  var { q: queryParam } = useSearch({
      strict: false,
    }),
    category = useRouterState({
      select: (routerState) => routerState.location.pathname,
    }),
    rankedMarketplace = useFeatureManager().get("customizations"),
    showMarketplaceTab = rankedMarketplace?.showMarketplaceTab ?? true,
    tab =
      !showMarketplaceTab || category.startsWith("/customizations/installed")
        ? "installed"
        : "browse";
  category = rankedMarketplace?.pluginSources ?? "local";
  var customizationsStore = useCustomizationsStore(),
    isRemotePlugins = category === "remote",
    [searchQuery, handleSearchQueryChange] = React.useState(
      () => queryParam ?? customizationsStore.searchQuery
    ),
    [prevQueryParam, setPrevQueryParam] = React.useState(queryParam);
  if (prevQueryParam !== queryParam) {
    setPrevQueryParam(queryParam);
    if (queryParam !== undefined) {
      handleSearchQueryChange(queryParam);
    }
  }
  React.useEffect(() => {
    customizationsStore.searchQuery = searchQuery;
  }, [customizationsStore, searchQuery]);
  rankedMarketplace = (rankedMarketplace?.rankedMarketplace ?? false) && !isRemotePlugins;
  var [marketplaceCategory, setMarketplaceCategory] = React.useState(
    () => customizationsStore.marketplaceCategory
  );
  React.useEffect(() => {
    customizationsStore.marketplaceCategory = marketplaceCategory;
  }, [customizationsStore, marketplaceCategory]);
  category = rankedMarketplace ? (marketplaceCategory?.id ?? "") : "";
  var ref = React.useRef(null),
    handleCategoryChange = React.useCallback((nextCategory) => {
      setMarketplaceCategory(nextCategory);
      if (ref.current) {
        ref.current.scrollTop = 0;
      }
    }, []),
    showCategoryFilter = rankedMarketplace && tab === "browse",
    searchInput = (
      <ChipSearchInput
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
        placeholder="Search customizations..."
        inputTestId="customizations-search"
        chips={
          showCategoryFilter && marketplaceCategory
            ? [
                {
                  id: "category",
                  label: marketplaceCategory.label,
                  removeLabel: "Clear category",
                  onRemove: () => {
                    handleCategoryChange(null);
                  },
                  testId: "marketplace-category-chip",
                },
              ]
            : []
        }
      />
    ),
    { logTabToggle: logTabToggle, logSearch: logSearch } = useCustomizationsAnalytics(),
    current = useDebouncedValue(searchQuery, 800),
    ref2 = React.useRef(searchQuery);
  React.useEffect(() => {
    if (!(isRemotePlugins || current === ref2.current)) {
      if ((ref2.current = current)) {
        logSearch(tab, current);
      }
    }
  }, [current, tab, isRemotePlugins, logSearch]);
  return (
    <MarketplaceCatalogProvider
      searchQuery={isRemotePlugins ? "" : searchQuery}
      category={category}
      onSelectCategory={rankedMarketplace ? handleCategoryChange : undefined}
      rankedMarketplace={rankedMarketplace}
    >
      <div className="flex-1 flex flex-col overflow-hidden h-full min-h-0 bg-background">
        <div ref={ref} className="flex-1 overflow-y-auto min-h-0 [scrollbar-gutter:stable]">
          <div className="sticky top-0 z-20 bg-background">
            <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 pt-8 pb-4 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                <h1 className="text-xl font-medium text-foreground select-none sm:px-3 m-0">
                  Customizations
                </h1>
                <div className="flex items-center gap-4">
                  {showMarketplaceTab && <PluginsTabs tab={tab} onSelect={logTabToggle} />}
                </div>
              </div>
              {rankedMarketplace ? (
                <div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">{searchInput}</div>
                  {showCategoryFilter && (
                    <MarketplaceCategoryFilterMenu
                      category={marketplaceCategory}
                      onCategoryChange={handleCategoryChange}
                    />
                  )}
                </div>
              ) : (
                searchInput
              )}
            </div>
          </div>
          <div className="max-w-4xl w-full mx-auto px-4 sm:px-8 py-6">
            <Provider5 value={searchQuery}>
              {isRemotePlugins ? (
                <ConnectedAppsDirectory tab={tab} MarkdownRenderer={MarkdownRenderer} />
              ) : (
                <Component />
              )}
            </Provider5>
          </div>
        </div>
      </div>
    </MarketplaceCatalogProvider>
  );
}
export function component8() {
  var { path: path } = useSearch({
      strict: false,
    }),
    { loadSharedTrajectory: loadSharedTrajectory } = useAgentServiceContext(),
    openConversation = useOpenConversation(),
    navigate = useNavigate(),
    [errorMessage, setErrorMessage] = React.useState(null);
  React.useEffect(() => {
    if (path) {
      var isMounted = true;
      (async () => {
        try {
          let sharedTrajectory = await loadSharedTrajectory(path);
          if (isMounted) {
            openConversation(sharedTrajectory.cascadeId, {
              replace: true,
            });
          }
        } catch (error) {
          undefined;
          if (isMounted) {
            setErrorMessage(error instanceof Error ? error.message : String(error));
          }
        }
      })();
      return () => {
        isMounted = false;
      };
    }
    setErrorMessage("No shared path provided");
  }, [path, loadSharedTrajectory, openConversation]);
  return errorMessage ? (
    <div className="flex flex-col items-center justify-center h-full w-full p-4 gap-4">
      <div className="text-red-500 font-bold">Failed to load shared conversation</div>
      <div className="text-muted-foreground">{errorMessage}</div>
      <button
        className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
        onClick={() =>
          navigate({
            to: "/",
          })
        }
      >
        Go to Home
      </button>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center h-full w-full gap-4">
      <LoadingSpinner size={48} />
      <div className="text-muted-foreground animate-pulse">Importing shared conversation...</div>
    </div>
  );
}
export function useChatskiConnectBinding() {
  var chatskiConnect = useBuildBindings()?.chatskiConnect;
  return (useFeatureManager().get("chatskiConnectPage")?.enabled ?? false)
    ? chatskiConnect
    : undefined;
}
export function useIsOutputsOverviewMode() {
  return useFeatureManager().get("auxPaneComponent")?.overviewPanelMode === "outputs";
}
export function useHasSubagentNeedsAttention(parentConversationId, excludeConversationId) {
  return useSelector((state) =>
    parentConversationId &&
    state.trajectorySummaries?.indexes.byParent[parentConversationId] &&
    hasAnyKey(state.trajectorySummaries.indexes.hasWaitingSteps)
      ? selectSubagentSummaries(state, parentConversationId).some(
          (item) => item.needsAttention && item.conversationId !== excludeConversationId
        )
      : false
  );
}
function usePendingCoordinator(cascadeId) {
  var b = useFeatureManager().get("coordinatorAgents");
  cascadeId = b?.enabled ? cascadeId : undefined;
  b = useObservableState(cascadeId ? b?.pendingCoordinators : undefined);
  return cascadeId ? b?.get(cascadeId) : undefined;
}
function useCoordinatorInfo(a) {
  var enabledCascadeId = useFeatureManager().get("coordinatorAgents")?.enabled ? a : undefined;
  a = useSelector((d) => {
    d = enabledCascadeId ? d.trajectorySummaries?.summaries?.[enabledCascadeId] : undefined;
    var coordinator = d?.annotations?.coordinator;
    return d && coordinator
      ? {
          name: getTrajectoryTitle(d) ?? "Coordinator",
          ...getAgentBadgeStyle(coordinator),
          color: coordinator.color,
          goal: coordinator.goal,
          started: true,
        }
      : undefined;
  }, resultEqualityCheck);
  var pendingCoordinator = usePendingCoordinator(enabledCascadeId);
  if (a)
    return pendingCoordinator
      ? {
          ...a,
          started: false,
        }
      : a;
  if (pendingCoordinator)
    return {
      name: pendingCoordinator.name,
      ...getAgentBadgeStyle(pendingCoordinator),
      color: pendingCoordinator.color,
      started: false,
    };
}
function CoordinatorChatHeader({ info: info }) {
  return (
    <div className="flex items-center pt-6 pb-4" data-testid="coordinator-chat-header">
      <div
        className={joinClassNames(
          "w-11 h-11 rounded-xl flex items-center justify-center shrink-0",
          info.colorClass
        )}
        style={{
          background: "color-mix(in srgb, currentColor 18%, transparent)",
        }}
      >
        <SymbolIcon name={info.icon} size={22} />
      </div>
    </div>
  );
}
function CoordinatorWelcome({
  name: name,
  stream: stream,
  streamStartMs: streamStartMs,
  onStreamEnd: onStreamEnd,
}) {
  var [startTimeMs] = React.useState(() => (stream ? (streamStartMs ?? Date.now()) : undefined)),
    introParts = [
      "Welcome to ",
      name,
      ...". I coordinate the work for this project. Ask me a question or hand me a task, and I'll answer directly or start workers that run in parallel.".split(
        /(?<=\s)/
      ),
    ],
    followUpParts =
      "You can follow the workers in the Dashboard, and I'll post an update when something finishes or needs you.".split(
        /(?<=\s)/
      ),
    tokenDelayMs = 1500 / (introParts.length + followUpParts.length),
    elapsedMs = stream && startTimeMs !== undefined ? Date.now() - startTimeMs : 0,
    getPartStyle = (index) =>
      stream && startTimeMs !== undefined
        ? getFadeInAnimationStyle(index * tokenDelayMs - elapsedMs)
        : undefined;
  return (
    <div className="space-y-3 pb-1 text-base leading-relaxed" data-testid="coordinator-welcome">
      <p>
        {introParts.map((item, index) =>
          index === 1 ? (
            <strong key={index} style={getPartStyle(index)} className="break-words">
              {item}
            </strong>
          ) : (
            <span key={index} style={getPartStyle(index)}>
              {item}
            </span>
          )
        )}
      </p>
      <p>
        {followUpParts.map((item, index) => (
          <span
            key={index}
            style={getPartStyle(introParts.length + index)}
            onAnimationEnd={index === followUpParts.length - 1 ? () => onStreamEnd?.() : undefined}
          >
            {item}
          </span>
        ))}
      </p>
    </div>
  );
}
function areOverviewItemArraysEqual(prevItems, nextItems) {
  if (prevItems === nextItems) return true;
  if (prevItems.length !== nextItems.length) return false;
  for (let c = 0; c < prevItems.length; c++)
    if (!BREADCRUMB_FIELD_COMPARATORS.every((item) => item(prevItems[c], nextItems[c])))
      return false;
  return true;
}
export function HeaderBreadcrumbsProvider({ children: children }) {
  var [value, setValue] = React.useState(EMPTY_HEADER_BREADCRUMBS),
    value2 = React.useCallback((nextItems) => {
      setValue((prevItems) =>
        areOverviewItemArraysEqual(prevItems, nextItems) ? prevItems : nextItems
      );
    }, []);
  return (
    <SetHeaderBreadcrumbsContext.Provider value={value2}>
      <HeaderBreadcrumbsContext.Provider value={value}>
        {children}
      </HeaderBreadcrumbsContext.Provider>
    </SetHeaderBreadcrumbsContext.Provider>
  );
}
function buildPluginBreadcrumbItems(parts) {
  var items = [
    {
      level: "home",
      name: parts.home,
    },
  ];
  if (parts.plugin) {
    items.push({
      level: "plugin",
      name: parts.plugin,
    });
  }
  if (parts.leaf) {
    items.push({
      level: "leaf",
      name: parts.leaf,
    });
  }
  return items.map((item, index) => ({
    ...item,
    isLink: index < items.length - 1,
  }));
}
function useHeaderBreadcrumbSegments({
  cascadeId: cascadeId,
  hideWorkspace = false,
  disableRename = false,
}) {
  var {
      ancestors: ancestors,
      workspaceName: workspaceName,
      workspaceHref: workspaceHref,
      projectId: projectId,
      subagentParam: subagentParam,
      conversationTitle: conversationTitle,
      rawTitle: rawTitle,
      environmentName: environmentName,
      environmentId: environmentId,
      jjWorktreeUri: jjWorktreeUri,
    } = useConversationBreadcrumbData(cascadeId),
    t = usePendingCoordinator(cascadeId),
    effectiveWorkspaceName = t ? undefined : workspaceName,
    name = t?.name ?? conversationTitle,
    isCoordinator = useIsCoordinator(ancestors[0]?.conversationId ?? cascadeId),
    { handleRename: handleRename } = useConversationActions(cascadeId ?? ""),
    dispatch = useDispatch(),
    selector = useSelector((state) => state.conversation.editingCascadeId),
    onCancel = React.useCallback(() => {
      dispatch(slice.actions.setEditingCascadeId(undefined));
    }, [dispatch]),
    openOrReplaceConversation = useOpenOrReplaceConversation(),
    goToNewConversation = useGoToNewConversation(),
    onClick = useNavigateToCustomizations(),
    onClick2 = useNavigateToBundles(),
    navigateToPlugin = useNavigateToPlugin(),
    automationsNavigation2 = useAutomationsNavigation2(),
    params = useParams({
      strict: false,
      select: (routeParams) => routeParams.sidecarId,
    }),
    params2 = useParams({
      strict: false,
      select: (routeParams) => routeParams.triggerId,
    }),
    M = useRouterState({
      select: (routerState) => routerState.location.pathname,
    });
  t = M.startsWith("/sidecars/")
    ? "sidecar"
    : M.startsWith("/customizations/sidecars/")
      ? "extension"
      : undefined;
  var sidecarRouteKind = t;
  t = useFeatureManager();
  var R = t.get("customizations")?.showBundles ?? false,
    shouldHideWorkspace =
      hideWorkspace || (t.get("titlebarComponent")?.hideWorkspaceBreadcrumb ?? false),
    isMarketplaceItem = isMarketplaceItemRoute(M);
  hideWorkspace = R && isMarketplaceBundleRoute(M);
  var isBundlesRoute = R && M === "/customizations/bundles";
  R = useParams({
    strict: false,
    select: (routeParams) => routeParams.bundleId,
  });
  var bundleId = hideWorkspace ? R || undefined : undefined,
    { name: name2, isLoading: isLoading } = useMarketplaceBundleName(bundleId);
  hideWorkspace = useParams({
    strict: false,
    select: (routeParams) =>
      isMarketplaceItem ? formatCatalogItemId(routeParams) : routeParams.pluginId,
  });
  var pluginRouteId =
      M.startsWith("/customizations/plugins/") || isMarketplaceItemRoute(M)
        ? hideWorkspace || undefined
        : undefined,
    search = useSearch({
      strict: false,
      select: (searchParams) => searchParams.id,
    });
  M = t.get("extensibility");
  var sidecar = useObservableState(M?.provider)?.find((item) => item.sidecarId === params);
  M = useObservableState(M?.cloudTriggers?.triggers);
  var triggerDisplayName = params2
    ? M?.find((item) => item.triggerId === params2)?.displayName || params2
    : undefined;
  t =
    sidecarRouteKind === "extension" && t.get("plugins")
      ? safeDecodeURIComponent2(getPosixBasename(sidecar?.pluginPath))
      : "";
  var installedPluginName = useInstalledPluginName(
      (isMarketplaceItem ? undefined : pluginRouteId) || t
    ),
    { name: name3, isLoading: isLoading2 } = useMarketplaceDisplayName(
      isMarketplaceItem ? pluginRouteId || search || "" : installedPluginName ? "" : search || ""
    ),
    pluginId = pluginRouteId || t,
    plugin = pluginId ? installedPluginName || name3 || pluginId : undefined,
    subagentSummary2 = useSubagentSummary2(subagentParam?.childId),
    subagentSummary = useSubagentSummary(subagentParam?.childId),
    context = React.useContext(HeaderBreadcrumbsContext),
    projectTerminology = useProjectTerminology();
  return React.useMemo(() => {
    if (context.length > 0) return [...context];
    var segments = [],
      isOutsideOfProject = projectId ? projectId === "outside-of-project" : false,
      ka = (items, onHomeClick) =>
        items.map(({ name: name, level: level, isLink: isLink }) =>
          isLink
            ? {
                name: name,
                onClick:
                  level === "home"
                    ? onHomeClick
                    : () => {
                        navigateToPlugin(pluginId);
                      },
              }
            : {
                name: name,
              }
        ),
      buildLoadingBreadcrumbs = () => [
        {
          name: "Customizations",
          onClick: onClick,
        },
        {
          name: "",
          icon: (
            <span
              aria-hidden="true"
              data-testid="breadcrumb-name-skeleton"
              className="inline-block h-3.5 w-20 rounded bg-muted animate-pulse"
            />
          ),
        },
      ],
      ta = {
        name: "Customizations",
        onClick: onClick,
      },
      bundlesSegment = {
        name: "Bundles",
        onClick: onClick2,
      };
    if (isBundlesRoute) {
      segments.push(ta, {
        name: "Bundles",
      });
    } else {
      if (bundleId) {
        if (!name2 && isLoading) {
          [, ka] = buildLoadingBreadcrumbs();
          segments.push(ta, bundlesSegment, ka);
        } else {
          segments.push(ta, bundlesSegment, {
            name: name2 || bundleId,
          });
        }
      } else {
        if (pluginRouteId) {
          if (installedPluginName || name3 || (!isMarketplaceItem && !search) || !isLoading2) {
            segments.push(
              ...ka(
                buildPluginBreadcrumbItems({
                  home: "Customizations",
                  plugin: plugin,
                }),
                onClick
              )
            );
          } else {
            segments.push(...buildLoadingBreadcrumbs());
          }
        } else {
          if ((params || triggerDisplayName) && sidecarRouteKind) {
            ta = sidecarRouteKind === "extension";
            segments.push(
              ...ka(
                buildPluginBreadcrumbItems({
                  home: ta ? "Customizations" : automationsNavigation2.config.sidebarLabel,
                  plugin: plugin,
                  leaf: triggerDisplayName ?? (sidecar?.config?.displayName || params),
                }),
                ta ? onClick : automationsNavigation2.navigate
              )
            );
          } else {
            if (!(
              !effectiveWorkspaceName ||
              !cascadeId ||
              isOutsideOfProject ||
              shouldHideWorkspace ||
              (isCoordinator &&
                (environmentName || effectiveWorkspaceName) === (ancestors[0]?.title ?? rawTitle))
            )) {
              segments.push({
                name: environmentName || effectiveWorkspaceName,
                accessibleNamePrefix: projectTerminology.capitalized,
                description: `Opens the New Conversation screen for this ${projectTerminology.lowercase}`,
                href: workspaceHref,
                onClick: () => {
                  goToNewConversation(projectId, environmentId, jjWorktreeUri);
                },
              });
            }
          }
        }
      }
    }
    for (let ancestor of ancestors)
      segments.push({
        name: ancestor.title,
        accessibleNamePrefix: "Conversation",
        href: ancestor.href,
        onClick: () => {
          openOrReplaceConversation(ancestor.conversationId, {
            sourceId: cascadeId,
          });
        },
      });
    if (subagentParam) {
      segments.push({
        name: subagentSummary2?.toolSummary || subagentSummary2?.subagentName || "Subagent",
        icon: subagentSummary ? (
          <div className="ml-1">
            <AgentStatusIcon
              isPendingUserInteraction={subagentSummary.needsAttention}
              toolName={subagentSummary.firstWaitingStep?.metadata?.toolCall?.name}
              isLoading={subagentSummary.status === cortexPb.CortexStepStatus.RUNNING}
              isUnread={false}
              idleFallback={
                <SymbolIcon
                  name="check_circle"
                  size={16}
                  className="shrink-0 text-secondary-foreground"
                />
              }
            />
          </div>
        ) : undefined,
      });
    } else {
      if (name) {
        segments.push({
          name: name,
          accessibleNamePrefix: disableRename ? undefined : "Conversation",
          description: disableRename ? undefined : "Edits the conversation title",
          onClick: disableRename
            ? undefined
            : () => {
                if (cascadeId) {
                  dispatch(slice.actions.setEditingCascadeId(cascadeId));
                }
              },
          onRename: (wa) => {
            wa = handleRename(wa);
            dispatch(slice.actions.setEditingCascadeId(undefined));
            return wa;
          },
          onCancel: onCancel,
          isEditing: selector === cascadeId,
        });
      }
    }
    return segments;
  }, [
    context,
    sidecarRouteKind,
    isBundlesRoute,
    onClick2,
    bundleId,
    name2,
    isLoading,
    pluginRouteId,
    pluginId,
    plugin,
    installedPluginName,
    name3,
    search,
    isLoading2,
    isMarketplaceItem,
    navigateToPlugin,
    effectiveWorkspaceName,
    workspaceHref,
    environmentName,
    environmentId,
    jjWorktreeUri,
    shouldHideWorkspace,
    disableRename,
    cascadeId,
    name,
    rawTitle,
    goToNewConversation,
    projectId,
    subagentParam,
    subagentSummary2,
    subagentSummary,
    handleRename,
    openOrReplaceConversation,
    ancestors,
    isCoordinator,
    params,
    sidecar,
    triggerDisplayName,
    automationsNavigation2,
    onClick,
    selector,
    onCancel,
    dispatch,
    projectTerminology,
  ]);
}
function HeaderBreadcrumbNav(cascadeId) {
  var segments = useHeaderBreadcrumbSegments(cascadeId),
    context = React.useContext(HeaderBreadcrumbsContext);
  cascadeId = cascadeId.cascadeId;
  var enabled = useFeatureManager().get("conversationTelemetryToggle")?.enabled ?? false;
  return segments.length === 0 ? null : (
    <div className="flex items-center min-w-0">
      <BreadcrumbNav segments={segments} />
      {cascadeId && context.length === 0 && enabled && (
        <span className="flex" style={style3}>
          <ConversationTelemetryButton cascadeId={cascadeId} indicatorOnly className="ml-1" />
        </span>
      )}
    </div>
  );
}
function BottomTerminalPanelToggleButton() {
  var panelScope = usePanelScope(),
    terminalSurface = useTerminalSurface(),
    terminalScope = useTerminalScope(panelScope),
    toggleBottomTerminalPanel = useToggleBottomTerminalPanel(panelScope),
    selector = useSelector((state) => selectIsBottomPanelOpen(state, panelScope)),
    dataTooltipId = useStableUuid(),
    keybindingLabel = useKeybindingLabel("toggleBottomPane");
  return terminalSurface === "bottomPanel" && terminalScope.available ? (
    <>
      <HeaderButtonIcon
        iconName={iconName}
        onClick={() => {
          toggleBottomTerminalPanel("button");
        }}
        state={selector ? "selected" : "normal"}
        dataTooltipId={dataTooltipId}
        dataTestId="toggle-bottom-terminal-panel"
        aria-pressed={selector}
        aria-label="Toggle Terminal Panel"
      />
      <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
        Toggle Terminal Panel
        {keybindingLabel && <span className="ml-1 text-muted-foreground">{keybindingLabel}</span>}
      </CompactTooltipBaseUi>
    </>
  ) : null;
}
function SectionHeaderContent({
  testId: testId,
  icon: icon,
  iconNode: iconNode,
  label: label,
  labelClassName: labelClassName,
  badge: badge,
  detail: detail,
  detailClassName = "shrink-0 text-sm text-muted-foreground",
  trailing: trailing,
}) {
  return (
    <>
      {icon ? <SymbolIcon name={icon} size={16} className="shrink-0" /> : iconNode}
      <span className={joinClassNames("agy-hover-label", labelClassName)}>{label}</span>
      {badge !== undefined && (
        <span className="text-[10px] font-medium opacity-50 bg-border rounded-full px-1.5 py-0.5 leading-none group-hover:opacity-100 transition-opacity">
          {badge}
        </span>
      )}
      {detail && (
        <span
          data-testid={testId ? `${testId}-detail` : undefined}
          className={joinClassNames("empty:hidden", detailClassName)}
        >
          {detail}
        </span>
      )}
      {trailing}
    </>
  );
}
export function SectionHeader2({ onClick: onClick, ...props }) {
  var className = joinClassNames(
      "flex w-full items-center gap-1.5 rounded-lg border-none text-left outline-none focus-visible:ring-1 focus-visible:ring-ring",
      "bg-transparent py-1 pl-2 pr-1.5",
      onClick ? "group cursor-pointer" : ""
    ),
    content = (
      <SectionHeaderContent
        {...props}
        labelClassName={joinClassNames(
          "text-sm opacity-50 font-medium select-none",
          onClick ? "group-hover:opacity-100 transition-opacity" : ""
        )}
      />
    );
  return onClick ? (
    <button type="button" data-testid={props.testId} onClick={onClick} className={className}>
      {content}
    </button>
  ) : (
    <div data-testid={props.testId} className={className}>
      {content}
    </div>
  );
}
export function useAuxPaneFeatures(terminalAvailable) {
  var activeCascadeId = useActiveCascadeId(),
    cascadeId = terminalAvailable || activeCascadeId,
    featureManager = useFeatureManager();
  terminalAvailable = featureManager.get("vmPendingConversations") ?? noopStateProvider;
  var observableSelector = useObservableSelector(
      terminalAvailable,
      vmAuxPaneReadySelector,
      cascadeId
    ),
    { surface: surface, useWorkspaceScope: useWorkspaceScope } = useSurfaceContext();
  ({ terminalAvailable: terminalAvailable } = useWorkspaceScope(cascadeId));
  var hasAuxTerminal = surface === "auxPane" && terminalAvailable,
    customView = useCanUseBrowserPane(cascadeId);
  terminalAvailable = useConversationCapabilities(cascadeId);
  var auxPaneFeatureFlags = useAuxPaneFeatureFlags(),
    sideQuestionView = isSideQuestionViewEnabled(featureManager, terminalAvailable);
  return React.useMemo(
    () => ({
      cascadeId: cascadeId ?? "",
      features: {
        ...auxPaneFeatureFlags,
        sideQuestionView: sideQuestionView,
        terminal: hasAuxTerminal && observableSelector,
        fileView: (featureManager.get("openFileFeature")?.isEnabled ?? true) && observableSelector,
        customView: customView,
      },
    }),
    [
      cascadeId,
      featureManager,
      auxPaneFeatureFlags,
      sideQuestionView,
      hasAuxTerminal,
      observableSelector,
      customView,
    ]
  );
}
function useCollapsibleSectionState(toggle, runningCount) {
  toggle = runningCount ?? toggle;
  var [open, setOpen] = React.useState(toggle === undefined ? true : toggle > 0),
    [expanded, setExpanded] = React.useState(false),
    [hasUserToggled, setHasUserToggled] = React.useState(false),
    [prevCount, setPrevCount] = React.useState(toggle);
  if (toggle !== prevCount) {
    setPrevCount(toggle);
    if (!(hasUserToggled || toggle === undefined || prevCount === undefined)) {
      if (prevCount === 0 && toggle > 0) {
        setOpen(true);
      }
      if (prevCount > 0 && toggle === 0) {
        setOpen(false);
        setExpanded(false);
      }
    }
  }
  toggle = React.useCallback(() => {
    setHasUserToggled(true);
    setOpen((prev) => !prev);
    setExpanded(false);
  }, []);
  return {
    open: open,
    toggle: toggle,
    expanded: expanded,
    setExpanded: setExpanded,
  };
}
function SectionCollapseChevron({ open: open }) {
  return (
    <SymbolIcon
      name="chevron_right"
      size={16}
      className={joinClassNames(
        "text-muted-foreground group-hover:text-secondary-foreground transition-[color,opacity,transform] duration-150",
        "can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity",
        open ? "rotate-90" : ""
      )}
    />
  );
}
function OverviewSection({
  title: title,
  testId: testId,
  sectionId: sectionId2,
  count: count,
  badgeCount: badgeCount,
  runningCount: runningCount,
  Body: Body,
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: onOpened,
}) {
  var { collapsible: collapsible, surface = "overview_panel" } =
      React.useContext(OverviewSectionContext),
    { logEvent: logEvent } = useLogEvent(),
    sectionId = sectionId2 ?? title.toLowerCase().replace(/\s+/g, "_");
  sectionId2 = runningCount !== undefined && (collapsible || runningCount > 0);
  var {
      open: open,
      toggle: toggle,
      expanded: expanded,
      setExpanded: setExpanded,
    } = useCollapsibleSectionState(count, runningCount),
    open2 = collapsible ? open : true,
    idleCount = sectionId2 ? Math.max(0, (count ?? 0) - runningCount) : 0,
    hideIdle = sectionId2 && !expanded && runningCount > 0,
    hasOverflow = !sectionId2 && open2 && count !== undefined && count > 4;
  runningCount = sectionId2 && open2 && runningCount > 0 && (expanded || idleCount > 0);
  return count === 0 ? null : (
    <div className="p-1" data-testid={testId}>
      <SectionHeader2
        label={title}
        badge={badgeCount === null ? undefined : (badgeCount ?? count)}
        onClick={
          collapsible
            ? () => {
                logEvent("overview_section_header_click", {
                  extra: {
                    sectionId: sectionId,
                    surface: surface,
                    action: open2 ? "collapse" : "expand",
                  },
                });
                toggle();
              }
            : undefined
        }
        trailing={collapsible ? <SectionCollapseChevron open={open2} /> : undefined}
      />
      {open2 &&
        Body &&
        React.createElement(Body, {
          cascadeId: cascadeId,
          panelScope: panelScope,
          onOpened: onOpened,
          visibleCount: sectionId2 || expanded ? "all" : 4,
          hideIdle: hideIdle,
        })}
      {(hasOverflow || runningCount) && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => {
            var nextExpanded = !expanded;
            logEvent("overview_section_see_all_click", {
              extra: {
                sectionId: sectionId,
                surface: surface,
                action: nextExpanded ? "see_all" : "see_less",
              },
            });
            setExpanded(nextExpanded);
          }}
          className="inline-flex min-h-7 items-center py-1 pl-2 pr-2 text-sm text-muted-foreground hover:text-secondary-foreground cursor-pointer select-none text-left transition-colors"
        >
          {expanded ? "See less" : "See all"}
        </button>
      )}
    </div>
  );
}
function getAccumulatedItemDisplayInfo(section, item, index) {
  var renderInfo = item.renderInfo,
    icon = renderInfo?.icon || section.icon || "progress_activity",
    content = renderInfo?.content,
    fileUri = content?.case === "fileUri" ? content.value : undefined;
  content = (content?.case === "markdown" ? content.value : undefined) || fileUri || "";
  var title = section.title || section.key || "Accumulated State";
  return {
    iconName: icon,
    isSpinning: icon === "progress_activity" || icon === "sync",
    fileUri: fileUri,
    label: renderInfo?.label || (content ? `${title}: ${content}` : title),
    itemKey: item.id || `${section.key}-${index}`,
  };
}
function isOverviewSectionEnabled(enabledSections, item) {
  return enabledSections[item.id] ?? item.defaultEnabled;
}
function AccumulatedSectionItemsList({
  section: section,
  items: items,
  panelScope: panelScope,
  onOpened: onOpened,
}) {
  var { surface = "overview_panel" } = React.useContext(OverviewSectionContext),
    openAuxTab = useOpenAuxTab(),
    logClickEvent = useLogClickEvent(),
    source = surface === "new_tab" ? "new_tab_section" : "overview_panel_section";
  return (
    <div className="flex flex-col gap-px">
      {items.map((iconNode, index) => {
        var {
          iconName: iconName,
          isSpinning: isSpinning,
          fileUri: fileUri,
          label: label,
          itemKey: itemKey,
        } = getAccumulatedItemDisplayInfo(section, iconNode, index);
        iconNode = (
          <SymbolIcon
            name={iconName}
            size={16}
            className={`shrink-0 ${isSpinning ? "animate-spin opacity-50" : "opacity-70"}`}
          />
        );
        return (
          <PanelItemRow
            key={itemKey}
            testId={`accumulated-item-${section.key}`}
            iconNode={iconNode}
            label={label}
            title={label}
            onClick={
              fileUri
                ? () => {
                    logClickEvent(
                      analyticsEvents.VIEW_ACCUMULATED_SECTION_FROM_PANEL,
                      `overview_${section.key}_item`
                    );
                    openAuxTab(
                      {
                        type: "fileView",
                        fileView: {
                          fileUri: fileUri,
                        },
                      },
                      undefined,
                      {
                        panelScope: panelScope,
                        source: source,
                      }
                    );
                    onOpened?.();
                  }
                : undefined
            }
          />
        );
      })}
    </div>
  );
}
function useAccumulatedStateSections(cascadeId) {
  cascadeId = useAgentStateProvider(cascadeId);
  return useObservableSelector(cascadeId, overviewAccumulatedSectionsSelector);
}
function OverviewAccumulatedStateSection({
  section: section,
  panelScope: panelScope,
  onOpened: onOpened,
}) {
  var { collapsible: collapsible, surface = "overview_panel" } =
      React.useContext(OverviewSectionContext),
    { logEvent: logEvent } = useLogEvent(),
    renderableItems = React.useMemo(
      () => section.items?.filter((item) => !!item.renderInfo) ?? [],
      [section.items]
    ),
    title = section.title || section.key || "Accumulated State",
    {
      open: open,
      toggle: toggle,
      expanded: expanded,
      setExpanded: setExpanded,
    } = useCollapsibleSectionState(renderableItems.length),
    open2 = collapsible ? open : true,
    items = section.maxVisibleItems || 4,
    showSeeAll = open2 && renderableItems.length > items;
  if (renderableItems.length === 0) return null;
  items = expanded ? renderableItems : renderableItems.slice(0, items);
  return (
    <div className="p-1" data-testid={`overview-accumulated-section-${section.key}`}>
      <SectionHeader2
        label={title}
        badge={renderableItems.length}
        onClick={
          collapsible
            ? () => {
                logEvent("overview_section_header_click", {
                  extra: {
                    sectionId: section.key,
                    surface: surface,
                    action: open2 ? "collapse" : "expand",
                  },
                });
                toggle();
              }
            : undefined
        }
        trailing={collapsible ? <SectionCollapseChevron open={open2} /> : undefined}
      />
      {open2 && (
        <AccumulatedSectionItemsList
          section={section}
          items={items}
          panelScope={panelScope}
          onOpened={onOpened}
        />
      )}
      {showSeeAll && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => {
            var nextExpanded = !expanded;
            logEvent("overview_section_see_all_click", {
              extra: {
                sectionId: section.key,
                surface: surface,
                action: nextExpanded ? "see_all" : "see_less",
              },
            });
            setExpanded(nextExpanded);
          }}
          className="inline-flex min-h-7 items-center py-1 pl-2 pr-2 text-sm text-muted-foreground hover:text-secondary-foreground cursor-pointer select-none text-left transition-colors"
        >
          {expanded ? "See less" : "See all"}
        </button>
      )}
    </div>
  );
}
export function matchesArtifactCategory(item, category) {
  return isUserUploadedArtifactUri(item.artifactAbsoluteUri)
    ? category === "uploaded" && !item.artifactAbsoluteUri.toLowerCase().endsWith(".pdf")
    : isDocumentArtifact(item)
      ? category === "document"
      : item.payload?.case === "urlArtifactPayload" || isBookmarkUrlUri(item.artifactAbsoluteUri)
        ? category === "link"
        : category === "generated" && item.artifactMetadata?.userFacing === true;
}
function useSortedArtifacts(reviewState, category) {
  reviewState = useAgentStateProvider(reviewState);
  var observableSelector = useObservableSelector(reviewState, artifactSnapshotsSelector);
  reviewState = useSelector(selectArtifactComments);
  return {
    sortedArtifacts: React.useMemo(() => {
      if (observableSelector)
        return [...observableSelector]
          .filter((item) => matchesArtifactCategory(item, category))
          .sort(
            (artifactA, artifactB) =>
              (artifactB.lastEdited ? timestampDate(artifactB.lastEdited).getTime() : 0) -
              (artifactA.lastEdited ? timestampDate(artifactA.lastEdited).getTime() : 0)
          );
    }, [observableSelector, category]),
    reviewState: reviewState,
  };
}
function useGeneratedArtifactsCount({ cascadeId: cascadeId }) {
  return {
    count: useSortedArtifacts(cascadeId, "generated").sortedArtifacts?.length ?? 0,
  };
}
function OverviewArtifactRow({
  artifactSnapshot: artifactSnapshot,
  reviewState: reviewState,
  cascadeId: cascadeId,
  activeTabId: activeTabId,
  onOpened: onOpened,
  surface: surface,
  source: source,
}) {
  var artifactSidebarItem = useArtifactSidebarItem(artifactSnapshot, reviewState, {
    cascadeId: cascadeId,
    surface: surface,
    source: source,
  });
  ({ openInPreviewLabel: artifactSnapshot } = useLinkOpenMenuLabels(useBrowserPane()));
  var onOpenInPreview = artifactSidebarItem.onOpenInPreview,
    onOpenInExternal = artifactSidebarItem.onOpenInExternal;
  reviewState = artifactSidebarItem.targetUrl;
  activeTabId =
    activeTabId ===
    (reviewState
      ? `browser__${reviewState}`
      : `${tabIdPrefixes.artifactView}${artifactSidebarItem.uri}`);
  return (
    <LinkWrapper
      href={reviewState ?? artifactSidebarItem.bookmarkUri}
      bookmarkUri={artifactSidebarItem.bookmarkUri}
      onOpenInPreview={
        onOpenInPreview
          ? () => {
              var opened = onOpenInPreview();
              if (opened !== false) {
                onOpened?.();
              }
              return opened;
            }
          : undefined
      }
      onOpenInExternal={
        onOpenInExternal
          ? () => {
              onOpenInExternal();
              onOpened?.();
            }
          : undefined
      }
    >
      <PanelItemRow
        ref={artifactSidebarItem.ref}
        testId="artifact-row"
        iconNode={artifactSidebarItem.iconNode}
        label={artifactSidebarItem.label}
        detail={reviewState ? undefined : artifactSidebarItem.detail}
        title={
          reviewState
            ? undefined
            : (artifactSidebarItem.labelTitle ??
              artifactSidebarItem.title ??
              artifactSidebarItem.descriptionTitle)
        }
        preview={reviewState ? <LinkPreviewContent url={reviewState} /> : undefined}
        onClick={
          artifactSidebarItem.onClick
            ? (event) => {
                artifactSidebarItem.onClick(event);
                onOpened?.();
              }
            : undefined
        }
        hoverActions={
          artifactSidebarItem.hoverAction && [
            {
              icon: artifactSidebarItem.hoverAction.icon ?? "language",
              tooltip:
                artifactSidebarItem.hoverAction.tooltip ??
                artifactSidebarItem.hoverAction.label ??
                artifactSnapshot,
              ariaLabel:
                artifactSidebarItem.hoverAction.ariaLabel ??
                artifactSidebarItem.hoverAction.label ??
                artifactSnapshot,
              onClick: (event) => {
                artifactSidebarItem.hoverAction.onClick(event);
                onOpened?.();
              },
            },
          ]
        }
        selected={activeTabId}
      />
    </LinkWrapper>
  );
}
function Body({ cascadeId: cascadeId, onOpened: onOpened, visibleCount: visibleCount }) {
  var { surface = "overview_panel" } = React.useContext(OverviewSectionContext);
  return (
    <GeneratedArtifactsList
      cascadeId={cascadeId}
      onOpened={onOpened}
      visibleCount={visibleCount}
      surface={surface}
    />
  );
}
function TaskDeadlineRemaining({ deadlineMs: deadlineMs, className: className }) {
  deadlineMs = useCountdownLabel(deadlineMs);
  return (
    <span
      data-testid="task-deadline-remaining"
      className={joinClassNames("text-muted-foreground whitespace-nowrap tabular-nums", className)}
    >
      {deadlineMs}
    </span>
  );
}
function useBackgroundTasks(trajectoryId) {
  var activeCount = useAgentStateProvider(trajectoryId);
  trajectoryId = useObservableSelector(activeCount, {
    selector: selector2,
  });
  var observableSelector = useObservableSelector(activeCount, backgroundTasksSelector),
    rows = React.useMemo(
      () =>
        observableSelector.map((item) => ({
          ...item,
          key: `task__${item.taskId}`,
        })),
      [observableSelector]
    );
  activeCount = React.useMemo(() => rows.filter((item) => item.isRunning).length, [rows]);
  return {
    trajectoryId: trajectoryId,
    rows: rows,
    activeCount: activeCount,
  };
}
function useBackgroundTasksCounts({ cascadeId: cascadeId }) {
  var { rows: rows, activeCount: activeCount } = useBackgroundTasks(cascadeId);
  return {
    count: rows.length,
    runningCount: activeCount,
  };
}
function Body2({
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: onOpened,
  visibleCount: visibleCount,
  hideIdle: hideIdle,
}) {
  var { surface = "overview_panel" } = React.useContext(OverviewSectionContext);
  return (
    <BackgroundTasksList
      cascadeId={cascadeId}
      panelScope={panelScope}
      onOpened={onOpened}
      visibleCount={visibleCount}
      hideIdle={hideIdle}
      source={surface === "new_tab" ? "new_tab_tasks" : "overview_panel_tasks"}
    />
  );
}
function useChangedFileDisplayInfo({
  fileUri: fileUri,
  workspaceUri: workspaceUri,
  workspaceUris: workspaceUris,
}) {
  var { ref: ref } = useDraggableFileScopeItem(fileUri),
    [relativeDirName, fileName] = React.useMemo(
      () => getRelativeDirAndFilename(fileUri, workspaceUris, workspaceUri),
      [fileUri, workspaceUris, workspaceUri]
    );
  return {
    ref: ref,
    fileName: fileName,
    relativeDirName: relativeDirName,
  };
}
function useResolvedDiffFiles(diffInfoMap) {
  var { groups: groups, loading: loading } = useResolvedDiffGroups(diffInfoMap, {
    disableTurnDiffs: true,
    enabled: !!diffInfoMap,
  });
  diffInfoMap = React.useMemo(() => {
    if (groups) {
      var mergedDiffInfoMap = {};
      for (let group of groups) Object.assign(mergedDiffInfoMap, group.diffInfoMap);
      return mergedDiffInfoMap;
    }
  }, [groups]);
  var fileGroupContext = React.useMemo(() => {
    var map = new Map();
    for (let group of groups ?? [])
      for (let [fileKey, diffInfo] of Object.entries(group.diffInfoMap))
        map.set(fileKey, {
          groupKey: group.key,
          groupTitle: group.title,
          commitId: group.commitId,
          diffInfo: diffInfo,
        });
    return map;
  }, [groups]);
  return {
    loading: loading,
    diffInfoMap: diffInfoMap,
    fileGroupContext: fileGroupContext,
  };
}
function useChangedFilesCount({ cascadeId: cascadeId }) {
  ({ diffInfoMap: cascadeId } = useResolvedDiffFiles(cascadeId));
  return {
    count: cascadeId ? Object.keys(cascadeId).length : 0,
  };
}
function OverviewChangedFileRow({
  fileUri: fileUri,
  diffInfo: diffInfo,
  workspaceUri: workspaceUri,
  workspaceUris: workspaceUris,
  onOpen: onOpen,
}) {
  var {
    ref: ref,
    fileName: fileName,
    relativeDirName: relativeDirName,
  } = useChangedFileDisplayInfo({
    fileUri: fileUri,
    workspaceUri: workspaceUri,
    workspaceUris: workspaceUris,
  });
  return (
    <PanelItemRow
      ref={ref}
      testId="changed-file-row"
      data-file-uri={fileUri}
      iconNode={<FileThemeIcon uri={fileUri} size={16} isDirectory={null} />}
      label={fileName}
      detail={relativeDirName}
      onClick={() => {
        onOpen(fileUri, diffInfo.originalContents, diffInfo.modifiedContents);
      }}
      title={fileUri}
    />
  );
}
function Body3({ cascadeId: cascadeId, onOpened: onOpened, visibleCount: visibleCount }) {
  return (
    <OverviewModifiedFilesList
      cascadeId={cascadeId}
      onOpened={onOpened}
      visibleCount={visibleCount}
    />
  );
}
function isOverviewDecorator(item) {
  return item.useDecorations !== undefined && item.overview !== undefined;
}
function Body4({
  cascadeId: cascadeId,
  panelScope: panelScope,
  visibleCount: visibleCount,
  onOpened: onOpened,
}) {
  var {
      decorations: decorations,
      HoverCard: HoverCard,
      moduleId: moduleId,
    } = React.useContext(OverviewDecoratorContext),
    { surface = "overview_panel" } = React.useContext(OverviewSectionContext),
    { logEvent: logEvent } = useLogEvent(),
    previewHoverSource =
      surface === "new_tab" ? "new_tab_preview_hover" : "overview_panel_preview_hover",
    { openWebUrlExternally: openWebUrlExternally } = useLinkOpenPolicy({
      enabled: false,
    }),
    {
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      browserPane: browserPane,
      canOpenUrlInPreview: canOpenUrlInPreview,
      resolveLinkOpenTarget: resolveLinkOpenTarget,
      openUrlInBrowserPane: openUrlInBrowserPane,
    } = useBrowserLinkTarget(panelScope?.kind === "cascadeId" ? panelScope.cascadeId : cascadeId),
    { openInPreviewLabel: openInPreviewLabel, openInExternalLabel: openInExternalLabel } =
      useLinkOpenMenuLabels(browserPane),
    openInBrowserPane = React.useCallback(
      (url, targetTreeId, source) => {
        url = (targetTreeId = targetTreeId ?? panelScope)
          ? source
            ? openUrlInBrowserPane(url, {
                targetTreeId: targetTreeId,
                source: source,
              })
            : openUrlInBrowserPane(url, targetTreeId)
          : source
            ? openUrlInBrowserPane(url, {
                source: source,
              })
            : openUrlInBrowserPane(url);
        if (url !== false) {
          nextLinkOpenGeneration();
        }
        return url;
      },
      [openUrlInBrowserPane, panelScope]
    ),
    context = React.useContext(BrowserPaneContext),
    value = React.useMemo(
      () => ({
        isBrowserPaneAvailable:
          cascadeId || panelScope
            ? isBrowserPaneAvailable
            : !(!context.isBrowserPaneAvailable && !isBrowserPaneAvailable),
        openUrlInBrowserPane:
          cascadeId || panelScope
            ? openInBrowserPane
            : (context.openUrlInBrowserPane ?? openInBrowserPane),
        linkWrapper: context.linkWrapper ?? LinkWrapper,
        browserPane: cascadeId || panelScope ? browserPane : context.browserPane,
      }),
      [context, isBrowserPaneAvailable, browserPane, cascadeId, panelScope, openInBrowserPane]
    );
  visibleCount =
    visibleCount === "all" || decorations.length <= visibleCount
      ? decorations
      : [
          ...decorations.filter((item) => !item.completed),
          ...decorations.filter((item) => item.completed),
        ].slice(0, visibleCount);
  return (
    <BrowserPaneContext.Provider value={value}>
      <div className="flex flex-col gap-px">
        {visibleCount.map((item) => {
          var canPreview = !(!item.url || !canOpenUrlInPreview(item.url)),
            prefersPreview = canPreview && resolveLinkOpenTarget(item.url) === "preview",
            hasHoverAction =
              canPreview && (!prefersPreview || canOpenUrlExternally(item.url, browserPane));
          prefersPreview = (
            <PanelItemRow
              href={item.url}
              onClick={
                item.url
                  ? (event) => {
                      logEvent("overview_changelist_row_click", {
                        extra: {
                          surface: surface,
                          sectionId: `decorator:${moduleId}`,
                        },
                      });
                      nextLinkOpenGeneration();
                      if (
                        resolveLinkOpenTarget(item.url, {
                          event: event,
                        }) === "preview" &&
                        openInBrowserPane(item.url) !== false
                      ) {
                        event.preventDefault();
                      } else {
                        if (canPreview && isPlainLeftClick(event)) {
                          event.preventDefault();
                          openWebUrlExternally(item.url);
                        }
                      }
                      onOpened?.();
                    }
                  : undefined
              }
              iconNode={item.icon}
              label={item.label}
              detail={item.title}
              trailing={item.url ? undefined : item.action}
              aria-label={item.ariaLabel}
              testId="overview-decorator-row"
              data-decoration-id={item.id}
              hoverActions={
                hasHoverAction
                  ? prefersPreview
                    ? [
                        {
                          icon: "open_in_new",
                          tooltip: openInExternalLabel,
                          ariaLabel: openInExternalLabel,
                          onClick: (event) => {
                            event.stopPropagation();
                            nextLinkOpenGeneration();
                            openWebUrlExternally(item.url);
                            onOpened?.();
                          },
                        },
                      ]
                    : [
                        {
                          icon: "language",
                          tooltip: openInPreviewLabel,
                          ariaLabel: openInPreviewLabel,
                          onClick: (event) => {
                            event.stopPropagation();
                            nextLinkOpenGeneration();
                            openInBrowserPane(item.url, undefined, previewHoverSource);
                            onOpened?.();
                          },
                        },
                      ]
                  : undefined
              }
            />
          );
          prefersPreview =
            HoverCard && item.url
              ? React.createElement(
                  HoverCard,
                  {
                    href: item.url,
                    nativeButton: false,
                    openUri: (url, event, options) => {
                      nextLinkOpenGeneration();
                      if (!(
                        resolveLinkOpenTarget(url, {
                          event: event,
                          target: options?.target,
                          useExternalBrowser: options?.useExternalBrowser,
                        }) === "preview" && openInBrowserPane(url) !== false
                      )) {
                        openWebUrlExternally(url);
                      }
                      onOpened?.();
                    },
                    ...PANEL_ROW_POPOVER_PROPS,
                  },
                  prefersPreview
                )
              : prefersPreview;
          return item.url ? (
            <LinkWrapper
              key={item.id}
              href={item.url}
              openUrlInPreview={
                canPreview
                  ? (url) => {
                      url = openInBrowserPane(url);
                      if (url !== false) {
                        onOpened?.();
                      }
                      return url;
                    }
                  : undefined
              }
              onOpenInExternal={() => {
                nextLinkOpenGeneration();
                openWebUrlExternally(item.url);
                onOpened?.();
              }}
            >
              {prefersPreview}
            </LinkWrapper>
          ) : (
            <React.Fragment key={item.id}>
              {prefersPreview}
              {item.footer}
            </React.Fragment>
          );
        })}
      </div>
    </BrowserPaneContext.Provider>
  );
}
function OverviewDecoratorSection({
  module: decoratorModule,
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: onOpened,
}) {
  var useDecorations = decoratorModule.useDecorations,
    overview = decoratorModule.overview,
    decorations = useDecorations(cascadeId);
  useDecorations = decorations.filter((item) => !!item.url).length;
  var value = React.useMemo(
    () => ({
      decorations: decorations,
      HoverCard: decoratorModule.HoverCard,
      moduleId: decoratorModule.id,
    }),
    [decorations, decoratorModule.HoverCard, decoratorModule.id]
  );
  return (
    <OverviewDecoratorContext.Provider value={value}>
      <OverviewSection
        sectionId={`decorator:${decoratorModule.id}`}
        title={overview.header}
        testId={`overview-decorator-${decoratorModule.id}`}
        count={decorations.length}
        badgeCount={useDecorations > 0 ? useDecorations : null}
        Body={Body4}
        cascadeId={cascadeId}
        panelScope={panelScope}
        onOpened={onOpened}
      />
    </OverviewDecoratorContext.Provider>
  );
}
function useSortedDocuments(cascadeId) {
  var { sortedArtifacts: sortedArtifacts, reviewState: reviewState } = useSortedArtifacts(
    cascadeId,
    "document"
  );
  return {
    sortedDocuments: sortedArtifacts,
    reviewState: reviewState,
  };
}
function useSortedDocumentsCount({ cascadeId: cascadeId }) {
  return {
    count: useSortedDocuments(cascadeId).sortedDocuments?.length ?? 0,
  };
}
function Body5({ cascadeId: cascadeId, onOpened: onOpened, visibleCount: visibleCount }) {
  return (
    <OverviewDocumentsList cascadeId={cascadeId} onOpened={onOpened} visibleCount={visibleCount} />
  );
}
function useOverviewGoals(activeCount) {
  activeCount = useAgentStateProvider(activeCount);
  var section = useObservableSelector(activeCount, allGoalsSectionSelector),
    rows = React.useMemo(
      () =>
        section?.items
          ? section.items
              .filter((item) => !!item.renderInfo)
              .map((item) => ({
                isRunning: item.renderInfo?.icon === "progress_activity",
                item: item,
              }))
          : [],
      [section]
    );
  activeCount = React.useMemo(() => rows.filter((item) => item.isRunning).length, [rows]);
  return {
    rows: rows,
    activeCount: activeCount,
    section: section,
  };
}
function useRunningCommandsCounts({ cascadeId: cascadeId }) {
  var { rows: rows, activeCount: activeCount } = useOverviewGoals(cascadeId);
  return {
    count: rows.length,
    runningCount: activeCount,
  };
}
function Body6({
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: onOpened,
  visibleCount: visibleCount,
  hideIdle: hideIdle,
}) {
  var { rows: rows, section: section } = useOverviewGoals(cascadeId),
    sortedRows = React.useMemo(
      () =>
        [...rows].sort((rowA, rowB) =>
          rowA.isRunning && !rowB.isRunning ? -1 : !rowA.isRunning && rowB.isRunning ? 1 : 0
        ),
      [rows]
    );
  cascadeId = React.useMemo(
    () => (hideIdle ? sortedRows.filter((item) => item.isRunning) : sortedRows),
    [sortedRows, hideIdle]
  );
  visibleCount = visibleCount === "all" ? cascadeId : cascadeId.slice(0, visibleCount);
  return section && visibleCount.length !== 0 ? (
    <div data-testid="overview-goals-body">
      <AccumulatedSectionItemsList
        section={section}
        items={visibleCount.map((item) => item.item)}
        panelScope={panelScope}
        onOpened={onOpened}
      />
    </div>
  ) : null;
}
function serializeOverviewSectionsState(enabled) {
  return JSON.stringify({
    version: 2,
    enabled: enabled,
  });
}
function deserializeOverviewSectionsState(serialized) {
  try {
    var parsed = JSON.parse(serialized);
  } catch {
    return {};
  }
  if (
    !parsed ||
    parsed.version !== 2 ||
    typeof parsed.enabled !== "object" ||
    parsed.enabled === null
  )
    return {};
  serialized = {};
  for (let [key, value] of Object.entries(parsed.enabled)) {
    parsed = key;
    let isEnabled = value;
    if (typeof isEnabled === "boolean") {
      serialized[parsed] = isEnabled;
    }
  }
  return serialized;
}
function useOverviewEnabledSections() {
  var [enabledSections, setEnabledSections] = usePersistentState(
      "overview-panel-sections",
      serializeOverviewSectionsState,
      deserializeOverviewSectionsState,
      EMPTY_OVERVIEW_SECTIONS_STATE
    ),
    ref = React.useRef(enabledSections);
  React.useEffect(() => {
    ref.current = enabledSections;
  }, [enabledSections]);
  var setSectionEnabled = React.useCallback(
    (sectionId, enabled, defaultEnabled) => {
      if ((ref.current[sectionId] ?? defaultEnabled) !== enabled) {
        var current = {
          ...ref.current,
        };
        if (enabled === defaultEnabled) {
          delete current[sectionId];
        } else {
          current[sectionId] = enabled;
        }
        ref.current = current;
        setEnabledSections(current);
      }
    },
    [setEnabledSections]
  );
  return React.useMemo(
    () => ({
      enabledSections: enabledSections,
      setSectionEnabled: setSectionEnabled,
    }),
    [enabledSections, setSectionEnabled]
  );
}
function useSortedOverviewLinks(cascadeId) {
  var { sortedArtifacts: sortedArtifacts, reviewState: reviewState } = useSortedArtifacts(
      cascadeId,
      "link"
    ),
    decorators = useDecorators(),
    { enabledSections: enabledSections } = useOverviewEnabledSections(),
    isOutputsOverviewMode = useIsOutputsOverviewMode(),
    ownedUrlMatchers = React.useMemo(
      () =>
        isOutputsOverviewMode
          ? []
          : decorators.flatMap((item) =>
              !isOverviewDecorator(item) ||
              (item.overview.ownsUrl === undefined && item.chatPill === undefined) ||
              !isOverviewSectionEnabled(enabledSections, {
                id: `decorator:${item.id}`,
                defaultEnabled: true,
              })
                ? []
                : [item.overview.ownsUrl ?? ((url) => item.chatPill.match.test(url))]
            ),
      [decorators, enabledSections, isOutputsOverviewMode]
    );
  return {
    sortedLinks: React.useMemo(
      () =>
        sortedArtifacts && ownedUrlMatchers.length !== 0
          ? sortedArtifacts.filter((item) => {
              var url =
                (item.payload?.case === "urlArtifactPayload"
                  ? item.payload.value.url
                  : undefined) ?? getSnapshotBookmarkUrl([item], item.artifactAbsoluteUri);
              return !url || !ownedUrlMatchers.some((item) => item(url));
            })
          : sortedArtifacts,
      [sortedArtifacts, ownedUrlMatchers]
    ),
    reviewState: reviewState,
  };
}
function useSortedLinksCount({ cascadeId: cascadeId }) {
  return {
    count: useSortedOverviewLinks(cascadeId).sortedLinks?.length ?? 0,
  };
}
function Body7({ cascadeId: cascadeId, onOpened: onOpened, visibleCount: visibleCount }) {
  return (
    <OverviewLinksList cascadeId={cascadeId} onOpened={onOpened} visibleCount={visibleCount} />
  );
}
function useScopedCascadeId(cascadeId, panelScope) {
  var context = React.useContext(PanelScopeContext);
  return (panelScope = panelScope ?? context)
    ? panelScope.kind === "cascadeId"
      ? panelScope.cascadeId
      : undefined
    : cascadeId || undefined;
}
function useSideQuestionsCount(cascadeId) {
  return useSelector(
    (state) =>
      (cascadeId
        ? (getSideQuestionCascadeIds(state, cascadeId) ?? EMPTY_CASCADE_ID_LIST)
        : EMPTY_CASCADE_ID_LIST
      ).length
  );
}
function useReversedSideQuestionIds(parentCascadeId) {
  var selector = useSelector(
    (state) =>
      parentCascadeId
        ? (getSideQuestionCascadeIds(state, parentCascadeId) ?? EMPTY_CASCADE_ID_LIST)
        : EMPTY_CASCADE_ID_LIST,
    resultEqualityCheck
  );
  return React.useMemo(
    () => (selector.length === 0 ? EMPTY_CASCADE_ID_LIST : [...selector].reverse()),
    [selector]
  );
}
function useSideQuestionTitle(parentCascadeId, forkCascadeId) {
  return useSelector(
    (state) => selectSideQuestionTitle(state, parentCascadeId, forkCascadeId) ?? "Side Question"
  );
}
function useOpenSideQuestionTabIds(panelScope) {
  return useSelector((state) => {
    var pane =
      panelScope && state.sidePanelV2
        ? getSidePanelV2Pane(state.sidePanelV2, panelScope)
        : undefined;
    if (pane) {
      state = [];
      for (tab of pane.tabs) {
        pane = parseSideQuestionTabId(tab.id);
        if (pane !== undefined) state.push(pane);
      }
      var tab = state.length === 0 ? EMPTY_CASCADE_ID_LIST : state;
    } else tab = EMPTY_CASCADE_ID_LIST;
    return tab;
  }, resultEqualityCheck);
}
function useResolvedSideQuestionsCount({ cascadeId: cascadeId, panelScope: panelScope }) {
  cascadeId = useScopedCascadeId(cascadeId, panelScope);
  return {
    count: useSideQuestionsCount(cascadeId),
  };
}
function DeleteSideQuestionConfirmModal({
  onCancel: onCancel,
  onConfirm: onConfirm,
  finalFocus: finalFocus,
}) {
  var ariaDescribedBy = React.useId();
  return (
    <Modal
      isOpen
      onClose={onCancel}
      onSubmit={onConfirm}
      finalFocus={finalFocus}
      title="Delete Side Question"
      ariaDescribedBy={ariaDescribedBy}
    >
      <div>
        <p id={ariaDescribedBy} className="text-foreground opacity-80 leading-relaxed mb-3">
          Are you sure you want to delete this side question? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <Button
            size="md"
            variant="secondary"
            onClick={onCancel}
            data-testid="cancel-delete-side-question"
          >
            Cancel
          </Button>
          <Button
            size="md"
            variant="primary"
            onClick={onConfirm}
            data-autofocus="true"
            data-testid="confirm-delete-side-question"
          >
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
function useDeleteSideQuestion() {
  var dispatch = useDispatch(),
    store = useStore(),
    context = React.useContext(AgentServiceContext),
    recordError = useRecordError(),
    showNotification = useShowNotification(),
    { logEvent: logEvent } = useLogEvent();
  return React.useCallback(
    (parentCascadeId, onlyForkCascadeId, source) => {
      var summariesState = store.getState(),
        sideQuestionTitle = getTrajectorySummary(summariesState, parentCascadeId)?.annotations
          ?.sideQuestionTitles?.[onlyForkCascadeId];
      cleanupSideQuestions({
        parentCascadeId: parentCascadeId,
        state: undefined,
        onlyForkCascadeId: onlyForkCascadeId,
        summariesState: summariesState,
        dispatch: dispatch,
        deleteCascadeTrajectory: context?.deleteCascadeTrajectory,
        recordError: recordError,
        deleteErrorId: uiErrorIds.SIDE_QUESTION_DELETE_FAILED,
        onDeleted: () => {
          logEvent(analyticsEvents.SIDE_QUESTION_DELETED, {
            extra: {
              source: source,
              cascade_id: onlyForkCascadeId,
            },
          });
        },
        onDeleteFailed: (error) => {
          if (getTrajectorySummary(store.getState(), parentCascadeId)) {
            dispatch(
              applyOptimisticAnnotation({
                cascadeId: parentCascadeId,
                annotations: {
                  addSideQuestionCascadeId: onlyForkCascadeId,
                  sideQuestionTitles: sideQuestionTitle
                    ? {
                        [onlyForkCascadeId]: sideQuestionTitle,
                      }
                    : undefined,
                },
              })
            );
          }
          showNotification({
            title: "Failed to delete side question",
            message: formatErrorMessage(error),
            tag: "delete-side-question-error",
          });
        },
      });
    },
    [dispatch, store, context, recordError, showNotification, logEvent]
  );
}
export function useDeleteSideQuestionModal(parentCascadeId) {
  var deleteSideQuestion = useDeleteSideQuestion(),
    store = useStore(),
    commandsService = useCommandsService(),
    isTouchInput = useIsTouchInput(),
    [pending, setPending] = React.useState(),
    undefinedRef = React.useRef(undefined),
    requestDelete = React.useCallback(
      (forkCascadeId, source, options) => {
        if (parentCascadeId && forkCascadeId) {
          undefinedRef.current = undefined;
          setPending({
            parentCascadeId: parentCascadeId,
            forkCascadeId: forkCascadeId,
            source: source,
            closeTab: options?.closeTab,
            focusAfterDelete: options?.focusAfterDelete,
            openerDialog:
              (document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null
              )?.closest('[aria-modal="true"]') ?? null,
          });
        }
      },
      [parentCascadeId]
    ),
    handleCancel = React.useCallback(() => {
      setPending(undefined);
    }, []),
    handleConfirm = React.useCallback(() => {
      if (pending) {
        setPending(undefined);
        pending.closeTab?.();
        deleteSideQuestion(pending.parentCascadeId, pending.forkCascadeId, pending.source);
        undefinedRef.current = {
          pending: pending,
          closedSidePanel:
            pending.closeTab !== undefined &&
            !selectIsConversationPaneOpen(store.getState(), pending.parentCascadeId),
        };
      }
    }, [pending, deleteSideQuestion, store]),
    finalFocus = React.useCallback(() => {
      var deleteState = undefinedRef.current;
      if (!deleteState) return true;
      var pending = deleteState.pending;
      deleteState = deleteState.closedSidePanel;
      var focusTarget = pending.focusAfterDelete?.();
      if (focusTarget?.isConnected) return focusTarget;
      if (!deleteState && pending.openerDialog?.isConnected) return pending.openerDialog;
      if (pending.closeTab && !deleteState) return false;
      if (!isTouchInput) {
        requestAnimationFrame(() => {
          if (document.hasFocus()) {
            commandsService?.executeCommand("focusInput");
          }
        });
      }
      return false;
    }, [isTouchInput, commandsService]);
  return {
    requestDelete: requestDelete,
    confirmModal: pending ? (
      <DeleteSideQuestionConfirmModal
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        finalFocus={finalFocus}
      />
    ) : null,
  };
}
function SideQuestionsList({
  parentCascadeId: parentCascadeId,
  visibleCount: visibleCount,
  surface: surface,
  onOpened: onOpened,
}) {
  var panelScope = React.useMemo(
      () =>
        parentCascadeId
          ? {
              kind: "cascadeId",
              cascadeId: parentCascadeId,
            }
          : undefined,
      [parentCascadeId]
    ),
    reversedSideQuestionIds = useReversedSideQuestionIds(parentCascadeId),
    openSideQuestionTabIds = useOpenSideQuestionTabIds(panelScope),
    openTabIdSet = React.useMemo(() => new Set(openSideQuestionTabIds), [openSideQuestionTabIds]),
    openAuxTab = useOpenAuxTab(),
    { requestDelete: requestDelete, confirmModal: confirmModal } =
      useDeleteSideQuestionModal(parentCascadeId),
    ref = React.useRef(new Map()),
    registerRow = React.useCallback((forkCascadeId, rowElement) => {
      if (rowElement) {
        ref.current.set(forkCascadeId, rowElement);
      } else {
        ref.current.delete(forkCascadeId);
      }
    }, []),
    isNewTab = surface === "new_tab",
    handleSelect = React.useCallback(
      (cascadeId) => {
        openAuxTab(
          {
            type: "sideQuestionView",
            sideQuestionView: {
              cascadeId: cascadeId,
            },
          },
          undefined,
          {
            panelScope: panelScope,
            source: isNewTab ? "new_tab_side_questions" : "overview_panel_side_questions",
          }
        );
        onOpened?.();
      },
      [openAuxTab, panelScope, isNewTab, onOpened]
    ),
    latestRef4 = useLatestRef4(reversedSideQuestionIds),
    latestRef42 = useLatestRef4(visibleCount),
    handleDelete = React.useCallback(
      (forkCascadeId) => {
        var sideQuestionIds = latestRef4.current,
          currentVisibleCount = latestRef42.current;
        sideQuestionIds =
          currentVisibleCount === "all"
            ? sideQuestionIds
            : sideQuestionIds.slice(0, currentVisibleCount);
        currentVisibleCount = sideQuestionIds.indexOf(forkCascadeId);
        var nextFocusId =
          currentVisibleCount === -1
            ? undefined
            : (sideQuestionIds[currentVisibleCount + 1] ??
              sideQuestionIds[currentVisibleCount - 1]);
        requestDelete(forkCascadeId, isNewTab ? "new_tab" : "overview_panel", {
          focusAfterDelete: () =>
            nextFocusId === undefined ? undefined : ref.current.get(nextFocusId),
        });
      },
      [latestRef4, latestRef42, requestDelete, isNewTab]
    );
  visibleCount =
    visibleCount === "all"
      ? reversedSideQuestionIds
      : reversedSideQuestionIds.slice(0, visibleCount);
  return (
    <div className="flex flex-col gap-px">
      {visibleCount.map((forkCascadeId) => (
        <SideQuestionRow
          key={forkCascadeId}
          parentCascadeId={parentCascadeId}
          forkCascadeId={forkCascadeId}
          isOpen={openTabIdSet.has(forkCascadeId)}
          onSelect={handleSelect}
          onDelete={handleDelete}
          registerRow={registerRow}
        />
      ))}
      {confirmModal}
    </div>
  );
}
function Body8({
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: onOpened,
  visibleCount: visibleCount,
}) {
  var { surface = "overview_panel" } = React.useContext(OverviewSectionContext);
  cascadeId = useScopedCascadeId(cascadeId, panelScope);
  return (
    <SideQuestionsList
      parentCascadeId={cascadeId}
      visibleCount={visibleCount}
      surface={surface}
      onOpened={onOpened}
    />
  );
}
function useRootSubagentsState(rootSubagentIds) {
  rootSubagentIds = useSortedChildTrajectoryIds(rootSubagentIds);
  var hasActiveSubagents = useAnyCascadeRunning(rootSubagentIds),
    activeRootIds = useActiveSubagentIds(rootSubagentIds);
  return {
    rootSubagentIds: rootSubagentIds,
    activeRootIds: activeRootIds,
    hasActiveSubagents: hasActiveSubagents,
  };
}
function useRootSubagentsCounts({ cascadeId: cascadeId }) {
  var { rootSubagentIds: rootSubagentIds, activeRootIds: activeRootIds } =
    useRootSubagentsState(cascadeId);
  return {
    count: rootSubagentIds.length,
    runningCount: activeRootIds.length,
  };
}
function selectPriorityConversationIds(
  sortedChildTrajectoryIds,
  activeSubagentIds,
  selectedConversationId
) {
  if (
    sortedChildTrajectoryIds.length <= 8 ||
    (activeSubagentIds.length === 0 && !selectedConversationId)
  )
    return sortedChildTrajectoryIds.slice(0, 8);
  activeSubagentIds = new Set(activeSubagentIds);
  if (selectedConversationId) {
    activeSubagentIds.add(selectedConversationId);
  }
  selectedConversationId = [];
  var remainingIds = [];
  for (let conversationId of sortedChildTrajectoryIds) {
    if (activeSubagentIds.has(conversationId)) selectedConversationId.push(conversationId);
    else remainingIds.push(conversationId);
  }
  return selectedConversationId.length === 0
    ? sortedChildTrajectoryIds.slice(0, 8)
    : [...selectedConversationId, ...remainingIds].slice(0, 8);
}
function limitVisibleSubagents(enableBrowserSteps, limit, selectedConversationId) {
  if (enableBrowserSteps.length <= limit || !selectedConversationId)
    return enableBrowserSteps.slice(0, limit);
  var index = enableBrowserSteps.findIndex((item) => item.id === selectedConversationId);
  if (index < 0 || index < limit) return enableBrowserSteps.slice(0, limit);
  limit = enableBrowserSteps.slice(0, limit);
  for (let f = limit.length - 1; f >= 0; f--)
    if (limit[f].group !== "needsAttention" && limit[f].group !== "running") {
      limit.splice(f, 1);
      limit.push(enableBrowserSteps[index]);
      break;
    }
  return limit;
}
export function Body9({
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: onOpened,
  visibleCount: visibleCount,
  hideIdle: hideIdle,
  browserOnly: browserOnly,
  source: source2,
}) {
  var { surface = "overview_panel" } = React.useContext(OverviewSectionContext),
    context = React.useContext(ReactReduxContext),
    featureManager = useFeatureManager(),
    source = source2 ?? (surface === "new_tab" ? "new_tab_subagents" : "overview_panel_subagents"),
    openAuxTab = useOpenAuxTab();
  surface = React.useCallback(
    (subagent) => {
      if (browserOnly && subagent.subagentName === "browser" && cascadeId) {
        if (isLiveBrowserPaneEnabled(featureManager)) {
          notifyLiveBrowserConvoSelect(subagent.conversationId);
          openAuxTab(createLiveBrowserView(), undefined, {
            panelScope: panelScope,
            keepOpen: true,
            source: source,
          });
        } else {
          var store = context?.store;
          if (store) {
            let targetCascadeId =
              panelScope?.kind === "cascadeId" ? panelScope.cascadeId : cascadeId;
            if (
              (subagent = findBrowserOrAgentTabId(
                store.getState(),
                targetCascadeId,
                subagent.conversationId,
                true
              ))
            ) {
              openSidePanelAndActivateTab(store.dispatch, targetCascadeId, subagent, true);
            }
          }
        }
      } else
        openAuxTab(
          {
            type: "subagentView",
            subagentView: {
              childCascadeId: subagent.conversationId,
              title: subagent.toolSummary || subagent.subagentName,
            },
          },
          undefined,
          {
            panelScope: panelScope,
            source: source,
          }
        );
      onOpened?.();
    },
    [openAuxTab, panelScope, source, onOpened, browserOnly, cascadeId, context, featureManager]
  );
  source2 = !(!browserOnly && source2 !== "status_line_card");
  return (
    <SubagentTreeList
      cascadeId={cascadeId}
      visibleCount={visibleCount}
      hideIdle={hideIdle}
      browserOnly={browserOnly}
      enableBrowserSteps={source2}
      showAllBrowserSteps={source2}
      onSelectSubagent={surface}
    />
  );
}
function useSortedUploads(cascadeId) {
  var { sortedArtifacts: sortedArtifacts, reviewState: reviewState } = useSortedArtifacts(
    cascadeId,
    "uploaded"
  );
  return {
    sortedUploads: sortedArtifacts,
    reviewState: reviewState,
  };
}
function useSortedUploadsCount({ cascadeId: cascadeId }) {
  return {
    count: useSortedUploads(cascadeId).sortedUploads?.length ?? 0,
  };
}
function OverviewUploadsSectionBody({
  cascadeId: cascadeId,
  onOpened: onOpened,
  visibleCount: visibleCount,
}) {
  return (
    <OverviewUploadsList cascadeId={cascadeId} onOpened={onOpened} visibleCount={visibleCount} />
  );
}
function mapDecoratorOverviewSections(decorators) {
  return decorators.filter(isOverviewDecorator).map((decorator) => ({
    kind: "decorator",
    id: `decorator:${decorator.id}`,
    title: decorator.overview.header,
    defaultEnabled: true,
    decorator: decorator,
  }));
}
function buildClientOverviewSections(sections) {
  return sections.map((item) => ({
    kind: "client",
    ...item,
    Component: OVERVIEW_SECTION_COMPONENTS[item.id],
  }));
}
export function useOverviewSections(visibleSections, options) {
  options = options?.includeServerSections ?? true;
  var outputsOnly = useIsOutputsOverviewMode(),
    { enabledSections: enabledSections, setSectionEnabled: setSectionEnabled } =
      useOverviewEnabledSections(),
    accumulatedStateSections = useAccumulatedStateSections(
      !outputsOnly && options ? visibleSections : undefined
    ),
    decorators = useDecorators(),
    chiefOfStaffOverviewSections = useChiefOfStaffOverviewSections(visibleSections),
    isChiefOfStaff = chiefOfStaffOverviewSections.length > 0,
    sideQuestionView = useAuxPaneFeatureFlags().sideQuestionView,
    allSections = React.useMemo(
      () =>
        outputsOnly
          ? OUTPUTS_OVERVIEW_SECTIONS
          : [
              ...chiefOfStaffOverviewSections,
              ...mapDecoratorOverviewSections(decorators),
              ...CLIENT_OVERVIEW_SECTIONS.filter(
                (item) =>
                  (!isChiefOfStaff || item.id !== "subagents") &&
                  (sideQuestionView || item.id !== "sideQuestions")
              ),
              ...accumulatedStateSections.map((accumulatedSection) => ({
                kind: "server",
                id: accumulatedSection.key,
                title: accumulatedSection.title || accumulatedSection.key,
                defaultEnabled:
                  accumulatedSection.locations?.includes(cortexPb.RenderLocation.ABOVE_INPUT) ??
                  false,
                accumulatedSection: accumulatedSection,
              })),
            ],
      [
        outputsOnly,
        chiefOfStaffOverviewSections,
        isChiefOfStaff,
        sideQuestionView,
        decorators,
        accumulatedStateSections,
      ]
    );
  visibleSections = React.useMemo(
    () =>
      outputsOnly
        ? allSections
        : allSections.filter((item) => isOverviewSectionEnabled(enabledSections, item)),
    [outputsOnly, allSections, enabledSections]
  );
  return {
    allSections: allSections,
    visibleSections: visibleSections,
    isChiefOfStaff: isChiefOfStaff,
    outputsOnly: outputsOnly,
    enabledSections: enabledSections,
    setSectionEnabled: setSectionEnabled,
  };
}
export function OverviewSectionsList({
  sections: sections,
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: handleOpened,
}) {
  var value = React.useContext(PanelScopeContext),
    value2 = panelScope ?? value;
  value = value2?.kind === "cascadeId" ? value2.cascadeId : cascadeId;
  var context = React.useContext(BrowserPaneContext),
    {
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      openUrlInBrowserPane: openUrlInBrowserPane,
      browserPane: browserPane,
    } = useBrowserPane2(value),
    value3 = React.useMemo(() => {
      var linkWrapper = context.linkWrapper ?? LinkWrapper;
      return context.openUrlInBrowserPane
        ? {
            ...context,
            isBrowserPaneAvailable: isBrowserPaneAvailable,
            browserPane: browserPane,
            linkWrapper: linkWrapper,
            openUrlInBrowserPane: isBrowserPaneAvailable
              ? (url, targetTreeId) => openUrlInBrowserPane(url, targetTreeId ?? value2)
              : undefined,
          }
        : {
            ...context,
            linkWrapper: linkWrapper,
          };
    }, [context, isBrowserPaneAvailable, browserPane, openUrlInBrowserPane, value2]);
  if (!cascadeId || sections.length === 0) return null;
  sections = sections.map((Item) =>
    Item.kind === "decorator" ? (
      <OverviewDecoratorSection
        key={Item.id}
        module={Item.decorator}
        cascadeId={cascadeId}
        panelScope={panelScope}
        onOpened={handleOpened}
      />
    ) : Item.kind === "server" ? (
      <OverviewAccumulatedStateSection
        key={Item.id}
        section={Item.accumulatedSection}
        panelScope={panelScope}
        onOpened={handleOpened}
      />
    ) : (
      <Item.Component
        key={Item.id}
        cascadeId={cascadeId}
        panelScope={panelScope}
        onOpened={handleOpened}
      />
    )
  );
  return (
    <ConversationLocationProvider value={value}>
      <PanelScopeContext.Provider value={value2}>
        <BrowserPaneContext.Provider value={value3}>{sections}</BrowserPaneContext.Provider>
      </PanelScopeContext.Provider>
    </ConversationLocationProvider>
  );
}
export function OverviewCustomizeMenu({
  enabledSections: enabledSections,
  setSectionEnabled: setSectionEnabled,
  sections: sections,
  open: open,
  onOpenChange: onOpenChange,
  wrapperClassName = "ml-auto flex items-center -my-1 pointer-coarse:-my-2",
  triggerClassName = "h-5 w-5 rounded-md hover:bg-secondary pointer-coarse:h-7 pointer-coarse:w-7 pointer-coarse:-mr-0.5",
  iconSize = 14,
}) {
  var logClickEvent = useLogClickEvent(),
    id = useStableUuid(),
    ref = React.useRef(onOpenChange);
  React.useEffect(() => {
    ref.current = onOpenChange;
  });
  React.useEffect(() => () => ref.current?.(false), []);
  return (
    <span className={wrapperClassName}>
      <DropdownMenu open={open} onOpenChange={onOpenChange}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label="Customize Sections"
            data-testid="overview-panel-customize-trigger"
            data-tooltip-id={id}
            className={joinClassNames(
              "group flex items-center justify-center border-none bg-transparent outline-none text-muted-foreground hover:text-foreground disabled:pointer-events-none transition-colors cursor-pointer",
              triggerClassName
            )}
          >
            <SymbolIcon name="more_vert" size={iconSize} className="outline-none" />
          </button>
        </DropdownMenuTrigger>
        <CompactTooltipBaseUi id={id} place="top">
          Customize Sections
        </CompactTooltipBaseUi>
        <DropdownMenuContent side="bottom" align="end" className="bg-card">
          <DropdownMenuGroup>
            <OverlayMenuGroupLabel>Customize Sections</OverlayMenuGroupLabel>
            {sections.map((item) => (
              <OverlayMenuCheckboxItem
                key={item.id}
                checked={isOverviewSectionEnabled(enabledSections, item)}
                onCheckedChange={(checked) => {
                  logClickEvent(
                    analyticsEvents.OVERVIEW_SECTION_TOGGLE,
                    "overview_panel_customize_item",
                    {
                      extra: {
                        sectionId: item.id,
                        enabled: String(checked),
                      },
                    }
                  );
                  setSectionEnabled(item.id, checked, item.defaultEnabled);
                }}
              >
                {item.title}
              </OverlayMenuCheckboxItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </span>
  );
}
export function computeVcsDiffModeStats(vcsState, diffMode, commitDetailsMap) {
  if (diffMode?.groups.length) {
    var additions = 0,
      deletions = 0;
    for (let group of diffMode.groups) {
      if (group.type === "commit") {
        diffMode = commitDetailsMap?.[group.commitId]?.stats;
        if (!diffMode) return;
        additions += diffMode.additions;
        deletions += diffMode.deletions;
        continue;
      }
      diffMode = group.key === "branch" ? [vcsState] : [vcsState, ...(vcsState.subRepos ?? [])];
      for (let repo of diffMode) {
        a: {
          let changes;
          switch (group.key) {
            case "workingDirectory":
              changes = repo.workingDirectoryChanges;
              diffMode = repo.workingDirectoryStats;
              break;
            case "staged":
              changes = repo.stagedChanges;
              diffMode = repo.stagedStats;
              break;
            case "branch":
              changes = repo.branchChanges;
              diffMode = repo.branchStats;
              break;
            default:
              diffMode = undefined;
              break a;
          }
          diffMode =
            diffMode || changes?.length
              ? diffMode
              : {
                  additions: 0,
                  deletions: 0,
                };
        }
        if (!diffMode) return;
        additions += diffMode.additions;
        deletions += diffMode.deletions;
      }
    }
    return {
      additions: additions,
      deletions: deletions,
    };
  }
}
function useReviewDiffStats(cascadeId) {
  var workspaceUri = useCurrentWorkspaceUri(cascadeId)?.toString(),
    selector = useSelector((state) =>
      cascadeId
        ? !!getTrajectorySummary(state, cascadeId)?.trajectoryMetadata?.isBattleModeFork
        : false
    ),
    selector2 = useSelector((state) =>
      workspaceUri ? selectVcsResolvedState(state, workspaceUri, cascadeId) : undefined
    ),
    vcsUiStrategies = useVcsUiStrategies();
  return React.useMemo(() => {
    if (!selector && selector2?.status === "active") {
      var vcsState = selector2.state,
        diffMode = vcsUiStrategies.get(vcsState.vcsType)?.getDiffViewModes(vcsState).at(0);
      return (vcsState = computeVcsDiffModeStats(vcsState, diffMode)) &&
        (vcsState.additions > 0 || vcsState.deletions > 0)
        ? vcsState
        : undefined;
    }
  }, [selector, selector2, vcsUiStrategies]);
}
function OverviewReviewDiffStatsBadge({ cascadeId: cascadeId }) {
  cascadeId = useReviewDiffStats(cascadeId);
  return (
    <DiffStats
      stats={cascadeId}
      testId="overview-panel-row-review-diff-stats"
      className="text-sm"
    />
  );
}
export function OverviewPanel({
  cascadeId: cascadeId,
  panelScope: panelScope,
  onOpened: onOpened,
}) {
  var openAuxTab = useOpenAuxTab(),
    commandsService = useCommandsService(),
    featureManager = useFeatureManager(),
    { logEvent: logEvent } = useLogEvent(),
    context = React.useContext(OverviewPanelContext),
    ChiefOfStaffDashboardRow = useBuildBindings()?.conciergeCos?.ChiefOfStaffDashboardRow,
    {
      allSections: allSections,
      visibleSections: visibleSections,
      isChiefOfStaff: isChiefOfStaff,
      outputsOnly: outputsOnly,
      enabledSections: enabledSections,
      setSectionEnabled: setSectionEnabled,
    } = useOverviewSections(cascadeId),
    isCoordinator = useIsCoordinator(cascadeId);
  isCoordinator = isChiefOfStaff && !isCoordinator;
  var scrollContainerRef = React.useRef(null);
  useClaimScrollContainer(scrollContainerRef);
  var headerComponent = outputsOnly
    ? undefined
    : featureManager.get("auxPaneComponent")?.overviewPanelHeader?.Component;
  featureManager = featureManager.get("extensibility");
  var showPlugins = useObservableState(featureManager?.showUISidecars) ?? false,
    cascadeId2 = panelScope?.kind === "cascadeId" ? panelScope.cascadeId : cascadeId,
    auxPaneFeatures = useAuxPaneFeatures(cascadeId2),
    { available: available, mcpAppTools: mcpAppTools } = useAuxPaneExtensions(cascadeId2);
  featureManager = isSidePanelTabEnabled("reviewChanges", auxPaneFeatures);
  var showFiles = isSidePanelTabEnabled("fileView", auxPaneFeatures);
  auxPaneFeatures = isSidePanelTabEnabled("terminal", auxPaneFeatures);
  showPlugins = available && (showPlugins || mcpAppTools.length > 0);
  var hasTopRows = isChiefOfStaff || featureManager || showFiles || auxPaneFeatures || showPlugins,
    handleClick = React.useCallback(() => {
      logEvent("overview_panel_review_click");
      openAuxTab(
        {
          type: "reviewChanges",
          reviewChanges: {
            cascadeId: cascadeId2,
          },
        },
        undefined,
        {
          panelScope: panelScope,
          source: "overview_panel_row",
        }
      );
      onOpened?.();
    }, [logEvent, openAuxTab, cascadeId2, panelScope, onOpened]),
    handleClick2 = React.useCallback(() => {
      logEvent("overview_panel_files_click");
      openAuxTab(
        {
          type: "fileView",
          fileView: {},
        },
        undefined,
        {
          panelScope: panelScope,
          keepOpen: true,
          source: "overview_panel_row",
        }
      );
      onOpened?.();
    }, [logEvent, openAuxTab, panelScope, onOpened]),
    handleClick3 = React.useCallback(() => {
      logEvent("overview_panel_new_terminal_click");
      commandsService?.executeCommand("openNewTerminalTab");
      onOpened?.();
    }, [logEvent, commandsService, onOpened]),
    value = React.useContext(PanelScopeContext),
    value2 = panelScope ?? value,
    context2 = React.useContext(BrowserPaneContext),
    {
      isBrowserPaneAvailable: isBrowserPaneAvailable,
      openUrlInBrowserPane: openUrlInBrowserPane,
      browserPane: browserPane,
    } = useBrowserPane2(cascadeId2);
  value = React.useMemo(() => {
    var linkWrapper = context2.linkWrapper ?? LinkWrapper;
    return context2.openUrlInBrowserPane
      ? {
          ...context2,
          isBrowserPaneAvailable: isBrowserPaneAvailable,
          browserPane: browserPane,
          linkWrapper: linkWrapper,
          openUrlInBrowserPane: isBrowserPaneAvailable
            ? (url, targetTreeId) => openUrlInBrowserPane(url, targetTreeId ?? value2)
            : undefined,
        }
      : {
          ...context2,
          linkWrapper: linkWrapper,
        };
  }, [context2, isBrowserPaneAvailable, browserPane, openUrlInBrowserPane, value2]);
  return (
    <PanelScopeContext.Provider value={value2}>
      <BrowserPaneContext.Provider value={value}>
        <div data-testid="overview-panel" className="flex flex-auto w-full min-h-0 flex-col">
          {headerComponent && (
            <div
              data-testid="overview-panel-host-header"
              className="flex shrink-0 flex-col gap-px px-1 py-1 border-b border-border empty:hidden"
            >
              {React.createElement(headerComponent, {
                cascadeId: cascadeId2,
                onOpened: onOpened,
              })}
            </div>
          )}
          <div
            className={joinClassNames(
              "flex shrink-0 flex-col px-1 pt-1",
              hasTopRows ? "pb-px" : "pb-1 border-b border-border has-[+div:empty]:border-b-0"
            )}
          >
            <SectionHeader2
              label="Overview"
              trailing={
                outputsOnly ? undefined : (
                  <OverviewCustomizeMenu
                    enabledSections={enabledSections}
                    setSectionEnabled={setSectionEnabled}
                    sections={allSections}
                    open={context?.customizeOpen}
                    onOpenChange={context?.setCustomizeOpen}
                  />
                )
              }
            />
          </div>
          <VerticalScrollFade
            scrollContainerRef={scrollContainerRef}
            selectNone={false}
            className="flex-grow min-h-0 divide-y divide-border empty:hidden"
          >
            {hasTopRows && (
              <div className="flex flex-col gap-px px-1 pb-1 empty:hidden">
                {ChiefOfStaffDashboardRow &&
                  React.createElement(ChiefOfStaffDashboardRow, {
                    cascadeId: cascadeId,
                    panelScope: panelScope,
                    onOpened: onOpened,
                  })}
                {featureManager && !isCoordinator && (
                  <PanelItemRow
                    testId="overview-panel-row-review"
                    icon="difference"
                    label="Review"
                    detail={<OverviewReviewDiffStatsBadge cascadeId={cascadeId2} />}
                    onClick={handleClick}
                  />
                )}
                {showFiles && !isCoordinator && (
                  <PanelItemRow
                    testId="overview-panel-row-files"
                    icon="draft"
                    label="Files"
                    onClick={handleClick2}
                  />
                )}
                {auxPaneFeatures && (
                  <PanelItemRow
                    testId="overview-panel-row-terminal"
                    iconNode={<TerminalSquareIcon width={16} height={16} className="shrink-0" />}
                    label="Terminal"
                    onClick={handleClick3}
                  />
                )}
                {showPlugins && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild openOnHover delay={60} closeDelay={150}>
                      <PanelItemRow
                        testId="overview-panel-row-plugins"
                        icon="extension"
                        label="Plugins"
                        trailing={
                          <SymbolIcon
                            name="chevron_right"
                            size={14}
                            className="shrink-0 text-muted-foreground"
                          />
                        }
                      />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      side="left"
                      align="start"
                      className="bg-card min-w-[180px] max-h-48 overflow-y-auto scrollbar-none"
                    >
                      <PluginsSubmenuItems
                        panelScope={panelScope}
                        conversationId={cascadeId2}
                        analyticsEventName="overview_panel_open_extension_click"
                        itemClassName="!py-1.5 !text-base !rounded-lg shrink-0"
                        onItemClick={onOpened}
                      />
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            )}
            <OverviewSectionsList
              sections={visibleSections}
              cascadeId={cascadeId}
              panelScope={panelScope}
              onOpened={onOpened}
            />
          </VerticalScrollFade>
        </div>
      </BrowserPaneContext.Provider>
    </PanelScopeContext.Provider>
  );
}
function TitlebarOverviewControl() {
  var state = React.useContext(OverviewPanelContext);
  return state ? <OverviewPanelToggleControl state={state} /> : null;
}
function OverviewPanelToggleControl({ state: state }) {
  var cascadeId = state.cascadeId,
    isOutputsOverviewMode = useIsOutputsOverviewMode(),
    hasActivity = useHasSubagentNeedsAttention(cascadeId) && !isOutputsOverviewMode;
  return useIsCoordinator(cascadeId) ? null : state.presentation === "dropdown" && cascadeId ? (
    isOutputsOverviewMode && !state.hasContent ? null : (
      <BattleOverviewDropdownPopover
        cascadeId={cascadeId}
        open={state.isPanelVisible}
        setDropdownOpen={state.setDropdownOpen}
        hasActivity={hasActivity}
      />
    )
  ) : !cascadeId || (isOutputsOverviewMode && !state.hostMounted) ? null : (
    <OverviewToggleIconButton
      isOpen={state.isPanelVisible}
      hasActivity={hasActivity}
      onClick={state.togglePanel}
      aria-pressed={state.isPanelVisible}
    />
  );
}
function BattleOverviewDropdownPopover({
  cascadeId: cascadeId,
  open: open,
  setDropdownOpen: setDropdownOpen,
  hasActivity: hasActivity,
}) {
  React.useEffect(() => () => setDropdownOpen(false), [setDropdownOpen]);
  var ref = React.useRef(false),
    handleOpenChange = React.useCallback(
      (nextOpen) => {
        ref.current = false;
        setDropdownOpen(nextOpen);
      },
      [setDropdownOpen]
    ),
    handleOpened = React.useCallback(() => {
      ref.current = true;
      setDropdownOpen(false);
    }, [setDropdownOpen]),
    panelScope = React.useMemo(
      () => ({
        kind: "cascadeId",
        cascadeId: cascadeId,
      }),
      [cascadeId]
    );
  useOverviewPanelShortcut(true);
  return (
    <Popover open={open} onOpenChange={handleOpenChange} placement="bottom-end">
      <PopoverTrigger2 asChild>
        <OverviewToggleIconButton isOpen={open} hasActivity={hasActivity} />
      </PopoverTrigger2>
      <PopoverContent
        className="!p-0 !gap-0 rounded-xl shadow-xl overflow-hidden max-h-[calc(100vh-6rem)]"
        style={{
          width: 320,
        }}
        finalFocus={() => {
          var shouldRestoreFocus = !ref.current;
          ref.current = false;
          return shouldRestoreFocus;
        }}
      >
        <div data-testid="battle-overview-dropdown" className="flex min-h-0 flex-col">
          <OverviewPanel cascadeId={cascadeId} panelScope={panelScope} onOpened={handleOpened} />
        </div>
      </PopoverContent>
    </Popover>
  );
}
export function useHasSidePanelOrActiveConvo() {
  var isSidePanelOpen = useIsSidePanelOpen(),
    activeCascadeId = useActiveCascadeId();
  return isSidePanelOpen || !!activeCascadeId;
}
function UpdateButtonStyles() {
  return (
    <style>
      {
        "\n      .update-spinner {\n        border-color: rgba(59, 130, 246, 0.3) !important;\n        border-top-color: transparent !important;\n        border-bottom-color: #3b82f6 !important; /* text-blue-500 */\n      }\n      @keyframes color-pulse {\n        0%, 100% { color: #3b82f6; } /* text-blue-500 */\n        50% { color: #f59e0b; }    /* text-amber-500 */\n      }\n      @keyframes bg-color-pulse {\n        0%, 100% { background-color: var(--primary); }\n        50% { background-color: #f59e0b; }    /* text-amber-500 */\n      }\n      @keyframes nudge-bounce {\n        0%, 100% {\n          transform: translateY(-25%);\n          animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n        }\n        50% {\n          transform: translateY(0);\n          animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n        }\n      }\n      .animate-color-pulse {\n        animation: color-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n      }\n      .animate-bg-color-pulse {\n        animation: bg-color-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n      }\n      .animate-nudge-bounce {\n        animation: nudge-bounce 1s infinite;\n      }\n    "
      }
    </style>
  );
}
function TitlebarAppUpdateButton() {
  var updateService = useUpdateService(),
    updateNudge = useFeatureManager().get("titlebarComponent")?.updateNudge ?? "full",
    id = useStableUuid(),
    { updateLevel: updateLevel } = useManualUpdateNudge(),
    [updateStateType, setUpdateStateType] = React.useState(updateService.state.type);
  React.useEffect(() => {
    var disposable = updateService.onStateChange((updateState) => {
      setUpdateStateType(updateState.type);
    });
    return () => {
      disposable.dispose();
    };
  }, [updateService]);
  var buttonInfo = React.useMemo(() => {
      var label = getUpdateButtonLabel(updateStateType),
        state = getUpdateButtonState(updateStateType),
        isClickable = ["actionable", "display"].includes(state);
      return {
        label: label,
        state: state,
        isClickable: isClickable,
      };
    }, [updateStateType]),
    isLoading = buttonInfo.state === "loading",
    [isExpanded, setIsExpanded] = React.useState(false);
  React.useEffect(() => {
    if (isLoading) {
      setIsExpanded(false);
      return () => {};
    }
    if (updateLevel === 3) {
      let timeoutId = setTimeout(() => {
        setIsExpanded(true);
      }, 1e3);
      return () => {
        clearTimeout(timeoutId);
      };
    }
    if (updateLevel === 4) {
      setIsExpanded(true);
      let intervalId = setInterval(() => {
        setIsExpanded((prev) => !prev);
      }, 6e3);
      return () => {
        clearInterval(intervalId);
      };
    }
    setIsExpanded(false);
    return () => {};
  }, [updateLevel, isLoading]);
  if (!buttonInfo.label) return null;
  var shouldBounce = updateLevel === 4 && !isLoading;
  if (updateNudge === "compact") {
    let className = (updateNudge = updateLevel === 1 || updateLevel === 2)
      ? joinClassNames(
          "group cursor-pointer flex items-center justify-center w-7 h-7 hover:bg-secondary rounded-lg transition-[background-color]",
          !buttonInfo.isClickable && "opacity-50 pointer-events-none"
        )
      : `transition-all duration-[3000ms] ease-in-out overflow-hidden flex items-center whitespace-nowrap cursor-pointer hover:bg-primary/90 text-[11px] font-medium h-6 ${isExpanded ? `pl-2.5 pr-2 rounded-full text-primary-foreground w-[150px] ${updateLevel >= 3 && !isLoading ? "animate-bg-color-pulse" : "bg-primary"}` : `w-6 justify-center rounded-[6px] bg-transparent hover:bg-secondary ${updateLevel >= 2 && !isLoading ? "animate-color-pulse" : "text-blue-500"}`}`;
    updateNudge = (
      <div
        role="button"
        data-testid="app-update-button"
        data-tooltip-id={id}
        className={className}
        onClick={() => {
          if (buttonInfo.isClickable) {
            triggerUpdateAction(updateService, updateStateType);
          }
        }}
      >
        {isExpanded && !updateNudge ? (
          <>
            <span>{isLoading ? "Updating\u2026" : buttonInfo.label}</span>
            {isLoading ? (
              <LoadingSpinner size={8} className="border-primary-foreground" />
            ) : (
              <span className="ml-0.5 group-hover:translate-x-1 transition-transform inline-block">
                <SymbolIcon name="arrow_forward" size={14} />
              </span>
            )}
          </>
        ) : isLoading ? (
          <LoadingSpinner size={8} className="update-spinner" />
        ) : (
          <UpgradeIcon2
            width={16}
            height={16}
            className={
              updateNudge
                ? `${updateLevel === 2 ? "animate-color-pulse" : "text-blue-500"} group-hover:text-blue-600 transition-colors`
                : ""
            }
          />
        )}
      </div>
    );
    return (
      <>
        <UpdateButtonStyles />
        {shouldBounce ? (
          <div className="animate-nudge-bounce flex items-center">{updateNudge}</div>
        ) : (
          updateNudge
        )}
        <CompactTooltipBaseUi id={id} delayShow={300} place="bottom">
          {buttonInfo.label}
        </CompactTooltipBaseUi>
      </>
    );
  }
  id = joinClassNames(
    "px-3 py-[0.25rem] transition-all rounded-full ml-1 group font-medium text-[11px] flex items-center whitespace-nowrap gap-1",
    buttonInfo.isClickable
      ? isLoading
        ? "bg-secondary text-secondary-foreground cursor-default"
        : updateLevel >= 2
          ? "animate-bg-color-pulse text-primary-foreground cursor-pointer"
          : "bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90"
      : "bg-secondary text-secondary-foreground cursor-default"
  );
  id = (
    <div
      role="button"
      data-testid="app-update-button"
      className={id}
      onClick={() => {
        if (buttonInfo.isClickable && !isLoading) {
          triggerUpdateAction(updateService, updateStateType);
        }
      }}
    >
      <span>{buttonInfo.label}</span>
      {isLoading ? (
        <LoadingSpinner size={8} className="border-secondary-foreground" />
      ) : (
        <span className="ml-0.5 group-hover:translate-x-1 transition-transform inline-block">
          {"\u2192"}
        </span>
      )}
    </div>
  );
  return (
    <>
      <UpdateButtonStyles />
      {shouldBounce ? <div className="animate-nudge-bounce flex items-center">{id}</div> : id}
    </>
  );
}
function TitlebarExtensionNavButtons({ hubUrl: hubUrl }) {
  var featureManager = useFeatureManager(),
    titlebarComponent = featureManager.get("titlebarComponent"),
    promoteNavigationToHeader = titlebarComponent?.promoteNavigationToHeader ?? false,
    openInHubIcon = titlebarComponent?.openInHubIcon,
    navigateHome = useNavigateHome(),
    customOpenNewConversation = useCustomOpenNewConversation(),
    currentProjectId = useCurrentProjectId(),
    { logEvent: logEvent } = useLogEvent(),
    dataTooltipId = useStableUuid(),
    id = useStableUuid(),
    handleClick = React.useCallback(() => {
      logEvent("open_in_hub_click");
      if (hubUrl) {
        var windowNavigationFeature = featureManager.get("windowNavigationFeature");
        if (windowNavigationFeature) {
          windowNavigationFeature.openExternalUrl(hubUrl);
        } else {
          windowOpen(window, sanitizeUrl(hubUrl), "_blank");
        }
      }
    }, [hubUrl, logEvent, featureManager]);
  return promoteNavigationToHeader ? (
    <>
      <HeaderButtonIcon
        iconName="add"
        onClick={() => {
          if (customOpenNewConversation) {
            customOpenNewConversation(currentProjectId);
          } else {
            navigateHome(currentProjectId);
          }
        }}
        dataTestId="extension-new-conversation"
        dataTooltipId={dataTooltipId}
        aria-label="New Conversation"
      />
      <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
        New Conversation
      </CompactTooltipBaseUi>
      {titlebarComponent?.showOpenInHub && openInHubIcon && (
        <>
          <HeaderButtonIcon
            iconName={openInHubIcon}
            onClick={handleClick}
            dataTestId="extension-open-in-hub"
            dataTooltipId={id}
          />
          <CompactTooltipBaseUi id={id} delayShow={300} place="bottom">
            Open in Hub
          </CompactTooltipBaseUi>
        </>
      )}
    </>
  ) : null;
}
function ConfirmUpdateModal({ isOpen: isOpen, onClose: onClose, onConfirm: onConfirm }) {
  var selector = useSelector(selectActiveTrajectoryTitles),
    enabled = useFeatureManager().get("resumeConversationsFromRestart")?.enabled ?? false;
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={onConfirm}
      title="Update Available"
      className="rounded-lg max-w-md"
    >
      <div>
        <div className="flex items-start gap-3 mb-4">
          {!enabled && (
            <SymbolIcon name="warning" size={20} className="text-gold shrink-0 mt-0.5" />
          )}
          <div className="text-foreground leading-relaxed">
            <p className="opacity-80">
              {selector.length > 1
                ? enabled
                  ? `You have ${selector.length} conversations in progress. Updating will interrupt them, and they will automatically resume once the update completes.`
                  : `You have ${selector.length} conversations in progress. Updating will cancel them and you'll need to manually restart them.`
                : selector.length === 1
                  ? enabled
                    ? "You have a conversation in progress. Updating will interrupt it, and it will automatically resume once the update completes."
                    : "You have a conversation in progress. Updating will cancel it and you'll need to manually restart it."
                  : "Updating will restart the server and apply the latest changes."}
            </p>
            {selector.length > 0 && (
              <div className="mt-3 bg-background/50 border border-border/50 rounded p-2 max-h-40 overflow-y-auto">
                <span className="text-sm font-semibold opacity-70 block mb-1">
                  {"Active Tasks & Conversations:"}
                </span>
                <ul className="space-y-1">
                  {selector.map((item) => (
                    <li
                      key={item.cascadeId}
                      className="text-sm text-muted-foreground truncate max-w-[340px]"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-5">
          <Button size="md" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button size="md" variant="primary" onClick={onConfirm} data-autofocus="true">
            {selector.length > 0 ? "Update Anyway" : "Update"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
function ManualUpdateNudgeButton() {
  var {
      shouldShow: shouldShow,
      isUpdating = false,
      showFallbackInstructions = false,
      dismissFallbackInstructions: dismissFallbackInstructions,
      updateLevel: updateLevel,
      currentVersion: currentVersion,
      fallbackInstructionsComponent: fallbackInstructionsComponent,
      onUpdate: onUpdate,
    } = useManualUpdateNudge(),
    { logEvent: logEvent } = useLogEvent(),
    updateNudgeMode = useFeatureManager().get("titlebarComponent")?.updateNudge ?? "full",
    id = useStableUuid(),
    selector = useSelector(selectHasActiveAgents),
    [isLocalUpdating, setIsLocalUpdating] = React.useState(false),
    isUpdateInProgress = isLocalUpdating || isUpdating,
    [showFallbackModal, setShowFallbackModal] = React.useState(false),
    isOpen = showFallbackModal || showFallbackInstructions,
    [isOpen2, setIsOpen2] = React.useState(false),
    [isExpanded, setIsExpanded] = React.useState(false),
    updateService = useUpdateService(),
    [updateStateType, setUpdateStateType] = React.useState(updateService.state.type);
  React.useEffect(() => {
    var subscription = updateService.onStateChange((state) => {
      setUpdateStateType(state.type);
    });
    return () => {
      subscription.dispose();
    };
  }, [updateService]);
  var className =
    updateStateType !== "idle" &&
    updateStateType !== "uninitialized" &&
    updateStateType !== "disabled";
  React.useEffect(() => {
    if (!shouldShow || isUpdateInProgress) {
      setIsExpanded(false);
      return () => {};
    }
    if (updateLevel === 3) {
      let timeoutId = setTimeout(() => {
        setIsExpanded(true);
      }, 1e3);
      return () => {
        clearTimeout(timeoutId);
      };
    }
    if (updateLevel === 4) {
      setIsExpanded(true);
      let intervalId = setInterval(() => {
        setIsExpanded((prev) => !prev);
      }, 6e3);
      return () => {
        clearInterval(intervalId);
      };
    }
    setIsExpanded(false);
    return () => {};
  }, [shouldShow, updateLevel, isUpdateInProgress]);
  var logUpdateAction = React.useCallback(
      (action) => {
        logEvent(analyticsEvents.MANUAL_UPDATE_BUTTON, {
          extra: {
            action: action,
            current_version: currentVersion ?? "",
            urgency_level: String(updateLevel ?? 0),
          },
        });
      },
      [logEvent, currentVersion, updateLevel]
    ),
    triggerUpdate = React.useCallback(async () => {
      if (onUpdate) {
        setIsLocalUpdating(true);
        try {
          await onUpdate();
        } catch {
          undefined;
          logUpdateAction("fallback_modal_shown");
          setShowFallbackModal(true);
        } finally {
          setIsLocalUpdating(false);
        }
      } else {
        logUpdateAction("fallback_modal_shown");
        setShowFallbackModal(true);
      }
    }, [onUpdate, logUpdateAction]),
    handleClick = React.useCallback(async () => {
      if (!isUpdateInProgress) {
        logUpdateAction("click");
        if (selector && onUpdate) {
          setIsOpen2(true);
        } else {
          await triggerUpdate();
        }
      }
    }, [selector, onUpdate, triggerUpdate, isUpdateInProgress, logUpdateAction]),
    handleConfirm = React.useCallback(() => {
      setIsOpen2(false);
      if (!isUpdateInProgress) {
        logUpdateAction("confirm_active_conversations");
        triggerUpdate();
      }
    }, [triggerUpdate, isUpdateInProgress, logUpdateAction]);
  if (
    (!shouldShow && !isUpdateInProgress && !isOpen) ||
    !fallbackInstructionsComponent ||
    className
  )
    return null;
  className = updateLevel === 4 && !isUpdateInProgress;
  if (updateNudgeMode === "compact") {
    updateNudgeMode = updateLevel === 1 || updateLevel === 2;
    updateNudgeMode = (
      <div
        role="button"
        data-testid="manual-update-button"
        data-tooltip-id={id}
        className={
          updateNudgeMode
            ? "group cursor-pointer flex items-center justify-center w-7 h-7 hover:bg-secondary rounded-lg transition-[background-color]"
            : `transition-all duration-[3000ms] ease-in-out overflow-hidden flex items-center whitespace-nowrap cursor-pointer hover:bg-primary/90 text-[11px] font-medium h-6 ${isExpanded ? `pl-2.5 pr-2 rounded-full text-primary-foreground w-[150px] ${updateLevel >= 3 && !isUpdateInProgress ? "animate-bg-color-pulse" : "bg-primary"}` : `w-6 justify-center rounded-[6px] bg-transparent hover:bg-secondary ${updateLevel >= 2 && !isUpdateInProgress ? "animate-color-pulse" : "text-blue-500"}`}`
        }
        onClick={handleClick}
      >
        {isExpanded && !updateNudgeMode ? (
          <>
            <span>{isUpdateInProgress ? "Updating\u2026" : "Update Available"}</span>
            {isUpdateInProgress ? (
              <LoadingSpinner size={8} className="border-primary-foreground" />
            ) : (
              <span className="ml-0.5 group-hover:translate-x-1 transition-transform inline-block">
                <SymbolIcon name="arrow_forward" size={14} />
              </span>
            )}
          </>
        ) : isUpdateInProgress ? (
          <LoadingSpinner size={8} className="update-spinner" />
        ) : (
          <UpgradeIcon2
            width={16}
            height={16}
            className={
              updateNudgeMode
                ? `${updateLevel === 2 ? "animate-color-pulse" : "text-blue-500"} group-hover:text-blue-600 transition-colors`
                : ""
            }
          />
        )}
      </div>
    );
    return (
      <>
        <ManualUpdateNudgeStyles />
        {className ? (
          <div className="animate-nudge-bounce flex items-center">{updateNudgeMode}</div>
        ) : (
          updateNudgeMode
        )}
        <CompactTooltipBaseUi id={id} delayShow={300} place="bottom">
          {isUpdateInProgress ? "Updating\u2026" : "Update Available"}
        </CompactTooltipBaseUi>
        <ConfirmUpdateModal
          isOpen={isOpen2}
          onClose={() => {
            setIsOpen2(false);
          }}
          onConfirm={handleConfirm}
        />
        <Modal
          isOpen={isOpen}
          onClose={() => {
            setShowFallbackModal(false);
            dismissFallbackInstructions?.();
          }}
          title="Update Available"
          className="bg-background rounded-lg"
          innerContentClassName="pb-2"
        >
          {React.createElement(fallbackInstructionsComponent, null)}
        </Modal>
      </>
    );
  }
  id = isUpdateInProgress ? "Updating\u2026" : "Update Available";
  className = joinClassNames(
    "update-nudge update-nudge-pill ml-1 h-6 rounded-full flex items-center justify-center whitespace-nowrap font-medium text-[11px] outline-none",
    isUpdateInProgress
      ? "bg-secondary text-secondary-foreground cursor-default"
      : "bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90"
  );
  id = (
    <div
      role="button"
      tabIndex={0}
      aria-label={id}
      data-testid="manual-update-button"
      className={className}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }}
    >
      <span className="update-nudge-label" aria-hidden="true">
        <span className="update-nudge-label-text">{id}</span>
      </span>
      <span className="update-nudge-icon flex items-center justify-center w-4 h-4 shrink-0">
        {isUpdateInProgress ? (
          <LoadingSpinner size={8} className="border-secondary-foreground" />
        ) : (
          <SymbolIcon name="deployed_code_update" size={16} />
        )}
      </span>
    </div>
  );
  return (
    <>
      <ManualUpdateNudgeStyles />
      {id}
      <ConfirmUpdateModal
        isOpen={isOpen2}
        onClose={() => {
          setIsOpen2(false);
        }}
        onConfirm={handleConfirm}
      />
      <Modal
        isOpen={isOpen}
        onClose={() => {
          setShowFallbackModal(false);
          dismissFallbackInstructions?.();
        }}
        title="Update Available"
        className="bg-background rounded-lg"
        innerContentClassName="pb-2"
      >
        {React.createElement(fallbackInstructionsComponent, null)}
      </Modal>
    </>
  );
}
function ManualUpdateNudgeStyles() {
  return (
    <style>
      {
        "\n      @keyframes color-pulse {\n        0%, 100% { color: #3b82f6; } /* text-blue-500 */\n        50% { color: #f59e0b; }    /* text-amber-500 */\n      }\n      @keyframes bg-color-pulse {\n        0%, 100% { background-color: var(--primary); }\n        50% { background-color: #f59e0b; }    /* text-amber-500 */\n      }\n      @keyframes nudge-bounce {\n        0%, 100% {\n          transform: translateY(-25%);\n          animation-timing-function: cubic-bezier(0.8, 0, 1, 1);\n        }\n        50% {\n          transform: translateY(0);\n          animation-timing-function: cubic-bezier(0, 0, 0.2, 1);\n        }\n      }\n      .animate-color-pulse {\n        animation: color-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n      }\n      .animate-bg-color-pulse {\n        animation: bg-color-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;\n      }\n      .animate-nudge-bounce {\n        animation: nudge-bounce 1s infinite;\n      }\n      /* Color shifts on the same clock as the pill collapse, instead of\n         Tailwind's 150ms transition-colors, so the motion reads as one. */\n      .update-nudge {\n        transition:\n          background-color 220ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1)),\n          color 220ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1)),\n          padding 220ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1)),\n          gap 220ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1));\n      }\n      /* Pill padding is measured from the text's ink on the left to the\n         icon's ink on the right (the \"U\" carries ~0.75px of side bearing),\n         so both ends read the same: ~9.7px each. */\n      .update-nudge-pill {\n        padding-left: 9px;\n        padding-right: 8.5px;\n        gap: 4px;\n      }\n      /* Grid track collapses the label to 0px while padding shrinks to 4px\n         around the 16px icon, landing on an exact 24px circle. */\n      .update-nudge-label {\n        display: grid;\n        grid-template-columns: 1fr;\n        align-items: center;\n        opacity: 1;\n        transition:\n          grid-template-columns 220ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1)),\n          opacity 180ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1)) 40ms;\n      }\n      /* Trim the line box to cap height and baseline so flex centring puts\n         the capitals on the pill's vertical centre, whatever the font's\n         ascent and descent are (SF on macOS, other system fonts elsewhere).\n         overflow-x: clip (not overflow: hidden) clips horizontally during\n         collapse without slicing descenders below the trimmed baseline. */\n      .update-nudge-label-text {\n        min-width: 0;\n        overflow-x: clip;\n        overflow-y: visible;\n        line-height: 1;\n        text-box: trim-both cap alphabetic;\n      }\n      @supports not (text-box: trim-both cap alphabetic) {\n        .update-nudge-label-text {\n          transform: translateY(1px);\n        }\n      }\n      @container titlebar (width < 700px) {\n        .update-nudge-pill {\n          padding-left: 4px;\n          padding-right: 4px;\n          gap: 0px;\n        }\n        .update-nudge-label {\n          grid-template-columns: 0fr;\n          opacity: 0;\n          transition:\n            grid-template-columns 220ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1)),\n            opacity 140ms var(--ease-expo-out, cubic-bezier(0.16, 1, 0.3, 1));\n        }\n      }\n      /* deployed_code_update's ink sits low and to the right inside its 16px\n         box (the badge is bottom-right). Re-centre the ink. */\n      .update-nudge-icon {\n        transform: translate(-0.5px, -0.5px);\n      }\n      @media (prefers-reduced-motion: reduce) {\n        .update-nudge,\n        .update-nudge-label {\n          transition: none;\n        }\n      }\n      .update-spinner {\n        border-color: rgba(59, 130, 246, 0.3) !important;\n        border-top-color: transparent !important;\n        border-bottom-color: #3b82f6 !important; /* text-blue-500 */\n      }\n    "
      }
    </style>
  );
}
function useAvailableIdeWorkspaces() {
  useSyncProjectUnavailableFolders();
  var currentProjectId = useCurrentProjectId(),
    normalizedProjectId = React.useMemo(
      () => (currentProjectId ? currentProjectId : undefined),
      [currentProjectId]
    ),
    currentProjectResources = useCurrentProjectResources(),
    folderUris = React.useMemo(
      () => getFolderUrisFromResources(currentProjectResources),
      [currentProjectResources]
    ),
    selectedEnvironmentId = useSelectedEnvironmentId(normalizedProjectId),
    projectUnavailableFolders = useProjectUnavailableFolders(
      normalizedProjectId,
      selectedEnvironmentId
    );
  return React.useMemo(
    () => folderUris.filter((item) => !projectUnavailableFolders.includes(item)),
    [folderUris, projectUnavailableFolders]
  );
}
function useIdeInstallStatus() {
  var [installStatus, setInstallStatus] = React.useState("loading"),
    checkInstallStatus = React.useCallback(async () => {
      if (window.ide?.isInstalled)
        try {
          let isInstalled = await window.ide.isInstalled();
          setInstallStatus(isInstalled ? "installed" : "not-installed");
        } catch {
          undefined;
          setInstallStatus("not-installed");
        }
      else setInstallStatus("installed");
    }, []);
  React.useEffect(() => {
    checkInstallStatus();
  }, [checkInstallStatus]);
  React.useEffect(() => {
    if (installStatus !== "installed") {
      var handleFocus = () => {
        checkInstallStatus();
      };
      window.addEventListener("focus", handleFocus);
      return () => {
        window.removeEventListener("focus", handleFocus);
      };
    }
  }, [installStatus, checkInstallStatus]);
  return installStatus;
}
function TitlebarOpenIdeButton({ showOpenIde: showOpenIde, onOpenInIde: onOpenInIde }) {
  var availableIdeWorkspaces = useAvailableIdeWorkspaces(),
    ideInstallStatus = useIdeInstallStatus(),
    id = useStableUuid();
  if (!showOpenIde || ideInstallStatus !== "installed") return null;
  if (availableIdeWorkspaces.length === 0)
    return (
      <>
        <OpenEditorButtonBase
          onClick={() => {
            onOpenInIde();
          }}
          data-testid="open-editor-empty"
          data-tooltip-id={id}
        >
          Open IDE
        </OpenEditorButtonBase>
        <CompactTooltipBaseUi id={id} delayShow={300} place="bottom-end">
          Open Antigravity IDE
        </CompactTooltipBaseUi>
      </>
    );
  if (availableIdeWorkspaces.length === 1) {
    let workspaceUri = availableIdeWorkspaces[0];
    return (
      <>
        <OpenEditorButtonBase
          onClick={() => {
            onOpenInIde(workspaceUri);
          }}
          data-testid="open-editor-single"
          data-tooltip-id={id}
        >
          Open IDE
        </OpenEditorButtonBase>
        <CompactTooltipBaseUi id={id} delayShow={300} place="bottom-end">
          Open in Antigravity IDE
        </CompactTooltipBaseUi>
      </>
    );
  }
  return (
    <>
      <Select>
        <SelectTrigger asChild>
          <OpenEditorButtonBase data-testid="open-editor-multi" data-tooltip-id={id}>
            <span>Open IDE</span>
            <SymbolIcon name="keyboard_arrow_down" size={14} />
          </OpenEditorButtonBase>
        </SelectTrigger>
        <SelectContent placement="bottom-end" className="min-w-[180px]">
          {availableIdeWorkspaces.map((value) => (
            <SelectItem
              key={value}
              value={value}
              onSelect={() => {
                onOpenInIde(value);
              }}
            >
              {getPathBasename(value)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <CompactTooltipBaseUi id={id} delayShow={300} place="bottom-end">
        Open in Antigravity IDE
      </CompactTooltipBaseUi>
    </>
  );
}
function handleGridRadioKeyDown(event, columnCount) {
  var buttons = Array.from(event.currentTarget.querySelectorAll("button")),
    currentIndex = buttons.indexOf(event.target);
  columnCount = {
    ArrowLeft: currentIndex - 1,
    ArrowRight: currentIndex + 1,
    ArrowUp: currentIndex - columnCount,
    ArrowDown: currentIndex + columnCount,
    Home: 0,
    End: buttons.length - 1,
  };
  if ((buttons = currentIndex < 0 ? undefined : buttons[columnCount[event.key]])) {
    event.preventDefault();
    buttons.focus();
    buttons.click();
  }
}
function createEnterSubmitHandler(onSubmit) {
  return (event) => {
    if (!(
      event.key !== "Enter" ||
      event.shiftKey ||
      event.nativeEvent.isComposing ||
      event.keyCode === 229
    )) {
      event.preventDefault();
      onSubmit();
    }
  };
}
function CoordinatorIconColorPicker({
  icon: icon,
  color: color,
  onIconChange: onIconChange,
  onColorChange: onColorChange,
}) {
  var ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef(null),
    focusableIconId = COORDINATOR_ICON_OPTIONS.some((item) => item.id === icon)
      ? icon
      : COORDINATOR_ICON_OPTIONS[0].id,
    focusableColorId = COORDINATOR_COLOR_OPTIONS.some((item) => item.id === color)
      ? color
      : COORDINATOR_COLOR_OPTIONS[0].id;
  return (
    <Popover
      placement="bottom-start"
      onOpenChange={(isOpen) => {
        var activeElement = document.activeElement;
        if (!(
          isOpen ||
          (!ref2.current?.contains(activeElement) && !ref3.current?.contains(activeElement))
        )) {
          ref.current?.focus();
        }
      }}
    >
      <PopoverTrigger2 asChild>
        <button
          ref={ref}
          type="button"
          aria-label="Choose icon and color"
          data-testid="coordinator-icon-picker"
          className={joinClassNames(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border hover:bg-secondary",
            getAgentBadgeStyle({
              color: color,
            }).colorClass
          )}
        >
          <SymbolIcon name={icon} size={18} />
        </button>
      </PopoverTrigger2>
      <PopoverContent className="flex flex-col gap-2 p-2">
        <div
          ref={ref2}
          role="radiogroup"
          aria-label="Icon"
          className="grid grid-cols-8 justify-items-center gap-1"
          onKeyDown={(event) => {
            handleGridRadioKeyDown(event, 8);
          }}
        >
          {COORDINATOR_ICON_OPTIONS.map(({ id: id, label: label }) => (
            <button
              key={id}
              type="button"
              data-testid={`coordinator-icon-option-${id}`}
              data-selected={icon === id}
              role="radio"
              aria-label={label}
              aria-checked={icon === id}
              tabIndex={id === focusableIconId ? 0 : -1}
              onClick={() => onIconChange(id)}
              className={joinClassNames(
                "flex h-8 w-8 items-center justify-center rounded transition-colors",
                icon === id
                  ? "bg-primary/15 text-primary border border-primary/50"
                  : "text-foreground/80 hover:bg-secondary hover:text-foreground border border-transparent"
              )}
            >
              <SymbolIcon name={id} size={18} />
            </button>
          ))}
        </div>
        <div
          ref={ref3}
          role="radiogroup"
          aria-label="Color"
          className="grid grid-cols-8 justify-items-center gap-1 pb-1 pointer-coarse:pt-2 pointer-coarse:pb-3"
          onKeyDown={(event) => {
            handleGridRadioKeyDown(event, 1);
          }}
        >
          {COORDINATOR_COLOR_OPTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`coordinator-color-option-${item.id}`}
              data-selected={color === item.id}
              role="radio"
              aria-label={item.label}
              aria-checked={color === item.id}
              tabIndex={item.id === focusableColorId ? 0 : -1}
              onClick={() => onColorChange(item.id)}
              className={joinClassNames(
                "relative flex size-5 pointer-coarse:size-7 items-center justify-center rounded-full transition-transform",
                item.bg,
                color === item.id ? "ring-2 ring-primary ring-offset-1" : "hover:scale-105"
              )}
            >
              {color === item.id && (
                <SymbolIcon name="check" size={12} className="text-white drop-shadow-sm" />
              )}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
export function NewCoordinatorModal({ isOpen: isOpen, onClose: onClose, onCreated: onCreated }) {
  var [value, setValue] = React.useState(""),
    [value2, setValue2] = React.useState(""),
    [icon, handleIconChange] = React.useState("smart_toy"),
    [color, handleColorChange] = React.useState("blue"),
    [value3, setValue3] = React.useState("google3"),
    htmlFor = React.useId(),
    id = React.useId(),
    ariaLabelledBy = React.useId(),
    [disabled, setDisabled] = React.useState(false),
    ref2 = React.useRef(false),
    ref = React.useRef(null),
    [errorMessage, setErrorMessage] = React.useState(),
    recordError = useRecordError(),
    startCoordinator = useFeatureManager().get("coordinatorAgents")?.startCoordinator,
    handleClick = React.useCallback(async () => {
      let name = value.trim();
      if (name && startCoordinator && !ref2.current) {
        ref2.current = true;
        setDisabled(true);
        setErrorMessage(undefined);
        try {
          let coordinatorConfig = {
              name: name,
              goal: value2.trim(),
              icon: icon,
              color: color,
              resources: value3 === "none" ? [] : [value3],
            },
            result = await startCoordinator(coordinatorConfig),
            conversationId = result.conversationId;
          result.ready?.catch((error) => {
            recordError(uiErrorIds.CONVERSATION_START_FAILED, error);
          });
          if (conversationId && onCreated) {
            onCreated(conversationId);
          }
          onClose();
        } catch (error) {
          undefined;
          recordError(uiErrorIds.CONVERSATION_START_FAILED, error);
          setErrorMessage("Couldn't create the coordinator. Try again.");
        } finally {
          ref2.current = false;
          setDisabled(false);
        }
      }
    }, [value, value2, icon, color, value3, startCoordinator, onCreated, onClose, recordError]);
  return (
    <Modal
      isOpen={isOpen}
      onClose={disabled ? undefined : onClose}
      title="New Coordinator"
      initialFocus={ref}
      className="max-w-md"
    >
      <div className="flex flex-col gap-4 p-1">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
            Name
          </label>
          <div className="flex items-center gap-2">
            <CoordinatorIconColorPicker
              icon={icon}
              color={color}
              onIconChange={handleIconChange}
              onColorChange={handleColorChange}
            />
            <input
              ref={ref}
              id={htmlFor}
              data-testid="coordinator-name-input"
              type="text"
              maxLength={160}
              value={value}
              placeholder="e.g. Release helper"
              aria-label="Coordinator name"
              className={joinClassNames(
                "min-w-0 flex-1",
                "rounded-md border border-border bg-background px-2.5 py-1.5 text-base text-foreground outline-none"
              )}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={createEnterSubmitHandler(handleClick)}
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id} className="text-sm font-medium text-foreground">
            Goal
          </label>
          <textarea
            id={id}
            data-testid="coordinator-goal-input"
            rows={3}
            value={value2}
            placeholder="What should this coordinator accomplish?"
            aria-label="Coordinator goal"
            className={joinClassNames(
              "w-full resize-none",
              "rounded-md border border-border bg-background px-2.5 py-1.5 text-base text-foreground outline-none"
            )}
            onChange={(event) => setValue2(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label id={ariaLabelledBy} className="text-sm font-medium text-foreground">
            Resources
          </label>
          <Select
            value={value3}
            onValueChange={(selectedResource) => {
              setValue3(selectedResource);
            }}
            ariaLabelledBy={ariaLabelledBy}
          >
            <SelectTrigger
              className={joinClassNames(
                "rounded-md border border-border bg-background px-2.5 py-1.5 text-base text-foreground outline-none",
                "!px-2.5 !py-1.5"
              )}
            >
              <SelectDisplayValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(COORDINATOR_RESOURCE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {errorMessage && (
          <p role="alert" className="text-xs text-destructive">
            {errorMessage}
          </p>
        )}
        <div className="flex justify-end gap-2 pt-2 border-t border-border">
          <Button variant="ghost" size="md" disabled={disabled} onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            data-testid="create-coordinator-submit"
            disabled={!value.trim() || disabled}
            onClick={handleClick}
          >
            Create Coordinator
          </Button>
        </div>
      </div>
    </Modal>
  );
}
function CoordinatorSettingsModal({
  cascadeId: cascadeId,
  initial: initial,
  onRename: onRename,
  onClose: onClose,
}) {
  var [value, setValue] = React.useState(initial.name),
    [icon, handleIconChange] = React.useState(initial.icon),
    [color, handleColorChange] = React.useState(initial.color ?? "blue"),
    [isSaving, setIsSaving] = React.useState(false),
    ref2 = React.useRef(false),
    ref = React.useRef(null),
    htmlFor = React.useId(),
    [errorMessage, setErrorMessage] = React.useState(),
    saveSettings = useFeatureManager().get("coordinatorAgents")?.saveSettings,
    handleSave = async () => {
      if (value.trim() && saveSettings && !ref2.current) {
        ref2.current = true;
        setIsSaving(true);
        setErrorMessage(undefined);
        try {
          if (value.trim() !== initial.name) {
            await onRename(value.trim());
          }
          await saveSettings(cascadeId, {
            name: value.trim(),
            icon: icon,
            color: color,
          });
          onClose();
        } catch (error) {
          undefined;
          setErrorMessage(error instanceof Error ? error.message : String(error));
          ref2.current = false;
          setIsSaving(false);
        }
      }
    };
  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Coordinator settings"
      initialFocus={ref}
      className="max-w-md"
    >
      <div className="flex flex-col gap-4 p-1">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
            Name
          </label>
          <div className="flex items-center gap-2">
            <CoordinatorIconColorPicker
              icon={icon}
              color={color}
              onIconChange={handleIconChange}
              onColorChange={handleColorChange}
            />
            <input
              ref={ref}
              id={htmlFor}
              data-testid="coordinator-settings-name"
              type="text"
              maxLength={160}
              value={value}
              aria-label="Coordinator name"
              className={joinClassNames(
                "min-w-0 flex-1",
                "rounded-md border border-border bg-background px-2.5 py-1.5 text-base text-foreground outline-none"
              )}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={createEnterSubmitHandler(handleSave)}
            />
          </div>
        </div>
        {errorMessage && (
          <div
            role="alert"
            data-testid="coordinator-settings-error"
            className="text-xs text-destructive"
          >
            {errorMessage}
          </div>
        )}
        <div className="flex justify-end gap-2 pt-2 border-t border-border">
          <Button variant="ghost" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            data-testid="coordinator-settings-save"
            disabled={!value.trim() || isSaving}
            onClick={() => void handleSave()}
          >
            Save
          </Button>
        </div>
      </div>
    </Modal>
  );
}
function useRemoteConversationLink(cascadeId) {
  var userEmail = useUserEmail(),
    getCompanionOrigin = React.useContext(AgentServiceContext)?.getCompanionOrigin,
    [originState, setOriginState] = React.useState();
  React.useEffect(() => {
    if (cascadeId && getCompanionOrigin) {
      var isCancelled = false;
      getCompanionOrigin().then(
        (url) => {
          if (!isCancelled) {
            setOriginState({
              status: "found",
              url: url,
            });
          }
        },
        (error) => {
          if (!isCancelled) {
            setOriginState({
              status: "failed",
              error: formatErrorMessage(error),
            });
          }
        }
      );
      return () => {
        isCancelled = true;
        setOriginState((prev) => (prev?.status === "failed" ? undefined : prev));
      };
    }
  }, [cascadeId, getCompanionOrigin]);
  var observableSelector = useObservableSelector(
    useOptionalAgentStateProvider(cascadeId) ?? noopStateProvider,
    nonEmptyTrajectoryIdSelector
  );
  return cascadeId && originState
    ? originState.status === "failed"
      ? {
          status: "error",
          message: originState.error,
        }
      : observableSelector
        ? {
            status: "ready",
            url: wrapWithAccountChooserUrl(
              `${originState.url}/remote/${encodeURIComponent(observableSelector)}`,
              userEmail
            ),
          }
        : PENDING_CONVERSATION_STATUS
    : PENDING_CONVERSATION_STATUS;
}
function TitlebarCreateGroupMenu({ cascadeId: cascadeId, onCreateGroup: onCreateGroup }) {
  return (cascadeId = useMoveToGroupMenuItem(cascadeId, onCreateGroup)) ? (
    <DropdownMenuItemList items={[cascadeId]} />
  ) : null;
}
function TitlebarMoreActionsContent({ children: children }) {
  return (
    <DropdownMenuContent side="bottom" align="end" className="min-w-[180px]">
      {children}
    </DropdownMenuContent>
  );
}
function useRemoteControlLink(handleClick, cascadeId, handleClose) {
  var email = useUserEmail(),
    {
      loading: loading,
      enabled: enabled,
      url: url,
      error: error,
    } = useRemoteControlInfo(handleClick, {
      cascadeId: cascadeId,
      email: email,
    }),
    { triggerShowSettingsModal: triggerShowSettingsModal } = useSettingsModal();
  handleClick = React.useCallback(() => {
    handleClose();
    triggerShowSettingsModal({
      targetScreen: "Account",
    });
  }, [handleClose, triggerShowSettingsModal]);
  return loading
    ? {
        status: "pending",
        label: "Resolving link\u2026",
      }
    : error
      ? {
          status: "error",
          message: error,
        }
      : enabled && url
        ? {
            status: "ready",
            url: url,
          }
        : {
            status: "unavailable",
            content: (
              <p className="leading-relaxed text-foreground opacity-80">
                {"Remote Control isn't active on this instance. Enable it in"}{" "}
                <button type="button" onClick={handleClick} className="text-link">
                  Settings
                </button>
                , then reopen this dialog.
              </p>
            ),
          };
}
function useTitlebarOverflowActions(cascadeId) {
  var featureManager = useFeatureManager(),
    panelScope = usePanelScope(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    openAuxTab = useOpenAuxTab(),
    { logEvent: logEvent } = useLogEvent(),
    hasBattleId = !!useBattleId();
  cascadeId = useIsBattleActive(cascadeId);
  var isBattleActive = hasBattleId || cascadeId,
    mendelExperiment = useMendelExperiment("enable-trajectory-debug-in-battle-mode"),
    selector = useSelector((state) => {
      if (panelScope) {
        var tabs;
        if (isAuxPaneRedesignEnabled) {
          tabs = state.sidePanelV2
            ? getSidePanelV2Pane(state.sidePanelV2, panelScope)?.tabs
            : undefined;
        } else {
          tabs = getSidePanelPane(state.sidePanel, panelScope)?.tabs;
        }
        return tabs?.find(
          (item) =>
            item.content.type === "customView" &&
            item.content.customView?.customPaneKey === "codeSearch"
        )?.id;
      }
    }),
    onClick = React.useCallback(() => {
      logEvent("open_code_search_from_titlebar");
      openAuxTab(
        {
          type: "customView",
          customView: {
            customPaneKey: "codeSearch",
            serializedInputs: JSON.stringify({}),
          },
        },
        undefined,
        {
          source: "titlebar",
        }
      );
    }, [logEvent, openAuxTab]),
    onClick2 = React.useCallback(() => {
      if (panelScope) {
        logEvent("open_trajectory_debug_from_titlebar");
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
            source: "titlebar",
          }
        );
      }
    }, [openAuxTab, panelScope, logEvent]);
  hasBattleId = featureManager.get("titlebarComponent")?.showSettingsInOverflow ?? false;
  cascadeId = useSettingsFeature().useOpenSettings();
  var openSettings = hasBattleId ? cascadeId : undefined;
  return React.useMemo(() => {
    var actions = [];
    if (featureManager.get("codeSearchFeature")) {
      actions.push({
        iconName: "search",
        tooltip: "Code Search",
        onClick: onClick,
        state: selector ? "selected" : "normal",
      });
    }
    if (
      panelScope &&
      panelScope?.kind !== "customView" &&
      (!isBattleActive || mendelExperiment) &&
      featureManager.get("customSidePanels")?.has("trajectoryDebug")
    ) {
      actions.push({
        iconName: "bug_report",
        tooltip: "Trajectory Debug View",
        onClick: onClick2,
      });
    }
    if (openSettings) {
      actions.push({
        iconName: "settings",
        tooltip: "Settings",
        onClick: () => {
          openSettings();
        },
      });
    }
    return actions;
  }, [
    featureManager,
    onClick,
    selector,
    panelScope,
    isBattleActive,
    mendelExperiment,
    onClick2,
    openSettings,
  ]);
}
function RemoteLinkQrDialogBody({
  title: title,
  description: description,
  link: link,
  qrAriaLabel: qrAriaLabel,
}) {
  switch (link.status) {
    case "pending":
      return (
        <div className="flex items-center gap-2 self-center py-12 text-foreground opacity-80">
          <LoadingSpinner size={16} />
          {link.label}
        </div>
      );
    case "error":
    case "unavailable":
      return (
        <div className="flex flex-col gap-2 p-6">
          <h2 className="text-lg font-medium text-foreground">{title}</h2>
          {link.status === "error" ? (
            <div role="alert" className="flex items-start gap-2 text-error">
              <SymbolIcon name="error" size={18} className="shrink-0" />
              <span>{link.message}</span>
            </div>
          ) : (
            link.content
          )}
        </div>
      );
    case "ready":
      return (
        <QrCodeLinkCard
          url={link.url}
          title={title}
          description={description}
          qrAriaLabel={qrAriaLabel}
        />
      );
  }
}
function TitlebarMoreActionsMenu({ cascadeId: cascadeId, paneId: paneId }) {
  var featureManager = useFeatureManager(),
    isMobileLayout = useIsMobileLayout(),
    hasPlugins = hasAvailablePlugins(cascadeId),
    isRemoteControl = featureManager.get("isRemoteControl") ?? false,
    handleClose = useIsRemoteControlAvailable(),
    link = usePrefValueStrict("remoteControlEnabled") ?? false,
    link2 = useConversationBackendType(cascadeId),
    handleClose2 = featureManager.runtimeEnvironment,
    handleCreateGroup = handleClose2.host;
  handleClose2 = handleClose2.userCohort;
  var canOpenRemoteConversation =
      handleCreateGroup !== undefined &&
      matchesRuntimeHost(runtimeHosts.Electron, handleCreateGroup) &&
      handleClose2 === "external" &&
      link2 === 2 &&
      !isRemoteControl,
    canOpenRemoteControl = handleClose && !isRemoteControl && link && !canOpenRemoteConversation,
    [qrModalState, setQrModalState] = React.useState();
  isRemoteControl =
    qrModalState?.kind === "remoteControl" ? canOpenRemoteControl : canOpenRemoteConversation;
  if (!(!qrModalState || (qrModalState.cascadeId === cascadeId && isRemoteControl))) {
    setQrModalState(undefined);
  }
  isRemoteControl = qrModalState?.kind;
  handleClose = React.useCallback(() => {
    setQrModalState(undefined);
  }, []);
  link = useRemoteControlLink(isRemoteControl === "remoteControl", cascadeId, handleClose);
  link2 = useRemoteConversationLink(
    isRemoteControl === "remoteConversation" ? cascadeId : undefined
  );
  var [showCreateGroupModal, setShowCreateGroupModal] = React.useState(false);
  handleCreateGroup = React.useCallback(() => {
    setShowCreateGroupModal(true);
  }, []);
  handleClose2 = React.useCallback(() => {
    setShowCreateGroupModal(false);
  }, []);
  var ShareConversationModal = useBuildBindings()?.internalModalsOnboarding?.ShareConversationModal,
    isConversationSharingEnabled = featureManager.get("conversationSharing") ?? false,
    enabled = featureManager.get("conversationTelemetryToggle")?.enabled ?? false,
    actions = useConversationCopyActions(cascadeId),
    actions2 = useConversationForkActions(cascadeId),
    {
      handleArchive: handleArchive,
      handleRestore: handleRestore,
      handlePin: handlePin,
      handleUnpin: handleUnpin,
      isArchiveSupported: isArchiveSupported,
      handleShare: handleShare,
      showShareModal: showShareModal,
      shareUrl: shareUrl,
      handleCloseShareModal: handleCloseShareModal,
      onShare: onShare,
      handleRename: handleRename,
    } = useConversationActions(cascadeId ?? ""),
    isCascadeArchived = useIsCascadeArchived(cascadeId),
    isConversationPinned = useIsConversationPinned(cascadeId),
    dispatch = useDispatch(),
    onClick = React.useCallback(() => {
      if (cascadeId) {
        dispatch(slice.actions.setEditingCascadeId(cascadeId));
      }
    }, [dispatch, cascadeId]),
    titlebarOverflowActions = useTitlebarOverflowActions(cascadeId),
    initial = useCoordinatorInfo(cascadeId),
    [showCoordinatorSettingsModal, setShowCoordinatorSettingsModal] = React.useState(false),
    canEditCoordinatorSettings =
      !!initial?.started && !!featureManager.get("coordinatorAgents")?.saveSettings;
  featureManager = React.useMemo(() => {
    var conversationActions = [];
    if (cascadeId && canEditCoordinatorSettings) {
      conversationActions.push({
        iconName: "tune",
        tooltip: "Coordinator settings",
        onClick: () => {
          setShowCoordinatorSettingsModal(true);
        },
      });
    }
    if (cascadeId) {
      conversationActions.push({
        iconName: "edit",
        tooltip: "Rename",
        onClick: onClick,
      });
      conversationActions.push({
        iconName: isConversationPinned ? "keep_off" : "keep",
        tooltip: isConversationPinned ? "Unpin" : "Pin",
        onClick: isConversationPinned
          ? (event) => {
              handleUnpin(event);
            }
          : (event) => {
              handlePin(event);
            },
      });
      if (isArchiveSupported) {
        conversationActions.push({
          iconName: isCascadeArchived ? "unarchive" : "archive",
          tooltip: isCascadeArchived ? "Restore" : "Archive",
          onClick: isCascadeArchived
            ? (event) => {
                handleRestore(event);
              }
            : (event) => {
                handleArchive(event);
              },
        });
      }
      if (canOpenRemoteControl) {
        conversationActions.push({
          iconName: "smartphone",
          tooltip: "Remote Control",
          onClick: () => {
            setQrModalState({
              kind: "remoteControl",
              cascadeId: cascadeId,
            });
          },
        });
      }
      if (canOpenRemoteConversation) {
        conversationActions.push({
          iconName: "smartphone",
          tooltip: "Open on phone",
          onClick: () => {
            setQrModalState({
              kind: "remoteConversation",
              cascadeId: cascadeId,
            });
          },
        });
      }
    }
    return conversationActions;
  }, [
    cascadeId,
    canEditCoordinatorSettings,
    onClick,
    isConversationPinned,
    handleUnpin,
    handlePin,
    isArchiveSupported,
    isCascadeArchived,
    handleRestore,
    handleArchive,
    canOpenRemoteControl,
    canOpenRemoteConversation,
  ]);
  var showShareAction = isConversationSharingEnabled && !!cascadeId;
  paneId = useSplitPaneActions({
    cascadeId: cascadeId,
    paneId: paneId,
    includeRemoveFromSplit: false,
  });
  return featureManager.length > 0 ||
    paneId.length > 0 ||
    titlebarOverflowActions.length > 0 ||
    actions.length > 0 ||
    hasPlugins ? (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <HeaderButtonIcon
            iconName="more_vert"
            dataTestId="titlebar-more-actions"
            size={isMobileLayout ? "icon-touch" : "icon-lg"}
          />
        </DropdownMenuTrigger>
        <TitlebarMoreActionsContent>
          <>
            {featureManager.length > 0 && (
              <DropdownMenuGroup>
                {featureManager.map((item, index) => (
                  <DropdownMenuItem key={`conversation-${index}`} onClick={item.onClick}>
                    <ActionIcon iconName={item.iconName} />
                    <span className="truncate">{item.tooltip}</span>
                  </DropdownMenuItem>
                ))}
                {!isCascadeArchived && (
                  <TitlebarCreateGroupMenu
                    cascadeId={cascadeId}
                    onCreateGroup={handleCreateGroup}
                  />
                )}
              </DropdownMenuGroup>
            )}
            {featureManager.length > 0 && paneId.length > 0 && <MenuSeparator />}
            {paneId.length > 0 && <TitlebarSplitSubmenu actions={paneId} />}
            {(featureManager.length > 0 || paneId.length > 0) &&
              (actions.length > 0 || actions2.length > 0 || showShareAction) && <MenuSeparator />}
            {actions.length > 0 && <TitlebarCopySubmenu actions={actions} />}
            {actions2.length > 0 && <TitlebarForkSubmenu actions={actions2} />}
            {showShareAction && (
              <DropdownMenuItem
                onClick={(event) => {
                  handleShare(event);
                }}
              >
                <ActionIcon iconName="link_2" />
                <span className="truncate">Share</span>
              </DropdownMenuItem>
            )}
            {(featureManager.length > 0 ||
              actions.length > 0 ||
              actions2.length > 0 ||
              showShareAction) &&
              (titlebarOverflowActions.length > 0 || hasPlugins) && <MenuSeparator />}
            {(titlebarOverflowActions.length > 0 || hasPlugins) && (
              <DropdownMenuGroup>
                {titlebarOverflowActions.map((item, index) => (
                  <DropdownMenuItem key={`dropdown-${index}`} onClick={item.onClick}>
                    <ActionIcon iconName={item.iconName} />
                    <span className="truncate">{item.tooltip}</span>
                  </DropdownMenuItem>
                ))}
                <PluginsSubmenu
                  conversationId={cascadeId}
                  analyticsEventName="titlebar_more_actions_open_extension_click"
                />
              </DropdownMenuGroup>
            )}
            {cascadeId && enabled && (
              <ConversationTelemetryToggleRow cascadeId={cascadeId} includeSeparator />
            )}
          </>
        </TitlebarMoreActionsContent>
      </DropdownMenu>
      {isConversationSharingEnabled &&
        ShareConversationModal &&
        React.createElement(ShareConversationModal, {
          isOpen: showShareModal,
          onClose: handleCloseShareModal,
          shareUrl: shareUrl,
          onShare: onShare,
        })}
      {showCreateGroupModal && cascadeId && (
        <NewConversationGroupModal cascadeId={cascadeId} onClose={handleClose2} />
      )}
      {showCoordinatorSettingsModal && cascadeId && initial?.started && (
        <CoordinatorSettingsModal
          cascadeId={cascadeId}
          initial={initial}
          onRename={handleRename}
          onClose={() => {
            setShowCoordinatorSettingsModal(false);
          }}
        />
      )}
      {canOpenRemoteControl && (
        <QrCodeLinkModal
          isOpen={isRemoteControl === "remoteControl"}
          onClose={handleClose}
          title="Open in Remote Control"
          description="Continue your work from another device with Remote Control. Scan the QR code or open the link below."
          qrAriaLabel="Remote Control link"
          link={link}
        />
      )}
      {canOpenRemoteConversation && (
        <QrCodeLinkModal
          isOpen={isRemoteControl === "remoteConversation"}
          onClose={handleClose}
          title="Open on another device"
          description="Pick up this remote conversation on your phone or in any browser. Scan the QR code or open the link below."
          qrAriaLabel="Conversation link"
          link={link2}
        />
      )}
    </>
  ) : null;
}
function useOpenInIdeHandler() {
  var electronNativeFeature = useFeatureManager().get("electronNativeFeature"),
    { logEvent: logEvent } = useLogEvent();
  return {
    handleOpenInIde: React.useCallback(
      (workspaceUri) => {
        logEvent("open_editor_from_titlebar");
        workspaceUri = workspaceUri || "";
        if (workspaceUri.startsWith("file://")) {
          workspaceUri = workspaceUri.substring(7);
        }
        var ideUrl = workspaceUri
          ? `antigravity-ide://file${workspaceUri}`
          : "antigravity-ide://?windowId=_blank";
        if (electronNativeFeature?.openExternal) {
          electronNativeFeature.openExternal(ideUrl).catch(() => {
            windowOpen(window, sanitizeUrl(ideUrl), "_blank");
          });
        } else {
          windowOpen(window, sanitizeUrl(ideUrl), "_blank");
        }
      },
      [electronNativeFeature, logEvent]
    ),
  };
}
function TitlebarRightActions({
  hubUrl: hubUrl,
  cascadeId: cascadeId,
  isPane = false,
  paneId: paneId,
  isTopRightMost = true,
}) {
  var currentWorkspaceUri = useCurrentWorkspaceUri(cascadeId),
    featureManager = useFeatureManager(),
    titlebarConfig = featureManager.get("titlebarComponent"),
    updateNudge = titlebarConfig?.updateNudge ?? "full",
    hasAvatarSpacer = featureManager.get("avatarSpacer") ?? false,
    ciderDeepLinkConfig = featureManager.get("ciderDeepLinkConfig"),
    icon = useBuildBindings()?.cider?.icon;
  featureManager = featureManager.get("mobileLayout")?.enabled === true;
  var isCiderEligibleWorkspace = useIsCiderEligibleWorkspace(currentWorkspaceUri),
    id = useStableUuid(),
    { logEvent: logEvent } = useLogEvent(),
    keybindingLabel = useKeybindingLabel(ciderDeepLinkConfig ? "openInCider" : undefined),
    handleClick = React.useCallback(() => {
      if (ciderDeepLinkConfig && isCiderEligibleWorkspace && currentWorkspaceUri && cascadeId) {
        logEvent("open_cider_from_titlebar");
        ciderDeepLinkConfig.openWorkspace(currentWorkspaceUri, cascadeId);
      }
    }, [ciderDeepLinkConfig, isCiderEligibleWorkspace, currentWorkspaceUri, cascadeId, logEvent]);
  useCommandHandler(
    ciderDeepLinkConfig && isCiderEligibleWorkspace && currentWorkspaceUri && cascadeId
      ? "openInCider"
      : undefined,
    handleClick
  );
  var panelScope = usePanelScope(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    isSidePanelOpen = useIsSidePanelOpen(),
    hasSidePanelOrActiveConvo = useHasSidePanelOrActiveConvo();
  hasSidePanelOrActiveConvo = isTopRightMost && hasSidePanelOrActiveConvo;
  var prefersReducedMotion = usePrefersReducedMotion(),
    { handleOpenInIde: handleOpenInIde } = useOpenInIdeHandler(),
    dispatch = useDispatch(),
    dataTooltipId = useStableUuid(),
    isSplitViewEnabled = useIsSplitViewEnabled(),
    hasMultiplePanes = useSelector((state) =>
      isSplitViewEnabled
        ? (state = state.multiConvoLayout?.rootNode)
          ? collectPaneIds(state).length > 1
          : false
        : false
    ),
    isFocusedPane = useSelector((state) => {
      state = state.multiConvoLayout?.focusedPaneId;
      return state === paneId || (cascadeId !== undefined && state === cascadeId);
    });
  isFocusedPane = isPane && !isFocusedPane;
  var handleClick2 = React.useCallback(() => {
    var targetPaneId = paneId || cascadeId;
    if (targetPaneId) {
      dispatch(closePane(targetPaneId));
    }
  }, [dispatch, paneId, cascadeId]);
  dataTooltipId = isPane && hasMultiplePanes && (
    <>
      <HeaderButtonIcon
        iconName="close"
        onClick={handleClick2}
        dataTooltipId={dataTooltipId}
        dataTestId="close-pane-button"
        aria-label="Remove From Split"
      />
      <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
        Remove from Split
      </CompactTooltipBaseUi>
    </>
  );
  hasMultiplePanes = isPane ? !!cascadeId : !!panelScope;
  isPane = !isPane || !!cascadeId;
  handleClick2 = titlebarConfig?.showVirtualMachineToggle === true;
  return hasAvatarSpacer ? (
    <div
      className={joinClassNames(
        "flex items-center h-full shrink-0 gap-1",
        isSidePanelOpen && !featureManager && "pr-3"
      )}
      style={{
        WebkitAppRegion: "no-drag",
      }}
    >
      {isTopRightMost && updateNudge !== "hidden" && <ManualUpdateNudgeButton />}
      {hasMultiplePanes && <TitlebarMoreActionsMenu cascadeId={cascadeId} paneId={paneId} />}
      {dataTooltipId}
      {isAuxPaneRedesignEnabled && isPane && handleClick2 && (
        <VirtualMachineToggleButton cascadeId={cascadeId} />
      )}
      {isAuxPaneRedesignEnabled && isPane && <TitlebarOverviewControl />}
      {(!isSidePanelOpen || featureManager) && (
        <div
          className="h-full shrink-0"
          style={{
            width:
              hasSidePanelOrActiveConvo && !featureManager
                ? 105
                : panelScope && !featureManager
                  ? 73
                  : 89,
          }}
        />
      )}
    </div>
  ) : (
    <div
      className={joinClassNames(
        "agy-layout-vars",
        "flex items-center justify-end shrink-0",
        isFocusedPane &&
          "absolute inset-y-0 right-0 z-10 bg-background opacity-0 pointer-events-none group-hover/pane:opacity-100 group-hover/pane:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto",
        isFocusedPane &&
          "@min-[600px]/titlebar:static @min-[600px]/titlebar:bg-transparent @min-[600px]/titlebar:opacity-100 @min-[600px]/titlebar:pointer-events-auto"
      )}
      data-testid="pane-titlebar-toolbar"
      data-reveal-on-hover={isFocusedPane ? "" : undefined}
      style={{
        transition: prefersReducedMotion
          ? "opacity 80ms ease-out"
          : "padding-right 500ms var(--ease-expo-out), opacity 80ms ease-out",
        paddingRight: hasSidePanelOrActiveConvo
          ? featureManager
            ? "40px"
            : "max(8px, calc(var(--right-cluster-width, 44px) - 4px - var(--aux-pane-width) - var(--card-gap-right, 0px)))"
          : "8px",
      }}
    >
      {isFocusedPane && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-full w-6 pointer-events-none @min-[600px]/titlebar:hidden"
          style={{
            background: "linear-gradient(to left, var(--background), transparent)",
          }}
        />
      )}
      <div
        className="flex items-center gap-1"
        style={{
          WebkitAppRegion: "no-drag",
        }}
      >
        {isTopRightMost && updateNudge !== "hidden" && <TitlebarAppUpdateButton />}
        {isTopRightMost && updateNudge !== "hidden" && <ManualUpdateNudgeButton />}
        {isAuxPaneRedesignEnabled && hasMultiplePanes && (
          <TitlebarMoreActionsMenu cascadeId={cascadeId} paneId={paneId} />
        )}
        <TitlebarExtensionNavButtons hubUrl={hubUrl} />
        {dataTooltipId}
        {!isAuxPaneRedesignEnabled && hasMultiplePanes && (
          <TitlebarMoreActionsMenu cascadeId={cascadeId} paneId={paneId} />
        )}
        {cascadeId && (
          <>
            {ciderDeepLinkConfig && isCiderEligibleWorkspace && currentWorkspaceUri && (
              <>
                <button
                  type="button"
                  onClick={handleClick}
                  aria-label="Open in Cider"
                  className="group cursor-pointer flex items-center justify-center w-7 h-7 hover:bg-secondary rounded-lg transition-[background-color] border-none bg-transparent"
                  data-testid="open-in-cider"
                  data-tooltip-id={id}
                >
                  {icon &&
                    React.createElement(icon, {
                      width: 18,
                      height: 18,
                      className:
                        "text-secondary-foreground group-hover:text-foreground transition-colors",
                    })}
                </button>
                <CompactTooltipBaseUi id={id} delayShow={300} place="bottom">
                  Open in Cider
                  {keybindingLabel && (
                    <span className="ml-1 text-muted-foreground">{keybindingLabel}</span>
                  )}
                </CompactTooltipBaseUi>
              </>
            )}
          </>
        )}
        <TitlebarOpenIdeButton
          showOpenIde={titlebarConfig?.showOpenIde === true}
          onOpenInIde={handleOpenInIde}
        />
        {isAuxPaneRedesignEnabled && isPane && handleClick2 && (
          <VirtualMachineToggleButton cascadeId={cascadeId} />
        )}
        {isAuxPaneRedesignEnabled && isPane && <TitlebarOverviewControl />}
        {isTopRightMost && <BottomTerminalPanelToggleButton />}
      </div>
    </div>
  );
}
function isVirtualMachineTab(tab) {
  return (
    tab.content.type === "customView" && tab.content.customView.customPaneKey === "virtualMachine"
  );
}
function VirtualMachineToggleButton({ cascadeId: cascadeId }) {
  var panelScope2 = usePanelScope(),
    panelScope = React.useMemo(
      () =>
        cascadeId
          ? {
              kind: "cascadeId",
              cascadeId: cascadeId,
            }
          : panelScope2,
      [cascadeId, panelScope2]
    ),
    scopedCascadeId = panelScope?.kind === "cascadeId" ? panelScope.cascadeId : undefined,
    dataTooltipId = useFeatureManager(),
    isVmPanelEnabled = !!dataTooltipId.get("customSidePanels")?.has("virtualMachine");
  dataTooltipId = dataTooltipId.get("vmPendingConversations") ?? noopStateProvider;
  scopedCascadeId = useObservableSelector(dataTooltipId, vmTitlebarReadySelector, scopedCascadeId);
  var store = useStore(),
    openAuxTab = useOpenAuxTab(),
    closeSidePanel = useCloseSidePanel(),
    handleClick = useIsSidePanelOpen(panelScope);
  dataTooltipId = useStableUuid();
  var selector = useSelector((state) => {
      if (!panelScope || !state?.sidePanelV2) return false;
      var sidePanelV2Pane = getSidePanelV2Pane(state.sidePanelV2, panelScope);
      if (!sidePanelV2Pane?.activeTabId) return false;
      state = sidePanelV2Pane.tabs.find((tab) => tab.id === sidePanelV2Pane.activeTabId);
      return !(!state || !isVirtualMachineTab(state));
    }),
    isVmPanelOpen = !!(
      handleClick &&
      selector &&
      panelScope &&
      isSamePanelScope(panelScope, panelScope2)
    );
  handleClick = React.useCallback(() => {
    if (panelScope && panelScope.kind === "cascadeId")
      if (isVmPanelOpen) closeSidePanel(panelScope);
      else {
        var state = store.getState();
        if (
          (state = (
            state?.sidePanelV2 ? getSidePanelV2Pane(state.sidePanelV2, panelScope) : undefined
          )?.tabs.find(isVirtualMachineTab))
        ) {
          openAuxTab(state.content, state.id, {
            panelScope: panelScope,
            source: "titlebar",
          });
        } else {
          openAuxTab(
            {
              type: "customView",
              customView: {
                customPaneKey: "virtualMachine",
                serializedInputs: JSON.stringify({
                  cascadeId: panelScope.cascadeId,
                }),
              },
            },
            undefined,
            {
              panelScope: panelScope,
              source: "titlebar",
            }
          );
        }
      }
  }, [panelScope, isVmPanelOpen, store, closeSidePanel, openAuxTab]);
  return panelScope && panelScope.kind === "cascadeId" && isVmPanelEnabled && scopedCascadeId ? (
    <>
      <HeaderButtonIcon
        iconName="computer"
        state={isVmPanelOpen ? "selected" : "normal"}
        onClick={handleClick}
        dataTooltipId={dataTooltipId}
        dataTestId="toggle-vm-panel"
        aria-pressed={isVmPanelOpen}
        aria-label="Toggle Virtual Machine"
      />
      <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
        Toggle Virtual Machine
      </CompactTooltipBaseUi>
    </>
  ) : null;
}
function TitlebarRightActionsWithHubUrl({
  cascadeId: cascadeId,
  isPane: isPane,
  paneId: paneId,
  isTopRightMost = true,
}) {
  var recordError = useRecordError(),
    pathname = useRouterState({
      select: (state) => state.location.pathname,
    }),
    agentWindowConfig = useAgentWindowConfig(),
    resolveOpenInHubUrl = useFeatureManager().get("titlebarComponent")?.resolveOpenInHubUrl,
    hubUrl = "";
  try {
    let url = new URL(window.location.href);
    url.pathname = pathname;
    hubUrl = resolveOpenInHubUrl?.(url.toString(), agentWindowConfig.product.version) ?? "";
  } catch (error) {
    recordError(uiErrorIds.URL_PARSE_FAILED, error);
  }
  return (
    <TitlebarRightActions
      hubUrl={hubUrl}
      cascadeId={cascadeId}
      isPane={isPane}
      paneId={paneId}
      isTopRightMost={isTopRightMost}
    />
  );
}
export function useIsPluginViewRoute() {
  var viewId = useViewId(),
    items = useFeatureManager().get("sidebarItemsFeature")?.items;
  return !!viewId && !items?.some((item) => item.id === viewId);
}
export function useShowAnnouncementInTitlebar(cascadeId, isPane = false) {
  var isMobileLayout = useIsMobileLayout(),
    hideTitleBar = useFeatureManager().get("titlebarComponent")?.hideTitleBar ?? false;
  cascadeId =
    useHeaderBreadcrumbSegments({
      cascadeId: cascadeId,
    }).length > 0;
  var isPluginViewRoute = useIsPluginViewRoute();
  return !isMobileLayout && !isPane && !hideTitleBar && !cascadeId && !isPluginViewRoute;
}
export function usePluginViewInfo(viewId) {
  var sidecarViews = useSidecarViews(),
    mcpApps = useGlobalMcpApps();
  if (viewId) {
    if ((sidecarViews = findSidecarEntry(sidecarViews, viewId)))
      return {
        title: sidecarViews.title,
        sidecarId: sidecarViews.sidecarId,
      };
    if ((mcpApps = mcpApps.find((item) => getMcpAppViewId(item) === viewId)))
      return {
        title: getMcpToolTitle(mcpApps),
        mcpServerName: mcpApps.serverName,
      };
  }
}
function MobileEnvironmentSwitcherButton({ environmentFeature: environmentFeature }) {
  var {
    isCapsule: isCapsule,
    capsuleFqdn: capsuleFqdn,
    roleName: roleName,
    hostName: hostName,
    switchEnvironment: switchEnvironment,
  } = environmentFeature.useEnvStatus();
  return (environmentFeature =
    roleName || (isCapsule ? capsuleFqdn : hostName)?.replace(/\.c\.googlers\.com$/i, "")) ? (
    <button
      type="button"
      onClick={switchEnvironment}
      data-testid="mobile-environment-switcher"
      aria-label={`Switch environment (${environmentFeature})`}
      title="Switch Roles"
      className="flex items-center gap-0.5 min-w-0 max-w-[200px] px-1.5 py-1 rounded text-sm text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors cursor-pointer group"
    >
      <span className="truncate">{environmentFeature}</span>
      <SymbolIcon
        name="unfold_more"
        size={14}
        className="shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
      />
    </button>
  ) : null;
}
function MobileAvatarSpacer({ className = "" } = {}) {
  return (
    <div
      aria-hidden="true"
      data-testid="mobile-avatar-spacer"
      className={`shrink-0 ${className}`}
      style={{
        width: 71,
      }}
    />
  );
}
export function component9() {
  return <SettingsWindowView titleBarHeight={40} />;
}
export function JslogRootProvider({ children: children }) {
  var [value, value2] = React.useState(null);
  return (
    <SetJslogRootContext.Provider value={value2}>
      <JslogContainerContext.Provider value={value}>{children}</JslogContainerContext.Provider>
    </SetJslogRootContext.Provider>
  );
}
export function useViewJslogImpression(a, b) {
  var context = React.useContext(JslogContainerContext),
    jslogRef = useJslogRef(a, JSLOG_TRACK_IMPRESSION, b);
  React.useLayoutEffect(() => {
    if (context) {
      if (a !== null) {
        let jslogElements = context.querySelectorAll("[jslog]");
        if (context.hasAttribute("jslog")) {
          clearElementJslogCache(context);
        }
        for (let g = 0; g < jslogElements.length; ++g) clearElementJslogCache(jslogElements[g]);
      }
      jslogRef(context);
    }
  }, [context, jslogRef, a]);
  React.useLayoutEffect(() => {
    if (context)
      return () => {
        context.removeAttribute("jslog");
        clearElementJslogCache(context);
      };
  }, [context]);
}
function LoadOlderMessagesStatusPill({
  hasOlderMessages: hasOlderMessages,
  currentLength: currentLength,
  totalLength: totalLength,
  onFocusChange: onFocusChange,
  onClick: onClick,
  status = "idle",
  isSearching = false,
  sparseNoticeSteps: sparseNoticeSteps,
  overlayContainer: overlayContainer,
}) {
  var [isFocused, setIsFocused] = React.useState(false),
    isLoading = hasOlderMessages && (status === "loading" || isSearching);
  status = hasOlderMessages && !isLoading && status === "error";
  var showSparseNotice =
    hasOlderMessages &&
    !isLoading &&
    !status &&
    sparseNoticeSteps !== undefined &&
    sparseNoticeSteps > 0;
  if (hasOlderMessages) {
    if (isLoading)
      var statusAriaLabel = (isSearching = isSearching
        ? "Searching older messages\u2026"
        : "Loading older messages\u2026");
    else if (status) {
      isSearching = "Couldn't load older messages \u2014 retry";
      statusAriaLabel = "Couldn't load older messages, retry";
    } else if (showSparseNotice) {
      isSearching = `No messages in last ${sparseNoticeSteps} steps \u2014 load older`;
      statusAriaLabel = `No messages in last ${sparseNoticeSteps} steps, load older`;
    } else statusAriaLabel = isSearching = "Load older messages";
  } else statusAriaLabel = isSearching = "No more older messages";
  var pillLabel = isSearching;
  if (status) {
    pillLabel = "Couldn't load older messages \u00b7 Retry";
  } else {
    if (showSparseNotice) {
      pillLabel = `No messages in last ${sparseNoticeSteps} steps \u00b7 Load more`;
    }
  }
  sparseNoticeSteps =
    !isFocused && (isLoading || status || showSparseNotice) ? (
      <div
        data-testid="load-more-status-pill"
        aria-hidden="true"
        className={joinClassNames(
          overlayContainer
            ? "absolute top-2 inset-x-0 z-10 flex justify-center pointer-events-none"
            : "sticky top-0 z-10 flex items-start justify-center h-0 overflow-visible pointer-events-none",
          "no-focus-agent-input"
        )}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onMouseDown={(event) => {
            event.preventDefault();
          }}
          onClick={(event) => {
            event.stopPropagation();
            if (hasOlderMessages) {
              onClick();
            }
          }}
          className={joinClassNames(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm bg-card border transition-colors",
            "no-focus-agent-input",
            overlayContainer ? "" : "mt-2",
            "pointer-events-auto cursor-pointer hover:bg-secondary",
            status ? "text-error" : "text-muted-foreground"
          )}
        >
          {isLoading && <LoadingSpinner size={12} className="shrink-0" />}
          <span>{pillLabel}</span>
        </button>
      </div>
    ) : null;
  return (
    <>
      <button
        type="button"
        onFocus={() => {
          setIsFocused(true);
          onFocusChange(true);
        }}
        onBlur={() => {
          setIsFocused(false);
          onFocusChange(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.blur();
          }
        }}
        onClick={() => {
          if (hasOlderMessages) {
            onClick();
          }
        }}
        className={joinClassNames(
          isFocused
            ? "not-sr-only relative flex items-center justify-center gap-2 w-full p-2 text-center rounded-md"
            : "sr-only opacity-0",
          isFocused &&
            (hasOlderMessages
              ? status
                ? "bg-secondary text-error border"
                : isLoading
                  ? "bg-secondary text-secondary-foreground cursor-wait"
                  : "bg-secondary text-secondary-foreground"
              : "bg-secondary/50 text-muted-foreground opacity-75 cursor-default")
        )}
        aria-label={`${statusAriaLabel}, showing ${currentLength} of ${totalLength}`}
        aria-busy={isLoading ? "true" : undefined}
        aria-disabled={!hasOlderMessages}
      >
        {isLoading && <LoadingSpinner size={14} className="shrink-0" />}
        {isSearching}
      </button>
      {sparseNoticeSteps &&
        (overlayContainer
          ? ReactDOM.createPortal(sparseNoticeSteps, overlayContainer)
          : sparseNoticeSteps)}
    </>
  );
}
function isSentinelWithinRadius(sentinel, container, innerRadiusPx) {
  container = container.getBoundingClientRect();
  sentinel = sentinel.getBoundingClientRect();
  return (
    sentinel.bottom > container.top - innerRadiusPx &&
    sentinel.top < container.bottom + innerRadiusPx
  );
}
function findContractedWindowStartIndex(
  chapterEntries,
  boundingClientRect,
  startIndex,
  config,
  maxStartIndex
) {
  chapterEntries = [...chapterEntries.values()].sort((g, h) => g.startIndex - h.startIndex);
  boundingClientRect = boundingClientRect.top - config.trigger.contractionSafetyPx;
  config = startIndex;
  for (let g = 0; g < chapterEntries.length - 1; g++) {
    let entry = chapterEntries[g];
    if (entry.element.getBoundingClientRect().bottom < boundingClientRect)
      config = entry.endIndexExclusive;
    else break;
  }
  if (maxStartIndex !== undefined && config > maxStartIndex) {
    config = maxStartIndex;
  }
  return config > startIndex ? config : undefined;
}
function computeExpansionBatchSize(a, config) {
  return Math.min(
    config.expansion.maxBatchSize,
    Math.max(config.expansion.minBatchSize, Math.floor(a * config.expansion.multiplier))
  );
}
function computeSliceRangeDelta(prevRange, nextRange, totalCount) {
  prevRange = normalizeSliceRange(prevRange, totalCount);
  nextRange = normalizeSliceRange(nextRange, totalCount);
  return {
    startDelta: nextRange.startIndex - prevRange.startIndex,
    endDelta: nextRange.endIndexExclusive - prevRange.endIndexExclusive,
  };
}
function useOppositeDirectionCooldown(config) {
  var undefinedRef = React.useRef(undefined),
    shouldSkip = React.useCallback(
      (prevRange, nextRange, totalCount) => {
        var oppositeDirectionCooldownMs = config.timing.oppositeDirectionCooldownMs ?? 0;
        if (oppositeDirectionCooldownMs <= 0 || !undefinedRef.current) return false;
        var { startDelta: startDelta, endDelta: endDelta } = computeSliceRangeDelta(
          prevRange,
          nextRange,
          totalCount
        );
        totalCount = undefinedRef.current;
        prevRange = Date.now() - totalCount.timestamp;
        nextRange = startDelta * totalCount.startDelta < 0;
        totalCount = endDelta * totalCount.endDelta < 0;
        return prevRange < oppositeDirectionCooldownMs && (nextRange || totalCount);
      },
      [config.timing.oppositeDirectionCooldownMs]
    ),
    recordUpdateRequest = React.useCallback((prevRange, nextRange, totalCount) => {
      var { startDelta: startDelta, endDelta: endDelta } = computeSliceRangeDelta(
        prevRange,
        nextRange,
        totalCount
      );
      undefinedRef.current = {
        timestamp: Date.now(),
        startDelta: startDelta,
        endDelta: endDelta,
      };
    }, []);
  return {
    shouldSkip: shouldSkip,
    recordUpdateRequest: recordUpdateRequest,
  };
}
function getAnchorId(element) {
  return element.getAttribute("data-step-index");
}
function getValidTurnIndex(turns, stepIndex) {
  if (turns && stepIndex !== undefined) {
    turns = findTurnIndexForStep(turns, stepIndex);
    return turns >= 0 ? turns : undefined;
  }
}
function isSameCalendarDay(dateA, dateB) {
  return dateA.toDateString() === dateB.toDateString();
}
function groupTurnsIntoChapters(turns) {
  if (turns.length === 0) return [];
  var boundaryIndices = [0],
    prevStartTimeMs = turns[0].startTimeMs;
  for (let f = 1; f < turns.length; f++) {
    let startTimeMs = turns[f].startTimeMs;
    if (
      prevStartTimeMs === undefined || startTimeMs === undefined
        ? 0
        : startTimeMs - prevStartTimeMs >= 576e5 ||
          !isSameCalendarDay(new Date(prevStartTimeMs), new Date(startTimeMs))
    ) {
      boundaryIndices.push(f);
    }
    prevStartTimeMs = startTimeMs ?? prevStartTimeMs;
  }
  var chapters = [];
  boundaryIndices.forEach((startIndex, index) => {
    index = boundaryIndices[index + 1] ?? turns.length;
    var turnCount = index - startIndex,
      chapterCount = Math.ceil(turnCount / 24),
      baseChapterSize = Math.floor(turnCount / chapterCount);
    for (let chapterIndex = 0; chapterIndex < chapterCount; chapterIndex++) {
      let endIndexExclusive =
        startIndex + baseChapterSize + (chapterIndex < turnCount % chapterCount ? 1 : 0);
      chapters.push({
        key: `chapter:${turns[startIndex].startStepIndex}`,
        startIndex: startIndex,
        endIndexExclusive: endIndexExclusive,
        closed: index < turns.length,
      });
      startIndex = endIndexExclusive;
    }
  });
  return chapters;
}
function areTurnChaptersEqual(chaptersA, chaptersB) {
  return (
    chaptersA.length === chaptersB.length &&
    chaptersA.every(
      (item, index) =>
        item.key === chaptersB[index].key &&
        item.startIndex === chaptersB[index].startIndex &&
        item.endIndexExclusive === chaptersB[index].endIndexExclusive &&
        item.closed === chaptersB[index].closed
    )
  );
}
function findActiveChapterIndex(stableTurnChapters, activeIndex) {
  return stableTurnChapters.findIndex(
    (item) => activeIndex >= item.startIndex && activeIndex < item.endIndexExclusive
  );
}
function buildNavigatorDotItems(index, endIndexExclusive) {
  for (var items = []; index < endIndexExclusive; index++)
    items.push({
      kind: "dot",
      index: index,
    });
  return items;
}
function buildNavigatorTimelineItems(length, mode, stableTurnChapters, expandedChapterIndex) {
  if (mode === "dots" || stableTurnChapters.length === 0) return buildNavigatorDotItems(0, length);
  var resolvedChapterIndex =
    expandedChapterIndex >= 0 ? expandedChapterIndex : stableTurnChapters.length - 1;
  return stableTurnChapters.flatMap((chapter, index) =>
    index === resolvedChapterIndex
      ? buildNavigatorDotItems(chapter.startIndex, chapter.endIndexExclusive)
      : [
          {
            kind: "bar",
            chapter: chapter,
          },
        ]
  );
}
export function getTurnUserInputText(data) {
  data = data?.firstStep?.step;
  return data?.case !== "userInput"
    ? ""
    : formatUserInputPreview(data.value).replace(/\s+/g, " ").trim();
}
function getTurnCreatedAtDate(data) {
  return (data = data?.firstStep?.metadata?.createdAt) ? timestampDate(data) : undefined;
}
function formatChapterTurnRangeLabel({
  startIndex: startIndex,
  endIndexExclusive: endIndexExclusive,
}) {
  startIndex += 1;
  return startIndex === endIndexExclusive
    ? `Turn ${startIndex}`
    : `Turns ${startIndex}\u2013${endIndexExclusive}`;
}
function formatChapterLabel(chapter, turns) {
  for (var turnIndex = chapter.startIndex; turnIndex < chapter.endIndexExclusive; turnIndex++) {
    let startTimeMs = turns[turnIndex]?.startTimeMs;
    if (startTimeMs !== undefined) {
      firstTime ??= startTimeMs;
      var lastTime = startTimeMs;
    }
  }
  if (
    (turns =
      firstTime === undefined || lastTime === undefined
        ? undefined
        : {
            first: new Date(firstTime),
            last: new Date(lastTime),
          })
  ) {
    var firstTime = turns.first;
    lastTime = turns.last;
    turnIndex = isSameCalendarDay(firstTime, lastTime)
      ? ""
      : `${dateTimeFormat8.format(lastTime)}, `;
    turns = dateTimeFormat8.format(firstTime);
    firstTime = dateTimeFormat9.format(firstTime);
    lastTime = turnIndex + dateTimeFormat9.format(lastTime);
    turns = `${turns}, ${firstTime === lastTime ? firstTime : `${firstTime} \u2013 ${lastTime}`}`;
  } else turns = "";
  return turns || formatChapterTurnRangeLabel(chapter);
}
function useChapterTitleWithPolling(chapterTitleArgs) {
  var { data: data, refetch: refetch } = useGetChapterTitleQuery(chapterTitleArgs ?? skipToken),
    serializedArgs = chapterTitleArgs && serializeChapterTitleArgs(chapterTitleArgs);
  React.useEffect(() => {
    if (serializedArgs !== undefined && data === "") {
      var timeoutId,
        cancelled = false,
        schedulePoll = (attempt) => {
          if (!(attempt >= 20)) {
            timeoutId = setTimeout(async () => {
              await refetch();
              if (!cancelled) {
                schedulePoll(attempt + 1);
              }
            }, 300);
          }
        };
      schedulePoll(0);
      return () => {
        cancelled = true;
        clearTimeout(timeoutId);
      };
    }
  }, [serializedArgs, data, refetch]);
  return data || undefined;
}
function useChapterTitleRevealAnimation(getChapterTitleArg) {
  var ref = React.useRef(null),
    ref2 = React.useRef(getChapterTitleArg !== undefined);
  React.useLayoutEffect(() => {
    var prevHasTitle = ref2.current;
    ref2.current = getChapterTitleArg !== undefined;
    var element = ref.current;
    if (getChapterTitleArg !== undefined && !prevHasTitle && element) {
      if (!(prefersReducedMotion() || typeof element.animate !== "function")) {
        element.animate(
          [
            {
              clipPath: "inset(0 100% 0 0)",
            },
            {
              clipPath: "inset(0 0 0 0)",
            },
          ],
          {
            duration: 350,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          }
        );
      }
    }
  }, [getChapterTitleArg]);
  return ref;
}
function buildChapterPrefetchArgs(chapter, getTurnQueryArg, getChapterTitleArg) {
  getChapterTitleArg = getChapterTitleArg(chapter);
  return {
    turns: Array.from(
      {
        length: chapter.endIndexExclusive - chapter.startIndex,
      },
      (unused, index) => getTurnQueryArg(chapter.startIndex + index)
    ),
    titles: getChapterTitleArg ? [getChapterTitleArg] : [],
  };
}
function useLogNavigatorJump() {
  var latestRef4 = useLatestRef4(useLogEvent().logEvent);
  return React.useCallback(() => {
    latestRef4.current(analyticsEvents.CONVERSATION_NAVIGATOR_JUMP);
  }, [latestRef4]);
}
function useLogNavigatorCardView(hoveredItem) {
  var latestRef4 = useLatestRef4(useLogEvent().logEvent);
  React.useEffect(() => {
    if (hoveredItem !== undefined) {
      var timeoutId = setTimeout(() => {
        latestRef4.current(analyticsEvents.CONVERSATION_NAVIGATOR_CARD_VIEW);
      }, 500);
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [hoveredItem, latestRef4]);
}
function useNavigatorHoverPrefetch(getTurnQueryArg, getBarArgs) {
  var dispatch = useDispatch(),
    latestRef4 = useLatestRef4({
      getTurnQueryArg: getTurnQueryArg,
      getBarArgs: getBarArgs,
    }),
    undefinedRef = React.useRef(),
    keyRef = React.useRef();
  getTurnQueryArg = React.useCallback(
    (event) => {
      if (event.pointerType === "mouse") {
        var current = {
            x: event.clientX,
            y: event.clientY,
            t: event.timeStamp,
          },
          prevPointer = undefinedRef.current;
        undefinedRef.current = current;
        var prefetchTarget;
        if ((prefetchTarget = prevPointer)) {
          prefetchTarget = current.t - prevPointer.t;
          prefetchTarget =
            prefetchTarget <= 0
              ? false
              : Math.hypot(current.x - prevPointer.x, current.y - prevPointer.y) / prefetchTarget <=
                0.3;
        }
        if (prefetchTarget) {
          prevPointer = latestRef4.current;
          current = prevPointer.getTurnQueryArg;
          prevPointer = prevPointer.getBarArgs;
          if ((prefetchTarget = current)) {
            event = event.target.closest?.("button");
            prefetchTarget = event?.getAttribute("data-turn-index");
            if (prefetchTarget != null)
              prefetchTarget = {
                key: `turn-${prefetchTarget}`,
                args: {
                  turns: [current(Number(prefetchTarget))],
                  titles: [],
                },
              };
            else {
              event = event?.getAttribute("data-group-key");
              prefetchTarget =
                event == null
                  ? undefined
                  : {
                      key: `group-${event}`,
                      args: prevPointer(event),
                    };
            }
          }
          if ((event = prefetchTarget) && event.key !== keyRef.current) {
            keyRef.current = event.key;
            for (let turnArg of event.args?.turns ?? [])
              dispatch(
                turnsApi.endpoints.getTurn.initiate(turnArg, {
                  subscribe: false,
                })
              );
            for (let titleArg of event.args?.titles ?? [])
              dispatch(
                turnsApi.endpoints.getChapterTitle.initiate(titleArg, {
                  subscribe: false,
                })
              );
          }
        }
      }
    },
    [dispatch, latestRef4]
  );
  getBarArgs = React.useCallback(() => {
    undefinedRef.current = undefined;
    keyRef.current = undefined;
  }, []);
  return {
    onPointerMove: getTurnQueryArg,
    onPointerLeave: getBarArgs,
  };
}
function usePrefetchClosedChapterTitles(stableTurnChapters, getChapterTitleArg) {
  var dispatch = useDispatch(),
    latestRef4 = useLatestRef4(getChapterTitleArg),
    ref = React.useRef(new Set());
  React.useEffect(() => {
    var prevOpenChapterKeys = ref.current;
    ref.current = new Set(
      stableTurnChapters.filter((item) => !item.closed).map((item) => item.key)
    );
    for (let chapter of stableTurnChapters) {
      if (!chapter.closed || !prevOpenChapterKeys.has(chapter.key)) continue;
      let titleArg = latestRef4.current?.(chapter);
      if (titleArg) {
        dispatch(
          turnsApi.endpoints.getChapterTitle.initiate(titleArg, {
            subscribe: false,
          })
        );
      }
    }
  }, [stableTurnChapters, dispatch, latestRef4]);
}
function getNavItemKey(item) {
  return item.kind === "dot" ? `turn-${item.index}` : `group-${item.chapter.key}`;
}
function getNavItemKeyFromElement(element) {
  element = element.closest("button");
  var attribute = element?.getAttribute("data-turn-index");
  if (attribute != null) return `turn-${attribute}`;
  element = element?.getAttribute("data-group-key");
  return element == null ? undefined : `group-${element}`;
}
function buildVerticalScrollFadeMask(top, bottom) {
  if (top || bottom)
    return `linear-gradient(to bottom, ${top ? "transparent" : "black"}, black 20px, black calc(100% - 20px), ${bottom ? "transparent" : "black"})`;
}
function getScrollEdgeFadeFlags(current, listHeight, contentHeight) {
  var isScrollable = contentHeight > listHeight;
  return {
    top: isScrollable && current > 4,
    bottom: isScrollable && current + listHeight < contentHeight - 4,
  };
}
function measureNavigatorLayout(items, activeIndex) {
  var contentHeight = 0,
    itemTop = 0,
    itemHeight = 0,
    foundActive = false;
  for (let item of items) {
    items = item.kind === "dot" ? 11 : 17;
    if (!foundActive) {
      itemTop = contentHeight;
      itemHeight = items;
      foundActive = item.kind === "dot" && item.index === activeIndex;
    }
    contentHeight += items;
  }
  return {
    contentHeight: contentHeight,
    itemTop: itemTop,
    itemHeight: itemHeight,
  };
}
function useStableTurnChapters(turns) {
  var nextChapters = React.useMemo(() => groupTurnsIntoChapters(turns), [turns]),
    [stableChapters, setStableChapters] = React.useState(nextChapters),
    isEqual = stableChapters === nextChapters || areTurnChaptersEqual(stableChapters, nextChapters);
  if (!isEqual) {
    setStableChapters(nextChapters);
  }
  return isEqual ? stableChapters : nextChapters;
}
function resolveHoveredNavigatorItem(hoveredKey, openItem, c) {
  openItem =
    hoveredKey !== undefined && c
      ? openItem.find((item) => getNavItemKey(item) === hoveredKey)
      : undefined;
  return {
    openItem: openItem,
    keepHover: openItem !== undefined,
  };
}
function ConversationTurnJumpShortcuts({ cascadeId: cascadeId, containerRef: containerRef }) {
  cascadeId = useIsCascadeFocused(cascadeId);
  var context = React.useContext(ConversationNavigatorContext),
    { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext);
  cascadeId = cascadeId && context !== null && context.total > 0;
  var canExecute = (event) => {
    if (!event) return true;
    var container = containerRef.current;
    if (!container || getTopActiveModal() !== undefined) return false;
    var activeElement = document.activeElement;
    event = event.target instanceof Element ? event.target : null;
    return (activeElement &&
      activeElement !== document.body &&
      activeElement !== document.documentElement &&
      !container.contains(activeElement)) ||
      (event &&
        event !== document.body &&
        event !== document.documentElement &&
        !container.contains(event)) ||
      findKeyCapturingAncestor(event) !== null ||
      findKeyCapturingAncestor(activeElement) !== null
      ? false
      : (container = getLexicalEditor()?.getRootElement() ?? null) &&
          ((event && container.contains(event)) ||
            (activeElement && container.contains(activeElement)))
        ? container.getAttribute("aria-expanded") !== "true"
        : !isEditableElement(event) && !isEditableElement(activeElement);
  };
  useCommandHandler(
    cascadeId ? "conversationView.jumpToPreviousTurn" : undefined,
    () => {
      context?.jumpToPrevious();
    },
    undefined,
    {
      canExecute: canExecute,
    }
  );
  useCommandHandler(
    cascadeId ? "conversationView.jumpToNextTurn" : undefined,
    () => {
      context?.jumpToNext();
    },
    undefined,
    {
      canExecute: canExecute,
    }
  );
  return <></>;
}
function useConversationPendingRequest(cascadeId) {
  var [pendingRequest, setPendingRequest] = React.useState();
  React.useEffect(() => {
    if (cascadeId) {
      var disposable = emitter3.event((request) => {
        if (request.conversationId === cascadeId) {
          setPendingRequest(request);
        }
      });
      return () => {
        disposable.dispose();
        setPendingRequest(undefined);
      };
    }
  }, [cascadeId]);
  return pendingRequest?.conversationId === cascadeId ? pendingRequest : undefined;
}
function ConversationJumpRequestHandler({ request: request }) {
  var context = React.useContext(ConversationNavigatorContext),
    ref = React.useRef();
  React.useEffect(() => {
    if (request && context && ref.current !== request) {
      var turnIndexForStep = findTurnIndexForStep(context.turns, request.stepIndex);
      if (!(turnIndexForStep < 0 || !context.jumpTo(turnIndexForStep))) {
        ref.current = request;
      }
    }
  }, [request, context]);
  return null;
}
function getSectionElementByStep(sections, stepIndex) {
  for (let [key, value] of sections.sections) {
    let sectionKey = key,
      section = value;
    if (section.startStepIndex === stepIndex && !sections.pendingDetach.has(sectionKey))
      return section.element;
  }
}
function InlineFileChangesCard() {
  var { fileDiffData: fileDiffData } = useExtensionFileDiffs(),
    inlineFileChangesCloseAll =
      useFeatureManager().get("conversationView")?.inlineFileChangesCloseAll,
    [isExpanded, setIsExpanded] = React.useState(true);
  if (fileDiffData.length === 0) return null;
  var label = fileDiffData.length;
  label = `${label} File${label === 1 ? "" : "s"} With Changes`;
  return (
    <div className="relative flex flex-col w-full mb-2 border border-gray-500/10 bg-ide-editor-background rounded-lg">
      {isExpanded && (
        <div className="border-b border-border/50 max-h-48 overflow-y-auto bg-ide-editor-background p-1">
          <InlineFileDiffList fileDiffData={fileDiffData} />
        </div>
      )}
      <div className="flex min-h-[1.8rem] justify-between items-center px-2 py-1">
        <div className="flex items-center gap-x-2 overflow-hidden">
          <button
            type="button"
            data-testid="expand-button"
            className="flex flex-row items-center gap-1.5 cursor-pointer select-none text-sm font-medium hover:opacity-80 overflow-hidden bg-transparent border-none p-0 focus:outline-none"
            onClick={() => {
              setIsExpanded(!isExpanded);
            }}
          >
            <SymbolIcon name="description" size={14} className="text-muted-foreground flex-none" />
            <span className="whitespace-nowrap overflow-hidden text-ellipsis">{label}</span>
            {isExpanded ? (
              <SymbolIcon
                name="keyboard_arrow_up"
                size={14}
                className="text-muted-foreground flex-none"
              />
            ) : (
              <SymbolIcon
                name="keyboard_arrow_down"
                size={14}
                className="text-muted-foreground flex-none"
              />
            )}
          </button>
        </div>
        <div className="flex items-center gap-1">
          <InlineChangesActionButtons
            onAcceptAll={() => {
              inlineFileChangesCloseAll?.(true);
              return Promise.resolve();
            }}
            onRejectAll={() => {
              inlineFileChangesCloseAll?.(false);
              return Promise.resolve();
            }}
          />
        </div>
      </div>
    </div>
  );
}
function SelectionQuotePopup({
  selection: selection,
  onQuote: onQuote,
  onSideQuestion: onSideQuestion,
  onDismiss: onDismiss,
  containerRef: containerRef,
  shortcutLabel: shortcutLabel,
  sideQuestionShortcutLabel: sideQuestionShortcutLabel,
}) {
  var container = containerRef.current || document.body,
    logClickEvent = useLogClickEvent(),
    isMobileLayout = useIsMobileLayout();
  return ReactDOM.createPortal(
    <SelectionPopupContainer
      containerRef={containerRef}
      selection={selection}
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
      width={
        (shortcutLabel ? 120 : 85) +
        (onSideQuestion
          ? sideQuestionShortcutLabel
            ? isMobileLayout
              ? 180
              : 155
            : isMobileLayout
              ? 120
              : 105
          : 0)
      }
      className="selection-popup selection-quote-popup overflow-visible z-50"
    >
      {() => (
        <div
          className="agy-selection-pill surface-glass flex rounded-md bg-muted text-foreground border border-border shadow-sm overflow-hidden"
          onMouseDownCapture={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
          onPointerDownCapture={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          <button
            type="button"
            data-testid="selection-quote-button"
            className={joinClassNames(
              "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
              onSideQuestion ? "shrink-0" : "flex-1 min-w-0"
            )}
            onClick={(event) => {
              event.stopPropagation();
              logClickEvent(analyticsEvents.SELECTION_QUOTE_INSERT, "selection_quote_popup");
              onQuote();
            }}
          >
            <span className="text-sm whitespace-nowrap">Quote</span>
            {shortcutLabel && (
              <span className="text-sm opacity-50 whitespace-nowrap">{shortcutLabel}</span>
            )}
          </button>
          {onSideQuestion && (
            <button
              type="button"
              data-testid="selection-btw-button"
              className={joinClassNames(
                "flex items-center gap-1 justify-center px-2 py-1 transition-colors cursor-pointer hover:bg-secondary text-sm",
                "border-l border-border",
                "shrink-0"
              )}
              onClick={(event) => {
                event.stopPropagation();
                logClickEvent(
                  analyticsEvents.SELECTION_SIDE_QUESTION_INSERT,
                  "selection_quote_popup"
                );
                onSideQuestion();
              }}
            >
              <span className="text-sm whitespace-nowrap">Side Question</span>
              {sideQuestionShortcutLabel && (
                <span className="text-sm opacity-50 whitespace-nowrap">
                  {sideQuestionShortcutLabel}
                </span>
              )}
            </button>
          )}
        </div>
      )}
    </SelectionPopupContainer>,
    container
  );
}
export function QuoteSelectionWrapper({
  containerRef: containerRef,
  onSideQuestion: onSideQuestion,
  trajectorySlice: trajectorySlice,
  firstVisibleStep: firstVisibleStep,
  paginationRef: paginationRef,
  autoScrollRef: autoScrollRef,
  children: children,
}) {
  return (useFeatureManager().get("conversationView")?.quoteSelectionEnabled ?? false) ? (
    <QuoteSelectionHandler
      containerRef={containerRef}
      onSideQuestion={onSideQuestion}
      trajectorySlice={trajectorySlice}
      firstVisibleStep={firstVisibleStep}
      paginationRef={paginationRef}
      autoScrollRef={autoScrollRef}
    >
      {children}
    </QuoteSelectionHandler>
  ) : (
    <>{children}</>
  );
}
function QuoteSelectionHandler({
  containerRef: containerRef,
  onSideQuestion: onSideQuestion,
  trajectorySlice: trajectorySlice,
  firstVisibleStep: firstVisibleStep,
  paginationRef: paginationRef,
  autoScrollRef: autoScrollRef,
  children: children,
}) {
  var shortcutLabel = React.useRef(null),
    ref = containerRef || shortcutLabel,
    { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
    { selection: selection, clearSelection: clearSelection } = useTextSelection(ref),
    minVisibleStep = Math.max(0, firstVisibleStep ?? 0),
    ref2 = React.useRef(null),
    ref3 = React.useRef(),
    clearPendingScroll = React.useCallback(() => {
      if (ref2.current) {
        ref2.current = null;
        clearTimeout(ref3.current);
      }
    }, []),
    scheduleFallbackScroll = React.useCallback(
      (pendingScroll) => {
        clearTimeout(ref3.current);
        ref3.current = setTimeout(() => {
          if (ref2.current === pendingScroll) {
            var container = ref.current;
            clearPendingScroll();
            if (container) {
              scrollToQuotedMatch(
                pendingScroll.search,
                pendingScroll.originElement,
                container,
                true,
                () => {
                  autoScrollRef?.current?.stopAutoScroll();
                },
                "instant"
              );
            }
          }
        }, 5e3);
      },
      [autoScrollRef, ref, clearPendingScroll]
    );
  React.useLayoutEffect(
    () => () => {
      clearPendingScroll();
    },
    [clearPendingScroll]
  );
  var retryPendingScroll = React.useCallback(() => {
    var pendingScroll = ref2.current,
      targetStep = ref.current;
    if (pendingScroll && targetStep) {
      var sliceRange = trajectorySlice
          ? normalizeSliceRange(trajectorySlice.stepsSlice, trajectorySlice.totalStepsLength)
          : undefined,
        hasReachedTarget =
          sliceRange === undefined || sliceRange.startIndex <= pendingScroll.targetStep,
        canLoadMore =
          sliceRange !== undefined &&
          sliceRange.startIndex > minVisibleStep &&
          pendingScroll.expansions < 20 &&
          !!paginationRef?.current;
      if (
        scrollToQuotedMatch(
          pendingScroll.search,
          pendingScroll.originElement,
          targetStep,
          hasReachedTarget && !canLoadMore,
          () => {
            autoScrollRef?.current?.stopAutoScroll();
          },
          "instant"
        )
      ) {
        clearPendingScroll();
      } else {
        if (hasReachedTarget) {
          if (canLoadMore && sliceRange && paginationRef?.current) {
            targetStep = Math.max(minVisibleStep, sliceRange.startIndex - 50);
            pendingScroll.targetStep = targetStep;
            pendingScroll.expansions += 1;
            scheduleFallbackScroll(pendingScroll);
            paginationRef.current.navigateTo(targetStep);
          } else {
            clearPendingScroll();
          }
        }
      }
    }
  }, [
    scheduleFallbackScroll,
    autoScrollRef,
    ref,
    minVisibleStep,
    paginationRef,
    clearPendingScroll,
    trajectorySlice,
  ]);
  React.useLayoutEffect(() => {
    retryPendingScroll();
  }, [trajectorySlice, retryPendingScroll]);
  var scrollToQuote = React.useCallback(
    (search, originElement) => {
      search = search.replace(/\s+/g, " ").trim();
      var targetStep = ref.current;
      if (!search || !targetStep) return false;
      var sliceRange = trajectorySlice
          ? normalizeSliceRange(trajectorySlice.stepsSlice, trajectorySlice.totalStepsLength)
          : undefined,
        canLoadMore =
          sliceRange !== undefined &&
          sliceRange.startIndex > minVisibleStep &&
          !!paginationRef?.current;
      if (
        scrollToQuotedMatch(search, originElement, targetStep, !canLoadMore, () => {
          autoScrollRef?.current?.stopAutoScroll();
        })
      ) {
        clearPendingScroll();
        return true;
      }
      if (!canLoadMore || !sliceRange || !paginationRef?.current) {
        clearPendingScroll();
        return false;
      }
      autoScrollRef?.current?.stopAutoScroll();
      targetStep = Math.max(minVisibleStep, sliceRange.startIndex - 50);
      originElement = {
        search: search,
        originElement: originElement,
        targetStep: targetStep,
        expansions: 1,
      };
      ref2.current = originElement;
      scheduleFallbackScroll(originElement);
      paginationRef.current.navigateTo(targetStep);
      return true;
    },
    [
      scheduleFallbackScroll,
      autoScrollRef,
      ref,
      minVisibleStep,
      paginationRef,
      clearPendingScroll,
      trajectorySlice,
    ]
  );
  React.useLayoutEffect(() => {
    var container = ref.current;
    if (container) return registerScrollToQuoteCallback(container, scrollToQuote);
  }, [ref, scrollToQuote]);
  var [quotableSelection, setQuotableSelection] = React.useState(null);
  React.useEffect(() => {
    var container = ref.current,
      quotable = selection ? getQuotableSelection(container) : null;
    if (selection && container && quotable?.text) {
      var rects = null;
      if (quotable.rect) {
        rects = container.getBoundingClientRect();
        rects = {
          viewportRect: quotable.rect,
          localRect: new DOMRect(
            quotable.rect.left - rects.left + container.scrollLeft,
            quotable.rect.top - rects.top + container.scrollTop,
            quotable.rect.width,
            quotable.rect.height
          ),
          globalRect: new DOMRect(
            quotable.rect.left + window.scrollX,
            quotable.rect.top + window.scrollY,
            quotable.rect.width,
            quotable.rect.height
          ),
        };
      }
      setQuotableSelection({
        forSelection: selection,
        text: quotable.text,
        rects: rects,
      });
    } else setQuotableSelection(null);
  }, [selection, ref]);
  var selection2 = React.useMemo(
      () =>
        selection && quotableSelection && quotableSelection.forSelection === selection
          ? quotableSelection.rects
            ? {
                ...selection,
                ...quotableSelection.rects,
              }
            : selection
          : null,
      [quotableSelection, selection]
    ),
    getSelectedQuoteText = React.useCallback(
      () => (getQuotableSelection(ref.current)?.text ?? "") || quotableSelection?.text,
      [ref, quotableSelection]
    );
  containerRef = React.useCallback(() => {
    var editor = getLexicalEditor();
    if (editor) {
      var quoteText = getSelectedQuoteText();
      if (quoteText) {
        insertContextScopeMention(editor, createQuoteScopeItem(quoteText));
        editor.focus();
        if ((editor = editor.getRootElement?.()) && !editor.contains(document.activeElement)) {
          editor.focus({
            preventScroll: true,
          });
        }
      }
    }
    clearSelection();
  }, [getLexicalEditor, getSelectedQuoteText, clearSelection]);
  firstVisibleStep = React.useCallback(() => {
    if (onSideQuestion) {
      var quoteText = getSelectedQuoteText();
      clearSelection();
      if (quoteText) {
        onSideQuestion(quoteText);
      }
    }
  }, [onSideQuestion, getSelectedQuoteText, clearSelection]);
  var ref4 = React.useRef(false);
  React.useEffect(() => {
    ref4.current = false;
    if (selection2) {
      var handleSelectionChange = () => {
        var container = ref.current,
          selection = window.getSelection();
        if (!(
          container &&
          selection &&
          selection.rangeCount !== 0 &&
          !selection.isCollapsed &&
          (container.contains(selection.anchorNode) || container.contains(selection.focusNode))
        )) {
          ref4.current = true;
        }
      };
      document.addEventListener("selectionchange", handleSelectionChange);
      return () => {
        document.removeEventListener("selectionchange", handleSelectionChange);
      };
    }
  }, [selection2, ref]);
  useCommandHandler(selection2 ? "insertQuoteSelection" : undefined, containerRef, undefined, {
    canExecute: () => !ref4.current,
  });
  useCommandHandler(
    selection2 && onSideQuestion ? "insertSideQuestionSelection" : undefined,
    firstVisibleStep,
    undefined,
    {
      canExecute: () => !ref4.current && !isEditableElement(document.activeElement),
    }
  );
  shortcutLabel = useKeybindingLabel("insertQuoteSelection");
  var sideQuestionShortcutLabel = useKeybindingLabel("insertSideQuestionSelection"),
    value = React.useMemo(
      () => ({
        selection: selection2,
        scrollToQuote: scrollToQuote,
      }),
      [selection2, scrollToQuote]
    );
  return (
    <QuoteSelectionContext.Provider value={value}>
      <div ref={ref} className="relative w-full" data-quotable-root="true">
        {children}
        {selection2 && (
          <SelectionQuotePopup
            selection={selection2}
            onQuote={containerRef}
            onSideQuestion={onSideQuestion ? firstVisibleStep : undefined}
            onDismiss={clearSelection}
            containerRef={ref}
            shortcutLabel={shortcutLabel}
            sideQuestionShortcutLabel={sideQuestionShortcutLabel}
          />
        )}
      </div>
    </QuoteSelectionContext.Provider>
  );
}
export function useQuoteInSideQuestion({
  cascadeId: cascadeId,
  trajectoryType: trajectoryType,
  hasSteps: hasSteps,
  hostTreeId: hostTreeId,
}) {
  var dispatch = useDispatch(),
    panelScope = usePanelScope(),
    openAuxTab = useOpenAuxTab(),
    openConversationFromSource = useOpenConversationFromSource(),
    isSideQuestionViewEnabled = useIsSideQuestionViewEnabled(cascadeId),
    selector = useSelector((state) => findAncestorCascadeInScope(state, cascadeId, hostTreeId)),
    selector2 = useSelector((state) => {
      if (!cascadeId) return true;
      state = getTrajectorySummary(state, cascadeId);
      return (
        !!state?.annotations?.archived ||
        state?.trajectoryType === cortexPb.CortexTrajectoryType.SIDE_QUESTION
      );
    });
  panelScope = hostTreeId != null ? !!selector : panelScope?.kind === "cascadeId";
  var canQuoteInSideQuestion =
    !!cascadeId &&
    hasSteps &&
    panelScope &&
    isSideQuestionViewEnabled &&
    !selector2 &&
    trajectoryType !== cortexPb.CortexTrajectoryType.SIDE_QUESTION;
  trajectoryType = React.useCallback(
    (text) => {
      if (canQuoteInSideQuestion && cascadeId && hasNonEmptyQuoteContent(text)) {
        openAuxTab(
          {
            type: "sideQuestionView",
            sideQuestionView: {},
          },
          undefined,
          {
            panelScope: {
              kind: "cascadeId",
              cascadeId: cascadeId,
            },
            source: "selection_quote_popup",
          }
        );
        if (typeof text === "string") {
          dispatch(
            enqueueDraftSideQuestionQuote({
              parentCascadeId: cascadeId,
              text: text,
            })
          );
        } else {
          dispatch(
            enqueueDraftSideQuestionQuote({
              parentCascadeId: cascadeId,
              scopeItem: text,
            })
          );
        }
        if (selector) {
          openConversationFromSource(selector, cascadeId, {
            tab: tabId,
          });
        }
      }
    },
    [cascadeId, dispatch, canQuoteInSideQuestion, openConversationFromSource, openAuxTab, selector]
  );
  return canQuoteInSideQuestion ? trajectoryType : undefined;
}
function getAuthStatusBanner(authStatus, onClick) {
  if (authStatus === "validatingLogin")
    return {
      key: "auth-status",
      message: "Authenticating...",
    };
  if (authStatus === "loginError")
    return {
      key: "auth-status",
      message: "There was an error with your authentication. To log in, click ",
      action: {
        label: "here",
        onClick: onClick,
      },
    };
  if (
    authStatus &&
    authStatus !== "signedIn" &&
    authStatus !== "uninitialized" &&
    authStatus !== "projectPicker"
  )
    return authStatus === "signedOut"
      ? {
          key: "auth-status",
          message: "To use the agent, please login ",
          action: {
            label: "here",
            onClick: onClick,
          },
        }
      : {
          key: "auth-status",
          message: "Log in to use the agent",
        };
}
function attachBannerInstructionsActions(banners, onOpenInstructions) {
  return banners.map((item) =>
    item.action?.InstructionsComponent
      ? {
          ...item,
          action: {
            ...item.action,
            onClick: () => {
              onOpenInstructions(item.action.label, item.action.InstructionsComponent);
            },
          },
        }
      : item
  );
}
function countUserInputSteps(current) {
  if (current !== undefined)
    return current.filter((item) => item.type === cortexPb.CortexStepType.USER_INPUT).length;
}
function countToolCallSteps(current) {
  if (current !== undefined)
    return current.filter((item) => item.metadata?.toolCall !== undefined).length;
}
function useConversationLoadTelemetry(current, isLoading, isStarting, current2, length) {
  var analyticsService = useAnalyticsService(),
    ref = React.useRef(current),
    undefinedRef = React.useRef(undefined),
    ref2 = React.useRef(current2);
  React.useEffect(() => {
    ref2.current = current2;
  }, [current2]);
  var ref3 = React.useRef(length);
  React.useEffect(() => {
    ref3.current = length;
  }, [length]);
  React.useEffect(() => {
    if (current !== ref.current) {
      ref.current = current;
      undefinedRef.current = current ? performance.now() : undefined;
    }
  }, [current]);
  React.useEffect(() => {
    if (current && !isLoading && !isStarting)
      if (hasLoggedColdConversationLoad) {
        if (undefinedRef.current !== undefined) {
          latencyMs = undefinedRef.current;
          turnCount = countUserInputSteps(ref2.current);
          toolCallCount = countToolCallSteps(ref2.current);
          workspaceCount = ref3.current;
          length = ref2.current?.length;
          latencyMs = Math.round(performance.now() - latencyMs);
          extra = {
            loadType: "switch",
            switchLoadLatencyMs: latencyMs.toString(),
          };
          if (turnCount !== undefined) extra.turnCount = turnCount.toString();
          if (toolCallCount !== undefined) extra.toolCallCount = toolCallCount.toString();
          if (workspaceCount !== undefined) extra.workspaceCount = workspaceCount.toString();
          if (length !== undefined) extra.stepCount = length.toString();
          analyticsService.fireEvent("conversation_load_completed", {
            extra: extra,
          });
          console.info(`[ConversationLoad] Switch completed: ${latencyMs}ms`);
          undefinedRef.current = undefined;
        }
      } else {
        hasLoggedColdConversationLoad = true;
        undefinedRef.current = undefined;
        var turnCount = countUserInputSteps(ref2.current),
          toolCallCount = countToolCallSteps(ref2.current),
          workspaceCount = ref3.current,
          length = ref2.current?.length,
          latencyMs = Math.round(performance.now()),
          extra = {
            loadType: "cold",
            coldLoadLatencyMs: latencyMs.toString(),
          };
        if (turnCount !== undefined) {
          extra.turnCount = turnCount.toString();
        }
        if (toolCallCount !== undefined) {
          extra.toolCallCount = toolCallCount.toString();
        }
        if (workspaceCount !== undefined) {
          extra.workspaceCount = workspaceCount.toString();
        }
        if (length !== undefined) {
          extra.stepCount = length.toString();
        }
        analyticsService.fireEvent("conversation_load_completed", {
          extra: extra,
        });
        console.info(`[ConversationLoad] Cold load completed: ${latencyMs}ms`);
      }
  }, [current, isLoading, isStarting, analyticsService]);
}
export function useNextFrameReady(value, initialReady = true, shouldReset = () => true) {
  var [prevValue, setPrevValue] = React.useState(value),
    [isReady, setIsReady] = React.useState(initialReady);
  if (value !== prevValue) {
    setPrevValue(value);
    if (shouldReset(prevValue, value)) {
      setIsReady(false);
    }
  }
  React.useEffect(() => {
    if (!isReady) {
      var frameId = requestAnimationFrame(() => {
        setIsReady(true);
      });
      return () => {
        cancelAnimationFrame(frameId);
      };
    }
  }, [isReady]);
  return isReady;
}
function cloneQuestionResponses(responses) {
  return responses.map((item) => ({
    selectedOptionIds: [...item.selectedOptionIds],
    writeInResponse: item.writeInResponse,
    skipped: item.skipped,
  }));
}
function hasQuestionResponse2(response) {
  return !(
    !response ||
    !(response.skipped || response.selectedOptionIds.length > 0 || response.writeInResponse !== "")
  );
}
function areQuestionResponsesEqual(responseA, responseB) {
  var writeInResponse = responseA?.writeInResponse ?? "",
    writeInResponse2 = responseB?.writeInResponse ?? "",
    selectedOptionIds = responseA?.selectedOptionIds ?? [],
    selectedOptionIds2 = responseB?.selectedOptionIds ?? [];
  return (
    !!responseA?.skipped === !!responseB?.skipped &&
    writeInResponse === writeInResponse2 &&
    selectedOptionIds.length === selectedOptionIds2.length &&
    selectedOptionIds.every((item, index) => item === selectedOptionIds2[index])
  );
}
function getEffectiveWriteInResponse(question, selectedOptionIds, writeInResponse) {
  return !question?.isMultiSelect && (selectedOptionIds?.length ?? 0) > 0
    ? ""
    : (writeInResponse ?? "");
}
function useActiveQuestionStep(stepsInSlice, activeTrajectoryId) {
  var waitingSteps = useWaitingSteps(stepsInSlice);
  return React.useMemo(() => {
    var activeStepIndex = waitingSteps
        .map(resolveTypedTrajectoryStep)
        .find((item) => item.step.case === "askQuestion"),
      hasActiveQuestion = !!activeStepIndex,
      questions = activeStepIndex?.step.value?.questions ?? [],
      stepIndex = activeStepIndex?.metadata?.sourceTrajectoryStepInfo?.stepIndex;
    activeStepIndex =
      stepIndex !== undefined
        ? stepIndex
        : activeStepIndex
          ? stepsInSlice.indexOf(activeStepIndex)
          : -1;
    return {
      hasActiveQuestion: hasActiveQuestion,
      activeQuestions: questions,
      activeTrajectoryId: activeTrajectoryId,
      activeStepIndex: activeStepIndex,
    };
  }, [waitingSteps, stepsInSlice, activeTrajectoryId]);
}
function useAnimatedPresenceList(items, getKey) {
  var live = items.map((item) => ({
      item: item,
      key: getKey(item),
    })),
    liveKeys = live.map((item) => item.key),
    listKey = liveKeys.join("\x00"),
    [liveSnapshot, setLiveSnapshot] = React.useState(() => ({
      listKey: listKey,
      live: live,
    })),
    [visibleKeys, setVisibleKeys] = React.useState(() => new Set(liveKeys)),
    [exitingItems, setExitingItems] = React.useState([]);
  if (liveSnapshot.listKey !== listKey) {
    let set = new Set(liveKeys),
      expiresAt = Date.now() + 500;
    setLiveSnapshot({
      listKey: listKey,
      live: live,
    });
    setExitingItems((prevExiting) => {
      var keptExiting = prevExiting.filter((item) => !set.has(item.key)),
        set2 = new Set(keptExiting.map((item) => item.key)),
        newlyExiting = liveSnapshot.live
          .map((entry, index) => ({
            entry: entry,
            index: index,
          }))
          .filter(({ entry: entry }) => !set.has(entry.key) && !set2.has(entry.key))
          .map(({ entry: entry, index: index }) => ({
            ...entry,
            expiresAt: expiresAt,
            anchorKey: liveSnapshot.live.slice(index + 1).find((item) => set.has(item.key))?.key,
          }));
      return newlyExiting.length === 0 && keptExiting.length === prevExiting.length
        ? prevExiting
        : [...keptExiting, ...newlyExiting];
    });
    setVisibleKeys((prevVisible) => {
      var set2 = new Set([...prevVisible].filter((item) => set.has(item)));
      return set2.size === prevVisible.size ? prevVisible : set2;
    });
  }
  var enteringKeysStr = liveKeys.filter((item) => !visibleKeys.has(item)).join("\x00");
  React.useEffect(() => {
    if (enteringKeysStr !== "") {
      var enteringKeys = enteringKeysStr.split("\x00"),
        innerRafId = 0,
        outerRafId = requestAnimationFrame(() => {
          innerRafId = requestAnimationFrame(() => {
            setVisibleKeys((prevVisible) => new Set([...prevVisible, ...enteringKeys]));
          });
        });
      return () => {
        cancelAnimationFrame(outerRafId);
        cancelAnimationFrame(innerRafId);
      };
    }
  }, [enteringKeysStr]);
  React.useEffect(() => {
    if (exitingItems.length !== 0) {
      var nextExpiry = Math.min(...exitingItems.map((item) => item.expiresAt)),
        timeoutId = window.setTimeout(
          () => {
            var now = Date.now();
            setExitingItems((prevExiting) => {
              var remainingExiting = prevExiting.filter((item) => item.expiresAt > now);
              return remainingExiting.length === prevExiting.length
                ? prevExiting
                : remainingExiting;
            });
          },
          Math.max(0, nextExpiry - Date.now())
        );
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [exitingItems]);
  items = live.map((item) => ({
    ...item,
    show: visibleKeys.has(item.key),
  }));
  if (exitingItems.length === 0) return items;
  var map = new Map();
  for (let exitingItem of exitingItems) {
    let bucket = map.get(exitingItem.anchorKey);
    if (bucket) {
      bucket.push(exitingItem);
    } else {
      map.set(exitingItem.anchorKey, [exitingItem]);
    }
  }
  var result = [],
    appendAnchored = (key) => {
      for (let anchoredItem of map.get(key) ?? []) {
        appendAnchored(anchoredItem.key);
        result.push({
          item: anchoredItem.item,
          key: anchoredItem.key,
          show: false,
        });
      }
    };
  for (let liveEntry of items) {
    appendAnchored(liveEntry.key);
    result.push(liveEntry);
  }
  appendAnchored(undefined);
  return result;
}
function RunningItemRow({ item: item }) {
  var intents = useBrowserSubagentIntents(
      item.browserSubagentConversationId,
      !!item.browserSubagentConversationId
    ),
    [shouldShow, setShouldShow] = React.useState(true),
    id = React.useId(),
    hasIntents = intents.length > 0,
    browserStepCount = getBrowserStepCount(intents);
  return (
    <div className="flex flex-col shrink-0">
      <div className="flex items-center gap-1.5 mb-0.5 text-secondary-foreground hover:text-foreground h-6 group agy-hover-row relative overflow-hidden cursor-pointer shrink-0">
        <button
          type="button"
          className="agy-hover-label flex items-center gap-1.5 flex-1 min-w-0 text-left border-none bg-transparent outline-none cursor-pointer focus-visible:ring-1 focus-visible:ring-ring rounded-sm"
          onClick={item.onClick}
        >
          {item.icon}
          <div className="flex items-center gap-1 min-w-0" data-tooltip-id={item.labelTooltipId}>
            <span className={`truncate ${item.fontClass ?? ""}`}>{item.label}</span>
            {item.needsAttention && (
              <span className="text-muted-foreground group-hover:text-secondary-foreground whitespace-nowrap">
                Needs Attention
              </span>
            )}
            {item.detail}
          </div>
        </button>
        {hasIntents && (
          <button
            type="button"
            data-testid="running-subagent-steps-toggle"
            aria-expanded={shouldShow}
            aria-controls={id}
            aria-label={`${shouldShow ? "Hide" : "Show"} ${formatBrowserStepCount(browserStepCount)}`}
            onClick={(event) => {
              event.stopPropagation();
              setShouldShow((prev) => !prev);
            }}
            className={joinClassNames(
              "flex items-center gap-0.5 shrink-0 px-1 py-0.5 rounded text-sm text-muted-foreground hover:text-foreground hover:bg-border/50 border-none bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              item.onStop && "mr-7"
            )}
          >
            {!shouldShow && <BrowserFavicon faviconDataUrl={intents.at(-1)?.faviconDataUrl} />}
            <span className="tabular-nums">{formatBrowserStepCount(browserStepCount)}</span>
            <SymbolIcon
              name="keyboard_arrow_down"
              size={14}
              className={joinClassNames(
                "shrink-0 pointer-events-none transition-transform duration-150",
                !shouldShow && "-rotate-90"
              )}
            />
          </button>
        )}
        {item.labelTooltipId && (
          <CompactTooltipBaseUi id={item.labelTooltipId} place="top">
            <div
              style={{
                maxWidth: `min(${maxWidth}, calc(100vw - 32px))`,
              }}
              className="whitespace-pre-wrap break-all"
            >
              {item.label}
            </div>
          </CompactTooltipBaseUi>
        )}
        {item.onStop && (
          <>
            <div
              className={joinClassNames(
                "agy-hover-actions absolute top-0 bottom-0 right-0 flex items-center justify-end gap-px",
                !hasIntents && "pl-3",
                "can-hover:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-has-[:focus-visible]:opacity-100 has-[:focus-visible]:opacity-100"
              )}
              style={
                hasIntents
                  ? undefined
                  : {
                      background:
                        "linear-gradient(to right, transparent 0%, var(--card-border) 25%)",
                    }
              }
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={item.onStop}
                aria-label={item.tooltipContent ?? "Stop"}
                data-tooltip-id={item.tooltipId}
                className="mr-0.5"
              >
                <SymbolIcon
                  name="stop_circle"
                  size={16}
                  className="text-secondary-foreground hover:text-foreground transition-colors"
                />
              </Button>
            </div>
            {item.tooltipId && (
              <CompactTooltipBaseUi
                id={item.tooltipId}
                content={item.tooltipContent ?? "Stop"}
                place="left"
              />
            )}
          </>
        )}
      </div>
      {hasIntents && (
        <AnimatedCollapse
          shouldShow={shouldShow}
          durationMs={150}
          easingClassName="ease-expo-out"
          className="shrink-0"
        >
          <div data-testid="running-subagent-browser-steps" className="pl-5 pr-1 pb-1.5 pt-0.5">
            <BrowserSubagentStepsList id={id} intents={intents} running />
          </div>
        </AnimatedCollapse>
      )}
    </div>
  );
}
function isCascadeActiveOrCanceling(agentState) {
  agentState =
    agentState?.executorLoopStatus === cortexPb.CascadeRunStatus.UNSPECIFIED
      ? agentState.status
      : agentState?.executorLoopStatus;
  return (
    agentState === cortexPb.CascadeRunStatus.RUNNING ||
    agentState === cortexPb.CascadeRunStatus.CANCELING
  );
}
function waitForCascadeIdle(optionalAgentStateProvider) {
  return optionalAgentStateProvider &&
    isCascadeActiveOrCanceling(optionalAgentStateProvider.getState())
    ? new Promise((resolve) => {
        var settled = false,
          finish = () => {
            if (!settled) {
              settled = true;
              clearTimeout(timeoutId);
              disposable.dispose();
              resolve();
            }
          },
          disposable = optionalAgentStateProvider.onDidChange(() => {
            if (!isCascadeActiveOrCanceling(optionalAgentStateProvider.getState())) {
              finish();
            }
          }),
          timeoutId = setTimeout(finish, 2e3);
        if (!isCascadeActiveOrCanceling(optionalAgentStateProvider.getState())) {
          finish();
        }
      })
    : Promise.resolve();
}
function toLocalFileUriString(uriString) {
  try {
    var uri = parseUri(uriString);
  } catch {
    return uriString;
  }
  return remoteUriToFileUri(uri).toString();
}
function createUriContextScopeItem(scopeCase, absoluteUri) {
  return create(codeiumCommonPb.ContextScopeItemSchema, {
    scopeItem: {
      case: scopeCase,
      value: {
        absoluteUri: absoluteUri,
      },
    },
  });
}
function normalizeScopeItemToLocalUri(item) {
  if (item.scopeItem.case !== "file" && item.scopeItem.case !== "directory") return item;
  var absoluteUri = item.scopeItem.value.absoluteUri,
    localUri = toLocalFileUriString(absoluteUri);
  return localUri === absoluteUri ? item : createUriContextScopeItem(item.scopeItem.case, localUri);
}
async function statScopeItemKind(context, uri, conversationId) {
  try {
    let statResult = await context.stat(uri, {
      conversationId: conversationId,
    });
    if (statResult.type === 2) return "directory";
    if (statResult.type === 1) return "file";
  } catch {}
}
async function resolveDroppedScopeItem(item, context, options) {
  if (item.scopeItem.case !== "file" && item.scopeItem.case !== "directory") return item;
  var absoluteUri = item.scopeItem.value.absoluteUri;
  let localUri = toLocalFileUriString(absoluteUri);
  if (options.unconfirmedUris?.has(absoluteUri)) {
    absoluteUri = localUri;
    try {
      var provider = parseUri(absoluteUri).scheme === "file" ? (context.get("") ?? null) : null;
    } catch {
      provider = null;
    }
  } else provider = null;
  let resolvedKind = (context = provider)
    ? await statScopeItemKind(context, localUri, options.conversationId)
    : undefined;
  return createUriContextScopeItem(resolvedKind ?? item.scopeItem.case, localUri);
}
function resolveDroppedScopeItems(items, context, options = {}) {
  return Promise.all(items.map((item) => resolveDroppedScopeItem(item, context, options)));
}
function ConversationDragDropOverlay({
  convoViewContainerRef: convoViewContainerRef,
  cascadeId: cascadeId,
}) {
  var { getLexicalEditor: getLexicalEditor, inputBoxRef: inputBoxRef } =
      React.useContext(InputBoxContext),
    dragAndDropConfig = useFeatureManager().get("dragAndDrop"),
    requireShiftKey = dragAndDropConfig?.requireShiftKey ?? false,
    preferLocalUriFileMentions = dragAndDropConfig?.preferLocalUriFileMentions ?? false,
    context = React.useContext(FileSystemProvidersContext),
    dispatch = useDispatch(),
    dragOverCascade = useSelector(selectDragOverChatCascadeId),
    selector = useSelector(selectPendingChatDrop);
  dragOverCascade = cascadeId != null && dragOverCascade === cascadeId;
  var checkMacOsFileAccess = useCheckMacOsFileAccess(),
    validateFileAccess = React.useCallback(
      async (droppedItems) => {
        let accessError = await checkMacOsFileAccess(
          droppedItems.flatMap((item) =>
            item.scopeItem.case === "file" || item.scopeItem.case === "directory"
              ? [item.scopeItem.value.absoluteUri]
              : []
          )
        );
        if (accessError) {
          inputBoxRef.current?.showUploadError?.(accessError);
        }
      },
      [checkMacOsFileAccess, inputBoxRef]
    ),
    insertDroppedItems = React.useCallback(
      (droppedItems) => {
        var lexicalEditor = getLexicalEditor();
        if (lexicalEditor) {
          for (let scopeItem of droppedItems) insertContextScopeMention(lexicalEditor, scopeItem);
          validateFileAccess(droppedItems);
        }
      },
      [getLexicalEditor, validateFileAccess]
    ),
    handleDrop = React.useCallback(
      ({ items: items, unconfirmedUris: unconfirmedUris }) => {
        if (unconfirmedUris.size === 0) {
          insertDroppedItems(items.map(normalizeScopeItemToLocalUri));
        } else {
          resolveDroppedScopeItems(items, context, {
            conversationId: cascadeId,
            unconfirmedUris: unconfirmedUris,
          }).then(insertDroppedItems);
        }
      },
      [cascadeId, context, insertDroppedItems]
    ),
    handleFallbackDrop = React.useCallback(
      (items) => {
        handleDrop({
          items: items,
          unconfirmedUris: new Set(),
        });
      },
      [handleDrop]
    ),
    canAgentReadLocalPaths = React.useCallback(
      () => inputBoxRef.current?.agentCanReadLocalPaths?.() ?? true,
      [inputBoxRef]
    ),
    { logEvent: logEvent } = useLogEvent(),
    onUnhandledDrop = React.useCallback(
      (droppedFiles) => {
        droppedFiles = countUnhandledDroppedFiles(droppedFiles, {
          agentCanReadLocalPaths: canAgentReadLocalPaths(),
          preferLocalUriFileMentions: preferLocalUriFileMentions,
        });
        if (droppedFiles !== 0) {
          logEvent(analyticsEvents.FILE_DROP_UNHANDLED, {
            extra: {
              fileCount: String(droppedFiles),
            },
          });
        }
      },
      [canAgentReadLocalPaths, logEvent, preferLocalUriFileMentions]
    ),
    windowDropTransfer = React.useMemo(
      () =>
        createWindowDropContextTransfer(canAgentReadLocalPaths, {
          preferLocalUriFileMentions: preferLocalUriFileMentions,
        }),
      [canAgentReadLocalPaths, preferLocalUriFileMentions]
    ),
    contextScopeTransfer = React.useMemo(
      () =>
        bindContextScopeDataTransfer(canAgentReadLocalPaths, {
          preferLocalUriFileMentions: preferLocalUriFileMentions,
        }),
      [canAgentReadLocalPaths, preferLocalUriFileMentions]
    );
  React.useEffect(() => {
    if (selector && selector.cascadeId === cascadeId) {
      var lexicalEditor = getLexicalEditor();
      if (lexicalEditor) {
        var payload = selector.payload;
        if (payload.type === "file") {
          insertFileScopeMention(lexicalEditor, payload.absoluteUri);
        } else {
          insertContextScopeMention(
            lexicalEditor,
            create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "conversation",
                value: create(codeiumCommonPb.ConversationScopeItemSchema, {
                  id: payload.conversationId,
                  title: payload.title,
                }),
              },
            })
          );
        }
      }
      dispatch(setPendingChatDrop(null));
    }
  }, [selector, cascadeId, getLexicalEditor, dispatch]);
  var { isDraggedOver: isDraggedOver, isShiftRequiredAndMissing: isShiftRequiredAndMissing } =
    useWindowDragDropTarget(handleDrop, convoViewContainerRef, windowDropTransfer, {
      requireShiftKey: requireShiftKey,
      onUnhandledDrop: onUnhandledDrop,
    });
  useDragEndDropFallback(
    handleFallbackDrop,
    convoViewContainerRef,
    contextScopeTransfer,
    dragAndDropConfig?.dropOnDragEndFallback ?? false
  );
  dragAndDropConfig = getLexicalEditor();
  dragAndDropConfig =
    inputBoxRef.current?.getInputCardElement?.() ?? dragAndDropConfig?.getRootElement();
  return (isDraggedOver || dragOverCascade) &&
    convoViewContainerRef.current &&
    dragAndDropConfig ? (
    <>
      <ConversationViewDragTint
        style={extractRectBounds(convoViewContainerRef.current.getBoundingClientRect())}
      />
      {ReactDOM.createPortal(
        <InputCardDragHighlight>
          {isShiftRequiredAndMissing && (
            <span className="flex items-center gap-1.5">
              {"Hold "}
              <ShiftKeyBadge />
              {" to add to Agent"}
            </span>
          )}
        </InputCardDragHighlight>,
        dragAndDropConfig
      )}
    </>
  ) : null;
}
function extractRectBounds(rect) {
  if (rect)
    return {
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    };
}
function hasScrollableAncestor(behavior, boundary) {
  for (; behavior && behavior !== boundary;) {
    if (behavior instanceof HTMLElement) {
      let { overflowY: overflowY } = window.getComputedStyle(behavior);
      if (
        (overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay") &&
        behavior.scrollHeight > behavior.clientHeight
      )
        return true;
    }
    behavior = behavior.parentElement;
  }
  return false;
}
function useConversationKeyboardScroll({
  containerRef: containerRef,
  autoScrollRef: autoScrollRef,
  cascadeId: cascadeId,
}) {
  var isCascadeFocused = useIsCascadeFocused(cascadeId),
    { inputBoxRef: inputBoxRef, getLexicalEditor: getLexicalEditor } =
      React.useContext(InputBoxContext),
    handleKeyDown = React.useCallback(
      (event) => {
        if (
          isCascadeFocused &&
          !event.defaultPrevented &&
          KEYBOARD_SCROLL_KEYS.has(event.key) &&
          !(event.shiftKey || event.ctrlKey || event.metaKey || event.altKey)
        ) {
          var top = containerRef.current;
          if (top && document.body.contains(top)) {
            var behavior = document.activeElement,
              scrollContainer = getLexicalEditor(),
              editorRoot = scrollContainer?.getRootElement() ?? null;
            editorRoot = !(
              !editorRoot ||
              !behavior ||
              (behavior !== editorRoot && !editorRoot.contains(behavior))
            );
            if (
              !behavior ||
              !(
                behavior instanceof HTMLInputElement ||
                behavior instanceof HTMLTextAreaElement ||
                behavior.getAttribute("contenteditable") === "true"
              ) ||
              editorRoot
            ) {
              if (editorRoot) {
                if (
                  event.key === "Home" ||
                  event.key === "End" ||
                  event.key === "ArrowUp" ||
                  event.key === "ArrowDown"
                ) {
                  scrollContainer = scrollContainer
                    ? scrollContainer.getEditorState().read(() => !isEditorContentEmpty())
                    : false;
                  var hasMediaAttachments =
                    (inputBoxRef.current?.getMediaAttachments().length ?? 0) > 0;
                  if (scrollContainer || hasMediaAttachments) return;
                }
              } else {
                scrollContainer = !(!behavior || (top !== behavior && !top.contains(behavior)));
                hasMediaAttachments =
                  !behavior || behavior === document.body || behavior === document.documentElement;
                if (
                  (!scrollContainer && !hasMediaAttachments) ||
                  (hasMediaAttachments &&
                    document.querySelector('[role="dialog"], [role="alertdialog"]'))
                )
                  return;
              }
              scrollContainer = autoScrollRef.current?.viewportRef.current ?? top;
              if (
                !editorRoot &&
                behavior &&
                (((editorRoot = behavior.closest(".no-focus-agent-input")) &&
                  editorRoot !== top &&
                  editorRoot !== scrollContainer) ||
                  (scrollContainer.contains(behavior) &&
                    hasScrollableAncestor(behavior, scrollContainer)))
              )
                return;
              top = Math.max(scrollContainer.clientHeight * 0.85, 100);
              behavior = event.repeat ? "auto" : "smooth";
              if (event.key === "PageUp") {
                event.preventDefault();
                event.stopPropagation();
                scrollContainer.scrollBy({
                  top: -top,
                  behavior: behavior,
                });
              } else {
                if (event.key === "PageDown") {
                  event.preventDefault();
                  event.stopPropagation();
                  scrollContainer.scrollBy({
                    top: top,
                    behavior: behavior,
                  });
                } else {
                  if (event.key === "ArrowUp") {
                    event.preventDefault();
                    event.stopPropagation();
                    autoScrollRef.current?.stopAutoScroll();
                    scrollContainer.scrollBy({
                      top: -60,
                      behavior: behavior,
                    });
                  } else {
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      event.stopPropagation();
                      scrollContainer.scrollBy({
                        top: 60,
                        behavior: behavior,
                      });
                    } else {
                      if (event.key === "Home") {
                        event.preventDefault();
                        event.stopPropagation();
                        scrollContainer.scrollTo({
                          top: 0,
                          behavior: behavior,
                        });
                      } else {
                        if (event.key === "End") {
                          event.preventDefault();
                          event.stopPropagation();
                          if (autoScrollRef.current?.forceScrollToBottom) {
                            autoScrollRef.current.forceScrollToBottom();
                          } else {
                            scrollContainer.scrollTo({
                              top: scrollContainer.scrollHeight,
                              behavior: behavior,
                            });
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      [isCascadeFocused, containerRef, autoScrollRef, getLexicalEditor, inputBoxRef]
    );
  React.useEffect(() => {
    if (isCascadeFocused) {
      var onWindowKeyDown = (event) => {
        var activeElement = document.activeElement;
        if (!(
          activeElement &&
          activeElement !== document.body &&
          activeElement !== document.documentElement
        )) {
          handleKeyDown(event);
        }
      };
      window.addEventListener("keydown", onWindowKeyDown, false);
      return () => {
        window.removeEventListener("keydown", onWindowKeyDown, false);
      };
    }
  }, [isCascadeFocused, handleKeyDown]);
  return {
    handleKeyDown: handleKeyDown,
  };
}
function usePreserveScrollOnShrink(viewportRef, contentRef, elementBelowRef) {
  React.useEffect(() => {
    var viewport = viewportRef.current,
      content = contentRef.current,
      elementBelow = elementBelowRef?.current;
    if (viewport && content && elementBelow) {
      var prevBelowHeight = elementBelow.offsetHeight,
        scrollTop = viewport.scrollTop,
        minHeight = 0,
        extraMinHeight = 0,
        handleResizeOrScroll = () => {
          var offsetHeight = elementBelow.offsetHeight,
            heightDelta = offsetHeight - prevBelowHeight;
          if (heightDelta < 0) {
            heightDelta = scrollTop + viewport.clientHeight - viewport.scrollHeight;
            if (heightDelta > 0) {
              minHeight = content.offsetHeight + heightDelta;
              extraMinHeight += heightDelta;
              content.style.minHeight = `${minHeight}px`;
              viewport.scrollTop = scrollTop;
            }
          } else {
            if (heightDelta > 0 && extraMinHeight > 0) {
              heightDelta = Math.min(heightDelta, extraMinHeight);
              minHeight -= heightDelta;
              extraMinHeight -= heightDelta;
              content.style.minHeight = extraMinHeight > 0 ? `${minHeight}px` : "";
            }
          }
          prevBelowHeight = offsetHeight;
          scrollTop = viewport.scrollTop;
        },
        resizeObserver = new ResizeObserver(handleResizeOrScroll);
      resizeObserver.observe(elementBelow);
      viewport.addEventListener("scroll", handleResizeOrScroll, {
        passive: true,
      });
      return () => {
        resizeObserver.disconnect();
        viewport.removeEventListener("scroll", handleResizeOrScroll);
        content.style.minHeight = "";
      };
    }
  }, [viewportRef, contentRef, elementBelowRef]);
}
function ConversationLoadTracker({
  cascadeId: cascadeId,
  isLoading: isLoading,
  isStarting: isStarting,
}) {
  var optimisticTrajectorySelector = useOptimisticTrajectorySelector(
      cascadeId,
      trajectoryStepsInSliceSelector
    ),
    workspaceUris = useWorkspaceUris(cascadeId);
  useConversationLoadTelemetry(
    cascadeId,
    isLoading,
    isStarting,
    optimisticTrajectorySelector,
    workspaceUris.length
  );
  return null;
}
function collectVisibleCardDeckSlots(container) {
  var slots = [];
  for (let child of Array.from(container.children)) {
    container = child.dataset.cardDeckSlot;
    if (container !== undefined && child.childElementCount > 0) slots.push(container);
  }
  return slots;
}
function areArraysShallowEqual2(arrA, arrB) {
  return arrA.length === arrB.length && arrA.every((item, index) => item === arrB[index]);
}
function CardDeckCarousel({ label: label, children: children, className: className }) {
  children = React.Children.toArray(children).filter(React.isValidElement);
  var ref = React.useRef(null),
    [visibleSlots, setVisibleSlots] = React.useState([]),
    [selectedIndex, setSelectedIndex] = React.useState(0);
  React.useLayoutEffect(() => {
    var container = ref.current;
    if (container) {
      var syncSlots = () => {
        var nextSlots = collectVisibleCardDeckSlots(container);
        setVisibleSlots((prevSlots) =>
          areArraysShallowEqual2(prevSlots, nextSlots) ? prevSlots : nextSlots
        );
      };
      syncSlots();
      var mutationObserver = new MutationObserver(syncSlots);
      mutationObserver.observe(container, {
        childList: true,
        subtree: true,
      });
      return () => {
        mutationObserver.disconnect();
      };
    }
  }, []);
  var length = visibleSlots.length,
    activeIndex = length === 0 ? 0 : Math.min(selectedIndex, length - 1),
    activeSlotKey = visibleSlots[activeIndex],
    hasMultipleCards = length > 1,
    handleClick = React.useCallback(() => {
      setSelectedIndex(activeIndex === 0 ? length - 1 : activeIndex - 1);
    }, [activeIndex, length]),
    handleClick2 = React.useCallback(() => {
      setSelectedIndex(activeIndex === length - 1 ? 0 : activeIndex + 1);
    }, [activeIndex, length]);
  return (
    <section
      aria-label={label}
      aria-roledescription={hasMultipleCards ? "carousel" : undefined}
      className={joinClassNames("w-full flex flex-col", className)}
    >
      <div ref={ref}>
        {children.map((item) => {
          var slotKey = String(item.key);
          return (
            <div
              key={slotKey}
              data-card-deck-slot={slotKey}
              hidden={slotKey !== activeSlotKey}
              className={joinClassNames(
                hasMultipleCards && "animate-fade-in motion-reduce:animate-none"
              )}
            >
              {item}
            </div>
          );
        })}
      </div>
      {hasMultipleCards && (
        <>
          <div aria-hidden="true" className="flex flex-col items-stretch">
            {Array.from(
              {
                length: Math.min(length - 1, 2),
              },
              (unused, index) => (
                <div
                  key={index}
                  data-testid="card-deck-edge"
                  className={joinClassNames(
                    "agy-card-deck-edge h-1.5 rounded-b-xl border border-t-0 border-border",
                    index === 0 ? "mx-3" : "mx-6 opacity-60"
                  )}
                />
              )
            )}
          </div>
          <div className="mt-1 flex items-center justify-end gap-1 text-sm text-muted-foreground">
            <Button variant="ghost" size="icon" aria-label="Previous card" onClick={handleClick}>
              <SymbolIcon name="chevron_left" size={16} />
            </Button>
            <span
              data-testid="card-deck-counter"
              aria-live="polite"
              aria-atomic="true"
              className="tabular-nums"
            >
              <ScreenReaderOnly>{"Card "}</ScreenReaderOnly>
              {activeIndex + 1}
              {" of "}
              {length}
            </span>
            <Button variant="ghost" size="icon" aria-label="Next card" onClick={handleClick2}>
              <SymbolIcon name="chevron_right" size={16} />
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
function formatHomeGreeting(userName, templateIndex = 0) {
  userName = userName.trim().split(/\s+/)[0] ?? "";
  templateIndex =
    HOME_GREETING_TEMPLATES[
      ((templateIndex % HOME_GREETING_TEMPLATES.length) + HOME_GREETING_TEMPLATES.length) %
        HOME_GREETING_TEMPLATES.length
    ];
  return userName ? templateIndex.named(userName) : templateIndex.unnamed;
}
function HomeGreeting() {
  var greetingMark = useFeatureManager().runtimeEnvironment.userCohort === "google",
    b = useBuildBindings()?.homeGreetingMark;
  greetingMark = greetingMark ? b : undefined;
  b = useIsUserStatusLoaded();
  var userName = useUserName(),
    storageService = useAgentManagerServices()?.core.storageService,
    [greetingIndex] = React.useState(() => {
      var storedIndex = Number(storageService?.get("agy.homeGreeting.next"));
      return Number.isInteger(storedIndex) ? storedIndex : 0;
    });
  React.useEffect(() => {
    storageService?.store("agy.homeGreeting.next", String((greetingIndex + 1) % uid));
  }, [storageService, greetingIndex]);
  if (!b) return null;
  b = formatHomeGreeting(userName, greetingIndex);
  return (
    <div data-testid="home-greeting" className="flex flex-col items-center select-none">
      <style>
        {
          "\n        /* A soft watermark: most of the mark reads before it fades out. Light\n           themes need a little more ink than dark ones to read as much. */\n        .home-greeting-mark {\n          opacity: 0.2;\n          -webkit-mask-image: linear-gradient(rgb(0, 0, 0) 35%, transparent 100%);\n          mask-image: linear-gradient(rgb(0, 0, 0) 35%, transparent 100%);\n        }\n        .dark .home-greeting-mark {\n          opacity: 0.15;\n        }\n        .home-greeting-title {\n          margin-top: 24px;\n        }\n        /* No room for the mark, nor for the space that set it apart. */\n        @media (max-height: 560px) {\n          .home-greeting-mark {\n            display: none !important;\n          }\n          .home-greeting-title {\n            margin-top: 0;\n          }\n        }\n        @media (max-height: 720px) and (min-height: 561px) {\n          .home-greeting-mark {\n            width: auto !important;\n            height: 64px !important;\n          }\n        }\n      "
        }
      </style>
      {greetingMark ? (
        React.createElement(greetingMark, {
          size: 112,
          className: "home-greeting-mark text-foreground transition-all",
        })
      ) : (
        <AntigravityIcon
          size={112}
          aria-hidden="true"
          className="home-greeting-mark text-foreground transition-all"
        />
      )}
      <h1 className="home-greeting-title text-3xl font-normal tracking-tight text-center text-foreground">
        {b}
      </h1>
    </div>
  );
}
function useTipCardDismissal(core) {
  var storageKey = `jetski-tip-card-dismissed-${core}`;
  ({ core: core } = useToolkitServicesContext());
  var storageService = core.storageService,
    [isDismissed, setIsDismissed] = React.useState(() => {
      if (storageService) return storageService.get(storageKey) === "true";
      try {
        return window.localStorage.getItem(storageKey) === "true";
      } catch {
        return false;
      }
    });
  core = React.useCallback(() => {
    setIsDismissed(true);
    if (storageService) storageService.store(storageKey, "true");
    else
      try {
        window.localStorage.setItem(storageKey, "true");
      } catch {}
  }, [storageKey, storageService]);
  var undismiss = React.useCallback(() => {
    setIsDismissed(false);
    if (storageService) storageService.remove(storageKey);
    else
      try {
        window.localStorage.removeItem(storageKey);
      } catch {}
  }, [storageKey, storageService]);
  return {
    isDismissed: isDismissed,
    dismiss: core,
    undismiss: undismiss,
  };
}
function TipCard({ title: title, children: children, onDismiss: onDismiss, testId: testId }) {
  return (
    <div
      data-testid={testId}
      className={joinClassNames("agy-tip-card flex flex-col rounded-xl overflow-hidden", "border")}
    >
      <div className="p-3 flex flex-col gap-1.5">
        <div className="flex justify-between items-center w-full">
          <h3 className="font-semibold">{title}</h3>
          <Button variant="ghost" size="icon" onClick={onDismiss} aria-label="Dismiss Tip">
            <SymbolIcon name="close" size={16} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
function DismissibleTipCard({ id: id, title: title, children: children }) {
  var { isDismissed: isDismissed, dismiss: dismiss } = useTipCardDismissal(id);
  return isDismissed ? null : (
    <TipCard title={title} onDismiss={dismiss} testId={`tip-card-${id}`}>
      {children}
    </TipCard>
  );
}
export function ExploreMarketplaceTipCard() {
  var pluginsEnabled = useFeatureManager().get("plugins") ?? false,
    { isDismissed: isDismissed, dismiss: dismiss } = useTipCardDismissal("explore-marketplace"),
    { combinedClassName: combinedClassName, inner: inner } = useButtonBaseProps({
      variant: "secondary",
      size: "sm",
      icon: <SymbolIcon name="stacks" size={14} />,
      children: "Browse the Marketplace",
    });
  return !pluginsEnabled || isDismissed ? null : (
    <DismissibleTipCard id="explore-marketplace" title="Explore the plugin marketplace">
      <div className="text-secondary-foreground">
        Find plugins - bundles of skills, agents, MCP servers, UI extensions and more, and install
        them in one click.
      </div>
      <div className="mt-1">
        <Link to="/customizations/browse" className={combinedClassName} onClick={dismiss}>
          {inner}
        </Link>
      </div>
    </DismissibleTipCard>
  );
}
export function ConversationTelemetryTipCardSlot() {
  var ConversationTelemetryTipCard = useBuildBindings()?.tipCards?.ConversationTelemetryTipCard;
  return ConversationTelemetryTipCard
    ? React.createElement(ConversationTelemetryTipCard, null)
    : null;
}
export function UsageTipCardSlot() {
  var UsageTipCard = useBuildBindings()?.tipCards?.UsageTipCard;
  return UsageTipCard ? React.createElement(UsageTipCard, null) : null;
}
function getNewModelTipDismissedKey(modelKey) {
  return `jetski-tip-card-dismissed-new-model-${modelKey}`;
}
export function NewModelsTipCard() {
  var selector = useSelector(selectVisibleModelConfigs),
    { storageService: storageService } = useToolkitServicesContext().core,
    keybindingLabel = useKeybindingLabel("toggleModelSelector"),
    [isDismissed, setIsDismissed] = React.useState(false),
    newModels = React.useMemo(
      () =>
        selector.filter((item) =>
          item.disabled ? false : item.tagTitle?.trim().toUpperCase() === "NEW"
        ),
      [selector]
    ),
    hasUndismissedNewModels = React.useMemo(
      () =>
        newModels.length === 0
          ? false
          : newModels.some(
              (item) =>
                storageService.get(getNewModelTipDismissedKey(item.label || String(item.value))) !==
                "true"
            ),
      [newModels, storageService]
    ),
    handleDismiss = React.useCallback(() => {
      setIsDismissed(true);
      for (let model of newModels)
        storageService.store(
          getNewModelTipDismissedKey(model.label || String(model.value)),
          "true"
        );
    }, [newModels, storageService]);
  return isDismissed || !hasUndismissedNewModels ? null : (
    <TipCard title="New models have been enabled for you!" onDismiss={handleDismiss}>
      <div className="text-secondary-foreground">
        {keybindingLabel
          ? `Select model with ${keybindingLabel}`
          : "Select a model in the model selector"}
      </div>
    </TipCard>
  );
}
export function TipCardsGroup({ children: children }) {
  return <div className="w-full flex flex-col gap-3 animate-fade-in">{children}</div>;
}
function useSelectInitialAgentScript({
  initialCustomSubagent: initialCustomSubagent,
  agentCustomizations: agentCustomizations,
  setSelectedAgentScriptItem: setSelectedAgentScriptItem,
}) {
  var ref = React.useRef(null);
  React.useEffect(() => {
    if (
      initialCustomSubagent &&
      ref.current !== initialCustomSubagent &&
      agentCustomizations.length > 0
    ) {
      let matchedCustomization = agentCustomizations.find(
        (item) =>
          !item.agent?.disabled &&
          item.agent?.name?.toLowerCase() === initialCustomSubagent.toLowerCase()
      );
      if (matchedCustomization?.agent) {
        ref.current = initialCustomSubagent;
        setSelectedAgentScriptItem(matchedCustomization.agent, matchedCustomization.path);
      }
    }
  }, [initialCustomSubagent, agentCustomizations, setSelectedAgentScriptItem]);
}
function shouldShowAgentSelector({
  agentScriptsEnabled: agentScriptsEnabled,
  isLoadingAgentScripts: isLoadingAgentScripts,
  agentScriptsError: agentScriptsError,
  hideAgentSelectorIfEmpty: hideAgentSelectorIfEmpty,
  agentCustomizationsCount: agentCustomizationsCount,
  selectedAgentScriptItem: selectedAgentScriptItem,
}) {
  return agentScriptsEnabled
    ? !(
        !isLoadingAgentScripts &&
        !agentScriptsError &&
        hideAgentSelectorIfEmpty === true &&
        agentCustomizationsCount === 0 &&
        !selectedAgentScriptItem
      )
    : false;
}
function useSyncSelectedAgentScript({
  isLoadingAgentScripts: isLoadingAgentScripts,
  agentScriptsError: agentScriptsError,
  selectedAgentScriptItem: selectedAgentScriptItem,
  enabledCustomizations: enabledCustomizations,
  setSelectedAgentScriptItem: setSelectedAgentScriptItem,
}) {
  React.useEffect(() => {
    if (!isLoadingAgentScripts && !agentScriptsError && selectedAgentScriptItem) {
      var matchedCustomization = enabledCustomizations.find(
        (item) => item.agent?.name === selectedAgentScriptItem.name
      );
      if (matchedCustomization?.agent) {
        if (
          !equals(
            cortexPb.AgentScriptItemSchema,
            matchedCustomization.agent,
            selectedAgentScriptItem
          )
        ) {
          setSelectedAgentScriptItem(matchedCustomization.agent, matchedCustomization.path);
        }
      } else {
        setSelectedAgentScriptItem(undefined);
      }
    }
  }, [
    isLoadingAgentScripts,
    agentScriptsError,
    selectedAgentScriptItem,
    enabledCustomizations,
    setSelectedAgentScriptItem,
  ]);
}
function isValidStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}
function serializeStringArray(items) {
  return JSON.stringify(items);
}
function parseDismissedProjectIds(json) {
  json = parseValidatedJson(json, isValidStringArray);
  return json.success ? json.data : EMPTY_DISMISSED_PROJECT_IDS;
}
function useCloudEnvSetupSuggestion() {
  var [dismissedProjectIds, setDismissedProjectIds] = usePersistentState(
      "dismissedCloudEnvSetupProjectIds",
      serializeStringArray,
      parseDismissedProjectIds,
      EMPTY_DISMISSED_PROJECT_IDS
    ),
    c = useSelectedProjectState(),
    cloudProjectId =
      c?.project.backendType !== 2 || c.project.settings?.shellSetupScript?.trim()
        ? undefined
        : c.project.id;
  c = useSelector((state) => {
    if (!cloudProjectId) return false;
    state = state.trajectorySummaries;
    return !state?.hasLoadedInitialSummaries || state.snapshotInFlight
      ? true
      : !!state.indexes.byProject[cloudProjectId];
  });
  var dismiss = React.useCallback(() => {
    if (cloudProjectId) {
      setDismissedProjectIds((prev) =>
        prev.includes(cloudProjectId) ? prev : [...prev, cloudProjectId]
      );
    }
  }, [cloudProjectId, setDismissedProjectIds]);
  return {
    show: !!cloudProjectId && !c && !dismissedProjectIds.includes(cloudProjectId),
    dismiss: dismiss,
  };
}
function formatSuggestionWithPluginScope(displayName, plugin) {
  var promptText = displayName.prompt || displayName.label;
  return displayName.pluginId && plugin && !plugin.disabled && plugin.path
    ? (displayName =
        plugin.displayName.trim() || displayName.pluginName?.trim() || plugin.name.trim())
      ? `${formatScopeItemMarkdown(
          create(codeiumCommonPb.ContextScopeItemSchema, {
            scopeItem: {
              case: "plugin",
              value: {
                name: plugin.name,
                displayName: displayName,
                path: plugin.path,
              },
            },
          })
        )} ${promptText}`
      : promptText
    : promptText;
}
async function resolveSuggestedActionPrompt({
  suggestion: suggestion,
  pluginsEnabled: pluginsEnabled,
  customizationsStore: customizationsStore,
  getPlugin: getPlugin,
  isMounted = () => true,
}) {
  let pluginId = suggestion.pluginId,
    existingPlugin =
      pluginsEnabled && pluginId
        ? customizationsStore?.provider
            .getState()
            .installedPlugins.find(
              (installedPlugin) => installedPlugin.installedFrom?.id === pluginId
            )
        : undefined;
  if (!pluginsEnabled || !pluginId || !customizationsStore || existingPlugin)
    return isMounted() ? formatSuggestionWithPluginScope(suggestion, existingPlugin) : undefined;
  let timeoutId,
    resolvedPlugin = await Promise.race([
      (async () => {
        let pluginId2 = await customizationsStore.installPluginInBackground(pluginId);
        if (pluginId2 && isMounted()) {
          var enabledPlugins = customizationsStore.provider
              .getState()
              .installedPlugins.filter((installedPlugin) => !installedPlugin.disabled),
            pluginById =
              findPluginById(pluginId2, enabledPlugins) ??
              enabledPlugins.find(
                (item) => item.path === pluginId2 || item.installedFrom?.id === pluginId
              );
          if (pluginById || !getPlugin) return pluginById;
          var plugin = (
            await getPlugin({
              pluginId: pluginId2,
            }).catch(() => {})
          )?.plugin;
          return plugin && !plugin.disabled ? plugin : undefined;
        }
      })(),
      new Promise((resolve) => {
        timeoutId = setTimeout(() => resolve(undefined), 4e3);
      }),
    ]);
  if (timeoutId !== undefined) {
    clearTimeout(timeoutId);
  }
  return isMounted() ? formatSuggestionWithPluginScope(suggestion, resolvedPlugin) : undefined;
}
function useOnboardingSuggestions(dismissedIds) {
  var prefValue = usePrefValue("onboardingPersonaId") || "",
    prefValue2 = usePrefValue("onboardingDismissedSuggestionIds"),
    d = useFeatureManager().get("plugins") === true,
    { getOnboardingPersonas: getOnboardingPersonas } = useAgentServiceContext(),
    recordError = useRecordError(),
    sessionKey = useOnboardingSessionKey(),
    provider = useOptionalCustomizationsStore()?.provider ?? noopStateProvider,
    observableSelector = useObservableSelector(provider, isLoadingPluginsSelector),
    isEnabled = !!prefValue && d && !!getOnboardingPersonas;
  d = React.useMemo(
    () =>
      isEnabled && getOnboardingPersonas
        ? {
            sessionKey: sessionKey,
            client: getOnboardingPersonas,
            recordError: recordError,
          }
        : skipToken,
    [getOnboardingPersonas, recordError, sessionKey, isEnabled]
  );
  var { data: data, isError: isError, refetch: refetch } = useGetOnboardingPersonasQuery(d),
    ref = React.useRef(isError);
  ref.current = isError;
  React.useEffect(() => {
    if (isEnabled && ref.current) {
      refetch();
    }
  }, [refetch, isEnabled]);
  return React.useMemo(() => {
    if (!isEnabled || observableSelector || !data) return EMPTY_SUGGESTED_ACTIONS;
    var u =
      prefValue === "custom"
        ? data.customPersona
        : data.personas.find((persona) => persona.id === prefValue);
    if (!u || u.suggestions.length === 0) return EMPTY_SUGGESTED_ACTIONS;
    var set = new Set(dismissedIds);
    for (var w of prefValue2 ?? []) set.add(w);
    w = [];
    for (let suggestion of u.suggestions) {
      u = {
        ...suggestion,
        label: suggestion.label.trim(),
      };
      if (u.label && !set.has(`${u.pluginId}:${u.label}`) && (w.push(u), w.length === 3)) break;
    }
    return w.length > 0 ? w : EMPTY_SUGGESTED_ACTIONS;
  }, [prefValue2, observableSelector, dismissedIds, data, prefValue, isEnabled]);
}
function SuggestedActionsSection() {
  var [loadingSuggestionId, setLoadingSuggestionId] = React.useState(),
    [dismissedIds, setDismissedIds] = React.useState(() => new Set()),
    onboardingSuggestions = useOnboardingSuggestions(dismissedIds),
    cloudEnvSetupSuggestion = useCloudEnvSetupSuggestion(),
    featureManager = useFeatureManager(),
    { getPlugin: getPlugin } = useAgentServiceContext(),
    customizationsStore = useOptionalCustomizationsStore(),
    context = React.useContext(SettingsContext),
    persona = usePrefValue("onboardingPersonaId") || "",
    { logEvent: logEvent } = useLogEvent(),
    insertPromptIntoEditor = useInsertPromptIntoEditor({
      draftKey: "__home__",
      selectFirstPlaceholder: true,
    }),
    ref = React.useRef(false),
    ref2 = React.useRef(new Set()),
    ref3 = React.useRef(true);
  React.useEffect(
    () => () => {
      ref3.current = false;
    },
    []
  );
  var handleSelectSuggestion = React.useCallback(
      async (suggestion, position) => {
        if (!ref.current) {
          logEvent(analyticsEvents.PERSONA_SUGGESTION_SELECTED, {
            extra: {
              persona: persona,
              suggestion: suggestion.label,
              plugin_id: suggestion.pluginId,
              position: String(position),
            },
          });
          ref.current = true;
          setLoadingSuggestionId(`${suggestion.pluginId}:${suggestion.label}`);
          try {
            let suggestedActionPrompt = await resolveSuggestedActionPrompt({
              suggestion: suggestion,
              pluginsEnabled: featureManager.get("plugins") === true,
              customizationsStore: customizationsStore,
              getPlugin: getPlugin,
              isMounted: () => ref3.current,
            });
            if (suggestedActionPrompt !== undefined && ref3.current) {
              insertPromptIntoEditor(suggestedActionPrompt);
            }
          } finally {
            undefined;
            if (ref3.current) {
              ref.current = false;
              setLoadingSuggestionId(undefined);
            }
          }
        }
      },
      [customizationsStore, featureManager, getPlugin, logEvent, persona, insertPromptIntoEditor]
    ),
    handleDismissSuggestion = React.useCallback(
      (suggestionId) => {
        if (!ref.current) {
          ref2.current.add(suggestionId);
          setDismissedIds((prev) => new Set(prev).add(suggestionId));
          var state = context?.getState();
          if (state) {
            var prefValue = state.getPrefValue("onboardingDismissedSuggestionIds") ?? [];
            state.setPrefValue(
              "onboardingDismissedSuggestionIds",
              Array.from(new Set([...prefValue, ...ref2.current]))
            );
          }
        }
      },
      [context]
    );
  if (!cloudEnvSetupSuggestion.show && onboardingSuggestions.length === 0) return null;
  var disabled = loadingSuggestionId !== undefined;
  return (
    <div data-testid="suggested-actions-section" className="flex flex-col gap-0.5 w-full">
      {cloudEnvSetupSuggestion.show && (
        <div
          className={`group relative flex items-center w-full rounded-lg transition-colors ${disabled ? "" : "hover:bg-secondary"}`}
        >
          <button
            type="button"
            disabled={disabled}
            data-testid="suggested-action-row-cloud-env-setup"
            onClick={() => insertPromptIntoEditor("Set up my environment")}
            className="flex-1 min-w-0 py-1.5 pl-3 pr-9 rounded-lg flex items-center gap-2.5 text-left outline-none focus-visible:ring-1 focus-visible:ring-primary enabled:cursor-pointer disabled:cursor-default disabled:opacity-60"
          >
            <AntigravityIcon
              size={16}
              data-testid="suggested-action-antigravity-icon"
              className="shrink-0 text-muted-foreground"
            />
            <span
              className={`text-secondary-foreground truncate transition-colors ${disabled ? "" : "group-hover:text-foreground group-focus-within:text-foreground"}`}
            >
              Set up my environment
            </span>
          </button>
          <button
            type="button"
            disabled={disabled}
            aria-label="Dismiss suggestion"
            data-testid="suggested-action-dismiss-cloud-env-setup"
            onClick={cloudEnvSetupSuggestion.dismiss}
            className={`absolute right-2 w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground outline-none focus-visible:ring-1 focus-visible:ring-primary opacity-0 transition-opacity duration-300 ease-expo-out motion-reduce:transition-none ${disabled ? "pointer-events-none" : "group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 cursor-pointer"}`}
          >
            <SymbolIcon name="close" size={14} />
          </button>
        </div>
      )}
      {onboardingSuggestions.map((item, index) => {
        var suggestionId = `${item.pluginId}:${item.label}`,
          isLoading = loadingSuggestionId === suggestionId;
        return (
          <div
            key={suggestionId}
            className={`group relative flex items-center w-full rounded-lg transition-colors ${disabled ? "" : "hover:bg-secondary"}`}
          >
            <button
              type="button"
              disabled={disabled}
              aria-busy={isLoading || undefined}
              data-testid={`suggested-action-row-${item.pluginId}`}
              onClick={() => void handleSelectSuggestion(item, index)}
              className="flex-1 min-w-0 py-1.5 pl-3 pr-9 rounded-lg flex items-center gap-2.5 text-left outline-none focus-visible:ring-1 focus-visible:ring-primary enabled:cursor-pointer disabled:cursor-default disabled:opacity-60"
            >
              {item.pluginId ? (
                <CustomizationLogo
                  src={item.pluginLogo}
                  name={item.pluginName}
                  bare
                  className="w-4 h-4 rounded"
                  iconClassName="w-4 h-4"
                />
              ) : (
                <AntigravityIcon
                  size={16}
                  data-testid="suggested-action-antigravity-icon"
                  className="shrink-0 text-muted-foreground"
                />
              )}
              <span
                className={`text-secondary-foreground truncate transition-colors ${disabled ? "" : "group-hover:text-foreground group-focus-within:text-foreground"}`}
              >
                {item.label}
              </span>
            </button>
            {isLoading ? (
              <LoadingSpinner
                size={14}
                data-testid="suggested-action-spinner"
                className="absolute right-3 shrink-0 pointer-events-none text-muted-foreground"
              />
            ) : (
              <button
                type="button"
                disabled={disabled}
                aria-label="Dismiss suggestion"
                data-testid={`suggested-action-dismiss-${item.pluginId}`}
                onClick={() => handleDismissSuggestion(suggestionId)}
                className={`absolute right-2 w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground outline-none focus-visible:ring-1 focus-visible:ring-primary opacity-0 transition-opacity duration-300 ease-expo-out motion-reduce:transition-none ${disabled ? "pointer-events-none" : "group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 cursor-pointer"}`}
              >
                <SymbolIcon name="close" size={14} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
function sortPluginSidebarEntries(entries, orderedKeys) {
  var map = new Map(orderedKeys.map((item, index) => [item, index]));
  return entries
    .map((entry, index) => ({
      entry: entry,
      index: index,
    }))
    .sort((left, right) => {
      left = map.get(left.entry.key) ?? orderedKeys.length + left.index;
      right = map.get(right.entry.key) ?? orderedKeys.length + right.index;
      return left - right;
    })
    .map(({ entry: entry }) => entry);
}
function mergeVisiblePluginOrder(allKeys, visibleOrder, savedOrder) {
  var set = new Set(savedOrder);
  allKeys = [...savedOrder, ...allKeys.filter((item) => !set.has(item))];
  var set2 = new Set(visibleOrder),
    visibleIndex = 0;
  return allKeys.map((item) => (set2.has(item) ? visibleOrder[visibleIndex++] : item));
}
function movePluginKeyByOffset(visibleKeys, key, offset) {
  var currentIndex = visibleKeys.indexOf(key),
    targetIndex = currentIndex + offset;
  if (!(
    currentIndex === -1 ||
    targetIndex < 0 ||
    targetIndex >= visibleKeys.length ||
    offset === 0
  )) {
    visibleKeys = [...visibleKeys];
    visibleKeys.splice(currentIndex, 1);
    visibleKeys.splice(targetIndex, 0, key);
    return visibleKeys;
  }
}
function mapSidecarToSidebarEntry(sidecarView) {
  return {
    key: `${sidecarView.sidecarId}:${sidecarView.path}`,
    viewId: `sidecar/${sidecarView.sidecarId}:${sidecarView.path}`,
    title: sidecarView.title,
    tooltip: sidecarView.title,
    icon: (
      <span className="flex" data-testid="plugin-sidebar-item-icon">
        <PluginLogoIcon sidecarId={sidecarView.sidecarId} />
      </span>
    ),
    telemetryLabel: "plugins_section_item",
    testId: "plugin-sidebar-item",
    sidecarId: sidecarView.sidecarId,
  };
}
function mapMcpAppToSidebarEntry(mcpApp) {
  var key = getMcpAppViewId(mcpApp),
    title = getMcpToolTitle(mcpApp);
  return {
    key: key,
    viewId: key,
    title: title,
    tooltip: `${title} (${mcpApp.serverName})`,
    icon: (
      <span className="flex" data-testid="plugin-sidebar-item-icon">
        <PluginLogoIcon mcpServerName={mcpApp.serverName} />
      </span>
    ),
    telemetryLabel: "plugins_section_mcp_app",
    testId: "plugin-sidebar-mcp-app-item",
    mcpServerName: mcpApp.serverName,
  };
}
function usePluginSidebarEntries() {
  var isSidebarSectionEnabled = useFeatureManager().get("pluginSidebarSection") ?? false,
    sidecarViewsByEntrypoint = useSidecarViewsByEntrypoint(
      cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_SIDEBAR
    ),
    globalMcpApps = useGlobalMcpApps(),
    [pluginViewsOrder] = usePluginViewsOrder();
  return React.useMemo(
    () =>
      isSidebarSectionEnabled
        ? sortPluginSidebarEntries(
            [
              ...sidecarViewsByEntrypoint.map(mapSidecarToSidebarEntry),
              ...globalMcpApps.map(mapMcpAppToSidebarEntry),
            ],
            pluginViewsOrder
          )
        : [],
    [isSidebarSectionEnabled, sidecarViewsByEntrypoint, globalMcpApps, pluginViewsOrder]
  );
}
function computeSortableSlotOffsets(itemTops, slotHeight) {
  var firstTop = itemTops[0],
    offsets = [];
  itemTops.forEach((item, index) => {
    if (item !== undefined && firstTop !== undefined) {
      offsets.push(item - firstTop);
    } else {
      offsets.push(index === 0 ? 0 : offsets[index - 1] + slotHeight);
    }
  });
  return offsets;
}
function getDragOverlayBounds(
  scrollContainerRect,
  firstItemRect,
  listRect,
  isSidebarRedesignEnabled
) {
  return scrollContainerRect && (listRect || isSidebarRedesignEnabled)
    ? {
        topBound: Math.max(
          scrollContainerRect.top,
          firstItemRect?.top ?? listRect?.top ?? scrollContainerRect.top
        ),
        bottomBound: scrollContainerRect.bottom,
      }
    : {
        topBound: 0,
        bottomBound: 0,
      };
}
export function usePointerSortableList(
  current,
  onPointerDown,
  isSidebarRedesignEnabled2 = false,
  getItemProps
) {
  var isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
    [dragState, setDragState] = React.useState(null),
    latestRef4 = useLatestRef4(dragState),
    ref = React.useRef(new Map()),
    ref2 = React.useRef(current);
  ref2.current = current;
  var ref3 = React.useRef(0),
    ref4 = React.useRef(null),
    ref5 = React.useRef(null),
    ref6 = React.useRef(null),
    ref7 = React.useRef(null);
  React.useEffect(
    () => () => {
      if (ref4.current !== null) {
        cancelAnimationFrame(ref4.current);
      }
      if (ref6.current) {
        window.removeEventListener("pointermove", ref6.current);
      }
      if (ref7.current) {
        window.removeEventListener("pointerup", ref7.current);
      }
    },
    []
  );
  var ref8 = React.useRef(onPointerDown);
  ref8.current = onPointerDown;
  var ref9 = React.useRef(getItemProps);
  ref9.current = getItemProps;
  var startAutoScroll = React.useCallback((scrollContainer) => {
      if (ref4.current === null) {
        var scrollStep = () => {
          if (ref3.current === 0) {
            ref4.current = null;
          } else {
            scrollContainer.scrollTop += ref3.current;
            setDragState((prev) =>
              prev
                ? {
                    ...prev,
                  }
                : null
            );
            ref4.current = requestAnimationFrame(scrollStep);
          }
        };
        ref4.current = requestAnimationFrame(scrollStep);
      }
    }, []),
    computeDropIndex = React.useCallback((J) => {
      var slotOffsets = J.slotOffsets;
      J = J.currentY - J.listTop - J.clickOffset + (J.currentScrollTop - J.initialScrollTop);
      var closestIndex = 0;
      for (let N = 1; N < slotOffsets.length; N++) {
        if (Math.abs(slotOffsets[N] - J) < Math.abs(slotOffsets[closestIndex] - J))
          closestIndex = N;
      }
      return Math.min(ref2.current.length - 1, closestIndex);
    }, []),
    [wasDragged, setWasDragged] = React.useState(false),
    wasDraggedTimeoutRef = React.useRef(null),
    getSlotHeight = React.useCallback(() => {
      var firstElement = ref.current.get(ref2.current[0]);
      return firstElement ? firstElement.getBoundingClientRect().height : 40;
    }, []);
  onPointerDown = React.useCallback(
    (draggedProjectId, event) => {
      if (event.button === 0 && !latestRef4.current) {
        var draggedIndex = ref2.current.indexOf(draggedProjectId);
        if (draggedIndex !== -1) {
          var clientY = event.clientY,
            hasStartedDrag = false,
            currentTarget = event.currentTarget,
            boundingClientRect = currentTarget.getBoundingClientRect(),
            clickOffset = event.clientY - boundingClientRect.top,
            draggedElement = ref.current.get(draggedProjectId),
            cardWidth = (event = draggedElement?.getBoundingClientRect())
              ? event.width
              : boundingClientRect.width,
            cardLeft = event ? event.left : boundingClientRect.left;
          if (wasDraggedTimeoutRef.current) {
            clearTimeout(wasDraggedTimeoutRef.current);
            wasDraggedTimeoutRef.current = null;
          }
          var scrollContainer = null,
            current = (moveEvent) => {
              if (hasStartedDrag) {
                let container = isSidebarRedesignEnabled
                  ? scrollContainer
                  : moveEvent.target?.closest(".overflow-y-auto");
                if (container) {
                  var slotHeight = ref5.current ?? container.getBoundingClientRect();
                  ref5.current = slotHeight;
                  var slotOffsets = moveEvent.clientY,
                    aa = slotOffsets > slotHeight.bottom - 30;
                  ref3.current = slotOffsets < slotHeight.top + 30 ? -5 : aa ? 5 : 0;
                  if (ref3.current !== 0 && ref4.current === null) {
                    startAutoScroll(container);
                  }
                }
                setDragState((state) => {
                  if (!state) return null;
                  var qa = ref.current.get(ref2.current[0]),
                    dropIndex = qa?.getBoundingClientRect();
                  qa = qa?.parentElement?.getBoundingClientRect();
                  var boundingClientRect = container?.getBoundingClientRect(),
                    { topBound: topBound, bottomBound: bottomBound } = getDragOverlayBounds(
                      boundingClientRect,
                      dropIndex,
                      qa,
                      isSidebarRedesignEnabled
                    );
                  state = {
                    ...state,
                    currentY: moveEvent.clientY,
                    currentScrollTop: container?.scrollTop ?? state.currentScrollTop,
                    topBound: topBound,
                    bottomBound: bottomBound,
                  };
                  dropIndex = computeDropIndex(state);
                  return {
                    ...state,
                    dropIndex: dropIndex,
                  };
                });
              } else if (Math.abs(moveEvent.clientY - clientY) >= 5) {
                hasStartedDrag = true;
                setWasDragged(true);
                slotHeight = getSlotHeight();
                var Z = ref.current.get(ref2.current[0]);
                slotOffsets = Z?.getBoundingClientRect();
                aa = Z?.parentElement?.getBoundingClientRect();
                var initialScrollTop = (
                  isSidebarRedesignEnabled
                    ? (Z ?? draggedElement ?? currentTarget)
                    : moveEvent.target
                )?.closest(".overflow-y-auto");
                scrollContainer = initialScrollTop;
                Z = initialScrollTop?.getBoundingClientRect();
                initialScrollTop = initialScrollTop?.scrollTop ?? 0;
                let top = slotOffsets?.top ?? aa?.top ?? 0,
                  { topBound: topBound, bottomBound: bottomBound } = getDragOverlayBounds(
                    Z,
                    slotOffsets,
                    aa,
                    isSidebarRedesignEnabled
                  );
                slotOffsets = computeSortableSlotOffsets(
                  ref2.current.map((item) => ref.current.get(item)?.getBoundingClientRect().top),
                  slotHeight
                );
                setDragState({
                  draggedIndex: draggedIndex,
                  draggedProjectId: draggedProjectId,
                  startY: clientY,
                  currentY: moveEvent.clientY,
                  slotHeight: slotHeight,
                  clickOffset: clickOffset,
                  listTop: top,
                  initialScrollTop: initialScrollTop,
                  currentScrollTop: initialScrollTop,
                  dropIndex: draggedIndex,
                  cardWidth: cardWidth,
                  cardLeft: cardLeft,
                  topBound: topBound,
                  bottomBound: bottomBound,
                  slotOffsets: slotOffsets,
                });
                ref9.current?.(true);
                if (isSidebarRedesignEnabled2) {
                  requestAnimationFrame(() => {
                    setDragState((state) => {
                      if (!state) return state;
                      var slotOffsets = computeSortableSlotOffsets(
                        ref2.current.map(
                          (item) => ref.current.get(item)?.getBoundingClientRect().top
                        ),
                        state.slotHeight
                      );
                      state = {
                        ...state,
                        slotOffsets: slotOffsets,
                        clickOffset:
                          state.clickOffset -
                          ((slotOffsets[state.draggedIndex] ?? 0) -
                            (state.slotOffsets[state.draggedIndex] ?? 0)),
                      };
                      return {
                        ...state,
                        dropIndex: computeDropIndex(state),
                      };
                    });
                  });
                }
              }
            },
            current2 = () => {
              window.removeEventListener("pointermove", current);
              window.removeEventListener("pointerup", current2);
              if (ref4.current !== null) {
                cancelAnimationFrame(ref4.current);
                ref4.current = null;
              }
              ref3.current = 0;
              if (hasStartedDrag && latestRef4.current) {
                var V = latestRef4.current;
                let dropIndex = computeDropIndex(V);
                var U = V.draggedIndex;
                if (dropIndex !== U) {
                  V = [...ref2.current];
                  [U] = V.splice(U, 1);
                  V.splice(dropIndex, 0, U);
                  ref8.current(V);
                }
              }
              ref5.current = null;
              ref6.current = null;
              ref7.current = null;
              setDragState(null);
              if (hasStartedDrag) {
                ref9.current?.(false);
              }
              wasDraggedTimeoutRef.current = setTimeout(() => {
                setWasDragged(false);
                wasDraggedTimeoutRef.current = null;
              }, 100);
            };
          ref6.current = current;
          ref7.current = current2;
          window.addEventListener("pointermove", current);
          window.addEventListener("pointerup", current2);
        }
      }
    },
    [
      computeDropIndex,
      getSlotHeight,
      startAutoScroll,
      latestRef4,
      isSidebarRedesignEnabled,
      isSidebarRedesignEnabled2,
    ]
  );
  React.useEffect(
    () => () => {
      if (wasDraggedTimeoutRef.current) {
        clearTimeout(wasDraggedTimeoutRef.current);
      }
    },
    []
  );
  var getItemStyle = React.useCallback(
    (index) => {
      if (!dragState) return {};
      var draggedIndex = dragState.draggedIndex,
        slotOffsets = dragState.slotOffsets,
        dropIndex = dragState.dropIndex;
      if (index === draggedIndex)
        return {
          transform: `translate3d(0, ${(slotOffsets[dropIndex] ?? 0) - (slotOffsets[draggedIndex] ?? 0)}px, 0)`,
          transition: "transform 150ms ease",
          pointerEvents: "none",
        };
      var offsetY = 0;
      if (draggedIndex < dropIndex) {
        if (index > draggedIndex && index <= dropIndex) {
          offsetY = (slotOffsets[index - 1] ?? 0) - (slotOffsets[index] ?? 0);
        }
      } else {
        if (draggedIndex > dropIndex && index >= dropIndex && index < draggedIndex) {
          offsetY = (slotOffsets[index + 1] ?? 0) - (slotOffsets[index] ?? 0);
        }
      }
      return {
        transform: offsetY ? `translateY(${offsetY}px)` : undefined,
        transition: "transform 150ms ease",
      };
    },
    [dragState]
  );
  getItemProps = React.useCallback(
    (index) => {
      var item = current[index];
      return {
        ref: (element) => {
          if (element) {
            ref.current.set(item, element);
          } else {
            ref.current.delete(item);
          }
        },
        style: getItemStyle(index),
      };
    },
    [getItemStyle, current]
  );
  var isDragging = dragState !== null,
    draggedProjectId = dragState?.draggedProjectId ?? null,
    getOverlayStyle = React.useCallback(() => {
      if (!dragState)
        return {
          display: "none",
        };
      var slotHeight = dragState.slotHeight,
        topBound = dragState.topBound,
        bottomBound = dragState.bottomBound,
        top = dragState.currentY - dragState.clickOffset;
      if (topBound !== 0 || bottomBound !== 0)
        top = Math.max(topBound, Math.min(bottomBound - slotHeight, top));
      return {
        position: "fixed",
        top: top,
        left: `${dragState.cardLeft}px`,
        width: `${dragState.cardWidth}px`,
        maxWidth: `${dragState.cardWidth}px`,
        zIndex: 1e3,
        pointerEvents: "none",
      };
    }, [dragState]);
  return {
    getItemProps: getItemProps,
    getItemStyle: getItemStyle,
    getOverlayStyle: getOverlayStyle,
    isDragging: isDragging,
    wasDragged: wasDragged,
    draggedProjectId: draggedProjectId,
    currentY: dragState?.currentY ?? 0,
    clickOffset: dragState?.clickOffset ?? 0,
    onPointerDown: onPointerDown,
  };
}
export function useVisiblePluginSidebarEntries() {
  var isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
    pluginSidebarEntries = usePluginSidebarEntries(),
    [hiddenEntryKeys] = useHiddenPluginViews();
  return React.useMemo(
    () =>
      isSidebarRedesignEnabled
        ? pluginSidebarEntries.filter((item) => !hiddenEntryKeys.includes(item.key))
        : [],
    [isSidebarRedesignEnabled, pluginSidebarEntries, hiddenEntryKeys]
  );
}
export function PluginsNavOptionsMenu() {
  var pluginSidebarEntries = usePluginSidebarEntries(),
    [hiddenEntryKeys, setHiddenEntryKeys] = useHiddenPluginViews(),
    [open, handleOpenChange] = React.useState(false),
    isTouchInput = useIsTouchInput();
  return pluginSidebarEntries.length === 0 ? null : (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Plugins Options"
          data-testid="plugins-nav-more-button"
          className={joinClassNames(
            "absolute right-1 top-1/2 -translate-y-1/2 hover:bg-sidebar-secondary",
            open
              ? "bg-sidebar-secondary text-foreground opacity-100"
              : isTouchInput
                ? "opacity-100"
                : "opacity-0 focus-visible:opacity-100 group-hover/plugin-row:opacity-100 group-focus-within/plugin-row:opacity-100"
          )}
          onPointerDown={(event) => {
            event.stopPropagation();
          }}
          onClick={(event) => {
            event.stopPropagation();
            event.preventDefault();
          }}
        >
          <SymbolIcon name="more_vert" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="start" offset={4} className="min-w-[200px]">
        <DropdownMenuGroup>
          <OverlayMenuGroupLabel>Show in Sidebar</OverlayMenuGroupLabel>
          {pluginSidebarEntries.map((item) => (
            <OverlayMenuCheckboxItem
              key={item.key}
              checked={!hiddenEntryKeys.includes(item.key)}
              onCheckedChange={(checked) => {
                setHiddenEntryKeys((prev) =>
                  checked
                    ? prev.filter((item2) => item2 !== item.key)
                    : prev.includes(item.key)
                      ? prev
                      : [...prev, item.key]
                );
              }}
              data-testid="plugins-nav-show-item"
              data-entry-key={item.key}
            >
              {item.title}
            </OverlayMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export function PluginsSidebarSection({ surface = "sidebar" } = {}) {
  var entries = usePluginSidebarEntries(),
    [collapsedSectionHeaders, setCollapsedSectionHeaders] = useCollapsedSectionHeaders(),
    [hiddenEntryKeys, setHiddenEntryKeys] = useHiddenPluginViews(),
    isTouchInput = useIsTouchInput(),
    isCollapsed = collapsedSectionHeaders.includes("plugins-section-header"),
    visibleEntries = React.useMemo(
      () => entries.filter((item) => !hiddenEntryKeys.includes(item.key)),
      [entries, hiddenEntryKeys]
    ),
    { sortable: sortable, sectionRef: sectionRef } = useSortablePluginSidebarEntries(
      entries,
      visibleEntries,
      !isCollapsed && visibleEntries.length > 1
    );
  return entries.length === 0 ? null : (
    <div ref={sectionRef} className="flex flex-col gap-0.5 px-2" data-testid="plugins-section">
      <CollapsibleSectionHeader
        title="Plugins"
        surface={surface}
        isCollapsible
        isCollapsed={isCollapsed}
        onToggle={() => {
          setCollapsedSectionHeaders(
            isCollapsed
              ? collapsedSectionHeaders.filter((item) => item !== "plugins-section-header")
              : [...collapsedSectionHeaders, "plugins-section-header"]
          );
        }}
        actions={
          <PluginsVisibilityMenu
            entries={entries}
            hiddenEntryKeys={hiddenEntryKeys}
            setHiddenEntryKeys={setHiddenEntryKeys}
          />
        }
        data-testid="plugins-section-header"
      />
      {!isCollapsed &&
        visibleEntries.map((entry, index) => (
          <div
            key={entry.key}
            {...sortable.getItemProps(index)}
            data-testid="plugin-sidebar-sortable-item"
            onPointerDown={
              isTouchInput
                ? undefined
                : (event) => {
                    sortable.onPointerDown(entry.key, event);
                  }
            }
          >
            {sortable.draggedProjectId === entry.key ? (
              <div
                className="h-8 w-full border border-dashed border-border rounded-lg"
                data-testid="plugin-sidebar-drag-placeholder"
              />
            ) : (
              <PluginSidebarButton entry={entry} suppressActivation={sortable.wasDragged} />
            )}
          </div>
        ))}
      {sortable.isDragging && (
        <PluginSidebarDragOverlay
          entry={visibleEntries.find((item) => item.key === sortable.draggedProjectId)}
          style={sortable.getOverlayStyle()}
        />
      )}
    </div>
  );
}
function useSortablePluginSidebarEntries(allEntries, visibleEntries, isReorderEnabled) {
  var [, setPluginViewsOrder] = usePluginViewsOrder(),
    visibleKeys = React.useMemo(() => visibleEntries.map((item) => item.key), [visibleEntries]),
    handleReorder = React.useCallback(
      (reorderedKeys) => {
        var allKeys = allEntries.map((item) => item.key);
        setPluginViewsOrder((prevOrder) =>
          mergeVisiblePluginOrder(allKeys, reorderedKeys, prevOrder)
        );
      },
      [allEntries, setPluginViewsOrder]
    ),
    sortable = usePointerSortableList(visibleKeys, handleReorder),
    moveEntry = (entryKey, offset) => {
      var entry = visibleEntries.find((item) => item.key === entryKey),
        reorderedKeys = movePluginKeyByOffset(visibleKeys, entryKey, offset);
      if (entry && reorderedKeys) {
        handleReorder(reorderedKeys);
        announceToScreenReader(`Moved ${entry.title} ${offset < 0 ? "up" : "down"}`, "polite");
      }
    },
    latestRef4 = useLatestRef4(moveEntry),
    sectionRef = React.useRef(null);
  React.useEffect(() => {
    if (isReorderEnabled) {
      var handleKeyDown = (event) => {
        if (!(
          !event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          (event.key !== "ArrowUp" && event.key !== "ArrowDown")
        )) {
          var q = event.target instanceof Element ? event.target : null;
          if (
            q &&
            sectionRef.current?.contains(q) &&
            (q = q.closest("[data-entry-key]")?.getAttribute("data-entry-key"))
          ) {
            event.preventDefault();
            event.stopPropagation();
            if (!event.repeat) {
              latestRef4.current(q, event.key === "ArrowUp" ? -1 : 1);
            }
          }
        }
      };
      window.addEventListener("keydown", handleKeyDown, true);
      return () => {
        window.removeEventListener("keydown", handleKeyDown, true);
      };
    }
  }, [isReorderEnabled, latestRef4]);
  return {
    visibleKeys: visibleKeys,
    sortable: sortable,
    moveEntry: moveEntry,
    sectionRef: sectionRef,
  };
}
export function PluginNavItems({ surface = "sidebar" } = {}) {
  var pluginSidebarEntries = usePluginSidebarEntries(),
    visiblePluginSidebarEntries = useVisiblePluginSidebarEntries(),
    isTouchInput = useIsTouchInput(),
    {
      visibleKeys: visibleKeys,
      sortable: sortable,
      moveEntry: moveEntry,
      sectionRef: sectionRef,
    } = useSortablePluginSidebarEntries(
      pluginSidebarEntries,
      visiblePluginSidebarEntries,
      visiblePluginSidebarEntries.length > 1
    ),
    [, setHiddenEntryKeys] = useHiddenPluginViews(),
    pluginsEnabled = useFeatureManager().get("plugins") ?? false,
    hasMenuActions = pluginsEnabled || visibleKeys.length > 1,
    getMenuItems = (entry, index) => [
      ...(pluginsEnabled
        ? [
            {
              id: "hide",
              label: "Hide",
              testId: "plugin-sidebar-hide-menu-item",
              onClick: () => {
                setHiddenEntryKeys((prev) =>
                  prev.includes(entry.key) ? prev : [...prev, entry.key]
                );
              },
            },
            {
              id: "separator-move",
              type: "separator",
            },
          ]
        : []),
      {
        id: "move-up",
        label: "Move Up",
        testId: "plugin-sidebar-move-up-menu-item",
        disabled: index <= 0,
        onClick: () => {
          moveEntry(entry.key, -1);
        },
      },
      {
        id: "move-down",
        label: "Move Down",
        testId: "plugin-sidebar-move-down-menu-item",
        disabled: index >= visibleKeys.length - 1,
        onClick: () => {
          moveEntry(entry.key, 1);
        },
      },
    ];
  return visiblePluginSidebarEntries.length === 0 ? null : (
    <div ref={sectionRef} className="contents" data-testid="plugin-nav-items">
      {visiblePluginSidebarEntries.map((entry, index) => {
        var items = surface === "sidebar" && hasMenuActions ? getMenuItems(entry, index) : [];
        return (
          <div
            key={entry.key}
            {...sortable.getItemProps(index)}
            data-testid="plugin-sidebar-sortable-item"
            onPointerDown={
              isTouchInput
                ? undefined
                : (event) => {
                    sortable.onPointerDown(entry.key, event);
                  }
            }
          >
            {sortable.draggedProjectId === entry.key ? (
              <div
                className="h-8 w-full border border-dashed border-border rounded-lg"
                data-testid="plugin-sidebar-drag-placeholder"
              />
            ) : (
              <ContextMenu items={items} disabled={items.length === 0} className="w-full">
                {surface === "sidebar" ? (
                  <div className="group/plugin-row relative flex w-full items-center">
                    <PluginSidebarButton
                      entry={entry}
                      suppressActivation={sortable.wasDragged}
                      className={
                        isTouchInput || items.length === 0
                          ? undefined
                          : "group-hover/plugin-row:pr-8 group-focus-within/plugin-row:pr-8 group-has-[[aria-expanded=true]]/plugin-row:pr-8"
                      }
                    />
                    {!isTouchInput && items.length > 0 && (
                      <PluginSidebarItemMenu entry={entry} items={items} />
                    )}
                  </div>
                ) : (
                  <PluginSidebarButton entry={entry} suppressActivation={sortable.wasDragged} />
                )}
              </ContextMenu>
            )}
          </div>
        );
      })}
      {sortable.isDragging && (
        <PluginSidebarDragOverlay
          entry={visiblePluginSidebarEntries.find((item) => item.key === sortable.draggedProjectId)}
          style={sortable.getOverlayStyle()}
        />
      )}
    </div>
  );
}
function PluginSidebarItemMenu({ entry: entry, items: items }) {
  var [open, handleOpenChange] = React.useState(false);
  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`More options for ${entry.title}`}
          data-testid="plugin-sidebar-more-button"
          className={joinClassNames(
            "absolute right-1 top-1/2 -translate-y-1/2 hover:bg-sidebar-secondary",
            open
              ? "bg-sidebar-secondary text-foreground opacity-100"
              : "opacity-0 focus-visible:opacity-100 group-hover/plugin-row:opacity-100 group-focus-within/plugin-row:opacity-100"
          )}
          onPointerDown={(event) => {
            event.stopPropagation();
          }}
          onClick={(event) => {
            event.stopPropagation();
            event.preventDefault();
          }}
        >
          <SymbolIcon name="more_vert" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="start"
        offset={4}
        className="min-w-[180px]"
        data-testid="plugin-sidebar-more-menu"
      >
        {items.map((item, index) =>
          item.type === "separator" ? (
            <MenuSeparator key={item.id ?? `separator-${index}`} />
          ) : (
            <DropdownMenuItem
              key={item.id ?? `item-${index}`}
              disabled={item.disabled}
              onClick={item.onClick}
              data-testid={item.testId}
            >
              {item.label}
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function PluginsVisibilityMenu({
  entries: entries,
  hiddenEntryKeys: hiddenEntryKeys,
  setHiddenEntryKeys: setHiddenEntryKeys,
}) {
  var id = useStableUuid();
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Show or Hide Plugins"
            data-tooltip-id={id}
            data-testid="plugins-visibility-trigger"
            className="hover:bg-sidebar-secondary"
          >
            <SymbolIcon name="filter_list" size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" align="start" className="w-60 p-1">
          <DropdownMenuGroup>
            <OverlayMenuGroupLabel>Show in Sidebar</OverlayMenuGroupLabel>
            {entries.map(({ key: key, title: title, icon: icon }) => (
              <OverlayMenuCheckboxItem
                key={key}
                checked={!hiddenEntryKeys.includes(key)}
                onCheckedChange={(checked) => {
                  setHiddenEntryKeys((prev) =>
                    checked
                      ? prev.filter((item) => item !== key)
                      : prev.includes(key)
                        ? prev
                        : [...prev, key]
                  );
                }}
              >
                <span className="flex items-center gap-2" data-testid="plugins-visibility-option">
                  {icon}
                  {title}
                </span>
              </OverlayMenuCheckboxItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <CompactTooltipBaseUi id={id} place="top">
        Show or Hide Plugins
      </CompactTooltipBaseUi>
    </>
  );
}
function PluginSidebarDragOverlay({ entry: entry, style: style }) {
  return entry ? (
    <div
      aria-hidden="true"
      style={style}
      data-testid="plugin-sidebar-drag-overlay"
      className="surface-opaque pointer-events-none shadow-lg bg-sidebar border border-border rounded-lg overflow-hidden"
    >
      <SideBarButton icon={entry.icon} text={entry.title} tabIndex={-1} selected />
    </div>
  ) : null;
}
function PluginSidebarButton({
  entry: entry,
  suppressActivation: suppressActivation,
  className: className,
}) {
  var selected = useViewId(),
    href = useActiveCustomViewIds(),
    navigateToCustomView = useNavigateToCustomView(),
    focusMatchingSplitPane = useFocusMatchingSplitPane(),
    resolveParentUrl = useResolveParentUrl(),
    logClickEvent = useLogClickEvent(),
    logMcpAppEvent = useLogMcpAppEvent(),
    isSidebarModal = useIsSidebarModal(),
    { toggleSidebar: toggleSidebar } = useSidebarOpenContext();
  selected = selected === entry.viewId || href.includes(entry.viewId);
  ({ href: href } = useLinkProps({
    to: "/view/$viewId",
    params: {
      viewId: entry.viewId,
    },
  }));
  return (
    <SideBarButton
      icon={entry.icon}
      text={entry.title}
      href={resolveParentUrl(href)}
      selected={selected}
      className={className}
      aria-current={selected ? "page" : undefined}
      tooltipText={entry.tooltip}
      data-testid={entry.testId}
      data-sidecar-id={entry.sidecarId}
      data-entry-key={entry.key}
      draggable={false}
      aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown"
      onClick={(event) => {
        if (suppressActivation) {
          event.preventDefault();
        }
      }}
      onActivate={() => {
        if (!suppressActivation) {
          logClickEvent(analyticsEvents.SIDECARS_OPEN, entry.telemetryLabel);
          if (entry.mcpServerName !== undefined) {
            logMcpAppEvent(
              "mcp_app_opened",
              {
                serverName: entry.mcpServerName,
                surface: "global",
              },
              "sidebar"
            );
          }
          if (
            !focusMatchingSplitPane(
              (cascadeId) => parseViewCascadeId(cascadeId)?.viewId === entry.viewId
            )
          ) {
            navigateToCustomView(entry.viewId);
          }
          if (isSidebarModal) {
            toggleSidebar();
          }
        }
      }}
    />
  );
}
export function SidebarListSkeleton() {
  return (
    <div className="px-2" data-testid="sidebar-list-skeleton">
      <span role="status" className="sr-only">
        Loading conversations...
      </span>
      <div aria-hidden="true">
        <div className="flex h-6 items-center px-2">
          <span
            className={joinClassNames(
              "skeleton-shimmer skeleton-shimmer-tinted",
              "block h-3 w-[72px] rounded"
            )}
          />
        </div>
        {SIDEBAR_SKELETON_LINE_WIDTHS.map((width) => (
          <div key={width} className="flex h-8 mb-px items-center px-2">
            <span
              style={{
                width: width,
              }}
              className={joinClassNames(
                "skeleton-shimmer skeleton-shimmer-tinted",
                "block h-3.5 rounded"
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
function DuplicateProjectWarningStep({
  projectName: projectName,
  isMultiFolder: isMultiFolder,
  onUseExisting: onUseExisting,
  onCreateNew: onCreateNew,
  onBack: onBack,
}) {
  return (
    <div className="w-full flex flex-col gap-4">
      <div className="text-foreground">
        {"Project "}
        <span className="font-semibold">{projectName}</span>
        {" already exists for this "}
        {isMultiFolder ? "combination of folders" : "folder"}. Would you like to continue using it
        or make a new one?
      </div>
      <div className="flex gap-2 justify-end">
        <Button size="md" variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button size="md" variant="secondary" onClick={onCreateNew}>
          Create New
        </Button>
        <Button size="md" variant="primary" onClick={onUseExisting}>
          Use Existing
        </Button>
      </div>
    </div>
  );
}
function ProjectNameStep({
  initialProjectName: initialProjectName,
  onNext: onNext,
  onBack: onBack,
  isNameConflict = () => false,
  isSubmitting: isSubmitting,
}) {
  var ref = React.useRef(null),
    [value, setValue] = React.useState(initialProjectName);
  React.useEffect(() => {
    setTimeout(() => {
      if (ref.current && document.hasFocus()) {
        ref.current.focus();
        ref.current.select();
      }
    }, 100);
  }, []);
  var hasNameConflict = React.useMemo(() => isNameConflict(value), [value, isNameConflict]);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (value.trim() && !hasNameConflict) {
          onNext(value);
        }
      }}
      className="w-full flex flex-col gap-2"
    >
      <div className="flex flex-col gap-1.5 w-full align-start text-left">
        <div className="text-sm text-secondary-foreground">Project Name</div>
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
          }}
          placeholder="Enter project name..."
          className="w-full text-foreground placeholder:opacity-40 focus:outline-none transition-all border border-border rounded-lg px-2 py-1.5 bg-transparent"
        />
        {hasNameConflict && (
          <span className="text-sm text-red-500 mt-1 block">
            A project with this name already exists.
          </span>
        )}
      </div>
      <div className="flex justify-end items-center mt-2 gap-2">
        <Button
          size="md"
          variant="secondary"
          type="button"
          className="px-2.5 h-8"
          disabled={isSubmitting}
          onClick={onBack}
        >
          Back
        </Button>
        <Button
          size="md"
          variant="primary"
          type="submit"
          className="px-2.5 h-8"
          disabled={!value.trim() || hasNameConflict || isSubmitting}
        >
          {isSubmitting ? (
            <div className="flex items-center gap-1.5">
              <LoadingSpinner size={14} />
              <span>Creating...</span>
            </div>
          ) : (
            "Create"
          )}
        </Button>
      </div>
    </form>
  );
}
function getUserFileResourceKey(resource) {
  return isUserFileResource(resource) && "resourceId" in resource
    ? resource.resourceId || resource.displayName
    : undefined;
}
export function NewProjectModal() {
  var dispatch = useDispatch(),
    {
      currentStep: currentStep,
      selectedFolders: selectedFolders,
      isOpen: isOpen,
      backend: backend,
      returnProject: returnProject,
    } = useSelector((state) => state.newProject),
    isCloudProject = backend === 2,
    folders = React.useMemo(
      () => selectedFolders.filter((item) => (item.resource.type === 4) === isCloudProject),
      [selectedFolders, isCloudProject]
    ),
    duplicateProject = useDuplicateProject(folders),
    ref = React.useRef(true);
  React.useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  var latestRef4 = useLatestRef4(currentStep),
    featureManager = useFeatureManager(),
    Workspaces = useBuildBindings()?.workspaces,
    headerRight = !!featureManager.get("cogWorkspaceFeature"),
    abfsWorkspaceUiEnabled = !!featureManager.get("abfsWorkspaceUi"),
    projectManagementService = useProjectManagementService(),
    observableState = useObservableState(projectManagementService.projectsStateProvider),
    current = useObservableState(projectManagementService.cloudEnabledProvider);
  featureManager = !!current && !returnProject;
  var ref2 = React.useRef(current);
  React.useEffect(() => {
    var prevCloudEnabled = ref2.current;
    ref2.current = current;
    if (prevCloudEnabled && !current && isOpen && isCloudProject && !returnProject) {
      dispatch(setBackend(undefined));
      dispatch(setStep("folderSelection"));
    }
  }, [dispatch, current, isCloudProject, isOpen, returnProject]);
  var isNameConflict = React.useCallback(
      (candidateName) => hasDuplicateProjectName(observableState || [], candidateName),
      [observableState]
    ),
    leaveConversation = useLeaveConversation(),
    saveNewProject = useSaveNewProject(),
    resolveProjectFolder = useResolveProjectFolder(),
    recordError = useRecordError(),
    handleSelectExistingProject = React.useCallback(
      async (project) => {
        let existingProject = (observableState ?? []).find((item) => item.project.id === project);
        if (existingProject?.project.archived)
          try {
            await projectManagementService.updateProject(
              create(ProjectSchema, {
                ...existingProject.project,
                archived: false,
              })
            );
          } catch (error) {
            undefined;
            recordError(uiErrorIds.PROJECT_FORM_SAVE_FAILED, error);
          }
        dispatch(closeWithProject(project));
        if (!returnProject) {
          leaveConversation({
            project: project,
          });
        }
      },
      [
        observableState,
        projectManagementService,
        dispatch,
        leaveConversation,
        recordError,
        returnProject,
      ]
    ),
    [userFiles, setUserFiles] = React.useState([]),
    [isSubmitting, setIsSubmitting] = React.useState(false),
    handleNext = async (projectName) => {
      setIsSubmitting(true);
      try {
        let matchingUserFiles = userFiles.filter((item) =>
          folders.some((item2) => getUserFileResourceKey(item2.resource) === item.name)
        );
        await saveNewProject(
          projectName,
          folders,
          isCloudProject ? matchingUserFiles : undefined,
          isCloudProject ? 2 : undefined
        );
      } finally {
        undefined;
        setIsSubmitting(false);
      }
    },
    handleAddFolder = async (newFolders, addedUserFiles) => {
      let folderInputs = Array.isArray(newFolders) ? newFolders : [newFolders];
      newFolders = [];
      for (let folderOrPath of folderInputs) {
        if (typeof folderOrPath === "string")
          newFolders.push(await resolveProjectFolder(folderOrPath));
        else newFolders.push(folderOrPath);
      }
      if (ref.current && latestRef4.current === "folderSelection") {
        if (addedUserFiles?.length) {
          setUserFiles((prev) => [
            ...prev.filter((item) => !addedUserFiles.some((item2) => item2.name === item.name)),
            ...addedUserFiles,
          ]);
        }
        dispatch(appendSelectedFolders(newFolders));
      }
    },
    handleDeleteFolder = (folderIndex) => {
      var targetFolder = folders[folderIndex];
      if (targetFolder) {
        var userFileResourceKey = getUserFileResourceKey(targetFolder.resource);
        if (userFileResourceKey) {
          setUserFiles((prev) => prev.filter((item) => item.name !== userFileResourceKey));
        }
        dispatch(setSelectedFolders(selectedFolders.filter((item) => item !== targetFolder)));
      }
    },
    title = CREATE_PROJECT_STEP_TITLES[currentStep] ?? "Create Project";
  headerRight =
    currentStep === "quickCitcSelection" && Workspaces ? (
      <Button
        variant="ghost"
        size="sm"
        data-testid="create-citc-workspace-header-button"
        onClick={() => dispatch(setStep("createCitcWorkspace"))}
        icon={<SymbolIcon name="add" size={14} />}
        className="text-sm font-medium text-foreground hover:bg-secondary"
      >
        New Workspace
      </Button>
    ) : currentStep === "quickCogSelection" && headerRight && Workspaces ? (
      <Button
        variant="ghost"
        size="sm"
        data-testid="create-cog-workspace-header-button"
        onClick={() => dispatch(setStep("createCogWorkspace"))}
        icon={<SymbolIcon name="add" size={14} />}
        className="text-sm font-medium text-foreground hover:bg-secondary"
      >
        New Workspace
      </Button>
    ) : currentStep === "quickAbfsSelection" && abfsWorkspaceUiEnabled && Workspaces ? (
      <Button
        variant="ghost"
        size="sm"
        data-testid="create-abfs-workspace-header-button"
        onClick={() => dispatch(setStep("createAbfsWorkspace"))}
        icon={<SymbolIcon name="add" size={14} />}
        className="text-sm font-medium text-foreground hover:bg-secondary"
      >
        New Workspace
      </Button>
    ) : undefined;
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        dispatch(setIsOpen(false));
      }}
      title={title}
      headerRight={headerRight}
      innerContentClassName={
        currentStep === "projectName" ||
        currentStep === "createCogWorkspace" ||
        currentStep === "createAbfsWorkspace"
          ? "!overflow-visible"
          : ""
      }
    >
      <div>
        <div className="flex flex-col items-center justify-center h-full w-full">
          {currentStep === "projectName" && (
            <ProjectNameStep
              initialProjectName={deriveDefaultProjectName(folders) || ""}
              onNext={handleNext}
              onBack={() => {
                if (duplicateProject) {
                  dispatch(setStep("duplicateWarning"));
                } else {
                  dispatch(setStep("folderSelection"));
                }
              }}
              isNameConflict={isNameConflict}
              isSubmitting={isSubmitting}
            />
          )}
          {currentStep === "folderSelection" && (
            <ProjectFolderSelectionStep
              folders={folders}
              onAddFolder={handleAddFolder}
              isSubmitting={isSubmitting}
              isCloudProject={isCloudProject}
              duplicateProject={duplicateProject}
              onCloudProjectChange={
                featureManager
                  ? (isCloud) => dispatch(setBackend(isCloud ? 2 : undefined))
                  : undefined
              }
              onNext={async () => {
                if (duplicateProject) dispatch(setStep("duplicateWarning"));
                else if (folders.length !== 1 || isDriveOrUserFileResource(folders[0].resource))
                  dispatch(setStep("projectName"));
                else {
                  let defaultProjectName = deriveDefaultProjectName(folders);
                  if (defaultProjectName) {
                    if (isNameConflict(defaultProjectName)) {
                      dispatch(setStep("projectName"));
                    } else {
                      await handleNext(defaultProjectName);
                    }
                  } else {
                    dispatch(setStep("projectName"));
                  }
                }
              }}
              onDeleteFolder={handleDeleteFolder}
              onSelectDuplicate={(projectId) => {
                handleSelectExistingProject(projectId);
              }}
            />
          )}
          {currentStep === "duplicateWarning" && duplicateProject && (
            <DuplicateProjectWarningStep
              projectName={duplicateProject.project.project.name}
              isMultiFolder={folders.length > 1}
              onUseExisting={() => {
                handleSelectExistingProject(duplicateProject.project.project.id);
              }}
              onCreateNew={() => {
                dispatch(setStep("projectName"));
              }}
              onBack={() => dispatch(setStep("folderSelection"))}
            />
          )}
          {currentStep === "quickCitcSelection" && Workspaces && (
            <Workspaces.QuickCitcSelectionStep key={String(isOpen)} />
          )}
          {currentStep === "createCitcWorkspace" && Workspaces && (
            <Workspaces.CreateCitcWorkspaceStep key={String(isOpen)} />
          )}
          {currentStep === "quickCogSelection" && Workspaces && (
            <Workspaces.QuickCogSelectionStep key={String(isOpen)} />
          )}
          {currentStep === "createCogWorkspace" && Workspaces && (
            <Workspaces.CreateCogWorkspaceStep key={String(isOpen)} />
          )}
          {currentStep === "quickAbfsSelection" && Workspaces && (
            <Workspaces.QuickAbfsSelectionStep key={String(isOpen)} />
          )}
          {currentStep === "createAbfsWorkspace" && Workspaces && (
            <Workspaces.CreateAbfsWorkspaceStep key={String(isOpen)} />
          )}
        </div>
      </div>
    </Modal>
  );
}
function MarkAllAsReadMenuItem() {
  var { hasUnread: hasUnread, markAllAsRead: markAllAsRead } = useUnreadConversations();
  return (
    <DropdownMenuItem
      onClick={markAllAsRead}
      disabled={!hasUnread}
      className="mark-all-read-menu-item"
    >
      <span className="truncate">Mark All as Read</span>
    </DropdownMenuItem>
  );
}
function DisplaySubmenuValue({ children: children }) {
  return <span className="ml-auto pl-2 truncate text-muted-foreground">{children}</span>;
}
function useSubtitleDisplayOption(groupBy) {
  var featureManager = useFeatureManager(),
    worktrees = featureManager.get("vcsWorkspaceCreation")?.worktrees ?? false;
  featureManager =
    featureManager.get("projectsCustomizations")?.renameProjectsToWorkspaces ?? false;
  groupBy = groupBy === "project" || groupBy === "repo";
  return {
    isAvailable: !groupBy || worktrees,
    label: groupBy
      ? "Worktree"
      : featureManager
        ? worktrees
          ? "Workspace + Worktree"
          : "Workspace"
        : worktrees
          ? "Project + Worktree"
          : "Project",
  };
}
function useShowPluginsFilter() {
  var extensibilityFeature = useFeatureManager().get("extensibility");
  return {
    showPluginsFilter: useObservableState(extensibilityFeature?.showUISidecars) ?? false,
  };
}
export function SidebarDisplayOptionsMenu({
  groupBy: groupBy,
  setGroupBy: setGroupBy,
  sortBy: sortBy,
  setSortBy: setSortBy,
  folderSortBy: folderSortBy,
  setFolderSortBy: setFolderSortBy,
  showSubtitles: showSubtitles,
  setShowSubtitles: setShowSubtitles,
  filterBy: filterBy,
  toggleFilter: toggleFilter,
  filterTooltipId: filterTooltipId,
  archivedOnly: archivedOnly,
  setArchivedOnly: setArchivedOnly,
  autoPin: autoPin,
  setAutoPin: setAutoPin,
  customFilters: customFilters,
  showEnvironmentOptions: showEnvironmentOptions,
}) {
  var showPluginsFilter = useFeatureManager(),
    sortLabels = useIsSidebarRedesignEnabled() ? SIDEBAR_REDESIGN_SORT_LABELS : SIDEBAR_SORT_LABELS,
    envFilters = filterBy.filter((item) => item.startsWith("env:")),
    title = showPluginsFilter.get("projectsCustomizations")?.renameProjectsToWorkspaces ?? false;
  ({ showPluginsFilter: showPluginsFilter } = useShowPluginsFilter());
  var displayDecorations = useSidebarDecorations().filter((item) => item.displayOption),
    { isAvailable: isAvailable, label: label } = useSubtitleDisplayOption(groupBy),
    groupByLabels = {
      project: title ? "Workspace" : "Project",
      repo: "Repo",
      location: "Environment",
      status: "Status",
      none: "None",
    },
    groupByOptions = [
      "project",
      ...(showEnvironmentOptions ? ["repo", "location"] : []),
      "status",
      "none",
    ],
    isGroupedByProject = groupBy === "project";
  title = title ? "Sort Workspaces" : "Sort Projects";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Display Options"
          data-tooltip-id={filterTooltipId}
          className="hover:bg-sidebar-secondary"
        >
          <SymbolIcon name="filter_list" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="start" className="w-72 p-1">
        <OverlayMenuSubmenu title="Group By">
          <OverlayMenuSubmenuTrigger>
            <span data-testid="group-by-submenu-trigger">Group By</span>
            <DisplaySubmenuValue>{groupByLabels[groupBy]}</DisplaySubmenuValue>
          </OverlayMenuSubmenuTrigger>
          <DropdownMenuContent side="right" align="start" className="w-44 p-1">
            <DropdownMenuRadioGroup
              value={groupBy}
              onValueChange={(newGroupBy) => {
                setGroupBy(newGroupBy);
              }}
            >
              {groupByOptions.map((value) => (
                <OverlayMenuRadioItem key={value} value={value}>
                  <span data-testid={`group-by-option-${value}`}>{groupByLabels[value]}</span>
                </OverlayMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </OverlayMenuSubmenu>
        <OverlayMenuSubmenu title="Sort Conversations">
          <OverlayMenuSubmenuTrigger>
            <span data-testid="sort-by-submenu-trigger">Sort Conversations</span>
            <DisplaySubmenuValue>{sortLabels[sortBy]}</DisplaySubmenuValue>
          </OverlayMenuSubmenuTrigger>
          <DropdownMenuContent side="right" align="start" className="w-44 p-1">
            <DropdownMenuRadioGroup
              value={sortBy}
              onValueChange={(newSortBy) => {
                setSortBy(newSortBy);
              }}
            >
              <OverlayMenuRadioItem value="last_updated">
                <span data-testid="sort-option-last_updated">{sortLabels.last_updated}</span>
              </OverlayMenuRadioItem>
              <OverlayMenuRadioItem value="last_user_prompt">
                <span data-testid="sort-option-last_user_prompt">
                  {sortLabels.last_user_prompt}
                </span>
              </OverlayMenuRadioItem>
              <OverlayMenuRadioItem value="custom">
                <span data-testid="sort-option-custom">{sortLabels.custom}</span>
              </OverlayMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </OverlayMenuSubmenu>
        {isGroupedByProject && (
          <OverlayMenuSubmenu title={title}>
            <OverlayMenuSubmenuTrigger>
              <span data-testid="sort-folders-submenu-trigger">{title}</span>
              <DisplaySubmenuValue>{sortLabels[folderSortBy]}</DisplaySubmenuValue>
            </OverlayMenuSubmenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-44 p-1">
              <DropdownMenuRadioGroup
                value={folderSortBy}
                onValueChange={(newFolderSortBy) => {
                  setFolderSortBy(newFolderSortBy);
                }}
              >
                <OverlayMenuRadioItem value="last_updated">
                  <span data-testid="folder-sort-option-last_updated">
                    {sortLabels.last_updated}
                  </span>
                </OverlayMenuRadioItem>
                <OverlayMenuRadioItem value="last_user_prompt">
                  <span data-testid="folder-sort-option-last_user_prompt">
                    {sortLabels.last_user_prompt}
                  </span>
                </OverlayMenuRadioItem>
                <OverlayMenuRadioItem value="custom">
                  <span data-testid="folder-sort-option-custom">{sortLabels.custom}</span>
                </OverlayMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </OverlayMenuSubmenu>
        )}
        <MenuSeparator />
        <OverlayMenuSubmenu title="Filter">
          <OverlayMenuSubmenuTrigger disabled={archivedOnly}>
            <span data-testid="filter-submenu-trigger">Filter</span>
          </OverlayMenuSubmenuTrigger>
          <DropdownMenuContent side="right" align="start" className="w-52 p-1">
            {customFilters.map((item) => (
              <OverlayMenuCheckboxItem
                key={item.id}
                checked={filterBy.includes(item.id)}
                onCheckedChange={() => {
                  toggleFilter(item.id);
                }}
              >
                <span data-testid={`filter-option-${item.id}`}>{item.label}</span>
              </OverlayMenuCheckboxItem>
            ))}
            <OverlayMenuCheckboxItem
              checked={filterBy.includes("scheduled")}
              onCheckedChange={() => {
                toggleFilter("scheduled");
              }}
            >
              <span data-testid="filter-option-scheduled">Automations</span>
            </OverlayMenuCheckboxItem>
            {showPluginsFilter && (
              <OverlayMenuCheckboxItem
                checked={filterBy.includes("plugins")}
                onCheckedChange={() => {
                  toggleFilter("plugins");
                }}
              >
                <span data-testid="filter-option-plugins">Plugins</span>
              </OverlayMenuCheckboxItem>
            )}
            {showEnvironmentOptions && (
              <>
                <MenuSeparator />
                <DropdownMenuGroup>
                  <OverlayMenuGroupLabel>Environment</OverlayMenuGroupLabel>
                  {ENVIRONMENT_FILTER_OPTIONS.map((item) => (
                    <OverlayMenuCheckboxItem
                      key={item.id}
                      checked={envFilters.includes(item.id)}
                      onCheckedChange={() => {
                        toggleFilter(item.id);
                      }}
                    >
                      <span
                        className="flex items-center gap-2"
                        data-testid={`filter-option-${item.id}`}
                      >
                        <SymbolIcon name={item.icon} size={16} className="text-muted-foreground" />
                        {item.label}
                      </span>
                    </OverlayMenuCheckboxItem>
                  ))}
                </DropdownMenuGroup>
              </>
            )}
          </DropdownMenuContent>
        </OverlayMenuSubmenu>
        {(isAvailable || displayDecorations.length > 0) && (
          <OverlayMenuSubmenu title="Display">
            <OverlayMenuSubmenuTrigger>
              <span data-testid="display-submenu-trigger">Display</span>
            </OverlayMenuSubmenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-52 p-1">
              {isAvailable && (
                <DropdownMenuGroup>
                  <OverlayMenuGroupLabel>Subtitles</OverlayMenuGroupLabel>
                  <OverlayMenuCheckboxItem
                    checked={showSubtitles === "on"}
                    onCheckedChange={(checked) => {
                      setShowSubtitles(checked ? "on" : "off");
                    }}
                  >
                    <span data-testid="subtitle-option-location">{label}</span>
                  </OverlayMenuCheckboxItem>
                </DropdownMenuGroup>
              )}
              {isAvailable && displayDecorations.length > 0 && <MenuSeparator />}
              {displayDecorations.length > 0 && (
                <DropdownMenuGroup>
                  <OverlayMenuGroupLabel>Decorations</OverlayMenuGroupLabel>
                  {displayDecorations.map((decoration) => (
                    <DecorationDisplayMenuItem key={decoration.id} decoration={decoration} />
                  ))}
                </DropdownMenuGroup>
              )}
            </DropdownMenuContent>
          </OverlayMenuSubmenu>
        )}
        <OverlayMenuCheckboxItem
          checked={autoPin}
          onCheckedChange={() => {
            setAutoPin(!autoPin);
          }}
        >
          <span data-testid="view-option-auto-pin">Auto Pin</span>
        </OverlayMenuCheckboxItem>
        <OverlayMenuCheckboxItem
          checked={archivedOnly}
          onCheckedChange={() => {
            setArchivedOnly(!archivedOnly);
          }}
        >
          <span data-testid="view-option-archived">Archived Only</span>
        </OverlayMenuCheckboxItem>
        <MenuSeparator />
        <MarkAllAsReadMenuItem />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function DecorationDisplayMenuItem({ decoration: decoration }) {
  var [checked, handleCheckedChange] = useDecorationDisplayOption(decoration.displayOption);
  return decoration.displayOption ? (
    <OverlayMenuCheckboxItem checked={checked} onCheckedChange={handleCheckedChange}>
      <span data-testid={`display-option-${decoration.id}`}>{decoration.displayOption.label}</span>
    </OverlayMenuCheckboxItem>
  ) : null;
}
function selectEffectivePinnedIds(state, includePinnedCoordinators) {
  var pinnedIds = selectPinnedTrajectoryIds(state);
  if (!includePinnedCoordinators) return pinnedIds;
  var summaries = state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
  state = selectCoordinatorTrajectoryIds(state).filter(
    (item) => summaries[item]?.annotations?.pinned
  );
  return state.length === 0 ? pinnedIds : [...pinnedIds, ...state];
}
function sortIdsByCustomOrder(ids, customOrder) {
  var set = new Set(ids),
    set2 = new Set(customOrder);
  customOrder = customOrder.filter((item) => set.has(item));
  return [...ids.filter((item) => !set2.has(item)), ...customOrder];
}
export function useSortedPinnedCascadeIds() {
  var includePinnedCoordinators = !useFeatureManager().get("coordinatorAgents")?.enabled,
    selector = useSelector(
      (state) => selectEffectivePinnedIds(state, includePinnedCoordinators),
      equalityFn
    ),
    [customOrder] = usePinnedConversationsOrder(),
    [sortMode] = usePinnedConversationsSort(),
    selector2 = useSelector((state) => {
      if (sortMode === "custom") return EMPTY_SORT_TIMESTAMPS;
      var summaries =
          state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries,
        pinnedIds = selectEffectivePinnedIds(state, includePinnedCoordinators);
      state = {};
      for (let id of pinnedIds ?? []) {
        if ((pinnedIds = summaries[id]))
          state[id] =
            sortMode === "last_user_prompt"
              ? (getLastUserInputTimeMs(pinnedIds) ?? 0)
              : (getSummaryLastModifiedMs(pinnedIds) ?? 0);
      }
      return state;
    }, equalityFn);
  return React.useMemo(() => {
    var pinnedIds = selector ?? [];
    return sortMode !== "custom"
      ? sortGroupConversations(
          pinnedIds,
          {
            sortMode: sortMode,
            conversationIds: [],
          },
          (id) => id,
          (id) => selector2[id] ?? 0
        )
      : sortIdsByCustomOrder(pinnedIds, customOrder);
  }, [selector, selector2, customOrder, sortMode]);
}
function useSortedCoordinatorCascadeIds() {
  var selector = useSelector((state) => {
      var summaries =
        state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
      return sortDescendingBy(
        selectCoordinatorTrajectoryIds(state),
        (id) => (id = summaries[id]?.createdTime) && timestampDate(id).getTime()
      );
    }, equalityFn),
    [customOrder] = useCoordinatorConversationsOrder();
  return React.useMemo(
    () => sortIdsByCustomOrder(selector ?? [], customOrder ?? []),
    [selector, customOrder]
  );
}
export function sortConversationGroupItems(items, sortMode, conversationIds) {
  return sortGroupConversations(
    items,
    {
      sortMode: sortMode,
      conversationIds: [...conversationIds],
    },
    (item) => item.cascadeId,
    (item) =>
      sortMode === "last_user_prompt"
        ? (getLastUserInputTimeMs(item.summary) ?? 0)
        : (getSummaryLastModifiedMs(item.summary) ?? 0)
  );
}
export function sortConversations(conversations, sortBy, conversationOrder) {
  return sortBy === "custom"
    ? ((conversationOrder = {
        sortMode: "custom",
        conversationIds: [...(conversationOrder ?? [])],
      }),
      sortGroupConversations(
        conversations,
        conversationOrder,
        (item) => item.cascadeId,
        (item) => getSummaryLastModifiedMs(item.summary) ?? 0
      ))
    : [...conversations].sort((left, right) =>
        sortBy === "last_user_prompt"
          ? (getLastUserInputTimeMs(right.summary) ?? 0) -
            (getLastUserInputTimeMs(left.summary) ?? 0)
          : (getSummaryLastModifiedMs(right.summary) ?? 0) -
            (getSummaryLastModifiedMs(left.summary) ?? 0)
      );
}
function sortItemsByCustomCascadeOrder(items, customOrder) {
  if (!customOrder?.length) return items;
  var map = new Map(customOrder.map((item, index) => [item, index]));
  return [
    ...items.filter((item) => !map.has(item.cascadeId)),
    ...items
      .filter((item) => map.has(item.cascadeId))
      .sort((left, right) => map.get(left.cascadeId) - map.get(right.cascadeId)),
  ];
}
export function useSidebarConversationListModel({
  summaries: summaries,
  groupBy: groupBy,
  sortBy: sortBy,
  filterBy: filterBy,
  projects: projects,
  groups: groups2,
  collapsedSectionIds = EMPTY_COLLAPSED_SECTION_IDS,
  sectionHeader: sectionHeader,
  standaloneHeaderActions: standaloneHeaderActions,
  collapsedSectionHeaderIds = EMPTY_COLLAPSED_SECTION_IDS,
  archivedOnly = false,
  liveSummaries: liveSummaries,
  includePinnedSection = false,
  includeCoordinatorSection = false,
  idleVisibleLimit: idleVisibleLimit,
  conversationOrder: conversationOrder,
  isInitialLoad: isInitialLoad,
  pinnedProjectIds = EMPTY_PINNED_PROJECT_IDS,
  pinnedConversationProjectIds: pinnedConversationProjectIds,
  pinnedWorkspaceRowOrder: pinnedWorkspaceRowOrder,
}) {
  var sortedPinnedIds = useSortedPinnedCascadeIds(),
    flatItems = useSelector(selectPinnedCountByProject, isDeepEqual),
    sortedCoordinatorIds = useSortedCoordinatorCascadeIds(),
    isMobile = useIsTouchInput(),
    sidebarRedesign = useIsSidebarRedesignEnabled(),
    sectionGapPx = sidebarRedesign ? 14 : 16,
    [sectionDisplay, setSectionDisplay] = useSidebarSectionDisplay(),
    togglePagination = React.useCallback(
      (sectionId) => {
        setSectionDisplay((prev) => {
          prev = prev ?? DEFAULT_SIDEBAR_SECTION_DISPLAY;
          return {
            ...prev,
            onlyShowFirstFewConvos: {
              ...prev.onlyShowFirstFewConvos,
              [sectionId]: !(prev.onlyShowFirstFewConvos[sectionId] ?? true),
            },
          };
        });
      },
      [setSectionDisplay]
    ),
    projectsList = projects ?? EMPTY_PROJECTS_LIST,
    filteredSummaries = React.useMemo(
      () =>
        summaries.filter((item) => {
          var summary = item.summary;
          item = !!summary.annotations?.archived;
          summary = classifySidecarTrajectory(summary).isAutomation;
          if (archivedOnly) {
            if (!item) return false;
          } else if (item || (summary && !filterBy.includes("scheduled"))) return false;
          return true;
        }),
      [summaries, filterBy, archivedOnly]
    ),
    sortedSummaries = React.useMemo(
      () => sortConversations(filteredSummaries, sortBy, conversationOrder),
      [filteredSummaries, sortBy, conversationOrder]
    ),
    notArchivedOnly = !archivedOnly,
    pinnedIdSet = React.useMemo(
      () => (includePinnedSection ? new Set(sortedPinnedIds) : null),
      [includePinnedSection, sortedPinnedIds]
    ),
    { enabled: enabled, registry: registry } = useConversationGroupRegistry(),
    isPinnedConversation = React.useMemo(
      () => (item) =>
        pinnedIdSet
          ? pinnedIdSet.has(item.cascadeId)
          : notArchivedOnly && item.summary?.annotations?.pinned === true,
      [pinnedIdSet, notArchivedOnly]
    ),
    conversationGroupSections = React.useMemo(() => {
      if (!enabled) return EMPTY_CONVERSATION_GROUPS2;
      var unpinnedSummaries = (liveSummaries ?? (archivedOnly ? [] : filteredSummaries)).filter(
        (item) => !isPinnedConversation(item)
      );
      return groupConversationsByGroup(unpinnedSummaries, registry).map((item) => {
        var sortMode = toConversationGroupSortMode(registry[item.id]?.sortMode) ?? "last_updated";
        return {
          ...item,
          sortMode: sortMode,
          items: sortConversationGroupItems(
            item.items,
            sortMode,
            registry[item.id]?.conversationIds ?? []
          ),
        };
      });
    }, [enabled, liveSummaries, archivedOnly, filteredSummaries, isPinnedConversation, registry]),
    groupedCascadeIds = React.useMemo(() => {
      var set = new Set();
      for (let section of conversationGroupSections)
        for (let item of section.items) set.add(item.cascadeId);
      return set;
    }, [conversationGroupSections]);
  projects = React.useMemo(
    () => conversationGroupSections.map((item) => getConversationGroupId(item.id)),
    [conversationGroupSections]
  );
  var pinnedWorkspaces = React.useMemo(
      () =>
        archivedOnly
          ? []
          : pinnedProjectIds.flatMap((id) => {
              var projectEntry = projectsList.find((item) => item.project.id === id);
              if (!projectEntry || projectEntry.project.archived) return [];
              var group = groups2.find((item) => item.id === id);
              return [
                {
                  id: id,
                  label: group?.label ?? projectEntry.project.name,
                  icon: group?.icon,
                  items: sortItemsByCustomCascadeOrder(
                    sortedSummaries.filter(
                      (item) =>
                        item.summary.trajectoryMetadata?.projectId === id &&
                        !isPinnedConversation(item) &&
                        !groupedCascadeIds.has(item.cascadeId)
                    ),
                    pinnedWorkspaceRowOrder?.[id]
                  ),
                },
              ];
            }),
      [
        archivedOnly,
        pinnedProjectIds,
        pinnedWorkspaceRowOrder,
        projectsList,
        groups2,
        sortedSummaries,
        isPinnedConversation,
        groupedCascadeIds,
      ]
    ),
    pinnedCountByProject = notArchivedOnly && groupBy === "project" ? flatItems : undefined,
    groups = React.useMemo(() => {
      var set = new Set(
          pinnedWorkspaces.flatMap((item) => item.items.map((item) => item.cascadeId))
        ),
        set2 = new Set(pinnedWorkspaces.map((item) => item.id)),
        items = sortedSummaries.filter(
          (item) =>
            !isPinnedConversation(item) &&
            !groupedCascadeIds.has(item.cascadeId) &&
            !set.has(item.cascadeId)
        );
      if (groupBy === "none")
        return [
          {
            id: "all",
            label: "Conversations",
            items: items,
          },
        ];
      var map = new Map();
      groups2.forEach((item, index) => {
        item = new Set(
          item.items.map((item) => (typeof item === "string" ? item : item.cascadeId))
        );
        for (let cascadeId of item) {
          if ((item = map.get(cascadeId))) item.push(index);
          else map.set(cascadeId, [index]);
        }
      });
      var groupBuckets = groups2.map(() => []),
        items2 = [];
      for (var result of items)
        if ((items = map.get(result.cascadeId)))
          for (let groupIndex of items) groupBuckets[groupIndex].push(result);
        else if (!result.summary?.trajectoryMetadata?.parentConversationId) items2.push(result);
      var isLegacySidebar = !sidebarRedesign,
        set3 = new Set(projectsList.map((item) => item.project.id));
      result = groups2
        .map((item, index) => ({
          id:
            set2.has(item.id) && groupBuckets[index].length > 0
              ? (groupBuckets[index][0].summary.trajectoryMetadata?.projectId ??
                `${item.id}:merged`)
              : item.id,
          label: item.label,
          items: groupBuckets[index],
          icon: item.icon,
          pinnedCount:
            groupBuckets[index].length === 0 ? pinnedCountByProject?.[item.id] : undefined,
        }))
        .filter(
          (item, index) =>
            item.items.length > 0 ||
            (!set2.has(item.id) &&
              (groupBy === "project" || groupBy === "repo") &&
              (!!item.pinnedCount ||
                (isLegacySidebar && (set3.has(item.id) || groups2[index].items.length === 0))))
        );
      if (items2.length > 0) {
        result.push({
          id: "standalone",
          label: "Conversations",
          items: items2,
        });
      }
      return result;
    }, [
      sortedSummaries,
      groupBy,
      projectsList,
      groups2,
      isPinnedConversation,
      groupedCascadeIds,
      pinnedWorkspaces,
      pinnedCountByProject,
      sidebarRedesign,
    ]);
  flatItems = React.useMemo(
    () =>
      buildSidebarFlatItems({
        groups: groups,
        groupBy: groupBy,
        collapsedSectionIds: collapsedSectionIds,
        collapsedSectionHeaderIds: collapsedSectionHeaderIds,
        conversationGroupSections: conversationGroupSections,
        sectionHeader: sectionHeader,
        standaloneHeaderActions: standaloneHeaderActions,
        onlyShowFirstFewConvos: sectionDisplay.onlyShowFirstFewConvos,
        isMobile: isMobile,
        includePinnedSection: includePinnedSection,
        sortedPinnedIds: sortedPinnedIds,
        includeCoordinatorSection: includeCoordinatorSection,
        sortedCoordinatorIds: sortedCoordinatorIds,
        isInitialLoad: isInitialLoad,
        sectionGapPx: sectionGapPx,
        sidebarRedesign: sidebarRedesign,
        pinnedWorkspaces: pinnedWorkspaces,
        idleVisibleLimit: idleVisibleLimit,
        pinnedConversationProjectIds: pinnedConversationProjectIds,
      }),
    [
      groups,
      groupBy,
      collapsedSectionIds,
      collapsedSectionHeaderIds,
      conversationGroupSections,
      sectionHeader,
      standaloneHeaderActions,
      sectionDisplay,
      isMobile,
      includePinnedSection,
      sortedPinnedIds,
      includeCoordinatorSection,
      sortedCoordinatorIds,
      isInitialLoad,
      sectionGapPx,
      sidebarRedesign,
      pinnedWorkspaces,
      idleVisibleLimit,
      pinnedConversationProjectIds,
    ]
  );
  return {
    groups: groups,
    flatItems: flatItems,
    togglePagination: togglePagination,
    onlyShowFirstFewConvos: sectionDisplay.onlyShowFirstFewConvos,
    conversationGroupSections: conversationGroupSections,
    visibleConversationGroupSectionIds: projects,
    sortedCoordinatorIds: sortedCoordinatorIds,
    pinnedWorkspaces: pinnedWorkspaces,
  };
}
function renderMenuSymbolIcon2(name, colorClass = "text-secondary-foreground") {
  return <SymbolIcon name={name} size={16} className={`shrink-0 ${colorClass}`} />;
}
function useGroupHeaderActionItems({
  pinLabel: pinLabel,
  onPinClick: onPinClick,
  isPinned: isPinned,
  copyLabel: copyLabel,
  onCopyClick: onCopyClick,
  revealLabel: revealLabel,
  onRevealClick: onRevealClick,
  settingsLabel: settingsLabel,
  onSettingsClick: onSettingsClick,
  ciderLabel: ciderLabel,
  onCiderClick: onCiderClick,
  renameLabel: renameLabel,
  onRenameClick: onRenameClick,
  moveUpLabel: moveUpLabel,
  onMoveUpClick: onMoveUpClick,
  moveDownLabel: moveDownLabel,
  onMoveDownClick: onMoveDownClick,
  archiveLabel: archiveLabel,
  onArchiveClick: onArchiveClick,
  deleteLabel: deleteLabel,
  onDeleteClick: onDeleteClick,
}) {
  var Icon = useBuildBindings()?.cider?.icon;
  return React.useMemo(() => {
    var actionItems = [];
    if (pinLabel && onPinClick) {
      actionItems.push({
        id: "pin",
        label: pinLabel,
        icon: renderMenuSymbolIcon2(isPinned ? "keep_off" : "keep"),
        testId: "group-header-pin-item",
        onClick: onPinClick,
      });
    }
    if (copyLabel && onCopyClick) {
      actionItems.push({
        id: "copy",
        label: copyLabel,
        icon: renderMenuSymbolIcon2("content_copy"),
        testId: "group-header-copy-item",
        onClick: onCopyClick,
      });
    }
    if (settingsLabel && onSettingsClick) {
      actionItems.push({
        id: "settings",
        label: settingsLabel,
        icon: renderMenuSymbolIcon2("settings"),
        testId: "group-header-settings-item",
        onClick: onSettingsClick,
      });
    }
    if (revealLabel && onRevealClick) {
      actionItems.push({
        id: "reveal",
        label: revealLabel,
        icon: <OSFileExplorer size={16} className="shrink-0" />,
        testId: "group-header-reveal-item",
        onClick: onRevealClick,
      });
    }
    if (ciderLabel && onCiderClick) {
      actionItems.push({
        id: "cider",
        label: ciderLabel,
        icon: Icon ? <Icon width={16} height={16} className="w-4 h-4 shrink-0" /> : undefined,
        testId: "group-header-cider-item",
        onClick: onCiderClick,
      });
    }
    if (renameLabel && onRenameClick) {
      actionItems.push({
        id: "rename",
        label: renameLabel,
        icon: renderMenuSymbolIcon2("edit"),
        testId: "group-header-rename-item",
        onClick: onRenameClick,
      });
    }
    if (moveUpLabel && onMoveUpClick) {
      actionItems.push({
        id: "move-up",
        label: moveUpLabel,
        icon: renderMenuSymbolIcon2("arrow_upward"),
        testId: "group-header-move-up-item",
        onClick: onMoveUpClick,
      });
    }
    if (moveDownLabel && onMoveDownClick) {
      actionItems.push({
        id: "move-down",
        label: moveDownLabel,
        icon: renderMenuSymbolIcon2("arrow_downward"),
        testId: "group-header-move-down-item",
        onClick: onMoveDownClick,
      });
    }
    if (archiveLabel && onArchiveClick) {
      actionItems.push({
        id: "archive",
        label: archiveLabel,
        icon: renderMenuSymbolIcon2("archive"),
        testId: "group-header-archive-item",
        onClick: onArchiveClick,
      });
    }
    if (deleteLabel && onDeleteClick) {
      actionItems.push({
        id: "delete",
        label: deleteLabel,
        icon: renderMenuSymbolIcon2("delete", "text-destructive"),
        destructive: true,
        testId: "group-header-delete-item",
        onClick: onDeleteClick,
      });
    }
    return actionItems;
  }, [
    pinLabel,
    onPinClick,
    isPinned,
    copyLabel,
    onCopyClick,
    settingsLabel,
    onSettingsClick,
    revealLabel,
    onRevealClick,
    ciderLabel,
    onCiderClick,
    Icon,
    renameLabel,
    onRenameClick,
    moveUpLabel,
    onMoveUpClick,
    moveDownLabel,
    onMoveDownClick,
    archiveLabel,
    onArchiveClick,
    deleteLabel,
    onDeleteClick,
  ]);
}
export function useGroupHeaderMenuItems(options) {
  var sortMode = options.sortMode,
    onSortModeChange = options.onSortModeChange,
    groupHeaderActionItems = useGroupHeaderActionItems(options),
    isSidebarRedesignEnabled = useIsSidebarRedesignEnabled();
  return React.useMemo(() => {
    if (!onSortModeChange) return groupHeaderActionItems;
    var menuItems = [];
    menuItems.push({
      id: "sort-label",
      type: "label",
      label: "Sort By",
    });
    GROUP_SORT_OPTIONS.forEach((item) => {
      menuItems.push({
        id: `sort-${item.value}`,
        type: "radio",
        label: isSidebarRedesignEnabled && item.value === "custom" ? "Manual Order" : item.label,
        checked: (sortMode ?? "last_updated") === item.value,
        testId: `group-header-sort-${item.value}-item`,
        onClick: () => {
          onSortModeChange(item.value);
        },
      });
    });
    if (groupHeaderActionItems.length > 0) {
      menuItems.push({
        id: "sort-sep",
        type: "separator",
      });
    }
    menuItems.push(...groupHeaderActionItems);
    return menuItems;
  }, [groupHeaderActionItems, onSortModeChange, sortMode, isSidebarRedesignEnabled]);
}
export function GroupHeaderActionsMenu(props) {
  var {
    isOpen: isOpen,
    onOpenChange: onOpenChange,
    ariaLabel: ariaLabel,
    sortMode: sortMode,
    onSortModeChange: onSortModeChange,
    size = "icon",
  } = props;
  props = useGroupHeaderActionItems(props);
  var isTouchInput = useIsTouchInput(),
    closeOnClick = useIsSidebarRedesignEnabled();
  return isTouchInput || (props.length === 0 && !onSortModeChange) ? null : (
    <DropdownMenu open={isOpen} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={size}
          aria-label={ariaLabel}
          className={joinClassNames(
            "hover:bg-sidebar-secondary",
            size === "icon" && "w-6 h-6",
            isOpen && "bg-sidebar-secondary text-foreground"
          )}
          onPointerDown={(event) => {
            event.stopPropagation();
          }}
          onClick={(event) => {
            event.stopPropagation();
          }}
        >
          <SymbolIcon name="more_vert" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="start" offset={4} className="!w-56 origin-top-left">
        {onSortModeChange && (
          <>
            <DropdownMenuGroup>
              <OverlayMenuGroupLabel>Sort By</OverlayMenuGroupLabel>
              <DropdownMenuRadioGroup
                value={sortMode ?? "last_updated"}
                onValueChange={(value) => {
                  var option = GROUP_SORT_OPTIONS.find((item) => item.value === value);
                  if (option) {
                    onSortModeChange(option.value);
                  }
                }}
              >
                {GROUP_SORT_OPTIONS.map((item) => (
                  <OverlayMenuRadioItem
                    key={item.value}
                    value={item.value}
                    closeOnClick={closeOnClick}
                  >
                    {closeOnClick && item.value === "custom" ? "Manual Order" : item.label}
                  </OverlayMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
            {props.length > 0 && <MenuSeparator />}
          </>
        )}
        <DropdownMenuItemList items={props} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function ConversationGroupHeader({
  item: item,
  onClick: onClick,
  onPointerDown: onPointerDown,
  isHovered: isHovered,
  isMenuOpen: isMenuOpen,
  onMenuOpenChange: onMenuOpenChange,
  ariaLabel = "Group Actions",
  onRenameClick: onRenameClick,
  onMoveUpClick: onMoveUpClick,
  onMoveDownClick: onMoveDownClick,
  onDeleteClick: onDeleteClick,
  sortMode: sortMode,
  onSortModeChange: onSortModeChange,
  surface = "sidebar",
  testId = "conversation-group-header",
  trailingActions: trailingActions,
}) {
  onRenameClick = {
    renameLabel: "Rename Group",
    onRenameClick: onRenameClick,
    moveUpLabel: "Move Up",
    onMoveUpClick: onMoveUpClick,
    moveDownLabel: "Move Down",
    onMoveDownClick: onMoveDownClick,
    deleteLabel: "Delete Group",
    onDeleteClick: onDeleteClick,
    sortMode: sortMode,
    onSortModeChange: onSortModeChange,
  };
  onMoveUpClick = useGroupHeaderMenuItems(onRenameClick);
  return (
    <ContextMenu items={onMoveUpClick} disabled={onMoveUpClick.length === 0} className="w-full">
      <div onPointerDown={onPointerDown} className="w-full">
        <CollapsibleSectionHeader
          data-testid={testId}
          title={item.title}
          surface={surface}
          isCollapsible
          isCollapsed={item.isCollapsed}
          onToggle={onClick}
          revealActionsOnHover
          isHovered={isHovered || isMenuOpen}
          actions={
            <GroupHeaderActionsMenu
              isOpen={isMenuOpen}
              onOpenChange={onMenuOpenChange}
              ariaLabel={ariaLabel}
              {...onRenameClick}
              size="icon-sm"
            />
          }
          trailingActions={trailingActions}
        />
      </div>
    </ContextMenu>
  );
}
export function ConversationGroupSectionHeader({
  item: item,
  rawId: rawId,
  isHovered: isHovered,
  convGroupSortableWasDragged: convGroupSortableWasDragged,
  toggleCollapseSection: toggleCollapseSection,
  isMobile: isMobile,
  onConvGroupSortablePointerDown: onConvGroupSortablePointerDown,
  openMenuGroupId: openMenuGroupId,
  setOpenMenuGroupId: setOpenMenuGroupId,
  setRenameGroupId: setRenameGroupId,
  reorderConversationGroups: reorderConversationGroups,
  deleteConversationGroup: deleteConversationGroup,
  conversationGroupSections: conversationGroupSections,
  setGroupSortMode: setGroupSortMode,
  surface: surface,
  trailingActions: trailingActions,
}) {
  var groupId = rawId.slice(10),
    index = conversationGroupSections.findIndex((item) => item.id === groupId),
    prevGroupId = index > 0 ? conversationGroupSections[index - 1]?.id : undefined,
    nextGroupId = index >= 0 ? conversationGroupSections[index + 1]?.id : undefined;
  return (
    <ConversationGroupHeader
      item={item}
      isHovered={isHovered}
      onClick={() => {
        if (!convGroupSortableWasDragged) {
          toggleCollapseSection(rawId);
        }
      }}
      onPointerDown={
        !isMobile && conversationGroupSections.length > 1
          ? (event) => {
              if (event.button === 0) {
                onConvGroupSortablePointerDown(rawId, event);
              }
            }
          : undefined
      }
      isMenuOpen={openMenuGroupId === rawId}
      onMenuOpenChange={(isOpen) => {
        setOpenMenuGroupId(isOpen ? rawId : null);
      }}
      onRenameClick={(event) => {
        event?.stopPropagation();
        setOpenMenuGroupId(null);
        setRenameGroupId(groupId);
      }}
      onMoveUpClick={
        prevGroupId
          ? (event) => {
              event?.stopPropagation();
              setOpenMenuGroupId(null);
              reorderConversationGroups([groupId, prevGroupId]);
            }
          : undefined
      }
      onMoveDownClick={
        nextGroupId
          ? (event) => {
              event?.stopPropagation();
              setOpenMenuGroupId(null);
              reorderConversationGroups([nextGroupId, groupId]);
            }
          : undefined
      }
      onDeleteClick={(event) => {
        event?.stopPropagation();
        setOpenMenuGroupId(null);
        deleteConversationGroup(groupId);
      }}
      sortMode={item.sortMode ?? "last_updated"}
      onSortModeChange={(sortMode) => {
        var conversationIds =
          sortMode === "custom"
            ? conversationGroupSections
                .find((item) => item.id === groupId)
                ?.items.map((item) => item.cascadeId)
            : undefined;
        setGroupSortMode(groupId, sortMode, conversationIds);
      }}
      surface={surface}
      trailingActions={trailingActions}
    />
  );
}
export function SectionHeader({
  item: item,
  isHovered: isHovered,
  isMenuOpen: isMenuOpen,
  onMenuOpenChange: onMenuOpenChange,
  onToggle: onToggle,
  surface = "sidebar",
  trailingActions: trailingActions,
}) {
  var sortedPinnedCascadeIds = useSortedPinnedCascadeIds(),
    [sortMode, setSortMode] = usePinnedConversationsSort(),
    [, setPinnedOrder] = usePinnedConversationsOrder(),
    resetRowOrderOnSortChange = useResetRowOrderOnSortChange(
      sortMode,
      setSortMode,
      useIsSidebarRedesignEnabled()
    ),
    handleSortModeChange = React.useCallback(
      (newSortMode) => {
        if (newSortMode === "custom") {
          setPinnedOrder(sortedPinnedCascadeIds);
        }
        resetRowOrderOnSortChange(newSortMode);
      },
      [setPinnedOrder, resetRowOrderOnSortChange, sortedPinnedCascadeIds]
    );
  return (
    <div data-testid="section-header" data-title={item.title} data-collapsed={!!item.isCollapsed}>
      <ConversationGroupHeader
        item={item}
        onClick={onToggle}
        isHovered={isHovered}
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={onMenuOpenChange}
        ariaLabel="Pinned Actions"
        sortMode={sortMode}
        onSortModeChange={handleSortModeChange}
        surface={surface}
        testId="pinned-section-header"
        trailingActions={trailingActions}
      />
    </div>
  );
}
function SidebarSettingSelect({
  value: value,
  options: options,
  onChange: onChange,
  ariaLabel: ariaLabel,
  testId: testId,
  disabled = false,
}) {
  var selectedOption = options.find((item) => item.value === value) ?? options[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          aria-label={`${ariaLabel}: ${selectedOption.label}`}
          data-testid={testId}
          disabled={disabled}
          className="shrink-0 gap-1 text-secondary-foreground"
        >
          {selectedOption.label}
          <SymbolIcon name="keyboard_arrow_down" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="w-44 p-1">
        <DropdownMenuRadioGroup value={selectedOption.value} onValueChange={onChange}>
          {options.map((item) => (
            <OverlayMenuRadioItem
              key={item.value}
              value={item.value}
              closeOnClick
              data-testid={`${testId}-option-${item.value}`}
            >
              {item.label}
            </OverlayMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function SidebarSettingRowLabel({ label: label, icon: icon }) {
  return (
    <span className="flex items-center gap-2">
      <SymbolIcon name={icon} size={16} className="shrink-0 text-muted-foreground" />
      {label}
    </span>
  );
}
function SidebarToggleSettingRow({
  label: label,
  icon: icon,
  checked: checked,
  onCheckedChange: onCheckedChange,
  testId: testId,
  ariaLabel = `Show ${label}`,
  disabled = false,
}) {
  return (
    <SettingsRow
      label={<SidebarSettingRowLabel label={label} icon={icon} />}
      disabled={disabled}
      rightElement={
        <ToggleSwitch
          size="small"
          disabled={disabled}
          checked={checked}
          aria-label={ariaLabel}
          data-testid={testId}
          onCheckedChange={onCheckedChange}
        />
      }
    />
  );
}
function DecorationToggleSettingRow({ decoration: decoration }) {
  var [checked, handleCheckedChange] = useDecorationDisplayOption(decoration.displayOption);
  return decoration.displayOption ? (
    <SidebarToggleSettingRow
      label={decoration.displayOption.label}
      icon="commit"
      checked={checked}
      onCheckedChange={handleCheckedChange}
      testId={`customize-display-${decoration.id}`}
    />
  ) : null;
}
export function CustomizeSidebarModal({
  isOpen: isOpen,
  onClose: onClose,
  groupBy: groupBy,
  setGroupBy: setGroupBy,
  showSubtitles: showSubtitles,
  setShowSubtitles: setShowSubtitles,
  filterBy: filterBy,
  toggleFilter: toggleFilter,
  showEnvironmentOptions = false,
  archivedOnly: archivedOnly,
  setArchivedOnly: setArchivedOnly,
  projectLabel: projectLabel,
}) {
  var [idleVisibleLimit, setIdleVisibleLimit] = useSidebarIdleVisibleLimit(),
    [checked, handleCheckedChange] = useSidebarAutoPin(),
    value =
      showEnvironmentOptions || (groupBy !== "repo" && groupBy !== "location")
        ? groupBy
        : "project",
    subtitleDisplayOption = useSubtitleDisplayOption(value),
    displayDecorations = useSidebarDecorations().filter((item) => item.displayOption),
    [, setSectionDisplay] = useSidebarSectionDisplay();
  groupBy = groupBy === "status";
  var id = React.useId(),
    { showPluginsFilter: showPluginsFilter } = useShowPluginsFilter();
  showEnvironmentOptions = [
    {
      value: "project",
      label: projectLabel,
    },
    ...(showEnvironmentOptions
      ? [
          {
            value: "repo",
            label: "Repo",
          },
          {
            value: "location",
            label: "Environment",
          },
        ]
      : []),
    {
      value: "status",
      label: "Status",
    },
    {
      value: "none",
      label: "None",
    },
  ];
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Customize Sidebar"
      positioning="fixed"
      scrollToBottomOnOpen={false}
      className="w-[480px] max-w-[calc(100vw-32px)]"
      innerContentClassName="px-1 -mx-1"
    >
      <div className="flex flex-col gap-5 pb-1" data-testid="customize-sidebar-modal">
        <SettingsSection>
          <SettingsCard>
            <SettingsRow
              label={<SidebarSettingRowLabel label="Group By" icon="filter_list" />}
              rightElement={
                <SidebarSettingSelect
                  value={value}
                  options={showEnvironmentOptions}
                  ariaLabel="Group By"
                  testId="customize-group-by"
                  onChange={(newGroupBy) => {
                    setGroupBy(newGroupBy);
                  }}
                />
              }
            />
            <SidebarToggleSettingRow
              label="Auto Pin"
              icon="keep"
              checked={checked}
              onCheckedChange={handleCheckedChange}
              testId="customize-auto-pin"
              ariaLabel="Auto Pin"
            />
            <SidebarToggleSettingRow
              label="Archived Only"
              icon="archive"
              checked={archivedOnly}
              onCheckedChange={setArchivedOnly}
              testId="customize-archived-only"
              ariaLabel="Archived Only"
            />
            <div data-tooltip-id={groupBy ? undefined : id}>
              <SettingsRow
                label={<SidebarSettingRowLabel label="Idle Conversations" icon="check_circle" />}
                disabled={!groupBy}
                rightElement={
                  <SidebarSettingSelect
                    disabled={!groupBy}
                    value={String(idleVisibleLimit)}
                    options={IDLE_CONVERSATIONS_LIMIT_OPTIONS}
                    ariaLabel="Idle Conversations"
                    testId="customize-idle-limit"
                    onChange={(newLimit) => {
                      setIdleVisibleLimit(newLimit === "all" ? "all" : Number(newLimit));
                      setSectionDisplay((prev) => {
                        prev = prev ?? DEFAULT_SIDEBAR_SECTION_DISPLAY;
                        return {
                          ...prev,
                          onlyShowFirstFewConvos: {
                            ...prev.onlyShowFirstFewConvos,
                            ["status-idle"]: true,
                          },
                        };
                      });
                    }}
                  />
                }
              />
            </div>
          </SettingsCard>
          {!groupBy && (
            <CompactTooltipBaseUi id={id} place="top">
              Only applies when grouped by status
            </CompactTooltipBaseUi>
          )}
        </SettingsSection>
        {subtitleDisplayOption.isAvailable && (
          <SettingsSection title="Subtitles">
            <SettingsCard>
              <SidebarToggleSettingRow
                label={subtitleDisplayOption.label}
                icon="folder"
                checked={showSubtitles === "on"}
                onCheckedChange={(isChecked) => {
                  setShowSubtitles(isChecked ? "on" : "off");
                }}
                testId="customize-subtitles"
              />
            </SettingsCard>
          </SettingsSection>
        )}
        {displayDecorations.length > 0 && (
          <SettingsSection title="Decorations">
            <SettingsCard>
              {displayDecorations.map((decoration) => (
                <DecorationToggleSettingRow key={decoration.id} decoration={decoration} />
              ))}
            </SettingsCard>
          </SettingsSection>
        )}
        <SettingsSection title="Filters">
          <SettingsCard>
            <SidebarToggleSettingRow
              label="Show Automation Conversations"
              icon="schedule"
              checked={filterBy.includes("scheduled")}
              onCheckedChange={() => {
                toggleFilter("scheduled");
              }}
              testId="customize-filter-scheduled"
              ariaLabel="Show Automation Conversations"
              disabled={archivedOnly}
            />
            {showPluginsFilter && (
              <SidebarToggleSettingRow
                label="Show Plugin Conversations"
                icon="dashboard_customize"
                checked={filterBy.includes("plugins")}
                onCheckedChange={() => {
                  toggleFilter("plugins");
                }}
                testId="customize-filter-plugins"
                ariaLabel="Show Plugin Conversations"
                disabled={archivedOnly}
              />
            )}
          </SettingsCard>
        </SettingsSection>
      </div>
    </Modal>
  );
}
function FilterSubmenuValue({ children: children }) {
  return <span className="ml-auto pl-4 truncate text-muted-foreground">{children}</span>;
}
export function SidebarFilterAndSortMenu({
  lastActivity = "any",
  setLastActivity: setLastActivity,
  filterBy: filterBy,
  toggleFilter: toggleFilter,
  customFilters = DEFAULT_CUSTOM_FILTERS,
  showEnvironmentOptions = false,
  filtersDisabled = false,
  sort: sort,
  onOpenChange: onOpenChange,
}) {
  var id = useStableUuid(),
    [open, setOpen] = React.useState(false),
    handleOpenChange = React.useCallback(
      (isOpen) => {
        setOpen(isOpen);
        onOpenChange?.(isOpen);
      },
      [onOpenChange]
    ),
    isTouchInput = useIsTouchInput();
  customFilters = customFilters.filter((item) => item.id !== "last_7_days");
  var envFilters = filterBy.filter((item) => item.startsWith("env:")),
    value = envFilters.length === 1 ? envFilters[0] : "all",
    label = ENVIRONMENT_FILTER_OPTIONS.find((item) => item.id === value)?.label ?? "All",
    show =
      !filtersDisabled &&
      (lastActivity !== "any" ||
        (showEnvironmentOptions && value !== "all") ||
        customFilters.some((item) => filterBy.includes(item.id)));
  return isTouchInput ? null : (
    <>
      <DropdownMenu open={open} onOpenChange={handleOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Filter and Sort"
            data-tooltip-id={id}
            data-testid="filter-sort-button"
            data-filtering={show}
            className={
              open
                ? "bg-sidebar-secondary text-foreground hover:bg-sidebar-secondary"
                : "hover:bg-sidebar-secondary"
            }
            onPointerDown={(event) => {
              event.stopPropagation();
            }}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            <AttentionDotBadge show={show} size={16}>
              <SymbolIcon name="filter_list" size={16} />
            </AttentionDotBadge>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side="bottom"
          align="start"
          offset={4}
          className="!w-60 origin-top-left"
        >
          <OverlayMenuSubmenu title="Last Activity">
            <OverlayMenuSubmenuTrigger
              disabled={filtersDisabled}
              data-testid="filter-last-activity"
            >
              <span>Last Activity</span>
              <FilterSubmenuValue>
                {LAST_ACTIVITY_FILTER_OPTIONS.find((item) => item.value === lastActivity)?.label ??
                  "Any time"}
              </FilterSubmenuValue>
            </OverlayMenuSubmenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-44">
              <DropdownMenuRadioGroup
                value={String(lastActivity)}
                onValueChange={(selectedValue) => {
                  var option = LAST_ACTIVITY_FILTER_OPTIONS.find(
                    (item) => String(item.value) === selectedValue
                  );
                  if (option) {
                    setLastActivity(option.value);
                  }
                }}
              >
                {LAST_ACTIVITY_FILTER_OPTIONS.map((item) => (
                  <OverlayMenuRadioItem
                    key={item.value}
                    value={String(item.value)}
                    closeOnClick
                    data-testid={`filter-last-activity-${item.value}`}
                  >
                    {item.label}
                  </OverlayMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </OverlayMenuSubmenu>
          {customFilters.map((item) => (
            <OverlayMenuCheckboxItem
              key={item.id}
              checked={filterBy.includes(item.id)}
              disabled={filtersDisabled}
              onCheckedChange={() => {
                toggleFilter(item.id);
              }}
              data-testid={`filter-custom-${item.id}`}
            >
              {item.label}
            </OverlayMenuCheckboxItem>
          ))}
          {showEnvironmentOptions && (
            <OverlayMenuSubmenu title="Environment">
              <OverlayMenuSubmenuTrigger
                disabled={filtersDisabled}
                data-testid="filter-environment"
              >
                <span>Environment</span>
                <FilterSubmenuValue>{label}</FilterSubmenuValue>
              </OverlayMenuSubmenuTrigger>
              <DropdownMenuContent side="right" align="start" className="w-48">
                <DropdownMenuRadioGroup
                  value={value}
                  onValueChange={(selectedEnv) => {
                    for (let envFilter of envFilters) toggleFilter(envFilter);
                    if (selectedEnv !== "all") {
                      toggleFilter(selectedEnv);
                    }
                  }}
                >
                  <OverlayMenuRadioItem
                    value="all"
                    closeOnClick
                    data-testid="filter-environment-all"
                  >
                    All
                  </OverlayMenuRadioItem>
                  {ENVIRONMENT_FILTER_OPTIONS.map((item) => (
                    <OverlayMenuRadioItem
                      key={item.id}
                      value={item.id}
                      closeOnClick
                      data-testid={`filter-environment-${item.id}`}
                    >
                      <span className="flex items-center gap-2">
                        <SymbolIcon name={item.icon} size={16} className="text-muted-foreground" />
                        {item.label}
                      </span>
                    </OverlayMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </OverlayMenuSubmenu>
          )}
          {sort && (
            <>
              <MenuSeparator />
              <OverlayMenuSubmenu title="Sort By">
                <OverlayMenuSubmenuTrigger data-testid="filter-sort-by">
                  <span>Sort By</span>
                  <FilterSubmenuValue>
                    {FILTER_SORT_OPTIONS.find((item) => item.value === sort.value)?.label ??
                      "Last Updated"}
                  </FilterSubmenuValue>
                </OverlayMenuSubmenuTrigger>
                <DropdownMenuContent side="right" align="start" className="w-44">
                  <DropdownMenuRadioGroup
                    value={sort.value}
                    onValueChange={(selectedSort) => {
                      var option = FILTER_SORT_OPTIONS.find((item) => item.value === selectedSort);
                      if (option) sort.onChange(option.value);
                    }}
                  >
                    {FILTER_SORT_OPTIONS.map((item) => (
                      <OverlayMenuRadioItem
                        key={item.value}
                        value={item.value}
                        closeOnClick
                        data-testid={`filter-sort-by-${item.value}`}
                      >
                        {item.label}
                      </OverlayMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </OverlayMenuSubmenu>
            </>
          )}
          <MenuSeparator />
          <FilterMarkAllRead />
        </DropdownMenuContent>
      </DropdownMenu>
      {!open && (
        <CompactTooltipBaseUi id={id} place="top">
          Filter and Sort
        </CompactTooltipBaseUi>
      )}
    </>
  );
}
function FilterMarkAllRead() {
  var { hasUnread: hasUnread, markAllAsRead: markAllAsRead } = useUnreadConversations();
  return (
    <DropdownMenuItem
      disabled={!hasUnread}
      data-testid="filter-mark-all-read"
      onClick={() => {
        markAllAsRead();
      }}
    >
      Mark All as Read
    </DropdownMenuItem>
  );
}
export function SidebarDragOverlays({
  sortable: sortable,
  groups: groups,
  groupBy: groupBy,
  convGroupSortable: convGroupSortable,
  pinnedWorkspaceSortable: pinnedWorkspaceSortable,
  projects: projects,
  conversationGroups: conversationGroups,
  surface = "sidebar",
  dnd: dnd,
  draggedRowShowsChatIcon = false,
  subtitleContext: subtitleContext,
  renderGroupHeader: renderGroupHeader,
}) {
  var activeSortable = pinnedWorkspaceSortable?.isDragging ? pinnedWorkspaceSortable : sortable;
  return (
    <>
      {activeSortable.isDragging && activeSortable.draggedProjectId && (
        <div
          aria-hidden="true"
          style={activeSortable.getOverlayStyle()}
          className="surface-opaque pointer-events-none opacity-100 shadow-lg bg-sidebar border border-border rounded-lg overflow-hidden"
        >
          {(() => {
            var draggedProjectId = activeSortable.draggedProjectId,
              matchedGroup = groups.find((item) => item.id === draggedProjectId),
              label =
                activeSortable !== sortable
                  ? projects?.find((item) => item.project.id === draggedProjectId)
                  : undefined;
            return (label = matchedGroup?.label ?? label?.project.name)
              ? renderGroupHeader({
                  item: {
                    type: "header",
                    id: `header-${draggedProjectId}`,
                    label: label,
                    count: matchedGroup?.items.length ?? 0,
                    isCollapsed: true,
                  },
                  brandedProjectId: activeSortable.draggedProjectId,
                  projectId:
                    groupBy === "project" || activeSortable !== sortable
                      ? draggedProjectId
                      : undefined,
                })
              : null;
          })()}
        </div>
      )}
      {convGroupSortable.isDragging && convGroupSortable.draggedProjectId && (
        <div
          aria-hidden="true"
          style={convGroupSortable.getOverlayStyle()}
          className="surface-opaque pointer-events-none opacity-100 shadow-lg bg-sidebar border border-border rounded-lg overflow-hidden"
        >
          {(() => {
            var draggedProjectId = convGroupSortable.draggedProjectId,
              convGroupId = draggedProjectId.slice(10),
              convGroup = conversationGroups.find((item) => item.id === convGroupId);
            return convGroup ? (
              <ConversationGroupHeader
                item={{
                  type: "section-header",
                  id: `header-${draggedProjectId}`,
                  title: convGroup.name,
                  isCollapsible: true,
                  isCollapsed: true,
                  collapseId: draggedProjectId,
                }}
                onClick={() => {}}
                isMenuOpen={false}
                onMenuOpenChange={() => {}}
                surface={surface}
              />
            ) : null;
          })()}
        </div>
      )}
      {dnd.isDragging && dnd.draggedCascadeId && (
        <div
          aria-hidden="true"
          style={dnd.getOverlayStyle()}
          className="surface-opaque pointer-events-none overflow-hidden rounded-lg border border-border bg-sidebar shadow-lg"
        >
          <ConversationRow
            cascadeId={dnd.draggedCascadeId}
            variant="sidebar"
            subtitleContext={subtitleContext}
            isDragActive
            showChatIcon={draggedRowShowsChatIcon}
          />
        </div>
      )}
    </>
  );
}
export function SectionHoverReveal({ sectionKey: sectionKey, children: children }) {
  var c = React.useContext(SectionHoverRevealContext),
    isTouchInput = useIsTouchInput();
  sectionKey = sectionKey === "list-actions" ? c?.listActionsSectionKey : sectionKey;
  c = !c || isTouchInput || (!!sectionKey && c.activeSectionKeys.has(sectionKey));
  return (
    <span
      data-testid="section-hover-reveal"
      data-section-active={c}
      className={joinClassNames(
        "flex items-center gap-1 transition-opacity duration-100",
        c
          ? "opacity-100"
          : "opacity-0 group-hover/section-header:opacity-100 group-focus-within/section-header:opacity-100"
      )}
    >
      {children}
    </span>
  );
}
export function mergeResolvedProjectGroups(resolvedGroups, groups) {
  var set = new Set();
  resolvedGroups = resolvedGroups.map((item) => {
    var cascadeIds = item.items.map((item) => item.cascadeId),
      matchedGroup =
        groups.find((item2) => item2.id === item.id) ??
        groups.find(
          (item) => !set.has(item.id) && item.items.some((item) => cascadeIds.includes(item))
        );
    if (matchedGroup) {
      set.add(matchedGroup.id);
    }
    return {
      id: item.id,
      items: [...new Set([...cascadeIds, ...(matchedGroup?.items ?? [])])],
    };
  });
  var set2 = new Set(resolvedGroups.flatMap((item) => item.items));
  return [
    ...resolvedGroups,
    ...groups
      .filter(
        (item) =>
          !set.has(item.id) &&
          (item.items.length === 0 || item.items.some((item) => !set2.has(item)))
      )
      .map((item) => ({
        id: item.id,
        items: [...item.items],
      })),
  ];
}
export function getStalePinnedProjectIds(pinnedProjectIds, projects, current, availableBackends) {
  var map = new Map(projects.map((item) => [item.project.id, item]));
  for (let [projectId, projectEntry] of map)
    current.set(projectId, projectEntry.project.backendType);
  for (let [projectId, storedBackendType] of current) {
    projects = projectId;
    let backendType = storedBackendType;
    if (
      (backendType === 2 && !availableBackends.cloud) ||
      (backendType === 3 && !availableBackends.enterprise)
    ) {
      current.delete(projects);
    }
  }
  return pinnedProjectIds.filter((item) => {
    var projectEntry = map.get(item);
    return projectEntry ? !!projectEntry.project.archived : current.has(item);
  });
}
export function isRemoteConversation(item, isRemoteProject) {
  var projectId = item.summary.trajectoryMetadata?.projectId;
  return (
    !!item.summary.cloud ||
    !(!projectId || projectId === "outside-of-project" || !isRemoteProject(projectId))
  );
}
export function matchesSidecarTypeFilter(trajectory, includeAutomations, includePlugins) {
  var { isAutomation: isAutomation, isPlugin: isPlugin } = classifySidecarTrajectory(trajectory);
  return isAutomation ? includeAutomations : isPlugin ? includePlugins : true;
}
export function applyConversationFilters(conversations, filters, activeWorkspaceUri) {
  var filterFns = filters.flatMap((item) =>
    item.filterConversation ? [item.filterConversation] : []
  );
  return filterFns.length === 0
    ? conversations
    : conversations.filter((item) => {
        var filterContext = {
          workspaceUris: getTrajectoryWorkspaceUris(item.summary),
          activeWorkspaceUri: activeWorkspaceUri,
          lastModifiedTimeMs: getSummaryLastModifiedMs(item.summary),
        };
        return filterFns.every((item) => item(filterContext));
      });
}
export function filterConversationsByVisibleProjects(
  conversations,
  allProjectIds,
  visibleProjectIds
) {
  if (allProjectIds === visibleProjectIds) return conversations;
  var set = new Set(visibleProjectIds.map(asProjectId)),
    set2 = new Set(allProjectIds.map(asProjectId).filter((item) => !set.has(item)));
  return set2.size === 0
    ? conversations
    : conversations.filter((item) => {
        item = item.summary.trajectoryMetadata?.projectId;
        return !item || !set2.has(item);
      });
}
export function getConversationStatusGroup(summary, statusOverride, isUnread = false) {
  summary = statusOverride ?? getTrajectoryRunStatus(summary);
  return summary === "blocked"
    ? {
        id: "status-blocked",
        label: "Needs Input",
      }
    : summary === "in_progress"
      ? {
          id: "status-in-progress",
          label: "Running",
        }
      : isUnread
        ? {
            id: "status-unread",
            label: "Unread",
          }
        : {
            id: "status-idle",
            label: "Idle",
          };
}
export function formatProjectLabelWithAbfs(projectEntry, label, abfsInstanceByUri) {
  label = label || projectEntry?.project.name || "Unknown Project";
  if (!projectEntry || ABFS_SUFFIX_REGEX.test(label.trim())) return label;
  projectEntry = getProjectFolderUris(projectEntry.project);
  for (let folderUri of projectEntry) {
    projectEntry =
      abfsInstanceByUri?.get(folderUri) ??
      abfsInstanceByUri?.get(normalizeWorkspaceRootUri(folderUri));
    if (projectEntry !== undefined) return formatAbfsWorkspaceLabel(label, projectEntry);
    if (isAbfsWorkspace(folderUri))
      return formatAbfsWorkspaceLabel(label, getAbfsInstance(folderUri));
  }
  return label;
}
export function filterKnownProjectConversations(
  conversations,
  {
    knownProjectIds: knownProjectIds,
    loadedProjectIds: loadedProjectIds,
    isRegistryLoading: isRegistryLoading,
    keepUnknownLocalProjects = false,
  }
) {
  var allowUnknownLocalProjects =
    keepUnknownLocalProjects || (!isRegistryLoading && knownProjectIds.size === 0);
  return conversations.filter((item) => {
    var projectId = item.summary.trajectoryMetadata?.projectId;
    return item.summary.cloud
      ? !!projectId && loadedProjectIds.has(projectId)
      : allowUnknownLocalProjects || !projectId || projectId === "outside-of-project"
        ? true
        : knownProjectIds.has(projectId);
  });
}
export function buildConversationGroups(options) {
  var {
    groupBy: groupBy,
    visibleProjectIds: visibleProjectIds,
    scopedSummaries: scopedSummaries,
    sidebarSections: sidebarSections,
    projects: projects,
    sortBy: sortBy,
    hasActiveFilters: hasActiveFilters,
    repoInfos: repoInfos,
    isArchivedOnly = false,
    battleStatusGroups: battleStatusGroups,
    abfsInstanceByUri: abfsInstanceByUri,
    unreadConversationIds: unreadConversationIds,
    sidebarRedesign = false,
  } = options;
  options = [];
  if (groupBy === "project" || groupBy === "repo") {
    var u = new Set();
    for (var v of visibleProjectIds) u.add(v);
    for (var w of projects) u.add(w.project.id);
    for (var x of sidebarSections) {
      if ((options = x.id ?? x.uri) && options !== "outside-of-project") u.add(options);
    }
    let map = new Map();
    options = new Map();
    x = new Map();
    let map2 = new Map();
    for (var y of scopedSummaries) {
      v = y.summary.trajectoryMetadata?.projectId;
      if (!v || v === "outside-of-project") continue;
      if (!u.has(v)) {
        v = getTrajectoryWorkspaceUris(y.summary).at(0);
        if (!v) continue;
        if ((w = x.get(v))) {
          w.push(y.cascadeId);
        } else {
          x.set(v, [y.cascadeId]);
        }
        if (sortBy === "last_updated" || sortBy === "last_user_prompt") {
          w =
            sortBy === "last_user_prompt"
              ? (getLastUserInputTimeMs(y.summary) ?? 0)
              : (getSummaryLastModifiedMs(y.summary) ?? 0);
          var lastUpdated = map2.get(v) ?? 0;
          if (w > lastUpdated) {
            map2.set(v, w);
          }
        }
        continue;
      }
      if ((w = map.get(v))) {
        w.push(y.cascadeId);
      } else {
        map.set(v, [y.cascadeId]);
      }
      if (!(groupBy !== "repo" || (sortBy !== "last_updated" && sortBy !== "last_user_prompt"))) {
        w =
          sortBy === "last_user_prompt"
            ? (getLastUserInputTimeMs(y.summary) ?? 0)
            : (getSummaryLastModifiedMs(y.summary) ?? 0);
        lastUpdated = options.get(v) ?? 0;
        if (w > lastUpdated) {
          options.set(v, w);
        }
      }
    }
    let map3 = new Map(projects.map((item) => [item.project.id, item]));
    v = visibleProjectIds.filter((item) => !map3.get(item)?.project.coordinator);
    if (groupBy === "project")
      options = v.map((id) => {
        var sidebarSection = sidebarSections.find((item) => item.id === id || item.uri === id);
        return {
          id: id,
          label: formatProjectLabelWithAbfs(map3.get(id), sidebarSection?.label, abfsInstanceByUri),
          items: map.get(id) ?? [],
        };
      });
    else {
      y = [];
      u = new Map();
      let map2 = new Map();
      w = (id, projectEntry) => {
        if (
          projectEntry &&
          (projectEntry?.project.backendType !== 2 || projectEntry.isPlaceholder) &&
          !projectEntry.project.archived
        ) {
          var canonicalRepoKey = getCanonicalRepoKey(
            getProjectGithubRepos(projectEntry.project, repoInfos)
          );
          if (canonicalRepoKey && !map2.has(canonicalRepoKey)) {
            var sidebarSection = sidebarSections.find((item) => item.id === id || item.uri === id);
            map2.set(canonicalRepoKey, {
              id: id,
              label: formatProjectLabelWithAbfs(
                projectEntry,
                sidebarSection?.label,
                abfsInstanceByUri
              ),
            });
          }
        }
      };
      for (var label of v) {
        lastUpdated = label;
        w(lastUpdated, map3.get(lastUpdated));
      }
      if (
        (isArchivedOnly ||
          (scopedSummaries.length > 0 &&
            scopedSummaries.every((item) => !!item.summary.annotations?.archived))) &&
        !hasActiveFilters
      )
        for (var hasLocalPrimary of projects) {
          if (!hasLocalPrimary.project.coordinator) w(hasLocalPrimary.project.id, hasLocalPrimary);
        }
      for (var B of v) {
        let primaryProjectId = B;
        label = sidebarSections.find(
          (item) => item.id === primaryProjectId || item.uri === primaryProjectId
        );
        v = map3.get(primaryProjectId);
        label = formatProjectLabelWithAbfs(v, label?.label, abfsInstanceByUri);
        var D =
          (hasLocalPrimary = !(v?.project.backendType === 2 && !v.isPlaceholder)) &&
          !!v?.project.archived;
        v = getCanonicalRepoKey(getProjectGithubRepos(v?.project, repoInfos));
        w = map.get(primaryProjectId) ?? [];
        lastUpdated = options.get(primaryProjectId) ?? 0;
        let primaryRepoProject = v ? map2.get(v) : undefined;
        D =
          D ||
          (hasLocalPrimary && !(!primaryRepoProject || primaryRepoProject.id === primaryProjectId));
        if (v && !D) {
          if ((D = u.get(v))) {
            D.items.push(...w);
            D.lastUpdated = Math.max(D.lastUpdated, lastUpdated);
            if (hasLocalPrimary && !D.hasLocalPrimary) {
              D.primaryProjectId = primaryProjectId;
              D.label = label;
              D.hasLocalPrimary = true;
            }
            continue;
          }
          label = {
            primaryProjectId:
              !hasLocalPrimary && primaryRepoProject ? primaryRepoProject.id : primaryProjectId,
            label: !hasLocalPrimary && primaryRepoProject ? primaryRepoProject.label : label,
            hasLocalPrimary: hasLocalPrimary || !!primaryRepoProject,
            lastUpdated: lastUpdated,
            items: [...w],
          };
          u.set(v, label);
          y.push(label);
        } else
          y.push({
            primaryProjectId: primaryProjectId,
            label: label,
            hasLocalPrimary: hasLocalPrimary,
            lastUpdated: lastUpdated,
            items: [...w],
          });
      }
      if (sortBy === "last_updated" || sortBy === "last_user_prompt") {
        y.sort((groupA, groupB) =>
          groupA.lastUpdated !== groupB.lastUpdated
            ? groupB.lastUpdated - groupA.lastUpdated
            : groupA.label.localeCompare(groupB.label)
        );
      } else {
        y.sort((groupA, groupB) => groupA.label.localeCompare(groupB.label));
      }
      options = y.map((item) => ({
        id: item.primaryProjectId,
        label: item.label,
        items: item.items,
      }));
    }
    if (x.size > 0) {
      B = Array.from(x.entries()).map(([id, items]) => {
        var label = getWorkspaceDisplayName(id) || id,
          abfsInstance =
            abfsInstanceByUri?.get(id) ??
            abfsInstanceByUri?.get(normalizeWorkspaceRootUri(id)) ??
            (isAbfsWorkspace(id) ? getAbfsInstance(id) : undefined);
        label =
          abfsInstance && !ABFS_SUFFIX_REGEX.test(label)
            ? formatAbfsWorkspaceLabel(label, abfsInstance)
            : label;
        return {
          id: id,
          label: label,
          sortLabel: label,
          items: items,
          lastUpdated: map2.get(id) ?? 0,
        };
      });
      if (sortBy === "last_updated" || sortBy === "last_user_prompt") {
        B.sort((groupA, groupB) =>
          groupA.lastUpdated !== groupB.lastUpdated
            ? groupB.lastUpdated - groupA.lastUpdated
            : groupA.sortLabel.localeCompare(groupB.sortLabel)
        );
      } else {
        B.sort((groupA, groupB) => groupA.sortLabel.localeCompare(groupB.sortLabel));
      }
      options.push(
        ...B.map(({ id: id, label: label, items: items }) => ({
          id: id,
          label: label,
          items: items,
        }))
      );
    }
  } else if (groupBy === "location") {
    let set = new Set(
        projects
          .filter((item) => item?.project.backendType === 2 && !item.isPlaceholder)
          .map((item) => item.project.id)
      ),
      items = [],
      items2 = [];
    scopedSummaries.forEach((item) => {
      (isRemoteConversation(item, (projectId) => set.has(projectId)) ? items2 : items).push(
        item.cascadeId
      );
    });
    options = [
      {
        id: "location-local",
        label: "This Computer",
        items: items,
        icon: <SymbolIcon name="monitor" size={16} className="text-muted-foreground" />,
      },
      {
        id: "location-cloud",
        label: "Remote",
        items: items2,
        icon: <SymbolIcon name="cloud" size={16} className="text-muted-foreground" />,
      },
    ].filter((item) => item.items.length > 0);
  } else if (groupBy === "status") {
    let itemsByStatus = {
      "status-blocked": [],
      "status-in-progress": [],
      ["status-unread"]: [],
      "status-idle": [],
    };
    scopedSummaries.forEach((item) => {
      itemsByStatus[
        getConversationStatusGroup(
          item.summary,
          battleStatusGroups?.[item.cascadeId],
          !!unreadConversationIds?.[item.cascadeId]
        ).id
      ].push(item.cascadeId);
    });
    options = [
      {
        id: "status-blocked",
        label: sidebarRedesign ? "Needs Input" : "Blocked",
        items: itemsByStatus["status-blocked"],
        icon: <SymbolIcon name="error" size={16} className="text-muted-foreground" />,
      },
      {
        id: "status-in-progress",
        label: sidebarRedesign ? "Running" : "In Progress",
        items: itemsByStatus["status-in-progress"],
        icon: <SymbolIcon name="schedule" size={16} className="text-muted-foreground" />,
      },
      {
        id: "status-unread",
        label: "Unread",
        items: itemsByStatus["status-unread"],
        icon: <SymbolIcon name="mark_chat_unread" size={16} className="text-muted-foreground" />,
      },
      {
        id: "status-idle",
        label: "Idle",
        items: itemsByStatus["status-idle"],
        icon: <SymbolIcon name="check_circle" size={16} className="text-muted-foreground" />,
      },
    ].filter((item) => item.items.length > 0);
  } else if (groupBy === "none") options = [];
  return hasActiveFilters ? options.filter((item) => item.items.length > 0) : options;
}
export function getPinnedFolderSectionId(folderId) {
  return `pinned-folder:${folderId}`;
}
function measureSidebarDropSections(container) {
  var map = new Map(),
    getOrCreateSection = (sectionId) => {
      var sectionData = map.get(sectionId);
      if (!sectionData) {
        sectionData = {
          isCollapsed: false,
          mountedRowTops: [],
          mountedRowBottoms: [],
          mountedRows: [],
        };
        map.set(sectionId, sectionData);
      }
      return sectionData;
    };
  container.querySelectorAll("[data-sidebar-section-drop-id]").forEach((item) => {
    var section = item.getAttribute("data-sidebar-section-drop-id");
    if (section) {
      var boundingClientRect = item.getBoundingClientRect();
      if (boundingClientRect.width !== 0 || boundingClientRect.height !== 0) {
        item = item.getAttribute("data-sidebar-section-collapsed") === "true";
        section = getOrCreateSection(section);
        if (section.headerRect)
          section.bodyTop = Math.min(
            section.bodyTop ?? boundingClientRect.top,
            boundingClientRect.top
          );
        else
          section.ownHeader = {
            top: boundingClientRect.top,
            bottom: boundingClientRect.bottom,
          };
        section.headerRect = section.headerRect
          ? {
              top: Math.min(section.headerRect.top, boundingClientRect.top),
              bottom: Math.max(section.headerRect.bottom, boundingClientRect.bottom),
            }
          : {
              top: boundingClientRect.top,
              bottom: boundingClientRect.bottom,
            };
        if (item) section.isCollapsed = true;
      }
    }
  });
  container = container.querySelectorAll("[data-sidebar-row-id][data-sidebar-section-id]");
  container.forEach((item) => {
    var cascadeId = item.getAttribute("data-sidebar-row-id"),
      section = item.getAttribute("data-sidebar-section-id");
    if (
      cascadeId &&
      section &&
      ((item = item.getBoundingClientRect()), item.width !== 0 || item.height !== 0)
    ) {
      section = getOrCreateSection(section);
      section.mountedRowTops.push(item.top);
      section.mountedRowBottoms.push(item.bottom);
      section.mountedRows.push({
        cascadeId: cascadeId,
        top: item.top,
        bottom: item.bottom,
      });
    }
  });
  container.forEach((item) => {
    var folderSection = item.getAttribute("data-sidebar-row-folder-id");
    folderSection = folderSection ? map.get(folderSection) : undefined;
    if (folderSection?.headerRect && folderSection.ownHeader) {
      item = item.getBoundingClientRect();
      if (
        !(
          item.top >= Math.min(folderSection.bodyTop ?? Infinity, ...folderSection.mountedRowTops)
        ) &&
        item.bottom > folderSection.headerRect.bottom
      ) {
        folderSection.folderHeader ?? (folderSection.folderHeader = folderSection.ownHeader);
        folderSection.headerRect = {
          top: Math.max(folderSection.headerRect.top, item.bottom),
          bottom: Math.max(folderSection.headerRect.bottom, item.bottom),
        };
      }
    }
  });
  var sections = [];
  map.forEach((item, sectionId) => {
    var hasMountedRows = item.mountedRowTops.length > 0;
    if (item.headerRect || hasMountedRows) {
      item.mountedRows.sort((rowA, rowB) => rowA.top - rowB.top);
      var minRowTop = hasMountedRows ? Math.min(...item.mountedRowTops) : 0,
        maxRowBottom = hasMountedRows ? Math.max(...item.mountedRowBottoms) : 0;
      sections.push({
        sectionId: sectionId,
        top: item.headerRect
          ? hasMountedRows
            ? Math.min(item.headerRect.top, minRowTop)
            : item.headerRect.top
          : minRowTop,
        bottom: item.headerRect ? Math.max(item.headerRect.bottom, maxRowBottom) : maxRowBottom,
        sectionRowsTop: hasMountedRows ? minRowTop : item.headerRect.bottom,
        isCollapsed: item.isCollapsed,
        mountedRows: item.mountedRows,
        ...(item.folderHeader && {
          folderHeader: item.folderHeader,
        }),
      });
    }
  });
  sections.sort((sectionA, sectionB) => sectionA.top - sectionB.top);
  return sections;
}
function hasPinnedFolderSections(sectionRowMap) {
  return Object.keys(sectionRowMap).some((item) => item.startsWith(getPinnedFolderSectionId("")));
}
function findDropSectionAtY(current, currentY, preferSmallest = true) {
  var matchedSection;
  for (let section of current) {
    if (
      currentY >= section.top &&
      currentY <= section.bottom &&
      (!matchedSection ||
        (preferSmallest &&
          section.bottom - section.top < matchedSection.bottom - matchedSection.top))
    )
      matchedSection = section;
  }
  return matchedSection;
}
function resolveSidebarDropTarget(
  currentY,
  targetSectionId,
  targetIndexInSection,
  draggedCascadeId,
  slotHeight,
  current,
  sectionRowMap,
  homeMainSectionId
) {
  if (current.length === 0)
    return {
      targetSectionId: targetSectionId,
      targetIndexInSection: targetIndexInSection,
    };
  if (
    (targetIndexInSection = current.find(
      (item) => item.sectionId === targetSectionId
    )?.folderHeader) &&
    currentY >= targetIndexInSection.top &&
    currentY <= targetIndexInSection.bottom
  )
    return {
      targetSectionId: targetSectionId,
      targetIndexInSection: 0,
    };
  var hasPinnedFolders = hasPinnedFolderSections(sectionRowMap);
  targetIndexInSection = findDropSectionAtY(current, currentY, hasPinnedFolders) ?? null;
  var prevSection = null;
  for (let p = 0; !targetIndexInSection && p < current.length - 1; p++) {
    var section = current[p];
    if (!hasPinnedFolders || !prevSection || section.bottom > prevSection.bottom)
      prevSection = section;
    section = current[p + 1];
    if (currentY > prevSection.bottom && currentY < section.top) {
      targetIndexInSection =
        Math.abs(currentY - prevSection.bottom) <= Math.abs(section.top - currentY)
          ? prevSection
          : section;
    }
  }
  targetIndexInSection ||= currentY < current[0].top ? current[0] : current[current.length - 1];
  if (
    targetSectionId === "pinned" &&
    sectionRowMap[getPinnedFolderSectionId(targetIndexInSection.sectionId)]
  )
    targetIndexInSection =
      current.find((item) => item.sectionId === "pinned") ?? targetIndexInSection;
  else if (
    targetIndexInSection.sectionId !== targetSectionId &&
    sectionRowMap[getPinnedFolderSectionId(targetIndexInSection.sectionId)]
  )
    return {
      targetSectionId: "pinned",
      targetIndexInSection: (sectionRowMap.pinned ?? []).filter((item) => item !== draggedCascadeId)
        .length,
    };
  if (normalizeSidebarSectionId(targetIndexInSection.sectionId) === "main-section-header") {
    let targetSectionId2 =
      homeMainSectionId ??
      (normalizeSidebarSectionId(targetSectionId) === "main-section-header"
        ? targetSectionId
        : targetIndexInSection.sectionId);
    if (
      targetIndexInSection.sectionId !== targetSectionId2 &&
      ((targetIndexInSection = current.find((item) => item.sectionId === targetSectionId2)),
      !targetIndexInSection)
    )
      return {
        targetSectionId: targetSectionId2,
        targetIndexInSection: 0,
      };
  }
  if (targetIndexInSection.isCollapsed)
    return {
      targetSectionId: targetIndexInSection.sectionId,
      targetIndexInSection: 0,
    };
  current = (sectionRowMap[targetIndexInSection.sectionId] ?? []).filter(
    (item) => item !== draggedCascadeId
  );
  sectionRowMap = current.length;
  homeMainSectionId = (targetIndexInSection.mountedRows ?? []).filter(
    (item) => item.cascadeId !== draggedCascadeId
  );
  if (homeMainSectionId.length > 0) {
    if (currentY <= targetIndexInSection.top)
      return {
        targetSectionId: targetIndexInSection.sectionId,
        targetIndexInSection: 0,
      };
    for (let row of homeMainSectionId)
      if (
        currentY < (row.top + row.bottom) / 2 &&
        ((slotHeight = current.indexOf(row.cascadeId)), slotHeight !== -1)
      )
        return {
          targetSectionId: targetIndexInSection.sectionId,
          targetIndexInSection: slotHeight,
        };
    currentY = current.indexOf(homeMainSectionId[homeMainSectionId.length - 1].cascadeId);
    return {
      targetSectionId: targetIndexInSection.sectionId,
      targetIndexInSection: currentY === -1 ? sectionRowMap : Math.min(currentY + 1, sectionRowMap),
    };
  }
  return {
    targetSectionId: targetIndexInSection.sectionId,
    targetIndexInSection: Math.max(
      0,
      Math.min(
        Math.floor((currentY - targetIndexInSection.sectionRowsTop) / Math.max(1, slotHeight)),
        sectionRowMap
      )
    ),
  };
}
function isTopLevelSidebarSection(sectionId, isStatusSections) {
  return (
    sectionId === "section-coordinator" ||
    sectionId === "pinned" ||
    sectionId.startsWith("convgroup:") ||
    sectionId === "standalone" ||
    sectionId === "main-section-header" ||
    sectionId === "all" ||
    (isStatusSections && sectionId.startsWith("status-"))
  );
}
function isSectionHeaderItem(item, targetSectionId) {
  return (
    (item.type === "section-header" || item.type === "header") &&
    ((item.type === "section-header" &&
      (item.collapseId === targetSectionId ||
        (targetSectionId === "all" && item.collapseId === "main-section-header"))) ||
      item.id === `header-${targetSectionId}` ||
      item.id === `section-${targetSectionId}`)
  );
}
export function applyDragPreviewToFlatItems(flatItems, dragState, isStatusSections = false) {
  if (!dragState) return flatItems;
  var draggedCascadeId = dragState.draggedCascadeId,
    targetSectionId = dragState.targetSectionId;
  dragState = dragState.targetIndexInSection;
  var draggedRow = flatItems.find(
    (item) => item.type === "row" && item.cascadeId === draggedCascadeId
  );
  if (!draggedRow) return flatItems;
  flatItems = flatItems.filter(
    (item) => !(item.type === "row" && item.cascadeId === draggedCascadeId)
  );
  var groupId = draggedRow.groupId;
  if (
    groupId &&
    groupId !== targetSectionId &&
    !flatItems.some(
      (item) => item.type === "row" && [item.groupId, item.folderId].includes(groupId)
    )
  ) {
    var index = flatItems.findIndex((item) => isSectionHeaderItem(item, groupId));
    if (index !== -1) {
      var headerItem = flatItems[index];
      if (!("isCollapsed" in headerItem && headerItem.isCollapsed)) {
        flatItems.splice(index + 1, 0, {
          type: "empty-placeholder",
          id: `empty-placeholder-${groupId}`,
          groupId: groupId,
          label:
            groupId === "pinned"
              ? "No pinned conversations"
              : groupId.startsWith("convgroup:")
                ? "Drop to add to group"
                : "No conversations yet",
          isIndented: !isTopLevelSidebarSection(groupId, isStatusSections),
        });
      }
    }
  }
  if (
    dragState == null ||
    !flatItems.some(
      (item) =>
        isSectionHeaderItem(item, targetSectionId) ||
        (item.type === "row" && item.groupId === targetSectionId)
    )
  )
    return flatItems;
  flatItems = flatItems.filter(
    (item) =>
      !(
        item.type === "empty-placeholder" &&
        (item.groupId === targetSectionId ||
          item.id === `empty-placeholder-${targetSectionId}` ||
          (normalizeSidebarSectionId(targetSectionId) === "main-section-header" &&
            (item.groupId === "main-section-header" ||
              item.id === "empty-placeholder-main-section-header")))
      )
  );
  index = flatItems.findIndex((item) => isSectionHeaderItem(item, targetSectionId));
  if (
    index !== -1 &&
    ((headerItem = flatItems[index]), "isCollapsed" in headerItem && headerItem.isCollapsed)
  )
    return flatItems;
  var targetRowIndices = [];
  flatItems.forEach((item, index) => {
    if (item.type === "row" && item.groupId === targetSectionId) {
      targetRowIndices.push(index);
    }
  });
  isStatusSections = {
    ...draggedRow,
    groupId: targetSectionId,
    isIndented: !isTopLevelSidebarSection(targetSectionId, isStatusSections),
  };
  draggedRow =
    groupId !== targetSectionId &&
    targetRowIndices.length > 0 &&
    flatItems.some((item) => item.type === "show-more" && item.groupId === targetSectionId);
  if (targetRowIndices.length > 0) {
    if (draggedRow) {
      dragState = targetRowIndices[Math.max(0, Math.min(dragState, targetRowIndices.length - 1))];
      flatItems.splice(targetRowIndices[targetRowIndices.length - 1], 1);
      flatItems.splice(dragState, 0, isStatusSections);
    } else {
      if (dragState <= 0) {
        flatItems.splice(targetRowIndices[0], 0, isStatusSections);
      } else {
        if (dragState >= targetRowIndices.length) {
          flatItems.splice(targetRowIndices[targetRowIndices.length - 1] + 1, 0, isStatusSections);
        } else {
          flatItems.splice(targetRowIndices[dragState], 0, isStatusSections);
        }
      }
    }
  } else {
    if (index !== -1) {
      flatItems.splice(index + 1, 0, isStatusSections);
    }
  }
  return flatItems;
}
export function getPaneSplitDropTarget(clientX, clientY) {
  var paneElement = findElementAtPoint("[data-pane-id]", clientX, clientY),
    paneId = paneElement?.dataset.paneId;
  if (paneElement && paneId) {
    paneElement = paneElement.getBoundingClientRect();
    clientX -= paneElement.left + paneElement.width / 2;
    clientY -= paneElement.top + paneElement.height / 2;
    paneId = {
      paneId: paneId,
      direction:
        Math.abs(clientX) / (paneElement.width / 2) > Math.abs(clientY) / (paneElement.height / 2)
          ? clientX > 0
            ? "right"
            : "left"
          : clientY > 0
            ? "bottom"
            : "top",
    };
  } else {
    paneId = null;
  }
  return paneId;
}
export function getSplitDropOverlayRect(containerRef, direction) {
  switch (direction) {
    case "top":
      return {
        top: 0,
        left: 0,
        width: containerRef.width,
        height: Math.floor(containerRef.height / 2),
      };
    case "bottom":
      return {
        top: Math.floor(containerRef.height / 2),
        left: 0,
        width: containerRef.width,
        height: Math.floor(containerRef.height / 2),
      };
    case "left":
      return {
        top: 0,
        left: 0,
        width: Math.floor(containerRef.width / 2),
        height: containerRef.height,
      };
    case "right":
      return {
        top: 0,
        left: Math.floor(containerRef.width / 2),
        width: Math.floor(containerRef.width / 2),
        height: containerRef.height,
      };
  }
}
export function useSidebarSplitDropZone() {
  var dispatch = useDispatch(),
    store = useStore(),
    logDragEvent = useLogDragEvent();
  return React.useMemo(
    () => ({
      getTarget: (cascadeId, clientX, clientY) => {
        clientX = getPaneSplitDropTarget(clientX, clientY);
        if (!clientX) return null;
        clientY = store.getState().multiConvoLayout?.rootNode;
        return findLayoutPaneByCascadeId(clientY, cascadeId)?.id === clientX.paneId
          ? null
          : {
              ...clientX,
              cascadeId: cascadeId,
            };
      },
      commit: (target) => {
        logDragEvent(analyticsEvents.CONVO_SPLIT, "sidebar_chat_drop");
        dispatch(
          splitPane({
            targetPaneId: target.paneId,
            cascadeId: target.cascadeId,
            direction: target.direction,
          })
        );
      },
    }),
    [dispatch, store, logDragEvent]
  );
}
export function useSidebarConversationDnd({
  rowIds: rowIds,
  sectionRowMap: sectionRowMap,
  onDrop: onDrop,
  dropZone: dropZone,
  isInReorderZone: isInReorderZone,
  onHoverCollapsedSection: onHoverCollapsedSection,
  isSectionOrderable: isSectionOrderable,
  getHomeMainSectionId: getHomeMainSectionId,
}) {
  var ref = React.useRef(sectionRowMap);
  React.useEffect(() => {
    ref.current = sectionRowMap;
  }, [sectionRowMap]);
  var ref2 = React.useRef(getHomeMainSectionId);
  React.useEffect(() => {
    ref2.current = getHomeMainSectionId;
  }, [getHomeMainSectionId]);
  var ref3 = React.useRef(null),
    sectionIdRef = React.useRef(null),
    clearHoverTimer = React.useCallback(() => {
      if (ref3.current !== null) {
        clearTimeout(ref3.current);
        ref3.current = null;
      }
      sectionIdRef.current = null;
    }, []),
    ref4 = React.useRef([]),
    ref5 = React.useRef(null),
    ref6 = React.useRef(() => {}),
    handleScroll = React.useCallback(() => {
      var scrollContainer = ref5.current;
      if (scrollContainer) {
        ref4.current = measureSidebarDropSections(scrollContainer);
        ref6.current((prevState) => {
          if (!prevState?.locked) return prevState;
          var sidebarDropTarget = resolveSidebarDropTarget(
            prevState.currentY,
            prevState.sourceSectionId,
            prevState.sourceIndexInSection,
            prevState.draggedCascadeId,
            prevState.slotHeight,
            ref4.current,
            ref.current,
            ref2.current?.(prevState.draggedCascadeId)
          );
          return {
            ...prevState,
            targetSectionId: sidebarDropTarget.targetSectionId,
            targetIndexInSection: sidebarDropTarget.targetIndexInSection,
          };
        });
      }
    }, []);
  React.useEffect(
    () => () => {
      if (ref7.current !== null) {
        cancelAnimationFrame(ref7.current);
        ref7.current = null;
      }
      ref5.current?.removeEventListener("scroll", handleScroll);
      clearHoverTimer();
    },
    [clearHoverTimer, handleScroll]
  );
  var ref8 = React.useRef(0),
    ref7 = React.useRef(null),
    ref9 = React.useRef(null),
    currentRef = React.useRef(() => {}),
    rowElementsRef = React.useRef(new Map()),
    setRowRef = React.useCallback(
      (itemId) => (element) => {
        if (element) {
          rowElementsRef.current.set(itemId, element);
        } else {
          rowElementsRef.current.delete(itemId);
        }
      },
      []
    );
  rowIds = usePointerDragReorder({
    items: rowIds,
    onReorder: (reorderResult) => {
      if (reorderResult.kind === "split") {
        dropZone?.commit(reorderResult.target);
      } else {
        onDrop(reorderResult.resolution);
      }
    },
    getCoord: (event) => event.clientY,
    use2dThreshold: true,
    beginDrag: ({ itemId: itemId, startCoord: startCoord, startX: startX, event: event }) => {
      var row = rowElementsRef.current.get(itemId),
        sourceSectionId = event.target,
        scrollContainerTop =
          row?.closest?.("[data-sidebar-scroll-container]") ??
          sourceSectionId?.closest?.("[data-sidebar-scroll-container]") ??
          row?.closest?.(".overflow-y-auto") ??
          sourceSectionId?.closest?.(".overflow-y-auto") ??
          null;
      ref5.current?.removeEventListener("scroll", handleScroll);
      ref5.current = scrollContainerTop;
      scrollContainerTop?.addEventListener("scroll", handleScroll, {
        passive: true,
      });
      sourceSectionId =
        row?.getAttribute("data-sidebar-section-id") ||
        (Object.entries(sectionRowMap).find(([, sectionRowIds]) =>
          sectionRowIds.includes(itemId)
        )?.[0] ??
          "");
      row = row?.getBoundingClientRect();
      var height = row?.height ?? 33,
        scrollContainerBottom = scrollContainerTop
          ? measureSidebarDropSections(scrollContainerTop)
          : [];
      ref4.current = scrollContainerBottom;
      scrollContainerBottom = scrollContainerTop?.getBoundingClientRect();
      scrollContainerTop = scrollContainerBottom?.top ?? 0;
      scrollContainerBottom = scrollContainerBottom?.bottom ?? window.innerHeight;
      var sourceIndexInSection = Math.max(
          0,
          (sectionRowMap[sourceSectionId] ?? []).indexOf(itemId)
        ),
        { dropTarget: dropTarget, locked: locked } = updateDragLockState(
          {
            locked: true,
            lockChangedAt: null,
          },
          dropZone?.getTarget(itemId, event.clientX, event.clientY) ?? null,
          isInReorderZone?.(event.clientX, event.clientY) ?? true
        );
      return {
        draggedCascadeId: itemId,
        sourceSectionId: sourceSectionId,
        sourceIndexInSection: sourceIndexInSection,
        targetSectionId: sourceSectionId,
        targetIndexInSection: sourceIndexInSection,
        currentY: event.clientY,
        currentX: event.clientX,
        slotHeight: height,
        clickOffset: row ? startCoord - row.top : 0,
        grabOffsetX: row ? startX - row.left : 0,
        cardWidth: row?.width ?? 0,
        cardLeft: row?.left ?? 0,
        locked: locked,
        lockChangedAt: null,
        dropTarget: dropTarget,
        scrollContainerTop: scrollContainerTop,
        scrollContainerBottom: scrollContainerBottom,
      };
    },
    updateDrag: (state, currentY, event) => {
      var {
          dropTarget: dropTarget,
          locked: locked,
          lockChangedAt: lockChangedAt,
        } = updateDragLockState(
          state,
          dropZone?.getTarget(state.draggedCascadeId, event.clientX, event.clientY) ?? null,
          isInReorderZone?.(event.clientX, event.clientY) ?? true
        ),
        targetSectionId = ref5.current;
      if (targetSectionId && locked) {
        var targetIndexInSection = ref9.current ?? targetSectionId.getBoundingClientRect();
        ref9.current = targetIndexInSection;
        ref8.current =
          currentY < targetIndexInSection.top + 30
            ? -5
            : currentY > targetIndexInSection.bottom - 30
              ? 5
              : 0;
        if (ref8.current !== 0 && ref7.current === null) {
          currentRef.current(targetSectionId);
        }
      } else ref8.current = 0;
      if (targetSectionId) {
        ref4.current = measureSidebarDropSections(targetSectionId);
      }
      targetSectionId = state.sourceSectionId;
      targetIndexInSection = state.sourceIndexInSection;
      if (locked) {
        targetIndexInSection = resolveSidebarDropTarget(
          currentY,
          state.sourceSectionId,
          state.sourceIndexInSection,
          state.draggedCascadeId,
          state.slotHeight,
          ref4.current,
          sectionRowMap,
          getHomeMainSectionId?.(state.draggedCascadeId)
        );
        targetSectionId = targetIndexInSection.targetSectionId;
        targetIndexInSection = targetIndexInSection.targetIndexInSection;
        let dropSectionAtY = findDropSectionAtY(
          ref4.current,
          currentY,
          hasPinnedFolderSections(sectionRowMap)
        );
        if (
          !dropSectionAtY?.isCollapsed ||
          (dropSectionAtY.sectionId !== targetSectionId &&
            normalizeSidebarSectionId(dropSectionAtY.sectionId) !== "main-section-header")
        ) {
          clearHoverTimer();
        } else {
          if (sectionIdRef.current !== dropSectionAtY.sectionId) {
            clearHoverTimer();
            sectionIdRef.current = dropSectionAtY.sectionId;
            ref3.current = setTimeout(() => {
              onHoverCollapsedSection?.(dropSectionAtY.sectionId, state.sourceSectionId);
            }, 400);
          }
        }
      } else clearHoverTimer();
      return {
        ...state,
        currentY: currentY,
        currentX: event.clientX,
        locked: locked,
        lockChangedAt: lockChangedAt,
        dropTarget: dropTarget,
        targetSectionId: targetSectionId,
        targetIndexInSection: targetIndexInSection,
      };
    },
    getReorder: (state) => {
      if (state.dropTarget)
        return {
          kind: "split",
          target: state.dropTarget,
        };
      var cascadeId = state.draggedCascadeId,
        sourceSectionId = state.sourceSectionId,
        targetSectionId = state.targetSectionId,
        targetIndexInSection = state.targetIndexInSection,
        targetSectionRowIds = state.sourceIndexInSection,
        isOrderable = isSectionOrderable(targetSectionId);
      state = targetSectionId === sourceSectionId;
      return !state || (isOrderable && targetIndexInSection !== targetSectionRowIds)
        ? ((targetSectionRowIds = (sectionRowMap[targetSectionId] ?? []).filter(
            (item) => item !== cascadeId
          )),
          (targetIndexInSection = Math.max(
            0,
            Math.min(targetIndexInSection, targetSectionRowIds.length)
          )),
          (targetSectionRowIds = [...targetSectionRowIds]),
          targetSectionRowIds.splice(targetIndexInSection, 0, cascadeId),
          state
            ? {
                kind: "sidebar",
                resolution: {
                  kind: "reorder",
                  sectionId: targetSectionId,
                  cascadeId: cascadeId,
                  targetIndexInSection: targetIndexInSection,
                  targetSectionRowIds: targetSectionRowIds,
                },
              }
            : {
                kind: "sidebar",
                resolution: {
                  kind: "move",
                  sourceSectionId: sourceSectionId,
                  targetSectionId: targetSectionId,
                  cascadeId: cascadeId,
                  targetIndexInSection: targetIndexInSection,
                  targetSectionRowIds: targetSectionRowIds,
                },
              })
        : null;
    },
    onDragEnd: () => {
      if (ref7.current !== null) {
        cancelAnimationFrame(ref7.current);
        ref7.current = null;
      }
      handleScroll();
      ref5.current?.removeEventListener("scroll", handleScroll);
      clearHoverTimer();
      ref8.current = 0;
      ref9.current = null;
    },
  });
  var dragState = rowIds.dragState,
    setDragState = rowIds.setDragState,
    onPointerDown = rowIds.onPointerDown;
  React.useEffect(() => {
    ref6.current = setDragState;
  }, [setDragState]);
  var current = React.useCallback((scrollContainer) => {
    if (ref7.current === null) {
      var stepScroll = () => {
        if (ref8.current === 0) ref7.current = null;
        else {
          var scrollTop = scrollContainer.scrollTop;
          scrollContainer.scrollTop += ref8.current;
          if (scrollContainer.scrollTop === scrollTop) {
            ref7.current = null;
          } else {
            ref7.current = requestAnimationFrame(stepScroll);
          }
        }
      };
      ref7.current = requestAnimationFrame(stepScroll);
    }
  }, []);
  React.useEffect(() => {
    currentRef.current = current;
  }, [current]);
  rowIds = React.useCallback(
    (itemId) => ({
      ref: setRowRef(itemId),
      style: {},
      onPointerDown: (event) => {
        onPointerDown(itemId, event);
      },
    }),
    [setRowRef, onPointerDown]
  );
  var getOverlayStyle = React.useCallback(() => {
    if (!dragState)
      return {
        display: "none",
      };
    var currentX = dragState.currentX,
      grabOffsetX = dragState.grabOffsetX,
      slotHeight = dragState.slotHeight,
      locked = dragState.locked,
      cardLeft = dragState.cardLeft,
      cardWidth = dragState.cardWidth,
      scrollContainerTop = dragState.scrollContainerTop,
      scrollContainerBottom = dragState.scrollContainerBottom,
      lockChangedAt = dragState.lockChangedAt,
      top = dragState.currentY - dragState.clickOffset;
    if (locked) {
      top = Math.max(scrollContainerTop, Math.min(scrollContainerBottom - slotHeight, top));
    }
    return getDragOverlayStyle({
      left: locked ? cardLeft : currentX - grabOffsetX,
      top: top,
      width: cardWidth,
      animating: lockChangedAt != null && performance.now() - lockChangedAt < 120,
    });
  }, [dragState]);
  return {
    getItemProps: rowIds,
    getOverlayStyle: getOverlayStyle,
    isDragging: !!dragState,
    draggedCascadeId: dragState?.draggedCascadeId ?? null,
    sourceSectionId: dragState?.sourceSectionId ?? null,
    targetSectionId: dragState?.targetSectionId ?? null,
    targetIndexInSection: dragState?.targetIndexInSection ?? null,
    dropTarget: dragState?.dropTarget ?? null,
    locked: dragState?.locked ?? false,
  };
}
export function mergeReorderedIds(existingIds, reorderedIds, movedId) {
  var set = new Set(reorderedIds),
    baseIds =
      movedId && set.has(movedId) ? existingIds.filter((item) => item !== movedId) : existingIds;
  existingIds = reorderedIds.filter((item) => !baseIds.includes(item));
  var insertIndex = baseIds.findIndex((item) => set.has(item));
  insertIndex = insertIndex === -1 ? 0 : insertIndex;
  var reorderedIndex = 0;
  return [...baseIds.slice(0, insertIndex), ...existingIds, ...baseIds.slice(insertIndex)].map(
    (item) => (set.has(item) ? reorderedIds[reorderedIndex++] : item)
  );
}
export function buildSidebarDropMutation(targetSectionRowIds) {
  if (targetSectionRowIds.kind === "reorder") {
    var conversationGroupId = targetSectionRowIds.sectionId;
    targetSectionRowIds = targetSectionRowIds.targetSectionRowIds;
    return conversationGroupId === "section-coordinator"
      ? {
          coordinatorOrder: targetSectionRowIds,
        }
      : conversationGroupId === "pinned"
        ? {
            pinnedOrder: targetSectionRowIds,
          }
        : conversationGroupId.startsWith("convgroup:")
          ? {
              groupReorder: {
                groupId: conversationGroupId.slice(10),
                targetSectionRowIds: targetSectionRowIds,
              },
            }
          : normalizeSidebarSectionId(conversationGroupId) === "main-section-header"
            ? {
                mainConversationReorder: targetSectionRowIds,
              }
            : {};
  }
  conversationGroupId = targetSectionRowIds.targetSectionId;
  targetSectionRowIds = targetSectionRowIds.targetSectionRowIds;
  return conversationGroupId === "pinned"
    ? {
        annotationPatch: {
          pinned: true,
          conversationGroupId: "",
        },
        pinnedOrder: targetSectionRowIds,
      }
    : conversationGroupId.startsWith("convgroup:")
      ? ((conversationGroupId = conversationGroupId.slice(10)),
        {
          annotationPatch: {
            pinned: false,
            conversationGroupId: conversationGroupId,
          },
          groupReorder: {
            groupId: conversationGroupId,
            targetSectionRowIds: targetSectionRowIds,
          },
        })
      : normalizeSidebarSectionId(conversationGroupId) === "main-section-header"
        ? {
            annotationPatch: {
              pinned: false,
              conversationGroupId: "",
            },
            mainConversationReorder: targetSectionRowIds,
          }
        : {
            annotationPatch: {
              pinned: false,
              conversationGroupId: "",
            },
          };
}
export function __initModule() {
  CustomizationSearchQueryContext = React.createContext("");
  Provider5 = CustomizationSearchQueryContext.Provider;
  search3 = {
    source: "remote",
  };
  GLOBAL_DISCOVERY_BADGE = {
    label: "Global",
    className: "bg-blue-500/10 text-blue-400",
  };
  DISCOVERY_CATEGORY_BADGE_MAP = new Map([
    [
      cortexPb.DiscoveryCategory.BUILTIN,
      {
        label: "Built In",
        className: "bg-muted text-muted-foreground",
      },
    ],
    [cortexPb.DiscoveryCategory.INSTALLED, GLOBAL_DISCOVERY_BADGE],
    [cortexPb.DiscoveryCategory.CONFIG, GLOBAL_DISCOVERY_BADGE],
    [
      cortexPb.DiscoveryCategory.GOOGLE3,
      {
        label: "Google3",
        className: "bg-green-500/10 text-green-400",
      },
    ],
    [
      cortexPb.DiscoveryCategory.WORKSPACE,
      {
        label: "Workspace",
        className: "bg-pink-500/10 text-pink-400",
      },
    ],
  ]);
  DiscoveryCategoryBadge = ({ discoveredIn: discoveredIn, category: category, className = "" }) => {
    var id = useStableUuid(),
      badgeConfig = category !== undefined ? DISCOVERY_CATEGORY_BADGE_MAP.get(category) : undefined;
    if (!badgeConfig) return null;
    var label = badgeConfig.label;
    if (category !== cortexPb.DiscoveryCategory.BUILTIN && discoveredIn) {
      category = discoveredIn.toLowerCase();
      discoveredIn = `${category.endsWith(".json") || category.endsWith(".txt") ? "Included by" : "Installed in"} ${discoveredIn}`;
    } else {
      discoveredIn = undefined;
    }
    return (
      <>
        <span
          data-tooltip-id={discoveredIn ? id : undefined}
          aria-label={discoveredIn ? `${label}: ${discoveredIn}` : label}
          className={joinClassNames(
            "text-[11px] leading-4 px-2 py-0.5 rounded-full shrink-0 font-normal",
            badgeConfig.className,
            className
          )}
        >
          {label}
        </span>
        {discoveredIn && (
          <CompactTooltipBaseUi id={id} place="top">
            {discoveredIn}
          </CompactTooltipBaseUi>
        )}
      </>
    );
  };
  SidecarAutomationList = ({
    sidecars: sidecars,
    emptyMessage: emptyMessage,
    onToggleEnabled: onToggleEnabled,
    restartSidecar: restartSidecar,
    runScheduledTaskNow: runScheduledTaskNow,
    deleteSidecar: deleteSidecar,
    addNotification: addNotification,
    onSelect: onSelect,
    showKind: showKind,
    cloud: cloud,
  }) => {
    if (sidecars.length === 0 && !cloud?.triggers.length)
      return (
        <div
          className="flex flex-col items-center justify-center py-12 opacity-50"
          data-testid="sidecar-list-empty"
        >
          <span className="text-muted-foreground">{emptyMessage}</span>
        </div>
      );
    sidecars = [
      ...sidecars.map((sidecar) => ({
        name: sidecar.config?.displayName || sidecar.sidecarId,
        node: (
          <SidecarRow
            key={`local:${sidecar.sidecarId}`}
            sidecar={sidecar}
            onToggleEnabled={
              onToggleEnabled
                ? () => onToggleEnabled(sidecar.sidecarId, sidecar.userConfig?.enabled ?? false)
                : undefined
            }
            restartSidecar={restartSidecar}
            runScheduledTaskNow={runScheduledTaskNow}
            deleteSidecar={deleteSidecar}
            addNotification={addNotification}
            onSelect={onSelect}
            leading={
              showKind && <AutomationKindIcon icon="computer" label="Runs on this computer" />
            }
          />
        ),
      })),
      ...(cloud
        ? cloud.triggers.map((trigger) => ({
            name: trigger.displayName,
            node: (
              <CloudTriggerRow
                key={`cloud:${trigger.triggerId}`}
                trigger={trigger}
                rows={cloud}
                showKind={showKind}
                addNotification={addNotification}
              />
            ),
          }))
        : []),
    ];
    sidecars.sort((itemA, itemB) => itemA.name.localeCompare(itemB.name));
    return (
      <section className="flex flex-col gap-px" data-testid="sidecar-list">
        {sidecars.map((item) => item.node)}
      </section>
    );
  };
  DeleteMcpServerModal = ({
    isOpen: isOpen,
    serverName: serverName,
    isDeleting = false,
    onClose: onClose,
    onConfirm: onConfirm,
  }) =>
    serverName ? (
      <Modal
        isOpen={isOpen}
        onClose={() => {
          if (!isDeleting) {
            onClose();
          }
        }}
        onSubmit={() => {
          if (!isDeleting) {
            onConfirm(serverName);
          }
        }}
        title="Delete MCP Server"
        className="bg-background rounded-lg max-w-md"
      >
        <div data-testid="delete-mcp-modal">
          <div className="text-secondary-foreground mb-4">
            {"Are you sure you want to delete "}
            <strong>{serverName}</strong>? This will remove it from your MCP configuration.
          </div>
          <div className="flex justify-end gap-3">
            <Button
              size="md"
              variant="secondary"
              onClick={onClose}
              disabled={isDeleting}
              data-testid="cancel-delete-mcp"
            >
              Cancel
            </Button>
            <Button
              size="md"
              variant="destructive"
              onClick={() => {
                if (!isDeleting) {
                  onConfirm(serverName);
                }
              }}
              disabled={isDeleting}
              data-autofocus="true"
              data-testid="confirm-delete-mcp"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </div>
      </Modal>
    ) : null;
  DeleteSkillModal = ({
    isOpen: isOpen,
    skill: skill,
    isDeleting = false,
    errorMessage: errorMessage,
    onClose: onClose,
    onConfirm: onConfirm,
  }) => {
    if (!skill) return null;
    var isFromMarketplace = !!skill.installedFrom,
      skillDirectoryPath = getSkillDirectoryPath(skill),
      handleSubmit = () => {
        if (!isDeleting) {
          onConfirm(skill);
        }
      };
    return (
      <Modal
        isOpen={isOpen}
        onClose={() => {
          if (!isDeleting) {
            onClose();
          }
        }}
        onSubmit={handleSubmit}
        title="Delete Skill"
        className="bg-background rounded-lg max-w-md"
      >
        <div data-testid="delete-skill-modal">
          <div className="text-secondary-foreground mb-3">
            {"Delete "}
            <strong>{skill.name}</strong>? This removes it from your config directory.
          </div>
          {skillDirectoryPath && (
            <div className="text-sm text-muted-foreground font-mono break-all mb-4">
              {skillDirectoryPath}
            </div>
          )}
          {isFromMarketplace ? (
            <div
              className="flex gap-2 text-sm text-muted-foreground mb-4"
              data-testid="delete-skill-reinstall-note"
            >
              <span aria-hidden="true" className="flex">
                <SymbolIcon name="download" size={16} className="shrink-0" />
              </span>
              <span>
                This skill came from the marketplace, so you can add it again whenever you need it.
              </span>
            </div>
          ) : (
            <div
              className="flex gap-2 p-3 mb-4 rounded-md bg-destructive/10 border border-destructive/20 text-destructive"
              data-testid="delete-skill-permanent-warning"
            >
              <span aria-hidden="true" className="flex">
                <SymbolIcon name="warning" size={16} className="shrink-0" />
              </span>
              <span>
                <strong>This cannot be undone.</strong>
                {" Copy the folder elsewhere first if you might want it back."}
              </span>
            </div>
          )}
          {errorMessage && (
            <div
              role="alert"
              className="p-3 mb-4 rounded-md bg-destructive/10 border border-destructive/20 text-destructive"
              data-testid="delete-skill-error"
            >
              {errorMessage}
            </div>
          )}
          <div className="flex justify-end gap-3">
            <Button
              size="md"
              variant="secondary"
              onClick={onClose}
              disabled={isDeleting}
              data-testid="cancel-delete-skill"
            >
              Cancel
            </Button>
            <Button
              size="md"
              variant="destructive"
              onClick={handleSubmit}
              disabled={isDeleting}
              data-autofocus="true"
              data-testid="confirm-delete-skill"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </div>
      </Modal>
    );
  };
  SKILL_RULE_FILTER_LABELS = {
    all: "All",
    skills: "Skills",
    rules: "Rules",
    builtin: "Built In",
    global: "Global",
    google3: "Google3",
  };
  SKILL_RULE_TYPE_FILTERS = ["skills", "rules"];
  SKILL_RULE_SOURCE_FILTERS = ["builtin", "global", "google3"];
  SKILL_RULE_SOURCE_CATEGORIES = new Map([
    ["builtin", [cortexPb.DiscoveryCategory.BUILTIN]],
    ["global", [cortexPb.DiscoveryCategory.INSTALLED, cortexPb.DiscoveryCategory.CONFIG]],
    ["google3", [cortexPb.DiscoveryCategory.GOOGLE3]],
  ]);
  EMPTY_CUSTOMIZATION_URIS = [];
  MarketplaceCatalogContext = React.createContext(null);
  apps = [];
  EMPTY_AUTH_PROVIDERS = [];
  REMOTE_PLUGINS_FALLBACK = [];
  EMPTY_AUTH_PLUGIN_SET = new Set();
  UPPERCASE_TITLE_ACRONYMS = new Set("api ci cl mcp sre swe ui".split(" "));
  FEATURED_TILE_POSITIONS = {
    1: [
      {
        x: 50,
        y: 50,
        r: 0,
      },
    ],
    2: [
      {
        x: 34,
        y: 42,
        r: -4,
      },
      {
        x: 66,
        y: 60,
        r: 3,
      },
    ],
    3: [
      {
        x: 22,
        y: 38,
        r: -4,
      },
      {
        x: 50,
        y: 63,
        r: 3,
      },
      {
        x: 78,
        y: 36,
        r: -2,
      },
    ],
    4: [
      {
        x: 17,
        y: 36,
        r: -4,
      },
      {
        x: 39,
        y: 65,
        r: 3,
      },
      {
        x: 61,
        y: 33,
        r: -2,
      },
      {
        x: 83,
        y: 62,
        r: 4,
      },
    ],
    5: [
      {
        x: 14,
        y: 36,
        r: -4,
      },
      {
        x: 32,
        y: 66,
        r: 3,
      },
      {
        x: 50,
        y: 32,
        r: -2,
      },
      {
        x: 68,
        y: 64,
        r: 4,
      },
      {
        x: 86,
        y: 38,
        r: -3,
      },
    ],
    6: [
      {
        x: 12,
        y: 35,
        r: -4,
      },
      {
        x: 27,
        y: 66,
        r: 3,
      },
      {
        x: 42,
        y: 32,
        r: -2,
      },
      {
        x: 58,
        y: 64,
        r: 4,
      },
      {
        x: 73,
        y: 34,
        r: -3,
      },
      {
        x: 88,
        y: 63,
        r: 2,
      },
    ],
  };
  FEATURED_TILE_SWAY_CONFIGS = [
    {
      duration: 7.2,
      delay: -1.3,
    },
    {
      duration: 8.6,
      delay: -4.1,
    },
    {
      duration: 6.4,
      delay: -2.6,
    },
    {
      duration: 9.4,
      delay: -6,
    },
    {
      duration: 7.8,
      delay: -0.4,
    },
    {
      duration: 8.2,
      delay: -3.3,
    },
  ];
  MORE_PLUGINS_SHELF = {
    id: "more",
    displayName: "More Plugins",
    description: "Explore other marketplace customizations",
    items: [],
    nextPageToken: "",
    isLoadingMore: false,
  };
  ChipSearchInput = ({
    searchQuery: searchQuery,
    onSearchQueryChange: onSearchQueryChange,
    placeholder = "Search...",
    inputTestId: inputTestId,
    chips = [],
  }) => {
    var ref = React.useRef(null),
      hasChips = chips.length > 0,
      canClear = !!searchQuery || hasChips;
    return (
      <div className="flex items-center">
        <div
          className={`agy-field focus-within-ring relative flex items-center h-8 grow ${hasChips ? "min-w-0 " : ""}rounded-lg bg-muted border border-border transition-colors`}
        >
          <SymbolIcon name="search" size={16} className="absolute left-2 text-muted-foreground" />
          {hasChips && (
            <div className="flex items-center gap-1 ml-7 shrink-0">
              {chips.map((item) => (
                <span
                  key={item.id}
                  data-testid={item.testId}
                  className="inline-flex items-center gap-0.5 h-5 pl-1.5 pr-0.5 rounded bg-background border border-border text-xs text-foreground whitespace-nowrap"
                >
                  {item.label}
                  <button
                    type="button"
                    aria-label={item.removeLabel}
                    onClick={() => {
                      item.onRemove();
                      if (document.hasFocus()) {
                        ref.current?.focus();
                      }
                    }}
                    className="flex items-center justify-center rounded-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <SymbolIcon name="close" size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
          <input
            ref={ref}
            type="text"
            placeholder={placeholder}
            value={searchQuery}
            data-testid={inputTestId}
            onChange={(event) => {
              onSearchQueryChange(event.target.value);
            }}
            className={`${hasChips ? "min-w-0 flex-1 h-full !pl-2" : "w-full h-full !pl-7"} ${canClear ? "pr-7" : "pr-3"} placeholder:text-placeholder bg-transparent outline-none no-focus-ring text-foreground select-text`}
          />
          {canClear && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                onSearchQueryChange("");
                for (let chip of chips) chip.onRemove();
                if (document.hasFocus()) {
                  ref.current?.focus();
                }
              }}
              className="absolute right-2 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <SymbolIcon name="close" size={16} />
            </button>
          )}
        </div>
      </div>
    );
  };
  PLUGINS_TAB_ITEMS = [
    {
      tab: "browse",
      to: "/customizations",
      label: "Marketplace",
    },
    {
      tab: "installed",
      to: "/customizations/installed",
      label: "Installed",
    },
  ];
  search2 = {
    source: "remote",
  };
  SidebarToggleButton = React.forwardRef((props, ref) => {
    var dataTooltipId = useStableUuid(),
      { toggleSidebar: toggleSidebar } = useSidebarOpenContext(),
      isSidebarVisible = useIsSidebarVisible(),
      keybindingLabel = useKeybindingLabel("sidebar.toggleSidebar");
    return (
      <>
        <HeaderButtonIcon
          {...props}
          ref={ref}
          iconName={isSidebarVisible ? "dock_to_right_fill" : "dock_to_right"}
          onClick={toggleSidebar}
          dataTooltipId={dataTooltipId}
          dataTestId="sidebar-toggle"
          aria-label="Toggle Sidebar"
          aria-expanded={isSidebarVisible}
        />
        <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
          Toggle Sidebar
          {keybindingLabel && <span className="ml-1 text-muted-foreground">{keybindingLabel}</span>}
        </CompactTooltipBaseUi>
      </>
    );
  });
  NavigationHistoryButtons = () => {
    var canGoBack = useCanGoBack(),
      canGoForward = useCanGoForward(),
      handleClick = useNavigateBack(),
      handleClick2 = useNavigateForward(),
      keybindingLabel = useKeybindingLabel("goBack"),
      keybindingLabel2 = useKeybindingLabel("goForward"),
      dataTooltipId = useStableUuid(),
      id = useStableUuid();
    return (
      <div className="flex items-center gap-1">
        <HeaderButtonIcon
          iconName="arrow_back"
          onClick={handleClick}
          state={canGoBack ? "normal" : "disabled"}
          aria-label="Go Back"
          dataTooltipId={dataTooltipId}
        />
        <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
          <div className="text-sm">
            <span>Go Back</span>
            {keybindingLabel && <span className="ml-1 opacity-50">{keybindingLabel}</span>}
          </div>
        </CompactTooltipBaseUi>
        <HeaderButtonIcon
          iconName="arrow_forward"
          onClick={handleClick2}
          state={canGoForward ? "normal" : "disabled"}
          aria-label="Go Forward"
          dataTooltipId={id}
        />
        <CompactTooltipBaseUi id={id} delayShow={300} place="bottom">
          <div className="text-sm">
            <span>Go Forward</span>
            {keybindingLabel2 && <span className="ml-1 opacity-50">{keybindingLabel2}</span>}
          </div>
        </CompactTooltipBaseUi>
      </div>
    );
  };
  TitlebarNavigationActions = () =>
    useFeatureManager().get("titlebarComponent")?.showNavigationActions ? (
      <NavigationHistoryButtons />
    ) : null;
  EMPTY_HEADER_BREADCRUMBS = [];
  BREADCRUMB_FIELD_COMPARATORS = Object.values({
    name: (prev, next) => prev.name === next.name,
    onClick: (prev, next) => prev.onClick === next.onClick,
    href: (prev, next) => prev.href === next.href,
    accessibleNamePrefix: (prev, next) => prev.accessibleNamePrefix === next.accessibleNamePrefix,
    description: (prev, next) => prev.description === next.description,
    icon: (prev, next) => prev.icon === next.icon,
    onRename: (prev, next) => prev.onRename === next.onRename,
    isEditing: (prev, next) => prev.isEditing === next.isEditing,
    onCancel: (prev, next) => prev.onCancel === next.onCancel,
  });
  HeaderBreadcrumbsContext = React.createContext(EMPTY_HEADER_BREADCRUMBS);
  SetHeaderBreadcrumbsContext = React.createContext(() => {});
  TitlebarLeadingSection = ({
    cascadeId: cascadeId,
    isTopLeftMost: isTopLeftMost,
    titleSlot: titleSlot,
  }) => {
    var d = useFeatureManager(),
      hideSidebar = d.get("sidebarComponent")?.hideSidebar;
    d = d.get("conversationSearchV2")?.enabled ?? false;
    var commandsService = useCommandsService(),
      logClickEvent = useLogClickEvent(),
      dataTooltipId = useStableUuid(),
      keybindingLabel = useKeybindingLabel("openConvoPicker"),
      selector = useSelector(selectIsSideBarOpen),
      n = useIsSidebarModal(),
      prefersReducedMotion = usePrefersReducedMotion();
    n = !n;
    return (
      <div
        className="agy-layout-vars flex items-center gap-1 min-w-0 pl-2 text-secondary-foreground"
        style={
          n && isTopLeftMost
            ? {
                transition: prefersReducedMotion
                  ? undefined
                  : "padding-left 500ms var(--ease-expo-out)",
                paddingLeft:
                  "max(8px, calc(var(--static-cluster-width, 150px) - var(--sidebar-width) - var(--card-gap-left, 0px)))",
              }
            : undefined
        }
      >
        {!n && !selector && (
          <div className="flex items-center">
            {!hideSidebar && isTopLeftMost && <SidebarToggleButton />}
            <TitlebarNavigationActions />
            {d && (
              <>
                <HeaderButtonIcon
                  iconName="search"
                  onClick={() => {
                    logClickEvent(
                      analyticsEvents.CONVERSATION_PICKER_OPEN,
                      "sidebar_search_button"
                    );
                    commandsService?.executeCommand("openConvoPicker");
                  }}
                  aria-label="Search Conversations"
                  dataTooltipId={dataTooltipId}
                  dataTestId="sidebar-search-button"
                />
                <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
                  Search Conversations
                  {keybindingLabel && (
                    <span className="ml-1 text-muted-foreground">{keybindingLabel}</span>
                  )}
                </CompactTooltipBaseUi>
              </>
            )}
          </div>
        )}
        {titleSlot ?? <HeaderBreadcrumbNav cascadeId={cascadeId} />}
      </div>
    );
  };
  iconName = (props) => (
    <TerminalSquareIcon width={props.size} height={props.size} className={props.className} />
  );
  PANEL_ROW_POPOVER_PROPS = {
    side: "left",
    sideOffset: 8,
  };
  PanelItemRow = React.forwardRef(
    (
      {
        testId: testId,
        icon: icon,
        iconNode: iconNode,
        label: label,
        detail: detail,
        trailing: trailing,
        hoverActions: hoverActions,
        preview: preview,
        selected: selected,
        mono: mono,
        href: href,
        onClick: handleClick,
        className: className,
        ...restProps
      },
      handleAuxClick
    ) => {
      var stableUuid = useStableUuid(),
        showHoverActionsOverlay = useIsTouchInput(),
        hasHoverActions = !!hoverActions?.length,
        hasTouchHoverActions = hasHoverActions && showHoverActionsOverlay;
      showHoverActionsOverlay = hasHoverActions && !showHoverActionsOverlay;
      var inlineHoverActions = !(!href || !hasHoverActions);
      className = joinClassNames(
        "flex w-full items-center gap-1.5 rounded-lg border-none text-left outline-none focus-visible:ring-1 focus-visible:ring-ring",
        "py-1.5 min-h-[calc(1lh+0.75rem)]",
        !inlineHoverActions && (showHoverActionsOverlay ? "group agy-hover-row" : "group"),
        "relative px-2 select-none",
        selected
          ? "bg-secondary text-foreground"
          : handleClick || href
            ? joinClassNames(
                "bg-transparent text-secondary-foreground hover:bg-secondary hover:text-foreground focus-visible:bg-secondary focus-visible:text-foreground has-[:focus-visible]:bg-secondary has-[:focus-visible]:text-foreground cursor-pointer",
                inlineHoverActions &&
                  "group-hover:bg-secondary group-hover:text-foreground group-has-[:focus-visible]:bg-secondary group-has-[:focus-visible]:text-foreground"
              )
            : "bg-transparent text-secondary-foreground",
        className
      );
      hoverActions =
        hoverActions && hoverActions.length > 0
          ? hoverActions.map((item, index) => {
              var id = `${stableUuid}-${index}`;
              return (
                <React.Fragment key={index}>
                  {item.tooltip && (
                    <CompactTooltipBaseUi id={id} place="bottom">
                      <div className="max-w-[220px] whitespace-normal text-left">
                        {item.tooltip}
                      </div>
                    </CompactTooltipBaseUi>
                  )}
                  <button
                    type="button"
                    data-testid={item.testId}
                    data-tooltip-id={item.tooltip ? id : undefined}
                    aria-label={item.ariaLabel ?? item.tooltip}
                    onClick={(event) => {
                      event.stopPropagation();
                      event.preventDefault();
                      item.onClick(event);
                    }}
                    onAuxClick={(event) => {
                      event.stopPropagation();
                    }}
                    className={joinClassNames(
                      "flex items-center justify-center cursor-pointer transition-colors rounded-md text-muted-foreground hover:text-foreground hover:bg-border/50",
                      hasTouchHoverActions ? "h-8 w-8 -my-1.5 -mr-1 shrink-0" : "p-1"
                    )}
                  >
                    {item.icon && <SymbolIcon name={item.icon} size={16} />}
                  </button>
                </React.Fragment>
              );
            })
          : null;
      inlineHoverActions = hasTouchHoverActions && !href ? hoverActions : null;
      icon = (
        <SectionHeaderContent
          testId={testId}
          icon={icon}
          iconNode={iconNode}
          label={label}
          labelClassName={joinClassNames(
            "min-w-0 truncate",
            mono ? "font-mono text-compact" : "",
            detail || trailing ? "" : "flex-1"
          )}
          detail={detail}
          detailClassName="min-w-0 flex-1 basis-0 truncate text-muted-foreground"
          trailing={
            trailing || inlineHoverActions ? (
              <div className="ml-auto shrink-0 flex items-center gap-1">
                {trailing}
                {inlineHoverActions}
              </div>
            ) : undefined
          }
        />
      );
      iconNode = showHoverActionsOverlay ? (
        <div
          title=""
          className={joinClassNames(
            "can-hover:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-has-[:focus-visible]:opacity-100 has-[:focus-visible]:opacity-100",
            "agy-hover-actions absolute top-0 bottom-0 right-0 flex items-center gap-0.5 pr-2 pl-4 rounded-r-lg z-10"
          )}
          style={{
            background: "linear-gradient(to right, transparent 0%, var(--secondary) 25%)",
          }}
        >
          {hoverActions}
        </div>
      ) : null;
      testId = {
        ...restProps,
        ref: handleAuxClick,
        "data-testid": testId,
        "aria-current": selected ? "true" : undefined,
        className: className,
      };
      selected = (children) =>
        preview ? (
          <HoverPreviewPopover content={preview} {...PANEL_ROW_POPOVER_PROPS}>
            {children}
          </HoverPreviewPopover>
        ) : (
          children
        );
      handleAuxClick = handleClick
        ? (event) => {
            restProps.onAuxClick?.(event);
            if (!(event.defaultPrevented || event.button !== 1)) {
              handleClick(event);
            }
          }
        : restProps.onAuxClick;
      return href
        ? ((href = selected(
            <a
              {...testId}
              className={
                hasTouchHoverActions ? joinClassNames(className, "flex-1 min-w-0") : className
              }
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              onAuxClick={handleAuxClick}
            >
              {icon}
            </a>
          )),
          iconNode ? (
            <div className="group agy-hover-row relative flex w-full items-center">
              {href}
              {iconNode}
            </div>
          ) : hasTouchHoverActions ? (
            <div className="group relative flex w-full items-center gap-0.5">
              {href}
              <div className="flex shrink-0 items-center gap-0.5 pr-1">{hoverActions}</div>
            </div>
          ) : (
            href
          ))
        : handleClick
          ? hasHoverActions
            ? selected(
                <div
                  {...testId}
                  role="button"
                  tabIndex={0}
                  onClick={handleClick}
                  onAuxClick={handleAuxClick}
                  onKeyDown={(event) => {
                    restProps.onKeyDown?.(event);
                    if (!(
                      event.defaultPrevented ||
                      event.target !== event.currentTarget ||
                      (event.key !== "Enter" && event.key !== " ")
                    )) {
                      event.preventDefault();
                      event.currentTarget.click();
                    }
                  }}
                >
                  {icon}
                  {iconNode}
                </div>
              )
            : selected(
                <button {...testId} type="button" onClick={handleClick} onAuxClick={handleAuxClick}>
                  {icon}
                </button>
              )
          : selected(
              <div {...testId}>
                {icon}
                {iconNode}
              </div>
            );
    }
  );
  PanelItemRow.displayName = "PanelItemRow";
  vmAuxPaneReadySelector = {
    selector: (a, b) => !a || (!!b && !a.has(b)),
  };
  OverviewSectionContext = React.createContext({
    collapsible: true,
    surface: "overview_panel",
  });
  EMPTY_ACCUMULATED_SECTIONS = [];
  overviewAccumulatedSectionsSelector = {
    selector: (accumulatedSections) => {
      accumulatedSections = accumulatedSections?.accumulatedSections;
      if (!accumulatedSections) return EMPTY_ACCUMULATED_SECTIONS;
      accumulatedSections = accumulatedSections.filter((item) =>
        item.key !== "background_tasks" &&
        item.key !== "all_goals" &&
        item.key !== "active_goal" &&
        item.locations?.some(
          (renderLocation) =>
            renderLocation === cortexPb.RenderLocation.SIDE_PANEL ||
            renderLocation === cortexPb.RenderLocation.ABOVE_INPUT
        )
          ? (item.items?.some((item) => !!item.renderInfo) ?? false)
          : false
      );
      return accumulatedSections.length === 0 ? EMPTY_ACCUMULATED_SECTIONS : accumulatedSections;
    },
    equalityFn: equalityFn,
  };
  OVERVIEW_SECTION_CONFIGS = [
    {
      id: "subagents",
      title: "Subagents",
      defaultEnabled: true,
    },
    {
      id: "sideQuestions",
      title: "Side Questions",
      defaultEnabled: true,
    },
    {
      id: "backgroundTasks",
      title: "Background Tasks",
      defaultEnabled: true,
    },
    {
      id: "goals",
      title: "Goals",
      defaultEnabled: true,
    },
    {
      id: "documents",
      title: "Documents",
      defaultEnabled: true,
    },
    {
      id: "artifacts",
      title: "Artifacts",
      defaultEnabled: true,
    },
    {
      id: "links",
      title: "Links",
      defaultEnabled: true,
    },
    {
      id: "modifiedFiles",
      title: "Modified Files",
      defaultEnabled: false,
    },
    {
      id: "uploads",
      title: "Uploads",
      defaultEnabled: false,
    },
  ];
  OUTPUTS_OVERVIEW_SECTION_IDS = new Set([
    "backgroundTasks",
    "artifacts",
    "documents",
    "links",
    "uploads",
  ]);
  OUTPUTS_OVERVIEW_SECTION_CONFIGS = OVERVIEW_SECTION_CONFIGS.filter((item) =>
    OUTPUTS_OVERVIEW_SECTION_IDS.has(item.id)
  );
  GeneratedArtifactsList = ({
    cascadeId: cascadeId,
    visibleCount: visibleCount,
    activeTabId: activeTabId,
    onOpened: onOpened,
    surface: surface,
  }) => {
    var { sortedArtifacts: sortedArtifacts, reviewState: reviewState } = useSortedArtifacts(
      cascadeId,
      "generated"
    );
    return (
      <ArtifactSnapshotList
        artifacts={sortedArtifacts}
        reviewState={reviewState}
        cascadeId={cascadeId}
        visibleCount={visibleCount}
        activeTabId={activeTabId}
        onOpened={onOpened}
        surface={surface}
      />
    );
  };
  ArtifactSnapshotList = ({
    artifacts: artifacts,
    reviewState: reviewState,
    cascadeId: cascadeId,
    visibleCount: visibleCount,
    activeTabId: activeTabId,
    emptyText = "No artifacts generated",
    onOpened: onOpened,
    surface: surface,
    source: source,
  }) => {
    var conversationId = useConversationId(),
      closeInTabSidebar = useCloseInTabSidebar(),
      handleOpened =
        onOpened || closeInTabSidebar
          ? () => {
              onOpened?.();
              closeInTabSidebar?.();
            }
          : undefined;
    if (!artifacts) return <ArtifactListSkeleton count={3} />;
    if (artifacts.length === 0) return <EmptyListMessage>{emptyText}</EmptyListMessage>;
    artifacts = visibleCount === "all" ? artifacts : artifacts.slice(0, visibleCount);
    return (
      <ConversationLocationProvider value={cascadeId ?? conversationId}>
        <div className="flex flex-col gap-px">
          {artifacts.map((artifactSnapshot) => (
            <OverviewArtifactRow
              key={artifactSnapshot.artifactAbsoluteUri}
              artifactSnapshot={artifactSnapshot}
              reviewState={reviewState}
              cascadeId={cascadeId}
              activeTabId={activeTabId}
              onOpened={handleOpened}
              surface={surface}
              source={source}
            />
          ))}
        </div>
      </ConversationLocationProvider>
    );
  };
  BackgroundTasksList = ({
    cascadeId: cascadeId,
    panelScope: panelScope,
    visibleCount: visibleCount,
    hideIdle: hideIdle,
    activeTabId: activeTabId,
    onOpened: onOpened,
    showPreview: showPreview,
    source: source,
  }) => {
    var { trajectoryId: trajectoryId, rows: rows } = useBackgroundTasks(cascadeId),
      { cancelCascadeSteps: cancelCascadeSteps } = useAgentServiceContext(),
      projectId = useCurrentProjectId();
    panelScope = useScopedOpenAuxTab(
      panelScope ??
        (cascadeId && projectId
          ? createSidePanelV2Scope({
              cascadeId: cascadeId,
              projectId: projectId,
            })
          : undefined),
      source
    );
    source = React.useMemo(
      () => (hideIdle ? rows.filter((item) => item.isRunning) : rows),
      [rows, hideIdle]
    );
    return (
      <BackgroundTaskRowList
        rows={source}
        activeTabId={activeTabId}
        handleSetSidePanel={panelScope}
        cascadeId={cascadeId}
        trajectoryId={trajectoryId}
        cancelCascadeSteps={cancelCascadeSteps}
        visibleCount={visibleCount}
        onOpened={onOpened}
        showPreview={showPreview}
      />
    );
  };
  BackgroundTaskRowList = ({
    rows: rows,
    activeTabId: activeTabId,
    handleSetSidePanel: handleSetSidePanel,
    cascadeId: cascadeId,
    trajectoryId: trajectoryId,
    cancelCascadeSteps: cancelCascadeSteps,
    visibleCount: visibleCount,
    onOpened: onOpened,
    showPreview = true,
  }) => {
    var logClickEvent = useLogClickEvent();
    visibleCount = visibleCount === "all" ? rows : rows.slice(0, visibleCount);
    return (
      <div className="flex flex-col gap-px">
        {rows.length === 0 ? (
          <EmptyListMessage>No background tasks</EmptyListMessage>
        ) : (
          visibleCount.map((item) => {
            var selected = activeTabId === `${tabIdPrefixes.backgroundTaskView}${item.taskId}`,
              title = isBlankOrGenericCommand(item.summary) ? undefined : item.summary,
              label = title ?? item.description;
            return (
              <PanelItemRow
                key={item.key}
                testId="background-task-row"
                iconNode={
                  item.isRunning ? (
                    <BackgroundWorkingIcon size={16} className="shrink-0 opacity-70" />
                  ) : (
                    <SymbolOrTerminalIcon
                      name={item.iconName}
                      size={16}
                      className="shrink-0 opacity-70 transition-opacity"
                    />
                  )
                }
                label={label}
                detail={
                  item.isRunning &&
                  item.deadlineMs !== undefined && (
                    <TaskDeadlineRemaining deadlineMs={item.deadlineMs} />
                  )
                }
                mono={!title}
                selected={selected}
                preview={
                  showPreview && (
                    <div className="text-compact font-mono break-all line-clamp-8 text-foreground">
                      {item.description}
                    </div>
                  )
                }
                onClick={() => {
                  if (handleSetSidePanel) {
                    let backgroundTaskView = {
                      cascadeId: cascadeId ?? "",
                      taskId: item.taskId,
                      trajectoryId: trajectoryId ?? "",
                      stepIndex: item.stepIndex,
                      commandText: item.description,
                    };
                    if (title) {
                      backgroundTaskView.title = title;
                    }
                    if (item.logUri) {
                      backgroundTaskView.logUri = item.logUri;
                    }
                    handleSetSidePanel({
                      type: "backgroundTaskView",
                      backgroundTaskView: backgroundTaskView,
                    });
                    onOpened?.();
                  }
                }}
                hoverActions={
                  item.isRunning && item.stepIndex !== undefined
                    ? [
                        {
                          icon: "stop_circle",
                          tooltip: "Cancel Task",
                          ariaLabel: "Cancel Task",
                          onClick: () => {
                            logClickEvent(
                              analyticsEvents.STEP_REJECT,
                              "background_task_cancel_button"
                            );
                            if (cascadeId && item.stepIndex !== undefined) {
                              cancelCascadeSteps(cascadeId, [item.stepIndex]);
                            }
                          },
                        },
                      ]
                    : undefined
                }
              />
            );
          })
        )}
      </div>
    );
  };
  OverviewModifiedFilesList = ({
    cascadeId: cascadeId,
    visibleCount: visibleCount,
    onOpened: onOpened,
  }) => {
    var { surface = "overview_panel" } = React.useContext(OverviewSectionContext);
    surface = surface === "new_tab" ? "new_tab_modified_files" : "overview_panel_modified_files";
    var {
        loading: loading,
        diffInfoMap: diffInfoMap,
        fileGroupContext: fileGroupContext,
      } = useResolvedDiffFiles(cascadeId),
      workspaceUri = useCurrentWorkspaceUri(cascadeId),
      workspaceUris = useWorkspaceUris(cascadeId),
      openDiffFile = useOpenDiffFile(cascadeId, surface),
      handleOpen = React.useCallback(
        (fileUri, q, t) => {
          openDiffFile(fileUri, q, t, fileGroupContext.get(fileUri));
          onOpened?.();
        },
        [openDiffFile, fileGroupContext, onOpened]
      );
    if (loading)
      return (
        <div className="flex justify-center items-center py-4 w-full">
          <LoadingSpinner size={24} />
        </div>
      );
    if (!diffInfoMap) return null;
    cascadeId = Object.entries(diffInfoMap);
    if (cascadeId.length === 0) return <EmptyListMessage>No file changes</EmptyListMessage>;
    visibleCount = visibleCount === "all" ? cascadeId : cascadeId.slice(0, visibleCount);
    return (
      <div className="flex flex-col gap-px">
        {visibleCount.map(([fileUri, diffInfo]) => (
          <OverviewChangedFileRow
            key={fileUri}
            fileUri={fileUri}
            diffInfo={diffInfo}
            workspaceUri={workspaceUri}
            workspaceUris={workspaceUris}
            onOpen={handleOpen}
          />
        ))}
      </div>
    );
  };
  OverviewDecoratorContext = React.createContext({
    decorations: [],
    moduleId: "",
  });
  OverviewDocumentsList = ({
    cascadeId: cascadeId,
    visibleCount: visibleCount,
    activeTabId: activeTabId,
    onOpened: onOpened,
  }) => {
    var { surface = "overview_panel" } = React.useContext(OverviewSectionContext),
      { sortedDocuments: sortedDocuments, reviewState: reviewState } =
        useSortedDocuments(cascadeId);
    return (
      <ArtifactSnapshotList
        artifacts={sortedDocuments}
        reviewState={reviewState}
        cascadeId={cascadeId}
        visibleCount={visibleCount}
        activeTabId={activeTabId}
        emptyText="No documents"
        onOpened={onOpened}
        surface={surface}
        source={surface === "new_tab" ? "new_tab_documents" : "overview_panel_documents"}
      />
    );
  };
  allGoalsSectionSelector = {
    selector: (state) =>
      state?.accumulatedSections?.find(
        (accumulatedSection) => accumulatedSection.key === "all_goals"
      ),
    equalityFn: equalityFn,
  };
  EMPTY_OVERVIEW_SECTIONS_STATE = {};
  OverviewLinksList = ({
    cascadeId: cascadeId,
    visibleCount: visibleCount,
    activeTabId: activeTabId,
    onOpened: onOpened,
  }) => {
    var { surface = "overview_panel" } = React.useContext(OverviewSectionContext),
      { sortedLinks: sortedLinks, reviewState: reviewState } = useSortedOverviewLinks(cascadeId);
    return (
      <ArtifactSnapshotList
        artifacts={sortedLinks}
        reviewState={reviewState}
        cascadeId={cascadeId}
        visibleCount={visibleCount}
        activeTabId={activeTabId}
        emptyText="No links"
        onOpened={onOpened}
        surface={surface}
      />
    );
  };
  EMPTY_CASCADE_ID_LIST = [];
  SideQuestionRow = React.memo(function ({
    parentCascadeId: parentCascadeId,
    forkCascadeId: forkCascadeId,
    isOpen: isOpen,
    onSelect: onSelect,
    onDelete: onDelete,
    registerRow: registerRow,
  }) {
    parentCascadeId = useSideQuestionTitle(parentCascadeId, forkCascadeId);
    var ref = React.useCallback(
      (rowElement) => {
        registerRow(forkCascadeId, rowElement);
      },
      [registerRow, forkCascadeId]
    );
    return (
      <PanelItemRow
        ref={ref}
        testId="side-question-row"
        data-cascade-id={forkCascadeId}
        icon="chat_add_on"
        label={parentCascadeId}
        detail={isOpen ? "Open" : undefined}
        onClick={() => {
          onSelect(forkCascadeId);
        }}
        hoverActions={[
          {
            testId: "side-question-row-delete",
            icon: "delete",
            tooltip: "Delete Side Question",
            ariaLabel: `Delete side question: ${parentCascadeId}`,
            onClick: () => {
              onDelete(forkCascadeId);
            },
          },
        ]}
      />
    );
  });
  SubagentTreeNode = ({
    conversationId: conversationId,
    selectedConversationId: selectedConversationId,
    logClickEvent: logClickEvent,
    dispatch: dispatch,
    handleCascadeUserInteraction: handleCascadeUserInteraction,
    stopSubagent: stopSubagent,
    onSelectSubagent: onSelectSubagent,
    hideIdle: hideIdle,
    browserOnly: browserOnly,
    showAllBrowserSteps: showAllBrowserSteps,
    showBrowserSteps: showBrowserSteps,
  }) => {
    var subagentSummary = useSubagentSummary(conversationId),
      sortedChildTrajectoryIds = useSortedChildTrajectoryIds(conversationId),
      activeSubagentIds = useActiveSubagentIds(sortedChildTrajectoryIds),
      selector = useSelector(
        (state) => state.sidePanelV2.subagentTab?.expandedSubagentIds?.[conversationId] ?? false
      ),
      [resolvingStepIndex, setResolvingStepIndex] = React.useState(null),
      [showAllChildren, setShowAllChildren] = React.useState(false),
      [browserStepsExpanded, setBrowserStepsExpanded] = React.useState(true),
      id = React.useId(),
      ref2 = React.useRef(null),
      ref3 = React.useRef(true),
      ref = React.useCallback((current) => {
        if ((ref2.current = current) && ref3.current) {
          current.scrollTop = current.scrollHeight;
        }
      }, []),
      handleScroll = React.useCallback((event) => {
        event = event.currentTarget;
        ref3.current = event.scrollHeight - event.scrollTop - event.clientHeight <= 16;
      }, []),
      isResolvingStep =
        resolvingStepIndex !== null &&
        subagentSummary?.firstWaitingStepIndex === resolvingStepIndex;
    if (!(resolvingStepIndex === null || isResolvingStep)) {
      setResolvingStepIndex(null);
    }
    var subagentState = React.useMemo(
        () => ({
          subagentName: subagentSummary?.subagentName || "Subagent",
          toolSummary: subagentSummary?.toolSummary || "",
          status:
            isResolvingStep || subagentSummary?.status === cortexPb.CortexStepStatus.RUNNING
              ? cortexPb.CortexStepStatus.RUNNING
              : cortexPb.CortexStepStatus.DONE,
          killed: !!subagentSummary?.killed,
          needsAttention: !isResolvingStep && !!subagentSummary?.needsAttention,
          firstWaitingStep: subagentSummary?.firstWaitingStep,
          firstWaitingStepIndex: subagentSummary?.firstWaitingStepIndex,
        }),
        [subagentSummary, isResolvingStep]
      ),
      toolSummary = subagentState.toolSummary || subagentState.subagentName,
      selected = selectedConversationId === conversationId,
      isLoading = subagentState.status === cortexPb.CortexStepStatus.RUNNING,
      hasExpandableChildren = !browserOnly && sortedChildTrajectoryIds.length > 0,
      isBrowserSubagent = subagentState.subagentName === "browser",
      hidden = showBrowserSteps && isLoading && isBrowserSubagent,
      {
        intents: intents,
        isExecutingStep: isExecutingStep,
        thinkingLabel: thinkingLabel,
      } = useBrowserSubagentActivity(conversationId, hidden),
      running = !subagentState.needsAttention && isExecutingStep,
      visibleThinkingLabel = subagentState.needsAttention ? undefined : thinkingLabel,
      hasBrowserSteps = hidden && intents.length > 0,
      showBrowserActivity = hasBrowserSteps || (hidden && !!visibleThinkingLabel);
    hidden = hasBrowserSteps && !browserStepsExpanded;
    var browserStepCount = getBrowserStepCount(intents);
    React.useLayoutEffect(() => {
      var scrollContainer = ref2.current;
      if (scrollContainer && showBrowserActivity && browserStepsExpanded && ref3.current) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }, [
      showBrowserActivity,
      !!visibleThinkingLabel,
      intents.length > 0 ? intents[intents.length - 1].id : undefined,
      browserStepsExpanded,
    ]);
    var needsAttention =
        subagentState.needsAttention &&
        subagentState.firstWaitingStep &&
        buildPermissionInteraction(subagentState.firstWaitingStep, true) !== undefined,
      handleApprove = (event) => {
        event.stopPropagation();
        if (
          subagentState.firstWaitingStep &&
          (event = buildPermissionInteraction(subagentState.firstWaitingStep, true))
        ) {
          if (subagentState.firstWaitingStepIndex !== undefined) {
            setResolvingStepIndex(subagentState.firstWaitingStepIndex);
          }
          handleCascadeUserInteraction(conversationId, event).catch((error) => {
            setResolvingStepIndex(null);
            console.error(error);
          });
        }
      },
      handleDeny = async (event) => {
        event.stopPropagation();
        if (subagentState.firstWaitingStep) {
          var permissionInteraction = buildPermissionInteraction(
            subagentState.firstWaitingStep,
            false
          );
          if (permissionInteraction) {
            if (subagentState.firstWaitingStepIndex !== undefined) {
              setResolvingStepIndex(subagentState.firstWaitingStepIndex);
            }
            try {
              await handleCascadeUserInteraction(conversationId, permissionInteraction);
            } catch (error) {
              undefined;
              setResolvingStepIndex(null);
              console.error(error);
            }
          }
          stopSubagent(conversationId);
        }
      },
      handleClick = React.useCallback(() => {
        logClickEvent(analyticsEvents.VIEW_SUBAGENT, "sidebar_subagent_item");
        onSelectSubagent({
          conversationId: conversationId,
          subagentName: subagentState.subagentName,
          toolSummary: subagentState.toolSummary,
        });
        if (hasExpandableChildren) {
          dispatch(
            expandSubagent({
              conversationId: conversationId,
            })
          );
        }
      }, [
        logClickEvent,
        dispatch,
        conversationId,
        subagentState.subagentName,
        subagentState.toolSummary,
        hasExpandableChildren,
        onSelectSubagent,
      ]);
    if (browserOnly) {
      if (!isBrowserSubagent)
        return sortedChildTrajectoryIds.length === 0 ? null : (
          <>
            {sortedChildTrajectoryIds.map((conversationId) => (
              <SubagentTreeNode
                key={conversationId}
                conversationId={conversationId}
                selectedConversationId={selectedConversationId}
                logClickEvent={logClickEvent}
                dispatch={dispatch}
                handleCascadeUserInteraction={handleCascadeUserInteraction}
                stopSubagent={stopSubagent}
                onSelectSubagent={onSelectSubagent}
                hideIdle={hideIdle}
                browserOnly={browserOnly}
                showAllBrowserSteps={showAllBrowserSteps}
                showBrowserSteps={showBrowserSteps}
              />
            ))}
          </>
        );
      if (hideIdle && !isLoading && !subagentState.needsAttention) return null;
    }
    return (
      <div className="flex flex-col w-full">
        <div className="flex w-full items-center gap-0.5">
          <PanelItemRow
            testId="subagent-node"
            data-cascade-id={conversationId}
            className="min-w-0 flex-1"
            iconNode={
              <AgentStatusIcon
                isPendingUserInteraction={subagentState.needsAttention || false}
                toolName={subagentState.firstWaitingStep?.metadata?.toolCall?.name}
                isLoading={isLoading}
                isUnread={false}
                idleFallback={
                  subagentState.killed ? (
                    <SymbolIcon name="block" size={16} className="shrink-0 opacity-50" />
                  ) : (
                    <SymbolIcon name="check_circle" size={16} className="shrink-0 opacity-50" />
                  )
                }
              />
            }
            label={toolSummary}
            detail={
              !hasBrowserSteps && hasExpandableChildren ? (
                <>
                  ({sortedChildTrajectoryIds.length}
                  {" subagent"}
                  {sortedChildTrajectoryIds.length === 1 ? "" : "s"}
                  {")"}{" "}
                  <span
                    data-testid="subagent-expand"
                    data-cascade-id={conversationId}
                    aria-hidden
                    onClick={(event) => {
                      event.stopPropagation();
                      dispatch(
                        toggleSubagentExpanded({
                          conversationId: conversationId,
                        })
                      );
                    }}
                    className="w-5 h-5 inline-flex items-center justify-center rounded hover:bg-border/50 transition-colors shrink-0 cursor-pointer align-middle"
                  >
                    <SymbolIcon
                      name={selector ? "keyboard_arrow_down" : "chevron_right"}
                      size={14}
                      className="text-secondary-foreground hover:text-foreground"
                    />
                  </span>
                </>
              ) : undefined
            }
            hoverActions={
              isLoading
                ? [
                    {
                      testId: "subagent-stop",
                      icon: "stop_circle",
                      tooltip: "Stop Subagent",
                      ariaLabel: "Stop subagent",
                      onClick: () => {
                        logClickEvent(analyticsEvents.STEP_REJECT, "subagent_stop_button");
                        stopSubagent(conversationId);
                      },
                    },
                  ]
                : undefined
            }
            selected={selected}
            onClick={handleClick}
            aria-expanded={hasExpandableChildren ? selector : undefined}
          />
          {hasBrowserSteps && (
            <button
              type="button"
              data-testid="subagent-steps-toggle"
              data-cascade-id={conversationId}
              aria-expanded={browserStepsExpanded}
              aria-controls={id}
              aria-label={`${browserStepsExpanded ? "Hide" : "Show"} ${formatBrowserStepCount(browserStepCount)}`}
              onClick={(event) => {
                event.stopPropagation();
                setBrowserStepsExpanded((prev) => !prev);
              }}
              className="shrink-0 inline-flex items-center gap-0.5 px-1.5 py-1 rounded text-sm text-muted-foreground hover:text-foreground hover:bg-border/50 border-none bg-transparent cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {!browserStepsExpanded && (
                <BrowserFavicon faviconDataUrl={intents.at(-1)?.faviconDataUrl} />
              )}
              <span className="tabular-nums">{formatBrowserStepCount(browserStepCount)}</span>
              <SymbolIcon
                name={browserStepsExpanded ? "keyboard_arrow_down" : "chevron_right"}
                size={14}
                className="shrink-0"
              />
            </button>
          )}
        </div>
        {subagentState.needsAttention && (
          <div className="flex flex-col gap-0.5 mt-0.5 mb-1 ml-6 mr-2 bg-yellow-500/5 border border-yellow-500/10 p-2 rounded-lg">
            <span className="text-sm text-muted-foreground truncate">Needs attention</span>
            {needsAttention ? (
              <div className="flex gap-1 pt-0.5">
                <button
                  onClick={(event) => {
                    logClickEvent(analyticsEvents.STEP_ACCEPT, "subagent_approve_button");
                    handleApprove(event);
                  }}
                  data-testid="subagent-approve"
                  data-cascade-id={conversationId}
                  className="text-sm cursor-pointer rounded px-1.5 py-0.5 bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-medium"
                >
                  Approve
                </button>
                <button
                  onClick={(event) => {
                    logClickEvent(analyticsEvents.STEP_REJECT, "subagent_deny_button");
                    handleDeny(event);
                  }}
                  data-testid="subagent-deny"
                  data-cascade-id={conversationId}
                  className="text-sm cursor-pointer rounded px-1.5 py-0.5 bg-secondary text-secondary-foreground hover:opacity-90 transition-opacity font-medium"
                >
                  Deny
                </button>
              </div>
            ) : (
              <span className="text-sm text-secondary-foreground">Blocked, needs input</span>
            )}
          </div>
        )}
        {showBrowserActivity && (
          <div
            id={id}
            ref={ref}
            onScroll={handleScroll}
            hidden={hidden}
            data-testid="subagent-browser-steps"
            className={`mt-0.5 mb-1 ml-4 pl-2 border-l border-solid border-border max-h-36 overflow-y-auto ${hidden ? "hidden" : "flex flex-col gap-0.5"}`}
          >
            {hasBrowserSteps && (
              <BrowserSubagentStepsList
                intents={intents}
                running={running}
                showAll={showAllBrowserSteps}
              />
            )}
            {visibleThinkingLabel && (
              <div
                data-testid="browser-subagent-thinking"
                className="flex min-w-0 items-center gap-1.5 text-muted-foreground"
              >
                <SymbolIcon name="language" size={14} className="shrink-0 opacity-70" />
                <ShimmerText className="truncate" active>
                  {visibleThinkingLabel}
                </ShimmerText>
              </div>
            )}
          </div>
        )}
        {hasExpandableChildren && selector && (
          <div className="flex flex-col gap-px mt-0.5 border-l border-solid border-border ml-4 pl-2">
            {(showAllChildren || sortedChildTrajectoryIds.length <= 8
              ? sortedChildTrajectoryIds
              : selectPriorityConversationIds(
                  sortedChildTrajectoryIds,
                  activeSubagentIds,
                  selectedConversationId
                )
            ).map((conversationId) => (
              <SubagentTreeNode
                key={conversationId}
                conversationId={conversationId}
                selectedConversationId={selectedConversationId}
                logClickEvent={logClickEvent}
                dispatch={dispatch}
                handleCascadeUserInteraction={handleCascadeUserInteraction}
                stopSubagent={stopSubagent}
                onSelectSubagent={onSelectSubagent}
                hideIdle={hideIdle}
                browserOnly={browserOnly}
                showAllBrowserSteps={showAllBrowserSteps}
                showBrowserSteps={showBrowserSteps}
              />
            ))}
            {sortedChildTrajectoryIds.length > 8 && (
              <button
                type="button"
                aria-expanded={showAllChildren}
                onClick={() => {
                  setShowAllChildren(!showAllChildren);
                }}
                data-testid="subagent-node-children-toggle"
                data-cascade-id={conversationId}
                className="text-sm text-muted-foreground hover:text-secondary-foreground cursor-pointer select-none pl-2 py-1 text-left transition-colors"
              >
                {showAllChildren
                  ? "Show less"
                  : `Show ${sortedChildTrajectoryIds.length - 8} more subagent${sortedChildTrajectoryIds.length - 8 === 1 ? "" : "s"}`}
              </button>
            )}
          </div>
        )}
      </div>
    );
  };
  SUBAGENT_GROUP_LABELS = {
    needsAttention: "Needs attention",
    running: "Working",
    done: "Completed",
    killed: "Cancelled",
  };
  SubagentTreeList = ({
    cascadeId: cascadeId,
    visibleCount: visibleCount,
    hideIdle: hideIdle,
    showGroupTitles: showGroupTitles,
    browserOnly: browserOnly,
    enableBrowserSteps = false,
    showAllBrowserSteps: showAllBrowserSteps,
    onSelectSubagent: onSelectSubagent,
    selectedConversationId: selectedConversationId,
  }) => {
    var { collapsible: collapsible } = React.useContext(OverviewSectionContext),
      { rootSubagentIds: rootSubagentIds, activeRootIds: activeRootIds } =
        useRootSubagentsState(cascadeId);
    cascadeId = useGroupedSubagentIds(rootSubagentIds);
    var [showAllSubagents, setShowAllSubagents] = React.useState(false),
      isBrowserWebviewEnabled = isBrowserSubagentWebviewEnabled(useFeatureManager()),
      showBrowserSteps = enableBrowserSteps && isBrowserWebviewEnabled,
      logClickEvent = useLogClickEvent(),
      dispatch = useDispatch(),
      { handleCascadeUserInteraction: handleCascadeUserInteraction } = useAgentServiceContext(),
      stopSubagent = useCancelCascade(),
      closeInTabSidebar = useCloseInTabSidebar(),
      handleSelectSubagent = React.useCallback(
        (subagent) => {
          onSelectSubagent(subagent);
          closeInTabSidebar?.();
        },
        [onSelectSubagent, closeInTabSidebar]
      );
    enableBrowserSteps = hideIdle
      ? cascadeId.filter(({ group: group }) => group === "needsAttention" || group === "running")
      : cascadeId;
    collapsible =
      hideIdle !== undefined &&
      ((!collapsible && activeRootIds.length === 0) ||
        (activeRootIds.length > 0 && rootSubagentIds.length > activeRootIds.length));
    collapsible =
      !browserOnly && visibleCount === "all" && !collapsible && enableBrowserSteps.length > 8;
    var visibleSubagents =
      visibleCount === "all"
        ? collapsible && !showAllSubagents
          ? limitVisibleSubagents(enableBrowserSteps, 8, selectedConversationId)
          : enableBrowserSteps
        : limitVisibleSubagents(enableBrowserSteps, visibleCount, selectedConversationId);
    visibleCount = enableBrowserSteps.length - 8;
    return (
      <div className="flex flex-col gap-px">
        {rootSubagentIds.length === 0 && <EmptyListMessage>No subagents</EmptyListMessage>}
        {visibleSubagents.flatMap(({ id: id, group: group }, index) => [
          ...(showGroupTitles && !browserOnly && group !== visibleSubagents[index - 1]?.group
            ? [
                <div key={`title-${group}`} className={index > 0 ? "pt-2" : ""}>
                  <SectionHeader2
                    testId="subagent-group-title"
                    label={SUBAGENT_GROUP_LABELS[group]}
                  />
                </div>,
              ]
            : []),
          <SubagentTreeNode
            key={id}
            conversationId={id}
            selectedConversationId={selectedConversationId}
            logClickEvent={logClickEvent}
            dispatch={dispatch}
            handleCascadeUserInteraction={handleCascadeUserInteraction}
            stopSubagent={stopSubagent}
            onSelectSubagent={handleSelectSubagent}
            hideIdle={hideIdle}
            browserOnly={browserOnly}
            showAllBrowserSteps={showAllBrowserSteps}
            showBrowserSteps={showBrowserSteps}
          />,
        ])}
        {collapsible && (
          <button
            type="button"
            aria-expanded={showAllSubagents}
            onClick={() => {
              setShowAllSubagents(!showAllSubagents);
            }}
            data-testid="subagents-see-more-toggle"
            className="text-sm text-muted-foreground hover:text-secondary-foreground cursor-pointer select-none pl-2 py-1 text-left transition-colors"
          >
            {showAllSubagents
              ? "Show less"
              : `Show ${visibleCount} more subagent${visibleCount === 1 ? "" : "s"}`}
          </button>
        )}
      </div>
    );
  };
  OverviewUploadsList = ({
    cascadeId: cascadeId,
    visibleCount: visibleCount,
    onOpened: onOpened,
  }) => {
    var { surface = "overview_panel" } = React.useContext(OverviewSectionContext),
      { sortedUploads: sortedUploads, reviewState: reviewState } = useSortedUploads(cascadeId);
    return (
      <ArtifactSnapshotList
        artifacts={sortedUploads}
        reviewState={reviewState}
        cascadeId={cascadeId}
        visibleCount={visibleCount}
        emptyText="No uploads"
        onOpened={onOpened}
        surface={surface}
        source={surface === "new_tab" ? "new_tab_uploads" : "overview_panel_uploads"}
      />
    );
  };
  OVERVIEW_SECTION_COMPONENTS = {
    subagents: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count, runningCount: runningCount } = useRootSubagentsCounts({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="subagents"
          title="Subagents"
          count={count}
          runningCount={runningCount}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body9}
        />
      );
    },
    sideQuestions: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count } = useResolvedSideQuestionsCount({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="sideQuestions"
          title="Side Questions"
          count={count}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body8}
        />
      );
    },
    backgroundTasks: function ({
      cascadeId: cascadeId,
      panelScope: panelScope,
      onOpened: onOpened,
    }) {
      var { count: count, runningCount: runningCount } = useBackgroundTasksCounts({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="backgroundTasks"
          title="Background Tasks"
          count={count}
          runningCount={runningCount}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body2}
        />
      );
    },
    goals: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count, runningCount: runningCount } = useRunningCommandsCounts({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="goals"
          title="Goals"
          count={count}
          runningCount={runningCount}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body6}
        />
      );
    },
    documents: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count } = useSortedDocumentsCount({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="documents"
          title="Documents"
          count={count}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body5}
        />
      );
    },
    artifacts: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count } = useGeneratedArtifactsCount({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="artifacts"
          title="Artifacts"
          count={count}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body}
        />
      );
    },
    links: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count } = useSortedLinksCount({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="links"
          title="Links"
          count={count}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body7}
        />
      );
    },
    modifiedFiles: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count } = useChangedFilesCount({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="modifiedFiles"
          title="Modified Files"
          count={count}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={Body3}
        />
      );
    },
    uploads: function ({ cascadeId: cascadeId, panelScope: panelScope, onOpened: onOpened }) {
      var { count: count } = useSortedUploadsCount({
        cascadeId: cascadeId,
        panelScope: panelScope,
      });
      return (
        <OverviewSection
          sectionId="uploads"
          title="Uploads"
          count={count}
          cascadeId={cascadeId}
          panelScope={panelScope}
          onOpened={onOpened}
          Body={OverviewUploadsSectionBody}
        />
      );
    },
  };
  CLIENT_OVERVIEW_SECTIONS = buildClientOverviewSections(OVERVIEW_SECTION_CONFIGS);
  OUTPUTS_OVERVIEW_SECTIONS = buildClientOverviewSections(OUTPUTS_OVERVIEW_SECTION_CONFIGS);
  OverviewToggleIconButton = React.forwardRef(
    (
      {
        isOpen: isOpen,
        hasActivity: hasActivity,
        onClick: onClick,
        onPointerDownCapture: onPointerDownCapture,
        ...restProps
      },
      ref
    ) => {
      var dataTooltipId = useStableUuid(),
        logClickEvent = useLogClickEvent(),
        undefinedRef = React.useRef(),
        keybindingLabel = useKeybindingLabel("toggleOverviewPanel");
      return (
        <>
          <HeaderButtonIcon
            {...restProps}
            ref={ref}
            iconName="article"
            onPointerDownCapture={(event) => {
              if (event.button === 0) {
                undefinedRef.current = isOpen;
              }
              onPointerDownCapture?.(event);
            }}
            onClick={(event) => {
              var wasOpen = event.detail > 0 ? (undefinedRef.current ?? isOpen) : isOpen;
              undefinedRef.current = undefined;
              logClickEvent(
                analyticsEvents.OVERVIEW_PANEL_TOGGLE,
                "titlebar_toggle_overview_panel",
                {
                  extra: {
                    action: wasOpen ? "close" : "open",
                    trigger: "titlebar",
                  },
                }
              );
              if (wasOpen === isOpen) {
                onClick?.(event);
              }
            }}
            state={isOpen ? "selected" : "normal"}
            showAttentionDot={hasActivity && !isOpen}
            dataTooltipId={dataTooltipId}
            dataTestId="toggle-overview-panel"
            data-overview-panel-toggle=""
            aria-label="Toggle Overview Panel"
          />
          <CompactTooltipBaseUi id={dataTooltipId} delayShow={300} place="bottom">
            Toggle Overview Panel
            {keybindingLabel && (
              <span className="ml-1 text-muted-foreground">{keybindingLabel}</span>
            )}
          </CompactTooltipBaseUi>
        </>
      );
    }
  );
  OverviewToggleIconButton.displayName = "OverviewToggleIconButton";
  OpenEditorButtonBase = React.forwardRef(
    ({ children: children, className: className, ...restProps }, ref) => (
      <Button
        ref={ref}
        variant="outline"
        size="sm"
        className={joinClassNames(
          "flex items-center gap-1.5 px-2 h-7 border border-border rounded-md transition-colors !text-compact whitespace-nowrap hover:bg-secondary text-secondary-foreground hover:text-foreground",
          className
        )}
        {...restProps}
      >
        {children}
      </Button>
    )
  );
  OpenEditorButtonBase.displayName = "OpenEditorButtonBase";
  COORDINATOR_ICON_OPTIONS = [
    {
      id: "smart_toy",
      label: "Robot",
    },
    {
      id: "account_tree",
      label: "Tree",
    },
    {
      id: "hub",
      label: "Hub",
    },
    {
      id: "tune",
      label: "Sliders",
    },
    {
      id: "terminal",
      label: "Terminal window",
    },
    {
      id: "terminal_2",
      label: "Command prompt",
    },
    {
      id: "code_blocks",
      label: "Code",
    },
    {
      id: "auto_awesome",
      label: "Sparkles",
    },
    {
      id: "build",
      label: "Wrench",
    },
    {
      id: "shield",
      label: "Shield",
    },
    {
      id: "speed",
      label: "Speedometer",
    },
    {
      id: "speed_2",
      label: "Gauge",
    },
    {
      id: "visibility",
      label: "Eye",
    },
    {
      id: "science",
      label: "Flask",
    },
    {
      id: "radar",
      label: "Radar",
    },
    {
      id: "robot_2",
      label: "Bot",
    },
  ];
  COORDINATOR_RESOURCE_LABELS = {
    google3: "google3",
    none: "None",
  };
  nonEmptyTrajectoryIdSelector = {
    selector: (state) => (selector5(state) ? selector2(state) : undefined),
  };
  PENDING_CONVERSATION_STATUS = {
    status: "pending",
    label: "Starting the conversation\u2026",
  };
  TitlebarCopySubmenu = ({ actions: actions }) =>
    actions.length === 0 ? null : (
      <OverlayMenuSubmenu title="Copy">
        <OverlayMenuSubmenuTrigger>
          <SymbolIcon
            name="content_copy"
            size={16}
            className="text-secondary-foreground shrink-0"
          />
          <span>Copy</span>
        </OverlayMenuSubmenuTrigger>
        <DropdownMenuContent side="right" align="start" className="min-w-[180px]">
          {actions.map((item, index) => (
            <DropdownMenuItem key={`copy-${index}`} onClick={item.onClick}>
              <span className="truncate">{item.label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </OverlayMenuSubmenu>
    );
  TitlebarForkSubmenu = ({ actions: actions }) =>
    actions.length === 0 ? null : (
      <OverlayMenuSubmenu title="Fork">
        <OverlayMenuSubmenuTrigger>
          <SymbolIcon name="fork_left" size={16} className="text-secondary-foreground shrink-0" />
          <span>Fork</span>
        </OverlayMenuSubmenuTrigger>
        <DropdownMenuContent side="right" align="start" className="min-w-[180px]">
          {actions.map((item, index) => (
            <DropdownMenuItem key={`fork-${index}`} onClick={item.onClick}>
              <span className="truncate">{item.label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </OverlayMenuSubmenu>
    );
  TitlebarSplitSubmenu = ({ actions: actions }) =>
    actions.length === 0 ? null : (
      <OverlayMenuSubmenu>
        <OverlayMenuSubmenuTrigger>
          <SymbolIcon
            name="splitscreen_vertical_add"
            size={16}
            className="text-secondary-foreground shrink-0"
          />
          <span>Split</span>
        </OverlayMenuSubmenuTrigger>
        <DropdownMenuContent side="right" align="start" className="min-w-[180px]">
          {actions.map((item, index) => (
            <DropdownMenuItem key={`split-${index}`} onClick={item.onClick}>
              <span className="truncate">{item.label}</span>
              {item.shortcut && (
                <span className="ml-auto shrink-0 text-sm text-muted-foreground pl-4 select-none">
                  {item.shortcut}
                </span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </OverlayMenuSubmenu>
    );
  QrCodeLinkModal = ({
    isOpen: isOpen,
    onClose: onClose,
    title: title,
    description: description,
    link: link,
    qrAriaLabel: qrAriaLabel,
  }) => (
    <CompactModal isOpen={isOpen} onClose={onClose} className="min-h-[200px]" ariaLabel={title}>
      <RemoteLinkQrDialogBody
        title={title}
        description={description}
        link={link}
        qrAriaLabel={qrAriaLabel}
      />
    </CompactModal>
  );
  vmTitlebarReadySelector = {
    selector: (a, b) => !a || (!!b && !a.has(b)),
  };
  ServiceAnnouncementBanner = () => {
    var bannerContent = useFeatureManager(),
      serviceAnnouncementBannerFeature = bannerContent.get("serviceAnnouncementBannerFeature"),
      markdownTextToLinkFeature = bannerContent.get("markdownTextToLinkFeature"),
      splitLinks = useBuildBindings()?.googleInternalLinks?.splitLinks,
      observableState = useObservableState(serviceAnnouncementBannerFeature ?? undefined),
      [isDismissed, setIsDismissed] = usePersistentState(
        observableState ? `jetbox_service_announcement_banner_dismissed_${observableState}` : "",
        (value) => String(value),
        (rawValue) => rawValue === "true",
        false
      );
    bannerContent = React.useMemo(
      () =>
        observableState
          ? markdownTextToLinkFeature && splitLinks
            ? splitLinks(observableState).map((item, index) =>
                item.url ? (
                  <a
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline hover:text-primary/80 transition-colors"
                  >
                    {item.text}
                  </a>
                ) : (
                  <React.Fragment key={index}>{item.text}</React.Fragment>
                )
              )
            : observableState
          : null,
      [observableState, markdownTextToLinkFeature, splitLinks]
    );
    return !observableState || isDismissed ? null : (
      <div
        role="status"
        aria-live="polite"
        data-testid="jetbox-service-announcement-banner"
        className="mx-2 bg-muted border border-border rounded-md px-3 py-1 flex items-center gap-2.5 text-foreground shadow-sm shrink-0 z-20"
      >
        <SymbolIcon name="warning" className="h-4 w-4 shrink-0 text-yellow-500" />
        <div className="flex-1 min-w-0 break-words leading-snug">{bannerContent}</div>
        <button
          type="button"
          onClick={() => {
            setIsDismissed(true);
          }}
          aria-label="Dismiss service announcement"
          className="shrink-0 p-0.5 -mr-1 text-muted-foreground hover:text-foreground hover:bg-muted/80 rounded transition-colors"
          title="Dismiss service announcement"
        >
          <SymbolIcon name="close" size={16} />
        </button>
      </div>
    );
  };
  TitleBar = ({
    cascadeId: cascadeId,
    isPane = false,
    paneId: paneId,
    isTopLeftMost = true,
    isTopRightMost = true,
    dragRef: dragRef,
    onPointerDown: onPointerDown,
    titleSlot: titleSlot,
  }) => {
    var { dragStyle: dragStyle } = useDesktopWindowDragStyle(),
      hideTitleBar = useFeatureManager().get("titlebarComponent")?.hideTitleBar ?? false,
      showAnnouncementInTitlebar = useShowAnnouncementInTitlebar(cascadeId, isPane);
    return hideTitleBar ? null : (
      <div
        ref={dragRef}
        onPointerDown={onPointerDown}
        className={joinClassNames(
          "flex w-full min-w-0 select-none items-center justify-between overflow-hidden",
          "@container/titlebar",
          isPane && "relative"
        )}
        style={{
          height: isPane ? 40 : "100%",
          minHeight: 40,
          ...(onPointerDown
            ? {
                cursor: "grab",
                touchAction: "none",
              }
            : {}),
          ...(isPane ? {} : dragStyle),
        }}
      >
        <TitlebarLeadingSection
          cascadeId={cascadeId}
          isTopLeftMost={isTopLeftMost}
          titleSlot={titleSlot}
        />
        {showAnnouncementInTitlebar && (
          <div
            className="flex-1 min-w-0 py-0.5 select-text"
            style={style3}
            data-testid="titlebar-service-announcement-slot"
          >
            <ServiceAnnouncementBanner />
          </div>
        )}
        <TitlebarRightActionsWithHubUrl
          cascadeId={cascadeId}
          isPane={isPane}
          paneId={paneId}
          isTopRightMost={isTopRightMost}
        />
      </div>
    );
  };
  MobileHeader = React.memo(function () {
    var featureManager = useFeatureManager(),
      isHomeOpen = useIsHomeOpen(),
      leaveConversation = useLeaveConversation(),
      { product: product } = useAgentWindowConfig(),
      openProjectSettings = useOpenProjectSettings(),
      settingsFeature = featureManager.get("settingsFeature"),
      commandsService = useCommandsService(),
      logClickEvent = useLogClickEvent(),
      dispatch = useDispatch(),
      isSidePanelOpen = useIsSidePanelOpen(),
      showAttentionDot = useIsAuxPaneRedesignEnabled(),
      handleClick = useIsOutputsOverviewMode(),
      panelScope = usePanelScope(),
      cascadeId = useActiveCascadeId(),
      pluginViewInfo = useViewId();
    pluginViewInfo = usePluginViewInfo(pluginViewInfo);
    var machineSwitcher = useHasSubagentNeedsAttention(
      !showAttentionDot || isHomeOpen || handleClick || isSidePanelOpen ? undefined : cascadeId
    );
    showAttentionDot = showAttentionDot && !handleClick && machineSwitcher && !isSidePanelOpen;
    handleClick = React.useCallback(() => {
      if (panelScope) {
        dispatch(
          setSidePanelOpen({
            panelScope: panelScope,
            isOpen: !isSidePanelOpen,
          })
        );
      }
    }, [dispatch, panelScope, isSidePanelOpen]);
    machineSwitcher = featureManager.get("machineSwitcher");
    var runtimeEnvironment = featureManager.runtimeEnvironment,
      environmentFeature = featureManager.get("environmentFeature"),
      handleClick2 = featureManager.get("remoteControlReload");
    featureManager = featureManager.get("avatarSpacer") ?? false;
    return (
      <div
        className={`flex items-center justify-between w-full pl-2 gap-2 border-b border-border ${featureManager ? "" : "pr-4"}`}
        style={{
          height: "calc(48px + env(safe-area-inset-top))",
          paddingTop: "env(safe-area-inset-top)",
        }}
      >
        <div className="flex items-center min-w-0 flex-1 gap-1">
          {isHomeOpen ? (
            <>
              {product.isGoogleInternal ? (
                <span className="font-medium text-foreground px-2">Jetski</span>
              ) : (
                <AntigravityColorLogo className="!h-[18px] !w-[18px] shrink-0 mx-2" />
              )}
              {machineSwitcher ? (
                <div className="min-w-0 flex-1 max-w-[220px]">
                  {React.createElement(machineSwitcher)}
                </div>
              ) : (
                runtimeEnvironment.isInIframe &&
                environmentFeature && (
                  <MobileEnvironmentSwitcherButton environmentFeature={environmentFeature} />
                )
              )}
            </>
          ) : (
            <>
              <HeaderButtonIcon
                iconName="arrow_back"
                onClick={() => {
                  leaveConversation();
                }}
                aria-label="Back to home"
                dataTestId="mobile-back-to-home"
                size="icon-touch"
              />
              {pluginViewInfo ? (
                <span
                  className="truncate font-medium text-foreground px-1"
                  data-testid="mobile-plugin-view-title"
                >
                  {pluginViewInfo.title}
                </span>
              ) : (
                <HeaderBreadcrumbNav cascadeId={cascadeId} hideWorkspace disableRename />
              )}
            </>
          )}
        </div>
        <div className="flex items-center shrink-0 gap-1">
          {!isHomeOpen && (
            <>
              <TitlebarMoreActionsMenu cascadeId={cascadeId} />
              {panelScope !== undefined && (
                <HeaderButtonIcon
                  iconName="dock_to_bottom"
                  onClick={handleClick}
                  aria-label="Toggle Side Panel"
                  dataTestId="mobile-toggle-aux-sidebar"
                  size="icon-touch"
                  showAttentionDot={showAttentionDot}
                />
              )}
            </>
          )}
          {isHomeOpen && commandsService && (
            <HeaderButtonIcon
              iconName="search"
              onClick={() => {
                logClickEvent(analyticsEvents.CONVERSATION_PICKER_OPEN, "sidebar_search_button");
                commandsService.executeCommand("openConvoPicker");
              }}
              aria-label="Search Conversations"
              dataTestId="mobile-search-conversations"
              size="icon-touch"
            />
          )}
          {isHomeOpen && settingsFeature && (
            <HeaderButtonIcon
              iconName="settings"
              onClick={() => {
                openProjectSettings({
                  targetScreen: "General",
                });
              }}
              aria-label="Settings"
              dataTestId="mobile-open-settings"
              size="icon-touch"
            />
          )}
          {isHomeOpen && handleClick2 && (
            <HeaderButtonIcon
              iconName="refresh"
              onClick={handleClick2}
              aria-label="Reload app"
              dataTestId="mobile-reload-app"
              size="icon-touch"
            />
          )}
          {featureManager && <MobileAvatarSpacer />}
        </div>
      </div>
    );
  });
  ClientExperienceBadge = () => {
    var clientExperienceTag = useSelector(selectUserStatus)?.userTier?.clientExperienceTag;
    return clientExperienceTag ? (
      <div className="text-sm font-medium bg-muted rounded px-1 py-0.5 ml-1">
        <span>{clientExperienceTag}</span>
      </div>
    ) : null;
  };
  SettingsWindowView = ({ titleBarHeight: titleBarHeight }) => {
    var agentWindowConfig = useAgentWindowConfig(),
      dispatch = useDispatch();
    React.useEffect(() => {
      if (agentWindowConfig.settingsManagerTargetProjectId) {
        dispatch(setContextProjectId(agentWindowConfig.settingsManagerTargetProjectId));
        dispatch(
          navigateToProjectScreen({
            projectId: agentWindowConfig.settingsManagerTargetProjectId,
          })
        );
        if (agentWindowConfig.settingsManagerTargetScreen) {
          dispatch(setActiveScreen(agentWindowConfig.settingsManagerTargetScreen));
        }
      } else {
        if (agentWindowConfig.settingsManagerTargetWorkspaceUri) {
          dispatch(
            navigateToWorkspaceScreen({
              workspaceUri: agentWindowConfig.settingsManagerTargetWorkspaceUri,
            })
          );
        } else {
          if (agentWindowConfig.settingsManagerTargetScreen) {
            dispatch(setActiveScreen(agentWindowConfig.settingsManagerTargetScreen));
          }
        }
      }
    }, [
      agentWindowConfig.settingsManagerTargetScreen,
      agentWindowConfig.settingsManagerTargetWorkspaceUri,
      agentWindowConfig.settingsManagerTargetProjectId,
      dispatch,
    ]);
    var hideTitleBar = useFeatureManager().get("settings")?.hideTitleBar ?? false;
    return (
      <ThemeProvider>
        <SettingsWindowCommandHandler />
        {hideTitleBar ? (
          <SettingsView />
        ) : (
          <SplitPane
            axis={1}
            sizingStrategy={{
              size: titleBarHeight,
              for: "first",
            }}
            first={<SettingsWindowTitleBar />}
            second={<SettingsView />}
          />
        )}
      </ThemeProvider>
    );
  };
  SettingsWindowTitleBar = () => {
    var selector = useSelector(selectActiveSettingsScreen),
      showAvatarSpacer = useFeatureManager().get("avatarSpacer") ?? false,
      isMobileLayout = useIsMobileLayout();
    return (
      <div
        className="w-full h-full flex justify-between items-center bg-background"
        style={{
          WebkitAppRegion: "drag",
        }}
      >
        <div className="flex items-center justify-center w-full gap-2">
          <div className="text-sm">
            {"Settings - "}
            {selector}
          </div>
          <ClientExperienceBadge />
        </div>
        <div
          className="flex items-center gap-1 shrink-0"
          style={{
            WebkitAppRegion: "no-drag",
          }}
        >
          {showAvatarSpacer && isMobileLayout && <MobileAvatarSpacer />}
        </div>
      </div>
    );
  };
  component5 = () => {
    var { uri: uri, cascadeId: cascadeId } = useRouterState({
        select: (routerState) => {
          routerState = routerState.location.search;
          return {
            uri: routerState.uri,
            cascadeId: routerState.cascadeId,
          };
        },
      }),
      value = useFeatureManager().get("remoteAi");
    if (!uri)
      return (
        <div className="p-4 text-error">Error: No artifact URI provided in URL parameters.</div>
      );
    if (!value?.available && isRemoteBrainArtifactUri(uri))
      return (
        <div className="p-4 text-error">
          Error: Artifacts from remote conversations are not available here.
        </div>
      );
    value = cascadeId || (uri ? extractBrainCascadeId(uri) : undefined) || "";
    return (
      <div
        className="h-full w-full overflow-hidden bg-background"
        style={{
          height: "100dvh",
          width: "100vw",
        }}
      >
        <ConversationLocationProvider value={value}>
          <Provider2 value={value || "home"}>
            <SidePanelArtifactView
              sidePanelArtifactViewState={{
                artifact: createArtifactRef(uri),
                cascadeId: value,
              }}
              artifactViewType="editor"
            />
          </Provider2>
        </ConversationLocationProvider>
      </div>
    );
  };
  JslogContainerContext = React.createContext(null);
  SetJslogRootContext = React.createContext(() => {});
  JSLOG_TRACK_IMPRESSION = ["impression"];
  component6 = () => {
    var BattleModeFeature = useFeatureManager().get("battleModeFeature"),
      battleId = useBattleId();
    useViewJslogImpression("BATTLE_MODE_VIEW");
    return BattleModeFeature?.battleModeViewComponent ? (
      battleId ? (
        <div className="relative w-full h-full isolate">
          <BattleModeFeature.battleModeViewComponent key={battleId} />
        </div>
      ) : null
    ) : (
      <div className="flex items-center justify-center h-full text-description-foreground">
        Best of N mode is not available
      </div>
    );
  };
  useBidirectionalPagination = ({
    sectionRefsMap: sectionRefsMap,
    requestPageUpdate: requestPageUpdate,
    currentItemsSlice: currentItemsSlice,
    currentTotalItems: currentTotalItems,
    viewportRef: viewportRef,
    config: config,
    disableAutomaticTrigger = false,
    requiredStartIndex: requiredStartIndex,
    minStartIndex = 0,
    pauseTopRetryOnFailure = false,
    itemsUpdateKey: itemsUpdateKey,
    pauseAutomaticTopExpansion = false,
    onTopSentinelExit: onTopSentinelExit,
  }) => {
    var latestRef4 = useLatestRef4(disableAutomaticTrigger),
      latestRef42 = useLatestRef4(requiredStartIndex),
      latestRef43 = useLatestRef4(minStartIndex),
      latestRef44 = useLatestRef4(pauseTopRetryOnFailure),
      latestRef45 = useLatestRef4(pauseAutomaticTopExpansion),
      latestRef46 = useLatestRef4(onTopSentinelExit),
      ref = React.useRef();
    if (!ref.current) {
      ref.current = new ThrottledRunner(config.timing.throttleMs);
    }
    var throttledRunner = ref.current,
      topSentinelRef = React.useRef(null),
      bottomSentinelRef = React.useRef(null),
      latestRef47 = useLatestRef4(currentItemsSlice),
      latestRef48 = useLatestRef4(currentTotalItems),
      latestRef49 = useLatestRef4(itemsUpdateKey),
      [olderLoadState, setOlderLoadState] = React.useState(),
      olderLoadStateRef = useLatestRef4(olderLoadState),
      olderLoadStatus =
        olderLoadState?.phase === "inFlight"
          ? "loading"
          : olderLoadState?.phase === "error"
            ? "error"
            : olderLoadState?.phase === "resolved" &&
                olderLoadState.itemsUpdateKey === itemsUpdateKey &&
                areSliceRangesEqual(olderLoadState.slice, currentItemsSlice)
              ? "loading"
              : "idle",
      ref2 = React.useRef(false),
      undefinedRef = React.useRef(undefined),
      undefinedRef5 = React.useRef(undefined),
      undefinedRef2 = React.useRef(undefined),
      ref3 = React.useRef(),
      ref4 = React.useRef(),
      undefinedRef3 = React.useRef(undefined),
      undefinedRef4 = React.useRef(undefined),
      beginOlderLoad = React.useCallback((current) => {
        undefinedRef.current = current;
        setOlderLoadState({
          phase: "inFlight",
        });
      }, []),
      finishOlderLoad = React.useCallback(
        (slice, isError) => {
          if (isError) {
            undefinedRef.current = undefined;
            setOlderLoadState({
              phase: "error",
            });
          } else {
            setOlderLoadState(
              areSliceRangesEqual(latestRef47.current, slice)
                ? {
                    phase: "resolved",
                    slice: slice,
                    itemsUpdateKey: latestRef49.current,
                  }
                : undefined
            );
          }
        },
        [latestRef49, latestRef47]
      ),
      getPendingTargetSlice = React.useCallback(() => {
        var pendingUpdate = undefinedRef2.current;
        if (pendingUpdate)
          if (Date.now() >= pendingUpdate.expiresAt) undefinedRef2.current = undefined;
          else return pendingUpdate.targetSlice;
      }, []),
      scheduleRetry = React.useCallback((delayMs) => {
        clearTimeout(undefinedRef4.current);
        undefinedRef4.current = setTimeout(() => {
          undefinedRef4.current = undefined;
          ref4.current?.();
        }, delayMs);
      }, []),
      { shouldSkip: shouldSkip, recordUpdateRequest: recordUpdateRequest } =
        useOppositeDirectionCooldown(config),
      current = React.useCallback(async () => {
        if (!ref2.current && undefinedRef5.current !== undefined) {
          var current = undefinedRef5.current,
            effectiveSlice = getPendingTargetSlice() ?? latestRef47.current;
          a: {
            let totalItems = latestRef48.current,
              effectiveMinStart = Math.max(0, latestRef43.current ?? 0);
            if (!(current < effectiveMinStart || current >= totalItems)) {
              var ra = normalizeSliceRange(effectiveSlice, totalItems);
              if (!(current >= ra.startIndex && current < ra.endIndexExclusive)) {
                var startIndex = Math.max(effectiveMinStart, current - 15);
                if (current < ra.startIndex && ra.startIndex - current <= 50) {
                  var targetSlice = {
                    startIndex: startIndex,
                    endIndexExclusive: effectiveSlice.endIndexExclusive,
                  };
                  break a;
                }
                ra = current + 50;
                targetSlice = {
                  startIndex: startIndex,
                  endIndexExclusive: ra >= totalItems ? undefined : ra,
                };
                break a;
              }
            }
            targetSlice = undefined;
          }
          undefinedRef5.current = undefined;
          undefinedRef.current = undefined;
          setOlderLoadState(undefined);
          if (targetSlice && !areSliceRangesEqual(effectiveSlice, targetSlice)) {
            throttledRunner.cancel();
            if (undefinedRef3.current !== undefined) {
              cancelAnimationFrame(undefinedRef3.current);
              undefinedRef3.current = undefined;
            }
            clearTimeout(undefinedRef4.current);
            undefinedRef4.current = undefined;
            undefinedRef2.current = {
              targetSlice: targetSlice,
              expiresAt: Infinity,
            };
            ref2.current = true;
            try {
              await requestPageUpdate(targetSlice);
              undefinedRef2.current = {
                targetSlice: targetSlice,
                expiresAt: Date.now() + 1e3,
              };
            } catch {
              undefined;
              undefinedRef2.current = undefined;
              if (undefinedRef5.current === undefined) {
                undefinedRef5.current = current;
                scheduleRetry(config.timing.retryDelayMs);
                return;
              }
            } finally {
              ref2.current = false;
            }
            if (undefinedRef5.current !== undefined) {
              ref3.current?.();
            } else {
              if (areSliceRangesEqual(latestRef47.current, targetSlice)) {
                ref4.current?.();
              }
            }
          }
        }
      }, [
        config.timing.retryDelayMs,
        throttledRunner,
        getPendingTargetSlice,
        latestRef43,
        requestPageUpdate,
        scheduleRetry,
        latestRef47,
        latestRef48,
      ]);
    ref3.current = current;
    var evaluatePagination = React.useCallback(async () => {
        if (!(ref2.current || (latestRef4.current && undefinedRef5.current === undefined))) {
          if (undefinedRef3.current !== undefined) {
            cancelAnimationFrame(undefinedRef3.current);
          }
          undefinedRef3.current = requestAnimationFrame(async () => {
            undefinedRef3.current = undefined;
            if (!ref2.current)
              if (undefinedRef5.current !== undefined) current();
              else if (!latestRef4.current) {
                var viewport = viewportRef.current,
                  topSentinel = topSentinelRef.current,
                  bottomSentinel = bottomSentinelRef.current;
                if (viewport && topSentinel && bottomSentinel) {
                  var itemsSlice = latestRef47.current,
                    totalItems = latestRef48.current,
                    pendingSlice = getPendingTargetSlice();
                  if (!pendingSlice || areSliceRangesEqual(itemsSlice, pendingSlice)) {
                    undefinedRef2.current = undefined;
                    var sectionElements = sectionRefsMap.current,
                      requiredStart = latestRef42.current,
                      effectiveMinStart = Math.max(0, latestRef43.current ?? 0),
                      normalizedSlice = normalizeSliceRange(itemsSlice, totalItems);
                    if (sectionElements) {
                      {
                        let clampedMinStart = Math.max(0, effectiveMinStart ?? 0),
                          clampedRequiredStart =
                            requiredStart !== undefined
                              ? Math.max(clampedMinStart, requiredStart)
                              : undefined,
                          sliceRange = normalizeSliceRange(itemsSlice, totalItems),
                          shouldExpandTop =
                            (sliceRange.startIndex > clampedMinStart &&
                              isSentinelWithinRadius(
                                topSentinel,
                                viewport,
                                config.trigger.innerRadiusPx
                              )) ||
                            (clampedRequiredStart !== undefined &&
                              sliceRange.startIndex > clampedRequiredStart),
                          shouldExpandBottom =
                            sliceRange.endIndexExclusive < totalItems &&
                            isSentinelWithinRadius(
                              bottomSentinel,
                              viewport,
                              config.trigger.innerRadiusPx
                            );
                        var outerRadiusPx = config.trigger.outerRadiusPx;
                        let boundingClientRect = viewport.getBoundingClientRect(),
                          boundingClientRect2 = topSentinel.getBoundingClientRect();
                        var shouldContractTop =
                          boundingClientRect2.bottom < boundingClientRect.top - outerRadiusPx ||
                          boundingClientRect2.top > boundingClientRect.bottom + outerRadiusPx;
                        if (shouldExpandTop || shouldExpandBottom || shouldContractTop) {
                          var expansionBatchSize = computeExpansionBatchSize(
                              sliceRange.endIndexExclusive - sliceRange.startIndex,
                              config
                            ),
                            startIndex = itemsSlice.startIndex;
                          if (shouldExpandTop) {
                            let expandedStartIndex = Math.max(
                              clampedMinStart,
                              sliceRange.startIndex - expansionBatchSize
                            );
                            startIndex =
                              clampedRequiredStart !== undefined
                                ? Math.min(expandedStartIndex, clampedRequiredStart)
                                : expandedStartIndex;
                            if (itemsSlice.startIndex < 0) {
                              startIndex -= totalItems;
                            }
                          } else if (shouldContractTop) {
                            let boundingClientRect = viewport.getBoundingClientRect(),
                              contractedWindowStartIndex = findContractedWindowStartIndex(
                                sectionElements,
                                boundingClientRect,
                                sliceRange.startIndex,
                                config,
                                clampedRequiredStart
                              );
                            if (contractedWindowStartIndex !== undefined) {
                              startIndex = contractedWindowStartIndex;
                              if (itemsSlice.startIndex < 0) {
                                startIndex -= totalItems;
                              }
                            }
                          }
                          var endIndexExclusive = itemsSlice.endIndexExclusive;
                          if (shouldExpandBottom) {
                            endIndexExclusive = Math.min(
                              totalItems,
                              sliceRange.endIndexExclusive + expansionBatchSize
                            );
                            if (endIndexExclusive === totalItems) endIndexExclusive = undefined;
                            else if (
                              itemsSlice.endIndexExclusive === undefined ||
                              itemsSlice.endIndexExclusive < 0
                            )
                              endIndexExclusive -= totalItems;
                          }
                          var candidateSlice = {
                            startIndex: startIndex,
                            endIndexExclusive: endIndexExclusive,
                          };
                        } else candidateSlice = undefined;
                      }
                      var nextSlice = (viewport = candidateSlice)
                        ? {
                            startIndex: Math.max(
                              effectiveMinStart,
                              normalizeSliceRange(viewport, totalItems).startIndex
                            ),
                            endIndexExclusive: viewport.endIndexExclusive,
                          }
                        : itemsSlice.startIndex < 0
                          ? {
                              startIndex: Math.max(effectiveMinStart, normalizedSlice.startIndex),
                              endIndexExclusive: itemsSlice.endIndexExclusive,
                            }
                          : undefined;
                      if (nextSlice && !areSliceRangesEqual(itemsSlice, nextSlice)) {
                        var isExpandingBottom =
                            normalizeSliceRange(nextSlice, totalItems).endIndexExclusive >
                            normalizedSlice.endIndexExclusive,
                          needsRequiredStart =
                            requiredStart !== undefined &&
                            requiredStart < normalizedSlice.startIndex;
                        if (
                          undefinedRef.current !== undefined &&
                          normalizedSlice.startIndex <=
                            Math.max(undefinedRef.current, effectiveMinStart)
                        ) {
                          undefinedRef.current = undefined;
                        }
                        var inFlightTopStartIndex = undefinedRef.current;
                        if (inFlightTopStartIndex !== undefined) {
                          if (!(
                            isExpandingBottom ||
                            (requiredStart !== undefined && requiredStart < inFlightTopStartIndex)
                          ))
                            return;
                          nextSlice = {
                            startIndex: Math.min(nextSlice.startIndex, inFlightTopStartIndex),
                            endIndexExclusive: nextSlice.endIndexExclusive,
                          };
                        }
                        if (
                          nextSlice.startIndex < normalizedSlice.startIndex &&
                          !needsRequiredStart &&
                          (latestRef45.current ||
                            (latestRef44.current && olderLoadStateRef.current?.phase === "error"))
                        ) {
                          if (!isExpandingBottom) return;
                          nextSlice = {
                            startIndex: Math.max(effectiveMinStart, normalizedSlice.startIndex),
                            endIndexExclusive: nextSlice.endIndexExclusive,
                          };
                        }
                        var startIndex2 = nextSlice.startIndex,
                          db = startIndex2 < normalizedSlice.startIndex;
                        if (shouldSkip(itemsSlice, nextSlice, totalItems)) {
                          if (db || isExpandingBottom)
                            scheduleRetry(
                              config.timing.oppositeDirectionCooldownMs ||
                                config.timing.retryDelayMs
                            );
                        } else {
                          ref2.current = true;
                          var shouldTrackOlderLoad = db && latestRef44.current;
                          if (shouldTrackOlderLoad) {
                            beginOlderLoad(startIndex2);
                          }
                          try {
                            await requestPageUpdate(nextSlice);
                            recordUpdateRequest(itemsSlice, nextSlice, totalItems);
                            if (shouldTrackOlderLoad) {
                              finishOlderLoad(itemsSlice, false);
                            }
                          } catch {
                            undefined;
                            if (shouldTrackOlderLoad) {
                              finishOlderLoad(itemsSlice, true);
                            }
                            if (!(shouldTrackOlderLoad && !isExpandingBottom)) {
                              scheduleRetry(config.timing.retryDelayMs);
                            }
                          } finally {
                            ref2.current = false;
                            if (undefinedRef5.current !== undefined) {
                              current();
                            }
                            if (!(
                              ref2.current ||
                              (areSliceRangesEqual(latestRef47.current, itemsSlice) &&
                                latestRef48.current === totalItems &&
                                latestRef42.current === requiredStart)
                            )) {
                              ref4.current?.();
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
          });
        }
      }, [
        requestPageUpdate,
        beginOlderLoad,
        finishOlderLoad,
        viewportRef,
        sectionRefsMap,
        config,
        latestRef47,
        latestRef48,
        recordUpdateRequest,
        shouldSkip,
        scheduleRetry,
        latestRef4,
        latestRef44,
        latestRef45,
        olderLoadStateRef,
        latestRef42,
        latestRef43,
        getPendingTargetSlice,
        current,
      ]),
      current2 = React.useCallback(() => {
        throttledRunner.queue(evaluatePagination);
      }, [throttledRunner, evaluatePagination]);
    ref4.current = current2;
    React.useEffect(
      () => () => {
        ref.current?.cancel();
        if (undefinedRef3.current) {
          cancelAnimationFrame(undefinedRef3.current);
        }
        clearTimeout(undefinedRef4.current);
      },
      []
    );
    React.useEffect(() => {
      var intersectionObserver = new IntersectionObserver(
          (entries) => {
            var topEntry = entries.find((item) => item.target === topSentinelRef.current);
            if (topEntry?.isIntersecting) {
              undefinedRef.current = undefined;
            } else {
              if (topEntry) {
                latestRef46.current?.();
              }
            }
            if (entries.some((item) => item.isIntersecting)) {
              current2();
            }
          },
          {
            root: viewportRef.current,
            rootMargin: `${config.trigger.innerRadiusPx}px 0px`,
          }
        ),
        intersectionObserver2 = new IntersectionObserver(
          (entries) => {
            if (entries.some((item) => !item.isIntersecting)) {
              current2();
            }
          },
          {
            root: viewportRef.current,
            rootMargin: `${config.trigger.outerRadiusPx}px 0px`,
          }
        );
      if (topSentinelRef.current) {
        intersectionObserver.observe(topSentinelRef.current);
        intersectionObserver2.observe(topSentinelRef.current);
      }
      if (bottomSentinelRef.current) {
        intersectionObserver.observe(bottomSentinelRef.current);
      }
      return () => {
        intersectionObserver.disconnect();
        intersectionObserver2.disconnect();
      };
    }, [
      viewportRef,
      current2,
      latestRef46,
      config.trigger.innerRadiusPx,
      config.trigger.outerRadiusPx,
    ]);
    React.useEffect(() => {
      if (!disableAutomaticTrigger) {
        current2();
        return () => {
          if (undefinedRef3.current !== undefined) {
            cancelAnimationFrame(undefinedRef3.current);
          }
        };
      }
    }, [current2, currentItemsSlice, disableAutomaticTrigger, requiredStartIndex, minStartIndex]);
    var triggerManualUpdate = React.useCallback(
        async (direction) => {
          if (ref2.current) return false;
          let itemsSlice = latestRef47.current,
            totalItems = latestRef48.current,
            requiredStart = latestRef42.current;
          {
            let effectiveMinStart = Math.max(0, latestRef43.current ?? 0),
              normalizedSlice = normalizeSliceRange(itemsSlice, totalItems),
              expansionBatchSize = computeExpansionBatchSize(
                normalizedSlice.endIndexExclusive - normalizedSlice.startIndex,
                config
              );
            if (direction === "top" && normalizedSlice.startIndex > effectiveMinStart)
              var nextSlice = {
                startIndex: Math.max(
                  effectiveMinStart,
                  normalizedSlice.startIndex - expansionBatchSize
                ),
                endIndexExclusive: itemsSlice.endIndexExclusive,
              };
            else if (direction === "bottom" && normalizedSlice.endIndexExclusive < totalItems) {
              if (itemsSlice.endIndexExclusive !== undefined && itemsSlice.endIndexExclusive < 0) {
                let nextNegativeEnd = itemsSlice.endIndexExclusive + expansionBatchSize;
                nextSlice = {
                  startIndex: itemsSlice.startIndex,
                  endIndexExclusive: nextNegativeEnd >= 0 ? undefined : nextNegativeEnd,
                };
              } else {
                var nextEndIndex = Math.min(
                  totalItems,
                  normalizedSlice.endIndexExclusive + expansionBatchSize
                );
                nextSlice = {
                  startIndex: itemsSlice.startIndex,
                  endIndexExclusive: nextEndIndex === totalItems ? undefined : nextEndIndex,
                };
              }
            } else nextSlice = undefined;
          }
          if (!nextSlice || areSliceRangesEqual(itemsSlice, nextSlice)) return false;
          direction = direction === "top";
          ref2.current = true;
          if (direction) {
            beginOlderLoad(normalizeSliceRange(nextSlice, totalItems).startIndex);
          }
          try {
            await requestPageUpdate(nextSlice);
            recordUpdateRequest(itemsSlice, nextSlice, totalItems);
            if (direction) {
              finishOlderLoad(itemsSlice, false);
            }
          } catch (error) {
            if (!direction) throw error;
            finishOlderLoad(itemsSlice, true);
          } finally {
            ref2.current = false;
            if (undefinedRef5.current !== undefined) {
              current();
            }
            if (!(
              ref2.current ||
              latestRef4.current ||
              (areSliceRangesEqual(latestRef47.current, itemsSlice) &&
                latestRef48.current === totalItems &&
                latestRef42.current === requiredStart)
            )) {
              ref4.current?.();
            }
          }
          return true;
        },
        [
          config,
          latestRef4,
          latestRef43,
          requestPageUpdate,
          beginOlderLoad,
          finishOlderLoad,
          recordUpdateRequest,
          latestRef42,
          latestRef47,
          latestRef48,
          current,
        ]
      ),
      navigateTo = React.useCallback(
        async (current2) => {
          undefinedRef5.current = current2;
          await current();
        },
        [current]
      ),
      reattach = React.useCallback(
        () => navigateTo(latestRef48.current - 1),
        [navigateTo, latestRef48]
      );
    return React.useMemo(
      () => ({
        topSentinelRef: topSentinelRef,
        bottomSentinelRef: bottomSentinelRef,
        triggerManualUpdate: triggerManualUpdate,
        navigateTo: navigateTo,
        reattach: reattach,
        olderLoadStatus: olderLoadStatus,
      }),
      [triggerManualUpdate, navigateTo, reattach, olderLoadStatus]
    );
  };
  MemoizedTrajectorySliceView = React.memo(function (props) {
    return <TrajectorySliceView {...props} />;
  });
  TrajectoryStepPaginator = ({
    sectionRefsMap: sectionRefsMap,
    viewportRef: viewportRef,
    isFollowingBottom: isFollowingBottom,
    requestPageUpdate: requestPageUpdate,
    firstVisibleStep: firstVisibleStep,
    firstRenderedStep: firstRenderedStep,
    paginationRef: paginationRef,
    trajectorySlice: trajectorySlice,
    ...restProps
  }) => {
    var [disabled, setDisabled] = React.useState(false),
      [olderSearchState, setOlderSearchState] = React.useState(null),
      [sparseNotice, setSparseNotice] = React.useState(undefined),
      [overlayContainer, setOverlayContainer] = React.useState(null),
      ref = React.useRef(0),
      {
        scrollContainerLayout: scrollContainerLayout,
        isSubagent: isSubagent,
        verboseAgentChat: verboseAgentChat,
        getStepRendererConfig: getStepRendererConfig,
      } = useCortexStepHandler(),
      minStartIndex = Math.max(0, firstVisibleStep ?? 0);
    firstVisibleStep = Math.max(minStartIndex, firstRenderedStep ?? 0);
    var totalLength = useFeatureManager().get("conversationView"),
      keepSubagentSteps = useIsCoordinator(trajectorySlice.conversationId),
      shouldSearchVisibleSteps =
        keepSubagentSteps ||
        ((totalLength?.bubbleChat ?? false) && !restProps.isSubtrajectory && !isSubagent),
      normalizedSlice = normalizeSliceRange(
        trajectorySlice.stepsSlice,
        trajectorySlice.totalStepsLength
      ),
      hasOlderMessages = !!requestPageUpdate && normalizedSlice.startIndex > minStartIndex,
      canLoadOlderSteps = !!requestPageUpdate && normalizedSlice.startIndex > firstVisibleStep;
    firstVisibleStep = Math.max(
      0,
      normalizedSlice.endIndexExclusive - Math.max(normalizedSlice.startIndex, minStartIndex)
    );
    totalLength = Math.max(0, trajectorySlice.totalStepsLength - minStartIndex);
    var activeSparseNotice =
      sparseNotice !== undefined &&
      hasOlderMessages &&
      normalizedSlice.startIndex === sparseNotice.atStartIndex
        ? sparseNotice
        : undefined;
    React.useEffect(() => {
      setOverlayContainer(viewportRef.current?.closest("[data-autoscroll-overlay-host]") ?? null);
    }, [viewportRef]);
    var handleClick = React.useCallback(
        async (slice) => {
          if (requestPageUpdate) {
            await requestPageUpdate(
              create(jetskiCortexPb.SliceSchema, {
                startIndex:
                  minStartIndex > 0 && slice.startIndex >= 0 && slice.startIndex < minStartIndex
                    ? minStartIndex
                    : slice.startIndex,
                endIndexExclusive: slice.endIndexExclusive,
              })
            );
          }
        },
        [requestPageUpdate, minStartIndex]
      ),
      onTopSentinelExit = React.useCallback(() => {
        setOlderSearchState(null);
        setSparseNotice(undefined);
      }, []),
      {
        topSentinelRef: topSentinelRef,
        bottomSentinelRef: bottomSentinelRef,
        triggerManualUpdate: triggerManualUpdate,
        navigateTo: navigateTo,
        reattach: reattach,
        olderLoadStatus: olderLoadStatus,
      } = useBidirectionalPagination({
        sectionRefsMap: sectionRefsMap,
        requestPageUpdate: handleClick,
        currentItemsSlice: trajectorySlice.stepsSlice,
        currentTotalItems: trajectorySlice.totalStepsLength,
        itemsUpdateKey: trajectorySlice.stepsInSlice,
        viewportRef: viewportRef,
        config: config,
        disableAutomaticTrigger: disabled || olderSearchState !== null || !requestPageUpdate,
        minStartIndex: minStartIndex,
        pauseTopRetryOnFailure: true,
        pauseAutomaticTopExpansion: activeSparseNotice !== undefined,
        onTopSentinelExit: onTopSentinelExit,
      }),
      navigateTo2 = React.useCallback(
        async (stepIndex) => {
          setOlderSearchState(null);
          setSparseNotice(undefined);
          await navigateTo(stepIndex);
        },
        [navigateTo]
      ),
      reattach2 = React.useCallback(async () => {
        setOlderSearchState(null);
        setSparseNotice(undefined);
        await reattach();
      }, [reattach]);
    React.useImperativeHandle(
      paginationRef,
      () => ({
        navigateTo: navigateTo2,
        reattach: reattach2,
      }),
      [navigateTo2, reattach2]
    );
    sectionRefsMap = React.useCallback(
      () =>
        viewportRef.current?.querySelectorAll(
          "[data-step-list] > :not([data-step-rows]):not(:has([data-step-rows])), [data-step-rows] > *"
        ) ?? [],
      [viewportRef]
    );
    React.useEffect(() => {
      if (!(
        sparseNotice === undefined ||
        (hasOlderMessages && normalizedSlice.startIndex === sparseNotice.atStartIndex)
      )) {
        setSparseNotice(undefined);
      }
    }, [hasOlderMessages, normalizedSlice.startIndex, sparseNotice]);
    var trajectorySlice2 = React.useMemo(() => {
        var minRenderedStep = Math.max(minStartIndex, firstRenderedStep ?? 0);
        if (minRenderedStep <= 0) return trajectorySlice;
        var { startIndex: startIndex } = normalizeSliceRange(
            trajectorySlice.stepsSlice,
            trajectorySlice.totalStepsLength
          ),
          stepsInSlice = trajectorySlice.stepsInSlice.filter((item, index) => {
            item = getSourceStepIndex(item.metadata);
            return (item >= 0 ? item : startIndex + index) >= minRenderedStep;
          }),
          generatorMetadatasInSlice = trajectorySlice.generatorMetadatasInSlice.filter((item) =>
            item.stepIndices.some((stepIndice) => stepIndice >= minRenderedStep)
          ),
          startIndex2 = Math.max(startIndex, minRenderedStep);
        if (stepsInSlice.length > 0) {
          var stepIndex = getSourceStepIndex(stepsInSlice[0].metadata);
          if (stepIndex >= 0) {
            startIndex2 = stepIndex;
          }
        }
        stepIndex = trajectorySlice.stepsSlice.endIndexExclusive;
        return {
          ...trajectorySlice,
          stepsInSlice: stepsInSlice,
          generatorMetadatasInSlice: generatorMetadatasInSlice,
          totalStepsLength: Math.max(
            trajectorySlice.totalStepsLength,
            startIndex2 + stepsInSlice.length
          ),
          stepsSlice: {
            startIndex: startIndex2,
            endIndexExclusive:
              stepIndex === undefined
                ? undefined
                : stepIndex < 0
                  ? stepIndex
                  : Math.max(startIndex2, stepIndex),
          },
        };
      }, [trajectorySlice, minStartIndex, firstRenderedStep]),
      startIndex = normalizeSliceRange(
        trajectorySlice2.stepsSlice,
        trajectorySlice2.totalStepsLength
      ).startIndex;
    React.useEffect(() => {
      if (olderSearchState)
        if (olderLoadStatus === "error") setOlderSearchState(null);
        else if (
          !(
            trajectorySlice.stepsSlice.startIndex < 0 &&
            olderSearchState.prevSlice.startIndex < 0 &&
            areSliceRangesEqual(olderSearchState.prevSlice, trajectorySlice.stepsSlice)
          ) &&
          normalizedSlice.startIndex < olderSearchState.prevStartIndex
        ) {
          var roundsCompleted = trajectorySlice2.stepsInSlice.filter((item, index) => {
            item = getSourceStepIndex(item.metadata);
            return (item >= 0 ? item : startIndex + index) < olderSearchState.prevStartIndex;
          });
          if (roundsCompleted.length !== 0)
            if (
              hasVisibleChatMessages(roundsCompleted, {
                keepSubagentSteps: keepSubagentSteps,
                isHiddenUserStep: (step) =>
                  isHiddenCoordinatorWelcomeStep(step, {
                    isCoordinator: keepSubagentSteps,
                    getSendMessageErrorInfo: restProps.getSendMessageErrorInfo,
                  }),
                isSubagentRendered: getStepRendererConfig
                  ? (step) =>
                      getStepRendererConfig(step).isRendered(
                        step,
                        restProps.debugMode ?? false,
                        verboseAgentChat
                      )
                  : undefined,
              })
            ) {
              setOlderSearchState(null);
              setSparseNotice(undefined);
              announceToScreenReader("Loaded older messages");
            } else if (canLoadOlderSteps) {
              roundsCompleted = olderSearchState.roundsCompleted + 1;
              var steps =
                olderSearchState.emptyStepsLoaded +
                (olderSearchState.prevStartIndex - normalizedSlice.startIndex);
              if (roundsCompleted >= 5) {
                setOlderSearchState(null);
                setSparseNotice({
                  steps: steps,
                  atStartIndex: normalizedSlice.startIndex,
                });
                announceToScreenReader(
                  `No visible messages in last ${steps} steps. Activate Load older messages to continue.`
                );
              } else {
                setOlderSearchState({
                  token: olderSearchState.token,
                  roundsCompleted: roundsCompleted,
                  emptyStepsLoaded: steps,
                  prevStartIndex: normalizedSlice.startIndex,
                  prevSlice: trajectorySlice.stepsSlice,
                  needsDispatch: true,
                });
              }
            } else {
              setOlderSearchState(null);
              setSparseNotice(undefined);
              announceToScreenReader("No more older messages");
            }
        } else if (
          !canLoadOlderSteps ||
          (!olderSearchState.needsDispatch && olderLoadStatus === "idle")
        )
          setOlderSearchState(null);
        else if (olderSearchState.needsDispatch && olderLoadStatus === "idle") {
          let token = olderSearchState.token;
          setOlderSearchState((prev) =>
            prev && prev.token === token
              ? {
                  ...prev,
                  needsDispatch: false,
                }
              : prev
          );
          triggerManualUpdate("top").then((result) => {
            if (!result) {
              setOlderSearchState((prev) => (prev?.token === token ? null : prev));
            }
          });
        }
    }, [
      olderSearchState,
      startIndex,
      trajectorySlice2.stepsInSlice,
      getStepRendererConfig,
      canLoadOlderSteps,
      keepSubagentSteps,
      olderLoadStatus,
      normalizedSlice.startIndex,
      restProps.debugMode,
      restProps.getSendMessageErrorInfo,
      trajectorySlice.stepsSlice,
      triggerManualUpdate,
      verboseAgentChat,
    ]);
    var ref2 = React.useRef(olderLoadStatus);
    React.useEffect(() => {
      var prevStatus = ref2.current;
      ref2.current = olderLoadStatus;
      if (olderLoadStatus !== prevStatus && olderLoadStatus === "error") {
        announceToScreenReader("Couldn't load older messages. Try again.");
      }
    }, [olderLoadStatus]);
    paginationRef = React.useCallback((isFocused) => {
      setDisabled(isFocused);
      if (!isFocused) {
        setOlderSearchState(null);
      }
    }, []);
    var isSearching = olderSearchState !== null && canLoadOlderSteps && olderLoadStatus !== "error";
    handleClick = React.useCallback(() => {
      if (requestPageUpdate && hasOlderMessages)
        if (isSearching) triggerManualUpdate("top");
        else {
          setSparseNotice(undefined);
          var token = ++ref.current;
          if (shouldSearchVisibleSteps && canLoadOlderSteps) {
            setOlderSearchState({
              token: token,
              roundsCompleted: 0,
              emptyStepsLoaded: 0,
              prevStartIndex: normalizedSlice.startIndex,
              prevSlice: trajectorySlice.stepsSlice,
              needsDispatch: false,
            });
          }
          triggerManualUpdate("top").then((result) => {
            if (!result) {
              setOlderSearchState((prev) => (prev?.token === token ? null : prev));
            }
          });
        }
    }, [
      shouldSearchVisibleSteps,
      hasOlderMessages,
      canLoadOlderSteps,
      isSearching,
      requestPageUpdate,
      normalizedSlice.startIndex,
      trajectorySlice.stepsSlice,
      triggerManualUpdate,
    ]);
    return (
      <>
        <div ref={topSentinelRef} className="h-px w-full" aria-hidden />
        <LoadOlderMessagesStatusPill
          hasOlderMessages={hasOlderMessages}
          currentLength={firstVisibleStep}
          totalLength={totalLength}
          status={olderLoadStatus}
          isSearching={isSearching}
          sparseNoticeSteps={activeSparseNotice?.steps}
          overlayContainer={overlayContainer}
          onFocusChange={paginationRef}
          onClick={handleClick}
        />
        <ScrollAnchorPreserver
          viewportRef={viewportRef}
          anchorKey={startIndex}
          getAnchorCandidates={sectionRefsMap}
          getAnchorId={getAnchorId}
          shouldYield={isFollowingBottom}
          disabled={disabled}
        >
          <MemoizedTrajectorySliceView
            {...restProps}
            viewportRef={viewportRef}
            trajectorySlice={trajectorySlice2}
          />
        </ScrollAnchorPreserver>
        <div ref={bottomSentinelRef} className="h-px w-full" aria-hidden />
        {scrollContainerLayout && !sliceContainsLastStep(trajectorySlice) && (
          <div
            data-testid="detached-window-spacer"
            aria-hidden
            style={{
              height: `calc(100cqh - ${scrollContainerLayout.reservedOffsetPx}px)`,
            }}
          />
        )}
      </>
    );
  };
  ForkedFromBanner = ({ forkReference: forkReference, cascadeId: cascadeId }) => {
    var isBattleConversation = useIsBattleConversation(cascadeId),
      openConversation = useOpenConversation(),
      navigateToForkedView = useNavigateToForkedView(),
      conversationId = forkReference.conversationId;
    forkReference = useConversationTitle(conversationId);
    return isBattleConversation ? null : (
      <div
        className="w-full bg-background border-b border-border cursor-pointer hover:bg-hover-bg transition-colors"
        onClick={() => {
          navigateToForkedView(conversationId, cascadeId);
        }}
        title="Open side-by-side view"
      >
        <div
          className="w-full mx-auto flex items-center gap-1.5 px-4 py-1.5 text-sm text-muted-foreground"
          style={{
            maxWidth: maxWidth,
          }}
        >
          <SymbolIcon name="fork_left" size={16} className="shrink-0" />
          <span className="shrink-0 select-none">Forked from</span>
          <Button
            variant="custom"
            size="custom"
            className={joinClassNames(
              "inline-flex items-center gap-0.5 min-w-0 shrink",
              "text-sm text-secondary-foreground hover:text-foreground hover:underline"
            )}
            title={`Open ${forkReference}`}
            onClick={(event) => {
              event.stopPropagation();
              openConversation(conversationId);
            }}
          >
            <span className="truncate">{forkReference}</span>
            <SymbolIcon name="open_in_new" size={12} className="shrink-0" />
          </Button>
        </div>
      </div>
    );
  };
  ConversationNavigatorContext = React.createContext(null);
  ConversationNavigatorProvider = ({
    enabled: enabled,
    conversationId: conversationId,
    turns: turns,
    fetchTurns: fetchTurns,
    fetchChapterTitles: fetchChapterTitles,
    trajectorySlice: trajectorySlice,
    sections: sections,
    autoScrollRef: autoScrollRef,
    navigateTo: navigateTo,
    children: children,
  }) => {
    var recordError = useRecordError(),
      wrappedFetchTurns = React.useMemo(
        () =>
          fetchTurns &&
          (async (W) => {
            try {
              return await fetchTurns(W);
            } catch (error) {
              undefined;
              recordError(uiErrorIds.CONVERSATION_NAVIGATOR_TURN_LOAD_FAILED, error);
              throw error;
            }
          }),
        [fetchTurns, recordError]
      ),
      isEnabled = enabled && turns !== undefined && fetchTurns !== undefined,
      total = isEnabled ? turns.length : 0,
      [activeStartStep, setActiveStartStep] = React.useState(),
      activeIndex = isEnabled ? getValidTurnIndex(turns, activeStartStep) : undefined,
      latestRef4 = useLatestRef4({
        turns: isEnabled ? turns : undefined,
        trajectorySlice: trajectorySlice,
        activeStart: isEnabled ? activeStartStep : undefined,
      }),
      ref = React.useRef(),
      ref2 = React.useRef(),
      ref3 = React.useRef(null),
      undefinedRef = React.useRef(),
      clearPendingJump = React.useCallback(() => {
        if (ref3.current) {
          ref3.current = null;
          clearTimeout(ref.current);
        }
      }, []);
    React.useLayoutEffect(() => {
      if (isEnabled)
        return () => {
          clearPendingJump();
          undefinedRef.current = undefined;
          ref2.current?.cancel();
        };
    }, [isEnabled, clearPendingJump]);
    var getViewport = React.useCallback(
        () => autoScrollRef.current?.viewportRef.current ?? null,
        [autoScrollRef]
      ),
      ref4 = React.useRef(new Set()),
      ref5 = React.useRef(false),
      ref6 = React.useRef(0),
      getElementTopOffset = React.useCallback(
        (element) => {
          var viewport = getViewport();
          if (viewport && element)
            return element.getBoundingClientRect().top - viewport.getBoundingClientRect().top;
        },
        [getViewport]
      ),
      isScrolledToBottom = React.useCallback(() => {
        var W;
        if ((W = sliceContainsLastStep(latestRef4.current.trajectorySlice)))
          W =
            (W = getViewport()) && W.clientHeight !== 0
              ? W.scrollHeight - W.scrollTop - W.clientHeight <= 2
              : false;
        return W;
      }, [getViewport, latestRef4]),
      updateActiveStartStep = React.useCallback(() => {
        if (!ref3.current) {
          var current = isScrolledToBottom();
          ref5.current = current;
          var nextStartStep;
          for (var element of ref4.current) {
            let startStepIndex = sections.startStepIndexByElement.get(element);
            if (
              startStepIndex !== undefined &&
              getSectionElementByStep(sections, startStepIndex) === element &&
              (nextStartStep === undefined ||
                (current ? startStepIndex > nextStartStep : startStepIndex < nextStartStep))
            ) {
              nextStartStep = startStepIndex;
            }
          }
          current = undefinedRef.current;
          if (current !== undefined) {
            if ((element = getSectionElementByStep(sections, current))) {
              if (ref4.current.has(element)) {
                nextStartStep = current;
              }
            } else {
              undefinedRef.current = undefined;
            }
          }
          if (nextStartStep !== undefined) {
            setActiveStartStep(nextStartStep);
          }
        }
      }, [isScrolledToBottom, sections]);
    React.useEffect(() => {
      if (isEnabled) {
        var root = getViewport();
        if (root && typeof IntersectionObserver === "function") {
          var visibleElements = ref4.current,
            clearPinnedStep = () => {
              if (undefinedRef.current !== undefined) {
                undefinedRef.current = undefined;
                updateActiveStartStep();
              }
            };
          root.addEventListener("wheel", clearPinnedStep, {
            passive: true,
          });
          var handleScroll = () => {
            var U = undefinedRef.current;
            if (U !== undefined) {
              U = getElementTopOffset(getSectionElementByStep(sections, U));
              if (U === undefined || Math.abs(U - ref6.current) > 2) {
                clearPinnedStep();
              }
            } else {
              if (isScrolledToBottom() !== ref5.current) {
                updateActiveStartStep();
              }
            }
          };
          root.addEventListener("scroll", handleScroll, {
            passive: true,
          });
          var intersectionObserver = new IntersectionObserver(
            (entries) => {
              for (let entry of entries) {
                if (entry.isIntersecting) visibleElements.add(entry.target);
                else visibleElements.delete(entry.target);
              }
              updateActiveStartStep();
            },
            {
              root: root,
              rootMargin: "-48px 0px 0px 0px",
            }
          );
          sections.connect(intersectionObserver, (element) => {
            if (visibleElements.delete(element)) {
              updateActiveStartStep();
            }
          });
          return () => {
            root.removeEventListener("wheel", clearPinnedStep);
            root.removeEventListener("scroll", handleScroll);
            sections.disconnect();
            visibleElements.clear();
          };
        }
      }
    }, [
      isEnabled,
      getViewport,
      isScrolledToBottom,
      sections,
      updateActiveStartStep,
      getElementTopOffset,
    ]);
    var scrollToTurnElement = React.useCallback(
        (turnIndex, current, sectionElement) => {
          var viewport = getViewport();
          if (viewport) {
            var targetScrollTop =
              sectionElement.getBoundingClientRect().top -
              viewport.getBoundingClientRect().top +
              viewport.scrollTop -
              16;
            undefinedRef.current = current;
            setActiveStartStep(current);
            autoScrollRef.current?.stopAutoScroll();
            viewport.scrollTo({
              top: Math.max(0, targetScrollTop),
            });
            ref6.current = getElementTopOffset(sectionElement) ?? 0;
            ref2.current?.cancel();
            a: {
              if (
                !prefersReducedMotion() &&
                ((current =
                  sectionElement.querySelector('[data-testid="user-input-step"]') ??
                  sectionElement),
                typeof current.animate === "function")
              ) {
                current = current.animate(
                  [
                    {
                      opacity: 1,
                    },
                    {
                      opacity: 0.35,
                    },
                    {
                      opacity: 1,
                    },
                  ],
                  {
                    duration: 700,
                    easing: "ease-in-out",
                  }
                );
                break a;
              }
              current = undefined;
            }
            ref2.current = current;
            announceToScreenReader(
              `Turn ${turnIndex + 1} of ${latestRef4.current.turns?.length}`,
              "polite"
            );
          }
        },
        [autoScrollRef, getViewport, latestRef4, getElementTopOffset]
      ),
      flushPendingJump = React.useCallback(() => {
        var pendingJump = ref3.current;
        if (pendingJump) {
          var sectionElementByStep = getSectionElementByStep(sections, pendingJump.startStepIndex);
          if (sectionElementByStep) {
            clearPendingJump();
            scrollToTurnElement(
              pendingJump.turnIndex,
              pendingJump.startStepIndex,
              sectionElementByStep
            );
          }
        }
      }, [scrollToTurnElement, sections, clearPendingJump]);
    React.useLayoutEffect(() => {
      flushPendingJump();
    }, [trajectorySlice, flushPendingJump]);
    React.useLayoutEffect(() => {
      if (
        isEnabled &&
        undefinedRef.current === undefined &&
        isScrolledToBottom() !== ref5.current
      ) {
        updateActiveStartStep();
      }
    }, [
      sliceContainsLastStep(trajectorySlice),
      isScrolledToBottom,
      isEnabled,
      updateActiveStartStep,
    ]);
    var getTurnQueryArg = React.useCallback(
        (turnIndex) => {
          if (!turns || !wrappedFetchTurns) throw Error("Conversation navigator off");
          return buildGetTurnQueryArgs(conversationId, turns, turnIndex, wrappedFetchTurns);
        },
        [conversationId, turns, wrappedFetchTurns]
      ),
      getChapterTitleArg = React.useCallback(
        (chapter) => {
          var startStepIndex = turns?.[chapter.startIndex]?.startStepIndex,
            endStepIndexExclusive = turns?.[chapter.endIndexExclusive]?.startStepIndex;
          if (
            chapter.closed &&
            fetchChapterTitles &&
            startStepIndex !== undefined &&
            endStepIndexExclusive !== undefined
          )
            return {
              conversationId: conversationId,
              startStepIndex: startStepIndex,
              endStepIndexExclusive: endStepIndexExclusive,
              fetch: fetchChapterTitles,
            };
        },
        [conversationId, turns, fetchChapterTitles]
      ),
      jumpTo = React.useCallback(
        (turnIndex) => {
          var startStepIndex = latestRef4.current.turns?.[turnIndex]?.startStepIndex;
          if (startStepIndex === undefined) return false;
          var sectionElementByStep = getSectionElementByStep(sections, startStepIndex);
          if (sectionElementByStep) {
            let hadPendingJump = ref3.current !== null;
            clearPendingJump();
            if (hadPendingJump) {
              navigateTo(startStepIndex);
            }
            scrollToTurnElement(turnIndex, startStepIndex, sectionElementByStep);
            return true;
          }
          var current = {
            turnIndex: turnIndex,
            startStepIndex: startStepIndex,
          };
          ref3.current = current;
          setActiveStartStep(startStepIndex);
          clearTimeout(ref.current);
          ref.current = setTimeout(() => {
            if (ref3.current === current) {
              clearPendingJump();
              updateActiveStartStep();
            }
          }, 5e3);
          navigateTo(startStepIndex);
          return true;
        },
        [
          latestRef4,
          navigateTo,
          scrollToTurnElement,
          sections,
          clearPendingJump,
          updateActiveStartStep,
        ]
      ),
      jumpToPrevious = React.useCallback(() => {
        var W = latestRef4.current,
          ja = W.turns;
        W = W.activeStart;
        if (!ja || ja.length === 0) return false;
        if (ref3.current) {
          ja = ref3.current.turnIndex - 1;
          return ja >= 0 ? jumpTo(ja) : false;
        }
        W = getValidTurnIndex(ja, undefinedRef.current ?? W);
        if (W === undefined) return jumpTo(ja.length - 1);
        ja = ja[W]?.startStepIndex;
        ja = ja !== undefined ? getSectionElementByStep(sections, ja) : undefined;
        return !ja || (getElementTopOffset(ja) ?? 0) < -2
          ? jumpTo(W)
          : W > 0
            ? jumpTo(W - 1)
            : false;
      }, [jumpTo, latestRef4, sections, getElementTopOffset]),
      jumpToNext = React.useCallback(() => {
        var W = latestRef4.current,
          turns = W.turns;
        W = W.activeStart;
        if (!turns || turns.length === 0) return false;
        if (ref3.current) {
          W = ref3.current.turnIndex + 1;
          return W < turns.length ? jumpTo(W) : false;
        }
        W = getValidTurnIndex(turns, undefinedRef.current ?? W);
        return W === undefined ? false : W + 1 < turns.length ? jumpTo(W + 1) : false;
      }, [jumpTo, latestRef4]);
    enabled = React.useMemo(
      () =>
        isEnabled && turns
          ? {
              turns: turns,
              total: total,
              activeIndex: activeIndex,
              jumpTo: jumpTo,
              jumpToPrevious: jumpToPrevious,
              jumpToNext: jumpToNext,
              getTurnQueryArg: getTurnQueryArg,
              getChapterTitleArg: getChapterTitleArg,
              getViewport: getViewport,
            }
          : null,
      [
        isEnabled,
        turns,
        total,
        activeIndex,
        jumpTo,
        jumpToPrevious,
        jumpToNext,
        getTurnQueryArg,
        getChapterTitleArg,
        getViewport,
      ]
    );
    return (
      <ConversationNavigatorContext.Provider value={enabled}>
        {children}
      </ConversationNavigatorContext.Provider>
    );
  };
  dateTimeFormat8 = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  dateTimeFormat9 = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
  NavigatorChapterTurnRow = ({ arg: arg, timeMs: timeMs, onJump: onJump }) => {
    var { data: data } = useGetTurnQuery(arg);
    data = getTurnUserInputText(data);
    return (
      <li>
        <button
          type="button"
          className="flex w-full min-w-0 cursor-pointer items-baseline gap-2 rounded-md px-1.5 py-1 text-left text-sm outline-none no-focus-ring hover:bg-foreground/5 focus-visible:bg-foreground/5"
          onClick={() => {
            onJump(arg.turnIndex);
          }}
        >
          <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
            {timeMs === undefined ? arg.turnIndex + 1 : dateTimeFormat9.format(timeMs)}
          </span>
          <span
            className={joinClassNames(
              "min-w-0 truncate",
              data ? "text-secondary-foreground" : "text-muted-foreground"
            )}
          >
            {data || `Turn ${arg.turnIndex + 1}`}
          </span>
        </button>
      </li>
    );
  };
  NavigatorChapterCard = ({
    chapter: chapter,
    turns: turns,
    getTurnQueryArg: getTurnQueryArg,
    getChapterTitleArg: getChapterTitleArg,
    onJump: onJump,
  }) => {
    var g = chapter.endIndexExclusive - chapter.startIndex;
    getChapterTitleArg = useChapterTitleWithPolling(getChapterTitleArg(chapter));
    var ref = useChapterTitleRevealAnimation(getChapterTitleArg);
    g = [`${g} turn${g === 1 ? "" : "s"}`];
    if (getChapterTitleArg) {
      g.unshift(formatChapterLabel(chapter, turns));
    }
    var turnRows = [];
    for (let turnIndex = chapter.startIndex; turnIndex < chapter.endIndexExclusive; turnIndex++)
      turnRows.push(
        <NavigatorChapterTurnRow
          key={turnIndex}
          arg={getTurnQueryArg(turnIndex)}
          timeMs={turns[turnIndex]?.startTimeMs}
          onJump={onJump}
        />
      );
    return (
      <div data-testid="conversation-navigator-group-card" className="flex min-w-0 flex-col gap-1">
        <button
          type="button"
          data-testid="conversation-navigator-group-card-header"
          onClick={() => {
            onJump(chapter.startIndex);
          }}
          className="-mx-1.5 -mt-1 flex min-w-0 cursor-pointer flex-col gap-1.5 rounded-md px-1.5 py-1 text-left outline-none no-focus-ring hover:bg-foreground/5 focus-visible:bg-foreground/5"
        >
          <span
            ref={ref}
            data-titled={getChapterTitleArg ? "true" : undefined}
            className="font-medium leading-snug text-foreground"
          >
            {getChapterTitleArg ?? formatChapterLabel(chapter, turns)}
          </span>
          <span className="text-[11px] leading-none tabular-nums text-muted-foreground">
            {g.join(" \u00b7 ")}
          </span>
        </button>
        <ul className="-mx-1.5 my-0 flex max-h-56 list-none flex-col overflow-y-auto p-0">
          {turnRows}
        </ul>
      </div>
    );
  };
  SkeletonLines = ({ count: count, lineClassName: lineClassName, barClassName: barClassName }) => (
    <span aria-hidden className="flex flex-col">
      {Array.from(
        {
          length: count,
        },
        (unused, index) => (
          <span key={index} className={joinClassNames("flex items-center", lineClassName)}>
            <span
              className={joinClassNames(
                "skeleton-shimmer skeleton-shimmer-tinted",
                "block rounded",
                barClassName,
                index === count - 1 ? "w-3/5" : "w-full"
              )}
            />
          </span>
        )
      )}
    </span>
  );
  ConversationNavTurnCard = ({
    arg: arg,
    prefetchArgs: prefetchArgs,
    total: total,
    onJump: onJump,
  }) => {
    var { data: data, error: error, isError: isError, isLoading: isLoading } = useGetTurnQuery(arg),
      dispatch = useDispatch(),
      latestRef4 = useLatestRef4(prefetchArgs);
    prefetchArgs = prefetchArgs?.map(serializeTurnQueryArgs).join();
    React.useEffect(() => {
      var subscriptions = (latestRef4.current ?? []).map((item) =>
        dispatch(turnsApi.endpoints.getTurn.initiate(item))
      );
      return () => {
        for (let subscription of subscriptions) subscription.unsubscribe();
      };
    }, [prefetchArgs, latestRef4, dispatch]);
    var userInputText = getTurnUserInputText(data),
      responsePreview = stripMarkdown(data?.responsePreview ?? "", {
        codeBlock: " ",
      })
        .replace(/\s+/g, " ")
        .trim(),
      turnCreatedAtDate = getTurnCreatedAtDate(data),
      errorMessage = typeof error === "string" ? error : error?.message;
    prefetchArgs = !data && isLoading && !isError;
    var titleContent = userInputText;
    if (!userInputText) {
      titleContent = (
        <span className="text-muted-foreground">
          {isError ? "Couldn't load message" : "No message text"}
        </span>
      );
    }
    arg = arg.turnIndex + 1;
    userInputText = (
      <>
        {prefetchArgs ? (
          <>
            <span className="sr-only">{"Loading\u2026"}</span>
            <SkeletonLines count={2} lineClassName="h-[19px]" barClassName="h-3" />
            <SkeletonLines count={3} lineClassName="h-[16.5px]" barClassName="h-2.5" />
          </>
        ) : (
          <span className="line-clamp-2 break-words font-medium leading-[19px] text-foreground">
            {titleContent}
          </span>
        )}
        {responsePreview && (
          <span className="line-clamp-3 break-words text-sm leading-[16.5px] text-secondary-foreground">
            {responsePreview}
          </span>
        )}
        {!userInputText && isError && errorMessage && (
          <span className="line-clamp-3 select-text break-words text-sm leading-[16.5px] text-muted-foreground">
            {errorMessage}
          </span>
        )}
        <span className="flex items-center justify-between gap-2 pt-0.5 text-[11px] leading-none tabular-nums text-muted-foreground">
          <span>
            {arg}
            {" of "}
            {total}
          </span>
          {turnCreatedAtDate && <span>{formatDateOrTime(turnCreatedAtDate)}</span>}
        </span>
      </>
    );
    return onJump ? (
      <button
        type="button"
        data-testid="conversation-navigator-card"
        aria-busy={prefetchArgs || undefined}
        aria-label={`Go to turn ${arg} of ${total}`}
        onClick={() => {
          if (window.getSelection()?.isCollapsed !== false) {
            onJump();
          }
        }}
        className={joinClassNames(
          "flex min-w-0 flex-col gap-1.5",
          "-m-1.5 w-[calc(100%+0.75rem)] cursor-pointer rounded-lg p-1.5 text-left outline-none no-focus-ring hover:bg-foreground/5 focus-visible:bg-foreground/5"
        )}
      >
        {userInputText}
      </button>
    ) : (
      <div
        data-testid="conversation-navigator-card"
        aria-busy={prefetchArgs || undefined}
        className="flex min-w-0 flex-col gap-1.5"
      >
        {userInputText}
      </div>
    );
  };
  SCROLL_FADE_ATTR_VALUES = [undefined, "top", "bottom", "both"];
  ADJACENT_TURN_OFFSETS = [1, -1, 2, -2];
  INITIAL_SCROLL_OVERFLOW = {
    top: false,
    bottom: false,
  };
  EMPTY_NAVIGATOR_TURNS = [];
  EMPTY_NAVIGATOR_ITEMS = [];
  expoOutTimingStyle = {
    transitionTimingFunction: "var(--ease-expo-out)",
  };
  ConversationNavTurnDot = React.memo(
    ({
      index: index,
      total: total,
      isActive: isActive,
      isTabStop: isTabStop,
      cardHandle: cardHandle,
      triggerId: triggerId,
      onSelect: onSelect,
    }) => (
      <li
        className="flex shrink-0 items-center"
        style={{
          height: 11,
        }}
      >
        <HoverOverlayTrigger handle={cardHandle} id={triggerId} asChild>
          {React.createElement(
            "button",
            {
              type: "button",
              "data-testid": "conversation-navigator-turn",
              ["data-turn-index"]: index,
              "data-active": isActive ? "true" : undefined,
              "aria-label": `Turn ${index + 1} of ${total}`,
              "aria-current": isActive ? "true" : undefined,
              tabIndex: isTabStop ? 0 : -1,
              onClick: () => {
                onSelect(index);
              },
              className:
                "group/dot flex h-full w-7 cursor-pointer items-center justify-center rounded-sm outline-none no-focus-ring",
            },
            <span
              aria-hidden
              style={expoOutTimingStyle}
              className={joinClassNames(
                "block h-1.5 w-1.5 rounded-full transition-[background-color,scale] duration-200",
                isActive
                  ? "bg-foreground"
                  : "bg-muted-foreground/40 group-hover/dot:scale-125 group-hover/dot:bg-foreground/70 group-focus-visible/dot:scale-125 group-focus-visible/dot:bg-foreground/70"
              )}
            />
          )}
        </HoverOverlayTrigger>
      </li>
    )
  );
  ConversationNavChapterBar = React.memo(function ({
    chapter: chapter,
    label: label,
    isTabStop: isTabStop,
    cardHandle: cardHandle,
    triggerId: triggerId,
    onSelect: onSelect,
  }) {
    return (
      <li
        className="flex shrink-0 items-center"
        style={{
          height: 17,
        }}
      >
        <HoverOverlayTrigger handle={cardHandle} id={triggerId} asChild>
          {React.createElement(
            "button",
            {
              type: "button",
              "data-testid": "conversation-navigator-group",
              ["data-group-key"]: chapter.key,
              "aria-label": label,
              tabIndex: isTabStop ? 0 : -1,
              onClick: (event) => {
                onSelect(chapter.startIndex, event.detail === 0);
              },
              className:
                "group/bar flex h-full w-7 cursor-pointer items-center justify-center rounded-sm outline-none no-focus-ring",
            },
            <span
              aria-hidden
              style={{
                ...expoOutTimingStyle,
                height: 12,
              }}
              className="block w-1 rounded-full bg-muted-foreground/35 transition-[background-color,scale] duration-200 group-hover/bar:scale-x-150 group-hover/bar:bg-foreground/70 group-focus-visible/bar:scale-x-150 group-focus-visible/bar:bg-foreground/70"
            />
          )}
        </HoverOverlayTrigger>
      </li>
    );
  });
  ConversationNavScrollButton = ({ direction: direction, onScroll: onScroll }) => (
    <button
      type="button"
      tabIndex={-1}
      aria-label={direction === "up" ? "Scroll turns up" : "Scroll turns down"}
      onClick={() => {
        onScroll(direction);
      }}
      className={joinClassNames(
        "pointer-events-auto absolute left-0 flex h-3.5 w-7 cursor-pointer items-center justify-center text-muted-foreground opacity-0 outline-none no-focus-ring transition-opacity duration-150 hover:text-foreground group-hover/rail:opacity-100",
        direction === "up" ? "bottom-full" : "top-full"
      )}
    >
      <SymbolIcon
        name={direction === "up" ? "keyboard_arrow_up" : "keyboard_arrow_down"}
        size={14}
      />
    </button>
  );
  ConversationNavHoverOverlay = React.memo(function ({
    handle: handle,
    triggerIdPrefix: triggerIdPrefix,
    openItem: openItem,
    turns: turns,
    getTurnQueryArg: getTurnQueryArg,
    getChapterTitleArg: getChapterTitleArg,
    onOpenChange: onOpenChange,
    onJump: onJump,
  }) {
    var length = turns.length,
      popupContent = null;
    if (openItem?.kind === "dot") {
      let index = openItem.index;
      popupContent = (
        <ConversationNavTurnCard
          key={index}
          arg={getTurnQueryArg(index)}
          prefetchArgs={ADJACENT_TURN_OFFSETS.map((item) => index + item)
            .filter((item) => item >= 0 && item < length)
            .map(getTurnQueryArg)}
          total={length}
          onJump={() => {
            onJump(index);
          }}
        />
      );
    } else if (openItem?.kind === "bar")
      popupContent = (
        <NavigatorChapterCard
          key={openItem.chapter.key}
          chapter={openItem.chapter}
          turns={turns}
          getTurnQueryArg={getTurnQueryArg}
          getChapterTitleArg={getChapterTitleArg}
          onJump={onJump}
        />
      );
    return (
      <HoverOverlay
        handle={handle}
        open={openItem !== undefined}
        triggerId={openItem === undefined ? null : `${triggerIdPrefix}${getNavItemKey(openItem)}`}
        onOpenChange={(isOpen, { trigger: trigger }) => {
          onOpenChange(trigger ? getNavItemKeyFromElement(trigger) : undefined, isOpen);
        }}
      >
        <HoverOverlayPortal>
          <HoverOverlayPositioner side="right" align="center" sideOffset={10}>
            <HoverOverlayPopup size="sm" className="w-72 shadow-lg">
              {popupContent}
            </HoverOverlayPopup>
          </HoverOverlayPositioner>
        </HoverOverlayPortal>
      </HoverOverlay>
    );
  });
  ConversationNavigatorRail = React.memo(
    ({ portalContainer: portalContainer, className: className }) => {
      var context = React.useContext(ConversationNavigatorContext),
        [navElement, ref] = React.useState(null),
        ref3 = React.useRef(null),
        scrollTopRef = React.useRef(0),
        ref2 = React.useCallback((current) => {
          ref3.current = current;
          scrollTopRef.current = 0;
        }, []),
        [maxListHeight, setMaxListHeight] = React.useState(0),
        [hasMeasured, setHasMeasured] = React.useState(false),
        [hoveredItem, setHoveredItem] = React.useState(),
        handleOpenChange = React.useCallback((item, isOpen) => {
          setHoveredItem(isOpen ? item : undefined);
        }, []);
      useLogNavigatorCardView(hoveredItem);
      var [cardHandle] = React.useState(createTooltipHandle),
        triggerIdPrefix = React.useId(),
        latestRef4 = useLatestRef4(context?.jumpTo),
        logNavigatorJump = useLogNavigatorJump(),
        handleSelect = React.useCallback(
          (turnIndex) => {
            logNavigatorJump();
            latestRef4.current?.(turnIndex);
          },
          [latestRef4, logNavigatorJump]
        ),
        undefinedRef2 = React.useRef(),
        handleSelect2 = React.useCallback(
          (turnIndex, focusTurn) => {
            undefinedRef2.current = focusTurn ? turnIndex : undefined;
            logNavigatorJump();
            latestRef4.current?.(turnIndex);
          },
          [latestRef4, logNavigatorJump]
        ),
        turns = context?.turns ?? EMPTY_NAVIGATOR_TURNS,
        length = turns.length,
        activeIndex = context?.activeIndex,
        getTurnQueryArg = context !== null && length >= 2,
        stableTurnChapters = useStableTurnChapters(turns),
        mode =
          maxListHeight <= 0 || length * 11 <= maxListHeight
            ? "dots"
            : stableTurnChapters.length < 2
              ? "dots"
              : "chapters",
        activeChapterIndex =
          mode === "dots" || activeIndex === undefined
            ? -1
            : findActiveChapterIndex(stableTurnChapters, activeIndex),
        timelineItems = React.useMemo(
          () =>
            hasMeasured
              ? buildNavigatorTimelineItems(length, mode, stableTurnChapters, activeChapterIndex)
              : EMPTY_NAVIGATOR_ITEMS,
          [hasMeasured, length, mode, stableTurnChapters, activeChapterIndex]
        ),
        getChapterTitleArg = context?.getChapterTitleArg;
      usePrefetchClosedChapterTitles(
        stableTurnChapters,
        mode === "chapters" ? getChapterTitleArg : undefined
      );
      var chapterTitleArgs = React.useMemo(
          () =>
            timelineItems.map((item) =>
              item.kind === "bar" ? getChapterTitleArg?.(item.chapter) : undefined
            ),
          [timelineItems, getChapterTitleArg]
        ),
        selector = useSelector(
          (state) =>
            chapterTitleArgs.map((item) =>
              item ? turnsApi.endpoints.getChapterTitle.select(item)(state).data : undefined
            ),
          resultEqualityCheck
        ),
        chapterLabels = React.useMemo(
          () =>
            new Map(
              timelineItems.flatMap((item, index) => {
                if (item.kind === "bar") {
                  var Ta = item.chapter.key;
                  item = item.chapter;
                  let turnCount = item.endIndexExclusive - item.startIndex;
                  index = `${selector[index] || formatChapterLabel(item, turns)}, ${`${turnCount} turn${turnCount === 1 ? "" : "s"}`}`;
                  Ta = [[Ta, index]];
                } else Ta = [];
                return Ta;
              })
            ),
          [timelineItems, turns, selector]
        ),
        contentHeight = React.useMemo(
          () => measureNavigatorLayout(timelineItems).contentHeight,
          [timelineItems]
        ),
        listHeight = maxListHeight > 0 ? Math.min(contentHeight, maxListHeight) : contentHeight,
        isScrollable = contentHeight > listHeight,
        [scrollOverflow, setScrollOverflow] = React.useState(INITIAL_SCROLL_OVERFLOW),
        latestRef42 = useLatestRef4({
          contentHeight: contentHeight,
          listHeight: listHeight,
        }),
        updateScrollOverflow = React.useCallback(() => {
          var scrollEdgeFadeFlags = getScrollEdgeFadeFlags(
            scrollTopRef.current,
            latestRef42.current.listHeight,
            latestRef42.current.contentHeight
          );
          setScrollOverflow((prev) =>
            prev.top === scrollEdgeFadeFlags.top && prev.bottom === scrollEdgeFadeFlags.bottom
              ? prev
              : scrollEdgeFadeFlags
          );
        }, [latestRef42]),
        hoverPrefetch = React.useCallback(
          (chapterKey) => {
            var barItem = timelineItems.find(
              (item) => item.kind === "bar" && item.chapter.key === chapterKey
            );
            return barItem?.kind === "bar" && context
              ? buildChapterPrefetchArgs(
                  barItem.chapter,
                  context.getTurnQueryArg,
                  context.getChapterTitleArg
                )
              : undefined;
          },
          [timelineItems, context]
        );
      hoverPrefetch = useNavigatorHoverPrefetch(context?.getTurnQueryArg, hoverPrefetch);
      var getViewport = context?.getViewport,
        [fits, setFits] = React.useState(true);
      React.useLayoutEffect(() => {
        var viewport = getViewport?.(),
          firstElementChild = viewport?.firstElementChild;
        if (navElement) {
          if (viewport && firstElementChild instanceof HTMLElement) {
            var updateLayout = () => {
              setHasMeasured(true);
              var Qa = navElement.clientHeight,
                availableBottomSpace =
                  viewport.getBoundingClientRect().bottom -
                  (navElement.getBoundingClientRect().top + Qa / 2);
              setMaxListHeight(
                Qa > 0
                  ? Math.max(
                      1,
                      Math.min(
                        Qa - 48,
                        Math.round(Qa * 0.45),
                        400,
                        Math.floor((availableBottomSpace - 32) * 2)
                      )
                    )
                  : 0
              );
              Qa = navElement.getBoundingClientRect().right;
              Qa = firstElementChild.getBoundingClientRect().left - Qa >= 40;
              setFits(Qa);
            };
            updateLayout();
            var resizeObserver = new ResizeObserver(updateLayout);
            resizeObserver.observe(navElement);
            resizeObserver.observe(viewport);
            resizeObserver.observe(firstElementChild);
            return () => {
              resizeObserver.disconnect();
            };
          }
          setHasMeasured(true);
        }
      }, [navElement, getViewport]);
      React.useLayoutEffect(() => {
        var Ea = undefinedRef2.current,
          listElement = ref3.current;
        if (
          Ea !== undefined &&
          listElement &&
          ((undefinedRef2.current = undefined),
          (Ea = listElement.querySelector(`button[data-turn-index="${Ea}"]`)))
        ) {
          var activeElement = document.activeElement;
          if (!(
            !document.hasFocus() ||
            (activeElement &&
              activeElement !== document.body &&
              !listElement.contains(activeElement))
          )) {
            Ea.focus();
          }
        }
      }, [timelineItems]);
      var ref4 = React.useRef(false),
        ref5 = React.useRef(),
        [isScrolling, setIsScrolling] = React.useState(false),
        undefinedRef = React.useRef(),
        markScrolling = React.useCallback(() => {
          if (undefinedRef.current === undefined) {
            setIsScrolling(true);
          }
          clearTimeout(undefinedRef.current);
          undefinedRef.current = setTimeout(() => {
            undefinedRef.current = undefined;
            setIsScrolling(false);
          }, 150);
        }, []),
        handleScroll2 = React.useCallback(
          (event) => {
            scrollTopRef.current = event.currentTarget.scrollTop;
            updateScrollOverflow();
            if (undefinedRef.current !== undefined) {
              ref4.current = true;
              markScrolling();
            }
          },
          [updateScrollOverflow, markScrolling]
        );
      React.useEffect(
        () => () => {
          clearTimeout(undefinedRef.current);
        },
        []
      );
      var handleScroll = React.useCallback(
        (direction) => {
          ref4.current = true;
          markScrolling();
          ref3.current?.scrollBy({
            top: direction === "up" ? -132 : 132,
            behavior: prefersReducedMotion() ? "auto" : "smooth",
          });
        },
        [markScrolling]
      );
      React.useEffect(() => {
        var listElement = ref3.current;
        if (listElement) {
          if (activeIndex !== ref5.current) {
            ref5.current = activeIndex;
            ref4.current = false;
          }
          if (!(ref4.current || undefinedRef.current === undefined)) {
            clearTimeout(undefinedRef.current);
            undefinedRef.current = undefined;
            setIsScrolling(false);
          }
          var scrollTop = Math.max(0, contentHeight - listHeight);
          scrollTopRef.current = Math.min(scrollTopRef.current, scrollTop);
          if (scrollTop === 0) {
            ref4.current = false;
          }
          if (scrollTop > 0 && !ref4.current) {
            let { itemTop: itemTop, itemHeight: itemHeight } = measureNavigatorLayout(
              timelineItems,
              activeIndex
            );
            {
              scrollTop = listElement.scrollTop;
              let clientHeight = listElement.clientHeight,
                maxScrollTop = Math.max(0, listElement.scrollHeight - clientHeight);
              scrollTop =
                itemTop >= scrollTop + (scrollTop > 0 ? 20 : 0) &&
                itemTop + itemHeight <=
                  scrollTop + clientHeight - (scrollTop < maxScrollTop ? 20 : 0)
                  ? undefined
                  : Math.min(
                      maxScrollTop,
                      Math.max(0, Math.round(itemTop + itemHeight / 2 - clientHeight / 2))
                    );
            }
            if (scrollTop !== undefined) {
              listElement.scrollTop = scrollTop;
            }
            scrollTopRef.current = scrollTop ?? listElement.scrollTop;
          }
          updateScrollOverflow();
        }
      }, [navElement, activeIndex, timelineItems, contentHeight, listHeight, updateScrollOverflow]);
      React.useEffect(() => {
        if (activeIndex !== undefined) {
          var animation = ref3.current?.animate(
            [
              {
                opacity: 1,
              },
              {
                opacity: 1,
                offset: 0.8,
              },
            ],
            {
              duration: 1500,
            }
          );
          return () => {
            animation?.cancel();
          };
        }
      }, [activeIndex]);
      var [focusedKey, setFocusedKey] = React.useState(),
        handleFocus = React.useCallback((event) => {
          setFocusedKey(getNavItemKeyFromElement(event.target));
        }, []),
        handleBlur = React.useCallback((event) => {
          if (!ref3.current?.contains(event.relatedTarget)) {
            setFocusedKey(undefined);
          }
        }, []),
        handleKeyDown = React.useCallback((event) => {
          var Ra = ref3.current;
          if (Ra) {
            Ra = Array.from(Ra.querySelectorAll(":scope > li > button"));
            var targetIndex = Ra.length - 1,
              currentIndex = Ra.indexOf(event.target.closest("button"));
            switch (event.key) {
              case "ArrowDown":
                targetIndex = Math.min(targetIndex, currentIndex + 1);
                break;
              case "ArrowUp":
                targetIndex = Math.max(0, currentIndex - 1);
                break;
              case "Home":
                targetIndex = 0;
                break;
              case "End":
                break;
              default:
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            ref4.current = true;
            Ra[targetIndex]?.focus();
          }
        }, []),
        handleJump = React.useCallback(
          (turnIndex) => {
            cardHandle.close();
            setHoveredItem(undefined);
            handleSelect(turnIndex);
          },
          [cardHandle, handleSelect]
        ),
        isTooShort = maxListHeight > 0 && maxListHeight < 104,
        isVisible = fits && !isTooShort,
        { openItem: openItem, keepHover: keepHover } = resolveHoveredNavigatorItem(
          hoveredItem,
          timelineItems,
          getTurnQueryArg && isVisible && !isScrolling
        );
      if (!(hoveredItem === undefined || keepHover)) {
        setHoveredItem(undefined);
      }
      if (!context || !getTurnQueryArg) return null;
      getTurnQueryArg = context.getTurnQueryArg;
      var itemKeys = timelineItems.map(getNavItemKey);
      if (!(focusedKey === undefined || itemKeys.includes(focusedKey))) {
        setFocusedKey(undefined);
      }
      var tabStopKey =
        [focusedKey, activeIndex === undefined ? undefined : `turn-${activeIndex}`].find(
          (item) => item !== undefined && itemKeys.includes(item)
        ) ?? itemKeys[0];
      className = React.createElement(
        "nav",
        {
          ref: ref,
          "aria-label": "Conversation turns",
          "data-testid": "conversation-navigator",
          "data-mode": mode,
          ["data-turn-count"]: length,
          "data-fits": fits ? undefined : "false",
          "data-too-short": isTooShort ? "true" : undefined,
          "aria-hidden": isVisible ? undefined : true,
          className: joinClassNames(
            !isVisible && "invisible",
            "group/rail pointer-events-none absolute inset-y-0 left-0 z-10 flex w-7 flex-col items-center justify-center",
            className
          ),
        },
        <TooltipProvider2 delay={75} closeDelay={200}>
          <div className="relative flex min-h-0 flex-col">
            {scrollOverflow.top && (
              <ConversationNavScrollButton direction="up" onScroll={handleScroll} />
            )}
            <ol
              ref={ref2}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onPointerMove={hoverPrefetch.onPointerMove}
              onPointerLeave={hoverPrefetch.onPointerLeave}
              onScroll={handleScroll2}
              onWheel={isScrollable ? markScrolling : undefined}
              onTouchMove={isScrollable ? markScrolling : undefined}
              data-fade={
                SCROLL_FADE_ATTR_VALUES[
                  Number(scrollOverflow.top) + 2 * Number(scrollOverflow.bottom)
                ]
              }
              style={{
                maxHeight: maxListHeight > 0 ? maxListHeight : undefined,
                ...(isScrollable && {
                  overflowY: "auto",
                  scrollbarWidth: "none",
                }),
                maskImage: buildVerticalScrollFadeMask(scrollOverflow.top, scrollOverflow.bottom),
              }}
              className={joinClassNames(
                isScrollable && "scrollbar-none overflow-x-hidden overscroll-contain",
                "pointer-events-auto m-0 flex list-none flex-col items-center p-0 transition-opacity duration-300",
                "opacity-55 group-hover/rail:opacity-100 group-focus-within/rail:opacity-100"
              )}
            >
              {timelineItems.map((item, index) => {
                index = itemKeys[index];
                return item.kind === "dot" ? (
                  <ConversationNavTurnDot
                    key={index}
                    index={item.index}
                    total={length}
                    isActive={item.index === activeIndex}
                    isTabStop={index === tabStopKey}
                    cardHandle={cardHandle}
                    triggerId={`${triggerIdPrefix}${index}`}
                    onSelect={handleSelect}
                  />
                ) : (
                  <ConversationNavChapterBar
                    key={index}
                    chapter={item.chapter}
                    label={chapterLabels.get(item.chapter.key) ?? ""}
                    isTabStop={index === tabStopKey}
                    cardHandle={cardHandle}
                    triggerId={`${triggerIdPrefix}${index}`}
                    onSelect={handleSelect2}
                  />
                );
              })}
            </ol>
            {scrollOverflow.bottom && (
              <ConversationNavScrollButton direction="down" onScroll={handleScroll} />
            )}
          </div>
          <ConversationNavHoverOverlay
            handle={cardHandle}
            triggerIdPrefix={triggerIdPrefix}
            openItem={openItem}
            turns={turns}
            getTurnQueryArg={getTurnQueryArg}
            getChapterTitleArg={context.getChapterTitleArg}
            onOpenChange={handleOpenChange}
            onJump={handleJump}
          />
        </TooltipProvider2>
      );
      return portalContainer ? ReactDOM.createPortal(className, portalContainer) : className;
    }
  );
  emitter3 = new Emitter3();
  SectionObserverRegistry = class {
    constructor() {
      this.sections = new Map();
      this.startStepIndexByElement = new WeakMap();
      this.pendingDetach = new Set();
    }
    attach(sectionKey, element, startStepIndex) {
      this.pendingDetach.delete(sectionKey);
      var existing = this.sections.get(sectionKey);
      if (existing?.element !== element) {
        if (existing) {
          this.release(existing.element);
        }
        this.observer?.observe(element);
      }
      this.sections.set(sectionKey, {
        element: element,
        startStepIndex: startStepIndex,
      });
      this.startStepIndexByElement.set(element, startStepIndex);
    }
    detach(sectionKey) {
      if (this.sections.has(sectionKey)) {
        if (this.pendingDetach.size === 0) {
          queueMicrotask(() => this.flush());
        }
        this.pendingDetach.add(sectionKey);
      }
    }
    connect(observer, onDetach) {
      this.disconnect();
      this.observer = observer;
      this.onDetach = onDetach;
      for (let [sectionKey, { element: element }] of this.sections) {
        if (!this.pendingDetach.has(sectionKey)) observer.observe(element);
      }
    }
    disconnect() {
      this.observer?.disconnect();
      this.onDetach = this.observer = undefined;
    }
    flush() {
      for (let sectionKey of this.pendingDetach) {
        let entry = this.sections.get(sectionKey);
        if (entry) {
          this.sections.delete(sectionKey);
          this.release(entry.element);
        }
      }
      this.pendingDetach.clear();
    }
    release(element) {
      this.observer?.unobserve(element);
      this.onDetach?.(element);
    }
  };
  InlineChangesActionButtons = ({ onAcceptAll: onAcceptAll, onRejectAll: onRejectAll }) => {
    var { logEvent: logEvent } = useLogEvent(),
      {
        cascadeContext: {
          state: { agentStateProvider: agentStateProvider },
        },
      } = useCortexStepHandler(),
      handleAction = (eventName, action) => {
        (async () => {
          let state = agentStateProvider.getState(),
            stepCount = selector5(state);
          logEvent(eventName, {
            extra: {
              trajectoryId: selector2(state) ?? "",
              stepIndex: stepCount ? (stepCount - 1).toString() : "",
            },
          });
          await action();
        })();
      };
    return (
      <div className="flex flex-row items-center gap-1">
        <button
          type="button"
          className="cursor-pointer select-none rounded px-1 opacity-50 hover:opacity-70 border-none bg-transparent"
          onClick={() => {
            handleAction(analyticsEvents.CASCADE_CHANGES_REJECT_ALL, onRejectAll);
          }}
        >
          Reject all
        </button>
        <button
          type="button"
          className="cursor-pointer select-none rounded bg-primary px-1 text-primary-foreground border-none hover:bg-primary/90 transition-colors"
          onClick={() => {
            handleAction(analyticsEvents.CASCADE_CHANGES_ACCEPT_ALL, onAcceptAll);
          }}
        >
          Accept all
        </button>
      </div>
    );
  };
  InlineFileDiffList = ({ fileDiffData: fileDiffData }) => {
    var { workspaceInfo: workspaceInfo, stepHandler: { openFile: openFile } = {} } =
        useCortexStepHandler(),
      homeDir = workspaceInfo.homeDir,
      workspaceUris = workspaceInfo.workspaceUris;
    return (
      <div className="flex flex-col">
        {fileDiffData.map((item, index) => {
          var uri = item.uri,
            diffType = item.diffType,
            numInsertions = item.numInsertions;
          item = item.numDeletions;
          return (
            <div
              key={index}
              className="flex cursor-pointer select-none flex-row items-center gap-x-2 border-border p-1 px-2 hover:bg-muted"
              onClick={(event) => {
                openFile?.(uri);
                event.stopPropagation();
                event.preventDefault();
              }}
            >
              <div
                className={joinClassNames(
                  "flex aspect-square h-3 w-3 flex-none items-center justify-center rounded-sm border",
                  diffType === "addition"
                    ? "!border-green text-green"
                    : "!border-orange text-orange"
                )}
              >
                {diffType === "addition" ? (
                  <SymbolIcon name="add" size={10} />
                ) : (
                  <span className="h-1 w-1 flex-none rounded-full border !border-orange bg-orange" />
                )}
              </div>
              <div className="flex flex-row items-center gap-x-1">
                <span className="min-w-5 text-sm text-green-500">+{numInsertions}</span>
                <span className="min-w-5 text-sm text-red-500">-{item}</span>
              </div>
              <span className="whitespace-nowrap opacity-80">{getPathBasename(uri)}</span>
              <span
                data-tooltip-id={`changes-overview-${index}`}
                className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-sm opacity-50"
                dir="rtl"
              >
                <bdi>{formatCompactPath(uri, homeDir, workspaceUris)}</bdi>
                <CompactTooltipBaseUi id={`changes-overview-${index}`}>
                  <bdi>{formatCompactPath(uri, homeDir, workspaceUris)}</bdi>
                </CompactTooltipBaseUi>
              </span>
            </div>
          );
        })}
      </div>
    );
  };
  QuoteSelectionContext = React.createContext({
    selection: null,
  });
  useSectionRefRegistry = (registryRef) =>
    React.useCallback(
      (section) => (element) => {
        if (registryRef?.current) {
          var key = section.key;
          if (element) {
            registryRef.current.set(key, createStepRangeEntry(element, section));
          } else {
            registryRef.current.delete(key);
          }
        }
      },
      [registryRef, createStepRangeEntry]
    );
  FeatureBannerItem = ({ banner: banner }) => (
    <AgentInputBanner
      data-testid="feature-banner"
      icon={<SymbolIcon name="warning" size={14} className="text-warning" />}
      message={
        <>
          {banner.message}
          {banner.action && (
            <>
              {" "}
              <Button variant="link" size="custom" onClick={banner.action.onClick}>
                {banner.action.label}
              </Button>
            </>
          )}
        </>
      }
    />
  );
  FeatureBannerList = ({ banners: banners }) =>
    banners.length === 0 ? null : (
      <>
        {banners.map((banner) => (
          <FeatureBannerItem key={banner.key} banner={banner} />
        ))}
      </>
    );
  GlobalBanners = () => {
    var banners = useFeatureManager(),
      openSettings = useSettingsFeature().useOpenSettings(),
      c = banners.get("bannersFeature"),
      observableState = useObservableState(c ?? undefined);
    c = useSelector(selectCurrentAuthState)?.state;
    var authStatusBanner = getAuthStatusBanner(c, () => {
        openSettings({
          targetScreen: "Account",
        });
      }),
      cloudTriggers = banners.get("extensibility")?.cloudTriggers;
    banners = useObservableState(cloudTriggers?.triggers);
    var showNotification = useShowNotification(),
      recordError = useRecordError(),
      [isRefreshingCredentials, setIsRefreshingCredentials] = React.useState(false),
      ref = React.useRef(false),
      [renewedTriggers, setRenewedTriggers] = React.useState(),
      credentialStatus =
        banners && renewedTriggers !== banners
          ? getWorstTriggerCredentialStatus(banners)
          : undefined,
      handleRenewCredentials = React.useCallback(async () => {
        if (cloudTriggers?.renewCredentials && !ref.current) {
          ref.current = true;
          setIsRefreshingCredentials(true);
          try {
            await cloudTriggers.renewCredentials();
            setRenewedTriggers(cloudTriggers.triggers.getState());
            showNotification({
              title: "Refreshed credentials for all automations.",
              tag: "cloud-trigger-renew-all-success",
            });
          } catch (error) {
            undefined;
            recordError(uiErrorIds.SIDECAR_RENEW_CREDENTIALS_FAILED, error);
            showNotification({
              title: "Failed to refresh credentials",
              tag: "cloud-trigger-renew-all-error",
            });
          } finally {
            ref.current = false;
            setIsRefreshingCredentials(false);
          }
        }
      }, [showNotification, cloudTriggers, recordError]),
      [isOpen, setIsOpen] = React.useState(false),
      [title, setTitle] = React.useState(""),
      [modalComponent, setModalComponent] = React.useState(null);
    banners = React.useMemo(() => {
      var featureBanners = attachBannerInstructionsActions(
          observableState ?? [],
          (modalTitle, component) => {
            setModalComponent(() => component);
            setTitle(modalTitle);
            setIsOpen(true);
          }
        ),
        allBanners = [];
      if (authStatusBanner) {
        allBanners.push(authStatusBanner);
      }
      if (!(
        !cloudTriggers?.renewCredentials ||
        (credentialStatus !== "expiring_soon" && credentialStatus !== "expired")
      )) {
        allBanners.push({
          key: "cloud-trigger-credentials",
          message:
            credentialStatus === "expired"
              ? "Credentials for one or more automations have expired."
              : "Credentials for one or more automations expire in less than a week.",
          action: {
            label: isRefreshingCredentials
              ? "Refreshing credentials..."
              : "Refresh all credentials",
            onClick: () => {
              handleRenewCredentials();
            },
          },
        });
      }
      allBanners.push(...featureBanners);
      return allBanners;
    }, [
      observableState,
      authStatusBanner,
      cloudTriggers?.renewCredentials,
      credentialStatus,
      isRefreshingCredentials,
      handleRenewCredentials,
    ]);
    return banners.length === 0 ? null : (
      <>
        <FeatureBannerList banners={banners} />
        {modalComponent && (
          <Modal
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            title={title}
            className="bg-card rounded-lg"
            innerContentClassName="pb-2"
          >
            {React.createElement(modalComponent)}
          </Modal>
        )}
      </>
    );
  };
  hasLoggedColdConversationLoad = false;
  useCopyConversationMarkdown = (conversationId) => {
    var { convertTrajectoryToMarkdown: convertTrajectoryToMarkdown } = useAgentServiceContext(),
      dispatch = useDispatch();
    return React.useCallback(async () => {
      if (conversationId)
        try {
          let { markdown: markdown } = await convertTrajectoryToMarkdown({
            conversationId: conversationId,
          });
          if (markdown) {
            await copyTextToClipboard(markdown);
            dispatch(
              addNotification({
                tag: "copy-markdown-toast",
                title: "Conversation copied as Markdown to clipboard",
              })
            );
          }
        } catch (error) {
          undefined;
          console.error("Failed to copy conversation markdown:", error);
        }
    }, [conversationId, convertTrajectoryToMarkdown, dispatch]);
  };
  PermissionRequestCard = ({
    permissionSpec: permissionSpec,
    trajectoryId: trajectoryId,
    stepIndex: stepIndex,
    cascadeId: cascadeId,
    toolName: toolName,
  }) => {
    var resource = permissionSpec.resource,
      { sendInteraction: sendInteraction } = useCascadeUserInteraction(),
      { logEvent: logEvent } = useLogEvent(),
      { tokenizationService: tokenizationService } = useCortexStepHandler(),
      isCommandAction = resource?.action === "command" || resource?.action === "unsandboxed",
      handleSkip = useResolveCommandPlugin({
        cascadeId: cascadeId,
        commandLine: isCommandAction ? resource?.target : undefined,
        shellName: permissionSpec.shellName,
      }),
      handleSkipAll = usePermissionPromptState({
        permissionSpec: permissionSpec,
        trajectoryId: trajectoryId,
        stepIndex: stepIndex,
        cascadeId: cascadeId,
        toolName: toolName,
        sendInteraction: sendInteraction,
        logEvent: logEvent,
        resolvedPlugin: handleSkip,
      }),
      titleText = handleSkipAll.titleText,
      commandPlugin = handleSkipAll.commandPlugin,
      commandPluginState = handleSkipAll.commandPluginState,
      downloadDetails = handleSkipAll.downloadDetails,
      isUnsandboxed = handleSkipAll.isUnsandboxed,
      isCustom = handleSkipAll.isCustom,
      isEscalateAdmin = handleSkipAll.isEscalateAdmin,
      isOnceOnlyDownload = handleSkipAll.isOnceOnlyDownload,
      showRawTarget = handleSkipAll.showRawTarget,
      editedTarget = handleSkipAll.editedTarget,
      setEditedTarget = handleSkipAll.setEditedTarget;
    trajectoryId = handleSkipAll.mockEntry;
    stepIndex = handleSkipAll.validSelectedOptionIds;
    cascadeId = handleSkipAll.writeInResponse;
    toolName = handleSkipAll.setWriteInResponse;
    var writeInActive = handleSkipAll.writeInActive,
      setWriteInActive = handleSkipAll.setWriteInActive,
      setSelectedOptionIds = handleSkipAll.setSelectedOptionIds;
    sendInteraction = handleSkipAll.disabledOptionIds;
    logEvent = handleSkipAll.handleSubmit;
    handleSkip = handleSkipAll.handleSkip;
    handleSkipAll = handleSkipAll.handleSkipAll;
    var questionNode = React.useMemo(
        () =>
          resource ? (
            <div
              className="flex flex-col gap-0.5 w-full min-w-0 pb-1"
              data-command-plugin-state={commandPluginState}
            >
              {commandPlugin && (
                <span
                  className="text-sm font-medium text-secondary-foreground animate-in fade-in duration-200"
                  data-testid="permission-app-header"
                >
                  {commandPlugin.displayName || commandPlugin.name}
                </span>
              )}
              <span className="font-medium text-foreground min-w-0 break-words">{titleText}</span>
            </div>
          ) : null,
        [resource, commandPlugin, commandPluginState, titleText]
      ),
      headerInputSlot = React.useMemo(() => {
        var targetEditor = (
          <div className="grid min-w-0 w-full rounded-lg bg-muted max-h-32 overflow-y-auto">
            <pre
              aria-hidden="true"
              className="col-start-1 row-start-1 m-0 min-w-0 w-full px-2.5 py-1.5 font-mono text-sm text-foreground whitespace-pre-wrap break-all pointer-events-none"
            >
              {isCommandAction ? (
                <HighlightedCommandLine
                  commandLine={editedTarget ?? ""}
                  shellName={permissionSpec.shellName || undefined}
                  tokenizationService={tokenizationService}
                />
              ) : (
                editedTarget
              )}
              {editedTarget?.endsWith("\n") ? " " : null}
            </pre>
            <textarea
              value={editedTarget ?? ""}
              onChange={(event) => {
                setEditedTarget(event.target.value);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                }
              }}
              rows={1}
              spellCheck={false}
              data-testid="permission-target-editor"
              className="col-start-1 row-start-1 min-w-0 w-full h-full px-2.5 py-1.5 font-mono text-sm bg-transparent border-none text-transparent caret-foreground focus:outline-none no-focus-ring resize-none overflow-hidden break-all"
              aria-label="Edit permission target"
            />
          </div>
        );
        return (
          <div className="flex flex-col gap-1 px-1 w-full">
            {downloadDetails.length > 0 ? (
              <dl
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-0.5 px-1 pb-0.5 text-sm leading-relaxed"
                data-testid="permission-download-details"
              >
                {downloadDetails.map(({ label: label, value: value }) => (
                  <React.Fragment key={label}>
                    <dt className="text-secondary-foreground">{label}</dt>
                    <dd className="m-0 min-w-0 break-all text-foreground">{value}</dd>
                  </React.Fragment>
                ))}
              </dl>
            ) : (
              permissionSpec.reason && (
                <p className="px-1 pb-0.5 text-sm text-secondary-foreground leading-relaxed">
                  {permissionSpec.reason}
                </p>
              )
            )}
            {isUnsandboxed && (
              <div className="flex items-center gap-2 px-1 text-sm text-amber-500">
                <span className="shrink-0 flex items-center justify-center w-4">
                  {"\u26a0\ufe0f"}
                </span>
                <span className="leading-relaxed truncate block">
                  Confirm the command is safe to run outside of the sandbox with full network and
                  disk access.
                </span>
              </div>
            )}
            {!isCustom && !isEscalateAdmin && !isOnceOnlyDownload && showRawTarget && targetEditor}
          </div>
        );
      }, [
        isCommandAction,
        editedTarget,
        setEditedTarget,
        permissionSpec.reason,
        permissionSpec.shellName,
        tokenizationService,
        downloadDetails,
        isUnsandboxed,
        isCustom,
        isEscalateAdmin,
        isOnceOnlyDownload,
        showRawTarget,
      ]);
    return resource ? (
      <InteractiveQuestionCard
        questions={[trajectoryId]}
        questionNodes={[questionNode]}
        headerIcon={
          commandPlugin && (
            <CommandPluginIcon name={commandPlugin.name} logo={commandPlugin.logo} size={18} />
          )
        }
        headerInputSlot={headerInputSlot}
        toolName="ask_permission"
        permissionAction={resource?.action}
        disableMarkdown
        selections={[stepIndex]}
        writeIns={[cascadeId]}
        clampedIdx={0}
        count={1}
        handlePrev={() => {}}
        handleNext={() => {}}
        handleSubmit={logEvent}
        handleSkip={handleSkip}
        handleSkipAll={handleSkipAll}
        animationKey={0}
        onToggle={(optionId) => {
          setSelectedOptionIds([optionId]);
          if (writeInActive) {
            setWriteInActive(false);
          }
        }}
        onClearSelections={() => {
          setSelectedOptionIds([]);
        }}
        onWriteInChange={toolName}
        onWriteInActiveChange={setWriteInActive}
        onNextNoWrap={() => {}}
        writeInActive={() => writeInActive}
        writeInLabel="No"
        writeInPlaceholder="(tell the agent what to do instead)"
        disabledOptionIds={sendInteraction}
      />
    ) : null;
  };
  AskQuestionCard = ({
    questions: questions,
    trajectoryId: trajectoryId,
    stepIndex: stepIndex,
    cascadeId: cascadeId,
    onDismiss: onDismiss,
  }) => {
    var { sendInteraction: sendInteraction } = useCascadeUserInteraction(),
      [selections, setSelections] = React.useState([]),
      [writeIns, setWriteIns] = React.useState([]),
      [writeInActives, setWriteInActives] = React.useState([]),
      [skipped, setSkipped] = React.useState([]),
      [activeIdx, setActiveIdx] = React.useState(0),
      [animationKey, setAnimationKey] = React.useState(0),
      lengthRef = React.useRef(0),
      ref = React.useRef(""),
      ref2 = React.useRef(null);
    if (ref2.current === null) {
      ref2.current = [];
    }
    var ref3 = React.useRef(0),
      undefinedRef = React.useRef(undefined),
      undefinedRef2 = React.useRef(undefined),
      ref4 = React.useRef(false),
      { askQuestionDraftsRef: askQuestionDraftsRef } = React.useContext(InputBoxContext),
      draftKey = `${trajectoryId}-${stepIndex}`,
      current = useIsVoiceListeningForCascade(cascadeId),
      current2 = useVoiceAskQuestionProgress(cascadeId, stepIndex),
      ref5 = React.useRef(current2);
    ref5.current = current2;
    var ref6 = React.useRef({
      selections: selections,
      writeIns: writeIns,
      writeInActives: writeInActives,
      activeIdx: activeIdx,
      skipped: skipped,
    });
    ref6.current = {
      selections: selections,
      writeIns: writeIns,
      writeInActives: writeInActives,
      activeIdx: activeIdx,
      skipped: skipped,
    };
    var saveDraft = React.useCallback(
        (deleteIfEmpty) => {
          var askQuestionDrafts = askQuestionDraftsRef?.current;
          if (askQuestionDrafts) {
            var skipped = ref6.current,
              selections = skipped.selections,
              writeIns = skipped.writeIns,
              activeIdx = skipped.activeIdx;
            skipped = skipped.skipped;
            var hasSelections = selections.some((item) => item.length > 0),
              hasWriteIns = writeIns.some((item) => item !== ""),
              hasSkipped = skipped.some(Boolean),
              hasProgress = activeIdx > 0 || undefinedRef.current !== undefined;
            if (hasSelections || hasWriteIns || hasSkipped || hasProgress) {
              askQuestionDrafts.set(draftKey, {
                selections: selections,
                writeIns: writeIns,
                questionsText: ref.current,
                activeIdx: activeIdx,
                skipped: skipped,
                userDirty: [...(ref2.current ?? [])],
                lastVoiceIdx: ref3.current,
                lastAppliedVoice: undefinedRef.current
                  ? cloneQuestionResponses(undefinedRef.current)
                  : undefined,
              });
            } else {
              if (deleteIfEmpty) {
                askQuestionDrafts.delete(draftKey);
              }
            }
          }
        },
        [askQuestionDraftsRef, draftKey]
      ),
      syncVoiceProgress = React.useCallback(
        (selections, writeIns, skipped, activeIdx) => {
          ref6.current = {
            ...ref6.current,
            selections: selections,
            writeIns: writeIns,
            activeIdx: activeIdx,
            skipped: skipped,
          };
          if (!(questions.length <= 1 || !cascadeId || stepIndex < 0)) {
            var userDirty = ref2.current ?? [],
              lastAppliedVoice = undefinedRef.current;
            activeIdx = questions.map((item, index) =>
              userDirty[index]
                ? {
                    selectedOptionIds: [...(lastAppliedVoice?.[index]?.selectedOptionIds ?? [])],
                    writeInResponse: lastAppliedVoice?.[index]?.writeInResponse ?? "",
                    skipped: lastAppliedVoice?.[index]?.skipped ?? false,
                  }
                : {
                    selectedOptionIds: [...(selections[index] ?? [])],
                    writeInResponse: getEffectiveWriteInResponse(
                      item,
                      selections[index],
                      writeIns[index]
                    ).trim(),
                    skipped: skipped[index] ?? false,
                  }
            );
            if (
              activeIdx.some(hasQuestionResponse2) ||
              (lastAppliedVoice?.some(hasQuestionResponse2) ?? false)
            ) {
              var index = activeIdx.findIndex((item) => !hasQuestionResponse2(item));
              ref3.current = index === -1 ? questions.length - 1 : index;
              undefinedRef.current = cloneQuestionResponses(activeIdx);
              syncVoiceAskQuestionProgress(cascadeId, stepIndex, activeIdx);
            }
          }
        },
        [cascadeId, questions, stepIndex]
      ),
      updateUserDirty = React.useCallback(
        (nextSelections, nextWriteIns, nextSkipped, questionIndex) => {
          var effectiveWriteInResponse = getEffectiveWriteInResponse(
            questions[questionIndex],
            nextSelections[questionIndex],
            nextWriteIns[questionIndex]
          );
          if (
            (nextSelections[questionIndex]?.length ?? 0) !== 0 ||
            effectiveWriteInResponse.trim() !== "" ||
            (nextSkipped[questionIndex] ?? false)
          ) {
            if (ref2.current) {
              ref2.current[questionIndex] = true;
            }
          } else {
            if (ref2.current) {
              ref2.current[questionIndex] = false;
            }
            if (hasQuestionResponse2(undefinedRef.current?.[questionIndex])) {
              syncVoiceProgress(nextSelections, nextWriteIns, nextSkipped, ref6.current.activeIdx);
            }
          }
        },
        [questions, syncVoiceProgress]
      );
    React.useEffect(() => {
      var current = questions.map((item) => item.question ?? "").join("|");
      if (questions.length !== lengthRef.current || current !== ref.current) {
        var skipped = lengthRef.current > 0,
          activeIdx = askQuestionDraftsRef?.current,
          writeInActives = activeIdx?.get(draftKey);
        let validDraft =
          writeInActives &&
          writeInActives.selections.length === questions.length &&
          writeInActives.writeIns.length === questions.length &&
          (writeInActives.questionsText === undefined ||
            writeInActives.questionsText === current) &&
          (writeInActives.activeIdx === undefined ||
            (writeInActives.activeIdx >= 0 && writeInActives.activeIdx < questions.length))
            ? writeInActives
            : undefined;
        if ((writeInActives && !validDraft) || (skipped && !validDraft)) {
          if (writeInActives && !validDraft) activeIdx?.delete(draftKey);
          undefinedRef2.current = ref5.current;
          clearVoiceAskQuestionProgress(cascadeId, stepIndex);
        }
        let selections = validDraft
            ? validDraft.selections.map((selection) => [...selection])
            : questions.map(() => []),
          writeIns = validDraft ? [...validDraft.writeIns] : questions.map(() => "");
        skipped =
          validDraft?.skipped && validDraft.skipped.length === questions.length
            ? [...validDraft.skipped]
            : questions.map(() => false);
        activeIdx = validDraft?.activeIdx ?? 0;
        writeInActives = questions.map((item, index) =>
          item.isMultiSelect
            ? (writeIns[index] ?? "") !== ""
            : (selections[index]?.length ?? 0) === 0 && (writeIns[index] ?? "") !== ""
        );
        ref2.current =
          validDraft?.userDirty && validDraft.userDirty.length === questions.length
            ? [...validDraft.userDirty]
            : questions.map(() => false);
        ref3.current = validDraft?.lastVoiceIdx ?? activeIdx;
        undefinedRef.current =
          validDraft?.lastAppliedVoice && validDraft.lastAppliedVoice.length === questions.length
            ? cloneQuestionResponses(validDraft.lastAppliedVoice)
            : undefined;
        ref6.current = {
          selections: selections,
          writeIns: writeIns,
          writeInActives: writeInActives,
          activeIdx: activeIdx,
          skipped: skipped,
        };
        setSelections(selections);
        setWriteIns(writeIns);
        setSkipped(skipped);
        setWriteInActives(writeInActives);
        setActiveIdx(activeIdx);
        lengthRef.current = questions.length;
        ref.current = current;
      }
    }, [questions, draftKey, askQuestionDraftsRef, cascadeId, stepIndex]);
    React.useEffect(() => {
      if (current2 && current2 !== undefinedRef2.current) {
        undefinedRef2.current = undefined;
        if (questions.length !== 0 && current2.length === questions.length) {
          var prevVoice = undefinedRef.current;
          if (
            !prevVoice ||
            prevVoice.length !== current2.length ||
            !current2.every((item, index) => areQuestionResponsesEqual(prevVoice[index], item))
          ) {
            var latestState = ref6.current,
              userDirty = ref2.current ?? [],
              shouldApplyVoice = (index) =>
                !userDirty[index] &&
                !areQuestionResponsesEqual(prevVoice?.[index], current2[index]),
              selections = questions.map((item, index) =>
                shouldApplyVoice(index)
                  ? [...(current2[index]?.selectedOptionIds ?? [])]
                  : [...(latestState.selections[index] ?? [])]
              ),
              writeIns = questions.map((item, index) =>
                shouldApplyVoice(index)
                  ? (current2[index]?.writeInResponse ?? "")
                  : (latestState.writeIns[index] ?? "")
              ),
              skipped = questions.map((item, index) =>
                shouldApplyVoice(index)
                  ? (current2[index]?.skipped ?? false)
                  : (latestState.skipped[index] ?? false)
              ),
              writeInActives = questions.map((item, index) =>
                shouldApplyVoice(index)
                  ? item.isMultiSelect
                    ? writeIns[index] !== ""
                    : selections[index].length === 0 && writeIns[index] !== ""
                  : (latestState.writeInActives[index] ?? false)
              ),
              current = questions.findIndex((item, index) =>
                index === latestState.activeIdx && userDirty[index]
                  ? true
                  : !(skipped[index] || selections[index].length > 0 || writeIns[index] !== "")
              );
            current = current === -1 ? questions.length - 1 : current;
            var shouldAdvanceActive =
                !userDirty[latestState.activeIdx] &&
                latestState.activeIdx === ref3.current &&
                current !== latestState.activeIdx,
              activeIdx = shouldAdvanceActive ? current : latestState.activeIdx;
            ref3.current = current;
            undefinedRef.current = cloneQuestionResponses(current2);
            ref6.current = {
              selections: selections,
              writeIns: writeIns,
              writeInActives: writeInActives,
              activeIdx: activeIdx,
              skipped: skipped,
            };
            setSelections(selections);
            setWriteIns(writeIns);
            setWriteInActives(writeInActives);
            setSkipped(skipped);
            if (shouldAdvanceActive) {
              setAnimationKey((prev) => prev + 1);
              setActiveIdx(current);
            }
            saveDraft(false);
          }
        }
      } else {
        if (!current2) undefinedRef2.current = undefined;
        undefinedRef.current = undefined;
      }
    }, [current2, questions, saveDraft]);
    React.useEffect(() => {
      var Y = ref4.current;
      if ((ref4.current = current) && !Y) {
        Y = ref6.current;
        syncVoiceProgress(Y.selections, Y.writeIns, Y.skipped, Y.activeIdx);
      }
    }, [current, syncVoiceProgress]);
    React.useEffect(
      () => () => {
        saveDraft(false);
      },
      [saveDraft]
    );
    var submitWithSkipped = React.useCallback(
        async (nextSkipped) => {
          if (trajectoryId && stepIndex !== undefined && stepIndex !== -1 && cascadeId) {
            var latestState = ref6.current;
            await sendInteraction(cascadeId, trajectoryId, stepIndex, {
              case: "askQuestion",
              value: create(cortexPb.AskQuestionInteractionSchema, {
                responses: questions.map((item, index) => ({
                  ...item,
                  selectedOptionIds: latestState.selections[index] ?? [],
                  writeInResponse: getEffectiveWriteInResponse(
                    item,
                    latestState.selections[index],
                    latestState.writeIns[index]
                  ),
                  skipped: nextSkipped[index] ?? false,
                })),
                cancelled: false,
              }),
            });
            askQuestionDraftsRef.current?.delete(draftKey);
            undefinedRef.current = undefined;
            clearVoiceAskQuestionProgress(cascadeId, stepIndex);
          } else
            console.warn(
              "submitWithSkipped early return: missing trajectoryId, stepIndex, or cascadeId",
              {
                trajectoryId: trajectoryId,
                stepIndex: stepIndex,
                cascadeId: cascadeId,
              }
            );
        },
        [
          cascadeId,
          trajectoryId,
          stepIndex,
          questions,
          draftKey,
          askQuestionDraftsRef,
          sendInteraction,
        ]
      ),
      handleSubmit = React.useCallback(() => {
        submitWithSkipped(ref6.current.skipped);
      }, [submitWithSkipped]),
      handleSkip = React.useCallback(() => {
        if (ref2.current) {
          ref2.current[activeIdx] = false;
        }
        var writeInActives = ref6.current,
          skipped = [...writeInActives.skipped];
        skipped[activeIdx] = true;
        var selections = writeInActives.selections.map((selection, index) =>
            index === activeIdx ? [] : [...selection]
          ),
          writeIns = writeInActives.writeIns.map((writeIn, index) =>
            index === activeIdx ? "" : writeIn
          );
        writeInActives = writeInActives.writeInActives.map((writeInActive, index) =>
          index === activeIdx ? false : writeInActive
        );
        ref6.current = {
          selections: selections,
          writeIns: writeIns,
          writeInActives: writeInActives,
          activeIdx: activeIdx,
          skipped: skipped,
        };
        setSelections(selections);
        setWriteIns(writeIns);
        setWriteInActives(writeInActives);
        setSkipped(skipped);
        if (activeIdx < questions.length - 1) {
          writeInActives = activeIdx + 1;
          setAnimationKey((prev) => prev + 1);
          setActiveIdx(writeInActives);
          syncVoiceProgress(selections, writeIns, skipped, writeInActives);
          saveDraft(false);
        } else {
          submitWithSkipped(skipped);
        }
      }, [activeIdx, questions.length, saveDraft, submitWithSkipped, syncVoiceProgress]),
      handleSkipAll = React.useCallback(async () => {
        var latestState = ref6.current,
          skipped = [...latestState.skipped];
        for (let V = activeIdx; V < questions.length; V++) {
          let hasWriteIn =
            getEffectiveWriteInResponse(
              questions[V],
              latestState.selections[V],
              latestState.writeIns[V]
            ) !== "";
          if (!((latestState.selections[V]?.length ?? 0) > 0 || hasWriteIn)) {
            skipped[V] = true;
            if (ref2.current) {
              ref2.current[V] = true;
            }
          }
        }
        ref6.current = {
          ...latestState,
          skipped: skipped,
        };
        setSkipped(skipped);
        submitWithSkipped(skipped);
      }, [activeIdx, questions, submitWithSkipped]),
      handleDismiss = React.useCallback(() => {
        undefinedRef.current = undefined;
        clearVoiceAskQuestionProgress(cascadeId, stepIndex);
        onDismiss?.();
      }, [cascadeId, stepIndex, onDismiss]);
    return (
      <InteractiveQuestionCard
        questions={questions}
        selections={selections}
        writeIns={writeIns}
        toolName="ask_question"
        clampedIdx={activeIdx}
        count={questions.length}
        collapsible
        onDismiss={onDismiss ? handleDismiss : undefined}
        suppressAutoFocus={current}
        handlePrev={() => {
          if (activeIdx > 0) {
            let activeIdx2 = activeIdx - 1;
            ref6.current = {
              ...ref6.current,
              activeIdx: activeIdx2,
            };
            setAnimationKey((prev) => prev + 1);
            setActiveIdx(activeIdx2);
            saveDraft(false);
          }
        }}
        handlePeekNext={() => {
          if (activeIdx < questions.length - 1) {
            let activeIdx2 = activeIdx + 1;
            ref6.current = {
              ...ref6.current,
              activeIdx: activeIdx2,
            };
            setAnimationKey((prev) => prev + 1);
            setActiveIdx(activeIdx2);
            saveDraft(false);
          }
        }}
        handleNext={() => {
          if (activeIdx < questions.length - 1) {
            let nextIdx = activeIdx + 1,
              latestState = ref6.current;
            if (ref2.current) {
              ref2.current[activeIdx] = false;
            }
            setAnimationKey((prev) => prev + 1);
            setActiveIdx(nextIdx);
            syncVoiceProgress(
              latestState.selections,
              latestState.writeIns,
              latestState.skipped,
              nextIdx
            );
            saveDraft(false);
          }
        }}
        handleSubmit={handleSubmit}
        handleSkip={handleSkip}
        handleSkipAll={handleSkipAll}
        animationKey={animationKey}
        onToggle={(optionId) => {
          var latestState = ref6.current,
            selections = latestState.selections.map((selection) => [...selection]);
          if (questions[activeIdx].isMultiSelect) {
            if (selections[activeIdx].includes(optionId)) {
              selections[activeIdx] = selections[activeIdx].filter((item) => item !== optionId);
            } else {
              selections[activeIdx] = [...selections[activeIdx], optionId];
            }
          } else {
            selections[activeIdx] = [optionId];
          }
          var writeInActives = [...latestState.writeInActives];
          if (!questions[activeIdx].isMultiSelect) {
            writeInActives[activeIdx] = false;
          }
          var skipped = [...latestState.skipped];
          skipped[activeIdx] = false;
          ref6.current = {
            ...latestState,
            selections: selections,
            writeInActives: writeInActives,
            activeIdx: activeIdx,
            skipped: skipped,
          };
          setSelections(selections);
          if (!questions[activeIdx].isMultiSelect) {
            setWriteInActives(writeInActives);
          }
          setSkipped(skipped);
          updateUserDirty(selections, latestState.writeIns, skipped, activeIdx);
          saveDraft(true);
        }}
        onClearSelections={() => {
          var latestState = ref6.current;
          if ((latestState.selections[activeIdx]?.length ?? 0) !== 0) {
            var selections = latestState.selections.map((selection) => [...selection]);
            selections[activeIdx] = [];
            ref6.current = {
              ...latestState,
              selections: selections,
            };
            setSelections(selections);
            if (latestState.writeInActives[activeIdx]) {
              if (ref2.current) {
                ref2.current[activeIdx] = true;
              }
            } else {
              updateUserDirty(selections, latestState.writeIns, latestState.skipped, activeIdx);
            }
            saveDraft(true);
          }
        }}
        onWriteInChange={(value) => {
          var latestState = ref6.current,
            writeIns = [...latestState.writeIns];
          writeIns[activeIdx] = value;
          var skipped = [...latestState.skipped];
          if (value !== "") {
            skipped[activeIdx] = false;
          }
          ref6.current = {
            ...latestState,
            writeIns: writeIns,
            skipped: skipped,
          };
          setWriteIns(writeIns);
          if (value !== "") {
            setSkipped(skipped);
          }
          updateUserDirty(latestState.selections, writeIns, skipped, activeIdx);
          saveDraft(true);
        }}
        onWriteInActiveChange={(isActive) => {
          var latestState = ref6.current,
            writeInActives = [...latestState.writeInActives];
          writeInActives[activeIdx] = isActive;
          ref6.current = {
            ...latestState,
            writeInActives: writeInActives,
          };
          setWriteInActives(writeInActives);
        }}
        onNextNoWrap={() => {
          if (questions.length !== 0) {
            var latestState = ref6.current,
              nextIdx = Math.min(latestState.activeIdx + 1, questions.length - 1);
            if (ref2.current) {
              ref2.current[latestState.activeIdx] = false;
            }
            if (nextIdx !== latestState.activeIdx) {
              setAnimationKey((prev) => prev + 1);
              setActiveIdx(nextIdx);
            }
            syncVoiceProgress(
              latestState.selections,
              latestState.writeIns,
              latestState.skipped,
              nextIdx
            );
            saveDraft(false);
          }
        }}
        writeInActive={(index) => writeInActives[index]}
      />
    );
  };
  userInputTurnCountSelector = {
    selector: function (state, startStepIndex) {
      state = state?.trajectorySlice?.stepsInSlice;
      if (!state || startStepIndex < 0) return 0;
      var count = 0;
      for (let step of state) {
        if (step.step.case === "userInput") {
          if (!step.metadata?.isInterruptingStep) {
            if (getSourceStepIndex(step.metadata) >= startStepIndex) count++;
          }
        }
      }
      return count;
    },
  };
  useBattleModeTurnLimit = (cascadeId) => {
    var maxTurns = useMendelIntParam("battle-mode-max-turns", 0),
      turnCount = useSelector((state) =>
        cascadeId ? resolveBattleModeInfo(state, cascadeId) : undefined
      ),
      isActive = !!turnCount && turnCount.status === "active";
    turnCount = turnCount?.startStepIndex ?? 0;
    var agentStateProvider = useAgentStateProvider(cascadeId);
    turnCount = useObservableSelector(agentStateProvider, userInputTurnCountSelector, turnCount);
    return {
      maxTurns: maxTurns,
      turnCount: turnCount,
      isTurnLimitReached: isActive && maxTurns > 0 && turnCount >= maxTurns,
      turnLimitMessage:
        "You've reached the maximum number of turns for this battle. End battle mode to continue.",
    };
  };
  runningItemsTransitionStyle = {
    transitionDuration: "500ms",
  };
  RunningItemsPanel = ({
    tasks: tasks,
    cascadeId: cascadeId,
    trajectoryId: trajectoryId,
    accumulatedSections: accumulatedSections,
  }) => {
    var dispatch = useDispatch(),
      store = useStore(),
      logClickEvent = useLogClickEvent(),
      openConversationFromSource = useOpenConversationFromSource(),
      { scrollRef: scrollRef, overflow: overflow, onScroll: onScroll } = useScrollOverflow(),
      { cancelCascadeSteps: cancelCascadeSteps } = useAgentServiceContext(),
      cancelCascade = useCancelCascade(),
      scopedOpenAuxTab = useScopedOpenAuxTab(
        cascadeId
          ? createPanelScope({
              cascadeId: cascadeId,
            })
          : undefined,
        "running_items_panel"
      ),
      activityStatusText = useIsMobileLayout(),
      [persistedExpanded, setPersistedExpanded] = usePersistentState(
        `running-items-panel-expanded-${cascadeId}`,
        (value) => JSON.stringify(value),
        (serialized) => JSON.parse(serialized)
      ),
      isExpanded = persistedExpanded ?? !activityStatusText;
    activityStatusText = useRunningActivityStatus("tree").text;
    var featureManager = useFeatureManager(),
      isEnabled = featureManager.get("rawCommandDetails")?.isEnabled ?? true,
      isBrowserWebviewEnabled = isBrowserSubagentWebviewEnabled(featureManager),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      subagentSummaries = useSubagentSummaries(cascadeId),
      runningItems = React.useMemo(
        () => subagentSummaries.filter((item) => item.status === cortexPb.CortexStepStatus.RUNNING),
        [subagentSummaries]
      ),
      sortedTasks = React.useMemo(
        () =>
          [...tasks].sort(
            (taskA, taskB) =>
              (taskB.taskSnapshot?.stepIndex ?? 0) - (taskA.taskSnapshot?.stepIndex ?? 0)
          ),
        [tasks]
      ),
      aboveInputSections = React.useMemo(
        () =>
          (accumulatedSections ?? []).filter((item) =>
            item.locations &&
            item.locations.length !== 0 &&
            item.locations.includes(cortexPb.RenderLocation.ABOVE_INPUT)
              ? (item.items?.some((item) => !!item.renderInfo) ?? false)
              : false
          ),
        [accumulatedSections]
      ),
      totalItemCount = runningItems.length + sortedTasks.length + aboveInputSections.length;
    runningItems = [
      ...runningItems.map((item) => ({
        key: `subagent-${item.conversationId}`,
        icon: (
          <AgentStatusIcon
            isPendingUserInteraction={item.needsAttention}
            toolName={item.firstWaitingStep?.metadata?.toolCall?.name}
            isLoading={item.status === cortexPb.CortexStepStatus.RUNNING}
            isUnread={false}
            idleFallback={
              <SymbolIcon name="check_circle" size={16} className="shrink-0 opacity-50" />
            }
          />
        ),
        label: item.toolSummary || item.subagentName,
        onClick: () => {
          logClickEvent(analyticsEvents.VIEW_SUBAGENT_FROM_PANEL, "running_subagent_item");
          if (
            item.subagentName === "browser" &&
            isLiveBrowserPaneEnabled(featureManager) &&
            scopedOpenAuxTab
          ) {
            notifyLiveBrowserConvoSelect(item.conversationId);
            scopedOpenAuxTab(createLiveBrowserView());
          } else {
            var tab =
              isBrowserWebviewEnabled && cascadeId && item.subagentName === "browser"
                ? findBrowserOrAgentTabId(
                    store.getState(),
                    cascadeId,
                    item.conversationId,
                    isAuxPaneRedesignEnabled
                  )
                : undefined;
            if (tab) {
              openSidePanelAndActivateTab(
                dispatch,
                item.conversationId,
                tab,
                isAuxPaneRedesignEnabled
              );
            }
            dispatch(
              slice.actions.viewSubagent({
                parentConversationId: cascadeId,
                childConversationId: item.conversationId,
                subagentName: item.subagentName,
                toolSummary: item.toolSummary,
              })
            );
            if (tab) {
              openConversationFromSource(cascadeId, item.conversationId, {
                tab: tab,
              });
            } else {
              openConversationFromSource(cascadeId, item.conversationId);
            }
          }
        },
        onStop: (event) => {
          event.stopPropagation();
          logClickEvent(analyticsEvents.STEP_REJECT, "subagent_stop_button_panel");
          cancelCascade(item.conversationId);
        },
        tooltipId: `stop-subagent-${item.conversationId}`,
        tooltipContent: "Stop Subagent",
        labelTooltipId: `label-subagent-${item.conversationId}`,
        needsAttention: item.needsAttention,
        browserSubagentConversationId:
          isBrowserWebviewEnabled && item.subagentName === "browser"
            ? item.conversationId
            : undefined,
      })),
      ...sortedTasks.map((deadlineMs, index) => {
        var taskSnapshot = deadlineMs.taskSnapshot,
          title = isBlankOrGenericCommand(taskSnapshot?.toolSummary)
            ? undefined
            : taskSnapshot?.toolSummary,
          description = taskSnapshot?.description || taskSnapshot?.toolSummary || "Background Task",
          label = isEnabled ? description : taskSnapshot?.toolSummary || "Background task";
        deadlineMs = getScheduledTimerDeadlineMs(deadlineMs);
        return {
          key: `task-${taskSnapshot?.stepIndex ?? `index-${index}`}`,
          icon: <BackgroundWorkingIcon size={16} className="shrink-0 opacity-70" />,
          label: label,
          detail: deadlineMs !== undefined && (
            <TaskDeadlineRemaining
              deadlineMs={deadlineMs}
              className="group-hover:text-secondary-foreground"
            />
          ),
          onClick: () => {
            if (scopedOpenAuxTab && taskSnapshot?.stepIndex !== undefined) {
              logClickEvent(analyticsEvents.VIEW_BACKGROUND_TASK, "running_task_item");
              scopedOpenAuxTab({
                type: "backgroundTaskView",
                backgroundTaskView: {
                  cascadeId: cascadeId,
                  taskId: taskSnapshot.taskId,
                  trajectoryId: trajectoryId ?? "",
                  stepIndex: taskSnapshot.stepIndex,
                  commandText: description,
                  ...(title
                    ? {
                        title: title,
                      }
                    : {}),
                },
              });
            }
          },
          onStop: (event) => {
            event.stopPropagation();
            logClickEvent(analyticsEvents.STEP_REJECT, "task_stop_button");
            if (cascadeId && taskSnapshot?.stepIndex !== undefined) {
              cancelCascadeSteps(cascadeId, [taskSnapshot.stepIndex]);
            }
          },
          tooltipId: `stop-task-${taskSnapshot?.stepIndex}`,
          tooltipContent: "Stop Task",
          labelTooltipId: `label-task-${taskSnapshot?.stepIndex}`,
          fontClass: isEnabled ? "font-mono" : undefined,
        };
      }),
      ...aboveInputSections.flatMap((item) =>
        (item.items?.filter((item) => !!item.renderInfo) ?? []).map((item2, index) => {
          var {
            iconName: iconName,
            isSpinning: isSpinning,
            label: label,
            itemKey: itemKey,
          } = getAccumulatedItemDisplayInfo(item, item2, index);
          return {
            key: `section-${itemKey}`,
            icon: (
              <div className="flex items-center justify-center w-4 h-4 shrink-0">
                <SymbolIcon
                  name={iconName}
                  size={16}
                  className={`shrink-0 ${isSpinning ? "animate-spin opacity-50" : "opacity-70"}`}
                />
              </div>
            ),
            label: label,
            onClick: () => {
              if (scopedOpenAuxTab) {
                logClickEvent(
                  analyticsEvents.VIEW_ACCUMULATED_SECTION_FROM_PANEL,
                  `running_${item.key}_item`
                );
                scopedOpenAuxTab({
                  type: "overview",
                  overview: {
                    cascadeId: cascadeId,
                  },
                });
              }
            },
          };
        })
      ),
    ];
    runningItems = useAnimatedPresenceList(runningItems, (item) => item.key);
    return (
      <div
        data-testid="running-items-panel"
        className={joinClassNames(
          "grid transition-[grid-template-rows] ease-expo-out motion-reduce:transition-none",
          totalItemCount > 0 ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
        style={runningItemsTransitionStyle}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col px-3 py-1.5 rounded-t-2xl w-full">
            <button
              data-testid="running-items-panel-toggle"
              className="flex items-center justify-between cursor-pointer h-6 shrink-0 text-secondary-foreground hover:text-foreground border-none bg-transparent outline-none w-full"
              aria-label={activityStatusText}
              aria-expanded={isExpanded}
              onClick={() => {
                logClickEvent(analyticsEvents.RUNNING_ITEMS_PANEL_TOGGLE, "running_items_toggle", {
                  extra: {
                    expanded: String(!isExpanded),
                  },
                });
                setPersistedExpanded(!isExpanded);
              }}
            >
              <span>{activityStatusText}</span>
              <SymbolIcon
                name="keyboard_arrow_up"
                size={16}
                className={joinClassNames(
                  "shrink-0 transition-transform duration-150",
                  isExpanded && "rotate-180"
                )}
              />
            </button>
            <div
              className={joinClassNames(
                "grid transition-[grid-template-rows] ease-expo-out motion-reduce:transition-none",
                isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
              style={runningItemsTransitionStyle}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="py-1">
                  <div
                    ref={scrollRef}
                    onScroll={onScroll}
                    className={joinClassNames(
                      "flex flex-col overflow-y-auto",
                      isBrowserWebviewEnabled ? "max-h-56" : "max-h-32"
                    )}
                    style={{
                      maskImage:
                        overflow.top && overflow.bottom
                          ? "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)"
                          : overflow.top
                            ? "linear-gradient(to bottom, transparent, black 15%)"
                            : overflow.bottom
                              ? "linear-gradient(to bottom, black 85%, transparent)"
                              : undefined,
                    }}
                  >
                    {runningItems.map(({ item: item, key: key, show: show }) => (
                      <AnimatedCollapse
                        key={key}
                        shouldShow={show}
                        durationMs={500}
                        easingClassName="ease-expo-out"
                        className="shrink-0"
                      >
                        <RunningItemRow item={item} />
                      </AnimatedCollapse>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  SubagentPermissionPrompt = ({ subagent: subagent, inline = false }) => {
    var { stepHandler: stepHandler } = useCortexStepHandler(),
      hideSubagents = useFeatureManager().get("conversationView")?.hideSubagents ?? false,
      conversationId = subagent.conversationId,
      subagentName = subagent.subagentName,
      toolSummary = subagent.toolSummary,
      firstWaitingStep = subagent.firstWaitingStep,
      interaction = firstWaitingStep?.requestedInteraction?.interaction,
      sourceTrajectoryStepInfo = firstWaitingStep?.metadata?.sourceTrajectoryStepInfo;
    if (interaction?.case !== "permission" || !sourceTrajectoryStepInfo) return null;
    if (inline)
      return interaction.value?.resource ? (
        <div className="px-1.5 pb-1">
          <SubagentPermissionCard subagent={subagent} surface="dashboard" />
        </div>
      ) : null;
    inline = subagentName ? SUBAGENT_DISPLAY_META.get(subagentName) : undefined;
    subagent = inline?.icon ?? "robot_2";
    var trimmedToolSummary = toolSummary.trim();
    inline =
      trimmedToolSummary && trimmedToolSummary !== subagentName
        ? trimmedToolSummary
        : (inline?.label ?? subagentName);
    return (
      <>
        {!hideSubagents && (
          <button
            type="button"
            data-testid="subagent-permission-source"
            aria-label={`Open Subagent: ${inline}`}
            className="flex items-center gap-1.5 w-fit max-w-full min-w-0 px-2 pt-1 text-sm text-secondary-foreground hover:text-foreground transition-colors cursor-pointer"
            onClick={() =>
              stepHandler?.onViewSubagent?.({
                conversationId: conversationId,
                subagentName: subagentName,
                toolSummary: toolSummary,
              })
            }
          >
            <SymbolIcon name={subagent} data-icon={subagent} size={14} className="shrink-0" />
            <span className="truncate">{inline}</span>
          </button>
        )}
        <PermissionRequestCard
          permissionSpec={interaction.value}
          trajectoryId={sourceTrajectoryStepInfo.trajectoryId}
          stepIndex={sourceTrajectoryStepInfo.stepIndex}
          cascadeId={conversationId}
          toolName={firstWaitingStep?.metadata?.toolCall?.name}
        />
      </>
    );
  };
  ConversationInputArea = ({
    effectiveCascadeId: effectiveCascadeId,
    isLoading: isLoading,
    hideModelSelector: hideModelSelector,
    isSideQuestion: isSideQuestion,
    parentCascadeId: parentCascadeId,
  }) => {
    var conversationId = effectiveCascadeId || undefined,
      inline = useIsCoordinator(conversationId);
    effectiveCascadeId = useParentCascadeId(conversationId);
    var isSubagentKilled = useIsCascadeKilled(conversationId),
      disabledMessage =
        useFeatureManager().get("inputComponent")?.hideInSubagentConversation ?? false,
      { isTurnLimitReached: isTurnLimitReached, turnLimitMessage: turnLimitMessage } =
        useBattleModeTurnLimit(conversationId),
      { agentState: agentState } = useOptimisticTrajectorySelector(conversationId, {
        selector: selector,
      }),
      stepsInSlice = agentState?.trajectorySlice?.stepsInSlice ?? [],
      {
        hasActiveQuestion: hasActiveQuestion,
        activeQuestions: activeQuestions,
        activeTrajectoryId: activeTrajectoryId,
        activeStepIndex: activeStepIndex,
      } = useActiveQuestionStep(stepsInSlice, agentState?.trajectorySlice?.trajectoryId ?? ""),
      takeoverContent = hasRenderableLatestSlice(inline, agentState?.trajectorySlice),
      waitingSteps = useTrajectorySummary(
        inline && !takeoverContent ? conversationId : undefined
      )?.waitingSteps,
      topToolbarContent = React.useMemo(
        () =>
          inline
            ? (waitingSteps ?? []).flatMap((item) => (item.step ? [item.step] : []))
            : stepsInSlice,
        [inline, waitingSteps, stepsInSlice]
      ),
      {
        hasActivePermission: hasActivePermission,
        permissionInteractionSpec: permissionInteractionSpec,
        activeStepIndex: stepIndex,
        activePermissionToolName: activePermissionToolName,
      } = useActivePermissionStep(topToolbarContent),
      subagent = useFirstWaitingPermissionSubagent(takeoverContent ? undefined : conversationId),
      cancelCascadeWithSubagents = useCancelCascadeWithSubagents(),
      optionalAgentStateProvider = useOptionalAgentStateProvider(conversationId),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      tasks = orSharedEmptyArray(agentState?.backgroundTasks),
      accumulatedSections = orSharedEmptyArray(agentState?.accumulatedSections);
    topToolbarContent = React.useMemo(() => {
      if (!isAuxPaneRedesignEnabled)
        return (
          <RunningItemsPanel
            tasks={tasks}
            cascadeId={conversationId || ""}
            trajectoryId={agentState?.trajectorySlice?.trajectoryId}
            accumulatedSections={accumulatedSections}
          />
        );
    }, [
      isAuxPaneRedesignEnabled,
      tasks,
      conversationId,
      agentState?.trajectorySlice?.trajectoryId,
      accumulatedSections,
    ]);
    var [dismissedQuestionKey, setDismissedQuestionKey] = React.useState(null),
      activeQuestionKey = `${activeTrajectoryId}:${activeStepIndex}`,
      showActiveQuestion = hasActiveQuestion && dismissedQuestionKey !== activeQuestionKey,
      handleDismiss = React.useCallback(() => {
        setDismissedQuestionKey(activeQuestionKey);
        if (conversationId) {
          cancelCascadeWithSubagents(conversationId, {
            isRunning: true,
          });
        }
      }, [activeQuestionKey, conversationId, cancelCascadeWithSubagents]),
      handleCancelActiveQuestion = React.useCallback(async () => {
        setDismissedQuestionKey(activeQuestionKey);
        if (conversationId)
          try {
            await cancelCascadeWithSubagents(conversationId, {
              isRunning: true,
            });
          } finally {
            undefined;
            await waitForCascadeIdle(optionalAgentStateProvider);
          }
      }, [
        activeQuestionKey,
        optionalAgentStateProvider,
        conversationId,
        cancelCascadeWithSubagents,
      ]),
      activePermissionKey = `${agentState?.trajectorySlice?.trajectoryId ?? ""}:${stepIndex}`,
      shouldHideInSubagent = !!effectiveCascadeId && disabledMessage;
    isSubagentKilled = !!effectiveCascadeId && isSubagentKilled;
    var { subagentMessaging: subagentMessaging } = useConversationCapabilities(
      effectiveCascadeId ?? conversationId
    );
    disabledMessage = isSubagentKilled
      ? "This subagent was killed and can no longer be messaged."
      : !effectiveCascadeId || subagentMessaging || disabledMessage
        ? isTurnLimitReached
          ? turnLimitMessage
          : null
        : "Messaging subagents isn't supported in remote conversations yet.";
    subagentMessaging = null;
    if (!isSubagentKilled && showActiveQuestion) {
      subagentMessaging = (
        <AskQuestionCard
          key={activeQuestionKey}
          questions={activeQuestions}
          trajectoryId={activeTrajectoryId}
          stepIndex={activeStepIndex}
          cascadeId={conversationId || ""}
          onDismiss={handleDismiss}
        />
      );
    } else {
      if (
        !takeoverContent &&
        !isSubagentKilled &&
        hasActivePermission &&
        permissionInteractionSpec?.resource
      ) {
        subagentMessaging = inline ? (
          <div className="px-1.5 pb-1">
            <InlinePermissionCard
              key={activePermissionKey}
              permissionSpec={permissionInteractionSpec}
              trajectoryId={agentState?.trajectorySlice?.trajectoryId ?? ""}
              stepIndex={stepIndex}
              cascadeId={conversationId || ""}
              toolName={activePermissionToolName}
              surface="dashboard"
            />
          </div>
        ) : (
          <PermissionRequestCard
            key={activePermissionKey}
            permissionSpec={permissionInteractionSpec}
            trajectoryId={agentState?.trajectorySlice?.trajectoryId ?? ""}
            stepIndex={stepIndex}
            cascadeId={conversationId || ""}
            toolName={activePermissionToolName}
          />
        );
      } else {
        if (!(takeoverContent || isSubagentKilled || !subagent)) {
          subagentMessaging = (
            <SubagentPermissionPrompt
              key={`${subagent.conversationId}:${subagent.firstWaitingStepIndex}`}
              subagent={subagent}
              inline={inline}
            />
          );
        }
      }
    }
    takeoverContent = subagentMessaging && (
      <div
        data-testid="interaction-takeover-card"
        className="agy-takeover-frame relative flex flex-col min-h-0 p-px rounded-2xl bg-card-border w-full"
      >
        <div className="agy-takeover-card relative flex flex-col min-h-0 overflow-y-auto gap-0 p-1.5 rounded-[calc(theme(borderRadius.2xl)-1px)] bg-card">
          {subagentMessaging}
        </div>
      </div>
    );
    return disabledMessage !== null ||
      !shouldHideInSubagent ||
      subagentMessaging ||
      topToolbarContent ? (
      <div className="flex flex-col w-full gap-2 min-h-0">
        {disabledMessage !== null || shouldHideInSubagent ? (
          <>
            {takeoverContent}
            {(disabledMessage !== null || topToolbarContent) && (
              <div
                className={`agy-takeover-frame relative flex flex-col shrink-0 ${disabledMessage !== null ? "p-px" : ""} rounded-2xl bg-card-border w-full`}
              >
                {topToolbarContent}
                {disabledMessage !== null && (
                  <div className="agy-takeover-card relative flex flex-col gap-0 p-1.5 rounded-[calc(theme(borderRadius.2xl)-1px)] bg-card">
                    <div className="flex flex-col items-center justify-center gap-1.5 p-2 min-h-[72px] text-secondary-foreground text-center">
                      <span>{disabledMessage}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <AgentManagerInputBoxWithMentions
            conversationId={conversationId}
            parentCascadeId={parentCascadeId}
            isSideQuestion={isSideQuestion}
            isLoading={isLoading}
            dropdownPlacement="top-start"
            topToolbarContent={topToolbarContent}
            takeoverContent={takeoverContent}
            cancelActiveQuestionBeforeSend={
              !isSubagentKilled && showActiveQuestion ? handleCancelActiveQuestion : undefined
            }
            showBottomToolbar={false}
            hideModelSelector={hideModelSelector || !!effectiveCascadeId}
          />
        )}
      </div>
    ) : null;
  };
  ArchivedChatBanner = () => {
    var handleRestore = useAgentConversationId();
    ({ handleRestore: handleRestore } = useConversationActions(handleRestore ?? ""));
    return (
      <div className="relative flex items-center justify-center gap-2 p-1 min-h-[80px] rounded-2xl bg-muted border w-full text-secondary-foreground">
        This chat is archived.
        <Button variant="secondary" size="xs" onClick={handleRestore}>
          Restore
        </Button>
      </div>
    );
  };
  CenteredLoadingView = ({ text: text }) => (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="mb-4">
        <LoadingSpinner size={32} className="text-muted-foreground" />
      </div>
      {text && <div className="text-foreground opacity-70 mb-2">{text}</div>}
    </div>
  );
  KEYBOARD_SCROLL_KEYS = new Set("PageUp PageDown Home End ArrowUp ArrowDown".split(" "));
  AutoScroll = React.forwardRef(
    (
      {
        children: children,
        className: className,
        maxContentWidth: maxContentWidth,
        showScrollToBottomButton = false,
        scrollToBottomButtonStyle: scrollToBottomButtonStyle,
        scrollToBottomThreshold = 100,
        getDistanceFromBottom: getDistanceFromBottom,
        followDisabled: followDisabled,
        onJumpToBottom: onJumpToBottom,
        fadeTopEdge = false,
        elementBelowRef: elementBelowRef,
        renderChildren: renderChildren,
        ...restProps
      },
      ref
    ) => {
      var {
        viewportRef: viewportRef,
        contentRef: contentRef,
        forceScrollToBottom: forceScrollToBottom,
        stopAutoScroll: stopAutoScroll,
        isFollowing: isFollowing,
        showScrollButton: showScrollButton,
      } = useAutoScroll({
        threshold: 70,
        showScrollToBottomButton: showScrollToBottomButton,
        scrollToBottomThreshold: scrollToBottomThreshold,
        getDistanceFromBottom: getDistanceFromBottom,
        followDisabled: followDisabled,
      });
      usePreserveScrollOnShrink(viewportRef, contentRef, elementBelowRef);
      scrollToBottomThreshold = React.useCallback(() => {
        onJumpToBottom?.();
        forceScrollToBottom();
      }, [onJumpToBottom, forceScrollToBottom]);
      React.useImperativeHandle(
        ref,
        () => ({
          viewportRef: viewportRef,
          forceScrollToBottom: forceScrollToBottom,
          stopAutoScroll: stopAutoScroll,
        }),
        [viewportRef, forceScrollToBottom, stopAutoScroll]
      );
      React.useEffect(() => {
        var viewport = viewportRef.current;
        if (fadeTopEdge && viewport) {
          var prevMaskImage,
            setMaskImage = (maskImage) => {
              if (maskImage !== prevMaskImage) {
                prevMaskImage = maskImage;
                viewport.style.maskImage = maskImage;
                viewport.style.webkitMaskImage = maskImage;
              }
            },
            updateTopFade = () => {
              setMaskImage(
                viewport.scrollTop > 0 ? "linear-gradient(to bottom, transparent, black 28px)" : ""
              );
            };
          updateTopFade();
          viewport.addEventListener("scroll", updateTopFade, {
            passive: true,
          });
          return () => {
            viewport.removeEventListener("scroll", updateTopFade);
            setMaskImage("");
          };
        }
      }, [fadeTopEdge, viewportRef]);
      return (
        <div
          className="relative flex flex-col flex-1 grow h-full w-full min-h-0"
          data-autoscroll-overlay-host
        >
          <div
            ref={viewportRef}
            tabIndex={-1}
            data-testid="autoscroll-viewport"
            className={joinClassNames(
              "h-full overflow-y-auto min-h-0 w-full isolate outline-none",
              className
            )}
            {...restProps}
            style={{
              ...restProps.style,
              containerType: "size",
            }}
          >
            <div
              className="mx-auto w-full"
              style={
                maxContentWidth
                  ? {
                      maxWidth: maxContentWidth,
                    }
                  : undefined
              }
            >
              <div ref={contentRef}>
                {renderChildren
                  ? renderChildren(forceScrollToBottom, viewportRef, isFollowing)
                  : children}
              </div>
            </div>
          </div>
          <OverlayScrollbar viewportRef={viewportRef} contentRef={contentRef} />
          {showScrollToBottomButton && (
            <ScrollToBottomButton
              visible={showScrollButton}
              onClick={scrollToBottomThreshold}
              style={scrollToBottomButtonStyle}
            />
          )}
        </div>
      );
    }
  );
  AutoScroll.displayName = "AutoScroll";
  EMPTY_PENDING_AGENT_MESSAGES = [];
  hasTrajectorySliceSelector = {
    selector: (state) => state?.agentState?.trajectorySlice !== undefined,
  };
  trajectoryStepsInSliceSelector = {
    selector: (state) => state.agentState?.trajectorySlice?.stepsInSlice,
  };
  overviewReservePaddingStyle = {
    paddingRight: "var(--overview-panel-reserve, 0px)",
    transition: "padding-right 500ms var(--ease-expo-out)",
  };
  overviewReserveNegMarginStyle = {
    marginRight: "calc(-1 * var(--overview-panel-reserve, 0px))",
    transition: "margin-right 500ms var(--ease-expo-out)",
  };
  conversationReservePaddingStyle = {
    paddingRight: "calc(var(--overview-panel-reserve, 0px) + 1rem)",
    paddingLeft: "calc(var(--conversation-nav-reserve, 0px) + 1rem)",
    transition: "padding-right 500ms var(--ease-expo-out), padding-left 500ms var(--ease-expo-out)",
    "--md-table-bleed-end-reserve": "var(--overview-panel-gutter-reserve, 0px)",
    "--md-table-bleed-end-reserve-transition": "500ms var(--ease-expo-out)",
  };
  overviewReserveRightStyle = {
    right: "calc(var(--overview-panel-reserve, 0px) + 1rem)",
    transition: "right 500ms var(--ease-expo-out)",
  };
  scrollToBottomReserveStyle = {
    marginLeft: "calc(-0.5 * var(--overview-panel-reserve, 0px))",
    transition: "margin-left 500ms var(--ease-expo-out)",
  };
  findBarReservePaddingStyle = {
    paddingRight: "calc(var(--overview-panel-gutter-reserve, 0px) + 1rem)",
    transition: "padding-right 500ms var(--ease-expo-out)",
  };
  ConversationViewContent = ({
    cascadeId: cascadeId,
    disableFocusOnBgClick: handleKeyDown,
    isBestOfNMode: isBestOfNMode,
    errorCard: errorCard,
  }) => {
    var containerRef = React.useRef(cascadeId),
      { inputBoxRef: inputBoxRef } = React.useContext(InputBoxContext);
    useRegisterInputBoxRef(cascadeId, inputBoxRef);
    inputBoxRef = usePendingCoordinator(cascadeId) !== undefined;
    inputBoxRef = useIsConversationStarting(cascadeId) || inputBoxRef;
    var isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
      inlineFileChangesEnabled =
        useFeatureManager().get("conversationView")?.inlineFileChangesEnabled ?? false,
      isBubbleChatMode = useIsBubbleChatMode(cascadeId),
      isCascadeArchived = useIsCascadeArchived(cascadeId),
      autoScrollRef = useMarkedAsUnread(cascadeId ?? ""),
      ref3 = React.useRef(autoScrollRef),
      { handleMarkAsRead: handleMarkAsRead } = useConversationActions(cascadeId ?? "");
    if (cascadeId !== containerRef.current) {
      containerRef.current = cascadeId;
      ref3.current = autoScrollRef;
    }
    var canGoBack = useCanGoBack();
    React.useEffect(() => {
      if (cascadeId !== undefined && ref3.current && canGoBack) {
        handleMarkAsRead({
          stopPropagation: () => {},
        });
      }
    }, [cascadeId, handleMarkAsRead, canGoBack]);
    containerRef = React.useRef(null);
    autoScrollRef = React.useRef(null);
    var [navigatorRailSlot, ref2] = React.useState(null),
      ref = React.useRef(null),
      isLoading =
        !useOptimisticTrajectorySelector(cascadeId, hasTrajectorySliceSelector) && !inputBoxRef,
      {
        isFindBarVisible: isFindBarVisible,
        setIsFindBarVisible: setIsFindBarVisible,
        triggerFindFocus: triggerFindFocus,
        setSearchTerm: setSearchTerm,
      } = useFindContext(),
      { textNodes: textNodes, nodeOffsets: nodeOffsets } = useFindMatches({
        containerRef: containerRef,
        paneId: cascadeId ?? "conversation",
      });
    useFindHighlights2({
      textNodes: textNodes,
      nodeOffsets: nodeOffsets,
      containerRef: containerRef,
    });
    useCommandHandler(
      "conversationView.findInConversation",
      () => {
        var selectedText = window.getSelection()?.toString();
        if (selectedText) {
          setSearchTerm(selectedText);
        }
        if (isFindBarVisible) {
          triggerFindFocus();
        } else {
          setIsFindBarVisible(true);
        }
      },
      containerRef
    );
    useTrackRerenders("ConversationView");
    var isNextFrameReady = useIsTouchInput();
    useFocusComposerOnClick(containerRef, handleKeyDown || isNextFrameReady);
    ({ handleKeyDown: handleKeyDown } = useConversationKeyboardScroll({
      containerRef: containerRef,
      autoScrollRef: autoScrollRef,
      cascadeId: cascadeId,
    }));
    isNextFrameReady = useNextFrameReady(
      React.useContext(OverviewPanelReserveContext),
      false,
      (prevReserve, nextReserve) => {
        var reducedMotion = prefersReducedMotion();
        return (
          (prevReserve.hasReserve !== nextReserve.hasReserve ||
            !!prevReserve.hasGutterReserve !== !!nextReserve.hasGutterReserve) &&
          (reducedMotion ||
            prevReserve.cascadeId !== nextReserve.cascadeId ||
            !prevReserve.isSettled ||
            !nextReserve.isSettled)
        );
      }
    );
    return (
      <div
        ref={containerRef}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={joinClassNames(
          "w-full flex h-full min-h-0 flex-col items-center relative outline-none",
          "overflow-y-auto",
          !isNextFrameReady && "no-transitions"
        )}
        style={isAuxPaneRedesignEnabled ? overviewReservePaddingStyle : undefined}
        data-testid="conversation-view"
        data-cascade-id={cascadeId ?? "conversation"}
        data-media-drop-scope=""
      >
        {isFindBarVisible && (
          <div
            className={joinClassNames(
              "sticky top-0 z-20 w-full flex pointer-events-none",
              isAuxPaneRedesignEnabled ? "pl-4" : "px-4"
            )}
            style={isAuxPaneRedesignEnabled ? findBarReservePaddingStyle : undefined}
          >
            <FindBar className="agy-pill surface-opaque pointer-events-auto shadow-md border rounded-xl bg-background" />
          </div>
        )}
        <ConversationLoadTracker
          cascadeId={cascadeId}
          isLoading={isLoading}
          isStarting={inputBoxRef}
        />
        <ConversationViewCommandHandlers cascadeId={cascadeId} />
        <div ref={ref2} className="pointer-events-none absolute inset-y-0 left-0 z-10 w-7" />
        <ConversationStepProviders cascadeId={cascadeId}>
          <ConversationTrajectoryBody
            cascadeId={cascadeId}
            isBestOfNMode={isBestOfNMode}
            autoScrollRef={autoScrollRef}
            containerRef={containerRef}
            navigatorRailSlot={navigatorRailSlot}
            inputAreaRef={ref}
          />
          <div
            ref={ref}
            className={joinClassNames(
              "relative w-full px-4 pb-4",
              "flex-shrink-0 flex flex-col items-center gap-2",
              "max-h-full min-h-0"
            )}
            style={{
              paddingLeft: "calc(var(--conversation-nav-reserve, 0px) + 1rem)",
              transition: "padding-left 500ms var(--ease-expo-out)",
            }}
          >
            <div
              className="w-full transition-opacity animate-fade-in pt-0 flex flex-col min-h-0"
              style={{
                maxWidth: maxWidth,
              }}
            >
              <div className="flex flex-col w-full gap-2 min-h-0">
                <GlobalBanners />
                {React.isValidElement(errorCard) ? errorCard : null}
                {isBestOfNMode && <InputBoxNotificationCard />}
                {isCascadeArchived ? (
                  <ArchivedChatBanner />
                ) : (
                  <>
                    {inlineFileChangesEnabled && !isBubbleChatMode && <InlineFileChangesCard />}
                    <ConversationInputArea
                      effectiveCascadeId={cascadeId}
                      isLoading={isLoading}
                      hideModelSelector={isBestOfNMode}
                    />
                  </>
                )}
              </div>
            </div>
          </div>
        </ConversationStepProviders>
        {!isCascadeArchived && (
          <ConversationDragDropOverlay
            convoViewContainerRef={containerRef}
            cascadeId={cascadeId ?? "conversation"}
          />
        )}
      </div>
    );
  };
  ConversationTrajectoryBody = ({
    cascadeId: cascadeId,
    isBestOfNMode: isBestOfNMode,
    autoScrollRef: autoScrollRef,
    containerRef: containerRef,
    navigatorRailSlot: navigatorRailSlot,
  }) => {
    var isAuxPaneRedesignEnabled = useCopyConversationMarkdown(cascadeId);
    useCommandHandler("conversationView.copyConversationMarkdown", isAuxPaneRedesignEnabled);
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled();
    var chapterTitlesEnabled = useFeatureManager(),
      conversationForkingEnabled =
        chapterTitlesEnabled.get("conversationView")?.conversationForkingEnabled ?? false,
      navigatorEnabled =
        chapterTitlesEnabled.get("conversationView")?.conversationNavigatorEnabled ?? false;
    chapterTitlesEnabled =
      chapterTitlesEnabled.get("conversationView")?.conversationNavigatorChapterTitlesEnabled ??
      false;
    var request = useIsTouchInput();
    navigatorEnabled = navigatorEnabled && !isBestOfNMode && !request && cascadeId !== undefined;
    request = useConversationPendingRequest(cascadeId);
    var enabled = navigatorEnabled || request !== undefined,
      agentStateProvider = useAgentStateProvider(cascadeId),
      forkReference = useOptimisticTrajectorySelector(cascadeId, {
        selector: selector,
      }),
      navigateTo = forkReference.agentState,
      handleJumpToBottom = forkReference.errorInfo,
      {
        trajectorySlice: trajectorySlice,
        status: status,
        pendingAgentMessages: pendingAgentMessages,
      } = navigateTo ?? {},
      handleSideQuestion = useQuoteInSideQuestion({
        cascadeId: cascadeId,
        trajectoryType: trajectorySlice?.trajectoryType,
        hasSteps: (trajectorySlice?.totalStepsLength ?? 0) > 0,
      }),
      { getTrajectoryTurns: getTrajectoryTurns, getChapterTitles: getChapterTitles } =
        useAgentServiceContext();
    forkReference = useBuildBindings()?.conciergeCos?.EmptyState;
    var isConciergeConversation = useIsConciergeConversation(cascadeId),
      isConversationStarting = useIsConversationStarting(cascadeId),
      info = useCoordinatorInfo(
        trajectorySlice?.metadata?.parentConversationId ? undefined : cascadeId
      ),
      pendingCoordinator = usePendingCoordinator(cascadeId),
      isReducedMotion = usePrefersReducedMotion(),
      [streamEndedCascadeId, setStreamEndedCascadeId] = React.useState(),
      stream =
        pendingCoordinator !== undefined && !isReducedMotion && streamEndedCascadeId !== cascadeId;
    isReducedMotion =
      !trajectorySlice ||
      (trajectorySlice.totalStepsLength ?? 0) <= trajectorySlice.stepsInSlice.length;
    var length = ((info && trajectorySlice?.stepsInSlice) || []).filter(
        ({ step: step }) => step.case === "userInput"
      ).length,
      isInitialCoordinatorTurn = info !== undefined && isReducedMotion && length === 1,
      coordinatorWelcome = info && cascadeId && (
        <>
          <CoordinatorChatHeader info={info} />
          <CoordinatorWelcome
            key={cascadeId}
            name={info.name}
            stream={stream}
            streamStartMs={pendingCoordinator?.createdAtMs}
            onStreamEnd={() => {
              setStreamEndedCascadeId(cascadeId);
            }}
          />
          {pendingCoordinator?.error && (
            <div
              role="alert"
              data-testid="pending-coordinator-error"
              className="mt-3 flex items-center gap-2 text-base text-error"
            >
              <span className="min-w-0">
                {"Couldn't start the coordinator:"} {pendingCoordinator.error.message}
              </span>
              {pendingCoordinator.error.retry && (
                <Button variant="secondary" size="sm" onClick={pendingCoordinator.error.retry}>
                  Retry
                </Button>
              )}
            </div>
          )}
        </>
      );
    React.useEffect(() => {
      if (isInitialCoordinatorTurn) {
        autoScrollRef.current?.stopAutoScroll();
        autoScrollRef.current?.viewportRef.current?.scrollTo({
          top: 0,
        });
      }
    }, [isInitialCoordinatorTurn, autoScrollRef, cascadeId]);
    var stepIndex = handleJumpToBottom?.stepIndex,
      error = handleJumpToBottom?.error,
      getSendMessageErrorInfo = React.useCallback(
        (targetStepIndex) => {
          if (stepIndex === targetStepIndex) return error;
        },
        [stepIndex, error]
      ),
      { turns: turns, hideVoiceTurns: hideVoiceTurns } = useFilteredVoiceTurns({
        cascadeId: cascadeId,
        turns: navigateTo?.turns,
        trajectorySlice: trajectorySlice,
        getTrajectoryTurns: getTrajectoryTurns,
        debugMode: false,
        enabled: enabled,
      }),
      sectionRefsMap = React.useRef(new Map()),
      sectionRefRegistry = useSectionRefRegistry(sectionRefsMap),
      [sections] = React.useState(() => new SectionObserverRegistry()),
      containerRefCallback = React.useCallback(
        (section) => {
          var sectionRefCallback = sectionRefRegistry(section);
          return enabled
            ? (element) => {
                sectionRefCallback(element);
                var startIndex =
                  hideVoiceTurns &&
                  section.steps.some(
                    (step) =>
                      step.step.case === "userInput" && step.step.value.tags.includes("voice_turn")
                  );
                if (element && !startIndex) {
                  ({ startIndex: startIndex } = createStepRangeEntry(element, section));
                  sections.attach(section.key, element, startIndex);
                } else {
                  sections.detach(section.key);
                }
              }
            : sectionRefCallback;
        },
        [sectionRefRegistry, hideVoiceTurns, sections, enabled]
      ),
      paginationRef = React.useRef(null);
    navigateTo = React.useCallback((U) => {
      paginationRef.current?.navigateTo(U);
    }, []);
    handleJumpToBottom = React.useCallback(() => {
      paginationRef.current?.reattach();
    }, []);
    if (!trajectorySlice && info && !info.started)
      return (
        <div
          className="relative self-stretch flex-grow basis-0 min-h-0 overflow-y-auto scrollbar-hide"
          style={isAuxPaneRedesignEnabled ? overviewReserveNegMarginStyle : undefined}
        >
          <div
            className={isAuxPaneRedesignEnabled ? "pl-4" : "px-4"}
            style={isAuxPaneRedesignEnabled ? conversationReservePaddingStyle : undefined}
          >
            <div
              className="mx-auto"
              style={{
                maxWidth: maxWidth,
              }}
            >
              {coordinatorWelcome}
            </div>
          </div>
        </div>
      );
    if (!trajectorySlice)
      return (
        <div
          className="relative self-stretch flex-grow basis-0 min-h-0 flex flex-col"
          style={isAuxPaneRedesignEnabled ? overviewReserveNegMarginStyle : undefined}
        >
          <CenteredLoadingView />
        </div>
      );
    info = (trajectorySlice.totalStepsLength ?? 0) === 0;
    if (isConciergeConversation && info && forkReference)
      return React.createElement(forkReference, null);
    forkReference = trajectorySlice?.parentReferences?.findLast(
      (parentReference) =>
        (parentReference.referenceType === cortexPb.CortexTrajectoryReferenceType.FORK ||
          parentReference.referenceType ===
            cortexPb.CortexTrajectoryReferenceType.THOUGHT_REWRITE) &&
        parentReference.trajectoryType !== cortexPb.CortexTrajectoryType.SIDE_QUESTION &&
        parentReference.conversationId !== cascadeId
    );
    return (
      <ConversationNavigatorProvider
        key={cascadeId}
        enabled={enabled}
        conversationId={cascadeId ?? ""}
        turns={turns}
        fetchTurns={getTrajectoryTurns}
        fetchChapterTitles={chapterTitlesEnabled ? getChapterTitles : undefined}
        trajectorySlice={trajectorySlice}
        sections={sections}
        autoScrollRef={autoScrollRef}
        navigateTo={navigateTo}
      >
        <ConversationJumpRequestHandler request={request} />
        <div
          className="relative self-stretch flex-grow basis-0 min-h-0"
          style={isAuxPaneRedesignEnabled ? overviewReserveNegMarginStyle : undefined}
        >
          {conversationForkingEnabled && !isBestOfNMode && forkReference && cascadeId && (
            <ForkedFromBanner forkReference={forkReference} cascadeId={cascadeId} />
          )}
          {!isBestOfNMode && <InputBoxNotificationPortal />}
          <AutoScroll
            ref={autoScrollRef}
            key={cascadeId}
            showScrollToBottomButton
            followDisabled={!sliceContainsLastStep(trajectorySlice) || isInitialCoordinatorTurn}
            onJumpToBottom={handleJumpToBottom}
            fadeTopEdge
            scrollToBottomButtonStyle={
              isAuxPaneRedesignEnabled ? scrollToBottomReserveStyle : undefined
            }
            getDistanceFromBottom={getDistanceFromBottom}
            className={joinClassNames(
              "h-full overflow-y-auto min-h-0 w-full scrollbar-hide",
              isAuxPaneRedesignEnabled ? "pl-4" : "px-4",
              "md-table-bleed"
            )}
            style={
              isAuxPaneRedesignEnabled
                ? conversationReservePaddingStyle
                : {
                    paddingLeft: "calc(var(--conversation-nav-reserve, 0px) + 1rem)",
                    transition: "padding-left 500ms var(--ease-expo-out)",
                  }
            }
            maxContentWidth={maxWidth}
            renderChildren={(forceScrollToBottom, viewportRef, isFollowingBottom) => (
              <LiveStepAutoOpenProvider
                liveFromStepIndex={
                  isConversationStarting ? 0 : (trajectorySlice.totalStepsLength ?? 0)
                }
              >
                <QuoteSelectionWrapper
                  onSideQuestion={handleSideQuestion}
                  trajectorySlice={trajectorySlice}
                  paginationRef={paginationRef}
                  autoScrollRef={autoScrollRef}
                >
                  {(trajectorySlice.stepsSlice &&
                  trajectorySlice.stepsSlice.startIndex !== undefined
                    ? normalizeSliceRange(
                        trajectorySlice.stepsSlice,
                        trajectorySlice.totalStepsLength ?? 0
                      ).startIndex === 0
                    : true) && coordinatorWelcome}
                  <TrajectoryStepPaginator
                    trajectorySlice={trajectorySlice}
                    status={status ?? cortexPb.CascadeRunStatus.IDLE}
                    pendingAgentMessages={pendingAgentMessages ?? EMPTY_PENDING_AGENT_MESSAGES}
                    getSendMessageErrorInfo={getSendMessageErrorInfo}
                    debugMode={false}
                    forceScrollToBottom={forceScrollToBottom}
                    viewportRef={viewportRef}
                    isFollowingBottom={isFollowingBottom}
                    sectionRefsMap={sectionRefsMap}
                    requestPageUpdate={agentStateProvider?.requestPageUpdate}
                    paginationRef={paginationRef}
                    containerRefCallback={containerRefCallback}
                    hideLoadingRow={stream}
                  />
                  <div
                    style={{
                      height: 48,
                    }}
                  />
                </QuoteSelectionWrapper>
              </LiveStepAutoOpenProvider>
            )}
          />
          {navigatorEnabled && (
            <>
              <ConversationNavigatorRail portalContainer={navigatorRailSlot} />
              <ConversationTurnJumpShortcuts cascadeId={cascadeId} containerRef={containerRef} />
            </>
          )}
          <div
            className={joinClassNames(
              "absolute bottom-0 z-10 pointer-events-none",
              isAuxPaneRedesignEnabled ? "left-4" : "inset-x-4"
            )}
            style={{
              height: 48,
              background: "linear-gradient(to top, var(--background), transparent)",
              ...(isAuxPaneRedesignEnabled ? overviewReserveRightStyle : undefined),
              left: "calc(var(--conversation-nav-reserve, 0px) + 1rem)",
              transition: "left 500ms var(--ease-expo-out)",
            }}
          />
        </div>
      </ConversationNavigatorProvider>
    );
  };
  ConversationView = React.memo((props) => {
    var value = useFindInPane(props.cascadeId ?? "conversation", 1e4);
    return (
      <FindContext.Provider value={value}>
        <SendImmediatelyNoticeProvider>
          <ConversationViewContent {...props} />
        </SendImmediatelyNoticeProvider>
      </FindContext.Provider>
    );
  });
  ConversationView.displayName = "ConversationView";
  InputBoxNotificationPortal = () => {
    var { inputBoxRef: inputBoxRef } = React.useContext(InputBoxContext);
    return (inputBoxRef = inputBoxRef.current?.floatingContentRef.current)
      ? ReactDOM.createPortal(<InputBoxNotificationCard />, inputBoxRef)
      : null;
  };
  component7 = () => {
    var cascadeId =
        useFeatureManager().get("conversationView")?.conversationForkingEnabled ?? false,
      forkedRouteParams = useForkedRouteParams(),
      openConversation = useOpenConversation(),
      ref = React.useRef(null),
      [size, handleResize] = React.useState(undefined);
    React.useLayoutEffect(() => {
      if (ref.current && size === undefined) {
        handleResize(ref.current.clientWidth / 2);
      }
    }, [size]);
    if (!cascadeId) return <Navigate to="/" />;
    if (!forkedRouteParams) return null;
    cascadeId = forkedRouteParams.sourceCascadeId;
    var newCascadeId = forkedRouteParams.newCascadeId;
    return (
      <div ref={ref} className="w-full h-full bg-background relative">
        <div className="absolute top-4 right-4 z-50">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              openConversation(newCascadeId, {
                replace: true,
              });
            }}
            className="hover:bg-hover-bg text-primary-text"
            title="Close split view and go to forked conversation"
            aria-label="Close"
          >
            <SymbolIcon name="close" size={16} />
          </Button>
        </div>
        {size !== undefined && (
          <ResizableSplitPane
            axis={0}
            baseSizing={{
              size: size,
              for: "first",
            }}
            minSize={200}
            minFillSize={200}
            onResize={handleResize}
            first={<ConversationView cascadeId={cascadeId} disableFocusOnBgClick />}
            second={<ConversationView cascadeId={newCascadeId} disableFocusOnBgClick />}
          />
        )}
      </div>
    );
  };
  HOME_GREETING_TEMPLATES = [
    {
      named: (userName) => `Hey ${userName}, what should we build today?`,
      unnamed: "Hey there, what should we build today?",
    },
    {
      named: (userName) => `Welcome back, ${userName}. Where should we pick up?`,
      unnamed: "Welcome back. Where should we pick up?",
    },
    {
      named: (userName) => `Good to see you, ${userName}. What's next?`,
      unnamed: "Good to see you. What's next?",
    },
  ];
  uid = HOME_GREETING_TEMPLATES.length;
  usePreflightFetch = ({ preflightCheck: preflightCheck, fire: fire }) => {
    var [isLoading, setIsLoading] = React.useState(true),
      [error, setError] = React.useState(null),
      [data, setData] = React.useState(null),
      ref = React.useRef(0),
      preflightPassed = React.useMemo(
        () => (preflightCheck ? preflightCheck() : true),
        [preflightCheck]
      ),
      executeFetch = React.useCallback(
        async (options) => {
          ref.current += 1;
          let requestId = ref.current;
          try {
            if (preflightPassed) {
              setIsLoading(true);
              var result = await fire(options);
              if (requestId === ref.current) {
                setData(result);
                setError(null);
                return result;
              }
            }
          } catch (error) {
            undefined;
            if (requestId === ref.current) {
              setError(error);
            }
          } finally {
            if (requestId === ref.current) {
              setIsLoading(false);
            }
          }
        },
        [fire, preflightPassed]
      );
    React.useEffect(() => {
      executeFetch({
        fresh: false,
      });
    }, [executeFetch]);
    var retrigger = React.useCallback(() => {
        executeFetch({
          fresh: true,
        });
      }, [executeFetch]),
      refetch = React.useCallback(
        () =>
          executeFetch({
            fresh: true,
          }),
        [executeFetch]
      );
    return {
      isLoading: isLoading,
      error: error,
      data: data,
      retrigger: retrigger,
      refetch: refetch,
    };
  };
  createSymbolIconComponent = (name) => {
    var iconComponent = ({ className: className }) => (
      <SymbolIcon name={name} className={className} size={14} />
    );
    iconComponent.displayName = `GoogleSymbolIcon(${name})`;
    return iconComponent;
  };
  icon4 = createSymbolIconComponent("description");
  icon5 = createSymbolIconComponent("progress_activity");
  icon6 = createSymbolIconComponent("error");
  icon7 = createSymbolIconComponent("add");
  AgentConfigureIcon = createSymbolIconComponent("edit");
  AgentRemoveIcon = createSymbolIconComponent("delete");
  AgentScriptSelector = ({
    agentScriptsEnabled: agentScriptsEnabled,
    selectedAgentScriptItem: selectedAgentScriptItem,
    setSelectedAgentScriptItem: setSelectedAgentScriptItem,
    agentCustomizations: agentCustomizations,
    refreshAgentScripts: refreshAgentScripts,
    isLoadingAgentScripts: isLoadingAgentScripts,
    agentScriptsError: agentScriptsError,
  }) => {
    var [isOpen, setIsOpen] = React.useState(false),
      closeDropdownMenu = useCloseDropdownMenu(),
      { triggerShowAgentScriptConfigModal: triggerShowAgentScriptConfigModal } =
        useAgentScriptConfigModal(),
      featureManager = useFeatureManager(),
      href = featureManager.get("agentScriptsFeature"),
      disableScriptModification = href?.disableScriptModification,
      allowNewAgentScript = href?.allowNewAgentScript,
      disableScriptCreation = href?.disableScriptCreation,
      showConfigure = href?.allowScriptConfiguration !== false;
    featureManager = featureManager.get("inputComponent");
    href = React.useContext(AgentWindowConfigContext)?.product?.customLinks?.docsAgents;
    var { updateCustomization: updateCustomization } = useAgentServiceContext(),
      handleRemoveAgent = React.useCallback(
        async (customization) => {
          try {
            if (customization.agent) {
              await updateCustomization(
                create(UpdateCustomizationRequestSchema, {
                  path: customization.path,
                  operation: 2,
                  customization: {
                    case: "agent",
                    value: customization.agent,
                  },
                })
              );
              if (selectedAgentScriptItem?.name === customization.agent.name) {
                setSelectedAgentScriptItem(undefined);
              }
              refreshAgentScripts();
            }
          } catch (error) {
            undefined;
            console.error("Failed to remove agent:", error);
          }
        },
        [
          updateCustomization,
          selectedAgentScriptItem,
          setSelectedAgentScriptItem,
          refreshAgentScripts,
        ]
      ),
      handleOpenChange = React.useCallback(
        (nextOpen) => {
          setIsOpen(nextOpen);
          if (nextOpen) {
            refreshAgentScripts();
          }
        },
        [refreshAgentScripts]
      ),
      enabledCustomizations = React.useMemo(
        () => agentCustomizations.filter((item) => !item.agent?.disabled),
        [agentCustomizations]
      );
    useSyncSelectedAgentScript({
      isLoadingAgentScripts: isLoadingAgentScripts,
      agentScriptsError: agentScriptsError,
      selectedAgentScriptItem: selectedAgentScriptItem,
      enabledCustomizations: enabledCustomizations,
      setSelectedAgentScriptItem: setSelectedAgentScriptItem,
    });
    return shouldShowAgentSelector({
      agentScriptsEnabled: agentScriptsEnabled,
      isLoadingAgentScripts: isLoadingAgentScripts,
      agentScriptsError: agentScriptsError,
      hideAgentSelectorIfEmpty: featureManager?.hideAgentSelectorIfEmpty,
      agentCustomizationsCount: agentCustomizations.length,
      selectedAgentScriptItem: selectedAgentScriptItem,
    }) ? (
      <AgentSelectorSubmenu
        isOpen={isOpen}
        onOpenChange={handleOpenChange}
        label={selectedAgentScriptItem?.name ?? "Main Agent"}
      >
        <DropdownMenuGroup>
          <OverlayMenuGroupLabel className="flex items-center gap-1">
            <span>Agents</span>
            {href && (
              <>
                <CompactTooltipBaseUi id="custom-agents-docs-tooltip" place="top">
                  Click to Open Docs
                </CompactTooltipBaseUi>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tooltip-id="custom-agents-docs-tooltip"
                  aria-label="Click to open docs"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center p-0.5 rounded hover:bg-secondary transition-colors"
                  onClick={(event) => event.stopPropagation()}
                >
                  <SymbolIcon name="info" size={13} />
                </a>
              </>
            )}
          </OverlayMenuGroupLabel>
          <AgentSelectorMenuItem
            icon={icon4}
            label="Main Agent"
            onSelect={() => {
              setSelectedAgentScriptItem(undefined);
            }}
          />
          {enabledCustomizations.map((initialCustomization) => {
            var agent = initialCustomization.agent;
            if (!agent) return null;
            var canModifyScript = !disableScriptModification?.(agent.name);
            return (
              <AgentSelectorMenuItem
                key={`${initialCustomization.path}/${agent.name}`}
                icon={icon4}
                label={agent.name}
                onSelect={() => {
                  setSelectedAgentScriptItem(agent, initialCustomization.path);
                }}
                kebab={
                  canModifyScript ? (
                    <AgentOptionsMenu
                      showConfigure={showConfigure}
                      onConfigure={() => {
                        triggerShowAgentScriptConfigModal({
                          initialCustomization: initialCustomization,
                        });
                        setIsOpen(false);
                        closeDropdownMenu();
                      }}
                      onRemove={() => {
                        handleRemoveAgent(initialCustomization);
                      }}
                    />
                  ) : undefined
                }
              />
            );
          })}
          {isLoadingAgentScripts ? (
            <AgentSelectorMenuItem
              icon={icon5}
              iconClassNames="animate-spin"
              label="Getting scripts..."
              disabled
            />
          ) : agentScriptsError ? (
            <AgentSelectorMenuItem
              icon={icon6}
              iconClassNames="text-red-500"
              label={`Error: ${agentScriptsError.message}`}
              disabled
            />
          ) : (
            allowNewAgentScript &&
            !disableScriptCreation && (
              <AgentSelectorMenuItem
                icon={icon7}
                label="New Agent Script"
                onSelect={() => {
                  triggerShowAgentScriptConfigModal({});
                }}
              />
            )
          )}
        </DropdownMenuGroup>
      </AgentSelectorSubmenu>
    ) : null;
  };
  AgentSelectorSubmenu = ({ onOpenChange: onOpenChange, label: label, children: children }) => (
    <OverlayMenuSubmenu title="Agent" onOpenChange={onOpenChange}>
      <OverlayMenuSubmenuTrigger data-testid="agent-selector-submenu">
        <SymbolIcon name="smart_toy" />
        <span className="text-sm flex-1 truncate" data-testid="agent-selector-label">
          {label}
        </span>
      </OverlayMenuSubmenuTrigger>
      <DropdownMenuContent
        side="right"
        align="end"
        className="border-border w-max min-w-[200px] max-w-[280px] max-h-80 overflow-y-auto overscroll-contain"
      >
        {children}
      </DropdownMenuContent>
    </OverlayMenuSubmenu>
  );
  AgentSelectorMenuItem = ({
    icon: icon,
    iconClassNames: iconClassNames,
    label: label,
    onSelect: onSelect,
    disabled = false,
    kebab: kebab,
  }) => (
    <div className="group relative">
      <DropdownMenuItem
        disabled={disabled}
        className={joinClassNames("min-w-[160px]", kebab ? "pr-8" : undefined)}
        onClick={onSelect}
      >
        {React.createElement(icon, {
          className: joinClassNames(
            "shrink-0 w-3.5 h-3.5 text-secondary-foreground",
            iconClassNames
          ),
        })}
        <span
          className="text-sm truncate min-w-0"
          title={label}
          data-testid="agent-selector-option"
        >
          {label}
        </span>
      </DropdownMenuItem>
      {kebab}
    </div>
  );
  AgentOptionsMenu = ({
    showConfigure: showConfigure,
    onConfigure: onConfigure,
    onRemove: onRemove,
  }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Agent options"
          onClick={(event) => {
            event.stopPropagation();
          }}
          className="absolute right-1 inset-y-0 my-auto h-fit p-0.5 rounded opacity-0 hover:bg-secondary text-secondary-foreground hover:text-foreground transition-opacity cursor-pointer flex items-center justify-center group-hover:opacity-100"
        >
          <SymbolIcon name="more_vert" size={14} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="border-border w-max min-w-[140px]">
        {showConfigure && (
          <DropdownMenuItem
            onClick={() => {
              onConfigure();
            }}
          >
            <AgentConfigureIcon className="w-3.5 h-3.5 text-secondary-foreground" />
            <span className="text-sm">Configure</span>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          className="text-red-500"
          onClick={() => {
            onRemove();
          }}
        >
          <AgentRemoveIcon className="w-3.5 h-3.5" />
          <span className="text-sm">Remove</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
  EMPTY_DISMISSED_PROJECT_IDS = [];
  EMPTY_SUGGESTED_ACTIONS = [];
  isLoadingPluginsSelector = {
    selector: (state) => state?.isLoadingPlugins === true,
  };
  useProjectListNuxSync = () => {
    var projectManagementService = useProjectManagementService(),
      setNuxTriggers = useSetNuxTriggers(),
      pushUpdate = useNuxesProvider().pushUpdate,
      nuxesState = useNuxesState(),
      observableState = useObservableState(projectManagementService.projectListStateProvider),
      hasProject = observableState
        ? observableState.projectIds.some((projectId) => projectId !== "outside-of-project")
        : undefined;
    React.useEffect(() => {
      if (hasProject !== undefined) {
        var hasSeenNux = nuxesState && nuxesState.kind === 1 ? nuxesState.seenNuxes[24] : false,
          hasRanTrigger =
            nuxesState && nuxesState.kind === 1
              ? nuxesState.ranTriggers[
                  codeiumCommonPb.CascadeNUXTrigger
                    .CASCADE_NUX_TRIGGER_MANAGER_CREATE_FIRST_PROJECT_DIALOG
                ]
              : false;
        if (hasProject) {
          if (!(hasSeenNux || nuxesState?.kind !== 1)) {
            pushUpdate({
              kind: "dismiss",
              nuxId: 24,
            });
          }
        } else {
          if (!(hasSeenNux || hasRanTrigger)) {
            setNuxTriggers([
              {
                trigger:
                  codeiumCommonPb.CascadeNUXTrigger
                    .CASCADE_NUX_TRIGGER_MANAGER_CREATE_FIRST_PROJECT_DIALOG,
                ran: true,
              },
            ]);
          }
        }
      }
    }, [nuxesState, setNuxTriggers, pushUpdate, projectManagementService, hasProject]);
    React.useEffect(() => {
      if (
        (projectManagementService.projectListStateProvider.getState()?.projectIds ?? []).length > 0
      ) {
        setNuxTriggers([
          {
            trigger: codeiumCommonPb.CascadeNUXTrigger.CASCADE_NUX_TRIGGER_MANAGER_PROJECT_CREATED,
            ran: true,
          },
        ]);
      }
    }, [projectManagementService, setNuxTriggers]);
  };
  useOpenConversationWithNuxReset = () => {
    var openConversation = useOpenConversation(),
      setNuxTriggers = useSetNuxTriggers();
    return React.useCallback(
      (conversationId, project) => {
        setNuxTriggers(
          MANAGER_OPEN_NUX_TRIGGERS.map((trigger) => ({
            trigger: trigger,
            ran: false,
          }))
        );
        openConversation(conversationId, {
          project: project,
        });
      },
      [openConversation, setNuxTriggers]
    );
  };
  HomeViewContent = () => {
    var dispatch = useDispatch(),
      ref2 = React.useRef(null),
      openConversationOptimistically = useOpenConversationWithNuxReset(),
      {
        q: initialQuery,
        ws: current,
        customSubagent: customSubagent,
      } = useSearch({
        strict: false,
      }),
      ref = useFeatureManager(),
      hasVisualViewport = useIsTouchInput();
    hasVisualViewport = useVisualViewportHeight(hasVisualViewport) !== undefined;
    var tipCards = ref.get("tipCards"),
      agentSelector = ref.get("inputComponent");
    ref = React.useRef(null);
    useProjectListNuxSync();
    React.useEffect(() => {
      if (current && ref2.current !== current) {
        ref2.current = current;
        dispatch(setMagicWorkspaceSelected(false));
      }
    }, [current, dispatch]);
    var {
        agentScriptsEnabled: agentScriptsEnabled,
        selectedAgentScriptItem: selectedAgentScriptItem,
        setSelectedAgentScriptItem: setSelectedAgentScriptItem,
        getAgentScripts: getAgentScripts,
        globalScriptsDir: globalScriptsDir,
        workspaceScriptsDir: workspaceScriptsDir,
      } = useAgentScripts(),
      {
        data: data,
        refetch: refetch,
        isLoading: isLoadingAgentScripts,
        error: agentScriptsError,
      } = usePreflightFetch({
        fire: getAgentScripts,
      }),
      agentCustomizations = React.useMemo(() => data?.agentCustomizations ?? [], [data]),
      enabledCustomizations = React.useMemo(
        () => agentCustomizations.filter((item) => !item.agent?.disabled),
        [agentCustomizations]
      );
    useSyncSelectedAgentScript({
      isLoadingAgentScripts: isLoadingAgentScripts,
      agentScriptsError: agentScriptsError,
      selectedAgentScriptItem: selectedAgentScriptItem,
      enabledCustomizations: enabledCustomizations,
      setSelectedAgentScriptItem: setSelectedAgentScriptItem,
    });
    useSelectInitialAgentScript({
      initialCustomSubagent: customSubagent,
      agentCustomizations: agentCustomizations,
      setSelectedAgentScriptItem: setSelectedAgentScriptItem,
    });
    var { registerOpenSelector: registerOpenSelector } = useAgentScriptConfigModal();
    React.useEffect(() => {
      var disposable = registerOpenSelector(() => {
        refetch();
      });
      return () => disposable.dispose();
    }, [registerOpenSelector, refetch]);
    agentSelector = shouldShowAgentSelector({
      agentScriptsEnabled: agentScriptsEnabled,
      isLoadingAgentScripts: isLoadingAgentScripts,
      agentScriptsError: agentScriptsError,
      hideAgentSelectorIfEmpty: agentSelector?.hideAgentSelectorIfEmpty,
      agentCustomizationsCount: agentCustomizations.length,
      selectedAgentScriptItem: selectedAgentScriptItem,
    }) ? (
      <AgentScriptSelector
        agentScriptsEnabled={agentScriptsEnabled}
        selectedAgentScriptItem={selectedAgentScriptItem}
        setSelectedAgentScriptItem={setSelectedAgentScriptItem}
        globalScriptsDir={globalScriptsDir}
        workspaceScriptsDir={workspaceScriptsDir}
        agentCustomizations={agentCustomizations}
        refreshAgentScripts={refetch}
        isLoadingAgentScripts={isLoadingAgentScripts}
        agentScriptsError={agentScriptsError}
      />
    ) : undefined;
    return (
      <>
        <div
          className="w-full h-full flex flex-col items-center animate-fade-in overflow-hidden"
          ref={ref}
          data-media-drop-scope=""
        >
          <div
            className={`w-full flex-1 min-h-0 overflow-y-auto flex flex-col items-center px-4 ${hasVisualViewport ? "gap-3 pt-2 pb-2" : "gap-6 pt-6 pb-4"}`}
          >
            <div
              className="flex flex-col gap-3 w-full empty:hidden"
              style={{
                maxWidth: maxWidth,
              }}
            >
              <GlobalBanners />
            </div>
            <div
              aria-hidden="true"
              className={`shrink min-h-0 ${hasVisualViewport ? "-mb-3" : "-mb-6"}`}
              style={{
                flexBasis: hasVisualViewport ? "0px" : "clamp(72px, calc(32vh - 66px), 264px)",
              }}
            />
            <HomeGreeting />
            <div
              className="mt-auto flex flex-col gap-3 w-full"
              style={{
                maxWidth: maxWidth,
              }}
            >
              <SuggestedActionsSection />
              <CardDeckCarousel label="Announcements and tips">
                {React.isValidElement(tipCards) && tipCards.type === TipCardsGroup
                  ? React.Children.toArray(tipCards.props.children)
                  : React.Children.toArray(tipCards)}
              </CardDeckCarousel>
            </div>
          </div>
          <div
            className={`z-[1] shrink-0 w-full flex flex-col items-center px-4 ${hasVisualViewport ? "pb-2" : "pb-6"}`}
          >
            <div
              className="flex flex-col gap-2 w-full"
              style={{
                maxWidth: maxWidth,
              }}
            >
              <ConversationStepProviders cascadeId={undefined}>
                <div className="relative w-full">
                  <InputBoxNotificationCard className="!absolute bottom-[calc(100%+8px)] left-0 right-0 z-20 !bg-card shadow-lg !mb-0" />
                  <AgentManagerInputBoxWithMentions
                    conversationId={undefined}
                    isLoading={false}
                    dropdownPlacement="top-start"
                    openConversationOptimistically={openConversationOptimistically}
                    agentSelector={agentSelector}
                    showBottomToolbar
                    toolbarPlacement="top"
                    renderToolbarLeading={(afterProjectContent) => (
                      <InputProjectSelector
                        menuSide="top"
                        afterProjectContent={afterProjectContent}
                        locationAtEnd
                      />
                    )}
                    initialQuery={initialQuery}
                  />
                </div>
              </ConversationStepProviders>
            </div>
          </div>
        </div>
        <ConversationDragDropOverlay convoViewContainerRef={ref} />
      </>
    );
  };
  HomeView = () => {
    useViewJslogImpression("HOME_VIEW");
    return (
      <div className="agy-home w-full h-full flex animate-fade-in">
        <HomeViewContent />
      </div>
    );
  };
  SideBarButton = React.forwardRef(function (
    {
      icon: icon,
      badge: badge,
      text: text,
      tooltipText: tooltipText,
      tooltipKeybinding: tooltipKeybinding,
      onClick: onClick,
      selected: selected,
      textClassName: textClassName,
      className: className,
      variant = "ghost",
      href: href,
      onActivate: onActivate,
      ...restProps
    },
    ref
  ) {
    var isSidebarRedesignEnabled = useIsSidebarRedesignEnabled(),
      isDarkTheme = useSelector(selectColorThemeLabel)?.toLowerCase().includes("dark") ?? true;
    selected = isSidebarRedesignEnabled
      ? variant === "outline"
        ? "agy-sidebar-raised bg-background text-foreground shadow-sm ring-1 ring-inset ring-border hover:bg-card"
        : selected
          ? "bg-sidebar-secondary text-foreground"
          : "bg-transparent text-foreground hover:bg-sidebar-muted"
      : variant === "secondary" || variant === "outline"
        ? joinClassNames(
            "border border-border text-foreground",
            isDarkTheme
              ? selected
                ? "bg-sidebar-secondary"
                : "bg-sidebar-muted hover:bg-sidebar-secondary"
              : selected
                ? "bg-card"
                : "bg-background hover:bg-card"
          )
        : selected
          ? "bg-sidebar-secondary text-foreground"
          : "bg-transparent text-secondary-foreground hover:bg-sidebar-muted hover:text-foreground";
    tooltipText = tooltipText
      ? {
          content: tooltipText,
          place: "right",
          keybinding: tooltipKeybinding,
        }
      : undefined;
    className = isSidebarRedesignEnabled
      ? joinClassNames(
          "group/sidebar-button @container/sidebar-button select-none font-normal rounded-lg py-1.5",
          "flex-grow w-full justify-start min-w-0 gap-2 px-2.5 overflow-hidden",
          selected,
          className
        )
      : joinClassNames(
          "flex-grow w-full justify-start select-none font-normal min-w-0 gap-1.5 px-2 rounded-lg",
          variant === "ghost" ? "py-1.5" : "py-[5px]",
          selected,
          className
        );
    icon =
      icon && isSidebarRedesignEnabled ? (
        <span className={"flex shrink-0 [&_svg]:size-4"}>{icon}</span>
      ) : (
        icon
      );
    badge = (
      <>
        <span className={joinClassNames("truncate", textClassName)}>{text}</span>
        {badge}
      </>
    );
    return href != null ? (
      <ButtonLink
        href={href}
        onClick={onClick}
        onActivate={onActivate}
        variant="custom"
        size="custom"
        icon={icon}
        tooltip={tooltipText}
        className={className}
        {...restProps}
      >
        {badge}
      </ButtonLink>
    ) : (
      <Button
        ref={ref}
        variant="custom"
        size="custom"
        onClick={onClick}
        icon={icon}
        tooltip={tooltipText}
        className={className}
        {...restProps}
      >
        {badge}
      </Button>
    );
  });
  SideBarButton.displayName = "SideBarButton";
  SIDEBAR_SKELETON_LINE_WIDTHS = "78% 62% 86% 54% 70% 46% 82% 58% 74%".split(" ");
  options9 = [
    {
      value: "local",
      label: "This Computer",
      icon: <SymbolIcon name="monitor" size={16} />,
      className: "flex-1",
    },
    {
      value: "remote",
      label: "Remote",
      icon: <SymbolIcon name="cloud" size={16} />,
      className: "flex-1",
    },
  ];
  ProjectFolderSelectionStep = ({
    folders: folders,
    onAddFolder: onAddFolder,
    onDeleteFolder: onDeleteFolder,
    onNext: onNext,
    onSelectDuplicate: onSelectDuplicate,
    isSubmitting: isSubmitting,
    isCloudProject: isCloudProject,
    onCloudProjectChange: onCloudProjectChange,
    duplicateProject: duplicateProject,
  }) => {
    var [hasBeenCloudProject, setHasBeenCloudProject] = React.useState(isCloudProject);
    if (isCloudProject && !hasBeenCloudProject) {
      setHasBeenCloudProject(true);
    }
    var resourceCallbacks = useResourceCallbacks(isCloudProject || hasBeenCloudProject),
      selectionLabel =
        isCloudProject && resourceCallbacks.listAvailableResources
          ? "Select Resource(s)"
          : "Select Folder(s)";
    return (
      <div className="w-full flex flex-col gap-2" data-testid="project-folder-selection-step">
        {onCloudProjectChange && (
          <ToggleGroup
            size="default"
            className="w-full"
            aria-label="Project location"
            data-testid="project-location-toggle"
            disabled={isSubmitting}
            value={isCloudProject ? "remote" : "local"}
            options={options9}
            onValueChange={(value) => onCloudProjectChange(value === "remote")}
          />
        )}
        <div className="text-secondary-foreground">{selectionLabel}</div>
        <ProjectFolderList
          folders={folders}
          onDeleteFolder={onDeleteFolder}
          addon={
            <AddProjectFolderButton
              folders={folders}
              onAddFolder={onAddFolder}
              isCloudProject={isCloudProject}
              resourceCallbacks={resourceCallbacks}
            />
          }
        />
        <div className="flex justify-between items-center mt-2 min-h-8">
          {duplicateProject ? (
            <div className="flex items-center gap-1 text-sm text-muted-foreground select-none">
              <SymbolIcon name={duplicateProject.iconName} size={13} />
              <span>{duplicateProject.messagePrefix}</span>
              <button
                type="button"
                onClick={() => onSelectDuplicate(duplicateProject.project.project.id)}
                className="underline hover:text-foreground transition-colors outline-none cursor-pointer text-secondary-foreground"
              >
                project
              </button>
              <span>{duplicateProject.messageSuffix}</span>
            </div>
          ) : (
            <div />
          )}
          <div className="flex justify-end items-center shrink-0">
            {folders.length > 0 ? (
              <Button
                size="md"
                variant="primary"
                className="px-2.5 h-8"
                data-testid="project-folder-selection-next"
                disabled={isSubmitting}
                onClick={onNext}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-1.5">
                    <LoadingSpinner size={14} />
                    <span>Creating...</span>
                  </div>
                ) : (
                  "Next"
                )}
              </Button>
            ) : (
              <Button
                size="md"
                variant="secondary"
                className="px-2.5 h-8"
                disabled={isSubmitting}
                onClick={onNext}
              >
                Skip
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  };
  ProjectNameStep.displayName = "ProjectNameStep";
  CREATE_PROJECT_STEP_TITLES = {
    quickCitcSelection: "Select CitC Workspace",
    createCitcWorkspace: "Create CitC Workspace",
    quickCogSelection: "Select Cog Workspace",
    createCogWorkspace: "Create Cog Workspace",
    quickAbfsSelection: "Select ABFS Workspace (Alpha)",
    createAbfsWorkspace: "Create ABFS Workspace (Alpha)",
    projectName: "Set Project Name",
    duplicateWarning: "Project already exists",
  };
  ENVIRONMENT_FILTER_OPTIONS = [
    {
      id: "env:local",
      label: "This Computer",
      icon: "monitor",
    },
    {
      id: "env:cloud",
      label: "Remote",
      icon: "cloud",
    },
  ];
  SIDEBAR_SORT_LABELS = {
    last_updated: "Last Updated",
    last_user_prompt: "Last Prompt",
    custom: "Custom Order",
  };
  SIDEBAR_REDESIGN_SORT_LABELS = {
    ...SIDEBAR_SORT_LABELS,
    custom: "Manual Order",
  };
  EMPTY_SORT_TIMESTAMPS = {};
  EMPTY_COLLAPSED_SECTION_IDS = [];
  EMPTY_PROJECTS_LIST = [];
  EMPTY_PINNED_PROJECT_IDS = [];
  EMPTY_CONVERSATION_GROUPS2 = [];
  SidebarAddProjectButton = ({
    addProjectTooltipId: addProjectTooltipId,
    ariaLabel: ariaLabel,
    onOpenChange: onOpenChange,
  }) => {
    var featureManager = useFeatureManager(),
      projectsCustomizations = featureManager.get("projectsCustomizations"),
      entrypoints = featureManager.get("abfsWorkspaceUi") ?? false,
      hideVcsEntrypoints = !(featureManager.get("vcsWorkspaceCreation")?.entrypoints ?? true),
      sidebarDropdownEntrypoints = projectsCustomizations?.sidebarDropdownEntrypoints,
      handleStartScratchFlow = useStartScratchProjectFlow(),
      handleStartExistingFlow = useOpenExistingProjectFlow(),
      handleStartQuickCitcSelection = useOpenQuickCitcFlow(),
      handleStartCogWorkspace = useStartQuickCogSelection();
    featureManager = useStartQuickAbfsSelection();
    var handleStartAbfsWorkspace = entrypoints ? featureManager : undefined,
      handleStartCloudProject = useStartCloudProject();
    entrypoints = useProjectManagementService();
    var isCloudEnabled = useObservableState(entrypoints.cloudEnabledProvider),
      handleStartOsFolderPicker = useStartOsFolderPicker(),
      dispatch = useDispatch(),
      goToNewConversation = useGoToNewConversation(),
      currentProjectId = useCurrentProjectId(),
      magicWorkspaceVcs = useMagicWorkspaceVcsPref(),
      show = React.useContext(QuickInputBoxContext)?.show,
      handleStartMagicWorkspace = React.useCallback(() => {
        goToNewConversation(currentProjectId);
        dispatch(setMagicWorkspaceSelected(true));
      }, [dispatch, goToNewConversation, currentProjectId]),
      handleStartSshHostProject = useStartSshHostProject();
    entrypoints = React.useMemo(() => {
      if (!sidebarDropdownEntrypoints) return [];
      var allEntrypoints = sidebarDropdownEntrypoints({
        handleStartExistingFlow: handleStartExistingFlow,
        handleStartScratchFlow: handleStartScratchFlow,
        handleStartQuickCitcSelection: handleStartQuickCitcSelection,
        handleStartMagicWorkspace: handleStartMagicWorkspace,
        handleStartOsFolderPicker: handleStartOsFolderPicker,
        handleStartCogWorkspace: handleStartCogWorkspace,
        handleStartAbfsWorkspace: handleStartAbfsWorkspace,
        handleStartCloudProject: handleStartCloudProject,
        isCloudEnabled: isCloudEnabled,
        handleStartSshHostProject: handleStartSshHostProject,
        magicWorkspaceVcs: magicWorkspaceVcs,
        showQuickInputBox: show,
      });
      return hideVcsEntrypoints
        ? allEntrypoints.filter((item) => item.type !== "VCS_WORKSPACE")
        : allEntrypoints;
    }, [
      sidebarDropdownEntrypoints,
      handleStartExistingFlow,
      handleStartScratchFlow,
      handleStartQuickCitcSelection,
      handleStartMagicWorkspace,
      handleStartOsFolderPicker,
      handleStartCogWorkspace,
      handleStartAbfsWorkspace,
      handleStartCloudProject,
      isCloudEnabled,
      handleStartSshHostProject,
      magicWorkspaceVcs,
      show,
      hideVcsEntrypoints,
    ]);
    if (projectsCustomizations?.hideSidebarAddProjectButton) return null;
    if (entrypoints.length === 1) {
      let [entrypoint] = entrypoints;
      return (
        <Button
          variant="ghost"
          size="icon-sm"
          data-testid="sidebar-add-project-button"
          data-tooltip-id={addProjectTooltipId}
          aria-label={ariaLabel}
          className="hover:bg-sidebar-secondary"
          disabled={entrypoint.disabled}
          onClick={() => {
            entrypoint.onClick();
          }}
        >
          <FolderPlusIcon size={16} />
        </Button>
      );
    }
    return (
      <Popover placement="bottom-start" offset={4} openOnMouseDown onOpenChange={onOpenChange}>
        <PopoverTrigger2 asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            data-testid="sidebar-add-project-button"
            data-tooltip-id={addProjectTooltipId}
            aria-label={ariaLabel}
            className="hover:bg-sidebar-secondary"
          >
            <FolderPlusIcon size={16} />
          </Button>
        </PopoverTrigger2>
        <PopoverContent className="!w-max max-w-[80vw] py-0.5 flex flex-col origin-top-left overflow-hidden">
          {entrypoints.map((item, index) => (
            <PopoverClose2 key={index} asChild>
              <PopoverItem
                disabled={item.disabled}
                tooltipText={item.tooltipText}
                tooltipPlace="right"
                onClick={item.onClick}
                icon={item.icon}
              >
                {item.tag ? (
                  <span className="flex items-center gap-1.5 min-w-0">
                    <span className="truncate">{item.label}</span>
                    <OptionTagBadge option={item.tag} iconOnly />
                  </span>
                ) : (
                  item.label
                )}
              </PopoverItem>
            </PopoverClose2>
          ))}
        </PopoverContent>
      </Popover>
    );
  };
  GROUP_SORT_OPTIONS = [
    {
      value: "last_updated",
      label: "Last Updated",
    },
    {
      value: "last_user_prompt",
      label: "Last Prompt",
    },
    {
      value: "custom",
      label: "Custom Order",
    },
  ];
  IDLE_CONVERSATIONS_LIMIT_OPTIONS = [
    {
      value: "5",
      label: "Show 5",
    },
    {
      value: "10",
      label: "Show 10",
    },
    {
      value: "all",
      label: "Show All",
    },
  ];
  LAST_ACTIVITY_FILTER_OPTIONS = [
    {
      value: "any",
      label: "Any time",
    },
    {
      value: 7,
      label: "7 days",
    },
    {
      value: 14,
      label: "14 days",
    },
    {
      value: 21,
      label: "21 days",
    },
  ];
  FILTER_SORT_OPTIONS = [
    {
      value: "last_updated",
      label: "Last Updated",
    },
    {
      value: "last_user_prompt",
      label: "Last Prompt",
    },
    {
      value: "custom",
      label: "Manual Order",
    },
  ];
  DEFAULT_CUSTOM_FILTERS = [];
  SectionHoverRevealContext = React.createContext(null);
  filterSidecarConversations = (conversations, b, c) =>
    conversations.filter((item) => matchesSidecarTypeFilter(item.summary, b, c));
  sortProjectIds = (
    projectIds,
    conversations,
    sortBy,
    getProjectLabel,
    isPrioritized = () => false
  ) => {
    var map = new Map();
    if (!(sortBy !== "last_updated" && sortBy !== "last_user_prompt")) {
      conversations.forEach((item) => {
        var projectId = item.summary.trajectoryMetadata?.projectId;
        if (projectId) {
          item =
            sortBy === "last_user_prompt"
              ? (getLastUserInputTimeMs(item.summary) ?? 0)
              : (getSummaryLastModifiedMs(item.summary) ?? 0);
          let existingMaxTimeMs = map.get(projectId) ?? 0;
          map.set(projectId, Math.max(existingMaxTimeMs, item));
        }
      });
    }
    return [...projectIds].sort((projectIdA, projectIdB) => {
      var sortValueA = isPrioritized(projectIdA),
        sortValueB = isPrioritized(projectIdB);
      if (sortValueA !== sortValueB) return sortValueA ? -1 : 1;
      if (sortBy === "last_updated" || sortBy === "last_user_prompt") {
        sortValueA = map.get(projectIdA) ?? 0;
        sortValueB = map.get(projectIdB) ?? 0;
        if (sortValueA !== sortValueB) return sortValueB - sortValueA;
      }
      return getProjectLabel(projectIdA).localeCompare(getProjectLabel(projectIdB));
    });
  };
  ABFS_SUFFIX_REGEX = /\(ABFS(?:-[^)]+)?\)$/;
  areConversationEntriesEqual = (prevEntries, nextEntries) =>
    prevEntries.length === nextEntries.length &&
    prevEntries.every(
      (item, index) =>
        item.cascadeId === nextEntries[index].cascadeId &&
        areTrajectorySummariesEqual(item.summary, nextEntries[index].summary)
    );
}
