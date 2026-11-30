// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (22_best_of_n_and_conversation_ui)
 * Description: Best-of-N comparison, conversation list & agent session UI
 * Top-level functions: 258 | JSX elements: 1477 | Exports: 44 | Imports from 21 modules
 */

import { React } from "../runtime/vendors";
import { __S } from "../runtime/sharedState";
import {
  isMessage,
  codeiumCommonPb,
  Ha,
  clone,
  identity,
  create,
  useAgentManagerServices,
  useAgentManagerServicesContext,
  useToolkitServicesContext,
  equalityFn,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  selector5,
  analyticsEvents,
  isPlannerResponseError,
  uiErrorIds,
  context,
  generateUuid,
  Emitter3,
  parseUri,
  metaKey,
  pathExtname,
  timestampMs,
  selectIsOpenElsewhere,
  tryParseUri,
  platformBasename,
  normalizeUri2,
  fromJsonString,
  areUrisEqual,
  normalizeUriKey,
} from "./04_protobuf_xstate_diff";
import {
  MarketplaceCustomizationSchema,
  OnboardingRole,
  OnboardingScreen,
  BASE_COMMAND_METADATA,
  CheckoutCommitRequestSchema,
  useFeatureManager,
  useLatestRef4,
  usePersistentState,
  ResourceSchema,
  ResourcesSchema,
  shouldHideWelcomePrefix,
  ProjectSettingsSchema,
  ProjectSchema,
  NewEnvironmentArgsSchema,
  SlashCommandDefinitionSchema,
  joinClassNames,
  getMendelExperimentProvider,
  getExperimentEnabledProvider,
  getMendelStringProvider,
  isRemoteCustomizations,
  GitFolderSchema,
  EnvironmentSchema,
  connectErrorFrom,
  ConnectError,
  ProjectEnvironmentConfigSchema,
  prefixRemoteControlPath,
  removeUrlSearchParam,
} from "./05_connectrpc_services";
import {
  formatQuotaBucket,
  $getRoot,
  ScreenReaderOnly,
  recordUiClientError,
  selectIsConversationCreating,
  isStartingOrSendingInitial,
  $getSelection,
  getDictationRecordingStore,
  createPanelScope,
  initialTrajectorySummariesState,
  getTrajectorySummary,
  selectCurrentAuthState,
  selectCommentsDiffs,
  hasFileCommentsForScope,
  acquireDictationLease,
  ReactReduxContext,
  selectSidebarProjectIds,
  useStore,
  useDispatch,
  useExtensionBridgeClient,
  recoverUnleasedDictationRecordings,
  useSelector,
  useExtensionRouter,
  stripErrorId,
  useObservableSelector,
  formatErrorMessage,
  useStoreState,
  useObservableState,
  tabId,
  SettingsContext,
  getSideQuestionDraftScope,
  useSettingsState,
  useShowNotification,
  useGetSettingsState,
  cancelStartingConversation,
  usePrefValue,
  usePrefValueStrict,
  resolveBattleModeInfo,
  useSettingsFeature,
  announceToScreenReader,
  selectIsBattleMode,
  skipToken,
  useCloudCodeService,
  prefersReducedMotion,
  setSelectedEnvironment,
  FileSystemProvidersContext,
  setMagicWorkspaceSelected,
  setEnvironmentConfig,
  useProjectManagementService,
  parseEditorState,
  setPseudoProjectSelected,
  setCloningProjectId,
  setLastSelectedProject,
  setIsBestOfNEnabled,
  deleteFileComment,
  selectAgentScriptItem,
  updateDiffComments,
  setActiveCommentTarget,
  isDev,
  formatQuotaWindowLabel,
  CLEAR_HISTORY_COMMAND,
} from "./06_redux_settings_zod";
import {
  $createParagraphNode,
  SymbolIcon,
  $createTextNode,
  escapeRegExp,
  hasSubSecondVideo,
  formatScopeItemMarkdown,
  tokenizeScopeItemLinks,
  getMediaBadgeColor,
  getMediaThumbnailDataUrl,
  isTextFileType,
  resolveMediaSrc,
  isBinaryOrArchiveMime,
  groupMediaByCategory,
  validateMediaAttachments,
  getMediaDisplayInfo,
  mediaFileMap,
  modelSupportsAudio,
  formatTextOrScopeItems,
  isRemoteArtifactUri,
  isHttpUrl,
  getWebpageCacheKey,
  map9,
  webpageUrlToTabIdMap,
  getSelectionLineRange,
  groupUserComments,
  chunksToPlainText,
} from "./07_icons_and_svg_primitives";
import {
  dirname,
  getProjectResourceLabel,
  isEditorStateEmpty2,
  useVoiceSessionManager,
  selectIsModelListLoading,
  formatProjectResourceLabel,
  unregisterEphemeralFork,
  useRegisterVoiceConversationHandler,
  selectModelSorts,
  LoadingSpinner,
  SquareSlashIcon,
  Icon,
  FolderPlusIcon,
  GoogleGLogo,
  SparklesIcon,
  LogoComponent7,
  toProjectResource,
  selectCustomModels,
  stripGhostTextFromEditorState,
  filterResourcesForMode,
  api5,
  editorStateJsonToChunks,
  getProjectResourceKey,
  setSideQuestionIndex,
  useWindowFocused,
  lexicalNodesToScopeItems,
  minimizeSideQuestion,
  insertContextScopeMention,
  extractGoogleWorkspaceName,
  restoreSideQuestion,
  $createContextScopeMentionNode,
  hasDuplicateProjectName,
  deleteSideQuestion,
  isEditorStateEmpty,
  setSideQuestionHeight,
  useGetEphemeralForkStateQuery,
  chunksToEditorStateJson,
  insertFileScopeMention,
  serializeChunksForEditor,
  AgentServiceContext,
  useAnalyticsService,
  useRecordError,
  clearLexicalEditor,
  micLevel,
  selectIsCreatingBackgroundWorkspace,
  focusEditorWithoutScroll,
  openSshConnectDialog,
  insertTextIntoEditor,
  getVoiceSpeakerLevel,
  useOnboardingPersonas,
  setActiveScreen,
  selectEditorEndWithoutScroll,
  activeMicCapture,
  insertTriggerText,
  setVoiceInputDevice,
  selectSettingsProjectId,
  isEditorFocusedWithSelection,
  useIsVoiceAgentMuted,
  insertBrowserSlashCommand,
  subscribeLiveTranscriptOpen,
  AntigravityLogoMark,
  setVoicePlaybackSpeed,
  getVoicePlaybackTiming,
  EMPTY_MESSAGE_HISTORY,
  selectColorThemeMode,
  setSelectedFolders,
  useIsVoiceConnectingGrace,
  selectCustomModelsState,
  subscribeVoiceAudioActivity,
  useVoiceCallStartedAt,
  selectCreditsState,
  VOICE_PLAYBACK_SPEEDS,
  addMessageHistoryEntry,
  getDesktopMicBridge,
  setCreatingBackgroundWorkspace,
  selectVisibleModelConfigs,
  isVoiceLinkConnecting,
  pathDirname2,
  getAttachedContextCascadeId,
  useContextMenuPopup,
  voiceSessionSnapshot,
  selectCustomModelsSupported,
  setVoiceState,
  selectOrchestratorModel,
  subscribeVoiceSession,
  removeAttachedContextBlock,
  getResourceUriKey,
  getMicCaptureDiagnostics,
  parseUri2,
  setSideQuestionError,
  extractLocalResourceUris,
  useVoiceSession,
  selectSubagentSummaries,
  renderProjectResourceIcon,
  getVoiceSessionState,
  uriFromFilePath,
  isWorktreeCapableResource,
  selectAttachedContext,
  getVoicePlaybackSpeed,
  selectUserStatus,
  isLocalCheckoutResource,
  modelPicked,
  getNormalizedFolderUri,
  selectRecentWorkspaceUris,
  voiceAudioPlayer,
  getTopActiveModal,
  getVoiceUtteranceProgress,
  trajectoryModelObserved,
  relativePath,
  invalidateRepoInfoTags,
  useVoiceLiveLines,
  hasBlockingModalOpen,
  replaceProjectResource,
  conversationSeeded,
  useAgentServiceContext,
  getProjectFolderUris,
  getVoiceLinkStatusText,
  clearVoiceSessionError,
  basename2,
  getProjectResources,
  orchestratorModelPicked,
  isDriveOrUserFileResource,
  isEqualOrParent2,
  selectLatestProjectTimestamps,
  sanitizeEnvironmentName,
  getNormalizedFolderUris,
  handleClick,
  getWorkspaceDisplayName,
} from "./08_ui_primitives_floating_date";
import {
  Button,
  useBuildBindings,
  ContextMenu,
  LinkWrapper,
  ImageContextMenu,
  CompactTooltipBaseUi,
  CortexStepHandlerContext,
  useCortexStepHandler,
  Modal,
  useDefaultConciergeMicOff,
  useConversationId,
  useArtifactFileAccessMode,
  setUrlSearchParam,
  FileExtensionBadge,
  useConversationLocation,
  BrowserPaneContext,
  MediaModal,
  VoiceRecordButton,
  usePreviewLinkClickHandler,
  isEditableElement,
  NewConversationToolbarButton,
  findKeyCapturingAncestor,
  Checkbox,
  getUrlBadgeIcon,
  useScrollOverflow,
  getPathBasename,
  useConversationAgentScript,
  useOptionalAgentStateProvider,
  copyTextToClipboard,
  useGetAgentState,
  getArtifactIconName,
  pickDirectoryFiles,
  useAgentStateProvider,
} from "./09_agent_state_and_modals";
import {
  getPresetAutoExecutionPolicy,
  ContextScopeItemPill,
  CommentCountPill,
  useLogEvent,
  ImageUploadDragOverlay,
  useLogClickEvent,
  useOptimisticTrajectorySelector,
  resolveArtifactFileUri,
  useFileBlobUrl,
  generateUuid2,
  useStableUuid,
  toAgentPermissionPresetEnum,
  permissionPresets,
  fromAgentPermissionPresetEnum,
  getPermissionPresetKey,
  mapAutoExecutionToPreset,
  useSandboxSupport,
  usePermissionPresets,
  applyPermissionPresetToProject,
  useOpenUrlHandlers,
  clampFileAccessPolicy,
  AgentWindowConfigContext,
  useAdminSettingsPolicy,
  InputBoxContext,
  useAgentWindowConfig,
  snapshot2,
  useSandboxHiddenPresetNotice,
} from "./10_window_render_artifacts";
import {
  useCommandsService,
  useCommandHandler,
  useIsMobileLayout,
  PopoverItem,
  Popover,
  PopoverTrigger2,
  PopoverContent,
  DEFAULT_CONVERSATION_CAPABILITIES,
  useConversationCapabilities,
  useHoldCommandHandler,
  useKeybindingLabel,
} from "./11_tanstack_dnd_browser_history";
import {
  useParentCascadeId,
  filterAndSortContextItems,
  LexicalMessageInput,
  useOpenFeedback,
  useCurrentProjectId,
  useGetEffectiveProjectId,
  useOpenConversation,
  usePanelScope,
  useNavigate,
  useAudioTranscriptionTransport,
  withSlowTimeoutCallback,
  useAudioTranscriptionSession,
  withPromiseTimeout,
  useContextProviders,
  useUpdateSearchParams,
  useUrlProjectId,
  useDictationTimeout,
  useJsonStableMemo,
  useGetFocusedCascadeId,
  useActiveCascadeId,
  useGetActiveCascadeId,
  useNavigateToPlugin,
  ContextScopeMenuOption,
  useVoiceDictation,
  getMentionOptionKey,
  useIsTouchInput,
  ContextScopeOption,
  useGetIsHomeOpen,
} from "./12_comments_find_editor";
import {
  GcpProjectDiscoveryCombobox,
  BillingModelSelector,
  useUserAccountSettings,
  useCopyToClipboard,
  useSideQuestionConfig,
  useSideQuestionState,
  useMediaAttachmentHandlers,
  useIsMac,
  ToggleSwitch,
  useQueuedMessageDeliveryStrategy,
  GCP_PROJECT_ID_REGEX,
  useSendWithModEnter,
  getSideQuestionConfig,
  useOpenAuxTab,
  useBrowserPane2,
  getPanelScopeKey2,
  isValidDeliveryStrategy,
  useWslState,
} from "./13_dev_controls_and_flags";
import {
  needsMcpServerAuth,
  normalizeOrbPalette,
  OverlayMenuCheckboxItem,
  useProjectTerminology,
  DropdownMenuRadioGroup,
  OverlayMenuRadioItem,
  QuickInputBoxContext,
  ResourceIcon,
  DropdownMenu,
  DropdownMenuTrigger,
  CloudResourceDisclosureModal,
  DropdownMenuContent,
  DropdownMenuItem,
  MenuSeparator,
  DropdownMenuGroup,
  getVoicePalette,
  OverlayMenuGroupLabel,
  isValidVoiceName,
  OverlayMenuSubmenu,
  OverlayMenuSubmenuTrigger,
  useQuickInputHelpers,
  useCloseDropdownMenu,
  MenuSearchInput,
  OrchestratorPickerRows,
  FilterableMenuList,
  hasContextWindowOptions,
  findContextWindowOption,
  usePushCustomModelsUpdate,
  QuotaProgressCircle,
  VoicePickerModal,
  useOwningSidecar,
  useResourceCallbacks,
  useSelectedContextWindow,
  getOAuthFlowMode,
  useIsRemoteConversation,
  useMcpOAuthHandlers,
  useMcpServerStates,
  getPluginMcpVariableSpecs,
  modelEffortMetadataCache,
  buildModelEffortIndex,
  needsPluginProviderAuth,
  isGithubRepoResource,
  getModelEffortGroupKey,
  normalizeRepoSlug,
  useEmptySidecarProjectIds,
  formatBundleCautionMessage,
  getModelEffortGroup,
  getEffortLabel,
  parseSshRemoteHostname,
  isOrchestratorModelOption,
  resolveGroupDefaultEffort,
  selectDefaultRoleModel,
  useCloudPermissionSettings,
  useAgentExecutionConfig,
  getModelDisplayAndEffort,
  useSelectedModelConfig,
  filterRoleModels,
  useCascadeConfig,
  formatModelWithEffort,
  resolveValidModelOrUnspecified,
  toGithubResourceUri,
  parseGithubFolderUri,
  useExtensibilitySidecars,
  getRemoteGithubRepos,
  getProjectGithubRepos,
  buildModelSelectorRows,
  hasNonGithubProjectResources,
  dedupeOrchestratorModelOptions,
  fileUriToPath,
  findBestProjectForRepo,
  useOrchestratorModelRoles,
  useCloudResourceDisclosure,
  hasMissingMcpVariables,
  useIsMagicWorkspaceSelected,
  getPluginId,
} from "./14_terminal_settings_onboarding";
import { serviceDesc, getSourceStepIndex, useRefreshUserStatus } from "./15_xterm_terminal_engine";
import {
  createProjectProto,
  useIsMendelExperimentEnabled,
  useMendelIntParam,
  getModelQuotaError,
  useAudioRecorder,
  useThemeMode,
  FileThemeIcon,
  scorer,
  useUpdateThemeMode,
  useIsConversationStarting,
  useAwaitConversationCondition,
  useIsPseudoProjectEnabled,
  useMediaDragAndDrop,
  usePseudoProjectPayload,
  FileUploadInput,
  useIsPseudoProjectActive,
  useFileUploadDialog,
  usePseudoProject,
  useMagicWorkspaceVcsPref,
  useMediaArtifactUploads,
  createForkTrajectorySlices,
  useInputBoxNotification,
  hasIsolatedWorldSupport2,
  useScreenRecordingCapture,
  useValidProjectId,
  useResolveProjectResources,
  useSearchWorkspaceUris,
  createArtifactRef2,
  useEventCallback,
  isCloudBackend,
  getIsOsDark,
  useOptionalCustomizationsStore,
  buildMarketplaceItemRoute,
  useIsCoordinator,
  useStartScratchProjectFlow,
  useOpenExistingProjectFlow,
  useSshRemoteState,
  isGoogle3Project,
  useIsTrajectoryEmpty,
  useStartCloudProject,
  MANAGER_OPEN_NUX_TRIGGERS,
  useIsPseudoProjectSelected,
  useOpenQuickCitcFlow,
  useSetNuxTriggers,
  useGoToNewConversation,
  useStartQuickCogSelection,
  useCustomOpenNewConversation,
  useStartQuickAbfsSelection,
  useCancelInvocationSuppressor,
  deriveDefaultProjectName,
  applyTrajectorySummaryUpdate,
  MANAGER_CONVO_NUX_TRIGGERS,
  useConversationProjectId,
  useSelectedProjectEnvironment,
  findDuplicateProject,
  useSingletonOrEmptyArray,
  useCurrentWorkspaceUri,
  useWorkspaceFolderUris,
  useWorkspaceFileSearch,
  useStartOsFolderPicker,
  useArtifactsDir,
  useStatWorkspacePaths,
  getQueuedMessageIds,
  useCustomizationsStore,
  useOpenLink,
  getEnabledLocalSshFeature,
  useTrajectoryExecutionInfo,
  useAgentConversationId,
  useAgentScripts,
  useInsertPromptIntoEditor,
  canSwitchToLocalWindow,
  useNavigateHome,
  getModelQuotaWarning,
} from "./16_customizations_fastpick_sidebar";
import {
  isQuotaRefreshForced,
  fetchUserQuotaSummary,
  cachedQuotaGroups,
  inFlightQuotaSummaryPromise,
  parseWorkspaceUrlParams,
} from "./17_markdown_unified_remark";
import {
  useBattleTriggerPrompt,
  ReviewCommentsModal,
  UserMessageItems,
  AudioWaveformPlayer,
  AnimatedCollapse,
  CollapsibleSection2,
  getFollowUpQueueManager,
  useArtifactComments,
  useSetProjectSearchParam2,
  useUpdateConversationAnnotations,
  pendingPermissionPreset,
  useReviewCommentsActions,
  mapAttachedContextToScopeItems,
  useClearSideQuestions,
  useResolveCascadeConfig,
  modelConfig,
  buildSideQuestionCascadeConfig,
  setPermissionPresetOverride,
  usePermissionPresetOverride,
  useStartConversation,
  useKeybindingMatcher,
  useCreateMagicProject,
  buildBattleArms,
  buildBattleConfig,
  useSendMessageIntent,
} from "./18_mcp_and_tool_cards";
import {
  useTrackRerenders,
  OptionTagBadge,
  VoiceRecordingIndicator,
  ModelWarningTooltip,
  OnboardingCard,
  OnboardingTermsStep,
  formatTrajectoryStepsAsText,
  OnboardingBack,
  useChatPills,
  selector7,
  useOnboardingConfiguration,
  selector3,
  getOnboardingStorageValue,
  selectPendingAgentMessages,
  removeOnboardingStorageKey,
  setOnboardingStorageValue,
  persistOnboardingLoginStrategy,
  getOnboardingTermsAcceptance,
  persistOnboardingTermsAcceptance,
  getTermsReacceptanceReason,
} from "./19_onboarding_and_chat_steps_a";
import {
  resolveCustomizationInstallState,
  PluginReviewModals,
  useInstalledSkills,
  useCustomizationsAnalytics,
  MarkdownRenderer2,
  ActionSkeleton,
  TagPill,
  InstallActionButton,
  CustomizationCard,
  findInstalledBundle,
  usePluginInstallFlow,
  useBattleWinnerSurvey,
  CustomizationLogo,
  useOpenConversationLink,
  formatPluginCount,
  formatBundleInstallSummary,
  getBundleMemberCautions,
  buildBundleFromInstalledPlugin,
  resolveBundleInstallState,
  useDiffViewModes,
  parseLogoUrl,
  useWorkspaceUris,
  decodePendingUserInputMessages,
  useOptimisticRemoveQueuedMessage,
  useDeleteQueuedMessage,
} from "./20_chat_steps_and_diff_ui";
import {
  LoadingPlaceholder,
  CustomizationNotFound,
  AgentLocationSelector,
  IconCornerBadge,
  PluginShareButton,
  ConversationTelemetryButton,
  PluginDetailContainer,
  StatusBanner,
  CustomizationActionsMenu,
  SshHostSubmenuList,
  useJslogRef2,
  DetailModal,
  PluginDetailFooter,
  CategoryMentionOption,
  useRepoInfos,
  isRemoteAicodeProject,
  isRemoteEnterpriseProject,
  DEFAULT_REMOTE_ENVIRONMENT,
  isGoogleRemoteHost,
  parseRemoteHost,
  buildMcpErrorDiagnosisPrompt,
  useProjectBadge,
  tag,
  useRepoInfo,
  getMagicWorkspaceTooltip,
  useIsAbfsWorkspace,
  useSlashCommandsAndCategories,
} from "./21_workflows_and_panels";
import { getActiveCommandMetadata } from "./24_voice_dock_and_hub_chrome";
export let InputProjectSelector;
export let AgentInputBanner;
export let InputBoxNotificationCard;
export let component4;
export let AgentManagerInputBoxWithMentions;
export let ShortcutsOverlayCommandHandler;
export let SettingsWindowCommandHandler;
export let useMendelExperiment;
export let ContextScopeMentionOption;
export let RelevantContextOptionsContext;
let INTRO_CONTENT_DELAY_MS;
let ProjectBranchSelector;
let bootTimingMarks;
let InputCardTitleWithIcon;
let ModelSelectorRefreshButton;
let QueuedMediaThumbnail;
let dismissedNotificationIds;
let ModelSelectorLoadingState;
let QueuedPdfAttachmentBadge;
let useAgentEnvironmentState;
let CUSTOMIZATION_TYPE_LABELS;
let ORCHESTRATOR_NEW_TAG_OPTION;
let QueuedAudioBadge;
let OnboardingCarousel;
let CopyableUrlChip;
let OnboardingBrandShell;
let AttachedContextPills;
let EnvironmentWorktreeToggle;
let AgentInputCard;
let ConfigureBranchesResourceRow;
let TriggerButton;
let ModelQuotaUsagePanel;
let GoogleColorLogo;
let OnboardingWelcomeSignIn;
let OnboardingAccountErrorView;
let InputMediaAttachments;
let OnboardingAccountAccessView;
let ConversationOpenElsewhereBanner;
let InputErrorCard;
let OnboardingGcpProjectForm;
let OnboardingAuthStep;
let OnboardingBuildWithGoogleStep;
let AgentEnvironmentSelector;
let InputCancelButton;
let ModelQuotaPrefetcher;
let AddContextDropdown;
let ComposerActionButtons;
let OnboardingCapabilitiesStep;
let ModelSelectorProvider;
let ModelSelectorButton;
let OnboardingThemeCard;
let CustomModelMenuItem;
let OnboardingThemeStep;
let CustomModelsSection;
let BEST_OF_N_OPT_OUT_REASONS;
let ModelSelectorOptionItem;
let voiceMicHealthState;
let QueuedCommentsBadge;
let BestOfNAutoTriggerBanner;
let ModelSelectorOptionGroup;
let QueuedMediaAttachmentStrip;
let BUNDLE_ICON_KEYWORD_RULES;
let BestOfNOptOutFeedbackCard;
let WorkflowDeprecationBanner;
let useResolveMessageIntent;
let ModelSelectorList;
let AgentInputBox;
let BestOfNRecommendationBanner;
let areUrisOverlapping;
let ModelSelectorFooter;
let BUNDLE_ICON_GRADIENTS;
let Google3DeprecationCard;
let CommandHookWarningModal;
let matchesAnyFolderUri;
let ModelSelectorPanel;
let EMPTY_CONNECTOR_SET;
let getWorkspaceRelationship;
let parseDropdownPlacement;
let QueuedMessageActions;
let INTERRUPT_AGENT_COMMAND;
let disabledConnectorsByConvo;
let useWorkspaceRelationship;
let useProjectBranchSelector;
let ModelSelectorDropdown;
let QueuedMessagesCardContent;
let AgentManagerInputBox;
let connectorStoreListeners;
let useCurrentWorkspaceRouting;
let BRANCH_LIST_STATUS_LABELS;
let useObserveTrajectoryModel;
let QueuedMessagesCard;
let COMPATIBLE_ROUTING_RESULT;
let BranchPickerDropdown;
let findModelConfigByLabel;
let ProjectEnvironmentSelector;
let useConversationWorkspaceCompatibility;
let NonGitResourceBranchRow;
let reportedFetchErrors;
let UPPERCASE_ACRONYMS;
let useProjectWorkspaceCompatibility;
let ReadOnlyBranchPill;
let useCascadeDiffComments;
let mismatchSnoozeListeners;
let ReadOnlyResourceBranchRow;
let usePanelFileComments;
let VoiceModeContext;
let EditableResourceBranchRow;
let IMAGE_EXT_MIME_TYPES;
let DARK_VOICE_ORB_PALETTE;
let ConfigureBranchesModal;
let VOICE_ERROR_SHAKE_KEYFRAMES;
let LIGHT_VOICE_ORB_PALETTE;
let WorkspaceMismatchBannerShell;
let BranchWorktreePillSelector;
let VOICE_ICON_VISIBLE_KEYFRAME;
let OnboardingNextButton;
let WorkspaceMismatchMenu;
let JjWorktreeSelector;
let VOICE_ICON_HIDDEN_KEYFRAME;
let WorkspaceMismatchBanner;
let AlignedPopoverItem;
let EMPTY_HARNESS_LIST;
let VOICE_LABEL_VISIBLE_KEYFRAME;
let OnboardingBrandGlow;
let ProjectSelectorItem;
let LocalCheckoutOptionItem;
let VOICE_LABEL_HIDDEN_KEYFRAME;
let INTRO_RISE_EASE;
let NewWorktreeOptionItem;
let lastVoiceStartClickMs;
let EMPTY_MARKETPLACE_BUNDLES;
let INTRO_CONTENT_EASE;
let ResourcesTooltipContent;
let INTRO_IN_EASE;
let InputFloatingBanners;
let getEnvironmentDisplayLabel;
let catalogEntry;
let mentionComponent;
let PERMISSION_PRESET_ICONS;
let ProjectEnvironmentSelector2;
let BOOT_TIMING_PHASE_KEYS;
let INTRO_RISE_PEAK_METRICS;
let ArtifactMentionOption;
let cachedNavStartMs;
let INTRO_CONTENT_DURATION_MS;
let EMPTY_RECENT_WORKSPACES;
let hasReadNavStartMs;
let INTRO_TOTAL_DURATION_MS;
let hasPlayedBrandIntro;
let LIVE_TRANSCRIPT_VARIANT_STYLES;
let recentWorkspacesCache;
let hasLoggedInputAreaRendered;
let themes;
let fsMentionTriggers;
let fsMentionDescriptions;
let checkBrowserRemoteDebugging;
let EMPTY_PROJECT_ENVIRONMENTS;
let BROWSER_COMMAND_PRECHECKS;
let style7;
let EMPTY_RESOURCE_LIST;
let DEFAULT_AUTONOMOUS_MODE_TOGGLE;
let EMPTY_PROJECT_CACHE_KEY;
let FileSystemMentionCategory;
let projectEnvironmentsCache;
let ATTACHMENT_CATEGORY_LABELS;
let mediaItemKeyMap;
let useModelSelector;
let nextMediaItemKey;
let useMentionOptionsProvider;
let useRecommendedModelGroup;
let useIsConversationOpenElsewhere;
let useRecommendedModelGroups;
let useOpenElsewhereBanner;
let EMPTY_ORCHESTRATOR_MODEL_STATE;
let LIVE_DOCKED_GLASS_STYLE;
let marketplaceBundleCache;
let COMPOSER_LIVE_GLASS_STYLE;
let SendImmediatelyNoticeContext;
let unavailableBundleIds;
let useBestOfNModelState;
let SendImmediatelyNoticeContext2;
let pendingBundleFetches;
let EMPTY_EFFORT_INDEX_MAP;
let EXECUTION_ENVIRONMENT_OPTIONS;
let cachedMarketplaceBundles;
let EMPTY_ORCHESTRATOR_PLANNERS;
let ONBOARDING_CAPABILITIES;
let pendingAllBundlesFetch;
let ModelSelectorContext;
let COMPOSER_ROOT_DATA_ATTR;
let useResolveBackgroundWorkspace;
let useEnvironmentLabels;
let DEFAULT_MIC_OPTION;
let useDismissibleNotification;
let useProjectEnvironmentSetup;
let NOOP_DISMISSIBLE_NOTIFICATION;
let ONBOARDING_NO_BACK_SCREENS;
export function formatEmptySshHostsMessage(hasSearchQuery, length) {
  return hasSearchQuery
    ? "No matching hosts"
    : length > 0
      ? length === 1
        ? "1 hidden host"
        : `${length} hidden hosts`
      : "No hosts in ~/.ssh/config yet";
}
export function PickerStatusMessage({ children: children }) {
  return <div className="text-sm px-2 py-2 text-muted-foreground">{children}</div>;
}
export function useStartSshHostProject() {
  var isLocalSshEnabled = getEnabledLocalSshFeature(useFeatureManager()) !== null,
    dispatch = useDispatch();
  return React.useMemo(
    () =>
      isLocalSshEnabled
        ? () => {
            dispatch(openSshConnectDialog("newProject"));
          }
        : undefined,
    [isLocalSshEnabled, dispatch]
  );
}
function GitHubRepoSelectorGroup({
  listAvailableResources: listAvailableResources,
  connectResourceProvider: connectResourceProvider,
  selectedGitHubRepo: selectedGitHubRepo,
  onSelectRepo: onSelectRepo,
  searchQuery: searchQuery,
  hasCloudProjects = false,
}) {
  var [repos, setRepos] = React.useState([]),
    [isLoading, setIsLoading] = React.useState(!!listAvailableResources),
    [hasError, setHasError] = React.useState(false),
    ref = React.useRef(false),
    ref2 = React.useRef(false),
    recordError = useRecordError(),
    { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
    fetchRepos = React.useCallback(() => {
      if (!(!listAvailableResources || ref.current || ref2.current)) {
        ref.current = true;
        setIsLoading(true);
        setHasError(false);
        listAvailableResources("github/repo")
          .then((result) => {
            ref2.current = true;
            setRepos(result ?? []);
          })
          .catch(() => {
            ref2.current = true;
            setRepos([]);
            setHasError(true);
          })
          .finally(() => {
            ref.current = false;
            setIsLoading(false);
          });
      }
    }, [listAvailableResources]);
  React.useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);
  var filteredRepos = React.useMemo(() => {
      var query = searchQuery.trim().toLowerCase();
      return query
        ? repos.filter((item) =>
            (item.displayName || item.resourceId || "").toLowerCase().includes(query)
          )
        : repos;
    }, [repos, searchQuery]),
    selectedRepoSlug = selectedGitHubRepo ? normalizeRepoSlug(selectedGitHubRepo) : undefined;
  return (
    <DropdownMenuGroup className={hasCloudProjects ? "mt-1.5" : ""}>
      <OverlayMenuGroupLabel>GitHub Repositories</OverlayMenuGroupLabel>
      {isLoading && repos.length === 0 ? (
        <DropdownMenuItem disabled data-testid="project-selector-github-loading">
          <span className="truncate flex-1 min-w-0 text-muted-foreground">
            {"Loading Repositories\u2026"}
          </span>
        </DropdownMenuItem>
      ) : hasError && connectResourceProvider ? (
        <DropdownMenuItem
          data-testid="project-selector-connect-github"
          onClick={() => {
            connectResourceProvider("github/repo")
              .then(() => {
                ref2.current = false;
                fetchRepos();
              })
              .catch((error) => {
                recordError(uiErrorIds.FETCH_ASYNC_DATA_FAILED, error);
              });
          }}
        >
          <LogoComponent7 size={14} className="shrink-0" />
          <span className="truncate flex-1 min-w-0">Connect GitHub</span>
        </DropdownMenuItem>
      ) : (
        <>
          {filteredRepos.length === 0 ? (
            <div className="text-sm px-2 py-2 text-muted-foreground">
              {searchQuery.trim() ? "No matching repositories" : "No repositories found"}
            </div>
          ) : (
            filteredRepos.map((item) => {
              var resourceId = item.resourceId || item.displayName,
                selected = !!selectedRepoSlug && normalizeRepoSlug(resourceId) === selectedRepoSlug;
              return (
                <DropdownMenuItem
                  key={resourceId}
                  data-testid="project-selector-github-repo-item"
                  data-repo-slug={resourceId}
                  selected={selected}
                  onClick={() => {
                    onSelectRepo(item);
                  }}
                >
                  <ResourceIcon iconUrl={item.iconUrl} className="w-3.5 h-3.5" />
                  <span className="truncate flex-1 min-w-0">{item.displayName || resourceId}</span>
                </DropdownMenuItem>
              );
            })
          )}
          <DropdownMenuItem
            data-testid="project-selector-configure-github-app"
            onClick={() => {
              openUrlInSystemBrowser(
                "https://github.com/apps/antigravity-for-github/installations/new"
              );
            }}
          >
            <SymbolIcon name="open_in_new" size={14} className="shrink-0 text-muted-foreground" />
            <span className="truncate flex-1 min-w-0 text-muted-foreground">
              Missing a repository? Configure on GitHub
            </span>
          </DropdownMenuItem>
        </>
      )}
    </DropdownMenuGroup>
  );
}
function resolveProjectSelectionKind({
  isMagicWorkspaceSelected: isMagicWorkspaceSelected,
  isPseudoProjectSelected: isPseudoProjectSelected,
  isStandalone: isStandalone,
  isActiveProjectValid: isActiveProjectValid,
}) {
  return isMagicWorkspaceSelected
    ? "magicWorkspace"
    : isPseudoProjectSelected
      ? "pseudoProject"
      : isStandalone
        ? "standalone"
        : isActiveProjectValid
          ? "project"
          : "none";
}
function useProjectSelectionState(isActiveProjectValid, isPseudoProjectSelected) {
  var isMagicWorkspaceSelected = useIsMagicWorkspaceSelected(),
    activeProjectId = useCurrentProjectId(),
    isStandalone = activeProjectId === "outside-of-project";
  activeProjectId = !isStandalone && activeProjectId ? activeProjectId : "";
  isActiveProjectValid = useStoreState(isActiveProjectValid.projectListStateProvider);
  isActiveProjectValid =
    !!activeProjectId && !!isActiveProjectValid?.projectIds?.includes(activeProjectId);
  return {
    selection: resolveProjectSelectionKind({
      isMagicWorkspaceSelected: isMagicWorkspaceSelected,
      isPseudoProjectSelected: isPseudoProjectSelected,
      isStandalone: isStandalone,
      isActiveProjectValid: isActiveProjectValid,
    }),
    activeProjectId: activeProjectId,
    isMagicWorkspaceSelected: isMagicWorkspaceSelected,
  };
}
export function useSelectedProjectState() {
  var projectManagementService = useProjectManagementService(),
    projectStateProvider = useIsPseudoProjectActive(
      useFeatureManager().get("currentWorkspace")?.workspaceUri
    ),
    { selection: selection, activeProjectId: activeProjectId } = useProjectSelectionState(
      projectManagementService,
      projectStateProvider
    ),
    selectedProjectId = selection === "project" ? activeProjectId : undefined;
  projectStateProvider = React.useMemo(
    () =>
      selectedProjectId
        ? projectManagementService.getProjectStateProvider(selectedProjectId)
        : undefined,
    [projectManagementService, selectedProjectId]
  );
  return useObservableState(projectStateProvider);
}
function useSelectOrCreateCloudProject(projectManagementService) {
  var dispatch = useDispatch(),
    store = React.useContext(ReactReduxContext)?.store,
    setProjectSearchParam2 = useSetProjectSearchParam2(),
    showNotification = useShowNotification(),
    recordError = useRecordError(),
    workspaceUri = useFeatureManager().get("currentWorkspace")?.workspaceUri,
    isMagicWorkspaceSelected = useIsMagicWorkspaceSelected(),
    { isPseudoProjectSelected: isPseudoProjectSelected } = usePseudoProject(workspaceUri),
    current = useCurrentProjectId(),
    ref = React.useRef(current);
  ref.current = current;
  return React.useCallback(
    ({ githubRepos: githubRepos, displayName: displayName, url: url, iconUrl: iconUrl }) => {
      var repos = [...githubRepos];
      if (projectManagementService && repos.length !== 0) {
        githubRepos = projectManagementService.projectsStateProvider?.getState();
        var latestProjectTimestamps = store
          ? selectLatestProjectTimestamps(store.getState())
          : undefined;
        if (
          (githubRepos = findBestProjectForRepo(
            githubRepos,
            repos,
            2,
            undefined,
            latestProjectTimestamps
          ))
        ) {
          if (githubRepos.project.archived)
            projectManagementService
              .updateProject(
                create(ProjectSchema, {
                  ...githubRepos.project,
                  archived: false,
                })
              )
              .catch((error) => {
                recordError(uiErrorIds.PROJECT_FORM_SAVE_FAILED, error);
              });
          displayName = githubRepos.project.id;
          dispatch(setMagicWorkspaceSelected(false));
          dispatch(setPseudoProjectSelected(false));
          dispatch(setLastSelectedProject(githubRepos.project.id));
          setProjectSearchParam2(displayName);
          return githubRepos.project.id;
        }
        projectManagementService.setCloudEnabled?.(true);
        var projectId = generateUuid(),
          projectName = displayName || repos.map((item) => item.slug).join(", ");
        displayName = create(ProjectSchema, {
          ...createProjectProto(
            projectName,
            projectId,
            repos.map((item) =>
              create(ResourceSchema, {
                type: {
                  case: "remoteResource",
                  value: {
                    type: "github/repo",
                    resourceId: item.slug,
                    displayName: repos.length === 1 ? projectName : item.slug,
                    url: (repos.length === 1 && url) || `https://github.com/${item.slug}`,
                    iconUrl: iconUrl || "",
                    defaultBranch: item.defaultBranch || "",
                  },
                },
              })
            ),
            false
          ),
          backendType: 2,
        });
        var previousProjectId = current ?? "outside-of-project";
        githubRepos = current && current !== "outside-of-project" ? current : undefined;
        var lastSelectedProjectId =
          store?.getState()?.newConvoResourceSelector?.lastSelectedProjectId ?? githubRepos;
        projectManagementService.addPlaceholderProject?.(displayName);
        dispatch(setMagicWorkspaceSelected(false));
        dispatch(setPseudoProjectSelected(false));
        dispatch(setLastSelectedProject(projectId));
        setProjectSearchParam2(projectId);
        projectManagementService
          .createProject(displayName, undefined, {
            backend: 2,
          })
          .catch((error) => {
            projectManagementService.removePlaceholderProject?.(projectId);
            var message = store?.getState()?.newConvoResourceSelector,
              matchesCreatedOrPrevious =
                ref.current === projectId || ref.current === previousProjectId;
            if (
              message
                ? message.lastSelectedProjectId === projectId &&
                  !message.isMagicWorkspaceSelected &&
                  !message.isPseudoProjectSelected &&
                  matchesCreatedOrPrevious
                : matchesCreatedOrPrevious
            ) {
              if (isMagicWorkspaceSelected) dispatch(setMagicWorkspaceSelected(true));
              else {
                dispatch(setLastSelectedProject(lastSelectedProjectId));
                if (isPseudoProjectSelected) dispatch(setPseudoProjectSelected(true));
              }
              setProjectSearchParam2(previousProjectId);
            }
            message = formatErrorMessage(error);
            recordError(uiErrorIds.PROJECT_CREATE_FAILED, error);
            showNotification({
              tag: "new-cloud-project-error",
              title: "Failed to create remote project",
              message: message,
            });
          });
        return projectId;
      }
    },
    [
      projectManagementService,
      dispatch,
      store,
      setProjectSearchParam2,
      recordError,
      showNotification,
      current,
      isMagicWorkspaceSelected,
      isPseudoProjectSelected,
    ]
  );
}
function getProjectRemoteHost(name, currentHost) {
  for (let resource of name?.projectResources?.resources ?? []) {
    name =
      resource.type.case === "folderUri"
        ? resource.type.value
        : resource.type.case === "gitFolder"
          ? resource.type.value?.folderUri
          : undefined;
    if (!name) continue;
    let parsedUri = tryParseUri(name);
    if (!parsedUri?.authority) continue;
    name = parsedUri.authority;
    var remoteHost = undefined;
    if (parsedUri.scheme === "vscode-remote" && name.startsWith("ssh-remote+")) {
      remoteHost = name.slice(11);
      remoteHost = parseSshRemoteHostname(name) ?? remoteHost;
    } else {
      if (parsedUri.scheme === "ssh") {
        remoteHost = name;
      }
    }
    if (!remoteHost) continue;
    ({ name: name } = parseRemoteHost(remoteHost));
    if (name && name !== "localhost" && name !== currentHost) return name;
  }
}
function filterAndSortProjectIds(projectIds, projectsById, searchQuery) {
  var trimmedQuery = searchQuery.trim();
  return trimmedQuery
    ? projectIds
        .map((id) => ({
          id: id,
          label: projectsById.get(id)?.project.name || id,
        }))
        .filter((item) => scorer.filter(trimmedQuery, item))
        .map((item) => ({
          id: item.id,
          score: scorer.score(trimmedQuery, item).score,
        }))
        .sort((itemA, itemB) => itemB.score - itemA.score)
        .map((item) => item.id)
    : projectIds;
}
function renderProjectSelectorItems(
  projectIds,
  isProjectSelected,
  handleSelect,
  projectManagementService,
  openSettings
) {
  return projectIds.map((id) => (
    <ProjectSelectorItem
      key={id}
      id={id}
      isSelected={isProjectSelected(id)}
      onSelect={handleSelect}
      projectManagementService={projectManagementService}
      openSettings={openSettings}
    />
  ));
}
function SearchableSubmenu({
  title: title,
  icon: icon,
  triggerTestId: triggerTestId,
  searchPlaceholder: searchPlaceholder,
  searchTestId: searchTestId,
  children: children,
  footer: footer,
}) {
  var [searchQuery, handleSearchQueryChange] = React.useState("");
  return (
    <OverlayMenuSubmenu
      title={title}
      searchQuery={searchQuery}
      onSearchQueryChange={handleSearchQueryChange}
    >
      <OverlayMenuSubmenuTrigger data-testid={triggerTestId}>
        <span className="flex items-center gap-1.5 min-w-0">
          <SymbolIcon
            name={icon}
            size={16}
            className="text-secondary-foreground shrink-0 w-4 h-4"
          />
          <span className="truncate">{title}</span>
        </span>
      </OverlayMenuSubmenuTrigger>
      <DropdownMenuContent
        side="right"
        align="start"
        collisionBoundary="viewport"
        className="border-border w-64 max-w-[80vw]"
      >
        <MenuSearchInput placeholder={searchPlaceholder} data-testid={searchTestId} />
        {footer ? (
          <>
            <FilterableMenuList
              filter={false}
              fade={false}
              freezeHeightOnFilter={false}
              freezeWidthOnFilter={false}
            >
              {children(searchQuery)}
            </FilterableMenuList>
            <MenuSeparator />
            {footer}
          </>
        ) : (
          <div className="max-h-64 overflow-y-auto -mx-1 px-1 flex flex-col gap-px scrollbar-none">
            {children(searchQuery)}
          </div>
        )}
      </DropdownMenuContent>
    </OverlayMenuSubmenu>
  );
}
function renderProjectMenuOption(item, index, isSelected = false) {
  return (
    <DropdownMenuItem
      key={index}
      disabled={item.disabled}
      selected={isSelected || !!item.selected}
      onClick={item.onClick}
    >
      {item.icon}
      <span className="flex items-center gap-1.5 flex-1 min-w-0">
        <span className="truncate min-w-0" title={item.tooltipText ?? item.label}>
          {item.label}
        </span>
        {item.tag && <OptionTagBadge option={item.tag} iconOnly />}
      </span>
    </DropdownMenuItem>
  );
}
function ProjectSelectorDropdown({
  projectManagementService: projectManagementService,
  sidebarDropdownEntrypoints: sidebarDropdownEntrypoints,
  menuSide = "bottom",
}) {
  var featureManager = useFeatureManager(),
    enableStandaloneConversations = featureManager.get("enableStandaloneConversations") ?? false,
    workspaceUri = featureManager.get("currentWorkspace")?.workspaceUri,
    openSettings = useSettingsFeature().useOpenSettings(),
    {
      showPseudoProject: showPseudoProject,
      isPseudoProjectSelected: isPseudoProjectSelected,
      pseudoProjectLabel: pseudoProjectLabel,
      selectPseudoProject: selectPseudoProject,
    } = usePseudoProject(workspaceUri),
    dispatch = useDispatch(),
    logClickEvent = useLogClickEvent(),
    [open, handleOpenChange] = React.useState(false),
    [searchQuery, setSearchQuery] = React.useState(""),
    [visibleCount, setVisibleCount] = React.useState(30);
  if (!(open || (visibleCount === 30 && !searchQuery))) {
    setVisibleCount(30);
    setSearchQuery("");
  }
  var handleSearchQueryChange = React.useCallback((newQuery) => {
      setSearchQuery(newQuery);
      setVisibleCount(30);
    }, []),
    projectsCustomizations = featureManager.get("projectsCustomizations"),
    renameProjectsToWorkspaces = projectsCustomizations?.renameProjectsToWorkspaces ?? false,
    projectsNoun = renameProjectsToWorkspaces ? "workspaces" : "projects",
    projectSearchPlaceholder =
      projectsCustomizations?.projectSearchPlaceholder ??
      (renameProjectsToWorkspaces ? "Search Recent Workspaces" : "Search Projects"),
    {
      listAvailableResources: listAvailableResources,
      connectResourceProvider: connectResourceProvider,
    } = useResourceCallbacks(),
    selectOrCreateCloudProject = useSelectOrCreateCloudProject(projectManagementService),
    startScratchProjectFlow = useStartScratchProjectFlow(),
    openExistingProjectFlow = useOpenExistingProjectFlow(),
    openQuickCitcFlow = useOpenQuickCitcFlow(),
    handleStartExistingFlow = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(false));
      dispatch(setPseudoProjectSelected(false));
      logClickEvent(analyticsEvents.PROJECT_SELECT_EXISTING, "existing_project_button");
      openExistingProjectFlow();
      handleOpenChange(false);
    }, [openExistingProjectFlow, logClickEvent, dispatch]),
    handleStartScratchFlow = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(false));
      dispatch(setPseudoProjectSelected(false));
      logClickEvent(analyticsEvents.PROJECT_SELECT_SCRATCH, "scratch_project_button");
      startScratchProjectFlow();
      handleOpenChange(false);
    }, [startScratchProjectFlow, logClickEvent, dispatch]),
    handleStartQuickCitcSelection = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(false));
      dispatch(setPseudoProjectSelected(false));
      openQuickCitcFlow();
      handleOpenChange(false);
    }, [openQuickCitcFlow, dispatch]),
    startOsFolderPicker = useStartOsFolderPicker(),
    handleStartSshHostProject = useStartSshHostProject(),
    handleStartOsFolderPicker = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(false));
      dispatch(setPseudoProjectSelected(false));
      logClickEvent(analyticsEvents.PROJECT_SELECT_EXISTING, "existing_project_button");
      startOsFolderPicker();
      handleOpenChange(false);
    }, [startOsFolderPicker, logClickEvent, dispatch]),
    setProjectSearchParam2 = useSetProjectSearchParam2(),
    startQuickCogSelection = useStartQuickCogSelection(),
    handleStartCogWorkspace = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(false));
      dispatch(setPseudoProjectSelected(false));
      startQuickCogSelection();
      handleOpenChange(false);
    }, [startQuickCogSelection, dispatch]),
    startQuickAbfsSelection = useStartQuickAbfsSelection(),
    handleStartAbfsWorkspace = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(false));
      dispatch(setPseudoProjectSelected(false));
      startQuickAbfsSelection();
      handleOpenChange(false);
    }, [startQuickAbfsSelection, dispatch]),
    startCloudProject = useStartCloudProject(),
    isCloudEnabled = useStoreState(projectManagementService.cloudEnabledProvider),
    handleStartCloudProject = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(false));
      dispatch(setPseudoProjectSelected(false));
      startCloudProject();
      handleOpenChange(false);
    }, [startCloudProject, dispatch]),
    handleStartMagicWorkspace = React.useCallback(() => {
      dispatch(setMagicWorkspaceSelected(true));
      dispatch(setPseudoProjectSelected(false));
      handleOpenChange(false);
    }, [dispatch]),
    magicWorkspaceVcs = useMagicWorkspaceVcsPref(),
    show = React.useContext(QuickInputBoxContext)?.show,
    abfsWorkspaceUi = featureManager.get("abfsWorkspaceUi") ?? false,
    hideVcsEntrypoints = !(featureManager.get("vcsWorkspaceCreation")?.entrypoints ?? true),
    {
      selection: selection,
      activeProjectId: activeProjectId,
      isMagicWorkspaceSelected: isMagicWorkspaceSelected,
    } = useProjectSelectionState(projectManagementService, isPseudoProjectSelected),
    selectedProjectId =
      isPseudoProjectSelected || isMagicWorkspaceSelected ? undefined : activeProjectId,
    storeState = useStoreState(projectManagementService.projectListStateProvider),
    selector = useSelector(selectLatestProjectTimestamps),
    emptySidecarProjectIds = useEmptySidecarProjectIds(),
    sortedProjectIds = React.useMemo(() => {
      var ids = (storeState?.projectIds ?? []).filter(
        (item) =>
          item !== "outside-of-project" &&
          (item === activeProjectId || !emptySidecarProjectIds.has(item))
      );
      ids.sort((idA, idB) => (selector[idB] || 0) - (selector[idA] || 0));
      if (activeProjectId) {
        let activeIndex = ids.indexOf(activeProjectId);
        if (activeIndex > -1) {
          ids.splice(activeIndex, 1);
          ids.unshift(activeProjectId);
        }
      }
      return ids;
    }, [storeState?.projectIds, activeProjectId, selector, emptySidecarProjectIds]),
    storeState2 = useStoreState(projectManagementService.projectsStateProvider),
    projectsById = React.useMemo(() => {
      var map = new Map();
      for (let projectState of storeState2 ?? []) map.set(projectState.project.id, projectState);
      return map;
    }, [storeState2]),
    filteredProjectIds = React.useMemo(
      () => filterAndSortProjectIds(sortedProjectIds, projectsById, searchQuery),
      [sortedProjectIds, projectsById, searchQuery]
    ),
    currentHost = React.useMemo(() => {
      var hostname = typeof window !== "undefined" ? window.location?.hostname : undefined;
      return hostname && isGoogleRemoteHost(hostname) ? parseRemoteHost(hostname).name : undefined;
    }, []),
    cloudProjectIds = React.useMemo(
      () => sortedProjectIds.filter((item) => projectsById.get(item)?.project?.backendType === 2),
      [sortedProjectIds, projectsById]
    );
  featureManager = React.useMemo(
    () => filteredProjectIds.slice(0, visibleCount),
    [filteredProjectIds, visibleCount]
  );
  var handleScroll = React.useCallback(
      (event) => {
        event = event.currentTarget;
        if (event.scrollTop + event.clientHeight >= event.scrollHeight - 160) {
          setVisibleCount((prevCount) =>
            prevCount < filteredProjectIds.length
              ? Math.min(prevCount + 50, filteredProjectIds.length)
              : prevCount
          );
        }
      },
      [filteredProjectIds.length]
    ),
    { allLocalProjectIds: allLocalProjectIds, additionalMachines: additionalMachines } =
      React.useMemo(() => {
        var allLocalProjectIds = [],
          additionalMachines = new Map();
        for (let projectId of sortedProjectIds) {
          var remoteHost = projectsById.get(projectId);
          if (remoteHost?.project?.backendType === 2) continue;
          if ((remoteHost = getProjectRemoteHost(remoteHost?.project, currentHost))) {
            let hostProjectIds = additionalMachines.get(remoteHost) ?? [];
            hostProjectIds.push(projectId);
            additionalMachines.set(remoteHost, hostProjectIds);
          } else allLocalProjectIds.push(projectId);
        }
        additionalMachines = Array.from(additionalMachines.entries()).map(([host, projectIds]) => ({
          host: host,
          projectIds: projectIds,
        }));
        return {
          allLocalProjectIds: allLocalProjectIds,
          additionalMachines: additionalMachines,
        };
      }, [sortedProjectIds, projectsById, currentHost]),
    recentProjectIds = React.useMemo(
      () => (searchQuery.trim() ? [] : sortedProjectIds.slice(0, 3)),
      [searchQuery, sortedProjectIds]
    ),
    showSearchInput = !!isCloudEnabled && (cloudProjectIds.length > 0 || !!listAvailableResources),
    showRemoteSubmenu = !searchQuery.trim() && showSearchInput,
    showLocalSubmenu = !searchQuery.trim() && allLocalProjectIds.length > 0;
  showSearchInput = sortedProjectIds.length > 6 || (sortedProjectIds.length > 0 && showSearchInput);
  var keybindingLabel = useKeybindingLabel("toggleProjectSelector"),
    id = React.useId();
  useCommandHandler(
    projectsCustomizations?.hideWorkspaceSelector ? undefined : "toggleProjectSelector",
    () => {
      handleOpenChange((prevOpen) => !prevOpen);
    }
  );
  var magicWorkspaceEnabled =
      (projectsCustomizations?.magicWorkspaceEnabled ?? false) || enableStandaloneConversations,
    magicWorkspaceEnabled2 =
      (projectsCustomizations?.magicWorkspaceEnabled ?? false) && !enableStandaloneConversations,
    db = React.useCallback(() => {
      if (projectsCustomizations?.magicWorkspaceEnabled) {
        handleStartMagicWorkspace();
      } else {
        dispatch(setMagicWorkspaceSelected(false));
        dispatch(setPseudoProjectSelected(false));
        setProjectSearchParam2("outside-of-project");
        handleOpenChange(false);
      }
    }, [
      projectsCustomizations?.magicWorkspaceEnabled,
      handleStartMagicWorkspace,
      dispatch,
      setProjectSearchParam2,
    ]),
    handleSelect = React.useCallback(
      async (targetProjectId) => {
        if (targetProjectId === selectedProjectId && magicWorkspaceEnabled) {
          db();
        } else {
          dispatch(setMagicWorkspaceSelected(false));
          dispatch(setPseudoProjectSelected(false));
          if (targetProjectId && targetProjectId !== "outside-of-project") {
            dispatch(setLastSelectedProject(targetProjectId));
          }
          setProjectSearchParam2(targetProjectId);
          handleOpenChange(false);
          if (
            projectManagementService &&
            targetProjectId &&
            targetProjectId !== "outside-of-project"
          ) {
            await projectManagementService.enrichProject(targetProjectId);
          }
        }
      },
      [
        selectedProjectId,
        magicWorkspaceEnabled,
        db,
        dispatch,
        setProjectSearchParam2,
        projectManagementService,
      ]
    ),
    handleSelectRepo = React.useCallback(
      (repo) => {
        var resourceId = repo.resourceId || repo.displayName;
        handleOpenChange(false);
        selectOrCreateCloudProject({
          githubRepos: [
            {
              slug: resourceId,
              defaultBranch: repo.defaultBranch,
            },
          ],
          displayName: repo.displayName,
          url: repo.url,
          iconUrl: repo.iconUrl,
        });
      },
      [selectOrCreateCloudProject]
    ),
    dropdownEntrypoints = React.useMemo(() => {
      if (!sidebarDropdownEntrypoints) return [];
      var allEntrypoints = sidebarDropdownEntrypoints({
        handleStartExistingFlow: handleStartExistingFlow,
        handleStartScratchFlow: handleStartScratchFlow,
        handleStartQuickCitcSelection: handleStartQuickCitcSelection,
        handleStartMagicWorkspace: handleStartMagicWorkspace,
        handleStartOsFolderPicker: handleStartOsFolderPicker,
        handleStartCogWorkspace: handleStartCogWorkspace,
        handleStartAbfsWorkspace: abfsWorkspaceUi ? handleStartAbfsWorkspace : undefined,
        handleStartCloudProject: handleStartCloudProject,
        isCloudEnabled: isCloudEnabled,
        handleStartSshHostProject: handleStartSshHostProject,
        isMagicWorkspaceSelected: isMagicWorkspaceSelected,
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
      abfsWorkspaceUi,
      isCloudEnabled,
      handleStartSshHostProject,
      isMagicWorkspaceSelected,
      magicWorkspaceVcs,
      show,
      hideVcsEntrypoints,
    ]),
    magicWorkspaceEntrypoints = React.useMemo(
      () => dropdownEntrypoints.filter((item) => item.type === "MAGIC_WORKSPACE"),
      [dropdownEntrypoints]
    ),
    sshHostEntrypoint = React.useMemo(
      () => dropdownEntrypoints.find((item) => item.type === "SSH_HOST"),
      [dropdownEntrypoints]
    ),
    showSshHostSubmenu = !searchQuery.trim() && sshHostEntrypoint !== undefined,
    hasSubmenus =
      showLocalSubmenu || additionalMachines.length > 0 || showRemoteSubmenu || showSshHostSubmenu,
    otherEntrypoints = React.useMemo(
      () =>
        dropdownEntrypoints.filter(
          (item) => item.type !== "MAGIC_WORKSPACE" && item.type !== "SSH_HOST"
        ),
      [dropdownEntrypoints]
    ),
    handleClick = React.useCallback(() => {
      if (selection === "pseudoProject" && magicWorkspaceEnabled) {
        db();
      } else {
        selectPseudoProject();
        handleOpenChange(false);
      }
    }, [selection, magicWorkspaceEnabled, db, selectPseudoProject]),
    name = projectManagementService.getProjectStateProvider(activeProjectId),
    storeState3 = useStoreState(name);
  name =
    selection === "project" &&
    (isRemoteAicodeProject(storeState3) ||
      isRemoteEnterpriseProject(storeState3) ||
      storeState3?.project?.backendType === 2)
      ? "cloud"
      : "folder";
  var projectBadge = useProjectBadge(selection === "project" ? storeState3?.project : undefined),
    isGoogle3 =
      isMagicWorkspaceSelected || isPseudoProjectSelected
        ? []
        : getRemoteGithubRepos(storeState3?.project),
    selectedGitHubRepo = isGoogle3.length === 1 ? isGoogle3[0].slug : undefined;
  isGoogle3 = selection === "project" && isGoogle3Project(storeState3);
  var defaultLabel = renameProjectsToWorkspaces ? "Select Workspace" : "Select Project",
    triggerLabel = (() => {
      switch (selection) {
        case "magicWorkspace":
          return "New Workspace";
        case "pseudoProject":
          return pseudoProjectLabel ?? defaultLabel;
        case "standalone":
          return "No Project";
        case "project":
          return storeState3?.project?.name ?? defaultLabel;
        case "none":
          return defaultLabel;
      }
    })(),
    hasNoSelection = selection === "none",
    { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
    isTouchInput = useIsTouchInput(),
    getFinalFocus = React.useCallback(
      () => getLexicalEditor()?.getRootElement() ?? true,
      [getLexicalEditor]
    );
  if (projectsCustomizations?.hideWorkspaceSelector) return null;
  var isProjectSelected = (candidateId) => candidateId === selectedProjectId;
  return (
    <div className="flex items-center gap-0.5 min-w-0">
      <DropdownMenu
        open={open}
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
        onOpenChange={handleOpenChange}
      >
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="custom"
            data-testid="project-selector-trigger"
            data-tooltip-id={id}
            aria-label={`Select project, current: ${triggerLabel}${projectBadge ? ` (${projectBadge.tooltip})` : ""}`}
            className={joinClassNames(
              "py-1 text-base rounded-full gap-1 pl-2 pr-1.5 max-w-[300px] w-fit min-w-0 select-none font-normal",
              hasNoSelection ? "text-secondary-foreground" : "text-foreground hover:text-foreground"
            )}
          >
            {selection === "magicWorkspace" ? (
              <SparklesIcon size={14} className="text-secondary-foreground shrink-0" />
            ) : isGoogle3 ? (
              <SymbolIcon name="warning" size={16} className="text-warning-foreground shrink-0" />
            ) : (
              (selection === "pseudoProject" || selection === "project") && (
                <span className="relative inline-flex shrink-0">
                  {React.createElement(SymbolIcon, {
                    name: name,
                    size: 16,
                    className: "shrink-0 w-4 h-4",
                    ["data-project-icon"]: name,
                  })}
                  {projectBadge &&
                    React.createElement(IconCornerBadge, {
                      icon: projectBadge.icon,
                      "data-testid": "project-selector-trigger-badge",
                      ["data-badge-icon"]: projectBadge.icon,
                    })}
                </span>
              )
            )}
            <span className="truncate flex-1 min-w-0">{triggerLabel}</span>
            <SymbolIcon name="keyboard_arrow_down" size={14} className="shrink-0 -ml-0.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="border-border w-[220px] max-w-[80vw] translate-x-0.5"
          side={menuSide}
          align="start"
          finalFocus={isTouchInput ? getFinalFocus : undefined}
        >
          {showSearchInput && (
            <MenuSearchInput
              data-testid="project-selector-search"
              placeholder={projectSearchPlaceholder}
              containerClassName="mb-1"
            />
          )}
          <FilterableMenuList
            data-testid="project-selector-list"
            filter={false}
            fade={false}
            onScroll={handleScroll}
          >
            {magicWorkspaceEnabled2 && (
              <DropdownMenuItem
                data-testid="project-selector-new-workspace"
                selected={selection === "magicWorkspace"}
                onClick={handleStartMagicWorkspace}
              >
                <SparklesIcon size={16} className="text-secondary-foreground shrink-0" />
                <span className="flex items-center gap-1.5 flex-1 min-w-0">
                  <span
                    className="truncate min-w-0"
                    title={getMagicWorkspaceTooltip(magicWorkspaceVcs)}
                  >
                    New Workspace
                  </span>
                  <OptionTagBadge option={tag} iconOnly />
                </span>
              </DropdownMenuItem>
            )}
            {showPseudoProject && (
              <DropdownMenuItem
                data-testid="project-selector-item"
                data-project-name={pseudoProjectLabel ?? workspaceUri}
                data-pseudo-project="true"
                selected={selection === "pseudoProject"}
                className="group"
                onClick={handleClick}
              >
                <SymbolIcon name="folder" size={16} className="shrink-0 w-4 h-4" />
                <span
                  className="truncate flex-1 min-w-0"
                  title={pseudoProjectLabel ?? workspaceUri ?? undefined}
                >
                  {pseudoProjectLabel ?? workspaceUri}
                </span>
              </DropdownMenuItem>
            )}
            {sortedProjectIds.length !== 0 ||
            showPseudoProject ||
            showRemoteSubmenu ||
            showSshHostSubmenu ? (
              filteredProjectIds.length === 0 && searchQuery.trim() ? (
                <div className="text-sm px-2 py-2 text-muted-foreground">
                  {"No matching "}
                  {projectsNoun}
                </div>
              ) : searchQuery.trim() ? (
                featureManager.map((id) => (
                  <ProjectSelectorItem
                    key={id}
                    id={id}
                    isSelected={id === selectedProjectId}
                    onSelect={handleSelect}
                    projectManagementService={projectManagementService}
                    openSettings={openSettings}
                  />
                ))
              ) : (
                <>
                  {recentProjectIds.length > 0 && (
                    <DropdownMenuGroup>
                      <OverlayMenuGroupLabel>Recent</OverlayMenuGroupLabel>
                      {recentProjectIds.map((id) => (
                        <ProjectSelectorItem
                          key={`recent-${id}`}
                          id={id}
                          isSelected={id === selectedProjectId}
                          onSelect={handleSelect}
                          projectManagementService={projectManagementService}
                          openSettings={openSettings}
                        />
                      ))}
                    </DropdownMenuGroup>
                  )}
                  {hasSubmenus && (
                    <>
                      {recentProjectIds.length > 0 && <MenuSeparator />}
                      <DropdownMenuGroup>
                        {showLocalSubmenu && (
                          <SearchableSubmenu
                            title="This Computer"
                            icon="monitor"
                            triggerTestId="project-selector-this-machine-trigger"
                            searchTestId="project-selector-this-machine-search"
                            searchPlaceholder={
                              renameProjectsToWorkspaces
                                ? "Search Workspaces\u2026"
                                : "Search Projects\u2026"
                            }
                          >
                            {(localSubmenuQuery) => {
                              localSubmenuQuery = filterAndSortProjectIds(
                                allLocalProjectIds,
                                projectsById,
                                localSubmenuQuery
                              );
                              return localSubmenuQuery.length === 0 ? (
                                <div className="text-sm px-2 py-2 text-muted-foreground">
                                  {"No matching "}
                                  {projectsNoun}
                                </div>
                              ) : (
                                renderProjectSelectorItems(
                                  localSubmenuQuery,
                                  isProjectSelected,
                                  handleSelect,
                                  projectManagementService,
                                  openSettings
                                )
                              );
                            }}
                          </SearchableSubmenu>
                        )}
                        {additionalMachines.map(({ host: host, projectIds: projectIds }) => (
                          <SearchableSubmenu
                            key={host}
                            title={host}
                            icon="terminal"
                            triggerTestId={`project-selector-machine-trigger-${host}`}
                            searchTestId={`project-selector-machine-search-${host}`}
                            searchPlaceholder={
                              renameProjectsToWorkspaces
                                ? "Search Workspaces\u2026"
                                : "Search Projects\u2026"
                            }
                          >
                            {(hostSubmenuQuery) => {
                              hostSubmenuQuery = filterAndSortProjectIds(
                                projectIds,
                                projectsById,
                                hostSubmenuQuery
                              );
                              return hostSubmenuQuery.length === 0 ? (
                                <div className="text-sm px-2 py-2 text-muted-foreground">
                                  {"No matching "}
                                  {projectsNoun}
                                </div>
                              ) : (
                                renderProjectSelectorItems(
                                  hostSubmenuQuery,
                                  isProjectSelected,
                                  handleSelect,
                                  projectManagementService,
                                  openSettings
                                )
                              );
                            }}
                          </SearchableSubmenu>
                        ))}
                        {showRemoteSubmenu && (
                          <SearchableSubmenu
                            title="Remote"
                            icon="cloud"
                            triggerTestId="project-selector-cloud-trigger"
                            searchTestId="project-selector-cloud-search"
                            searchPlaceholder={"Search Remote\u2026"}
                          >
                            {(searchQuery) => {
                              var filteredCloudProjectIds = filterAndSortProjectIds(
                                  cloudProjectIds,
                                  projectsById,
                                  searchQuery
                                ),
                                canListResources = !!listAvailableResources;
                              return (
                                <>
                                  {filteredCloudProjectIds.length > 0 && (
                                    <DropdownMenuGroup>
                                      {canListResources && (
                                        <OverlayMenuGroupLabel>
                                          Remote Projects
                                        </OverlayMenuGroupLabel>
                                      )}
                                      {renderProjectSelectorItems(
                                        filteredCloudProjectIds,
                                        isProjectSelected,
                                        handleSelect,
                                        projectManagementService,
                                        openSettings
                                      )}
                                    </DropdownMenuGroup>
                                  )}
                                  {canListResources ? (
                                    <GitHubRepoSelectorGroup
                                      listAvailableResources={listAvailableResources}
                                      connectResourceProvider={connectResourceProvider}
                                      selectedGitHubRepo={selectedGitHubRepo}
                                      onSelectRepo={handleSelectRepo}
                                      searchQuery={searchQuery}
                                      hasCloudProjects={filteredCloudProjectIds.length > 0}
                                    />
                                  ) : (
                                    filteredCloudProjectIds.length === 0 && (
                                      <div className="text-sm px-2 py-2 text-muted-foreground">
                                        {searchQuery.trim()
                                          ? `No matching ${projectsNoun}`
                                          : `No remote ${projectsNoun}`}
                                      </div>
                                    )
                                  )}
                                </>
                              );
                            }}
                          </SearchableSubmenu>
                        )}
                        {showSshHostSubmenu && sshHostEntrypoint && (
                          <SearchableSubmenu
                            title="SSH Host"
                            icon="terminal"
                            triggerTestId="project-selector-ssh-host-trigger"
                            searchTestId="project-selector-ssh-host-search"
                            searchPlaceholder={"Search Hosts\u2026"}
                            footer={
                              <DropdownMenuItem
                                data-testid="project-selector-connect-ssh-host"
                                onClick={sshHostEntrypoint.onClick}
                              >
                                <SymbolIcon
                                  name="add"
                                  size={16}
                                  className="text-secondary-foreground shrink-0 w-4 h-4"
                                />
                                <span
                                  className="truncate flex-1 min-w-0"
                                  title={sshHostEntrypoint.tooltipText}
                                >
                                  {"Connect to SSH Host\u2026"}
                                </span>
                              </DropdownMenuItem>
                            }
                          >
                            {(query) => <SshHostSubmenuList query={query} />}
                          </SearchableSubmenu>
                        )}
                      </DropdownMenuGroup>
                    </>
                  )}
                </>
              )
            ) : (
              <div className="text-sm px-2 py-2 text-muted-foreground">
                {"No "}
                {projectsNoun}
                {" found"}
              </div>
            )}
          </FilterableMenuList>
          {enableStandaloneConversations && (
            <>
              {(magicWorkspaceEntrypoints.length > 0 || otherEntrypoints.length > 0) && (
                <>
                  <MenuSeparator />
                  <DropdownMenuGroup>
                    {magicWorkspaceEntrypoints.map((item, index) =>
                      renderProjectMenuOption(
                        item,
                        index,
                        !!(isMagicWorkspaceSelected || (item.selects && item.selects === selection))
                      )
                    )}
                    {otherEntrypoints.length > 0 &&
                      (renameProjectsToWorkspaces ? (
                        <OverlayMenuSubmenu title="Create Project">
                          <OverlayMenuSubmenuTrigger data-testid="project-selector-create-project-trigger">
                            <span className="flex items-center gap-1.5 min-w-0">
                              <FolderPlusIcon
                                size={16}
                                className="text-secondary-foreground shrink-0"
                              />
                              <span className="truncate">Create Project</span>
                            </span>
                          </OverlayMenuSubmenuTrigger>
                          <DropdownMenuContent
                            side="right"
                            align="start"
                            collisionBoundary="viewport"
                            className="border-border w-max min-w-[200px] max-w-[80vw]"
                          >
                            {otherEntrypoints.map((item, index) =>
                              renderProjectMenuOption(item, index)
                            )}
                          </DropdownMenuContent>
                        </OverlayMenuSubmenu>
                      ) : (
                        otherEntrypoints.map((item, index) => renderProjectMenuOption(item, index))
                      ))}
                  </DropdownMenuGroup>
                </>
              )}
              <MenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  selected={selection === "standalone"}
                  action={{
                    icon: <SymbolIcon name="settings" size={14} />,
                    label: "Project Settings",
                    position: "right",
                    showOnHover: true,
                    onClick: () => {
                      openSettings({
                        targetProjectId: "outside-of-project",
                      });
                    },
                  }}
                  onClick={() => handleSelect("outside-of-project")}
                >
                  <SymbolIcon
                    name="folder_off"
                    size={16}
                    className="text-secondary-foreground shrink-0 w-4 h-4"
                  />
                  <span className="truncate flex-grow min-w-0">No Project</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <CompactTooltipBaseUi id={id} place="top">
        {isGoogle3 ? (
          <div className="text-sm max-w-[220px]">
            Google3 projects are being deprecated. Select a CitC workspace instead.
          </div>
        ) : selection === "magicWorkspace" ? (
          <div className="text-sm">
            {getMagicWorkspaceTooltip(magicWorkspaceVcs)}
            <div>Change VCS in General settings, under Advanced</div>
          </div>
        ) : (
          <div className="text-sm">
            <span>Select Project</span>
            {keybindingLabel && <span className="ml-1 opacity-50">{keybindingLabel}</span>}
            {projectBadge && <div>{projectBadge.tooltip}</div>}
          </div>
        )}
      </CompactTooltipBaseUi>
    </div>
  );
}
function useLocalProjectCloneActions(projectManagementService) {
  var dispatch = useDispatch(),
    store = useStore(),
    featureManager = useFeatureManager(),
    quickInputHelpers = useQuickInputHelpers(),
    setProjectSearchParam2 = useSetProjectSearchParam2(),
    showNotification = useShowNotification(),
    recordError = useRecordError(),
    getEffectiveProjectId = useGetEffectiveProjectId(),
    getActiveCascadeId = useGetActiveCascadeId(),
    getFocusedCascadeId = useGetFocusedCascadeId(),
    getIsHomeOpen = useGetIsHomeOpen(),
    ref = React.useRef(false),
    cloningProjectId = useSelector((state) => state.newConvoResourceSelector.cloningProjectId),
    addFolderFeature = featureManager
      .get("addWorkspaceFeatures")
      ?.find((item) => item.id === "add-folder"),
    selectProject = React.useCallback(
      (projectId) => {
        dispatch(setMagicWorkspaceSelected(false));
        dispatch(setPseudoProjectSelected(false));
        dispatch(setLastSelectedProject(projectId));
        setProjectSearchParam2(projectId);
      },
      [dispatch, setProjectSearchParam2]
    ),
    eventCallback = useEventCallback((expectedProjectId) => {
      if ((!getIsHomeOpen() && getFocusedCascadeId() !== "_new") || getActiveCascadeId())
        return false;
      var {
        isMagicWorkspaceSelected: isMagicWorkspaceSelected,
        isPseudoProjectSelected: isPseudoProjectSelected,
      } = store.getState().newConvoResourceSelector;
      if (isMagicWorkspaceSelected || isPseudoProjectSelected) return false;
      var effectiveProjectId = getEffectiveProjectId();
      return (effectiveProjectId ? effectiveProjectId : undefined) === expectedProjectId;
    }),
    activateLocalProject = React.useCallback(
      async (projectState, shouldSelect) => {
        let id = projectState.project.id;
        if (projectState.project.archived)
          try {
            await projectManagementService.updateProject(
              create(ProjectSchema, {
                ...projectState.project,
                archived: false,
              })
            );
          } catch (error) {
            recordError(uiErrorIds.PROJECT_SETTINGS_SAVE_FAILED, error);
            showNotification({
              title: "Failed to unarchive local project",
              message: stripErrorId(formatErrorMessage(error)).trim() || "Unknown error",
              tag: "clone-cloud-project-error",
            });
            return;
          }
        if (shouldSelect()) {
          selectProject(id);
        }
        try {
          await projectManagementService.enrichProject(id);
        } catch (error) {
          undefined;
          recordError(uiErrorIds.FETCH_ASYNC_DATA_FAILED, error);
        }
      },
      [projectManagementService, selectProject, recordError, showNotification]
    ),
    selectExistingLocalProject = React.useCallback(
      async (existingProjectState) => {
        let effectiveProjectId = getEffectiveProjectId(),
          initialProjectId = effectiveProjectId ? effectiveProjectId : undefined;
        await activateLocalProject(existingProjectState, () => eventCallback(initialProjectId));
      },
      [getEffectiveProjectId, activateLocalProject, eventCallback]
    ),
    cloneCloudProjectLocally = React.useCallback(
      async ({
        cloudProjectId: cloudProjectId,
        cloudProjectName: cloudProjectName,
        githubRepos: githubRepos,
      }) => {
        if (
          !ref.current &&
          store.getState().newConvoResourceSelector.cloningProjectId === undefined &&
          addFolderFeature &&
          githubRepos.length !== 0
        ) {
          ref.current = true;
          var didSetCloningProjectId = false,
            clonedFolderUris = [];
          try {
            var clonedRepos = await addFolderFeature.addWorkspace(quickInputHelpers);
            if (
              clonedRepos?.workspaceUri &&
              ((ref.current = false),
              store.getState().newConvoResourceSelector.cloningProjectId === undefined)
            ) {
              dispatch(setCloningProjectId(cloudProjectId));
              didSetCloningProjectId = true;
              var workspaceUri = clonedRepos.workspaceUri;
              clonedRepos = [];
              for (let repo of githubRepos) {
                let clonedFolderPath = await projectManagementService.cloneGitHubRepo({
                  repoSlug: repo.slug,
                  parentDirUri: workspaceUri,
                });
                if (!clonedFolderPath) throw Error("Clone did not return a valid folder path.");
                let folderUri = normalizeUri2(clonedFolderPath);
                clonedFolderUris.push(folderUri);
                clonedRepos.push({
                  repo: repo,
                  folderUri: folderUri,
                });
              }
              var folderResources = clonedRepos.map(({ folderUri: folderUri }) => ({
                  resource: {
                    type: 1,
                    uri: folderUri,
                  },
                })),
                localProjects = (
                  projectManagementService.projectsStateProvider.getState() ?? []
                ).filter((item) => item.project?.backendType !== 2),
                duplicateProject = findDuplicateProject(
                  localProjects,
                  folderResources,
                  featureManager.get("projectWizardDuplicateIcon") ?? "info"
                );
              if (duplicateProject)
                await activateLocalProject(duplicateProject.project, () =>
                  eventCallback(cloudProjectId)
                );
              else {
                var baseProjectName =
                  (githubRepos.length === 1 ? undefined : cloudProjectName?.trim()) ||
                  deriveDefaultProjectName(folderResources) ||
                  githubRepos[0].slug.split("/").pop() ||
                  githubRepos[0].slug;
                cloudProjectName = baseProjectName;
                for (
                  githubRepos = 2;
                  hasDuplicateProjectName(localProjects, cloudProjectName);
                  githubRepos++
                )
                  cloudProjectName = `${baseProjectName} (${githubRepos})`;
                var resources = clonedRepos.map(({ repo: repo, folderUri: folderUri }) =>
                    create(ResourceSchema, {
                      type: {
                        case: "gitFolder",
                        value: create(GitFolderSchema, {
                          folderUri: folderUri,
                          defaultBranch: repo.defaultBranch || "",
                        }),
                      },
                    })
                  ),
                  newProjectId = generateUuid(),
                  projectProto = createProjectProto(
                    cloudProjectName,
                    newProjectId,
                    resources,
                    false
                  );
                await projectManagementService.createProject(projectProto);
                projectManagementService.addPlaceholderProject(projectProto);
                if (eventCallback(cloudProjectId)) {
                  selectProject(newProjectId);
                }
              }
            }
          } catch (error) {
            recordError(uiErrorIds.PROJECT_CREATE_FAILED, error);
            let errorMessage = stripErrorId(formatErrorMessage(error)).trim() || "Unknown error";
            showNotification({
              title: "Failed to clone project locally",
              message: `${errorMessage}${clonedFolderUris.length > 0 ? ` (${clonedFolderUris.length} ${clonedFolderUris.length === 1 ? "folder was" : "folders were"} cloned before the failure)` : ""}`,
              tag: "clone-cloud-project-error",
            });
          } finally {
            ref.current = false;
            if (clonedFolderUris.length > 0) {
              dispatch(invalidateRepoInfoTags(clonedFolderUris));
            }
            if (didSetCloningProjectId) {
              dispatch(setCloningProjectId(undefined));
            }
          }
        }
      },
      [
        store,
        addFolderFeature,
        quickInputHelpers,
        projectManagementService,
        dispatch,
        featureManager,
        activateLocalProject,
        eventCallback,
        selectProject,
        recordError,
        showNotification,
      ]
    );
  return {
    canCloneLocally: !!addFolderFeature,
    cloningProjectId: cloningProjectId,
    selectExistingLocalProject: selectExistingLocalProject,
    cloneCloudProjectLocally: cloneCloudProjectLocally,
  };
}
function ProjectAndLocationSelector({
  projectManagementService: projectManagementService,
  sidebarDropdownEntrypoints: sidebarDropdownEntrypoints,
  menuSide: menuSide,
  afterProjectContent: afterProjectContent,
  locationAtEnd = false,
}) {
  var handleSelectLocal = useFeatureManager(),
    showLocationSelector = handleSelectLocal.get("projectsCustomizations"),
    isPseudoProjectSelected = handleSelectLocal.get("currentWorkspace")?.workspaceUri;
  ({ isPseudoProjectSelected: isPseudoProjectSelected } =
    usePseudoProject(isPseudoProjectSelected));
  var isMagicWorkspaceSelected = useIsMagicWorkspaceSelected(),
    handleSelectCloud = useCurrentProjectId(),
    localMachine = handleSelectCloud === "outside-of-project",
    cloudProjectId =
      localMachine || isPseudoProjectSelected || isMagicWorkspaceSelected || !handleSelectCloud
        ? ""
        : handleSelectCloud,
    storeState = useStoreState(projectManagementService.cloudEnabledProvider),
    storeState2 = useStoreState(projectManagementService.projectsStateProvider);
  handleSelectCloud = React.useMemo(
    () =>
      cloudProjectId ? projectManagementService.getProjectStateProvider(cloudProjectId) : undefined,
    [projectManagementService, cloudProjectId]
  );
  var observableState = useObservableState(handleSelectCloud),
    isCloudProject =
      !isPseudoProjectSelected &&
      !isMagicWorkspaceSelected &&
      observableState?.project?.backendType === 2;
  handleSelectCloud = useSelector(
    (state) => state.newConvoResourceSelector?.selectedEnvironmentByProject
  );
  var isOutsideOfProject = localMachine && !isMagicWorkspaceSelected && !isPseudoProjectSelected,
    isOutsideCloudSelected =
      isOutsideOfProject && handleSelectCloud?.["outside-of-project"]?.type === "cloud",
    isCloudLocation = isCloudProject || isOutsideCloudSelected;
  isPseudoProjectSelected = React.useMemo(() => {
    if (!storeState) return [];
    if (!isCloudProject) return getProjectFolderUris(observableState?.project);
    var folderUris = [];
    for (let projectState of storeState2 ?? []) {
      if (projectState.project.backendType !== 2)
        folderUris.push(...getProjectFolderUris(projectState.project));
    }
    return folderUris;
  }, [storeState, isCloudProject, observableState, storeState2]);
  var { repoInfos: repoInfos, isFetching: isFetching } = useRepoInfos(isPseudoProjectSelected, {
      enabled: !!storeState && isPseudoProjectSelected.length > 0,
    }),
    selector = useSelector(selectLatestProjectTimestamps),
    githubRepos = React.useMemo(
      () =>
        isCloudProject
          ? getRemoteGithubRepos(observableState?.project)
          : getProjectGithubRepos(observableState?.project, repoInfos),
      [isCloudProject, observableState?.project, repoInfos]
    ),
    matchedLocalProject = React.useMemo(
      () =>
        isCloudProject && githubRepos.length > 0
          ? findBestProjectForRepo(storeState2, githubRepos, 1, repoInfos, selector)
          : undefined,
      [isCloudProject, storeState2, githubRepos, repoInfos, selector]
    );
  isPseudoProjectSelected = React.useMemo(
    () =>
      !isCloudProject &&
      !isOutsideOfProject &&
      githubRepos.length > 0 &&
      hasNonGithubProjectResources(observableState?.project, repoInfos)
        ? "Only GitHub repos are included in Remote"
        : undefined,
    [isCloudProject, isOutsideOfProject, githubRepos.length, observableState?.project, repoInfos]
  );
  isMagicWorkspaceSelected = handleSelectCloud?.["outside-of-project"];
  var selectedEnvironmentId =
    isMagicWorkspaceSelected?.type === "cloud" ? isMagicWorkspaceSelected.environmentId : undefined;
  isMagicWorkspaceSelected = React.useMemo(
    () =>
      isCloudLocation
        ? {
            kind: "cloud",
            environmentId: selectedEnvironmentId || "default",
          }
        : {
            kind: "local",
          },
    [isCloudLocation, selectedEnvironmentId]
  );
  localMachine = React.useMemo(() => {
    var hostname = typeof window !== "undefined" ? window.location?.hostname : undefined;
    return hostname && isGoogleRemoteHost(hostname) ? parseRemoteHost(hostname) : {};
  }, []);
  var dispatch = useDispatch(),
    recordError = useRecordError(),
    listEnvironments = React.useContext(AgentServiceContext)?.listEnvironments,
    [remoteEnvironments, setRemoteEnvironments] = React.useState([]),
    [environmentsLoaded, setEnvironmentsLoaded] = React.useState(false),
    shouldLoadEnvironments =
      handleSelectLocal.runtimeEnvironment?.userCohort !== "external" &&
      isOutsideOfProject &&
      !isCloudProject &&
      githubRepos.length === 0;
  React.useEffect(() => {
    if (storeState && shouldLoadEnvironments && listEnvironments) {
      var cancelled = false;
      listEnvironments({
        backend: 2,
      })
        .then((result) => {
          if (!cancelled) {
            setRemoteEnvironments(result.environments ?? []);
            setEnvironmentsLoaded(true);
          }
        })
        .catch((error) => {
          if (!cancelled) {
            setRemoteEnvironments([]);
            setEnvironmentsLoaded(true);
            recordError(uiErrorIds.FETCH_ASYNC_DATA_FAILED, error);
          }
        });
      return () => {
        cancelled = true;
      };
    }
    setRemoteEnvironments([]);
    setEnvironmentsLoaded(false);
  }, [storeState, shouldLoadEnvironments, listEnvironments, recordError]);
  var environments = React.useMemo(() => {
    var envOptions = [DEFAULT_REMOTE_ENVIRONMENT];
    if (
      typeof shouldLoadEnvironments === "boolean"
        ? shouldLoadEnvironments
        : (shouldLoadEnvironments?.includeCapsules ?? true)
    )
      for (let env of remoteEnvironments)
        if (env.provider.case === "capsule") {
          let value = env.provider.value;
          if (value.capsuleId) {
            envOptions.push({
              id: "capsule:" + value.capsuleId,
              name: value.capsuleId,
              kindLabel: "Capsule",
              status:
                env.connectionState === 2
                  ? "online"
                  : env.connectionState === 1
                    ? "starting"
                    : env.connectionState === 3
                      ? "offline"
                      : undefined,
            });
          }
        }
    return envOptions;
  }, [remoteEnvironments, shouldLoadEnvironments]);
  React.useEffect(() => {
    if (
      environmentsLoaded &&
      isOutsideCloudSelected &&
      selectedEnvironmentId &&
      selectedEnvironmentId !== "default"
    ) {
      if (!environments.some((item) => item.id === selectedEnvironmentId)) {
        dispatch(
          setSelectedEnvironment({
            projectId: "outside-of-project",
            selectedEnvironment: {
              type: "cloud",
              environmentId: "default",
            },
          })
        );
      }
    }
  }, [environmentsLoaded, isOutsideCloudSelected, selectedEnvironmentId, environments, dispatch]);
  var selectOrCreateCloudProject = useSelectOrCreateCloudProject(projectManagementService),
    {
      canCloneLocally: canCloneLocally,
      cloningProjectId: cloningProjectId,
      selectExistingLocalProject: selectExistingLocalProject,
      cloneCloudProjectLocally: cloneCloudProjectLocally,
    } = useLocalProjectCloneActions(projectManagementService);
  handleSelectLocal =
    isCloudProject && githubRepos.length > 0 && repoInfos === undefined && isFetching;
  var localCloneStatus;
  if (isCloudProject) {
    localCloneStatus = matchedLocalProject
      ? "matched"
      : cloningProjectId && cloningProjectId === cloudProjectId
        ? "cloningThis"
        : handleSelectLocal
          ? "checking"
          : canCloneLocally && githubRepos.length !== 0
            ? cloningProjectId
              ? "cloningOther"
              : "cloneable"
            : "unavailable";
  }
  handleSelectLocal = React.useCallback(() => {
    if (isOutsideOfProject)
      dispatch(
        setSelectedEnvironment({
          projectId: "outside-of-project",
          selectedEnvironment: {
            type: "sot",
          },
        })
      );
    else
      switch (localCloneStatus) {
        case "matched":
          if (matchedLocalProject) selectExistingLocalProject(matchedLocalProject);
          break;
        case "cloneable":
          if (cloudProjectId)
            cloneCloudProjectLocally({
              cloudProjectId: cloudProjectId,
              cloudProjectName: observableState?.project?.name,
              githubRepos: githubRepos,
            });
      }
  }, [
    isOutsideOfProject,
    dispatch,
    localCloneStatus,
    matchedLocalProject,
    selectExistingLocalProject,
    cloudProjectId,
    cloneCloudProjectLocally,
    observableState?.project?.name,
    githubRepos,
  ]);
  handleSelectCloud = React.useCallback(
    (environmentId) => {
      if (isOutsideOfProject) {
        dispatch(
          setSelectedEnvironment({
            projectId: "outside-of-project",
            selectedEnvironment: {
              type: "cloud",
              environmentId: environmentId,
            },
          })
        );
      } else {
        if (!isCloudProject && githubRepos.length > 0) {
          selectOrCreateCloudProject({
            githubRepos: githubRepos,
            displayName: observableState?.project?.name,
          });
        }
      }
    },
    [
      isOutsideOfProject,
      dispatch,
      isCloudProject,
      githubRepos,
      selectOrCreateCloudProject,
      observableState?.project?.name,
    ]
  );
  showLocationSelector =
    !!storeState &&
    !showLocationSelector?.hideWorkspaceSelector &&
    (isCloudProject || isOutsideOfProject || githubRepos.length > 0);
  switch (localCloneStatus) {
    case "matched":
      var localDescription = matchedLocalProject
        ? `Uses your local clone, ${matchedLocalProject.project.name}`
        : undefined;
      break;
    case "checking":
      var localUnavailableReason = "Checking for a local clone";
      break;
    case "unavailable":
      localUnavailableReason = "Not cloned locally";
      break;
    case "cloningThis":
      var busyLabel = (localUnavailableReason = "Cloning locally\u2026");
      break;
    case "cloningOther":
      localUnavailableReason = "Cloning in progress\u2026";
      break;
    case "cloneable":
      localDescription = "Clone to a local folder";
  }
  return (
    <div className={joinClassNames("flex items-center gap-0.5", locationAtEnd && "flex-1 min-w-0")}>
      <ProjectSelectorDropdown
        projectManagementService={projectManagementService}
        sidebarDropdownEntrypoints={sidebarDropdownEntrypoints}
        menuSide={menuSide}
      />
      {afterProjectContent}
      {showLocationSelector && (
        <div className={joinClassNames("flex", locationAtEnd && "ml-auto shrink-0")}>
          <AgentLocationSelector
            location={isMagicWorkspaceSelected}
            onSelectLocal={handleSelectLocal}
            onSelectCloud={handleSelectCloud}
            localMachine={localMachine}
            environments={environments}
            cloudDescription={
              isOutsideOfProject || isCloudProject
                ? "Runs in a cloud environment"
                : "Clones this repo in a cloud environment"
            }
            localUnavailableReason={localUnavailableReason}
            localDescription={localDescription}
            cloudHint={isPseudoProjectSelected}
            menuSide={menuSide}
            iconOnly={locationAtEnd}
            busyLabel={busyLabel}
          />
        </div>
      )}
    </div>
  );
}
function openUri() {}
function MinimizedSideQuestionButton({ conversationId: conversationId, className: className }) {
  var dispatch = useDispatch(),
    sideQuestionState = useSideQuestionState(conversationId),
    id = React.useId(),
    handleClick = !!(
      sideQuestionState.question ||
      sideQuestionState.cascadeId ||
      sideQuestionState.error
    ),
    historyItems =
      sideQuestionState.history && sideQuestionState.history.length > 0
        ? sideQuestionState.history
        : handleClick
          ? [
              {
                question: sideQuestionState.question,
                mode: sideQuestionState.mode,
              },
            ]
          : [];
  handleClick = React.useCallback(() => {
    if (conversationId) {
      dispatch(restoreSideQuestion(conversationId));
    }
  }, [conversationId, dispatch]);
  if (!sideQuestionState.minimized || historyItems.length === 0) return null;
  sideQuestionState = sideQuestionState.mode === "help";
  var totalCount = historyItems.length,
    length = historyItems.filter((item) => item.mode === "help").length,
    sideQuestionCount = totalCount - length,
    hasBothModes = length > 0 && sideQuestionCount > 0;
  historyItems = hasBothModes
    ? `${length} Help \u00b7 ${sideQuestionCount} Side Question${sideQuestionCount === 1 ? "" : "s"}`
    : sideQuestionState
      ? totalCount === 1
        ? "Help"
        : `${totalCount} Help`
      : `${totalCount} Side Question${totalCount === 1 ? "" : "s"}`;
  totalCount = hasBothModes
    ? `View ${length} help${length === 1 ? "" : " items"} and ${sideQuestionCount} side question${sideQuestionCount === 1 ? "" : "s"}`
    : sideQuestionState
      ? `View ${totalCount} help${totalCount === 1 ? "" : " items"}`
      : `View ${totalCount} side question${totalCount === 1 ? "" : "s"}`;
  return (
    <>
      <button
        type="button"
        data-testid="side-question-toolbar-button"
        data-tooltip-id={id}
        onClick={handleClick}
        aria-label={totalCount}
        className={joinClassNames(
          "flex shrink-0 whitespace-nowrap items-center gap-1 px-1.5 py-0.5 h-6 rounded-full text-sm font-normal text-muted-foreground hover:text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring transition-colors select-none cursor-pointer border border-border/60 bg-background/50",
          className
        )}
      >
        <SymbolIcon
          name={sideQuestionState ? "help" : "quiz"}
          size={14}
          className="text-muted-foreground shrink-0"
        />
        <span>{historyItems}</span>
      </button>
      <CompactTooltipBaseUi id={id}>{totalCount}</CompactTooltipBaseUi>
    </>
  );
}
export function useEphemeralFork(a) {
  return useSelector((state) => {
    if (a) return state.ephemeralFork?.forks[a];
  });
}
function useEphemeralForkState(currentData) {
  var agentService = useAgentServiceContext(),
    parentTrajectoryLength = useEphemeralFork(currentData)?.parentTrajectoryLength,
    streamOptions = React.useMemo(
      () =>
        parentTrajectoryLength !== undefined
          ? createForkTrajectorySlices(parentTrajectoryLength)
          : undefined,
      [parentTrajectoryLength]
    );
  ({ currentData: currentData } = useGetEphemeralForkStateQuery(
    currentData && streamOptions
      ? {
          cascadeId: currentData,
          agentService: agentService,
          streamOptions: streamOptions,
        }
      : skipToken
  ));
  return currentData;
}
function extractUserInputStepText(step) {
  if (step.step?.case !== "userInput") return "";
  var items = step.step.value.items;
  return items && items.length > 0
    ? items
        .map((item) => (item.chunk.case === "text" ? item.chunk.value : ""))
        .join("")
        .trim()
    : (step.step.value.userResponse?.trim() ?? "");
}
function extractTrajectoryTimeline(timelineItems, startStepIndex) {
  var text = timelineItems?.trajectorySlice?.stepsInSlice;
  if (!text)
    return {
      timelineItems: [],
      hasToolActivity: false,
      isWaitingForPermission: false,
    };
  timelineItems = [];
  var hasSeenFirstUserInput = false,
    hasToolActivity = false,
    isWaitingForPermission = false;
  for (let step of text) {
    text = getSourceStepIndex(step.metadata);
    if (startStepIndex === undefined || text >= startStepIndex)
      if (step.step?.case === "userInput") {
        if (hasSeenFirstUserInput) {
          if ((hasToolActivity = extractUserInputStepText(step)))
            timelineItems.push({
              kind: "userReply",
              step: step,
              text: hasToolActivity,
            });
          isWaitingForPermission = hasToolActivity = false;
        } else hasSeenFirstUserInput = true;
      } else if (step.step?.case === "plannerResponse") {
        if (isPlannerResponseError(step)) continue;
        hasToolActivity = !!(step.step.value.toolCalls && step.step.value.toolCalls.length > 0);
        isWaitingForPermission = false;
        if ((text = step.step.value.rawThinking || step.step.value.thinking)) {
          timelineItems.push({
            kind: "thinking",
            step: step,
            text: text,
          });
        }
        if (step.step.value.response) {
          timelineItems.push({
            kind: "response",
            step: step,
            text: step.step.value.response,
          });
        }
      } else {
        if (
          step.status === cortexPb.CortexStepStatus.WAITING ||
          step.requestedInteraction?.interaction?.case
        )
          isWaitingForPermission = true;
        if (step.step?.case) {
          hasToolActivity = true;
        }
      }
  }
  return {
    timelineItems: timelineItems,
    hasToolActivity: hasToolActivity,
    isWaitingForPermission: isWaitingForPermission,
  };
}
function formatTimelineTranscript(timelineItems, parentTrajectoryLength) {
  ({ timelineItems: timelineItems } = extractTrajectoryTimeline(
    timelineItems,
    parentTrajectoryLength
  ));
  return timelineItems
    .filter((item) => item.kind === "response" || item.kind === "userReply")
    .map((item) => (item.kind === "userReply" ? `You: ${item.text}` : item.text))
    .join("\n\n");
}
function useTrajectoryTimeline(trajectoryData, startStepIndex) {
  return React.useMemo(
    () => extractTrajectoryTimeline(trajectoryData, startStepIndex),
    [trajectoryData, startStepIndex]
  );
}
function SideQuestionPopout({
  parentCascadeId: parentCascadeId,
  cascadeId: cascadeId,
  question: question,
  workspaceUris: workspaceUris,
  onDismiss: onDismiss,
}) {
  var dispatch = useDispatch(),
    store = useStore(),
    context = React.useContext(AgentServiceContext),
    openConversation = useOpenConversation(),
    handleClick = React.useCallback(() => {
      var initialText = question
        ? tokenizeScopeItemLinks(question)
            .map((item) => (item.type === "text" ? item.content : ""))
            .join(" ")
            .replace(/\s+/g, " ")
            .trim()
        : "";
      initialText = initialText ? `Help: ${initialText}` : "Help";
      if (context) {
        let parentMetadata = parentCascadeId
          ? getTrajectorySummary(store.getState(), parentCascadeId)?.trajectoryMetadata
          : undefined;
        applyTrajectorySummaryUpdate(
          dispatch,
          {
            type: "create",
            cascadeId: cascadeId,
            initialText: initialText,
            createdAt: new Date(),
            workspaceUris:
              workspaceUris && workspaceUris.length > 0
                ? workspaceUris
                : (parentMetadata?.workspaceUris ?? []),
            projectId: parentMetadata?.projectId,
            envId: parentMetadata?.environmentId,
          },
          context
        );
      }
      dispatch(unregisterEphemeralFork(cascadeId));
      dispatch(
        api5.internalActions.removeQueryResult({
          queryCacheKey: cascadeId,
        })
      );
      onDismiss?.();
      openConversation(cascadeId);
    }, [
      dispatch,
      store,
      context,
      parentCascadeId,
      cascadeId,
      question,
      workspaceUris,
      onDismiss,
      openConversation,
    ]);
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-testid="side-question-popout"
      onClick={handleClick}
      aria-label="Open in full conversation"
      tooltip="Open in full conversation"
    >
      <SymbolIcon name="open_in_new" size={16} />
    </Button>
  );
}
function SideQuestionFollowupUser({ text: text }) {
  return (
    <div
      data-testid="side-question-followup-user"
      className="self-end rounded-md bg-secondary/60 px-2 py-1 text-sm text-foreground max-w-[85%]"
    >
      {text}
    </div>
  );
}
function SideQuestionToolStatus() {
  var helpToolStatusText =
    useBuildBindings()?.corpHost?.helpToolStatusText ??
    "Inspecting documentation, config, or issues...";
  return (
    <div
      data-testid="side-question-tool-status"
      className="flex items-center gap-1.5 text-sm text-muted-foreground opacity-80 animate-pulse mt-1"
    >
      <SymbolIcon name="build" size={12} className="shrink-0" />
      <span>{helpToolStatusText}</span>
    </div>
  );
}
function SideQuestionWaitingStatus() {
  return (
    <div
      data-testid="side-question-waiting-status"
      className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1"
    >
      <SymbolIcon name="lock" size={12} className="shrink-0" />
      <span>
        {
          "Waiting for tool permission approval \u2014 click Open in full conversation (\u2197) to approve"
        }
      </span>
    </div>
  );
}
function SideQuestionTimeline(Props) {
  var b = Props.agentState,
    startStepIndex = Props.startStepIndex,
    cascadeId = Props.cascadeId,
    isRunning = Props.isRunning,
    ref = React.useRef(null),
    {
      timelineItems: timelineItems,
      hasToolActivity: hasToolActivity,
      isWaitingForPermission: isWaitingForPermission,
    } = useTrajectoryTimeline(b, startStepIndex);
  React.useEffect(() => {
    var parentElement = ref.current?.parentElement;
    if (parentElement) {
      parentElement.scrollTop = parentElement.scrollHeight;
    }
  }, [timelineItems.length, hasToolActivity, isWaitingForPermission]);
  b = timelineItems[timelineItems.length - 1];
  b = isRunning && !hasToolActivity && !isWaitingForPermission && b?.kind === "userReply";
  return (
    <div ref={ref} className="flex flex-col gap-2">
      {timelineItems.length === 0 && !hasToolActivity && !isWaitingForPermission && (
        <span className="opacity-70 animate-pulse">Thinking...</span>
      )}
      {timelineItems.map((item, index) => {
        if (item.kind === "userReply")
          return <SideQuestionFollowupUser key={index} text={item.text} />;
        var p =
          item.step?.status === cortexPb.CortexStepStatus.RUNNING ||
          item.step?.status === cortexPb.CortexStepStatus.GENERATING;
        if (item.kind === "thinking") {
          var trigger =
              item.step?.step?.case === "plannerResponse" ? item.step.step.value : undefined,
            thinkingLabel = trigger?.thinkingDuration;
          thinkingLabel = (p =
            !isRunning ||
            !p ||
            index < timelineItems.length - 1 ||
            !!(
              trigger?.response ||
              trigger?.thinkingDuration ||
              (trigger?.toolCalls && trigger.toolCalls.length > 0)
            ))
            ? thinkingLabel
              ? `Thought for ${Math.max(1, Number(thinkingLabel.seconds))}s`
              : "Thought Process"
            : "Thinking...";
          trigger = (
            <span
              className={
                p
                  ? "text-secondary-foreground text-sm font-medium"
                  : "text-secondary-foreground text-sm font-medium opacity-70 animate-pulse"
              }
            >
              {thinkingLabel}
            </span>
          );
          return (
            <CollapsibleSection2
              key={index}
              aria-label={thinkingLabel}
              trigger={trigger}
              isActive={!p}
              maxHeight={200}
              autoScroll={!p}
              smoothScroll={false}
            >
              <div className="pl-2 border-l border-border mt-1">
                <Props.markdownRenderer
                  cascadeId={cascadeId}
                  markdown={item.text}
                  className="!text-sm text-secondary-foreground"
                  animate={!p}
                />
              </div>
            </CollapsibleSection2>
          );
        }
        return (
          <Props.markdownRenderer
            key={index}
            cascadeId={cascadeId}
            markdown={item.text}
            className="!text-sm"
            animate={index === timelineItems.length - 1 && isRunning && p}
          />
        );
      })}
      {b && (
        <span data-testid="side-question-followup-thinking" className="opacity-70 animate-pulse">
          Thinking...
        </span>
      )}
      {isRunning && isWaitingForPermission && <SideQuestionWaitingStatus />}
      {isRunning && !isWaitingForPermission && hasToolActivity && <SideQuestionToolStatus />}
    </div>
  );
}
function SideQuestionReplyInput({
  parentCascadeId: conversationId,
  cascadeId: cascadeId,
  disabled: disabled,
  onMinimize: onMinimize,
  onSendHelpReply: onSendHelpReply,
}) {
  var dispatch = useDispatch(),
    context = React.useContext(AgentServiceContext),
    buildBindings = useBuildBindings(),
    resolveConfig = useResolveCascadeConfig(conversationId),
    { customAgentSpec: customAgentSpec } = useAgentExecutionConfig({
      conversationId: conversationId,
    }),
    ref = React.useRef(null),
    [value2, setValue2] = React.useState(""),
    [isSending, setIsSending] = React.useState(false);
  React.useEffect(() => {
    if (document.hasFocus()) {
      ref.current?.focus();
    }
  }, [cascadeId]);
  var handleSend = React.useCallback(async () => {
      let value = value2.trim();
      if (value && !isSending && !disabled && (onSendHelpReply || context)) {
        setIsSending(true);
        try {
          if (onSendHelpReply) await onSendHelpReply(value);
          else if (context) {
            let cascadeConfig = buildSideQuestionCascadeConfig({
              resolveConfig: resolveConfig,
              modelConfig: modelConfig,
              conversationId: conversationId ?? cascadeId,
              mode: "help",
              isFollowUp: true,
              helpEffectiveGrants: buildBindings?.corpHost?.getHelpEffectiveGrants(true),
            });
            await context.sendUserCascadeMessage({
              cascadeId: cascadeId,
              items: [
                create(codeiumCommonPb.TextOrScopeItemSchema, {
                  chunk: {
                    case: "text",
                    value: value,
                  },
                }),
              ],
              cascadeConfig: cascadeConfig,
              customAgentSpec: customAgentSpec,
            });
          }
          setValue2("");
          if (conversationId) {
            dispatch(
              setSideQuestionError({
                conversationId: conversationId,
                error: "",
              })
            );
          }
        } catch (error) {
          undefined;
          if (conversationId) {
            dispatch(
              setSideQuestionError({
                conversationId: conversationId,
                error: formatErrorMessage(error),
              })
            );
          }
        } finally {
          setIsSending(false);
          if (document.hasFocus()) {
            ref.current?.focus();
          }
        }
      }
    }, [
      value2,
      isSending,
      disabled,
      onSendHelpReply,
      context,
      buildBindings,
      resolveConfig,
      customAgentSpec,
      cascadeId,
      conversationId,
      dispatch,
    ]),
    handleKeyDown = React.useCallback(
      (keyEvent) => {
        if (keyEvent.key !== "Enter" || keyEvent.shiftKey) {
          if (keyEvent.key === "Escape") {
            keyEvent.preventDefault();
            onMinimize();
          }
        } else {
          keyEvent.preventDefault();
          handleSend();
        }
      },
      [handleSend, onMinimize]
    );
  return (
    <div className="border-t border-border px-2 py-1.5 flex items-center gap-1.5 shrink-0 bg-background">
      <input
        ref={ref}
        type="text"
        data-testid="side-question-reply-input"
        aria-label="Reply to /help"
        value={value2}
        placeholder={
          disabled
            ? "Waiting for response... (Esc to minimize)"
            : "Reply to /help... (Esc to minimize)"
        }
        onChange={(event) => {
          setValue2(event.target.value);
        }}
        onKeyDown={handleKeyDown}
        className="flex-1 min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
      <Button
        variant="ghost"
        size="icon-sm"
        data-testid="side-question-reply-send"
        disabled={!value2.trim() || disabled || isSending}
        onClick={() => {
          handleSend();
        }}
        aria-label="Send reply"
        tooltip="Send reply"
      >
        <SymbolIcon name="send" size={14} />
      </Button>
    </div>
  );
}
function useSideQuestionAnnouncer({
  parentCascadeId: parentCascadeId,
  state: state,
  agentState: agentState,
  responseSteps: responseSteps,
}) {
  var ref = React.useRef(parentCascadeId),
    cascadeIdRef = React.useRef(state.cascadeId),
    startTimestampRef = React.useRef(state.startTimestamp),
    ref2 = React.useRef(new Set()),
    ref3 = React.useRef(new Set());
  React.useEffect(() => {
    if (ref.current !== parentCascadeId) {
      ref.current = parentCascadeId;
      cascadeIdRef.current = state.cascadeId;
      startTimestampRef.current = state.startTimestamp;
      ref2.current.clear();
      ref3.current.clear();
    }
  }, [parentCascadeId, state.cascadeId, state.startTimestamp]);
  var isMismatchedAgentState = !(
    !agentState?.conversationId ||
    !state.cascadeId ||
    agentState.conversationId === state.cascadeId
  );
  React.useEffect(() => {
    if (
      agentState?.status === cortexPb.CascadeRunStatus.RUNNING &&
      state.cascadeId &&
      !isMismatchedAgentState
    ) {
      ref3.current.add(state.cascadeId);
      ref2.current.delete(state.cascadeId);
    }
  }, [state.cascadeId, agentState?.status, isMismatchedAgentState]);
  React.useEffect(() => {
    var cascadeId = state.cascadeId;
    if (cascadeId && !ref2.current.has(cascadeId))
      if (state.error) {
        ref2.current.add(cascadeId);
        announceToScreenReader(`Side question failed: ${state.error}`, "assertive");
      } else if (!isMismatchedAgentState) {
        var p = cascadeId === cascadeIdRef.current,
          isOlderTimestamp =
            state.startTimestamp !== undefined &&
            startTimestampRef.current !== undefined &&
            state.startTimestamp < startTimestampRef.current;
        p = ref3.current.has(cascadeId) || (!p && !isOlderTimestamp);
        if (agentState?.status === cortexPb.CascadeRunStatus.IDLE) {
          if (p) {
            if (responseSteps.length > 0) {
              ref2.current.add(cascadeId);
              cascadeId = responseSteps[responseSteps.length - 1];
              announceToScreenReader(
                (cascadeId?.step?.case === "plannerResponse"
                  ? cascadeId.step.value.response
                  : undefined) || "Side question answered."
              );
            }
          } else {
            ref2.current.add(cascadeId);
          }
        }
      }
  }, [
    state.cascadeId,
    state.startTimestamp,
    isMismatchedAgentState,
    agentState?.status,
    state.error,
    responseSteps,
  ]);
}
export function useSideQuestionLatencyTracker(cascade_id, status, startTimestamp) {
  var { logEvent: logEvent } = useLogEvent(),
    ref = React.useRef({});
  React.useEffect(() => {
    var prevStatus = ref.current,
      h = prevStatus.cascadeId;
    prevStatus = prevStatus.status;
    if (
      cascade_id &&
      cascade_id === h &&
      startTimestamp !== undefined &&
      prevStatus === cortexPb.CascadeRunStatus.RUNNING &&
      status === cortexPb.CascadeRunStatus.IDLE
    ) {
      h = Math.round(Date.now() - startTimestamp);
      logEvent(analyticsEvents.SIDE_QUESTION_MESSAGE_FINISHED, {
        extra: {
          cascade_id: cascade_id,
          e2e_latency_ms: h.toString(),
        },
      });
    }
    ref.current = {
      cascadeId: cascade_id,
      status: status,
    };
  }, [status, cascade_id, startTimestamp, logEvent]);
}
function useSideQuestionResize(conversationId, heightPx) {
  var dispatch = useDispatch();
  heightPx = heightPx ?? 400;
  var clampHeight = React.useCallback(
      (nextHeight) => Math.round(Math.min(Math.max(nextHeight, 64), 1200)),
      []
    ),
    ref = React.useRef(heightPx);
  ref.current = heightPx;
  var onHandlePointerDown = React.useCallback(
      (event) => {
        var clientY = event.clientY,
          startHeight = ref.current;
        event.preventDefault();
        var handlePointerMove = (moveEvent) => {
            dispatch(
              setSideQuestionHeight({
                conversationId: conversationId,
                heightPx: clampHeight(startHeight + (clientY - moveEvent.clientY)),
              })
            );
          },
          handlePointerUp = () => {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
          };
        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
      },
      [clampHeight, conversationId, dispatch]
    ),
    onHandleKeyDown = React.useCallback(
      (event) => {
        var heightDelta = event.key === "ArrowUp" ? 32 : event.key === "ArrowDown" ? -32 : 0;
        if (heightDelta) {
          event.preventDefault();
          dispatch(
            setSideQuestionHeight({
              conversationId: conversationId,
              heightPx: clampHeight(ref.current + heightDelta),
            })
          );
        }
      },
      [clampHeight, conversationId, dispatch]
    ),
    resetHeight = React.useCallback(() => {
      dispatch(
        setSideQuestionHeight({
          conversationId: conversationId,
          heightPx: undefined,
        })
      );
    }, [conversationId, dispatch]);
  return {
    heightPx: heightPx,
    onHandlePointerDown: onHandlePointerDown,
    onHandleKeyDown: onHandleKeyDown,
    resetHeight: resetHeight,
  };
}
function useSideQuestionResponseSteps(agentState, parentTrajectoryLength) {
  return React.useMemo(() => {
    var stepsInSlice = agentState?.trajectorySlice?.stepsInSlice;
    if (!stepsInSlice)
      return {
        thinkingSteps: [],
        responseSteps: [],
      };
    var thinkingSteps = [],
      responseSteps = [];
    for (let step of stepsInSlice) {
      if (step.step?.case !== "plannerResponse" || isPlannerResponseError(step)) continue;
      stepsInSlice = getSourceStepIndex(step.metadata);
      if (parentTrajectoryLength === undefined || stepsInSlice >= parentTrajectoryLength) {
        if (step.step.value.thinking || step.step.value.rawThinking) thinkingSteps.push(step);
        if (step.step.value.response) responseSteps.push(step);
      }
    }
    return {
      thinkingSteps: thinkingSteps,
      responseSteps: responseSteps,
    };
  }, [agentState, parentTrajectoryLength]);
}
function SideQuestionPanel({
  parentCascadeId: parentCascadeId,
  MarkdownRenderer: MarkdownRenderer,
  openUri: openUri,
  onSendHelpReply: onSendHelpReply,
}) {
  var dispatch = useDispatch(),
    sideQuestionState = useSideQuestionState(parentCascadeId),
    { delegatedToAuxPaneTab: delegatedToAuxPaneTab } = useSideQuestionConfig(parentCascadeId),
    isHelpMode = sideQuestionState.mode === "help",
    isDelegatedToAuxPane = delegatedToAuxPaneTab && !isHelpMode;
  delegatedToAuxPaneTab = isDelegatedToAuxPane ? undefined : sideQuestionState.cascadeId;
  var parentTrajectoryLength = useEphemeralFork(delegatedToAuxPaneTab)?.parentTrajectoryLength,
    agentState = useEphemeralForkState(delegatedToAuxPaneTab),
    { thinkingSteps: thinkingSteps, responseSteps: responseSteps } = useSideQuestionResponseSteps(
      agentState,
      parentTrajectoryLength
    );
  useSideQuestionLatencyTracker(
    delegatedToAuxPaneTab,
    agentState?.status,
    sideQuestionState.startTimestamp
  );
  var { copied: copied, copy: copy } = useCopyToClipboard();
  delegatedToAuxPaneTab = React.useMemo(
    () =>
      isDelegatedToAuxPane
        ? {
            ...sideQuestionState,
            cascadeId: undefined,
          }
        : sideQuestionState,
    [isDelegatedToAuxPane, sideQuestionState]
  );
  useSideQuestionAnnouncer({
    parentCascadeId: parentCascadeId,
    state: delegatedToAuxPaneTab,
    agentState: agentState,
    responseSteps: responseSteps,
  });
  var hasActiveQuestion = !!(
      sideQuestionState.question ||
      sideQuestionState.cascadeId ||
      sideQuestionState.error
    ),
    questionHistory =
      sideQuestionState.history && sideQuestionState.history.length > 0
        ? sideQuestionState.history
        : hasActiveQuestion
          ? [
              {
                question: sideQuestionState.question,
                cascadeId: sideQuestionState.cascadeId,
                startTimestamp: sideQuestionState.startTimestamp,
              },
            ]
          : [],
    currentIndex =
      sideQuestionState.currentIndex ??
      (questionHistory.length > 0 ? questionHistory.length - 1 : 0);
  delegatedToAuxPaneTab = questionHistory.length > 1;
  var handleClick = React.useCallback(() => {
      if (questionHistory.length !== 0 || hasActiveQuestion) {
        var headerText = isHelpMode ? "Help" : "Side Question",
          transcript = isHelpMode
            ? formatTimelineTranscript(agentState, parentTrajectoryLength)
            : formatTrajectoryStepsAsText(responseSteps);
        headerText =
          (sideQuestionState.question?.trim() ?? "")
            ? `${headerText}: ${sideQuestionState.question}`
            : headerText;
        copy(transcript ? `${headerText}\n\n${transcript}` : headerText);
      }
    }, [
      copy,
      hasActiveQuestion,
      questionHistory.length,
      isHelpMode,
      agentState,
      parentTrajectoryLength,
      responseSteps,
      sideQuestionState.question,
    ]),
    handleDismiss = React.useCallback(() => {
      if (parentCascadeId) {
        dispatch(
          deleteSideQuestion({
            conversationId: parentCascadeId,
            index: currentIndex,
          })
        );
      }
    }, [parentCascadeId, currentIndex, dispatch]),
    handleMinimize = React.useCallback(() => {
      if (parentCascadeId) {
        dispatch(minimizeSideQuestion(parentCascadeId));
      }
    }, [parentCascadeId, dispatch]),
    handleClick2 = React.useCallback(() => {
      if (parentCascadeId) {
        dispatch(
          setSideQuestionIndex({
            conversationId: parentCascadeId,
            index: currentIndex - 1,
          })
        );
      }
    }, [parentCascadeId, currentIndex, dispatch]),
    handleClick3 = React.useCallback(() => {
      if (parentCascadeId) {
        dispatch(
          setSideQuestionIndex({
            conversationId: parentCascadeId,
            index: currentIndex + 1,
          })
        );
      }
    }, [parentCascadeId, currentIndex, dispatch]),
    {
      heightPx: heightPx,
      onHandlePointerDown: onHandlePointerDown,
      onHandleKeyDown: onHandleKeyDown,
      resetHeight: resetHeight,
    } = useSideQuestionResize(parentCascadeId ?? "", sideQuestionState.heightPx),
    questionTokens = useBuildBindings(),
    parseClUrl = questionTokens?.critique?.parseClUrl,
    gerritUrlMatcher = questionTokens?.corpHost?.gerritUrlMatcher;
  questionTokens = React.useMemo(
    () =>
      tokenizeScopeItemLinks(sideQuestionState.question ?? "", {
        parseCritiqueClUrl: parseClUrl,
        gerritUrlMatcher: gerritUrlMatcher,
      }),
    [sideQuestionState.question, parseClUrl, gerritUrlMatcher]
  );
  var context = React.useContext(BrowserPaneContext),
    value = React.useMemo(
      () => ({
        ...context,
        linkWrapper: context.linkWrapper ?? LinkWrapper,
      }),
      [context]
    ),
    hasQuestionContent = questionTokens.some(
      (item) => item.type === "scopeItem" || !!item.content.trim()
    );
  if (isDelegatedToAuxPane || questionHistory.length === 0 || sideQuestionState.minimized)
    return null;
  var isRunning = agentState?.status === cortexPb.CascadeRunStatus.RUNNING;
  return (
    <BrowserPaneContext.Provider value={value}>
      <div
        data-testid="side-question-panel"
        className="surface-opaque relative z-[1] rounded-md border border-border bg-background mb-1 animate-in fade-in duration-200 flex flex-col min-h-0 overflow-hidden"
      >
        {sideQuestionState.expanded && (
          <div
            data-testid="side-question-resize-handle"
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize side question panel"
            tabIndex={0}
            onPointerDown={onHandlePointerDown}
            onKeyDown={onHandleKeyDown}
            onDoubleClick={resetHeight}
            title="Drag to resize, double-click to reset"
            className="absolute inset-x-0 top-0 z-10 h-1.5 cursor-ns-resize rounded-t-md focus-visible:bg-border focus-visible:outline-none"
          />
        )}
        <div className="flex justify-between items-center border-b border-border px-2 py-1.5 shrink-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <SymbolIcon
              name={isHelpMode ? "help" : "quiz"}
              size={14}
              className="text-muted-foreground shrink-0"
            />
            <span
              data-testid="side-question-question"
              className="flex items-center gap-1 text-sm font-medium text-foreground min-w-0 max-w-md"
            >
              <span className="shrink-0">
                {isHelpMode
                  ? hasQuestionContent
                    ? "Help:"
                    : "Help"
                  : hasQuestionContent
                    ? "Side Question:"
                    : "Side Question"}
              </span>
              {questionTokens.map((item, index) =>
                item.type === "scopeItem" ? (
                  <ContextScopeItemPill
                    key={index}
                    item={item.scopeItem}
                    openUri={openUri}
                    wrapInline={false}
                    className="min-w-0 overflow-hidden whitespace-nowrap"
                  />
                ) : item.content.trim() ? (
                  <span key={index} className="truncate">
                    {item.content}
                  </span>
                ) : null
              )}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {delegatedToAuxPaneTab && (
              <div className="flex items-center gap-0.5 text-sm text-muted-foreground mr-1 select-none">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={handleClick2}
                  disabled={currentIndex <= 0}
                  aria-label="Previous side question"
                  tooltip="Previous question"
                >
                  <SymbolIcon name="chevron_left" size={16} />
                </Button>
                <span
                  data-testid="side-question-history-counter"
                  aria-label={`Question ${currentIndex + 1} of ${questionHistory.length}`}
                  className="px-1 text-[11px] font-mono tabular-nums"
                >
                  {currentIndex + 1}/{questionHistory.length}
                </span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={handleClick3}
                  disabled={currentIndex >= questionHistory.length - 1}
                  aria-label="Next side question"
                  tooltip="Next question"
                >
                  <SymbolIcon name="chevron_right" size={16} />
                </Button>
              </div>
            )}
            {isHelpMode && sideQuestionState.cascadeId && (
              <SideQuestionPopout
                parentCascadeId={parentCascadeId}
                cascadeId={sideQuestionState.cascadeId}
                question={sideQuestionState.question}
                workspaceUris={agentState?.trajectorySlice?.metadata?.workspaceUris}
                onDismiss={handleDismiss}
              />
            )}
            {agentState && (
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={handleClick}
                aria-label={copied ? "Copied" : "Copy"}
                tooltip={copied ? "Copied" : "Copy"}
              >
                <SymbolIcon name={copied ? "check" : "content_copy"} size={16} />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleDismiss}
              aria-label="Delete side question"
              tooltip="Delete"
            >
              <SymbolIcon name="delete" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleMinimize}
              aria-label="Minimize side question"
              tooltip="Minimize"
            >
              <SymbolIcon name="close" size={16} />
            </Button>
          </div>
        </div>
        {sideQuestionState.expanded && (
          <div
            key={sideQuestionState.cascadeId}
            data-testid="side-question-answer"
            style={{
              maxHeight: heightPx,
            }}
            className="p-2 text-sm text-foreground min-h-0 overflow-y-auto"
          >
            {!isHelpMode && responseSteps.length === 0 && thinkingSteps.length === 0 && (
              <span className="opacity-70 animate-pulse">Thinking...</span>
            )}
            {sideQuestionState.error && (
              <span className="text-red-500">{sideQuestionState.error}</span>
            )}
            {isHelpMode ? (
              <SideQuestionTimeline
                key={sideQuestionState.cascadeId}
                agentState={agentState}
                startStepIndex={parentTrajectoryLength}
                cascadeId={parentCascadeId}
                isRunning={isRunning}
                markdownRenderer={MarkdownRenderer}
              />
            ) : responseSteps.length > 0 ? (
              <div className="flex flex-col gap-2">
                {thinkingSteps.length > 0 && (
                  <div className="flex flex-col gap-1 mb-1">
                    {thinkingSteps.map((item, index) => {
                      var markdown =
                        item.step?.case === "plannerResponse"
                          ? item.step.value.rawThinking || item.step.value.thinking
                          : "";
                      item = (item =
                        item.step?.case === "plannerResponse"
                          ? item.step.value.thinkingDuration
                          : undefined)
                        ? `Thought for ${Math.max(1, Number(item.seconds))}s`
                        : "Thought Process";
                      var trigger = (
                        <span className="text-secondary-foreground text-sm font-medium">
                          {item}
                        </span>
                      );
                      return (
                        <CollapsibleSection2
                          key={index}
                          aria-label={item}
                          trigger={trigger}
                          isActive={false}
                          maxHeight={200}
                          autoScroll={false}
                          smoothScroll={false}
                        >
                          <div className="pl-2 border-l border-border mt-1">
                            {React.createElement(MarkdownRenderer, {
                              cascadeId: parentCascadeId,
                              markdown: markdown,
                              className: "!text-sm text-secondary-foreground",
                              animate: false,
                            })}
                          </div>
                        </CollapsibleSection2>
                      );
                    })}
                  </div>
                )}
                {responseSteps.map((item, key) =>
                  React.createElement(MarkdownRenderer, {
                    key: key,
                    cascadeId: parentCascadeId,
                    markdown: item.step?.case === "plannerResponse" ? item.step.value.response : "",
                    className: "!text-sm",
                    animate:
                      isRunning &&
                      (item.status === cortexPb.CortexStepStatus.RUNNING ||
                        item.status === cortexPb.CortexStepStatus.GENERATING),
                  })
                )}
              </div>
            ) : thinkingSteps.length > 0 ? (
              <div className="flex flex-col gap-1 mb-1">
                {thinkingSteps.map((animate, index) => {
                  var markdown =
                      animate.step?.case === "plannerResponse"
                        ? animate.step.value.rawThinking || animate.step.value.thinking
                        : "",
                    thinkingLabel = (animate =
                      isRunning &&
                      (animate.status === cortexPb.CortexStepStatus.RUNNING ||
                        animate.status === cortexPb.CortexStepStatus.GENERATING))
                      ? "Thinking..."
                      : "Thought Process",
                    trigger = (
                      <span
                        className={
                          animate
                            ? "text-secondary-foreground text-sm font-medium opacity-70 animate-pulse"
                            : "text-secondary-foreground text-sm font-medium"
                        }
                      >
                        {thinkingLabel}
                      </span>
                    );
                  return (
                    <CollapsibleSection2
                      key={index}
                      aria-label={thinkingLabel}
                      trigger={trigger}
                      isActive={animate}
                      maxHeight={200}
                      autoScroll={animate}
                      smoothScroll={false}
                    >
                      <div className="pl-2 border-l border-border mt-1">
                        {React.createElement(MarkdownRenderer, {
                          cascadeId: parentCascadeId,
                          markdown: markdown,
                          className: "!text-sm text-secondary-foreground",
                          animate: animate,
                        })}
                      </div>
                    </CollapsibleSection2>
                  );
                })}
              </div>
            ) : null}
          </div>
        )}
        {isHelpMode && sideQuestionState.expanded && sideQuestionState.cascadeId && (
          <SideQuestionReplyInput
            key={sideQuestionState.cascadeId}
            parentCascadeId={parentCascadeId}
            cascadeId={sideQuestionState.cascadeId}
            disabled={isRunning}
            onMinimize={handleMinimize}
            onSendHelpReply={onSendHelpReply}
          />
        )}
      </div>
    </BrowserPaneContext.Provider>
  );
}
function getRunningSubagentIds(state, cascadeId, subagentNames) {
  if (subagentNames.length === 0) return [];
  var set = new Set(subagentNames);
  return selectSubagentSummaries(state, cascadeId)
    .filter(
      (item) =>
        !item.killed &&
        item.status === cortexPb.CortexStepStatus.RUNNING &&
        set.has(item.subagentName)
    )
    .map((item) => item.conversationId);
}
export function useCancelCascadeWithSubagents() {
  var { cancelCascadeInvocation: cancelCascadeInvocation } = useAgentServiceContext(),
    featureManager = useFeatureManager(),
    store = React.useContext(ReactReduxContext)?.store;
  return React.useCallback(
    async (cascadeId, { isRunning: isRunning }) => {
      let subagentTypes = isRunning
          ? (featureManager.get("subagentTypesStoppedWithParent") ?? [])
          : [],
        state = store?.getState(),
        runningSubagentIds = state ? getRunningSubagentIds(state, cascadeId, subagentTypes) : [],
        summaries = state
          ? (state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries)
          : undefined,
        set = new Set([cascadeId, ...runningSubagentIds]),
        [parentResult, ...subagentResults] = await Promise.allSettled([
          cancelCascadeInvocation({
            cascadeId: cascadeId,
          }),
          ...runningSubagentIds.map((cascadeId) => {
            var parentConversationId =
              summaries?.[cascadeId]?.trajectoryMetadata?.parentConversationId;
            return cancelCascadeInvocation({
              cascadeId: cascadeId,
              killBackgroundTasks: true,
              notifyParent: parentConversationId !== undefined && !set.has(parentConversationId),
            });
          }),
        ]);
      if (
        parentResult.status === "rejected" &&
        !subagentResults.some((item) => item.status === "fulfilled")
      )
        throw parentResult.reason instanceof Error
          ? parentResult.reason
          : Error(String(parentResult.reason));
    },
    [cancelCascadeInvocation, featureManager, store]
  );
}
export function useStopConversation(conversationId, options) {
  var stopTree = options?.stopTree ?? false,
    isRunning = options?.isRunning ?? true,
    dispatch = useDispatch(),
    store = useStore(),
    awaitConversationCondition = useAwaitConversationCondition(isStartingOrSendingInitial),
    { forceStopCascadeTree: forceStopCascadeTree } = useAgentServiceContext(),
    cancelCascadeWithSubagents = useCancelCascadeWithSubagents(),
    { logEvent: logEvent } = useLogEvent(),
    recordError = useRecordError(),
    showNotification = useShowNotification();
  return React.useCallback(async () => {
    logEvent("cancel_message_stream");
    if (conversationId) {
      getFollowUpQueueManager(store).cancel(conversationId);
      var state = store.getState();
      if (selectIsConversationCreating(state, conversationId))
        dispatch(
          cancelStartingConversation({
            conversationId: conversationId,
          })
        );
      else if (
        !isStartingOrSendingInitial(state, conversationId) ||
        (await awaitConversationCondition(conversationId))
      )
        try {
          if (stopTree) {
            await forceStopCascadeTree({
              conversationId: conversationId,
            });
          } else {
            await cancelCascadeWithSubagents(conversationId, {
              isRunning: isRunning,
            });
          }
        } catch (error) {
          undefined;
          recordError(uiErrorIds.CONVERSATION_STOP_FAILED, error);
          showNotification({
            title: "Failed to stop agent",
            message: formatErrorMessage(error),
            tag: "stop-conversation-error",
          });
        }
    }
  }, [
    conversationId,
    stopTree,
    isRunning,
    dispatch,
    store,
    awaitConversationCondition,
    forceStopCascadeTree,
    cancelCascadeWithSubagents,
    logEvent,
    recordError,
    showNotification,
  ]);
}
function useConversationDraftSync(
  current,
  draftsRef,
  inputBoxRef,
  { focusOnSwitch = false, onDraftStart: onDraftStart, onRestored: onRestored } = {}
) {
  var ref = React.useRef(current),
    latestRef4 = useLatestRef4(onDraftStart),
    latestRef42 = useLatestRef4(onRestored);
  React.useEffect(() => {
    var lexicalEditor = inputBoxRef.current?.lexicalRef.current,
      drafts = draftsRef.current,
      inputBox = inputBoxRef.current;
    if (lexicalEditor) {
      var prevConversationId = ref.current;
      ref.current = current;
      var didConversationSwitch =
          prevConversationId !== undefined &&
          current !== undefined &&
          prevConversationId !== current,
        draftKey = current ?? "__home__",
        isRestored = false,
        saveDraft = (isUserEdit) => {
          if (isRestored) {
            var editorStateJson = stripGhostTextFromEditorState(
                lexicalEditor.getEditorState().toJSON()
              ),
              media = (inputBox?.getMediaAttachments() ?? []).map((item) => {
                var clonedMedia = clone(codeiumCommonPb.MediaSchema, item);
                if (clonedMedia.uri && !isRemoteArtifactUri(clonedMedia?.uri)) {
                  clonedMedia.payload = {
                    case: undefined,
                  };
                }
                if ((item = mediaFileMap.get(item))) {
                  mediaFileMap.set(clonedMedia, item);
                }
                return clonedMedia;
              });
            if (isEditorStateEmpty2(editorStateJson) && media.length === 0) {
              if (isUserEdit) {
                drafts?.delete(draftKey);
              }
            } else {
              isUserEdit = isUserEdit && drafts?.has(draftKey) === false;
              drafts?.set(draftKey, {
                editorStateJson: editorStateJson,
                media: media,
              });
              if (isUserEdit) {
                latestRef4.current?.(current);
              }
            }
          }
        },
        isCancelled = false,
        debounceTimer,
        unsubscribeUpdate,
        unsubscribeMedia;
      queueMicrotask(() => {
        if (!isCancelled) {
          var savedDraft = drafts?.get(draftKey),
            isFocused = isEditorFocusedWithSelection(lexicalEditor);
          if (savedDraft) {
            if (savedDraft.editorStateJson.root.children.length === 0) {
              clearLexicalEditor(lexicalEditor, {
                skipDomSelection: !isFocused,
              });
            } else {
              lexicalEditor.setEditorState(
                parseEditorState(lexicalEditor, savedDraft.editorStateJson)
              );
              lexicalEditor.dispatchCommand(CLEAR_HISTORY_COMMAND, undefined);
              if (isFocused) {
                selectEditorEndWithoutScroll(lexicalEditor);
              }
            }
            inputBox?.setMediaAttachments(savedDraft.media);
          } else {
            clearLexicalEditor(lexicalEditor, {
              skipDomSelection: !isFocused,
            });
            inputBox?.setMediaAttachments([]);
          }
          if (
            !isFocused &&
            didConversationSwitch &&
            focusOnSwitch &&
            document.hasFocus() &&
            !document.activeElement?.closest(".no-focus-agent-input")
          ) {
            lexicalEditor._rootElement?.focus({
              preventScroll: true,
            });
            selectEditorEndWithoutScroll(lexicalEditor);
          }
          isRestored = true;
          latestRef42.current?.(draftKey, () => isCancelled);
          unsubscribeUpdate = lexicalEditor.registerUpdateListener?.(() => {
            if (!isCancelled) {
              clearTimeout(debounceTimer);
              debounceTimer = setTimeout(() => {
                debounceTimer = undefined;
                saveDraft(true);
              }, 150);
            }
          });
          unsubscribeMedia = inputBox?.subscribeMediaChange?.(() => {
            if (!isCancelled) {
              clearTimeout(debounceTimer);
              debounceTimer = setTimeout(() => {
                debounceTimer = undefined;
                saveDraft(true);
              }, 150);
            }
          });
        }
      });
      var handlePageHide = () => {
        var hasPendingSave = debounceTimer !== undefined;
        clearTimeout(debounceTimer);
        debounceTimer = undefined;
        saveDraft(hasPendingSave);
      };
      window.addEventListener("pagehide", handlePageHide);
      return () => {
        isCancelled = true;
        var hasPendingSave = debounceTimer !== undefined;
        clearTimeout(debounceTimer);
        debounceTimer = undefined;
        unsubscribeUpdate?.();
        unsubscribeMedia?.();
        window.removeEventListener("pagehide", handlePageHide);
        saveDraft(hasPendingSave);
        inputBox?.forgetTrackedUploads();
      };
    }
  }, [current, draftsRef, inputBoxRef, focusOnSwitch, latestRef4, latestRef42]);
}
function getAvailableEnvironmentTypes({
  isGitRepo: isGitRepo,
  isCitcWorkspace: isCitcWorkspace,
  isPendingNewWorkspace: isPendingNewWorkspace,
}) {
  if (isPendingNewWorkspace) return [1];
  isPendingNewWorkspace = [1];
  if (!(isGitRepo === false && isCitcWorkspace !== true)) {
    isPendingNewWorkspace.push(2);
  }
  if (isCitcWorkspace === true) {
    isPendingNewWorkspace.push(4);
  }
  return isPendingNewWorkspace;
}
function subscribeConnectorStore(listener) {
  connectorStoreListeners.add(listener);
  return () => {
    connectorStoreListeners.delete(listener);
  };
}
function useDisabledConnectors(conversationId) {
  return React.useSyncExternalStore(
    subscribeConnectorStore,
    () => disabledConnectorsByConvo.get(conversationId) ?? EMPTY_CONNECTOR_SET
  );
}
function formatConnectorDisplayName(connectorName) {
  var words = connectorName
    .replace(/[_\-.]+/g, " ")
    .trim()
    .split(/\s+/);
  return words.length === 0
    ? connectorName
    : words
        .map((item) =>
          UPPERCASE_ACRONYMS.has(item.toLowerCase())
            ? item.toUpperCase()
            : item.charAt(0).toUpperCase() + item.slice(1)
        )
        .join(" ");
}
function findPluginByName(pluginName, plugins) {
  var lowerName = pluginName.toLowerCase();
  return plugins.find(
    (item) =>
      item.name.toLowerCase() === lowerName ||
      item.displayName.toLowerCase() === lowerName ||
      getPluginId(item).toLowerCase() === lowerName
  );
}
function isPluginEnabledInWorkspaces(plugin, workspacePaths) {
  if (plugin.disabled || plugin.forceDisabled) return false;
  if (plugin.isGlobal || plugin.isBuiltin) return true;
  if (!workspacePaths || workspacePaths.length === 0) return false;
  var pluginPath = fileUriToPath(plugin.path).replace(/\/+$/, "");
  return workspacePaths.some((item) => pluginPath === item || pluginPath.startsWith(`${item}/`));
}
function buildConnectorSummaries(states, plugins, workspacePaths) {
  var map = new Map();
  for (let serverState of states) {
    states = serverState.spec;
    if (!states || states.disabled || states.omitFromSystemPrompt) continue;
    let pluginName = states.pluginName || states.serverName;
    var plugin = states.pluginName ? findPluginByName(states.pluginName, plugins) : undefined;
    if (states.pluginName && (!plugin || !isPluginEnabledInWorkspaces(plugin, workspacePaths)))
      continue;
    let summary = map.get(pluginName) ?? {
      id: pluginName,
      name:
        plugin?.displayName ||
        formatConnectorDisplayName(plugin?.name || states.pluginName || states.serverName),
      plugin: plugin,
      toolCount: 0,
      isReady: false,
      isStarting: false,
      signInCount: 0,
      errorCount: 0,
      isAdminDisabled: false,
      oauthSignIns: [],
      boundProviders: [],
      failedServers: [],
    };
    plugin =
      needsMcpServerAuth(serverState) ||
      serverState.needsPluginSignIn ||
      (!!plugin?.authRequired && !plugin?.isAuthenticated);
    if (serverState.status === cortexPb.McpServerStatus.DISABLED_BY_ADMIN) {
      summary.isAdminDisabled = true;
    } else {
      if (plugin) {
        summary.signInCount++;
        if ((plugin = states.pluginAuthProvider)) {
          if (serverState.needsPluginSignIn && !summary.boundProviders.includes(plugin)) {
            summary.boundProviders.push(plugin);
          }
        } else {
          if (needsMcpServerAuth(serverState)) {
            summary.oauthSignIns.push({
              serverName: states.serverName,
              authUrl: serverState.authUrl,
            });
          }
        }
      } else {
        if (serverState.status === cortexPb.McpServerStatus.READY) {
          summary.isReady = true;
          summary.toolCount += serverState.tools.length;
        } else {
          if (serverState.status === cortexPb.McpServerStatus.ERROR) {
            summary.errorCount++;
            summary.failedServers.push(serverState);
          } else {
            if (serverState.status === cortexPb.McpServerStatus.PENDING) {
              summary.isStarting = true;
            }
          }
        }
      }
    }
    map.set(pluginName, summary);
  }
  return [...map.values()].sort((first, second) => first.name.localeCompare(second.name));
}
function getSingleConnectorAuthTarget(item, accountId) {
  var authTargets = item.oauthSignIns.map((oauthSignIn) => ({
    kind: "mcp",
    ...oauthSignIn,
  }));
  if (item.plugin) {
    let plugin = getPluginId(item.plugin),
      pluginProviders = (accountId ?? []).filter((item) => item.plugin === plugin);
    accountId = new Set(
      item.boundProviders.filter(
        (boundProvider) => !pluginProviders.some((item) => item.provider === boundProvider)
      )
    );
    for (var d of pluginProviders) {
      if (needsPluginProviderAuth(d)) accountId.add(d.provider);
    }
    if (accountId.size === 0 && item.plugin.authRequired && !item.plugin.isAuthenticated) return;
    item = new Set();
    for (let provider of accountId) {
      accountId = pluginProviders.find((item) => item.provider === provider);
      if (accountId?.type !== "oauth2") return;
      d = accountId.storageKey || `${plugin}/${provider}`;
      if (item.has(d)) continue;
      item.add(d);
      d = {
        kind: "provider",
        plugin: plugin,
        provider: provider,
      };
      if ((accountId = accountId.accounts.find((account) => account.needsAuth)?.accountId))
        d.accountId = accountId;
      authTargets.push(d);
    }
  }
  return authTargets.length === 1 ? authTargets[0] : undefined;
}
function getConnectorFixAction(item) {
  var [state] = item.failedServers;
  if (state) {
    if (item.plugin) {
      let set = new Set(
        getPluginMcpVariableSpecs(item.plugin)
          .filter(hasMissingMcpVariables)
          .map((item) => item.serverName)
      );
      if (item.failedServers.some((failedServer) => set.has(failedServer.spec?.serverName ?? "")))
        return {
          kind: "configure",
        };
    }
    return {
      kind: "agent",
      state: state,
    };
  }
}
function areAuthTargetsEqual(target, other) {
  return target && other && target.kind === other.kind
    ? target.kind === "mcp" && other.kind === "mcp"
      ? target.serverName === other.serverName && target.authUrl === other.authUrl
      : target.kind === "provider" &&
        other.kind === "provider" &&
        target.plugin === other.plugin &&
        target.provider === other.provider &&
        target.accountId === other.accountId
    : false;
}
function formatConnectorStatusText(item) {
  if (item.isAdminDisabled && !item.isReady) return "Turned off by your admin";
  if (!item.isReady) {
    if (item.signInCount > 0) return "Needs sign-in";
    if (item.errorCount > 0) return "Not responding";
    if (item.isStarting) return "Starting\u2026";
  }
  var toolCountText = item.toolCount === 1 ? "1 tool" : `${item.toolCount} tools`;
  return item.signInCount > 0 ? `${toolCountText} \u00b7 sign in for more` : toolCountText;
}
function handleKeyDown(event) {
  if (event.key !== "Escape" && event.key !== "Tab") {
    event.stopPropagation();
  }
}
function ConnectorsSubmenu({
  conversationId: conversationId,
  projectFolderUris: projectFolderUris,
  onSignInPlugin: onSignInPlugin,
  onOpenPlugin: onOpenPlugin,
}) {
  var {
      getAllPlugins: getAllPlugins,
      listPluginAuthProviders: listPluginAuthProviders,
      startPluginAuthSignIn: startPluginAuthSignIn,
      signInPluginAuthProvider: signInPluginAuthProvider,
    } = useAgentServiceContext(),
    featureManager = useFeatureManager(),
    runtimeEnvironment = featureManager.runtimeEnvironment,
    { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
    isPluginAuthEnabled =
      (featureManager.get("pluginAuth") ?? false) &&
      !!listPluginAuthProviders &&
      !!startPluginAuthSignIn &&
      !!signInPluginAuthProvider,
    recordError = useRecordError(),
    { states: states, isInitialized: isInitialized, refresh: refresh } = useMcpServerStates(),
    closeDropdownMenu = useCloseDropdownMenu(),
    navigate = useNavigate(),
    convoId = conversationId ?? "",
    disabledConnectors = useDisabledConnectors(convoId),
    [value, setValue] = React.useState(""),
    [pluginsLoaded, setPluginsLoaded] = React.useState(false),
    [plugins, setPlugins] = React.useState([]),
    [authProvidersByPlugin, setAuthProvidersByPlugin] = React.useState({}),
    projectFolderUrisKey = (projectFolderUris ?? []).join("\n"),
    fetchPlugins = React.useCallback(async () => {
      let workspaceUris = projectFolderUrisKey ? projectFolderUrisKey.split("\n") : [];
      try {
        let allPlugins = await getAllPlugins({
          workspaceUris: workspaceUris,
        });
        setPlugins(allPlugins.plugins);
      } catch {
        undefined;
        setPlugins([]);
      }
      setPluginsLoaded(true);
    }, [getAllPlugins, projectFolderUrisKey]);
  React.useEffect(() => {
    fetchPlugins();
  }, [fetchPlugins]);
  var ref = React.useRef(0),
    fetchPluginAuthProviders = React.useCallback(
      async (pluginIds) => {
        if (isPluginAuthEnabled && listPluginAuthProviders) {
          await Promise.all(
            pluginIds.map(async (plugin) => {
              let request = ++ref.current;
              try {
                let response = await listPluginAuthProviders({
                    plugin: plugin,
                  }),
                  entry = {
                    request: request,
                    providers: response.providers.filter((provider) => provider.plugin === plugin),
                  };
                setAuthProvidersByPlugin((prev) =>
                  (prev[plugin]?.request ?? 0) > request
                    ? prev
                    : {
                        ...prev,
                        [plugin]: entry,
                      }
                );
              } catch (error) {
                undefined;
                recordError(uiErrorIds.PLUGINS_FETCH_FAILED, error);
              }
            })
          );
        }
      },
      [isPluginAuthEnabled, listPluginAuthProviders, recordError]
    ),
    projectFolderPaths = React.useMemo(
      () =>
        projectFolderUrisKey
          ? projectFolderUrisKey.split("\n").map((item) => fileUriToPath(item).replace(/\/+$/, ""))
          : undefined,
      [projectFolderUrisKey]
    ),
    connectorSummaries = React.useMemo(
      () => buildConnectorSummaries(states, plugins, projectFolderPaths),
      [states, plugins, projectFolderPaths]
    ),
    signInPluginIdsKey = connectorSummaries
      .flatMap((item) => (item.plugin && item.signInCount > 0 ? [getPluginId(item.plugin)] : []))
      .join("\n");
  React.useEffect(() => {
    if (signInPluginIdsKey) {
      fetchPluginAuthProviders(signInPluginIdsKey.split("\n"));
    }
  }, [signInPluginIdsKey, fetchPluginAuthProviders]);
  var pluginAuthProviders = React.useMemo(
      () =>
        isPluginAuthEnabled
          ? Object.values(authProvidersByPlugin).flatMap((item) => item.providers)
          : undefined,
      [isPluginAuthEnabled, authProvidersByPlugin]
    ),
    isConnectorEnabled = React.useCallback(
      (connector) => connector.isReady && !disabledConnectors.has(connector.id),
      [disabledConnectors]
    );
  conversationId = connectorSummaries.filter(isConnectorEnabled).length;
  var searchQuery = value.trim().toLowerCase();
  projectFolderUris = searchQuery
    ? connectorSummaries.filter((item) => item.name.toLowerCase().includes(searchQuery))
    : connectorSummaries;
  var navigateToConnector = React.useCallback(
      (connector) => {
        closeDropdownMenu();
        if (connector.plugin) {
          navigate({
            to: "/customizations/plugins/$pluginId",
            params: {
              pluginId: getPluginId(connector.plugin),
            },
          });
        } else {
          navigate({
            to: "/customizations/installed",
          });
        }
      },
      [closeDropdownMenu, navigate]
    ),
    [signInState, setSignInState] = React.useState(),
    [value2, setValue2] = React.useState(""),
    [signInError, onError] = React.useState(),
    { handleStartSignIn: handleStartSignIn, handleSubmitAuthCode: handleSubmitAuthCode } =
      useMcpOAuthHandlers({
        onRefresh: refresh,
        onError: onError,
      }),
    authTargetsByConnectorId = React.useMemo(
      () =>
        new Map(
          connectorSummaries.map((item) => [
            item.id,
            getSingleConnectorAuthTarget(item, pluginAuthProviders),
          ])
        ),
      [connectorSummaries, pluginAuthProviders]
    );
  if (
    signInState &&
    !areAuthTargetsEqual(signInState.target, authTargetsByConnectorId.get(signInState.connectorId))
  )
    setSignInState(undefined);
  else if (signInState?.stage === "redirect" && signInState.target.kind === "provider") {
    featureManager = signInState.target;
    let provider = featureManager.provider;
    if (
      (featureManager =
        (featureManager = authProvidersByPlugin[featureManager.plugin]) &&
        featureManager.request > (signInState.listedAfter ?? 0)
          ? featureManager.providers.find((provider2) => provider2.provider === provider)
          : undefined) &&
      !featureManager.signInPending
    ) {
      setSignInState({
        ...signInState,
        stage: "failed",
      });
      onError(
        featureManager.lastSignInError
          ? `Sign-in failed: ${featureManager.lastSignInError}`
          : "Sign-in didn't finish. Try again."
      );
    }
  }
  var pollingPluginId =
    signInState?.stage === "redirect" && signInState.target.kind === "provider"
      ? signInState.target.plugin
      : undefined;
  React.useEffect(() => {
    if (pollingPluginId) {
      var intervalId = setInterval(() => {
        fetchPluginAuthProviders([pollingPluginId]);
        fetchPlugins();
      }, 2e3);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, [pollingPluginId, fetchPluginAuthProviders, fetchPlugins]);
  var handleClick = () => {
      setSignInState(undefined);
      setValue2("");
      onError(undefined);
    },
    startConnectorSignIn = async (item, target, paste = false) => {
      setValue2("");
      onError(undefined);
      if (target.kind === "mcp") {
        let flowMode = await handleStartSignIn(target.serverName, target.authUrl, {
          paste: paste,
        });
        setSignInState({
          connectorId: item.id,
          target: target,
          stage: flowMode === 1 ? "redirect" : "paste",
        });
      } else if (startPluginAuthSignIn)
        try {
          let mode = getOAuthFlowMode(runtimeEnvironment),
            signInResult = await startPluginAuthSignIn({
              plugin: target.plugin,
              provider: target.provider,
              accountId: target.accountId,
              mode: mode,
            });
          setSignInState({
            connectorId: item.id,
            target: target,
            stage:
              (signInResult.mode === 0 ? mode : signInResult.mode) === 1 ? "redirect" : "paste",
            accountId: signInResult.accountId,
            listedAfter: ref.current,
          });
          openUrlInSystemBrowser(signInResult.authUrl);
        } catch (error) {
          undefined;
          recordError(uiErrorIds.MCP_SERVER_AUTH_FAILED, error);
          onError(formatErrorMessage(error));
          setSignInState({
            connectorId: item.id,
            target: target,
            stage: "failed",
          });
        }
    },
    submitConnectorAuthCode = async (activeSignIn) => {
      let secret = value2.trim();
      if (secret) {
        var target = activeSignIn.target;
        if (target.kind === "mcp") {
          if (await handleSubmitAuthCode(target.serverName, secret)) handleClick();
        } else if (signInPluginAuthProvider) {
          onError(undefined);
          try {
            await signInPluginAuthProvider({
              plugin: target.plugin,
              provider: target.provider,
              secret: secret,
              accountId: activeSignIn.accountId || undefined,
            });
            handleClick();
            fetchPluginAuthProviders([target.plugin]);
            fetchPlugins();
          } catch (error) {
            undefined;
            recordError(uiErrorIds.MCP_SERVER_AUTH_FAILED, error);
            onError(formatErrorMessage(error));
          }
        }
      }
    },
    handleConnectorSignIn = (item) => {
      var authTarget = authTargetsByConnectorId.get(item.id);
      if (authTarget) {
        startConnectorSignIn(item, authTarget);
      } else {
        if (item.plugin && onSignInPlugin) {
          closeDropdownMenu();
          onSignInPlugin(item.plugin);
        } else {
          navigateToConnector(item);
        }
      }
    },
    insertPromptIntoEditor = useInsertPromptIntoEditor({}),
    logClickEvent = useLogClickEvent(),
    handleFixConnector = (item) => {
      var connectorFixAction = getConnectorFixAction(item);
      if (connectorFixAction?.kind === "agent") {
        closeDropdownMenu();
        logClickEvent(
          analyticsEvents.MCP_SERVER_FIX_WITH_AGENT,
          "mcp_server_fix_with_agent_button"
        );
        insertPromptIntoEditor(buildMcpErrorDiagnosisPrompt(connectorFixAction.state));
      } else {
        if (connectorFixAction?.kind === "configure" && item.plugin && onOpenPlugin) {
          closeDropdownMenu();
          onOpenPlugin(item.plugin);
        } else {
          navigateToConnector(item);
        }
      }
    };
  return (
    <OverlayMenuSubmenu title="Connectors">
      <OverlayMenuSubmenuTrigger data-testid="composer-connectors-submenu">
        <SymbolIcon name="extension" />
        <span className="flex-1 truncate">Connectors</span>
        {conversationId > 0 && (
          <span className="tabular-nums text-sm text-muted-foreground">
            {conversationId}
            {" on"}
          </span>
        )}
      </OverlayMenuSubmenuTrigger>
      <DropdownMenuContent
        side="right"
        align="end"
        className="border-border w-[320px] max-w-[calc(100vw-2rem)] p-1"
      >
        <div className="flex items-baseline justify-between gap-2 px-2 pt-1 pb-2">
          <div className="font-medium text-foreground">Connectors</div>
          <div className="text-sm text-muted-foreground">
            {conversationId}
            {" on for this conversation"}
          </div>
        </div>
        {connectorSummaries.length > 5 && (
          <div className="px-1 pb-1">
            <div className="relative flex items-center h-8 w-full rounded-md bg-transparent border border-border transition-colors">
              <SymbolIcon
                name="search"
                size={16}
                className="absolute left-2 text-muted-foreground"
              />
              <input
                type="text"
                placeholder="Search connectors"
                aria-label="Search connectors"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (event.key !== "Escape" && event.key !== "Tab") {
                    event.stopPropagation();
                  }
                }}
                className="no-focus-ring w-full h-full select-none !pl-7 pr-3 placeholder:text-placeholder bg-transparent outline-none text-sm rounded-md"
              />
            </div>
          </div>
        )}
        <div className="max-h-[320px] overflow-y-auto flex flex-col gap-0.5">
          {projectFolderUris.map((item) => {
            var needsAction = !item.isReady && (item.signInCount > 0 || item.errorCount > 0),
              connectorSignIn = signInState?.connectorId === item.id ? signInState : undefined;
            return (
              <React.Fragment key={item.id}>
                <OverlayMenuCheckboxItem
                  checked={isConnectorEnabled(item)}
                  onCheckedChange={() => {
                    if (item.isReady) {
                      var id = item.id,
                        shouldEnable = !isConnectorEnabled(item);
                      let set = new Set(
                        disabledConnectorsByConvo.get(convoId) ?? EMPTY_CONNECTOR_SET
                      );
                      if (shouldEnable) {
                        set.delete(id);
                      } else {
                        set.add(id);
                      }
                      disabledConnectorsByConvo.set(convoId, set);
                      for (let listener of connectorStoreListeners) listener();
                    } else if (item.signInCount > 0) handleConnectorSignIn(item);
                    else handleFixConnector(item);
                  }}
                  closeOnClick={false}
                  data-testid="composer-connector-row"
                  className="py-1.5 px-2"
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <CustomizationLogo
                      src={item.plugin?.logo}
                      name={item.name}
                      className="w-6 h-6 rounded-md shrink-0"
                      iconClassName="w-3.5 h-3.5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="truncate text-foreground">{item.name}</div>
                      <div
                        className={joinClassNames(
                          "text-sm truncate font-normal",
                          needsAction ? "text-warning" : "text-muted-foreground"
                        )}
                      >
                        {formatConnectorStatusText(item)}
                      </div>
                    </div>
                    {item.isReady && item.signInCount > 0 && (
                      <Button
                        variant="ghost"
                        size="xs"
                        tabIndex={-1}
                        onClick={(event) => {
                          event.stopPropagation();
                          handleConnectorSignIn(item);
                        }}
                      >
                        Sign In
                      </Button>
                    )}
                    {needsAction && (
                      <Button
                        variant="secondary"
                        size="xs"
                        tabIndex={-1}
                        onClick={(event) => {
                          event.stopPropagation();
                          if (item.signInCount > 0) {
                            handleConnectorSignIn(item);
                          } else {
                            handleFixConnector(item);
                          }
                        }}
                      >
                        {item.signInCount > 0 ? "Sign In" : "Fix"}
                      </Button>
                    )}
                  </div>
                </OverlayMenuCheckboxItem>
                {connectorSignIn && (
                  <div
                    data-testid="composer-connector-sign-in"
                    onKeyDown={handleKeyDown}
                    className="mx-2 mb-1 flex flex-col gap-1.5 rounded-md border border-border bg-muted/50 p-2"
                  >
                    {connectorSignIn.stage === "redirect" && (
                      <span role="status" className="text-sm text-muted-foreground">
                        {"Finish signing in to "}
                        {item.name}
                        {" in your browser."}
                      </span>
                    )}
                    {connectorSignIn.stage === "paste" && (
                      <input
                        type="text"
                        placeholder="Enter authorization code..."
                        aria-label={`Auth code for ${item.name}`}
                        value={value2}
                        onChange={(event) => {
                          setValue2(event.target.value);
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            event.preventDefault();
                            submitConnectorAuthCode(connectorSignIn);
                          }
                        }}
                        className="bg-background border border-border text-sm px-2 py-1 rounded text-foreground outline-none focus:border-primary"
                      />
                    )}
                    {signInError && (
                      <div role="alert" className="text-sm text-red-500 break-words">
                        {signInError}
                      </div>
                    )}
                    <div className="flex items-center justify-end gap-1">
                      {connectorSignIn.stage === "redirect" &&
                        connectorSignIn.target.kind === "mcp" && (
                          <Button
                            variant="ghost"
                            size="xs"
                            onClick={() => {
                              startConnectorSignIn(item, connectorSignIn.target, true);
                            }}
                          >
                            Paste a code instead
                          </Button>
                        )}
                      {connectorSignIn.stage === "paste" && (
                        <Button
                          variant="primary"
                          size="xs"
                          disabled={!value2.trim()}
                          onClick={() => {
                            submitConnectorAuthCode(connectorSignIn);
                          }}
                        >
                          Submit
                        </Button>
                      )}
                      <Button variant="ghost" size="xs" onClick={handleClick}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
          {projectFolderUris.length === 0 && (
            <div className="px-2 py-3 text-sm text-muted-foreground">
              {searchQuery
                ? `No connectors match \u201c${value}\u201d`
                : pluginsLoaded && isInitialized
                  ? "No connectors available in this project"
                  : "Loading connectors\u2026"}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-border mt-1 pt-1">
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              closeDropdownMenu();
              navigate({
                to: "/customizations/browse",
              });
            }}
          >
            <SymbolIcon name="add" size={14} />
            Browse Connectors
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              closeDropdownMenu();
              navigate({
                to: "/customizations/installed",
              });
            }}
          >
            <SymbolIcon name="settings" size={14} />
            Manage
          </Button>
        </div>
      </DropdownMenuContent>
    </OverlayMenuSubmenu>
  );
}
function memoize(target, key, descriptor) {
  var fnKey = null,
    fn = null;
  if (typeof descriptor.value === "function") {
    fnKey = "value";
    fn = descriptor.value;
    if (fn.length !== 0) {
      console.warn("Memoize should only be used in functions with zero parameters");
    }
  } else {
    if (typeof descriptor.get === "function") {
      fnKey = "get";
      fn = descriptor.get;
    }
  }
  if (!fn) throw Error("not supported");
  var memoizeKey = `$memoize$${key}`;
  descriptor[fnKey] = function (...args) {
    if (!this.hasOwnProperty(memoizeKey)) {
      Object.defineProperty(this, memoizeKey, {
        configurable: false,
        enumerable: false,
        writable: false,
        value: fn.apply(this, args),
      });
    }
    return this[memoizeKey];
  };
}
export function sinkValue(value) {
  sinkValue[" "](value);
  return value;
}
function getScopeItemAbsoluteUri(item) {
  switch (item.scopeItem.case) {
    case "file":
      return item.scopeItem.value.absoluteUri;
    case "codeContext":
      return item.scopeItem.value.absoluteUri;
    case "directory":
      return item.scopeItem.value.absoluteUri;
    case "fileLineRange":
      return item.scopeItem.value.absoluteUri;
  }
}
function convertFileOrDirToScopeItem(fileOrDir) {
  switch (fileOrDir.case) {
    case 0:
      return create(codeiumCommonPb.ContextScopeItemSchema, {
        scopeItem: {
          case: "file",
          value: {
            absoluteUri: fileOrDir.value.absoluteUri,
            numFiles: 1,
            workspaceUrisToRelativePaths: fileOrDir.value.workspaceUrisToRelativePaths,
          },
        },
      });
    case 1:
      return create(codeiumCommonPb.ContextScopeItemSchema, {
        scopeItem: {
          case: "directory",
          value: {
            absoluteUri: fileOrDir.value.absoluteUri,
            numFiles: fileOrDir.value.numFiles,
            workspaceUrisToRelativePaths: fileOrDir.value.workspaceUrisToRelativePaths,
          },
        },
      });
  }
}
function hasFsMentionTriggerPrefix(query) {
  return Object.values(fsMentionTriggers).some((item) => query.startsWith(`${item}:`));
}
function stripFsMentionTriggerPrefix(query) {
  var triggers = Object.values(fsMentionTriggers);
  for (let trigger of triggers)
    if (query.startsWith(`${trigger}:`)) return query.substring(trigger.length + 1);
  return query;
}
function buildInlineMentionOptions(item, options, query, cache) {
  options = filterAndSortContextItems(options, query, cache, false);
  for (let option of options) option.isInlineOption = true;
  if (options.length > 0) {
    options[0].sectionHeader = item.getRenderInfo().label;
  }
  return options;
}
async function queryInlineMentionItems(categories, query, cache) {
  let inlineCategories = categories.filter((item) => item.showItemsInline),
    hasUnfilteredInlineItems = false;
  return {
    inlineItems: (
      await Promise.all(
        inlineCategories.map(async (item) => {
          let items = item.getInstantItems
            ? item.getInstantItems()
            : await item.query(`${item.trigger}:`);
          if (items.length > 0) {
            hasUnfilteredInlineItems = true;
          }
          return buildInlineMentionOptions(item, items, query, cache);
        })
      )
    ).flat(),
    hasUnfilteredInlineItems: hasUnfilteredInlineItems,
  };
}
async function queryTriggeredMentionCategory(query, categories, onUpdate) {
  let triggeredCategory = categories.find((item) => item.shouldTrigger(query));
  if (!triggeredCategory) return null;
  try {
    let { options: options, loadMore: loadMore } = await triggeredCategory.queryPage(
        query,
        (partialOptions) => {
          onUpdate(partialOptions, {
            replace: true,
            settled: false,
          });
        }
      ),
      triggeredSubcategories = options
        .filter((item) => item instanceof CategoryMentionOption)
        .filter((item) => item.shouldTrigger(query));
    if (triggeredSubcategories.length > 0) {
      let nonCategoryOptions = options.filter((item) => !(item instanceof CategoryMentionOption));
      for (let subcategory of triggeredSubcategories)
        subcategory
          .query(query)
          .then((result) => {
            onUpdate(result);
          })
          .catch((error) => {
            console.error("Failed to query subcategory context options:", error);
          });
      return nonCategoryOptions;
    }
    if (triggeredCategory.authoritativeResults) {
      onUpdate(options, {
        replace: true,
        settled: true,
        loadMore: loadMore,
      });
    } else {
      onUpdate(options);
    }
    return [];
  } catch (error) {
    undefined;
    console.error("Failed to query triggered category:", error);
    return [];
  }
}
export function SendImmediatelyNoticeProvider({ children: children }) {
  var [value, raise] = React.useState(),
    value2 = React.useMemo(
      () => ({
        raise: raise,
        clear: () => {
          raise(undefined);
        },
      }),
      []
    );
  return (
    <SendImmediatelyNoticeContext2.Provider value={value2}>
      <SendImmediatelyNoticeContext.Provider value={value}>
        {children}
      </SendImmediatelyNoticeContext.Provider>
    </SendImmediatelyNoticeContext2.Provider>
  );
}
function useIsSendImmediatelyNoticeActive() {
  var agentConversationId = useAgentConversationId();
  return React.useContext(SendImmediatelyNoticeContext) === agentConversationId;
}
function SendImmediatelyNoticeTitle({ onOpenSettings: onOpenSettings }) {
  return (
    <span className="whitespace-normal">
      {"Messages now send immediately. Configure in"}{" "}
      <span className="whitespace-nowrap">
        <Button
          variant="link"
          size="custom"
          className="focus-visible:-outline-offset-2!"
          onClick={onOpenSettings}
        >
          settings
        </Button>
        .
      </span>
    </span>
  );
}
function shouldShowSendImmediatelyNotice(params) {
  var intent = params.intent;
  return (
    params.sendImmediatelyByDefault &&
    !isValidDeliveryStrategy(params.preference) &&
    params.deliveryStrategyOverride === undefined &&
    !params.triggerEvent?.altKey &&
    params.isNotFullyIdle &&
    !params.steerOnly &&
    !params.cancelsActiveQuestion &&
    intent.type === 1 &&
    typeof intent.cascadeId === "string"
  );
}
function useSendImmediatelyNotice() {
  var isSendImmediatelyNoticeActive = useIsSendImmediatelyNoticeActive(),
    clear = React.useContext(SendImmediatelyNoticeContext2)?.clear,
    openSetting = useCortexStepHandler().stepHandler?.openSetting,
    storageService = useToolkitServicesContext().core.storageService,
    onShown = React.useCallback(() => {
      storageService.store("jetbox_send_immediately_notice_seen", "true");
    }, [storageService]);
  return React.useMemo(() => {
    if (isSendImmediatelyNoticeActive)
      return {
        id: "send-immediately-notice",
        icon: "info",
        tone: "info",
        title: (
          <SendImmediatelyNoticeTitle
            onOpenSettings={() => {
              clear?.();
              openSetting?.({
                settingId: "queuedMessageDeliveryStrategy",
              });
            }}
          />
        ),
        message:
          "Instead of queueing, try asking the agent to do something after the current task.",
        onDismiss: clear,
        onShown: onShown,
      };
  }, [isSendImmediatelyNoticeActive, clear, openSetting, onShown]);
}
function useCustomizationLoadErrors(errors) {
  var { getCustomizationStates: getCustomizationStates } = useAgentServiceContext(),
    jsonStableMemo = useJsonStableMemo(errors),
    [loadErrors, setLoadErrors] = React.useState([]),
    [refreshCount, setRefreshCount] = React.useState(0),
    triggerRefresh = React.useCallback(() => {
      setRefreshCount((prev) => prev + 1);
    }, []);
  React.useEffect(() => {
    if (getCustomizationStates) {
      var cancelled = false;
      (async () => {
        try {
          let customizationStates = await getCustomizationStates(jsonStableMemo);
          if (!cancelled) {
            setLoadErrors(
              customizationStates.filter(
                (item) =>
                  item.status === cortexPb.LoadedCustomizations_LoadedCustomization_Status.ERROR &&
                  item.scope !== cortexPb.LoadedCustomizations_LoadedCustomization_Scope.BUILTIN
              )
            );
          }
        } catch {}
      })();
      return () => {
        cancelled = true;
      };
    }
  }, [getCustomizationStates, jsonStableMemo, refreshCount]);
  var current = useWindowFocused(),
    ref = React.useRef(current),
    ref2 = React.useRef(0);
  React.useEffect(() => {
    var current2 = current && !ref.current;
    ref.current = current;
    if (current2) {
      current2 = Date.now();
      if (!(current2 - ref2.current < 5e3)) {
        ref2.current = current2;
        triggerRefresh();
      }
    }
  }, [current, triggerRefresh]);
  return loadErrors;
}
function CustomizationErrorsCard({ errors: errors }) {
  var errorsKey = React.useMemo(
      () =>
        errors
          .map((item) => `${item.path}\u0000${item.errorDetail}`)
          .sort()
          .join("\u0001"),
      [errors]
    ),
    { hasDismissed: hasDismissed, dismiss: dismiss } = useDismissibleNotification(
      errors.length > 0 ? errorsKey : undefined
    ),
    [expandedKey, setExpandedKey] = React.useState(null),
    isExpanded = expandedKey === errorsKey;
  if (errors.length === 0 || hasDismissed) return null;
  var title =
      errors.length === 1
        ? "A customization failed to load"
        : `${errors.length} customizations failed to load`,
    hasMore = errors.length > 3,
    visibleErrors = hasMore && !isExpanded ? errors.slice(0, 3) : errors,
    hiddenCount = errors.length - 3;
  return (
    <AgentInputCard
      className="animate-in fade-in duration-200 overflow-hidden"
      title={title}
      titleIcon={<SymbolIcon name="error" size={12} className="text-error" />}
      headerActions={
        <Button variant="ghost" size="icon-sm" onClick={dismiss} aria-label="Dismiss">
          <SymbolIcon name="close" size={16} />
        </Button>
      }
    >
      <div className="flex flex-col gap-2 pt-1.5 pb-0.5 max-h-[180px] overflow-y-auto pr-1">
        {visibleErrors.map((item) => {
          var createElement = React.createElement,
            rowProps = {
              key: `${item.path}\u0000${item.errorDetail}`,
            },
            createElement2 = React.createElement,
            headerProps = {
              className: "flex items-center gap-1.5 min-w-0",
              title: item.path,
            },
            typeLabel = (
              <span className="shrink-0 text-muted-foreground">
                {CUSTOMIZATION_TYPE_LABELS[item.type] ?? "Customization"}
              </span>
            ),
            createElement3 = React.createElement,
            displayName;
          if (!(displayName = item.name)) {
            var itemPath = item.path;
            displayName = itemPath.split(/[/\\]/).filter(Boolean).pop() ?? itemPath;
            if (/^[A-Z_]+\.[a-z]+$/.test(displayName)) {
              itemPath = itemPath.split(/[/\\]/).filter(Boolean);
              itemPath.pop();
              displayName = (itemPath = itemPath.pop())
                ? `${itemPath}/${displayName}`
                : displayName;
            }
          }
          return createElement.call(
            React,
            "div",
            rowProps,
            createElement2.call(
              React,
              "div",
              headerProps,
              typeLabel,
              createElement3.call(
                React,
                "span",
                {
                  className: "font-mono truncate",
                },
                displayName
              )
            ),
            <div className="text-sm text-muted-foreground break-words">
              {item.errorDetail || "Unknown error."}
            </div>
          );
        })}
      </div>
      {hasMore && (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => {
              setExpandedKey((prev) => (prev === errorsKey ? null : errorsKey));
            }}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {isExpanded ? "Show less" : `+${hiddenCount} more (Show all)`}
          </button>
        </div>
      )}
    </AgentInputCard>
  );
}
function notifyMismatchSnoozeListeners() {
  for (let listener of mismatchSnoozeListeners) listener();
}
function useWorkspaceMismatchSnooze() {
  var storageService = useAgentManagerServices()?.core.storageService,
    subscribe = React.useCallback(
      (listener) => {
        mismatchSnoozeListeners.add(listener);
        var unsubscribe = storageService?.onDidChange((changes) => {
          if ("jetski-workspace-mismatch-banner-snoozed-until" in changes) {
            listener();
          }
        });
        return () => {
          mismatchSnoozeListeners.delete(listener);
          unsubscribe?.();
        };
      },
      [storageService]
    ),
    getSnapshot = React.useCallback(() => {
      if (storageService) {
        var storedUntil = Number(
          storageService.get("jetski-workspace-mismatch-banner-snoozed-until")
        );
        storedUntil = Number.isFinite(storedUntil) && storedUntil > Date.now() ? storedUntil : 0;
      } else storedUntil = 0;
      return storedUntil;
    }, [storageService]),
    snoozedUntil = React.useSyncExternalStore(subscribe, getSnapshot);
  React.useEffect(() => {
    if (snoozedUntil) {
      var timeoutId = setTimeout(
        notifyMismatchSnoozeListeners,
        Math.max(0, snoozedUntil - Date.now())
      );
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [snoozedUntil]);
  subscribe = React.useCallback(() => {
    storageService?.store(
      "jetski-workspace-mismatch-banner-snoozed-until",
      String(Date.now() + 864e5)
    );
    notifyMismatchSnoozeListeners();
  }, [storageService]);
  return {
    isSnoozed: snoozedUntil > 0,
    snooze: storageService ? subscribe : undefined,
  };
}
function hasWorkflowMentionInEditor(editorState) {
  try {
    let chunks = editorStateJsonToChunks(editorState.toJSON());
    for (let entry of chunks)
      if (entry.chunk.case === "item") {
        let value = entry.chunk.value;
        if (value.scopeItem.case === "recipe" && value.scopeItem.value.title !== "btw") return true;
      }
  } catch {}
  return false;
}
function useWorkflowDeprecationBanner({
  inputBoxRef: inputBoxRef,
  conversationId: conversationId,
}) {
  var [hasWorkflowMention, setHasWorkflowMention] = React.useState(false),
    [prevConversationId, setPrevConversationId] = React.useState(conversationId);
  if (prevConversationId !== conversationId) {
    setPrevConversationId(conversationId);
    setHasWorkflowMention(false);
  }
  var { core: core } = useToolkitServicesContext(),
    storageService = core.storageService,
    mendelExperiment = useMendelExperiment("deprecate-workflows"),
    navigateHome = useNavigateHome(),
    { draftsRef: draftsRef, getLexicalEditor: getLexicalEditor } =
      React.useContext(InputBoxContext),
    { logEvent: logEvent } = useLogEvent(),
    [isDismissed, setIsDismissed] = React.useState(() => {
      if (storageService)
        var dismissed = storageService.get("agy.workflows.deprecation_banner_dismissed") === "true";
      else
        try {
          dismissed =
            window.localStorage.getItem("agy.workflows.deprecation_banner_dismissed") === "true";
        } catch {
          dismissed = false;
        }
      return dismissed;
    }),
    markDismissed = React.useCallback(() => {
      setIsDismissed(true);
      if (storageService)
        storageService.store("agy.workflows.deprecation_banner_dismissed", "true");
      else
        try {
          window.localStorage.setItem("agy.workflows.deprecation_banner_dismissed", "true");
        } catch {}
      setHasWorkflowMention(false);
    }, [storageService]);
  core = React.useCallback(() => {
    markDismissed();
    logEvent(analyticsEvents.WORKFLOW_DEPRECATION_BANNER, {
      extra: {
        convoId: conversationId ?? "",
        action: "dismiss",
      },
    });
  }, [markDismissed, logEvent, conversationId]);
  var handleMigrate = React.useCallback(() => {
      markDismissed();
      logEvent(analyticsEvents.WORKFLOW_DEPRECATION_BANNER, {
        extra: {
          convoId: conversationId ?? "",
          action: "migrate",
        },
      });
      var tokens = tokenizeScopeItemLinks(
          "[/migrate-workflows](slashCommand;migrate-workflows) migrate my existing workflows to skills"
        ),
        chunks = tokens.map((item) =>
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
      chunks = chunksToEditorStateJson(chunks);
      if (draftsRef.current) {
        draftsRef.current.set("__home__", {
          editorStateJson: JSON.parse(chunks),
          media: [],
        });
      }
      navigateHome(undefined, {
        clearProject: true,
      });
      if ((chunks = getLexicalEditor())) {
        chunks.update(() => {
          var root = $getRoot();
          root.clear();
          var paragraph = $createParagraphNode();
          root.append(paragraph);
          paragraph.selectEnd();
          root = $getSelection();
          paragraph = tokens.map((item) =>
            item.type === "text"
              ? $createTextNode(item.content)
              : $createContextScopeMentionNode(item.scopeItem)
          );
          root?.insertNodes(paragraph);
        });
        chunks.focus();
      }
    }, [markDismissed, logEvent, conversationId, draftsRef, navigateHome, getLexicalEditor]),
    showBanner = mendelExperiment && !isDismissed && hasWorkflowMention;
  React.useEffect(() => {
    if (showBanner) {
      logEvent(analyticsEvents.WORKFLOW_DEPRECATION_BANNER, {
        extra: {
          convoId: conversationId ?? "",
          action: "show",
        },
      });
    }
  }, [showBanner, conversationId, logEvent]);
  React.useEffect(() => {
    if (mendelExperiment && !isDismissed) {
      setHasWorkflowMention(false);
      var unregister,
        intervalId = setInterval(() => {
          var editor = inputBoxRef.current?.lexicalRef.current ?? getLexicalEditor();
          if (editor) {
            clearInterval(intervalId);
            let hasMention = hasWorkflowMentionInEditor(editor.getEditorState());
            setHasWorkflowMention(hasMention);
            unregister = editor.registerUpdateListener(({ editorState: editorState }) => {
              editorState = hasWorkflowMentionInEditor(editorState);
              setHasWorkflowMention(editorState);
            });
          }
        }, 100);
      return () => {
        clearInterval(intervalId);
        unregister?.();
      };
    }
  }, [inputBoxRef, conversationId, isDismissed, mendelExperiment, getLexicalEditor]);
  return {
    showBanner: showBanner,
    dismissPrompt: core,
    handleMigrate: handleMigrate,
  };
}
function PermissionPresetIcon({ preset: preset, size = 14, className: className }) {
  return (
    <SymbolIcon
      name={PERMISSION_PRESET_ICONS[preset]}
      size={size}
      className={joinClassNames("shrink-0", className)}
    />
  );
}
function useIsConversationScopedPermissions() {
  var enabled = useFeatureManager().get("conversationScopedPermissions")?.enabled ?? false,
    { permissionsV2InEffect: permissionsV2InEffect } = useAdminSettingsPolicy();
  return enabled && permissionsV2InEffect === true;
}
function usePermissionsPresetSelector(cascadeId) {
  var conversationScoped = useIsConversationScopedPermissions(),
    updateConversationAnnotations = useUpdateConversationAnnotations(),
    getSettingsState = useGetSettingsState(),
    showNotification = useShowNotification(),
    recordError = useRecordError(),
    projectManagementService = useProjectManagementService(),
    effectivePreset = useConversationProjectId(cascadeId),
    isCloudEnabled = useCurrentProjectId(),
    isMagicWorkspaceSelected = useIsMagicWorkspaceSelected(cascadeId),
    isPseudoProjectSelected = useIsPseudoProjectSelected(),
    projectState = useSelector((state) =>
      cascadeId ? getTrajectorySummary(state, cascadeId)?.trajectoryMetadata?.projectId : undefined
    ),
    conversationPreset = useSelector((state) =>
      cascadeId ? getTrajectorySummary(state, cascadeId)?.annotations?.permissionPreset : undefined
    ),
    rawProjectId = cascadeId
      ? effectivePreset
      : isMagicWorkspaceSelected || isPseudoProjectSelected
        ? undefined
        : isCloudEnabled;
  isCloudEnabled = useValidProjectId(rawProjectId);
  var projectKey = rawProjectId ? rawProjectId : "";
  effectivePreset = usePermissionPresetOverride(projectKey);
  var projectId = cascadeId
      ? projectState || isCloudEnabled || "outside-of-project"
      : isCloudEnabled,
    lockedReason = useSelector((state) =>
      cascadeId || isMagicWorkspaceSelected || isPseudoProjectSelected
        ? undefined
        : state.newConvoResourceSelector?.selectedEnvironmentByProject?.[
            projectId ?? "outside-of-project"
          ]
    );
  projectState = React.useMemo(
    () => (projectId ? projectManagementService.getProjectStateProvider(projectId) : undefined),
    [projectId, projectManagementService]
  );
  projectState = useObservableState(projectState);
  isCloudEnabled = useObservableState(projectManagementService.projectListStateProvider);
  var { owningSidecar: owningSidecar } = useOwningSidecar(projectId),
    environmentLabel = useExtensibilitySidecars().loaded;
  owningSidecar = owningSidecar != null;
  var isProjectLoading =
      (!!projectId && !environmentLabel) ||
      (owningSidecar && (!isCloudEnabled || !!projectState?.isPlaceholder)),
    explicitPreset = usePrefValueStrict("permissionPreset"),
    autoExecutionPolicy = usePrefValueStrict("cascadeAutoExecutionPolicy");
  isCloudEnabled = !!useObservableState(projectManagementService?.cloudEnabledProvider);
  environmentLabel = useConversationLocation(cascadeId) === "remote";
  var clearOverride = useSelector((state) =>
      cascadeId || rawProjectId !== "outside-of-project"
        ? undefined
        : state.newConvoResourceSelector?.selectedEnvironmentByProject["outside-of-project"]
    ),
    backendType = projectState?.project?.backendType,
    isCloudProject =
      backendType === 2 ||
      environmentLabel ||
      isCloudBackend(
        backendType,
        conversationScoped ? lockedReason : clearOverride,
        isCloudEnabled
      ),
    {
      sandboxModeRequired: sandboxModeRequired,
      outsideWorkspaceFileAccessPolicy: outsideWorkspaceFileAccessPolicy,
      getSettingDisabledReason: getSettingDisabledReason,
      isSettingOptionAllowed: isSettingOptionAllowed,
      getEffectiveSettingValue: getEffectiveSettingValue,
      adminControlsApplicable: adminControlsApplicable,
      permissionsV2InEffect: permissionsV2InEffect,
    } = useAdminSettingsPolicy({
      ignoreLocalSandbox: isCloudProject,
    });
  lockedReason = getSettingDisabledReason("permissionPreset");
  var isLocked = lockedReason !== undefined;
  clearOverride = React.useCallback(
    (preset) => getEffectiveSettingValue("permissionPreset", preset),
    [getEffectiveSettingValue]
  );
  environmentLabel = isCloudProject ? "Remote Permissions" : "Local Permissions";
  var shouldUseCloudSettings = isCloudProject && isCloudEnabled,
    { cloudPreset: cloudPreset, selectCloudPreset: selectCloudPreset } =
      useCloudPermissionSettings(shouldUseCloudSettings);
  owningSidecar = owningSidecar ? projectState?.project?.settings : undefined;
  var {
    globalPreset: globalPreset,
    projectPreset: projectPreset,
    presetOptions: presetOptions,
    sandboxHiddenPresets: sandboxHiddenPresets,
  } = usePermissionPresets({
    projectSettings: owningSidecar,
    explicitPreset: explicitPreset,
    autoExecutionPolicy: autoExecutionPolicy,
    isCloudProject: isCloudProject,
  });
  explicitPreset = React.useMemo(
    () =>
      adminControlsApplicable && permissionsV2InEffect === false
        ? presetOptions.filter((item) => item !== "auto")
        : presetOptions,
    [adminControlsApplicable, permissionsV2InEffect, presetOptions]
  );
  autoExecutionPolicy = useSandboxHiddenPresetNotice(sandboxHiddenPresets);
  var globalPreset2 = clearOverride(globalPreset);
  globalPreset2 = shouldUseCloudSettings ? clearOverride(cloudPreset) : globalPreset2;
  var isUsingGlobal = projectPreset === "use_global",
    defaultPreset = isUsingGlobal ? globalPreset2 : clearOverride(projectPreset),
    isOverrideInvalid =
      !cascadeId &&
      effectivePreset != null &&
      (!explicitPreset.includes(effectivePreset) ||
        !isSettingOptionAllowed("permissionPreset", effectivePreset));
  effectivePreset = (conversationPreset =
    (conversationPreset = conversationScoped
      ? cascadeId
        ? fromAgentPermissionPresetEnum(conversationPreset)
        : isOverrideInvalid
          ? undefined
          : (effectivePreset ?? undefined)
      : undefined) && explicitPreset.includes(conversationPreset)
      ? conversationPreset
      : undefined)
    ? clearOverride(conversationPreset)
    : defaultPreset;
  var { sandboxSupported: sandboxSupported } = useSandboxSupport(),
    updateProject = React.useCallback(
      async (updater) => {
        if (projectId)
          try {
            let state = projectManagementService.getProjectStateProvider(projectId)?.getState(),
              project = state && !state.isPlaceholder ? state.project : undefined;
            if (project) {
              var updatedProject = updater(project);
              if (updatedProject) {
                await projectManagementService.updateProject(updatedProject);
              }
            }
          } catch (error) {
            undefined;
            recordError(uiErrorIds.PROJECT_SECURITY_PRESET_UPDATE_FAILED, error);
            showNotification({
              title: `Failed to save project settings: ${formatErrorMessage(error)}`,
              tag: "project-settings-save-error",
            });
          }
      },
      [projectId, projectManagementService, recordError, showNotification]
    ),
    applyPresetToProject = React.useCallback(
      async (preset) => {
        await updateProject((project) => {
          project = applyPermissionPresetToProject(project, preset, sandboxSupported);
          if (preset !== "use_global" && project.settings?.fileAccessPolicy != null) {
            project.settings.fileAccessPolicy = clampFileAccessPolicy(
              project.settings.fileAccessPolicy,
              outsideWorkspaceFileAccessPolicy
            );
          }
          return project;
        });
      },
      [updateProject, sandboxSupported, outsideWorkspaceFileAccessPolicy]
    );
  clearOverride = React.useCallback(() => {
    if (!(isLocked || isProjectLoading)) {
      applyPresetToProject("use_global");
    }
  }, [isLocked, isProjectLoading, applyPresetToProject]);
  var enforceProjectAdminPolicy = React.useCallback(async () => {
      await updateProject((project) => {
        var settings = project.settings;
        if (settings) {
          var currentAutoExecPolicy = settings.autoExecutionPolicy,
            autoExecutionPolicy =
              currentAutoExecPolicy != null &&
              currentAutoExecPolicy !== codeiumCommonPb.CascadeCommandsAutoExecution.UNSPECIFIED,
            fileAccessPolicy2 = settings.permissionPreset,
            hasPermissionPreset =
              fileAccessPolicy2 != null &&
              fileAccessPolicy2 !== codeiumCommonPb.AgentPermissionPreset.UNSPECIFIED,
            fileAccessPolicy = settings.fileAccessPolicy,
            hasFileAccessPolicy =
              fileAccessPolicy != null &&
              fileAccessPolicy !== codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED;
          settings = clone(ProjectSettingsSchema, settings);
          var hasChanges = false;
          if (autoExecutionPolicy || hasPermissionPreset) {
            currentAutoExecPolicy = autoExecutionPolicy
              ? currentAutoExecPolicy
              : getPresetAutoExecutionPolicy(getPermissionPresetKey(fileAccessPolicy2));
            autoExecutionPolicy = getEffectiveSettingValue(
              "cascadeAutoExecutionPolicy",
              currentAutoExecPolicy
            );
            let permissionPreset = mapAutoExecutionToPreset(autoExecutionPolicy, sandboxSupported);
            if (autoExecutionPolicy !== currentAutoExecPolicy) {
              if (settings.autoExecutionPolicy !== autoExecutionPolicy) {
                settings.autoExecutionPolicy = autoExecutionPolicy;
                hasChanges = true;
              }
              if (settings.permissionPreset !== permissionPreset) {
                settings.permissionPreset = permissionPreset;
                hasChanges = true;
              }
              if (
                autoExecutionPolicy ===
                  codeiumCommonPb.CascadeCommandsAutoExecution.PROCEED_IN_SANDBOX &&
                sandboxSupported &&
                settings.sandboxMode !== true
              ) {
                hasChanges = settings.sandboxMode = true;
              }
              if (!(
                hasFileAccessPolicy ||
                fileAccessPolicy2 !== codeiumCommonPb.AgentPermissionPreset.TURBO ||
                outsideWorkspaceFileAccessPolicy !== 1
              )) {
                settings.fileAccessPolicy = codeiumCommonPb.AgentSettingPolicy.DENY;
                hasChanges = true;
              }
            } else {
              if (
                hasPermissionPreset &&
                settings.permissionPreset !== permissionPreset &&
                !isSettingOptionAllowed(
                  "permissionPreset",
                  getPermissionPresetKey(fileAccessPolicy2)
                )
              ) {
                settings.permissionPreset = permissionPreset;
                hasChanges = true;
              }
            }
          }
          if (sandboxSupported || settings.sandboxMode !== true) {
            if (sandboxSupported && sandboxModeRequired && settings.sandboxMode === false) {
              hasChanges = settings.sandboxMode = true;
            }
          } else {
            settings.sandboxMode = false;
            hasChanges = true;
          }
          if (hasFileAccessPolicy) {
            fileAccessPolicy2 = clampFileAccessPolicy(
              fileAccessPolicy,
              outsideWorkspaceFileAccessPolicy
            );
            if (fileAccessPolicy2 !== fileAccessPolicy) {
              settings.fileAccessPolicy = fileAccessPolicy2;
              hasChanges = true;
            }
          }
          if (hasChanges) {
            project = clone(ProjectSchema, project);
            project.settings = settings;
            return project;
          }
        }
      });
    }, [
      updateProject,
      getEffectiveSettingValue,
      isSettingOptionAllowed,
      sandboxSupported,
      sandboxModeRequired,
      outsideWorkspaceFileAccessPolicy,
    ]),
    fileAccessPolicy = owningSidecar?.fileAccessPolicy,
    fileAccessPolicy2 =
      fileAccessPolicy != null &&
      fileAccessPolicy !== codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
        ? clampFileAccessPolicy(fileAccessPolicy, outsideWorkspaceFileAccessPolicy)
        : fileAccessPolicy,
    hasPermissionsV2State = permissionsV2InEffect !== undefined;
  React.useEffect(() => {
    if (
      isCloudProject === (backendType === 2) &&
      hasPermissionsV2State &&
      !isProjectLoading &&
      projectPreset !== "use_global"
    ) {
      if (isCloudProject || permissionsV2InEffect !== false) {
        if (defaultPreset !== projectPreset) {
          applyPresetToProject(defaultPreset);
        } else {
          if (
            fileAccessPolicy2 !== fileAccessPolicy &&
            fileAccessPolicy2 != null &&
            fileAccessPolicy2 !== codeiumCommonPb.AgentSettingPolicy.UNSPECIFIED
          ) {
            updateProject((project) => {
              if (project.settings?.fileAccessPolicy === fileAccessPolicy2) project = undefined;
              else {
                project = clone(ProjectSchema, project);
                let settings = project.settings
                  ? clone(ProjectSettingsSchema, project.settings)
                  : create(ProjectSettingsSchema);
                settings.fileAccessPolicy = fileAccessPolicy2;
                project.settings = settings;
              }
              return project;
            });
          }
        }
      } else {
        enforceProjectAdminPolicy();
      }
    }
  }, [
    isCloudProject,
    backendType,
    hasPermissionsV2State,
    isProjectLoading,
    projectPreset,
    owningSidecar,
    permissionsV2InEffect,
    defaultPreset,
    fileAccessPolicy2,
    fileAccessPolicy,
    applyPresetToProject,
    enforceProjectAdminPolicy,
    updateProject,
  ]);
  owningSidecar = React.useCallback(
    (preset) => {
      if (!isLocked && !isProjectLoading && isSettingOptionAllowed("permissionPreset", preset))
        if (conversationScoped) {
          var isDefaultPreset = preset === defaultPreset;
          if (cascadeId) {
            updateConversationAnnotations({
              cascadeId: cascadeId,
              annotations: {
                permissionPreset: isDefaultPreset
                  ? codeiumCommonPb.AgentPermissionPreset.UNSPECIFIED
                  : toAgentPermissionPresetEnum(preset),
              },
              onError: {
                action: "set-permissions",
              },
            });
          } else {
            setPermissionPresetOverride(projectKey, isDefaultPreset ? null : preset);
          }
        } else if (isUsingGlobal) {
          if (shouldUseCloudSettings) selectCloudPreset(preset);
          else {
            preset = {
              ...permissionPresets[preset].prefValues,
            };
            isDefaultPreset = preset.nonWorkspaceFileAccessPolicy;
            if (isDefaultPreset != null)
              preset.nonWorkspaceFileAccessPolicy = clampFileAccessPolicy(
                isDefaultPreset,
                outsideWorkspaceFileAccessPolicy
              );
            getSettingsState()
              .setPrefValues(preset)
              .catch((error) => {
                recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
                showNotification({
                  title: `Failed to save settings: ${formatErrorMessage(error)}`,
                  tag: "permissions-preset-save-error",
                });
              });
          }
        } else applyPresetToProject(preset);
    },
    [
      isLocked,
      isProjectLoading,
      isSettingOptionAllowed,
      conversationScoped,
      defaultPreset,
      cascadeId,
      projectKey,
      updateConversationAnnotations,
      outsideWorkspaceFileAccessPolicy,
      isUsingGlobal,
      shouldUseCloudSettings,
      selectCloudPreset,
      getSettingsState,
      applyPresetToProject,
      recordError,
      showNotification,
    ]
  );
  return {
    effectivePreset: effectivePreset,
    globalPreset: globalPreset2,
    isUsingGlobal: isUsingGlobal,
    lockedReason: lockedReason,
    defaultPreset: defaultPreset,
    hasOverride: conversationPreset !== undefined,
    conversationScoped: conversationScoped,
    defaultSource: isUsingGlobal ? (isCloudProject ? "cloud" : "local") : "project",
    defaultProjectName: isUsingGlobal ? undefined : projectState?.project?.name,
    presetOptions: explicitPreset,
    sandboxHint: autoExecutionPolicy,
    selectPreset: owningSidecar,
    environmentLabel: environmentLabel,
    isCloudEnabled: isCloudEnabled,
    isCloudProject: isCloudProject,
    clearOverride: clearOverride,
  };
}
function PermissionsPresetSelector({
  conversationId: conversationId,
  dropdownPlacement = "bottom-end",
}) {
  var {
      effectivePreset: effectivePreset,
      globalPreset: globalPreset,
      isUsingGlobal: isUsingGlobal,
      lockedReason: lockedReason,
      defaultPreset: defaultPreset,
      hasOverride: hasOverride,
      conversationScoped: conversationScoped,
      defaultSource: defaultSource,
      defaultProjectName: defaultProjectName,
      presetOptions: presetOptions,
      sandboxHint: sandboxHint,
      selectPreset: selectPreset,
      clearOverride: clearOverride,
      environmentLabel: environmentLabel,
      isCloudEnabled: isCloudEnabled,
      isCloudProject: isCloudProject,
    } = usePermissionsPresetSelector(conversationId),
    projectTerminology = useProjectTerminology();
  dropdownPlacement = dropdownPlacement.startsWith("top") ? "top" : "bottom";
  var presetLabel = permissionPresets[effectivePreset].label,
    id = React.useId(),
    id2 = React.useId(),
    {
      isSettingOptionAllowed: isSettingOptionAllowed,
      getSettingDisabledReason: getSettingDisabledReason,
    } = useAdminSettingsPolicy({
      ignoreLocalSandbox: isCloudProject,
    }),
    overrideTooltip = conversationScoped
      ? "Only this conversation uses this preset."
      : `This ${projectTerminology.lowercase} overrides your global permission settings.`;
  conversationId = conversationScoped ? hasOverride && !!conversationId : !isUsingGlobal;
  var groupLabel = conversationScoped
    ? "This Conversation"
    : `${projectTerminology.capitalized} Settings`;
  groupLabel = conversationId ? groupLabel : environmentLabel;
  var isLocked = lockedReason !== undefined;
  presetLabel = (
    <button
      type="button"
      aria-disabled={isLocked ? "true" : undefined}
      data-testid="permissions-selector-trigger"
      aria-label={
        isLocked
          ? `Agent permissions preset: ${presetLabel}, ${lockedReason}`
          : `Agent permissions preset selector, current: ${presetLabel}`
      }
      className={joinClassNames(
        "flex cursor-pointer items-center h-7 gap-1 rounded-full pl-2 [&:has(>[data-icon]:first-child)]:pl-1.5 [&:has(>svg:first-child)]:pl-1.5 [&:has(>.google-symbols:first-child)]:pl-1.5 pr-1 text-sm text-secondary-foreground select-none outline-none hover:bg-secondary transition-colors",
        "shrink-0 whitespace-nowrap @max-[400px]/input-footer:w-7 @max-[400px]/input-footer:justify-center @max-[400px]/input-footer:!p-1.5",
        isLocked && "!cursor-not-allowed opacity-50 hover:!bg-transparent"
      )}
    >
      <PermissionPresetIcon
        preset={effectivePreset}
        className="@max-[400px]/input-footer:!h-4 @max-[400px]/input-footer:!w-4"
      />
      <span className="@max-[400px]/input-footer:hidden">{presetLabel}</span>
      {!isLocked && (
        <SymbolIcon
          name="keyboard_arrow_down"
          size={14}
          className="shrink-0 @max-[400px]/input-footer:hidden"
        />
      )}
    </button>
  );
  return isLocked ? (
    <span data-tooltip-id={id} className="inline-flex shrink-0">
      {presetLabel}
      <CompactTooltipBaseUi id={id} place="top">
        {lockedReason}
      </CompactTooltipBaseUi>
    </span>
  ) : (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{presetLabel}</DropdownMenuTrigger>
      <DropdownMenuContent
        side={dropdownPlacement}
        align="end"
        offset={6}
        data-testid="permissions-menu"
        aria-describedby={sandboxHint ? id2 : undefined}
      >
        <DropdownMenuGroup data-testid="permissions-project-options">
          {(conversationScoped || !isUsingGlobal || isCloudEnabled) && (
            <div className="flex items-center gap-1 px-2 pb-1 select-none">
              <OverlayMenuGroupLabel className="!p-0 !pb-0 truncate">
                {groupLabel}
              </OverlayMenuGroupLabel>
              {conversationId && (
                <>
                  <span
                    data-testid="permissions-override-info-icon"
                    data-tooltip-id={id}
                    role="img"
                    aria-label={overrideTooltip}
                    className="inline-flex items-center text-muted-foreground hover:text-foreground cursor-default"
                  >
                    <SymbolIcon name="info" size={13} />
                  </span>
                  <CompactTooltipBaseUi id={id} place="top">
                    <span className="max-w-[240px] block whitespace-normal">{overrideTooltip}</span>
                  </CompactTooltipBaseUi>
                </>
              )}
            </div>
          )}
          {presetOptions.map((preset) => {
            var presetConfig = permissionPresets[preset],
              disabled = !isSettingOptionAllowed("permissionPreset", preset),
              disabledReason = disabled
                ? getSettingDisabledReason("permissionPreset", preset)
                : undefined,
              id2 = disabledReason ? `${id}-${preset}` : undefined;
            return (
              <React.Fragment key={preset}>
                <DropdownMenuItem
                  size="lg"
                  data-testid={`permissions-preset-option-${preset}`}
                  disabled={disabled}
                  data-tooltip-id={id2}
                  selected={effectivePreset === preset}
                  icon={<PermissionPresetIcon preset={preset} size={18} />}
                  description={presetConfig.description}
                  onClick={() => {
                    if (!disabled) {
                      selectPreset(preset);
                    }
                  }}
                >
                  {conversationScoped && preset === defaultPreset ? (
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className="truncate">{presetConfig.label}</span>
                      <span data-testid="permissions-default-tag">
                        <OptionTagBadge
                          option={{
                            tagTitle: "Default",
                            tagDescription:
                              defaultSource === "project"
                                ? `${defaultProjectName || projectTerminology.capitalized} setting`
                                : defaultSource === "cloud"
                                  ? "Your Remote setting"
                                  : "Your This Computer setting",
                          }}
                        />
                      </span>
                    </span>
                  ) : (
                    presetConfig.label
                  )}
                </DropdownMenuItem>
                {disabledReason && id2 && (
                  <CompactTooltipBaseUi id={id2} place="left">
                    {disabledReason}
                  </CompactTooltipBaseUi>
                )}
              </React.Fragment>
            );
          })}
          {!conversationScoped && !isUsingGlobal && (
            <>
              <MenuSeparator />
              <DropdownMenuItem
                size="lg"
                data-testid="permissions-use-global-settings"
                icon={<PermissionPresetIcon preset={globalPreset} size={18} />}
                description={permissionPresets[globalPreset].label}
                onClick={clearOverride}
              >
                Use Global Settings
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuGroup>
        {sandboxHint && (
          <>
            <MenuSeparator />
            <div
              id={id2}
              data-testid="permissions-sandbox-hint"
              className="flex w-0 min-w-full gap-1.5 px-2 py-1 text-sm text-muted-foreground select-none"
            >
              <SymbolIcon name="info" size={18} className="shrink-0" />
              <span>{sandboxHint}</span>
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
const CONTEXT_WINDOW_USAGE_SELECTOR = {
  selector: (state) => state?.contextWindowUsage,
};
function formatCompactContextTokens(n) {
  var value = Number(n);
  if (!Number.isFinite(value) || value <= 0) return "0";
  if (value < 1000) return String(Math.round(value));
  if (value < 10000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  if (value < 999500) return `${Math.round(value / 1000)}k`;
  var millions = value / 1000000;
  var rounded = Math.round(millions * 10) / 10;
  return `${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)}M`;
}
function inferFallbackMaxContextTokens(modelConfig) {
  var opts = modelConfig?.contextWindowOptions;
  if (Array.isArray(opts) && opts.length > 0) {
    for (var i = 0; i < opts.length; i++) {
      var candidate = Number(
        opts[i]?.maxContextTokens ??
          opts[i]?.maxTokens ??
          opts[i]?.contextWindowTokens ??
          opts[i]?.tokenLimit ??
          0
      );
      if (candidate > 0) return candidate;
    }
  }
  var name = `${modelConfig?.label ?? ""} ${modelConfig?.modelId ?? ""}`.toLowerCase();
  if (name.includes("claude")) return 200000;
  if (name.includes("gemini") || name.includes("gpt") || name.includes("o3") || name.includes("o4")) {
    return 1048576;
  }
  return 200000;
}
function stripThinkingLabelSuffix(label) {
  return String(label ?? "")
    .trim()
    .replace(/\s*\((?:xhigh|high|medium|low|minimal|thinking)\)\s*$/i, "")
    .trim()
    .toLowerCase();
}
function stripThinkingModelIdSuffix(modelId) {
  var id = String(modelId ?? "").trim().toLowerCase();
  var stripped = id.replace(/-(?:xhigh|high|medium|low|minimal|thinking)$/i, "");
  if (stripped !== id && stripped.endsWith("-tiered") && stripped.length > "-tiered".length) {
    stripped = stripped.slice(0, -"-tiered".length);
  }
  return stripped;
}
function resolveModelCompactionEntry(compactionState, modelConfig) {
  var models = compactionState?.models;
  if (!Array.isArray(models) || models.length === 0 || !modelConfig) {
    return undefined;
  }
  var cfgModelId = String(modelConfig.modelId ?? "").trim().toLowerCase();
  if (cfgModelId) {
    var cfgBaseId = stripThinkingModelIdSuffix(cfgModelId);
    var byId = models.find(
      (m) =>
        m &&
        (String(m.modelId ?? "").toLowerCase() === cfgModelId ||
          String(m.modelId ?? "").toLowerCase() === cfgBaseId ||
          (Array.isArray(m.variantModelIds) &&
            m.variantModelIds.some((vid) => String(vid ?? "").toLowerCase() === cfgModelId)))
    );
    if (byId) return byId;
  }
  var cfgEnumVal = Number(modelConfig.value ?? 0);
  if (Number.isFinite(cfgEnumVal) && cfgEnumVal > 0) {
    var byEnum = models.find(
      (m) =>
        m &&
        (Number(m.modelEnumValue ?? 0) === cfgEnumVal ||
          (Array.isArray(m.modelEnumValues) &&
            m.modelEnumValues.some((ev) => Number(ev) === cfgEnumVal)))
    );
    if (byEnum) return byEnum;
  }
  var cfgLabel = String(modelConfig.label ?? "").trim().toLowerCase();
  var cfgBaseLabel = stripThinkingLabelSuffix(modelConfig.label);
  if (cfgLabel) {
    var byLabel = models.find((m) => {
      if (!m) return false;
      var dn = String(m.displayName ?? "").trim().toLowerCase();
      return dn === cfgLabel || (cfgBaseLabel && dn === cfgBaseLabel);
    });
    if (byLabel) return byLabel;
  }
  return undefined;
}
function inferFallbackCompactionThreshold(modelConfig, reportedMaxContextTokens) {
  var maxCtx = Number(reportedMaxContextTokens ?? 0);
  if (!(maxCtx > 0)) {
    maxCtx = inferFallbackMaxContextTokens(modelConfig);
  }
  var name = `${modelConfig?.label ?? ""} ${modelConfig?.modelId ?? ""}`.toLowerCase();
  var isClaude =
    name.includes("claude") ||
    name.includes("opus") ||
    name.includes("sonnet") ||
    name.includes("haiku");
  if (isClaude) {
    var reserve = maxCtx >= 900000 ? 128000 : 64000;
    var avail = maxCtx - reserve;
    return avail > 0 ? avail : Math.round(maxCtx * 0.75);
  }
  var nonClaudeAvail = maxCtx - 40000;
  if (nonClaudeAvail <= 0) {
    return maxCtx > 0 ? Math.round(maxCtx * 0.75) : 256000;
  }
  return Math.min(256000, nonClaudeAvail);
}
function ContextWindowRingIndicator({
  conversationId: conversationId,
  currentModelConfig: currentModelConfig,
}) {
  var agentStateProvider = useAgentStateProvider(conversationId),
    usage = useObservableSelector(agentStateProvider, CONTEXT_WINDOW_USAGE_SELECTOR),
    compactionState = usePrefValue("modelCompactionSettings"),
    tooltipId = React.useId(),
    usedTokens = Math.max(0, Number(usage?.estimatedTokensUsed ?? 0)),
    modelEntry = resolveModelCompactionEntry(compactionState, currentModelConfig),
    reportedMaxContext = Number(usage?.maxContextTokens ?? 0),
    modelMaxContext =
      Number(modelEntry?.maxContextTokens ?? 0) > 0
        ? Number(modelEntry.maxContextTokens)
        : reportedMaxContext > 0
          ? reportedMaxContext
          : inferFallbackMaxContextTokens(currentModelConfig),
    compactionLimitTokens = Number(modelEntry?.effectiveCompactionThreshold ?? 0);
  if (!(compactionLimitTokens > 0)) {
    compactionLimitTokens = inferFallbackCompactionThreshold(
      currentModelConfig,
      reportedMaxContext
    );
  }
  var rawRatio =
      compactionLimitTokens > 0
        ? Math.min(1, Math.max(0, usedTokens / compactionLimitTokens))
        : 0,
    usedPct = usedTokens > 0 && rawRatio < 0.01 ? 1 : Math.round(rawRatio * 100),
    leftPct = Math.max(0, 100 - usedPct),
    radius = 7.2,
    circumference = 2 * Math.PI * radius,
    visualRatio = usedTokens > 0 ? Math.min(1, Math.max(rawRatio, 0.045)) : 0,
    dashOffset = circumference * (1 - visualRatio),
    arcColor = usedPct >= 90 ? "#ef4444" : usedPct >= 75 ? "#f59e0b" : "currentColor",
    arcOpacity = usedPct >= 75 ? 1 : 0.95,
    formattedUsed = formatCompactContextTokens(usedTokens),
    formattedLimit = formatCompactContextTokens(compactionLimitTokens),
    formattedModelMax = formatCompactContextTokens(modelMaxContext),
    showModelMaxNote = modelMaxContext > 0 && modelMaxContext !== compactionLimitTokens;
  return (
    <>
      <span
        role="img"
        tabIndex={0}
        data-testid="context-window-ring-indicator"
        data-tooltip-id={tooltipId}
        aria-label={`Context window: ${usedPct}% used (${leftPct}% left), ${formattedUsed} / ${formattedLimit} tokens until auto-compaction`}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-secondary-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-default select-none outline-none"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="block"
        >
          <circle
            cx="10"
            cy="10"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="2.4"
          />
          {visualRatio > 0 && (
            <circle
              cx="10"
              cy="10"
              r={radius}
              fill="none"
              stroke={arcColor}
              strokeOpacity={arcOpacity}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 10 10)"
              style={{
                transition: "stroke-dashoffset 220ms ease, stroke 220ms ease",
              }}
            />
          )}
        </svg>
      </span>
      <CompactTooltipBaseUi
        id={tooltipId}
        place="top"
        delayShow={80}
        className="!rounded-xl !px-3.5 !py-2 !shadow-lg"
      >
        <div className="flex flex-col items-center text-center leading-[1.45] text-[12.5px] whitespace-nowrap select-none">
          <span className="text-muted-foreground">Context window:</span>
          <span className="text-foreground font-medium">
            {usedPct}% used ({leftPct}% left)
          </span>
          <span className="text-foreground">
            {formattedUsed} / {formattedLimit} tokens used
          </span>
          {showModelMaxNote && (
            <span className="text-[11px] text-muted-foreground mt-0.5">
              {`Auto-compact at ${formattedLimit} (model max ${formattedModelMax})`}
            </span>
          )}
        </div>
      </CompactTooltipBaseUi>
    </>
  );
}
function useHasAgentScript(conversationId) {
  var conversationAgentScript = useConversationAgentScript(conversationId),
    selector = useSelector((state) => selectAgentScriptItem(state));
  return !!(conversationId ? conversationAgentScript : selector)?.source?.case;
}
function PreviewExternalLink({ href: href, children: children }) {
  var handleClick = usePreviewLinkClickHandler(href);
  return (
    <LinkWrapper href={href} as="span">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="text-link underline"
      >
        {children}
      </a>
    </LinkWrapper>
  );
}
function SshOpenChromeStep({ steps: steps, cloudtopRemoteDesktopLink: cloudtopRemoteDesktopLink }) {
  return (
    <span>
      {steps.openChrome}
      {cloudtopRemoteDesktopLink && (
        <>
          {" "}
          {steps.cloudtopLead}{" "}
          <PreviewExternalLink href={cloudtopRemoteDesktopLink.url}>
            {cloudtopRemoteDesktopLink.label}
          </PreviewExternalLink>
          .
        </>
      )}
    </span>
  );
}
function useDefaultAutonomousModeToggle() {
  return DEFAULT_AUTONOMOUS_MODE_TOGGLE;
}
export function useAutonomousModeToggle(a) {
  return (useBuildBindings()?.autonomousMode?.useToggle ?? useDefaultAutonomousModeToggle)(a);
}
function resolveDefaultBestOfNModels(selector, fallbackModel, bestOfNDefaultModelId) {
  return bestOfNDefaultModelId === undefined || selector.length === 0
    ? []
    : (selector = selector.find((item) => item.modelId === bestOfNDefaultModelId))
      ? [selector]
      : fallbackModel
        ? [fallbackModel]
        : [];
}
function serializeBestOfNModels(models) {
  return JSON.stringify(
    models.map((item) => ({
      label: item.label,
      modelId: item.modelId,
    }))
  );
}
function findMatchingModelConfig(item2, selector) {
  if (item2.modelId) {
    let matchedConfig = selector.find((item) => item.modelId === item2.modelId);
    if (matchedConfig) return matchedConfig;
  }
  return selector.find((item) => item.label === item2.label);
}
function isSerializedModelRef(value) {
  return typeof value === "object" && value !== null && typeof value.label === "string";
}
function deserializeBestOfNModels(serialized, selector) {
  try {
    var parsed = JSON.parse(serialized);
  } catch {
    return;
  }
  if (Array.isArray(parsed) && parsed.every(isSerializedModelRef)) {
    serialized = parsed
      .map((item) => findMatchingModelConfig(item, selector))
      .filter((item) => item !== undefined);
    return serialized.length > 0 || parsed.length === 0 ? serialized : undefined;
  }
}
function useBestOfNDefaultModelId() {
  var provider = React.useMemo(() => {
    try {
      return getMendelStringProvider("best-of-n-default-model-id");
    } catch {}
  }, []);
  return useObservableState(provider);
}
function parsePersistedNumber(value) {
  return Number(value) || 0;
}
function useBestOfNNudgeBanner({
  conversationId: id,
  isBattleMode: isBattleMode,
  isBestOfNEnabled: isBestOfNEnabled,
  isBattleConversation: isBattleConversation,
  isRunning: isRunning,
  isLoading: isLoading,
  getTrajectoryLength: getTrajectoryLength,
  logEvent: logEvent,
  setIsBestOfNEnabled: setIsBestOfNEnabled,
  setNumForks: setNumForks,
  setSelectedBestOfNModels: setSelectedBestOfNModels,
  defaultBestOfNModels: defaultBestOfNModels,
  isBestOfNSupported = true,
}) {
  var [triggeredConvo, setTriggeredConvo] = React.useState(null),
    [dismissedConvo, setDismissedConvo] = React.useState(null),
    ref = React.useRef(null),
    isTriggeredForConvo = triggeredConvo !== null && triggeredConvo.id === id,
    isDismissedForConvo = dismissedConvo !== null && dismissedConvo.id === id,
    [nudgeDismissedAt, setNudgeDismissedAt] = usePersistentState(
      "jetski.bestOfN.nudgeDismissedAt",
      String,
      parsePersistedNumber,
      0
    ),
    handlePromptTextChange = useMendelIntParam("best-of-nudge-dismiss-cooldown-days", 10),
    isInDismissCooldown = Date.now();
  isInDismissCooldown =
    nudgeDismissedAt > 0 &&
    isInDismissCooldown >= nudgeDismissedAt &&
    isInDismissCooldown - nudgeDismissedAt < handlePromptTextChange * 864e5;
  var mendelIntParam = useMendelIntParam("best-of-nudge-length-threshold", 150),
    ref2 = React.useRef(false);
  handlePromptTextChange = React.useCallback(
    (current) => {
      var prevTriggeredConvo = ref.current,
        wasTriggeredForConvo = prevTriggeredConvo !== null && prevTriggeredConvo.id === id;
      current =
        current.length >= mendelIntParam
          ? wasTriggeredForConvo
            ? prevTriggeredConvo
            : {
                id: id,
              }
          : null;
      if (current !== prevTriggeredConvo) {
        ref.current = current;
        setTriggeredConvo(current);
      }
    },
    [mendelIntParam, id]
  );
  var onDismiss = React.useCallback(() => {
      setDismissedConvo({
        id: id,
      });
      setNudgeDismissedAt(Date.now());
      logEvent(analyticsEvents.BEST_OF_N_RECOMMENDATION_BANNER, {
        extra: {
          convoId: id ?? "",
          trajectoryId: id ?? "",
          stepIndex: String(getTrajectoryLength()),
          action: "reject",
        },
      });
    }, [logEvent, id, getTrajectoryLength, setNudgeDismissedAt]),
    onEnable = React.useCallback(() => {
      setDismissedConvo({
        id: id,
      });
      setIsBestOfNEnabled(true);
      setNumForks(2);
      if (defaultBestOfNModels.length > 0) {
        setSelectedBestOfNModels(defaultBestOfNModels);
      }
      logEvent(analyticsEvents.BEST_OF_N_RECOMMENDATION_BANNER, {
        extra: {
          convoId: id ?? "",
          trajectoryId: id ?? "",
          stepIndex: String(getTrajectoryLength()),
          action: "accept",
        },
      });
    }, [
      setIsBestOfNEnabled,
      setNumForks,
      defaultBestOfNModels,
      setSelectedBestOfNModels,
      logEvent,
      id,
      getTrajectoryLength,
    ]),
    current =
      isBestOfNSupported &&
      isTriggeredForConvo &&
      !isBattleMode &&
      !isBestOfNEnabled &&
      !isBattleConversation &&
      !isDismissedForConvo &&
      !isInDismissCooldown &&
      !isRunning &&
      !isLoading;
  React.useEffect(() => {
    if (current && !ref2.current) {
      logEvent(analyticsEvents.BEST_OF_N_RECOMMENDATION_BANNER, {
        extra: {
          convoId: id ?? "",
          trajectoryId: id ?? "",
          stepIndex: String(getTrajectoryLength()),
          action: "show",
        },
      });
    }
    ref2.current = current;
  }, [current, logEvent, id, getTrajectoryLength]);
  isBattleMode = React.useMemo(
    () =>
      current
        ? {
            onEnable: onEnable,
            onDismiss: onDismiss,
          }
        : undefined,
    [current, onEnable, onDismiss]
  );
  return {
    handlePromptTextChange: handlePromptTextChange,
    bestOfNConfig: isBattleMode,
  };
}
function useSendImmediatelyNoticeTrigger(conversationId, cancelsActiveQuestion) {
  var context = React.useContext(SendImmediatelyNoticeContext2),
    storageService = useToolkitServicesContext().core.storageService,
    getSettingsState = useGetSettingsState(),
    sendImmediatelyByDefault =
      useFeatureManager().get("inputComponent")?.sendImmediatelyByDefault ?? false,
    isNotFullyIdle = useOptimisticTrajectorySelector(conversationId, {
      selector: selector3,
    }),
    steerOnly = useIsCoordinator(conversationId);
  return useEventCallback((noticeParams) => {
    var hasSeenNotice = () =>
        storageService.get("jetbox_send_immediately_notice_seen") !== undefined,
      shouldShowNotice =
        !hasSeenNotice() &&
        shouldShowSendImmediatelyNotice({
          ...noticeParams,
          preference: getSettingsState().getPrefValue("queuedMessageDeliveryStrategy"),
          sendImmediatelyByDefault: sendImmediatelyByDefault,
          isNotFullyIdle: isNotFullyIdle,
          steerOnly: steerOnly,
          cancelsActiveQuestion: cancelsActiveQuestion,
        });
    return () => {
      context?.clear();
      if (conversationId && shouldShowNotice && !hasSeenNotice()) {
        context?.raise(conversationId);
      }
    };
  });
}
async function createWorktreeForWorkspace({
  workspaceUri: workspaceUri,
  items: items,
  media: media,
  worktreeName: worktreeName,
  createWorktree: createWorktree,
  getRepoInfos: getRepoInfos,
}) {
  let repoInfo = (await getRepoInfos(workspaceUri))?.repos?.[0],
    name = repoInfo?.branches?.find((branch) => branch.isCurrentBranch)?.name ?? "main";
  return (
    await createWorktree({
      repoUri: repoInfo?.repoUri ?? workspaceUri,
      baseBranchName: name,
      items: items,
      media: media,
      worktreeName: worktreeName,
    })
  ).worktreeDirUri;
}
function resolveMessageDeliveryStrategy(options) {
  if (options.steerOnly || options.isNotFullyIdle === false)
    return cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION;
  var strategy = options.deliveryStrategyPreference ?? cortexPb.MessageDeliveryStrategy.WHEN_IDLE;
  if (strategy === cortexPb.MessageDeliveryStrategy.UNSPECIFIED) {
    strategy = cortexPb.MessageDeliveryStrategy.WHEN_IDLE;
  }
  if (options.triggerEvent?.altKey) {
    strategy =
      strategy === cortexPb.MessageDeliveryStrategy.WHEN_IDLE
        ? cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
        : cortexPb.MessageDeliveryStrategy.WHEN_IDLE;
  }
  return strategy;
}
async function resolveMessageSendIntent(params) {
  let deliveryStrategy = resolveMessageDeliveryStrategy(params);
  if (params.draftSideQuestion) {
    let question = formatTextOrScopeItems(params.items).trim();
    if (!question && params.media.length === 0) return;
    if (params.parentTrajectoryLength <= 0) {
      params.onValidationError?.(
        "Send a message in the main conversation first to start a side question"
      );
      return;
    }
    return {
      type: 4,
      cascadeId: params.draftSideQuestion.parentCascadeId,
      draftScope: params.draftSideQuestion.draftScope,
      replaceWithTabId: params.draftSideQuestion.replaceWithTabId,
      question: question,
      items: params.items,
      composerItems: params.items,
      media: params.media,
      modelConfig: params.currentModelConfig,
      startStepIndex: params.parentTrajectoryLength,
    };
  }
  let btwCommand = params.conversationId ? params.detectBtwCommand?.(params.items) : undefined;
  if (btwCommand) {
    let question = btwCommand.question.trim();
    if (!question && params.media.length === 0) {
      params.onValidationError?.("Enter a side question after /btw");
      return;
    }
    return {
      type: 4,
      cascadeId: params.conversationId,
      question: question,
      items: btwCommand.items,
      composerItems: params.items,
      media: params.media,
      modelConfig: params.currentModelConfig,
      startStepIndex: params.parentTrajectoryLength,
    };
  }
  let enableHelpCommand = params.enableHelpCommand ?? false;
  if (enableHelpCommand && params.conversationId) {
    let helpCommand = extractHelpCommandQuestion(params.items);
    if (helpCommand)
      return {
        type: 4,
        cascadeId: params.conversationId,
        mode: "help",
        question:
          helpCommand.question ||
          "Help me self-troubleshoot an issue, configure Jetski, or file a bug or feature request from this conversation.",
        modelConfig: params.currentModelConfig,
        startStepIndex: params.parentTrajectoryLength,
      };
  }
  if (
    params.triggerEvent?.shiftKey &&
    (params.triggerEvent?.metaKey || params.triggerEvent?.ctrlKey)
  ) {
    if (params.battleConversationIds && params.battleConversationIds.length > 0)
      return {
        type: 1,
        cascadeId: params.battleConversationIds,
        items: params.items,
        media: params.media,
        deliveryStrategy: resolveMessageDeliveryStrategy({
          ...params,
          isNotFullyIdle: undefined,
        }),
      };
  } else {
    var projectId = params.projectId;
    if (params.isMagicWorkspaceSelected) {
      let projectId2 = generateUuid2();
      projectId = projectId2;
      var magicProject = {
        projectId: projectId2,
        vcsType: params.magicWorkspaceVcsType,
      };
    } else {
      if (params.pseudoProjectPayload && !params.conversationId)
        return {
          type: 6,
          items: params.items,
          media: params.media,
          pseudoProjectPayload: params.pseudoProjectPayload,
          permissionPreset: params.homePermissionPreset,
        };
      if (params.resolvePendingNewWorkspace) {
        let pendingNewWorkspace = await params.resolvePendingNewWorkspace(
          params.items,
          params.media
        );
        if (!pendingNewWorkspace) {
          params.onValidationError?.("Failed to create new workspace");
          return;
        }
        projectId = pendingNewWorkspace.projectId;
        var workspaceUri = pendingNewWorkspace.workspaceUri;
        var agentWorkspaceUri = pendingNewWorkspace.agentWorkspaceUri;
      }
    }
    if (
      !params.conversationId &&
      !params.finalizeProjectResources &&
      params.resolveBackgroundWorkspace &&
      (params.selectedEnvironment === 2 || params.selectedEnvironment === 4)
    ) {
      let backgroundWorkspace = await params.resolveBackgroundWorkspace({
        environment: params.selectedEnvironment,
        items: params.items,
        media: params.media,
      });
      if (backgroundWorkspace) {
        if (backgroundWorkspace.workspaceUri) {
          workspaceUri = backgroundWorkspace.workspaceUri;
        }
        if (backgroundWorkspace.agentWorkspaceUri) {
          agentWorkspaceUri = backgroundWorkspace.agentWorkspaceUri;
        }
      }
    }
    var rewrittenItems =
        enableHelpCommand && !params.conversationId
          ? rewriteHelpCommandChunks(params.items)
          : undefined,
      items = rewrittenItems ?? params.items,
      shouldStartBattle =
        rewrittenItems === undefined &&
        !params.isBattleConversation &&
        params.isBestOfNEnabled &&
        params.selectedBattleModels.length >= 1;
    if (!projectId)
      if (params.enableStandaloneConversations || (params.conversationId && !shouldStartBattle))
        projectId = "outside-of-project";
      else {
        params.onValidationError?.("Select workspace to send message");
        return;
      }
    if (shouldStartBattle) {
      let battleFinalization = magicProject ? undefined : startProjectResourceFinalization(params);
      return {
        type: 2,
        items: params.items,
        media: params.media,
        environment: params.selectedEnvironment ?? 1,
        workspaceUri: workspaceUri,
        agentWorkspaceUri: agentWorkspaceUri,
        parentCascadeId: params.conversationId,
        battleConfig: buildBattleConfig(
          params.selectedBattleModels,
          params.numForks,
          params.battleHarnesses
        ),
        projectEnvironmentConfig: battleFinalization?.projectEnvironmentConfig,
        magicProject: magicProject,
        deliveryStrategy: deliveryStrategy,
        permissionPreset: params.conversationId ? undefined : params.homePermissionPreset,
      };
    }
    if (!params.conversationId) {
      let resourceFinalization = magicProject
        ? undefined
        : startProjectResourceFinalization({
            ...params,
            items: items,
          });
      return {
        type: 0,
        items: items,
        media: params.media,
        projectId: projectId,
        environment: params.selectedEnvironment ?? 1,
        workspaceUri: workspaceUri,
        agentWorkspaceUri: agentWorkspaceUri,
        projectEnvironmentConfig: resourceFinalization?.projectEnvironmentConfig,
        newEnvironmentId: resourceFinalization?.newEnvironmentId,
        newEnvironmentKind: resourceFinalization?.newEnvironmentKind,
        magicProject: magicProject,
        abortController: resourceFinalization?.abortController,
        deliveryStrategy: deliveryStrategy,
        permissionPreset: params.homePermissionPreset,
      };
    }
    return {
      type: 1,
      cascadeId: params.conversationId,
      items: params.items,
      media: params.media,
      deliveryStrategy: deliveryStrategy,
      commentOverrides: params.commentOverrides,
      ...(params.commentOverrides
        ? {
            resend: "send-now",
          }
        : {}),
    };
  }
}
function stripHelpLeadKeyword(text) {
  return text.replace(/^\s*(?:ask|debug|troubleshoot)(?:\s+|$)/i, (match) =>
    /\s$/.test(match) ? " " : ""
  );
}
function extractHelpCommandQuestion(items) {
  var helpIndex = items.findIndex(
    (item) =>
      item.chunk.case === "item" &&
      item.chunk.value.scopeItem.case === "slashCommand" &&
      item.chunk.value.scopeItem.value.info?.name === "help"
  );
  if (helpIndex !== -1) {
    var c = [];
    for (var d = 0; d < items.length; d++) {
      if (d === helpIndex) continue;
      var f = items[d];
      if (f.chunk.case === "text") {
        f = d === helpIndex + 1 ? stripHelpLeadKeyword(f.chunk.value) : f.chunk.value;
        if (
          (f =
            d === helpIndex + 1 && c.length > 0 && /\s$/.test(c[c.length - 1]) && /^\s/.test(f)
              ? f.replace(/^\s+/, "")
              : f)
        ) {
          c.push(f);
        }
      } else {
        if (f.chunk.case === "item") {
          c.push(formatScopeItemMarkdown(f.chunk.value));
        }
      }
    }
    return {
      question: c.join("").trim(),
    };
  }
  for (helpIndex = 0; helpIndex < items.length; helpIndex++) {
    c = items[helpIndex];
    if (c.chunk.case !== "text") continue;
    c = c.chunk.value.match(/^([\s\S]*?)(?:^|\s)\/help(?=\s|$)([\s\S]*)$/);
    if (!c) continue;
    d = [];
    for (f = 0; f < items.length; f++) {
      if (f === helpIndex) {
        var g = c[1] ?? "";
        let afterText = c[2] ? stripHelpLeadKeyword(c[2]) : "",
          combinedText = "";
        if (g.trim() && afterText.trim()) {
          combinedText = `${g.trimEnd()} ${afterText.trimStart()}`;
        } else {
          if (g.trim()) {
            combinedText = /\s$/.test(afterText) ? `${g.trimEnd()} ` : g.trimEnd();
          } else {
            if (afterText) {
              combinedText = afterText;
            }
          }
        }
        if (combinedText) {
          if (d.length > 0 && /\s$/.test(d[d.length - 1]) && /^\s/.test(combinedText)) {
            combinedText = combinedText.replace(/^\s+/, "");
          } else {
            if (d.length > 0 && !/\s$/.test(d[d.length - 1]) && !/^\s/.test(combinedText)) {
              combinedText = ` ${combinedText}`;
            }
          }
          if (combinedText) {
            d.push(combinedText);
          }
        }
        continue;
      }
      g = items[f];
      if (g.chunk.case === "text") {
        if (g.chunk.value) {
          d.push(g.chunk.value);
        }
      } else {
        if (g.chunk.case === "item") {
          d.push(formatScopeItemMarkdown(g.chunk.value));
        }
      }
    }
    return {
      question: d.join("").trim(),
    };
  }
}
function rewriteHelpCommandChunks(items) {
  var helpIndex = items.findIndex(
      (item) =>
        item.chunk.case === "item" &&
        item.chunk.value.scopeItem.case === "slashCommand" &&
        item.chunk.value.scopeItem.value.info?.name === "help"
    ),
    rewrittenItems = [];
  if (helpIndex !== -1) {
    var d = items.slice(helpIndex + 1).map((item, value) => {
      if (value !== 0 || item.chunk.case !== "text") return item;
      value = stripHelpLeadKeyword(item.chunk.value);
      return value === item.chunk.value
        ? item
        : create(codeiumCommonPb.TextOrScopeItemSchema, {
            chunk: {
              case: "text",
              value: value,
            },
          });
    });
    rewrittenItems.push(
      items[helpIndex],
      ...items.slice(0, helpIndex),
      ...d.filter(
        (item, index) => !(index === 0 && item.chunk.case === "text" && item.chunk.value === "")
      )
    );
  } else {
    helpIndex = -1;
    var beforeText = "";
    d = "";
    for (var g = 0; g < items.length; g++) {
      var helpMatch = items[g];
      if (helpMatch.chunk.case !== "text") continue;
      if (
        (helpMatch = helpMatch.chunk.value.match(/^([\s\S]*?)(?:^|\s)\/help(?=\s|$)([\s\S]*)$/))
      ) {
        helpIndex = g;
        beforeText = helpMatch[1] ?? "";
        d = helpMatch[2] ? stripHelpLeadKeyword(helpMatch[2]) : "";
        break;
      }
    }
    if (helpIndex === -1) return;
    rewrittenItems.push(
      create(codeiumCommonPb.TextOrScopeItemSchema, {
        chunk: {
          case: "item",
          value: create(codeiumCommonPb.ContextScopeItemSchema, {
            scopeItem: {
              case: "slashCommand",
              value: create(codeiumCommonPb.SlashCommandScopeItemSchema, {
                info: create(codeiumCommonPb.SlashCommandInfoSchema, {
                  name: "help",
                  type: codeiumCommonPb.SlashCommandType.SYSTEM,
                  icon: "help",
                }),
                argumentValues: {},
              }),
            },
          }),
        },
      }),
      ...items.slice(0, helpIndex)
    );
    g = helpIndex + 1 < items.length && /\s$/.test(d) ? " " : "";
    beforeText = beforeText.trim();
    d = d.trim();
    if ((d = beforeText && d ? `${beforeText} ${d}` : beforeText || d)) {
      beforeText = rewrittenItems[rewrittenItems.length - 1];
      rewrittenItems.push(
        create(codeiumCommonPb.TextOrScopeItemSchema, {
          chunk: {
            case: "text",
            value: `${beforeText?.chunk.case === "text" && /\s$/.test(beforeText.chunk.value) ? "" : " "}${d}${g}`,
          },
        })
      );
    } else {
      if (g) {
        d = rewrittenItems[rewrittenItems.length - 1];
        if (!(d?.chunk.case === "text" && /\s$/.test(d.chunk.value))) {
          rewrittenItems.push(
            create(codeiumCommonPb.TextOrScopeItemSchema, {
              chunk: {
                case: "text",
                value: " ",
              },
            })
          );
        }
      }
    }
    rewrittenItems.push(...items.slice(helpIndex + 1));
  }
  if (
    !rewrittenItems.some((item) => item.chunk.case === "text" && item.chunk.value.trim().length > 0)
  ) {
    rewrittenItems.push(
      create(codeiumCommonPb.TextOrScopeItemSchema, {
        chunk: {
          case: "text",
          value:
            " Help me self-troubleshoot an issue, configure Jetski, or file a bug or feature request about Jetski.",
        },
      })
    );
  }
  return rewrittenItems;
}
function startProjectResourceFinalization(params) {
  if (params.finalizeProjectResources) {
    var newEnvironmentKind = params.getNewProjectEnvironmentKind?.(),
      newEnvironmentId = newEnvironmentKind ? generateUuid2() : undefined,
      abortController = new AbortController(),
      projectEnvironmentConfig = params
        .finalizeProjectResources({
          newEnvironmentId: newEnvironmentId || "",
          items: params.items,
          media: params.media,
          signal: abortController.signal,
        })
        .catch((error) => {
          if (!abortController.signal.aborted) {
            let errorMessage = formatErrorMessage(error);
            params.onValidationError?.(errorMessage);
          }
          throw error;
        });
    return {
      newEnvironmentId: newEnvironmentId,
      newEnvironmentKind: newEnvironmentKind,
      projectEnvironmentConfig: projectEnvironmentConfig,
      abortController: abortController,
    };
  }
}
function useMessageSubmitHandler(params) {
  var showNotification = useShowNotification(),
    onValidationError = React.useCallback(
      (title) => {
        showNotification({
          title: title,
          tag: "send-intent-validation-error",
        });
      },
      [showNotification]
    ),
    { resolveIntent: resolveIntent } = useResolveMessageIntent({
      ...params,
      onValidationError: onValidationError,
    }),
    sendMessageIntent = useSendMessageIntent(params),
    sendImmediatelyNoticeTrigger = useSendImmediatelyNoticeTrigger(
      params.conversationId,
      params.cancelActiveQuestionBeforeSend !== undefined
    );
  return React.useCallback(
    async (h, k, l, triggerEvent, deliveryStrategyOverride, p) => {
      var q = (l = identity);
      try {
        let intent = q(await l(resolveIntent(h, k, triggerEvent, deliveryStrategyOverride, p)));
        if (intent) {
          var showSendImmediatelyNotice = sendImmediatelyNoticeTrigger({
            intent: intent,
            triggerEvent: triggerEvent,
            deliveryStrategyOverride: deliveryStrategyOverride,
          });
          if (q(await l(sendMessageIntent(intent))).status === "sent") {
            showSendImmediatelyNotice();
          }
        }
      } finally {
        l();
      }
    },
    [resolveIntent, sendMessageIntent, sendImmediatelyNoticeTrigger]
  );
}
function buildBranchSelectorState({
  mode: mode,
  repo: repo,
  savedBranch: savedBranch,
  pendingBranch: pendingBranch,
}) {
  var label = repo?.currentBranch ? undefined : repo?.headCommit,
    currentBranch = repo?.currentBranch ?? label;
  savedBranch = mode === "local" ? undefined : savedBranch;
  var value =
    mode === "previousWorktree" ? currentBranch : pendingBranch || savedBranch || currentBranch;
  pendingBranch =
    label && value === label
      ? {
          value: label,
          label: `Detached at ${label.slice(0, 7)}`,
        }
      : undefined;
  var branchWorktrees = mode === "local" ? repo?.branchWorktrees : undefined;
  pendingBranch = [
    ...(pendingBranch ? [pendingBranch] : []),
    ...[...new Set(repo?.branches ?? [])].sort().map((value) => ({
      value: value,
      label: value,
      ...(branchWorktrees?.[value]
        ? {
            disabledReason: `Checked out in ${branchWorktrees[value]}`,
          }
        : {}),
    })),
  ];
  var selectedOption =
    pendingBranch.find((item) => item.value === value) ??
    (value
      ? {
          value: value,
          label: value,
        }
      : undefined);
  pendingBranch = selectedOption
    ? [selectedOption, ...pendingBranch.filter((item) => item !== selectedOption)]
    : pendingBranch;
  label = selectedOption?.label ?? (mode === "cloud" ? "Repo default" : undefined);
  var title =
      mode !== "cloud" && repo?.currentBranch && !repo.headCommit
        ? "No commits yet"
        : selectedOption?.label,
    interactive =
      mode !== "previousWorktree" &&
      ((mode === "cloud" && !repo?.branches.length) ||
        pendingBranch.filter((item) => !item.disabledReason).length >= 2);
  repo =
    mode === "cloud"
      ? repo?.branches.length
        ? undefined
        : repo?.isFetching
          ? "loading"
          : repo?.error
            ? "failed"
            : "empty"
      : undefined;
  return {
    visible:
      mode === "cloud" || currentBranch !== undefined || (mode === "newWorktree" && !!savedBranch),
    value: value,
    label: label,
    title: title,
    options: pendingBranch,
    interactive: interactive,
    listStatus: repo,
  };
}
function findResourceByFolderUri(resources, folderUri) {
  if (folderUri) {
    var matchedResource = resources.find((item) => getNormalizedFolderUri(item) === folderUri);
    if (matchedResource) return matchedResource;
    var githubFolderUri = parseGithubFolderUri(folderUri);
    if (githubFolderUri)
      return resources.find(
        (item) =>
          item.type.case === "remoteResource" &&
          item.type.value.type === "github/repo" &&
          normalizeRepoSlug(item.type.value.resourceId) === normalizeRepoSlug(githubFolderUri)
      );
  }
}
function getBranchSelectorAriaLabel(mode) {
  switch (mode) {
    case "local":
      return "Switch branch";
    case "newWorktree":
      return "Base branch for new worktree";
    case "previousWorktree":
      return "Worktree branch";
    case "cloud":
      return "Remote branch";
  }
}
function useRecentWorkspaces() {
  var excludeTrajectoryWorkspaces = {}.excludeTrajectoryWorkspaces,
    recentWorkspacesFeature = useFeatureManager().get("recentWorkspacesFeature"),
    observableState =
      useObservableState(recentWorkspacesFeature?.recentWorkspacesProvider) ??
      EMPTY_RECENT_WORKSPACES,
    selector = useSelector((state) => selectRecentWorkspaceUris(state)),
    isCloudWorkspaceUri = useBuildBindings()?.corpHost?.isCloudWorkspaceUri;
  return React.useMemo(
    () =>
      excludeTrajectoryWorkspaces
        ? observableState
        : mergeUniqueWorkspaceFolders(
            mapWorkspaceUrisToFolders(selector, isCloudWorkspaceUri),
            observableState
          ),
    [observableState, selector, excludeTrajectoryWorkspaces, isCloudWorkspaceUri]
  );
}
function mapWorkspaceUrisToFolders(selector, isCloudWorkspaceUri) {
  var folders = recentWorkspacesCache.get(selector);
  if (folders && folders.isCloudWorkspaceUri === isCloudWorkspaceUri) return folders.folders;
  folders = selector.map((uri) => ({
    uri: uri,
    label: getWorkspaceDisplayName(uri),
    kind: isCloudWorkspaceUri?.(uri) ? "workspace" : "folder",
  }));
  recentWorkspacesCache.set(selector, {
    isCloudWorkspaceUri: isCloudWorkspaceUri,
    folders: folders,
  });
  return folders;
}
function mergeUniqueWorkspaceFolders(workspaceFolders, observableState) {
  if (workspaceFolders.length === 0) return observableState;
  var set = new Set(observableState.map((item) => item.uri));
  return [...workspaceFolders.filter((item) => !set.has(item.uri)), ...observableState];
}
function getSortedProjectEnvironments(project2, trajectorySummaries) {
  var environments = project2?.environments?.environments ?? [];
  if (!project2 || environments.length === 0) return EMPTY_PROJECT_ENVIRONMENTS;
  var summaries = trajectorySummaries.summaries;
  trajectorySummaries = trajectorySummaries.indexes;
  var map = new Map(),
    map2 = new Map(),
    map3 = new Map();
  for (let env of environments) {
    if (!env.id) continue;
    var k = `${project2.id}\u0000${env.id}`,
      l = trajectorySummaries.byProjectEnvironment[k];
    if (!l) continue;
    map2.set(env.id, true);
    if (trajectorySummaries.unarchivedByProjectEnvironment[k]) {
      map3.set(env.id, true);
    }
    k = 0;
    for (let trajectoryId in l) {
      l = (l = summaries[trajectoryId].lastModifiedTime) ? timestampMs(l) : 0;
      if (l > k) k = l;
    }
    if (k > 0) {
      map.set(env.id, k);
    }
  }
  return environments
    .filter((item) => {
      var hasTrajectories = map2.get(item.id) || false;
      item = map3.get(item.id) || false;
      return !(hasTrajectories && !item);
    })
    .map((item) => ({
      envId: item.id ?? "",
      envLabel: item.name ?? "",
      resources: item.resources?.resources?.map(toProjectResource),
      lastModified: map.get(item.id) || 0,
    }))
    .sort((envA, envB) => envB.lastModified - envA.lastModified)
    .map(({ lastModified: lastModified, ...rest }) => rest);
}
function useProjectResourceManagement({ project: project }) {
  function renderCopyRowTrailingContent() {
    return (
      <ProjectBranchSelector
        availableResources={availableResources}
        pill={pill}
        isSaving={isSaving}
        setBranch={setBranch}
        fetchBranches={fetchBranches}
        projectId={urlProjectId ?? project?.project?.id}
        mode={singleResource ? branchSelectorParams.mode : fallbackBranchMode}
      />
    );
  }
  var projectManagementService = useProjectManagementService(),
    selector = useSelector((state) => {
      state = state.trajectorySummaries ?? initialTrajectorySummariesState;
      var project2 = project?.project,
        cacheKey = state?.summaries;
      if (cacheKey) {
        var envCache = projectEnvironmentsCache.get(cacheKey);
        if (!envCache) {
          envCache = new Map();
          projectEnvironmentsCache.set(cacheKey, envCache);
        }
        cacheKey = project2 ?? EMPTY_PROJECT_CACHE_KEY;
        var sortedEnvironments = envCache.get(cacheKey);
        if (!sortedEnvironments) {
          sortedEnvironments = getSortedProjectEnvironments(project2, state);
          envCache.set(cacheKey, sortedEnvironments);
        }
        state = sortedEnvironments;
      } else state = getSortedProjectEnvironments(project2, state);
      return state;
    }, equalityFn),
    dispatch = useDispatch(),
    isStandalone = useUrlProjectId(),
    urlProjectId = isStandalone ? isStandalone : undefined;
  isStandalone = !project;
  var resolveProjectResources = useResolveProjectResources(project),
    availableResources = React.useMemo(
      () =>
        resolveProjectResources !== undefined
          ? resolveProjectResources
          : getProjectResources(project),
      [project, resolveProjectResources]
    ),
    {
      selectedEnvironment: selectedEnvironment,
      isSotAllowed: isSotAllowed,
      showWorktree: showWorktree,
    } = useSelectedProjectEnvironment({
      project: project,
    }),
    q = React.useMemo(
      () =>
        availableResources?.filter((item) => item.type === 1 || isGithubRepoResource(item)) || [],
      [availableResources]
    ),
    singleResource = q.length === 1 ? q[0] : undefined,
    folderUri = React.useMemo(() => {
      if (singleResource)
        return singleResource.type === 1
          ? singleResource.uri
          : toGithubResourceUri(singleResource.resourceId);
    }, [singleResource]),
    branchSelectorParams = React.useMemo(
      () => ({
        projectId: urlProjectId ?? project?.project?.id,
        folderUri: folderUri,
        mode:
          singleResource?.type !== 1
            ? "cloud"
            : selectedEnvironment.type === "sot"
              ? "local"
              : "newWorktree",
      }),
      [
        urlProjectId,
        project?.project?.id,
        folderUri,
        singleResource?.type,
        selectedEnvironment.type,
      ]
    ),
    {
      pill: pill,
      isSaving: isSaving,
      setBranch: setBranch,
      fetchBranches: fetchBranches,
    } = useProjectBranchSelector(branchSelectorParams),
    fallbackBranchMode = selectedEnvironment.type === "sot" ? "local" : "newWorktree",
    envLocalUriMap = React.useMemo(() => {
      var map = new Map();
      for (let env of selector) {
        var envResources =
          project?.resolvedResourcesByEnvironment?.[env.envId] ?? env.resources ?? [];
        let localResource = envResources.find((item) => item.type === 1);
        if (localResource) {
          map.set(env.envId, localResource.uri);
          continue;
        }
        envResources = extractLocalResourceUris(envResources);
        if (envResources[0]) {
          map.set(env.envId, envResources[0]);
        }
      }
      return map;
    }, [selector, project?.resolvedResourcesByEnvironment]);
  q = React.useMemo(() => [...new Set(envLocalUriMap.values())], [envLocalUriMap]);
  var { repoInfos: repoInfos } = useRepoInfos(q, {
    refetchOnMountOrArgChange: 30,
    refetchOnFocus: true,
  });
  q = React.useMemo(() => {
    if (selectedEnvironment.type === "environment") {
      var envUri = envLocalUriMap.get(selectedEnvironment.id);
      return buildBranchSelectorState({
        mode: "previousWorktree",
        repo: envUri ? repoInfos?.[normalizeUriKey(envUri)] : undefined,
      });
    }
  }, [selectedEnvironment, envLocalUriMap, repoInfos]);
  var recentWorkspaces = useRecentWorkspaces(),
    availableEnvironments = React.useMemo(() => {
      var getEnvLocalUri = (envEntry) => {
        envEntry = envEntry.resources ? extractLocalResourceUris(envEntry.resources) : [];
        return envEntry[0] ? envEntry[0] : undefined;
      };
      return selector
        .map((item) => {
          function renderRightContent() {
            return (
              <div className="flex items-center gap-0.5 min-w-0">
                <ProjectBranchSelector
                  availableResources={availableResources2}
                  pill={pill}
                  projectId={urlProjectId ?? id}
                  mode="previousWorktree"
                />
                <EnvironmentWorktreeToggle envId={item.envId} projectId={id} />
              </div>
            );
          }
          var resolvedResources = envLocalUriMap.get(item.envId),
            pill = buildBranchSelectorState({
              mode: "previousWorktree",
              repo: resolvedResources ? repoInfos?.[normalizeUriKey(resolvedResources)] : undefined,
            }),
            availableResources2 =
              (resolvedResources = project?.resolvedResourcesByEnvironment?.[item.envId]) ??
              (item.resources?.some(
                (resource) => resource.type === 1 || isGithubRepoResource(resource)
              )
                ? item.resources
                : availableResources),
            id = project?.project?.id;
          return {
            type: "environment",
            envId: item.envId,
            envLabel: item.envLabel,
            resources: resolvedResources ?? item.resources,
            renderRightContent: id ? renderRightContent : undefined,
          };
        })
        .sort((envA, envB) => {
          var uriA = getEnvLocalUri(envA),
            uriB = getEnvLocalUri(envB);
          envA = uriA ? recentWorkspaces.findIndex((item) => item.uri === uriA) : -1;
          envB = uriB ? recentWorkspaces.findIndex((item) => item.uri === uriB) : -1;
          return envA !== -1 && envB !== -1 ? envA - envB : envA !== -1 ? -1 : envB !== -1 ? 1 : 0;
        });
    }, [
      selector,
      project?.resolvedResourcesByEnvironment,
      project?.project?.id,
      urlProjectId,
      availableResources,
      envLocalUriMap,
      repoInfos,
      recentWorkspaces,
    ]),
    rawResources = React.useMemo(
      () => project?.project.projectResources?.resources ?? [],
      [project]
    );
  return isStandalone
    ? {
        mode: "standalone",
      }
    : {
        mode: "project",
        availableEnvironments: availableEnvironments,
        availableResources: availableResources,
        rawResources: rawResources,
        showWorktree: showWorktree,
        isSotAllowed: isSotAllowed,
        setBranch: setBranch,
        fetchBranches: fetchBranches,
        selectedEnvironment: selectedEnvironment,
        onSelectEnvironment: (id) => {
          if (project?.project?.id) {
            dispatch(
              setSelectedEnvironment({
                projectId: project.project.id,
                selectedEnvironment: {
                  type: "environment",
                  id: id,
                },
              })
            );
            projectManagementService.enrichEnvironment(project.project.id, id);
          }
        },
        onSelectJjWorktree: (worktreeUri) => {
          if (project?.project?.id) {
            dispatch(
              setSelectedEnvironment({
                projectId: project.project.id,
                selectedEnvironment: {
                  type: "jj_worktree",
                  worktreeUri: worktreeUri,
                },
              })
            );
          }
        },
        onSelectNewCopy: () => {
          if (project?.project?.id) {
            dispatch(
              setSelectedEnvironment({
                projectId: project.project.id,
                selectedEnvironment: {
                  type: "copy",
                },
              })
            );
          }
        },
        onSelectSot: () => {
          if (project?.project?.id) {
            dispatch(
              setSelectedEnvironment({
                projectId: project.project.id,
                selectedEnvironment: {
                  type: "sot",
                },
              })
            );
          }
        },
        onTriggerEnrichment: () => {
          if (project?.project?.id) {
            projectManagementService.enrichProject(project.project.id);
          }
        },
        renderCopyRowTrailingContent: renderCopyRowTrailingContent,
        renderSotRowTrailingContent: renderCopyRowTrailingContent,
        renderCloudRowTrailingContent: renderCopyRowTrailingContent,
        isSingleGitFolder: singleResource?.type === 1,
        branchPill: q ?? pill,
      };
}
function QuotaBucketRow({ bucket: bucket, title: title, detail: detail, nested = false }) {
  bucket = formatQuotaBucket(bucket);
  var remainingPercent =
    bucket.remainingFraction !== undefined ? Math.round(bucket.remainingFraction * 100) : undefined;
  detail =
    detail && bucket.subtext
      ? `${detail}, ${bucket.subtext[0].toLowerCase()}${bucket.subtext.slice(1)}`
      : detail || bucket.subtext;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-2 py-1 rounded-md text-sm">
      <span
        className={joinClassNames("truncate", nested ? "text-muted-foreground" : "text-foreground")}
      >
        {title}
      </span>
      <span className="flex items-center justify-end gap-1.5">
        {remainingPercent !== undefined && (
          <span className="text-muted-foreground">{remainingPercent}% left</span>
        )}
        <QuotaProgressCircle
          remainingFraction={bucket.remainingFraction}
          disabled={bucket.disabled}
          className="w-4 h-4 shrink-0"
        />
      </span>
      {detail && <span className="col-span-2 truncate text-muted-foreground">{detail}</span>}
    </div>
  );
}
function useIsOrchestratorModelVisible(a) {
  var context = React.useContext(SettingsContext),
    settings = useFeatureManager().settings;
  return a !== undefined && !!context && (settings?.isVisible("orchestratorModel") ?? false);
}
function useOrchestratorPlannerModel(override, defaultPlanner, orchestratorPick) {
  defaultPlanner = useIsOrchestratorModelVisible(defaultPlanner ? orchestratorPick : undefined);
  var prefValue =
    usePrefValue("orchestratorModel", defaultPlanner) ?? codeiumCommonPb.Model.UNSPECIFIED;
  if (!defaultPlanner || !orchestratorPick) return EMPTY_ORCHESTRATOR_MODEL_STATE;
  defaultPlanner = resolveValidModelOrUnspecified(prefValue, override);
  override = resolveValidModelOrUnspecified(orchestratorPick.model, override);
  return {
    defaultPlanner: defaultPlanner,
    override: override,
    planner: override !== codeiumCommonPb.Model.UNSPECIFIED ? override : defaultPlanner,
    setOverride: orchestratorPick.select,
  };
}
function ConversationModelSelector({
  placement: placement,
  conversationId: conversationId,
  fallbackConversationId: fallbackConversationId,
  bestOfNConfig: bestOfNConfig,
  footerExtra: footerExtra,
  orchestratorPickable = true,
}) {
  var logClickEvent = useLogClickEvent(),
    { cascadeContext: cascadeContext } = useCortexStepHandler(),
    agentStateProvider = cascadeContext.state?.agentStateProvider,
    dispatch = useDispatch(),
    customModels = useSelector(selectCustomModels),
    supportsCustomModels = useSelector(selectCustomModelsSupported),
    isModelListLoading = useSelector(selectIsModelListLoading),
    modelSorts = useSelector(selectModelSorts),
    modelOptions = useSelector(selectVisibleModelConfigs),
    userStatus = useSelector(selectUserStatus),
    contextWindow = useFeatureManager().settings,
    canPickOrchestrator =
      orchestratorPickable && (contextWindow?.isVisible("orchestratorModel") ?? false);
  orchestratorPickable = useSelector(
    (reduxState) =>
      canPickOrchestrator &&
      conversationId !== undefined &&
      (getTrajectorySummary(reduxState, conversationId)?.annotations?.planExecute ?? false)
  );
  useObserveTrajectoryModel(
    conversationId,
    fallbackConversationId === undefined,
    orchestratorPickable
  );
  var selectedModel = useSelectedModelConfig(conversationId, fallbackConversationId);
  React.useEffect(() => {
    if (
      conversationId !== undefined &&
      fallbackConversationId === undefined &&
      !isModelListLoading &&
      selectedModel
    ) {
      dispatch(
        conversationSeeded({
          conversationId: conversationId,
          model: selectedModel.value,
          customLabel: selectedModel.label,
        })
      );
    }
  }, [conversationId, fallbackConversationId, isModelListLoading, selectedModel, dispatch]);
  var { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
    store = useStore(),
    updateConversationAnnotations = useUpdateConversationAnnotations(),
    syncPlanExecuteAnnotation = React.useCallback(
      (planExecute) => {
        if (
          canPickOrchestrator &&
          conversationId !== undefined &&
          fallbackConversationId === undefined
        ) {
          planExecute = isOrchestratorModelOption(planExecute);
          var state = store.getState(),
            trajectorySummary = getTrajectorySummary(state, conversationId);
          if (
            (trajectorySummary || state.trajectorySummaries?.snapshotInFlight) &&
            planExecute !==
              (trajectorySummary
                ? (trajectorySummary.annotations?.planExecute ?? false)
                : undefined)
          ) {
            updateConversationAnnotations({
              cascadeId: conversationId,
              annotations: {
                planExecute: planExecute,
              },
              onError: {
                silentErrorId: uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_FAILED,
              },
            });
          }
        }
      },
      [
        canPickOrchestrator,
        conversationId,
        fallbackConversationId,
        store,
        updateConversationAnnotations,
      ]
    ),
    select = React.useCallback(
      (modelOption, context_window) => {
        logClickEvent(analyticsEvents.MODEL_CHANGED, "model_selector_button", {
          extra: {
            name: modelOption.label,
            ...(context_window && {
              context_window: context_window,
            }),
          },
        });
        var modelConfig = modelOption.isCustom
          ? modelOption
          : findModelConfigByLabel(modelOptions, customModels, modelOption.label);
        if (modelConfig) {
          modelOption = agentStateProvider?.getState();
          let trajectorySlice = modelOption?.trajectorySlice;
          dispatch(
            modelPicked({
              conversationId: conversationId,
              ...(fallbackConversationId !== undefined && {
                fallbackConversationId: fallbackConversationId,
              }),
              model: modelConfig.value,
              customLabel: modelConfig.isCustom ? modelConfig.label : undefined,
              contextWindow: context_window,
              pick: {
                atStep:
                  trajectorySlice?.totalStepsLength || trajectorySlice?.stepsInSlice.length || 0,
                queuedMessageIds: getQueuedMessageIds(modelOption),
              },
            })
          );
          syncPlanExecuteAnnotation(modelConfig);
        } else console.error(`[Model Select] Invalid model label: ${modelOption.label}`);
        getLexicalEditor()?.focus();
      },
      [
        dispatch,
        modelOptions,
        customModels,
        conversationId,
        fallbackConversationId,
        getLexicalEditor,
        logClickEvent,
        agentStateProvider,
        syncPlanExecuteAnnotation,
      ]
    ),
    model = useSelector((reduxState) =>
      selectOrchestratorModel(reduxState, conversationId, fallbackConversationId)
    );
  orchestratorPickable = React.useMemo(
    () =>
      canPickOrchestrator
        ? {
            model: model,
            select: (model) => {
              dispatch(
                orchestratorModelPicked({
                  conversationId: conversationId,
                  model: model,
                  ...(fallbackConversationId !== undefined && {
                    fallbackConversationId: fallbackConversationId,
                  }),
                })
              );
            },
          }
        : undefined,
    [canPickOrchestrator, model, conversationId, fallbackConversationId, dispatch]
  );
  var selected = useSelectedContextWindow(conversationId, fallbackConversationId);
  contextWindow = React.useMemo(
    () =>
      selected === undefined
        ? undefined
        : {
            selected: selected,
            select: select,
          },
    [selected, select]
  );
  var isTouchInput = useIsTouchInput(),
    getFinalFocusTarget = React.useCallback(
      () => getLexicalEditor()?.getRootElement() ?? true,
      [getLexicalEditor]
    ),
    refreshModels = cascadeContext.layout;
  cascadeContext = refreshModels.isModelSelectorOpen;
  var setIsModelSelectorOpen = refreshModels.setIsModelSelectorOpen;
  refreshModels = useRefreshUserStatus();
  var [isOpen, setIsOpen] = React.useState(false),
    [operation, setOperation] = React.useState("add"),
    [modelName, setModelName] = React.useState(undefined),
    customModelsState = useSelector(selectCustomModelsState),
    pushCustomModelsUpdate = usePushCustomModelsUpdate(),
    handleAddCustomModel = React.useCallback(() => {
      setIsModelSelectorOpen(false);
      setOperation("add");
      setModelName(undefined);
      setIsOpen(true);
    }, [setIsModelSelectorOpen]),
    handleEditCustomModel = React.useCallback(
      (customModel) => {
        setIsModelSelectorOpen(false);
        setOperation("edit");
        setModelName(customModel.label);
        setIsOpen(true);
      },
      [setIsModelSelectorOpen]
    ),
    handleClose = React.useCallback(() => {
      setIsOpen(false);
      setModelName(undefined);
    }, []),
    { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
    CustomModelModal = useBuildBindings()?.internalModalsOnboarding?.CustomModelModal;
  return (
    <div className="min-w-0 no-focus-agent-input">
      <ModelSelectorDropdown
        placement={placement}
        selectedModel={selectedModel}
        setSelectedModel={select}
        modelSorts={modelSorts}
        modelOptions={modelOptions}
        userStatus={userStatus}
        refreshModels={refreshModels}
        open={cascadeContext}
        setIsOpen={setIsModelSelectorOpen}
        customModels={customModels}
        supportsCustomModels={supportsCustomModels}
        showCustomModelHeader={isGoogleInternal}
        onAddCustomModel={handleAddCustomModel}
        onEditCustomModel={handleEditCustomModel}
        bestOfNConfig={bestOfNConfig}
        contextWindow={contextWindow}
        isModelListLoading={isModelListLoading}
        finalFocus={isTouchInput ? getFinalFocusTarget : undefined}
        footerExtra={footerExtra}
        orchestratorPick={orchestratorPickable}
      />
      {CustomModelModal && (
        <CustomModelModal
          isOpen={isOpen}
          operation={operation}
          onClose={handleClose}
          modelName={modelName}
          customModelsState={customModelsState}
          pushCustomModelsUpdate={pushCustomModelsUpdate}
          setSelectedModelConfig={select}
        />
      )}
    </div>
  );
}
function parseImageScopeItem(item) {
  if (item.scopeItem.case === "file") {
    var absoluteUri = item.scopeItem.value.absoluteUri,
      name = platformBasename(parseUri(absoluteUri).path),
      mimeType = IMAGE_EXT_MIME_TYPES.get(pathExtname(name).slice(1).toLowerCase());
    return mimeType
      ? {
          item: item,
          uri: absoluteUri,
          name: name,
          mimeType: mimeType,
        }
      : undefined;
  }
}
async function readImageScopeItemsAsFiles(imageScopeItems, readFile) {
  let files = [],
    unread = [];
  for (let { item: item, uri: uri, name: name, mimeType: mimeType } of imageScopeItems)
    try {
      let { content: content } = await readFile({
        uri: uri,
      });
      files.push(
        new File([content.slice()], name, {
          type: mimeType,
        })
      );
    } catch {
      undefined;
      unread.push(item);
    }
  return {
    files: files,
    unread: unread,
  };
}
function useExtensionEditorRpcHandlers(getLexicalEditor, current) {
  var extensionRouter = useExtensionRouter(),
    commandsService = useCommandsService(),
    { inputBoxRef: inputBoxRef } = React.useContext(InputBoxContext),
    { readFile: readFile } = useAgentServiceContext(),
    ref = React.useRef(current);
  ref.current = current;
  React.useEffect(() => {
    if (extensionRouter) {
      extensionRouter.rpc(serviceDesc.method.insertSnippet, async (request) => {
        if (hasBlockingModalOpen()) return {};
        var absoluteUri = request.fileUri,
          startLine = request.startLine,
          endLine = request.endLine;
        request = getLexicalEditor();
        if (!request) return {};
        absoluteUri = create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "fileLineRange",
            value: {
              absoluteUri: absoluteUri,
              startLine: startLine,
              endLine: endLine,
            },
          },
        });
        insertContextScopeMention(request, absoluteUri);
        return {};
      });
      extensionRouter.rpc(serviceDesc.method.addContext, async (request) => {
        if (hasBlockingModalOpen()) return {};
        let items = request.items,
          lexicalEditor = getLexicalEditor();
        if (!lexicalEditor) throw Error("Lexical editor is not found");
        if (items) {
          let attachFiles = inputBoxRef.current?.attachFiles;
          request = [];
          for (let index = 0; index < items.length; index++) {
            let { chunk: chunk } = items[index];
            if (chunk.case === "text") insertTextIntoEditor(lexicalEditor, chunk.value);
            else if (chunk.case === "item") {
              let imageItem = attachFiles && parseImageScopeItem(chunk.value);
              if (imageItem) {
                request.push(imageItem);
                let chunk = items[index + 1]?.chunk;
                if (chunk?.case === "text" && chunk.value === " ") {
                  index++;
                }
              } else insertContextScopeMention(lexicalEditor, chunk.value);
            }
          }
          if (attachFiles && request.length > 0) {
            let { files: files, unread: unread } = await readImageScopeItemsAsFiles(
              request,
              readFile
            );
            for (let unreadItem of unread) insertContextScopeMention(lexicalEditor, unreadItem);
            if (files.length > 0) {
              await attachFiles(files);
            }
          }
        }
        queueMicrotask(() => {
          if (document.hasFocus() && !hasBlockingModalOpen()) {
            lexicalEditor.focus();
          }
        });
        return {};
      });
      extensionRouter.rpc(serviceDesc.method.triggerSend, async () => {
        if (hasBlockingModalOpen()) return {};
        let lexicalEditor = getLexicalEditor();
        if (!lexicalEditor || !ref.current) return {};
        let editorState = lexicalEditor.getEditorState(),
          chunks = editorStateJsonToChunks(editorState.toJSON());
        await ref.current(chunks, () => {
          clearLexicalEditor(lexicalEditor, {
            recordPendingMentions: true,
          });
          inputBoxRef.current?.forgetTrackedUploads();
          inputBoxRef.current?.setMediaAttachments([]);
        });
        return {};
      });
      extensionRouter.rpc(serviceDesc.method.sendCommand, async (request) => {
        if (commandsService) {
          await commandsService.executeCommand(request.commandId);
        }
        return {};
      });
      extensionRouter.rpc(serviceDesc.method.listCommands, async () =>
        commandsService
          ? {
              commands: getActiveCommandMetadata(commandsService).map((item) => ({
                id: item.id,
                title: item.label,
              })),
            }
          : {
              commands: [],
            }
      );
    }
  }, [getLexicalEditor, extensionRouter, commandsService, inputBoxRef, readFile]);
}
function parseStoredStringArray(storedValue) {
  if (!storedValue) return [];
  try {
    let parsed = JSON.parse(storedValue);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}
function clampSelectedHarnesses(selectedHarnesses, registered, maxForks) {
  return selectedHarnesses.filter((item) => registered.includes(item)).slice(0, maxForks);
}
function useBattleHarnessesState(enabled, storageService, maxForks) {
  var { getContribVariants: getContribVariants } = useAgentServiceContext(),
    recordError = useRecordError(),
    [variantsState, setVariantsState] = React.useState();
  React.useEffect(() => {
    if (enabled && getContribVariants) {
      var cancelled = false;
      getContribVariants().then(
        (result) => {
          if (!cancelled) {
            setVariantsState(result);
          }
        },
        (error) => {
          if (!cancelled) {
            recordError(uiErrorIds.BATTLE_HARNESSES_FETCH_FAILED, error);
            setVariantsState("failed");
          }
        }
      );
      return () => {
        cancelled = true;
      };
    }
  }, [enabled, getContribVariants, recordError]);
  var [storedSelected, setStoredSelected] = React.useState(() =>
      parseStoredStringArray(storageService.get("jetski_best_of_n_selected_contrib_variants"))
    ),
    registered = Array.isArray(variantsState) ? variantsState : EMPTY_HARNESS_LIST,
    selected = React.useMemo(
      () => clampSelectedHarnesses(storedSelected, registered, maxForks),
      [storedSelected, registered, maxForks]
    ),
    setSelected = React.useCallback(
      (nextSelected) => {
        setStoredSelected(nextSelected);
        storageService.store(
          "jetski_best_of_n_selected_contrib_variants",
          JSON.stringify(nextSelected)
        );
      },
      [storageService]
    );
  return {
    registered: registered,
    status: getContribVariants
      ? variantsState === "failed"
        ? "failed"
        : variantsState
          ? "ready"
          : "loading"
      : "unavailable",
    selected: selected,
    setSelected: setSelected,
  };
}
export function consumeStartupMarks() {
  if (typeof window !== "undefined") {
    var appConfig = window.__APP_CONFIG__,
      startupMarks = appConfig?.startupMarks;
    delete appConfig?.startupMarks;
    return startupMarks;
  }
}
function collectBootPhaseTimings(navTiming, extra) {
  var startupMarks = consumeStartupMarks();
  if (!startupMarks) return {};
  var timestamps = [
      startupMarks.electronStartMs,
      startupMarks.lsProcessStartMs,
      startupMarks.lsInitStartMs,
      startupMarks.lsServingMs,
      startupMarks.indexRequestMs,
      navTiming?.responseEnd !== undefined
        ? navTiming.timeOrigin + navTiming.responseEnd
        : undefined,
      navTiming?.domContentLoadedEventEnd !== undefined
        ? navTiming.timeOrigin + navTiming.domContentLoadedEventEnd
        : undefined,
      extra,
    ].map((item) => (item === undefined ? undefined : Math.round(item))),
    timings = {};
  if (startupMarks.coldLaunch !== undefined) {
    timings.startupColdLaunch = String(startupMarks.coldLaunch);
  }
  BOOT_TIMING_PHASE_KEYS.forEach((item, index) => {
    var startMs = timestamps[index];
    index = timestamps[index + 1];
    if (
      startMs !== undefined &&
      index !== undefined &&
      Number.isFinite(startMs) &&
      Number.isFinite(index)
    ) {
      timings[item] = (index - startMs).toString();
    }
  });
  return timings;
}
export function markBootMilestone(milestone) {
  if (!(typeof performance === "undefined" || bootTimingMarks.has(milestone))) {
    bootTimingMarks.set(milestone, performance.timeOrigin + performance.now());
  }
}
export function consumeNavStartMs() {
  if (typeof window !== "undefined") {
    var appConfig = window.__APP_CONFIG__,
      navStartMs = appConfig?.navStartMs;
    delete appConfig?.navStartMs;
    return navStartMs;
  }
}
function getNavStartMs() {
  if (hasReadNavStartMs) return cachedNavStartMs;
  hasReadNavStartMs = true;
  if (typeof window !== "undefined") {
    var navStartMs = consumeNavStartMs(),
      navStartParam = new URLSearchParams(window.location.search).get("_nav_start_ms");
    removeUrlSearchParam("_nav_start_ms");
    if (!navStartParam) {
      if (typeof navStartMs === "number" && navStartMs > 0) cachedNavStartMs = navStartMs;
      return cachedNavStartMs;
    }
    navStartMs = parseFloat(navStartParam);
    return (cachedNavStartMs = isNaN(navStartMs) ? undefined : navStartMs);
  }
}
function useReportInputAreaTtir() {
  var analyticsService = useAnalyticsService();
  React.useEffect(() => {
    if (!hasLoggedInputAreaRendered) {
      hasLoggedInputAreaRendered = true;
      var iframeLocalTtirMs = Math.round(performance.now()),
        extra = performance.timeOrigin + performance.now(),
        endToEndTtirMs = getNavStartMs();
      endToEndTtirMs =
        endToEndTtirMs === undefined ? undefined : Math.round(extra) - Math.round(endToEndTtirMs);
      if (typeof performance !== "undefined") {
        var navTiming = performance.getEntriesByType("navigation")[0];
        navTiming = {
          timeOrigin: performance.timeOrigin,
          responseEnd: navTiming?.responseEnd || undefined,
          domContentLoadedEventEnd: navTiming?.domContentLoadedEventEnd || undefined,
        };
      } else navTiming = undefined;
      extra = {
        ...collectBootPhaseTimings(navTiming, extra),
      };
      var bootMarkTimings = new Map(bootTimingMarks);
      bootTimingMarks.clear();
      var bootMarksMap = bootMarkTimings;
      if (navTiming?.domContentLoadedEventEnd === undefined) navTiming = {};
      else {
        navTiming = Math.round(navTiming.timeOrigin + navTiming.domContentLoadedEventEnd);
        bootMarkTimings = {};
        for (let [milestoneKey, milestoneTime] of bootMarksMap) {
          var metricKey = milestoneKey;
          bootMarksMap = milestoneTime;
          metricKey = `boot${metricKey[0].toUpperCase()}${metricKey.slice(1)}Ms`;
          bootMarkTimings[metricKey] = (Math.round(bootMarksMap) - navTiming).toString();
        }
        navTiming = bootMarkTimings;
      }
      extra = {
        ...extra,
        ...navTiming,
      };
      extra.iframeLocalTtirMs = iframeLocalTtirMs.toString();
      if (endToEndTtirMs !== undefined) {
        extra.endToEndTtirMs = endToEndTtirMs.toString();
      }
      analyticsService.fireEvent("input_area_rendered", {
        extra: extra,
      });
      console.info(
        `[TTIR] Input area rendered. ${endToEndTtirMs !== undefined ? `TTIR: ${endToEndTtirMs}ms (e2e), ${iframeLocalTtirMs}ms (iframe-local)` : `TTIR: ${iframeLocalTtirMs}ms (iframe-local only \u2014 no outer nav timestamp)`}`
      );
    }
  }, [analyticsService]);
}
function cancelTranscriptionCatchUp2() {}
function formatHostMicErrorMessage(code, message) {
  switch (code) {
    case "permission_denied":
      return "Microphone access is blocked by your operating system. Grant microphone permission in System Settings and try again.";
    case "no_device":
      return "No microphone was found on this machine. Connect or enable an input device and try again.";
    case "busy":
      return "Microphone is already in use by another recording session.";
    case "unsupported":
      return message || "Microphone capture is not supported in this environment.";
    default:
      return message || "Microphone capture failed.";
  }
}
function useHostMicTranscription({
  editorRef: editorRef,
  cascadeId: cascadeId,
  logEvent: logEvent,
  continuous = false,
  onFinalTranscript: onFinalTranscript,
  onTranscriptChange: onTranscriptChange,
  onStreamingStopped: onStreamingStopped,
  onError: onError,
  onWarning: onWarning,
  createWebSocket: createWebSocket,
}) {
  var extensionBridgeClient = useExtensionBridgeClient(),
    recordError = useRecordError(),
    transport = useAudioTranscriptionTransport(),
    enabled = useFeatureManager(),
    enableHostMicrophone = enabled.get("inputComponent")?.enableHostMicrophone ?? true;
  enabled = enabled.get("streamingAudioFeature");
  enabled = useObservableState(enabled?.enabled) ?? false;
  var hostMicFeatureEnabled = enableHostMicrophone && enabled,
    [hostMicAvailable, setHostMicAvailable] = React.useState(false);
  React.useEffect(() => {
    if (extensionBridgeClient && hostMicFeatureEnabled) {
      var cancelled = false;
      extensionBridgeClient
        .getHostMicStatus({})
        .then((result) => {
          if (!cancelled) {
            setHostMicAvailable(!!result.available);
          }
        })
        .catch((error) => {
          if (!(error instanceof ConnectError && error.code === 12)) {
            recordError(uiErrorIds.MIC_STREAM_ACQUIRE_FAILED, error, {
              suppressConsoleError: true,
            });
          }
          if (!cancelled) {
            setHostMicAvailable(false);
          }
        });
      return () => {
        cancelled = true;
      };
    }
    setHostMicAvailable(false);
  }, [extensionBridgeClient, hostMicFeatureEnabled, recordError]);
  enabled = hostMicAvailable && !!extensionBridgeClient && !!transport && hostMicFeatureEnabled;
  editorRef = useAudioTranscriptionSession({
    editorRef: editorRef,
    cascadeId: cascadeId,
    logEvent: logEvent,
    continuous: continuous,
    enabled: enabled,
    transport: transport,
    onFinalTranscript: onFinalTranscript,
    onTranscriptChange: onTranscriptChange,
    onStreamingStopped: onStreamingStopped,
    onError: onError,
  });
  cascadeId = editorRef.isStreaming;
  var isSubmittingAudioRef = editorRef.isSubmittingAudioRef,
    setSessionActive = editorRef.setSessionActive,
    setTranscription = editorRef.setTranscription,
    markStreamingStarted = editorRef.markStreamingStarted,
    markStreamingStopped = editorRef.markStreamingStopped,
    reportError = editorRef.reportError,
    resetSession = editorRef.resetSession,
    promotePartialToFinal = editorRef.promotePartialToFinal,
    stopAndFinalizeWith = editorRef.stopAndFinalizeWith,
    abortTransport = editorRef.abortTransport,
    beginTransportAttempt = editorRef.beginTransportAttempt,
    sendPcmChunk = editorRef.sendPcmChunk,
    openTransportStream = editorRef.openTransportStream,
    completeTransportHandshake = editorRef.completeTransportHandshake,
    finishTransportAfterFlush = editorRef.finishTransportAfterFlush,
    ref = React.useRef(null),
    ref2 = React.useRef(false),
    ref3 = React.useRef(null),
    ref4 = React.useRef(null),
    audioLevel = React.useRef(0),
    ref5 = React.useRef(false),
    ref6 = React.useRef(onWarning);
  React.useEffect(() => {
    ref6.current = onWarning;
  }, [onWarning]);
  var ref7 = React.useRef(createWebSocket);
  React.useEffect(() => {
    ref7.current = createWebSocket;
  }, [createWebSocket]);
  var cleanupHostMic = React.useCallback(() => {
      var socket = ref.current;
      ref.current = null;
      if (
        socket &&
        ((socket.onopen = null),
        (socket.onmessage = null),
        (socket.onerror = null),
        (socket.onclose = null),
        socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)
      )
        try {
          socket.close();
        } catch {}
      if (ref3.current) {
        socket = ref3.current;
        ref3.current = null;
        socket(Error("Host microphone WebSocket closed before capture started"));
      }
      if (ref4.current) {
        ref4.current();
        ref4.current = null;
      }
      audioLevel.current = 0;
    }, []),
    abortHostMic = React.useCallback(() => {
      cleanupHostMic();
      abortTransport();
    }, [cleanupHostMic, abortTransport]),
    resetHostMicSession = React.useCallback(() => {
      cleanupHostMic();
      resetSession();
    }, [cleanupHostMic, resetSession]);
  onFinalTranscript = React.useCallback(async () => {
    if (!transport || !extensionBridgeClient)
      reportError("Audio streaming transcription not available");
    else if (!ref5.current && !isSubmittingAudioRef.current) {
      ref5.current = true;
      resetHostMicSession();
      ref2.current = false;
      var abortController = beginTransportAttempt(),
        startedAtMs = Date.now(),
        hadStreamError = false;
      try {
        let transportStream = openTransportStream({
            abortController: abortController,
            onStreamError: () => {
              hadStreamError = true;
              cleanupHostMic();
            },
            markStartedOnOpen: false,
          }),
          { wsUrl: wsUrl, token: token } = await extensionBridgeClient.acquireHostMic({});
        if (abortController.signal.aborted || hadStreamError) {
          if (hadStreamError) resetHostMicSession();
        } else {
          if (!wsUrl || !token) throw Error("Host microphone server is unavailable");
          var protocols = ["agy-mic.v1", `agy-mic-token.${token}`],
            current = ref7.current
              ? ref7.current(wsUrl, protocols)
              : new WebSocket(wsUrl, protocols);
          current.binaryType = "arraybuffer";
          ref.current = current;
          var captureStarted = false;
          await new Promise((resolve, reject) => {
            var settled = false,
              cleanupStartup = () => {
                clearTimeout(startupTimeoutId);
                abortController.signal.removeEventListener("abort", onAbort);
                if (ref3.current === current2) {
                  ref3.current = null;
                }
              },
              current2 = (startupError) => {
                if (!settled) {
                  settled = true;
                  cleanupStartup();
                  reject(startupError);
                }
              },
              onAbort = () => {
                current2(Error("Host microphone startup aborted"));
              },
              startupTimeoutId = setTimeout(() => {
                current2(Error("Timed out waiting for host microphone server ready"));
              }, 5e3);
            ref3.current = current2;
            if (abortController.signal.aborted) {
              onAbort();
            } else {
              abortController.signal.addEventListener("abort", onAbort, {
                once: true,
              });
              current.onmessage = (message) => {
                if (!abortController.signal.aborted)
                  if (message.data instanceof ArrayBuffer) {
                    if (!ref2.current) {
                      var pcmData = message.data;
                      var current3 = Math.floor(pcmData.byteLength / 2);
                      if (current3 === 0) current3 = 0;
                      else {
                        pcmData = new DataView(pcmData);
                        var sumSquares = 0;
                        for (let Ta = 0; Ta < current3; Ta++) {
                          let sample = pcmData.getInt16(Ta * 2, true) / 32768;
                          sumSquares += sample * sample;
                        }
                        current3 = Math.min(1, Math.sqrt(sumSquares / current3));
                      }
                      audioLevel.current = current3;
                      sendPcmChunk(new Uint8Array(message.data));
                    }
                  } else if (typeof message.data === "string") {
                    try {
                      current3 = JSON.parse(message.data);
                    } catch (error) {
                      recordError(uiErrorIds.WEBSOCKET_FRAME_PARSE_FAILED, error, {
                        suppressConsoleError: true,
                      });
                      return;
                    }
                    switch (current3.type) {
                      case "ready":
                        if (ref2.current || abortController.signal.aborted) {
                          if (!settled) {
                            settled = true;
                            cleanupStartup();
                            resolve();
                          }
                          cleanupHostMic();
                          break;
                        }
                        try {
                          current.send(
                            JSON.stringify({
                              type: "start",
                            })
                          );
                        } catch (error) {
                          current2(error instanceof Error ? error : Error(String(error)));
                          break;
                        }
                        captureStarted = true;
                        setSessionActive(true);
                        markStreamingStarted();
                        logEvent?.({
                          type: "audio_transcription_started",
                          continuous: continuous,
                        });
                        if (!settled) {
                          settled = true;
                          cleanupStartup();
                          resolve();
                        }
                        break;
                      case "stopped":
                        audioLevel.current = 0;
                        if (current3.heardAudio === false)
                          ref6.current?.({
                            reason: "no_audio_detected",
                            message:
                              "Check that the microphone is unmuted and the right input device is selected.",
                          });
                        ref4.current?.();
                        ref4.current = null;
                        break;
                      case "error":
                        message = formatHostMicErrorMessage(current3.code, current3.message);
                        ref6.current?.({
                          reason: current3.code || "capture_failed",
                          message: message,
                        });
                        if (captureStarted) {
                          reportError(message);
                          logEvent?.({
                            type: "audio_transcription_error",
                            continuous: continuous,
                            durationMs: Date.now() - startedAtMs,
                          });
                          abortHostMic();
                          setSessionActive(false);
                          promotePartialToFinal();
                          markStreamingStopped();
                        } else current2(Error(message));
                    }
                  }
              };
              current.onerror = () => {
                if (!captureStarted) {
                  current2(Error("Failed to connect to host microphone server"));
                }
              };
              current.onclose = () => {
                ref4.current?.();
                ref4.current = null;
                if (captureStarted) {
                  if (!(abortController.signal.aborted || ref2.current)) {
                    reportError("Microphone capture ended unexpectedly.");
                    abortHostMic();
                    setSessionActive(false);
                    promotePartialToFinal();
                    markStreamingStopped();
                  }
                } else {
                  current2(Error("Host microphone WebSocket closed before capture started"));
                }
              };
            }
          });
          if (abortController.signal.aborted || hadStreamError) {
            if (hadStreamError) {
              resetHostMicSession();
            }
          } else {
            await completeTransportHandshake(abortController, transportStream);
          }
        }
      } catch (error) {
        undefined;
        if (!abortController.signal.aborted) {
          if (!hadStreamError) {
            recordError(uiErrorIds.MIC_STREAM_ACQUIRE_FAILED, error);
            reportError(formatErrorMessage(error));
          }
          setSessionActive(false);
          resetHostMicSession();
        }
      } finally {
        ref5.current = false;
      }
    }
  }, [
    transport,
    extensionBridgeClient,
    resetHostMicSession,
    cleanupHostMic,
    abortHostMic,
    logEvent,
    continuous,
    isSubmittingAudioRef,
    setSessionActive,
    markStreamingStarted,
    markStreamingStopped,
    reportError,
    recordError,
    promotePartialToFinal,
    beginTransportAttempt,
    sendPcmChunk,
    openTransportStream,
    completeTransportHandshake,
  ]);
  var stopStreaming = React.useCallback(() => {
    if (transport && ref.current) {
      ref2.current = true;
      audioLevel.current = 0;
      var flushPromise = Promise.resolve(),
        activeSocket = ref.current;
      if (activeSocket && activeSocket.readyState === WebSocket.OPEN) {
        flushPromise = new Promise((resolve) => {
          var flushTimeoutId = setTimeout(() => {
              if (ref4.current === current) {
                ref4.current = null;
              }
              resolve();
            }, 1e3),
            current = () => {
              clearTimeout(flushTimeoutId);
              resolve();
            };
          ref4.current = current;
        });
        try {
          activeSocket.send(
            JSON.stringify({
              type: "stop",
            })
          );
        } catch {
          ref4.current?.();
          ref4.current = null;
        }
      } else cleanupHostMic();
      flushPromise = flushPromise.then(() => {
        cleanupHostMic();
      });
      finishTransportAfterFlush(flushPromise, cleanupHostMic);
    } else resetHostMicSession();
  }, [transport, resetHostMicSession, cleanupHostMic, finishTransportAfterFlush]);
  onTranscriptChange = React.useCallback(async () => {
    await stopAndFinalizeWith(stopStreaming);
    return "transcribed";
  }, [stopAndFinalizeWith, stopStreaming]);
  onStreamingStopped = React.useCallback(() => {
    resetHostMicSession();
    setTranscription({
      text: "",
      isFinal: false,
    });
  }, [resetHostMicSession, setTranscription]);
  React.useEffect(
    () => () => {
      resetHostMicSession();
    },
    [resetHostMicSession]
  );
  useDictationTimeout(cascadeId, continuous, stopStreaming);
  return {
    startStreaming: onFinalTranscript,
    stopStreaming: stopStreaming,
    stopAndFinalize: onTranscriptChange,
    cancelStreaming: onStreamingStopped,
    catchUpAttempt: null,
    cancelTranscriptionCatchUp: cancelTranscriptionCatchUp2,
    isStreaming: cascadeId,
    audioPhase: editorRef.audioPhase,
    error: editorRef.error,
    hasMicrophone: enabled,
    isAudioStreamingAvailable: enabled,
    isExtensionHost: !!extensionBridgeClient && enableHostMicrophone,
    isHostMicAvailable: enabled,
    transcription: editorRef.transcription,
    audioLevel: audioLevel,
  };
}
function getMediaItemKey(item) {
  var key = mediaItemKeyMap.get(item);
  if (key === undefined) {
    key = nextMediaItemKey++;
    mediaItemKeyMap.set(item, key);
  }
  return key;
}
function AttachmentImageContextMenu({
  item: item,
  category: category,
  resolveUrl: resolveUrl,
  src: src,
  children: children,
}) {
  return category !== "image" ||
    !item.uri ||
    isRemoteArtifactUri(item?.uri) ||
    (item.payload.case === "inlineData" && item.payload.value.length > 0) ||
    resolveUrl?.(item.uri) ? (
    <ImageContextMenu
      src={() => resolveMediaSrc(item, resolveUrl, src)}
      originalFilePath={item.description || item.uri}
      disabled={category !== "image" || !src}
    >
      {children(src)}
    </ImageContextMenu>
  ) : (
    <BlobImageContextMenu item={item} fallbackSrc={src}>
      {children}
    </BlobImageContextMenu>
  );
}
function BlobImageContextMenu({ item: item, fallbackSrc: fallbackSrc, children: children }) {
  var imageSrc = useConversationId(),
    { blobUrl: blobUrl } = useFileBlobUrl(item.uri, undefined, item.mimeType, imageSrc);
  imageSrc = fallbackSrc || blobUrl;
  return (
    <ImageContextMenu
      src={() => blobUrl ?? fallbackSrc}
      originalFilePath={item.description || item.uri}
      disabled={!imageSrc}
    >
      {children(imageSrc)}
    </ImageContextMenu>
  );
}
function useIsCompactWidth(containerRef) {
  var [isCompact, setIsCompact] = React.useState(false);
  React.useLayoutEffect(() => {
    var element = containerRef.current;
    if (element) {
      var computedStyle = getComputedStyle(element);
      setIsCompact(
        element.clientWidth -
          parseFloat(computedStyle.paddingLeft) -
          parseFloat(computedStyle.paddingRight) <
          400
      );
      var resizeObserver = new ResizeObserver(([entry]) => {
        setIsCompact(entry.contentRect.width < 400);
      });
      resizeObserver.observe(element);
      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [containerRef, 400]);
  return isCompact;
}
function VoiceLinkStatus({ link: link, className: className }) {
  var [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    var intervalId = window.setInterval(() => {
      setNow(Date.now());
    }, 1e3);
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);
  return (
    <span
      role="status"
      data-testid="voice-link-status"
      className={joinClassNames("flex items-center justify-center", className)}
    >
      <LoadingSpinner size={14} className="w-3.5 h-3.5" />
      <ScreenReaderOnly>{getVoiceLinkStatusText(link, now)}</ScreenReaderOnly>
    </span>
  );
}
function getVoiceMicOptionTestId(id) {
  return id ? `voice-mic-option-${id}` : "voice-mic-option-default";
}
function deduplicateMicLabels(options) {
  var map = new Map();
  return options.map((item) => {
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
function buildAudioInputOptions(devices) {
  var defaultSignature = devices.find(
      (item) => item.kind === "audioinput" && item.deviceId === "default"
    ),
    defaultMicName = (defaultSignature?.label?.trim() ?? "").replace(/^Default\s*-\s*/i, "").trim();
  defaultMicName =
    defaultMicName && defaultMicName.toLowerCase() !== "default" ? defaultMicName : undefined;
  defaultSignature =
    defaultSignature && (defaultSignature.groupId || defaultMicName)
      ? `${defaultSignature.groupId}:${defaultMicName ?? ""}`
      : undefined;
  devices = devices
    .filter(
      (item) =>
        item.kind === "audioinput" &&
        !!item.deviceId &&
        item.deviceId !== "default" &&
        item.deviceId !== "communications" &&
        !!item.label?.trim()
    )
    .map((item) => ({
      id: item.deviceId,
      label: item.label.trim(),
    }));
  return {
    options: [
      defaultMicName
        ? {
            id: "",
            label: `System default (${defaultMicName})`,
          }
        : DEFAULT_MIC_OPTION,
      ...deduplicateMicLabels(devices),
    ],
    defaultMicName: defaultMicName,
    defaultSignature: defaultSignature,
  };
}
function areMicOptionsEqual(prevOptions, audioInputOptions) {
  return prevOptions.defaultMicName !== audioInputOptions.defaultMicName ||
    prevOptions.defaultSignature !== audioInputOptions.defaultSignature ||
    prevOptions.options.length !== audioInputOptions.options.length
    ? false
    : prevOptions.options.every(
        (option, index) =>
          option.id === audioInputOptions.options[index]?.id &&
          option.label === audioInputOptions.options[index]?.label
      );
}
function useAudioInputDevices2() {
  var [deviceState, setDeviceState] = React.useState(() => ({
      options: [DEFAULT_MIC_OPTION],
      defaultMicName: undefined,
      defaultSignature: undefined,
    })),
    refresh = React.useCallback(async () => {
      let mediaDevices = navigator.mediaDevices;
      if (mediaDevices?.enumerateDevices) {
        var devices = await mediaDevices.enumerateDevices().catch(() => []),
          audioInputOptions = buildAudioInputOptions(devices);
        setDeviceState((prev) =>
          areMicOptionsEqual(prev, audioInputOptions) ? prev : audioInputOptions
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
    options: deviceState.options,
    defaultMicName: deviceState.defaultMicName,
    defaultSignature: deviceState.defaultSignature,
    refresh: refresh,
  };
}
function isVoiceSpeakerActive() {
  if (getVoiceSpeakerLevel() > 0) return true;
  var { currentTime: currentTime, scheduledEnd: scheduledEnd } = getVoicePlaybackTiming();
  return scheduledEnd > currentTime;
}
function getVoiceMicHealthMemory(key) {
  if (voiceMicHealthState.key !== key) {
    voiceMicHealthState = {
      key: key,
      epoch: 0,
      proven: false,
      reconnected: false,
      dismissed: false,
      silent: false,
    };
  }
  return voiceMicHealthState;
}
function reconnectMicCapture(activeDeviceId) {
  return (activeMicCapture?.reconnect(activeDeviceId) ?? Promise.resolve()).then(
    () => true,
    () => false
  );
}
function probeMicAudioRecovery(isActive) {
  return new Promise((resolve) => {
    var elapsedMs = 0,
      activeTicks = 0,
      intervalId = window.setInterval(() => {
        if (isActive()) {
          elapsedMs += 100;
          activeTicks = !isVoiceSpeakerActive() && micLevel >= 1e-6 ? activeTicks + 1 : 0;
          var recovered = activeTicks >= 2;
          if (recovered || elapsedMs >= 4e3) {
            window.clearInterval(intervalId);
            resolve(recovered);
          }
        } else {
          window.clearInterval(intervalId);
          resolve(undefined);
        }
      }, 100);
  });
}
async function attemptMicReconnectAndProbe(activeDeviceId, memory) {
  return (
    (await reconnectMicCapture(activeDeviceId)) &&
    probeMicAudioRecovery(
      () =>
        memory === voiceMicHealthState &&
        (activeMicCapture ? getMicCaptureDiagnostics() : undefined) !== undefined
    )
  );
}
async function getDesktopMicAccessStatus() {
  try {
    return await getDesktopMicBridge()?.getAccessStatus();
  } catch {
    undefined;
    return "unknown";
  }
}
function MicSwitchChevronIcon({ isOpen: isOpen }) {
  return (
    <svg
      width={10}
      height={10}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={joinClassNames(
        "w-2.5 h-2.5 shrink-0 opacity-75 transition-transform duration-200 ease-expo-out motion-reduce:transition-none",
        isOpen && "rotate-180"
      )}
    >
      <path
        d="M2.25 3.625L5 6.375L7.75 3.625"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function getMicDeviceLabel(deviceId, options, defaultMicName) {
  return deviceId ? options.find((item) => item.id === deviceId)?.label : defaultMicName;
}
function VoiceMicNoticeWrapper({ floating: floating, children: children }) {
  return floating ? (
    <>{children}</>
  ) : (
    <div className="relative z-[1] mb-1.5 flex w-full min-w-0 justify-end">{children}</div>
  );
}
function VoiceMicHealthNotice({
  memory: memory,
  hidden: hidden,
  activeDeviceId: activeDeviceId,
  options: options,
  defaultMicName: defaultMicName,
  floating: floating,
  switchedLabel: switchedLabel,
  onRefreshDevices: onRefreshDevices,
  onSelectDevice: onSelectDevice,
  onFlatline: onFlatline,
}) {
  var { voiceState: voiceState, muted: muted, link: link } = useVoiceSession(),
    [isSilent, setIsSilent] = React.useState(memory.silent),
    [isDismissed, setIsDismissed] = React.useState(memory.dismissed),
    [open, setOpen] = React.useState(false),
    ref = React.useRef(0),
    ref2 = React.useRef(0),
    ref3 = React.useRef(-Infinity),
    isSuppressed = muted || link !== undefined;
  if (isSuppressed && isSilent) {
    setIsSilent(false);
  }
  if (isSuppressed && open) {
    setOpen(false);
  }
  React.useEffect(
    () =>
      subscribeVoiceAudioActivity((source) => {
        var current = Date.now();
        if (source === "speaker" || isVoiceSpeakerActive()) {
          ref3.current = current;
        } else {
          if (current - ref3.current > 250) {
            memory.proven = true;
            memory.dismissed = false;
            if (!memory.silent) {
              memory.reconnected = false;
            }
            ref2.current = 0;
            setIsDismissed(false);
          }
        }
      }),
    [memory]
  );
  React.useEffect(() => {
    if (!isDismissed || open)
      if (voiceState !== "listening" || link !== undefined || muted) {
        memory.silent = false;
        ref2.current = 0;
        ref.current = 0;
      } else {
        var lastTickAt = Date.now(),
          intervalId = window.setInterval(() => {
            var current = Date.now(),
              current2 = current - lastTickAt;
            current2 = current2 > 0 ? Math.min(current2, 500) : 100;
            lastTickAt = current;
            if (isVoiceSpeakerActive()) {
              ref3.current = current;
            } else {
              if (!(current - ref3.current <= 250)) {
                if (micLevel >= 1e-6) {
                  ref.current += 1;
                  if (!(ref.current < 2)) {
                    ref2.current = 0;
                    memory.proven = true;
                    memory.reconnected = false;
                    if (memory.silent) {
                      memory.silent = false;
                      setIsSilent(false);
                    }
                  }
                } else {
                  ref.current = 0;
                  ref2.current += current2;
                  if (ref2.current >= (memory.proven ? 1e4 : 4e3) && !memory.silent) {
                    memory.silent = true;
                    setIsSilent(true);
                    current = activeMicCapture ? getMicCaptureDiagnostics() : undefined;
                    current2 = memory.reconnected
                      ? undefined
                      : attemptMicReconnectAndProbe(activeDeviceId, memory);
                    memory.reconnected = true;
                    onFlatline(memory.proven ? "lost" : "unproven", current, current2);
                    onRefreshDevices();
                  }
                }
              }
            }
          }, 100);
        return () => {
          window.clearInterval(intervalId);
        };
      }
  }, [
    activeDeviceId,
    isDismissed,
    open,
    link,
    memory,
    muted,
    onFlatline,
    onRefreshDevices,
    voiceState,
  ]);
  defaultMicName = (defaultMicName = getMicDeviceLabel(activeDeviceId, options, defaultMicName))
    ? `No audio from ${defaultMicName}`
    : "No mic audio detected";
  var showWarning = isSilent && !isDismissed && !isSuppressed,
    showNotice = (showWarning || open) && !hidden;
  hidden =
    !showNotice && !hidden && !isSuppressed && voiceState === "listening" && switchedLabel !== null;
  var selectedOption = options.find((item) => item.id === activeDeviceId) ?? options[0];
  return (
    <>
      <span role="status" className="sr-only">
        {showWarning ? `${defaultMicName}. Switch microphone.` : ""}
      </span>
      {showNotice && (
        <VoiceMicNoticeWrapper floating={floating}>
          <DropdownMenu
            open={open}
            onOpenChange={(nextOpen) => {
              setOpen(nextOpen);
              if (nextOpen) {
                onRefreshDevices();
              }
            }}
          >
            <div
              data-testid="voice-mic-warning"
              className={joinClassNames(
                "surface-opaque flex min-w-0 items-center gap-1 whitespace-nowrap rounded-md border border-border bg-secondary py-0.5 pl-2 pr-1 text-sm text-secondary-foreground shadow-sm",
                floating
                  ? "absolute bottom-full right-0 mb-2 max-w-[calc(100vw-2rem)]"
                  : "max-w-full",
                floating && "z-[8000]"
              )}
            >
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  data-testid="voice-mic-warning-switch"
                  aria-label={`${defaultMicName}. Switch mic`}
                  className={joinClassNames(
                    "group flex min-w-0 items-center gap-1.5 rounded-sm px-0.5 py-0.5 hover:text-foreground",
                    "cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card"
                  )}
                >
                  <SymbolIcon
                    name="warning"
                    size={14}
                    aria-hidden="true"
                    className="w-3.5 h-3.5 shrink-0 text-warning"
                  />
                  <span className="min-w-0 max-w-56 truncate">{defaultMicName}</span>
                  <span aria-hidden="true" className="shrink-0 text-muted-foreground">
                    {"\u00b7"}
                  </span>
                  <span className="shrink-0 font-medium text-foreground group-hover:underline">
                    Switch mic
                  </span>
                  <MicSwitchChevronIcon isOpen={open} />
                </button>
              </DropdownMenuTrigger>
              <span aria-hidden="true" className="shrink-0 text-muted-foreground">
                {"\u00b7"}
              </span>
              <button
                type="button"
                data-testid="voice-mic-warning-reconnect"
                onClick={() => {
                  reconnectMicCapture(activeDeviceId);
                }}
                className={joinClassNames(
                  "shrink-0 rounded-sm px-1 py-0.5 font-medium text-foreground hover:underline",
                  "cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card"
                )}
              >
                Reconnect
              </button>
              <button
                type="button"
                aria-label="Dismiss microphone warning"
                data-testid="voice-mic-warning-dismiss"
                onClick={() => {
                  memory.silent = false;
                  setIsSilent(false);
                  memory.dismissed = true;
                  setIsDismissed(true);
                  setOpen(false);
                }}
                className={joinClassNames(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-foreground/70 hover:bg-foreground/10 hover:text-foreground",
                  "cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card"
                )}
              >
                <SymbolIcon name="close" size={12} aria-hidden="true" className="w-3 h-3" />
              </button>
            </div>
            <DropdownMenuContent
              side="top"
              align="end"
              offset={8}
              collisionBoundary="viewport"
              className="min-w-48 max-w-72"
            >
              <DropdownMenuGroup>
                <OverlayMenuGroupLabel>Microphone</OverlayMenuGroupLabel>
                {options.map((item) => (
                  <DropdownMenuItem
                    key={item.id || "default"}
                    selected={item.id === selectedOption?.id}
                    data-testid={getVoiceMicOptionTestId(item.id)}
                    onClick={() => {
                      onSelectDevice(item.id);
                    }}
                  >
                    {item.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </VoiceMicNoticeWrapper>
      )}
      {hidden && (
        <VoiceMicNoticeWrapper floating={floating}>
          <div
            data-testid="voice-mic-switched"
            className={joinClassNames(
              "surface-opaque pointer-events-none flex min-w-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-border bg-secondary px-2.5 py-1 text-sm text-secondary-foreground shadow-sm",
              floating
                ? "absolute bottom-full right-0 mb-2 max-w-[calc(100vw-2rem)]"
                : "max-w-full",
              floating && "z-[8000]"
            )}
          >
            <SymbolIcon
              name="check_circle"
              size={14}
              aria-hidden="true"
              className="w-3.5 h-3.5 shrink-0 text-success"
            />
            <span className="min-w-0 max-w-56 truncate">{switchedLabel}</span>
          </div>
        </VoiceMicNoticeWrapper>
      )}
    </>
  );
}
export function VoiceMicControls({ floating = false, hidden = false }) {
  var context = React.useContext(SettingsContext),
    analyticsService = useAgentManagerServices()?.core.analyticsService,
    { voiceState: voiceState, muted: muted, link: link, startedAt: startedAt } = useVoiceSession(),
    prevSavedId = usePrefValue("voiceInputDeviceId") ?? "",
    {
      options: options,
      defaultMicName: defaultMicName,
      defaultSignature: defaultSignature,
      refresh: refresh,
    } = useAudioInputDevices2(),
    [pendingSelection, setPendingSelection] = React.useState(null),
    [, setEpoch] = React.useState(0),
    [switchedLabel, setSwitchedLabel] = React.useState(null),
    undefinedRef = React.useRef(undefined);
  React.useEffect(
    () => () => {
      window.clearTimeout(undefinedRef.current);
    },
    []
  );
  if (pendingSelection !== null && pendingSelection.prevSavedId !== prevSavedId) {
    setPendingSelection(null);
  }
  var activeDeviceId =
      pendingSelection !== null && pendingSelection.prevSavedId === prevSavedId
        ? pendingSelection.id
        : prevSavedId,
    memory = getVoiceMicHealthMemory(`${startedAt}:${activeDeviceId}`);
  React.useEffect(() => {
    if (defaultSignature !== undefined) {
      var defaultSignature2 = memory.defaultSignature;
      memory.defaultSignature = defaultSignature;
      if (
        defaultSignature2 !== undefined &&
        defaultSignature2 !== defaultSignature &&
        activeDeviceId === ""
      ) {
        memory.epoch += 1;
        memory.proven = false;
        memory.reconnected = false;
        memory.dismissed = false;
        memory.silent = false;
        setEpoch(memory.epoch);
      }
    }
  }, [activeDeviceId, defaultSignature, memory, setEpoch]);
  var reportSettingsError = (error) => {
      if (analyticsService) {
        recordUiClientError(analyticsService, uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
      } else {
        console.error(`[${uiErrorIds.USER_SETTINGS_UPDATE_FAILED}]`, error);
      }
    },
    handleFlatline = React.useCallback(
      (phase, diagnostics, reopenProbe) => {
        var mic_source = activeDeviceId ? "selected" : "default";
        (async () => {
          let desktop_mic_status = await getDesktopMicAccessStatus(),
            reopenCured = await reopenProbe;
          analyticsService?.fireEvent(analyticsEvents.VOICE_MIC_SILENT_WARNING, {
            extra: {
              phase: phase,
              mic_source: mic_source,
              ...diagnostics,
              ...(desktop_mic_status
                ? {
                    desktop_mic_status: desktop_mic_status,
                  }
                : {}),
              ...(reopenCured === undefined
                ? {}
                : {
                    reopen_cured: String(reopenCured),
                  }),
            },
          });
        })();
      },
      [analyticsService, activeDeviceId]
    ),
    announceSwitched =
      switchedLabel !== null && voiceState === "listening" && !muted && link === undefined;
  return (
    <>
      <VoiceMicHealthNotice
        key={`${memory.key}:${memory.epoch}`}
        memory={memory}
        hidden={hidden}
        activeDeviceId={activeDeviceId}
        options={options}
        defaultMicName={defaultMicName}
        floating={floating}
        switchedLabel={switchedLabel}
        onRefreshDevices={refresh}
        onSelectDevice={(id) => {
          if (id !== activeDeviceId) {
            setVoiceInputDevice(id);
            try {
              Promise.resolve(context?.getState().setPrefValue?.("voiceInputDeviceId", id)).catch(
                (error) => {
                  reportSettingsError(error);
                }
              );
            } catch (error) {
              reportSettingsError(error);
            }
            var micDeviceLabel = getMicDeviceLabel(id, options, defaultMicName);
            setSwitchedLabel(
              micDeviceLabel ? `Using ${micDeviceLabel}` : "Using system default microphone"
            );
            window.clearTimeout(undefinedRef.current);
            undefinedRef.current = window.setTimeout(() => {
              setSwitchedLabel(null);
            }, 2e3);
            setPendingSelection({
              prevSavedId: prevSavedId,
              id: id,
            });
          }
        }}
        onFlatline={handleFlatline}
      />
      <span role="status" className="sr-only">
        {announceSwitched ? `${switchedLabel}.` : ""}
      </span>
    </>
  );
}
function useVoiceCallController(options) {
  var enabled = options.enabled ?? true,
    voiceNamePref = usePrefValue("voiceName", enabled),
    prefValue = usePrefValue("voiceVolume", enabled),
    prefValue2 = usePrefValue("voiceInputDeviceId", enabled),
    prefValue3 = usePrefValue("voiceSpeed", enabled),
    cascadeId = options.cascadeId ?? null,
    logClickEvent = useLogClickEvent(),
    onStart = options.onStart,
    onStart2 = React.useCallback(() => {
      logClickEvent(
        analyticsEvents.VOICE_CALL_START,
        "voice_call_button",
        cascadeId
          ? {
              extra: {
                conversation_id: cascadeId,
              },
            }
          : undefined
      );
      onStart?.();
    }, [onStart, cascadeId, logClickEvent]),
    {
      isAvailable: isAvailable,
      startVoice: startVoice,
      stopVoice: stopVoice,
      voiceState: voiceState,
      voiceConvId: voiceConvId,
    } = useVoiceSessionManager({
      ...options,
      onStart: onStart2,
      voiceName: voiceNamePref ?? options.voiceName,
      voiceVolume: prefValue ?? options.voiceVolume,
      voiceInputDeviceId: prefValue2 ?? options.voiceInputDeviceId,
      voiceSpeed: prefValue3 ?? options.voiceSpeed,
    });
  voiceNamePref = useIsVoiceConnectingGrace();
  var isListening = voiceState === "listening" && !voiceNamePref,
    isOn = isListening && voiceConvId === options.cascadeId;
  return React.useMemo(() => {
    if (enabled && (isOn || (isAvailable && !isListening)))
      return {
        isOn: isOn,
        convId: cascadeId,
        start: (voiceName) => {
          startVoice(voiceName);
        },
        stop: stopVoice,
      };
  }, [cascadeId, enabled, isAvailable, isOn, startVoice, stopVoice, isListening]);
}
function VoiceLiveSparkleIcon() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 -960 960 960"
      fill="none"
      aria-hidden="true"
      className="w-[18px] h-[18px]"
    >
      <g transform="translate(34, -48)">
        <rect x="167.8" y="-575.2" width="82" height="350" rx="41" fill="currentColor" />
        <rect x="359.8" y="-662.7" width="82" height="525" rx="41" fill="currentColor" />
        <rect x="551.8" y="-512.7" width="82" height="225" rx="41" fill="currentColor" />
        <g transform="translate(724, -718) scale(0.96) translate(-729.61, 729.61)">
          <path
            d="M729.61-557.69q-6,0-8-6Q706.38-622 664.19-664.19t-100.5-57.42q-6-2-6-8q0-7 6-8q58.31-15.23 100.5-57.42t57.42-100.5q2-6 8-6q7,0 8,6q15.85,58.31 57.8,100.53t100.12,57.4q6,1 6,8q0,6-6,8q-58.31,15.23-100.5,57.42t-57.42,100.5q-1,6-8,6Z"
            fill="currentColor"
          />
        </g>
      </g>
    </svg>
  );
}
function reloadLocation() {
  window.location.reload();
}
function VoiceLivePill({
  onClick: onClick,
  onReload = reloadLocation,
  isOn = false,
  onEnd: onEnd,
  snapOnEnd = false,
}) {
  var { error: error, startedAt: startedAt, link: link } = useVoiceSession(),
    isConnecting = link?.phase === "connecting",
    convId = React.useContext(VoiceModeContext)?.convId,
    context = React.useContext(SettingsContext),
    prefValue = usePrefValue("voiceName"),
    [isOpen, setIsOpen] = React.useState(false),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef(null),
    ref4 = React.useRef(null),
    ref5 = React.useRef(isOn),
    offsetWidthRef = React.useRef(104),
    ref6 = React.useRef(null),
    [dismissedError, setDismissedError] = React.useState(null),
    [flashedError, setFlashedError] = React.useState(null),
    [settingsLinkClick, setSettingsLinkClick] = React.useState(null),
    ref7 = React.useRef({}),
    matchesConv = convId === undefined || error?.convId === undefined || convId === error.convId,
    tipDurationMs = error?.settingsLink ? 6e4 : 1e4,
    tipStartAt =
      error && settingsLinkClick?.error === error ? settingsLinkClick.at : (error?.at ?? 0),
    error2 =
      error && error !== dismissedError && matchesConv && Date.now() - tipStartAt < tipDurationMs
        ? error
        : null;
  convId = error2 !== null && error2 !== flashedError && Date.now() - error2.at < 450;
  React.useEffect(
    () => () => {
      window.clearTimeout(ref7.current.hideTip);
      window.clearTimeout(ref7.current.endFlash);
    },
    []
  );
  React.useEffect(() => {
    window.clearTimeout(ref7.current.hideTip);
    window.clearTimeout(ref7.current.endFlash);
    if (error && error !== dismissedError && matchesConv) {
      var elapsedMs = Date.now() - tipStartAt;
      if (!(elapsedMs >= tipDurationMs)) {
        ref7.current.hideTip = window.setTimeout(() => {
          clearVoiceSessionError(error);
          setDismissedError(error);
        }, tipDurationMs - elapsedMs);
        elapsedMs = Date.now() - error.at;
        if (elapsedMs < 450) {
          if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
            ref.current?.animate?.(VOICE_ERROR_SHAKE_KEYFRAMES, {
              duration: 350,
              easing: "cubic-bezier(.36,.07,.19,.97)",
            });
          }
          ref7.current.endFlash = window.setTimeout(() => {
            setFlashedError(error);
          }, 450 - elapsedMs);
        }
      }
    }
  }, [tipStartAt, dismissedError, error, matchesConv, tipDurationMs]);
  React.useLayoutEffect(() => {
    var current = ref5.current,
      isExpanding = (ref5.current = isOn) && Date.now() - lastVoiceStartClickMs < 15e3;
    if (isOn) {
      lastVoiceStartClickMs = 0;
    }
    var pillEl = ref.current,
      labelEl = ref2.current,
      sparkleIconEl = ref3.current,
      closeIconEl = ref4.current;
    if (
      pillEl &&
      sparkleIconEl &&
      closeIconEl &&
      pillEl.animate &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches &&
      ((isExpanding = (!current && isOn) || isExpanding),
      (current = current && !isOn && !snapOnEnd),
      isExpanding || current)
    ) {
      current = (isExpanding ? pillEl.offsetWidth : offsetWidthRef.current) || 104;
      offsetWidthRef.current = current;
      pillEl.style.overflow = "hidden";
      var pillAnimation = pillEl.animate(
        isExpanding
          ? [
              {
                width: "28px",
              },
              {
                width: `${current}px`,
              },
            ]
          : [
              {
                width: `${current}px`,
              },
              {
                width: "28px",
              },
            ],
        {
          duration: 240,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        }
      );
      ref6.current = isExpanding ? pillAnimation : null;
      pillAnimation.finished.then(
        () => {
          if (ref6.current === pillAnimation) {
            ref6.current = null;
          }
          pillEl.style.overflow = "";
        },
        () => {}
      );
      var animations = [
        pillAnimation,
        sparkleIconEl.animate(
          isExpanding
            ? [VOICE_ICON_VISIBLE_KEYFRAME, VOICE_ICON_HIDDEN_KEYFRAME]
            : [VOICE_ICON_HIDDEN_KEYFRAME, VOICE_ICON_VISIBLE_KEYFRAME],
          {
            duration: 220,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          }
        ),
        closeIconEl.animate(
          isExpanding
            ? [VOICE_ICON_HIDDEN_KEYFRAME, VOICE_ICON_VISIBLE_KEYFRAME]
            : [VOICE_ICON_VISIBLE_KEYFRAME, VOICE_ICON_HIDDEN_KEYFRAME],
          {
            duration: 220,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          }
        ),
      ];
      if (labelEl && isExpanding) {
        animations.push(
          labelEl.animate([VOICE_LABEL_HIDDEN_KEYFRAME, VOICE_LABEL_VISIBLE_KEYFRAME], {
            duration: 180,
            delay: 40,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          })
        );
      }
      return () => {
        for (let animation of animations) animation.cancel();
        ref6.current = null;
        pillEl.style.overflow = "";
      };
    }
  }, [isOn, snapOnEnd]);
  React.useLayoutEffect(() => {
    var pillElement = ref.current;
    if (isOn && !isConnecting && pillElement) {
      if (ref6.current) {
        ref6.current.cancel();
        ref6.current = null;
        pillElement.style.overflow = "";
      }
      if (pillElement.offsetWidth) {
        offsetWidthRef.current = pillElement.offsetWidth;
      }
    }
  }, [isOn, isConnecting]);
  var content = React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true,
    content2 = content ? "Start Live Chat" : "Start Voice mode";
  content = content ? "End Live chat" : "End Voice mode";
  var handleClick = () => {
      if (error) {
        clearVoiceSessionError(error);
        setDismissedError(error);
      }
      window.clearTimeout(ref7.current.hideTip);
      window.clearTimeout(ref7.current.endFlash);
      if (isValidVoiceName(prefValue)) {
        lastVoiceStartClickMs = Date.now();
        onClick?.();
      } else {
        setIsOpen(true);
      }
    },
    handleClick2 = () => {
      if (error2?.settingsLink) {
        setSettingsLinkClick({
          error: error2,
          at: Date.now(),
        });
        error2.settingsLink.open();
      }
    },
    handleClick3 = () => {
      if (ref.current?.offsetWidth) {
        offsetWidthRef.current = ref.current.offsetWidth;
      }
      onEnd?.();
    };
  return (
    <span className="relative flex">
      <span
        ref={ref}
        data-testid="voice-live-pill"
        className={joinClassNames(
          "relative flex h-7 rounded-full text-sm font-medium transition-colors duration-150 ease-expo-out",
          isOn || convId
            ? "bg-red-600 text-white"
            : "bg-foreground text-background hover:opacity-85"
        )}
      >
        {isOn ? (
          <>
            <span ref={ref2} className="flex">
              <span
                data-testid="voice-speed-reveal"
                className={joinClassNames(
                  "grid transition-[grid-template-columns] duration-240 ease-expo-out motion-reduce:transition-none",
                  isConnecting ? "grid-cols-[0fr]" : "grid-cols-[1fr]"
                )}
              >
                <span
                  className={joinClassNames(
                    "flex min-w-0 transition-opacity duration-200 ease-expo-out motion-reduce:transition-none",
                    isConnecting ? "overflow-hidden opacity-0" : "opacity-100"
                  )}
                >
                  {!isConnecting && (
                    <>
                      <VoiceSpeedButton />
                      <VoicePillDivider />
                    </>
                  )}
                </span>
              </span>
              <VoiceStatusSlot link={link} startedAt={startedAt} />
            </span>
            <VoicePillDivider />
            <button
              type="button"
              aria-label={content}
              data-testid="voice-end-button"
              data-tooltip-id="voice-end-tooltip"
              onClick={handleClick3}
              className={joinClassNames(
                "my-0.5 mx-0.5 h-6 w-6 rounded-full",
                "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out hover:bg-red-500 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card"
              )}
            />
            <CompactTooltipBaseUi id="voice-end-tooltip" content={content} />
          </>
        ) : (
          <button
            type="button"
            aria-label={content2}
            data-testid="voice-start-button"
            data-tooltip-id="voice-start-tooltip"
            onClick={handleClick}
            className={joinClassNames(
              "h-7 w-7 rounded-full",
              "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card"
            )}
          />
        )}
        <span className="pointer-events-none absolute inset-y-0 right-0 flex h-7 w-7 items-center justify-center">
          <span
            ref={ref3}
            aria-hidden="true"
            className={joinClassNames(
              "absolute inset-0 flex items-center justify-center",
              isOn ? "opacity-0" : "opacity-100"
            )}
          >
            <VoiceLiveSparkleIcon />
          </span>
          <span
            ref={ref4}
            aria-hidden="true"
            className={joinClassNames(
              "absolute inset-0 flex items-center justify-center",
              isOn ? "opacity-100" : "opacity-0"
            )}
          >
            <SymbolIcon name="close" size={16} className="w-4 h-4" />
          </span>
        </span>
      </span>
      {!isOn && !error2 && <CompactTooltipBaseUi id="voice-start-tooltip" content={content2} />}
      <VoicePickerModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
        }}
        onUse={(voiceName) => {
          setIsOpen(false);
          lastVoiceStartClickMs = Date.now();
          onClick?.(voiceName);
          context?.getState().setPrefValue?.("voiceName", voiceName);
        }}
      />
      {!isOn && error2 && (
        <span
          role="status"
          data-testid="voice-error-tip"
          className={joinClassNames(
            "surface-opaque absolute bottom-full right-0 mb-2 flex w-max max-w-[min(calc(100cqw-2.5rem),calc(100vw-2rem))] items-center gap-2.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-sm leading-4 text-secondary-foreground shadow-sm",
            !error2.retryable && !error2.reload && !error2.settingsLink && "pointer-events-none",
            "z-[8000]"
          )}
        >
          {error2.settingsLink ? (
            <span className="min-w-0">
              {error2.settingsLink.before}
              <button
                type="button"
                data-testid="voice-open-settings"
                onClick={handleClick2}
                className="inline cursor-pointer font-medium text-foreground underline underline-offset-2 hover:opacity-80"
              >
                {error2.settingsLink.label}
              </button>
              {error2.settingsLink.after}
            </span>
          ) : (
            <span className="min-w-0">{error2.message}</span>
          )}
          {(error2.reload || error2.retryable) && (
            <span aria-hidden="true" className="my-0.5 w-px shrink-0 self-stretch bg-border" />
          )}
          {error2.reload ? (
            <button
              type="button"
              data-testid="voice-reload"
              onClick={onReload}
              className="shrink-0 cursor-pointer whitespace-nowrap rounded px-1.5 py-0.5 font-medium text-foreground transition-colors hover:bg-foreground/10"
            >
              Reload
            </button>
          ) : (
            error2.retryable && (
              <button
                type="button"
                data-testid="voice-try-again"
                onClick={handleClick}
                className="shrink-0 cursor-pointer whitespace-nowrap rounded px-1.5 py-0.5 font-medium text-foreground transition-colors hover:bg-foreground/10"
              >
                Try again
              </button>
            )
          )}
        </span>
      )}
    </span>
  );
}
function formatCallDuration(durationMs) {
  durationMs = Math.max(0, Math.floor(durationMs / 1e3));
  return `${Math.floor(durationMs / 60)}:${String(durationMs % 60).padStart(2, "0")}`;
}
function toggleVoiceMute() {
  setVoiceState({
    muted: !voiceSessionSnapshot.muted,
  });
}
function toggleVoiceAgentMute() {
  setVoiceState({
    agentMuted: !voiceSessionSnapshot.agentMuted,
  });
  voiceAudioPlayer?.setVolume(voiceSessionSnapshot.agentMuted ? 0 : __S.aA);
}
function canExecute(event) {
  return (
    voiceSessionSnapshot.voiceState === "listening" &&
    !document.activeElement?.closest(".xterm") &&
    !(event?.target instanceof Element && event.target.closest(".xterm"))
  );
}
export function useToggleVoiceMuteCommand() {
  useCommandHandler("toggleVoiceMute", toggleVoiceMute, undefined, {
    canExecute: canExecute,
    allowInTextInput: true,
    ignorePaneScope: true,
  });
  return useKeybindingLabel("toggleVoiceMute");
}
export function useToggleVoiceAgentMuteCommand() {
  useCommandHandler("toggleVoiceAgentMute", toggleVoiceAgentMute, undefined, {
    canExecute: canExecute,
    allowInTextInput: true,
    ignorePaneScope: true,
  });
  return useKeybindingLabel("toggleVoiceAgentMute");
}
function VoiceCallTimer({ startedAt: startedAt, className: className }) {
  var [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    var intervalId = window.setInterval(() => {
      setNow(Date.now());
    }, 1e3);
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);
  var modeLabel =
    (React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true)
      ? "Live chat"
      : "Voice mode";
  startedAt = formatCallDuration(now - (startedAt ?? now));
  return (
    <span
      role="timer"
      aria-label={`${modeLabel}, ${startedAt}`}
      style={style7}
      className={joinClassNames(
        "text-[10px] font-semibold leading-none tabular-nums whitespace-nowrap",
        "select-none",
        className
      )}
    >
      {startedAt}
    </span>
  );
}
function VoiceMuteButton() {
  var { muted: muted } = useVoiceSession(),
    toggleVoiceMuteCommand = useToggleVoiceMuteCommand(),
    label = muted ? "Unmute mic" : "Mute mic";
  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-pressed={muted}
        data-tooltip-id="voice-mute-tooltip"
        data-testid="voice-mute-button"
        onClick={() => {
          setVoiceState({
            muted: !muted,
          });
        }}
        className={joinClassNames(
          "h-7 w-7 rounded-full",
          "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card",
          muted
            ? "bg-red-600 text-white hover:bg-red-500"
            : "bg-secondary text-secondary-foreground hover:bg-foreground/10 hover:text-foreground"
        )}
      >
        <SymbolIcon name={muted ? "mic_off" : "mic"} size={18} className="w-[18px] h-[18px]" />
      </button>
      <CompactTooltipBaseUi
        id="voice-mute-tooltip"
        content={toggleVoiceMuteCommand ? `${label} (${toggleVoiceMuteCommand})` : label}
      />
    </>
  );
}
function getVoiceSpeedIndex(speed) {
  speed = VOICE_PLAYBACK_SPEEDS.indexOf(speed);
  return speed === -1 ? Math.max(0, VOICE_PLAYBACK_SPEEDS.indexOf(1)) : speed;
}
function getVoiceSpeedSliderPosition(index) {
  return `calc(14px + (100% - 28px) * ${index / (VOICE_PLAYBACK_SPEEDS.length - 1)})`;
}
function VoiceSpeedPanel({ speed: speed, onChange: onChange }) {
  var value = getVoiceSpeedIndex(speed);
  speed = VOICE_PLAYBACK_SPEEDS.length - 1;
  var speedLabel = `${VOICE_PLAYBACK_SPEEDS[value]}x`,
    voiceSpeedSliderPosition = getVoiceSpeedSliderPosition(value);
  return (
    <div
      role="group"
      aria-label="Voice speed"
      data-testid="voice-speed-panel"
      className="select-none px-2.5 pt-2 pb-2.5"
    >
      <div className="text-sm font-medium leading-none text-muted-foreground">Voice speed</div>
      <div className="mt-2.5 flex items-center gap-2.5">
        <div
          data-testid="voice-speed-track"
          className="relative h-7 flex-1 overflow-hidden rounded-full bg-secondary ring-1 ring-inset ring-border transition-shadow has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary"
        >
          <div
            aria-hidden="true"
            data-testid="voice-speed-fill"
            className="absolute inset-y-0 left-0 rounded-full bg-primary transition-[width] duration-200 ease-expo-out motion-reduce:transition-none"
            style={{
              width: `calc(${voiceSpeedSliderPosition} + 14px)`,
            }}
          />
          {VOICE_PLAYBACK_SPEEDS.map((item, index) => (
            <span
              key={item}
              aria-hidden="true"
              data-testid="voice-speed-dot"
              className={joinClassNames(
                "absolute top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-200 ease-expo-out motion-reduce:transition-none",
                index < value ? "bg-white/60" : "bg-muted-foreground/50"
              )}
              style={{
                left: getVoiceSpeedSliderPosition(index),
              }}
            />
          ))}
          <span
            aria-hidden="true"
            data-testid="voice-speed-thumb"
            className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow-md transition-[left] duration-200 ease-expo-out motion-reduce:transition-none"
            style={{
              left: `calc(${voiceSpeedSliderPosition} - 10px)`,
            }}
          />
          <input
            type="range"
            aria-label="Voice speed"
            aria-valuetext={speedLabel}
            data-testid="voice-speed-slider"
            min={0}
            max={speed}
            step={1}
            value={value}
            onChange={(event) => {
              onChange(VOICE_PLAYBACK_SPEEDS[Number(event.target.value)]);
            }}
            className="absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none opacity-0"
          />
        </div>
        <span
          data-testid="voice-speed-readout"
          className="w-9 shrink-0 text-right text-sm font-semibold leading-none tabular-nums text-foreground"
        >
          {speedLabel}
        </span>
      </div>
    </div>
  );
}
function VoiceSpeedChevronIcon({ isOpen: isOpen, className: className }) {
  return (
    <svg
      width={10}
      height={10}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={joinClassNames(
        "w-2.5 h-2.5 shrink-0 opacity-75 transition-transform duration-200 ease-expo-out motion-reduce:transition-none",
        isOpen && "rotate-180",
        className
      )}
    >
      <path
        d="M2.25 3.625L5 6.375L7.75 3.625"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function VoiceSpeedButton() {
  var speed = React.useSyncExternalStore(
      subscribeVoiceSession,
      getVoicePlaybackSpeed,
      getVoicePlaybackSpeed
    ),
    context = React.useContext(SettingsContext),
    [open, handleOpenChange] = React.useState(false),
    isDefaultSpeed = speed === 1;
  return (
    <>
      <Popover open={open} onOpenChange={handleOpenChange} placement="top-start">
        <PopoverTrigger2 asChild>
          <button
            type="button"
            aria-label={`Voice Speed, ${`${speed}x`}`}
            aria-haspopup="dialog"
            aria-expanded={open}
            data-tooltip-id="voice-speed-tooltip"
            data-testid="voice-speed-button"
            className={joinClassNames(
              "my-0.5 ml-0.5 mr-0.5 h-6 gap-0.5 rounded-full pl-1.5 pr-1",
              "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out hover:bg-red-500 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card",
              open && "bg-red-500"
            )}
          >
            <span className="inline-grid items-center justify-items-center">
              {VOICE_PLAYBACK_SPEEDS.map((item) => (
                <span
                  key={item}
                  aria-hidden="true"
                  style={style7}
                  className={joinClassNames(
                    "invisible col-start-1 row-start-1",
                    "text-[10px] font-semibold leading-none tabular-nums whitespace-nowrap"
                  )}
                >
                  {item}
                </span>
              ))}
              <SymbolIcon
                name="speed"
                size={16}
                aria-hidden="true"
                data-testid="voice-speed-gauge"
                className={joinClassNames(
                  "col-start-1 row-start-1 w-4 h-4",
                  "transition-[opacity,transform] duration-200 ease-expo-out motion-reduce:transition-none",
                  isDefaultSpeed
                    ? "opacity-100 scale-100"
                    : "pointer-events-none opacity-0 scale-75"
                )}
              />
              <span
                aria-hidden="true"
                data-testid="voice-speed-value"
                style={style7}
                className={joinClassNames(
                  "col-start-1 row-start-1",
                  "text-[10px] font-semibold leading-none tabular-nums whitespace-nowrap",
                  "transition-[opacity,transform] duration-200 ease-expo-out motion-reduce:transition-none",
                  isDefaultSpeed
                    ? "pointer-events-none opacity-0 scale-75"
                    : "opacity-100 scale-100"
                )}
              >
                {isDefaultSpeed ? "" : speed}
              </span>
            </span>
            <VoiceSpeedChevronIcon isOpen={open} />
          </button>
        </PopoverTrigger2>
        <PopoverContent className="!w-60" placement="top-start" offset={8}>
          <VoiceSpeedPanel
            speed={speed}
            onChange={(nextSpeed) => {
              setVoicePlaybackSpeed(nextSpeed);
              context?.getState().setPrefValue?.("voiceSpeed", nextSpeed);
            }}
          />
        </PopoverContent>
      </Popover>
      {!open && <CompactTooltipBaseUi id="voice-speed-tooltip" content="Voice Speed" />}
    </>
  );
}
function VoicePillDivider() {
  return <span aria-hidden="true" className="my-auto h-3.5 w-px shrink-0 bg-white/25" />;
}
function VoiceStatusSlot({ link: link, startedAt: startedAt }) {
  return (
    <span
      data-testid="voice-status-slot"
      className="inline-grid min-w-7 items-center justify-items-center px-1"
    >
      {link ? (
        <VoiceLinkStatus
          link={link}
          className={joinClassNames(
            "col-start-1 row-start-1",
            "transition-[opacity,transform] duration-200 ease-expo-out starting:opacity-0 starting:scale-75 motion-reduce:transition-none"
          )}
        />
      ) : (
        <VoiceCallTimer
          startedAt={startedAt}
          className={joinClassNames(
            "col-start-1 row-start-1",
            "transition-[opacity,transform] duration-200 ease-expo-out starting:opacity-0 starting:scale-75 motion-reduce:transition-none"
          )}
        />
      )}
    </span>
  );
}
function VoicePill({ isOn = true, onStart: onStart, onEnd: onEnd, snapOnEnd: snapOnEnd }) {
  var isGoogleInternal =
      React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true,
    hostsMicWarning = !!React.useContext(VoiceModeContext)?.hostsMicWarning;
  return (
    <div
      role={isOn ? "group" : undefined}
      aria-label={isOn ? (isGoogleInternal ? "Live chat" : "Voice mode") : undefined}
      data-testid={isOn ? "voice-pill" : undefined}
      className="relative flex items-center gap-1"
    >
      {isOn && !hostsMicWarning && <VoiceMicControls floating />}
      {isOn && <VoiceMuteButton />}
      <VoiceLivePill isOn={isOn} onClick={onStart} onEnd={onEnd} snapOnEnd={snapOnEnd} />
    </div>
  );
}
function VoiceCallAgentMuteButton() {
  var isVoiceAgentMuted = useIsVoiceAgentMuted(),
    toggleVoiceAgentMuteCommand = useToggleVoiceAgentMuteCommand(),
    label =
      React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal === false
        ? "Antigravity"
        : "Jetski";
  label = isVoiceAgentMuted ? `Unmute ${label}` : `Mute ${label}`;
  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-pressed={isVoiceAgentMuted}
        data-tooltip-id="voice-call-agent-mute-tooltip"
        data-testid="voice-call-agent-mute"
        onClick={() => {
          setVoiceState({
            agentMuted: !isVoiceAgentMuted,
          });
          voiceAudioPlayer?.setVolume(voiceSessionSnapshot.agentMuted ? 0 : __S.aA);
        }}
        className={joinClassNames(
          "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card",
          isVoiceAgentMuted
            ? "h-7 w-7 rounded-full bg-foreground text-background hover:opacity-85"
            : "h-7 w-7 rounded-full bg-secondary text-secondary-foreground hover:bg-foreground/10 hover:text-foreground"
        )}
      >
        <SymbolIcon
          name={isVoiceAgentMuted ? "volume_off" : "volume_up"}
          size={18}
          className="w-[18px] h-[18px]"
        />
      </button>
      <CompactTooltipBaseUi
        id="voice-call-agent-mute-tooltip"
        content={toggleVoiceAgentMuteCommand ? `${label} (${toggleVoiceAgentMuteCommand})` : label}
      />
    </>
  );
}
function VoiceCallSpeedButton() {
  var speed = React.useSyncExternalStore(
      subscribeVoiceSession,
      getVoicePlaybackSpeed,
      getVoicePlaybackSpeed
    ),
    context = React.useContext(SettingsContext),
    [open, handleOpenChange] = React.useState(false);
  return (
    <>
      <Popover open={open} onOpenChange={handleOpenChange} placement="top-end">
        <PopoverTrigger2 asChild>
          <button
            type="button"
            aria-label={`Voice speed, ${`${speed}x`}`}
            aria-haspopup="dialog"
            aria-expanded={open}
            data-tooltip-id="voice-call-speed-tooltip"
            data-testid="voice-call-speed"
            className={joinClassNames(
              "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card",
              "h-7 shrink-0 gap-0.5 rounded-full pl-2 pr-1.5 @max-[300px]/callbar:w-7 @max-[300px]/callbar:px-0",
              open
                ? "bg-foreground/10 text-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-foreground/10 hover:text-foreground"
            )}
          >
            <SymbolIcon
              name="speed"
              size={16}
              aria-hidden="true"
              data-testid="voice-call-speed-gauge"
              className="w-4 h-4"
            />
            <VoiceSpeedChevronIcon isOpen={open} className="@max-[300px]/callbar:hidden" />
          </button>
        </PopoverTrigger2>
        <PopoverContent className="!w-60" placement="top-end" offset={8}>
          <VoiceSpeedPanel
            speed={speed}
            onChange={(nextSpeed) => {
              setVoicePlaybackSpeed(nextSpeed);
              context?.getState().setPrefValue?.("voiceSpeed", nextSpeed);
            }}
          />
        </PopoverContent>
      </Popover>
      {!open && (
        <CompactTooltipBaseUi
          id="voice-call-speed-tooltip"
          content={`Voice speed, ${`${speed}x`}`}
        />
      )}
    </>
  );
}
function VoiceCallStatus({ speaker: speaker }) {
  var { link: link, startedAt: startedAt } = useVoiceSession();
  return (
    <div className="flex min-w-0 items-center gap-2 overflow-hidden whitespace-nowrap pl-1 text-sm font-medium text-muted-foreground">
      {speaker}
      {link ? (
        <VoiceLinkStatus link={link} />
      ) : (
        <VoiceCallTimer startedAt={startedAt} className="text-[11px] @max-[380px]/callbar:hidden" />
      )}
    </div>
  );
}
function VoiceCallControls({
  collapsed: collapsed,
  onToggleCollapsed: onToggleCollapsed,
  speaker: speaker,
}) {
  var isGoogleInternal =
      React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true,
    content = collapsed ? "Expand" : "Minimize";
  return (
    <div
      role="group"
      aria-label={isGoogleInternal ? "Live chat" : "Voice mode"}
      data-testid="voice-call-controls"
      className="@container/callbar flex min-w-0 items-center justify-between gap-2"
    >
      <VoiceCallStatus speaker={speaker} />
      <div className="flex shrink-0 items-center gap-1 @max-[300px]/callbar:gap-0.5">
        <VoiceMuteButton />
        <VoiceCallAgentMuteButton />
        <VoiceCallSpeedButton />
        <button
          type="button"
          aria-label={content}
          aria-expanded={!collapsed}
          data-tooltip-id="voice-call-collapse-tooltip"
          data-testid="voice-call-collapse"
          onClick={onToggleCollapsed}
          className={joinClassNames(
            "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card",
            "h-7 w-7 rounded-full text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
          )}
        >
          <SymbolIcon
            name={collapsed ? "keyboard_arrow_up" : "keyboard_arrow_down"}
            size={18}
            className="w-[18px] h-[18px]"
          />
        </button>
        <CompactTooltipBaseUi id="voice-call-collapse-tooltip" content={content} />
        <span
          aria-hidden="true"
          className="mx-0.5 h-4 w-px bg-border @max-[340px]/callbar:hidden"
        />
        <button
          type="button"
          aria-label={isGoogleInternal ? "End Live chat" : "End Voice mode"}
          data-testid="voice-call-end"
          onClick={handleClick}
          className={joinClassNames(
            "flex items-center justify-center cursor-pointer select-none outline-none transition-colors duration-150 ease-expo-out focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-card",
            "h-7 shrink-0 gap-1 rounded-full bg-red-600 pl-2 pr-2.5 text-sm font-semibold text-white hover:bg-red-500 @max-[420px]/callbar:w-7 @max-[420px]/callbar:px-0"
          )}
        >
          <SymbolIcon name="close" size={14} className="w-3.5 h-3.5" />
          <span className="@max-[420px]/callbar:hidden">End</span>
        </button>
      </div>
    </div>
  );
}
function isComposerInFocusScope(composer, focused) {
  if (!composer) return false;
  focused = focused?.closest('[data-side-panel-focus-scope="true"]') ?? null;
  return composer.closest('[data-side-panel-focus-scope="true"]')
    ? (focused?.contains(composer) ?? false)
    : !focused?.querySelector("[data-agent-composer-root]");
}
function SelectedAgentChip({ agent: agent }) {
  var id = React.useId();
  return agent ? (
    <>
      <span
        data-testid="selected-agent-chip"
        data-tooltip-id={id}
        className="flex shrink-0 items-center gap-1 h-6 pl-1.5 pr-2 rounded-full bg-secondary text-secondary-foreground select-none"
      >
        <SymbolIcon name="smart_toy" size={14} className="shrink-0" />
        <span className="text-sm truncate max-w-[120px]">
          <ScreenReaderOnly>{"Agent: "}</ScreenReaderOnly>
          {agent.name}
        </span>
      </span>
      <CompactTooltipBaseUi id={id} place="top">
        {"Agent: "}
        {agent.name}. Change it in the model menu.
      </CompactTooltipBaseUi>
    </>
  ) : null;
}
function ConversationAgentBadge({
  conversationAgentScript: conversationAgentScript,
  isSubagent: isSubagent,
}) {
  return conversationAgentScript ? (
    <div
      className="py-1 px-2 flex items-center gap-1 rounded-md text-secondary-foreground"
      title={isSubagent ? "Subagent" : "Agent Script"}
    >
      <SymbolIcon
        name={isSubagent ? "robot_2" : "article_spark"}
        size={14}
        className="text-secondary-foreground"
      />
      <span className="text-sm select-none">{conversationAgentScript.name}</span>
    </div>
  ) : null;
}
function ComposerFooter({
  cancelInvocation: cancelInvocation,
  isRunning: isRunning,
  canQueue: canQueue,
  isConvoInputEmpty: isConvoInputEmpty,
  canSendWithoutText: canSendWithoutText,
  isConvoLoading: isConvoLoading,
  handleSubmit: handleSubmit,
  modelSelector: modelSelector,
  environmentSelector: environmentSelector,
  currentModelConfig: currentModelConfig,
  handleImageUpload: handleImageUpload,
  onAttachFolder: onAttachFolder,
  lexicalRef: lexicalRef,
  dropdownPlacement: dropdownPlacement,
  captureScreenRecording: captureScreenRecording,
  startRecording: startRecording,
  stopRecording: stopRecording,
  audioPhase: audioPhase,
  hasAttachments: hasAttachments,
  hasMicrophone: hasMicrophone,
  isStreamingTranscriptionEnabled: isStreamingTranscriptionEnabled,
  audioLevel: audioLevel,
  isUploading: isUploading,
  isFetchingMcpPrompts: isFetchingMcpPrompts,
  sendBlock: sendBlock,
  inExistingConversation: inExistingConversation,
  conversationAgentScript: conversationAgentScript,
  selectedEnvironment: selectedEnvironment,
  setSelectedEnvironment: setSelectedEnvironment,
  isCreatingEnvironment: isCreatingEnvironment,
  isGitRepo: isGitRepo,
  isCitcWorkspace: isCitcWorkspace,
  isPendingNewWorkspace: isPendingNewWorkspace,
  battleMode: battleMode,
  autonomousModeConfig: autonomousModeConfig,
  slashCommandItems: slashCommandItems,
  sideQuestionControl: sideQuestionControl,
  permissionsSelector: permissionsSelector,
  contextUsageIndicator: contextUsageIndicator,
  connectorsMenu: connectorsMenu,
  isSubagent: isSubagent,
  onOpenDrivePlugin: onOpenDrivePlugin,
  conversationCapabilities = DEFAULT_CONVERSATION_CAPABILITIES,
  selectedAgent: selectedAgent,
}) {
  var ref = React.useRef(null),
    compact = useIsCompactWidth(ref),
    BattleHarnessPicker = useBuildBindings()?.internalModes,
    InternalModesDropdown = BattleHarnessPicker?.InternalModesDropdown;
  BattleHarnessPicker = BattleHarnessPicker?.BattleHarnessPicker;
  var logClickEvent = useLogClickEvent(),
    isMendelExperimentEnabled = useIsMendelExperimentEnabled("enable-browser-subagent-v2"),
    submit = useFeatureManager(),
    isAllowed = submit.get("browser")?.status.isAllowed ?? true,
    items = submit.get("conciergeAgent"),
    enabled = !!submit.get("pluginContextProviders")?.enabled,
    {
      providers: providers,
      hasSettledInitialFetch: hasSettledInitialFetch,
      reprobeIfStale: reprobeIfStale,
    } = useContextProviders({
      enabled: enabled,
    }),
    driveProvider = React.useMemo(
      () => providers.find((item) => item.trigger === "drive"),
      [providers]
    ),
    {
      openFileDialog: openFileDialog,
      fileInputRef: fileInputRef,
      handleFileChange: handleFileChange,
    } = useFileUploadDialog({
      onFilesSelected: handleImageUpload,
    });
  handleImageUpload = React.useMemo(
    () => modelSupportsAudio(currentModelConfig),
    [currentModelConfig]
  );
  var isConciergeMicOn =
    (useBuildBindings()?.conciergeCos?.useIsConciergeMicOn ?? useDefaultConciergeMicOff)() &&
    items?.enabled;
  submit = React.useCallback(() => {
    if (audioPhase === "recording") {
      stopRecording();
    } else {
      if (!(audioPhase !== "idle" || isConciergeMicOn)) {
        startRecording();
      }
    }
  }, [audioPhase, startRecording, stopRecording, isConciergeMicOn]);
  items = hasMicrophone !== false;
  useCommandHandler(
    isStreamingTranscriptionEnabled && items ? "toggleVoiceRecording" : undefined,
    submit
  );
  submit = React.useCallback(() => {
    if (!isConciergeMicOn) {
      startRecording();
    }
  }, [isConciergeMicOn, startRecording]);
  items = items && !isStreamingTranscriptionEnabled && handleImageUpload;
  useHoldCommandHandler(
    items ? "startVoiceRecording" : undefined,
    items ? "stopVoiceRecording" : undefined,
    submit,
    stopRecording
  );
  var insertTrigger = React.useCallback(
      (triggerText) => {
        var lexical = lexicalRef.current;
        if (lexical) {
          insertTriggerText(lexical, triggerText);
          queueMicrotask(() => {
            focusEditorWithoutScroll(lexical);
          });
        }
      },
      [lexicalRef]
    ),
    onClick = React.useCallback(() => {
      logClickEvent(analyticsEvents.SLASH_COMMAND_TRIGGER, "slash_button");
      insertTrigger("/");
    }, [insertTrigger, logClickEvent]),
    onClick2 = React.useCallback(() => {
      logClickEvent(analyticsEvents.MENTION_TRIGGER, "mention_button");
      insertTrigger("@");
    }, [insertTrigger, logClickEvent]),
    onClick3 = React.useCallback(() => {
      if (lexicalRef.current) {
        var browserCommand = slashCommandItems?.find(
          (item) => isMessage(item, SlashCommandDefinitionSchema) && item.info?.name === "browser"
        );
        logClickEvent(analyticsEvents.SLASH_COMMAND_TRIGGER, "browser_button");
        insertBrowserSlashCommand(lexicalRef.current, browserCommand?.info);
      }
    }, [lexicalRef, slashCommandItems, logClickEvent]),
    contextMenuItems = React.useMemo(() => {
      var menuItems = [];
      menuItems.push({
        icon: (iconProps) => (
          <SymbolIcon
            name="attach_file"
            size={iconProps.width ? Number(iconProps.width) : 14}
            className={iconProps.className}
          />
        ),
        label: "Files",
        onClick: openFileDialog,
      });
      menuItems.push({
        icon: (iconProps) => (
          <SymbolIcon
            name="folder"
            size={iconProps.width ? Number(iconProps.width) : 14}
            className={iconProps.className}
          />
        ),
        label: "Folder",
        onClick: () => void onAttachFolder(),
      });
      menuItems.push({
        icon: (iconProps) => (
          <SymbolIcon
            name="alternate_email"
            size={iconProps.width ? Number(iconProps.width) : 14}
            className={iconProps.className}
          />
        ),
        label: "Mentions",
        onClick: onClick2,
      });
      menuItems.push({
        icon: (iconProps) => (
          <SquareSlashIcon
            width={iconProps.width}
            height={iconProps.height}
            className={iconProps.className}
          />
        ),
        label: "Actions",
        onClick: onClick,
      });
      if (isMendelExperimentEnabled && conversationCapabilities.browserSubagent && isAllowed) {
        menuItems.push({
          icon: Icon,
          label: "Browser",
          onClick: onClick3,
        });
      }
      if (captureScreenRecording) {
        menuItems.push({
          icon: (iconProps) => (
            <SymbolIcon
              name="computer"
              size={iconProps.width ? Number(iconProps.width) : 14}
              className={iconProps.className}
            />
          ),
          label: "Screen Recording",
          onClick: captureScreenRecording,
        });
      }
      if (enabled) {
        let driveAction =
          !driveProvider && hasSettledInitialFetch && onOpenDrivePlugin
            ? {
                trailingComponent: (
                  <span className="ml-auto pl-3 text-sm text-primary">Set up</span>
                ),
                onClick: () => {
                  onOpenDrivePlugin();
                },
              }
            : driveProvider?.disabled
              ? {
                  trailingComponent: (
                    <span className="ml-auto pl-3 text-sm text-amber-500">Log in</span>
                  ),
                  onClick: onOpenDrivePlugin
                    ? () => {
                        onOpenDrivePlugin({
                          pluginDir: driveProvider.pluginDir || "gdrive",
                          pluginTab: "accounts",
                        });
                      }
                    : () => {
                        insertTrigger("@drive:");
                      },
                }
              : {
                  onClick: () => {
                    insertTrigger("@drive:");
                  },
                };
        menuItems.push({
          icon: (iconProps) => (
            <SymbolIcon
              name="drive"
              size={iconProps.width ? Number(iconProps.width) : 14}
              className={iconProps.className}
            />
          ),
          label: "Drive",
          trailingComponent: driveAction.trailingComponent,
          onClick: driveAction.onClick,
        });
      }
      if (connectorsMenu) {
        menuItems.push({
          icon: (iconProps) => (
            <SymbolIcon
              name="extension"
              size={iconProps.width ? Number(iconProps.width) : 14}
              className={iconProps.className}
            />
          ),
          label: "Connectors",
          onClick: () => {},
          submenu: connectorsMenu,
        });
      }
      return menuItems;
    }, [
      connectorsMenu,
      onClick2,
      onClick,
      onClick3,
      insertTrigger,
      openFileDialog,
      onAttachFolder,
      captureScreenRecording,
      isMendelExperimentEnabled,
      conversationCapabilities.browserSubagent,
      isAllowed,
      enabled,
      driveProvider,
      hasSettledInitialFetch,
      onOpenDrivePlugin,
    ]);
  items = React.useMemo(() => [contextMenuItems], [contextMenuItems]);
  submit = React.useCallback(
    (Ta) => {
      if (lexicalRef?.current) {
        logClickEvent(analyticsEvents.MESSAGE_SEND, "send_message", {
          extra: {
            hasAttachments: String(hasAttachments),
          },
        });
        handleSubmit(lexicalRef.current, Ta);
      }
    },
    [lexicalRef, handleSubmit, logClickEvent, hasAttachments]
  );
  return (
    <div
      ref={ref}
      {...COMPOSER_ROOT_DATA_ATTR}
      className="agy-composer-footer @container/input-footer flex w-full items-center justify-between gap-1 p-0.5"
    >
      <div className="flex min-w-0 flex-1 items-center gap-0">
        <AddContextDropdown
          items={items}
          dropdownPlacement={dropdownPlacement}
          onOpenChange={(isOpen) => {
            if (isOpen) {
              reprobeIfStale();
            }
          }}
        />
        <FileUploadInput ref={fileInputRef} onChange={handleFileChange} multiple />
        <div className="flex items-center gap-0 min-w-0">
          {selectedEnvironment !== undefined && setSelectedEnvironment && (
            <AgentEnvironmentSelector
              selectedEnvironment={selectedEnvironment}
              setSelectedEnvironment={setSelectedEnvironment}
              dropdownPlacement={dropdownPlacement}
              inExistingConversation={inExistingConversation}
              isCreatingEnvironment={isCreatingEnvironment}
              isGitRepo={isGitRepo}
              isCitcWorkspace={isCitcWorkspace}
              isPendingNewWorkspace={isPendingNewWorkspace}
            />
          )}
          <ConversationAgentBadge
            conversationAgentScript={conversationAgentScript}
            isSubagent={isSubagent}
          />
          <div className="flex items-center gap-1 min-w-0">
            {modelSelector}
            <SelectedAgentChip agent={selectedAgent} />
            {environmentSelector}
          </div>
          {InternalModesDropdown &&
            React.createElement(InternalModesDropdown, {
              battleMode: battleMode,
              autonomousModeConfig: autonomousModeConfig,
              dropdownPlacement: dropdownPlacement,
              compact: compact,
            })}
          {BattleHarnessPicker &&
            battleMode?.harnesses &&
            React.createElement(BattleHarnessPicker, {
              harnesses: battleMode.harnesses.registered,
              status: battleMode.harnesses.status,
              selected: battleMode.harnesses.selected,
              setSelected: battleMode.harnesses.setSelected,
              maxPicks: battleMode.maxForks,
              armPairs: battleMode.harnessArmPairs ?? [],
              placement: dropdownPlacement,
            })}
          {sideQuestionControl}
        </div>
      </div>
      <div className="shrink-0 flex items-center gap-0.5">
        {contextUsageIndicator}
        {permissionsSelector}
        <ComposerActionButtons
          isRunning={isRunning}
          canQueue={canQueue}
          isInputEmpty={isConvoInputEmpty}
          canSendWithoutText={canSendWithoutText}
          isConvoLoading={isConvoLoading}
          cancelInvocation={cancelInvocation}
          submit={submit}
          hasAttachments={hasAttachments}
          isUploading={isUploading}
          isFetchingMcpPrompts={isFetchingMcpPrompts}
          sendBlock={sendBlock}
          isCreatingEnvironment={isCreatingEnvironment}
          audioPhase={audioPhase}
          stopRecording={stopRecording}
          startRecording={startRecording}
          canUploadAudio={handleImageUpload}
          hasMicrophone={hasMicrophone}
          isStreamingTranscriptionEnabled={isStreamingTranscriptionEnabled}
          audioLevel={audioLevel}
        />
      </div>
    </div>
  );
}
function useAnnounceQueuedMessages(current, current2) {
  var ref = React.useRef(0),
    ref2 = React.useRef(current2);
  React.useEffect(() => {
    if (ref2.current !== current2) {
      ref2.current = current2;
    } else {
      if (current > ref.current) {
        announceToScreenReader(
          `${current === 1 ? "Message queued." : `Message queued. ${current} messages in queue.`} Sends after agent finishes working. Actions available: Send Now, Edit, Delete.`,
          "polite"
        );
      }
    }
    ref.current = current;
  }, [current, current2]);
}
function formatQueuedMessageLabel(text, attachmentCount, hasReviewComments) {
  return (
    text.trim() ||
    (attachmentCount > 0 ? `${attachmentCount} attachment(s)` : "") ||
    (hasReviewComments ? "review comments" : "") ||
    "empty message"
  );
}
function announceQueuedMessageDeleted() {
  announceToScreenReader("Queued message deleted");
}
function isSoftwareWebGlRenderer(gl) {
  var extension = gl.getExtension("WEBGL_debug_renderer_info");
  return /swiftshader|llvmpipe|software|basic render driver/i.test(
    extension ? String(gl.getParameter(extension.UNMASKED_RENDERER_WEBGL)) : ""
  );
}
function createWebGlShaderRenderer(
  canvas,
  initialWidth,
  initialHeight,
  resize,
  { requireGpu = false, fieldPass: fieldPass } = {}
) {
  var dpr = Math.min(2, window.devicePixelRatio || 1),
    k = null;
  try {
    k = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
      failIfMajorPerformanceCaveat: requireGpu,
    });
  } catch {
    return null;
  }
  if (!k) return null;
  if (requireGpu && isSoftwareWebGlRenderer(k)) {
    k.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  }
  var gl = k,
    shaders = [],
    programs = [],
    compileShader = (shader, source) => {
      shader = gl.createShader(shader);
      if (!shader) return null;
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
  requireGpu = (vertexShader, fragmentShader) => {
    fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShader);
    var program = gl.createProgram();
    if (!vertexShader || !fragmentShader || !program) return null;
    programs.push(program);
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    return program;
  };
  k = compileShader(
    gl.VERTEX_SHADER,
    "\nattribute vec2 p;\nvoid main() { gl_Position = vec4(p, 0., 1.); }\n"
  );
  var fieldProgram = fieldPass ? requireGpu(k, fieldPass.fragmentShader) : null,
    mainProgram = requireGpu(k, resize),
    cleanupShaders = () => {
      programs.forEach((item) => {
        gl.deleteProgram(item);
      });
      shaders.forEach((item) => {
        gl.deleteShader(item);
      });
    };
  resize = () => {
    cleanupShaders();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  };
  if (
    !mainProgram ||
    (fieldPass && !fieldProgram) ||
    !programs.every((item) => gl.getProgramParameter(item, gl.LINK_STATUS))
  )
    return resize();
  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  requireGpu = gl.getAttribLocation(mainProgram, "p");
  if (fieldProgram && gl.getAttribLocation(fieldProgram, "p") !== requireGpu) return resize();
  gl.enableVertexAttribArray(requireGpu);
  gl.vertexAttribPointer(requireGpu, 2, gl.FLOAT, false, 0, 0);
  var map = new Map(),
    getUniformLocation = (program, uniformName) => {
      var uniformCache = map.get(program);
      if (!uniformCache) {
        uniformCache = new Map();
        map.set(program, uniformCache);
      }
      if (!uniformCache.has(uniformName)) {
        uniformCache.set(uniformName, gl.getUniformLocation(program, uniformName));
      }
      return uniformCache.get(uniformName) ?? null;
    },
    fieldTexture = null,
    fieldFramebuffer = null,
    fieldWidth = 0,
    fieldHeight = 0;
  if (fieldProgram) {
    fieldTexture = gl.createTexture();
    fieldFramebuffer = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
    for (let [pname, paramValue] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, pname, paramValue);
  }
  var width = 0,
    height = 0;
  resize = (nextWidth, nextHeight) => {
    nextWidth = Math.max(1, Math.round(nextWidth * dpr));
    nextHeight = Math.max(1, Math.round(nextHeight * dpr));
    if (width && nextWidth === canvas.width && nextHeight === canvas.height) return false;
    width = nextWidth;
    height = nextHeight;
    canvas.width = width;
    canvas.height = height;
    for (let shaderProgram of programs) {
      gl.useProgram(shaderProgram);
      gl.uniform2f(getUniformLocation(shaderProgram, "uRes"), width, height);
      gl.uniform1f(getUniformLocation(shaderProgram, "uDpr"), dpr);
    }
    if (fieldPass && fieldProgram) {
      fieldWidth = Math.ceil(width / dpr / fieldPass.cellCssPx) + 1;
      fieldHeight = Math.ceil(height / dpr / fieldPass.cellCssPx) + 1;
      gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        fieldWidth,
        fieldHeight,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null
      );
      gl.bindFramebuffer(gl.FRAMEBUFFER, fieldFramebuffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fieldTexture, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.useProgram(fieldProgram);
      gl.uniform1f(getUniformLocation(fieldProgram, "uFieldCell"), fieldPass.cellCssPx);
      gl.useProgram(mainProgram);
      gl.uniform1f(getUniformLocation(mainProgram, "uFieldCell"), fieldPass.cellCssPx);
      gl.uniform2f(getUniformLocation(mainProgram, "uFieldRes"), fieldWidth, fieldHeight);
      gl.uniform1i(getUniformLocation(mainProgram, "uField"), 0);
    }
    gl.useProgram(mainProgram);
    gl.viewport(0, 0, width, height);
    return true;
  };
  resize(initialWidth, initialHeight);
  var applyUniforms = (program, uniforms) => {
    for (let [uniformName, rawValue] of Object.entries(uniforms)) {
      uniforms = uniformName;
      let value = rawValue;
      if (typeof value === "number") {
        gl.uniform1f(getUniformLocation(program, uniforms), value);
      } else {
        gl.uniform3fv(getUniformLocation(program, uniforms), value);
      }
    }
  };
  return {
    draw(uniforms) {
      if (!gl.isContextLost()) {
        if (fieldProgram) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, fieldFramebuffer);
          gl.viewport(0, 0, fieldWidth, fieldHeight);
          gl.useProgram(fieldProgram);
          applyUniforms(fieldProgram, uniforms);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.viewport(0, 0, width, height);
          gl.useProgram(mainProgram);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
        }
        applyUniforms(mainProgram, uniforms);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    },
    resize: resize,
    dispose() {
      gl.deleteBuffer(buffer);
      if (fieldTexture) {
        gl.deleteTexture(fieldTexture);
      }
      if (fieldFramebuffer) {
        gl.deleteFramebuffer(fieldFramebuffer);
      }
      cleanupShaders();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
function createVoiceGlowRenderer(canvas) {
  var webGlShaderRenderer = createWebGlShaderRenderer(
    canvas,
    980,
    360,
    "\nprecision highp float;\nuniform vec2 uRes;\nuniform float uDpr, uTime, uLevel, uActivity, uMix, uPresence, uDark;\n// The agent's side takes its voice's colours (the picker orb palette).\nuniform vec3 uAgentDeep, uAgentCore, uAgentGlint;\n\n\nfloat hash(vec2 p) {\n  p = fract(p * vec2(123.34, 456.21));\n  p += dot(p, p + 45.32);\n  return fract(p.x * p.y);\n}\nfloat noise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  vec2 u = f * f * (3. - 2. * f);\n  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),\n             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);\n}\nfloat fbm(vec2 p) {\n  float v = 0., a = .5;\n  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= .5; }\n  return v;\n}\n\n// Four-stop ramp per theme; m blends you (cyan) into the agent (its voice).\nvec3 ramp(float t, float m) {\n  vec3 w = vec3(1.);\n  vec3 d0 = vec3(.020, .035, .110), d1y = vec3(.040, .230, .480), d1a = uAgentDeep,\n       d2y = vec3(.260, .640, 1.00), d2a = uAgentCore,\n       d3 = mix(vec3(.780, .860, 1.00), mix(uAgentGlint, w, .3), m);\n  vec3 l0 = vec3(.960, .980, 1.00), l1y = vec3(.700, .890, 1.00), l1a = mix(uAgentCore, w, .6),\n       l2y = vec3(.330, .760, .980), l2a = uAgentCore,\n       l3 = mix(vec3(.990, 1.00, 1.00), mix(uAgentGlint, w, .6), m);\n  vec3 c0 = mix(l0, d0, uDark);\n  vec3 c1 = mix(mix(l1y, l1a, m), mix(d1y, d1a, m), uDark);\n  vec3 c2 = mix(mix(l2y, l2a, m), mix(d2y, d2a, m), uDark);\n  vec3 c3 = mix(l3, d3, uDark);\n  return t < .45 ? mix(c0, c1, t / .45)\n       : t < .8 ? mix(c1, c2, (t - .45) / .35)\n       : mix(c2, c3, (t - .8) / .2);\n}\n\n// One soft lobe of the light, the picker orb's blurred ellipse stretched\n// along the horizon: a solid ellipse under a heavy blur.\nfloat lobe(vec2 p, vec2 c, vec2 r, float ang) {\n  vec2 d = p - c;\n  d = vec2(cos(ang) * d.x - sin(ang) * d.y, sin(ang) * d.x + cos(ang) * d.y);\n  return smoothstep(1.55, .45, length(d / r));\n}\n\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / uRes;\n  float t = uTime;\n  vec2 p = vec2((uv.x - .5) * uRes.x / uRes.y, uv.y);\n  // Domain-warped cloud, lit from just under the composer's top edge. The\n  // light leans left for you and right for the agent.\n  vec2 q = p + .22 * vec2(fbm(p * .55 + vec2(t * .04, 0.)),\n                          fbm(p * .55 + vec2(3.1, -t * .03))) - .11;\n  vec2 src = vec2(mix(-.55, .55, uMix) + .12 * sin(t * .13), .42);\n  vec2 dv = (q - src) * vec2(.42, 1.05);\n  float glow = exp(-dot(dv, dv) * mix(2.6, 1.3, uLevel));\n  float n = fbm(q * .8 + t * .05);\n  // The orb's texture inside the same light: five wide, blurred lobes\n  // drifting around the light source (same orbits as the picker orb), so\n  // the light breathes in soft overlapping masses instead of a flat cloud.\n  float sp = 1. + .35 * uLevel;\n  float lobes =\n      lobe(q, src + sp * vec2(-.42 + .1 * sin(t * .5), -.06 + .04 * cos(t * .45)),\n           vec2(.62, .26) * sp, .2 * sin(t * .2)) +\n      lobe(q, src + sp * vec2(.4 + .1 * sin(t * .63 + 1.), -.1 + .04 * cos(t * .56 + 2.)),\n           vec2(.58, .28) * sp, -.2 * sin(t * .2 + 1.)) +\n      lobe(q, src + sp * vec2(-.12 + .1 * sin(t * .76 + 2.), .12 + .04 * cos(t * .67 + 4.)),\n           vec2(.66, .24) * sp, .15 * sin(t * .2 + 2.)) +\n      lobe(q, src + sp * vec2(.26 + .1 * sin(t * .89 + 3.), .1 + .04 * cos(t * .78 + 6.)),\n           vec2(.5, .22) * sp, -.15 * sin(t * .2 + 3.)) +\n      lobe(q, src + sp * vec2(.04 * sin(t * 1.02 + 4.), -.02 + .04 * cos(t * .89 + 8.)),\n           vec2(.44, .22) * sp, .1 * sin(t * .2 + 4.));\n  float soft = 1. - exp(-lobes * .9);\n  // The hot spot comes from a tighter core than the overall light, so the\n  // brightest area stays small; capped well below the ramp's white so it\n  // stays coloured, like the orb.\n  float core = exp(-dot(dv, dv) * mix(4.6, 2.8, uLevel));\n  float field = clamp((glow * .6 + core * .4) * (.4 + .7 * soft) * (.85 + .3 * n) +\n      .05 * soft, 0., 1.) * .76;\n  vec3 col = ramp(field, uMix);\n\n  // Halftone dots in CSS pixels, in perspective: cells shrink toward the\n  // top, y is the integral of the x scale so dots stay round, and rows ride\n  // a slow swell.\n  vec2 px = gl_FragCoord.xy / uDpr;\n  vec2 res = uRes / uDpr;\n  float persp = 1. / (.55 + uv.y);\n  vec2 g = vec2((px.x - res.x * .5) * persp, res.y * log(.55 + uv.y));\n  g.y += 10. * sin(g.x * .007 + t * .22) + 3. * sin(g.x * .019 - t * .15);\n  vec2 c = fract(g / 8.) - .5;\n  float band = smoothstep(.35, .6, field) * smoothstep(.95, .65, field);\n  float mask = band * smoothstep(.45, .62, uv.y) * smoothstep(.95, .7, uv.y);\n  // Dots recede to a faint texture between turns and rise with speech.\n  mask *= mix(.35, 1., uActivity);\n  float r = .08 + .16 * mask;\n  float dotA = smoothstep(r, r - .06, length(c)) * mask;\n  vec3 dotTint = mix(vec3(.8, .88, 1.), mix(uAgentGlint, vec3(1.), .4), uMix);\n  col = mix(col, mix(vec3(1.), dotTint, uDark), dotA * mix(.32, .24, uDark));\n\n  // Film grain, as on the orb.\n  col += (hash(px + fract(t * 7.) * 91.) - .5) * mix(.06, .08, uDark);\n\n  // Melt into the app background at the sides and top.\n  float ex = smoothstep(0., .28, uv.x) * smoothstep(1., .72, uv.x);\n  float ey = 1. - smoothstep(.6, 1., uv.y);\n  float a = ex * ey * uPresence * mix(.7, 1., uActivity) *\n      clamp(.3 + .7 * glow + .15 * uLevel, 0., 1.) * (.55 + .45 * soft) *\n      // Let the page show through the brightest part a little.\n      (1. - .24 * smoothstep(.45, .72, field));\n  gl_FragColor = vec4(col * a, a);\n}\n"
  );
  return webGlShaderRenderer
    ? {
        draw({
          time: time,
          level: level,
          activity: activity,
          mix: uMix,
          presence: presence,
          dark: dark,
          agent: agent,
        }) {
          webGlShaderRenderer.draw({
            uTime: time,
            uLevel: level,
            uActivity: activity,
            uMix: uMix,
            uPresence: presence,
            uDark: dark ? 1 : 0,
            uAgentDeep: agent.deep,
            uAgentCore: agent.core,
            uAgentGlint: agent.glint,
          });
        },
        dispose: () => {
          webGlShaderRenderer.dispose();
        },
      }
    : null;
}
export function buildVoiceGlowGradient(rgb, alpha) {
  var colorStop = (alphaScale, percent) =>
    `rgba(${rgb},${(alpha * alphaScale).toFixed(3)}) ${percent}%`;
  return `radial-gradient(closest-side, ${colorStop(1, 0)}, ${colorStop(0.84, 22)}, ${colorStop(0.56, 44)}, ${colorStop(0.28, 66)}, ${colorStop(0.08, 86)}, ${colorStop(0, 100)})`;
}
export function lerpRgbString(fromRgb, toRgb, c) {
  fromRgb = fromRgb.split(",").map(Number);
  var toChannels = toRgb.split(",").map(Number);
  return fromRgb.map((item, index) => Math.round(item + (toChannels[index] - item) * c)).join(",");
}
function useVoiceAgentOrbPalette() {
  var prefValue = usePrefValue("voiceName");
  return React.useMemo(() => normalizeOrbPalette(getVoicePalette(prefValue)), [prefValue]);
}
export function useVoiceOrbPalette() {
  var selector = useSelector(selectColorThemeMode),
    voiceAgentOrbPalette = useVoiceAgentOrbPalette();
  return React.useMemo(
    () => ({
      ...(selector === "light" ? LIGHT_VOICE_ORB_PALETTE : DARK_VOICE_ORB_PALETTE),
      agent: buildAgentOrbRgbPalette(voiceAgentOrbPalette),
    }),
    [selector, voiceAgentOrbPalette]
  );
}
function buildAgentOrbRgbPalette({ deep: deep, core: core, glint: glint }) {
  var toRgbString = (core) => core.map((item) => Math.round(item * 255)).join(",");
  return [
    toRgbString(core),
    lerpRgbString(toRgbString(core), toRgbString(glint), 0.45),
    lerpRgbString(toRgbString(deep), toRgbString(core), 0.45),
  ];
}
export function createVoiceActivityMeter() {
  var lastSpeakerTime = -Infinity,
    lastMicTime = -Infinity,
    micPeak = 0.15,
    speakerPeak = 0.15;
  return {
    read({ now: now, dt: dt, micLevel: micLevel, speakerLevel: speakerLevel, muted: muted }) {
      if (speakerLevel > 0.05) {
        lastSpeakerTime = now;
      }
      var isAgent = now - lastSpeakerTime < 450;
      micLevel = muted ? 0 : micLevel;
      if (micLevel > 0.04) {
        lastMicTime = now;
      }
      now = !isAgent && now - lastMicTime < 650;
      dt = Math.exp(-dt / 4.3);
      micPeak = Math.max(0.15, micLevel, micPeak * dt);
      speakerPeak = Math.max(0.15, speakerLevel, speakerPeak * dt);
      return {
        level: isAgent
          ? Math.min(1, speakerLevel / speakerPeak)
          : now
            ? Math.min(1, micLevel / micPeak)
            : 0,
        isAgent: isAgent,
        isYou: now,
        quiet: muted && !isAgent,
      };
    },
  };
}
export function hasVoiceAudioActivity(current) {
  return getVoiceSpeakerLevel() > 0.05 || (!current && micLevel > 0.04);
}
export function createVoiceAnimLoop(onFrame, shouldWake) {
  var rafId = 0,
    timeoutId = 0,
    pollDelayMs = 120,
    isAnimating = false,
    isStopped = false,
    tick = (now) => {
      rafId = 0;
      if (!isStopped) {
        if (onFrame(now)) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          isAnimating = false;
          pollDelayMs = 120;
          timeoutId = window.setTimeout(poll, pollDelayMs);
        }
      }
    },
    poll = () => {
      timeoutId = 0;
      if (!isStopped) {
        if (shouldWake()) {
          wake();
        } else {
          pollDelayMs = Math.min(960, pollDelayMs * 2);
          timeoutId = window.setTimeout(poll, pollDelayMs);
        }
      }
    },
    wake = () => {
      if (!(isStopped || isAnimating)) {
        isAnimating = true;
        window.clearTimeout(timeoutId);
        timeoutId = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    },
    unsubscribe = subscribeVoiceAudioActivity((source) => {
      if (source === "speaker" || shouldWake()) {
        wake();
      }
    });
  wake();
  return {
    wake: wake,
    stop: () => {
      isStopped = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      unsubscribe();
    },
  };
}
function useIsVoiceGlowPushedDown(glowRef) {
  var [isPushedDown, setIsPushedDown] = React.useState(false);
  React.useEffect(() => {
    var glowEl = glowRef.current,
      conversationView = glowEl?.closest('[data-testid="conversation-view"]');
    if (glowEl && conversationView) {
      var rafId = 0,
        measure = () => {
          rafId = 0;
          var latestEl = conversationView.querySelector('[data-turn-content="latest"]');
          if (!latestEl) {
            latestEl = conversationView.querySelectorAll(
              '[data-testid="voice-user-message"], [data-testid="voice-agent-message"], [data-testid="voice-chat-marker"]'
            );
            latestEl = latestEl[latestEl.length - 1] ?? null;
          }
          var pushedDown =
            latestEl !== null &&
            glowEl.getBoundingClientRect().top - latestEl.getBoundingClientRect().bottom < 140;
          setIsPushedDown((prev) => (prev === pushedDown ? prev : pushedDown));
        },
        scheduleMeasure = () => {
          rafId ||= window.requestAnimationFrame(measure);
        };
      measure();
      var mutationObserver = new MutationObserver(scheduleMeasure);
      mutationObserver.observe(conversationView, {
        childList: true,
        subtree: true,
        characterData: true,
      });
      window.addEventListener("resize", scheduleMeasure);
      conversationView.addEventListener("scroll", scheduleMeasure, {
        capture: true,
        passive: true,
      });
      return () => {
        window.cancelAnimationFrame(rafId);
        mutationObserver.disconnect();
        window.removeEventListener("resize", scheduleMeasure);
        conversationView.removeEventListener("scroll", scheduleMeasure, {
          capture: true,
        });
      };
    }
  }, [glowRef]);
  return isPushedDown;
}
function VoiceSpeakingGlowHost({ active = true } = {}) {
  var [mounted, setMounted] = React.useState(active);
  if (active && !mounted) {
    setMounted(true);
  }
  return mounted ? (
    <VoiceSpeakingGlow
      active={active}
      onSettled={() => {
        setMounted(false);
      }}
    />
  ) : null;
}
function VoiceSpeakingGlow({ active: active, onSettled: onSettled }) {
  var { muted: muted } = useVoiceSession(),
    selector = useSelector(selectColorThemeMode) ?? "dark",
    current = useVoiceOrbPalette(),
    current2 = useVoiceAgentOrbPalette(),
    ref4 = React.useRef(current2),
    ref5 = React.useRef(current),
    ref6 = React.useRef(selector === "dark"),
    ref7 = React.useRef(muted),
    ref8 = React.useRef(active),
    ref9 = React.useRef(onSettled),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef(null),
    wakeRef = React.useRef(() => {}),
    isVoiceGlowPushedDown = useIsVoiceGlowPushedDown(ref);
  React.useLayoutEffect(() => {
    ref4.current = current2;
    ref5.current = current;
    ref6.current = selector === "dark";
    ref7.current = muted;
    ref8.current = active;
    ref9.current = onSettled;
  });
  React.useEffect(() => {
    var canvas = ref2.current,
      ringEl = ref3.current;
    if (canvas && ringEl) {
      var matches = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
        voiceGlowRenderer = createVoiceGlowRenderer(canvas);
      canvas.dataset.renderer = voiceGlowRenderer ? "webgl" : "fallback";
      var voiceActivityMeter = createVoiceActivityMeter(),
        smoothLevel = 0,
        smoothMix = 0,
        presence = 0,
        presenceStart = 0,
        prevTargetPresence = -1,
        presenceStartTime = performance.now(),
        activity = 0,
        animTime = 8,
        lastDrawTime = 0,
        lastFrameTime = performance.now(),
        voiceAnimLoop = createVoiceAnimLoop(
          (now) => {
            var Q = Math.min(0.05, (now - lastFrameTime) / 1e3);
            lastFrameTime = now;
            var palette = ref5.current,
              targetPresence = ref8.current,
              W = voiceActivityMeter.read({
                now: now,
                dt: Q,
                micLevel: targetPresence ? micLevel : 0,
                speakerLevel: targetPresence ? getVoiceSpeakerLevel() : 0,
                muted: !targetPresence || ref7.current,
              }),
              ja = targetPresence && (W.isAgent || W.isYou),
              level = targetPresence ? (matches ? 0.45 : W.level) : 0,
              targetMix = W.isAgent ? 1 : 0;
            targetPresence = !targetPresence || W.quiet ? 0 : 1;
            if (targetPresence !== prevTargetPresence) {
              presenceStart = presence;
              prevTargetPresence = targetPresence;
              presenceStartTime = now;
            }
            smoothLevel +=
              (level - smoothLevel) *
              (matches ? 1 : 1 - Math.exp(-Q / (level > smoothLevel ? 0.25 : 0.6)));
            smoothMix +=
              (targetMix - smoothMix) *
              (matches ? 1 : 1 - Math.exp(-Q / (targetMix > smoothMix ? 0.5 : 0.9)));
            W = Math.max(0, (now - presenceStartTime) / 1e3);
            if (matches) {
              W = 1;
            } else {
              W = Math.min(1, W / 0.6);
              W = W >= 1 ? 1 : 1 - Math.pow(2, -10 * W);
            }
            presence = presenceStart + (targetPresence - presenceStart) * W;
            activity +=
              ((ja ? 1 : 0) - activity) * (matches ? 1 : 1 - Math.exp(-Q / (ja ? 0.35 : 1.4)));
            animTime += Q * (0.35 + 0.65 * activity + 0.5 * smoothLevel);
            Q =
              presence === targetPresence &&
              (targetPresence === 0 ||
                (Math.abs(level - smoothLevel) < 0.005 &&
                  Math.abs(targetMix - smoothMix) < 0.005 &&
                  activity < 0.005));
            if ((Q = !ja && Q && (matches || targetPresence === 0))) {
              smoothLevel = level;
              smoothMix = targetMix;
              presence = targetPresence;
              activity = 0;
            }
            level = Math.max(
              0,
              0.15 +
                0.85 * smoothLevel +
                (matches ? 0 : 0.05 * (1 - activity) * Math.sin(animTime * 0.9))
            );
            ja = activity < 0.05 && !ja;
            if (Q || !ja || now - lastDrawTime >= 33) {
              lastDrawTime = now;
              if (voiceGlowRenderer)
                voiceGlowRenderer.draw({
                  time: matches ? 8 : animTime,
                  level: level,
                  activity: activity,
                  mix: smoothMix,
                  presence: presence,
                  dark: ref6.current,
                  agent: ref4.current,
                });
              else {
                canvas.style.background = buildVoiceGlowGradient(
                  lerpRgbString(palette.you[0], palette.agent[0], smoothMix),
                  0.5 + 0.3 * level
                );
                canvas.style.opacity = presence.toFixed(3);
              }
              now = lerpRgbString(palette.you[0], palette.agent[0], smoothMix);
              ringEl.style.boxShadow = `0 0 0 1px rgba(${now},${(palette.ringAlpha * (0.6 + 0.4 * level)).toFixed(3)})${palette.composerShadow}`;
              ringEl.style.opacity = presence.toFixed(3);
            }
            if (Q && !ref8.current) {
              ref9.current();
            }
            return !Q;
          },
          () => ref8.current && hasVoiceAudioActivity(ref7.current)
        );
      wakeRef.current = voiceAnimLoop.wake;
      return () => {
        voiceAnimLoop.stop();
        voiceGlowRenderer?.dispose();
        wakeRef.current = () => {};
      };
    }
  }, []);
  React.useEffect(() => {
    wakeRef.current();
  }, [active, muted, selector, current2]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-testid="voice-speaking-glow"
      data-theme={selector}
      data-pushed-down={isVoiceGlowPushedDown ? "true" : "false"}
      className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
      style={{
        contain: "layout",
      }}
    >
      <canvas
        ref={ref2}
        className="motion-reduce:transition-none"
        style={{
          position: "absolute",
          left: "50%",
          bottom: `${isVoiceGlowPushedDown ? -218 : -100}px`,
          width: "980px",
          height: "360px",
          marginLeft: "-480px",
          transition: "bottom 420ms cubic-bezier(0.2, 0, 0, 1)",
        }}
      />
      <div
        ref={ref3}
        className="voice-glow-ring absolute inset-0 rounded-[inherit]"
        style={{
          opacity: 0,
        }}
      />
    </div>
  );
}
function findLastIndex(items, predicate) {
  for (let c = items.length - 1; c >= 0; c--) if (predicate(items[c])) return c;
  return -1;
}
function partitionVoiceLiveLines(lines) {
  var lastIndex = findLastIndex(lines, (line) => line.kind === "user"),
    lastUser = lastIndex >= 0 ? lines[lastIndex] : undefined,
    reply = lines
      .slice(lastIndex + 1)
      .filter(
        (item) =>
          item.kind === "voice" &&
          (item.spokenChars === undefined || /\S/.test(item.text.slice(0, item.spokenChars)))
      );
  return {
    speaking: lastUser?.interim && lastIndex === lines.length - 1 ? lastUser : undefined,
    lastUser: lastUser,
    reply: reply,
  };
}
function getSpokenCharCount(current, minChars) {
  var length = current.text.length;
  current = getVoiceUtteranceProgress(getVoicePlaybackTiming().currentTime, current);
  return current >= 1 ? length : Math.max(minChars, Math.ceil(current * length));
}
function useLiveSpokenCharCount(current, isLatest, agentMuted) {
  var length = current.text.length,
    spokenChars = current.spokenChars,
    hasUtteranceStart = current.utteranceStart !== undefined,
    ref = React.useRef(current);
  ref.current = current;
  var [charCount, setCharCount] = React.useState(() =>
      !agentMuted && spokenChars === undefined && hasUtteranceStart
        ? getSpokenCharCount(current, 0)
        : 0
    ),
    ref2 = React.useRef(charCount);
  React.useEffect(() => {
    if (!agentMuted && spokenChars === undefined && hasUtteranceStart) {
      var rafId = 0,
        tick = () => {
          var current = getSpokenCharCount(ref.current, ref2.current);
          if (current !== ref2.current) {
            ref2.current = current;
            setCharCount(current);
          }
          if (current < length) {
            rafId = window.requestAnimationFrame(tick);
          }
        };
      rafId = window.requestAnimationFrame(tick);
      return () => {
        window.cancelAnimationFrame(rafId);
      };
    }
  }, [agentMuted, spokenChars, length, hasUtteranceStart]);
  return spokenChars !== undefined
    ? Math.min(length, Math.max(spokenChars, charCount))
    : agentMuted
      ? length
      : hasUtteranceStart
        ? Math.min(length, charCount)
        : isLatest
          ? 0
          : length;
}
function LiveTranscriptLine({
  line: line,
  isLatest: isLatest,
  withLead: withLead,
  agentMuted: agentMuted,
  variant: variant,
  isFirst: isFirst,
}) {
  var tokens = React.useMemo(() => {
      for (
        var text = line.text, result = [], tokenRegex = /\S+|\s+/g, match;
        (match = tokenRegex.exec(text)) !== null;
      )
        result.push({
          text: match[0],
          start: match.index,
        });
      return result;
    }, [line.text]),
    paragraphs = React.useMemo(() => {
      for (
        var q = line.text,
          sentences = [],
          u = /(?=\S)[\s\S]*?(?:[.!?]+["')\]]*(?=\s|$)\s*|$)/g,
          match;
        (match = u.exec(q)) !== null;
      ) {
        if (match[0]) {
          if (match[0].trim())
            sentences.push({
              start: match.index,
              end: match.index + match[0].length,
            });
        } else u.lastIndex++;
      }
      q = [];
      u = 0;
      if (withLead && sentences.length > 0) {
        q.push({
          ...sentences[0],
          kind: "lead",
        });
        u = 1;
      }
      for (; u < sentences.length; u += 2)
        q.push({
          start: sentences[u].start,
          end: sentences[Math.min(u + 1, sentences.length - 1)].end,
          kind: "body",
        });
      return q;
    }, [line.text, withLead]),
    liveSpokenCharCount = useLiveSpokenCharCount(line, isLatest, agentMuted),
    visibleCharCount = line.spokenChars === undefined ? line.text.length : liveSpokenCharCount,
    start = tokens.find((item) => item.start >= liveSpokenCharCount && /\S/.test(item.text))?.start,
    variantStyles = LIVE_TRANSCRIPT_VARIANT_STYLES[variant];
  return (
    <>
      {paragraphs.map((item, index) => {
        for (
          var paragraphTokens = tokens.filter(
            (item2) =>
              item2.start >= item.start && item2.start < Math.min(item.end, visibleCharCount)
          );
          paragraphTokens.length > 0 && !/\S/.test(paragraphTokens[0].text);
        )
          paragraphTokens.shift();
        return paragraphTokens.length === 0 ? null : (
          <p
            key={item.start}
            data-testid={`live-${item.kind}`}
            className={joinClassNames(
              "m-0 whitespace-pre-wrap",
              item.kind === "lead" ? variantStyles.lead : variantStyles.body,
              (!isFirst || index > 0) && variantStyles.gap
            )}
          >
            {paragraphTokens.map((item2) => (
              <span
                key={item2.start}
                data-live-cursor={item2.start === start ? "true" : undefined}
                className={joinClassNames(
                  "transition-colors duration-200 ease-out motion-reduce:transition-none",
                  item2.start < liveSpokenCharCount
                    ? item.kind === "lead"
                      ? "text-foreground"
                      : "text-foreground/85"
                    : "text-muted-foreground/40"
                )}
              >
                {item2.text}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}
function VoiceAudioBars({ active: active }) {
  var ref = React.useRef(null);
  React.useEffect(() => {
    var container = ref.current;
    if (container && active && !prefersReducedMotion()) {
      var bars = Array.from(container.children),
        smoothLevel = 0,
        voiceAnimLoop = createVoiceAnimLoop(
          (now) => {
            var level = Math.min(1, getVoiceSpeakerLevel() * 6);
            smoothLevel += (level - smoothLevel) * 0.25;
            bars.forEach((item, index) => {
              item.style.transform = `scaleY(${0.3 + 0.7 * smoothLevel * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(now / 140 + index * 1.7)))})`;
            });
            return level > 0.01 || smoothLevel > 0.01;
          },
          () => hasVoiceAudioActivity(true)
        );
      return () => {
        voiceAnimLoop.stop();
        bars.forEach((item) => {
          item.style.transform = "";
        });
      };
    }
  }, [active]);
  return (
    <span ref={ref} aria-hidden="true" className="inline-flex h-3 items-center gap-[2px]">
      {[0, 1, 2].map((item) => (
        <span
          key={item}
          className="h-3 w-[2px] origin-center scale-y-[0.3] rounded-full bg-primary"
        />
      ))}
    </span>
  );
}
function LiveTurnSpeaker({ who: who, speaking: speaking }) {
  var isGoogleInternal =
    React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true;
  return (
    <span
      data-testid="live-turn-speaker"
      data-speaker={who}
      className="flex shrink-0 items-center gap-2 text-foreground"
    >
      {who === "agent" ? (
        <VoiceAudioBars active={!!speaking} />
      ) : (
        <SymbolIcon name="mic" size={14} className="h-3.5 w-3.5" />
      )}
      <span className="@max-[300px]/callbar:hidden">
        {who === "agent" ? (isGoogleInternal ? "Jetski" : "Antigravity") : "You"}
      </span>
    </span>
  );
}
function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {[0, 150, 300].map((item) => (
        <span
          key={item}
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground/60 motion-reduce:animate-none"
          style={{
            animationDelay: `${item}ms`,
          }}
        />
      ))}
    </span>
  );
}
function useLingeringUserUtterance(speaking, lastUser, hasReply) {
  var [lingeringSeq, setLingeringSeq] = React.useState(speaking?.seq);
  if (speaking) {
    if (lingeringSeq !== speaking.seq) {
      setLingeringSeq(speaking.seq);
    }
  } else {
    if (!(lingeringSeq === undefined || (!hasReply && lastUser?.seq === lingeringSeq))) {
      setLingeringSeq(undefined);
    }
  }
  speaking =
    speaking || hasReply || lingeringSeq === undefined || lastUser?.seq !== lingeringSeq
      ? undefined
      : lastUser;
  var activeSeq = speaking?.seq;
  React.useEffect(() => {
    if (activeSeq !== undefined) {
      var timeoutId = window.setTimeout(() => {
        setLingeringSeq(undefined);
      }, 700);
      return () => {
        window.clearTimeout(timeoutId);
      };
    }
  }, [activeSeq]);
  return speaking;
}
function LiveTurnSpeakerStatus({ lines: lines, agentMuted: agentMuted }) {
  var { speaking: speaking, lastUser: lastUser, reply: reply } = partitionVoiceLiveLines(lines);
  lines = useLingeringUserUtterance(speaking, lastUser, reply.length > 0);
  return speaking || lines ? (
    <LiveTurnSpeaker who="you" />
  ) : (
    <LiveTurnSpeaker who="agent" speaking={reply.length > 0 && !agentMuted} />
  );
}
function VoiceLiveIdleStatus() {
  var { link: link } = useVoiceSession(),
    [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (link) {
      var intervalId = window.setInterval(() => {
        setNow(Date.now());
      }, 1e3);
      return () => {
        window.clearInterval(intervalId);
      };
    }
  }, [link]);
  return <>{link ? getVoiceLinkStatusText(link, now) : "Listening. Ask anything."}</>;
}
function useLiveDockedTurn(cascadeId, agentMuted) {
  var { speaking: speaking, lastUser: lastUser, reply: reply } = partitionVoiceLiveLines(cascadeId),
    userLine = useLingeringUserUtterance(speaking, lastUser, reply.length > 0);
  cascadeId = LIVE_TRANSCRIPT_VARIANT_STYLES.docked;
  var latestReplySeq = reply[reply.length - 1]?.seq;
  return speaking || userLine
    ? ((userLine = speaking ?? userLine),
      {
        key: `u${userLine.seq}`,
        node: (
          <div
            data-testid="live-user-turn"
            data-leaving={speaking ? "false" : "true"}
            className={joinClassNames(
              speaking
                ? "animate-in fade-in duration-200"
                : "animate-out fade-out fill-mode-forwards duration-700 motion-reduce:animate-none"
            )}
          >
            <p className={joinClassNames("m-0 text-foreground/70", cascadeId.user)}>
              {userLine.text}
            </p>
          </div>
        ),
      })
    : reply.length > 0
      ? {
          key: `v${reply[0].seq}`,
          node: (
            <div data-testid="live-agent-turn" className="animate-in fade-in duration-300">
              {reply.map((line, index) => (
                <LiveTranscriptLine
                  key={line.seq}
                  line={line}
                  isLatest={line.seq === latestReplySeq}
                  withLead={index === 0}
                  agentMuted={agentMuted}
                  variant="docked"
                  isFirst={index === 0}
                />
              ))}
            </div>
          ),
        }
      : {
          key: lastUser ? `t${lastUser.seq}` : "idle",
          node: (
            <div className="animate-in fade-in duration-300">
              <p
                className={joinClassNames(
                  "m-0 flex items-center gap-2 text-muted-foreground",
                  cascadeId.body
                )}
              >
                {lastUser ? (
                  <>
                    {"Thinking "}
                    <ThinkingDots />
                  </>
                ) : (
                  <VoiceLiveIdleStatus />
                )}
              </p>
            </div>
          ),
        };
}
function computeLiveCursorScrollTop(container, current) {
  var maxScrollTop = container.scrollHeight - container.clientHeight,
    cursor = container.querySelector('[data-live-cursor="true"]');
  if (cursor) {
    cursor =
      cursor.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop;
    return Math.min(maxScrollTop, Math.max(0, cursor - container.clientHeight * current));
  }
}
function useLiveDockedAutoScroll(scrollRef, onUserScroll) {
  var ref = React.useRef(true),
    scrollTopRef = React.useRef(0),
    ref2 = React.useRef(0.45);
  ref2.current = 0.45;
  var ref3 = React.useRef(() => {}),
    ref4 = React.useRef(null),
    setAutoScroll = React.useCallback((current) => {
      if ((ref.current = current)) {
        ref3.current();
      }
    }, []);
  React.useEffect(() => {
    var el = scrollRef.current;
    if (
      ref4.current?.el !== el &&
      (ref4.current?.detach(), (ref4.current = null), (ref3.current = () => {}), el)
    ) {
      var reducedMotion = prefersReducedMotion(),
        rafId = 0,
        stepScroll = () => {
          rafId = 0;
          if (ref.current) {
            var targetScrollTop = el.scrollHeight - el.clientHeight;
            targetScrollTop = computeLiveCursorScrollTop(el, ref2.current) ?? targetScrollTop;
            var delta = targetScrollTop - el.scrollTop;
            if (!(Math.abs(delta) <= 0.5)) {
              el.scrollTop =
                reducedMotion || Math.abs(delta) < 2
                  ? targetScrollTop
                  : el.scrollTop + delta * 0.14;
              scrollTopRef.current = el.scrollTop;
              rafId = window.requestAnimationFrame(stepScroll);
            }
          }
        },
        current = () => {
          rafId ||= window.requestAnimationFrame(stepScroll);
        },
        mutationObserver = new MutationObserver(current);
      mutationObserver.observe(el, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["data-live-cursor"],
      });
      var resizeObserver =
        typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(current);
      resizeObserver?.observe(el);
      ref3.current = current;
      ref4.current = {
        el: el,
        detach: () => {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
          mutationObserver.disconnect();
          resizeObserver?.disconnect();
        },
      };
      current();
    }
  });
  React.useEffect(
    () => () => {
      ref4.current?.detach();
      ref4.current = null;
      ref3.current = () => {};
    },
    []
  );
  React.useEffect(() => {
    scrollTopRef.current = scrollRef.current?.scrollTop ?? 0;
    setAutoScroll(true);
  }, [onUserScroll, scrollRef, setAutoScroll]);
  onUserScroll = React.useCallback(() => {
    var scrollEl = scrollRef.current;
    if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 1) {
      scrollTopRef.current = scrollEl.scrollTop;
      setAutoScroll(false);
    }
  }, [scrollRef, setAutoScroll]);
  var onScroll = React.useCallback(() => {
    var scrollEl = scrollRef.current;
    if (scrollEl) {
      var scrollTop = scrollTopRef.current;
      scrollTopRef.current = scrollEl.scrollTop;
      if (!ref.current) {
        var maxScrollTop = scrollEl.scrollHeight - scrollEl.clientHeight,
          liveCursorScrollTop = computeLiveCursorScrollTop(scrollEl, ref2.current) ?? maxScrollTop;
        if (
          scrollEl.scrollTop > scrollTop &&
          maxScrollTop - scrollEl.scrollTop < 16 &&
          maxScrollTop - liveCursorScrollTop < 16
        ) {
          setAutoScroll(true);
        }
      }
    }
  }, [scrollRef, setAutoScroll]);
  return {
    onUserScroll: onUserScroll,
    onScroll: onScroll,
  };
}
function LiveDockedTranscript({ cascadeId: cascadeId }) {
  cascadeId = useVoiceLiveLines(cascadeId);
  var isVoiceAgentMuted = useIsVoiceAgentMuted(),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    { key: key, node: node } = useLiveDockedTurn(cascadeId, isVoiceAgentMuted),
    { onUserScroll: onUserScroll, onScroll: onScroll } = useLiveDockedAutoScroll(ref, key),
    [height, setHeight] = React.useState(168);
  React.useLayoutEffect(() => {
    var contentEl = ref2.current;
    if (contentEl) {
      var updateHeight = () => {
        var nextHeight = Math.max(
          168,
          Math.min(Math.min(window.innerHeight * 0.45, 340), contentEl.offsetHeight + 20)
        );
        setHeight((prev) => (Math.abs(prev - nextHeight) < 1 ? prev : nextHeight));
      };
      updateHeight();
      var resizeObserver =
        typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(updateHeight);
      resizeObserver?.observe(contentEl);
      window.addEventListener("resize", updateHeight);
      return () => {
        resizeObserver?.disconnect();
        window.removeEventListener("resize", updateHeight);
      };
    }
  }, []);
  return (
    <div className="relative border-t border-border/60">
      <div
        ref={ref}
        data-testid="live-docked-scroll"
        aria-live={isVoiceAgentMuted ? "polite" : "off"}
        onWheel={onUserScroll}
        onTouchMove={onUserScroll}
        onScroll={onScroll}
        style={{
          height: height,
        }}
        className="overflow-y-auto px-5 pt-3 transition-[height] duration-300 ease-expo-out motion-reduce:transition-none animate-in fade-in duration-200"
      >
        <div ref={ref2}>{node}</div>
      </div>
    </div>
  );
}
function mixCardColorAlpha(percent) {
  return `color-mix(in srgb, var(--card) ${percent}%, transparent)`;
}
function usePrefersReducedTransparency() {
  var [prefersReduced, setPrefersReduced] = React.useState(
    () =>
      !!window.matchMedia?.(
        "(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)"
      ).matches
  );
  React.useEffect(() => {
    var mediaQuery = window.matchMedia?.(
      "(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)"
    );
    if (mediaQuery) {
      var handleChange = () => {
        setPrefersReduced(mediaQuery.matches);
      };
      mediaQuery.addEventListener("change", handleChange);
      return () => {
        mediaQuery.removeEventListener("change", handleChange);
      };
    }
  }, []);
  return prefersReduced;
}
function LiveDockedSpeaker({ cascadeId: cascadeId }) {
  cascadeId = useVoiceLiveLines(cascadeId);
  var agentMuted = useIsVoiceAgentMuted();
  return <LiveTurnSpeakerStatus lines={cascadeId} agentMuted={agentMuted} />;
}
function LiveDocked({ cascadeId: cascadeId }) {
  var [collapsed, setCollapsed] = React.useState(false),
    [transcriptMounted, setTranscriptMounted] = React.useState(true);
  if (!(collapsed || transcriptMounted)) {
    setTranscriptMounted(true);
  }
  React.useEffect(() => {
    if (collapsed) {
      var timeoutId = window.setTimeout(
        () => {
          setTranscriptMounted(false);
        },
        prefersReducedMotion() ? 0 : 300
      );
      return () => {
        window.clearTimeout(timeoutId);
      };
    }
  }, [collapsed]);
  var prefersReducedTransparency = usePrefersReducedTransparency(),
    isGoogleInternal =
      React.useContext(AgentWindowConfigContext)?.product?.isGoogleInternal ?? true;
  return (
    <section
      aria-label={isGoogleInternal ? "Live" : "Voice mode"}
      data-testid="live-docked"
      data-collapsed={collapsed ? "true" : "false"}
      data-glass={prefersReducedTransparency ? "false" : "true"}
      style={prefersReducedTransparency ? undefined : LIVE_DOCKED_GLASS_STYLE}
      className={joinClassNames(
        "relative rounded-t-2xl border border-b-0 border-card-border shadow-lg",
        prefersReducedTransparency && "bg-card",
        "transition-[padding] duration-300 ease-expo-out motion-reduce:transition-none",
        collapsed ? "pb-5" : "pb-8"
      )}
    >
      <div className="px-2 py-2">
        <VoiceCallControls
          collapsed={collapsed}
          speaker={<LiveDockedSpeaker cascadeId={cascadeId} />}
          onToggleCollapsed={() => {
            setCollapsed((prev) => !prev);
          }}
        />
      </div>
      <div
        data-testid="live-docked-replies"
        aria-hidden={collapsed}
        style={{
          gridTemplateRows: collapsed ? "0fr" : "1fr",
        }}
        className={joinClassNames(
          "grid transition-[grid-template-rows,visibility] duration-300 ease-expo-out motion-reduce:transition-none",
          collapsed ? "invisible" : "visible"
        )}
      >
        <div
          className={joinClassNames(
            "min-h-0 overflow-hidden transition-opacity duration-200 ease-out motion-reduce:transition-none",
            collapsed ? "opacity-0" : "opacity-100 delay-75"
          )}
        >
          {transcriptMounted && <LiveDockedTranscript cascadeId={cascadeId} />}
        </div>
      </div>
    </section>
  );
}
function VoiceTeleprompterSlot({ leaving: leaving, children: children }) {
  var ref = React.useRef(null),
    ref2 = React.useRef(null);
  React.useLayoutEffect(() => {
    var slotEl = ref.current,
      contentEl = ref2.current;
    if (slotEl && contentEl && !prefersReducedMotion() && slotEl.animate) {
      var direction = leaving ? "out" : "in",
        collapsedKeyframe = {
          height: "0px",
          marginBottom: "0px",
        },
        expandedKeyframe = {
          height: `${contentEl.offsetHeight}px`,
          marginBottom: getComputedStyle(slotEl).marginBottom || "0px",
        },
        hiddenKeyframe = {
          opacity: 0,
          transform: "translateY(28px) scale(0.98)",
        },
        visibleKeyframe = {
          opacity: 1,
          transform: "translateY(0) scale(1)",
        },
        timing =
          direction === "in"
            ? {
                duration: 460,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              }
            : {
                duration: 260,
                easing: "cubic-bezier(0.4, 0, 1, 1)",
                fill: "forwards",
              };
      slotEl.style.overflow = "hidden";
      var slotAnimation = slotEl.animate(
          direction === "in"
            ? [collapsedKeyframe, expandedKeyframe]
            : [expandedKeyframe, collapsedKeyframe],
          timing
        ),
        contentAnimation = contentEl.animate(
          direction === "in"
            ? [hiddenKeyframe, visibleKeyframe]
            : [visibleKeyframe, hiddenKeyframe],
          direction === "in"
            ? {
                duration: 460,
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                delay: 40,
                fill: "backwards",
              }
            : timing
        );
      slotAnimation.onfinish = () => {
        if (direction === "in") {
          slotEl.style.overflow = "";
        }
      };
      return () => {
        slotAnimation.onfinish = null;
        slotAnimation.cancel();
        contentAnimation.cancel();
      };
    }
  }, [leaving]);
  return (
    <div
      ref={ref}
      data-testid="voice-teleprompter-slot"
      data-leaving={leaving ? "true" : "false"}
      className={joinClassNames(
        "agy-live-dock-slot relative z-[1] -mb-5 px-3",
        leaving && "pointer-events-none"
      )}
    >
      <div ref={ref2}>{children}</div>
    </div>
  );
}
function VoiceTeleprompterDock({ cascadeId: cascadeId }) {
  var wasLive = useVoiceCallStartedAt(cascadeId ?? ""),
    isConnecting = React.useSyncExternalStore(
      subscribeVoiceSession,
      isVoiceLinkConnecting,
      isVoiceLinkConnecting
    ),
    startedAt = useIsVoiceConnectingGrace() ? undefined : wasLive,
    [dockState, setDockState] = React.useState(() =>
      cascadeId && startedAt !== undefined
        ? {
            cascadeId: cascadeId,
            startedAt: startedAt,
            wasLive: !isConnecting,
          }
        : undefined
    );
  if (dockState && dockState.cascadeId !== cascadeId) {
    setDockState(
      cascadeId && startedAt !== undefined
        ? {
            cascadeId: cascadeId,
            startedAt: startedAt,
            wasLive: !isConnecting,
          }
        : undefined
    );
  } else {
    if (cascadeId && startedAt !== undefined) {
      wasLive = !isConnecting || (dockState?.startedAt === startedAt && dockState.wasLive);
      if (!(dockState?.startedAt === startedAt && dockState.wasLive === wasLive)) {
        setDockState({
          cascadeId: cascadeId,
          startedAt: startedAt,
          wasLive: wasLive,
        });
      }
    } else {
      if (startedAt === undefined && dockState && !dockState.wasLive) {
        setDockState(undefined);
      }
    }
  }
  var leaving =
    dockState !== undefined &&
    (dockState.cascadeId !== cascadeId || dockState.startedAt !== startedAt);
  React.useEffect(() => {
    if (leaving) {
      var timeoutId = window.setTimeout(
        () => {
          setDockState(undefined);
        },
        prefersReducedMotion() ? 0 : 260
      );
      return () => {
        window.clearTimeout(timeoutId);
      };
    }
  }, [leaving]);
  return dockState ? (
    <VoiceTeleprompterSlot key={`${dockState.cascadeId}:${dockState.startedAt}`} leaving={leaving}>
      {!leaving && <VoiceMicControls />}
      <LiveDocked cascadeId={dockState.cascadeId} />
    </VoiceTeleprompterSlot>
  ) : null;
}
async function findPermissionDeniedUri(fsProvider, uris) {
  var dirToUriMap = new Map();
  for (let uri of uris)
    try {
      let dirUri =
        (await fsProvider.stat(uri)).type === 2 ? uri : dirname(parseUri2(uri)).toString();
      if (!dirToUriMap.has(dirUri)) {
        dirToUriMap.set(dirUri, uri);
      }
    } catch (error) {
      undefined;
      if (connectErrorFrom(error).code === 7) return uri;
    }
  for (let [dirPath, originalUri] of dirToUriMap) {
    uris = dirPath;
    dirToUriMap = originalUri;
    try {
      await fsProvider.readDir?.(uris);
    } catch (error) {
      undefined;
      if (connectErrorFrom(error).code === 7) return dirToUriMap;
    }
  }
}
export function useCheckMacOsFileAccess() {
  var context = React.useContext(FileSystemProvidersContext);
  return React.useCallback(
    async (uris) => {
      if (metaKey && uris.length !== 0) {
        var fsProvider = context.get(parseUri2(uris[0]).authority);
        if (fsProvider) {
          var permissionDeniedUri = await findPermissionDeniedUri(fsProvider, uris);
          return permissionDeniedUri
            ? `Can't access "${basename2(parseUri2(permissionDeniedUri))}". macOS privacy settings are blocking Antigravity from this location. Allow Antigravity in System Settings > Privacy & Security > Files and Folders (or Full Disk Access).`
            : undefined;
        }
      }
    },
    [context]
  );
}
function useAttachFolderHandler({
  lexicalRef: lexicalRef,
  attachPickedFolder: attachPickedFolder,
  onError: onError,
  agentCanReadLocalPaths: agentCanReadLocalPaths,
}) {
  var checkMacOsFileAccess = useCheckMacOsFileAccess();
  return React.useCallback(async () => {
    try {
      if (agentCanReadLocalPaths && typeof window.dialog?.showOpenDialog === "function") {
        let folderPath = await window.dialog.showOpenDialog();
        if (folderPath && lexicalRef.current) {
          var folderUri = uriFromFilePath(folderPath).toString();
          insertFileScopeMention(lexicalRef.current, folderUri);
          var accessError = await checkMacOsFileAccess([folderUri]);
          if (accessError) {
            onError(accessError);
          }
        }
      } else {
        var directoryFiles = await pickDirectoryFiles();
        if (directoryFiles) {
          attachPickedFolder(directoryFiles);
        }
      }
    } catch (error) {
      undefined;
      onError(`Could not open folder: ${formatErrorMessage(error)}`);
    }
  }, [lexicalRef, checkMacOsFileAccess, attachPickedFolder, onError, agentCanReadLocalPaths]);
}
function useEditQueuedMessage({
  cascadeId: cascadeId,
  lexicalRef: lexicalRef,
  setAttachments: setAttachments,
  restoreReviewComments: restoreReviewComments,
}) {
  var { deleteAgentMessage: deleteAgentMessage } = useAgentServiceContext(),
    recordError = useRecordError(),
    showNotification = useShowNotification(),
    optimisticRemoveQueuedMessage = useOptimisticRemoveQueuedMessage(),
    [removingCount, setRemovingCount] = React.useState(0);
  return {
    editQueuedMessage: React.useCallback(
      async (n, comments) => {
        let removalPromise;
        if (
          deleteAgentMessage &&
          cascadeId &&
          ((removalPromise = optimisticRemoveQueuedMessage(
            cascadeId,
            n,
            async (messageId, disposable) => {
              try {
                if (messageId) {
                  await deleteAgentMessage({
                    messageId: messageId,
                    recipient: cascadeId,
                  });
                }
                return true;
              } catch (error) {
                undefined;
                disposable.dispose();
                recordError(uiErrorIds.QUEUED_MESSAGE_EDIT_FAILED, error);
                return false;
              }
            }
          )),
          !removalPromise)
        )
          return;
        let lexical = lexicalRef.current,
          editorState = lexical?.getEditorState(),
          loadedEditorJson;
        if (lexical)
          try {
            lexical.setEditorState(
              parseEditorState(lexical, serializeChunksForEditor(lexical, comments.items))
            );
            loadedEditorJson = JSON.stringify(lexical.getEditorState().toJSON());
            if (document.hasFocus()) {
              lexical.focus();
            }
          } catch (error) {
            recordError(uiErrorIds.QUEUED_MESSAGE_EDIT_FAILED, error);
          }
        announceToScreenReader("Queued message loaded into editor");
        n = true;
        if (removalPromise) {
          setRemovingCount((prev) => prev + 1);
          try {
            n = (await removalPromise) === true;
          } finally {
            undefined;
            setRemovingCount((prev) => prev - 1);
          }
        }
        if (n) {
          setAttachments(comments.media);
          if (restoreReviewComments && cascadeId)
            restoreReviewComments({
              cascadeId: cascadeId,
              comments: comments,
            });
        } else {
          let isEditorUnchanged =
            loadedEditorJson !== undefined &&
            JSON.stringify(lexical?.getEditorState().toJSON()) === loadedEditorJson;
          if (lexical && isEditorUnchanged) {
            if (!editorState || editorState.isEmpty()) {
              clearLexicalEditor(lexical, {
                skipDomSelection: !isEditorFocusedWithSelection(lexical),
              });
            } else {
              lexical.setEditorState(editorState);
            }
          }
          showNotification({
            title: "Couldn't edit queued message",
            message: "It was already sent or couldn't be removed from the queue.",
            tag: "queued-edit-failed",
          });
        }
      },
      [
        deleteAgentMessage,
        cascadeId,
        optimisticRemoveQueuedMessage,
        recordError,
        lexicalRef,
        setAttachments,
        showNotification,
        restoreReviewComments,
      ]
    ),
    isRemovingQueuedMessage: removingCount > 0,
  };
}
function createDictationAnalyticsLogger(logEvent2) {
  return (event) => {
    switch (event.type) {
      case "audio_transcription_started":
      case "audio_transcription_setup_complete":
        logEvent2(event.type, {
          extra: {
            source: "agent_input_box",
          },
        });
        break;
      case "audio_transcription_complete":
        logEvent2(event.type, {
          extra: {
            source: "agent_input_box",
            textLength: event.textLength.toString(),
          },
          durationMs: event.durationMs,
        });
        break;
      case "audio_transcription_reconnect":
        var resentSeconds = event.resentSeconds;
        logEvent2(event.type, {
          extra: {
            source: "agent_input_box",
            attempt: event.attempt.toString(),
            outcome: event.outcome,
            ...(resentSeconds === undefined
              ? {}
              : {
                  resentSeconds: resentSeconds.toFixed(1),
                }),
          },
        });
        break;
      case "audio_transcription_clip":
        logEvent2(event.type, {
          extra: {
            source: "agent_input_box",
            reason: event.reason,
            durationSeconds: event.durationSeconds.toFixed(1),
          },
        });
        break;
      case "audio_transcription_error":
        logEvent2(event.type, {
          extra: {
            source: "agent_input_box",
          },
          durationMs: event.durationMs,
        });
    }
  };
}
function getComposerPlaceholder({
  isSubagent: isSubagent,
  activeAgentScript: activeAgentScript,
  supportsWorkflows: supportsWorkflows,
}) {
  return isSubagent
    ? "Message subagent, @ to mention" + (supportsWorkflows ? ", / for actions" : "")
    : activeAgentScript?.inputPlaceholder ||
        "Ask anything, @ to mention" + (supportsWorkflows ? ", / for actions" : "");
}
function getComposerSendBlock({
  sendDisabledReason: sendDisabledReason,
  attachmentsError: attachmentsError,
  isSignedIn: isSignedIn,
  hasQuotaOrCredits: hasQuotaOrCredits,
}) {
  if (sendDisabledReason)
    return {
      reason: sendDisabledReason,
    };
  if (attachmentsError)
    return {
      reason: attachmentsError,
    };
  if (!isSignedIn || !hasQuotaOrCredits) return {};
}
function canExecuteSubmitPrompt({
  composer: composer,
  editor: editor,
  focused: focused,
  event: event,
  editorComposing = false,
}) {
  if (
    !composer ||
    composer.getClientRects().length === 0 ||
    composer.closest('[data-split-overlaid="true"], [inert], [aria-hidden="true"]') ||
    !isComposerInFocusScope(composer, focused)
  )
    return false;
  if (!event) return true;
  if (
    editorComposing ||
    event.isComposing ||
    event.keyCode === 229 ||
    (getTopActiveModal() !== undefined &&
      !composer.closest('[aria-modal="true"], [role="dialog"][data-open]'))
  )
    return false;
  editorComposing = event.target instanceof Element ? event.target : null;
  if (
    (focused !== null && editor !== null && editor.contains(focused)) ||
    (editorComposing !== null && editor !== null && editor.contains(editorComposing))
  )
    return (
      !(
        event.key === "Enter" &&
        ((event.shiftKey && (event.metaKey || event.ctrlKey)) || (event.altKey && !event.shiftKey))
      ) && editor?.getAttribute("aria-expanded") !== "true"
    );
  editor = (element) => {
    element = findKeyCapturingAncestor(element);
    return element !== null && !element.contains(composer);
  };
  return (
    !editor(focused) &&
    !editor(editorComposing) &&
    !isEditableElement(focused) &&
    !isEditableElement(editorComposing)
  );
}
function useCancelInvocationKeyDown(cancelInvocation, isRunning, lexicalRef) {
  var keybindingMatcher = useKeybindingMatcher("cancelInvocation");
  useCancelInvocationSuppressor(
    (target) => target instanceof Node && !!lexicalRef.current?.getRootElement()?.contains(target),
    isRunning
  );
  return React.useCallback(
    (event) =>
      isRunning && keybindingMatcher(event)
        ? (event.preventDefault(), cancelInvocation(), true)
        : false,
    [cancelInvocation, isRunning, keybindingMatcher]
  );
}
function useDismissState() {
  var [dismissed, setDismissed] = React.useState(false),
    dismiss = React.useCallback(() => setDismissed(true), [setDismissed]);
  return {
    dismissed: dismissed,
    dismiss: dismiss,
  };
}
function TitleMenuBarButton({
  text: text,
  active = false,
  onClick: onClick,
  dataTestId: dataTestId,
}) {
  return (
    <Button
      variant={active ? "secondary" : "ghost"}
      size="sm"
      onClick={onClick}
      data-testid={dataTestId}
      className="select-none"
    >
      {text}
    </Button>
  );
}
function TitleMenuBarItem({ title: title, options: options, alwaysRenderTitle = false }) {
  var [active, setActive] = React.useState(false),
    ref = React.useRef(null);
  React.useEffect(() => {
    if (active) {
      var handleMouseDown = (event) => {
          if (ref.current && !ref.current.contains(event.target)) {
            setActive(false);
          }
        },
        handleKeyDown = (event) => {
          if (event.key === "Escape") {
            setActive(false);
          }
        };
      document.addEventListener("mousedown", handleMouseDown);
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("mousedown", handleMouseDown);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [active]);
  return options.length === 0 ? (
    alwaysRenderTitle ? (
      <div
        data-testid="title-menu-bar-item"
        className="px-1 py-1 select-none outline-none cursor-default"
      >
        {title}
      </div>
    ) : null
  ) : (
    <div
      ref={ref}
      className="relative"
      style={{
        WebkitAppRegion: "no-drag",
      }}
    >
      <TitleMenuBarButton
        active={active}
        text={title}
        dataTestId="title-menu-bar-item"
        onClick={() => {
          setActive(!active);
        }}
      />
      {active && (
        <div
          data-browser-occluder="true"
          className="absolute top-full left-0 mt-1 border border-menu-border rounded shadow-lg py-1 min-w-[225px] z-[8000] surface-opaque bg-sidebar"
        >
          {options.map((item, index) => (
            <div key={index}>
              <button
                type="button"
                data-testid="title-menu-bar-option"
                tabIndex={item.nonSelectable ? -1 : undefined}
                onClick={(event) => {
                  if (!item.nonSelectable) {
                    event.stopPropagation();
                    item.onClick();
                    setActive(false);
                  }
                }}
                className={joinClassNames(
                  "w-full px-3 py-1.5 text-left transition-colors flex justify-between items-center",
                  "duration-100 select-none outline-none cursor-default",
                  item.nonSelectable ? "pointer-events-none" : "hover:bg-secondary"
                )}
              >
                <span>{item.label}</span>
                {item.shortcut && (
                  <span className="ml-4 text-sm opacity-50 font-sans">{item.shortcut}</span>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export function TitleMenuBar() {
  var commandsService = useCommandsService(),
    options = useFeatureManager(),
    electronNativeFeature = options.get("electronNativeFeature"),
    navigateHome = useNavigateHome(),
    customOpenNewConversation = useCustomOpenNewConversation(),
    currentProjectId = useCurrentProjectId(),
    title = useAgentWindowConfig(),
    options2 = useWslState();
  options = options.get("sshRemoteFeature");
  var options3 = useSshRemoteState(options?.kind === "ssh" ? options : null);
  title = options3?.currentHost
    ? `${title.product.nameShort} (SSH: ${options3.currentHost})`
    : options2?.activeDistro
      ? `${title.product.nameShort} (WSL: ${options2.activeDistro})`
      : title.product.nameShort;
  var kind = options?.kind,
    canSwitchToLocal = canSwitchToLocalWindow(options),
    onClick = useOpenExistingProjectFlow(),
    shortcut = useKeybindingLabel("openNewConversation"),
    shortcut2 = useKeybindingLabel("openCommandPaletteWithPrefix");
  options2 = React.useMemo(() => {
    var appMenuItems = [];
    if (electronNativeFeature?.appVersion) {
      appMenuItems.push({
        label: `Version ${electronNativeFeature.appVersion}`,
        onClick: () => {},
        nonSelectable: true,
      });
    }
    return appMenuItems;
  }, [electronNativeFeature]);
  options = React.useMemo(
    () => [
      {
        label: "New Conversation",
        shortcut: shortcut,
        onClick: () => {
          if (customOpenNewConversation) {
            customOpenNewConversation(currentProjectId);
          } else {
            navigateHome(currentProjectId);
          }
        },
      },
      {
        label: "Create Project",
        onClick: onClick,
      },
      ...(kind === "ssh"
        ? [
            {
              label: BASE_COMMAND_METADATA["sshRemote.stopServer"].label,
              onClick: () => {
                commandsService?.executeCommand("sshRemote.stopServer");
              },
            },
          ]
        : []),
      ...(canSwitchToLocal
        ? [
            {
              label: BASE_COMMAND_METADATA["sshRemote.switchToThisComputer"].label,
              onClick: () => {
                commandsService?.executeCommand("sshRemote.switchToThisComputer");
              },
            },
          ]
        : []),
      {
        label: "Command Palette",
        shortcut: shortcut2,
        onClick: () => {
          if (commandsService) {
            commandsService.executeCommand("openCommandPaletteWithPrefix");
          }
        },
      },
    ],
    [
      commandsService,
      navigateHome,
      customOpenNewConversation,
      currentProjectId,
      onClick,
      kind,
      canSwitchToLocal,
      shortcut,
      shortcut2,
    ]
  );
  options3 = React.useMemo(() => {
    var viewMenuItems = [];
    if (electronNativeFeature) {
      viewMenuItems.push(
        {
          label: "Zoom In",
          onClick: () => electronNativeFeature.zoomIn(),
        },
        {
          label: "Zoom Out",
          onClick: () => electronNativeFeature.zoomOut(),
        },
        {
          label: "Reset Zoom",
          onClick: () => electronNativeFeature.resetZoom(),
        }
      );
    }
    return viewMenuItems;
  }, [electronNativeFeature]);
  var options4 = React.useMemo(
    () =>
      electronNativeFeature
        ? [
            {
              label: "Minimize",
              onClick: () => electronNativeFeature.minimize(),
            },
            {
              label: "Maximize",
              onClick: () => electronNativeFeature.maximize(),
            },
            {
              label: "Close",
              onClick: () => electronNativeFeature.close(),
            },
          ]
        : [],
    [electronNativeFeature]
  );
  return (
    <div
      data-testid="title-menu-bar"
      className="flex items-center gap-1 px-2 h-full bg-sidebar w-full"
      style={{
        WebkitAppRegion: "drag",
      }}
    >
      <TitleMenuBarItem title={title} options={options2} alwaysRenderTitle />
      <TitleMenuBarItem title="Workspace" options={options} />
      {options3.length > 0 && <TitleMenuBarItem title="View" options={options3} />}
      {options4.length > 0 && <TitleMenuBarItem title="Window" options={options4} />}
    </div>
  );
}
export function useNewConversationHandler(a) {
  var logClickEvent = useLogClickEvent(),
    setNuxTriggers = useSetNuxTriggers(),
    goToNewConversation = useGoToNewConversation(),
    customOpenNewConversation = useCustomOpenNewConversation(),
    getEffectiveProjectId = useGetEffectiveProjectId();
  return React.useCallback(() => {
    logClickEvent(analyticsEvents.CONVERSATION_NEW, a);
    setNuxTriggers(
      [...MANAGER_CONVO_NUX_TRIGGERS, ...MANAGER_OPEN_NUX_TRIGGERS].map((trigger) => ({
        trigger: trigger,
        ran: false,
      }))
    );
    var effectiveProjectId = getEffectiveProjectId();
    if (customOpenNewConversation) {
      customOpenNewConversation(effectiveProjectId);
    } else {
      goToNewConversation(effectiveProjectId);
    }
  }, [
    logClickEvent,
    a,
    setNuxTriggers,
    customOpenNewConversation,
    goToNewConversation,
    getEffectiveProjectId,
  ]);
}
function useOnboardingEnterToNext({
  nextDisabled: nextDisabled,
  onNext: onNext,
  shouldIgnoreTarget: shouldIgnoreTarget,
}) {
  React.useEffect(() => {
    var handleKeyDown = (event) => {
      var shouldIgnore;
      if (
        !(shouldIgnore =
          nextDisabled || event.defaultPrevented || event.key !== "Enter" || event.isComposing)
      ) {
        shouldIgnore = event.target;
        if (shouldIgnore instanceof Element) {
          var combobox = shouldIgnore.closest('[role="combobox"]');
          shouldIgnore =
            combobox === null ||
            (combobox instanceof HTMLInputElement &&
              (combobox.getAttribute("aria-expanded") !== "true" ||
                !combobox.getAttribute("aria-activedescendant")))
              ? shouldIgnore.closest("[data-select-popup], [data-combobox-control]") !== null
              : true;
        } else shouldIgnore = false;
        shouldIgnore = shouldIgnore || shouldIgnoreTarget?.(event.target);
      }
      if (!shouldIgnore) {
        event.preventDefault();
        if (!(
          event.target instanceof HTMLInputElement &&
          event.target.getAttribute("role") === "combobox"
        )) {
          event.stopImmediatePropagation();
        }
        onNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [nextDisabled, onNext, shouldIgnoreTarget]);
}
function buildIntroBlurEaseCss(multiplier) {
  var stops = [];
  for (let l = 0; l <= 16; l++) {
    let progress = l / 16;
    var mathObj = Math,
      min = mathObj.min,
      y1,
      x2,
      y2;
    [x1, y1, x2, y2] = INTRO_IN_EASE;
    let low = 0,
      high = 1;
    for (let q = 0; q < 30; q++) {
      let mid = (low + high) / 2;
      if (
        3 * (1 - mid) * (1 - mid) * mid * x1 + 3 * (1 - mid) * mid * mid * x2 + mid * mid * mid <
        progress
      ) {
        low = mid;
      } else {
        high = mid;
      }
    }
    var x1 = (low + high) / 2;
    stops.push(
      `${min.call(mathObj, 1, multiplier * (3 * (1 - x1) * (1 - x1) * x1 * y1 + 3 * (1 - x1) * x1 * x1 * y2 + x1 * x1 * x1) ** 2).toFixed(3)} ${(progress * 100).toFixed(2)}%`
    );
  }
  return `linear(${stops.join(", ")})`;
}
function useOnboardingPersonaSelection({ personas: personas, customPersona: customPersona }) {
  var settingsState = useSettingsState(),
    { logEvent: logEvent } = useLogEvent(),
    recordError = useRecordError(),
    [pickedPersona, selectPersona] = React.useState(),
    savePersonaPrefs = React.useCallback(
      (onboardingPersonaId, project4kMode) => {
        settingsState
          .setPrefValues({
            onboardingPersonaId: onboardingPersonaId,
            onboardingDismissedSuggestionIds: [],
            project4kMode: project4kMode,
          })
          .catch((error) => {
            recordError(uiErrorIds.USER_SETTINGS_UPDATE_FAILED, error);
          });
      },
      [recordError, settingsState]
    ),
    commitSelectedPersona = React.useCallback(() => {
      if (!pickedPersona) return false;
      var selectedSkin =
          pickedPersona.kind === "custom"
            ? (customPersona?.skin ?? 2)
            : (personas.find((item) => item.id === pickedPersona.id)?.skin ?? 2),
        persona = pickedPersona.kind === "custom" ? "custom" : pickedPersona.id;
      savePersonaPrefs(persona, selectedSkin);
      logEvent("onboarding_role_selected", {
        extra: {
          role: OnboardingRole[selectedSkin],
          persona: persona,
        },
      });
      return true;
    }, [customPersona, logEvent, savePersonaPrefs, personas, pickedPersona]),
    skipPersonaSelection = React.useCallback(() => {
      var defaultPersona = personas.find((item) => item.id === "engineering"),
        skin = defaultPersona?.skin ?? 1;
      defaultPersona = defaultPersona?.id ?? "";
      selectPersona(undefined);
      savePersonaPrefs(defaultPersona, skin);
      logEvent("onboarding_role_selected", {
        extra: {
          role: "skipped",
          persona: "skipped",
        },
      });
      return true;
    }, [logEvent, savePersonaPrefs, personas]);
  return {
    pickedPersona: pickedPersona,
    selectPersona: selectPersona,
    commitSelectedPersona: commitSelectedPersona,
    skipPersonaSelection: skipPersonaSelection,
  };
}
function OnboardingSwitchToAuthCode({ onClick: onClick }) {
  return (
    <button
      type="button"
      data-testid="onboarding-switch-to-auth-code"
      onClick={onClick}
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      className="text-sm text-muted-foreground hover:text-foreground underline bg-transparent border-none outline-none cursor-pointer p-0 font-normal"
    >
      Trouble signing in? Enter authorization code
    </button>
  );
}
function OnboardingAuthCodePanel({ onSubmitCode: onSubmitCode, disabled = false }) {
  var [value, setValue] = React.useState(""),
    [isSubmitting, setIsSubmitting] = React.useState(false),
    [errorMessage, setErrorMessage] = React.useState(null),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef(true);
  React.useEffect(() => {
    ref3.current = true;
    if (ref2.current && typeof ref2.current.scrollIntoView === "function") {
      ref2.current.scrollIntoView({
        block: "nearest",
      });
    }
    if (typeof document !== "undefined" && document.hasFocus()) {
      ref.current?.focus();
    }
    return () => {
      ref3.current = false;
    };
  }, []);
  var handleSubmit = async () => {
    let trimmedCode = value.trim();
    if (trimmedCode && !disabled && !isSubmitting) {
      setIsSubmitting(true);
      setErrorMessage(null);
      try {
        let result = await onSubmitCode(trimmedCode);
        if (ref3.current && !result.accepted) {
          let retryError =
            result.retryError ||
            "Authorization code was rejected. Paste a fresh code and try again.";
          setErrorMessage(retryError);
          announceToScreenReader(retryError, "assertive");
        }
      } finally {
        undefined;
        if (ref3.current) {
          setIsSubmitting(false);
        }
      }
    }
  };
  return (
    <div
      ref={ref2}
      data-testid="onboarding-auth-code-panel"
      className="w-full max-w-[360px] flex flex-col gap-2 mt-1"
    >
      <p className="text-sm text-muted-foreground text-center leading-relaxed">
        Sign in in your browser, then paste the authorization code shown on the callback page.
      </p>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboarding-auth-code-input" className="text-sm font-medium text-foreground">
          Authorization code
        </label>
        <input
          ref={ref}
          id="onboarding-auth-code-input"
          data-testid="onboarding-auth-code-input"
          type="password"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (errorMessage) {
              setErrorMessage(null);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              event.stopPropagation();
              handleSubmit();
            }
          }}
          placeholder="Paste authorization code"
          aria-invalid={!!errorMessage}
          aria-describedby={errorMessage ? "onboarding-auth-code-error" : undefined}
          disabled={disabled || isSubmitting}
          className="w-full h-9 px-3 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-border/80 focus:ring-1 focus:ring-border/80 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>
      {errorMessage && (
        <div
          id="onboarding-auth-code-error"
          role="alert"
          data-testid="onboarding-auth-code-error"
          className="text-sm text-destructive leading-snug"
        >
          {errorMessage}
        </div>
      )}
      <Button
        variant="secondary"
        size="custom"
        data-testid="onboarding-auth-code-submit"
        disabled={disabled || isSubmitting || !value.trim()}
        onClick={() => {
          handleSubmit();
        }}
        className="w-full shrink-0 h-9 gap-2 rounded-lg text-sm shadow-sm"
      >
        {isSubmitting && <LoadingSpinner size={14} className="flex-shrink-0" />}Submit code
      </Button>
    </div>
  );
}
function renderAuthCodeFallback(props) {
  return !props.isLoading || props.isSuccess ? null : props.isAuthCodeMode &&
    props.onSubmitAuthCode ? (
    <OnboardingAuthCodePanel onSubmitCode={props.onSubmitAuthCode} />
  ) : props.onSwitchToAuthCode ? (
    <OnboardingSwitchToAuthCode onClick={props.onSwitchToAuthCode} />
  ) : null;
}
function OnboardingCancelSignIn({ onClick: onClick }) {
  return (
    <Button
      variant="link"
      size="custom"
      onClick={onClick}
      data-testid="onboarding-cancel-sign-in"
      className="text-sm text-muted-foreground hover:text-secondary-foreground"
    >
      Back
    </Button>
  );
}
function OnboardingCopySignInLink({ onClick: onClick }) {
  var [copied, setCopied] = React.useState(false),
    ref = React.useRef(null);
  React.useEffect(
    () => () => {
      if (ref.current !== null) {
        clearTimeout(ref.current);
      }
    },
    []
  );
  return (
    <button
      type="button"
      data-testid="onboarding-copy-sign-in-link"
      onClick={() => {
        onClick();
        setCopied(true);
        if (ref.current !== null) {
          clearTimeout(ref.current);
        }
        ref.current = setTimeout(() => {
          ref.current = null;
          setCopied(false);
        }, 2e3);
      }}
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      className="text-sm text-secondary-foreground hover:text-foreground underline bg-transparent border-none outline-none cursor-pointer p-0 font-normal mt-1"
    >
      {copied ? "Copied!" : "Copy sign-in link"}
    </button>
  );
}
function OnboardingSignInCard({
  onSignIn: onSignIn,
  onGcpSignIn: onGcpSignIn,
  onWifSignIn: onWifSignIn,
  onCopySignInUrl: onCopySignInUrl,
  isAuthCodeMode = false,
  onSwitchToAuthCode: onSwitchToAuthCode,
  onSubmitAuthCode: onSubmitAuthCode,
  onFeedback: onFeedback,
  isLoading = false,
  isSuccess = false,
  defaultWifProvider: defaultWifProvider,
  isBusinessView: isBusinessView,
  onBusinessViewChange: onBusinessViewChange,
  onCancel: onCancel,
  lastLoginStrategy: lastLoginStrategy,
  onBack: onBack,
}) {
  var [view, setView] = React.useState("personal"),
    [activeStrategy, setActiveStrategy] = React.useState(null),
    [showAdvancedSso, setShowAdvancedSso] = React.useState(false),
    [showOtherOptions, setShowOtherOptions] = React.useState(false),
    [value, setValue] = React.useState(""),
    [prevDefaultWifProvider, setPrevDefaultWifProvider] = React.useState(defaultWifProvider),
    [value2, setValue2] = React.useState(defaultWifProvider ?? ""),
    ref = React.useRef(null),
    scrollToBottom = () => {
      if (ref.current) {
        ref.current.scrollTo({
          top: ref.current.scrollHeight,
          behavior: "smooth",
        });
      }
    };
  React.useEffect(() => {
    if (showAdvancedSso) {
      scrollToBottom();
    }
  }, [showAdvancedSso]);
  React.useEffect(() => {
    if (!(isLoading || isSuccess)) {
      setActiveStrategy(null);
    }
  }, [isLoading, isSuccess]);
  if (defaultWifProvider !== prevDefaultWifProvider) {
    setPrevDefaultWifProvider(defaultWifProvider);
    if (defaultWifProvider && !value2) {
      setValue2(defaultWifProvider);
    }
  }
  var currentView =
    isBusinessView !== undefined ? (isBusinessView ? "business" : "personal") : view;
  React.useEffect(() => {
    if (isBusinessView === false) {
      setShowAdvancedSso(false);
    }
  }, [isBusinessView]);
  var isBusy = isLoading || isSuccess,
    isWifActive = isBusy && activeStrategy === "wif";
  onCancel = isLoading && !isSuccess && onCancel && <OnboardingCancelSignIn onClick={onCancel} />;
  isAuthCodeMode = renderAuthCodeFallback({
    isLoading: isLoading,
    isSuccess: isSuccess,
    isAuthCodeMode: isAuthCodeMode,
    onSwitchToAuthCode: onSwitchToAuthCode,
    onSubmitAuthCode: onSubmitAuthCode,
  });
  var handleClick = () => {
      if (onWifSignIn && value2.trim() && !isLoading && !isSuccess) {
        setActiveStrategy("wif");
        onWifSignIn({
          providerName: value2.trim(),
        });
      }
    },
    lastUsedStrategy =
      lastLoginStrategy === "gcp"
        ? "gcp"
        : lastLoginStrategy === "wif" && defaultWifProvider
          ? "wif"
          : undefined;
  lastLoginStrategy =
    !lastUsedStrategy || (isBusy ? activeStrategy === "consumer" : showOtherOptions);
  var getStrategyLabel = (strategy) =>
      strategy === "consumer"
        ? "Continue with Google"
        : strategy === "gcp"
          ? "Continue with Google Cloud"
          : "Continue with SSO",
    renderStrategyIcon = (strategy) =>
      strategy === "consumer" ? (
        <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
          <GoogleGLogo size={14} />
        </div>
      ) : (
        <SymbolIcon
          name={strategy === "gcp" ? "cloud" : "lock"}
          size={18}
          className="flex-shrink-0"
        />
      );
  onSwitchToAuthCode = (strategy, isPrimary) => {
    var isSelected = activeStrategy ? activeStrategy === strategy : isPrimary;
    return isBusy && !isSelected ? null : (
      <Button
        key={strategy}
        variant={isPrimary ? "primary" : "secondary"}
        size="lg"
        onClick={() => {
          if (!(isLoading || isSuccess)) {
            setActiveStrategy(strategy);
            if (strategy === "consumer") {
              onSignIn?.();
            } else {
              if (strategy === "gcp") {
                onGcpSignIn?.();
              } else {
                onWifSignIn?.({
                  providerName: defaultWifProvider ?? "",
                });
              }
            }
          }
        }}
        disabled={isLoading || isSuccess}
        onMouseDown={(event) => {
          event.preventDefault();
        }}
        className="relative w-full shrink-0 gap-2 shadow-sm"
        title={getStrategyLabel(strategy)}
      >
        {isSuccess && isSelected ? (
          <SymbolIcon name="check_circle" size={16} className="flex-shrink-0" />
        ) : isLoading ? (
          <LoadingSpinner size={16} className="flex-shrink-0" />
        ) : (
          renderStrategyIcon(strategy)
        )}
        {getStrategyLabel(strategy)}
        {lastUsedStrategy === strategy && !isBusy && (
          <span
            data-testid="onboarding-last-used-badge"
            className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-background border border-border text-[10px] leading-none font-medium text-muted-foreground shadow-sm"
          >
            Last Used
          </span>
        )}
      </Button>
    );
  };
  return (
    <div className="entrance-auth-panel w-full max-w-full px-4 flex flex-col items-center z-10 mt-5 @lg:mt-8">
      <div
        ref={ref}
        className="relative border border-border bg-card rounded-2xl shadow-sm !bg-card/90 w-[480px] max-w-full max-h-[440px] overflow-y-auto [scrollbar-gutter:stable_both-edges] p-6 flex flex-col items-center gap-4 mb-4"
      >
        {onBack && <OnboardingBack onClick={onBack} className="absolute top-6 left-5" />}
        {currentView === "personal" ? (
          <>
            {lastUsedStrategy && onSwitchToAuthCode(lastUsedStrategy, true)}
            {lastUsedStrategy && !isBusy && (
              <button
                type="button"
                onClick={() => {
                  setShowOtherOptions(!showOtherOptions);
                }}
                aria-expanded={showOtherOptions}
                aria-controls="other-sign-in-options"
                data-testid="onboarding-other-options-toggle"
                className="flex items-center gap-1 rounded-md px-1 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-border/80"
              >
                <span>Other sign-in options</span>
                <SymbolIcon
                  name="chevron_right"
                  size={14}
                  className={`flex-shrink-0 transition-transform ${showOtherOptions ? "rotate-90" : ""}`}
                />
              </button>
            )}
            {lastLoginStrategy && (
              <div id="other-sign-in-options" className="self-stretch flex flex-col gap-4">
                {onSwitchToAuthCode("consumer", !lastUsedStrategy)}
                {!onCancel && !isBusy && (
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => {
                      if (!isSuccess) {
                        setView("business");
                        setShowAdvancedSso(false);
                        onBusinessViewChange?.(true);
                      }
                    }}
                    disabled={isSuccess}
                    className="w-full shrink-0 gap-2 shadow-sm"
                  >
                    Use Business Account
                  </Button>
                )}
              </div>
            )}
            {onCopySignInUrl && <OnboardingCopySignInLink onClick={onCopySignInUrl} />}
            {isAuthCodeMode}
            {onCancel}
          </>
        ) : (
          <>
            <div className="text-lg font-medium text-foreground text-center mb-1">
              Business Account Sign In
            </div>
            {!isWifActive && (
              <Button
                variant="primary"
                size="lg"
                onClick={() => {
                  if (!(isLoading || isSuccess)) {
                    setActiveStrategy("gcp");
                    onGcpSignIn?.();
                  }
                }}
                disabled={isLoading || isSuccess}
                onMouseDown={(event) => {
                  event.preventDefault();
                }}
                className="w-full shrink-0 gap-2 shadow-sm"
                title="Continue with Google Cloud"
              >
                {isSuccess ? (
                  <SymbolIcon name="check_circle" size={16} className="flex-shrink-0" />
                ) : !isLoading || (activeStrategy && activeStrategy !== "gcp") ? (
                  <SymbolIcon name="cloud" size={18} className="flex-shrink-0" />
                ) : (
                  <LoadingSpinner size={16} className="flex-shrink-0" />
                )}
                Continue with Google Cloud
              </Button>
            )}
            {!isBusy && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (!(isLoading || isSuccess)) {
                      setShowAdvancedSso(!showAdvancedSso);
                    }
                  }}
                  disabled={isLoading || isSuccess}
                  aria-expanded={showAdvancedSso}
                  aria-controls="advanced-sso-panel"
                  className="flex items-center gap-1 rounded-md px-1 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-border/80 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Use Advanced SSO Config</span>
                  <SymbolIcon
                    name="chevron_right"
                    size={14}
                    className={`flex-shrink-0 transition-transform ${showAdvancedSso ? "rotate-90" : ""}`}
                  />
                </button>
              </>
            )}
            {showAdvancedSso && (!isBusy || isWifActive) && (
              <div
                id="advanced-sso-panel"
                className="-mx-6 self-stretch shrink-0 border-t border-border px-6 pt-4 flex flex-col gap-3"
              >
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Use this if your admin gave you a WIF config. Paste it below to sign in.
                </p>
                <div className="hidden flex-col gap-1.5">
                  <label htmlFor="sso-email-input" className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="sso-email-input"
                    type="email"
                    value={value}
                    onChange={(event) => {
                      setValue(event.target.value);
                    }}
                    placeholder="you@company.com"
                    disabled={isLoading || isSuccess}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-border/80 focus:ring-1 focus:ring-border/80 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="sso-endpoint-input"
                    className="text-sm font-medium text-foreground"
                  >
                    WIF Config
                  </label>
                  <input
                    id="sso-endpoint-input"
                    type="text"
                    value={value2}
                    onFocus={() => {
                      scrollToBottom();
                    }}
                    onChange={(event) => {
                      setValue2(event.target.value);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleClick();
                      }
                    }}
                    placeholder="E.g. locations/global/workforcePools..."
                    disabled={isLoading || isSuccess}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-border/80 focus:ring-1 focus:ring-border/80 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleClick}
                  disabled={isLoading || isSuccess || !value2.trim()}
                  className="w-full shrink-0 gap-2 shadow-sm mt-1"
                >
                  {isWifActive &&
                    (isSuccess ? (
                      <SymbolIcon name="check_circle" size={16} className="flex-shrink-0" />
                    ) : (
                      <LoadingSpinner size={16} className="flex-shrink-0" />
                    ))}
                  Sign In with SSO
                </Button>
              </div>
            )}
            {onCopySignInUrl && <OnboardingCopySignInLink onClick={onCopySignInUrl} />}
            {isAuthCodeMode}
            {onCancel}
          </>
        )}
      </div>
      {onFeedback && !isBusy && (
        <Button
          variant="link"
          size="custom"
          onClick={onFeedback}
          className="text-sm text-muted-foreground hover:text-secondary-foreground"
        >
          Having trouble signing in?
        </Button>
      )}
    </div>
  );
}
function getEntranceStepStyle(step) {
  return {
    "--entrance-step": step,
  };
}
function OnboardingPersonaStep({
  personas: personas,
  customPersona: customPersona,
  selectedPersona: selectedPersona,
  onPersonaSelected: onPersonaSelected,
  onBack: onBack,
  userName: userName,
}) {
  var baseId = React.useId(),
    id = `${baseId}-title`,
    id2 = `${baseId}-description`,
    ref = React.useRef(null),
    personaOptions = [
      ...personas.map((item) => ({
        key: `persona:${item.id}`,
        testId: `persona-option-${item.id}`,
        label: item.name,
        description: item.description,
        selection: {
          kind: "persona",
          id: item.id,
        },
      })),
      ...(customPersona
        ? [
            {
              key: "custom",
              testId: "persona-option-custom",
              label: "Other",
              description: customPersona.description,
              selection: {
                kind: "custom",
              },
            },
          ]
        : []),
    ],
    index = personaOptions.findIndex(
      (item) =>
        selectedPersona?.kind === item.selection.kind &&
        (item.selection.kind === "custom" ||
          (selectedPersona.kind === "persona" && selectedPersona.id === item.selection.id))
    ),
    selectedDescription = index >= 0 ? personaOptions[index].description : undefined;
  personas = `Hey ${userName?.trim().split(/\s+/)[0] || "there"}!`;
  return (
    <div className="@container w-full flex flex-col items-center px-4">
      <div className="w-full max-w-[620px] flex flex-col items-center text-center">
        {onBack && <OnboardingBack onClick={onBack} className="-ml-2 mb-2 self-start" />}
        <p
          className="entrance-step text-xl font-medium text-foreground mb-5"
          style={getEntranceStepStyle(0)}
        >
          {personas}
        </p>
        <p
          id={id}
          className="entrance-step text-muted-foreground mb-6"
          style={getEntranceStepStyle(1)}
        >
          {"Let's tailor the experience for you. What best describes your work?"}
        </p>
        <div
          ref={ref}
          role="radiogroup"
          aria-labelledby={id}
          onKeyDown={(event) => {
            var optionCount = personaOptions.length,
              nextIndex = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0,
              rowDelta = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
            if (optionCount !== 0 && (nextIndex !== 0 || rowDelta !== 0)) {
              event.preventDefault();
              event.stopPropagation();
              event = index >= 0 ? index : 0;
              nextIndex = (event + nextIndex + optionCount) % optionCount;
              if (rowDelta !== 0) {
                nextIndex =
                  (ref.current
                    ? getComputedStyle(ref.current)
                        .gridTemplateColumns.split(/\s+/)
                        .filter((item) => item && item !== "none").length
                    : 0) || 3;
                let colIndex = event % nextIndex;
                optionCount = Math.ceil((optionCount - colIndex) / nextIndex);
                nextIndex =
                  ((Math.floor(event / nextIndex) + rowDelta + optionCount) % optionCount) *
                    nextIndex +
                  colIndex;
              }
              onPersonaSelected(personaOptions[nextIndex].selection);
              ref.current?.querySelectorAll('[role="radio"]')?.[nextIndex]?.focus();
            }
          }}
          className="entrance-step grid grid-cols-2 @[600px]:grid-cols-3 auto-rows-fr gap-2 w-full"
          style={getEntranceStepStyle(2)}
        >
          {personaOptions.map((item, index2) => {
            var isSelected = index2 === index;
            return (
              <button
                key={item.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-describedby={isSelected && selectedDescription ? id2 : undefined}
                tabIndex={isSelected || (index === -1 && index2 === 0) ? 0 : -1}
                data-testid={item.testId}
                onClick={() => {
                  onPersonaSelected(item.selection);
                }}
                className={joinClassNames(
                  "relative min-h-11 py-2 pl-3 pr-6 rounded-xl border text-left leading-tight flex items-center cursor-pointer transition-colors outline-none focus-visible:ring-1 focus-visible:ring-primary",
                  isSelected
                    ? "!border-primary/50 bg-card/90 bg-linear-to-b from-primary/15 to-primary/15 text-foreground"
                    : "border-border bg-card/90 text-foreground hover:bg-secondary/90"
                )}
              >
                <span className="line-clamp-2">{item.label}</span>
                {isSelected && (
                  <SymbolIcon
                    name="check"
                    size={16}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-primary pointer-events-none"
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="w-full min-h-10 mt-6">
          {selectedDescription && (
            <p
              id={id2}
              data-testid="persona-description"
              className="leading-5 text-muted-foreground animate-[fade-in_500ms_var(--ease-expo-out)]"
            >
              {selectedDescription}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
function useSignedInExperimentsReady(isSignedIn) {
  var [isReady, setIsReady] = React.useState(false);
  React.useEffect(() => {
    if (isSignedIn && !isReady) {
      try {
        var signedInFetch = getMendelExperimentProvider().signedInFetch;
      } catch {}
      if (signedInFetch) {
        var isActive = true,
          markReady = () => {
            if (isActive) {
              setIsReady(true);
            }
          },
          timeoutId = setTimeout(markReady, 1500);
        signedInFetch.finally(markReady);
        return () => {
          isActive = false;
          clearTimeout(timeoutId);
        };
      }
      setIsReady(true);
    }
  }, [isSignedIn, isReady]);
  return isReady;
}
function getAutoAdvanceDelayMs(isLoginOnlyNoEmail, didInitiateSignIn, elapsedMs = 0) {
  return Math.max(0, (isLoginOnlyNoEmail ? 1500 : didInitiateSignIn ? 1e3 : 0) - elapsedMs);
}
function getBundleSymbolName(name) {
  return name
    ? (BUNDLE_ICON_KEYWORD_RULES.find(({ pattern: pattern }) => pattern.test(name))?.symbol ??
        "stacks")
    : "stacks";
}
export function MarketplaceBundleIcon({ logo: logo, name: name, className: className }) {
  var { remote: remote, file: file } = parseLogoUrl(logo);
  if (remote || file)
    name = (
      <CustomizationLogo
        src={logo}
        name={name}
        className={joinClassNames("w-12 h-12 rounded-xl", className)}
        iconClassName="w-6 h-6 text-muted-foreground/60"
      />
    );
  else {
    logo = React.createElement;
    let hash = 0;
    for (let ch of name ?? "") hash = (hash * 31 + (ch.codePointAt(0) ?? 0)) >>> 0;
    let [startColor, endColor] = BUNDLE_ICON_GRADIENTS[hash % BUNDLE_ICON_GRADIENTS.length];
    name = logo.call(
      React,
      "div",
      {
        "aria-hidden": "true",
        "data-testid": "bundle-icon",
        style: {
          background: `radial-gradient(120% 120% at 0% 0%, rgba(255, 255, 255, 0.28), transparent 55%), linear-gradient(135deg, ${startColor}, ${endColor})`,
        },
        className: joinClassNames(
          "w-12 h-12 rounded-xl flex-shrink-0 inline-flex items-center justify-center text-white",
          className
        ),
      },
      <SymbolIcon name={getBundleSymbolName(name)} size={24} />
    );
  }
  return name;
}
function MutedTooltipLabel({ label: label, tooltip: tooltip, testId: testId, className = "" }) {
  var id = React.useId();
  return (
    <>
      <span
        tabIndex={0}
        data-tooltip-id={id}
        data-testid={testId}
        className={`text-xs text-muted-foreground/70 select-none rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring ${className}`}
      >
        {label}
      </span>
      <CompactTooltipBaseUi id={id}>{tooltip}</CompactTooltipBaseUi>
    </>
  );
}
export function BundleUnavailableNote({ className: className }) {
  return (
    <MutedTooltipLabel
      label="No longer available"
      tooltip="Removed from the marketplace. Stays installed until you uninstall it."
      testId="bundle-unavailable-note"
      className={className}
    />
  );
}
export function useBundleInstallActions({
  installedPlugins: installedPlugins,
  installBundle: installBundle,
  reviewInstalledPlugins: reviewInstalledPlugins,
  uninstallPlugin: uninstallPlugin,
  surface = "detail",
}) {
  var { logInstall: logInstall, logUninstall: logUninstall } = useCustomizationsAnalytics(),
    [pendingActions, setPendingActions] = React.useState(() => new Map()),
    setPendingAction = (id, action) => {
      setPendingActions((prev) => new Map(prev).set(id, action));
    },
    clearPendingAction = (id) => {
      setPendingActions((prev) => {
        prev = new Map(prev);
        prev.delete(id);
        return prev;
      });
    };
  return {
    pendingAction: (bundleId) => pendingActions.get(bundleId),
    installAll: async (bundle) => {
      let displayName = bundle.displayName || bundle.id;
      setPendingAction(bundle.id, "install");
      logInstall({
        id: bundle.id,
        marketplace: bundle.marketplace,
        kind: "bundle",
        surface: surface,
        bundleId: bundle.id,
      });
      try {
        let installResult = await installBundle(bundle.id);
        if (installResult) {
          if (installResult.memberInstallDirs.length > 0 && reviewInstalledPlugins) {
            await reviewInstalledPlugins(installResult.memberInstallDirs);
          }
          announceToScreenReader(
            installResult.memberInstallDirs.length > 0
              ? `Added ${displayName} and installed ${formatPluginCount(installResult.memberInstallDirs.length)}.`
              : `Added ${displayName}.`
          );
        }
      } finally {
        undefined;
        clearPendingAction(bundle.id);
      }
    },
    removeAll: async (bundle) => {
      let installedBundle = findInstalledBundle(bundle.id, installedPlugins);
      if (installedBundle) {
        var displayName = bundle.displayName || bundle.id;
        setPendingAction(bundle.id, "remove");
        logUninstall({
          id: bundle.id,
          marketplace: bundle.marketplace,
          kind: "bundle",
          surface: surface,
          bundleId: bundle.id,
        });
        try {
          if (await uninstallPlugin(getPluginId(installedBundle))) {
            announceToScreenReader(`Removed ${displayName}.`);
          }
        } finally {
          undefined;
          clearPendingAction(bundle.id);
        }
      }
    },
  };
}
export function usePluginsStore() {
  var customizationsStore = useCustomizationsStore(),
    storeState = useStoreState(customizationsStore.provider);
  return {
    installedPlugins: storeState.installedPlugins,
    isLoading: storeState.isLoadingPlugins,
    error: storeState.error,
    mutationError: storeState.mutationError,
    clearMutationError: customizationsStore.clearMutationError,
    processingIds: storeState.processingIds,
    refetch: customizationsStore.refresh,
    installPlugin: customizationsStore.installPlugin,
    installBundle: customizationsStore.installBundle,
    includeBundleMember: customizationsStore.includeBundleMember,
    uninstallPlugin: customizationsStore.uninstallPlugin,
    uninstallSkill: customizationsStore.uninstallSkill,
    togglePlugin: customizationsStore.togglePlugin,
  };
}
function normalizeMarketplaceBundles(result) {
  var map = new Map(
    result.customizations.map((customization) => [customization.id, customization])
  );
  return result.bundles.map((bundle) => {
    var members = bundle.memberIds.map((memberId) => map.get(memberId)).filter((item) => !!item);
    return {
      marketplace: bundle.marketplace || "google3",
      id: bundle.id,
      displayName: bundle.displayName,
      description: bundle.description,
      logo: bundle.logo,
      repository: bundle.repository,
      memberIds: bundle.memberIds,
      memberCount: bundle.memberCount || members.length,
      members: members,
    };
  });
}
function cacheMarketplaceBundles(result) {
  for (let bundle of result) {
    marketplaceBundleCache.set(bundle.id, bundle);
    unavailableBundleIds.delete(bundle.id);
  }
}
function markUnavailableBundleIds(bundleIds, result) {
  for (let bundleId of bundleIds) {
    if (!result.some((item) => item.id === bundleId)) unavailableBundleIds.add(bundleId);
  }
}
function fetchAllMarketplaceBundles(getMarketplaceBundles) {
  if (cachedMarketplaceBundles) return Promise.resolve(cachedMarketplaceBundles);
  if (!pendingAllBundlesFetch) {
    let fetchPromise = getMarketplaceBundles({
      ids: [],
    })
      .then((result) => {
        result = normalizeMarketplaceBundles(result);
        if (pendingAllBundlesFetch === fetchPromise) {
          cacheMarketplaceBundles(result);
          cachedMarketplaceBundles = result;
        }
        return result;
      })
      .finally(() => {
        if (pendingAllBundlesFetch === fetchPromise) {
          pendingAllBundlesFetch = undefined;
        }
      });
    pendingAllBundlesFetch = fetchPromise;
  }
  return pendingAllBundlesFetch;
}
function fetchMarketplaceBundleById(getMarketplaceBundles, bundleId) {
  var cachedOrPending = marketplaceBundleCache.get(bundleId);
  if (cachedOrPending) return Promise.resolve(cachedOrPending);
  if (unavailableBundleIds.has(bundleId)) return Promise.resolve(undefined);
  cachedOrPending = pendingBundleFetches.get(bundleId);
  if (!cachedOrPending) {
    let fetchPromise = getMarketplaceBundles({
      ids: [bundleId],
    })
      .then((result) => {
        result = normalizeMarketplaceBundles(result).find((item) => item.id === bundleId);
        if (pendingBundleFetches.get(bundleId) === fetchPromise) {
          if (result) {
            cacheMarketplaceBundles([result]);
          } else {
            unavailableBundleIds.add(bundleId);
          }
        }
        return result;
      })
      .finally(() => {
        if (pendingBundleFetches.get(bundleId) === fetchPromise) {
          pendingBundleFetches.delete(bundleId);
        }
      });
    pendingBundleFetches.set(bundleId, fetchPromise);
    cachedOrPending = fetchPromise;
  }
  return cachedOrPending;
}
export function useMarketplaceBundles() {
  ({ enabled = true } = {});
  var enabled,
    getMarketplaceBundles = React.useContext(AgentServiceContext)?.getMarketplaceBundles,
    recordError = useRecordError(),
    canFetch = enabled && !!getMarketplaceBundles,
    [bundles, setBundles] = React.useState(() => (canFetch && cachedMarketplaceBundles) || []),
    [isLoading, setIsLoading] = React.useState(() => canFetch && !cachedMarketplaceBundles),
    [error, setError] = React.useState(null),
    [prevCanFetch, setPrevCanFetch] = React.useState(canFetch);
  if (canFetch !== prevCanFetch) {
    setPrevCanFetch(canFetch);
    setBundles((canFetch && cachedMarketplaceBundles) || []);
    setIsLoading(canFetch && !cachedMarketplaceBundles);
    setError(null);
  }
  React.useEffect(() => {
    setError(null);
    if (enabled && getMarketplaceBundles) {
      if (cachedMarketplaceBundles) {
        setBundles(cachedMarketplaceBundles);
        setIsLoading(false);
      } else {
        var cancelled = false;
        setIsLoading(true);
        var allMarketplaceBundles = fetchAllMarketplaceBundles(getMarketplaceBundles);
        allMarketplaceBundles
          .then((result) => {
            if (!cancelled) {
              setBundles(result);
            }
          })
          .catch((error) => {
            if (!cancelled) {
              if (!reportedFetchErrors.has(allMarketplaceBundles)) {
                reportedFetchErrors.add(allMarketplaceBundles);
                recordError(uiErrorIds.MARKETPLACE_BUNDLES_FETCH_FAILED, error);
              }
              setError("Failed to load marketplace bundles. Please try again.");
              setBundles([]);
            }
          })
          .finally(() => {
            if (!cancelled) {
              setIsLoading(false);
            }
          });
        return () => {
          cancelled = true;
        };
      }
    } else {
      setBundles([]);
      setIsLoading(false);
    }
  }, [enabled, getMarketplaceBundles, recordError]);
  return {
    bundles: bundles,
    isLoading: isLoading,
    error: error,
  };
}
function useMarketplaceBundle(bundleId) {
  var getMarketplaceBundles = React.useContext(AgentServiceContext)?.getMarketplaceBundles,
    recordError = useRecordError(),
    canFetch = !!bundleId && !!getMarketplaceBundles,
    [bundle, setBundle] = React.useState(() =>
      bundleId ? marketplaceBundleCache.get(bundleId) : undefined
    ),
    [isLoading, setIsLoading] = React.useState(
      () => canFetch && !marketplaceBundleCache.has(bundleId) && !unavailableBundleIds.has(bundleId)
    ),
    [error, setError] = React.useState(null),
    [prevBundleId, setPrevBundleId] = React.useState(bundleId),
    [prevCanFetch, setPrevCanFetch] = React.useState(canFetch);
  if (bundleId !== prevBundleId || canFetch !== prevCanFetch) {
    let cachedBundle = bundleId ? marketplaceBundleCache.get(bundleId) : undefined;
    setPrevBundleId(bundleId);
    setPrevCanFetch(canFetch);
    setBundle(cachedBundle);
    setIsLoading(!(!canFetch || cachedBundle || unavailableBundleIds.has(bundleId)));
    setError(null);
  }
  React.useEffect(() => {
    setError(null);
    if (bundleId && getMarketplaceBundles) {
      var cachedBundle = marketplaceBundleCache.get(bundleId);
      if (cachedBundle || unavailableBundleIds.has(bundleId)) {
        setBundle(cachedBundle);
        setIsLoading(false);
      } else {
        var cancelled = false;
        setIsLoading(true);
        var marketplaceBundleById = fetchMarketplaceBundleById(getMarketplaceBundles, bundleId);
        marketplaceBundleById
          .then((result) => {
            if (!cancelled) {
              setBundle(result);
            }
          })
          .catch((error) => {
            if (!cancelled) {
              if (!reportedFetchErrors.has(marketplaceBundleById)) {
                reportedFetchErrors.add(marketplaceBundleById);
                recordError(uiErrorIds.MARKETPLACE_DETAIL_FETCH_FAILED, error);
              }
              setError("Failed to load bundle. Please try again.");
              setBundle(undefined);
            }
          })
          .finally(() => {
            if (!cancelled) {
              setIsLoading(false);
            }
          });
        return () => {
          cancelled = true;
        };
      }
    } else {
      setBundle(undefined);
      setIsLoading(false);
    }
  }, [bundleId, getMarketplaceBundles, recordError]);
  return {
    bundle: bundle,
    isLoading: isLoading,
    error: error,
  };
}
export function useMarketplaceBundleName(bundleId) {
  var { bundle: bundle, isLoading: isLoading } = useMarketplaceBundle(bundleId),
    customizationsState = useOptionalCustomizationsStore();
  customizationsState = useObservableState(
    !bundleId || bundle || isLoading ? undefined : customizationsState?.provider
  );
  bundleId =
    bundleId && customizationsState
      ? findInstalledBundle(bundleId, customizationsState.installedPlugins)
      : undefined;
  return {
    name: bundle?.displayName || bundleId?.displayName || bundleId?.name || undefined,
    isLoading: isLoading,
  };
}
function getCachedMarketplaceBundles(bundleIds) {
  var bundlesById = new Map(),
    unavailableIds = new Set();
  for (let bundleId of bundleIds) {
    if ((bundleIds = marketplaceBundleCache.get(bundleId))) bundlesById.set(bundleId, bundleIds);
    else if (unavailableBundleIds.has(bundleId)) unavailableIds.add(bundleId);
  }
  return {
    bundlesById: bundlesById,
    unavailableIds: unavailableIds,
  };
}
export function useMarketplaceBundlesByIds(entries, showBundles = true) {
  var getMarketplaceBundles = React.useContext(AgentServiceContext)?.getMarketplaceBundles,
    recordError = useRecordError(),
    idsKey = entries.filter(Boolean).join("\n"),
    fetchKey = showBundles && !!idsKey && !!getMarketplaceBundles,
    [cachedBundles, setCachedBundles] = React.useState(() =>
      showBundles ? getCachedMarketplaceBundles(entries) : EMPTY_MARKETPLACE_BUNDLES
    ),
    [prevFetchKey, setPrevFetchKey] = React.useState(`${String(fetchKey)}:${idsKey}`);
  fetchKey = `${String(fetchKey)}:${idsKey}`;
  if (fetchKey !== prevFetchKey) {
    setPrevFetchKey(fetchKey);
    setCachedBundles(
      showBundles ? getCachedMarketplaceBundles(entries) : EMPTY_MARKETPLACE_BUNDLES
    );
  }
  React.useEffect(() => {
    var bundleIds = idsKey ? idsKey.split("\n") : [];
    if (showBundles && bundleIds.length !== 0 && getMarketplaceBundles) {
      var cachedMarketplaceBundles = getCachedMarketplaceBundles(bundleIds),
        missingIds = bundleIds.filter(
          (item) =>
            !cachedMarketplaceBundles.bundlesById.has(item) &&
            !cachedMarketplaceBundles.unavailableIds.has(item)
        );
      if (missingIds.length !== 0) {
        var cancelled = false;
        getMarketplaceBundles({
          ids: missingIds,
        })
          .then((result) => {
            result = normalizeMarketplaceBundles(result);
            cacheMarketplaceBundles(result);
            markUnavailableBundleIds(missingIds, result);
            if (!cancelled) {
              setCachedBundles(getCachedMarketplaceBundles(bundleIds));
            }
          })
          .catch((error) => {
            if (!cancelled) {
              recordError(uiErrorIds.MARKETPLACE_BUNDLES_FETCH_FAILED, error);
            }
          });
        return () => {
          cancelled = true;
        };
      }
    }
  }, [showBundles, idsKey, getMarketplaceBundles, recordError]);
  return cachedBundles;
}
function BundleInstalledSeparatelyNote() {
  return (
    <MutedTooltipLabel
      label="Installed separately"
      tooltip="Disabling or removing this bundle doesn't affect it."
      testId="bundle-installed-separately"
      className="pr-1"
    />
  );
}
function buildBundleShareUrl(bundle) {
  var encodedMarketplace = encodeURIComponent(bundle.marketplace);
  bundle = encodeURIComponent(bundle.id);
  return `http://jetski/customizations/marketplaces/${encodedMarketplace}/bundles/${bundle}`;
}
export function MarketplaceBundleDetailPage({ bundleId: bundleId }) {
  var { bundle: bundle, isLoading: isLoading, error: error } = useMarketplaceBundle(bundleId),
    {
      isLoading: isLoading2,
      installedPlugins: installedPlugins,
      mutationError: mutationError,
      processingIds: processingIds,
      installPlugin: installPlugin,
      installBundle: installBundle,
      includeBundleMember: includeBundleMember,
      uninstallPlugin: uninstallPlugin,
      uninstallSkill: uninstallSkill,
      togglePlugin: togglePlugin,
    } = usePluginsStore(),
    [removingIds, setRemovingIds] = React.useState(() => new Set()),
    [frozenBundleMessages, setFrozenBundleMessages] = React.useState({
      summary: "",
      cautionMessage: "",
    }),
    { isLoading: isLoading3, installedSkills: installedSkills } = useInstalledSkills(),
    flow = usePluginInstallFlow({
      togglePlugin: togglePlugin,
      installPlugin: installPlugin,
    }),
    requestInstallPlugin = flow.requestInstallPlugin,
    requestTogglePlugin = flow.requestTogglePlugin,
    reviewInstalledPlugins = flow.reviewInstalledPlugins,
    { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
    {
      logUninstall: logUninstall,
      logInstall: logInstall,
      logDetailOpen: logDetailOpen,
      logShare: logShare,
      logBundleDetailLoadOutcome: logBundleDetailLoadOutcome,
    } = useCustomizationsAnalytics(),
    {
      pendingAction: pendingAction,
      installAll: installAll,
      removeAll: removeAll,
    } = useBundleInstallActions({
      installedPlugins: installedPlugins,
      installBundle: installBundle,
      reviewInstalledPlugins: reviewInstalledPlugins,
      uninstallPlugin: uninstallPlugin,
    }),
    name = bundle ? undefined : findInstalledBundle(bundleId, installedPlugins),
    isBundleUnavailable = !bundle && !isLoading && !error && !!name,
    resolvedBundle =
      bundle ??
      (!isLoading && name ? buildBundleFromInstalledPlugin(name, installedPlugins) : undefined),
    status = resolvedBundle
      ? "success"
      : isLoading || isLoading2
        ? undefined
        : error
          ? "error"
          : "not_found",
    marketplace = resolvedBundle?.marketplace,
    latestRef4 = useLatestRef4(logBundleDetailLoadOutcome),
    ref = React.useRef({
      bundleId: "",
      startMs: 0,
      logged: false,
    });
  React.useEffect(() => {
    if (ref.current.bundleId !== bundleId) {
      ref.current = {
        bundleId: bundleId,
        startMs: Date.now(),
        logged: false,
      };
    }
    if (status && !ref.current.logged) {
      ref.current.logged = true;
      latestRef4.current({
        bundleId: bundleId,
        marketplace: marketplace,
        status: status,
        durationMs: Date.now() - ref.current.startMs,
      });
    }
  }, [bundleId, marketplace, status, latestRef4]);
  if (!resolvedBundle && (isLoading || isLoading2))
    return (
      <PluginDetailContainer>
        <LoadingPlaceholder noun="bundle" />
      </PluginDetailContainer>
    );
  if (error && !resolvedBundle)
    return (
      <PluginDetailContainer>
        <div className="mt-4 p-3 bg-error/10 border border-error/20 text-error rounded-md">
          {error}
        </div>
      </PluginDetailContainer>
    );
  if (!resolvedBundle)
    return (
      <PluginDetailContainer>
        <CustomizationNotFound noun="bundle" id={bundleId} />
      </PluginDetailContainer>
    );
  name = resolvedBundle.displayName || resolvedBundle.id;
  var isLoadingInstalled = isLoading2 || isLoading3,
    {
      installedBundlePlugin: installedBundlePlugin,
      bundleInstallDir: bundleInstallDir,
      isSubscribed: isSubscribed,
      bundleDisabled: bundleDisabled,
      allInstalled: allInstalled,
      remainingCount: remainingCount,
      isBusy: isBusy,
    } = resolveBundleInstallState(resolvedBundle, installedPlugins, installedSkills, processingIds),
    bundlePendingAction = pendingAction(resolvedBundle.id),
    displayError = mutationError ?? error,
    showSubscribedActions =
      bundlePendingAction === "remove" || (!bundlePendingAction && isSubscribed),
    disabled = isLoadingInstalled || isBusy || !!bundlePendingAction,
    memberCautions = isLoadingInstalled
      ? []
      : getBundleMemberCautions(resolvedBundle, installedPlugins, installedSkills, processingIds),
    bundleMessages = {
      summary: isSubscribed
        ? `${formatPluginCount(resolvedBundle.memberCount)}. Disabling or removing the bundle applies only to the ones it installed.`
        : isLoadingInstalled
          ? "\u00a0"
          : formatBundleInstallSummary({
              memberCount: resolvedBundle.memberCount,
              remainingCount: remainingCount,
              allInstalled: allInstalled,
            }),
      cautionMessage: formatBundleCautionMessage(memberCautions),
    },
    { summary: summary, cautionMessage: cautionMessage } =
      bundlePendingAction === "install" ? frozenBundleMessages : bundleMessages;
  return (
    <PluginDetailContainer>
      {displayError && (
        <div
          role="alert"
          className="mb-3 p-3 bg-error/10 border border-error/20 text-error rounded-md"
        >
          {displayError}
        </div>
      )}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <MarketplaceBundleIcon logo={resolvedBundle.logo} name={name} />
            <div className="flex items-center gap-2 min-w-0">
              <h1 className="text-xl font-medium tracking-tight leading-tight text-foreground truncate min-w-0">
                {name}
              </h1>
              {isSubscribed && bundleDisabled && <TagPill variant="muted">Disabled</TagPill>}
              {isBundleUnavailable && <BundleUnavailableNote />}
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {isGoogleInternal && !isBundleUnavailable && (
              <PluginShareButton
                link={buildBundleShareUrl(resolvedBundle)}
                onCopy={() => {
                  logShare(resolvedBundle.id, resolvedBundle.marketplace);
                }}
              />
            )}
            {showSubscribedActions && installedBundlePlugin ? (
              <>
                {bundleDisabled && !installedBundlePlugin.forceDisabled && (
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={disabled}
                    onClick={() => {
                      requestTogglePlugin(installedBundlePlugin, true);
                    }}
                  >
                    Enable
                  </Button>
                )}
                <CustomizationActionsMenu
                  name={name}
                  pluginDisabled={bundleDisabled}
                  onToggle={
                    installedBundlePlugin.forceDisabled
                      ? undefined
                      : (enabled) => {
                          requestTogglePlugin(installedBundlePlugin, enabled);
                        }
                  }
                  canUninstall
                  onUninstall={() => {
                    removeAll(resolvedBundle);
                  }}
                  uninstallLabel="Remove bundle"
                  disabled={disabled}
                  busyLabel={bundlePendingAction === "remove" ? "Removing..." : undefined}
                  triggerSize="icon-lg"
                />
              </>
            ) : (
              <Button
                variant={bundlePendingAction === "install" ? "secondary" : "primary"}
                size="sm"
                disabled={disabled || (remainingCount === 0 && !allInstalled)}
                className={bundlePendingAction === "install" ? "disabled:opacity-100" : undefined}
                onClick={() => {
                  setFrozenBundleMessages(bundleMessages);
                  installAll(resolvedBundle);
                }}
                aria-label={
                  isLoadingInstalled || bundlePendingAction ? undefined : `Add bundle ${name}`
                }
              >
                {isLoadingInstalled
                  ? "Loading..."
                  : bundlePendingAction === "install"
                    ? "Adding..."
                    : "Add bundle"}
              </Button>
            )}
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed m-0">
          {resolvedBundle.description || "No description available."}
        </p>
      </div>
      {cautionMessage && (
        <div className="mt-8">
          <StatusBanner
            tone="warning"
            testId="bundle-source-caution-banner"
            message={cautionMessage}
          />
        </div>
      )}
      <section aria-label="What's in this bundle" className="mt-12 flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-semibold text-foreground m-0">{"What's in this bundle"}</h2>
          <p className="text-sm text-muted-foreground m-0">{summary}</p>
        </div>
        {resolvedBundle.members.length === 0 ? (
          <div className="text-muted-foreground py-6">This bundle has no plugins yet.</div>
        ) : (
          <div className="-mx-3 flex flex-col gap-1">
            {resolvedBundle.members.map((catalogEntry, name) => {
              var customizationInstallState = resolveCustomizationInstallState(
                catalogEntry,
                installedPlugins,
                installedSkills,
                processingIds
              );
              if (!customizationInstallState.id) return null;
              var installedPlugin = customizationInstallState.installedPlugin,
                analyticsTarget = {
                  id: customizationInstallState.id,
                  marketplace: catalogEntry.marketplace,
                  kind: customizationInstallState.isSkill ? "skill" : "plugin",
                  surface: "card",
                  placement: {
                    origin: "shelf",
                    position: name,
                    shelfId: `bundle:${resolvedBundle.id}`,
                  },
                };
              name = catalogEntry.displayName || customizationInstallState.id;
              var marketplaceItemRoute = buildMarketplaceItemRoute(catalogEntry, installedPlugin),
                isMemberLoading = customizationInstallState.isSkill ? isLoading3 : isLoading2,
                installed =
                  customizationInstallState.installed &&
                  !customizationInstallState.isSkill &&
                  (installedPlugin?.installedFrom?.bundleIds.length ?? 0) === 0,
                handleUninstallMember = () => {
                  if (customizationInstallState.installDir) {
                    var id = customizationInstallState.id;
                    setRemovingIds((prev) => new Set(prev).add(id));
                    (customizationInstallState.isSkill
                      ? uninstallSkill(customizationInstallState.installDir)
                      : uninstallPlugin(customizationInstallState.installDir)
                    ).finally(() => {
                      setRemovingIds((prev) => {
                        prev = new Set(prev);
                        prev.delete(id);
                        return prev;
                      });
                    });
                  }
                };
              return (
                <CustomizationCard
                  key={customizationInstallState.id}
                  name={name}
                  description={catalogEntry.description}
                  logo={catalogEntry.logo}
                  userCount={customizationInstallState.isSkill ? undefined : catalogEntry.userCount}
                  to={marketplaceItemRoute.to}
                  params={marketplaceItemRoute.params}
                  search={marketplaceItemRoute.search}
                  onClick={() => {
                    logDetailOpen(analyticsTarget, customizationInstallState.installed);
                  }}
                  badge={
                    customizationInstallState.isSkill ||
                    customizationInstallState.installedPlugin?.disabled ? (
                      <>
                        {customizationInstallState.isSkill && (
                          <TagPill variant="muted">Skill</TagPill>
                        )}
                        {customizationInstallState.installedPlugin?.disabled && (
                          <TagPill variant="muted">Disabled</TagPill>
                        )}
                      </>
                    ) : undefined
                  }
                  action={
                    isMemberLoading ? (
                      <ActionSkeleton />
                    ) : customizationInstallState.installed ? (
                      <div className="flex items-center gap-0.5">
                        {installed && <BundleInstalledSeparatelyNote />}
                        <CustomizationActionsMenu
                          name={name}
                          sources={
                            customizationInstallState.inclusionSources.length > 0
                              ? customizationInstallState.inclusionSources
                              : customizationInstallState.isBuiltin
                                ? [
                                    {
                                      category: cortexPb.DiscoveryCategory.BUILTIN,
                                      source: customizationInstallState.installedPlugin?.path ?? "",
                                    },
                                  ]
                                : undefined
                          }
                          pluginDisabled={
                            customizationInstallState.installedPlugin
                              ? customizationInstallState.installedPlugin.disabled
                              : undefined
                          }
                          onToggle={
                            installedPlugin
                              ? (enabled) => {
                                  requestTogglePlugin(installedPlugin, enabled);
                                }
                              : undefined
                          }
                          canUninstall={customizationInstallState.canUninstall}
                          onUninstall={() => {
                            logUninstall(analyticsTarget);
                            handleUninstallMember();
                          }}
                          disabled={customizationInstallState.processing}
                          busyLabel={
                            customizationInstallState.processing &&
                            removingIds.has(customizationInstallState.id)
                              ? "Removing..."
                              : undefined
                          }
                        />
                      </div>
                    ) : (
                      <InstallActionButton
                        processing={customizationInstallState.processing}
                        name={name}
                        onInstall={() => {
                          if (
                            bundleInstallDir &&
                            !customizationInstallState.isSkill &&
                            installedBundlePlugin?.bundleMembers.includes(
                              customizationInstallState.id
                            )
                          ) {
                            logInstall(analyticsTarget);
                            (async () => {
                              let includeResult = await includeBundleMember(
                                bundleInstallDir,
                                customizationInstallState.id
                              );
                              if (includeResult.success && includeResult.installDir) {
                                await reviewInstalledPlugins?.([includeResult.installDir]);
                              }
                            })();
                          } else {
                            requestInstallPlugin(customizationInstallState.id, {
                              bundleId: resolvedBundle.id,
                              catalogEntry: catalogEntry,
                              onInstallStart: () => {
                                logInstall(analyticsTarget);
                              },
                            });
                          }
                        }}
                      />
                    )
                  }
                />
              );
            })}
          </div>
        )}
      </section>
      <PluginDetailFooter catalogEntry={catalogEntry} />
      <PluginReviewModals flow={flow} />
    </PluginDetailContainer>
  );
}
export function __initModule() {
  ProjectSelectorItem = React.memo(function ({
    id: id,
    isSelected: isSelected,
    onSelect: onSelect,
    projectManagementService: projectManagementService,
    openSettings: openSettings,
  }) {
    projectManagementService = projectManagementService.getProjectStateProvider(id);
    projectManagementService = useStoreState(projectManagementService);
    var name2 =
        isRemoteAicodeProject(projectManagementService) ||
        isRemoteEnterpriseProject(projectManagementService) ||
        projectManagementService?.project?.backendType === 2
          ? "cloud"
          : "folder",
      name = projectManagementService?.project?.name ?? id,
      projectBadge = useProjectBadge(projectManagementService?.project);
    return (
      <DropdownMenuItem
        data-testid="project-selector-item"
        data-project-name={name}
        selected={isSelected}
        className="group/projectitem min-w-0"
        action={
          projectManagementService?.project?.isWorkspaceOnly ||
          isRemoteEnterpriseProject(projectManagementService)
            ? undefined
            : {
                icon: <SymbolIcon name="settings" size={14} />,
                label: "Project Settings",
                position: "right",
                showOnHover: true,
                testId: "project-selector-item-settings",
                onClick: () => {
                  openSettings({
                    targetProjectId: id,
                  });
                },
              }
        }
        onClick={() => {
          onSelect(id);
        }}
      >
        <span data-icon="" className="relative inline-flex shrink-0">
          {React.createElement(SymbolIcon, {
            name: name2,
            size: 16,
            className: "shrink-0 w-4 h-4",
            ["data-project-icon"]: name2,
          })}
          {projectBadge &&
            React.createElement(IconCornerBadge, {
              icon: projectBadge.icon,
              "data-testid": "project-selector-item-badge",
              ["data-badge-icon"]: projectBadge.icon,
            })}
        </span>
        <span
          className="truncate flex-1 min-w-0"
          title={projectBadge ? `${name} (${projectBadge.tooltip})` : name}
        >
          {name}
        </span>
      </DropdownMenuItem>
    );
  });
  InputProjectSelector = ({
    menuSide = "bottom",
    afterProjectContent: afterProjectContent,
    locationAtEnd = false,
  } = {}) => {
    var sidebarDropdownEntrypoints = useFeatureManager(),
      projectManagementService = useProjectManagementService();
    sidebarDropdownEntrypoints =
      sidebarDropdownEntrypoints.get("projectsCustomizations")?.sidebarDropdownEntrypoints;
    return (
      <div
        className={joinClassNames("no-focus-agent-input", locationAtEnd && "flex-1 min-w-0 flex")}
      >
        <ProjectAndLocationSelector
          projectManagementService={projectManagementService}
          sidebarDropdownEntrypoints={sidebarDropdownEntrypoints}
          menuSide={menuSide}
          afterProjectContent={afterProjectContent}
          locationAtEnd={locationAtEnd}
        />
      </div>
    );
  };
  AttachedContextPills = ({ cascadeId: cascadeId }) => {
    var dispatch = useDispatch(),
      selector = useSelector((state) => selectAttachedContext(state, cascadeId));
    return (
      <>
        {Object.entries(selector).flatMap(([sourceKey, contextBlock]) =>
          mapAttachedContextToScopeItems({
            [sourceKey]: contextBlock,
          }).map((item, index) => (
            <span
              key={`${sourceKey}\u0000${index}`}
              className="group relative inline-flex"
              data-testid="attached-context-pill"
            >
              <ContextScopeItemPill item={item} openUri={openUri} wrapInline={false} />
              <button
                onClick={() => {
                  if (cascadeId) {
                    dispatch(
                      removeAttachedContextBlock({
                        cascadeId: cascadeId,
                        sourceKey: sourceKey,
                        index: index,
                      })
                    );
                  }
                }}
                className="absolute -right-1 -top-1 rounded-full bg-muted p-0.5 hover:bg-secondary can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity"
                type="button"
                aria-label={`Remove context from ${contextBlock.label}`}
                data-testid="attached-context-pill-remove"
              >
                <SymbolIcon name="close" className="h-3 w-3 text-secondary-foreground" />
              </button>
            </span>
          ))
        )}
      </>
    );
  };
  useAgentEnvironmentState = ({
    workspaceUri: workspaceUri,
    checkIsGitRepo: checkIsGitRepo,
    isGoogleInternal: isGoogleInternal,
    savedEnvironment: savedEnvironment,
    onEnvironmentChange: onEnvironmentChange,
    isPendingNewWorkspace: isPendingNewWorkspace,
  }) => {
    var [localEnvironment, setLocalEnvironment] = React.useState(null),
      selectedEnvironment = useIsTrajectoryEmpty();
    savedEnvironment =
      localEnvironment ??
      (savedEnvironment !== undefined && savedEnvironment !== 0 ? savedEnvironment : 1);
    var workspaces = useBuildBindings()?.workspaces,
      isCitcWorkspace =
        isGoogleInternal &&
        !!workspaces?.isGoogle3WorkspaceUri(workspaceUri ? workspaceUri : undefined),
      [isGitRepo, setIsGitRepo] = React.useState(workspaceUri ? undefined : false);
    React.useEffect(() => {
      if (workspaceUri) {
        var cancelled = false;
        setIsGitRepo(undefined);
        (async () => {
          try {
            let isRepo = await checkIsGitRepo(workspaceUri);
            if (!cancelled) {
              setIsGitRepo(isRepo);
            }
          } catch {
            undefined;
            if (!cancelled) {
              setIsGitRepo(undefined);
            }
          }
        })();
        return () => {
          cancelled = true;
        };
      }
      setIsGitRepo(false);
    }, [workspaceUri, checkIsGitRepo]);
    isGoogleInternal = React.useMemo(
      () =>
        getAvailableEnvironmentTypes({
          isGitRepo: isGitRepo,
          isCitcWorkspace: isCitcWorkspace,
          isPendingNewWorkspace: isPendingNewWorkspace,
        }),
      [isGitRepo, isCitcWorkspace, isPendingNewWorkspace]
    );
    selectedEnvironment = selectedEnvironment
      ? isGoogleInternal.includes(savedEnvironment)
        ? savedEnvironment
        : isGoogleInternal[0]
      : 1;
    isGoogleInternal = React.useCallback(
      (environment) => {
        setLocalEnvironment(environment);
        onEnvironmentChange?.(environment);
      },
      [onEnvironmentChange]
    );
    return {
      selectedEnvironment: selectedEnvironment,
      setSelectedEnvironment: isGoogleInternal,
      isGitRepo: isGitRepo,
      isCitcWorkspace: isCitcWorkspace,
    };
  };
  AgentInputBanner = React.forwardRef(
    (
      {
        icon: icon,
        message: message,
        actions: actions,
        onDismiss: onDismiss,
        dismissAriaLabel = "Dismiss",
        truncate = false,
        children: children,
        className: className,
        ...restProps
      },
      ref
    ) => {
      message = message ?? children;
      return (
        <div
          ref={ref}
          className={joinClassNames(
            "flex items-start gap-2 py-1.5 pl-3 pr-2 rounded-2xl border bg-card shadow-md animate-in fade-in duration-200",
            className
          )}
          {...restProps}
        >
          {icon && <span className="shrink-0 flex items-center mt-1">{icon}</span>}
          {message && (
            <div
              className={joinClassNames("min-w-0 flex-1 text-foreground", truncate && "truncate")}
              title={truncate && typeof message === "string" ? message : undefined}
            >
              {message}
            </div>
          )}
          {(actions || onDismiss) && (
            <div className="flex items-center gap-1 shrink-0">
              {actions}
              {onDismiss && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={onDismiss}
                  aria-label={dismissAriaLabel}
                >
                  <SymbolIcon name="close" size={16} />
                </Button>
              )}
            </div>
          )}
        </div>
      );
    }
  );
  AgentInputBanner.displayName = "AgentInputBanner";
  AgentInputCard = React.forwardRef(
    (
      {
        title: title,
        titleIcon: titleIcon,
        headerActions: headerActions,
        footerActions: footerActions,
        children: children,
        className: className,
        ...restProps
      },
      ref
    ) => (
      <div
        ref={ref}
        className={joinClassNames(
          "flex flex-col p-2.5 pl-3 rounded-2xl border bg-card max-h-[300px] overflow-y-auto shadow-md",
          className
        )}
        {...restProps}
      >
        {(title || titleIcon || headerActions) && (
          <div className="flex items-center justify-between gap-2">
            {title || titleIcon ? (
              <div className="flex items-center gap-1.5 select-none overflow-hidden text-ellipsis whitespace-nowrap text-sm text-secondary-foreground font-medium min-w-0">
                {titleIcon && <span className="shrink-0 flex items-center">{titleIcon}</span>}
                {typeof title === "string" ? (
                  <span className="overflow-hidden text-ellipsis">{title}</span>
                ) : (
                  title
                )}
              </div>
            ) : (
              <div />
            )}
            {headerActions && (
              <div className="flex items-center gap-1 shrink-0">{headerActions}</div>
            )}
          </div>
        )}
        {children && <div className="text-foreground">{children}</div>}
        {footerActions && (
          <div className="flex flex-row items-center justify-end gap-2 w-full pt-1">
            {footerActions}
          </div>
        )}
      </div>
    )
  );
  AgentInputCard.displayName = "AgentInputCard";
  BEST_OF_N_OPT_OUT_REASONS = [
    {
      label: "Too many surveys",
      title: "The current trigger rate is too high.",
    },
    {
      label: "Prompt too simple",
      title: "This prompt is straightforward and does not need alternative comparisons.",
    },
    {
      label: "Not suitable for Best-of-N",
      title: "This request is not well-suited for parallel Best-of-N generation.",
    },
    {
      label: "In a rush",
      title: "I prefer an immediate single response to prioritize productivity right now.",
    },
  ];
  BestOfNAutoTriggerBanner = ({
    targetN: targetN,
    bannerText: bannerText,
    onAccept: onAccept,
    onReject: onReject,
  }) => (
    <div
      data-testid="battle-auto-trigger-banner"
      className="relative flex flex-col p-px rounded-2xl bg-card-border w-full mb-2 animate-in fade-in duration-200 shadow-lg"
    >
      <div className="relative flex flex-col gap-0 p-1.5 rounded-[calc(theme(borderRadius.2xl)-1px)] bg-card">
        <div className="flex justify-between items-start px-1 py-1">
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-foreground">
              {bannerText ||
                `Compare responses from ${targetN} models side-by-side to find the best result.`}
            </span>
          </div>
          <button
            onClick={onReject}
            className="w-5 h-5 flex items-center justify-center rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <SymbolIcon name="close" size={16} />
          </button>
        </div>
        <div className="flex items-center justify-end gap-1.5 p-1">
          <button
            onClick={onReject}
            className="flex items-center gap-1.5 px-2.5 h-7 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted font-normal cursor-pointer"
          >
            Skip
          </button>
          <button
            onClick={onAccept}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 h-7 text-sm font-medium text-white hover:opacity-90 cursor-pointer"
          >
            Start Best-of-{targetN}
          </button>
        </div>
      </div>
    </div>
  );
  BestOfNOptOutFeedbackCard = ({ onFeedback: onFeedback }) => {
    var [selectedReasons, setSelectedReasons] = React.useState([]),
      [value, setValue] = React.useState(""),
      [checked, handleChange] = React.useState(false),
      toggleReason = (label) => {
        setSelectedReasons((prev) =>
          prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
        );
      },
      disabled = selectedReasons.length === 0 && !value.trim();
    return (
      <AgentInputCard
        title="Why are you opting out of auto-triggered Best-of-N?"
        titleIcon={<SymbolIcon name="feedback" size={12} className="text-warning" />}
        headerActions={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Dismiss"
            onClick={() => {
              onFeedback("Dismissed", checked);
            }}
          >
            <SymbolIcon name="close" size={16} />
          </Button>
        }
        footerActions={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                onFeedback("Skipped", checked);
              }}
            >
              Skip
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={disabled}
              onClick={() => {
                var feedbackReason = [
                  ...selectedReasons,
                  ...(value.trim() ? [value.trim()] : []),
                ].join(", ");
                onFeedback(feedbackReason || "Rejected", checked);
              }}
            >
              Submit
            </Button>
          </>
        }
      >
        <div className="relative flex flex-col py-1.5">
          <div className="flex flex-wrap gap-1.5 py-1">
            {BEST_OF_N_OPT_OUT_REASONS.map(({ label: label, title: title }) => {
              var isSelected = selectedReasons.includes(label);
              return (
                <button
                  key={label}
                  type="button"
                  title={title}
                  onClick={() => toggleReason(label)}
                  aria-pressed={isSelected}
                  className={joinClassNames(
                    "px-2.5 py-1 text-sm rounded-full border transition-colors cursor-pointer font-medium",
                    isSelected
                      ? "bg-primary text-white border-primary"
                      : "bg-card text-foreground border-border hover:bg-secondary"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <div className="py-1">
            <textarea
              value={value}
              onChange={(event) => setValue(event.target.value)}
              className="w-full p-2 rounded-md bg-background text-foreground border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none text-sm"
              rows={3}
              placeholder="(Optional) Tell us more or type your reason..."
              aria-label="Reason for opting out"
            />
          </div>
          <Checkbox
            checked={checked}
            onChange={handleChange}
            label="Don't show this for 2 days"
            className={"text-sm !text-muted-foreground [&>div>div]:size-3.5"}
          />
        </div>
      </AgentInputCard>
    );
  };
  BestOfNRecommendationBanner = ({ onEnable: onEnable, onDismiss: onDismiss }) => (
    <AgentInputBanner
      data-testid="best-of-n-recommendation-banner"
      icon={<SymbolIcon name="lightbulb" size={14} />}
      message={
        <span>
          {"Tip: Complex tasks get better results with multiple responses."}{" "}
          <Button variant="link" size="custom" onClick={onEnable}>
            Enable Best-of-2
          </Button>
        </span>
      }
      onDismiss={onDismiss}
    />
  );
  CommandHookWarningModal = React.memo(
    ({
      isOpen: isOpen,
      onClose: onClose,
      onProceedAnyway: onProceedAnyway,
      onCheckAgain: onCheckAgain,
      isChecking: isChecking,
      title: title,
      message: message,
      checkError: checkError,
      showActionButtons: showActionButtons,
    }) => (
      <Modal isOpen={isOpen} onClose={isChecking ? () => {} : onClose} title={title}>
        <div className="text-foreground" data-testid="command-hook-warning">
          {message}
          {checkError && (
            <div
              className="mt-3 text-sm text-destructive bg-destructive/10 p-2 rounded"
              data-testid="command-hook-warning-check-error"
            >
              {checkError}
            </div>
          )}
          {showActionButtons && (
            <div className="mt-6 flex justify-end gap-2 border-t border-border pt-3">
              <Button size="md" variant="secondary" onClick={onProceedAnyway} disabled={isChecking}>
                Proceed Anyway
              </Button>
              <Button
                size="md"
                variant="primary"
                onClick={onCheckAgain}
                disabled={isChecking}
                data-testid="command-hook-warning-check-again"
              >
                {isChecking ? "Checking..." : "Check again"}
              </Button>
            </div>
          )}
        </div>
      </Modal>
    )
  );
  EMPTY_CONNECTOR_SET = new Set();
  disabledConnectorsByConvo = new Map();
  connectorStoreListeners = new Set();
  UPPERCASE_ACRONYMS = new Set("mcp api ui sql ai gcp f1".split(" "));
  mentionComponent = React.forwardRef((className, ref) => {
    var data = className.data;
    className = className.className;
    var openConversation = useConversationId(),
      artifactsDir = useActiveCascadeId();
    artifactsDir = openConversation ?? artifactsDir;
    openConversation = useOpenConversationLink(artifactsDir);
    var openLink = useOpenLink(artifactsDir);
    artifactsDir = useArtifactsDir(artifactsDir);
    var item = React.useMemo(() => {
        if (data?.data)
          try {
            return fromJsonString(codeiumCommonPb.ContextScopeItemSchema, data.data.toString());
          } catch (error) {
            console.error("Failed to parse ContextScopeItem:", error);
          }
      }, [data?.data]),
      loading = data?.resolving?.toString() === "true",
      context = React.useContext(BrowserPaneContext),
      value = React.useMemo(
        () => ({
          ...context,
          linkWrapper: context.linkWrapper ?? LinkWrapper,
        }),
        [context]
      );
    return (
      <BrowserPaneContext.Provider value={value}>
        <bdi
          ref={ref}
          onDragStartCapture={(event) => {
            event.preventDefault();
          }}
        >
          <ContextScopeItemPill
            className={className}
            item={item}
            openUri={(uri, event, options) => {
              openLink(uri, {
                isDirectory: item?.scopeItem?.case === "directory",
                event: event,
                target: options?.target,
                useExternalBrowser: !!options?.useExternalBrowser,
              });
            }}
            artifactsDir={artifactsDir}
            openWorkflow={(workflowUri) => void openLink(workflowUri)}
            openConversation={openConversation}
            loading={loading}
          />
        </bdi>
      </BrowserPaneContext.Provider>
    );
  });
  sinkValue[" "] = function () {};
  ArtifactMentionOption = class extends ContextScopeMenuOption {
    constructor(name) {
      super(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "file",
            value: {
              absoluteUri: name.sourceUri,
            },
          },
        })
      );
      this.ari = name;
      name = getArtifactIconName(parseUri(name.sourceUri));
      this.icon = <SymbolIcon name={name} className="opacity-50 w-4 h-4 stroke-[1.5]" />;
    }
    getRenderInfo() {
      return {
        label: this.ari.displayName,
        icon: this.icon,
      };
    }
    JSC$11344_getUri() {
      return this.ari.sourceUri;
    }
  };
  Ha([memoize], ArtifactMentionOption.prototype, "getRenderInfo", null);
  ContextScopeMentionOption = class extends ContextScopeMenuOption {
    constructor(item, icon, folderUris = []) {
      super(item);
      this.icon = icon;
      this.folderUris = folderUris;
    }
    JSC$11344_getUri() {
      return getScopeItemAbsoluteUri(this.item);
    }
    getRenderInfo() {
      var label = this.item.scopeItem,
        uri = this.JSC$11344_getUri();
      uri = uri ? parseUri2(uri) : undefined;
      label =
        label.case === "codeContext"
          ? label.value.nodeName
          : uri
            ? basename2(uri)
            : (label.case ?? "Unknown");
      var description = undefined;
      if (uri) {
        a: {
          uri = dirname(uri);
          if (
            (description =
              this.item.scopeItem.case === "file" ? this.item.scopeItem.value : undefined) &&
            description.workspaceUrisToRelativePaths
          )
            for (var relPath of this.folderUris) {
              var relDir = description.workspaceUrisToRelativePaths[relPath];
              if (relDir && (relDir = pathDirname2(relDir))) {
                var text = relDir;
                break a;
              }
            }
          for (var folderUri of this.folderUris) {
            relPath = relativePath(parseUri2(folderUri), uri);
            if (relPath !== undefined && (!text || relPath.length < text.length)) text = relPath;
          }
          if (!text || text.startsWith("..")) {
            text = uri.fsPath;
            folderUri = text.indexOf("/google3/");
            text = folderUri !== -1 ? text.substring(folderUri + 1) : text;
          }
        }
        description = {
          text: text,
          rtl: true,
        };
      }
      return {
        label: label,
        icon: this.icon,
        description: description,
      };
    }
  };
  Ha([memoize], ContextScopeMentionOption.prototype, "JSC$11344_getUri", null);
  Ha([memoize], ContextScopeMentionOption.prototype, "getRenderInfo", null);
  RelevantContextOptionsContext = React.createContext({
    synthesizedRelevantOptions: [],
  });
  fsMentionTriggers = {
    [0]: "file",
    [1]: "directory",
  };
  fsMentionDescriptions = {
    [0]: "Search workspace files",
    [1]: "Search workspace folders",
  };
  FileSystemMentionCategory = class extends CategoryMentionOption {
    constructor(type, fastResults, slowResults, folderUris, emitResults) {
      super(
        create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem:
            type === 0
              ? {
                  case: "file",
                  value: {},
                }
              : {
                  case: "directory",
                  value: {},
                },
        })
      );
      this.type = type;
      this.fastResults = fastResults;
      this.slowResults = slowResults;
      this.folderUris = folderUris;
      this.emitResults = emitResults;
      this.recordError = undefined;
      this.useCache = false;
      this.handleResults = (searchResult) => {
        searchResult =
          searchResult.case === 0
            ? create(codeiumCommonPb.ContextScopeItemSchema, {
                scopeItem: {
                  case: "file",
                  value: {
                    absoluteUri: searchResult.value.absoluteUri,
                    workspaceUrisToRelativePaths: searchResult.value.workspaceUrisToRelativePaths,
                  },
                },
              })
            : create(codeiumCommonPb.ContextScopeItemSchema, {
                scopeItem: {
                  case: "directory",
                  value: {
                    absoluteUri: searchResult.value.absoluteUri,
                    workspaceUrisToRelativePaths: searchResult.value.workspaceUrisToRelativePaths,
                    numFiles: searchResult.value.numFiles,
                  },
                },
              });
        return new ContextScopeOption(searchResult, this.folderUris);
      };
      this.trigger = fsMentionTriggers[this.type];
    }
    getRenderInfo() {
      var label = this.type === 0 ? "Files" : "Directories",
        icon =
          this.type === 0 ? (
            <SymbolIcon name="description" size={14} />
          ) : (
            <SymbolIcon name="folder" size={14} />
          );
      return {
        label: label,
        icon: icon,
        description: {
          text: fsMentionDescriptions[this.type],
        },
      };
    }
    async fetchOptions(query = "") {
      var fastOptions = identity;
      let fastResults = fastOptions(await this.fastResults);
      fastOptions = [];
      let set = new Set();
      for (let fastResult of fastResults) {
        if (fastResult.case !== this.type) continue;
        let option = this.handleResults(fastResult),
          mentionOptionKey = getMentionOptionKey(option);
        if (mentionOptionKey !== undefined) {
          if (set.has(mentionOptionKey)) continue;
          set.add(mentionOptionKey);
        }
        fastOptions.push(option);
      }
      let set2 = new Set();
      for (let filteredOption of this.filterOptions(fastOptions, query)) {
        let mentionOptionKey = getMentionOptionKey(filteredOption);
        if (mentionOptionKey !== undefined) {
          set2.add(mentionOptionKey);
        }
      }
      (async () => {
        try {
          let slowResults = await this.slowResults;
          await Promise.resolve();
          let slowOptions = [];
          for (let slowResult of slowResults) {
            if (slowResult.case !== this.type) continue;
            let slowOption = this.handleResults(slowResult),
              mentionOptionKey = getMentionOptionKey(slowOption);
            if (mentionOptionKey !== undefined) {
              if (set2.has(mentionOptionKey)) continue;
              set2.add(mentionOptionKey);
            }
            slowOptions.push(slowOption);
          }
          this.emitResults(slowOptions);
        } catch (error) {
          undefined;
          this.recordError?.(uiErrorIds.MENTION_QUERY_FAILED, error);
        }
      })();
      return fastOptions;
    }
  };
  useMentionOptionsProvider = (categories = []) => {
    var workspaceFileSearch = useWorkspaceFileSearch(),
      statWorkspacePaths = useStatWorkspacePaths(),
      activeCascadeId = useActiveCascadeId(),
      searchWorkspaceUris = useSearchWorkspaceUris(),
      primaryWorkspaceUri = useWorkspaceUris(activeCascadeId)[0],
      singletonOrEmptyArray = useSingletonOrEmptyArray(primaryWorkspaceUri),
      synthesizedRelevantOptions = React.useContext(
        RelevantContextOptionsContext
      ).synthesizedRelevantOptions,
      featureManager = useFeatureManager(),
      searchWorkspaceFiles = React.useMemo(
        () => (query, types) => {
          var workspaceUris = searchWorkspaceUris();
          return workspaceFileSearch(query, workspaceUris, types);
        },
        [workspaceFileSearch, searchWorkspaceUris]
      ),
      statPaths = React.useMemo(
        () => (query) => {
          var workspaceUris = searchWorkspaceUris();
          return statWorkspacePaths(query, workspaceUris);
        },
        [statWorkspacePaths, searchWorkspaceUris]
      ),
      toMentionOptions = React.useCallback(
        (results) =>
          results.map(convertFileOrDirToScopeItem).map((item) => {
            var uri = getScopeItemAbsoluteUri(item),
              isDirectory =
                item.scopeItem.case === "directory"
                  ? true
                  : item.scopeItem.case === "file"
                    ? false
                    : null;
            return new ContextScopeMentionOption(
              item,
              uri ? (
                <FileThemeIcon uri={uri} isDirectory={isDirectory} />
              ) : (
                <SymbolIcon name="draft" />
              ),
              singletonOrEmptyArray
            );
          }),
        [singletonOrEmptyArray]
      ),
      getAgentState = useGetAgentState(),
      [cache, setCache] = React.useState({});
    React.useEffect(() => {
      setCache({});
    }, [primaryWorkspaceUri]);
    return React.useMemo(() => {
      var lastHasUnfilteredInlineItems = false,
        lastHasInlineItems = false;
      return new (class {
        constructor() {
          this.emitter = new Emitter3();
          this.onDidQueryResultsUpdate = this.emitter.event;
        }
        async getOptions(request) {
          let emitResults = (additionalResults, options) => {
              this.emitter.fire({
                requestId: request.requestId,
                additionalResults: additionalResults,
                ...options,
              });
            },
            enableFileSystemCategoriesInMentions =
              featureManager.get("inputComponent")?.enableFileSystemCategoriesInMentions ?? false,
            searchTypes = [0, 1];
          var allCategories = hasFsMentionTriggerPrefix(request.query);
          let hasTriggeredCategory = categories.some((item) => item.shouldTrigger(request.query)),
            fileSearchPromise;
          if (
            enableFileSystemCategoriesInMentions &&
            request.query.length > 0 &&
            !hasTriggeredCategory
          ) {
            let searchQuery = request.query;
            if (allCategories) {
              searchQuery = stripFsMentionTriggerPrefix(request.query);
            }
            fileSearchPromise = searchWorkspaceFiles(searchQuery, searchTypes);
          }
          let relevantFsResults = enableFileSystemCategoriesInMentions
              ? synthesizedRelevantOptions.flatMap((item) => {
                  item = item.item.scopeItem;
                  return item.case === "file"
                    ? [
                        {
                          case: 0,
                          value: {
                            absoluteUri: item.value.absoluteUri ?? "",
                            workspaceUrisToRelativePaths:
                              item.value.workspaceUrisToRelativePaths ?? {},
                          },
                        },
                      ]
                    : item.case === "directory"
                      ? [
                          {
                            case: 1,
                            value: {
                              absoluteUri: item.value.absoluteUri ?? "",
                              workspaceUrisToRelativePaths:
                                item.value.workspaceUrisToRelativePaths ?? {},
                              numFiles: item.value.numFiles ?? 0,
                            },
                          },
                        ]
                      : [];
                })
              : [],
            fsCategories = enableFileSystemCategoriesInMentions
              ? [
                  new FileSystemMentionCategory(
                    0,
                    Promise.resolve(relevantFsResults),
                    fileSearchPromise ?? Promise.resolve([]),
                    singletonOrEmptyArray,
                    emitResults
                  ),
                  new FileSystemMentionCategory(
                    1,
                    Promise.resolve(relevantFsResults),
                    fileSearchPromise ?? Promise.resolve([]),
                    singletonOrEmptyArray,
                    emitResults
                  ),
                ]
              : [];
          allCategories = enableFileSystemCategoriesInMentions
            ? [...fsCategories, ...categories]
            : categories;
          let triggeredOptions = await queryTriggeredMentionCategory(
            request.query,
            allCategories,
            emitResults
          );
          if (triggeredOptions !== null) return triggeredOptions;
          let { inlineItems: inlineItems, hasUnfilteredInlineItems: hasUnfilteredInlineItems } =
            await queryInlineMentionItems(allCategories, request.query, cache);
          lastHasUnfilteredInlineItems = hasUnfilteredInlineItems;
          lastHasInlineItems = inlineItems.length > 0;
          let nonInlineCategories = allCategories.filter((item) => !item.showItemsInline);
          nonInlineCategories.forEach((item) => {
            item.sectionHeader = undefined;
          });
          if (request.query.length === 0) {
            if (nonInlineCategories.length > 0 && inlineItems.length > 0)
              nonInlineCategories[0].sectionHeader = "Browse";
            return [...nonInlineCategories, ...inlineItems];
          }
          let visibleCategories = nonInlineCategories.filter((item) =>
            item.shouldShow(request.query)
          );
          if (visibleCategories.length > 0 && inlineItems.length > 0) {
            visibleCategories[0].sectionHeader = "Browse";
          }
          let statPathsPromise = statPaths(request.query),
            searchOptionsPromise;
          searchOptionsPromise = enableFileSystemCategoriesInMentions
            ? (fileSearchPromise?.then(toMentionOptions) ?? Promise.resolve([]))
            : searchWorkspaceFiles(request.query, searchTypes).then(toMentionOptions);
          let artifactOptions = (getAgentState(activeCascadeId)?.artifactSnapshots ?? [])
              .map((item) => {
                try {
                  let artifactRef2 = createArtifactRef2(
                    item.artifactAbsoluteUri,
                    primaryWorkspaceUri
                  );
                  return new ArtifactMentionOption(artifactRef2);
                } catch {
                  console.error("Failed to get ARI for artifact:", item);
                  return null;
                }
              })
              .filter((item) => item !== null),
            set = new Set(
              synthesizedRelevantOptions.map((item) => item.JSC$11344_getUri()).filter(Boolean)
            ),
            set2 = new Set(artifactOptions.map((item) => item.JSC$11344_getUri()).filter(Boolean)),
            recentOptions = filterAndSortContextItems(
              synthesizedRelevantOptions,
              request.query,
              cache,
              true
            );
          if (recentOptions.length > 0) {
            recentOptions[0].sectionHeader = "Recently opened";
          }
          let uniqueArtifactOptions = artifactOptions.filter((item) => {
              item = item.JSC$11344_getUri();
              return !item || !set.has(item);
            }),
            filteredArtifactOptions = filterAndSortContextItems(
              uniqueArtifactOptions,
              request.query,
              cache,
              true
            );
          if (filteredArtifactOptions.length > 0) {
            filteredArtifactOptions[0].sectionHeader = "Files";
          }
          let set3 = new Set(),
            currentRecentOptions = recentOptions,
            currentFileOptions = filteredArtifactOptions,
            hasFilesSectionHeader = filteredArtifactOptions.length > 0,
            hasSearchSettled = false,
            didEmitStatReplacement = false;
          searchOptionsPromise.then(() => {
            hasSearchSettled = true;
          });
          let statOptionsPromise = Promise.resolve()
            .then(() => statPathsPromise)
            .then((result) => {
              if (result.length === 0) return [];
              var statOptions = toMentionOptions(result);
              for (let [index, entry] of statOptions.entries()) {
                var statOption = entry;
                let firstRelativePath = Object.values(
                  result[index].value.workspaceUrisToRelativePaths
                )[0];
                filterAndSortContextItems(
                  [statOption],
                  firstRelativePath ?? request.query,
                  cache,
                  true
                );
                if ((statOption = statOption.JSC$11344_getUri())) {
                  set3.add(statOption);
                }
              }
              result = (candidate) => {
                candidate = candidate.JSC$11344_getUri();
                return !candidate || !set3.has(candidate);
              };
              currentRecentOptions = recentOptions.filter(result);
              if (currentRecentOptions.length > 0) {
                currentRecentOptions[0].sectionHeader = "Recently opened";
              }
              result = filteredArtifactOptions.filter(result);
              for (let artifactOption of result) artifactOption.sectionHeader = undefined;
              currentFileOptions = [...statOptions, ...result];
              if (currentFileOptions.length > 0) {
                currentFileOptions[0].sectionHeader = "Files";
                hasFilesSectionHeader = true;
              }
              if (!hasSearchSettled) {
                didEmitStatReplacement = true;
                emitResults(
                  [
                    ...visibleCategories,
                    ...inlineItems,
                    ...currentRecentOptions,
                    ...currentFileOptions,
                  ],
                  {
                    replace: true,
                    settled: false,
                  }
                );
              }
              return statOptions;
            });
          Promise.all([statOptionsPromise, searchOptionsPromise]).then(
            ([statOptions, searchOptions]) => {
              searchOptions = searchOptions.filter((item) => {
                item = item.JSC$11344_getUri();
                return !item || (!set.has(item) && !set2.has(item) && !set3.has(item));
              });
              searchOptions = filterAndSortContextItems(searchOptions, request.query, cache, true);
              if (searchOptions.length > 0 && !hasFilesSectionHeader) {
                searchOptions[0].sectionHeader = "Files";
              }
              if (statOptions.length > 0 && !didEmitStatReplacement) {
                emitResults(
                  [
                    ...visibleCategories,
                    ...inlineItems,
                    ...currentRecentOptions,
                    ...currentFileOptions,
                    ...searchOptions,
                  ],
                  {
                    replace: true,
                  }
                );
              } else {
                emitResults(searchOptions);
              }
            }
          );
          return [
            ...visibleCategories,
            ...inlineItems,
            ...recentOptions,
            ...filteredArtifactOptions,
          ];
        }
        getInstantState(query) {
          var inlineItems = [
              ...((featureManager.get("inputComponent")?.enableFileSystemCategoriesInMentions ??
              false)
                ? [0, 1].map(
                    (item) =>
                      new FileSystemMentionCategory(
                        item,
                        Promise.resolve([]),
                        Promise.resolve([]),
                        singletonOrEmptyArray,
                        () => {}
                      )
                  )
                : []),
              ...categories,
            ],
            visibleCategories = inlineItems.filter((item) => !item.showItemsInline);
          visibleCategories.forEach((item) => {
            item.sectionHeader = undefined;
          });
          visibleCategories = visibleCategories.filter((item) => item.shouldShow(query));
          var trigger = inlineItems.find((item) => item.shouldTrigger(query))?.trigger ?? null;
          inlineItems = inlineItems.filter(
            (item) => item.showItemsInline && item.getInstantItems !== undefined
          );
          inlineItems =
            trigger === null && inlineItems.length > 0
              ? inlineItems.flatMap((item) =>
                  buildInlineMentionOptions(item, item.getInstantItems(), query, cache)
                )
              : undefined;
          var hasInlineItems =
            inlineItems !== undefined
              ? inlineItems.length > 0
              : query.length === 0
                ? lastHasUnfilteredInlineItems
                : lastHasInlineItems;
          if (visibleCategories.length > 0 && hasInlineItems) {
            visibleCategories[0].sectionHeader = "Browse";
          }
          return {
            visibleCategories: visibleCategories,
            inlineItems: inlineItems,
            triggeredCategory: trigger,
          };
        }
      })();
    }, [
      searchWorkspaceFiles,
      statPaths,
      toMentionOptions,
      activeCascadeId,
      primaryWorkspaceUri,
      getAgentState,
      cache,
      categories,
      synthesizedRelevantOptions,
      singletonOrEmptyArray,
      featureManager,
    ]);
  };
  useIsConversationOpenElsewhere = (conversationId) => {
    conversationId = useAgentStateProvider(conversationId);
    return useObservableSelector(conversationId, {
      selector: selectIsOpenElsewhere,
    });
  };
  useOpenElsewhereBanner = (conversationId) => {
    var showBanner = useIsConversationOpenElsewhere(conversationId),
      [dismissedIds, setDismissedIds] = React.useState(() => new Set());
    showBanner = showBanner && conversationId !== undefined && !dismissedIds.has(conversationId);
    var dismiss = React.useCallback(() => {
      if (conversationId !== undefined) {
        setDismissedIds((prev) => new Set(prev).add(conversationId));
      }
    }, [conversationId]);
    return {
      showBanner: showBanner,
      dismiss: dismiss,
    };
  };
  ConversationOpenElsewhereBanner = ({ onDismiss: onDismiss }) => (
    <AgentInputBanner
      data-testid="conversation-open-elsewhere-banner"
      icon={<SymbolIcon name="warning" size={14} />}
      message="This conversation is also open in another app. Sending messages from both may cause conflicts."
      onDismiss={onDismiss}
      dismissAriaLabel="Dismiss conversation open elsewhere warning"
    />
  );
  SendImmediatelyNoticeContext = React.createContext(undefined);
  SendImmediatelyNoticeContext2 = React.createContext(undefined);
  InputBoxNotificationCard = ({ className: className }) => {
    var handleClick = useInputBoxNotification(),
      dismissibleNotification = useDismissibleNotification(handleClick?.id),
      sendImmediatelyNotice = useSendImmediatelyNotice(),
      hasActiveNotification = !!handleClick && !dismissibleNotification.hasDismissed,
      activeNotification = hasActiveNotification ? handleClick : sendImmediatelyNotice,
      { hasDismissed: hasDismissed, dismiss: dismiss } = hasActiveNotification
        ? dismissibleNotification
        : NOOP_DISMISSIBLE_NOTIFICATION,
      [copied, setCopied] = React.useState(false);
    React.useEffect(() => {
      if (activeNotification?.autoDismissMs && !hasDismissed) {
        var timeoutId = setTimeout(() => {
          dismiss();
        }, activeNotification.autoDismissMs);
        return () => clearTimeout(timeoutId);
      }
    }, [activeNotification?.id, activeNotification?.autoDismissMs, hasDismissed, dismiss]);
    var onShown = hasDismissed ? undefined : activeNotification?.onShown;
    React.useEffect(() => {
      onShown?.();
    }, [activeNotification?.id, onShown]);
    var onDismissNotice = hasActiveNotification ? sendImmediatelyNotice?.onDismiss : undefined;
    React.useEffect(() => {
      onDismissNotice?.();
    }, [onDismissNotice]);
    handleClick = React.useCallback(
      (event) => {
        event.stopPropagation();
        activeNotification?.secondaryAction?.onClick();
        if (activeNotification?.secondaryAction?.shouldShowCopiedFeedback) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2e3);
        }
      },
      [activeNotification?.secondaryAction]
    );
    return hasDismissed || !activeNotification ? null : (
      <AgentInputCard
        data-testid="input-box-notification-card"
        className={className}
        title={
          <InputCardTitleWithIcon
            Icon={activeNotification.icon}
            tone={activeNotification.tone}
            title={activeNotification.title}
          />
        }
        headerActions={
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={(event) => {
              event.stopPropagation();
              dismiss();
              activeNotification.onDismiss?.();
            }}
            aria-label="Dismiss"
          >
            <SymbolIcon name="close" size={16} />
          </Button>
        }
        footerActions={
          <>
            {activeNotification.secondaryAction && (
              <Button variant="secondary" onClick={handleClick}>
                {copied ? "Copied!" : activeNotification.secondaryAction.label}
              </Button>
            )}
            {activeNotification.primaryAction && (
              <Button
                variant="primary"
                onClick={(event) => {
                  event.stopPropagation();
                  dismiss();
                  activeNotification.primaryAction?.onClick();
                }}
              >
                {activeNotification.primaryAction.label}
              </Button>
            )}
          </>
        }
      >
        <div className="flex flex-col gap-2 pt-1.5 pb-0.5">{activeNotification?.message}</div>
      </AgentInputCard>
    );
  };
  InputCardTitleWithIcon = ({ Icon: Icon, tone: tone, title: title }) => {
    tone = tone === "info" ? "text-muted-foreground" : "text-warning";
    return (
      <div className="flex items-center gap-1.5 min-w-0">
        {typeof Icon === "string" ? (
          <SymbolIcon name={Icon} className={joinClassNames(tone, "shrink-0")} size={12} />
        ) : (
          React.createElement(Icon, {
            className: joinClassNames("w-3 h-3 shrink-0", tone),
          })
        )}
        <span className="truncate">{title}</span>
      </div>
    );
  };
  NOOP_DISMISSIBLE_NOTIFICATION = {
    hasDismissed: false,
    dismiss: () => {},
  };
  dismissedNotificationIds = new Set();
  useDismissibleNotification = (notificationId) => {
    var [, setLastDismissedId] = React.useState();
    return {
      hasDismissed: !!notificationId && dismissedNotificationIds.has(notificationId),
      dismiss: () => {
        if (notificationId) {
          dismissedNotificationIds.add(notificationId);
          setLastDismissedId(notificationId);
        }
      },
    };
  };
  CUSTOMIZATION_TYPE_LABELS = {
    [codeiumCommonPb.RefreshCustomizationType.RULE]: "Rule",
    [codeiumCommonPb.RefreshCustomizationType.SKILL]: "Skill",
    [codeiumCommonPb.RefreshCustomizationType.WORKFLOW]: "Workflow",
    [codeiumCommonPb.RefreshCustomizationType.AGENT]: "Agent",
    [codeiumCommonPb.RefreshCustomizationType.PLUGIN]: "Plugin",
    [codeiumCommonPb.RefreshCustomizationType.HOOKS]: "Hook",
    [codeiumCommonPb.RefreshCustomizationType.MCP]: "MCP server",
  };
  WorkflowDeprecationBanner = ({ onMigrate: onMigrate, onDismiss: onDismiss }) => (
    <AgentInputBanner
      data-testid="workflow-deprecation-banner"
      icon={<SymbolIcon name="info" size={14} />}
      message={
        <span>
          {
            "Workflows are changing on October 19th\u2014stay tuned for updates. You can use the agent to migrate your workflows."
          }{" "}
          <Button variant="link" size="custom" onClick={onMigrate}>
            Migrate with Agent
          </Button>
        </span>
      }
      onDismiss={onDismiss}
    />
  );
  areUrisOverlapping = (uriA, uriB) => {
    if (areUrisEqual(uriA, uriB)) return true;
    uriA = tryParseUri(uriA);
    uriB = tryParseUri(uriB);
    return uriA && uriB ? isEqualOrParent2(uriA, uriB) || isEqualOrParent2(uriB, uriA) : false;
  };
  matchesAnyFolderUri = (targetUri, folderUris) =>
    !!folderUris?.some((item) => areUrisOverlapping(targetUri, item));
  getWorkspaceRelationship = ({
    ideFolderUri: ideFolderUri,
    workingFolderUris: workingFolderUris,
    projectRootFolderUris: projectRootFolderUris,
    projectEnvironmentFolderUris: projectEnvironmentFolderUris,
  }) => {
    if (ideFolderUri === null) return "unrelated";
    var parsedIdeUri = tryParseUri(ideFolderUri),
      ideIsParent = false,
      ideIsChild = false;
    for (let workingFolderUri of workingFolderUris) {
      if (areUrisEqual(ideFolderUri, workingFolderUri)) return "matching";
      let parsedWorkingUri = tryParseUri(workingFolderUri);
      if (parsedIdeUri && parsedWorkingUri) {
        if (isEqualOrParent2(parsedWorkingUri, parsedIdeUri)) {
          ideIsParent = true;
        } else {
          if (isEqualOrParent2(parsedIdeUri, parsedWorkingUri)) {
            ideIsChild = true;
          }
        }
      }
    }
    return ideIsParent && ideIsChild
      ? "ide-is-both-child-and-parent"
      : ideIsParent
        ? "ide-is-parent"
        : ideIsChild
          ? "ide-is-child"
          : matchesAnyFolderUri(ideFolderUri, projectRootFolderUris) &&
              workingFolderUris.some((item) =>
                matchesAnyFolderUri(item, projectEnvironmentFolderUris)
              )
            ? "ide-repo-of-working-worktree"
            : matchesAnyFolderUri(ideFolderUri, projectEnvironmentFolderUris) &&
                workingFolderUris.some((item) => matchesAnyFolderUri(item, projectRootFolderUris))
              ? "ide-worktree-of-working-repo"
              : "unrelated";
  };
  useWorkspaceRelationship = (
    ideFolderUri,
    workingFolderUris,
    projectRootFolderUris,
    projectEnvironmentFolderUris
  ) =>
    React.useMemo(
      () =>
        getWorkspaceRelationship({
          ideFolderUri: ideFolderUri ?? null,
          workingFolderUris: workingFolderUris,
          projectRootFolderUris: projectRootFolderUris,
          projectEnvironmentFolderUris: projectEnvironmentFolderUris,
        }),
      [ideFolderUri, workingFolderUris, projectRootFolderUris, projectEnvironmentFolderUris]
    );
  useCurrentWorkspaceRouting = () => {
    var currentWorkspace = useFeatureManager().get("currentWorkspace");
    return {
      currentWorkspaceUri: currentWorkspace?.workspaceUri,
      strictWorkspaceRouting: currentWorkspace?.strictWorkspaceRouting ?? false,
    };
  };
  COMPATIBLE_ROUTING_RESULT = {
    isCompatible: true,
  };
  EMPTY_RESOURCE_LIST = [];
  useConversationWorkspaceCompatibility = (conversationId) => {
    var {
        currentWorkspaceUri: currentWorkspaceUri,
        strictWorkspaceRouting: strictWorkspaceRouting,
      } = useCurrentWorkspaceRouting(),
      workspaceFolderUris = useWorkspaceFolderUris(conversationId),
      shouldComputeRelationship =
        strictWorkspaceRouting &&
        !!conversationId &&
        !!currentWorkspaceUri &&
        workspaceFolderUris.length > 0,
      relationship = useWorkspaceRelationship(
        shouldComputeRelationship ? currentWorkspaceUri : undefined,
        shouldComputeRelationship ? workspaceFolderUris : EMPTY_RESOURCE_LIST,
        EMPTY_RESOURCE_LIST,
        EMPTY_RESOURCE_LIST
      );
    return React.useMemo(() => {
      if (!strictWorkspaceRouting || !conversationId) return COMPATIBLE_ROUTING_RESULT;
      var hasWorkspaceFolders = workspaceFolderUris.length > 0;
      return currentWorkspaceUri
        ? hasWorkspaceFolders
          ? {
              isCompatible: relationship !== "unrelated",
              relationship: relationship,
            }
          : COMPATIBLE_ROUTING_RESULT
        : {
            isCompatible: !hasWorkspaceFolders,
          };
    }, [
      strictWorkspaceRouting,
      conversationId,
      workspaceFolderUris,
      currentWorkspaceUri,
      relationship,
    ]);
  };
  useProjectWorkspaceCompatibility = (project) => {
    var {
        currentWorkspaceUri: currentWorkspaceUri,
        strictWorkspaceRouting: strictWorkspaceRouting,
      } = useCurrentWorkspaceRouting(),
      workspaces = useBuildBindings()?.workspaces,
      shouldComputeRelationship = useIsPseudoProjectEnabled(),
      isPseudoProjectSelected = useIsPseudoProjectSelected(),
      pseudoProjectPayload = usePseudoProjectPayload(),
      environmentFolderUris = React.useMemo(
        () => parseWorkspaceUrlParams(workspaces?.resolveWorkspaceUriParam).workspaceUri,
        [workspaces]
      ),
      effectiveWorkspaceUri = currentWorkspaceUri || environmentFolderUris,
      projectFolderUris = React.useMemo(
        () =>
          project
            ? getNormalizedFolderUris(project?.project?.projectResources?.resources ?? [])
            : EMPTY_RESOURCE_LIST,
        [project]
      );
    environmentFolderUris = React.useMemo(() => {
      var uris = [];
      for (let environment of project?.project?.environments?.environments ?? [])
        uris.push(...getNormalizedFolderUris(environment.resources?.resources ?? []));
      return uris;
    }, [project]);
    var matchesPseudoProject =
      !!effectiveWorkspaceUri &&
      shouldComputeRelationship &&
      isPseudoProjectSelected &&
      pseudoProjectPayload !== undefined &&
      areUrisOverlapping(pseudoProjectPayload.workspaceUri, effectiveWorkspaceUri);
    shouldComputeRelationship =
      strictWorkspaceRouting &&
      !!project &&
      !!effectiveWorkspaceUri &&
      !matchesPseudoProject &&
      projectFolderUris.length > 0;
    var relationship = useWorkspaceRelationship(
      shouldComputeRelationship ? effectiveWorkspaceUri : undefined,
      shouldComputeRelationship ? projectFolderUris : EMPTY_RESOURCE_LIST,
      shouldComputeRelationship ? projectFolderUris : EMPTY_RESOURCE_LIST,
      shouldComputeRelationship ? environmentFolderUris : EMPTY_RESOURCE_LIST
    );
    return React.useMemo(
      () =>
        strictWorkspaceRouting && project
          ? effectiveWorkspaceUri
            ? matchesPseudoProject || projectFolderUris.length === 0
              ? COMPATIBLE_ROUTING_RESULT
              : {
                  isCompatible: relationship !== "unrelated",
                  relationship: relationship,
                }
            : {
                isCompatible: projectFolderUris.length === 0,
              }
          : COMPATIBLE_ROUTING_RESULT,
      [
        strictWorkspaceRouting,
        project,
        effectiveWorkspaceUri,
        projectFolderUris,
        matchesPseudoProject,
        relationship,
      ]
    );
  };
  mismatchSnoozeListeners = new Set();
  WorkspaceMismatchBannerShell = ({ message: message, children: children }) => (
    <div
      className="surface-opaque mb-1 flex w-full items-center gap-2 rounded-lg border bg-muted px-2.5 py-1.5 shadow-md animate-in fade-in duration-200"
      data-testid="workspace-mismatch-banner"
    >
      <span className="min-w-0 flex-1 break-words text-foreground">{message}</span>
      {children}
    </div>
  );
  WorkspaceMismatchMenu = ({ children: children }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          className="shrink-0"
          aria-label="Workspace mismatch actions"
          tooltip="More actions"
          data-testid="workspace-mismatch-menu"
        >
          <SymbolIcon name="more_vert" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="min-w-[180px]">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
  WorkspaceMismatchBanner = ({ conversationId: conversationId, project: project }) => {
    var extensionBridgeClient = useExtensionBridgeClient(),
      workspaces = useBuildBindings()?.workspaces,
      { currentWorkspaceUri: currentWorkspaceUri, strictWorkspaceRouting: strictWorkspaceRouting } =
        useCurrentWorkspaceRouting(),
      targetFolderUris = React.useMemo(
        () => parseWorkspaceUrlParams(workspaces?.resolveWorkspaceUriParam).workspaceUri,
        [workspaces]
      ),
      isCurrentGoogle3Workspace = currentWorkspaceUri || targetFolderUris;
    targetFolderUris = useWorkspaceFolderUris(conversationId, project);
    targetFolderUris = conversationId
      ? targetFolderUris
      : project
        ? getNormalizedFolderUris(project?.project?.projectResources?.resources ?? [])
        : [];
    var isTargetGoogle3Workspace =
      !useConversationWorkspaceCompatibility(conversationId).isCompatible;
    project = !useProjectWorkspaceCompatibility(project).isCompatible;
    project = conversationId ? isTargetGoogle3Workspace : project;
    var [isDismissed, setIsDismissed] = React.useState(false),
      { isSnoozed: isSnoozed, snooze: snooze } = useWorkspaceMismatchSnooze();
    React.useEffect(() => {
      setIsDismissed(false);
    }, [conversationId]);
    var workspaceUri = targetFolderUris[0];
    isTargetGoogle3Workspace =
      workspaceUri !== undefined && !!workspaces?.isGoogle3WorkspaceUri(workspaceUri);
    isCurrentGoogle3Workspace =
      !!isCurrentGoogle3Workspace && !!workspaces?.isGoogle3WorkspaceUri(isCurrentGoogle3Workspace);
    var handleClick = React.useCallback(() => {
        setIsDismissed(true);
      }, []),
      handleClick2 = React.useCallback(() => {
        if (workspaceUri) {
          extensionBridgeClient?.changeWorkspace({
            workspaceUri: workspaceUri,
          });
        }
      }, [workspaceUri, extensionBridgeClient]);
    return !strictWorkspaceRouting || !project || isDismissed || isSnoozed ? null : (
      <WorkspaceMismatchBannerShell
        message={
          conversationId
            ? "This conversation is in a different workspace."
            : "This project is associated with a different workspace."
        }
      >
        <WorkspaceMismatchMenu>
          {!!targetFolderUris &&
            targetFolderUris.length > 0 &&
            (isTargetGoogle3Workspace ||
              (!!extensionBridgeClient && !isCurrentGoogle3Workspace)) && (
              <DropdownMenuItem onClick={handleClick2}>Switch IDE Workspace</DropdownMenuItem>
            )}
          <DropdownMenuItem onClick={handleClick}>Dismiss</DropdownMenuItem>
          {snooze && <DropdownMenuItem onClick={snooze}>Snooze for 24 Hours</DropdownMenuItem>}
        </WorkspaceMismatchMenu>
      </WorkspaceMismatchBannerShell>
    );
  };
  useMendelExperiment = (experiment) => {
    var experimentEnabledProvider = getExperimentEnabledProvider(
        getMendelExperimentProvider(),
        experiment
      ),
      [isEnabled, setIsEnabled] = React.useState(() => experimentEnabledProvider.getState());
    React.useEffect(() => {
      var disposable = experimentEnabledProvider.onDidChange((enabled) => {
        setIsEnabled(enabled);
      });
      return () => {
        disposable.dispose();
      };
    }, [experimentEnabledProvider]);
    return isEnabled;
  };
  InputFloatingBanners = ({
    project: project,
    inputBoxRef: inputBoxRef,
    conversationId: conversationId,
    bestOfNConfig: bestOfNConfig,
    autonomousModeActive: autonomousModeActive,
  }) => {
    var banner = useBuildBindings()?.autonomousMode?.banner,
      showWorkspaceMismatch = !useConversationWorkspaceCompatibility(conversationId).isCompatible,
      errors = !useProjectWorkspaceCompatibility(project).isCompatible,
      { isSnoozed: isSnoozed } = useWorkspaceMismatchSnooze();
    showWorkspaceMismatch = !isSnoozed && (conversationId ? showWorkspaceMismatch : errors);
    errors = useWorkspaceFolderUris(conversationId, project);
    errors = useCustomizationLoadErrors(errors);
    var { showBanner: showBanner, dismiss: dismiss } = useOpenElsewhereBanner(conversationId),
      {
        showBanner: showBanner2,
        dismissPrompt: dismissPrompt,
        handleMigrate: handleMigrate,
      } = useWorkflowDeprecationBanner({
        inputBoxRef: inputBoxRef,
        conversationId: conversationId,
      });
    return (
      <>
        <CustomizationErrorsCard errors={errors} />
        {bestOfNConfig && (
          <BestOfNRecommendationBanner
            onEnable={bestOfNConfig.onEnable}
            onDismiss={bestOfNConfig.onDismiss}
          />
        )}
        {showBanner2 && (
          <WorkflowDeprecationBanner onMigrate={handleMigrate} onDismiss={dismissPrompt} />
        )}
        {showWorkspaceMismatch && (
          <WorkspaceMismatchBanner conversationId={conversationId} project={project} />
        )}
        {showBanner && <ConversationOpenElsewhereBanner onDismiss={dismiss} />}
        {autonomousModeActive && banner && React.createElement(banner, null)}
      </>
    );
  };
  PERMISSION_PRESET_ICONS = {
    use_global: "lock",
    request_review: "visibility",
    "default": "lock",
    auto: "shield",
    turbo: "gpp_maybe",
  };
  CopyableUrlChip = ({ url: url }) => {
    var { copied: copied, copy: copy } = useCopyToClipboard();
    return (
      <span
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          copy(url);
        }}
        className="inline-flex items-center gap-1 bg-muted hover:bg-secondary px-1.5 py-0.5 rounded font-mono select-all text-foreground cursor-pointer transition-colors"
        title="Click to copy URL"
      >
        <code>{url}</code>
        {copied ? (
          <SymbolIcon name="check" size={12} />
        ) : (
          <SymbolIcon
            name="content_copy"
            size={12}
            className="opacity-60 hover:opacity-100 transition-opacity"
          />
        )}
      </span>
    );
  };
  checkBrowserRemoteDebugging = async (context, cascadeId) => {
    if (context.isBrowserAllowed === false) {
      context.triggerWarning(
        "Browser Configuration Required",
        <div className="text-foreground font-normal">
          <p>{context.gatingMessage}</p>
        </div>
      );
      return "Browser control is gated in remote sessions.";
    }
    try {
      if ((await context.services.checkDevToolsActivePort(cascadeId)).exists) return false;
    } catch (error) {}
    if (context.getSshHost) {
      var sshHost = await context.getSshHost();
      cascadeId = sshHost || "the SSH host";
      var steps = {
        intro: sshHost
          ? `Browser tools run on ${sshHost}, the SSH host this window is connected to, and Chrome there isn't accepting remote debugging. Complete these steps on ${sshHost}, not on this computer:`
          : "Browser tools run on the SSH host this window is connected to, and Chrome there isn't accepting remote debugging. Complete these steps on the SSH host, not on this computer:",
        openChrome: `Open Google Chrome on ${cascadeId}.`,
        cloudtopLead: `If ${cascadeId} is a Cloudtop, open it in`,
      };
    } else steps = undefined;
    context.triggerWarning(
      "Remote Debugging Required",
      <div className="text-foreground font-normal">
        <p className="mb-2">
          {context.isRemoteControl
            ? "Chrome on the machine you are controlling is not accepting remote debugging. Complete these steps on that machine, not in this tab:"
            : steps
              ? steps.intro
              : "To use browser tools, you need to enable remote debugging:"}
        </p>
        <ol className="list-decimal pl-4 space-y-1">
          <li>
            {context.isRemoteControl ? (
              <span>
                Open Google Chrome on the machine running Antigravity.
                {context.isGoogleInternal && context.cloudtopRemoteDesktopLink && (
                  <>
                    {" "}
                    {"If that machine is a cloudtop, reach it via"}{" "}
                    <a
                      href={context.cloudtopRemoteDesktopLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline"
                    >
                      {context.cloudtopRemoteDesktopLink.label}
                    </a>
                    .
                  </>
                )}
              </span>
            ) : steps ? (
              <SshOpenChromeStep
                steps={steps}
                cloudtopRemoteDesktopLink={
                  context.isGoogleInternal ? context.cloudtopRemoteDesktopLink : undefined
                }
              />
            ) : context.isGoogleInternal && context.cloudtopRemoteDesktopLink ? (
              <span>
                {"Go to"}{" "}
                <a
                  href={context.cloudtopRemoteDesktopLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link underline"
                >
                  {context.cloudtopRemoteDesktopLink.label}
                </a>
                {", open Chrome "}
                <em>on your cloudtop server</em>
                {" that runs Jetski Web."}
              </span>
            ) : (
              <>
                {"Open"}{" "}
                <a
                  href="https://www.google.com/chrome/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link hover:underline"
                >
                  Google Chrome
                </a>
              </>
            )}
          </li>
          <li>
            {"Navigate to "}
            <CopyableUrlChip url="chrome://inspect/#remote-debugging" />
          </li>
          <li>
            {"Enable"} <strong>{'"Allow remote debugging for this browser instance"'}</strong>.
          </li>
        </ol>
      </div>
    );
    return "DevTools port is still closed. Please make sure Chrome is running with remote debugging enabled.";
  };
  BROWSER_COMMAND_PRECHECKS = [
    {
      command: "browser",
      onTrigger: async function (context) {
        return context.isWebviewBrowserUse
          ? false
          : checkBrowserRemoteDebugging(
              context,
              context.isRemoteControl ? undefined : context.cascadeId
            );
      },
    },
    {
      command: "browser-vision",
      onTrigger: (context) => checkBrowserRemoteDebugging(context),
    },
  ];
  DEFAULT_AUTONOMOUS_MODE_TOGGLE = {
    showToggle: false,
    isEnabled: false,
    isActive: false,
    setEnabled: () => {},
  };
  useBestOfNModelState = (storage, b, isBestOfNEnabled) => {
    var selector = useSelector(selectVisibleModelConfigs),
      selector2 = useSelector(selectIsModelListLoading),
      dispatch = useDispatch(),
      cascadeId = isBestOfNEnabled || "home";
    isBestOfNEnabled = useSelector((state) =>
      cascadeId ? !!state.battleTrigger?.isBestOfNEnabledByConversation?.[cascadeId] : false
    );
    var [selectedBestOfNModels, setSelectedBestOfNModels2] = React.useState([]),
      bestOfNDefaultModelId = useBestOfNDefaultModelId(),
      defaultBestOfNModels = React.useMemo(
        () => resolveDefaultBestOfNModels(selector, b, bestOfNDefaultModelId),
        [selector, b, bestOfNDefaultModelId]
      ),
      setSelectedBestOfNModels = React.useCallback(
        (updater) => {
          setSelectedBestOfNModels2((prevModels) => {
            prevModels = typeof updater === "function" ? updater(prevModels) : updater;
            storage.store("jetski_best_of_n_selected_models", serializeBestOfNModels(prevModels));
            return prevModels;
          });
        },
        [storage]
      );
    React.useEffect(() => {
      if (!selector2) {
        var storedModels = storage.get("jetski_best_of_n_selected_models");
        if (storedModels && selector.length > 0) {
          storedModels = deserializeBestOfNModels(storedModels, selector);
          setSelectedBestOfNModels2(storedModels ?? defaultBestOfNModels);
        }
      }
    }, [storage, selector, selector2, defaultBestOfNModels]);
    var setIsBestOfNEnabled2 = React.useCallback(
      (enabled) => {
        dispatch(
          setIsBestOfNEnabled({
            cascadeId: cascadeId,
            enabled: enabled,
          })
        );
        if (enabled && defaultBestOfNModels.length > 0) {
          setSelectedBestOfNModels((prev) => (prev.length === 0 ? defaultBestOfNModels : prev));
        }
      },
      [dispatch, cascadeId, defaultBestOfNModels, setSelectedBestOfNModels]
    );
    return {
      isBestOfNEnabled: isBestOfNEnabled,
      setIsBestOfNEnabled: setIsBestOfNEnabled2,
      selectedBestOfNModels: selectedBestOfNModels,
      setSelectedBestOfNModels: setSelectedBestOfNModels,
      defaultBestOfNModels: defaultBestOfNModels,
    };
  };
  useResolveBackgroundWorkspace = () => {
    var dispatch = useDispatch(),
      currentWorkspaceUri = useCurrentWorkspaceUri(),
      showNotification = useShowNotification(),
      {
        getRepoInfos: getRepoInfos,
        createWorktree: createWorktree,
        createCitcWorkspace: createCitcWorkspace,
      } = useAgentServiceContext(),
      recordError = useRecordError();
    return React.useCallback(
      async ({ environment: environment, items: items, media: media }) => {
        if (environment === 2) {
          dispatch(setCreatingBackgroundWorkspace(true));
          try {
            return {
              agentWorkspaceUri: await createWorktreeForWorkspace({
                workspaceUri: currentWorkspaceUri ? String(currentWorkspaceUri) : "",
                items: items,
                media: media,
                getRepoInfos: async (repoUri) => {
                  if (!getRepoInfos) throw Error("getRepoInfos is not available");
                  return getRepoInfos({
                    repoUris: [repoUri],
                  });
                },
                createWorktree: async (request) => {
                  if (!createWorktree) throw Error("createWorktree is not available");
                  return createWorktree({
                    ...request,
                  });
                },
              }),
            };
          } catch (error) {
            recordError(uiErrorIds.WORKTREE_CREATE_FAILED, error);
            let errorMessage = formatErrorMessage(error);
            showNotification({
              title: "Failed to create worktree",
              message: `${errorMessage}. Starting in local workspace.`,
              tag: "worktree-creation-error",
            });
            return;
          } finally {
            dispatch(setCreatingBackgroundWorkspace(false));
          }
        }
        if (environment === 4) {
          dispatch(setCreatingBackgroundWorkspace(true));
          try {
            return {
              workspaceUri: (
                await createCitcWorkspace({
                  items: items,
                  media: media,
                  cloneCurrentWorkspace: true,
                  sourceWorkspaceUri: currentWorkspaceUri ? String(currentWorkspaceUri) : undefined,
                })
              ).workspaceDirUri,
            };
          } catch (error) {
            recordError(uiErrorIds.CITC_CLONE_WORKSPACE_CREATE_FAILED, error);
            let errorMessage = formatErrorMessage(error);
            showNotification({
              title: "Failed to create CitC clone workspace",
              message: `${errorMessage}. Starting in local workspace.`,
              tag: "citc-workspace-creation-error",
            });
          } finally {
            dispatch(setCreatingBackgroundWorkspace(false));
          }
        }
      },
      [
        dispatch,
        currentWorkspaceUri,
        getRepoInfos,
        createWorktree,
        showNotification,
        createCitcWorkspace,
        recordError,
      ]
    );
  };
  useEnvironmentLabels = () => {
    var isGoogleInternal = useAgentWindowConfig().product.isGoogleInternal;
    return {
      envName: isGoogleInternal ? "workspace" : "worktree",
      envNameCapitalized: isGoogleInternal ? "Workspace" : "Worktree",
    };
  };
  useProjectEnvironmentSetup = (projectId) => {
    var getNewProjectEnvironmentKind = useFeatureManager(),
      projectManagementService = useProjectManagementService(),
      environmentLabels = useEnvironmentLabels(),
      { generateEnvironmentName: generateEnvironmentName } = useAgentServiceContext(),
      { logEvent: logEvent } = useLogEvent(),
      { selectedEnvironment: selectedEnvironment } = useSelectedProjectEnvironment({
        projectId: projectId ? projectId : undefined,
      }),
      showNotification = useShowNotification(),
      recordError = useRecordError(),
      dispatch = useDispatch(),
      selector = useSelector((state) => state.newConvoResourceSelector.environmentConfigById),
      worktrees = getNewProjectEnvironmentKind.get("vcsWorkspaceCreation")?.worktrees ?? false,
      syncJjWorkspaceToHead = usePrefValue("syncJjWorkspaceToHead") ?? true;
    getNewProjectEnvironmentKind = React.useCallback(() => {
      if (
        worktrees &&
        projectId &&
        projectManagementService.projectListStateProvider.getState()?.projectIds.includes(projectId)
      ) {
        var environmentConfig =
          selectedEnvironment.type === "environment" ? selector[selectedEnvironment.id] : undefined;
        if (
          selectedEnvironment.type === "copy" ||
          selectedEnvironment.type === "jj_worktree" ||
          (selectedEnvironment.type === "environment" && environmentConfig?.useWorktree)
        )
          return "worktree";
      }
    }, [worktrees, projectId, projectManagementService, selectedEnvironment, selector]);
    var finalizeProjectResources = React.useCallback(
      async (options) => {
        let newEnvironmentId = options.newEnvironmentId,
          items = options.items,
          media = options.media,
          signal = options.signal;
        if (projectId) {
          var state = projectManagementService.getProjectStateProvider(projectId)?.getState();
          if (state?.project?.archived) {
            projectManagementService.updateProject(
              create(ProjectSchema, {
                ...state.project,
                archived: false,
              })
            );
          }
          logEvent("PROJECT_RESOURCES_FINALIZED", {
            extra: {
              projectId: projectId,
              environmentType2: String(selectedEnvironment.type),
              workspace_type:
                selectedEnvironment.type === "jj_worktree"
                  ? "jj_worktree"
                  : selectedEnvironment.type === "copy"
                    ? "copy"
                    : selectedEnvironment.type === "sot"
                      ? "local"
                      : String(selectedEnvironment.type),
            },
          });
          if (selectedEnvironment.type === "copy") {
            let existingNames =
                projectManagementService
                  .getProjectStateProvider(projectId)
                  .getState()
                  ?.project?.environments?.environments?.map(
                    (environment) => environment.name || ""
                  ) ?? [],
              nameResult;
            try {
              nameResult = await withPromiseTimeout(
                generateEnvironmentName({
                  items: items,
                  media: media,
                  existingNames: existingNames,
                  signal: signal,
                }),
                7e3,
                `Generating ${environmentLabels.envName} name took > 7 seconds`
              );
            } catch (error) {
              if (signal?.aborted) throw error;
              let message = formatErrorMessage(error);
              recordError(uiErrorIds.ENVIRONMENT_NAME_GENERATE_FAILED, error);
              showNotification({
                tag: "new-environment-error",
                title: `Using default ${environmentLabels.envName} name`,
                message: message,
              });
              nameResult = {
                name: `untitled-${environmentLabels.envName}`,
              };
            }
            return create(ProjectEnvironmentConfigSchema, {
              projectId: projectId,
              target: {
                case: "newEnvironmentArgs",
                value: create(NewEnvironmentArgsSchema, {
                  name: sanitizeEnvironmentName(nameResult.name),
                  environmentId: newEnvironmentId,
                  syncJjWorkspaceToHead: syncJjWorkspaceToHead,
                }),
              },
            });
          }
          if (selectedEnvironment.type === "environment") {
            if (selector[selectedEnvironment.id]?.useWorktree) {
              let value;
              try {
                value = await withSlowTimeoutCallback(
                  projectManagementService.createEnvironment(
                    projectId,
                    {
                      type: "environment",
                      id: selectedEnvironment.id,
                      useWorktree: true,
                    },
                    newEnvironmentId
                  ),
                  () => {
                    recordError(
                      uiErrorIds.RPC_TIMEOUT,
                      Error(`Creating project ${environmentLabels.envName} took > 7 seconds`)
                    );
                  }
                );
              } catch (error) {
                if (signal?.aborted) throw error;
                let message = formatErrorMessage(error);
                recordError(uiErrorIds.PROJECT_CREATE_ENV_FAILED, error);
                showNotification({
                  tag: "new-environment-error",
                  title: `Failed to create ${environmentLabels.envName}`,
                  message: message,
                });
                throw Error(`Failed to create ${environmentLabels.envName}: ${message}`);
              }
              return create(ProjectEnvironmentConfigSchema, {
                projectId: projectId,
                target: {
                  case: "environmentId",
                  value: value,
                },
              });
            }
            return create(ProjectEnvironmentConfigSchema, {
              projectId: projectId,
              target: {
                case: "environmentId",
                value: selectedEnvironment.id,
              },
            });
          }
          if (selectedEnvironment.type === "jj_worktree") {
            let worktreeUri = selectedEnvironment.worktreeUri,
              normalizedWorktreeUri = normalizeUri2(worktreeUri),
              id = (
                projectManagementService.getProjectStateProvider(projectId).getState()?.project
                  ?.environments?.environments ?? []
              ).find((item) => {
                item = getNormalizedFolderUris(item.resources?.resources ?? []);
                return item.length === 1 && normalizeUri2(item[0]) === normalizedWorktreeUri;
              })?.id;
            if (!id) {
              id = newEnvironmentId;
              let newEnvironment = create(EnvironmentSchema, {
                id: id,
                name: sanitizeEnvironmentName(extractGoogleWorkspaceName(worktreeUri) ?? "main"),
                resources: create(ResourcesSchema, {
                  resources: [
                    create(ResourceSchema, {
                      type: {
                        case: "folderUri",
                        value: worktreeUri,
                      },
                    }),
                  ],
                }),
              });
              try {
                await withSlowTimeoutCallback(
                  projectManagementService.addEnvironmentToProject(
                    projectId,
                    newEnvironment,
                    (projectState) =>
                      (projectState.project?.environments?.environments ?? []).some(
                        (item) => item.id === id
                      )
                  ),
                  () => {
                    recordError(
                      uiErrorIds.RPC_TIMEOUT,
                      Error("Selecting workspace took > 7 seconds")
                    );
                  }
                );
              } catch (error) {
                if (signal?.aborted) throw error;
                let message = formatErrorMessage(error);
                recordError(uiErrorIds.PROJECT_CREATE_ENV_FAILED, error);
                showNotification({
                  tag: "new-environment-error",
                  title: `Failed to create ${environmentLabels.envName}`,
                  message: message,
                });
                throw Error(`Failed to create ${environmentLabels.envName}: ${message}`);
              }
            }
            signal?.throwIfAborted();
            dispatch(
              setSelectedEnvironment({
                projectId: projectId,
                selectedEnvironment: {
                  type: "environment",
                  id: id,
                },
              })
            );
            return create(ProjectEnvironmentConfigSchema, {
              projectId: projectId,
              target: {
                case: "environmentId",
                value: id,
              },
            });
          }
          return create(ProjectEnvironmentConfigSchema, {
            projectId: projectId,
            target: {
              case: "defaultProjectEnvironment",
              value: {},
            },
          });
        }
      },
      [
        showNotification,
        projectId,
        selectedEnvironment,
        projectManagementService,
        generateEnvironmentName,
        dispatch,
        environmentLabels.envName,
        selector,
        logEvent,
        recordError,
        syncJjWorkspaceToHead,
      ]
    );
    return {
      getNewProjectEnvironmentKind: getNewProjectEnvironmentKind,
      finalizeProjectResources: finalizeProjectResources,
    };
  };
  useResolveMessageIntent = (options) => {
    var projectId = useCurrentProjectId(),
      draftScope = options.draftSideQuestionParentId
        ? getSideQuestionDraftScope(options.draftSideQuestionParentId)
        : undefined,
      effectiveConversationId = options.draftSideQuestionParentId ?? options.conversationId,
      currentModelConfig = useSelectedModelConfig(
        draftScope ?? options.conversationId,
        options.draftSideQuestionParentId
      ),
      featureManager = useFeatureManager(),
      sideQuestionFeature = featureManager.get("sideQuestionFeature"),
      isConversationScopedPermissions = useIsConversationScopedPermissions(),
      enableHelpCommand = featureManager.get("inputComponent")?.enableHelpCommand ?? false,
      enableStandaloneConversations = featureManager.get("enableStandaloneConversations"),
      agentStateProvider = useAgentStateProvider(effectiveConversationId),
      optimisticTrajectorySelector = useOptimisticTrajectorySelector(options.conversationId, {
        selector: selector3,
      }),
      getSettingsState = useGetSettingsState(),
      queuedMessageDeliveryStrategy = useQueuedMessageDeliveryStrategy(),
      steerOnly = useIsCoordinator(options.conversationId),
      isBattleConversation = useSelector((state) =>
        options.conversationId ? selectIsBattleMode(state, options.conversationId) : false
      ),
      isMagicWorkspaceSelected = useIsMagicWorkspaceSelected(effectiveConversationId);
    effectiveConversationId = usePseudoProjectPayload();
    var isPseudoProjectSelected = useIsPseudoProjectSelected(),
      pseudoProjectPayload = isPseudoProjectSelected ? effectiveConversationId : undefined;
    effectiveConversationId = useSelector((state) =>
      options.conversationId ? resolveBattleModeInfo(state, options.conversationId) : undefined
    );
    var battleConversationIds =
        effectiveConversationId?.status === "active"
          ? effectiveConversationId.subConversationIds
          : undefined,
      detectBtwCommand = React.useCallback(
        (G) => sideQuestionFeature?.detectBtwCommand(G),
        [sideQuestionFeature]
      ),
      resolveBackgroundWorkspace = useResolveBackgroundWorkspace(),
      {
        getNewProjectEnvironmentKind: getNewProjectEnvironmentKind,
        finalizeProjectResources: finalizeProjectResources,
      } = useProjectEnvironmentSetup(projectId);
    return {
      resolveIntent: useEventCallback(
        (items, media, triggerEvent, deliveryStrategyPreference, commentOverrides) => {
          var magicWorkspaceVcsType = getSettingsState();
          deliveryStrategyPreference = deliveryStrategyPreference ?? queuedMessageDeliveryStrategy;
          magicWorkspaceVcsType = magicWorkspaceVcsType.getConfiguredMagicWorkspaceVcs?.();
          var parentTrajectoryLength = selector5(agentStateProvider.getState()) ?? 0;
          if (isConversationScopedPermissions) {
            var homePermissionPreset =
              isMagicWorkspaceSelected || isPseudoProjectSelected ? undefined : projectId;
            homePermissionPreset =
              (pendingPermissionPreset?.key === (homePermissionPreset ? homePermissionPreset : "")
                ? pendingPermissionPreset.preset
                : null) ?? undefined;
          } else homePermissionPreset = undefined;
          return resolveMessageSendIntent({
            ...options,
            projectId: projectId,
            currentModelConfig: currentModelConfig,
            enableStandaloneConversations: enableStandaloneConversations ?? false,
            enableHelpCommand: enableHelpCommand,
            parentTrajectoryLength: parentTrajectoryLength,
            isBattleConversation: isBattleConversation,
            battleConversationIds: battleConversationIds,
            triggerEvent: triggerEvent,
            detectBtwCommand:
              options.disableSideQuestion || !options.conversationId ? undefined : detectBtwCommand,
            isMagicWorkspaceSelected: isMagicWorkspaceSelected,
            pseudoProjectPayload: pseudoProjectPayload,
            resolveBackgroundWorkspace: resolveBackgroundWorkspace,
            getNewProjectEnvironmentKind: getNewProjectEnvironmentKind,
            finalizeProjectResources: finalizeProjectResources,
            items: items,
            media: media,
            deliveryStrategyPreference: deliveryStrategyPreference,
            isNotFullyIdle: options.conversationId ? optimisticTrajectorySelector : undefined,
            steerOnly: steerOnly,
            magicWorkspaceVcsType: magicWorkspaceVcsType,
            commentOverrides: commentOverrides,
            homePermissionPreset: homePermissionPreset,
            draftSideQuestion:
              options.draftSideQuestionParentId && draftScope
                ? {
                    parentCascadeId: options.draftSideQuestionParentId,
                    draftScope: draftScope,
                    replaceWithTabId: tabId,
                  }
                : undefined,
          });
        }
      ),
    };
  };
  useProjectBranchSelector = ({ projectId: projectId, folderUri: folderUri, mode: mode }) => {
    var isLocalMode = mode === "local",
      dispatch = useDispatch(),
      showNotification = useShowNotification(),
      recordError = useRecordError(),
      { logEvent: logEvent } = useLogEvent(),
      agentServiceContext = useAgentServiceContext(),
      projectManagementService = useProjectManagementService(),
      selector = useSelector((state) => state.newProject?.selectedFolders),
      savedBranch = React.useMemo(
        () => (projectId ? projectManagementService.getProjectStateProvider(projectId) : undefined),
        [projectId, projectManagementService]
      ),
      observableState = useObservableState(savedBranch);
    savedBranch =
      React.useMemo(() => {
        if (observableState) {
          var matchedResource = findResourceByFolderUri(
            observableState.project?.projectResources?.resources ?? [],
            folderUri
          );
          if (
            matchedResource &&
            (matchedResource.type.case === "gitFolder" ||
              matchedResource.type.case === "remoteResource")
          )
            return matchedResource.type.value;
        } else if (selector && !projectId) {
          let githubFolderUri = parseGithubFolderUri(folderUri);
          if (
            (matchedResource = selector.find((item) =>
              "uri" in item.resource
                ? item.resource.uri === folderUri
                : githubFolderUri && isGithubRepoResource(item.resource)
                  ? normalizeRepoSlug(item.resource.resourceId) ===
                    normalizeRepoSlug(githubFolderUri)
                  : false
            )) &&
            matchedResource.resource.type === 1
          )
            return matchedResource;
          if (matchedResource && isGithubRepoResource(matchedResource.resource))
            return {
              defaultBranch: matchedResource.resource.defaultBranch || undefined,
            };
        }
      }, [observableState, selector, folderUri, projectId])?.defaultBranch || undefined;
    var [requestedFolderUri, setRequestedFolderUri] = React.useState();
    if (requestedFolderUri !== undefined && requestedFolderUri !== folderUri) {
      setRequestedFolderUri(undefined);
    }
    var repo = !!folderUri && requestedFolderUri === folderUri,
      refetchOnFocus = !(!folderUri || parseGithubFolderUri(folderUri)),
      enabled = repo || refetchOnFocus;
    repo = useRepoInfo(folderUri, {
      enabled: enabled,
      refetchOnMountOrArgChange: repo || 30,
      refetchOnFocus: refetchOnFocus,
    });
    refetchOnFocus = repo.currentBranch;
    var headCommit = repo.headCommit,
      refetch = repo.refetch,
      baseBranch = isLocalMode ? (refetchOnFocus ?? headCommit) : savedBranch,
      [pendingSelection, setPendingSelection] = React.useState(undefined);
    savedBranch = buildBranchSelectorState({
      mode: mode,
      repo: repo,
      savedBranch: savedBranch,
      pendingBranch:
        pendingSelection &&
        pendingSelection.projectId === projectId &&
        pendingSelection.folderUri === folderUri &&
        pendingSelection.checkoutOnSelect === !!isLocalMode &&
        pendingSelection.baseBranch === baseBranch &&
        pendingSelection.branch !== baseBranch
          ? pendingSelection.branch
          : undefined,
    });
    var saveBranch = React.useCallback(
        async (defaultBranch) => {
          if (!folderUri) throw Error("Cannot save a branch without a folder");
          if (isLocalMode) {
            if (!agentServiceContext?.checkoutCommit)
              throw Error("checkoutCommit is not available");
            await agentServiceContext.checkoutCommit(
              create(CheckoutCommitRequestSchema, {
                workspaceUri: folderUri,
                commitId: defaultBranch,
              })
            );
          } else if (projectId && observableState?.project) {
            let resources = observableState.project.projectResources?.resources ?? [],
              resourceByFolderUri = findResourceByFolderUri(resources, folderUri);
            if (
              !resourceByFolderUri ||
              (resourceByFolderUri.type.case !== "gitFolder" &&
                resourceByFolderUri.type.case !== "remoteResource")
            )
              throw Error("No git folder in this project matches the folder");
            let updatedResource = create(ResourceSchema, {
                type:
                  resourceByFolderUri.type.case === "gitFolder"
                    ? {
                        case: "gitFolder",
                        value: {
                          ...resourceByFolderUri.type.value,
                          defaultBranch: defaultBranch,
                        },
                      }
                    : {
                        case: "remoteResource",
                        value: {
                          ...resourceByFolderUri.type.value,
                          defaultBranch: defaultBranch,
                        },
                      },
              }),
              projectResourceKey = getProjectResourceKey(resourceByFolderUri) ?? folderUri,
              resources2 = replaceProjectResource(resources, projectResourceKey, updatedResource),
              updatedProject = create(ProjectSchema, {
                ...observableState.project,
                projectResources: create(ResourcesSchema, {
                  resources: resources2,
                }),
              });
            await projectManagementService.updateProject(updatedProject);
          } else if (selector && !projectId) {
            let githubFolderUri = parseGithubFolderUri(folderUri),
              updatedFolders = selector.map((item) =>
                "uri" in item.resource && item.resource.uri === folderUri
                  ? {
                      ...item,
                      defaultBranch: defaultBranch,
                    }
                  : githubFolderUri &&
                      isGithubRepoResource(item.resource) &&
                      normalizeRepoSlug(item.resource.resourceId) ===
                        normalizeRepoSlug(githubFolderUri)
                    ? {
                        ...item,
                        resource: {
                          ...item.resource,
                          defaultBranch: defaultBranch,
                        },
                      }
                    : item
              );
            dispatch(setSelectedFolders(updatedFolders));
          } else throw Error("No project to save the branch to");
        },
        [
          projectId,
          folderUri,
          isLocalMode,
          agentServiceContext,
          projectManagementService,
          observableState,
          selector,
          dispatch,
        ]
      ),
      selectionKey = `${projectId}\0${folderUri}\0${mode}`,
      [savingKey, setSavingKey] = React.useState();
    mode = savingKey === selectionKey;
    repo = React.useCallback(
      async (branch) => {
        setSavingKey(selectionKey);
        let nextPendingSelection = {
          projectId: projectId,
          folderUri: folderUri,
          checkoutOnSelect: !!isLocalMode,
          baseBranch: baseBranch,
          branch: branch,
        };
        setPendingSelection(nextPendingSelection);
        let clearPendingSelection = () => {
          setPendingSelection((prev) => (prev === nextPendingSelection ? undefined : prev));
        };
        try {
          await saveBranch(branch);
          logEvent(analyticsEvents.PROJECT_BRANCH_SAVED, {
            extra: {
              outcome: "success",
            },
          });
        } catch (error) {
          clearPendingSelection();
          recordError(uiErrorIds.PROJECT_BRANCH_SAVE_FAILED, error);
          logEvent(analyticsEvents.PROJECT_BRANCH_SAVED, {
            extra: {
              outcome: "failure",
            },
          });
          let title = `Couldn't switch to ${branch}: ${formatErrorMessage(error)}`;
          if (isLocalMode) {
            if (connectErrorFrom(error).code === 5) {
              title = `Branch ${branch} no longer exists`;
            }
          } else {
            title = `Couldn't save base branch: ${formatErrorMessage(error)}`;
          }
          showNotification({
            title: title,
            tag: "project-branch-save-error",
          });
        } finally {
          if (isLocalMode) {
            try {
              await refetch();
            } catch {}
            clearPendingSelection();
          }
          setSavingKey((prev) => (prev === selectionKey ? undefined : prev));
        }
      },
      [
        selectionKey,
        projectId,
        folderUri,
        isLocalMode,
        baseBranch,
        saveBranch,
        refetch,
        showNotification,
        recordError,
        logEvent,
      ]
    );
    refetchOnFocus = React.useCallback(async () => {
      if (folderUri) {
        if (enabled) {
          refetch();
        }
        setRequestedFolderUri(folderUri);
      }
    }, [folderUri, enabled, refetch]);
    return {
      pill: savedBranch,
      isSaving: mode,
      setBranch: repo,
      fetchBranches: refetchOnFocus,
    };
  };
  BRANCH_LIST_STATUS_LABELS = {
    loading: "Loading branches\u2026",
    failed: "Couldn't load branches",
    empty: "No branches found",
  };
  BranchPickerDropdown = ({
    branch: branch,
    options = [],
    listStatus: listStatus,
    setBranch: setBranch,
    fetchBranches: fetchBranches,
    surface: surface,
    disabled: disabled,
    offset: offset,
    repo: repo,
    side = "bottom",
    footer: footer,
    open: open,
    onOpenChange: onOpenChange,
    children: children,
  }) => {
    var logClickEvent = useLogClickEvent(),
      [internalOpen, setInternalOpen] = React.useState(false),
      isControlled = open !== undefined;
    open = isControlled ? open : internalOpen;
    var ref = React.useRef(null),
      [searchQuery, handleSearchQueryChange] = React.useState(""),
      normalizedQuery = searchQuery.trim().toLowerCase(),
      filteredOptions = normalizedQuery
        ? options.filter((item) => item.label.toLowerCase().includes(normalizedQuery))
        : options,
      handleOpenChange = React.useCallback(
        (nextOpen) => {
          if (!nextOpen || !disabled) {
            if (!isControlled) setInternalOpen(nextOpen);
            onOpenChange?.(nextOpen);
            if (nextOpen) {
              logClickEvent(analyticsEvents.PROJECT_BRANCH_PICKER_OPEN, surface, {
                extra: {
                  option_count: String(options.length),
                },
              });
              fetchBranches?.();
            } else {
              let triggerElement = ref.current,
                menuElement = (nextOpen = triggerElement?.getAttribute("aria-controls"))
                  ? document.getElementById(nextOpen)
                  : null;
              requestAnimationFrame(() => {
                var activeElement = document.activeElement;
                if (
                  document.hasFocus() &&
                  (activeElement === document.body || menuElement?.contains(activeElement))
                ) {
                  triggerElement?.focus();
                }
              });
            }
          }
        },
        [
          onOpenChange,
          disabled,
          fetchBranches,
          isControlled,
          logClickEvent,
          surface,
          options.length,
        ]
      ),
      handleSelectBranch = React.useCallback(
        (selectedBranch) => {
          if (setBranch && selectedBranch !== branch) {
            logClickEvent(analyticsEvents.PROJECT_BRANCH_CHANGED, surface, {
              extra: {
                option_count: String(options.length),
              },
            });
            setBranch(selectedBranch);
          }
        },
        [branch, setBranch, logClickEvent, surface, options.length]
      );
    filteredOptions = filteredOptions.map(
      ({ value: value, label: label, disabledReason: disabledReason }) => (
        <DropdownMenuItem
          key={value}
          data-testid="branch-option"
          selected={value === branch}
          aria-current={value === branch ? "true" : undefined}
          disabled={!setBranch || !!disabledReason}
          description={disabledReason}
          icon={
            <SymbolIcon name="graph_8" size={14} className="text-secondary-foreground shrink-0" />
          }
          onClick={() => {
            handleSelectBranch(value);
          }}
        >
          <span className="truncate" title={label}>
            {label}
          </span>
        </DropdownMenuItem>
      )
    );
    return (
      <DropdownMenu
        open={open}
        onOpenChange={handleOpenChange}
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
      >
        <DropdownMenuTrigger asChild>
          {React.cloneElement(children, {
            ref: ref,
            "aria-disabled": disabled || undefined,
          })}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-max min-w-[160px] max-w-[min(28rem,90vw)]"
          side={side}
          align="start"
          offset={offset}
        >
          {options.length > 15 && (
            <MenuSearchInput placeholder="Search branches" data-testid="branch-search" />
          )}
          <FilterableMenuList filter={false}>
            {repo && filteredOptions.length > 0 ? (
              <DropdownMenuGroup>
                <OverlayMenuGroupLabel
                  data-testid="branch-repo-label"
                  className="flex items-center gap-1.5 min-w-0"
                >
                  <span className="flex shrink-0">{repo.icon}</span>
                  <span className="truncate" title={repo.label}>
                    {repo.label}
                  </span>
                </OverlayMenuGroupLabel>
                {filteredOptions}
              </DropdownMenuGroup>
            ) : (
              filteredOptions
            )}
            {listStatus && (
              <DropdownMenuItem
                disabled
                data-testid="branch-list-status"
                icon={
                  listStatus === "loading" ? (
                    <LoadingSpinner size={14} className="shrink-0" />
                  ) : undefined
                }
              >
                {BRANCH_LIST_STATUS_LABELS[listStatus]}
              </DropdownMenuItem>
            )}
          </FilterableMenuList>
          {footer}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };
  ConfigureBranchesResourceRow = ({ resource: resource, children: children }) => (
    <div className="flex items-center justify-between gap-1.5 pl-2 pr-1.5 h-9 select-none w-full">
      <div className="flex items-center gap-1.5 min-w-0">
        {resource.type === 2 ? (
          <div className="w-4 h-4 p-0.5 flex items-center justify-center shrink-0">
            <GoogleGLogo size={12} />
          </div>
        ) : (
          <SymbolIcon name="folder" size={16} className="shrink-0" />
        )}
        <span className="truncate">{formatProjectResourceLabel(resource)}</span>
      </div>
      {children}
    </div>
  );
  NonGitResourceBranchRow = ({ resource: resource }) => {
    var id = React.useId();
    return (
      <ConfigureBranchesResourceRow resource={resource}>
        <span
          data-tooltip-id={id}
          aria-label="No branches"
          className="text-muted-foreground pr-1.5 shrink-0"
        >
          {"\u2014"}
        </span>
        <CompactTooltipBaseUi
          id={id}
          content="Worktrees are a git feature. This folder is shared as is."
        />
      </ConfigureBranchesResourceRow>
    );
  };
  ReadOnlyResourceBranchRow = ({ resource: resource }) => {
    var branchSelectorState = buildBranchSelectorState({
      mode: "previousWorktree",
      repo: useRepoInfo(
        resource.type === 1 ? resource.uri : toGithubResourceUri(resource.resourceId),
        {
          refetchOnMountOrArgChange: 30,
          refetchOnFocus: resource.type === 1,
        }
      ),
    });
    return branchSelectorState.visible ? (
      <ConfigureBranchesResourceRow resource={resource}>
        <ReadOnlyBranchPill label={branchSelectorState.label} title={branchSelectorState.title} />
      </ConfigureBranchesResourceRow>
    ) : (
      <ConfigureBranchesResourceRow resource={resource} />
    );
  };
  ReadOnlyBranchPill = ({ label: label, title: title }) => (
    <span
      title={title}
      className="px-1.5 h-7 flex items-center gap-1 text-compact text-muted-foreground select-none shrink-0"
    >
      <SymbolIcon name="graph_8" size={14} className="shrink-0" />
      <span className="truncate">{label}</span>
    </span>
  );
  EditableResourceBranchRow = ({ projectId: projectId, resource: resource, mode: mode }) => {
    var {
      pill: pill,
      isSaving: isSaving,
      setBranch: setBranch,
      fetchBranches: fetchBranches,
    } = useProjectBranchSelector({
      projectId: projectId,
      folderUri: resource.type === 1 ? resource.uri : toGithubResourceUri(resource.resourceId),
      mode: resource.type === 1 ? mode : "cloud",
    });
    return pill.visible ? (
      pill.interactive ? (
        <ConfigureBranchesResourceRow resource={resource}>
          <BranchPickerDropdown
            branch={pill.value}
            options={pill.options}
            listStatus={pill.listStatus}
            setBranch={setBranch}
            fetchBranches={fetchBranches}
            surface="configure_branches_modal"
            disabled={isSaving}
          >
            <Button
              variant="ghost"
              size="sm"
              className="outline-none px-1.5 h-7 hover:text-foreground cursor-pointer rounded-md flex items-center gap-1 !text-compact text-secondary-foreground w-fit shrink-0"
            >
              <SymbolIcon name="graph_8" size={14} className="shrink-0" />
              <span
                className={joinClassNames(
                  "select-none truncate",
                  pill.value ? "" : "text-muted-foreground"
                )}
              >
                {pill.label}
              </span>
              <SymbolIcon
                name="keyboard_arrow_down"
                size={12}
                className="text-muted-foreground shrink-0"
              />
            </Button>
          </BranchPickerDropdown>
        </ConfigureBranchesResourceRow>
      ) : (
        <ConfigureBranchesResourceRow resource={resource}>
          <ReadOnlyBranchPill label={pill.label} title={pill.title} />
        </ConfigureBranchesResourceRow>
      )
    ) : (
      <ConfigureBranchesResourceRow resource={resource} />
    );
  };
  ConfigureBranchesModal = ({
    isOpen: isOpen,
    onClose: onClose,
    projectId: projectId,
    resources: resources,
    mode = "newWorktree",
    readOnly: readOnly,
  }) => {
    var gitResources = React.useMemo(
        () =>
          resources.filter(
            (item) =>
              (item.type === 1 && !isDriveOrUserFileResource(item)) || isGithubRepoResource(item)
          ),
        [resources]
      ),
      nonGitResources = React.useMemo(
        () =>
          resources.filter(
            (item) =>
              !(item.type === 1 && !isDriveOrUserFileResource(item)) && !isGithubRepoResource(item)
          ),
        [resources]
      );
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={readOnly ? "Worktree Branches" : "Configure Branches"}
        className="rounded-md max-w-md"
      >
        <div>
          <div className="flex flex-col min-h-9 border rounded-lg overflow-hidden divide-y divide-border mb-4">
            {gitResources.map((resource) =>
              readOnly ? (
                <ReadOnlyResourceBranchRow key={getResourceUriKey(resource)} resource={resource} />
              ) : (
                <EditableResourceBranchRow
                  key={getResourceUriKey(resource)}
                  projectId={projectId}
                  resource={resource}
                  mode={mode}
                />
              )
            )}
            {nonGitResources.map((resource) => (
              <NonGitResourceBranchRow key={getResourceUriKey(resource)} resource={resource} />
            ))}
          </div>
          <div className="flex justify-end">
            <Button size="md" variant="secondary" onClick={onClose} data-autofocus="true">
              Done
            </Button>
          </div>
        </div>
      </Modal>
    );
  };
  BranchWorktreePillSelector = ({
    resourceManagementProps: resourceManagementProps,
    menuSide = "bottom",
  }) => {
    var branchPill = resourceManagementProps.branchPill,
      setBranch = resourceManagementProps.setBranch,
      fetchBranches = resourceManagementProps.fetchBranches,
      selectedEnvironment = resourceManagementProps.selectedEnvironment,
      footer = resourceManagementProps.availableEnvironments,
      availableResources = resourceManagementProps.availableResources,
      onSelectEnvironment = resourceManagementProps.onSelectEnvironment,
      onSelectNewCopy = resourceManagementProps.onSelectNewCopy,
      onSelectSot = resourceManagementProps.onSelectSot,
      showWorktree = resourceManagementProps.showWorktree,
      isSotAllowed = resourceManagementProps.isSotAllowed,
      onTriggerEnrichment = resourceManagementProps.onTriggerEnrichment,
      checked = selectedEnvironment.type === "copy",
      activeEnvironment =
        selectedEnvironment.type === "environment"
          ? footer.find((item) => item.envId === selectedEnvironment.id)
          : undefined;
    resourceManagementProps = branchPill?.label || branchPill?.value || "Select branch";
    var worktreeLabel = checked
        ? "new worktree"
        : activeEnvironment
          ? activeEnvironment.envLabel
          : undefined,
      isBranchReadOnly = !!activeEnvironment || !branchPill?.interactive,
      repo = React.useMemo(() => {
        var repoResource = availableResources?.find((item) => item.type === 1);
        return repoResource
          ? {
              label: getProjectResourceLabel(repoResource),
              icon: renderProjectResourceIcon(repoResource),
            }
          : undefined;
      }, [availableResources]),
      title = useKeybindingLabel("toggleEnvironmentSelector"),
      handleCheckedChange =
        repo && branchPill?.title
          ? `${repo.label} \u00b7 ${branchPill.title}`
          : (repo?.label ?? branchPill?.title);
    title = title ? `${handleCheckedChange} (${title})` : handleCheckedChange;
    var [open, handleOpenChange] = React.useState(false),
      fetchBranches2 = React.useCallback(async () => {
        onTriggerEnrichment?.();
        await fetchBranches?.();
      }, [fetchBranches, onTriggerEnrichment]);
    handleCheckedChange = React.useCallback(() => {
      handleOpenChange((prevOpen) => {
        if ((prevOpen = !prevOpen)) {
          fetchBranches2();
        }
        return prevOpen;
      });
    }, [fetchBranches2]);
    useCommandHandler("toggleEnvironmentSelector", handleCheckedChange);
    handleCheckedChange = React.useCallback(
      (nextChecked) => {
        if (nextChecked) {
          if (showWorktree !== false) {
            onSelectNewCopy();
          }
        } else {
          if (isSotAllowed !== false) {
            onSelectSot();
          }
        }
      },
      [isSotAllowed, onSelectNewCopy, onSelectSot, showWorktree]
    );
    footer = (
      <>
        <MenuSeparator />
        <OverlayMenuCheckboxItem
          checked={checked}
          disabled={checked ? isSotAllowed === false : showWorktree === false}
          onCheckedChange={handleCheckedChange}
        >
          <span className="flex items-center gap-2 min-w-0">
            <SymbolIcon name="call_split" size={14} className="shrink-0" />
            <span className="flex flex-col min-w-0">
              <span className="truncate">Work in a New Worktree</span>
              <span className="text-sm text-muted-foreground truncate">
                Keeps your checkout untouched
              </span>
            </span>
          </span>
        </OverlayMenuCheckboxItem>
        {footer.length > 0 && (
          <>
            <MenuSeparator />
            <DropdownMenuGroup>
              <OverlayMenuGroupLabel>Previous Worktrees</OverlayMenuGroupLabel>
              {footer.map((item) => (
                <DropdownMenuItem
                  key={item.envId}
                  selected={activeEnvironment?.envId === item.envId}
                  icon={<SymbolIcon name="call_split" size={14} />}
                  onClick={() => {
                    if (activeEnvironment?.envId === item.envId && isSotAllowed !== false) {
                      onSelectSot();
                    } else {
                      onSelectEnvironment(item.envId);
                    }
                  }}
                >
                  {item.envLabel}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </>
        )}
      </>
    );
    return (
      <BranchPickerDropdown
        branch={branchPill?.value}
        options={branchPill?.options}
        setBranch={isBranchReadOnly ? undefined : setBranch}
        fetchBranches={fetchBranches2}
        surface="branch_worktree_pill"
        side={menuSide}
        repo={repo}
        open={open}
        onOpenChange={handleOpenChange}
        footer={footer}
      >
        <NewConversationToolbarButton
          type="button"
          aria-label={`Branch, current: ${resourceManagementProps}${worktreeLabel ? `, ${worktreeLabel}` : ""}`}
          title={title}
          data-testid="branch-pill-trigger"
          data-branch-readonly={isBranchReadOnly ? "true" : undefined}
        >
          <SymbolIcon name="graph_8" size={14} className="shrink-0" />
          <span className="select-none truncate min-w-0 max-w-40" data-testid="branch-pill-label">
            {resourceManagementProps}
          </span>
          {worktreeLabel && (
            <span className="select-none truncate min-w-0 max-w-32 text-muted-foreground">
              {"\u00b7 "}
              {worktreeLabel}
            </span>
          )}
          <SymbolIcon name="keyboard_arrow_down" size={14} className="ml-auto shrink-0" />
        </NewConversationToolbarButton>
      </BranchPickerDropdown>
    );
  };
  JjWorktreeSelector = ({ resourceManagementProps: resourceManagementProps, menuSide = "top" }) => {
    var {
        selectedEnvironment: selectedEnvironment,
        onSelectNewCopy: onSelectNewCopy,
        onSelectSot: onSelectSot,
        onSelectJjWorktree: onSelectJjWorktree,
        availableResources = [],
        availableEnvironments = [],
      } = resourceManagementProps,
      { getJJWorktrees: getJJWorktrees } = useAgentServiceContext(),
      { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
      recordError = useRecordError(),
      logClickEvent = useLogClickEvent(),
      [open, setOpen] = React.useState(false),
      [worktreeData, setWorktreeData] = React.useState(null),
      [isLoading, setIsLoading] = React.useState(false),
      [fetchError, setFetchError] = React.useState(null),
      repoUri = React.useMemo(() => {
        for (let resource of availableResources)
          if ("uri" in resource && resource.uri) return resource.uri;
      }, [availableResources]);
    React.useEffect(() => {
      if (!repoUri) {
        recordError(
          uiErrorIds.WORKTREE_SELECTOR_MISSING_MAIN_WORKSPACE_URI,
          Error("No main workspace URI found for JJ worktree selector")
        );
      }
    }, [repoUri, recordError]);
    var ref = React.useRef(0),
      fetchWorktrees = React.useCallback(async () => {
        if (repoUri) {
          var requestId = ++ref.current;
          setIsLoading(true);
          setFetchError(null);
          try {
            let jJWorktrees = await getJJWorktrees({
              repoUri: repoUri,
            });
            if (requestId === ref.current) {
              setWorktreeData({
                repoUri: repoUri,
                worktrees: jJWorktrees.worktrees,
              });
            }
          } catch (error) {
            undefined;
            recordError(uiErrorIds.WORKTREE_FETCH_FAILED, error);
            if (requestId === ref.current) {
              setFetchError(stripErrorId(formatErrorMessage(error)));
            }
          } finally {
            if (requestId === ref.current) {
              setIsLoading(false);
            }
          }
        }
      }, [getJJWorktrees, repoUri, recordError]),
      handleOpenChange = React.useCallback(
        (nextOpen) => {
          if (nextOpen) {
            fetchWorktrees();
          }
          setOpen(nextOpen);
        },
        [fetchWorktrees]
      );
    resourceManagementProps = useKeybindingLabel("toggleEnvironmentSelector");
    var id = React.useId();
    useCommandHandler("toggleEnvironmentSelector", () => {
      handleOpenChange(!open);
    });
    var finalFocus = React.useCallback(
        () => getLexicalEditor()?.getRootElement() ?? true,
        [getLexicalEditor]
      ),
      previousWorktrees = React.useMemo(() => {
        if (!worktreeData || worktreeData.repoUri !== repoUri) return [];
        var worktrees = worktreeData.worktrees,
          mainWorkspaceName = extractGoogleWorkspaceName(repoUri);
        return worktrees.filter(
          (item) =>
            extractGoogleWorkspaceName(item.uri)?.toLowerCase() !== mainWorkspaceName?.toLowerCase()
        );
      }, [worktreeData, repoUri]),
      selectedLabel = React.useMemo(() => {
        switch (selectedEnvironment.type) {
          case "sot":
            return "Local";
          case "copy":
            return "New Worktree";
          case "environment":
            let matchedEnvironment = availableEnvironments.find(
              (item) => item.type === "environment" && item.envId === selectedEnvironment.id
            );
            return matchedEnvironment && matchedEnvironment.type === "environment"
              ? matchedEnvironment.envLabel
              : selectedEnvironment.id;
          case "jj_worktree":
            return (
              extractGoogleWorkspaceName(selectedEnvironment.worktreeUri) ?? "Unknown Worktree"
            );
          default:
            return "Local";
        }
      }, [selectedEnvironment, availableEnvironments]);
    return (
      <div className="flex items-center gap-0.5 min-w-0">
        <DropdownMenu open={open} onOpenChange={handleOpenChange}>
          <DropdownMenuTrigger asChild>
            <NewConversationToolbarButton
              aria-label="Select Worktree"
              data-testid="jj-worktree-selector-trigger"
              data-tooltip-id={id}
            >
              {selectedEnvironment.type !== "sot" && (
                <SymbolIcon name="call_split" size={14} className="shrink-0" />
              )}
              <span
                data-testid="jj-worktree-selector-label"
                className="select-none truncate min-w-0 max-w-48"
              >
                {selectedLabel}
              </span>
              <SymbolIcon name="keyboard_arrow_down" size={14} className="ml-auto shrink-0" />
            </NewConversationToolbarButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            data-testid="jj-worktree-menu"
            className="w-80"
            side={menuSide}
            align="start"
            finalFocus={finalFocus}
          >
            <DropdownMenuItem
              icon={<SymbolIcon name="computer" size={14} />}
              selected={selectedEnvironment.type === "sot"}
              onClick={() => {
                logClickEvent(analyticsEvents.WORKTREE_SELECTOR_TOGGLE, "jj_worktree_selector", {
                  extra: {
                    enabled: "false",
                    selection: "local",
                  },
                });
                onSelectSot();
              }}
            >
              Local
            </DropdownMenuItem>
            <DropdownMenuItem
              icon={<SymbolIcon name="call_split" size={14} />}
              selected={selectedEnvironment.type === "copy"}
              onClick={() => {
                logClickEvent(analyticsEvents.WORKTREE_SELECTOR_TOGGLE, "jj_worktree_selector", {
                  extra: {
                    workspace_type: "jj_worktree",
                    enabled: "true",
                  },
                });
                onSelectNewCopy();
              }}
            >
              New Worktree
            </DropdownMenuItem>
            <MenuSeparator />
            <OverlayMenuSubmenu title="Previous Worktrees">
              <OverlayMenuSubmenuTrigger
                data-testid="jj-previous-worktrees-trigger"
                selected={selectedEnvironment.type === "jj_worktree"}
              >
                <SymbolIcon
                  name="history"
                  size={14}
                  className="shrink-0 text-secondary-foreground"
                />
                <span className="truncate">Previous Worktrees</span>
              </OverlayMenuSubmenuTrigger>
              <DropdownMenuContent
                data-testid="jj-previous-worktrees-menu"
                side="right"
                align="start"
                collisionBoundary="viewport"
                className="w-80 max-h-96"
              >
                {fetchError ? (
                  <div className="text-sm px-2 py-1.5 text-destructive font-medium whitespace-pre-wrap">
                    {fetchError}
                  </div>
                ) : isLoading && previousWorktrees.length === 0 ? (
                  <div className="text-sm px-2 py-1.5 text-muted-foreground italic">
                    Loading worktrees...
                  </div>
                ) : previousWorktrees.length === 0 ? (
                  <div className="text-sm px-2 py-1 text-muted-foreground">
                    No previous worktrees
                  </div>
                ) : (
                  previousWorktrees.map((item) => {
                    var uri = item.uri,
                      worktreeName = extractGoogleWorkspaceName(item.uri) ?? item.uri;
                    return React.createElement(
                      DropdownMenuItem,
                      {
                        key: uri,
                        "data-testid": "jj-previous-worktree-option",
                        ["data-worktree-name"]: worktreeName,
                        description: item.baseCommitDescription || undefined,
                        selected:
                          selectedEnvironment.type === "jj_worktree" &&
                          selectedEnvironment.worktreeUri === uri,
                        onClick: () => {
                          logClickEvent(
                            analyticsEvents.WORKTREE_SELECTOR_TOGGLE,
                            "jj_worktree_selector",
                            {
                              extra: {
                                workspace_type: "jj_worktree",
                                enabled: "true",
                                selection: "previous_worktree",
                              },
                            }
                          );
                          onSelectJjWorktree?.(uri);
                        },
                      },
                      <span className="truncate">{worktreeName}</span>
                    );
                  })
                )}
              </DropdownMenuContent>
            </OverlayMenuSubmenu>
          </DropdownMenuContent>
        </DropdownMenu>
        <CompactTooltipBaseUi id={id} place="top">
          <div className="text-sm flex flex-col gap-0.5">
            <span className="font-semibold">{selectedLabel}</span>
            <span className="opacity-70">
              Select Worktree{resourceManagementProps ? ` (${resourceManagementProps})` : ""}
            </span>
          </div>
        </CompactTooltipBaseUi>
      </div>
    );
  };
  AlignedPopoverItem = ({
    title: title,
    subtitle: subtitle,
    onClick: onClick,
    className = "",
    icon: icon,
    disabled: disabled,
    selected = false,
  }) => (
    <PopoverItem
      onClick={onClick}
      icon={icon}
      subtitle={subtitle}
      disabled={disabled}
      selected={selected}
      className={joinClassNames("!items-start", className)}
    >
      {title}
    </PopoverItem>
  );
  LocalCheckoutOptionItem = ({
    availableResources = [],
    onSelectSot: onSelectSot,
    setIsOpen: setIsOpen,
  }) => {
    var logClickEvent = useLogClickEvent(),
      localResources = availableResources.filter(isLocalCheckoutResource);
    availableResources =
      localResources.length >= 2
        ? `Work locally on ${localResources.map((item) => formatProjectResourceLabel(item)).join(", ")}`
        : undefined;
    return (
      <AlignedPopoverItem
        title="Local Checkout"
        icon={<SymbolIcon name="computer" size={14} className="mt-0.5" />}
        subtitle={availableResources}
        onClick={() => {
          logClickEvent(analyticsEvents.WORKTREE_SELECTOR_TOGGLE, "local_sot_item", {
            extra: {
              enabled: "false",
              selection: "local",
              local_count: String(localResources.length),
            },
          });
          onSelectSot();
          setIsOpen(false);
        }}
      />
    );
  };
  NewWorktreeOptionItem = ({
    availableResources = [],
    rawResources = [],
    onSelectNewCopy: onSelectNewCopy,
    setIsOpen: setIsOpen,
    disabledSubtitle: disabledSubtitle,
  }) => {
    var logClickEvent = useLogClickEvent(),
      forkableResources = availableResources.filter(isWorktreeCapableResource);
    if (!(forkableResources.length > 0))
      return (
        <AlignedPopoverItem
          title="New Worktree"
          icon={<SymbolIcon name="call_split" size={14} className="mt-0.5" />}
          subtitle={disabledSubtitle}
          disabled
          onClick={() => {}}
        />
      );
    disabledSubtitle = availableResources.some((item) => item.type === 2);
    var reusedResources = availableResources.filter(
      (item) => isLocalCheckoutResource(item) && !isWorktreeCapableResource(item)
    );
    availableResources = disabledSubtitle || availableResources.length >= 2;
    var google3Resources = forkableResources.filter((item) => item.type === 2),
      gitResources = forkableResources.filter((item) => item.type === 1);
    rawResources = rawResources.find((item) => item.type.case === "google3");
    var forkType =
      rawResources?.type.case === "google3" ? rawResources.type.value.forkType : undefined;
    rawResources = "Fig";
    if (forkType === 1) {
      rawResources = "Piper";
    } else {
      if (forkType === 2) {
        rawResources = "JJ";
      }
    }
    forkType = [];
    if (google3Resources.length > 0) {
      forkType.push(
        `Automatically create a new ${rawResources} workspace when the conversation starts`
      );
    }
    if (gitResources.length > 0) {
      forkType.push(
        `Worktree from ${gitResources.map((item) => formatProjectResourceLabel(item)).join(", ")}`
      );
    }
    availableResources = availableResources
      ? reusedResources.length > 0
        ? `${forkType.join(", ")}, and reuse ${reusedResources.map((item) => formatProjectResourceLabel(item)).join(", ")}`
        : forkType.join(", ")
      : undefined;
    return (
      <AlignedPopoverItem
        title={disabledSubtitle ? "New Workspace" : "New Worktree"}
        icon={<SymbolIcon name="call_split" size={14} className="mt-0.5" />}
        subtitle={availableResources}
        onClick={() => {
          logClickEvent(analyticsEvents.WORKTREE_SELECTOR_TOGGLE, "new_worktree_item", {
            extra: {
              enabled: "true",
              forkable_count: String(forkableResources.length),
              git_folder_count: String(gitResources.length),
              google3_count: String(google3Resources.length),
              reused_folder_count: String(reusedResources.length),
            },
          });
          onSelectNewCopy();
          setIsOpen(false);
        }}
      />
    );
  };
  ResourcesTooltipContent = ({ resources: resources, mode: mode }) => {
    resources = filterResourcesForMode(resources, mode);
    return resources.length < 2 ? null : (
      <div className="flex flex-col gap-0.5 text-sm py-0.5 px-1 max-w-xs">
        <div className="flex flex-col gap-px">
          {resources.map((item, key) => {
            if (item.type === 2)
              return (
                <div key={key} className="flex items-center gap-1 truncate">
                  <SymbolIcon name="call_split" size={14} />
                  <span className="truncate">New Fig Workspace</span>
                </div>
              );
            var title =
                "uri" in item && item.uri
                  ? parseUri(item.uri).fsPath
                  : formatProjectResourceLabel(item),
              createElement = React.createElement;
            item =
              item.type !== 1 || isDriveOrUserFileResource(item) || mode !== "copy" ? (
                renderProjectResourceIcon(item)
              ) : (
                <SymbolIcon name="call_split" size={14} />
              );
            return createElement.call(
              React,
              "div",
              {
                key: key,
                className: "flex items-center gap-1 truncate",
                title: title,
              },
              item,
              <span className="truncate">{title}</span>
            );
          })}
        </div>
      </div>
    );
  };
  getEnvironmentDisplayLabel = (
    selectedEnvironment,
    availableEnvironments,
    availableResources = []
  ) => {
    switch (selectedEnvironment.type) {
      case "sot":
        return "Local Checkout";
      case "copy":
        return availableResources.some((item) => item.type === 2)
          ? "New Workspace"
          : "New Worktree";
      case "environment":
        return (availableEnvironments = availableEnvironments.find(
          (item) => item.envId === selectedEnvironment.id
        ))
          ? availableEnvironments.envLabel
          : "Unknown Environment";
      case "jj_worktree":
        return `Work in ${selectedEnvironment.worktreeUri}`;
      case "cloud":
        return "Remote";
      default:
        return "Unknown Environment";
    }
  };
  TriggerButton = React.forwardRef(
    ({ children: children, className: className, type = "button", ...restProps }, ref) => (
      <NewConversationToolbarButton ref={ref} type={type} className={className} {...restProps}>
        {children}
      </NewConversationToolbarButton>
    )
  );
  TriggerButton.displayName = "TriggerButton";
  ProjectEnvironmentSelector2 = ({
    resourceManagementProps: resourceManagementProps,
    dropdownPlacement: dropdownPlacement,
    disabledWorktreeSubtitle: disabledWorktreeSubtitle,
  }) => {
    var availableEnvironments = resourceManagementProps.availableEnvironments,
      selectedEnvironment = resourceManagementProps.selectedEnvironment,
      onSelectEnvironment = resourceManagementProps.onSelectEnvironment,
      onSelectNewCopy = resourceManagementProps.onSelectNewCopy,
      onSelectSot = resourceManagementProps.onSelectSot,
      availableResources = resourceManagementProps.availableResources,
      isSotAllowed = resourceManagementProps.isSotAllowed,
      onTriggerEnrichment = resourceManagementProps.onTriggerEnrichment,
      WorkspaceBindings = useBuildBindings()?.workspaces,
      [open, setIsOpen] = React.useState(false),
      [value, setValue] = React.useState(""),
      filteredEnvironments = React.useMemo(
        () =>
          value
            ? availableEnvironments.filter((item) =>
                item.envLabel.toLowerCase().includes(value.toLowerCase())
              )
            : availableEnvironments,
        [availableEnvironments, value]
      ),
      sotResources = React.useMemo(
        () => filterResourcesForMode(availableResources, "sot"),
        [availableResources]
      ),
      copyResources = React.useMemo(
        () => filterResourcesForMode(availableResources, "copy"),
        [availableResources]
      ),
      hasWorkspaceResource = React.useMemo(
        () => availableResources?.some((item) => item.type === 2),
        [availableResources]
      ),
      id = React.useId(),
      id2 = React.useId(),
      keybindingLabel = useKeybindingLabel("toggleEnvironmentSelector"),
      id3 = React.useId(),
      isJjWorktree = React.useMemo(() => {
        var filteredResources = availableResources?.filter((item) => item.type === 3);
        return filteredResources && filteredResources.length !== 0
          ? filteredResources.every((item) => item.vcsType === 3)
          : false;
      }, [availableResources]),
      isFigShare = React.useMemo(() => {
        var filteredResources = availableResources?.filter((item) => item.type === 3);
        return filteredResources && filteredResources.length !== 0
          ? filteredResources.every((item) => item.vcsType === 2)
          : false;
      }, [availableResources]),
      ref = React.useRef(onTriggerEnrichment);
    React.useEffect(() => {
      ref.current = onTriggerEnrichment;
    }, [onTriggerEnrichment]);
    var onOpenChange = React.useCallback((nextOpen) => {
      setIsOpen(nextOpen);
      if (nextOpen) {
        ref.current?.();
      } else {
        setValue("");
      }
    }, []);
    useCommandHandler(
      isJjWorktree || resourceManagementProps.isSingleGitFolder
        ? undefined
        : "toggleEnvironmentSelector",
      () => {
        setIsOpen((prev) => !prev);
      }
    );
    if (isJjWorktree)
      dropdownPlacement = (
        <JjWorktreeSelector
          resourceManagementProps={resourceManagementProps}
          menuSide={dropdownPlacement?.startsWith("bottom") ? "bottom" : "top"}
        />
      );
    else if (isFigShare && WorkspaceBindings)
      dropdownPlacement = (
        <WorkspaceBindings.FigShareSelector
          selectedEnvironment={selectedEnvironment}
          onSelectNewCopy={onSelectNewCopy}
          onSelectSot={onSelectSot}
        />
      );
    else if (selectedEnvironment.type === "cloud")
      dropdownPlacement = (
        <div className="flex items-center gap-0.5 min-w-0">
          {resourceManagementProps.renderCloudRowTrailingContent?.()}
        </div>
      );
    else if (resourceManagementProps.isSingleGitFolder)
      dropdownPlacement = (
        <BranchWorktreePillSelector
          resourceManagementProps={resourceManagementProps}
          menuSide={dropdownPlacement?.startsWith("top") ? "top" : "bottom"}
        />
      );
    else {
      var createElement = (isFigShare = isJjWorktree = WorkspaceBindings = React.createElement);
      a: switch (selectedEnvironment.type) {
        case "sot":
          var environmentIcon = <SymbolIcon name="computer" size={14} className="shrink-0" />;
          break a;
        default:
          environmentIcon = <SymbolIcon name="call_split" size={14} className="shrink-0" />;
      }
      dropdownPlacement = WorkspaceBindings.call(
        React,
        "div",
        {
          className: "flex items-center gap-0.5 min-w-0",
        },
        isJjWorktree.call(
          React,
          Popover,
          {
            open: open,
            onOpenChange: onOpenChange,
            placement: dropdownPlacement,
            openOnMouseDown: true,
          },
          isFigShare.call(
            React,
            PopoverTrigger2,
            {
              asChild: true,
            },
            createElement.call(
              React,
              TriggerButton,
              {
                "aria-label": "Select Environment",
                "data-tooltip-id": id3,
              },
              environmentIcon,
              <span className="select-none truncate min-w-0 max-w-36">
                {getEnvironmentDisplayLabel(
                  selectedEnvironment,
                  availableEnvironments,
                  availableResources
                )}
              </span>,
              <SymbolIcon name="keyboard_arrow_down" size={14} className="ml-auto shrink-0" />
            )
          ),
          <PopoverContent className="w-80" scrollable>
            {isSotAllowed !== false && (
              <>
                <div data-tooltip-id={sotResources.length >= 2 ? id : undefined} className="w-full">
                  <LocalCheckoutOptionItem
                    availableResources={availableResources}
                    onSelectSot={onSelectSot}
                    setIsOpen={setIsOpen}
                  />
                </div>
                {sotResources.length >= 2 && (
                  <CompactTooltipBaseUi id={id} place="right" noFade>
                    <ResourcesTooltipContent resources={availableResources} mode="sot" />
                  </CompactTooltipBaseUi>
                )}
              </>
            )}
            <>
              <div data-tooltip-id={copyResources.length >= 2 ? id2 : undefined} className="w-full">
                <NewWorktreeOptionItem
                  availableResources={availableResources}
                  rawResources={resourceManagementProps.rawResources}
                  onSelectNewCopy={onSelectNewCopy}
                  setIsOpen={setIsOpen}
                  disabledSubtitle={disabledWorktreeSubtitle}
                />
              </div>
              {copyResources.length >= 2 && (
                <CompactTooltipBaseUi id={id2} place="right" noFade>
                  <ResourcesTooltipContent resources={availableResources} mode="copy" />
                </CompactTooltipBaseUi>
              )}
            </>
            {availableEnvironments.length > 0 ? (
              <>
                <div className="border-t border-border w-full my-1" />
                {availableEnvironments.length > 5 ? (
                  <div className="p-1">
                    <div className="relative flex items-center h-8 w-full rounded-md bg-transparent border border-border transition-colors">
                      <SymbolIcon
                        name="search"
                        size={16}
                        className="absolute left-2 text-muted-foreground"
                      />
                      <input
                        type="text"
                        placeholder={
                          hasWorkspaceResource
                            ? "Search past workspaces..."
                            : "Search past worktrees..."
                        }
                        value={value}
                        onChange={(event) => setValue(event.target.value)}
                        className="w-full h-full select-none !pl-7 pr-3 placeholder:text-placeholder bg-transparent outline-none text-sm rounded-md"
                        data-arrow-nav
                        data-autofocus="true"
                        onKeyDown={(event) => {
                          if (event.key === "Enter") {
                            let firstEnvironment = filteredEnvironments[0];
                            if (firstEnvironment) {
                              event.preventDefault();
                              onSelectEnvironment(firstEnvironment.envId);
                              setIsOpen(false);
                            }
                          }
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-sm px-2 pt-1 pb-1 text-muted-foreground font-medium">
                    {hasWorkspaceResource ? "Workspaces" : "Previous Worktrees"}
                  </div>
                )}
                {filteredEnvironments.length === 0 ? (
                  <div className="text-sm px-2 py-1 text-muted-foreground">
                    No environments found
                  </div>
                ) : (
                  filteredEnvironments.map((item) => {
                    var hasMultipleSotResources =
                      filterResourcesForMode(item.resources, "sot").length >= 2;
                    return (
                      <React.Fragment key={item.envId}>
                        <PopoverItem
                          selected={
                            selectedEnvironment.type === "environment" &&
                            selectedEnvironment.id === item.envId
                          }
                          onClick={() => {
                            onSelectEnvironment(item.envId);
                            setIsOpen(false);
                          }}
                          className="flex-col !items-start"
                          data-tooltip-id={
                            hasMultipleSotResources ? `env-tooltip-${item.envId}` : undefined
                          }
                        >
                          {item.envLabel}
                        </PopoverItem>
                        {hasMultipleSotResources && (
                          <CompactTooltipBaseUi
                            id={`env-tooltip-${item.envId}`}
                            place="right"
                            noFade
                          >
                            <ResourcesTooltipContent resources={item.resources} mode="sot" />
                          </CompactTooltipBaseUi>
                        )}
                      </React.Fragment>
                    );
                  })
                )}
              </>
            ) : null}
          </PopoverContent>
        ),
        (() => {
          if (selectedEnvironment.type === "environment") {
            let matchedEnvironment = availableEnvironments.find(
              (item) => item.envId === selectedEnvironment.id
            );
            if (matchedEnvironment?.renderRightContent)
              return matchedEnvironment.renderRightContent();
          } else if (selectedEnvironment.type === "copy") {
            if (resourceManagementProps.renderCopyRowTrailingContent)
              return resourceManagementProps.renderCopyRowTrailingContent();
          } else if (
            selectedEnvironment.type === "sot" &&
            resourceManagementProps.renderSotRowTrailingContent
          )
            return resourceManagementProps.renderSotRowTrailingContent();
          return null;
        })(),
        <CompactTooltipBaseUi id={id3} place="top">
          <div className="text-sm flex flex-col gap-0.5">
            <span className="font-semibold">
              {getEnvironmentDisplayLabel(
                selectedEnvironment,
                availableEnvironments,
                availableResources
              )}
            </span>
            <span className="opacity-70">
              Select Environment{keybindingLabel ? ` (${keybindingLabel})` : ""}
            </span>
          </div>
        </CompactTooltipBaseUi>
      );
    }
    return dropdownPlacement;
  };
  ProjectBranchSelector = ({
    availableResources: availableResources,
    pill: pill,
    isSaving = false,
    setBranch: setBranch,
    fetchBranches: fetchBranches,
    projectId: projectId,
    mode = "newWorktree",
  }) => {
    var disabled = mode === "previousWorktree",
      [isOpen, setIsOpen] = React.useState(false),
      logClickEvent = useLogClickEvent(),
      handleClose = React.useCallback(() => {
        setIsOpen(false);
      }, []),
      repo = React.useMemo(
        () =>
          availableResources?.filter((item) => item.type === 1 || isGithubRepoResource(item)) ?? [],
        [availableResources]
      ),
      length = repo.length,
      handleClick = React.useCallback(() => {
        logClickEvent(analyticsEvents.CONFIGURE_BRANCHES_OPEN, "project_branch_selector", {
          extra: {
            git_folder_count: String(length),
            folder_count: String(availableResources?.length ?? 0),
          },
        });
        setIsOpen(true);
      }, [logClickEvent, length, availableResources]);
    if (length === 1) {
      if (!pill?.visible) return null;
      projectId = getBranchSelectorAriaLabel(mode);
      repo = {
        label: getProjectResourceLabel(repo[0]),
        icon: renderProjectResourceIcon(repo[0]),
      };
      mode = pill.title ? `${repo.label} \u00b7 ${pill.title}` : repo.label;
      return pill.interactive ? (
        <BranchPickerDropdown
          branch={pill?.value}
          options={pill?.options}
          listStatus={pill.listStatus}
          setBranch={setBranch}
          fetchBranches={fetchBranches}
          surface="project_branch_selector"
          disabled={isSaving}
          offset={6}
          repo={repo}
        >
          <TriggerButton data-testid="branch-pill-trigger" aria-label={projectId} title={mode}>
            {isSaving ? (
              <LoadingSpinner size={14} className="shrink-0" />
            ) : (
              <SymbolIcon name="graph_8" size={14} className="shrink-0" />
            )}
            <span className="select-none truncate min-w-0 max-w-48">{pill.label}</span>
            <SymbolIcon name="keyboard_arrow_down" size={14} className="ml-auto shrink-0" />
          </TriggerButton>
        </BranchPickerDropdown>
      ) : (
        <TriggerButton
          disabled={disabled}
          aria-disabled
          data-testid={disabled ? undefined : "branch-pill-trigger"}
          aria-label={projectId}
          title={mode}
          className="opacity-60 cursor-default"
        >
          <SymbolIcon name="graph_8" size={14} className="shrink-0" />
          <span className="select-none truncate min-w-0 max-w-48">{pill.label}</span>
        </TriggerButton>
      );
    }
    return length > 1 ? (
      <>
        <TriggerButton
          onClick={handleClick}
          title={disabled ? "View Branches" : "Configure Branches"}
        >
          <SymbolIcon name="graph_8" size={14} className="shrink-0" />
          <span className="select-none truncate min-w-0 ml-0.5">
            {disabled ? "View Branches" : "Configure Branches"}
          </span>
        </TriggerButton>
        <ConfigureBranchesModal
          isOpen={isOpen}
          onClose={handleClose}
          projectId={projectId}
          resources={availableResources ?? []}
          mode={mode}
          readOnly={disabled}
        />
      </>
    ) : null;
  };
  EMPTY_RECENT_WORKSPACES = [];
  recentWorkspacesCache = new WeakMap();
  EnvironmentWorktreeToggle = ({ envId: envId, projectId: projectId }) => {
    var projectManagementService = useProjectManagementService(),
      dispatch = useDispatch(),
      checked = !!(
        useSelector((state) => state.newConvoResourceSelector.environmentConfigById)[envId] ?? {}
      ).useWorktree;
    React.useEffect(() => {
      if (projectId) {
        projectManagementService.enrichEnvironment(projectId, envId);
      }
    }, [projectManagementService, projectId, envId]);
    var isFigShare = React.useMemo(() => {
        if (projectId) return projectManagementService.getProjectStateProvider(projectId);
      }, [projectManagementService, projectId]),
      observableState = useObservableState(isFigShare),
      tooltip = React.useMemo(
        () => observableState?.resolvedResourcesByEnvironment?.[envId] ?? [],
        [observableState, envId]
      );
    isFigShare = tooltip.some((item) => item.type === 3 && item.vcsType === 2);
    tooltip = tooltip.some((item) => item.type === 3 && item.vcsType === 3);
    if (!isFigShare && !tooltip) return null;
    tooltip = isFigShare ? "Create a Fig shared workspace" : "Create a JJ worktree";
    return (
      <div className="flex items-center gap-1.5 pl-2 pr-2 h-6 text-sm group-data-[scope-size=base]/scope:h-7 group-data-[scope-size=base]/scope:text-base text-muted-foreground select-none ml-1 min-w-0">
        <span className="flex items-center gap-1 min-w-0 truncate">
          <span className="truncate font-medium">{isFigShare ? "Fig share" : "JJ worktree"}</span>
        </span>
        <ToggleSwitch
          checked={checked}
          onCheckedChange={(useWorktree) => {
            dispatch(
              setEnvironmentConfig({
                id: envId,
                config: {
                  useWorktree: useWorktree,
                },
              })
            );
          }}
          tooltip={tooltip}
          size="small"
        />
      </div>
    );
  };
  EMPTY_PROJECT_ENVIRONMENTS = [];
  EMPTY_PROJECT_CACHE_KEY = {};
  projectEnvironmentsCache = new WeakMap();
  ModelQuotaUsagePanel = () => {
    var cloudCodeService = useCloudCodeService(),
      isMobileLayout = !!cachedQuotaGroups,
      [quotaGroups, setQuotaGroups] = React.useState(cachedQuotaGroups),
      [isLoading, setIsLoading] = React.useState(!isMobileLayout),
      [isRefreshing, setIsRefreshing] = React.useState(isMobileLayout);
    React.useEffect(() => {
      var isMounted = true,
        hasFetchCompleted = false,
        pendingQuotaPromise = isQuotaRefreshForced ? undefined : inFlightQuotaSummaryPromise;
      if (!cachedQuotaGroups && pendingQuotaPromise) {
        pendingQuotaPromise.then((result) => {
          if (isMounted && !hasFetchCompleted && result.length > 0) {
            setQuotaGroups((prev) => prev ?? result);
            setIsLoading(false);
            setIsRefreshing(true);
          }
        });
      }
      if (cachedQuotaGroups) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      fetchUserQuotaSummary(cloudCodeService, true)
        .then((result) => {
          if (isMounted) {
            setQuotaGroups(result);
          }
        })
        .finally(() => {
          hasFetchCompleted = true;
          if (isMounted) {
            setIsLoading(false);
            setIsRefreshing(false);
          }
        });
      return () => {
        isMounted = false;
      };
    }, [cloudCodeService]);
    isMobileLayout = useIsMobileLayout();
    var nonEmptyQuotaGroups =
        quotaGroups?.filter((item) => item.buckets && item.buckets.length > 0) ?? [],
      hasQuotaGroups = nonEmptyQuotaGroups.length > 0;
    return (
      <div className="flex flex-col min-h-0 select-none">
        <div className="flex items-center justify-between gap-2 px-2 pb-1 text-sm font-medium text-muted-foreground">
          <span>{isMobileLayout ? null : "Usage"}</span>
          <span
            role="status"
            aria-live="polite"
            className="flex w-3 h-3 shrink-0 items-center justify-center"
          >
            {hasQuotaGroups && isRefreshing && (
              <span data-testid="model-quota-refreshing" className="flex">
                <LoadingSpinner size={12} className="text-muted-foreground" aria-hidden="true" />
                <span className="sr-only">Refreshing...</span>
              </span>
            )}
          </span>
        </div>
        {hasQuotaGroups ? (
          <div className="flex flex-col gap-1 min-h-0 overflow-y-auto custom-scrollbar">
            {nonEmptyQuotaGroups.map((item, index) => {
              var bucket = item.buckets ?? [];
              return bucket.length === 1 ? (
                ((bucket = bucket[0]),
                (
                  <QuotaBucketRow
                    key={item.displayName || index}
                    bucket={bucket}
                    title={item.displayName || formatQuotaWindowLabel(bucket)}
                    detail={item.displayName ? formatQuotaWindowLabel(bucket) : undefined}
                  />
                ))
              ) : (
                <DropdownMenuGroup key={item.displayName || index}>
                  {item.displayName && (
                    <OverlayMenuGroupLabel className="!pt-1 !pb-0 !text-foreground">
                      {item.displayName}
                    </OverlayMenuGroupLabel>
                  )}
                  {bucket.map((bucket, index) => (
                    <QuotaBucketRow
                      key={bucket.bucketId || index}
                      bucket={bucket}
                      title={formatQuotaWindowLabel(bucket)}
                      nested={!!item.displayName}
                    />
                  ))}
                </DropdownMenuGroup>
              );
            })}
          </div>
        ) : isLoading || isRefreshing ? (
          <div
            role="status"
            aria-live="polite"
            data-testid="model-quota-refreshing"
            className="flex flex-col items-center justify-center gap-2 py-8 text-sm text-muted-foreground"
          >
            <LoadingSpinner size={20} className="text-muted-foreground" aria-hidden="true" />
            <span>Refreshing...</span>
          </div>
        ) : (
          <div className="px-3 py-4 text-sm text-muted-foreground text-center">
            No quota information available.
          </div>
        )}
      </div>
    );
  };
  useRecommendedModelGroups = (modelSorts) => {
    var recommendedModelGroup = useRecommendedModelGroup(modelSorts);
    return React.useMemo(() => [recommendedModelGroup], [recommendedModelGroup]);
  };
  useRecommendedModelGroup = (modelSorts) =>
    React.useMemo(() => {
      var recommendedSort = modelSorts.find((item) => item.name.toLowerCase() === "recommended");
      return recommendedSort && recommendedSort.groups?.length
        ? {
            groupName: "Recommended",
            options: recommendedSort.groups[0]?.options || [],
          }
        : {
            groupName: "Recommended",
            options: [],
          };
    }, [modelSorts]);
  EMPTY_ORCHESTRATOR_MODEL_STATE = {
    defaultPlanner: codeiumCommonPb.Model.UNSPECIFIED,
    override: codeiumCommonPb.Model.UNSPECIFIED,
    planner: codeiumCommonPb.Model.UNSPECIFIED,
    setOverride: undefined,
  };
  EMPTY_EFFORT_INDEX_MAP = new Map();
  EMPTY_ORCHESTRATOR_PLANNERS = [];
  ModelQuotaPrefetcher = ({ open: open }) => {
    var cloudCodeService = useCloudCodeService();
    React.useEffect(() => {
      if (open) {
        fetchUserQuotaSummary(cloudCodeService);
      }
    }, [open, cloudCodeService]);
    return null;
  };
  ModelSelectorContext = React.createContext(null);
  useModelSelector = () => {
    var context = React.useContext(ModelSelectorContext);
    if (!context) throw Error("Missing ModelSelectorProvider");
    return context;
  };
  ModelSelectorProvider = (props) => {
    var setSelectedModel = props.setSelectedModel,
      showModelUsage = useFeatureManager().get("inputComponent")?.showModelUsage === true,
      bestOfNConfig = props.bestOfNConfig ?? {
        isBestOfNEnabled: false,
        setIsBestOfNEnabled: () => {},
        selectedBestOfNModels: [],
        setSelectedBestOfNModels: () => {},
      },
      isBestOfNEnabled = bestOfNConfig.isBestOfNEnabled,
      recommendedModelGroups = useRecommendedModelGroups(props.modelSorts),
      groupedModels = props.userStatus?.cascadeModelConfigData?.groupedModels,
      effortIndex = React.useMemo(
        () => buildModelEffortIndex(props.modelOptions, groupedModels),
        [props.modelOptions, groupedModels]
      ),
      isOrchestratorModelVisible = useIsOrchestratorModelVisible(props.orchestratorPick),
      orchestratorModelRoles = useOrchestratorModelRoles(isOrchestratorModelVisible),
      orchestratorPlanners = React.useMemo(
        () =>
          isOrchestratorModelVisible
            ? filterRoleModels(props.modelOptions, "orchestrator", orchestratorModelRoles)
            : EMPTY_ORCHESTRATOR_PLANNERS,
        [isOrchestratorModelVisible, props.modelOptions, orchestratorModelRoles]
      ),
      hasOrchestratorPlanners = orchestratorPlanners.length > 0,
      orchestratorDefaultPlanner = React.useMemo(
        () => selectDefaultRoleModel(orchestratorPlanners, "orchestrator", orchestratorModelRoles),
        [orchestratorPlanners, orchestratorModelRoles]
      ),
      orchestratorPlannerIndex = React.useMemo(
        () =>
          orchestratorPlanners.length > 0
            ? buildModelEffortIndex(orchestratorPlanners, groupedModels)
            : EMPTY_EFFORT_INDEX_MAP,
        [orchestratorPlanners, groupedModels]
      ),
      groups = React.useMemo(
        () =>
          isBestOfNEnabled
            ? recommendedModelGroups
            : recommendedModelGroups.map((item) => {
                var effortGroupKey = item.options,
                  hasEffortMetadata = modelEffortMetadataCache.has(effortIndex),
                  set = new Set(),
                  collapsedOptions = [];
                for (let option of effortGroupKey) {
                  effortGroupKey = getModelEffortGroupKey(option, effortIndex);
                  let effortOptions =
                    effortGroupKey !== undefined ? effortIndex.get(effortGroupKey) : undefined;
                  if (effortGroupKey === undefined || !effortOptions || effortOptions.size < 2) {
                    collapsedOptions.push(option);
                  } else {
                    if (!set.has(effortGroupKey)) {
                      set.add(effortGroupKey);
                      collapsedOptions.push(
                        hasEffortMetadata && option.disabled
                          ? (effortOptions.values().next().value ?? option)
                          : option
                      );
                    }
                  }
                }
                return {
                  ...item,
                  options: hasOrchestratorPlanners
                    ? dedupeOrchestratorModelOptions(collapsedOptions)
                    : collapsedOptions,
                };
              }),
        [recommendedModelGroups, effortIndex, hasOrchestratorPlanners, isBestOfNEnabled]
      );
    return (
      <ModelSelectorContext.Provider
        value={{
          ...props,
          setSelectedModel: setSelectedModel,
          customModels: props.customModels ?? [],
          supportsCustomModels: props.supportsCustomModels ?? false,
          showCustomModelHeader: props.showCustomModelHeader ?? false,
          isModelListLoading: props.isModelListLoading ?? false,
          groups: groups,
          effortIndex: effortIndex,
          orchestratorPlanners: orchestratorPlanners,
          orchestratorPlannerIndex: orchestratorPlannerIndex,
          orchestratorDefaultPlanner: orchestratorDefaultPlanner,
          bestOfNConfig: bestOfNConfig,
        }}
      >
        {showModelUsage && <ModelQuotaPrefetcher open={props.open} />}
        {props.children}
      </ModelSelectorContext.Provider>
    );
  };
  ModelSelectorButton = React.forwardRef(
    (
      { suppressShortcutTooltip: suppressShortcutTooltip, className: className, ...restProps },
      ref
    ) => {
      var {
          selectedModel: selectedModel,
          bestOfNConfig: bestOfNConfig,
          effortIndex: effortIndex,
          orchestratorPlanners: orchestratorPlanners,
          orchestratorPlannerIndex: orchestratorPlannerIndex,
          orchestratorDefaultPlanner: orchestratorDefaultPlanner,
          orchestratorPick: orchestratorPick,
          contextWindow: contextWindow,
        } = useModelSelector(),
        isOrchestratorSelected =
          isOrchestratorModelOption(selectedModel) && orchestratorPlanners.length > 0,
        { planner: planner } = useOrchestratorPlannerModel(
          orchestratorPlanners,
          isOrchestratorSelected,
          orchestratorPick
        ),
        { stepHandler: stepHandler, isGoogleInternal = false } = useCortexStepHandler(),
        keybindingLabel = useKeybindingLabel("toggleModelSelector"),
        id = React.useId(),
        id2 = React.useId(),
        id3 = React.useId(),
        id4 = React.useId(),
        modelQuotaWarning = getModelQuotaWarning(
          selectedModel,
          stepHandler?.useAICredits ?? false,
          stepHandler?.availableCredits,
          stepHandler?.minimumCreditAmountForUsage,
          isGoogleInternal
        ),
        isQuotaLow =
          selectedModel?.quotaInfo != undefined &&
          selectedModel.quotaInfo.remainingFraction > 0 &&
          selectedModel.quotaInfo.remainingFraction < 0.2,
        {
          label: label,
          tooltipContent: tooltipContent,
          effortLabel: effortLabel,
          plannerLabel: plannerLabel,
        } = React.useMemo(() => {
          var label = selectedModel?.label ?? "No Model Selected",
            tooltipContent = "",
            effortLabel = "",
            plannerLabel = "",
            bestOfNModels = bestOfNConfig?.selectedBestOfNModels ?? [];
          if ((bestOfNConfig?.isBestOfNEnabled ?? false) && bestOfNModels.length > 0) {
            if (bestOfNModels.length >= 3) {
              label = `${bestOfNModels.length} models selected`;
              tooltipContent = bestOfNModels.map((item) => item.label).join(", ");
            } else {
              tooltipContent = label = bestOfNModels.map((item) => item.label).join(", ");
            }
          } else {
            if (selectedModel) {
              if (isOrchestratorSelected) {
                label = "Orchestrator";
                plannerLabel = (plannerLabel =
                  orchestratorPlanners.find((item) => item.value === planner) ??
                  orchestratorDefaultPlanner)
                  ? formatModelWithEffort(plannerLabel, orchestratorPlannerIndex)
                  : "";
              } else {
                bestOfNModels = getModelDisplayAndEffort(selectedModel, effortIndex);
                label = bestOfNModels.name;
                if (bestOfNModels.effort) {
                  effortLabel = getEffortLabel(bestOfNModels.effort, effortIndex, selectedModel);
                }
              }
            }
          }
          return {
            label: label,
            tooltipContent: tooltipContent,
            effortLabel: effortLabel,
            plannerLabel: plannerLabel,
          };
        }, [
          selectedModel,
          bestOfNConfig,
          effortIndex,
          isOrchestratorSelected,
          orchestratorPlanners,
          orchestratorPlannerIndex,
          orchestratorDefaultPlanner,
          planner,
        ]),
        selected = contextWindow?.selected,
        contextWindowOption = effortLabel
          ? findContextWindowOption(selectedModel, selected)
          : undefined,
        description = contextWindowOption?.description,
        contextWindowSuffix = contextWindowOption ? ` \u00b7 ${contextWindowOption.name}` : "";
      return (
        <button
          ref={ref}
          type="button"
          data-testid="model-selector-trigger"
          data-context-window={selected}
          data-tooltip-id={id2}
          aria-label={`Select model, current: ${label}${effortLabel ? ` ${effortLabel}` : ""}${plannerLabel ? ` ${plannerLabel}` : ""}${contextWindowSuffix}`}
          className={joinClassNames(
            "flex cursor-pointer items-center h-7 gap-1 rounded-full pl-2 [&:has(>[data-icon]:first-child)]:pl-1.5 [&:has(>svg:first-child)]:pl-1.5 [&:has(>.google-symbols:first-child)]:pl-1.5 pr-1 text-sm text-secondary-foreground select-none outline-none hover:bg-secondary transition-colors",
            "min-w-0 max-w-full",
            className
          )}
          {...restProps}
          onMouseDown={(event) => {
            event.preventDefault();
            restProps.onMouseDown?.(event);
          }}
        >
          <span
            data-tooltip-id={tooltipContent ? id3 : undefined}
            className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap"
          >
            {label}
            {effortLabel && (
              <span className="opacity-70"> {effortLabel + contextWindowSuffix}</span>
            )}
            {plannerLabel && <span className="opacity-70"> {plannerLabel}</span>}
          </span>
          {tooltipContent && (
            <CompactTooltipBaseUi id={id3} place="top">
              {tooltipContent}
            </CompactTooltipBaseUi>
          )}
          {contextWindowOption?.expensive && (
            <>
              <div
                data-tooltip-id={description ? id4 : undefined}
                className="flex shrink-0 pt-px items-center"
              >
                <SymbolIcon name="warning" size={14} className="shrink-0 text-warning" />
              </div>
              {description && (
                <CompactTooltipBaseUi
                  id={id4}
                  place="top"
                  className="max-w-[240px] whitespace-normal"
                >
                  {description}
                </CompactTooltipBaseUi>
              )}
            </>
          )}
          {(modelQuotaWarning || isQuotaLow) && (
            <>
              <div data-tooltip-id={id} className="flex shrink-0 pt-px items-center">
                <SymbolIcon
                  name={modelQuotaWarning ? "speed_2" : "speed"}
                  size={14}
                  className={`shrink-0 ${modelQuotaWarning ? "text-red-500" : "text-yellow-500"}`}
                />
              </div>
              <CompactTooltipBaseUi id={id} place="top" className="max-w-[240px] whitespace-normal">
                {modelQuotaWarning || "Your quota for this model is running low."}
              </CompactTooltipBaseUi>
            </>
          )}
          <SymbolIcon name="keyboard_arrow_down" size={14} className="shrink-0" />
          {!suppressShortcutTooltip && (
            <CompactTooltipBaseUi id={id2} place="top">
              <div className="text-sm">
                <span>Select Model</span>
                {keybindingLabel && <span className="ml-1 opacity-50">{keybindingLabel}</span>}
              </div>
            </CompactTooltipBaseUi>
          )}
        </button>
      );
    }
  );
  ModelSelectorButton.displayName = "ModelSelectorButton";
  CustomModelMenuItem = ({ model: model, onEdit: onEdit }) => {
    var { setSelectedModel: setSelectedModel, selectedModel: selectedModel } = useModelSelector(),
      selected = selectedModel?.label === model.label,
      disabled = model.disabled ?? false,
      id = React.useId(),
      canEdit = !disabled && !!onEdit;
    return (
      <div className="group relative">
        <DropdownMenuItem
          data-testid="model-selector-custom-item"
          data-model-label={model.label}
          selected={selected}
          disabled={disabled}
          className={canEdit ? "pr-8" : undefined}
          onClick={() => {
            if (!disabled) {
              setSelectedModel(model);
            }
          }}
        >
          <span
            className={joinClassNames(
              "flex items-center gap-1.5 min-w-0",
              disabled ? "text-muted-foreground" : ""
            )}
          >
            <span className="truncate text-sm text-left">{model.label}</span>
            <OptionTagBadge option={model} />
          </span>
        </DropdownMenuItem>
        {canEdit && (
          <>
            <button
              type="button"
              tabIndex={-1}
              data-tooltip-id={id}
              aria-label="Edit Model"
              className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center rounded p-1 opacity-0 transition-opacity hover:bg-secondary group-hover:opacity-100"
              onClick={(event) => {
                event.stopPropagation();
                onEdit?.(model);
              }}
            >
              <SymbolIcon name="edit" size={12} />
            </button>
            <CompactTooltipBaseUi id={id}>Edit Model</CompactTooltipBaseUi>
          </>
        )}
      </div>
    );
  };
  CustomModelsSection = ({
    customModels: customModels,
    onAddCustomModel: onAddCustomModel,
    onEditCustomModel: onEditCustomModel,
  }) => {
    var { supportsCustomModels: supportsCustomModels } = useModelSelector(),
      id = React.useId(),
      id2 = React.useId();
    return customModels.length !== 0 || onAddCustomModel ? (
      <div>
        <div
          className={joinClassNames(
            "group flex select-none items-center justify-between gap-1 p-1 pl-2 text-sm font-medium",
            onAddCustomModel && !supportsCustomModels ? "cursor-not-allowed" : ""
          )}
        >
          <span className="opacity-50">Custom</span>
          {onAddCustomModel &&
            (supportsCustomModels ? (
              <>
                <button
                  onClick={onAddCustomModel}
                  tabIndex={-1}
                  data-testid="model-selector-add-custom-model"
                  className="cursor-pointer rounded-md p-1 opacity-50 hover:bg-secondary hover:opacity-100"
                  data-tooltip-id={id}
                >
                  <SymbolIcon name="add" size={12} />
                </button>
                <CompactTooltipBaseUi id={id}>Add Model</CompactTooltipBaseUi>
              </>
            ) : (
              <>
                <div data-tooltip-id={id2} className="hidden group-hover:block">
                  <SymbolIcon
                    name="warning"
                    size={12}
                    className="shrink-0 fill-yellow-200 stroke-yellow-800"
                  />
                </div>
                <CompactTooltipBaseUi id={id2} className="max-w-[250px] whitespace-normal">
                  Custom models are only supported on Linux machines.
                </CompactTooltipBaseUi>
              </>
            ))}
        </div>
        <div className="flex flex-col gap-px">
          {customModels.map((model) => (
            <CustomModelMenuItem key={model.label} model={model} onEdit={onEditCustomModel} />
          ))}
        </div>
      </div>
    ) : null;
  };
  ModelSelectorLoadingState = ({ refreshModels: refreshModels }) => (
    <div
      data-testid="model-selector-loading"
      className="flex flex-col items-center justify-start gap-2 p-8"
    >
      <LoadingSpinner size={16} />
      <span>Loading models...</span>
      <ModelSelectorRefreshButton refreshModels={refreshModels} />
    </div>
  );
  ModelSelectorRefreshButton = ({ refreshModels: refreshModels }) => {
    var [disabled, setDisabled] = React.useState(false),
      handleRefresh = async () => {
        setDisabled(true);
        try {
          await refreshModels();
        } finally {
          undefined;
          setDisabled(false);
        }
      };
    return (
      <Button
        data-testid="model-selector-refresh"
        variant="secondary"
        size="xs"
        onClick={() => void handleRefresh()}
        disabled={disabled}
        icon={<SymbolIcon name="refresh" size={14} className={disabled ? "animate-spin" : ""} />}
      >
        Refresh
      </Button>
    );
  };
  ORCHESTRATOR_NEW_TAG_OPTION = {
    tagTitle: "New",
    tagDescription: "Offloads routine steps to a faster executor. Same quality, fewer tokens used.",
  };
  ModelSelectorOptionItem = ({ model: model }) => {
    var {
        setSelectedModel: setSelectedModel,
        selectedModel: selectedModel,
        bestOfNConfig: bestOfNConfig,
        effortIndex: effortIndex,
        orchestratorPlanners: orchestratorPlanners,
        orchestratorPlannerIndex: orchestratorPlannerIndex,
        orchestratorDefaultPlanner: orchestratorDefaultPlanner,
        orchestratorPick: orchestratorPick,
        contextWindow: contextWindow,
      } = useModelSelector(),
      isOrchestratorOption = isOrchestratorModelOption(model) && orchestratorPlanners.length > 0,
      {
        defaultPlanner: defaultPlanner,
        override: override,
        setOverride: setOverride,
      } = useOrchestratorPlannerModel(orchestratorPlanners, isOrchestratorOption, orchestratorPick),
      rows = React.useMemo(
        () =>
          isOrchestratorOption
            ? buildModelSelectorRows(orchestratorPlanners, orchestratorPlannerIndex)
            : [],
        [isOrchestratorOption, orchestratorPlanners, orchestratorPlannerIndex]
      ),
      { stepHandler: stepHandler, isGoogleInternal = false } = useCortexStepHandler(),
      EffortRow = useBuildBindings()?.contextWindow?.EffortRow,
      selected = React.useId(),
      isBestOfNEnabled = bestOfNConfig?.isBestOfNEnabled ?? false,
      selectedBestOfNModels = React.useMemo(
        () => bestOfNConfig?.selectedBestOfNModels ?? [],
        [bestOfNConfig]
      ),
      setSelectedBestOfNModels = React.useMemo(
        () => bestOfNConfig?.setSelectedBestOfNModels ?? (() => {}),
        [bestOfNConfig]
      ),
      checked = selectedBestOfNModels.some((item) => item.label === model.label),
      selected2 = isBestOfNEnabled ? checked : selectedModel?.label === model.label,
      modelWarning = getModelQuotaWarning(
        model,
        stepHandler?.useAICredits ?? false,
        stepHandler?.availableCredits,
        stepHandler?.minimumCreditAmountForUsage,
        isGoogleInternal
      ),
      disabled = model.disabled ?? false,
      handleCheckedChange = React.useCallback(() => {
        if (checked) {
          setSelectedBestOfNModels(
            selectedBestOfNModels.filter((item) => item.label !== model.label)
          );
        } else {
          setSelectedBestOfNModels([...selectedBestOfNModels, model]);
        }
      }, [checked, selectedBestOfNModels, setSelectedBestOfNModels, model]),
      itemContent = (
        <span
          className={joinClassNames(
            "flex items-center gap-1.5 min-w-0",
            disabled ? "text-muted-foreground" : ""
          )}
        >
          <span className="truncate text-sm text-left">{model.label}</span>
          {modelWarning && <ModelWarningTooltip modelWarning={modelWarning} />}
          <OptionTagBadge option={model} />
        </span>
      );
    if (isBestOfNEnabled)
      return (
        <OverlayMenuCheckboxItem
          checked={checked}
          onCheckedChange={handleCheckedChange}
          disabled={disabled}
        >
          {itemContent}
        </OverlayMenuCheckboxItem>
      );
    if (isOrchestratorOption && setOverride) {
      let orchestratorModel =
        (selected = isOrchestratorModelOption(selectedModel)) &&
        selectedModel &&
        !selectedModel.disabled
          ? selectedModel
          : model;
      isBestOfNEnabled = orchestratorPlanners.find((item) => item.value === override);
      let defaultPlannerOption =
        orchestratorPlanners.find((item) => item.value === defaultPlanner) ??
        orchestratorDefaultPlanner;
      selected2 = (selected2 = isBestOfNEnabled ?? defaultPlannerOption)
        ? formatModelWithEffort(selected2, orchestratorPlannerIndex)
        : "The Orchestrator's own planner";
      return (
        <OverlayMenuSubmenu title="Orchestrator">
          <OverlayMenuSubmenuTrigger
            selected={selected}
            disabled={disabled}
            data-testid="model-selector-orchestrator"
            data-model-label="Orchestrator"
            onDesktopClick={() => {
              setSelectedModel(orchestratorModel);
            }}
          >
            <span className="shrink-0 text-sm text-left">Orchestrator</span>
            <span
              data-testid="model-selector-orchestrator-model"
              className="min-w-0 truncate opacity-70 text-sm"
            >
              {selected2}
            </span>
            {modelWarning && <ModelWarningTooltip modelWarning={modelWarning} />}
            <OptionTagBadge option={disabled ? model : ORCHESTRATOR_NEW_TAG_OPTION} />
          </OverlayMenuSubmenuTrigger>
          <DropdownMenuContent side="right" align="start" className="min-w-56">
            <OrchestratorPickerRows
              rows={rows}
              index={orchestratorPlannerIndex}
              selected={selected ? (isBestOfNEnabled ?? defaultPlannerOption) : undefined}
              onPick={(pickedPlanner) => {
                pickedPlanner = pickedPlanner.value;
                setOverride(
                  pickedPlanner === defaultPlannerOption?.value
                    ? codeiumCommonPb.Model.UNSPECIFIED
                    : pickedPlanner
                );
                setSelectedModel(orchestratorModel);
              }}
              submenuCollisionBoundary="viewport"
            />
          </DropdownMenuContent>
        </OverlayMenuSubmenu>
      );
    }
    var modelEffortGroup = getModelEffortGroup(model, effortIndex);
    if (modelEffortGroup) {
      rows = getModelEffortGroupKey(model, effortIndex) ?? modelEffortGroup.base;
      let value =
          resolveGroupDefaultEffort(effortIndex, selectedModel, rows) ??
          modelEffortGroup.efforts[0],
        selected2 = selectedModel
          ? getModelEffortGroupKey(selectedModel, effortIndex) === rows
          : false;
      return (
        <OverlayMenuSubmenu title={modelEffortGroup.base}>
          <OverlayMenuSubmenuTrigger
            selected={selected2}
            disabled={disabled}
            onDesktopClick={() => {
              var effortOption = modelEffortGroup.byEffort.get(value);
              if (effortOption) {
                setSelectedModel(effortOption);
              }
            }}
          >
            <span
              data-testid="model-selector-effort-group"
              data-model-base={modelEffortGroup.base}
              className="truncate text-sm text-left"
            >
              {modelEffortGroup.base}
            </span>
            <span className="shrink-0 opacity-70 text-sm">
              {getEffortLabel(value, effortIndex, modelEffortGroup.byEffort.get(value) ?? model)}
            </span>
            {modelWarning && <ModelWarningTooltip modelWarning={modelWarning} />}
            <OptionTagBadge option={model} />
          </OverlayMenuSubmenuTrigger>
          <DropdownMenuContent side="right" align="start" className="min-w-40">
            <div
              data-testid="model-selector-effort-header"
              className="flex items-center justify-between gap-1.5 px-2 py-1 text-sm font-medium text-muted-foreground select-none"
            >
              <span className="whitespace-nowrap">Thinking effort</span>
              <span
                data-testid="model-selector-effort-info"
                data-tooltip-id={selected}
                role="img"
                aria-label="Controls how much time and quota the model spends reasoning before responding. Higher effort improves accuracy on hard problems, at the cost of slower responses and higher quota use."
                className="inline-flex shrink-0 items-center text-muted-foreground hover:text-foreground cursor-default"
              >
                <SymbolIcon name="info" size={13} />
              </span>
              <CompactTooltipBaseUi
                id={selected}
                place="top"
                className="max-w-[240px] whitespace-normal"
              >
                Controls how much time and quota the model spends reasoning before responding.
                Higher effort improves accuracy on hard problems, at the cost of slower responses
                and higher quota use.
              </CompactTooltipBaseUi>
            </div>
            {contextWindow &&
            EffortRow &&
            hasContextWindowOptions(
              modelEffortGroup.efforts.map((effort) => modelEffortGroup.byEffort.get(effort))
            ) ? (
              modelEffortGroup.efforts.map((effort) => {
                var option = modelEffortGroup.byEffort.get(effort);
                if (!option) return null;
                var selected = selected2 && effort === value;
                return option.contextWindowOptions?.length ? (
                  React.createElement(EffortRow, {
                    key: effort,
                    option: option,
                    effort: effort,
                    selected: selected,
                    contextWindow: contextWindow,
                  })
                ) : (
                  <DropdownMenuItem
                    key={effort}
                    selected={selected}
                    onClick={() => {
                      setSelectedModel(option);
                    }}
                  >
                    <span
                      data-testid="model-selector-effort-option"
                      data-effort={effort}
                      className="truncate"
                    >
                      {getEffortLabel(effort, effortIndex, option)}
                    </span>
                  </DropdownMenuItem>
                );
              })
            ) : (
              <DropdownMenuRadioGroup
                value={value}
                onValueChange={(nextEffort) => {
                  if ((nextEffort = modelEffortGroup.byEffort.get(nextEffort))) {
                    setSelectedModel(nextEffort);
                  }
                }}
              >
                {modelEffortGroup.efforts.map((value) => (
                  <OverlayMenuRadioItem key={value} value={value}>
                    <span data-testid="model-selector-effort-option" data-effort={value}>
                      {getEffortLabel(
                        value,
                        effortIndex,
                        modelEffortGroup.byEffort.get(value) ?? model
                      )}
                    </span>
                  </OverlayMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            )}
          </DropdownMenuContent>
        </OverlayMenuSubmenu>
      );
    }
    return (
      <DropdownMenuItem
        data-testid="model-selector-item"
        data-model-label={model.label}
        selected={selected2}
        disabled={disabled}
        onClick={() => {
          setSelectedModel(model);
        }}
      >
        {itemContent}
      </DropdownMenuItem>
    );
  };
  ModelSelectorOptionGroup = ({ group: group }) => (
    <div className="flex flex-col gap-px">
      {group.options.map((model) => (
        <ModelSelectorOptionItem key={model.label} model={model} />
      ))}
    </div>
  );
  ModelSelectorList = () => {
    var {
        groups: groups,
        refreshModels: refreshModels,
        customModels: customModels,
        onAddCustomModel: onAddCustomModel,
        onEditCustomModel: onEditCustomModel,
        showCustomModelHeader: showCustomModelHeader,
        bestOfNConfig: bestOfNConfig,
        isModelListLoading: isModelListLoading,
      } = useModelSelector(),
      { scrollRef: scrollRef, overflow: overflow, onScroll: onScroll } = useScrollOverflow(),
      isBestOfNEnabled = bestOfNConfig?.isBestOfNEnabled ?? false;
    if (isModelListLoading) return <ModelSelectorLoadingState refreshModels={refreshModels} />;
    var hasModels = groups.some((item) => item.options.length > 0);
    isBestOfNEnabled = (
      <>
        <div
          data-testid="model-selector-header"
          className="text-sm px-2 pb-1 text-muted-foreground font-medium"
        >
          {isBestOfNEnabled ? "Best of N Models" : "Model"}
        </div>
        {hasModels ? (
          groups.map(
            (group) =>
              group.options.length > 0 && (
                <ModelSelectorOptionGroup key={group.groupName} group={group} />
              )
          )
        ) : (
          <div
            data-testid="model-selector-empty"
            className="flex flex-col items-center gap-3 px-2 py-4"
          >
            <span className="text-sm opacity-50">No models available</span>
            <ModelSelectorRefreshButton refreshModels={refreshModels} />
          </div>
        )}
        {showCustomModelHeader && (
          <CustomModelsSection
            customModels={customModels}
            onAddCustomModel={onAddCustomModel}
            onEditCustomModel={onEditCustomModel}
          />
        )}
      </>
    );
    return (
      <div className="relative flex flex-col flex-grow min-h-0">
        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="flex flex-col flex-grow min-h-0 pt-0 overflow-y-auto overscroll-y-none pb-1 gap-px scrollbar-none"
        >
          {isBestOfNEnabled}
        </div>
        {overflow.top && (
          <div
            aria-hidden="true"
            className="bg-gradient-to-b pointer-events-none absolute top-0 left-0 right-0 h-6 from-card to-transparent"
          />
        )}
        {overflow.bottom && (
          <div
            aria-hidden="true"
            className="bg-gradient-to-t pointer-events-none absolute bottom-0 left-0 right-0 h-6 from-card to-transparent"
          />
        )}
      </div>
    );
  };
  ModelSelectorFooter = ({ extra: extra } = {}) => {
    var { userStatus: userStatus } = useModelSelector(),
      { logEvent: logEvent } = useLogEvent(),
      showModelUsage = useFeatureManager().get("inputComponent")?.showModelUsage === true,
      showUpgradeBanner =
        userStatus &&
        userStatus?.userTier?.id === "free-tier" &&
        userStatus?.userTier?.upgradeSubscriptionText &&
        userStatus?.userTier?.upgradeSubscriptionUri,
      upgrade_subscription_uri = userStatus?.userTier
        ? setUrlSearchParam(
            userStatus.userTier.upgradeSubscriptionUri,
            "utm_campaign",
            "ARGON_LIMIT_REACHED_BANNER"
          )
        : "";
    return (
      <>
        {(showModelUsage || extra) && <MenuSeparator />}
        <div className="flex flex-col gap-0.5">
          {showModelUsage && (
            <OverlayMenuSubmenu title="Usage">
              <OverlayMenuSubmenuTrigger>
                <SymbolIcon name="speed" />
                <span className="text-sm flex-1">View Usage</span>
              </OverlayMenuSubmenuTrigger>
              <DropdownMenuContent side="right" align="start" className="w-80 max-h-80">
                <ModelQuotaUsagePanel />
              </DropdownMenuContent>
            </OverlayMenuSubmenu>
          )}
          {extra}
          {showUpgradeBanner && (
            <div className="sticky bottom-0 z-10">
              <div className="flex flex-col items-start bg-secondary px-2 py-2 rounded-md">
                <div className="flex flex-col gap-1 text-sm text-secondary-foreground">
                  <span>{userStatus?.userTier?.upgradeSubscriptionText}</span>
                  <a
                    href={upgrade_subscription_uri}
                    onClick={() => {
                      logEvent("upgrade_subscription_clicked", {
                        extra: {
                          upgrade_subscription_uri: upgrade_subscription_uri,
                        },
                      });
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:opacity-80 transition-opacity text-link"
                  >
                    View plans
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </>
    );
  };
  ModelSelectorPanel = ({ footerExtra: footerExtra }) => {
    var isMobileLayout = useIsMobileLayout();
    return (
      <div
        data-testid="model-selector-panel"
        className={joinClassNames(
          "flex flex-col min-h-0 overflow-hidden outline-none",
          isMobileLayout && "max-h-[calc(80dvh-8px)]"
        )}
      >
        <ModelSelectorList />
        <ModelSelectorFooter extra={footerExtra} />
      </div>
    );
  };
  parseDropdownPlacement = (placement) => {
    switch (placement) {
      case "top-start":
        return {
          side: "top",
          align: "start",
        };
      case "top-end":
        return {
          side: "top",
          align: "end",
        };
      case "bottom-end":
        return {
          side: "bottom",
          align: "end",
        };
      case "right-start":
        return {
          side: "right",
          align: "start",
        };
      default:
        return {
          side: "bottom",
          align: "start",
        };
    }
  };
  ModelSelectorDropdown = (props) => {
    var setSelectedModel = props.setSelectedModel,
      setIsOpen = props.setIsOpen,
      open = props.open,
      placement = props.placement ?? "top-start",
      setSelectedModel2 = React.useCallback(
        (model) => {
          setSelectedModel(model);
          setIsOpen(false);
        },
        [setIsOpen, setSelectedModel]
      ),
      toggleOpen = React.useCallback(() => {
        setIsOpen(!open);
      }, [open, setIsOpen]);
    useCommandHandler("toggleModelSelector", toggleOpen);
    var { side: side, align: align } = parseDropdownPlacement(placement);
    return (
      <ModelSelectorProvider {...props} setSelectedModel={setSelectedModel2}>
        <DropdownMenu open={open} onOpenChange={setIsOpen}>
          <div className="min-w-0">
            <DropdownMenuTrigger asChild>
              <ModelSelectorButton suppressShortcutTooltip={open} />
            </DropdownMenuTrigger>
          </div>
          <DropdownMenuContent
            side={side}
            align={align}
            finalFocus={props.finalFocus}
            className="min-w-64 max-w-80 !w-max p-1 max-h-[min(var(--available-height,calc(100dvh-16px)),calc(100dvh-16px))]"
          >
            <ModelSelectorPanel footerExtra={props.footerExtra} />
          </DropdownMenuContent>
        </DropdownMenu>
      </ModelSelectorProvider>
    );
  };
  useObserveTrajectoryModel = (conversationId, enabled = true, c = false) => {
    var dispatch = useDispatch(),
      clientModelConfigs =
        useSelector(selectUserStatus)?.cascadeModelConfigData?.clientModelConfigs,
      selector = useSelector(selectVisibleModelConfigs),
      {
        modelLabel: modelLabel,
        contextWindow: contextWindow,
        executionId: executionId,
        executionStartStep: executionStartStep,
        queuedMessageIds: queuedMessageIds,
        generatorMetadataCount: generatorMetadataCount,
      } = useTrajectoryExecutionInfo(clientModelConfigs, c),
      turnKey = executionId || String(generatorMetadataCount);
    React.useEffect(() => {
      if (enabled) {
        var modelConfig = selector.find((item) => item.label === modelLabel);
        if (modelConfig) {
          dispatch(
            trajectoryModelObserved({
              conversationId: conversationId,
              turnKey: turnKey,
              label: modelConfig.label,
              model: modelConfig.value,
              contextWindow: contextWindow,
              executionStartStep: executionStartStep,
              queuedMessageIds: queuedMessageIds,
            })
          );
        }
      }
    }, [
      enabled,
      dispatch,
      conversationId,
      turnKey,
      executionStartStep,
      queuedMessageIds,
      modelLabel,
      contextWindow,
      selector,
    ]);
  };
  findModelConfigByLabel = (modelConfigs, fallbackModelConfigs, label) => {
    if ((modelConfigs = modelConfigs.find((item) => item.label === label))) return modelConfigs;
    if ((fallbackModelConfigs = fallbackModelConfigs.find((item) => item.label === label)))
      return fallbackModelConfigs;
  };
  useCascadeDiffComments = (cascadeId) => {
    var selector = useSelector(selectCommentsDiffs),
      dispatch = useDispatch(),
      deleteComment = React.useCallback(
        (fileUri, commentId) => {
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
        [dispatch, cascadeId]
      ),
      commentsByDiffFile = React.useMemo(() => {
        if (!cascadeId || !selector[cascadeId]) return {};
        var commentsMap = {};
        Object.entries(selector[cascadeId]).forEach(([fileUri, diffEntry]) => {
          if (diffEntry.comments.length > 0) {
            commentsMap[fileUri] = diffEntry.comments.map((comment) => ({
              text: comment.comment,
              id: comment.id,
              ...getSelectionLineRange(
                comment.diffSelectionInfo.modifiedSelection ??
                  comment.diffSelectionInfo.originalSelection
              ),
            }));
          }
        });
        return commentsMap;
      }, [selector, cascadeId]),
      hasComments = Object.keys(commentsByDiffFile).length > 0;
    return {
      commentsByDiffFile: commentsByDiffFile,
      hasComments: hasComments,
      deleteComment: deleteComment,
    };
  };
  usePanelFileComments = () => {
    var scope = getPanelScopeKey2(usePanelScope()),
      files = useSelector((state) => state.comments.files),
      dispatch = useDispatch(),
      deleteComment = React.useCallback(
        (fileUri, commentId) => {
          if (scope) {
            dispatch(
              deleteFileComment({
                fileUri: fileUri,
                scope: scope,
                commentId: commentId,
              })
            );
          }
        },
        [dispatch, scope]
      ),
      commentsByFile = React.useMemo(() => {
        var commentsMap = {};
        if (!scope) return commentsMap;
        Object.entries(files[scope] ?? {}).forEach(([fileUri, fileComments]) => {
          commentsMap[fileUri] = fileComments.map((item) => ({
            text: item.comment,
            id: item.commentId,
            ...getSelectionLineRange(item.selection),
          }));
        });
        return commentsMap;
      }, [files, scope]),
      hasComments = scope
        ? hasFileCommentsForScope(
            {
              files: files,
            },
            scope
          )
        : false;
    return {
      commentsByFile: commentsByFile,
      hasComments: hasComments,
      deleteComment: deleteComment,
    };
  };
  IMAGE_EXT_MIME_TYPES = new Map([
    ["png", "image/png"],
    ["jpg", "image/jpeg"],
    ["jpeg", "image/jpeg"],
    ["gif", "image/gif"],
    ["webp", "image/webp"],
  ]);
  EMPTY_HARNESS_LIST = [];
  BOOT_TIMING_PHASE_KEYS =
    "phaseElectronToLsMs phaseLsProcessToInitMs phaseLsInitMs phaseLsServingToIndexMs phaseIndexToHtmlMs phaseHtmlToDomReadyMs phaseDomReadyToInputMs".split(
      " "
    );
  bootTimingMarks = new Map();
  hasReadNavStartMs = false;
  hasLoggedInputAreaRendered = false;
  ATTACHMENT_CATEGORY_LABELS = {
    video: "Video attachment",
    pdf: "PDF attachment",
    text: "Text attachment",
    csv: "CSV spreadsheet attachment",
    json: "JSON attachment",
    md: "Markdown attachment",
    image: "Image attachment",
    audio: "Audio attachment",
    document: "Document attachment",
    archive: "Zip attachment",
    unknown: "File attachment",
  };
  mediaItemKeyMap = new WeakMap();
  nextMediaItemKey = 0;
  InputMediaAttachments = ({
    selectedMedia: selectedMedia,
    setSelectedMedia: setSelectedMedia,
  }) => {
    var [modalMedia, setModalMedia] = React.useState(null),
      [isOpen, setIsOpen] = React.useState(false),
      idPrefix = React.useId(),
      media = useFeatureManager(),
      artifactFileAccessMode = useArtifactFileAccessMode(),
      conversationId = useConversationId(),
      stepHandler = React.useContext(CortexStepHandlerContext)?.stepHandler,
      resolveUrl =
        artifactFileAccessMode === "artifactServer"
          ? (media.get("resolveUrl") ?? stepHandler?.resolveArtifactUrl)
          : undefined,
      isPdfViewerEnabled = media.get("pdfViewer") ?? false;
    media = React.useMemo(() => {
      var uri = resolveArtifactFileUri(modalMedia?.uri);
      return modalMedia && uri && uri !== modalMedia.uri
        ? create(codeiumCommonPb.MediaSchema, {
            ...modalMedia,
            uri: uri,
          })
        : modalMedia;
    }, [modalMedia]);
    if (selectedMedia.length === 0) return null;
    var removeAttachment = (index2) => {
        setSelectedMedia(selectedMedia.filter((item, index) => index !== index2));
      },
      isPdfMedia = (mediaItem) =>
        mediaItem.mimeType === "application/pdf" ||
        !!mediaItem.description?.toLowerCase().endsWith(".pdf"),
      isTextOrPdf = (mediaItem) =>
        !isBinaryOrArchiveMime(mediaItem.mimeType) &&
        (isPdfMedia(mediaItem) || isTextFileType(mediaItem.mimeType)),
      canOpenAttachment = (mediaItem) => {
        var canOpen;
        if (isTextOrPdf(mediaItem)) {
          canOpen =
            isTextOrPdf(mediaItem) &&
            !!mediaItem.uri &&
            !isRemoteArtifactUri(mediaItem?.uri) &&
            !!stepHandler?.openFile &&
            (!isPdfMedia(mediaItem) || isPdfViewerEnabled);
        } else {
          canOpen = !isBinaryOrArchiveMime(mediaItem.mimeType);
        }
        return canOpen;
      };
    return (
      <>
        {selectedMedia.map((item, index) => {
          if (item.mimeType.startsWith("audio/"))
            return (
              <div key={getMediaItemKey(item)}>
                <div className="max-w-full">
                  <AudioWaveformPlayer
                    media={item}
                    onRemove={() => {
                      removeAttachment(index);
                    }}
                  />
                </div>
              </div>
            );
          var {
              displayName: displayName,
              extension: extension,
              category: category,
            } = getMediaDisplayInfo(item.description, item.mimeType),
            src =
              getMediaThumbnailDataUrl(item) ||
              (category === "image" && item.uri ? resolveUrl?.(item.uri) : undefined),
            categoryLabel = ATTACHMENT_CATEGORY_LABELS[category],
            badgeColor = getMediaBadgeColor(category, extension),
            canOpen = canOpenAttachment(item),
            renderPreview = (src) =>
              category === "pdf" ||
              category === "text" ||
              category === "csv" ||
              category === "json" ||
              category === "md" ||
              isBinaryOrArchiveMime(item.mimeType) ||
              !src ? (
                <div
                  className={`flex h-8 items-center px-2 gap-1.5 rounded-md overflow-hidden ${canOpen ? "cursor-pointer" : "cursor-default"}`}
                >
                  <FileExtensionBadge size="sm" extension={extension} badgeColor={badgeColor} />
                  <span className="text-[10px] font-medium truncate max-w-[96px]">
                    {displayName}
                  </span>
                </div>
              ) : (
                <img
                  src={src}
                  alt={categoryLabel}
                  draggable={category === "image"}
                  className="h-8 w-8 object-cover cursor-pointer rounded-md"
                />
              ),
            id = `${idPrefix}-attachment-${index}`,
            description = item.description || categoryLabel;
          return (
            <React.Fragment key={`${index}-${category}-${src?.slice(-20)}`}>
              <AttachmentImageContextMenu
                item={item}
                category={category}
                resolveUrl={resolveUrl}
                src={src}
              >
                {(resolvedSrc) => (
                  <div
                    className="group relative inline-flex items-center rounded-md border bg-muted border-border"
                    data-testid="input-attachment"
                    data-tooltip-id={id}
                  >
                    {canOpen ? (
                      <button
                        type="button"
                        className="rounded-md p-0 text-left transition-opacity hover:opacity-75"
                        onClick={() => {
                          var clickedMedia = selectedMedia[index];
                          if (clickedMedia && canOpenAttachment(clickedMedia)) {
                            if (isTextOrPdf(clickedMedia)) {
                              if (clickedMedia.uri && stepHandler?.openFile) {
                                stepHandler.openFile(clickedMedia.uri);
                              }
                            } else {
                              setModalMedia(clickedMedia);
                              setIsOpen(true);
                            }
                          }
                        }}
                        aria-label={`Open ${description}`}
                        data-testid="input-attachment-open"
                      >
                        {renderPreview(resolvedSrc)}
                      </button>
                    ) : (
                      renderPreview(resolvedSrc)
                    )}
                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        removeAttachment(index);
                      }}
                      className="absolute -right-1 -top-1 rounded-full bg-muted p-0.5 hover:bg-secondary can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity"
                      type="button"
                      aria-label={`Remove ${description}`}
                      data-testid="input-attachment-remove"
                    >
                      <SymbolIcon name="close" className="h-3 w-3 text-secondary-foreground" />
                    </button>
                  </div>
                )}
              </AttachmentImageContextMenu>
              <CompactTooltipBaseUi id={id} content={description} place="top" />
            </React.Fragment>
          );
        })}
        <MediaModal
          media={media}
          isOpen={isOpen}
          src={modalMedia?.uri ? resolveUrl?.(modalMedia.uri) : undefined}
          conversationId={conversationId}
          onClose={() => {
            setIsOpen(false);
          }}
        />
      </>
    );
  };
  InputErrorCard = ({
    title: title,
    errorMessage: errorMessage,
    onDismiss: onDismiss,
    titleIcon = <SymbolIcon name="error" size={12} className="text-error" />,
  }) => (
    <AgentInputCard
      title={title}
      titleIcon={titleIcon}
      headerActions={
        <Button variant="ghost" size="icon-sm" onClick={onDismiss} aria-label="Dismiss">
          <SymbolIcon name="close" size={16} />
        </Button>
      }
    >
      <div className="pt-1.5 break-words">{errorMessage}</div>
    </AgentInputCard>
  );
  EXECUTION_ENVIRONMENT_OPTIONS = [
    {
      environment: 1,
      label: "Local",
      description: "Run in your current workspace",
      icon: "computer",
    },
    {
      environment: 2,
      label: "Worktree",
      description: "Run in a new worktree",
      icon: "fork_right",
    },
    {
      environment: 4,
      label: "CitC Clone",
      description: "Clone current workspace into a new independent workspace",
      icon: "cloud",
    },
  ];
  AgentEnvironmentSelector = ({
    selectedEnvironment: selectedEnvironment,
    setSelectedEnvironment: setSelectedEnvironment,
    dropdownPlacement: dropdownPlacement,
    inExistingConversation: inExistingConversation,
    isCreatingEnvironment = false,
    isGitRepo: isGitRepo,
    isCitcWorkspace: isCitcWorkspace,
    isPendingNewWorkspace = false,
  }) => {
    var [open, handleOpenChange] = React.useState(false),
      keybindingLabel = useKeybindingLabel("toggleEnvironmentSelector"),
      id2 = useStableUuid();
    useCommandHandler(inExistingConversation ? undefined : "toggleEnvironmentSelector", () => {
      handleOpenChange((prevOpen) => !prevOpen);
    });
    var availableEnvironmentTypes = React.useMemo(
        () =>
          getAvailableEnvironmentTypes({
            isGitRepo: isGitRepo,
            isCitcWorkspace: isCitcWorkspace,
            isPendingNewWorkspace: isPendingNewWorkspace,
          }),
        [isGitRepo, isCitcWorkspace, isPendingNewWorkspace]
      ),
      environmentOptions = React.useMemo(
        () =>
          EXECUTION_ENVIRONMENT_OPTIONS.filter((item) =>
            availableEnvironmentTypes.includes(item.environment)
          ).map((item) =>
            item.environment === 2
              ? {
                  ...item,
                  description: isCitcWorkspace
                    ? "Run in a new jj workspace or Fig share"
                    : "Run in a new git worktree",
                }
              : item
          ),
        [availableEnvironmentTypes, isCitcWorkspace]
      ),
      selectedEnvironmentOption = React.useMemo(
        () =>
          environmentOptions.find((item) => item.environment === selectedEnvironment) ??
          environmentOptions[0],
        [selectedEnvironment, environmentOptions]
      ),
      label = selectedEnvironmentOption.label,
      handleSelectEnvironment = React.useCallback(
        (environment) => {
          setSelectedEnvironment?.(environment);
          handleOpenChange(false);
        },
        [setSelectedEnvironment]
      ),
      id = useStableUuid(),
      isCitcWorktree = isCitcWorkspace && selectedEnvironment === 2;
    if (inExistingConversation) {
      if (selectedEnvironment !== 2 && selectedEnvironment !== 4) return null;
      inExistingConversation = selectedEnvironment === 2 ? "Worktree" : "CitC Clone";
      return (
        <>
          <span
            className="pl-2 p-1 flex items-center gap-0.5 rounded-md text-secondary-foreground"
            data-tooltip-id={isCitcWorktree ? id : undefined}
          >
            <SymbolIcon name={selectedEnvironmentOption.icon} size={14} />
            <span className="text-sm select-none">{inExistingConversation}</span>
          </span>
          {isCitcWorktree && (
            <CompactTooltipBaseUi
              id={id}
              place={dropdownPlacement?.includes("top") ? "top" : "bottom"}
              content="This is a CitC workspace (Fig share)"
            />
          )}
        </>
      );
    }
    return (
      <>
        <Popover
          open={open}
          onOpenChange={handleOpenChange}
          placement={dropdownPlacement}
          openOnMouseDown
        >
          <PopoverTrigger2 asChild>
            <NewConversationToolbarButton
              data-tooltip-id={isCitcWorktree ? id : id2}
              aria-label={
                isCreatingEnvironment ? "Creating environment..." : `Environment: ${label}`
              }
            >
              {isCreatingEnvironment ? (
                <LoadingSpinner size={14} />
              ) : (
                <SymbolIcon name={selectedEnvironmentOption.icon} size={14} />
              )}
              <span className="select-none">{label}</span>
              <SymbolIcon name="keyboard_arrow_down" size={14} />
            </NewConversationToolbarButton>
          </PopoverTrigger2>
          <PopoverContent className="border-border w-max">
            <div className="flex flex-col items-start rounded-bg p-1 max-w-xs gap-px">
              <div className="text-sm px-2 pb-1 text-muted-foreground font-medium">Environment</div>
              {environmentOptions.map((item) => (
                <PopoverItem
                  key={item.environment}
                  selected={item.environment === selectedEnvironment}
                  onClick={() => handleSelectEnvironment(item.environment)}
                  className="gap-0.5"
                  icon={<SymbolIcon name={item.icon} size={14} className="shrink-0" />}
                  subtitle={item.description}
                >
                  {item.label}
                </PopoverItem>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        {isCitcWorktree && (
          <CompactTooltipBaseUi
            id={id}
            place={dropdownPlacement?.includes("top") ? "top" : "bottom"}
            content="This is a CitC workspace (Fig share)"
          />
        )}
        {!isCitcWorktree && (
          <CompactTooltipBaseUi id={id2} place="top">
            <div className="text-sm">
              <span>Select Environment</span>
              {keybindingLabel && <span className="ml-1 opacity-50">{keybindingLabel}</span>}
            </div>
          </CompactTooltipBaseUi>
        )}
      </>
    );
  };
  AddContextDropdown = ({
    items: items,
    dropdownPlacement: dropdownPlacement,
    onOpenChange: onOpenChange,
  }) => {
    var [open, setOpen] = React.useState(false),
      id = React.useId(),
      { getLexicalEditor: getLexicalEditor } = React.useContext(InputBoxContext),
      isTouchInput = useIsTouchInput(),
      getFinalFocus = React.useCallback(
        () => getLexicalEditor()?.getRootElement() ?? true,
        [getLexicalEditor]
      ),
      closeMenu = React.useCallback(() => {
        setOpen(false);
      }, [setOpen]),
      handleOpenChange = React.useCallback(
        (nextOpen) => {
          setOpen(nextOpen);
          onOpenChange?.(nextOpen);
        },
        [setOpen, onOpenChange]
      ),
      side = dropdownPlacement?.startsWith("top") ? "top" : "bottom";
    dropdownPlacement = dropdownPlacement?.endsWith("end") ? "end" : "start";
    return (
      <>
        <DropdownMenu open={open} onOpenChange={handleOpenChange}>
          <DropdownMenuTrigger asChild>
            <button
              aria-label="Add context"
              data-tooltip-id={id}
              className="p-1.5 rounded-full text-secondary-foreground hover:bg-secondary cursor-pointer"
            >
              <SymbolIcon name="add" size={16} className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={side}
            align={dropdownPlacement}
            finalFocus={isTouchInput ? getFinalFocus : undefined}
            className="border-border w-max p-1 flex flex-col gap-px"
          >
            {items.map((item, index) => (
              <React.Fragment key={index}>
                {index > 0 && <MenuSeparator className="my-1" />}
                <DropdownMenuGroup>
                  {index === 0 && <OverlayMenuGroupLabel>Add Context</OverlayMenuGroupLabel>}
                  {item.map((Item) =>
                    Item.submenu ? (
                      <React.Fragment key={Item.label}>{Item.submenu}</React.Fragment>
                    ) : (
                      <DropdownMenuItem
                        key={Item.label}
                        disabled={Item.disabled}
                        className="min-w-[120px]"
                        onClick={() => {
                          Item.onClick();
                          closeMenu();
                        }}
                      >
                        <Item.icon
                          width={14}
                          height={14}
                          strokeWidth={1.5}
                          className={joinClassNames(
                            "shrink-0 text-secondary-foreground w-3.5 h-3.5",
                            Item.iconClassNames
                          )}
                        />
                        <span className="truncate">{Item.label}</span>
                        {Item.trailingComponent}
                      </DropdownMenuItem>
                    )
                  )}
                </DropdownMenuGroup>
              </React.Fragment>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <CompactTooltipBaseUi id={id} place="top">
          Add Context
        </CompactTooltipBaseUi>
      </>
    );
  };
  DEFAULT_MIC_OPTION = {
    id: "",
    label: "System default",
  };
  voiceMicHealthState = {
    key: "",
    epoch: 0,
    proven: false,
    reconnected: false,
    dismissed: false,
    silent: false,
  };
  VoiceModeContext = React.createContext(undefined);
  VOICE_ERROR_SHAKE_KEYFRAMES = [
    {
      transform: "translateX(0)",
    },
    {
      transform: "translateX(-3px)",
    },
    {
      transform: "translateX(3px)",
    },
    {
      transform: "translateX(-3px)",
    },
    {
      transform: "translateX(3px)",
    },
    {
      transform: "translateX(0)",
    },
  ];
  VOICE_ICON_VISIBLE_KEYFRAME = {
    opacity: 1,
    transform: "scale(1)",
    filter: "blur(0px)",
  };
  VOICE_ICON_HIDDEN_KEYFRAME = {
    opacity: 0,
    transform: "scale(0.65)",
    filter: "blur(3px)",
  };
  VOICE_LABEL_VISIBLE_KEYFRAME = {
    opacity: 1,
    transform: "translateX(0)",
  };
  VOICE_LABEL_HIDDEN_KEYFRAME = {
    opacity: 0,
    transform: "translateX(6px)",
  };
  lastVoiceStartClickMs = 0;
  style7 = {
    textBox: "trim-both cap alphabetic",
  };
  ComposerActionButtons = ({
    isRunning: isRunning,
    canQueue: canQueue,
    isInputEmpty: isInputEmpty,
    canSendWithoutText: canSendWithoutText,
    isConvoLoading: isConvoLoading,
    cancelInvocation: cancelInvocation,
    submit: submit,
    hasAttachments: hasAttachments,
    isUploading: isUploading,
    isFetchingMcpPrompts: isFetchingMcpPrompts,
    sendBlock: sendBlock,
    isCreatingEnvironment: isCreatingEnvironment,
    audioPhase: audioPhase,
    stopRecording: stopRecording,
    startRecording: startRecording,
    canUploadAudio: canUploadAudio,
    hasMicrophone: hasMicrophone,
    isStreamingTranscriptionEnabled: isStreamingTranscriptionEnabled,
    audioLevel: audioLevel,
  }) => {
    var context = React.useContext(VoiceModeContext),
      isDictationReworkEnabled = useFeatureManager(),
      ref = isDictationReworkEnabled.get("conciergeAgent");
    isDictationReworkEnabled = isDictationReworkEnabled.get("dictationRework")?.enabled ?? false;
    var showNotification = useShowNotification(),
      isConciergeMicOn =
        (useBuildBindings()?.conciergeCos?.useIsConciergeMicOn ?? useDefaultConciergeMicOff)() &&
        ref?.enabled;
    ref = useJslogRef2("AGENT_INPUT_SEND_BUTTON", ["click"]);
    var logClickEvent = useLogClickEvent(),
      handleClick = React.useCallback(() => {
        if (isConciergeMicOn) {
          showNotification({
            title: "Chief of Staff voice mode is active",
            message: "Voice recording is unavailable while the Chief of Staff mic is on",
            tag: "concierge-voice-recording-unavailable",
          });
        } else {
          logClickEvent(analyticsEvents.VOICE_RECORDING_TOGGLE, "voice_recording_button", {
            extra: {
              action: audioPhase === "recording" ? "stop" : "start",
            },
          });
          if (audioPhase === "recording") {
            stopRecording();
          } else {
            startRecording();
          }
        }
      }, [
        isConciergeMicOn,
        audioPhase,
        stopRecording,
        startRecording,
        logClickEvent,
        showNotification,
      ]);
    isInputEmpty =
      !isInputEmpty ||
      canSendWithoutText ||
      hasAttachments ||
      (!!isStreamingTranscriptionEnabled &&
        (audioPhase === "recording" || audioPhase === "finalizing"));
    var canSend = !sendBlock && isInputEmpty;
    canUploadAudio = (isStreamingTranscriptionEnabled || canUploadAudio) && hasMicrophone;
    hasMicrophone = isRunning && !isInputEmpty && !context?.isOn;
    var canQueueMessage = canQueue ?? isRunning;
    isRunning = audioPhase === "idle" && !sendBlock && !isConciergeMicOn;
    isConvoLoading = isConvoLoading || isUploading || isFetchingMcpPrompts || isCreatingEnvironment;
    isUploading = !!context && !context.isOn && !isConvoLoading && !isInputEmpty && isRunning;
    isCreatingEnvironment = useIsMac();
    canQueue = useKeybindingLabel("toggleVoiceRecording");
    isFetchingMcpPrompts = isConciergeMicOn ? (
      "Voice recording is unavailable while the Chief of Staff mic is on"
    ) : isStreamingTranscriptionEnabled ? (
      <>
        {"Record Audio"} {canQueue && <span className="opacity-50">{canQueue}</span>}
      </>
    ) : (
      "Record Audio"
    );
    isStreamingTranscriptionEnabled = isStreamingTranscriptionEnabled ? (
      <>
        {"Stop Recording"} {canQueue && <span className="opacity-50">{canQueue}</span>}
      </>
    ) : (
      "Recording"
    );
    var queuedMessageDeliveryStrategy = useQueuedMessageDeliveryStrategy(),
      sendWithModEnter = useSendWithModEnter(),
      sendShortcut = sendWithModEnter
        ? isCreatingEnvironment
          ? "\u2318\u23ce"
          : "Ctrl+Enter"
        : isCreatingEnvironment
          ? "\u23ce"
          : "Enter",
      secondarySendShortcut = isCreatingEnvironment ? "\u2325\u23ce" : "Alt+Enter";
    isCreatingEnvironment = React.useMemo(() => {
      if (audioPhase === "recording") return "Stop Recording and Send";
      if (!canQueueMessage) return `Send Message ${sendShortcut}`;
      var isNextInvocation =
          queuedMessageDeliveryStrategy === cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION,
        secondaryActionLabel = isNextInvocation ? "Queue Message" : "Send Immediately";
      return (
        <div className="flex flex-col gap-0.5 text-sm text-left max-w-[320px]">
          <div>
            {isNextInvocation ? "Send Message" : "Queue Message"} {sendShortcut}
          </div>
          <div className="opacity-75">
            {secondaryActionLabel}
            {" ("}
            {secondarySendShortcut})
          </div>
        </div>
      );
    }, [
      queuedMessageDeliveryStrategy,
      audioPhase,
      sendShortcut,
      secondarySendShortcut,
      canQueueMessage,
    ]);
    canQueue = React.useCallback(() => {
      if (!canQueueMessage) return [];
      var isNextInvocation =
          queuedMessageDeliveryStrategy === cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION,
        primaryStrategy = isNextInvocation
          ? cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
          : cortexPb.MessageDeliveryStrategy.WHEN_IDLE,
        secondaryStrategy = isNextInvocation
          ? cortexPb.MessageDeliveryStrategy.WHEN_IDLE
          : cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION;
      return [
        {
          id: "send-primary",
          label: isNextInvocation ? "Send Message" : "Queue Message",
          accelerator: sendWithModEnter ? "CmdOrCtrl+Enter" : "Enter",
          disabled: !canSend,
          onClick: () => {
            submit(primaryStrategy);
          },
        },
        {
          id: "send-secondary",
          label: isNextInvocation ? "Queue Message" : "Send Immediately",
          accelerator: "Alt+Enter",
          disabled: !canSend,
          onClick: () => {
            submit(secondaryStrategy);
          },
        },
      ];
    }, [queuedMessageDeliveryStrategy, canQueueMessage, canSend, submit, sendWithModEnter]);
    return (
      <div className="flex items-center gap-1.5">
        {canUploadAudio &&
          !context?.isOn &&
          (!isDictationReworkEnabled ||
            (audioPhase !== "finalizing" && audioPhase !== "submitting")) && (
            <div className="flex items-center">
              {audioPhase === "submitting" ? (
                <VoiceRecordButton
                  isRecording={false}
                  disabled
                  className="opacity-40 !cursor-not-allowed"
                  padding="p-1.5"
                  iconSize={18}
                />
              ) : audioPhase === "finalizing" ? (
                <>
                  <div
                    className="flex items-center justify-center w-7 h-7 p-1.5"
                    data-tooltip-id="input-send-button-finalizing-tooltip"
                    role="status"
                  >
                    <LoadingSpinner size={16} className="w-4 h-4 text-muted-foreground" />
                    <ScreenReaderOnly>Finalizing transcription...</ScreenReaderOnly>
                  </div>
                  <CompactTooltipBaseUi
                    id="input-send-button-finalizing-tooltip"
                    content="Finalizing..."
                  />
                </>
              ) : (
                <VoiceRecordButton
                  isRecording={audioPhase === "recording"}
                  audioLevel={audioLevel}
                  onClick={handleClick}
                  disabled={isConciergeMicOn || (isConvoLoading && audioPhase !== "recording")}
                  className={joinClassNames(
                    audioPhase === "recording" ? "" : "hover:bg-secondary",
                    "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  )}
                  padding="p-1.5"
                  iconSize={18}
                  data-tooltip-id="input-send-button-record-tooltip"
                />
              )}
            </div>
          )}
        {context && isUploading && (
          <VoicePill isOn={false} onStart={context.start} onEnd={context.stop} />
        )}
        {isConvoLoading ? (
          <button
            type="button"
            disabled
            aria-label="Send message"
            data-testid="send-button-loading"
            className="agy-send-button flex items-center justify-center w-7 h-7 p-1.5 rounded-full text-muted-foreground bg-secondary cursor-not-allowed"
          >
            <span role="status" className="flex items-center justify-center">
              <LoadingSpinner size={16} className="w-4 h-4 text-muted-foreground" />
              <ScreenReaderOnly>Loading...</ScreenReaderOnly>
            </span>
          </button>
        ) : audioPhase === "submitting" ? (
          <div
            className="flex items-center justify-center w-7 h-7 p-1.5 rounded-full bg-secondary"
            data-testid="send-button-pending"
            role="status"
          >
            <LoadingSpinner size={16} className="w-4 h-4 text-muted-foreground" />
            <ScreenReaderOnly>Sending transcribed message...</ScreenReaderOnly>
          </div>
        ) : hasMicrophone ? (
          <InputCancelButton
            onClick={cancelInvocation}
            className={isUploading ? "ml-1.5" : undefined}
          />
        ) : context && !isInputEmpty && (context.isOn || isRunning) ? null : (
          <ContextMenu
            items={canQueue}
            disabled={!canQueueMessage}
            className={context?.isOn ? "flex animate-fade-in" : "flex"}
          >
            <button
              ref={ref}
              type="button"
              aria-label="Send message"
              data-testid="send-button"
              onClick={() => {
                submit();
              }}
              disabled={!canSend}
              className={joinClassNames(
                "agy-send-button flex items-center justify-center w-7 h-7 p-1.5 rounded-full transition-all duration-150",
                canSend
                  ? "bg-primary text-primary-foreground hover:opacity-90 cursor-pointer"
                  : "text-muted-foreground bg-secondary cursor-not-allowed"
              )}
              data-tooltip-id="input-send-button-send-tooltip"
            >
              <SymbolIcon
                name="arrow_forward"
                size={16}
                className={joinClassNames(
                  "w-4 h-4",
                  canSend ? "text-primary-foreground" : "text-muted-foreground"
                )}
              />
            </button>
          </ContextMenu>
        )}
        {!isConvoLoading && (
          <>
            <CompactTooltipBaseUi
              id="input-send-button-send-tooltip"
              className="max-w-[320px] whitespace-normal"
            >
              {sendBlock?.reason ?? isCreatingEnvironment}
            </CompactTooltipBaseUi>
            <CompactTooltipBaseUi id="input-send-button-record-tooltip">
              {audioPhase === "recording" ? isStreamingTranscriptionEnabled : isFetchingMcpPrompts}
            </CompactTooltipBaseUi>
          </>
        )}
      </div>
    );
  };
  InputCancelButton = ({ onClick: onClick, className: className }) => {
    var content = useIsMac() ? "Cancel (\u2303C)" : "Cancel (Ctrl+D)";
    return (
      <>
        <button
          type="button"
          aria-label={content}
          data-testid="input-cancel-button"
          data-tooltip-id="input-send-button-cancel-tooltip"
          className={joinClassNames(
            "bg-secondary hover:opacity-90 w-7 h-7 rounded-full cursor-pointer flex items-center justify-center transition-colors",
            className
          )}
          onClick={onClick}
        >
          <div className="bg-red-500 w-[0.625rem] h-[0.625rem] rounded-[1px]" />
        </button>
        <CompactTooltipBaseUi id="input-send-button-cancel-tooltip" content={content} />
      </>
    );
  };
  COMPOSER_ROOT_DATA_ATTR = {
    ["data-agent-composer-root"]: "",
  };
  QueuedMediaThumbnail = ({ mediaItem: mediaItem, index: index, resolveUrl: resolveUrl }) => {
    var [isOpen, setIsOpen] = React.useState(false),
      content = React.useId(),
      conversationId = useConversationId(),
      { category: category } = getMediaDisplayInfo(mediaItem.description, mediaItem.mimeType),
      isVideo = category === "video",
      mediaLabel = isVideo ? "Video" : "Image",
      src = mediaItem.uri ? resolveUrl?.(mediaItem.uri) : undefined,
      src2 = getMediaThumbnailDataUrl(mediaItem) || (category === "image" ? src : undefined);
    index = `${content}-compact-media-${index}`;
    content = mediaItem.description || mediaLabel;
    return (
      <>
        <ImageContextMenu
          src={() => resolveMediaSrc(mediaItem, resolveUrl, src2)}
          originalFilePath={mediaItem.description || mediaItem.uri}
          disabled={!(category === "image" && src2)}
        >
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
            }}
            className="w-6 h-6 rounded border border-border overflow-hidden cursor-pointer hover:opacity-80 flex-shrink-0 flex items-center justify-center bg-muted"
            data-tooltip-id={index}
            aria-label={`View ${content}`}
          >
            {src2 ? (
              <img
                src={src2}
                alt={mediaLabel}
                draggable={!isVideo}
                className="w-full h-full object-cover"
              />
            ) : (
              <SymbolIcon name="image" size={14} className="text-muted-foreground" />
            )}
          </button>
        </ImageContextMenu>
        <CompactTooltipBaseUi id={index} content={content} place="top" />
        {isOpen && (
          <MediaModal
            media={mediaItem}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            src={src}
            conversationId={conversationId}
          />
        )}
      </>
    );
  };
  QueuedPdfAttachmentBadge = ({ mediaItem: mediaItem, index: index, resolveUrl: resolveUrl }) => {
    var [isOpen, setIsOpen] = React.useState(false),
      baseId = React.useId(),
      conversationId = useConversationId(),
      {
        displayName: displayName,
        extension: extension,
        category: category,
      } = getMediaDisplayInfo(mediaItem.description, mediaItem.mimeType);
    index = `${baseId}-compact-${extension}-${index}`;
    return (
      <>
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
          }}
          className="w-6 h-6 rounded border border-border cursor-pointer hover:opacity-80 flex-shrink-0 flex items-center justify-center bg-red-100 dark:bg-red-950"
          data-tooltip-id={index}
          aria-label={`View ${displayName}`}
        >
          <FileExtensionBadge
            size="sm"
            extension={extension}
            badgeColor={category === "pdf" ? "bg-red-500" : undefined}
          />
        </button>
        <CompactTooltipBaseUi id={index} content={displayName} place="top" />
        {isOpen && (
          <MediaModal
            media={mediaItem}
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            src={mediaItem.uri ? resolveUrl?.(mediaItem.uri) : undefined}
            conversationId={conversationId}
          />
        )}
      </>
    );
  };
  QueuedAudioBadge = ({ mediaItem: mediaItem, index: index }) => {
    index = `${React.useId()}-compact-audio-${index}`;
    mediaItem = mediaItem.description || "Audio clip";
    return (
      <>
        <div
          className="w-6 h-6 rounded border border-border flex-shrink-0 flex items-center justify-center bg-muted text-muted-foreground"
          data-tooltip-id={index}
        >
          <SymbolIcon name="mic" size={14} />
        </div>
        <CompactTooltipBaseUi id={index} content={mediaItem} place="top" />
      </>
    );
  };
  QueuedCommentsBadge = ({ step: step, index: index }) => {
    var [isOpen, setIsOpen] = React.useState(false);
    index = `${React.useId()}-compact-comment-${index}`;
    var commentSummaries = React.useMemo(
      () =>
        groupUserComments(step.artifactComments, step.fileDiffComments, step.fileComments).map(
          (item) => {
            var pathBasename = getPathBasename(item.uri) || item.uri;
            item = item.comments.length;
            return `${pathBasename}: ${item} ${item === 1 ? "comment" : "comments"}`;
          }
        ),
      [step.artifactComments, step.fileDiffComments, step.fileComments]
    );
    return (
      <>
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
          }}
          className="w-6 h-6 rounded border border-border flex-shrink-0 flex items-center justify-center bg-muted text-muted-foreground cursor-pointer hover:bg-secondary hover:text-foreground"
          data-tooltip-id={index}
          aria-label="View comments"
        >
          <SymbolIcon name="chat_bubble" size={14} />
        </button>
        <CompactTooltipBaseUi id={index} place="top">
          <div className="flex flex-col gap-0.5">
            {commentSummaries.map((item, index) => (
              <div key={index}>{item}</div>
            ))}
          </div>
        </CompactTooltipBaseUi>
        {isOpen && (
          <ReviewCommentsModal
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
            }}
            artifactComments={step.artifactComments}
            fileDiffComments={step.fileDiffComments}
            fileComments={step.fileComments}
          />
        )}
      </>
    );
  };
  QueuedMediaAttachmentStrip = ({ media: media, resolveUrl: resolveUrl }) => {
    var attachmentItems = React.useMemo(() => {
        var {
            images: images,
            videos: videos,
            audio: audio,
            pdfs: pdfs,
          } = groupMediaByCategory(media),
          items = [];
        for (let item of [...images, ...videos])
          items.push({
            type: "media",
            item: item,
          });
        for (let item of pdfs)
          items.push({
            type: "pdf",
            item: item,
          });
        for (let item of audio)
          items.push({
            type: "audio",
            item: item,
          });
        return items;
      }, [media]),
      overflowCount = attachmentItems.length,
      id = React.useId();
    attachmentItems = overflowCount <= 3 ? attachmentItems : attachmentItems.slice(0, 2);
    overflowCount -= attachmentItems.length;
    return (
      <div className="flex flex-row items-center gap-1 flex-shrink-0">
        {attachmentItems.map(({ type: type, item: item }, index) =>
          type === "media" ? (
            <QueuedMediaThumbnail
              key={index}
              mediaItem={item}
              index={index}
              resolveUrl={resolveUrl}
            />
          ) : type === "pdf" ? (
            <QueuedPdfAttachmentBadge
              key={index}
              mediaItem={item}
              index={index}
              resolveUrl={resolveUrl}
            />
          ) : (
            <QueuedAudioBadge key={index} mediaItem={item} index={index} />
          )
        )}
        {overflowCount > 0 && (
          <>
            <div
              className="w-6 h-6 rounded border border-border flex-shrink-0 flex items-center justify-center bg-muted text-muted-foreground text-[10px] font-semibold select-none cursor-default"
              data-tooltip-id={id}
            >
              +{overflowCount}
            </div>
            <CompactTooltipBaseUi id={id} content={`+${overflowCount} attachments`} place="top" />
          </>
        )}
      </div>
    );
  };
  QueuedMessageActions = ({
    onDelete: onDelete,
    onEdit: onEdit,
    onSendNow: onSendNow,
    messageLabel: messageLabel,
  }) => {
    messageLabel = messageLabel ? messageLabel.replace(/\s+/g, " ").trim() : "";
    var editAriaLabel = (messageLabel =
        messageLabel.length > 60 ? `${messageLabel.slice(0, 57)}...` : messageLabel)
        ? `Edit: ${messageLabel}`
        : "Edit",
      deleteAriaLabel = messageLabel ? `Delete: ${messageLabel}` : "Delete";
    return (
      <div data-testid="queued-decorators" className="flex items-center gap-0.5">
        {onSendNow && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onSendNow}
            tooltip="Send Now"
            aria-label={messageLabel ? `Send now: ${messageLabel}` : "Send Now"}
          >
            <SymbolIcon name="arrow_forward" size={16} />
          </Button>
        )}
        {onEdit && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onEdit}
            tooltip="Edit"
            aria-label={editAriaLabel}
          >
            <SymbolIcon name="edit" size={16} />
          </Button>
        )}
        {onDelete && (
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onDelete}
            tooltip="Delete"
            aria-label={deleteAriaLabel}
          >
            <SymbolIcon name="delete" size={16} />
          </Button>
        )}
      </div>
    );
  };
  QueuedMessagesCardContent = ({
    pendingUserInputs: pendingUserInputs,
    cascadeId: cascadeId,
    onEdit: onEdit,
    onSendNow: onSendNow,
  }) => {
    var deleteQueuedMessage = useDeleteQueuedMessage(cascadeId, announceQueuedMessageDeleted),
      { stepHandler: stepHandler } = useCortexStepHandler(),
      artifactFileAccessMode = useArtifactFileAccessMode(),
      featureResolveUrl = useFeatureManager().get("resolveUrl"),
      resolveUrl =
        artifactFileAccessMode === "readFile"
          ? undefined
          : (featureResolveUrl ?? stepHandler?.resolveArtifactUrl),
      [shouldShow, setShouldShow] = usePersistentState(
        `queued-messages-card-expanded-${cascadeId}`,
        (value) => JSON.stringify(value),
        (serialized) => JSON.parse(serialized),
        true
      );
    return (
      <AgentInputCard
        role="region"
        aria-label="Queued messages"
        title={
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="shrink-0">Queued Messages</span>
            <span className="shrink-0 text-[10px] bg-secondary text-secondary-foreground rounded-full px-1.5 py-0.5 leading-none">
              {pendingUserInputs.length}
            </span>
            <span className="min-w-0 text-muted-foreground overflow-hidden text-ellipsis font-normal">
              Sends after agent finishes working
            </span>
          </div>
        }
        headerActions={
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => {
              setShouldShow(!shouldShow);
            }}
            aria-label={shouldShow ? "Collapse queued messages" : "Expand queued messages"}
            aria-expanded={shouldShow}
            data-testid="queued-messages-expand-button"
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            <SymbolIcon
              name="keyboard_arrow_up"
              size={16}
              className={joinClassNames(
                "transition-transform duration-150",
                shouldShow && "rotate-180"
              )}
            />
          </Button>
        }
        className={shouldShow ? "gap-0.5" : "gap-0"}
        data-testid="queued-messages-card"
      >
        <AnimatedCollapse shouldShow={shouldShow} durationMs={500} easingClassName="ease-expo-out">
          <div className="flex flex-col">
            {pendingUserInputs.map(({ msgId: msgId, step: step, metadata: metadata }, index) => {
              var media = step.media && step.media.length > 0,
                commentCount =
                  step.artifactComments.length +
                  step.fileDiffComments.reduce(
                    (acc, fileDiffComment) => acc + fileDiffComment.diffCommentInfos.length,
                    0
                  ) +
                  step.fileComments.reduce(
                    (acc, fileComment) => acc + fileComment.fileCommentInfos.length,
                    0
                  ),
                hasComments = commentCount > 0,
                plainText = chunksToPlainText(step.items),
                hasText = !!plainText.trim();
              return (
                <div
                  key={msgId}
                  className="flex flex-row items-center justify-between gap-3 w-full py-0.5 min-h-7"
                >
                  <div className="flex-1 min-w-0 flex flex-row items-center gap-1.5 overflow-hidden py-0.5 -my-0.5">
                    {media && (
                      <QueuedMediaAttachmentStrip media={step.media} resolveUrl={resolveUrl} />
                    )}
                    {hasComments && <QueuedCommentsBadge step={step} index={index} />}
                    {hasText ? (
                      <UserMessageItems
                        items={step.items}
                        renderLists
                        className="flex-1 line-clamp-2 min-w-0 py-0.5 -my-0.5"
                        listClassName="flex-1 min-w-0 max-h-[calc(3lh+0.25rem)] overflow-hidden py-0.5 -my-0.5"
                      />
                    ) : (
                      <span className="text-muted-foreground line-clamp-2">
                        {hasComments
                          ? commentCount === 1
                            ? "1 comment"
                            : `${commentCount} comments`
                          : "Empty message"}
                      </span>
                    )}
                  </div>
                  <div className="flex-shrink-0">
                    <QueuedMessageActions
                      messageLabel={formatQueuedMessageLabel(
                        plainText,
                        media ? step.media.length : 0,
                        hasComments
                      )}
                      onDelete={
                        deleteQueuedMessage
                          ? () => {
                              deleteQueuedMessage(msgId);
                            }
                          : undefined
                      }
                      onEdit={
                        onEdit
                          ? () => {
                              onEdit(msgId, step, metadata);
                            }
                          : undefined
                      }
                      onSendNow={
                        onSendNow
                          ? () => {
                              onSendNow(msgId, step);
                            }
                          : undefined
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedCollapse>
      </AgentInputCard>
    );
  };
  QueuedMessagesCard = React.memo(
    ({
      queuedUserInputs: queuedUserInputs,
      cascadeId: cascadeId,
      onEdit: onEdit,
      onSendNow: onSendNow,
    }) => {
      useAnnounceQueuedMessages(queuedUserInputs.length, cascadeId);
      return queuedUserInputs.length === 0 ? null : (
        <QueuedMessagesCardContent
          pendingUserInputs={queuedUserInputs}
          cascadeId={cascadeId}
          onEdit={onEdit}
          onSendNow={onSendNow}
        />
      );
    }
  );
  QueuedMessagesCard.displayName = "QueuedMessagesCard";
  ProjectEnvironmentSelector = ({
    resourceManagementProps: resourceManagementProps,
    dropdownPlacement: dropdownPlacement,
    isGitRepo: isGitRepo,
    isCitcWorkspace: isCitcWorkspace,
  }) =>
    resourceManagementProps?.mode !== "project" ? null : (
      <div className="flex items-center gap-1 min-w-0">
        <ProjectEnvironmentSelector2
          resourceManagementProps={resourceManagementProps}
          dropdownPlacement={dropdownPlacement}
          disabledWorktreeSubtitle={
            isCitcWorkspace
              ? "Workspaces are not available for this project"
              : isGitRepo === false
                ? "Worktrees are available for Git repositories"
                : "Worktrees are not available for this project"
          }
        />
      </div>
    );
  DARK_VOICE_ORB_PALETTE = {
    you: ["66,163,255", "120,196,255", "40,120,230"],
    ringAlpha: 0.12,
    composerShadow: "",
  };
  LIGHT_VOICE_ORB_PALETTE = {
    you: ["56,170,245", "120,200,250", "40,140,230"],
    ringAlpha: 0.16,
    composerShadow: ", 0 12px 32px -16px rgba(18,21,28,0.12)",
  };
  LIVE_TRANSCRIPT_VARIANT_STYLES = {
    stage: {
      lead: "text-[22px] leading-[1.45] font-medium tracking-[-0.01em]",
      body: "text-[16px] leading-7",
      gap: "mt-4",
      user: "text-[22px] leading-[1.45] font-medium tracking-[-0.01em]",
    },
    docked: {
      lead: "text-[15px] leading-6 font-medium",
      body: "text-[14px] leading-6",
      gap: "mt-2",
      user: "text-[15px] leading-6 font-medium",
    },
  };
  LIVE_DOCKED_GLASS_STYLE = {
    backgroundColor: "transparent",
    backgroundImage: `linear-gradient(to bottom, ${mixCardColorAlpha(94)} 0%, ${mixCardColorAlpha(90)} 55%, ${mixCardColorAlpha(78)} 80%, ${mixCardColorAlpha(52)} 100%)`,
    backdropFilter: "blur(28px) saturate(1.5)",
    WebkitBackdropFilter: "blur(28px) saturate(1.5)",
  };
  COMPOSER_LIVE_GLASS_STYLE = {
    backgroundColor: mixCardColorAlpha(90),
    backdropFilter: "blur(24px) saturate(1.4)",
    WebkitBackdropFilter: "blur(24px) saturate(1.4)",
  };
  AgentInputBox = React.forwardRef(
    (
      {
        handleSubmit: handleSubmit,
        restoreReviewComments: restoreReviewComments,
        cancelInvocation: cancelInvocation,
        mentionsConfig: mentionsConfig,
        comments: comments,
        initialContent: initialContent,
        isRunning: isRunning,
        canQueue: canQueue,
        canSendWithoutText: canSendWithoutText,
        isConvoLoading: isConvoLoading,
        modelSelector: modelSelector,
        environmentSelector: environmentSelector,
        feedbackBanner: feedbackBanner,
        agentSelector: agentSelector,
        permissionsSelector: permissionsSelector,
        connectorsMenu: connectorsMenu,
        toolbarPlacement = "bottom",
        renderToolbarLeading: renderToolbarLeading,
        showBottomToolbar: showBottomToolbar,
        currentModelConfig: currentModelConfig,
        sideQuestionControl: sideQuestionControl,
        contextUsageIndicator: contextUsageIndicator,
        dropdownPlacement = "top-start",
        onDriveLinkResolveError: onDriveLinkResolveError,
        onOpenDrivePlugin: onOpenDrivePlugin,
        captureScreenRecording: captureScreenRecording,
        slashCommandItems: slashCommandItems,
        refetchSlashCommandsIfStale: refetchSlashCommandsIfStale,
        getMcpPrompt: getMcpPrompt,
        agentScripts: agentScripts,
        cascadeId: cascadeId,
        draftScopeKey: draftScopeKey,
        inExistingConversation: inExistingConversation,
        conversationAgentScript: conversationAgentScript,
        messageHistoryConfig: messageHistoryConfig,
        hasQuotaOrCredits: hasQuotaOrCredits,
        resourceManagementProps: resourceManagementProps,
        selectedEnvironment: selectedEnvironment,
        setSelectedEnvironment: setSelectedEnvironment,
        isCreatingEnvironment: isCreatingEnvironment,
        isGitRepo: isGitRepo,
        isCitcWorkspace: isCitcWorkspace,
        isPendingNewWorkspace: isPendingNewWorkspace,
        isPseudoProjectSelected: isPseudoProjectSelected,
        topToolbarContent: topToolbarContent,
        battleMode: battleMode,
        autonomousModeConfig: autonomousModeConfig,
        isSignedIn: isSignedIn,
        sendDisabledReason: sendDisabledReason,
        floatingBanner: floatingBanner,
        onPromptTextChange: onPromptTextChange,
        composerHeader: composerHeader,
        aboveContent: aboveContent,
        voiceDock: voiceDock,
        isSubagent: isSubagent,
        isCloudProject: isCloudProject,
        conversationCapabilities: conversationCapabilities,
      },
      forwardedRef
    ) => {
      var featureManager = useFeatureManager(),
        enabled = featureManager.get("conversationTelemetryToggle")?.enabled ?? false,
        enabled2 = featureManager.get("dictationRework")?.enabled ?? false;
      React.useEffect(() => {
        __S.cAa = enabled2;
      }, [enabled2]);
      var supportsWorkflows = featureManager.get("supportsWorkflows"),
        supportsImageDragDrop = featureManager.get("supportsImageDragDrop"),
        isRemoteControl = featureManager.get("isRemoteControl") ?? false,
        showCloudResourceDisclosure =
          !!featureManager.get("projectsCustomizations")?.showCloudResourceDisclosure ||
          !!isCloudProject,
        {
          isOpen: isOpen,
          dismiss: dismiss,
          notifyResourceAdded: notifyResourceAdded,
        } = useCloudResourceDisclosure(showCloudResourceDisclosure),
        isMobileLayout = useIsMobileLayout(),
        disableAutoFocus = useIsTouchInput(),
        enterToSendOnTouch = usePrefValue("enterToSendOnMobile", disableAutoFocus) === true,
        sendWithModEnter = useSendWithModEnter(),
        { logEvent: logEvent2 } = useLogEvent(),
        { deleteAgentMessage: db, resolveWorkspaceUrlPreview: resolveWorkspaceUrlPreview } =
          useAgentServiceContext(),
        chatPills = useChatPills(),
        popup = useContextMenuPopup().popup,
        inExistingConversation2 = inExistingConversation ?? !!cascadeId,
        collapseWhenUnfocused = disableAutoFocus && toolbarPlacement !== "top",
        floatingContentPlacement =
          inExistingConversation2 || isMobileLayout || toolbarPlacement === "top"
            ? "top"
            : "bottom",
        [attachments, setAttachments2] = React.useState([]),
        ref3 = React.useRef([]),
        setAttachments = React.useCallback((current) => {
          current = typeof current === "function" ? current(ref3.current) : current;
          if (current.length !== 0 || ref3.current.length !== 0) {
            ref3.current = current;
            setAttachments2(current);
          }
        }, []),
        placeholder = getComposerPlaceholder({
          isSubagent: isSubagent,
          activeAgentScript:
            conversationAgentScript ??
            (inExistingConversation2 ? undefined : agentScripts?.selectedAgentScriptItem),
          supportsWorkflows: supportsWorkflows,
        }),
        [errorMessage, onError] = React.useState(null),
        [isFetchingMcpPrompts, handleMcpPromptFetchingChange] = React.useState(false),
        [errorMessage2, handleMcpPromptError] = React.useState(null),
        {
          isUploading: isUploading,
          getMedia: getMedia,
          forgetTrackedUploads: forgetTrackedUploads,
        } = useMediaArtifactUploads(attachments, onError),
        onAudioFallbackAttachment = React.useCallback(
          (attachment) => {
            setAttachments((prev) => [...prev, attachment]);
            notifyResourceAdded();
          },
          [setAttachments, notifyResourceAdded]
        ),
        {
          startRecording: startRecording,
          stopRecording: stopRecording,
          cancelRecording: cancelRecording,
          isRecording: isRecording,
          error: error,
          hasMicrophone: hasMicrophone,
        } = useAudioRecorder(onAudioFallbackAttachment),
        lexicalRef = React.useRef(null),
        optionalAgentStateProvider = useOptionalAgentStateProvider(cascadeId),
        getAsrDialogueSteps = React.useCallback(
          () => optionalAgentStateProvider?.getState().trajectorySlice?.stepsInSlice ?? [],
          [optionalAgentStateProvider]
        ),
        logEvent = React.useMemo(() => createDictationAnalyticsLogger(logEvent2), [logEvent2]),
        resolvedScopeKey = draftScopeKey ?? cascadeId ?? "__home__",
        ref4 = React.useRef(new Map()),
        eventCallback = useEventCallback((recordingId) => {
          var scopeOrOldestKey = ref4.current.get(recordingId);
          if (scopeOrOldestKey !== undefined) return scopeOrOldestKey;
          if (ref4.current.size >= 64) {
            scopeOrOldestKey = ref4.current.keys().next().value;
            if (scopeOrOldestKey !== undefined) {
              ref4.current.delete(scopeOrOldestKey);
            }
          }
          ref4.current.set(recordingId, resolvedScopeKey);
          return resolvedScopeKey;
        }),
        onDictationLease = React.useCallback(
          (recordingId) => {
            eventCallback(recordingId);
            return acquireDictationLease(recordingId);
          },
          [eventCallback]
        ),
        onClipChunk = React.useCallback(
          (chunk) => {
            var scopeKey = eventCallback(chunk.recordingId);
            getDictationRecordingStore().then((result) =>
              result?.appendChunk({
                ...chunk,
                scopeKey: scopeKey,
              })
            );
          },
          [eventCallback]
        ),
        onClipDiscarded = React.useCallback((recordingId) => {
          ref4.current.delete(recordingId);
          getDictationRecordingStore().then((result) => result?.deleteRecording(recordingId));
        }, []),
        [errorMessage3, setErrorMessage3] = React.useState(null),
        currentModelSupportsAudio = modelSupportsAudio(currentModelConfig),
        [prevScopeKey, setPrevScopeKey] = React.useState(resolvedScopeKey);
      if (prevScopeKey !== resolvedScopeKey) {
        setPrevScopeKey(resolvedScopeKey);
        if (errorMessage3 !== null) {
          setErrorMessage3(null);
        }
      } else {
        if (currentModelSupportsAudio && errorMessage3 !== null) {
          setErrorMessage3(null);
        }
      }
      var clearDictationScope = React.useCallback(() => {
          setErrorMessage3(null);
          getDictationRecordingStore().then((result) =>
            result?.deleteUnleasedInScope(resolvedScopeKey)
          );
        }, [resolvedScopeKey]),
        setSelectedMedia = React.useCallback(
          (nextMedia) => {
            var prevMedia = ref3.current;
            nextMedia = typeof nextMedia === "function" ? nextMedia(prevMedia) : nextMedia;
            var set = new Set(nextMedia);
            for (let attachment of prevMedia) {
              if (!set.has(attachment) && attachment.mediaId) onClipDiscarded(attachment.mediaId);
            }
            setAttachments(nextMedia);
          },
          [onClipDiscarded, setAttachments]
        ),
        supportsAudioFallback = useEventCallback(() => modelSupportsAudio(currentModelConfig)),
        onAudioFallbackUnsupported = React.useCallback(() => {
          setErrorMessage3(
            "Speech recognition service is failing, and the current model doesn't support direct audio file input."
          );
        }, []),
        showNotification = useShowNotification(),
        onWarning = React.useCallback(
          (warning) => {
            showNotification({
              tag: "host-audio-capture-warning",
              title:
                warning.reason === "no_audio_detected" ? "Microphone silent" : "Microphone problem",
              message:
                warning.message ||
                "Check that the microphone is unmuted and the right input device is selected.",
              autoDismissMs: 8e3,
            });
          },
          [showNotification]
        ),
        hostMicTranscription = useHostMicTranscription({
          editorRef: isRemoteControl ? undefined : lexicalRef,
          cascadeId: cascadeId,
          logEvent: logEvent,
          onWarning: onWarning,
        }),
        inputComponentConfig = featureManager.get("inputComponent"),
        enableMicrophone = inputComponentConfig?.enableMicrophone ?? true,
        enableHostMicrophone = inputComponentConfig?.enableHostMicrophone ?? true,
        shouldUseHostMic =
          !isRemoteControl &&
          enableHostMicrophone &&
          (hostMicTranscription.isHostMicAvailable ||
            (hostMicTranscription.isExtensionHost && !enableMicrophone)),
        voiceDictation = useVoiceDictation({
          editorRef: shouldUseHostMic ? undefined : lexicalRef,
          cascadeId: cascadeId,
          logEvent: logEvent,
          getAsrDialogueSteps: getAsrDialogueSteps,
          onAudioFallbackAttachment: onAudioFallbackAttachment,
          onClipChunk: onClipChunk,
          onClipDiscarded: onClipDiscarded,
          onDictationLease: onDictationLease,
          supportsAudioFallback: supportsAudioFallback,
          onAudioFallbackUnsupported: onAudioFallbackUnsupported,
        }),
        {
          startStreaming: startStreaming,
          stopStreaming: stopStreaming,
          stopAndFinalize: stopAndFinalize,
          cancelStreaming: cancelStreaming,
          catchUpAttempt: catchUpAttempt,
          cancelTranscriptionCatchUp: cancelTranscriptionCatchUp,
          audioPhase: audioPhase,
          error: error2,
          hasMicrophone: hasMicrophone2,
          isAudioStreamingAvailable: isAudioStreamingAvailable,
        } = shouldUseHostMic ? hostMicTranscription : voiceDictation,
        audioLevel = shouldUseHostMic ? hostMicTranscription.audioLevel : undefined,
        isTranscribingAudio =
          enabled2 &&
          isAudioStreamingAvailable &&
          (audioPhase === "finalizing" || audioPhase === "submitting"),
        startRecording2 = React.useCallback(() => {
          setErrorMessage3(null);
          return startStreaming();
        }, [startStreaming]),
        stopAndFinalize2 = React.useCallback(() => Promise.resolve("transcribed"), []),
        audioRecorder = React.useMemo(
          () =>
            isAudioStreamingAvailable || shouldUseHostMic
              ? {
                  startRecording: startRecording2,
                  stopRecording: stopStreaming,
                  stopAndFinalize: stopAndFinalize,
                  cancelRecording: cancelStreaming,
                  audioPhase: audioPhase,
                  error: error2,
                  hasMicrophone: hasMicrophone2,
                  audioLevel: audioLevel,
                }
              : {
                  startRecording: startRecording,
                  stopRecording: stopRecording,
                  stopAndFinalize: stopAndFinalize2,
                  cancelRecording: cancelRecording,
                  audioPhase: isRecording ? "recording" : "idle",
                  error: error,
                  hasMicrophone: hasMicrophone,
                  audioLevel: undefined,
                },
          [
            isAudioStreamingAvailable,
            shouldUseHostMic,
            startRecording2,
            stopStreaming,
            stopAndFinalize,
            cancelStreaming,
            audioPhase,
            error2,
            hasMicrophone2,
            audioLevel,
            stopAndFinalize2,
            startRecording,
            stopRecording,
            cancelRecording,
            isRecording,
            error,
            hasMicrophone,
          ]
        ),
        enableVoiceRelay = featureManager.get("inputComponent")?.enableVoiceRelay ?? false,
        hideVoiceTurns = !isSubagent && enableVoiceRelay,
        voiceCallController = useVoiceCallController({
          cascadeId: cascadeId,
          planModel: currentModelConfig?.value,
          enabled:
            !isSubagent &&
            enableVoiceRelay &&
            (conversationCapabilities ?? DEFAULT_CONVERSATION_CAPABILITIES).voice &&
            (!inExistingConversation2 || !!cascadeId),
        }),
        value = React.useMemo(
          () =>
            voiceCallController
              ? {
                  ...voiceCallController,
                  hostsMicWarning: true,
                }
              : undefined,
          [voiceCallController]
        ),
        voiceSessionState = React.useSyncExternalStore(
          subscribeVoiceSession,
          getVoiceSessionState,
          getVoiceSessionState
        ),
        isVoiceConnecting = React.useSyncExternalStore(
          subscribeVoiceSession,
          isVoiceLinkConnecting,
          isVoiceLinkConnecting
        ),
        isVoiceConnectingGrace = useIsVoiceConnectingGrace(),
        prefersReducedTransparency = usePrefersReducedTransparency(),
        active = !!voiceCallController?.isOn && !isVoiceConnecting,
        showLiveGlass = active && !prefersReducedTransparency,
        recordError = useRecordError(),
        optimisticTrajectorySelector =
          useOptimisticTrajectorySelector(cascadeId, {
            selector: selectPendingAgentMessages,
            equalityFn: equalityFn,
          }) ?? [],
        optimisticRemoveQueuedMessage = useOptimisticRemoveQueuedMessage(),
        floatingContentRef = React.useRef(null),
        ref5 = React.useRef(null);
      if (ref5.current === null) {
        ref5.current = new Set();
      }
      React.useEffect(() => {
        ref5.current?.forEach((item) => {
          item();
        });
      }, [attachments, isUploading]);
      var {
          editQueuedMessage: editQueuedMessage,
          isRemovingQueuedMessage: isRemovingQueuedMessage,
        } = useEditQueuedMessage({
          cascadeId: cascadeId,
          lexicalRef: lexicalRef,
          setAttachments: setAttachments,
          restoreReviewComments: restoreReviewComments,
        }),
        title =
          sendDisabledReason ??
          (isRemovingQueuedMessage ? "Removing the message from the queue\u2026" : undefined),
        handleSendNow = React.useCallback(
          async (msgId, queuedStep) => {
            if (db && cascadeId) {
              await optimisticRemoveQueuedMessage(
                cascadeId,
                msgId,
                async (messageId, disposable) => {
                  try {
                    await handleSubmit(
                      queuedStep.items,
                      queuedStep.media,
                      () => {},
                      undefined,
                      cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION,
                      {
                        artifactComments: queuedStep.artifactComments,
                        fileDiffComments: queuedStep.fileDiffComments,
                        fileComments: queuedStep.fileComments,
                      }
                    );
                    announceToScreenReader("Queued message sent");
                  } catch (error) {
                    disposable.dispose();
                    recordError(uiErrorIds.QUEUED_MESSAGE_SEND_FAILED, error);
                    announceToScreenReader("Failed to send queued message");
                    return;
                  }
                  if (messageId)
                    try {
                      await db({
                        messageId: messageId,
                        recipient: cascadeId,
                      });
                    } catch (error) {
                      undefined;
                      recordError(uiErrorIds.QUEUED_MESSAGE_DELETE_FAILED, error);
                    }
                }
              );
            }
          },
          [db, cascadeId, handleSubmit, recordError, optimisticRemoveQueuedMessage]
        ),
        submitEditor = React.useCallback(
          (editor, event, deliveryStrategy) => {
            if (disableAutoFocus) {
              editor._rootElement?.blur();
              setIsInputFocused(false);
            }
            var editorState = editor.read(() => editor.getEditorState()),
              editorStateJson = editorState.toJSON(),
              scopeItems = lexicalNodesToScopeItems(editorStateJson.root.children),
              media = getMedia(),
              resolvedMedia =
                enabled2 && ref3.current !== attachments
                  ? ref3.current.map((item) => {
                      var attachmentIndex = attachments.indexOf(item);
                      return attachmentIndex !== -1 ? media[attachmentIndex] : item;
                    })
                  : media;
            handleSubmit(
              scopeItems,
              resolvedMedia,
              () => {
                clearLexicalEditor(editor, {
                  recordPendingMentions: true,
                });
                forgetTrackedUploads();
                clearDictationScope();
                setAttachments([]);
              },
              event,
              deliveryStrategy
            );
            if (messageHistoryConfig && !isEditorStateEmpty(editorState)) {
              messageHistoryConfig.addEntry(
                JSON.stringify(stripGhostTextFromEditorState(editorStateJson))
              );
            }
          },
          [
            handleSubmit,
            getMedia,
            forgetTrackedUploads,
            clearDictationScope,
            setAttachments,
            messageHistoryConfig,
            disableAutoFocus,
            attachments,
            enabled2,
          ]
        ),
        containsSubSecondVideo = hasSubSecondVideo(attachments),
        attachmentsError = React.useMemo(
          () => validateMediaAttachments(attachments, containsSubSecondVideo),
          [attachments, containsSubSecondVideo]
        ),
        [dismissedAttachmentsError, setDismissedAttachmentsError] = React.useState(null),
        showAttachmentsError =
          !!attachmentsError &&
          !(
            dismissedAttachmentsError?.attachments === attachments &&
            dismissedAttachmentsError.error === attachmentsError
          );
      React.useEffect(() => {
        if (attachmentsError) {
          announceToScreenReader(`Attachment error: ${attachmentsError}`);
        }
      }, [attachmentsError]);
      React.useEffect(() => {
        if (errorMessage) {
          announceToScreenReader(`Upload error: ${errorMessage}`);
        }
      }, [errorMessage]);
      React.useEffect(() => {
        if (errorMessage2) {
          announceToScreenReader(`MCP error: ${errorMessage2}`);
        }
      }, [errorMessage2]);
      React.useEffect(() => {
        if (errorMessage3) {
          announceToScreenReader(errorMessage3);
        }
      }, [errorMessage3]);
      var sendBlock = React.useMemo(
          () =>
            getComposerSendBlock({
              sendDisabledReason: title,
              attachmentsError: attachmentsError,
              isSignedIn: isSignedIn,
              hasQuotaOrCredits: hasQuotaOrCredits,
            }),
          [title, attachmentsError, isSignedIn, hasQuotaOrCredits]
        ),
        ref6 = React.useRef(false),
        finalizeAndSubmit = React.useCallback(
          async (editor, event, deliveryStrategy) => {
            if (!ref6.current) {
              if (
                audioRecorder.audioPhase === "recording" ||
                audioRecorder.audioPhase === "finalizing"
              ) {
                ref6.current = true;
                let finalizeResult;
                try {
                  finalizeResult = await audioRecorder.stopAndFinalize();
                } finally {
                  undefined;
                  ref6.current = false;
                }
                if (finalizeResult !== "transcribed" && finalizeResult !== "clip_attached") return;
              }
              submitEditor(editor, event, deliveryStrategy);
            }
          },
          [audioRecorder, submitEditor]
        ),
        handleSubmit2 = React.useCallback(
          (editor, deliveryStrategy) => {
            finalizeAndSubmit(editor, undefined, deliveryStrategy);
          },
          [finalizeAndSubmit]
        ),
        queuedUserInputs = React.useMemo(
          () =>
            decodePendingUserInputMessages(
              optimisticTrajectorySelector,
              cortexPb.MessageDeliveryStrategy.WHEN_IDLE,
              {
                hideVoiceTurns: hideVoiceTurns,
              }
            ),
          [hideVoiceTurns, optimisticTrajectorySelector]
        ),
        appendAttachments = React.useCallback(
          (newAttachments) => {
            setAttachments((prev) => [...prev, ...newAttachments]);
            if (newAttachments.length > 0) {
              notifyResourceAdded();
            }
          },
          [setAttachments, notifyResourceAdded]
        ),
        mendelIntParam = useMendelIntParam("max-media-attachments", 5),
        hasRemoteCustomizations = isRemoteCustomizations(featureManager.get("customizations")),
        { handleMediaPaste: handleMediaPaste, handleMediaFiles: handleMediaFiles } =
          useMediaAttachmentHandlers(
            appendAttachments,
            attachments.length,
            isDev,
            onError,
            mendelIntParam,
            hasRemoteCustomizations ? currentModelConfig?.supportedMimeTypes : undefined
          ),
        onMediaDrop = useEventCallback(handleMediaFiles),
        { localPaths: agentCanReadLocalPaths } =
          conversationCapabilities ?? DEFAULT_CONVERSATION_CAPABILITIES,
        [isConvoInputEmpty, setIsConvoInputEmpty] = React.useState(true),
        handleEditorChange = React.useCallback(
          (editorState) => {
            setIsConvoInputEmpty(isEditorStateEmpty(editorState));
            if (onPromptTextChange) {
              editorState.read(() => {
                var textContent = $getRoot().getTextContent();
                onPromptTextChange(textContent);
              });
            }
          },
          [onPromptTextChange]
        ),
        handleKeyDown = useCancelInvocationKeyDown(cancelInvocation, isRunning, lexicalRef),
        handleEscape = React.useCallback(
          (event) => {
            var rootElement = lexicalRef.current?.getRootElement();
            if (rootElement && document.activeElement === rootElement) {
              event.preventDefault();
            }
            rootElement?.blur();
          },
          [lexicalRef]
        ),
        composerCardRef = React.useRef(null),
        requireShiftKey = featureManager.get("dragAndDrop")?.requireShiftKey ?? false,
        preferLocalUriFileMentions =
          featureManager.get("dragAndDrop")?.preferLocalUriFileMentions ?? false,
        {
          isDraggingMedia: isDraggingMedia,
          isShiftRequiredAndMissing: isShiftRequiredAndMissing,
          dragTintStyle: dragTintStyle,
          zippingFolders: zippingFolders,
          attachPickedFolder: attachPickedFolder,
        } = useMediaDragAndDrop({
          onMediaDrop: onMediaDrop,
          allowVideo: isDev,
          requireShiftKey: requireShiftKey,
          preferLocalUriFileMentions: preferLocalUriFileMentions,
          onError: onError,
          agentCanReadLocalPaths: agentCanReadLocalPaths,
          recordError: recordError,
          composerCardRef: composerCardRef,
        }),
        handleAttachFolder = useAttachFolderHandler({
          lexicalRef: lexicalRef,
          attachPickedFolder: attachPickedFolder,
          onError: onError,
          agentCanReadLocalPaths: agentCanReadLocalPaths,
        }),
        isSendBlocked =
          !!sendBlock ||
          isConvoLoading ||
          isUploading ||
          isFetchingMcpPrompts ||
          isCreatingEnvironment ||
          zippingFolders.length > 0,
        submit = useEventCallback(() => {
          var lexical = lexicalRef.current;
          if (!(
            !lexical ||
            isSendBlocked ||
            (!canSendWithoutText &&
              audioRecorder.audioPhase === "idle" &&
              ref3.current.length === 0 &&
              isEditorStateEmpty(lexical.getEditorState()))
          )) {
            finalizeAndSubmit(lexical);
          }
        });
      React.useImperativeHandle(
        forwardedRef,
        () => ({
          lexicalRef: lexicalRef,
          getInputCardElement: () => composerCardRef.current,
          setMediaAttachments: setAttachments,
          getMediaAttachments: () => ref3.current,
          floatingContentRef: floatingContentRef,
          forgetTrackedUploads: forgetTrackedUploads,
          clearDictationScope: clearDictationScope,
          subscribeMediaChange: (listener) => {
            ref5.current?.add(listener);
            return () => ref5.current?.delete(listener);
          },
          showUploadError: onError,
          attachFiles: onMediaDrop,
          agentCanReadLocalPaths: () => agentCanReadLocalPaths,
          submit: submit,
        }),
        [
          forgetTrackedUploads,
          clearDictationScope,
          setAttachments,
          onMediaDrop,
          agentCanReadLocalPaths,
          submit,
        ]
      );
      var handleEnter = React.useCallback(
          async (event, editor) => {
            if (title)
              showNotification({
                title: title,
                tag: "send-disabled-reason",
              });
            else if (!isSendBlocked) {
              var isEmptyInput = () =>
                !canSendWithoutText &&
                audioRecorder.audioPhase === "idle" &&
                ref3.current.length === 0 &&
                isEditorStateEmpty(editor.getEditorState());
              if (event.altKey && cascadeId && isEmptyInput() && queuedUserInputs.length > 0) {
                handleSendNow(queuedUserInputs[0].msgId, queuedUserInputs[0].step);
              } else {
                if (!(enterToSendOnTouch && isEmptyInput())) {
                  await finalizeAndSubmit(editor, event);
                }
              }
            }
          },
          [
            title,
            showNotification,
            isSendBlocked,
            finalizeAndSubmit,
            cascadeId,
            canSendWithoutText,
            audioRecorder.audioPhase,
            queuedUserInputs,
            handleSendNow,
            enterToSendOnTouch,
          ]
        ),
        showEnvironmentSelector =
          !isPseudoProjectSelected &&
          !isPendingNewWorkspace &&
          selectedEnvironment !== undefined &&
          !!setSelectedEnvironment &&
          resourceManagementProps?.mode !== "standalone",
        hasAgentSelector = !!agentSelector,
        shouldShowBottomToolbar =
          showBottomToolbar && (showEnvironmentSelector || hasAgentSelector || enabled),
        portalAnchorRef = React.useRef(null),
        ref = React.useRef(null),
        handleSubmitPrompt = React.useCallback(() => {
          if (title) {
            showNotification({
              title: title,
              tag: "send-disabled-reason",
            });
          } else {
            submit();
          }
        }, [title, showNotification, submit]),
        canExecute = React.useCallback(
          (event) =>
            canExecuteSubmitPrompt({
              composer: ref.current,
              editor: lexicalRef.current?.getRootElement() ?? null,
              focused: document.activeElement,
              event: event,
              editorComposing: lexicalRef.current?.isComposing() ?? false,
            }),
          []
        );
      useCommandHandler("submitPrompt", handleSubmitPrompt, undefined, {
        canExecute: canExecute,
        allowInTextInput: true,
      });
      var jslogRef2 = useJslogRef2("AGENT_INPUT_BOX", ["keyboard_enter"]),
        ref2 = React.useCallback(
          (current) => {
            portalAnchorRef.current = current;
            jslogRef2(current);
          },
          [jslogRef2]
        ),
        [isInputFocused, setIsInputFocusedState] = React.useState(false),
        setIsInputFocused = setIsInputFocusedState;
      React.useEffect(() => {
        if (disableAutoFocus) {
          var container = ref.current;
          if (container) {
            var isInsideInputOrPopup = (target) =>
                !!target &&
                (container.contains(target) ||
                  !!target.closest(
                    '.no-focus-agent-input,[role="menu"],[role="listbox"],[role="dialog"],[data-select-popup]'
                  )),
              handleFocusIn = () => setIsInputFocused(true),
              handleDocumentPointerDown = (eventOrActiveElement) => {
                if (!isInsideInputOrPopup(eventOrActiveElement.target)) {
                  setIsInputFocused(false);
                  eventOrActiveElement = document.activeElement;
                  if (
                    eventOrActiveElement instanceof HTMLElement &&
                    container.contains(eventOrActiveElement)
                  ) {
                    eventOrActiveElement.blur();
                  }
                }
              },
              handleContainerPointerDown = (event) => {
                var rootElement = lexicalRef.current?.getRootElement();
                if (
                  rootElement &&
                  document.activeElement === rootElement &&
                  !rootElement.contains(event.target)
                ) {
                  event.preventDefault();
                }
              };
            container.addEventListener("focusin", handleFocusIn);
            container.addEventListener("pointerdown", handleContainerPointerDown, true);
            document.addEventListener("pointerdown", handleDocumentPointerDown, true);
            return () => {
              container.removeEventListener("focusin", handleFocusIn);
              container.removeEventListener("pointerdown", handleContainerPointerDown, true);
              document.removeEventListener("pointerdown", handleDocumentPointerDown, true);
            };
          }
        }
      }, [disableAutoFocus]);
      var isTopToolbar = toolbarPlacement === "top",
        projectEnvSelector =
          shouldShowBottomToolbar && showEnvironmentSelector ? (
            <ProjectEnvironmentSelector
              resourceManagementProps={resourceManagementProps}
              dropdownPlacement={dropdownPlacement}
              isGitRepo={isGitRepo}
              isCitcWorkspace={isCitcWorkspace}
            />
          ) : null,
        wrappedEnvSelector =
          isTopToolbar && projectEnvSelector ? (
            <div className="contents group/scope" data-scope-size="base">
              {projectEnvSelector}
            </div>
          ) : (
            projectEnvSelector
          ),
        toolbarElement =
          shouldShowBottomToolbar || (isTopToolbar && renderToolbarLeading) ? (
            <AnimatedCollapse
              shouldShow={!collapseWhenUnfocused || isInputFocused}
              easingClassName="ease-expo-out"
            >
              <div
                data-testid="input-box-bottom-toolbar"
                className={joinClassNames(
                  "relative z-[1] flex w-full items-center justify-between py-1 gap-2 text-sm",
                  isTopToolbar ? "pl-1 pr-2" : "px-2.5"
                )}
              >
                <div
                  className={joinClassNames(
                    "flex items-center gap-0.5 min-w-0",
                    isTopToolbar ? "flex-1" : "flex-wrap"
                  )}
                >
                  {isTopToolbar && renderToolbarLeading
                    ? renderToolbarLeading(wrappedEnvSelector)
                    : wrappedEnvSelector}
                </div>
                {shouldShowBottomToolbar && (agentSelector || enabled) && (
                  <div className="shrink-0 whitespace-nowrap ml-auto flex items-center gap-0.5">
                    {enabled && <ConversationTelemetryButton cascadeId={cascadeId} />}
                    {agentSelector}
                  </div>
                )}
              </div>
            </AnimatedCollapse>
          ) : null;
      return (
        <div
          ref={ref}
          data-testid="agent-input-box"
          className="flex flex-col w-full shrink-0"
          style={
            isMobileLayout
              ? {
                  paddingBottom: "max(0px, env(safe-area-inset-bottom))",
                }
              : undefined
          }
        >
          <div
            ref={floatingContentRef}
            className={joinClassNames(
              "relative z-[1] flex flex-col gap-2 w-full hidden-if-empty",
              floatingContentPlacement === "bottom" ? "order-last mt-2" : "mb-2"
            )}
          >
            {cascadeId && (
              <QueuedMessagesCard
                queuedUserInputs={queuedUserInputs}
                cascadeId={cascadeId}
                onEdit={editQueuedMessage}
                onSendNow={handleSendNow}
              />
            )}
            {feedbackBanner}
            {floatingBanner}
            {errorMessage && (
              <InputErrorCard
                title="Invalid Media"
                errorMessage={errorMessage}
                onDismiss={() => onError(null)}
              />
            )}
            {showAttachmentsError && attachmentsError && (
              <InputErrorCard
                title="Invalid Media"
                errorMessage={attachmentsError}
                onDismiss={() =>
                  setDismissedAttachmentsError({
                    attachments: attachments,
                    error: attachmentsError,
                  })
                }
              />
            )}
            {errorMessage2 && (
              <InputErrorCard
                title="Error fetching MCP prompt"
                errorMessage={errorMessage2}
                onDismiss={() => handleMcpPromptError(null)}
              />
            )}
            {errorMessage3 && (
              <InputErrorCard
                title="Voice dictation unavailable"
                errorMessage={errorMessage3}
                onDismiss={() => setErrorMessage3(null)}
              />
            )}
          </div>
          {composerHeader ? <div className="relative z-[1] pb-2">{composerHeader}</div> : null}
          {aboveContent && (
            <div
              className={joinClassNames(
                "relative z-[1] grid transition-[grid-template-rows,opacity] duration-300 ease-expo-out",
                !collapseWhenUnfocused || isInputFocused
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden pb-2">{aboveContent}</div>
            </div>
          )}
          {voiceCallController?.isOn && !voiceDock && <VoiceMicControls />}
          {voiceDock}
          <div
            ref={ref2}
            id="antigravity.agentSidePanelInputBox"
            className="surface-composer relative flex flex-col p-px rounded-2xl bg-card-border"
          >
            <VoiceSpeakingGlowHost active={active} />
            {topToolbarContent && <div className="relative z-[1]">{topToolbarContent}</div>}
            {isTopToolbar && toolbarElement}
            <div
              ref={composerCardRef}
              style={showLiveGlass ? COMPOSER_LIVE_GLASS_STYLE : undefined}
              className={joinClassNames(
                "surface-composer-card relative z-[1] flex flex-col gap-0 p-1 rounded-[calc(theme(borderRadius.2xl)-1px)]",
                !showLiveGlass && "bg-card"
              )}
            >
              <ImageUploadDragOverlay
                isDraggingImage={supportsImageDragDrop ? isDraggingMedia : false}
                isShiftRequiredAndMissing={isShiftRequiredAndMissing}
                tintStyle={dragTintStyle}
              />
              <div className="relative w-full">
                {((audioRecorder.audioPhase === "recording" && !isAudioStreamingAvailable) ||
                  isTranscribingAudio ||
                  attachments.length > 0 ||
                  zippingFolders.length > 0 ||
                  !!comments) && (
                  <div className="flex items-center flex-wrap gap-1 border-b border-border p-1 animate-in fade-in duration-10">
                    {attachments.length > 0 && (
                      <InputMediaAttachments
                        selectedMedia={attachments}
                        setSelectedMedia={setSelectedMedia}
                      />
                    )}
                    {isTranscribingAudio && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="flex items-center gap-1.5 px-2 h-8 border border-border rounded-lg text-xs text-secondary-foreground"
                      >
                        <LoadingSpinner size={12} />
                        <span>
                          {catchUpAttempt !== null && catchUpAttempt > 0
                            ? `Retrying transcription (attempt ${catchUpAttempt})\u2026`
                            : "Transcribing audio\u2026"}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          onClick={cancelTranscriptionCatchUp}
                          aria-label="Stop transcription"
                        >
                          <SymbolIcon name="close" size={14} />
                        </Button>
                      </div>
                    )}
                    {zippingFolders.map(({ id: id, name: name }) => (
                      <div
                        key={id}
                        role="status"
                        className="flex items-center gap-1 px-2 py-1 text-sm text-muted-foreground"
                      >
                        <LoadingSpinner size={12} />
                        {"Zipping "}
                        {name}
                        {"\u2026"}
                      </div>
                    ))}
                    {comments}
                    {audioRecorder.audioPhase === "recording" && !isAudioStreamingAvailable && (
                      <VoiceRecordingIndicator
                        isRecording
                        stopRecording={audioRecorder.stopRecording}
                        cancelRecording={audioRecorder.cancelRecording}
                        error={audioRecorder.error}
                      />
                    )}
                  </div>
                )}
                <div className="w-full rounded-lg transition-all duration-10">
                  <LexicalMessageInput
                    placeholder={placeholder}
                    handleEnter={handleEnter}
                    handleEscape={handleEscape}
                    initialContent={initialContent}
                    handleKeyDown={handleKeyDown}
                    forcePlainTextPaste
                    onEditorChange={handleEditorChange}
                    lexicalRef={lexicalRef}
                    handleMediaPaste={handleMediaPaste}
                    mentionsConfig={mentionsConfig}
                    resolveWorkspaceUrlPreview={resolveWorkspaceUrlPreview}
                    chatPills={chatPills}
                    onDriveLinkResolveError={onDriveLinkResolveError}
                    slashCommandItems={slashCommandItems}
                    refetchSlashCommandsIfStale={refetchSlashCommandsIfStale}
                    getMcpPrompt={getMcpPrompt}
                    onMcpPromptFetchingChange={handleMcpPromptFetchingChange}
                    onMcpPromptError={handleMcpPromptError}
                    contextMenuPopupFn={popup}
                    messageHistoryConfig={messageHistoryConfig}
                    disabled={isCreatingEnvironment}
                    disableAutoFocus={disableAutoFocus}
                    portalAnchorRef={portalAnchorRef}
                    dropdownPlacement={dropdownPlacement}
                    spellCheck={isRemoteControl || disableAutoFocus}
                    autoCorrect={isRemoteControl || disableAutoFocus}
                    cascadeId={cascadeId}
                    enterToSendOnTouch={enterToSendOnTouch}
                    sendWithModEnter={sendWithModEnter}
                    enableLists
                  />
                </div>
              </div>
              <VoiceModeContext.Provider value={value}>
                <ComposerFooter
                  cancelInvocation={cancelInvocation}
                  isRunning={isRunning}
                  canQueue={canQueue}
                  isConvoInputEmpty={isConvoInputEmpty}
                  canSendWithoutText={canSendWithoutText}
                  isConvoLoading={isConvoLoading}
                  handleSubmit={handleSubmit2}
                  modelSelector={modelSelector}
                  environmentSelector={environmentSelector}
                  currentModelConfig={currentModelConfig}
                  handleImageUpload={handleMediaFiles}
                  onAttachFolder={handleAttachFolder}
                  conversationCapabilities={conversationCapabilities}
                  lexicalRef={lexicalRef}
                  dropdownPlacement={dropdownPlacement}
                  captureScreenRecording={captureScreenRecording}
                  {...audioRecorder}
                  hasMicrophone={
                    audioRecorder.hasMicrophone &&
                    !voiceCallController?.isOn &&
                    (voiceSessionState !== "listening" || isVoiceConnectingGrace)
                  }
                  hasAttachments={attachments.length > 0}
                  isStreamingTranscriptionEnabled={isAudioStreamingAvailable}
                  isUploading={isUploading || zippingFolders.length > 0}
                  isFetchingMcpPrompts={isFetchingMcpPrompts}
                  sendBlock={sendBlock}
                  inExistingConversation={inExistingConversation2}
                  conversationAgentScript={conversationAgentScript}
                  isSubagent={isSubagent}
                  selectedEnvironment={selectedEnvironment}
                  battleMode={battleMode}
                  autonomousModeConfig={autonomousModeConfig}
                  setSelectedEnvironment={showBottomToolbar ? undefined : setSelectedEnvironment}
                  isCreatingEnvironment={isCreatingEnvironment}
                  isGitRepo={isGitRepo}
                  isCitcWorkspace={isCitcWorkspace}
                  isPendingNewWorkspace={isPendingNewWorkspace}
                  slashCommandItems={slashCommandItems}
                  sideQuestionControl={sideQuestionControl}
                  permissionsSelector={permissionsSelector}
                  contextUsageIndicator={contextUsageIndicator}
                  connectorsMenu={connectorsMenu}
                  onOpenDrivePlugin={onOpenDrivePlugin}
                  selectedAgent={
                    isTopToolbar && !inExistingConversation2
                      ? agentScripts?.selectedAgentScriptItem
                      : undefined
                  }
                />
              </VoiceModeContext.Provider>
            </div>
            {!isTopToolbar && toolbarElement}
          </div>
          {isOpen && <CloudResourceDisclosureModal onDismiss={dismiss} />}
        </div>
      );
    }
  );
  AgentInputBox.displayName = "AgentInputBox";
  Google3DeprecationCard = ({
    onDismiss: onDismiss,
    onSelectCitcWorkspace: onSelectCitcWorkspace,
    onLearnMore: onLearnMore,
    className: className,
  }) => (
    <div className={`flex flex-col p-px rounded-2xl bg-card-border ${className ?? ""}`}>
      <div className="flex flex-col items-center justify-center gap-2 text-center px-6 py-8 rounded-[calc(theme(borderRadius.2xl)-1px)] bg-card">
        <h3 className="font-medium text-foreground">Google3 projects are deprecated</h3>
        <p className="text-secondary-foreground">
          {"Previous chats live under a deprecated Google3 Project"}
          {" ("}
          <Button variant="link" size="custom" className="align-baseline" onClick={onLearnMore}>
            learn more
          </Button>
          {"). "}
          {"New chats will be grouped by workspace."}
        </p>
        <div className="flex items-center justify-center gap-2">
          <Button variant="secondary" size="sm" onClick={onDismiss}>
            Chat anyways
          </Button>
          <Button variant="primary" size="sm" onClick={onSelectCitcWorkspace}>
            Select CitC workspace
          </Button>
        </div>
      </div>
    </div>
  );
  INTERRUPT_AGENT_COMMAND = {
    id: "interruptAgent",
    label: "Interrupt Agent",
  };
  AgentManagerInputBox = ({
    isLoading: isLoading,
    dropdownPlacement: dropdownPlacement,
    openConversationOptimistically: openConversationOptimistically,
    conversationId: conversationId,
    agentSelector: agentSelector,
    showBottomToolbar: showBottomToolbar,
    topToolbarContent: topToolbarContent,
    aboveContent: aboveContent,
    takeoverContent: takeoverContent,
    cancelActiveQuestionBeforeSend: cancelActiveQuestionBeforeSend,
    toolbarPlacement: toolbarPlacement,
    renderToolbarLeading: renderToolbarLeading,
    hideModelSelector: hideModelSelector,
    isSideQuestion: isSideQuestion,
    parentCascadeId: parentCascadeId,
    initialQuery: initialQuery,
  }) => {
    useTrackRerenders("AgentManagerInputBox");
    useReportInputAreaTtir();
    var updateSearchParams = useUpdateSearchParams(),
      navigateToPlugin = useNavigateToPlugin(),
      handleOpenDrivePlugin = React.useCallback(
        (options) => {
          if (options?.pluginTab === "accounts") {
            navigateToPlugin(options.pluginDir || "gdrive", undefined, {
              pluginTab: "accounts",
            });
          } else {
            navigateToPlugin("gdrive", "antigravity-plugins-official/plugin/gdrive");
          }
        },
        [navigateToPlugin]
      ),
      state = useSelector(selectCurrentAuthState)?.state,
      featureManager = useFeatureManager(),
      isPluginsEnabled = featureManager.get("plugins") === true,
      isComposerConnectorsEnabled = featureManager.get("composerConnectors") === true,
      isLocalCustomizations = !isRemoteCustomizations(featureManager.get("customizations")),
      battleModeFeature = featureManager.get("battleModeFeature"),
      isBattleHarnessesEnabled = !!featureManager.get("battleHarnesses")?.enabled,
      projectManagementService = useProjectManagementService(),
      isRemoteControl = featureManager.get("isRemoteControl"),
      browserAuxPane = featureManager.get("browserAuxPane"),
      isBrowserSubagentWebviewEnabled = featureManager.get("browserSubagentWebview") === true,
      isWebviewBrowserUse = !!(
        browserAuxPane &&
        browserAuxPane.engine === "webview" &&
        isBrowserSubagentWebviewEnabled &&
        hasIsolatedWorldSupport2()
      ),
      browserStatus = React.useMemo(
        () =>
          featureManager.get("browser")?.status ?? {
            isAllowed: true,
          },
        [featureManager]
      ),
      inputComponentConfig = featureManager.get("inputComponent"),
      showPermissionsSelector = inputComponentConfig?.showPermissionsSelector ?? false,
      permissionsSelector = inputComponentConfig?.permissionsSelector,
      environmentSelector = inputComponentConfig?.environmentSelector,
      composerHeader = inputComponentConfig?.composerHeader,
      worktrees = featureManager.get("vcsWorkspaceCreation")?.worktrees ?? false,
      showInternalModesDropdown = inputComponentConfig?.showInternalModesDropdown ?? false,
      isSignedIn = isRemoteControl || !state || state === "signedIn",
      dispatch = useDispatch(),
      openAuxTab = useOpenAuxTab();
    React.useEffect(
      () =>
        subscribeLiveTranscriptOpen((cascadeId, startedAtMs) => {
          openAuxTab(
            {
              type: "customView",
              customView: {
                customPaneKey: "liveTranscript",
                serializedInputs: JSON.stringify({
                  cascadeId: cascadeId,
                  startedAtMs: startedAtMs,
                }),
              },
            },
            undefined,
            {
              keepOpen: true,
              source: "conversation_pill",
              panelScope: createPanelScope({
                cascadeId: cascadeId,
              }),
            }
          );
        }),
      [openAuxTab]
    );
    var isDraftSideQuestion = !(!isSideQuestion || conversationId || !parentCascadeId),
      isNewConversation = !conversationId && !isDraftSideQuestion,
      effectiveConversationId = isDraftSideQuestion ? parentCascadeId : conversationId,
      conversationId3 =
        isDraftSideQuestion && parentCascadeId
          ? getSideQuestionDraftScope(parentCascadeId)
          : conversationId,
      isConversationStarting = useIsConversationStarting(effectiveConversationId),
      selector = useSelector(selectCreditsState),
      parentOrConversationId = isSideQuestion && parentCascadeId ? parentCascadeId : conversationId,
      currentWorkspaceUri = useCurrentWorkspaceUri(parentOrConversationId),
      { logEvent: logEvent } = useLogEvent(),
      currentModelConfig = useSelectedModelConfig(
        conversationId3,
        isDraftSideQuestion ? parentCascadeId : undefined
      ),
      workspaceUri = featureManager.get("currentWorkspace")?.workspaceUri,
      { isPseudoProjectSelected: isPseudoProjectSelected } = usePseudoProject(workspaceUri),
      isPendingNewWorkspace = useIsMagicWorkspaceSelected(effectiveConversationId),
      openLink = useOpenLink(parentOrConversationId),
      services = useAgentServiceContext(),
      getRepoInfos = services.getRepoInfos,
      handleScreenRecording = services.handleScreenRecording,
      warmUpEnvironment = services.warmUpEnvironment,
      prepareSpareEnvironment = services.prepareSpareEnvironment,
      conversationAgentScript = useConversationAgentScript(effectiveConversationId),
      agentScripts = useAgentScripts(),
      { isGoogleInternal: isGoogleInternal } = useAgentWindowConfig().product,
      getAgentState = useGetAgentState(),
      currentProjectId = useCurrentProjectId(),
      selector2 = useSelector(selectSidebarProjectIds),
      isCurrentProjectInSidebar = currentProjectId && selector2.includes(currentProjectId),
      sidebarProjectId = isCurrentProjectInSidebar ? currentProjectId : "",
      selectedProjectId = currentProjectId ? currentProjectId : undefined,
      { clear: clear } = useClearSideQuestions(isSideQuestion ? undefined : conversationId),
      { core: core } = useToolkitServicesContext(),
      storageService = core.storageService,
      db = React.useMemo(
        () =>
          sidebarProjectId
            ? projectManagementService.getProjectStateProvider(sidebarProjectId)
            : undefined,
        [sidebarProjectId, projectManagementService]
      ),
      project = useObservableState(db),
      environmentProjectKey =
        isPendingNewWorkspace ||
        isPseudoProjectSelected ||
        selectedProjectId !== "outside-of-project"
          ? sidebarProjectId
          : "outside-of-project",
      selector4 = useSelector((rootState) =>
        environmentProjectKey
          ? rootState.newConvoResourceSelector.selectedEnvironmentByProject[environmentProjectKey]
          : undefined
      ),
      observableState = useObservableState(projectManagementService.cloudEnabledProvider) ?? true,
      isCloudEnvironment = isCloudBackend(project?.project.backendType, selector4, observableState),
      conversationCapabilities = useConversationCapabilities(
        effectiveConversationId,
        sidebarProjectId || undefined,
        isCloudEnvironment
      ),
      projectBackendType =
        isPendingNewWorkspace || isPseudoProjectSelected ? undefined : project?.project.backendType,
      orchestratorModels =
        !isSideQuestion &&
        (effectiveConversationId !== undefined ||
          isPendingNewWorkspace ||
          isPseudoProjectSelected ||
          (!isCloudEnvironment && projectBackendType !== 2 && projectBackendType !== 3)),
      cascadeConfig = useCascadeConfig(effectiveConversationId, {
        orchestratorModels: orchestratorModels,
      }),
      isRemoteConversation = useIsRemoteConversation(effectiveConversationId),
      orchestratorPickable = orchestratorModels && !isRemoteConversation,
      observableState2 = useObservableState(
        isNewConversation ? projectManagementService.projectListStateProvider : undefined
      ),
      projectTerminology = useProjectTerminology(),
      sendDisabledReason =
        !isNewConversation ||
        isPendingNewWorkspace ||
        isPseudoProjectSelected ||
        observableState2 === undefined ||
        !selectedProjectId ||
        selectedProjectId === "outside-of-project" ||
        observableState2.projectIds.includes(selectedProjectId)
          ? undefined
          : `The selected ${projectTerminology.lowercase} can't be found. Pick another ${projectTerminology.lowercase} from the ${projectTerminology.lowercase} selector to send.`,
      { dismissed: dismissed, dismiss: dismiss } = useDismissState(),
      showGoogle3Deprecation =
        isNewConversation &&
        isGoogle3Project(project) &&
        !isPendingNewWorkspace &&
        !isPseudoProjectSelected &&
        !dismissed,
      handleDismiss = React.useCallback(() => {
        logEvent("google3_deprecation_chat_anyways_click");
        dismiss();
      }, [logEvent, dismiss]),
      openQuickCitcFlow = useOpenQuickCitcFlow(),
      handleSelectCitcWorkspace = React.useCallback(() => {
        logEvent("google3_deprecation_select_citc_workspace_click");
        openQuickCitcFlow();
      }, [logEvent, openQuickCitcFlow]),
      openSidebarChangedModal = useBuildBindings()?.workspaces?.openSidebarChangedModal,
      handleLearnMore = React.useCallback(() => {
        logEvent(analyticsEvents.PROJECT_V5_MIGRATION_MODAL_OPENED);
        openSidebarChangedModal?.();
      }, [logEvent, openSidebarChangedModal]),
      projectFolderUris = useWorkspaceFolderUris(parentOrConversationId, project),
      checkIsGitRepo = React.useCallback(
        async (repoUri) => {
          return getRepoInfos
            ? ((
                await getRepoInfos({
                  repoUris: [repoUri],
                })
              )?.repos?.some((repo) => repo.scmType === codeiumCommonPb.ScmType.GIT) ?? false)
            : false;
        },
        [getRepoInfos]
      ),
      getSettingsState = useGetSettingsState(),
      savedEnvironment = usePrefValueStrict("agentEnvironment"),
      {
        selectedEnvironment: selectedEnvironment,
        setSelectedEnvironment: setSelectedEnvironment,
        isGitRepo: isGitRepo,
        isCitcWorkspace: isCitcWorkspace,
      } = useAgentEnvironmentState({
        workspaceUri:
          isNewConversation && currentWorkspaceUri ? String(currentWorkspaceUri) : undefined,
        checkIsGitRepo: checkIsGitRepo,
        isGoogleInternal: isGoogleInternal,
        savedEnvironment: savedEnvironment,
        onEnvironmentChange: React.useCallback(
          (environment) => {
            getSettingsState().setPrefValue("agentEnvironment", environment);
          },
          [getSettingsState]
        ),
        isPendingNewWorkspace: isPendingNewWorkspace,
      }),
      resourceManagementProps = useProjectResourceManagement({
        project: showBottomToolbar ? project : undefined,
      }),
      isTouchInput = useIsTouchInput(),
      isMobileLayout = useIsMobileLayout(),
      {
        getLexicalEditor: getLexicalEditor,
        inputBoxRef: inputBoxRef,
        draftsRef: draftsRef,
      } = React.useContext(InputBoxContext),
      supportsAudio = modelSupportsAudio(currentModelConfig),
      latestRef4 = useLatestRef4(supportsAudio),
      ref = React.useRef(null),
      recoverDictationRecordings = React.useCallback(() => {
        var pendingRecovery = ref.current;
        if (!pendingRecovery || pendingRecovery.isCancelled()) {
          ref.current = null;
        } else {
          if (latestRef4.current) {
            ref.current = null;
            recoverUnleasedDictationRecordings({
              scopeKey: pendingRecovery.scopeKey,
              supportsAudio: true,
              isCancelled: pendingRecovery.isCancelled,
              shouldSkip: (mediaId) =>
                inputBoxRef.current
                  ?.getMediaAttachments()
                  .some((item) => item.mediaId === mediaId) ?? false,
              append: (attachment) => {
                inputBoxRef.current?.setMediaAttachments((prevAttachments) =>
                  prevAttachments.some(
                    (item) => !!item.mediaId && item.mediaId === attachment.mediaId
                  )
                    ? prevAttachments
                    : [...prevAttachments, attachment]
                );
              },
            });
          }
        }
      }, [inputBoxRef, latestRef4]);
    useConversationDraftSync(conversationId3, draftsRef, inputBoxRef, {
      focusOnSwitch: !isTouchInput,
      onDraftStart: (draftCascadeId) => {
        if (isDraftSideQuestion) {
          if (parentCascadeId) {
            warmUpEnvironment?.(parentCascadeId);
          }
        } else {
          if (draftCascadeId) {
            warmUpEnvironment?.(draftCascadeId);
          } else {
            prepareSpareEnvironment?.();
          }
        }
      },
      onRestored: (scopeKey, isCancelled) => {
        ref.current = {
          scopeKey: scopeKey,
          isCancelled: isCancelled,
        };
        recoverDictationRecordings();
      },
    });
    React.useEffect(() => {
      if (supportsAudio) {
        recoverDictationRecordings();
      }
    }, [supportsAudio, recoverDictationRecordings]);
    var handleInputFocus = React.useCallback(() => {
        prepareSpareEnvironment?.();
      }, [prepareSpareEnvironment]),
      getTrajectoryLength = React.useCallback(
        () => getAgentState(conversationId)?.trajectorySlice?.totalStepsLength ?? 0,
        [getAgentState, conversationId]
      ),
      isBattleConversation = useSelector((rootState) =>
        conversationId ? selectIsBattleMode(rootState, conversationId) : false
      ),
      isRunning = useOptimisticTrajectorySelector(conversationId, {
        selector: selector7,
      }),
      isRunning2 = useOptimisticTrajectorySelector(conversationId, {
        selector: selector3,
      }),
      isCoordinator = useIsCoordinator(conversationId),
      openConversation = useOpenConversation(),
      { asAForkEnabled: asAForkEnabled } = getSideQuestionConfig(
        featureManager,
        conversationCapabilities.fork
      ),
      parentCascadeId2 = useParentCascadeId(conversationId),
      isSubagentOrSideQuestion = !!parentCascadeId2 || !!isSideQuestion,
      isSideQuestionEnabled =
        !isSideQuestion &&
        conversationCapabilities.sideQuestion &&
        (!parentCascadeId2 || asAForkEnabled),
      { startConversation: startConversation } = useStartConversation({
        conversationId: conversationId,
      }),
      { finalizeProjectResources: finalizeProjectResources } =
        useProjectEnvironmentSetup(currentProjectId),
      awaitConversationCondition = useAwaitConversationCondition(selectIsConversationCreating),
      createMagicProject = useCreateMagicProject(),
      magicWorkspaceVcsPref = useMagicWorkspaceVcsPref(),
      ref2 = React.useRef(null);
    useRegisterVoiceConversationHandler(
      (voiceCascadeId) => {
        var project =
          ref2.current?.cascadeId === voiceCascadeId ? ref2.current.projectId : currentProjectId;
        if (openConversationOptimistically) {
          openConversationOptimistically(voiceCascadeId, project);
        } else {
          openConversation(voiceCascadeId, {
            project: project,
          });
        }
      },
      !isSubagentOrSideQuestion &&
        (inputComponentConfig?.enableVoiceRelay ?? false) &&
        conversationCapabilities.voice,
      openConversationOptimistically
        ? async (signal) => {
            let cascadeId = generateUuid();
            if (isPendingNewWorkspace) {
              let magicProject = await createMagicProject(
                generateUuid(),
                [],
                [],
                magicWorkspaceVcsPref,
                {
                  signal: signal,
                }
              );
              signal.throwIfAborted();
              let startedConversation = await startConversation({
                cascadeId: cascadeId,
                items: [],
                workspaceUri: magicProject.workspaceUri,
                sendConvoToProjectConfig: magicProject.projectEnvironmentConfig,
                signal: signal,
              });
              ref2.current = {
                cascadeId: startedConversation.cascadeId,
                projectId: magicProject.projectId,
              };
              return startedConversation.cascadeId;
            }
            let sendConvoToProjectConfig = isCurrentProjectInSidebar
              ? await finalizeProjectResources({
                  newEnvironmentId: generateUuid(),
                  items: [],
                  media: [],
                  signal: signal,
                })
              : undefined;
            return (
              await startConversation({
                cascadeId: cascadeId,
                items: [],
                workspaceUri: currentWorkspaceUri ? String(currentWorkspaceUri) : undefined,
                sendConvoToProjectConfig: sendConvoToProjectConfig,
                signal: signal,
              })
            ).cascadeId;
          }
        : undefined,
      awaitConversationCondition
    );
    var {
        showToggle: showToggle,
        isEnabled: isEnabled,
        isActive: isActive,
        setEnabled: setEnabled,
      } = useAutonomousModeToggle(conversationId),
      showToggle2 = showToggle && !isSubagentOrSideQuestion && showInternalModesDropdown,
      autonomousModeConfig = React.useMemo(
        () => ({
          showToggle: showToggle2,
          isEnabled: isEnabled,
          onToggle: setEnabled,
        }),
        [showToggle2, isEnabled, setEnabled]
      ),
      mendelIntParam = useMendelIntParam("max-best-of-n", 8),
      maxForks = useIsAbfsWorkspace(projectFolderUris)
        ? Math.min(5, mendelIntParam)
        : mendelIntParam,
      [numForks, setNumForks2] = React.useState(() => {
        var storedForks = storageService.get("jetski_battle_mode_forks");
        storedForks = storedForks ? Number(storedForks) : 2;
        return isNaN(storedForks) ? 2 : Math.max(2, Math.min(storedForks, maxForks));
      }),
      setNumForks = React.useCallback(
        (nextNumForks) => {
          nextNumForks = Math.max(2, Math.min(nextNumForks, maxForks));
          setNumForks2(nextNumForks);
          storageService.store("jetski_battle_mode_forks", nextNumForks.toString());
        },
        [storageService, maxForks]
      ),
      {
        isBestOfNEnabled: isBestOfNEnabled,
        setIsBestOfNEnabled: setIsBestOfNEnabled,
        selectedBestOfNModels: selectedBestOfNModels,
        setSelectedBestOfNModels: setSelectedBestOfNModels,
        defaultBestOfNModels: defaultBestOfNModels,
      } = useBestOfNModelState(storageService, currentModelConfig, conversationId),
      {
        registered: registered,
        status: status,
        selected: selected,
        setSelected: setSelected,
      } = useBattleHarnessesState(isBattleHarnessesEnabled, storageService, maxForks);
    React.useEffect(() => {
      var storedForks = storageService.get("jetski_battle_mode_forks");
      storedForks = storedForks ? Number(storedForks) : 2;
      setNumForks2(isNaN(storedForks) ? 2 : Math.max(2, Math.min(storedForks, maxForks)));
    }, [conversationId, storageService, maxForks]);
    var selectedBattleModels = React.useMemo(
        () =>
          isBestOfNEnabled && selectedBestOfNModels.length >= 1
            ? selectedBestOfNModels
            : currentModelConfig
              ? [currentModelConfig]
              : [],
        [isBestOfNEnabled, selectedBestOfNModels, currentModelConfig]
      ),
      hasAgentScript = useHasAgentScript(conversationId),
      isBestOfNSupported = !!battleModeFeature && !isSubagentOrSideQuestion,
      shouldShowBattleModeToggle =
        !isMobileLayout && !hideModelSelector && isBestOfNSupported && showInternalModesDropdown,
      showBattleHarnesses =
        isBattleHarnessesEnabled &&
        !hasAgentScript &&
        isBestOfNEnabled &&
        shouldShowBattleModeToggle,
      battleHarnesses = showBattleHarnesses && selected.length > 0 ? selected : undefined,
      harnessArmPairs = React.useMemo(
        () =>
          buildBattleArms(selectedBattleModels, numForks, battleHarnesses).map(
            ({ model: model, harness: harness }) => ({
              model: model?.label ?? "",
              harness: harness,
            })
          ),
        [selectedBattleModels, numForks, battleHarnesses]
      ),
      battleMode = React.useMemo(
        () => ({
          isBattleMode: isNewConversation
            ? numForks >= 2 || (isBestOfNEnabled && selectedBestOfNModels.length >= 2)
            : isBattleConversation,
          shouldShowBattleModeToggle: shouldShowBattleModeToggle,
          numForks:
            isBestOfNEnabled && selectedBestOfNModels.length >= 2
              ? selectedBestOfNModels.length
              : numForks,
          setNumForks: setNumForks,
          maxForks: maxForks,
          isBestOfNEnabled: isBestOfNEnabled,
          setIsBestOfNEnabled: setIsBestOfNEnabled,
          selectedModels: selectedBestOfNModels,
          setSelectedModels: setSelectedBestOfNModels,
          ...(showBattleHarnesses && {
            harnesses: {
              registered: registered,
              status: status,
              selected: selected,
              setSelected: setSelected,
            },
            harnessArmPairs: harnessArmPairs,
          }),
        }),
        [
          showBattleHarnesses,
          registered,
          status,
          selected,
          setSelected,
          harnessArmPairs,
          isNewConversation,
          numForks,
          isBestOfNEnabled,
          selectedBestOfNModels,
          setSelectedBestOfNModels,
          isBattleConversation,
          shouldShowBattleModeToggle,
          setNumForks,
          maxForks,
          setIsBestOfNEnabled,
        ]
      ),
      { handlePromptTextChange: handlePromptTextChange, bestOfNConfig: bestOfNConfig } =
        useBestOfNNudgeBanner({
          conversationId: conversationId,
          isBattleMode: battleMode.isBattleMode,
          isBestOfNEnabled: isBestOfNEnabled,
          isBattleConversation: isBattleConversation,
          isRunning: isRunning2,
          isLoading: isLoading,
          getTrajectoryLength: getTrajectoryLength,
          logEvent: logEvent,
          setIsBestOfNEnabled: setIsBestOfNEnabled,
          setNumForks: setNumForks,
          setSelectedBestOfNModels: setSelectedBestOfNModels,
          defaultBestOfNModels: defaultBestOfNModels,
          isBestOfNSupported: isBestOfNSupported,
        }),
      isRootConversation = !isSubagentOrSideQuestion,
      {
        battleTriggerPrompt: battleTriggerPrompt,
        confirmBattleTrigger: confirmBattleTrigger,
        respondToBattleTrigger: respondToBattleTrigger,
        showAutoTriggeredBattleFeedback: showAutoTriggeredBattleFeedback,
        handleRejectionFeedback: handleRejectionFeedback,
      } = useBattleTriggerPrompt(
        isRootConversation ? conversationId : undefined,
        getTrajectoryLength
      ),
      { dismissBattleWinnerSurvey: dismissBattleWinnerSurvey } =
        useBattleWinnerSurvey(conversationId),
      autonomousMode = showToggle2 && isEnabled,
      agentExecutionConfig = useAgentExecutionConfig({
        conversationId: isConversationStarting ? undefined : effectiveConversationId,
        cascadeConfig: cascadeConfig,
        autonomousMode: autonomousMode,
      }),
      messageSubmitHandler = useMessageSubmitHandler({
        conversationId: conversationId,
        selectedEnvironment: selectedEnvironment,
        selectedBattleModels: selectedBattleModels,
        numForks: numForks,
        battleHarnesses: battleHarnesses,
        isBestOfNEnabled: isBestOfNSupported && isBestOfNEnabled,
        disableSideQuestion: !isSideQuestionEnabled,
        sideQuestionOwnerId: isSideQuestion ? parentCascadeId : undefined,
        openConversationOptimistically: openConversationOptimistically,
        confirmBattleTrigger:
          battleModeFeature && isRootConversation ? confirmBattleTrigger : undefined,
        autonomousMode: autonomousMode,
        cancelActiveQuestionBeforeSend: cancelActiveQuestionBeforeSend,
        sendsOrchestratorModels: orchestratorModels,
        draftSideQuestionParentId: isDraftSideQuestion ? parentCascadeId : undefined,
      }),
      { restoreReviewComments: restoreReviewComments } = useReviewCommentsActions(),
      isCreatingEnvironment = useSelector(selectIsCreatingBackgroundWorkspace),
      [hookWarning, setHookWarning] = React.useState(null),
      ref3 = React.useRef(null),
      [activePrecheck, setActivePrecheck] = React.useState(null),
      recordError = useRecordError(),
      showNotification = useShowNotification(),
      handleDriveLinkResolveError = React.useCallback(
        ({ reason: reason }) => {
          showNotification({
            title: "Couldn't load Google Drive link title",
            message:
              reason === "permission-denied"
                ? "You don't have access to this Google Drive file, so its title couldn't be added. The link was kept as-is."
                : reason === "timeout"
                  ? "Timed out fetching the Google Drive file's title. The link was kept as-is."
                  : "Couldn't fetch the Google Drive file's title. The link was kept as-is.",
            tag: `drive-link-resolve-${reason}`,
          });
        },
        [showNotification]
      ),
      [isChecking, setIsChecking] = React.useState(false),
      [checkError, setCheckError] = React.useState(null),
      handleClose = React.useCallback(() => {
        ref3.current = null;
        setActivePrecheck(null);
        setHookWarning(null);
        setCheckError(null);
      }, []),
      handleProceedAnyway = React.useCallback(() => {
        if (ref3.current) {
          let pendingSubmission = ref3.current;
          messageSubmitHandler(
            pendingSubmission.items,
            pendingSubmission.selectedMedia,
            pendingSubmission.clearEditor,
            pendingSubmission.triggerEvent,
            pendingSubmission.deliveryStrategyOverride,
            pendingSubmission.commentOverrides
          );
          handleClose();
        }
      }, [messageSubmitHandler, handleClose]),
      buildBindings = useBuildBindings(),
      cloudtopRemoteDesktopLink = buildBindings?.corpHost?.cloudtopRemoteDesktopLink,
      sshRemoteFeature = featureManager.get("sshRemoteFeature"),
      getSshHost = React.useMemo(
        () =>
          sshRemoteFeature?.kind === "ssh"
            ? async () => {
                try {
                  return (await sshRemoteFeature.getState()).currentHost ?? undefined;
                } catch (error) {
                  undefined;
                  recordError(uiErrorIds.SSH_REMOTE_STATE_FETCH_FAILED, error);
                }
              }
            : undefined,
        [sshRemoteFeature, recordError]
      ),
      store = useStore(),
      isCloudConversation = React.useCallback(
        () =>
          effectiveConversationId
            ? getTrajectorySummary(store.getState(), effectiveConversationId)?.cloud === true
            : isCloudEnvironment,
        [store, effectiveConversationId, isCloudEnvironment]
      ),
      getBrowserCascadeId = React.useCallback(
        () =>
          isSideQuestion ||
          isCloudConversation() ||
          cascadeConfig?.plannerConfig?.toolConfig?.antigravityBrowser
            ?.enableBrowserSubagentWebview === false
            ? undefined
            : effectiveConversationId,
        [isSideQuestion, isCloudConversation, cascadeConfig, effectiveConversationId]
      ),
      handleSubmit = React.useCallback(
        async (
          items,
          selectedMedia,
          clearEditor,
          triggerEvent,
          deliveryStrategyOverride,
          commentOverrides
        ) => {
          dismissBattleWinnerSurvey();
          for (let precheck of BROWSER_COMMAND_PRECHECKS)
            if (
              items.some(
                (item) =>
                  item.chunk.case === "item" &&
                  item.chunk.value.scopeItem.case === "slashCommand" &&
                  item.chunk.value.scopeItem.value.info?.name === precheck.command
              )
            ) {
              ref3.current = {
                items: items,
                selectedMedia: selectedMedia,
                clearEditor: clearEditor,
                triggerEvent: triggerEvent,
                deliveryStrategyOverride: deliveryStrategyOverride,
                commentOverrides: commentOverrides,
              };
              setActivePrecheck(precheck);
              try {
                let precheckResult = await precheck.onTrigger({
                  services: services,
                  triggerWarning: (title, message) => {
                    setHookWarning({
                      title: title,
                      message: message,
                    });
                  },
                  isGoogleInternal: isGoogleInternal,
                  isBrowserAllowed: browserStatus.isAllowed,
                  gatingMessage: browserStatus.isAllowed ? undefined : browserStatus.gatingMessage,
                  isRemoteControl: isRemoteControl ?? false,
                  getSshHost: isCloudConversation() ? undefined : getSshHost,
                  cascadeId: getBrowserCascadeId(),
                  isWebviewBrowserUse: isWebviewBrowserUse,
                  cloudtopRemoteDesktopLink: cloudtopRemoteDesktopLink,
                });
                if (typeof precheckResult === "string" || precheckResult) {
                  setCheckError(null);
                  return;
                }
              } catch (error) {
                undefined;
                recordError(uiErrorIds.HOOK_EXECUTION_FAILED, error);
              }
              ref3.current = null;
              setActivePrecheck(null);
            }
          return messageSubmitHandler(
            items,
            selectedMedia,
            clearEditor,
            triggerEvent,
            deliveryStrategyOverride,
            commentOverrides
          );
        },
        [
          messageSubmitHandler,
          services,
          isGoogleInternal,
          recordError,
          browserStatus,
          isRemoteControl,
          isCloudConversation,
          getSshHost,
          getBrowserCascadeId,
          isWebviewBrowserUse,
          cloudtopRemoteDesktopLink,
          dismissBattleWinnerSurvey,
        ]
      ),
      handleRpcSubmit = React.useCallback(
        async (items, clearEditor) => {
          await handleSubmit(items, inputBoxRef.current?.getMediaAttachments() ?? [], clearEditor);
        },
        [handleSubmit, inputBoxRef]
      );
    useExtensionEditorRpcHandlers(getLexicalEditor, handleRpcSubmit);
    var handleCheckAgain = React.useCallback(async () => {
        if (activePrecheck && ref3.current) {
          let pendingSubmission = ref3.current,
            items = pendingSubmission.items,
            selectedMedia = pendingSubmission.selectedMedia,
            clearEditor = pendingSubmission.clearEditor,
            triggerEvent = pendingSubmission.triggerEvent,
            deliveryStrategyOverride = pendingSubmission.deliveryStrategyOverride,
            commentOverrides = pendingSubmission.commentOverrides;
          setIsChecking(true);
          setCheckError(null);
          try {
            let precheckResult = await activePrecheck.onTrigger({
              services: services,
              triggerWarning: (title, message) => {
                setHookWarning({
                  title: title,
                  message: message,
                });
              },
              isGoogleInternal: isGoogleInternal,
              isBrowserAllowed: browserStatus.isAllowed,
              gatingMessage: browserStatus.isAllowed ? undefined : browserStatus.gatingMessage,
              isRemoteControl: isRemoteControl ?? false,
              getSshHost: isCloudConversation() ? undefined : getSshHost,
              cascadeId: getBrowserCascadeId(),
              isWebviewBrowserUse: isWebviewBrowserUse,
              cloudtopRemoteDesktopLink: cloudtopRemoteDesktopLink,
            });
            if (typeof precheckResult === "string" || precheckResult) {
              setCheckError(
                typeof precheckResult === "string"
                  ? precheckResult
                  : "Validation failed. Please verify requirements and try again."
              );
            } else {
              ref3.current = null;
              setActivePrecheck(null);
              setHookWarning(null);
              handleSubmit(
                items,
                selectedMedia,
                clearEditor,
                triggerEvent,
                deliveryStrategyOverride,
                commentOverrides
              );
            }
          } catch (error) {
            undefined;
            recordError(uiErrorIds.VALIDATION_CHECK_FAILED, error);
            setCheckError("An error occurred while checking the port. Please try again.");
          } finally {
            setIsChecking(false);
          }
        }
      }, [
        activePrecheck,
        handleSubmit,
        services,
        isGoogleInternal,
        recordError,
        browserStatus,
        isRemoteControl,
        isCloudConversation,
        getSshHost,
        getBrowserCascadeId,
        isWebviewBrowserUse,
        cloudtopRemoteDesktopLink,
      ]),
      undefinedRef = React.useRef(undefined);
    React.useEffect(() => {
      if (initialQuery) {
        if (isNewConversation && initialQuery !== undefinedRef.current) {
          undefinedRef.current = initialQuery;
          var editorStateJson = create(codeiumCommonPb.TextOrScopeItemSchema, {
            chunk: {
              case: "text",
              value: initialQuery,
            },
          });
          editorStateJson = chunksToEditorStateJson([editorStateJson]);
          editorStateJson = JSON.parse(editorStateJson);
          draftsRef.current?.set("__home__", {
            editorStateJson: editorStateJson,
            media: [],
          });
          let lexicalEditor = inputBoxRef.current?.lexicalRef.current;
          if (lexicalEditor) {
            lexicalEditor.setEditorState(parseEditorState(lexicalEditor, editorStateJson));
          }
        }
        if (!isSideQuestion) {
          updateSearchParams(
            (prevParams) => {
              prevParams = {
                ...prevParams,
              };
              delete prevParams.q;
              return prevParams;
            },
            {
              replace: true,
            }
          );
        }
      } else undefinedRef.current = undefined;
    }, [
      initialQuery,
      isNewConversation,
      isSideQuestion,
      draftsRef,
      updateSearchParams,
      inputBoxRef,
    ]);
    var stopConversation = useStopConversation(conversationId, {
        isRunning: isRunning,
      }),
      cancelInvocation = React.useCallback(async () => {
        await stopConversation();
      }, [stopConversation]);
    useCommandHandler(isRunning ? INTERRUPT_AGENT_COMMAND : undefined, cancelInvocation);
    var {
        slashCommandItems: slashCommandItems,
        refetchSlashCommandsIfStale: refetchSlashCommandsIfStale,
        getMcpPrompt: getMcpPrompt,
        categories: categories,
      } = useSlashCommandsAndCategories(
        projectFolderUris,
        agentExecutionConfig.cascadeConfig,
        agentExecutionConfig.conversationId,
        agentExecutionConfig.customAgentSpec,
        agentExecutionConfig.agentScript,
        sidebarProjectId || undefined,
        useOptionalCustomizationsStore()?.provider,
        {
          conversationCapabilities: conversationCapabilities,
        }
      ),
      slashCommandItems2 = React.useMemo(
        () =>
          isSideQuestionEnabled
            ? slashCommandItems
            : slashCommandItems.filter((item) => !("name" in item && item.name === "btw")),
        [isSideQuestionEnabled, slashCommandItems]
      ),
      provider = useMentionOptionsProvider(categories),
      { commentsByArtifact: commentsByArtifact, deleteComment: deleteComment } =
        useArtifactComments(conversationId),
      { commentsByDiffFile: commentsByDiffFile, deleteComment: deleteComment2 } =
        useCascadeDiffComments(conversationId),
      { commentsByFile: commentsByFile, deleteComment: deleteComment3 } = usePanelFileComments(),
      groups = React.useMemo(
        () => [
          ...commentsByArtifact.map((item) => ({
            uri: item.ari.sourceUri,
            comments: item.comments,
            kind: isHttpUrl(item.ari.sourceUri) ? "webpage" : "artifact",
            pageTitle: item.pageTitle,
          })),
          ...Object.entries(commentsByDiffFile).map(([uri, comments]) => ({
            uri: uri,
            comments: comments,
            kind: "file-diff",
          })),
          ...Object.entries(commentsByFile).map(([uri, comments]) => ({
            uri: uri,
            comments: comments,
            kind: "file",
          })),
        ],
        [commentsByArtifact, commentsByDiffFile, commentsByFile]
      ),
      hasComments = !isSideQuestion && groups.length > 0,
      { diffViewModes: diffViewModes } = useDiffViewModes(
        conversationId,
        !!conversationId && hasComments
      ),
      cascadeId = getAttachedContextCascadeId(conversationId3),
      selector5 = useSelector(
        (rootState) =>
          !isDraftSideQuestion &&
          Object.keys(selectAttachedContext(rootState, cascadeId)).length > 0
      ),
      Indicator = buildBindings?.contextUsageIndicator?.Indicator,
      defaultContextUsageEnabled =
        !!Indicator && (featureManager.get("contextUsageIndicator") ?? false),
      contextUsageIndicatorEnabled =
        usePrefValue("contextUsageIndicatorEnabled", defaultContextUsageEnabled) === true,
      artifactsDir = useArtifactsDir(conversationId),
      {
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
      } = useBrowserPane2(conversationId),
      handleGroupClick = React.useCallback(
        (group, preferredTabId) => {
          if (group.kind === "webpage" && isBrowserPaneAvailable) {
            a: {
              var tabId = preferredTabId ?? group.comments[0]?.id;
              preferredTabId = group.uri;
              if (tabId && (tabId = map9.get(tabId))) {
                preferredTabId = tabId;
                break a;
              }
              preferredTabId = (preferredTabId = getWebpageCacheKey(preferredTabId))
                ? webpageUrlToTabIdMap.get(preferredTabId.key)
                : undefined;
            }
            openUrlInBrowserPane(
              group.uri,
              preferredTabId
                ? {
                    preferredTabId: preferredTabId,
                  }
                : undefined
            );
          } else
            openLink(group.uri, {
              isDiff: group.kind === "file-diff",
            });
        },
        [isBrowserPaneAvailable, openLink, openUrlInBrowserPane]
      ),
      handleCommentClick = React.useCallback(
        (comment, group) => {
          if (comment.id) {
            dispatch(
              setActiveCommentTarget({
                id: comment.id,
                mode: "view",
              })
            );
          }
          handleGroupClick(group, comment.id);
        },
        [dispatch, handleGroupClick]
      ),
      handleEditComment = React.useCallback(
        (comment, group) => {
          if (comment.id) {
            dispatch(
              setActiveCommentTarget({
                id: comment.id,
                mode: "edit",
              })
            );
          }
          handleGroupClick(group, comment.id);
        },
        [dispatch, handleGroupClick]
      ),
      handleDeleteComment = React.useCallback(
        (comment, group) => {
          if (comment.id) {
            if (group.kind === "artifact" || group.kind === "webpage") {
              deleteComment(group.uri, comment.id);
            } else {
              if (group.kind === "file-diff") {
                deleteComment2(group.uri, comment.id);
              } else {
                if (group.kind === "file") {
                  deleteComment3(group.uri, comment.id);
                }
              }
            }
          }
        },
        [deleteComment, deleteComment2, deleteComment3]
      ),
      hasQuotaOrCredits = React.useMemo(
        () =>
          hideModelSelector && (parentCascadeId2 || isSideQuestion)
            ? true
            : !(
                currentModelConfig
                  ? getModelQuotaError(
                      currentModelConfig,
                      selector.useAICredits,
                      selector.availableCredits,
                      selector.minimumCreditAmountForUsage
                    )
                  : undefined
              )?.code,
        [
          hideModelSelector,
          parentCascadeId2,
          isSideQuestion,
          currentModelConfig,
          selector.useAICredits,
          selector.availableCredits,
          selector.minimumCreditAmountForUsage,
        ]
      ),
      { captureScreenRecording: captureScreenRecording } = useScreenRecordingCapture({
        cascadeId: conversationId,
        handleScreenRecording: handleScreenRecording,
        addSelectedMedia: React.useCallback(
          (mediaItems) => {
            inputBoxRef.current?.setMediaAttachments((prevMedia) => [...prevMedia, ...mediaItems]);
          },
          [inputBoxRef]
        ),
      }),
      showAgentInModelFooter = toolbarPlacement === "top" && !hideModelSelector,
      showConnectorsMenu =
        isPluginsEnabled &&
        isComposerConnectorsEnabled &&
        isLocalCustomizations &&
        toolbarPlacement === "top" &&
        conversationCapabilities.connectors,
      [pluginModalState, setPluginModalState] = React.useState(),
      handleSignInPlugin = React.useCallback((plugin) => {
        setPluginModalState({
          plugin: plugin,
          isOpen: true,
          openOn: "signIn",
        });
      }, []),
      handleOpenPlugin = React.useCallback((plugin) => {
        setPluginModalState({
          plugin: plugin,
          isOpen: true,
          openOn: "configure",
        });
      }, []),
      connectorsMenu = React.useMemo(
        () =>
          showConnectorsMenu ? (
            <ConnectorsSubmenu
              conversationId={conversationId}
              projectFolderUris={projectFolderUris}
              onSignInPlugin={handleSignInPlugin}
              onOpenPlugin={handleOpenPlugin}
            />
          ) : undefined,
        [
          showConnectorsMenu,
          conversationId,
          projectFolderUris,
          handleSignInPlugin,
          handleOpenPlugin,
        ]
      ),
      modelSelector = React.useMemo(
        () =>
          hideModelSelector ? undefined : (
            <ConversationModelSelector
              placement={dropdownPlacement}
              conversationId={conversationId3}
              fallbackConversationId={isDraftSideQuestion ? parentCascadeId : undefined}
              bestOfNConfig={
                isSideQuestion
                  ? undefined
                  : {
                      isBestOfNEnabled: isBestOfNEnabled,
                      setIsBestOfNEnabled: setIsBestOfNEnabled,
                      selectedBestOfNModels: selectedBestOfNModels,
                      setSelectedBestOfNModels: setSelectedBestOfNModels,
                    }
              }
              footerExtra={showAgentInModelFooter ? agentSelector : undefined}
              orchestratorPickable={orchestratorPickable}
            />
          ),
        [
          orchestratorPickable,
          hideModelSelector,
          isSideQuestion,
          isDraftSideQuestion,
          parentCascadeId,
          dropdownPlacement,
          conversationId3,
          selectedBestOfNModels,
          setSelectedBestOfNModels,
          isBestOfNEnabled,
          setIsBestOfNEnabled,
          showAgentInModelFooter,
          agentSelector,
        ]
      ),
      mentionsConfig = React.useMemo(
        () =>
          provider
            ? {
                provider: provider,
                mentionComponent: mentionComponent,
              }
            : undefined,
        [provider]
      ),
      conversationId2 = useSelector(
        (rootState) => resolveBattleModeInfo(rootState, conversationId)?.battleId ?? conversationId3
      ),
      entries = useSelector((rootState) =>
        conversationId2
          ? (rootState.messageHistory.byConversationId[conversationId2] ?? EMPTY_MESSAGE_HISTORY)
          : rootState.messageHistory.entries
      ),
      addEntry = React.useCallback(
        (serialized) => {
          if (conversationId && conversationId2) {
            dispatch(
              addMessageHistoryEntry({
                serialized: serialized,
                conversationId: conversationId2,
              })
            );
          }
        },
        [conversationId, dispatch, conversationId2]
      ),
      messageHistoryConfig = React.useMemo(
        () => ({
          entries: entries,
          addEntry: addEntry,
        }),
        [entries, addEntry]
      ),
      feedbackBanner = React.useMemo(
        () =>
          showAutoTriggeredBattleFeedback ? (
            <BestOfNOptOutFeedbackCard onFeedback={handleRejectionFeedback} />
          ) : undefined,
        [showAutoTriggeredBattleFeedback, handleRejectionFeedback]
      ),
      isCritiqueUrl = buildBindings?.critique?.isCritiqueUrl,
      classifyCorpUrlBadge = buildBindings?.corpHost?.classifyCorpUrlBadge,
      getUrlTabIcon = React.useCallback(
        (url) => getUrlBadgeIcon(url, isCritiqueUrl, classifyCorpUrlBadge),
        [isCritiqueUrl, classifyCorpUrlBadge]
      ),
      voiceDock = isSideQuestion ? undefined : <VoiceTeleprompterDock cascadeId={conversationId} />;
    if (battleTriggerPrompt)
      return (
        <div className="relative z-10 flex flex-col gap-1 min-h-0 w-full">
          {takeoverContent && (
            <div className="relative z-[1] mb-1 flex flex-col min-h-0">{takeoverContent}</div>
          )}
          {voiceDock}
          <div className="relative z-[1]">
            <BestOfNAutoTriggerBanner
              targetN={battleTriggerPrompt.targetN}
              bannerText={battleTriggerPrompt.bannerText}
              onAccept={() => {
                respondToBattleTrigger(true);
              }}
              onReject={() => {
                respondToBattleTrigger(false);
              }}
            />
          </div>
        </div>
      );
    var isCloudProject = project?.project.backendType === 2,
      canSelectEnvironment = !isSideQuestion && (worktrees || isCloudProject);
    return (
      <div className="relative z-10 flex flex-col gap-1 min-h-0 transition-opacity group-data-[pane-unfocused]/pane:opacity-75">
        {takeoverContent && (
          <div className="relative z-[1] mb-1 flex flex-col min-h-0">{takeoverContent}</div>
        )}
        {!isSideQuestion && (
          <SideQuestionPanel
            parentCascadeId={conversationId}
            onClear={clear}
            MarkdownRenderer={MarkdownRenderer2}
            openUri={(uri, event, options) => {
              openLink(uri, {
                event: event,
                target: options?.target,
                useExternalBrowser: !!options?.useExternalBrowser,
              });
            }}
          />
        )}
        {showGoogle3Deprecation && (
          <>
            {toolbarPlacement === "top" && renderToolbarLeading && (
              <div className="flex items-center min-w-0 pl-1 pr-2">
                {renderToolbarLeading(null)}
              </div>
            )}
            <Google3DeprecationCard
              onDismiss={handleDismiss}
              onSelectCitcWorkspace={handleSelectCitcWorkspace}
              onLearnMore={handleLearnMore}
            />
          </>
        )}
        <div
          className={showGoogle3Deprecation ? "hidden" : "contents"}
          onFocus={isNewConversation ? handleInputFocus : undefined}
        >
          <AgentInputBox
            initialContent={isNewConversation ? initialQuery : undefined}
            feedbackBanner={feedbackBanner}
            voiceDock={voiceDock}
            cascadeId={conversationId}
            draftScopeKey={conversationId3 ?? "__home__"}
            inExistingConversation={!(!conversationId && !isDraftSideQuestion)}
            isSubagent={!!parentCascadeId2}
            floatingBanner={
              isSideQuestion ? undefined : (
                <InputFloatingBanners
                  project={project}
                  inputBoxRef={inputBoxRef}
                  conversationId={conversationId}
                  bestOfNConfig={bestOfNConfig}
                  autonomousModeActive={showToggle2 && isActive}
                />
              )
            }
            onPromptTextChange={handlePromptTextChange}
            handleSubmit={handleSubmit}
            restoreReviewComments={restoreReviewComments}
            cancelInvocation={cancelInvocation}
            mentionsConfig={mentionsConfig}
            onDriveLinkResolveError={handleDriveLinkResolveError}
            onOpenDrivePlugin={isPluginsEnabled ? handleOpenDrivePlugin : undefined}
            comments={
              hasComments || selector5 ? (
                <>
                  {hasComments && (
                    <CommentCountPill
                      groups={groups}
                      artifactsDir={artifactsDir}
                      getUrlTabIcon={getUrlTabIcon}
                      onGroupClick={handleGroupClick}
                      onCommentClick={handleCommentClick}
                      onEditComment={handleEditComment}
                      onDeleteComment={handleDeleteComment}
                      diffViewModes={diffViewModes}
                    />
                  )}
                  {selector5 && <AttachedContextPills cascadeId={cascadeId} />}
                </>
              ) : undefined
            }
            ref={inputBoxRef}
            isRunning={isRunning}
            canQueue={isRunning2 && !isCoordinator}
            canSendWithoutText={hasComments || selector5}
            isConvoLoading={isLoading}
            modelSelector={modelSelector}
            environmentSelector={environmentSelector}
            agentSelector={showAgentInModelFooter ? undefined : agentSelector}
            connectorsMenu={connectorsMenu}
            permissionsSelector={
              !showPermissionsSelector || hideModelSelector || isSideQuestion
                ? undefined
                : (permissionsSelector ?? (
                    <PermissionsPresetSelector
                      conversationId={conversationId}
                      dropdownPlacement={dropdownPlacement}
                    />
                  ))
            }
            toolbarPlacement={toolbarPlacement}
            renderToolbarLeading={showGoogle3Deprecation ? undefined : renderToolbarLeading}
            showBottomToolbar={showBottomToolbar}
            dropdownPlacement={dropdownPlacement}
            captureScreenRecording={isDev ? captureScreenRecording : undefined}
            currentModelConfig={currentModelConfig}
            sideQuestionControl={
              isSideQuestion ? undefined : (
                <MinimizedSideQuestionButton conversationId={conversationId} />
              )
            }
            contextUsageIndicator={
              Indicator && contextUsageIndicatorEnabled && conversationId
                ? React.createElement(Indicator, {
                    conversationId: conversationId,
                  })
                : !hideModelSelector && !isSideQuestion
                  ? (
                      <ContextWindowRingIndicator
                        conversationId={conversationId}
                        currentModelConfig={currentModelConfig}
                      />
                    )
                  : undefined
            }
            slashCommandItems={slashCommandItems2}
            refetchSlashCommandsIfStale={refetchSlashCommandsIfStale}
            getMcpPrompt={getMcpPrompt}
            agentScripts={agentScripts}
            conversationAgentScript={conversationAgentScript}
            messageHistoryConfig={messageHistoryConfig}
            hasQuotaOrCredits={hasQuotaOrCredits}
            resourceManagementProps={resourceManagementProps}
            selectedEnvironment={canSelectEnvironment ? selectedEnvironment : undefined}
            setSelectedEnvironment={canSelectEnvironment ? setSelectedEnvironment : undefined}
            isSignedIn={isSignedIn}
            sendDisabledReason={sendDisabledReason}
            isCreatingEnvironment={isCreatingEnvironment}
            isGitRepo={isGitRepo}
            isCitcWorkspace={isCitcWorkspace}
            isPendingNewWorkspace={isPendingNewWorkspace}
            isPseudoProjectSelected={isPseudoProjectSelected}
            isCloudProject={isCloudProject}
            conversationCapabilities={conversationCapabilities}
            topToolbarContent={topToolbarContent}
            composerHeader={composerHeader}
            aboveContent={aboveContent}
            battleMode={battleMode}
            autonomousModeConfig={autonomousModeConfig}
          />
        </div>
        <CommandHookWarningModal
          isOpen={hookWarning !== null}
          onClose={handleClose}
          onProceedAnyway={handleProceedAnyway}
          onCheckAgain={handleCheckAgain}
          isChecking={isChecking}
          title={hookWarning?.title || ""}
          message={hookWarning?.message}
          checkError={checkError}
          showActionButtons={ref3.current !== null}
        />
        {pluginModalState && (
          <DetailModal
            key={getPluginId(pluginModalState.plugin)}
            installDir={getPluginId(pluginModalState.plugin)}
            isOpen={pluginModalState.isOpen}
            pageRoute={{
              to: "/customizations/plugins/$pluginId",
              params: {
                pluginId: getPluginId(pluginModalState.plugin),
              },
              search: {},
            }}
            openOnSignIn={pluginModalState.openOn === "signIn"}
            openOnConfigure={pluginModalState.openOn === "configure"}
            onClose={() => {
              setPluginModalState({
                ...pluginModalState,
                isOpen: false,
              });
            }}
          />
        )}
      </div>
    );
  };
  AgentManagerInputBoxWithMentions = React.memo(function (props) {
    var Provider = useFeatureManager().get("atMentions")?.Provider;
    props = <AgentManagerInputBox {...props} />;
    return Provider ? React.createElement(Provider, null, props) : props;
  });
  ShortcutsOverlayCommandHandler = ({ onToggle: onToggle }) => {
    useCommandHandler("openShortcutsOverlay", onToggle);
    return null;
  };
  SettingsWindowCommandHandler = () => {
    var closeSettings = useSettingsFeature().useCloseSettings(),
      dispatch = useDispatch(),
      selector = useSelector(selectSettingsProjectId),
      handleCloseTab = React.useCallback(() => {
        closeSettings();
      }, [closeSettings]),
      handleOpenSettings = React.useCallback(() => {
        if (selector) {
          dispatch(setActiveScreen("General"));
        }
      }, [selector, dispatch]);
    useCommandHandler("closeTab", handleCloseTab);
    useCommandHandler(selector ? "settings.open" : undefined, handleOpenSettings);
    return null;
  };
  OnboardingNextButton = ({
    handleNext: handleNext,
    isLastScreen: isLastScreen,
    showNext: showNext,
    nextDisabled = false,
    nextBusy = false,
    nextLoading = false,
    nextLabel: nextLabel,
    nextVariant = "primary",
    nextTestId: nextTestId,
  }) => {
    isLastScreen = nextLabel ?? (isLastScreen ? "Get started" : "Next");
    return (
      <div className="flex flex-col items-center w-full">
        <div className="flex flex-col items-center mb-4">
          <Button
            size="lg"
            variant={nextDisabled ? "secondary" : nextVariant}
            onClick={handleNext}
            disabled={nextDisabled || nextLoading || !showNext}
            icon={nextLoading ? <LoadingSpinner size={16} /> : undefined}
            aria-busy={nextBusy || nextLoading || undefined}
            data-testid={nextTestId}
            className={`w-64 px-3 py-2 rounded-lg ${nextVariant === "ghost" ? "" : "shadow-sm "}${showNext ? "" : "invisible"}`}
          >
            <span key={isLastScreen} className="animate-[fade-in_200ms_var(--ease-expo-out)]">
              {isLastScreen}
            </span>
          </Button>
        </div>
      </div>
    );
  };
  OnboardingBrandGlow = ({ fadeIn: fadeIn }) => {
    var ref = React.useRef(null);
    React.useEffect(() => {
      var canvas = ref.current;
      if (canvas) {
        var reducedMotion = prefersReducedMotion(),
          renderer = createWebGlShaderRenderer(
            canvas,
            canvas.clientWidth,
            canvas.clientHeight,
            "\nprecision highp float;\nuniform vec2 uRes, uFieldRes;\nuniform float uDpr, uTime, uDark, uReach, uIntensity, uStretch, uPresence, uFieldCell;\nuniform sampler2D uField;\n\nfloat hash(vec2 p) {\n  p = fract(p * vec2(123.34, 456.21));\n  p += dot(p, p + 45.32);\n  return fract(p.x * p.y);\n}\nfloat noise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  vec2 u = f * f * (3. - 2. * f);\n  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),\n             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);\n}\nfloat fbm(vec2 p) {\n  float v = 0., a = .5;\n  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= .5; }\n  return v;\n}\n\n\nfloat halftone(vec2 px, vec2 res, float y, float t, float cell, float mask) {\n  float persp = 1. / (.55 + y);\n  vec2 g = vec2((px.x - res.x * .5) * persp, res.y * log(.55 + y));\n  g.y += 10. * sin(g.x * .007 + t * .22) + 3. * sin(g.x * .019 - t * .15);\n  vec2 c = fract(g / cell) - .5;\n  float r = .08 + .16 * mask;\n  return (1. - smoothstep(r - .06, r, length(c))) * mask;\n}\n\nconst vec3 DEEP_SPACE_BLUE = vec3(.059, .090, .227);\nconst vec3 ZENITH_BLUE = vec3(.192, .525, 1.000);\nconst vec3 SKY_BLUE = vec3(.361, .776, .988);\nconst vec3 HAZE_BLUE = vec3(.733, .886, 1.000);\n\nvec3 blueLoop(float x) {\n  x = fract(x) * 4.;\n  float f = smoothstep(0., 1., fract(x));\n  vec3 indigo = mix(DEEP_SPACE_BLUE, ZENITH_BLUE, .84);\n  vec3 ice = mix(SKY_BLUE, HAZE_BLUE, .35);\n  return x < 1. ? mix(ZENITH_BLUE, indigo, f)\n       : x < 2. ? mix(indigo, SKY_BLUE, f)\n       : x < 3. ? mix(SKY_BLUE, ice, f)\n       : mix(ice, ZENITH_BLUE, f);\n}\n\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / uRes;\n  // Fully transparent above the tallest tongue; skip the noise there.\n  if (uv.y / max(uReach, .01) - .25 * uStretch > 1.6) {\n    gl_FragColor = vec4(0.);\n    return;\n  }\n  vec2 px = gl_FragCoord.xy / uDpr;\n  vec2 res = uRes / uDpr;\n  float t = uTime;\n  vec4 noise = texture2D(uField, px / (uFieldCell * uFieldRes));\n\n  // Height above the bottom edge in units of the band, pushed up by jagged\n  // tongues that drift sideways.\n  float y = uv.y / max(uReach, .01);\n  float jut = noise.r - .5;\n  float h = y + uStretch * (.35 * jut + .1 * (noise.g - .5));\n  // Dim, not cut, the outer sides so the bottom corners keep a faint tint.\n  float glow = exp(-max(h, 0.) * max(h, 0.) * 4.) *\n      mix(.35, 1., smoothstep(0., .3, uv.x) * (1. - smoothstep(.7, 1., uv.x)));\n  vec3 base = blueLoop(px.x / res.x * .9 + t * .025 + .2 * noise.b);\n  float n = noise.a;\n  // Soft knee instead of a hard clamp, so the core has no plateau edge.\n  float field = (1. - exp(-1.8 * glow * (.75 + .45 * n))) / (1. - exp(-1.8 * 1.2));\n  float hot = .75 * smoothstep(.65, 1., field);\n\n  // Dots only inside the deepest tongues, drawn over the fill with their own\n  // alpha so the fill's low alpha doesn't wash them out.\n  float band = smoothstep(.3, .55, field) * (1. - smoothstep(.7, .98, field));\n  float mask = band * .8 * smoothstep(.12, .32, -jut);\n  // Most pixels have no dots; skip the grid math there.\n  float dA = mask > 0. ? halftone(px, res, uv.y, t, 7., mask) : 0.;\n  float grain = hash(px + fract(t * 7.) * 91.) - .5;\n\n  vec3 c, dc;\n  float a, da;\n  if (uDark > .5) {\n    // Brighten in brand color; mixing toward white reads milky on dark.\n    vec3 fill = base * (1. + .25 * hot) * mix(.7, 1.1, uIntensity);\n    c = fill + grain * .07;\n    dc = min(fill * 1.6, 1.);\n    a = field * .6;\n    a = clamp(a * mix(1., uIntensity, smoothstep(0., .5, a)) * uPresence, 0., 1.);\n    da = clamp(dA * sqrt(a) * .75, 0., 1.);\n  } else {\n    float bl = dot(base, vec3(.299, .587, .114));\n    float sky = .5 * smoothstep(.5, .73, bl);\n    vec3 tint = mix(base, vec3(.02, .675, .99), sky);\n    vec3 fill = mix(\n      vec3(1.),\n      mix(tint, vec3(1.), (.05 + hot * .3) * (1. - .65 * sky)),\n      mix(.7, .94, sky)\n    );\n    // Fade the faint tail to white so it never dips below the page background.\n    c = mix(vec3(1.), fill, smoothstep(0., .08, field)) + grain * .05;\n    dc = clamp(mix(vec3(bl), tint, 1.45) * mix(.65, .7, sky), 0., 1.);\n    // Light mode runs 80% stronger; the pale fill reads weaker on white.\n    a = field * mix(.6, .7, sky) * 1.8;\n    a = clamp(a * mix(1., uIntensity, smoothstep(0., .5, a)) * uPresence, 0., 1.);\n    da = clamp(dA * mix(.86, .95, sky) * 1.8 * uIntensity * uPresence, 0., 1.);\n  }\n  vec4 o = vec4(clamp(c, 0., 1.) * a * (1. - da) + dc * da, a + da * (1. - a));\n  // Dither light mode so the low-alpha falloff doesn't band into gray lines.\n  o += (hash(px * 1.7 + fract(t * 3.) * 57.) - .5) / 255. * (1. - uDark);\n  gl_FragColor = clamp(o, 0., 1.);\n}\n",
            {
              requireGpu: true,
              fieldPass: {
                fragmentShader:
                  "\nprecision highp float;\nuniform vec2 uRes;\nuniform float uDpr, uTime, uFieldCell;\n\nfloat hash(vec2 p) {\n  p = fract(p * vec2(123.34, 456.21));\n  p += dot(p, p + 45.32);\n  return fract(p.x * p.y);\n}\nfloat noise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  vec2 u = f * f * (3. - 2. * f);\n  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),\n             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);\n}\nfloat fbm(vec2 p) {\n  float v = 0., a = .5;\n  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= .5; }\n  return v;\n}\n\nvoid main() {\n  vec2 px = gl_FragCoord.xy * uFieldCell;\n  vec2 res = uRes / uDpr;\n  float t = uTime;\n  vec2 p = (px - res * .5) / res.y;\n  vec2 q = p + .08 * vec2(fbm(p * 2. + vec2(t * .05, 0.)),\n                          fbm(p * 2. + vec2(3.1, -t * .04))) - .04;\n  gl_FragColor = vec4(\n    fbm(vec2(px.x / 240. + t * .05, t * .03)),\n    fbm(vec2(px.x / 90. + t * .07, t * .05 + 3.)),\n    fbm(q * 1.5),\n    fbm(q * 3. + t * .05));\n}\n",
                cellCssPx: 2,
              },
            }
          ),
          applyFallback = () => {
            canvas.dataset.renderer = "fallback";
            canvas.hidden = true;
            Object.assign(canvas.parentElement.style, {
              background:
                "radial-gradient(120% 70% at 50% 100%, rgb(49 134 255 / 0.55), rgb(92 198 252 / 0.25) 45%, transparent 75%)",
            });
          },
          startTime = performance.now(),
          getPresence = (now) =>
            reducedMotion || !fadeIn
              ? 1
              : -(Math.cos(Math.PI * Math.min(1, Math.max(0, (now - startTime) / 2800))) - 1) / 2,
          lastDrawTime = -Infinity,
          drawFrame = (now) => {
            if (renderer) {
              lastDrawTime = now;
              renderer.draw({
                uTime: 12 + (reducedMotion ? 0 : (now - startTime) / 1e3),
                uDark: document.body.classList.contains("dark") ? 1 : 0,
                uReach: 0.47,
                uIntensity: 0.6,
                uPresence: getPresence(now),
                uStretch: 0.6,
              });
            }
          },
          rafId = 0,
          tick = (now) => {
            rafId = window.requestAnimationFrame(tick);
            var frameIntervalMs = getPresence(now) < 1 ? 33 : 66;
            if (now - lastDrawTime >= frameIntervalMs) {
              drawFrame(now);
            }
          },
          scheduleRender = () => {
            window.cancelAnimationFrame(rafId);
            if (renderer && !document.hidden) {
              if (reducedMotion) {
                drawFrame(performance.now());
              } else {
                rafId = window.requestAnimationFrame(tick);
              }
            }
          };
        if (renderer) {
          canvas.dataset.renderer = "webgl";
          scheduleRender();
          var resizeObserver = new ResizeObserver(() => {
              if (renderer?.resize(canvas.clientWidth, canvas.clientHeight) && !document.hidden) {
                drawFrame(performance.now());
              }
            }),
            mutationObserver = new MutationObserver(scheduleRender),
            cleanupObservers = () => {
              document.removeEventListener("visibilitychange", scheduleRender);
              resizeObserver.disconnect();
              mutationObserver.disconnect();
            },
            handleContextLost = () => {
              window.cancelAnimationFrame(rafId);
              renderer = null;
              cleanupObservers();
              applyFallback();
            };
          canvas.addEventListener("webglcontextlost", handleContextLost);
          document.addEventListener("visibilitychange", scheduleRender);
          resizeObserver.observe(canvas);
          if (reducedMotion) {
            mutationObserver.observe(document.body, {
              attributes: true,
              attributeFilter: ["class"],
            });
          }
          return () => {
            canvas.removeEventListener("webglcontextlost", handleContextLost);
            cleanupObservers();
            window.cancelAnimationFrame(rafId);
            renderer?.dispose();
          };
        }
        applyFallback();
      }
    }, [fadeIn]);
    return (
      <div
        aria-hidden="true"
        data-testid="onboarding-brand-glow"
        data-screenshot-volatile
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <canvas ref={ref} className="block w-full h-full" />
      </div>
    );
  };
  INTRO_RISE_EASE = [0.55, 0, 0.24, 1];
  INTRO_CONTENT_EASE = [0.16, 1, 0.3, 1];
  INTRO_IN_EASE = [0.5, 1, 0.89, 1];
  INTRO_RISE_PEAK_METRICS = (function ([x1, y1, x2, y2]) {
    var peakMetrics = {
      t: 0,
      y: 0,
      slope: 0,
    };
    for (let g = 1; g < 1e3; g++) {
      let bezierT = g / 1e3,
        slope =
          (3 * (1 - bezierT) * (1 - bezierT) * y1 +
            6 * (1 - bezierT) * bezierT * (y2 - y1) +
            3 * bezierT * bezierT * (1 - y2)) /
          (3 * (1 - bezierT) * (1 - bezierT) * x1 +
            6 * (1 - bezierT) * bezierT * (x2 - x1) +
            3 * bezierT * bezierT * (1 - x2));
      if (slope > peakMetrics.slope) {
        peakMetrics = {
          t:
            3 * (1 - bezierT) * (1 - bezierT) * bezierT * x1 +
            3 * (1 - bezierT) * bezierT * bezierT * x2 +
            bezierT * bezierT * bezierT,
          y:
            3 * (1 - bezierT) * (1 - bezierT) * bezierT * y1 +
            3 * (1 - bezierT) * bezierT * bezierT * y2 +
            bezierT * bezierT * bezierT,
          slope: slope,
        };
      }
    }
    return peakMetrics;
  })(INTRO_RISE_EASE);
  INTRO_CONTENT_DELAY_MS = Math.round(1750 + INTRO_RISE_PEAK_METRICS.t * 1750);
  INTRO_CONTENT_DURATION_MS = Math.round(
    ((INTRO_CONTENT_EASE[1] / INTRO_CONTENT_EASE[0]) * (1 - INTRO_RISE_PEAK_METRICS.y) * 1750) /
      INTRO_RISE_PEAK_METRICS.slope
  );
  INTRO_TOTAL_DURATION_MS = Math.max(
    3500,
    INTRO_CONTENT_DELAY_MS + 120 + INTRO_CONTENT_DURATION_MS
  );
  hasPlayedBrandIntro = false;
  OnboardingBrandShell = ({
    brandIntro: brandIntro,
    motion: motion,
    logoCaption: logoCaption,
    style: style,
    children: children,
  }) => {
    var ref = React.useRef(null),
      ref2 = React.useRef(null),
      [fadeIn] = React.useState(
        () => brandIntro && !hasPlayedBrandIntro && !prefersReducedMotion()
      ),
      [introPhase, setIntroPhase] = React.useState(fadeIn ? "logo" : "done");
    React.useLayoutEffect(() => {
      var shellEl = ref.current,
        logoEl = ref2.current;
      if (fadeIn && shellEl && logoEl) {
        hasPlayedBrandIntro = true;
        var shellMetrics = shellEl.getBoundingClientRect();
        logoEl = logoEl.getBoundingClientRect();
        var deltaY = shellMetrics.top + shellMetrics.height / 2 - (logoEl.top + logoEl.height / 2),
          toPx = (pixels) => `${pixels}px`,
          toMs = (ms) => `${ms}ms`;
        shellMetrics = {
          "--intro-in": toMs(1400),
          "--intro-in-at": toMs(500),
          "--intro-in-ease": `cubic-bezier(${INTRO_IN_EASE.join(", ")})`,
          "--intro-unblur-ease": buildIntroBlurEaseCss(1),
          "--intro-sharp-ease": buildIntroBlurEaseCss(2),
          "--intro-rise": toMs(1750),
          "--intro-rise-ease": `cubic-bezier(${INTRO_RISE_EASE.join(", ")})`,
          "--intro-content-ease": `cubic-bezier(${INTRO_CONTENT_EASE.join(", ")})`,
          "--intro-rise-at": toMs(1750),
          "--intro-content": toMs(INTRO_CONTENT_DURATION_MS),
          "--intro-card-at": toMs(60),
          "--intro-footer-at": toMs(120),
          "--intro-dx": toPx(
            shellMetrics.left + shellMetrics.width / 2 - (logoEl.left + logoEl.width / 2)
          ),
          "--intro-dy": toPx(deltaY),
          "--intro-content-dy": toPx(deltaY * (1 - INTRO_RISE_PEAK_METRICS.y)),
        };
        for (let [cssVar, cssValue] of Object.entries(shellMetrics))
          shellEl.style.setProperty(cssVar, cssValue);
        var timers = [
          setTimeout(() => {
            setIntroPhase("content");
          }, INTRO_CONTENT_DELAY_MS),
          setTimeout(() => {
            setIntroPhase("done");
          }, INTRO_TOTAL_DURATION_MS),
        ];
        return () => {
          timers.forEach(clearTimeout);
        };
      }
    }, [fadeIn]);
    var hasLogoCaption = logoCaption != null;
    style = {
      ...style,
    };
    if (hasLogoCaption) {
      style["--onboarding-logo-caption-h"] = "2.25rem";
    }
    motion = (
      <div
        ref={ref}
        data-testid="onboarding-brand-shell"
        data-intro={introPhase === "done" ? undefined : introPhase}
        data-motion={motion}
        className="onboarding-shell @container isolate w-full h-full relative flex flex-col items-center justify-start overflow-y-auto overflow-x-hidden select-none"
        style={style}
      >
        <div className="mt-auto shrink-0 pt-16 pb-6 @lg:pt-8 @lg:pb-10 flex flex-col items-center max-w-full">
          <div ref={ref2} className="w-12 h-12 text-foreground">
            <div
              data-testid="onboarding-logo"
              className={`relative w-full h-full ${introPhase === "done" ? "" : "onboarding-intro-mark"}`}
            >
              <AntigravityLogoMark className="onboarding-intro-mark-sharp w-full h-full" />
              {introPhase !== "done" && (
                <AntigravityLogoMark className="onboarding-intro-mark-blur absolute inset-0 w-full h-full" />
              )}
            </div>
          </div>
          {hasLogoCaption && (
            <div
              data-testid="onboarding-logo-caption"
              className="entrance-body mt-3 h-6 max-w-full px-6 flex items-center justify-center"
            >
              {logoCaption}
            </div>
          )}
        </div>
        {children}
      </div>
    );
    return brandIntro ? (
      <div className="relative isolate w-full h-full">
        <OnboardingBrandGlow fadeIn={fadeIn} />
        {motion}
      </div>
    ) : (
      motion
    );
  };
  themes = [
    {
      id: 1,
      displayName: "System",
      previewImageUrl: "/system.png",
    },
    {
      id: 2,
      displayName: "Light",
      previewImageUrl: "/light.png",
    },
    {
      id: 3,
      displayName: "Dark",
      previewImageUrl: "/dark.png",
    },
  ];
  GoogleColorLogo = ({ className: className }) => (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 268.1522 273.8827"
      overflow="hidden"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="google_a">
          <stop offset="0" stopColor="#0fbc5c" />
          <stop offset="1" stopColor="#0cba65" />
        </linearGradient>
        <linearGradient id="google_g">
          <stop offset=".2312727" stopColor="#0fbc5f" />
          <stop offset=".3115468" stopColor="#0fbc5f" />
          <stop offset=".3660131" stopColor="#0fbc5e" />
          <stop offset=".4575163" stopColor="#0fbc5d" />
          <stop offset=".540305" stopColor="#12bc58" />
          <stop offset=".6993464" stopColor="#28bf3c" />
          <stop offset=".7712418" stopColor="#38c02b" />
          <stop offset=".8605665" stopColor="#52c218" />
          <stop offset=".9150327" stopColor="#67c30f" />
          <stop offset="1" stopColor="#86c504" />
        </linearGradient>
        <linearGradient id="google_h">
          <stop offset=".1416122" stopColor="#1abd4d" />
          <stop offset=".2475151" stopColor="#6ec30d" />
          <stop offset=".3115468" stopColor="#8ac502" />
          <stop offset=".3660131" stopColor="#a2c600" />
          <stop offset=".4456735" stopColor="#c8c903" />
          <stop offset=".540305" stopColor="#ebcb03" />
          <stop offset=".6156363" stopColor="#f7cd07" />
          <stop offset=".6993454" stopColor="#fdcd04" />
          <stop offset=".7712418" stopColor="#fdce05" />
          <stop offset=".8605661" stopColor="#ffce0a" />
        </linearGradient>
        <linearGradient id="google_f">
          <stop offset=".3159041" stopColor="#ff4c3c" />
          <stop offset=".6038179" stopColor="#ff692c" />
          <stop offset=".7268366" stopColor="#ff7825" />
          <stop offset=".884534" stopColor="#ff8d1b" />
          <stop offset="1" stopColor="#ff9f13" />
        </linearGradient>
        <linearGradient id="google_b">
          <stop offset=".2312727" stopColor="#ff4541" />
          <stop offset=".3115468" stopColor="#ff4540" />
          <stop offset=".4575163" stopColor="#ff4640" />
          <stop offset=".540305" stopColor="#ff473f" />
          <stop offset=".6993464" stopColor="#ff5138" />
          <stop offset=".7712418" stopColor="#ff5b33" />
          <stop offset=".8605665" stopColor="#ff6c29" />
          <stop offset="1" stopColor="#ff8c18" />
        </linearGradient>
        <linearGradient id="google_d">
          <stop offset=".4084578" stopColor="#fb4e5a" />
          <stop offset="1" stopColor="#ff4540" />
        </linearGradient>
        <linearGradient id="google_c">
          <stop offset=".1315461" stopColor="#0cba65" />
          <stop offset=".2097843" stopColor="#0bb86d" />
          <stop offset=".2972969" stopColor="#09b479" />
          <stop offset=".3962575" stopColor="#08ad93" />
          <stop offset=".4771242" stopColor="#0aa6a9" />
          <stop offset=".5684245" stopColor="#0d9cc6" />
          <stop offset=".667385" stopColor="#1893dd" />
          <stop offset=".7687273" stopColor="#258bf1" />
          <stop offset=".8585063" stopColor="#3086ff" />
        </linearGradient>
        <linearGradient id="google_e">
          <stop offset=".3660131" stopColor="#ff4e3a" />
          <stop offset=".4575163" stopColor="#ff8a1b" />
          <stop offset=".540305" stopColor="#ffa312" />
          <stop offset=".6156363" stopColor="#ffb60c" />
          <stop offset=".7712418" stopColor="#ffcd0a" />
          <stop offset=".8605665" stopColor="#fecf0a" />
          <stop offset=".9150327" stopColor="#fecf08" />
          <stop offset="1" stopColor="#fdcd01" />
        </linearGradient>
        <linearGradient
          xlinkHref="#google_a"
          id="google_s"
          x1="219.6997"
          y1="329.5351"
          x2="254.4673"
          y2="329.5351"
          gradientUnits="userSpaceOnUse"
        />
        <radialGradient
          xlinkHref="#google_b"
          id="google_m"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(-1.936885,1.043001,1.455731,2.555422,290.5254,-400.6338)"
          cx="109.6267"
          cy="135.8619"
          fx="109.6267"
          fy="135.8619"
          r="71.46001"
        />
        <radialGradient
          xlinkHref="#google_c"
          id="google_n"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(-3.512595,-4.45809,-1.692547,1.260616,870.8006,191.554)"
          cx="45.25866"
          cy="279.2738"
          fx="45.25866"
          fy="279.2738"
          r="71.46001"
        />
        <radialGradient
          xlinkHref="#google_d"
          id="google_l"
          cx="304.0166"
          cy="118.0089"
          fx="304.0166"
          fy="118.0089"
          r="47.85445"
          gradientTransform="matrix(2.064353,-4.926832e-6,-2.901531e-6,2.592041,-297.6788,-151.7469)"
          gradientUnits="userSpaceOnUse"
        />
        <radialGradient
          xlinkHref="#google_e"
          id="google_o"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(-0.2485783,2.083138,2.962486,0.3341668,-255.1463,-331.1636)"
          cx="181.001"
          cy="177.2013"
          fx="181.001"
          fy="177.2013"
          r="71.46001"
        />
        <radialGradient
          xlinkHref="#google_f"
          id="google_p"
          cx="207.6733"
          cy="108.0972"
          fx="207.6733"
          fy="108.0972"
          r="41.1025"
          gradientTransform="matrix(-1.249206,1.343263,-3.896837,-3.425693,880.5011,194.9051)"
          gradientUnits="userSpaceOnUse"
        />
        <radialGradient
          xlinkHref="#google_g"
          id="google_r"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(-1.936885,-1.043001,1.455731,-2.555422,290.5254,838.6834)"
          cx="109.6267"
          cy="135.8619"
          fx="109.6267"
          fy="135.8619"
          r="71.46001"
        />
        <radialGradient
          xlinkHref="#google_h"
          id="google_j"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(-0.081402,-1.93722,2.926737,-0.1162508,-215.1345,632.8606)"
          cx="154.8697"
          cy="145.9691"
          fx="154.8697"
          fy="145.9691"
          r="71.46001"
        />
        <filter
          id="google_q"
          x="-.04842873"
          y="-.0582241"
          width="1.096857"
          height="1.116448"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="1.700914" />
        </filter>
        <filter
          id="google_k"
          x="-.01670084"
          y="-.01009856"
          width="1.033402"
          height="1.020197"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation=".2419367" />
        </filter>
        <clipPath clipPathUnits="userSpaceOnUse" id="google_i">
          <path
            d="M371.3784 193.2406H237.0825v53.4375h77.167c-1.2405 7.5627-4.0259 15.0024-8.1049 21.7862-4.6734 7.7723-10.4511 13.6895-16.373 18.1957-17.7389 13.4983-38.42 16.2584-52.7828 16.2584-36.2824 0-67.2833-23.2865-79.2844-54.9287-.4843-1.1482-.8059-2.3344-1.1975-3.5068-2.652-8.0533-4.101-16.5825-4.101-25.4474 0-9.226 1.5691-18.0575 4.4301-26.3985 11.2851-32.8967 42.9849-57.4674 80.1789-57.4674 7.4811 0 14.6854.8843 21.5173 2.6481 15.6135 4.0309 26.6578 11.9698 33.4252 18.2494l40.834-39.7111c-24.839-22.616-57.2194-36.3201-95.8444-36.3201-30.8782-.00066-59.3863 9.55308-82.7477 25.6992-18.9454 13.0941-34.4833 30.6254-44.9695 50.9861-9.75366 18.8785-15.09441 39.7994-15.09441 62.2934 0 22.495 5.34891 43.6334 15.10261 62.3374v.126c10.3023 19.8567 25.3678 36.9537 43.6783 49.9878 15.9962 11.3866 44.6789 26.5516 84.0307 26.5516 22.6301 0 42.6867-4.0517 60.3748-11.6447 12.76-5.4775 24.0655-12.6217 34.3012-21.8036 13.5247-12.1323 24.1168-27.1388 31.3465-44.4041 7.2297-17.2654 11.097-36.7895 11.097-57.957 0-9.858-.9971-19.8694-2.6881-28.9684Z"
            fill="#000"
          />
        </clipPath>
      </defs>
      <g transform="matrix(0.957922,0,0,0.985255,-90.17436,-78.85577)">
        <g clipPath="url(#google_i)">
          <path
            d="M92.07563 219.9585c.14844 22.14 6.5014 44.983 16.11767 63.4234v.1269c6.9482 13.3919 16.4444 23.9704 27.2604 34.4518l65.326-23.67c-12.3593-6.2344-14.2452-10.0546-23.1048-17.0253-9.0537-9.0658-15.8015-19.4735-20.0038-31.677h-.1693l.1693-.1269c-2.7646-8.0587-3.0373-16.6129-3.1393-25.5029Z"
            fill="url(#google_j)"
            filter="url(#google_k)"
          />
          <path
            d="M237.0835 79.02491c-6.4568 22.52569-3.988 44.42139 0 57.16129 7.4561.0055 14.6388.8881 21.4494 2.6464 15.6135 4.0309 26.6566 11.97 33.424 18.2496l41.8794-40.7256c-24.8094-22.58904-54.6663-37.2961-96.7528-37.33169Z"
            fill="url(#google_l)"
            filter="url(#google_k)"
          />
          <path
            d="M236.9434 78.84678c-31.6709-.00068-60.9107 9.79833-84.8718 26.35902-8.8968 6.149-17.0612 13.2521-24.3311 21.1509-1.9045 17.7429 14.2569 39.5507 46.2615 39.3702 15.5284-17.9373 38.4946-29.5427 64.0561-29.5427.0233 0 .046.0019.0693.002l-1.0439-57.33536c-.0472-.00003-.0929-.00406-.1401-.00406Z"
            fill="url(#google_m)"
            filter="url(#google_k)"
          />
          <path
            d="m341.4751 226.3788-28.2685 19.2848c-1.2405 7.5627-4.0278 15.0023-8.1068 21.7861-4.6734 7.7723-10.4506 13.6898-16.3725 18.196-17.7022 13.4704-38.3286 16.2439-52.6877 16.2553-14.8415 25.1018-17.4435 37.6749 1.0439 57.9342 22.8762-.0167 43.157-4.1174 61.0458-11.7965 12.9312-5.551 24.3879-12.7913 34.7609-22.0964 13.7061-12.295 24.4421-27.5034 31.7688-45.0003 7.3267-17.497 11.2446-37.2822 11.2446-58.7336Z"
            fill="url(#google_n)"
            filter="url(#google_k)"
          />
          <path
            d="M234.9956 191.2104v57.4981h136.0062c1.1962-7.8745 5.1523-18.0644 5.1523-26.5001 0-9.858-.9963-21.899-2.6873-30.998Z"
            fill="#3086ff"
            filter="url(#google_k)"
          />
          <path
            d="M128.3894 124.3268c-8.393 9.1191-15.5632 19.326-21.2483 30.3646-9.75351 18.8785-15.09402 41.8295-15.09402 64.3235 0 .317.02642.6271.02855.9436 4.31953 8.2244 59.66647 6.6495 62.45617 0-.0035-.3103-.0387-.6128-.0387-.9238 0-9.226 1.5696-16.0262 4.4306-24.3672 3.5294-10.2885 9.0557-19.7628 16.1223-27.9257 1.6019-2.0309 5.8748-6.3969 7.1214-9.0157.4749-.9975-.8621-1.5574-.9369-1.9085-.0836-.3927-1.8762-.0769-2.2778-.3694-1.2751-.9288-3.8001-1.4138-5.3334-1.8449-3.2772-.9215-8.7085-2.9536-11.7252-5.0601-9.5357-6.6586-24.417-14.6122-33.5047-24.2164Z"
            fill="url(#google_o)"
            filter="url(#google_k)"
          />
          <path
            d="M162.0989 155.8569c22.1123 13.3013 28.4714-6.7139 43.173-12.9771L179.698 90.21568c-9.4075 3.92642-18.2957 8.80465-26.5426 14.50442-12.316 8.5122-23.192 18.8995-32.1763 30.7204Z"
            fill="url(#google_p)"
            filter="url(#google_q)"
          />
          <path
            d="M171.0987 290.222c-29.6829 10.6413-34.3299 11.023-37.0622 29.2903 5.2213 5.0597 10.8312 9.74 16.7926 13.9835 15.9962 11.3867 46.766 26.5517 86.1178 26.5517.0462 0 .0904-.004.1366-.004v-59.1574c-.0298.0001-.064.002-.0938.002-14.7359 0-26.5113-3.8435-38.5848-10.5273-2.9768-1.6479-8.3775 2.7772-11.1229.799-3.7865-2.7284-12.8991 2.3508-16.1833-.9378Z"
            fill="url(#google_r)"
            filter="url(#google_k)"
          />
          <path
            d="M219.6997 299.0227v59.9959c5.506.6402 11.2361 1.0289 17.2472 1.0289 6.0259 0 11.8556-.3073 17.5204-.8723v-59.7481c-6.3482 1.0777-12.3272 1.461-17.4776 1.461-5.9318 0-11.7005-.6858-17.29-1.8654Z"
            opacity=".5"
            fill="url(#google_s)"
            filter="url(#google_k)"
          />
        </g>
      </g>
    </svg>
  );
  OnboardingWelcomeSignIn = ({
    productName: productName,
    onSignIn: onSignIn,
    showGcpProjectOption: showGcpProjectOption,
    onGcpSignIn: onGcpSignIn,
    onWifSignIn: onWifSignIn,
    onCopySignInUrl: onCopySignInUrl,
    isAuthCodeMode = false,
    onSwitchToAuthCode: onSwitchToAuthCode,
    onSubmitAuthCode: onSubmitAuthCode,
    onFeedback: onFeedback,
    isLoading = false,
    isSuccess = false,
    disableEntranceAnimation = false,
    hideWelcomePrefix = false,
    subtitle: subtitle,
    isBusinessLoginEnabled = false,
    defaultWifProvider: defaultWifProvider,
    isBusinessView: isBusinessView,
    onBusinessViewChange: onBusinessViewChange,
    lastLoginStrategy: lastLoginStrategy,
    onCancel: onCancel,
    onBack: onBack,
  }) => {
    var authCodeFallback = renderAuthCodeFallback({
      isLoading: isLoading,
      isSuccess: isSuccess,
      isAuthCodeMode: isAuthCodeMode,
      onSwitchToAuthCode: onSwitchToAuthCode,
      onSubmitAuthCode: onSubmitAuthCode,
    });
    showGcpProjectOption = (
      <div className="entrance-auth-panel w-full max-w-full px-4 flex flex-col items-center gap-2 z-10 mt-5 @lg:mt-8">
        <button
          type="button"
          onClick={onSignIn}
          disabled={isLoading || isSuccess}
          onMouseDown={(event) => {
            event.preventDefault();
          }}
          className="pl-3 pr-4 h-9 flex items-center gap-1.5 rounded-lg bg-muted hover:bg-secondary border border-transparent font-medium text-foreground select-none cursor-pointer outline-none shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          title="Continue with Google"
        >
          {isSuccess ? (
            <SymbolIcon name="check_circle" size={16} className="flex-shrink-0" />
          ) : isLoading ? (
            <LoadingSpinner size={16} className="flex-shrink-0" />
          ) : (
            <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
              <GoogleColorLogo />
            </div>
          )}
          Continue with Google
        </button>
        {onCopySignInUrl && <OnboardingCopySignInLink onClick={onCopySignInUrl} />}
        {authCodeFallback}
        {isLoading || isSuccess
          ? !isSuccess && onCancel && <OnboardingCancelSignIn onClick={onCancel} />
          : showGcpProjectOption
            ? onGcpSignIn && (
                <button
                  type="button"
                  onClick={onGcpSignIn}
                  disabled={isLoading}
                  className="text-sm text-muted-foreground hover:text-foreground underline bg-transparent border-none outline-none cursor-pointer p-0 font-normal disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Use Google Cloud project instead
                </button>
              )
            : onFeedback && (
                <button
                  type="button"
                  onClick={onFeedback}
                  disabled={isLoading}
                  className="text-sm text-muted-foreground hover:text-foreground underline bg-transparent border-none outline-none cursor-pointer p-0 font-normal disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Having trouble signing in?
                </button>
              )}
      </div>
    );
    return (
      <>
        <div
          className={`@container w-full h-full flex flex-col items-center justify-start pb-4 @lg:pb-0 relative select-none ${disableEntranceAnimation ? "no-animations" : ""}`}
        >
          <div className="entrance-title text-3xl font-normal z-10 text-center px-4 max-w-full break-words">
            {hideWelcomePrefix ? productName : `Welcome to ${productName}!`}
          </div>
          {subtitle != null && (
            <div
              data-testid="onboarding-welcome-subtitle"
              className="entrance-body mt-2 min-h-5 text-sm text-muted-foreground z-10 text-center px-4 max-w-full break-words"
            >
              {subtitle}
            </div>
          )}
          {onSignIn &&
            (isBusinessLoginEnabled ? (
              <OnboardingSignInCard
                onSignIn={onSignIn}
                onGcpSignIn={onGcpSignIn}
                onWifSignIn={onWifSignIn}
                onCopySignInUrl={onCopySignInUrl}
                isAuthCodeMode={isAuthCodeMode}
                onSwitchToAuthCode={onSwitchToAuthCode}
                onSubmitAuthCode={onSubmitAuthCode}
                onFeedback={onFeedback}
                isLoading={isLoading}
                isSuccess={isSuccess}
                defaultWifProvider={defaultWifProvider}
                isBusinessView={isBusinessView}
                onBusinessViewChange={onBusinessViewChange}
                onCancel={onCancel}
                lastLoginStrategy={lastLoginStrategy}
                onBack={onBack}
              />
            ) : (
              showGcpProjectOption
            ))}
        </div>
      </>
    );
  };
  OnboardingAccountErrorView = ({
    errorMessage: errorMessage,
    onRetry: onRetry,
    onOpenFeedback: onOpenFeedback,
  }) => (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
      <div className="bg-yellow-500/10 rounded-xl p-3 flex items-center justify-center flex-shrink-0 mb-6">
        <SymbolIcon name="warning" className="h-6 w-6 text-yellow-500" />
      </div>
      <div className="text-xl font-medium mb-1">
        There was an unexpected issue setting up your account.
      </div>
      <p className="my-4 text-muted-foreground">
        {errorMessage || "We apologize for the inconvenience. Please try again later."}
      </p>
      {onRetry && (
        <Button size="md" variant="secondary" onClick={onRetry} className="mt-4">
          Continue with different account
        </Button>
      )}
      {onOpenFeedback && (
        <Button
          size="md"
          variant="link"
          onClick={onOpenFeedback}
          className="mt-2 text-muted-foreground hover:text-foreground font-normal"
        >
          Having trouble signing in?
        </Button>
      )}
    </div>
  );
  OnboardingAccountAccessView = ({
    productName: productName,
    ineligibleReason = "",
    verificationUrl: verificationUrl,
    appealInfo: appealInfo,
    onRetryAuth: onRetryAuth,
    onOpenFeedback: onOpenFeedback,
  }) => {
    var actionLabel = appealInfo?.linkText ?? "Submit Appeal";
    return (verificationUrl = appealInfo?.url || verificationUrl) ? (
      ((productName = appealInfo
        ? ineligibleReason || `Sorry, this account is ineligible to use ${productName}`
        : `Further action is required to use ${productName}`),
      (ineligibleReason = appealInfo ? null : (
        <p className="mb-4 text-muted-foreground">
          {"Please verify your account, then sign in again to continue. Learn more by visiting our"}{" "}
          <a
            href="https://antigravity.google/docs/faq"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-secondary-foreground"
          >
            FAQ
          </a>
          .
        </p>
      )),
      (actionLabel = appealInfo ? actionLabel : "Verify"),
      (appealInfo = appealInfo ? "Continue with different account" : "Sign in again"),
      (
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
          <div className="bg-yellow-500/10 rounded-xl p-3 flex items-center justify-center flex-shrink-0 mb-6">
            <SymbolIcon name="warning" className="h-6 w-6 text-yellow-500" />
          </div>
          <div className="text-xl font-medium mb-2">{productName}</div>
          {ineligibleReason}
          <div className="flex gap-3 mt-4">
            <Button size="md" variant="secondary" asChild>
              <a href={verificationUrl} target="_blank" rel="noopener noreferrer">
                {actionLabel}
              </a>
            </Button>
            <Button size="md" variant="secondary" onClick={onRetryAuth}>
              {appealInfo}
            </Button>
          </div>
          {onOpenFeedback && (
            <Button
              size="md"
              variant="link"
              onClick={onOpenFeedback}
              className="mt-2 text-muted-foreground hover:text-secondary-foreground font-normal"
            >
              Having trouble signing in?
            </Button>
          )}
        </div>
      ))
    ) : (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-yellow-500/10 rounded-xl p-3 flex items-center justify-center flex-shrink-0 mb-6">
          <SymbolIcon name="warning" className="h-6 w-6 text-yellow-500" />
        </div>
        <div className="text-xl font-medium mb-1">
          {"Sorry, this account is ineligible to use "}
          {productName}
        </div>
        <p className="mb-4 text-muted-foreground">
          {ineligibleReason}
          {ineligibleReason && (ineligibleReason.trim().endsWith(".") ? " " : ". ")}
          {"Learn more by visiting our"}{" "}
          <a
            href="https://antigravity.google/docs/faq"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-secondary-foreground"
          >
            FAQ
          </a>
          .
        </p>
        <Button size="md" variant="secondary" onClick={onRetryAuth} className="mt-4">
          Continue with different account
        </Button>
        {onOpenFeedback && (
          <Button
            size="md"
            variant="link"
            onClick={onOpenFeedback}
            className="mt-2 text-muted-foreground hover:text-secondary-foreground font-normal"
          >
            Having trouble signing in?
          </Button>
        )}
      </div>
    );
  };
  OnboardingGcpProjectForm = ({
    onProjectChange: onProjectChange,
    showError: showError,
    initialProjectId = "",
    onBackToSignIn: onBackToSignIn,
    initialRegion = "",
    onRegionChange: onRegionChange,
  }) => {
    var [value, setValue] = React.useState(initialProjectId);
    initialProjectId = React.useId();
    var id = React.useId();
    React.useEffect(() => {
      if (!initialRegion && onRegionChange) {
        onRegionChange("global");
      }
    }, [initialRegion, onRegionChange]);
    return (
      <div className="w-full h-full flex flex-col items-center justify-center">
        <div className="font-medium mb-8 text-lg">Enter Google Cloud Project Details</div>
        <div className="flex flex-col items-center w-full max-w-sm">
          <label
            htmlFor={initialProjectId}
            className="text-sm font-medium mb-1 text-foreground self-start"
          >
            Google Cloud Project ID
          </label>
          <GcpProjectDiscoveryCombobox
            id={initialProjectId}
            ariaDescribedBy={showError ? id : undefined}
            value={value}
            onValueChange={(projectId) => {
              projectId = projectId.trim();
              setValue(projectId);
              onProjectChange(projectId);
            }}
            placeholder="my-project-id"
          />
          {showError && (
            <div id={id} role="alert" className="mt-2 text-error">
              {
                "This Google Cloud project is not supported. Input a different project, or sign in with another account."
              }{" "}
              <a
                href="https://antigravity.google/docs/enterprise#google-cloud-project-and-api-setup"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-secondary-foreground"
              >
                Learn more
              </a>
            </div>
          )}
          {onBackToSignIn && (
            <Button
              size="md"
              variant="link"
              onClick={onBackToSignIn}
              className="mt-6 text-muted-foreground hover:text-foreground font-normal"
            >
              Sign in with a different account
            </Button>
          )}
        </div>
      </div>
    );
  };
  OnboardingAuthStep = ({
    authStateWithContext: authStateWithContext,
    productName: productName,
    enableGcpProjectOnboarding: enableGcpProjectOnboarding,
    projectId: projectId,
    showProjectError: showProjectError,
    onProjectChange: onProjectChange,
    onProjectBackToSignIn: onProjectBackToSignIn,
    onSignIn: handleSignIn,
    onGcpSignIn: handleGcpSignIn,
    onWifSignIn: handleWifSignIn,
    onRetryAuth: onRetryAuth,
    onFeedback: handleFeedback,
    onCopySignInUrl: handleCopySignInUrl,
    isAuthCodeMode = false,
    onSwitchToAuthCode: onSwitchToAuthCode,
    onSubmitAuthCode: onSubmitAuthCode,
    disableWelcomeAnimation = false,
    hideWelcomePrefix = false,
    welcomeSubtitle: welcomeSubtitle,
    region: region,
    onRegionChange: onRegionChange,
    isBusinessLoginEnabled = false,
    onSelectLicense: onSelectLicense,
    onSelectOther: onSelectOther,
    selectedLicense: selectedLicense,
    onInspectAutoAssign: onInspectAutoAssign,
    isBusinessView: isBusinessView,
    onBusinessViewChange: handleBusinessViewChange,
    lastLoginStrategy: lastLoginStrategy,
    savedWifProvider: savedWifProvider,
    showRegionSelector = false,
    billingModel: billingModel,
    onBillingModelChange: onBillingModelChange,
    isOtherLicense: isOtherLicense,
    onCancelSignIn: handleCancel,
    onBack: handleBack,
  }) => {
    var context = authStateWithContext.context;
    switch (authStateWithContext.state) {
      case "uninitialized":
        return (
          <div className="entrance-body w-full h-full flex items-center justify-center">
            <LoadingSpinner />
          </div>
        );
      case "validatingLogin":
        return (
          <OnboardingWelcomeSignIn
            productName={productName}
            onSignIn={handleSignIn}
            showGcpProjectOption={enableGcpProjectOnboarding}
            onGcpSignIn={handleGcpSignIn}
            onWifSignIn={handleWifSignIn}
            onFeedback={handleFeedback}
            onCopySignInUrl={handleCopySignInUrl}
            isAuthCodeMode={isAuthCodeMode}
            onSwitchToAuthCode={onSwitchToAuthCode}
            onSubmitAuthCode={onSubmitAuthCode}
            isLoading
            disableEntranceAnimation={disableWelcomeAnimation}
            hideWelcomePrefix={hideWelcomePrefix}
            subtitle={welcomeSubtitle}
            isBusinessLoginEnabled={isBusinessLoginEnabled}
            defaultWifProvider={savedWifProvider}
            isBusinessView={isBusinessView}
            lastLoginStrategy={lastLoginStrategy}
            onBusinessViewChange={handleBusinessViewChange}
            onCancel={handleCancel}
            onBack={handleBack}
          />
        );
      case "signedIn":
        return (
          <OnboardingWelcomeSignIn
            productName={productName}
            onSignIn={handleSignIn}
            showGcpProjectOption={enableGcpProjectOnboarding}
            onGcpSignIn={handleGcpSignIn}
            onWifSignIn={handleWifSignIn}
            onFeedback={handleFeedback}
            onCopySignInUrl={handleCopySignInUrl}
            isLoading={false}
            isSuccess
            disableEntranceAnimation={disableWelcomeAnimation}
            hideWelcomePrefix={hideWelcomePrefix}
            subtitle={welcomeSubtitle}
            isBusinessLoginEnabled={isBusinessLoginEnabled}
            defaultWifProvider={savedWifProvider}
            isBusinessView={isBusinessView}
            lastLoginStrategy={lastLoginStrategy}
            onBusinessViewChange={handleBusinessViewChange}
            onCancel={handleCancel}
            onBack={handleBack}
          />
        );
      case "loginError":
        return context.verificationUrl || context.ineligibleMessage ? (
          <OnboardingAccountAccessView
            productName={productName}
            ineligibleReason={context.ineligibleMessage || ""}
            verificationUrl={context.verificationUrl || undefined}
            appealInfo={
              context.appealUrl
                ? {
                    url: context.appealUrl,
                    linkText: context.appealLinkText || "Submit Appeal",
                  }
                : undefined
            }
            onRetryAuth={onRetryAuth}
            onOpenFeedback={handleFeedback}
          />
        ) : (
          <OnboardingAccountErrorView
            errorMessage={context.errorMessage}
            onRetry={onRetryAuth}
            onOpenFeedback={handleFeedback}
          />
        );
      case "licensePicker":
        return (
          <div className="w-full h-full flex flex-col items-center justify-start pt-6 pb-2 px-4">
            <OnboardingCard
              onBack={handleBack}
              className="w-[480px] max-w-full min-h-0 max-h-full flex flex-col overflow-hidden p-6"
            >
              <BillingModelSelector
                fullWidth
                licenses={context.licenses || []}
                selectedLicense={selectedLicense || null}
                onSelectLicense={onSelectLicense || (() => {})}
                onSelectOther={onSelectOther || (() => {})}
                isOtherLicense={isOtherLicense}
                billingModel={billingModel}
                onBillingModelChange={onBillingModelChange}
                projectId={projectId}
                region={region}
                onProjectChange={onProjectChange}
                onRegionChange={onRegionChange}
                onInspectAutoAssign={onInspectAutoAssign}
                showRegionSelector={showRegionSelector}
              />
            </OnboardingCard>
          </div>
        );
      case "projectPicker":
        return (
          <div className="w-full h-full flex flex-col items-center justify-start pt-6 pb-2 px-4">
            <OnboardingCard onBack={handleBack} className="w-[480px] max-w-full p-6">
              <OnboardingGcpProjectForm
                initialProjectId={projectId}
                showError={showProjectError}
                onProjectChange={onProjectChange}
                onBackToSignIn={onProjectBackToSignIn}
                initialRegion={region}
                onRegionChange={onRegionChange}
              />
            </OnboardingCard>
          </div>
        );
      default:
        return (
          <OnboardingWelcomeSignIn
            productName={productName}
            onSignIn={handleSignIn}
            showGcpProjectOption={enableGcpProjectOnboarding}
            onGcpSignIn={handleGcpSignIn}
            onWifSignIn={handleWifSignIn}
            onFeedback={handleFeedback}
            onCopySignInUrl={handleCopySignInUrl}
            isLoading={false}
            disableEntranceAnimation={disableWelcomeAnimation}
            hideWelcomePrefix={hideWelcomePrefix}
            subtitle={welcomeSubtitle}
            isBusinessLoginEnabled={isBusinessLoginEnabled}
            defaultWifProvider={savedWifProvider}
            isBusinessView={isBusinessView}
            lastLoginStrategy={lastLoginStrategy}
            onBusinessViewChange={handleBusinessViewChange}
            onCancel={handleCancel}
            onBack={handleBack}
          />
        );
    }
  };
  OnboardingBuildWithGoogleStep = ({
    selectedPluginUids: selectedPluginUids,
    onSelectionChange: onSelectionChange,
    isActive: isActive,
    getBuildWithGooglePlugins: getBuildWithGooglePlugins,
    productName: productName,
  }) => {
    var [plugins, setPlugins] = React.useState([]),
      [isLoading, setIsLoading] = React.useState(true),
      [errorMessage, setErrorMessage] = React.useState(null),
      ref = React.useRef(null),
      [canScrollDown, setCanScrollDown] = React.useState(false),
      handleScroll = React.useCallback(() => {
        var scrollContainer = ref.current;
        if (scrollContainer) {
          setCanScrollDown(
            scrollContainer.scrollTop + scrollContainer.clientHeight <
              scrollContainer.scrollHeight - 1
          );
        }
      }, []);
    React.useEffect(() => {
      if (isActive) {
        (async () => {
          setIsLoading(true);
          try {
            if (getBuildWithGooglePlugins) {
              let buildWithGooglePlugins = await getBuildWithGooglePlugins();
              setPlugins(buildWithGooglePlugins.plugins || []);
            } else setPlugins([]);
          } catch (error) {
            undefined;
            setErrorMessage(formatErrorMessage(error));
          } finally {
            setIsLoading(false);
          }
        })();
      }
    }, [isActive, getBuildWithGooglePlugins]);
    React.useLayoutEffect(() => {
      var scrollContainer = ref.current;
      if (scrollContainer) {
        var resizeObserver = new ResizeObserver(() => {
          handleScroll();
        });
        resizeObserver.observe(scrollContainer);
        handleScroll();
        return () => {
          resizeObserver.disconnect();
        };
      }
    }, [plugins, isLoading, handleScroll]);
    var togglePlugin = (uid) => {
      if (selectedPluginUids.includes(uid)) {
        onSelectionChange(selectedPluginUids.filter((item) => item !== uid));
      } else {
        onSelectionChange([...selectedPluginUids, uid]);
      }
    };
    return isLoading ? (
      <div className="text-secondary-foreground">Loading plugins...</div>
    ) : errorMessage ? (
      <div className="text-error">
        {"Error: "}
        {errorMessage}
      </div>
    ) : (
      <div className="w-full h-full flex flex-col items-center justify-center">
        <div className="font-medium text-xl">Build with Google</div>
        <p className="mb-8 px-4 text-muted-foreground max-w-[468px] text-center">
          {"Plugins are packaged collections of skills and MCPs to help the Agent"}{" "}
          {productName ? `in ${productName} ` : ""}work with Google developer products. You can
          always change your choices in Settings.
        </p>
        <div className="w-full max-w-[500px] flex flex-col items-center justify-center min-h-[150px] p-4">
          {plugins.length === 0 ? (
            <div className="text-muted-foreground">No plugins available.</div>
          ) : (
            <div
              ref={ref}
              onScroll={handleScroll}
              className="flex flex-col gap-2 max-h-[320px] overflow-y-auto overflow-x-hidden custom-scrollbar w-full min-w-0 pr-2"
              style={
                canScrollDown
                  ? {
                      maskImage:
                        "linear-gradient(to bottom, black, black calc(100% - 16px), transparent)",
                    }
                  : {}
              }
            >
              {plugins.map((item) => {
                var plugin = item.plugin;
                return (
                  plugin && (
                    <div
                      key={plugin.uid}
                      onClick={() => togglePlugin(plugin.uid)}
                      className="flex items-start justify-between gap-3 border border-border px-3 py-2 rounded-xl hover:bg-muted w-full cursor-pointer select-none"
                    >
                      <div className="flex-1" onClick={(event) => event.stopPropagation()}>
                        <Checkbox
                          checked={selectedPluginUids.includes(plugin.uid)}
                          onChange={() => togglePlugin(plugin.uid)}
                          alignTop
                          label={<span className="font-medium">{plugin.name}</span>}
                        />
                      </div>
                      {plugin.description && (
                        <div className="flex items-center">
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            data-tooltip-id={`plugin-desc-${plugin.uid}`}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <SymbolIcon name="info" size={14} />
                          </Button>
                          <CompactTooltipBaseUi id={`plugin-desc-${plugin.uid}`} place="top">
                            <div className="max-w-[250px] text-sm leading-normal">
                              {plugin.description}
                            </div>
                          </CompactTooltipBaseUi>
                        </div>
                      )}
                    </div>
                  )
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };
  ONBOARDING_CAPABILITIES = [
    {
      id: "build",
      icon: "code_blocks",
      title: "Build new features",
      description: "Hand off a feature and come back to working code.",
    },
    {
      id: "fix",
      icon: "bug_report",
      title: "Debug and fix",
      description: "Automatically reproduce bugs, trace causes, test fixes.",
    },
    {
      id: "research",
      icon: "lightbulb_2",
      title: "Research anything",
      description: "Ask about your code or any topic, get clear answers.",
    },
    {
      id: "write",
      icon: "edit",
      title: "Write and edit docs",
      description: "Draft documents, emails, and notes that sound like you.",
    },
  ];
  OnboardingCapabilitiesStep = ({ productName: productName, onBack: onBack }) => (
    <div className="w-full h-full flex flex-col items-center justify-start px-4">
      <div className="relative w-full max-w-[480px] mb-8">
        {onBack && <OnboardingBack onClick={onBack} className="absolute left-0 top-0.5" />}
        <h2 className="text-xl font-medium text-center">
          {"Get Anything Done with "}
          {productName}
        </h2>
      </div>
      <ul className="w-full max-w-[480px] list-none p-0 m-0 border border-border bg-card rounded-xl divide-y divide-border">
        {ONBOARDING_CAPABILITIES.map((item) => (
          <li
            key={item.id}
            data-testid={`onboarding-capability-${item.id}`}
            className="flex items-center gap-3 px-4 py-4"
          >
            <SymbolIcon name={item.icon} size={22} className="shrink-0 text-muted-foreground" />
            <span className="flex flex-col gap-0.5 min-w-0">
              <span className="font-medium">{item.title}</span>
              <span className="text-sm text-muted-foreground">{item.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
  OnboardingThemeStep = ({
    productName = "",
    themes: themes,
    selectedThemeId: selectedThemeId,
    onThemeSelected: onThemeSelected,
    showUseImportedThemeOption = false,
    onUseImportedThemeChange: onUseImportedThemeChange,
    useImportedTheme = false,
    isActive = true,
  }) => {
    var ref = React.useRef(themes),
      ref2 = React.useRef(selectedThemeId),
      ref3 = React.useRef(onThemeSelected);
    React.useEffect(() => {
      ref.current = themes;
      ref2.current = selectedThemeId;
      ref3.current = onThemeSelected;
    });
    React.useEffect(() => {
      if (isActive) {
        var handleKeyDown = (event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.stopPropagation();
            var currentThemes = ref.current,
              currentSelectedId = ref2.current,
              index = currentThemes.findIndex((item) => item.id === currentSelectedId);
            if (index !== -1) {
              var nextIndex = index;
              if (event.key === "ArrowRight") {
                nextIndex = (index + 1) % currentThemes.length;
              } else {
                if (event.key === "ArrowLeft") {
                  nextIndex = (index - 1 + currentThemes.length) % currentThemes.length;
                }
              }
              if (nextIndex !== index) {
                ref3.current(currentThemes[nextIndex].id);
              }
            }
          }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
          window.removeEventListener("keydown", handleKeyDown);
        };
      }
    }, [isActive]);
    return (
      <div className="w-full h-full flex flex-col items-center justify-center">
        <div className="font-medium mb-8 text-xl">
          {productName ? `Select ${productName} Theme` : "Select Theme"}
        </div>
        {showUseImportedThemeOption && (
          <Checkbox
            checked={useImportedTheme}
            onChange={(checked) => onUseImportedThemeChange?.(checked)}
            label="Use theme to be imported with settings"
            className="mb-4 opacity-70"
          />
        )}
        <div className="flex items-center justify-center gap-6">
          {themes.map((theme) => (
            <OnboardingThemeCard
              key={theme.id}
              theme={theme}
              selected={selectedThemeId === theme.id}
              onClick={() => onThemeSelected(theme.id)}
            />
          ))}
        </div>
      </div>
    );
  };
  OnboardingThemeCard = ({ theme: theme, selected: selected, onClick: onClick }) => {
    var isSystemTheme = theme.id === 1 || theme.displayName === "System",
      src = prefixRemoteControlPath("/light.png"),
      src2 = prefixRemoteControlPath("/dark.png");
    return (
      <div className="flex flex-col items-center justify-center gap-1">
        <button
          type="button"
          aria-pressed={selected}
          aria-label={theme.displayName}
          onClick={onClick}
          className={joinClassNames(
            "w-40 h-24 p-0 rounded-md relative overflow-hidden cursor-pointer text-left bg-secondary transition-all duration-200 ease-out outline-none focus-visible:ring-1 focus-visible:ring-primary",
            selected
              ? "ring-4 ring-primary scale-110 shadow-lg z-10"
              : "opacity-60 hover:opacity-100 hover:ring-2 hover:ring-primary hover:scale-[1.03]"
          )}
        >
          {isSystemTheme ? (
            <>
              <img
                className="absolute inset-0 w-full h-full object-cover"
                src={src}
                alt="Light preview"
                draggable={false}
              />
              <img
                className="absolute inset-0 w-full h-full object-cover"
                src={src2}
                alt="Dark preview"
                draggable={false}
                style={{
                  clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
                }}
              />
            </>
          ) : (
            <img
              className="w-full h-full object-cover"
              src={prefixRemoteControlPath(theme.previewImageUrl)}
              alt={theme.displayName}
              draggable={false}
            />
          )}
          {selected && (
            <div
              aria-hidden="true"
              className="absolute top-1 right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm"
            >
              <SymbolIcon name="check" size={14} />
            </div>
          )}
        </button>
        <div
          className={joinClassNames(
            "mt-1 transition-all duration-200 ease-out",
            selected ? "font-medium text-primary" : "opacity-60"
          )}
        >
          {theme.displayName}
        </div>
      </div>
    );
  };
  ONBOARDING_NO_BACK_SCREENS = new Set([2, 9, 7, 10]);
  component4 = () => {
    var isSignedIn = (useSelector(selectCurrentAuthState)?.state ?? "signedIn") === "signedIn",
      email = (useSelector(selectUserStatus)?.email ?? "").trim(),
      [carouselState, setCarouselState] = React.useState({
        key: 0,
        isSignedIn: isSignedIn,
        email: isSignedIn ? email : "",
      }),
      effectiveEmail = isSignedIn ? email || carouselState.email : "";
    if (!(carouselState.isSignedIn === isSignedIn && carouselState.email === effectiveEmail)) {
      setCarouselState({
        key:
          (carouselState.isSignedIn && !isSignedIn) ||
          (carouselState.email && email && carouselState.email !== email)
            ? carouselState.key + 1
            : carouselState.key,
        isSignedIn: isSignedIn,
        email: isSignedIn ? email : "",
      });
    }
    return <OnboardingCarousel key={carouselState.key} />;
  };
  OnboardingCarousel = () => {
    var {
        onboardingFinished: onboardingFinished,
        loginOnlyFlow: loginOnlyFlow,
        logoCaption: logoCaption,
        signInSubtitle: signInSubtitle,
      } = useOnboardingConfiguration(),
      featureManager = useFeatureManager(),
      enableLoginFlowEscapeHatch = featureManager.get("enableLoginFlowEscapeHatch") ?? false,
      onboardingConfig = featureManager.get("onboarding"),
      screens = onboardingConfig?.screens,
      hasPostOnboardingTerms = onboardingConfig?.postOnboardingModals?.includes("terms") ?? false,
      termsStorageScope = onboardingConfig?.termsStorageScope ?? "device",
      brandIntro = onboardingConfig?.brandIntro ?? false,
      selector = useSelector(selectCurrentAuthState),
      authStateWithContext = React.useMemo(
        () =>
          selector ?? {
            state: "signedIn",
            context: context,
          },
        [selector]
      ),
      isSignedIn = authStateWithContext.state === "signedIn",
      needsSignIn =
        authStateWithContext.state === "signedOut" || authStateWithContext.state === "loginError",
      [initialScreen] = React.useState(() =>
        needsSignIn || !screens?.length || screens.includes(2) ? 2 : screens[0]
      ),
      [currentScreen, setCurrentScreen] = React.useState(initialScreen),
      [lockedScreens, setLockedScreens] = React.useState(),
      resolvedScreens = currentScreen === 2 ? screens : (lockedScreens ?? screens),
      [displayedScreen, setDisplayedScreen] = React.useState(initialScreen),
      [isExiting, setIsExiting] = React.useState(false),
      [isEntering, setIsEntering] = React.useState(false),
      [transitionDirection, setTransitionDirection] = React.useState("forward"),
      [projectId, setProjectId] = React.useState(""),
      [isBusinessView, handleBusinessViewChange] = React.useState(false),
      [region, setRegion] = React.useState(""),
      [showRegionSelector, setShowRegionSelector] = React.useState(false),
      [billingModel, setBillingModel] = React.useState("enterprise"),
      [isOtherSelected, setIsOtherSelected] = React.useState(false),
      [selectedLicense, setSelectedLicense] = React.useState(null),
      [isSubmittingAuth, setIsSubmittingAuth] = React.useState(false),
      ref = React.useRef(false),
      handleBillingModelChange = React.useCallback((nextBillingModel) => {
        setBillingModel(nextBillingModel);
        setIsOtherSelected(false);
        setShowRegionSelector(false);
        setSelectedLicense(null);
      }, []),
      ref2 = React.useRef(false),
      settingsState = useSettingsState(),
      selector2 = useSelector(selectUserStatus),
      email = selector2?.email || "",
      handleProjectChange = React.useCallback((nextProjectId) => {
        setProjectId(nextProjectId);
        setShowRegionSelector(false);
        setRegion("");
        setSelectedLicense(null);
      }, []),
      handleRegionChange = React.useCallback((nextRegion) => {
        setRegion(nextRegion);
        setSelectedLicense(null);
      }, []),
      handleSelectOther = React.useCallback(() => {
        setIsOtherSelected(true);
        setSelectedLicense(null);
      }, []),
      [selectedPluginUids, handleSelectionChange] = React.useState([]),
      [didInitiateSignIn, setDidInitiateSignIn] = React.useState(false),
      authService = useAgentManagerServicesContext().core.authService,
      ref3 = React.useRef(null),
      providerNameRef = React.useRef(null),
      { core: core, editor: editor } = useToolkitServicesContext(),
      [savedLoginStrategy] = React.useState(() => {
        var strategy = getOnboardingStorageValue(
          core.storageService,
          "agy.onboarding.lastLoginStrategy"
        );
        strategy =
          strategy === "google" || strategy === "gcp" || strategy === "wif" ? strategy : undefined;
        return strategy;
      }),
      [savedWifProvider] = React.useState(() => {
        var wifProvider = getOnboardingStorageValue(
          core.storageService,
          "agy.onboarding.lastWifProvider"
        )?.trim();
        return wifProvider ? wifProvider : undefined;
      }),
      {
        downloadBuildWithGooglePlugin: downloadBuildWithGooglePlugin,
        getBuildWithGooglePlugins: getBuildWithGooglePlugins,
      } = useAgentServiceContext(),
      ref4 = React.useRef(),
      productName = useAgentWindowConfig().product.nameShort,
      loginOptions = featureManager.get("loginOptions"),
      enableBusinessLogin = loginOptions?.enableBusinessLogin ?? true,
      enableAuthCodeAndCopyLink = loginOptions?.enableAuthCodeAndCopyLink ?? false,
      isFeedbackVisible = featureManager.settings.isScreenVisible("Provide Feedback"),
      db = useOpenFeedback(),
      themeMode = useThemeMode(),
      updateThemeMode = useUpdateThemeMode(),
      {
        telemetryEnabled: telemetryEnabled,
        marketingEmailsEnabled: marketingEmailsEnabled,
        userDataCollectionForceDisabled: userDataCollectionForceDisabled,
        isLoading: isLoading,
        updateTelemetrySettings: updateTelemetrySettings,
        updateMarketingEmailSettings: updateMarketingEmailSettings,
        fetchUserSettings: fetchUserSettings,
      } = useUserAccountSettings({
        autoFetch: false,
        defaultTelemetryOnError: true,
      }),
      { logEvent: logEvent } = useLogEvent(),
      logClickEvent = useLogClickEvent(),
      [nextBusy, setNextBusy] = React.useState(false),
      personasEnabled = !loginOnlyFlow && !!(resolvedScreens ?? screens)?.includes(10),
      onboardingPersonas = useOnboardingPersonas(personasEnabled, isSignedIn),
      personasReady = onboardingPersonas.status === "ready",
      personasUnavailable = onboardingPersonas.status === "unavailable",
      availableScreens = React.useMemo(
        () =>
          personasUnavailable ? resolvedScreens?.filter((item) => item !== 10) : resolvedScreens,
        [resolvedScreens, personasUnavailable]
      ),
      {
        pickedPersona: pickedPersona,
        selectPersona: selectPersona,
        commitSelectedPersona: commitSelectedPersona,
        skipPersonaSelection: skipPersonaSelection,
      } = useOnboardingPersonaSelection({
        personas: onboardingPersonas.personas,
        customPersona: onboardingPersonas.customPersona,
      }),
      ref5 = React.useRef(false),
      undefinedRef = React.useRef();
    React.useEffect(
      () => () => {
        ref5.current = true;
        undefinedRef.current?.abort();
      },
      []
    );
    var isGcpTos = !!authStateWithContext.context.isGcpTos,
      [loginSession, setLoginSession] = React.useState(() =>
        enableAuthCodeAndCopyLink
          ? (authService.getLoginSessionSnapshot?.() ?? snapshot2)
          : snapshot2
      );
    React.useEffect(() => {
      if (
        enableAuthCodeAndCopyLink &&
        (setLoginSession(authService.getLoginSessionSnapshot?.() ?? snapshot2),
        authService.onDidChangeLoginSession)
      ) {
        var subscription = authService.onDidChangeLoginSession((snapshot) => {
          setLoginSession(snapshot);
        });
        return () => {
          subscription.dispose();
        };
      }
    }, [authService, enableAuthCodeAndCopyLink]);
    var hasActiveLoginSession =
        enableAuthCodeAndCopyLink &&
        authStateWithContext.state === "validatingLogin" &&
        loginSession.active,
      activeLoginSession = hasActiveLoginSession ? loginSession : snapshot2,
      isAuthCodeMode = activeLoginSession.mode === "authCode",
      canSwitchToAuthCode =
        hasActiveLoginSession &&
        activeLoginSession.mode === "loopback" &&
        !!authService.switchLoginToAuthCode,
      canCopySignInUrl = !!activeLoginSession.authUrl,
      copySignInUrl = React.useCallback(
        (url) => {
          if (url) {
            if (editor?.clipboardService) {
              editor.clipboardService.writeClipboardText(url);
            } else {
              copyTextToClipboard(url);
            }
            announceToScreenReader("Copied sign-in link to clipboard", "polite");
          }
        },
        [editor?.clipboardService]
      ),
      handleCopySignInUrl = React.useCallback(() => {
        copySignInUrl(activeLoginSession.authUrl);
      }, [activeLoginSession.authUrl, copySignInUrl]),
      handleSwitchToAuthCode = React.useCallback(() => {
        if (authService.switchLoginToAuthCode) {
          authService.switchLoginToAuthCode(true);
          announceToScreenReader("Switched to authorization code sign-in", "polite");
        }
      }, [authService]),
      handleSubmitAuthCode = React.useCallback(
        async (authCode) =>
          authService.submitLoginAuthCode
            ? authService.submitLoginAuthCode(authCode)
            : {
                accepted: false,
                retryError: "Authorization code sign-in is unavailable in this version.",
              },
        [authService]
      ),
      handleClick = React.useCallback(() => {
        if (!ref5.current) {
          ref5.current = true;
          persistOnboardingLoginStrategy(core.storageService, ref3.current);
          var storageService = core.storageService,
            providerName = providerNameRef.current;
          if (storageService && providerName != null)
            try {
              let trimmedProviderName = providerName.trim();
              if (trimmedProviderName) {
                setOnboardingStorageValue(
                  storageService,
                  "agy.onboarding.lastWifProvider",
                  trimmedProviderName
                );
              } else {
                removeOnboardingStorageKey(storageService, "agy.onboarding.lastWifProvider");
              }
            } catch (error) {
              console.warn("Failed to persist onboarding WIF provider", error);
            }
          if (!hasPostOnboardingTerms) {
            persistOnboardingTermsAcceptance(
              core.storageService,
              {
                email: email,
                isGcpTos: isGcpTos,
              },
              termsStorageScope
            );
          }
          onboardingFinished();
        }
      }, [
        core.storageService,
        email,
        isGcpTos,
        onboardingFinished,
        hasPostOnboardingTerms,
        termsStorageScope,
      ]),
      hasAcceptedTerms = React.useCallback(
        () =>
          getTermsReacceptanceReason(
            getOnboardingTermsAcceptance(core.storageService),
            {
              email: email,
              isGcpTos: isGcpTos,
            },
            termsStorageScope
          ) === undefined,
        [core.storageService, email, isGcpTos, termsStorageScope]
      );
    a: {
      if (enableBusinessLogin || (savedLoginStrategy !== "wif" && savedLoginStrategy !== "gcp"))
        if (savedLoginStrategy !== "wif" || savedWifProvider) {
          var resolvedLoginStrategy = savedLoginStrategy;
          break a;
        }
      resolvedLoginStrategy = undefined;
    }
    var lastLoginStrategy = resolvedLoginStrategy;
    React.useEffect(() => {
      if (!(savedLoginStrategy !== "wif" || savedWifProvider)) {
        persistOnboardingLoginStrategy(core.storageService, "");
      }
    }, [savedLoginStrategy, savedWifProvider, core.storageService]);
    var handleInspectAutoAssign = React.useCallback(
        async (pc, rd) =>
          authService.inspectAutoAssign
            ? authService.inspectAutoAssign(pc, rd)
            : {
                assigned: false,
                errorMessage: "Not configured",
              },
        [authService]
      ),
      handleSelectLicense = React.useCallback((license) => {
        setSelectedLicense(license);
      }, []),
      navigableScreens = React.useMemo(() => {
        if (loginOnlyFlow) return [7];
        var screensList = availableScreens ?? [];
        return authStateWithContext.state === "signedIn"
          ? screensList.filter((item) => item !== 2)
          : screensList;
      }, [availableScreens, authStateWithContext.state, loginOnlyFlow]),
      currentScreenIndex = React.useMemo(
        () => navigableScreens.indexOf(currentScreen) ?? -1,
        [navigableScreens, currentScreen]
      ),
      isLastScreen = currentScreen !== 2 && currentScreenIndex === navigableScreens.length - 1,
      isInAuthSubflow =
        authStateWithContext.state === "validatingLogin" ||
        authStateWithContext.state === "projectPicker" ||
        authStateWithContext.state === "licensePicker",
      showBack = isInAuthSubflow || isBusinessView || (!loginOnlyFlow && currentScreenIndex > 0),
      showNext =
        authStateWithContext.state === "projectPicker" ||
        authStateWithContext.state === "licensePicker" ||
        displayedScreen === 7 ||
        (!loginOnlyFlow && displayedScreen !== 2);
    React.useEffect(() => {
      logEvent("onboarding_carousel_seen", {
        extra: {
          screen: OnboardingScreen[currentScreen],
        },
      });
    }, [logEvent, currentScreen]);
    React.useEffect(() => {
      if (authStateWithContext.state === "signedIn") {
        fetchUserSettings();
      }
    }, [authStateWithContext, fetchUserSettings]);
    React.useEffect(() => {
      if (currentScreen === displayedScreen) {
        setIsExiting(false);
        setIsEntering(false);
      } else {
        setIsExiting(true);
        var rafId,
          timeoutId = setTimeout(
            () => {
              setDisplayedScreen(currentScreen);
              setIsExiting(false);
              setIsEntering(true);
              rafId = requestAnimationFrame(() => {
                rafId = requestAnimationFrame(() => {
                  setIsEntering(false);
                });
              });
            },
            transitionDirection === "up" ? 380 : 300
          );
        return () => {
          clearTimeout(timeoutId);
          if (rafId) {
            cancelAnimationFrame(rafId);
          }
        };
      }
    }, [currentScreen]);
    var isOtherLicense =
        isOtherSelected || (authStateWithContext.context.licenses?.length ?? 0) === 0,
      nextDisabled =
        nextBusy ||
        (currentScreen === 2 &&
          !(
            authStateWithContext.state === "signedIn" ||
            (authStateWithContext.state === "projectPicker" &&
              GCP_PROJECT_ID_REGEX.test(projectId.trim())) ||
            (authStateWithContext.state === "licensePicker" &&
              (billingModel === "paygo"
                ? GCP_PROJECT_ID_REGEX.test(projectId.trim()) &&
                  (!showRegionSelector || region !== "")
                : isOtherLicense
                  ? GCP_PROJECT_ID_REGEX.test(projectId.trim()) &&
                    (!showRegionSelector || (region !== "" && selectedLicense !== null))
                  : selectedLicense !== null))
          )),
      advanceToNextScreen = React.useCallback(() => {
        var screenIndex = hasAcceptedTerms(),
          nextScreen = null;
        if (loginOnlyFlow && authStateWithContext.state === "signedIn") {
          nextScreen = hasPostOnboardingTerms || currentScreen === 7 || screenIndex ? 4 : 7;
        } else {
          if (availableScreens) {
            screenIndex = availableScreens.indexOf(currentScreen);
            if (screenIndex >= 0) {
              nextScreen =
                screenIndex < availableScreens.length - 1 ? availableScreens[screenIndex + 1] : 4;
            } else {
              if (currentScreen === 2) {
                nextScreen = availableScreens[0] ?? 4;
              }
            }
            screenIndex = resolvedScreens?.indexOf(currentScreen) ?? -1;
            if (
              (screenIndex >= 0
                ? resolvedScreens?.[screenIndex + 1]
                : currentScreen === 2
                  ? resolvedScreens?.[0]
                  : undefined) === 10 &&
              nextScreen !== 10 &&
              onboardingPersonas.reason
            ) {
              logEvent(analyticsEvents.ONBOARDING_PERSONAS_SKIPPED, {
                extra: {
                  reason: onboardingPersonas.reason,
                  wait_ms: String(onboardingPersonas.waitMs),
                },
              });
            }
          }
        }
        if (nextScreen === 4) {
          if (currentScreen === 8) {
            logEvent("onboarding_bwg_plugins_installed", {
              extra: {
                installedPluginsCount: String(selectedPluginUids.length),
                pluginUids: selectedPluginUids.join(","),
              },
            });
            (async () => {
              try {
                if (downloadBuildWithGooglePlugin) {
                  await Promise.all(
                    selectedPluginUids.map((uid) =>
                      downloadBuildWithGooglePlugin({
                        uid: uid,
                      })
                    )
                  );
                }
              } catch (error) {
                undefined;
                console.error("Failed to download plugins:", error);
              }
              handleClick();
            })();
          } else {
            handleClick();
          }
        } else {
          if (nextScreen !== null) {
            if (currentScreen === 2) {
              setLockedScreens(resolvedScreens);
            }
            setTransitionDirection(currentScreen === 2 && nextScreen === 10 ? "up" : "forward");
            setCurrentScreen(nextScreen);
          }
        }
      }, [
        hasAcceptedTerms,
        hasPostOnboardingTerms,
        loginOnlyFlow,
        authStateWithContext.state,
        currentScreen,
        availableScreens,
        resolvedScreens,
        onboardingPersonas,
        logEvent,
        selectedPluginUids,
        downloadBuildWithGooglePlugin,
        handleClick,
      ]);
    React.useEffect(() => {
      if (nextBusy && onboardingPersonas.status !== "loading") {
        undefinedRef.current = undefined;
        setNextBusy(false);
        advanceToNextScreen();
      }
    }, [advanceToNextScreen, nextBusy, onboardingPersonas.status]);
    var isAuthPickerStep =
        currentScreen === 2 &&
        (authStateWithContext.state === "licensePicker" ||
          authStateWithContext.state === "projectPicker"),
      nextLoading = isSubmittingAuth && isAuthPickerStep,
      onNext = React.useCallback(async () => {
        if (!(
          nextDisabled ||
          nextLoading ||
          (isAuthPickerStep && ref.current) ||
          currentScreen !== displayedScreen ||
          ref5.current ||
          undefinedRef.current
        )) {
          logClickEvent(analyticsEvents.ONBOARDING_ACTION, "onboarding_next_button", {
            extra: {
              current_screen: OnboardingScreen[currentScreen],
            },
          });
          if (authStateWithContext.state === "projectPicker" && projectId) {
            ref.current = true;
            setIsSubmittingAuth(true);
            try {
              if (region) {
                await settingsState.setPrefValue("enterpriseGcpProjectRegion", region);
              }
              await authService.submitProject?.(projectId.trim(), region);
            } finally {
              undefined;
              ref.current = false;
              setIsSubmittingAuth(false);
            }
          } else {
            if (authStateWithContext.state === "licensePicker") {
              if ((billingModel === "paygo" || isOtherLicense) && !showRegionSelector) {
                setShowRegionSelector(true);
                return;
              }
              ref.current = true;
              setIsSubmittingAuth(true);
              try {
                if (billingModel === "paygo" || isOtherLicense) {
                  await settingsState.setPrefValue("enterpriseGcpProjectRegion", region);
                  if (billingModel === "paygo") {
                    await authService.selectPaygo?.(projectId.trim(), region);
                    return;
                  }
                }
                if (selectedLicense) {
                  await authService.selectLicense?.(
                    selectedLicense.userTier,
                    selectedLicense.projectId,
                    selectedLicense.location,
                    selectedLicense.tierDisplayName
                  );
                  return;
                }
              } finally {
                undefined;
                ref.current = false;
                setIsSubmittingAuth(false);
              }
            }
            if (currentScreen === 7) {
              persistOnboardingTermsAcceptance(
                core.storageService,
                {
                  email: email,
                  isGcpTos: isGcpTos,
                },
                termsStorageScope
              );
            }
            if (
              currentScreen !== 10 ||
              (pickedPersona ? commitSelectedPersona() : skipPersonaSelection())
            ) {
              if (!loginOnlyFlow && availableScreens) {
                let screenIndex = availableScreens.indexOf(currentScreen);
                if (
                  (screenIndex >= 0
                    ? availableScreens[screenIndex + 1]
                    : currentScreen === 2
                      ? availableScreens[0]
                      : undefined) === 10 &&
                  onboardingPersonas.status === "loading"
                ) {
                  let current = new AbortController();
                  undefinedRef.current = current;
                  setNextBusy(true);
                  onboardingPersonas.ensureLoaded(current.signal);
                  return;
                }
              }
              advanceToNextScreen();
            }
          }
        }
      }, [
        advanceToNextScreen,
        commitSelectedPersona,
        pickedPersona,
        skipPersonaSelection,
        core.storageService,
        email,
        isGcpTos,
        termsStorageScope,
        currentScreen,
        displayedScreen,
        projectId,
        authStateWithContext.state,
        region,
        settingsState,
        logClickEvent,
        authService,
        selectedLicense,
        billingModel,
        isOtherLicense,
        nextDisabled,
        isAuthPickerStep,
        nextLoading,
        showRegionSelector,
        loginOnlyFlow,
        onboardingPersonas,
        availableScreens,
      ]),
      handleCancelSignIn = React.useCallback(() => {
        undefinedRef.current?.abort();
        undefinedRef.current = undefined;
        setNextBusy(false);
        logClickEvent(analyticsEvents.ONBOARDING_ACTION, "onboarding_previous_button", {
          extra: {
            current_screen: OnboardingScreen[currentScreen],
          },
        });
        if (authStateWithContext.state === "licensePicker" && isOtherSelected) {
          setIsOtherSelected(false);
          setShowRegionSelector(false);
          setSelectedLicense(null);
        } else if (isInAuthSubflow) {
          var prevScreen = authStateWithContext.state === "validatingLogin";
          if (authStateWithContext.state === "projectPicker" || prevScreen) {
            setProjectId("");
          }
          setShowRegionSelector(false);
          setRegion("");
          setSelectedLicense(null);
          ref2.current = true;
          if (prevScreen && enableAuthCodeAndCopyLink && authService.cancelLogin) {
            authService.cancelLogin();
          } else {
            if (authStateWithContext.context.isGcpTos && authService.navigateToPreviousAuthScreen) {
              authService.navigateToPreviousAuthScreen();
            } else {
              authService.retryAuth?.();
            }
          }
        } else if (currentScreen === 2 && isBusinessView) handleBusinessViewChange(false);
        else if (!loginOnlyFlow) {
          setTransitionDirection("backward");
          prevScreen = null;
          if (availableScreens) {
            let screenIndex = availableScreens.indexOf(currentScreen);
            if (screenIndex > 0) {
              prevScreen = availableScreens[screenIndex - 1];
            }
          }
          if (prevScreen !== null) {
            setCurrentScreen(prevScreen);
          }
        }
      }, [
        currentScreen,
        isInAuthSubflow,
        isBusinessView,
        loginOnlyFlow,
        authService,
        availableScreens,
        logClickEvent,
        authStateWithContext.state,
        authStateWithContext.context.isGcpTos,
        enableAuthCodeAndCopyLink,
        isOtherSelected,
      ]);
    React.useEffect(() => {
      ref4.current = onNext;
    });
    var isLoginOnlyNoEmail = !(!loginOnlyFlow || hasPostOnboardingTerms || email !== ""),
      ref6 = React.useRef(null),
      signedInExperimentsReady = useSignedInExperimentsReady(currentScreen === 2 && isSignedIn);
    React.useEffect(() => {
      var timeoutId;
      if (currentScreen === 2 && authStateWithContext.state === "signedIn") {
        var current = Date.now();
        if (ref6.current === null) {
          ref6.current = current;
        }
        current = getAutoAdvanceDelayMs(
          isLoginOnlyNoEmail,
          didInitiateSignIn,
          current - ref6.current
        );
        if (signedInExperimentsReady) {
          timeoutId = setTimeout(() => {
            ref4.current?.();
          }, current);
        }
      } else ref6.current = null;
      return () => {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
      };
    }, [
      authStateWithContext.state,
      signedInExperimentsReady,
      currentScreen,
      didInitiateSignIn,
      isLoginOnlyNoEmail,
    ]);
    var shouldIgnoreTarget = React.useCallback(
      (target) =>
        currentScreen === 10 &&
        target instanceof Element &&
        target.closest('button:not([role="radio"])') !== null,
      [currentScreen]
    );
    useOnboardingEnterToNext({
      nextDisabled: nextDisabled || nextLoading || (currentScreen === 10 && !pickedPersona),
      shouldIgnoreTarget: shouldIgnoreTarget,
      onNext: onNext,
    });
    var style = {
        WebkitAppRegion: "no-drag",
      },
      isSkippableAuthState =
        authStateWithContext.state === "signedIn" || authStateWithContext.state === "projectPicker";
    return (
      <OnboardingBrandShell
        brandIntro={brandIntro}
        logoCaption={logoCaption}
        motion={
          transitionDirection === "up"
            ? currentScreen !== displayedScreen
              ? "up-exit"
              : "up-enter"
            : undefined
        }
        style={{
          WebkitAppRegion: "drag",
        }}
      >
        {showBack && !ONBOARDING_NO_BACK_SCREENS.has(currentScreen) && (
          <OnboardingBack
            onClick={handleCancelSignIn}
            style={style}
            className="absolute top-12 left-4 z-10"
          />
        )}
        {enableLoginFlowEscapeHatch && isSkippableAuthState && currentScreen !== 10 && (
          <Button
            size="md"
            variant="ghost"
            onClick={handleClick}
            style={style}
            className="absolute top-4 right-4 z-10"
          >
            Skip
          </Button>
        )}
        <div
          className="w-full relative flex-shrink-0 flex items-center justify-center"
          style={{
            ...style,
            minHeight: "min(calc(100vh - 220px - var(--onboarding-logo-caption-h, 0px)), 480px)",
            maxHeight: "calc(100vh - 220px - var(--onboarding-logo-caption-h, 0px))",
          }}
        >
          <div
            key={displayedScreen}
            className={`transition-all duration-300 ease-in-out w-full self-stretch flex justify-center min-w-0 max-w-full ${displayedScreen === 2 ? "pt-4" : "entrance-body"} ${displayedScreen === 10 ? "items-start pt-8" : displayedScreen === 2 ? "items-center" : "items-start overflow-y-auto overflow-x-hidden [&>*]:my-auto"}`}
            style={{
              transitionProperty: "opacity, transform",
              ...(transitionDirection === "up"
                ? {}
                : {
                    opacity: isExiting ? 0 : isEntering ? 0 : 1,
                    transform: isExiting
                      ? transitionDirection === "forward"
                        ? "translateX(-32px)"
                        : "translateX(32px)"
                      : isEntering
                        ? transitionDirection === "forward"
                          ? "translateX(32px)"
                          : "translateX(-32px)"
                        : "translateX(0)",
                  }),
            }}
          >
            {displayedScreen === 10 && personasReady && (
              <OnboardingPersonaStep
                personas={onboardingPersonas.personas}
                customPersona={onboardingPersonas.customPersona}
                selectedPersona={pickedPersona}
                onPersonaSelected={selectPersona}
                onBack={showBack ? handleCancelSignIn : undefined}
                userName={selector2?.name ?? ""}
              />
            )}
            {displayedScreen === 1 && (
              <OnboardingThemeStep
                productName={productName}
                themes={themes}
                selectedThemeId={themeMode ?? null}
                onThemeSelected={(themeId) => {
                  updateThemeMode(themeId);
                  themeId = themeId === 1 ? getIsOsDark() : themeId === 3;
                  document.body.classList.toggle("dark", themeId);
                }}
                isActive={displayedScreen === currentScreen}
              />
            )}
            {displayedScreen === 9 && (
              <OnboardingCapabilitiesStep
                productName={productName}
                onBack={showBack ? handleCancelSignIn : undefined}
              />
            )}
            {displayedScreen === 7 && (
              <OnboardingTermsStep
                productName={productName}
                onBack={showBack ? handleCancelSignIn : undefined}
                telemetryEnabled={telemetryEnabled}
                userDataCollectionForceDisabled={userDataCollectionForceDisabled}
                onTelemetryChange={(enabled) => {
                  logEvent("onboarding_telemetry_changed", {
                    extra: {
                      enabled: String(enabled),
                    },
                  });
                  updateTelemetrySettings(enabled);
                }}
                marketingEmailsEnabled={marketingEmailsEnabled}
                onMarketingEmailsChange={(enabled) => {
                  logEvent("onboarding_marketing_emails_changed", {
                    extra: {
                      enabled: String(enabled),
                    },
                  });
                  updateMarketingEmailSettings(enabled);
                }}
                settingsLoading={isLoading}
                gcpTos={authStateWithContext.context.isGcpTos}
              />
            )}
            {displayedScreen === 8 && (
              <OnboardingBuildWithGoogleStep
                selectedPluginUids={selectedPluginUids}
                onSelectionChange={handleSelectionChange}
                isActive={displayedScreen === currentScreen}
                getBuildWithGooglePlugins={getBuildWithGooglePlugins}
                productName={productName}
              />
            )}
            {displayedScreen === 2 && (
              <OnboardingAuthStep
                lastLoginStrategy={lastLoginStrategy}
                hideWelcomePrefix={shouldHideWelcomePrefix()}
                welcomeSubtitle={signInSubtitle}
                authStateWithContext={authStateWithContext}
                productName={productName}
                enableGcpProjectOnboarding={enableBusinessLogin}
                projectId={projectId}
                showProjectError={authStateWithContext.context.showProjectError}
                onProjectChange={handleProjectChange}
                onProjectBackToSignIn={() => {
                  setProjectId("");
                  ref2.current = true;
                  authService.retryAuth?.();
                }}
                onSignIn={() => {
                  setDidInitiateSignIn(true);
                  ref3.current = "google";
                  providerNameRef.current = "";
                  authService.loginWithRedirect({
                    isGcpTos: false,
                    enableBusinessLogin: enableBusinessLogin,
                  });
                }}
                onGcpSignIn={() => {
                  ref3.current = "gcp";
                  providerNameRef.current = "";
                  authService.loginWithRedirect({
                    isGcpTos: true,
                    enableBusinessLogin: enableBusinessLogin,
                  });
                }}
                onWifSignIn={(wifLoginInfo) => {
                  ref3.current = "wif";
                  providerNameRef.current = wifLoginInfo.providerName;
                  authService.loginWithRedirect({
                    isGcpTos: true,
                    enableBusinessLogin: enableBusinessLogin,
                    wifLoginInfo: wifLoginInfo,
                  });
                }}
                onRetryAuth={() => {
                  ref2.current = true;
                  authService.retryAuth?.();
                }}
                savedWifProvider={savedWifProvider}
                disableWelcomeAnimation={ref2.current}
                onFeedback={
                  isFeedbackVisible
                    ? () => {
                        db();
                      }
                    : undefined
                }
                onCopySignInUrl={canCopySignInUrl ? handleCopySignInUrl : undefined}
                isAuthCodeMode={isAuthCodeMode}
                onSwitchToAuthCode={canSwitchToAuthCode ? handleSwitchToAuthCode : undefined}
                onSubmitAuthCode={
                  isAuthCodeMode && authService.submitLoginAuthCode
                    ? handleSubmitAuthCode
                    : undefined
                }
                region={region}
                onRegionChange={handleRegionChange}
                isBusinessLoginEnabled={enableBusinessLogin}
                isBusinessView={isBusinessView}
                onBusinessViewChange={handleBusinessViewChange}
                selectedLicense={selectedLicense}
                onSelectLicense={handleSelectLicense}
                onSelectOther={handleSelectOther}
                onInspectAutoAssign={handleInspectAutoAssign}
                showRegionSelector={showRegionSelector}
                billingModel={billingModel}
                onBillingModelChange={handleBillingModelChange}
                isOtherLicense={isOtherLicense}
                onCancelSignIn={handleCancelSignIn}
                onBack={
                  showBack && authStateWithContext.state !== "validatingLogin"
                    ? handleCancelSignIn
                    : undefined
                }
              />
            )}
          </div>
        </div>
        <div
          style={{
            ...style,
            ...getEntranceStepStyle(3),
          }}
          className="entrance-footer entrance-step mt-3 mb-auto"
        >
          <OnboardingNextButton
            handleNext={onNext}
            isLastScreen={isLastScreen}
            nextLabel={displayedScreen === 10 ? (pickedPersona ? "Continue" : "Skip") : undefined}
            nextVariant={displayedScreen !== 10 || pickedPersona ? "primary" : "ghost"}
            nextTestId={displayedScreen !== 10 || pickedPersona ? undefined : "persona-skip"}
            showNext={showNext}
            nextDisabled={nextDisabled}
            nextBusy={nextBusy}
            nextLoading={nextLoading}
          />
        </div>
      </OnboardingBrandShell>
    );
  };
  BUNDLE_ICON_KEYWORD_RULES = [
    {
      keywords: ["dev", "developer", "engineering", "jetski"],
      symbol: "code",
    },
    {
      keywords: "ui extension;ui extensions;extension;extensions;side pane;discover".split(";"),
      symbol: "dock_to_right",
    },
    {
      keywords: ["design", "designer"],
      symbol: "palette",
    },
    {
      keywords: ["finance", "payment", "payments", "billing"],
      symbol: "receipt_long",
    },
    {
      keywords: ["wait", "break"],
      symbol: "timer",
    },
    {
      keywords: ["security", "privacy"],
      symbol: "shield",
    },
    {
      keywords: ["ai", "ml", "agent", "agents"],
      symbol: "auto_awesome",
    },
    {
      keywords: ["docs", "documentation", "writing"],
      symbol: "edit_note",
    },
    {
      keywords: ["debug", "debugging", "bug", "bugs"],
      symbol: "bug_report",
    },
  ].map(({ keywords: keywords, symbol: symbol }) => ({
    pattern: new RegExp(`\\b(?:${keywords.map(escapeRegExp).join("|")})\\b`, "i"),
    symbol: symbol,
  }));
  BUNDLE_ICON_GRADIENTS = [
    ["#5B6CF9", "#9B5CF6"],
    ["#2F80ED", "#56CCF2"],
    ["#0F9B8E", "#38C98F"],
    ["#F2994A", "#EB5757"],
    ["#B45CE6", "#F0568C"],
    ["#4568DC", "#B06AB3"],
  ];
  marketplaceBundleCache = new Map();
  unavailableBundleIds = new Set();
  pendingBundleFetches = new Map();
  reportedFetchErrors = new WeakSet();
  EMPTY_MARKETPLACE_BUNDLES = {
    bundlesById: new Map(),
    unavailableIds: new Set(),
  };
  catalogEntry = create(MarketplaceCustomizationSchema, {
    author: {
      name: "Google",
    },
  });
}
