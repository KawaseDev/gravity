// @ts-nocheck
/*
 * Antigravity v2.34.0 — Pre-build ES Module (18_mcp_and_tool_cards)
 * Description: Model Context Protocol SDK and tool execution cards
 * Top-level functions: 271 | JSX elements: 1392 | Exports: 108 | Imports from 16 modules
 */

import { React } from "../runtime/vendors";
import {
  normalizeSliceRange,
  codeiumCommonPb,
  clone,
  identity,
  create,
  BinaryReader,
  useAgentManagerServices,
} from "./01_closure_runtime_and_contexts";
import { cortexPb } from "./03_protobuf_schemas_b";
import {
  getGenericStepRenderInfo,
  isBlankOrGenericCommand,
  formatStepRenderTitle,
  getStepDisplayTitle,
  selector5,
  resolveTypedTrajectoryStep,
  analyticsEvents,
  isPlannerResponseError,
  uiErrorIds,
  generateUuid,
  resolveLanguageFromPath,
  parseUri,
  extractTitlePartFileUris,
  timestampFromDate,
  lowercaseSentenceStart,
  timestampDate,
  timestampMs,
  UriUtils,
  tryNormalizeUri,
  toFileUri,
  getCascadeBusyStatus,
  cascadeBusyStatusSelector,
  sliceContainsLastStep,
  jetskiCortexPb,
} from "./04_protobuf_xstate_diff";
import {
  noopStateProvider,
  parseJsonObject,
  parseViewCascadeId,
  matchesKeybinding,
  isCustomViewCascadeId,
  isPlaceholderCascadeId,
  formatKeybinding,
  SendActionToChatPanelRequestSchema,
  useFeatureManager,
  useLatestRef4,
  ResourceSchema,
  ProjectSchema,
  joinClassNames,
  parseCssStyleString,
  EditorStateSchema,
  isRemoteCustomizations,
  findErrorInfoDetails,
  connectErrorFrom,
  ConnectError,
  ProjectEnvironmentConfigSchema,
  CogWorkspaceOptionsSchema,
  ObservableState,
  parseValidatedJson,
} from "./05_connectrpc_services";
import {
  isMember,
  selectPendingPermissionPreset,
  recordUiClientError,
  migratePane,
  processCreateParams,
  selectIsConversationCreating,
  optionalType,
  isStartingOrSendingInitial,
  selectAgentCustomizationPath,
  arrayType,
  unionType,
  getDictationRecordingStore,
  cleanupDeletedConversation,
  pruneTabs,
  ZodDiscriminatedUnion,
  getCascadeWorkingStatus,
  unregisterStartingConversation,
  setActiveTab,
  stringType,
  createZodIntSchema,
  clearPaneData,
  numberType,
  booleanType,
  unknownType,
  clearFileComments,
  isBrowserSubagent,
  clearArtifactComments,
  transferActiveSidecarTab,
  resolveRootConversationId,
  getSidePanelPane,
  clearDiffComments,
  applyOptimisticAnnotation,
  objectType,
  getPanelScopeKey,
  initialTrajectorySummariesState,
  setIframeSrcdocWithIntent,
  getDiscriminator,
  getLegacySidePanelTabId,
  selectTrajectorySummaries,
  recordType,
  getPermissionTarget,
  literalType,
  transformTab,
  getTrajectorySummary,
  migrateDraftComments,
  restoreReplacedTab,
  setSidePanelOpen,
  enumType,
  ReactReduxContext,
  selectSidebarProjectIds,
  getStepError,
  getFileCommentsForScope,
  hasDeniedPermission,
  useStore,
  normalizeUserErrorDetails,
  useDispatch,
  useExtensionBridgeClient,
  transferActiveSidecarTab2,
  useSelector,
  stripErrorId,
  useObservableSelector,
  getAccessibleButtonProps,
  formatErrorMessage,
  useStoreState,
  useObservableState,
  tabId,
  getSideQuestionDraftScope,
  selectIsSidePanelOpen,
  registerStartingConversation,
  useShowNotification,
  getSideQuestionTabId,
  markStartingConversationSendingInitial,
  cancelStartingConversation,
  failStartingConversation,
  usePrefValueStrict,
  announceToScreenReader,
  selectIsBattleMode,
  clearBattleDraft,
  setPendingTriggerPrompt,
  applyOptimisticAnnotationBatch,
  startOptimisticBattle,
  useProjectManagementService,
  setPseudoProjectPayload,
  settleOptimisticAnnotationBatch,
  parseEditorState,
  rollbackOptimisticBattle,
  setPseudoProjectSelected,
  dropOptimisticAnnotationBatch,
  setPendingAutoTriggerBattleSurvey,
  addFileComment,
  setIsBestOfNEnabled,
  undefinedType,
  getSidePanelV2Pane,
  updateArtifactComments,
  selectAgentScriptItem,
  updateDiffComments,
  applyOptimisticBattleStart,
  selectArtifactComments,
  neverType,
} from "./06_redux_settings_zod";
import {
  SYMBOL_ICON_NAMES,
  SymbolIcon,
  parseChunksToBlocks,
  createVideoThumbnailDataUrl,
  toOneBasedLine,
  tokenizeScopeItemLinks,
  getMediaBadgeColor,
  isImageDataUrl,
  getMediaThumbnailDataUrl,
  resolveMediaSrc,
  isBinaryOrArchiveMime,
  groupMediaByCategory,
  getInlineMediaDataUrl,
  getMediaDisplayInfo,
  formatTextOrScopeItems,
  isRemoteArtifactUri,
  safeAttrPrefix,
  isHttpUrl,
  extractSelectionAnchorText,
  buildWebpageCommentSelections,
  parseElementSelectionContent,
  extractCroppedImageDataUrl,
  getSelectionLineRange,
  groupUserComments,
} from "./07_icons_and_svg_primitives";
import {
  getWorkspaceLabel,
  getUniqueProjectName,
  unregisterEphemeralFork,
  LoadingSpinner,
  Icon,
  TerminalSquareIcon,
  LogoComponent7,
  EphemeralForkAbortedError,
  stripGhostTextFromEditorState,
  startSideQuestion,
  api5,
  selectDefaultModelConfig,
  serializeTextOrScopeItems,
  selectModelContextWindow,
  isEditorStateEmpty,
  promiseWithResolvers,
  clearSideQuestion,
  setWorkspaceUrisForConvo,
  chunksToEditorStateJson,
  setProjectIdForConvo,
  serializeChunksForEditor,
  AgentServiceContext,
  markEnvCreating,
  useRecordError,
  markEnvCreated,
  clearLexicalEditor,
  clearInputDraft,
  clearInputDraftAndScope,
  formatCompactRelativeTime,
  selectColorTheme,
  getActiveLayoutCascadeIds,
  collectPaneIds,
  findLayoutPaneByCascadeId,
  setFocusedPane,
  createInputDraftsMap,
  splitPane,
  selectCustomModelsState,
  closePane,
  initialState6,
  resetPane,
  addMessageHistoryEntry,
  conversationCleared,
  usePortalContainer,
  defaultDownloadFeature,
  getAttachedContextCascadeId,
  selectOrchestratorModel,
  getUnparseableFolderUris,
  setAttachedContext,
  DEFAULT_SIDE_QUESTION_STATE,
  remoteCapacityErrorShown,
  clearAttachedContext,
  remoteCapacityErrorCleared,
  selectHasRunningSubagents,
  setSideQuestionError,
  restoreAttachedContext,
  formatRelativeTimeAgo,
  selectParentConversationId,
  selectAttachedContext,
  dateTimeFormat,
  modelPicked,
  selectChildTrajectoryIds,
  getTopActiveModal,
  selectDescendantTrajectoryIds,
  conversationSeeded,
  useAgentServiceContext,
  useModalStackEntry,
  hasOpenChildOverlay,
  interceptOverlayDismiss,
  orchestratorModelPicked,
  conversationEvicted,
  orchestratorPickStarted,
  getNormalizedFolderUris,
} from "./08_ui_primitives_floating_date";
import {
  VerticalScrollFade,
  Button,
  isPointInTextSelection,
  useBuildBindings,
  ContextMenu,
  IconPill,
  LinkWrapper,
  ImageContextMenu,
  ModalTitle,
  CompactTooltipBaseUi,
  DialogPopup,
  DialogPortal,
  DialogRoot,
  useCortexStepHandler,
  Modal,
  PanelScopeContext,
  ConversationContext,
  useConversationId,
  useArtifactFileAccessMode,
  FileExtensionBadge,
  ConversationLocationProvider,
  useConversationLocation,
  BrowserPaneContext,
  HoverOverlay,
  MediaModal,
  HoverOverlayTrigger,
  AttentionDotBadge,
  HoverOverlayPortal,
  StatusDot,
  HoverOverlayPositioner,
  GutterHoverCommentButton,
  HoverOverlayPopup,
  isEditableElement,
  Checkbox,
  useScrollOverflow,
  HorizontalScrollFade,
  FileOrFolderIcon,
  isLocalOrCloudtopUrl,
  createArtifactRef,
  getPathBasename,
  formatCompactPath,
  classifyArtifactUri,
  splitTextWithLinks,
  isConversationBrainPath,
  useOptionalAgentStateProvider,
  copyTextToClipboard,
  useGetAgentState,
  parseBlockquoteIndent,
  isBookmarkUrlUri,
  normalizeLocalFileUri,
  useAgentStateProvider,
} from "./09_agent_state_and_modals";
import {
  ContextScopeItemPill,
  FileLinkPill,
  PreWrapCode,
  CommentCountPill,
  useLogEvent,
  useLogClickEvent,
  RecitationCitationPill,
  useOptimisticTrajectory,
  parseCustomViewInputs,
  useReadFile,
  createMarkdownUrlTransform,
  useFileBlobUrl,
  LogoOrSymbolIcon,
  defaultMarkdownUrlTransform,
  extractSelectableText,
  getRangeVisibleText,
  items2,
  isFindIgnoredNode,
  selectionOverrideRegistry,
  getCustomSelectionProviders,
  generateUuid2,
  getElementVisibleText,
  useStableUuid,
  toLineSpanRanges,
  getCustomSelectionLineSpans,
  toAgentPermissionPresetEnum,
  getVirtualizedRangeText,
  ReactMarkdown,
  classifyLinkTarget,
  usePermissionPresets,
  wrapMarkdownLinkSpaces,
  useOpenUrlHandlers,
  EMPTY_STEP_INTENTS,
  useAdminSettingsPolicy,
  InputBoxContext,
  detectRepeatingStepRun,
} from "./10_window_render_artifacts";
import {
  useCommandHandler,
  parseTypedUrl,
  activeBrowserAgentManager,
  useIsSplitViewEnabled,
  subscribeBrowserAgentManager,
  useKeybindingLabel,
} from "./11_tanstack_dnd_browser_history";
import {
  computeSelectionPopupAnchor,
  getRelativeScrollTop,
  useSubagentSummary,
  HtmlSandboxFrame,
  CommentBubble,
  useIsConversationPinned,
  toAbortError,
  useCurrentProjectId,
  raceWithAbortSignal,
  useGetEffectiveProjectId,
  useGetViewId,
  useLeaveConversation,
  useResolvedDraftSelection,
  useOpenConversation,
  useIsCascadeKilled,
  isCascadeUserCanceled,
  CommentBox,
  useIsCascadeUserCanceled,
  useGetBattleId,
  useCascadeActivityState,
  SelectionPopup,
  useIsSplitLayoutRoute,
  useOpenConversationFromSource,
  useSetProjectSearchParam,
  useSetTabSearchParam,
  dispatchAuxPaneContent,
  useIsAuxPaneRedesignEnabled,
  usePanelScope,
  useGetPanelScope,
  useGetRouteCascadeIds,
  useResolveProjectId,
  findTextAnchorOffset,
  useActiveCascadeId,
  useGetActiveCascadeId,
  useGetProjectSearchParam,
  useHasRunningSubagents,
  collectElementTextNodes,
  useOnCommentScopeChange,
  useAdjustedCommentPositions,
  createRangeFromTextOffsets,
  useNavigateToBattle,
  useIsTouchInput,
  getRangeOverlayRects,
} from "./12_comments_find_editor";
import {
  setSensitivityLevel,
  useCopyToClipboard,
  useSideQuestionConfig,
  useIsMac,
  CollapsibleSection,
  isSamePanelScope,
  useOpenAuxTab,
  getPanelScopeKey2,
  pendingSensitivityLevel,
} from "./13_dev_controls_and_flags";
import {
  TerminalStoreContext,
  useProjectTerminology,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  useSidecarViews,
  findContextWindowOption,
  findSidecarEntry,
  useInterval,
  isOrchestratorModelOption,
  useAgentExecutionConfig,
  useSelectedModelConfig,
  useCascadeConfig,
  useAutoScroll,
} from "./14_terminal_settings_onboarding";
import {
  isDesktopPermissionMissing,
  hasDesktopResultPermMissing,
  containsPermissionMissing,
  parseAgentMessageEnvelope,
  getSourceStepIndex,
  resolveRootAncestor,
  ShimmerText,
  getComputerPermissionStatus,
  parsePermissionGuideResult,
  isStepInProgress,
  getCodeActionTargetUri,
} from "./15_xterm_terminal_engine";
import {
  isLastTrajectoryStep,
  useIsMendelExperimentEnabled,
  parseQuotaLimitMessage,
  findProjectByWorkspaceUri,
  useAwaitConversationCondition,
  useCloseSidePanel,
  useStartEphemeralFork,
  useCascadeNuxActions,
  NuxCard,
  useEventCallback,
  parseCapsuleCloudOptions,
  waitForStoreCondition,
  isCloudBackend,
  useCascadeRunStatus2,
  useOptionalCustomizationsStore,
  useCreateProject,
  useIsCoordinator,
  useCascadeProjectId,
  isGoogle3Project,
  useGoToNewConversation,
  asyncThunk,
  useCustomOpenNewConversation,
  asyncThunk2,
  applyTrajectorySummaryUpdate,
  useIsSidebarRedesignEnabled,
  useConversationProjectId,
  useWorkspaceFolderUris,
  useRevertPreviewState,
  REMOTE_AGENT_ERROR_INFO,
  useBrowserLinkTarget,
  usePromptLatencyTracker,
  useAgentConversationId,
  useInsertPromptIntoEditor,
  useSidebarAutoPin,
  useNavigateHome,
} from "./16_customizations_fastpick_sidebar";
import {
  ImageStrip,
  allocateStaggerDelays,
  useStaggerFadeInStyle,
  CodeBlock,
  CodeBlockHeader,
  MarkdownTable,
  CosCanvasBanner,
  MarkdownMediaRenderer,
  MarkdownBlobMedia,
  StringOrImageDiffView,
  MarkdownDiffBlock,
  MarkdownCarousel,
  markdownHeadingClassNames,
  fixCjkAutolinkBoundaries,
  extractLanguageFromClassName,
  isCosCanvasPath,
  isMarkdownLanguage,
  useMarkdownImageEnv,
  unified,
  restoreDollarPlaceholder,
  resolveMarkdownMedia,
  StaggeredParagraphs,
  BlockedImageFallback,
  logCascadeMessageSentEvent,
  remarkRestoreEscapedDollars,
  VirtualizedMarkdownBlocks,
  formatMarkdownChunk,
  remarkNormalizeDisplayMath,
  normalizeLocalFileUri2,
  formatDocumentChunks,
  extractDiffSideText,
  formatSingleLinePreview,
  convertMdastToHast,
  MarkdownLink,
  createMdastParser,
  createIsRenderedPredicate,
  createMarkdownMediaCollector,
  TaskListCheckboxIcon,
  markdownListClassNames,
  markdownBlockListClassNames,
  unistUtilVisit,
  MarkdownListItem,
  allocateUniqueSlug,
  preprocessMarkdownMath,
  MarkdownFrontmatter,
  computeBlockHeadingSlugs,
  findBlockIndexByLine,
  HTML_VOID_AND_CUSTOM_TAGS,
  doc,
  extractTrailingSearchText,
  matchesBlockPlainText,
  findMatchingBlockIndices,
  splitMarkdownIntoBlocks,
  useEmbedDownloadHandler,
  useEmbedInteractionHandler,
  useResizeObserver,
  OpenInTabContext,
  customUrlSchemes,
  CharLruCache,
  remarkGfm,
  CommentLineRangesContext,
  cjkFriendlyAttention,
  parseYamlFrontmatter,
  cjkFriendlyStrikethrough,
  createStaggerSchedulerState,
  RevealHeadingContext,
} from "./17_markdown_unified_remark";
export let AgentStatusSpinner;
export let ReviewCommentsModal;
export let BackgroundWorkingIcon;
export let TransitionText;
export let MemoizedCascadeStepItem;
export let UserMessageItems;
export let InlineCommentSpacer;
export let McpAppResourceView;
export let CompactionNotice;
export let AudioWaveformPlayer;
export let AnimatedCollapse;
export let CollapsibleSection2;
export let UserInputStepView;
export let UserInputStep;
export let LineCommentTriggerProvider;
export let RetryErrorBanner;
export let AgentStatusIcon;
export let ThinkingProcessSection;
export let CommandOutputView;
export let useArtifactComments;
export let useSetProjectSearchParam2;
export let SUBAGENT_DISPLAY_META;
export let pendingPermissionPreset;
export let useOpenAuxPanelTab;
export let CommentableContent;
export let useOpenSidecarTab;
export let useConversationActions;
export let defaultStepRenderers;
export let StepTextTransitionProvider;
export let SidecarIframeActionsContext;
export let useCancelCascade;
export let SidecarIframeStateContext;
export let CustomMarkdown;
export let SidecarIframeProvider;
export let PillButton;
export let UserBubbleHeaderContext;
export let jslogRegistry;
export let modelConfig;
export let usePendingPermissionRequests;
export let useRelativeTimestamp;
export let useCascadeUserInteraction;
export let useStartConversation;
export let ProgressUpdatesContext;
let ExpandableStepCard;
let CSS_COMMENT_REGEX;
let QueuedMessageDecorators;
let FileCommentRenderer;
let progressToken;
let ListToolsResultSchema;
let McpUiRequestDisplayModeRequestSchema;
let BaseMetadataSchema;
let useStartBattleMode;
let ExpandedTextDialog;
let BrowserSelectOptionView;
let liveBrowserConvoSelectListeners;
let ElicitationStringField;
let ListResourcesResultSchema;
let PromptReferenceSchema;
let TextResourcePreviewCard;
let blockClassName;
let BrowserPlaybackStatus;
let ElicitationSchemaField;
let ListResourceTemplatesRequestSchema;
let CompleteRequestSchema;
let McpUiDisplayModeSchema;
let ReadUrlRejectedNotice;
let MemoizedMarkdownBlock;
let RevertActionButton;
let GenerateImagePreview;
let InlineInfoNotice;
let McpAppResourceFrame;
let ProceedSummaryBubble;
let McpAppInlineView;
let AnimatedEllipsis;
let DiffLineStatsBadge;
let UserMessageAudioList;
let BrowserStepCard;
let StepMessageText;
let BrowserPagePill;
let RevertFilePreviewRow;
let RevertModalFooter;
let UserMessageActions;
let RevertConfirmModal;
let BrowserActionConfirmBar;
let PageActionMenuItem;
let OpenBrowserUrlErrorView;
let AnimatedTransitionText;
let BrowserGetDomResultView;
let OpenBrowserUrlDetails;
let GetNetworkRequestDetails;
let BrowserInputStepDetails;
let ListNetworkRequestsDetails;
let StepProgressBar;
let AiCreditsUsedNotice;
let BrowserMoveMouseStepDetails;
let ElicitationBooleanField;
let ThinkingStatusLabel;
let ElicitationFieldLabel;
let RecitationSourcesList;
let BrowserScrollInfoTooltip;
let ElicitationSelectField;
let BrowserScrollDownInfoTooltip;
let ElicitationMultiSelectField;
let ReadBrowserPageDetails;
let BrowserScrollUpInfoTooltip;
let ElicitationNumberField;
let AgentEmbedFallback;
let BrowserSetupPrompt;
let browserStepRecordedListeners;
let useSendElicitation;
let ListResourceTemplatesResultSchema;
let CompleteResultSchema;
let McpAppRequestError;
let useGroupedArtifactComments;
let AgentEmbedView;
let noopReduxSubscribe2;
let getSubtrajectoryDeniedUrls;
let browserStepSubscribersByConvo;
let McpElicitationForm;
let ReadResourceRequestSchema;
let RootSchema;
let buildArtifactCommentProtos;
let AgentEmbed;
let DeniedSiteUrlPill;
let activeBrowserStepRecords;
let ReadResourceResultSchema;
let ListRootsRequestSchema;
let SPLIT_DIRECTION_MAP;
let MarkdownRenderContext;
let SubtrajectoryStepsList;
let dirtySubagentConversations;
let McpElicitationUrlPrompt;
let ResourceListChangedNotificationSchema;
let ListRootsResultSchema;
let getStepStatusPrefix;
let InteractiveHtmlBlock;
let GutterCommentTrigger;
let BrowserSubtrajectoryView;
let nextBrowserStepSeq;
let McpElicitationPrompt;
let McpSdkSubscribeRequestSchema;
let RootsListChangedNotificationSchema;
let MCP_APP_EVENT_FIELD_MAP;
let WebSearchDevResultsCta;
let baseRemarkPlugins;
let noopAgentStateSubscribe2;
let CommentOverlayRects;
let BrowserConsoleLogsInfoTooltip;
let snapshot;
let UnsubscribeRequestSchema;
let McpError;
let DocumentAnswer;
let rawHtmlRehypeProcessor;
let CommentOverlayList;
let CaptureConsoleLogsDetails;
let ResourceUpdatedNotificationSchema;
let Protocol;
let buildFileDiffCommentProtos;
let ImageAnswer;
let runRawHtmlPipeline;
let ScreenshotViewCta;
let PromptArgumentSchema;
let EventedProtocol;
let WebSearchResultsView;
let AGENT_EMBED_TAG_REGEX;
let CommentImagePreview;
let ScreenshotAutoRunStatus;
let PromptSchema;
let PostMessageTransport;
let FollowUpQueueSlot;
let formatVisibleWhitespace;
let mdastParser;
let CommentTextQuote;
let ScreenshotAutoRunDetails;
let ListPromptsRequestSchema;
let McpUiThemeSchema;
let SendCommandInputView;
let SelectionCommentCard;
let ListPromptsResultSchema;
let McpUiStyleVariableKeySchema;
let FollowUpQueueManager;
let getSystemMessageTitle;
let ArtifactApprovalBadge;
let ClickScreenshotViewCta;
let noopConvoStoreSubscribe;
let GetPromptRequestSchema;
let McpUiStyleVariablesSchema;
let followUpQueueByStore;
let step;
let ArtifactCommentGroup;
let CancelStepButton;
let selectIsCloudConversation;
let TextContentSchema;
let McpUiOpenLinkRequestSchema;
let rehypeRaw;
let MarkdownCarouselCodeBlock;
let ArtifactCommentsList;
let getArtifactCodeActionPrefix;
let ImageContentSchema;
let sandboxready;
let rehypeSlug;
let MarkdownImagesCodeBlock;
let CortexStepErrorCard;
let FileCommentItem;
let useCancelStepIndices;
let AudioContentSchema;
let McpUiResourceCspSchema;
let renderer;
let remarkGithubBlockquoteAlert;
let MarkdownLink2;
let DefaultCortexStepCard;
let FileCommentGroup;
let ToolOutputTokenCount;
let selectIsConversationActive;
let EmbeddedResourceSchema;
let McpUiResourcePermissionsSchema;
let EMPTY_CSS_VARIABLES;
let MEDIA_FILE_EXTENSION_REGEX;
let LatestStepTextTransitionProvider;
let FileCommentsList;
let ArtifactCodeActionStepCard;
let selectIsCascadeUserCanceled;
let ResourceLinkSchema;
let sizechange;
let useRegisterStartingConversation;
let DEFAULT_SIDECAR_IFRAME_ACTIONS;
let observableState4;
let MarkdownTableCellContent;
let FileDiffCommentItem;
let CortexStepStatusCta;
let content;
let Tyc;
let useMarkStartingConvoSendingInitial;
let rehypeSlugProcessor;
let CortexStepBody;
let FileDiffCommentGroup;
let QuestionAnswerEntry;
let PromptMessageSchema;
let McpUiHostStylesSchema;
let useFailStartingConversation;
let rehypeSanitize;
let SIDECAR_PROTOCOL_REGEX;
let useMarkdownStaggerStyle;
let CortexStep;
let FileDiffCommentsList;
let SPINNER_DOT_ANIMATION_DELAYS;
let BrowserPagesStepList;
let GetPromptResultSchema;
let McpUiContentBlockModalitiesSchema;
let useUnregisterStartingConversation;
let rehypeHeadingSlugBase;
let components;
let CascadeStepItem;
let ReviewArtifactPill;
let CARET_ANIMATION_STYLE;
let ClickableImageThumbnail;
let PromptListChangedNotificationSchema;
let requestteardown;
let headingSlugCache;
let ReviewFileDiffPill;
let ExecuteNotebookStepCard;
let SYNCED_ANIMATION_NAMES;
let formatJsonCodeBlock;
let ToolAnnotationsSchema;
let McpUiHostCapabilitiesSchema;
let createHeaderComponent;
let MemoizedMarkdownBlock2;
let useCopyMessageItems;
let DiffCommentRenderer;
let McpToolStepDetails;
let ToolSchema;
let McpUiAppCapabilitiesSchema;
let markdownSanitizeSchema;
let EMPTY_HEADING_SLUGS;
let CopyUserMessageButton;
let ReviewFilePill;
let SearchStepCard;
let McpAppFrameTransport;
let ListToolsRequestSchema;
let initialized2;
let persistedTextCache;
let cssControlCharRegex;
let CursorSchema;
let CallToolResultSchema;
let McpUiToolVisibilitySchema;
let useCreateOptimisticConversation;
let CSS_PROPERTY_NAME_REGEX;
let USER_SELECT_CLASS_REGEX;
let IMAGE_GENERATION_MODELS;
let TOOL_NAMES_BY_ICON;
let RequestMetaSchema;
let CallToolRequestSchema;
let McpUiMessageRequestSchema;
let useMigrateNewConversationState;
let BLOCKED_CSS_PROPERTIES;
let TOOL_ICON_BY_NAME;
let JSONRPCRequestSchema;
let ToolListChangedNotificationSchema;
let McpUiHostContextSchema;
let unsafeCssValueRegex;
let latestStepTitleSelector;
let JSONRPCNotificationSchema;
let level;
let McpUiUpdateModelContextRequestSchema;
let useStepRevertControl;
let SUPPORTED_AUDIO_MIME_TYPES2;
let EXCLUDED_GENERIC_TOOL_REGEX;
let JSONRPCResultResponseSchema;
let SetLevelRequestSchema;
let McpUiInitializeRequestSchema;
let currentEditorState;
let INLINE_IMAGE_URL_REGEX;
let JSONRPCErrorSchema;
let loggingmessage;
let ToolUseContentSchema;
let editorStateListeners;
let rehypeSanitizeInlineStyles;
let STATIC_ARTIFACT_URL_REGEX;
let JSONRPCMessageSchema;
let ModelHintSchema;
let SamplingMessageContentBlockSchema;
let customEmbedBlockTags;
let SANDBOX_SCREENSHOT_FILENAME_REGEX;
let noopStoreSubscribe3;
let EmptyResultSchema;
let ModelPreferencesSchema;
let SUPPORTED_PROTOCOL_VERSIONS;
let usePushTrajectorySummariesUpdate;
let hasMcpToolSupplementaryContent;
let BLOCK_LEVEL_HTML_TAGS;
let useOpenReadOnlyDiff;
let JSON_CODE_FENCE_REGEX;
let AGENT_MESSAGE_SENDER_REGEX;
let CancelledNotificationSchema;
let SamplingMessageSchema;
let MCP_APP_HOST_INFO;
let hasAuxPaneEntrypoint;
let TextTransitionEnabledContext;
let STEP_OUTPUT_JSON_PATH_REGEX;
let clientInfo;
let CreateMessageRequestSchema;
let AppBridge;
let getAuxPaneEntrypointTitle;
let rehypeHoistCustomEmbeds;
let isImageOrEmptyMimeType;
let externalChildrenByParentCache;
let capabilities;
let extend;
let EMPTY_MCP_APP_CSP;
let permissionPresetOverrideListeners;
let hasPaneOrGlobalEntrypoint;
let PLUGIN_CATALOG_ID_REGEX;
let InitializeRequestSchema;
let model;
let MCP_APP_CSP_DOMAIN_REGEX;
let LiveStepAutoOpenContext;
let CONTAINER_FENCE_LANGUAGES;
let FileCommentLineOpenerContext;
let capabilities2;
let stopReason;
let InitializeResultSchema;
let role;
let subagentNotifyDepthMap;
let useRegisterFileCommentOpener;
let UNAVAILABLE_SLICE_STATE;
let InitializedNotificationSchema;
let content2;
let SOLID_TEXT_FILL_STYLE;
let RUNNING_SLICE_STATE;
let PingRequestSchema;
let options2;
let MCP_APP_DIRECT_THEME_VARS;
let browserStepsSliceSelector;
let ProgressSchema;
let optionsMap;
let MCP_APP_TINTED_THEME_VARS;
let rehypeLimitRawHtmlDepth;
let useResolvedCommentRanges;
let ProgressNotificationSchema;
let CreateMessageResultSchema;
let useBestOfNBusyErrorMessage;
let INITIAL_PERMS_STATE;
let useCommentOverlayHover;
let PaginatedRequestSchema;
let BooleanSchema;
let waitForReadyProviderState;
let useStepUsedAiCredits;
let PaginatedResultSchema;
let StringSchema;
let McpUiMessageWithMetaRequestSchema;
let BaseRequestParamsSchema;
let PERMISSION_STATE_LABELS;
let ResourceContentsSchema;
let NumberSchema;
let ToggleAuxPaneRequestSchema;
let RequestSchema;
let PERMISSION_BADGE_CLASSES;
let TextResourceContentsSchema;
let EnumSchema;
let WriteResourceRequestSchema;
let BaseNotificationParamsSchema;
let rehypeOmitSidecarLinks;
let PERMISSION_PANE_LABELS;
let renderShortcutKeycaps;
let BlobResourceContentsSchema;
let PrimitiveSchemaDefinitionSchema;
let NotificationSchema;
let McpSdkResourceSchema;
let ElicitRequestSchema;
let result;
let EMPTY_BLOCK_BY_SLUG_MAP;
let ResourceTemplateSchema;
let ElicitResultSchema;
let id;
let EMPTY_SIDECAR_VIEWS;
let ListResourcesRequestSchema;
let ResourceTemplateReferenceSchema;
function computeHeadingSlug(children) {
  children = {
    type: "element",
    tagName: "h1",
    properties: {},
    children: children,
  };
  rehypeSlugProcessor.runSync({
    type: "root",
    children: [children],
  });
  children = children.properties.id;
  return typeof children === "string" ? children : "";
}
export function getCachedHeadingSlug(value) {
  var slug = headingSlugCache.get(value);
  if (slug === undefined) {
    slug = computeHeadingSlug([
      {
        type: "text",
        value: value,
      },
    ]);
    headingSlugCache.set(value, slug);
  }
  return slug;
}
function createHeadingIdsRehypePlugin(headingSlugs) {
  return () => (tree) => {
    var remainingSlugs = [...headingSlugs];
    (0, unistUtilVisit.visit)(tree, "element", (node) => {
      if (/^h[1-6]$/.test(node.tagName) && !node.properties?.id) {
        var headingSlug = computeHeadingSlug(node.children),
          id = remainingSlugs.findIndex((item) => item.base === headingSlug);
        id = id === -1 ? headingSlug : remainingSlugs.splice(id, 1)[0].slug;
        node.properties = {
          ...node.properties,
          id: id,
        };
      }
    });
  };
}
function unescapeCssString(value) {
  return value.replace(
    /\\([0-9a-fA-F]{1,6})(?:\r\n|[ \t\r\n\f])?|\\(?:\r\n|[\r\n\f])|\\([\s\S])|(\\)$/g,
    (match, codePoint, escapedChar, trailingBackslash) =>
      codePoint !== undefined
        ? ((codePoint = Number(`0x${codePoint}`)),
          !Number.isFinite(codePoint) ||
          codePoint === 0 ||
          codePoint > 1114111 ||
          (codePoint >= 55296 && codePoint <= 57343)
            ? "\ufffd"
            : String.fromCodePoint(codePoint))
        : trailingBackslash !== undefined
          ? "\ufffd"
          : (escapedChar ?? "")
  );
}
function splitCssDeclarations(cssText) {
  var declarations = [],
    startIndex = 0,
    quoteChar = null,
    parenDepth = 0;
  for (var g = 0; g < cssText.length; g++) {
    let char = cssText[g];
    if (quoteChar !== null) {
      if (char === "\\") g++;
      else if (char === quoteChar) quoteChar = null;
    } else if (char === "/" && cssText[g + 1] === "*") {
      g = cssText.indexOf("*/", g + 2);
      if (g === -1) break;
      g += 1;
    } else if (char === "\\") g++;
    else if (char === '"' || char === "'") quoteChar = char;
    else if (char === "(") parenDepth++;
    else if (char === ")" && parenDepth > 0) parenDepth--;
    else if (char === ";" && parenDepth === 0) {
      declarations.push(cssText.slice(startIndex, g));
      startIndex = g + 1;
    }
  }
  declarations.push(cssText.slice(startIndex));
  return declarations;
}
function wrapInlineRunsInParagraphs(children2, blockTagNames, properties = {}) {
  var result = [],
    children = [],
    flushParagraph = () => {
      if (children.some((item) => !(item.type === "text" && !item.value.trim()))) {
        result.push({
          type: "element",
          tagName: "p",
          properties: {
            ...properties,
          },
          children: children,
        });
      }
      children = [];
    };
  for (let child of children2) {
    if (child.type === "element" && blockTagNames.has(child.tagName)) {
      flushParagraph();
      result.push(child);
    } else children.push(child);
  }
  flushParagraph();
  return result;
}
function isCodeFenceInfoString(infoString) {
  return infoString
    ? /^[a-zA-Z0-9_./-]*[a-zA-Z0-9][a-zA-Z0-9_+#./-]*(?::[^\s`]+)?$/.test(
        infoString.split(/\s+/)[0] ?? ""
      )
    : false;
}
function isContainerFenceLanguage(language) {
  language = language.split(/\s+/)[0]?.toLowerCase() ?? "";
  if (!language) return false;
  language = language.split(":")[0];
  return CONTAINER_FENCE_LANGUAGES.has(language) || /\.(?:md|mdx|markdown)$/i.test(language);
}
export function widenNestedCodeFences(markdown) {
  if (!markdown.includes("```") && !markdown.includes("~~~")) return markdown;
  var lines = markdown.split("\n"),
    changed = false,
    hasMatchingInnerClose = (
      lineIndex,
      blockquoteDepth3,
      indent3,
      char2,
      innerLen,
      blockquoteDepth2,
      indent2,
      char,
      len
    ) => {
      for (lineIndex += 1; lineIndex < lines.length; lineIndex++) {
        indent3 = /^([ \t>]*)(`{3,}|~{3,})([^\r\n]*)(\r?)$/.exec(lines[lineIndex]);
        if (!indent3) continue;
        let [, prefix, fence, info] = indent3;
        indent3 = fence[0];
        if (indent3 === "`" && info.includes("`")) continue;
        let { blockquoteDepth: blockquoteDepth, indent: indent } = parseBlockquoteIndent(prefix),
          length = fence.length,
          trimmedInfo = info.trim();
        if (!(blockquoteDepth !== blockquoteDepth2 || indent > 3 || indent3 !== char))
          if (trimmedInfo !== "") {
            if (isCodeFenceInfoString(trimmedInfo)) break;
          } else {
            if (
              blockquoteDepth === blockquoteDepth3 &&
              indent3 === char2 &&
              length >= innerLen &&
              indent > indent2 &&
              indent <= 3
            )
              return true;
            if (
              blockquoteDepth === blockquoteDepth2 &&
              indent <= 3 &&
              indent3 === char &&
              length >= len
            )
              break;
          }
      }
      return false;
    },
    outerFence = null,
    innerFenceStack = [],
    hasLaterOuterClose = (lineIndex, targetFence) => {
      var openDepth = innerFenceStack.length;
      for (lineIndex += 1; lineIndex < lines.length; lineIndex++) {
        var match = /^([ \t>]*)(`{3,}|~{3,})([^\r\n]*)(\r?)$/.exec(lines[lineIndex]);
        if (!match) continue;
        let [, prefix, fence, info] = match;
        match = fence[0];
        if (match === "`" && info.includes("`")) continue;
        let { blockquoteDepth: blockquoteDepth, indent: indent } = parseBlockquoteIndent(prefix);
        if (
          blockquoteDepth !== targetFence.blockquoteDepth ||
          indent > 3 ||
          match !== targetFence.char
        )
          continue;
        match = info.trim();
        if (match !== "") {
          if (isCodeFenceInfoString(match)) openDepth++;
        } else if (openDepth > 1) openDepth--;
        else if (fence.length >= targetFence.len) return true;
      }
      return false;
    };
  for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
    var char = /^([ \t>]*)(`{3,}|~{3,})([^\r\n]*)(\r?)$/.exec(lines[lineIndex]);
    if (!char) continue;
    let [, prefix, fence, info, cr] = char;
    char = fence[0];
    if (char === "`" && info.includes("`")) continue;
    let { blockquoteDepth: blockquoteDepth, indent: indent } = parseBlockquoteIndent(prefix),
      len = fence.length,
      trimmedInfo = info.trim();
    if (outerFence === null) {
      if (indent > 3) continue;
      outerFence = {
        lineIndex: lineIndex,
        prefix: prefix,
        blockquoteDepth: blockquoteDepth,
        indent: indent,
        char: char,
        len: len,
        info: info,
        cr: cr,
        isContainer: isContainerFenceLanguage(trimmedInfo),
        maxInnerLen: 0,
      };
      innerFenceStack = [];
      continue;
    }
    let topInnerFence =
        innerFenceStack.length > 0 ? innerFenceStack[innerFenceStack.length - 1] : null,
      matchesOuterContext =
        blockquoteDepth === outerFence.blockquoteDepth && indent <= 3 && char === outerFence.char,
      canCloseOuter = matchesOuterContext && len >= outerFence.len;
    if (trimmedInfo === "") {
      if (
        topInnerFence === null &&
        outerFence.isContainer &&
        matchesOuterContext &&
        indent > outerFence.indent &&
        hasMatchingInnerClose(
          lineIndex,
          blockquoteDepth,
          indent,
          char,
          len,
          outerFence.blockquoteDepth,
          outerFence.indent,
          outerFence.char,
          outerFence.len
        )
      ) {
        innerFenceStack.push({
          lineIndex: lineIndex,
          blockquoteDepth: blockquoteDepth,
          indent: indent,
          char: char,
          len: len,
          isContainer: false,
        });
      } else {
        if (
          topInnerFence !== null &&
          topInnerFence.isContainer &&
          matchesOuterContext &&
          indent > topInnerFence.indent &&
          hasMatchingInnerClose(
            lineIndex,
            blockquoteDepth,
            indent,
            char,
            len,
            topInnerFence.blockquoteDepth,
            topInnerFence.indent,
            topInnerFence.char,
            topInnerFence.len
          )
        ) {
          innerFenceStack.push({
            lineIndex: lineIndex,
            blockquoteDepth: blockquoteDepth,
            indent: indent,
            char: char,
            len: len,
            isContainer: false,
          });
        } else {
          if (
            canCloseOuter &&
            (topInnerFence === null ||
              len > topInnerFence.len ||
              (!hasLaterOuterClose(lineIndex, outerFence) &&
                (outerFence.maxInnerLen >= outerFence.len ||
                  indent < topInnerFence.indent ||
                  lineIndex === topInnerFence.lineIndex + 1)))
          ) {
            if (outerFence.maxInnerLen >= outerFence.len) {
              changed = outerFence.char.repeat(outerFence.maxInnerLen + 1);
              lines[outerFence.lineIndex] =
                `${outerFence.prefix}${changed}${outerFence.info}${outerFence.cr}`;
              lines[lineIndex] = `${prefix}${changed}${info}${cr}`;
              changed = true;
            }
            outerFence = null;
            innerFenceStack = [];
          } else {
            if (
              topInnerFence !== null &&
              blockquoteDepth === topInnerFence.blockquoteDepth &&
              indent <= 3 &&
              char === topInnerFence.char &&
              len >= topInnerFence.len
            ) {
              innerFenceStack.pop();
              if (topInnerFence.char === outerFence.char) {
                outerFence.maxInnerLen = Math.max(outerFence.maxInnerLen, topInnerFence.len, len);
              }
            }
          }
        }
      }
    } else {
      if (matchesOuterContext && isCodeFenceInfoString(trimmedInfo)) {
        if (topInnerFence === null) {
          if (outerFence.isContainer) {
            innerFenceStack.push({
              lineIndex: lineIndex,
              blockquoteDepth: blockquoteDepth,
              indent: indent,
              char: char,
              len: len,
              isContainer: isContainerFenceLanguage(trimmedInfo),
            });
          }
        } else {
          if (topInnerFence.isContainer) {
            innerFenceStack.push({
              lineIndex: lineIndex,
              blockquoteDepth: blockquoteDepth,
              indent: indent,
              char: char,
              len: len,
              isContainer: isContainerFenceLanguage(trimmedInfo),
            });
          }
        }
      }
    }
  }
  if (outerFence !== null && outerFence.isContainer && outerFence.maxInnerLen >= outerFence.len) {
    hasMatchingInnerClose = outerFence.char.repeat(outerFence.maxInnerLen + 1);
    lines[outerFence.lineIndex] =
      `${outerFence.prefix}${hasMatchingInnerClose}${outerFence.info}${outerFence.cr}`;
    changed = true;
  }
  return changed ? lines.join("\n") : markdown;
}
function clampRawHtmlTagDepth(value, tagStack = []) {
  return value.replace(
    /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)([^>]*?)(\/?)>/g,
    (match, length, tagName, attrs, selfClosing) => {
      tagName = tagName.toLowerCase();
      if (length) {
        length = tagStack.lastIndexOf(tagName);
        if (length !== -1) tagStack.length = length;
        return match;
      }
      if (selfClosing || HTML_VOID_AND_CUSTOM_TAGS.has(tagName)) return match;
      if (tagStack.length >= 100) return "&lt;" + match.slice(1);
      tagStack.push(tagName);
      return match;
    }
  );
}
function src(getHtmlAttributes) {
  return () => (tree) => {
    (0, unistUtilVisit.visit)(tree, "element", (node) => {
      var start = node.position?.start?.line,
        line = node.position?.end?.line;
      if (
        start !== undefined &&
        line !== undefined &&
        (start = getHtmlAttributes(node.tagName, {
          start: start,
          end: line,
        })) &&
        typeof start === "object"
      ) {
        node.properties = {
          ...(node.properties ?? {}),
          ...start,
        };
      }
    });
  };
}
function offsetGetHtmlAttributes(getHtmlAttributes, lineOffset) {
  return lineOffset === 0
    ? getHtmlAttributes
    : (tagName, { start: start, end: end }) =>
        getHtmlAttributes(tagName, {
          start: start + lineOffset,
          end: end + lineOffset,
        });
}
function isSidecarLinkElement(node) {
  if (node.type !== "element" || node.tagName !== "a") return false;
  node = node.properties?.href;
  return typeof node === "string" && node.startsWith("sidecar:");
}
function pruneSidecarLinks(node) {
  var pruned = false;
  for (let d = node.children.length - 1; d >= 0; d--) {
    var child = node.children[d];
    if (child.type !== "element") continue;
    let isSidecarLink = isSidecarLinkElement(child);
    if (!isSidecarLink && !pruneSidecarLinks(child)) continue;
    pruned = true;
    child =
      child.tagName !== "td" &&
      child.tagName !== "th" &&
      child.children.every((item) => item.type === "text" && !item.value.trim());
    if (isSidecarLink || child) {
      node.children.splice(d, 1);
    }
  }
  return pruned;
}
function buildRehypePlugins({
  headingIds: headingIds,
  getHtmlAttributes: getHtmlAttributes,
  rawHtml: rawHtml,
  omitSidecarLinks: omitSidecarLinks,
}) {
  return [
    ...(headingIds ? [headingIds] : []),
    ...(rawHtml ? [rehypeLimitRawHtmlDepth, rehypeRaw.default] : []),
    ...(getHtmlAttributes ? [src(getHtmlAttributes)] : []),
    [rehypeSanitize.default, markdownSanitizeSchema],
    ...(rawHtml ? [rehypeSanitizeInlineStyles, rehypeHoistCustomEmbeds] : []),
    ...(omitSidecarLinks ? [rehypeOmitSidecarLinks] : []),
  ];
}
function computeCommentPinnedBlockIndices(blocks, context, frontmatterLineCount) {
  if (context.length) {
    var set = new Set(),
      searchTexts = [];
    for (let { start: start, end: end, text: text } of context) {
      let blockIndexByLine = findBlockIndexByLine(blocks, start - 1 - frontmatterLineCount);
      context = findBlockIndexByLine(blocks, end - 1 - frontmatterLineCount);
      var blockIndices =
        context < blockIndexByLine || context - blockIndexByLine > 50
          ? [blockIndexByLine, context]
          : Array.from(
              {
                length: context - blockIndexByLine + 1,
              },
              (unused, offset) => blockIndexByLine + offset
            );
      for (let blockIndex of blockIndices) set.add(blockIndex);
      if (!text) continue;
      if ((blockIndices = !matchesBlockPlainText(blocks[blockIndexByLine], text))) {
        searchTexts.push(text);
      }
      let trailingText =
        extractTrailingSearchText(text) ?? (context !== blockIndexByLine ? text : null);
      if (!(
        trailingText === null ||
        (trailingText === text && blockIndices) ||
        (!(context < blockIndexByLine) && matchesBlockPlainText(blocks[context], trailingText))
      )) {
        searchTexts.push(trailingText);
      }
    }
    for (let matchedIndex of findMatchingBlockIndices(blocks, searchTexts)) set.add(matchedIndex);
    for (let pinnedIndex of Array.from(set)) {
      if (pinnedIndex > 0) set.add(pinnedIndex - 1);
      if (pinnedIndex < blocks.length - 1) set.add(pinnedIndex + 1);
    }
    return Array.from(set);
  }
}
function CommentPinnedMarkdownBlocks({ frontmatterLineCount: frontmatterLineCount, ...restProps }) {
  var context = React.useContext(CommentLineRangesContext),
    blocks = restProps.blocks,
    pinnedIndices = React.useMemo(
      () => computeCommentPinnedBlockIndices(blocks, context, frontmatterLineCount),
      [blocks, context, frontmatterLineCount]
    );
  return <VirtualizedMarkdownBlocks {...restProps} pinnedIndices={pinnedIndices} />;
}
function useCustomMarkdownContext() {
  var context = React.useContext(MarkdownRenderContext);
  if (!context) throw Error("Markdown components must render within a CustomMarkdown.");
  return context;
}
function collectAgentEmbedSrcs(markdown, stripFrontmatter, depth, embedSrcs) {
  if (!(depth > 4) && AGENT_EMBED_TAG_REGEX.test(markdown)) {
    markdown = stripFrontmatter ? (parseYamlFrontmatter(markdown)?.body ?? markdown) : markdown;
    markdown = wrapMarkdownLinkSpaces(widenNestedCodeFences(markdown));
    for (let block of splitMarkdownIntoBlocks(markdown)) {
      if (!AGENT_EMBED_TAG_REGEX.test(block.text)) continue;
      let { hast: hast, hasRawHtml: hasRawHtml } = convertMdastToHast(mdastParser(block.text));
      markdown = hasRawHtml ? rawHtmlRehypeProcessor.runSync(hast) : hast;
      (0, unistUtilVisit.visit)(markdown, "element", (node) => {
        if (node.tagName === "agent-embed") {
          var embedSrc = String(node.properties?.src ?? "").trim();
          if (embedSrc) {
            embedSrcs.push(embedSrc);
          }
        } else if (node.tagName === "code" && node.children.every((item) => item.type === "text")) {
          var language = node.properties?.className;
          language = Array.isArray(language)
            ? language.join(" ")
            : typeof language === "string"
              ? language
              : "";
          language = extractLanguageFromClassName(language);
          node = node.children.map((item) => item.value).join("");
          if (language === "carousel")
            for (embedSrc of node.split(/\x3c!--\s*slide\s*--\x3e/i)) {
              if ((node = embedSrc.trim()))
                collectAgentEmbedSrcs(node, stripFrontmatter, depth + 1, embedSrcs);
            }
          else if (isMarkdownLanguage(language))
            collectAgentEmbedSrcs(node, true, depth + 1, embedSrcs);
        }
      });
    }
  }
}
export function extractAgentEmbedSrcs(markdown) {
  var embedSrcs = [];
  collectAgentEmbedSrcs(markdown, false, 0, embedSrcs);
  return embedSrcs;
}
function useMarkdownMediaExtractor() {
  var {
      transformUrl: transformUrl,
      remarkPlugins: remarkPlugins,
      baseDirUri: baseDirUri,
      latexFeature: latexFeature,
      disableImages: disableImages,
      allowlistedUrls: allowlistedUrls,
      resolveArtifactUrl: resolveArtifactUrl,
      artifactsDir: artifactsDir,
      customUrlSchemes: customUrlSchemes,
      lsIsWindows: lsIsWindows,
    } = useCustomMarkdownContext(),
    codeBlockStringPreprocessor = useFeatureManager().get("codeBlockStringPreprocessor"),
    imageEnv = useMarkdownImageEnv({
      disableImages: disableImages,
      allowlistedUrls: allowlistedUrls,
      resolveArtifactUrl: resolveArtifactUrl,
      baseDirUri: baseDirUri,
      artifactsDir: artifactsDir,
      customUrlSchemes: customUrlSchemes,
      lsIsWindows: lsIsWindows,
    });
  return React.useMemo(
    () =>
      createMarkdownMediaCollector({
        remarkPlugins: remarkPlugins,
        transformUrl: transformUrl,
        latexFeature: latexFeature,
        codeBlockStringPreprocessor: codeBlockStringPreprocessor,
        imageEnv: imageEnv,
        widenNestedCodeFences: widenNestedCodeFences,
        runRawHtmlPipeline: runRawHtmlPipeline,
      }),
    [remarkPlugins, transformUrl, latexFeature, codeBlockStringPreprocessor, imageEnv]
  );
}
function normalizeTableCellTextAlign(style) {
  if (style?.textAlign === "right")
    return {
      ...style,
      textAlign: "end",
    };
  if (style?.textAlign !== "left") return style;
  var { textAlign: textAlign, ...restStyle } = style;
  return Object.keys(restStyle).length > 0 ? restStyle : undefined;
}
function hasRawHtmlOrFootnoteSyntax(text) {
  return text.includes("<") || text.includes("[^");
}
function areHeadingSlugsEqual(headingSlugs, headingSlugs2) {
  return (
    headingSlugs === headingSlugs2 ||
    (headingSlugs.length === headingSlugs2.length &&
      headingSlugs.every(
        (item, index) =>
          item.base === headingSlugs2[index].base && item.slug === headingSlugs2[index].slug
      ))
  );
}
export function NuxToastBanner({
  nuxToast: nuxToast,
  tokenizationService: tokenizationService,
  onHeightChange: onHeightChange,
}) {
  var nux = nuxToast.nux,
    logEvent = nuxToast.logEvent,
    dismissNux = nuxToast.dismissNux;
  nuxToast = nuxToast.openNuxCustomUri;
  var cascadeNuxActions = useCascadeNuxActions(nux),
    ref = React.useRef(null);
  React.useEffect(() => {
    var element = ref.current;
    if (element) {
      var resizeObserver = new ResizeObserver(() => {
        onHeightChange(element.getBoundingClientRect().height);
      });
      resizeObserver.observe(element);
      return () => {
        resizeObserver.disconnect();
        onHeightChange(0);
      };
    }
  }, [onHeightChange]);
  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      className={joinClassNames(
        "z-[7000]",
        "fixed bottom-3 right-3 left-3 sm:left-auto sm:w-full max-w-sm ml-auto",
        "bg-card text-foreground rounded-xl border border-border shadow-lg overflow-hidden"
      )}
    >
      <NuxCard
        nux={nux}
        logEvent={logEvent}
        handleDismissNux={dismissNux}
        primaryCtaText={cascadeNuxActions.primaryCtaText}
        onPrimaryClick={cascadeNuxActions.onPrimaryClick}
        secondaryCtaText={cascadeNuxActions.secondaryCtaText}
        onSecondaryClick={cascadeNuxActions.onSecondaryClick}
        bodyContent={
          nux.body ? (
            <CustomMarkdown
              markdown={nux.body}
              openUri={nuxToast}
              tokenizationService={tokenizationService}
              customUrlSchemes={customUrlSchemes}
            />
          ) : undefined
        }
      />
    </div>
  );
}
export function useToastPauseController({
  viewportRef: viewportRef,
  toastManagerRef: toastManagerRef,
  viewModelsRef: viewModelsRef,
  hasActiveToasts: hasActiveToasts,
}) {
  var ref = React.useRef(new Map()),
    ref2 = React.useRef(new Set()),
    [hasPausedToasts, setHasPausedToasts] = React.useState(false),
    ref3 = React.useRef(false),
    ref4 = React.useRef(null),
    ref5 = React.useRef(null),
    ref6 = React.useRef(null),
    ref7 = React.useRef(null),
    ref8 = React.useRef(false),
    ref9 = React.useRef(false),
    hadFocusBeforePointerRef = React.useRef(null),
    inputModalityRef = React.useRef("pointer"),
    keyRef = React.useRef(null),
    syncHasPausedToasts = React.useCallback(() => {
      var nextHasPaused = ref2.current.size > 0;
      setHasPausedToasts((prev) => (prev === nextHasPaused ? prev : nextHasPaused));
    }, []),
    isPointerOverViewport = React.useCallback((viewport) => {
      var isHovered;
      if (!(isHovered = viewport.matches(":hover")))
        if ((isHovered = ref7.current)) {
          var rect = viewport.getBoundingClientRect();
          if (
            rect.width > 0 &&
            rect.height > 0 &&
            isHovered.x > rect.left &&
            isHovered.x < rect.right &&
            isHovered.y > rect.top &&
            isHovered.y < rect.bottom
          )
            isHovered = true;
          else {
            var toastElements = viewport.querySelectorAll(
              '[data-testid="toast-notification"], [data-open]'
            );
            viewport = Infinity;
            rect = -Infinity;
            var minTop = Infinity,
              maxBottom = -Infinity;
            for (let toastElement of toastElements) {
              toastElements = toastElement.getBoundingClientRect();
              if (toastElements.width > 0 && toastElements.height > 0) {
                viewport = Math.min(viewport, toastElements.left);
                rect = Math.max(rect, toastElements.right);
                minTop = Math.min(minTop, toastElements.top);
                maxBottom = Math.max(maxBottom, toastElements.bottom);
              }
            }
            isHovered =
              viewport < rect &&
              minTop < maxBottom &&
              isHovered.x > viewport &&
              isHovered.x < rect &&
              isHovered.y > minTop &&
              isHovered.y < maxBottom;
          }
        } else isHovered = false;
      return isHovered;
    }, []),
    suppressFocusBriefly = React.useCallback(() => {
      ref3.current = true;
      if (ref4.current !== null) {
        clearTimeout(ref4.current);
        ref4.current = null;
      }
      if (ref5.current !== null) {
        cancelAnimationFrame(ref5.current);
        ref5.current = null;
      }
      ref5.current = requestAnimationFrame(() => {
        ref5.current = null;
        ref4.current = setTimeout(() => {
          ref4.current = null;
          if (ref2.current.size === 0) {
            ref3.current = false;
          }
        }, 0);
      });
    }, []),
    resumeToastViewport = React.useCallback(
      (preserveFocus = false) => {
        if (!(ref2.current.size > 0)) {
          if (!preserveFocus) {
            suppressFocusBriefly();
          }
          var viewport = viewportRef.current;
          if (viewport) {
            var clearViewportFocusAndHover = (viewport) => {
                var wasSuppressingFocus = ref3.current;
                ref3.current = true;
                var activeElement = document.activeElement;
                if (
                  activeElement instanceof HTMLElement &&
                  viewport.contains(activeElement) &&
                  activeElement !== viewport
                ) {
                  activeElement.blur();
                } else {
                  if (
                    document.hasFocus() &&
                    (activeElement === null ||
                      activeElement === document.body ||
                      activeElement === document.documentElement ||
                      activeElement === viewport ||
                      (activeElement instanceof Element &&
                        activeElement.closest(
                          '[data-testid="context-menu-popup"], [role="menu"]'
                        ) !== null))
                  ) {
                    activeElement = viewport.querySelector("a, button, [tabindex]") ?? viewport;
                    activeElement.focus({
                      preventScroll: true,
                    });
                    activeElement.blur();
                  }
                }
                viewport.dispatchEvent(
                  new FocusEvent("focusout", {
                    bubbles: true,
                    cancelable: true,
                    relatedTarget: document.body,
                  })
                );
                viewport.dispatchEvent(
                  new MouseEvent("mouseout", {
                    bubbles: true,
                    cancelable: true,
                    relatedTarget: document.body,
                  })
                );
                if (!wasSuppressingFocus) {
                  ref3.current = false;
                }
              },
              isInitiallyHovered = isPointerOverViewport(viewport);
            if (preserveFocus || isInitiallyHovered) {
              if (
                preserveFocus &&
                document.activeElement instanceof HTMLElement &&
                viewport.contains(document.activeElement) &&
                document.activeElement !== viewport
              ) {
                document.activeElement.blur();
              }
              viewport.dispatchEvent(
                new FocusEvent("focusout", {
                  bubbles: true,
                  cancelable: true,
                  relatedTarget: document.body,
                })
              );
              if (isInitiallyHovered) {
                viewport.dispatchEvent(
                  new MouseEvent("mouseover", {
                    bubbles: true,
                    cancelable: true,
                  })
                );
              } else {
                viewport.dispatchEvent(
                  new MouseEvent("mouseout", {
                    bubbles: true,
                    cancelable: true,
                    relatedTarget: document.body,
                  })
                );
              }
            } else {
              clearViewportFocusAndHover(viewport);
            }
            queueMicrotask(() => {
              queueMicrotask(() => {
                var viewport = viewportRef.current;
                if (viewport && !(ref2.current.size > 0)) {
                  var isHovered = isPointerOverViewport(viewport),
                    activeElement = document.activeElement,
                    hasChildFocus =
                      activeElement instanceof HTMLElement &&
                      viewport.contains(activeElement) &&
                      activeElement !== viewport;
                  if (preserveFocus) {
                    if (hasChildFocus && !viewport.hasAttribute("data-expanded")) {
                      activeElement.dispatchEvent(
                        new FocusEvent("focusin", {
                          bubbles: true,
                          cancelable: true,
                        })
                      );
                    }
                  } else {
                    if (isHovered) {
                      if (hasChildFocus) {
                        isHovered = ref3.current;
                        ref3.current = true;
                        activeElement.blur();
                        viewport.dispatchEvent(
                          new FocusEvent("focusout", {
                            bubbles: true,
                            cancelable: true,
                            relatedTarget: document.body,
                          })
                        );
                        if (!isHovered) {
                          ref3.current = false;
                        }
                      }
                      if (!viewport.hasAttribute("data-expanded")) {
                        viewport.dispatchEvent(
                          new MouseEvent("mouseover", {
                            bubbles: true,
                            cancelable: true,
                          })
                        );
                      }
                    } else {
                      if (hasChildFocus || viewport.hasAttribute("data-expanded")) {
                        clearViewportFocusAndHover(viewport);
                      }
                    }
                  }
                }
              });
            });
            if (ref6.current !== null) {
              clearTimeout(ref6.current);
            }
            ref6.current = setTimeout(() => {
              ref6.current = null;
              var viewport = viewportRef.current;
              if (viewport && !(ref2.current.size > 0)) {
                var isHovered = isPointerOverViewport(viewport),
                  activeElement = document.activeElement,
                  hasChildFocus =
                    activeElement instanceof HTMLElement &&
                    viewport.contains(activeElement) &&
                    activeElement !== viewport;
                if (preserveFocus || isHovered) {
                  if (!preserveFocus && hasChildFocus) {
                    hasChildFocus = ref3.current;
                    ref3.current = true;
                    activeElement.blur();
                    viewport.dispatchEvent(
                      new FocusEvent("focusout", {
                        bubbles: true,
                        cancelable: true,
                        relatedTarget: document.body,
                      })
                    );
                    if (!hasChildFocus) {
                      ref3.current = false;
                    }
                  }
                  if (isHovered && !viewport.hasAttribute("data-expanded")) {
                    viewport.dispatchEvent(
                      new MouseEvent("mouseover", {
                        bubbles: true,
                        cancelable: true,
                      })
                    );
                  }
                } else {
                  if (hasChildFocus || viewport.hasAttribute("data-expanded")) {
                    clearViewportFocusAndHover(viewport);
                  }
                }
              }
            }, 0);
          }
        }
      },
      [suppressFocusBriefly, isPointerOverViewport, viewportRef]
    ),
    shouldTrackInteraction = hasActiveToasts || hasPausedToasts;
  React.useEffect(() => {
    if (shouldTrackInteraction) {
      var handleKeyDown = (event) => {
          hadFocusBeforePointerRef.current = null;
          inputModalityRef.current = "keyboard";
          keyRef.current = event.key;
          if (event.key === "Tab") {
            ref3.current = false;
            if (ref4.current !== null) {
              clearTimeout(ref4.current);
              ref4.current = null;
            }
            if (ref5.current !== null) {
              cancelAnimationFrame(ref5.current);
              ref5.current = null;
            }
          }
        },
        handlePointerMove = (event) => {
          if (event.clientX !== 0 || event.clientY !== 0) {
            if (ref2.current.size > 0) ref8.current = true;
            ref7.current = {
              x: event.clientX,
              y: event.clientY,
            };
          }
        },
        handlePointerInteraction = (event) => {
          if (
            event.type === "pointerdown" ||
            (event.type === "mousedown" && hadFocusBeforePointerRef.current === null)
          ) {
            let activeElement = document.activeElement;
            hadFocusBeforePointerRef.current = !!(
              activeElement instanceof HTMLElement &&
              viewportRef.current?.contains(activeElement) &&
              activeElement !== viewportRef.current
            );
          } else if (event.type === "click") hadFocusBeforePointerRef.current = null;
          inputModalityRef.current = "pointer";
          keyRef.current = null;
          if (event.clientX !== 0 || event.clientY !== 0)
            ref7.current = {
              x: event.clientX,
              y: event.clientY,
            };
        },
        handleMouseOut = (event) => {
          var relatedTarget = event.relatedTarget;
          if (relatedTarget) {
            var viewport = viewportRef.current;
            viewport =
              viewport != null && relatedTarget instanceof Node && viewport.contains(relatedTarget);
            relatedTarget =
              relatedTarget instanceof Element &&
              !!relatedTarget.closest('[data-testid="context-menu-popup"], [role="menu"]');
            if (!(viewport || relatedTarget)) {
              if (ref2.current.size > 0 && (event.clientX !== 0 || event.clientY !== 0)) {
                ref8.current = true;
              }
              ref7.current =
                event.clientX !== 0 || event.clientY !== 0
                  ? {
                      x: event.clientX,
                      y: event.clientY,
                    }
                  : null;
            }
          } else {
            ref7.current = null;
            if (ref2.current.size === 0 && viewportRef.current?.hasAttribute("data-expanded")) {
              event = document.activeElement;
              if (!(
                event instanceof HTMLElement &&
                viewportRef.current.contains(event) &&
                event !== viewportRef.current
              ))
                resumeToastViewport();
            }
          }
        };
      window.addEventListener("keydown", handleKeyDown, {
        capture: true,
      });
      window.addEventListener("pointermove", handlePointerMove, {
        capture: true,
      });
      window.addEventListener("mousemove", handlePointerMove, {
        capture: true,
      });
      window.addEventListener("pointerdown", handlePointerInteraction, {
        capture: true,
      });
      window.addEventListener("mousedown", handlePointerInteraction, {
        capture: true,
      });
      window.addEventListener("contextmenu", handlePointerInteraction, {
        capture: true,
      });
      window.addEventListener("click", handlePointerInteraction, {
        capture: true,
      });
      window.addEventListener("mouseout", handleMouseOut, {
        capture: true,
      });
      return () => {
        window.removeEventListener("keydown", handleKeyDown, {
          capture: true,
        });
        window.removeEventListener("pointermove", handlePointerMove, {
          capture: true,
        });
        window.removeEventListener("mousemove", handlePointerMove, {
          capture: true,
        });
        window.removeEventListener("pointerdown", handlePointerInteraction, {
          capture: true,
        });
        window.removeEventListener("mousedown", handlePointerInteraction, {
          capture: true,
        });
        window.removeEventListener("contextmenu", handlePointerInteraction, {
          capture: true,
        });
        window.removeEventListener("click", handlePointerInteraction, {
          capture: true,
        });
        window.removeEventListener("mouseout", handleMouseOut, {
          capture: true,
        });
        if (ref4.current !== null) {
          clearTimeout(ref4.current);
          ref4.current = null;
        }
        if (ref5.current !== null) {
          cancelAnimationFrame(ref5.current);
          ref5.current = null;
        }
        if (ref6.current !== null) {
          clearTimeout(ref6.current);
          ref6.current = null;
        }
      };
    }
  }, [shouldTrackInteraction, resumeToastViewport, viewportRef]);
  var releasePausedToast = React.useCallback(
    (toastId, preserveFocus = false) => {
      if ((toastId = ref2.current.delete(toastId))) {
        syncHasPausedToasts();
        if (ref2.current.size === 0) resumeToastViewport(preserveFocus);
      }
      return toastId;
    },
    [resumeToastViewport, syncHasPausedToasts]
  );
  hasActiveToasts = React.useCallback((toastId) => {
    ref.current.delete(toastId);
  }, []);
  var isToastPaused = React.useCallback((toastId) => ref2.current.has(toastId), []),
    handleToastNestedOverlayOpenChange = React.useCallback(
      (toastId, open) => {
        var overlayCounts = ref.current,
          prevCount = overlayCounts.get(toastId) ?? 0,
          nextCount = open ? prevCount + 1 : Math.max(0, prevCount - 1);
        if (nextCount === 0) {
          overlayCounts.delete(toastId);
        } else {
          overlayCounts.set(toastId, nextCount);
        }
        overlayCounts = toastManagerRef.current;
        var toastModel = overlayCounts?.toasts.find((toast) => toast.id === toastId);
        if (toastModel && toastModel.transitionStatus !== "ending") {
          toastModel =
            viewModelsRef.current?.find((item) => item.id === toastId) ??
            toastModel.data?.viewModel;
          if (toastModel) {
            if (prevCount === 0 && nextCount > 0) {
              open = document.activeElement;
              open =
                hadFocusBeforePointerRef.current ??
                !!(
                  open instanceof HTMLElement &&
                  viewportRef.current?.contains(open) &&
                  open !== viewportRef.current
                );
              hadFocusBeforePointerRef.current = null;
              ref9.current = inputModalityRef.current === "keyboard" || open;
              ref8.current = false;
              ref3.current = false;
              if (ref4.current !== null) {
                clearTimeout(ref4.current);
                ref4.current = null;
              }
              if (ref5.current !== null) {
                cancelAnimationFrame(ref5.current);
                ref5.current = null;
              }
              ref2.current.add(toastId);
              syncHasPausedToasts();
              viewportRef.current?.dispatchEvent(
                new MouseEvent("mouseover", {
                  bubbles: true,
                  cancelable: true,
                })
              );
              if (toastModel.timeout > 0) {
                overlayCounts?.update(toastId, {
                  timeout: 0,
                });
              }
            } else {
              if (prevCount > 0 && nextCount === 0) {
                if (ref2.current.has(toastId) && toastModel.timeout > 0) {
                  overlayCounts?.update(toastId, {
                    timeout: toastModel.timeout,
                  });
                }
                overlayCounts = viewportRef.current;
                overlayCounts =
                  ref8.current && overlayCounts != null && !isPointerOverViewport(overlayCounts);
                ref8.current = false;
                releasePausedToast(
                  toastId,
                  ref9.current &&
                    inputModalityRef.current === "keyboard" &&
                    keyRef.current === "Escape" &&
                    !overlayCounts
                );
              }
            }
          } else {
            if (!open) {
              releasePausedToast(toastId);
            }
          }
        } else {
          releasePausedToast(toastId);
        }
      },
      [
        isPointerOverViewport,
        releasePausedToast,
        syncHasPausedToasts,
        toastManagerRef,
        viewModelsRef,
        viewportRef,
      ]
    ),
    viewportEventHandlers = React.useMemo(
      () => ({
        onKeyDown: (event) => {
          if (event.key === "Tab" && ref2.current.size === 0) {
            ref3.current = false;
          }
        },
        onMouseLeave: (event) => {
          if (ref2.current.size > 0) {
            event.preventBaseUIHandler?.();
          }
        },
        onBlur: (event) => {
          if (ref2.current.size > 0) {
            event.preventBaseUIHandler?.();
          }
        },
        onFocus: (event) => {
          var isCollapsedToastFocus =
            !viewportRef.current?.hasAttribute("data-expanded") &&
            event.target?.getAttribute?.("data-testid") === "toast-notification";
          if (ref2.current.size > 0 || ref3.current || isCollapsedToastFocus) {
            event.preventBaseUIHandler?.();
            if (
              ref3.current &&
              ref2.current.size === 0 &&
              event.target instanceof HTMLElement &&
              viewportRef.current?.contains(event.target) &&
              event.target !== viewportRef.current
            ) {
              event.target.blur();
              viewportRef.current.dispatchEvent(
                new FocusEvent("focusout", {
                  bubbles: true,
                  cancelable: true,
                  relatedTarget: document.body,
                })
              );
            }
          }
        },
      }),
      [viewportRef]
    );
  return {
    releasePausedToast: releasePausedToast,
    clearNestedOverlayCount: hasActiveToasts,
    isToastPaused: isToastPaused,
    handleToastNestedOverlayOpenChange: handleToastNestedOverlayOpenChange,
    viewportEventHandlers: viewportEventHandlers,
  };
}
function isCompactedAtStepIndex(entry, stepIndex) {
  return entry?.compactedAtStepIndices?.includes(stepIndex) ?? false;
}
function splitWhitespaceTokens(text) {
  return text.split(/(\s+)/).filter((item) => item.length > 0);
}
function splitCommonTokenAffixes(segments, text) {
  segments = splitWhitespaceTokens(segments);
  text = splitWhitespaceTokens(text);
  for (
    var prefixCount = 0;
    prefixCount < segments.length &&
    prefixCount < text.length &&
    segments[prefixCount] === text[prefixCount];
  )
    prefixCount++;
  for (
    var suffixCount = 0;
    suffixCount < segments.length - prefixCount &&
    suffixCount < text.length - prefixCount &&
    segments[segments.length - 1 - suffixCount] === text[text.length - 1 - suffixCount];
  )
    suffixCount++;
  return {
    prefix: segments.slice(0, prefixCount).join(""),
    from: segments.slice(prefixCount, segments.length - suffixCount).join(""),
    to: text.slice(prefixCount, text.length - suffixCount).join(""),
    suffix: text.slice(text.length - suffixCount).join(""),
  };
}
function buildDigitRollTransitions(fromParts, motion) {
  fromParts = fromParts.split(/(\d+)/);
  var toParts = motion.split(/(\d+)/);
  if (
    fromParts.length !== toParts.length ||
    fromParts.length < 3 ||
    fromParts.some((item, index) => index % 2 === 0 && item !== toParts[index])
  )
    return null;
  motion = fromParts.findIndex((item, index) => index % 2 === 1 && item !== toParts[index]);
  motion = Number(toParts[motion]) > Number(fromParts[motion]) ? "down" : "up";
  var transitions = [];
  for (let partIndex = 0; partIndex < fromParts.length; partIndex++) {
    if (partIndex % 2 === 0 || fromParts[partIndex] === toParts[partIndex]) {
      if (fromParts[partIndex]) {
        transitions.push(fromParts[partIndex]);
      }
      continue;
    }
    let maxDigits = Math.max(fromParts[partIndex].length, toParts[partIndex].length),
      paddedFrom = fromParts[partIndex].padStart(maxDigits, " "),
      paddedTo = toParts[partIndex].padStart(maxDigits, " ");
    for (let digitIndex = 0; digitIndex < maxDigits; digitIndex++) {
      let from = paddedFrom[digitIndex].trim(),
        to = paddedTo[digitIndex].trim();
      if (from === to) {
        transitions.push(to);
      } else {
        transitions.push({
          from: from,
          to: to,
          motion: motion,
          delayMs: (maxDigits - 1 - digitIndex) * 35,
        });
      }
    }
  }
  return transitions;
}
function buildMiddleTextTransitions(from, to) {
  var fromTokens = splitWhitespaceTokens(from),
    toTokens = splitWhitespaceTokens(to);
  if (fromTokens.length !== toTokens.length)
    return [
      {
        from: from,
        to: to,
        motion: "blur",
        delayMs: 0,
      },
    ];
  from = [];
  for (to = 0; to < fromTokens.length; to++) {
    if (fromTokens[to] === toTokens[to]) {
      from.push(fromTokens[to]);
      continue;
    }
    var digitTransitions = buildDigitRollTransitions(fromTokens[to], toTokens[to]);
    if (digitTransitions) from.push(...digitTransitions);
    else {
      digitTransitions = {
        from: fromTokens[to],
        to: toTokens[to],
        motion: "blur",
        delayMs: 0,
      };
      let lastItem = from[from.length - 1],
        secondLastItem = from[from.length - 2];
      if (typeof lastItem === "object" && lastItem.motion === "blur") {
        lastItem.from += digitTransitions.from;
        lastItem.to += digitTransitions.to;
      } else {
        if (
          typeof lastItem !== "string" ||
          lastItem.trim() ||
          typeof secondLastItem !== "object" ||
          secondLastItem.motion !== "blur"
        ) {
          from.push(digitTransitions);
        } else {
          from.pop();
          secondLastItem.from += lastItem + digitTransitions.from;
          secondLastItem.to += lastItem + digitTransitions.to;
        }
      }
    }
  }
  return from;
}
function computeTextTransitionSegments(segments, text) {
  segments = splitCommonTokenAffixes(segments, text);
  return [
    segments.prefix,
    ...buildMiddleTextTransitions(segments.from, segments.to),
    segments.suffix,
  ].filter((item) => item !== "");
}
function useTextTransitionsEnabled() {
  return useFeatureManager().get("conversationView")?.textTransitionsEnabled === true;
}
function ToolStepTitle({
  prefix: prefix,
  content: content,
  progressMessage: progressMessage,
  customTitle: customTitle,
  tooltipText: tooltipText,
}) {
  if (customTitle)
    return (
      <div
        className={
          "flex flex-row items-center gap-1 overflow-hidden whitespace-nowrap text-muted-foreground [&_.text-foreground]:text-muted-foreground"
        }
      >
        {typeof customTitle === "string" ? (
          <span className="truncate">{customTitle}</span>
        ) : (
          customTitle
        )}
      </div>
    );
  customTitle = typeof content === "string";
  return (
    <div className="flex flex-row items-center gap-1 overflow-hidden whitespace-nowrap text-muted-foreground">
      {prefix && (
        <span className="text-muted-foreground">
          {typeof prefix === "string" ? <TransitionText text={prefix} /> : prefix}
        </span>
      )}
      <span
        className={joinClassNames(
          customTitle ? "truncate" : "inline-flex",
          "text-muted-foreground",
          "[&_.text-foreground]:text-muted-foreground"
        )}
        title={tooltipText ?? (customTitle ? content : undefined)}
      >
        {customTitle ? <TransitionText text={content} /> : content}
      </span>
      {progressMessage && (
        <>
          <span className="text-muted-foreground">{"\u2014"}</span>
          <span className="truncate text-muted-foreground text-sm">{progressMessage}</span>
        </>
      )}
    </div>
  );
}
function useComputerPermissions(host, { poll = true, pollMs = 1e3 } = {}) {
  var [state, setState] = React.useState({
      host: host,
      ...INITIAL_PERMS_STATE,
    }),
    currentState = state;
  if (state.host !== host) {
    currentState = {
      host: host,
      ...INITIAL_PERMS_STATE,
    };
    setState(currentState);
  }
  var isInitialized = currentState.perms !== null || currentState.unavailable,
    unavailable =
      currentState.unavailable ||
      (currentState.perms !== null && getComputerPermissionStatus(currentState.perms).allReady);
  React.useEffect(() => {
    if (host && !unavailable && (!isInitialized || poll)) {
      var isActive = true,
        isFetching = false,
        updateForHost = (updater) => {
          if (isActive) {
            setState((prev) => (prev.host === host ? updater(prev) : prev));
          }
        },
        fetchPermissions = () => {
          if (!isFetching) {
            isFetching = true;
            host
              .getPermissions()
              .then((perms2) => {
                updateForHost((prevState) => {
                  var perms = prevState.perms;
                  return (
                    perms && perms2
                      ? perms.accessibility === perms2.accessibility &&
                        perms.screenRecording === perms2.screenRecording &&
                        perms.screenRecordingNeedsRelaunch === perms2.screenRecordingNeedsRelaunch
                      : perms === perms2
                  )
                    ? prevState
                    : {
                        ...prevState,
                        perms: perms2,
                      };
                });
              })
              .catch(() => {
                updateForHost((prevState) =>
                  prevState.unavailable
                    ? prevState
                    : {
                        ...prevState,
                        unavailable: true,
                      }
                );
              })
              .finally(() => {
                isFetching = false;
              });
          }
        };
      if (!isInitialized) {
        fetchPermissions();
      }
      var intervalId = poll ? setInterval(fetchPermissions, pollMs) : undefined;
      return () => {
        isActive = false;
        if (intervalId !== undefined) {
          clearInterval(intervalId);
        }
      };
    }
  }, [host, unavailable, isInitialized, poll, pollMs]);
  return {
    perms: currentState.perms,
    unavailable: currentState.unavailable,
  };
}
function ComputerPermissionRow({
  pane: pane,
  label: label,
  state: state,
  longOpen: longOpen,
  onOpen: onOpen,
}) {
  var paneLabel = PERMISSION_PANE_LABELS[pane];
  longOpen =
    state === "granted"
      ? undefined
      : state === "missing"
        ? {
            text: longOpen ? "Open System Settings \u2197" : "Open \u2197",
            aria: `Open ${paneLabel} settings`,
          }
        : state === "waiting"
          ? {
              text: "Reopen \u2197",
              aria: `Reopen ${paneLabel} settings`,
            }
          : {
              text: "Settings \u2197",
              aria: `${paneLabel} settings`,
            };
  return (
    <div
      data-testid={`computer-permissions-row-${pane}`}
      className="flex items-center justify-between gap-2 rounded-lg border bg-background p-2 text-xs"
    >
      <div className="flex min-w-0 items-center gap-1.5">
        <span className="truncate font-medium">{label}</span>
        <span
          data-testid={`computer-permissions-badge-${pane}`}
          data-state={state}
          className={`rounded px-1.5 py-0.5 font-medium ${PERMISSION_BADGE_CLASSES[state]}`}
        >
          {PERMISSION_STATE_LABELS[state]}
        </span>
      </div>
      {longOpen && onOpen && (
        <Button
          size="xs"
          variant="outline"
          className="shrink-0"
          aria-label={longOpen.aria}
          data-testid={`computer-permissions-open-${pane}`}
          onClick={() => {
            onOpen(pane);
          }}
        >
          {longOpen.text}
        </Button>
      )}
    </div>
  );
}
function capitalizeFirstChar(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function pickWaitingPermissionPane(paneStates, last) {
  var waitingPanes = ["accessibility", "screenRecording"].filter(
    (item) => paneStates[item] === "waiting"
  );
  return last && waitingPanes.includes(last) ? last : waitingPanes[0];
}
function renderPermissionGuidance(paneStates, activeGuide, appName, isStale) {
  if (activeGuide) {
    appName = activeGuide.appName || appName;
    return (
      <>
        {activeGuide.guide === "shown" ? (
          <>
            {"In System Settings, turn on "}
            <strong>{appName}</strong>
            {". If it isn't in the list, drag it in from the small window next to System Settings."}
          </>
        ) : (
          <>
            {"In System Settings, click "}
            <strong>+</strong>
            {", choose"} <strong>{appName}</strong>, then turn it on.
          </>
        )}
        {isStale && (
          <>
            {" "}
            {"Already on? Select "}
            <strong>{appName}</strong>
            {", click "}
            <strong>{"\u2013"}</strong>
            {", then"}{" "}
            {activeGuide.guide === "shown" ? (
              "drag it back in from the small window."
            ) : (
              <>
                {"click "}
                <strong>+</strong>
                {" and add it again."}
              </>
            )}
          </>
        )}
      </>
    );
  }
  activeGuide = ["accessibility", "screenRecording"].filter(
    (item) => paneStates[item] === "missing"
  );
  activeGuide = activeGuide.length === 1 ? PERMISSION_PANE_LABELS[activeGuide[0]] : "both";
  return `${capitalizeFirstChar(appName)} needs ${activeGuide} to use your computer.`;
}
function ComputerPermissionsCard({
  host: host,
  perms: perms,
  onContinue: onContinue,
  staleWaitMs = 1e4,
}) {
  var recordError = useRecordError(),
    [continueState, setContinueState] = React.useState({
      host: host,
      state: "ready",
    }),
    [guideState, setGuideState] = React.useState({
      host: host,
      guides: {},
    }),
    state = continueState.state;
  if (continueState.host !== host) {
    state = "ready";
    setContinueState({
      host: host,
      state: state,
    });
  }
  var guides = guideState.host === host ? guideState.guides : {};
  if (guideState.host !== host) {
    setGuideState({
      host: host,
      guides: {},
    });
  }
  var ref = React.useRef(null);
  React.useEffect(() => {
    ref.current = host;
    return () => {
      ref.current = null;
    };
  }, [host]);
  var hasShownGuide = Object.values(guides).some((item) => item?.guide === "shown");
  React.useEffect(() => {
    if (hasShownGuide)
      return () => {
        host.closePermissionGuide?.().catch(() => {});
      };
  }, [host, hasShownGuide]);
  perms = getComputerPermissionStatus(perms);
  var paneStates = {
      accessibility:
        perms.accessibility === "missing" && guides.accessibility ? "waiting" : perms.accessibility,
      screenRecording:
        perms.screenRecording === "missing" && guides.screenRecording
          ? "waiting"
          : perms.screenRecording,
    },
    openPermissionSettings = host.openPermissionSettings,
    handleOpen = openPermissionSettings
      ? (last) => {
          openPermissionSettings
            .call(host, last)
            .then((result) => {
              var permissionGuideResult = parsePermissionGuideResult(result);
              if (ref.current !== host) {
                if (permissionGuideResult.guide === "shown")
                  host.closePermissionGuide?.().catch(() => {});
              } else {
                var now = Date.now();
                setGuideState((prevGuideState) =>
                  prevGuideState.host === host
                    ? {
                        host: host,
                        guides: {
                          ...prevGuideState.guides,
                          [last]: {
                            ...permissionGuideResult,
                            since: prevGuideState.guides[last]?.since ?? now,
                          },
                        },
                        last: last,
                      }
                    : prevGuideState
                );
              }
            })
            .catch((error) => {
              recordError(uiErrorIds.COMPUTER_PERMISSION_SETTINGS_OPEN_FAILED, error);
            });
        }
      : undefined,
    waitingGuide = pickWaitingPermissionPane(paneStates, guideState.last);
  waitingGuide = waitingGuide ? guides[waitingGuide] : undefined;
  guides =
    (guideState.last ? guides[guideState.last] : undefined)?.appName ||
    host.appName?.trim() ||
    "the app";
  var since = waitingGuide?.since,
    [staleSince, setStaleSince] = React.useState(null);
  React.useEffect(() => {
    if (since !== undefined) {
      var timeoutId = setTimeout(
        () => {
          setStaleSince(since);
        },
        Math.max(0, since + staleWaitMs - Date.now())
      );
      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [since, staleWaitMs]);
  var isStale = since !== undefined && staleSince === since,
    firstMissingPane = ["accessibility", "screenRecording"].find(
      (item) => paneStates[item] === "missing"
    ),
    relaunchApp = host.relaunchApp,
    needsRelaunch = perms.screenRecording === "relaunch" && perms.accessibility === "granted",
    handleClick = () => {
      if (onContinue && state === "ready") {
        setContinueState({
          host: host,
          state: "sending",
        });
        onContinue()
          .catch(() => false)
          .then((result) => {
            setContinueState((prevContinueState) =>
              prevContinueState.host === host
                ? {
                    host: host,
                    state: result ? "sent" : "ready",
                  }
                : prevContinueState
            );
          });
      }
    };
  return (
    <div
      data-testid="computer-permissions-card"
      className="flex flex-col gap-2 rounded-xl border bg-card p-2.5 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold">
          {perms.allReady ? "macOS Permissions Ready" : "Enable macOS Permissions"}
        </span>
        <span
          data-testid="computer-permissions-count"
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${perms.allReady ? "bg-success/15 text-success" : "bg-secondary"}`}
        >
          {perms.readyCount}/2
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        <ComputerPermissionRow
          pane="accessibility"
          label="1. Accessibility"
          state={paneStates.accessibility}
          longOpen={firstMissingPane === "accessibility"}
          onOpen={handleOpen}
        />
        <ComputerPermissionRow
          pane="screenRecording"
          label="2. Screen Recording"
          state={paneStates.screenRecording}
          longOpen={firstMissingPane === "screenRecording"}
          onOpen={handleOpen}
        />
      </div>
      <div
        className={
          needsRelaunch
            ? "flex items-center justify-between gap-2 rounded-lg border border-warning/40 bg-warning/10 p-2 text-xs"
            : "flex items-center justify-between gap-2 pt-1 text-xs"
        }
      >
        <span
          role="status"
          aria-live="polite"
          className={
            needsRelaunch
              ? undefined
              : perms.allReady
                ? "font-medium text-success"
                : "text-muted-foreground"
          }
        >
          {needsRelaunch
            ? `Relaunch ${guides} to finish Screen Recording.`
            : perms.allReady
              ? "\u2713 macOS permissions granted"
              : renderPermissionGuidance(paneStates, waitingGuide, guides, isStale)}
        </span>
        {needsRelaunch && relaunchApp && (
          <Button
            size="xs"
            variant="primary"
            className="shrink-0"
            data-testid="computer-permissions-relaunch"
            onClick={() => {
              relaunchApp.call(host).catch((error) => {
                recordError(uiErrorIds.COMPUTER_APP_RELAUNCH_FAILED, error);
              });
            }}
          >
            {"Relaunch \u21bb"}
          </Button>
        )}
        {!needsRelaunch && perms.allReady && onContinue && (
          <Button
            size="xs"
            variant="primary"
            data-testid="computer-permissions-continue"
            disabled={state !== "ready"}
            onClick={handleClick}
          >
            {"Continue Task \u2192"}
          </Button>
        )}
      </div>
    </div>
  );
}
function selectTrajectorySummary(state, conversationId) {
  state = state?.trajectorySummaries;
  return state?.summaries?.[conversationId] ?? state?.externalSummaries?.[conversationId];
}
function useConditionalStoreSelector(enabled, selector) {
  var store = React.useContext(ReactReduxContext)?.store,
    subscribe = React.useCallback(
      (listener) => (store ? store.subscribe(listener) : () => {}),
      [store]
    ),
    getSnapshot = React.useCallback(
      () => selector(enabled ? store?.getState() : undefined),
      [enabled, store, selector]
    );
  return React.useSyncExternalStore(
    enabled && store ? subscribe : noopReduxSubscribe2,
    getSnapshot
  );
}
function useRootConversationId(conversationId) {
  var selector = React.useCallback(
    (state) =>
      conversationId
        ? resolveRootAncestor(
            conversationId,
            (id) => selectTrajectorySummary(state, id)?.trajectoryMetadata?.parentConversationId
          )
        : undefined,
    [conversationId]
  );
  return useConditionalStoreSelector(!!conversationId, selector);
}
function useIsComputerSubagent(conversationId) {
  var selector = React.useCallback(
    (state) =>
      !!conversationId &&
      selectTrajectorySummary(state, conversationId)?.trajectoryMetadata?.subagentSpec?.typeName ===
        "computer",
    [conversationId]
  );
  return useConditionalStoreSelector(!!conversationId, selector);
}
function findStepIndexInSlice(trajectorySlice, startIndex, stepIndex, step) {
  trajectorySlice = trajectorySlice.stepsInSlice;
  step = step ? trajectorySlice.indexOf(step) : -1;
  return step >= 0 || stepIndex === undefined
    ? step
    : trajectorySlice.findIndex(
        (item, index) =>
          (item.metadata?.sourceTrajectoryStepInfo?.stepIndex ?? startIndex + index) === stepIndex
      );
}
function hasUserInputAfterStepInSlice(trajectorySlice, stepIndex, step) {
  if (!trajectorySlice?.stepsInSlice || (stepIndex === undefined && !step)) return false;
  var { startIndex: startIndex } = normalizeSliceRange(
    trajectorySlice.stepsSlice,
    trajectorySlice.totalStepsLength
  );
  step = findStepIndexInSlice(trajectorySlice, startIndex, stepIndex, step);
  if (step < 0) return stepIndex !== undefined && startIndex > stepIndex;
  if (!sliceContainsLastStep(trajectorySlice)) return true;
  trajectorySlice = trajectorySlice.stepsInSlice;
  for (stepIndex = step + 1; stepIndex < trajectorySlice.length; stepIndex++)
    if (trajectorySlice[stepIndex].step?.case === "userInput") return true;
  return false;
}
function hasUserInputAfterTimestamp(trajectorySlice, afterTimestampMs) {
  return (trajectorySlice?.stepsInSlice ?? []).some((item) => {
    var createdAt = item.metadata?.createdAt;
    return (
      item.step?.case === "userInput" && !!createdAt && timestampMs(createdAt) > afterTimestampMs
    );
  });
}
function useHasUserContinuedAfterStep(enabled, stepIndex, step) {
  var { cascadeContext: cascadeContext } = useCortexStepHandler(),
    agentStateProvider = cascadeContext?.state?.agentStateProvider,
    isActive = enabled && !!agentStateProvider && (stepIndex !== undefined || !!step);
  enabled = useAgentConversationId() || undefined;
  cascadeContext = useRootConversationId(isActive ? enabled : undefined);
  var optionalAgentStateProvider = useOptionalAgentStateProvider(
    isActive && cascadeContext && cascadeContext !== enabled ? cascadeContext : undefined
  );
  enabled = React.useCallback(
    (listener) => {
      var disposables = [agentStateProvider, optionalAgentStateProvider].map((item) =>
        item?.onDidChange(listener)
      );
      return () => {
        for (let disposable of disposables) disposable?.dispose();
      };
    },
    [agentStateProvider, optionalAgentStateProvider]
  );
  cascadeContext = React.useCallback(() => {
    if (!isActive) return false;
    var trajectorySlice = agentStateProvider?.getState()?.trajectorySlice;
    if (hasUserInputAfterStepInSlice(trajectorySlice, stepIndex, step)) return true;
    if (!optionalAgentStateProvider) return false;
    var startIndex = step?.metadata?.createdAt;
    if (!startIndex && trajectorySlice?.stepsInSlice) {
      ({ startIndex: startIndex } = normalizeSliceRange(
        trajectorySlice.stepsSlice,
        trajectorySlice.totalStepsLength
      ));
      startIndex = findStepIndexInSlice(trajectorySlice, startIndex, stepIndex);
      startIndex =
        startIndex >= 0 ? trajectorySlice.stepsInSlice[startIndex].metadata?.createdAt : undefined;
    }
    trajectorySlice = startIndex ? timestampMs(startIndex) : undefined;
    return (
      trajectorySlice !== undefined &&
      hasUserInputAfterTimestamp(
        optionalAgentStateProvider.getState()?.trajectorySlice,
        trajectorySlice
      )
    );
  }, [isActive, agentStateProvider, optionalAgentStateProvider, stepIndex, step]);
  return React.useSyncExternalStore(isActive ? enabled : noopAgentStateSubscribe2, cascadeContext);
}
function useContinueRootConversation() {
  var { sendMessage: sendMessage, stepHandler: stepHandler } = useCortexStepHandler(),
    cascadeId = useRootConversationId(useAgentConversationId() || undefined),
    isViewOnly = stepHandler?.isViewOnlyMode() ?? false,
    continueConversation = React.useCallback(async () => {
      return cascadeId
        ? (
            await sendMessage({
              type: 1,
              source: "mcp",
              cascadeId: cascadeId,
              items: [
                create(codeiumCommonPb.TextOrScopeItemSchema, {
                  chunk: {
                    case: "text",
                    value: "Continue",
                  },
                }),
              ],
              media: [],
            })
          ).status === "sent"
        : false;
    }, [sendMessage, cascadeId]);
  return cascadeId && !isViewOnly ? continueConversation : undefined;
}
function ConnectedComputerPermissionsCard({ host: host, perms: perms, allowContinue = true }) {
  var continueRootConversation = useContinueRootConversation();
  return (
    <ComputerPermissionsCard
      host={host}
      perms={perms}
      onContinue={allowContinue ? continueRootConversation : undefined}
    />
  );
}
function useComputerPermissionsCard(
  current,
  { visible: visible, onResolved: onResolved, stepIndex: stepIndex, step: step, pollMs: pollMs }
) {
  var computerPermissions = useComputerPermissions(current, {
      poll: visible,
      pollMs: pollMs,
    }),
    hasUserContinuedAfterStep = useHasUserContinuedAfterStep(!!current, stepIndex, step),
    ref = React.useRef(null),
    ref2 = React.useRef(onResolved);
  ref2.current = onResolved;
  React.useEffect(() => {
    if (current) {
      if (!(
        computerPermissions.perms === null ||
        computerPermissions.unavailable ||
        ref.current === current ||
        hasUserContinuedAfterStep
      )) {
        ref.current = current;
        ref2.current?.();
      }
    } else {
      ref.current = null;
    }
  }, [current, computerPermissions, hasUserContinuedAfterStep]);
  return current && computerPermissions.perms !== null && !computerPermissions.unavailable ? (
    <ConnectedComputerPermissionsCard
      host={current}
      perms={computerPermissions.perms}
      allowContinue={!hasUserContinuedAfterStep}
    />
  ) : null;
}
function getStepErrorTitle(fileUri) {
  if (fileUri.status === cortexPb.CortexStepStatus.INVALID) return "Invalid tool call";
  switch (fileUri.step.case) {
    case "codeAction":
      return (fileUri = getCodeActionTargetUri(fileUri.step.value)) ? (
        <span className="flex flex-row items-center gap-1">
          Error while editing
          <FileLinkPill fileUri={fileUri} />
        </span>
      ) : (
        "Error editing file"
      );
    case "viewFile":
      return (fileUri = fileUri.step.value.absolutePathUri) ? (
        <span className="flex flex-row items-center gap-1">
          Error while viewing
          <FileLinkPill fileUri={fileUri} />
        </span>
      ) : (
        "Error viewing file"
      );
    case "editNotebook":
      return (fileUri = fileUri.step.value.args?.absolutePathUri) ? (
        <span className="flex flex-row items-center gap-1">
          Error while editing notebook
          <FileLinkPill fileUri={fileUri} />
        </span>
      ) : (
        "Error editing notebook"
      );
    case "readNotebook":
      return (fileUri = fileUri.step.value.args?.absolutePathUri) ? (
        <span className="flex flex-row items-center gap-1">
          Error while reading notebook
          <FileLinkPill fileUri={fileUri} />
        </span>
      ) : (
        "Error reading notebook"
      );
    case "generic":
      var renderInfo = getGenericStepRenderInfo(fileUri);
      let fileUris = extractTitlePartFileUris(renderInfo);
      var titlePrefix = renderInfo?.titlePrefix;
      if (fileUris.length > 0 && titlePrefix)
        return (
          <span className="flex flex-row items-center gap-1">
            {`Error while ${titlePrefix.toLowerCase()}`}
            {fileUris.map((fileUri) => (
              <FileLinkPill key={fileUri} fileUri={fileUri} />
            ))}
          </span>
        );
      if ((renderInfo = formatStepRenderTitle(renderInfo)))
        return titlePrefix
          ? `Error while ${lowercaseSentenceStart(renderInfo)}`
          : `Error while running: ${renderInfo}`;
  }
  if ((titlePrefix = fileUri.metadata?.toolSummary) && titlePrefix.length < 30)
    return `Error while running: ${lowercaseSentenceStart(titlePrefix)}`;
  switch (fileUri.step.case) {
    case "grepSearch":
      return "Error while searching";
    case "find":
      return "Error while searching filesystem";
    case "runCommand":
      return "Error while running command";
    case "mquery":
      return "Error while semantic searching";
    case "listDirectory":
      return "Error while analyzing directory";
    case "searchWeb":
      return "Error while searching the web";
    case "mcpTool":
      return "Error while running MCP tool";
    case "errorMessage":
      return "Error";
    default:
      return (fileUri = fileUri.metadata?.toolCall?.name)
        ? `Error while running ${fileUri}`
        : "Error during tool execution";
  }
}
export function hasCardSurfaceTag(tags) {
  return tags.some((item) => item.startsWith("card_surface:"));
}
export function clearElementJslogCache(element) {
  element.LSWHIf = undefined;
}
export function dtc() {}
export function useShortcutMatcher() {
  var featureManager = useFeatureManager(),
    analyticsService = useAgentManagerServices()?.core.analyticsService;
  return React.useCallback(
    (event, keybinding) => {
      var keybindings = featureManager.keybindings.get(keybinding)?.keybindings;
      if (!keybindings) return false;
      keybindings = (Array.isArray(keybindings) ? keybindings : [keybindings]).find((item) =>
        matchesKeybinding(event, item)
      );
      if (!keybindings) return false;
      if (!event.repeat) {
        analyticsService?.fireEvent("KEYBOARD_SHORTCUT", {
          extra: {
            keybinding: keybinding,
            keys: formatKeybinding(keybindings.binding),
          },
        });
      }
      return true;
    },
    [featureManager, analyticsService]
  );
}
export function useKeybindingMatcher(keybinding) {
  var shortcutMatcher = useShortcutMatcher();
  return React.useCallback(
    (event) => shortcutMatcher(event, keybinding),
    [shortcutMatcher, keybinding]
  );
}
function findAncestorWithAttribute(node, container, attributeName) {
  for (; node && node !== container;) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      let element = node,
        attributeValue = element.getAttribute(attributeName);
      if (attributeValue !== null)
        return {
          element: element,
          attributeValue: attributeValue,
        };
    }
    node = node.parentNode;
  }
  return null;
}
function getElementStartLine(element, container) {
  return (element = findAncestorWithAttribute(element, container, "data-line-start"))
    ? parseInt(element.attributeValue, 10)
    : 1;
}
function getElementEndLine(element, container) {
  return (element = findAncestorWithAttribute(element, container, "data-line-end"))
    ? parseInt(element.attributeValue, 10)
    : 1;
}
function getContainerLineRange(container, predicate) {
  var startLine = Infinity,
    endLine = -Infinity,
    elements = container.querySelectorAll("[data-line-start]");
  for (let element of Array.from(elements)) {
    if (predicate && !predicate(element)) continue;
    elements = Number(element.dataset.lineStart);
    if (!Number.isFinite(elements)) continue;
    let lineEnd = Number(element.dataset.lineEnd);
    startLine = Math.min(startLine, elements);
    endLine = Math.max(endLine, Number.isFinite(lineEnd) ? lineEnd : elements);
  }
  if (!predicate)
    for (let { start: start, end: end } of getCustomSelectionLineSpans(container)) {
      startLine = Math.min(startLine, start);
      endLine = Math.max(endLine, end);
    }
  return Number.isFinite(startLine)
    ? {
        startLine: startLine,
        endLine: endLine,
      }
    : null;
}
function getDeepestLastChild(currentNode) {
  for (; currentNode.lastChild;) currentNode = currentNode.lastChild;
  return currentNode;
}
function clampDomPointToContainer(node, node2, offset) {
  if (node.contains(node2))
    return {
      node: node2,
      offset: offset,
    };
  var position = node.compareDocumentPosition(node2);
  if ((position & Node.DOCUMENT_POSITION_DISCONNECTED) !== 0) return null;
  if (node2.contains(node)) {
    for (position = node; position.parentNode && position.parentNode !== node2;)
      position = position.parentNode;
    node2 = 0;
    for (
      position = position.previousSibling;
      position !== null;
      position = position.previousSibling
    )
      node2++;
    return {
      node: node,
      offset: offset <= node2 ? 0 : node.childNodes.length,
    };
  }
  return {
    node: node,
    offset: (position & Node.DOCUMENT_POSITION_PRECEDING) !== 0 ? 0 : node.childNodes.length,
  };
}
function createFilteredTextWalker(container) {
  return document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return isFindIgnoredNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
}
function extractTextBeforePoint(container, node, currentNode) {
  node = clampDomPointToContainer(container, node, currentNode);
  if (!node) return "";
  currentNode = node.node;
  var offset = node.offset,
    chunks = [],
    totalLength = 0;
  node = (text) => {
    if (!text) return false;
    var remaining = 50 - totalLength;
    if (text.length >= remaining) {
      chunks.push(text.slice(text.length - remaining));
      return true;
    }
    chunks.push(text);
    totalLength += text.length;
    return false;
  };
  if (currentNode.nodeType === Node.TEXT_NODE) {
    if (
      !isFindIgnoredNode(currentNode) &&
      ((offset = (currentNode.textContent ?? "").slice(0, offset)), node(offset))
    )
      return chunks[0];
  } else if (currentNode.nodeType === Node.ELEMENT_NODE)
    if (offset < currentNode.childNodes.length) currentNode = currentNode.childNodes[offset];
    else {
      currentNode = getDeepestLastChild(currentNode);
      if (
        currentNode.nodeType === Node.TEXT_NODE &&
        !isFindIgnoredNode(currentNode) &&
        node(currentNode.textContent ?? "")
      )
        return chunks[0];
    }
  container = createFilteredTextWalker(container);
  for (
    container.currentNode = currentNode;
    (currentNode = container.previousNode()) !== null && !node(currentNode.textContent ?? "");
  );
  chunks.reverse();
  return chunks.join("");
}
function extractTextAfterPoint(container, node, currentNode) {
  node = clampDomPointToContainer(container, node, currentNode);
  if (!node) return "";
  currentNode = node.node;
  var offset = node.offset,
    chunks = [],
    totalLength = 0;
  node = (text) => {
    if (!text) return false;
    var remaining = 50 - totalLength;
    if (text.length >= remaining) {
      chunks.push(text.slice(0, remaining));
      return true;
    }
    chunks.push(text);
    totalLength += text.length;
    return false;
  };
  if (currentNode.nodeType === Node.TEXT_NODE) {
    if (
      !isFindIgnoredNode(currentNode) &&
      ((offset = (currentNode.textContent ?? "").slice(offset)), node(offset))
    )
      return chunks[0];
  } else if (currentNode.nodeType === Node.ELEMENT_NODE)
    if (offset < currentNode.childNodes.length) {
      currentNode = currentNode.childNodes[offset];
      if (
        currentNode.nodeType === Node.TEXT_NODE &&
        !isFindIgnoredNode(currentNode) &&
        node(currentNode.textContent ?? "")
      )
        return chunks[0];
    } else currentNode = getDeepestLastChild(currentNode);
  container = createFilteredTextWalker(container);
  for (
    container.currentNode = currentNode;
    (currentNode = container.nextNode()) !== null && !node(currentNode.textContent ?? "");
  );
  return chunks.join("");
}
function getElementSurroundingText(element, container) {
  return {
    beforeText: extractTextBeforePoint(container, element, 0),
    afterText: extractTextAfterPoint(container, element, element.childNodes.length),
  };
}
export function useTextSelection(containerRef) {
  var [selection, setSelection] = React.useState(null),
    ref = React.useRef(null);
  React.useEffect(
    () => () => {
      if (ref.current) {
        clearTimeout(ref.current);
      }
    },
    []
  );
  var checkSelection = React.useCallback(() => {
    if (ref.current) {
      clearTimeout(ref.current);
    }
    ref.current = setTimeout(() => {
      var windowSelection = window.getSelection();
      if (!windowSelection || windowSelection.rangeCount === 0 || windowSelection.isCollapsed)
        setSelection(null);
      else {
        var rangeAt = windowSelection.getRangeAt(0),
          textSelection = (
            getVirtualizedRangeText(rangeAt) ?? getRangeVisibleText(rangeAt, false)
          ).trim();
        if (textSelection && containerRef.current) {
          windowSelection = containerRef.current;
          var startContainer = rangeAt.startContainer,
            overlayRects = rangeAt.endContainer;
          startContainer =
            windowSelection.contains(startContainer) || windowSelection === startContainer;
          overlayRects = windowSelection.contains(overlayRects) || windowSelection === overlayRects;
          if (startContainer || overlayRects) {
            overlayRects = getRangeOverlayRects(rangeAt, windowSelection);
            if (overlayRects.length === 0) setSelection(null);
            else {
              var minLeft = Infinity,
                minTop = Infinity,
                maxRight = -Infinity;
              startContainer = -Infinity;
              for (var rect of overlayRects) {
                minLeft = Math.min(minLeft, rect.left);
                minTop = Math.min(minTop, rect.top);
                maxRight = Math.max(maxRight, rect.left + rect.width);
                startContainer = Math.max(startContainer, rect.top + rect.height);
              }
              var containerRect = windowSelection.getBoundingClientRect();
              rect = maxRight - minLeft;
              startContainer -= minTop;
              maxRight = minLeft + containerRect.left;
              containerRect = minTop + containerRect.top;
              var globalLeft = maxRight + window.scrollX,
                globalTop = containerRect + window.scrollY,
                { beforeText: beforeText, afterText: afterText } = {
                  beforeText: extractTextBeforePoint(
                    windowSelection,
                    rangeAt.startContainer,
                    rangeAt.startOffset
                  ),
                  afterText: extractTextAfterPoint(
                    windowSelection,
                    rangeAt.endContainer,
                    rangeAt.endOffset
                  ),
                },
                element = findAncestorWithAttribute(
                  rangeAt.startContainer,
                  windowSelection,
                  "data-line-start"
                ),
                endLineAttr = findAncestorWithAttribute(
                  rangeAt.endContainer,
                  windowSelection,
                  "data-line-end"
                ),
                containerLineRange =
                  element && endLineAttr
                    ? null
                    : getContainerLineRange(windowSelection, (node) =>
                        rangeAt.intersectsNode(node)
                      );
              textSelection = {
                startLine: element
                  ? parseInt(element.attributeValue, 10) || 1
                  : (containerLineRange?.startLine ?? 1),
                endLine: endLineAttr
                  ? parseInt(endLineAttr.attributeValue, 10) || 1
                  : (containerLineRange?.endLine ?? 1),
                beforeText: beforeText,
                afterText: afterText,
                textSelection: textSelection,
                hasLineNumbers: !!element || !!endLineAttr || !!containerLineRange,
              };
              if (rect > 0 && startContainer > 0) {
                element = document.createElement("div");
                containerLineRange = rangeAt.commonAncestorContainer;
                for (
                  var hasFileUri = false;
                  containerLineRange && containerLineRange !== windowSelection;
                ) {
                  if (containerLineRange.nodeType === Node.ELEMENT_NODE) {
                    endLineAttr = containerLineRange;
                    if (!hasFileUri) {
                      let attribute =
                        endLineAttr.closest("[data-file-uri]")?.getAttribute("data-file-uri") ??
                        null;
                      if (attribute) {
                        element.setAttribute("data-file-uri", attribute);
                        hasFileUri = true;
                      }
                    }
                    if (endLineAttr.hasAttribute("data-line-start")) {
                      windowSelection = endLineAttr.getAttribute("data-line-start");
                      containerLineRange = endLineAttr.getAttribute("data-line-end");
                      hasFileUri = endLineAttr.getAttribute("data-current-original-line");
                      endLineAttr = endLineAttr.getAttribute("data-current-modified-line");
                      if (windowSelection) {
                        element.setAttribute("data-line-start", windowSelection);
                      }
                      if (containerLineRange) {
                        element.setAttribute("data-line-end", containerLineRange);
                      }
                      if (hasFileUri) {
                        element.setAttribute("data-current-original-line", hasFileUri);
                      }
                      if (endLineAttr) {
                        element.setAttribute("data-current-modified-line", endLineAttr);
                      }
                      break;
                    }
                  }
                  containerLineRange = containerLineRange.parentNode;
                }
                element.appendChild(rangeAt.cloneContents());
                setSelection({
                  element: element,
                  globalRect: new DOMRect(globalLeft, globalTop, rect, startContainer),
                  localRect: new DOMRect(minLeft, minTop, rect, startContainer),
                  viewportRect: new DOMRect(maxRight, containerRect, rect, startContainer),
                  overlayRects: overlayRects,
                  context: textSelection,
                });
              } else setSelection(null);
            }
          } else setSelection(null);
        } else setSelection(null);
      }
    }, 20);
  }, [containerRef]);
  React.useEffect(() => {
    var handlePointerUp = (event) => {
        if (
          !event
            .composedPath()
            .some(
              (item) => item instanceof HTMLElement && item.classList.contains("selection-popup")
            )
        ) {
          checkSelection();
        }
      },
      handleSelectionChange = () => {
        if (window.matchMedia?.("(hover: none)").matches) {
          checkSelection();
        }
      };
    window.document.addEventListener("mouseup", handlePointerUp);
    window.document.addEventListener("touchend", handlePointerUp, {
      passive: true,
    });
    window.document.addEventListener("selectionchange", handleSelectionChange);
    return () => {
      if (ref.current) {
        clearTimeout(ref.current);
      }
      window.document.removeEventListener("mouseup", handlePointerUp);
      window.document.removeEventListener("touchend", handlePointerUp);
      window.document.removeEventListener("selectionchange", handleSelectionChange);
    };
  }, [checkSelection]);
  var clearSelection = React.useCallback(() => {
      if (ref.current) {
        clearTimeout(ref.current);
      }
      setSelection(null);
    }, []),
    showSelection = React.useCallback((nextSelection) => {
      if (ref.current) {
        clearTimeout(ref.current);
      }
      setSelection(nextSelection);
    }, []);
  return {
    selection: selection,
    clearSelection: clearSelection,
    checkSelection: checkSelection,
    showSelection: showSelection,
  };
}
function isPointInDomRect(rect, clientX, clientY) {
  return (
    clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom
  );
}
function findHoveredSelectableElement(target, selectionArea, clientX, clientY) {
  if (
    !target ||
    target === selectionArea ||
    !selectionArea.contains(target) ||
    target.closest("[data-find-ignore]")
  )
    return null;
  for (
    var element = null, rect = null;
    target && target !== selectionArea;
    target = target.parentElement
  ) {
    if (target instanceof HTMLElement) {
      if (!element && target.matches("div.code-line")) element = target;
      if (
        target.matches(
          "p, li, h1, h2, h3, h4, h5, h6, div.code-line, pre:not(:has(.carousel)), table, th, td, div.markdown-frontmatter"
        )
      )
        rect = target;
    }
  }
  if (element) {
    rect = element.getBoundingClientRect();
    return isPointInDomRect(rect, clientX, clientY)
      ? {
          element: element,
          rect: rect,
        }
      : null;
  }
  if (!rect || rect.querySelector("div.code-line") !== null) return null;
  element = rect.getBoundingClientRect();
  return isPointInDomRect(element, clientX, clientY)
    ? {
        element: rect,
        rect: element,
      }
    : null;
}
function useHoveredSelectableElement(selectionAreaRef, options) {
  var [hoveredElement, setHoveredElement] = React.useState(null),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    localRectRef = React.useRef(null),
    clearHoveredElement = React.useCallback(() => {
      ref2.current = null;
      localRectRef.current = null;
      setHoveredElement(null);
    }, []);
  React.useEffect(
    () => () => {
      if (ref.current) {
        clearTimeout(ref.current);
      }
    },
    []
  );
  var scheduleHoverClear = React.useCallback(() => {
    if (ref.current) {
      clearTimeout(ref.current);
    }
    ref.current = setTimeout(() => {
      ref.current = null;
      clearHoveredElement();
    }, 150);
  }, [clearHoveredElement]);
  React.useEffect(() => {
    var selectionArea = selectionAreaRef.current;
    if (!selectionArea || options?.disabled) {
      if (options?.disabled) {
        if (ref.current) {
          clearTimeout(ref.current);
          ref.current = null;
        }
        clearHoveredElement();
      }
    } else {
      var selectableElements = null,
        getSelectableElements = () => {
          if (selectableElements === null) {
            selectableElements = Array.from(
              selectionArea.querySelectorAll(
                "p, li, h1, h2, h3, h4, h5, h6, div.code-line, pre:not(:has(.carousel)), table, th, td, div.markdown-frontmatter"
              )
            );
          }
          return selectableElements;
        },
        clearHoverImmediately = () => {
          if (ref.current) {
            clearTimeout(ref.current);
            ref.current = null;
          }
          clearHoveredElement();
        },
        updateHoveredElement = (element, startLine, rect) => {
          if (ref.current) {
            clearTimeout(ref.current);
            ref.current = null;
          }
          rect = rect ?? element.getBoundingClientRect();
          var relativeTop = rect.top + window.scrollY - startLine.top,
            relativeLeft = rect.left + window.scrollX - startLine.left,
            prevLocalRect = localRectRef.current;
          if (
            ref2.current !== element ||
            !element.isConnected ||
            prevLocalRect === null ||
            prevLocalRect.top !== relativeTop ||
            prevLocalRect.left !== relativeLeft ||
            prevLocalRect.width !== rect.width ||
            prevLocalRect.height !== rect.height
          ) {
            relativeTop = rect.top + window.scrollY;
            relativeLeft = rect.left + window.scrollX;
            prevLocalRect = rect.top;
            let left = rect.left;
            var localRect = relativeTop - startLine.top;
            let localLeft = relativeLeft - startLine.left;
            startLine = getElementStartLine(element, selectionArea);
            let endLine = getElementEndLine(element, selectionArea),
              { beforeText: beforeText, afterText: afterText } = getElementSurroundingText(
                element,
                selectionArea
              ),
              textSelection = extractSelectableText(element);
            localRect = new DOMRect(localLeft, localRect, rect.width, rect.height);
            rect = {
              element: element,
              globalRect: new DOMRect(relativeLeft, relativeTop, rect.width, rect.height),
              localRect: localRect,
              viewportRect: new DOMRect(left, prevLocalRect, rect.width, rect.height),
              overlayRects: [localRect],
              context: {
                startLine: startLine,
                endLine: endLine,
                beforeText: beforeText,
                afterText: afterText,
                textSelection: textSelection,
              },
            };
            ref2.current = element;
            localRectRef.current = rect.localRect;
            setHoveredElement(rect);
          }
        },
        maybeClearHover = () => {
          if (!options?.persistOnElementLeave) {
            scheduleHoverClear();
          }
        },
        rafPending = false,
        rafId = null,
        pendingEvent = null,
        cancelRaf = () => {
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
          rafPending = false;
          pendingEvent = null;
        },
        handleMouseLeave = () => {
          cancelRaf();
          clearHoverImmediately();
        },
        matchesClientY = (item, clientY) => {
          item = item.getBoundingClientRect();
          return clientY >= item.top && clientY <= item.bottom;
        },
        handleMouseMove = (event) => {
          pendingEvent = event;
          if (!rafPending) {
            rafPending = true;
            rafId = requestAnimationFrame(() => {
              rafPending = false;
              rafId = null;
              var nextEvent = pendingEvent;
              pendingEvent = null;
              if (nextEvent) {
                processMouseMove(nextEvent);
              }
            });
          }
        },
        processMouseMove = (event) => {
          var target = event.target instanceof Element ? event.target : null;
          if (!target?.closest("[data-comment-button]")) {
            var boundingClientRect = selectionArea.getBoundingClientRect();
            if (isPointInDomRect(boundingClientRect, event.clientX, event.clientY)) {
              if (
                (target = findHoveredSelectableElement(
                  target,
                  selectionArea,
                  event.clientX,
                  event.clientY
                ))
              ) {
                if (target.element.hasAttribute("data-empty-line")) clearHoverImmediately();
                else updateHoveredElement(target.element, boundingClientRect, target.rect);
              } else {
                target = getSelectableElements().filter((item) =>
                  matchesClientY(item, event.clientY)
                );
                if (target.length > 0) {
                  var matched = target.filter((item) => item.matches("div.code-line"));
                  if (matched.length > 0) {
                    target = matched;
                  }
                }
                if (target.length > 0) {
                  if (
                    !(matched = target.find((item) => {
                      item = item.getBoundingClientRect();
                      return event.clientX >= item.left && event.clientX <= item.right;
                    }))
                  ) {
                    matched = target.reduce((acc, item) => {
                      var boundingClientRect = acc.getBoundingClientRect(),
                        boundingClientRect2 = item.getBoundingClientRect();
                      return Math.min(
                        Math.abs(event.clientX - boundingClientRect2.left),
                        Math.abs(event.clientX - boundingClientRect2.right)
                      ) <
                        Math.min(
                          Math.abs(event.clientX - boundingClientRect.left),
                          Math.abs(event.clientX - boundingClientRect.right)
                        )
                        ? item
                        : acc;
                    });
                  }
                  if (matched.hasAttribute("data-empty-line")) {
                    clearHoverImmediately();
                  } else {
                    updateHoveredElement(matched, boundingClientRect);
                  }
                } else {
                  maybeClearHover();
                }
              }
            } else maybeClearHover();
          }
        };
      selectionArea.addEventListener("mousemove", handleMouseMove);
      selectionArea.addEventListener("mouseleave", handleMouseLeave);
      var mutationObserver = new MutationObserver((mutations) => {
        if (
          mutations.some(
            (item) =>
              !(item.target instanceof Element ? item.target : item.target.parentElement)?.closest(
                "[data-find-ignore]"
              )
          )
        ) {
          selectableElements = null;
          ref2.current = null;
          localRectRef.current = null;
        }
      });
      mutationObserver.observe(selectionArea, {
        childList: true,
        subtree: true,
        characterData: true,
      });
      return () => {
        selectionArea.removeEventListener("mousemove", handleMouseMove);
        selectionArea.removeEventListener("mouseleave", handleMouseLeave);
        cancelRaf();
        mutationObserver.disconnect();
      };
    }
  }, [
    clearHoveredElement,
    selectionAreaRef,
    options?.disabled,
    options?.persistOnElementLeave,
    scheduleHoverClear,
  ]);
  var cancelHoverTimeout = React.useCallback(() => {
    if (ref.current) {
      clearTimeout(ref.current);
      ref.current = null;
    }
  }, []);
  return {
    hoveredElement: hoveredElement,
    cancelHoverTimeout: cancelHoverTimeout,
    scheduleHoverClear: scheduleHoverClear,
  };
}
function getNestedListStyleClass(listType, depth) {
  depth %= 3;
  if (listType === "number")
    switch (depth) {
      case 0:
        return "list-decimal";
      case 1:
        return "list-[lower-alpha]";
      default:
        return "list-[lower-roman]";
    }
  switch (depth) {
    case 0:
      return "list-disc";
    case 1:
      return "list-[circle]";
    default:
      return "list-[square]";
  }
}
function normalizeAudioMimeType(mimeType) {
  if ((mimeType = mimeType?.split(";", 1)[0].trim().toLowerCase()))
    return mimeType === "audio/m4a"
      ? "audio/mp4"
      : mimeType === "audio/wave" || mimeType === "audio/vnd.wave"
        ? "audio/wav"
        : SUPPORTED_AUDIO_MIME_TYPES2.has(mimeType)
          ? mimeType
          : "application/octet-stream";
}
function UserMessageMediaItem({
  mediaItem: mediaItem,
  index: index,
  baseTooltipId: baseTooltipId,
  resolveUrl: resolveUrl,
  pdfViewerEnabled: pdfViewerEnabled,
  openFile: openFile,
}) {
  var [isOpen, setIsOpen] = React.useState(false),
    [wasVmPaused, setWasVmPaused] = React.useState(false),
    id = useConversationId(),
    {
      fileName: fileName,
      displayName: displayName,
      extension: extension,
      category: category,
    } = getMediaDisplayInfo(mediaItem.description, mediaItem.mimeType),
    isDocument =
      category === "pdf" ||
      category === "text" ||
      category === "csv" ||
      category === "json" ||
      category === "md" ||
      isBinaryOrArchiveMime(mediaItem.mimeType),
    isVideo = mediaItem.mimeType.startsWith("video/"),
    badgeColor = mediaItem.uri ? resolveUrl?.(mediaItem.uri) : undefined,
    media = getMediaThumbnailDataUrl(mediaItem) || (category === "image" ? badgeColor : undefined),
    isRemoteVideo =
      isVideo && !(mediaItem.payload.case === "inlineData" && mediaItem.payload.value.length > 0),
    shouldFetchBlob = !((category !== "image" && !isRemoteVideo) || media || !mediaItem.uri),
    shouldFetchVideoOnOpen = isRemoteVideo && !badgeColor && !shouldFetchBlob,
    {
      blobUrl: blobUrl,
      content: content,
      loading: loading,
      error: error,
      errorCode: errorCode,
      retrigger: retrigger,
    } = useFileBlobUrl(
      shouldFetchBlob ? mediaItem.uri : undefined,
      undefined,
      mediaItem.mimeType,
      id
    ),
    {
      blobUrl: blobUrl2,
      error: error2,
      retrigger: retrigger2,
    } = useFileBlobUrl(
      shouldFetchVideoOnOpen && isOpen ? mediaItem.uri : undefined,
      undefined,
      mediaItem.mimeType,
      id
    ),
    [videoThumbnail, setVideoThumbnail] = React.useState();
  React.useEffect(() => {
    if (isVideo && content) {
      var isActive = true,
        finishThumbnail = (url) => {
          if (isActive) {
            isActive = false;
            setVideoThumbnail({
              content: content,
              url: url,
            });
          }
        },
        timeoutId = setTimeout(finishThumbnail, 1e4);
      createVideoThumbnailDataUrl(new Uint8Array(content), mediaItem.mimeType).then(
        finishThumbnail,
        () => {
          finishThumbnail();
        }
      );
      return () => {
        isActive = false;
        clearTimeout(timeoutId);
      };
    }
  }, [isVideo, content, mediaItem.mimeType]);
  var activeThumbnail = videoThumbnail?.content === content ? videoThumbnail : undefined;
  isRemoteVideo = isVideo && !!content && !activeThumbnail;
  var src = media || (isVideo ? activeThumbnail?.url : blobUrl);
  media = React.useMemo(
    () =>
      shouldFetchBlob
        ? create(codeiumCommonPb.MediaSchema, {
            ...mediaItem,
            uri: "",
          })
        : mediaItem,
    [shouldFetchBlob, mediaItem]
  );
  if (isDocument) {
    id = `${baseTooltipId}-${extension}-${index}`;
    badgeColor = getMediaBadgeColor(category, extension);
    badgeColor = (
      <>
        <FileExtensionBadge size="md" extension={extension} badgeColor={badgeColor} />
        <span className="text-sm font-medium truncate max-w-[128px]">{displayName}</span>
      </>
    );
    return !mediaItem.uri ||
      isRemoteArtifactUri(mediaItem?.uri) ||
      isBinaryOrArchiveMime(mediaItem.mimeType) ||
      !openFile ||
      (category === "pdf" && !pdfViewerEnabled) ? (
      <div
        data-no-scroll-jump
        className="flex shrink-0 h-16 items-center rounded-md border bg-muted px-3 gap-2"
        data-tooltip-id={id}
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        {badgeColor}
        <CompactTooltipBaseUi id={id} content={fileName} place="top" />
      </div>
    ) : (
      <>
        <button
          type="button"
          data-no-scroll-jump
          aria-label={`Open ${displayName}`}
          className={joinClassNames(
            "flex shrink-0 h-16 items-center rounded-md border bg-muted px-3 gap-2",
            "cursor-pointer text-left transition-opacity hover:opacity-50"
          )}
          data-tooltip-id={id}
          data-testid="user-message-document-chip"
          onClick={(event) => {
            event.stopPropagation();
            openFile(mediaItem.uri);
          }}
        >
          {badgeColor}
        </button>
        <CompactTooltipBaseUi id={id} content={fileName} place="top" />
      </>
    );
  }
  pdfViewerEnabled = isVideo ? "video" : "image";
  isDocument = isVideo ? "Video attachment" : "Image attachment";
  var isVmNotRunning = errorCode === "VmNotRunning";
  activeThumbnail = isVmNotRunning || (wasVmPaused && !src && !activeThumbnail && !error);
  if (activeThumbnail !== wasVmPaused) {
    setWasVmPaused(activeThumbnail);
  }
  var fallbackLabel = activeThumbnail ? "Click to load" : isDocument;
  index = src ? (
    <>
      <ImageContextMenu
        src={() => resolveMediaSrc(mediaItem, resolveUrl, src)}
        originalFilePath={mediaItem.description || mediaItem.uri}
        disabled={!(category === "image" && src)}
      >
        <button
          type="button"
          data-no-scroll-jump
          aria-label={mediaItem.description || `View ${isDocument.toLowerCase()} ${index + 1}`}
          className="relative shrink-0 inline-block cursor-pointer overflow-hidden rounded-xl border border-gray-500/25 transition-opacity hover:opacity-50 p-0 bg-transparent text-left"
          data-tooltip-id={`${baseTooltipId}-img-${index}`}
          onClick={(event) => {
            event.stopPropagation();
            setIsOpen(true);
            if (shouldFetchVideoOnOpen) {
              retrigger2();
            }
          }}
        >
          <img
            src={src}
            alt={`User uploaded media ${index + 1}`}
            draggable={!isVideo}
            className="h-16 w-16 object-cover"
            data-testid={isVideo ? "user-message-video-preview" : undefined}
          />
        </button>
      </ImageContextMenu>
      <CompactTooltipBaseUi
        id={`${baseTooltipId}-img-${index}`}
        content={mediaItem.description || isDocument}
        place="top"
      />
    </>
  ) : (
    <>
      <button
        type="button"
        data-no-scroll-jump
        aria-label={fallbackLabel}
        aria-busy={loading || isRemoteVideo || undefined}
        className={joinClassNames(
          "flex shrink-0 h-16 w-16 cursor-pointer items-center justify-center rounded-xl border border-gray-500/25 text-[10px] transition-opacity hover:opacity-50",
          activeThumbnail
            ? "relative overflow-hidden bg-muted text-foreground"
            : "bg-gray-700 text-gray-400"
        )}
        onClick={(event) => {
          event.stopPropagation();
          if (error) {
            retrigger();
          }
          setIsOpen(true);
          if (shouldFetchVideoOnOpen) {
            retrigger2();
          }
        }}
        data-tooltip-id={`${baseTooltipId}-img-fallback-${index}`}
      >
        {activeThumbnail && (
          <span
            data-testid="user-message-paused-media-blur"
            className="absolute inset-0 opacity-60 blur-md"
          >
            <span className="absolute -left-3 -top-3 h-10 w-10 rounded-full bg-blue-500" />
            <span className="absolute -right-3 -top-2 h-10 w-10 rounded-full bg-violet-500" />
            <span className="absolute -bottom-4 left-2 h-12 w-12 rounded-full bg-green-500" />
          </span>
        )}
        {loading || isRemoteVideo ? (
          <LoadingSpinner size={16} className="relative" />
        ) : activeThumbnail ? (
          <span className="relative flex flex-col items-center gap-1 text-center leading-tight">
            <SymbolIcon name={isVideo ? "videocam" : "image"} size={14} />
            {fallbackLabel}
          </span>
        ) : (
          <span className="text-center leading-tight">{fallbackLabel}</span>
        )}
      </button>
      <CompactTooltipBaseUi
        id={`${baseTooltipId}-img-fallback-${index}`}
        content={
          isVmNotRunning
            ? `Environment paused. Click to resume it and load the ${pdfViewerEnabled}.`
            : mediaItem.description || isDocument
        }
        place="top"
      />
    </>
  );
  return (
    <>
      {index}
      {isOpen && (
        <MediaModal
          media={media}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          src={blobUrl2 ?? badgeColor ?? blobUrl}
          error={error || error2 ? `Failed to load ${pdfViewerEnabled}` : undefined}
          originalFilePath={mediaItem.description || mediaItem.uri}
          conversationId={id}
        />
      )}
    </>
  );
}
function UserMessageMediaList({ media: media, className: className, nowrap: nowrap }) {
  var baseTooltipId = React.useId(),
    { stepHandler: stepHandler } = useCortexStepHandler(),
    artifactFileAccessMode = useArtifactFileAccessMode(),
    featureManager = useFeatureManager(),
    customResolveUrl = featureManager.get("resolveUrl"),
    resolveUrl =
      artifactFileAccessMode === "readFile"
        ? undefined
        : (customResolveUrl ?? stepHandler?.resolveArtifactUrl),
    pdfViewerEnabled = featureManager.get("pdfViewer") ?? false,
    retargetStagedUpload = stepHandler?.retargetStagedUpload;
  React.useEffect(() => {
    if (retargetStagedUpload)
      for (let item of media ?? []) {
        if (item.uri && !isRemoteArtifactUri(item?.uri)) retargetStagedUpload(item.uri);
      }
  }, [media, retargetStagedUpload]);
  return media?.length ? (
    <div
      data-no-scroll-jump
      className={joinClassNames(
        "relative flex gap-2",
        nowrap ? "flex-nowrap shrink-0" : "flex-wrap",
        className
      )}
    >
      {media.map((mediaItem, index) => (
        <UserMessageMediaItem
          key={index}
          mediaItem={mediaItem}
          index={index}
          baseTooltipId={baseTooltipId}
          resolveUrl={resolveUrl}
          pdfViewerEnabled={pdfViewerEnabled}
          openFile={stepHandler?.openFile}
        />
      ))}
    </div>
  ) : null;
}
function formatShortcutKeyParts(key, isMac) {
  return key.split("+").map((item) => {
    {
      item = item.trim();
      let lowerKey = item.toLowerCase();
      if (lowerKey.startsWith("digit") && lowerKey.length === 6) item = item.slice(5);
      else if (lowerKey.startsWith("key") && lowerKey.length === 4) item = item.slice(3);
      else {
        var modifierMap = {
            controlormeta: {
              mac: "\u2318",
              other: "Ctrl",
            },
            control: {
              mac: "\u2303",
              other: "Ctrl",
            },
            controlleft: {
              mac: "\u2303",
              other: "Ctrl",
            },
            shift: {
              mac: "\u21e7",
              other: "Shift",
            },
            shiftleft: {
              mac: "\u21e7",
              other: "Shift",
            },
            alt: {
              mac: "\u2325",
              other: "Alt",
            },
            altleft: {
              mac: "\u2325",
              other: "Alt",
            },
            meta: {
              mac: "\u2318",
              other: "Meta",
            },
            metaleft: {
              mac: "\u2318",
              other: "Meta",
            },
          },
          specialKeyMap = {
            numpadadd: "+",
            numpadsubtract: "-",
            numpadmultiply: "*",
            numpaddivide: "/",
            numpaddecimal: ".",
            minus: "-",
            equal: "=",
            backquote: "`",
            backslash: "\\",
            backspace: "\u232b",
            delete: "\u2326",
            enter: "\u21b5",
            escape: "Esc",
            tab: "\u21e5",
            space: "Space",
            bracketleft: "[",
            bracketright: "]",
            semicolon: ";",
            quote: "'",
            comma: ",",
            period: ".",
            slash: "/",
            arrowdown: "\u2193",
            arrowup: "\u2191",
            arrowleft: "\u2190",
            arrowright: "\u2192",
            capslock: "Caps Lock",
          };
        item =
          lowerKey in modifierMap
            ? isMac
              ? modifierMap[lowerKey].mac
              : modifierMap[lowerKey].other
            : lowerKey in specialKeyMap
              ? specialKeyMap[lowerKey]
              : item;
      }
    }
    return item;
  });
}
function getToolCallExplanation(argumentsJson) {
  if ((argumentsJson = parseJsonObject(argumentsJson))) return argumentsJson.explanation;
}
function hasQuestionResponse(question) {
  return (
    question.skipped || question.selectedOptionIds.length > 0 || question.writeInResponse !== ""
  );
}
function mergeAskQuestionResponses(questions, completedInteractions = []) {
  if (questions.some(hasQuestionResponse)) return questions;
  for (let c = completedInteractions.length - 1; c >= 0; c--) {
    let interaction = completedInteractions[c].response?.interaction;
    if (interaction?.case !== "askQuestion") continue;
    if (interaction.value.cancelled) break;
    let responses = interaction.value.responses;
    return questions.map((item, index) =>
      (index = responses[index])
        ? {
            ...item,
            selectedOptionIds: index.selectedOptionIds,
            writeInResponse: index.writeInResponse,
            skipped: index.skipped,
          }
        : item
    );
  }
  return questions;
}
function BridgeExecuteNotebookStepCard({
  status: status,
  step: step,
  error: error,
  metadata: metadata,
}) {
  var absolutePathUri = step.args?.absolutePathUri,
    cellIds = step.args?.cellIds;
  step = isStepInProgress(status);
  var extensionBridgeClient = useExtensionBridgeClient(),
    ref = React.useRef(false),
    agentConversationId = useAgentConversationId(),
    { sendInteraction: sendInteraction } = useCascadeUserInteraction(),
    trajectoryId = metadata?.sourceTrajectoryStepInfo?.trajectoryId,
    stepIndex = metadata?.sourceTrajectoryStepInfo?.stepIndex;
  React.useEffect(() => {
    if (
      status === cortexPb.CortexStepStatus.WAITING &&
      !ref.current &&
      absolutePathUri &&
      extensionBridgeClient &&
      agentConversationId &&
      trajectoryId &&
      stepIndex !== undefined
    ) {
      ref.current = true;
      (async () => {
        try {
          let response = await extensionBridgeClient.executeNotebookCells({
            notebookUri: absolutePathUri,
            cellIds: cellIds ?? [],
          });
          switch (response.result.case) {
            case "executionResult":
              sendInteraction(agentConversationId, trajectoryId, stepIndex, {
                case: "elicitation",
                value: create(cortexPb.ElicitationInteractionSchema, {
                  action: "accept",
                  contentJson: JSON.stringify(response.result.value),
                }),
              });
              break;
            case "errorResult":
              sendInteraction(agentConversationId, trajectoryId, stepIndex, {
                case: "elicitation",
                value: create(cortexPb.ElicitationInteractionSchema, {
                  action: "decline",
                  contentJson: JSON.stringify({
                    errorMessage: response.result.value.errorMessage ?? "Unknown execution error",
                  }),
                }),
              });
              break;
            default:
              sendInteraction(agentConversationId, trajectoryId, stepIndex, {
                case: "elicitation",
                value: create(cortexPb.ElicitationInteractionSchema, {
                  action: "decline",
                  contentJson: JSON.stringify({
                    errorMessage: "Notebook execution not implemented",
                  }),
                }),
              });
          }
        } catch (error) {
          undefined;
          sendInteraction(agentConversationId, trajectoryId, stepIndex, {
            case: "elicitation",
            value: create(cortexPb.ElicitationInteractionSchema, {
              action: "decline",
              contentJson: JSON.stringify({
                errorMessage: error instanceof Error ? error.message : String(error),
              }),
            }),
          });
        }
      })();
    }
  }, [
    status,
    absolutePathUri,
    cellIds,
    extensionBridgeClient,
    agentConversationId,
    trajectoryId,
    stepIndex,
    sendInteraction,
  ]);
  metadata = (
    <ToolStepTitle
      prefix={`${error ? "Failed to execute" : step ? "Executing" : "Executed"} notebook cells`}
      content={
        absolutePathUri ? <FileLinkPill fileUri={absolutePathUri} /> : <span>Unknown Notebook</span>
      }
    />
  );
  return (
    <ExpandableStepCard
      loading={step}
      status={status}
      error={error}
      title={metadata}
      cta={null}
      supplementaryView={
        <div className="px-2 py-1 text-sm text-foreground">
          A snapshot was saved before running. To restore your previous output:
          <ol className="list-decimal pl-4 mt-1">
            <li>
              {"Go to "}
              <b>{"Workspace > Restore to Snapshot"}</b>
              {" in the top menu."}
            </li>
            <li>
              {"Select the latest snapshot from the "}
              <b>quick pick</b>.
            </li>
          </ol>
        </div>
      }
    />
  );
}
function ZoomableImagePreview({ src: src, alt: alt, onOpen: onOpen, className: className }) {
  return src ? (
    <button
      type="button"
      className={`group relative inline-flex max-w-[250px] cursor-pointer rounded border-0 bg-transparent p-0 text-left transition-all duration-200${className ? ` ${className}` : ""}`}
      onClick={onOpen}
    >
      <img src={src} alt={alt} className="h-auto w-full rounded object-contain" />
      <div className="absolute right-1.5 top-1.5 can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity">
        <div className="bg-card flex items-center gap-1 rounded px-2 py-1 text-sm text-foreground backdrop-blur-sm">
          <span>Open</span>
          <SymbolIcon name="zoom_out_map" className="h-3 w-3" />
        </div>
      </div>
    </button>
  ) : null;
}
function collapseRepeatingBrowserIntents(intents) {
  for (var collapsed = [], index = 0; index < intents.length;) {
    let {
        period: period,
        rawRepeats: rawRepeats,
        stepCount: stepCount,
      } = detectRepeatingStepRun(intents, index),
      runLength = period * rawRepeats,
      repeats = stepCount / period,
      latest = intents[index + runLength - 1];
    collapsed.push({
      key: latest.id,
      texts: intents.slice(index, index + period).map((item) => item.text),
      repeats: repeats,
      stepCount: stepCount,
      latest: latest,
    });
    index += runLength;
  }
  return collapsed;
}
export function BrowserFavicon({
  faviconDataUrl: faviconDataUrl,
  size = 14,
  className = "shrink-0",
  testIdPrefix = "browser-subagent-step",
  "data-testid": testId,
}) {
  var [failedUrl, setFailedUrl] = React.useState(undefined);
  return faviconDataUrl && faviconDataUrl !== failedUrl ? (
    <img
      src={faviconDataUrl}
      width={size}
      height={size}
      alt=""
      data-testid={testId ?? `${testIdPrefix}-favicon`}
      className={`${className} rounded-sm`.trim()}
      onError={() => {
        setFailedUrl(faviconDataUrl);
      }}
    />
  ) : (
    <SymbolIcon
      name="language"
      size={size}
      className={className}
      data-testid={testId ?? `${testIdPrefix}-globe`}
    />
  );
}
export function BrowserSubagentStepsList({
  intents: intents,
  running = false,
  showAll = false,
  id: id,
  className: className,
}) {
  var [expanded, setExpanded] = React.useState(false),
    toggleExpanded = React.useCallback(() => {
      setExpanded((prev) => !prev);
    }, []),
    collapsedIntents = React.useMemo(() => collapseRepeatingBrowserIntents(intents), [intents]);
  if (intents.length === 0) return null;
  var isExpanded = showAll || expanded,
    startIndex = showAll ? 0 : Math.max(0, collapsedIntents.length - 7);
  showAll = collapsedIntents.slice(0, startIndex).reduce((acc, item) => acc + item.stepCount, 0);
  collapsedIntents = isExpanded ? collapsedIntents : collapsedIntents.slice(startIndex);
  var id2 = intents[intents.length - 1].id;
  return (
    <div id={id} className={`flex flex-col gap-0.5 ${className ?? ""}`.trim()}>
      {showAll > 0 && (
        <Button
          variant="ghost"
          size="xs"
          className="self-start"
          data-testid="browser-subagent-steps-earlier"
          aria-expanded={isExpanded}
          onClick={(event) => {
            event.stopPropagation();
            toggleExpanded();
          }}
        >
          {isExpanded
            ? "Hide earlier steps"
            : showAll === 1
              ? "Show 1 earlier step"
              : `Show ${showAll} earlier steps`}
        </Button>
      )}
      <ol aria-label="Browser steps" className="flex flex-col gap-0.5">
        {collapsedIntents.map((item) => {
          var createElement = React.createElement,
            liProps = {
              key: item.key,
              "data-testid": "browser-subagent-step",
              className: "flex min-w-0 items-center gap-1.5 text-muted-foreground",
            },
            favicon = <BrowserFavicon faviconDataUrl={item.latest.faviconDataUrl} />,
            createElement2 = React.createElement,
            shimmerProps = {
              className: "truncate",
              active: running && item.key === id2,
            },
            stepText = item.texts.join(" \u2194 ");
          return createElement.call(
            React,
            "li",
            liProps,
            favicon,
            createElement2.call(
              React,
              ShimmerText,
              shimmerProps,
              item.repeats > 1 ? `${stepText} \u00d7${item.repeats}` : stepText
            )
          );
        })}
      </ol>
    </div>
  );
}
export function getToolCallLabel({
  toolAction: toolAction,
  toolSummary: toolSummary,
  toolName: toolName,
  isRunning = false,
}) {
  toolAction = toolAction?.trim();
  toolSummary = toolSummary?.trim();
  return (isRunning ? toolAction || toolSummary : toolSummary || toolAction) || toolName || "";
}
function isConversationBrainArtifactPath(filePath, conversationId, sandboxOnly = false) {
  filePath = filePath?.trim();
  conversationId = conversationId?.trim();
  if (!filePath || !conversationId || /[?#%\0]/.test(filePath)) return false;
  filePath = (
    /^file:\/\/(?:\/|(?=[A-Za-z]:[\\/]))/i.test(filePath)
      ? filePath.replace(/^file:\/\/\/?(?=[A-Za-z]:[\\/])|^file:\/\//i, "")
      : filePath
  ).replace(/\\/g, "/");
  if (filePath.startsWith("//") || !/^(?:\/|[A-Za-z]:\/)/.test(filePath)) return false;
  var pathSegments = filePath.split("/").filter(Boolean);
  conversationId = conversationId.split("/").filter(Boolean);
  filePath = pathSegments.lastIndexOf("brain");
  if (
    !conversationId.length ||
    filePath < 0 ||
    pathSegments.some((item) => item === "." || item === "..")
  )
    return false;
  var conversationStartIndex =
    conversationId.length === 1 &&
    pathSegments[filePath + 1] === "v1" &&
    pathSegments.length > filePath + 4
      ? filePath + 4
      : filePath + 1;
  if (conversationId.some((item, index) => pathSegments[conversationStartIndex + index] !== item))
    return false;
  conversationId = pathSegments.slice(conversationStartIndex + conversationId.length);
  if (!sandboxOnly) return conversationId.length > 0;
  sandboxOnly = `${conversationId[0]}/${conversationId[1]}` === "browser_sandbox/screenshots";
  return (
    conversationId.length === 3 &&
    sandboxOnly &&
    SANDBOX_SCREENSHOT_FILENAME_REGEX.test(conversationId[2])
  );
}
function parseBrowserStepOutputJson(intent = "") {
  intent = (JSON_CODE_FENCE_REGEX.exec(intent.trim())?.[1] ?? intent).trim();
  var parsedJson = intent.startsWith("{") ? parseJsonObject(intent) : null;
  intent = typeof parsedJson?.intent === "string" ? parsedJson.intent.trim() : "";
  var screenshots = Array.isArray(parsedJson?.screenshots) ? parsedJson.screenshots : [],
    uris = [];
  for (var screenshot of screenshots) {
    if (typeof screenshot === "string" && screenshot.trim()) uris.push(screenshot.trim());
  }
  screenshot = parsedJson?.has_screenshot === true ? parsedJson.saved_to : undefined;
  if (
    (screenshot =
      typeof screenshot === "string" ? STEP_OUTPUT_JSON_PATH_REGEX.exec(screenshot.trim()) : null)
  ) {
    uris.push(`${screenshot[1]}${screenshot[2]}screenshots${screenshot[2]}${screenshot[3]}.png`);
  }
  return {
    intent: intent,
    uris: uris,
  };
}
function normalizeBrowserSubagentStep(step, index) {
  var renderInfo = step.step.case;
  if (renderInfo !== "generic" && renderInfo !== "mcpTool") return null;
  var genericStep = renderInfo === "generic" ? step.step.value : undefined,
    mcpToolStep = renderInfo === "mcpTool" ? step.step.value : undefined,
    toolName = mcpToolStep?.toolCall?.name || step.metadata?.toolCall?.name || "";
  renderInfo = genericStep ? genericStep.result?.stepRenderInfo : mcpToolStep?.renderInfo;
  if (renderInfo?.hidden === true || (genericStep && EXCLUDED_GENERIC_TOOL_REGEX.test(toolName)))
    return null;
  var isBrowserStep = renderInfo?.aggregationKey;
  isBrowserStep = !!genericStep && (toolName === "webview_browser" || isBrowserStep === "browser");
  var imgs = [],
    set = new Set(),
    addImage = (uri = "", isSandbox = false, media, mime = "image/png", alt = "") => {
      uri = uri.trim();
      var hasInlineData = media?.payload.case === "inlineData" && media.payload.value.length > 0;
      if (!((!uri && !hasInlineData) || !isImageOrEmptyMimeType(mime) || (uri && set.has(uri)))) {
        if (uri) {
          set.add(uri);
        }
        imgs.push({
          m: media,
          u: uri,
          mime: mime,
          alt: alt.trim(),
          sb: isSandbox,
        });
      }
    };
  for (var addMarkdown of mcpToolStep?.media ?? [])
    addImage(addMarkdown.uri, false, addMarkdown, addMarkdown.mimeType, addMarkdown.description);
  addMarkdown = !renderInfo && !isBrowserStep && !imgs.length && !step.requestedInteraction;
  if (genericStep && addMarkdown && !step.completedInteractions.length) return null;
  mcpToolStep =
    (genericStep = renderInfo ? undefined : genericStep?.args) ??
    parseJsonObject(mcpToolStep?.toolCall?.argumentsJson);
  mcpToolStep = mcpToolStep?.intention || mcpToolStep?.intent;
  mcpToolStep = typeof mcpToolStep === "string" ? mcpToolStep.trim() : "";
  var markdownBlocks = [],
    parsedIntent = "";
  addMarkdown = (markdownText, includeMarkdown = true) => {
    if (markdownText?.trim()) {
      if (includeMarkdown) {
        markdownBlocks.push(markdownText);
      }
      markdownText = parseBrowserStepOutputJson(markdownText);
      parsedIntent ||= markdownText.intent;
      for (let screenshotUri of markdownText.uris) addImage(screenshotUri, true);
    }
  };
  for (var { block: block } of renderInfo?.contentBlocks ?? []) {
    if (block.case === "media")
      addImage(block.value.uri, false, undefined, block.value.mimeType, block.value.alt);
    if (block.case === "markdown") addMarkdown(block.value);
  }
  addMarkdown(renderInfo?.markdown, !renderInfo?.contentBlocks.length);
  block = hasDeniedPermission(step);
  addMarkdown = step.status === cortexPb.CortexStepStatus.CANCELED;
  isBrowserStep = formatStepRenderTitle(
    renderInfo
      ? {
          ...renderInfo,
          titlePrefix: "",
        }
      : undefined
  ).trim();
  var permissionTarget = step.requestedInteraction?.interaction,
    permissionDetails =
      permissionTarget?.case === "permission" ? permissionTarget.value : undefined;
  permissionTarget = block || addMarkdown ? getPermissionTarget(step) : "";
  permissionDetails =
    permissionDetails?.actionDescription || permissionDetails?.resource?.target || "";
  permissionTarget = (permissionTarget || permissionDetails).trim();
  toolName = getToolCallLabel({
    toolAction: genericStep?.toolAction || step.metadata?.toolAction,
    toolSummary: step.metadata?.toolSummary,
    toolName: toolName || "Browser",
    isRunning: isStepInProgress(step.status),
  });
  toolName =
    (isBrowserStep && isBrowserStep !== "script" ? isBrowserStep : mcpToolStep || parsedIntent) ||
    permissionTarget ||
    isBrowserStep ||
    toolName;
  renderInfo = (renderInfo?.titlePrefix ?? "").trim();
  if (step.status === cortexPb.CortexStepStatus.INTERRUPTED) {
    renderInfo = "Interrupted";
  }
  if (addMarkdown) {
    renderInfo = "Canceled";
  }
  if (block) {
    renderInfo = "Rejected";
  }
  genericStep = step.metadata?.sourceTrajectoryStepInfo?.stepIndex;
  return {
    id: genericStep !== undefined ? `step-${index}-${genericStep}` : `idx-${index}`,
    st: block ? cortexPb.CortexStepStatus.CANCELED : step.status,
    t: renderInfo && renderInfo !== "Browser" ? `${renderInfo} ${toolName}` : toolName,
    imgs: imgs,
    md: markdownBlocks,
  };
}
function useRecordedBrowserStepsView(conversationId, enabled = false) {
  var isEnabled = !(!conversationId || !enabled);
  enabled = useConversationId();
  var value = conversationId || enabled,
    optionalAgentStateProvider = useOptionalAgentStateProvider(
      isEnabled ? conversationId : undefined
    ),
    {
      raw: raw,
      total: total,
      run: run,
      ok: ok,
    } = useObservableSelector(
      optionalAgentStateProvider ?? noopStateProvider,
      browserStepsSliceSelector
    ),
    ref = React.useRef({}),
    length = raw?.length ?? 0,
    shouldLoadMore = isEnabled && ok && !run && total > length && length < 200;
  React.useEffect(() => {
    var requestPageUpdate = optionalAgentStateProvider?.requestPageUpdate,
      lastRequest = ref.current;
    if (
      shouldLoadMore &&
      requestPageUpdate &&
      (lastRequest.p !== optionalAgentStateProvider || lastRequest.c !== conversationId)
    ) {
      ref.current = {
        p: optionalAgentStateProvider,
        c: conversationId,
      };
      lastRequest = create(jetskiCortexPb.SliceSchema, {
        startIndex: -200,
      });
      requestPageUpdate(lastRequest).catch(() => {
        if (ref.current.p === optionalAgentStateProvider && ref.current.c === conversationId) {
          ref.current = {};
        }
      });
    }
  }, [shouldLoadMore, optionalAgentStateProvider, conversationId]);
  return React.useMemo(() => {
    if (!isEnabled) return null;
    var renderStatusMessage = (message) => (
      <div className="px-2 py-1 text-xs text-muted-foreground">{message}</div>
    );
    if (!ok) return renderStatusMessage("Loading browser steps\u2026");
    if (run) return renderStatusMessage("Browser task still running\u2026");
    var steps = [];
    for (let u = 0; u < length; u++) {
      let step = raw ? normalizeBrowserSubagentStep(raw[u], u) : null;
      if (step) {
        steps.push(step);
      }
    }
    if (!steps.length) return renderStatusMessage("No browser steps recorded");
    renderStatusMessage =
      total > length ? renderStatusMessage(`Showing latest ${steps.length} browser steps`) : null;
    return (
      <ConversationLocationProvider value={value}>
        <div className="flex flex-col gap-1">
          {renderStatusMessage}
          {steps.map((item) => (
            <BrowserSubagentStepItem key={item.id} e={item} />
          ))}
        </div>
      </ConversationLocationProvider>
    );
  }, [isEnabled, ok, run, raw, total, length, value]);
}
function BrowserSubagentStepItem({ e: step }) {
  var [isExpanded, setIsExpanded] = React.useState(false),
    markdown = useCortexStepHandler().renderers.markdown,
    statusIcon = step.st === cortexPb.CortexStepStatus.CANCELED,
    hasSupplementaryView = step.md.length > 0;
  statusIcon =
    statusIcon || step.st === cortexPb.CortexStepStatus.ERROR ? (
      <SymbolIcon
        name={statusIcon ? "cancel" : "error"}
        size={14}
        className={statusIcon ? "shrink-0 opacity-70" : "shrink-0 text-error"}
      />
    ) : (
      <BrowserFavicon size={14} className="shrink-0 opacity-70" />
    );
  var stepDisplayElement = step.imgs.length ? (
      <div data-testid="browser-subagent-step-media" className="mt-1 flex flex-wrap gap-2">
        {step.imgs.map((img, index) => (
          <BrowserStepScreenshotThumbnail key={`${index}-${img.u ?? ""}`} img={img} />
        ))}
      </div>
    ) : undefined,
    supplementaryView = hasSupplementaryView ? (
      <div className="flex flex-col gap-2 text-secondary-foreground">
        {step.md.map((item, key) =>
          React.createElement(
            markdown,
            {
              key: key,
              disableMath: true,
            },
            item
          )
        )}
      </div>
    ) : null,
    handleToggle = () => {
      setIsExpanded((prev) => !prev);
    };
  return (
    <ExpandableStepCard
      testId="browser-subagent-step"
      loading={isStepInProgress(step.st)}
      status={step.st}
      title={
        <div className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-muted-foreground">
          {statusIcon}
          <span className="truncate min-w-0" title={step.t}>
            {step.t}
          </span>
        </div>
      }
      stepDisplayElement={stepDisplayElement}
      supplementaryView={supplementaryView}
      cta={null}
      isExpanded={hasSupplementaryView ? isExpanded : undefined}
      onToggle={hasSupplementaryView ? handleToggle : undefined}
      hasSupplementaryView={hasSupplementaryView}
    />
  );
}
function BrowserStepScreenshotThumbnail({ img: img }) {
  var [isModalOpen, setIsModalOpen] = React.useState(false),
    { stepHandler: stepHandler } = useCortexStepHandler(),
    featureManager = useFeatureManager(),
    conversationId = useConversationId(),
    rawUri = isRemoteCustomizations(featureManager.get("customizations")),
    blobUrl = useArtifactFileAccessMode() === "readFile" || rawUri,
    src = React.useMemo(
      () =>
        (img.m ? getInlineMediaDataUrl(img.m) : "").replace(/^data:\s*;/, "data:image/png;") ||
        undefined,
      [img.m]
    ),
    inlineUrl =
      (rawUri = img.m?.uri.trim() || img.u?.trim() || undefined) &&
      INLINE_IMAGE_URL_REGEX.test(rawUri)
        ? rawUri
        : undefined,
    isBrainArtifact =
      !src && !inlineUrl && isConversationBrainArtifactPath(rawUri, conversationId, img.sb);
  stepHandler = featureManager.get("resolveUrl") ?? stepHandler?.resolveArtifactUrl;
  stepHandler = !blobUrl && isBrainArtifact && rawUri ? stepHandler?.(rawUri)?.trim() : "";
  featureManager =
    !!stepHandler &&
    (INLINE_IMAGE_URL_REGEX.test(stepHandler) || STATIC_ARTIFACT_URL_REGEX.test(stepHandler));
  blobUrl = isBrainArtifact && !featureManager ? rawUri : undefined;
  var mimeType = img.mime.trim() || "image/png";
  ({ blobUrl: blobUrl } = useFileBlobUrl(blobUrl, undefined, mimeType, conversationId));
  return (src = src ?? inlineUrl ?? (featureManager ? stepHandler : undefined) ?? blobUrl) ? (
    <>
      <button
        type="button"
        aria-label={img.alt || "Open browser screenshot"}
        onClick={(event) => {
          event.stopPropagation();
          setIsModalOpen(true);
        }}
        className="group relative inline-flex max-w-[250px] cursor-pointer rounded border-0 bg-transparent p-0 text-left"
      >
        <img
          src={src}
          alt={img.alt || "Browser screenshot"}
          className="h-auto max-h-[180px] w-full rounded border border-border object-contain"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1.5 top-1.5 flex items-center justify-center rounded bg-card p-1 text-foreground backdrop-blur-sm can-hover:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-within:opacity-100 transition-opacity"
        >
          <SymbolIcon name="zoom_out_map" size={14} />
        </span>
      </button>
      {isModalOpen && (
        <MediaModal
          media={isBrainArtifact ? (img.m ?? null) : null}
          src={src}
          mediaType="image"
          originalFilePath={isBrainArtifact ? rawUri : undefined}
          conversationId={conversationId}
          isOpen
          onClose={() => {
            setIsModalOpen(false);
          }}
        />
      )}
    </>
  ) : null;
}
export function useBrowserSubagentIntents(conversationId, enabled = true) {
  var getSnapshot = React.useCallback(
    () =>
      enabled && conversationId
        ? (activeBrowserAgentManager?.getSubagentStepIntents(conversationId) ?? EMPTY_STEP_INTENTS)
        : EMPTY_STEP_INTENTS,
    [conversationId, enabled]
  );
  return React.useSyncExternalStore(subscribeBrowserAgentManager, getSnapshot);
}
export function useLatestBrowserIntentText(sections, enabled = true) {
  var getSnapshot = React.useCallback(() => {
    if (enabled && sections) {
      var manager = activeBrowserAgentManager;
      if (manager) {
        var latestId = -1;
        for (let sectionId of sections.split("\n")) {
          if (!sectionId) continue;
          var intents = manager.getSubagentStepIntents(sectionId);
          if (
            intents.length > 0 &&
            ((intents = intents[intents.length - 1]), intents.id >= latestId)
          ) {
            latestId = intents.id;
            var text = intents.text;
          }
        }
        return text;
      }
    }
  }, [sections, enabled]);
  return React.useSyncExternalStore(subscribeBrowserAgentManager, getSnapshot);
}
export function getBrowserStepCount(intents) {
  return intents.length === 0
    ? 0
    : Math.max(intents[intents.length - 1].index ?? 0, intents.length);
}
export function formatBrowserStepCount(browserStepCount) {
  return browserStepCount === 1 ? "1 browser step" : `${browserStepCount} browser steps`;
}
export function createLiveBrowserView() {
  return {
    type: "customView",
    customView: {
      customPaneKey: "agentsLive",
      serializedInputs: "{}",
    },
  };
}
export function isLiveBrowserPaneEnabled(featureManager) {
  if (!featureManager.get("liveBrowserView")) return false;
  featureManager = featureManager.get("customSidePanels");
  return typeof featureManager === "object" &&
    featureManager !== null &&
    "has" in featureManager &&
    typeof featureManager.has === "function"
    ? featureManager.has("agentsLive")
    : false;
}
export function notifyLiveBrowserConvoSelect(conversationId) {
  if ((conversationId = conversationId.trim()))
    for (let listener of [...liveBrowserConvoSelectListeners]) listener(conversationId);
}
function normalizeConversationKey(agentConversationId) {
  return (
    ((agentConversationId || "").trim().split("/").pop() ?? "").replace(/-/g, "").toLowerCase() ||
    agentConversationId.trim()
  );
}
function rebuildBrowserStepSnapshot(entry) {
  if (entry.records.size === 0) entry.snapshot = snapshot;
  else {
    var snapshot2 = [];
    for (let [key, value] of entry.records) {
      let rawKey = key,
        record = value;
      snapshot2.push(
        record.baseline !== undefined
          ? {
              rawKey: rawKey,
              seq: record.seq,
              baseline: record.baseline,
            }
          : {
              rawKey: rawKey,
              seq: record.seq,
            }
      );
    }
    entry.snapshot = snapshot2;
  }
}
function notifySubagentStepListeners(conversationKey) {
  if ((subagentNotifyDepthMap.get(conversationKey) ?? 0) > 0)
    dirtySubagentConversations.add(conversationKey);
  else if (
    (conversationKey = browserStepSubscribersByConvo.get(conversationKey)) &&
    conversationKey.size !== 0
  )
    for (let listener of [...conversationKey]) listener();
}
function recordActiveBrowserStep(agentConversationId, stepKey) {
  if (agentConversationId && stepKey) {
    var conversationKey = normalizeConversationKey(agentConversationId);
    if (conversationKey) {
      var entry = activeBrowserStepRecords.get(conversationKey);
      if (!entry) {
        entry = {
          records: new Map(),
          snapshot: snapshot,
        };
        activeBrowserStepRecords.set(conversationKey, entry);
      }
      var record = entry.records.get(stepKey);
      if (record) {
        record.count += 1;
      } else {
        entry.records.set(stepKey, {
          count: 1,
          seq: nextBrowserStepSeq++,
        });
        rebuildBrowserStepSnapshot(entry);
        dirtySubagentConversations.add(conversationKey);
      }
      subagentNotifyDepthMap.set(
        conversationKey,
        (subagentNotifyDepthMap.get(conversationKey) ?? 0) + 1
      );
      try {
        for (let listener of [...browserStepRecordedListeners])
          listener(agentConversationId, stepKey);
      } finally {
        agentConversationId = (subagentNotifyDepthMap.get(conversationKey) ?? 1) - 1;
        if (agentConversationId <= 0) {
          subagentNotifyDepthMap.delete(conversationKey);
          if (dirtySubagentConversations.delete(conversationKey)) {
            notifySubagentStepListeners(conversationKey);
          }
        } else {
          subagentNotifyDepthMap.set(conversationKey, agentConversationId);
        }
      }
    }
  }
}
export function isBrowserSubagentWebviewEnabled(featureManager) {
  return (
    featureManager.get("browserSubagentWebview") === true ||
    (!!featureManager.get("liveBrowserView") &&
      featureManager.get("browserSubagentWebviewUx") === true)
  );
}
export function useShowBrowserSubagents(agentConversationId) {
  var featureManager = useFeatureManager(),
    { conversationId: conversationId, location: conversationLocation } =
      React.useContext(ConversationContext);
  featureManager =
    isBrowserSubagentWebviewEnabled(featureManager) ||
    featureManager.get("browserSubagentGlicHost")?.enabled === true ||
    isRemoteCustomizations(featureManager.get("customizations"));
  var conversationBoolSelector = useConversationBoolSelector(
    !featureManager && agentConversationId && agentConversationId !== conversationId
      ? agentConversationId
      : undefined,
    selectIsCloudConversation
  );
  return (
    featureManager ||
    ((!agentConversationId || agentConversationId === conversationId) &&
      conversationLocation === "remote") ||
    conversationBoolSelector
  );
}
function isBrowserAgentTitlePart(value) {
  return value.subtitle === "browser" || (!value.subtitle && value.title === "browser");
}
function formatBrowserRole(role) {
  return (role = role?.trim()) && role.toLowerCase() !== "browser" ? role : "Browser Use";
}
function useConversationBoolSelector(conversationId, selector) {
  var store = React.useContext(ReactReduxContext)?.store,
    canSubscribe = !(!conversationId || !store),
    subscribe = React.useCallback(
      (listener) => (canSubscribe && store ? store.subscribe(listener) : () => {}),
      [canSubscribe, store]
    );
  return React.useSyncExternalStore(canSubscribe ? subscribe : noopConvoStoreSubscribe, () =>
    canSubscribe && store && conversationId ? selector(store.getState(), conversationId) : false
  );
}
function BrowserSubagentRow({
  conversationId: conversationId,
  title: title,
  stepStatus: stepStatus,
}) {
  var featureManager = useFeatureManager(),
    intents = useBrowserSubagentIntents(conversationId),
    handleClick = useConversationBoolSelector(conversationId, selectIsConversationActive),
    isCanceled = useConversationBoolSelector(conversationId, selectIsCascadeUserCanceled),
    [isExpanded, setIsExpanded] = React.useState(false),
    handleToggle = React.useCallback(() => {
      setIsExpanded((prev) => !prev);
    }, []),
    loading = stepStatus !== undefined && isStepInProgress(stepStatus);
  isCanceled = stepStatus === cortexPb.CortexStepStatus.CANCELED || isCanceled;
  var roleLabel = formatBrowserRole(title);
  title = !loading && !handleClick && (intents.length > 0 || !!conversationId);
  if (!title && isExpanded) {
    setIsExpanded(false);
  }
  featureManager =
    !title && !isCanceled && (loading || handleClick) && isLiveBrowserPaneEnabled(featureManager);
  handleClick = React.useCallback(() => {
    var agentsPane = conversationId?.trim();
    if (agentsPane) {
      notifyLiveBrowserConvoSelect(agentsPane);
    }
    agentsPane = Reflect.get(globalThis, "__agyAgentsPane");
    if (typeof agentsPane === "object" && agentsPane !== null) {
      let openFn = Reflect.get(agentsPane, "open");
      if (typeof openFn === "function") {
        openFn.call(agentsPane);
      }
    }
  }, [conversationId]);
  var recordedBrowserStepsView = useRecordedBrowserStepsView(
    conversationId,
    title && !intents.length && isExpanded
  );
  roleLabel = `${loading ? "Starting" : "Started"} ${roleLabel}`;
  isCanceled = (
    <>
      <SymbolIcon
        name={isCanceled ? "cancel" : "language"}
        size={16}
        className="shrink-0 opacity-50"
        data-testid={isCanceled ? "agent-status-canceled" : "agent-status-done"}
      />
      <span className="truncate min-w-0">{roleLabel}</span>
    </>
  );
  return (
    <ExpandableStepCard
      testId="browser-subagent-row"
      loading={loading}
      status={stepStatus}
      title={
        featureManager ? (
          <button
            type="button"
            data-testid="browser-subagent-open-live"
            onClick={handleClick}
            className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer bg-transparent border-0 p-0 text-left"
          >
            {isCanceled}
          </button>
        ) : (
          <div className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-muted-foreground group-hover:text-foreground transition-colors">
            {isCanceled}
          </div>
        )
      }
      supplementaryView={
        title ? (
          <div data-testid="browser-subagent-steps">
            {recordedBrowserStepsView ?? (
              <BrowserSubagentStepsList intents={intents} running={false} showAll />
            )}
          </div>
        ) : null
      }
      cta={null}
      isExpanded={title ? isExpanded : undefined}
      onToggle={title ? handleToggle : undefined}
      hasSupplementaryView={title}
    />
  );
}
function syncInfiniteAnimationPhase(animation) {
  var computedTiming = animation.effect?.getComputedTiming?.();
  if (
    animation.startTime !== 0 &&
    computedTiming?.iterations === Infinity &&
    (Number(computedTiming.delay) || 0) <= 0
  ) {
    animation.startTime = 0;
  }
}
export function installAnimationPhaseSync() {
  var doc = document,
    defaultView = doc.defaultView ?? window,
    set = new Set(),
    rafId = 0,
    flushAnimations = () => {
      rafId = 0;
      var animations = [];
      for (let element of set)
        if (element.isConnected)
          for (let anim of element.getAnimations?.() ?? []) animations.push(anim);
      set.clear();
      for (let pendingAnimation of animations) syncInfiniteAnimationPhase(pendingAnimation);
    };
  for (let animation of doc.getAnimations?.() ?? []) syncInfiniteAnimationPhase(animation);
  var handleAnimationStart = (event) => {
    if (event.target instanceof Element && SYNCED_ANIMATION_NAMES.has(event.animationName)) {
      set.add(event.target);
      rafId ||= defaultView.requestAnimationFrame(flushAnimations);
    }
  };
  doc.addEventListener("animationstart", handleAnimationStart, {
    capture: true,
    passive: true,
  });
  return () => {
    if (rafId) {
      defaultView.cancelAnimationFrame(rafId);
    }
    doc.removeEventListener("animationstart", handleAnimationStart, {
      capture: true,
    });
  };
}
function formatSubagentApprovalPrompt(firstWaitingStep) {
  var interaction = firstWaitingStep?.requestedInteraction?.interaction;
  return (firstWaitingStep =
    (interaction?.case === "permission" ? interaction.value.resource?.target : undefined) ||
    (firstWaitingStep ? getStepDisplayTitle(firstWaitingStep) : ""))
    ? `Wants to run: ${firstWaitingStep}`
    : "Needs your approval";
}
function CoordinatorWorkerCard({
  conversationId: conversationId,
  title: title,
  subtitle: subtitle,
  loading: loading,
  canceled: canceled,
}) {
  var logClickEvent = useLogClickEvent(),
    { stepHandler: stepHandler } = useCortexStepHandler(),
    cancelCascade = useCancelCascade(),
    subagentSummary = useSubagentSummary(conversationId),
    hideSubagents = useFeatureManager().get("conversationView")?.hideSubagents ?? false,
    [isStopping, setIsStopping] = React.useState(false);
  if (
    isStopping &&
    subagentSummary &&
    subagentSummary.status !== cortexPb.CortexStepStatus.RUNNING
  ) {
    setIsStopping(false);
  }
  var isPendingUserInteraction = useIsCascadeUserCanceled(conversationId),
    latestLine = !!subagentSummary?.killed,
    toolName = !canceled && !latestLine && !isStopping,
    isLoading =
      toolName &&
      !!conversationId &&
      ((!!conversationId && !subagentSummary && !!loading) ||
        subagentSummary?.status === cortexPb.CortexStepStatus.RUNNING);
  canceled = canceled || isStopping || isPendingUserInteraction;
  loading = !canceled && !latestLine && !!loading && (!conversationId || !subagentSummary);
  isPendingUserInteraction =
    !!subagentSummary?.needsAttention && toolName && !isPendingUserInteraction;
  toolName = subagentSummary?.firstWaitingStep?.metadata?.toolCall?.name;
  latestLine = useObservableSelector(
    useOptionalAgentStateProvider(
      isLoading && !isPendingUserInteraction ? conversationId : undefined
    ) ?? noopStateProvider,
    latestStepTitleSelector
  );
  latestLine = isPendingUserInteraction
    ? formatSubagentApprovalPrompt(subagentSummary?.firstWaitingStep)
    : isLoading
      ? latestLine
      : "";
  var isGenericSubtitle = !subtitle || subtitle.toLowerCase() === "self",
    fallbackSubtitle = isGenericSubtitle ? "Subagent" : subtitle,
    title2 =
      (title &&
      title.trim().length > 0 &&
      title.toLowerCase() !== "self" &&
      title.toLowerCase() !== fallbackSubtitle.toLowerCase()
        ? title
        : undefined) || fallbackSubtitle,
    isClickable = !!conversationId && !hideSubagents,
    handleOpenSubagent = React.useCallback(() => {
      if (conversationId) {
        logClickEvent(analyticsEvents.VIEW_SUBAGENT_FROM_CHAT, "agent_card");
        stepHandler?.onViewSubagent?.({
          conversationId: conversationId,
          subagentName: (isGenericSubtitle && subagentSummary?.subagentName) || fallbackSubtitle,
          toolSummary: title2 || "",
        });
      }
    }, [
      conversationId,
      title2,
      fallbackSubtitle,
      isGenericSubtitle,
      subagentSummary?.subagentName,
      logClickEvent,
      stepHandler,
    ]);
  title = React.useCallback(
    (event) => {
      if (!(
        !isClickable ||
        event.target !== event.currentTarget ||
        (event.key !== "Enter" && event.key !== " ")
      )) {
        event.preventDefault();
        handleOpenSubagent();
      }
    },
    [handleOpenSubagent, isClickable]
  );
  return (
    <div className="relative w-full max-w-[420px] group/agent-card">
      <div
        role={isClickable ? "button" : undefined}
        tabIndex={isClickable ? 0 : undefined}
        data-testid="coordinator-worker-card"
        className={joinClassNames(
          "transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          "w-full rounded-2xl border px-3 py-2",
          isPendingUserInteraction
            ? "!border-warning/45 bg-warning/[0.09]"
            : "!border-transparent bg-muted",
          isLoading && "pr-10",
          isClickable ? "cursor-pointer" : "cursor-default",
          isClickable && !isPendingUserInteraction && "hover:bg-muted/70"
        )}
        onClick={isClickable ? handleOpenSubagent : undefined}
        onKeyDown={title}
      >
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5 h-5">
            {loading ? (
              <div className="flex h-4 w-4 flex-none items-center justify-center">
                <LoadingSpinner size={12} className="text-muted-foreground shrink-0" />
              </div>
            ) : (
              <AgentStatusIcon
                isPendingUserInteraction={isPendingUserInteraction}
                toolName={toolName}
                isLoading={isLoading}
                isUnread={false}
                idleFallback={
                  subagentSummary?.killed ? (
                    <SymbolIcon name="block" size={16} className="shrink-0 opacity-50" />
                  ) : canceled ? (
                    <SymbolIcon name="cancel" size={16} className="shrink-0 opacity-50" />
                  ) : (
                    <SymbolIcon name="check_circle" size={16} className="shrink-0 opacity-50" />
                  )
                }
              />
            )}
            <span
              data-testid="coordinator-card-title"
              title={title2}
              className="text-base truncate flex-1 min-w-0"
            >
              {title2}
            </span>
          </div>
          {latestLine && (
            <div
              data-testid="coordinator-card-latest-line"
              className={joinClassNames(
                "pl-[22px] text-sm truncate",
                isPendingUserInteraction ? "text-warning" : "text-muted-foreground"
              )}
            >
              {latestLine}
            </div>
          )}
        </div>
      </div>
      {isLoading && (
        <Button
          variant="ghost"
          size="icon"
          onClick={(clickEvent) => {
            clickEvent.stopPropagation();
            logClickEvent(analyticsEvents.STEP_REJECT, "agent_stop_button_chat");
            if ((clickEvent = conversationId ? cancelCascade(conversationId) : undefined)) {
              setIsStopping(true);
              clickEvent.catch(() => {
                setIsStopping(false);
              });
            }
          }}
          data-testid="coordinator-worker-stop"
          tooltip="Stop Subagent"
          aria-label={`Stop ${title2}`}
          className="absolute top-1/2 -translate-y-1/2 right-2 can-hover:opacity-0 group-hover/agent-card:opacity-100 group-focus-within/agent-card:opacity-100 focus-within:opacity-100"
        >
          <SymbolIcon name="stop_circle" size={18} />
        </Button>
      )}
    </div>
  );
}
function CoordinatorWorkerCardList({ agents: agents, loading: loading, canceled: canceled }) {
  return (
    <div className="flex flex-col gap-1">
      {agents.map((item, index) => (
        <CoordinatorWorkerCard
          key={item.conversationId || index}
          conversationId={item.conversationId}
          title={item.title}
          subtitle={item.subtitle}
          loading={loading}
          canceled={canceled}
        />
      ))}
    </div>
  );
}
function stripBrowserRoleSuffix(role) {
  role = role.trim();
  return role === "(browser)"
    ? {
        role: "",
        hadBrowserSuffix: true,
      }
    : role.endsWith(" (browser)")
      ? {
          role: role.slice(0, -10).trim(),
          hadBrowserSuffix: true,
        }
      : {
          role: role,
          hadBrowserSuffix: false,
        };
}
function getExternalChildTrajectoryIds(externalSummaries, parentId) {
  var childrenByParent = externalChildrenByParentCache.get(externalSummaries);
  if (!childrenByParent) {
    childrenByParent = new Map();
    for (let trajectoryId in externalSummaries) {
      if (!Object.hasOwn(externalSummaries, trajectoryId)) continue;
      let parentConversationId =
        externalSummaries[trajectoryId]?.trajectoryMetadata?.parentConversationId;
      if (!parentConversationId) continue;
      let childIds = childrenByParent.get(parentConversationId);
      if (childIds) {
        childIds.push(trajectoryId);
      } else {
        childrenByParent.set(parentConversationId, [trajectoryId]);
      }
    }
    externalChildrenByParentCache.set(externalSummaries, childrenByParent);
  }
  return childrenByParent.get(parentId);
}
function findEncodedBrowserSubagentMatch(encoded, directId, parentId, rawTarget, strippedRole) {
  var trajectorySummaries = encoded?.trajectorySummaries;
  if (trajectorySummaries) {
    if (directId)
      return (trajectorySummaries = (
        trajectorySummaries.summaries?.[directId] ??
        trajectorySummaries.externalSummaries?.[directId]
      )?.trajectoryMetadata?.subagentSpec)
        ? `match\u0000${directId}\0${trajectorySummaries.typeName ?? ""}\0${trajectorySummaries.role ?? ""}`
        : undefined;
    if (parentId && rawTarget !== undefined && strippedRole !== undefined) {
      var vetoed = false,
        exactMatch,
        exactMatchCount = 0,
        formattedMatch,
        formattedMatchCount = 0,
        trimmedTarget = rawTarget.trim(),
        formattedTargetRole = formatBrowserRole(strippedRole);
      directId = (childId, summary) => {
        if (!vetoed && summary && (summary = summary.trajectoryMetadata?.subagentSpec)) {
          var typeName = (summary.typeName ?? "").trim(),
            role = (summary.role ?? "").trim();
          if (typeName && typeName !== "browser") {
            if (role === trimmedTarget) {
              vetoed = true;
            }
          } else {
            if (typeName === "browser") {
              childId = `match\u0000${childId}\0${summary.typeName ?? ""}\0${summary.role ?? ""}`;
              if (role === strippedRole && ++exactMatchCount === 1) {
                exactMatch = childId;
              }
              if (
                formatBrowserRole(summary.role) === formattedTargetRole &&
                ++formattedMatchCount === 1
              ) {
                formattedMatch = childId;
              }
            }
          }
        }
      };
      if (trajectorySummaries.summaries)
        for (let trajectoryId of selectChildTrajectoryIds(encoded, parentId))
          directId(trajectoryId, trajectorySummaries.summaries[trajectoryId]);
      if (
        !trajectorySummaries.summaries?.[parentId] &&
        !trajectorySummaries.indexes?.byParent?.[parentId] &&
        trajectorySummaries.externalSummaries &&
        (encoded = getExternalChildTrajectoryIds(trajectorySummaries.externalSummaries, parentId))
      )
        for (let externalChildId of encoded) {
          if (!trajectorySummaries.summaries?.[externalChildId])
            directId(externalChildId, trajectorySummaries.externalSummaries[externalChildId]);
        }
      return vetoed
        ? "veto"
        : exactMatchCount > 0
          ? exactMatchCount === 1
            ? exactMatch
            : undefined
          : formattedMatchCount === 1
            ? formattedMatch
            : undefined;
    }
  }
}
function useLookupBrowserSubagent(directId, parentId, rawTarget, strippedRole) {
  var store = React.useContext(ReactReduxContext)?.store,
    canLookup = !(
      !store || !(directId || (parentId && rawTarget !== undefined && strippedRole !== undefined))
    ),
    ref = React.useRef(null),
    matchResult = React.useCallback(
      (listener) => (canLookup && store ? store.subscribe(listener) : () => {}),
      [canLookup, store]
    ),
    getSnapshot = React.useCallback(() => {
      if (canLookup && store) {
        var encoded = store.getState(),
          externalSummaries = encoded?.trajectorySummaries,
          summaries = externalSummaries?.summaries;
        externalSummaries = externalSummaries?.externalSummaries;
        var cached = ref.current;
        if (
          cached &&
          cached.summaries === summaries &&
          cached.externalSummaries === externalSummaries &&
          cached.directId === directId &&
          cached.parentId === parentId &&
          cached.rawTarget === rawTarget &&
          cached.strippedRole === strippedRole
        )
          return cached.encoded;
        encoded = findEncodedBrowserSubagentMatch(
          encoded,
          directId,
          parentId,
          rawTarget,
          strippedRole
        );
        ref.current = {
          summaries: summaries,
          externalSummaries: externalSummaries,
          directId: directId,
          parentId: parentId,
          rawTarget: rawTarget,
          strippedRole: strippedRole,
          encoded: encoded,
        };
        return encoded;
      }
    }, [canLookup, store, directId, parentId, rawTarget, strippedRole]);
  matchResult = React.useSyncExternalStore(
    canLookup ? matchResult : noopStoreSubscribe3,
    getSnapshot
  );
  if (matchResult === undefined)
    return {
      vetoed: false,
      conversationId: directId,
    };
  if (matchResult === "veto")
    return {
      vetoed: true,
    };
  matchResult = matchResult.slice(6);
  getSnapshot = matchResult.indexOf("\x00");
  var secondSepIndex = matchResult.indexOf("\x00", getSnapshot + 1);
  return {
    vetoed: false,
    conversationId: directId ?? (matchResult.slice(0, getSnapshot) || undefined),
    spec: {
      typeName: matchResult.slice(getSnapshot + 1, secondSepIndex),
      role: matchResult.slice(secondSepIndex + 1),
    },
  };
}
function useResolveBrowserSubagentRef(enabled, directId, resolvedRole, metadata) {
  directId = enabled ? directId : undefined;
  var stripped =
    enabled && !directId && resolvedRole !== undefined
      ? stripBrowserRoleSuffix(resolvedRole)
      : undefined;
  metadata =
    stripped?.hadBrowserSuffix === true
      ? metadata?.sourceTrajectoryStepInfo?.cascadeId?.trim() || undefined
      : undefined;
  metadata = useLookupBrowserSubagent(
    directId,
    metadata,
    metadata ? resolvedRole : undefined,
    metadata ? stripped?.role : undefined
  );
  if (enabled && !metadata.vetoed) {
    enabled = metadata.conversationId;
    directId = metadata.spec;
    if ((stripped = directId?.typeName.trim())) {
      if (stripped !== "browser") resolvedRole = undefined;
      else {
        stripped = resolvedRole?.trim();
        resolvedRole =
          resolvedRole !== undefined && stripped !== "" && stripped !== enabled
            ? stripBrowserRoleSuffix(resolvedRole).role
            : (directId?.role ?? "");
        resolvedRole = formatBrowserRole(resolvedRole);
      }
    } else if (resolvedRole !== undefined) {
      resolvedRole = stripBrowserRoleSuffix(resolvedRole);
      resolvedRole = resolvedRole.hadBrowserSuffix
        ? formatBrowserRole(resolvedRole.role)
        : undefined;
    } else resolvedRole = undefined;
    return resolvedRole
      ? {
          conversationId: metadata.conversationId,
          resolvedRole: resolvedRole,
        }
      : undefined;
  }
}
function useResolveIncomingBrowserMessage(params) {
  var senderId = params.step,
    metadata = params.metadata,
    title = params.title;
  params =
    params.enabled && typeof title === "string" && title.startsWith("Message from ")
      ? title.slice(13)
      : undefined;
  senderId =
    params !== undefined
      ? senderId.eventType === "task_notification"
        ? {
            excluded: true,
          }
        : (senderId =
              (senderId.agentMessage?.sender ?? "").trim() ||
              AGENT_MESSAGE_SENDER_REGEX.exec(senderId.message ?? "")?.[1]?.trim())
          ? senderId === "system" || senderId === "user" || senderId.includes("/task-")
            ? {
                excluded: true,
              }
            : {
                senderId: senderId,
                excluded: false,
              }
          : {
              excluded: false,
            }
      : undefined;
  return (metadata = useResolveBrowserSubagentRef(
    !(params === undefined || !senderId || senderId.excluded),
    senderId?.senderId,
    params,
    metadata
  ))
    ? {
        conversationId: metadata.conversationId,
        title: `Message from ${metadata.resolvedRole}`,
      }
    : undefined;
}
function useResolveOutgoingBrowserMessage(params) {
  var enabled = params.enabled,
    step = params.step,
    metadata = params.metadata,
    rawTarget = params.rawTarget,
    textPrefix = params.textPrefix,
    loading = params.loading;
  params = params.status;
  if (enabled) {
    let rawPayloadRecipient;
    var recipient;
    if (!(recipient = step.args?.Recipient?.trim() || step.result?.metadata?.recipient?.trim())) {
      a: {
        if (
          (step = step.result?.payload) &&
          step.typeUrl.endsWith("/exa.cortex.core.tools.SendMessage") &&
          step.value.length !== 0
        )
          try {
            let binaryReader = new BinaryReader(step.value),
              decodedRecipient;
            for (; binaryReader.pos < binaryReader.len;) {
              let [fieldNumber, wireType] = binaryReader.tag();
              if (fieldNumber === 1 && wireType === 2) {
                decodedRecipient = binaryReader.string();
              } else {
                binaryReader.skip(wireType, fieldNumber);
              }
            }
            var payloadRecipient = decodedRecipient || undefined;
            break a;
          } catch {}
        payloadRecipient = undefined;
      }
      recipient =
        (rawPayloadRecipient = payloadRecipient) == null ? undefined : rawPayloadRecipient.trim();
    }
    let rawJsonRecipient;
    if (!(payloadRecipient = recipient)) {
      a: {
        if (
          (payloadRecipient =
            metadata?.modifiedToolCall?.argumentsJson || metadata?.toolCall?.argumentsJson)
        )
          try {
            let parsedArgs = JSON.parse(payloadRecipient);
            if (
              typeof parsedArgs === "object" &&
              parsedArgs !== null &&
              "Recipient" in parsedArgs &&
              typeof parsedArgs.Recipient === "string"
            ) {
              var recipientId = parsedArgs.Recipient;
              break a;
            }
          } catch {}
        recipientId = undefined;
      }
      payloadRecipient =
        (rawJsonRecipient = recipientId) == null ? undefined : rawJsonRecipient.trim();
    }
    recipientId = (recipientId = payloadRecipient)
      ? recipientId === "@children" || recipientId.includes("/task-")
        ? {
            excluded: true,
          }
        : {
            recipientId: recipientId,
            excluded: false,
          }
      : {
          excluded: false,
        };
  } else recipientId = undefined;
  if (
    (enabled = useResolveBrowserSubagentRef(
      !(!enabled || !recipientId || recipientId.excluded),
      recipientId?.recipientId,
      rawTarget,
      metadata
    ))
  )
    return {
      conversationId: enabled.conversationId,
      title: `${textPrefix || (loading || params !== cortexPb.CortexStepStatus.DONE ? "Messaging" : "Messaged")} ${enabled.resolvedRole}`,
    };
}
function useLatestBrowserFavicon(conversationId, enabled) {
  var isEnabled = !(!enabled || !conversationId);
  enabled = React.useCallback(() => {
    if (isEnabled && conversationId)
      return activeBrowserAgentManager?.getSubagentStepIntents(conversationId).at(-1)
        ?.faviconDataUrl;
  }, [isEnabled, conversationId]);
  return React.useSyncExternalStore(
    isEnabled ? subscribeBrowserAgentManager : noopStoreSubscribe3,
    enabled
  );
}
function BrowserSubagentMessageTitle({
  conversationId: conversationId,
  title: title,
  canceled = false,
}) {
  conversationId = useLatestBrowserFavicon(conversationId, !canceled);
  return (
    <div className="flex min-w-0 items-center gap-1.5 overflow-hidden whitespace-nowrap text-muted-foreground group-hover:text-foreground transition-colors">
      {canceled ? (
        <SymbolIcon
          name="cancel"
          size={16}
          className="shrink-0 opacity-50"
          data-testid="agent-status-canceled"
        />
      ) : (
        <BrowserFavicon
          faviconDataUrl={conversationId}
          size={16}
          className="shrink-0 opacity-50"
          data-testid="agent-status-done"
        />
      )}
      <span className="truncate min-w-0" title={title}>
        {title}
      </span>
    </div>
  );
}
function getSchemaPropertyDefaultValue(propertySchema) {
  if ("default" in propertySchema && propertySchema.default !== undefined)
    return propertySchema.default;
  switch (propertySchema.type) {
    case "string":
      return "";
    case "number":
    case "integer":
      return 0;
    case "boolean":
      return false;
    case "array":
      return [];
  }
}
function isElicitationObjectSchema(schema) {
  if (
    schema === null ||
    typeof schema !== "object" ||
    Array.isArray(schema) ||
    schema.type !== "object" ||
    (schema.required !== undefined && !Array.isArray(schema.required))
  )
    return false;
  if (schema.properties !== undefined) {
    if (
      typeof schema.properties !== "object" ||
      schema.properties === null ||
      Array.isArray(schema.properties)
    )
      return false;
    for (let key of Object.keys(schema.properties)) {
      let propSchema = schema.properties[key];
      if (typeof propSchema !== "object" || propSchema === null || Array.isArray(propSchema))
        return false;
    }
  }
  return true;
}
function SubagentRefLink({
  conversationId: conversationId,
  title: title,
  subtitle: subtitle,
  canceled: canceled,
}) {
  var logClickEvent = useLogClickEvent(),
    activityState = useFeatureManager(),
    displayMeta = useShowBrowserSubagents(useAgentConversationId())
      ? subtitle
        ? SUBAGENT_DISPLAY_META.get(subtitle)
        : undefined
      : undefined,
    isClickable = activityState.get("conversationView")?.hideSubagents ?? false,
    { stepHandler: stepHandler } = useCortexStepHandler();
  activityState = useCascadeActivityState(conversationId);
  var isCascadeKilled = useIsCascadeKilled(conversationId),
    isCanceled = useIsCascadeUserCanceled(conversationId);
  isCanceled = canceled || isCanceled;
  var isLoading =
    (canceled = !canceled && !isCascadeKilled) && (!conversationId || !!activityState?.isLoading);
  isClickable = !!conversationId && !isClickable;
  var id = React.useId(),
    tooltipText = title || subtitle || "Subagent",
    displayLabel = displayMeta
      ? subtitle === "browser"
        ? formatBrowserRole(title)
        : displayMeta.label
      : tooltipText;
  tooltipText = isClickable
    ? title && subtitle
      ? `Open Subagent: ${title} (${subtitle})`
      : `Open Subagent: ${tooltipText}`
    : undefined;
  var handleClick = React.useCallback(
      (event) => {
        event?.stopPropagation();
        if (conversationId) {
          logClickEvent(analyticsEvents.VIEW_SUBAGENT_FROM_CHAT, "agent_ref");
          stepHandler?.onViewSubagent?.({
            conversationId: conversationId,
            subagentName: subtitle || "",
            toolSummary: title || "",
          });
        }
      },
      [conversationId, subtitle, title, logClickEvent, stepHandler]
    ),
    handleKeyDown = React.useCallback(
      (keyEvent) => {
        if (!(
          keyEvent.target !== keyEvent.currentTarget ||
          (keyEvent.key !== "Enter" && keyEvent.key !== " ")
        )) {
          keyEvent.preventDefault();
          keyEvent.stopPropagation();
          handleClick();
        }
      },
      [handleClick]
    );
  return (
    <>
      <div
        role={isClickable ? "button" : undefined}
        tabIndex={isClickable ? 0 : undefined}
        aria-label={isClickable ? tooltipText : undefined}
        data-tooltip-id={tooltipText ? id : undefined}
        className={`inline-flex items-center gap-1 max-w-full overflow-hidden rounded-sm ${isClickable ? "group/agent-ref cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" : ""}`}
        onClick={isClickable ? handleClick : undefined}
        onKeyDown={isClickable ? handleKeyDown : undefined}
      >
        <AgentStatusIcon
          isPendingUserInteraction={canceled && !!activityState?.isPendingUserInteraction}
          toolName={activityState?.toolName}
          isLoading={isLoading}
          isBackgroundWorking={canceled && !!activityState?.isBackgroundWorking}
          isUnread={false}
          idleFallback={
            isCascadeKilled ? (
              <SymbolIcon
                name="block"
                size={16}
                className="shrink-0 opacity-50"
                data-testid="agent-status-killed"
              />
            ) : isCanceled ? (
              <SymbolIcon
                name="cancel"
                size={16}
                className="shrink-0 opacity-50"
                data-testid="agent-status-canceled"
              />
            ) : (
              <SymbolIcon
                name={displayMeta?.icon ?? "check_circle"}
                size={16}
                className="shrink-0 opacity-50"
                data-testid="agent-status-done"
              />
            )
          }
        />
        <span className="truncate min-w-0 text-muted-foreground group-hover/agent-ref:text-foreground transition-colors">
          {displayLabel}
        </span>
      </div>
      {tooltipText && <CompactTooltipBaseUi id={id}>{tooltipText}</CompactTooltipBaseUi>}
    </>
  );
}
export function HighlightedCommandLine({
  commandLine: commandLine,
  shellName: shellName,
  tokenizationService: tokenizationService,
}) {
  var [resolvedTokens, setResolvedTokens] = React.useState(null),
    language = shellName || "bash",
    tokensOrPromise = React.useMemo(() => {
      try {
        return tokenizationService.getTokensForContent({
          content: commandLine,
          language: language,
        });
      } catch {
        return null;
      }
    }, [tokenizationService, commandLine, language]);
  shellName = React.useMemo(
    () => (tokensOrPromise instanceof Promise ? (resolvedTokens ?? null) : tokensOrPromise),
    [tokensOrPromise, resolvedTokens]
  );
  React.useEffect(() => {
    if (tokensOrPromise instanceof Promise) {
      var isActive = true;
      tokensOrPromise.then((result) => {
        if (isActive) {
          setResolvedTokens(result);
        }
      });
      return () => {
        isActive = false;
      };
    }
  }, [tokensOrPromise]);
  return shellName && shellName.length !== 0 ? (
    <span>
      {shellName.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && "\n"}
          {item.tokens.map((token, index) => (
            <span
              key={index}
              className={token.type}
              style={token.style ? parseCssStyleString(token.style) : undefined}
            >
              {token.text}
            </span>
          ))}
        </React.Fragment>
      ))}
    </span>
  ) : (
    <span>{commandLine}</span>
  );
}
function StepMediaContentBlock({ item: item }) {
  var { stepHandler: { openFile: openFile, resolveArtifactUrl: resolveArtifactUrl } = {} } =
      useCortexStepHandler(),
    artifactUrl = useArtifactFileAccessMode(),
    blobUrl = useConversationId(),
    handleOpen = useFeatureManager().get("resolveUrl") ?? resolveArtifactUrl;
  artifactUrl = artifactUrl === "artifactServer" ? handleOpen?.(item.uri) || undefined : undefined;
  ({ blobUrl: blobUrl } = useFileBlobUrl(
    artifactUrl ? undefined : item.uri || undefined,
    undefined,
    item.mimeType || undefined,
    blobUrl
  ));
  handleOpen = React.useCallback(() => {
    if (item.uri) {
      openFile?.(item.uri);
    }
  }, [item.uri, openFile]);
  return (
    <ZoomableImagePreview
      src={artifactUrl ?? blobUrl}
      alt={item.alt || "Generated media"}
      onOpen={handleOpen}
      className="mr-2"
    />
  );
}
function hasVisibleRenderInfoContent(renderInfo, debugMode = false) {
  return renderInfo?.contentBlocks?.length
    ? renderInfo.contentBlocks.some(
        (contentBlock) =>
          debugMode ||
          contentBlock.block.case !== "step" ||
          !contentBlock.block.value.renderInfo?.hidden
      )
    : !!renderInfo?.markdown;
}
function hasTerminalContentBlock(renderInfo) {
  return !!renderInfo?.contentBlocks?.some(
    (contentBlock) => contentBlock.block.case === "terminal"
  );
}
function renderStepTitleParts(renderInfo, diffContext) {
  var titleParts = renderInfo?.titleParts ?? [];
  return titleParts.length === 0 ? (
    renderInfo?.title || undefined
  ) : titleParts.every((item) => item.part.case === "text") ? (
    titleParts.map((item) => item.part.value).join(" ") || undefined
  ) : (
    <span className="inline-flex items-center gap-1 overflow-hidden text-muted-foreground">
      {titleParts.map((part, index) => (
        <StepTitlePart key={index} part={part} diffContext={diffContext} />
      ))}
    </span>
  );
}
function StepTitlePart({ part: part, diffContext: diffContext }) {
  var hideDiffViews =
    useFeatureManager().get("conversationView")?.hideDiffViewsInConversation ?? false;
  switch (part.part.case) {
    case "text":
      return <span className="truncate min-w-0 text-muted-foreground">{part.part.value}</span>;
    case "file":
      part = part.part.value;
      return (
        <FileLinkPill
          className="text-muted-foreground"
          fileUri={part.uri}
          startLine={part.startLine > 0 ? part.startLine : undefined}
          endLine={part.endLine > 0 ? part.endLine : undefined}
        />
      );
    case "fileDiff":
      return hideDiffViews ? null : (
        <StepFileDiffBadge fileDiff={part.part.value} diffContext={diffContext} />
      );
    case "agent":
      part = part.part.value;
      return (
        <SubagentRefLink
          conversationId={part.conversationId}
          title={part.title}
          subtitle={part.subtitle}
        />
      );
    case "badge":
      part = part.part.value;
      diffContext = part.icon === "github";
      hideDiffViews = !diffContext && part.icon && SYMBOL_ICON_NAMES.includes(part.icon);
      return (
        <span
          className="inline-flex items-center gap-0.5 text-muted-foreground shrink-0"
          title={part.tooltip || undefined}
        >
          {diffContext ? (
            <LogoComponent7 size={14} className="shrink-0" />
          ) : (
            hideDiffViews && <SymbolIcon name={part.icon} className="shrink-0" size={16} />
          )}
          {part.label && <span className="text-sm">{part.label}</span>}
        </span>
      );
    default:
      return null;
  }
}
function StepFileDiffBadge({ fileDiff: fileDiff, diffContext: diffContext }) {
  var context = React.useContext(AgentServiceContext),
    { stepHandler: stepHandler } = useCortexStepHandler(),
    agentManagerServices = useAgentManagerServices(),
    handleClick = React.useCallback(() => {
      var uri = fileDiff.uri;
      if (uri) {
        (async () => {
          let unifiedDiff,
            cascadeId = diffContext?.cascadeId,
            stepIndex = diffContext?.stepIndex,
            getCodeActionDiff = context?.getCodeActionDiff;
          if (cascadeId && stepIndex !== undefined && getCodeActionDiff)
            try {
              unifiedDiff = (
                await getCodeActionDiff({
                  cascadeId: cascadeId,
                  stepIndex: stepIndex,
                })
              ).diff?.unifiedDiff;
            } catch (error) {
              undefined;
              if (agentManagerServices?.core.analyticsService) {
                recordUiClientError(
                  agentManagerServices.core.analyticsService,
                  uiErrorIds.GET_CODE_ACTION_DIFF_FAILED,
                  error
                );
              } else {
                console.error(error);
              }
            }
          if (unifiedDiff && stepHandler?.openReadOnlyDiff) {
            stepHandler.openReadOnlyDiff(
              uri,
              extractDiffSideText(unifiedDiff, false),
              extractDiffSideText(unifiedDiff, true)
            );
          } else {
            stepHandler?.openFile(uri, 0, 0);
          }
        })();
      }
    }, [fileDiff.uri, diffContext, context, stepHandler, agentManagerServices]);
  return (
    <DiffLineStatsBadge
      diffStats={fileDiff.diffStats}
      onClick={fileDiff.uri ? handleClick : undefined}
    />
  );
}
function CopyCommandButton({ command: command }) {
  var id = React.useId(),
    { copied: copied, copy: copy } = useCopyToClipboard(),
    handleClick = React.useCallback(() => {
      copy(command);
    }, [copy, command]),
    tooltipText = copied ? "Copied!" : "Copy command";
  return (
    <>
      <button
        type="button"
        data-tooltip-id={id}
        aria-label={tooltipText}
        onClick={handleClick}
        className="pointer-events-auto cursor-pointer items-center justify-center rounded-md p-1 text-secondary-foreground hover:text-foreground"
      >
        <SymbolIcon name={copied ? "check" : "content_copy"} className="h-4 w-4" />
      </button>
      <CompactTooltipBaseUi id={id} place="top">
        {tooltipText}
      </CompactTooltipBaseUi>
    </>
  );
}
function StepTerminalBlockCard({ block: block }) {
  var {
      workspaceInfo: { homeDir: homeDir, workspaceUris: workspaceUris },
      tokenizationService: tokenizationService,
    } = useCortexStepHandler(),
    id = React.useId(),
    output = block.output,
    hasOutput = !!(output || block.numLinesAbove > 0),
    hasError = block.exitCode !== undefined && block.exitCode !== 0,
    { viewportRef: viewportRef, contentRef: contentRef } = useAutoScroll({
      contentChangeDetector: output,
    });
  if (!block.command && !hasOutput) return null;
  var compactCwd = block.cwd ? formatCompactPath(block.cwd, homeDir, workspaceUris, 15) : "",
    fullCwd = block.cwd ? formatCompactPath(block.cwd, homeDir, workspaceUris) : "";
  return (
    <div className="group/terminal-card mt-0.5 flex flex-col overflow-hidden rounded-lg border shadow-sm bg-background">
      {block.command && (
        <div className="relative flex items-start gap-2 border-b border-border px-3 py-1.5 font-mono text-sm">
          <span className="shrink-0 text-muted-foreground">
            {compactCwd && (
              <>
                <span data-tooltip-id={id}>{compactCwd} </span>
                <CompactTooltipBaseUi id={id} place="top-start">
                  {"Working directory: "}
                  {fullCwd}
                </CompactTooltipBaseUi>
              </>
            )}
            $
          </span>
          <span className="min-w-0 flex-1 whitespace-pre-wrap break-all">
            <HighlightedCommandLine
              commandLine={block.command}
              tokenizationService={tokenizationService}
            />
          </span>
          <div
            className="can-hover:pointer-events-none absolute right-[3px] top-[3px] flex items-center pl-6 can-hover:opacity-0 transition-all duration-150 group-hover/terminal-card:pointer-events-auto group-hover/terminal-card:opacity-100 group-focus-within/terminal-card:pointer-events-auto group-focus-within/terminal-card:opacity-100"
            style={{
              background: "linear-gradient(to right, transparent 0%, var(--background) 30%)",
            }}
          >
            <CopyCommandButton command={block.command} />
            {hasError && (
              <div className="flex h-6 w-6 items-center justify-center text-error">
                <SymbolIcon name="error" className="h-4 w-4" />
              </div>
            )}
          </div>
        </div>
      )}
      {hasOutput ? (
        <pre
          ref={viewportRef}
          className="max-h-[300px] overflow-auto whitespace-pre-wrap break-words px-3 py-2 font-mono text-sm"
        >
          <div ref={contentRef}>
            {block.numLinesAbove > 0 && (
              <div className="text-muted-foreground">
                {"\u2026 ("}
                {block.numLinesAbove} {block.numLinesAbove === 1 ? "line" : "lines"}
                {" above hidden)"}
              </div>
            )}
            {output}
          </div>
        </pre>
      ) : null}
    </div>
  );
}
function NestedRenderInfoStepCard({ block: block, debugMode = false }) {
  var [isExpanded, setIsExpanded] = React.useState(false),
    handleToggle = React.useCallback(() => {
      setIsExpanded((prev) => !prev);
    }, []),
    renderInfo = block.renderInfo,
    hasSupplementaryView = hasVisibleRenderInfoContent(renderInfo, debugMode),
    content = renderStepTitleParts(renderInfo) ?? "";
  return (
    <ExpandableStepCard
      loading={isStepInProgress(block.status)}
      status={block.status}
      title={<ToolStepTitle prefix={renderInfo?.titlePrefix || undefined} content={content} />}
      supplementaryView={
        hasSupplementaryView ? (
          <StepRenderInfoContent
            renderInfo={renderInfo}
            status={block.status}
            debugMode={debugMode}
          />
        ) : null
      }
      cta={null}
      isExpanded={hasSupplementaryView ? isExpanded : undefined}
      onToggle={hasSupplementaryView ? handleToggle : undefined}
      hasSupplementaryView={hasSupplementaryView}
      indentExpandedContent={!hasTerminalContentBlock(renderInfo)}
    />
  );
}
function StepRenderInfoContent({
  renderInfo: renderInfo,
  fallbackMarkdown: fallbackMarkdown,
  status: status,
  debugMode = false,
}) {
  var { renderers: renderers } = useCortexStepHandler(),
    markdown = renderers.markdown,
    canceled = status === cortexPb.CortexStepStatus.CANCELED;
  return renderInfo?.contentBlocks?.length ? (
    <>
      {renderInfo.contentBlocks.map((contentBlock, key) => {
        if (
          !debugMode &&
          contentBlock.block.case === "step" &&
          contentBlock.block.value.renderInfo?.hidden
        )
          return null;
        switch (contentBlock.block.case) {
          case "markdown":
            return React.createElement(
              markdown,
              {
                key: key,
                disableMath: true,
              },
              contentBlock.block.value
            );
          case "media":
            return <StepMediaContentBlock key={key} item={contentBlock.block.value} />;
          case "terminal":
            return <StepTerminalBlockCard key={key} block={contentBlock.block.value} />;
          case "agent":
            contentBlock = contentBlock.block.value;
            return (
              <div key={key} className="flex items-center min-h-8">
                <SubagentRefLink
                  conversationId={contentBlock.conversationId}
                  title={contentBlock.title}
                  subtitle={contentBlock.subtitle}
                  canceled={canceled}
                />
              </div>
            );
          case "step":
            return (
              <div key={key} className="-ml-2">
                <NestedRenderInfoStepCard block={contentBlock.block.value} debugMode={debugMode} />
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  ) : (renderInfo = renderInfo?.markdown || fallbackMarkdown) ? (
    React.createElement(
      markdown,
      {
        disableMath: true,
      },
      renderInfo
    )
  ) : null;
}
function extractGenericStepResultText(result) {
  if (result?.result) return result.result;
  result = result?.stepRenderInfo;
  for (let contentBlock of result?.contentBlocks ?? [])
    if (contentBlock.block.case === "markdown") return contentBlock.block.value;
  return result?.markdown || undefined;
}
function getLatestAllowedPermissionAction(completedInteractions = []) {
  for (let b = completedInteractions.length - 1; b >= 0; b--) {
    let interaction = completedInteractions[b].request?.interaction,
      interaction2 = completedInteractions[b].response?.interaction;
    if (
      interaction?.case === "permission" &&
      interaction2?.case === "permission" &&
      interaction2.value.allow &&
      interaction.value.actionDescription
    )
      return interaction.value.actionDescription;
  }
}
function Renderer(toolName) {
  var step = toolName.step,
    status = toolName.status,
    metadata = toolName.metadata,
    visible2 = toolName.requestedInteraction,
    completedInteractions = toolName.completedInteractions,
    debugMode = toolName.debugMode,
    error = toolName.error,
    textPrefix = !!toolName.taskDetails,
    loading = isStepInProgress(status) && !textPrefix,
    stepRenderInfo = step.result?.stepRenderInfo;
  toolName = toolName.toolNameOverride || metadata?.toolCall?.name || "Generic Tool";
  var p = useFeatureManager(),
    q = useAgentConversationId(),
    showBrowserSubagents = useShowBrowserSubagents(q),
    hasSupplementaryView =
      status === cortexPb.CortexStepStatus.ERROR &&
      stepRenderInfo?.showOnError &&
      !hasDeniedPermission({
        completedInteractions: completedInteractions,
      })
        ? error?.userErrorMessage || error?.shortError
        : undefined,
    v = !!hasSupplementaryView,
    [visible, setVisible] = React.useState(v),
    [prevHasError, setPrevHasError] = React.useState(v);
  if (v !== prevHasError) {
    setPrevHasError(v);
    setVisible(v);
  }
  v = React.useCallback(() => {
    setVisible((prevVisible) => !prevVisible);
  }, []);
  var onResolved = React.useCallback(() => {
      setVisible(true);
    }, []),
    stepIndex = metadata?.sourceTrajectoryStepInfo?.stepIndex,
    cascadeId = metadata?.sourceTrajectoryStepInfo?.cascadeId;
  p = p.get("computerPermissions");
  var D =
      !!p &&
      (hasDesktopResultPermMissing(toolName, extractGenericStepResultText(step.result)) ||
        isDesktopPermissionMissing(toolName, [hasSupplementaryView])),
    G = useComputerPermissionsCard(D ? p : null, {
      visible: visible,
      onResolved: onResolved,
      stepIndex: stepIndex,
    });
  onResolved = hasDeniedPermission({
    completedInteractions: completedInteractions,
  });
  p = status === cortexPb.CortexStepStatus.CANCELED;
  D = status === cortexPb.CortexStepStatus.INTERRUPTED;
  q = useIsCoordinator(toolName === "invoke_subagent" ? q : undefined);
  var H = stepRenderInfo?.titlePrefix;
  textPrefix =
    (onResolved ? "Rejected" : p ? "Canceled" : D ? "Interrupted" : undefined) ||
    (textPrefix && H === "Running" ? "Ran" : H);
  H =
    visible2?.interaction?.case === "permission"
      ? visible2.interaction.value.actionDescription
      : undefined;
  var supplementaryView = loading
    ? getLatestAllowedPermissionAction(completedInteractions)
    : undefined;
  completedInteractions = (completedInteractions =
    onResolved || p
      ? getPermissionTarget({
          completedInteractions: completedInteractions,
          requestedInteraction: p ? visible2 : undefined,
        })
      : undefined) ? (
    <span className="truncate font-mono text-sm mt-px ml-px">{completedInteractions}</span>
  ) : (
    H ||
    supplementaryView ||
    getToolCallLabel({
      toolAction: step.args?.toolAction || metadata?.toolAction,
      toolSummary: metadata?.toolSummary,
      toolName: toolName,
      isRunning: loading,
    })
  );
  completedInteractions =
    (H = renderStepTitleParts(
      stepRenderInfo,
      status === cortexPb.CortexStepStatus.DONE
        ? {
            cascadeId: cascadeId,
            stepIndex: stepIndex,
          }
        : undefined
    )) ?? completedInteractions;
  cascadeId = hasVisibleRenderInfoContent(stepRenderInfo, debugMode);
  stepIndex = hasTerminalContentBlock(stepRenderInfo);
  var waitingInteraction =
    status === cortexPb.CortexStepStatus.WAITING ? visible2?.interaction : undefined;
  supplementaryView = null;
  if (waitingInteraction)
    switch (waitingInteraction.case) {
      case "elicitation":
        supplementaryView = (
          <McpElicitationPrompt
            sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
            elicitation={waitingInteraction.value}
          />
        );
    }
  metadata = useResolveOutgoingBrowserMessage({
    enabled:
      showBrowserSubagents &&
      toolName === "send_message" &&
      !supplementaryView &&
      visible2?.interaction?.case !== "permission" &&
      !(status === cortexPb.CortexStepStatus.ERROR && !onResolved),
    step: step,
    metadata: metadata,
    rawTarget: typeof H === "string" ? H : step.result?.metadata?.recipient_name,
    textPrefix: textPrefix,
    loading: loading,
    status: status,
  });
  if (supplementaryView)
    return (
      <ExpandableStepCard
        loading={loading}
        status={status}
        title={
          <span className={stepRenderInfo ? undefined : "text-muted-foreground"}>
            <ToolStepTitle prefix={textPrefix} content={completedInteractions} />
          </span>
        }
        supplementaryView={supplementaryView}
        cta={null}
        isExpanded
        hasSupplementaryView
      />
    );
  visible2 = step.args?.Action?.toLowerCase();
  step = (step =
    toolName !== "manage_task" || visible2 !== "send_input" || cascadeId
      ? undefined
      : (step.args?.Input ?? step.result?.metadata?.input)) ? (
    <pre className="px-3 py-2 bg-muted rounded-md font-mono overflow-x-auto whitespace-pre-wrap break-words max-h-[200px]">
      {step}
    </pre>
  ) : null;
  H = loading ? stepRenderInfo?.progress : undefined;
  supplementaryView = (visible2 = H != null) ? (
    <div className="pb-1">
      <StepProgressBar
        step={{
          progress: H.progress ?? 0,
          progressTotal: H.progressTotal ?? 0,
        }}
        visible={visible2}
      />
      {H.progressMessage && (
        <div className="text-sm text-muted-foreground mt-1">{H.progressMessage}</div>
      )}
    </div>
  ) : null;
  H = hasSupplementaryView ? (
    <div
      role="alert"
      className="flex items-start gap-2 rounded-md border bg-error/10 px-3 py-2 text-error"
    >
      <SymbolIcon name="error" className="mt-0.5 h-4 w-4 shrink-0" />
      <span className="min-w-0 whitespace-pre-wrap break-words">{hasSupplementaryView}</span>
    </div>
  ) : null;
  debugMode = (hasSupplementaryView = cascadeId || !!step || visible2 || !!H || !!G) ? (
    <div className="flex flex-col gap-2">
      {cascadeId && (
        <StepRenderInfoContent renderInfo={stepRenderInfo} status={status} debugMode={debugMode} />
      )}
      {step}
      {supplementaryView}
      {H}
      {G}
    </div>
  ) : null;
  G = visible || visible2;
  cascadeId = stepRenderInfo?.titleParts?.flatMap((titlePart) =>
    titlePart.part.case === "agent" ? [titlePart.part.value] : []
  );
  supplementaryView =
    toolName === "invoke_subagent"
      ? stepRenderInfo?.contentBlocks?.flatMap((contentBlock) =>
          contentBlock.block.case === "agent" ? [contentBlock.block.value] : []
        )
      : undefined;
  step =
    !hasSupplementaryView &&
    cascadeId?.length &&
    cascadeId.length === stepRenderInfo?.titleParts?.length
      ? cascadeId
      : step ||
          visible2 ||
          H ||
          !supplementaryView?.length ||
          supplementaryView.length !== stepRenderInfo?.contentBlocks?.length
        ? undefined
        : supplementaryView;
  return q && step ? (
    <CoordinatorWorkerCardList
      agents={step.map((item) => ({
        conversationId: item.conversationId || undefined,
        title: item.title,
        subtitle: item.subtitle,
      }))}
      loading={loading}
      canceled={onResolved || p || D}
    />
  ) : showBrowserSubagents &&
    toolName === "invoke_subagent" &&
    !hasSupplementaryView &&
    stepRenderInfo?.titleParts?.length === 1 &&
    stepRenderInfo.titleParts[0].part.case === "agent" &&
    isBrowserAgentTitlePart(stepRenderInfo.titleParts[0].part.value) ? (
    ((error = stepRenderInfo.titleParts[0].part.value),
    (
      <BrowserSubagentRow
        conversationId={error.conversationId || undefined}
        title={error.title}
        stepStatus={onResolved ? cortexPb.CortexStepStatus.CANCELED : status}
      />
    ))
  ) : (
    <ExpandableStepCard
      testId={metadata ? "browser-subagent-outgoing-message-row" : undefined}
      loading={loading}
      status={onResolved ? cortexPb.CortexStepStatus.CANCELED : status}
      error={onResolved ? undefined : error}
      title={
        metadata ? (
          <BrowserSubagentMessageTitle
            conversationId={metadata.conversationId}
            title={metadata.title}
            canceled={onResolved || p}
          />
        ) : (
          <span className={stepRenderInfo ? undefined : "text-muted-foreground"}>
            <ToolStepTitle prefix={textPrefix} content={completedInteractions} />
          </span>
        )
      }
      supplementaryView={debugMode}
      cta={null}
      isExpanded={hasSupplementaryView ? G : undefined}
      onToggle={hasSupplementaryView ? v : undefined}
      hasSupplementaryView={hasSupplementaryView}
      indentExpandedContent={!stepIndex}
    />
  );
}
/*
Copyright Model Context Protocol authors
SPDX-License-Identifier: Apache-2.0
*/
function warnHandlerReplaced(handlerName, prevHandler, newHandler) {
  if (prevHandler && newHandler) {
    console.warn(
      `[MCP Apps] ${handlerName} handler replaced. Previous handler will no longer be called.`
    );
  }
}
function sanitizeCspDomains(domains) {
  return Array.isArray(domains)
    ? domains.filter((item) => typeof item === "string" && MCP_APP_CSP_DOMAIN_REGEX.test(item))
    : [];
}
function asPlainObject2(value) {
  return typeof value !== "object" || value === null || Array.isArray(value) ? undefined : value;
}
function buildMcpAppCspPolicy(cspConfig) {
  var joinSources = (baseSources, resourceDomains) =>
      [...baseSources, ...resourceDomains].join(" "),
    resourceDomains = cspConfig.resourceDomains;
  return [
    "default-src 'none'",
    `script-src ${joinSources(["'unsafe-inline'"], resourceDomains)}`,
    `style-src ${joinSources(["'unsafe-inline'"], resourceDomains)}`,
    `img-src ${joinSources(["data:", "blob:"], resourceDomains)}`,
    `font-src ${joinSources(["data:"], resourceDomains)}`,
    `media-src ${joinSources(["data:", "blob:"], resourceDomains)}`,
    `connect-src ${cspConfig.connectDomains.length ? cspConfig.connectDomains.join(" ") : "'none'"}`,
    `frame-src ${cspConfig.frameDomains.length ? ["blob:", ...cspConfig.frameDomains].join(" ") : "'none'"}`,
    `base-uri ${cspConfig.baseUriDomains.length ? cspConfig.baseUriDomains.join(" ") : "'none'"}`,
    "object-src 'none'",
    "form-action 'none'",
  ].join("; ");
}
function mapMcpAppThemeVariables(getPropertyValue, fontFamily) {
  var themeVars = {};
  for (let [targetVar, sourceVar] of MCP_APP_DIRECT_THEME_VARS) {
    var cssVar = targetVar,
      cssValue = getPropertyValue(sourceVar).trim();
    if (cssValue) {
      themeVars[cssVar] = cssValue;
    }
  }
  for (let [tintedTargetVar, tintedSourceVar] of MCP_APP_TINTED_THEME_VARS) {
    cssVar = tintedTargetVar;
    if ((cssValue = getPropertyValue(tintedSourceVar).trim()))
      themeVars[cssVar] = `color-mix(in srgb, ${cssValue} 15%, transparent)`;
  }
  if (fontFamily?.trim()) {
    themeVars["--font-sans"] = fontFamily.trim();
  }
  return themeVars;
}
function readMcpAppThemeVariables(element) {
  var computedStyle = getComputedStyle(element);
  return mapMcpAppThemeVariables(
    (propertyName) => computedStyle.getPropertyValue(propertyName),
    computedStyle.fontFamily
  );
}
function buildMcpAppHostCapabilities({
  hasConversation: hasConversation,
  canCallTools = false,
  supportsModelContext = false,
}) {
  return {
    openLinks: {},
    ...(hasConversation
      ? {
          message: {
            text: {},
          },
        }
      : {}),
    ...(canCallTools
      ? {
          serverTools: {},
        }
      : {}),
    ...(supportsModelContext
      ? {
          updateModelContext: {
            text: {},
            resourceLink: {},
          },
        }
      : {}),
  };
}
function buildMcpAppHostExtensions({ canWriteResources = false }) {
  return canWriteResources
    ? {
        ["com.google.antigravity/resources"]: {
          write: {},
        },
      }
    : {};
}
function parseMcpAppMessageTarget(target) {
  target = target?.["com.google.antigravity/message"];
  if (target === undefined)
    return {
      target: "active",
    };
  if (
    typeof target === "object" &&
    target !== null &&
    ((target = target.target ?? "active"), target === "active" || target === "new")
  )
    return {
      target: target,
    };
}
async function handleMcpAppMessageRequest(params, host) {
  let cascadeId = host.cascadeId,
    mcpAppMessageTarget = parseMcpAppMessageTarget(params._meta);
  if (!cascadeId || !mcpAppMessageTarget)
    return {
      isError: true,
    };
  let textParts = [];
  for (let block of params.content) {
    if (block.type !== "text")
      return {
        isError: true,
      };
    textParts.push(block.text);
  }
  let messageText = textParts.join("\n\n");
  if (!messageText.trim())
    return {
      isError: true,
    };
  if (mcpAppMessageTarget.target === "new")
    try {
      return {
        _meta: {
          ["com.google.antigravity/message"]: {
            conversationId: await host.startConversation(messageText),
          },
        },
      };
    } catch {
      undefined;
      return {
        isError: true,
      };
    }
  try {
    await host.sendMessage(cascadeId, messageText);
  } catch {
    undefined;
    return {
      isError: true,
    };
  }
  return {};
}
async function handleMcpAppToolCall(params, host, signal) {
  if (!host.callTool) throw Error("Tool calls are not supported by this host");
  let argsJson = JSON.stringify(params.arguments ?? {}),
    rawResult = await host.callTool(params.name, argsJson, signal),
    parsedResult;
  try {
    parsedResult = JSON.parse(rawResult);
  } catch {
    throw Error(`Tool ${params.name} returned an invalid result`);
  }
  if (!parsedResult || typeof parsedResult !== "object" || Array.isArray(parsedResult))
    throw Error(`Tool ${params.name} returned an invalid result`);
  return parsedResult;
}
async function handleMcpAppReadResource(uri, host) {
  if (!host.readResource) throw new McpAppRequestError(-32002, `Resource not found: ${uri}`);
  return host.readResource(uri);
}
async function handleMcpAppWriteResource(params, host) {
  if (!host.writeResource) throw new McpAppRequestError(-32602, `${params.uri} is read-only`);
  if ((params.blob === undefined) === (params.text === undefined))
    throw new McpAppRequestError(-32602, "Exactly one of blob and text must be set");
  let bytes;
  if (params.text !== undefined) bytes = new TextEncoder().encode(params.text);
  else
    try {
      let binaryStr = atob(params.blob),
        uint8Array = new Uint8Array(binaryStr.length);
      for (let k = 0; k < binaryStr.length; k++) uint8Array[k] = binaryStr.charCodeAt(k);
      bytes = uint8Array;
    } catch {
      throw new McpAppRequestError(-32602, "blob is not valid base64");
    }
  await host.writeResource(params.uri, bytes);
  return {};
}
function registerMcpAppBridgeHandlers(bridge, getHost) {
  bridge.onopenlink = async ({ url: url }) => {
    getHost().onInteraction?.("open_link");
    a: {
      var host = getHost();
      try {
        let parsedUrl = new URL(url);
        if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
          var result = {
            isError: true,
          };
          break a;
        }
      } catch {
        result = {
          isError: true,
        };
        break a;
      }
      host.openUrl(url);
      result = {};
    }
    return result;
  };
  bridge.setRequestHandler(McpUiMessageWithMetaRequestSchema, async ({ params: params }) => {
    var interactionType =
      parseMcpAppMessageTarget(params._meta)?.target === "new" ? "start_conversation" : "message";
    getHost().onInteraction?.(interactionType);
    return handleMcpAppMessageRequest(params, getHost());
  });
  var abortController = new AbortController(),
    onclose = bridge.onclose;
  bridge.onclose = () => {
    abortController.abort();
    onclose?.();
  };
  var activeToolCalls = 0;
  bridge.oncalltool = async (callParams, extra) => {
    getHost().onInteraction?.("tool_call");
    if (activeToolCalls >= 4) throw Error("Too many concurrent tool calls");
    activeToolCalls++;
    let signal = extra.signal
      ? AbortSignal.any([extra.signal, abortController.signal])
      : abortController.signal;
    try {
      return await handleMcpAppToolCall(callParams, getHost(), signal);
    } finally {
      undefined;
      activeToolCalls--;
    }
  };
  bridge.onupdatemodelcontext = async (contextUpdate) => {
    getHost().onInteraction?.("update_model_context");
    var host = getHost();
    if (!host.updateModelContext)
      throw new McpAppRequestError(-32602, "Model context updates are not supported here");
    var contextBlocks = [];
    for (let block of contextUpdate.content ?? [])
      switch (block.type) {
        case "text":
          contextBlocks.push({
            type: "text",
            text: block.text,
          });
          break;
        case "resource_link":
          contextBlocks.push({
            type: "resource_link",
            uri: block.uri,
            name: block.name,
            ...(block.description !== undefined
              ? {
                  description: block.description,
                }
              : {}),
            ...(block.mimeType !== undefined
              ? {
                  mimeType: block.mimeType,
                }
              : {}),
          });
          break;
        default:
          throw new McpAppRequestError(
            -32602,
            `Unsupported model context block type: ${block.type}`
          );
      }
    host.updateModelContext(contextBlocks);
    return {};
  };
  bridge.setRequestHandler(ToggleAuxPaneRequestSchema, async ({ params: params }) => {
    getHost().onInteraction?.("toggle_aux_pane");
    var host = getHost();
    if (host.toggleAuxPane === undefined)
      throw new McpAppRequestError(-32601, "The aux pane is not supported here");
    return host.toggleAuxPane(params)
      ? {}
      : {
          isError: true,
        };
  });
  bridge.onreadresource = async ({ uri: uri }) => {
    getHost().onInteraction?.("read_resource");
    return handleMcpAppReadResource(uri, getHost());
  };
  bridge.setRequestHandler(WriteResourceRequestSchema, async ({ params: params }) => {
    getHost().onInteraction?.("write_resource");
    return handleMcpAppWriteResource(params, getHost());
  });
}
function formatMcpAppContextLabel({ serverName: serverName, toolName: toolName }) {
  return `MCP App: ${`${toolName} (${serverName})`}`;
}
function mapMcpAppContextBlocks(blocks, serverName) {
  return blocks.map((item) =>
    item.type === "text"
      ? {
          type: "text",
          text: item.text,
        }
      : {
          type: "mcpResource",
          serverName: serverName,
          uri: item.uri,
          name: item.name,
          ...(item.description !== undefined
            ? {
                description: item.description,
              }
            : {}),
          ...(item.mimeType !== undefined
            ? {
                mimeType: item.mimeType,
              }
            : {}),
        }
  );
}
function findPluginForMcpServer(serverName, installedPlugins) {
  return installedPlugins.find((item) =>
    item.mcpServers.some((mcpServer) => mcpServer.serverName === serverName)
  )?.installedFrom;
}
function buildMcpAppTelemetryExtra(
  eventName,
  { surface: surface, conversationId: conversationId },
  pluginForMcpServer,
  fieldValue
) {
  eventName = {
    [MCP_APP_EVENT_FIELD_MAP[eventName]]: fieldValue,
    surface: surface,
  };
  if (pluginForMcpServer?.id) {
    eventName.customization_id = pluginForMcpServer.id;
    eventName.marketplace = pluginForMcpServer.marketplace;
  }
  if (conversationId) {
    eventName.conversation_id = conversationId;
  }
  return eventName;
}
export function useLogMcpAppEvent() {
  var { logEvent: logEvent } = useLogEvent(),
    optionalCustomizationsStore = useOptionalCustomizationsStore();
  return React.useCallback(
    (eventName, appContext, fieldValue) => {
      var pluginForMcpServer = findPluginForMcpServer(
        appContext.serverName,
        optionalCustomizationsStore?.provider.getState().installedPlugins ?? []
      );
      logEvent(eventName, {
        extra: buildMcpAppTelemetryExtra(eventName, appContext, pluginForMcpServer, fieldValue),
      });
    },
    [logEvent, optionalCustomizationsStore]
  );
}
function claimFollowUpQueueSlot(slot) {
  if (slot.state === "cancelled") return false;
  if (slot.state !== "ready") throw Error(`Follow-up slot sent while ${slot.state}`);
  slot.state = "sending";
  slot.timer = setTimeout(() => {
    slot.release();
  }, 6e4);
  return true;
}
function advanceFollowUpQueue(manager, queueKey) {
  for (var queue = manager.queues.get(queueKey) ?? []; queue[0]?.done;) queue.shift();
  if (queue.length > 0) {
    queue[0].wake();
  } else {
    manager.queues.delete(queueKey);
  }
}
export function getFollowUpQueueManager(store) {
  var manager = followUpQueueByStore.get(store);
  if (!manager) {
    manager = new FollowUpQueueManager();
    followUpQueueByStore.set(store, manager);
  }
  return manager;
}
export function mapAttachedContextToScopeItems(entries) {
  return Object.values(entries).flatMap(({ label: label, blocks: blocks }) =>
    blocks.map((item) => {
      a: {
        switch (item.type) {
          case "text":
            item = create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "textBlock",
                value: {
                  content: item.text,
                  identifier: {
                    case: "label",
                    value: label,
                  },
                },
              },
            });
            break a;
          case "mcpResource":
            item = create(codeiumCommonPb.ContextScopeItemSchema, {
              scopeItem: {
                case: "mcpResource",
                value: {
                  serverName: item.serverName,
                  uri: item.uri,
                  name: item.name,
                  description: item.description,
                  mimeType: item.mimeType,
                },
              },
            });
            break a;
        }
        item = undefined;
      }
      return item;
    })
  );
}
function createTextOrScopeItem(value) {
  return create(codeiumCommonPb.TextOrScopeItemSchema, {
    chunk: {
      case: "text",
      value: value,
    },
  });
}
function prependAttachedContextItems(items, entries) {
  entries = mapAttachedContextToScopeItems(entries);
  return entries.length === 0
    ? items
    : [
        createTextOrScopeItem("Attached context: "),
        ...entries.flatMap((value, index) => [
          ...(index > 0 ? [createTextOrScopeItem(" ")] : []),
          create(codeiumCommonPb.TextOrScopeItemSchema, {
            chunk: {
              case: "item",
              value: value,
            },
          }),
        ]),
        ...(items.length > 0 ? [createTextOrScopeItem("\n\n"), ...items] : []),
      ];
}
function useAttachedContextActions() {
  var store = useStore(),
    dispatch = useDispatch();
  return {
    getAttachedContext: React.useCallback(
      (scope) => {
        var cascadeId = getAttachedContextCascadeId(scope),
          entries = selectAttachedContext(store.getState(), cascadeId);
        if (Object.keys(entries).length !== 0)
          return {
            prependTo: (items) => prependAttachedContextItems(items, entries),
            clear: () => {
              dispatch(
                clearAttachedContext({
                  cascadeId: cascadeId,
                })
              );
            },
            restore: () => {
              dispatch(
                restoreAttachedContext({
                  cascadeId: cascadeId,
                  entries: entries,
                })
              );
            },
          };
      },
      [store, dispatch]
    ),
  };
}
function parseCogWorkspaceUri(repoName) {
  if (repoName.startsWith("cog://")) {
    var remainder = repoName.slice(6),
      hashIndex = remainder.indexOf("#");
    repoName = hashIndex >= 0 ? remainder.slice(0, hashIndex) : remainder;
    remainder = hashIndex >= 0 ? remainder.slice(hashIndex + 1) : "";
    repoName = repoName.replace(/^\/+|\/+$/g, "");
    if (remainder)
      try {
        var branchName = decodeURIComponent(remainder);
      } catch {
        branchName = undefined;
      }
    return {
      repoName: repoName,
      branchName: branchName,
    };
  }
}
async function createCogWorkspaceForProject(
  cogWorkspaceFeature,
  cogWorkspaceUri,
  workspaceLabel,
  projectId,
  recordError,
  showNotification
) {
  let workspaceName = `gerrit-${workspaceLabel.replace(/[^a-zA-Z0-9_-]/g, "-")}-${projectId.slice(0, 8)}`;
  try {
    if (!cogWorkspaceFeature) throw Error("Cog workspace feature is not available");
    let cogWorkspace = await cogWorkspaceFeature.createCogWorkspace(
      {
        workspaceName: workspaceName,
        repoName: cogWorkspaceUri.repoName,
        branchName: cogWorkspaceUri.branchName,
      },
      recordError
    );
    if (!cogWorkspace?.workspaceUri) throw Error("Cog workspace creation returned no URI");
    return cogWorkspace.workspaceUri;
  } catch (error) {
    undefined;
    showNotification({
      tag: "cog-pseudo-project-create-error",
      title: "Could not create Cog workspace",
      message: formatErrorMessage(error),
    });
  }
}
function useCreatePseudoProject() {
  var dispatch = useDispatch(),
    createProject = useCreateProject(),
    featureManager = useFeatureManager(),
    projectManagementService = useProjectManagementService(),
    setProjectSearchParam2 = useSetProjectSearchParam2(),
    showNotification = useShowNotification(),
    recordError = useRecordError();
  return React.useCallback(
    async (workspaceUri) => {
      let workspaceLabel = getWorkspaceLabel(workspaceUri);
      if (!workspaceLabel) throw Error(`Invalid workspace URI: ${workspaceUri}`);
      let selectProject = (projectId) => {
          dispatch(setPseudoProjectPayload(undefined));
          dispatch(setPseudoProjectSelected(false));
          setProjectSearchParam2(projectId);
        },
        state = projectManagementService.projectsStateProvider.getState() ?? [];
      var value = findProjectByWorkspaceUri(state, workspaceUri);
      if (value) {
        let projectId = value.project.id;
        selectProject(projectId);
        return {
          projectId: projectId,
          workspaceUri: workspaceUri,
          projectEnvironmentConfig: create(ProjectEnvironmentConfigSchema, {
            projectId: projectId,
            target: {
              case: "defaultProjectEnvironment",
              value: {},
            },
          }),
        };
      }
      let projectId = generateUuid();
      value = workspaceUri;
      let cogWorkspaceUri = parseCogWorkspaceUri(workspaceUri);
      if (cogWorkspaceUri) {
        let cogWorkspaceForProject = await createCogWorkspaceForProject(
          featureManager.get("cogWorkspaceFeature"),
          cogWorkspaceUri,
          workspaceLabel,
          projectId,
          recordError,
          showNotification
        );
        if (!cogWorkspaceForProject) {
          selectProject("outside-of-project");
          return {
            projectId: "outside-of-project",
            workspaceUri: "",
            projectEnvironmentConfig: undefined,
          };
        }
        value = cogWorkspaceForProject;
      }
      let uniqueProjectName = getUniqueProjectName(workspaceUri, state),
        folderResource = create(ResourceSchema, {
          type: {
            case: "folderUri",
            value: value,
          },
        });
      try {
        await createProject(uniqueProjectName, projectId, [folderResource], false);
      } catch (error) {
        undefined;
        recordError(uiErrorIds.PROJECT_CREATE_FAILED, error);
        showNotification({
          tag: "pseudo-project-create-error",
          title: "Could not create project",
          message: `Failed to create project: ${formatErrorMessage(error)}`,
        });
        throw error;
      }
      selectProject(projectId);
      let projectEnvironmentConfig = create(ProjectEnvironmentConfigSchema, {
        projectId: projectId,
        target: {
          case: "defaultProjectEnvironment",
          value: {},
        },
      });
      return {
        projectId: projectId,
        workspaceUri: value,
        projectEnvironmentConfig: projectEnvironmentConfig,
      };
    },
    [
      featureManager,
      projectManagementService,
      createProject,
      dispatch,
      setProjectSearchParam2,
      showNotification,
      recordError,
    ]
  );
}
function useRemoteCapacityErrorActions() {
  var store = useStore();
  return React.useMemo(
    () => ({
      showRemoteCapacityError: (cascadeId, error) => {
        a: {
          let connectError, errorInfoDetails;
          try {
            connectError = connectErrorFrom(error);
            errorInfoDetails = findErrorInfoDetails(connectError);
          } catch {
            error = undefined;
            break a;
          }
          for (let { domain: domain, reason: reason } of errorInfoDetails)
            if (
              domain === "aicode.googleapis.com" &&
              Object.hasOwn(REMOTE_AGENT_ERROR_INFO, reason)
            ) {
              error = {
                reason: reason,
                message: stripErrorId(formatErrorMessage(connectError)),
              };
              break a;
            }
          error = undefined;
        }
        if (error) {
          store.dispatch(
            remoteCapacityErrorShown({
              cascadeId: cascadeId,
              error: error,
            })
          );
          return REMOTE_AGENT_ERROR_INFO[error.reason].raisedAt;
        }
      },
      clearRemoteCapacityError: (cascadeId) => {
        store.dispatch(
          remoteCapacityErrorCleared({
            cascadeId: cascadeId,
          })
        );
      },
    }),
    [store]
  );
}
export function findAncestorCascadeInScope(state, conversationId, panelScope) {
  if (panelScope?.kind === "cascadeId" && panelScope.cascadeId !== conversationId) {
    var set = new Set();
    for (
      conversationId = selectParentConversationId(state, conversationId);
      conversationId && !set.has(conversationId);
    ) {
      if (conversationId === panelScope.cascadeId) return conversationId;
      set.add(conversationId);
      conversationId = selectParentConversationId(state, conversationId);
    }
  }
}
function applyModelOverrideToConfig(customModelInfoOverride) {
  var config = customModelInfoOverride.config,
    planModel = customModelInfoOverride.modelConfigOverride;
  customModelInfoOverride = customModelInfoOverride.lookupCustomModelInfo;
  if (!planModel) return config;
  customModelInfoOverride =
    planModel.isCustom && planModel.label && customModelInfoOverride
      ? customModelInfoOverride(planModel.label)
      : undefined;
  if ((planModel = planModel.value)) {
    config = clone(cortexPb.CascadeConfigSchema, config);
    if (!config.plannerConfig)
      config.plannerConfig = create(cortexPb.CascadePlannerConfigSchema, {});
    config.plannerConfig.planModel = planModel;
    config.plannerConfig.customModelInfoOverride = customModelInfoOverride;
    config.checkpointConfig = undefined;
    config.plannerConfig.planExecuteConfig = undefined;
  }
  return config;
}
export function useResolveCascadeConfig(conversationId, options) {
  var config = useCascadeConfig(conversationId, options),
    selector = useSelector(selectCustomModelsState);
  return React.useCallback(
    ({ modelConfigOverride: modelConfigOverride }) => {
      if (!config) throw Error("No base config available");
      modelConfigOverride = applyModelOverrideToConfig({
        config: config,
        modelConfigOverride: modelConfigOverride,
        lookupCustomModelInfo: (modelLabel) => {
          modelLabel = selector?.customModels ? selector.customModels[modelLabel] : undefined;
          return modelLabel;
        },
      });
      if (!modelConfigOverride.executorConfig) {
        modelConfigOverride.executorConfig = create(cortexPb.CascadeExecutorConfigSchema, {});
      }
      modelConfigOverride.executorConfig.useCoreDirect = true;
      return modelConfigOverride;
    },
    [config, selector]
  );
}
function createInputBoxControls(options) {
  var getLexicalEditor = options.getLexicalEditor,
    inputBoxRef = options.inputBoxRef,
    draftsRef = options.draftsRef,
    skipDomSelectionOnClear = options.skipDomSelectionOnClear;
  return {
    clearInput: () => {
      var lexicalEditor = getLexicalEditor();
      if (lexicalEditor) {
        clearLexicalEditor(lexicalEditor, {
          skipDomSelection: skipDomSelectionOnClear,
          recordPendingMentions: true,
        });
      }
      inputBoxRef?.current?.forgetTrackedUploads();
      inputBoxRef?.current?.clearDictationScope?.();
      inputBoxRef?.current?.setMediaAttachments([]);
    },
    deleteDraft: (scope) => {
      var draftKey = scope ?? "__home__";
      draftsRef?.current?.delete(draftKey);
      getDictationRecordingStore().then((result) => result?.deleteUnleasedInScope(draftKey));
    },
    restoreInput: (items, media) => {
      var lexicalEditor = getLexicalEditor();
      if (lexicalEditor)
        try {
          let editorStateJson = serializeChunksForEditor(lexicalEditor, items);
          lexicalEditor.setEditorState(parseEditorState(lexicalEditor, editorStateJson));
        } catch (error) {
          console.error("Failed to parse editor state JSON during input restoration:", error);
        }
      inputBoxRef?.current?.setMediaAttachments(media);
    },
    setDraft: (scope, items, media) => {
      scope = scope ?? "__home__";
      if (draftsRef?.current)
        try {
          let lexicalEditor = getLexicalEditor?.(),
            editorStateJson = lexicalEditor
              ? serializeChunksForEditor(lexicalEditor, items)
              : chunksToEditorStateJson(items, {
                  mode: "lists",
                });
          draftsRef.current.set(scope, {
            editorStateJson: JSON.parse(editorStateJson),
            media: media,
          });
        } catch (error) {
          console.error("Failed to set draft from items:", error);
        }
    },
    getSerializedState: () => {
      var editorState = getLexicalEditor()?.getEditorState();
      return editorState && !isEditorStateEmpty(editorState)
        ? JSON.stringify(stripGhostTextFromEditorState(editorState.toJSON()))
        : undefined;
    },
  };
}
function buildHelpSideQuestionItems(id, question) {
  var tokens = tokenizeScopeItemLinks(question);
  question = tokens.some((item) => item.type === "scopeItem")
    ? tokens.flatMap((value, index) => {
        if (value.type === "scopeItem")
          return [
            create(codeiumCommonPb.TextOrScopeItemSchema, {
              chunk: {
                case: "item",
                value: value.scopeItem,
              },
            }),
          ];
        if (!value.content) return [];
        value = index !== 0 || value.content.startsWith(" ") ? value.content : ` ${value.content}`;
        return [
          create(codeiumCommonPb.TextOrScopeItemSchema, {
            chunk: {
              case: "text",
              value: value,
            },
          }),
        ];
      })
    : [
        create(codeiumCommonPb.TextOrScopeItemSchema, {
          chunk: {
            case: "text",
            value: ` ${question}`,
          },
        }),
      ];
  return [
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
    create(codeiumCommonPb.TextOrScopeItemSchema, {
      chunk: {
        case: "item",
        value: create(codeiumCommonPb.ContextScopeItemSchema, {
          scopeItem: {
            case: "conversation",
            value: create(codeiumCommonPb.ConversationScopeItemSchema, {
              id: id,
              title: "",
              source: "hub",
            }),
          },
        }),
      },
    }),
    ...question,
  ];
}
export function buildSideQuestionCascadeConfig(contextWindow) {
  var cascadeConfig = contextWindow.resolveConfig,
    modelConfig2 = contextWindow.modelConfig,
    d = contextWindow.asAForkEnabled,
    isFollowUp = contextWindow.isFollowUp,
    helpEffectiveGrants = contextWindow.helpEffectiveGrants,
    isHelpMode = contextWindow.mode === "help",
    helpModelConfigOverride = contextWindow.helpModelConfigOverride ?? modelConfig,
    currentModelConfig = isHelpMode ? helpModelConfigOverride : modelConfig2;
  cascadeConfig = clone(
    cortexPb.CascadeConfigSchema,
    cascadeConfig({
      cascadeId: contextWindow.conversationId,
      currentModelConfig: currentModelConfig,
      modelConfigOverride: currentModelConfig,
    })
  );
  if (contextWindow.contextWindow !== undefined) {
    contextWindow = findContextWindowOption(modelConfig2, contextWindow.contextWindow)?.name;
    cascadeConfig.checkpointConfig =
      contextWindow !== undefined
        ? create(cortexPb.CheckpointConfigSchema, {
            contextWindow: contextWindow,
          })
        : undefined;
  }
  if (isHelpMode) {
    if (!cascadeConfig.plannerConfig)
      cascadeConfig.plannerConfig = create(cortexPb.CascadePlannerConfigSchema);
    if (!cascadeConfig.plannerConfig.experiments)
      cascadeConfig.plannerConfig.experiments = create(cortexPb.ExperimentsSchema);
    cascadeConfig.plannerConfig.experiments.values["enable-help-slash-command"] = create(
      cortexPb.ExperimentValueSchema,
      {
        value: {
          case: "boolValue",
          value: true,
        },
      }
    );
    if (helpModelConfigOverride.value) {
      cascadeConfig.plannerConfig.planModel = helpModelConfigOverride.value;
      if (helpModelConfigOverride.value !== codeiumCommonPb.Model.GOOGLE_GEMINI_INTERNAL_BYOM)
        cascadeConfig.plannerConfig.customModelInfoOverride = undefined;
    }
    if (!cascadeConfig.plannerConfig.toolConfig)
      cascadeConfig.plannerConfig.toolConfig = create(cortexPb.CascadeToolConfigSchema);
    d = cascadeConfig.plannerConfig.toolConfig;
    d.forceDisableToolCalling = false;
    d.autoInteractionBehavior = cortexPb.AutoInteractionBehavior.DENY_ALL;
    if (!d.permissionConfig) d.permissionConfig = create(cortexPb.PermissionConfigSchema);
    if (!d.permissionConfig.effectiveGrants)
      d.permissionConfig.effectiveGrants = create(codeiumCommonPb.PermissionGrantsConfigSchema);
    d = d.permissionConfig.effectiveGrants;
    if (helpEffectiveGrants) {
      d.allow.push(...helpEffectiveGrants.allow);
      d.deny.push(...helpEffectiveGrants.deny);
    } else if (!isFollowUp) d.deny.push("command(issues mutate)", "unsandboxed(issues mutate)");
    return cascadeConfig;
  }
  if (!d) {
    if (!cascadeConfig.plannerConfig) {
      cascadeConfig.plannerConfig = create(cortexPb.CascadePlannerConfigSchema);
    }
    if (!cascadeConfig.plannerConfig.toolConfig) {
      cascadeConfig.plannerConfig.toolConfig = create(cortexPb.CascadeToolConfigSchema);
    }
    cascadeConfig.plannerConfig.toolConfig.forceDisableToolCalling = true;
  }
  return cascadeConfig;
}
function isForkAbortedOrCanceled(error2) {
  return (
    error2 instanceof EphemeralForkAbortedError ||
    (error2 instanceof ConnectError && error2.code === 1)
  );
}
function useStartSideQuestion(conversationId) {
  var dispatch = useDispatch(),
    store = useStore(),
    resolveConfig = useResolveCascadeConfig(conversationId, {
      orchestratorModels: false,
    }),
    { customAgentSpec: customAgentSpec } = useAgentExecutionConfig({
      conversationId: conversationId,
    }),
    featureManager = useFeatureManager(),
    trajectorySource = featureManager.get("trajectorySource") ?? undefined,
    { asAForkEnabled: asAForkEnabled, delegatedToAuxPaneTab: delegatedToAuxPaneTab } =
      useSideQuestionConfig(conversationId),
    setTabSearchParam = useSetTabSearchParam(),
    openAuxTab = useOpenAuxTab(),
    openConversationFromSource = useOpenConversationFromSource(),
    context = React.useContext(PanelScopeContext),
    getPanelScope = useGetPanelScope(),
    { logEvent: logEvent } = useLogEvent(),
    recordError = useRecordError(),
    showNotification = useShowNotification(),
    context2 = React.useContext(InputBoxContext),
    { appendOptimisticUserMessage: appendOptimisticUserMessage } = useOptimisticTrajectory(),
    buildBindings = useBuildBindings(),
    agentStateProvider = useAgentStateProvider(conversationId),
    { start: start } = useStartEphemeralFork({
      parentConversationId: conversationId,
      trajectoryType: cortexPb.CortexTrajectoryType.SIDE_QUESTION,
    });
  return {
    start: React.useCallback(
      async (asAForkEnabled2) => {
        var G = identity;
        let question = asAForkEnabled2.question,
          items2 = asAForkEnabled2.items,
          composerItems = asAForkEnabled2.composerItems,
          media = asAForkEnabled2.media,
          modelConfig = asAForkEnabled2.modelConfig,
          startStepIndex2 = asAForkEnabled2.startStepIndex,
          replaceWithTabId = asAForkEnabled2.replaceWithTabId,
          mode = asAForkEnabled2.mode;
        if (conversationId) {
          var scope =
              replaceWithTabId === tabId ? getSideQuestionDraftScope(conversationId) : undefined,
            contextWindow = store.getState(),
            draftModelSelection = scope
              ? (contextWindow.modelSelection ?? initialState6).byConversation[scope]
              : undefined,
            L = selectModelContextWindow(contextWindow, scope ?? conversationId, conversationId),
            customAgentSpec2 =
              !!featureManager.get("contextWindowSelector")?.enabled &&
              buildBindings?.contextWindow !== undefined,
            startTimestamp = Date.now(),
            perfStartTime = performance.now(),
            state = store.getState(),
            hasParentConversation = !!selectParentConversationId(state, conversationId);
          contextWindow = customAgentSpec2 ? (L ?? "Default") : L;
          L = mode === "help";
          asAForkEnabled2 = asAForkEnabled && !L;
          var shouldDelegateToAuxPane = delegatedToAuxPaneTab && !L,
            isNestedSideQuestion = hasParentConversation && !L,
            cascadeConfig = isNestedSideQuestion
              ? asAForkEnabled2
                ? undefined
                : create(cortexPb.CascadeConfigSchema, {
                    plannerConfig: {
                      toolConfig: {
                        forceDisableToolCalling: true,
                      },
                    },
                  })
              : buildSideQuestionCascadeConfig({
                  resolveConfig: resolveConfig,
                  modelConfig: modelConfig,
                  conversationId: conversationId,
                  asAForkEnabled: asAForkEnabled2,
                  mode: mode,
                  helpEffectiveGrants: L
                    ? buildBindings?.corpHost?.getHelpEffectiveGrants(false)
                    : undefined,
                  ...(customAgentSpec2
                    ? {
                        contextWindow: contextWindow,
                      }
                    : {}),
                });
          customAgentSpec2 = isNestedSideQuestion ? undefined : customAgentSpec;
          var items = L
              ? buildHelpSideQuestionItems(conversationId, question)
              : (items2 ??
                (question
                  ? [
                      create(codeiumCommonPb.TextOrScopeItemSchema, {
                        chunk: {
                          case: "text",
                          value: question,
                        },
                      }),
                    ]
                  : [])),
            startStepIndex = startStepIndex2 ?? selector5(agentStateProvider.getState()) ?? 0,
            cascadeCreated = false,
            requestId = shouldDelegateToAuxPane ? generateUuid2() : undefined,
            onCascadeCreateFailed = () => {
              if (requestId) {
                dispatch(
                  dropOptimisticAnnotationBatch({
                    cascadeIds: [conversationId],
                    requestId: requestId,
                  })
                );
              }
            },
            { cascadeId: cascadeId, promise: promise } = start({
              initialItems: items,
              initialMedia: media,
              cascadeConfig: cascadeConfig,
              customAgentSpec: customAgentSpec2,
              trajectorySource: trajectorySource,
              parentTrajectoryLength: startStepIndex,
              question: question,
              startTimestamp: startTimestamp,
              onCascadeCreated: () => {
                cascadeCreated = true;
                if (requestId) {
                  dispatch(
                    settleOptimisticAnnotationBatch({
                      cascadeIds: [conversationId],
                      requestId: requestId,
                    })
                  );
                  setTimeout(onCascadeCreateFailed, 3e3);
                }
              },
              onCascadeCreateFailed: onCascadeCreateFailed,
            });
          if (
            !hasParentConversation &&
            asAForkEnabled2 &&
            modelConfig?.value !== undefined &&
            modelConfig.label
          ) {
            dispatch(
              conversationSeeded({
                conversationId: cascadeId,
                model: modelConfig.value,
                customLabel: modelConfig.label,
                contextWindow: contextWindow,
                sourceConversationId: conversationId,
                ...(startStepIndex > 0 && {
                  pick: {
                    atStep: startStepIndex,
                    queuedMessageIds: [],
                  },
                }),
              })
            );
          }
          var optimisticMessage = appendOptimisticUserMessage(
              media !== undefined
                ? {
                    cascadeId: cascadeId,
                    items: items,
                    media: media,
                    startStepIndex: startStepIndex,
                  }
                : {
                    cascadeId: cascadeId,
                    items: items,
                    startStepIndex: startStepIndex,
                  }
            ),
            panelScope = {
              kind: "cascadeId",
              cascadeId: conversationId,
            },
            ancestorCascadeInScope = findAncestorCascadeInScope(state, conversationId, context),
            tab = getSideQuestionTabId(cascadeId),
            state2 = store.getState(),
            sidePanelPane = state2.sidePanelV2
              ? getSidePanelV2Pane(state2.sidePanelV2, panelScope)
              : undefined,
            tabId2 = sidePanelPane?.activeTabId,
            replacedTab;
          if (shouldDelegateToAuxPane && requestId) {
            if (replaceWithTabId && sidePanelPane) {
              let index = sidePanelPane.tabs.findIndex((tab) => tab.id === replaceWithTabId);
              if (index !== -1) {
                replacedTab = {
                  tab: sidePanelPane.tabs[index],
                  index: index,
                };
              }
            }
            dispatch(
              applyOptimisticAnnotationBatch({
                cascadeIds: [conversationId],
                annotations: {
                  addSideQuestionCascadeId: cascadeId,
                },
                requestId: requestId,
              })
            );
            if (replaceWithTabId && replacedTab) {
              dispatch(
                transformTab({
                  panelScope: panelScope,
                  sourceTabId: replaceWithTabId,
                  content: {
                    type: "sideQuestionView",
                    sideQuestionView: {
                      cascadeId: cascadeId,
                      parentCascadeId: conversationId,
                    },
                  },
                })
              );
              dispatch(
                clearPaneData({
                  tabId: replaceWithTabId,
                })
              );
              if (scope) {
                dispatch(
                  clearInputDraft({
                    scope: scope,
                    markDeleted: true,
                  })
                );
                dispatch(
                  conversationCleared({
                    conversationId: scope,
                  })
                );
              }
            }
            openAuxTab(
              {
                type: "sideQuestionView",
                sideQuestionView: {
                  cascadeId: cascadeId,
                  parentCascadeId: conversationId,
                },
              },
              undefined,
              {
                panelScope: panelScope,
                source: "side_question_start",
              }
            );
            if (ancestorCascadeInScope) {
              openConversationFromSource(ancestorCascadeInScope, conversationId, {
                tab: tab,
              });
            }
          }
          if (!asAForkEnabled2) {
            dispatch(
              startSideQuestion({
                conversationId: conversationId,
                question: question,
                cascadeId: cascadeId,
                startTimestamp: startTimestamp,
                ...(mode
                  ? {
                      mode: mode,
                    }
                  : {}),
              })
            );
          }
          startTimestamp = (ya, Da) => {
            if (!scope || !Da) {
              Da = scope ?? conversationId;
              if (!(
                context2.draftsRef.current?.get(Da) ?? store.getState().inputDrafts?.drafts[Da]
              )) {
                Da = composerItems ?? items;
                var draftMedia = media ?? [],
                  inputBoxControls = createInputBoxControls({
                    ...context2,
                    draftsRef: context2.draftsRef.current
                      ? context2.draftsRef
                      : {
                          current: createInputDraftsMap(store, dispatch),
                        },
                  });
                if (scope) {
                  dispatch(
                    clearInputDraft({
                      scope: scope,
                      markDeleted: false,
                    })
                  );
                  inputBoxControls.setDraft(scope, Da, draftMedia);
                  if (ya) {
                    inputBoxControls.restoreInput(Da, draftMedia);
                  }
                  ya = (store.getState().modelSelection ?? initialState6).byConversation;
                  if (!(!draftModelSelection || scope in ya)) {
                    dispatch(
                      modelPicked({
                        conversationId: scope,
                        fallbackConversationId: conversationId,
                        model: draftModelSelection.model,
                        customLabel: draftModelSelection.customLabel,
                        contextWindow: draftModelSelection.contextWindow ?? "Default",
                      })
                    );
                  }
                } else {
                  inputBoxControls.setDraft(conversationId, Da, draftMedia);
                  inputBoxControls.restoreInput(Da, draftMedia);
                }
              }
            }
          };
          try {
            G(await promise);
            let e2eLatencyMs = Math.round(performance.now() - perfStartTime);
            logEvent(analyticsEvents.SIDE_QUESTION_CASCADE_CREATED, {
              extra: {
                e2e_latency_ms: e2eLatencyMs.toString(),
                cascade_id: cascadeId,
              },
            });
          } catch (error2) {
            G();
            if (cascadeCreated) {
              if (isForkAbortedOrCanceled(error2)) optimisticMessage.dispose();
              else {
                var message = formatErrorMessage(error2);
                if (asAForkEnabled2) {
                  optimisticMessage.markAsFailed(message);
                  recordError(uiErrorIds.SEND_MESSAGE_FAILED, error2);
                  showNotification({
                    title: "Failed to send side question",
                    message: message,
                    tag: "send-side-question-error",
                  });
                } else {
                  optimisticMessage.dispose();
                  dispatch(
                    setSideQuestionError({
                      conversationId: conversationId,
                      error: message,
                    })
                  );
                }
              }
            } else {
              optimisticMessage.dispose();
              if (asAForkEnabled) {
                dispatch(
                  conversationCleared({
                    conversationId: cascadeId,
                  })
                );
              }
              let shouldDeleteTrajectory =
                  error2 instanceof EphemeralForkAbortedError && error2.deleteTrajectory,
                sidePanelV2 = store.getState().sidePanelV2,
                currentPane = sidePanelV2 ? getSidePanelV2Pane(sidePanelV2, panelScope) : undefined,
                hasSideQuestionTab = !!currentPane?.tabs.some((tab2) => tab2.id === tab),
                isTabActive = !sidePanelV2 || currentPane?.activeTabId === tab,
                shouldSkipDraftRestore =
                  !(!scope || !currentPane?.tabs.some((tab) => tab.id === tabId)) ||
                  !(!replacedTab || hasSideQuestionTab);
              if (requestId) {
                if (!isForkAbortedOrCanceled(error2)) onCascadeCreateFailed();
                dispatch(
                  applyOptimisticAnnotation({
                    cascadeId: conversationId,
                    annotations: {
                      removeSideQuestionCascadeId: cascadeId,
                    },
                  })
                );
                G = (nextTabId) => {
                  if (isSamePanelScope(panelScope, getPanelScope())) {
                    setTabSearchParam(nextTabId);
                  }
                };
                if (
                  asAForkEnabled2 &&
                  replacedTab &&
                  !shouldDeleteTrajectory &&
                  hasSideQuestionTab
                ) {
                  dispatch(
                    restoreReplacedTab({
                      panelScope: panelScope,
                      tab: replacedTab.tab,
                      index: replacedTab.index,
                      removeTabOrderId: tab,
                    })
                  );
                  if (isTabActive) G(replacedTab.tab.id);
                } else {
                  dispatch(
                    pruneTabs({
                      panelScope: panelScope,
                      tabIds: [tab],
                    })
                  );
                  if ((!shouldDeleteTrajectory && hasSideQuestionTab) || !replacedTab) {
                    if (isTabActive) {
                      tabId2 = replacedTab && tabId2 === replaceWithTabId ? undefined : tabId2;
                      dispatch(
                        setActiveTab({
                          panelScope: panelScope,
                          tabId: tabId2,
                        })
                      );
                      G(tabId2);
                    }
                  } else if (isTabActive) {
                    let activeTabId = store.getState().sidePanelV2
                      ? getSidePanelV2Pane(store.getState().sidePanelV2, panelScope)?.activeTabId
                      : undefined;
                    G(activeTabId);
                  }
                }
              }
              if (isForkAbortedOrCanceled(error2)) {
                if (asAForkEnabled && !shouldDeleteTrajectory)
                  startTimestamp(isTabActive, shouldSkipDraftRestore);
              } else {
                var error = formatErrorMessage(error2);
                if (asAForkEnabled2) {
                  recordError(uiErrorIds.CONVERSATION_START_FAILED, error2);
                  showNotification({
                    title: "Failed to start side question",
                    message: error,
                    tag: "start-side-question-error",
                  });
                  startTimestamp(isTabActive, shouldSkipDraftRestore);
                } else {
                  dispatch(
                    setSideQuestionError({
                      conversationId: conversationId,
                      error: error,
                    })
                  );
                }
              }
            }
          }
        }
      },
      [
        conversationId,
        resolveConfig,
        asAForkEnabled,
        delegatedToAuxPaneTab,
        setTabSearchParam,
        openAuxTab,
        openConversationFromSource,
        context,
        getPanelScope,
        customAgentSpec,
        agentStateProvider,
        trajectorySource,
        start,
        appendOptimisticUserMessage,
        context2,
        store,
        dispatch,
        logEvent,
        recordError,
        showNotification,
        buildBindings,
        featureManager,
      ]
    ),
  };
}
export function useUpdateConversationAnnotations() {
  var dispatch = useDispatch(),
    updateConversationAnnotations =
      React.useContext(AgentServiceContext)?.updateConversationAnnotations,
    addNotification = useShowNotification(),
    { logEvent: logEvent } = useLogEvent(),
    recordError = useRecordError(),
    awaitConversationStarted = useAwaitConversationCondition(selectIsConversationCreating);
  return React.useCallback(
    async (params) => {
      if (!updateConversationAnnotations)
        return {
          ok: false,
          error: Error("No agent service to write to"),
        };
      let result = await dispatch(
        asyncThunk({
          ...params,
          deps: {
            agentService: {
              updateConversationAnnotations: updateConversationAnnotations,
            },
            addNotification: addNotification,
            logEvent: logEvent,
            recordError: recordError,
            awaitConversationStarted: awaitConversationStarted,
          },
        })
      );
      return asyncThunk.fulfilled.match(result)
        ? result.payload
        : {
            ok: false,
            error: result.error,
          };
    },
    [
      dispatch,
      updateConversationAnnotations,
      addNotification,
      logEvent,
      recordError,
      awaitConversationStarted,
    ]
  );
}
function deferTrajectorySummaryUpdate({
  projectId: projectId,
  envId: envId,
  cascadeId: cascadeId,
  initialOptimisticText: initialOptimisticText,
  provider: provider,
  pushTrajectorySummariesUpdate: pushTrajectorySummariesUpdate,
  cloud: cloud,
}) {
  var tryPushUpdate = () => {
    var workspaceUris = provider?.getState(),
      state = workspaceUris?.isPlaceholder ? undefined : workspaceUris;
    workspaceUris = [];
    var isReady = false;
    if (envId) {
      state = state?.project?.environments?.environments?.find(
        (environment) => environment.id === envId
      );
      if (state?.resources?.resources) {
        workspaceUris = getNormalizedFolderUris(state.resources.resources);
      }
      if (state) {
        isReady = true;
      }
    } else {
      if (state?.project) {
        if (state.project.projectResources?.resources) {
          workspaceUris = getNormalizedFolderUris(state.project.projectResources.resources);
        }
        isReady = true;
      }
    }
    pushTrajectorySummariesUpdate({
      type: "create",
      cascadeId: cascadeId,
      workspaceUris: workspaceUris,
      createdAt: new Date(),
      initialText: initialOptimisticText,
      projectId: projectId,
      envId: envId,
      cloud: cloud,
    });
    return isReady;
  };
  if (provider && !tryPushUpdate()) {
    let timeoutId = undefined,
      subscription = provider.onDidChange(() => {
        if (tryPushUpdate()) {
          subscription.dispose();
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
        }
      });
    timeoutId = setTimeout(() => {
      subscription.dispose();
      console.warn(
        `[deferTrajectorySummaryUpdate] Timeout waiting for environment ${envId} workspaces`
      );
    }, 4e3);
  }
}
function useIsPermissionPresetAllowed() {
  var presetOptions = usePermissionPresets().presetOptions,
    presetOptions2 = usePermissionPresets({
      isCloudProject: true,
    }).presetOptions,
    adminSettingsPolicy = useAdminSettingsPolicy(),
    adminSettingsPolicy2 = useAdminSettingsPolicy({
      ignoreLocalSandbox: true,
    });
  return useEventCallback(
    (preset, isCloudProject) =>
      (isCloudProject ? presetOptions2 : presetOptions).includes(preset) &&
      (isCloudProject ? adminSettingsPolicy2 : adminSettingsPolicy).isSettingOptionAllowed(
        "permissionPreset",
        preset
      )
  );
}
function subscribePermissionPresetOverride(listener) {
  permissionPresetOverrideListeners.add(listener);
  return () => {
    permissionPresetOverrideListeners.delete(listener);
  };
}
function setPendingPermissionPreset(override) {
  if (pendingPermissionPreset !== override) {
    pendingPermissionPreset = override;
    for (let listener of permissionPresetOverrideListeners) listener();
  }
}
export function setPermissionPresetOverride(key, preset) {
  if (preset) {
    if (pendingPermissionPreset?.key !== key || pendingPermissionPreset.preset !== preset) {
      setPendingPermissionPreset({
        key: key,
        preset: preset,
      });
    }
  } else {
    if (pendingPermissionPreset?.key === key) {
      setPendingPermissionPreset(null);
    }
  }
}
export function usePermissionPresetOverride(key) {
  var override = React.useSyncExternalStore(
    subscribePermissionPresetOverride,
    () => pendingPermissionPreset
  );
  return override?.key === key ? override.preset : null;
}
function getBestOfNBusyErrorMessage(busyReason) {
  if (busyReason)
    switch (busyReason) {
      case "RUNNING":
        return "Cannot start best-of-N mode while the agent is running";
      case "SUBAGENTS_RUNNING":
        return "Cannot start best-of-N mode: some subagents are still running.";
      case "BACKGROUND_TASKS_RUNNING":
        return "Cannot start best-of-N mode: background tasks are still running.";
    }
}
function clampBattleForkCount(numForks) {
  return Math.max(2, Math.min(numForks ?? 2, 10));
}
function computeBattleArmCount(length, numForks, length2) {
  length = length >= 2 ? length : clampBattleForkCount(numForks);
  return length2 === 0 ? length : Math.min(Math.max(length, length2), 10);
}
export function buildBattleArms(models, numForks, battleHarnesses = []) {
  return Array.from(
    {
      length: computeBattleArmCount(models.length, numForks, battleHarnesses.length),
    },
    (unused, index) => ({
      model: models[index] ?? models[0],
      harness: battleHarnesses.length ? (battleHarnesses[index] ?? "control") : "",
    })
  );
}
export function buildBattleConfig(models, numForks, battleHarnesses = []) {
  if (!battleHarnesses.length)
    return {
      models: models,
      numForks: clampBattleForkCount(numForks),
    };
  numForks = buildBattleArms(models, numForks, battleHarnesses);
  return {
    models: models.length >= 2 ? numForks.map((item, index) => models[index] ?? models[0]) : models,
    numForks: numForks.length,
    contribVariants: numForks.map((item) => item.harness),
  };
}
function resolveBattleArmConfigs(battleConfig, resolveArmConfig) {
  var models = battleConfig.models,
    modelsToUse = battleConfig.numForks,
    contribVariants = battleConfig.contribVariants;
  battleConfig =
    models && models.length >= 2
      ? models
      : Array.from(
          {
            length: clampBattleForkCount(modelsToUse),
          },
          () => models?.[0]
        );
  modelsToUse = battleConfig.map((item) => item?.value ?? codeiumCommonPb.Model.UNSPECIFIED);
  return {
    armConfigs: battleConfig.map((item) => resolveArmConfig(item)),
    modelsToUse: modelsToUse,
    forksCount: modelsToUse.length,
    armVariants: battleConfig.map((item, index) => contribVariants?.[index]?.trim() ?? ""),
  };
}
function buildBattleArmRequests(cascadeId, battleParams, armConfigs, customAgentSpec) {
  return armConfigs.map((cascadeConfig) => ({
    cascadeId: cascadeId,
    items: battleParams.items,
    media: battleParams.media,
    ...battleParams.reviewComments,
    cascadeConfig: cascadeConfig,
    customAgentSpec: customAgentSpec,
  }));
}
function buildStartBattleModeRequest(
  cascadeId,
  battleParams,
  models,
  childrenConversationIds,
  armConfigs,
  citc,
  gitCloneStrategy,
  armVariants = [],
  baseAgentSpec
) {
  models = {
    cascadeId: cascadeId,
    numForks: models.length,
    models: models,
    childrenConversationIds: childrenConversationIds,
    forkAtStepIndex: battleParams.forkAtStepIndex,
    cloneStrategy: create(cortexPb.CloneStrategySchema, {
      citc: citc,
      git: gitCloneStrategy,
    }),
  };
  childrenConversationIds = armVariants.some((item) => item);
  switch (battleParams.type) {
    case "user_initiated":
      return {
        ...models,
        cascadeConfig: armConfigs[0],
        items: battleParams.items,
        media: battleParams.media,
        ...battleParams.reviewComments,
        contribVariants: childrenConversationIds ? armVariants : [],
        requests: buildBattleArmRequests(cascadeId, battleParams, armConfigs, baseAgentSpec),
      };
    case "auto_triggered":
      return {
        ...models,
        cascadeConfig: armConfigs[0],
        items: battleParams.items,
        media: battleParams.media,
        autoTriggered: true,
        triggerTag: battleParams.triggerTag,
        ...battleParams.reviewComments,
        contribVariants: childrenConversationIds ? armVariants : [],
        requests: buildBattleArmRequests(cascadeId, battleParams, armConfigs, baseAgentSpec),
      };
    case "trajectory_steering":
      return {
        ...models,
        items: [],
        plannerResponse: battleParams.plannerResponse,
        continueAfterInjection: battleParams.continueAfterInjection,
      };
  }
}
export function useBattleTriggerPrompt(cascadeId, getTrajectoryLength) {
  var dispatch = useDispatch(),
    { logEvent: logEvent } = useLogEvent(),
    battleModeFeature = useFeatureManager().get("battleModeFeature"),
    undefinedRef = React.useRef(undefined),
    showAutoTriggeredBattleFeedback = useSelector((state) =>
      cascadeId ? !!state.battleTrigger?.pendingAutoTriggerBattleSurveys?.[cascadeId] : false
    ),
    setShowAutoTriggerSurvey = React.useCallback(
      (show) => {
        if (cascadeId) {
          dispatch(
            setPendingAutoTriggerBattleSurvey({
              cascadeId: cascadeId,
              show: show,
            })
          );
        }
      },
      [cascadeId, dispatch]
    ),
    ref = React.useRef(cascadeId),
    selector = useSelector((state) => {
      var prevCascadeId = ref.current;
      state = prevCascadeId
        ? state.battleTrigger?.pendingTriggerPrompts?.[prevCascadeId]
        : undefined;
      return state;
    }),
    logAutoTriggerReject = React.useCallback(
      (convoId, rejectionReasons, optOutForTwoDays, triggerTag) => {
        logEvent("battle_mode_auto_trigger_reject", {
          extra: {
            convoId: convoId,
            trajectoryId: convoId,
            stepIndex: String(getTrajectoryLength?.() ?? 0),
            rejectionReasons: rejectionReasons,
            optOutForTwoDays: String(optOutForTwoDays ?? false),
            triggerTag: triggerTag ?? "",
          },
        });
      },
      [getTrajectoryLength, logEvent]
    );
  React.useEffect(() => {
    if (cascadeId !== ref.current) {
      let cascadeId2 = ref.current;
      if (cascadeId2 && (selector || showAutoTriggeredBattleFeedback)) {
        logAutoTriggerReject(cascadeId2, "Auto-dismissed due to conversation switching");
        if (selector) {
          selector.resolve(false);
          dispatch(
            setPendingTriggerPrompt({
              cascadeId: cascadeId2,
            })
          );
        }
      }
      ref.current = cascadeId;
      setShowAutoTriggerSurvey(false);
    }
  }, [
    cascadeId,
    selector,
    showAutoTriggeredBattleFeedback,
    setShowAutoTriggerSurvey,
    logAutoTriggerReject,
    dispatch,
  ]);
  var battleTriggerPrompt = useSelector((state) => {
      state = cascadeId ? state.battleTrigger?.pendingTriggerPrompts?.[cascadeId] : undefined;
      return state;
    }),
    confirmBattleTrigger = React.useCallback(
      async ({
        targetN: targetN,
        conversationId: conversationId,
        bannerText: bannerText,
        triggerTag: triggerTag,
      }) => {
        var cascadeId2 = conversationId ?? cascadeId;
        return cascadeId2
          ? new Promise((resolve2) => {
              function resolve(accepted) {
                clearTimeout(timeoutId);
                resolve2({
                  accepted: accepted,
                  stepIndex: String(getTrajectoryLength?.() ?? 0),
                });
              }
              var timeoutId = setTimeout(() => {
                resolve(false);
                dispatch(
                  setPendingTriggerPrompt({
                    cascadeId: cascadeId2,
                  })
                );
                logAutoTriggerReject(cascadeId2, "timeout", false, triggerTag);
              }, 6e4);
              dispatch(
                setPendingTriggerPrompt({
                  cascadeId: cascadeId2,
                  targetN: targetN,
                  bannerText: bannerText,
                  triggerTag: triggerTag,
                  resolve: resolve,
                })
              );
            })
          : {
              accepted: false,
              stepIndex: "-1",
            };
      },
      [cascadeId, getTrajectoryLength, dispatch, logAutoTriggerReject]
    ),
    respondToBattleTrigger = React.useCallback(
      (accepted) => {
        if (battleTriggerPrompt) {
          let triggerTag = battleTriggerPrompt.triggerTag;
          battleTriggerPrompt.resolve(accepted);
          if (cascadeId) {
            dispatch(
              setPendingTriggerPrompt({
                cascadeId: cascadeId,
              })
            );
            if (!accepted) {
              if (Math.random() < 0.05) {
                undefinedRef.current = triggerTag;
                setShowAutoTriggerSurvey(true);
              } else {
                undefinedRef.current = undefined;
                setShowAutoTriggerSurvey(false);
                logAutoTriggerReject(cascadeId, "Rejected (survey not sampled)", false, triggerTag);
              }
            }
          }
        }
      },
      [battleTriggerPrompt, cascadeId, setShowAutoTriggerSurvey, logAutoTriggerReject, dispatch]
    ),
    handleRejectionFeedback = React.useCallback(
      (rejectionReasons, optOutForTwoDays) => {
        if (cascadeId) {
          logAutoTriggerReject(cascadeId, rejectionReasons, optOutForTwoDays, undefinedRef.current);
        }
        if (optOutForTwoDays && battleModeFeature?.optOutAutoTrigger) {
          battleModeFeature.optOutAutoTrigger();
        }
        undefinedRef.current = undefined;
        setShowAutoTriggerSurvey(false);
      },
      [cascadeId, battleModeFeature, logAutoTriggerReject, setShowAutoTriggerSurvey]
    );
  return {
    battleTriggerPrompt: battleTriggerPrompt,
    confirmBattleTrigger: confirmBattleTrigger,
    respondToBattleTrigger: respondToBattleTrigger,
    showAutoTriggeredBattleFeedback: showAutoTriggeredBattleFeedback,
    handleRejectionFeedback: handleRejectionFeedback,
  };
}
function useBattleAutoTriggerHandler(confirmBattleTrigger, currentModelConfig, conversationId) {
  var { detectBattleModeAutoTrigger: detectBattleModeAutoTrigger } = useAgentServiceContext(),
    { logEvent: logEvent } = useLogEvent(),
    battleModeFeature = useFeatureManager().get("battleModeFeature"),
    selector = useSelector((state) =>
      conversationId ? selectIsBattleMode(state, conversationId) : false
    );
  return React.useCallback(
    async (params) => {
      if (!confirmBattleTrigger || selector || !battleModeFeature) return null;
      let targetN = 0,
        triggerTag = "",
        bannerText = "";
      if (detectBattleModeAutoTrigger)
        try {
          let detectionResult = await detectBattleModeAutoTrigger({
            cascadeId: params.userMessage.cascadeId,
            model: currentModelConfig?.value,
            userMessage: params.userMessage,
          });
          targetN = detectionResult.targetBattleN || 0;
          triggerTag = detectionResult.triggerTag || "";
          bannerText = detectionResult.bannerText || "";
        } catch (error) {
          undefined;
          console.error("Failed to detect battle mode auto-trigger", error);
        }
      if (targetN >= 2) {
        let confirmation = await confirmBattleTrigger({
          targetN: targetN,
          conversationId: params.userMessage.cascadeId,
          bannerText: bannerText,
          triggerTag: triggerTag,
        });
        if (confirmation.accepted) {
          logEvent("battle_mode_auto_trigger_accept", {
            extra: {
              convoId: params.userMessage.cascadeId,
              trajectoryId: params.userMessage.cascadeId,
              stepIndex: confirmation.stepIndex,
              triggerTag: triggerTag,
            },
          });
          return {
            type: 2,
            items: params.userMessage.items,
            media: params.userMessage.media || [],
            environment: 1,
            parentCascadeId: params.userMessage.cascadeId,
            battleConfig: {
              models: currentModelConfig ? [currentModelConfig] : [],
              numForks: targetN,
            },
            workspaceUri: params.workspaceUri,
            agentWorkspaceUri: params.agentWorkspaceUri,
            projectEnvironmentConfig: params.projectConfig
              ? Promise.resolve(params.projectConfig)
              : undefined,
            autoTriggered: true,
            triggerTag: triggerTag,
          };
        }
      }
      return null;
    },
    [
      confirmBattleTrigger,
      currentModelConfig,
      detectBattleModeAutoTrigger,
      logEvent,
      selector,
      battleModeFeature,
    ]
  );
}
function buildCommentPositioning(selection) {
  return {
    startLine: selection?.startLine ?? 0,
    endLine: selection?.endLine ?? 0,
    textSelection: selection?.content ?? "",
    beforeText: selection?.beforeText ?? "",
    afterText: selection?.afterText ?? "",
  };
}
function mapFileDiffCommentRestores(fileDiffComments) {
  return fileDiffComments.map((item) => ({
    fileUri: item.fileUri,
    comments: item.diffCommentInfos.map((diffCommentInfo) => ({
      id: generateUuid(),
      comment: diffCommentInfo.comment,
      diffSelectionInfo: {
        originalSelection: diffCommentInfo.originalSelection,
        modifiedSelection: diffCommentInfo.modifiedSelection,
      },
      initialPositioning: buildCommentPositioning(
        diffCommentInfo.modifiedSelection ?? diffCommentInfo.originalSelection
      ),
    })),
  }));
}
function mapFileCommentRestores(fileComments, scope) {
  var restoredComments = [];
  for (let fileEntry of fileComments)
    for (let commentInfo of fileEntry.fileCommentInfos)
      restoredComments.push({
        fileUri: fileEntry.fileUri,
        scope: scope,
        commentId: generateUuid(),
        comment: commentInfo.comment,
        selection: commentInfo.selection,
        imageSelection: commentInfo.imageSelection,
        initialPositioning: buildCommentPositioning(commentInfo.selection),
      });
  return restoredComments;
}
export function useReviewCommentsActions() {
  var store = useStore(),
    dispatch = useDispatch(),
    panelScopeKey2 = getPanelScopeKey2(usePanelScope()),
    getReviewComments = React.useCallback(
      ({ cascadeId: cascadeId }) => {
        var comments = store.getState().comments,
          scopeKey = cascadeId ?? panelScopeKey2;
        return {
          artifactComments: buildArtifactCommentProtos(comments.artifacts, scopeKey),
          fileDiffComments: buildFileDiffCommentProtos(comments.diffs, cascadeId),
          fileComments: scopeKey ? getFileCommentsForScope(comments, scopeKey) : [],
        };
      },
      [store, panelScopeKey2]
    ),
    cleanupComments = React.useCallback(
      ({ cascadeId: cascadeId }) => {
        if (cascadeId) {
          dispatch(clearDiffComments(cascadeId));
        }
        if ((cascadeId = cascadeId ?? panelScopeKey2)) {
          dispatch(clearArtifactComments(cascadeId));
          dispatch(clearFileComments(cascadeId));
        }
      },
      [dispatch, panelScopeKey2]
    ),
    restoreReviewComments = React.useCallback(
      ({ cascadeId: cascadeId, comments: comments }) => {
        var cascadeId2 = cascadeId ?? panelScopeKey2;
        if (cascadeId2 && comments.artifactComments) {
          var textSelection = comments.artifactComments,
            restoredComments = [];
          for (artifactComment of textSelection) {
            var croppedImageDataUrl =
                artifactComment.scope.case === "selections"
                  ? artifactComment.scope.value.selections
                  : undefined,
              artifactSelection = croppedImageDataUrl?.[0];
            textSelection =
              artifactSelection?.selection.case === "textSelection"
                ? artifactSelection.selection.value
                : undefined;
            let initialPositioning = buildCommentPositioning(textSelection);
            artifactSelection =
              artifactSelection ?? create(codeiumCommonPb.ArtifactSelectionSchema, {});
            if (
              isHttpUrl(artifactComment.artifactUri) &&
              textSelection &&
              ((croppedImageDataUrl = extractCroppedImageDataUrl(croppedImageDataUrl)),
              croppedImageDataUrl !== undefined &&
                (initialPositioning.croppedImageDataUrl = croppedImageDataUrl),
              (croppedImageDataUrl = parseElementSelectionContent(textSelection.content)))
            ) {
              initialPositioning.textSelection = croppedImageDataUrl.text;
              initialPositioning.locator = croppedImageDataUrl.locator;
              initialPositioning.isElementSelection = true;
              artifactSelection = create(codeiumCommonPb.ArtifactSelectionSchema, {
                selection: {
                  case: "textSelection",
                  value: create(codeiumCommonPb.TextSelectionSchema, {
                    startLine: textSelection.startLine,
                    endLine: textSelection.endLine,
                    content: croppedImageDataUrl.text,
                    beforeText: textSelection.beforeText,
                    afterText: textSelection.afterText,
                  }),
                },
              });
            }
            restoredComments.push({
              id: generateUuid(),
              cascadeId: cascadeId2,
              ari: createArtifactRef(artifactComment.artifactUri),
              artifactSelection: artifactSelection,
              comment: artifactComment.comment,
              pageTitle: artifactComment.pageTitle || undefined,
              initialPositioning: initialPositioning,
            });
          }
          var artifactComment = restoredComments;
          restoredComments = new Map();
          for (let restoredComment of artifactComment) {
            artifactComment = restoredComment.ari.sourceUri;
            textSelection = restoredComments.get(artifactComment) ?? [];
            textSelection.push(restoredComment);
            restoredComments.set(artifactComment, textSelection);
          }
          for (let [artifactSourceUri, toAdd] of restoredComments)
            dispatch(
              updateArtifactComments({
                type: "deltaComments",
                artifactSourceUri: artifactSourceUri,
                toAdd: toAdd,
              })
            );
        }
        if (cascadeId && comments.fileDiffComments)
          for (let diffRestore of mapFileDiffCommentRestores(comments.fileDiffComments))
            dispatch(
              updateDiffComments({
                type: "deltaComments",
                cascadeId: cascadeId,
                fileUri: diffRestore.fileUri,
                toAdd: diffRestore.comments,
              })
            );
        if (cascadeId2 && comments.fileComments)
          for (let fileComment of mapFileCommentRestores(comments.fileComments, cascadeId2))
            dispatch(addFileComment(fileComment));
      },
      [dispatch, panelScopeKey2]
    );
  return React.useMemo(
    () => ({
      getReviewComments: getReviewComments,
      cleanupComments: cleanupComments,
      restoreReviewComments: restoreReviewComments,
    }),
    [getReviewComments, cleanupComments, restoreReviewComments]
  );
}
function useLogCascadeMessageSent(options) {
  var { logEvent: logEvent } = useLogEvent(),
    projectState = useCurrentProjectId(),
    selector = useSelector(selectSidebarProjectIds),
    projectManagementService = useProjectManagementService(),
    sidebarProjectId = projectState && selector.includes(projectState) ? projectState : "";
  projectState = React.useMemo(
    () =>
      sidebarProjectId
        ? projectManagementService.getProjectStateProvider(sidebarProjectId)
        : undefined,
    [sidebarProjectId, projectManagementService]
  );
  projectState = useObservableState(projectState);
  var isGoogle3Concept = isGoogle3Project(projectState);
  return React.useCallback(
    ({ intent: intent }) => {
      logCascadeMessageSentEvent({
        logEvent: logEvent,
        intent: intent,
        currentModelConfig: options.currentModelConfig,
        isGoogle3Concept: isGoogle3Concept,
      });
    },
    [logEvent, isGoogle3Concept, options.currentModelConfig]
  );
}
function collectSideQuestionCascadeIds(
  state,
  explicitForkCascadeId,
  ephemeralForks,
  parentCascadeId
) {
  var set = new Set();
  if (typeof explicitForkCascadeId === "string") {
    if (explicitForkCascadeId) set.add(explicitForkCascadeId);
  } else if (explicitForkCascadeId)
    for (let cascadeId of explicitForkCascadeId) {
      if (cascadeId) set.add(cascadeId);
    }
  if (ephemeralForks && parentCascadeId)
    for (let [forkCascadeId, fork] of Object.entries(ephemeralForks)) {
      explicitForkCascadeId = forkCascadeId;
      if (fork.parentConversationId === parentCascadeId) set.add(explicitForkCascadeId);
    }
  if (state?.cascadeId) {
    set.add(state.cascadeId);
  }
  if (state?.history)
    for (let historyEntry of state.history) {
      if (historyEntry.cascadeId) set.add(historyEntry.cascadeId);
    }
  return Array.from(set);
}
function getAncestorCascadeIds(parentCascadeId, summariesState) {
  for (
    var ancestorCascadeIds = [], set = new Set();
    parentCascadeId && !set.has(parentCascadeId);
  ) {
    set.add(parentCascadeId);
    ancestorCascadeIds.push(parentCascadeId);
    parentCascadeId = summariesState
      ? selectParentConversationId(summariesState, parentCascadeId)
      : undefined;
  }
  return ancestorCascadeIds;
}
export function cleanupSideQuestions({
  parentCascadeId: parentCascadeId,
  state: state,
  ephemeralForks: ephemeralForks,
  explicitForkCascadeId: explicitForkCascadeId,
  onlyForkCascadeId: onlyForkCascadeId,
  summariesState: summariesState,
  dispatch: dispatch,
  deleteCascadeTrajectory: deleteCascadeTrajectory,
  recordError: recordError,
  deleteErrorId = uiErrorIds.SIDE_QUESTION_CLEANUP_FAILED,
  onDeleteFailed: onDeleteFailed,
  onDeleted: onDeleted,
}) {
  state = collectSideQuestionCascadeIds(
    state,
    explicitForkCascadeId,
    ephemeralForks,
    parentCascadeId
  );
  state = onlyForkCascadeId ? [onlyForkCascadeId] : state;
  summariesState = parentCascadeId ? getAncestorCascadeIds(parentCascadeId, summariesState) : [];
  for (let conversationId of state) {
    dispatch(
      cancelStartingConversation({
        conversationId: conversationId,
        deleteTrajectory: true,
      })
    );
    dispatch(
      unregisterStartingConversation({
        conversationId: conversationId,
      })
    );
    dispatch(
      api5.internalActions.removeQueryResult({
        queryCacheKey: conversationId,
      })
    );
    dispatch(unregisterEphemeralFork(conversationId));
    clearInputDraftAndScope(dispatch, {
      scope: conversationId,
      markDeleted: true,
    });
    dispatch(
      conversationCleared({
        conversationId: conversationId,
      })
    );
    let requestId,
      cascadeIds = parentCascadeId ? [parentCascadeId] : [],
      dropOptimisticBatch = () => {
        if (requestId && cascadeIds.length > 0) {
          dispatch(
            dropOptimisticAnnotationBatch({
              cascadeIds: cascadeIds,
              requestId: requestId,
            })
          );
        }
      };
    if (parentCascadeId) {
      for (let cascadeId of summariesState)
        dispatch(
          pruneTabs({
            panelScope: {
              kind: "cascadeId",
              cascadeId: cascadeId,
            },
            tabIds: [getSideQuestionTabId(conversationId)],
          })
        );
      requestId = generateUuid2();
      dispatch(
        applyOptimisticAnnotationBatch({
          cascadeIds: cascadeIds,
          annotations: {
            removeSideQuestionCascadeId: conversationId,
          },
          requestId: requestId,
        })
      );
    }
    if (deleteCascadeTrajectory) {
      (async () => {
        try {
          await deleteCascadeTrajectory(conversationId);
          if (requestId && cascadeIds.length > 0) {
            dispatch(
              settleOptimisticAnnotationBatch({
                cascadeIds: cascadeIds,
                requestId: requestId,
              })
            );
            setTimeout(dropOptimisticBatch, 3e3);
          }
          onDeleted?.();
        } catch (error) {
          undefined;
          dropOptimisticBatch();
          recordError?.(deleteErrorId, error);
          onDeleteFailed?.(error);
        }
      })();
    } else {
      dropOptimisticBatch();
    }
  }
  if (parentCascadeId && !onlyForkCascadeId) {
    onlyForkCascadeId = getSideQuestionDraftScope(parentCascadeId);
    clearInputDraftAndScope(dispatch, {
      scope: onlyForkCascadeId,
      markDeleted: true,
    });
    dispatch(
      conversationCleared({
        conversationId: onlyForkCascadeId,
      })
    );
    dispatch(
      pruneTabs({
        panelScope: {
          kind: "cascadeId",
          cascadeId: parentCascadeId,
        },
        tabIds: [tabId],
      })
    );
    dispatch(clearSideQuestion(parentCascadeId));
  }
}
export function useClearSideQuestions(parentCascadeId) {
  var store = useStore(),
    dispatch = useDispatch(),
    context = React.useContext(AgentServiceContext),
    recordError = useRecordError();
  return {
    clear: React.useCallback(() => {
      var summariesState = store.getState();
      cleanupSideQuestions({
        parentCascadeId: parentCascadeId,
        state: parentCascadeId
          ? (summariesState.sideQuestion?.states[parentCascadeId] ?? DEFAULT_SIDE_QUESTION_STATE)
          : DEFAULT_SIDE_QUESTION_STATE,
        ephemeralForks: summariesState.ephemeralFork?.forks,
        summariesState: summariesState,
        dispatch: dispatch,
        deleteCascadeTrajectory: context?.deleteCascadeTrajectory,
        recordError: recordError,
      });
    }, [parentCascadeId, store, dispatch, context, recordError]),
  };
}
export function useEnsureProjectUnarchived() {
  var projectManagementService = useProjectManagementService(),
    store = useStore();
  return React.useCallback(
    (cascadeId) => {
      if (cascadeId) {
        var projectId = getTrajectorySummary(store.getState(), cascadeId)?.trajectoryMetadata
          ?.projectId;
        if (projectId) {
          cascadeId = (projectManagementService.projectsStateProvider.getState() ?? []).find(
            (item) => item.project.id === projectId
          );
          if (cascadeId?.project.archived) {
            projectManagementService.updateProject(
              create(ProjectSchema, {
                ...cascadeId.project,
                archived: false,
              })
            );
          }
        }
      }
    },
    [projectManagementService, store]
  );
}
function useCurrentWorkspaceFolderUris(cascadeId) {
  var projectManagementService = useProjectManagementService(),
    projectState = useCurrentProjectId(),
    selector = useSelector(selectSidebarProjectIds),
    sidebarProjectId = projectState && selector.includes(projectState) ? projectState : undefined;
  projectState = React.useMemo(
    () =>
      sidebarProjectId
        ? projectManagementService.getProjectStateProvider(sidebarProjectId)
        : undefined,
    [sidebarProjectId, projectManagementService]
  );
  projectState = useObservableState(projectState);
  return useWorkspaceFolderUris(cascadeId, projectState);
}
export function getUrlConversationId(url) {
  try {
    return new URL(url).searchParams.get("conversationId") ?? undefined;
  } catch {}
}
export function useSyncIframeWorkspaceChange(iframeRef, iframeLoaded, iframeUrl) {
  var activeCascadeId = useActiveCascadeId();
  iframeUrl = getUrlConversationId(iframeUrl);
  var currentWorkspaceFolderUris = useCurrentWorkspaceFolderUris(iframeUrl ?? activeCascadeId),
    workspaceUris =
      iframeUrl === undefined || iframeUrl === activeCascadeId
        ? currentWorkspaceFolderUris
        : undefined,
    current = workspaceUris !== undefined ? JSON.stringify(workspaceUris) : undefined,
    undefinedRef = React.useRef(undefined);
  React.useEffect(() => {
    if (iframeLoaded) {
      if (
        iframeRef.current &&
        workspaceUris !== undefined &&
        current !== undefined &&
        current !== undefinedRef.current
      ) {
        undefinedRef.current = current;
        iframeRef.current.contentWindow?.postMessage(
          {
            type: "workspace-change",
            payload: {
              workspaceUris: [...workspaceUris],
            },
          },
          "*"
        );
      }
    } else {
      undefinedRef.current = undefined;
    }
  }, [iframeLoaded, current, iframeRef]);
}
function omitByConversationId(record, conversationId) {
  var changed = false,
    next = {
      ...record,
    };
  for (let url of Object.keys(next)) {
    if (getUrlConversationId(url) === conversationId) {
      delete next[url];
      changed = true;
    }
  }
  return changed ? next : record;
}
function pruneNullPlaceholders(record, urlConversationId, current) {
  if (urlConversationId === undefined) return record;
  var next;
  for (let url of Object.keys(record)) {
    if (!(
      record[url] !== null ||
      current.has(url) ||
      getUrlConversationId(url) === urlConversationId
    )) {
      next ??= {
        ...record,
      };
      delete next[url];
    }
  }
  return next ?? record;
}
function pruneKeysByPrefix(record, prefixes) {
  var changed = false,
    next = {
      ...record,
    };
  for (let key of Object.keys(next)) {
    if (!prefixes.some((item) => key.startsWith(item))) {
      delete next[key];
      changed = true;
    }
  }
  return changed ? next : record;
}
function usePinConversation() {
  var store = useStore(),
    updateConversationAnnotations = useUpdateConversationAnnotations(),
    ensureProjectUnarchived = useEnsureProjectUnarchived();
  return React.useCallback(
    (cascadeId) => {
      var conversationGroupId = selectTrajectorySummaries(store.getState())[cascadeId]?.annotations
        ?.conversationGroupId;
      ensureProjectUnarchived(cascadeId);
      updateConversationAnnotations({
        cascadeId: cascadeId,
        annotations: conversationGroupId
          ? {
              pinned: true,
              conversationGroupId: "",
            }
          : {
              pinned: true,
            },
        onError: {
          action: "pin",
        },
      });
      return {
        removedFromGroup: !!conversationGroupId,
      };
    },
    [store, updateConversationAnnotations, ensureProjectUnarchived]
  );
}
function useArchiveConversations() {
  var { forceStopCascadeTree: forceStopCascadeTree } = useAgentServiceContext(),
    getActiveCascadeId = useGetActiveCascadeId(),
    navigateHome = useNavigateHome(),
    showNotification = useShowNotification(),
    dispatch = useDispatch(),
    ensureProjectUnarchived = useEnsureProjectUnarchived(),
    updateConversationAnnotations = useUpdateConversationAnnotations(),
    isSplitViewEnabled = useIsSplitViewEnabled(),
    store = useStore();
  return React.useCallback(
    (cascadeIds, notificationOptions) => {
      if (cascadeIds.length !== 0) {
        updateConversationAnnotations({
          cascadeIds: cascadeIds,
          annotations: {
            archived: true,
          },
          onError: {
            action: "archive",
          },
        });
        var archivedActive = false,
          closedPane = false;
        for (var conversationId of cascadeIds) {
          getFollowUpQueueManager(store).cancel(conversationId);
          forceStopCascadeTree({
            conversationId: conversationId,
          });
          dispatch(conversationEvicted(conversationId));
          let rootNode = store.getState().multiConvoLayout?.rootNode;
          if (
            isSplitViewEnabled &&
            findLayoutPaneByCascadeId(rootNode, conversationId) &&
            collectPaneIds(rootNode).length > 1
          ) {
            dispatch(closePane(conversationId));
            closedPane = true;
          } else {
            if (conversationId === getActiveCascadeId()) {
              archivedActive = true;
            }
          }
        }
        conversationId = getActiveLayoutCascadeIds(store.getState().multiConvoLayout?.rootNode);
        if (
          archivedActive ||
          (closedPane &&
            getActiveCascadeId() !== undefined &&
            conversationId.length === 1 &&
            cascadeIds.includes(conversationId[0]))
        ) {
          navigateHome();
        }
        showNotification({
          ...notificationOptions,
          primaryAction: {
            label: "Undo",
          },
          actionCallback: () => {
            for (let cascadeId of cascadeIds) ensureProjectUnarchived(cascadeId);
            updateConversationAnnotations({
              cascadeIds: cascadeIds,
              annotations: {
                archived: false,
              },
              onError: {
                action: "restore",
              },
            });
          },
        });
      }
    },
    [
      forceStopCascadeTree,
      getActiveCascadeId,
      navigateHome,
      showNotification,
      dispatch,
      ensureProjectUnarchived,
      updateConversationAnnotations,
      isSplitViewEnabled,
      store,
    ]
  );
}
export function getArchiveSidebarHint(isSidebarRedesignEnabled) {
  return isSidebarRedesignEnabled
    ? {
        message: "View archived in the sidebar (![tune](icon://tune) Customize Sidebar).",
        plainTextFallback: "View archived in the sidebar (Customize Sidebar).",
      }
    : {
        message: "View archived in the sidebar (![filter](icon://filter_list) menu).",
        plainTextFallback: "View archived in the sidebar (Display options menu).",
      };
}
function useAutoPinConversation() {
  var [sidebarAutoPin] = useSidebarAutoPin(),
    store = useStore(),
    pinConversation = usePinConversation();
  return React.useCallback(
    (cascadeId) => {
      if (sidebarAutoPin) {
        var summary = selectTrajectorySummaries(store.getState())[cascadeId];
        if (summary && isMember(summary)) {
          var sourceCase = summary.trajectoryMetadata?.sourceMetadata?.payload?.case;
          sourceCase = sourceCase !== "sidecar" && sourceCase !== "tool";
        } else sourceCase = false;
        if (sourceCase) {
          if (!(summary.annotations?.pinned || summary.annotations?.conversationGroupId)) {
            pinConversation(cascadeId);
          }
        }
      }
    },
    [sidebarAutoPin, store, pinConversation]
  );
}
function toEditorStateProto(otherDocuments) {
  if (otherDocuments) {
    var activeDocument = otherDocuments.activeDocument
      ? toCodeiumDocumentProto(otherDocuments.activeDocument)
      : undefined;
    otherDocuments = otherDocuments.otherDocuments?.map(toCodeiumDocumentProto) ?? [];
    return create(EditorStateSchema, {
      activeDocument: activeDocument,
      otherDocuments: otherDocuments,
    });
  }
}
function toCodeiumDocumentProto(activeDocument) {
  return create(codeiumCommonPb.DocumentSchema, {
    absoluteUri: activeDocument.uri,
    text: activeDocument.text,
    editorLanguage: activeDocument.languageId,
    cursorPosition: activeDocument.selection?.start
      ? {
          row: BigInt(activeDocument.selection.start.line),
          col: BigInt(activeDocument.selection.start.character),
        }
      : undefined,
    visibleRange: activeDocument.visibleRange
      ? {
          startPosition: activeDocument.visibleRange.start
            ? {
                row: BigInt(activeDocument.visibleRange.start.line),
                col: BigInt(activeDocument.visibleRange.start.character),
              }
            : undefined,
          endPosition: activeDocument.visibleRange.end
            ? {
                row: BigInt(activeDocument.visibleRange.end.line),
                col: BigInt(activeDocument.visibleRange.end.character),
              }
            : undefined,
        }
      : undefined,
  });
}
export function setCurrentEditorState(editorState) {
  currentEditorState = editorState;
  editorStateListeners.forEach((item) => {
    item();
  });
}
export function subscribeCurrentEditorState(listener) {
  editorStateListeners.add(listener);
  return () => {
    editorStateListeners.delete(listener);
  };
}
export function getCurrentEditorState() {
  return currentEditorState;
}
async function dispatchSendMessageIntent(intent, deps) {
  let result;
  switch (intent.type) {
    case 0:
      result = await sendNewConversationIntent(intent, deps);
      break;
    case 1:
      result = await sendFollowUpIntent(intent, deps);
      break;
    case 2:
      result = await sendBattleModeIntent(intent, deps);
      break;
    case 4:
      result = await sendSideQuestionIntent(intent, deps);
      break;
    case 5:
      result = await sendPendingMessagesIntent(intent, deps);
      break;
    case 3:
      result = await sendArtifactApprovalIntent(intent, deps);
      break;
    case 6:
      result = await sendPseudoProjectIntent(intent, deps);
      break;
    case 7:
      result = await sendContinueExecutionIntent(intent, deps);
  }
  if (result.status === "sent") {
    deps.logTelemetry({
      intent: intent,
    });
  }
  return result;
}
function isMessagePayloadEmpty(items, media, comments = {}) {
  return (
    items.length === 0 &&
    media.length === 0 &&
    (!comments.artifactComments || comments.artifactComments.length === 0) &&
    (!comments.fileDiffComments || comments.fileDiffComments.length === 0) &&
    (!comments.fileComments || comments.fileComments.length === 0)
  );
}
async function dispatchCascadeMessage(params, deps, interaction, queueSlot) {
  let {
    cascadeId: cascadeId,
    items = [],
    media = [],
    modelConfigOverride: modelConfigOverride,
    allowEmpty: allowEmpty,
    ...rest
  } = params;
  if (!allowEmpty && isMessagePayloadEmpty(items, media, rest)) {
    interaction?.cancelled();
    return true;
  }
  if (!deps.getCurrentModelConfig()) throw Error("Select a model to send message");
  await deps.awaitPermissionPresetWrite?.(cascadeId);
  let cascadeConfig = deps.resolveConfig({
      cascadeId: cascadeId,
      modelConfigOverride: modelConfigOverride,
      currentModelConfig: deps.getCurrentModelConfig?.(),
    }),
    editorState = await deps?.getEditorState();
  await queueSlot?.ready;
  if (queueSlot && !claimFollowUpQueueSlot(queueSlot)) return false;
  interaction?.dispatched(cascadeConfig);
  await deps.sendMessage({
    cascadeId: cascadeId,
    items: items,
    media: media,
    cascadeConfig: cascadeConfig,
    editorState: editorState,
    ...rest,
  });
  return true;
}
async function sendNewConversationIntent(intent, deps) {
  let isFromComposer = (intent.source ?? "composer") === "composer",
    comments = isFromComposer ? deps.getReviewComments({}) : {},
    attachedContext = isFromComposer ? deps.getAttachedContext?.(undefined) : undefined;
  if (!attachedContext && isMessagePayloadEmpty(intent.items, intent.media, comments))
    return {
      status: "empty",
    };
  let items = attachedContext?.prependTo(intent.items) ?? intent.items,
    cascadeId = generateUuid2(),
    abortController = intent.abortController ?? new AbortController(),
    signal = abortController.signal;
  if (isFromComposer) {
    let serialized = deps.inputControls.getSerializedState();
    if (serialized) {
      deps.addMessageHistoryEntry?.({
        serialized: serialized,
        conversationId: cascadeId,
      });
    }
    deps.inputControls.clearInput();
    deps.inputControls.deleteDraft(undefined);
    deps.cleanupComments({});
    attachedContext?.clear();
    deps.clearRemoteCapacityError?.(undefined);
  }
  let clientMessageId = generateUuid2(),
    optimisticConversation = deps.createOptimisticConversation({
      cascadeId: cascadeId,
      projectId: intent.projectId,
      items: items,
      media: intent.media,
      clientMessageId: clientMessageId,
      isBattle: false,
      background: intent.background ?? false,
      newEnvironmentId: intent.newEnvironmentId,
      pendingEnvType: intent.magicProject ? "workspace" : intent.newEnvironmentKind,
      pendingProjectId: intent.magicProject?.projectId,
      onCancel: () => {
        abortController.abort();
      },
      ...comments,
    }),
    interaction = deps.beginPromptInteraction({
      cascadeId: cascadeId,
      kind: "new_conversation",
      clientMessageId: clientMessageId,
      createdEnvironment: !(!intent.magicProject && !intent.newEnvironmentId),
    }),
    sendConvoToProjectConfig;
  try {
    if (intent.magicProject) {
      if (!deps.createMagicProject) throw Error("Magic Workspace capability is not available");
      let magicProject = await raceWithAbortSignal(
        deps.createMagicProject(
          intent.magicProject.projectId,
          intent.items,
          intent.media,
          intent.magicProject.vcsType,
          {
            signal: signal,
          }
        ),
        signal
      );
      sendConvoToProjectConfig = magicProject.projectEnvironmentConfig;
      await raceWithAbortSignal(
        deps.startConversation({
          cascadeId: cascadeId,
          items: intent.items,
          workspaceUri: magicProject.workspaceUri,
          sendConvoToProjectConfig: sendConvoToProjectConfig,
          ...(intent.permissionPreset
            ? {
                permissionPreset: intent.permissionPreset,
              }
            : {}),
          signal: signal,
        }),
        signal
      );
    } else {
      sendConvoToProjectConfig = intent.projectEnvironmentConfig
        ? await raceWithAbortSignal(intent.projectEnvironmentConfig, signal)
        : undefined;
      await raceWithAbortSignal(
        deps.startConversation({
          cascadeId: cascadeId,
          items: intent.items,
          workspaceUri: intent.workspaceUri,
          agentWorkspaceUri: intent.agentWorkspaceUri,
          sendConvoToProjectConfig: sendConvoToProjectConfig,
          ...(intent.permissionPreset
            ? {
                permissionPreset: intent.permissionPreset,
              }
            : {}),
          signal: signal,
        }),
        signal
      );
    }
    interaction.conversationStarted();
    optimisticConversation.markStarted();
    if (isFromComposer)
      deps.onConversationReady({
        cascadeId: cascadeId,
        projectId: intent.projectId,
      });
    if (isFromComposer && deps.tryAutoTriggerBattle) {
      let cascadeConfig = deps.resolveConfig({
          cascadeId: cascadeId,
          currentModelConfig: deps.getCurrentModelConfig?.(),
        }),
        battleIntent = await deps.tryAutoTriggerBattle({
          userMessage: {
            cascadeId: cascadeId,
            items: items,
            media: intent.media,
            cascadeConfig: cascadeConfig,
            ...comments,
          },
          workspaceUri: intent.workspaceUri,
          agentWorkspaceUri: intent.agentWorkspaceUri,
          projectConfig: sendConvoToProjectConfig,
        });
      if (battleIntent) {
        interaction.cancelled();
        await sendBattleModeIntent(battleIntent, deps, comments);
        optimisticConversation.markInitialMessageSent?.();
        return {
          status: "sent",
          cascadeId: cascadeId,
        };
      }
    }
    await dispatchCascadeMessage(
      {
        cascadeId: cascadeId,
        items: items,
        media: intent.media,
        ...(intent.deliveryStrategy !== undefined
          ? {
              deliveryStrategy: intent.deliveryStrategy,
            }
          : {}),
        clientMessageId: clientMessageId,
        ...comments,
      },
      deps,
      interaction
    );
    optimisticConversation.markInitialMessageSent?.();
  } catch (error) {
    let aborted = signal.aborted;
    if (aborted) {
      interaction.cancelled();
      optimisticConversation.rollback();
    } else {
      interaction.errored();
      let errorMessage = formatErrorMessage(error);
      deps.recordError?.(uiErrorIds.CONVERSATION_START_FAILED, error);
      let hasRemoteCapacityError =
        isFromComposer && deps.showRemoteCapacityError?.(undefined, error) !== undefined;
      optimisticConversation.rollback(hasRemoteCapacityError ? undefined : errorMessage);
    }
    if (isFromComposer) {
      deps.inputControls.setDraft(undefined, intent.items, intent.media);
      deps.inputControls.restoreInput(intent.items, intent.media);
      deps.restoreReviewComments?.({
        cascadeId: undefined,
        comments: comments,
      });
      attachedContext?.restore();
    }
    return aborted
      ? {
          status: "cancelled",
        }
      : {
          status: "failed",
          error: error,
        };
  }
  return {
    status: "sent",
    cascadeId: cascadeId,
  };
}
async function sendFollowUpIntent(intent, deps) {
  let isFromComposer = (intent.source ?? "composer") === "composer",
    targetCascadeIds = Array.isArray(intent.cascadeId) ? intent.cascadeId : [intent.cascadeId],
    cascadeId = Array.isArray(intent.cascadeId) ? undefined : intent.cascadeId,
    includeAttachedContext =
      intent.source !== "inlineCard" && (intent.resend === undefined || intent.resend === "retry"),
    map = new Map(
      targetCascadeIds.map((item) => [
        item,
        includeAttachedContext ? deps.getAttachedContext?.(item) : undefined,
      ])
    ),
    cascadeIds = targetCascadeIds.filter(
      (cascadeId) =>
        (intent.resend === undefined && map.get(cascadeId) !== undefined) ||
        !isMessagePayloadEmpty(
          intent.items,
          intent.media,
          intent.commentOverrides ??
            (isFromComposer
              ? deps.getReviewComments({
                  cascadeId: cascadeId,
                })
              : {})
        )
    );
  if (cascadeIds.length === 0)
    return {
      status: "empty",
    };
  if (isFromComposer) {
    deps.inputControls.clearInput();
  }
  let map2 = new Map(cascadeIds.map((item) => [item, generateUuid2()])),
    map3 = new Map(
      cascadeIds.map((cascadeId) => [
        cascadeId,
        deps.beginPromptInteraction({
          cascadeId: cascadeId,
          kind: "follow_up",
          clientMessageId: map2.get(cascadeId),
        }),
      ])
    ),
    followUpQueues = intent.resend === "send-now" ? undefined : deps.followUpQueues,
    map4 = new Map([...map3.keys()].map((item) => [item, followUpQueues?.take(item)])),
    deliveryStrategy =
      intent.deliveryStrategy ??
      (intent.source === "inlineCard"
        ? cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION
        : undefined);
  if (isFromComposer && intent.resend === undefined && deps.cancelActiveQuestionBeforeSend) {
    try {
      await deps.cancelActiveQuestionBeforeSend();
    } catch (error) {
      undefined;
      deps.recordError?.(uiErrorIds.CONVERSATION_STOP_FAILED, error);
    }
    deliveryStrategy = cortexPb.MessageDeliveryStrategy.NEXT_INVOCATION;
  }
  let results = await Promise.all(
      [...map3].map(async ([cascadeId, interaction]) => {
        let queueSlot = map4.get(cascadeId);
        try {
          let commentOverrides =
            intent.commentOverrides ??
            (isFromComposer
              ? deps.getReviewComments({
                  cascadeId: cascadeId,
                })
              : {});
          deps.clearRemoteCapacityError?.(cascadeId);
          if (isFromComposer) {
            deps.inputControls.deleteDraft(cascadeId);
            if (intent.commentOverrides === undefined) {
              deps.cleanupComments({
                cascadeId: cascadeId,
              });
            }
          }
          let attachedContext = map.get(cascadeId),
            items =
              (intent.resend === undefined
                ? attachedContext?.prependTo(intent.items)
                : undefined) ?? intent.items;
          attachedContext?.clear();
          let cancelledByQueue = false,
            optimisticMessage = deps.appendOptimisticUserMessage?.(
              {
                cascadeId: cascadeId,
                items: items,
                media: intent.media,
                ...(deliveryStrategy !== undefined
                  ? {
                      deliveryStrategy: deliveryStrategy,
                    }
                  : {}),
                clientMessageId: map2.get(cascadeId),
                ...(intent.tags
                  ? {
                      tags: intent.tags,
                    }
                  : {}),
                ...commentOverrides,
              },
              {
                queued: !(!deps.isInitialMessageSending?.(cascadeId) && !queueSlot?.waiting),
                ...(queueSlot
                  ? {
                      cancel: () => (cancelledByQueue = queueSlot.cancel()),
                    }
                  : {}),
              }
            ),
            optimisticHold = optimisticMessage?.hold?.(),
            handleCancelled = () => {
              interaction.cancelled();
              optimisticMessage?.dispose();
              if (!cancelledByQueue) {
                attachedContext?.restore();
              }
              return {
                status: "cancelled",
              };
            };
          try {
            let initialSendPromise = deps.awaitInitialMessageSend?.(cascadeId);
            if (
              (await (queueSlot
                ? Promise.race([initialSendPromise, queueSlot.settled])
                : initialSendPromise)) === false ||
              queueSlot?.cancelled
            )
              return handleCancelled();
            if (isFromComposer && deps.tryAutoTriggerBattle && targetCascadeIds.length === 1) {
              let cascadeConfig = deps.resolveConfig({
                  cascadeId: cascadeId,
                  currentModelConfig: deps.getCurrentModelConfig?.(),
                }),
                battleIntent = await deps.tryAutoTriggerBattle({
                  userMessage: {
                    cascadeId: cascadeId,
                    items: items,
                    media: intent.media,
                    cascadeConfig: cascadeConfig,
                    ...commentOverrides,
                  },
                });
              if (queueSlot?.cancelled) return handleCancelled();
              if (battleIntent) {
                interaction.cancelled();
                queueSlot?.release();
                await sendBattleModeIntent(battleIntent, deps, commentOverrides);
                return {
                  status: "sent",
                };
              }
            }
            return (await dispatchCascadeMessage(
              {
                cascadeId: cascadeId,
                items: items,
                media: intent.media,
                ...(deliveryStrategy !== undefined
                  ? {
                      deliveryStrategy: deliveryStrategy,
                    }
                  : {}),
                clientMessageId: map2.get(cascadeId),
                ...(intent.tags
                  ? {
                      tags: intent.tags,
                    }
                  : {}),
                ...commentOverrides,
              },
              deps,
              interaction,
              queueSlot
            ))
              ? {
                  status: "sent",
                }
              : handleCancelled();
          } catch (error) {
            interaction.errored();
            let errorMessage = formatErrorMessage(error);
            deps.recordError?.(uiErrorIds.SEND_MESSAGE_FAILED, error);
            optimisticMessage?.markAsFailed(errorMessage);
            if (deps.showRemoteCapacityError?.(cascadeId, error) === "wake")
              return {
                status: "failed",
                error: error,
              };
            attachedContext?.restore();
            if (isFromComposer) {
              deps.inputControls.restoreInput(intent.items, intent.media);
              if (intent.commentOverrides === undefined) {
                deps.restoreReviewComments?.({
                  cascadeId: cascadeId,
                  comments: commentOverrides,
                });
              }
            }
            return {
              status: "failed",
              error: error,
            };
          } finally {
            optimisticHold?.dispose();
          }
        } finally {
          queueSlot?.release();
        }
      })
    ).catch((error) => {
      for (let interaction of map3.values()) interaction.errored();
      throw error;
    }),
    finalResult = results.find((item) => item.status === "failed") ??
      results.find((item) => item.status === "cancelled") ?? {
        status: "sent",
      };
  return cascadeId
    ? {
        ...finalResult,
        cascadeId: cascadeId,
      }
    : finalResult;
}
async function sendBattleModeIntent(intent, deps, commentOverrides) {
  let reviewComments =
      commentOverrides ??
      deps.getReviewComments({
        cascadeId: intent.parentCascadeId,
      }),
    attachedContext =
      intent.autoTriggered || intent.forkAtStepIndex !== undefined
        ? undefined
        : deps.getAttachedContext?.(intent.parentCascadeId);
  if (!attachedContext && isMessagePayloadEmpty(intent.items, intent.media, reviewComments))
    return {
      status: "empty",
    };
  let items = attachedContext?.prependTo(intent.items) ?? intent.items;
  if (
    !intent.autoTriggered &&
    intent.forkAtStepIndex === undefined &&
    intent.parentCascadeId &&
    deps.cancelActiveQuestionBeforeSend
  )
    try {
      await deps.cancelActiveQuestionBeforeSend();
    } catch (error) {
      undefined;
      deps.recordError?.(uiErrorIds.CONVERSATION_STOP_FAILED, error);
    }
  commentOverrides = false;
  let caughtError;
  try {
    let projectEnvironmentConfig = intent.projectEnvironmentConfig;
    if (intent.magicProject) {
      if (!deps.createMagicProject) throw Error("Magic Workspace capability is not available");
      projectEnvironmentConfig = deps
        .createMagicProject(
          intent.magicProject.projectId,
          intent.items,
          intent.media,
          intent.magicProject.vcsType
        )
        .then((result) => result.projectEnvironmentConfig);
    }
    let baseParams = {
        cascadeId: intent.parentCascadeId,
        battleConfig: intent.battleConfig,
        items: items,
        media: intent.media,
        forkAtStepIndex: intent.forkAtStepIndex,
        workspaceUri: intent.workspaceUri,
        agentWorkspaceUri: intent.agentWorkspaceUri,
        projectEnvironmentConfig: projectEnvironmentConfig,
        reviewComments: reviewComments,
        ...(intent.permissionPreset
          ? {
              permissionPreset: intent.permissionPreset,
            }
          : {}),
      },
      battleParams = intent.autoTriggered
        ? {
            ...baseParams,
            type: "auto_triggered",
            triggerTag: intent.triggerTag ?? "",
          }
        : {
            ...baseParams,
            type: "user_initiated",
          };
    if (intent.parentCascadeId) {
      await deps.awaitPermissionPresetWrite?.(intent.parentCascadeId);
    }
    commentOverrides = await deps.startBattleMode(battleParams);
  } catch (error) {
    undefined;
    console.error("Battle start failed", error);
    caughtError = error;
  }
  if (commentOverrides) {
    deps.inputControls.clearInput();
    deps.inputControls.deleteDraft(intent.parentCascadeId);
    deps.cleanupComments({
      cascadeId: intent.parentCascadeId,
    });
    attachedContext?.clear();
    return {
      status: "sent",
    };
  }
  if (intent.autoTriggered) throw Error("Battle start failed");
  return {
    status: "failed",
    error: caughtError ?? Error("Battle start failed"),
  };
}
async function sendSideQuestionIntent(intent, deps) {
  deps.inputControls.clearInput();
  deps.inputControls.deleteDraft(intent.draftScope ?? intent.cascadeId);
  deps.runSideQuestion({
    question: intent.question,
    modelConfig: intent.modelConfig,
    startStepIndex: intent.startStepIndex,
    ...(intent.items !== undefined
      ? {
          items: intent.items,
        }
      : {}),
    ...(intent.composerItems !== undefined
      ? {
          composerItems: intent.composerItems,
        }
      : {}),
    ...(intent.media !== undefined
      ? {
          media: intent.media,
        }
      : {}),
    ...(intent.replaceWithTabId !== undefined
      ? {
          replaceWithTabId: intent.replaceWithTabId,
        }
      : {}),
    ...(intent.mode
      ? {
          mode: intent.mode,
        }
      : {}),
  });
  return {
    status: "sent",
  };
}
async function sendArtifactApprovalIntent(intent, deps) {
  let reviewComments = deps.getReviewComments({
      cascadeId: intent.cascadeId,
    }),
    approvalComment = create(codeiumCommonPb.ArtifactCommentSchema, {
      artifactUri: intent.approvedArtifactUri,
      scope: {
        case: "fullFile",
        value: {},
      },
      approvalStatus: codeiumCommonPb.ArtifactApprovalStatus.APPROVED,
      comment: "",
    }),
    artifactComments = [...(reviewComments.artifactComments || []), approvalComment],
    messageParams = {
      cascadeId: intent.cascadeId,
      items: [],
      media: [],
      artifactComments: artifactComments,
      fileDiffComments: reviewComments.fileDiffComments,
      fileComments: reviewComments.fileComments,
      clientMessageId: generateUuid2(),
    },
    optimisticMessage = deps.appendOptimisticUserMessage?.(messageParams);
  try {
    await dispatchCascadeMessage(messageParams, deps);
    deps.cleanupComments({
      cascadeId: intent.cascadeId,
    });
  } catch (error) {
    undefined;
    optimisticMessage?.dispose();
    deps.recordError?.(uiErrorIds.SEND_MESSAGE_FAILED, error);
    deps.addNotification?.({
      tag: "artifact-proceed-failed",
      title: "Failed to proceed",
      message: formatErrorMessage(error),
    });
    return {
      status: "failed",
      error: error,
    };
  }
  return {
    status: "sent",
    cascadeId: intent.cascadeId,
  };
}
async function sendPendingMessagesIntent(intent, deps) {
  await dispatchCascadeMessage(
    {
      cascadeId: intent.cascadeId,
      items: [],
      media: [],
      allowEmpty: true,
    },
    deps
  );
  return {
    status: "sent",
    cascadeId: intent.cascadeId,
  };
}
async function sendContinueExecutionIntent(intent, deps) {
  try {
    deps.clearRemoteCapacityError?.(intent.cascadeId);
    await dispatchCascadeMessage(
      {
        cascadeId: intent.cascadeId,
        items: [],
        media: [],
        allowEmpty: true,
      },
      deps
    );
  } catch (error) {
    undefined;
    deps.recordError?.(uiErrorIds.SEND_MESSAGE_FAILED, error);
    if (deps.showRemoteCapacityError?.(intent.cascadeId, error) === undefined) {
      deps.addNotification?.({
        tag: "continue-execution-failed",
        title: "Failed to continue",
        message: formatErrorMessage(error),
      });
    }
    return {
      status: "failed",
      error: error,
    };
  }
  return {
    status: "sent",
    cascadeId: intent.cascadeId,
  };
}
async function sendPseudoProjectIntent(intent, deps) {
  if (!deps.createPseudoProject) throw Error("Pseudo-project capability is not available");
  let cascadeId = generateUuid2(),
    comments = deps.getReviewComments({}),
    attachedContext = deps.getAttachedContext?.(undefined),
    items = attachedContext?.prependTo(intent.items) ?? intent.items,
    serialized = deps.inputControls.getSerializedState();
  if (serialized) {
    deps.addMessageHistoryEntry?.({
      serialized: serialized,
      conversationId: cascadeId,
    });
  }
  deps.inputControls.clearInput();
  deps.inputControls.deleteDraft(undefined);
  deps.cleanupComments({});
  attachedContext?.clear();
  let clientMessageId = generateUuid2(),
    optimisticConversation = deps.createOptimisticConversation({
      cascadeId: cascadeId,
      projectId: intent.pseudoProjectPayload.workspaceUri,
      items: items,
      media: intent.media,
      clientMessageId: clientMessageId,
      isBattle: false,
      ...comments,
    }),
    interaction = deps.beginPromptInteraction({
      cascadeId: cascadeId,
      kind: "new_conversation",
      clientMessageId: clientMessageId,
      createdEnvironment: true,
    });
  try {
    let pseudoProject = await deps.createPseudoProject(intent.pseudoProjectPayload.workspaceUri);
    await deps.startConversation({
      cascadeId: cascadeId,
      items: intent.items,
      workspaceUri: pseudoProject.workspaceUri,
      sendConvoToProjectConfig: pseudoProject.projectEnvironmentConfig,
      ...(intent.permissionPreset
        ? {
            permissionPreset: intent.permissionPreset,
          }
        : {}),
    });
    interaction.conversationStarted();
    optimisticConversation.markStarted();
    deps.onConversationReady({
      cascadeId: cascadeId,
      projectId: pseudoProject.projectId,
    });
    await dispatchCascadeMessage(
      {
        cascadeId: cascadeId,
        items: items,
        media: intent.media,
        clientMessageId: clientMessageId,
        ...comments,
      },
      deps,
      interaction
    );
    optimisticConversation.markInitialMessageSent?.();
  } catch (error) {
    interaction.errored();
    let errorMessage = formatErrorMessage(error);
    deps.recordError?.(uiErrorIds.CONVERSATION_START_FAILED, error);
    optimisticConversation.rollback(errorMessage);
    deps.inputControls.setDraft(undefined, intent.items, intent.media);
    deps.inputControls.restoreInput(intent.items, intent.media);
    deps.restoreReviewComments?.({
      cascadeId: undefined,
      comments: comments,
    });
    attachedContext?.restore();
    return {
      status: "failed",
      error: error,
    };
  }
  return {
    status: "sent",
    cascadeId: cascadeId,
  };
}
export function useCreateMagicProject() {
  var { createMagicProject: createMagicProject } = useAgentServiceContext(),
    projectManagementService = useProjectManagementService(),
    setProjectSearchParam2 = useSetProjectSearchParam2(),
    prefValueStrict = usePrefValueStrict("magicWorkspaceCogRepo"),
    prefValueStrict2 = usePrefValueStrict("magicWorkspaceCogBranch");
  return React.useCallback(
    async (projectId, items, media, vcsType, options) => {
      if (!createMagicProject) throw Error("Magic Workspace capability is not available");
      let magicProject = await createMagicProject({
          items: items,
          media: media,
          projectId: projectId,
          vcsType: vcsType,
          cogOptions:
            prefValueStrict || prefValueStrict2
              ? create(CogWorkspaceOptionsSchema, {
                  repoName: prefValueStrict || undefined,
                  branchName: prefValueStrict2 || undefined,
                })
              : undefined,
          signal: options?.signal,
        }),
        projectStateProvider = projectManagementService.getProjectStateProvider(
          magicProject.projectId
        ),
        resources =
          (await waitForReadyProviderState(projectStateProvider, options?.signal)).project
            .projectResources?.resources || [],
        workspaceUri = getNormalizedFolderUris(resources)[0] || "";
      setProjectSearchParam2(magicProject.projectId);
      let projectEnvironmentConfig = create(ProjectEnvironmentConfigSchema, {
        projectId: magicProject.projectId,
        target: {
          case: "defaultProjectEnvironment",
          value: {},
        },
      });
      return {
        projectId: magicProject.projectId,
        workspaceUri: workspaceUri,
        projectEnvironmentConfig: projectEnvironmentConfig,
      };
    },
    [
      createMagicProject,
      projectManagementService,
      setProjectSearchParam2,
      prefValueStrict,
      prefValueStrict2,
    ]
  );
}
function resolvePanelTreeIds(viewedTreeId, cascadeId) {
  if (!cascadeId) {
    let convoState = viewedTreeId.conversation?.convoState;
    if (convoState?.type === "active") {
      cascadeId = convoState.cascadeId;
    } else {
      if (convoState?.type === "subagent") {
        cascadeId = convoState.childConversationId ?? convoState.parentConversationId;
      }
    }
  }
  return cascadeId && cascadeId !== "global" && cascadeId !== "home"
    ? {
        viewedTreeId: {
          kind: "cascadeId",
          cascadeId: cascadeId,
        },
        rootTreeId: {
          kind: "cascadeId",
          cascadeId: resolveRootConversationId(viewedTreeId, cascadeId),
        },
      }
    : ((viewedTreeId = {
        kind: "home",
      }),
      {
        viewedTreeId: viewedTreeId,
        rootTreeId: viewedTreeId,
      });
}
function useGetEditorStateWithBrowserTab(conversationId) {
  var extensionBridgeClient = useExtensionBridgeClient(),
    store = useStore(),
    featureManager = useFeatureManager(),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled();
  return React.useMemo(
    () => async () => {
      let editorState = toEditorStateProto(await extensionBridgeClient?.getEditorState({}));
      if (featureManager.get("browserSubagentWebview") !== true) return editorState;
      let state = store.getState(),
        { viewedTreeId: viewedTreeId, rootTreeId: rootTreeId } = resolvePanelTreeIds(
          state,
          conversationId
        );
      if (!selectIsSidePanelOpen(state, viewedTreeId) && !selectIsSidePanelOpen(state, rootTreeId))
        return editorState;
      let viewedPane = isAuxPaneRedesignEnabled
          ? getSidePanelV2Pane(state.sidePanelV2, viewedTreeId)
          : getSidePanelPane(state.sidePanel, viewedTreeId),
        rootPane = isAuxPaneRedesignEnabled
          ? getSidePanelV2Pane(state.sidePanelV2, rootTreeId)
          : getSidePanelPane(state.sidePanel, rootTreeId),
        isDifferentCascade =
          viewedTreeId.kind === "cascadeId" &&
          rootTreeId.kind === "cascadeId" &&
          viewedTreeId.cascadeId !== rootTreeId.cascadeId,
        activeTabId =
          viewedPane?.activeTabId ?? (isDifferentCascade ? undefined : rootPane?.activeTabId);
      if (!activeTabId || activeTabId === "overview") return editorState;
      let canUseRootPane =
          viewedTreeId.kind !== "cascadeId" ||
          (rootTreeId.kind === "cascadeId" &&
            (viewedTreeId.cascadeId === rootTreeId.cascadeId ||
              isBrowserSubagent(state, viewedTreeId.cascadeId))),
        activeTab =
          viewedPane?.tabs.find((tab) => tab.id === activeTabId) ??
          (canUseRootPane ? rootPane?.tabs.find((tab) => tab.id === activeTabId) : undefined);
      if (
        !activeTab ||
        activeTab.content.type !== "customView" ||
        activeTab.content.customView.customPaneKey !== "browser"
      )
        return editorState;
      let customViewInputs = parseCustomViewInputs(activeTab.content.customView.serializedInputs),
        activeDocument = create(codeiumCommonPb.DocumentSchema, {
          absoluteUri: `user is viewing tab ${(customViewInputs.tabId ?? activeTab.id).replace(/[?#].*$/, "")} (${(customViewInputs.initialUrl ?? "").replace(/[?#].*$/, "")}, ${JSON.stringify(customViewInputs.pageTitle ?? "")})`,
        });
      return editorState?.activeDocument
        ? create(EditorStateSchema, {
            activeDocument: editorState.activeDocument,
            otherDocuments: [activeDocument, ...editorState.otherDocuments],
          })
        : create(EditorStateSchema, {
            activeDocument: activeDocument,
            otherDocuments: editorState?.otherDocuments ?? [],
          });
    },
    [conversationId, extensionBridgeClient, featureManager, isAuxPaneRedesignEnabled, store]
  );
}
function findParentConversationId(state, cascadeId) {
  var parentId = state.ephemeralFork?.forks[cascadeId]?.parentConversationId;
  if (parentId) return parentId;
  if ((parentId = state.sidePanelV2?.conversationPanes))
    for (let pane of Object.values(parentId)) {
      for (let tab of pane.tabs)
        if (
          tab.content.type === "sideQuestionView" &&
          tab.content.sideQuestionView.cascadeId === cascadeId &&
          tab.content.sideQuestionView.parentCascadeId
        )
          return tab.content.sideQuestionView.parentCascadeId;
      for (let closedTab of pane.closedTabs ?? [])
        if (
          closedTab.tab.content.type === "sideQuestionView" &&
          closedTab.tab.content.sideQuestionView.cascadeId === cascadeId &&
          closedTab.tab.content.sideQuestionView.parentCascadeId
        )
          return closedTab.tab.content.sideQuestionView.parentCascadeId;
    }
  state = state.trajectorySummaries?.summaries ?? initialTrajectorySummariesState.summaries;
  for (let [parentCascadeId, summary] of Object.entries(state)) {
    state = parentCascadeId;
    if (summary?.annotations?.sideQuestionCascadeIds.includes(cascadeId)) return state;
  }
}
export function useSendMessageIntent(options) {
  var {
      conversationId: conversationId,
      sideQuestionOwnerId: sideQuestionOwnerId,
      openConversationOptimistically: openConversationOptimistically,
      confirmBattleTrigger: confirmBattleTrigger,
      autonomousMode: autonomousMode,
      cancelActiveQuestionBeforeSend: cancelActiveQuestionBeforeSend,
      draftSideQuestionParentId: draftSideQuestionParentId,
      sendsOrchestratorModels = true,
    } = options,
    startBattle = draftSideQuestionParentId
      ? getSideQuestionDraftScope(draftSideQuestionParentId)
      : undefined;
  options = draftSideQuestionParentId ?? conversationId;
  var pushTrajectorySummariesUpdate = usePushTrajectorySummariesUpdate(),
    currentModelConfig = useSelectedModelConfig(
      startBattle ?? conversationId,
      draftSideQuestionParentId
    ),
    { sendUserCascadeMessage: sendUserCascadeMessage } = useAgentServiceContext(),
    createMagicProject = useCreateMagicProject(),
    autoPinConversation = useAutoPinConversation(),
    store = useStore(),
    { customAgentSpec: customAgentSpec } = useAgentExecutionConfig({
      conversationId: conversationId,
      autonomousMode: autonomousMode,
    }),
    { startConversation: startConversation } = useStartConversation({
      conversationId: conversationId,
    }),
    awaitInitialMessageSend = useAwaitConversationCondition(isStartingOrSendingInitial),
    { createOptimisticConversation: createOptimisticConversation } =
      useCreateOptimisticConversation();
  ({ startBattle: startBattle } = useStartBattleMode({
    baseAgentSpec: customAgentSpec,
  }));
  var startBattleMode = useEventCallback(startBattle),
    { start: start } = useStartSideQuestion(options),
    { appendOptimisticUserMessage: appendOptimisticUserMessage } = useOptimisticTrajectory(),
    context = React.useContext(InputBoxContext),
    migrateNewConversationState = useMigrateNewConversationState(),
    extensionBridgeClient = useExtensionBridgeClient(),
    getEditorState = useGetEditorStateWithBrowserTab(conversationId),
    skipDomSelectionOnClear = useIsTouchInput(),
    reviewCommentsActions = useReviewCommentsActions(),
    { getAttachedContext: getAttachedContext } = useAttachedContextActions(),
    {
      showRemoteCapacityError: showRemoteCapacityError,
      clearRemoteCapacityError: clearRemoteCapacityError,
    } = useRemoteCapacityErrorActions(),
    resolveConfig = useResolveCascadeConfig(conversationId, {
      orchestratorModels:
        sendsOrchestratorModels && !sideQuestionOwnerId && !draftSideQuestionParentId,
    }),
    recordError = useRecordError(),
    updateConversationAnnotations = useUpdateConversationAnnotations();
  options = useFeatureManager().settings;
  var isOrchestratorEnabled =
      sendsOrchestratorModels &&
      (options?.isVisible("orchestratorModel") ?? false) &&
      isOrchestratorModelOption(currentModelConfig) &&
      !!customAgentSpec,
    addNotification = useShowNotification(),
    promptLatencyTracker = usePromptLatencyTracker(),
    logTelemetry = useLogCascadeMessageSent({
      currentModelConfig: currentModelConfig,
    }),
    battleAutoTriggerHandler = useBattleAutoTriggerHandler(
      confirmBattleTrigger,
      currentModelConfig,
      conversationId
    ),
    createPseudoProject = useCreatePseudoProject(),
    dispatchDeps = React.useMemo(
      () => ({
        getReviewComments: reviewCommentsActions.getReviewComments,
        cleanupComments: reviewCommentsActions.cleanupComments,
        restoreReviewComments: reviewCommentsActions.restoreReviewComments,
        getAttachedContext: getAttachedContext,
        startConversation: startConversation,
        awaitInitialMessageSend: awaitInitialMessageSend,
        isInitialMessageSending: (cascadeId) =>
          isStartingOrSendingInitial(store.getState(), cascadeId),
        followUpQueues: getFollowUpQueueManager(store),
        cancelActiveQuestionBeforeSend: cancelActiveQuestionBeforeSend,
        awaitPermissionPresetWrite: async (cascadeId) => {
          let pendingPreset = selectPendingPermissionPreset(store.getState(), cascadeId);
          if (pendingPreset !== undefined) {
            var didClear = await waitForStoreCondition(
                store,
                (state) => selectPendingPermissionPreset(state, cascadeId) === undefined,
                1e4
              ),
              permissionPreset =
                getTrajectorySummary(store.getState(), cascadeId)?.annotations?.permissionPreset ??
                codeiumCommonPb.AgentPermissionPreset.UNSPECIFIED;
            if (!didClear || permissionPreset !== pendingPreset)
              throw Error("Could not apply the selected permissions.");
          }
        },
        getCurrentModelConfig: () => currentModelConfig,
        resolveConfig: resolveConfig,
        appendOptimisticUserMessage: appendOptimisticUserMessage,
        getEditorState: getEditorState,
        sendMessage: async (payload) => {
          let hasContent = !isMessagePayloadEmpty(payload.items, payload.media ?? [], payload);
          if (hasContent) {
            pushTrajectorySummariesUpdate({
              type: "updateLastUserPromptTime",
              cascadeId: payload.cascadeId,
              time: new Date(),
            });
          }
          let state = store.getState(),
            ownerConversationId =
              sideQuestionOwnerId ??
              findParentConversationId(state, payload.cascadeId) ??
              payload.cascadeId,
            hasParentConversation = !!selectParentConversationId(state, ownerConversationId),
            trajectorySummary = getTrajectorySummary(state, payload.cascadeId);
          if (
            isOrchestratorEnabled &&
            payload.cascadeConfig?.plannerConfig?.planExecuteConfig?.executionModel &&
            !hasParentConversation &&
            ownerConversationId === payload.cascadeId &&
            trajectorySummary !== undefined &&
            trajectorySummary.annotations?.planExecute !== true &&
            !selectIsBattleMode(state, payload.cascadeId)
          ) {
            updateConversationAnnotations({
              cascadeId: payload.cascadeId,
              annotations: {
                planExecute: true,
              },
              onError: {
                silentErrorId: uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_FAILED,
              },
            });
          }
          await sendUserCascadeMessage({
            ...payload,
            cascadeConfig: hasParentConversation ? undefined : payload.cascadeConfig,
            customAgentSpec: hasParentConversation ? undefined : customAgentSpec,
          });
          extensionBridgeClient?.onDidSendChatMessage({
            cascadeId: payload.cascadeId,
          });
          if (hasContent) {
            autoPinConversation(payload.cascadeId);
          }
        },
        tryAutoTriggerBattle: confirmBattleTrigger ? battleAutoTriggerHandler : undefined,
        startBattleMode: startBattleMode,
        createOptimisticConversation: (params) => {
          var shouldPickOrchestrator =
              conversationId === undefined && !draftSideQuestionParentId && !params.background,
            model = shouldPickOrchestrator
              ? selectOrchestratorModel(store.getState())
              : codeiumCommonPb.Model.UNSPECIFIED;
          if (shouldPickOrchestrator) {
            store.dispatch(
              orchestratorPickStarted({
                conversationId: params.cascadeId,
              })
            );
          }
          var optimisticConversation = createOptimisticConversation({
            ...params,
            openConversationOptimistically: openConversationOptimistically,
          });
          return {
            markStarted: optimisticConversation.markStarted,
            markInitialMessageSent: optimisticConversation.markInitialMessageSent,
            rollback: (ha) => {
              if (shouldPickOrchestrator) {
                store.dispatch(
                  orchestratorModelPicked({
                    conversationId: params.cascadeId,
                    model: codeiumCommonPb.Model.UNSPECIFIED,
                  })
                );
                let currentOrchestratorModel = selectOrchestratorModel(store.getState());
                if (
                  model !== codeiumCommonPb.Model.UNSPECIFIED &&
                  currentOrchestratorModel === codeiumCommonPb.Model.UNSPECIFIED
                ) {
                  store.dispatch(
                    orchestratorModelPicked({
                      model: model,
                    })
                  );
                }
              }
              optimisticConversation.rollback(ha);
            },
          };
        },
        runSideQuestion: start,
        inputControls: createInputBoxControls({
          ...context,
          skipDomSelectionOnClear: skipDomSelectionOnClear,
        }),
        addMessageHistoryEntry: (entry) => {
          store.dispatch(addMessageHistoryEntry(entry));
        },
        onConversationReady: ({ cascadeId: cascadeId, projectId: projectId }) => {
          migrateNewConversationState(projectId, cascadeId);
        },
        logTelemetry: logTelemetry,
        beginPromptInteraction: (U) => promptLatencyTracker.begin(U),
        recordError: recordError,
        addNotification: addNotification,
        createMagicProject: createMagicProject,
        createPseudoProject: createPseudoProject,
        showRemoteCapacityError: showRemoteCapacityError,
        clearRemoteCapacityError: clearRemoteCapacityError,
      }),
      [
        reviewCommentsActions,
        getAttachedContext,
        startConversation,
        awaitInitialMessageSend,
        cancelActiveQuestionBeforeSend,
        currentModelConfig,
        resolveConfig,
        appendOptimisticUserMessage,
        sendUserCascadeMessage,
        startBattleMode,
        createOptimisticConversation,
        openConversationOptimistically,
        context,
        skipDomSelectionOnClear,
        start,
        migrateNewConversationState,
        logTelemetry,
        promptLatencyTracker,
        recordError,
        addNotification,
        confirmBattleTrigger,
        battleAutoTriggerHandler,
        extensionBridgeClient,
        getEditorState,
        createMagicProject,
        createPseudoProject,
        customAgentSpec,
        sideQuestionOwnerId,
        conversationId,
        draftSideQuestionParentId,
        isOrchestratorEnabled,
        updateConversationAnnotations,
        store,
        pushTrajectorySummariesUpdate,
        autoPinConversation,
        showRemoteCapacityError,
        clearRemoteCapacityError,
      ]
    );
  return useEventCallback((intent) => dispatchSendMessageIntent(intent, dispatchDeps));
}
export function useSidecarViewsByEntrypoint(entrypoint) {
  var extensibility = useFeatureManager().get("extensibility"),
    observableState = useObservableState(extensibility?.showUISidecars) ?? false,
    sidecarViews = useSidecarViews();
  return React.useMemo(() => {
    if (!observableState) return EMPTY_SIDECAR_VIEWS;
    var filteredViews = sidecarViews.filter((item) => item.entrypoint === entrypoint);
    return filteredViews.length === 0 ? EMPTY_SIDECAR_VIEWS : filteredViews;
  }, [observableState, sidecarViews, entrypoint]);
}
export function createSidecarViewContent(view, queryParams) {
  return {
    type: "sidecarView",
    sidecarView: {
      sidecarId: view.sidecarId,
      path: view.path,
      url: view.url,
      title: view.title,
      ...(queryParams
        ? {
            queryParams: queryParams,
          }
        : {}),
    },
  };
}
function useResolveSidecarConversationId() {
  var resolveSidecarConversationId =
    useFeatureManager().get("extensibility")?.resolveSidecarConversationId;
  return React.useCallback(
    (conversationId) =>
      conversationId && resolveSidecarConversationId
        ? resolveSidecarConversationId(conversationId)
        : conversationId,
    [resolveSidecarConversationId]
  );
}
export function useResolveSidecarIframeUrl(url) {
  var resolveSidecarConversationId = useResolveSidecarConversationId();
  try {
    let parsedUrl = new URL(url),
      conversationId = parsedUrl.searchParams.get("conversationId"),
      sidecarConversationId = resolveSidecarConversationId(conversationId ?? undefined);
    if (!conversationId || !sidecarConversationId || sidecarConversationId === conversationId)
      return url;
    parsedUrl.searchParams.set("conversationId", sidecarConversationId);
    return parsedUrl.toString();
  } catch {
    return url;
  }
}
function matchesSidecarConversationId(
  cascadeId,
  targetConversationId,
  resolveSidecarConversationId
) {
  return (
    cascadeId !== undefined &&
    (cascadeId === targetConversationId ||
      resolveSidecarConversationId(cascadeId) === targetConversationId)
  );
}
export function flattenLayoutPanes(rootNode) {
  return rootNode
    ? rootNode.type === "pane"
      ? [rootNode]
      : rootNode.children.flatMap(flattenLayoutPanes)
    : [];
}
export function getSidecarUrlFromElement(element) {
  return element.closest("[data-sidecar-url]")?.getAttribute("data-sidecar-url") ?? undefined;
}
export function matchesSidecarViewUrl(sourceUrl, viewId, current) {
  viewId = findSidecarEntry(current, viewId)?.url ?? viewId;
  return (
    sourceUrl === viewId || sourceUrl.startsWith(`${viewId}?`) || sourceUrl.startsWith(`${viewId}&`)
  );
}
export function useSidecarIframeMessageHandler(enabled = true) {
  var openConversation = useOpenConversation(),
    goToNewConversation = useGoToNewConversation(),
    customOpenNewConversation = useCustomOpenNewConversation(),
    getEffectiveProjectId = useGetEffectiveProjectId(),
    getProjectSearchParam = useGetProjectSearchParam(),
    resolveProjectId = useResolveProjectId(),
    getPanelScope = useGetPanelScope(),
    getViewId = useGetViewId(),
    latestRef4 = useLatestRef4(useSidecarViews()),
    isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled(),
    isSplitLayoutRoute = useIsSplitLayoutRoute(),
    isSplitViewEnabled = useIsSplitViewEnabled(),
    dispatch = useDispatch(),
    store = useStore(),
    resolveSidecarConversationId = useResolveSidecarConversationId();
  React.useEffect(() => {
    if (enabled) {
      var map = new Map([
          [
            "toggle-conversation",
            (tabId, panelScope) => {
              var conversationId = panelScope?.conversationId;
              if (conversationId) {
                var fromTreeId = getPanelScope(),
                  cascadeId =
                    [
                      fromTreeId?.kind === "cascadeId" ? fromTreeId.cascadeId : undefined,
                      ...flattenLayoutPanes(store.getState().multiConvoLayout?.rootNode).map(
                        (item) => item.cascadeId
                      ),
                    ].find((item) =>
                      matchesSidecarConversationId(
                        item,
                        conversationId,
                        resolveSidecarConversationId
                      )
                    ) ?? conversationId,
                  direction = panelScope.split ? SPLIT_DIRECTION_MAP[panelScope.split] : undefined,
                  G =
                    fromTreeId?.kind !== "home" &&
                    fromTreeId?.kind !== "newConversation" &&
                    isSplitLayoutRoute();
                if (direction && isSplitViewEnabled && G) {
                  G = store.getState().multiConvoLayout;
                  fromTreeId = G?.rootNode;
                  var focusedPaneId = G?.focusedPaneId;
                  if (fromTreeId) {
                    if ((G = findLayoutPaneByCascadeId(fromTreeId, cascadeId)))
                      dispatch(setFocusedPane(G.id));
                    else {
                      fromTreeId = flattenLayoutPanes(fromTreeId);
                      G = fromTreeId.filter((item) => isCustomViewCascadeId(item.cascadeId));
                      var focusedPane = fromTreeId.find(
                          (item) => item.id === focusedPaneId || item.cascadeId === focusedPaneId
                        ),
                        sourceUrl = tabId.sourceUrl,
                        targetPane =
                          (sourceUrl
                            ? G.find((item) => {
                                item = parseViewCascadeId(item.cascadeId);
                                return (
                                  item !== null &&
                                  matchesSidecarViewUrl(sourceUrl, item.viewId, latestRef4.current)
                                );
                              })
                            : undefined) ??
                          focusedPane ??
                          fromTreeId[0];
                      if (
                        targetPane !== undefined &&
                        (isCustomViewCascadeId(targetPane.cascadeId)
                          ? panelScope.replace !== false
                          : panelScope.replace === true) &&
                        targetPane &&
                        ((tabId = fromTreeId.filter(
                          (item) =>
                            item.id !== targetPane.id && !isCustomViewCascadeId(item.cascadeId)
                        )),
                        (tabId =
                          tabId.find(
                            (item) => item.id === focusedPaneId || item.cascadeId === focusedPaneId
                          ) ?? tabId[0]))
                      ) {
                        dispatch(
                          resetPane({
                            paneId: tabId.id,
                            cascadeId: cascadeId,
                          })
                        );
                        dispatch(setFocusedPane(tabId.id));
                        return;
                      }
                      dispatch(
                        splitPane({
                          targetPaneId: targetPane?.id,
                          cascadeId: cascadeId,
                          direction: direction,
                        })
                      );
                    }
                  } else openConversation(cascadeId);
                } else {
                  if (panelScope.openSidePanel !== false)
                    if (fromTreeId) {
                      direction = {
                        fromTreeId: fromTreeId,
                        toCascadeId: cascadeId,
                      };
                      dispatch(transferActiveSidecarTab(direction));
                      dispatch(transferActiveSidecarTab2(direction));
                      dispatch(
                        setSidePanelOpen({
                          panelScope: {
                            kind: "cascadeId",
                            cascadeId: cascadeId,
                          },
                          isOpen: true,
                        })
                      );
                    } else {
                      let sidecarEntry = (direction = getViewId())
                        ? findSidecarEntry(latestRef4.current, direction)
                        : undefined;
                      if (
                        (direction = sidecarEntry
                          ? latestRef4.current.find(
                              (item) =>
                                item.sidecarId === sidecarEntry.sidecarId &&
                                item.entrypoint ===
                                  cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_AUX_PANE
                            )
                          : undefined)
                      ) {
                        direction = createSidecarViewContent(direction);
                        tabId = getLegacySidePanelTabId(direction);
                        panelScope = {
                          kind: "cascadeId",
                          cascadeId: cascadeId,
                        };
                        dispatchAuxPaneContent(dispatch, isAuxPaneRedesignEnabled, {
                          panelScope: panelScope,
                          content: direction,
                          tabId: tabId,
                        });
                        dispatch(
                          setSidePanelOpen({
                            panelScope: panelScope,
                            isOpen: true,
                          })
                        );
                      }
                    }
                  openConversation(cascadeId);
                }
              }
            },
          ],
          [
            "new-conversation",
            ({ sourceUrl: sourceUrl }) => {
              var effectiveProjectId = getEffectiveProjectId(),
                sidecarView = sourceUrl
                  ? latestRef4.current.find(
                      (item) =>
                        item.entrypoint ===
                          cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_AUX_PANE &&
                        matchesSidecarViewUrl(sourceUrl, item.url, latestRef4.current)
                    )
                  : undefined,
                openSidePanel = (panelScope) => {
                  if (sidecarView) {
                    panelScope = (panelScope = resolveProjectId(
                      panelScope ?? getProjectSearchParam()
                    ))
                      ? {
                          kind: "newConversation",
                          projectId: panelScope,
                        }
                      : {
                          kind: "home",
                        };
                    var content = createSidecarViewContent(sidecarView);
                    dispatchAuxPaneContent(dispatch, isAuxPaneRedesignEnabled, {
                      panelScope: panelScope,
                      content: content,
                      tabId: getLegacySidePanelTabId(content),
                    });
                    dispatch(
                      setSidePanelOpen({
                        panelScope: panelScope,
                        isOpen: true,
                      })
                    );
                  }
                };
              if (customOpenNewConversation) {
                customOpenNewConversation(effectiveProjectId, openSidePanel);
              } else {
                openSidePanel(effectiveProjectId);
                goToNewConversation(effectiveProjectId);
              }
            },
          ],
        ]),
        handleMessage = (event) => {
          var handler = map.get(event.data?.type);
          if (handler) {
            var source;
            a: {
              if ((source = event.source) && typeof document !== "undefined") {
                var iframes = document.querySelectorAll('iframe[data-testid="sidecar-iframe"]');
                for (let iframe of Array.from(iframes))
                  if (iframe.contentWindow === source) {
                    source = {
                      sourceUrl: getSidecarUrlFromElement(iframe),
                    };
                    break a;
                  }
              }
              source = null;
            }
            if (source) {
              handler(source, event.data.payload);
            }
          }
        };
      window.addEventListener("message", handleMessage);
      return () => {
        window.removeEventListener("message", handleMessage);
      };
    }
  }, [
    enabled,
    openConversation,
    goToNewConversation,
    customOpenNewConversation,
    getEffectiveProjectId,
    getProjectSearchParam,
    resolveProjectId,
    getPanelScope,
    getViewId,
    latestRef4,
    isAuxPaneRedesignEnabled,
    isSplitLayoutRoute,
    isSplitViewEnabled,
    dispatch,
    store,
    resolveSidecarConversationId,
  ]);
}
function appendQueryParams(url, queryParams) {
  if (!queryParams || Object.keys(queryParams).length === 0) return url;
  try {
    let parsedUrl = new URL(url);
    for (let [key, value] of Object.entries(queryParams)) parsedUrl.searchParams.set(key, value);
    return parsedUrl.toString();
  } catch (error) {
    console.error(`Failed to append query params to url ${url}: ${error}`);
    return url;
  }
}
export function appendMissingQueryParams(url, queryParams) {
  if (!queryParams) return url;
  try {
    var searchParams = new URL(url).searchParams;
  } catch (error) {
    return url;
  }
  var missingParams = {};
  for (let [key, value] of Object.entries(queryParams)) {
    queryParams = key;
    let paramValue = value;
    if (!searchParams.has(queryParams)) {
      missingParams[queryParams] = paramValue;
    }
  }
  return appendQueryParams(url, missingParams);
}
export function appendConversationIdParam(url, conversationId) {
  return appendQueryParams(
    url,
    conversationId
      ? {
          conversationId: conversationId,
        }
      : undefined
  );
}
export function stripLeadingSlash(path) {
  return path.replace(/^\//, "");
}
function matchViewRefPrefix(viewRef, viewRefs) {
  viewRef = stripLeadingSlash(viewRef);
  if (viewRefs.includes(viewRef))
    return {
      viewRef: viewRef,
    };
  var bestMatch;
  for (let viewRef2 of viewRefs) {
    viewRefs = viewRef2.endsWith("/") ? [viewRef2, viewRef2.slice(0, -1)] : [viewRef2];
    for (let prefix of viewRefs) {
      viewRefs = viewRef.slice(prefix.length);
      let separator = prefix.includes("?") ? "&" : "?";
      if (
        viewRef.startsWith(prefix) &&
        (viewRefs === "" || viewRefs.startsWith(separator)) &&
        prefix.length > (bestMatch?.prefix.length ?? -1)
      ) {
        bestMatch = {
          viewRef: viewRef2,
          prefix: prefix,
        };
      }
    }
  }
  if (bestMatch)
    return {
      viewRef: bestMatch.viewRef,
      query: viewRef.slice(bestMatch.prefix.length + 1) || undefined,
    };
}
function parseSidecarQueryParams(query) {
  if (query) {
    var params = {};
    new URLSearchParams(query).forEach((item, index) => {
      params[index] = item;
    });
    delete params.auto_open;
    return Object.keys(params).length > 0 ? params : undefined;
  }
}
function stripSidecarIdPrefix(sidecarId) {
  var slashIndex = sidecarId.indexOf("/");
  return slashIndex >= 0 ? sidecarId.slice(slashIndex + 1) : sidecarId;
}
function matchAuxPaneSidecarView(viewRef, views) {
  if (viewRef && (viewRef = stripLeadingSlash(viewRef))) {
    var c = views.map((item) =>
        stripLeadingSlash(`${item.sidecarId}/${stripLeadingSlash(item.path)}`)
      ),
      d = matchViewRefPrefix(viewRef, c);
    if (d && ((c = c.indexOf(d.viewRef)), c >= 0))
      return {
        view: views[c],
        queryParams: parseSidecarQueryParams(d.query),
      };
    var shortRefs = views.map((item) =>
      stripLeadingSlash(`${stripSidecarIdPrefix(item.sidecarId)}/${stripLeadingSlash(item.path)}`)
    );
    d = (candidateRef) => {
      if ((candidateRef = matchViewRefPrefix(candidateRef, shortRefs))) {
        var matchingIndices = [];
        for (let l = 0; l < shortRefs.length; l++) {
          if (shortRefs[l] === candidateRef.viewRef) matchingIndices.push(l);
        }
        if (new Set(matchingIndices.map((item) => views[item].sidecarId)).size === 1)
          return {
            view: views[matchingIndices[0]],
            queryParams: parseSidecarQueryParams(candidateRef.query),
          };
      }
    };
    if ((c = d(viewRef))) return c;
    c = viewRef.indexOf("?");
    c = c >= 0 ? viewRef.slice(0, c) : viewRef;
    var slashIndex = c.indexOf("/");
    if (slashIndex >= 0) {
      let firstSegment = c.slice(0, slashIndex);
      if (
        !views.some((item) => stripSidecarIdPrefix(item.sidecarId) === firstSegment) &&
        ((viewRef = viewRef.slice(slashIndex + 1)),
        viewRef.length > 0 && viewRef !== "/" && !viewRef.startsWith("?"))
      )
        return d(viewRef);
    }
  }
}
export function useResolveAuxPaneSidecarView() {
  var sidecarViews = useSidecarViews(),
    auxPaneViews = React.useMemo(
      () =>
        sidecarViews.filter(
          (item) => item.entrypoint === cortexPb.SidecarUIEntrypoint.SIDECAR_UI_ENTRYPOINT_AUX_PANE
        ),
      [sidecarViews]
    );
  return React.useCallback(
    (viewRef) => matchAuxPaneSidecarView(viewRef, auxPaneViews),
    [auxPaneViews]
  );
}
export function useOpenSidecarView() {
  var openSidecarTab = useOpenSidecarTab(),
    { navigateIframe: navigateIframe, setIframeSrc: setIframeSrc } = React.useContext(
      SidecarIframeActionsContext
    ),
    getActiveCascadeId = useGetActiveCascadeId();
  return React.useCallback(
    ({
      view: view,
      queryParams: queryParams,
      conversationId = getActiveCascadeId(),
      forceReload = false,
    }) => {
      queryParams = queryParams ?? {};
      conversationId = appendConversationIdParam(view.url, conversationId);
      var resolvedUrl = appendMissingQueryParams(conversationId, queryParams);
      if (forceReload) {
        navigateIframe(conversationId, resolvedUrl);
      } else {
        setIframeSrc(conversationId, resolvedUrl);
      }
      openSidecarTab(view, queryParams);
    },
    [getActiveCascadeId, navigateIframe, openSidecarTab, setIframeSrc]
  );
}
export function useOpenAuxPaneSidecarLink() {
  var resolveAuxPaneSidecarView = useResolveAuxPaneSidecarView(),
    openSidecarView = useOpenSidecarView();
  return React.useCallback(
    (link, options) => {
      if (stripLeadingSlash(link) === "dashboard") return false;
      link = resolveAuxPaneSidecarView(link);
      if (!link) return false;
      openSidecarView({
        view: link.view,
        queryParams: link.queryParams,
        forceReload: options?.forceReload,
      });
      return true;
    },
    [resolveAuxPaneSidecarView, openSidecarView]
  );
}
function isOptionalBoolean(background) {
  return background === undefined || typeof background === "boolean";
}
function resolveSplitLayoutTargetPane(
  multiConvoLayout,
  targetConversationId,
  resolveSidecarConversationId
) {
  var panes = flattenLayoutPanes(multiConvoLayout?.rootNode),
    nonPlaceholderPanes = panes.filter((item) => !isPlaceholderCascadeId(item.cascadeId)),
    isFocusedPane = (pane) =>
      pane.id === multiConvoLayout?.focusedPaneId ||
      pane.cascadeId === multiConvoLayout?.focusedPaneId;
  if (targetConversationId !== undefined)
    var targetPane = nonPlaceholderPanes.find((item) =>
      matchesSidecarConversationId(
        item.cascadeId,
        targetConversationId,
        resolveSidecarConversationId
      )
    );
  else if ((panes = panes.find(isFocusedPane)) && !isPlaceholderCascadeId(panes.cascadeId))
    targetPane = panes;
  else if (panes && isCustomViewCascadeId(panes.cascadeId) && nonPlaceholderPanes.length === 1)
    targetPane = nonPlaceholderPanes[0];
  if (targetPane)
    return {
      panelScope: {
        kind: "cascadeId",
        cascadeId: targetPane.cascadeId,
      },
      cascadeId: targetPane.cascadeId,
      paneToFocusId: isFocusedPane(targetPane) ? undefined : targetPane.id,
    };
}
function useToggleAuxPane() {
  var openAuxTab = useOpenAuxTab(),
    closeSidePanel = useCloseSidePanel(),
    openAuxPaneSidecarLink = useOpenAuxPaneSidecarLink(),
    { canOpenUrlInPreview: canOpenUrlInPreview, openUrlInBrowserPane: openUrlInBrowserPane } =
      useBrowserLinkTarget(),
    isKnownShortlinkHost = useBuildBindings()?.corpHost?.isKnownShortlinkHost,
    getActiveCascadeId = useGetActiveCascadeId(),
    getPanelScope = useGetPanelScope(),
    isSplitLayoutRoute = useIsSplitLayoutRoute(),
    isSplitViewEnabled = useIsSplitViewEnabled(),
    store = useStore(),
    resolveSidecarConversationId = useResolveSidecarConversationId(),
    resolveTargetPane = React.useCallback(
      (targetConversationId) => {
        if (
          targetConversationId === undefined ||
          (typeof targetConversationId === "string" &&
            targetConversationId &&
            !isPlaceholderCascadeId(targetConversationId))
        ) {
          if (isSplitViewEnabled && isSplitLayoutRoute())
            return resolveSplitLayoutTargetPane(
              store.getState().multiConvoLayout,
              targetConversationId,
              resolveSidecarConversationId
            );
          var panelScope = getPanelScope(),
            cascadeId = panelScope?.kind === "cascadeId" ? panelScope.cascadeId : undefined;
          if (
            panelScope &&
            (targetConversationId === undefined ||
              matchesSidecarConversationId(
                cascadeId,
                targetConversationId,
                resolveSidecarConversationId
              ))
          )
            return {
              panelScope: panelScope,
              cascadeId: cascadeId,
              paneToFocusId: undefined,
            };
        }
      },
      [isSplitLayoutRoute, getPanelScope, resolveSidecarConversationId, isSplitViewEnabled, store]
    ),
    revealTargetPane = React.useCallback(
      (target) => {
        var cascadeId = getActiveCascadeId();
        if (
          cascadeId !== undefined &&
          cascadeId !== target.cascadeId &&
          findLayoutPaneByCascadeId(store.getState().multiConvoLayout?.rootNode, cascadeId)
        ) {
          store.dispatch(
            setSidePanelOpen({
              panelScope: {
                kind: "cascadeId",
                cascadeId: cascadeId,
              },
              isOpen: true,
            })
          );
        }
        if (target.paneToFocusId !== undefined) {
          store.dispatch(setFocusedPane(target.paneToFocusId));
        }
      },
      [getActiveCascadeId, store]
    );
  return React.useCallback(
    (payload) => {
      if (!payload.tabType) {
        if (payload.open !== false) return false;
        payload = resolveTargetPane(payload.targetConversationId);
        if (!payload) return false;
        var cascadeId = getActiveCascadeId();
        if (
          payload.paneToFocusId === undefined &&
          cascadeId !== undefined &&
          cascadeId !== payload.cascadeId &&
          findLayoutPaneByCascadeId(store.getState().multiConvoLayout?.rootNode, cascadeId)
        ) {
          store.dispatch(
            setSidePanelOpen({
              panelScope: {
                kind: "cascadeId",
                cascadeId: cascadeId,
              },
              isOpen: false,
            })
          );
        }
        closeSidePanel(payload.panelScope);
        return true;
      }
      switch (payload.tabType) {
        case "fileView":
          if (
            typeof payload.uri !== "string" ||
            !payload.uri ||
            !isOptionalBoolean(payload.keepOpen) ||
            !isOptionalBoolean(payload.background)
          )
            return false;
          cascadeId = resolveTargetPane(payload.targetConversationId);
          if (!cascadeId) return false;
          openAuxTab(
            {
              type: "fileView",
              fileView: {
                fileUri: payload.uri,
                cascadeId: cascadeId.cascadeId,
              },
            },
            undefined,
            {
              panelScope: cascadeId.panelScope,
              keepOpen: payload.keepOpen,
              background: payload.background,
            }
          );
          if (!payload.background) revealTargetPane(cascadeId);
          return true;
        case "artifactView":
          if (!isOptionalBoolean(payload.background)) return false;
          cascadeId = normalizeLocalFileUri(payload.uri);
          if (!cascadeId || isBookmarkUrlUri(cascadeId)) return false;
          var w = resolveTargetPane(payload.targetConversationId);
          if (w?.cascadeId === undefined) return false;
          openAuxTab(
            {
              type: "artifactView",
              artifactView: {
                artifact: createArtifactRef(cascadeId),
                cascadeId: w.cascadeId,
              },
            },
            undefined,
            {
              panelScope: w.panelScope,
              background: payload.background,
            }
          );
          if (!payload.background) revealTargetPane(w);
          return true;
        case "browserView":
          if (typeof payload.uri !== "string" || !isOptionalBoolean(payload.background))
            return false;
          w = parseTypedUrl(payload.uri, isKnownShortlinkHost);
          cascadeId = resolveTargetPane(payload.targetConversationId);
          if (!w || !cascadeId || !canOpenUrlInPreview(w, cascadeId.panelScope)) return false;
          if (
            (w = openUrlInBrowserPane(w, {
              allowExternalFallback: false,
              targetTreeId: cascadeId.panelScope,
              background: payload.background,
            })) &&
            !payload.background
          )
            revealTargetPane(cascadeId);
          return w;
        case "sidecarView":
          return typeof payload.uri !== "string"
            ? false
            : openAuxPaneSidecarLink(payload.uri.replace(SIDECAR_PROTOCOL_REGEX, ""), {
                forceReload: true,
              });
        case "subagentView":
          if (typeof payload.conversationId !== "string" || !payload.conversationId) return false;
          cascadeId = selectParentConversationId(store.getState(), payload.conversationId);
          if (!cascadeId || cascadeId !== getActiveCascadeId()) return false;
          openAuxTab({
            type: "subagentView",
            subagentView: {
              childCascadeId: payload.conversationId,
              ...(typeof payload.title === "string" && payload.title
                ? {
                    title: payload.title,
                  }
                : {}),
            },
          });
          return true;
        default:
          return false;
      }
    },
    [
      canOpenUrlInPreview,
      closeSidePanel,
      revealTargetPane,
      getActiveCascadeId,
      isKnownShortlinkHost,
      openAuxTab,
      openAuxPaneSidecarLink,
      openUrlInBrowserPane,
      resolveTargetPane,
      store,
    ]
  );
}
export function useIframeToggleAuxPaneListener(iframeRef) {
  var toggleAuxPane = useToggleAuxPane();
  React.useEffect(() => {
    var handleMessage = (event) => {
      if (
        iframeRef.current?.contentWindow != null &&
        event.source === iframeRef.current.contentWindow &&
        event.data &&
        event.data.type === "toggle-aux-pane" &&
        (event = event.data.payload) &&
        typeof event === "object"
      ) {
        toggleAuxPane(event);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [toggleAuxPane, iframeRef]);
}
function createTextScopeItems(value) {
  return [
    create(codeiumCommonPb.TextOrScopeItemSchema, {
      chunk: {
        case: "text",
        value: value,
      },
    }),
  ];
}
function assertMessageSent(result) {
  if (result.status !== "sent")
    throw result.error instanceof Error ? result.error : Error(`Message ${result.status}`);
}
function useMcpAppHostBridge({
  serverName: serverName,
  resourceUri: resourceUri,
  surface: surface,
  cascadeId: cascadeId,
  modelContext: modelContext,
  readResource: readResource,
  writeResource: writeResource,
}) {
  var dispatch = useDispatch(),
    { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
    { callMcpAppTool: callMcpAppTool } = useAgentServiceContext(),
    sendMessageIntent = useSendMessageIntent({
      conversationId: cascadeId,
      sendsOrchestratorModels: cascadeId !== undefined,
    }),
    projectId = useCascadeProjectId(cascadeId),
    sendMessage = useCurrentProjectId(),
    projectId2 = useConversationProjectId(cascadeId) ?? sendMessage;
  sendMessage = React.useCallback(
    async (cascadeId, text) => {
      assertMessageSent(
        await sendMessageIntent({
          type: 1,
          source: "mcp",
          cascadeId: cascadeId,
          items: createTextScopeItems(text),
          media: [],
        })
      );
    },
    [sendMessageIntent]
  );
  var startConversation = React.useCallback(
      async (text) => {
        if (!projectId2) throw Error("The owning conversation has no section");
        let result = await sendMessageIntent({
          type: 0,
          source: "mcp",
          background: true,
          projectId: projectId2,
          environment: 1,
          items: createTextScopeItems(text),
          media: [],
          projectEnvironmentConfig: projectId
            ? Promise.resolve(
                create(ProjectEnvironmentConfigSchema, {
                  projectId: projectId,
                  target: {
                    case: "defaultProjectEnvironment",
                    value: {},
                  },
                })
              )
            : undefined,
        });
        assertMessageSent(result);
        if (!result.cascadeId) throw Error("The new conversation has no ID");
        return result.cascadeId;
      },
      [sendMessageIntent, projectId2, projectId]
    ),
    callTool = callMcpAppTool
      ? async (toolName, argumentsJson, J) => {
          return (
            await callMcpAppTool(
              {
                serverName: serverName,
                toolName: toolName,
                argumentsJson: argumentsJson,
                appResourceUri: resourceUri,
                cascadeId: cascadeId,
              },
              J
            )
          ).callToolResultJson;
        }
      : undefined,
    updateModelContext = React.useCallback(
      (blocks) => {
        if (modelContext) {
          dispatch(
            setAttachedContext({
              cascadeId: getAttachedContextCascadeId(cascadeId),
              sourceKey: modelContext.sourceKey,
              label: formatMcpAppContextLabel(modelContext),
              blocks: mapMcpAppContextBlocks(blocks, modelContext.serverName),
            })
          );
        }
      },
      [dispatch, cascadeId, modelContext]
    ),
    supportsModelContext = !!modelContext,
    toggleAuxPane = useToggleAuxPane(),
    logMcpAppEvent = useLogMcpAppEvent(),
    current = {
      openUrl: openUrlInSystemBrowser,
      cascadeId: cascadeId,
      sendMessage: sendMessage,
      startConversation: startConversation,
      callTool: callTool,
      toggleAuxPane: toggleAuxPane,
      onInteraction: (H) => {
        logMcpAppEvent(
          "mcp_app_interaction",
          {
            serverName: serverName,
            surface: surface,
            conversationId: cascadeId,
          },
          H
        );
      },
      readResource: readResource,
      writeResource: writeResource,
      ...(supportsModelContext
        ? {
            updateModelContext: updateModelContext,
          }
        : {}),
    },
    ref = React.useRef(current);
  React.useEffect(() => {
    ref.current = current;
  });
  var hasConversation = !!cascadeId,
    canCallTools = !!callMcpAppTool,
    canWriteResources = !!writeResource;
  readResource = React.useMemo(
    () =>
      buildMcpAppHostCapabilities({
        hasConversation: hasConversation,
        canCallTools: canCallTools,
        supportsModelContext: supportsModelContext,
      }),
    [hasConversation, canCallTools, supportsModelContext]
  );
  writeResource = React.useMemo(
    () =>
      buildMcpAppHostExtensions({
        canWriteResources: canWriteResources,
      }),
    [canWriteResources]
  );
  openUrlInSystemBrowser = React.useCallback((H) => {
    registerMcpAppBridgeHandlers(H, () => ref.current);
  }, []);
  return {
    hostCapabilities: readResource,
    hostContextExtensions: writeResource,
    register: openUrlInSystemBrowser,
  };
}
function buildMcpAppHostContext(theme, b, current, hostContextExtensions) {
  return {
    ...hostContextExtensions,
    theme: theme,
    styles: {
      variables: readMcpAppThemeVariables(b),
    },
    platform: "web",
    displayMode: "inline",
    availableDisplayModes: ["inline"],
    ...(current === "inline"
      ? {
          containerDimensions: {
            maxHeight: 800,
          },
        }
      : {}),
    locale: navigator.language,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
}
function configureMcpAppIframe(iframe) {
  iframe.dataset.testid = "mcp-app-view";
  iframe.style.display = "block";
  iframe.style.border = "none";
  iframe.style.background = "transparent";
  iframe.style.width = "100%";
}
function applyMcpAppIframeLayout(
  iframe,
  {
    title: title,
    height: height,
    fillsContainer: fillsContainer,
    sizingPending: sizingPending,
    scrollable: scrollable,
  }
) {
  iframe.title = title;
  iframe.scrolling = scrollable ? "auto" : "no";
  iframe.style.height = fillsContainer ? "100%" : `${height}px`;
  iframe.style.opacity = sizingPending ? "0" : "";
}
export function LiveStepAutoOpenProvider({
  liveFromStepIndex: liveFromStepIndex,
  children: children,
}) {
  var [value] = React.useState(() => ({
    liveFromStepIndex: liveFromStepIndex,
    lastStepCount: liveFromStepIndex,
    handledKeys: new Map(),
    handledStepIndices: new Set(),
  }));
  if (liveFromStepIndex < value.lastStepCount) {
    value.liveFromStepIndex = Math.min(value.liveFromStepIndex, liveFromStepIndex);
    for (var d of value.handledStepIndices) {
      if (d >= liveFromStepIndex) value.handledStepIndices.delete(d);
    }
    for (let [key, stepIndex] of value.handledKeys) {
      d = key;
      if (stepIndex >= liveFromStepIndex) value.handledKeys.delete(d);
    }
  }
  value.lastStepCount = liveFromStepIndex;
  return (
    <LiveStepAutoOpenContext.Provider value={value}>{children}</LiveStepAutoOpenContext.Provider>
  );
}
export function useLiveStepAutoOpen({ cascadeId: cascadeId, stepIndex: stepIndex }) {
  var scope = React.useContext(LiveStepAutoOpenContext),
    getPanelScope = useGetPanelScope(),
    getBattleId = useGetBattleId(),
    getRouteCascadeIds = useGetRouteCascadeIds(),
    latestRef4 = useLatestRef4({
      cascadeId: cascadeId,
      stepIndex: stepIndex,
      scope: scope,
    });
  return React.useCallback(
    (key, tryOpen) => {
      var autoOpenContext = latestRef4.current,
        cascadeId = autoOpenContext.cascadeId,
        stepIndex = autoOpenContext.stepIndex;
      autoOpenContext = autoOpenContext.scope;
      if (
        !autoOpenContext ||
        cascadeId === undefined ||
        stepIndex === undefined ||
        stepIndex < autoOpenContext.liveFromStepIndex ||
        autoOpenContext.handledStepIndices.has(stepIndex) ||
        autoOpenContext.handledKeys.has(key)
      )
        return false;
      var panelScope = getPanelScope();
      if (!(
        panelScope?.kind === "cascadeId" &&
        panelScope.cascadeId === cascadeId &&
        getBattleId() === undefined &&
        getRouteCascadeIds().length <= 1 &&
        document.visibilityState !== "hidden"
      )) {
        autoOpenContext.handledStepIndices.add(stepIndex);
        return false;
      }
      if (!tryOpen()) return false;
      autoOpenContext.handledKeys.set(key, stepIndex);
      autoOpenContext.handledStepIndices.add(stepIndex);
      return true;
    },
    [getPanelScope, getBattleId, getRouteCascadeIds, latestRef4]
  );
}
function McpAppStepAutoOpener({
  cascadeId: cascadeId,
  stepIndex: stepIndex,
  status: status,
  open: open,
}) {
  var liveStepAutoOpen = useLiveStepAutoOpen({
      cascadeId: cascadeId,
      stepIndex: stepIndex,
    }),
    latestRef4 = useLatestRef4(open);
  React.useEffect(() => {
    if (status === cortexPb.CortexStepStatus.DONE) {
      liveStepAutoOpen(`mcp-app:${stepIndex}`, () => {
        latestRef4.current();
        return true;
      });
    }
  }, [status, liveStepAutoOpen, stepIndex, latestRef4]);
  return null;
}
function hasStepConsumedAiCredits(a, stepIndex) {
  a = a?.creditUsageSummary;
  if (!a) return false;
  for (let creditEntry of a.consumedCredits)
    if (
      creditEntry.lastStepIndex === stepIndex &&
      creditEntry.credits.some(
        (credit) => credit.creditType === 1 && Number(credit.creditAmount) > 0
      )
    )
      return true;
  return false;
}
function getReadUrlStepTypeName() {
  var READ_URL_CONTENT = cortexPb.CortexStepType.READ_URL_CONTENT,
    CortexStepType = cortexPb.CortexStepType;
  return Object.keys(CortexStepType).find((item) => CortexStepType[item] === READ_URL_CONTENT);
}
function SandboxCommandBadge() {
  var {
    customLinks: { docsSandbox: docsSandbox },
  } = useCortexStepHandler();
  return docsSandbox ? (
    <HoverOverlay delay={100}>
      <HoverOverlayTrigger asChild>
        <span className="flex items-center" aria-label="This command ran in the sandbox.">
          <SymbolIcon
            name="shield"
            size={16}
            className="text-muted-foreground group-hover:text-secondary-foreground shrink-0"
          />
        </span>
      </HoverOverlayTrigger>
      <HoverOverlayPortal>
        <HoverOverlayPositioner side="top" align="end" sideOffset={6}>
          <HoverOverlayPopup
            size="sm"
            className="text-secondary-foreground w-auto max-w-xs text-sm"
          >
            <div>
              {"This command ran in the sandbox."}{" "}
              <a
                href={docsSandbox}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link hover:underline"
                onClick={(event) => {
                  event.stopPropagation();
                }}
              >
                Learn more
              </a>
              .
            </div>
          </HoverOverlayPopup>
        </HoverOverlayPositioner>
      </HoverOverlayPortal>
    </HoverOverlay>
  ) : null;
}
export function __initModule() {
  rehypeRaw = globalThis["rehype-raw"];
  /*
  Package: @ungap/structured-clone
  Copyright (c) 2021, Andrea Giammarchi, @WebReflection
  copyright notice and this permission notice appear in all copies.
  SPDX-License-Identifier: ISC
  Package: esbuild
  Copyright (c) 2020 Evan Wallace
  SPDX-License-Identifier: MIT
  Package: hast-util-sanitize
  Copyright (c) Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  Package: rehype-sanitize
  Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  Package: unist-util-position
  Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  */
  (function () {
    var rehypeSanitizeModule = (() => {
      function createPointGetter(pointKey) {
        return function (node) {
          node = (node && node.position && node.position[pointKey]) || {};
          if (
            typeof node.line == "number" &&
            node.line > 0 &&
            typeof node.column == "number" &&
            node.column > 0
          )
            return {
              line: node.line,
              column: node.column,
              offset: typeof node.offset == "number" && node.offset > -1 ? node.offset : undefined,
            };
        };
      }
      function sanitizeNode(state, node) {
        if (node && typeof node == "object")
          switch (typeof node.type == "string" ? node.type : "") {
            case "comment":
              if (state.schema.allowComments) {
                state = typeof node.value == "string" ? node.value : "";
                var tagName = state.indexOf("--\x3e");
                state = {
                  type: "comment",
                  value: tagName < 0 ? state : state.slice(0, tagName),
                };
                node = (patchNode(state, node), state);
              } else node = undefined;
              return node;
            case "doctype":
              if (state.schema.allowDoctypes) {
                state = {
                  type: "doctype",
                };
                node = (patchNode(state, node), state);
              } else node = undefined;
              return node;
            case "element":
              {
                tagName = typeof node.tagName == "string" ? node.tagName : "";
                state.stack.push(tagName);
                let children = sanitizeChildren(state, node.children);
                var cleanProps = node.properties,
                  ac = state.stack[state.stack.length - 1],
                  attrDefs = state.schema.attributes,
                  Bd = state.schema.required,
                  X = attrDefs && hasOwn.call(attrDefs, ac) ? attrDefs[ac] : undefined;
                attrDefs = attrDefs && hasOwn.call(attrDefs, "*") ? attrDefs["*"] : undefined;
                let inputProps = cleanProps && typeof cleanProps == "object" ? cleanProps : {};
                cleanProps = {};
                for (properties in inputProps)
                  if (hasOwn.call(inputProps, properties)) {
                    let propValue = inputProps[properties],
                      sanitizedVal = sanitizeProperty(
                        state,
                        findPropDefinition(X, properties),
                        properties,
                        propValue
                      );
                    if (sanitizedVal == null) {
                      sanitizedVal = sanitizeProperty(
                        state,
                        findPropDefinition(attrDefs, properties),
                        properties,
                        propValue
                      );
                    }
                    if (sanitizedVal != null) {
                      cleanProps[properties] = sanitizedVal;
                    }
                  }
                if (Bd && hasOwn.call(Bd, ac))
                  for (properties in ((ac = Bd[ac]), ac)) {
                    if (hasOwn.call(ac, properties) && !hasOwn.call(cleanProps, properties))
                      cleanProps[properties] = ac[properties];
                  }
                var properties = cleanProps;
                state.stack.pop();
                ac = false;
                if (
                  tagName &&
                  tagName !== "*" &&
                  (!state.schema.tagNames || state.schema.tagNames.includes(tagName)) &&
                  ((ac = true),
                  state.schema.ancestors && hasOwn.call(state.schema.ancestors, tagName))
                )
                  for (Bd = state.schema.ancestors[tagName], X = -1, ac = false; ++X < Bd.length;) {
                    if (state.stack.includes(Bd[X])) ac = true;
                  }
                if (ac) {
                  state = {
                    type: "element",
                    tagName: tagName,
                    properties: properties,
                    children: children,
                  };
                  node = (patchNode(state, node), state);
                } else {
                  node =
                    state.schema.strip && !state.schema.strip.includes(tagName)
                      ? children
                      : undefined;
                }
              }
              return node;
            case "root":
              state = {
                type: "root",
                children: sanitizeChildren(state, node.children),
              };
              patchNode(state, node);
              return state;
            case "text":
              state = {
                type: "text",
                value: typeof node.value == "string" ? node.value : "",
              };
              patchNode(state, node);
              return state;
          }
      }
      function sanitizeChildren(state, children) {
        var sanitizedList = [];
        if (Array.isArray(children)) {
          let index = -1;
          for (; ++index < children.length;) {
            let sanitizedChild = sanitizeNode(state, children[index]);
            if (sanitizedChild) {
              if (Array.isArray(sanitizedChild)) {
                sanitizedList.push(...sanitizedChild);
              } else {
                sanitizedList.push(sanitizedChild);
              }
            }
          }
        }
        return sanitizedList;
      }
      function sanitizeProperty(state, definition, properties, value) {
        if (definition) {
          if (Array.isArray(value)) {
            let index = -1,
              filteredValues = [];
            for (; ++index < value.length;) {
              let sanitizedItem = sanitizePropertyValue(
                state,
                definition,
                properties,
                value[index]
              );
              if (!(typeof sanitizedItem != "number" && typeof sanitizedItem != "string")) {
                filteredValues.push(sanitizedItem);
              }
            }
            state = filteredValues;
          } else state = sanitizePropertyValue(state, definition, properties, value);
        } else state = undefined;
        return state;
      }
      function sanitizePropertyValue(state, definition, properties, value) {
        var isValid;
        if (
          (isValid = !(
            typeof value != "boolean" &&
            typeof value != "number" &&
            typeof value != "string"
          ))
        )
          a: {
            var Lc =
              state.schema.protocols && hasOwn.call(state.schema.protocols, properties)
                ? state.schema.protocols[properties]
                : undefined;
            if (Lc && Lc.length !== 0) {
              isValid = String(value);
              var Bd = isValid.indexOf(":"),
                X = isValid.indexOf("?"),
                aa = isValid.indexOf("#"),
                slashIndex = isValid.indexOf("/");
              if (
                Bd < 0 ||
                (slashIndex > -1 && Bd > slashIndex) ||
                (X > -1 && Bd > X) ||
                (aa > -1 && Bd > aa)
              )
                isValid = true;
              else {
                for (X = -1; ++X < Lc.length;) {
                  aa = Lc[X];
                  if (Bd === aa.length && isValid.slice(0, aa.length) === aa) {
                    isValid = true;
                    break a;
                  }
                }
                isValid = false;
              }
            } else isValid = true;
          }
        if (isValid) {
          if (typeof definition == "object" && definition.length > 1) {
            isValid = false;
            for (Bd = 0; ++Bd < definition.length;)
              if ((Lc = definition[Bd]) && typeof Lc == "object" && "flags" in Lc) {
                if (Lc.test(String(value))) {
                  isValid = true;
                  break;
                }
              } else if (Lc === value) {
                isValid = true;
                break;
              }
            if (!isValid) return;
          }
          return state.schema.clobber &&
            state.schema.clobberPrefix &&
            state.schema.clobber.includes(properties)
            ? state.schema.clobberPrefix + value
            : value;
        }
      }
      function patchNode(targetNode, sourceNode) {
        {
          var start = getStartPoint(sourceNode);
          let end = getEndPoint(sourceNode);
          start =
            start && end
              ? {
                  start: start,
                  end: end,
                }
              : undefined;
        }
        if (sourceNode.data) {
          targetNode.data = cloneValue(sourceNode.data);
        }
        if (start) {
          targetNode.position = start;
        }
      }
      function findPropDefinition(definitions, properties) {
        var dataWildcardDef,
          index = -1;
        if (definitions)
          for (; ++index < definitions.length;) {
            let entry = definitions[index],
              entryName = typeof entry == "string" ? entry : entry[0];
            if (entryName === properties) return entry;
            if (entryName === "data*") {
              dataWildcardDef = entry;
            }
          }
        if (properties.length > 4 && properties.slice(0, 4).toLowerCase() === "data")
          return dataWildcardDef;
      }
      function sanitize(schema) {
        return function (children) {
          var resultRoot = {
              type: "root",
              children: [],
            },
            state = {
              schema: schema
                ? {
                    ...defaultSchema,
                    ...schema,
                  }
                : defaultSchema,
              stack: [],
            };
          children = sanitizeNode(state, children);
          if (children) {
            if (Array.isArray(children)) {
              if (children.length === 1) {
                resultRoot = children[0];
              } else {
                resultRoot.children = children;
              }
            } else {
              resultRoot = children;
            }
          }
          return resultRoot;
        };
      }
      var defineProperty = Object.defineProperty,
        getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor,
        getOwnPropertyNames = Object.getOwnPropertyNames,
        hasOwnProp = Object.prototype.hasOwnProperty,
        copyModuleProps = (target, source, exceptKey, desc) => {
          if ((source && typeof source == "object") || typeof source == "function")
            for (let key of getOwnPropertyNames(source)) {
              if (!hasOwnProp.call(target, key) && key !== exceptKey)
                defineProperty(target, key, {
                  get: () => source[key],
                  enumerable: !(desc = getOwnPropertyDescriptor(source, key)) || desc.enumerable,
                });
            }
          return target;
        },
        moduleExports = {};
      ((exportsTarget, exportGetters) => {
        for (var exportKey in exportGetters)
          defineProperty(exportsTarget, exportKey, {
            get: exportGetters[exportKey],
            enumerable: true,
          });
      })(moduleExports, {
        default: () => sanitize,
        defaultSchema: () => defaultSchema,
      });
      var globalScope = typeof self == "object" ? self : globalThis,
        createDeserializer = (cache, entries) => {
          var memoize = (val, refIndex) => {
              cache.set(refIndex, val);
              return val;
            },
            deserialize = (entryIndex) => {
              if (cache.has(entryIndex)) return cache.get(entryIndex);
              var [entryType, entryData] = entries[entryIndex];
              switch (entryType) {
                case 0:
                case -1:
                  return memoize(entryData, entryIndex);
                case 1:
                  var X = memoize([], entryIndex);
                  for (var buffer of entryData) X.push(deserialize(buffer));
                  return X;
                case 2:
                  buffer = memoize({}, entryIndex);
                  for (let [objKeyIdx, objValIdx] of entryData)
                    buffer[deserialize(objKeyIdx)] = deserialize(objValIdx);
                  return buffer;
                case 3:
                  return memoize(new Date(entryData), entryIndex);
                case 4:
                  let { source: source, flags: flags } = entryData;
                  return memoize(new RegExp(source, flags), entryIndex);
                case 5:
                  buffer = memoize(new Map(), entryIndex);
                  for (let [mapKeyIdx, mapValIdx] of entryData)
                    buffer.set(deserialize(mapKeyIdx), deserialize(mapValIdx));
                  return buffer;
                case 6:
                  buffer = memoize(new Set(), entryIndex);
                  for (X of entryData) buffer.add(deserialize(X));
                  return buffer;
                case 7:
                  let { name: name, message: message } = entryData;
                  return memoize(new globalScope[name](message), entryIndex);
                case 8:
                  return memoize(BigInt(entryData), entryIndex);
                case "BigInt":
                  return memoize(Object(BigInt(entryData)), entryIndex);
                case "ArrayBuffer":
                  return memoize(new Uint8Array(entryData).buffer, entryData);
                case "DataView":
                  ({ buffer: buffer } = new Uint8Array(entryData));
                  return memoize(new DataView(buffer), entryData);
              }
              return memoize(new globalScope[entryType](entryData), entryIndex);
            };
          return deserialize;
        },
        objectToString;
      ({ toString: objectToString } = {});
      var of;
      ({ keys: of } = Object);
      var classifyValue = (value) => {
          var valueType = typeof value;
          if (valueType !== "object" || !value) return [0, valueType];
          value = objectToString.call(value).slice(8, -1);
          switch (value) {
            case "Array":
              return [1, ""];
            case "Object":
              return [2, ""];
            case "Date":
              return [3, ""];
            case "RegExp":
              return [4, ""];
            case "Map":
              return [5, ""];
            case "Set":
              return [6, ""];
            case "DataView":
              return [1, value];
          }
          return value.includes("Array")
            ? [1, value]
            : value.includes("Error")
              ? [7, value]
              : [2, value];
        },
        isUnserializable = ([typeCode, typeName]) =>
          typeCode === 0 && (typeName === "function" || typeName === "symbol"),
        createSerializer = (strict, useJson, seen, entries) => {
          var record = (entry, originalValue) => {
              entry = entries.push(entry) - 1;
              seen.set(originalValue, entry);
              return entry;
            },
            serialize = (input) => {
              if (seen.has(input)) return seen.get(input);
              var [typeCode, name] = classifyValue(input);
              switch (typeCode) {
                case 0:
                  var message = input;
                  switch (name) {
                    case "bigint":
                      typeCode = 8;
                      message = input.toString();
                      break;
                    case "function":
                    case "symbol":
                      if (strict) throw new TypeError("unable to serialize " + name);
                      message = null;
                      break;
                    case "undefined":
                      return record([-1], input);
                  }
                  return record([typeCode, message], input);
                case 1:
                  if (name) {
                    message = input;
                    if (name === "DataView") message = new Uint8Array(input.buffer);
                    else if (name === "ArrayBuffer") message = new Uint8Array(input);
                    return record([name, [...message]], input);
                  }
                  var Ga = [],
                    Z = record([typeCode, Ga], input);
                  for (message of input) Ga.push(serialize(message));
                  return Z;
                case 2:
                  if (name)
                    switch (name) {
                      case "BigInt":
                        return record([name, input.toString()], input);
                      case "Boolean":
                      case "Number":
                      case "String":
                        return record([name, input.valueOf()], input);
                    }
                  if (useJson && "toJSON" in input) return serialize(input.toJSON());
                  message = [];
                  Z = record([typeCode, message], input);
                  for (Ga of of(input)) {
                    if (!(!strict && isUnserializable(classifyValue(input[Ga]))))
                      message.push([serialize(Ga), serialize(input[Ga])]);
                  }
                  return Z;
                case 3:
                  return record([typeCode, input.toISOString()], input);
                case 4:
                  let { source: source, flags: flags } = input;
                  return record(
                    [
                      typeCode,
                      {
                        source: source,
                        flags: flags,
                      },
                    ],
                    input
                  );
                case 5:
                  message = [];
                  Ga = record([typeCode, message], input);
                  for (let [mapKey, mapValue] of input) {
                    if (
                      strict ||
                      (!isUnserializable(classifyValue(mapKey)) &&
                        !isUnserializable(classifyValue(mapValue)))
                    )
                      message.push([serialize(mapKey), serialize(mapValue)]);
                  }
                  return Ga;
                case 6:
                  message = [];
                  Ga = record([typeCode, message], input);
                  for (Z of input) {
                    if (!(!strict && isUnserializable(classifyValue(Z))))
                      message.push(serialize(Z));
                  }
                  return Ga;
              }
              ({ message: message } = input);
              return record(
                [
                  typeCode,
                  {
                    name: name,
                    message: message,
                  },
                ],
                input
              );
            };
          return serialize;
        },
        serializeData = (value, { json: json, lossy: lossy } = {}) => {
          var serialized = [];
          createSerializer(!(json || lossy), !!json, new Map(), serialized)(value);
          return serialized;
        },
        cloneValue =
          typeof structuredClone == "function"
            ? (value, options) => {
                if (options && ("json" in options || "lossy" in options)) {
                  value = serializeData(value, options);
                  value = createDeserializer(new Map(), value)(0);
                } else {
                  value = structuredClone(value);
                }
                return value;
              }
            : (value, options) => {
                value = serializeData(value, options);
                return createDeserializer(new Map(), value)(0);
              },
        getEndPoint = createPointGetter("end"),
        getStartPoint = createPointGetter("start"),
        ariaAttributes = ["ariaDescribedBy", "ariaLabel", "ariaLabelledBy"],
        defaultSchema = {
          ancestors: {
            tbody: ["table"],
            td: ["table"],
            th: ["table"],
            thead: ["table"],
            tfoot: ["table"],
            tr: ["table"],
          },
          attributes: {
            a: [
              ...ariaAttributes,
              "dataFootnoteBackref",
              "dataFootnoteRef",
              ["className", "data-footnote-backref"],
              "href",
            ],
            blockquote: ["cite"],
            code: [["className", /^language-./]],
            del: ["cite"],
            div: ["itemScope", "itemType"],
            dl: [...ariaAttributes],
            h2: [["className", "sr-only"]],
            img: [...ariaAttributes, "longDesc", "src"],
            input: [
              ["disabled", true],
              ["type", "checkbox"],
            ],
            ins: ["cite"],
            li: [["className", "task-list-item"]],
            ol: [...ariaAttributes, ["className", "contains-task-list"]],
            q: ["cite"],
            section: ["dataFootnotes", ["className", "footnotes"]],
            source: ["srcSet"],
            summary: [...ariaAttributes],
            table: [...ariaAttributes],
            ul: [...ariaAttributes, ["className", "contains-task-list"]],
            "*": "abbr accept acceptCharset accessKey action align alt axis border cellPadding cellSpacing char charOff charSet checked clear colSpan color cols compact coords dateTime dir encType frame hSpace headers height hrefLang htmlFor id isMap itemProp label lang maxLength media method multiple name noHref noShade noWrap open prompt readOnly rev rowSpan rows rules scope selected shape size span start summary tabIndex title useMap vAlign value width".split(
              " "
            ),
          },
          clobber: ["ariaDescribedBy", "ariaLabelledBy", "id", "name"],
          clobberPrefix: "user-content-",
          protocols: {
            cite: ["http", "https"],
            href: "http https irc ircs mailto xmpp".split(" "),
            longDesc: ["http", "https"],
            src: ["http", "https"],
          },
          required: {
            input: {
              disabled: true,
              type: "checkbox",
            },
          },
          strip: ["script"],
          tagNames:
            "a b blockquote br code dd del details div dl dt em h1 h2 h3 h4 h5 h6 hr i img input ins kbd li ol p picture pre q rp rt ruby s samp section source span strike strong sub summary sup table tbody td tfoot th thead tr tt ul var".split(
              " "
            ),
        },
        hasOwn = {}.hasOwnProperty;
      return ((exportsObj) =>
        copyModuleProps(
          defineProperty({}, "__esModule", {
            value: true,
          }),
          exportsObj
        ))(moduleExports);
    })();
    globalThis["rehype-sanitize"] = rehypeSanitizeModule;
  }).call(globalThis);
  rehypeSanitize = globalThis["rehype-sanitize"];
  /*
  Package: esbuild
  Copyright (c) 2020 Evan Wallace
  SPDX-License-Identifier: MIT
  Package: github-slugger
  Copyright (c) 2015, Dan Flettre <fletd01@yahoo.com>
  SPDX-License-Identifier: ISC
  Package: hast-util-heading-rank
  Copyright (c) 2020 Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  Package: hast-util-to-string
  Copyright (c) Titus Wormer
  SPDX-License-Identifier: MIT
  Package: rehype-slug
  Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  Package: unist-util-is
  Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  Package: unist-util-visit
  Copyright (c) 2015 Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  Package: unist-util-visit-parents
  Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>
  SPDX-License-Identifier: MIT
  */
  (function () {
    var rehypeSlugModule = (() => {
      function getNodeText(node) {
        for (var index = -1, parts = []; ++index < node.children.length;) {
          var writeIndex = index;
          var child = node.children[index];
          child =
            child.type === "text" ? child.value : "children" in child ? getNodeText(child) : "";
          parts[writeIndex] = child;
        }
        return parts.join("");
      }
      function matchAny(tests) {
        for (var checks = [], index = -1; ++index < tests.length;) checks[index] = of(tests[index]);
        return wrapTest(function (...args) {
          for (var checkIndex = -1; ++checkIndex < checks.length;)
            if (checks[checkIndex].apply(this, args)) return true;
          return false;
        });
      }
      function matchesObject(pattern) {
        return wrapTest(function (node) {
          for (var key in pattern) if (node[key] !== pattern[key]) return false;
          return true;
        });
      }
      function matchesType(expectedType) {
        return wrapTest(function (node) {
          return node && node.type === expectedType;
        });
      }
      function wrapTest(check) {
        return function (node, index, parentNode) {
          return !!(
            node !== null &&
            typeof node == "object" &&
            "type" in node &&
            check.call(
              this,
              node,
              typeof index == "number" ? index : undefined,
              parentNode || undefined
            )
          );
        };
      }
      function alwaysTrue() {
        return true;
      }
      function visitParents(tree, test, visitor, reverse) {
        function createVisitor(node, nodeIndex, parents) {
          function visitNode() {
            var result = emptyTuple,
              childResult,
              Z,
              nextParents;
            if ((Z = !test || isMatch(node, nodeIndex, parents[parents.length - 1] || undefined))) {
              Z = visitor(node, parents);
              Z =
                ((result = Array.isArray(Z)
                  ? Z
                  : typeof Z == "number"
                    ? [visitContinue, Z]
                    : Z == null
                      ? emptyTuple
                      : [Z]),
                result[0] === visitExit);
            }
            if (Z) return result;
            if ("children" in node && node.children && node.children && result[0] !== visitSkip)
              for (
                Z = (reverse ? node.children.length : -1) + step,
                  nextParents = parents.concat(node);
                Z > -1 && Z < node.children.length;
              ) {
                let child = node.children[Z];
                childResult = createVisitor(child, Z, nextParents)();
                if (childResult[0] === visitExit) return childResult;
                Z = typeof childResult[1] == "number" ? childResult[1] : Z + step;
              }
            return result;
          }
          var nodeInfo = node && typeof node == "object" ? node : {};
          if (typeof nodeInfo.type == "string") {
            nodeInfo =
              typeof nodeInfo.tagName == "string"
                ? nodeInfo.tagName
                : typeof nodeInfo.name == "string"
                  ? nodeInfo.name
                  : undefined;
            Object.defineProperty(visitNode, "name", {
              value: "node (" + (node.type + (nodeInfo ? "<" + nodeInfo + ">" : "")) + ")",
            });
          }
          return visitNode;
        }
        var resolvedTest;
        if (typeof test == "function" && typeof visitor != "function") {
          reverse = visitor;
          visitor = test;
        } else {
          resolvedTest = test;
        }
        var isMatch = of(resolvedTest),
          step = reverse ? -1 : 1;
        createVisitor(tree, undefined, [])();
      }
      function visit(tree, test, visitor, reverse) {
        var resolvedReverse, resolvedTest, resolvedVisitor;
        if (typeof test == "function" && typeof visitor != "function") {
          resolvedTest = undefined;
          resolvedVisitor = test;
          resolvedReverse = visitor;
        } else {
          resolvedTest = test;
          resolvedVisitor = visitor;
          resolvedReverse = reverse;
        }
        visitParents(
          tree,
          resolvedTest,
          function (node, parents) {
            var index = (parents = parents[parents.length - 1])
              ? parents.children.indexOf(node)
              : undefined;
            return resolvedVisitor(node, index, parents);
          },
          resolvedReverse
        );
      }
      function rehypeSlug(options) {
        var prefix = (options || defaultOptions).prefix || "";
        return function (tree) {
          slugger.reset();
          visit(tree, "element", function (node) {
            var Pb = node.type === "element" ? node.tagName.toLowerCase() : "";
            Pb = Pb.length === 2 && Pb.charCodeAt(0) === 104 ? Pb.charCodeAt(1) : 0;
            if (Pb > 48 && Pb < 55 && Pb - 48 && !node.properties.id) {
              Pb = node.properties;
              var sluggerRef = slugger,
                slug = sluggerRef.slug;
              node = "children" in node ? getNodeText(node) : "value" in node ? node.value : "";
              Pb.id = prefix + slug.call(sluggerRef, node);
            }
          });
        };
      }
      var defineProperty = Object.defineProperty,
        getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor,
        getOwnPropertyNames = Object.getOwnPropertyNames,
        hasOwnProp = Object.prototype.hasOwnProperty,
        copyModuleProps = (target, source, exceptKey, desc) => {
          if ((source && typeof source == "object") || typeof source == "function")
            for (let key of getOwnPropertyNames(source)) {
              if (!hasOwnProp.call(target, key) && key !== exceptKey)
                defineProperty(target, key, {
                  get: () => source[key],
                  enumerable: !(desc = getOwnPropertyDescriptor(source, key)) || desc.enumerable,
                });
            }
          return target;
        },
        moduleExports = {};
      ((exportsTarget, exportGetters) => {
        for (var exportKey in exportGetters)
          defineProperty(exportsTarget, exportKey, {
            get: exportGetters[exportKey],
            enumerable: true,
          });
      })(moduleExports, {
        default: () => rehypeSlug,
      });
      var slugRemoveRegex =
          /[\0-\x1F!-,\.\/:-@\[-\^`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482\u0530\u0557\u0558\u055A-\u055F\u0589-\u0590\u05BE\u05C0\u05C3\u05C6\u05C8-\u05CF\u05EB-\u05EE\u05F3-\u060F\u061B-\u061F\u066A-\u066D\u06D4\u06DD\u06DE\u06E9\u06FD\u06FE\u0700-\u070F\u074B\u074C\u07B2-\u07BF\u07F6-\u07F9\u07FB\u07FC\u07FE\u07FF\u082E-\u083F\u085C-\u085F\u086B-\u089F\u08B5\u08C8-\u08D2\u08E2\u0964\u0965\u0970\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA\u09BB\u09C5\u09C6\u09C9\u09CA\u09CF-\u09D6\u09D8-\u09DB\u09DE\u09E4\u09E5\u09F2-\u09FB\u09FD\u09FF\u0A00\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A\u0A3B\u0A3D\u0A43-\u0A46\u0A49\u0A4A\u0A4E-\u0A50\u0A52-\u0A58\u0A5D\u0A5F-\u0A65\u0A76-\u0A80\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA\u0ABB\u0AC6\u0ACA\u0ACE\u0ACF\u0AD1-\u0ADF\u0AE4\u0AE5\u0AF0-\u0AF8\u0B00\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A\u0B3B\u0B45\u0B46\u0B49\u0B4A\u0B4E-\u0B54\u0B58-\u0B5B\u0B5E\u0B64\u0B65\u0B70\u0B72-\u0B81\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BBD\u0BC3-\u0BC5\u0BC9\u0BCE\u0BCF\u0BD1-\u0BD6\u0BD8-\u0BE5\u0BF0-\u0BFF\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C45\u0C49\u0C4E-\u0C54\u0C57\u0C5B-\u0C5F\u0C64\u0C65\u0C70-\u0C7F\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA\u0CBB\u0CC5\u0CC9\u0CCE-\u0CD4\u0CD7-\u0CDD\u0CDF\u0CE4\u0CE5\u0CF0\u0CF3-\u0CFF\u0D0D\u0D11\u0D45\u0D49\u0D4F-\u0D53\u0D58-\u0D5E\u0D64\u0D65\u0D70-\u0D79\u0D80\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DC9\u0DCB-\u0DCE\u0DD5\u0DD7\u0DE0-\u0DE5\u0DF0\u0DF1\u0DF4-\u0E00\u0E3B-\u0E3F\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EBE\u0EBF\u0EC5\u0EC7\u0ECE\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F17\u0F1A-\u0F1F\u0F2A-\u0F34\u0F36\u0F38\u0F3A-\u0F3D\u0F48\u0F6D-\u0F70\u0F85\u0F98\u0FBD-\u0FC5\u0FC7-\u0FFF\u104A-\u104F\u109E\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B\u135C\u1360-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u170D\u1715-\u171F\u1735-\u173F\u1754-\u175F\u176D\u1771\u1774-\u177F\u17D4-\u17D6\u17D8-\u17DB\u17DE\u17DF\u17EA-\u180A\u180E\u180F\u181A-\u181F\u1879-\u187F\u18AB-\u18AF\u18F6-\u18FF\u191F\u192C-\u192F\u193C-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DA-\u19FF\u1A1C-\u1A1F\u1A5F\u1A7D\u1A7E\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1AAF\u1AC1-\u1AFF\u1B4C-\u1B4F\u1B5A-\u1B6A\u1B74-\u1B7F\u1BF4-\u1BFF\u1C38-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C89-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CCF\u1CD3\u1CFB-\u1CFF\u1DFA\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u203E\u2041-\u2053\u2055-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u20CF\u20F1-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u215F\u2189-\u24B5\u24EA-\u2BFF\u2C2F\u2C5F\u2CE5-\u2CEA\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7E\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF\u2E00-\u2E2E\u2E30-\u3004\u3008-\u3020\u3030\u3036\u3037\u303D-\u3040\u3097\u3098\u309B\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\u9FFD-\u9FFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA673\uA67E\uA6F2-\uA716\uA720\uA721\uA789\uA78A\uA7C0\uA7C1\uA7CB-\uA7F4\uA828-\uA82B\uA82D-\uA83F\uA874-\uA87F\uA8C6-\uA8CF\uA8DA-\uA8DF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA954-\uA95F\uA97D-\uA97F\uA9C1-\uA9CE\uA9DA-\uA9DF\uA9FF\uAA37-\uAA3F\uAA4E\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAAC3-\uAADA\uAADE\uAADF\uAAF0\uAAF1\uAAF7-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABEB\uABEE\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFDFF\uFE10-\uFE1F\uFE30-\uFE32\uFE35-\uFE4C\uFE50-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF3E\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD3F\uDD75-\uDDFC\uDDFE-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEDF\uDEE1-\uDEFF\uDF20-\uDF2C\uDF4B-\uDF4F\uDF7B-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE04\uDE07-\uDE0B\uDE14\uDE18\uDE36\uDE37\uDE3B-\uDE3E\uDE40-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE7-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD28-\uDD2F\uDD3A-\uDE7F\uDEAA\uDEAD-\uDEAF\uDEB2-\uDEFF\uDF1D-\uDF26\uDF28-\uDF2F\uDF51-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC47-\uDC65\uDC70-\uDC7E\uDCBB-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDCFF\uDD35\uDD40-\uDD43\uDD48-\uDD4F\uDD74\uDD75\uDD77-\uDD7F\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDFF\uDE12\uDE38-\uDE3D\uDE3F-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEEB-\uDEEF\uDEFA-\uDEFF\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A\uDF45\uDF46\uDF49\uDF4A\uDF4E\uDF4F\uDF51-\uDF56\uDF58-\uDF5C\uDF64\uDF65\uDF6D-\uDF6F\uDF75-\uDFFF]|\uD805[\uDC4B-\uDC4F\uDC5A-\uDC5D\uDC62-\uDC7F\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDB6\uDDB7\uDDC1-\uDDD7\uDDDE-\uDDFF\uDE41-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEB9-\uDEBF\uDECA-\uDEFF\uDF1B\uDF1C\uDF2C-\uDF2F\uDF3A-\uDFFF]|\uD806[\uDC3B-\uDC9F\uDCEA-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD36\uDD39\uDD3A\uDD44-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD8\uDDD9\uDDE2\uDDE5-\uDDFF\uDE3F-\uDE46\uDE48-\uDE4F\uDE9A-\uDE9C\uDE9E-\uDEBF\uDEF9-\uDFFF]|\uD807[\uDC09\uDC37\uDC41-\uDC4F\uDC5A-\uDC71\uDC90\uDC91\uDCA8\uDCB7-\uDCFF\uDD07\uDD0A\uDD37-\uDD39\uDD3B\uDD3E\uDD48-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8F\uDD92\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF7-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD80B\uD80E-\uD810\uD812-\uD819\uD824-\uD82B\uD82D\uD82E\uD830-\uD833\uD837\uD839\uD83D\uD83F\uD87B-\uD87D\uD87F\uD885-\uDB3F\uDB41-\uDBFF][\uDC00-\uDFFF]|\uD80D[\uDC2F-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDECF\uDEEE\uDEEF\uDEF5-\uDEFF\uDF37-\uDF3F\uDF44-\uDF4F\uDF5A-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDE3F\uDE80-\uDEFF\uDF4B-\uDF4E\uDF88-\uDF8E\uDFA0-\uDFDF\uDFE2\uDFE5-\uDFEF\uDFF2-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFF\uDD09-\uDFFF]|\uD82C[\uDD1F-\uDD4F\uDD53-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDC9C\uDC9F-\uDFFF]|\uD834[\uDC00-\uDD64\uDD6A-\uDD6C\uDD73-\uDD7A\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDE41\uDE45-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85-\uDE9A\uDEA0\uDEB0-\uDFFF]|\uD838[\uDC07\uDC19\uDC1A\uDC22\uDC25\uDC2B-\uDCFF\uDD2D-\uDD2F\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDEBF\uDEFA-\uDFFF]|\uD83A[\uDCC5-\uDCCF\uDCD7-\uDCFF\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDD2F\uDD4A-\uDD4F\uDD6A-\uDD6F\uDD8A-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEDE-\uDEFF]|\uD86D[\uDF35-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDFFF]|\uDB40[\uDC00-\uDCFF\uDDF0-\uDFFF]/g,
        hasOwn = Object.hasOwnProperty,
        of = function (test) {
          if (test == null) return alwaysTrue;
          if (typeof test == "function") return wrapTest(test);
          if (typeof test == "object")
            return Array.isArray(test) ? matchAny(test) : matchesObject(test);
          if (typeof test == "string") return matchesType(test);
          throw Error("Expected function, string, or object as test");
        },
        emptyTuple = [],
        visitContinue = true,
        visitExit = false,
        visitSkip = "skip",
        defaultOptions = {},
        slugger = new (class {
          constructor() {
            this.occurrences;
            this.reset();
          }
          slug(value, maintainCase) {
            for (
              value = maintainCase =
                typeof value != "string"
                  ? ""
                  : (maintainCase === true || (value = value.toLowerCase()),
                    value.replace(slugRemoveRegex, "").replace(/ /g, "-"));
              hasOwn.call(this.occurrences, maintainCase);
            ) {
              this.occurrences[value]++;
              maintainCase = value + "-" + this.occurrences[value];
            }
            this.occurrences[maintainCase] = 0;
            return maintainCase;
          }
          reset() {
            this.occurrences = Object.create(null);
          }
        })();
      return ((exportsObj) =>
        copyModuleProps(
          defineProperty({}, "__esModule", {
            value: true,
          }),
          exportsObj
        ))(moduleExports);
    })();
    globalThis["rehype-slug"] = rehypeSlugModule;
  }).call(globalThis);
  rehypeSlug = globalThis["rehype-slug"];
  (function () {
    var remarkGithubAlertModule = (() => {
      function matchAny(tests) {
        for (var checks = [], index = -1; ++index < tests.length;)
          checks[index] = convertTest(tests[index]);
        return wrapTest(function (...args) {
          for (var checkIndex = -1; ++checkIndex < checks.length;)
            if (checks[checkIndex].apply(this, args)) return true;
          return false;
        });
      }
      function matchesObject(pattern) {
        return wrapTest(function (node) {
          for (var key in pattern) if (node[key] !== pattern[key]) return false;
          return true;
        });
      }
      function matchesType(expectedType) {
        return wrapTest(function (node) {
          return node && node.type === expectedType;
        });
      }
      function wrapTest(check) {
        return function (node, index, parentNode) {
          return !!(
            node !== null &&
            typeof node == "object" &&
            "type" in node &&
            check.call(
              this,
              node,
              typeof index == "number" ? index : undefined,
              parentNode || undefined
            )
          );
        };
      }
      function alwaysTrue() {
        return true;
      }
      function visitParents(tree, test, visitor, reverse) {
        function createVisitor(node, nodeIndex, parents) {
          function visitNode() {
            var result = emptyTuple,
              childResult,
              Z,
              nextParents;
            if ((Z = !test || isMatch(node, nodeIndex, parents[parents.length - 1] || undefined))) {
              Z = visitor(node, parents);
              Z =
                ((result = Array.isArray(Z)
                  ? Z
                  : typeof Z == "number"
                    ? [visitContinue, Z]
                    : Z == null
                      ? emptyTuple
                      : [Z]),
                result[0] === of);
            }
            if (Z) return result;
            if ("children" in node && node.children && node.children && result[0] !== visitSkip)
              for (
                Z = (reverse ? node.children.length : -1) + step,
                  nextParents = parents.concat(node);
                Z > -1 && Z < node.children.length;
              ) {
                let child = node.children[Z];
                childResult = createVisitor(child, Z, nextParents)();
                if (childResult[0] === of) return childResult;
                Z = typeof childResult[1] == "number" ? childResult[1] : Z + step;
              }
            return result;
          }
          var nodeInfo = node && typeof node == "object" ? node : {};
          if (typeof nodeInfo.type == "string") {
            nodeInfo =
              typeof nodeInfo.tagName == "string"
                ? nodeInfo.tagName
                : typeof nodeInfo.name == "string"
                  ? nodeInfo.name
                  : undefined;
            Object.defineProperty(visitNode, "name", {
              value: "node (" + (node.type + (nodeInfo ? "<" + nodeInfo + ">" : "")) + ")",
            });
          }
          return visitNode;
        }
        var resolvedTest;
        if (typeof test == "function" && typeof visitor != "function") {
          reverse = visitor;
          visitor = test;
        } else {
          resolvedTest = test;
        }
        var isMatch = convertTest(resolvedTest),
          step = reverse ? -1 : 1;
        createVisitor(tree, undefined, [])();
      }
      function visit(tree, test, visitor, reverse) {
        var resolvedReverse, resolvedTest, resolvedVisitor;
        if (typeof test == "function" && typeof visitor != "function") {
          resolvedTest = undefined;
          resolvedVisitor = test;
          resolvedReverse = visitor;
        } else {
          resolvedTest = test;
          resolvedVisitor = visitor;
          resolvedReverse = reverse;
        }
        visitParents(
          tree,
          resolvedTest,
          function (node, parents) {
            var index = (parents = parents[parents.length - 1])
              ? parents.children.indexOf(node)
              : undefined;
            return resolvedVisitor(node, index, parents);
          },
          resolvedReverse
        );
      }
      function getAlertIcon(alertType) {
        return {
          type: "emphasis",
          data: {
            hName: "svg",
            hProperties: {
              className: ["octicon"],
              viewBox: "0 0 16 16",
              width: "16",
              height: "16",
              ariaHidden: "true",
            },
          },
          children: [
            {
              type: "emphasis",
              data: {
                hName: "path",
                hProperties: {
                  d: alertIconPaths[alertType] ?? "",
                },
              },
              children: [],
            },
          ],
        };
      }
      var defineProperty = Object.defineProperty,
        getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor,
        getOwnPropertyNames = Object.getOwnPropertyNames,
        hasOwnProp = Object.prototype.hasOwnProperty,
        copyModuleProps = (target, source, exceptKey, desc) => {
          if ((source && typeof source == "object") || typeof source == "function")
            for (let key of getOwnPropertyNames(source)) {
              if (!hasOwnProp.call(target, key) && key !== exceptKey)
                defineProperty(target, key, {
                  get: () => source[key],
                  enumerable: !(desc = getOwnPropertyDescriptor(source, key)) || desc.enumerable,
                });
            }
          return target;
        },
        moduleExports = {};
      ((exportsTarget, exportGetters) => {
        for (var exportKey in exportGetters)
          defineProperty(exportsTarget, exportKey, {
            get: exportGetters[exportKey],
            enumerable: true,
          });
      })(moduleExports, {
        default: () => remarkGithubAlert,
        getAlertIcon: () => getAlertIcon,
        remarkAlert: () => remarkAlert,
      });
      var convertTest = function (test) {
          if (test == null) return alwaysTrue;
          if (typeof test == "function") return wrapTest(test);
          if (typeof test == "object")
            return Array.isArray(test) ? matchAny(test) : matchesObject(test);
          if (typeof test == "string") return matchesType(test);
          throw Error("Expected function, string, or object as test");
        },
        emptyTuple = [],
        visitContinue = true,
        of = false,
        visitSkip = "skip",
        alertRegex = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/i,
        legacyAlertRegex = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)(\/.*)?\]/i,
        remarkAlert =
          ({ legacyTitle = false, tagName = "div" } = {}) =>
          (tree) => {
            visit(tree, "blockquote", (blockquote) => {
              var alertType = "",
                alertTitle = "",
                isFirstParagraph = true,
                mappedChildren = blockquote.children.map((item) => {
                  if (isFirstParagraph && item.type === "paragraph") {
                    var firstText = item.children[0];
                    firstText = firstText.type === "text" ? firstText.value : "";
                    let regex = legacyTitle ? legacyAlertRegex : alertRegex,
                      match = firstText.match(regex);
                    if (
                      match &&
                      ((isFirstParagraph = false),
                      (alertType = match[1].toLocaleLowerCase()),
                      (alertTitle = (legacyTitle && match[2]) || alertType.toLocaleUpperCase()),
                      firstText.includes("\n  ") &&
                        (item.children[0] = {
                          type: "text",
                          value: firstText.replace(regex, "").replace(/^\n+/, ""),
                        }),
                      !firstText.includes("\n  "))
                    ) {
                      let remainingChildren = [];
                      item.children.forEach((item, index) => {
                        if (index != 0) {
                          if (!(index == 1 && item.type === "break")) {
                            remainingChildren.push(item);
                          }
                        }
                      });
                      item.children = [...remainingChildren];
                    }
                  }
                  return item;
                });
              if (alertType) {
                blockquote.data = {
                  hName: tagName,
                  hProperties: {
                    className: ["markdown-alert", `markdown-alert-${alertType}`],
                    dir: "auto",
                  },
                };
                mappedChildren.unshift({
                  type: "paragraph",
                  children: [
                    getAlertIcon(alertType),
                    {
                      type: "text",
                      value: alertTitle.replace(/^\//, ""),
                    },
                  ],
                  data: {
                    hProperties: {
                      className: "markdown-alert-title",
                      dir: "auto",
                    },
                  },
                });
              }
              blockquote.children = [...mappedChildren];
            });
          },
        remarkGithubAlert = remarkAlert,
        alertIconPaths = {
          note: "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z",
          tip: "M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z",
          important:
            "M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm1.75-.25a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h6.5a.25.25 0 0 0 .25-.25v-9.5a.25.25 0 0 0-.25-.25Zm7 2.25v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",
          warning:
            "M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",
          caution:
            "M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z",
        };
      return ((exportsObj) =>
        copyModuleProps(
          defineProperty({}, "__esModule", {
            value: true,
          }),
          exportsObj
        ))(moduleExports);
    })();
    globalThis["remark-github-blockquote-alert"] = remarkGithubAlertModule;
  }).call(globalThis);
  remarkGithubBlockquoteAlert = globalThis["remark-github-blockquote-alert"];
  EMPTY_CSS_VARIABLES = {};
  observableState4 = new ObservableState(EMPTY_CSS_VARIABLES);
  rehypeSlugProcessor = (0, unified.unified)().use(rehypeSlug.default);
  rehypeHeadingSlugBase = () => (tree) => {
    (0, unistUtilVisit.visit)(tree, "element", (node) => {
      if (/^h[1-6]$/.test(node.tagName) && !node.properties?.id) {
        node.properties = {
          ...node.properties,
          dataSlugBase: computeHeadingSlug(node.children),
        };
      }
    });
  };
  headingSlugCache = new CharLruCache(1048576, (value) => value.length);
  markdownSanitizeSchema = {
    ...rehypeSanitize.defaultSchema,
    protocols: {
      ...rehypeSanitize.defaultSchema.protocols,
      href: null,
      src: null,
    },
    tagNames: [...(rehypeSanitize.defaultSchema.tagNames || []), "agent-embed", "plugin-card"],
    attributes: {
      ...rehypeSanitize.defaultSchema.attributes,
      "*": [
        ...(rehypeSanitize.defaultSchema.attributes?.["*"] || []),
        "data-line-start",
        "data-line-end",
        "data-line-number",
        "dataSlugBase",
      ],
      h1: [...(rehypeSanitize.defaultSchema.attributes?.h1 || []), "id"],
      h2: [...(rehypeSanitize.defaultSchema.attributes?.h2 || []), "id"],
      h3: [...(rehypeSanitize.defaultSchema.attributes?.h3 || []), "id"],
      h4: [...(rehypeSanitize.defaultSchema.attributes?.h4 || []), "id"],
      h5: [...(rehypeSanitize.defaultSchema.attributes?.h5 || []), "id"],
      h6: [...(rehypeSanitize.defaultSchema.attributes?.h6 || []), "id"],
      span: [...(rehypeSanitize.defaultSchema.attributes?.span || []), "style"],
      blockquote: [...(rehypeSanitize.defaultSchema.attributes?.blockquote || []), "className"],
      div: [...(rehypeSanitize.defaultSchema.attributes?.div || []), "className"],
      p: [...(rehypeSanitize.defaultSchema.attributes?.p || []), "className"],
      svg: [...(rehypeSanitize.defaultSchema.attributes?.svg || []), "className"],
      code: [["className", /^language-/, "math-inline", "math-display"]],
      "agent-embed": ["src", "width", "height", "style"],
      "plugin-card": ["catalog-id"],
    },
  };
  CSS_COMMENT_REGEX = /\/\*[\s\S]*?(?:\*\/|$)/g;
  cssControlCharRegex = /[\u0000-\u0008\u000b\u000e-\u001f\u007f\ufffd]/;
  CSS_PROPERTY_NAME_REGEX = /^(?:--[a-zA-Z0-9_-]+|-?[a-zA-Z][a-zA-Z0-9-]*)$/;
  BLOCKED_CSS_PROPERTIES = new Set(
    "background-image behavior border-image border-image-source content list-style-image mask mask-box-image mask-box-image-source mask-image -moz-binding offset-path shape-outside -webkit-mask -webkit-mask-box-image -webkit-mask-box-image-source -webkit-mask-image".split(
      " "
    )
  );
  unsafeCssValueRegex =
    /(?:url|image-set|image|src|cross-fade|element|expression)\s*\(|(?:https?|ftp|data|blob|file|javascript|vbscript)\s*:|\/\//i;
  rehypeSanitizeInlineStyles = () => (tree) => {
    (0, unistUtilVisit.visit)(tree, "element", (node) => {
      if (node.properties && "style" in node.properties) {
        var rawStyle = node.properties.style;
        if (typeof rawStyle === "string") {
          if (rawStyle.trim()) {
            var style = [];
            for (let declaration of splitCssDeclarations(rawStyle)) {
              if (!declaration.trim()) continue;
              rawStyle = declaration.includes("\\") || declaration.includes("/*");
              var normalizedDecl = undefined;
              let unescapedStripped = null,
                strippedUnescaped = null;
              if (rawStyle) {
                unescapedStripped = unescapeCssString(declaration.replace(CSS_COMMENT_REGEX, ""));
                normalizedDecl = unescapeCssString(declaration);
                strippedUnescaped = normalizedDecl.replace(CSS_COMMENT_REGEX, "");
                normalizedDecl = normalizedDecl.replace(CSS_COMMENT_REGEX, " ").trim();
                if (
                  !normalizedDecl ||
                  declaration.includes("@") ||
                  normalizedDecl.includes("@") ||
                  unescapedStripped.includes("@") ||
                  normalizedDecl.includes("\\") ||
                  normalizedDecl.includes("*/") ||
                  cssControlCharRegex.test(declaration) ||
                  cssControlCharRegex.test(normalizedDecl) ||
                  cssControlCharRegex.test(unescapedStripped)
                )
                  continue;
              } else {
                normalizedDecl = declaration.trim();
                if (
                  !normalizedDecl ||
                  normalizedDecl.includes("@") ||
                  normalizedDecl.includes("*/") ||
                  cssControlCharRegex.test(normalizedDecl)
                )
                  continue;
              }
              var propValue = normalizedDecl.indexOf(":");
              if (propValue <= 0) continue;
              var propName = normalizedDecl.slice(0, propValue).trim();
              if (!CSS_PROPERTY_NAME_REGEX.test(propName)) continue;
              propName = propName.startsWith("--") ? propName : propName.toLowerCase();
              if (BLOCKED_CSS_PROPERTIES.has(propName)) continue;
              propValue = normalizedDecl
                .slice(propValue + 1)
                .replace(/\s+/g, " ")
                .trim();
              var isInvalidValue;
              if (!(isInvalidValue = !propValue || propValue.includes(";"))) {
                b: {
                  isInvalidValue = null;
                  let parenDepth = 0;
                  for (let index = 0; index < propValue.length; index++) {
                    let ch = propValue[index];
                    if (isInvalidValue !== null) {
                      if (ch === isInvalidValue) isInvalidValue = null;
                    } else if (ch === '"' || ch === "'") isInvalidValue = ch;
                    else if (ch === "(") parenDepth++;
                    else if (ch === ")" && (parenDepth--, parenDepth < 0)) {
                      isInvalidValue = false;
                      break b;
                    }
                  }
                  isInvalidValue = isInvalidValue === null && parenDepth === 0;
                }
                isInvalidValue = !isInvalidValue;
              }
              if (!(
                isInvalidValue ||
                unsafeCssValueRegex.test(normalizedDecl) ||
                (rawStyle &&
                  (unsafeCssValueRegex.test(declaration) ||
                    unsafeCssValueRegex.test(unescapedStripped) ||
                    unsafeCssValueRegex.test(strippedUnescaped)))
              )) {
                style.push(`${propName}: ${propValue}`);
              }
            }
            style = style.length > 0 ? style.join("; ") : undefined;
          } else style = undefined;
        } else style = undefined;
        if (style !== undefined) {
          node.properties.style = style;
        } else {
          delete node.properties.style;
        }
      }
    });
  };
  customEmbedBlockTags = new Set(["agent-embed", "plugin-card"]);
  BLOCK_LEVEL_HTML_TAGS = new Set([
    ...customEmbedBlockTags,
    "address",
    "article",
    "aside",
    "blockquote",
    "dd",
    "details",
    "div",
    "dl",
    "dt",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "header",
    "hgroup",
    "hr",
    "li",
    "main",
    "nav",
    "ol",
    "p",
    "pre",
    "search",
    "section",
    "summary",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "tr",
    "ul",
  ]);
  rehypeHoistCustomEmbeds = () => (tree) => {
    var hasCustomEmbed = false;
    (0, unistUtilVisit.visit)(tree, "element", (node, index, parentNode) => {
      if (
        node.type === "element" &&
        customEmbedBlockTags.has(node.tagName) &&
        parentNode &&
        index !== undefined &&
        ((hasCustomEmbed = true), node.children.length !== 0)
      ) {
        var children = node.children;
        node.children = [];
        node =
          parentNode.type === "root"
            ? wrapInlineRunsInParagraphs(children, BLOCK_LEVEL_HTML_TAGS)
            : children;
        parentNode.children.splice(index + 1, 0, ...node);
        return index + 1;
      }
    });
    if (hasCustomEmbed) {
      (0, unistUtilVisit.visit)(tree, "element", (node, index, parentNode) => {
        if (
          node.type === "element" &&
          node.tagName === "p" &&
          parentNode &&
          index !== undefined &&
          node.children.some(
            (item) => item.type === "element" && customEmbedBlockTags.has(item.tagName)
          )
        ) {
          node = wrapInlineRunsInParagraphs(node.children, customEmbedBlockTags, node.properties);
          parentNode.children.splice(index, 1, ...node);
          return index + node.length;
        }
      });
    }
  };
  PLUGIN_CATALOG_ID_REGEX = /^[\w.@:/ -]{1,256}$/;
  CONTAINER_FENCE_LANGUAGES = new Set(
    "markdown md mdx gfm commonmark carousel text plaintext txt".split(" ")
  );
  rehypeLimitRawHtmlDepth = () => (tree) => {
    var tagStack = [];
    (0, unistUtilVisit.visit)(tree, "raw", (node) => {
      if (typeof node.value === "string") {
        node.value = clampRawHtmlTagDepth(node.value, tagStack);
      }
    });
  };
  rehypeOmitSidecarLinks = () => (tree) => {
    pruneSidecarLinks(tree);
  };
  EMPTY_BLOCK_BY_SLUG_MAP = new Map();
  blockClassName = joinClassNames(...markdownBlockListClassNames);
  AgentEmbedFallback = ({ src: src, displaySrc: displaySrc, openUri: openUri }) => {
    displaySrc = (src ?? displaySrc)?.split("/").pop() || "widget.html";
    return (
      <div
        data-testid="agent-embed-fallback"
        className="my-2 p-3 bg-muted/30 rounded-xl border border-dashed border-border flex items-center justify-between gap-3 text-sm"
      >
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="font-medium text-foreground">{displaySrc}</span>
          <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
            Preview disabled (experiment off)
          </span>
        </div>
        {src && (
          <a
            href={src}
            className="text-link hover:underline font-semibold flex items-center gap-1"
            onClick={(event) => {
              event.preventDefault();
              openUri?.(src);
            }}
          >
            Open Source Code
          </a>
        )}
      </div>
    );
  };
  AgentEmbedView = ({
    src: src,
    width: width,
    style: style,
    cssVariables: cssVariables,
    DynamicUIRenderer: DynamicUIRenderer,
    openUri: openUri,
    onSidecarLinkClick: onSidecarLinkClick,
    onConversationLinkClick: onConversationLinkClick,
  }) => {
    var conversationId = useConversationId(),
      { stepIndex: stepIndex } = useCustomMarkdownContext(),
      { content: content, error: error } = useReadFile(src, conversationId),
      htmlContent = React.useMemo(
        () => (content ? new TextDecoder().decode(content) : null),
        [content]
      ),
      { allowOpenInTab: allowOpenInTab } = React.useContext(OpenInTabContext),
      recordError = useRecordError(),
      { logEvent: logEvent } = useLogEvent(),
      handleMessage = useFeatureManager().get("download") ?? defaultDownloadFeature,
      insertPromptIntoEditor = useInsertPromptIntoEditor(),
      embedInteractionHandler = useEmbedInteractionHandler(
        React.useCallback(
          (interaction_type) => {
            logEvent(analyticsEvents.AGENT_EMBED_INTERACTION, {
              extra: {
                interaction_type: interaction_type,
                convoId: conversationId ?? "",
                stepIndex: String(stepIndex ?? -1),
              },
            });
          },
          [logEvent, conversationId, stepIndex]
        )
      ),
      embedDownloadHandler = useEmbedDownloadHandler({
        downloadBlob: handleMessage.downloadBlob,
        onDownload: React.useCallback(() => {
          logEvent(analyticsEvents.AGENT_EMBED_INTERACTION, {
            extra: {
              interaction_type: "download",
              convoId: conversationId ?? "",
              stepIndex: String(stepIndex ?? -1),
            },
          });
        }, [logEvent, conversationId, stepIndex]),
        onError: React.useCallback(
          (downloadError) => {
            recordError(uiErrorIds.ARTIFACT_DOWNLOAD_FAILED, downloadError);
          },
          [recordError]
        ),
      });
    handleMessage = React.useCallback(
      (message) => {
        if (
          message &&
          typeof message === "object" &&
          !embedInteractionHandler(message) &&
          !embedDownloadHandler(message)
        )
          if (message.type === "PROMPT") {
            if (
              (message =
                "prompt" in message && typeof message.prompt === "string" ? message.prompt : "")
            ) {
              logEvent(analyticsEvents.AGENT_EMBED_INTERACTION, {
                extra: {
                  interaction_type: "prompt",
                },
              });
              insertPromptIntoEditor(message);
            }
          } else if (message.type === "OPEN_SIDECAR") {
            if (message.target) onSidecarLinkClick?.(String(message.target));
          } else if (
            message.type === "OPEN_CONVERSATION" &&
            typeof message.target === "string" &&
            message.target
          )
            onConversationLinkClick?.(message.target, {
              childOnly: true,
            });
      },
      [
        embedInteractionHandler,
        embedDownloadHandler,
        logEvent,
        insertPromptIntoEditor,
        onSidecarLinkClick,
        onConversationLinkClick,
      ]
    );
    React.useEffect(() => {
      if (error) {
        recordError(uiErrorIds.AGENT_EMBED_FETCH_FAILED, Error(error));
      }
    }, [error, recordError]);
    if (error)
      return (
        <div className="p-2 border border-red-500 text-red-500 rounded text-base">
          {"Invalid embed: "}
          {src}
          {" ("}
          {error})
        </div>
      );
    if (htmlContent === null)
      return (
        <div
          className="flex items-center justify-center"
          style={{
            width: width || "100%",
            height: "200px",
            ...style,
          }}
        >
          <LoadingSpinner />
        </div>
      );
    allowOpenInTab = allowOpenInTab && openUri && (
      <Button
        type="button"
        variant="secondary"
        size="icon-lg"
        aria-label="Open in tab"
        tooltip="Open in tab"
        data-testid="agent-embed-open-button"
        onClick={() => openUri(src)}
        className="absolute top-2 right-2 shadow-sm can-hover:opacity-0 group-hover/embed:opacity-100 focus-visible:opacity-100 transition-opacity"
      >
        <SymbolIcon name="open_in_full" size={14} />
      </Button>
    );
    return isCosCanvasPath(src) ? (
      <div
        data-testid="agent-embed"
        style={{
          width: width || "100%",
          height: "auto",
          ...style,
        }}
      >
        <CosCanvasBanner sourceUri={src} />
        <div className="group/embed relative">
          <HtmlSandboxFrame
            htmlContent={htmlContent}
            title="Chief of Staff canvas"
            cssVariables={cssVariables}
            height="500px"
            scriptFree
            dataTestId="cos-canvas-iframe"
          />
          {allowOpenInTab}
        </div>
      </div>
    ) : (
      <div
        data-testid="agent-embed"
        className="group/embed relative"
        style={{
          width: width || "100%",
          height: "auto",
          ...style,
        }}
      >
        {DynamicUIRenderer ? (
          React.createElement(DynamicUIRenderer, {
            html: htmlContent,
            cssVariables: cssVariables ?? EMPTY_CSS_VARIABLES,
            maxHeight: 800,
          })
        ) : (
          <HtmlSandboxFrame
            htmlContent={htmlContent}
            title="Inline Widget"
            cssVariables={cssVariables}
            autoResize
            autoResizeMaxHeight={800}
            onMessage={handleMessage}
            allowTailwind
            enableDownloadBridge
            dataTestId="agent-embed-iframe"
          />
        )}
        {allowOpenInTab}
      </div>
    );
  };
  AgentEmbed = (props) => {
    var context = React.useContext(AgentServiceContext),
      isMendelExperimentEnabled = useIsMendelExperimentEnabled("jetski-generative-ui"),
      [flagsLoaded, setFlagsLoaded] = React.useState(false),
      { logEvent: logEvent } = useLogEvent();
    React.useEffect(() => {
      if (context?.getMendelFlags) {
        context
          .getMendelFlags()
          .then(() => {
            setFlagsLoaded(true);
          })
          .catch(() => {
            setFlagsLoaded(true);
          });
      } else {
        setFlagsLoaded(true);
      }
    }, [context]);
    React.useEffect(() => {
      if (flagsLoaded) {
        logEvent(analyticsEvents.AGENT_EMBED_LOAD, {
          extra: {
            generative_ui_enabled: String(isMendelExperimentEnabled),
            render_mode: isMendelExperimentEnabled ? "inline" : "fallback",
          },
        });
      }
    }, [flagsLoaded, isMendelExperimentEnabled, logEvent]);
    if (!flagsLoaded)
      return (
        <div
          className="flex items-center justify-center my-2"
          style={{
            width: props.width || "100%",
            height: "200px",
            ...props.style,
          }}
        >
          <LoadingSpinner />
        </div>
      );
    var src = props.src ? normalizeLocalFileUri2(props.src) : undefined;
    return isMendelExperimentEnabled || (src && isCosCanvasPath(src)) ? (
      src &&
      (isCosCanvasPath(src) || (isMendelExperimentEnabled && /\.html?$/i.test(src))) &&
      context ? (
        <AgentEmbedView {...props} src={src} />
      ) : (
        <div className="p-2 border border-red-500 text-red-500 rounded text-base">
          {"Invalid embed: "}
          {props.src}
        </div>
      )
    ) : (
      <AgentEmbedFallback src={src} displaySrc={props.src} openUri={props.openUri} />
    );
  };
  MarkdownRenderContext = React.createContext(null);
  InteractiveHtmlBlock = ({
    codeContent: codeContent,
    DynamicUIRenderer: DynamicUIRenderer,
    cssVariablesProvider: cssVariablesProvider,
  }) => {
    cssVariablesProvider = useStoreState(cssVariablesProvider || observableState4);
    return (
      <div className="flex flex-col">
        {React.createElement(DynamicUIRenderer, {
          html: codeContent,
          cssVariables: cssVariablesProvider,
        })}
      </div>
    );
  };
  baseRemarkPlugins = [
    remarkGfm.default,
    function () {
      var data;
      ((data = this.data()).micromarkExtensions ?? (data.micromarkExtensions = [])).push({
        text: {
          [42]: cjkFriendlyAttention,
          [95]: cjkFriendlyAttention,
          [126]: cjkFriendlyStrikethrough,
        },
      });
      return (tree) => {
        fixCjkAutolinkBoundaries(tree, this);
      };
    },
    remarkGithubBlockquoteAlert.remarkAlert,
  ];
  rawHtmlRehypeProcessor = (0, unified.unified)()
    .use(rehypeLimitRawHtmlDepth)
    .use(rehypeRaw.default)
    .use(rehypeSanitize.default, markdownSanitizeSchema)
    .use(rehypeHoistCustomEmbeds);
  runRawHtmlPipeline = (tree) => rawHtmlRehypeProcessor.runSync(tree);
  AGENT_EMBED_TAG_REGEX = /<agent-embed(?=[\s/>])/i;
  mdastParser = createMdastParser(baseRemarkPlugins);
  MarkdownCarouselCodeBlock = ({ content: content }) => {
    var {
        claimStaggerDelays: claimStaggerDelays,
        animate: animate,
        transformUrl: transformUrl,
        remarkPlugins: remarkPlugins,
        ...markdownContext
      } = useCustomMarkdownContext(),
      extractSlideMedia = useMarkdownMediaExtractor();
    return (
      <MarkdownCarousel
        {...markdownContext}
        content={content}
        CustomMarkdown={CustomMarkdown}
        extractSlideMedia={extractSlideMedia}
      />
    );
  };
  MarkdownImagesCodeBlock = ({ content: content }) => {
    var {
        claimStaggerDelays: claimStaggerDelays,
        animate: animate,
        transformUrl: transformUrl,
        remarkPlugins: remarkPlugins,
        ...markdownContext
      } = useCustomMarkdownContext(),
      markdownMediaExtractor = useMarkdownMediaExtractor(),
      { images: images, rest: rest } = React.useMemo(() => {
        var images = [],
          rest = [];
        for (let block of content.split(/\n\s*\n/)) {
          let mediaItems = markdownMediaExtractor(block);
          if (mediaItems.length > 0 && mediaItems.every((item) => item.mediaType === "image")) {
            images.push(...mediaItems);
          } else {
            if (block.trim()) {
              rest.push(block);
            }
          }
        }
        return {
          images: images,
          rest: rest,
        };
      }, [content, markdownMediaExtractor]);
    return (
      <>
        <ImageStrip images={images} artifactsDir={markdownContext.artifactsDir} />
        {rest.length > 0 && (
          <CustomMarkdown
            {...markdownContext}
            className="font-sans whitespace-normal"
            markdown={rest.join("\n\n")}
          />
        )}
      </>
    );
  };
  MarkdownLink2 = ({ href: href, children: children, ...restProps }) => {
    var {
        openUri: openUri,
        artifactsDir: artifactsDir,
        getUrlIcon: getUrlIcon,
        chatPills: chatPills,
        onSidecarLinkClick: onSidecarLinkClick,
        resolveSidecarLink: resolveSidecarLink,
        onSidecarLinkRendered: onSidecarLinkRendered,
        onConversationLinkClick: onConversationLinkClick,
        onCustomizationLinkClick: onCustomizationLinkClick,
        openUrlInPreview: openUrlInPreview,
        ConversationPill: ConversationPill,
        customUrlSchemes: customUrlSchemes,
      } = useCustomMarkdownContext(),
      context = React.useContext(RevealHeadingContext);
    return href ? (
      <MarkdownLink
        href={href}
        revealHeading={context ?? undefined}
        openUri={openUri}
        artifactsDir={artifactsDir}
        getUrlIcon={getUrlIcon}
        chatPills={chatPills}
        onSidecarLinkClick={onSidecarLinkClick}
        resolveSidecarLink={resolveSidecarLink}
        onSidecarLinkRendered={onSidecarLinkRendered}
        onConversationLinkClick={onConversationLinkClick}
        onCustomizationLinkClick={onCustomizationLinkClick}
        openUrlInPreview={openUrlInPreview}
        ConversationPill={ConversationPill}
        customUrlSchemes={customUrlSchemes}
        {...restProps}
      >
        {children}
      </MarkdownLink>
    ) : (
      <a {...restProps}>{children}</a>
    );
  };
  MEDIA_FILE_EXTENSION_REGEX = /\.(png|jpe?g|gif|webp|bmp|svg|mp4|webm|mov)$/i;
  MarkdownTableCellContent = ({ children: children }) => (
    <div dir="auto" className="inline-block">
      {children}
    </div>
  );
  createHeaderComponent = (tagName) => {
    var headerComponent = ({ node: node, ...restProps }) => {
      var { animate: animate, claimStaggerDelays: claimStaggerDelays } = useCustomMarkdownContext();
      return React.createElement(
        tagName,
        {
          dir: "auto",
          ...restProps,
          className: joinClassNames(restProps.className),
        },
        <StaggeredParagraphs
          animate={animate}
          paragraphs={React.Children.toArray(restProps.children)}
          claimStaggerDelays={claimStaggerDelays}
        />
      );
    };
    headerComponent.displayName = `HeaderComponent(${tagName})`;
    return headerComponent;
  };
  useMarkdownStaggerStyle = () => {
    var { animate: animate, claimStaggerDelays: claimStaggerDelays } = useCustomMarkdownContext();
    return useStaggerFadeInStyle(animate, claimStaggerDelays);
  };
  components = {
    code: ({ children: children, className: className, node: LatexFeature, ...restProps }) => {
      var {
          claimStaggerDelays: claimStaggerDelays,
          animate: animate,
          getHtmlAttributes: getHtmlAttributes,
          transformUrl: transformUrl,
          remarkPlugins: remarkPlugins,
          ...markdownContext
        } = useCustomMarkdownContext(),
        tokenizationService = markdownContext.tokenizationService,
        MermaidDiagram = markdownContext.MermaidDiagram;
      LatexFeature = markdownContext.latexFeature;
      var lexicalEditor = markdownContext.lexicalEditor,
        insertCodeInTerminal = markdownContext.insertCodeInTerminal,
        DynamicUIRenderer = markdownContext.DynamicUIRenderer,
        cssVariablesProvider = markdownContext.cssVariablesProvider,
        codeBlockStringPreprocessor = useFeatureManager().get("codeBlockStringPreprocessor"),
        [previewMode, setPreviewMode] = React.useState("preview");
      if (typeof children === "string") {
        var languageInfo = extractLanguageFromClassName(className || ""),
          isMarkdown = isMarkdownLanguage(languageInfo);
        children = codeBlockStringPreprocessor ? codeBlockStringPreprocessor(children) : children;
        return languageInfo || children.includes("\n") ? (
          languageInfo === "mermaid" && MermaidDiagram ? (
            React.createElement(MermaidDiagram, {
              code: children,
              theme: tokenizationService.mermaidTheme,
              ...restProps,
            })
          ) : languageInfo === "math" && LatexFeature ? (
            ((className = className?.includes("math-inline")),
            (<LatexFeature.renderer math={children} displayMode={!className} />))
          ) : languageInfo === "carousel" ? (
            <MarkdownCarouselCodeBlock content={children} />
          ) : languageInfo === "images" ? (
            <MarkdownImagesCodeBlock content={children} />
          ) : languageInfo === "interactive-html" && DynamicUIRenderer ? (
            <InteractiveHtmlBlock
              codeContent={children}
              DynamicUIRenderer={DynamicUIRenderer}
              cssVariablesProvider={cssVariablesProvider}
            />
          ) : languageInfo.startsWith("diff:") ? (
            <div
              dir="ltr"
              className="relative whitespace-pre-wrap word-break-all p-3 my-2 rounded-lg bg-muted"
              {...restProps}
            >
              <MarkdownDiffBlock
                diffContent={children}
                languageInfo={languageInfo}
                tokenizationService={tokenizationService}
              />
            </div>
          ) : (
            <div
              dir="ltr"
              className="relative whitespace-pre-wrap word-break-all my-2 rounded-xl bg-muted border"
              {...restProps}
            >
              <CodeBlockHeader
                language={languageInfo}
                codeSnippet={children}
                lexicalEditor={lexicalEditor}
                insertCodeInTerminal={insertCodeInTerminal}
                previewMode={isMarkdown ? previewMode : undefined}
                onPreviewModeChange={isMarkdown ? setPreviewMode : undefined}
              />
              <div className="p-3">
                {isMarkdown && previewMode === "preview" ? (
                  <div
                    className={joinClassNames(
                      "bleed-contain",
                      "font-sans whitespace-normal break-normal w-full text-foreground"
                    )}
                    data-testid="markdown-code-block-preview"
                  >
                    <CustomMarkdown
                      {...markdownContext}
                      markdown={children}
                      parseFrontmatter
                      disableHeadingSlugs
                    />
                  </div>
                ) : (
                  <CodeBlock
                    tokenizationService={tokenizationService}
                    languageId={languageInfo || "plaintext"}
                    code={children}
                  />
                )}
              </div>
            </div>
          )
        ) : (
          <PreWrapCode {...restProps} value={children} />
        );
      }
    },
    pre: ({ node: node, ...restProps }) => {
      node = useMarkdownStaggerStyle();
      return (
        <pre
          dir="ltr"
          {...restProps}
          style={{
            ...restProps.style,
            ...node,
          }}
        />
      );
    },
    a: MarkdownLink2,
    li: (props) => {
      var { animate: animate, claimStaggerDelays: claimStaggerDelays } = useCustomMarkdownContext();
      return (
        <MarkdownListItem {...props} animate={animate} claimStaggerDelays={claimStaggerDelays} />
      );
    },
    input: (props) =>
      props.type === "checkbox" ? (
        <TaskListCheckboxIcon
          status={props.checked ? "checked" : "unchecked"}
          className={joinClassNames("align-text-bottom", "me-1")}
        />
      ) : (
        <input {...props} />
      ),
    img: ({ src: src, alt: alt, width: width, height: height }) => {
      var {
          openUri: openUri,
          resolveArtifactUrl: resolveArtifactUrl,
          disableImages: disableImages,
          allowlistedUrls: allowlistedUrls,
          artifactsDir: artifactsDir,
          baseDirUri: baseDirUri,
          customUrlSchemes: customUrlSchemes,
          lsIsWindows: lsIsWindows,
        } = useCustomMarkdownContext(),
        resolvedMedia = useMarkdownImageEnv({
          disableImages: disableImages,
          allowlistedUrls: allowlistedUrls,
          resolveArtifactUrl: resolveArtifactUrl,
          baseDirUri: baseDirUri,
          artifactsDir: artifactsDir,
          customUrlSchemes: customUrlSchemes,
          lsIsWindows: lsIsWindows,
        });
      resolvedMedia = resolveMarkdownMedia(
        {
          src: src,
          width: width,
          height: height,
        },
        resolvedMedia
      );
      var getUnavailableFallback = () => {
        a: {
          var fallbackLink = {
            productSchemes: customUrlSchemes,
            lsIsWindows: lsIsWindows,
          };
          if (
            src &&
            classifyLinkTarget(src, fallbackLink) === "file" &&
            ((fallbackLink = src.split(/[?#]/)[0]), MEDIA_FILE_EXTENSION_REGEX.test(fallbackLink))
          ) {
            fallbackLink = fallbackLink.split(/[\\/]/).pop() ?? "";
            fallbackLink = {
              href: src,
              text: alt?.trim() || fallbackLink || src,
            };
            break a;
          }
          fallbackLink = undefined;
        }
        return fallbackLink ? (
          <MarkdownLink2 href={fallbackLink.href}>{fallbackLink.text}</MarkdownLink2>
        ) : undefined;
      };
      switch (resolvedMedia.kind) {
        case "icon":
          return resolvedMedia.iconName ? (
            <SymbolIcon
              name={resolvedMedia.iconName}
              size={14}
              aria-label={alt || undefined}
              className="inline-block align-middle -translate-y-px text-foreground"
            />
          ) : null;
        case "unavailable":
          return getUnavailableFallback() ?? <span className="text-base">Preview unavailable</span>;
        case "blocked":
          return <BlockedImageFallback src={src} alt={alt} />;
        case "readFile":
          return (
            <MarkdownBlobMedia
              unavailableFallback={getUnavailableFallback()}
              src={resolvedMedia.src}
              mediaType={resolvedMedia.mediaType}
              alt={alt}
              artifactsDir={artifactsDir}
              openUri={openUri}
              width={width}
              height={height}
            />
          );
        case "direct":
          return (
            <MarkdownMediaRenderer
              mediaType={resolvedMedia.mediaType}
              src={resolvedMedia.src}
              alt={alt}
              originalFilePath={resolvedMedia.originalFilePath}
              openUri={openUri}
              width={width}
              height={height}
            />
          );
        case "spinner":
          return (
            <div className="px-4 py-2">
              <LoadingSpinner size={16} />
            </div>
          );
      }
    },
    table: (props) => {
      var staggerStyle = useMarkdownStaggerStyle();
      return <MarkdownTable {...props} staggerStyle={staggerStyle} />;
    },
    tr: ({ node: node, ...restProps }) => (
      <tr {...restProps} className={joinClassNames(restProps.className)}>
        {restProps.children}
      </tr>
    ),
    th: ({ node: node, style: style, ...restProps }) => (
      <th
        {...restProps}
        style={normalizeTableCellTextAlign(style)}
        className={joinClassNames(
          "bg-secondary px-3 py-2 text-start font-medium leading-snug",
          "border-t border-b-0 border-s border-e-0 first:border-s-0",
          restProps.className
        )}
      >
        <MarkdownTableCellContent>{restProps.children}</MarkdownTableCellContent>
      </th>
    ),
    td: ({ node: node, style: style, ...restProps }) => (
      <td
        {...restProps}
        style={normalizeTableCellTextAlign(style)}
        className={joinClassNames(
          "px-3 py-2 text-start leading-snug",
          "border-t border-b-0 border-s border-e-0 first:border-s-0",
          restProps.className
        )}
      >
        <MarkdownTableCellContent>{restProps.children}</MarkdownTableCellContent>
      </td>
    ),
    blockquote: ({ node: node, ...restProps }) => {
      node = useMarkdownStaggerStyle();
      return restProps.className?.includes("markdown-alert") ? (
        <blockquote
          {...restProps}
          style={{
            ...restProps.style,
            ...node,
          }}
        />
      ) : (
        <blockquote
          {...restProps}
          className={joinClassNames(
            "relative my-2 ps-4 before:absolute before:inset-y-0 before:start-0 before:w-1 before:rounded-full before:bg-border",
            restProps.className
          )}
          style={{
            ...restProps.style,
            ...node,
          }}
        />
      );
    },
    p: ({ node: node, ...restProps }) => {
      var { animate: animate, claimStaggerDelays: claimStaggerDelays } = useCustomMarkdownContext();
      return (
        <p dir="auto" {...restProps} className={joinClassNames(restProps.className)}>
          <StaggeredParagraphs
            animate={animate}
            paragraphs={React.Children.toArray(restProps.children)}
            claimStaggerDelays={claimStaggerDelays}
          />
        </p>
      );
    },
    h1: createHeaderComponent("h1"),
    h2: createHeaderComponent("h2"),
    h3: createHeaderComponent("h3"),
    h4: createHeaderComponent("h4"),
    h5: createHeaderComponent("h5"),
    h6: createHeaderComponent("h6"),
    hr: () => {
      var markdownStaggerStyle = useMarkdownStaggerStyle();
      return (
        <hr
          style={{
            width: "100%",
            height: "1px",
            border: "none",
            backgroundColor: "var(--border)",
            ...markdownStaggerStyle,
          }}
        />
      );
    },
    "agent-embed": (props) => {
      var {
          DynamicUIRenderer: DynamicUIRenderer,
          openUri: openUri,
          cssVariablesProvider: cssVariablesProvider,
          onSidecarLinkClick: onSidecarLinkClick,
          onConversationLinkClick: onConversationLinkClick,
        } = useCustomMarkdownContext(),
        cssVariables = useStoreState(cssVariablesProvider || observableState4);
      return (
        <AgentEmbed
          cssVariables={cssVariables}
          DynamicUIRenderer={DynamicUIRenderer}
          openUri={openUri}
          onSidecarLinkClick={onSidecarLinkClick}
          onConversationLinkClick={onConversationLinkClick}
          {...props}
        />
      );
    },
    ["plugin-card"]: (key) => {
      var {
        PluginCardRenderer: PluginCardRenderer,
        cascadeId: cascadeId,
        stepIndex: stepIndex,
      } = useCustomMarkdownContext();
      key = key["catalog-id"];
      key = typeof key === "string" ? key.trim() : "";
      return PLUGIN_CATALOG_ID_REGEX.test(key) ? (
        PluginCardRenderer ? (
          React.createElement(PluginCardRenderer, {
            key: key,
            catalogId: key,
            cascadeId: cascadeId,
            stepIndex: stepIndex,
          })
        ) : (
          <span data-testid="plugin-card-fallback">
            {"Suggested plugin:"}{" "}
            <MarkdownLink2 href={`customization://${key}`}>
              <code>{key}</code>
            </MarkdownLink2>
          </span>
        )
      ) : null;
    },
  };
  MemoizedMarkdownBlock2 = React.memo(function ({
    text: text,
    remarkPlugins: remarkPlugins,
    rehypePlugins: rehypePlugins,
    rehypePluginsWithoutHtml: rehypePluginsWithoutHtml,
    urlTransform: urlTransform,
  }) {
    return (
      <ReactMarkdown.default
        remarkPlugins={remarkPlugins}
        rehypePlugins={text.includes("<") ? rehypePlugins : rehypePluginsWithoutHtml}
        urlTransform={urlTransform}
        components={components}
      >
        {text}
      </ReactMarkdown.default>
    );
  });
  EMPTY_HEADING_SLUGS = [];
  MemoizedMarkdownBlock = React.memo(
    function ({
      text: text,
      startLine: startLine,
      headingSlugs: headingSlugs,
      disableHeadingSlugs: disableHeadingSlugs,
      getHtmlAttributes: getHtmlAttributes,
      omitSidecarLinks: omitSidecarLinks,
      remarkPlugins: remarkPlugins,
      urlTransform: urlTransform,
    }) {
      var rawHtml = hasRawHtmlOrFootnoteSyntax(text),
        rehypePlugins = React.useMemo(
          () =>
            buildRehypePlugins({
              headingIds: disableHeadingSlugs ? null : createHeadingIdsRehypePlugin(headingSlugs),
              getHtmlAttributes:
                getHtmlAttributes && offsetGetHtmlAttributes(getHtmlAttributes, startLine),
              rawHtml: rawHtml,
              omitSidecarLinks: omitSidecarLinks,
            }),
          [
            disableHeadingSlugs,
            headingSlugs,
            getHtmlAttributes,
            startLine,
            rawHtml,
            omitSidecarLinks,
          ]
        );
      return (
        <ReactMarkdown.default
          remarkPlugins={remarkPlugins}
          rehypePlugins={rehypePlugins}
          urlTransform={urlTransform}
          components={components}
        >
          {text}
        </ReactMarkdown.default>
      );
    },
    (prevProps, nextProps) =>
      prevProps.text === nextProps.text &&
      prevProps.startLine === nextProps.startLine &&
      prevProps.disableHeadingSlugs === nextProps.disableHeadingSlugs &&
      prevProps.getHtmlAttributes === nextProps.getHtmlAttributes &&
      prevProps.omitSidecarLinks === nextProps.omitSidecarLinks &&
      prevProps.remarkPlugins === nextProps.remarkPlugins &&
      prevProps.urlTransform === nextProps.urlTransform &&
      areHeadingSlugsEqual(prevProps.headingSlugs, nextProps.headingSlugs)
  );
  CustomMarkdown = React.memo(
    ({
      markdown: markdown,
      MermaidDiagram: MermaidDiagram,
      PluginCardRenderer: PluginCardRenderer,
      cascadeId: cascadeId,
      stepIndex: stepIndex,
      latexFeature: latexFeature,
      tokenizationService: tokenizationService,
      openUri: openUri,
      artifactsDir: artifactsDir,
      getHtmlAttributes: getHtmlAttributes2,
      resolveArtifactUrl: resolveArtifactUrl,
      animate: animate,
      className: className,
      disableImages: disableImages,
      allowlistedUrls: allowlistedUrls,
      lexicalEditor: lexicalEditor,
      insertCodeInTerminal: insertCodeInTerminal,
      DynamicUIRenderer: DynamicUIRenderer,
      cssVariablesProvider: cssVariablesProvider,
      customUrlSchemes: customUrlSchemes,
      getUrlIcon: getUrlIcon,
      chatPills: chatPills,
      onSidecarLinkClick: onSidecarLinkClick,
      resolveSidecarLink: resolveSidecarLink,
      onSidecarLinkRendered: onSidecarLinkRendered,
      omitSidecarLinks: omitSidecarLinks,
      onConversationLinkClick: onConversationLinkClick,
      ConversationPill: ConversationPill,
      onCustomizationLinkClick: onCustomizationLinkClick,
      openUrlInPreview: openUrlInPreview,
      parseFrontmatter: parseFrontmatter,
      disableHeadingSlugs: disableHeadingSlugs,
      baseDirUri: baseDirUri,
      lsIsWindows: lsIsWindows,
      virtualize = false,
    }) => {
      var renderedMarkdown = useFeatureManager(),
        markdownTextToLink = renderedMarkdown.get("conversationView")?.markdownTextToLink;
      renderedMarkdown =
        renderedMarkdown.get("markdownConfiguration")?.virtualizeLongDocuments === true;
      var urlTransform = React.useMemo(
          () =>
            customUrlSchemes || baseDirUri || lsIsWindows !== undefined
              ? createMarkdownUrlTransform(customUrlSchemes, baseDirUri, lsIsWindows)
              : defaultMarkdownUrlTransform,
          [customUrlSchemes, baseDirUri, lsIsWindows]
        ),
        frontmatter = React.useMemo(
          () => (parseFrontmatter ? parseYamlFrontmatter(markdown) : null),
          [parseFrontmatter, markdown]
        ),
        lineCount = frontmatter?.lineCount ?? 0,
        getHtmlAttributes = React.useMemo(
          () =>
            getHtmlAttributes2 ? offsetGetHtmlAttributes(getHtmlAttributes2, lineCount) : undefined,
          [getHtmlAttributes2, lineCount]
        ),
        processedMarkdown = React.useMemo(() => {
          var normalizedMarkdown = wrapMarkdownLinkSpaces(
            widenNestedCodeFences(frontmatter ? frontmatter.body : markdown)
          );
          return latexFeature ? preprocessMarkdownMath(normalizedMarkdown) : normalizedMarkdown;
        }, [markdown, frontmatter, latexFeature]),
        remarkPlugins = React.useMemo(
          () => [
            ...baseRemarkPlugins,
            ...(latexFeature?.remarkPlugins ?? []),
            ...(latexFeature ? [remarkRestoreEscapedDollars, remarkNormalizeDisplayMath] : []),
            ...(markdownTextToLink?.remarkPlugins ?? []),
          ],
          [latexFeature, markdownTextToLink]
        ),
        canSplitBlocks = !getHtmlAttributes,
        shouldVirtualize = virtualize && renderedMarkdown,
        splitBlocks = React.useMemo(
          () =>
            canSplitBlocks || shouldVirtualize ? splitMarkdownIntoBlocks(processedMarkdown) : null,
          [canSplitBlocks, shouldVirtualize, processedMarkdown]
        ),
        [virtualizationState, setVirtualizationState] = React.useState(() =>
          shouldVirtualize && splitBlocks !== null && splitBlocks.length >= 100
            ? {
                fromWhole: false,
              }
            : null
        ),
        isVirtualized =
          shouldVirtualize &&
          splitBlocks !== null &&
          splitBlocks.length >= (virtualizationState ? 50 : 100);
      if (isVirtualized !== (virtualizationState !== null)) {
        setVirtualizationState(
          isVirtualized
            ? {
                fromWhole: splitBlocks !== null && splitBlocks.length <= 200,
              }
            : null
        );
      }
      var fromWhole = virtualizationState?.fromWhole ?? false,
        blocks = React.useMemo(
          () =>
            isVirtualized && splitBlocks
              ? splitBlocks.map((item) => {
                  var source = restoreDollarPlaceholder(item.source);
                  return source === item.source
                    ? item
                    : {
                        ...item,
                        source: source,
                      };
                })
              : null,
          [isVirtualized, splitBlocks]
        ),
        unvirtualizedBlocks = canSplitBlocks && !blocks ? splitBlocks : null,
        blockHeadingSlugs = React.useMemo(
          () =>
            blocks && !disableHeadingSlugs
              ? computeBlockHeadingSlugs(blocks, latexFeature?.remarkPlugins)
              : null,
          [blocks, disableHeadingSlugs, latexFeature]
        ),
        rehypePlugins = React.useMemo(
          () =>
            buildRehypePlugins({
              headingIds: disableHeadingSlugs
                ? null
                : getHtmlAttributes
                  ? rehypeSlug.default
                  : rehypeHeadingSlugBase,
              getHtmlAttributes: getHtmlAttributes,
              rawHtml: true,
              omitSidecarLinks: omitSidecarLinks,
            }),
          [disableHeadingSlugs, getHtmlAttributes, omitSidecarLinks]
        ),
        rehypePluginsWithoutHtml = React.useMemo(
          () =>
            buildRehypePlugins({
              headingIds: disableHeadingSlugs ? null : rehypeHeadingSlugBase,
              rawHtml: false,
              omitSidecarLinks: omitSidecarLinks,
            }),
          [disableHeadingSlugs, omitSidecarLinks]
        ),
        [staggerSchedulerState] = React.useState(createStaggerSchedulerState),
        claimStaggerDelays = React.useCallback(
          (va) => allocateStaggerDelays(staggerSchedulerState, va),
          [staggerSchedulerState]
        );
      virtualize = React.useMemo(
        () => ({
          MermaidDiagram: MermaidDiagram,
          PluginCardRenderer: PluginCardRenderer,
          cascadeId: cascadeId,
          stepIndex: stepIndex,
          latexFeature: latexFeature,
          tokenizationService: tokenizationService,
          openUri: openUri,
          artifactsDir: artifactsDir,
          getHtmlAttributes: getHtmlAttributes,
          resolveArtifactUrl: resolveArtifactUrl,
          animate: animate,
          claimStaggerDelays: claimStaggerDelays,
          disableImages: disableImages,
          allowlistedUrls: allowlistedUrls,
          lexicalEditor: lexicalEditor,
          insertCodeInTerminal: insertCodeInTerminal,
          DynamicUIRenderer: DynamicUIRenderer,
          cssVariablesProvider: cssVariablesProvider,
          customUrlSchemes: customUrlSchemes,
          getUrlIcon: getUrlIcon,
          chatPills: chatPills,
          onSidecarLinkClick: onSidecarLinkClick,
          resolveSidecarLink: resolveSidecarLink,
          onSidecarLinkRendered: onSidecarLinkRendered,
          omitSidecarLinks: omitSidecarLinks,
          onConversationLinkClick: onConversationLinkClick,
          ConversationPill: ConversationPill,
          onCustomizationLinkClick: onCustomizationLinkClick,
          openUrlInPreview: openUrlInPreview,
          baseDirUri: baseDirUri,
          lsIsWindows: lsIsWindows,
          transformUrl: urlTransform,
          remarkPlugins: remarkPlugins,
        }),
        [
          MermaidDiagram,
          PluginCardRenderer,
          cascadeId,
          stepIndex,
          latexFeature,
          tokenizationService,
          openUri,
          artifactsDir,
          getHtmlAttributes,
          resolveArtifactUrl,
          animate,
          claimStaggerDelays,
          disableImages,
          allowlistedUrls,
          lexicalEditor,
          insertCodeInTerminal,
          DynamicUIRenderer,
          cssVariablesProvider,
          customUrlSchemes,
          getUrlIcon,
          chatPills,
          onSidecarLinkClick,
          resolveSidecarLink,
          onSidecarLinkRendered,
          omitSidecarLinks,
          onConversationLinkClick,
          ConversationPill,
          onCustomizationLinkClick,
          openUrlInPreview,
          baseDirUri,
          lsIsWindows,
          urlTransform,
          remarkPlugins,
        ]
      );
      var renderBlock = React.useCallback(
          (blockIndex) => {
            var block = blocks?.[blockIndex];
            return block ? (
              <MemoizedMarkdownBlock
                text={block.text}
                startLine={block.startLine}
                headingSlugs={blockHeadingSlugs?.slugsByBlock[blockIndex] ?? EMPTY_HEADING_SLUGS}
                disableHeadingSlugs={disableHeadingSlugs === true}
                getHtmlAttributes={getHtmlAttributes}
                omitSidecarLinks={omitSidecarLinks}
                remarkPlugins={remarkPlugins}
                urlTransform={urlTransform}
              />
            ) : null;
          },
          [
            blocks,
            blockHeadingSlugs,
            disableHeadingSlugs,
            getHtmlAttributes,
            omitSidecarLinks,
            remarkPlugins,
            urlTransform,
          ]
        ),
        lineSpan = React.useMemo(() => {
          if (blocks && getHtmlAttributes) {
            var lastBlock = blocks[blocks.length - 1];
            return {
              start: blocks[0].startLine + 1 + lineCount,
              end: lastBlock.startLine + lastBlock.source.split("\n").length + lineCount,
            };
          }
        }, [blocks, getHtmlAttributes, lineCount]);
      renderedMarkdown = React.useMemo(
        () =>
          blocks ? (
            <CommentPinnedMarkdownBlocks
              frontmatterLineCount={lineCount}
              blocks={blocks}
              renderBlock={renderBlock}
              blockBySlug={blockHeadingSlugs?.blockBySlug ?? EMPTY_BLOCK_BY_SLUG_MAP}
              lineSpan={lineSpan}
              blockClassName={blockClassName}
              measureWholeFirst={fromWhole}
            />
          ) : unvirtualizedBlocks ? (
            unvirtualizedBlocks.map((item, index) => (
              <MemoizedMarkdownBlock2
                key={index}
                text={item.text}
                remarkPlugins={remarkPlugins}
                rehypePlugins={rehypePlugins}
                rehypePluginsWithoutHtml={rehypePluginsWithoutHtml}
                urlTransform={urlTransform}
              />
            ))
          ) : (
            <ReactMarkdown.default
              remarkPlugins={remarkPlugins}
              rehypePlugins={rehypePlugins}
              urlTransform={urlTransform}
              components={components}
            >
              {processedMarkdown}
            </ReactMarkdown.default>
          ),
        [
          blocks,
          renderBlock,
          lineCount,
          blockHeadingSlugs,
          lineSpan,
          fromWhole,
          unvirtualizedBlocks,
          remarkPlugins,
          rehypePlugins,
          rehypePluginsWithoutHtml,
          urlTransform,
          processedMarkdown,
        ]
      );
      var ref = React.useRef(null);
      React.useLayoutEffect(() => {
        if (unvirtualizedBlocks && !disableHeadingSlugs && ref.current) {
          var rootElement = ref.current;
          let map = new Map();
          for (let slugElement of rootElement.querySelectorAll("[data-slug-base]")) {
            if (slugElement.closest("[data-markdown-root]") !== rootElement) continue;
            var id = slugElement.getAttribute("data-slug-base") ?? "";
            id = `user-content-${allocateUniqueSlug(map, id)}`;
            if (slugElement.id !== id) {
              slugElement.id = id;
            }
          }
        }
      });
      return React.createElement(
        "div",
        {
          ref: ref,
          ["data-markdown-root"]: "",
          className: joinClassNames(
            "text-base",
            "leading-relaxed",
            "select-text",
            "flex flex-col",
            "[&:not(.gap-2)>p+p]:mt-2",
            "[&_strong]:font-semibold",
            "[&_b]:font-semibold",
            "[&_code:not(pre>code)]:bg-muted",
            "[&_code:not(pre>code)]:text-code",
            "[&_code:not(pre>code)]:rounded",
            "[&_code:not(pre>code)]:px-1",
            "[&_code:not(pre>code)]:py-0.5",
            "[&_code:not(pre>code)]:text-[0.9em]",
            "[&_summary]:cursor-pointer",
            ...markdownHeadingClassNames,
            ...markdownListClassNames,
            "md-divider-spacing",
            "break-words",
            className
          ),
        },
        <style>
          {
            "\n/* Copied from remark-github-blockquote-alert/alert.css */\n@media (prefers-color-scheme: dark) {\n.markdown-alert {\n\t--color-border-border: #30363d;\n\t--color-accent-fg: #58a6ff;\n\t--color-accent-emphasis: #1f6feb;\n\t--color-danger-fg: #f85149;\n\t--color-danger-emphasis: #da3633;\n\t--color-attention-fg: #d29922;\n\t--color-attention-emphasis: #9e6a03;\n\t--color-done-fg: #a371f7;\n\t--color-done-emphasis: #8957e5;\n\t--color-success-fg: #3fb950;\n\t--color-success-emphasis: #238636;\n\t}\n}\n\n@media (prefers-color-scheme: light) {\n.markdown-alert {\n\t--color-border-border: #d0d7de;\n\t--color-accent-fg: #0969da;\n\t--color-accent-emphasis: #0969da;\n\t--color-danger-fg: #d1242f;\n\t--color-danger-emphasis: #cf222e;\n\t--color-attention-fg: #9a6700;\n\t--color-attention-emphasis: #9a6700;\n\t--color-done-fg: #8250df;\n\t--color-done-emphasis: #8250df;\n\t--color-success-fg: #1a7f37;\n\t--color-success-emphasis: #1f883d;\n\t}\n}\n\n.markdown-alert {\n\tborder-inline-start: .25em solid var(--borderColor-default, var(--color-border-border));\n\tcolor: inherit;\n\tmargin-bottom: 16px;\n\tpadding: .5rem 1em\n}\n\n.markdown-alert>:last-child {\n\tmargin-bottom: 0 !important\n}\n\n.markdown-alert .markdown-alert-title {\n\talign-items: center;\n\tdisplay: flex;\n\tfont-size: 14px;\n\tfont-weight: 500;\n\tline-height: 1\n}\n\n.markdown-alert .markdown-alert-title svg.octicon {\n\tmargin-inline-end: 8px !important;\n\tmargin-inline-end: var(--base-size-8, 8px) !important;\n\tfill: currentColor;\n}\n\n.markdown-alert.markdown-alert-note {\n\tborder-inline-start-color: var(--borderColor-accent-emphasis, var(--color-accent-emphasis))\n}\n\n.markdown-alert.markdown-alert-note .markdown-alert-title {\n\tcolor: var(--color-accent-fg);\n\tcolor: var(--fgColor-accent, var(--color-accent-fg))\n}\n\n.markdown-alert.markdown-alert-tip {\n\tborder-inline-start-color: var(--borderColor-success-emphasis, var(--color-success-emphasis))\n}\n\n.markdown-alert.markdown-alert-tip .markdown-alert-title {\n\tcolor: var(--color-success-fg);\n\tcolor: var(--fgColor-success, var(--color-success-fg))\n}\n\n.markdown-alert.markdown-alert-important {\n\tborder-inline-start-color: var(--borderColor-done-emphasis, var(--color-done-emphasis))\n}\n\n.markdown-alert.markdown-alert-important .markdown-alert-title {\n\tcolor: var(--color-done-fg);\n\tcolor: var(--fgColor-done, var(--color-done-fg))\n}\n\n.markdown-alert.markdown-alert-warning {\n\tborder-inline-start-color: var(--borderColor-attention-emphasis, var(--color-attention-emphasis))\n}\n\n.markdown-alert.markdown-alert-warning .markdown-alert-title {\n\tcolor: var(--color-attention-fg);\n\tcolor: var(--fgColor-attention, var(--color-attention-fg))\n}\n\n.markdown-alert.markdown-alert-caution {\n\tborder-inline-start-color: var(--borderColor-danger-emphasis, var(--color-danger-emphasis))\n}\n\n.markdown-alert.markdown-alert-caution .markdown-alert-title {\n\tcolor: var(--color-danger-fg);\n\tcolor: var(--fgColor-danger, var(--color-danger-fg))\n}\n"
          }
          {
            "\n/* :where keeps a host's default border color (.theme-standalone *) winning. */\n:where(.md-table-frame),\ntable th,\ntable td {\n  border-style: solid;\n  border-color: rgba(128, 128, 128, 0.2);\n}\ntable.md-table-el > thead > tr:first-child > *,\ntable.md-table-el:not(:has(> thead)) > tbody:first-of-type > tr:first-child > * {\n  border-top-width: 0;\n}\n"
          }
          {
            "\n@supports not selector(::-webkit-scrollbar) {\n  .md-table-scroll {\n    scrollbar-width: thin;\n    scrollbar-color: color-mix(in srgb, var(--foreground) 22%, transparent) transparent;\n  }\n}\n.md-table-scroll::-webkit-scrollbar {\n  height: 10px;\n}\n.md-table-scroll::-webkit-scrollbar-track {\n  background: transparent;\n}\n.md-table-scroll::-webkit-scrollbar-thumb {\n  background-color: color-mix(in srgb, var(--foreground) 22%, transparent);\n  border: 2px solid transparent;\n  background-clip: content-box;\n  border-radius: 9999px;\n}\n.md-table-scroll::-webkit-scrollbar-thumb:hover {\n  background-color: color-mix(in srgb, var(--foreground) 38%, transparent);\n}\n"
          }
          {
            "\n:is(td, th) .inline-pill-wrap {\n  display: inline-block;\n  max-width: 100%;\n  min-width: calc-size(max-content, min(size, 20ch));\n  overflow-wrap: anywhere;\n  white-space: normal;\n}\n"
          }
          {
            "\n.md-table-bleed {\n  container-type: inline-size;\n  --md-table-bleed-inset: 0px;\n  --md-table-bleed-skew: 0px;\n}\n.md-table-bleed-inset {\n  --md-table-bleed-inset: 0.5rem;\n}\n.md-table-bleed .md-table-host[data-width-mode] {\n  --md-table-end-reserve: var(--md-table-bleed-end-reserve, 0px);\n  transition: --md-table-end-reserve var(--md-table-bleed-end-reserve-transition, 0s);\n}\n.md-table-bleed .md-table-host[data-width-mode='column'] {\n  width: fit-content;\n  min-width: 100%;\n  max-width: calc(100cqw - 2 * (var(--md-table-bleed-inset) + var(--md-table-bleed-skew)) - var(--md-table-end-reserve));\n  margin-inline-start: 50%;\n  transform: translateX(min(-50%, calc(50cqw - var(--md-table-end-reserve) - 100%)));\n}\n/* In RTL, margin-inline-start: 50% places the table's right edge at the column center, so +50% centers it and 50cqw - reserve caps its right edge. */\n.md-table-bleed .md-table-host[data-width-mode='column']:dir(rtl) {\n  transform: translateX(min(50%, calc(50cqw - var(--md-table-end-reserve))));\n}\n.md-table-bleed .md-table-host[data-width-mode='full'] {\n  width: calc(100cqw - var(--md-table-bleed-inset) - var(--md-table-end-reserve));\n  margin-inline-start: calc((100% - 100cqw) / 2 + var(--md-table-bleed-inset) + var(--md-table-bleed-skew));\n}\n.md-table-bleed .md-table-host[data-width-mode='full']:dir(rtl) {\n  margin-inline-start: calc((100% - 100cqw) / 2 + var(--md-table-bleed-inset) - var(--md-table-bleed-skew) + var(--md-table-end-reserve));\n}\n.md-table-bleed :is(.bleed-contain, blockquote, .markdown-alert, li, td, th) .md-table-host[data-width-mode] {\n  width: auto;\n  min-width: 0;\n  max-width: 100%;\n  margin-inline: 0;\n  transform: none;\n}\n"
          }
          {
            "\n[data-markdown-root] :is(ul, ol, blockquote, li):has(> :first-child:dir(rtl)),\n[data-markdown-root] :is(ul, ol, blockquote, li):has(> :first-child > :first-child:dir(rtl)),\n[data-markdown-root] :is(ul, ol, blockquote):has(> :first-child > :first-child > :first-child:dir(rtl)),\n[data-markdown-root] li.task-list-item:has(> :nth-child(2):dir(rtl)),\n[data-markdown-root] :is(ul, ol):has(> li.task-list-item:first-child > :nth-child(2):dir(rtl)),\n[data-markdown-root] li.task-checked:has(> .task-checked-content > :first-child:dir(rtl)),\n[data-markdown-root] :is(ul, ol):has(> li.task-checked:first-child > .task-checked-content > :first-child:dir(rtl)),\n[data-markdown-root] .markdown-alert:has(> :nth-child(2):dir(rtl)),\n[data-markdown-root] .markdown-alert:has(> :nth-child(2) > :first-child:dir(rtl)),\n[data-markdown-root] :is(.md-table-scroll, table):has(th:first-child > :dir(rtl)) {\n  direction: rtl;\n}\n"
          }
          {blocks &&
            "\n.md-divider-spacing [data-markdown-virtualized] > [data-markdown-block-index]:has(> hr:last-child) + [data-markdown-block-index] > :first-child {\n  margin-top: 0 !important;\n}\n.md-divider-spacing [data-markdown-virtualized] > [data-markdown-block-index]:has(+ [data-markdown-block-index] > hr:first-child) > :last-child {\n  margin-bottom: 0 !important;\n}\n"}
        </style>,
        <MarkdownRenderContext.Provider value={virtualize}>
          {frontmatter && (
            <MarkdownFrontmatter
              frontmatter={frontmatter}
              htmlAttributes={getHtmlAttributes2?.("div", {
                start: 1,
                end: frontmatter.lineCount,
              })}
            />
          )}
          {renderedMarkdown}
        </MarkdownRenderContext.Provider>
      );
    }
  );
  CustomMarkdown.displayName = "CustomMarkdown";
  usePendingPermissionRequests = () => {
    var permissionRequestFeature = useFeatureManager().get("permissionRequestFeature");
    return useObservableState(permissionRequestFeature?.pendingRequests) ?? [];
  };
  PillButton = React.forwardRef(
    ({ children: children, className: className, disabled: disabled, ...restProps }, ref) => (
      <button
        ref={ref}
        disabled={disabled}
        className={joinClassNames(
          "appearance-none bg-transparent border-0 p-0 inline-flex items-center gap-0.5 rounded-md align-middle font-medium transition-[opacity,background-color]",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-secondary",
          className
        )}
        {...restProps}
      >
        {children}
      </button>
    )
  );
  PillButton.displayName = "PillButton";
  InlineInfoNotice = ({
    text: text,
    tooltipContent: tooltipContent,
    onClick: onClick,
    iconName = "info",
  }) => {
    var id = React.useId();
    text = onClick ? (
      <Button
        size="md"
        type="button"
        variant="link"
        className="gap-1 text-muted-foreground hover:text-secondary-foreground"
        onClick={onClick}
      >
        <span className="text-sm whitespace-nowrap">{text}</span>
        <SymbolIcon name={iconName} className="size-3.5 shrink-0" data-tooltip-id={id} />
      </Button>
    ) : (
      <div className="flex items-center gap-1 text-muted-foreground">
        <span className="text-sm whitespace-nowrap">{text}</span>
        <SymbolIcon name={iconName} className="size-3.5 shrink-0" data-tooltip-id={id} />
      </div>
    );
    return (
      <div className="flex items-center gap-1 my-1 px-2">
        {text}
        <CompactTooltipBaseUi
          id={id}
          place="top"
          style={{
            zIndex: 8e3,
          }}
          delayHide={300}
          clickable
        >
          <div className="max-w-[250px] text-sm">{tooltipContent}</div>
        </CompactTooltipBaseUi>
      </div>
    );
  };
  CompactionNotice = ({ stepIndex: stepIndex }) => {
    var tooltipContent = useFeatureManager().get("enableCompactionNotification"),
      {
        cascadeContext: {
          state: { agentStateProvider: agentStateProvider },
        },
      } = useCortexStepHandler();
    stepIndex = useObservableSelector(
      agentStateProvider,
      {
        selector: isCompactedAtStepIndex,
      },
      stepIndex
    );
    if (!tooltipContent || !stepIndex) return null;
    tooltipContent = <>The conversation was compacted to fit within the context window.</>;
    return (
      <InlineInfoNotice
        text="The conversation was compacted while generating this response."
        tooltipContent={tooltipContent}
        iconName="info"
      />
    );
  };
  AnimatedEllipsis = () => {
    var [dots, setDots] = React.useState(".");
    React.useEffect(() => {
      var intervalId = setInterval(() => {
        setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
      }, 500);
      return () => {
        clearInterval(intervalId);
      };
    }, []);
    return <span data-screenshot-volatile>{dots}</span>;
  };
  ExpandableStepCard = ({
    supplementaryView: supplementaryView,
    errorView: errorView,
    cta: cta,
    title: title,
    loading = false,
    stepDisplayElement: stepDisplayElement,
    isExpanded: isExpanded,
    onToggle: onToggle,
    hasSupplementaryView: hasSupplementaryView,
    maxHeight = 300,
    status: status,
    error: error,
    indentExpandedContent = true,
    testId: testId,
  }) => {
    hasSupplementaryView = hasSupplementaryView && onToggle;
    var {
        scrollRef: scrollRef,
        overflow: overflow,
        hasOverflow: hasOverflow,
        onScroll: onScroll,
      } = useScrollOverflow(),
      ref = React.useRef(isExpanded);
    if (isExpanded) {
      ref.current = true;
    }
    var [isVisible, setIsVisible] = React.useState(isExpanded);
    React.useEffect(() => {
      if (isExpanded) {
        requestAnimationFrame(() => {
          setIsVisible(true);
        });
      } else {
        setIsVisible(false);
      }
    }, [isExpanded]);
    supplementaryView = (supplementaryView || errorView) && (
      <>
        {supplementaryView && (
          <div
            className={joinClassNames(indentExpandedContent ? "pl-2 py-1" : "", "hidden-if-empty")}
          >
            {supplementaryView}
          </div>
        )}
        {errorView && (
          <div
            className={joinClassNames(
              supplementaryView ? "border-t border-border" : "",
              "px-2 py-1"
            )}
          >
            {errorView}
          </div>
        )}
      </>
    );
    return (
      <div className="flex flex-col" data-testid={testId}>
        <div
          onClick={hasSupplementaryView ? onToggle : undefined}
          tabIndex={hasSupplementaryView ? 0 : undefined}
          role={hasSupplementaryView ? "button" : undefined}
          aria-expanded={hasSupplementaryView ? !!isExpanded : undefined}
          onKeyDown={
            hasSupplementaryView
              ? (event) => {
                  var target = event.target;
                  if (!(
                    target.closest("button") ||
                    target.closest('[role="button"]') ||
                    target.closest("input") ||
                    target.closest("a") ||
                    (event.key !== "Enter" && event.key !== " ")
                  )) {
                    event.preventDefault();
                    onToggle?.();
                  }
                }
              : undefined
          }
          className={joinClassNames(
            "group flex w-full min-w-0 items-center min-h-8 py-1 px-2 select-none transition-[background-color]",
            hasSupplementaryView && "cursor-pointer rounded-lg hover:bg-muted"
          )}
        >
          <div className="flex min-w-0 items-center gap-x-1">
            <ShimmerText
              active={!!loading && status !== cortexPb.CortexStepStatus.WAITING}
              className="truncate"
            >
              {title}
            </ShimmerText>
          </div>
          <div className="flex items-center shrink-0">
            {status === cortexPb.CortexStepStatus.ERROR && !error?.isBenign && (
              <StatusDot status="Red" />
            )}
            {hasSupplementaryView && (
              <SymbolIcon
                name="chevron_right"
                className={joinClassNames(
                  "ml-1 h-3.5 w-3.5 shrink-0 transition-all duration-200",
                  isExpanded
                    ? "text-secondary-foreground rotate-90"
                    : "text-muted-foreground group-hover:text-secondary-foreground"
                )}
              />
            )}
          </div>
          {cta && <div className="ml-auto shrink-0">{cta}</div>}
        </div>
        {stepDisplayElement && <div className="w-full px-2">{stepDisplayElement}</div>}
        {hasSupplementaryView
          ? isExpanded && (
              <div
                className="relative"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(-6px)",
                  transition: "opacity 150ms ease-out, transform 150ms ease-out",
                }}
              >
                <div
                  ref={scrollRef}
                  onScroll={onScroll}
                  tabIndex={hasOverflow ? 0 : undefined}
                  className={joinClassNames(
                    "overflow-y-auto outline-none focus-visible:ring-1 focus-visible:ring-ring rounded",
                    indentExpandedContent ? "pl-3" : ""
                  )}
                  style={{
                    maxHeight: maxHeight,
                    maskImage:
                      overflow.top && overflow.bottom
                        ? "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)"
                        : overflow.top
                          ? "linear-gradient(to bottom, transparent, black 10%)"
                          : overflow.bottom
                            ? "linear-gradient(to bottom, black 90%, transparent)"
                            : undefined,
                  }}
                >
                  {ref.current && supplementaryView}
                </div>
              </div>
            )
          : supplementaryView}
        {status === cortexPb.CortexStepStatus.WAITING && (
          <div className="flex flex-col">
            <div className="mt-0.5 px-2 h-8 text-muted-foreground select-none flex items-center">
              Waiting for user input
              <AnimatedEllipsis />
            </div>
          </div>
        )}
      </div>
    );
  };
  StepMessageText = ({ text: text, asTitle: asTitle }) => (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span
          className={joinClassNames(
            "shrink overflow-hidden flex flex-col gap-1",
            asTitle ? "" : "text-muted-foreground"
          )}
        >
          {text}
        </span>
      </div>
    </div>
  );
  TextTransitionEnabledContext = React.createContext(true);
  SOLID_TEXT_FILL_STYLE = {
    WebkitTextFillColor: "currentColor",
  };
  persistedTextCache = new Map();
  AnimatedTransitionText = ({
    text: text,
    persistKey: persistKey,
    durationMs = 320,
    className: className,
  }) => {
    var [transitionState, setTransitionState] = React.useState(null),
      ref2 = React.useRef(null);
    if (ref2.current === null) {
      ref2.current = (persistKey !== undefined && persistedTextCache.get(persistKey)) || text;
    }
    var ref = React.useRef(null),
      context = React.useContext(TextTransitionEnabledContext);
    React.useLayoutEffect(() => {
      if (
        persistKey !== undefined &&
        (persistedTextCache.delete(persistKey),
        persistedTextCache.set(persistKey, text),
        persistedTextCache.size > 200)
      ) {
        var segments = persistedTextCache.keys().next().value;
        if (segments !== undefined) {
          persistedTextCache.delete(segments);
        }
      }
      segments = ref2.current;
      if (!context) ref2.current = text;
      else if (segments !== null && segments !== text) {
        ref2.current = text;
        var spanEl = ref.current;
        if (
          !spanEl ||
          spanEl.closest(".no-animations") ||
          window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        )
          setTransitionState(null);
        else {
          segments = computeTextTransitionSegments(segments, text);
          spanEl = getComputedStyle(spanEl);
          var isTransparentFill = spanEl.getPropertyValue("-webkit-text-fill-color");
          isTransparentFill =
            isTransparentFill === "transparent" || /^rgba\(.*,\s*0\)$/.test(isTransparentFill);
          spanEl =
            spanEl.getPropertyValue("background-clip") === "text" ||
            spanEl.getPropertyValue("-webkit-background-clip") === "text";
          setTransitionState({
            segments: segments,
            solidFill: isTransparentFill && !spanEl,
          });
        }
      }
    }, [text, persistKey, context]);
    React.useLayoutEffect(() => {
      var slots = ref.current;
      if (transitionState && slots && slots.animate) {
        var slotSegments = transitionState.segments.filter(
          (segment) => typeof segment !== "string"
        );
        slots = Array.from(slots.querySelectorAll(":scope > [data-slot]")).flatMap(
          (slotEl, slot) => {
            var outEl = slotEl.querySelector("[data-slot-out]"),
              inEl = slotEl.querySelector("[data-slot-in]");
            slot = slotSegments[slot];
            return outEl && inEl && slot
              ? [
                  {
                    slotEl: slotEl,
                    outEl: outEl,
                    inEl: inEl,
                    slot: slot,
                    fromWidth: outEl.offsetWidth,
                    toWidth: inEl.offsetWidth,
                  },
                ]
              : [];
          }
        );
        if (slots.every((item) => item.fromWidth === 0 && item.toWidth === 0))
          setTransitionState(null);
        else {
          var animations = slots.flatMap(
              ({
                slotEl: slotEl,
                outEl: outEl,
                inEl: inEl,
                slot: slot,
                fromWidth: fromWidth,
                toWidth: toWidth,
              }) => {
                var animationOptions = {
                  duration: durationMs,
                  delay: slot.delayMs,
                  easing: "cubic-bezier(0.2, 0, 0, 1)",
                  fill: "both",
                };
                slot = slot.motion;
                if (slot === "blur") {
                  slot = {
                    out: [
                      {
                        opacity: 1,
                        filter: "blur(0px)",
                      },
                      {
                        opacity: 0,
                        filter: "blur(4px)",
                      },
                    ],
                    in: [
                      {
                        opacity: 0,
                        filter: "blur(4px)",
                      },
                      {
                        opacity: 1,
                        filter: "blur(0px)",
                      },
                    ],
                  };
                } else {
                  slot = slot === "down" ? 1 : -1;
                  slot = {
                    out: [
                      {
                        opacity: 1,
                        transform: "translateY(0)",
                        filter: "blur(0px)",
                      },
                      {
                        opacity: 0,
                        transform: `translateY(${slot * 100}%)`,
                        filter: "blur(1.5px)",
                      },
                    ],
                    in: [
                      {
                        opacity: 0,
                        transform: `translateY(${-slot * 100}%)`,
                        filter: "blur(1.5px)",
                      },
                      {
                        opacity: 1,
                        transform: "translateY(0)",
                        filter: "blur(0px)",
                      },
                    ],
                  };
                }
                return [
                  ...(fromWidth === toWidth
                    ? []
                    : [
                        slotEl.animate(
                          [
                            {
                              width: `${fromWidth}px`,
                            },
                            {
                              width: `${toWidth}px`,
                            },
                          ],
                          animationOptions
                        ),
                      ]),
                  outEl.animate(slot.out, animationOptions),
                  inEl.animate(slot.in, animationOptions),
                ];
              }
            ),
            cancelled = false;
          Promise.all(animations.map((item) => item.finished)).then(
            () => {
              if (!cancelled) {
                setTransitionState(null);
              }
            },
            () => {}
          );
          return () => {
            cancelled = true;
            animations.forEach((item) => {
              item.cancel();
            });
          };
        }
      }
    }, [transitionState, durationMs]);
    if (!transitionState)
      return (
        <span ref={ref} className={className}>
          {text}
        </span>
      );
    var style = transitionState.solidFill ? SOLID_TEXT_FILL_STYLE : undefined;
    return (
      <span ref={ref} className={className}>
        {transitionState.segments.map((segment, index) =>
          typeof segment === "string" ? (
            segment
          ) : (
            <span
              key={index}
              data-slot=""
              className="relative inline-block whitespace-pre"
              style={
                segment.motion === "blur"
                  ? undefined
                  : {
                      maskImage:
                        "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)",
                    }
              }
            >
              <span data-slot-in="" className="inline-block whitespace-pre" style={style}>
                {segment.to}
              </span>
              <span
                data-slot-out={segment.from}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 inline-block whitespace-pre select-none after:content-[attr(data-slot-out)]"
                style={style}
              />
            </span>
          )
        )}
      </span>
    );
  };
  TransitionText = (props) =>
    useTextTransitionsEnabled() ? <AnimatedTransitionText {...props} /> : <>{props.text}</>;
  INITIAL_PERMS_STATE = {
    perms: null,
    unavailable: false,
  };
  PERMISSION_STATE_LABELS = {
    granted: "Allowed \u2713",
    missing: "Missing",
    waiting: "Waiting\u2026",
    relaunch: "Needs relaunch",
  };
  PERMISSION_BADGE_CLASSES = {
    granted: "bg-success/15 text-success",
    missing: "bg-warning/15 text-warning",
    waiting: "bg-primary/15 text-primary",
    relaunch: "bg-warning/15 text-warning",
  };
  PERMISSION_PANE_LABELS = {
    accessibility: "Accessibility",
    screenRecording: "Screen Recording",
  };
  noopReduxSubscribe2 = () => () => {};
  noopAgentStateSubscribe2 = () => () => {};
  CortexStepErrorCard = ({ step: step, errorDetails: errorDetails, debugMode: debugMode }) => {
    var { openUrlInAgyBrowser: openUrlInAgyBrowser } = useOpenUrlHandlers(),
      title = step.type,
      status = step.status,
      {
        authState: authState,
        userStatus: userStatus,
        stepHandler: stepHandler,
        customLinks: customLinks,
        isGoogleInternal = false,
      } = useCortexStepHandler(),
      isGcpTos = !!authState?.context.isGcpTos,
      computerPermissionsCard = useFeatureManager(),
      [visible, setVisible] = React.useState(false),
      onResolved = React.useCallback(() => {
        setVisible(true);
      }, []);
    computerPermissionsCard = computerPermissionsCard.get("computerPermissions");
    var w =
      !!computerPermissionsCard &&
      isDesktopPermissionMissing(step.metadata?.toolCall?.name, [
        errorDetails.userErrorMessage,
        errorDetails.shortError,
        errorDetails.fullError,
      ]);
    computerPermissionsCard = useComputerPermissionsCard(w ? computerPermissionsCard : null, {
      visible: visible,
      onResolved: onResolved,
      stepIndex: step.metadata?.sourceTrajectoryStepInfo?.stepIndex,
      step: step,
    });
    onResolved = React.useCallback(() => {
      setVisible(!visible);
    }, [visible]);
    var renderErrorPart = React.useCallback(
        (errorPart) => {
          switch (errorPart.part.case) {
            case "text":
              return errorPart.part.value;
            case "fileUri":
              return <FileLinkPill fileUri={errorPart.part.value} />;
            case "directoryUri":
              return <FileLinkPill fileUri={errorPart.part.value} />;
            case "url":
              let value = errorPart.part.value || "";
              try {
                let parsedUrl = new URL(value);
                return (
                  <PillButton
                    onClick={() => {
                      openUrlInAgyBrowser(value).catch((error) => console.error(error));
                    }}
                    className="px-1"
                  >
                    <span className="flex flex-row items-center justify-center gap-x-1">
                      <SymbolIcon name="format_indent_increase" className="h-3 w-3" />
                      <span className="text-secondary-foreground">{parsedUrl.hostname}</span>
                    </span>
                  </PillButton>
                );
              } catch (error) {
                return <a href={value}>url</a>;
              }
            case "codeText":
              return <code>{errorPart.part.value}</code>;
            default:
              return null;
          }
        },
        [openUrlInAgyBrowser]
      ),
      {
        userErrorMessage: userErrorMessage,
        errorCodePrefix: errorCodePrefix,
        errorParts: errorParts,
        isBenign: isBenign,
      } = React.useMemo(() => normalizeUserErrorDetails(errorDetails), [errorDetails]);
    w = isBenign || status === cortexPb.CortexStepStatus.INVALID;
    var errorContent = React.useMemo(
        () =>
          errorParts && errorParts.length !== 0 ? (
            <span className="flex-row flex-wrap items-center gap-1">
              {errorCodePrefix}
              {errorParts.map(renderErrorPart)}
            </span>
          ) : errorCodePrefix ? (
            errorCodePrefix + (userErrorMessage || "The agent has encountered an internal error.")
          ) : (
            userErrorMessage
          ),
        [errorParts, userErrorMessage, errorCodePrefix, renderErrorPart]
      ),
      asTitle = w && title === cortexPb.CortexStepType.ERROR_MESSAGE,
      fullErrorSection = React.useMemo(
        () => (
          <div className="rounded-xs bg-gray-500/25 px-2 py-1">
            <CollapsibleSection title="Full Error" defaultIsOpen={false}>
              <pre className="whitespace-pre-wrap">{errorDetails.fullError}</pre>
            </CollapsibleSection>
          </div>
        ),
        [errorDetails.fullError]
      );
    title = React.useMemo(() => {
      if (!debugMode && !errorContent) return null;
      var text = errorContent,
        upgrade_subscription_uri =
          (userStatus?.userTier
            ? userStatus.userTier.upgradeSubscriptionUri
            : customLinks.pricing) ?? "";
      if (!isGcpTos && errorDetails.errorCode === 429) {
        let quotaLimitMessage = parseQuotaLimitMessage(
          errorDetails.details,
          userStatus?.userTier?.upgradeSubscriptionText || "",
          upgrade_subscription_uri,
          userStatus?.userTier?.upgradeButtonText,
          undefined,
          undefined,
          stepHandler?.useAICredits,
          () => {
            stepHandler?.logEvent("upgrade_subscription_clicked", {
              extra: {
                upgrade_subscription_uri: upgrade_subscription_uri,
              },
            });
          },
          isGoogleInternal,
          stepHandler?.availableCredits,
          stepHandler?.minimumCreditAmountForUsage
        );
        if (quotaLimitMessage) {
          text = quotaLimitMessage.message;
        }
      }
      return (
        <div className="flex flex-col gap-y-1">
          <StepMessageText text={text} asTitle={asTitle} />
          {debugMode && fullErrorSection}
        </div>
      );
    }, [
      asTitle,
      errorContent,
      fullErrorSection,
      debugMode,
      errorDetails,
      stepHandler,
      userStatus?.userTier,
      customLinks.pricing,
      isGoogleInternal,
      isGcpTos,
    ]);
    if (asTitle)
      return (
        <ExpandableStepCard
          title={title}
          loading={isStepInProgress(status)}
          cta={null}
          supplementaryView={null}
        />
      );
    title = computerPermissionsCard ? (
      <div className="flex flex-col gap-2">
        {title}
        {computerPermissionsCard}
      </div>
    ) : (
      title
    );
    return (
      <ExpandableStepCard
        title={<ToolStepTitle prefix={getStepErrorTitle(step)} content={errorContent || ""} />}
        stepDisplayElement={
          errorDetails?.errorId ? (
            <div className="text-sm text-muted-foreground select-none pb-1 flex flex-col gap-y-0.5">
              <div>
                {"Error ID: "}
                {errorDetails.errorId}
              </div>
            </div>
          ) : undefined
        }
        loading={isStepInProgress(status)}
        cta={null}
        supplementaryView={title}
        isExpanded={visible}
        onToggle={onResolved}
        hasSupplementaryView={!!title}
        error={errorDetails}
      />
    );
  };
  DefaultCortexStepCard = ({
    status: status,
    icon: icon,
    title: title,
    secondaryTitle: secondaryTitle,
    content: content,
  }) => {
    icon = (
      <ToolStepTitle
        prefix={React.createElement(icon, {
          className: "h-4 w-4 shrink-0",
        })}
        content={title}
        progressMessage={secondaryTitle}
      />
    );
    return (
      <ExpandableStepCard
        loading={isStepInProgress(status)}
        title={icon}
        supplementaryView={content ? <>{content}</> : null}
        cta={null}
      />
    );
  };
  LatestStepTextTransitionProvider = ({
    stepIndex: stepIndex,
    animate = true,
    children: children,
  }) => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    stepIndex = useObservableSelector(
      agentStateProvider,
      {
        selector: isLastTrajectoryStep,
      },
      stepIndex
    );
    return (
      <TextTransitionEnabledContext.Provider value={stepIndex && animate}>
        {children}
      </TextTransitionEnabledContext.Provider>
    );
  };
  StepTextTransitionProvider = (props) =>
    useTextTransitionsEnabled() ? (
      <LatestStepTextTransitionProvider {...props} />
    ) : (
      <>{props.children}</>
    );
  CortexStepBody = React.memo(({ step: step, debugMode: debugMode }) => {
    step = resolveTypedTrajectoryStep(step);
    var { getStepRendererConfig: getStepRendererConfig, verboseAgentChat: verboseAgentChat } =
      useCortexStepHandler();
    var ErrorDetails =
      (getGenericStepRenderInfo(step)?.showOnError ?? false) ? null : (ErrorDetails =
          getStepError(step)) ? (
        ErrorDetails.fullError === "output_classifier_triggered" ? (
          <div className="my-1 inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 select-text">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            <span>{ErrorDetails.userErrorMessage || "Output classifier triggered"}</span>
          </div>
        ) : (
          <CortexStepErrorCard debugMode={debugMode} step={step} errorDetails={ErrorDetails} />
        )
      ) : null;
    if (ErrorDetails) return ErrorDetails;
    if (step.step.case === undefined) return null;
    ErrorDetails = getStepRendererConfig(step.step.case);
    return ErrorDetails.isRendered(step, debugMode, verboseAgentChat) ? (
      "renderer" in ErrorDetails ? (
        <ErrorDetails.renderer {...step} step={step.step.value} debugMode={debugMode} />
      ) : (
        <DefaultCortexStepCard
          status={step.status}
          icon={ErrorDetails.icon}
          title={ErrorDetails.title(step)}
          secondaryTitle={ErrorDetails.secondaryTitle?.(step)}
          content={ErrorDetails.content?.(step)}
        />
      )
    ) : null;
  });
  CortexStepBody.displayName = "CortexStepBody";
  CortexStep = React.memo((props) => (
    <StepTextTransitionProvider stepIndex={getSourceStepIndex(props.step.metadata)}>
      <CortexStepBody {...props} />
    </StepTextTransitionProvider>
  ));
  CortexStep.displayName = "CortexStep";
  CascadeStepItem = ({ step: step, debugMode: debugMode }) => {
    var { verboseAgentChat: verboseAgentChat, getStepRendererConfig: getStepRendererConfig } =
      useCortexStepHandler();
    if (!getStepRendererConfig(step).isRendered(step, debugMode, verboseAgentChat)) return null;
    var stepIndex = getSourceStepIndex(step.metadata);
    return (
      <div className="flex flex-row" data-step-index={stepIndex >= 0 ? stepIndex : undefined}>
        <div className="min-w-0 grow">
          <CortexStep step={step} debugMode={debugMode} />
          <CompactionNotice stepIndex={stepIndex} />
        </div>
      </div>
    );
  };
  CascadeStepItem.displayName = "CascadeStepItem";
  MemoizedCascadeStepItem = React.memo(CascadeStepItem);
  useCopyMessageItems = (items) =>
    React.useCallback(async () => {
      if (!items?.length) return false;
      let formattedText = formatTextOrScopeItems(items);
      if (!formattedText) return false;
      await copyTextToClipboard(formattedText);
      announceToScreenReader("Copied to clipboard");
      return true;
    }, [items]);
  CopyUserMessageButton = ({ items: items }) => {
    var [copied, setCopied] = React.useState(false),
      ref = React.useRef(null),
      id = `copy-user-message-${React.useId()}`;
    React.useEffect(
      () => () => {
        if (ref.current) {
          clearTimeout(ref.current);
        }
      },
      []
    );
    var copyMessageItems = useCopyMessageItems(items);
    items = React.useCallback(
      (event) => {
        event?.stopPropagation?.();
        copyMessageItems().then((result) => {
          if (result) {
            setCopied(true);
            if (ref.current) {
              clearTimeout(ref.current);
            }
            ref.current = setTimeout(() => setCopied(false), 2e3);
          }
        });
      },
      [copyMessageItems]
    );
    return (
      <>
        <button
          {...getAccessibleButtonProps(items)}
          data-no-scroll-jump
          aria-label={copied ? "Copied" : "Copy"}
          data-tooltip-id={id}
          className="text-muted-foreground hover:text-secondary-foreground transition-opacity pointer-events-auto p-1 cursor-pointer"
        >
          {copied ? (
            <SymbolIcon name="check" className="w-4 h-4" />
          ) : (
            <SymbolIcon name="content_copy" className="w-4 h-4" />
          )}
        </button>
        <CompactTooltipBaseUi id={id} place="top-end">
          {copied ? "Copied" : "Copy"}
        </CompactTooltipBaseUi>
      </>
    );
  };
  QueuedMessageDecorators = ({ onDelete: onDelete }) => (
    <div
      data-testid="queued-decorators"
      className="flex items-center gap-0.5 can-hover:opacity-0 can-hover:pointer-events-none can-hover:group-hover/user-input-step:opacity-100 can-hover:group-hover/user-input-step:pointer-events-auto can-hover:group-focus-within/user-input-step:opacity-100 can-hover:group-focus-within/user-input-step:pointer-events-auto has-[:focus-visible]:opacity-100 has-[:focus-visible]:pointer-events-auto transition-opacity"
    >
      {onDelete && (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onDelete}
          tooltip="Cancel Sending Message"
          aria-label="Cancel Sending Message"
        >
          <SymbolIcon name="close" size={16} />
        </Button>
      )}
    </div>
  );
  RevertActionButton = ({ revertState: revertState }) => {
    var tooltipId = React.useId(),
      canRevert = revertState.canRevert,
      revertTooltip = revertState.revertTooltip,
      openRevertPreview = revertState.openRevertPreview;
    return (
      <>
        <button
          data-testid="revert-button"
          tabIndex={0}
          aria-label={revertTooltip}
          aria-disabled={!canRevert}
          aria-describedby={`undo-tooltip-${tooltipId}`}
          className={joinClassNames(
            canRevert
              ? "text-muted-foreground hover:text-secondary-foreground transition-opacity pointer-events-auto p-1 cursor-pointer"
              : "cursor-default opacity-50"
          )}
          data-no-scroll-jump
          onClick={
            canRevert
              ? (event) => {
                  event.stopPropagation();
                  openRevertPreview(event.currentTarget);
                }
              : undefined
          }
          data-tooltip-id={`undo-tooltip-${tooltipId}`}
        >
          <SymbolIcon name="undo" className="w-4 h-4" />
        </button>
        <CompactTooltipBaseUi id={`undo-tooltip-${tooltipId}`} place="top-end">
          {revertTooltip}
        </CompactTooltipBaseUi>
      </>
    );
  };
  UserBubbleHeaderContext = React.createContext(null);
  safeAttrPrefix`ve-`;
  jslogRegistry = new Map();
  useStepRevertControl = (
    revertTooltip,
    openRevertPreview,
    reviewComments,
    stepStatus,
    canRevert
  ) => {
    var {
        inputBoxRef: inputBoxRef,
        isBattleConversation: isBattleConversation,
        battleModeStartStepIndex: battleModeStartStepIndex,
        restoreReviewComments: restoreReviewComments,
      } = useCortexStepHandler(),
      revertPreviewState = useRevertPreviewState(
        revertTooltip,
        openRevertPreview,
        reviewComments,
        inputBoxRef
      ),
      isBlockedByBattleMode =
        !!isBattleConversation &&
        (battleModeStartStepIndex === undefined || openRevertPreview <= battleModeStartStepIndex);
    stepStatus = stepStatus === cortexPb.CortexStepStatus.CLEARED;
    var hasUnrestorableComments =
        (reviewComments.artifactComments.length > 0 ||
          reviewComments.fileDiffComments.length > 0 ||
          reviewComments.fileComments.length > 0) &&
        restoreReviewComments === undefined,
      q = useFeatureManager().get("conversationView")?.interruptingStepRevertEnabled ?? true;
    revertTooltip = useConversationLocation(revertTooltip);
    q = !!canRevert && (!q || revertTooltip === "remote");
    canRevert = !isBlockedByBattleMode && !hasUnrestorableComments && !stepStatus && !q;
    revertTooltip = "Cannot revert this message";
    if (canRevert) {
      revertTooltip = "Undo to this point";
    } else {
      if (stepStatus) {
        revertTooltip = "Cannot revert to a message that was cleared to save space";
      } else {
        if (q) {
          revertTooltip = "Cannot revert a message sent while the agent was running";
        } else {
          if (isBlockedByBattleMode) {
            revertTooltip =
              "Cannot revert messages before or at the point where Best of N mode was triggered";
          } else {
            if (hasUnrestorableComments) {
              if (reviewComments.artifactComments.length > 0) {
                revertTooltip = "Cannot revert messages with artifact comments";
              } else {
                if (reviewComments.fileDiffComments.length > 0) {
                  revertTooltip = "Cannot revert messages with file diff comments";
                } else {
                  if (reviewComments.fileComments.length > 0) {
                    revertTooltip = "Cannot revert messages with file comments";
                  }
                }
              }
            }
          }
        }
      }
    }
    var setShowModal = revertPreviewState.setShowModal;
    openRevertPreview = React.useCallback(() => {
      setShowModal(true);
    }, [setShowModal, openRevertPreview]);
    return {
      canRevert: canRevert,
      revertTooltip: revertTooltip,
      revertPreviewState: revertPreviewState,
      openRevertPreview: openRevertPreview,
    };
  };
  ProceedSummaryBubble = ({
    artifactComments = [],
    fileComments = [],
    fileDiffComments = [],
    autoProceedUris = [],
    onCommentClick: onCommentClick,
    isTurboReviewMode: isTurboReviewMode,
  }) => {
    var { cascadeContext: cascadeContext, artifactsDir: artifactsDir } = useCortexStepHandler(),
      getArtifactMetadata = cascadeContext?.events?.getArtifactMetadata,
      fileGroupsMap = React.useMemo(() => {
        var map = new Map();
        for (var uri of autoProceedUris) {
          var uri2 = `${uri}|autoProceed`;
          if (!map.has(uri2)) {
            map.set(uri2, {
              uri: uri,
              nonLgtmComments: [],
              isDiff: false,
            });
          }
        }
        for (var uri3 of artifactComments) {
          uri2 = uri3.artifactUri;
          uri = `${uri2}|artifact`;
          if (!map.has(uri))
            map.set(uri, {
              uri: uri2,
              nonLgtmComments: [],
              isDiff: false,
            });
          if (uri3.approvalStatus !== codeiumCommonPb.ArtifactApprovalStatus.APPROVED) {
            uri2 = uri3.scope.case === "selections" ? uri3.scope.value.selections[0] : undefined;
            uri2 = uri2?.selection.case === "textSelection" ? uri2.selection.value : undefined;
            map.get(uri).nonLgtmComments.push({
              text: uri3.comment,
              ...getSelectionLineRange(uri2),
            });
          }
        }
        for (var v of fileComments) {
          uri3 = v.fileUri;
          uri = `${uri3}|file`;
          if (!map.has(uri))
            map.set(uri, {
              uri: uri3,
              nonLgtmComments: [],
              isDiff: false,
            });
          if (
            v.fileCommentInfos[0]?.selection?.startLine !== 0 ||
            v.fileCommentInfos[0]?.selection?.endLine !== 0 ||
            v.fileCommentInfos[0]?.selection?.content !== "LGTM"
          )
            for (var uri4 of v.fileCommentInfos)
              map.get(uri).nonLgtmComments.push({
                text: uri4.comment,
                ...getSelectionLineRange(uri4.selection),
              });
        }
        for (let fileDiffComment of fileDiffComments) {
          uri4 = fileDiffComment.fileUri;
          v = `${uri4}|fileDiff`;
          if (!map.has(v)) {
            map.set(v, {
              uri: uri4,
              nonLgtmComments: [],
              isDiff: true,
            });
          }
          for (let diffCommentInfo of fileDiffComment.diffCommentInfos) {
            uri4 = diffCommentInfo.modifiedSelection ?? diffCommentInfo.originalSelection;
            map.get(v).nonLgtmComments.push({
              text: diffCommentInfo.comment,
              ...getSelectionLineRange(uri4),
            });
          }
        }
        return map;
      }, [artifactComments, fileComments, fileDiffComments, autoProceedUris]),
      sortedFileGroups = React.useMemo(
        () =>
          Array.from(fileGroupsMap.entries()).sort(([, groupA], [, groupB]) => {
            var requestsFeedbackA = getArtifactMetadata?.(groupA.uri),
              requestsFeedbackB = getArtifactMetadata?.(groupB.uri);
            requestsFeedbackA = requestsFeedbackA?.requestFeedback === true;
            requestsFeedbackB = requestsFeedbackB?.requestFeedback === true;
            return requestsFeedbackA && !requestsFeedbackB
              ? -1
              : !requestsFeedbackA && requestsFeedbackB
                ? 1
                : groupA.uri.localeCompare(groupB.uri);
          }),
        [fileGroupsMap, getArtifactMetadata]
      );
    isTurboReviewMode = isTurboReviewMode ? "Auto-proceeded with" : "Proceeded with";
    return (
      <div className="agy-user-bubble-frame relative p-px rounded-xl bg-card-border">
        <div className="agy-user-bubble relative flex flex-col gap-0 p-2 rounded-[calc(theme(borderRadius.xl)-1px)] bg-card">
          <div className="flex items-center gap-1.5 flex-wrap">
            <SymbolIcon name="check_circle" className="size-4 text-secondary-foreground" />
            <span>{isTurboReviewMode}</span>
            {sortedFileGroups.map(([groupKey, fileGroup]) =>
              fileGroup.nonLgtmComments.length > 0 ? (
                <CommentCountPill
                  key={groupKey}
                  groups={[
                    {
                      uri: fileGroup.uri,
                      comments: fileGroup.nonLgtmComments,
                      kind: fileGroup.isDiff ? "file-diff" : "file",
                    },
                  ]}
                  onCommentClick={() => onCommentClick?.(fileGroup.uri)}
                  artifactsDir={artifactsDir}
                />
              ) : (
                <FileLinkPill key={groupKey} fileUri={fileGroup.uri} />
              )
            )}
          </div>
        </div>
      </div>
    );
  };
  useRelativeTimestamp = (stepsOrTimestamp) => {
    var [, setTick] = React.useState(0),
      timestampInfo = React.useMemo(() => {
        var date = Array.isArray(stepsOrTimestamp)
          ? (
              stepsOrTimestamp.findLast((item) => item.step.case !== "userInput") ||
              stepsOrTimestamp[stepsOrTimestamp.length - 1]
            )?.metadata?.createdAt
          : stepsOrTimestamp;
        if (!date) return null;
        date = timestampDate(date);
        return {
          date: date,
          tooltipText: dateTimeFormat.format(date),
        };
      }, [stepsOrTimestamp]);
    useInterval(
      () => {
        setTick((prevTick) => prevTick + 1);
      },
      timestampInfo ? 6e4 : null
    );
    return timestampInfo
      ? {
          relativeText: formatRelativeTimeAgo(timestampInfo.date),
          tooltipText: timestampInfo.tooltipText,
        }
      : null;
  };
  DiffLineStatsBadge = ({ unifiedDiff: unifiedDiff, diffStats: diffStats, onClick: onClick }) => {
    var id = React.useId(),
      lineCounts = React.useMemo(() => {
        if (diffStats)
          var numInsertions = {
            numInsertions: diffStats.additions,
            numDeletions: diffStats.deletions,
          };
        else if (unifiedDiff) {
          let numDeletions = (numInsertions = 0),
            numUnchanged = 0;
          for (let line of unifiedDiff.lines)
            switch (line.type) {
              case 1:
                numInsertions++;
                break;
              case 2:
                numDeletions++;
                break;
              case 3:
                numUnchanged++;
            }
          numInsertions = {
            numInsertions: numInsertions,
            numDeletions: numDeletions,
            numUnchanged: numUnchanged,
          };
        } else
          numInsertions = {
            numInsertions: 0,
            numDeletions: 0,
          };
        return numInsertions;
      }, [unifiedDiff, diffStats]),
      numInsertions = lineCounts.numInsertions,
      numDeletions = lineCounts.numDeletions;
    return React.useMemo(() => {
      var countsBadge = (
        <span
          data-testid="diff-line-count"
          data-tooltip-id={id}
          data-clickable={onClick ? true : undefined}
          className={`text-sm flex flex-row gap-1 whitespace-nowrap ${onClick ? "cursor-pointer hover:bg-secondary rounded-md px-1 py-0.5 ml-px" : ""}`}
          onClick={onClick}
        >
          <span className="text-green-500">+{numInsertions}</span>
          <span className="text-red-500">-{numDeletions}</span>
        </span>
      );
      return (
        <span className="inline-flex items-center">
          {countsBadge}
          <CompactTooltipBaseUi id={id}>
            {onClick ? (
              <div>Open Diff</div>
            ) : (
              <>
                <div>
                  {numInsertions}
                  {" insertion"}
                  {numInsertions === 1 ? "" : "s"}
                  {" (+)"}
                </div>
                <div>
                  {numDeletions}
                  {" deletion"}
                  {numDeletions === 1 ? "" : "s"}
                  {" (-)"}
                </div>
              </>
            )}
          </CompactTooltipBaseUi>
        </span>
      );
    }, [id, numInsertions, numDeletions, onClick]);
  };
  RevertConfirmModal = ({ state: state }) => {
    var showModal = state.showModal,
      setShowModal = state.setShowModal,
      codeEditPreviews = state.codeEditPreviews,
      revert = state.revert,
      statusMessage = state.fetchError,
      conversationOnlyRevertEnabled = state.conversationOnlyRevertEnabled,
      conversationOnly = state.conversationOnly,
      setConversationOnly = state.setConversationOnly,
      openReadonlyDiff = useOpenReadOnlyDiff(setShowModal);
    state = React.useCallback(() => {
      setShowModal(false);
      revert();
    }, [setShowModal, revert]);
    var n = useIsMendelExperimentEnabled("cortex-snapshot-revert"),
      hasCodeChanges = codeEditPreviews.length > 0,
      subtitleInfo = null;
    if (conversationOnly) {
      statusMessage = "Only the conversation will be rewound; your files will be left as-is.";
    } else {
      if (statusMessage) {
        statusMessage = `There was an error determining the code changes that this undo action will make: ${statusMessage}`;
      } else {
        if (n) {
          statusMessage = "Undo restores your entire workspace to its state at this point.";
          subtitleInfo = hasCodeChanges
            ? "The files below were changed by the agent and will be reverted, but other files may also be affected if your workspace changed for other reasons (e.g. a sync) in the meantime."
            : "The agent made no code changes, but other files may still be affected if your workspace changed for other reasons (e.g. a sync) in the meantime.";
        } else {
          statusMessage = hasCodeChanges
            ? "Confirming this undo action will make the following changes:"
            : "This undo action will not make any code changes.";
        }
      }
    }
    n = conversationOnlyRevertEnabled && subtitleInfo;
    return (
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={state}
        title="Confirm Undo"
      >
        <div>
          <p
            className={joinClassNames(
              "text-muted-foreground",
              conversationOnlyRevertEnabled ? "mb-5" : "mb-2"
            )}
          >
            {statusMessage}
            {subtitleInfo && !n && ` ${subtitleInfo}`}
            {n && (
              <>
                <span
                  className="inline-flex items-center align-text-bottom cursor-help ml-1 text-secondary-foreground hover:text-foreground transition-colors"
                  data-tooltip-id="revert-subtitle-info"
                >
                  <SymbolIcon name="info" className="h-3.5 w-3.5" />
                </span>
                <CompactTooltipBaseUi id="revert-subtitle-info" place="top">
                  <div className="max-w-[280px] whitespace-normal leading-normal">
                    {subtitleInfo}
                  </div>
                </CompactTooltipBaseUi>
              </>
            )}
          </p>
          {conversationOnlyRevertEnabled && (
            <div className="mb-1.5" data-testid="revert-workspace-checkbox">
              <Checkbox
                checked={!conversationOnly}
                onChange={(checked) => {
                  setConversationOnly(!checked);
                }}
                label="Revert file changes"
              />
            </div>
          )}
          {hasCodeChanges && (
            <VerticalScrollFade
              selectNone={false}
              className={joinClassNames(
                "max-h-52",
                conversationOnlyRevertEnabled ? "gap-1" : "gap-2 my-2",
                "transition-all duration-150",
                conversationOnly && "opacity-40 grayscale pointer-events-none"
              )}
            >
              {codeEditPreviews.map((preview) => (
                <RevertFilePreviewRow
                  key={preview.fileUri}
                  preview={preview}
                  excluded={conversationOnly}
                  openReadonlyDiff={openReadonlyDiff}
                />
              ))}
            </VerticalScrollFade>
          )}
          <RevertModalFooter setShowModal={setShowModal} onConfirm={state} />
        </div>
      </Modal>
    );
  };
  RevertFilePreviewRow = ({
    preview: preview,
    excluded = false,
    openReadonlyDiff: openReadonlyDiff,
  }) => {
    var hasDiff = !!preview.diff,
      fileName = UriUtils.basename(parseUri(preview.fileUri)),
      actionBadge = React.useMemo(() => {
        switch (preview.actionType) {
          case 2:
            return <span className="text-green-500">Create</span>;
          case 3:
            return <span className="text-red-500">Delete</span>;
          case 1:
            return hasDiff ? (
              <DiffLineStatsBadge unifiedDiff={preview.diff} />
            ) : (
              <span className="text-yellow-600">Modified</span>
            );
          default:
            return null;
        }
      }, [preview, hasDiff]);
    useCortexStepHandler();
    return (
      <div className="flex shrink-0 items-center justify-between gap-2 group/file-summary">
        <div className="flex items-center gap-1">
          <FileOrFolderIcon uri={preview.fileUri} isDirectory={null} />
          <span className="flex items-baseline gap-1.5">
            <span>{fileName}</span>
            {actionBadge}
          </span>
        </div>
        {hasDiff && (
          <Button
            variant="ghost"
            size="xs"
            tabIndex={excluded ? -1 : undefined}
            onClick={() => {
              openReadonlyDiff(preview);
            }}
            aria-label={`View Diff for ${fileName}`}
            className="opacity-0 group-hover/file-summary:opacity-100 focus:opacity-100 group-focus-within/file-summary:opacity-100 transition-opacity focus-visible:outline-hidden"
          >
            View Diff
          </Button>
        )}
      </div>
    );
  };
  RevertModalFooter = ({ setShowModal: setShowModal, onConfirm: onConfirm }) => (
    <div className="flex items-center justify-end pt-3">
      <div className="flex items-center gap-4">
        <Button
          size="md"
          variant="ghost"
          onClick={() => {
            setShowModal(false);
          }}
        >
          Cancel
        </Button>
        <Button
          size="md"
          variant="primary"
          data-autofocus="true"
          className="flex items-center gap-1.5"
          onClick={onConfirm}
        >
          Confirm
          <span className="opacity-60 text-sm" aria-hidden="true">
            {"\u21b5"}
          </span>
        </Button>
      </div>
    </div>
  );
  useOpenReadOnlyDiff = (setShowModal) => {
    var { stepHandler: stepHandler } = useCortexStepHandler();
    return React.useCallback(
      (preview) => {
        if (preview.diff) {
          var originalText = extractDiffSideText(preview.diff, false),
            modifiedText = extractDiffSideText(preview.diff, true);
          preview = parseUri(preview.fileUri);
          stepHandler?.openReadOnlyDiff(preview.toString(), originalText, modifiedText);
          setShowModal(false);
        }
      },
      [stepHandler, setShowModal]
    );
  };
  FileCommentLineOpenerContext = React.createContext(null);
  LineCommentTriggerProvider = ({ children: children }) => {
    var value = React.useRef(new Map());
    return (
      <FileCommentLineOpenerContext.Provider value={value}>
        {children}
      </FileCommentLineOpenerContext.Provider>
    );
  };
  useRegisterFileCommentOpener = (fileUri, openCommentAtLine) => {
    var context = React.useContext(FileCommentLineOpenerContext);
    React.useEffect(() => {
      if (context) {
        var openersMap = context.current;
        openersMap.set(fileUri, openCommentAtLine);
        return () => {
          openersMap.delete(fileUri);
        };
      }
    }, [context, fileUri, openCommentAtLine]);
  };
  useResolvedCommentRanges = (containerRef, fileContents, comments) => {
    var [collectedText, setCollectedText] = React.useState({
        fullText: "",
        textNodes: [],
      }),
      [layoutTick, setLayoutTick] = React.useState(0);
    React.useEffect(() => {
      var container = containerRef.current;
      if (container) {
        var debounceTimer,
          scheduleUpdate = () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
              setLayoutTick((prevTick) => prevTick + 1);
            }, 50);
          },
          resizeObserver = new ResizeObserver(scheduleUpdate);
        resizeObserver.observe(container);
        var mutationObserver = new MutationObserver((mutations) => {
          if (
            mutations.some((item) => {
              a: {
                item = item.target;
                if (selectionOverrideRegistry.size !== 0)
                  for (u of selectionOverrideRegistry.keys())
                    if (u.contains(item)) {
                      var u = true;
                      break a;
                    }
                u = false;
              }
              return u;
            })
          ) {
            scheduleUpdate();
          }
        });
        mutationObserver.observe(container, {
          childList: true,
          subtree: true,
        });
        return () => {
          clearTimeout(debounceTimer);
          resizeObserver.disconnect();
          mutationObserver.disconnect();
        };
      }
    }, [containerRef]);
    React.useEffect(() => {
      var { fullText: fullText, textNodes: textNodes } = collectElementTextNodes(containerRef);
      setCollectedText({
        fullText: fullText,
        textNodes: textNodes,
      });
    }, [containerRef, fileContents, layoutTick]);
    return React.useMemo(() => {
      var fullText = collectedText.fullText,
        textNodes = collectedText.textNodes,
        container = containerRef.current;
      if (!container) return [];
      var resolvedRanges = [],
        lineElements = container.querySelectorAll("[data-line-start]"),
        hasCustomSelectionProviders = getCustomSelectionProviders(container).length > 0;
      for (let comment of comments) {
        var cardTop = comment.initialPositioning.textSelection,
          start = findTextAnchorOffset(cardTop, fullText, comment.initialPositioning);
        if (start !== null)
          cardTop = {
            start: start,
            end: start + cardTop.length,
          };
        else if (hasCustomSelectionProviders)
          a: {
            start = fullText;
            var v = comment.initialPositioning,
              overlayRects = cardTop.indexOf("\n"),
              x = cardTop.lastIndexOf("\n");
            if (overlayRects === -1) {
              cardTop = null;
              break a;
            }
            overlayRects = cardTop.slice(0, Math.min(overlayRects, 80));
            x = cardTop.slice(Math.max(x + 1, cardTop.length - 80));
            if (!overlayRects.trim() || !x.trim()) {
              cardTop = null;
              break a;
            }
            let tailStartOffset = cardTop.length - x.length;
            var start2 = findTextAnchorOffset(overlayRects, start, {
              beforeText: v.beforeText,
              afterText: cardTop.slice(
                overlayRects.length,
                Math.min(tailStartOffset, overlayRects.length + 50)
              ),
            });
            if (start2 === null) {
              cardTop = null;
              break a;
            }
            var z = start2 + overlayRects.length;
            cardTop = findTextAnchorOffset(x, start.slice(z), {
              beforeText: cardTop.slice(
                Math.max(overlayRects.length, tailStartOffset - 50),
                tailStartOffset
              ),
              afterText: v.afterText,
            });
            cardTop =
              cardTop === null
                ? null
                : {
                    start: start2,
                    end: z + cardTop + x.length,
                  };
          }
        else cardTop = null;
        if (cardTop === null) {
          cardTop = resolvedRanges;
          start = cardTop.push;
          a: {
            overlayRects = comment.initialPositioning.startLine;
            x = comment.initialPositioning.endLine;
            v = [];
            for (let lineElement of Array.from(lineElements)) {
              start2 = parseInt(lineElement.getAttribute("data-line-start") || "0", 10);
              z = parseInt(lineElement.getAttribute("data-line-end") || "0", 10);
              if (start2 <= x && z >= overlayRects) v.push(lineElement);
            }
            if (v.length === 0) {
              v = {
                commentId: comment.id,
                overlayRects: [],
                cardTop: (overlayRects - 1) * 20,
                matchedInText: false,
              };
              break a;
            }
            overlayRects = [];
            x = container.getBoundingClientRect();
            start2 = Infinity;
            for (let matchedElement of v) {
              v = matchedElement.getBoundingClientRect();
              v = new DOMRect(
                v.left - x.left + container.scrollLeft,
                v.top - x.top + container.scrollTop,
                v.width,
                v.height
              );
              overlayRects.push(v);
              start2 = Math.min(start2, v.top);
            }
            v = {
              commentId: comment.id,
              overlayRects: overlayRects,
              cardTop: start2,
              matchedInText: false,
            };
          }
          start.call(cardTop, v);
          continue;
        }
        start = createRangeFromTextOffsets(textNodes, cardTop.start, cardTop.end);
        cardTop = getRelativeScrollTop(start, container);
        start = getRangeOverlayRects(start, container);
        resolvedRanges.push({
          commentId: comment.id,
          cardTop: cardTop,
          overlayRects: start,
          matchedInText: true,
        });
      }
      return resolvedRanges;
    }, [comments, containerRef, collectedText]);
  };
  useCommentOverlayHover = (ranges, containerRef, onCommentHover) => {
    var ref = React.useRef(null);
    React.useEffect(() => {
      var container = containerRef.current;
      if (container) {
        var handleMouseMove = (event) => {
            var current = container.getBoundingClientRect(),
              relativeX = event.clientX - current.left;
            event = event.clientY - current.top;
            current = null;
            for (let range of ranges) {
              for (let rect of range.overlayRects)
                if (
                  relativeX >= rect.left &&
                  relativeX <= rect.left + rect.width &&
                  event >= rect.top &&
                  event <= rect.top + rect.height
                ) {
                  current = range.commentId;
                  break;
                }
              if (current) break;
            }
            if (current !== ref.current) {
              ref.current = current;
              onCommentHover(current);
            }
          },
          handleMouseLeave = () => {
            if (ref.current !== null) {
              ref.current = null;
              onCommentHover(null);
            }
          };
        container.addEventListener("mousemove", handleMouseMove);
        container.addEventListener("mouseleave", handleMouseLeave);
        return () => {
          container.removeEventListener("mousemove", handleMouseMove);
          container.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    }, [ranges, containerRef, onCommentHover]);
  };
  GutterCommentTrigger = ({
    selectionAreaRef: selectionAreaRef,
    disabled: disabled,
    handleStartComment: handleStartComment,
  }) => {
    var {
        hoveredElement: hoveredElement,
        cancelHoverTimeout: cancelHoverTimeout,
        scheduleHoverClear: scheduleHoverClear,
      } = useHoveredSelectableElement(selectionAreaRef, {
        disabled: disabled,
        persistOnElementLeave: true,
      }),
      id = useStableUuid();
    useCommandHandler(
      !disabled && hoveredElement ? "artifactStartComment" : undefined,
      () => {
        if (hoveredElement) {
          handleStartComment(hoveredElement);
        }
      },
      undefined,
      {
        canExecute: () =>
          !isEditableElement(document.activeElement) &&
          !!selectionAreaRef.current?.matches(":hover"),
      }
    );
    disabled = (disabled = useKeybindingLabel("artifactStartComment"))
      ? `Comment (${disabled})`
      : "Comment";
    return hoveredElement ? (
      <>
        <GutterHoverCommentButton
          className="absolute left-0.5 z-30"
          style={{
            left: "auto",
            right: 4,
            top: hoveredElement.localRect.top,
          }}
          data-comment-button="true"
          onClick={() => {
            handleStartComment(hoveredElement);
          }}
          onMouseEnter={cancelHoverTimeout}
          onMouseLeave={scheduleHoverClear}
          data-tooltip-id={id}
        />
        <CompactTooltipBaseUi id={id} content={disabled} />
      </>
    ) : null;
  };
  CommentOverlayList = ({ ranges: ranges, hoveredCommentId: hoveredCommentId }) => (
    <>
      {ranges.map((range) => (
        <CommentOverlayRects
          key={range.commentId}
          range={range}
          isHovered={hoveredCommentId === range.commentId}
        />
      ))}
    </>
  );
  CommentOverlayRects = ({ range: range, isHovered = false }) => (
    <>
      {range.overlayRects.map((overlayRect, index) => (
        <div
          key={`${range.commentId}-${index}`}
          data-testid="comment-overlay-rect"
          className={joinClassNames(
            "absolute pointer-events-none transition-opacity duration-150 bg-primary",
            isHovered ? "opacity-40" : "opacity-20"
          )}
          style={{
            left: overlayRect.left,
            top: overlayRect.top,
            width: overlayRect.width,
            height: overlayRect.height,
            zIndex: -1,
          }}
        />
      ))}
    </>
  );
  CommentableContent = ({
    children: children,
    submitComment: submitComment,
    fileUri: fileUri,
    fileContents: fileContents,
    isArtifact: isArtifact,
    isSingleFile: isSingleFile,
    activeCommentTarget: activeCommentTarget,
    onActiveCommentTargetFocused: onActiveCommentTargetFocused,
    ...restProps
  }) => {
    isSingleFile = isArtifact ? "artifact" : isSingleFile ? "single_diff" : "file_preview";
    var ref = React.useRef(null),
      selectionAreaRef = React.useRef(null),
      { activeDraftSelection: activeDraftSelection, draftAnchor: draftAnchor } =
        useResolvedDraftSelection(fileUri, selectionAreaRef, isSingleFile),
      [draftComment, setDraftComment] = React.useState(null),
      ref2 = React.useRef(false);
    React.useEffect(() => {
      if (activeDraftSelection && !ref2.current) {
        setDraftComment(activeDraftSelection);
        ref2.current = true;
      }
    }, [activeDraftSelection]);
    useOnCommentScopeChange(() => {
      ref2.current = false;
      setDraftComment(null);
    });
    var [containerWidth, setContainerWidth] = React.useState(480),
      y = React.useCallback(() => {
        if (selectionAreaRef.current) {
          setContainerWidth(selectionAreaRef.current.clientWidth);
        }
      }, []),
      { observe: observe, unobserve: unobserve } = useResizeObserver(y);
    React.useEffect(() => {
      var selectionArea = selectionAreaRef.current;
      if (selectionArea) {
        observe(selectionArea);
        setContainerWidth(selectionArea.clientWidth);
        return () => {
          unobserve(selectionArea);
        };
      }
    }, [observe, unobserve]);
    var pendingComments = restProps.pendingComments;
    y = React.useMemo(
      () =>
        draftComment &&
        selectionAreaRef.current &&
        getCustomSelectionProviders(selectionAreaRef.current).length > 0
          ? [
              ...pendingComments,
              {
                id: "\x00open",
                comment: "",
                initialPositioning: draftComment.context,
              },
            ]
          : pendingComments,
      [pendingComments, draftComment]
    );
    var resolvedCommentRanges = useResolvedCommentRanges(selectionAreaRef, fileContents, y),
      [ranges, draftRange] = React.useMemo(() => {
        var openRange = resolvedCommentRanges.find((item) => item.commentId === "\x00open");
        return openRange
          ? [resolvedCommentRanges.filter((item) => item.commentId !== "\x00open"), openRange]
          : [resolvedCommentRanges, undefined];
      }, [resolvedCommentRanges]);
    y =
      (fileContents = React.useMemo(
        () =>
          draftComment
            ? draftRange?.matchedInText && draftRange.overlayRects.length > 0
              ? draftRange.overlayRects
              : draftComment.overlayRects
            : null,
        [draftComment, draftRange]
      )) && fileContents !== draftComment?.overlayRects
        ? Math.max(...fileContents.map((item) => item.bottom))
        : draftComment?.localRect.bottom;
    var value = React.useMemo(() => {
        var positionings = pendingComments.map((item) => item.initialPositioning);
        if (draftAnchor) {
          positionings.push(draftAnchor);
        }
        if (draftComment) {
          positionings.push(draftComment.context);
        }
        return toLineSpanRanges(positionings);
      }, [pendingComments, draftAnchor, draftComment]),
      [hoveredCommentId, handleCommentHover] = React.useState(null),
      handleCancel = React.useMemo(() => {
        var map = new Map();
        for (let pendingComment of pendingComments) map.set(pendingComment.id, 28);
        return map;
      }, [pendingComments]),
      adjustedCommentPositions = useAdjustedCommentPositions(ranges, handleCancel);
    useCommentOverlayHover(ranges, selectionAreaRef, handleCommentHover);
    var handleStartComment = React.useCallback((selectionTarget) => {
        ref2.current = true;
        var element = selectionTarget.element;
        setDraftComment({
          ...selectionTarget,
          element: element.isConnected ? element.cloneNode(true) : element,
        });
      }, []),
      createSelectionTarget = React.useCallback((element) => {
        var textSelection = selectionAreaRef.current;
        if (!textSelection) return null;
        var boundingClientRect = element.getBoundingClientRect(),
          startLine = textSelection.getBoundingClientRect(),
          globalTop = boundingClientRect.top + window.scrollY,
          globalLeft = boundingClientRect.left + window.scrollX,
          top = boundingClientRect.top,
          left = boundingClientRect.left,
          localRect = globalTop - startLine.top,
          localLeft = globalLeft - startLine.left;
        startLine = getElementStartLine(element, textSelection);
        var endLine = getElementEndLine(element, textSelection),
          { beforeText: beforeText, afterText: afterText } = getElementSurroundingText(
            element,
            textSelection
          );
        textSelection = extractSelectableText(element);
        localRect = new DOMRect(
          localLeft,
          localRect,
          boundingClientRect.width,
          boundingClientRect.height
        );
        return {
          element: element,
          globalRect: new DOMRect(
            globalLeft,
            globalTop,
            boundingClientRect.width,
            boundingClientRect.height
          ),
          localRect: localRect,
          viewportRect: new DOMRect(left, top, boundingClientRect.width, boundingClientRect.height),
          overlayRects: [localRect],
          context: {
            startLine: startLine,
            endLine: endLine,
            beforeText: beforeText,
            afterText: afterText,
            textSelection: textSelection,
          },
        };
      }, []);
    handleCancel = React.useCallback(
      (lineNumber) => {
        var selectionArea = selectionAreaRef.current;
        if (
          selectionArea &&
          (lineNumber =
            selectionArea.querySelector(`[data-line-number="${lineNumber}"]`) ??
            selectionArea.querySelector(`[data-line-start="${lineNumber}"]`)) &&
          (lineNumber = createSelectionTarget(lineNumber))
        ) {
          handleStartComment(lineNumber);
        }
      },
      [createSelectionTarget, handleStartComment]
    );
    useRegisterFileCommentOpener(fileUri, handleCancel);
    handleCancel = () => {
      ref2.current = true;
      setDraftComment(null);
    };
    var handleSubmit = (commentText) => {
        if (draftComment) {
          ref2.current = true;
          submitComment(draftComment, commentText);
          setDraftComment(null);
        }
      },
      {
        selection: selection,
        clearSelection: clearSelection,
        checkSelection: checkSelection,
        showSelection: showSelection,
      } = useTextSelection(selectionAreaRef),
      selectAllInView = React.useCallback(() => {
        var selectionArea = selectionAreaRef.current;
        if (selectionArea) {
          var caretRect;
          if (
            (caretRect = window.getSelection()) &&
            caretRect.rangeCount !== 0 &&
            caretRect.isCollapsed &&
            caretRect.anchorNode &&
            selectionArea.contains(caretRect.anchorNode)
          ) {
            caretRect = caretRect.getRangeAt(0).getBoundingClientRect();
            caretRect =
              caretRect.top !== 0 || caretRect.left !== 0 || caretRect.height !== 0
                ? caretRect
                : null;
          } else {
            caretRect = null;
          }
          var S = document.createRange();
          S.selectNodeContents(selectionArea);
          var aa = window.getSelection();
          aa?.removeAllRanges();
          aa?.addRange(S);
          if ((S = createSelectionTarget(selectionArea))) {
            aa = {
              ...S.context,
            };
            var lineRange = {
              ...getContainerLineRange(selectionArea),
            };
            if (getCustomSelectionProviders(selectionArea).length > 0) {
              if (getCustomSelectionProviders(selectionArea).length > 0) {
                var textSelection = document.createRange();
                textSelection.selectNodeContents(selectionArea);
                textSelection = (
                  getVirtualizedRangeText(textSelection) ??
                  getRangeVisibleText(textSelection, false)
                ).trim();
              } else textSelection = getElementVisibleText(selectionArea, true);
            } else textSelection = S.context.textSelection;
            showSelection({
              ...S,
              context: {
                ...aa,
                ...lineRange,
                textSelection: textSelection,
              },
              popupAnchor: computeSelectionPopupAnchor(selectionArea, caretRect),
            });
          } else checkSelection();
        }
      }, [createSelectionTarget, checkSelection, showSelection]),
      keybindingMatcher = useKeybindingMatcher("selectAllInView"),
      handleKeyDown = React.useCallback(
        (event) => {
          if (!isEditableElement(event.target) && keybindingMatcher(event.nativeEvent)) {
            event.preventDefault();
            event.stopPropagation();
            selectAllInView();
          }
        },
        [selectAllInView, keybindingMatcher]
      ),
      handlePointerDown = React.useCallback((event) => {
        if (!isEditableElement(event.target)) {
          ref.current?.focus({
            preventScroll: true,
          });
        }
      }, []);
    return (
      <div
        ref={ref}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onMouseDown={handlePointerDown}
        className="relative w-full h-full flex justify-center outline-none"
      >
        <div
          ref={selectionAreaRef}
          data-testid="commentable-content"
          className={joinClassNames(
            "relative min-w-0 grow h-fit isolate",
            isArtifact ? "max-w-[var(--max-artifact-width,56rem)] pl-3 pr-8" : "pl-2"
          )}
          style={
            isArtifact
              ? {
                  "--md-table-bleed-skew": "calc((2rem - 0.75rem) / 2)",
                }
              : undefined
          }
        >
          {draftComment !== null && (
            <>
              {(fileContents ?? []).map((item, index) => (
                <div
                  key={index}
                  className="absolute bg-primary opacity-20 pointer-events-none"
                  style={{
                    left: item.left,
                    top: item.top,
                    width: item.width,
                    height: item.height,
                    zIndex: -1,
                  }}
                />
              ))}
            </>
          )}
          <CommentOverlayList ranges={ranges} hoveredCommentId={hoveredCommentId ?? undefined} />
          <CommentLineRangesContext.Provider value={value}>
            {children}
          </CommentLineRangesContext.Provider>
          <div data-find-ignore="true">
            <GutterCommentTrigger
              selectionAreaRef={selectionAreaRef}
              disabled={!!selection}
              handleStartComment={handleStartComment}
            />
            <SelectionPopup
              handleStartComment={handleStartComment}
              selectionAreaRef={selectionAreaRef}
              selection={selection}
              clearSelection={clearSelection}
              fileUri={fileUri}
              supportsLineNumbers={isSingleFile === "single_diff"}
            />
            {draftComment !== null && (
              <>
                <CommentBox
                  absolutePositioning={{
                    left: 12,
                    right: 12,
                    top: (y ?? 0) + 8,
                  }}
                  onCancel={handleCancel}
                  onSubmit={handleSubmit}
                  fileUri={fileUri}
                  positioningMetadata={{
                    surface: isSingleFile,
                    selectionContext: draftComment.context,
                  }}
                  layout="floating"
                />
              </>
            )}
          </div>
        </div>
        {ranges.length > 0 && (
          <div className="relative w-6 shrink-0" data-find-ignore="true">
            {ranges.map((item) => (
              <CommentBubble
                key={item.commentId}
                commentId={item.commentId}
                top={adjustedCommentPositions.get(item.commentId) ?? item.cardTop}
                isHovered={hoveredCommentId === item.commentId}
                onCommentHover={handleCommentHover}
                pendingComments={restProps.pendingComments}
                editComment={restProps.editComment}
                removeComment={restProps.removeComment}
                popoverWidth={Math.min(480, containerWidth - 24)}
                activeCommentTarget={activeCommentTarget}
                onActiveCommentTargetFocused={onActiveCommentTargetFocused}
                fileUri={fileUri}
              />
            ))}
          </div>
        )}
      </div>
    );
  };
  InlineCommentSpacer = ({
    lineNumberWidth: lineNumberWidth,
    sideBySide = false,
    side: side,
    marginClass = "mr-4",
    children: children,
  }) => {
    var style = React.useMemo(
      () =>
        sideBySide
          ? {
              width: "50%",
              marginLeft: side === "modified" ? "50%" : "0%",
              boxSizing: "border-box",
              paddingLeft: side === "modified" ? "8px" : "0px",
              paddingRight: side === "original" ? "8px" : "0px",
            }
          : {
              width: "100%",
            },
      [sideBySide, side]
    );
    return (
      <div className="flex flex-row w-full" style={style}>
        <div
          data-testid="comment-spacer"
          className={`font-mono text-sm flex-shrink-0 ${marginClass}`}
          style={{
            width: lineNumberWidth,
          }}
        />
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    );
  };
  CommentImagePreview = ({ imageSelection: imageSelection }) =>
    (imageSelection = imageSelection.croppedMedia) ? (
      <div className="flex flex-col gap-1 rounded-sm border border-border p-2">
        <img
          src={getInlineMediaDataUrl(imageSelection)}
          alt="image for comment"
          className="!max-w-32 !max-h-32 rounded-sm object-contain"
        />
      </div>
    ) : null;
  CommentTextQuote = ({ textSelection: textSelection, displayText: displayText }) => {
    textSelection = displayText ?? textSelection.content;
    return (
      <div className="whitespace-pre-wrap border-l-2 border-border pl-2 text-sm text-muted-foreground">
        {textSelection.length > 100 ? textSelection.substring(0, 100) + "..." : textSelection}
      </div>
    );
  };
  SelectionCommentCard = ({ comment: comment }) => {
    var selectionPreviews = React.useMemo(() => {
      if (comment.scope.case !== "selections") return [];
      var isHttpArtifact = isHttpUrl(comment.artifactUri);
      return comment.scope.value.selections.map((selection, index) => {
        switch (selection.selection.case) {
          case "textSelection":
            let parsedElement = isHttpArtifact
              ? parseElementSelectionContent(selection.selection.value.content)
              : null;
            return (
              <CommentTextQuote
                key={index}
                textSelection={selection.selection.value}
                displayText={
                  parsedElement ? parsedElement.text || parsedElement.locator : undefined
                }
              />
            );
          case "imageSelection":
            return <CommentImagePreview key={index} imageSelection={selection.selection.value} />;
          default:
            return null;
        }
      });
    }, [comment]);
    return comment.scope.case !== "selections" ? null : (
      <div className="flex flex-col gap-1 rounded-sm border border-border p-2">
        {selectionPreviews}
        <p className="whitespace-pre-wrap text-foreground">{comment.comment}</p>
      </div>
    );
  };
  ArtifactApprovalBadge = ({ approvalStatus: approvalStatus }) => {
    if (approvalStatus === codeiumCommonPb.ArtifactApprovalStatus.UNSPECIFIED) return null;
    var label =
      approvalStatus === codeiumCommonPb.ArtifactApprovalStatus.APPROVED
        ? "Approved"
        : "Requested changes";
    return (
      <span
        className={joinClassNames(
          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-sm font-medium",
          approvalStatus === codeiumCommonPb.ArtifactApprovalStatus.APPROVED
            ? "bg-green-500/20 border-green-500/50"
            : "bg-red-500/20 border-red-500/50"
        )}
      >
        {label}
      </span>
    );
  };
  ArtifactCommentGroup = ({ fileGroup: fileGroup, ArtifactPill: ArtifactPill }) => {
    var uri = fileGroup.uri,
      comments = fileGroup.comments,
      {
        artifactLevelApprovalStatus: artifactLevelApprovalStatus,
        artifactLevelComment: artifactLevelComment,
        artifactLevelImages: artifactLevelImages,
        selectionComments: selectionComments,
      } = React.useMemo(() => {
        var artifactLevelComments = [],
          artifactLevelImages = [],
          artifactLevelApprovalStatus = codeiumCommonPb.ArtifactApprovalStatus.UNSPECIFIED;
        comments.forEach((item) => {
          if (item.scope.case === "fullFile") {
            artifactLevelApprovalStatus = item.approvalStatus;
            artifactLevelComments.push(item.comment);
            if (item.scope.value.media) {
              artifactLevelImages.push(item.scope.value.media);
            }
          }
        });
        var selectionComments = comments.filter((item) => item.scope.case !== "fullFile");
        return {
          artifactLevelApprovalStatus: artifactLevelApprovalStatus,
          artifactLevelComment: artifactLevelComments.join("\n"),
          artifactLevelImages: artifactLevelImages,
          selectionComments: selectionComments,
        };
      }, [comments]);
    fileGroup = (
      <div className="mt-1 space-y-2">
        {selectionComments.map((comment, index) => (
          <SelectionCommentCard key={index} comment={comment} />
        ))}
      </div>
    );
    return (
      <div className="flex flex-col space-y-1">
        <span className="flex w-full flex-row flex-wrap items-center gap-x-1.5">
          <ArtifactApprovalBadge approvalStatus={artifactLevelApprovalStatus} />
          {React.createElement(ArtifactPill, {
            sourceUri: uri,
          })}
          {artifactLevelComment}
        </span>
        {artifactLevelImages.length > 0 && (
          <div className="flex w-full flex-row flex-wrap items-center gap-x-1.5">
            {artifactLevelImages.map((item, index) => (
              <img
                key={index}
                src={getInlineMediaDataUrl(item)}
                alt="image for artifact level comment"
                className="!max-w-32 !max-h-32 rounded-sm border border-border object-contain"
              />
            ))}
          </div>
        )}
        {selectionComments.length > 0 &&
          (selectionComments.length > 3 ? (
            <CollapsibleSection
              title={`${selectionComments.length} comments`}
              defaultIsOpen={false}
            >
              {fileGroup}
            </CollapsibleSection>
          ) : (
            fileGroup
          ))}
      </div>
    );
  };
  ArtifactCommentsList = ({ comments: comments, ArtifactPill: ArtifactPill }) => {
    var fileGroups = React.useMemo(() => {
        if (comments.length === 0) return [];
        var map = new Map();
        comments.forEach((item) => {
          var h = item.artifactUri || "";
          if (!map.has(h)) {
            map.set(h, []);
          }
          if ((h = map.get(h))) {
            h.push(item);
          }
        });
        return Array.from(map.entries())
          .map(([uri, comments]) => ({
            uri: uri,
            comments: comments,
          }))
          .sort((groupA, groupB) => groupA.uri.localeCompare(groupB.uri));
      }, [comments]),
      renderedGroups = React.useMemo(
        () =>
          fileGroups.map((fileGroup) => (
            <ArtifactCommentGroup
              key={fileGroup.uri}
              fileGroup={fileGroup}
              ArtifactPill={ArtifactPill}
            />
          )),
        [fileGroups, ArtifactPill]
      );
    return fileGroups.length === 0 ? null : <div className="space-y-2">{renderedGroups}</div>;
  };
  FileCommentItem = ({
    fileCommentInfo: fileCommentInfo,
    fileUri: fileUri,
    FileCommentRenderer: FileCommentRenderer,
  }) => {
    var selection = fileCommentInfo.selection,
      imageSelection = fileCommentInfo.imageSelection;
    return selection || imageSelection ? (
      <div className="gap-2">
        {imageSelection ? (
          <CommentImagePreview imageSelection={imageSelection} />
        ) : FileCommentRenderer ? (
          React.createElement(FileCommentRenderer, {
            fileCommentInfo: fileCommentInfo,
            fileUri: fileUri,
          })
        ) : (
          selection && <CommentTextQuote textSelection={selection} />
        )}
        <p className="whitespace-pre-wrap text-foreground">{fileCommentInfo.comment}</p>
      </div>
    ) : null;
  };
  FileCommentGroup = ({
    fileCommentInfos: fileCommentInfos,
    fileUri: fileUri,
    FilePill: FilePill,
    FileCommentRenderer: FileCommentRenderer,
  }) => (
    <div className="flex flex-col space-y-1">
      <span className="flex w-full flex-row flex-wrap items-center gap-x-1.5">
        {React.createElement(FilePill, {
          fileUri: fileUri,
        })}
      </span>
      <div className="mt-1 space-y-2">
        {fileCommentInfos.map((fileCommentInfo, index) => (
          <FileCommentItem
            key={index}
            fileCommentInfo={fileCommentInfo}
            fileUri={fileUri}
            FileCommentRenderer={FileCommentRenderer}
          />
        ))}
      </div>
    </div>
  );
  FileCommentsList = ({
    comments: comments,
    FilePill: FilePill,
    FileCommentRenderer: FileCommentRenderer,
  }) => {
    var renderedGroups = React.useMemo(
      () =>
        comments.map((item) => (
          <FileCommentGroup
            key={item.fileUri}
            fileUri={item.fileUri}
            fileCommentInfos={item.fileCommentInfos}
            FilePill={FilePill}
            FileCommentRenderer={FileCommentRenderer}
          />
        )),
      [comments, FileCommentRenderer, FilePill]
    );
    return comments.length === 0 ? null : <div className="space-y-2">{renderedGroups}</div>;
  };
  FileDiffCommentItem = ({
    diffCommentInfo: diffCommentInfo,
    fileUri: fileUri,
    DiffCommentRenderer: DiffCommentRenderer,
  }) => (
    <div className="gap-2">
      {DiffCommentRenderer &&
        React.createElement(DiffCommentRenderer, {
          diffCommentInfo: diffCommentInfo,
          fileUri: fileUri,
        })}
      <p className="whitespace-pre-wrap text-foreground">{diffCommentInfo.comment}</p>
    </div>
  );
  FileDiffCommentGroup = ({
    diffCommentInfos: diffCommentInfos,
    fileUri: fileUri,
    FileDiffPill: FileDiffPill,
    DiffCommentRenderer: DiffCommentRenderer,
  }) => (
    <div className="flex flex-col space-y-1">
      <span className="flex w-full flex-row flex-wrap items-center gap-x-1.5">
        {React.createElement(FileDiffPill, {
          fileUri: fileUri,
        })}
      </span>
      <div className="mt-1 space-y-2">
        {diffCommentInfos.map((diffCommentInfo, index) => (
          <FileDiffCommentItem
            key={index}
            diffCommentInfo={diffCommentInfo}
            fileUri={fileUri}
            DiffCommentRenderer={DiffCommentRenderer}
          />
        ))}
      </div>
    </div>
  );
  FileDiffCommentsList = ({
    comments: comments,
    FileDiffPill: FileDiffPill,
    DiffCommentRenderer: DiffCommentRenderer,
  }) => {
    var renderedGroups = React.useMemo(
      () =>
        comments.map((item) => (
          <FileDiffCommentGroup
            key={item.fileUri}
            fileUri={item.fileUri}
            diffCommentInfos={item.diffCommentInfos}
            FileDiffPill={FileDiffPill}
            DiffCommentRenderer={DiffCommentRenderer}
          />
        )),
      [comments, DiffCommentRenderer, FileDiffPill]
    );
    return comments.length === 0 ? null : <div className="space-y-2">{renderedGroups}</div>;
  };
  ReviewCommentsModal = ({
    isOpen: isOpen,
    onClose: handleClose,
    artifactComments: artifactComments,
    fileDiffComments: fileDiffComments,
    fileComments: fileComments,
  }) => (
    <Modal isOpen={isOpen} onClose={handleClose} className="max-h-[80vh] overflow-y-auto">
      <div data-testid="comments-modal">
        <div className="flex items-center justify-between mb-3">
          <ModalTitle>Comments</ModalTitle>
          <Button
            data-testid="comments-modal-close"
            variant="ghost"
            size="icon"
            onClick={handleClose}
            aria-label="Close"
          >
            <SymbolIcon name="close" size={16} />
          </Button>
        </div>
        <div className="flex flex-col gap-3">
          {artifactComments.length > 0 && (
            <div data-testid="comments-modal-section-artifact">
              <h3 className="font-medium mb-2 text-secondary-foreground">Artifact Comments</h3>
              <ArtifactCommentsList
                comments={artifactComments}
                ArtifactPill={(props) => <ReviewArtifactPill {...props} onClose={handleClose} />}
              />
            </div>
          )}
          {fileDiffComments.length > 0 && (
            <div data-testid="comments-modal-section-file-diff">
              <h3 className="font-medium mb-2 text-secondary-foreground">File Diff Comments</h3>
              <FileDiffCommentsList
                comments={fileDiffComments}
                FileDiffPill={(props) => <ReviewFileDiffPill {...props} onClose={handleClose} />}
                DiffCommentRenderer={DiffCommentRenderer}
              />
            </div>
          )}
          {fileComments.length > 0 && (
            <div data-testid="comments-modal-section-file">
              <h3 className="font-medium mb-2 text-secondary-foreground">File Comments</h3>
              <FileCommentsList
                comments={fileComments}
                FilePill={(props) => <ReviewFilePill {...props} onClose={handleClose} />}
                FileCommentRenderer={FileCommentRenderer}
              />
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
  DiffCommentRenderer = ({ fileUri: fileUri, diffCommentInfo: diffCommentInfo }) => {
    var language = React.useMemo(() => resolveLanguageFromPath(parseUri(fileUri).path), [fileUri]),
      originalSelection = diffCommentInfo.originalSelection;
    diffCommentInfo = diffCommentInfo.modifiedSelection;
    var { tokenizationService: tokenizationService } = useCortexStepHandler();
    return (
      <div className="border rounded-md p-2">
        <StringOrImageDiffView
          tokenizationService={tokenizationService}
          language={language}
          fileUri={fileUri}
          originalContents={originalSelection?.content ?? ""}
          modifiedContents={diffCommentInfo?.content ?? ""}
          options={{
            startOriginalLine: originalSelection?.startLine,
            startModifiedLine: diffCommentInfo?.startLine,
          }}
        />
      </div>
    );
  };
  FileCommentRenderer = ({ fileUri: fileUri, fileCommentInfo: fileCommentInfo }) => {
    var languageId = React.useMemo(
        () => resolveLanguageFromPath(parseUri(fileUri).path),
        [fileUri]
      ),
      { tokenizationService: tokenizationService } = useCortexStepHandler();
    return (
      <div className="border rounded-md p-2">
        <CodeBlock
          tokenizationService={tokenizationService}
          languageId={languageId}
          code={fileCommentInfo.selection?.content ?? ""}
        />
      </div>
    );
  };
  ReviewArtifactPill = ({ sourceUri: sourceUri, onClose: onClose }) => {
    var { artifactsDir: artifactsDir, stepHandler: { openFile: openFile } = {} } =
      useCortexStepHandler();
    return (
      <IconPill
        artifactsDir={artifactsDir}
        fileUri={sourceUri}
        openUri={() => {
          openFile?.(sourceUri);
          onClose();
        }}
      />
    );
  };
  ReviewFileDiffPill = ({ fileUri: fileUri, onClose: onClose }) => {
    var { stepHandler: { openFile: openFile } = {} } = useCortexStepHandler();
    return (
      <IconPill
        iconOverride={
          <SymbolIcon name="fork_right" className="w-3.5 h-3.5 text-muted-foreground" />
        }
        fileUri={fileUri}
        openUri={() => {
          openFile?.(fileUri);
          onClose();
        }}
      />
    );
  };
  ReviewFilePill = ({ fileUri: fileUri, onClose: onClose }) => {
    var { stepHandler: { openFile: openFile } = {} } = useCortexStepHandler();
    return (
      <IconPill
        fileUri={fileUri}
        openUri={() => {
          openFile?.(fileUri);
          onClose();
        }}
      />
    );
  };
  USER_SELECT_CLASS_REGEX = /\bselect-(?:none|text|all|auto)\b/;
  UserMessageItems = ({
    items: items,
    className: className,
    listClassName: listClassName,
    renderLists = false,
  }) => {
    var {
        artifactsDir: artifactsDir,
        stepHandler: stepHandler,
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
      } = useCortexStepHandler(),
      context = React.useContext(BrowserPaneContext),
      value = React.useMemo(
        () => ({
          ...context,
          isBrowserPaneAvailable: !!(context.isOverridden
            ? context.isBrowserPaneAvailable
            : isBrowserPaneAvailable || context.isBrowserPaneAvailable),
          openUrlInBrowserPane: context.isOverridden
            ? context.openUrlInBrowserPane
            : (openUrlInBrowserPane ?? context.openUrlInBrowserPane),
          linkWrapper: context.linkWrapper ?? LinkWrapper,
        }),
        [context, isBrowserPaneAvailable, openUrlInBrowserPane]
      ),
      openUri = (uri, event, linkOptions, isDirectory) => {
        stepHandler?.openFile(uri, undefined, undefined, {
          event: event,
          useExternalBrowser: !(
            !linkOptions?.useExternalBrowser && linkOptions?.target !== "external"
          ),
          target: linkOptions?.target,
          isDirectory: isDirectory,
        });
      },
      renderTextWithLinks = (value, keyPrefix) =>
        splitTextWithLinks(value).map((item, index) =>
          item.href ? (
            <MarkdownLink
              key={`${keyPrefix}-u-${index}`}
              href={item.href}
              openUri={openUri}
              artifactsDir={artifactsDir}
            >
              {item.text}
            </MarkdownLink>
          ) : (
            item.text
          )
        ),
      renderChunks = (items, keyPrefix) =>
        items.map((item, index) => {
          item = item.chunk;
          if (item.case === "text")
            return (
              <React.Fragment key={`${keyPrefix}-${index}`}>
                {renderTextWithLinks(item.value, `${keyPrefix}-${index}`)}
              </React.Fragment>
            );
          var value = item.value;
          return (
            <bdi
              key={`${keyPrefix}-${index}`}
              className="context-scope-mention"
              data-quotable-inline="true"
            >
              <ContextScopeItemPill
                item={value}
                artifactsDir={artifactsDir}
                openUri={(uri, event, linkOptions) => {
                  openUri(uri, event, linkOptions, value?.scopeItem?.case === "directory");
                }}
                openWorkflow={stepHandler?.openWorkflow}
                openConversation={stepHandler?.openConversation}
              />
            </bdi>
          );
        }),
      renderLines = (lines, index2) =>
        lines.some((item) => item.length > 0) ? (
          lines.map((item, index) => (
            <React.Fragment key={`${index2}-l-${index}`}>
              {index > 0 && "\n"}
              {item.length === 0 && index === lines.length - 1 ? (
                <br />
              ) : (
                renderChunks(item, `${index2}-l-${index}`)
              )}
            </React.Fragment>
          ))
        ) : (
          <br />
        ),
      renderList = (listBlock, depth, keyPrefix) => {
        var isOrdered = listBlock.listType === "number",
          className = isOrdered
            ? Math.max(
                listBlock.start,
                ...listBlock.entries.map((entry) => (entry.type === "item" ? entry.value : 0))
              )
            : 0;
        className = joinClassNames(
          depth === 0 && isOrdered
            ? className >= 1e3
              ? "ps-12"
              : className >= 100
                ? "ps-9"
                : "ps-6"
            : "ps-6",
          "m-0",
          getNestedListStyleClass(listBlock.listType, depth)
        );
        var listItems = listBlock.entries.map((entry, index) => {
          index = `${keyPrefix}-i-${index}`;
          return entry.type === "list" ? (
            <li key={index} className="list-none m-0">
              {renderList(entry, depth + 1, index)}
            </li>
          ) : (
            <li key={index} value={isOrdered ? entry.value : undefined} className="m-0">
              {renderLines(entry.lines, index)}
            </li>
          );
        });
        return isOrdered ? (
          <ol
            key={keyPrefix}
            start={listBlock.start !== 1 ? listBlock.start : undefined}
            className={className}
          >
            {listItems}
          </ol>
        ) : (
          <ul key={keyPrefix} className={className}>
            {listItems}
          </ul>
        );
      },
      blocks = React.useMemo(() => {
        if (!renderLists) return null;
        var chunksToBlocks = parseChunksToBlocks(items);
        return chunksToBlocks.some((item) => item.type === "list") ? chunksToBlocks : null;
      }, [items, renderLists]);
    className = (blocks ? listClassName : undefined) ?? className;
    return (
      <BrowserPaneContext.Provider value={value}>
        <div
          dir="auto"
          data-quotable="true"
          className={joinClassNames(
            "whitespace-pre-wrap",
            !USER_SELECT_CLASS_REGEX.test(className ?? "") && "select-text",
            className
          )}
          style={{
            wordBreak: "break-word",
            unicodeBidi: "plaintext",
          }}
        >
          {blocks
            ? blocks.map((item, index) =>
                item.type === "list" ? (
                  renderList(item, 0, `b-${index}`)
                ) : (
                  <p key={`b-${index}`} className="m-0">
                    {item.items.length > 0 ? renderChunks(item.items, `b-${index}`) : <br />}
                  </p>
                )
              )
            : renderChunks(items, "flat")}
        </div>
      </BrowserPaneContext.Provider>
    );
  };
  SUPPORTED_AUDIO_MIME_TYPES2 = new Set(
    "audio/3gpp2 audio/3gpp audio/aac audio/amr audio/l16 audio/midi audio/mp3 audio/mp4 audio/mpeg audio/oga audio/ogg audio/opus audio/x-m4a audio/matroska audio/x-matroska audio/x-wav audio/wav audio/webm".split(
      " "
    )
  );
  AudioWaveformPlayer = ({ media: media, onRemove: onRemove }) => {
    var ref = React.useRef(null),
      [isPlaying, setIsPlaying] = React.useState(false),
      [currentTime, setCurrentTime] = React.useState(0),
      [waveform, setWaveform] = React.useState([]),
      [duration, setDuration] = React.useState(0),
      blobUrl = useConversationId(),
      hasInlineData = media.payload.case === "inlineData" && media.payload.value.byteLength > 0;
    ({ blobUrl: blobUrl } = useFileBlobUrl(
      hasInlineData ? undefined : media.uri || undefined,
      undefined,
      normalizeAudioMimeType(media.mimeType),
      blobUrl
    ));
    var src =
      React.useMemo(
        () => (hasInlineData ? getInlineMediaDataUrl(media) : undefined),
        [hasInlineData, media]
      ) ?? blobUrl;
    React.useEffect(() => {
      if (src) {
        (async () => {
          try {
            var audioContext = new AudioContext(),
              response = await fetch(src),
              arrayBuffer = await response.arrayBuffer(),
              audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
            setDuration(audioBuffer.duration);
            let channelData = audioBuffer.getChannelData(0),
              samplesPerBar = Math.floor(channelData.length / 30);
            audioContext = [];
            for (response = 0; response < 30; response++) {
              arrayBuffer = samplesPerBar * response;
              audioBuffer = 0;
              for (let sampleIndex = 0; sampleIndex < samplesPerBar; sampleIndex++)
                audioBuffer += Math.abs(channelData[arrayBuffer + sampleIndex]);
              audioContext.push(audioBuffer / samplesPerBar);
            }
            let maxAmplitude = Math.max(...audioContext),
              normalizedWaveform = audioContext.map((item) => item / maxAmplitude);
            setWaveform(normalizedWaveform);
          } catch (error) {
            undefined;
            console.error("Failed to extract waveform:", error);
            setWaveform(
              Array.from(
                {
                  length: 30,
                },
                (C, index) => Math.sin(index * 0.5) * 0.4 + 0.6
              )
            );
          }
        })();
      }
    }, [src]);
    React.useEffect(() => {
      var audioElement = ref.current;
      if (audioElement) {
        var handleTimeUpdate = () => {
            setCurrentTime(audioElement.currentTime);
          },
          handleEnded = () => {
            setIsPlaying(false);
            setCurrentTime(0);
          };
        audioElement.addEventListener("timeupdate", handleTimeUpdate);
        audioElement.addEventListener("ended", handleEnded);
        return () => {
          audioElement.removeEventListener("timeupdate", handleTimeUpdate);
          audioElement.removeEventListener("ended", handleEnded);
        };
      }
    }, []);
    blobUrl = (seconds) =>
      !isFinite(seconds) || isNaN(seconds) || seconds < 0
        ? "0:00"
        : `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60)
            .toString()
            .padStart(2, "0")}`;
    return (
      <>
        <div
          data-no-scroll-jump
          onClick={(event) => {
            event.stopPropagation();
          }}
          className="group relative flex items-center gap-2 px-1.5 h-8 border rounded-lg min-w-0"
        >
          <audio ref={ref} src={src} preload="metadata" />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              var audioElement = ref.current;
              if (audioElement) {
                if (isPlaying) {
                  audioElement.pause();
                } else {
                  audioElement.play();
                }
                setIsPlaying(!isPlaying);
              }
            }}
            className="text-secondary-foreground fill-secondary-foreground hover:text-foreground hover:fill-foreground"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <SymbolIcon name="pause" size={18} />
            ) : (
              <SymbolIcon name="play_arrow" size={18} />
            )}
          </Button>
          <div className="flex-1 min-w-0 flex items-center gap-0.5 h-4">
            {waveform.length > 0
              ? waveform.map((item, index) => (
                  <div
                    key={index}
                    className={`flex-1 min-w-[1px] rounded-full transition-all ${index / waveform.length < (duration > 0 ? currentTime / duration : 0) ? "bg-foreground" : "bg-muted-foreground"}`}
                    style={{
                      height: `${Math.max((isNaN(item) ? 0 : item) * 100, 10)}%`,
                    }}
                  />
                ))
              : Array.from({
                  length: 30,
                }).map((item, index) => (
                  <div
                    key={index}
                    className="flex-1 min-w-[1px] rounded-full bg-muted"
                    style={{
                      height: "50%",
                    }}
                  />
                ))}
          </div>
          <span className="text-sm flex-shrink-0 text-secondary-foreground">{`${blobUrl(currentTime)} / ${blobUrl(duration)}`}</span>
          {onRemove && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={(event) => {
                event.stopPropagation();
                onRemove();
              }}
              aria-label="Remove audio"
            >
              <SymbolIcon name="close" size={14} />
            </Button>
          )}
        </div>
      </>
    );
  };
  UserMessageAudioList = ({ audio: audio }) =>
    audio?.length ? (
      <div
        data-no-scroll-jump
        data-testid="user-message-audio-display"
        className="flex flex-wrap gap-2"
      >
        {audio.map((media, index) => (
          <div key={index} className="max-w-full">
            <AudioWaveformPlayer media={media} />
          </div>
        ))}
      </div>
    ) : null;
  UserMessageActions = ({
    formattedTime: formattedTime,
    timestampTooltip: timestampTooltip,
    items: items,
    revertState: revertState,
  }) => {
    var id = `timestamp-${React.useId()}`;
    formattedTime = formattedTime && (
      <>
        <span
          data-screenshot-volatile
          data-tooltip-id={timestampTooltip ? id : undefined}
          className="text-sm text-muted-foreground select-none px-1 mr-1 self-center whitespace-nowrap"
        >
          {formattedTime}
        </span>
        {timestampTooltip && (
          <CompactTooltipBaseUi id={id} place="top-end">
            {timestampTooltip}
          </CompactTooltipBaseUi>
        )}
      </>
    );
    return (
      <div
        data-testid="user-message-actions"
        data-no-scroll-jump
        className={joinClassNames(
          "flex flex-row items-center justify-end gap-0.5 select-none px-1 transition-opacity",
          "can-hover:opacity-0 can-hover:pointer-events-none group-hover/user-input-step:opacity-100 group-hover/user-input-step:pointer-events-auto group-has-[:focus-visible]/user-input-step:opacity-100 group-has-[:focus-visible]/user-input-step:pointer-events-auto"
        )}
      >
        {formattedTime}
        {items.length > 0 && <CopyUserMessageButton items={items} />}
        {revertState && <RevertActionButton revertState={revertState} />}
      </div>
    );
  };
  UserInputStepView = ({
    cascadeId: cascadeId,
    step: step,
    metadata: metadata,
    status: status,
    queuedMessageDecoratorsProps: queuedMessageDecoratorsProps,
    sendError: sendError,
  }) => {
    var [isOpen, setIsOpen] = React.useState(false),
      [selectedUri, setSelectedUri] = React.useState(undefined),
      [isExpanded, setIsExpanded] = React.useState(false),
      relativeTimestamp = useRelativeTimestamp(metadata?.createdAt),
      relativeText = relativeTimestamp?.relativeText ?? null,
      [isOverflowing, setIsOverflowing] = React.useState(false),
      ref = React.useRef(null),
      items = step.items,
      media = step.media,
      artifactComments = step.artifactComments,
      fileDiffComments = step.fileDiffComments,
      fileComments = step.fileComments,
      {
        stepHandler: { isViewOnlyMode: isViewOnlyMode } = {},
        artifactsDir: artifactsDir,
        sendMessage: sendMessage,
        userStatus: userStatus,
        isBrowserPaneAvailable: isBrowserPaneAvailable,
        openUrlInBrowserPane: openUrlInBrowserPane,
      } = useCortexStepHandler(),
      context = React.useContext(BrowserPaneContext),
      value = React.useMemo(
        () => ({
          ...context,
          isBrowserPaneAvailable: !!(context.isOverridden
            ? context.isBrowserPaneAvailable
            : context.isBrowserPaneAvailable || isBrowserPaneAvailable),
          openUrlInBrowserPane: context.isOverridden
            ? context.openUrlInBrowserPane
            : (context.openUrlInBrowserPane ?? openUrlInBrowserPane),
          linkWrapper: context.linkWrapper ?? LinkWrapper,
        }),
        [context, isBrowserPaneAvailable, openUrlInBrowserPane]
      ),
      hasComments =
        artifactComments.length > 0 || fileDiffComments.length > 0 || fileComments.length > 0,
      groups = React.useMemo(
        () => groupUserComments(artifactComments, fileDiffComments, fileComments),
        [artifactComments, fileDiffComments, fileComments]
      ),
      showUsername = React.useMemo(() => {
        if (userStatus?.email) return userStatus.email.split("@")[0];
      }, [userStatus?.email]),
      username = step.userIdentity?.username;
    showUsername = !!username && !(showUsername && username === showUsername);
    var hasOnlyComments = hasComments && !items.length,
      { isTurboReviewMode: isTurboReviewMode, isManualReviewMode: isManualReviewMode } = doc(
        items,
        artifactComments,
        metadata?.source
      ),
      id = useStableUuid(),
      stepIndex = getSourceStepIndex(metadata),
      context2 = React.useContext(UserBubbleHeaderContext),
      hasBubbleHeader = context2 !== null && stepIndex >= 0 && context2.stepIndex === stepIndex,
      { nonAudioMedia: nonAudioMedia, audio: audio } = React.useMemo(() => {
        var {
          images: images,
          videos: videos,
          audio: audio,
          pdfs: pdfs,
          texts: texts,
          csvs: csvs,
          jsons: jsons,
          mds: markdowns,
          files: files,
        } = groupMediaByCategory(media);
        return {
          nonAudioMedia: [
            ...images,
            ...videos,
            ...pdfs,
            ...texts,
            ...csvs,
            ...jsons,
            ...markdowns,
            ...files,
          ],
          audio: audio,
        };
      }, [media]),
      hasMedia = nonAudioMedia.length > 0 || audio.length > 0,
      hasContent = items.length > 0 || hasComments,
      canShowActions = !!isViewOnlyMode?.(),
      ref2 = React.useRef(null),
      ref3 = React.useRef(null);
    React.useEffect(() => {
      if (isExpanded) {
        var collapse = () => {
            if (ref.current) {
              ref.current.scrollTop = 0;
            }
            setIsExpanded(false);
          },
          handleOutsideMouseDown = (event) => {
            event = event.target;
            if (!(
              !event ||
              getTopActiveModal() ||
              ref2.current?.contains(event) ||
              (ref3.current?.contains(event) && event.closest?.("[data-no-scroll-jump]")) ||
              event.closest?.(
                '[data-side][data-open], [role="menu"][data-open], [role="dialog"][data-open], [role="alertdialog"][data-open]'
              )
            )) {
              collapse();
            }
          },
          handleEscapeKeyDown = (event) => {
            if (!(
              event.key !== "Escape" ||
              event.defaultPrevented ||
              getTopActiveModal() ||
              hasOpenChildOverlay(document.body)
            )) {
              collapse();
            }
          };
        document.addEventListener("mousedown", handleOutsideMouseDown);
        document.addEventListener("keydown", handleEscapeKeyDown);
        return () => {
          document.removeEventListener("mousedown", handleOutsideMouseDown);
          document.removeEventListener("keydown", handleEscapeKeyDown);
        };
      }
    }, [isExpanded]);
    React.useEffect(() => {
      var contentEl = ref.current;
      if (!isExpanded)
        if (contentEl) {
          var checkOverflow = () => {
            setIsOverflowing(contentEl.scrollHeight > contentEl.clientHeight);
          };
          checkOverflow();
          if (typeof ResizeObserver !== "undefined") {
            var resizeObserver = new ResizeObserver(checkOverflow);
            resizeObserver.observe(contentEl);
            return () => resizeObserver.disconnect();
          }
        } else setIsOverflowing(false);
    }, [items, isExpanded, hasComments]);
    var canExpand = isOverflowing && !isExpanded,
      handleClick = canExpand
        ? (event) => {
            var target = event.target,
              interactiveElement = target.closest?.('a, button, [role="button"]');
            if (!(
              !event.currentTarget.contains(target) ||
              window.getSelection()?.isCollapsed === false ||
              (interactiveElement && event.currentTarget.contains(interactiveElement))
            )) {
              event.stopPropagation();
              setIsExpanded(true);
            }
          }
        : undefined,
      handleKeyDown = canExpand
        ? (event) => {
            if (!(
              event.target !== event.currentTarget ||
              (event.key !== "Enter" && event.key !== " ")
            )) {
              event.preventDefault();
              event.stopPropagation();
              setIsExpanded(true);
            }
          }
        : undefined,
      copyMessageItems = useCopyMessageItems(items);
    metadata = useStepRevertControl(
      cascadeId,
      stepIndex,
      step,
      status,
      metadata?.isInterruptingStep
    );
    var openRevertPreview = metadata.openRevertPreview;
    status =
      queuedMessageDecoratorsProps !== undefined && !queuedMessageDecoratorsProps.deliversThisRun;
    stepIndex = !queuedMessageDecoratorsProps;
    canShowActions = !sendError && !status && !canShowActions;
    var canRevert = metadata.canRevert && canShowActions && stepIndex,
      getDefaultMenuItems = React.useCallback(() => {
        var menuItems = [
          {
            id: "copy-message",
            label: "Copy Message",
            icon: <SymbolIcon name="content_copy" className="w-4 h-4" />,
            disabled: items.length === 0,
            onClick: () => {
              copyMessageItems();
            },
          },
          {
            id: "undo-to-here",
            label: "Undo to Here",
            testId: "user-message-undo-menu-item",
            icon: <SymbolIcon name="undo" className="w-4 h-4" />,
            disabled: !canRevert,
            onClick: () => {
              openRevertPreview();
            },
          },
        ];
        if (relativeText) {
          menuItems.push(
            {
              type: "separator",
            },
            {
              id: "message-timestamp",
              type: "label",
              label: relativeText,
            }
          );
        }
        return menuItems;
      }, [canRevert, copyMessageItems, relativeText, items.length, openRevertPreview]),
      items3 = React.useCallback(
        (event) => {
          event =
            event && isPointInTextSelection(event.target, event.clientX, event.clientY)
              ? items2(event)
              : [];
          return event.length > 0 ? event : getDefaultMenuItems();
        },
        [getDefaultMenuItems]
      );
    groups = hasComments && (
      <div className="flex items-center gap-2 flex-wrap">
        {hasOnlyComments ? (
          <span className="text-secondary-foreground">{"Commented on: "}</span>
        ) : null}
        <CommentCountPill
          groups={groups}
          artifactsDir={artifactsDir}
          onClick={(event) => {
            event.stopPropagation();
            setIsOpen(true);
          }}
          disableTooltip
        />
      </div>
    );
    return (
      <BrowserPaneContext.Provider value={value}>
        <div
          ref={ref3}
          data-testid="user-input-step"
          className={joinClassNames(
            "flex flex-col w-full group/user-input-step",
            isTurboReviewMode || isManualReviewMode ? "gap-2 pt-4" : "items-end gap-1 pt-6"
          )}
        >
          {showUsername && (
            <div className="text-sm font-semibold text-muted-foreground px-1 select-none">
              {username}
            </div>
          )}
          {isTurboReviewMode || isManualReviewMode ? (
            <ProceedSummaryBubble
              items={items}
              artifactComments={artifactComments}
              fileComments={fileComments}
              fileDiffComments={fileDiffComments}
              onCommentClick={(uri) => {
                setSelectedUri(uri);
                setIsOpen(true);
              }}
              isTurboReviewMode={isTurboReviewMode}
            />
          ) : (
            <>
              <div className="flex items-center justify-end gap-1.5 w-full">
                {queuedMessageDecoratorsProps && !(hasContent || hasBubbleHeader) && (
                  <div data-no-scroll-jump className="flex-shrink-0">
                    <QueuedMessageDecorators {...queuedMessageDecoratorsProps} />
                  </div>
                )}
                <ContextMenu
                  items={items3}
                  className="flex flex-col items-end gap-1 min-w-0 max-w-[80%]"
                >
                  {nonAudioMedia.length > 0 && (
                    <HorizontalScrollFade
                      fitContent
                      dataTestId="user-message-media-scroll"
                      className="max-w-full"
                      translateVerticalWheel={false}
                    >
                      <UserMessageMediaList nowrap media={nonAudioMedia} />
                    </HorizontalScrollFade>
                  )}
                  {audio.length > 0 && (
                    <div className="max-w-full">
                      <UserMessageAudioList audio={audio} />
                    </div>
                  )}
                  {(hasContent || hasBubbleHeader) && (
                    <div
                      className={
                        "relative flex items-center justify-end max-w-full [&:has(>.agy-user-bubble-frame>:empty)]:hidden"
                      }
                    >
                      {queuedMessageDecoratorsProps && (
                        <div
                          data-no-scroll-jump
                          onContextMenu={(event) => event.stopPropagation()}
                          className="absolute right-full top-1/2 mr-1.5 -translate-y-1/2"
                        >
                          <QueuedMessageDecorators {...queuedMessageDecoratorsProps} />
                        </div>
                      )}
                      <div className="agy-user-bubble-frame relative p-px rounded-xl bg-card-border min-w-0 max-w-full">
                        <div
                          ref={ref2}
                          data-testid="user-message-bubble"
                          className="agy-user-bubble relative flex flex-col gap-2 p-1.5 rounded-[calc(theme(borderRadius.xl)-1px)] bg-card overflow-hidden"
                        >
                          {status && (
                            <div
                              aria-hidden="true"
                              data-testid="pending-bubble-pulse"
                              className="pointer-events-none absolute inset-0 rounded-[inherit] bg-foreground/[0.06] animate-pulse-strong motion-reduce:animate-none"
                            />
                          )}
                          {hasBubbleHeader && context2?.content}
                          {hasContent && (
                            <div
                              ref={ref}
                              data-testid="user-message-content"
                              tabIndex={canExpand || isExpanded ? 0 : undefined}
                              aria-label={canExpand ? "Expand message" : undefined}
                              className={joinClassNames(
                                "relative p-0.5",
                                isExpanded
                                  ? "max-h-[40vh] overflow-y-auto overflow-x-hidden"
                                  : "max-h-[9em] overflow-hidden",
                                canExpand && "cursor-pointer",
                                (canExpand || isExpanded) &&
                                  "rounded-sm outline-none focus-visible:ring-1 focus-visible:ring-ring"
                              )}
                              style={
                                canExpand
                                  ? {
                                      maskImage:
                                        "linear-gradient(to bottom, black 85%, transparent 100%)",
                                    }
                                  : undefined
                              }
                              onClick={handleClick}
                              onKeyDown={handleKeyDown}
                            >
                              {groups}
                              {hasComments && !hasOnlyComments && (
                                <hr className="border-t border-border my-2 w-full" />
                              )}
                              <UserMessageItems items={items} />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </ContextMenu>
              </div>
              {canShowActions && (hasContent || hasMedia) && (
                <UserMessageActions
                  formattedTime={relativeText}
                  timestampTooltip={relativeTimestamp?.tooltipText}
                  items={items}
                  revertState={stepIndex ? metadata : undefined}
                />
              )}
              {canShowActions && stepIndex && (
                <RevertConfirmModal state={metadata.revertPreviewState} />
              )}
            </>
          )}
          {sendError && (
            <div className="flex items-center gap-2 text-sm text-secondary-foreground">
              <span>{sendError}</span>
              <SymbolIcon
                name="replay"
                data-no-scroll-jump
                data-tooltip-id={id}
                className="w-4 h-4 cursor-pointer text-muted-foreground hover:text-secondary-foreground"
                onClick={(event) => {
                  event.stopPropagation();
                  sendMessage({
                    type: 1,
                    cascadeId: cascadeId,
                    items: items,
                    media: media,
                    resend: "retry",
                    tags: step.tags,
                    ...(hasCardSurfaceTag(step.tags)
                      ? {
                          source: "inlineCard",
                        }
                      : {}),
                    commentOverrides: {
                      artifactComments: artifactComments,
                      fileDiffComments: fileDiffComments,
                      fileComments: fileComments,
                    },
                  });
                }}
              />
              <CompactTooltipBaseUi id={id} content="Retry" place="bottom" />
            </div>
          )}
          <ReviewCommentsModal
            isOpen={isOpen}
            onClose={() => {
              setIsOpen(false);
              setSelectedUri(undefined);
            }}
            artifactComments={artifactComments}
            fileDiffComments={fileDiffComments}
            fileComments={fileComments}
            selectedUri={selectedUri}
          />
        </div>
      </BrowserPaneContext.Provider>
    );
  };
  UserInputStep = ({ userStep: userStep, userStepIndex: userStepIndex, sendError: sendError }) => {
    var cascadeId = useAgentConversationId();
    return (
      <div className="flex w-full flex-row">
        <div className="flex min-w-0 grow flex-col">
          <UserInputStepView
            key={userStepIndex}
            cascadeId={cascadeId}
            step={userStep.step.value}
            metadata={userStep.metadata}
            status={userStep.status}
            sendError={sendError}
          />
          <CompactionNotice stepIndex={userStepIndex} />
        </div>
      </div>
    );
  };
  RetryErrorBanner = ({ message: message, onTryAgain: onTryAgain, className: className }) => (
    <div className={joinClassNames("rounded-md bg-red-50 text-red-500 px-2 py-1", className)}>
      <span className="flex items-center justify-between w-full gap-2">
        <span>{message}</span>
        <Button size="md" variant="link" onClick={onTryAgain} className="text-red-500">
          Try Again
        </Button>
      </span>
    </div>
  );
  BrowserActionConfirmBar = ({
    sourceTrajectoryStepInfo: sourceTrajectoryStepInfo,
    error: error,
    clearError: clearError,
    sendInteraction: sendInteraction,
  }) => {
    var trajectoryId = sourceTrajectoryStepInfo.trajectoryId,
      stepIndex = sourceTrajectoryStepInfo.stepIndex,
      cascadeId = sourceTrajectoryStepInfo.cascadeId;
    sourceTrajectoryStepInfo = React.useCallback(
      (event) => {
        if (event) {
          event.stopPropagation();
          event.preventDefault();
        }
        sendInteraction(
          cascadeId,
          trajectoryId,
          stepIndex,
          {
            case: "browserAction",
            value: create(cortexPb.CascadeBrowserActionInteractionSchema, {
              confirm: true,
            }),
          },
          "Failed to approve browser interaction"
        );
      },
      [sendInteraction, cascadeId, trajectoryId, stepIndex]
    );
    var handleClick = React.useCallback(
      (event) => {
        if (event) {
          event.stopPropagation();
          event.preventDefault();
        }
        sendInteraction(
          cascadeId,
          trajectoryId,
          stepIndex,
          {
            case: "browserAction",
            value: create(cortexPb.CascadeBrowserActionInteractionSchema, {
              confirm: false,
            }),
          },
          "Failed to reject browser interaction"
        );
      },
      [sendInteraction, cascadeId, trajectoryId, stepIndex]
    );
    return (
      <div className="flex w-full flex-col gap-y-2">
        {error ? (
          <div className="px-2">
            <RetryErrorBanner message={error} onTryAgain={() => clearError?.()} className="p-2" />
          </div>
        ) : (
          <div className="flex w-full flex-row items-center justify-between">
            <>
              <span className="flex flex-row items-center justify-center gap-x-1">
                <span>Confirmation required to execute this step</span>
              </span>
            </>
            <div className="flex flex-row gap-x-1">
              <Button variant="secondary" size="xs" onClick={handleClick} className="font-normal">
                Deny
              </Button>
              <Button
                variant="primary"
                size="xs"
                onClick={sourceTrajectoryStepInfo}
                className="font-normal"
                aria-label="Confirm Browser Interaction"
              >
                Confirm
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  };
  useCascadeUserInteraction = (clearError) => {
    var { handleCascadeUserInteraction: handleCascadeUserInteraction } = useAgentServiceContext(),
      { applyOptimisticInteraction: applyOptimisticInteraction } = useOptimisticTrajectory(),
      [error, setError] = React.useState(null),
      onError = clearError?.onError;
    clearError = React.useCallback(() => {
      setError(null);
    }, []);
    return {
      sendInteraction: React.useCallback(
        async (cascadeId, trajectoryId, stepIndex, interaction, fallbackErrorMessage) => {
          let optimisticHandle = applyOptimisticInteraction(cascadeId, stepIndex, trajectoryId);
          try {
            await handleCascadeUserInteraction(
              cascadeId,
              create(cortexPb.CascadeUserInteractionSchema, {
                trajectoryId: trajectoryId,
                stepIndex: stepIndex,
                interaction: interaction,
              })
            );
          } catch (error) {
            console.error("Failed to send user interaction", error);
            optimisticHandle.dispose();
            let errorMessage =
              fallbackErrorMessage ?? `Failed to send interaction: ${formatErrorMessage(error)}`;
            setError(errorMessage);
            onError?.(errorMessage);
          }
        },
        [handleCascadeUserInteraction, applyOptimisticInteraction, onError]
      ),
      error: error,
      clearError: clearError,
    };
  };
  BrowserStepCard = (props) => {
    var status = props.status,
      sourceTrajectoryStepInfo = props.sourceTrajectoryStepInfo,
      {
        sendInteraction: sendInteraction,
        error: error,
        clearError: clearError,
      } = useCascadeUserInteraction();
    return (
      <ExpandableStepCard
        {...props}
        supplementaryView={
          status === cortexPb.CortexStepStatus.WAITING && sourceTrajectoryStepInfo ? (
            <BrowserActionConfirmBar
              sourceTrajectoryStepInfo={sourceTrajectoryStepInfo}
              sendInteraction={sendInteraction}
              error={error}
              clearError={clearError}
            />
          ) : (
            props.supplementaryView
          )
        }
        stepDisplayElement={
          status === cortexPb.CortexStepStatus.WAITING ? props.stepDisplayElement : undefined
        }
      />
    );
  };
  PageActionMenuItem = ({
    page: page,
    onAction: onAction,
    onMenuClose: onMenuClose,
    title: title,
    Icon: Icon,
  }) => {
    var [status, setStatus] = React.useState("idle");
    return (
      <DropdownMenuItem
        onClick={async (event) => {
          event.stopPropagation();
          if (status === "idle" && onAction) {
            setStatus("loading");
            try {
              await onAction(page);
              setStatus("success");
              setTimeout(() => {
                setStatus("idle");
                onMenuClose();
              }, 500);
            } catch (error) {
              undefined;
              setStatus("idle");
              onMenuClose();
              throw error;
            }
          }
        }}
        className="flex cursor-pointer items-center gap-2 whitespace-nowrap px-3 py-1.5 !text-base hover:bg-muted transition-colors"
      >
        {status === "loading" && <LoadingSpinner className="h-3.5 w-3.5" />}
        {status === "success" && <SymbolIcon name="check" className="h-3.5 w-3.5" />}
        {status === "idle" &&
          React.createElement(Icon, {
            className: "h-3.5 w-3.5",
          })}
        <span>{title}</span>
      </DropdownMenuItem>
    );
  };
  BrowserPagePill = ({ page: page }) => {
    var { stepHandler: stepHandler } = useCortexStepHandler(),
      agentConversationId = useAgentConversationId(),
      {
        focusUserPage: focusUserPage,
        setBrowserOpenConversation: setBrowserOpenConversation,
        sendActionToChatPanel: sendActionToChatPanel,
      } = useAgentServiceContext(),
      [showFavicon, setShowFavicon] = React.useState(true),
      [open, handleOpenChange] = React.useState(false),
      isCloudtopUrl = useBuildBindings()?.corpHost?.isCloudtopUrl,
      isLocalOrCloudtop = isLocalOrCloudtopUrl(page.url, isCloudtopUrl),
      lastVisitedTime = page.lastVisitedTime && timestampDate(page.lastVisitedTime),
      handleOpenTab = async () => {
        stepHandler?.logEvent("BROWSER_PAGE_PILL_OPEN_TAB_CLICKED", {
          extra: {
            isLocalhost: isLocalOrCloudtopUrl(page.url, isCloudtopUrl).toString(),
          },
        });
        await focusUserPage(page.pageId).catch((error) => {
          console.error(error);
        });
        if (agentConversationId) {
          await setBrowserOpenConversation(
            agentConversationId,
            timestampFromDate(new Date(Date.now() + 12e4))
          ).catch((error) => {
            console.error(error);
          });
          await sendActionToChatPanel(
            create(SendActionToChatPanelRequestSchema, {
              actionType: "setCascadeId",
              payload: [new TextEncoder().encode(agentConversationId)],
            })
          ).catch((error) => {
            console.error(error);
          });
        }
      };
    return (
      <div className="flex items-center gap-1">
        <button
          onClick={(event) => {
            event.preventDefault();
            handleOpenTab();
          }}
          className={joinClassNames(
            "-ml-1 flex w-full min-w-0 cursor-pointer items-center gap-1.5 rounded-sm px-1 py-0.5 text-secondary-foreground hover:text-foreground transition-colors",
            "hover:bg-muted bg-transparent border-none"
          )}
        >
          {page.faviconUrl && showFavicon ? (
            <img
              src={page.faviconUrl}
              alt=""
              className="rounded-xs h-3 w-3 shrink-0 object-contain"
              onError={() => {
                setShowFavicon(false);
              }}
            />
          ) : (
            <Icon className="h-3 w-3 shrink-0" />
          )}
          <span className="min-w-0 truncate whitespace-nowrap">{page.pageTitle || page.url}</span>
          {isLocalOrCloudtop && (
            <span className="min-w-0 flex-1 overflow-hidden truncate whitespace-nowrap text-right text-sm text-secondary-foreground">
              {page.url}
            </span>
          )}
          {lastVisitedTime && (
            <div className="ml-auto shrink-0 whitespace-nowrap text-sm text-muted-foreground">
              {formatCompactRelativeTime(lastVisitedTime)}
            </div>
          )}
        </button>
        <DropdownMenu open={open} onOpenChange={handleOpenChange}>
          <div className="relative ml-auto shrink-0">
            <DropdownMenuTrigger asChild>
              <button className="shrink-0 rounded-xs text-muted-foreground py-0.5 hover:bg-muted transition-colors cursor-pointer border-none bg-transparent">
                <SymbolIcon name="more_vert" className="h-3 w-3" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="left" align="start" className="bg-card">
              <PageActionMenuItem
                page={page}
                onAction={async () => stepHandler?.handleClickActiveBrowserPage(page)}
                onMenuClose={() => handleOpenChange(false)}
                title="Mention Page"
                Icon={(props) => <SymbolIcon name="link_2" {...props} />}
              />
              <PageActionMenuItem
                page={page}
                onAction={stepHandler?.handleCaptureScreenshot}
                onMenuClose={() => handleOpenChange(false)}
                title="Capture Screenshot"
                Icon={(props) => <SymbolIcon name="photo_camera" {...props} />}
              />
              <PageActionMenuItem
                page={page}
                onAction={stepHandler?.handleCaptureConsoleLogs}
                onMenuClose={() => handleOpenChange(false)}
                title="Capture Console Logs"
                Icon={(props) => <SymbolIcon name="terminal_2" {...props} />}
              />
            </DropdownMenuContent>
          </div>
        </DropdownMenu>
      </div>
    );
  };
  BrowserGetDomResultView = ({ step: step }) => {
    var pageMetadata = step.pageMetadata;
    return (
      <div className="flex flex-col space-y-1 px-2 py-1">
        {pageMetadata ? (
          <BrowserPagePill page={pageMetadata} />
        ) : (
          <p className="text-muted-foreground">
            {"Captured DOM tree for "}
            <code>{step.pageId}</code>.
          </p>
        )}
      </div>
    );
  };
  GetNetworkRequestDetails = ({ step: step }) => {
    step = step.pageMetadata;
    return (
      <div className="flex flex-col space-y-1 px-2 py-1">
        {step ? (
          <BrowserPagePill page={step} />
        ) : (
          <p className="text-muted-foreground">Fetched network request for page.</p>
        )}
      </div>
    );
  };
  BrowserInputStepDetails = () => <div />;
  ListNetworkRequestsDetails = ({ step: step }) => {
    step = step.pageMetadata;
    return (
      <div className="flex flex-col space-y-1 px-2 py-1">
        {step ? (
          <BrowserPagePill page={step} />
        ) : (
          <p className="text-muted-foreground">Fetched network requests for page.</p>
        )}
      </div>
    );
  };
  BrowserMoveMouseStepDetails = () => null;
  renderShortcutKeycaps = (keys) =>
    keys.map((item, index) => (
      <React.Fragment key={index}>
        {index > 0 && <span className="text-muted-foreground mx-0.5">+</span>}
        <kbd className="rounded-sm bg-muted border border-border px-1.5 text-sm font-mono">
          {item}
        </kbd>
      </React.Fragment>
    ));
  BrowserScrollInfoTooltip = () => (
    <>
      <SymbolIcon
        name="info"
        className="h-3 w-3 stroke-[1.5px]"
        data-tooltip-id="browser-scroll-learn-more-tooltip-cta"
      />
      <CompactTooltipBaseUi id="browser-scroll-learn-more-tooltip-cta" clickable>
        <div className="max-w-[60vw] whitespace-normal break-words text-left">
          {"Agent can scroll on browser pages to access more content."}{" "}
        </div>
      </CompactTooltipBaseUi>
    </>
  );
  BrowserScrollDownInfoTooltip = () => (
    <>
      <SymbolIcon
        name="info"
        className="h-3 w-3 stroke-[1.5px]"
        data-tooltip-id="browser-scroll-down-learn-more-tooltip-cta"
      />
      <CompactTooltipBaseUi id="browser-scroll-down-learn-more-tooltip-cta" clickable>
        <div className="max-w-[60vw] whitespace-normal break-words text-left">
          {"Agent can scroll on browser pages to access more content."}{" "}
        </div>
      </CompactTooltipBaseUi>
    </>
  );
  BrowserScrollUpInfoTooltip = () => (
    <>
      <SymbolIcon
        name="info"
        className="h-3 w-3 stroke-[1.5px]"
        data-tooltip-id="browser-scroll-up-learn-more-tooltip-cta"
      />
      <CompactTooltipBaseUi id="browser-scroll-up-learn-more-tooltip-cta" clickable>
        <div className="max-w-[60vw] whitespace-normal break-words text-left">
          {"Agent can scroll on browser pages to access more content."}{" "}
        </div>
      </CompactTooltipBaseUi>
    </>
  );
  BrowserSelectOptionView = () => <div />;
  BrowserPlaybackStatus = ({
    recordingPath: recordingPath,
    generationStatus: generationStatus,
  }) => {
    var { stepHandler: stepHandler } = useCortexStepHandler();
    return recordingPath ? (
      <div className="flex items-center gap-2">
        {generationStatus === cortexPb.RecordingGenerationStatus.GENERATING && (
          <>
            <StatusDot status="Yellow" />
            <span>Rendering playback</span>
          </>
        )}
        {generationStatus === cortexPb.RecordingGenerationStatus.ERROR && (
          <>
            <StatusDot status="Red" />
            <span>Error rendering playback</span>
          </>
        )}
        {generationStatus === cortexPb.RecordingGenerationStatus.COMPLETED && (
          <>
            <StatusDot status="Green" />
            <span>Playback available</span>
            <PillButton
              onClick={() => stepHandler?.openFile(recordingPath)}
              className="ml-auto px-2 py-1 text-sm bg-primary text-primary-foreground hover:bg-secondary"
            >
              View
            </PillButton>
          </>
        )}
      </div>
    ) : null;
  };
  BrowserSetupPrompt = ({ trajectoryId: trajectoryId, stepIndex: stepIndex }) => {
    var [isSettingUp, setIsSettingUp] = React.useState(false),
      [isLaunching, setIsLaunching] = React.useState(false),
      { sendInteraction: sendInteraction, error: error } = useCascadeUserInteraction(),
      agentConversationId = useAgentConversationId();
    React.useEffect(() => {
      if (error) {
        setIsSettingUp(false);
      }
    }, [error]);
    var handleClick = () => {
        setIsSettingUp(true);
        setIsLaunching(true);
        setTimeout(() => {
          setIsLaunching(false);
        }, 1e4);
        sendInteraction(agentConversationId, trajectoryId, stepIndex, {
          case: "openBrowserSetup",
          value: create(cortexPb.CascadeOpenBrowserSetupInteractionSchema, {
            confirm: true,
          }),
        });
      },
      handleClick2 = () => {
        sendInteraction(agentConversationId, trajectoryId, stepIndex, {
          case: "openBrowserSetup",
          value: create(cortexPb.CascadeOpenBrowserSetupInteractionSchema, {
            confirm: false,
          }),
        });
      };
    return (
      <div className="rounded-lg border border-border mt-1">
        <div className="flex w-full flex-row flex-wrap items-center justify-between gap-1 px-2 py-1">
          <div className="flex flex-row items-center gap-x-1 bg-secondary rounded px-1 py-px">
            <Icon className="h-3 w-3" />
            <span className="text-sm">Preview</span>
          </div>
          <span className="flex flex-row items-center justify-center gap-x-1">
            {isSettingUp ? (
              isLaunching ? (
                <p>Launching the browser...</p>
              ) : (
                <p>The agent will wait for you to install the browser extension.</p>
              )
            ) : (
              <p>Antigravity would like to use the browser.</p>
            )}
          </span>
          <div className="flex flex-grow flex-row justify-end gap-x-1">
            {!isSettingUp && (
              <>
                <Button
                  variant="secondary"
                  size="custom"
                  onClick={handleClick2}
                  className="px-2 py-0.5 rounded-sm font-normal text-sm"
                  aria-label="Deny setting up browser"
                >
                  Deny
                </Button>
                <Button
                  variant="primary"
                  size="custom"
                  onClick={handleClick}
                  className="px-2 py-0.5 rounded-sm font-normal text-sm"
                  aria-label="Open Browser Setup"
                >
                  Setup
                </Button>
              </>
            )}
            {isSettingUp && <LoadingSpinner size={16} />}
          </div>
        </div>
      </div>
    );
  };
  AnimatedCollapse = ({
    shouldShow: shouldShow,
    children: children,
    noTransition = false,
    durationMs = 300,
    easingClassName = "ease-out",
    className: className,
  }) => (
    <div
      {...(shouldShow
        ? {}
        : {
            inert: "",
          })}
      aria-hidden={!shouldShow}
      className={[
        "grid",
        noTransition
          ? ""
          : `transition-[grid-template-rows] ${easingClassName} motion-reduce:transition-none`,
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        gridTemplateRows: shouldShow ? "1fr" : "0fr",
        transitionDuration: noTransition ? undefined : `${durationMs}ms`,
      }}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="h-fit">{children}</div>
      </div>
    </div>
  );
  getSubtrajectoryDeniedUrls = (subtrajectory) => {
    subtrajectory = subtrajectory.steps.map((step) => {
      a: {
        let fullError = step.error?.fullError;
        if (fullError && fullError.toLowerCase().includes("denied"))
          for (let errorPart of step.error?.structuredErrorParts ?? [])
            if (errorPart.part.case === "url" && errorPart.part.value) {
              step = errorPart.part.value;
              break a;
            }
        step = null;
      }
      return step;
    });
    var deniedUrls = [];
    for (let url of subtrajectory) {
      if (url !== null) deniedUrls.push(url);
    }
    return [...new Set(deniedUrls)];
  };
  DeniedSiteUrlPill = ({ url: url, onUrlClick: onUrlClick, className = "px-2 py-1 text-sm" }) => {
    try {
      let parsedUrl = new URL(url);
      return (
        <PillButton
          onClick={() => {
            onUrlClick(url);
          }}
          className={className}
        >
          <span className="flex flex-row items-center justify-center gap-x-1">
            <SymbolIcon name="open_in_new" className="h-3 w-3" />
            <span className="text-secondary-foreground">{parsedUrl.hostname}</span>
          </span>
        </PillButton>
      );
    } catch (error) {
      return (
        <span className={joinClassNames("text-sm text-secondary-foreground", className)}>
          {url}
        </span>
      );
    }
  };
  SubtrajectoryStepsList = ({
    stepsToShow: stepsToShow,
    subtrajectory: subtrajectory,
    debugMode: debugMode,
  }) => {
    var { getStepRendererConfig: getStepRendererConfig } = useCortexStepHandler(),
      trajectoryId = subtrajectory.trajectoryId;
    return (
      <>
        {stepsToShow
          .map((step, originalIndex) => ({
            step: step,
            originalIndex: originalIndex,
          }))
          .filter(({ step: step }) =>
            getStepRendererConfig(step).isRendered(step, debugMode ?? false)
          )
          .map(({ step: step, originalIndex: originalIndex }) => (
            <div key={`${trajectoryId}-${originalIndex}`}>
              <MemoizedCascadeStepItem step={step} debugMode={debugMode ?? false} />
            </div>
          ))}
      </>
    );
  };
  BrowserSubtrajectoryView = ({
    subtrajectory: subtrajectory,
    step: step,
    debugMode: debugMode,
  }) => {
    var steps = subtrajectory.steps,
      [shouldShow, setShouldShow] = React.useState(false),
      { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      subtrajectoryDeniedUrls = getSubtrajectoryDeniedUrls(subtrajectory),
      { viewportRef: viewportRef, contentRef: contentRef } = useAutoScroll();
    return (
      <div className="flex flex-col relative">
        <div ref={viewportRef} className="p-2 max-h-[20vh] overflow-y-auto gap-2">
          <div ref={contentRef}>
            {steps.length > 0 && (
              <SubtrajectoryStepsList
                stepsToShow={steps}
                subtrajectory={subtrajectory}
                debugMode={debugMode}
              />
            )}
          </div>
        </div>
        {subtrajectoryDeniedUrls.length > 0 || step.recordingPath ? (
          <div className="flex flex-col gap-2 p-2 border-t border-border">
            {subtrajectoryDeniedUrls.length > 0 && (
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <SymbolIcon name="warning" className="h-3 w-3 flex-none" />
                  <span className="text-sm text-secondary-foreground">Denied Sites</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-foreground">
                    The agent was prevented from accessing some sites
                  </span>
                  <div
                    className="flex cursor-pointer items-center text-sm text-secondary-foreground hover:text-foreground"
                    onClick={() => {
                      setShouldShow(!shouldShow);
                    }}
                  >
                    <span className="mr-1 select-none">{shouldShow ? "Hide" : "Show"}</span>
                    <SymbolIcon
                      name="keyboard_arrow_down"
                      className={joinClassNames(
                        "h-3 w-3 transition-transform duration-100",
                        shouldShow ? "rotate-180" : ""
                      )}
                    />
                  </div>
                </div>
                <AnimatedCollapse shouldShow={shouldShow}>
                  <div className="mt-2 space-y-1">
                    {subtrajectoryDeniedUrls.map((url, index) => (
                      <DeniedSiteUrlPill
                        key={index}
                        url={url}
                        onUrlClick={(clickedUrl) => {
                          openUrlInSystemBrowser(clickedUrl);
                        }}
                      />
                    ))}
                  </div>
                </AnimatedCollapse>
              </div>
            )}
            <BrowserPlaybackStatus
              generationStatus={step.recordingGenerationStatus}
              recordingPath={step.recordingPath}
            />
          </div>
        ) : null}
      </div>
    );
  };
  BrowserConsoleLogsInfoTooltip = () => (
    <>
      <SymbolIcon
        name="info"
        className="h-3 w-3 stroke-[1.5px]"
        data-tooltip-id="capture-browser-console-logs-learn-more-tooltip"
      />
      <CompactTooltipBaseUi id="capture-browser-console-logs-learn-more-tooltip" clickable>
        <div className="max-w-[60vw] whitespace-normal break-words text-left">
          {
            "Agent can retrieve console logs from the browser and return it for further processing."
          }{" "}
        </div>
      </CompactTooltipBaseUi>
    </>
  );
  CaptureConsoleLogsDetails = ({ step: step }) => {
    step = step.pageMetadata;
    return (
      <div className="flex flex-col space-y-1 px-2 py-1">
        {step && <BrowserPagePill page={step} />}
      </div>
    );
  };
  ScreenshotViewCta = ({ step: step }) => {
    var { stepHandler: stepHandler } = useCortexStepHandler(),
      mediaScreenshot = step.mediaScreenshot;
    return (
      <>
        <div className="flex items-center gap-2">
          {mediaScreenshot?.uri && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                stepHandler?.openFile(mediaScreenshot.uri);
              }}
              className="ml-auto"
            >
              View
            </Button>
          )}
        </div>
      </>
    );
  };
  ScreenshotAutoRunStatus = ({ step: step }) => {
    var statusLabel = React.useMemo(
      () =>
        step.autoRunDecision === cortexPb.AutoRunDecision.DEFAULT_ALLOW
          ? "Auto-Captured"
          : step.userRejected
            ? "Manually Rejected"
            : "Manually Captured",
      [step.autoRunDecision, step.userRejected]
    );
    return (
      <div className="flex shrink-0 grow-0 flex-row items-center justify-end space-x-1">
        <p className="text-secondary-foreground">{statusLabel}</p>
        <SymbolIcon
          name="info"
          className="h-3 w-3 text-secondary-foreground"
          data-tooltip-id="capture-browser-screenshot-auto-run-tooltip"
        />
        <CompactTooltipBaseUi id="capture-browser-screenshot-auto-run-tooltip">
          <div className="max-w-[45vw] whitespace-normal break-words">
            {
              "When Turbo mode is on, the agent will automatically capture screenshots in the Browser without explicit user input. You can toggle this setting in Antigravity's settings."
            }
          </div>
        </CompactTooltipBaseUi>
      </div>
    );
  };
  ScreenshotAutoRunDetails = ({ step: step, status: status }) =>
    status !== cortexPb.CortexStepStatus.DONE ||
    step.autoRunDecision === cortexPb.AutoRunDecision.UNSPECIFIED ? null : (
      <div className="flex flex-col space-y-1 px-2 py-1">
        <ScreenshotAutoRunStatus step={step} />
      </div>
    );
  ClickScreenshotViewCta = ({ step: step }) => {
    var { stepHandler: stepHandler } = useCortexStepHandler(),
      screenshotWithClickFeedback = step.screenshotWithClickFeedback;
    return (
      <>
        <div className="flex items-center gap-2">
          {screenshotWithClickFeedback?.uri && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                stepHandler?.openFile(screenshotWithClickFeedback.uri);
              }}
              className="ml-auto"
            >
              View
            </Button>
          )}
        </div>
      </>
    );
  };
  CancelStepButton = ({ onCancel: onCancel }) => (
    <div className="ml-1 h-full" role="button">
      <SymbolIcon
        name="close"
        aria-label="Cancel step"
        data-tooltip-id="tool-cancel-step"
        onClick={() => {
          onCancel();
        }}
        className="z-[100] h-4 w-4"
      />
      <CompactTooltipBaseUi id="tool-cancel-step">Cancel Step</CompactTooltipBaseUi>
    </div>
  );
  getArtifactCodeActionPrefix = (actionSpec, status, fileUri) => {
    if (!actionSpec) return "";
    var isInProgress = isStepInProgress(status);
    status = status === cortexPb.CortexStepStatus.CANCELED;
    fileUri = !!fileUri && isBookmarkUrlUri(fileUri);
    switch (actionSpec.spec.case) {
      case "command":
      case "sed":
        return fileUri
          ? isInProgress
            ? "Bookmarking"
            : status
              ? "Canceled bookmark of"
              : "Bookmarked"
          : isInProgress
            ? "Editing"
            : status
              ? "Canceled edit to"
              : "Edited";
      case "createFile":
        return fileUri
          ? isInProgress
            ? "Bookmarking"
            : status
              ? "Canceled bookmark of"
              : "Bookmarked"
          : actionSpec.spec.value?.overwrite
            ? isInProgress
              ? "Editing"
              : status
                ? "Canceled edit to"
                : "Edited"
            : isInProgress
              ? "Creating"
              : status
                ? "Canceled creation of"
                : "Created";
      case "deleteFile":
        return fileUri
          ? isInProgress
            ? "Removing bookmark"
            : status
              ? "Canceled removal of bookmark"
              : "Removed bookmark"
          : isInProgress
            ? "Deleting"
            : status
              ? "Canceled deletion of"
              : "Deleted";
      default:
        return "";
    }
  };
  useCancelStepIndices = () => {
    var agentConversationId = useAgentConversationId(),
      { cancelCascadeSteps: cancelCascadeSteps } = useAgentServiceContext();
    return {
      cancelStepIndices: React.useCallback(
        (stepIndices) => {
          if (agentConversationId) {
            cancelCascadeSteps(agentConversationId, stepIndices).catch((error) => {
              console.error(error);
            });
          } else {
            console.warn("Could not cancel step indices - cascadeId was not provided.");
          }
        },
        [agentConversationId, cancelCascadeSteps]
      ),
    };
  };
  ToolOutputTokenCount = ({ tokenCount: tokenCount }) =>
    tokenCount ? (
      <span className="ml-1 flex items-center text-sm text-gray-500">
        <SymbolIcon name="arrow_downward" size={12} className="mr-1" />
        {tokenCount}
        {" tokens"}
      </span>
    ) : (
      <div className="loader min-h-3.5 min-w-3.5 max-w-3.5 mx-2 max-h-3.5 flex-none" />
    );
  ArtifactCodeActionStepCard = (props) => {
    var prefix = props.step,
      status = props.status;
    props = props.metadata;
    var { stepHandler: { isViewOnlyMode: isViewOnlyMode } = {} } = useCortexStepHandler(),
      { cancelStepIndices: cancelStepIndices } = useCancelStepIndices();
    isViewOnlyMode = !!isViewOnlyMode?.();
    var fileUri = getCodeActionTargetUri(prefix);
    prefix = getArtifactCodeActionPrefix(prefix.actionSpec, status, fileUri);
    var stepIndex = props?.sourceTrajectoryStepInfo?.stepIndex,
      handleCancel = React.useCallback(() => {
        if (stepIndex !== undefined) {
          cancelStepIndices([stepIndex]);
        } else {
          console.error("No step index found for artifact code action step");
        }
      }, [stepIndex, cancelStepIndices]);
    return (
      <ExpandableStepCard
        loading={isStepInProgress(status)}
        title={
          fileUri && prefix ? (
            <ToolStepTitle prefix={prefix} content={<FileLinkPill fileUri={fileUri} />} />
          ) : (
            <ToolStepTitle content="Unknown edit" />
          )
        }
        cta={
          isViewOnlyMode ? null : [
              cortexPb.CortexStepStatus.RUNNING,
              cortexPb.CortexStepStatus.WAITING,
            ].includes(status) ? (
            <CancelStepButton onCancel={handleCancel} />
          ) : isStepInProgress(status) ? (
            <ToolOutputTokenCount tokenCount={props?.toolCallOutputTokens} />
          ) : null
        }
        supplementaryView={null}
      />
    );
  };
  CortexStepStatusCta = ({ status: status, metadata: metadata, onCancel: onCancel }) => {
    switch (
      React.useMemo(
        () =>
          [cortexPb.CortexStepStatus.RUNNING, cortexPb.CortexStepStatus.WAITING].includes(status)
            ? 1
            : isStepInProgress(status)
              ? 0
              : status === cortexPb.CortexStepStatus.CANCELED
                ? 3
                : 2,
        [status]
      )
    ) {
      case 0:
        return <ToolOutputTokenCount tokenCount={metadata?.toolCallOutputTokens} />;
      case 1:
        return <CancelStepButton onCancel={onCancel} />;
      case 2:
        return null;
      case 3:
        return null;
    }
  };
  QuestionAnswerEntry = ({ entry: entry }) => {
    var { renderers: renderers } = useCortexStepHandler();
    renderers = renderers.markdown;
    var answerText = (() => {
        if (entry.skipped) return "Skipped";
        var answers = entry.options
          .filter((option) => entry.selectedOptionIds.includes(option.id))
          .map((item) => item.text);
        if (entry.writeInResponse) {
          answers.push(`${entry.writeInResponse} (write-in)`);
        }
        return answers.length === 0 ? "No answer provided" : answers.join(", ");
      })(),
      isUnanswered = answerText === "No answer provided";
    return (
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 p-2">
        {React.createElement(
          renderers,
          {
            className: "font-medium",
          },
          entry.question ?? ""
        )}
        {React.createElement(
          renderers,
          {
            disableMath: true,
            className: `${isUnanswered ? "text-muted-foreground" : "text-secondary-foreground"} [&_p]:!my-0 [&_ol]:!my-0 [&_ul]:!my-0 [&_li]:!my-0`,
          },
          answerText
        )}
      </div>
    );
  };
  CollapsibleSection2 = ({
    trigger: trigger,
    "aria-label": ariaLabel,
    children: children,
    defaultExpanded = false,
    isActive: isActive,
    triggerVisible = true,
    dataTestId: dataTestId,
    contentClassName: contentClassName,
    maxHeight: maxHeight,
    onToggle: onToggle,
    onCollapseComplete: onCollapseComplete,
    autoScroll = false,
    smoothScroll = true,
    trailing: trailing,
    belowTrigger: belowTrigger,
  }) => {
    var [current, setCurrent] = React.useState(defaultExpanded);
    trigger = typeof trigger === "function" ? trigger(current) : trigger;
    var resolvedAriaLabel = ariaLabel ?? (typeof trigger === "string" ? trigger : undefined);
    ariaLabel = React.useRef(defaultExpanded);
    if (current) {
      ariaLabel.current = true;
    }
    var [prevIsActive, setPrevIsActive] = React.useState(false);
    if (isActive !== undefined && isActive !== prevIsActive) {
      setPrevIsActive(isActive);
      setCurrent(isActive);
    }
    var {
        scrollRef: scrollRef,
        overflow: overflow,
        hasOverflow: hasOverflow,
        onScroll: onScroll,
      } = useScrollOverflow(),
      id = React.useId(),
      { viewportRef: viewportRef, contentRef: contentRef } = useAutoScroll({
        disabled: !autoScroll || !isActive,
        smoothScroll: smoothScroll,
      });
    isActive = React.useCallback(
      (current) => {
        viewportRef.current = current;
        scrollRef(current);
      },
      [viewportRef, scrollRef]
    );
    var ref = React.useRef(defaultExpanded);
    React.useEffect(() => {
      if (ref.current && !current) {
        onCollapseComplete?.();
      }
      ref.current = current;
    }, [current, onCollapseComplete]);
    var [isVisible, setIsVisible] = React.useState(defaultExpanded);
    React.useEffect(() => {
      if (current) {
        requestAnimationFrame(() => setIsVisible(true));
      } else {
        setIsVisible(false);
      }
    }, [current]);
    defaultExpanded = (
      <button
        type="button"
        id={id}
        aria-label={resolvedAriaLabel}
        aria-expanded={current}
        data-testid={dataTestId}
        onClick={(event) => {
          var nextExpanded = !current;
          setCurrent(nextExpanded);
          onToggle?.(nextExpanded, event.currentTarget);
        }}
        className={joinClassNames(
          "group flex items-center gap-1 text-left text-base px-2 min-h-8 py-1 rounded-lg tabular-nums select-none cursor-pointer",
          trailing ? "w-auto shrink-0" : "w-full",
          "text-foreground hover:bg-muted transition-[opacity,background-color]",
          !triggerVisible && "hidden"
        )}
      >
        {trigger}
        <SymbolIcon
          name="chevron_right"
          className={joinClassNames(
            "h-3.5 w-3.5 shrink-0 transition-all duration-200 text-muted-foreground",
            current
              ? "text-secondary-foreground rotate-90"
              : "text-muted-foreground group-hover:text-secondary-foreground"
          )}
        />
      </button>
    );
    return (
      <div className="relative">
        {trailing && triggerVisible ? (
          <div className="flex min-w-0 items-center">
            {defaultExpanded}
            {trailing}
          </div>
        ) : (
          defaultExpanded
        )}
        {belowTrigger}
        {current && (
          <div
            ref={isActive}
            onScroll={onScroll}
            tabIndex={hasOverflow ? 0 : undefined}
            role={hasOverflow ? "group" : undefined}
            aria-labelledby={hasOverflow ? id : undefined}
            className={joinClassNames(
              "overflow-y-auto outline-none focus-visible:ring-1 focus-visible:ring-ring rounded",
              "bleed-contain",
              triggerVisible && "pl-3 pt-0.5",
              contentClassName
            )}
            style={{
              maxHeight: maxHeight,
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(-6px)",
              transition: "opacity 150ms ease-out, transform 150ms ease-out",
              maskImage:
                overflow.top && overflow.bottom
                  ? "linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)"
                  : overflow.top
                    ? "linear-gradient(to bottom, transparent, black 10%)"
                    : overflow.bottom
                      ? "linear-gradient(to bottom, black 90%, transparent)"
                      : undefined,
            }}
          >
            <div ref={contentRef}>{ariaLabel.current && children}</div>
          </div>
        )}
      </div>
    );
  };
  ExecuteNotebookStepCard = ({ status: status, step: step, error: error }) => {
    var fileUri = step.args?.absolutePathUri;
    step = isStepInProgress(status);
    fileUri = (
      <ToolStepTitle
        prefix={`${error ? "Failed to execute" : step ? "Executing" : "Executed"} notebook`}
        content={fileUri ? <FileLinkPill fileUri={fileUri} /> : <span>Unknown Notebook</span>}
      />
    );
    return (
      <ExpandableStepCard
        loading={step}
        status={status}
        error={error}
        title={fileUri}
        cta={null}
        supplementaryView={null}
      />
    );
  };
  SearchStepCard = ({
    status: status,
    error: error,
    query: query,
    prefixOverride: prefixOverride,
    numResults: numResults,
    supplementaryView: supplementaryView,
    userInteraction: userInteraction,
    searchUrl: searchUrl,
  }) => {
    var [isExpanded, setIsExpanded] = React.useState(
        !!error || status === cortexPb.CortexStepStatus.ERROR
      ),
      { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      title = React.useMemo(
        () => (
          <div className="flex items-center gap-1 overflow-hidden group">
            <span className="text-muted-foreground shrink-0">
              <TransitionText
                text={prefixOverride || (isStepInProgress(status) ? "Searching" : "Searched")}
              />
            </span>
            <span className="overflow-hidden text-ellipsis whitespace-nowrap text-muted-foreground">
              {query}
            </span>
            {numResults > 0 && (
              <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-sm leading-none text-muted-foreground">
                {numResults} {numResults === 1 ? "result" : "results"}
              </span>
            )}
          </div>
        ),
        [status, query, numResults, prefixOverride]
      ),
      handleClick = React.useCallback(
        (event) => {
          event.stopPropagation();
          if (searchUrl) {
            openUrlInSystemBrowser(searchUrl);
          }
        },
        [searchUrl, openUrlInSystemBrowser]
      ),
      ctaButton = React.useMemo(
        () =>
          searchUrl ? (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open search in external browser"
              onClick={handleClick}
            >
              <SymbolIcon name="open_in_new" className="h-3.5 w-3.5" />
            </Button>
          ) : null,
        [searchUrl, handleClick]
      ),
      errorView = React.useMemo(() => {
        if (!error) return null;
        var {
            userErrorMessage: userErrorMessage,
            errorCodePrefix: errorCodePrefix,
            errorParts: errorParts,
          } = normalizeUserErrorDetails(error),
          errorContent =
            errorParts && errorParts.length > 0
              ? errorParts.map((item, index) =>
                  item.part.case === "text" ? <span key={index}>{item.part.value}</span> : null
                )
              : userErrorMessage;
        return (
          <div className="inline-flex flex-row flex-wrap items-center gap-1 text-secondary-foreground">
            {errorCodePrefix}
            {errorContent}
          </div>
        );
      }, [error]);
    return (
      <ExpandableStepCard
        loading={isStepInProgress(status)}
        status={status}
        error={error}
        title={title}
        cta={ctaButton}
        supplementaryView={
          supplementaryView || userInteraction ? (
            <>
              {userInteraction}
              <div className="text-secondary-foreground">{supplementaryView}</div>
            </>
          ) : null
        }
        errorView={errorView}
        isExpanded={isExpanded}
        onToggle={() => setIsExpanded(!isExpanded)}
        hasSupplementaryView={!(!supplementaryView && !userInteraction)}
      />
    );
  };
  GenerateImagePreview = ({ step: step, status: status }) => {
    var { stepHandler: { openFile: openFile, resolveArtifactUrl: resolveArtifactUrl } = {} } =
        useCortexStepHandler(),
      artifactUrl = useArtifactFileAccessMode(),
      src = useConversationId(),
      generatedMedia = step.generatedMedia,
      handleOpen = generatedMedia?.uri || undefined;
    artifactUrl =
      handleOpen && artifactUrl === "artifactServer"
        ? resolveArtifactUrl?.(handleOpen) || undefined
        : undefined;
    var { blobUrl: blobUrl } = useFileBlobUrl(
      handleOpen && !artifactUrl ? handleOpen : undefined,
      undefined,
      undefined,
      src
    );
    src = undefined;
    if (handleOpen) {
      src = artifactUrl ?? blobUrl;
    } else {
      if (generatedMedia?.payload.case === "inlineData") {
        src = generatedMedia ? getInlineMediaDataUrl(generatedMedia) : undefined;
      }
    }
    status = isStepInProgress(status) && !src;
    handleOpen = React.useCallback(() => {
      if (generatedMedia?.uri) {
        openFile?.(generatedMedia.uri);
      }
    }, [generatedMedia?.uri, openFile]);
    return src || status ? (
      <div className="px-2 py-1">
        {step.prompt && (
          <div className="mb-2">
            <div className="text-muted-foreground mb-0.5">Prompt</div>
            <div className="whitespace-pre-wrap">{step.prompt}</div>
          </div>
        )}
        {status ? (
          <div className="rounded bg-gray-500/60 flex justify-center items-center animate-pulse aspect-square w-full max-w-[250px]" />
        ) : (
          <ZoomableImagePreview src={src} alt="Generated image preview" onOpen={handleOpen} />
        )}
      </div>
    ) : null;
  };
  IMAGE_GENERATION_MODELS = {
    "gemini-3.1-flash-image": {
      displayName: "Gemini 3.1 Flash Image",
      isNewModel: true,
    },
    "gemini-3-pro-image": {
      displayName: "Gemini 3 Pro Image",
      isNewModel: false,
    },
    "gemini-2.5-flash-image": {
      displayName: "Gemini 2.5 Flash Image",
      isNewModel: false,
    },
  };
  EXCLUDED_GENERIC_TOOL_REGEX = /^(?:send_message(?:_to_user)?|update_focus)$/;
  INLINE_IMAGE_URL_REGEX = /^(?:data:image\/|blob:)/i;
  STATIC_ARTIFACT_URL_REGEX =
    /^(?:\/static\/artifacts\/|https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\/static\/artifacts\/)/i;
  SANDBOX_SCREENSHOT_FILENAME_REGEX = /^step_\d+(?:_shot_\d+(?:_[A-Za-z0-9_-]+)?)?\.png$/i;
  JSON_CODE_FENCE_REGEX = /^```(?:json)?\s*([\s\S]*?)\s*```$/i;
  STEP_OUTPUT_JSON_PATH_REGEX = /^([\s\S]*?)([/\\])outputs\2(step_\d+)\.json$/;
  isImageOrEmptyMimeType = (mimeType = "") => !mimeType.trim() || /^image\//i.test(mimeType.trim());
  UNAVAILABLE_SLICE_STATE = {
    total: 0,
    run: false,
    ok: false,
  };
  RUNNING_SLICE_STATE = {
    total: 0,
    run: true,
    ok: true,
  };
  browserStepsSliceSelector = {
    selector: function (state) {
      var trajectorySlice = state?.trajectorySlice;
      if (!state || (!trajectorySlice && state.status === cortexPb.CascadeRunStatus.UNSPECIFIED))
        return UNAVAILABLE_SLICE_STATE;
      var isWorking = getCascadeWorkingStatus(
        {
          status: state.status,
        },
        false
      ).isWorking;
      return state.status === cortexPb.CascadeRunStatus.UNSPECIFIED ||
        (state.fullyIdle && !isWorking)
        ? {
            raw: trajectorySlice?.stepsInSlice,
            total: trajectorySlice?.totalStepsLength ?? 0,
            run: false,
            ok: true,
          }
        : RUNNING_SLICE_STATE;
    },
    equalityFn: (prev, next) =>
      prev.raw === next.raw &&
      prev.total === next.total &&
      prev.run === next.run &&
      prev.ok === next.ok,
  };
  liveBrowserConvoSelectListeners = new Set();
  browserStepRecordedListeners = new Set();
  browserStepSubscribersByConvo = new Map();
  activeBrowserStepRecords = new Map();
  subagentNotifyDepthMap = new Map();
  dirtySubagentConversations = new Set();
  nextBrowserStepSeq = 1;
  snapshot = [];
  noopConvoStoreSubscribe = () => () => {};
  selectIsCloudConversation = (state, cascadeId) => !!getTrajectorySummary(state, cascadeId)?.cloud;
  selectIsConversationActive = (state, cascadeId) => {
    state = getTrajectorySummary(state, cascadeId);
    cascadeId = getCascadeWorkingStatus(state, false).isWorking;
    return !state?.killed && (!!state?.notFullyIdle || cascadeId);
  };
  selectIsCascadeUserCanceled = (state, cascadeId) =>
    (state = state?.trajectorySummaries) ? isCascadeUserCanceled(state, cascadeId) : false;
  useCancelCascade = () => {
    var cancelCascadeInvocation = React.useContext(AgentServiceContext)?.cancelCascadeInvocation;
    return React.useCallback(
      (cascadeId) => {
        if (cancelCascadeInvocation)
          return cancelCascadeInvocation({
            cascadeId: cascadeId,
            killBackgroundTasks: true,
          });
      },
      [cancelCascadeInvocation]
    );
  };
  SPINNER_DOT_ANIMATION_DELAYS = ["0s", "-1.05s", "-0.35s", "-0.7s"];
  CARET_ANIMATION_STYLE = {
    animation: "agentStateCaret 2.8s ease-in-out infinite",
  };
  SYNCED_ANIMATION_NAMES = new Set(
    "spin ping pulse pulse-strong agy-fav-dcspin agentStateDot agentStateCaret unread-ping shimmer-text-mask shimmer-text-content skeleton-shimmer".split(
      " "
    )
  );
  AgentStatusSpinner = ({ size = 16, className: className, ...restProps }) => {
    var width = Math.max(3, Math.round(size / 4)),
      gap = Math.max(2, Math.round(size / 8));
    return (
      <span
        aria-hidden="true"
        className={joinClassNames("grid place-content-center", className)}
        style={{
          width: size,
          height: size,
          gridTemplateColumns: `repeat(2, ${width}px)`,
          gap: `${gap}px`,
        }}
        data-testid="status-loading-spinner"
        {...restProps}
      >
        {SPINNER_DOT_ANIMATION_DELAYS.map((item) => (
          <span
            key={item}
            data-agent-state-dot=""
            className="rounded-full bg-current"
            style={{
              width: width,
              height: width,
              animation: `agentStateDot 1.4s ease-in-out ${item} infinite`,
            }}
          />
        ))}
      </span>
    );
  };
  BackgroundWorkingIcon = ({ size = 16, className: className, animate = true, ...restProps }) => (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      data-testid="status-task-running"
      {...restProps}
    >
      <path d="M3.7 5.2L6.7 8L3.7 10.8" />
      <path
        data-agent-state-caret={animate ? "" : undefined}
        d="M8.3 10.8H12.3"
        style={animate ? CARET_ANIMATION_STYLE : undefined}
      />
    </svg>
  );
  TOOL_NAMES_BY_ICON = {
    help: ["ask_question"],
    description:
      "view_file read_resource write_to_file replace_file_content multi_replace_file_content sed_file notebook_edit".split(
        " "
      ),
    folder: ["list_dir", "list_resources"],
    terminal:
      "run_command command_status send_command_input read_terminal manage_task build_cleaner build_targets test_targets".split(
        " "
      ),
    search: ["code_search", "grep_search", "moma_search", "find_by_name", "skill_search"],
    language: ["search_web", "read_url_content"],
    code_blocks: ["fetch_changelist", "changelist_findings"],
  };
  TOOL_ICON_BY_NAME = Object.create(null);
  for (let iconName of Object.keys(TOOL_NAMES_BY_ICON))
    for (let toolName of TOOL_NAMES_BY_ICON[iconName]) TOOL_ICON_BY_NAME[toolName] = iconName;
  AgentStatusIcon = ({
    isPendingUserInteraction: isPendingUserInteraction,
    toolName: toolName,
    permissionAction: permissionAction,
    isLoading: isLoading,
    isUnread: isUnread,
    idleFallback: idleFallback,
    isBackgroundWorking: isBackgroundWorking,
    showPingAnimation = true,
    size = 16,
  }) =>
    isPendingUserInteraction ? (
      ((isPendingUserInteraction = toolName?.split(":").pop() ?? ""),
      (permissionAction =
        isPendingUserInteraction === "ask_permission"
          ? permissionAction === "command"
            ? "terminal"
            : permissionAction === "read_file" || permissionAction === "write_file"
              ? "description"
              : "lock"
          : (TOOL_ICON_BY_NAME[isPendingUserInteraction] ?? "notifications")),
      (
        <AttentionDotBadge show size={size} ping={showPingAnimation}>
          {permissionAction === "terminal" ? (
            <TerminalSquareIcon width={String(size)} height={String(size)} className="shrink-0" />
          ) : (
            <SymbolIcon name={permissionAction} size={size} className="shrink-0 opacity-70" />
          )}
        </AttentionDotBadge>
      ))
    ) : isBackgroundWorking ? (
      <BackgroundWorkingIcon size={size} className="shrink-0 opacity-70" />
    ) : isLoading ? (
      <AgentStatusSpinner size={size} className="shrink-0 opacity-70" />
    ) : isUnread ? (
      <div
        data-testid="status-unread-dot"
        className="relative flex items-center justify-center"
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
      >
        <div className="absolute h-3.5 w-3.5 bg-primary rounded-full opacity-10" />
        <div className="h-1.5 w-1.5 bg-primary rounded-full" />
      </div>
    ) : (
      <>{idleFallback}</>
    );
  latestStepTitleSelector = {
    selector: (state) => {
      state = state?.trajectorySlice?.stepsInSlice ?? [];
      for (let b = state.length - 1; b >= 0 && state[b].step.case !== "userInput"; b--) {
        let stepDisplayTitle = getStepDisplayTitle(state[b]);
        if (stepDisplayTitle) return stepDisplayTitle;
      }
      return "";
    },
  };
  noopStoreSubscribe3 = () => () => {};
  AGENT_MESSAGE_SENDER_REGEX =
    /^\[Message\](?:\s+timestamp=\S+)?\s+sender=(\S+)\s+priority=\S+\s+content=/;
  externalChildrenByParentCache = new WeakMap();
  StepProgressBar = ({ step: step, visible: visible }) => {
    var hasProgressTotal = step.progressTotal > 0;
    step = hasProgressTotal ? Math.min(100, (step.progress / step.progressTotal) * 100) : 0;
    return (
      <AnimatedCollapse shouldShow={visible} durationMs={200} easingClassName="ease-in-out">
        <div className="flex flex-col gap-1 pb-1">
          {hasProgressTotal && (
            <div className="flex items-center justify-between">
              <span className="ml-auto text-sm tabular-nums text-muted-foreground">
                {Math.round(step)}%
              </span>
            </div>
          )}
          <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
            {hasProgressTotal ? (
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
                style={{
                  width: `${step}%`,
                }}
              />
            ) : (
              <div className="h-full w-full animate-pulse rounded-full bg-primary" />
            )}
          </div>
        </div>
      </AnimatedCollapse>
    );
  };
  ElicitationBooleanField = ({ name: name, schema: schema, value: value, onChange: onChange }) => (
    <div className="flex items-center">
      <input
        id={name}
        type="checkbox"
        className="!h-4 !w-4 rounded border bg-background border-border focus:outline-none focus:border-primary !rounded cursor-pointer"
        checked={value}
        onChange={(event) => onChange(event.target.checked)}
        placeholder={schema.title || name}
      />
      <label htmlFor={name} className="ml-2 select-none cursor-pointer">
        {schema.title || "Enabled"}
      </label>
    </div>
  );
  ElicitationFieldLabel = ({ property: property }) => (
    <div>
      <label htmlFor={property.title}>{property.title}</label>
      {property.description && (
        <p className="text-sm text-secondary-foreground mt-0.5">{property.description}</p>
      )}
    </div>
  );
  ElicitationSelectField = ({ name: name, schema: schema, value: value, onChange: onChange }) => {
    schema =
      schema.enum?.map((value) => ({
        value: value,
        title: value,
      })) ??
      schema.oneOf?.map((item) => ({
        value: item.const,
        title: item.title,
      })) ??
      [];
    return (
      <select
        id={name}
        className="w-full !px-2 !py-1 !rounded border !bg-background !ring-0 !border-border !focus:outline-none !focus:border-primary !focus:ring-1 !focus:ring-primary !placeholder:text-placeholder !text-foreground"
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="" disabled>
          Select an option...
        </option>
        {schema.map((item) => (
          <option key={item.value} value={item.value}>
            {item.title}
          </option>
        ))}
      </select>
    );
  };
  ElicitationMultiSelectField = ({
    name: name,
    schema: schema,
    value = [],
    onChange: onChange,
  }) => {
    schema =
      schema.items.enum?.map((value) => ({
        value: value,
        title: value,
      })) ??
      schema.items.anyOf?.map((item) => ({
        value: item.const,
        title: item.title,
      })) ??
      [];
    var handleToggle = (value2, checked) => {
      if (checked) {
        onChange([...value, value2]);
      } else {
        onChange(value.filter((item) => item !== value2));
      }
    };
    return (
      <div className="flex flex-col gap-1 border border-border rounded p-2 bg-background max-h-40 overflow-y-auto">
        {schema.map((item) => (
          <div key={item.value} className="flex items-center">
            <input
              id={`${name}-${item.value}`}
              type="checkbox"
              className="!h-4 !w-4 rounded border bg-background border-border focus:outline-none focus:border-primary !rounded cursor-pointer"
              checked={value.includes(item.value)}
              onChange={(event) => handleToggle(item.value, event.target.checked)}
            />
            <label htmlFor={`${name}-${item.value}`} className="ml-2 select-none cursor-pointer">
              {item.title}
            </label>
          </div>
        ))}
      </div>
    );
  };
  ElicitationNumberField = ({ name: name, schema: schema, value: value, onChange: onChange }) => (
    <input
      id={name}
      type="number"
      className="w-full !px-2 !py-1 !rounded border !bg-background !ring-0 !border-border !focus:outline-none !focus:border-primary !focus:ring-1 !focus:ring-primary !placeholder:text-placeholder !text-foreground"
      value={value ?? ""}
      onChange={(event) => {
        event = event.target.value;
        if (event === "") {
          onChange(undefined);
        } else {
          onChange(Number(event));
        }
      }}
      placeholder={schema.title || name}
    />
  );
  ElicitationStringField = ({ name: name, schema: schema, value: value, onChange: onChange }) => {
    var type = React.useMemo(() => {
      switch (schema.format) {
        case "email":
          return "email";
        case "uri":
          return "url";
        case "date":
          return "date";
        case "date-time":
          return "datetime-local";
        default:
          return "text";
      }
    }, [schema.format]);
    return (
      <input
        id={name}
        type={type}
        className="w-full !px-2 !py-1 !rounded border !bg-background !ring-0 !border-border !focus:outline-none !focus:border-primary !focus:ring-1 !focus:ring-primary !placeholder:text-placeholder !text-foreground"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={schema.title || name}
      />
    );
  };
  ElicitationSchemaField = ({
    propertyKey: name,
    property: schema,
    value: value,
    updateValue: updateValue,
    error: error,
  }) => (
    <div>
      <div className="pb-0.5">
        <ElicitationFieldLabel property={schema} />
      </div>
      {(() => {
        switch (schema.type) {
          case "array":
            return "items" in schema && (schema.items?.enum || schema.items?.anyOf) ? (
              <ElicitationMultiSelectField
                key={name}
                name={name}
                schema={schema}
                value={value || []}
                onChange={(nextValue) => updateValue(name, nextValue)}
              />
            ) : null;
          case "string":
            return "enum" in schema || "oneOf" in schema ? (
              <ElicitationSelectField
                key={name}
                name={name}
                schema={schema}
                value={value}
                onChange={(nextValue) => updateValue(name, nextValue)}
              />
            ) : (
              <ElicitationStringField
                key={name}
                name={name}
                schema={schema}
                value={value}
                onChange={(nextValue) => updateValue(name, nextValue)}
              />
            );
          case "number":
          case "integer":
            return (
              <ElicitationNumberField
                key={name}
                name={name}
                schema={schema}
                value={value}
                onChange={(nextValue) => updateValue(name, nextValue)}
              />
            );
          case "boolean":
            return (
              <ElicitationBooleanField
                key={name}
                name={name}
                schema={schema}
                value={value}
                onChange={(nextValue) => updateValue(name, nextValue)}
              />
            );
          default:
            return null;
        }
      })()}
      {error && <p className="text-red-500 text-sm pl-1">{error}</p>}
    </div>
  );
  useSendElicitation = (sourceTrajectoryStepInfo) => {
    var { sendInteraction: sendInteraction } = useCascadeUserInteraction(),
      agentConversationId = useAgentConversationId(),
      { trajectoryId: trajectoryId, stepIndex: stepIndex } = sourceTrajectoryStepInfo || {};
    return React.useCallback(
      (action, content = {}) => {
        if (agentConversationId && trajectoryId && stepIndex !== undefined) {
          sendInteraction(agentConversationId, trajectoryId, stepIndex, {
            case: "elicitation",
            value: create(cortexPb.ElicitationInteractionSchema, {
              action: action,
              contentJson: JSON.stringify(content),
            }),
          });
        } else {
          console.error("Missing required fields for elicitation interaction");
        }
      },
      [trajectoryId, stepIndex, agentConversationId, sendInteraction]
    );
  };
  McpElicitationForm = ({ sourceTrajectoryStepInfo: sourceTrajectoryStepInfo, schema: schema }) => {
    var handleClick = React.useMemo(() => {
        var defaults = {};
        for (let [key, property] of Object.entries(schema.properties ?? {}))
          defaults[key] = getSchemaPropertyDefaultValue(property);
        return defaults;
      }, [schema.properties]),
      [values, setValues] = React.useState(handleClick),
      [errors, setErrors] = React.useState({}),
      updateValue = React.useCallback((key, value) => {
        setValues((prev) => ({
          ...prev,
          [key]: value,
        }));
      }, []),
      sendElicitation = useSendElicitation(sourceTrajectoryStepInfo);
    sourceTrajectoryStepInfo = React.useCallback(
      (validationErrors) => {
        validationErrors.preventDefault();
        validationErrors = {};
        var set = new Set(schema.required || []);
        for (let [key, prop] of Object.entries(schema.properties ?? {})) {
          let propertyKey = key,
            propertySchema = prop;
          var fieldValue = values[propertyKey];
          let isEmpty =
            fieldValue === undefined ||
            fieldValue === null ||
            fieldValue === "" ||
            (Array.isArray(fieldValue) && fieldValue.length === 0);
          if (set.has(propertyKey) && isEmpty)
            validationErrors[propertyKey] = "This field is required";
          else if (!isEmpty)
            switch (propertySchema.type) {
              case "string":
                if (
                  "minLength" in propertySchema &&
                  propertySchema.minLength !== undefined &&
                  fieldValue.length < propertySchema.minLength
                )
                  validationErrors[propertyKey] = `Minimum length is ${propertySchema.minLength}`;
                if (
                  "maxLength" in propertySchema &&
                  propertySchema.maxLength !== undefined &&
                  fieldValue.length > propertySchema.maxLength
                )
                  validationErrors[propertyKey] = `Maximum length is ${propertySchema.maxLength}`;
                if ("pattern" in propertySchema && propertySchema.pattern !== undefined)
                  try {
                    if (!new RegExp(propertySchema.pattern).test(fieldValue)) {
                      validationErrors[propertyKey] = `Input must match ${propertySchema.pattern}`;
                    }
                  } catch (error) {
                    console.warn("Invalid regex pattern in schema", propertySchema.pattern, error);
                  }
                break;
              case "number":
              case "integer":
                if (propertySchema.minimum !== undefined && fieldValue < propertySchema.minimum)
                  validationErrors[propertyKey] = `Minimum value is ${propertySchema.minimum}`;
                if (propertySchema.maximum !== undefined && fieldValue > propertySchema.maximum)
                  validationErrors[propertyKey] = `Maximum value is ${propertySchema.maximum}`;
                break;
              case "array":
                if (
                  propertySchema.minItems !== undefined &&
                  fieldValue.length < propertySchema.minItems
                )
                  validationErrors[propertyKey] =
                    `Select at least ${propertySchema.minItems} items`;
                if (
                  propertySchema.maxItems !== undefined &&
                  fieldValue.length > propertySchema.maxItems
                )
                  validationErrors[propertyKey] = `Select at most ${propertySchema.maxItems} items`;
            }
        }
        setErrors(validationErrors);
        if (!(Object.keys(validationErrors).length > 0)) {
          sendElicitation("accept", values);
        }
      },
      [sendElicitation, values, schema]
    );
    handleClick = React.useCallback(() => {
      sendElicitation("decline");
    }, [sendElicitation]);
    return (
      <form
        onSubmit={sourceTrajectoryStepInfo}
        onClick={(event) => event.stopPropagation()}
        className="flex flex-col gap-1"
      >
        <div className="flex flex-col gap-2">
          {Object.entries(schema.properties ?? {}).map(([propertyKey, property]) => (
            <ElicitationSchemaField
              key={propertyKey}
              propertyKey={propertyKey}
              property={property}
              updateValue={updateValue}
              value={values[propertyKey]}
              error={errors[propertyKey]}
            />
          ))}
        </div>
        <div className="flex items-center justify-end gap-4 pt-2">
          <Button variant="ghost" size="xs" type="button" onClick={handleClick}>
            Decline
          </Button>
          <Button variant="primary" type="submit" size="xs">
            Submit
          </Button>
        </div>
      </form>
    );
  };
  McpElicitationUrlPrompt = ({ url: url, sourceTrajectoryStepInfo: sourceTrajectoryStepInfo }) => {
    var { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      sendElicitation = useSendElicitation(sourceTrajectoryStepInfo);
    sourceTrajectoryStepInfo = React.useCallback(() => {
      sendElicitation("decline");
    }, [sendElicitation]);
    var handleClick = React.useCallback(() => {
      openUrlInSystemBrowser(url);
      sendElicitation("accept");
    }, [sendElicitation, url, openUrlInSystemBrowser]);
    return (
      <div className="flex flex-col w-full gap-2">
        <span className="font-mono break-all underline-offset-4 group-hover:underline bg-muted px-2 rounded-md self-start">
          {url}
        </span>
        <div className="flex justify-end items-center w-full gap-4">
          <Button variant="ghost" size="xs" onClick={sourceTrajectoryStepInfo}>
            Decline
          </Button>
          <Button variant="primary" size="xs" onClick={handleClick} className="font-normal">
            <span>Open URL</span>
            <SymbolIcon name="open_in_new" size={14} className="flex-shrink-0" />
          </Button>
        </div>
      </div>
    );
  };
  McpElicitationPrompt = ({
    sourceTrajectoryStepInfo: sourceTrajectoryStepInfo,
    elicitation: elicitation,
  }) => {
    var schema = React.useMemo(() => {
      var validatedJson = parseValidatedJson(
        elicitation.requestedSchemaJson,
        isElicitationObjectSchema
      );
      if (!validatedJson.success && elicitation.requestedSchemaJson) {
        console.error("Failed to parse elicitation schema:", validatedJson.error.message);
      }
      return validatedJson.success ? validatedJson.data : null;
    }, [elicitation.requestedSchemaJson]);
    return (elicitation.mode === "url" && !elicitation.url) ||
      (!schema && elicitation.mode !== "url") ? null : (
      <div>
        <div className="flex flex-col gap-2">
          <p>{elicitation.message}</p>
          {elicitation.mode === "url" ? (
            <McpElicitationUrlPrompt
              url={elicitation.url}
              sourceTrajectoryStepInfo={sourceTrajectoryStepInfo}
            />
          ) : (
            <McpElicitationForm
              sourceTrajectoryStepInfo={sourceTrajectoryStepInfo}
              schema={schema}
            />
          )}
        </div>
      </div>
    );
  };
  SUBAGENT_DISPLAY_META = new Map([
    [
      "browser",
      {
        label: "Browser Use",
        icon: "language",
      },
    ],
  ]);
  BrowserPagesStepList = ({ step: step }) => (
    <div className="flex flex-col space-y-1 px-2 py-1">
      {step.pages.length > 0 ? (
        <div className="max-h-32 overflow-y-auto w-full">
          {step.pages.map((page) => (
            <BrowserPagePill key={page.pageId} page={page} />
          ))}
        </div>
      ) : (
        <p className="px-1 text-sm font-medium text-secondary-foreground">No browser pages open</p>
      )}
    </div>
  );
  ClickableImageThumbnail = ({ image: image }) => {
    var [isOpen, setIsOpen] = React.useState(false),
      src = React.useMemo(() => getInlineMediaDataUrl(image), [image]);
    return (
      <>
        <ImageContextMenu src={src} originalFilePath={image.description || image.uri}>
          <div
            className="group relative flex cursor-pointer justify-center"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            <img
              src={src}
              alt="User uploaded image"
              className="h-24 w-24 rounded-md border border-border object-cover transition-opacity hover:opacity-90"
            />
          </div>
        </ImageContextMenu>
        <MediaModal
          media={image}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
        />
      </>
    );
  };
  formatJsonCodeBlock = (jsonString) => {
    try {
      return "```json\n" + JSON.stringify(JSON.parse(jsonString), null, 2) + "\n```";
    } catch {
      return "```json\n" + jsonString + "\n```";
    }
  };
  McpToolStepDetails = ({
    mcpStep: mcpStep,
    errorDetailsProp: errorDetailsProp,
    sourceTrajectoryStepInfo: sourceTrajectoryStepInfo,
    requestedInteraction: requestedInteraction,
    debugMode = false,
  }) => {
    var { renderers: renderers } = useCortexStepHandler();
    renderers = renderers.markdown;
    var fileUri = mcpStep.toolCall,
      hasMedia = fileUri?.argumentsJson ? parseJsonObject(fileUri.argumentsJson) : null,
      isArgsEmpty = hasMedia ? Object.keys(hasMedia).length === 0 : true;
    hasMedia = mcpStep.media.length > 0;
    var { errorCodePrefix: errorCodePrefix, userErrorMessage: userErrorMessage } =
        normalizeUserErrorDetails(errorDetailsProp),
      hasRenderInfo = hasVisibleRenderInfoContent(mcpStep.renderInfo, debugMode);
    if (
      (requestedInteraction =
        requestedInteraction?.interaction?.case === "elicitation"
          ? requestedInteraction.interaction.value
          : null)
    )
      return (
        <McpElicitationPrompt
          sourceTrajectoryStepInfo={sourceTrajectoryStepInfo}
          elicitation={requestedInteraction}
        />
      );
    if (hasRenderInfo)
      return <StepRenderInfoContent renderInfo={mcpStep.renderInfo} debugMode={debugMode} />;
    sourceTrajectoryStepInfo = [];
    if (fileUri?.argumentsJson && !isArgsEmpty) {
      sourceTrajectoryStepInfo.push(
        <div className="flex flex-col" key="args">
          <span className="text-secondary-foreground">Tool arguments</span>
          {React.createElement(
            renderers,
            {
              disableMath: true,
            },
            formatJsonCodeBlock(fileUri.argumentsJson)
          )}
        </div>
      );
    }
    debugMode = mcpStep.result.case === "resultString" ? mcpStep.result.value : null;
    fileUri = mcpStep.result.case === "resultUri" ? mcpStep.result.value : null;
    if (debugMode) {
      requestedInteraction = sourceTrajectoryStepInfo.push;
      isArgsEmpty = React.createElement;
      hasRenderInfo = <span className="text-secondary-foreground">Tool Output</span>;
      var createElement = React.createElement;
      try {
        JSON.parse(debugMode);
        var isJsonResult = true;
      } catch {
        isJsonResult = false;
      }
      requestedInteraction.call(
        sourceTrajectoryStepInfo,
        isArgsEmpty.call(
          React,
          "div",
          {
            className: "flex flex-col gap-1",
            key: "result",
          },
          hasRenderInfo,
          createElement.call(
            React,
            renderers,
            {
              disableMath: true,
            },
            isJsonResult ? formatJsonCodeBlock(debugMode) : debugMode
          )
        )
      );
    }
    if (fileUri) {
      sourceTrajectoryStepInfo.push(
        <div className="flex items-center gap-2" key="result-uri">
          <span className="text-secondary-foreground">Full output written to</span>
          <FileLinkPill fileUri={fileUri} />
        </div>
      );
    }
    if (hasMedia) {
      sourceTrajectoryStepInfo.push(
        <div key="images">
          <div className="flex items-center gap-2">
            <span>
              {mcpStep.media.length} {mcpStep.media.length === 1 ? "image" : "images"}
            </span>
          </div>
          <div className="my-1 flex flex-wrap gap-2">
            {mcpStep.media.map((image, index) => (
              <ClickableImageThumbnail key={`image-${index}`} image={image} />
            ))}
          </div>
        </div>
      );
    }
    if (errorDetailsProp) {
      mcpStep = [errorCodePrefix, userErrorMessage].filter(Boolean).join(": ");
      sourceTrajectoryStepInfo.push(
        <StepMessageText
          key="error"
          text={
            <span className="flex gap-1">
              <SymbolIcon
                name="cancel"
                className="mt-0.5 h-4 w-4 flex-none fill-red-200 stroke-red-600"
              />
              <span className="overflow-hidden text-ellipsis">
                {mcpStep || "Agent encountered an internal error."}
              </span>
            </span>
          }
        />
      );
    }
    return sourceTrajectoryStepInfo.length === 0 ? null : (
      <div className="flex flex-col gap-1">{sourceTrajectoryStepInfo}</div>
    );
  };
  McpAppFrameTransport = class {
    constructor(getFrame) {
      this.getFrame = getFrame;
      this.early = [];
      this.listening = false;
      this.handle = (event) => {
        var contentWindow = this.getFrame()?.contentWindow;
        if (contentWindow && event.source === contentWindow)
          if (this.origin === undefined) {
            if (this.early.length < 64) this.early.push(event);
          } else if (event.origin !== this.origin)
            this.onerror?.(
              Error(`Ignored an MCP App message from unexpected origin ${event.origin}`)
            );
          else {
            event = event.data;
            if (typeof event === "object" && event !== null && event.jsonrpc === "2.0")
              this.onmessage?.(event);
          }
      };
    }
    async start() {
      if (!this.listening) {
        this.listening = true;
        window.addEventListener("message", this.handle);
      }
    }
    async send(message) {
      var contentWindow = this.getFrame()?.contentWindow;
      if (contentWindow && this.origin !== undefined) {
        contentWindow.postMessage(message, this.origin);
      }
    }
    async close() {
      if (this.listening) {
        window.removeEventListener("message", this.handle);
        this.listening = false;
      }
      this.early = [];
      this.onclose?.();
    }
  };
  progressToken = unionType([stringType(), createZodIntSchema()]);
  CursorSchema = stringType();
  RequestMetaSchema = objectType({
    progressToken: optionalType(progressToken),
  }).passthrough();
  BaseRequestParamsSchema = objectType({
    _meta: optionalType(RequestMetaSchema),
  }).passthrough();
  RequestSchema = objectType({
    method: stringType(),
    params: optionalType(BaseRequestParamsSchema),
  });
  BaseNotificationParamsSchema = objectType({
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  NotificationSchema = objectType({
    method: stringType(),
    params: optionalType(BaseNotificationParamsSchema),
  });
  result = objectType({
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  id = unionType([stringType(), createZodIntSchema()]);
  JSONRPCRequestSchema = objectType({
    jsonrpc: literalType("2.0"),
    id: id,
  })
    .merge(RequestSchema)
    .strict();
  JSONRPCNotificationSchema = objectType({
    jsonrpc: literalType("2.0"),
  })
    .merge(NotificationSchema)
    .strict();
  JSONRPCResultResponseSchema = objectType({
    jsonrpc: literalType("2.0"),
    id: id,
    result: result,
  }).strict();
  JSONRPCErrorSchema = objectType({
    jsonrpc: literalType("2.0"),
    id: id,
    error: objectType({
      code: createZodIntSchema(),
      message: stringType(),
      data: optionalType(unknownType()),
    }),
  }).strict();
  JSONRPCMessageSchema = unionType([
    JSONRPCRequestSchema,
    JSONRPCNotificationSchema,
    JSONRPCResultResponseSchema,
    JSONRPCErrorSchema,
  ]);
  EmptyResultSchema = result.strict();
  CancelledNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/cancelled"),
    params: BaseNotificationParamsSchema.extend({
      requestId: id,
      reason: stringType().optional(),
    }),
  });
  BaseMetadataSchema = objectType({
    name: stringType(),
    title: optionalType(stringType()),
  }).passthrough();
  clientInfo = BaseMetadataSchema.extend({
    version: stringType(),
  });
  capabilities = objectType({
    experimental: optionalType(objectType({}).passthrough()),
    sampling: optionalType(objectType({}).passthrough()),
    elicitation: optionalType(objectType({}).passthrough()),
    roots: optionalType(
      objectType({
        listChanged: optionalType(booleanType()),
      }).passthrough()
    ),
  }).passthrough();
  InitializeRequestSchema = RequestSchema.extend({
    method: literalType("initialize"),
    params: BaseRequestParamsSchema.extend({
      protocolVersion: stringType(),
      capabilities: capabilities,
      clientInfo: clientInfo,
    }),
  });
  capabilities2 = objectType({
    experimental: optionalType(objectType({}).passthrough()),
    logging: optionalType(objectType({}).passthrough()),
    completions: optionalType(objectType({}).passthrough()),
    prompts: optionalType(
      objectType({
        listChanged: optionalType(booleanType()),
      }).passthrough()
    ),
    resources: optionalType(
      objectType({
        subscribe: optionalType(booleanType()),
        listChanged: optionalType(booleanType()),
      }).passthrough()
    ),
    tools: optionalType(
      objectType({
        listChanged: optionalType(booleanType()),
      }).passthrough()
    ),
  }).passthrough();
  InitializeResultSchema = result.extend({
    protocolVersion: stringType(),
    capabilities: capabilities2,
    serverInfo: clientInfo,
    instructions: optionalType(stringType()),
  });
  InitializedNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/initialized"),
  });
  PingRequestSchema = RequestSchema.extend({
    method: literalType("ping"),
  });
  ProgressSchema = objectType({
    progress: numberType(),
    total: optionalType(numberType()),
    message: optionalType(stringType()),
  }).passthrough();
  ProgressNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/progress"),
    params: BaseNotificationParamsSchema.merge(ProgressSchema).extend({
      progressToken: progressToken,
    }),
  });
  PaginatedRequestSchema = RequestSchema.extend({
    params: BaseRequestParamsSchema.extend({
      cursor: optionalType(CursorSchema),
    }).optional(),
  });
  PaginatedResultSchema = result.extend({
    nextCursor: optionalType(CursorSchema),
  });
  ResourceContentsSchema = objectType({
    uri: stringType(),
    mimeType: optionalType(stringType()),
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  TextResourceContentsSchema = ResourceContentsSchema.extend({
    text: stringType(),
  });
  BlobResourceContentsSchema = ResourceContentsSchema.extend({
    blob: stringType(),
  });
  McpSdkResourceSchema = BaseMetadataSchema.extend({
    uri: stringType(),
    description: optionalType(stringType()),
    mimeType: optionalType(stringType()),
    _meta: optionalType(objectType({}).passthrough()),
  });
  ResourceTemplateSchema = BaseMetadataSchema.extend({
    uriTemplate: stringType(),
    description: optionalType(stringType()),
    mimeType: optionalType(stringType()),
    _meta: optionalType(objectType({}).passthrough()),
  });
  ListResourcesRequestSchema = PaginatedRequestSchema.extend({
    method: literalType("resources/list"),
  });
  ListResourcesResultSchema = PaginatedResultSchema.extend({
    resources: arrayType(McpSdkResourceSchema),
  });
  ListResourceTemplatesRequestSchema = PaginatedRequestSchema.extend({
    method: literalType("resources/templates/list"),
  });
  ListResourceTemplatesResultSchema = PaginatedResultSchema.extend({
    resourceTemplates: arrayType(ResourceTemplateSchema),
  });
  ReadResourceRequestSchema = RequestSchema.extend({
    method: literalType("resources/read"),
    params: BaseRequestParamsSchema.extend({
      uri: stringType(),
    }),
  });
  ReadResourceResultSchema = result.extend({
    contents: arrayType(unionType([TextResourceContentsSchema, BlobResourceContentsSchema])),
  });
  ResourceListChangedNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/resources/list_changed"),
  });
  McpSdkSubscribeRequestSchema = RequestSchema.extend({
    method: literalType("resources/subscribe"),
    params: BaseRequestParamsSchema.extend({
      uri: stringType(),
    }),
  });
  UnsubscribeRequestSchema = RequestSchema.extend({
    method: literalType("resources/unsubscribe"),
    params: BaseRequestParamsSchema.extend({
      uri: stringType(),
    }),
  });
  ResourceUpdatedNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/resources/updated"),
    params: BaseNotificationParamsSchema.extend({
      uri: stringType(),
    }),
  });
  PromptArgumentSchema = objectType({
    name: stringType(),
    description: optionalType(stringType()),
    required: optionalType(booleanType()),
  }).passthrough();
  PromptSchema = BaseMetadataSchema.extend({
    description: optionalType(stringType()),
    arguments: optionalType(arrayType(PromptArgumentSchema)),
    _meta: optionalType(objectType({}).passthrough()),
  });
  ListPromptsRequestSchema = PaginatedRequestSchema.extend({
    method: literalType("prompts/list"),
  });
  ListPromptsResultSchema = PaginatedResultSchema.extend({
    prompts: arrayType(PromptSchema),
  });
  GetPromptRequestSchema = RequestSchema.extend({
    method: literalType("prompts/get"),
    params: BaseRequestParamsSchema.extend({
      name: stringType(),
      arguments: optionalType(recordType(stringType())),
    }),
  });
  TextContentSchema = objectType({
    type: literalType("text"),
    text: stringType(),
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  ImageContentSchema = objectType({
    type: literalType("image"),
    data: stringType(),
    mimeType: stringType(),
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  AudioContentSchema = objectType({
    type: literalType("audio"),
    data: stringType(),
    mimeType: stringType(),
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  EmbeddedResourceSchema = objectType({
    type: literalType("resource"),
    resource: unionType([TextResourceContentsSchema, BlobResourceContentsSchema]),
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  ResourceLinkSchema = McpSdkResourceSchema.extend({
    type: literalType("resource_link"),
  });
  content = unionType([
    TextContentSchema,
    ImageContentSchema,
    AudioContentSchema,
    ResourceLinkSchema,
    EmbeddedResourceSchema,
  ]);
  PromptMessageSchema = objectType({
    role: enumType(["user", "assistant"]),
    content: content,
  }).passthrough();
  GetPromptResultSchema = result.extend({
    description: optionalType(stringType()),
    messages: arrayType(PromptMessageSchema),
  });
  PromptListChangedNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/prompts/list_changed"),
  });
  ToolAnnotationsSchema = objectType({
    title: optionalType(stringType()),
    readOnlyHint: optionalType(booleanType()),
    destructiveHint: optionalType(booleanType()),
    idempotentHint: optionalType(booleanType()),
    openWorldHint: optionalType(booleanType()),
  }).passthrough();
  ToolSchema = BaseMetadataSchema.extend({
    description: optionalType(stringType()),
    inputSchema: objectType({
      type: literalType("object"),
      properties: optionalType(objectType({}).passthrough()),
      required: optionalType(arrayType(stringType())),
    }).passthrough(),
    outputSchema: optionalType(
      objectType({
        type: literalType("object"),
        properties: optionalType(objectType({}).passthrough()),
        required: optionalType(arrayType(stringType())),
      }).passthrough()
    ),
    annotations: optionalType(ToolAnnotationsSchema),
    _meta: optionalType(objectType({}).passthrough()),
  });
  ListToolsRequestSchema = PaginatedRequestSchema.extend({
    method: literalType("tools/list"),
  });
  ListToolsResultSchema = PaginatedResultSchema.extend({
    tools: arrayType(ToolSchema),
  });
  CallToolResultSchema = result.extend({
    content: arrayType(content).default([]),
    structuredContent: objectType({}).passthrough().optional(),
    isError: optionalType(booleanType()),
  });
  CallToolResultSchema.or(
    result.extend({
      toolResult: unknownType(),
    })
  );
  CallToolRequestSchema = RequestSchema.extend({
    method: literalType("tools/call"),
    params: BaseRequestParamsSchema.extend({
      name: stringType(),
      arguments: optionalType(recordType(unknownType())),
    }),
  });
  ToolListChangedNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/tools/list_changed"),
  });
  level = enumType("debug info notice warning error critical alert emergency".split(" "));
  SetLevelRequestSchema = RequestSchema.extend({
    method: literalType("logging/setLevel"),
    params: BaseRequestParamsSchema.extend({
      level: level,
    }),
  });
  loggingmessage = NotificationSchema.extend({
    method: literalType("notifications/message"),
    params: BaseNotificationParamsSchema.extend({
      level: level,
      logger: optionalType(stringType()),
      data: unknownType(),
    }),
  });
  ModelHintSchema = objectType({
    name: stringType().optional(),
  }).passthrough();
  ModelPreferencesSchema = objectType({
    hints: optionalType(arrayType(ModelHintSchema)),
    costPriority: optionalType(numberType().min(0).max(1)),
    speedPriority: optionalType(numberType().min(0).max(1)),
    intelligencePriority: optionalType(numberType().min(0).max(1)),
  }).passthrough();
  SamplingMessageSchema = objectType({
    role: enumType(["user", "assistant"]),
    content: unionType([TextContentSchema, ImageContentSchema, AudioContentSchema]),
  }).passthrough();
  CreateMessageRequestSchema = RequestSchema.extend({
    method: literalType("sampling/createMessage"),
    params: BaseRequestParamsSchema.extend({
      messages: arrayType(SamplingMessageSchema),
      systemPrompt: optionalType(stringType()),
      includeContext: optionalType(enumType(["none", "thisServer", "allServers"])),
      temperature: optionalType(numberType()),
      maxTokens: createZodIntSchema(),
      stopSequences: optionalType(arrayType(stringType())),
      metadata: optionalType(objectType({}).passthrough()),
      modelPreferences: optionalType(ModelPreferencesSchema),
    }),
  });
  extend = result.extend;
  model = stringType();
  stopReason = optionalType(enumType(["endTurn", "stopSequence", "maxTokens"]).or(stringType()));
  role = enumType(["user", "assistant"]);
  options2 = [TextContentSchema, ImageContentSchema, AudioContentSchema];
  optionsMap = new Map();
  for (let option of options2) {
    let discriminator = getDiscriminator(option.shape.type);
    if (!discriminator.length)
      throw Error(
        "A discriminator value for key `type` could not be extracted from all schema options"
      );
    for (let value of discriminator) {
      if (optionsMap.has(value))
        throw Error(`Discriminator property type has duplicate value ${String(value)}`);
      optionsMap.set(value, option);
    }
  }
  content2 = new ZodDiscriminatedUnion({
    typeName: "ZodDiscriminatedUnion",
    discriminator: "type",
    options: options2,
    optionsMap: optionsMap,
    ...processCreateParams(),
  });
  CreateMessageResultSchema = extend.call(result, {
    model: model,
    stopReason: stopReason,
    role: role,
    content: content2,
  });
  BooleanSchema = objectType({
    type: literalType("boolean"),
    title: optionalType(stringType()),
    description: optionalType(stringType()),
    default: optionalType(booleanType()),
  }).passthrough();
  StringSchema = objectType({
    type: literalType("string"),
    title: optionalType(stringType()),
    description: optionalType(stringType()),
    minLength: optionalType(numberType()),
    maxLength: optionalType(numberType()),
    format: optionalType(enumType(["email", "uri", "date", "date-time"])),
  }).passthrough();
  NumberSchema = objectType({
    type: enumType(["number", "integer"]),
    title: optionalType(stringType()),
    description: optionalType(stringType()),
    minimum: optionalType(numberType()),
    maximum: optionalType(numberType()),
  }).passthrough();
  EnumSchema = objectType({
    type: literalType("string"),
    title: optionalType(stringType()),
    description: optionalType(stringType()),
    enum: arrayType(stringType()),
    enumNames: optionalType(arrayType(stringType())),
  }).passthrough();
  PrimitiveSchemaDefinitionSchema = unionType([
    BooleanSchema,
    StringSchema,
    NumberSchema,
    EnumSchema,
  ]);
  ElicitRequestSchema = RequestSchema.extend({
    method: literalType("elicitation/create"),
    params: BaseRequestParamsSchema.extend({
      message: stringType(),
      requestedSchema: objectType({
        type: literalType("object"),
        properties: recordType(stringType(), PrimitiveSchemaDefinitionSchema),
        required: optionalType(arrayType(stringType())),
      }).passthrough(),
    }),
  });
  ElicitResultSchema = result.extend({
    action: enumType(["accept", "reject", "cancel"]),
    content: optionalType(recordType(stringType(), unknownType())),
  });
  ResourceTemplateReferenceSchema = objectType({
    type: literalType("ref/resource"),
    uri: stringType(),
  }).passthrough();
  PromptReferenceSchema = objectType({
    type: literalType("ref/prompt"),
    name: stringType(),
  }).passthrough();
  CompleteRequestSchema = RequestSchema.extend({
    method: literalType("completion/complete"),
    params: BaseRequestParamsSchema.extend({
      ref: unionType([PromptReferenceSchema, ResourceTemplateReferenceSchema]),
      argument: objectType({
        name: stringType(),
        value: stringType(),
      }).passthrough(),
      context: optionalType(
        objectType({
          arguments: optionalType(recordType(stringType(), stringType())),
        })
      ),
    }),
  });
  CompleteResultSchema = result.extend({
    completion: objectType({
      values: arrayType(stringType()).max(100),
      total: optionalType(createZodIntSchema()),
      hasMore: optionalType(booleanType()),
    }).passthrough(),
  });
  RootSchema = objectType({
    uri: stringType().startsWith("file://"),
    name: optionalType(stringType()),
    _meta: optionalType(objectType({}).passthrough()),
  }).passthrough();
  ListRootsRequestSchema = RequestSchema.extend({
    method: literalType("roots/list"),
  });
  ListRootsResultSchema = result.extend({
    roots: arrayType(RootSchema),
  });
  RootsListChangedNotificationSchema = NotificationSchema.extend({
    method: literalType("notifications/roots/list_changed"),
  });
  unionType([
    PingRequestSchema,
    InitializeRequestSchema,
    CompleteRequestSchema,
    SetLevelRequestSchema,
    GetPromptRequestSchema,
    ListPromptsRequestSchema,
    ListResourcesRequestSchema,
    ListResourceTemplatesRequestSchema,
    ReadResourceRequestSchema,
    McpSdkSubscribeRequestSchema,
    UnsubscribeRequestSchema,
    CallToolRequestSchema,
    ListToolsRequestSchema,
  ]);
  unionType([
    CancelledNotificationSchema,
    ProgressNotificationSchema,
    InitializedNotificationSchema,
    RootsListChangedNotificationSchema,
  ]);
  unionType([
    EmptyResultSchema,
    CreateMessageResultSchema,
    ElicitResultSchema,
    ListRootsResultSchema,
  ]);
  unionType([
    PingRequestSchema,
    CreateMessageRequestSchema,
    ElicitRequestSchema,
    ListRootsRequestSchema,
  ]);
  unionType([
    CancelledNotificationSchema,
    ProgressNotificationSchema,
    loggingmessage,
    ResourceUpdatedNotificationSchema,
    ResourceListChangedNotificationSchema,
    ToolListChangedNotificationSchema,
    PromptListChangedNotificationSchema,
  ]);
  unionType([
    EmptyResultSchema,
    InitializeResultSchema,
    CompleteResultSchema,
    GetPromptResultSchema,
    ListPromptsResultSchema,
    ListResourcesResultSchema,
    ListResourceTemplatesResultSchema,
    ReadResourceResultSchema,
    CallToolResultSchema,
    ListToolsResultSchema,
  ]);
  McpError = class extends Error {
    constructor(code, message, data) {
      super(`MCP error ${code}: ${message}`);
      this.code = code;
      this.data = data;
      this.name = "McpError";
    }
  };
  Protocol = class {
    constructor() {
      this._requestMessageId = 0;
      this._requestHandlers = new Map();
      this._requestHandlerAbortControllers = new Map();
      this._notificationHandlers = new Map();
      this._responseHandlers = new Map();
      this._progressHandlers = new Map();
      this._timeoutInfo = new Map();
      this.setNotificationHandler(CancelledNotificationSchema, (notification) => {
        this._requestHandlerAbortControllers
          .get(notification.params.requestId)
          ?.abort(notification.params.reason);
      });
      this.setNotificationHandler(ProgressNotificationSchema, (notification) => {
        this._onprogress(notification);
      });
      this.setRequestHandler(PingRequestSchema, () => ({}));
    }
    _setupTimeout(messageId, timeout, maxTotalTimeout, onTimeout, resetTimeoutOnProgress = false) {
      this._timeoutInfo.set(messageId, {
        timeoutId: setTimeout(onTimeout, timeout),
        startTime: Date.now(),
        timeout: timeout,
        maxTotalTimeout: maxTotalTimeout,
        resetTimeoutOnProgress: resetTimeoutOnProgress,
        onTimeout: onTimeout,
      });
    }
    _resetTimeout(messageId) {
      var timeoutInfo = this._timeoutInfo.get(messageId);
      if (!timeoutInfo) return false;
      var totalElapsed = Date.now() - timeoutInfo.startTime;
      if (timeoutInfo.maxTotalTimeout && totalElapsed >= timeoutInfo.maxTotalTimeout) {
        this._timeoutInfo.delete(messageId);
        throw new McpError(-32001, "Maximum total timeout exceeded", {
          maxTotalTimeout: timeoutInfo.maxTotalTimeout,
          totalElapsed: totalElapsed,
        });
      }
      clearTimeout(timeoutInfo.timeoutId);
      timeoutInfo.timeoutId = setTimeout(timeoutInfo.onTimeout, timeoutInfo.timeout);
      return true;
    }
    _cleanupTimeout(messageId) {
      var timeoutInfo = this._timeoutInfo.get(messageId);
      if (timeoutInfo) {
        clearTimeout(timeoutInfo.timeoutId);
        this._timeoutInfo.delete(messageId);
      }
    }
    async connect(_transport) {
      this._transport = _transport;
      this._transport.onclose = () => {
        this._onclose();
      };
      this._transport.onerror = (error) => {
        this._onerror(error);
      };
      this._transport.onmessage = (message, extra) => {
        if (
          JSONRPCResultResponseSchema.safeParse(message).success ||
          JSONRPCErrorSchema.safeParse(message).success
        ) {
          this._onresponse(message);
        } else {
          if (JSONRPCRequestSchema.safeParse(message).success) {
            this._onrequest(message, extra);
          } else {
            if (JSONRPCNotificationSchema.safeParse(message).success) {
              this._onnotification(message);
            } else {
              this._onerror(Error(`Unknown message type: ${JSON.stringify(message)}`));
            }
          }
        }
      };
      await this._transport.start();
    }
    _onclose() {
      var _responseHandlers = this._responseHandlers;
      this._responseHandlers = new Map();
      this._progressHandlers.clear();
      this._transport = undefined;
      this.onclose?.();
      var mcpError = new McpError(-32e3, "Connection closed");
      for (let handler of _responseHandlers.values()) handler(mcpError);
    }
    _onerror(error) {
      this.onerror?.(error);
    }
    _onnotification(notification) {
      var handler =
        this._notificationHandlers.get(notification.method) ?? this.fallbackNotificationHandler;
      if (handler !== undefined) {
        Promise.resolve()
          .then(() => handler(notification))
          .catch((error) =>
            this._onerror(Error(`Uncaught error in notification handler: ${error}`))
          );
      }
    }
    _onrequest(request, extra) {
      var handler = this._requestHandlers.get(request.method) ?? this.fallbackRequestHandler;
      if (handler === undefined)
        this._transport
          ?.send({
            jsonrpc: "2.0",
            id: request.id,
            error: {
              code: -32601,
              message: "Method not found",
            },
          })
          .catch((error) => this._onerror(Error(`Failed to send an error response: ${error}`)));
      else {
        var abortController = new AbortController();
        this._requestHandlerAbortControllers.set(request.id, abortController);
        var requestExtra = {
          signal: abortController.signal,
          sessionId: this._transport?.sessionId,
          _meta: request.params?._meta,
          sendNotification: (notification) =>
            this.notification(notification, {
              relatedRequestId: request.id,
            }),
          sendRequest: (outgoingRequest, resultSchema, options) =>
            this.request(outgoingRequest, resultSchema, {
              ...options,
              relatedRequestId: request.id,
            }),
          authInfo: extra?.authInfo,
          requestId: request.id,
          requestInfo: extra?.requestInfo,
        };
        Promise.resolve()
          .then(() => handler(request, requestExtra))
          .then(
            (result) => {
              if (!abortController.signal.aborted)
                return this._transport?.send({
                  result: result,
                  jsonrpc: "2.0",
                  id: request.id,
                });
            },
            (error) => {
              if (!abortController.signal.aborted)
                return this._transport?.send({
                  jsonrpc: "2.0",
                  id: request.id,
                  error: {
                    code: Number.isSafeInteger(error.code) ? error.code : -32603,
                    message: error.message ?? "Internal error",
                  },
                });
            }
          )
          .catch((error) => this._onerror(Error(`Failed to send response: ${error}`)))
          .finally(() => {
            this._requestHandlerAbortControllers.delete(request.id);
          });
      }
    }
    _onprogress(notification) {
      var { progressToken: progressToken, ...progress } = notification.params,
        messageId = Number(progressToken),
        progressHandler = this._progressHandlers.get(messageId);
      if (progressHandler) {
        notification = this._responseHandlers.get(messageId);
        var timeoutInfo = this._timeoutInfo.get(messageId);
        if (timeoutInfo && notification && timeoutInfo.resetTimeoutOnProgress)
          try {
            this._resetTimeout(messageId);
          } catch (error) {
            notification(error);
            return;
          }
        progressHandler(progress);
      } else
        this._onerror(
          Error(
            `Received a progress notification for an unknown token: ${JSON.stringify(notification)}`
          )
        );
    }
    _onresponse(response) {
      var messageId = Number(response.id),
        handler = this._responseHandlers.get(messageId);
      if (handler === undefined) {
        this._onerror(
          Error(`Received a response for an unknown message ID: ${JSON.stringify(response)}`)
        );
      } else {
        this._responseHandlers.delete(messageId);
        this._progressHandlers.delete(messageId);
        this._cleanupTimeout(messageId);
        if (JSONRPCResultResponseSchema.safeParse(response).success) {
          handler(response);
        } else {
          handler(new McpError(response.error.code, response.error.message, response.error.data));
        }
      }
    }
    get transport() {
      return this._transport;
    }
    async close() {
      await this._transport?.close();
    }
    request(request, resultSchema, options) {
      var {
        relatedRequestId: relatedRequestId,
        resumptionToken: resumptionToken,
        onresumptiontoken: onresumptiontoken,
      } = options ?? {};
      return new Promise((resolve, reject) => {
        if (this._transport) {
          options?.signal?.throwIfAborted();
          var id = this._requestMessageId++,
            jsonrpcRequest = {
              ...request,
              jsonrpc: "2.0",
              id: id,
            };
          if (options?.onprogress) {
            this._progressHandlers.set(id, options.onprogress);
            jsonrpcRequest.params = {
              ...request.params,
              _meta: {
                ...(request.params?._meta || {}),
                progressToken: id,
              },
            };
          }
          var cancel = (reason) => {
            this._responseHandlers.delete(id);
            this._progressHandlers.delete(id);
            this._cleanupTimeout(id);
            this._transport
              ?.send(
                {
                  jsonrpc: "2.0",
                  method: "notifications/cancelled",
                  params: {
                    requestId: id,
                    reason: String(reason),
                  },
                },
                {
                  relatedRequestId: relatedRequestId,
                  resumptionToken: resumptionToken,
                  onresumptiontoken: onresumptiontoken,
                }
              )
              .catch((error) => this._onerror(Error(`Failed to send cancellation: ${error}`)));
            reject(reason);
          };
          this._responseHandlers.set(id, (response) => {
            if (!options?.signal?.aborted) {
              if (response instanceof Error) return reject(response);
              try {
                let result = resultSchema.parse(response.result);
                resolve(result);
              } catch (error) {
                reject(error);
              }
            }
          });
          options?.signal?.addEventListener("abort", () => {
            cancel(options?.signal?.reason);
          });
          var timeout = options?.timeout ?? 6e4;
          this._setupTimeout(
            id,
            timeout,
            options?.maxTotalTimeout,
            () =>
              cancel(
                new McpError(-32001, "Request timed out", {
                  timeout: timeout,
                })
              ),
            options?.resetTimeoutOnProgress ?? false
          );
          this._transport
            .send(jsonrpcRequest, {
              relatedRequestId: relatedRequestId,
              resumptionToken: resumptionToken,
              onresumptiontoken: onresumptiontoken,
            })
            .catch((error) => {
              this._cleanupTimeout(id);
              reject(error);
            });
        } else reject(Error("Not connected"));
      });
    }
    async notification(notification, options) {
      if (!this._transport) throw Error("Not connected");
      await this._transport.send(
        {
          ...notification,
          jsonrpc: "2.0",
        },
        options
      );
    }
    setRequestHandler(requestSchema, handler) {
      this._requestHandlers.set(requestSchema.shape.method.value, (request, extra) =>
        Promise.resolve(handler(requestSchema.parse(request), extra))
      );
    }
    setNotificationHandler(notificationSchema, handler) {
      this._notificationHandlers.set(notificationSchema.shape.method.value, (notification) =>
        Promise.resolve(handler(notificationSchema.parse(notification)))
      );
    }
  };
  EventedProtocol = class extends Protocol {
    constructor() {
      super(...arguments);
      this._registeredMethods = new Set();
      this._eventSlots = new Map();
      this.setRequestHandler = (requestSchema, handler) => {
        this._assertMethodNotRegistered(requestSchema, "setRequestHandler");
        super.setRequestHandler(requestSchema, handler);
      };
      this.setNotificationHandler = (notificationSchema, handler) => {
        this._assertMethodNotRegistered(notificationSchema, "setNotificationHandler");
        super.setNotificationHandler(notificationSchema, handler);
      };
      this.replaceRequestHandler = (requestSchema, handler) => {
        this._registeredMethods.add(requestSchema.shape.method.value);
        super.setRequestHandler(requestSchema, handler);
      };
    }
    _ensureEventSlot(eventName) {
      var slot = this._eventSlots.get(eventName);
      if (!slot) {
        let eventSchema = this.eventSchemas[eventName];
        if (!eventSchema) throw Error(`Unknown event: ${String(eventName)}`);
        slot = {
          listeners: [],
        };
        this._eventSlots.set(eventName, slot);
        this._registeredMethods.add(eventSchema.shape.method.value);
        let boundSlot = slot;
        super.setNotificationHandler(eventSchema, (notification) => {
          notification = notification.params;
          boundSlot.onHandler?.(notification);
          for (let listener of [...boundSlot.listeners]) listener(notification);
        });
      }
      return slot;
    }
    addEventListener(eventName, listener) {
      this._ensureEventSlot(eventName).listeners.push(listener);
    }
    removeEventListener(eventName, listener) {
      if ((eventName = this._eventSlots.get(eventName))) {
        listener = eventName.listeners.indexOf(listener);
        if (listener !== -1) eventName.listeners.splice(listener, 1);
      }
    }
    _assertMethodNotRegistered(schema, caller) {
      schema = schema.shape.method.value;
      if (this._registeredMethods.has(schema))
        throw Error(
          `Handler for "${schema}" already registered (via ${caller}). Use addEventListener() to attach multiple listeners, or the on* setter for replace semantics.`
        );
      this._registeredMethods.add(schema);
    }
  };
  PostMessageTransport = class {
    constructor(eventTarget = window.parent, eventSource) {
      this.eventTarget = eventTarget;
      this.eventSource = eventSource;
      this.messageListener = (event) => {
        if (eventSource && event.source !== this.eventSource)
          console.debug("Ignoring message from unknown source", event);
        else {
          var parseResult = JSONRPCMessageSchema.safeParse(event.data);
          if (parseResult.success) {
            console.debug("Parsed message", parseResult.data);
            this.onmessage?.(parseResult.data);
          } else {
            if (event.data?.jsonrpc !== "2.0") {
              console.debug("Ignoring non-JSON-RPC message", parseResult.error.message, event);
            } else {
              console.error("Failed to parse message", parseResult.error.message, event);
              this.onerror?.(
                Error("Invalid JSON-RPC message received: " + parseResult.error.message)
              );
            }
          }
        }
      };
    }
    async start() {
      window.addEventListener("message", this.messageListener);
    }
    async send(message) {
      if (message.method !== "ui/notifications/tool-input-partial") {
        console.debug("Sending message", message);
      }
      this.eventTarget.postMessage(message, "*");
    }
    async close() {
      window.removeEventListener("message", this.messageListener);
      this.onclose?.();
    }
  };
  McpUiThemeSchema = unionType([literalType("light"), literalType("dark")]).describe(
    "Color theme preference for the host environment."
  );
  McpUiDisplayModeSchema = unionType([
    literalType("inline"),
    literalType("fullscreen"),
    literalType("pip"),
  ]).describe("Display mode for UI presentation.");
  McpUiStyleVariableKeySchema = unionType([
    literalType("--color-background-primary"),
    literalType("--color-background-secondary"),
    literalType("--color-background-tertiary"),
    literalType("--color-background-inverse"),
    literalType("--color-background-ghost"),
    literalType("--color-background-info"),
    literalType("--color-background-danger"),
    literalType("--color-background-success"),
    literalType("--color-background-warning"),
    literalType("--color-background-disabled"),
    literalType("--color-text-primary"),
    literalType("--color-text-secondary"),
    literalType("--color-text-tertiary"),
    literalType("--color-text-inverse"),
    literalType("--color-text-ghost"),
    literalType("--color-text-info"),
    literalType("--color-text-danger"),
    literalType("--color-text-success"),
    literalType("--color-text-warning"),
    literalType("--color-text-disabled"),
    literalType("--color-border-primary"),
    literalType("--color-border-secondary"),
    literalType("--color-border-tertiary"),
    literalType("--color-border-inverse"),
    literalType("--color-border-ghost"),
    literalType("--color-border-info"),
    literalType("--color-border-danger"),
    literalType("--color-border-success"),
    literalType("--color-border-warning"),
    literalType("--color-border-disabled"),
    literalType("--color-ring-primary"),
    literalType("--color-ring-secondary"),
    literalType("--color-ring-inverse"),
    literalType("--color-ring-info"),
    literalType("--color-ring-danger"),
    literalType("--color-ring-success"),
    literalType("--color-ring-warning"),
    literalType("--font-sans"),
    literalType("--font-mono"),
    literalType("--font-weight-normal"),
    literalType("--font-weight-medium"),
    literalType("--font-weight-semibold"),
    literalType("--font-weight-bold"),
    literalType("--font-text-xs-size"),
    literalType("--font-text-sm-size"),
    literalType("--font-text-md-size"),
    literalType("--font-text-lg-size"),
    literalType("--font-heading-xs-size"),
    literalType("--font-heading-sm-size"),
    literalType("--font-heading-md-size"),
    literalType("--font-heading-lg-size"),
    literalType("--font-heading-xl-size"),
    literalType("--font-heading-2xl-size"),
    literalType("--font-heading-3xl-size"),
    literalType("--font-text-xs-line-height"),
    literalType("--font-text-sm-line-height"),
    literalType("--font-text-md-line-height"),
    literalType("--font-text-lg-line-height"),
    literalType("--font-heading-xs-line-height"),
    literalType("--font-heading-sm-line-height"),
    literalType("--font-heading-md-line-height"),
    literalType("--font-heading-lg-line-height"),
    literalType("--font-heading-xl-line-height"),
    literalType("--font-heading-2xl-line-height"),
    literalType("--font-heading-3xl-line-height"),
    literalType("--border-radius-xs"),
    literalType("--border-radius-sm"),
    literalType("--border-radius-md"),
    literalType("--border-radius-lg"),
    literalType("--border-radius-xl"),
    literalType("--border-radius-full"),
    literalType("--border-width-regular"),
    literalType("--shadow-hairline"),
    literalType("--shadow-sm"),
    literalType("--shadow-md"),
    literalType("--shadow-lg"),
  ]).describe("CSS variable keys available to MCP apps for theming.");
  McpUiStyleVariablesSchema = recordType(
    McpUiStyleVariableKeySchema.describe(
      "Style variables for theming MCP apps.\n\nIndividual style keys are optional - hosts may provide any subset of these values.\nValues are strings containing CSS values (colors, sizes, font stacks, etc.).\n\nNote: This type uses `Record<K, string | undefined>` rather than `Partial<Record<K, string>>`\nfor compatibility with Zod schema generation. Both are functionally equivalent for validation."
    ),
    unionType([stringType(), undefinedType()]).describe(
      "Style variables for theming MCP apps.\n\nIndividual style keys are optional - hosts may provide any subset of these values.\nValues are strings containing CSS values (colors, sizes, font stacks, etc.).\n\nNote: This type uses `Record<K, string | undefined>` rather than `Partial<Record<K, string>>`\nfor compatibility with Zod schema generation. Both are functionally equivalent for validation."
    )
  ).describe(
    "Style variables for theming MCP apps.\n\nIndividual style keys are optional - hosts may provide any subset of these values.\nValues are strings containing CSS values (colors, sizes, font stacks, etc.).\n\nNote: This type uses `Record<K, string | undefined>` rather than `Partial<Record<K, string>>`\nfor compatibility with Zod schema generation. Both are functionally equivalent for validation."
  );
  McpUiOpenLinkRequestSchema = objectType({
    method: literalType("ui/open-link"),
    params: objectType({
      url: stringType().describe("URL to open in the host's browser"),
    }),
  });
  objectType({
    isError: booleanType()
      .optional()
      .describe("True if the host failed to open the URL (e.g., due to security policy)."),
  }).passthrough();
  objectType({
    isError: booleanType()
      .optional()
      .describe("True if the download failed (e.g., user cancelled or host denied)."),
  }).passthrough();
  objectType({
    isError: booleanType()
      .optional()
      .describe("True if the host rejected or failed to deliver the message."),
  }).passthrough();
  sandboxready = objectType({
    method: literalType("ui/notifications/sandbox-proxy-ready"),
    params: objectType({}),
  });
  McpUiResourceCspSchema = objectType({
    connectDomains: arrayType(stringType())
      .optional()
      .describe(
        "Origins for network requests (fetch/XHR/WebSocket).\n\n- Maps to CSP `connect-src` directive\n- Empty or omitted \u2192 no network connections (secure default)"
      ),
    resourceDomains: arrayType(stringType())
      .optional()
      .describe(
        "Origins for static resources (images, scripts, stylesheets, fonts, media).\n\n- Maps to CSP `img-src`, `script-src`, `style-src`, `font-src`, `media-src` directives\n- Wildcard subdomains supported: `https://*.example.com`\n- Empty or omitted \u2192 no network resources (secure default)"
      ),
    frameDomains: arrayType(stringType())
      .optional()
      .describe(
        "Origins for nested iframes.\n\n- Maps to CSP `frame-src` directive\n- Empty or omitted \u2192 no nested iframes allowed (`frame-src 'none'`)"
      ),
    baseUriDomains: arrayType(stringType())
      .optional()
      .describe(
        "Allowed base URIs for the document.\n\n- Maps to CSP `base-uri` directive\n- Empty or omitted \u2192 only same origin allowed (`base-uri 'self'`)"
      ),
  });
  McpUiResourcePermissionsSchema = objectType({
    camera: objectType({})
      .optional()
      .describe("Request camera access.\n\nMaps to Permission Policy `camera` feature."),
    microphone: objectType({})
      .optional()
      .describe("Request microphone access.\n\nMaps to Permission Policy `microphone` feature."),
    geolocation: objectType({})
      .optional()
      .describe("Request geolocation access.\n\nMaps to Permission Policy `geolocation` feature."),
    clipboardWrite: objectType({})
      .optional()
      .describe(
        "Request clipboard write access.\n\nMaps to Permission Policy `clipboard-write` feature."
      ),
  });
  sizechange = objectType({
    method: literalType("ui/notifications/size-changed"),
    params: objectType({
      width: numberType().optional().describe("New width in pixels."),
      height: numberType().optional().describe("New height in pixels."),
    }),
  });
  objectType({
    method: literalType("ui/notifications/tool-input"),
    params: objectType({
      arguments: recordType(
        stringType(),
        unknownType().describe("Complete tool call arguments as key-value pairs.")
      )
        .optional()
        .describe("Complete tool call arguments as key-value pairs."),
    }),
  });
  objectType({
    method: literalType("ui/notifications/tool-input-partial"),
    params: objectType({
      arguments: recordType(
        stringType(),
        unknownType().describe("Partial tool call arguments (incomplete, may change).")
      )
        .optional()
        .describe("Partial tool call arguments (incomplete, may change)."),
    }),
  });
  objectType({
    method: literalType("ui/notifications/tool-cancelled"),
    params: objectType({
      reason: stringType()
        .optional()
        .describe('Optional reason for the cancellation (e.g., "user action", "timeout").'),
    }),
  });
  Tyc = objectType({
    fonts: stringType().optional(),
  });
  McpUiHostStylesSchema = objectType({
    variables: McpUiStyleVariablesSchema.optional().describe("CSS variables for theming the app."),
    css: Tyc.optional().describe("CSS blocks that apps can inject."),
  });
  objectType({
    method: literalType("ui/resource-teardown"),
    params: objectType({}),
  });
  recordType(stringType(), unknownType());
  McpUiContentBlockModalitiesSchema = objectType({
    text: objectType({}).optional().describe("Host supports text content blocks."),
    image: objectType({}).optional().describe("Host supports image content blocks."),
    audio: objectType({}).optional().describe("Host supports audio content blocks."),
    resource: objectType({}).optional().describe("Host supports resource content blocks."),
    resourceLink: objectType({}).optional().describe("Host supports resource link content blocks."),
    structuredContent: objectType({}).optional().describe("Host supports structured content."),
  });
  requestteardown = objectType({
    method: literalType("ui/notifications/request-teardown"),
    params: objectType({}).optional(),
  });
  McpUiHostCapabilitiesSchema = objectType({
    experimental: objectType({}).optional().describe("Experimental features (structure TBD)."),
    openLinks: objectType({}).optional().describe("Host supports opening external URLs."),
    downloadFile: objectType({})
      .optional()
      .describe("Host supports file downloads via ui/download-file."),
    serverTools: objectType({
      listChanged: booleanType()
        .optional()
        .describe("Host supports tools/list_changed notifications."),
    })
      .optional()
      .describe("Host can proxy tool calls to the MCP server."),
    serverResources: objectType({
      listChanged: booleanType()
        .optional()
        .describe("Host supports resources/list_changed notifications."),
    })
      .optional()
      .describe("Host can proxy resource reads to the MCP server."),
    logging: objectType({}).optional().describe("Host accepts log messages."),
    sandbox: objectType({
      permissions: McpUiResourcePermissionsSchema.optional().describe(
        "Permissions granted by the host (camera, microphone, geolocation)."
      ),
      csp: McpUiResourceCspSchema.optional().describe("CSP domains approved by the host."),
    })
      .optional()
      .describe("Sandbox configuration applied by the host."),
    updateModelContext: McpUiContentBlockModalitiesSchema.optional().describe(
      "Host accepts context updates (ui/update-model-context) to be included in the model's context for future turns."
    ),
    message: McpUiContentBlockModalitiesSchema.optional().describe(
      "Host supports receiving content messages (ui/message) from the view."
    ),
    sampling: objectType({
      tools: objectType({})
        .optional()
        .describe("Host supports tool use via `tools` and `toolChoice` parameters."),
    })
      .optional()
      .describe(
        "Host supports LLM sampling (sampling/createMessage) from the view.\nMirrors the MCP `ClientCapabilities.sampling` shape so hosts can pass it through."
      ),
  });
  McpUiAppCapabilitiesSchema = objectType({
    experimental: objectType({}).optional().describe("Experimental features (structure TBD)."),
    tools: objectType({
      listChanged: booleanType()
        .optional()
        .describe("App supports tools/list_changed notifications."),
    })
      .optional()
      .describe("App exposes MCP-style tools that the host can call."),
    availableDisplayModes: arrayType(McpUiDisplayModeSchema)
      .optional()
      .describe("Display modes the app supports."),
  });
  initialized2 = objectType({
    method: literalType("ui/notifications/initialized"),
    params: objectType({}).optional(),
  });
  objectType({
    csp: McpUiResourceCspSchema.optional().describe(
      "Content Security Policy configuration for UI resources."
    ),
    permissions: McpUiResourcePermissionsSchema.optional().describe(
      "Sandbox permissions requested by the UI resource."
    ),
    domain: stringType()
      .optional()
      .describe(
        "Dedicated origin for view sandbox.\n\nUseful when views need stable, dedicated origins for OAuth callbacks, CORS policies, or API key allowlists.\n\n**Host-dependent:** The format and validation rules for this field are determined by each host. Servers MUST consult host-specific documentation for the expected domain format. Common patterns include:\n- Hash-based subdomains (e.g., `{hash}.claudemcpcontent.com`)\n- URL-derived subdomains (e.g., `www-example-com.oaiusercontent.com`)\n\nIf omitted, host uses default sandbox origin (typically per-conversation)."
      ),
    prefersBorder: booleanType()
      .optional()
      .describe(
        "Visual boundary preference - true if view prefers a visible border.\n\nBoolean requesting whether a visible border and background is provided by the host. Specifying an explicit value for this is recommended because hosts' defaults may vary.\n\n- `true`: request visible border + background\n- `false`: request no visible border + background\n- omitted: host decides border"
      ),
  });
  McpUiRequestDisplayModeRequestSchema = objectType({
    method: literalType("ui/request-display-mode"),
    params: objectType({
      mode: McpUiDisplayModeSchema.describe("The display mode being requested."),
    }),
  });
  objectType({
    mode: McpUiDisplayModeSchema.describe(
      "The display mode that was actually set. May differ from requested if not supported."
    ),
  }).passthrough();
  McpUiToolVisibilitySchema = unionType([literalType("model"), literalType("app")]).describe(
    "Tool visibility scope - who can access the tool."
  );
  objectType({
    resourceUri: stringType().optional(),
    visibility: arrayType(McpUiToolVisibilitySchema)
      .optional()
      .describe(
        'Who can access this tool. Default: ["model", "app"]\n- "model": Tool visible to and callable by the agent\n- "app": Tool callable by the app from this server only'
      ),
    csp: neverType().optional(),
    permissions: neverType().optional(),
  });
  objectType({
    mimeTypes: arrayType(stringType())
      .optional()
      .describe(
        'Array of supported MIME types for UI resources.\nMust include `"text/html;profile=mcp-app"` for MCP Apps support.'
      ),
  });
  objectType({
    method: literalType("ui/download-file"),
    params: objectType({
      contents: arrayType(unionType([EmbeddedResourceSchema, ResourceLinkSchema])).describe(
        "Resource contents to download \u2014 embedded (inline data) or linked (host fetches). Uses standard MCP resource types."
      ),
    }),
  });
  McpUiMessageRequestSchema = objectType({
    method: literalType("ui/message"),
    params: objectType({
      role: literalType("user").describe('Message role, currently only "user" is supported.'),
      content: arrayType(content).describe("Message content blocks (text, image, etc.)."),
    }),
  });
  objectType({
    method: literalType("ui/notifications/sandbox-resource-ready"),
    params: objectType({
      html: stringType().describe("HTML content to load into the inner iframe."),
      sandbox: stringType()
        .optional()
        .describe("Optional override for the inner iframe's sandbox attribute."),
      csp: McpUiResourceCspSchema.optional().describe("CSP configuration from resource metadata."),
      permissions: McpUiResourcePermissionsSchema.optional().describe(
        "Sandbox permissions from resource metadata."
      ),
    }),
  });
  objectType({
    method: literalType("ui/notifications/tool-result"),
    params: CallToolResultSchema.describe("Standard MCP tool execution result."),
  });
  McpUiHostContextSchema = objectType({
    toolInfo: objectType({
      id: id.optional().describe("JSON-RPC id of the tools/call request."),
      tool: ToolSchema.describe("Tool definition including name, inputSchema, etc."),
    })
      .optional()
      .describe("Metadata of the tool call that instantiated this App."),
    theme: McpUiThemeSchema.optional().describe("Current color theme preference."),
    styles: McpUiHostStylesSchema.optional().describe("Style configuration for theming the app."),
    displayMode: McpUiDisplayModeSchema.optional().describe("How the UI is currently displayed."),
    availableDisplayModes: arrayType(McpUiDisplayModeSchema)
      .optional()
      .describe("Display modes the host supports."),
    containerDimensions: unionType([
      objectType({
        height: numberType().describe("Fixed container height in pixels."),
      }),
      objectType({
        maxHeight: unionType([numberType(), undefinedType()])
          .optional()
          .describe("Maximum container height in pixels."),
      }),
    ])
      .and(
        unionType([
          objectType({
            width: numberType().describe("Fixed container width in pixels."),
          }),
          objectType({
            maxWidth: unionType([numberType(), undefinedType()])
              .optional()
              .describe("Maximum container width in pixels."),
          }),
        ])
      )
      .optional()
      .describe(
        "Container dimensions. Represents the dimensions of the iframe or other\ncontainer holding the app. Specify either width or maxWidth, and either height or maxHeight."
      ),
    locale: stringType()
      .optional()
      .describe("User's language and region preference in BCP 47 format."),
    timeZone: stringType().optional().describe("User's timezone in IANA format."),
    userAgent: stringType().optional().describe("Host application identifier."),
    platform: unionType([literalType("web"), literalType("desktop"), literalType("mobile")])
      .optional()
      .describe("Platform type for responsive design decisions."),
    deviceCapabilities: objectType({
      touch: booleanType().optional().describe("Whether the device supports touch input."),
      hover: booleanType().optional().describe("Whether the device supports hover interactions."),
    })
      .optional()
      .describe("Device input capabilities."),
    safeAreaInsets: objectType({
      top: numberType().describe("Top safe area inset in pixels."),
      right: numberType().describe("Right safe area inset in pixels."),
      bottom: numberType().describe("Bottom safe area inset in pixels."),
      left: numberType().describe("Left safe area inset in pixels."),
    })
      .optional()
      .describe("Mobile safe area boundaries in pixels."),
  }).passthrough();
  objectType({
    method: literalType("ui/notifications/host-context-changed"),
    params: McpUiHostContextSchema.describe(
      "Partial context update containing only changed fields."
    ),
  });
  McpUiUpdateModelContextRequestSchema = objectType({
    method: literalType("ui/update-model-context"),
    params: objectType({
      content: arrayType(content)
        .optional()
        .describe("Context content blocks (text, image, etc.)."),
      structuredContent: recordType(
        stringType(),
        unknownType().describe("Structured content for machine-readable context data.")
      )
        .optional()
        .describe("Structured content for machine-readable context data."),
    }),
  });
  McpUiInitializeRequestSchema = objectType({
    method: literalType("ui/initialize"),
    params: objectType({
      appInfo: clientInfo.describe("App identification (name and version)."),
      appCapabilities: McpUiAppCapabilitiesSchema.describe(
        "Features and capabilities this app provides."
      ),
      protocolVersion: stringType().describe("Protocol version this app supports."),
    }),
  });
  objectType({
    protocolVersion: stringType().describe(
      'Negotiated protocol version string (e.g., "2025-11-21").'
    ),
    hostInfo: clientInfo.describe("Host application identification and version."),
    hostCapabilities: McpUiHostCapabilitiesSchema.describe(
      "Features and capabilities provided by the host."
    ),
    hostContext: McpUiHostContextSchema.describe("Rich context about the host environment."),
  }).passthrough();
  ToolUseContentSchema = objectType({
    type: literalType("tool_use"),
    id: stringType(),
    name: stringType(),
    input: recordType(stringType(), unknownType()),
  }).passthrough();
  SamplingMessageContentBlockSchema = unionType([
    TextContentSchema,
    ImageContentSchema,
    AudioContentSchema,
    ToolUseContentSchema,
  ]);
  result.extend({
    model: stringType(),
    stopReason: optionalType(
      enumType(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(stringType())
    ),
    role: enumType(["user", "assistant"]),
    content: unionType([
      SamplingMessageContentBlockSchema,
      arrayType(SamplingMessageContentBlockSchema),
    ]),
  });
  SUPPORTED_PROTOCOL_VERSIONS = ["2026-01-26"];
  AppBridge = class extends EventedProtocol {
    constructor(JSC$15497__capabilities, options) {
      var _hostInfo = MCP_APP_HOST_INFO;
      super(options);
      this._client = null;
      this._hostInfo = _hostInfo;
      this.JSC$15497__capabilities = JSC$15497__capabilities;
      this._hostContext = {};
      this._initializedReceived = false;
      this.eventSchemas = {
        sizechange: sizechange,
        sandboxready: sandboxready,
        initialized: initialized2,
        requestteardown: requestteardown,
        loggingmessage: loggingmessage,
      };
      this._baseReplaceRequestHandler = this.replaceRequestHandler;
      this.replaceRequestHandler = (requestSchema, handler) => {
        this._baseReplaceRequestHandler(requestSchema, (request, extra) => {
          if (!this._initializedReceived) {
            console.warn(
              `[ext-apps] AppBridge received '${request.method}' before ui/notifications/initialized. The View is calling host methods before completing the handshake; it should await app.connect() first.`
            );
          }
          return handler(request, extra);
        });
      };
      this.addEventListener("initialized", () => {
        this._initializedReceived = true;
      });
      this._hostContext = options?.hostContext || {};
      this.setRequestHandler(McpUiInitializeRequestSchema, (request) =>
        this._oninitialize(request)
      );
      this.setRequestHandler(PingRequestSchema, (request, extra) => {
        this.onping?.(request.params, extra);
        return {};
      });
      this.replaceRequestHandler(McpUiRequestDisplayModeRequestSchema, () => ({
        mode: this._hostContext.displayMode ?? "inline",
      }));
    }
    get onmessage() {
      return this._onmessage;
    }
    set onmessage(_onmessage) {
      warnHandlerReplaced("onmessage", this._onmessage, _onmessage);
      this._onmessage = _onmessage;
      this.replaceRequestHandler(McpUiMessageRequestSchema, async (request, extra) => {
        if (!this._onmessage) throw Error("No onmessage handler set");
        return this._onmessage(request.params, extra);
      });
    }
    get onopenlink() {
      return this._onopenlink;
    }
    set onopenlink(_onopenlink) {
      warnHandlerReplaced("onopenlink", this._onopenlink, _onopenlink);
      this._onopenlink = _onopenlink;
      this.replaceRequestHandler(McpUiOpenLinkRequestSchema, async (request, extra) => {
        if (!this._onopenlink) throw Error("No onopenlink handler set");
        return this._onopenlink(request.params, extra);
      });
    }
    get onupdatemodelcontext() {
      return this._onupdatemodelcontext;
    }
    set onupdatemodelcontext(_onupdatemodelcontext) {
      warnHandlerReplaced(
        "onupdatemodelcontext",
        this._onupdatemodelcontext,
        _onupdatemodelcontext
      );
      this._onupdatemodelcontext = _onupdatemodelcontext;
      this.replaceRequestHandler(McpUiUpdateModelContextRequestSchema, async (request, extra) => {
        if (!this._onupdatemodelcontext) throw Error("No onupdatemodelcontext handler set");
        return this._onupdatemodelcontext(request.params, extra);
      });
    }
    get oncalltool() {
      return this._oncalltool;
    }
    set oncalltool(_oncalltool) {
      warnHandlerReplaced("oncalltool", this._oncalltool, _oncalltool);
      this._oncalltool = _oncalltool;
      this.replaceRequestHandler(CallToolRequestSchema, async (request, extra) => {
        if (!this._oncalltool) throw Error("No oncalltool handler set");
        return this._oncalltool(request.params, extra);
      });
    }
    get onreadresource() {
      return this._onreadresource;
    }
    set onreadresource(_onreadresource) {
      warnHandlerReplaced("onreadresource", this._onreadresource, _onreadresource);
      this._onreadresource = _onreadresource;
      this.replaceRequestHandler(ReadResourceRequestSchema, async (request, extra) => {
        if (!this._onreadresource) throw Error("No onreadresource handler set");
        return this._onreadresource(request.params, extra);
      });
    }
    getCapabilities() {
      return this.JSC$15497__capabilities;
    }
    async _oninitialize(request) {
      var protocolVersion = request.params.protocolVersion;
      if (this._appInfo !== undefined) {
        console.warn(
          "[ext-apps] AppBridge received a second ui/initialize. The View may be double-mounting (e.g. React StrictMode in dev) without closing the previous App instance. Responding normally; the latest appInfo/appCapabilities replace the previous values."
        );
      }
      this._appCapabilities = request.params.appCapabilities;
      this._appInfo = request.params.appInfo;
      return {
        protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(protocolVersion)
          ? protocolVersion
          : "2026-01-26",
        hostCapabilities: this.getCapabilities(),
        hostInfo: this._hostInfo,
        hostContext: this._hostContext,
      };
    }
    sendToolInput(params) {
      this.notification({
        method: "ui/notifications/tool-input",
        params: params,
      });
    }
    sendToolResult(params) {
      this.notification({
        method: "ui/notifications/tool-result",
        params: params,
      });
    }
    callTool(params, options) {
      return this.request(
        {
          method: "tools/call",
          params: params,
        },
        CallToolResultSchema,
        options
      );
    }
    async connect(transport) {
      if (this.transport)
        throw Error("AppBridge is already connected. Call close() before connecting again.");
      this._initializedReceived = false;
      return super.connect(transport);
    }
  };
  EMPTY_MCP_APP_CSP = {
    connectDomains: [],
    resourceDomains: [],
    frameDomains: [],
    baseUriDomains: [],
  };
  MCP_APP_CSP_DOMAIN_REGEX =
    /^(?:https?|wss?):\/\/(?:\*\.)?[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*(?::(?:\d{1,5}|\*))?$/i;
  MCP_APP_DIRECT_THEME_VARS = [
    ["--color-background-primary", "--background"],
    ["--color-background-secondary", "--card"],
    ["--color-background-tertiary", "--secondary"],
    ["--color-background-inverse", "--foreground"],
    ["--color-background-disabled", "--muted"],
    ["--color-text-primary", "--foreground"],
    ["--color-text-secondary", "--secondary-foreground"],
    ["--color-text-tertiary", "--muted-foreground"],
    ["--color-text-inverse", "--background"],
    ["--color-text-info", "--link"],
    ["--color-text-danger", "--error"],
    ["--color-text-success", "--success"],
    ["--color-text-warning", "--warning"],
    ["--color-text-disabled", "--placeholder"],
    ["--color-border-primary", "--card-border"],
    ["--color-border-secondary", "--border"],
    ["--color-border-inverse", "--foreground"],
    ["--color-border-info", "--link"],
    ["--color-border-danger", "--error"],
    ["--color-border-success", "--success"],
    ["--color-border-warning", "--warning"],
    ["--color-ring-primary", "--primary"],
    ["--color-ring-info", "--link"],
    ["--color-ring-danger", "--error"],
    ["--color-ring-success", "--success"],
    ["--color-ring-warning", "--warning"],
  ];
  MCP_APP_TINTED_THEME_VARS = [
    ["--color-background-info", "--link"],
    ["--color-background-danger", "--error"],
    ["--color-background-success", "--success"],
    ["--color-background-warning", "--warning"],
  ];
  McpAppRequestError = class extends Error {
    constructor(code, message) {
      super(message);
      this.code = code;
      this.name = "McpAppRequestError";
    }
  };
  McpUiMessageWithMetaRequestSchema = McpUiMessageRequestSchema.extend({
    params: McpUiMessageRequestSchema.shape.params.extend({
      _meta: recordType(stringType(), unknownType()).optional(),
    }),
  });
  ToggleAuxPaneRequestSchema = objectType({
    method: literalType("com.google.antigravity/toggle-aux-pane"),
    params: objectType({
      tabType: enumType(["fileView", "sidecarView"]),
      uri: stringType(),
    }),
  });
  WriteResourceRequestSchema = objectType({
    method: literalType("com.google.antigravity/resources/write"),
    params: objectType({
      uri: stringType(),
      blob: stringType().optional(),
      text: stringType().optional(),
    }),
  });
  MCP_APP_EVENT_FIELD_MAP = {
    mcp_app_opened: "trigger",
    mcp_app_load_failed: "stage",
    mcp_app_interaction: "kind",
  };
  FollowUpQueueSlot = class QueueSlot {
    constructor(onDone) {
      this.onDone = onDone;
      this.state = "waiting";
      this.readyResolvers = promiseWithResolvers();
      this.settledResolvers = promiseWithResolvers();
      this.ready = this.readyResolvers.promise;
      this.settled = this.settledResolvers.promise;
    }
    get waiting() {
      return this.state === "waiting";
    }
    get cancelled() {
      return this.state === "cancelled";
    }
    get done() {
      return this.state === "cancelled" || this.state === "released";
    }
    wake() {
      if (this.state === "waiting") {
        this.state = "ready";
      }
      this.readyResolvers.resolve();
    }
    cancel() {
      if (!(this.state !== "waiting" && this.state !== "ready")) {
        this.finish("cancelled");
      }
      return this.state === "cancelled";
    }
    release() {
      if (!this.done) {
        this.finish("released");
      }
    }
    finish(state) {
      this.state = state;
      clearTimeout(this.timer);
      this.readyResolvers.resolve();
      this.settledResolvers.resolve();
      this.onDone();
    }
  };
  FollowUpQueueManager = class {
    constructor() {
      this.queues = new Map();
    }
    take(key) {
      var queue = this.queues.get(key) ?? [];
      this.queues.set(key, queue);
      var followUpQueueSlot = new FollowUpQueueSlot(() => {
        advanceFollowUpQueue(this, key);
      });
      queue.push(followUpQueueSlot);
      advanceFollowUpQueue(this, key);
      return followUpQueueSlot;
    }
    cancel(key) {
      for (let slot of [...(this.queues.get(key) ?? [])]) slot.cancel();
    }
  };
  followUpQueueByStore = new WeakMap();
  useSetProjectSearchParam2 = () => {
    var setProjectSearchParam = useSetProjectSearchParam();
    return React.useCallback(
      (b) => {
        setProjectSearchParam(b);
      },
      [setProjectSearchParam]
    );
  };
  useRegisterStartingConversation = () => {
    var dispatch = useDispatch(),
      { appendOptimisticUserMessage: appendOptimisticUserMessage } = useOptimisticTrajectory();
    return React.useCallback(
      ({ startingConversation: startingConversation, sendMessageArgs: sendMessageArgs }) => {
        sendMessageArgs = appendOptimisticUserMessage(sendMessageArgs);
        dispatch(registerStartingConversation(startingConversation));
        return sendMessageArgs;
      },
      [dispatch, appendOptimisticUserMessage]
    );
  };
  useMarkStartingConvoSendingInitial = () => {
    var dispatch = useDispatch();
    return React.useCallback(
      (b) => {
        dispatch(markStartingConversationSendingInitial(b));
      },
      [dispatch]
    );
  };
  useFailStartingConversation = () => {
    var dispatch = useDispatch();
    return React.useCallback(
      (b) => {
        dispatch(failStartingConversation(b));
      },
      [dispatch]
    );
  };
  useUnregisterStartingConversation = () => {
    var dispatch = useDispatch();
    return React.useCallback(
      (b) => {
        dispatch(unregisterStartingConversation(b));
      },
      [dispatch]
    );
  };
  modelConfig = {
    label: "Gemini Flash Next",
    value: codeiumCommonPb.Model.PLACEHOLDER_M381,
  };
  usePushTrajectorySummariesUpdate = () => {
    var dispatch = useDispatch(),
      agentServiceContext = useAgentServiceContext();
    return React.useCallback(
      (update) => {
        applyTrajectorySummaryUpdate(dispatch, update, agentServiceContext);
      },
      [dispatch, agentServiceContext]
    );
  };
  pendingPermissionPreset = null;
  permissionPresetOverrideListeners = new Set();
  useStartConversation = (options) => {
    var trajectorySource = useFeatureManager().get("trajectorySource"),
      projectManagementService = useProjectManagementService(),
      currentProjectId = useCurrentProjectId(),
      dispatch = useDispatch(),
      selectedModelConfig = useSelectedModelConfig(options?.conversationId),
      { startCascade: startCascade, updateConversationAnnotations: updateConversationAnnotations } =
        useAgentServiceContext(),
      store = useStore(),
      pushTrajectorySummariesUpdate = usePushTrajectorySummariesUpdate(),
      { logEvent: logEvent } = useLogEvent(),
      extensionBridgeClient = useExtensionBridgeClient(),
      addNotification = useShowNotification(),
      recordError = useRecordError(),
      isPermissionPresetAllowed = useIsPermissionPresetAllowed();
    return {
      startConversation: React.useCallback(
        async ({
          cascadeId: cascadeId,
          items: items,
          workspaceUri: workspaceUri,
          agentWorkspaceUri: agentWorkspaceUri,
          sendConvoToProjectConfig: sendConvoToProjectConfig,
          agentScriptItemOverride: agentScriptItemOverride,
          permissionPreset: permissionPreset,
          signal: signal,
        }) => {
          let state = store.getState(),
            agentScriptItem = selectAgentScriptItem(state),
            agentPath = selectAgentCustomizationPath(state),
            serializedText = serializeTextOrScopeItems(items);
          if (!startCascade) throw Error("No agent client available to start conversation");
          let projectId = sendConvoToProjectConfig?.projectId;
          items = currentProjectId ? currentProjectId : undefined;
          items = projectId ?? items;
          var cloud = projectId
            ? projectManagementService?.getProjectStateProvider(projectId)?.getState()
            : undefined;
          let R = cloud?.project.backendType === 2,
            selectedEnvironment = items
              ? store.getState().newConvoResourceSelector?.selectedEnvironmentByProject?.[items]
              : undefined,
            cloudEnvironmentId =
              selectedEnvironment?.type === "cloud" ? selectedEnvironment.environmentId : undefined,
            isCloudEnabled = projectManagementService?.cloudEnabledProvider
              ? projectManagementService.cloudEnabledProvider.getState()
              : true,
            shouldUseCloudBackend = isCloudBackend(
              cloud?.project.backendType,
              selectedEnvironment,
              isCloudEnabled
            ),
            backendType = projectId ? cloud?.project.backendType : undefined;
          cloud = shouldUseCloudBackend || backendType === 2 || backendType === 3;
          if (projectId) {
            dispatch(
              setProjectIdForConvo({
                cascadeId: cascadeId,
                projectId: projectId,
              })
            );
            let resources = projectManagementService.getProjectStateProvider(projectId).getState()
                ?.project?.projectResources?.resources,
              unparseableFolderUris = getUnparseableFolderUris(resources);
            if (unparseableFolderUris.length > 0) {
              recordError(
                uiErrorIds.PROJECT_URI_PARSE_FAILED,
                Error(
                  `Project ${projectId} has ${unparseableFolderUris.length} unparseable resource URI(s): ${unparseableFolderUris.join(", ")}`
                )
              );
              addNotification({
                title:
                  unparseableFolderUris.length === 1
                    ? "A folder in this project could not be loaded because its location is invalid."
                    : `${unparseableFolderUris.length} folders in this project could not be loaded because their locations are invalid.`,
                message: unparseableFolderUris.join("\n"),
                tag: "project-uri-parse-error",
              });
            }
          }
          let workspaceUris2;
          if (sendConvoToProjectConfig) workspaceUris2 = [];
          else {
            let workspaceFileUri = workspaceUri ? toFileUri(workspaceUri) : undefined;
            workspaceUris2 = workspaceFileUri ? [workspaceFileUri] : [];
          }
          logEvent("CASCADE_CONVERSATION_STARTED", {
            extra: {
              cascadeId: cascadeId,
              projectId: projectId || "",
            },
          });
          let startResult = await startCascade({
            source: trajectorySource ?? cortexPb.CortexTrajectorySource.CASCADE_CLIENT,
            agentScriptItem: agentScriptItemOverride ?? agentScriptItem,
            workspaceUris: workspaceUris2,
            overrideWorkspaceUris: sendConvoToProjectConfig
              ? []
              : agentWorkspaceUri
                ? [toFileUri(agentWorkspaceUri)]
                : [],
            cascadeId: cascadeId,
            requestedModel: selectedModelConfig?.value,
            projectEnvConfig:
              shouldUseCloudBackend && projectId === "outside-of-project"
                ? undefined
                : sendConvoToProjectConfig,
            agentPath: agentPath,
            backend: shouldUseCloudBackend ? (backendType === 3 ? backendType : 2) : backendType,
            cloudOptions: shouldUseCloudBackend
              ? parseCapsuleCloudOptions(R ? "default" : cloudEnvironmentId)
              : undefined,
            signal: signal,
          });
          if (startResult.cascadeId) {
            let workspaceUris;
            if (startResult.projectEnvInfo) {
              workspaceUris = startResult.projectEnvInfo.workspaceUris || [];
            } else {
              workspaceUris = workspaceUris2;
            }
            let warning = startResult.projectEnvInfo?.warning;
            if (warning) {
              addNotification({
                title: "Workspace setup warning",
                message: warning,
                tag: "project-env-warning",
              });
            }
            dispatch(
              setWorkspaceUrisForConvo({
                cascadeId: startResult.cascadeId,
                workspaceUris: workspaceUris,
              })
            );
            let environmentId = startResult.projectEnvInfo?.environmentId;
            if (projectId) {
              let provider = projectManagementService.getProjectStateProvider(projectId);
              deferTrajectorySummaryUpdate({
                projectId: projectId,
                envId: environmentId,
                cascadeId: startResult.cascadeId,
                initialOptimisticText: formatSingleLinePreview(serializedText),
                provider: provider,
                pushTrajectorySummariesUpdate: pushTrajectorySummariesUpdate,
                cloud: cloud,
              });
            } else if (workspaceUris2.length > 0)
              pushTrajectorySummariesUpdate({
                type: "create",
                cascadeId: startResult.cascadeId,
                workspaceUris: workspaceUris2,
                createdAt: new Date(),
                initialText: formatSingleLinePreview(serializedText),
                projectId: projectId,
              });
            dispatch(
              markEnvCreated({
                cascadeId: startResult.cascadeId,
              })
            );
          }
          if (startResult.cascadeId) {
            if (
              permissionPreset &&
              isPermissionPresetAllowed(permissionPreset, shouldUseCloudBackend)
            ) {
              let permissionResult = await dispatch(
                asyncThunk({
                  cascadeId: startResult.cascadeId,
                  annotations: {
                    permissionPreset: toAgentPermissionPresetEnum(permissionPreset),
                  },
                  onError: {
                    reportedByCaller: true,
                  },
                  deps: {
                    agentService: {
                      updateConversationAnnotations: updateConversationAnnotations,
                    },
                    addNotification: addNotification,
                    logEvent: logEvent,
                    recordError: recordError,
                    awaitConversationStarted: async () => true,
                  },
                })
              ).unwrap();
              if (!permissionResult.ok)
                throw Error(
                  `Could not apply the selected permissions: ${formatErrorMessage(permissionResult.error)}`
                );
              if (pendingPermissionPreset?.preset === permissionPreset) {
                setPendingPermissionPreset(null);
              }
            }
            cascadeId = pendingSensitivityLevel;
            setSensitivityLevel(null);
            if (cascadeId !== null) {
              dispatch(
                applyOptimisticAnnotation({
                  cascadeId: startResult.cascadeId,
                  annotations: {
                    sensitivityLevel: cascadeId,
                  },
                })
              );
            }
            let updateAnnotationsPromise = updateConversationAnnotations(
              startResult.cascadeId,
              create(jetskiCortexPb.ConversationAnnotationsSchema, {
                lastUserViewTime: timestampFromDate(new Date()),
                ...(cascadeId !== null
                  ? {
                      sensitivityLevel: cascadeId,
                    }
                  : {}),
              }),
              true
            );
            if (cascadeId !== null)
              try {
                await Promise.race([
                  updateAnnotationsPromise,
                  new Promise((resolve) => {
                    setTimeout(resolve, 1500);
                  }),
                ]);
              } catch (error) {
                undefined;
                recordError(uiErrorIds.CONVERSATION_UPDATE_ANNOTATIONS_FAILED, error);
              }
          }
          extensionBridgeClient?.onDidStartConversation({
            cascadeId: startResult.cascadeId,
          });
          return startResult;
        },
        [
          projectManagementService,
          currentProjectId,
          startCascade,
          updateConversationAnnotations,
          pushTrajectorySummariesUpdate,
          store,
          trajectorySource,
          selectedModelConfig?.value,
          dispatch,
          logEvent,
          extensionBridgeClient,
          addNotification,
          recordError,
          isPermissionPresetAllowed,
        ]
      ),
    };
  };
  useBestOfNBusyErrorMessage = () => {
    var cascadeId = useActiveCascadeId(),
      busyStatus = useAgentStateProvider(cascadeId);
    cascadeId = useHasRunningSubagents(cascadeId);
    busyStatus = useObservableSelector(busyStatus, cascadeBusyStatusSelector, cascadeId);
    return getBestOfNBusyErrorMessage(busyStatus);
  };
  useStartBattleMode = ({ baseAgentSpec: baseAgentSpec } = {}) => {
    var { appendOptimisticUserMessage: appendOptimisticUserMessage } = useOptimisticTrajectory(),
      getAgentState = useGetAgentState(),
      resolveCascadeConfig = useResolveCascadeConfig(),
      { startConversation: startConversation } = useStartConversation(),
      { startBattleMode: startBattleMode } = useAgentServiceContext(),
      navigateToBattle = useNavigateToBattle(),
      openConversation = useOpenConversation(),
      leaveConversation = useLeaveConversation(),
      showNotification = useShowNotification(),
      dispatch = useDispatch(),
      store = useStore(),
      bestOfNBusyErrorMessage = useBestOfNBusyErrorMessage(),
      recordError = useRecordError(),
      citcCloneStrategy = usePrefValueStrict("bestOfNFullVcsClone")
        ? cortexPb.CitcCloneStrategy.VCS_FULL
        : cortexPb.CitcCloneStrategy.RPC,
      gitCloneStrategy = usePrefValueStrict("bestOfNGitFullClone")
        ? cortexPb.GitCloneStrategy.CLONE
        : cortexPb.GitCloneStrategy.OVERLAY,
      context = React.useContext(InputBoxContext),
      inputBoxControls = React.useMemo(() => createInputBoxControls(context), [context]);
    return {
      startBattle: React.useCallback(
        async (startStepIndex) => {
          var A = identity;
          let isNewConversation = !startStepIndex.cascadeId,
            cascadeId = startStepIndex.cascadeId || generateUuid2(),
            battleOptions = {
              ...startStepIndex,
              cascadeId: cascadeId,
            },
            agentState = startStepIndex.cascadeId
              ? getAgentState(startStepIndex.cascadeId)
              : undefined,
            title =
              agentState && bestOfNBusyErrorMessage === getBestOfNBusyErrorMessage("RUNNING")
                ? getBestOfNBusyErrorMessage(
                    getCascadeBusyStatus(
                      agentState,
                      selectHasRunningSubagents(store.getState(), startStepIndex.cascadeId)
                    )
                  )
                : bestOfNBusyErrorMessage;
          if (title) {
            showNotification({
              title: title,
              tag: "battle-mode-error",
            });
            return false;
          }
          let currentModelConfig = selectDefaultModelConfig(store.getState()),
            {
              armConfigs: armConfigs,
              modelsToUse: modelsToUse,
              forksCount: forksCount,
              armVariants: armVariants,
            } = resolveBattleArmConfigs(battleOptions.battleConfig, (modelConfigOverride) =>
              resolveCascadeConfig({
                cascadeId: cascadeId,
                modelConfigOverride: modelConfigOverride,
                currentModelConfig: currentModelConfig,
              })
            );
          dispatch(
            clearBattleDraft({
              battleId: cascadeId,
            })
          );
          let childrenConversationIds = Array.from(
            {
              length: forksCount,
            },
            () => generateUuid2()
          );
          var startStepIndex2 = selector5(agentState) ?? 0;
          startStepIndex = -1;
          let items, media;
          switch (battleOptions.type) {
            case "user_initiated":
            case "auto_triggered":
              items = battleOptions.items;
              media = battleOptions.media;
              for (let cascadeId of childrenConversationIds)
                appendOptimisticUserMessage({
                  cascadeId: cascadeId,
                  items: battleOptions.items,
                  media: battleOptions.media,
                  startStepIndex: startStepIndex2,
                  ...battleOptions.reviewComments,
                });
              break;
            case "trajectory_steering":
              startStepIndex = battleOptions.forkAtStepIndex;
              break;
            default:
              throw Error("Unknown trigger type");
          }
          dispatch(
            startOptimisticBattle({
              cascadeId: cascadeId,
              childrenConversationIds: childrenConversationIds,
              startStepIndex: startStepIndex,
              initialItems: items,
              initialMedia: media,
            })
          );
          startStepIndex2 = [...(isNewConversation ? [cascadeId] : []), ...childrenConversationIds];
          for (var conversationId of startStepIndex2)
            dispatch(
              registerStartingConversation({
                conversationId: conversationId,
              })
            );
          if (
            isNewConversation &&
            battleOptions.type === "user_initiated" &&
            battleOptions.forkAtStepIndex === undefined
          ) {
            let serialized = inputBoxControls.getSerializedState();
            if (serialized) {
              dispatch(
                addMessageHistoryEntry({
                  serialized: serialized,
                  conversationId: cascadeId,
                })
              );
            }
          }
          navigateToBattle(cascadeId);
          conversationId = false;
          if (!isNewConversation) {
            let rootNode = store.getState().multiConvoLayout?.rootNode,
              activeLayoutCascadeIds = getActiveLayoutCascadeIds(rootNode);
            if (activeLayoutCascadeIds.length > 1 && activeLayoutCascadeIds.includes(cascadeId)) {
              dispatch(closePane(cascadeId));
            }
          }
          try {
            let sendConvoToProjectConfig = battleOptions.projectEnvironmentConfig
              ? A(await battleOptions.projectEnvironmentConfig)
              : undefined;
            if (isNewConversation) {
              conversationId = true;
              A(
                await startConversation({
                  cascadeId: cascadeId,
                  items: items ?? [],
                  workspaceUri: battleOptions.workspaceUri,
                  agentWorkspaceUri: battleOptions.agentWorkspaceUri,
                  sendConvoToProjectConfig: sendConvoToProjectConfig,
                  permissionPreset: battleOptions.permissionPreset,
                })
              );
              conversationId = false;
            }
            if (!(
              battleOptions.type === "trajectory_steering" ||
              (battleOptions.battleConfig.models && battleOptions.battleConfig.models.length !== 0)
            )) {
              showNotification({
                title:
                  "No model specified for Battle Mode, falling back to use current selected model",
                tag: "battle-mode-error",
              });
            }
            let startBattleModeRequest = buildStartBattleModeRequest(
                cascadeId,
                battleOptions,
                modelsToUse,
                childrenConversationIds,
                armConfigs,
                citcCloneStrategy,
                gitCloneStrategy,
                armVariants,
                baseAgentSpec
              ),
              battleResponse = A(await startBattleMode(startBattleModeRequest));
            dispatch(
              applyOptimisticBattleStart({
                cascadeId: cascadeId,
                childrenConversationIds: childrenConversationIds,
                startStepIndex: battleResponse.startStepIndex,
              })
            );
            dispatch(
              setIsBestOfNEnabled({
                cascadeId: cascadeId,
                enabled: false,
              })
            );
            return true;
          } catch (error) {
            A();
            recordError(uiErrorIds.BATTLE_MODE_START_FAILED, error);
            showNotification({
              title: "Failed to start Best of N mode",
              message: formatErrorMessage(error),
              tag: "battle-mode-error",
            });
            dispatch(
              rollbackOptimisticBattle({
                cascadeId: cascadeId,
              })
            );
            A = conversationId ? undefined : cascadeId;
            if (items?.length || media?.length) {
              inputBoxControls.setDraft(A, items ?? [], media ?? []);
            }
            if (A) {
              openConversation(A);
            } else {
              leaveConversation();
            }
            return false;
          } finally {
            for (let conversationId of startStepIndex2)
              dispatch(
                unregisterStartingConversation({
                  conversationId: conversationId,
                })
              );
          }
        },
        [
          dispatch,
          navigateToBattle,
          openConversation,
          leaveConversation,
          showNotification,
          startConversation,
          startBattleMode,
          bestOfNBusyErrorMessage,
          resolveCascadeConfig,
          appendOptimisticUserMessage,
          recordError,
          getAgentState,
          store,
          citcCloneStrategy,
          gitCloneStrategy,
          baseAgentSpec,
          inputBoxControls,
        ]
      ),
    };
  };
  useGroupedArtifactComments = (artifactComments, cascadeId) => {
    var filteredComments = React.useMemo(
      () =>
        cascadeId
          ? Object.values(artifactComments)
              .flatMap((item) => item.comments)
              .filter((item) => item.cascadeId === cascadeId)
          : [],
      [artifactComments, cascadeId]
    );
    return React.useMemo(() => {
      if (filteredComments.length === 0) return [];
      var map = new Map();
      for (let comment of filteredComments) {
        var f = comment.initialPositioning,
          commentItem = f.startLine;
        f = f.endLine;
        let isWebUrl = isHttpUrl(comment.ari.sourceUri);
        var anchorText =
          comment.artifactSelection.selection.case === "textSelection"
            ? comment.artifactSelection.selection.value
            : undefined;
        anchorText = isWebUrl
          ? extractSelectionAnchorText(anchorText?.content) ||
            extractSelectionAnchorText(comment.initialPositioning.textSelection) ||
            comment.initialPositioning.locator?.trim() ||
            undefined
          : undefined;
        let croppedImageDataUrl = isWebUrl
          ? comment.initialPositioning.croppedImageDataUrl
          : undefined;
        commentItem = {
          text: comment.comment,
          id: comment.id,
          startLine: isWebUrl ? undefined : commentItem,
          endLine: isWebUrl ? undefined : f,
          anchorText: anchorText,
          ...(isImageDataUrl(croppedImageDataUrl)
            ? {
                croppedImageDataUrl: croppedImageDataUrl,
              }
            : {}),
        };
        f = false;
        for (let group of map.values())
          if (group.ari.sourceUri === comment.ari.sourceUri) {
            group.comments.push(commentItem);
            if (!group.pageTitle && comment.pageTitle) {
              group.pageTitle = comment.pageTitle;
            }
            f = true;
            break;
          }
        if (!f) {
          map.set(comment.ari.sourceUri, {
            ari: comment.ari,
            comments: [commentItem],
            pageTitle: comment.pageTitle,
          });
        }
      }
      return Array.from(map.values());
    }, [filteredComments]);
  };
  buildArtifactCommentProtos = (artifactComments, cascadeId) => {
    if (!cascadeId) return [];
    var commentProtos = [];
    Object.values(artifactComments).forEach((item) => {
      item.comments
        .filter((comment) => comment.cascadeId === cascadeId)
        .forEach((item) => {
          var isWebUrl = isHttpUrl(item.ari.sourceUri),
            selections = isWebUrl
              ? buildWebpageCommentSelections(
                  item.artifactSelection,
                  item.initialPositioning.locator,
                  item.initialPositioning.croppedImageDataUrl
                )
              : [item.artifactSelection];
          commentProtos.push(
            create(codeiumCommonPb.ArtifactCommentSchema, {
              artifactUri: isWebUrl ? item.ari.sourceUri : toFileUri(item.ari.sourceUri),
              scope: {
                case: "selections",
                value: {
                  selections: selections,
                },
              },
              comment: item.comment,
              pageTitle: item.pageTitle,
            })
          );
        });
    });
    return commentProtos;
  };
  useArtifactComments = (deleteComment) => {
    var selector = useSelector(selectArtifactComments),
      commentsByArtifact = useActiveCascadeId(),
      totalComments = getPanelScopeKey2(usePanelScope());
    commentsByArtifact = deleteComment || commentsByArtifact || totalComments;
    var dispatch = useDispatch();
    deleteComment = React.useCallback(
      (artifactSourceUri, commentId) => {
        dispatch(
          updateArtifactComments({
            type: "deltaComments",
            artifactSourceUri: artifactSourceUri,
            toRemoveIds: [commentId],
          })
        );
      },
      [dispatch]
    );
    commentsByArtifact = useGroupedArtifactComments(selector, commentsByArtifact);
    totalComments = commentsByArtifact.reduce((acc, item) => acc + item.comments.length, 0);
    var hasComments = totalComments > 0,
      getArtifactMetadata = React.useCallback(
        (artifactUri) => {
          if (artifactUri) {
            var normalizedUri = tryNormalizeUri(artifactUri) ?? artifactUri;
            return (
              selector[normalizedUri]?.artifactMetadata ?? selector[artifactUri]?.artifactMetadata
            );
          }
        },
        [selector]
      );
    return {
      commentsByArtifact: commentsByArtifact,
      totalComments: totalComments,
      hasComments: hasComments,
      getArtifactMetadata: getArtifactMetadata,
      deleteComment: deleteComment,
    };
  };
  buildFileDiffCommentProtos = (fileDiffComments, cascadeId) => {
    if (!cascadeId || !fileDiffComments[cascadeId]) return [];
    var commentProtos = [];
    Object.entries(fileDiffComments[cascadeId]).forEach(([filePath, fileComments]) => {
      if (fileComments.comments.length !== 0) {
        commentProtos.push(
          create(codeiumCommonPb.FileDiffCommentSchema, {
            fileUri: toFileUri(filePath),
            diffCommentInfos: fileComments.comments.map((comment) =>
              create(codeiumCommonPb.DiffCommentInfoSchema, {
                comment: comment.comment,
                originalSelection: comment.diffSelectionInfo.originalSelection,
                modifiedSelection: comment.diffSelectionInfo.modifiedSelection,
              })
            ),
          })
        );
      }
    });
    return commentProtos;
  };
  DEFAULT_SIDECAR_IFRAME_ACTIONS = {
    registerPlaceholder: () => {},
    warmPlaceholder: () => {},
    cleanupConversationSidecarIframes: () => {},
    pruneStalePlaceholders: () => {},
    reloadIframe: () => {},
    requestIframeFocus: () => {},
    setIframeSrc: () => {},
    navigateIframe: () => {},
    setUrlSyncEntry: () => {},
  };
  SidecarIframeActionsContext = React.createContext(DEFAULT_SIDECAR_IFRAME_ACTIONS);
  SidecarIframeStateContext = React.createContext({
    ...DEFAULT_SIDECAR_IFRAME_ACTIONS,
    placeholders: {},
    reloadTriggers: {},
    focusRequests: {},
    iframeSrcs: {},
    urlSyncEntries: {},
  });
  SidecarIframeProvider = ({ children: children }) => {
    var [placeholders, setPlaceholders] = React.useState({}),
      [reloadTriggers, setReloadTriggers] = React.useState({}),
      [focusRequests, setFocusRequests] = React.useState({}),
      [iframeSrcs, setIframeSrcs] = React.useState({}),
      ref = React.useRef({}),
      [urlSyncEntries, setUrlSyncEntries] = React.useState({}),
      ref2 = React.useRef(new Set()),
      registerPlaceholder = React.useCallback((iframeUrl, placeholder) => {
        var urlConversationId = getUrlConversationId(iframeUrl);
        if (
          placeholder !== null &&
          (ref2.current.delete(iframeUrl),
          ref2.current.add(iframeUrl),
          urlConversationId !== undefined)
        ) {
          let set = new Set();
          for (let activeUrl of [...ref2.current].reverse()) {
            let urlConversationId2 = getUrlConversationId(activeUrl);
            if (
              urlConversationId2 &&
              urlConversationId2 !== urlConversationId &&
              !set.has(urlConversationId2)
            ) {
              if (set.size < 3) {
                set.add(urlConversationId2);
              } else {
                ref2.current.delete(activeUrl);
                setReloadTriggers((prev) => omitByConversationId(prev, urlConversationId2));
                setFocusRequests((prev) => omitByConversationId(prev, urlConversationId2));
                ref.current = omitByConversationId(ref.current, urlConversationId2);
                setIframeSrcs(ref.current);
              }
            }
          }
        }
        setPlaceholders((prev) => {
          prev =
            placeholder !== null && urlConversationId !== undefined
              ? pruneNullPlaceholders(prev, urlConversationId, ref2.current)
              : prev;
          return prev[iframeUrl] === placeholder
            ? prev
            : {
                ...prev,
                [iframeUrl]: placeholder,
              };
        });
      }, []),
      warmPlaceholder = React.useCallback((iframeUrl) => {
        var urlConversationId = getUrlConversationId(iframeUrl);
        setPlaceholders((prev) => {
          prev = pruneNullPlaceholders(prev, urlConversationId, ref2.current);
          return iframeUrl in prev
            ? prev
            : {
                ...prev,
                [iframeUrl]: null,
              };
        });
      }, []),
      cleanupConversationSidecarIframes = React.useCallback((conversationId) => {
        for (let iframeUrl of ref2.current) {
          if (getUrlConversationId(iframeUrl) === conversationId) ref2.current.delete(iframeUrl);
        }
        setPlaceholders((prev) => omitByConversationId(prev, conversationId));
        setReloadTriggers((prev) => omitByConversationId(prev, conversationId));
        setFocusRequests((prev) => omitByConversationId(prev, conversationId));
        ref.current = omitByConversationId(ref.current, conversationId);
        setIframeSrcs(ref.current);
      }, []),
      pruneStalePlaceholders = React.useCallback((validPrefixes) => {
        for (let iframeUrl of ref2.current) {
          if (!validPrefixes.some((item) => iframeUrl.startsWith(item)))
            ref2.current.delete(iframeUrl);
        }
        setPlaceholders((prev) => pruneKeysByPrefix(prev, validPrefixes));
        setReloadTriggers((prev) => pruneKeysByPrefix(prev, validPrefixes));
        setFocusRequests((prev) => pruneKeysByPrefix(prev, validPrefixes));
        ref.current = pruneKeysByPrefix(ref.current, validPrefixes);
        setIframeSrcs(ref.current);
        setUrlSyncEntries((prev) => pruneKeysByPrefix(prev, validPrefixes));
      }, []),
      setUrlSyncEntry = React.useCallback((iframeUrl, entry) => {
        setUrlSyncEntries((prev) => {
          if (!entry) {
            if (!(iframeUrl in prev)) return prev;
            let { [iframeUrl]: removed, ...rest } = prev;
            return rest;
          }
          var existing = prev[iframeUrl];
          return existing &&
            existing.subpath === entry.subpath &&
            existing.onSubpathChange === entry.onSubpathChange &&
            existing.onHistoryStep === entry.onHistoryStep
            ? prev
            : {
                ...prev,
                [iframeUrl]: entry,
              };
        });
      }, []),
      reloadIframe = React.useCallback((iframeUrl) => {
        setReloadTriggers((prev) => ({
          ...prev,
          [iframeUrl]: (prev[iframeUrl] || 0) + 1,
        }));
      }, []),
      requestIframeFocus = React.useCallback((iframeUrl) => {
        setFocusRequests((prev) => ({
          ...prev,
          [iframeUrl]: (prev[iframeUrl] || 0) + 1,
        }));
      }, []),
      setIframeSrc = React.useCallback((iframeUrl, src) => {
        var current = ref.current;
        if ((current[iframeUrl] ?? iframeUrl) !== src) {
          current = {
            ...current,
          };
          if (src === iframeUrl) {
            delete current[iframeUrl];
          } else {
            current[iframeUrl] = src;
          }
          ref.current = current;
          setIframeSrcs(current);
        }
      }, []),
      navigateIframe = React.useCallback(
        (iframeUrl, src) => {
          if (ref2.current.has(iframeUrl) && (ref.current[iframeUrl] ?? iframeUrl) === src) {
            reloadIframe(iframeUrl);
          } else {
            setIframeSrc(iframeUrl, src);
          }
        },
        [reloadIframe, setIframeSrc]
      ),
      value = React.useMemo(
        () => ({
          registerPlaceholder: registerPlaceholder,
          warmPlaceholder: warmPlaceholder,
          cleanupConversationSidecarIframes: cleanupConversationSidecarIframes,
          pruneStalePlaceholders: pruneStalePlaceholders,
          reloadIframe: reloadIframe,
          requestIframeFocus: requestIframeFocus,
          setIframeSrc: setIframeSrc,
          navigateIframe: navigateIframe,
          setUrlSyncEntry: setUrlSyncEntry,
        }),
        [
          registerPlaceholder,
          warmPlaceholder,
          cleanupConversationSidecarIframes,
          pruneStalePlaceholders,
          reloadIframe,
          requestIframeFocus,
          setIframeSrc,
          navigateIframe,
          setUrlSyncEntry,
        ]
      ),
      value2 = React.useMemo(
        () => ({
          ...value,
          placeholders: placeholders,
          reloadTriggers: reloadTriggers,
          focusRequests: focusRequests,
          iframeSrcs: iframeSrcs,
          urlSyncEntries: urlSyncEntries,
        }),
        [value, placeholders, reloadTriggers, focusRequests, iframeSrcs, urlSyncEntries]
      );
    return (
      <SidecarIframeActionsContext.Provider value={value}>
        <SidecarIframeStateContext.Provider value={value2}>
          {children}
        </SidecarIframeStateContext.Provider>
      </SidecarIframeActionsContext.Provider>
    );
  };
  useConversationActions = (cascadeId) => {
    var { onPostArchive: onPostArchive } = {},
      recordError = useRecordError(),
      { cleanupConversationSidecarIframes: cleanupConversationSidecarIframes } =
        React.useContext(SidecarIframeStateContext),
      {
        updateConversationAnnotations: updateConversationAnnotations,
        deleteCascadeTrajectory: deleteCascadeTrajectory,
        forceStopCascadeTree: forceStopCascadeTree,
        createTrajectoryShare: createTrajectoryShare,
      } = useAgentServiceContext(),
      getActiveCascadeId = useGetActiveCascadeId(),
      navigateHome = useNavigateHome(),
      showNotification = useShowNotification(),
      pushTrajectorySummariesUpdate = usePushTrajectorySummariesUpdate(),
      dispatch = useDispatch(),
      { logEvent: logEvent } = useLogEvent(),
      ensureProjectUnarchived = useEnsureProjectUnarchived(),
      updateConversationAnnotations2 = useUpdateConversationAnnotations(),
      pinConversation = usePinConversation(),
      archiveConversations = useArchiveConversations(),
      isSplitViewEnabled = useIsSplitViewEnabled(),
      store = useStore(),
      isArchiveSupported = useFeatureManager(),
      isSidebarRedesignEnabled = useIsSidebarRedesignEnabled();
    isArchiveSupported = isArchiveSupported?.get("conversationArchiving")?.enabled ?? true;
    var evictConversation = React.useCallback(() => {
        dispatch(conversationEvicted(cascadeId));
      }, [cascadeId, dispatch]),
      cleanupConversationState = React.useCallback(() => {
        var summariesState = store.getState();
        for (let scope of [
          cascadeId,
          ...selectDescendantTrajectoryIds(summariesState, cascadeId),
        ]) {
          clearInputDraftAndScope(dispatch, {
            scope: scope,
            markDeleted: true,
          });
          cleanupSideQuestions({
            parentCascadeId: scope,
            state: summariesState.sideQuestion?.states[scope],
            ephemeralForks: summariesState.ephemeralFork?.forks,
            explicitForkCascadeId:
              (summariesState.trajectorySummaries?.summaries ??
                initialTrajectorySummariesState.summaries)[scope]?.annotations
                ?.sideQuestionCascadeIds ?? [],
            summariesState: summariesState,
            dispatch: dispatch,
            recordError: recordError,
          });
        }
      }, [cascadeId, dispatch, store, recordError]),
      [showDeleteModal, setShowDeleteModal] = React.useState(false),
      [showLoadingSpinner, setShowLoadingSpinner] = React.useState(false),
      [showShareModal, setShowShareModal] = React.useState(false),
      [shareUrl, setShareUrl] = React.useState(""),
      handleCloseShareModal = React.useCallback(() => {
        setShowShareModal(false);
        setShareUrl("");
      }, []),
      updateAnnotations = React.useCallback(
        (annotations, action) => {
          if (annotations.archived !== true) {
            ensureProjectUnarchived(cascadeId);
          }
          updateConversationAnnotations2({
            cascadeId: cascadeId,
            annotations: annotations,
            onError: {
              action: action,
            },
          });
        },
        [cascadeId, ensureProjectUnarchived, updateConversationAnnotations2]
      ),
      handleArchive = React.useCallback(
        (event) => {
          event?.stopPropagation();
          archiveConversations([cascadeId], {
            ...getArchiveSidebarHint(isSidebarRedesignEnabled),
            tag: `archive-conversation-${cascadeId}`,
            title: "Conversation Archived",
            isMarkdown: true,
          });
          onPostArchive?.();
        },
        [cascadeId, archiveConversations, onPostArchive, isSidebarRedesignEnabled]
      ),
      handleRestore = React.useCallback(
        (event) => {
          event?.stopPropagation();
          updateAnnotations(
            {
              archived: false,
            },
            "restore"
          );
          showNotification({
            title: "Conversation Unarchived",
            tag: `restore-conversation-${cascadeId}`,
          });
        },
        [cascadeId, updateAnnotations, showNotification]
      ),
      handleMarkAsRead = React.useCallback(
        (event) => {
          event?.stopPropagation();
          dispatch(
            asyncThunk2({
              cascadeId: cascadeId,
              agentService: {
                updateConversationAnnotations: updateConversationAnnotations,
              },
            })
          );
        },
        [cascadeId, dispatch, updateConversationAnnotations]
      ),
      handleMarkAsUnread = React.useCallback(
        (event) => {
          event?.stopPropagation();
          updateAnnotations(
            {
              markedAsUnread: true,
            },
            "mark-as-unread"
          );
        },
        [updateAnnotations]
      ),
      handlePin = React.useCallback(
        (removedFromGroup) => {
          removedFromGroup?.stopPropagation();
          ({ removedFromGroup: removedFromGroup } = pinConversation(cascadeId));
          logEvent(analyticsEvents.CONVERSATION_PIN, {
            extra: {
              removed_from_group: String(removedFromGroup),
            },
          });
        },
        [pinConversation, cascadeId, logEvent]
      ),
      handleUnpin = React.useCallback(
        (event) => {
          event?.stopPropagation();
          logEvent(analyticsEvents.CONVERSATION_UNPIN);
          updateAnnotations(
            {
              pinned: false,
            },
            "unpin"
          );
        },
        [updateAnnotations, logEvent]
      ),
      handleRename = React.useCallback(
        async (title) => {
          let result = await updateConversationAnnotations2({
            cascadeId: cascadeId,
            annotations: {
              title: title,
            },
            onError: {
              reportedByCaller: true,
            },
          });
          if (!result.ok) {
            recordError(uiErrorIds.CONVERSATION_RENAME_FAILED, result.error);
            showNotification({
              title: "Failed to rename conversation",
              tag: "rename-conversation-error",
            });
            throw result.error;
          }
        },
        [cascadeId, updateConversationAnnotations2, showNotification, recordError]
      ),
      handleDelete = React.useCallback(async () => {
        try {
          setShowLoadingSpinner(true);
          cleanupConversationSidecarIframes(cascadeId);
          getFollowUpQueueManager(store).cancel(cascadeId);
          cleanupConversationState();
          pushTrajectorySummariesUpdate({
            type: "delete",
            cascadeId: cascadeId,
          });
          dispatch(
            cleanupDeletedConversation({
              cascadeId: cascadeId,
            })
          );
          await deleteCascadeTrajectory(cascadeId);
          evictConversation();
          if (isSplitViewEnabled) {
            dispatch(closePane(cascadeId));
          }
          setShowDeleteModal(false);
          if (cascadeId === getActiveCascadeId()) {
            navigateHome();
          }
        } catch (error) {
          undefined;
          recordError(uiErrorIds.CONVERSATION_DELETE_FAILED, error);
          showNotification({
            title: "Failed to delete conversation",
            tag: "delete-conversation-error",
          });
        } finally {
          setShowLoadingSpinner(false);
        }
      }, [
        cascadeId,
        getActiveCascadeId,
        navigateHome,
        showNotification,
        recordError,
        deleteCascadeTrajectory,
        cleanupConversationState,
        evictConversation,
        isSplitViewEnabled,
        pushTrajectorySummariesUpdate,
        dispatch,
        store,
        cleanupConversationSidecarIframes,
      ]),
      handleCloseDeleteModal = React.useCallback(() => {
        setShowDeleteModal(false);
        setShowLoadingSpinner(false);
      }, []),
      handleShare = React.useCallback((event) => {
        event?.stopPropagation();
        setShowShareModal(true);
      }, []),
      onShare = React.useCallback(async () => {
        let trajectoryShare = await createTrajectoryShare(cascadeId),
          shareLink = `http://jetski/s?path=${encodeURIComponent(trajectoryShare.url)}`;
        setShareUrl(shareLink);
        return shareLink;
      }, [cascadeId, createTrajectoryShare]),
      isPinned = useIsConversationPinned(cascadeId),
      handleStop = React.useCallback(
        async (event) => {
          event?.stopPropagation();
          getFollowUpQueueManager(store).cancel(cascadeId);
          try {
            await forceStopCascadeTree({
              conversationId: cascadeId,
            });
          } catch (error) {
            undefined;
            recordError(uiErrorIds.CONVERSATION_STOP_FAILED, error);
            showNotification({
              title: "Failed to stop conversation",
              tag: "stop-conversation-error",
            });
          }
        },
        [cascadeId, store, forceStopCascadeTree, showNotification, recordError]
      );
    return {
      handleArchive: handleArchive,
      handleRestore: handleRestore,
      handleMarkAsRead: handleMarkAsRead,
      handleMarkAsUnread: handleMarkAsUnread,
      handlePin: handlePin,
      handleUnpin: handleUnpin,
      isPinned: isPinned,
      handleRename: handleRename,
      handleDelete: handleDelete,
      showDeleteModal: showDeleteModal,
      setShowDeleteModal: setShowDeleteModal,
      showLoadingSpinner: showLoadingSpinner,
      handleCloseDeleteModal: handleCloseDeleteModal,
      isArchiveSupported: isArchiveSupported,
      handleStop: handleStop,
      handleShare: handleShare,
      showShareModal: showShareModal,
      shareUrl: shareUrl,
      handleCloseShareModal: handleCloseShareModal,
      onShare: onShare,
    };
  };
  useCreateOptimisticConversation = () => {
    var dispatch = useDispatch(),
      store = useStore(),
      pushTrajectorySummariesUpdate = usePushTrajectorySummariesUpdate(),
      registerStartingConversation = useRegisterStartingConversation(),
      markStartingConvoSendingInitial = useMarkStartingConvoSendingInitial(),
      failStartingConversation = useFailStartingConversation(),
      unregisterStartingConversation = useUnregisterStartingConversation(),
      leaveConversation = useLeaveConversation(),
      showNotification = useShowNotification(),
      projectManagementService = useProjectManagementService(),
      projectTerminology = useProjectTerminology();
    return {
      createOptimisticConversation: React.useCallback(
        (projectId2) => {
          var cascadeId = projectId2.cascadeId,
            projectId = projectId2.projectId,
            items = projectId2.items,
            isBattle = projectId2.isBattle,
            background = projectId2.background,
            newEnvironmentId = projectId2.newEnvironmentId,
            pendingEnvType = projectId2.pendingEnvType,
            pendingProjectId = projectId2.pendingProjectId,
            A = projectId2.openConversationOptimistically,
            onCancel = projectId2.onCancel,
            registration = registerStartingConversation({
              startingConversation: {
                conversationId: cascadeId,
                projectId: projectId,
              },
              sendMessageArgs: {
                cascadeId: cascadeId,
                items: items,
                media: projectId2.media,
                clientMessageId: projectId2.clientMessageId,
                artifactComments: projectId2.artifactComments,
                fileDiffComments: projectId2.fileDiffComments,
                fileComments: projectId2.fileComments,
              },
            }),
            isSettled = false,
            unsubscribe = onCancel
              ? store.subscribe(() => {
                  if (!(isSettled || selectIsConversationCreating(store.getState(), cascadeId))) {
                    isSettled = true;
                    unsubscribe();
                    onCancel();
                  }
                })
              : () => {};
          if (pendingEnvType) {
            dispatch(
              markEnvCreating({
                cascadeId: cascadeId,
                envType: pendingEnvType,
              })
            );
          }
          if (!isBattle) {
            if (pendingProjectId) {
              projectManagementService.addPlaceholderProject(
                create(ProjectSchema, {
                  id: pendingProjectId,
                  name: `Creating ${projectTerminology.lowercase}\u2026`,
                  isWorkspaceOnly: true,
                })
              );
            }
            if (!background) {
              A?.(cascadeId, projectId);
            }
            projectId2 = projectManagementService.projectListStateProvider.getState();
            projectId2 = projectId && projectId2?.projectIds?.includes(projectId);
            A = (projectId2 = pendingProjectId ?? (projectId2 ? projectId : undefined))
              ? projectManagementService.getProjectStateProvider(projectId2).getState()?.project
                  .backendType
              : undefined;
            var H = projectId2 ?? (!pendingEnvType && projectId ? projectId : undefined);
            H = H
              ? store.getState().newConvoResourceSelector?.selectedEnvironmentByProject?.[H]
              : undefined;
            let cloudEnabled = projectManagementService?.cloudEnabledProvider
              ? projectManagementService.cloudEnabledProvider.getState()
              : true;
            H = isCloudBackend(A, H, cloudEnabled);
            pushTrajectorySummariesUpdate({
              type: "create",
              cascadeId: cascadeId,
              workspaceUris: [],
              createdAt: new Date(),
              initialText: formatSingleLinePreview(serializeTextOrScopeItems(items)),
              projectId: projectId2,
              envId: newEnvironmentId,
              cloud: H || A === 2 || A === 3,
            });
          }
          return {
            cascadeId: cascadeId,
            markStarted: () => {
              isSettled = true;
              unsubscribe();
              markStartingConvoSendingInitial({
                conversationId: cascadeId,
              });
            },
            markInitialMessageSent: () => {
              isSettled = true;
              unsubscribe();
              unregisterStartingConversation({
                conversationId: cascadeId,
              });
            },
            rollback: (message) => {
              isSettled = true;
              unsubscribe();
              registration.dispose();
              if (pendingEnvType) {
                dispatch(
                  markEnvCreated({
                    cascadeId: cascadeId,
                  })
                );
              }
              if (pendingProjectId) {
                projectManagementService.removePlaceholderProject(pendingProjectId);
              }
              pushTrajectorySummariesUpdate({
                type: "delete",
                cascadeId: cascadeId,
              });
              failStartingConversation({
                conversationId: cascadeId,
              });
              unregisterStartingConversation({
                conversationId: cascadeId,
              });
              if (!(isBattle || background)) {
                leaveConversation(
                  pendingEnvType === "workspace"
                    ? {
                        clearProject: true,
                      }
                    : {
                        project: projectId,
                      }
                );
              }
              if (message !== undefined) {
                showNotification({
                  message: message,
                  title: "Failed to start conversation",
                  tag: "start-conversation-error",
                });
              }
            },
          };
        },
        [
          pushTrajectorySummariesUpdate,
          registerStartingConversation,
          markStartingConvoSendingInitial,
          failStartingConversation,
          unregisterStartingConversation,
          leaveConversation,
          showNotification,
          projectManagementService,
          dispatch,
          store,
          projectTerminology,
        ]
      ),
    };
  };
  useMigrateNewConversationState = () => {
    var dispatch = useDispatch(),
      context = React.useContext(TerminalStoreContext);
    return React.useCallback(
      (projectId, cascadeId) => {
        dispatch(
          migratePane({
            projectId: projectId,
            cascadeId: cascadeId,
          })
        );
        context?.migrateViewActiveTerminalId(
          getPanelScopeKey({
            kind: "newConversation",
            projectId: projectId,
          }),
          getPanelScopeKey({
            kind: "cascadeId",
            cascadeId: cascadeId,
          })
        );
        if (
          (projectId = getPanelScopeKey2({
            kind: "newConversation",
            projectId: projectId,
          }))
        ) {
          dispatch(
            migrateDraftComments({
              fromScope: projectId,
              toScope: cascadeId,
            })
          );
        }
      },
      [dispatch, context]
    );
  };
  currentEditorState = undefined;
  editorStateListeners = new Set();
  waitForReadyProviderState = (provider, signal) => {
    var getReadyState = () => {
      var state = provider.getState();
      return state && !state.isPlaceholder ? state : undefined;
    };
    return new Promise((resolve, reject) => {
      if (signal?.aborted) reject(toAbortError(signal));
      else {
        var initialState = getReadyState();
        if (initialState) resolve(initialState);
        else {
          var onAbort = () => {
              subscription.dispose();
              reject(toAbortError(signal));
            },
            subscription = provider.onDidChange(() => {
              var readyState = getReadyState();
              if (readyState) {
                signal?.removeEventListener("abort", onAbort);
                subscription.dispose();
                resolve(readyState);
              }
            });
          signal?.addEventListener("abort", onAbort, {
            once: true,
          });
        }
      }
    });
  };
  EMPTY_SIDECAR_VIEWS = [];
  SPLIT_DIRECTION_MAP = {
    right: "right",
    left: "left",
    down: "bottom",
    up: "top",
    horizontal: "horizontal",
    vertical: "vertical",
  };
  useOpenAuxPanelTab = (targetPanelScope) => {
    var dispatch = useDispatch(),
      leaveConversation = useLeaveConversation(),
      setTabSearchParam = useSetTabSearchParam(),
      getPanelScope = useGetPanelScope(),
      getEffectiveProjectId = useGetEffectiveProjectId(),
      isAuxPaneRedesignEnabled = useIsAuxPaneRedesignEnabled();
    return React.useCallback(
      (content) => {
        var panelScope2 = getPanelScope(),
          panelScope = targetPanelScope ?? panelScope2,
          projectId = panelScope ? undefined : getEffectiveProjectId(),
          tabId = getLegacySidePanelTabId(content);
        panelScope =
          panelScope ??
          (projectId
            ? {
                kind: "newConversation",
                projectId: projectId,
              }
            : {
                kind: "home",
              });
        dispatchAuxPaneContent(dispatch, isAuxPaneRedesignEnabled, {
          panelScope: panelScope,
          content: content,
          tabId: tabId,
        });
        dispatch(
          setSidePanelOpen({
            panelScope: panelScope,
            isOpen: true,
          })
        );
        if (targetPanelScope) {
          if (isSamePanelScope(targetPanelScope, panelScope2)) {
            setTabSearchParam(tabId);
          }
        } else {
          if (panelScope2) {
            setTabSearchParam(tabId);
          } else {
            leaveConversation({
              tab: tabId,
              project: projectId,
            });
          }
        }
      },
      [
        dispatch,
        leaveConversation,
        setTabSearchParam,
        targetPanelScope,
        getPanelScope,
        getEffectiveProjectId,
        isAuxPaneRedesignEnabled,
      ]
    );
  };
  useOpenSidecarTab = (panelScope) => {
    var openAuxPanelTab = useOpenAuxPanelTab(panelScope);
    return React.useCallback(
      (c, d) => {
        openAuxPanelTab(createSidecarViewContent(c, d));
      },
      [openAuxPanelTab]
    );
  };
  SIDECAR_PROTOCOL_REGEX = /^sidecar:\/\//i;
  MCP_APP_HOST_INFO = {
    name: "Antigravity",
    version: "1.0.0",
  };
  McpAppResourceView = (props) => {
    var { getMcpAppResource: getMcpAppResource } = useAgentServiceContext();
    return getMcpAppResource && props.resourceUri ? <McpAppResourceFrame {...props} /> : null;
  };
  McpAppResourceFrame = ({
    serverName: serverName,
    resourceUri: resourceUri,
    argumentsJson = "",
    callToolResultJson = "",
    title: title,
    surface: surface,
    cascadeId: cascadeId,
    modelContext: modelContext,
    readResource: readResource,
    writeResource: writeResource,
    onLoadError: onLoadError,
  }) => {
    var { getMcpAppResource: getMcpAppResource } = useAgentServiceContext(),
      {
        hostCapabilities: hostCapabilities,
        hostContextExtensions: hostContextExtensions,
        register: register,
      } = useMcpAppHostBridge({
        serverName: serverName,
        resourceUri: resourceUri,
        surface: surface,
        cascadeId: cascadeId,
        modelContext: modelContext,
        readResource: readResource,
        writeResource: writeResource,
      });
    readResource = useSelector(selectColorTheme);
    var frameMounter = useFeatureManager().get("mcpAppFrameMounter"),
      [mountFailed, setMountFailed] = React.useState(false),
      shouldUseFrameMounter = !!frameMounter && !mountFailed,
      ref = React.useRef(null),
      ref2 = React.useRef(null),
      [resourceState, setResourceState] = React.useState({
        status: "loading",
      }),
      [sizingState, setSizingState] = React.useState({
        kind: "pending",
      }),
      current = surface === "inline" ? "inline" : "pane",
      fillsContainer = current === "pane",
      sizingPending = !fillsContainer && sizingState.kind === "pending",
      scrollable =
        fillsContainer ||
        sizingState.kind === "fallback" ||
        (sizingState.kind === "reported" && sizingState.height > 800),
      height =
        sizingState.kind === "reported"
          ? Math.min(sizingState.height, 800)
          : sizingState.kind === "fallback"
            ? 150
            : 0,
      logMcpAppEvent = useLogMcpAppEvent(),
      recordError = useRecordError(),
      ref3 = React.useRef({
        logMcpAppEvent: logMcpAppEvent,
        recordError: recordError,
        target: {
          serverName: serverName,
          surface: surface,
          conversationId: cascadeId,
        },
        onLoadError: onLoadError,
      });
    React.useEffect(() => {
      ref3.current = {
        logMcpAppEvent: logMcpAppEvent,
        recordError: recordError,
        target: {
          serverName: serverName,
          surface: surface,
          conversationId: cascadeId,
        },
        onLoadError: onLoadError,
      };
    });
    modelContext = React.useCallback(
      (current) => {
        ref.current = current;
        if (!shouldUseFrameMounter)
          if (current) {
            var element = document.createElement("iframe");
            configureMcpAppIframe(element);
            current.appendChild(element);
            ref2.current = element;
          } else {
            ref2.current?.remove();
            ref2.current = null;
          }
      },
      [shouldUseFrameMounter]
    );
    var ref4 = React.useRef({
      title: title,
      height: height,
      fillsContainer: fillsContainer,
      sizingPending: sizingPending,
      scrollable: scrollable,
    });
    React.useLayoutEffect(() => {
      ref4.current = {
        title: title,
        height: height,
        fillsContainer: fillsContainer,
        sizingPending: sizingPending,
        scrollable: scrollable,
      };
      var iframeElement = ref2.current;
      if (iframeElement) {
        applyMcpAppIframeLayout(iframeElement, ref4.current);
      }
    }, [
      title,
      height,
      fillsContainer,
      sizingPending,
      scrollable,
      resourceState.status,
      shouldUseFrameMounter,
    ]);
    var current2 =
        readResource?.type === "light" || readResource?.type === "hcLight" ? "light" : "dark",
      current3 = React.useMemo(
        () => (argumentsJson ? (parseJsonObject(argumentsJson) ?? {}) : {}),
        [argumentsJson]
      ),
      current4 = React.useMemo(() => {
        if (callToolResultJson)
          try {
            return JSON.parse(callToolResultJson);
          } catch {}
      }, [callToolResultJson]),
      ref5 = React.useRef(current2),
      ref6 = React.useRef(current),
      ref7 = React.useRef(current3),
      ref8 = React.useRef(current4);
    React.useEffect(() => {
      ref5.current = current2;
      ref6.current = current;
      ref7.current = current3;
      ref8.current = current4;
    });
    var ref9 = React.useRef(null),
      initializedRef = React.useRef(false);
    React.useEffect(() => {
      if (getMcpAppResource && resourceUri) {
        var cancelled = false;
        setResourceState({
          status: "loading",
        });
        setSizingState({
          kind: "pending",
        });
        getMcpAppResource(serverName, resourceUri).then(
          ({ html: html, metaJson: metaJson }) => {
            if (!cancelled) {
              a: if (metaJson) {
                try {
                  var csp = JSON.parse(metaJson);
                } catch {
                  metaJson = {
                    csp: EMPTY_MCP_APP_CSP,
                    allow: "",
                  };
                  break a;
                }
                var allow = asPlainObject2(asPlainObject2(csp)?.ui);
                csp = asPlainObject2(allow?.csp);
                metaJson = allow?.prefersBorder;
                csp = {
                  connectDomains: sanitizeCspDomains(csp?.connectDomains),
                  resourceDomains: sanitizeCspDomains(csp?.resourceDomains),
                  frameDomains: sanitizeCspDomains(csp?.frameDomains),
                  baseUriDomains: sanitizeCspDomains(csp?.baseUriDomains),
                };
                if ((allow = asPlainObject2(allow?.permissions))) {
                  var permissions = [];
                  if (allow.camera) {
                    permissions.push("camera");
                  }
                  if (allow.microphone) {
                    permissions.push("microphone");
                  }
                  if (allow.geolocation) {
                    permissions.push("geolocation");
                  }
                  if (allow.clipboardWrite) {
                    permissions.push("clipboard-write");
                  }
                  allow = permissions.join("; ");
                } else allow = "";
                metaJson = {
                  csp: csp,
                  allow: allow,
                  prefersBorder: typeof metaJson === "boolean" ? metaJson : undefined,
                };
              } else
                metaJson = {
                  csp: EMPTY_MCP_APP_CSP,
                  allow: "",
                };
              html =
                `<!DOCTYPE html><html><head><meta http-equiv="Content-Security-Policy" content="${buildMcpAppCspPolicy(metaJson.csp)}">` +
                html;
              setResourceState({
                status: "ready",
                document: html,
                allow: metaJson.allow,
                prefersBorder: metaJson.prefersBorder,
              });
            }
          },
          (error) => {
            if (!cancelled) {
              var reporter = ref3.current;
              reporter.logMcpAppEvent("mcp_app_load_failed", reporter.target, "resource_fetch");
              reporter.recordError(uiErrorIds.MCP_APP_RESOURCE_FETCH_FAILED, error);
              setResourceState({
                status: "error",
                message: error instanceof Error ? error.message : String(error),
              });
              reporter.onLoadError?.();
            }
          }
        );
        return () => {
          cancelled = true;
        };
      }
    }, [getMcpAppResource, serverName, resourceUri]);
    var documentHtml = resourceState.status === "ready" ? resourceState.document : "",
      allow = resourceState.status === "ready" ? resourceState.allow : "";
    React.useEffect(() => {
      var container = ref.current,
        domIframe = shouldUseFrameMounter ? null : ref2.current,
        contentWindow = domIframe?.contentWindow;
      if (container && documentHtml && (shouldUseFrameMounter || contentWindow)) {
        var current = new AppBridge(hostCapabilities, {
          hostContext: buildMcpAppHostContext(
            ref5.current,
            container,
            ref6.current,
            hostContextExtensions
          ),
        });
        ref9.current = current;
        initializedRef.current = false;
        var fallbackTimer;
        current.addEventListener("initialized", () => {
          initializedRef.current = true;
          current.sendToolInput({
            arguments: ref7.current,
          });
          if (ref8.current) {
            current.sendToolResult(ref8.current);
          }
          if (ref6.current === "inline" && fallbackTimer === undefined) {
            fallbackTimer = setTimeout(() => {
              fallbackTimer = undefined;
              setSizingState((prev) =>
                prev.kind === "pending"
                  ? {
                      kind: "fallback",
                    }
                  : prev
              );
            }, 100);
          }
        });
        current.addEventListener("sizechange", ({ height: height }) => {
          if (ref6.current === "inline" && typeof height === "number" && height > 0) {
            if (fallbackTimer !== undefined) {
              clearTimeout(fallbackTimer);
              fallbackTimer = undefined;
            }
            setSizingState({
              kind: "reported",
              height: Math.ceil(height),
            });
          }
        });
        register(current);
        var disposed = false,
          mountedFrame;
        if (domIframe && contentWindow)
          current.connect(new PostMessageTransport(contentWindow, contentWindow)).then(() => {
            if (!disposed) {
              domIframe.allow = allow;
              setIframeSrcdocWithIntent(domIframe, 2, documentHtml);
            }
          });
        else if (frameMounter) {
          let mcpAppFrameTransport = new McpAppFrameTransport(() => mountedFrame?.iframe ?? null),
            onError = (mountError) => {
              if (!disposed) {
                disposed = true;
                var reporter = ref3.current;
                reporter.logMcpAppEvent("mcp_app_load_failed", reporter.target, "frame_mount");
                reporter.recordError(uiErrorIds.MCP_APP_FRAME_MOUNT_FAILED, mountError);
                setMountFailed(true);
              }
            };
          current.connect(mcpAppFrameTransport).then(() => {
            if (!disposed) {
              try {
                mountedFrame = frameMounter.mount({
                  document: documentHtml,
                  container: container,
                  allow: allow,
                  onError: onError,
                });
              } catch (error) {
                onError(error);
                return;
              }
              var iframe = mountedFrame.iframe,
                origin = mountedFrame.origin;
              configureMcpAppIframe(iframe);
              applyMcpAppIframeLayout(iframe, ref4.current);
              ref2.current = iframe;
              if (origin) {
                origin.then((origin) => {
                  if (!disposed && mcpAppFrameTransport.origin === undefined) {
                    mcpAppFrameTransport.origin = origin;
                    origin = mcpAppFrameTransport.early;
                    mcpAppFrameTransport.early = [];
                    for (let earlyMessage of origin) mcpAppFrameTransport.handle(earlyMessage);
                  }
                }, onError);
              } else {
                onError(Error("The app frame did not report its origin"));
              }
            }
          });
        }
        return () => {
          disposed = true;
          if (fallbackTimer !== undefined) {
            clearTimeout(fallbackTimer);
            fallbackTimer = undefined;
          }
          ref9.current = null;
          initializedRef.current = false;
          current.close();
          if (mountedFrame) {
            if (ref2.current === mountedFrame.iframe) {
              ref2.current = null;
            }
            mountedFrame.dispose();
          }
        };
      }
    }, [
      allow,
      documentHtml,
      hostCapabilities,
      hostContextExtensions,
      register,
      shouldUseFrameMounter,
      frameMounter,
    ]);
    React.useEffect(() => {
      if (initializedRef.current) {
        ref9.current?.sendToolInput({
          arguments: current3,
        });
      }
    }, [current3]);
    React.useEffect(() => {
      if (initializedRef.current && current4) {
        ref9.current?.sendToolResult(current4);
      }
    }, [current4]);
    React.useEffect(() => {
      var rafId = requestAnimationFrame(() => {
        var bridge = ref9.current,
          _hostContext = ref.current;
        if (bridge && _hostContext) {
          _hostContext = buildMcpAppHostContext(
            current2,
            _hostContext,
            current,
            hostContextExtensions
          );
          let params = {},
            hasChanges = false;
          for (let key of Object.keys(_hostContext)) {
            let nextValue = _hostContext[key];
            if (JSON.stringify(bridge._hostContext[key]) !== JSON.stringify(nextValue)) {
              Object.assign(params, {
                [key]: nextValue,
              });
              hasChanges = true;
            }
          }
          if (hasChanges) {
            bridge._hostContext = _hostContext;
            bridge.notification({
              method: "ui/notifications/host-context-changed",
              params: params,
            });
          }
        }
      });
      return () => {
        cancelAnimationFrame(rafId);
      };
    }, [current2, readResource, current, hostContextExtensions]);
    if (resourceState.status === "error")
      return (
        <div className="text-secondary-foreground" data-testid="mcp-app-view-error">
          {"Could not load the app view: "}
          {resourceState.message}
        </div>
      );
    readResource = [
      fillsContainer ? "h-full w-full" : "",
      sizingPending ? "overflow-hidden" : "",
      resourceState.status === "ready" && resourceState.prefersBorder && !sizingPending
        ? "rounded-md border border-border"
        : "",
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <div
        ref={modelContext}
        className={readResource || undefined}
        aria-busy={resourceState.status === "loading"}
      />
    );
  };
  McpAppInlineView = ({ mcpStep: mcpStep, cascadeId: cascadeId, onLoadError: onLoadError }) => {
    var serverName = mcpStep.serverName,
      id = mcpStep.toolCall?.id ?? "",
      name = mcpStep.toolCall?.name ?? "",
      modelContext = React.useMemo(
        () =>
          id && name
            ? {
                sourceKey: `mcp_app_inline__${id}`,
                serverName: serverName,
                toolName: name,
              }
            : undefined,
        [id, name, serverName]
      );
    return (
      <McpAppResourceView
        serverName={serverName}
        resourceUri={mcpStep.appView?.resourceUri ?? ""}
        argumentsJson={mcpStep.toolCall?.argumentsJson}
        callToolResultJson={mcpStep.appView?.callToolResultJson}
        title={`App view for ${name || "tool"}`}
        surface="inline"
        cascadeId={cascadeId}
        modelContext={modelContext}
        onLoadError={onLoadError}
      />
    );
  };
  hasMcpToolSupplementaryContent = (mcpTool, b, stepStatus) => {
    var toolCall = mcpTool.toolCall,
      isArgsEmpty = toolCall?.argumentsJson ? parseJsonObject(toolCall.argumentsJson) : null;
    isArgsEmpty = isArgsEmpty ? Object.keys(isArgsEmpty).length === 0 : true;
    var hasMedia = mcpTool.media.length > 0;
    return (
      (toolCall?.argumentsJson && !isArgsEmpty) ||
      !!b ||
      !!mcpTool.result?.value ||
      hasMedia ||
      stepStatus === cortexPb.CortexStepStatus.WAITING
    );
  };
  hasAuxPaneEntrypoint = (entrypoints) =>
    entrypoints.some((item) => item.type === cortexPb.McpAppEntrypointType.AUX_PANE);
  getAuxPaneEntrypointTitle = (entrypoints) =>
    entrypoints.find((item) => item.type === cortexPb.McpAppEntrypointType.AUX_PANE)?.title ||
    undefined;
  hasPaneOrGlobalEntrypoint = (entrypoints) =>
    entrypoints.some(
      (item) =>
        item.type === cortexPb.McpAppEntrypointType.AUX_PANE ||
        item.type === cortexPb.McpAppEntrypointType.GLOBAL
    );
  LiveStepAutoOpenContext = React.createContext(undefined);
  OpenBrowserUrlErrorView = ({ error: error, url: url }) => {
    var { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      userErrorMessage = error.userErrorMessage;
    return (
      <div className="flex flex-col space-y-1">
        <div className="flex flex-row items-center justify-start gap-x-1">
          {error.isBenign ? (
            <SymbolIcon name="info" className="h-3 w-3 flex-none stroke-[1.5px]" />
          ) : (
            <SymbolIcon
              name="error"
              className="mt-0.5 h-4 w-4 flex-none fill-red-200 stroke-red-600"
            />
          )}
          <span className="overflow-hidden text-ellipsis">{userErrorMessage}</span>
        </div>
        <div className="flex flex-row justify-end gap-2">
          <button
            onClick={() => {
              openUrlInSystemBrowser(url);
            }}
            className="hover:bg-muted cursor-pointer rounded-sm bg-secondary px-1 py-px text-foreground transition-[background]"
            aria-label={`Open URL in system browser: ${url}`}
          >
            Open System Browser
          </button>
        </div>
      </div>
    );
  };
  OpenBrowserUrlDetails = ({ step: step }) => {
    var { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      pageMetadata = step.pageMetadata;
    return (
      <div className="flex flex-col space-y-1 px-2 py-1">
        {pageMetadata ? (
          <BrowserPagePill page={pageMetadata} />
        ) : (
          <button
            onClick={() => {
              openUrlInSystemBrowser(step.url);
            }}
            className="relative overflow-hidden text-left underline"
          >
            {step.url}
          </button>
        )}
      </div>
    );
  };
  useStepUsedAiCredits = (a) => {
    var {
      cascadeContext: {
        state: { agentStateProvider: agentStateProvider },
      },
    } = useCortexStepHandler();
    return useObservableSelector(
      agentStateProvider,
      {
        selector: hasStepConsumedAiCredits,
      },
      a
    );
  };
  AiCreditsUsedNotice = ({ stepIndex: stepIndex }) => {
    var { stepHandler: stepHandler } = useCortexStepHandler(),
      tooltipContent = useStepUsedAiCredits(stepIndex);
    stepIndex = React.useCallback(() => {
      stepHandler?.openSetting({
        settingId: "useAICredits",
      });
    }, [stepHandler]);
    if (!tooltipContent || stepHandler?.availableCredits === undefined) return null;
    tooltipContent = (
      <>
        {
          "AI Credits are used when you've exceeded your model quota. Keep track of your current AI Credits in the"
        }{" "}
        <button
          type="button"
          className="text-blue-400 cursor-pointer hover:opacity-80"
          onClick={stepIndex}
        >
          Models Tab
        </button>
        .
      </>
    );
    return (
      <InlineInfoNotice
        text="AI Credits Used to Generate Response"
        tooltipContent={tooltipContent}
        onClick={stepIndex}
      />
    );
  };
  ThinkingStatusLabel = ({ metadata: metadata, doneText: doneText, animate = true }) => {
    var [elapsedSeconds, setElapsedSeconds] = React.useState(-1),
      viewableAt = metadata?.viewableAt;
    useInterval(
      () => {
        if (viewableAt) {
          let viewableAtMs = Number(viewableAt.seconds) * 1e3 + (viewableAt.nanos ?? 0) / 1e6;
          setElapsedSeconds(Math.floor((Date.now() - viewableAtMs) / 1e3));
        } else setElapsedSeconds(-1);
      },
      doneText === undefined ? 1e3 : null
    );
    metadata = metadata?.sourceTrajectoryStepInfo;
    doneText = (
      <TransitionText
        text={
          doneText ??
          (elapsedSeconds >= 0 ? `Thinking for ${Math.max(1, elapsedSeconds)}s` : "Thinking")
        }
        persistKey={
          metadata ? `thinking:${metadata.trajectoryId}:${metadata.stepIndex}` : undefined
        }
      />
    );
    return (
      <StepTextTransitionProvider stepIndex={metadata?.stepIndex ?? -1} animate={animate}>
        {doneText}
      </StepTextTransitionProvider>
    );
  };
  ThinkingProcessSection = ({
    thinking: thinking,
    thinkingDuration: thinkingDuration,
    metadata: metadata,
    status: status,
    stepHasNonThinkingContent: stepHasNonThinkingContent,
  }) => {
    var {
        renderers: { markdown: markdown },
        verboseAgentChat: verboseAgentChat,
      } = useCortexStepHandler(),
      isVerbose = verboseAgentChat ?? false,
      isRunning = useCascadeRunStatus2() === cortexPb.CascadeRunStatus.RUNNING,
      active =
        (status === cortexPb.CortexStepStatus.RUNNING ||
          status === cortexPb.CortexStepStatus.GENERATING) &&
        isRunning &&
        !stepHasNonThinkingContent &&
        !thinkingDuration;
    status = useFeatureManager();
    var textTransitionsEnabled = useTextTransitionsEnabled();
    stepHasNonThinkingContent = status.get("conversationView")?.trajectorySteering;
    status = stepHasNonThinkingContent?.SteerButton;
    stepHasNonThinkingContent = stepHasNonThinkingContent?.SteerableThoughtEditor;
    if (!thinking) return null;
    if (!isVerbose)
      return active ? (
        <div className="flex w-full items-center gap-1.5 px-2 min-h-8 text-left rounded-lg text-muted-foreground tabular-nums select-none">
          <ShimmerText>
            <ThinkingStatusLabel metadata={metadata} />
          </ShimmerText>
        </div>
      ) : null;
    var label = thinkingDuration
      ? `Thought for ${Math.max(1, Number(thinkingDuration.seconds))}s`
      : "Thought Process";
    thinkingDuration = (content, running) => (
      <div className="cursor-edit group relative text-secondary-foreground pl-2">
        {React.createElement(
          markdown,
          {
            animate: running && active,
          },
          content
        )}
      </div>
    );
    return (
      <CollapsibleSection2
        trigger={(q) => (
          <ShimmerText active={active} className="text-muted-foreground">
            {active || textTransitionsEnabled ? (
              <ThinkingStatusLabel
                metadata={metadata}
                doneText={active ? undefined : label}
                animate={!q}
              />
            ) : (
              label
            )}
          </ShimmerText>
        )}
        isActive={active}
        dataTestId="thinking-collapsible-trigger"
        onToggle={() => {}}
        maxHeight={200}
        autoScroll
        smoothScroll={false}
      >
        {status &&
          React.createElement(status, {
            metadata: metadata,
            isRunning: isRunning,
          })}
        {stepHasNonThinkingContent
          ? React.createElement(
              stepHasNonThinkingContent,
              {
                metadata: metadata,
                thinking: thinking,
                isRunning: isRunning,
              },
              thinkingDuration
            )
          : thinkingDuration(thinking, isRunning)}
      </CollapsibleSection2>
    );
  };
  RecitationSourcesList = ({ recitations: recitations }) => {
    var { openUrlInSystemBrowser: openUrlInSystemBrowser } = useOpenUrlHandlers(),
      id = useStableUuid(),
      {
        customLinks: { docs: docs },
      } = useCortexStepHandler();
    return (
      <div className="flex flex-wrap items-center justify-start gap-1 pt-2">
        <div className="flex items-center gap-1">
          <span className="opacity-70">Sources</span>
          <SymbolIcon
            name="info"
            className="size-3.5 opacity-70 hover:opacity-100 cursor-pointer"
            data-tooltip-id={id}
            onClick={() => openUrlInSystemBrowser(docs)}
          />
          <CompactTooltipBaseUi id={id} content="Click to learn more about sources" />
        </div>
        {recitations.map((recitation, recitationIndex) => (
          <RecitationCitationPill
            key={recitationIndex}
            recitation={recitation}
            recitationIndex={recitationIndex}
          />
        ))}
      </div>
    );
  };
  ProgressUpdatesContext = React.createContext(false);
  ReadBrowserPageDetails = ({ step: step, status: status }) => {
    var [shouldShow, setShouldShow] = React.useState(false),
      pageMetadata = step.pageMetadata;
    step = step.webDocument?.chunks;
    step = (status = step?.length && status === cortexPb.CortexStepStatus.DONE)
      ? formatDocumentChunks(step)
      : "";
    return (
      <div className="flex flex-col space-y-1 px-2 py-1">
        {pageMetadata && <BrowserPagePill page={pageMetadata} />}
        {status && (
          <>
            <div
              className="flex cursor-pointer items-center"
              onClick={() => {
                setShouldShow(!shouldShow);
              }}
            >
              <SymbolIcon
                name="keyboard_arrow_down"
                className={joinClassNames(
                  "ml-[-0.2rem] mr-1 h-4 w-4 text-muted-foreground transition-transform duration-100",
                  shouldShow ? "rotate-180" : ""
                )}
              />
              <span className="select-none text-muted-foreground">Page contents</span>
            </div>
            <AnimatedCollapse shouldShow={shouldShow}>
              <div className="max-h-64 overflow-y-auto rounded-sm border border-border bg-card px-2 py-1">
                <pre className="whitespace-pre-wrap break-words font-mono text-secondary-foreground">
                  {step}
                </pre>
              </div>
            </AnimatedCollapse>
          </>
        )}
      </div>
    );
  };
  ExpandedTextDialog = ({ text: text, onClose: onClose }) => {
    var ref = React.useRef(null),
      container = usePortalContainer(),
      modalStackEntry = useModalStackEntry(true, onClose);
    return (
      <DialogRoot
        open
        onOpenChange={(isOpen, eventDetails) => {
          if (!(isOpen || interceptOverlayDismiss(eventDetails, modalStackEntry, ref.current))) {
            onClose();
          }
        }}
      >
        <DialogPortal container={container}>
          <div className="fixed inset-0 z-[5000] flex items-center justify-center bg-overlay-default">
            <DialogPopup
              ref={ref}
              className="surface-opaque relative max-h-[70vh] w-[80vw] max-w-[90vw] rounded-md bg-muted shadow-lg outline-none"
            >
              <div className="max-h-[70vh] overflow-auto p-4">
                <pre className="whitespace-pre-wrap break-words">{text}</pre>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="absolute -right-3 -top-3 rounded-full bg-background"
                onClick={(event) => {
                  event.stopPropagation();
                  onClose();
                }}
              >
                <SymbolIcon name="close" className="h-4 w-4" />
              </Button>
            </DialogPopup>
          </div>
        </DialogPortal>
      </DialogRoot>
    );
  };
  TextResourcePreviewCard = ({ text: text }) => {
    var [isExpanded, setIsExpanded] = React.useState(false),
      ref = React.useRef(null),
      [isOverflowing, setIsOverflowing] = React.useState(false);
    React.useEffect(() => {
      var checkOverflow = () => {
        if (ref.current) {
          setIsOverflowing(ref.current.scrollHeight > ref.current.clientHeight);
        }
      };
      checkOverflow();
      window.addEventListener("resize", checkOverflow);
      return () => {
        window.removeEventListener("resize", checkOverflow);
      };
    }, [text.text]);
    return (
      <>
        <div
          className="group relative cursor-pointer rounded-md border border-border bg-card"
          onClick={() => {
            setIsExpanded(true);
          }}
        >
          <div className="absolute inset-0 bg-foreground opacity-10" />
          <div ref={ref} className="relative max-h-[100px] overflow-hidden">
            <pre className="m-3 whitespace-pre-wrap break-words">{text.text}</pre>
            {isOverflowing && (
              <div className="bg-linear-to-t absolute bottom-0 left-0 right-0 flex h-16 items-end justify-center rounded-md from-card to-transparent pb-3">
                <div className="flex items-center text-sm text-primary transition-colors hover:opacity-90">
                  <span className="translate-y-1.5 text-lg">Show more</span>
                </div>
              </div>
            )}
          </div>
        </div>
        {isExpanded && (
          <ExpandedTextDialog
            text={text.text}
            onClose={() => {
              setIsExpanded(false);
            }}
          />
        )}
      </>
    );
  };
  ReadUrlRejectedNotice = ({ step: step }) =>
    step.userRejected ? (
      <span className="text-secondary-foreground truncate">Read URL rejected</span>
    ) : null;
  CommandOutputView = ({ step: step, className: className }) => {
    var outputTabs = React.useMemo(() => {
        var tabs = [],
          output = step.combinedOutput;
        if (output?.full || output?.truncated) {
          tabs.push({
            id: "output",
            label: "Output",
            content: output.full || output.truncated,
            numLinesAbove: output.numLinesAbove,
          });
        }
        output = step.stdoutOutput;
        if (output?.full || output?.truncated) {
          tabs.push({
            id: "stdout",
            label: "Logs",
            content: output.full || output.truncated,
            numLinesAbove: output.numLinesAbove,
          });
        }
        output = step.stderrOutput;
        if (output?.full || output?.truncated) {
          tabs.push({
            id: "stderr",
            label: "Errors",
            content: output.full || output.truncated,
            numLinesAbove: output.numLinesAbove,
          });
        }
        if (step.stdoutBuffer) {
          tabs.push({
            id: "deprecated-stdout",
            label: "Logs",
            content: step.stdoutBuffer,
            numLinesAbove: step.stdoutLinesAbove,
          });
        }
        if (step.stderrBuffer) {
          tabs.push({
            id: "deprecated-stderr",
            label: "Errors",
            content: step.stderrBuffer,
            numLinesAbove: step.stderrLinesAbove,
          });
        }
        return tabs;
      }, [step]),
      activeTab = outputTabs[0],
      [activeTabId, setActiveTabId] = React.useState(activeTab?.id || "");
    activeTab = outputTabs.find((item) => item.id === activeTabId) || activeTab;
    var { viewportRef: viewportRef, contentRef: contentRef } = useAutoScroll({
      contentChangeDetector: activeTab?.content,
    });
    return activeTab ? (
      <div className={className}>
        {outputTabs.length > 1 && (
          <div className="flex gap-[1ch] overflow-x-auto px-2 pt-1">
            {outputTabs.map((item) => (
              <button
                key={item.id}
                className={joinClassNames(
                  "py-1 font-sans font-medium focus:outline-hidden",
                  activeTabId === item.id ? "underline" : "text-muted-foreground hover:opacity-100"
                )}
                onClick={() => {
                  setActiveTabId(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        <pre
          ref={viewportRef}
          className="relative max-h-[200px] overflow-y-auto whitespace-pre-wrap break-all px-2 py-1 font-mono"
        >
          <div ref={contentRef}>
            {activeTab.numLinesAbove ? (
              <div className="font-mono text-muted-foreground">
                {activeTab.numLinesAbove} {activeTab.numLinesAbove === 1 ? "line" : "lines"}
                {" above hidden"}
              </div>
            ) : null}
            {activeTab.content}
          </div>
        </pre>
      </div>
    ) : null;
  };
  getStepStatusPrefix = (stepStatus, isRejected) => {
    if (isRejected) return "Rejected";
    if (stepStatus === cortexPb.CortexStepStatus.CANCELED) return "Canceled";
    if (stepStatus === cortexPb.CortexStepStatus.INTERRUPTED) return "Interrupted";
    if (stepStatus === cortexPb.CortexStepStatus.ERROR) return "Errored";
  };
  WebSearchDevResultsCta = ({ step: step }) => {
    var id = React.useId(),
      { devModeEnabled: devModeEnabled } = useCortexStepHandler();
    return devModeEnabled && step.webSearchUrl ? (
      <>
        <SymbolIcon
          name="info"
          data-tooltip-id={id}
          className="mt-0.5 h-4 w-4 flex-none text-muted-foreground hover:opacity-100"
        />
        <CompactTooltipBaseUi id={id} clickable>
          <div className="max-w-[80vw] space-y-2 p-2 sm:max-w-[400px]">
            <p>
              [Dev Mode] View full search results
              <a
                href={step.webSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="view full search results"
              >
                <SymbolIcon
                  name="open_in_new"
                  className="ml-1 inline-block h-3 w-3 cursor-pointer"
                />
              </a>
            </p>
          </div>
        </CompactTooltipBaseUi>
      </>
    ) : null;
  };
  DocumentAnswer = ({ webDocument: webDocument }) => {
    var id = React.useId(),
      { openUrlInAgyBrowser: openUrlInAgyBrowser } = useOpenUrlHandlers();
    return (
      <>
        <li className="flex w-full flex-row items-center justify-start gap-2">
          <button
            onClick={(event) => {
              event.preventDefault();
              openUrlInAgyBrowser(webDocument.url).catch((error) => console.error(error));
            }}
            data-tooltip-id={id}
          >
            <SymbolIcon name="link_2" className="inline-block h-3 w-3 cursor-pointer" />
          </button>
          <p className="text-nowrap inline-block max-w-[calc(100%-38px)] overflow-x-clip text-ellipsis text-secondary-foreground">
            {webDocument.title}
          </p>
        </li>
        <CompactTooltipBaseUi
          id={id}
          className="max-w-[80vw] space-y-1 whitespace-normal sm:max-w-[400px]"
        >
          <p className="mb-1">
            <b>{webDocument.title}</b>
          </p>
          <p className="break-all">{webDocument.url}</p>
          <p className="text-muted-foreground">{webDocument.summary}</p>
        </CompactTooltipBaseUi>
      </>
    );
  };
  ImageAnswer = ({ document: imageDocument }) => {
    var { openUrlInAgyBrowser: openUrlInAgyBrowser } = useOpenUrlHandlers(),
      url = imageDocument.url,
      hostname = React.useMemo(() => {
        if (!url) return null;
        try {
          return new URL(url).hostname;
        } catch (error) {
          console.warn("Failed to parse URL in ImageAnswer:", url, error);
          return null;
        }
      }, [url]),
      media = imageDocument.media;
    return media ? (
      <div className="w-full flex flex-col space-y-1">
        <img
          className="w-full aspect-square object-contain rounded-sm cursor-pointer"
          onClick={() => openUrlInAgyBrowser(imageDocument.url)}
          aria-label={`${imageDocument.title} (${media.uri})`}
          title={imageDocument.title}
          src={getInlineMediaDataUrl(media)}
        />
        <button
          title={imageDocument.title}
          onClick={() => url && openUrlInAgyBrowser(url)}
          className={joinClassNames(
            "w-full text-muted-foreground w-full truncate",
            url ? "cursor-pointer" : ""
          )}
        >
          {hostname || imageDocument.title}
        </button>
      </div>
    ) : null;
  };
  WebSearchResultsView = ({ step: step }) => {
    var { renderers: renderers } = useCortexStepHandler();
    renderers = renderers.markdown;
    var { documentAnswers: documentAnswers, imageAnswers: imageAnswers } = React.useMemo(() => {
      var documentAnswers = [],
        imageAnswers = [];
      step.webDocuments.forEach((webDocument) => {
        if (webDocument.image) {
          imageAnswers.push(webDocument);
        } else {
          documentAnswers.push(webDocument);
        }
      });
      return {
        documentAnswers: documentAnswers,
        imageAnswers: imageAnswers,
      };
    }, [step]);
    return (
      <div className="px-2 py-1">
        {documentAnswers.length > 0 && (
          <div>
            {imageAnswers.length > 0 && <p className="font-semibold">Document Answers</p>}
            <ul className="w-full list-inside list-none">
              {documentAnswers.map((webDocument) => (
                <DocumentAnswer key={webDocument.url} webDocument={webDocument} />
              ))}
            </ul>
          </div>
        )}
        {imageAnswers.length > 0 && (
          <div>
            {documentAnswers.length > 0 && <p className="font-semibold">Image Answers</p>}
            <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
              {imageAnswers.map((item) => (
                <ImageAnswer key={item.url} document={item} />
              ))}
            </ul>
          </div>
        )}
        {step.summary &&
          React.createElement(
            renderers,
            {
              className: "text-secondary-foreground",
              disableMath: true,
            },
            step.summary
          )}
      </div>
    );
  };
  formatVisibleWhitespace = (text) =>
    text
      .replace(/[ \t]+$/gm, (trailingWhitespace) =>
        trailingWhitespace
          .split("")
          .map((item) => (item === "\t" ? "\u2192" : "\u2423"))
          .join("")
      )
      .replace(/\n/g, "\u21b5\n");
  SendCommandInputView = ({
    step: step,
    status: status,
    sourceTrajectoryStepInfo: cascadeId,
    interactionError: interactionError,
    clearError: clearError,
    sendInteraction: sendInteraction,
  }) => {
    var { renderers: renderers } = useCortexStepHandler();
    renderers = renderers.sendCommandInput.userInteraction;
    var stepIndex = cascadeId.stepIndex,
      trajectoryId = cascadeId.trajectoryId;
    cascadeId = cascadeId.cascadeId;
    return (
      <div>
        <div className="font-mono p-2 whitespace-pre-wrap break-words">
          {formatVisibleWhitespace(step.input)}
        </div>
        {status === cortexPb.CortexStepStatus.WAITING &&
          React.createElement(renderers, {
            step: step,
            cascadeId: cascadeId,
            trajectoryId: trajectoryId,
            stepIndex: stepIndex,
            interactionError: interactionError,
            clearError: clearError,
            sendInteraction: sendInteraction,
          })}
      </div>
    );
  };
  getSystemMessageTitle = (systemMessage) => {
    var b = systemMessage.renderInfo,
      eventType = systemMessage.eventType,
      message = systemMessage.message;
    systemMessage = renderStepTitleParts(b);
    if (systemMessage !== undefined)
      return (b = b?.titlePrefix) ? (
        typeof systemMessage === "string" ? (
          `${b} ${systemMessage}`
        ) : (
          <span className="inline-flex items-center gap-1">
            {b}
            {systemMessage}
          </span>
        )
      ) : (
        systemMessage
      );
    if (eventType)
      switch (eventType) {
        case "goal_stop":
          return "Goal Verification";
        case "idle_no_message":
          return "Idle Guard Warning";
        case "fork_notice":
          return "Fork Environment Notice";
        default:
          return eventType
            .split("_")
            .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
            .join(" ");
      }
    return message
      ? ((b = message.split("\n")[0] || ""),
        b.length > 60 ? b.slice(0, 57) + "..." : b || "System Message")
      : "System Message";
  };
  renderer = () => <></>;
  step = create(cortexPb.CortexStepGenericSchema);
  defaultStepRenderers = {
    dummy: {
      renderer: renderer,
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
    },
    listDirectory: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="folder" {...props} />,
      isTool: true,
      renderer: ({ status: status, step: step }) => {
        var [isExpanded, setIsExpanded] = React.useState(false),
          { workspaceInfo: workspaceInfo, artifactsDir: artifactsDir } = useCortexStepHandler(),
          directoryPathUri = step.directoryPathUri,
          content = formatCompactPath(
            directoryPathUri,
            workspaceInfo.homeDir,
            workspaceInfo.workspaceUris
          ),
          classifiedUri = React.useMemo(
            () => classifyArtifactUri(directoryPathUri, artifactsDir),
            [directoryPathUri, artifactsDir]
          ),
          supplementaryView = React.useMemo(
            () =>
              [...step.results].sort((entryA, entryB) =>
                entryA.isDir && !entryB.isDir
                  ? -1
                  : !entryA.isDir && entryB.isDir
                    ? 1
                    : entryA.name.localeCompare(entryB.name)
              ),
            [step.results]
          ),
          length = supplementaryView.length,
          [visibleCount, setVisibleCount] = React.useState(15),
          loading = isStepInProgress(status);
        content = isConversationBrainPath(classifiedUri) ? (
          <FileLinkPill
            className="pointer-events-none text-muted-foreground"
            fileUri={directoryPathUri}
          />
        ) : (
          <FileLinkPill
            className="pointer-events-none text-muted-foreground"
            fileUri={directoryPathUri}
            isDirectory
          >
            {content}
          </FileLinkPill>
        );
        content = <ToolStepTitle prefix="Analyzed" content={content} />;
        supplementaryView =
          length > 0 ? (
            <div className="w-full flex flex-col gap-1">
              {supplementaryView.slice(0, visibleCount).map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-1.5 text-secondary-foreground py-0.5"
                >
                  {item.isDir ? (
                    <SymbolIcon name="folder" className="shrink-0 h-4 w-4" />
                  ) : (
                    <SymbolIcon name="draft" className="shrink-0 h-4 w-4" />
                  )}
                  <div className="whitespace-nowrap truncate">{item.name}</div>
                </div>
              ))}
              {length > visibleCount ? (
                <button
                  key="more-results"
                  className="truncate flex items-center gap-1.5 text-muted-foreground hover:text-secondary-foreground py-0.5"
                  onClick={() => setVisibleCount((prevCount) => prevCount + 10)}
                >
                  <SymbolIcon name="add" className="shrink-0 h-4 w-4" />
                  {"Show "}
                  {length - visibleCount}
                  {" more"}
                </button>
              ) : null}
            </div>
          ) : null;
        return (
          <ExpandableStepCard
            loading={loading}
            title={content}
            supplementaryView={supplementaryView}
            cta={null}
            isExpanded={isExpanded}
            onToggle={() => setIsExpanded(!isExpanded)}
            hasSupplementaryView={!!supplementaryView}
            status={status}
          />
        );
      },
    },
    find: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="search" {...props} />,
      isTool: true,
      renderer: ({ status: status, step: step, error: error }) => (
        <SearchStepCard
          status={status}
          error={error}
          query={step.pattern}
          numResults={step.totalResults}
        />
      ),
    },
    grepSearch: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="search" {...props} />,
      isTool: true,
      renderer: ({ status: status, step: step, error: error }) => (
        <SearchStepCard
          status={status}
          error={error}
          query={step.query}
          numResults={step.totalResults}
        />
      ),
    },
    mquery: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="search" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error }) => {
        var input = step.input,
          hasOnlyTargetFiles =
            !!input && input.targetDirectories.length == 0 && input.targetFiles.length > 0,
          { workspaceInfo: workspaceInfo } = useCortexStepHandler(),
          targetDirectoriesText = React.useMemo(
            () =>
              (input
                ? input.targetDirectories.map((targetDirectory) =>
                    formatCompactPath(
                      targetDirectory,
                      workspaceInfo.homeDir,
                      workspaceInfo.workspaceUris
                    )
                  )
                : []
              ).join(", "),
            [input, workspaceInfo]
          ),
          query = React.useMemo(() => {
            var fileUri = hasOnlyTargetFiles ? input?.targetFiles[0] : undefined;
            return (
              <div className="flex items-center gap-1 overflow-hidden">
                {fileUri ? (
                  <FileLinkPill className="text-muted-foreground" fileUri={fileUri}>
                    {getPathBasename(fileUri)}
                  </FileLinkPill>
                ) : (
                  <span className="truncate text-muted-foreground">{targetDirectoriesText}</span>
                )}
                {input?.goal && (
                  <>
                    <span className="text-muted-foreground">for</span>
                    <span>
                      {'"'}
                      {input.goal}
                      {'"'}
                    </span>
                  </>
                )}
              </div>
            );
          }, [hasOnlyTargetFiles, input?.targetFiles, input?.goal, targetDirectoriesText]);
        return (
          <SearchStepCard
            status={status}
            error={error}
            query={query}
            prefixOverride={isStepInProgress(status) ? "Semantic searching" : "Semantic searched"}
            numResults={step.numItemsScored}
          />
        );
      },
    },
    codeAction: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="draft" {...props} />,
      isTool: true,
      renderer: (props) => {
        var step = props.step,
          status = props.status,
          metadata = props.metadata,
          error = props.error,
          { stepHandler: stepHandler, artifactsDir: artifactsDir } = useCortexStepHandler(),
          hideDiffViewsInConversation =
            useFeatureManager().get("conversationView")?.hideDiffViewsInConversation ?? false,
          { getCodeActionDiff: getCodeActionDiff } = useAgentServiceContext(),
          recordError = useRecordError(),
          { cancelStepIndices: cancelStepIndices } = useCancelStepIndices(),
          isViewOnly = !!stepHandler?.isViewOnlyMode(),
          fileUri = getCodeActionTargetUri(step),
          handleOpenDiff = step.actionSpec?.spec.case,
          handleCancel = isStepInProgress(status),
          isCanceled = status === cortexPb.CortexStepStatus.CANCELED,
          prefix = "";
        switch (handleOpenDiff) {
          case "command":
          case "sed":
            prefix = handleCancel ? "Editing" : isCanceled ? "Canceled edit to" : "Edited";
            break;
          case "createFile":
            prefix = step.actionSpec?.spec.value?.overwrite
              ? handleCancel
                ? "Editing"
                : isCanceled
                  ? "Canceled edit to"
                  : "Edited"
              : handleCancel
                ? "Creating"
                : isCanceled
                  ? "Canceled creation of"
                  : "Created";
            break;
          case "deleteFile":
            prefix = handleCancel ? "Deleting" : isCanceled ? "Canceled deletion of" : "Deleted";
        }
        var isArtifact = React.useMemo(
          () =>
            fileUri && artifactsDir ? classifyArtifactUri(fileUri, artifactsDir).kind === 1 : false,
          [fileUri, artifactsDir]
        );
        handleOpenDiff = React.useCallback(() => {
          (async () => {
            if (isArtifact && fileUri) stepHandler?.openFile(fileUri);
            else {
              var cascadeId = metadata?.sourceTrajectoryStepInfo?.cascadeId,
                stepIndex = metadata?.sourceTrajectoryStepInfo?.stepIndex;
              if (cascadeId && stepIndex !== undefined)
                try {
                  var unifiedDiff = (
                    await getCodeActionDiff({
                      cascadeId: cascadeId,
                      stepIndex: stepIndex,
                    })
                  ).diff?.unifiedDiff;
                } catch (error) {
                  undefined;
                  recordError(uiErrorIds.GET_CODE_ACTION_DIFF_FAILED, error);
                }
              if (fileUri && unifiedDiff && stepHandler?.openReadOnlyDiff) {
                stepHandler.openReadOnlyDiff(
                  fileUri,
                  extractDiffSideText(unifiedDiff, false),
                  extractDiffSideText(unifiedDiff, true)
                );
              } else {
                if (fileUri) {
                  stepHandler?.openFile(fileUri, 0, 0);
                }
              }
            }
          })();
        }, [fileUri, isArtifact, stepHandler, metadata, getCodeActionDiff, recordError]);
        var stepIndex = metadata?.sourceTrajectoryStepInfo?.stepIndex;
        handleCancel = React.useCallback(() => {
          if (stepIndex !== undefined) {
            cancelStepIndices([stepIndex]);
          } else {
            console.error("No step index found for code action step");
          }
        }, [stepIndex, cancelStepIndices]);
        return isArtifact ? (
          <ArtifactCodeActionStepCard {...props} />
        ) : (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            status={status}
            error={error}
            title={
              fileUri && prefix ? (
                <ToolStepTitle
                  prefix={prefix}
                  content={
                    <>
                      <FileLinkPill className="text-muted-foreground" fileUri={fileUri} />
                      {!hideDiffViewsInConversation && (
                        <DiffLineStatsBadge
                          diffStats={step.diffStats}
                          onClick={
                            status === cortexPb.CortexStepStatus.DONE ? handleOpenDiff : undefined
                          }
                        />
                      )}
                    </>
                  }
                />
              ) : (
                <ToolStepTitle content="Unknown file edit" />
              )
            }
            cta={
              isViewOnly ? null : (
                <CortexStepStatusCta status={status} metadata={metadata} onCancel={handleCancel} />
              )
            }
            supplementaryView={null}
          />
        );
      },
    },
    viewFile: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="draft" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, metadata: metadata }) => {
        var absolutePathUri = step.absolutePathUri,
          startLine = toOneBasedLine(step.startLine),
          endLine = toOneBasedLine(step.endLine),
          { artifactsDir: artifactsDir } = useCortexStepHandler();
        artifactsDir = classifyArtifactUri(absolutePathUri, artifactsDir).kind === 8;
        var isAnalyzing = status === cortexPb.CortexStepStatus.WAITING;
        isAnalyzing = useTextTransitionsEnabled() ? isStepInProgress(status) : isAnalyzing;
        step = artifactsDir ? (
          <ToolStepTitle
            content={
              metadata?.toolSummary || (isAnalyzing ? "Analyzing Task Log" : "Analyzed Task Log")
            }
          />
        ) : (
          <ToolStepTitle
            prefix={isAnalyzing ? "Analyzing" : "Analyzed"}
            content={
              <FileLinkPill
                className="text-muted-foreground"
                fileUri={absolutePathUri}
                startLine={startLine}
                endLine={endLine}
                iconOverride={
                  step.isSkillFile ? (
                    <LogoOrSymbolIcon
                      icon={step.skillMetadata?.icon}
                      logo={step.skillMetadata?.logo}
                      size={16}
                      className="stroke-1"
                    />
                  ) : undefined
                }
              />
            }
          />
        );
        return (
          <ExpandableStepCard
            testId="view-file-step"
            loading={isStepInProgress(status)}
            title={step}
            status={status}
            supplementaryView={null}
            cta={null}
          />
        );
      },
    },
    runCommand: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <TerminalSquareIcon {...props} />,
      isTool: true,
      renderer: (error) => {
        var status = error.status,
          step = error.step,
          content = error.metadata,
          isRunning = error.taskDetails;
        error = error.error;
        var stepIndex = content?.sourceTrajectoryStepInfo?.stepIndex ?? -1,
          trajectoryId = content?.sourceTrajectoryStepInfo?.trajectoryId ?? "",
          { renderers: Renderers } = useCortexStepHandler();
        isRunning = isStepInProgress(status) && !isRunning;
        var handleToggle = status === cortexPb.CortexStepStatus.WAITING,
          [isExpanded, setIsExpanded] = React.useState(handleToggle),
          [prevIsWaiting, setPrevIsWaiting] = React.useState(handleToggle);
        if (handleToggle !== prevIsWaiting) {
          setPrevIsWaiting(handleToggle);
          setIsExpanded(handleToggle);
        }
        handleToggle = React.useCallback(() => {
          setIsExpanded((prevExpanded) => !prevExpanded);
        }, []);
        var outputDisplay = Renderers.runCommand.outputDisplay({
          step: step,
          trajectoryId: trajectoryId,
          stepIndex: stepIndex,
        });
        stepIndex = (
          <div className="flex flex-col overflow-hidden rounded-lg border shadow-sm group/run-command bg-background mt-0.5">
            <Renderers.runCommand.commandLineDisplay
              step={step}
              status={status}
              trajectoryId={trajectoryId}
              stepIndex={stepIndex}
            />
            {status === cortexPb.CortexStepStatus.DONE ? (
              <CommandOutputView
                step={step}
                status={status}
                className="pt-1 border-t border-border"
              />
            ) : (
              outputDisplay
            )}
          </div>
        );
        stepIndex = <div className="flex flex-col gap-2 mt-0.5">{stepIndex}</div>;
        ({ userErrorMessage: trajectoryId } = normalizeUserErrorDetails(error));
        trajectoryId = trajectoryId ? <StepMessageText text={trajectoryId} /> : null;
        content =
          getToolCallLabel({
            toolAction: content?.toolAction,
            toolSummary: content?.toolSummary,
            isRunning: isRunning,
          }) || undefined;
        content = (Renderers = isBlankOrGenericCommand(content) ? undefined : content) ?? (
          <span className="truncate font-mono text-compact mt-px ml-px text-muted-foreground">
            {step.commandLine || "terminal"}
          </span>
        );
        Renderers = step.commandLine
          ? Renderers
            ? `${Renderers} \u2014 ${step.commandLine}`
            : step.commandLine
          : Renderers;
        return status === cortexPb.CortexStepStatus.WAITING ? (
          <ExpandableStepCard
            testId="run-command-step"
            title={
              <ToolStepTitle
                prefix="Run"
                tooltipText={Renderers}
                content={
                  <span className="truncate text-muted-foreground">
                    <span className="text-compact font-mono mr-px mt-px ml-px">
                      {step.commandLine || "terminal"}
                    </span>
                    <span>?</span>
                  </span>
                }
              />
            }
            loading={false}
            status={status}
            hasSupplementaryView
            isExpanded={isExpanded}
            onToggle={handleToggle}
            supplementaryView={stepIndex}
            cta={null}
            indentExpandedContent={false}
          />
        ) : (
          <ExpandableStepCard
            testId="run-command-step"
            title={
              <ToolStepTitle
                prefix={getStepStatusPrefix(status, step.userRejected)}
                content={content}
                tooltipText={Renderers}
              />
            }
            loading={isRunning}
            status={status}
            error={error}
            errorView={trajectoryId}
            hasSupplementaryView
            isExpanded={isExpanded}
            onToggle={handleToggle}
            supplementaryView={stepIndex}
            cta={step.ranInSandbox ? <SandboxCommandBadge /> : null}
            indentExpandedContent={false}
          />
        );
      },
    },
    suggestedResponses: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: true,
      renderer: renderer,
    },
    commandStatus: {
      isRendered: createIsRenderedPredicate((a, b) => b),
      icon: (props) => <TerminalSquareIcon {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status }) => (
        <ExpandableStepCard
          title={
            <div className="flex flex-row items-center gap-1">
              <span className="shrink-0">
                {status === cortexPb.CortexStepStatus.RUNNING
                  ? step.waitDurationSeconds > 0
                    ? `Waiting for command completion (up to ${step.waitDurationSeconds} seconds)`
                    : "Checking command status"
                  : "Checked command status"}
              </span>
            </div>
          }
          loading={isStepInProgress(status)}
          cta={null}
          supplementaryView={null}
        />
      ),
    },
    sendCommandInput: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <TerminalSquareIcon {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => {
        var content = step.terminate ? "termination request" : "input";
        content = step.userRejected
          ? `Rejected sending ${content} to command`
          : status === cortexPb.CortexStepStatus.DONE
            ? `Sent ${content} to command`
            : status === cortexPb.CortexStepStatus.WAITING
              ? `Suggested sending ${content} to command`
              : status === cortexPb.CortexStepStatus.ERROR
                ? `Error sending ${content} to command`
                : `Sending ${content} to command`;
        var {
          sendInteraction: sendInteraction,
          error: error2,
          clearError: clearError,
        } = useCascadeUserInteraction();
        return (
          <ExpandableStepCard
            title={<ToolStepTitle content={content} />}
            loading={isStepInProgress(status)}
            status={status}
            errorView={
              error && !step.userRejected ? (
                <div className="flex flex-col gap-1">
                  <span>Error Details:</span>
                  <div className="flex w-full items-center justify-between rounded-sm border border-border bg-background p-2">
                    <pre className="whitespace-pre-wrap break-all font-mono">
                      {error.userErrorMessage || error.shortError}
                    </pre>
                  </div>
                </div>
              ) : undefined
            }
            cta={null}
            supplementaryView={
              step.terminate || !metadata?.sourceTrajectoryStepInfo ? null : (
                <div className="flex flex-col gap-2 border-border border rounded-lg overflow-hidden">
                  <SendCommandInputView
                    step={step}
                    status={status}
                    error={error}
                    sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo}
                    interactionError={error2}
                    clearError={clearError}
                    sendInteraction={sendInteraction}
                  />
                </div>
              )
            }
          />
        );
      },
    },
    viewContentChunk: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="language" {...props} />,
      isTool: true,
      renderer: ({ status: status, step: step }) => {
        var { stepHandler: stepHandler } = useCortexStepHandler(),
          id = React.useId(),
          firstChunk = step.croppedItem?.chunks.at(0),
          leafHeaders = React.useMemo(() => {
            if (firstChunk?.chunkType.case === "markdownChunk") {
              let type = firstChunk.chunkType.value.headers.at(-1)?.type;
              return firstChunk.chunkType.value.headers
                .filter((header) => header.type === type && header.text.trim() !== "")
                .map((item) => item.text);
            }
            return [];
          }, [firstChunk]),
          handleClick = React.useCallback(() => {
            switch (firstChunk?.chunkType.case) {
              case "markdownChunk":
                var text = formatMarkdownChunk(firstChunk.chunkType.value);
                break;
              case "text":
                text = firstChunk.chunkType.value;
                break;
              default:
                return;
            }
            stepHandler?.openVirtualFile({
              text: text,
              showMarkdownPreview: true,
            });
            stepHandler?.logEvent(analyticsEvents.CASCADE_WEB_TOOLS_OPEN_CHUNK_MARKDOWN, {
              extra: {
                num_leaves: String(leafHeaders.length),
              },
            });
          }, [firstChunk, stepHandler, leafHeaders.length]),
          chunkLabel = leafHeaders.length > 1 ? `${leafHeaders.length} chunks` : leafHeaders[0],
          title = step.croppedItem?.title;
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            title={
              <ToolStepTitle
                prefix={isStepInProgress(status) ? "Analyzing content" : "Analyzed content"}
                content={
                  <>
                    <div data-tooltip-id={id} className="overflow-hidden">
                      <PillButton onClick={handleClick} className="px-1">
                        <span className="flex flex-row items-center justify-center gap-x-1">
                          <SymbolIcon name="manage_search" className="h-3 w-3" />
                          <span>{chunkLabel || title || `Chunk ${step.position}`}</span>
                        </span>
                      </PillButton>
                    </div>
                    <CompactTooltipBaseUi
                      id={id}
                      className="max-w-[80vw] space-y-2 whitespace-normal p-2 sm:max-w-[400px]"
                      clickable
                    >
                      {title && (
                        <p>
                          {"Page title: "}
                          {title}
                        </p>
                      )}
                      <p>
                        A chunk is a section of the page. Long pages are chunked so that only the
                        sections that are relevant to your query are read.
                      </p>
                      {leafHeaders.length > 1 ? (
                        <>
                          <p>
                            {"In this case, "}
                            {leafHeaders.length}
                            {" chunks were collapsed into one. Chunks included in this read:"}
                          </p>
                          <ul className="list-inside list-disc pl-4">
                            {leafHeaders.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <p>
                          {"Section header: "}
                          {chunkLabel || `Chunk ${step.position}`}
                        </p>
                      )}
                    </CompactTooltipBaseUi>
                  </>
                }
              />
            }
            cta={null}
            supplementaryView={null}
          />
        );
      },
    },
    mcpTool: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="build" {...props} />,
      isTool: true,
      renderer: ({
        step: step,
        status: status,
        error: error,
        metadata: metadata,
        requestedInteraction: requestedInteraction,
        debugMode: debugMode,
      }) => {
        var isRunning = isStepInProgress(status),
          visible =
            isRunning && (step.progressTotal > 0 || step.progress > 0 || !!step.progressMessage),
          hasInlineApp = React.useContext(AgentServiceContext),
          appView = step.appView,
          isExpanded = !!appView?.resourceUri && hasPaneOrGlobalEntrypoint(appView.entrypoints);
        hasInlineApp = !(!hasInlineApp?.getMcpAppResource || !appView?.resourceUri) && !isExpanded;
        var [handleToggle] = React.useState(isRunning && !isExpanded && !hasInlineApp),
          [expandedOverride, setExpandedOverride] = React.useState(),
          defaultExpanded =
            handleToggle &&
            !((isExpanded || hasInlineApp) && status === cortexPb.CortexStepStatus.DONE && !error);
        isExpanded = expandedOverride ?? defaultExpanded;
        handleToggle = React.useCallback(() => {
          setExpandedOverride((prevExpanded) => !(prevExpanded ?? defaultExpanded));
        }, [defaultExpanded]);
        var { stepHandler: stepHandler } = useCortexStepHandler(),
          openMcpAppInAuxPane = stepHandler?.openMcpAppInAuxPane;
        stepHandler =
          !!openMcpAppInAuxPane &&
          !!appView?.resourceUri &&
          !!step.toolCall?.name &&
          hasAuxPaneEntrypoint(appView.entrypoints);
        var sourceTrajectoryStepInfo = metadata?.sourceTrajectoryStepInfo,
          logMcpAppEvent = useLogMcpAppEvent(),
          openInAuxPane = React.useCallback(
            (trigger) => {
              if (openMcpAppInAuxPane && appView && step.toolCall) {
                var title = getAuxPaneEntrypointTitle(appView.entrypoints);
                openMcpAppInAuxPane({
                  serverName: step.serverName,
                  toolName: step.toolCall.name,
                  resourceUri: appView.resourceUri,
                  ...(title
                    ? {
                        title: title,
                      }
                    : {}),
                  argumentsJson: step.toolCall.argumentsJson,
                  callToolResultJson: appView.callToolResultJson,
                });
                logMcpAppEvent(
                  "mcp_app_opened",
                  {
                    serverName: step.serverName,
                    surface: "aux_pane",
                    conversationId: sourceTrajectoryStepInfo?.cascadeId,
                  },
                  trigger
                );
              }
            },
            [
              openMcpAppInAuxPane,
              appView,
              step.serverName,
              step.toolCall,
              logMcpAppEvent,
              sourceTrajectoryStepInfo?.cascadeId,
            ]
          ),
          open = React.useCallback(() => {
            openInAuxPane("auto_open");
          }, [openInAuxPane]),
          handleClick = React.useCallback(
            (event) => {
              event.stopPropagation();
              openInAuxPane("step_cta");
            },
            [openInAuxPane]
          ),
          autoOpenInfo =
            React.useContext(LiveStepAutoOpenContext) !== undefined &&
            stepHandler &&
            sourceTrajectoryStepInfo?.cascadeId &&
            sourceTrajectoryStepInfo.stepIndex !== undefined
              ? {
                  cascadeId: sourceTrajectoryStepInfo.cascadeId,
                  stepIndex: sourceTrajectoryStepInfo.stepIndex,
                }
              : undefined,
          toolCallLabel = getToolCallLabel({
            toolAction: metadata?.toolAction,
            toolSummary: metadata?.toolSummary,
            toolName: step.toolCall?.name,
            isRunning: isRunning,
          }),
          [failedResourceUri, setFailedResourceUri] = React.useState(),
          resourceUri = appView?.resourceUri,
          handleLoadError = React.useCallback(() => {
            setFailedResourceUri(resourceUri);
          }, [resourceUri]);
        return !hasInlineApp || status !== cortexPb.CortexStepStatus.DONE || error || debugMode ? (
          <ExpandableStepCard
            testId="mcp-tool-step"
            loading={isRunning}
            status={status}
            isExpanded={isExpanded}
            onToggle={handleToggle}
            title={
              <ToolStepTitle
                customTitle={renderStepTitleParts(step.renderInfo)}
                content={
                  <>
                    {toolCallLabel}
                    {step.serverName && (
                      <span className="text-muted-foreground">
                        {toolCallLabel ? ` \u00b7 ${step.serverName}` : step.serverName}
                      </span>
                    )}
                  </>
                }
                progressMessage={isRunning ? step.progressMessage : undefined}
              />
            }
            stepDisplayElement={
              <>
                <StepProgressBar step={step} visible={visible} />
                {autoOpenInfo && (
                  <McpAppStepAutoOpener
                    cascadeId={autoOpenInfo.cascadeId}
                    stepIndex={autoOpenInfo.stepIndex}
                    status={status}
                    open={open}
                  />
                )}
                {hasInlineApp && (
                  <McpAppInlineView
                    mcpStep={step}
                    cascadeId={sourceTrajectoryStepInfo?.cascadeId}
                    onLoadError={handleLoadError}
                  />
                )}
              </>
            }
            hasSupplementaryView
            supplementaryView={
              hasMcpToolSupplementaryContent(step, error, status) ? (
                <McpToolStepDetails
                  mcpStep={step}
                  errorDetailsProp={error}
                  sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
                  status={status}
                  requestedInteraction={requestedInteraction}
                  debugMode={debugMode}
                />
              ) : null
            }
            cta={
              stepHandler ? (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={handleClick}
                  tooltip="Open in side pane"
                  aria-label="Open in side pane"
                  data-testid="mcp-app-open-in-side-pane"
                >
                  <SymbolIcon name="open_in_new" size={16} />
                </Button>
              ) : null
            }
          />
        ) : failedResourceUri !== undefined && failedResourceUri === resourceUri ? (
          <></>
        ) : (
          <div className="my-1 w-full" data-testid="mcp-tool-step">
            <McpAppInlineView
              mcpStep={step}
              cascadeId={sourceTrajectoryStepInfo?.cascadeId}
              onLoadError={handleLoadError}
            />
          </div>
        );
      },
    },
    readResource: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="build" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status }) => {
        var images = [],
          textResources = [];
        step.contents.forEach((content) => {
          if (content.data.case === "mediaContent") {
            images.push(content.data.value);
          } else {
            if (content.data.case === "text") {
              textResources.push(content.data.value);
            }
          }
        });
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            title={
              <div>
                {" "}
                <span className="text-secondary-foreground">{"Read resource: "}</span>
                <span className="truncate">{step.uri}</span>
              </div>
            }
            cta={null}
            supplementaryView={
              step.contents.length !== 0 || step.skippedNonImageBinaryContent ? (
                <div>
                  {textResources.length > 0 && (
                    <div className="px-2 py-1">
                      <span>
                        {textResources.length}{" "}
                        {textResources.length === 1 ? "text resource" : "text resources"}
                      </span>
                      <div className="my-1 flex flex-col gap-1">
                        {textResources.map((text, index) => (
                          <TextResourcePreviewCard key={`text-${index}`} text={text} />
                        ))}
                      </div>
                    </div>
                  )}
                  {images.length > 0 && (
                    <div
                      className={joinClassNames(
                        "px-2 py-1",
                        textResources.length > 0 ? "border-t border-border" : ""
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span>
                          {images.length} {images.length === 1 ? "image" : "images"}
                        </span>
                      </div>
                      <div className="my-1 flex flex-wrap gap-2">
                        {images.map((image, index) => (
                          <ClickableImageThumbnail key={`image-${index}`} image={image} />
                        ))}
                      </div>
                    </div>
                  )}
                  {step.skippedNonImageBinaryContent && (
                    <div
                      className={joinClassNames(
                        "px-2 py-1",
                        step.contents.length > 0 ? "border-t border-border" : ""
                      )}
                    >
                      Some non-image binary content was truncated.
                    </div>
                  )}
                </div>
              ) : (
                <div className="px-2 py-1 text-secondary-foreground">
                  No content available for this resource
                </div>
              )
            }
          />
        );
      },
    },
    listResources: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="build" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status }) => {
        var [showAll, setShowAll] = React.useState(false),
          renderResourceIcon = React.useCallback(
            (mimeType) =>
              mimeType?.startsWith("image/") ? (
                <SymbolIcon name="image" className="h-4 w-4 text-blue-500" />
              ) : (
                <SymbolIcon name="description" className="h-4 w-4 text-gray-500" />
              ),
            []
          ),
          hasMoreResources = step.resources.length > 3;
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            cta={
              <div>
                {step.resources.length}
                {" result"}
                {step.resources.length === 1 ? "" : "s"}
              </div>
            }
            title={
              <div>
                <span className="text-secondary-foreground">{"List resources: "}</span>
                <span>{step.serverName}</span>
              </div>
            }
            supplementaryView={
              step.resources.length == 0 ? (
                <div className="p-3 text-center text-gray-500">No resources available</div>
              ) : (
                <div className="flex max-h-80 flex-col gap-1 overflow-y-auto p-1">
                  {step.resources.slice(0, showAll ? undefined : 3).map((item) => {
                    var name = item.name || item.uri || "Unnamed resource",
                      description = item.description;
                    return (
                      <div key={item.uri} className="flex items-center gap-2 rounded-md px-1 py-1">
                        {renderResourceIcon(item.mimeType)}
                        <div className="flex w-full min-w-0 items-center gap-1 overflow-hidden whitespace-nowrap">
                          <span className="shrink-0">{name}</span>
                          {description && (
                            <span
                              className="truncate text-muted-foreground"
                              data-tooltip-id={item.uri}
                            >
                              {description}
                            </span>
                          )}
                          <CompactTooltipBaseUi id={item.uri}>{description}</CompactTooltipBaseUi>
                        </div>
                      </div>
                    );
                  })}
                  {hasMoreResources && (
                    <div
                      className="flex items-center gap-2 rounded-md px-1 py-0.5"
                      onClick={() => {
                        setShowAll((prev) => !prev);
                      }}
                    >
                      <span className="shrink-0 cursor-pointer text-blue-500 underline opacity-80 hover:opacity-100">
                        {showAll ? "Show fewer resources" : "Show all resources"}
                      </span>
                    </div>
                  )}
                </div>
              )
            }
          />
        );
      },
    },
    readTerminal: {
      isRendered: createIsRenderedPredicate((a, b) => b),
      icon: (props) => <SymbolIcon name="terminal_2" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status }) => {
        var loading = isStepInProgress(status);
        return (
          <ExpandableStepCard
            loading={loading}
            status={status}
            title={
              <div>
                <span className="text-secondary-foreground">{`${loading ? "Reading" : "Read"} terminal:`}</span>
                <span>{` ${step.name}`}</span>
              </div>
            }
            supplementaryView={null}
            cta={null}
          />
        );
      },
    },
    findAllReferences: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="search" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status }) => {
        var symbol = step.symbol,
          references = step.references;
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            title={
              <div className="flex flex-row items-center gap-1 overflow-hidden whitespace-nowrap">
                <span className="text-secondary-foreground">Found references to</span>
                <FileLinkPill
                  className="text-secondary-foreground"
                  fileUri={step.absoluteUri}
                  startLine={toOneBasedLine(step.line)}
                  endLine={toOneBasedLine(step.line)}
                >
                  {symbol}
                </FileLinkPill>
              </div>
            }
            cta={
              <span>
                {references.length}
                {" result"}
                {references.length === 1 ? "" : "s"}{" "}
              </span>
            }
            supplementaryView={null}
          />
        );
      },
    },
    browserClickElement: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="ads_click" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                (isStepInProgress(status) ? "Clicking" : "Clicked") +
                ' element "' +
                (step.description || "in Browser") +
                '"'
              }
            />
          }
          supplementaryView={null}
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserPressKey: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="keyboard" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, metadata: metadata }) => {
        var isMac = useIsMac();
        if (step.text)
          var titleContent = {
            text: isStepInProgress(status)
              ? `Typing '${step.text}' in Browser`
              : `Typed '${step.text}' in Browser`,
          };
        else if (step.key) {
          titleContent = isStepInProgress(status) ? "Pressing" : "Pressed";
          step = formatShortcutKeyParts(step.key, isMac);
          titleContent = {
            text: titleContent + " " + step.join("+") + " in Browser",
            node: (
              <>
                {titleContent} {renderShortcutKeycaps(step)}
                {" in Browser"}
              </>
            ),
          };
        } else
          titleContent = {
            text: isStepInProgress(status)
              ? "Simulating Key Press in Browser"
              : "Simulated Key Press in Browser",
          };
        return (
          <BrowserStepCard
            loading={isStepInProgress(status)}
            title={
              <ToolStepTitle
                content={
                  titleContent.node ? (
                    <span title={titleContent.text} className="truncate">
                      {titleContent.node}
                    </span>
                  ) : (
                    titleContent.text
                  )
                }
              />
            }
            supplementaryView={null}
            status={status}
            cta={null}
            sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
          />
        );
      },
    },
    browserMoveMouse: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="mouse" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status) ? "Moving Mouse in Browser" : "Moved Mouse in Browser"
              }
            />
          }
          supplementaryView={
            error ? null : <BrowserMoveMouseStepDetails step={step} status={status} />
          }
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserInput: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="title" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={isStepInProgress(status) ? "Typing into Browser" : "Typed into Browser"}
            />
          }
          supplementaryView={error ? null : <BrowserInputStepDetails step={step} status={status} />}
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserSelectOption: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="checklist" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status)
                  ? "Selecting Option in Browser"
                  : "Selected Option in Browser"
              }
            />
          }
          supplementaryView={error ? null : <BrowserSelectOptionView step={step} status={status} />}
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserScroll: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="swap_vert" {...props} />,
      isTool: true,
      renderer: ({ status: status, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={isStepInProgress(status) ? "Scrolling in Browser" : "Scrolled in Browser"}
            />
          }
          supplementaryView={null}
          cta={<BrowserScrollInfoTooltip />}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserScrollUp: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="arrow_upward" {...props} />,
      isTool: true,
      renderer: ({ status: status, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status) ? "Scrolling up in Browser" : "Scrolled up in Browser"
              }
            />
          }
          supplementaryView={null}
          cta={<BrowserScrollUpInfoTooltip />}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserScrollDown: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="arrow_downward" {...props} />,
      isTool: true,
      renderer: ({ status: status, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status) ? "Scrolling down in Browser" : "Scrolled down in Browser"
              }
            />
          }
          supplementaryView={null}
          cta={<BrowserScrollDownInfoTooltip />}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserResizeWindow: {
      isRendered: createIsRenderedPredicate(),
      icon: Icon,
      isTool: true,
      renderer: ({ status: status, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status) ? "Resizing Browser window" : "Resized Browser window"
              }
            />
          }
          supplementaryView={null}
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    captureBrowserScreenshot: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="photo_camera" {...props} />,
      isTool: true,
      renderer: ({ step: step, metadata: metadata, status: status, error: error }) => {
        var toolCallExplanation = getToolCallExplanation(metadata?.toolCall?.argumentsJson),
          loading = isStepInProgress(status);
        return (
          <BrowserStepCard
            loading={loading}
            title={
              <ToolStepTitle
                content={
                  toolCallExplanation
                    ? loading
                      ? toolCallExplanation.replace(/^Captured/, "Capturing")
                      : toolCallExplanation
                    : loading
                      ? "Taking Screenshot"
                      : "Took Screenshot"
                }
              />
            }
            supplementaryView={
              error ? null : <ScreenshotAutoRunDetails step={step} status={status} />
            }
            cta={<ScreenshotViewCta step={step} />}
            status={status}
            sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
          />
        );
      },
    },
    clickBrowserPixel: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="arrow_selector_tool" {...props} />,
      isTool: true,
      renderer: ({ step: step, metadata: metadata, status: status }) => {
        var toolCallExplanation = getToolCallExplanation(metadata?.toolCall?.argumentsJson),
          loading = isStepInProgress(status);
        return (
          <BrowserStepCard
            loading={loading}
            title={
              <ToolStepTitle
                content={
                  toolCallExplanation
                    ? loading
                      ? toolCallExplanation.replace(/^Clicked/, "Clicking")
                      : toolCallExplanation
                    : loading
                      ? "Clicking in Browser"
                      : "Clicked in Browser"
                }
              />
            }
            supplementaryView={null}
            cta={<ClickScreenshotViewCta step={step} />}
            status={status}
            sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
          />
        );
      },
    },
    browserDragPixelToPixel: {
      isRendered: createIsRenderedPredicate(),
      icon: Icon,
      isTool: true,
      renderer: ({ status: status, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={isStepInProgress(status) ? "Dragging in Browser" : "Dragged in Browser"}
            />
          }
          supplementaryView={null}
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    browserMouseWheel: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="mouse" {...props} />,
      isTool: true,
      renderer: ({ step: step }) => {
        var createElement = React.createElement;
        var title = step.dx;
        step = step.dy;
        var scrollParts = [];
        if (title !== 0) {
          scrollParts.push(`${title}px horizontally`);
        }
        if (step !== 0) {
          scrollParts.push(`${step}px vertically`);
        }
        title =
          scrollParts.length === 0 ? (
            <ToolStepTitle prefix="Scrolled" content={<span className="font-medium">0px</span>} />
          ) : (
            <ToolStepTitle
              prefix="Scrolled"
              content={<span className="font-medium">{scrollParts.join(",")}</span>}
            />
          );
        return createElement.call(React, ExpandableStepCard, {
          title: title,
          supplementaryView: null,
          cta: null,
          loading: false,
        });
      },
    },
    browserMouseUp: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="mouse" {...props} />,
      isTool: true,
      renderer: () => (
        <ExpandableStepCard
          title={<ToolStepTitle content="Mouse button released" />}
          supplementaryView={null}
          cta={null}
          loading={false}
        />
      ),
    },
    browserMouseDown: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="mouse" {...props} />,
      isTool: true,
      renderer: () => (
        <ExpandableStepCard
          title={<ToolStepTitle content="Mouse button pressed" />}
          supplementaryView={null}
          cta={null}
          loading={false}
        />
      ),
    },
    notifyUser: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: (props) => <SymbolIcon name="notifications" {...props} />,
      isTool: true,
      renderer: renderer,
    },
    ephemeralMessage: {
      isRendered: createIsRenderedPredicate((a, b) => b),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    runExtensionCode: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: (props) => <SymbolIcon name="code" {...props} />,
      isTool: true,
      renderer: renderer,
    },
    gitCommit: {
      isRendered: createIsRenderedPredicate((a, b) => b),
      icon: (props) => <SymbolIcon name="commit" {...props} />,
      isTool: false,
      renderer: ({ step: step }) => (
        <ExpandableStepCard
          title={
            <ToolStepTitle
              prefix={
                <>
                  {"Inspected commit"}{" "}
                  <span className="font-mono">{step.commitHash.substring(0, 7)}</span>
                </>
              }
              content={step.commitMessage}
            />
          }
          supplementaryView={null}
          cta={null}
          loading={false}
        />
      ),
    },
    finish: {
      isRendered: createIsRenderedPredicate((a, b) => b),
      icon: null,
      isTool: false,
      renderer: ({ step: step }) => {
        var { stepHandler: stepHandler } = useCortexStepHandler(),
          tooltipId = React.useId();
        if (step.output.raw_json !== undefined)
          try {
            var FilesToEdit = JSON.parse(step.output.raw_json).FilesToEdit;
          } catch (error) {
            console.error("Error parsing JSON:", error);
          }
        if (!FilesToEdit) return "";
        try {
          return (
            <div>
              <p>Files to edit:</p>
              {FilesToEdit.map((item, index) => {
                var AbsolutePath = item.AbsolutePath;
                return (
                  <div key={AbsolutePath} data-tooltip-id={`${tooltipId}-${index}`}>
                    <div className="flex flex-row">
                      <a
                        href={AbsolutePath}
                        onClick={() => {
                          stepHandler?.openFile(AbsolutePath);
                        }}
                        className="direction-[rtl] grow overflow-hidden text-ellipsis whitespace-nowrap text-left font-mono underline"
                      >
                        {getPathBasename(AbsolutePath)}
                      </a>
                    </div>
                    <CompactTooltipBaseUi id={`${tooltipId}-${index}`}>
                      {getPathBasename(AbsolutePath)}
                    </CompactTooltipBaseUi>
                  </div>
                );
              })}
            </div>
          );
        } catch (error) {
          console.error(error);
          return null;
        }
      },
    },
    searchWeb: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="language" {...props} />,
      isTool: true,
      renderer: ({ status: status, step: step, error: error }) => {
        var [isExpanded, setIsExpanded] = React.useState(false),
          handleToggle = React.useCallback(() => {
            setIsExpanded(!isExpanded);
          }, [isExpanded]),
          id = React.useId(),
          searchTarget = React.useMemo(() => {
            if (!step.domain)
              return (
                <span className="text-secondary-foreground">
                  {step.searchType === cortexPb.SearchWebType.IMAGE ? "images" : "web"}
                </span>
              );
            var href = step.domain.startsWith("http") ? step.domain : `https://${step.domain}`;
            return (
              <>
                <a
                  data-tooltip-id={id}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {step.domain}
                </a>
                <CompactTooltipBaseUi id={id}>
                  <div className="max-w-[80vw] space-y-2 whitespace-normal p-2 sm:max-w-[400px]">
                    {"Web search prioritized results from "}
                    {step.domain}. The LLM decided that this would yield the best results. If this
                    is not desired, you can simply tell the agent to search without a domain filter.
                  </div>
                </CompactTooltipBaseUi>
              </>
            );
          }, [step.domain, id, step.searchType]);
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            status={status}
            error={error}
            title={
              <ToolStepTitle
                prefix={isStepInProgress(status) ? "Searching" : "Searched"}
                content={
                  <>
                    {searchTarget}
                    <span className="text-secondary-foreground mx-1">for</span>
                    <span>
                      {'"'}
                      {step.query}
                      {'"'}
                    </span>
                  </>
                }
              />
            }
            cta={<WebSearchDevResultsCta step={step} />}
            supplementaryView={<WebSearchResultsView step={step} />}
            isExpanded={isExpanded}
            onToggle={handleToggle}
            hasSupplementaryView
          />
        );
      },
    },
    openBrowserUrl: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="open_in_new" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status) ? "Opening URL in Browser" : "Opened URL in Browser"
              }
            />
          }
          supplementaryView={error ? null : <OpenBrowserUrlDetails step={step} />}
          errorView={
            error?.userErrorMessage ? (
              <OpenBrowserUrlErrorView error={error} url={step.url} />
            ) : null
          }
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    readUrlContent: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="language" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status }) => {
        var { openUrlInAgyBrowser: openUrlInAgyBrowser } = useOpenUrlHandlers(),
          loading = isStepInProgress(status),
          {
            stepHandler: stepHandler,
            customLinks: { docs: docs },
          } = useCortexStepHandler(),
          id = React.useId(),
          resolvedUrl = step.resolvedUrl || step.url;
        try {
          var hostname = new URL(resolvedUrl).hostname;
        } catch (error) {
          console.warn("Failed to parse URL in ReadUrlContentTitle:", resolvedUrl, error);
          hostname = resolvedUrl;
        }
        var webDocument = step.webDocument,
          length = webDocument?.chunks.length || 0;
        return (
          <ExpandableStepCard
            loading={loading}
            status={status}
            title={
              <ToolStepTitle
                prefix={loading ? "Reading page" : length > 1 ? "Created outline" : "Read page"}
                content={
                  <>
                    <div data-tooltip-id={id} className="overflow-hidden">
                      <PillButton
                        onClick={() => {
                          if (webDocument?.chunks) {
                            stepHandler?.openVirtualFile({
                              text: formatDocumentChunks(webDocument.chunks),
                              showMarkdownPreview: true,
                            });
                            stepHandler?.logEvent(
                              analyticsEvents.CASCADE_WEB_TOOLS_OPEN_READ_URL_MARKDOWN,
                              {
                                extra: {
                                  num_chunks: String(length),
                                  source: getReadUrlStepTypeName() || "",
                                },
                              }
                            );
                          }
                        }}
                        className="px-1"
                      >
                        <span className="flex flex-row items-center justify-center gap-x-1">
                          <SymbolIcon name="format_indent_increase" className="h-3 w-3" />
                          <span className="text-secondary-foreground">{hostname}</span>
                        </span>
                      </PillButton>
                    </div>
                    <CompactTooltipBaseUi
                      id={id}
                      className="max-w-[80vw] space-y-1 whitespace-normal p-2 sm:max-w-[400px]"
                    >
                      {webDocument?.title && (
                        <p className="break-all">
                          <b>{webDocument.title}</b>
                        </p>
                      )}
                      <p className="break-all">
                        <button
                          className="underline"
                          onClick={(event) => {
                            event.preventDefault();
                            openUrlInAgyBrowser(step.resolvedUrl || step.url).catch((error) => {
                              console.error(error);
                            });
                          }}
                        >
                          {step.resolvedUrl || step.url}
                        </button>
                      </p>
                      {webDocument?.summary && (
                        <p>
                          <i className="italic">{webDocument.summary}</i>
                        </p>
                      )}
                      <p className="mt-2 text-secondary-foreground">
                        {length > 1 ? (
                          <>
                            {
                              "Long pages like this one will be broken down into outlines and read as needed. Read more at our"
                            }{" "}
                            <a href={docs} className="underline">
                              docs
                            </a>
                            .
                          </>
                        ) : (
                          "Page was short enough to be read as a single document."
                        )}
                      </p>
                    </CompactTooltipBaseUi>
                  </>
                }
              />
            }
            supplementaryView={<ReadUrlRejectedNotice step={step} />}
            cta={
              <button
                onClick={(event) => {
                  event.preventDefault();
                  openUrlInAgyBrowser(step.resolvedUrl || step.url).catch((error) => {
                    console.error(error);
                  });
                }}
                className="cursor-pointer text-secondary-foreground hover:text-foreground"
                title="View Page"
              >
                View Page
              </button>
            }
          />
        );
      },
    },
    plannerResponse: {
      isRendered: createIsRenderedPredicate((step, debugMode, c) => {
        if (!debugMode && isPlannerResponseError(step)) return false;
        var value = step.step.value,
          hasRecitationMetadata =
            value && value.recitationMetadata && step.status === cortexPb.CortexStepStatus.DONE;
        if (value?.response || hasRecitationMetadata || debugMode) return true;
        if (value?.thinking || value?.rawThinking)
          if (
            c ||
            ((step.status === cortexPb.CortexStepStatus.RUNNING ||
              step.status === cortexPb.CortexStepStatus.GENERATING) &&
              !value?.thinkingDuration)
          )
            return true;
        return false;
      }),
      icon: null,
      isTool: false,
      renderer: (stepIndex) => {
        var step = stepIndex.step,
          status = stepIndex.status,
          metadata = stepIndex.metadata,
          error = stepIndex.error,
          debugMode = stepIndex.debugMode;
        stepIndex = metadata?.sourceTrajectoryStepInfo?.stepIndex;
        var context = React.useContext(ProgressUpdatesContext),
          { renderers: renderers } = useCortexStepHandler();
        renderers = renderers.markdown;
        var rawThinking = step.rawThinking || step.thinking,
          response = step.response;
        error =
          debugMode && status === cortexPb.CortexStepStatus.ERROR
            ? error?.userErrorMessage || error?.shortError || error?.fullError
            : undefined;
        return (
          <div className="flex flex-col gap-0.5">
            {rawThinking && (
              <ThinkingProcessSection
                thinking={rawThinking}
                thinkingDuration={step.thinkingDuration}
                metadata={metadata}
                status={status}
                stepHasNonThinkingContent={!!response}
              />
            )}
            {response && (
              <div
                className={
                  context
                    ? "text-sm leading-relaxed text-muted-foreground [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                    : "px-2 py-1"
                }
                data-testid={context ? "progress-update-response-text" : "planner-response-text"}
              >
                {React.createElement(
                  renderers,
                  {
                    stepIndex: stepIndex,
                    animate:
                      !context &&
                      (status === cortexPb.CortexStepStatus.RUNNING ||
                        status === cortexPb.CortexStepStatus.GENERATING),
                  },
                  response
                )}
              </div>
            )}
            {error && (
              <div
                className="px-2 py-1 text-sm text-error font-mono whitespace-pre-wrap break-words"
                data-testid="planner-response-debug-error"
              >
                {error}
              </div>
            )}
            {step.recitationMetadata && status === cortexPb.CortexStepStatus.DONE && (
              <RecitationSourcesList recitations={step.recitationMetadata.recitations || []} />
            )}
            {status === cortexPb.CortexStepStatus.DONE && stepIndex !== undefined && (
              <AiCreditsUsedNotice stepIndex={stepIndex} />
            )}
          </div>
        );
      },
    },
    taskBoundary: {
      isRendered: createIsRenderedPredicate((step, debugMode) => debugMode),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    readBrowserPage: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="description" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error }) => (
        <ExpandableStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status)
                  ? "Reading Browser Page in Browser"
                  : "Read Browser Page in Browser"
              }
            />
          }
          supplementaryView={error ? null : <ReadBrowserPageDetails step={step} status={status} />}
          cta={null}
          status={status}
        />
      ),
    },
    browserSubagent: {
      isRendered: createIsRenderedPredicate(),
      icon: Icon,
      isTool: false,
      renderer: ({
        step: step,
        subtrajectory: subtrajectory,
        debugMode: debugMode,
        status: status,
        metadata: metadata,
      }) => {
        var { stepHandler: { updateModalProps: updateModalProps, openModal: openModal } = {} } =
            useCortexStepHandler(),
          { skipBrowserSubagent: skipBrowserSubagent } = useAgentServiceContext(),
          taskName = step.taskName,
          agentConversationId = useAgentConversationId(),
          stepIndex = metadata?.sourceTrajectoryStepInfo?.stepIndex,
          [disabled, setDisabled] = React.useState(false),
          handleClick = React.useCallback(async () => {
            if (agentConversationId && stepIndex !== undefined) {
              setDisabled(true);
              try {
                await skipBrowserSubagent(agentConversationId, stepIndex);
              } catch (error) {
                undefined;
                console.error("Failed to skip browser subagent:", error);
                setDisabled(false);
              }
            } else console.error("Cannot skip: missing cascadeId or stepIndex");
          }, [agentConversationId, stepIndex, skipBrowserSubagent]);
        React.useEffect(() => {
          if (step.skipped) {
            setDisabled(false);
          }
        }, [step.skipped]);
        React.useEffect(() => {
          if (updateModalProps && subtrajectory) {
            updateModalProps({
              modalType: "BROWSER_SUBAGENT_TRAJECTORY",
              modalProps: {
                taskName: taskName,
                subtrajectory: subtrajectory,
                isRunning: status === cortexPb.CortexStepStatus.RUNNING,
              },
            });
          }
        }, [taskName, subtrajectory, status, updateModalProps]);
        metadata = metadata?.sourceTrajectoryStepInfo;
        if (status === cortexPb.CortexStepStatus.WAITING && metadata)
          return (
            <BrowserSetupPrompt
              trajectoryId={metadata.trajectoryId}
              stepIndex={metadata.stepIndex}
            />
          );
        debugMode = subtrajectory ? (
          <BrowserSubtrajectoryView
            subtrajectory={subtrajectory}
            step={step}
            debugMode={debugMode}
          />
        ) : null;
        return (
          <div className="border border-border rounded-lg">
            <div className="flex items-center justify-between px-2 py-1 border-b border-border gap-2">
              <div className="flex items-center gap-1 min-w-0 overflow-hidden w-full">
                <ToolStepTitle
                  prefix={
                    <span className="text-sm bg-secondary rounded px-1 py-px shrink-0">
                      Preview
                    </span>
                  }
                  content={taskName}
                />
              </div>
              <div className="flex items-center gap-1">
                {step.skipped && (
                  <PillButton
                    disabled
                    className="px-2 py-1 text-sm bg-secondary text-secondary-foreground text-muted-foreground cursor-not-allowed shrink-0"
                  >
                    Skipped
                  </PillButton>
                )}
                {status === cortexPb.CortexStepStatus.RUNNING && !step.skipped && (
                  <PillButton
                    onClick={handleClick}
                    disabled={disabled}
                    className="px-2 py-1 text-sm bg-secondary text-secondary-foreground hover:opacity-90 disabled:text-muted-foreground disabled:cursor-not-allowed flex items-center gap-1"
                  >
                    {disabled ? (
                      <>
                        <LoadingSpinner className="h-3 w-3" />
                        Skipping...
                      </>
                    ) : (
                      "Skip"
                    )}
                  </PillButton>
                )}
                {subtrajectory ? (
                  <PillButton
                    onClick={() =>
                      openModal?.({
                        modalType: "BROWSER_SUBAGENT_TRAJECTORY",
                        modalProps: {
                          taskName: taskName,
                          subtrajectory: subtrajectory,
                          isRunning: status === cortexPb.CortexStepStatus.RUNNING,
                        },
                      })
                    }
                    className="px-2 py-1 text-sm bg-secondary text-secondary-foreground hover:opacity-90 ml-auto"
                  >
                    Expand
                  </PillButton>
                ) : (
                  <div />
                )}
              </div>
            </div>
            <div
              className={joinClassNames(
                "flex flex-col items-start p-2",
                subtrajectory ? " border-b border-border" : ""
              )}
            >
              <div className="text-muted-foreground">Goal</div>
              <div className="whitespace-pre-wrap">{step.task}</div>
            </div>
            {debugMode}
          </div>
        );
      },
    },
    checkpoint: {
      isRendered: createIsRenderedPredicate((step, debugMode) => debugMode),
      icon: (props) => <SymbolIcon name="bookmark" {...props} />,
      isTool: false,
      renderer: function ({ step: step, debugMode: debugMode }) {
        var { renderers: renderers } = useCortexStepHandler();
        renderers = renderers.markdown;
        var trigger = step.checkpointIndex;
        trigger = (
          <ToolStepTitle
            content={`${trigger !== undefined && trigger !== null ? `Checkpoint #${trigger}` : "Checkpoint"}${step.includedStepIndexStart !== undefined && step.includedStepIndexEnd !== undefined && step.includedStepIndexEnd > step.includedStepIndexStart ? ` (Steps ${step.includedStepIndexStart}\u2013${step.includedStepIndexEnd - 1})` : ""}${step.intentOnly ? " (Intent Only)" : ""}`}
          />
        );
        return step.userIntent?.trim() ||
          step.sessionSummary?.trim() ||
          step.codeChangeSummary?.trim() ||
          step.modelSummarizationFailed ||
          step.usedFallbackSummary ? (
          <div className="w-full my-0.5">
            <CollapsibleSection2 trigger={trigger} maxHeight={400} defaultExpanded={debugMode}>
              <div className="text-secondary-foreground pl-2 pt-1 flex flex-col gap-3">
                {(step.modelSummarizationFailed || step.usedFallbackSummary) && (
                  <div className="flex flex-row gap-2">
                    {step.modelSummarizationFailed && (
                      <span className="text-[11px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                        Model Summarization Failed
                      </span>
                    )}
                    {step.usedFallbackSummary && (
                      <span className="text-[11px] px-1.5 py-0.5 rounded bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 font-medium">
                        Fallback Summary Used
                      </span>
                    )}
                  </div>
                )}
                {step.userIntent && step.userIntent.trim() !== "" && (
                  <div>
                    <div className="text-sm font-semibold text-muted-foreground mb-1">
                      User Intent
                    </div>
                    <div>{React.createElement(renderers, null, step.userIntent)}</div>
                  </div>
                )}
                {step.sessionSummary && step.sessionSummary.trim() !== "" && (
                  <div>
                    <div className="text-sm font-semibold text-muted-foreground mb-1">
                      Session Summary
                    </div>
                    <div>{React.createElement(renderers, null, step.sessionSummary)}</div>
                  </div>
                )}
                {step.codeChangeSummary && step.codeChangeSummary.trim() !== "" && (
                  <div>
                    <div className="text-sm font-semibold text-muted-foreground mb-1">
                      Code Change Summary
                    </div>
                    <div>{React.createElement(renderers, null, step.codeChangeSummary)}</div>
                  </div>
                )}
              </div>
            </CollapsibleSection2>
          </div>
        ) : (
          <div className="w-full my-0.5 px-2 min-h-8 py-1 flex items-center select-none">
            {trigger}
          </div>
        );
      },
    },
    userInput: {
      isRendered: createIsRenderedPredicate(),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    errorMessage: {
      isRendered: createIsRenderedPredicate(
        (step, debugMode) => !(!step.step.value?.shouldShowUser && !debugMode)
      ),
      icon: (props) => <SymbolIcon name="chat_error" {...props} />,
      isTool: false,
      renderer: renderer,
    },
    fileBreakdown: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    writeToFile: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    searchKnowledgeBase: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    lookupKnowledgeBase: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    clipboard: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    lintDiff: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    executeBrowserJavascript: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="code" {...props} />,
      isTool: true,
      renderer: (props) => (
        <Renderer {...props} step={step} toolNameOverride="execute_browser_javascript" />
      ),
    },
    trajectorySearch: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    checkDeployStatus: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: true,
      renderer: renderer,
    },
    codeAcknowledgement: {
      isRendered: createIsRenderedPredicate((step, debugMode) => debugMode),
      icon: null,
      isTool: false,
      renderer: renderer,
    },
    browserGetDom: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="code_blocks" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => {
        var { stepHandler: { openFile: openFile } = {} } = useCortexStepHandler(),
          id = React.useId(),
          handleClick = React.useCallback(() => {
            if (step.serializedDomTreeUri) {
              openFile?.(step.serializedDomTreeUri);
            }
          }, [step.serializedDomTreeUri, openFile]),
          hasSerializedDomTree =
            step.serializedDomTreeUri !== "" && status === cortexPb.CortexStepStatus.DONE;
        return (
          <BrowserStepCard
            loading={isStepInProgress(status)}
            title={
              <ToolStepTitle
                content={
                  <>
                    <span>
                      {isStepInProgress(status)
                        ? "Extracting DOM elements"
                        : "Extracted DOM elements"}
                    </span>
                    {hasSerializedDomTree && (
                      <>
                        <SymbolIcon
                          name="code_xml"
                          data-tooltip-id={id}
                          className="inline h-3 w-3 cursor-pointer"
                          onClick={handleClick}
                        />
                        <CompactTooltipBaseUi id={id}>
                          <div className="max-w-[45vw] whitespace-normal break-words">
                            Open extracted DOM in editor
                          </div>
                        </CompactTooltipBaseUi>
                      </>
                    )}
                  </>
                }
              />
            }
            supplementaryView={error ? null : <BrowserGetDomResultView step={step} />}
            cta={null}
            status={status}
            sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
          />
        );
      },
    },
    browserListNetworkRequests: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="language" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => {
        var { stepHandler: stepHandler } = useCortexStepHandler(),
          id = React.useId(),
          hasNetworkRequests =
            step.networkRequests.length > 0 && status === cortexPb.CortexStepStatus.DONE,
          handleClick = React.useCallback(() => {
            if (hasNetworkRequests && stepHandler?.openVirtualFile) {
              var lines = step.networkRequests.split("\n");
              var requestRegex = /reqid=(\d+)\s+([A-Z]+)\s+(\S+)\s+\[(.*?)\]/;
              let markdown;
              markdown =
                "# List Network Requests\n\n| reqid | method | url | status |\n|---|---|---|---|\n";
              let hasMatches = false;
              for (let line of lines)
                if ((lines = line.match(requestRegex))) {
                  hasMatches = true;
                  let [, reqId, method, url, statusText] = lines;
                  markdown += `| ${reqId} | ${method} | ${url} | ${statusText} |\n`;
                }
              requestRegex = hasMatches ? markdown : null;
              stepHandler.openVirtualFile({
                text: requestRegex ? requestRegex : step.networkRequests,
                showMarkdownPreview: true,
              });
            }
          }, [hasNetworkRequests, step.networkRequests, stepHandler]);
        return (
          <BrowserStepCard
            loading={isStepInProgress(status)}
            title={
              <ToolStepTitle
                content={
                  <>
                    <span>
                      {isStepInProgress(status)
                        ? "Fetching network requests"
                        : "Fetched network requests"}
                    </span>
                    {hasNetworkRequests && (
                      <>
                        <SymbolIcon
                          name="format_indent_increase"
                          data-tooltip-id={id}
                          className="inline h-3 w-3 cursor-pointer"
                          onClick={handleClick}
                        />
                        <CompactTooltipBaseUi id={id}>
                          <div className="max-w-[45vw] whitespace-normal break-words">
                            View network requests
                          </div>
                        </CompactTooltipBaseUi>
                      </>
                    )}
                  </>
                }
              />
            }
            supplementaryView={error ? null : <ListNetworkRequestsDetails step={step} />}
            cta={null}
            status={status}
            sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
          />
        );
      },
    },
    browserGetNetworkRequest: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="language" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => {
        var { stepHandler: stepHandler } = useCortexStepHandler(),
          id = React.useId(),
          hasNetworkRequestDetails =
            step.networkRequestDetails.length > 0 && status === cortexPb.CortexStepStatus.DONE,
          handleClick = React.useCallback(() => {
            if (hasNetworkRequestDetails && stepHandler?.openVirtualFile) {
              stepHandler.openVirtualFile({
                text: step.networkRequestDetails,
                showMarkdownPreview: true,
              });
            }
          }, [hasNetworkRequestDetails, step.networkRequestDetails, stepHandler]);
        return (
          <BrowserStepCard
            loading={isStepInProgress(status)}
            title={
              <ToolStepTitle
                content={
                  <>
                    <span>
                      {isStepInProgress(status)
                        ? "Fetching network request"
                        : "Fetched network request"}
                    </span>
                    {hasNetworkRequestDetails && (
                      <>
                        <SymbolIcon
                          name="format_indent_increase"
                          data-tooltip-id={id}
                          className="inline h-3 w-3 cursor-pointer"
                          onClick={handleClick}
                        />
                        <CompactTooltipBaseUi id={id}>
                          <div className="max-w-[45vw] whitespace-normal break-words">
                            View network request
                          </div>
                        </CompactTooltipBaseUi>
                      </>
                    )}
                  </>
                }
              />
            }
            supplementaryView={error ? null : <GetNetworkRequestDetails step={step} />}
            cta={null}
            status={status}
            sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
          />
        );
      },
    },
    listBrowserPages: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="stacks" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => {
        metadata = metadata?.sourceTrajectoryStepInfo;
        return (
          <BrowserStepCard
            loading={isStepInProgress(status)}
            title={
              <ToolStepTitle
                content={
                  isStepInProgress(status) ? "Retrieving Browser Pages" : "Retrieved Browser Pages"
                }
              />
            }
            supplementaryView={error ? null : <BrowserPagesStepList step={step} status={status} />}
            cta={null}
            status={status}
            sourceTrajectoryStepInfo={metadata ?? null}
          />
        );
      },
    },
    captureBrowserConsoleLogs: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="receipt_long" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status)
                  ? "Retrieving Console Logs from Browser"
                  : "Retrieved Console Logs from Browser"
              }
            />
          }
          supplementaryView={error ? null : <CaptureConsoleLogsDetails step={step} />}
          cta={<BrowserConsoleLogsInfoTooltip />}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    knowledgeGeneration: {
      isRendered: createIsRenderedPredicate((step, debugMode) => debugMode),
      icon: (props) => <SymbolIcon name="search" {...props} />,
      isTool: true,
      renderer: ({ subtrajectory: subtrajectory, debugMode: debugMode, status: status }) => {
        var [isExpanded, setIsExpanded] = React.useState(false),
          steps = subtrajectory?.steps || [],
          supplementaryView = (subtrajectory = subtrajectory && steps.length > 0) ? (
            <div className="p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-foreground">Generation Steps ({steps.length})</div>
                <div
                  className="flex cursor-pointer items-center text-sm text-muted-foreground text-secondary-foreground hover:text-foreground"
                  onClick={() => {
                    setIsExpanded(!isExpanded);
                  }}
                >
                  <span className="mr-1 select-none">{isExpanded ? "Hide" : "Show"}</span>
                  <SymbolIcon
                    name="keyboard_arrow_down"
                    className={joinClassNames(
                      "h-3 w-3 transition-transform duration-100",
                      isExpanded ? "rotate-180" : ""
                    )}
                  />
                </div>
              </div>
              {isExpanded && (
                <div className="space-y-2">
                  {steps.map((step, index) => (
                    <div key={index} className="bg-card rounded border border-border p-2">
                      <MemoizedCascadeStepItem step={step} debugMode={debugMode} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : null;
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            title={
              <div className="flex flex-row items-center gap-1 overflow-hidden whitespace-nowrap">
                <span className="shrink-0">Knowledge Generation</span>
              </div>
            }
            supplementaryView={supplementaryView}
            cta={
              <span className="text-muted-foreground text-secondary-foreground">
                {subtrajectory
                  ? `(${steps.length} step${steps.length !== 1 ? "s" : ""})`
                  : "(skipped)"}
              </span>
            }
          />
        );
      },
    },
    generateImage: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="image" {...props} />,
      isTool: true,
      renderer: ({ step: step, status: status, error: error }) => {
        var content = !!step.generatedMedia?.uri,
          modelInfo = step.modelName ? IMAGE_GENERATION_MODELS[step.modelName] : undefined,
          displayName = modelInfo?.displayName || "Gemini";
        modelInfo = modelInfo?.isNewModel ?? false;
        content = isStepInProgress(status)
          ? `Generating with ${displayName} \ud83c\udf4c`
          : content
            ? `Generated with ${displayName} \ud83c\udf4c`
            : `Generate with ${displayName} \ud83c\udf4c`;
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            title={
              <ToolStepTitle
                prefix={
                  modelInfo ? (
                    <span className="text-sm bg-secondary rounded px-1 py-px">New</span>
                  ) : undefined
                }
                content={content}
              />
            }
            supplementaryView={error ? null : <GenerateImagePreview step={step} status={status} />}
            cta={null}
          />
        );
      },
    },
    knowledgeArtifacts: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: true,
      renderer: renderer,
    },
    conversationHistory: {
      isRendered: createIsRenderedPredicate(() => false),
      icon: null,
      isTool: true,
      renderer: renderer,
    },
    systemMessage: {
      isRendered: createIsRenderedPredicate((step, debugMode) => {
        if (debugMode) return true;
        var stepValue = step.step.value;
        step = !!stepValue?.message;
        debugMode = !!stepValue?.metadata?.auto_proceed_uri;
        var hasUserMarkdown = !!stepValue?.metadata?.user_markdown;
        stepValue = stepValue?.renderInfo;
        return (
          !(!stepValue?.titleParts?.length && !stepValue?.title) ||
          step ||
          debugMode ||
          hasUserMarkdown
        );
      }),
      icon: (props) => <SymbolIcon name="chat_bubble" {...props} />,
      isTool: false,
      renderer: ({ step: step, metadata: metadata, debugMode: debugMode }) => {
        var featureManager = useFeatureManager(),
          incomingBrowserMessage = useShowBrowserSubagents(useAgentConversationId()),
          renderInfo = step.metadata?.auto_proceed_uri,
          fallbackMarkdown = step.metadata?.user_markdown,
          title = renderInfo || fallbackMarkdown ? undefined : getSystemMessageTitle(step);
        incomingBrowserMessage = useResolveIncomingBrowserMessage({
          enabled: incomingBrowserMessage && !renderInfo && !fallbackMarkdown,
          step: step,
          metadata: metadata,
          title: title,
        });
        featureManager = featureManager.get("computerPermissions");
        var agentMessage = step.agentMessage,
          parsedEnvelope = featureManager
            ? parseAgentMessageEnvelope(
                agentMessage?.payload.case === "content"
                  ? agentMessage.payload.value
                  : (step.message ?? ""),
                agentMessage?.sender
              )
            : undefined;
        agentMessage = !!parsedEnvelope && containsPermissionMissing(parsedEnvelope.content);
        parsedEnvelope = useIsComputerSubagent(agentMessage ? parsedEnvelope?.sender : undefined);
        var computerPermissionsCard = useComputerPermissionsCard(
          agentMessage && parsedEnvelope ? (featureManager ?? null) : null,
          {
            visible: true,
            stepIndex: metadata?.sourceTrajectoryStepInfo?.stepIndex,
          }
        );
        metadata = (content) =>
          computerPermissionsCard ? (
            <div className="flex w-full flex-col gap-1">
              {content}
              <div className="px-2">{computerPermissionsCard}</div>
            </div>
          ) : (
            content
          );
        if (renderInfo)
          return (
            <div className="w-full my-0.5">
              <ProceedSummaryBubble isTurboReviewMode autoProceedUris={[renderInfo]} />
            </div>
          );
        if (fallbackMarkdown)
          return (
            <div className="w-full my-0.5 px-2">
              <StepRenderInfoContent fallbackMarkdown={fallbackMarkdown} />
            </div>
          );
        renderInfo = step.renderInfo;
        step = step.message;
        fallbackMarkdown = hasVisibleRenderInfoContent(renderInfo, debugMode) || !!step?.trim();
        featureManager = incomingBrowserMessage
          ? "browser-subagent-incoming-message-row"
          : undefined;
        title = incomingBrowserMessage ? (
          <BrowserSubagentMessageTitle
            conversationId={incomingBrowserMessage.conversationId}
            title={incomingBrowserMessage.title}
          />
        ) : (
          <ToolStepTitle content={title} />
        );
        return fallbackMarkdown
          ? metadata(
              <div className="w-full my-0.5" data-testid={featureManager}>
                <CollapsibleSection2 trigger={title} maxHeight={200} defaultExpanded={debugMode}>
                  <div className="text-secondary-foreground pl-2">
                    <StepRenderInfoContent
                      renderInfo={renderInfo}
                      fallbackMarkdown={step}
                      debugMode={debugMode}
                    />
                  </div>
                </CollapsibleSection2>
              </div>
            )
          : metadata(
              <div
                className="w-full my-0.5 px-2 min-h-8 py-1 flex items-center select-none"
                data-testid={featureManager}
              >
                {title}
              </div>
            );
      },
    },
    wait: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="timer" {...props} />,
      isTool: true,
      renderer: ({ step: step }) => (
        <ExpandableStepCard
          title={
            <span>
              {"Wait for"}{" "}
              <span className="font-medium">
                {Math.round(Number(step.durationMs) / 1e3).toString()}s
              </span>
            </span>
          }
          supplementaryView={null}
          cta={null}
          loading={false}
        />
      ),
    },
    editNotebook: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="edit_document" {...props} />,
      isTool: true,
      renderer: ({ status: status, step: step, error: error }) => {
        var [isExpanded, setIsExpanded] = React.useState(false);
        step = step.args?.absolutePathUri;
        var hasSupplementaryView = !!error;
        step = (
          <ToolStepTitle
            prefix={
              isStepInProgress(status)
                ? "Editing"
                : hasSupplementaryView
                  ? "Failed to edit"
                  : "Edited"
            }
            content={step ? <FileLinkPill fileUri={step} /> : "Unknown Notebook"}
          />
        );
        var errorView =
          isExpanded && hasSupplementaryView ? (
            <p className="text-vscode-errorForeground">
              {error?.userErrorMessage || error?.shortError}
            </p>
          ) : null;
        return (
          <ExpandableStepCard
            loading={isStepInProgress(status)}
            title={step}
            cta={null}
            supplementaryView={null}
            errorView={errorView}
            status={status}
            error={error}
            isExpanded={isExpanded}
            onToggle={() => {
              if (hasSupplementaryView) {
                setIsExpanded(!isExpanded);
              }
            }}
            hasSupplementaryView={hasSupplementaryView}
          />
        );
      },
    },
    generic: {
      isRendered: createIsRenderedPredicate((step, debugMode) =>
        debugMode
          ? true
          : !getGenericStepRenderInfo(step)?.hidden &&
            !(
              step.status === cortexPb.CortexStepStatus.RUNNING &&
              !getGenericStepRenderInfo(step) &&
              !step.completedInteractions?.length
            )
      ),
      icon: (props) => <SymbolIcon name="deployed_code" {...props} />,
      isTool: true,
      renderer: Renderer,
    },
    agencyToolCall: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="deployed_code" {...props} />,
      isTool: true,
      renderer: (props) => (
        <Renderer {...props} step={step} toolNameOverride={props.step.functionName} />
      ),
    },
    executeNotebook: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="edit_document" {...props} />,
      isTool: true,
      renderer: (props) =>
        props.step.args?.useMessageBridge ? (
          <BridgeExecuteNotebookStepCard {...props} />
        ) : (
          <ExecuteNotebookStepCard {...props} />
        ),
    },
    browserRefreshPage: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="cached" {...props} />,
      isTool: true,
      renderer: ({ status: status, metadata: metadata }) => (
        <BrowserStepCard
          loading={isStepInProgress(status)}
          title={
            <ToolStepTitle
              content={
                isStepInProgress(status) ? "Refreshing Browser page" : "Refreshed Browser page"
              }
            />
          }
          supplementaryView={null}
          cta={null}
          status={status}
          sourceTrajectoryStepInfo={metadata?.sourceTrajectoryStepInfo ?? null}
        />
      ),
    },
    readNotebook: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="import_contacts" {...props} />,
      isTool: true,
      renderer: ({ status: status, step: step, error: error }) => {
        var [isExpanded, setIsExpanded] = React.useState(false),
          fileUri = step.args?.absolutePathUri;
        step = isStepInProgress(status);
        fileUri = (
          <ToolStepTitle
            prefix={
              status === cortexPb.CortexStepStatus.ERROR
                ? "Failed to read"
                : step
                  ? "Reading"
                  : "Read"
            }
            content={fileUri ? <FileLinkPill fileUri={fileUri} /> : "Notebook"}
          />
        );
        var errorView = error ? (
          <p className="text-vscode-errorForeground">
            {error.userErrorMessage || error.shortError}
          </p>
        ) : null;
        return (
          <ExpandableStepCard
            loading={step}
            status={status}
            error={error}
            title={fileUri}
            errorView={errorView}
            isExpanded={isExpanded}
            onToggle={() => setIsExpanded(!isExpanded)}
            hasSupplementaryView={!!error}
            cta={null}
            supplementaryView={null}
          />
        );
      },
    },
    invokeSubagent: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="check_circle" {...props} />,
      isTool: true,
      renderer: function ({ step: step, status: status }) {
        var agentConversationId = useAgentConversationId(),
          hasSupplementaryView = useShowBrowserSubagents(agentConversationId),
          [isExpanded, setIsExpanded] = React.useState(false),
          handleToggle = React.useCallback(() => {
            setIsExpanded((prev) => !prev);
          }, []),
          isCoordinator = useIsCoordinator(agentConversationId),
          loading = isStepInProgress(status),
          canceled = status === cortexPb.CortexStepStatus.CANCELED,
          subagents = step.subagents || [],
          results = step.results || [],
          hasBrowserSubagent = subagents.some((item) => item.typeName === "browser"),
          browserStepKey =
            hasBrowserSubagent && loading
              ? (results.find((item, index) => subagents[index]?.typeName === "browser")
                  ?.conversationId ??
                `pending:${subagents
                  .filter((item) => item.typeName === "browser")
                  .map((item) => item.role)
                  .join("|")}`)
              : "";
        React.useEffect(() => {
          if (hasBrowserSubagent && browserStepKey && agentConversationId) {
            recordActiveBrowserStep(agentConversationId, browserStepKey);
            return () => {
              if (agentConversationId && browserStepKey) {
                var conversationKey = normalizeConversationKey(agentConversationId),
                  removed = false;
                if (conversationKey) {
                  let conversationRecords = activeBrowserStepRecords.get(conversationKey);
                  if (conversationRecords) {
                    let stepRecord = conversationRecords.records.get(browserStepKey);
                    if (!stepRecord || stepRecord.count <= 1) {
                      removed = conversationRecords.records.delete(browserStepKey);
                    } else {
                      --stepRecord.count;
                    }
                    if (conversationRecords.records.size === 0) {
                      activeBrowserStepRecords.delete(conversationKey);
                    } else {
                      if (removed) {
                        rebuildBrowserStepSnapshot(conversationRecords);
                      }
                    }
                  }
                }
                if (conversationKey && removed) {
                  notifySubagentStepListeners(conversationKey);
                }
              }
            };
          }
        }, [hasBrowserSubagent, browserStepKey, agentConversationId]);
        if (isCoordinator)
          return (
            <CoordinatorWorkerCardList
              agents={subagents.map((item, index) => ({
                conversationId: results[index]?.conversationId,
                title: item.role,
                subtitle: item.typeName,
              }))}
              loading={loading}
              canceled={canceled}
            />
          );
        if (hasSupplementaryView && subagents.length === 1 && subagents[0].typeName === "browser")
          return (
            <BrowserSubagentRow
              conversationId={results[0]?.conversationId}
              title={subagents[0].role}
              stepStatus={status}
            />
          );
        step = subagents.map((item, index) => (
          <SubagentRefLink
            key={index}
            conversationId={results[index]?.conversationId}
            title={item.role}
            subtitle={item.typeName === "self" ? undefined : item.typeName}
            canceled={canceled}
          />
        ));
        hasSupplementaryView = step.length > 1;
        return (
          <ExpandableStepCard
            loading={loading}
            status={status}
            title={
              <div className="flex items-center gap-1 overflow-hidden whitespace-nowrap text-muted-foreground">
                <span>{loading ? "Starting" : "Started"}</span>
                {step.length === 1 ? (
                  step[0]
                ) : (
                  <span>
                    {step.length}
                    {" subagents"}
                  </span>
                )}
              </div>
            }
            supplementaryView={
              hasSupplementaryView ? (
                <div className="flex flex-col gap-0.5">
                  {step.map((item, index) => (
                    <div key={index} className="flex items-center min-h-8">
                      {item}
                    </div>
                  ))}
                </div>
              ) : null
            }
            cta={null}
            isExpanded={hasSupplementaryView ? isExpanded : undefined}
            onToggle={hasSupplementaryView ? handleToggle : undefined}
            hasSupplementaryView={hasSupplementaryView}
          />
        );
      },
    },
    askQuestion: {
      isRendered: createIsRenderedPredicate(),
      icon: (props) => <SymbolIcon name="live_help" {...props} />,
      isTool: true,
      renderer: (props) => {
        var step = props.step,
          status = props.status,
          completedInteractions = props.completedInteractions;
        props = React.useMemo(
          () => mergeAskQuestionResponses(step.questions, completedInteractions),
          [step.questions, completedInteractions]
        );
        var [isExpanded, setIsExpanded] = React.useState(
            status === cortexPb.CortexStepStatus.WAITING
          ),
          [prevStatus, setPrevStatus] = React.useState(status);
        if (status !== prevStatus) {
          setPrevStatus(status);
          if (status === cortexPb.CortexStepStatus.WAITING) {
            setIsExpanded(true);
          }
        }
        if (props.length === 0) return null;
        var isWaiting = status === cortexPb.CortexStepStatus.WAITING,
          title = (
            <ToolStepTitle
              prefix={isWaiting ? "Asking" : "Asked"}
              content={`${props.length} question${props.length === 1 ? "" : "s"}`}
            />
          ),
          supplementaryView = (
            <div className="flex flex-col gap-2">
              <div className="rounded-xl border border-border my-0.5 flex flex-col divide-y divide-border">
                {props.map((entry, index) => (
                  <QuestionAnswerEntry key={index} entry={entry} />
                ))}
              </div>
            </div>
          );
        supplementaryView = isWaiting ? null : supplementaryView;
        return status === cortexPb.CortexStepStatus.DONE ? (
          <div className="rounded-xl border border-border mt-0.5">
            <div className="flex items-center gap-1.5 border-b border-border px-2 py-1.5 text-sm text-secondary-foreground">
              <SymbolIcon name="live_help" size={14} className="shrink-0 opacity-70" />
              <span>
                {props.length}
                {" question"}
                {props.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="flex flex-col divide-y divide-border">
              {props.map((entry, index) => (
                <QuestionAnswerEntry key={index} entry={entry} />
              ))}
            </div>
          </div>
        ) : (
          <ExpandableStepCard
            title={title}
            loading={false}
            status={status}
            hasSupplementaryView={!isWaiting}
            isExpanded={isExpanded && !isWaiting}
            onToggle={isWaiting ? undefined : () => setIsExpanded(!isExpanded)}
            supplementaryView={supplementaryView}
            cta={null}
          />
        );
      },
    },
  };
}
